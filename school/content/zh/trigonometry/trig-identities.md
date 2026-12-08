方程$\sin\theta = \dfrac12$对某些角成立，对另一些角不成立；解这个方程就是找出使它成立的角。但$\sin^2\theta + \cos^2\theta = 1$对你试的**每个**角都成立：$\theta = 30^\circ$时得$\dfrac14 + \dfrac34 = 1$，$\theta = 200^\circ$时得$0.117\ldots + 0.883\ldots = 1$。这样的式子叫做**恒等式**，恒等式是三角代数的工具。它们让我们把一个式子换成另一个更便于处理的式子，不用计算器就能由一个三角函数值求出另一个，并把难解的方程化为能解的方程。

恒等式对于三角学，就像$a(b + c) = ab + ac$这样的代数法则对于普通的式子：它们从不改变任何东西的值，只改变它的形式，而选择正确的形式就是技巧的主要部分。几乎所有的恒等式都源于单位圆的两个事实。这一课证明这两个基本恒等式（同角三角函数的基本关系），引入三个新函数——正割、余割和余切——以及它们的恒等式，并说明如何证明一个给定的恒等式成立。

## 恒等式

::: definition 恒等式 {#def-identity}
对于使两边都有意义的每个变量值都成立的等式，叫做**恒等式**。为了强调一个等式是恒等式，可以用$\equiv$（“恒等于”）代替$=$。
:::

例如，$(x + 1)^2 \equiv x^2 + 2x + 1$是恒等式，而$(x + 1)^2 = 4$是只有两个解的方程。要说明某个式子**不是**恒等式，一个反例就够了；要说明它**是**恒等式，需要一个对所有值都适用的证明。

试几个值仍然是好习惯。它不能证明恒等式，但能迅速揭露错误的恒等式，也是检查代数运算的简便方法。选一个不特殊的角，例如$\theta = 20^\circ$，这样不太可能出现偶然的巧合：在$\theta = 0^\circ$或$45^\circ$处，许多不同的式子恰好取相同的值。

::: example 是不是恒等式？ {#ex-test}
判断下列各式是否为恒等式：(a) $\sin 2\theta \equiv 2\sin\theta$；(b) $\cos^2\theta - \sin^2\theta \equiv 1 - 2\sin^2\theta$。
::: solution
(a) 试$\theta = 90^\circ$：左边是$\sin 180^\circ = 0$，右边是$2\sin 90^\circ = 2$。一个反例就够了：这**不是**恒等式。正弦函数不允许把因数提到括号外面，正如$\sqrt{4x}$不等于$4\sqrt{x}$。

(b) 试$\theta = 20^\circ$：两边都等于$0.766\ldots$，这提示它是恒等式，但什么也没有证明。证明：把左边的$\cos^2\theta$换成$1 - \sin^2\theta$，得到$1 - \sin^2\theta - \sin^2\theta = 1 - 2\sin^2\theta$，即右边。所以 (b) **是**恒等式。（两边都等于$\cos 2\theta$，[[trigonometry/addition-formulae]]将说明这一点。）
:::
:::

## 两个基本恒等式

::: theorem 商数关系 {#thm-tan}
对每个满足$\cos\theta \ne 0$的角$\theta$，

$$
\tan\theta \equiv \frac{\sin\theta}{\cos\theta}.
$$ {#eq-tan}
:::

::: proof
对任意角，这就是[[trigonometry/trig-graphs#def-unit-circle]]中$\tan\theta$的定义。它也与直角三角形中的定义一致：对锐角，

$$
\frac{\sin\theta}{\cos\theta} = \frac{\text{对边}/\text{斜边}}{\text{邻边}/\text{斜边}} = \frac{\text{对边}}{\text{邻边}} = \tan\theta,
$$

因为斜边约掉了。
:::

::: theorem 平方关系 {#thm-pythagorean}
对每个角$\theta$，

$$
\sin^2\theta + \cos^2\theta \equiv 1.
$$ {#eq-pythagorean}
:::

::: proof
点$P = (\cos\theta, \sin\theta)$在单位圆上，到原点的距离是$1$。由勾股定理（两点间距离公式），$\cos^2\theta + \sin^2\theta = OP^2 = 1$。
:::

对锐角还有更直接的图景。在斜边为$1$的直角三角形中，对边是$\sin\theta$，邻边是$\cos\theta$，所以这个恒等式逐字逐句就是这个三角形的勾股定理。斜边为$h$时，两条直角边是$h\sin\theta$和$h\cos\theta$，勾股定理给出$h^2\sin^2\theta + h^2\cos^2\theta = h^2$；除以$h^2$又得到这个恒等式。这就是它在英语中被称为“毕达哥拉斯恒等式”的原因，也是它成为三角学中使用最多的事实的原因。

::: widget plot
f: sin(x)^2; cos(x)^2; sin(x)^2 + cos(x)^2
x: -2pi, 2pi
y: -0.2, 1.4
piticks: true
labels: y = \sin^2 x; y = \cos^2 x; y = \sin^2 x + \cos^2 x
caption: $\sin^2 x$和$\cos^2 x$的图象（这里$x$以弧度为单位）关于直线$y = \tfrac12$互为镜像。一个上升多少，另一个就恰好下降多少，所以它们的和是常数直线$y = 1$。
:::

::: remark 记号
$\sin^2\theta$表示$(\sin\theta)^2$，即正弦的平方；它**不**表示$\sin(\theta^2)$或$\sin(\sin\theta)$。任何正整数次幂都一样：$\cos^3\theta = (\cos\theta)^3$。指数$-1$是例外：$\sin^{-1}x$表示反正弦，而不是$\dfrac{1}{\sin x}$。
:::

平方关系有两个有用的变形：

$$
\sin^2\theta \equiv 1 - \cos^2\theta, \qquad \cos^2\theta \equiv 1 - \sin^2\theta.
$$

::: warning 两项中的角必须相同
这个恒等式要求两项中的角**相同**：$\sin^2 3x + \cos^2 3x = 1$成立，但$\sin^2 2x + \cos^2 x$一般不等于$1$（在$x = 45^\circ$处它等于$1 + \dfrac12$）。另外，$\sin^2\theta + \cos^2\theta = 1$并不意味着$\sin\theta + \cos\theta = 1$：平方不能对和拆开。在$\theta = 45^\circ$处，$\sin\theta + \cos\theta = \sqrt2$。
:::

利用它们可以由一个三角函数值求出另一个。开平方会给出两个符号，由象限决定哪个正确。

::: example 由一个值求另一个值 {#ex-ratio}
已知$\sin\theta = \dfrac35$，且$\theta$是钝角，求$\cos\theta$和$\tan\theta$的准确值。
::: solution
由[[#thm-pythagorean]]，$\cos^2\theta = 1 - \dfrac{9}{25} = \dfrac{16}{25}$，所以$\cos\theta = \pm\dfrac45$。钝角在第二象限，余弦在那里为负，所以$\cos\theta = -\dfrac45$。再由[[#thm-tan]]，

$$
\tan\theta = \frac{3/5}{-4/5} = -\frac34.
$$

画一个三边为$3$、$4$、$5$的三角形草图可以得到大小；象限给出符号。
:::
:::

::: quiz
如果$\cos\theta = \dfrac{5}{13}$，且$270^\circ < \theta < 360^\circ$，那么$\sin\theta$等于多少？
- [ ] $\dfrac{12}{13}$
- [x] $-\dfrac{12}{13}$
- [ ] $\dfrac{8}{13}$
- [ ] $-\dfrac{8}{13}$
::: solution
$\sin^2\theta = 1 - \dfrac{25}{169} = \dfrac{144}{169}$，所以$\sin\theta = \pm\dfrac{12}{13}$。在第四象限正弦为负：$\sin\theta = -\dfrac{12}{13}$。（$\dfrac{8}{13}$来自错误的$1 - \dfrac{5}{13}$，忘了平方。）
:::
:::

## 证明恒等式

要证明一个恒等式，从一边出发，利用代数运算和已知的恒等式一步步变形，直到得到另一边。以下几条建议会有帮助：

- 从较复杂的一边开始；它给你更多可以处理的东西。
- 如果卡住了，就把一切都用$\sin\theta$和$\cos\theta$表示。
- 寻找可以替换的$\sin^2\theta + \cos^2\theta$，或$1 - \sin^2\theta$和$1 - \cos^2\theta$。
- 运用普通的代数：通分、因式分解、平方差公式。

::: example 展开平方 {#ex-square}
证明$(\sin\theta + \cos\theta)^2 \equiv 1 + 2\sin\theta\cos\theta$。
::: solution
从左边开始展开：

$$
\begin{aligned}
(\sin\theta + \cos\theta)^2 &\equiv \sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta \\
&\equiv (\sin^2\theta + \cos^2\theta) + 2\sin\theta\cos\theta \\
&\equiv 1 + 2\sin\theta\cos\theta,
\end{aligned}
$$

这就是右边。
:::
:::

::: example 一个分式 {#ex-fraction}
证明当$\sin\theta \ne 0$且$\cos\theta \ne 0$时，$\dfrac{1 - \cos^2\theta}{\sin\theta\cos\theta} \equiv \tan\theta$。
::: solution
在左边，把$1 - \cos^2\theta$换成$\sin^2\theta$，并约去一个因式$\sin\theta$：

$$
\frac{1 - \cos^2\theta}{\sin\theta\cos\theta} \equiv \frac{\sin^2\theta}{\sin\theta\cos\theta} \equiv \frac{\sin\theta}{\cos\theta} \equiv \tan\theta.
$$
:::
:::

恒等式不只用于证明。它们常常把含有几种不同函数的式子化成只含一种函数的式子，这样它的变化情况就一目了然了。

::: example 最大值和最小值 {#ex-range}
证明$3\sin^2\theta + 2\cos^2\theta$可以写成$2 + \sin^2\theta$，并由此求它的最大值和最小值。
::: solution
把$3\sin^2\theta$拆成$2\sin^2\theta + \sin^2\theta$：

$$
3\sin^2\theta + 2\cos^2\theta \equiv 2(\sin^2\theta + \cos^2\theta) + \sin^2\theta \equiv 2 + \sin^2\theta.
$$

由于$\sin\theta$取遍$-1$到$1$的所有值，它的平方$\sin^2\theta$取遍$0$到$1$的所有值。所以这个式子取遍从$2$（当$\sin\theta = 0$时，例如$\theta = 0^\circ$）到$3$（当$\sin\theta = \pm1$时，例如$\theta = 90^\circ$）的所有值。最大值是$3$，最小值是$2$。
:::
:::

::: warning 不要把要证的结论当作前提
证明不能一开始就写下要证的恒等式，然后“两边做同样的运算”直到出现某个正确的式子，比如$1 = 1$。不可逆的步骤——平方、乘以零——会把错误的式子变成正确的：由$1 = -1$，平方得$1 = 1$。只在一边上变形，或者把两边分别变形为同一个式子。
:::

::: remark 恒等式在哪里成立
大多数三角恒等式只在两边都有意义的地方成立。例如，$\dfrac{\sin\theta}{\tan\theta} \equiv \cos\theta$对每个使$\tan\theta$有定义且不为零的角都成立，但在$\theta = 0^\circ$处，左边是没有值的$\dfrac00$，而右边是$1$。左边的图象是在$90^\circ$的每个整数倍处有缺口的余弦曲线。在证明中，我们通常在开头把这样的限制说明一次，之后就不再操心；但当用恒等式来**解**方程时，落在被排除的角上的解必须舍去。
:::

## 正割、余割和余切

另外三个函数是前三个函数的倒数。它们可以少写一些字，并且在微积分中自然地出现。

::: definition 倒数函数 {#def-reciprocal}
在分母不为零的角处，

$$
\sec\theta = \frac{1}{\cos\theta}, \qquad \operatorname{cosec}\theta = \frac{1}{\sin\theta}, \qquad \cot\theta = \frac{1}{\tan\theta} = \frac{\cos\theta}{\sin\theta}.
$$

它们分别叫做$\theta$的**正割**、**余割**和**余切**。余割也写作$\csc\theta$（我国教材中常用这种写法）。
:::

为什么要给本可以写成分式的东西起新名字？一方面是为了少写字——$\sec^2 x$比$\dfrac{1}{\cos^2 x}$写起来快；另一方面是因为这些函数在微积分和几何中会单独出现，本节后面单位圆及其切线的图会说明这一点。一个记忆方法：中文名称中“正”和“余”正好互换——正割是余弦的倒数，余割是正弦的倒数，余切是正切的倒数（英语中则看名称的**第三个**字母：se**c**是$\dfrac{1}{\cos}$，co**s**ec是$\dfrac{1}{\sin}$，co**t**是$\dfrac{1}{\tan}$）。

由于是倒数，新函数的符号与原函数相同：$\cos\theta$为正的地方$\sec\theta$也为正，其余类推，所以[[trigonometry/trig-graphs]]中各象限的符号规律（“一全正，二正弦，三正切，四余弦”）仍然适用。每个新函数恰好在它的“搭档”为零的地方没有定义：$\sec\theta$在$\cos\theta = 0$处，$\operatorname{cosec}\theta$和$\cot\theta$在$\sin\theta = 0$处。（在$\tan\theta$没有定义的$90^\circ$处，我们取$\cot 90^\circ = \dfrac{\cos 90^\circ}{\sin 90^\circ} = 0$。）

::: example 倒数函数的准确值 {#ex-recip-values}
求下列各值的准确值：(a) $\operatorname{cosec} 210^\circ$；(b) $\sec 135^\circ$；(c) $\cot 120^\circ$。
::: solution
(a) $\sin 210^\circ = -\sin 30^\circ = -\dfrac12$，所以$\operatorname{cosec} 210^\circ = -2$。

(b) $\cos 135^\circ = -\cos 45^\circ = -\dfrac{1}{\sqrt2}$，所以$\sec 135^\circ = -\sqrt2$。

(c) $\tan 120^\circ = -\tan 60^\circ = -\sqrt3$，所以$\cot 120^\circ = -\dfrac{1}{\sqrt3} = -\dfrac{\sqrt3}{3}$。

每种情况都是：用参考角和正确的符号求出普通函数的值，再取倒数。计算器没有 sec 键，所以求它们的数值也是这样做：在弧度制模式下，$\sec 1.3 = 1 \div \cos 1.3 \approx 3.738$。
:::
:::

它们的图象由原函数的图象得出。$\cos x = \pm1$的地方，$\sec x = \pm 1$；$\cos x$很小的地方，$\sec x$很大；$\cos x = 0$的地方，$\sec x$有竖直渐近线。所以$\sec x$的周期是$360^\circ$，值域是$y \le -1$或$y \ge 1$，渐近线为$x = 90^\circ + 180^\circ k$。$\operatorname{cosec} x$的图象是把$\sec x$的图象向右平移$90^\circ$，渐近线在$180^\circ$的整数倍处。$\cot x$的图象周期为$180^\circ$，渐近线在$180^\circ$的整数倍处，零点在$\tan x$的渐近线处。

::: widget plot
f: cos(x*pi/180); 1/cos(x*pi/180); 1/sin(x*pi/180)
x: -360, 360
y: -4, 4
labels: y = \cos x; y = \sec x; y = \operatorname{cosec} x
vlines: -270; -90; 90; 270
caption: $\sec x$（$x$以度为单位）与$\cos x$的图象对比：$\sec x$的每一支都在余弦曲线的波峰和波谷处与它相切，并在余弦为零的地方（虚线）趋向无穷。余割的图象形状相同，向右平移了$90^\circ$。
:::

::: theorem 正割和余割的恒等式 {#thm-sec}
对两边都有意义的每个角，

$$
1 + \tan^2\theta \equiv \sec^2\theta \qquad\text{，}\qquad 1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta.
$$ {#eq-sec}
:::

::: proof
把$\sin^2\theta + \cos^2\theta \equiv 1$除以$\cos^2\theta$（在$\cos\theta \ne 0$处可以这样做）：

$$
\frac{\sin^2\theta}{\cos^2\theta} + \frac{\cos^2\theta}{\cos^2\theta} \equiv \frac{1}{\cos^2\theta}, \qquad\text{即}\qquad \tan^2\theta + 1 \equiv \sec^2\theta.
$$

改为除以$\sin^2\theta$（在$\sin\theta \ne 0$处），就得到$1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta$。
:::

::: example 由正切求正割 {#ex-tan-sec}
已知$\tan\theta = 2$，且$180^\circ < \theta < 270^\circ$，求$\sec\theta$和$\sin\theta$的准确值。
::: solution
由[[#thm-sec]]，$\sec^2\theta = 1 + 4 = 5$，所以$\sec\theta = \pm\sqrt5$。在第三象限余弦为负，所以$\sec\theta$也为负：$\sec\theta = -\sqrt5$，$\cos\theta = -\dfrac{1}{\sqrt5}$。于是

$$
\sin\theta = \tan\theta\cos\theta = 2 \times \left(-\frac{1}{\sqrt5}\right) = -\frac{2}{\sqrt5} = -\frac{2\sqrt5}{5}.
$$

检验：$\sin^2\theta + \cos^2\theta = \dfrac45 + \dfrac15 = 1$。
:::
:::

::: example 用倒数函数证明 {#ex-sec-proof}
证明$\sec\theta - \cos\theta \equiv \sin\theta\tan\theta$。
::: solution
把左边用$\cos\theta$表示并通分：

$$
\sec\theta - \cos\theta \equiv \frac{1}{\cos\theta} - \cos\theta \equiv \frac{1 - \cos^2\theta}{\cos\theta} \equiv \frac{\sin^2\theta}{\cos\theta} \equiv \sin\theta \cdot \frac{\sin\theta}{\cos\theta} \equiv \sin\theta\tan\theta.
$$
:::
:::

::: example 两个分式 {#ex-two-fractions}
证明$\dfrac{\cos\theta}{1 - \sin\theta} - \dfrac{\cos\theta}{1 + \sin\theta} \equiv 2\tan\theta$。
::: solution
用公分母$(1 - \sin\theta)(1 + \sin\theta) = 1 - \sin^2\theta = \cos^2\theta$：

$$
\begin{aligned}
\frac{\cos\theta}{1 - \sin\theta} - \frac{\cos\theta}{1 + \sin\theta} &\equiv \frac{\cos\theta(1 + \sin\theta) - \cos\theta(1 - \sin\theta)}{1 - \sin^2\theta} \\
&\equiv \frac{2\sin\theta\cos\theta}{\cos^2\theta} \equiv \frac{2\sin\theta}{\cos\theta} \equiv 2\tan\theta.
\end{aligned}
$$

先用平方差公式$(1 - \sin\theta)(1 + \sin\theta) = 1 - \sin^2\theta$，再用平方关系，这个模式会一次又一次地出现。
:::
:::

::: example 正切加余切 {#ex-tan-cot}
证明$\tan\theta + \cot\theta \equiv \sec\theta\operatorname{cosec}\theta$。
::: solution
两边都看不出哪边更简单，所以把两边都用$\sin\theta$和$\cos\theta$表示。左边变为

$$
\frac{\sin\theta}{\cos\theta} + \frac{\cos\theta}{\sin\theta} \equiv \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta} \equiv \frac{1}{\sin\theta\cos\theta},
$$

右边也是$\dfrac{1}{\cos\theta} \cdot \dfrac{1}{\sin\theta} = \dfrac{1}{\sin\theta\cos\theta}$。两边都变成了同一个式子，所以只要$\sin\theta$和$\cos\theta$都不为零，这个恒等式就成立。把一切都化成正弦和余弦很少是最短的路，但它总是走得通。
:::
:::

::: example 化为一种函数 {#ex-one-function}
把$2\tan^2\theta - \sec\theta$只用$\sec\theta$表示。
::: solution
由[[#thm-sec]]，把$\tan^2\theta$换成$\sec^2\theta - 1$：

$$
2\tan^2\theta - \sec\theta \equiv 2(\sec^2\theta - 1) - \sec\theta \equiv 2\sec^2\theta - \sec\theta - 2.
$$

这是关于$\sec\theta$的二次式。像这样化为一种函数，是解$2\tan^2\theta - \sec\theta = 1$这类方程的第一步：它变成$2\sec^2\theta - \sec\theta - 3 = 0$，因式分解为$(2\sec\theta - 3)(\sec\theta + 1) = 0$。这类方程我们在[[trigonometry/trig-equations]]中解完。
:::
:::

::: quiz
哪个式子恒等于$\sec^2\theta - \tan^2\theta$？
- [x] $1$
- [ ] $0$
- [ ] $\cos^2\theta$
- [ ] $\sec^2\theta\,(1 - \sin\theta)$
::: solution
由$1 + \tan^2\theta \equiv \sec^2\theta$，减去$\tan^2\theta$，得$\sec^2\theta - \tan^2\theta \equiv 1$。
:::
:::

::: quiz
在$0^\circ$到$360^\circ$之间，$\sec\theta$在哪个角处没有定义？
- [ ] $0^\circ$
- [x] $270^\circ$
- [ ] $180^\circ$
- [ ] $45^\circ$
::: solution
$\sec\theta = \dfrac{1}{\cos\theta}$在$\cos\theta = 0$处没有定义，即在$90^\circ$和$270^\circ$处。在$0^\circ$和$180^\circ$处它等于$1$和$-1$；在那里没有定义的是$\operatorname{cosec}\theta$和$\cot\theta$。
:::
:::

::: intuition 一幅图中的恒等式
画出单位圆和切线$x = 1$。对锐角$\theta$，终边与圆交于$P = (\cos\theta, \sin\theta)$，与切线交于$T = (1, \tan\theta)$，$T$到原点的距离是$OT = \sec\theta$。设$A = (1, 0)$，三角形$OAT$在$A$处是直角，两条直角边为$1$和$\tan\theta$，斜边为$\sec\theta$：它的勾股定理恰好就是$1 + \tan^2\theta = \sec^2\theta$。名称就来源于这幅图：$\tan\theta$是沿圆的**切**线的长度，$\sec\theta$是沿一条与圆相**割**的直线的长度（拉丁语 *secare*，意为“切割”）。
:::

::: application 微积分和物理中的恒等式
人们经常用恒等式把式子化为可以求导或积分的形式：$\sin^2\theta$不好积分，但[[trigonometry/addition-formulae]]中的恒等式能把它化成容易积分的式子。在物理中，平方关系说明：在弹簧上振动的物体，其能量在动能和势能之间分配，总量保持不变——一份像$\cos^2$那样增大，另一份就像$\sin^2$那样减小。
:::

::: remark 用哪个恒等式？
证明卡住时，看看目标的一边含有什么。如果只含$\sin\theta$，就设法用$\cos^2\theta = 1 - \sin^2\theta$消去$\cos\theta$；如果含有$\sec\theta$和$\tan\theta$，很可能需要恒等式$1 + \tan^2\theta = \sec^2\theta$；如果含有$\operatorname{cosec}\theta$和$\cot\theta$，就用$1 + \cot^2\theta = \operatorname{cosec}^2\theta$。像$1 - \sin\theta$或$1 + \cos\theta$这样的分母，常常要乘以它的“搭档”$1 + \sin\theta$或$1 - \cos\theta$，构成平方差。把两边分别变形，直到它们在中间相遇，也是可以的，只要每一步本身都是恒等式。
:::

::: history
这六个函数是逐渐开始使用的。印度和中世纪伊斯兰世界的天文学家使用正弦，以及用于计算影长的正切表和余切表。拉丁语名称 *tangens*（正切）和 *secans*（正割）是丹麦数学家托马斯·芬克（Thomas Fincke）在1583年的《圆的几何》（*Geometria rotundi*）中引入的。正割很快就有了实际用途：1599年前后，爱德华·赖特（Edward Wright）通过把正割累加起来，为墨卡托（Mercator）地图投影计算了“纬度渐长率”表，使海员可以在地图上把罗盘航线画成直线。
:::

## 后续内容

恒等式能把难解的方程化为容易的方程：在[[trigonometry/trig-equations]]中，像$2\cos^2 x + \sin x = 1$这样的方程，把$\cos^2 x$换成$1 - \sin^2 x$后，就成为关于$\sin x$的一元二次方程。[[trigonometry/addition-formulae]]增加了一族关于$\sin(A + B)$、$\cos 2A$等的新恒等式；在[[differentiation/exponentials-and-trig]]中，恒等式$1 + \tan^2 x = \sec^2 x$作为$\tan x$的导数出现。再往后，在积分中，恒等式是把式子改写成可积形式的主要工具，所以你在这里练就的选择恰当恒等式的熟练程度，会长期受益。

::: summary
- 恒等式对使两边都有意义的每个变量值都成立；记作$\equiv$。
- $\tan\theta \equiv \dfrac{\sin\theta}{\cos\theta}$，$\sin^2\theta + \cos^2\theta \equiv 1$（由单位圆得出）。
- 由一个三角函数值求另一个，用$\sin^2\theta + \cos^2\theta = 1$求大小，用象限定符号。
- $\sec\theta = \dfrac{1}{\cos\theta}$，$\operatorname{cosec}\theta = \dfrac{1}{\sin\theta}$，$\cot\theta = \dfrac{1}{\tan\theta}$。
- $1 + \tan^2\theta \equiv \sec^2\theta$，$1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta$。
- 证明恒等式时，从一边推到另一边；化为正弦和余弦，通分，并利用$1 - \sin^2\theta = \cos^2\theta$。
:::

## 习题

::: exercise 由正弦求余弦 {level=1 check="12/13"}
角$\theta$是锐角，$\sin\theta = \dfrac{5}{13}$。求$\cos\theta$的准确值。
::: solution
$\cos^2\theta = 1 - \dfrac{25}{169} = \dfrac{144}{169}$，锐角的余弦为正，所以$\cos\theta = \dfrac{12}{13}$。
:::
:::

::: exercise 正割 {level=1 check="2"}
求$\sec 60^\circ$的准确值。
::: solution
$\sec 60^\circ = \dfrac{1}{\cos 60^\circ} = \dfrac{1}{1/2} = 2$。
:::
:::

::: exercise 余切和余割 {level=1 check="3"}
求$\cot 45^\circ + \operatorname{cosec} 30^\circ$的准确值。
::: solution
$\cot 45^\circ = \dfrac{1}{\tan 45^\circ} = 1$，$\operatorname{cosec} 30^\circ = \dfrac{1}{\sin 30^\circ} = 2$，所以和是$3$。
:::
:::

::: exercise 由正切求余弦 {level=2 check="-1/sqrt(5)"}
已知$\tan\theta = -2$，且$90^\circ < \theta < 180^\circ$，求$\cos\theta$的准确值。
::: solution
$\sec^2\theta = 1 + \tan^2\theta = 5$，所以$\cos^2\theta = \dfrac15$，$\cos\theta = \pm\dfrac{1}{\sqrt5}$。在第二象限余弦为负：$\cos\theta = -\dfrac{1}{\sqrt5} = -\dfrac{\sqrt5}{5}$。
:::
:::

::: exercise 平方差 {level=2}
证明$(1 - \sin\theta)(1 + \sin\theta) \equiv \cos^2\theta$，并推出在两边都有意义的地方$\dfrac{\cos\theta}{1 - \sin\theta} \equiv \dfrac{1 + \sin\theta}{\cos\theta}$。
::: solution
$(1 - \sin\theta)(1 + \sin\theta) \equiv 1 - \sin^2\theta \equiv \cos^2\theta$。在$\sin\theta \ne 1$且$\cos\theta \ne 0$处，把$(1 - \sin\theta)(1 + \sin\theta) \equiv \cos\theta \cdot \cos\theta$的两边都除以不为零的$(1 - \sin\theta)\cos\theta$：

$$
\frac{1 + \sin\theta}{\cos\theta} \equiv \frac{\cos\theta}{1 - \sin\theta}.
$$
:::
:::

::: exercise 一个乘积 {level=2 check="1"}
在有意义的角处，把$\sin\theta\cot\theta\sec\theta$尽可能化简。
::: solution
$\sin\theta \cdot \dfrac{\cos\theta}{\sin\theta} \cdot \dfrac{1}{\cos\theta} = 1$。这个式子恒等于$1$。
:::
:::

::: exercise 由余切求余割 {level=2 check="-5/4"}
已知$\cot\theta = \dfrac34$，且$\theta$是优角（在$180^\circ$与$360^\circ$之间），求$\operatorname{cosec}\theta$的准确值。
::: hint
用$1 + \cot^2\theta = \operatorname{cosec}^2\theta$，再确定象限。
:::
::: solution
$\operatorname{cosec}^2\theta = 1 + \dfrac{9}{16} = \dfrac{25}{16}$，所以$\operatorname{cosec}\theta = \pm\dfrac54$。余切为正，所以$\theta$在第一或第三象限；它是优角，所以在第三象限，正弦（因而余割）在那里为负。所以$\operatorname{cosec}\theta = -\dfrac54$，$\sin\theta = -\dfrac45$。
:::
:::

::: exercise 四次幂 {level=3}
证明$\sec^4\theta - \tan^4\theta \equiv 1 + 2\tan^2\theta$。
::: hint
左边是平方差。
:::
::: solution
因式分解，并利用[[#thm-sec]]中的$\sec^2\theta - \tan^2\theta \equiv 1$：

$$
\sec^4\theta - \tan^4\theta \equiv (\sec^2\theta - \tan^2\theta)(\sec^2\theta + \tan^2\theta) \equiv 1 \times (1 + \tan^2\theta + \tan^2\theta) \equiv 1 + 2\tan^2\theta.
$$

在第二个括号中，把$\sec^2\theta$换成了$1 + \tan^2\theta$。看出平方差，常常是证明含四次幂的恒等式的关键。
:::
:::

::: exercise 倒数相加 {level=3}
证明$\dfrac{1}{1 - \sin\theta} + \dfrac{1}{1 + \sin\theta} \equiv 2\sec^2\theta$。
::: hint
通分，并利用平方差公式。
:::
::: solution
$$
\frac{1}{1 - \sin\theta} + \frac{1}{1 + \sin\theta} \equiv \frac{(1 + \sin\theta) + (1 - \sin\theta)}{(1 - \sin\theta)(1 + \sin\theta)} \equiv \frac{2}{1 - \sin^2\theta} \equiv \frac{2}{\cos^2\theta} \equiv 2\sec^2\theta.
$$
:::
:::

::: exercise 由和求积 {level=3 check="0.22"}
已知$\sin\theta + \cos\theta = 1.2$，求$\sin\theta\cos\theta$的值。
::: hint
两边平方，并利用[[#ex-square]]。
:::
::: solution
平方得$(\sin\theta + \cos\theta)^2 = 1.44$。由[[#ex-square]]，左边是$1 + 2\sin\theta\cos\theta$，所以$2\sin\theta\cos\theta = 0.44$，$\sin\theta\cos\theta = 0.22$。
:::
:::

::: exercise 消去角 {level=3 check="1"}
一条曲线由$x = 3\sec\theta$和$y = 2\tan\theta$给出。求$\dfrac{x^2}{9} - \dfrac{y^2}{4}$的值，并由此写出不含$\theta$的曲线方程。
::: hint
把$\sec\theta$和$\tan\theta$用$x$和$y$表示，再利用[[#thm-sec]]。
:::
::: solution
$\sec\theta = \dfrac{x}{3}$，$\tan\theta = \dfrac{y}{2}$。由[[#thm-sec]]，$\sec^2\theta - \tan^2\theta = 1$，所以

$$
\frac{x^2}{9} - \frac{y^2}{4} = 1.
$$

对每个$\theta$，这个值都是$1$，这就是曲线的方程（一条双曲线）。
:::
:::
