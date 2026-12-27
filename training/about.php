<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';

$tot = ma_totals();
page_head(t('About'), 'about');
?>
<div class="wrap">
  <header class="lesson-hero">
    <h1 class="page-title"><?= h(t('About the atlas')) ?></h1>
    <p class="lede"><?= h(t('This atlas takes an engineering view of language model training. The browser labs isolate one mechanism at a time. The companion project trains a genuinely small decoder on original synthetic harbour reports using NumPy. Its measurements concern that task and hardware, and cannot predict the performance of a large model.')) ?></p>
  </header>
  <div class="grid-2" style="align-items:start">
    <section class="prose">
      <h2 class="section" style="margin-bottom:12px"><?= h(t('How to use it')) ?></h2>
      <p><?= h(t('Each course is a chain of chapters, drawn as beads on the atlas page. Chapters are long, self-contained lessons: read them in order, try the quick checks as you go, and work through the exercises at the end before opening the solutions.')) ?></p>
      <p><?= h(t('Every chapter lists the chapters it builds on, and the map shows how the courses depend on each other. If something is unfamiliar, follow the link back; if you are curious, follow the links forward.')) ?></p>
      <p><?= h(t('Mark a chapter as read and its bead fills in on the atlas, the course page and the map. This progress is stored only in your browser.')) ?></p>
      <h2 class="section" style="margin:28px 0 12px"><?= h(t('What is in a lesson')) ?></h2>
      <div class="lesson-body" style="font-size:1rem">
        <div class="blk blk-definition blk-thm"><div class="blk-head"><span class="blk-kind"><?= h(t('Definition')) ?></span></div><div class="blk-body"><p><?= h(t('The meaning of a term, including the units of a measured quantity.')) ?></p></div></div>
        <div class="blk blk-theorem blk-thm"><div class="blk-head"><span class="blk-kind"><?= h(t('Principle')) ?></span></div><div class="blk-body"><p><?= h(t('A relationship you can test, with the conditions under which it holds.')) ?></p></div></div>
        <div class="blk blk-example"><div class="blk-head"><span class="blk-kind"><?= h(t('Example')) ?></span></div><div class="blk-body"><p><?= h(t('A question with the reasoning and calculations worked through.')) ?></p></div></div>
        <div class="blk blk-intuition"><div class="blk-head"><span class="blk-kind"><?= h(t('Intuition')) ?></span></div><div class="blk-body"><p><?= h(t('A way to picture an idea before calculating.')) ?></p></div></div>
        <div class="blk blk-warning"><div class="blk-head"><span class="blk-kind"><?= h(t('Common mistake')) ?></span></div><div class="blk-body"><p><?= h(t('Errors students often make, and why they are wrong.')) ?></p></div></div>
      </div>
      <p><?= h(t('Interactive figures let you change a parameter, run a simulation or move a point and watch the result change. All of them are collected in the Lab.')) ?></p>
    </section>
    <section class="prose">
      <h2 class="section" style="margin-bottom:12px"><?= h(t('In numbers')) ?></h2>
      <dl class="tally" style="margin-bottom:24px">
        <div><dt><?= h(t('Courses')) ?></dt><dd><?= fmt_num($tot['courses']) ?></dd></div>
        <div><dt><?= h(t('Chapters written')) ?></dt><dd><?= fmt_num($tot['chapters']) ?></dd></div>
        <div><dt><?= h(t('Definitions and principles')) ?></dt><dd><?= fmt_num($tot['theorems'] + $tot['definitions']) ?></dd></div>
        <div><dt><?= h(t('Exercises with solutions')) ?></dt><dd><?= fmt_num($tot['exercises']) ?></dd></div>
      </dl>
      <h2 class="section" style="margin-bottom:12px"><?= h(t('Sources and accuracy')) ?></h2>
      <p><?= h(t('The readings point to research papers and technical documentation. Numerical examples are teaching cases unless a measured run is identified. The small training project includes its data generator and tests. The larger cluster studies use stated assumptions and estimates.')) ?></p>
      <p><?= sprintf(h(t('Please report mistakes on %s and include the chapter and the relevant example or exercise number.')), '<a href="' . h(MA_ISSUES_URL) . '">GitHub</a>') ?></p>
      <h2 class="section" style="margin:28px 0 12px"><?= h(t('How it is built')) ?></h2>
      <p><?= h(t('The site is plain PHP with no database. Lessons are written in a light markup language and every formula is typeset in advance with KaTeX; interactive figures are small self-contained scripts. Fonts, KaTeX and all scripts are served from this site, so it works where external services are blocked.')) ?></p>
      <p><?= h(t('The interface is available in English and Simplified Chinese.')) ?></p>
      <h2 class="section" style="margin:28px 0 12px"><?= h(t('Licence')) ?></h2>
      <p><?= sprintf(h(t('The lessons, figures and code are dedicated to the public domain under CC0 1.0: you may copy, adapt, translate and share them for any purpose without asking. The bundled libraries and fonts keep their own licences. The source is on %s.')), '<a href="https://github.com/c2h2/learn-atlases">GitHub</a>') ?></p>
    </section>
  </div>
</div>
<?php page_foot();
