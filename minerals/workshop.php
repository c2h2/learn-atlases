<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';
$tx = static fn(string $en, string $zh): string => h(is_zh() ? $zh : $en);
$title = is_zh() ? '标本工作台' : 'The specimen desk';
page_head($title, 'workshop', [
    'description' => is_zh()
        ? '根据六组模拟观察记录核对矿物、岩石和宝石标本。选择证据，拟写展签，下载自己的图文目录。'
        : 'Investigate six virtual specimens. Select evidence, check a museum label and keep an illustrated catalogue.',
    'scripts' => ['assets/js/specimen-cases.js', 'assets/js/specimen-views.js', 'assets/js/workshop.js'],
]);
?>
<div class="wrap desk" id="desk">
  <?= crumbs([[h(t('Atlas')), url('index.php')], [$tx('Museum cases', '博物馆案例'), url('course.php', ['c'=>'museum'])], [h($title), null]]) ?>
  <header class="desk-head">
    <div>
      <h1 class="page-title"><?= h($title) ?></h1>
      <p><?= $tx('Six virtual objects need new labels. Inspect a specimen, decide which records belong to it and write a label that says only what the evidence supports.', '六件虚拟藏品等着换展签。先观察标本，核对哪些记录属于它，再写一张有据可查的展签。') ?></p>
    </div>
    <div class="desk-actions">
      <button id="save-book" class="w-btn primary" type="button" disabled><?= $tx('Download catalogue', '下载图文目录') ?> ↓</button>
      <span id="save-state" class="desk-note" role="status"></span>
    </div>
  </header>
  <noscript>
    <p><?= $tx('Enable JavaScript for the interactive desk. You can also work through the printed evidence in the', '启用 JavaScript 可使用交互工作台。也可直接阅读') ?>
      <a href="<?= h(url('lesson.php', ['c'=>'museum','l'=>'curator'])) ?>"><?= $tx('iron sulphide case', '铁硫化物案例') ?></a><?= $tx('.', '。') ?></p>
  </noscript>
  <div id="collection" hidden>
    <div class="desk-line">
      <h2 class="desk-kicker"><?= $tx('Teaching collection', '教学馆藏') ?></h2>
      <span id="reviewed"></span>
    </div>
    <nav id="tray" aria-label="<?= $tx('Select a virtual specimen', '选择虚拟标本') ?>"></nav>
    <div class="desk-case" id="current">
      <div>
        <span id="accession" class="desk-id"></span>
        <h2 id="case-title" tabindex="-1"></h2>
      </div>
      <p id="case-question"></p>
    </div>
    <div class="desk-grid">
      <section class="desk-view" aria-labelledby="case-title">
        <div id="specimen"></div>
        <div class="desk-range">
          <label for="control" class="desk-line"><span id="control-label"></span><output id="reading" for="control"></output></label>
          <input id="control" type="range" aria-describedby="control-hint probe">
          <div id="metrics" role="status" aria-atomic="true"></div>
          <p id="control-hint"></p>
          <p id="probe"></p>
          <div class="desk-line desk-capture">
            <button type="button" id="capture" class="w-btn"><?= $tx('Pin this view to label', '将此视图附在展签上') ?></button>
            <button type="button" id="unpin" class="desk-link" hidden><?= $tx('Unpin view', '取消附图') ?></button>
          </div>
          <span id="capture-state" class="desk-note" role="status"></span>
        </div>
      </section>
      <section class="desk-panel desk-evidence" aria-labelledby="evidence-title">
        <div class="desk-line">
          <h3 id="evidence-title"><?= $tx('Choose your evidence', '选择证据') ?></h3>
          <span id="pinned" aria-live="polite"></span>
        </div>
        <p class="desk-note"><?= $tx('Cite at least two records. Leave out anything that cannot be tied to this object.', '至少引用两条记录。与本件藏品无法对应的资料应排除。') ?></p>
        <div id="records"></div>
        <div class="desk-sources">
          <h4><?= $tx('Check the reference', '核对参考资料') ?></h4>
          <p id="reading-link"></p>
          <p id="references"></p>
        </div>
      </section>
    </div>
    <section class="desk-grid desk-draft" aria-labelledby="draft-title">
      <div class="desk-panel">
        <h3 id="draft-title"><?= $tx('Draft the museum label', '拟写展签') ?></h3>
        <fieldset>
          <legend><?= $tx('Which name fits?', '采用哪个名称？') ?></legend>
          <div id="names"></div>
        </fieldset>
        <fieldset>
          <legend><?= $tx('How far can the label go?', '证据支持哪种表述？') ?></legend>
          <div id="claims"></div>
        </fieldset>
        <label for="notes" class="desk-line">
          <strong><?= $tx('Curator’s note', '馆员笔记') ?></strong>
          <span class="desk-note"><?= $tx('Optional', '选填') ?></span>
        </label>
        <textarea id="notes" rows="3" maxlength="480" placeholder="<?= $tx('What else would you want to check?', '还需要核对什么？') ?>"></textarea>
        <div class="desk-line desk-check">
          <button class="w-btn primary" type="button" id="check"><?= $tx('Check my label', '核对展签') ?> →</button>
          <button class="desk-link" type="button" id="clear"><?= $tx('Reset this case', '重置本案例') ?></button>
        </div>
        <div class="desk-confirm" id="confirm" hidden>
          <p><?= $tx('Clear the selections and note for this case?', '清除本案例的选择和笔记吗？') ?></p>
          <button type="button" class="w-btn" id="keep"><?= $tx('Keep draft', '保留草稿') ?></button>
          <button type="button" class="w-btn" id="erase"><?= $tx('Clear this case', '清除本案例') ?></button>
        </div>
      </div>
      <aside class="desk-preview" aria-label="<?= $tx('Museum label preview', '展签预览') ?>">
        <div id="label"></div>
        <div class="desk-line">
          <button class="w-btn" id="print" type="button"><?= $tx('Print label', '打印展签') ?></button>
          <button class="w-btn" id="save-label" type="button"><?= $tx('Download label', '下载展签') ?> ↓</button>
        </div>
      </aside>
    </section>
    <section class="desk-panel desk-review" id="feedback" aria-labelledby="feedback-title" hidden>
      <div class="desk-line">
        <h3 id="feedback-title" tabindex="-1"></h3>
        <button type="button" class="w-btn" id="revise"><?= $tx('Revise label', '修改展签') ?> ↑</button>
      </div>
      <div id="feedback-body"></div>
    </section>
    <div class="desk-foot desk-grid">
      <section>
        <h3><?= $tx('Keep your work', '保存成果') ?></h3>
        <p><?= $tx('Each download is a self-contained HTML file you can open or print offline. The catalogue includes your drafts and checked labels. The browser keeps your choices and notes on this device when local storage is available.', '下载的是独立 HTML 文件，可离线打开或打印。图文目录包括草稿和已核对的展签。若本地存储可用，浏览器会在此设备保留选择和笔记。') ?></p>
      </section>
      <section>
        <h3><?= $tx('About the collection', '关于这组馆藏') ?></h3>
        <p><?= $tx('All objects and readings are simulated. Use the supplied records only. The desk cannot authenticate, appraise or determine safe handling of real objects.', '标本和读数均为模拟。请只使用所给记录。本工作台不能鉴定实物真伪、估价或判断操作安全性。') ?></p>
      </section>
    </div>
  </div>
</div>
<?php page_foot(); ?>
