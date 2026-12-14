<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';

$crit = group_criteria();
$by = isset($_GET['by'], $crit[$_GET['by']]) ? $_GET['by'] : 'area';
$q = trim((string)($_GET['q'] ?? ''));
$all = drugs_all();
if ($q !== '') {
    $all = array_filter($all, fn($d) => stripos($d['name'] . ' ' . implode(' ', $d['brands'] ?? []) . ' ' . implode(' ', $d['aliases'] ?? []) . ' ' . ($d['drug_class'] ?? '') . (is_zh() ? ' ' . term('name', $d['name']) . ' ' . term('drug_class', $d['drug_class'] ?? '') : ''), $q) !== false);
}
$groups = [];
foreach ($all as $d) {
    foreach (($crit[$by][1])($d) as $g) $groups[$g][] = $d;
}
uksort($groups, function ($a, $b) use ($groups) {
    $da = str_starts_with($a, '—'); $db = str_starts_with($b, '—');
    return $da <=> $db ?: (count($groups[$b]) <=> count($groups[$a]) ?: strcasecmp($a, $b));
});
if (in_array($by, ['area', 'decade'], true)) ksort($groups, SORT_NATURAL);
$written = count(array_filter(drugs_all(), fn($d) => ($d['stage'] ?? '') === 'written'));

page_head(t('Drug Atlas'));
?>
<section class="intro">
  <h1><?= h(t('Drug Atlas')) ?></h1>
  <p><?= h(sprintf(t('%d medicines, from aspirin to gene therapies: how each one works, its history, who makes it, and how it is given (by mouth, injection, inhaler or skin). Group them by any of the criteria below.'), count(drugs_all()))) ?></p>
  <?php if ($written < count(drugs_all())): ?><p class="muted"><?= h(sprintf(t('%d of %d records written so far; the rest are skeletons.'), $written, count(drugs_all()))) ?></p><?php endif; ?>
</section>
<form class="controls" method="get">
  <label><?= h(t('Group by')) ?>
    <select name="by" onchange="this.form.submit()">
      <?php foreach ($crit as $k => [$label]): ?><option value="<?= h($k) ?>"<?= $k === $by ? ' selected' : '' ?>><?= h(t($label)) ?></option><?php endforeach; ?>
    </select></label>
  <input type="search" name="q" value="<?= h($q) ?>" placeholder="<?= h(t('Search name, brand or class')) ?>">
  <button><?= h(t('Apply')) ?></button>
</form>
<nav class="chips"><?php foreach ($crit as $k => [$label]): ?><a href="?by=<?= h($k) ?><?= $q !== '' ? '&q=' . urlencode($q) : '' ?>"<?= $k === $by ? ' class="on"' : '' ?>><?= h(t($label)) ?></a><?php endforeach; ?></nav>
<?php foreach ($groups as $g => $list): ?>
<section class="group">
  <h2><?= h(group_label($by, (string)$g)) ?> <span class="n"><?= count($list) ?></span></h2>
  <ul class="grid">
  <?php foreach ($list as $d): ?>
    <li class="<?= ($d['stage'] ?? '') === 'written' ? '' : 'sk' ?>"><a href="drug.php?d=<?= h($d['slug']) ?>">
      <strong><?= h(term('name', $d['name'])) ?></strong><?php if (is_zh()): ?><span class="cls"><?= h($d['name']) ?></span><?php endif; ?>
      <span class="cls"><?= h(isset($d['drug_class']) ? term('drug_class', $d['drug_class']) : t(AREAS[$d['area']] ?? '')) ?></span>
      <span class="meta"><?= route_badges($d) ?><?php if (!empty($d['owner'])): ?><span class="own"><?= h(term('owner', $d['owner'])) ?></span><?php endif; ?></span>
    </a></li>
  <?php endforeach; ?>
  </ul>
</section>
<?php endforeach;
if (!$groups) echo '<p>' . h(t('No drug matches.')) . '</p>';
page_foot();
