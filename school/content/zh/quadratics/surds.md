一块正方形瓷砖的边长是$1$米，它的对角线有多长？由勾股定理，$d^2 = 1^2 + 1^2 = 2$，所以$d = \sqrt{2}$米。计算器显示$1.414213562\ldots$，不管显示多少位，这个小数既不会结束，也不会循环。写下的任何小数都只是近似值，而符号$\sqrt{2}$是精确的：它的平方恰好是$2$。

这样的答案在本课程后面会不断出现。$x^2 = 7$的解、求根公式给出的根、$\sin 60^\circ$和$\cos 45^\circ$的精确值——它们都含有开不尽的平方根。本章学习如何精确地处理它们：化成最简形式，进行加、乘、除运算，以及把根号从分母中去掉。

## 什么是根式？ {#sec-surd}

回忆一下：对于数$a \ge 0$，符号$\sqrt{a}$表示平方等于$a$的那个**非负**数（算术平方根）。所以$\sqrt{9} = 3$，而不是$-3$，尽管$(-3)^2 = 9$也成立。需要两个平方根时，我们写$\pm\sqrt{9} = \pm 3$。

::: definition 根式 {#def-surd}
正整数（或正分数）的方根如果是无理数，即不能写成整数之比$\dfrac{p}{q}$，就叫做**无理根式**，本章简称**根式**（英文 surd）。本章中的“根式”主要指$\sqrt{2}$、$\sqrt{5}$、$3\sqrt{7}$这样的二次根式；$\sqrt[3]{2}$这样的立方根也是根式。
:::

所以$\sqrt{2}$、$\sqrt{3}$和$\sqrt{10}$是根式，而$\sqrt{16} = 4$和$\sqrt{\tfrac{9}{4}} = \tfrac{3}{2}$不是：它们是有理数。一个整数的平方根要么是整数（当这个数是完全平方数时），要么是无理数——没有中间情况。本章最后我们对$\sqrt{2}$证明这一点；同样的论证适用于所有不是完全平方数的整数。

为什么要保留根式，而不用小数？因为舍入误差会不断放大。如果把$\sqrt{2}$取作$1.41$再平方，得到的是$1.9881$，而不是$2$。始终用精确的符号计算，只在最后（如果需要的话）才取近似值，才能保证每一步都正确。考题常说“用根式表示答案”或“求精确值”，意思就是“不要用小数”。

::: quiz
下面哪些数是根式？
- [x] $\sqrt{12}$
- [ ] $\sqrt{49}$
- [x] $\sqrt{0.5}$
- [ ] $\sqrt{\tfrac{25}{4}}$
::: solution
$\sqrt{49} = 7$和$\sqrt{25/4} = 5/2$是有理数，所以不是根式。$12$不是完全平方数，所以$\sqrt{12}$是无理数（它等于$2\sqrt{3}$）。而$\sqrt{0.5} = \sqrt{1/2} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$，因为$\sqrt{2}$是无理数，它也是无理数。
:::
:::

## 根式的化简 {#sec-simplify}

关于平方根最关键的事实是：它与乘法相容。

::: theorem 平方根的积的法则 {#thm-product}
对任意$a \ge 0$和$b \ge 0$，

$$
\sqrt{ab} = \sqrt{a}\,\sqrt{b}.
$$ {#eq-product}
:::

::: proof
$\sqrt{a}\,\sqrt{b}$是两个非负数的积，所以是非负数。它的平方是

$$
\left(\sqrt{a}\,\sqrt{b}\right)^2 = \left(\sqrt{a}\right)^2\left(\sqrt{b}\right)^2 = ab.
$$

所以$\sqrt{a}\,\sqrt{b}$是一个平方等于$ab$的非负数。这样的数只有一个，按定义它就是$\sqrt{ab}$。
:::

从右往左读，[[#eq-product]]让我们可以把一个平方根拆开。如果被开方数含有平方因数，就可以把它移到根号外：

$$
\sqrt{12} = \sqrt{4 \times 3} = \sqrt{4}\,\sqrt{3} = 2\sqrt{3}.
$$

式子$2\sqrt{3}$表示$2 \times \sqrt{3}$，正如$2x$表示$2 \times x$。

当被开方数除了$1$以外不含平方因数时，根式就是**最简二次根式**。化简时，要找**最大的**平方因数——平方数$4, 9, 16, 25, 36, 49, 64, 81, 100, \ldots$值得熟记。

::: example 化简单个根式 {#ex-simplify}
把 (a) $\sqrt{72}$和 (b) $\sqrt{200}$化成最简形式。
::: solution
(a) $72$的最大平方因数是$36$：

$$
\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36}\,\sqrt{2} = 6\sqrt{2}.
$$

如果先只看出了因数$4$，也能做完：$\sqrt{72} = 2\sqrt{18} = 2 \times 3\sqrt{2} = 6\sqrt{2}$。多一步，但答案相同。

(b) $200$的最大平方因数是$100$：

$$
\sqrt{200} = \sqrt{100 \times 2} = 10\sqrt{2}.
$$
:::
:::

做加减法时，根式就像字母一样：$3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$，正如$3x + 5x = 8x$。但$\sqrt{2} + \sqrt{3}$不能合并，正如$x + y$不能合并。先化简，常常能把“不同类”的根式变成“同类”的。

::: example 根式的加减 {#ex-add}
化简$\sqrt{50} + \sqrt{18} - \sqrt{8}$。
::: solution
先化简每个根式：

$$
\sqrt{50} = 5\sqrt{2}, \qquad \sqrt{18} = 3\sqrt{2}, \qquad \sqrt{8} = 2\sqrt{2}.
$$

现在它们都是$\sqrt{2}$的倍数，可以合并同类项：

$$
5\sqrt{2} + 3\sqrt{2} - 2\sqrt{2} = 6\sqrt{2}.
$$
:::
:::

::: intuition $\sqrt{8} = 2\sqrt{2}$的图示
画一个边长为$2$的正方形，把它分成四个单位正方形。大正方形的对角线长$\sqrt{2^2 + 2^2} = \sqrt{8}$。但这条对角线恰好穿过两个小正方形，沿着各自的对角线，而每条小对角线长$\sqrt{2}$。所以大对角线等于$\sqrt{2} + \sqrt{2} = 2\sqrt{2}$，因此$\sqrt{8} = 2\sqrt{2}$。同样，边长为$3$的正方形说明$\sqrt{18} = 3\sqrt{2}$：把图形放大$k$倍，所有长度（包括对角线）都乘以$k$。
:::

::: widget plot
f: sqrt(a*x); sqrt(a)*sqrt(x)
x: 0, 10
y: 0, 10
sliders: a=4:0:9:0.5
labels: \sqrt{ax}; \sqrt{a}\sqrt{x}
caption: 拖动$a$。两条曲线总是完全重合：对每个$x \ge 0$，$\sqrt{ax} = \sqrt{a}\sqrt{x}$。当$a = 4$时图像是$2\sqrt{x}$，这正是$\sqrt{4 \times 3} = 2\sqrt{3}$的原因。
:::

::: warning 平方根不能对加法拆开
很容易误写成$\sqrt{a + b} = \sqrt{a} + \sqrt{b}$。这是**错误的**。例如

$$
\sqrt{9 + 16} = \sqrt{25} = 5, \qquad \text{但} \qquad \sqrt{9} + \sqrt{16} = 3 + 4 = 7.
$$

[[#thm-product]]（积的法则）之所以成立，是因为积的平方等于各因数平方的积；而和的平方并不等于各项平方的和，因为$(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab}$。同样，$\sqrt{a - b} \ne \sqrt{a} - \sqrt{b}$。
:::

::: widget plot
f: sqrt(x + a); sqrt(x) + sqrt(a)
x: 0, 10
y: 0, 7
sliders: a=9:0:16:1
labels: \sqrt{x+a}; \sqrt{x}+\sqrt{a}
caption: 这两条曲线不同。它们只在$x = 0$处相交（$a = 0$时处处重合）；对其他每个$x$，和$\sqrt{x} + \sqrt{a}$都比$\sqrt{x + a}$大。拖动$a$，可以看到这个差距始终存在。
:::

## 根式的乘除 {#sec-multiply}

积的法则有两个推论会经常用到。第一，一个平方根乘以它自己得到原来的数：当$a \ge 0$时，$\sqrt{a}\,\sqrt{a} = \sqrt{a^2} = a$。第二，平方根也与除法相容。

::: theorem 平方根的商的法则 {#thm-quotient}
对任意$a \ge 0$和$b > 0$，

$$
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}.
$$ {#eq-quotient}
:::

::: proof
右边是非负数，它的平方是$\dfrac{(\sqrt{a})^2}{(\sqrt{b})^2} = \dfrac{a}{b}$。所以它是$\dfrac{a}{b}$的非负平方根，也就是左边。
:::

例如$\sqrt{\tfrac{3}{4}} = \dfrac{\sqrt{3}}{\sqrt{4}} = \dfrac{\sqrt{3}}{2}$，$\dfrac{\sqrt{45}}{\sqrt{5}} = \sqrt{9} = 3$。

计算$(2 + \sqrt{3})(5 - 2\sqrt{3})$这样的式子，就像[[expressions-and-equations/expanding-brackets]]中那样展开括号：第一个括号的每一项乘以第二个括号的每一项，再利用$\sqrt{3}\,\sqrt{3} = 3$。

::: example 含根式的括号展开 {#ex-expand}
展开并化简 (a) $(2 + \sqrt{3})(5 - 2\sqrt{3})$；(b) $(\sqrt{5} - 1)^2$。
::: solution
(a) 四个乘积：

$$
\begin{aligned}
(2 + \sqrt{3})(5 - 2\sqrt{3}) &= 2 \times 5 + 2 \times (-2\sqrt{3}) + \sqrt{3} \times 5 + \sqrt{3} \times (-2\sqrt{3}) \\
&= 10 - 4\sqrt{3} + 5\sqrt{3} - 2 \times 3 \\
&= 4 + \sqrt{3}.
\end{aligned}
$$

(b) 用$(p - q)^2 = p^2 - 2pq + q^2$，其中$p = \sqrt{5}$，$q = 1$：

$$
(\sqrt{5} - 1)^2 = 5 - 2\sqrt{5} + 1 = 6 - 2\sqrt{5}.
$$
:::
:::

有一个乘积值得专门命名。当两个括号只在根式前的符号上不同时，根式项相互抵消：

$$
(a + \sqrt{b})(a - \sqrt{b}) = a^2 - a\sqrt{b} + a\sqrt{b} - b = a^2 - b.
$$ {#eq-conjugate}

这就是平方差公式$(p + q)(p - q) = p^2 - q^2$，在[[quadratics/factorising-quadratics]]中还会遇到。$a + \sqrt{b}$与$a - \sqrt{b}$互为**共轭根式**（互为有理化因式）。含根式的式子乘以它的共轭根式，结果总是有理数——例如$(3 + \sqrt{2})(3 - \sqrt{2}) = 9 - 2 = 7$。这正是下一节要用的。

::: quiz
$(4 - \sqrt{7})(4 + \sqrt{7})$等于多少？
- [ ] $16 - 7\sqrt{7}$
- [x] $9$
- [ ] $16 + 7$
- [ ] $9 - 8\sqrt{7}$
::: solution
由[[#eq-conjugate]]，根式项$-4\sqrt{7}$与$+4\sqrt{7}$抵消，且$\sqrt{7}\times\sqrt{7} = 7$，所以积为$16 - 7 = 9$。
:::
:::

## 分母有理化 {#sec-rationalise}

$\dfrac{1}{\sqrt{2}}$和$0.7$哪个大？不好判断，因为心算除以$1.41421\ldots$很麻烦。把分子分母同乘$\sqrt{2}$，得到

$$
\frac{1}{\sqrt{2}} = \frac{1 \times \sqrt{2}}{\sqrt{2} \times \sqrt{2}} = \frac{\sqrt{2}}{2} \approx \frac{1.414}{2} = 0.707,
$$

所以它比$0.7$稍大。第二种形式的分母是整数，更便于估算、比较以及与其他分数相加。

::: definition 分母有理化 {#def-rationalise}
把分数的分子和分母同乘一个适当的式子，改写成分母为有理数（通常为整数）的相等的分数，叫做**分母有理化**。
:::

分子分母同乘一个不为零的数，分数的值不变——相当于乘以$1$。唯一的问题是该乘什么。

::: theorem 分母有理化的方法 {#thm-rationalise}
设整数$b > 0$不是完全平方数，$k$、$a$是有理数，且$a^2 \ne b$。那么

$$
\frac{k}{\sqrt{b}} = \frac{k\sqrt{b}}{b}, \qquad \frac{k}{a + \sqrt{b}} = \frac{k(a - \sqrt{b})}{a^2 - b}, \qquad \frac{k}{a - \sqrt{b}} = \frac{k(a + \sqrt{b})}{a^2 - b}.
$$
:::

::: proof
第一个式子：分子分母同乘$\sqrt{b}$，并利用$\sqrt{b}\,\sqrt{b} = b$。第二个式子：分子分母同乘共轭根式$a - \sqrt{b}$，由于$a^2 \ne b$，它不为零；由[[#eq-conjugate]]，分母变为$(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$，是一个不为零的有理数。第三个式子同理，只是符号互换。
:::

::: example 分母是单个根式 {#ex-rat-single}
把下列分数的分母有理化：(a) $\dfrac{6}{\sqrt{3}}$；(b) $\dfrac{5}{2\sqrt{5}}$。
::: solution
(a) 分子分母同乘$\sqrt{3}$：

$$
\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$

(b) 分子分母同乘$\sqrt{5}$（$2$已经是有理数）：

$$
\frac{5}{2\sqrt{5}} = \frac{5\sqrt{5}}{2 \times 5} = \frac{\sqrt{5}}{2}.
$$
:::
:::

::: example 利用共轭根式 {#ex-rat-conj}
把$\dfrac{4}{3 - \sqrt{5}}$的分母有理化。
::: solution
$3 - \sqrt{5}$的共轭根式是$3 + \sqrt{5}$：

$$
\frac{4}{3 - \sqrt{5}} = \frac{4(3 + \sqrt{5})}{(3 - \sqrt{5})(3 + \sqrt{5})} = \frac{4(3 + \sqrt{5})}{9 - 5} = \frac{4(3 + \sqrt{5})}{4} = 3 + \sqrt{5}.
$$

用计算器检验：$4 \div (3 - 2.2361) = 4 \div 0.7639 \approx 5.236$，而$3 + \sqrt{5} \approx 5.236$。✓
:::
:::

::: warning 分子也要乘
常见的失误是只乘分母：$\dfrac{4}{3 - \sqrt{5}} \to \dfrac{4}{4}$。这改变了分数的值。分母乘什么，分子就必须乘同样的东西。另一个失误是乘$3 - \sqrt{5}$本身而不是它的共轭根式：这样分母变成$(3 - \sqrt{5})^2 = 14 - 6\sqrt{5}$，仍然含有根式。
:::

::: quiz
要把$\dfrac{2}{\sqrt{7} + 1}$的分母有理化，分子分母应同乘什么？
- [ ] $\sqrt{7} + 1$
- [x] $\sqrt{7} - 1$
- [ ] $\sqrt{7}$
- [ ] $7 + 1$
::: solution
乘共轭根式$\sqrt{7} - 1$：分母变为$(\sqrt{7} + 1)(\sqrt{7} - 1) = 7 - 1 = 6$，分数等于$\dfrac{2(\sqrt{7} - 1)}{6} = \dfrac{\sqrt{7} - 1}{3}$。只乘$\sqrt{7}$的话，分母变成$7 + \sqrt{7}$，仍然含有根式。
:::
:::

分母有理化并不是数学上必须的——$\dfrac{1}{\sqrt{2}}$和$\dfrac{\sqrt{2}}{2}$是同一个数——但这个约定让答案便于比较。如果两个学生分别得到$\dfrac{2}{\sqrt{3}}$和$\dfrac{2\sqrt{3}}{3}$，一开始可能看不出它们相等；都有理化之后就一目了然了。因此考题通常要求答案“分母有理化”或“写成$a + b\sqrt{c}$的形式”。

::: example 一道考试风格的题 {#ex-rectangle}
一个长方形的面积是$12\text{ cm}^2$，一条边长$(3 + \sqrt{3})$ cm。求另一条边的长，写成$a + b\sqrt{3}$的形式，其中$a$、$b$是整数。
::: solution
另一条边等于面积除以已知边：

$$
\frac{12}{3 + \sqrt{3}} = \frac{12(3 - \sqrt{3})}{(3 + \sqrt{3})(3 - \sqrt{3})} = \frac{12(3 - \sqrt{3})}{9 - 3} = 2(3 - \sqrt{3}) = 6 - 2\sqrt{3}.
$$

所以另一条边长$(6 - 2\sqrt{3})$ cm，$a = 6$，$b = -2$。检验：$6 - 2\sqrt{3} \approx 2.536$，$3 + \sqrt{3} \approx 4.732$，乘积约为$12.0$。✓
:::
:::

::: application 几何中的精确答案
根式是表示精确长度的自然语言。边长为$s$的正方形，对角线长$s\sqrt{2}$；边长为$s$的等边三角形，高为$\dfrac{\sqrt{3}}{2}s$，面积为$\dfrac{\sqrt{3}}{4}s^2$。工程师和程序员会尽量长时间地保留这些量的精确形式，只在最后取近似值，因为前面的误差会被后面的步骤放大。[[trigonometry/exact-values]]中的特殊角三角函数值，如$\sin 60^\circ = \dfrac{\sqrt{3}}{2}$和$\cos 45^\circ = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$，就直接来自这两个图形。
:::

## 含根式的方程 {#sec-equations}

根式常常作为方程的系数出现。[[expressions-and-equations/linear-equations]]中解一元一次方程的方法仍然适用：两边做同样的运算，直到未知数单独留在一边。唯一的新步骤是答案通常需要整理——化简并使分母有理化。

::: example 系数含根式的一次方程 {#ex-equation}
解方程$x\sqrt{3} + 2 = 5 - x\sqrt{3}$，答案化成最简形式。
::: solution
把含$x$的项移到左边，常数移到右边：

$$
x\sqrt{3} + x\sqrt{3} = 5 - 2 \quad\Longrightarrow\quad 2\sqrt{3}\,x = 3.
$$

两边除以$2\sqrt{3}$并有理化：

$$
x = \frac{3}{2\sqrt{3}} = \frac{3\sqrt{3}}{2 \times 3} = \frac{\sqrt{3}}{2}.
$$

检验：当$x = \dfrac{\sqrt{3}}{2}$时，$x\sqrt{3} = \dfrac{3}{2}$，左边等于$\dfrac{3}{2} + 2 = \dfrac{7}{2}$，右边等于$5 - \dfrac{3}{2} = \dfrac{7}{2}$。✓
:::
:::

当未知数被平方时，例如$x^2 = 18$，要记住有两个平方根：$x = \pm\sqrt{18} = \pm 3\sqrt{2}$。漏掉负根是最常见的失分原因之一，后面几章会一再遇到。如果问题涉及长度或面积，负根通常最后要舍去——但要先求出它，再判断它是否符合实际情况。

一个好习惯是估算每个含根式的答案。记住$\sqrt{2} \approx 1.414$、$\sqrt{3} \approx 1.732$、$\sqrt{5} \approx 2.236$，就能在几秒钟内检验大多数结果，在符号错误或漏掉因数等问题扩散到后续计算之前发现它们。

## 为什么√2是无理数 {#sec-irrational}

我们一直默认$\sqrt{2}$不能写成分数。下面是经典的证明。这是**反证法**：先假设结论的反面成立，再推出不可能的结果（这种方法将在[[sequences-and-proof/proof-by-contradiction]]中系统学习）。

::: theorem √2是无理数 {#thm-irrational}
不存在整数$p$和$q$（$q \ne 0$），使得$\sqrt{2} = \dfrac{p}{q}$。
:::

::: proof
假设相反，$\sqrt{2} = \dfrac{p}{q}$，$p, q$是整数。可以约去公因数，所以不妨设这个分数是既约分数：$p$与$q$除$1$外没有公因数。

两边平方得$2 = \dfrac{p^2}{q^2}$，所以$p^2 = 2q^2$。因此$p^2$是偶数。奇数的平方是奇数，所以$p$本身必是偶数：$p = 2m$，$m$是某个整数。

代入得$4m^2 = 2q^2$，所以$q^2 = 2m^2$。同理$q$也是偶数。

于是$p$和$q$都是偶数，有公因数$2$——与$\dfrac{p}{q}$是既约分数的假设矛盾。所以假设不成立，$\sqrt{2}$是无理数。
:::

::: remark
同样的思路适用于$\sqrt{3}$、$\sqrt{5}$以及任何不是完全平方数的整数的平方根，只需把“偶数”换成被某个质数整除。它**不能**证明$\sqrt{4}$是无理数：“$p^2$被$4$整除则$p$被$4$整除”这一步是错的（取$p = 2$），而事实上$\sqrt{4} = 2$。
:::

::: history
毕达哥拉斯（Pythagoras）学派的古希腊数学家大约在公元前五世纪发现，正方形的边和对角线没有公共度量：无论多小的单位，都不能同时整数次地量尽二者。用今天的话说，$\sqrt{2}$是无理数。欧几里得（Euclid）的《几何原本》（约公元前300年）中有很长的一卷——第十卷——专门对这种“不可公度”的长度进行分类。英文 *surd* 一词来自拉丁文 *surdus*，意思是“聋的”或“哑的”——一个不能“说”成整数之比的数。分母有理化的规则很晚才成为中学代数的内容，那时计算全靠手算，除以一个很长的小数非常费时。
:::

## 后续内容 {#sec-next}

根式马上就会成为日常工具。大多数一元二次方程的根是无理数，[[quadratics/solving-quadratics]]中的求根公式会以根式形式给出它们，例如$x = 2 \pm \sqrt{3}$。[[quadratics/completing-the-square]]中的配方法也会得到同样的答案。之后，[[exponentials-and-logarithms/rational-indices]]中的分数指数把$\sqrt{a}$写成$a^{1/2}$，积的法则就成为指数法则$(ab)^{1/2} = a^{1/2}b^{1/2}$的特例。

::: summary
- $\sqrt{a}$是$a$的非负平方根；**根式**是$\sqrt{2}$、$3\sqrt{5}$这样的无理方根。
- $\sqrt{ab} = \sqrt{a}\sqrt{b}$，$\sqrt{a/b} = \sqrt{a}/\sqrt{b}$；但$\sqrt{a+b} \ne \sqrt{a} + \sqrt{b}$。
- 把最大的平方因数移到根号外来化简：$\sqrt{72} = 6\sqrt{2}$。只有同类根式才能相加：$5\sqrt{2} + 3\sqrt{2} = 8\sqrt{2}$。
- 共轭根式的积是有理数：$(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$。
- 把$\dfrac{k}{\sqrt{b}}$有理化，分子分母同乘$\sqrt{b}$；把$\dfrac{k}{a \pm \sqrt{b}}$有理化，同乘共轭根式$a \mp \sqrt{b}$。
- $\sqrt{2}$是无理数：反证法表明$p^2 = 2q^2$迫使$p$和$q$都是偶数。
:::

## 练习

::: exercise 最简形式 {level=1 check="4*sqrt(3)"}
把$\sqrt{48}$写成$k\sqrt{3}$的形式。
::: solution
$48$的最大平方因数是$16$，所以$\sqrt{48} = \sqrt{16 \times 3} = 4\sqrt{3}$。
:::
:::

::: exercise 同类根式 {level=1 check="3*sqrt(3)"}
化简$\sqrt{75} - \sqrt{12}$。
::: solution
$\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt{3}$，$\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$，所以差为$5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$。
:::
:::

::: exercise 共轭根式的积 {level=1 check="7"}
展开并化简$(3 + \sqrt{2})(3 - \sqrt{2})$。
::: solution
由平方差公式，$(3 + \sqrt{2})(3 - \sqrt{2}) = 3^2 - (\sqrt{2})^2 = 9 - 2 = 7$。
:::
:::

::: exercise 分母有理化 {level=1 check="2*sqrt(5)"}
把$\dfrac{10}{\sqrt{5}}$的分母有理化并化简。
::: solution
$\dfrac{10}{\sqrt{5}} = \dfrac{10\sqrt{5}}{5} = 2\sqrt{5}$。
:::
:::

::: exercise 一个平方 {level=2 check="7 + 4*sqrt(3)"}
展开$(2 + \sqrt{3})^2$，答案写成$a + b\sqrt{3}$的形式。
::: solution
$(2 + \sqrt{3})^2 = 4 + 2 \times 2 \times \sqrt{3} + 3 = 7 + 4\sqrt{3}$。
:::
:::

::: exercise 分子分母都含根式 {level=2 check="(5 + 4*sqrt(2))/7"}
把$\dfrac{1 + \sqrt{2}}{3 - \sqrt{2}}$写成$\dfrac{a + b\sqrt{2}}{c}$的形式，其中$a$、$b$、$c$是整数。
::: solution
分子分母同乘共轭根式$3 + \sqrt{2}$。分母是$9 - 2 = 7$。分子是

$$
(1 + \sqrt{2})(3 + \sqrt{2}) = 3 + \sqrt{2} + 3\sqrt{2} + 2 = 5 + 4\sqrt{2}.
$$

所以这个分数等于$\dfrac{5 + 4\sqrt{2}}{7}$。
:::
:::

::: exercise 长方形的对角线 {level=2 check="2*sqrt(3)"}
一个长方形的两边长为$(\sqrt{5} + 1)$ cm和$(\sqrt{5} - 1)$ cm。证明它的面积是整数，并求对角线的精确长度（化成最简形式）。
::: solution
面积：$(\sqrt{5} + 1)(\sqrt{5} - 1) = 5 - 1 = 4\text{ cm}^2$。

对角线$d$：由勾股定理，

$$
d^2 = (\sqrt{5} + 1)^2 + (\sqrt{5} - 1)^2 = (6 + 2\sqrt{5}) + (6 - 2\sqrt{5}) = 12,
$$

所以$d = \sqrt{12} = 2\sqrt{3}$ cm。
:::
:::

::: exercise 根式的平方根 {level=3 check="2 + sqrt(3)"}
求整数$a$和$b$，使$(a + b\sqrt{3})^2 = 7 + 4\sqrt{3}$，并由此把$\sqrt{7 + 4\sqrt{3}}$写成$a + b\sqrt{3}$的形式。
::: hint
展开$(a + b\sqrt{3})^2$，比较有理部分和$\sqrt{3}$的系数。
:::
::: solution
$(a + b\sqrt{3})^2 = a^2 + 3b^2 + 2ab\sqrt{3}$。需要$a^2 + 3b^2 = 7$且$2ab = 4$，即$ab = 2$。试验满足$ab = 2$的整数对：$a = 2, b = 1$给出$4 + 3 = 7$ ✓（而$a = 1, b = 2$给出$1 + 12 = 13$ ✗）。$a = -2$，$b = -1$也满足。

由于$\sqrt{\phantom{x}}$表示非负根，且$2 + \sqrt{3} > 0$，所以$\sqrt{7 + 4\sqrt{3}} = 2 + \sqrt{3}$。
:::
:::

::: exercise 裂项相消 {level=3 check="1"}
证明对每个整数$n \ge 0$，$\dfrac{1}{\sqrt{n+1} + \sqrt{n}} = \sqrt{n+1} - \sqrt{n}$，并用它求下式的精确值：

$$
\frac{1}{\sqrt{2} + 1} + \frac{1}{\sqrt{3} + \sqrt{2}} + \frac{1}{\sqrt{4} + \sqrt{3}}.
$$
::: hint
分子分母同乘共轭根式$\sqrt{n+1} - \sqrt{n}$。
:::
::: solution
乘以共轭根式，

$$
\frac{1}{\sqrt{n+1} + \sqrt{n}} = \frac{\sqrt{n+1} - \sqrt{n}}{(n+1) - n} = \sqrt{n+1} - \sqrt{n}.
$$

所以和为$(\sqrt{2} - \sqrt{1}) + (\sqrt{3} - \sqrt{2}) + (\sqrt{4} - \sqrt{3})$。除了$\sqrt{4} - \sqrt{1} = 2 - 1 = 1$，其余全部抵消。
:::
:::

::: exercise √3是无理数 {level=3}
证明$\sqrt{3}$是无理数。可以利用这一事实：如果$p^2$是$3$的倍数，那么$p$是$3$的倍数。
::: hint
仿照[[#thm-irrational]]的证明，把“偶数”换成“$3$的倍数”。
:::
::: solution
假设$\sqrt{3} = \dfrac{p}{q}$，$p, q$是整数且除$1$外没有公因数。那么$p^2 = 3q^2$，所以$p^2$是$3$的倍数，因此$p$是$3$的倍数：$p = 3m$。代入得$9m^2 = 3q^2$，所以$q^2 = 3m^2$是$3$的倍数，$q$也是。于是$3$是$p$和$q$的公因数，矛盾。所以$\sqrt{3}$是无理数。

（所用的事实成立是因为$3$是质数：如果$p$不是$3$的倍数，那么$p = 3k \pm 1$，$p^2 = 9k^2 \pm 6k + 1$除以$3$余$1$。）
:::
:::
