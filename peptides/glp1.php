<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';
require __DIR__ . '/inc/glp1/guide.php';
require __DIR__ . '/inc/glp1/figures.php';

$chapters = glp_chapters();
$id = $_GET['chapter'] ?? '';
$n = 0;
if ($id !== '') {
    foreach ($chapters as $no => $chapter) {
        if ($id === $chapter['id'] || $id === (string)$no) $n = $no;
    }
    if (!$n) {
        http_response_code(404);
        page_head(t('Not found'), 'glp1');
        echo '<div class="wrap block"><h1>' . h(t('Not found')) . '</h1><p><a href="' . h(glp_link()) . '">' . h(t('GLP-1 special')) . '</a></p></div>';
        page_foot();
        exit;
    }
}
$title = $n ? $chapters[$n]['title'] : t('GLP-1 medicines and the human body');
$intro = $n ? $chapters[$n]['intro'] : glp_l(
    'A gut hormone changes how we eat. What happens when a medicine keeps its signal going for days? Explore how GLP-1 medicines affect blood sugar, appetite, the heart, the kidneys and everyday life.',
    '一种肠道激素能改变进食行为。如果药物让信号延续数天，身体会发生什么变化？深入了解GLP-1类药物对血糖、食欲、心脏、肾脏及日常生活的影响。'
);
page_head($title, 'glp1', ['description' => $intro, 'styles' => ['assets/css/glp1.css'], 'scripts' => ['assets/js/glp1.js']]);
?>
<div class="glp wrap" data-glp="<?= $n ?>">
  <?php if ($n): require __DIR__ . '/inc/glp1/chapter.php'; else: require __DIR__ . '/inc/glp1/index.php'; endif; ?>
</div>
<?php page_foot();
