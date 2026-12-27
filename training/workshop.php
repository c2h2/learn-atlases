<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';

$tr = static fn(string $en, string $zh): string => h(is_zh() ? $zh : $en);
$title = is_zh() ? '训练一台港口简报预测器' : 'Train a harbour report predictor';
$session = read_json(__DIR__ . '/harbour/session.json');
$record = read_json(__DIR__ . '/harbour/measurements.json');
page_head($title, 'workshop', ['scripts' => ['assets/js/workshop.js']]);
?>
<div class="wrap hb" id="harbour" data-worker="<?= h(asset('assets/js/harbour-worker.js')) ?>">
  <?= crumbs([[h(t('Atlas')), url('index.php')], [$tr('CPU project', 'CPU 项目'), url('course.php', ['c'=>'project'])], [h($title), null]]) ?>
  <header class="hb-top">
    <div><div class="eyebrow"><?= $tr('One block · Two heads · 3,136 parameters', '单块 · 双头 · 3,136 个参数') ?></div>
    <h1 class="page-title"><?= h($title) ?></h1>
    <p><?= $tr('Can a small Transformer recall a flag colour seven positions back? Train it here and compare two data budgets. All computation stays in this tab.', '一个小型 Transformer 能记住前面相隔七个位置的旗色吗？在这里训练它，比较两种数据规模。所有计算只在当前标签页内进行。') ?></p></div>
    <nav class="hb-files" aria-label="<?= $tr('Offline projects', '离线项目') ?>">
      <a class="w-btn primary" download="harbour.zip" href="<?= h(asset('harbour/harbour.zip')) ?>"><?= $tr('Download Python kit', '下载 Python 实验包') ?> ↓</a>
      <?php if (is_file(__DIR__ . '/harbour/examples.zip')): ?>
        <a class="w-btn" download="examples.zip" href="<?= h(asset('harbour/examples.zip')) ?>"><?= $tr('75 examples & notebooks', '75 个示例与笔记本') ?> ↓</a>
      <?php endif; ?>
    </nav>
  </header>
  <section class="hb-run" aria-label="<?= $tr('Training controls', '训练控制') ?>">
    <label><?= $tr('Training set', '训练集') ?>
      <select class="select" id="scope">
        <option value="full"><?= $tr('384 reports', '384 条简报') ?></option>
        <option value="small"><?= $tr('12 reports', '12 条简报') ?></option>
      </select>
    </label>
    <button id="train" class="w-btn primary" disabled><?= $tr('Train', '训练') ?></button>
    <button id="step" class="w-btn" disabled><?= $tr('Advance 10 steps', '前进 10 步') ?></button>
    <button id="reset" class="w-btn"><?= $tr('Reset', '复原') ?></button>
    <span id="run-state" role="status"><?= $tr('Preparing the CPU worker…', '正在准备后台计算…') ?></span>
    <noscript><?= $tr('Enable JavaScript to train, or use the Python kit and reference table below.', '启用 JavaScript 即可训练，也可以使用 Python 实验包及下方实测记录。') ?></noscript>
  </section>
  <section class="hb-inspect" aria-label="<?= $tr('Review a recorded update', '查看已记录的更新') ?>">
    <label for="replay"><?= $tr('Inspect update', '查看更新') ?> <output id="review" for="replay">0</output></label>
    <input id="replay" aria-describedby="replay-note" type="range" min="0" max="0" value="0" step="1" disabled>
    <button class="w-btn" id="live" disabled><?= $tr('Latest', '最新') ?></button>
    <span id="replay-note"><?= $tr('Pause or finish to compare saved measurements. Training always resumes from the latest update.', '暂停或完成后可回看测量值。继续训练始终从最新更新开始。') ?></span>
  </section>
  <section class="hb-grid">
    <div class="hb-panel">
      <div class="hb-title"><h2><?= $tr('Learning curves', '学习曲线') ?></h2>
        <b><span id="progress">0</span> / 240 <?= $tr('updates', '次更新') ?></b></div>
      <label class="hb-metric"><?= $tr('Loss by target', '按预测目标看损失') ?>
        <select class="select" id="loss-target">
          <option value="-1"><?= $tr('All 11 targets', '全部 11 个目标') ?></option>
          <?php foreach ([['ferry','ferry'],['First colour','首次颜色'],['via','via'],['Port','港口'],['at','at'],['Time','时段'],['post','post'],['Post number','泊位号'],['flag','flag'],['Flag colour','重复旗色'],['End marker','结束标记']] as $j=>$word): ?>
            <option value="<?= $j ?>"><?= $j ?> · <?= $tr(...$word) ?></option>
          <?php endforeach; ?>
        </select>
      </label>
      <dl class="hb-stat">
        <div><dt><?= $tr('Train loss', '训练损失') ?></dt><dd id="training">—</dd></div>
        <div><dt><?= $tr('Validation loss', '验证损失') ?></dt><dd id="validation">—</dd></div>
        <div><dt><?= $tr('Flag accuracy', '旗色准确率') ?></dt><dd id="accuracy">—</dd></div>
      </dl>
      <svg id="history" role="img" viewBox="0 0 480 245" aria-label="<?= $tr('Loss against completed updates', '损失随更新次数的变化') ?>"></svg>
      <p class="hb-note"><?= $tr('The dashed line follows the same 96 validation reports. Compare row 7, which predicts the post number, with row 9, which predicts the flag. Flag accuracy always uses row 9.', '虚线始终追踪同样 96 条验证简报。对比预测泊位号的第 7 行与预测旗色的第 9 行。旗色准确率始终按第 9 行计算。') ?></p>
    </div>
    <div class="hb-panel">
      <div class="hb-title"><h2><?= $tr('Predict the missing word', '预测空缺词') ?></h2>
      <label><?= $tr('Change colour', '换旗色') ?>
        <select class="select" id="colour">
          <?php foreach (['amber', 'blue', 'jade', 'red'] as $i=>$word): ?>
          <option value="<?= $i ?>" <?= $i===1?'selected':'' ?>><?= $tr($word, ['琥珀色', '蓝色', '翠绿色', '红色'][$i]) ?></option>
          <?php endforeach; ?>
        </select>
      </label></div>
      <div id="prompt" class="hb-sentence"></div>
      <div class="hb-bars" id="prediction"></div>
      <p class="hb-note"><?= $tr('The four colours compete with 23 other tokens. Switch colours without changing the route. Does the predicted word follow the input?', '四种颜色还需与另外 23 个词元竞争。保持航线不变，只换旗色，预测的词会跟着改变吗？') ?></p>
    </div>
    <div class="hb-panel hb-wide">
      <div class="hb-title"><h2><?= $tr('Where does “flag” attend?', '“flag” 关注了哪里？') ?></h2>
        <span><?= $tr('Top row · Head 0 　 Bottom row · Head 1', '上排 · 头 0　下排 · 头 1') ?></span></div>
      <div class="hb-heads" id="attend"></div>
      <p class="hb-note"><?= $tr('Compare the colour at position 2 with the other words. A large weight shows which values this head uses. To test its contribution to the prediction, remove the head’s output and run the same input again.', '比较位置 2 的颜色与其他词。权重大小表示这个头使用哪些位置的值。要检验它对预测的贡献，可去掉该头输出，用相同输入再运行一次。') ?></p>
      <div class="hb-title hb-ablate-title">
        <h2><?= $tr('Remove a head’s output', '去掉注意力头的输出') ?></h2>
        <span><?= $tr('Probability of the correct word', '正确词的概率') ?> · <b id="colour-name"></b></span>
      </div>
      <div id="ablation" class="hb-ablation"></div>
      <p class="hb-note"><?= $tr('These four predictions use the same weights. Each removed head contributes eight zeros before the output projection. Try all four colours at update 240 in both runs. With both heads removed, which colour still wins in each run?', '四次预测使用相同的权重。去掉的头在输出投影前贡献八个零。两种规模都训练到第 240 步，逐一试遍四种旗色。去掉两个头后，两次运行各会固定选中哪种颜色？') ?></p>
    </div>
  </section>
  <section class="hb-read">
    <div><h2><?= $tr('Read the experiment', '读懂实验') ?></h2>
      <p><?= $tr('One update draws 24 reports with replacement. Each offers 11 next-word targets. The model learns from every target, while flag accuracy asks only whether its top prediction after “flag” matches the earlier colour. The validation routes never appear in training.', '每次更新有放回地抽取 24 条简报，每条提供 11 个下一词预测目标。模型从全部目标学习，旗色准确率只检查 “flag” 之后得分最高的词是否与前文颜色相符。验证航线从未出现在训练中。') ?></p>
      <p><?= $tr('Changing the training set resets the weights and optimiser. Compare both runs at step 80 and step 240. A lower training loss may accompany worse predictions on new routes. The exercise uses a finite grammar and cannot establish general language ability.', '切换训练集会重置权重和优化器。比较两次运行在第 80 和 240 步的表现。训练损失下降时，新航线上的表现可能更差。本实验使用有限语法，不能据此判定通用语言能力。') ?></p>
      <a href="<?= h(url('course.php', ['c'=>'project'])) ?>"><?= $tr('Read the five project chapters', '阅读项目的五章课程') ?> →</a>
    </div>
    <div><h2><?= $tr('NumPy reference run', 'NumPy 参考运行') ?></h2>
      <table class="hb-results">
        <caption><?= $tr('Mean loss in nats per target · seed 17', '平均损失以每个目标的纳特数计 · 种子 17') ?></caption>
        <thead><tr><?php foreach ([['Reports','简报'],['Step','步数'],['Train','训练'],['Valid','验证'],['Flags','旗色']] as $name): ?><th><?= $tr(...$name) ?></th><?php endforeach; ?></tr></thead>
        <tbody><?php foreach (['full'=>384,'small'=>12] as $key=>$size): foreach ([8,24] as $j): $m=$record[$key][$j]; ?>
          <tr><td><?= $size ?></td><td><?= $m['step'] ?></td><td><?= number_format($m['train']['loss'], 4) ?></td><td><?= number_format($m['valid']['loss'], 4) ?></td><td><?= number_format(100*$m['valid']['copy'], 1) ?>%</td></tr>
        <?php endforeach; endforeach; ?></tbody>
      </table>
      <p><?= $tr('Use the Python kit to inspect the gradient check, split generator, checkpoint replay and final reserved-route test. It needs Python and NumPy. No downloaded dataset or GPU is required.', '用 Python 实验包检查梯度、数据划分、检查点重放和最终保留航线测试。仅需 Python 和 NumPy，无需下载数据集或配备 GPU。') ?></p>
      <a id="export" hidden download="harbour-run.json"><?= $tr('Save my measurements', '保存本次测量') ?> ↓</a>
    </div>
  </section>
</div>
<script type="application/json" id="harbour-session"><?= json_embed($session) ?></script>
<?php page_foot(); ?>
