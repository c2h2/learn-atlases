<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';

$tx = static fn(string $en, string $zh): string => h(is_zh() ? $zh : $en);
$title = is_zh() ? '数清盘中的零件' : 'Count the parts';
$lesson = static fn(string $c, string $l): string => h(url('lesson.php', ['c'=>$c, 'l'=>$l]));
$stages = [
    'camera'    => ['Camera', '原图'],
    'filtered'  => ['Filtered', '滤波'],
    'threshold' => ['Threshold', '阈值分割'],
    'mask'      => ['Final mask', '最终掩膜'],
    'truth'     => ['Ground truth', '标注真值'],
    'errors'    => ['Errors', '误差图']
];
$slider = static function (string $name, string $label, int $min, int $max, float $step = 1): void {
    ?>
    <div class="tray-slider" id="<?= $name ?>-control">
      <label for="<?= $name ?>"><?= $label ?> <output for="<?= $name ?>" id="<?= $name ?>-value"></output></label>
      <input type="range" id="<?= $name ?>" min="<?= $min ?>" max="<?= $max ?>" step="<?= $step ?>">
    </div>
    <?php
};
page_head($title, 'workshop', ['scripts'=>['assets/js/tray.js','assets/js/workshop.js']]);
?>
<div class="wrap tray">
  <?= crumbs([[h(t('Atlas')), url('index.php')], [$tx('Binary Shapes','二值形状'), url('course.php',['c'=>'shapes'])], [h($title), null]]) ?>
  <header class="tray-header">
    <div>
      <div class="eyebrow"><?= $tx('Image processing workshop', '图像处理工作坊') ?></div>
      <h1 class="page-title"><?= h($title) ?></h1>
      <p><?= $tx('Separate metal from the tray. Keep the holes clear and reject bright specks of dust.', '从托盘背景中分离出金属零件。保留零件上的孔，滤掉反光的尘粒。') ?></p>
    </div>
    <div class="tray-actions">
      <button type="button" id="challenge" class="w-btn primary" aria-expanded="false" aria-controls="mission"><?= $tx('Try the two-tray challenge', '挑战两盘零件') ?></button>
      <button type="button" id="reset" class="w-btn"><?= $tx('Reset', '重置') ?></button>
    </div>
  </header>
  <noscript><p><?= $tx('Enable JavaScript to generate the trays and experiment with the detector.', '请启用 JavaScript，以生成托盘图像并调整检测器。') ?></p></noscript>

  <section id="mission" class="tray-card" hidden>
    <div class="tray-goal">
      <div>
        <h2><?= $tx('One detector, two trays', '两盘零件，共用一套参数') ?></h2>
        <p><?= $tx('Match the true count and reach 92% mask IoU on each tray. Tune on A with the camera locked. Run the same detector on B once before using B for practice.', '两盘都要数对零件，且各自的掩膜交并比都要达到 92%。先在 A 盘调参，拍摄条件已经锁定。用相同参数测一次 B 盘，此后再看 B 盘就只算练习。') ?></p>
        <details>
          <summary><?= $tx('Hint for the shaded side', '暗部调参提示') ?></summary>
          <p><?= $tx('Inspect missed pixels near the right edge. Try a 3 × 3 median and compare each pixel with its neighbourhood. Reduce the local margin until the metal connects, then remove small islands. Check whether closing repairs any gaps.', '点看右边缘附近的漏检像素。试试 3 × 3 中值滤波，再让各像素与附近的灰度均值比较。逐步减小局部偏移量，直到断开的金属区域重新连通。再清除小斑点，看看闭运算能否弥合细缝。') ?></p>
        </details>
      </div>
      <div class="tray-check">
        <strong id="goal-a"></strong>
        <button type="button" id="reveal" class="w-btn primary" aria-controls="result"><?= $tx('Check tray B', '测试 B 盘') ?></button>
      </div>
    </div>
    <div id="result" hidden>
      <div class="tray-pair">
        <figure><canvas id="other-camera" width="384" height="240" role="img" aria-label="<?= $tx('Camera image of tray B','B 盘原图') ?>"></canvas><figcaption><?= $tx('B · Camera','B 盘 · 原图') ?></figcaption></figure>
        <figure><canvas id="other-errors" width="384" height="240" role="img" aria-label="<?= $tx('Error map on tray B','B 盘误差图') ?>"></canvas><figcaption><?= $tx('B · Errors','B 盘 · 误差图') ?></figcaption></figure>
      </div>
      <div>
        <strong id="verdict" role="status"></strong>
        <p id="other-scores"></p>
        <p id="other-note"></p>
        <a id="open-other" target="_blank" rel="noopener"><?= $tx('Inspect tray B in a new tab', '在新标签页中细看 B 盘') ?> ↗</a>
        <details id="solution">
          <summary><?= $tx('Work through a passing detector', '查看一套达标方案') ?></summary>
          <p><?= $tx('Keep the initial binomial filter and switch to Otsu. Tray A gives 11 regions for 11 parts. The count hides one lost part and one extra fragment. Its mask IoU is only 79.88%.', '保留初始的二项式滤波，改用大津法。A 盘 11 个零件，检测出 11 个区域。总数掩盖了一个完全漏检的零件和一个多余碎片，掩膜交并比仅为 79.88%。') ?></p>
          <p><?= $tx('Now take a 3 × 3 median, add 10 to each local mean, close small gaps and keep regions of 40 pixels or more. The cutoff follows the falloff. IoU reaches 93.54% on A and 92.28% on B with both counts correct.', '改用 3 × 3 中值滤波，在局部均值上加 10 作为阈值，用闭运算补缝，再保留至少 40 个像素的区域。阈值随着光照一起降低。此时 A 盘交并比为 93.54%，B 盘为 92.28%，两盘的数量都正确。') ?></p>
          <button type="button" id="use-solution" class="w-btn"><?= $tx('Try this detector', '试用这套参数') ?></button>
        </details>
      </div>
    </div>
  </section>

  <div class="tray-bench">
    <dl class="tray-scores" aria-label="<?= $tx('Scores on the displayed tray', '当前托盘的检测结果') ?>">
      <div><dt><?= $tx('Found / true', '检出数 / 真值') ?></dt><dd id="count"></dd></div>
      <div><dt><?= $tx('Mask IoU', '掩膜交并比') ?></dt><dd id="iou"></dd></div>
      <div><dt><?= $tx('Precision', '精确率') ?></dt><dd id="precision"></dd></div>
      <div><dt><?= $tx('Recall', '召回率') ?></dt><dd id="recall"></dd></div>
    </dl>
    <div class="tray-work">
      <section class="tray-card tray-view" aria-labelledby="stage-title">
        <div class="tray-top">
          <h2 id="stage-title"><span id="stage-no"></span> <span id="stage-name"><?= $tx('Camera','原图') ?></span></h2>
          <button type="button" id="compare" class="w-btn" aria-pressed="false" aria-controls="split-row">
            <svg aria-hidden="true" viewBox="0 0 20 16" width="17" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 2H2v12h5m6 0h5V2h-5M10 0v16"/></svg>
            <?= $tx('Compare', '对照原图') ?>
          </button>
        </div>
        <div class="tray-frame">
          <canvas id="picture" width="384" height="240" role="img" tabindex="0" aria-describedby="pixel-help"></canvas>
          <div id="divider" hidden></div>
          <div id="probe-mark" hidden></div>
        </div>
        <div id="split-row" hidden>
          <span><?= $tx('Camera', '原图') ?></span>
          <input type="range" id="split" min="1" max="99" value="50" aria-label="<?= $tx('Percentage of the image showing the camera input', '左侧原图所占百分比') ?>">
          <span id="right-name"></span>
        </div>
        <div class="tray-stages" role="group" aria-label="<?= $tx('Inspect a processing stage', '选择要查看的处理步骤') ?>">
          <?php foreach ($stages as $key => [$en,$zh]): ?>
            <button type="button" data-stage="<?= $key ?>" aria-pressed="<?= $key === 'camera' ? 'true' : 'false' ?>">
              <canvas width="384" height="240" aria-hidden="true"></canvas>
              <span><?= $tx($en,$zh) ?></span>
            </button>
          <?php endforeach; ?>
        </div>
        <div class="tray-legend" role="group" aria-label="<?= $tx('Jump to a sample pixel of each class', '跳到这一类别的样本像素') ?>">
          <?php foreach ([3=>['Hit','命中'],2=>['Extra','误检'],1=>['Missed','漏检']] as $n => [$en,$zh]): ?>
            <button type="button" data-class="<?= $n ?>" title="<?= $tx('Show a sample on the error map', '在误差图上定位样本') ?>">
              <i></i><span><?= $tx($en,$zh) ?></span><b></b>
            </button>
          <?php endforeach; ?>
        </div>
        <div class="tray-probe">
          <canvas id="loupe" width="91" height="91" aria-hidden="true"></canvas>
          <div>
            <div role="status" aria-atomic="true">
              <div class="tray-probe-head">
                <strong id="xy"></strong>
                <span id="pixel-class"></span>
              </div>
              <div id="reading"></div>
            </div>
            <p id="pixel-help"><?= $tx('Tap the image or a legend entry to inspect a pixel. Use arrow keys on the image to step by one pixel, or hold Shift to step by ten.', '点图像或图例检查一个像素。图像获得焦点后，方向键每次移动一格，按住 Shift 每次移动十格。') ?></p>
          </div>
        </div>
      </section>

      <div class="tray-controls tray-card">
        <div class="tray-mini">
          <?php foreach (['camera', 'mask', 'errors'] as $key): ?>
            <figure><canvas id="mini-<?= $key ?>" width="384" height="240" aria-hidden="true"></canvas><figcaption><?= $tx(...$stages[$key]) ?></figcaption></figure>
          <?php endforeach; ?>
        </div>
        <fieldset id="capture">
          <legend><span>1</span><?= $tx('Camera and tray', '托盘与拍摄') ?></legend>
          <div class="tray-pick">
            <label for="tray"><?= $tx('Parts', '零件类型') ?></label>
            <select class="select" id="tray">
              <option value="mixed"><?= $tx('Mixed parts', '混合零件') ?></option>
              <option value="rings"><?= $tx('Thin washers', '薄壁垫圈') ?></option>
              <option value="nuts"><?= $tx('Small nuts', '小螺母') ?></option>
            </select>
          </div>
          <div class="tray-pick tray-seed">
            <label for="seed"><?= $tx('Seed', '随机种子') ?></label>
            <div>
              <input class="select" type="number" id="seed" inputmode="numeric" min="1" max="9999" step="1">
              <button class="w-btn" type="button" id="next-tray"><?= $tx('Next tray', '换一盘') ?> ↗</button>
            </div>
          </div>
          <?php
          $slider('blur',$tx('Lens blur σ','镜头模糊 σ'),0,3,0.25);
          $slider('grain',$tx('Noise σ','噪声标准差 σ'),0,48);
          $slider('shade',$tx('Light falloff to the right','右端光照衰减'),0,80,5);
          ?>
        </fieldset>
        <div id="locked" hidden>
          <strong><?= $tx('Tray A · Camera locked', 'A 盘 · 拍摄条件已锁定') ?></strong>
          <p><?= $tx('Mixed parts at 60% falloff, blur σ 0.75 px and noise σ 12.', '混合零件，右端光照衰减 60%，模糊 σ 为 0.75 像素，噪声标准差为 12。') ?></p>
        </div>
        <fieldset>
          <legend><span>2</span><?= $tx('Separate metal', '提取金属区域') ?></legend>
          <div class="tray-pick">
            <label for="filter"><?= $tx('Filter','滤波器') ?></label>
            <select class="select" id="filter">
              <option value="none"><?= $tx('Off', '关闭') ?></option>
              <option value="gaussian"><?= $tx('Binomial 5 × 5', '二项式 5 × 5') ?></option>
              <option value="median"><?= $tx('Median 3 × 3', '中值 3 × 3') ?></option>
            </select>
          </div>
          <div class="tray-pick">
            <label for="method"><?= $tx('Threshold', '阈值选取') ?></label>
            <select class="select" id="method">
              <option value="manual"><?= $tx('Manual', '手动全局阈值') ?></option>
              <option value="otsu"><?= $tx('Otsu', '大津法') ?></option>
              <option value="local"><?= $tx('Local mean + margin', '局部均值 + 偏移量') ?></option>
            </select>
          </div>
          <div class="tray-hist">
            <div><span><?= $tx('Filtered values','滤波后灰度') ?></span><span><?= $tx('√ pixel count', '像素数的平方根') ?></span></div>
            <svg viewBox="0 0 256 42" preserveAspectRatio="none" role="img" aria-label="<?= $tx('Histogram from 0 to 255 with threshold marker', '从 0 到 255 的灰度直方图与阈值线') ?>">
              <path id="hist-low"></path><path id="hist-high"></path><path id="marker"></path>
            </svg>
            <div><span>0</span><span id="marker-note"></span><span>255</span></div>
          </div>
          <?php
          $slider('cut',$tx('Keep values above','保留高于该值的像素'),0,255);
          $slider('margin',$tx('Local margin','局部偏移量'),0,70);
          ?>
          <div class="tray-auto" id="auto-cut" hidden></div>
        </fieldset>
        <fieldset>
          <legend><span>3</span><?= $tx('Clean and count', '清理与计数') ?></legend>
          <div class="tray-pick">
            <label for="clean"><?= $tx('Square 3 × 3', '方形 3 × 3') ?></label>
            <select class="select" id="clean">
              <option value="none"><?= $tx('Off', '关闭') ?></option>
              <option value="open"><?= $tx('Open', '开运算') ?></option>
              <option value="close"><?= $tx('Close', '闭运算') ?></option>
              <option value="both"><?= $tx('Open then close', '先开后闭') ?></option>
            </select>
          </div>
          <?php $slider('area',$tx('Minimum region size','最少像素数'),1,600); ?>
          <p id="discarded"></p>
          <details class="tray-breakdown">
            <summary><?= $tx('Explain the count', '分解检测数量') ?></summary>
            <dl>
              <div><dt><?= $tx('Actual parts','零件真值') ?></dt><dd id="actual"></dd></div>
              <div><dt><?= $tx('Parts missed entirely','完全漏检的零件') ?></dt><dd id="lost"></dd></div>
              <div><dt><?= $tx('Extra fragments','分裂多出的区域') ?></dt><dd id="fragments"></dd></div>
              <div><dt><?= $tx('Joins between parts','粘连减少的区域') ?></dt><dd id="joins"></dd></div>
              <div><dt><?= $tx('Background-only regions','纯背景的误检区域') ?></dt><dd id="stray"></dd></div>
              <div><dt><?= $tx('Regions found','检出区域总数') ?></dt><dd id="found"></dd></div>
            </dl>
            <p><?= $tx('One shared pixel links a region to a part. A part linked to three regions adds two fragments. One region linked to three parts subtracts two joins. Both effects can occur together.', '区域与零件只要共用一个像素就算相连。一个零件连到三个区域，多算两个碎片。一个区域连到三个零件，就要扣掉两次粘连。两种效应可以同时出现。') ?></p>
          </details>
          <button type="button" id="reveal-bottom" class="w-btn primary" aria-controls="result" hidden><?= $tx('Check tray B', '测试 B 盘') ?></button>
        </fieldset>
      </div>
    </div>
  </div>

  <section class="tray-card tray-save">
    <div>
      <h2><?= $tx('Take the experiment with you', '保存这次实验') ?></h2>
      <p><?= $tx('Full frames at 384 × 240 px. White pixels mark metal in both masks. The settings file includes scores and a link to rerun the experiment.', '下载完整的 384 × 240 像素图像。两张掩膜中，白色都代表金属。设置文件含本次分数与复现实验的链接。') ?></p>
    </div>
    <div>
      <div class="tray-actions">
        <?php foreach (['camera','mask','truth','errors'] as $key): ?>
          <button type="button" data-save="<?= $key ?>" class="w-btn"><?= $tx(...$stages[$key]) ?> PNG ↓</button>
        <?php endforeach; ?>
        <button type="button" data-save="settings" class="w-btn"><?= $tx('Settings', '设置') ?> JSON ↓</button>
        <button type="button" id="copy" class="w-btn primary"><?= $tx('Copy link', '复制链接') ?></button>
      </div>
      <div id="save-note" role="status"></div>
      <input id="share" readonly class="select" hidden aria-label="<?= $tx('Link to this experiment', '本次实验链接') ?>">
    </div>
  </section>
  <section class="tray-notes" aria-labelledby="notes-title">
    <h2 id="notes-title"><?= $tx('From pixels to a count', '从像素到零件数') ?></h2>
    <details open>
      <summary><?= $tx('Why is my count high when precision is good?', '精确率挺高，怎么会多算？') ?></summary>
      <p><?= $tx('A dark groove can split a single washer into two bright arcs. Both arcs lie on metal, so precision can be perfect while one part is counted twice. Select Errors and look for amber cuts across a ring. Reduce the cutoff until the gap disappears. Then check for pink bridges between parts.', '暗槽可能把一个垫圈分成两段亮弧。两段都落在金属上，像素精确率可以达到 100%，但同一个垫圈却算了两次。选择误差图，找一找截断圆环的琥珀色缺口。降低阈值直到缺口消失，再查看零件之间有没有粉红色的粘连。') ?></p>
      <p><?= $tx('Try the thin washers. Compare the threshold image with the final mask as you increase the size filter. A whole washer can disappear as soon as its surviving pixel count falls below the minimum.', '换成薄壁垫圈，逐步提高最少像素数，对照阈值分割图和最终掩膜。一个垫圈留下的像素一旦低于下限，就可能整圈消失。') ?></p>
    </details>
    <details>
      <summary><?= $tx('How the scene and the camera work', '托盘和拍摄模型') ?></summary>
      <p><?= $tx('The seed fixes positions, materials, surface marks and a noise field. The true mask includes pixel centres inside a metal shape and excludes holes, shadows and dust. Lighting decreases linearly from left to right. Blur uses a Gaussian kernel out to three standard deviations, rounded up, with repeated edge pixels. The same Gaussian noise sample is added to all three channels of a pixel.', '种子固定位置、材质、表面纹理和噪声场。真值取像素中心落在金属形状内的位置，不含孔、阴影和灰尘。光照从左向右线性减弱。高斯模糊核的半径取三倍标准差再向上取整，图像外重复边缘像素。每个像素的三个通道都叠加同一个高斯噪声样本。') ?></p>
      <p><?= $tx('This teaching model works on 8-bit channel values. It leaves out lens distortion, colour calibration, perspective and overlapping parts. A high score here cannot establish performance on a production line.', '这个教学模型使用 8 位通道值，省略镜头畸变、颜色校准、透视和零件遮挡。这里的高分无法证明检测器在实际生产线上的表现。') ?></p>
    </details>
    <details>
      <summary><?= $tx('What the detector measures', '检测器的计算步骤') ?></summary>
      <p><?= $tx('Coordinates start at (0, 0) in the top left. Move right for larger x and down for larger y. Round (R + 2G + B) / 4 to obtain grey values. The median takes the middle of nine sorted values. The binomial filter uses weights [1, 4, 6, 4, 1] / 16 horizontally and vertically. Both repeat edge pixels. The histogram uses square-root heights to make rare values visible.', '左上角像素的坐标为 (0, 0)，向右 x 增大，向下 y 增大。将 (R + 2G + B) / 4 四舍五入得到灰度。中值滤波取九个数排序后的中间值。二项式滤波先横后纵，两次都用权重 [1, 4, 6, 4, 1] / 16。两种滤波都在图像外重复边缘像素。直方图的高度取像素数的平方根，方便看到少见的灰度值。') ?></p>
      <p><?= $tx('Keep values strictly greater than the cutoff. Otsu maximises between-class variance on the original bin counts. The local rule uses the mean of a centred 51 × 51 window clipped to the frame, plus a margin. In that mode the histogram marker follows the inspected pixel. Decisions use the full cutoff before display rounding.', '只保留严格高于阈值的灰度。大津法用原始频数最大化类间方差。局部法取以当前像素为中心的 51 × 51 窗口，超出画面的部分舍去，再给窗口内的均值加上偏移量。此时直方图上的标线跟随所选像素，分割用的是显示时舍入之前的阈值。') ?></p>
      <p><?= $tx('Opening erodes then dilates. Closing reverses that order. Both use a 3 × 3 square with background outside the image. The final count keeps regions of at least the chosen size, with diagonal neighbours connected. Ground truth enters only when scoring.', '开运算先腐蚀再膨胀，闭运算次序相反。两者都采用 3 × 3 方形结构元素，画面外补背景。最后按八邻域找连通区域，包含对角相邻的像素，达到所选大小的区域才计数。检测器只在评分时用到真值。') ?></p>
      <p class="tray-links"><a href="<?= $lesson('filters','median') ?>"><?= $tx('Median filter','中值滤波') ?></a><a href="<?= $lesson('shapes','threshold') ?>"><?= $tx('Thresholds','阈值') ?></a><a href="<?= $lesson('shapes','morphology') ?>"><?= $tx('Morphology','形态学') ?></a><a href="<?= $lesson('shapes','components') ?>"><?= $tx('Connected regions','连通区域') ?></a></p>
    </details>
    <details>
      <summary><?= $tx('How to read the scores', '怎样解读分数') ?></summary>
      <p><?= $tx('The three percentages score pixels on the final mask. Teal hits belong to both masks, pink extras to the detector alone and amber misses to the true mask alone. The dark background belongs to neither.', '三个百分比都在最终掩膜上按像素计算。蓝绿色是两张掩膜都覆盖的命中像素，粉红色是只有检测器选中的误检像素，琥珀色是只有真值覆盖的漏检像素。深色背景不在任一掩膜内。') ?></p>
      <ul>
        <li><?= $tx('Intersection over union (IoU) = hits / (hits + extras + misses).', '交并比（IoU）= 命中数 /（命中数 + 误检数 + 漏检数）。') ?></li>
        <li><?= $tx('Precision = hits / (hits + extras). An empty prediction gives a dash.', '精确率 = 命中数 /（命中数 + 误检数）。没有预测前景时显示横线。') ?></li>
        <li><?= $tx('Recall = hits / (hits + misses).', '召回率 = 命中数 /（命中数 + 漏检数）。') ?></li>
      </ul>
      <p><?= $tx('For 80 hits, 20 extras and 10 misses, IoU is 80 / 110 ≈ 72.7%, precision is 80% and recall is 80 / 90 ≈ 88.9%. A correct total can hide a split that cancels a missing part. The challenge checks the total and unrounded IoU on each tray. It does not match individual parts.', '若命中 80 个像素、误检 20 个、漏检 10 个，交并比为 80 / 110 ≈ 72.7%，精确率为 80%，召回率为 80 / 90 ≈ 88.9%。一个零件拆成两块，同时漏掉另一个，总数仍然正确。挑战逐盘检查总数和未经舍入的交并比，没有逐个匹配零件。') ?></p>
      <p class="tray-links"><a href="<?= $lesson('detection','mask-loss') ?>"><?= $tx('Mask overlap', '掩膜重叠') ?></a><a href="<?= $lesson('evaluation','confusion') ?>"><?= $tx('Confusion matrix', '混淆矩阵') ?></a><a href="<?= $lesson('evaluation','splits') ?>"><?= $tx('Test splits', '测试集划分') ?></a></p>
    </details>
  </section>
</div>
<?php page_foot(); ?>
