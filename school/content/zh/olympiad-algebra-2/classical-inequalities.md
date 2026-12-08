一张边长$12$ cm的正方形硬纸板，从四个角各剪去一个边长为$x$的相同正方形，再把四边折起，做成一个无盖盒子。它的容积是$V = x(12 - 2x)^2$。$x$取多少时盒子最大？用微积分的话要求导。但有一个只需三行、完全不用微积分的论证，而且它说明了答案**为什么**是这样：三个数$4x$、$12 - 2x$、$12 - 2x$的和是定值$24$，而和为定值的数相等时积最大。

这就是三个数的均值不等式。本章对任意多个数证明它，并补充每个竞赛学生都要用的另两个经典不等式：柯西不等式和排序不等式。每个不等式都有清楚的表述、简短的证明，以及等号何时成立的准确描述——而知道取等条件，常常正是判断该用哪个不等式的依据。

## 任意多个数的均值不等式

::: definition n个数的平均数 {#def-means}
对正数$x_1, \dots, x_n$：

- **算术平均数**是$A = \dfrac{x_1 + \dots + x_n}{n}$；
- **几何平均数**是$G = \sqrt[n]{x_1 x_2 \cdots x_n}$；
- **调和平均数**是$H = \dfrac{n}{\frac{1}{x_1} + \dots + \frac{1}{x_n}}$；
- **平方平均数**（均方根）是$Q = \sqrt{\dfrac{x_1^2 + \dots + x_n^2}{n}}$。
:::

在[[olympiad-algebra-1/first-inequalities]]中我们证明了$\frac{a + b}{2} \ge \sqrt{ab}$。它的一般形式是竞赛数学中用得最多的不等式。

::: theorem 均值不等式（算术—几何平均不等式） {#thm-amgm}
对非负数$x_1, \dots, x_n$，

$$
\frac{x_1 + x_2 + \dots + x_n}{n} \ge \sqrt[n]{x_1 x_2 \cdots x_n},
$$ {#eq-amgm}

当且仅当$x_1 = x_2 = \dots = x_n$时等号成立。
:::

::: proof
若某个$x_i = 0$，右边为$0$，不等式显然成立（只有全为$0$时取等号），所以设所有$x_i > 0$。对$n$用数学归纳法；$n = 1$时是等式。假设命题对$n - 1$个数成立，取$n$个算术平均数为$A$的非负数，于是$x_1 + \dots + x_n = nA$。若它们都等于$A$，则[[#eq-amgm]]两边都等于$A$。否则必有某个数小于$A$，某个数大于$A$；重新编号，使$x_1 < A < x_n$。

把这一对数$x_1, x_n$换成一个数$y = x_1 + x_n - A$，因为$x_n > A$，它是正数。$n - 1$个数$x_2, \dots, x_{n-1}, y$的和是$nA - A = (n - 1)A$，所以它们的平均数也是$A$，由归纳假设

$$
x_2 \cdots x_{n-1} \, y \le A^{n-1}.
$$

现在比较$x_1 x_n$与$Ay$：

$$
Ay - x_1 x_n = A x_1 + A x_n - A^2 - x_1 x_n = (x_n - A)(A - x_1) > 0.
$$

所以$x_1 x_2 \cdots x_n < x_2 \cdots x_{n-1} \cdot A y \le A \cdot A^{n-1} = A^n$，这就是严格不等号成立的[[#eq-amgm]]。因此等号恰好在所有数相等时成立。
:::

这个证明本身包含一个有用的想法：在保持和不变的前提下，把两个不相等的数向它们的平均数移动，积会增大。相等的数是“最均衡”的选择，而均值不等式说的就是：均衡使积最大。

::: corollary 平均数链 {#cor-means}
对正数$x_1, \dots, x_n$：$\;Q \ge A \ge G \ge H$，每一步都恰好在所有数相等时取等号。
:::

::: proof
$A \ge G$就是[[#thm-amgm]]。把它用于$\frac{1}{x_1}, \dots, \frac{1}{x_n}$，得$\frac1n\sum \frac1{x_i} \ge \frac1G$，取倒数得$G \ge H$。对于$Q \ge A$：$\sum (x_i - A)^2 \ge 0$展开为$\sum x_i^2 - 2A \sum x_i + nA^2 = \sum x_i^2 - nA^2 \ge 0$，所以$\frac1n \sum x_i^2 \ge A^2$，即$Q \ge A$。每一步只有当所有$x_i$相等时才取等号。
:::

::: example 最大的盒子 {#ex-box}
求本章开头所述无盖盒子的最大容积，$V = x(12 - 2x)^2$，$0 < x < 6$。
::: solution
**思路：**我们需要三个**和为定值**的因数。因数$x$、$12 - 2x$、$12 - 2x$的和是$24 - 3x$，不是定值；但$4x$、$12 - 2x$、$12 - 2x$的和是$24$。

由三个数的均值不等式（当$0 < x < 6$时它们都是正数）：

$$
4V = 4x(12 - 2x)(12 - 2x) \le \left(\frac{4x + (12 - 2x) + (12 - 2x)}{3}\right)^3 = 8^3 = 512.
$$

所以$V \le 128$。等号成立需要$4x = 12 - 2x$，即$x = 2$，此时$V = 2 \cdot 8^2 = 128$ cm³。最大的盒子容积为$128$ cm³。
:::
:::

::: widget plot
f: x(12 - 2x)^2; 128
x: 0, 6
y: 0, 150
points: 2,128
labels: V = x(12-2x)^2; V = 128
caption: [[#ex-box]]中盒子的容积随剪去的边长$x$（$0$到$6$之间）的变化。图象只在$x = 2$处碰到直线$V = 128$，此时三个因数$4x$、$12 - 2x$、$12 - 2x$都等于$8$——这正是均值不等式的取等情形。
:::

::: remark 加权均值不等式
像[[#ex-box]]和下一个例子那样把一项拆成相等的几部分，实际上是**加权**均值不等式：对非负数$x$、$y$和满足$p + q = 1$的正权$p$、$q$，$\;px + qy \ge x^p y^q$。权为有理数时，把每个数重复适当的次数，就能由[[#thm-amgm]]推出它——对$p = \frac13$，$q = \frac23$，用三个数$x, y, y$。当问题中有不相等的“自然”权时，就想到拆项。
:::

::: example 拆项 {#ex-split}
求$x^2 + \dfrac{16}{x}$（$x > 0$）的最小值。
::: solution
**思路：**要给一个和找下界，我们需要**积为定值**的项。$x^2 \cdot \frac{16}{x} = 16x$不是常数，但把$\frac{16}{x}$拆成相等的两半，$x$就消掉了：$x^2 \cdot \frac8x \cdot \frac8x = 64$。

$$
x^2 + \frac{16}{x} = x^2 + \frac8x + \frac8x \ge 3\sqrt[3]{x^2 \cdot \frac8x \cdot \frac8x} = 3\sqrt[3]{64} = 12.
$$

等号成立需要$x^2 = \frac8x$，所以$x^3 = 8$，$x = 2$：确实$4 + 8 = 12$。最小值是$12$。
:::
:::

::: example 积的条件 {#ex-abc-one}
正数$a$、$b$、$c$满足$abc = 1$。证明$(1 + a)(1 + b)(1 + c) \ge 8$。
::: solution
**思路：**对每个括号用均值不等式得到平方根，它们的积用上$abc = 1$。

$1 + a \ge 2\sqrt a$，$1 + b \ge 2\sqrt b$，$1 + c \ge 2\sqrt c$。各边都是正数，所以可以相乘：

$$
(1 + a)(1 + b)(1 + c) \ge 8\sqrt{abc} = 8.
$$

等号成立需要$a = b = c = 1$，这确实满足$abc = 1$。
:::
:::

::: warning 各项必须能够相等
均值不等式给出一个界；只有在题目条件下所有项能同时相等时，它给出的才是**最小值**。把$x^2 + \frac{16}{x}$写成$x^2 + \frac{1}{x} + \frac{15}{x}$，再对三项用均值不等式，得到$\ge 3\sqrt[3]{15}$，这个界正确但没用：$x^2$、$\frac1x$和$\frac{15}{x}$永远不可能相等。拆项时要使取等情形真的能够出现。
:::

::: quiz
正数$a$、$b$、$c$满足$a + b + c = 12$。$abc$的最大可能值是多少？
- [ ] $48$
- [x] $64$
- [ ] $72$
- [ ] 没有最大值
::: solution
由均值不等式，$\sqrt[3]{abc} \le \frac{12}{3} = 4$，所以$abc \le 64$，当$a = b = c = 4$时取等号。最大值是$64$。
:::
:::

## 柯西不等式

::: theorem 柯西不等式 {#thm-cs}
对实数$a_1, \dots, a_n$和$b_1, \dots, b_n$，

$$
(a_1 b_1 + a_2 b_2 + \dots + a_n b_n)^2 \le (a_1^2 + a_2^2 + \dots + a_n^2)(b_1^2 + b_2^2 + \dots + b_n^2),
$$ {#eq-cs}

当且仅当两组数成比例时等号成立：存在数$t$，使每个$i$都有$a_i = t b_i$，或者所有$b_i = 0$。
:::

::: proof
若所有$b_i = 0$，两边都是$0$。否则，对每个实数$t$，

$$
f(t) = \sum_i (a_i - t b_i)^2 = \left(\sum b_i^2\right) t^2 - 2\left(\sum a_i b_i\right) t + \sum a_i^2 \ge 0.
$$

这是关于$t$的二次式，首项系数为正且永不为负，所以至多有一个实根，判别式$\le 0$：

$$
4\left(\sum a_i b_i\right)^2 - 4\left(\sum a_i^2\right)\left(\sum b_i^2\right) \le 0,
$$

这就是[[#eq-cs]]。等号成立意味着判别式为$0$，所以$f$有一个根$t$；于是$\sum (a_i - t b_i)^2 = 0$，从而每个$a_i = t b_i$。反过来，成比例的两组数显然使等号成立。
:::

::: intuition 向量
当$n = 2$或$3$时，$\sum a_i b_i$是数量积$\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta$，而这个不等式说的是$\cos^2\theta \le 1$。当两个向量共线时等号成立。柯西不等式就是这个事实对任意多个分量的向量的推广。
:::

::: widget plot
f: (p x + q)^2 + (r x + s)^2
sliders: p=1:-3:3:0.5; q=2:-3:3:0.5; r=1:-3:3:0.5; s=-1:-3:3:0.5
x: -5, 5
y: -2, 20
labels: (px + q)^2 + (rx + s)^2
caption: 证明中$n = 2$时的二次函数，用$x$代替了$t$：它是平方和，所以永远不会低于横轴，判别式$\le 0$——这就是柯西不等式。让$(p, r)$与$(q, s)$成比例，例如$p = 1$，$q = 2$，$r = 1.5$，$s = 3$：图象碰到横轴，这就是取等情形。
:::

柯西不等式在“线性条件下求平方和的最小值”一类问题中大显身手，取等条件准确地告诉你最小值在哪里取得。

::: example 线性条件下的最小值 {#ex-cs-min}
实数$x$、$y$、$z$满足$x + 2y + 2z = 9$。求$x^2 + y^2 + z^2$的最小值。
::: solution
**思路：**把[[#thm-cs]]用于数组$(1, 2, 2)$和$(x, y, z)$，使左边正好是已知的和。

$$
81 = (1 \cdot x + 2 \cdot y + 2 \cdot z)^2 \le (1 + 4 + 4)(x^2 + y^2 + z^2) = 9(x^2 + y^2 + z^2).
$$

所以$x^2 + y^2 + z^2 \ge 9$。等号成立需要$(x, y, z) = t(1, 2, 2)$；于是$x + 2y + 2z = 9t = 9$，得$t = 1$，而$(1, 2, 2)$给出$1 + 4 + 4 = 9$。最小值是$9$。（几何上：原点到平面$x + 2y + 2z = 9$的距离是$3$。）
:::
:::

对于分式的和，柯西不等式有一种更便于使用的形式。

::: corollary 柯西不等式的权方和形式（Engel 形式） {#cor-engel}
对实数$a_1, \dots, a_n$和**正数**$b_1, \dots, b_n$，

$$
\frac{a_1^2}{b_1} + \frac{a_2^2}{b_2} + \dots + \frac{a_n^2}{b_n} \ge \frac{(a_1 + a_2 + \dots + a_n)^2}{b_1 + b_2 + \dots + b_n},
$$ {#eq-engel}

当$\frac{a_1}{b_1} = \frac{a_2}{b_2} = \dots = \frac{a_n}{b_n}$时等号成立。
:::

::: proof
把[[#thm-cs]]用于数组$\frac{a_i}{\sqrt{b_i}}$和$\sqrt{b_i}$：

$$
\left(\sum a_i\right)^2 = \left(\sum \frac{a_i}{\sqrt{b_i}} \cdot \sqrt{b_i}\right)^2 \le \left(\sum \frac{a_i^2}{b_i}\right)\left(\sum b_i\right),
$$

再除以$\sum b_i > 0$。当对所有$i$都有$\frac{a_i}{\sqrt{b_i}} = t\sqrt{b_i}$，即$\frac{a_i}{b_i} = t$时，等号成立。
:::

::: example 三个分式的经典不等式 {#ex-nesbitt}
证明：对正数$a$、$b$、$c$，

$$
\frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \ge \frac32.
$$
::: solution
**思路：**分子分母分别乘以$a$、$b$、$c$，使分子成为平方，再用[[#cor-engel]]。

$$
\sum \frac{a}{b + c} = \sum \frac{a^2}{a(b + c)} \ge \frac{(a + b + c)^2}{a(b + c) + b(c + a) + c(a + b)} = \frac{(a + b + c)^2}{2(ab + bc + ca)}.
$$

只需再证$(a + b + c)^2 \ge 3(ab + bc + ca)$。展开后就是$a^2 + b^2 + c^2 \ge ab + bc + ca$，即$\frac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] \ge 0$。所以这个和至少是$\frac{3(ab + bc + ca)}{2(ab + bc + ca)} = \frac32$，当$a = b = c$时取等号。

这个不等式称为内斯比特不等式（Nesbitt's inequality）；它有几十种证法，这是最短的证法之一。分子分母同乘一个精心选择的量，在分子上造出平方，这个技巧本身就值得记住。
:::
:::

::: quiz
对满足$x + y = 1$的正数$x$、$y$，权方和形式给出的$\dfrac{1}{x} + \dfrac{4}{y}$的最小值是多少？
- [ ] $5$
- [ ] $8$
- [x] $9$
- [ ] $4$
::: solution
$\frac{1^2}{x} + \frac{2^2}{y} \ge \frac{(1 + 2)^2}{x + y} = 9$，当$\frac1x = \frac2y$即$y = 2x$时取等号：$x = \frac13$，$y = \frac23$，得$3 + 6 = 9$。
:::
:::

::: application 相关系数
在统计中，成对数据$(x_i, y_i)$的相关系数是$r = \dfrac{\sum u_i v_i}{\sqrt{\sum u_i^2}\sqrt{\sum v_i^2}}$，其中$u_i = x_i - \bar x$，$v_i = y_i - \bar y$是与平均数的偏差。柯西不等式说的恰好是$-1 \le r \le 1$，而它的取等条件说明只有当偏差成比例——即各点在一条直线上——时才有$r = \pm 1$。见[[statistical-inference/correlation-and-regression]]。
:::

## 排序不等式

三个朋友分别买$2$本、$5$本和$9$本笔记本，商店有三种价格：3 元、4 元和 7 元，每个朋友对应一种。要使商店的收入尽可能多，最高的价格应配最大的数量：$2 \cdot 3 + 5 \cdot 4 + 9 \cdot 7 = 89$元。反过来配对则收入最少：$2 \cdot 7 + 5 \cdot 4 + 9 \cdot 3 = 61$元。这是一个定理，它的证明包含一个值得记住的想法：如果两对是“交叉”的，把它们理顺只会更好。

::: theorem 排序不等式 {#thm-rearrangement}
设$a_1 \le a_2 \le \dots \le a_n$和$b_1 \le b_2 \le \dots \le b_n$是实数，$c_1, \dots, c_n$是$b_1, \dots, b_n$的某种排列。则

$$
a_1 b_n + a_2 b_{n-1} + \dots + a_n b_1 \;\le\; a_1 c_1 + a_2 c_2 + \dots + a_n c_n \;\le\; a_1 b_1 + a_2 b_2 + \dots + a_n b_n.
$$

两组数同序排列时和最大，反序排列时和最小（顺序和$\ge$乱序和$\ge$反序和）。
:::

::: proof
考虑一个不是同序的配对：此时存在$i < j$使$c_i > c_j$。交换$c_i$与$c_j$。和的变化量为

$$
(a_i c_j + a_j c_i) - (a_i c_i + a_j c_j) = (a_j - a_i)(c_i - c_j) \ge 0,
$$

因为$a_j \ge a_i$且$c_i > c_j$。所以这样的交换永远不会使和减小。每次这样的交换都使满足$i < j$且$c_i > c_j$的对数减少，所以经过有限次交换后，排列变为$b_1, \dots, b_n$，而和没有减小：这就证明了右边的不等式。把它用于$a_i$和$-c_i$（这使$b$的顺序反过来），就得到左边的不等式。
:::

当同样的数以不同顺序出现在两组数中时，排序不等式最能发挥作用。

::: example 立方与混合积 {#ex-cubes}
证明：对正数$a$、$b$、$c$，$a^3 + b^3 + c^3 \ge a^2 b + b^2 c + c^2 a$。
::: solution
**思路：**把两边都看成数组$(a^2, b^2, c^2)$与$(a, b, c)$的乘积之和。

对正数而言，$a \le b$恰好当$a^2 \le b^2$，所以数组$(a^2, b^2, c^2)$与$(a, b, c)$同序。由[[#thm-rearrangement]]，“同序”和$a^2 \cdot a + b^2 \cdot b + c^2 \cdot c$是所有配对中最大的；特别地，它不小于配对$a^2 \cdot b + b^2 \cdot c + c^2 \cdot a$，其中$(b, c, a)$是$(a, b, c)$的一个重新排列。这就是所证的不等式；当$a = b = c$时取等号。
:::
:::

::: example 切比雪夫不等式 {#ex-chebyshev}
证明：若$a_1 \le \dots \le a_n$且$b_1 \le \dots \le b_n$，则$\dfrac{a_1 b_1 + \dots + a_n b_n}{n} \ge \dfrac{a_1 + \dots + a_n}{n} \cdot \dfrac{b_1 + \dots + b_n}{n}$。
::: solution
**思路：**两个和的积包含全部$n^2$个乘积$a_i b_j$；把它们分成$n$个重新排列的和。

对每个位移$k = 0, 1, \dots, n - 1$，和$S_k = \sum_i a_i b_{i + k}$（下标循环计算，即$b_{n+1} = b_1$）把$a$与$b$的一个重新排列配对。由[[#thm-rearrangement]]，$S_k \le S_0 = \sum a_i b_i$。每个乘积$a_i b_j$恰好出现在一个$S_k$中，所以

$$
\left(\sum a_i\right)\left(\sum b_j\right) = S_0 + S_1 + \dots + S_{n-1} \le n S_0.
$$

两边除以$n^2$即得所证不等式。
:::
:::

::: warning 排序不等式需要知道两组数的顺序
使用排序不等式之前，先确认你知道两组数各自的顺序。“$a^2 b + b^2 c + c^2 a \ge ab^2 + bc^2 + ca^2$”看起来像排序不等式的结论，但它一般不成立：取$a = 1$，$b = 2$，$c = 3$，左边是$2 + 12 + 9 = 23$，右边是$4 + 18 + 3 = 25$。两种配对都不是“同序”的，所以定理不能说明哪个更大。
:::

::: remark 该试哪个不等式？
一些迹象分别指向各个工具，但都不是定律。

- **均值不等式**：题目中有积（或像$abc = 1$这样的条件）和和，并且预期的取等情形是所有变量相等。寻找和为定值或积为定值。
- **柯西不等式**：有平方和一个线性条件，或者有一个分式的和，其分子是或者可以化为平方（权方和形式）。
- **排序不等式**：同样的变量以不同顺序出现在两边，或者问题涉及两组数的配对。

如果第一次尝试得到的界正确但太弱，就检查所用不等式的取等情形：如果它与题目的取等情形不吻合，就需要换一种拆法或换一个工具。
:::

::: history
柯西（Augustin-Louis Cauchy）在1821年的《分析教程》（*Cours d'analyse*）中证明了$n$个数的均值不等式，用的是“先进后退”的归纳法：先对$2, 4, 8, \dots$个数证明，再向下推到每个$n$。同一本书中还有关于和式的、现在称为柯西不等式（柯西—施瓦茨不等式）的结论；后来布尼亚科夫斯基（Viktor Bunyakovsky，1859年）和施瓦茨（Hermann Schwarz）得到了积分形式，所以俄罗斯的书常称之为柯西—布尼亚科夫斯基不等式。排序不等式在哈代（G. H. Hardy）、李特尔伍德（J. E. Littlewood）和波利亚（G. Pólya）的著作《不等式》（*Inequalities*，1934年）中获得了它的地位，这本书把经典不等式汇集成一套理论。
:::

## 后续内容

本章的三个不等式是原材料；[[olympiad-algebra-2/inequality-techniques]]说明怎样把一个不等式加以整理，使其中一个能够用上——配方成平方和、换元、齐次化——并补充琴生不等式，均值不等式和平均数链都是它的特例。把不等式与多项式、对称和结合起来的综合问题见[[olympiad-algebra-2/algebra-problem-solving]]。在大学数学中，柯西不等式成为任意维数中关于内积的命题——第一步见[[similarity-circles-vectors/vectors-in-3d]]中的向量。

::: summary
- **均值不等式**：对非负数，算术平均数不小于几何平均数，只有所有数相等时取等号（[[#thm-amgm]]）。更一般地，$Q \ge A \ge G \ge H$（[[#cor-means]]）。
- 要给积找上界，就找和为定值的因数；要给和找下界，就找积为定值的项。拆项或调整系数，使取等情形能够出现。
- **柯西不等式**：$\left(\sum a_i b_i\right)^2 \le \sum a_i^2 \sum b_i^2$，两组数成比例时取等号（[[#thm-cs]]）。
- **权方和形式**：对正数$b_i$，$\sum \frac{a_i^2}{b_i} \ge \frac{(\sum a_i)^2}{\sum b_i}$（[[#cor-engel]]）——处理分式之和的工具。
- **排序不等式**：两组数同序时乘积之和最大，反序时最小（[[#thm-rearrangement]]）。
- 一定要找出取等情形：它告诉你一个界是否最佳，也常常告诉你该用哪个不等式。
:::

## 习题

::: exercise 三项 {level=1 check="3"}
求$x + \dfrac{4}{x^2}$（$x > 0$）的最小值。
::: hint
把$x$拆成相等的两部分，使三项之积为常数。
:::
::: solution
**思路：**$\frac x2 \cdot \frac x2 \cdot \frac{4}{x^2} = 1$是常数。由均值不等式，

$$
x + \frac{4}{x^2} = \frac x2 + \frac x2 + \frac{4}{x^2} \ge 3\sqrt[3]{1} = 3,
$$

当$\frac x2 = \frac{4}{x^2}$，即$x^3 = 8$，$x = 2$时取等号：$2 + 1 = 3$。最小值是$3$。
:::
:::

::: exercise 和为定值 {level=1 check="8"}
正数$a$、$b$、$c$满足$a + b + c = 6$。求$abc$的最大值。
::: solution
由均值不等式，$\sqrt[3]{abc} \le \frac63 = 2$，所以$abc \le 8$，当$a = b = c = 2$时取等号。最大值是$8$。
:::
:::

::: exercise 平面上最近的点 {level=2 check="4"}
实数$x$、$y$、$z$满足$2x - y + 2z = 6$。求$x^2 + y^2 + z^2$的最小值。
::: solution
**思路：**对系数组$(2, -1, 2)$用柯西不等式。

$$
36 = (2x - y + 2z)^2 \le (4 + 1 + 4)(x^2 + y^2 + z^2),
$$

所以$x^2 + y^2 + z^2 \ge 4$。等号成立需要$(x, y, z) = t(2, -1, 2)$且$9t = 6$，所以$t = \frac23$，$(x, y, z) = \left(\frac43, -\frac23, \frac43\right)$，得$\frac{16 + 4 + 16}{9} = 4$。最小值是$4$。
:::
:::

::: exercise 和乘以倒数和 {level=2}
证明：对正数$a$、$b$、$c$，$(a + b + c)\left(\dfrac1a + \dfrac1b + \dfrac1c\right) \ge 9$。
::: solution
**思路：**这就是[[#cor-means]]中的$A \ge H$，或者一行柯西不等式。

把[[#thm-cs]]用于数组$\sqrt a, \sqrt b, \sqrt c$和$\frac{1}{\sqrt a}, \frac{1}{\sqrt b}, \frac{1}{\sqrt c}$：

$$
(1 + 1 + 1)^2 \le (a + b + c)\left(\frac1a + \frac1b + \frac1c\right).
$$

所以这个积至少是$9$，当两组数成比例，即$a = b = c$时取等号。
:::
:::

::: exercise 加权的倒数 {level=2 check="36"}
正数$a$、$b$、$c$满足$a + b + c = 1$。求$\dfrac1a + \dfrac4b + \dfrac9c$的最小值。
::: solution
**思路：**分子是平方数$1^2, 2^2, 3^2$，所以用权方和形式。

$$
\frac{1^2}{a} + \frac{2^2}{b} + \frac{3^2}{c} \ge \frac{(1 + 2 + 3)^2}{a + b + c} = 36.
$$

等号成立需要$\frac1a = \frac2b = \frac3c$，所以$a : b : c = 1 : 2 : 3$，即$a = \frac16$，$b = \frac13$，$c = \frac12$，得$6 + 12 + 18 = 36$。最小值是$36$。
:::
:::

::: exercise 不相等的部分 {level=2 check="4"}
正数$x$和$y$满足$x + y = 3$。求$x^2 y$的最大值。
::: hint
写成$x^2 y = 4 \cdot \frac x2 \cdot \frac x2 \cdot y$。
:::
::: solution
**思路：**把$x$拆成两半，使三个因数$\frac x2, \frac x2, y$的和为定值$x + y = 3$。

$$
\frac x2 \cdot \frac x2 \cdot y \le \left(\frac{\frac x2 + \frac x2 + y}{3}\right)^3 = 1,
$$

所以$x^2 y \le 4$，当$\frac x2 = y$，即$x = 2$，$y = 1$时取等号：$4 \cdot 1 = 4$。最大值是$4$。
:::
:::

::: exercise 平方除以相邻的数 {level=3}
证明：对正数$a$、$b$、$c$，$\dfrac{a^2}{b} + \dfrac{b^2}{c} + \dfrac{c^2}{a} \ge a + b + c$。
::: hint
用权方和形式，分母为$b$、$c$、$a$。
:::
::: solution
**思路：**左边是平方除以正数——恰好是[[#cor-engel]]的形状。

$$
\frac{a^2}{b} + \frac{b^2}{c} + \frac{c^2}{a} \ge \frac{(a + b + c)^2}{b + c + a} = a + b + c.
$$

等号成立需要$\frac ab = \frac bc = \frac ca$；若这个公比是$k$，三式相乘得$k^3 = 1$，所以$k = 1$，$a = b = c$。
:::
:::

::: exercise 平方平均数 {level=3}
证明：对实数$a$、$b$、$c$，$\;3(a^2 + b^2 + c^2) \ge (a + b + c)^2$，并由此推出：若$a + b + c = 3$，则$a^2 + b^2 + c^2 \ge 3$。
::: solution
**思路：**与数组$(1, 1, 1)$一起用柯西不等式。

由[[#thm-cs]]，$(1 \cdot a + 1 \cdot b + 1 \cdot c)^2 \le (1 + 1 + 1)(a^2 + b^2 + c^2)$，这就是所证不等式；当$(a, b, c)$与$(1, 1, 1)$成比例，即$a = b = c$时取等号。若$a + b + c = 3$，就得到$3(a^2 + b^2 + c^2) \ge 9$，所以$a^2 + b^2 + c^2 \ge 3$，当$a = b = c = 1$时取等号。注意这对所有实数成立，而不仅仅对正数。
:::
:::

::: exercise 自己的幂 {level=3}
证明：对所有正数$a$和$b$，$a^a b^b \ge a^b b^a$。
::: hint
取对数，对两组各两个数用排序不等式。
:::
::: solution
**思路：**取对数后，这个不等式比较的是数组$(a, b)$与$(\ln a, \ln b)$的两种配对。

因为$\ln$是增函数，所证不等式等价于

$$
a\ln a + b\ln b \ge b\ln a + a\ln b.
$$

数组$(a, b)$与$(\ln a, \ln b)$同序（若$a \le b$，则$\ln a \le \ln b$），所以由[[#thm-rearrangement]]，同序配对$a\ln a + b\ln b$不小于反序配对$a\ln b + b\ln a$。直接看：两者之差是$(a - b)(\ln a - \ln b) \ge 0$，因为两个括号同号。只有当$a = b$时取等号。
:::
:::
