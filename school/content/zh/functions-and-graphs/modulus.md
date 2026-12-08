一台机器切割本应长$50$ cm的棒材，长度与$50$ cm相差不超过$0.2$ cm的棒材算合格。$49.9$ cm的棒材合格；$50.1$ cm的也合格；$49.7$ cm的不合格。重要的不是棒材太长还是太短，而是它与$50$**相差多远**。数学中恰好有一个函数做这件事：**绝对值**，它去掉一个数的符号，只保留它的大小。棒材合格的条件是$\lvert L - 50\rvert \le 0.2$。

绝对值看起来无害，但它的图象有一个尖角，它把一个方程变成两个，它里面还藏着不等式。本章定义绝对值，画出含绝对值的图象——包括两种新的变换$y = \lvert f(x)\rvert$和$y = f(\lvert x\rvert)$——并学习解含绝对值的方程和不等式的可靠方法。

## 一个数的绝对值 {#sec-modulus}

::: definition 绝对值 {#def-modulus}
实数$x$的**绝对值**记作$\lvert x\rvert$，定义为

$$
\lvert x\rvert = \begin{cases} x & \text{当 } x \ge 0, \\ -x & \text{当 } x < 0. \end{cases}
$$ {#eq-modulus}

所以$\lvert 5\rvert = 5$，$\lvert -5\rvert = 5$，$\lvert 0\rvert = 0$。对任意实数$a$和$b$，$\lvert a - b\rvert$是数轴上$a$与$b$之间的**距离**。
:::

定义的第二行——$x$为负数时等于$-x$——因为有负号而容易让人困惑：但如果$x$是负数，$-x$就是正数。例如$\lvert -3\rvert = -(-3) = 3$。绝对值决不会是负数。

要记住的是距离的观点。$\lvert x\rvert$是$x$到$0$的距离。$\lvert x - 4\rvert$是$x$到$4$的距离，所以$\lvert x - 4\rvert = 1$表示“$x$与$4$相距$1$”，即$x = 3$或$x = 5$。$\lvert x + 2\rvert = \lvert x - (-2)\rvert$是$x$到$-2$的距离。

::: theorem 绝对值的性质 {#thm-properties}
对所有实数$a$和$b$：

1. $\lvert a\rvert \ge 0$，且只有当$a = 0$时$\lvert a\rvert = 0$；
2. $\lvert -a\rvert = \lvert a\rvert$，$\lvert a\rvert^2 = a^2$；并且$\sqrt{a^2} = \lvert a\rvert$；
3. $\lvert ab\rvert = \lvert a\rvert\,\lvert b\rvert$；
4. $\lvert a + b\rvert \le \lvert a\rvert + \lvert b\rvert$（**三角不等式**）。
:::

::: proof
(1)和(2)由[[#eq-modulus]]分$a \ge 0$和$a < 0$两种情况即得：在任一情况下，$\lvert a\rvert$都是$a$和$-a$中不为负的那一个，而$(\pm a)^2 = a^2$。由于$\sqrt{a^2}$是平方等于$a^2$的非负数，它就是$\lvert a\rvert$。

(3) 两边都是非负数，它们的平方分别是$(ab)^2 = a^2b^2$和$\lvert a\rvert^2\lvert b\rvert^2 = a^2b^2$。平方相等的两个非负数相等。

(4) 两边都是非负数，所以只需比较平方。$\lvert a + b\rvert^2 = a^2 + 2ab + b^2$，$(\lvert a\rvert + \lvert b\rvert)^2 = a^2 + 2\lvert a\rvert\lvert b\rvert + b^2$。由于$ab \le \lvert ab\rvert = \lvert a\rvert\lvert b\rvert$，前者不超过后者。
:::

三角不等式是说：从$0$走到$a$，再走$b$，终点离$0$的距离不会超过两段长度之和：往回走只会使距离减少。当且仅当$a$和$b$同号（或其中一个为$0$）时等号成立。

::: warning 绝对值不能对和拆开
一般地，$\lvert a + b\rvert$**不**等于$\lvert a\rvert + \lvert b\rvert$：$\lvert 3 + (-5)\rvert = 2$，而$\lvert 3\rvert + \lvert -5\rvert = 8$。积和商可以拆开（$\lvert ab\rvert = \lvert a\rvert\lvert b\rvert$），和与差不能。特别地，$\lvert x - 3\rvert$不等于$\lvert x\rvert - 3$，$\sqrt{x^2 + 9}$不等于$\lvert x\rvert + 3$。同样，$\sqrt{x^2} = \lvert x\rvert$，而不是$x$：当$x = -4$时，$\sqrt{16} = 4$。
:::

::: quiz
$x$取哪些值时，$\sqrt{(x - 2)^2} = x - 2$？
- [ ] 所有实数$x$
- [x] $x \ge 2$
- [ ] $x \le 2$
- [ ] 只有$x = 2$
::: solution
$\sqrt{(x - 2)^2} = \lvert x - 2\rvert$，而$\lvert x - 2\rvert = x - 2$当且仅当$x - 2 \ge 0$，即$x \ge 2$。当$x < 2$时，左边等于$2 - x$。
:::
:::

## y = |f(x)|的图象 {#sec-abs-f}

$y = \lvert x\rvert$的图象是一个**V**形：$x \ge 0$时是直线$y = x$，$x < 0$时是直线$y = -x$。它在原点处有一个尖角，即它的**顶点**，并且关于$y$轴对称。

更一般地，对整个函数取绝对值，非负的值保持不变，负的值改变符号。

::: theorem y = |f(x)|的图象 {#thm-abs-f}
把$y = f(x)$的图象在$x$轴上及$x$轴上方的部分保留，把$x$轴下方的部分关于$x$轴翻折上去，就得到$y = \lvert f(x)\rvert$的图象。
:::

::: proof
对每个$x$，若$f(x) \ge 0$，则$\lvert f(x)\rvert = f(x)$：点$(x, f(x))$不变。若$f(x) < 0$，则$\lvert f(x)\rvert = -f(x)$：点$(x, f(x))$换成$(x, -f(x))$，即它关于$x$轴的对称点。
:::

得到的图象决不会到$x$轴下方。原图象在哪里穿过$x$轴，新图象就在哪里从$x$轴上“弹”起，通常形成一个尖角。

::: example V形图象 {#ex-linear}
画出$y = \lvert 2x - 3\rvert$的草图，写出它的顶点坐标和在$y$轴上的截距。
::: solution
直线$y = 2x - 3$与$x$轴交于$x = \tfrac{3}{2}$，当$x < \tfrac{3}{2}$时在$x$轴下方。把这一部分翻折上去，得到顶点为$\left(\tfrac{3}{2}, 0\right)$的V形。右臂是$y = 2x - 3$（斜率为$2$）；左臂是$y = -(2x - 3) = 3 - 2x$（斜率为$-2$）。$y$轴上的截距是$\lvert -3\rvert = 3$，即点$(0, 3)$。
:::
:::

::: example 翻折的抛物线 {#ex-quadratic}
画出$y = \lvert x^2 - 4x + 3\rvert$的草图。
::: solution
先画$y = x^2 - 4x + 3 = (x - 1)(x - 3)$的草图：开口向上的抛物线，根为$1$和$3$，$y$轴上的截距为$3$，顶点为$(2, -1)$，因为$x^2 - 4x + 3 = (x - 2)^2 - 1$。$x = 1$和$x = 3$之间的部分在$x$轴下方。

把这一部分翻折上去：凹陷变成凸起，顶点$(2, -1)$变成极大值点$(2, 1)$。图象在$(1, 0)$和$(3, 0)$处以尖角落到$x$轴上，经过$(0, 3)$，并像原来的抛物线一样在两侧上升。
:::
:::

::: widget plot
f: abs(a*x^2 + b*x + c); a*x^2 + b*x + c
x: -2, 6
y: -4, 8
sliders: a=1:-2:2:0.5; b=-4:-6:6:1; c=3:-4:6:1
labels: y=|ax^2+bx+c|; y=ax^2+bx+c
caption: [[#ex-quadratic]]的图象：抛物线$y = x^2 - 4x + 3$和$y = \lvert x^2 - 4x + 3\rvert$，后者的凹陷被向上翻折成凸起。把$c$调到$4$或更大：抛物线不再到$x$轴下方，两个图象合而为一。让$a$变为负数，可以看到两臂都被翻折的开口向下的情形。
:::

## y = f(|x|)的图象 {#sec-f-abs}

把绝对值放到函数**里面**，效果就完全不同了。

::: theorem y = f(|x|)的图象 {#thm-f-abs}
把$y = f(x)$的图象中$x \ge 0$的部分保留，删去$x < 0$的部分，并用保留部分关于$y$轴的对称图形代替它，就得到$y = f(\lvert x\rvert)$的图象。
:::

::: proof
当$x \ge 0$时，$f(\lvert x\rvert) = f(x)$，所以右半部分不变。当$x < 0$时，$f(\lvert x\rvert) = f(-x)$，即$f$在正数$-x$处的值。所以在$x$处的点与右半部分上在$-x$处的点高度相同：左半部分是右半部分的镜像。换句话说，$f(\lvert x\rvert)$是偶函数（[[functions-and-graphs/transformations-of-graphs#def-even-odd]]）。
:::

::: example 两者的比较 {#ex-compare}
设$f(x) = x^2 - 4x + 3$。画出$y = f(\lvert x\rvert)$的草图，并与[[#ex-quadratic]]中的$y = \lvert f(x)\rvert$比较。
::: solution
$f(\lvert x\rvert) = x^2 - 4\lvert x\rvert + 3$。保留抛物线$y = (x - 1)(x - 3)$的右半部分：从$(0, 3)$下降到顶点$(2, -1)$，在$x = 1$和$x = 3$处穿过$x$轴，然后上升。把它关于$y$轴作对称：得到第二个凹陷，顶点为$(-2, -1)$，根为$-1$、$-3$。结果是一个W形，有四个根$\pm 1$、$\pm 3$，两个极小值点$(\pm 2, -1)$，以及在$(0, 3)$处的一个尖峰。

区别在于：$\lvert f(x)\rvert$决不为负，但不一定对称；$f(\lvert x\rvert)$关于$y$轴对称，但可以为负。
:::
:::

::: quiz
$y = f(x)$的图象是经过$(-4, 0)$和$(0, 2)$的直线。$y = f(\lvert x\rvert)$的图象是什么样子？
- [ ] 顶点为$(-4, 0)$的V形
- [x] 顶点为$(0, 2)$、向两侧上升的V形
- [ ] 同一条直线
- [ ] 顶点为$(0, 0)$的V形
::: solution
这条直线的斜率为$\tfrac{1}{2}$，所以$f(x) = \tfrac{1}{2}x + 2$。对$x \ge 0$保留这条直线，它从$(0, 2)$上升；再把它关于$y$轴作对称。结果是顶点在$(0, 2)$、两臂斜率为$\pm\tfrac{1}{2}$的V形。顶点为$(-4, 0)$的V形则是$y = \lvert f(x)\rvert$。
:::
:::

### V形的变换 {#sec-vertex-form}

每个形如$y = a\lvert x - p\rvert + q$的图象，都是基本的V形$y = \lvert x\rvert$经过[[functions-and-graphs/transformations-of-graphs]]中的变换得到的：平移使顶点位于$(p, q)$，再沿竖直方向伸缩为原来的$\lvert a\rvert$倍，使两臂的斜率为$\pm a$。若$a < 0$，V形还要关于$x$轴对称，变成倒V形，顶点是最高点。这种**顶点式**对绝对值函数图象所起的作用，与配方形式对抛物线所起的作用相同：可以直接读出顶点。

::: example 倒V形 {#ex-vertex}
画出$y = 3 - 2\lvert x + 1\rvert$的草图，写出顶点及图象与坐标轴的交点。
::: solution
写成$y = -2\lvert x - (-1)\rvert + 3$：顶点移到$(-1, 3)$、伸缩为原来的$2$倍并倒过来的V形。两臂的斜率为$2$（左边）和$-2$（右边）。

$y$轴上的截距：$3 - 2\lvert 1\rvert = 1$，即点$(0, 1)$。

$x$轴上的截距：$2\lvert x + 1\rvert = 3$，所以$\lvert x + 1\rvert = \tfrac{3}{2}$，$x + 1 = \pm\tfrac{3}{2}$，得$x = \tfrac{1}{2}$和$x = -\tfrac{5}{2}$。正如V形的对称性所要求的，两者到顶点的横坐标$-1$的距离都是$\tfrac{3}{2}$。
:::
:::

## 含绝对值的方程 {#sec-equations}

关键的事实是：绝对值符号里面有两种可能。

::: theorem 解含绝对值的方程 {#thm-equations}
对实数式子$A$、$B$和数$b$：

1. 若$b \ge 0$，则$\lvert A\rvert = b$当且仅当$A = b$或$A = -b$；若$b < 0$，方程无解；
2. $\lvert A\rvert = \lvert B\rvert$当且仅当$A = B$或$A = -B$，这也当且仅当$A^2 = B^2$。
:::

::: proof
(1) 由[[#eq-modulus]]，$\lvert A\rvert$等于$A$或$-A$，所以$\lvert A\rvert = b$意味着$A = b$或$-A = b$。反之，若$A = \pm b$且$b \ge 0$，则$\lvert A\rvert = b$。绝对值决不为负，所以$b < 0$是不可能的。

(2) 两个非负数相等当且仅当它们的平方相等，所以$\lvert A\rvert = \lvert B\rvert$当且仅当$A^2 = B^2$，即$(A - B)(A + B) = 0$，即$A = B$或$A = -B$。
:::

当右边含有$x$时——如$\lvert A\rvert = B$，$B$是一个式子——第1条仍然给出候选$A = B$和$A = -B$，但对其中某些候选，$B$可能是负数。所以每个候选都必须代回原方程**检验**。

::: example 三个含绝对值的方程 {#ex-equations}
解方程：(a) $\lvert 2x - 3\rvert = 5$；(b) $\lvert 2x + 1\rvert = \lvert x - 4\rvert$；(c) $\lvert x - 1\rvert = 3x - 5$。
::: solution
(a) 由$2x - 3 = 5$得$x = 4$；由$2x - 3 = -5$得$x = -1$。两个都成立：$\lvert 5\rvert = 5$，$\lvert -5\rvert = 5$。

(b) 由$2x + 1 = x - 4$得$x = -5$。由$2x + 1 = -(x - 4) = -x + 4$得$3x = 3$，所以$x = 1$。检验：$x = -5$时，$\lvert -9\rvert = 9 = \lvert -9\rvert$ ✓；$x = 1$时，$\lvert 3\rvert = 3 = \lvert -3\rvert$ ✓。

(c) 候选：由$x - 1 = 3x - 5$得$x = 2$；由$x - 1 = -(3x - 5)$得$4x = 6$，所以$x = \tfrac{3}{2}$。检验：$x = 2$时，$\lvert 1\rvert = 1$，$3(2) - 5 = 1$ ✓。$x = \tfrac{3}{2}$时，右边是$\tfrac{9}{2} - 5 = -\tfrac{1}{2}$，是负数，不可能等于绝对值：舍去。唯一的解是$x = 2$。
:::
:::

草图说明了(c)中一个候选为什么不成立：V形图象$y = \lvert x - 1\rvert$与陡峭的直线$y = 3x - 5$只在右臂上相交一次。被舍去的值是直线与左臂$y = -(x - 1)$在$x$轴下方的**延长线**的交点——这个点根本不在V形上。

::: example 用草图数解的个数 {#ex-count}
$\lvert x^2 - 4\rvert = 3$有几个解？把它们全部求出来。
::: solution
画出$y = \lvert x^2 - 4\rvert$的草图：把抛物线$y = x^2 - 4$在$-2$和$2$之间的部分向上翻折，得到一个峰顶为$(0, 4)$的凸起。直线$y = 3$在峰顶下方，所以它与凸起交于两点，与外侧两臂交于两点：四个解。

由$x^2 - 4 = 3$得$x = \pm\sqrt{7}$；由$x^2 - 4 = -3$得$x = \pm 1$。解是$x = \pm 1$和$x = \pm\sqrt{7}$。
:::
:::

两种方法相辅相成。代数求出精确值；草图告诉你应该有几个解，指出哪些候选是假的，并在你漏掉一个解时提醒你。考试中，为含绝对值的方程两边各画一个简单的草图只要一分钟，却常常能挽回好几分。

## 含绝对值的不等式 {#sec-inequalities}

距离的观点使含绝对值的不等式变得容易。

::: theorem 含绝对值的不等式 {#thm-inequalities}
设$b > 0$。则

$$
\lvert x - a\rvert < b \iff a - b < x < a + b, \qquad \lvert x - a\rvert > b \iff x < a - b \text{ 或 } x > a + b.
$$
:::

::: proof
$\lvert x - a\rvert$是$x$到$a$的距离。到$a$的距离小于$b$的数，恰好是严格介于$a - b$和$a + b$之间的数；距离大于$b$的数是那个区间以外的数，比$a - b$更靠左或比$a + b$更靠右。
:::

对于$\le$和$\ge$同样成立，包括端点。对于更一般的式子的绝对值，$\lvert A\rvert < b$表示$-b < A < b$，$\lvert A\rvert > b$表示$A < -b$或$A > b$。当**两边**都含有绝对值时，两边平方：由于两边都是非负数，$\lvert A\rvert < \lvert B\rvert$当且仅当$A^2 < B^2$。

::: intuition 为什么这里平方是安全的
对不等式两边平方通常是危险的：$-3 < 2$，但$9 > 4$。麻烦只来自负数。对两个都是非负数的数，较大的那个平方也总是较大——想象以这两个数为边长画两个正方形。绝对值决不为负，所以对于两边都含绝对值的不等式，平方保持不等号方向不变，并把绝对值变成普通的多项式。
:::

::: example 解不等式 {#ex-inequalities}
解不等式：(a) $\lvert 2x - 3\rvert < 5$；(b) $\lvert x + 2\rvert \ge 3$；(c) $\lvert x - 3\rvert > \lvert x + 1\rvert$。
::: solution
(a) $-5 < 2x - 3 < 5$。加$3$：$-2 < 2x < 8$。除以$2$：$-1 < x < 4$。

(b) $\lvert x - (-2)\rvert \ge 3$：$x$与$-2$至少相距$3$，所以$x \le -5$或$x \ge 1$。

(c) 两边平方：$(x - 3)^2 > (x + 1)^2$，所以$x^2 - 6x + 9 > x^2 + 2x + 1$，得$8 > 8x$，即$x < 1$。用文字说：$x$离$3$比离$-1$远，当且仅当它在两者的中点$1$的左边。检验$x = 0$：$3 > 1$ ✓；$x = 2$：$1 > 3$不成立 ✓。
:::
:::

::: widget plot
f: abs(2x - 3); 5
x: -3, 6
y: -1, 9
labels: y=|2x-3|; y=5
vlines: -1; 4
caption: [[#ex-inequalities]]中的不等式$\lvert 2x - 3\rvert < 5$：V形恰好在交点$x = -1$和$x = 4$之间位于直线$y = 5$的下方。
:::

::: application 公差与误差
工程图纸标注尺寸时带有公差，如$50 \pm 0.2$ mm，这就是绝对值不等式$\lvert L - 50\rvert \le 0.2$。数值计算中的误差界也这样写：“$\lvert x - \pi\rvert < 0.001$”表示$x$是$\pi$的一个好的近似值。而三角不等式正是误差相加的方式——如果两个测量值的误差都不超过$0.1$，它们之和的误差就不超过$0.2$。
:::

::: history
不计符号的数的大小，这个想法和负数一样古老，但这个记号却相当晚近。竖线$\lvert x\rvert$是魏尔斯特拉斯（Karl Weierstrass）在$1841$年引入的，并通过他在柏林的分析学讲座成为标准记号；在那些讲座中，像$\lvert x - a\rvert < \delta$这样的不等式是极限的新的精确定义所使用的语言。在此之前不久，阿尔冈（Jean-Robert Argand）已经用*modulus*（模）一词表示复数的大小。
:::

## 后续内容 {#sec-next}

形如$\lvert x - a\rvert < \delta$的不等式是[[differentiation/first-principles]]以及大学数学分析中极限的语言。复数的模，即它在平面上到$0$的距离，把这个想法推广到二维，而平面上的距离引出下一章[[functions-and-graphs/circles-and-coordinate-geometry]]中圆的方程。在积分中，$\int \frac{1}{x}\,dx = \ln\lvert x\rvert + c$需要用到绝对值（[[integration/standard-integrals]]）。

::: summary
- 若$x \ge 0$，则$\lvert x\rvert$为$x$；若$x < 0$，则为$-x$；$\lvert a - b\rvert$是$a$与$b$之间的距离。
- $\lvert ab\rvert = \lvert a\rvert\lvert b\rvert$，$\sqrt{a^2} = \lvert a\rvert$，$\lvert a + b\rvert \le \lvert a\rvert + \lvert b\rvert$——但绝对值不能对和拆开。
- $y = \lvert f(x)\rvert$：把$y = f(x)$在$x$轴下方的部分向上翻折。
- $y = f(\lvert x\rvert)$：保留$x \ge 0$的部分，并把它关于$y$轴作对称。
- $\lvert A\rvert = b$表示$A = \pm b$；$\lvert A\rvert = \lvert B\rvert$表示$A = \pm B$。如果右边含有$x$，要检验每个候选。
- $\lvert x - a\rvert < b$表示$a - b < x < a + b$；$\lvert x - a\rvert > b$表示$x < a - b$或$x > a + b$。
- 两边都有绝对值时，两边平方——两边都是非负数——或者画草图。
:::

## 习题

::: exercise 求值 {level=1 check="3"}
求$\lvert 3 - 8\rvert - \lvert -2\rvert$。
::: solution
$\lvert -5\rvert - \lvert -2\rvert = 5 - 2 = 3$。
:::
:::

::: exercise 简单的方程 {level=1 check="2"}
解方程$\lvert x + 4\rvert = 6$。填入正数解。
::: solution
由$x + 4 = 6$得$x = 2$；由$x + 4 = -6$得$x = -10$。正数解是$2$。（用距离的说法：与$-4$相距$6$的数。）
:::
:::

::: exercise y轴上的截距 {level=1 check="7"}
画出$y = \lvert 3x - 7\rvert$的草图。它与$y$轴交于哪里？填入$y$坐标。
::: solution
在$x = 0$处，$y = \lvert -7\rvert = 7$。图象是顶点为$\left(\tfrac{7}{3}, 0\right)$的V形，左臂为$y = 7 - 3x$，右臂为$y = 3x - 7$。
:::
:::

::: exercise 两个绝对值 {level=2 check="-1"}
解方程$\lvert 3x - 1\rvert = \lvert x + 5\rvert$。填入负数解。
::: solution
由$3x - 1 = x + 5$得$x = 3$。由$3x - 1 = -(x + 5)$得$4x = -4$，所以$x = -1$。检验：$\lvert 8\rvert = \lvert 8\rvert$ ✓，$\lvert -4\rvert = \lvert 4\rvert$ ✓。负数解是$-1$。
:::
:::

::: exercise 数整数 {level=2 check="7"}
有多少个整数$x$满足$\lvert x - 2\rvert \le 3$？
::: solution
$-3 \le x - 2 \le 3$，所以$-1 \le x \le 5$。这些整数是$-1, 0, 1, 2, 3, 4, 5$：共$7$个。
:::
:::

::: exercise 检验候选 {level=2 check="7"}
解方程$\lvert 2x - 5\rvert = x + 2$。填入较大的解。
::: solution
候选：由$2x - 5 = x + 2$得$x = 7$；由$2x - 5 = -(x + 2)$得$3x = 3$，$x = 1$。检验：$x = 7$时，$\lvert 9\rvert = 9 = 7 + 2$ ✓；$x = 1$时，$\lvert -3\rvert = 3 = 1 + 2$ ✓。两个都是解；较大的是$7$。
:::
:::

::: exercise 翻折的顶点 {level=2 check="4"}
画出$y = \lvert x^2 - 2x - 3\rvert$的草图。图象在它的两个根之间有一个极大值点。填入它的$y$坐标。
::: solution
$x^2 - 2x - 3 = (x - 3)(x + 1) = (x - 1)^2 - 4$：根为$-1$和$3$，顶点为$(1, -4)$。把两根之间的部分翻折上去，顶点就变成极大值点$(1, 4)$。$y$坐标是$4$。
:::
:::

::: exercise 恰有三个解 {level=3 check="4"}
方程$\lvert x^2 - 4\rvert = k$恰有三个实数解。求$k$，并说明解的个数怎样随$k$变化。
::: hint
画出$y = \lvert x^2 - 4\rvert$的草图，让水平线$y = k$沿纸面向上滑动。
:::
::: solution
$y = \lvert x^2 - 4\rvert$的图象在$x = \pm 2$处落到$x$轴上，并有一个峰顶为$(0, 4)$的凸起。水平线$y = k$与它：$k < 0$时不相交；$k = 0$时交于两点（在$\pm 2$处）；$0 < k < 4$时交于四点；$k = 4$时交于三点（在$0$处以及$x^2 = 8$，$x = \pm 2\sqrt{2}$处）；$k > 4$时交于两点。所以$k = 4$。
:::
:::

::: exercise 距离之和 {level=3 check="2"}
解方程$\lvert x - 1\rvert + \lvert x + 2\rvert = 5$。填入正数解。
::: hint
或者分成$x \ge 1$、$-2 \le x < 1$和$x < -2$三种情况，或者考虑到$1$和到$-2$的距离。
:::
::: solution
当$x \ge 1$时：$(x - 1) + (x + 2) = 2x + 1 = 5$，所以$x = 2$，在范围内 ✓。

当$-2 \le x < 1$时：$(1 - x) + (x + 2) = 3$，永远不等于$5$。

当$x < -2$时：$(1 - x) + (-x - 2) = -2x - 1 = 5$，所以$x = -3$，在范围内 ✓。

解是$x = -3$和$x = 2$；正数解是$2$。用距离的说法：点$1$和$-2$相距$3$，所以它们之间的任何$x$的距离之和都是$3$；要使和为$5$，$x$必须在其中一个点外侧$1$个单位处。
:::
:::

::: exercise 反向三角不等式 {level=3}
证明：对所有实数$a$和$b$，$\big\lvert\, \lvert a\rvert - \lvert b\rvert \,\big\rvert \le \lvert a - b\rvert$。
::: hint
对$a = (a - b) + b$应用三角不等式，再对$b = (b - a) + a$应用。
:::
::: solution
由三角不等式，$\lvert a\rvert = \lvert (a - b) + b\rvert \le \lvert a - b\rvert + \lvert b\rvert$，所以$\lvert a\rvert - \lvert b\rvert \le \lvert a - b\rvert$。交换$a$和$b$的地位，$\lvert b\rvert - \lvert a\rvert \le \lvert b - a\rvert = \lvert a - b\rvert$。数$\lvert a\rvert - \lvert b\rvert$和它的相反数都不超过$\lvert a - b\rvert$，而它的绝对值是这两者之一，所以$\big\lvert\, \lvert a\rvert - \lvert b\rvert \,\big\rvert \le \lvert a - b\rvert$。
:::
:::
