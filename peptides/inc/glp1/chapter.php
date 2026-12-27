<?php
declare(strict_types=1);
$body = glp_text($chapters[$n]['id']);
$size = glp_length($body);
$sections = glp_sections($body);
$figures = glp_figures($body);
$drawings = array_filter($figures, static fn($f) => $f['art'] !== null);
$first = array_key_first($drawings);
$reader = new GlpReader();
foreach (GLP_PARTS as $start => $labels) {
    if ($start <= $n) $part = glp_l(...$labels);
}
?>
<nav class="g-crumb" aria-label="<?= h(t('Breadcrumb')) ?>">
  <a href="<?= h(glp_link(0, '#contents')) ?>">← <?= glp_l('All chapters', '全部章节') ?></a>
  <span><?= h(t('GLP-1 special')) ?></span>
  <a href="<?= h(glp_link(0, '#medicines')) ?>"><?= glp_l('Medicine index', '药物索引') ?> ↗</a>
</nav>
<header class="g-lead" id="g-intro">
  <div class="g-front">
    <div class="g-chno" aria-hidden="true"><?= glp_number($n) ?></div>
    <?php if ($first): ?>
      <a class="g-preview" href="#plate-<?= $first ?>">
        <?php glp_thumb($figures[$first]['art'], false); ?>
        <span><small><?= glp_l('Fig. ', '图 ') . glp_number($first) ?> ↓</small><?= h($figures[$first]['title']) ?></span>
      </a>
    <?php endif; ?>
  </div>
  <div>
    <p class="g-kicker"><?= h(glp_l("Chapter $n of 20", "第{$n}章，共20章")) ?> · <?= h($part) ?></p>
    <h1><?= h($title) ?></h1>
    <p class="lede"><?= h($intro) ?></p>
    <p class="g-meta"><?= glp_time($size) ?> · <?= h(number_format($size)) . glp_l(' words', '字') ?> · <?= glp_l('Reviewed', '资料核对日期') ?> <?= h(fmt_date(GLP_DATE)) ?></p>
  </div>
</header>
<div class="g-tools" data-enhance hidden>
  <label for="g-jump"><?= glp_l('Jump to', '本章导航') ?></label>
  <select id="g-jump">
    <option value="g-intro"><?= glp_l('Introduction', '引言') ?></option>
    <optgroup label="<?= glp_l('Sections', '各节') ?>">
      <?php foreach ($sections as $i => $name): ?><option value="s<?= $i + 1 ?>"><?= glp_number($i + 1) ?> · <?= h($name) ?></option><?php endforeach; ?>
    </optgroup>
    <optgroup label="<?= glp_l('Figures and activities', '图解与互动') ?>">
      <?php foreach ($figures as $num => $figure): ?><option value="plate-<?= $num ?>"><?= glp_l('Fig. ', '图 ') . glp_number($num) ?> · <?= h($figure['title']) ?></option><?php endforeach; ?>
    </optgroup>
    <option value="sources"><?= glp_l('Sources', '参考资料') ?></option>
  </select>
  <span class="g-spacer"></span>
  <a id="g-resume" hidden></a>
  <button type="button" id="g-save" aria-pressed="false"><?= glp_l('Bookmark', '收藏本节') ?></button>
  <button type="button" id="g-size" aria-pressed="false" aria-label="A+ · <?= glp_l('Larger text', '放大正文') ?>">A+</button>
  <progress max="100" value="0" aria-label="<?= glp_l('Reading progress', '阅读进度') ?>"></progress>
</div>
<dialog id="g-viewer" aria-labelledby="g-view-title">
  <div class="g-view-tools">
    <button type="button" id="g-prev" aria-label="<?= glp_l('Previous illustration', '上一幅插图') ?>"<?= count($drawings) <= 1 ? ' hidden' : '' ?>>←</button>
    <span id="g-slide" class="mono"></span>
    <button type="button" id="g-next" aria-label="<?= glp_l('Next illustration', '下一幅插图') ?>"<?= count($drawings) <= 1 ? ' hidden' : '' ?>>→</button>
    <button type="button" id="g-zoom" aria-pressed="false"><?= glp_l('Zoom', '放大') ?> 2×</button>
    <button type="button" id="g-close" autofocus><?= glp_l('Close', '关闭') ?> ×</button>
  </div>
  <div class="g-view-content">
    <figure>
      <h2 id="g-view-title" aria-live="polite"></h2>
      <div id="g-pan" role="region" aria-labelledby="g-view-title" tabindex="0"></div>
      <div id="g-legend"></div>
      <figcaption></figcaption>
    </figure>
  </div>
  <div class="g-actions">
    <a id="g-in-text"><?= glp_l('Read in chapter', '在文中阅读') ?> ↓</a>
    <a href="<?= h(glp_link(0, '#illustrations')) ?>"><?= glp_l('All illustrations', '全部插图') ?> ↗</a>
  </div>
</dialog>
<div class="g-layout">
  <aside class="g-rail">
    <nav aria-label="<?= glp_l('In this chapter', '本章目录') ?>">
      <h2><?= glp_l('In this chapter', '本章目录') ?></h2>
      <?php foreach ($sections as $i => $name): ?>
        <a href="#s<?= $i + 1 ?>"><span><?= glp_number($i + 1) ?></span><?= h($name) ?></a>
      <?php endforeach; ?>
      <a href="#sources"><span>↗</span><?= glp_l('Sources', '参考资料') ?></a>
    </nav>
    <p><?= glp_l('For education. Discuss individual treatment, symptoms and changes with a clinician.', '仅供学习。个体治疗、症状及用药调整请咨询医生。') ?></p>
  </aside>
  <article class="g-body">
    <?php $reader->render($body); ?>
    <section id="sources">
      <h2><?= glp_l('Sources', '参考资料') ?></h2>
      <p><?= glp_l('Numbered links in the text open the label, study or review directly. Regulations can change. Check the current local product information.', '正文中的数字链接可直接打开药品说明书、研究或综述。监管信息可能变化，请核对当地现行说明书。') ?></p>
      <ol><?php foreach ($reader->cited as $key => $num):
          [$label, $href] = glp_sources()[$key]; ?>
          <li><a href="<?= h($href) ?>"><?= h($label) ?> ↗</a></li>
      <?php endforeach; ?></ol>
    </section>
  </article>
</div>
<nav class="g-pages" aria-label="<?= glp_l('Chapter navigation', '章节导航') ?>">
  <a href="<?= h($n === 1 ? glp_link(0, '#medicines') : glp_link($n - 1)) ?>"><span>← <?= $n === 1 ? glp_l('Index', '索引') : glp_number($n - 1) ?></span>
    <?= h($chapters[$n - 1]['title'] ?? glp_l('Medicine index', '药物索引')) ?></a>
  <a href="<?= h($n === count($chapters) ? glp_link(0, '#contents') : glp_link($n + 1)) ?>"><span><?= $n === count($chapters) ? glp_l('Contents', '目录') : glp_number($n + 1) ?> →</span>
    <?= h($chapters[$n + 1]['title'] ?? glp_l('All chapters', '全部章节')) ?></a>
</nav>
