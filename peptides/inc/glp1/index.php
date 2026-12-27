<?php
declare(strict_types=1);
$groups = glp_groups();
$meds = glp_rows('medicines');
$studies = glp_studies();
$refs = glp_sources();
$sectionTitles = $keywords = $gallery = $lengths = $names = [];
foreach ($chapters as $i => $chapter) {
    $body = glp_text($chapter['id']);
    $sectionTitles[$i] = glp_sections($body);
    $lengths[$i] = glp_length($body);
    foreach (glp_figures($body) as $number => $figure) {
        $keywords[$i][] = $figure['title'];
        if ($figure['art']) $gallery[] = [$i, $number, $figure['art'], $figure['title']];
        if ($figure['model'] === 'visit') $visitLink = glp_link($i, '#plate-' . $number);
    }
}
foreach ($meds as [$status, $slug, $en, $zh, $brands]) {
    $anchor = glp_drug_id($slug, $en);
    $names[$status][$anchor] = glp_l($en, $zh);
    $study = $studies[$anchor];
    foreach ($study['sections'] as [$no]) {
        $keywords[$no][$en] = "$en $zh $brands";
    }
}
$clinical = count($meds) - count($names['study']) - count($names['stopped']);
?>
<header class="g-cover">
  <div>
    <p class="g-kicker"><?= glp_l('Peptide Atlas  /  Special edition', '多肽图谱  /  专题') ?></p>
    <h1><?= glp_l('<em>GLP-1</em> medicines<br>and the human body', '<em>GLP-1</em>类药物<br>与人体') ?></h1>
    <p class="lede"><?= h($intro) ?></p>
    <div class="g-actions">
      <a class="g-action" data-start href="<?= h(glp_link(1)) ?>"><?= glp_l('Start chapter 1', '从第1章开始') ?> →</a>
      <a href="#medicines"><?= glp_l('Medicine index', '药物索引') ?> (<?= count($meds) ?>) ↓</a>
      <a href="#contents"><?= glp_l('All chapters', '全部章节') ?> ↓</a>
    </div>
  </div>
  <?php glp_body_map(); ?>
</header>
<div class="g-edition">
  <b><?= glp_l('20 chapters · About an hour each', '全20章 · 每章约1小时') ?></b>
  <span><?= glp_l('Evidence reviewed', '资料核对日期') ?> <?= h(fmt_date(GLP_DATE)) ?></span>
  <span><?= glp_l('For education. A clinician or pharmacist can check a particular treatment.', '仅供学习。具体治疗问题请咨询医生或药师。') ?></span>
</div>
<div class="g-extras">
  <details id="illustrations">
    <summary>
      <span><?= glp_l('Browse ' . count($gallery) . ' illustrations', '浏览' . count($gallery) . '幅插图') ?></span>
      <span class="g-previews"><?php foreach (['coronary', 'nephron', 'brainstem'] as $art) glp_thumb($art); ?></span>
    </summary>
    <div class="g-gallery">
      <?php foreach ($gallery as [$i, $number, $name, $caption]): ?>
        <a href="<?= h(glp_link($i, '#plate-' . $number)) ?>">
          <?php glp_thumb($name); ?>
          <small><?= glp_l('Chapter ', '第') . glp_number($i) . glp_l(' · Fig. ', '章 · 图 ') . glp_number($number) ?></small>
          <?= h($caption) ?>
        </a>
      <?php endforeach; ?>
    </div>
  </details>
  <a href="<?= h($visitLink) ?>"><?= glp_l('Choose questions for a clinical visit', '选择就诊时想问的问题') ?> →</a>
</div>
<section id="contents" class="g-list">
  <header>
    <div>
      <h2><?= glp_l('Chapters', '章节目录') ?></h2>
      <p><?= glp_l('Read in order or choose a subject. Times are based on 180 words per minute, excluding diagrams and references.', '可顺序阅读，也可直接选择主题。按每分钟约300字估计，不计图解和参考资料。') ?></p>
    </div>
    <label class="search" data-enhance hidden><?= icon('search') ?><input type="search" id="g-filter" aria-label="<?= glp_l('Find a chapter', '检索章节') ?>" placeholder="<?= glp_l('Search chapter topics', '搜索章节主题') ?>"></label>
  </header>
  <?php foreach ($chapters as $i => $chapter):
      if (isset(GLP_PARTS[$i])):
          if ($i > 1) echo '</div></section>'; ?>
        <section class="g-part">
          <h3><?= h(glp_l(...GLP_PARTS[$i])) ?></h3><div>
      <?php endif;
      $topics = implode(' ', array_merge($sectionTitles[$i], $keywords[$i] ?? []));
      ?>
      <a class="g-entry" href="<?= h(glp_link($i)) ?>" data-num="<?= $i ?>" data-topics="<?= h($topics) ?>">
        <span class="g-index"><?= glp_number($i) ?></span>
        <div><h4><?= h($chapter['title']) ?></h4><p><?= h($chapter['intro']) ?></p></div>
        <span class="g-duration"><?= glp_time($lengths[$i]) ?></span>
        <span aria-hidden="true">↗</span>
      </a>
  <?php endforeach; ?>
  </div></section>
  <p id="g-empty" role="status" hidden><?= glp_l('No chapter matches. Try a different term.', '没有匹配的章节，请更换关键词。') ?></p>
</section>
<section class="g-list" id="medicines">
  <header>
    <div>
      <p class="g-kicker"><?= h(fmt_date(GLP_DATE)) ?></p>
      <h2><?= glp_l('Medicine index', '药物索引') ?></h2>
    </div>
    <a href="<?= h(glp_link(1)) ?>"><?= glp_l('How to read the names', '如何读懂药名') ?> →</a>
  </header>
  <p class="g-scope"><?= glp_l(
      'Look up an ingredient, brand or trial code. The index covers GLP-1 medicines with documented US or EU approvals, including withdrawn products, plus other medicines approved in China and South Korea. It includes examples from Australia, Brazil, Japan, Singapore and the UK. Brands, availability, age limits and indications vary by country.',
      '可按成分、商品名或研发代号查找。索引收录在美国或欧盟有获批记录的GLP-1类药物（包括已退出市场的产品），并补充中国和韩国批准的药物。另举澳大利亚、巴西、日本、新加坡及英国的产品实例。商品名、供应、年龄限制和适应证因地区而异。'
  ) ?></p>
  <p class="g-scope"><?= glp_l(
      'Research entries are a selection from human studies. Open a study note to see who took part, what was measured and where the evidence ends. Trials differ in duration, population and comparison groups. Their results cannot rank medicines or predict an individual response.',
      '研究部分选取了部分人体试验药物。展开研究笔记可查看参与人群、测量指标和证据局限。各项试验的时长、人群与对照不同，无法根据这些数字为药物排名或预测个人疗效。'
  ) ?></p>
  <details id="names" class="g-names">
    <summary>
      <?= glp_l('All ' . count($meds) . ' names by group', '按类别浏览全部' . count($meds) . '个条目') ?>
      <span><?= $clinical . glp_l(' approved or historical', '项获批或历史产品') ?> · <?= count($names['study']) . glp_l(' research examples', '项研究实例') ?> · <?= count($names['stopped']) . glp_l(' stopped programmes', '项已终止项目') ?></span>
    </summary>
    <?php foreach ($groups as $k => $group): ?>
      <div>
        <h3><?= h($group) ?></h3>
        <ul>
          <?php foreach ($names[$k] as $drug => $name): ?>
            <li><a href="#drug-<?= h($drug) ?>"><?= h($name) ?></a></li>
          <?php endforeach; ?>
        </ul>
      </div>
    <?php endforeach; ?>
  </details>
  <div class="g-filters" data-enhance hidden>
    <label class="search"><?= icon('search') ?><input type="search" autocomplete="off" id="g-search" placeholder="<?= glp_l('Ingredient, brand or trial code', '成分、商品名或研发代号') ?>" aria-label="<?= glp_l('Search medicines', '搜索药物') ?>"></label>
    <select class="select" id="g-type" aria-label="<?= glp_l('Medicine group', '药物分类') ?>">
      <option value=""><?= glp_l('All groups', '全部分类') ?></option>
      <?php foreach ($groups as $k => $label): ?><option value="<?= $k ?>"><?= h($label) ?></option><?php endforeach; ?>
    </select>
    <span class="mono" role="status" id="g-count"></span>
    <button id="g-clear" type="button" class="chip"><?= glp_l('Reset', '重置') ?></button>
  </div>
  <p id="g-none" hidden><?= glp_l('No medicine matches both filters. Try the active ingredient or clear the group.', '没有同时符合两个条件的药物，请尝试通用名或清除分类筛选。') ?></p>
  <?php foreach ($groups as $k => $group): ?>
    <section class="g-drugs" id="group-<?= $k ?>" data-group="<?= $k ?>">
      <h3><?= h($group) ?><a href="#medicines"><?= glp_l('Index', '索引') ?> ↑</a></h3>
      <?php foreach ($meds as [$status, $slug, $en, $zh, $brands, $desc, $descZh, $keys]):
          if ($status !== $k) continue;
          $anchor = glp_drug_id($slug, $en);
          $study = $studies[$anchor];
          $sources = array_unique(array_merge($study['refs'], explode(' ', $keys)));
          ?>
        <article id="drug-<?= h($anchor) ?>" data-names="<?= h("$en $zh $brands " . $study['keywords']) ?>">
          <header><h4><a href="#drug-<?= h($anchor) ?>"><?= h(glp_l($en, $zh)) ?></a></h4>
            <?php if (is_zh() && $en !== $zh): ?><span lang="en"><?= h($en) ?></span><?php endif; ?>
            <p><?= h($brands) ?></p>
            <?php if ($slug !== '-'): ?>
              <a class="g-profile" href="<?= h(url('peptide.php', ['p' => $slug])) ?>"><?= $slug === 'cagrilintide' ? glp_l('Cagrilintide profile', '卡格列肽档案') : glp_l('Peptide profile', '多肽档案') ?> ↗</a>
            <?php endif; ?>
          </header>
          <div><p><?= h(glp_l($desc, $descZh)) ?></p>
            <details class="g-study">
              <summary><small><?= glp_l('Study note', '研究笔记') ?></small><?= h($study['title']) ?></summary>
              <p><?= h($study['note']) ?></p>
              <div class="g-depth">
                <div><h5><?= glp_l('Related sections', '相关章节') ?></h5>
                  <ul>
                    <?php foreach ($study['sections'] as [$no, $sec]): ?>
                      <li><a href="<?= h(glp_link($no, '#s' . $sec)) ?>"><span><?= glp_number($no) . '.' . glp_number($sec) ?></span><?= h($sectionTitles[$no][$sec - 1]) ?></a></li>
                    <?php endforeach; ?>
                  </ul>
                </div>
                <div><h5><?= glp_l('Sources', '参考资料') ?></h5>
                  <ul lang="en">
                    <?php foreach ($sources as $key):
                        [$label, $href] = $refs[$key]; ?>
                      <li><a href="<?= h($href) ?>"><?= h($label) ?> ↗</a></li>
                    <?php endforeach; ?>
                  </ul>
                </div>
              </div>
            </details>
          </div>
        </article>
      <?php endforeach; ?>
    </section>
  <?php endforeach; ?>
  <div class="g-actions"><a href="#contents"><?= glp_l('Back to chapters', '回到章节目录') ?> ↑</a><a href="<?= h(glp_link(19)) ?>"><?= glp_l('Explore emerging medicines', '认识新一代药物') ?> →</a></div>
</section>
