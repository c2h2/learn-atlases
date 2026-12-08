# School Maths Atlas — Chinese guide (简体中文)

Every lesson of this atlas exists in English and Chinese, and a chapter is finished only when both
exist (tools/CONTENT_GUIDE.md §1). The Chinese lesson is a faithful translation of the English one,
written straight after it — same mathematics, same numbers, same blocks — in the language of
mainland Chinese school textbooks (人教版《数学》小学、初中、高中教材) and, for the Olympiad courses,
of Chinese 奥数 and 数学联赛 books.

Register by stage:
- **小学低年级 (stage 1)**: written for a six-year-old read aloud with a parent: short sentences,
  common characters, 你/我们, friendly 吧、呢 where natural. No rare characters.
- **小学中高年级 (stage 2)**: simple, warm textbook Chinese.
- **初中 / 高中 (stages 3–4)**: neutral textbook register, as in 人教版 初中/高中《数学》.

## Files

```
content/zh/<course>/course.json   overlay: ONLY the translatable fields, same structure and list order
content/zh/<course>/<chapter>.md  full translation of content/en/<course>/<chapter>.md
```

`course.json` overlay keys: `title`, `full_title`, `tagline`, `summary`, `overview` (list),
`outcomes` (list), `chapters` (list of `{"title", "summary"}` in the same order), `history`
(list of `{"title", "detail"}` in the same order — keep `people` names in Latin script; do not
include `year`), `references` (list of `{"note"}` — book titles and authors stay as published).
Do not copy slugs, ids or other untranslated fields.

## Markup must stay identical

The Chinese lesson must have **exactly the same block structure** as the English one:

- the same headings in the same order, with the same `{#id}` if the English has one;
- every `:::kind` block in the same order with the same `{#id …}` attributes, `level=` and
  `check="…"` values unchanged; the same nesting (solutions, hints, quiz options with `[x]`/`[ ]`);
- every `$…$` and `$$…$$` formula unchanged, except words inside `\text{…}`, which are translated
  (`\text{if } x>0` → `\text{当 } x>0`); keep `{#eq-…}` labels;
- every `:::widget` block: keep the type and every key/value exactly; translate only `caption:`
  and `title:` values, and words inside `\text{…}` in `labels:` (legend labels are TeX:
  `labels: u(x,t); \text{right-moving half}` → `labels: u(x,t); \text{右行波}`);
- references `[[…]]` unchanged (their link text is generated in Chinese automatically); a custom
  label `[[target|text]]` gets its `text` translated;
- tables keep their columns; code blocks are not translated (comments in code may be).

`tools/check.php` compares the numbered blocks and anchors of each Chinese lesson with the English
one and reports any difference as an ERROR.

## Typography

- Full-width Chinese punctuation in Chinese sentences: ，。；：？！（）“”、
- Write inline formulas and numbers directly next to Chinese characters, without spaces:
  `函数$f$在点$a$处连续`. The site adds a thin space around inline formulas in Chinese text.
- Bold `**…**` for the defined term at its definition, as in the English.
- Numbers, units and Latin abbreviations keep half-width characters.
- People's names stay in Latin script on first mention with the standard Chinese transliteration
  in brackets where one exists: 柯西（Cauchy）, 魏尔斯特拉斯（Weierstrass）, 高斯（Gauss）,
  欧拉（Euler）, 黎曼（Riemann）, 伽罗瓦（Galois）, 康托尔（Cantor）, 莱布尼茨（Leibniz）,
  牛顿（Newton）, 傅里叶（Fourier）, 拉格朗日（Lagrange）, 拉普拉斯（Laplace）, 希尔伯特（Hilbert）,
  勒贝格（Lebesgue）, 柯尔莫哥洛夫（Kolmogorov）, 费马（Fermat）, 帕斯卡（Pascal）, 笛卡儿（Descartes）.
  In history blocks give the Chinese name followed by the Latin name in brackets.
- Book and paper titles: Chinese title in 《》 followed by the original in brackets when well known.


## Localisation (the only allowed changes)

- Money: £ → 元, p → 分, with the same numbers (`£3.45` → `3.45 元`, `45p` → `45 分`; "pounds and
  pence" → “元和分”; you may mention 角 in passing where English talks about coins).
- Times tables: “乘法表”; where the English says "times tables to 12 × 12", keep 12 × 12 (do not
  change it to the Chinese 九九乘法表, but you may mention 九九乘法口诀 in a remark).
- Remainders: English "17 ÷ 5 = 3 r 2" → `17 \div 5 = 3 \text{……} 2` (words inside `\text{}` are
  translated; the rest of the formula stays identical).
- Tally marks: translate as 画记；where the English says tally in fives, you may add that in China
  we often write 正 instead (one short clause).
- Names of school years: avoid; say 学段 or ages, as the English does.
- Classic problem types keep their Chinese names: 和差问题、和倍问题、鸡兔同笼、植树问题、年龄问题、
  盈亏问题、行程问题（相遇、追及）、工程问题、数阵图、竖式谜、定义新运算、抽屉原理、容斥原理。

- Figures: in `:::widget chart` translate the category names in `data:` (`apples=5; pears=3` →
  `苹果=5; 梨=3`, same numbers and order) and `xlabel:`/`ylabel:`; in every figure translate `caption:`
  and `title:`. All other figure keys stay identical (venn set names must match their `expr`, so keep
  them).

## Terminology (人教版 usage)

| English | 中文 |
|---|---|
| add, addend, sum / subtract, difference | 加、加数、和 / 减、差（被减数、减数） |
| multiply, product, factor (in a product) / divide, quotient, remainder | 乘、积、因数 / 除、商、余数（被除数、除数） |
| number bond / fact family | 数的分与合（凑十） / 一组相关的加减算式 |
| place value, digit, ones, tens, hundreds | 数位、数字、个位、十位、百位 |
| column addition / subtraction, carrying, exchanging | 竖式加法 / 竖式减法、进位、退位 |
| short / long multiplication, short / long division | 一位数乘法竖式 / 多位数乘法竖式、短除法 / 长除法（竖式除法） |
| array | 点阵（行与列） |
| odd / even number | 奇数 / 偶数（单数 / 双数 at stage 1） |
| numerator, denominator, unit fraction, mixed number, improper fraction | 分子、分母、分数单位、带分数、假分数 |
| equivalent fractions, simplify | 相等的分数（等值分数）、约分；common denominator 通分 |
| decimal point, tenths, hundredths, per cent | 小数点、十分位、百分位、百分之…（百分数） |
| factor, multiple, prime, composite, HCF, LCM | 因数、倍数、质数（素数）、合数、最大公因数、最小公倍数 |
| square / cube number, square root | 平方数 / 立方数、平方根（算术平方根） |
| standard form, significant figures | 科学记数法、有效数字 |
| perimeter, area, volume, capacity | 周长、面积、体积、容积 |
| cube, cuboid, cylinder, cone, sphere, prism, pyramid | 正方体、长方体、圆柱、圆锥、球、棱柱、棱锥 |
| face, edge, vertex | 面、棱、顶点 |
| acute, right, obtuse, reflex angle | 锐角、直角、钝角、优角 |
| parallel, perpendicular | 平行、垂直 |
| parallelogram, trapezium, rhombus, kite | 平行四边形、梯形、菱形、筝形 |
| line of symmetry | 对称轴 |
| translation, reflection, rotation, enlargement | 平移、轴对称（翻折）、旋转、位似（放大） |
| congruent, similar | 全等、相似 |
| Pythagoras' theorem | 勾股定理 |
| pictogram, tally chart, bar chart, line graph, pie chart | 象形统计图、画记统计表、条形统计图、折线统计图、扇形统计图 |
| mean, median, mode, range | 平均数、中位数、众数、极差 |
| expression, term, coefficient, like terms | 代数式、项、系数、同类项 |
| expand, factorise | 展开（去括号）、因式分解 |
| linear equation, simultaneous equations, inequality | 一元一次方程、方程组、不等式 |
| gradient, intercept | 斜率、截距 |
| nth term, sequence, arithmetic / geometric sequence | 第 n 项（通项）、数列、等差数列 / 等比数列 |
| ratio, proportion, direct / inverse proportion | 比、比例、正比例 / 反比例 |
| surd, rationalise the denominator | 二次根式、分母有理化 |
| quadratic, completing the square, discriminant | 一元二次方程（二次式）、配方法、判别式 |
| function, domain, range, inverse, composite | 函数、定义域、值域、反函数、复合函数 |
| logarithm, natural logarithm | 对数、自然对数 |
| sine, cosine, tangent, radian | 正弦、余弦、正切、弧度 |
| vector, magnitude | 向量、模（长度） |
| derivative, differentiate, stationary point, tangent, normal | 导数、求导、驻点、切线、法线 |
| integral, definite integral, antiderivative | 积分、定积分、原函数（不定积分） |
| displacement, velocity, acceleration, force, friction, moment | 位移、速度、加速度、力、摩擦力、力矩 |
| probability, outcome, sample space, independent, conditional | 概率、结果、样本空间、独立、条件概率 |
| binomial / normal distribution, hypothesis test, significance level | 二项分布 / 正态分布、假设检验、显著性水平 |
| pigeonhole principle, inclusion–exclusion, invariant | 抽屉原理、容斥原理、不变量 |
| congruence (mod), Chinese remainder theorem | 同余、中国剩余定理（孙子定理） |
| Rule / Why it works (block captions) | generated by the site: 法则 / 道理 |


Emphasis: write `**…**`, as `gradient.md` does — Chinese typography has no italics. Run-in labels
such as *Sketch.* become `**证明概要。**`. Part labels stay half-width: `(a)…；(b)…`.

Block captions are generated by the site (定义、定理、例、习题、证明、解答……); do not write them.

## Check

`bash tools/check.sh --lang=zh <course>` — KaTeX, figures, structure parity with English, the
Preview: `http://f.g77k.com/a/school/lesson.php?c=<course>&l=<chapter>&lang=zh`.
