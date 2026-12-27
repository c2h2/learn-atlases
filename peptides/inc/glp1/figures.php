<?php
declare(strict_types=1);

function glp_body_map(): void
{
    // Label positions share the body.svg coordinate system. Points are reading links, not sites of direct receptor action.
    $links = [
        [5, 'Appetite', '食欲', 260, 52, 59, 0],
        [11, 'Breathing', '呼吸', 246, 188, 166, 0],
        [10, 'Liver', '肝脏', 242, 269, 246, 0],
        [4, 'Pancreas', '胰腺', 274, 303, 315, 0],
        [12, 'Bowel', '肠道', 260, 368, 396, 0],
        [14, 'Vision', '视力', 299, 81, 98, 1],
        [8, 'Heart', '心脏', 301, 227, 195, 1],
        [2, 'Stomach', '胃', 315, 279, 266, 1],
        [9, 'Kidneys', '肾脏', 324, 323, 331, 1],
        [7, 'Muscle', '肌肉', 392, 350, 399, 1],
    ];
    echo '<figure class="g-map"><svg viewBox="0 0 560 480" role="group" aria-label="' . glp_l('Explore chapters by organ', '按器官浏览章节') . '">';
    echo '<image href="' . h(asset('assets/glp1/body.svg')) . '" width="560" height="480"/>';
    foreach ($links as [$chapter, $en, $zh, $x, $y, $line, $right]) {
        $a = $right ? 439 : 121;
        $b = $right ? 547 : 13;
        $knee = $right ? $x + 34 : $x - 34;
        $t = $right ? $b - 2 : $b + 2;
        $anchor = $right ? 'end' : 'start';
        echo '<a href="' . h(glp_link($chapter)) . '">';
        echo '<rect x="' . min($a, $b) . '" y="' . ($line - 32) . '" width="108" height="42" fill="transparent"/>';
        echo '<path class="g-call" d="M' . "$b $line H$knee L$x $y" . '"/>';
        echo '<circle cx="' . $x . '" cy="' . $y . '" r="4.2" fill="#14645e" stroke="#fcfdfc" stroke-width="1.6"/>';
        echo '<text x="' . $t . '" y="' . ($line - 8) . '" text-anchor="' . $anchor . '">' . h(glp_l($en, $zh)) . ' ↗</text></a>';
    }
    echo '</svg><figcaption class="g-hint">' . glp_l('Select a label to explore that part of the body.', '选择图中标签，了解对应部位的变化。') . '</figcaption></figure>';
}

function glp_thumb(string $name, bool $lazy = true): void
{
    echo '<img class="g-thumb" width="640" height="300" alt="" ' . ($lazy ? 'loading="lazy" ' : '') . 'src="' . h(asset("assets/glp1/$name.svg")) . '">';
}

function glp_art(string $name, string $title, array $labels): void
{
    $href = h(asset("assets/glp1/$name.svg"));
    $enlarge = glp_l('Enlarge illustration', '放大插图');
    echo '<a class="g-enlarge" href="' . $href . '" aria-label="' . $enlarge . ' · ' . h($title) . '">';
    echo '<img class="g-art" width="640" height="300" loading="lazy" alt="' . h($title) . '" src="' . $href . '">';
    echo '<span><svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6.2"/><path d="M12.5 12.5L18 18M5 8h6M8 5v6"/></svg>' . $enlarge . '</span></a>';
    echo '<ol class="g-key">';
    foreach ($labels as $i => $label) {
        echo '<li><b aria-hidden="true">' . ($i + 1) . '</b><span>' . h($label) . '</span></li>';
    }
    echo '</ol>';
}

/** Label and value stay in the document even when SVG is unavailable. Every bar starts at zero. */
function glp_bars(string $unit, array $pairs): void
{
    $data = array_map(static fn($pair) => explode('=', $pair, 2), $pairs);
    $values = array_map('floatval', array_column($data, 1));
    $min = min(0, ...$values);
    $max = max(0, ...$values);
    $scale = 100 / (($max - $min) ?: 1);
    echo '<div class="g-units">' . h($unit) . '</div>';
    foreach ($data as $i => [$label, $value]) {
        $width = round(abs($values[$i]) * $scale, 4);
        $x = round((min(0, $values[$i]) - $min) * $scale, 4);
        $fill = $i === count($data) - 1 ? 'var(--ink-3)' : 'var(--teal)';
        echo '<div class="g-barrow"><span>' . h($label) . '</span><svg viewBox="0 0 100 10" aria-hidden="true" preserveAspectRatio="none">';
        echo '<rect width="100" height="10" fill="var(--hover)"/><rect x="' . $x . '" width="' . $width . '" height="10" fill="' . $fill . '"/>';
        echo '</svg><b>' . h(str_replace('-', '−', $value)) . '</b></div>';
    }
}

function glp_path(array $nodes): void
{
    echo '<div class="g-diagram">';
    foreach ($nodes as $i => $node) {
        if ($i) echo '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12h20m-8-8 8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
        echo '<span>' . h($node) . '</span>';
    }
    echo '</div>';
}

function glp_model(string $key): void
{
    if ($key === 'visit') {
        glp_visit();
        return;
    }
    if ($key === 'overlap') {
        glp_overlap();
        return;
    }
    if ($key === 'regain') {
        glp_regain();
        return;
    }
    if ($key === 'exposure') {
        glp_exposure();
        return;
    }
    if ($key === 'growth') {
        glp_growth();
        return;
    }
    if ($key === 'oxygen') {
        glp_oxygen();
        return;
    }
    if ($key === 'urine') {
        glp_urine();
        return;
    }
    if ($key === 'risk') {
        glp_risk();
        return;
    }
    if ($key === 'missing') {
        glp_missing();
        return;
    }
    if ($key !== 'halves') throw new UnexpectedValueException("Unknown model $key");
    $points = [];
    for ($i = 0; $i <= 120; $i++) {
        $points[] = (54 + $i * 4) . ',' . round(222 - 200 * 0.5 ** ($i / 20), 2);
    }
    ?>
    <div class="g-model" data-model="halves">
      <svg viewBox="0 0 560 264" role="img" aria-label="<?= glp_l('The percentage remaining halves at each successive tick, from 100% at zero to 1.5625% at six half-lives.', '横轴每经过一个半衰期，剩余比例减半，从起点的100%降至六个半衰期时的1.5625%。') ?>">
        <?php for ($j = 0; $j <= 4; $j++): $y = 222 - 50 * $j; ?>
          <path d="M54 <?= $y ?>h480" stroke="var(--rule-2)"/><text x="46" y="<?= $y + 6 ?>" text-anchor="end"><?= 25 * $j ?>%</text>
        <?php endfor; ?>
        <?php for ($j = 0; $j <= 6; $j++): $x = 54 + 80 * $j; ?>
          <path d="M<?= $x ?> 22v200" stroke="var(--rule)" stroke-dasharray="3 5"/><text x="<?= $x ?>" y="250" text-anchor="middle"><?= $j ?></text>
        <?php endfor; ?>
        <polyline points="<?= h(implode(' ', $points)) ?>" fill="none" stroke="var(--teal)" stroke-width="4"/>
        <path class="g-rule" d="M214 22V222" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 5"/>
        <circle cx="214" cy="172" r="8" fill="var(--accent)" stroke="var(--sheet)" stroke-width="2"/>
      </svg>
      <p><?= glp_l('Half-lives elapsed', '已经过的半衰期数') ?> · <b>2</b> <span><?= glp_l('Remaining', '剩余比例') ?> <output>25%</output></span></p>
      <input data-enhance hidden type="range" min="0" max="6" step="0.25" value="2" aria-label="<?= glp_l('Half-lives elapsed', '已经过的半衰期数') ?>">
    </div>
    <?php
}

/** Compare the same change with a starting weight, a later weight and a prior loss. */
function glp_regain(): void
{
    ?>
    <div class="g-model" data-model="regain">
      <svg viewBox="0 0 560 252" role="img" aria-label="<?= glp_l('An example starts at 100 units and falls to 80. The highlighted part of the third column shows how much has returned.', '示例起初为100个单位，后降到80。第三列突出显示随后回升的部分。') ?>">
        <g fill="var(--teal)" fill-opacity=".65">
          <rect x="52" y="50" width="92" height="160"/>
          <rect x="234" y="82" width="92" height="128"/>
          <rect x="416" y="82" width="92" height="128"/>
        </g>
        <rect class="g-returned" x="416" y="66" width="92" height="16" fill="var(--accent)"/>
        <path d="M14 210H546" stroke="var(--ink-3)"/>
        <path d="M14 82H546" stroke="var(--ink)" stroke-dasharray="5 5"/>
        <g text-anchor="middle">
          <text x="98" y="39">100</text><text x="280" y="71">80</text>
          <text class="g-total" x="462" y="55">90</text>
          <text x="98" y="238"><?= glp_l('Start', '起点') ?></text>
          <text x="280" y="238"><?= glp_l('Change of care', '治疗调整时') ?></text>
          <text x="462" y="238"><?= glp_l('Later', '后续随访') ?></text>
        </g>
      </svg>
      <p><?= glp_l('Units regained', '回升量') ?> <b>10</b><span><?= glp_l('Earlier loss', '此前减掉的量') ?> 20</span></p>
      <input data-enhance hidden type="range" min="0" max="30" value="10" step="1" aria-label="<?= glp_l('Weight units regained after a loss of 20', '此前减掉20个单位后回升的量') ?>">
      <output><?= glp_l('50% of the loss regained. +12.5% from 80. −10% from 100.', '回升量占此前减重的50%，相对80变化+12.5%，相对100变化−10%。') ?></output>
    </div>
    <?php
}

/** A schematic cubic, C(t) = (2700 / D) * u * (1 - u)^2, u = t / D, with fixed area 225. */
function glp_exposure(): void
{
    ?>
    <div class="g-model" data-model="exposure">
      <div class="g-units"><?= glp_l('Concentration in arbitrary units', '相对浓度（任意单位）') ?></div>
      <svg viewBox="0 0 560 246" role="img" aria-label="<?= glp_l('The dashed curve peaks at 100. The shaded curve spreads the same area over a different time. As it widens, the peak is lower and later.', '虚线峰值为100。阴影曲线覆盖的面积相同，时间越长，峰值越低，出现越晚。') ?>">
        <?php for ($j = 0; $j <= 4; $j++): $y = 208 - 44 * $j; ?>
          <path d="M58 <?= $y ?>h480" stroke="var(--rule-2)"/>
          <text x="46" y="<?= $y + 6 ?>" text-anchor="end"><?= 25 * $j ?></text>
        <?php endfor; ?>
        <?php for ($j = 0; $j <= 6; $j++): ?>
          <text x="<?= 58 + 80 * $j ?>" y="235" text-anchor="middle"><?= 2 * $j ?></text>
        <?php endfor; ?>
        <path d="M58 208c53.333 -396 106.667 0 160 0" stroke="var(--ink-3)" stroke-width="3" fill="none" stroke-dasharray="5 6"/>
        <path class="g-curve" d="M58 208c106.667 -198 213.333 0 320 0" stroke="var(--teal)" stroke-width="4" fill="var(--teal)" fill-opacity=".17"/>
        <path class="g-rule" d="M164.667 120V208" stroke="var(--teal)" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="164.667" cy="120" r="7" fill="var(--teal)" stroke="var(--sheet)" stroke-width="2"/>
      </svg>
      <p><?= glp_l('Time span in hours', '曲线持续时间（小时）') ?> <b>8</b><span><?= glp_l('Area', '面积') ?> <strong>225</strong></span></p>
      <input data-enhance hidden type="range" min="4" max="12" step=".5" value="8" aria-label="<?= glp_l('Time span of the shaded curve, in hours', '阴影曲线持续的小时数') ?>">
      <output><?= glp_l('Peak of 50 at 2.67 hours', '峰值50，在第2.67小时出现') ?></output>
    </div>
    <?php
}

/** A fixed 2% gain in weight with a variable change in height. No patient inputs. */
function glp_growth(): void
{
    ?>
    <div class="g-model" data-model="growth">
      <div class="g-units"><?= glp_l('Square area represents height squared', '正方形的面积表示身高的平方') ?></div>
      <svg viewBox="0 0 544 244" aria-hidden="true">
        <g stroke="var(--teal)" stroke-width="2" fill="var(--teal)" fill-opacity=".15">
          <rect x="60" y="40" width="150" height="150"/>
          <rect class="g-expanded" x="330" y="32.5" width="157.5" height="157.5" fill-opacity=".32"/>
          <rect x="330" y="40" width="150" height="150" fill="none" stroke="var(--ink-3)" stroke-dasharray="5 4"/>
        </g>
        <path d="M235 115h69l-10 -10m10 10-10 10" fill="none" stroke="var(--teal)" stroke-width="3"/>
        <g text-anchor="middle">
          <text x="135" y="121">100%</text>
          <text x="405" y="121" class="g-area">110.25%</text>
          <text x="135" y="224"><?= glp_l('At the start', '开始时') ?></text>
          <text x="405" y="224"><?= glp_l('Later', '随后') ?></text>
        </g>
      </svg>
      <p><?= glp_l('Increase in height', '身高增幅') ?> <b>5%</b><span><?= glp_l('Weight change fixed at +2%', '体重增幅固定为2%') ?></span></p>
      <input data-enhance hidden type="range" min="0" max="10" step="1" value="5" aria-label="<?= glp_l('Illustrative increase in height, percent', '假设身高增长百分比') ?>">
      <p><?= glp_l('Change in BMI', 'BMI变化') ?> <output>−7.5%</output></p>
    </div>
    <?php
}

/** Four equally deep triangular oxygen dips in a six-minute teaching strip. */
function glp_oxygen(): void
{
    ?>
    <div class="g-model" data-model="oxygen">
      <div class="g-units"><?= glp_l('Oxygen saturation (%)', '血氧饱和度（%）') ?></div>
      <svg viewBox="0 0 560 202" role="img" aria-label="<?= glp_l('Four oxygen drops of six percentage points in six minutes. Changing the duration alters the shaded area.', '六分钟内四次血氧饱和度下降，每次降低六个百分点。改变持续时间会改变阴影面积。') ?>">
        <?php for ($j = 0; $j < 4; $j++): $y = 28 + 40 * $j; ?>
          <path d="M68 <?= $y ?>h468" stroke="var(--rule-2)" stroke-dasharray="5 4"/>
          <text x="55" y="<?= $y + 6 ?>" text-anchor="end"><?= 96 - 2 * $j ?></text>
        <?php endfor; ?>
        <path d="M68 28H536" stroke="var(--teal)" stroke-width="2"/>
        <?php for ($j = 0; $j < 4; $j++): $x = 126.5 + 117 * $j; ?>
          <polygon points="<?= $x - 19.5 ?>,28 <?= $x ?>,148 <?= $x + 19.5 ?>,28"
            fill="var(--teal)" fill-opacity=".22" stroke="var(--teal)" stroke-width="3"/>
        <?php endfor; ?>
        <?php for ($j = 0; $j <= 6; $j++): ?>
          <text x="<?= 68 + 78 * $j ?>" y="188" text-anchor="middle"><?= $j ?></text>
        <?php endfor; ?>
      </svg>
      <div class="g-units"><?= glp_l('Minutes of an illustrative recording', '模拟记录时间（分钟）') ?></div>
      <p><?= glp_l('Duration of each dip', '每次下降持续时间') ?> <b>30 <?= glp_l('s', '秒') ?></b></p>
      <input data-enhance hidden type="range" min="15" max="75" step="5" value="30" aria-label="<?= glp_l('Duration of each oxygen dip, in seconds', '每次血氧下降的持续秒数') ?>">
      <p><?= glp_l('Four dips in six minutes', '六分钟内下降四次') ?><span><?= glp_l('Total shaded area', '阴影总面积') ?> <output>6 %·min</output></span></p>
    </div>
    <?php
}

/** Change only the water volume in an illustrative sample of fixed solute mass. */
function glp_urine(): void
{
    ?>
    <div class="g-model" data-model="urine">
      <svg viewBox="0 0 540 212" aria-hidden="true">
        <path d="M24 20V192H164V20" stroke="var(--ink-3)" fill="none" stroke-width="3"/>
        <rect x="27" width="134" y="110" height="80" fill="#d79a38" opacity="0.44"/>
        <?php for ($i = 0; $i <= 4; $i++): $y = 190 - $i * 40; ?>
          <path d="M148 <?= $y ?>h16" stroke="var(--ink-3)" stroke-width="2"/>
        <?php endfor; ?>
        <?php foreach ([glp_l('Albumin', '白蛋白'), glp_l('Creatinine', '肌酐')] as $i => $label): $y = 56 + 86 * $i; ?>
          <text x="200" y="<?= $y ?>"><?= $label ?></text>
          <text x="526" y="<?= $y ?>" text-anchor="end" class="g-solute"><?= $i ? '1.2 g/L' : '60 mg/L' ?></text>
          <rect x="200" width="326" y="<?= $y + 14 ?>" height="18" fill="var(--hover)"/>
          <rect x="200" width="163" y="<?= $y + 14 ?>" height="18" fill="<?= $i ? 'var(--ink-3)' : 'var(--teal)' ?>" class="g-concentration"/>
        <?php endforeach; ?>
      </svg>
      <p><?= glp_l('Sample volume', '样本体积') ?> <b>100 mL</b><span>UACR <strong>50 mg/g</strong></span></p>
      <input data-enhance hidden type="range" min="50" max="200" step="10" value="100" aria-label="<?= glp_l('Sample volume in millilitres', '尿样体积，单位为毫升') ?>">
      <output>60 mg/L ÷ 1.2 g/L = 50 mg/g</output>
    </div>
    <?php
}

/** Vary only the unobserved results, leaving the 80 observed people unchanged. */
function glp_missing(): void
{
    ?>
    <div class="g-model" data-model="missing">
      <svg viewBox="0 0 560 167" role="img" aria-label="<?= glp_l('Of 100 fictional participants, 48 met a threshold, 32 did not and 20 lack measurements. The last row shows an assumption about those 20.', '假设100人中有48人达标，32人未达标，20人缺少测量值。末行表示对这20人的假设。') ?>">
        <?php for ($i = 0; $i < 100; $i++):
            $x = 33 + 26 * ($i % 20);
            $y = 18 + 29 * intdiv($i, 20) + ($i >= 80 ? 14 : 0); ?>
          <?php if ($i < 48): ?>
            <circle cx="<?= $x ?>" cy="<?= $y ?>" r="9.5" fill="var(--teal)"/>
          <?php elseif ($i < 80): ?>
            <circle cx="<?= $x ?>" cy="<?= $y ?>" r="8.5" fill="none" stroke="var(--ink-3)" stroke-width="2"/>
          <?php else: ?>
            <rect x="<?= $x - 8 ?>" y="<?= $y - 8 ?>" width="16" height="16" rx="2" stroke-width="2" stroke="var(--accent)" fill="<?= $i < 92 ? 'var(--accent)' : 'none' ?>"/>
          <?php endif; ?>
        <?php endfor; ?>
        <path d="M20 126H540" stroke="var(--rule-2)" stroke-dasharray="4 4"/>
      </svg>
      <p><?= glp_l('Assumed to meet the threshold', '假设达标人数') ?> <b>12</b> / 20</p>
      <input data-enhance hidden type="range" min="0" max="20" step="1" value="12" aria-label="<?= glp_l('How many of the 20 with missing results met the threshold?', '缺少结果的20人中，假定有几人达标？') ?>">
      <p><?= glp_l('Among 80 measured', '80名有结果者中') ?> 60% <span><?= glp_l('Among all 100', '全组100人中') ?> <output>60%</output></span></p>
    </div>
    <?php
}

/** Fixed-horizon teaching example. No trial hazard ratios or patient data are used. */
function glp_risk(): void
{
    ?>
    <div class="g-model" data-model="risk">
      <p><?= glp_l('Starting risk over five years', '初始五年风险') ?> <b>10%</b></p>
      <input data-enhance hidden type="range" min="1" max="30" step="1" value="10" aria-label="<?= glp_l('Starting five-year risk in a fictional group, in percent', '假设人群的初始五年风险百分比') ?>">
      <svg viewBox="0 0 560 166" aria-hidden="true">
        <?php foreach ([glp_l('Comparison group', '对照组'), glp_l('With treatment', '治疗组')] as $idx => $label): $y = 22 + $idx * 66; ?>
          <text x="16" y="<?= $y ?>"><?= $label ?></text>
          <text class="g-tally" x="544" y="<?= $y ?>" text-anchor="end"><?= $idx ? 80 : 100 ?> / 1,000</text>
          <rect x="16" y="<?= $y + 10 ?>" width="528" height="22" fill="var(--hover)"/>
          <rect class="g-nrisk" x="16" y="<?= $y + 10 ?>" width="<?= $idx ? 140.8 : 176 ?>" height="22" fill="<?= $idx ? 'var(--teal)' : 'var(--ink-3)' ?>"/>
        <?php endforeach; ?>
        <?php for ($i = 0; $i <= 3; $i++): $x = 16 + $i * 176; ?>
          <text x="<?= $x ?>" text-anchor="<?= $i === 0 ? 'start' : ($i === 3 ? 'end' : 'middle') ?>" y="152"><?= 100 * $i ?></text>
        <?php endfor; ?>
      </svg>
      <output><?= glp_l('100 versus 80 events per 1,000 people. 20 fewer.', '每1,000人中分别有100人和80人发生事件，减少20人。') ?></output>
    </div>
    <?php
}

/** Keep both outcome counts fixed and move only their overlap. Fictional data. */
function glp_overlap(): void
{
    $outcomes = [
        'walk' => [50, glp_l('Walking improved only', '仅步行改善')],
        'both' => [10, glp_l('Both outcomes', '两者都有')],
        'sick' => [15, glp_l('Disruptive nausea only', '仅有影响生活的恶心')],
        'neither' => [25, glp_l('Neither outcome', '两者都没有')],
    ];
    ?>
    <div class="g-model" data-model="overlap">
      <svg viewBox="0 0 560 154" role="img" aria-label="<?= glp_l('Each mark represents one of 100 people. A ring indicates improved walking. A cross indicates disruptive nausea. Counts are given below.', '每个图形代表100人中的一人。圆环表示步行改善，叉号表示恶心影响生活。各组人数见下表。') ?>">
        <defs>
          <g id="g-walk"><circle r="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="3"/></g>
          <g id="g-sick" fill="none" stroke="var(--accent)" stroke-linecap="round" stroke-width="3.2"><path d="M-5-5 5 5M-5 5 5-5"/></g>
          <g id="g-both"><use href="#g-walk"/><use href="#g-sick"/></g>
          <g id="g-neither"><circle r="4" fill="var(--ink-3)"/></g>
        </defs>
        <g class="g-people">
          <?php for ($j = 0; $j < 100; $j++): ?>
            <use x="<?= 14 + ($j % 20) * 28 ?>" y="<?= 17 + intdiv($j, 20) * 30 ?>" href="#g-<?= $j < 50 ? 'walk' : ($j < 60 ? 'both' : ($j < 75 ? 'sick' : 'neither')) ?>"/>
          <?php endfor; ?>
        </g>
      </svg>
      <p><?= glp_l('People with both outcomes', '同时有两种结局的人数') ?> <b>10</b></p>
      <input data-enhance hidden type="range" min="0" max="25" value="10" step="1" aria-label="<?= glp_l('People with both outcomes', '同时有两种结局的人数') ?>">
      <div class="g-outcomes">
        <?php foreach ($outcomes as $id => [$value, $name]): ?>
          <div><svg viewBox="-14 -14 28 28" aria-hidden="true"><use href="#g-<?= $id ?>"/></svg><?= h($name) ?><output><?= $value ?></output></div>
        <?php endforeach; ?>
      </div>
    </div>
    <?php
}

/** Questions stay in the page. No form submission or storage of health information. */
function glp_visit(): void
{
    $questions = [
        ['Which change matters most to me, and how could we measure it?', '我最希望哪方面得到改善？可以如何衡量？'],
        ['What are my options, including continuing my present care?', '包括维持现有治疗在内，我有哪些选择？'],
        ['For people like me, how often did the benefit occur and over how long?', '与我情况相近的人中，有多少人在多长时间内获益？'],
        ['Which active ingredients, formulation and indication are we discussing?', '我们讨论的具体成分、剂型和适应证是什么？'],
        ['Do any of my medicines overlap or need a review, especially insulin?', '现有用药有没有重复或需要复核的地方，尤其是胰岛素？'],
        ['How could my medical history change the benefits or risks?', '我的病史会如何影响可能的获益和风险？'],
        ['How would we protect nutrition, hydration, strength and daily function?', '如何保证营养和水分摄入，维持力量及日常活动能力？'],
        ['What should I do if I feel unwell, cannot eat or drink, or have low glucose?', '如果不舒服、无法进食饮水或发生低血糖，我该怎么办？'],
        ['Which symptoms need urgent help, and whom should I contact?', '哪些症状需要紧急就医？应联系谁？'],
        ['How do pregnancy plans, contraception or breastfeeding affect the options?', '备孕、避孕或哺乳会怎样影响选择？'],
        ['What do I need to tell the team before a procedure or anaesthetic?', '手术、检查或麻醉前，需要向医疗团队说明什么？'],
        ['What if treatment is unaffordable, interrupted or unavailable?', '如果费用难以承担、治疗中断或缺药，怎么办？'],
        ['When will we review results and what would make us reconsider?', '什么时候复查？什么情况会让我们重新考虑方案？'],
    ];
    ?>
    <div data-model="visit" id="g-visit">
      <div class="g-choices" role="group" aria-label="<?= glp_l('Select questions for a clinical visit', '选择就诊时想问的问题') ?>">
        <?php foreach ($questions as $question): ?>
          <label><input type="checkbox" autocomplete="off"><span><?= h(glp_l(...$question)) ?></span></label>
        <?php endforeach; ?>
      </div>
      <div class="g-visit-buttons" data-enhance hidden>
        <button type="button" id="g-copy" class="chip" disabled><?= glp_l('Copy selected', '复制所选') ?></button>
        <button type="button" id="g-print" class="chip" disabled><?= glp_l('Print selected', '打印所选') ?></button>
        <button type="button" id="g-reset" class="chip" disabled><?= glp_l('Clear', '清空') ?></button>
        <output id="g-chosen" role="status"></output>
        <textarea id="g-copy-area" aria-label="<?= glp_l('Selected questions', '已选问题') ?>" rows="6" readonly hidden></textarea>
      </div>
    </div>
    <?php
}
