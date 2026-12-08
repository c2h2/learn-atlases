1614 年，纳皮尔（John Napier）向天文学家和航海家许诺，他的表能把长乘法变成加法。这个许诺建立在三条简短的规则上，即**对数运算性质**：积的对数等于对数的和，商的对数等于对数的差，幂的对数等于对数的倍数。计算器已经取代了对数表，但这些性质比以往任何时候都更重要。它们使我们能够化简式子，解未知数在指数上的方程，比较巨大的数，以及在不同底数之间转换。

因为对数就是指数，所以每条对数运算性质都是[[exponentials-and-logarithms/rational-indices]]中的某条指数运算法则倒过来读。记住这一点，这些性质就不会像一串需要死记的技巧。本课中，底数$a$总满足$a > 0$且$a \ne 1$，并且我们取对数的每个数都是正数。

## 积与商的对数 {#sec-product}

看$2$的三个幂：$8 = 2^3$，$16 = 2^4$，$128 = 2^7$。因为$8 \times 16 = 128$，法则$2^3 \times 2^4 = 2^{3+4}$说明$\log_2 8 + \log_2 16 = \log_2 128$。数相乘，它们的对数就相加。对每一对正数都是如此。

::: theorem 积的对数 {#thm-product}
对正数$x$和$y$，

$$
\log_a (xy) = \log_a x + \log_a y.
$$ {#eq-product}
:::

::: proof
令$p = \log_a x$，$q = \log_a y$。写成指数式，$x = a^p$，$y = a^q$。由第一条指数运算法则，

$$
xy = a^p \times a^q = a^{p+q}.
$$

所以$p + q$是使$a$的幂等于$xy$的指数；写成对数式，$\log_a(xy) = p + q = \log_a x + \log_a y$。
:::

::: theorem 商的对数 {#thm-quotient}
对正数$x$和$y$，

$$
\log_a \left(\frac{x}{y}\right) = \log_a x - \log_a y.
$$ {#eq-quotient}

特别地，$\log_a \left(\dfrac{1}{y}\right) = -\log_a y$。
:::

::: proof
同前，设$x = a^p$，$y = a^q$，则$\dfrac{x}{y} = \dfrac{a^p}{a^q} = a^{p-q}$，所以$\log_a\left(\dfrac{x}{y}\right) = p - q$。取$x = 1$并利用$\log_a 1 = 0$，就得到特殊情形。
:::

值得用文字把这两条性质说一遍，因为文字比符号更不容易用错。“积的对数等于各因数的对数的和。”“商的对数等于被除数的对数减去除数的对数。”注意第二条中的顺序：$\log_a 2 - \log_a 8$是$\log_a \tfrac{2}{8} = \log_a \tfrac{1}{4}$，而不是$\log_a 4$。还要注意，所有对数的**底数必须相同**。像$\log_2 x + \log_3 y$这样的和不能合并，除非先用本课末尾的公式把其中一个对数换成另一个底数。最后，这些性质对任意多个因数都成立：用两次积的对数，得$\log_a(xyz) = \log_a x + \log_a y + \log_a z$。

::: example 合并对数 {#ex-combine}
写成一个对数并化简：(a) $\log_6 4 + \log_6 9$；(b) $\log_3 54 - \log_3 2$；(c) $\log_{10} 8 + \log_{10} 25 - \log_{10} 2$。
::: solution
(a) $\log_6 4 + \log_6 9 = \log_6 (4 \times 9) = \log_6 36 = 2$，因为$6^2 = 36$。

(b) $\log_3 54 - \log_3 2 = \log_3 \dfrac{54}{2} = \log_3 27 = 3$。

(c) 一步一步运用性质：

$$
\log_{10} 8 + \log_{10} 25 - \log_{10} 2 = \log_{10} \frac{8 \times 25}{2} = \log_{10} 100 = 2.
$$

$\log_6 4$和$\log_6 9$单独都不是整数，但它们的和是整数。先合并对数，往往是得到精确答案的途径。
:::
:::

::: intuition 数量级相加
以$10$为底时，积的对数说的是一件熟悉的事。$1000$和$10\,000$之间的数，常用对数在$3$和$4$之间；$100$和$1000$之间的数，常用对数在$2$和$3$之间。把这样的两个数相乘，结果在$100\,000$和$10\,000\,000$之间，对数在$5$和$7$之间——即两个对数的和。像$1000 \times 100 = 100\,000$这样，把各因数的零的个数相加得到积的零的个数，就是对数为整数时的积的对数性质。这条性质说明，对任何正数的“分数个零”也是如此。
:::

::: warning 和的对数没有运算性质
$\log_a(x + y)$**不等于**$\log_a x + \log_a y$。例如，$\log_{10}(10 + 10) = \log_{10} 20 \approx 1.30$，但$\log_{10} 10 + \log_{10} 10 = 2$。积的对数性质把对数**里面**的积变成**外面**的和；对数里面的和却没有类似的处理方法。同样，$\log_a(x - y) \ne \log_a x - \log_a y$，并且

$$
\frac{\log_a x}{\log_a y} \ne \log_a\left(\frac{x}{y}\right), \qquad \log_a x \times \log_a y \ne \log_a(xy).
$$

对数的商和商的对数完全是两回事——实际上前者是换底，我们将在下面看到。
:::

## 幂的对数 {#sec-power}

反复使用积的对数性质，得$\log_a(x^3) = \log_a(x \cdot x \cdot x) = 3\log_a x$。一般的性质适用于所有实数指数，包括分数和负数。

::: theorem 幂的对数 {#thm-power}
对正数$x$和任意实数$k$，

$$
\log_a \left(x^k\right) = k \log_a x.
$$ {#eq-power}
:::

::: proof
令$p = \log_a x$，则$x = a^p$。由法则$(a^p)^k = a^{pk}$，

$$
x^k = \left(a^p\right)^k = a^{kp}.
$$

所以$\log_a\left(x^k\right) = kp = k\log_a x$。
:::

幂的对数性质使对数能用来解方程：它把未知的指数“拉下来”。有两个特殊情形经常出现：

$$
\log_a \sqrt{x} = \tfrac{1}{2}\log_a x, \qquad \log_a \frac{1}{x^n} = -n\log_a x.
$$

下面初步体会幂的对数性质如何解方程。要解$5^x = 12$，对两边取常用对数。幂的对数性质把未知数从指数上拉下来：

$$
\log_{10} 5^x = \log_{10} 12 \quad\Longrightarrow\quad x\log_{10} 5 = \log_{10} 12 \quad\Longrightarrow\quad x = \frac{\log_{10} 12}{\log_{10} 5} \approx 1.544.
$$

未知数原来困在指数上；取对数之后，它就在一个普通的一次方程里了。[[exponentials-and-logarithms/exponential-equations]]中的每个指数方程，都是用这一步的某种变形来解的。

::: quiz
对正数$x$和$y$，下列哪些等于$\log_2 \left(\dfrac{x^3}{y}\right)$？
- [x] $3\log_2 x - \log_2 y$
- [ ] $\dfrac{3\log_2 x}{\log_2 y}$
- [ ] $(\log_2 x)^3 - \log_2 y$
- [x] $\log_2 x^3 + \log_2 \dfrac{1}{y}$
::: solution
先用商的对数，再用幂的对数，$\log_2\dfrac{x^3}{y} = \log_2 x^3 - \log_2 y = 3\log_2 x - \log_2 y$。最后一个选项与之相同，因为$\log_2 \frac{1}{y} = -\log_2 y$。对数的商不是商的对数，$(\log_2 x)^3$也不是$\log_2(x^3)$。
:::
:::

这些性质可以双向使用。从左往右读，是把一个对数**展开**成较简单的部分；从右往左读，是把几个对数**合并**成一个。合并时，总是先用幂的对数性质（反过来用）把系数移到指数上，然后再用积与商的对数性质——积的对数性质要求是单纯的和$\log_a x + \log_a y$，前面没有系数。

::: example 写成一个对数 {#ex-single}
把$2\log_a x - 3\log_a y + \log_a 5$写成一个对数。
::: solution
先把系数移到指数上：

$$
2\log_a x - 3\log_a y + \log_a 5 = \log_a x^2 - \log_a y^3 + \log_a 5.
$$

然后正项放在分子，负项放在分母：

$$
\log_a x^2 - \log_a y^3 + \log_a 5 = \log_a\left(\frac{5x^2}{y^3}\right).
$$
:::
:::

::: example 展开一个对数 {#ex-expand}
用$\log_a x$、$\log_a y$和$\log_a z$表示$\log_a\left(\dfrac{x^2\sqrt{y}}{z^3}\right)$。
::: solution
先拆开商和积，再把幂拉下来：

$$
\begin{aligned}
\log_a\left(\frac{x^2\sqrt{y}}{z^3}\right) &= \log_a\left(x^2\right) + \log_a\left(y^{1/2}\right) - \log_a\left(z^3\right) \\
&= 2\log_a x + \tfrac{1}{2}\log_a y - 3\log_a z.
\end{aligned}
$$
:::
:::

::: example 由已知对数求对数 {#ex-known}
已知$\log_a 2 = p$，$\log_a 3 = q$，用$p$和$q$表示：(a) $\log_a 12$；(b) $\log_a 4.5$；(c) $\log_a \sqrt{\dfrac{8}{3}}$。
::: solution
把每个数写成$2$和$3$的幂的积。

(a) $12 = 2^2 \times 3$，所以$\log_a 12 = 2\log_a 2 + \log_a 3 = 2p + q$。

(b) $4.5 = \dfrac{9}{2} = \dfrac{3^2}{2}$，所以$\log_a 4.5 = 2q - p$。

(c) $\sqrt{\dfrac{8}{3}} = \left(\dfrac{2^3}{3}\right)^{1/2}$，所以

$$
\log_a \sqrt{\frac{8}{3}} = \frac{1}{2}\left(3\log_a 2 - \log_a 3\right) = \frac{3p - q}{2}.
$$
:::
:::

::: widget plot
f: log10(k*x); log10(k) + log10(x); log10(x)
x: 0.1, 10
y: -1.5, 2.5
sliders: k=10:0.5:20:0.5
labels: \log_{10}(kx); \log_{10}k + \log_{10}x; \log_{10}x
caption: 积的对数性质的图示。拖动$k$：曲线$y = \log_{10}(kx)$和$y = \log_{10}k + \log_{10}x$总是重合，二者都是把$y = \log_{10}x$的图像向上平移$\log_{10}k$。把输入乘以$k$，就是给输出加上一个常数——试试$k = 10$，曲线恰好向上平移$1$。
:::

## 换底公式 {#sec-change}

计算器有一个求$\log_{10}$的键和一个求$\ln = \log_e$的键（见[[exponentials-and-logarithms/e-and-ln]]）。怎样用它们求$\log_7 30$呢？答案是：不同底数的对数只相差一个倍数。

::: remark 运算性质要求真数为正
每条性质都是通过把正数写成$a$的幂来证明的，证明对负数没有说什么——何况负数本来就没有对数。当变量可能为负时要小心。例如，$\log_a(x^2)$对每个$x \ne 0$都存在，但$2\log_a x$只在$x > 0$时存在。对所有$x \ne 0$都正确的说法是$\log_a(x^2) = 2\log_a\lvert x\rvert$。在解方程时，这又是一个最后要代回原方程检验的理由。
:::

::: theorem 换底公式 {#thm-change}
设$a$和$c$是正数，都不等于$1$，并设$x > 0$。那么

$$
\log_a x = \frac{\log_c x}{\log_c a}.
$$ {#eq-change}

特别地，$\log_a x = \dfrac{\log_{10} x}{\log_{10} a}$，并且$\log_a b = \dfrac{1}{\log_b a}$。
:::

::: proof
令$y = \log_a x$，则$a^y = x$。对两边取$\log_c$，并用幂的对数性质：

$$
\log_c\left(a^y\right) = \log_c x \quad\Longrightarrow\quad y\log_c a = \log_c x.
$$

因为$a \ne 1$，所以$\log_c a \ne 0$，可以相除：$y = \dfrac{\log_c x}{\log_c a}$。对最后一条，取$c = b$，$x = b$：$\log_a b = \dfrac{\log_b b}{\log_b a} = \dfrac{1}{\log_b a}$。
:::

这个公式最容易记成“真数的对数除以底数的对数”，底数用计算器提供的任何一个都行。它还表明，在两个底数之间转换就是乘以一个固定的换算因子。例如，$\dfrac{1}{\log_{10} 2} \approx 3.32$，所以对每个正数$x$，$\log_2 x \approx 3.32\log_{10} x$：达到$x$所需的翻倍次数大约是乘以十的次数的$3.32$倍。一百万是乘以十六次，所以大约是$3.32 \times 6 \approx 19.9$次翻倍，这与$2^{20} = 1\,048\,576$相符。

::: example 用换底公式 {#ex-change}
(a) 求$\log_7 30$，精确到$3$位小数。(b) 解方程$3^x = 20$，$x$保留$3$位有效数字。
::: solution
(a) $\log_7 30 = \dfrac{\log_{10} 30}{\log_{10} 7} = \dfrac{1.4771\ldots}{0.8451\ldots} = 1.748$（精确到$3$位小数）。检验：$7^{1.748} \approx 30.0$。✓

(b) 写成对数式，$x = \log_3 20 = \dfrac{\log_{10} 20}{\log_{10} 3} = \dfrac{1.3010\ldots}{0.4771\ldots} = 2.73$（保留$3$位有效数字）。它在$2$和$3$之间，理应如此，因为$3^2 = 9$，$3^3 = 27$。
:::
:::

::: intuition 所有对数函数的图像形状相同
换底公式说明$\log_a x = \dfrac{1}{\log_{10} a} \times \log_{10} x$：每个对数都是常用对数乘以一个常数。所以$y = \log_2 x$、$y = \log_{10} x$和$y = \log_5 x$的图像彼此是竖直方向的伸缩。特别地，它们都与$x$轴交于同一点$(1, 0)$，都有同一条渐近线$x = 0$。选择对数的底数就像选择长度单位：厘米和英寸用不同的刻度度量同一样东西。
:::

::: widget plot
f: log(x, b); log10(x)
x: 0.1, 20
y: -3, 5
sliders: b=2:1.5:10:0.5
labels: \log_b x; \log_{10} x
caption: 拖动底数$b$。曲线$y = \log_b x$总是$y = \log_{10} x$沿竖直方向伸缩$\dfrac{1}{\log_{10} b}$倍得到的，所以两者总是经过点$(1, 0)$。当$b = 10$时两条曲线重合；当$b < 10$时曲线$\log_b x$更陡。
:::

## 用运算性质解方程 {#sec-solving}

含有几个对数的方程分三步解：用运算性质把对数**合并**，使每边只有一个对数（或一个对数等于一个数）；**化成**指数式；把每个答案代入原方程**检验**，舍去使某个对数的真数为零或负数的值。

开始之前，先求出**定义域**会有帮助：即使方程中每个对数都存在的$x$的值。在下一个例题中，$\log_2 x$要求$x > 0$，$\log_2(x - 2)$要求$x > 2$，所以只能接受$x > 2$的解。事先知道这一点，最后的检验就很快，也能立刻知道要舍去二次方程的哪个根。

::: example 两个对数，一个方程 {#ex-two-logs}
解方程$\log_2 x + \log_2(x - 2) = 3$。
::: solution
用积的对数性质合并：

$$
\log_2\big(x(x - 2)\big) = 3 \quad\Longrightarrow\quad x(x - 2) = 2^3 = 8.
$$

所以$x^2 - 2x - 8 = 0$，因式分解为$(x - 4)(x + 2) = 0$，得$x = 4$或$x = -2$。

检验：$x = 4$时，$\log_2 4 + \log_2 2 = 2 + 1 = 3$。✓ 但$x = -2$需要$\log_2(-2)$，它不存在，所以舍去。唯一的解是$x = 4$。
:::
:::

::: warning 检验增根
合并对数可能产生不满足原方程的解。在上一个例题中，$x = -2$时$\log_2\big(x(x-2)\big)$有定义（因为$(-2)(-4) = 8 > 0$），但$\log_2 x$和$\log_2(x - 2)$各自没有定义。一定要回到**原来给出的**方程，检验其中每个对数的真数都是正数。
:::

::: example 不同的底数 {#ex-different-bases}
解方程$\log_4 x + \log_2 x = 6$。
::: solution
把$\log_4 x$换成以$2$为底：$\log_4 x = \dfrac{\log_2 x}{\log_2 4} = \dfrac{1}{2}\log_2 x$。所以

$$
\tfrac{1}{2}\log_2 x + \log_2 x = 6 \quad\Longrightarrow\quad \tfrac{3}{2}\log_2 x = 6 \quad\Longrightarrow\quad \log_2 x = 4.
$$

因此$x = 2^4 = 16$。检验：$\log_4 16 = 2$，$\log_2 16 = 4$，和为$6$。✓
:::
:::

::: example 一个非常大的数 {#ex-large}
$2^{1000}$有多少位？它的首位数字是什么？
::: solution
由幂的对数性质，$\log_{10} 2^{1000} = 1000\log_{10} 2 = 1000 \times 0.30102999\ldots = 301.029\ldots$

由[[exponentials-and-logarithms/logarithms#thm-digits]]，这个数有$301 + 1 = 302$位。至于首位数字，写

$$
2^{1000} = 10^{301.029\ldots} = 10^{0.029\ldots} \times 10^{301}.
$$

因为$10^{0.029\ldots} \approx 1.07$，这个数约为$1.07 \times 10^{301}$，首位数字是$1$。
:::
:::

上一例的技巧——把对数拆成整数部分和小数部分——正是当年使用对数表的方法：整数部分给出十的幂次，小数部分给出各位数字。

## 比较巨大的数 {#sec-compare}

$2^{100}$和$3^{63}$哪个更大？两者都远远超出普通计算器的显示范围，手算要花好几个小时。但$\log_{10}$是增函数，所以比较两个数就等于比较它们的对数——而由幂的对数性质，对数很容易求。

::: example 哪个更大？ {#ex-compare}
判断$2^{100}$和$3^{63}$哪个更大。
::: solution
由幂的对数性质，

$$
\log_{10} 2^{100} = 100\log_{10} 2 = 30.1029\ldots, \qquad \log_{10} 3^{63} = 63\log_{10} 3 = 30.0586\ldots
$$

第一个对数更大，而$\log_{10}$是增函数，所以$2^{100} > 3^{63}$。两个数都有$31$位，所以相差不大：它们的比是$10^{30.1029 - 30.0586} = 10^{0.0444} \approx 1.11$。
:::
:::

同样的思想可以用来比较增长速度。年增长$7\%$、持续$20$年的投资乘以$1.07^{20}$；年增长$5\%$、持续$28$年的投资乘以$1.05^{28}$。比较$20\log_{10} 1.07 \approx 0.588$和$28\log_{10} 1.05 \approx 0.593$，可知第二种增长得稍多一些。对数把关于反复相乘的问题变成关于普通乘法的问题，后者要容易思考得多。

::: quiz
已知$\log_{10} 2 \approx 0.301$，下列哪个值最接近$\log_{10} 0.2$？
- [ ] $-0.301$
- [x] $-0.699$
- [ ] $0.0301$
- [ ] $1.301$
::: solution
$\log_{10} 0.2 = \log_{10}\dfrac{2}{10} = \log_{10} 2 - \log_{10} 10 \approx 0.301 - 1 = -0.699$。它必须是负数，因为$0.2 < 1$。
:::
:::

::: application 计算尺
计算尺是两把刻有对数刻度的尺子：数$x$印在离端点$\log_{10} x$远的地方。让一把尺子沿另一把滑动，就把两段距离$\log_{10} x + \log_{10} y$相加，由积的对数性质，印在总距离处的数就是$xy$。除法则是距离相减。工程师用计算尺做各种计算——桥梁、飞机以及早期航天计划的火箭——直到 20 世纪 70 年代袖珍计算器取代了它们。同样的思想保留在科学图表的对数坐标轴中。
:::

::: application 计算机中的对数
以$2$为底的对数度量一个问题能被减半多少次。计算机要在按字母顺序排列的一百万个名字中查找一个名字，可以先查中间的名字，舍去不可能包含它的那一半，然后重复。每查一次，名单就减半，所以最多大约需要$\log_2 1\,000\,000 \approx 20$次——而不是逐个检查多达一百万次。对十亿个名字，只需大约$30$次。这种方法叫做**二分查找**，它是搜索巨大数据库很快的原因之一。由换底公式，任何工作量像$\log_2 n$那样增长的算法，在相差一个常数因子的意义下也像$\log_{10} n$那样增长，所以计算机科学家常常只写“$\log n$”而不写底数。
:::

::: history
对数运算性质正是纳皮尔 1614 年发明对数的全部意义所在：它们把乘法变成加法，把开方变成除法。布里格斯（Henry Briggs）的以$10$为底的对数表（1617 年和 1624 年）使这些性质格外方便，因为移动一个数的小数点位置，只改变它的对数的整数部分。17 世纪 20 年代，冈特（Edmund Gunter）在尺子上画出了对数刻度，用一副分规把长度相加就能求出乘积；奥特雷德（William Oughtred）想到让两把这样的刻度尺相互滑动——这就是第一把计算尺。18 世纪，欧拉（Leonhard Euler）说明了如何把对数看作指数函数的反函数，本课程正是这样定义对数的。
:::

## 后续内容 {#sec-next}

幂的对数性质是解指数方程的关键：对$a^x = b$取对数，把它变成$x\log a = \log b$。这是[[exponentials-and-logarithms/exponential-equations]]的主要工具，在那里这些性质还把$y = ax^n$和$y = ab^x$的弯曲图像变成直线。在[[exponentials-and-logarithms/e-and-ln]]中，同样的性质对自然对数$\ln$成立；在微积分中，它们使我们能用“对数求导法”对积和幂求导。在整个科学中，用来展示跨越十的许多次幂的数据的对数坐标纸，也建立在积的对数性质上：沿坐标轴相等的距离表示相等的比。

::: summary
- **积的对数：**$\log_a(xy) = \log_a x + \log_a y$。**商的对数：**$\log_a\left(\dfrac{x}{y}\right) = \log_a x - \log_a y$。
- **幂的对数：**对每个实数$k$，$\log_a\left(x^k\right) = k\log_a x$；所以$\log_a\sqrt{x} = \tfrac{1}{2}\log_a x$，$\log_a\dfrac{1}{x} = -\log_a x$。
- 每条性质都是对数形式的指数运算法则；它们只对正数$x$、$y$成立。
- $\log_a(x + y)$没有运算性质，并且$\dfrac{\log_a x}{\log_a y} \ne \log_a\dfrac{x}{y}$。
- **换底公式：**$\log_a x = \dfrac{\log_c x}{\log_c a}$；在计算器上配合$\log_{10}$或$\ln$使用。
- 解对数方程：合并成一个对数，化成指数式，再检验原方程中每个对数的真数都是正数。
:::

## 习题

::: exercise 两个对数相加 {level=1 check="2"}
求$2\log_{10} 2 + \log_{10} 25$的值。
::: solution
$2\log_{10} 2 = \log_{10} 4$，而$\log_{10} 4 + \log_{10} 25 = \log_{10} 100 = 2$。
:::
:::

::: exercise 两个对数相减 {level=1 check="3"}
求$\log_2 40 - \log_2 5$的值。
::: solution
$\log_2 40 - \log_2 5 = \log_2 \dfrac{40}{5} = \log_2 8 = 3$。
:::
:::

::: exercise 换底 {level=1 check="1.748"}
用换底公式求$\log_7 30$，精确到$3$位小数。
::: solution
$\log_7 30 = \dfrac{\log_{10} 30}{\log_{10} 7} = \dfrac{1.47712\ldots}{0.84510\ldots} = 1.748$（精确到$3$位小数）。
:::
:::

::: exercise 用p和q表示 {level=2}
已知$\log_a 2 = p$，$\log_a 5 = q$，用$p$和$q$表示$\log_a 40$、$\log_a 0.4$和$\log_a \sqrt{50}$。
::: solution
$40 = 2^3 \times 5$，所以$\log_a 40 = 3p + q$。

$0.4 = \dfrac{2}{5}$，所以$\log_a 0.4 = p - q$。

$\sqrt{50} = \left(2 \times 5^2\right)^{1/2}$，所以$\log_a\sqrt{50} = \tfrac{1}{2}(p + 2q) = \tfrac{1}{2}p + q$。
:::
:::

::: exercise 积的方程 {level=2 check="2"}
解方程$\log_3(x + 1) + \log_3(x - 1) = 1$。
::: solution
合并：$\log_3\big((x+1)(x-1)\big) = 1$，所以$x^2 - 1 = 3$，$x^2 = 4$，得$x = 2$或$x = -2$。$x = -2$时两个真数都是负数，所以舍去。检验$x = 2$：$\log_3 3 + \log_3 1 = 1 + 0 = 1$。✓ 所以$x = 2$。
:::
:::

::: exercise 商的方程 {level=2 check="4"}
解方程$\log_2 x - \log_2(x - 3) = 2$。
::: solution
合并：$\log_2\dfrac{x}{x - 3} = 2$，所以$\dfrac{x}{x - 3} = 4$。于是$x = 4x - 12$，$3x = 12$，$x = 4$。检验：$\log_2 4 - \log_2 1 = 2 - 0 = 2$。✓
:::
:::

::: exercise 含平方的对数方程 {level=2 check="3"}
解方程$2\log_{10} x = \log_{10}(x + 6)$。
::: solution
由幂的对数性质得$\log_{10} x^2 = \log_{10}(x + 6)$。因为$\log_{10}$是增函数，对数相等则真数相等：$x^2 = x + 6$，所以$x^2 - x - 6 = (x - 3)(x + 2) = 0$。根$x = -2$舍去，因为原方程中的$\log_{10}(-2)$不存在。所以$x = 3$。检验：$2\log_{10} 3 = \log_{10} 9 = \log_{10}(3 + 6)$。✓
:::
:::

::: exercise 比较两个幂 {level=2}
用对数判断$5^{40}$和$7^{33}$哪个更大。
::: solution
$\log_{10} 5^{40} = 40\log_{10} 5 = 27.958\ldots$，$\log_{10} 7^{33} = 33\log_{10} 7 = 27.888\ldots$。前者更大，而$\log_{10}$是增函数，所以$5^{40} > 7^{33}$。
:::
:::

::: exercise 对数链 {level=3 check="3"}
求$\log_2 3 \times \log_3 4 \times \log_4 5 \times \log_5 6 \times \log_6 7 \times \log_7 8$的值。
::: hint
把每个因数写成两个常用对数的商。
:::
::: solution
由换底公式，$\log_k (k+1) = \dfrac{\log_{10}(k+1)}{\log_{10} k}$。乘积为

$$
\frac{\log_{10} 3}{\log_{10} 2} \times \frac{\log_{10} 4}{\log_{10} 3} \times \cdots \times \frac{\log_{10} 8}{\log_{10} 7} = \frac{\log_{10} 8}{\log_{10} 2} = \log_2 8 = 3,
$$

因为每个分子都与下一个分母约去。
:::
:::

::: exercise 以九为底与以三为底 {level=3 check="81"}
证明$\log_{a^2} x = \tfrac{1}{2}\log_a x$，并用它解方程$\log_9 x + \log_3 x = 6$。
::: hint
用换底公式换成以$a$为底。
:::
::: solution
由换底公式，$\log_{a^2} x = \dfrac{\log_a x}{\log_a a^2} = \dfrac{\log_a x}{2}$。

取$a = 3$：$\log_9 x = \tfrac{1}{2}\log_3 x$，所以方程变为$\tfrac{3}{2}\log_3 x = 6$，得$\log_3 x = 4$，$x = 3^4 = 81$。检验：$\log_9 81 = 2$，$\log_3 81 = 4$，和为$6$。✓
:::
:::

::: exercise 用另一种方法证明商的对数 {level=3}
只用积的对数性质和$\log_a 1 = 0$，证明商的对数性质$\log_a\left(\dfrac{x}{y}\right) = \log_a x - \log_a y$。
::: hint
对$\dfrac{x}{y} \times y = x$以及$y \times \dfrac{1}{y} = 1$使用积的对数性质。
:::
::: solution
因为$\dfrac{x}{y}$和$y$都是正数，且$\dfrac{x}{y} \times y = x$，由积的对数性质得

$$
\log_a\left(\frac{x}{y}\right) + \log_a y = \log_a x.
$$

两边减去$\log_a y$，就得到商的对数性质。（对于特殊情形，由$y \times \tfrac{1}{y} = 1$得$\log_a y + \log_a \tfrac{1}{y} = \log_a 1 = 0$，所以$\log_a \tfrac{1}{y} = -\log_a y$。）
:::
:::
