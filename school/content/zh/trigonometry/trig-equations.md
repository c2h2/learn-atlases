港口的水深随潮汐涨落。一条船至少需要$7.5$ m深的水才能出港；它什么时候能走？把潮汐看作正弦波的模型，会把这个问题变成像$6 + 2\sin(30t)^\circ = 7.5$这样的方程。与一次方程不同，它有许多解——每个周期一个或两个——因为潮水一次又一次地回来。

计算器的$\sin^{-1}$键只给出其中一个解。这一课说明如何利用[[trigonometry/trig-graphs]]中图象的对称性，求出三角方程在给定区间内的**所有**解（即已知三角函数值求角），再说明如何处理倍角、关于$\sin x$或$\cos x$的一元二次方程，以及需要先用[[trigonometry/trig-identities]]中的恒等式变形的方程。

## 主值

函数$\sin x$不是一一对应的：许多角的正弦相同。为了得到反函数，我们把角限制在一个区间上，使函数在这个区间上每个值恰好取一次，并且取遍它的所有值。

::: definition 反三角函数与主值 {#def-principal}
对$-1 \le k \le 1$，**反正弦**$\arcsin k$（也写作$\sin^{-1}k$）是满足$\sin\alpha = k$且$-90^\circ \le \alpha \le 90^\circ$（用弧度表示为$-\dfrac{\pi}{2} \le \alpha \le \dfrac{\pi}{2}$）的角$\alpha$。

**反余弦**$\arccos k$是满足$\cos\alpha = k$且$0^\circ \le \alpha \le 180^\circ$（$0 \le \alpha \le \pi$）的角$\alpha$。

对每个实数$k$，**反正切**$\arctan k$是满足$\tan\alpha = k$且$-90^\circ < \alpha < 90^\circ$（$-\dfrac{\pi}{2} < \alpha < \dfrac{\pi}{2}$）的角$\alpha$。

反函数给出的值叫做**主值**；它就是计算器显示的值。
:::

选择这些区间，是为了让图象在区间上单调递增或单调递减，并且恰好经过每个可能的值一次：正弦和正切取$0^\circ$附近的区间，余弦取从$0^\circ$处的最大值到$180^\circ$处的最小值这一段。例如，$\arcsin(-0.5) = -30^\circ$，$\arccos(-0.5) = 120^\circ$，$\arctan(-1) = -45^\circ$。正弦或正切的值为负时，主值为负；余弦的值为负时，主值是钝角。

::: warning 根本没有解
$\sin x = 1.3$和$\cos x = -2$都没有解，因为正弦和余弦的值从不超出$-1$到$1$的范围；计算器会报错。相反，正切能取每个值，所以$\tan x = k$总有解。解方程前，先检查这个值是否可能——在较长的问题中间出现$\sin x = 1.3$这样的结果，通常意味着这一支解应当舍去，而不是你算错了。
:::

## 所有的解

一旦知道一个解，单位圆的对称性就给出所有其他的解。

::: theorem 正弦、余弦或正切相同的所有角 {#thm-general}
设$\alpha$是任意角。那么，对整数$n$：

- $\sin x = \sin\alpha$当且仅当$x = \alpha + 360^\circ n$或$x = 180^\circ - \alpha + 360^\circ n$；
- $\cos x = \cos\alpha$当且仅当$x = \alpha + 360^\circ n$或$x = -\alpha + 360^\circ n$；
- $\tan x = \tan\alpha$当且仅当$x = \alpha + 180^\circ n$。

用弧度表示时，把$360^\circ$换成$2\pi$，把$180^\circ$换成$\pi$。
:::

::: proof
考虑单位圆。如果$\sin x = \sin\alpha = k$，那么$x$和$\alpha$对应的点都在水平直线$y = k$上。这条直线与圆至多交于两点，它们关于$y$轴对称；由[[trigonometry/trig-graphs#thm-related]]，$\alpha$对应的点关于$y$轴的对称点是$180^\circ - \alpha$对应的点。两个角对应同一个点，当且仅当它们相差$360^\circ$的整数倍。所以$x$是$\alpha$或$180^\circ - \alpha$，至多相差$360^\circ$的整数倍；反过来，每个这样的角的正弦都是$k$。

对于余弦，这些点在竖直直线$x = k$上；它们关于$x$轴对称，是$\alpha$和$-\alpha$对应的点。

对于正切，$x$和$\alpha$对应的点在过原点、斜率为$\tan\alpha$的同一条直线上。这条直线与圆交于两个相对的点，即$\alpha$和$\alpha + 180^\circ$对应的点；给每个角加上$360^\circ$的整数倍，恰好得到所有的角$\alpha + 180^\circ n$。
:::

::: definition 通解 {#def-general}
三角方程的**通解**是列出所有解的公式，通常以整数$n$为参数。由[[#thm-general]]，$\sin x = \dfrac12$的通解是$x = 30^\circ + 360^\circ n$或$x = 150^\circ + 360^\circ n$，$n = 0, \pm1, \pm2, \ldots$。**在某个区间内**的解，就是通解中落在这个区间里的那些值。
:::

::: widget unitcircle
angle: pi/6
show: sin
caption: 从$30^\circ$（即$\frac{\pi}{6}$）出发，这里$\sin\theta = \frac12$。拖动点绕圆转动，找出高度相同的另一个位置：它是关于$y$轴的对称点，在$150^\circ$处。每再转$360^\circ$，都会回到这两个点之一。
:::

实际上，我们把这个定理当作解题步骤来用：

1. 用计算器（或特殊角的三角函数值）求出主值$\alpha$。
2. 求出同一个周期内的第二个值：正弦是$180^\circ - \alpha$，余弦是$-\alpha$（或$360^\circ - \alpha$）。正切每$180^\circ$只有一个值。
3. 反复加上或减去$360^\circ$（正切是$180^\circ$），保留区间内的每个值。

快速画出图象的草图，在给定的值处画一条水平线，就能看出应有几个解、大致在哪里，这能发现大多数错误。各象限的符号规律（“一全正，二正弦，三正切，四余弦”）是第二重检验：每个解所在的象限中，函数的符号必须与右边的值的符号相同。

::: widget plot
f: sin(x*pi/180)
x: -360, 720
y: -1.5, 1.5
hlines: 0.3
points: 17.46,0.3; 162.54,0.3; 377.46,0.3; 522.54,0.3; -197.46,0.3; -342.54,0.3
caption: 直线$y = 0.3$在正弦曲线的每个$360^\circ$周期内与它相交两次。主值是$17.5^\circ$；同一周期内与它配对的是$180^\circ - 17.5^\circ = 162.5^\circ$，其他每个解都与这两个之一相差$360^\circ$的整数倍。
:::

::: example 正弦方程 {#ex-sine}
解方程$\sin x = 0.3$（$0^\circ \le x \le 360^\circ$），精确到$0.1^\circ$。
::: solution
主值是$\alpha = \sin^{-1}(0.3) = 17.46^\circ$。同一周期内的另一个解是$180^\circ - 17.46^\circ = 162.54^\circ$。给任何一个加上$360^\circ$都会超出区间，所以解是$x = 17.5^\circ$和$x = 162.5^\circ$。两个解分别在第一、二象限，正弦在那里为正，符合象限符号规律。
:::
:::

::: example 余弦方程 {#ex-cosine}
解方程$\cos x = -0.4$（$-180^\circ \le x \le 180^\circ$）。
::: solution
主值是$\alpha = \cos^{-1}(-0.4) = 113.58^\circ$。第二个值是$-\alpha = -113.58^\circ$。两个都在区间内，加上或减去$360^\circ$都会超出区间。解是$x = \pm 113.6^\circ$（精确到$0.1^\circ$）。检验：余弦在第二、三象限为负，而$-113.6^\circ$与$246.4^\circ$终边相同，在第三象限。
:::
:::

::: example 正切方程 {#ex-tangent}
解方程$\tan x = -2$（$0^\circ \le x \le 360^\circ$）。
::: solution
主值是$\tan^{-1}(-2) = -63.43^\circ$，在区间外。正切每$180^\circ$重复一次，所以加上$180^\circ$得$116.57^\circ$，再加一次得$296.57^\circ$。再加$180^\circ$就会超出区间。解是$x = 116.6^\circ$和$x = 296.6^\circ$——在第二、四象限，正切在那里为负。
:::
:::

::: quiz
$\cos x = 0.8$在$0^\circ \le x \le 720^\circ$内有几个解？
- [ ] $2$
- [x] $4$
- [ ] $1$
- [ ] $8$
::: solution
这个区间包含两个完整的$360^\circ$周期，在每个周期内，直线$y = 0.8$与余弦曲线相交两次。解是$36.9^\circ$、$323.1^\circ$、$396.9^\circ$和$683.1^\circ$。
:::
:::

## 倍角与平移的角

对于$\sin 2x = k$或$\cos(x - 30^\circ) = k$这样的方程，窍门是先把整个括号当作未知数来解。把括号记作$u$，算出$u$变化的区间，求出$u$在这个区间内的所有解，然后再换回$x$。

::: example 二倍角 {#ex-double}
解方程$\sin 2x = \dfrac{\sqrt3}{2}$（$0^\circ \le x \le 360^\circ$）。
::: solution
设$u = 2x$。当$x$从$0^\circ$变到$360^\circ$时，$u$从$0^\circ$变到$720^\circ$，即两个完整的周期。主值是$u = 60^\circ$，与它配对的是$180^\circ - 60^\circ = 120^\circ$。加上$360^\circ$得$420^\circ$和$480^\circ$。所以

$$
u = 60^\circ, 120^\circ, 420^\circ, 480^\circ \quad\Longrightarrow\quad x = 30^\circ, 60^\circ, 210^\circ, 240^\circ.
$$

$\sin 2x$的图象周期是$180^\circ$，所以在这个区间内有两个波，每个波给出两个解：共四个。
:::
:::

::: warning 先变换区间
常见的错误是只在$0^\circ \le u \le 360^\circ$内解$\sin u = \dfrac{\sqrt3}{2}$，得到$u = 60^\circ, 120^\circ$，除以2，就以两个答案结束。一半的解丢掉了。一定要让区间和角一起变换：如果$u = 2x$，$u$的区间就长一倍；如果$u = \dfrac{x}{2}$，就短一半。
:::

事先数出周期的个数，就知道要找几个答案，这在考试中是很有价值的检验。

::: theorem 数解的个数 {#thm-count}
设$b$是正整数，$-1 < k < 1$。那么方程$\sin(bx) = k$在$0^\circ \le x < 360^\circ$内恰有$2b$个解，$\cos(bx) = k$也是如此。对任意实数$k$，方程$\tan(bx) = k$在同一区间内恰有$2b$个解。
:::

::: proof
令$u = bx$。当$x$取遍$0^\circ \le x < 360^\circ$时，$u$取遍$0^\circ \le u < 360^\circ b$，恰好是$\sin$的$b$个完整周期，每个形如$360^\circ m \le u < 360^\circ(m + 1)$。由[[#thm-general]]，在一个周期内，$-1 < k < 1$时$\sin u = k$恰有两个解：角$\alpha$和$180^\circ - \alpha$不同，因为$\alpha = 90^\circ$需要$k = 1$。所以$u$有$2b$个解，每个给出一个$x = \dfrac{u}{b}$。余弦的论证相同（这里$\alpha$和$-\alpha$不同，因为$k \ne \pm1$）。对于正切，每个$180^\circ$的周期内有一个解，而$u$的区间包含$2b$个这样的周期。
:::

当$k = \pm1$时，每个周期内的两个解合并为一个（直线恰好与波峰或波谷相切），所以只有$b$个解。如果区间不是整数个周期，或者是像$x - 30^\circ$这样平移的角，就改为画草图来数。

::: example 平移的角 {#ex-shift}
解方程$\cos(x - 30^\circ) = \dfrac12$（$0^\circ \le x \le 360^\circ$）。
::: solution
设$u = x - 30^\circ$，则$-30^\circ \le u \le 330^\circ$。主值是$u = 60^\circ$，另一个值$-60^\circ$在区间外；但$-60^\circ + 360^\circ = 300^\circ$在区间内。所以$u = 60^\circ$或$300^\circ$，由$x = u + 30^\circ$得

$$
x = 90^\circ \quad\text{或}\quad x = 330^\circ.
$$
:::
:::

::: example 弧度制下的方程 {#ex-radians}
解方程$\tan 3x = 1$（$0 \le x \le \pi$），给出准确答案。
::: solution
设$u = 3x$，则$0 \le u \le 3\pi$。主值是$u = \dfrac{\pi}{4}$，正切每隔$\pi$重复一次：$u = \dfrac{\pi}{4}, \dfrac{5\pi}{4}, \dfrac{9\pi}{4}$（下一个$\dfrac{13\pi}{4}$大于$3\pi$）。除以$3$，

$$
x = \frac{\pi}{12}, \quad \frac{5\pi}{12}, \quad \frac{3\pi}{4}.
$$
:::
:::

::: remark 准确值还是近似值？
当右边的值是特殊值$0$、$\pm\dfrac12$、$\pm\dfrac{\sqrt2}{2}$、$\pm\dfrac{\sqrt3}{2}$、$\pm1$（正切还有$\pm\sqrt3$、$\pm\dfrac{\sqrt3}{3}$）之一时，解是准确的，考题通常要求写成准确形式——用弧度时写成$\pi$的倍数。否则按要求的精确度给出小数，但在最后一步之前保持计算器的完整精度：在[[#ex-sine]]中，配对的解$180^\circ - 17.4576\ldots^\circ$应在取近似之前计算，而不是用取近似后的$17.5^\circ$来算。
:::

## 一元二次方程

有些方程是伪装的一元二次方程。设$s = \sin x$，方程$2\sin^2 x - \sin x - 1 = 0$就是$2s^2 - s - 1 = 0$，可以像[[quadratics/solving-quadratics]]中那样求解。每个根给出一个简单方程$\sin x = s$，照前面的方法求解；$[-1, 1]$之外的根舍去。

::: example 关于正弦的一元二次方程 {#ex-quadratic}
解方程$2\sin^2 x - \sin x - 1 = 0$（$0^\circ \le x \le 360^\circ$）。
::: solution
因式分解：$(2\sin x + 1)(\sin x - 1) = 0$，所以$\sin x = -\dfrac12$或$\sin x = 1$。

- 由$\sin x = 1$得$x = 90^\circ$。
- $\sin x = -\dfrac12$：主值是$-30^\circ$，在区间外。第二个值是$180^\circ - (-30^\circ) = 210^\circ$，还有$-30^\circ + 360^\circ = 330^\circ$。

解是$x = 90^\circ, 210^\circ, 330^\circ$。
:::
:::

当方程中同时有$\sin x$和$\cos x$时，常常可以用恒等式把它化为只含一种函数：有平方时用$\cos^2 x = 1 - \sin^2 x$（或反过来）；有一次的正弦和一次的余弦时用$\dfrac{\sin x}{\cos x} = \tan x$。

::: example 利用平方关系 {#ex-pythag}
解方程$2\cos^2 x + \sin x = 1$（$0^\circ \le x \le 360^\circ$）。
::: solution
把$\cos^2 x$换成$1 - \sin^2 x$：

$$
2(1 - \sin^2 x) + \sin x = 1 \quad\Longrightarrow\quad 2\sin^2 x - \sin x - 1 = 0.
$$

这就是[[#ex-quadratic]]中的方程，解是$x = 90^\circ, 210^\circ, 330^\circ$。
:::
:::

::: example 利用商数关系 {#ex-tan-identity}
解方程$\sin x = \sqrt3\cos x$（$0^\circ \le x \le 360^\circ$）。
::: solution
如果$\cos x = 0$，那么$\sin x = \pm1$，方程就成了$\pm1 = 0$，不成立；所以任何解都有$\cos x \ne 0$，可以两边除以它：$\tan x = \sqrt3$。主值是$60^\circ$，加上$180^\circ$得$240^\circ$。解是$x = 60^\circ$和$x = 240^\circ$。
:::
:::

::: example 倒数函数 {#ex-sec}
解方程$2\tan^2\theta - \sec\theta = 1$（$0^\circ \le \theta \le 360^\circ$），需要时精确到$0.1^\circ$。
::: solution
像[[trigonometry/trig-identities#ex-one-function]]中那样，把$\tan^2\theta$换成$\sec^2\theta - 1$，得$2\sec^2\theta - \sec\theta - 3 = 0$，即$(2\sec\theta - 3)(\sec\theta + 1) = 0$。

- $\sec\theta = -1$即$\cos\theta = -1$，所以$\theta = 180^\circ$。
- $\sec\theta = \dfrac32$即$\cos\theta = \dfrac23$，所以$\theta = 48.2^\circ$或$\theta = 360^\circ - 48.2^\circ = 311.8^\circ$。

解是$\theta = 48.2^\circ, 180^\circ, 311.8^\circ$。
:::
:::

::: warning 绝不要除以可能为零的式子
解$\sin x\cos x = \sin x$时，很容易想两边除以$\sin x$，得到$\cos x = 1$。但这会丢掉所有$\sin x = 0$的解。应该把所有项移到一边再因式分解：$\sin x(\cos x - 1) = 0$，所以$\sin x = 0$或$\cos x = 1$。在$0^\circ \le x \le 360^\circ$内，这给出$x = 0^\circ, 180^\circ, 360^\circ$——这里第二个因式没有带来新的解，但第一个因式给出了$180^\circ$，而相除会把它丢掉。只有像[[#ex-tan-identity]]中那样，已经检验过除式不可能为零时，相除才是安全的。
:::

::: quiz
在$\cos x \ne 0$的角处，哪个方程与$3\sin^2 x = \cos^2 x$等价？
- [x] $\tan^2 x = \dfrac13$
- [ ] $\tan x = 3$
- [ ] $\sin x = \dfrac13$
- [ ] $\tan^2 x = 3$
::: solution
两边除以$3\cos^2 x$：$\dfrac{\sin^2 x}{\cos^2 x} = \dfrac13$，所以$\tan^2 x = \dfrac13$，$\tan x = \pm\dfrac{1}{\sqrt3}$。（如果$\cos x = 0$，那么$\sin^2 x = 1$，方程变成$3 = 0$，所以没有丢解。）
:::
:::

::: intuition 代入检验
三角方程很容易检验：用计算器把每个答案代回原方程。例如在[[#ex-sec]]中，$\theta = 311.8^\circ$给出$\tan^2\theta \approx 1.25$和$\sec\theta \approx 1.5$，而$2 \times 1.25 - 1.5 = 1$，符合要求。这能发现象限搞错造成的符号错误、区间太短造成的丢解，以及使分母为零的“解”。对照草图检验则能发现相反的错误——漏掉的解：数一数图象上的交点个数，与你列出的解的个数比较。两种检验合起来只需一分钟，几乎能找出所有错误。
:::

::: application 船什么时候能出港？
回到港口。如果午夜后$t$小时的水深是$d = 6 + 2\sin(30t)^\circ$，那么当$d \ge 7.5$，即$\sin(30t)^\circ \ge 0.75$时，船可以出港。方程$\sin u = 0.75$在第一个周期内的解是$u = 48.6^\circ$和$u = 131.4^\circ$，所以$30t$必须在它们之间：$1.62 \le t \le 4.38$。船可以在凌晨大约1:37到4:23之间出港，$12$小时后又可以，因为这个模型的周期是$12$小时。港务长发布的潮汐表，正是建立在这类计算（以及更好的模型）之上的。
:::

::: history
早在有人用符号写出三角方程之前，正弦表就被用来解决天文学问题了。求未知的角，就是倒过来查表，这正是今天$\sin^{-1}$键所做的事。如今反函数有两种记号：$\arcsin$和$\sin^{-1}$；后一种有与$\dfrac{1}{\sin}$混淆的风险，是约翰·赫歇尔（John Herschel）在1813年推广开来的。
:::

## 后续内容

这里的方法在后面的每个主题中都要用到：在[[trigonometry/addition-formulae]]中，解$\sin x + \cos x = 1$这样的方程时，先把左边写成一个正弦波；在微积分中，三角函数的驻点要通过解$\cos x - \sin x = 0$这样的方程来求，见[[differentiation/exponentials-and-trig]]。

::: summary
- $\arcsin$和$\arctan$给出$-90^\circ$到$90^\circ$之间的主值；$\arccos$给出$0^\circ$到$180^\circ$之间的值。
- 所有的解：由$\sin x = \sin\alpha$得$\alpha$和$180^\circ - \alpha$；由$\cos x = \cos\alpha$得$\pm\alpha$；再加上$360^\circ$的整数倍。对于$\tan$，加上$180^\circ$的整数倍。
- 画出图象的草图，看看应有几个解。
- 对于$\sin(bx + c) = k$，在变换后的区间内解$u = bx + c$，再换回$x$。
- 关于$\sin x$或$\cos x$的一元二次方程：因式分解，舍去$[-1, 1]$之外的根，逐个解每个因式。
- 用恒等式化为一种函数；用因式分解代替除以可能为零的式子。
:::

## 习题

::: exercise 正切方程 {level=1 check="225"}
解方程$\tan x = 1$（$180^\circ \le x \le 360^\circ$）。
::: solution
主值是$45^\circ$；正切每$180^\circ$重复一次，所以区间内的解是$45^\circ + 180^\circ = 225^\circ$。（下一个$405^\circ$太大了。）
:::
:::

::: exercise 正弦的最小值 {level=1 check="270"}
解方程$\sin x = -1$（$0^\circ \le x \le 360^\circ$）。
::: solution
由图象，正弦只在它的最小值点$x = 270^\circ$处达到$-1$。
:::
:::

::: exercise 余弦方程 {level=1}
解方程$\cos x = \dfrac12$（$0^\circ \le x \le 360^\circ$）。
::: answer
$x = 60^\circ$或$x = 300^\circ$。
:::
::: solution
主值是$60^\circ$。同一周期内的另一个值是$-60^\circ$，在区间外，但$-60^\circ + 360^\circ = 300^\circ$在区间内。所以$x = 60^\circ$或$x = 300^\circ$。
:::
:::

::: exercise 二倍角 {level=2}
解方程$\sin 2x = \dfrac12$（$0^\circ \le x \le 180^\circ$）。
::: answer
$x = 15^\circ$或$x = 75^\circ$。
:::
::: solution
设$u = 2x$，则$0^\circ \le u \le 360^\circ$。于是$u = 30^\circ$或$u = 180^\circ - 30^\circ = 150^\circ$，所以$x = 15^\circ$或$x = 75^\circ$。
:::
:::

::: exercise 数解的个数 {level=2 check="6"}
$\sin 3x = 0.2$在$0^\circ \le x \le 360^\circ$内有几个解？
::: solution
设$u = 3x$，$u$取遍$0^\circ \le u \le 1080^\circ$，即三个完整的周期。在每个周期内，$\sin u = 0.2$有两个解（因为$0 < 0.2 < 1$），并且没有解落在区间的端点上，所以共有$6$个解。
:::
:::

::: exercise 关于余弦的一元二次方程 {level=2}
解方程$2\cos^2 x - 3\cos x + 1 = 0$（$0^\circ \le x < 360^\circ$）。
::: answer
$x = 0^\circ, 60^\circ, 300^\circ$。
:::
::: solution
因式分解：$(2\cos x - 1)(\cos x - 1) = 0$，所以$\cos x = \dfrac12$或$\cos x = 1$。第一个给出$x = 60^\circ$或$300^\circ$；第二个给出$x = 0^\circ$（$360^\circ$被区间排除）。所以$x = 0^\circ, 60^\circ, 300^\circ$。
:::
:::

::: exercise 半角 {level=2}
解方程$\cos\dfrac{x}{2} = -\dfrac{\sqrt3}{2}$（$0^\circ \le x \le 720^\circ$）。
::: hint
设$u = \dfrac{x}{2}$。$u$在什么区间内变化？
:::
::: answer
$x = 300^\circ$或$x = 420^\circ$。
:::
::: solution
设$u = \dfrac{x}{2}$，则$0^\circ \le u \le 360^\circ$：角减半，区间也减半。主值是$u = \cos^{-1}\left(-\dfrac{\sqrt3}{2}\right) = 150^\circ$，同一周期内的另一个值是$-150^\circ + 360^\circ = 210^\circ$。乘以2，$x = 300^\circ$或$x = 420^\circ$。两个都在区间内；$\cos\dfrac{x}{2}$的图象周期是$720^\circ$，所以这个区间恰好包含一个周期和两个解。
:::
:::

::: exercise 先用恒等式 {level=3}
解方程$3\sin x = 2\cos^2 x$（$0 \le x \le 2\pi$），用弧度给出准确答案。
::: hint
替换$\cos^2 x$，使方程中只出现$\sin x$。
:::
::: answer
$x = \dfrac{\pi}{6}$或$x = \dfrac{5\pi}{6}$。
:::
::: solution
$3\sin x = 2(1 - \sin^2 x)$，所以$2\sin^2 x + 3\sin x - 2 = 0$，即$(2\sin x - 1)(\sin x + 2) = 0$。根$\sin x = -2$不可能。由$\sin x = \dfrac12$：$x = \dfrac{\pi}{6}$或$x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$。
:::
:::

::: exercise 不要相除 {level=3}
解方程$\tan x = 2\sin x$（$0^\circ \le x \le 360^\circ$）。
::: hint
写成$\tan x = \dfrac{\sin x}{\cos x}$，把所有项移到一边再因式分解。
:::
::: answer
$x = 0^\circ, 60^\circ, 180^\circ, 300^\circ, 360^\circ$。
:::
::: solution
$\dfrac{\sin x}{\cos x} = 2\sin x$。两边乘以$\cos x$（在$\tan x$有定义的地方$\cos x \ne 0$）：$\sin x = 2\sin x\cos x$，所以$\sin x(1 - 2\cos x) = 0$。

- $\sin x = 0$：$x = 0^\circ, 180^\circ, 360^\circ$。
- $\cos x = \dfrac12$：$x = 60^\circ, 300^\circ$。

这些解都不使$\cos x = 0$，所以都有效：$x = 0^\circ, 60^\circ, 180^\circ, 300^\circ, 360^\circ$。一开始就除以$\sin x$，会丢掉其中三个。
:::
:::

::: exercise 港口 {level=3 check="1.62"}
午夜后$t$小时港口的水深是$d = 6 + 2\sin(30t)^\circ$米。求午夜后水深第一次达到$7.5$ m的时刻（以小时为单位，保留$2$位小数）。
::: solution
$2\sin(30t)^\circ = 1.5$，所以$\sin(30t)^\circ = 0.75$。最小的正解是$30t = \sin^{-1}(0.75) = 48.59^\circ$，所以$t = \dfrac{48.59}{30} = 1.62$小时（约凌晨1:37）。
:::
:::
