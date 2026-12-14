<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';

$all = drugs_all();
$d = $all[$_GET['d'] ?? ''] ?? null;
if (!$d) { http_response_code(404); page_head(t('Not found')); echo '<p>' . h(t('No such drug.')) . ' <a href="./">' . h(t('All drugs')) . '</a></p>'; page_foot(); exit; }
$d = localized($d);
$sep = is_zh() ? '；' : '; ';
$fact = function (string $label, $v) { if ($v === null || $v === '' || $v === []) return; echo '<div><dt>' . h(t($label)) . '</dt><dd>' . $v . '</dd></div>'; };
page_head($d['name'] . ' · ' . t('Drug Atlas'));
?>
<article class="drug">
  <p class="eyebrow"><a href="./?by=area"><?= h(t(AREAS[$d['area']] ?? $d['area'])) ?></a></p>
  <h1><?= h($d['name']) ?><?php if (isset($d['name_en']) && $d['name_en'] !== $d['name']): ?> <small><?= h($d['name_en']) ?></small><?php endif; ?></h1>
  <?php if ($d['brands']): ?><p class="brands"><?= h(implode(' · ', $d['brands'])) ?></p><?php endif; ?>
  <?php if ($d['tagline']): ?><p class="lede"><?= h($d['tagline']) ?></p><?php endif; ?>
  <?php if (($d['stage'] ?? '') !== 'written'): ?><p class="note"><?= h(t('This record is a skeleton: history, mechanism and the remaining facts are still to be written.')) ?></p><?php endif; ?>
  <dl class="facts">
    <?php
    $fact('Class', h($d['drug_class']));
    $fact('Modality', h(t(MODALITIES[$d['modality'] ?? ''] ?? '')));
    $fact('Given', route_badges($d) . ($d['route_note'] ? ' ' . h($d['route_note']) : ''));
    $fact('Targets', h(implode(is_zh() ? '、' : ', ', $d['targets'] ?? [])));
    $fact('Origin', h(t(ORIGINS[$d['origin'] ?? ''] ?? '')));
    $fact('Originator', h($d['originator']));
    $fact('Owner (2026)', h($d['owner']));
    $fa = $d['first_approval'];
    $fact('First approved', $fa ? h(trim(($fa['year'] ?? '') . ' · ' . ($fa['agency'] ?? '') . ($fa['brand'] ? ' (' . $fa['brand'] . ')' : ''), ' ·')) : null);
    $fact('Discovered', $d['discovery'] ? h(($d['discovery']['year'] ?? '') . ' — ' . ($d['discovery']['by'] ?? '')) : null);
    $fact('Generic', $d['generic'] === null ? null : ($d['generic'] ? t('Yes') : t('No')));
    $fact('WHO essential (2025)', h(t(WHO_STATUS[$d['who_status'] ?? ''] ?? '')));
    $fact('Status', h($d['rx_status']));
    ?>
  </dl>
  <?php if ($d['summary']): ?><p><?= h($d['summary']) ?></p><?php endif; ?>
  <?php if ($d['mechanism']): ?><h2><?= h(t('How it works')) ?></h2><?php foreach ($d['mechanism'] as $p): ?><p><?= h($p) ?></p><?php endforeach; endif; ?>
  <?php if ($d['uses']): ?><h2><?= h(t('Main uses')) ?></h2><ul><?php foreach ($d['uses'] as $u): ?><li><?= h($u) ?></li><?php endforeach; ?></ul><?php endif; ?>
  <?php if ($d['history']): ?><h2><?= h(t('History')) ?></h2><ol class="tl"><?php foreach ($d['history'] as $e): ?>
    <li><span class="yr"><?= h((string)$e['year']) ?></span><div><strong><?= h($e['title']) ?></strong> <?= h($e['detail'] ?? '') ?></div></li><?php endforeach; ?></ol><?php endif; ?>
  <?php if (array_filter($d['pk'] ?? [])): ?><h2><?= h(t('Pharmacokinetics')) ?></h2><dl class="facts"><?php foreach ($d['pk'] as $k => $v) $fact(ucfirst(str_replace('_', ' ', $k)), h($v)); ?></dl><?php endif; ?>
  <?php $s = $d['safety'] ?? []; if (!empty($s['common']) || !empty($s['serious']) || !empty($s['boxed_warning'])): ?><h2><?= h(t('Safety')) ?></h2>
    <?php if (!empty($s['boxed_warning'])): ?><p class="note"><strong><?= h(t('Boxed warning:')) ?></strong> <?= h($s['boxed_warning']) ?></p><?php endif; ?>
    <?php if (!empty($s['common'])): ?><p><strong><?= h(t('Common:')) ?></strong> <?= h(implode($sep, $s['common'])) ?></p><?php endif; ?>
    <?php if (!empty($s['serious'])): ?><p><strong><?= h(t('Serious:')) ?></strong> <?= h(implode($sep, $s['serious'])) ?></p><?php endif; ?>
  <?php endif; ?>
  <?php if ($d['facts']): ?><h2><?= h(t('Facts')) ?></h2><ul><?php foreach ($d['facts'] as $f): ?><li><?= h($f) ?></li><?php endforeach; ?></ul><?php endif; ?>
  <?php if ($d['related']): ?><h2><?= h(t('Related')) ?></h2><p><?php foreach ($d['related'] as $r) if (isset($all[$r])) echo '<a class="chip" href="drug.php?d=' . h($r) . '">' . h(term('name', $all[$r]['name'])) . '</a> '; ?></p><?php endif; ?>
  <?php if ($d['references']): ?><h2><?= h(t('Sources')) ?></h2><ol class="refs"><?php foreach ($d['references'] as $r): ?><li><a href="<?= h($r['url']) ?>" rel="noopener"><?= h($r['title']) ?></a></li><?php endforeach; ?></ol><?php endif; ?>
</article>
<?php page_foot();
