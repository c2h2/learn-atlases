<?php
declare(strict_types=1);
/* Learn — landing page for the atlases under /a. Self-contained. */

mb_internal_encoding('UTF-8');
$q = $_GET['lang'] ?? null;
if (is_string($q) && in_array($q, ['en', 'zh'], true)) {
    $lang = $q;
    setcookie('learn_lang', $lang, ['expires' => time() + 31536000, 'path' => '/a/', 'samesite' => 'Lax']);
} elseif (in_array($_COOKIE['learn_lang'] ?? '', ['en', 'zh'], true)) {
    $lang = $_COOKIE['learn_lang'];
} else {
    $lang = str_starts_with(strtolower((string)($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '')), 'zh') ? 'zh' : 'en';
}
$zh = $lang === 'zh';
$T = [
    'Learn' => '学习',
    'Interactive atlases' => '交互式图谱',
    'Long-form, interactive references for self-study: every topic explained in depth, with figures you can play with.' => '面向自学的长篇交互式参考资料：每个主题都有深入讲解，并配有可以动手操作的交互图形。',
    'Maths Atlas' => '数学图谱',
    'University mathematics in depth: logic and proof, calculus and analysis, linear and abstract algebra, probability and statistics, differential equations, complex analysis, topology and geometry. Definitions, theorems with proofs, worked examples, interactive figures and exercises with full solutions.' => '深入讲解大学数学：逻辑与证明、微积分与分析、线性代数与抽象代数、概率与统计、微分方程、复分析、拓扑与几何。包含定义、带证明的定理、详细例题、交互图形以及附完整解答的练习。',
    'Physics Atlas' => '物理图谱',
    'University physics in depth: mechanics, waves and optics, electromagnetism, thermodynamics and statistical physics, quantum mechanics, relativity and astrophysics. Definitions, laws with derivations, worked examples, interactive figures and exercises with full solutions.' => '深入讲解大学物理：力学、波动与光学、电磁学、热学与统计物理、量子力学、相对论与天体物理。包含定义、带推导的定律、详细例题、交互图形以及附完整解答的练习。',
    'Electrical Engineering Atlas' => '电气电子工程图谱',
    'University electrical and electronic engineering: circuits, electronics and devices, digital and computer systems, signals and communications, electromagnetics, power and control. Every lesson is written, in English and Chinese.' => '大学电气与电子工程：电路、电子技术与器件、数字与计算机系统、信号与通信、电磁场、电力与控制。全部课文均已写成，有中文和英文两种版本。',
    'written' => '已完成',
    'LLM Atlas' => '大语言模型图谱',
    'Large language models from first principles: the mathematics of machine learning, neural networks and the Transformer, pretraining and scaling, post-training and reasoning, inference, agents, evaluation, interpretability and safety. Every lesson is written, in English and Chinese.' => '从基本原理讲解大语言模型：机器学习的数学、神经网络与Transformer、预训练与规模化、后训练与推理能力、推理部署、智能体、评测、可解释性与安全。全部课文均已写成，有中文和英文两种版本。',
    'Medicine Atlas' => '医学图谱',
    'The medical curriculum in depth: cells, genes, anatomy and physiology, infection and immunity, pathology and pharmacology, every organ system in health and disease, clinical practice and population health. Worked examples, interactive figures and exercises with full solutions. For education, not medical advice.' => '深入讲解医学课程：细胞、基因、解剖与生理，感染与免疫，病理与药理，各器官系统的生理与疾病，临床实践与人群健康。包含详细例题、交互图形以及附完整解答的练习。仅供教育学习，不构成医疗建议。',
    'Peptide Atlas' => '多肽图谱',
    'Drug Atlas' => '药物图谱', 'drugs' => '种药物',
    'Five hundred medicines, from aspirin to gene therapies: how each works, its history, who owns it and whether it is swallowed, injected or inhaled, grouped by any criterion.' => '五百种药物，从阿司匹林到基因疗法：每种药物如何起作用、有怎样的历史、归哪家企业所有，以及是口服、注射还是吸入，可按任意标准分组。',
    'Therapeutic and research peptides — semaglutide, insulin, tirzepatide, BPC-157 and many more — drawn residue by residue, with 3D structures, history, regulation and worldwide attention.' => '治疗用和研究用多肽——司美格鲁肽、胰岛素、替尔泊肽、BPC-157 等——逐个残基绘制，并配有三维结构、发展历史、监管状态和全球关注度。',
    'courses' => '门课程', 'chapters' => '章', 'interactive figures' => '个交互图形', 'peptides' => '种多肽', 'languages' => '种语言',
    'Open' => '打开', 'The atlases are available in English and Simplified Chinese, run entirely from this server and keep no data about you.' => '这些图谱均提供英文和简体中文版本，完全由本服务器提供，不收集任何个人数据。',
    'Chemistry Atlas' => '化学图谱',
    'University chemistry: general and physical chemistry, inorganic and organic chemistry, analytical chemistry and spectroscopy, biochemistry and medicinal chemistry, materials, polymers and the environment. Every lesson is written, in English and Chinese.' => '大学化学：普通化学与物理化学、无机化学与有机化学、分析化学与波谱、生物化学与药物化学、材料、高分子与环境。全部课文均已写成，有中文和英文两种版本。',
    'Computer Science Atlas' => '计算机科学图谱',
    'University computer science: programming and languages, data structures and algorithms, computability and complexity, computer systems, networks and distributed systems, databases and artificial intelligence, security and cryptography, graphics and software engineering. Every lesson is written, in English and Chinese.' => '大学计算机科学：程序设计与语言、数据结构与算法、可计算性与复杂性、计算机系统、网络与分布式系统、数据库与人工智能、安全与密码学、图形学与软件工程。全部课文均已写成，有中文和英文两种版本。',
    'Biology Atlas' => '生物学图谱',
    'University biology: molecules and cells, genetics and genomics, microbes, plants and animals, neuroscience and behaviour, evolution, ecology and conservation, and quantitative biology. All but two of the lessons are written, in English and Chinese.' => '大学生物学：分子与细胞、遗传与基因组、微生物、植物与动物、神经科学与行为、进化、生态与保护以及定量生物学。除两课外，全部课文均已写好，有中英文两种版本。',
    'Mechanical and Aerospace Engineering Atlas' => '机械与航空航天工程图谱',
    'University mechanical and aerospace engineering: solid mechanics, dynamics and vibration, thermodynamics, fluids and heat transfer, materials and manufacturing, design, control and robotics, aerodynamics, propulsion and orbits. Every lesson is written, in English and Chinese.' => '大学机械与航空航天工程：固体力学、动力学与振动、热力学、流体与传热、材料与制造、设计、控制与机器人、空气动力学、推进与轨道。全部课文均已写成，有中文和英文两种版本。',
    'Economics and Finance Atlas' => '经济与金融图谱',
    'University economics and finance: microeconomics and macroeconomics, econometrics, game theory and market design, money, banking and corporate finance, asset pricing and derivatives, trade and development, and public and behavioural economics. For education, not investment advice. Every lesson is written, in English and Chinese.' => '大学经济学与金融学：微观经济学与宏观经济学、计量经济学、博弈论与市场设计、货币银行与公司金融、资产定价与衍生品、国际贸易与经济发展，以及公共经济学与行为经济学。仅供教育学习，不构成投资建议。全部课文均已写成，有中文和英文两种版本。',
    'Earth and Climate Science Atlas' => '地球与气候科学图谱',
    'University Earth and climate science: the Earth system, minerals, rocks and tectonics, geophysics, landscapes and water, the atmosphere and weather, oceans and ice, Earth history, biogeochemistry and climate change. Every lesson is written, in English and Chinese.' => '大学地球与气候科学：地球系统、矿物岩石与构造、地球物理、地貌与水、大气与天气、海洋与冰冻圈、地球历史、生物地球化学与气候变化。全部课文均已写成，有中文和英文两种版本。',
    'English Language Atlas' => '英语图谱',
    'Quant Trading Atlas' => '量化交易图谱',
    'European History Atlas' => '欧洲史图谱',
    'School Maths Atlas' => '中小学数学图谱',
    'School Coding Atlas' => '中小学编程图谱',
    'School computing from ages 5 to 18: computational thinking, Scratch and Python, algorithms and data structures, data and databases, computers and networks, web pages and games, artificial intelligence, and living safely with technology. Every lesson is written, in English and Chinese.' => '面向5至18岁的中小学信息科技：计算思维、Scratch 与 Python、算法与数据结构、数据与数据库、计算机与网络、网页与游戏、人工智能，以及安全地使用技术。全部课文均已写成，有中文和英文两种版本。',
    'School mathematics from Year 1 to the end of school (ages 5–18): counting and calculation, fractions and ratio, algebra and functions, geometry and measurement, statistics and probability, calculus and mechanics, with an Olympiad track of competition mathematics at every stage. Every lesson is written, in English and Chinese.' => '从一年级到高中毕业（5–18 岁）的中小学数学：数与运算、分数与比、代数与函数、图形与度量、统计与概率、微积分与力学，每个学段还有一条奥数（竞赛数学）路线。全部课文均已写成，有中文和英文两种版本。',
    'European history in depth: evidence and argument, Greece and Rome, medieval Europe, the reformations, states and empires, revolutions, industry and nations, the world wars, and Europe since 1945. For study, not a national myth. Every lesson is written, in English and Chinese.' => '深入讲解欧洲史：证据与论证、希腊与罗马、中世纪欧洲、宗教改革、国家与帝国、革命、工业与民族、两次世界大战，以及1945年以来的欧洲。供学习，不是民族神话。全部课文均已写成，有中文和英文两种版本。',
    'Systematic trading research: market data, performance and risk, trend, mean reversion and momentum, portfolio construction, orders and execution, backtesting and walk-forward validation. For education, not investment advice. Every lesson is written, in English and Chinese.' => '系统化交易研究：市场数据、绩效与风险、趋势、均值回归与动量、组合构建、订单与执行、回测与前推验证。仅供教育学习，不构成投资建议。全部课文均已写成，有中文和英文两种版本。',
    'English for learners, especially Chinese speakers, from level A1 to C2: pronunciation, vocabulary and grammar, reading and writing up to academic papers, listening and speaking, the history and varieties of English, and English–Chinese translation. Every lesson is written, in English and Chinese.' => '面向英语学习者、尤其是以中文为母语者的英语课程，从 A1 到 C2 级：语音、词汇与语法，直至学术论文的阅读与写作，听说，英语的历史与变体，以及英汉互译。全部课文均已写成，有中文和英文两种版本。',
    'Chinese Language and Literature Atlas' => '中国语言文学图谱',
    'Chinese language and literature for native speakers, at the level of a university degree: characters and calligraphy, modern and classical Chinese, literature from the Book of Songs to the present day, literary theory and world literature, and writing and reasoning. All 270 chapters are written in Chinese, and every chapter has an English version that keeps the same figures, quizzes and exercises.' => '写给以中文为母语者的中国语言文学课程，相当于大学汉语言文学专业的水平：汉字与书法、现代汉语与古代汉语、从《诗经》到当代的中国文学、文学理论与外国文学，以及写作与思维。二百七十章课文均已用中文写成，每章另有保留同样图形、小测与练习的英文版本。',
    'Astronomy & Astrophysics Atlas' => '天文学与天体物理学图谱',
    'Track the Moon, split starlight into a spectrum, discover planets from tiny dips in brightness and measure the expansion of the universe. Each chapter has a hands-on experiment with worked examples and exercises.' => '追踪月相，分解星光，从细微的亮度变化中寻找行星，测量宇宙膨胀。每章都配有交互实验、例题和习题。',
    'Music Theory & Acoustics Atlas' => '乐理与声学图谱',
    'Read a staff, count a rhythm and build a chord. Hear beats, tune intervals and explore how vibrating strings, air columns, concert halls and digital recordings shape sound.' => '读五线谱、打拍子、构建和弦。聆听拍音，调整音程，探索琴弦与空气柱的振动、音乐厅的混响和数字录音怎样影响声音。',
    'Civil Engineering & Architecture Atlas' => '土木工程与建筑学图谱',
    'Explore buildings and cities through plans, courtyards, trusses, soil, drainage, daylight and transport. Bring the ideas together in a studio on converting a market hall.' => '从平面图、庭院和桁架入手，探索土体、排水、采光与交通如何影响建筑和城市，最后在旧市场大厅的改造设计课中综合运用所学。',
    'How Things Work Atlas' => '万物原理图谱',
    'Look inside a bicycle, a fridge, a phone camera and a pair of noise-cancelling headphones. Move the controls and see how the same ideas explain lifts, navigation and bus bunching. In English and Chinese.' => '拆解自行车、冰箱、手机相机和降噪耳机的工作原理。动手调节参数，看看这些原理怎样解释电梯运行、卫星定位和公交车扎堆。中英双语。',
    'Food Science & Cooking Atlas' => '食品科学与烹饪图谱',
    'Try a new cake tin, fold pastry, thicken a sauce and track melting ice. Explore heat, water, starch, proteins, fats, sugar and flavour through interactive kitchen experiments in English and Chinese.' => '换一个蛋糕模具，折叠酥皮，给汤汁勾芡，观察冰块融化。用中英文交互厨房实验探索热、水、淀粉、蛋白质、油脂、糖与风味。',
    'Digital Music Creation Atlas' => '数字音乐制作图谱',
    'Turn a recorded sound or a MIDI idea into a finished session. Set the groove, build a synthesizer patch, edit takes, route a mix and check the files you deliver.' => '把一段录音或一个 MIDI 构想做成完整工程。从调整律动、设计合成器音色和剪辑录音，到设置混音路由、检查交付文件。',
    'Film & Animation Production Atlas' => '影视与动画制作图谱',
    'Take a short from storyboard to screen. Frame a shot, shape light, animate a character, trim a cut and finish a colour grade. Explore a six-shot film in the browser.' => '把分镜变成银幕上的短片。练习构图、布光、角色动画、剪辑和调色，在浏览器里拆解一部由六个镜头组成的作品。',
    'Minerals, Rocks & Gemstones Atlas' => '矿物、岩石与宝石图谱',
    'Identify minerals, rotate crystal structures, read rock textures and follow light through gems. Test a museum label against evidence from the field and the laboratory.' => '辨认矿物，转动晶体结构，解读岩石组构，追踪宝石中的光路。用野外与实验室证据核对博物馆标签。',
    'LLM Training Atlas' => '大语言模型训练图谱',
    'Train a small Transformer on a CPU. Trace the data, check gradients, budget memory, recover a run and measure whether an improvement survives a new split.' => '在 CPU 上训练小型 Transformer。追踪数据，检查梯度，估算显存，恢复训练，并验证改进能否在新划分上重现。',
    'Computer Vision & Image Processing Atlas' => '计算机视觉与图像处理图谱',
    'Pick apart a pixel grid, recover a blurred edge, measure depth with two cameras and inspect what a neural network learns. Change an input in every chapter and see the result beside the numbers.' => '拆解像素网格，还原模糊边缘，用双目相机测深，再看神经网络学到了什么。每章都可以动手调节输入，对照图像与数值理解结果。',
];
$t = fn(string $s): string => $zh ? ($T[$s] ?? $s) : $s;
$h = fn(?string $s): string => htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$L = $zh ? '?lang=zh' : '';

// statistics, read directly from each site's data
$mCourses = count(glob(__DIR__ . '/maths/content/en/*/course.json') ?: []);
$mChapters = count(glob(__DIR__ . '/maths/content/en/*/*.md') ?: []);
$mFigures = 0;
foreach (glob(__DIR__ . '/maths/content/en/*/*.md') ?: [] as $f) {
    $mFigures += preg_match_all('/^:::\s*widget\b/m', (string)file_get_contents($f));
}
$pCount = count(glob(__DIR__ . '/peptides/data/peptides/*.json') ?: []);
$dCount = count(glob(__DIR__ . '/drugs/data/drugs/*.json') ?: []);
$yCourses = count(glob(__DIR__ . '/physics/content/en/*/course.json') ?: []);
$yChapters = count(glob(__DIR__ . '/physics/content/en/*/*.md') ?: []);
$yFigures = 0;
foreach (glob(__DIR__ . '/physics/content/en/*/*.md') ?: [] as $f) {
    $yFigures += preg_match_all('/^:::\s*widget\b/m', (string)file_get_contents($f));
}
$eCourses = 0;
$eChapters = 0;
foreach (glob(__DIR__ . '/ee/content/en/*/course.json') ?: [] as $f) {
    $eCourses++;
    $eChapters += count(json_decode((string)file_get_contents($f), true)['chapters'] ?? []);
}
$eWritten = count(glob(__DIR__ . '/ee/content/en/*/*.md') ?: []);
$dCourses = 0;
$dChapters = 0;
foreach (glob(__DIR__ . '/medicine/content/en/*/course.json') ?: [] as $f) {
    $dCourses++;
    $dChapters += count(json_decode((string)file_get_contents($f), true)['chapters'] ?? []);
}
$dFigures = 0;
foreach (glob(__DIR__ . '/medicine/content/en/*/*.md') ?: [] as $f) {
    $dFigures += preg_match_all('/^:::\s*widget\b/m', (string)file_get_contents($f));
}
// generated atlases: course and chapter counts, and how many English lessons are on disk
$sk = [];
foreach (['llm', 'chemistry', 'cs', 'biology', 'mechanical', 'economics', 'earth', 'english', 'quant', 'europe', 'school', 'coding', 'astronomy', 'music', 'civil', 'things', 'food', 'production', 'film', 'minerals', 'training', 'vision'] as $dir) {
    $src = 'en';
    $sk[$dir] = ['courses' => 0, 'chapters' => 0, 'written' => count(glob(__DIR__ . "/$dir/content/$src/*/*.md") ?: [])];
    foreach (glob(__DIR__ . "/$dir/content/en/*/course.json") ?: [] as $f) {
        $sk[$dir]['courses']++;
        $sk[$dir]['chapters'] += count(json_decode((string)file_get_contents($f), true)['chapters'] ?? []);
    }
}
// the Chinese Atlas is written in Chinese, and every chapter also has an English version
$chCourses = count(glob(__DIR__ . '/chinese/content/zh/*/course.json') ?: []);
$chChapters = count(glob(__DIR__ . '/chinese/content/zh/*/*.md') ?: []);
$chFigures = 0;
foreach (glob(__DIR__ . '/chinese/content/zh/*/*.md') ?: [] as $f) {
    $chFigures += preg_match_all('/^:::\s*widget\b/m', (string)file_get_contents($f));
}
$skStats = fn(string $dir): string => '<dl><div><dt>' . $sk[$dir]['courses'] . '</dt><dd>' . $h($t('courses')) . '</dd></div><div><dt>'
    . $sk[$dir]['chapters'] . '</dt><dd>' . $h($t('chapters')) . '</dd></div><div><dt>' . $sk[$dir]['written'] . '</dt><dd>' . $h($t('written')) . '</dd></div></dl>';
$skDots = function (array $points, float $r = 7): string {
    $cols = ['#6b7180', '#2a78d6', '#4a3aa7', '#1a9e6f', '#d6457c', '#e0612d', '#d99400'];
    $o = '';
    foreach ($points as $i => [$x, $y]) {
        $o .= '<circle cx="' . $x . '" cy="' . $y . '" r="' . $r . '" style="fill:' . $cols[$i % 7] . '"/>';
    }
    return $o;
};
$css = 'assets/learn.css?v=' . base_convert((string)@filemtime(__DIR__ . '/assets/learn.css'), 10, 36);
?><!doctype html>
<html lang="<?= $zh ? 'zh-CN' : 'en' ?>">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= $h($t('Learn')) ?> — <?= $h($t('Interactive atlases')) ?></title>
<meta name="description" content="<?= $h($t('Long-form, interactive references for self-study: every topic explained in depth, with figures you can play with.')) ?>">
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="<?= $h($css) ?>">
<link rel="icon" href="data:image/svg+xml,<?= rawurlencode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 16"><line x1="6" y1="8" x2="32" y2="8" stroke="#c3c9cf" stroke-width="1.5"/><circle cx="6" cy="8" r="5.6" fill="#2a78d6"/><circle cx="19" cy="8" r="5.6" fill="#eda100"/><circle cx="32" cy="8" r="5.6" fill="#4a3aa7"/></svg>') ?>">
<script>try{var s=localStorage.getItem('maths-theme')||localStorage.getItem('atlas-theme');if(s==='dark'||s==='light')document.documentElement.setAttribute('data-theme',s)}catch(e){}</script>
</head>
<body>
<header class="head"><div class="wrap">
  <a class="brand" href="./<?= $L ?>"><svg viewBox="0 0 38 16" aria-hidden="true"><line x1="6" y1="8" x2="32" y2="8"/><circle cx="6" cy="8" r="5.6" style="fill:#2a78d6"/><circle cx="19" cy="8" r="5.6" style="fill:#eda100"/><circle cx="32" cy="8" r="5.6" style="fill:#4a3aa7"/></svg><span><?= $h($t('Learn')) ?></span></a>
  <a class="lang" href="?lang=<?= $zh ? 'en' : 'zh' ?>" lang="<?= $zh ? 'en' : 'zh-CN' ?>"><?= $zh ? 'EN' : '中文' ?></a>
</div></header>
<main class="wrap">
  <section class="intro">
    <h1><?= $h($t('Interactive atlases')) ?></h1>
    <p class="lede"><?= $h($t('Long-form, interactive references for self-study: every topic explained in depth, with figures you can play with.')) ?></p>
  </section>
  <div class="cards">
    <a class="card" href="maths/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M6 54 C 60 54, 70 12, 130 12 S 210 54, 294 40" class="curve"/>
        <?php $cols = ['#6b7180', '#2a78d6', '#2a78d6', '#4a3aa7', '#1a9e6f', '#d6457c', '#e0612d', '#d99400'];
        foreach ($cols as $i => $c): $x = 20 + $i * 37; ?>
        <circle cx="<?= $x ?>" cy="62" r="7" style="fill:<?= $c ?>"/>
        <?php endforeach; ?>
      </svg>
      <h2><?= $h($t('Maths Atlas')) ?></h2>
      <p><?= $h($t('University mathematics in depth: logic and proof, calculus and analysis, linear and abstract algebra, probability and statistics, differential equations, complex analysis, topology and geometry. Definitions, theorems with proofs, worked examples, interactive figures and exercises with full solutions.')) ?></p>
      <dl><div><dt><?= $mCourses ?></dt><dd><?= $h($t('courses')) ?></dd></div><div><dt><?= $mChapters ?></dt><dd><?= $h($t('chapters')) ?></dd></div><div><dt><?= $mFigures ?></dt><dd><?= $h($t('interactive figures')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="school/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M16 58 H284" class="curve"/>
        <?= $skDots([[30, 58], [70, 48], [110, 40], [150, 32], [190, 26], [230, 20], [270, 14]], 6) ?>
      </svg>
      <h2><?= $h($t('School Maths Atlas')) ?></h2>
      <p><?= $h($t('School mathematics from Year 1 to the end of school (ages 5–18): counting and calculation, fractions and ratio, algebra and functions, geometry and measurement, statistics and probability, calculus and mechanics, with an Olympiad track of competition mathematics at every stage. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('school') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="coding/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M22 14H86M42 30H150M62 46H206M42 62H110" class="curve" style="stroke-width:9;stroke-linecap:round"/>
        <?= $skDots([[22, 14], [42, 30], [62, 46], [42, 62], [236, 46], [258, 30], [280, 14]], 6.5) ?>
      </svg>
      <h2><?= $h($t('School Coding Atlas')) ?></h2>
      <p><?= $h($t('School computing from ages 5 to 18: computational thinking, Scratch and Python, algorithms and data structures, data and databases, computers and networks, web pages and games, artificial intelligence, and living safely with technology. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('coding') ?>

      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>

    <a class="card" href="physics/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <ellipse cx="150" cy="38" rx="118" ry="22" class="curve"/>
        <circle cx="150" cy="38" r="9" style="fill:#e0612d"/>
        <circle cx="262" cy="38" r="6.5" style="fill:#2a78d6"/>
        <circle cx="48" cy="32" r="4" style="fill:#4a3aa7"/>
      </svg>
      <h2><?= $h($t('Physics Atlas')) ?></h2>
      <p><?= $h($t('University physics in depth: mechanics, waves and optics, electromagnetism, thermodynamics and statistical physics, quantum mechanics, relativity and astrophysics. Definitions, laws with derivations, worked examples, interactive figures and exercises with full solutions.')) ?></p>
      <dl><div><dt><?= $yCourses ?></dt><dd><?= $h($t('courses')) ?></dd></div><div><dt><?= $yChapters ?></dt><dd><?= $h($t('chapters')) ?></dd></div><div><dt><?= $yFigures ?></dt><dd><?= $h($t('interactive figures')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="astronomy/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <ellipse cx="68" cy="35" rx="57" ry="17" transform="rotate(-16 68 35)" class="curve"/>
        <circle cx="68" cy="35" r="19" style="fill:#d99400"/>
        <path d="M136 16h36q7 0 10 15t9 17h46q6-1 9-17t10-15h38" class="curve"/>
        <?= $skDots([[20, 57], [57, 55], [122, 19], [153, 16], [182, 31], [214, 48], [246, 31], [277, 16]], 5.2) ?>
      </svg>
      <h2><?= $h($t('Astronomy & Astrophysics Atlas')) ?></h2>
      <p><?= $h($t('Track the Moon, split starlight into a spectrum, discover planets from tiny dips in brightness and measure the expansion of the universe. Each chapter has a hands-on experiment with worked examples and exercises.')) ?></p>
      <?= $skStats('astronomy') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="ee/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M6 34h96l6-16 12 32 12-32 12 32 12-32 12 32 6-16h96" class="curve"/>
        <?php $cols = ['#6b7180', '#2a78d6', '#4a3aa7', '#e0612d', '#1a9e6f', '#d99400', '#d6457c'];
        foreach ($cols as $i => $c): $x = 20 + $i * 43; ?>
        <circle cx="<?= $x ?>" cy="62" r="7" style="fill:<?= $c ?>"/>
        <?php endforeach; ?>
      </svg>
      <h2><?= $h($t('Electrical Engineering Atlas')) ?></h2>
      <p><?= $h($t('University electrical and electronic engineering: circuits, electronics and devices, digital and computer systems, signals and communications, electromagnetics, power and control. Every lesson is written, in English and Chinese.')) ?></p>
      <dl><div><dt><?= $eCourses ?></dt><dd><?= $h($t('courses')) ?></dd></div><div><dt><?= $eChapters ?></dt><dd><?= $h($t('chapters')) ?></dd></div><div><dt><?= $eWritten ?></dt><dd><?= $h($t('written')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="medicine/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M6 30h104l10-22 12 44 12-52 10 30h140" class="curve" style="stroke-linejoin:round"/>
        <?php $cols = ['#6b7180', '#1a9e6f', '#4a3aa7', '#2a78d6', '#e0612d', '#d6457c', '#d99400'];
        foreach ($cols as $i => $c): $x = 20 + $i * 43; ?>
        <circle cx="<?= $x ?>" cy="62" r="7" style="fill:<?= $c ?>"/>
        <?php endforeach; ?>
      </svg>
      <h2><?= $h($t('Medicine Atlas')) ?></h2>
      <p><?= $h($t('The medical curriculum in depth: cells, genes, anatomy and physiology, infection and immunity, pathology and pharmacology, every organ system in health and disease, clinical practice and population health. Worked examples, interactive figures and exercises with full solutions. For education, not medical advice.')) ?></p>
      <dl><div><dt><?= $dCourses ?></dt><dd><?= $h($t('courses')) ?></dd></div><div><dt><?= $dChapters ?></dt><dd><?= $h($t('chapters')) ?></dd></div><div><dt><?= $dFigures ?></dt><dd><?= $h($t('interactive figures')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="chinese/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <?php /* the tones of a five-character quatrain, read in columns from the right: filled = level (平), open = oblique (仄); and a seal */ ?>
        <?php foreach ([[186, 9], [186, 22], [186, 61], [162, 35], [162, 48], [138, 48], [138, 61], [114, 9], [114, 22], [114, 35]] as [$x, $y]): ?><circle cx="<?= $x ?>" cy="<?= $y ?>" r="4.6" class="curve"/><?php endforeach; ?>
        <?= $skDots([[186, 35], [186, 48], [162, 9], [162, 22], [162, 61], [138, 9], [138, 22], [138, 35], [114, 48], [114, 61]], 5.2) ?>
        <rect x="62" y="40" width="22" height="22" rx="2.5" style="fill:#d6457c"/><rect x="65.5" y="43.5" width="15" height="15" style="fill:none;stroke:#fff;stroke-width:1.2"/>
      </svg>
      <h2><?= $h($t('Chinese Language and Literature Atlas')) ?></h2>
      <p><?= $h($t('Chinese language and literature for native speakers, at the level of a university degree: characters and calligraphy, modern and classical Chinese, literature from the Book of Songs to the present day, literary theory and world literature, and writing and reasoning. All 270 chapters are written in Chinese, and every chapter has an English version that keeps the same figures, quizzes and exercises.')) ?></p>
      <dl><div><dt><?= $chCourses ?></dt><dd><?= $h($t('courses')) ?></dd></div><div><dt><?= $chChapters ?></dt><dd><?= $h($t('chapters')) ?></dd></div><div><dt><?= $chFigures ?></dt><dd><?= $h($t('interactive figures')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="music/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M10 15h117M10 25h117M10 35h117M10 45h117M10 55h117M17 15v40M120 15v40" class="curve"/>
        <path d="M45 20v25m29-35v25m29-30v20M136 35h12q7 0 10-10t10 10 10 10 10-10 10-23 10 23 10 23 10-23 10-16 10 16 10 16 10-16 10-7 10 7h8" class="curve"/>
        <?= $skDots([[39, 45], [68, 35], [97, 25], [158, 25], [198, 12], [218, 58], [258, 51]], 5.7) ?>
      </svg>
      <h2><?= $h($t('Music Theory & Acoustics Atlas')) ?></h2>
      <p><?= $h($t('Read a staff, count a rhythm and build a chord. Hear beats, tune intervals and explore how vibrating strings, air columns, concert halls and digital recordings shape sound.')) ?></p>
      <?= $skStats('music') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="production/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M8 35h162M193 7v56m29-56v56m29-56v56m29-56v56" class="curve"/>
        <?php foreach ([3, 9, 6, 18, 28, 19, 13, 20, 9, 5, 13, 23, 16, 11, 5, 8, 4, 2] as $i => $amp): ?>
        <path d="M<?= 12 + 9*$i ?> <?= 35 - $amp ?>v<?= 2*$amp ?>" style="stroke:<?= $i < 9 ? '#2a78d6' : '#1a9e6f' ?>;stroke-width:5;stroke-linecap:round"/>
        <?php endforeach; ?>
        <?= $skDots([[193, 43], [222, 28], [251, 15], [280, 50]], 8) ?>
      </svg>
      <h2><?= $h($t('Digital Music Creation Atlas')) ?></h2>
      <p><?= $h($t('Turn a recorded sound or a MIDI idea into a finished session. Set the groove, build a synthesizer patch, edit takes, route a mix and check the files you deliver.')) ?></p>
      <?= $skStats('production') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="film/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M7 6h286v58H7zM7 14h286M7 56h286M101 14v42M199 14v42" class="curve"/>
        <path d="M12 10h280M12 60h280" class="curve" style="stroke-width:3;stroke-dasharray:7 6"/>
        <path d="M14 51h81M33 44V30h32v14ZM49 30v-7m68 27h66m-64-7q29-39 63 0M216 50h64m-47 0 7-24h12l7 24M236 26h20M252 24l33-6m-33 7 33 12" class="curve" style="stroke-linejoin:round"/>
        <?= $skDots([[40, 47], [58, 47], [119, 43], [133, 30], [168, 30], [182, 43]], 4.7) ?>
        <path d="M53 23a4 4 0 1 1-8 0 4 4 0 0 1 8 0M156 23a6 6 0 1 1-12 0 6 6 0 0 1 12 0M252 24a6 6 0 1 1-12 0 6 6 0 0 1 12 0" fill="#d99400"/>
      </svg>
      <h2><?= $h($t('Film & Animation Production Atlas')) ?></h2>
      <p><?= $h($t('Take a short from storyboard to screen. Frame a shot, shape light, animate a character, trim a cut and finish a colour grade. Explore a six-shot film in the browser.')) ?></p>
      <?= $skStats('film') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="mechanical/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M30 52H270M60 16H240M30 52L60 16 90 52 120 16 150 52 180 16 210 52 240 16 270 52M30 52l-7 11h14zM270 52l-7 11h14z" class="curve" style="stroke-linejoin:round"/>
        <?= $skDots([[30, 52], [60, 16], [90, 52], [120, 16], [150, 52], [180, 16], [210, 52], [240, 16], [270, 52]], 5.5) ?>
      </svg>
      <h2><?= $h($t('Mechanical and Aerospace Engineering Atlas')) ?></h2>
      <p><?= $h($t('University mechanical and aerospace engineering: solid mechanics, dynamics and vibration, thermodynamics, fluids and heat transfer, materials and manufacturing, design, control and robotics, aerodynamics, propulsion and orbits. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('mechanical') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="civil/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M6 51h288M72 61V6m156 55V6M10 50Q45 45 72 10Q150 78 228 10Q255 45 290 50M39 40v11m57-23v23m27-11v11m27-7v7m27-11v11m27-23v23m57-11v11" class="curve"/>
        <path d="M30 62q15-5 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" class="curve"/>
        <?= $skDots([[10, 50], [72, 10], [96, 28], [150, 44], [204, 28], [228, 10], [290, 50]], 5.3) ?>
      </svg>
      <h2><?= $h($t('Civil Engineering & Architecture Atlas')) ?></h2>
      <p><?= $h($t('Explore buildings and cities through plans, courtyards, trusses, soil, drainage, daylight and transport. Bring the ideas together in a studio on converting a market hall.')) ?></p>
      <?= $skStats('civil') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="things/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M68 7a28 28 0 0 0 0 56L229 51a16 16 0 0 0 0-32ZM68 7a28 28 0 0 1 0 56M229 19a16 16 0 0 0 0 32M68 7v56M44 21l48 28M44 49l48-28M213 35h32M229 19v32M68 35l40 18h18M229 35l31-24h14" class="curve"/>
        <?= $skDots([[68, 35], [68, 7], [108, 53], [150, 57], [229, 35], [260, 11], [150, 13]], 5.7) ?>
      </svg>
      <h2><?= $h($t('How Things Work Atlas')) ?></h2>
      <p><?= $h($t('Look inside a bicycle, a fridge, a phone camera and a pair of noise-cancelling headphones. Move the controls and see how the same ideas explain lifts, navigation and bus bunching. In English and Chinese.')) ?></p>
      <?= $skStats('things') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="earth/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M6 50L58 22l34 18 46-30 48 34 40-18 68 26" class="curve" style="stroke-linejoin:round"/>
        <path d="M6 60c12-5 24-5 36 0s24 5 36 0 24-5 36 0 24 5 36 0 24-5 36 0 24 5 36 0 24-5 36 0 24 5 36 0" class="curve"/>
        <?= $skDots([[58, 22], [92, 40], [138, 10], [186, 44], [226, 26]], 6) ?>
        <circle cx="266" cy="16" r="9" style="fill:#e0612d"/>
      </svg>
      <h2><?= $h($t('Earth and Climate Science Atlas')) ?></h2>
      <p><?= $h($t('University Earth and climate science: the Earth system, minerals, rocks and tectonics, geophysics, landscapes and water, the atmosphere and weather, oceans and ice, Earth history, biogeochemistry and climate change. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('earth') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="minerals/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M17 58V27L38 9l21 18v31l-21 7zM17 27l21 8 21-8M38 9v56M59 60l28-37 17-4 2 17-28 25zM87 23l4 12 15 1M91 35 72 60M139 27l29-18h80l29 18-69 37ZM139 27h138M168 9l17 18 23-18 23 18 17-18M185 27l23 37 23-37" class="curve" style="stroke-linejoin:round"/>
        <path d="M139 27h46l23 37zM231 27h46l-69 37z" fill="#2a78d6" opacity=".15"/>
        <?= $skDots([[17, 27], [38, 9], [38, 35], [91, 35], [185, 27], [208, 9], [231, 27]], 5.6) ?>
      </svg>
      <h2><?= $h($t('Minerals, Rocks & Gemstones Atlas')) ?></h2>
      <p><?= $h($t('Identify minerals, rotate crystal structures, read rock textures and follow light through gems. Test a museum label against evidence from the field and the laboratory.')) ?></p>
      <?= $skStats('minerals') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="english/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <?php /* the IPA vowel chart: front on the left, close at the top, with English monophthongs */ ?>
        <path d="M60 8H240V62H120zM80 26H240M100 44H240M150 8l30 54" class="curve" style="stroke-linejoin:round"/>
        <?= $skDots([[66, 10], [92, 18], [98, 34], [124, 56], [165, 35], [192, 48], [236, 58], [234, 36], [212, 18], [234, 10]], 5.5) ?>
      </svg>
      <h2><?= $h($t('English Language Atlas')) ?></h2>
      <p><?= $h($t('English for learners, especially Chinese speakers, from level A1 to C2: pronunciation, vocabulary and grammar, reading and writing up to academic papers, listening and speaking, the history and varieties of English, and English–Chinese translation. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('english') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="quant/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M16 58 H284 M28 50 L70 46 110 40 150 42 190 28 230 22 270 14" class="curve"/>
        <?= $skDots([[28, 50], [70, 46], [110, 40], [150, 42], [190, 28], [230, 22], [270, 14]], 6) ?>
      </svg>
      <h2><?= $h($t('Quant Trading Atlas')) ?></h2>
      <p><?= $h($t('Systematic trading research: market data, performance and risk, trend, mean reversion and momentum, portfolio construction, orders and execution, backtesting and walk-forward validation. For education, not investment advice. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('quant') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="europe/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M16 40 H284" class="curve"/>
        <?= $skDots([[36, 40], [88, 40], [140, 40], [196, 40], [252, 40]], 6.5) ?>
      </svg>
      <h2><?= $h($t('European History Atlas')) ?></h2>
      <p><?= $h($t('European history in depth: evidence and argument, Greece and Rome, medieval Europe, the reformations, states and empires, revolutions, industry and nations, the world wars, and Europe since 1945. For study, not a national myth. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('europe') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="economics/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M14 4V62H292M30 52L70 44 110 48 150 32 190 36 230 20 270 12" class="curve"/>
        <?= $skDots([[30, 52], [70, 44], [110, 48], [150, 32], [190, 36], [230, 20], [270, 12]], 6) ?>
      </svg>
      <h2><?= $h($t('Economics and Finance Atlas')) ?></h2>
      <p><?= $h($t('University economics and finance: microeconomics and macroeconomics, econometrics, game theory and market design, money, banking and corporate finance, asset pricing and derivatives, trade and development, and public and behavioural economics. For education, not investment advice. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('economics') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="peptides/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <line x1="14" y1="40" x2="286" y2="40" class="curve"/>
        <path d="M51 34 C 51 6, 125 6, 125 34" style="fill:none;stroke:#e87ba4;stroke-width:2"/>
        <?php $res = ['#2a78d6', '#e87ba4', '#1baf7a', '#eda100', '#1baf7a', '#e87ba4', '#a5abb6', '#eb6834', '#e34948', '#4a3aa7', '#eda100', '#2a78d6'];
        foreach ($res as $i => $c): $x = 14 + $i * 24.7; ?>
        <circle cx="<?= $x ?>" cy="40" r="9" style="fill:<?= $c ?>"/>
        <?php endforeach; ?>
      </svg>
      <h2><?= $h($t('Peptide Atlas')) ?></h2>
      <p><?= $h($t('Therapeutic and research peptides — semaglutide, insulin, tirzepatide, BPC-157 and many more — drawn residue by residue, with 3D structures, history, regulation and worldwide attention.')) ?></p>
      <dl><div><dt><?= $pCount ?></dt><dd><?= $h($t('peptides')) ?></dd></div><div><dt>2</dt><dd><?= $h($t('languages')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="drugs/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <?php foreach (['#1baf7a', '#2a78d6', '#eda100', '#eb6834', '#1baf7a', '#2a78d6', '#4a3aa7'] as $i => $c): ?>
        <rect x="<?= 18 + $i * 38 ?>" y="28" width="30" height="24" rx="12" style="fill:<?= $c ?>"/>
        <?php endforeach; ?>
      </svg>
      <h2><?= $h($t('Drug Atlas')) ?></h2>
      <p><?= $h($t('Five hundred medicines, from aspirin to gene therapies: how each works, its history, who owns it and whether it is swallowed, injected or inhaled, grouped by any criterion.')) ?></p>
      <dl><div><dt><?= $dCount ?></dt><dd><?= $h($t('drugs')) ?></dd></div></dl>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="llm/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <?php $cols = ['#6b7180', '#2a78d6', '#4a3aa7', '#e0612d', '#d99400', '#1a9e6f', '#d6457c'];
        foreach ([[0, 3], [1, 3], [2, 6], [3, 5], [1, 6]] as [$a, $b]): $xa = 20 + $a * 43; $xb = 20 + $b * 43; $hgt = 10 + ($b - $a) * 9; ?>
        <path d="M<?= $xa ?> 54 C <?= $xa ?> <?= 54 - $hgt ?>, <?= $xb ?> <?= 54 - $hgt ?>, <?= $xb ?> 54" class="curve"/>
        <?php endforeach;
        foreach ($cols as $i => $c): $x = 20 + $i * 43; ?>
        <circle cx="<?= $x ?>" cy="58" r="7" style="fill:<?= $c ?>"/>
        <?php endforeach; ?>
      </svg>
      <h2><?= $h($t('LLM Atlas')) ?></h2>
      <p><?= $h($t('Large language models from first principles: the mathematics of machine learning, neural networks and the Transformer, pretraining and scaling, post-training and reasoning, inference, agents, evaluation, interpretability and safety. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('llm') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="training/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M16 18 57 8 98 18 57 35 16 18M16 52 57 35 98 52 57 62 16 52M16 18 57 62 98 18M16 52 57 8 98 52M132 6v55h161" class="curve"/>
        <?= $skDots([[16, 18], [16, 52], [57, 8], [57, 35], [57, 62], [98, 18], [98, 52]], 6.8) ?>
        <path d="M138 9C151 43 166 47 189 51S246 56 290 56" class="curve" style="stroke:#2a78d6;stroke-width:3"/>
        <path d="M138 9Q165 57 217 42T290 24" class="curve" style="stroke:#e0612d;stroke-width:3;stroke-dasharray:6 4"/>
      </svg>
      <h2><?= $h($t('LLM Training Atlas')) ?></h2>
      <p><?= $h($t('Train a small Transformer on a CPU. Trace the data, check gradients, budget memory, recover a run and measure whether an improvement survives a new split.')) ?></p>
      <?= $skStats('training') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="chemistry/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M40 14l20 11.5v23L40 60 20 48.5v-23zM60 25.5l26 15 26-15 26 15 26-15 26 15 26-15 26 15" class="curve"/>
        <circle cx="40" cy="37" r="12" class="curve"/>
        <?= $skDots([[86, 40.5], [112, 25.5], [138, 40.5], [164, 25.5], [190, 40.5], [216, 25.5], [242, 40.5]]) ?>
      </svg>
      <h2><?= $h($t('Chemistry Atlas')) ?></h2>
      <p><?= $h($t('University chemistry: general and physical chemistry, inorganic and organic chemistry, analytical chemistry and spectroscopy, biochemistry and medicinal chemistry, materials, polymers and the environment. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('chemistry') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="food/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M71 34h158q-9 23-47 26v4h-64v-4Q80 57 71 34ZM71 34H48q-8 0-8-7h28M229 34h23q8 0 8-7h-28M90 46h120M109 55h82" class="curve"/>
        <path d="M108 28c-13-10 13-13 1-23M150 26c-13-10 13-13 1-23M192 28c-13-10 13-13 1-23" class="curve"/>
        <?= $skDots([[85, 26], [117, 35], [129, 14], [150, 35], [169, 17], [183, 35], [215, 26]], 5.4) ?>
      </svg>
      <h2><?= $h($t('Food Science & Cooking Atlas')) ?></h2>
      <p><?= $h($t('Try a new cake tin, fold pastry, thicken a sauce and track melting ice. Explore heat, water, starch, proteins, fats, sugar and flavour through interactive kitchen experiments in English and Chinese.')) ?></p>
      <?= $skStats('food') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="cs/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M150 12L90 36M150 12l60 24M90 36L60 60M90 36l30 24M210 36l-30 24M210 36l30 24" class="curve"/>
        <?= $skDots([[150, 12], [90, 36], [210, 36], [60, 60], [120, 60], [180, 60], [240, 60]]) ?>
      </svg>
      <h2><?= $h($t('Computer Science Atlas')) ?></h2>
      <p><?= $h($t('University computer science: programming and languages, data structures and algorithms, computability and complexity, computer systems, networks and distributed systems, databases and artificial intelligence, security and cryptography, graphics and software engineering. Every lesson is written, in English and Chinese.')) ?></p>
      <?= $skStats('cs') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="vision/?lang=<?= $lang ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <path d="M13 5h60v60H13zM13 17h60M13 29h60M13 41h60M13 53h60M25 5v60M37 5v60M49 5v60M61 5v60M73 17l51-10M73 53l51 10" class="curve"/>
        <path d="M26 18h10v10H26zM26 30h10v10H26zM26 42h10v10H26zM38 42h10v10H38zM50 42h10v10H50z" fill="#2a78d6"/>
        <path d="M140 7h-16v14m0 28v14h16m33 0h16V49m0-28V7h-16M143 19v31h29M202 35h17m-7-7 7 7-7 7M233 51V20l26-13 26 13v31l-26 13zM233 20l26 13 26-13M259 33v31" class="curve"/>
        <?= $skDots([[143, 19], [143, 50], [172, 50], [233, 20], [259, 33], [285, 20], [259, 64]], 5.2) ?>
      </svg>
      <h2><?= $h($t('Computer Vision & Image Processing Atlas')) ?></h2>
      <p><?= $h($t('Pick apart a pixel grid, recover a blurred edge, measure depth with two cameras and inspect what a neural network learns. Change an input in every chapter and see the result beside the numbers.')) ?></p>
      <?= $skStats('vision') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
    <a class="card" href="biology/<?= $L ?>">
      <svg class="motif" viewBox="0 0 300 70" aria-hidden="true">
        <?php $a = $b = $rungs = '';
        for ($x = 10; $x <= 290; $x += 4) {
            $s = 20 * sin(M_PI * ($x - 10) / 40);
            $a .= ($a === '' ? 'M' : 'L') . $x . ' ' . round(36 - $s, 1);
            $b .= ($b === '' ? 'M' : 'L') . $x . ' ' . round(36 + $s, 1);
        }
        foreach (range(0, 6) as $k) { $rungs .= 'M' . (30 + 40 * $k) . ' 16V56'; } ?>
        <path d="<?= $a ?>" class="curve"/><path d="<?= $b ?>" class="curve"/><path d="<?= $rungs ?>" class="curve" style="stroke-dasharray:2 3"/>
        <?= $skDots(array_map(fn($k) => [30 + 40 * $k, 36], range(0, 6)), 6.5) ?>
      </svg>
      <h2><?= $h($t('Biology Atlas')) ?></h2>
      <p><?= $h($t('University biology: molecules and cells, genetics and genomics, microbes, plants and animals, neuroscience and behaviour, evolution, ecology and conservation, and quantitative biology. All but two of the lessons are written, in English and Chinese.')) ?></p>
      <?= $skStats('biology') ?>
      <span class="open"><?= $h($t('Open')) ?> →</span>
    </a>
  </div>
  <p class="foot"><?= $h($t('The atlases are available in English and Simplified Chinese, run entirely from this server and keep no data about you.')) ?></p>
</main>
</body>
</html>
