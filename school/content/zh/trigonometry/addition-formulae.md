$\sin(A + B)$与$\sin A + \sin B$相同吗？试试$A = 30^\circ$，$B = 60^\circ$：左边是$\sin 90^\circ = 1$，右边是$\dfrac12 + \dfrac{\sqrt3}{2} \approx 1.37$。所以和的正弦不等于正弦的和。但确实**有**一个用$A$和$B$的正弦、余弦来表示$\sin(A + B)$的公式，它是数学中最有用的事实之一。

最初需要这类公式是为了编制表格：如果准确地知道$30^\circ$和$45^\circ$的正弦，和角公式根本不用测量就能给出$75^\circ$和$15^\circ$的正弦，反复使用就能由几个已知值填满整张表。今天它们主要用于代数和微积分，但思想是一样的——由已知的值和恒等式构造出新的值和新的恒等式。

这一课证明正弦、余弦和正切的**两角和与差的公式**，并由它们得出两类结果。**二倍角公式**用$\sin A$和$\cos A$表示$\sin 2A$和$\cos 2A$。而式子$a\sin x + b\cos x$——一个正弦波与一个余弦波之和——原来是一个单一的正弦波$R\sin(x + \alpha)$（**辅助角公式**），这使得求它的最大值和解相关的方程都变得容易。

## 两角和与差的公式

一切都建立在一个公式上：两角差的余弦公式。其他公式通过几次代换由它得出。下面的证明用两种不同方法计算同一段距离——一次用单位圆上两点的坐标，一次在把图形旋转、使其中一点落在$x$轴上之后——再令两个结果相等。比较同一个量的两种计算，是证明中最常用的思想之一；在[[trigonometry/sine-and-cosine-rules]]中证明正弦定理时已经出现过，那里三角形的面积被用三种方法计算。

::: theorem 两角差的余弦公式 {#thm-cos-diff}
对所有的角$A$和$B$，

$$
\cos(A - B) = \cos A\cos B + \sin A\sin B.
$$ {#eq-cos-diff}
:::

::: proof
取单位圆上的点$P = (\cos A, \sin A)$和$Q = (\cos B, \sin B)$。由两点间距离公式，

$$
\begin{aligned}
PQ^2 &= (\cos A - \cos B)^2 + (\sin A - \sin B)^2 \\
&= (\cos^2 A + \sin^2 A) + (\cos^2 B + \sin^2 B) - 2(\cos A\cos B + \sin A\sin B) \\
&= 2 - 2(\cos A\cos B + \sin A\sin B).
\end{aligned}
$$

现在把整个图形绕原点旋转$-B$。旋转不改变距离。它把$Q$移到角$B - B = 0$对应的点，即$(1, 0)$，把$P$移到$A - B$对应的点，即$\bigl(\cos(A - B), \sin(A - B)\bigr)$。所以又有

$$
PQ^2 = \bigl(\cos(A - B) - 1\bigr)^2 + \sin^2(A - B) = \cos^2(A - B) + \sin^2(A - B) - 2\cos(A - B) + 1 = 2 - 2\cos(A - B).
$$

两种计算描述的是同一段长度，所以结果必须相等。比较$PQ^2$的两个表达式，得$\cos(A - B) = \cos A\cos B + \sin A\sin B$。由于[[trigonometry/trig-graphs]]中的定义对每个角都适用，这个证明也对每个角都成立。
:::

::: theorem 两角和与差的公式 {#thm-addition}
对所有的角$A$和$B$，

$$
\begin{aligned}
\sin(A \pm B) &= \sin A\cos B \pm \cos A\sin B, \\
\cos(A \pm B) &= \cos A\cos B \mp \sin A\sin B, \\
\tan(A \pm B) &= \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B},
\end{aligned}
$$

其中上面的符号一起取，下面的符号一起取；正切公式在所有正切都有定义的地方成立。
:::

::: proof
**两角和的余弦。**在[[#eq-cos-diff]]中把$B$换成$-B$，并利用$\cos(-B) = \cos B$，$\sin(-B) = -\sin B$：

$$
\cos(A + B) = \cos A\cos B - \sin A\sin B.
$$

**正弦。**在[[#eq-cos-diff]]中取$A = 90^\circ$：对每个角$B$，$\cos(90^\circ - B) = 0 \cdot \cos B + 1 \cdot \sin B = \sin B$，同样$\sin(90^\circ - B) = \cos B$（把第一个事实用于$90^\circ - B$）。于是

$$
\sin(A + B) = \cos\bigl((90^\circ - A) - B\bigr) = \cos(90^\circ - A)\cos B + \sin(90^\circ - A)\sin B = \sin A\cos B + \cos A\sin B.
$$

把$B$换成$-B$，得$\sin(A - B) = \sin A\cos B - \cos A\sin B$。

**正切。**用正弦公式除以余弦公式，再把分子和分母都除以$\cos A\cos B$：

$$
\tan(A + B) = \frac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B} = \frac{\tan A + \tan B}{1 - \tan A\tan B},
$$

把$B$换成$-B$（利用$\tan(-B) = -\tan B$），就得到差的公式。
:::

::: remark 正切公式何时失效
$\tan(A + B)$的公式的分母是$1 - \tan A\tan B$，当$\tan A\tan B = 1$时它为零。这恰好发生在$A + B$是$90^\circ$的奇数倍时——例如$A = 30^\circ$，$B = 60^\circ$，$\tan 30^\circ\tan 60^\circ = 1$——这时$\tan(A + B)$本身就没有定义，所以公式恰好在它应当失效的地方失效。同样，$\tan A\tan B = -1$是斜率为$\tan A$和$\tan B$的两条直线互相垂直的条件，见[[sequences-and-graphs/parallel-and-perpendicular]]；这时$\tan(A - B)$的公式分母为零，因为两条直线的夹角是$90^\circ$。
:::

::: warning 注意余弦公式中的符号
在$\cos(A + B) = \cos A\cos B - \sin A\sin B$中，中间的符号与括号里的符号**相反**；在正弦公式中则相同。一个快速的检验：在余弦公式中令$B = A$。$\cos(A - A) = \cos^2 A + \sin^2 A = 1 = \cos 0$，是对的；如果符号弄错了，就会得到$\cos^2 A - \sin^2 A$，它并不总等于$1$。
:::

::: example 准确值 {#ex-exact}
求$\sin 75^\circ$和$\tan 15^\circ$的准确值。
::: solution
写成$75^\circ = 45^\circ + 30^\circ$，并利用[[trigonometry/exact-values]]中的特殊角的三角函数值：

$$
\sin 75^\circ = \sin 45^\circ\cos 30^\circ + \cos 45^\circ\sin 30^\circ = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{\sqrt2}{2}\cdot\frac12 = \frac{\sqrt6 + \sqrt2}{4}.
$$

对于$\tan 15^\circ = \tan(45^\circ - 30^\circ)$：

$$
\tan 15^\circ = \frac{1 - \frac{1}{\sqrt3}}{1 + 1 \cdot \frac{1}{\sqrt3}} = \frac{\sqrt3 - 1}{\sqrt3 + 1} = \frac{(\sqrt3 - 1)^2}{(\sqrt3 + 1)(\sqrt3 - 1)} = \frac{4 - 2\sqrt3}{2} = 2 - \sqrt3,
$$

这里先把分子和分母都乘以$\sqrt3$，再分母有理化。
:::
:::

::: example 两个角的组合 {#ex-combine}
角$A$和$B$都是锐角，$\sin A = \dfrac35$，$\cos B = \dfrac{5}{13}$。求$\sin(A + B)$的准确值，并判断$A + B$是锐角还是钝角。
::: solution
由平方关系，因为两个角都是锐角，取正值：$\cos A = \dfrac45$，$\sin B = \dfrac{12}{13}$。于是

$$
\sin(A + B) = \frac35\cdot\frac{5}{13} + \frac45\cdot\frac{12}{13} = \frac{15 + 48}{65} = \frac{63}{65}.
$$

正弦不能告诉我们$A + B$是锐角还是钝角，但余弦能：

$$
\cos(A + B) = \frac45\cdot\frac{5}{13} - \frac35\cdot\frac{12}{13} = \frac{20 - 36}{65} = -\frac{16}{65} < 0,
$$

所以$A + B$是钝角。
:::
:::

::: quiz
哪个式子等于$\cos 50^\circ\cos 10^\circ - \sin 50^\circ\sin 10^\circ$？
- [ ] $\cos 40^\circ$
- [x] $\cos 60^\circ$
- [ ] $\sin 60^\circ$
- [ ] $\sin 40^\circ$
::: solution
这是$A = 50^\circ$、$B = 10^\circ$时$\cos(A + B)$的展开式，所以它等于$\cos 60^\circ = \dfrac12$。
:::
:::

::: example 含复合角的方程 {#ex-compound}
解方程$\sin(x + 30^\circ) = 2\cos x$（$0^\circ \le x \le 360^\circ$）。
::: solution
用准确值$\cos 30^\circ = \dfrac{\sqrt3}{2}$和$\sin 30^\circ = \dfrac12$展开左边：

$$
\frac{\sqrt3}{2}\sin x + \frac12\cos x = 2\cos x \quad\Longrightarrow\quad \frac{\sqrt3}{2}\sin x = \frac32\cos x \quad\Longrightarrow\quad \sqrt3\sin x = 3\cos x.
$$

如果$\cos x = 0$，就会迫使$\sin x = 0$，这是不可能的；所以可以两边除以$\sqrt3\cos x$：$\tan x = \dfrac{3}{\sqrt3} = \sqrt3$。因此$x = 60^\circ$或$x = 240^\circ$。检验：$\sin 90^\circ = 1 = 2\cos 60^\circ$。
:::
:::

两角和与差的公式也用来证明恒等式和化简式子。通常只需把两个括号都展开并合并同类项；技巧在于注意哪些项会抵消。

::: example 正弦与余弦的和 {#ex-sums}
(a) 证明$\sin(A + B) + \sin(A - B) \equiv 2\sin A\cos B$。

(b) 证明对每个$x$，$\cos(x + 60^\circ) + \cos(x - 60^\circ) = \cos x$。
::: solution
(a) 用[[#thm-addition]]把两项都展开：

$$
(\sin A\cos B + \cos A\sin B) + (\sin A\cos B - \cos A\sin B) \equiv 2\sin A\cos B,
$$

因为$\cos A\sin B$这两项抵消了。

(b) 同样，$\sin x\sin 60^\circ$这两项抵消，剩下$2\cos x\cos 60^\circ = 2 \cdot \dfrac12\cos x = \cos x$。

倒过来读，(a) 把正弦与余弦的**积**化成两个正弦的**和**。这在微积分中很有用，因为和比积容易积分得多；在音乐和无线电中也很有用，两个波的乘积听起来是两个分开的音。
:::
:::

::: intuition 一切的背后是旋转
把点绕原点旋转角$B$，会把单位圆上角$A$对应的点变为$A + B$对应的点。用坐标表示，旋转$B$把$(x, y)$变为$(x\cos B - y\sin B,\ x\sin B + y\cos B)$。把它用于$(\cos A, \sin A)$，新坐标恰好是$\cos A\cos B - \sin A\sin B$和$\sin A\cos B + \cos A\sin B$——正是$\cos(A + B)$和$\sin(A + B)$的和角公式的右边。所以两角和的公式不过是把旋转的公式写出来而已。
:::

::: remark 要牢记什么
考试的公式表通常会列出两角和与差的公式，但你应该熟练到不看就能用，并能由它们重新推出其他一切：二倍角公式（令$B = A$），$\cos 2A$的各种形式（利用$\sin^2 A + \cos^2 A = 1$），平方的公式（把$\cos 2A$变形），以及辅助角公式（展开并比较系数）。知道每个结论**如何**推导，比记住一串公式更有价值，因为它还告诉你公式何时适用，以及遇到没见过的变式时该怎么办。
:::

## 二倍角公式

在两角和的公式中令$B = A$，就得到角的二倍的公式。

::: theorem 二倍角公式 {#thm-double}
对每个角$A$，

$$
\begin{aligned}
\sin 2A &= 2\sin A\cos A, \\
\cos 2A &= \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A, \\
\tan 2A &= \frac{2\tan A}{1 - \tan^2 A},
\end{aligned}
$$

最后一个在两边都有意义的地方成立。
:::

::: proof
令$B = A$，由[[#thm-addition]]得$\sin 2A = \sin A\cos A + \cos A\sin A = 2\sin A\cos A$，$\cos 2A = \cos^2 A - \sin^2 A$，$\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$。$\cos 2A$的另两种形式，由把$\sin^2 A$换成$1 - \cos^2 A$，或把$\cos^2 A$换成$1 - \sin^2 A$得到。
:::

::: warning 角加倍，正弦并不加倍
$\sin 2A$不等于$2\sin A$：在$A = 60^\circ$处，$\sin 120^\circ = \dfrac{\sqrt3}{2}$，而$2\sin 60^\circ = \sqrt3$。$2\sin A$的图象是把正弦波向上拉伸到振幅$2$；$\sin 2A$的图象保持振幅$1$，但把波压缩到周期的一半。二者只在$\sin A = 0$处相等，那里两边都为零。
:::

$\cos 2A$的三种形式都有用：选只含你想要的那种函数的形式。在还含有$\sin x$的方程中，用$1 - 2\sin^2 x$；在含有$\cos x$的方程中，用$2\cos^2 x - 1$；这样结果就是关于一种函数的一元二次方程，像[[trigonometry/trig-equations]]中那样求解。把后两种形式变形，得

$$
\cos^2 A = \frac{1 + \cos 2A}{2}, \qquad \sin^2 A = \frac{1 - \cos 2A}{2},
$$ {#eq-squares}

它们把平方化为余弦的一次式（降幂公式）——这是在微积分中对$\sin^2 x$和$\cos^2 x$积分的关键。

::: widget plot
f: cos(2x); 1 - 2sin(x)^2; 2sin(x)cos(x)
x: -2pi, 2pi
y: -1.5, 1.5
piticks: true
labels: y = \cos 2x; y = 1 - 2\sin^2 x; y = 2\sin x\cos x
caption: $\cos 2x$和$1 - 2\sin^2 x$的图象完全重合：它们是同一个函数。第三条曲线$2\sin x\cos x$是$\sin 2x$的图象，一个周期只有通常一半的正弦波。
:::

::: example 运用二倍角公式 {#ex-double}
已知$\cos\theta = \dfrac13$，且$\theta$是锐角，求$\cos 2\theta$和$\sin 2\theta$的准确值。
::: solution
$\cos 2\theta = 2\cos^2\theta - 1 = \dfrac29 - 1 = -\dfrac79$。求$\sin 2\theta$需要$\sin\theta = \sqrt{1 - \dfrac19} = \dfrac{2\sqrt2}{3}$（$\theta$是锐角，取正值），所以

$$
\sin 2\theta = 2 \cdot \frac{2\sqrt2}{3} \cdot \frac13 = \frac{4\sqrt2}{9}.
$$

检验：$\left(-\dfrac79\right)^2 + \left(\dfrac{4\sqrt2}{9}\right)^2 = \dfrac{49 + 32}{81} = 1$。
:::
:::

::: example 含二倍角的方程 {#ex-double-eq}
解方程$\sin 2x = \cos x$（$0^\circ \le x \le 360^\circ$）。
::: solution
展开：$2\sin x\cos x = \cos x$。正如[[trigonometry/trig-equations]]所告诫的，不要除以$\cos x$；而要因式分解：

$$
\cos x(2\sin x - 1) = 0.
$$

由$\cos x = 0$得$x = 90^\circ, 270^\circ$。由$\sin x = \dfrac12$得$x = 30^\circ, 150^\circ$。所以$x = 30^\circ, 90^\circ, 150^\circ, 270^\circ$。
:::
:::

二倍角公式也可以倒过来用，由一个角求它的一半。由于$\cos 2A = 2\cos^2 A - 1$，知道一个角的余弦，就能求出半角的余弦，至多差一个符号。

::: example 半角 {#ex-half}
求$\cos 22.5^\circ$的准确值。
::: solution
在$\cos 2A = 2\cos^2 A - 1$中令$A = 22.5^\circ$：

$$
\cos 45^\circ = 2\cos^2 22.5^\circ - 1 \quad\Longrightarrow\quad \cos^2 22.5^\circ = \frac{1 + \frac{\sqrt2}{2}}{2} = \frac{2 + \sqrt2}{4}.
$$

这个角是锐角，所以余弦为正：$\cos 22.5^\circ = \dfrac{\sqrt{2 + \sqrt2}}{2} \approx 0.924$。再取一半，就会得到根号套根号再套根号的$\cos 11.25^\circ$；阿基米德（Archimedes）计算$\pi$和托勒密（Ptolemy）编制弦表时，用的正是这种反复取半的方法。
:::
:::

::: quiz
如果$\tan A = \dfrac12$，那么$\tan 2A$等于多少？
- [ ] $1$
- [x] $\dfrac43$
- [ ] $\dfrac14$
- [ ] $\dfrac23$
::: solution
$\tan 2A = \dfrac{2 \cdot \frac12}{1 - \frac14} = \dfrac{1}{3/4} = \dfrac43$。角加倍，正切并不加倍：$2\tan A = 1$是常见的错误答案。
:::
:::

## 两个波合成一个波

把周期相同的一个正弦波和一个余弦波相加，例如$3\sin x + 4\cos x$。画出它的图象，结果看起来像另一个正弦波，振幅更大，并且向旁边平移了。两角和的公式说明这完全正确。

::: theorem 辅助角公式 {#thm-r}
设$a > 0$和$b$是不全为零的常数。那么对每个$x$，

$$
a\sin x + b\cos x = R\sin(x + \alpha), \qquad\text{其中 } R = \sqrt{a^2 + b^2} \text{，} \tan\alpha = \frac{b}{a},\ -90^\circ < \alpha < 90^\circ.
$$ {#eq-r}
:::

::: proof
展开右边，$R\sin(x + \alpha) = R\cos\alpha\sin x + R\sin\alpha\cos x$。如果

$$
R\cos\alpha = a \qquad\text{且}\qquad R\sin\alpha = b,
$$

它对每个$x$都等于$a\sin x + b\cos x$。平方后相加，$R^2(\cos^2\alpha + \sin^2\alpha) = a^2 + b^2$，所以$R = \sqrt{a^2 + b^2}$（取$R > 0$）。相除，$\tan\alpha = \dfrac{b}{a}$。由于$a > 0$，$\cos\alpha = \dfrac{a}{R} > 0$，所以$\alpha$是$-90^\circ$与$90^\circ$之间具有这个正切的角，即$\alpha = \tan^{-1}\dfrac{b}{a}$；取这些值时两个方程都成立。
:::

$R\sin(x + \alpha)$的形式让我们一眼看清合成波的一切：它的振幅是$R$，周期与$\sin x$相同，它是把$R\sin x$的图象向左平移$\alpha$。在波的语言中，$\alpha$叫做**初相**。$R\sin(x + \alpha)$的最小值是$-R$，此时括号等于$270^\circ$（或$-90^\circ$）。同样的思想给出其他形式$R\sin(x - \alpha)$、$R\cos(x + \alpha)$和$R\cos(x - \alpha)$：展开所要求的形式，比较$\sin x$和$\cos x$的系数，像证明中那样求出$R$和$\alpha$。在每种形式中，都有$R = \sqrt{a^2 + b^2}$。

::: widget plot
f: a*sin(x) + b*cos(x); sqrt(a^2 + b^2)*sin(x + atan2(b, a))
x: -2pi, 2pi
y: -6, 6
piticks: true
sliders: a=3:0.5:5:0.5; b=4:-5:5:0.5
labels: y = a\sin x + b\cos x; y = R\sin(x + \alpha)
caption: 对每一组$a$和$b$，两条图象都重合：一个正弦波加一个余弦波是一个波，振幅为$R = \sqrt{a^2 + b^2}$。当$a = 3$，$b = 4$时，振幅是$5$。
:::

::: example 化为辅助角形式并求最大值 {#ex-r-form}
把$3\sin x + 4\cos x$写成$R\sin(x + \alpha)$的形式，其中$R > 0$，$0^\circ < \alpha < 90^\circ$。并由此求它的最大值，以及取得最大值的最小正数$x$。
::: solution
由[[#thm-r]]，$R = \sqrt{9 + 16} = 5$，$\tan\alpha = \dfrac43$，所以$\alpha = 53.13^\circ$：

$$
3\sin x + 4\cos x = 5\sin(x + 53.13^\circ).
$$

正弦至多是$1$，所以最大值是$5$，此时$x + 53.13^\circ = 90^\circ$，即$x = 36.87^\circ$（保留$2$位小数）。同样，最小值是$-5$，此时$x + 53.13^\circ = 270^\circ$，即$x = 216.87^\circ$，恰好晚半个周期。没有辅助角公式，求这些值需要用微积分；有了它，可以直接读出来。
:::
:::

::: example 用辅助角公式解方程 {#ex-r-solve}
解方程$3\sin x + 4\cos x = 2$（$0^\circ \le x \le 360^\circ$）。
::: solution
由[[#ex-r-form]]，方程就是$5\sin(x + 53.13^\circ) = 2$，所以$\sin u = 0.4$，其中$u = x + 53.13^\circ$，$53.13^\circ \le u \le 413.13^\circ$。主值$\sin^{-1}(0.4) = 23.58^\circ$在区间下方，但$23.58^\circ + 360^\circ = 383.58^\circ$在区间内；与之配对的$180^\circ - 23.58^\circ = 156.42^\circ$也在区间内。减去$53.13^\circ$，

$$
x = 103.3^\circ \quad\text{或}\quad x = 330.4^\circ \quad\text{（精确到0.1°）}.
$$

和往常一样，快速代入可以确认答案。代回检验：$3\sin 103.3^\circ + 4\cos 103.3^\circ \approx 2.92 - 0.92 = 2.00$。
:::
:::

::: example 弧度制下的余弦形式 {#ex-r-cos}
把$\sqrt3\cos x + \sin x$写成$R\cos(x - \alpha)$的形式，其中$R > 0$，$0 < \alpha < \dfrac{\pi}{2}$。并由此解方程$\sqrt3\cos x + \sin x = \sqrt2$（$0 \le x \le 2\pi$）。
::: solution
展开：$R\cos(x - \alpha) = R\cos\alpha\cos x + R\sin\alpha\sin x$。比较系数，$R\cos\alpha = \sqrt3$，$R\sin\alpha = 1$，所以$R = \sqrt{3 + 1} = 2$，$\tan\alpha = \dfrac{1}{\sqrt3}$，得$\alpha = \dfrac{\pi}{6}$。于是$\sqrt3\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{6}\right)$。

方程变为$\cos u = \dfrac{\sqrt2}{2}$，其中$u = x - \dfrac{\pi}{6}$，$-\dfrac{\pi}{6} \le u \le \dfrac{11\pi}{6}$。主值是$u = \dfrac{\pi}{4}$；与它配对的$-\dfrac{\pi}{4}$恰好在区间下方，但$-\dfrac{\pi}{4} + 2\pi = \dfrac{7\pi}{4}$在区间内。加上$\dfrac{\pi}{6}$：

$$
x = \frac{\pi}{4} + \frac{\pi}{6} = \frac{5\pi}{12} \qquad\text{或}\qquad x = \frac{7\pi}{4} + \frac{\pi}{6} = \frac{23\pi}{12}.
$$
:::
:::

::: warning 求对α
最常见的错误是把两个系数弄反，写成$\tan\alpha = \dfrac{a}{b}$而不是$\dfrac{b}{a}$。避免它的办法是绝不死记$\alpha$的公式：总是展开所要的形式，写出两个方程$R\cos\alpha = \ldots$和$R\sin\alpha = \ldots$，再用正弦的方程除以余弦的方程。还要检查符号：如果$R\cos\alpha$和$R\sin\alpha$都是正的，$\alpha$就是锐角。最后在$x = 0$处检验一下只需几秒钟：在[[#ex-r-cos]]中，$\sqrt3 \cdot 1 + 0 = \sqrt3$，而$2\cos\left(-\dfrac{\pi}{6}\right) = \sqrt3$。
:::

::: intuition 为什么两个波能合成一个
设想平面上的点$(a, b)$：它到原点的距离是$R = \sqrt{a^2 + b^2}$，它的方向与$x$轴所成的角是$\alpha$。式子$a\sin x + b\cos x$是$(a, b)$与$(\sin x, \cos x)$的数量积，后者是随$x$变化而转动的单位向量。当两个向量方向相同时，这个数量积最大，为$R$；方向相反时最小，为$-R$。所以这个和在$-R$与$R$之间振荡，就像一个振幅为$R$的正弦波。
:::

::: application 抛射体的射程
从地面以速度$v$、与水平方向成角$\theta$抛出一个球（忽略空气阻力），它落在$\dfrac{2v^2\sin\theta\cos\theta}{g}$远处，其中$g \approx 9.8$ m/s²——即水平速度$v\cos\theta$乘以飞行时间$\dfrac{2v\sin\theta}{g}$。由二倍角公式，这等于$\dfrac{v^2\sin 2\theta}{g}$，当$\sin 2\theta = 1$，即$\theta = 45^\circ$时最大。这个公式还说明，$30^\circ$和$60^\circ$的角给出相同的射程，因为$\sin 60^\circ = \sin 120^\circ$。
:::

::: application 信号的叠加
频率相同的两列声波或两个交流电相加，得到一个频率相同的波；辅助角公式给出它的振幅和初相。这就是为什么播放同一个音的两个扬声器，在有些地方相互加强，在另一些地方相互抵消（在两个波相差半个周期到达的地方，它们之和的振幅接近零），也是工程师用振幅和相位角描述交流电的原因。
:::

::: history
两角和与差的公式以伪装的形式存在已久。托勒密（Ptolemy）约在公元150年写成的《天文学大成》（*Almagest*）中，利用一个关于圆内接四边形的定理——现在叫做托勒密定理——由两段弧的弦求出它们的和与差所对的弦；换成正弦来说，这些恰好就是两角和与差的公式，托勒密用它们编制了弦表。1748年，欧拉（Leonhard Euler）的《无穷分析引论》（*Introductio in analysin infinitorum*）给出了公式$e^{ix} = \cos x + i\sin x$，由法则$e^{i(A + B)} = e^{iA}e^{iB}$可以推出所有的两角和公式。
:::

## 后续内容

这一课完成了三角学课程，它的结果的用途远远超出了这门课。两角和与差的公式是三角函数的微积分所需的最后一块拼图：在[[differentiation/exponentials-and-trig]]中，$\sin(x + h)$的公式是证明$\sin x$的导数为$\cos x$的第一步。恒等式[[#eq-squares]]使你能对$\sin^2 x$和$\cos^2 x$积分；在力学和物理中，每当两个频率相同的振动合成时，都要用到辅助角公式。

::: summary
- $\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$，$\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$；注意余弦公式中的符号变化。
- $\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$。
- $\sin 2A = 2\sin A\cos A$；$\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$；$\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$。
- $\cos^2 A = \tfrac12(1 + \cos 2A)$，$\sin^2 A = \tfrac12(1 - \cos 2A)$。
- $a\sin x + b\cos x = R\sin(x + \alpha)$，其中$R = \sqrt{a^2 + b^2}$，$\tan\alpha = \dfrac{b}{a}$；它的最大值是$R$，最小值是$-R$。
- 解$a\sin x + b\cos x = c$时，先化为辅助角形式，再在平移后的区间内解括号。
:::

## 习题

::: exercise 余弦的准确值 {level=1 check="(sqrt(6) - sqrt(2))/4"}
求$\cos 75^\circ$的准确值。
::: solution
$\cos 75^\circ = \cos(45^\circ + 30^\circ) = \dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2} - \dfrac{\sqrt2}{2}\cdot\dfrac12 = \dfrac{\sqrt6 - \sqrt2}{4}$。
:::
:::

::: exercise 二倍角 {level=1 check="24/25"}
角$A$是锐角，$\sin A = \dfrac35$。求$\sin 2A$的准确值。
::: solution
$\cos A = \dfrac45$，所以$\sin 2A = 2 \cdot \dfrac35 \cdot \dfrac45 = \dfrac{24}{25}$。
:::
:::

::: exercise 认出公式 {level=1 check="sqrt(3)/2"}
求$\sin 40^\circ\cos 20^\circ + \cos 40^\circ\sin 20^\circ$的准确值。
::: solution
它就是$\sin(40^\circ + 20^\circ) = \sin 60^\circ = \dfrac{\sqrt3}{2}$。
:::
:::

::: exercise 两角和的正切 {level=2 check="-1"}
已知$\tan A = 2$，$\tan B = 3$，求$\tan(A + B)$。
::: solution
$\tan(A + B) = \dfrac{2 + 3}{1 - 2 \times 3} = \dfrac{5}{-5} = -1$。（如果$A$和$B$都是锐角，那么$A + B = 135^\circ$。）
:::
:::

::: exercise 二倍角的余弦 {level=2 check="-7/9"}
已知$\cos\theta = -\dfrac13$，求$\cos 2\theta$的准确值。
::: solution
$\cos 2\theta = 2\cos^2\theta - 1 = 2 \cdot \dfrac19 - 1 = -\dfrac79$。$\cos\theta$的符号无关紧要，因为它被平方了。
:::
:::

::: exercise 辅助角形式 {level=2 check="13"}
把$5\sin x - 12\cos x$写成$R\sin(x - \alpha)$的形式，其中$R > 0$，$0^\circ < \alpha < 90^\circ$，并写出它的最大值。
::: solution
$R\sin(x - \alpha) = R\cos\alpha\sin x - R\sin\alpha\cos x$，所以$R\cos\alpha = 5$，$R\sin\alpha = 12$。于是$R = \sqrt{25 + 144} = 13$，$\tan\alpha = \dfrac{12}{5}$，$\alpha = 67.38^\circ$。所以$5\sin x - 12\cos x = 13\sin(x - 67.38^\circ)$，最大值是$13$。
:::
:::

::: exercise 四次幂与二倍角 {level=2}
证明$\cos^4 A - \sin^4 A \equiv \cos 2A$。
::: hint
把左边按平方差因式分解。
:::
::: solution
$$
\cos^4 A - \sin^4 A \equiv (\cos^2 A - \sin^2 A)(\cos^2 A + \sin^2 A) \equiv \cos 2A \times 1 \equiv \cos 2A.
$$
:::
:::

::: exercise 平移的角的正切 {level=2}
证明在两边都有意义的角处，$\tan(x + 45^\circ) \equiv \dfrac{1 + \tan x}{1 - \tan x}$。
::: solution
由正切的和角公式，并利用$\tan 45^\circ = 1$，

$$
\tan(x + 45^\circ) \equiv \frac{\tan x + 1}{1 - \tan x \cdot 1} \equiv \frac{1 + \tan x}{1 - \tan x}.
$$
:::
:::

::: exercise 二倍角方程 {level=3}
解方程$\cos 2x = \sin x$（$0^\circ \le x \le 360^\circ$）。
::: hint
选用只含$\sin x$的$\cos 2x$的形式。
:::
::: answer
$x = 30^\circ, 150^\circ, 270^\circ$。
:::
::: solution
用$\cos 2x = 1 - 2\sin^2 x$：$1 - 2\sin^2 x = \sin x$，所以$2\sin^2 x + \sin x - 1 = 0$，即$(2\sin x - 1)(\sin x + 1) = 0$。由$\sin x = \dfrac12$：$x = 30^\circ, 150^\circ$。由$\sin x = -1$：$x = 270^\circ$。
:::
:::

::: exercise 三倍角 {level=3}
证明$\sin 3A \equiv 3\sin A - 4\sin^3 A$。
::: hint
写成$3A = 2A + A$，用两角和的公式，再用二倍角公式。
:::
::: solution
$$
\begin{aligned}
\sin 3A &= \sin(2A + A) = \sin 2A\cos A + \cos 2A\sin A \\
&= 2\sin A\cos^2 A + (1 - 2\sin^2 A)\sin A \\
&= 2\sin A(1 - \sin^2 A) + \sin A - 2\sin^3 A \\
&= 3\sin A - 4\sin^3 A.
\end{aligned}
$$
:::
:::

::: exercise 最大值 {level=3 check="5"}
求$\dfrac{10}{7 - 3\sin x - 4\cos x}$的最大值。
::: hint
把$3\sin x + 4\cos x$化为辅助角形式。分母什么时候最小？
:::
::: solution
由[[#ex-r-form]]，$3\sin x + 4\cos x = 5\sin(x + 53.13^\circ)$，它取遍$-5$到$5$的所有值。所以分母$7 - 5\sin(x + 53.13^\circ)$取遍$2$到$12$的所有值；它总是正的。分母最小（为$2$）时分式最大，得$\dfrac{10}{2} = 5$，此时$x = 36.87^\circ$。
:::
:::
