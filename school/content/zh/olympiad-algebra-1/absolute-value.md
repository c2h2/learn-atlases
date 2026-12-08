五个朋友住在同一条笔直的公路旁，分别在1千米、2千米、3千米、7千米和10千米处。他们想在公路上的某处咖啡馆见面，并希望五个人走的总路程尽可能小。咖啡馆应该开在哪里？你的第一个猜测也许是位置的平均数$4.6$千米。那并不是最好的地方。答案——3千米处，也就是住在中间的那位朋友家——来自对**距离**的思考，而直线上表示距离的工具就是绝对值。

如果咖啡馆在位置$x$，那么住在7千米处的朋友要走$|x - 7|$千米，无论咖啡馆在他的哪一边。总路程是

$$
|x - 1| + |x - 2| + |x - 3| + |x - 7| + |x - 10|.
$$

本章我们学习这类式子的含义，怎样解含有它们的方程和不等式，以及怎样求它们的最小值——先用分类讨论（零点分段法），再用更快的方法：把它们看作数轴上的距离。

## 绝对值与距离

::: definition 绝对值 {#def-abs}
实数$x$的**绝对值**（也叫**模**）是

$$
\lvert x \rvert = \begin{cases} x & \text{当 } x \ge 0, \\ -x & \text{当 } x < 0. \end{cases}
$$ {#eq-abs}

所以$\lvert 5 \rvert = 5$，$\lvert -5 \rvert = 5$，$\lvert 0 \rvert = 0$。在数轴上，$\lvert x \rvert$是$x$到$0$的**距离**。
:::

第二种情形初看有点奇怪：$-x$怎么会是绝对值呢？因为当$x$是负数时，$-x$是正数：$x = -5$时，$-x = 5$。绝对值去掉符号，保留大小。

这个定义最有用的理解方式涉及两个数。

::: definition 数轴上的距离 {#def-distance}
对实数$a$和$b$，它们在数轴上的**距离**是$\lvert a - b \rvert$。它等于较大的数减去较小的数，并且$\lvert a - b \rvert = \lvert b - a \rvert$。
:::

例如$-2$与$3$之间的距离是$\lvert -2 - 3 \rvert = \lvert -5 \rvert = 5$：沿数轴走五步。而$\lvert x - 4 \rvert$表示“$x$到$4$的距离”，$\lvert x + 4 \rvert = \lvert x - (-4) \rvert$表示“$x$到$-4$的距离”——注意符号。

::: widget numberline
range: -6, 10
points: -2; 4
drag: 1
caption: 标出的点是$-2$和$4$。把动点拖到$x$，读出它到这两点的距离：$\lvert x - 4 \rvert$和$\lvert x + 2 \rvert$。两个距离之和在哪里最小？两个距离在哪里相等？
:::

由定义可以直接得到三个经常使用的事实：

- $\lvert x \rvert \ge 0$，且只有当$x = 0$时$\lvert x \rvert = 0$；
- $\lvert ab \rvert = \lvert a \rvert \cdot \lvert b \rvert$（检验符号的四种组合）；
- $\sqrt{x^2} = \lvert x \rvert$，**而不是**$x$：当$x = -3$时，$\sqrt{9} = 3 = \lvert -3 \rvert$。

## 方程：距离与分类讨论

::: theorem 基本方程与不等式 {#thm-basic}
设$a \ge 0$。则

$$
\lvert x \rvert = a \iff x = a \text{ 或 } x = -a; \qquad \lvert x \rvert < a \iff -a < x < a; \qquad \lvert x \rvert > a \iff x < -a \text{ 或 } x > a.
$$
:::

::: proof
当$x \ge 0$时，$\lvert x \rvert = x$，所以$\lvert x \rvert = a$即$x = a$，$\lvert x \rvert < a$即$0 \le x < a$，$\lvert x \rvert > a$即$x > a$。当$x < 0$时，$\lvert x \rvert = -x$，所以$\lvert x \rvert = a$即$x = -a$，$\lvert x \rvert < a$即$-a < x < 0$，$\lvert x \rvert > a$即$x < -a$。把两种情形合起来，就得到三个结论。用图来说：到$0$的距离恰好为$a$的点是$\pm a$，距离小于$a$的点构成它们之间的区间，距离更远的点位于区间之外。
:::

把$x$换成任何式子，结论同样成立：若$\lvert A \rvert = 7$，则无论$A$是什么，$A = 7$或$A = -7$。这就是这种方法的全部思想——绝对值藏起了一个符号，我们把两种符号都试一试。这有点像解$A^2 = 49$，它也给出$A = \pm 7$；事实上$\lvert A \rvert = \sqrt{A^2}$。用距离来想往往更快：$\lvert x - 3 \rvert < 2$是说“$x$到$3$的距离小于$2$”，所以$1 < x < 5$，完全不需要代数运算。

::: example 绝对值里是一次式 {#ex-linear-inside}
解方程$\lvert 2x - 3 \rvert = 7$和不等式$\lvert 2x + 1 \rvert \ge 5$。
::: solution
**思路：**把[[#thm-basic]]应用于绝对值里面的整个式子（整体代入）。

$\lvert 2x - 3 \rvert = 7$即$2x - 3 = 7$或$2x - 3 = -7$，所以$x = 5$或$x = -2$。

$\lvert 2x + 1 \rvert \ge 5$即$2x + 1 \ge 5$或$2x + 1 \le -5$，所以$x \ge 2$或$x \le -3$。
:::
:::

当右边也含有$x$时，[[#thm-basic]]不能直接使用，因为我们不知道右边是否非负。这时就要用定义来**分类讨论**。

::: example 分类讨论 {#ex-cases}
解方程$\lvert x + 2 \rvert = 2x - 1$。
::: solution
**思路：**绝对值里的式子在$x = -2$处变号，所以分别考虑$x \ge -2$和$x < -2$——最后只保留落在各自情形范围内的解。

- **情形$x \ge -2$。**此时$\lvert x + 2 \rvert = x + 2$，所以$x + 2 = 2x - 1$，得$x = 3$。因为$3 \ge -2$，这是一个解。
- **情形$x < -2$。**此时$\lvert x + 2 \rvert = -(x + 2)$，所以$-x - 2 = 2x - 1$，得$x = -\frac13$。但$-\frac13$不小于$-2$，所以这种情形**没有**解。

唯一的解是$x = 3$。检验：$\lvert 5 \rvert = 5 = 2 \cdot 3 - 1$。而$x = -\frac13$确实不满足：$\lvert \frac53 \rvert = \frac53$，而$2 \cdot (-\frac13) - 1 = -\frac53$。
:::
:::

::: warning 每个答案都要对照它所属的情形
绝对值问题中最常见的错误是两种情形都解出来，然后保留所有答案。在[[#ex-cases]]中，第二种情形得出$x = -\frac13$，它不满足本情形的条件$x < -2$，所以不是解。一定要把每个答案与它所属情形的条件比较，或者把它代入原方程。一个快速的警示信号：绝对值永远不是负数，所以方程$\lvert \dots \rvert = 2x - 1$只可能在$2x - 1 \ge 0$即$x \ge \frac12$时成立。
:::

::: quiz
方程$\lvert x - 3 \rvert = -2$有几个解？
- [x] 没有解
- [ ] 一个
- [ ] 两个
- [ ] 无穷多个
::: solution
绝对值永远不是负数，所以它不可能等于$-2$。方程没有解——不需要任何计算。
:::
:::

## 距离之和

现在来看咖啡馆问题。先考虑两个朋友，分别在$1$和$5$处。走的总路程是$f(x) = \lvert x - 1 \rvert + \lvert x - 5 \rvert$。

- 如果$x$在$1$和$5$**之间**，两段距离合起来恰好覆盖从$1$到$5$的这一段：$f(x) = 4$。
- 如果$x$在**外面**，比如$x > 5$，那么从$1$出发的人必须走完整段再多走一些，另一个人也要多走：$f(x) = 4 + 2(x - 5) > 4$。

所以最小值是$4$，在区间$1 \le x \le 5$的每一点都能取到。这是关键的事实，值得写成一条法则。

::: theorem 两个距离之和 {#thm-two-distances}
对$a \le b$和每个实数$x$，

$$
\lvert x - a \rvert + \lvert x - b \rvert \ge b - a,
$$

当且仅当$a \le x \le b$时等号成立。
:::

::: proof
分三种情形。若$a \le x \le b$：和为$(x - a) + (b - x) = b - a$。若$x > b$：和为$(x - a) + (x - b) = (b - a) + 2(x - b) > b - a$。若$x < a$：和为$(a - x) + (b - x) = (b - a) + 2(a - x) > b - a$。
:::

::: widget plot
f: abs(x - 1) + abs(x - 5); c
sliders: c=8:0:12:0.5
x: -4, 10
y: 0, 14
labels: |x - 1| + |x - 5|; y = c
caption: $\lvert x - 1 \rvert + \lvert x - 5 \rvert$的图象在$1$与$5$之间是高度为$4$的水平线段，在两侧以斜率$2$上升。移动直线$y = c$：当$c > 4$时，方程$\lvert x - 1 \rvert + \lvert x - 5 \rvert = c$有两个解；当$c = 4$时有无穷多个解；当$c < 4$时没有解。
:::

::: example 含两个距离的方程 {#ex-two-distances}
解方程$\lvert x - 1 \rvert + \lvert x - 5 \rvert = 8$。
::: solution
**思路：**把它看作距离。在$1$与$5$之间，和只有$4$，所以$x$在区间外面，而在区间外每多走一步，和就增加$2$。

我们需要比最小值多$4$，所以$x$在某个端点外$2$处：$x = 5 + 2 = 7$或$x = 1 - 2 = -1$。

检验：$\lvert 7 - 1 \rvert + \lvert 7 - 5 \rvert = 6 + 2 = 8$，$\lvert -2 \rvert + \lvert -6 \rvert = 8$。（用分类讨论：当$x > 5$时方程为$2x - 6 = 8$，$x = 7$；当$x < 1$时为$6 - 2x = 8$，$x = -1$；当$1 \le x \le 5$时为$4 = 8$，不可能。）
:::
:::

::: example 最佳会面地点 {#ex-median}
求$g(x) = \lvert x - 1 \rvert + \lvert x - 2 \rvert + \lvert x - 3 \rvert + \dots + \lvert x - 9 \rvert$的最小值，以及取得最小值的位置。
::: solution
**思路：**把外侧的点配对：$1$与$9$，$2$与$8$，$3$与$7$，$4$与$6$；剩下点$5$。对每一对应用[[#thm-two-distances]]。

$$
\lvert x - 1 \rvert + \lvert x - 9 \rvert \ge 8, \quad \lvert x - 2 \rvert + \lvert x - 8 \rvert \ge 6, \quad \lvert x - 3 \rvert + \lvert x - 7 \rvert \ge 4, \quad \lvert x - 4 \rvert + \lvert x - 6 \rvert \ge 2,
$$

且$\lvert x - 5 \rvert \ge 0$。相加得$g(x) \ge 8 + 6 + 4 + 2 + 0 = 20$。等号成立需要$x$在每个区间$[1, 9], [2, 8], [3, 7], [4, 6]$内，**并且**$x = 5$——这在$x = 5$时成立。所以最小值是$g(5) = 20$，在正中间的点取得。
:::
:::

::: quiz
$x$取何值时$\lvert x + 2 \rvert + \lvert x - 1 \rvert < 5$？
- [ ] $-2 < x < 1$
- [x] $-3 < x < 2$
- [ ] $x < -3$或$x > 2$
- [ ] 没有这样的$x$
::: solution
这是$x$到$-2$和到$1$的距离。在$-2$与$1$之间，和为$3$，小于$5$。在区间外，每超出端点一个单位，和就增加$2$，所以可以向每个端点外走到（但不包括）$1$个单位处：$-3 < x < 2$。检验端点：$x = 2$时和为$4 + 1 = 5$，不小于$5$。
:::
:::

同样的配对方法解决了咖啡馆问题：把$1$与$10$配对，$2$与$7$配对；剩下住在$3$处的中间那位朋友。咖啡馆开在$3$处时总路程最小，这是各位置的**中位数**——而不是它们的平均数。如果点的个数是偶数，那么两个中间点之间的任何位置都同样好。

::: application 中位数与平均数
这就是统计学家说中位数使到数据的绝对距离之和最小、而平均数使距离的**平方**之和最小的原因。如果配送成本随行驶距离增加，那么为同一条公路旁的商店供货的仓库，最好设在中位数那家商店处。中位数还不受极端值影响：把住在10千米处的朋友移到100千米处，最佳咖啡馆的位置完全不变。
:::

## 三角形不等式

::: theorem 三角形不等式 {#thm-triangle}
对所有实数$a$和$b$，

$$
\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert,
$$ {#eq-triangle}

当且仅当$a$和$b$同号（或其中一个为$0$）时等号成立。
:::

::: proof
两边都是非负的，所以只需比较它们的平方。利用$\lvert t \rvert^2 = t^2$，

$$
\left(\lvert a \rvert + \lvert b \rvert\right)^2 - \lvert a + b \rvert^2 = a^2 + 2\lvert a \rvert\lvert b \rvert + b^2 - (a^2 + 2ab + b^2) = 2\left(\lvert ab \rvert - ab\right) \ge 0,
$$

因为$ab \le \lvert ab \rvert$。当$ab = \lvert ab \rvert$即$ab \ge 0$时等号成立：同号，或有一个为零。
:::

这个名称来自几何：在三角形中，一边永远不比另两边之和长。在数轴上，[[#eq-triangle]]是说：从$0$走到$a$，再走$b$，终点离$0$的距离永远不超过$\lvert a \rvert + \lvert b \rvert$。令$a = x - p$，$b = q - x$，得$\lvert q - p \rvert \le \lvert x - p \rvert + \lvert x - q \rvert$，这又是[[#thm-two-distances]]。

::: example 嵌套的绝对值 {#ex-nested}
解方程$\big\lvert\, \lvert x \rvert - 2 \,\big\rvert = 1$。
::: solution
**思路：**从外向里一层层剥去绝对值，每次都用[[#thm-basic]]。

外层给出$\lvert x \rvert - 2 = 1$或$\lvert x \rvert - 2 = -1$，所以$\lvert x \rvert = 3$或$\lvert x \rvert = 1$。每一个又给出两个值：$x = \pm 3$或$x = \pm 1$。共有四个解：$-3, -1, 1, 3$。

用距离来检验：$\lvert x \rvert$是到$0$的距离，我们需要这个距离与$2$恰好相差$1$。所以距离是$1$或$3$，每个距离对应两个点，$0$的两侧各一个。嵌套的绝对值往往每多一层就使解的个数加倍——但前提是每个内层方程的右边非负。例如$\big\lvert\, \lvert x \rvert - 2 \,\big\rvert = 3$给出$\lvert x \rvert = 5$或$\lvert x \rvert = -1$，后者不可能，所以只有两个解$\pm 5$。
:::
:::

::: history
不计符号的数的大小这个概念由来已久，但记号$\lvert x \rvert$却相当晚近：它是德国数学家魏尔斯特拉斯（Karl Weierstrass）在1841年引入的。表示同一概念的词“模”也在使用，尤其是对复数，那里$\lvert z \rvert$是平面上$z$到$0$的距离。三角形不等式的几何形式是欧几里得（Euclid）《几何原本》（*Elements*）第一卷命题20：任意三角形中，两边之和大于第三边。
:::

## 后续内容

$y = \lvert f(x) \rvert$的图象和更难的绝对值方程见[[functions-and-graphs/modulus]]。距离和三角形不等式是[[olympiad-algebra-1/first-inequalities]]的出发点，三角形边长的三角形不等式在[[olympiad-geometry-1/triangle-facts]]中研究。中位数作为最佳会面地点将在统计中再次出现（[[charts-and-averages]]）。

::: summary
- 当$x \ge 0$时$\lvert x \rvert$是$x$，当$x < 0$时是$-x$；它是$x$到$0$的距离，$\lvert a - b \rvert$是$a$与$b$之间的距离（[[#def-abs]]，[[#def-distance]]）。
- 对$a \ge 0$：$\lvert x \rvert = a \iff x = \pm a$；$\lvert x \rvert < a \iff -a < x < a$；$\lvert x \rvert > a \iff x < -a$或$x > a$（[[#thm-basic]]）。
- 当$x$也出现在绝对值外面时，在绝对值内式子为$0$的点处分段讨论（零点分段法）——并把每个答案与所属情形对照。
- $\lvert x - a \rvert + \lvert x - b \rvert \ge \lvert b - a \rvert$，当$x$在$a$与$b$之间时取等号（[[#thm-two-distances]]）。距离之和在中位数处最小。
- 三角形不等式：$\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert$（[[#thm-triangle]]）。
- $\sqrt{x^2} = \lvert x \rvert$，绝对值永远不是负数。
:::

## 习题

::: exercise 两个解 {level=1 check="4"}
解方程$\lvert 3x - 6 \rvert = 9$，写出所有解的和。
::: solution
$3x - 6 = 9$或$3x - 6 = -9$，所以$x = 5$或$x = -1$。和为$4$。
:::
:::

::: exercise 数整数 {level=1 check="7"}
有多少个整数$x$满足$\lvert x - 4 \rvert \le 3$？
::: solution
$x$到$4$的距离至多是$3$，所以$1 \le x \le 7$：整数$1, 2, \dots, 7$。共$7$个。
:::
:::

::: exercise 再看两个距离 {level=2 check="6"}
解方程$\lvert x + 1 \rvert + \lvert x - 3 \rvert = 10$，写出较大的解。
::: solution
**思路：**到$-1$和到$3$的距离。在两点之间和为$4$；在外面每走一步和增加$2$。

我们需要比$4$多$6$，所以$x$在某个端点外$3$处：$x = 3 + 3 = 6$或$x = -1 - 3 = -4$。检验：$7 + 3 = 10$，$3 + 7 = 10$。较大的解是$6$。
:::
:::

::: exercise 分类讨论 {level=2 check="22/3"}
解方程$\lvert 2x - 5 \rvert = x + 1$，写出所有解的和。
::: hint
绝对值里的式子在$x = \frac52$处变号。
:::
::: solution
**思路：**分两种情形，再把每个答案与所属情形对照。

- $x \ge \frac52$：$2x - 5 = x + 1$，所以$x = 6$，满足$\ge \frac52$。有效。
- $x < \frac52$：$5 - 2x = x + 1$，所以$x = \frac43$，满足$< \frac52$。有效。

检验：$\lvert 7 \rvert = 7$，$\lvert \frac83 - 5 \rvert = \frac73 = \frac43 + 1$。和为$6 + \frac43 = \frac{22}{3}$。
:::
:::

::: exercise 一层层剥 {level=2 check="4"}
方程$\big\lvert\, \lvert x - 1 \rvert - 3 \,\big\rvert = 2$有几个解？
::: solution
**思路：**像[[#ex-nested]]那样从外向里剥。

$\lvert x - 1 \rvert - 3 = \pm 2$，所以$\lvert x - 1 \rvert = 5$或$\lvert x - 1 \rvert = 1$。于是$x = 6, -4$或$x = 2, 0$。共有$4$个解。
:::
:::

::: exercise 十个点 {level=3 check="25"}
求$\lvert x - 1 \rvert + \lvert x - 2 \rvert + \dots + \lvert x - 10 \rvert$的最小值。
::: hint
把$1$与$10$配对，$2$与$9$配对，依此类推。这一次没有剩下的中间点。
:::
::: solution
**思路：**像[[#ex-median]]那样把外侧的点配对。

由[[#thm-two-distances]]，$\lvert x - 1 \rvert + \lvert x - 10 \rvert \ge 9$，$\lvert x - 2 \rvert + \lvert x - 9 \rvert \ge 7$，接着$\ge 5$，$\ge 3$，以及$\lvert x - 5 \rvert + \lvert x - 6 \rvert \ge 1$。总和至少是$9 + 7 + 5 + 3 + 1 = 25$，而对每个满足$5 \le x \le 6$的$x$，五对同时取到最小值。所以最小值是$25$（例如在$x = 5$处：$4 + 3 + 2 + 1 + 0 + 1 + 2 + 3 + 4 + 5 = 25$）。
:::
:::

::: exercise 反向三角形不等式 {level=3}
证明：对所有实数$a$和$b$，$\lvert a \rvert - \lvert b \rvert \le \lvert a - b \rvert$。
::: hint
写$a = (a - b) + b$，再用[[#thm-triangle]]。
:::
::: solution
**思路：**把$a$巧妙地拆开，再应用三角形不等式。

由[[#thm-triangle]]，$\lvert a \rvert = \lvert (a - b) + b \rvert \le \lvert a - b \rvert + \lvert b \rvert$。两边减去$\lvert b \rvert$，得$\lvert a \rvert - \lvert b \rvert \le \lvert a - b \rvert$。用文字说：$a$和$b$到$0$的距离之差，不超过$a$与$b$之间的距离。
:::
:::

::: exercise 菱形点阵 {level=3 check="25"}
有多少对整数$(x, y)$满足$\lvert x \rvert + \lvert y \rvert \le 3$？
::: hint
按$x$的值来数：对每个$x$，允许多少个$y$？
:::
::: solution
**思路：**固定$x$；则$\lvert y \rvert \le 3 - \lvert x \rvert$，允许$2(3 - \lvert x \rvert) + 1$个整数$y$。

- $x = 0$：$\lvert y \rvert \le 3$，$7$个值。
- $x = \pm 1$：$\lvert y \rvert \le 2$，各$5$个值。
- $x = \pm 2$：$\lvert y \rvert \le 1$，各$3$个值。
- $x = \pm 3$：$y = 0$，各$1$个值。

总数：$7 + 2(5 + 3 + 1) = 25$。在坐标平面上，这些点填满一个“菱形”（一个以顶点立着的正方形），顶点在$(\pm 3, 0)$和$(0, \pm 3)$。
:::
:::
