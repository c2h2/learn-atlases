<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') exit;
require __DIR__ . '/../inc/bootstrap.php';
require __DIR__ . '/../inc/glp1/guide.php';
require __DIR__ . '/../inc/glp1/figures.php';

$fail = [];
function check_glp(bool $ok, string $why): void
{
    global $fail;
    if (!$ok) $fail[] = $why;
}

$chapters = glp_chapters();
$refs = glp_sources();
$coverage = [];
$used = [];
$totals = ['en' => 0, 'zh' => 0];
$signatures = [];
$seen = [];
$art = [];
$visits = [];
check_glp(count($chapters) === 20 && count(array_unique(array_column($chapters, 'id'))) === 20, 'Expected 20 unique chapters');
foreach (['chapters' => 5, 'sources' => 3, 'medicines' => 8, 'studies' => 7] as $table => $width) {
    foreach (glp_rows($table) as $i => $row) {
        check_glp(count($row) === $width && !in_array('', $row, true), "Bad $table row " . ($i + 1));
    }
}
check_glp(count($refs) === count(glp_rows('sources')), 'Repeated source key');
check_glp(count(array_unique(array_column($refs, 1))) === count($refs), 'Repeated source URL');
foreach ($refs as $key => [$name, $link]) {
    check_glp((bool)preg_match('/^[a-z0-9-]+$/', $key) && $name !== '', "Invalid citation $key");
    check_glp(str_starts_with($link, 'https://') && filter_var($link, FILTER_VALIDATE_URL) !== false, "Invalid link $link");
}
$drugs = [];
$studies = glp_studies();
$detailLinks = [];
foreach (glp_rows('medicines') as $row) {
    [$type, $slug, $en, $zh, $brands, $desc, $descZh, $sources] = $row;
    $drug = glp_drug_id($slug, $en);
    check_glp(isset(glp_groups()[$type]), "Unknown group $type on $drug");
    check_glp($drug !== '' && !isset($drugs[$drug]), "Missing or repeated drug ID for $en");
    $drugs[$drug] = true;
    check_glp(isset($studies[$drug]), "Missing study note for $drug");
    check_glp($slug === '-' || isset(atlas_raw()[$slug]), "Broken peptide link $slug");
    foreach (explode(' ', $sources) as $k) {
        check_glp(isset($refs[$k]), "Unknown source $k on $en");
        $used[$k] = true;
    }
}
check_glp(count($studies) === count(glp_rows('studies')), 'Repeated study note');
foreach (glp_rows('studies') as [$drug, $title, $titleZh, $note, $noteZh, $sources, $links]) {
    check_glp(isset($drugs[$drug]), "Unknown medicine for note $drug");
    check_glp(mb_strlen($note) >= 150 && mb_strlen($noteZh) >= 55, "Short study note $drug");
    // Scientific decimal values should agree even where translators reorder clauses.
    preg_match_all('/[0-9]+\.[0-9]+/', $note, $a);
    preg_match_all('/[0-9]+\.[0-9]+/', $noteZh, $b);
    sort($a[0]);
    sort($b[0]);
    check_glp($a[0] === $b[0], "Check study numbers for $drug");
    foreach (explode(' ', $sources) as $k) {
        check_glp(isset($refs[$k]), "Unknown source $k on $drug");
        $used[$k] = true;
    }
    check_glp((bool)preg_match('/^\d+\.\d+( \d+\.\d+)*$/', $links), "Invalid section links on $drug");
    foreach ($studies[$drug]['sections'] as [$no, $sec]) {
        check_glp(isset($chapters[$no]) && $sec > 0, "Invalid section $no.$sec on $drug");
        $detailLinks[$no][$sec][] = $drug;
    }
}
foreach ($chapters as $i => $c) {
    $id = $c['id'];
    if (isset($argv[1]) && !in_array($id, array_slice($argv, 1), true)) continue;
    foreach (['en', 'zh'] as $lang) {
        $GLOBALS['ATLAS_LANG'] = $lang;
        $what = "$lang/$id";
        if (!is_file(GLP_ROOT . "/$what.md")) {
            check_glp(false, "Missing $what");
            continue;
        }
        $body = glp_text($id);
        $count = glp_length($body);
        $figures = glp_figures($body);
        $minutes = glp_minutes($count);
        $totals[$lang] += $count;
        check_glp($minutes === 60, "Reading length $what ($minutes min)");
        check_glp(count(glp_sections($body)) >= 8, "Short contents list $what");
        foreach ($detailLinks[$i] ?? [] as $sec => $names) {
            check_glp(isset(glp_sections($body)[$sec - 1]), "Missing section $what $sec linked from " . implode(', ', $names));
        }
        check_glp(mb_check_encoding($body, 'UTF-8'), "Bad encoding $what");
        $signature = [];
        $pics = $checks = 0;
        $columns = $values = 0;
        foreach (explode("\n", trim($body)) as $j => $line) {
            $at = $what . ':' . ($j + 1);
            check_glp(substr_count($line, '**') % 2 === 0, "Unpaired bold $at");
            if (mb_strlen($line) > 150 && !str_starts_with($line, '!')) {
                check_glp(!isset($seen[$line]), "Repeated paragraph $at");
                $seen[$line] = true;
            }
            if (str_starts_with($line, '## ')) $signature[] = 'section';
            if (str_starts_with($line, '### ')) $signature[] = 'subsection';
            if (str_starts_with($line, '> ')) $signature[] = 'aside';
            if (str_starts_with($line, '|')) {
                $width = substr_count($line, '|') - 1;
                check_glp(str_ends_with($line, '|') && $width >= 2 && (!$columns || $width === $columns),
                    "Table width $at");
                $cells = array_map('trim', explode('|', substr($line, 1, -1)));
                check_glp(!in_array('', $cells, true), "Empty table cell $at");
                if ($columns) {
                    $values += $width - 1;
                } else {
                    // On narrow screens each value carries its own column heading.
                    check_glp(count(array_unique($cells)) === $width, "Ambiguous column headings $at");
                }
                $signature[] = ($columns ? 'row-' : 'header-') . $width;
                $columns = $width;
            } else {
                $columns = 0;
            }
            preg_match_all('/\[@[a-z0-9 -]+\]|\[\[\d+\]\]/', $line, $tokens);
            array_push($signature, ...$tokens[0]);
            if (str_starts_with($line, '? ')) {
                check_glp(substr_count($line, '|') === 1, "Bad question $at");
                $checks++;
                $signature[] = 'question';
            }
            if (str_starts_with($line, '!')) {
                $pics++;
                [$type, $args] = explode(' ', $line, 2);
                $fields = array_map('trim', explode('|', $args));
                check_glp(($figures[$pics]['title'] ?? '') === $fields[0] && $fields[0] !== '', "Missing menu title $at");
                $signature[] = $type;
                check_glp(count($fields) === (['!art' => 4, '!bars' => 4, '!chain' => 3, '!path' => 3, '!model' => 3][$type] ?? 0), "Bad figure fields $at");
                if ($type === '!art') {
                    check_glp(($figures[$pics]['art'] ?? '') === $fields[1], "Incorrect gallery link $at");
                    $file = ATLAS_ROOT . "/assets/glp1/{$fields[1]}.svg";
                    check_glp(is_file($file), "Missing plate $file");
                    $signature[] = $fields[1];
                    $art[$fields[1]] = true;
                    if (is_file($file)) {
                        $svg = file_get_contents($file);
                        $pins = preg_match_all('/<text [^>]*>(\d+)<\/text>/', $svg, $matches);
                        $labels = explode(' / ', $fields[2]);
                        check_glp(count($labels) === $pins && array_map('intval', $matches[1]) === range(1, $pins), "Check pin legend $at");
                    }
                }
                if ($type === '!bars') {
                    foreach (explode(' / ', $fields[2]) as $bar) {
                        $amount = explode('=', $bar)[1] ?? null;
                        check_glp(is_numeric($amount), "Chart value $at");
                        $signature[] = $amount;
                    }
                }
                if ($type === '!path') $signature[] = count(explode(' / ', $fields[1]));
                if ($type === '!model' || $type === '!chain') $signature[] = $fields[1];
                if ($type === '!model' && $fields[1] === 'visit') $visits[$lang][] = $i;
                if ($type === '!chain') {
                    foreach (explode(' ', $fields[1]) as $p) check_glp(isset(atlas_raw()[$p]), "Unknown peptide $at");
                }
            }
        }
        preg_match_all('/\[@([a-z0-9 -]+)\]/', $body, $m);
        $keys = array_unique(explode(' ', implode(' ', $m[1])));
        foreach ($keys as $k) {
            check_glp(isset($refs[$k]), "Unknown reference $k in $what");
            $used[$k] = true;
        }
        check_glp(count($keys) >= 6, "Check sources in $what");
        check_glp($pics >= 3 && in_array('!art', $signature, true), "Missing figures $what");
        check_glp($pics === count($figures), "Incorrect figure menu length $what");
        check_glp($checks >= 3, "Check review questions in $what");
        preg_match_all('/\[\[(\d+)\]\]/', $body, $m);
        foreach ($m[1] as $k) check_glp(isset($chapters[(int)$k]), "Broken crosslink $what");
        if ($lang === 'zh' && isset($signatures[$id])) {
            foreach ($signatures[$id] as $j => $item) {
                $translation = $signature[$j] ?? '(missing)';
                if ($item !== $translation) {
                    check_glp(false, "Structure mismatch in $id at $j. Expected $item, got $translation");
                    break;
                }
            }
            check_glp(count($signatures[$id]) === count($signature), "Structure length mismatch in $id");
            check_glp(!array_diff($keys, $coverage[$id]) && !array_diff($coverage[$id], $keys), "Citation mismatch $id");
        }
        $signatures[$id] = $signature;
        $coverage[$id] = $keys;
        if (!$fail) {
            $reader = new GlpReader();
            ob_start();
            $reader->render($body);
            $html = ob_get_clean();
            check_glp(substr_count($html, 'data-heading="') === $values, "Missing mobile table labels in $what");
            check_glp(!preg_match('/\[@|\[\[|\*\*|<p>!/', $html), "Unrendered markup $what");
            foreach ($figures as $number => $entry) {
                check_glp(substr_count($html, 'id="plate-' . $number . '"') === 1, "Missing or repeated figure $number in $what");
            }
        }
        printf("%-20s %6d  %2d min  %2d figures  %2d sources  %d checks\n", $what, $count, $minutes, $pics, count($keys), $checks);
    }
}
printf("%s · %d plates · %d distinct sources\n", json_encode($totals), count($art), count($used));
if (!isset($argv[1])) {
    foreach (['en', 'zh'] as $lang) {
        check_glp(($visits[$lang] ?? []) === [20], "Missing or duplicated visit questions in $lang");
    }
    $orphans = array_diff(array_keys($refs), array_keys($used));
    check_glp(!$orphans, 'Unused sources: ' . implode(', ', $orphans));
    $plates = glob(ATLAS_ROOT . '/assets/glp1/*.svg');
    foreach ($plates as $plate) {
        $name = basename($plate, '.svg');
        check_glp($name === 'body' || isset($art[$name]), "Unused SVG $name");
        if (class_exists('DOMDocument')) {
            $xml = new DOMDocument();
            check_glp($xml->load($plate, LIBXML_NONET) && $xml->documentElement->localName === 'svg', "Invalid SVG $name");
        }
    }
    $numLinks = array_sum(array_map(static fn($row) => count($row['sections']), $studies));
    printf("%d medicines · %d study notes · %d related section links\n", count($drugs), count($studies), $numLinks);
}
if ($fail) fwrite(STDERR, implode("\n", $fail) . "\n");
exit((int)(bool)$fail);
