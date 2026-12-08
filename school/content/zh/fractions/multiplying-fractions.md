做一个面包需要$\frac{3}{4}$杯水。马克斯想烤$3$个面包。他需要多少水？这是$3$个$\frac{3}{4}$，也就是$3 \times \frac{3}{4}$。如果他只烤半个面包，就需要$\frac{3}{4}$杯的一半：也就是$\frac{1}{2} \times \frac{3}{4}$。这一课我们学习分数乘整数和分数乘分数，并用图来看看这些法则为什么成立。

## 分数乘整数 {#sec-whole}

乘一个整数就是求几个相同加数的和，对分数和对整数都一样（[[written-methods/times-tables-to-12]]）：
$$
3 \times \frac{3}{4} = \frac{3}{4} + \frac{3}{4} + \frac{3}{4} = \frac{9}{4}.
$$

::: theorem 分数乘整数 {#thm-whole}
分数乘整数，用分子和整数相乘的积作分子，分母不变：
$$
n \times \frac{a}{b} = \frac{n \times a}{b}.
$$ {#eq-whole}
例如$3 \times \frac{3}{4} = \frac{9}{4} = 2\frac{1}{4}$。
:::

::: proof
$\frac{3}{4}$是$3$个四分之一。$3$个“$3$个四分之一”是$3 \times 3 = 9$个四分之一，就像$3$个“$3$个苹果”是$9$个苹果一样。每一块还是四分之一，所以分母不变。
:::

::: widget numberline
range: 0, 3
step: 1/4
format: mixed
jumps: +3/4; +3/4; +3/4
stepwise: true
caption: 按三次“下一跳”：跳三次，每次跳四分之三。你落在哪里？数一数四分之一：9个四分之一，也就是二又四分之一。
:::

::: example 马克斯的面包 {#ex-bread}
马克斯烤$3$个面包，每个需要$\frac{3}{4}$杯水。他需要多少水？
::: solution
$3 \times \frac{3}{4} = \frac{3 \times 3}{4} = \frac{9}{4}$。

$9 \div 4 = 2$，余数是$1$，所以$\frac{9}{4} = 2\frac{1}{4}$。他需要$2\frac{1}{4}$杯水。
:::
:::

::: warning 分母不要也乘
有些孩子写成$2 \times \frac{3}{4} = \frac{6}{8}$。可是$\frac{6}{8}$和$\frac{3}{4}$相等，所以它不可能是两个$\frac{3}{4}$！把分子**和**分母同时乘$2$，得到的是相等的分数，并没有变大（[[fractions/equivalent-fractions]]）。正确答案是$2 \times \frac{3}{4} = \frac{6}{4} = 1\frac{1}{2}$：变成两倍的只是块数，而不是一个整体里的块数。
:::

::: quiz
$4 \times \frac{2}{5}$等于多少？
- [ ] $\frac{8}{20}$
- [x] $\frac{8}{5}$
- [ ] $\frac{6}{5}$
::: solution
$4$个“$2$个五分之一”是$8$个五分之一：$\frac{8}{5} = 1\frac{3}{5}$。答案$\frac{8}{20}$就是上面“注意”里说的错误：它等于$\frac{2}{5}$。
:::
:::

## 求“几分之几”就是乘 {#sec-of}

$\frac{3}{4}$杯的一半是多少？对于分数，求一个数的几分之几，就用**乘法**。

::: definition 乘一个分数 {#def-of}
一个数乘一个分数，就是求这个数的几分之几：
$$
\frac{1}{2} \times \frac{3}{4} \text{ 表示求 } \frac{1}{2} \text{ 个 } \frac{3}{4}, \qquad \frac{2}{3} \times 6 \text{ 表示求 } \frac{2}{3} \text{ 个 } 6.
$$
也就是求四分之三的二分之一、六的三分之二。这和整数是一致的：$3 \times 5$是“$3$个$5$”，$\frac{1}{2} \times 5$是“半个$5$”，也就是$5$的一半。
:::

所以$\frac{2}{3} \times 6 = 4$，因为$6$的$\frac{1}{3}$是$2$，$6$的$\frac{2}{3}$是$4$。求一个量的几分之几，是[[fractions/fractions-of-quantities]]要讲的内容。

::: example 三分之一的一半 {#ex-half-third}
计算$\frac{1}{2} \times \frac{1}{3}$。
::: solution
这是求三分之一的一半。拿一根平均分成三份的长条，把每个三分之一都平均分成两半。现在长条有$3 \times 2 = 6$个同样大的小块，三分之一的一半就是其中的一块。

所以$\frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$。
:::
:::

## 分数乘分数 {#sec-fraction}

::: theorem 分数乘分数 {#thm-fractions}
分数乘分数，用分子相乘的积作分子，分母相乘的积作分母：
$$
\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d}.
$$ {#eq-fractions}
例如$\frac{2}{3} \times \frac{3}{4} = \frac{6}{12} = \frac{1}{2}$。
:::

::: proof
画一个正方形表示一个整体。横着把它平均分成$4$行，涂色$3$行：这是$\frac{3}{4}$。再竖着把它平均分成$3$列，在涂色部分里取$3$列中的$2$列：这是$\frac{3}{4}$的$\frac{2}{3}$。

现在正方形被分成了$3 \times 4 = 12$个同样大的小长方形，所以每个是$\frac{1}{12}$。我们取的部分是$2$列、每列$3$行：$2 \times 3 = 6$个小长方形。所以$\frac{2}{3} \times \frac{3}{4} = \frac{6}{12}$。一般地，分母相乘得到整体里小块的个数，分子相乘得到我们取的块数。
:::

::: widget array
rows: 4
cols: 3
split: 3
caption: 把这12个点看成一个整体：每个点是十二分之一。分隔线分出了4行中的3行，也就是四分之三。这几行的3列中的2列，就是四分之三的三分之二：数一数，2 × 3 = 6个点，所以是6个十二分之一。移动分隔线，表示2/3 × 2/4。
:::

::: example 四分之三的五分之二 {#ex-two-fifths}
计算$\frac{2}{5} \times \frac{3}{4}$。
::: solution
分子相乘，分母相乘：
$$
\frac{2}{5} \times \frac{3}{4} = \frac{2 \times 3}{5 \times 4} = \frac{6}{20}.
$$

分子和分母同时除以$2$来约分：$\frac{6}{20} = \frac{3}{10}$。
:::
:::

::: example 先约分 {#ex-cancel}
计算$\frac{4}{9} \times \frac{3}{8}$。
::: solution
直接相乘得到$\frac{12}{72}$，还需要约分。先约分更快。上面的$4$和下面的$8$都能被$4$整除；上面的$3$和下面的$9$都能被$3$整除：
$$
\frac{4}{9} \times \frac{3}{8} = \frac{1}{3} \times \frac{1}{2} = \frac{1}{6}.
$$

检查：$\frac{12}{72}$的分子和分母同时除以$12$，也是$\frac{1}{6}$。✓
:::
:::

::: example 带分数 {#ex-mixed}
一条小路长$1\frac{1}{2}$千米。本已经走了全程的$\frac{2}{3}$。他走了多远？
::: solution
我们要算$\frac{2}{3} \times 1\frac{1}{2}$。先把带分数化成假分数（[[fractions/mixed-numbers]]）：$1\frac{1}{2} = \frac{3}{2}$。
$$
\frac{2}{3} \times \frac{3}{2} = \frac{6}{6} = 1.
$$

本走了$1$千米。（检查：$1\frac{1}{2}$千米的三分之一是$\frac{1}{2}$千米，三分之二是$1$千米。✓）
:::
:::

::: warning 带分数：先化成假分数
不要把整数部分和分数部分分别相乘：$1\frac{1}{2} \times 1\frac{1}{2}$**不**等于$1\frac{1}{4}$。先化成假分数：$\frac{3}{2} \times \frac{3}{2} = \frac{9}{4} = 2\frac{1}{4}$。（画一个边长$1\frac{1}{2}$的正方形：里面有一个$1 \times 1$的正方形、两条宽$\frac{1}{2}$的长条，还有角上一个$\frac{1}{4}$的小正方形。）
:::

::: quiz
$\frac{3}{5} \times \frac{2}{3}$等于多少？
- [x] $\frac{2}{5}$
- [ ] $\frac{5}{8}$
- [ ] $\frac{9}{10}$
::: solution
$\frac{3 \times 2}{5 \times 3} = \frac{6}{15} = \frac{2}{5}$（分子和分母同时除以$3$）。
:::
:::

::: intuition 乘了反而变小
整数乘比$1$大的整数，积会变大。分数就不一样了。乘一个小于$1$的分数，只取了这个数的一部分，所以积**变小**：$\frac{1}{2} \times 8 = 4$，$\frac{2}{3} \times \frac{3}{4} = \frac{1}{2}$，比$\frac{3}{4}$小。乘一个比$1$大的数，比如$1\frac{1}{2}$，积就变大。
:::

::: history 商人的分数
$1202$年，比萨的莱昂纳多，也就是斐波那契（Fibonacci），写了《计算之书》（*Liber Abaci*）。这本书教欧洲的商人用$0$到$9$这几个数字计算，书里的分数像我们一样，在分子和分母之间画一条横线。书里满是关于买卖货物、兑换钱币和分配利润的分数题。
:::

::: note 给家长和老师
学过加法以后，孩子常常觉得乘法法则出奇地简单，然后就把它也用到加法上（$\frac{1}{2} + \frac{1}{3} = \frac{2}{6}$）。要一直用图：整数乘分数，用数轴上一次次的跳跃；分数乘分数，用横竖两个方向分开的长方形。把一张正方形纸横着折成三份，竖着折成四份，就能看到十二分之一出现了。鼓励先约分再相乘，并且总是问：结果应该比原来的数大还是小？
:::

## 接下来学什么 {#sec-leads}

分数除法在[[fractions/dividing-fractions]]里，它会变成乘法。求一笔钱或一段长度的几分之几，就是乘一个分数（[[fractions/fractions-of-quantities]]）。求两件事都发生的概率，也要用分数乘法（[[statistical-inference/conditional-probability]]）。

::: summary
- **分数$\times$整数：**只把分子和整数相乘：$3 \times \frac{3}{4} = \frac{9}{4}$。
- 对于分数，求一个数的**几分之几**就用**乘法**：$\frac{3}{4}$的$\frac{1}{2}$就是$\frac{1}{2} \times \frac{3}{4}$。
- **分数$\times$分数：**分子乘分子，分母乘分母：$\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d}$。
- 横竖两个方向分开的长方形，能说明这个法则为什么成立。
- 约分可以在相乘之前，也可以在相乘之后。
- 带分数相乘之前，先化成假分数。
- 乘一个小于$1$的分数，积比原来的数小。
:::

## 练习 {#sec-exercises}

::: exercise {#exr-four-ninths level=1 check="8/9"}
计算$4 \times \frac{2}{9}$。
::: solution
$\frac{4 \times 2}{9} = \frac{8}{9}$。
:::
:::

::: exercise {#exr-five-thirds level=1 check="5/3"}
计算$5 \times \frac{1}{3}$，结果写成带分数。
::: solution
$\frac{5}{3}$，而$5 \div 3 = 1$，余数是$2$，所以答案是$1\frac{2}{3}$。
:::
:::

::: exercise {#exr-half-quarter level=1 check="1/8"}
计算$\frac{1}{2} \times \frac{1}{4}$。
::: solution
$\frac{1 \times 1}{2 \times 4} = \frac{1}{8}$。四分之一的一半是八分之一。
:::
:::

::: exercise {#exr-two-fifths level=2 check="3/10"}
计算$\frac{2}{5} \times \frac{3}{4}$，结果写成最简分数。
::: solution
$\frac{2 \times 3}{5 \times 4} = \frac{6}{20} = \frac{3}{10}$。
:::
:::

::: exercise {#exr-eight level=2 check="6"}
计算$\frac{3}{4} \times 8$。
::: solution
$\frac{3 \times 8}{4} = \frac{24}{4} = 6$。（$8$的四分之一是$2$，所以四分之三是$6$。）
:::
:::

::: exercise {#exr-one-half-squared level=2 check="9/4"}
计算$1\frac{1}{2} \times 1\frac{1}{2}$。
::: solution
$\frac{3}{2} \times \frac{3}{2} = \frac{9}{4} = 2\frac{1}{4}$。
:::
:::

::: exercise {#exr-garden level=2 check="1/3"}
一个花园的三分之二是菜地。菜地的一半种了胡萝卜。种胡萝卜的地占整个花园的几分之几？
::: solution
三分之二的一半：$\frac{1}{2} \times \frac{2}{3} = \frac{2}{6} = \frac{1}{3}$，占花园的三分之一。
:::
:::

::: exercise {#exr-rectangle level=3 check="1/2"}
一张长方形卡片长$\frac{3}{4}$米，宽$\frac{2}{3}$米。它的面积是多少平方米？
::: hint
长方形的面积是长$\times$宽。把它想象在一个$1$米乘$1$米的正方形里。
:::
::: solution
面积$= \frac{3}{4} \times \frac{2}{3} = \frac{6}{12} = \frac{1}{2}$平方米。把$1$米的正方形分成$4$行$3$列（$12$个小长方形），卡片盖住了其中$3 \times 2 = 6$个：正方形的一半。
:::
:::

::: exercise {#exr-chain level=3 check="1/10"}
计算
$$
\frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} \times \frac{4}{5} \times \frac{5}{6} \times \frac{6}{7} \times \frac{7}{8} \times \frac{8}{9} \times \frac{9}{10}.
$$
::: hint
不要全部乘出来。上面的哪些数和下面的数一样？
:::
::: solution
上面从$2$到$9$的每个数，都在它前一个分数的下面出现过，所以它们都约掉了。只剩下第一个分数上面的$1$和最后一个分数下面的$10$。答案是$\frac{1}{10}$。

检查开头：$\frac{1}{2} \times \frac{2}{3} = \frac{2}{6} = \frac{1}{3}$，然后$\frac{1}{3} \times \frac{3}{4} = \frac{1}{4}$，依此类推：乘到分母是$n$的那个分数时，结果是$\frac{1}{n}$。
:::
:::
