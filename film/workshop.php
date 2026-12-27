<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';
$tx = static fn(string $en, string $zh): string => h(is_zh() ? $zh : $en);
$title = is_zh() ? '最后一盏灯' : 'The Last Lamp';
$descriptions = [
    ['On the pier', '走上栈桥', 'A cart rolls right as the ferry enters the harbour. Leave time to find all three shapes, including the tower.', '小车向右行驶，渡船进港。留出时间，让观众找到小车、渡船与灯塔。'],
    ['The latch', '灯芯搭扣', 'A close view establishes the shape of the amber core and the clasp holding it. How soon can you identify both?', '特写交代琥珀色灯芯的形状与固定它的搭扣。看清两者要多久？'],
    ['A dark beacon', '熄灭的信标', 'The empty socket echoes the core. Follow the ferry, then look up the tower. Which detail catches your eye first?', '空槽与灯芯形状呼应。跟随渡船，再看塔顶。什么细节最先吸引你的视线？'],
    ['The choice', '抉择', 'The lamp stops, dips and releases the latch. Change the pause and decide when hesitation reads as a choice.', '小灯停下、下沉，松开搭扣。改变停顿长度，判断犹豫在何时变成了决心。'],
    ['The handover', '交出灯芯', 'The cart sends its core across the gap. Watch the empty socket after the launch, then the light arriving at the tower.', '小车把灯芯抛向塔顶。先看发射后的空槽，再看灯芯到达信标的瞬间。'],
    ['Light returns', '光又回来了', 'The beam passes over the ferry and finds the empty cart. Let the audience connect the last image with the first.', '光束扫过渡船，照到空了的小车。让观众把最后的画面和开场联系起来。']
];
page_head($title, 'workshop', ['scripts'=>['assets/js/last-lamp.js', 'assets/js/workshop.js']]);
?>
<div class="wrap lamp">
  <?= crumbs([[h(t('Atlas')), url('index.php')], [$tx('Short film studio','短片工作室'), url('course.php',['c'=>'studio'])], [h($title), null]]) ?>
  <header class="lamp-heading">
    <div>
      <div class="eyebrow"><?= $tx('Six-shot editing exercise · Silent animation', '六镜头剪辑练习 · 无声动画') ?></div>
      <h1 class="page-title"><?= h($title) ?></h1>
    </div>
    <div class="lamp-actions">
      <a class="w-btn" href="<?= h(asset('assets/video/last-lamp.mp4')) ?>" download="the-last-lamp.mp4"><?= $tx('Original film · 1080p', '原片 · 1080p') ?> ↓</a>
      <a class="w-btn" href="<?= h(asset('assets/video/last-lamp-kit.zip')) ?>" download="last-lamp-kit.zip"><?= $tx('Project files', '工程文件') ?> ↓</a>
    </div>
  </header>
  <div class="lamp-work">
    <section class="lamp-view" aria-label="<?= $tx('Preview window', '预览窗口') ?>">
      <div class="lamp-img">
        <canvas id="picture" width="1280" height="720" role="img" aria-label="<?= $tx('An illuminated brass cart on a pier at dusk', '黄昏的栈桥上，黄铜小车亮着灯') ?>"></canvas>
        <svg id="thirds" viewBox="0 0 3 3" preserveAspectRatio="none" hidden aria-hidden="true">
          <path d="M1 0V3 M2 0V3 M0 1H3 M0 2H3" fill="none" stroke="white" stroke-opacity=".65" vector-effect="non-scaling-stroke" stroke-width="1.5"/>
        </svg>
      </div>
      <div class="lamp-controls">
        <input type="range" id="seek" aria-label="<?= $tx('Sequence frame','时间线帧号') ?>" min="0" max="575" value="0">
        <div class="lamp-line">
          <button type="button" id="play" class="w-btn primary"><?= $tx('Play','播放') ?></button>
          <button type="button" id="prev" class="w-btn" aria-label="<?= $tx('Previous frame','上一帧') ?>">−1</button>
          <button type="button" id="next" class="w-btn" aria-label="<?= $tx('Next frame','下一帧') ?>">+1</button>
          <span id="tc" class="lamp-tc">00:00:00:00</span>
          <span class="lamp-frame" id="which"></span>
        </div>
        <div class="lamp-opts">
          <label><input id="loop" type="checkbox"> <?= $tx('Loop selected shot','循环所选镜头') ?></label>
          <label><input id="guides" type="checkbox"> <?= $tx('Show thirds','显示三分线') ?></label>
        </div>
      </div>
      <noscript><p><?= $tx('Download the original film above or enable JavaScript to use the editor.', '可在上方下载原片，或启用 JavaScript 使用剪辑器。') ?></p></noscript>
    </section>
    <section class="lamp-card" aria-labelledby="shot-name">
      <div class="lamp-line">
        <span class="lamp-code" id="code">A</span>
        <h2 id="shot-name"><?= $tx($descriptions[0][0], $descriptions[0][1]) ?></h2>
      </div>
      <p id="shot-notes"><?= $tx($descriptions[0][2], $descriptions[0][3]) ?></p>
      <div class="lamp-length">
        <label for="duration"><?= $tx('Shot duration · frames','镜头时长 · 帧') ?></label>
        <input type="number" min="12" max="240" step="1" id="duration" value="96">
      </div>
      <input type="range" min="12" max="240" step="1" id="length" value="96" aria-label="<?= $tx('Shot length in frames','镜头长度，单位为帧') ?>">
      <dl class="lamp-facts">
        <div><dt><?= $tx('Time in shot','镜头时长') ?></dt><dd id="duration-s">4.00 s</dd></div>
        <div><dt><?= $tx('Playback speed','播放速度') ?></dt><dd id="speed">100%</dd></div>
        <div><dt><?= $tx('In / out','入点 / 出点') ?></dt><dd id="range">0 / 96</dd></div>
      </dl>
      <button id="restore" type="button" class="w-btn"><?= $tx('Restore this shot','恢复本镜头') ?></button>
      <p class="lamp-small"><?= $tx('Length changes retime the entire shot. The out frame belongs to the next shot.', '更改长度会让整个镜头变速。出点对应下一镜的首帧。') ?></p>
    </section>
  </div>
  <section class="lamp-track">
    <div class="lamp-line">
      <h2><?= $tx('Sequence', '时间线') ?></h2>
      <span id="total" class="lamp-tc"></span>
      <span class="lamp-small">24 fps</span>
      <button type="button" id="reset" class="w-btn"><?= $tx('Reset all', '全部复原') ?></button>
    </div>
    <div id="strip" class="lamp-strip" role="group" aria-label="<?= $tx('Choose a shot to edit','选择要编辑的镜头') ?>"></div>
    <div class="lamp-ruler" aria-hidden="true"><div id="blocks"></div><i id="needle"></i></div>
    <div class="lamp-line lamp-file">
      <a href="#" class="w-btn primary" id="save" download="last-lamp.json"><?= $tx('Save edit list', '保存剪辑表') ?> ↓</a>
      <button type="button" class="w-btn" id="load"><?= $tx('Load edit list', '加载剪辑表') ?></button>
      <input type="file" id="import" accept="application/json,.json" hidden>
      <span id="notice" role="status"></span>
    </div>
  </section>
  <section class="lamp-instructions">
    <div>
      <h2><?= $tx('Try a different choice', '换一个剪法') ?></h2>
      <p><?= $tx('Watch the approved cut first. Change D from 96 to 48 frames, then give F those 48 frames. The film still runs for 24 seconds. Does the lamp now seem more decisive? Does the last shot hold too long?', '先观看定剪版。把 D 从 96 帧改为 48 帧，把省出的 48 帧加给 F，片长仍为 24 秒。现在小灯显得更果断吗？末镜是否停留太久？') ?></p>
      <p><?= $tx('The ruler shows each shot’s share of the running time. Choose a thumbnail to start there. Use the arrow keys in the player to inspect a frame and the space bar to play or pause.', '刻度条显示各镜头在总时长中的占比。点击缩略图即可从该镜头开始。在播放器中用方向键逐帧观察，用空格键播放或暂停。') ?></p>
      <a href="<?= h(url('lesson.php',['c'=>'studio','l'=>'transfer'])) ?>"><?= $tx('Study the handover', '研究交出灯芯的镜头') ?> →</a>
    </div>
    <div>
      <h2><?= $tx('Keep your cut', '保留你的剪辑') ?></h2>
      <p><?= $tx('The six scenes are drawn locally at each frame. Save the shot lengths as a small JSON file before closing the page. Load it here to resume, or use the project files to render an MP4 on your computer. The downloaded original always contains the approved 576 frames.', '六个场景在本地逐帧绘制。关闭页面前可把各镜长度保存成小型 JSON 文件。将它读回此页即可继续剪辑，也可配合工程文件在电脑上输出 MP4。原片下载始终保留定剪版的 576 帧。') ?></p>
      <p><?= $tx('The reference film is silent. The sound course treats a possible soundtrack as a separate production exercise.', '参考片为无声作品。声音课把为它设计声音作为独立的制作练习。') ?></p>
      <a href="<?= h(url('course.php',['c'=>'studio'])) ?>"><?= $tx('Open the production brief', '打开短片制作任务') ?> →</a>
    </div>
  </section>
</div>
<script id="lamp-data" type="application/json"><?= json_embed(array_map(static fn($s)=>is_zh()?[$s[1],$s[3]]:[$s[0],$s[2]], $descriptions)) ?></script>
<?php page_foot(); ?>
