<?php
declare(strict_types=1);

const GLP_ROOT = ATLAS_DATA . '/glp1';
const GLP_DATE = '2026-12-26';
const GLP_PARTS = [
    1 => ['Meet the medicines', '认识药物'],
    4 => ['Glucose, appetite and weight', '血糖、食欲与体重'],
    8 => ['Effects on organs and daily life', '器官与日常生活'],
    12 => ['Symptoms and safety', '症状与安全性'],
    15 => ['Life stages and ongoing care', '人生阶段与长期照护'],
    19 => ['New evidence and decisions', '新证据与决策'],
];

function glp_l(string $en, string $zh): string
{
    return is_zh() ? $zh : $en;
}

function glp_rows(string $name): array
{
    return array_map(static fn(string $row) => explode("\t", $row),
        file(GLP_ROOT . "/$name.tsv", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES));
}

function glp_chapters(): array
{
    $out = [];
    foreach (glp_rows('chapters') as $i => [$id, $en, $zh, $desc, $descZh]) {
        $out[$i + 1] = ['id' => $id, 'title' => glp_l($en, $zh), 'intro' => glp_l($desc, $descZh)];
    }
    return $out;
}

function glp_groups(): array
{
    return [
        'single' => glp_l('GLP-1 receptor agonists', 'GLP-1受体激动剂'),
        'multi' => glp_l('Dual agonists', '双重激动剂'),
        'combo' => glp_l('Fixed combinations', '固定复方制剂'),
        'legacy' => glp_l('Historical products', '历史产品'),
        'study' => glp_l('Research examples', '人体研究举例'),
        'stopped' => glp_l('Stopped programmes', '已终止的项目'),
    ];
}

function glp_drug_id(string $slug, string $name): string
{
    return $slug !== '-' ? $slug : trim(preg_replace('/[^a-z0-9]+/', '-', strtolower($name)), '-');
}

/** Each study note links to numbered sections in either edition. */
function glp_studies(): array
{
    $studies = [];
    foreach (glp_rows('studies') as [$id, $en, $zh, $note, $noteZh, $refs, $links]) {
        $studies[$id] = [
            'title' => glp_l($en, $zh),
            'note' => glp_l($note, $noteZh),
            'keywords' => "$en $zh",
            'refs' => explode(' ', $refs),
            'sections' => array_map(static fn($pair) => array_map('intval', explode('.', $pair)), explode(' ', $links)),
        ];
    }
    return $studies;
}

function glp_sources(): array
{
    static $refs;
    if ($refs === null) {
        $refs = [];
        foreach (glp_rows('sources') as [$key, $label, $href]) {
            $refs[$key] = [$label, $href];
        }
    }
    return $refs;
}

function glp_link(int $chapter = 0, string $anchor = ''): string
{
    static $chapters;
    $chapters ??= glp_chapters();
    return url('glp1.php', $chapter ? ['chapter' => $chapters[$chapter]['id']] : []) . $anchor;
}

function glp_text(string $id): string
{
    return (string)file_get_contents(GLP_ROOT . '/' . lang() . "/$id.md");
}

/** Estimate reading time from the chapter body alone. Omit markup, references and diagrams. */
function glp_length(string $body): int
{
    $prose = preg_replace('/^(!|#|\|).*|\[@[^\]]+\]|\[\[\d+\]\]/mu', '', $body);
    return preg_match_all('/\p{Han}|[\p{Latin}\p{Greek}\d]+(?:[’.\-][\p{Latin}\p{Greek}\d]+)*/u', $prose);
}

function glp_minutes(int $length): int
{
    return (int)round($length / (is_zh() ? 300 : 180));
}

function glp_time(int $length): string
{
    return glp_minutes($length) . glp_l(' min', '分钟');
}

function glp_sections(string $body): array
{
    preg_match_all('/^## (.+)$/mu', $body, $m);
    return $m[1];
}

function glp_figure_fields(string $line): array
{
    [$type, $args] = explode(' ', $line, 2);
    return [$type, array_map('trim', explode('|', $args))];
}

/** The chapter menu and the gallery both use the reader's figure numbers. */
function glp_figures(string $body): array
{
    $figures = [];
    foreach (explode("\n", $body) as $line) {
        if (!str_starts_with(trim($line), '!')) continue;
        [$type, $fields] = glp_figure_fields($line);
        $figures[count($figures) + 1] = [
            'title' => $fields[0],
            'art' => $type === '!art' ? $fields[1] : null,
            'model' => $type === '!model' ? $fields[1] : null,
        ];
    }
    return $figures;
}

function glp_number(int $n): string
{
    return sprintf('%02d', $n);
}

/** A small line-based reader for the two editions. Author text is always escaped. */
final class GlpReader
{
    public array $cited = [];
    private int $section = 0;
    private int $figure = 0;
    private int $check = 0;

    public function inline(string $text): string
    {
        $html = preg_replace('/\*\*(.+?)\*\*/u', '<strong>$1</strong>', h($text));
        $html = preg_replace_callback('/\[\[(\d+)\]\]/', static function ($m) {
            $n = (int)$m[1];
            return '<a href="' . h(glp_link($n)) . '">' . h(glp_l("Chapter $n", "第{$n}章")) . '</a>';
        }, $html);
        return preg_replace_callback('/\[@([a-z0-9\- ]+)\]/', function ($m) {
            $links = [];
            foreach (explode(' ', $m[1]) as $key) {
                $number = $this->cited[$key] ??= count($this->cited) + 1;
                [$name, $href] = glp_sources()[$key];
                $links[] = '<a href="' . h($href) . '" aria-label="' . h("$number · $name") . '" title="' . h($name) . '">' . $number . '</a>';
            }
            return '<sup class="g-cite">[' . implode(', ', $links) . ']</sup>';
        }, $html);
    }

    private function figure(string $line): void
    {
        [$type, $fields] = glp_figure_fields($line);
        $id = 'plate-' . ++$this->figure;
        $title = array_shift($fields);
        $note = array_pop($fields);
        echo '<figure class="g-figure" id="' . $id . '"><div class="g-fighead"><small><a href="#' . $id . '">' . glp_l('Fig. ', '图 ') . glp_number($this->figure) . '</a></small><h3>' . h($title) . '</h3></div>';
        if ($type === '!art') {
            [$name, $labels] = $fields;
            glp_art($name, $title, explode(' / ', $labels));
        } elseif ($type === '!bars') {
            [$unit, $pairs] = $fields;
            glp_bars($unit, explode(' / ', $pairs));
        } elseif ($type === '!path') {
            glp_path(explode(' / ', $fields[0]));
        } elseif ($type === '!model') {
            glp_model($fields[0]);
        } elseif ($type === '!chain') {
            foreach (explode(' ', $fields[0]) as $slug) {
                $p = atlas_raw()[$slug];
                echo '<a class="g-chain" href="' . h(url('peptide.php', ['p' => $slug])) . '">' . h($p['name']) . ' ↗';
                echo bead_svg($p, ['letters' => true, 'unit' => 19, 'interactive' => true, 'class' => 'interactive']) . '</a>';
            }
        } else {
            throw new UnexpectedValueException("Unknown figure $type");
        }
        echo '<figcaption>' . $this->inline($note) . '</figcaption></figure>';
    }

    public function render(string $body): void
    {
        $columns = [];
        foreach (explode("\n", trim($body)) as $line) {
            $line = trim($line);
            if ($columns && !str_starts_with($line, '|')) {
                echo '</tbody></table></div>';
                $columns = [];
            }
            if ($line === '') continue;
            if (str_starts_with($line, '## ')) {
                $id = 's' . ++$this->section;
                echo '<h2 class="g-heading" id="' . $id . '"><a href="#' . $id . '"><small>' . glp_number($this->section) . '</small>' . h(substr($line, 3)) . '</a></h2>';
            } elseif (str_starts_with($line, '### ')) {
                echo '<h3>' . h(substr($line, 4)) . '</h3>';
            } elseif ($line[0] === '!') {
                $this->figure($line);
            } elseif ($line[0] === '|') {
                $cells = array_map(fn($x) => $this->inline(trim($x)), explode('|', trim($line, '|')));
                if (!$columns) {
                    $columns = array_map('strip_tags', $cells);
                    echo '<div class="g-scroll g-cols-' . count($cells) . '" tabindex="0"><table role="table"><thead role="rowgroup"><tr role="row">';
                    foreach ($cells as $cell) echo '<th scope="col" role="columnheader">' . $cell . '</th>';
                    echo '</tr></thead><tbody role="rowgroup">';
                } else {
                    echo '<tr role="row"><th scope="row" role="rowheader">' . $cells[0] . '</th>';
                    // On narrow screens, repeat the column heading beside its value.
                    // Keep the original headers and roles for assistive technology.
                    for ($i = 1; $i < count($cells); $i++) {
                        echo '<td role="cell"><span class="g-column" aria-hidden="true" data-heading="' . $columns[$i] . '"></span><span>' . $cells[$i] . '</span></td>';
                    }
                    echo '</tr>';
                }
            } elseif (str_starts_with($line, '> ')) {
                echo '<aside class="g-aside">' . $this->inline(substr($line, 2)) . '</aside>';
            } elseif (str_starts_with($line, '? ')) {
                [$q, $a] = explode('|', substr($line, 2), 2);
                echo '<details class="g-check"><summary><small>' . glp_l('Check ', '思考 ') . glp_number(++$this->check) . '</small>' . h(trim($q)) . '</summary><p>' . $this->inline(trim($a)) . '</p></details>';
            } else {
                echo '<p>' . $this->inline($line) . '</p>';
            }
        }
        if ($columns) echo '</tbody></table></div>';
    }
}
