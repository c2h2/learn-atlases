<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';

$tr = static fn(string $en, string $zh): string => h(is_zh() ? $zh : $en);
$spec = read_json(__DIR__ . '/data/workshop.json');
$title = is_zh() ? '塑造一个测试音' : 'Shape a test tone';
$intro = is_zh()
    ? '把一个明亮的测试音调得柔和、略偏右。对比处理前后的波形与谐波，再导出立体声 WAV。所有步骤都能静音完成。'
    : 'Turn one bright tone into a softer sound just right of centre. Compare the waveforms and harmonics, then export a stereo WAV. Every step works silently.';
$lesson = static fn(string $c, string $l): string => h(url('lesson.php', ['c' => $c, 'l' => $l]));
page_head($title, 'workshop', [
    'description' => $intro,
    'scripts' => ['assets/js/workshop-signal.js', 'assets/js/workshop.js']
]);
?>
<div class="wrap tone" id="tone-lab">
  <?= crumbs([[h(t('Atlas')), url('index.php')], [$tr('Synthesis', '声音合成'), url('course.php', ['c'=>'synth'])], [$tr('Signal chain workshop', '信号链工作坊'), null]]) ?>
  <header class="tone-head">
    <div>
      <h1 class="page-title"><?= h($title) ?></h1>
      <p><?= h($intro) ?></p>
    </div>
    <div class="tone-files">
      <button type="button" class="w-btn primary" id="tone-wave" disabled>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4"/></svg>
        <?= $tr('Export B as WAV', '导出 B 的 WAV') ?>
      </button>
      <button type="button" class="w-btn" id="tone-save" disabled><?= $tr('Save settings', '保存设置') ?></button>
      <button type="button" class="w-btn" id="tone-open" disabled><?= $tr('Load settings', '载入设置') ?></button>
      <input type="file" id="tone-file" hidden accept=".json,application/json" aria-label="<?= $tr('Tone settings file', '测试音设置文件') ?>">
      <span id="tone-file-status" role="status"><?= $tr('1.50 s · 48 kHz · 16-bit stereo PCM', '1.50 秒 · 48 kHz · 16 位立体声 PCM') ?></span>
    </div>
  </header>
  <noscript><p class="tone-fallback"><?= $tr('Enable JavaScript for this local signal experiment. The guide and linked chapters below remain available.', '启用 JavaScript 可在本机操作信号实验。下方说明与课程链接仍可阅读。') ?></p></noscript>
  <section class="tone-deck" aria-label="<?= $tr('Signal chain', '信号链') ?>">
    <div class="tone-screen tone-transport">
        <div class="tone-buttons">
          <?php foreach (['input'=>['A · Input', 'A · 原音'], 'output'=>['B · Output', 'B · 输出']] as $id => $labels): ?>
          <button type="button" class="tone-play" id="tone-<?= $id ?>" aria-pressed="false" disabled
                  aria-label="<?= $tr('Play ', '试听') . $tr(...$labels) ?>">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8Z"/></svg><?= $tr(...$labels) ?>
          </button>
          <?php endforeach; ?>
          <button type="button" id="tone-stop" disabled>
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="2"/></svg><?= $tr('Stop', '停止') ?>
          </button>
        </div>
        <div class="tone-listen" id="tone-listen" role="status"><?= $tr('Start at low volume.', '请先调低音量。') ?></div>
    </div>
    <div class="tone-screen tone-displays">
      <div class="tone-chart-title">
        <h2><?= $tr('Waveform', '波形') ?></h2>
        <div class="tone-zoom" role="group" aria-label="<?= $tr('Waveform timescale', '波形时间范围') ?>">
          <button type="button" id="tone-all" aria-pressed="true" disabled><?= $tr('Full tone', '全程') ?></button>
          <button type="button" id="tone-detail" aria-pressed="false" disabled><?= $tr('Two cycles', '两个周期') ?></button>
        </div>
      </div>
      <svg id="tone-scope" class="tone-graph" role="img" aria-label="<?= $tr('Input and both output channels on one amplitude scale', '原音与两条输出声道使用同一振幅刻度') ?>"></svg>
      <dl class="tone-meters">
        <?php foreach (['source'=>['Peak','峰值'], 'left'=>['Left peak', '左峰值'], 'right'=>['Right peak', '右峰值'], 'rms'=>['Stereo RMS', '立体声均方根']] as $id => $labels): ?>
        <div>
          <dt><?= $id === 'source' ? '<b class="tone-a">A</b>' : '<b class="tone-b">B</b>' ?> · <?= $tr(...$labels) ?></dt>
          <dd><strong id="tone-<?= $id ?>">—</strong> <span>dBFS</span></dd>
        </div>
        <?php endforeach; ?>
      </dl>
      <div class="tone-chart-title">
        <h2><?= $tr('Harmonics', '谐波') ?></h2>
        <span><?= $tr('dB relative to each fundamental', '相对各自基频的分贝数') ?></span>
      </div>
      <p class="visually-hidden" id="tone-hint"><?= $tr('Select a multiple below the graph to compare its level in A and B.', '选择图下的频率倍数，对比该谐波在 A 与 B 中的电平。') ?></p>
      <svg class="tone-graph" id="tone-bars" role="img" aria-label="<?= $tr('Relative harmonic levels in input A and output B', '原音 A 与输出 B 的相对谐波电平') ?>"></svg>
      <div class="tone-harmonics" role="group" aria-label="<?= $tr('Inspect a harmonic', '检查一项谐波') ?>" aria-describedby="tone-hint">
        <?php for ($k = 1; $k <= 8; $k++): ?>
        <button type="button" data-harmonic="<?= $k ?>" aria-pressed="<?= $k === 8 ? 'true' : 'false' ?>" disabled><?= $k ?>×</button>
        <?php endfor; ?>
      </div>
      <div class="tone-picked" aria-live="polite">
        <strong id="tone-hertz">—</strong>
        <span class="tone-a" id="tone-before">A</span>
        <span class="tone-b" id="tone-after">B</span>
        <span id="tone-diff">Δ</span>
      </div>
    </div>
    <div class="tone-controls">
      <div class="tone-group-head">
        <h2><?= $tr('Signal path', '信号路径') ?></h2>
        <button class="w-btn" type="button" id="tone-reset" disabled>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8a7 7 0 1 1 .8 6M3 3v5h5"/></svg><?= $tr('Reset', '复原') ?>
        </button>
      </div>
      <?php foreach ($spec['groups'] as $i=>$group): ?>
      <section class="tone-stage" aria-labelledby="tone-stage-<?= $i ?>">
        <h3 id="tone-stage-<?= $i ?>"><span>0<?= $i + 1 ?></span><?= $tr(...$group['label']) ?></h3>
        <?php foreach ($group['controls'] as $field): $id = h($field['id']); ?>
        <div class="tone-field">
          <label for="tone-<?= $id ?>"><?= $tr(...$field['label']) ?><?php if ($id === 'pan'): ?><span id="tone-direction" aria-hidden="true"></span><?php endif; ?></label>
          <input id="tone-<?= $id ?>" type="range" min="<?= $field['min'] ?>" max="<?= $field['max'] ?>"
                 step="<?= $field['step'] ?>" value="<?= $field['default'] ?>" disabled>
          <label class="tone-exact">
            <input id="tone-value-<?= $id ?>" type="number" min="<?= $field['min'] ?>" max="<?= $field['max'] ?>"
                   step="<?= $field['step'] ?>" value="<?= $field['default'] ?>" disabled
                   aria-label="<?= $tr(...$field['label']) ?> (<?= h($field['unit']) ?>)"
                   aria-describedby="tone-entry-hint">
            <?= h($field['unit']) ?>
          </label>
        </div>
        <?php endforeach; ?>
        <div class="tone-response">
          <span><?= $tr(...[
              ['8th harmonic change', '第八谐波变化'],
              ['Release ends at', '释音结束时刻'],
              ['Right minus left peak', '右峰值减左峰值']
          ][$i]) ?></span>
          <strong id="tone-response-<?= $i ?>">—</strong>
        </div>
        <?php if ($i === 2): ?>
        <div class="tone-response tone-high">
          <span><?= $tr('Higher peak', '较高峰值') ?></span>
          <strong id="tone-peak">—</strong>
        </div>
        <?php endif; ?>
      </section>
      <?php endforeach; ?>
      <p id="tone-entry-hint"><?= $tr('Type a value or drag. Values snap to the nearest step. Negative pan moves left.', '可直接输入数值或拖动滑块，结果会取最接近的一档。声像为负时偏左。') ?></p>
    </div>
  </section>
  <section class="tone-challenge" aria-labelledby="tone-mission">
    <div class="tone-group-head">
      <h2 id="tone-mission"><?= $tr('Challenge · A soft entrance', '挑战 · 柔和起音') ?></h2>
      <span class="tone-progress" id="tone-progress" role="status"></span>
    </div>
    <p><?= $tr('Make B rise slowly and sit to the right. Meet all four targets together, then save the settings and try the same decisions in your workstation.', '让 B 缓缓升起，位置略靠右。同时达到四项目标，保存设置，再到自己的工作站里试着重现。') ?></p>
    <ol class="tone-goals">
      <?php foreach ([
        ['Contour','轮廓','Attack 80–150 ms and release 300–400 ms.','起音 80–150 毫秒，释音 300–400 毫秒。'],
        ['Brightness','明亮度','Lower the 8th harmonic by 8–12 dB relative to the fundamental.','相对基频，让第八谐波降低 8–12 dB。'],
        ['Placement','位置','Bring the right peak 3–6 dB above the left.','右声道峰值比左侧高 3–6 dB。'],
        ['Headroom','余量','Keep the higher peak between −18 and −14 dBFS.','较高一侧的峰值在 −18 到 −14 dBFS 之间。']
      ] as $i=>[$label,$zh,$enText,$zhText]): ?>
      <li>
        <div class="tone-check"><span aria-hidden="true">○</span><b><?= $tr($label,$zh) ?></b></div>
        <p><?= $tr($enText,$zhText) ?></p>
        <div class="tone-result" id="tone-result-<?= $i ?>">—</div>
      </li>
      <?php endforeach; ?>
    </ol>
    <details>
      <summary><?= $tr('Try one solution', '试试一种解法') ?></summary>
      <p><?= $tr('Reset to 200 Hz. Choose a 500 Hz cutoff, 100 ms attack, 350 ms release and 30% right pan. Set output gain to −2 dB. The eighth harmonic falls by about 9.8 dB and the right peak reaches roughly −15.5 dBFS. Now double the fundamental. Which targets change?', '复原到 200 Hz。把截止频率设为 500 Hz，起音 100 毫秒，释音 350 毫秒，声像偏右 30%，输出增益 −2 dB。第八谐波约降低 9.8 dB，右侧峰值约为 −15.5 dBFS。现在把基频翻倍。哪些目标会改变？') ?></p>
    </details>
    <details>
      <summary><?= $tr('Check your prediction at 400 Hz', '核对基频为 400 Hz 时的结果') ?></summary>
      <p><?= $tr('With the settings above, doubling the fundamental moves the eighth harmonic from 1600 to 3200 Hz. Its relative level now drops by 14.0 dB, missing the brightness target. The right peak changes to −17.1 dBFS and still passes. Double the cutoff to 1000 Hz. The ratio of each frequency to the cutoff returns to its original value and all four targets pass again.', '沿用上面的设置，把基频翻倍。第八谐波便从 1600 Hz 升到 3200 Hz。它的相对电平下降 14.0 dB，明亮度未达标。右侧峰值变为 −17.1 dBFS，仍在要求范围内。把截止频率也翻倍到 1000 Hz，谐波频率与截止频率之比恢复原值，四项便再次全部达标。') ?></p>
    </details>
  </section>
  <section class="tone-notes" aria-label="<?= $tr('Reading the experiment', '解读实验') ?>">
    <div>
      <h2><?= $tr('Follow the signal', '追踪信号') ?></h2>
      <p><?= $tr('A contains eight sine components at whole multiples of the fundamental. Their amplitudes follow 1, ½, ⅓ and so on, scaled together. Changing the fundamental changes both A and B. A is centred, with a 5 ms fade in and 20 ms fade out.', 'A 将基频整数倍上的八个正弦分量相加，振幅按 1、½、⅓ 等比例排列，再共同缩放。改变基频会同时改变 A 和 B。A 位于中央，淡入 5 毫秒，淡出 20 毫秒。') ?></p>
      <p><?= $tr('B applies a one-pole low-pass filter with a half-power cutoff. Its linear envelope rises to full level, decays to the sustain percentage and holds until 800 ms. Release then takes it to zero. Equal-power panning distributes the signal between left and right before the final gain.', 'B 使用一阶低通滤波器，截止处功率减半。线性包络先上升到满电平，衰减到设定的延音百分比，保持到 800 毫秒。随后进入释音并降到零。等功率声像把信号分到左右声道，再施加最终增益。') ?></p>
      <div class="tone-lessons">
        <a href="<?= $lesson('synth','oscillator') ?>"><?= $tr('Oscillators', '振荡器') ?> →</a>
        <a href="<?= $lesson('synth','lowpass') ?>"><?= $tr('Low-pass filters', '低通滤波器') ?> →</a>
        <a href="<?= $lesson('synth','contour') ?>"><?= $tr('Envelopes', '包络') ?> →</a>
      </div>
    </div>
    <div>
      <h2><?= $tr('Read the measurements', '读懂测量') ?></h2>
      <p><?= $tr('The overview shows the range of samples in each 10 ms window. All three traces share a scale that adjusts to the highest peak. Zoom into two cycles at 700 ms for individual samples. The meters show sample peaks for A and B, plus B’s root mean square over both channels and all 1.50 seconds. A silent side reads −∞ dBFS.', '全程图展示每个 10 毫秒时间窗内的采样范围。三条波形共用振幅刻度，随最高峰值调整。放大到 700 毫秒处的两个周期，可查看逐个采样。电平表显示 A、B 的采样峰值，以及 B 的两个声道在完整 1.50 秒内的均方根。无信号的一侧读数为 −∞ dBFS。') ?></p>
      <p><?= $tr('Select a bar or a multiple below it. Each height compares a harmonic with its own fundamental over 650–750 ms. The window covers whole cycles. Changing the gain moves the peak while these ratios barely change. The challenge uses readings rounded to one decimal place.', '选择柱条或下方的频率倍数。柱高表示 650–750 毫秒内谐波相对各自基频的电平。这个时间窗覆盖整数个周期。改变增益会移动峰值，这些比例则几乎不变。挑战按四舍五入到一位小数的读数判定。') ?></p>
      <div class="tone-lessons">
        <a href="<?= $lesson('console','pan') ?>"><?= $tr('Panning', '声像') ?> →</a>
        <a href="<?= $lesson('finish','meters') ?>"><?= $tr('Metering', '电平测量') ?> →</a>
      </div>
    </div>
    <div>
      <h2><?= $tr('Take it into your DAW', '带到工作站里') ?></h2>
      <p><?= $tr('Only the two play buttons start sound. Stop, Escape, adjusting a signal control or hiding the tab ends playback. The monitor plays 20 dB below the sample values. Lower your playback level before opening the unattenuated WAV.', '只有两个试听按钮能启动声音。按停止或 Esc、调节信号参数或隐藏标签页都会停止。试听时比采样值低 20 dB。导出的 WAV 未经这一衰减，打开之前请调低回放电平。') ?></p>
      <p><?= $tr('The WAV contains B as 72,000 stereo frames. Import it at 48 kHz with normalisation and time stretching off to check the peaks. Save the settings as JSON to recreate the same comparison here. Rendering, playback and file handling all happen in this tab.', 'WAV 包含 B 的 72,000 个立体声采样帧。按 48 kHz 导入，关闭归一化和时间伸缩，核对峰值。把设置保存为 JSON 就能在这里重现比较。渲染、试听和文件处理都在当前标签页完成。') ?></p>
      <div class="tone-lessons">
        <a href="<?= $lesson('print','wordlength') ?>"><?= $tr('PCM word length', 'PCM 字长') ?> →</a>
        <a href="<?= $lesson('print','handoff') ?>"><?= $tr('Delivery checks', '交付检查') ?> →</a>
      </div>
    </div>
  </section>
</div>
<script type="application/json" id="tone-spec"><?= json_embed($spec) ?></script>
<?php page_foot(); ?>
