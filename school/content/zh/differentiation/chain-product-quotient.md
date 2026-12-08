用目前学过的知识，怎样求$y = (3x + 1)^5$的导数？可以用二项式定理把括号展开成六项，再逐项求导——很慢，而且容易出错。对$y = \sqrt{x^2 + 9}$，连这个办法也行不通：和的平方根是没法乘开的。而对于$x^2(3x - 1)^4$这样的积或$\dfrac{x}{x^2 + 1}$这样的商，单靠幂的求导法则无从下手。

这些函数都是由较简单的函数通过三种运算构成的：把一个函数放进另一个函数里，把两个函数相乘，以及用一个函数除以另一个函数。本课对每种运算各证明一条法则——**链式法则**、**积的求导法则**和**商的求导法则**——这样，凡是由能求导的部分构成的函数，本身也就能求导。结合下一章中$e^x$、$\ln x$、$\sin x$和$\cos x$的导数，它们能让你求出中学里遇到的几乎所有函数的导数。

## 链式法则

**复合函数**就是函数的函数，如[[functions-and-graphs/functions]]中所述。在$y = (3x + 1)^5$中，先把$x$变成$u = 3x + 1$（**内层**函数），再把$u$变成$y = u^5$（**外层**函数）。

::: definition 复合函数 {#def-composite}
若$y = f(u)$且$u = g(x)$，则$y = f(g(x))$是$x$的**复合函数**。函数$g$叫做**内层**函数，$f$叫做**外层**函数。
:::

当$x$变化时，$y$变化得有多快？如果$u$的变化速度是$x$的$3$倍，$y$的变化速度是$u$的$2$倍，那么$y$的变化速度就是$x$的$3 \times 2 = 6$倍。变化率沿着链条相乘。

::: theorem 链式法则 {#thm-chain}
若$y$是$u$的可导函数，$u$是$x$的可导函数，则

$$
\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}.
$$ {#eq-chain}

用函数记号表示：若$y = f(g(x))$，则$\dfrac{dy}{dx} = f'(g(x))\,g'(x)$。
:::

::: proof
让$x$有一个微小的改变量$\delta x$。于是$u$有某个改变量$\delta u$，从而$y$有改变量$\delta y$。只要$\delta u \ne 0$，由普通分数的运算得

$$
\frac{\delta y}{\delta x} = \frac{\delta y}{\delta u} \times \frac{\delta u}{\delta x}.
$$

当$\delta x \to 0$时，$\delta u$也趋近于$0$，因为$u$是$x$的可导（因而连续不断的）函数。所以$\dfrac{\delta u}{\delta x} \to \dfrac{du}{dx}$，$\dfrac{\delta y}{\delta u} \to \dfrac{dy}{du}$，而积的极限等于极限的积。这就得到[[#eq-chain]]。

只要对所有很小的$\delta x \ne 0$都有$\delta u \ne 0$，这个论证就是完整的，本课程中的函数都满足这一点。（如果$u$在任意靠近的点处又取到起始值，就需要一个稍微细致一些的论证，这在大学的数学分析中给出；法则仍然成立。）
:::

::: intuition 齿轮
设想三个齿轮排成一排。如果第一个齿轮每转一圈，中间的齿轮转$3$圈；中间的齿轮每转一圈，最后一个齿轮转$2$圈，那么第一个齿轮每转一圈，最后一个齿轮就转$6$圈。链式法则就是对逐点变化的变化率做同样的乘法：在每个$x$处，内层函数的“传动比”$\dfrac{du}{dx}$乘以外层函数在当前$u$值处的传动比$\dfrac{dy}{du}$。最后这个细节很重要：$\dfrac{dy}{du}$必须在$u = g(x)$处计算，这就是括号里面保持不变的原因。
:::

实际操作时：把内层函数当作一个字母，对外层函数求导，括号里面保持不变，再乘以内层函数的导数。

::: example 括号的幂 {#ex-bracket}
求$y = (3x + 1)^5$的导数。
::: solution
令$u = 3x + 1$，则$y = u^5$。于是

$$
\frac{dy}{du} = 5u^4, \qquad \frac{du}{dx} = 3,
$$

由链式法则

$$
\frac{dy}{dx} = 5u^4 \times 3 = 15(3x + 1)^4.
$$

熟练以后，可以不必引入$u$：“五乘括号的四次方，再乘括号的导数$3$”。先把$(3x + 1)^5$展开，再对六项逐项求导，也会得到同样的结果，但工作量大得多，出错的机会也多得多。
:::
:::

::: example 和的平方根 {#ex-root}
求曲线$y = \sqrt{x^2 + 9}$在点$(4, 5)$处的斜率。
::: solution
写成$y = (x^2 + 9)^{1/2}$。外层函数是幂$u^{1/2}$，导数为$\tfrac12u^{-1/2}$；内层函数$u = x^2 + 9$的导数为$2x$。所以

$$
\frac{dy}{dx} = \tfrac12(x^2 + 9)^{-1/2} \times 2x = \frac{x}{\sqrt{x^2 + 9}}.
$$

当$x = 4$时，$\sqrt{16 + 9} = 5$，所以斜率为$\dfrac45$。
:::
:::

::: widget plot
f: sqrt(x^2 + 9); x/sqrt(x^2 + 9)
x: -8, 8
y: -1.5, 9
labels: y = \sqrt{x^2 + 9}; \dfrac{dy}{dx}
tangent: 4
caption: [[#ex-root]]中的曲线及其导函数。把切线拖到$x = 4$处：它的斜率是$0.8$。远离原点时，曲线看起来像直线$y = \pm x$，斜率趋近于$\pm 1$。
:::

::: warning 不要忘记内层函数的导数
使用链式法则最常见的错误是只对外层函数求导：写成$\dfrac{d}{dx}(3x + 1)^5 = 5(3x + 1)^4$，漏掉因数$3$。可以展开一个简单的情形来检验：$(3x + 1)^2 = 9x^2 + 6x + 1$的导数是$18x + 6 = 6(3x + 1)$，即$2(3x + 1) \times 3$，而不是$2(3x + 1)$。
:::

::: quiz
$y = \dfrac{1}{(2x - 1)^3}$的导数是什么？
- [ ] $-\dfrac{3}{(2x - 1)^4}$
- [x] $-\dfrac{6}{(2x - 1)^4}$
- [ ] $\dfrac{1}{3(2x - 1)^2 \cdot 2}$
- [ ] $-\dfrac{6}{(2x - 1)^2}$
::: solution
写成$y = (2x - 1)^{-3}$。外层导数是$-3(2x - 1)^{-4}$，内层导数是$2$，所以$\dfrac{dy}{dx} = -6(2x - 1)^{-4} = -\dfrac{6}{(2x - 1)^4}$。第一个选项漏掉了内层导数$2$。
:::
:::

链式法则可以多次使用。如果一个函数由三层构成，它的导数就是三个变化率的积，每层一个，从外向内依次求。

::: example 三环的链条 {#ex-three}
求$y = \sqrt{1 + (2x + 1)^3}$的导数，并求$x = 0$处的斜率。
::: solution
共有三层：$v = 2x + 1$，然后$u = 1 + v^3$，然后$y = u^{1/2}$。它们的导数是

$$
\frac{dy}{du} = \frac{1}{2\sqrt{u}}, \qquad \frac{du}{dv} = 3v^2, \qquad \frac{dv}{dx} = 2.
$$

相乘得

$$
\frac{dy}{dx} = \frac{1}{2\sqrt{1 + (2x + 1)^3}} \times 3(2x + 1)^2 \times 2 = \frac{3(2x + 1)^2}{\sqrt{1 + (2x + 1)^3}}.
$$

当$x = 0$时，$2x + 1 = 1$，$\sqrt{1 + 1} = \sqrt2$，所以斜率为$\dfrac{3}{\sqrt2} = \dfrac{3\sqrt2}{2} \approx 2.12$。
:::
:::

::: application 机器学习中的链式法则
神经网络是由简单函数组成的一条长链：每一层接收上一层的数，把它们组合起来，再把结果传下去。为了训练网络，计算机需要求出最终误差对链条深处每一个可调整的数的导数。所用的方法叫做**反向传播**，就是从输出端向后系统地应用链式法则：每一层的变化率乘以它后面所有层的变化率，和[[#ex-three]]完全一样，只是链条有数百万环。每当这样的系统从一个例子中学习时，它都在大规模地做本节的计算。
:::

## 把导数倒过来

有时$x$是作为$y$的函数给出的，例如$x = y^3 + y$，而要把它改写成用$x$表示$y$却很麻烦，甚至不可能。链式法则仍然能给出$\dfrac{dy}{dx}$。

::: theorem 反函数的导数 {#thm-inverse}
若$x$是$y$的可导函数，且$\dfrac{dx}{dy} \ne 0$，则

$$
\frac{dy}{dx} = \frac{1}{\;\dfrac{dx}{dy}\;}.
$$
:::

::: proof
把$y$看作$x$的函数，$x$又看作$y$的函数。从$y$到$x$再回到$y$，得到的就是$y$本身，它对$y$的导数是$1$。由链式法则，

$$
\frac{dy}{dx} \times \frac{dx}{dy} = \frac{dy}{dy} = 1,
$$

再除以$\dfrac{dx}{dy} \ne 0$即得结论。从几何上看，交换$x$和$y$的角色就是把图像关于直线$y = x$作对称，这会把斜率$m$变成$\dfrac1m$。
:::

::: example 用y表示x的情形 {#ex-inverse}
一条曲线的方程为$x = y^3 + y$。求曲线在$y = 1$的点处的斜率。
::: solution
$\dfrac{dx}{dy} = 3y^2 + 1$，当$y = 1$时它等于$4$。所以该点处$\dfrac{dy}{dx} = \dfrac14$。这个点是$(2, 1)$，因为$x = 1 + 1 = 2$。从$x = y^3 + y$中解出$y$需要三次方程的求根公式；我们根本用不着它。
:::
:::

## 积的求导法则

积的导数不等于导数的积：$x \cdot x = x^2$的导数是$2x$，但$1 \times 1 = 1$。正确的法则有两项。

::: theorem 积的求导法则 {#thm-product}
若$u$和$v$是$x$的可导函数，则

$$
\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}.
$$ {#eq-product}
:::

::: proof
把两个函数记作$u(x)$和$v(x)$。加上再减去$u(x + h)v(x)$，得

$$
u(x + h)v(x + h) - u(x)v(x) = u(x + h)\bigl[v(x + h) - v(x)\bigr] + v(x)\bigl[u(x + h) - u(x)\bigr].
$$

除以$h$：

$$
\frac{u(x + h)v(x + h) - u(x)v(x)}{h} = u(x + h)\,\frac{v(x + h) - v(x)}{h} + v(x)\,\frac{u(x + h) - u(x)}{h}.
$$

当$h \to 0$时，两个差商分别趋近于$v'(x)$和$u'(x)$，而$u(x + h) \to u(x)$，因为可导函数没有跳跃。所以$uv$的导数是$u(x)v'(x) + v(x)u'(x)$。
:::

::: intuition 变大的长方形
把$uv$想象成边长为$u$和$v$的长方形的面积。当$x$稍有变化时，两边分别增长$\delta u$和$\delta v$。面积增加了沿一边的窄条$u\,\delta v$、沿另一边的窄条$v\,\delta u$，以及一个很小的角块$\delta u\,\delta v$。除以$\delta x$，再令$\delta x \to 0$：角块是两个小量的积，它消失了，剩下$u\dfrac{dv}{dx} + v\dfrac{du}{dx}$。
:::

::: example 含有复合函数的积 {#ex-product}
求$y = x^2(3x - 1)^4$的导数，结果写成因式分解的形式。
::: solution
令$u = x^2$，$v = (3x - 1)^4$。则$\dfrac{du}{dx} = 2x$，由链式法则，$\dfrac{dv}{dx} = 4(3x - 1)^3 \times 3 = 12(3x - 1)^3$。由积的求导法则，

$$
\frac{dy}{dx} = x^2 \cdot 12(3x - 1)^3 + (3x - 1)^4 \cdot 2x.
$$

两项都含有$2x(3x - 1)^3$。把它提出来：

$$
\frac{dy}{dx} = 2x(3x - 1)^3\bigl[6x + (3x - 1)\bigr] = 2x(3x - 1)^3(9x - 1).
$$

因式分解的形式一眼就能看出斜率在哪里为零：$x = 0$、$x = \tfrac13$和$x = \tfrac19$。
:::
:::

::: example 一个驻点 {#ex-product-stationary}
求$y = x\sqrt{4 - x}$在$0 < x < 4$内的驻点。
::: solution
令$u = x$，$v = (4 - x)^{1/2}$，则$\dfrac{du}{dx} = 1$，$\dfrac{dv}{dx} = \tfrac12(4 - x)^{-1/2} \times (-1) = -\dfrac{1}{2\sqrt{4 - x}}$。于是

$$
\frac{dy}{dx} = \sqrt{4 - x} - \frac{x}{2\sqrt{4 - x}} = \frac{2(4 - x) - x}{2\sqrt{4 - x}} = \frac{8 - 3x}{2\sqrt{4 - x}},
$$

这里把各项通分为公分母$2\sqrt{4 - x}$。当$x = \tfrac83$时它为零，此时$y = \tfrac83\sqrt{\tfrac43} = \tfrac83 \cdot \tfrac{2}{\sqrt3} = \dfrac{16\sqrt3}{9} \approx 3.08$。分子$8 - 3x$在$x = \tfrac83$之前为正，之后为负，所以由一阶导数判别法，这是一个极大值点。
:::
:::

## 商的求导法则

::: theorem 商的求导法则 {#thm-quotient}
若$u$和$v$是$x$的可导函数，且$v \ne 0$，则

$$
\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\dfrac{du}{dx} - u\dfrac{dv}{dx}}{v^2}.
$$ {#eq-quotient}
:::

::: proof
写成$\dfrac{u}{v} = u \cdot v^{-1}$。由链式法则，$\dfrac{d}{dx}\bigl(v^{-1}\bigr) = -v^{-2}\dfrac{dv}{dx}$。由积的求导法则，

$$
\frac{d}{dx}\bigl(u v^{-1}\bigr) = u \cdot\left(-v^{-2}\frac{dv}{dx}\right) + v^{-1}\frac{du}{dx} = \frac{-u\dfrac{dv}{dx}}{v^2} + \frac{v\dfrac{du}{dx}}{v^2},
$$

最后一步把$v^{-1}$写成$\dfrac{v}{v^2}$。把两个分式合并即得[[#eq-quotient]]。
:::

商的求导法则其实只是一种便利：每个商都可以看作与负指数幂的积来求导，证明正是这样做的。它之所以值得专门列出，是因为它把结果写在同一个分母$v^2$上，当我们想知道导数在哪里为零（看分子）或导数的符号（分母$v^2$从不为负）时，这是最有用的形式。如果只需要导数在某一点处的值，两种做法都可以。

::: warning 商的求导法则中顺序很重要
由于有减号，商的求导法则不是对称的：$v\,u' - u\,v'$是$u\,v' - v\,u'$的相反数。顺序弄错会使每个答案的符号都反过来，把极大值变成极小值。一个可靠的记法是：“分母乘分子的导数，减去分子乘分母的导数，再除以分母的平方”。相比之下，积的求导法则两项的顺序可以随意。
:::

::: example 一个有理函数 {#ex-quotient}
求$y = \dfrac{x}{x^2 + 1}$的驻点，并判断其类型。
::: solution
令$u = x$，$v = x^2 + 1$，则$u' = 1$，$v' = 2x$。由商的求导法则，

$$
\frac{dy}{dx} = \frac{(x^2 + 1)\cdot 1 - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}.
$$

分母总是正的，所以$\dfrac{dy}{dx} = 0$当且仅当$1 - x^2 = 0$，即$x = \pm 1$。驻点是$\left(1, \tfrac12\right)$和$\left(-1, -\tfrac12\right)$。

$\dfrac{dy}{dx}$的符号就是$1 - x^2$的符号：当$x < -1$时为负，当$-1 < x < 1$时为正，当$x > 1$时为负。所以$\left(-1, -\tfrac12\right)$是极小值点，$\left(1, \tfrac12\right)$是极大值点。这里用分子的符号来判断，比求二阶导数快，因为求二阶导数还要再用一次商的求导法则。
:::
:::

::: widget plot
f: x/(x^2 + 1); (1 - x^2)/(x^2 + 1)^2
x: -5, 5
y: -1.2, 1.2
labels: y = \dfrac{x}{x^2 + 1}; \dfrac{dy}{dx}
points: 1,0.5; -1,-0.5
caption: [[#ex-quotient]]中的曲线（它的图像在两端都以$x$轴为渐近线）及其导数。导数在$x = \pm 1$处为零，在两者之间为正，在两侧为负，所以曲线从极小值点上升到极大值点，在两侧下降。
:::

::: example 有理函数曲线的切线 {#ex-quotient-tangent}
求曲线$y = \dfrac{2x + 3}{x - 1}$在$x = 2$的点处的切线方程。
::: solution
当$x = 2$时，$y = \dfrac{7}{1} = 7$。取$u = 2x + 3$，$v = x - 1$，

$$
\frac{dy}{dx} = \frac{(x - 1)\cdot 2 - (2x + 3)\cdot 1}{(x - 1)^2} = \frac{-5}{(x - 1)^2}.
$$

当$x = 2$时斜率为$-5$，所以切线为$y - 7 = -5(x - 2)$，即$y = -5x + 17$。

注意，对每个$x \ne 1$，$\dfrac{dy}{dx}$都是负的：曲线在竖直渐近线$x = 1$的两侧处处下降。
:::
:::

::: quiz
求$y = x^3\sqrt{2x + 1}$的导数需要用哪些法则？
- [ ] 只用积的求导法则
- [ ] 只用链式法则
- [x] 积的求导法则，并对$\sqrt{2x + 1}$使用链式法则
- [ ] 商的求导法则
::: solution
最后一步运算是$x^3$乘$\sqrt{2x + 1}$，所以先用积的求导法则。其中一个因式是复合函数$(2x + 1)^{1/2}$，它的导数$\tfrac12(2x + 1)^{-1/2} \times 2 = \dfrac{1}{\sqrt{2x + 1}}$要用链式法则。合起来，$\dfrac{dy}{dx} = 3x^2\sqrt{2x + 1} + \dfrac{x^3}{\sqrt{2x + 1}}$。
:::
:::

## 选择方法

有三条法则可用时，第一步是认清函数是怎样构成的。看看对给定的$x$求函数值时**最后**一步运算是什么：如果是把括号乘方或开方，就从链式法则开始；如果是两部分相乘，用积的求导法则；如果是相除，用商的求导法则。然后用同样的方法对每一部分求导，法则可以根据需要一层层嵌套。

有两个省时的捷径。分子是常数的商，如$\dfrac{5}{(x^2 + 1)^2}$，最好写成$5(x^2 + 1)^{-2}$，用链式法则求导。分母是$x$的单个幂的商，如$\dfrac{x^3 - 4}{x^2}$，最好拆成$x - 4x^{-2}$，逐项求导。求导之后还要因式分解：分解后的导数能立即显示它的零点和符号，而这正是求驻点和判断增减的问题所需要的。

::: example 两种方法得同一结果 {#ex-two-ways}
先用商的求导法则、再用拆分分式的方法求$y = \dfrac{x^3 - 4}{x^2}$的导数，并验证两个结果一致。
::: solution
**商的求导法则。** 取$u = x^3 - 4$，$v = x^2$，则$u' = 3x^2$，$v' = 2x$，所以

$$
\frac{dy}{dx} = \frac{x^2 \cdot 3x^2 - (x^3 - 4)\cdot 2x}{x^4} = \frac{3x^4 - 2x^4 + 8x}{x^4} = \frac{x^4 + 8x}{x^4} = 1 + \frac{8}{x^3}.
$$

**拆分。** $y = \dfrac{x^3}{x^2} - \dfrac{4}{x^2} = x - 4x^{-2}$，所以$\dfrac{dy}{dx} = 1 + 8x^{-3} = 1 + \dfrac{8}{x^3}$。

两个结果一致，这是必然的：这些法则都由同一个定义推出，所以每条正确的途径都得到同一个导数。第二种方法更短，这就是值得留意它的原因。比较两种途径也是检验一个没把握的答案的极好方法。
:::
:::

::: remark 可导函数是连续的
积的求导法则的证明用到了这样一个事实：当$u$可导时，$h \to 0$时$u(x + h) \to u(x)$。理由如下。对$h \ne 0$，

$$
u(x + h) - u(x) = \frac{u(x + h) - u(x)}{h} \times h.
$$

当$h \to 0$时，第一个因式趋近于有限数$u'(x)$，第二个趋近于$0$，所以积趋近于$0$。因此可导函数不会跳跃：凡是有切线的地方，它的图像都是连续不断的。反过来则不成立，[[differentiation/first-principles]]中$\lvert x\rvert$的尖角就说明了这一点。
:::

::: history
莱布尼茨（Leibniz）的论文《求极大值和极小值的新方法》（*Nova methodus pro maximis et minimis*，1684）是微分学的第一次发表，其中已经包含和、积、商、幂与根式的求导法则，用他的$d$记号写出：用现代符号表示就是$d(xv) = x\,dv + v\,dx$。莱布尼茨的记号使链式法则看起来像分数约分，$\dfrac{dy}{du}\cdot\dfrac{du}{dx} = \dfrac{dy}{dx}$，这正是它在欧洲大陆胜过牛顿的点记号的原因之一。第一本微积分教科书，洛必达（Guillaume de l'Hôpital）的《无穷小分析》（*Analyse des infiniment petits*，1696），把这些法则教给了整整一代数学家。
:::

## 后续内容

链式法则、积与商的求导法则适用于所有可导函数，而不只是幂函数。在[[differentiation/exponentials-and-trig]]中，它们与$e^x$、$\ln x$、$\sin x$和$\cos x$的导数结合使用；在[[differentiation/implicit-and-parametric]]中，链式法则成为主要工具。在积分中，每条法则都有一个逆过程：链式法则对应[[integration/integration-by-substitution]]，积的求导法则对应[[integration/integration-by-parts]]。

::: summary
- 链式法则：若$y = f(u)$且$u = g(x)$，则$\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$；对外层求导，里面保持不变，再乘以内层的导数。
- 当$x$作为$y$的函数给出时，$\dfrac{dy}{dx} = 1 \Big/ \dfrac{dx}{dy}$。
- 积的求导法则：$\dfrac{d}{dx}(uv) = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$。
- 商的求导法则：$\dfrac{d}{dx}\left(\dfrac uv\right) = \dfrac{v\,u' - u\,v'}{v^2}$；分子的顺序很重要。
- 找出最后一步运算来选择法则；分子为常数和分母为单个幂的情形有捷径。
- 把导数因式分解，以求驻点并判断斜率的符号。
:::

## 习题

::: exercise 括号的幂 {level=1 check="8"}
求$y = (2x - 5)^4$的导数，并求$x = 3$处的斜率。
::: solution
$\dfrac{dy}{dx} = 4(2x - 5)^3 \times 2 = 8(2x - 5)^3$。当$x = 3$时，$2x - 5 = 1$，所以斜率为$8$。
:::
:::

::: exercise 一个积 {level=1 check="28"}
用积的求导法则求$y = x^2(x + 1)^3$的导数，并求$x = 1$时$\dfrac{dy}{dx}$的值。
::: solution
$\dfrac{dy}{dx} = 2x(x + 1)^3 + x^2 \cdot 3(x + 1)^2 = x(x + 1)^2(5x + 2)$。当$x = 1$时：$1 \times 4 \times 7 = 28$（或$2 \times 8 + 3 \times 4 = 28$）。
:::
:::

::: exercise 一个商 {level=1 check="1/3"}
求$y = \dfrac{x}{x + 3}$的导数，并求原点处的斜率。
::: solution
$\dfrac{dy}{dx} = \dfrac{(x + 3)\cdot 1 - x \cdot 1}{(x + 3)^2} = \dfrac{3}{(x + 3)^2}$。当$x = 0$时它等于$\dfrac39 = \dfrac13$。
:::
:::

::: exercise 一次函数的平方根 {level=2 check="4/5"}
求曲线$y = \sqrt{1 + 8x}$在$x = 3$的点处的斜率。
::: solution
$y = (1 + 8x)^{1/2}$，所以$\dfrac{dy}{dx} = \tfrac12(1 + 8x)^{-1/2} \times 8 = \dfrac{4}{\sqrt{1 + 8x}}$。当$x = 3$时，$\sqrt{25} = 5$，所以斜率为$\dfrac45$。
:::
:::

::: exercise x是y的函数 {level=2 check="1/4"}
一条曲线的方程为$x = y^2 + 2y$。用$y$表示$\dfrac{dy}{dx}$，并求它在点$(3, 1)$处的值。
::: solution
$\dfrac{dx}{dy} = 2y + 2$，所以$\dfrac{dy}{dx} = \dfrac{1}{2y + 2}$。当$y = 1$时它等于$\dfrac14$。
:::
:::

::: exercise 一个极小值 {level=2 check="2+2*sqrt(2)"}
求$y = \dfrac{x^2 + 1}{x - 1}$的驻点的横坐标，以及$y$的极小值。
::: hint
用商的求导法则后，分子是一个不能因式分解的二次式；用求根公式。
:::
::: solution
$\dfrac{dy}{dx} = \dfrac{(x - 1)\cdot 2x - (x^2 + 1)}{(x - 1)^2} = \dfrac{x^2 - 2x - 1}{(x - 1)^2}$。当$x^2 - 2x - 1 = 0$时它为零，所以$x = 1 \pm \sqrt2$。

$\dfrac{dy}{dx}$的符号与$x^2 - 2x - 1$相同，它在两根之间为负，在两根之外为正。所以$x = 1 - \sqrt2$是极大值点，$x = 1 + \sqrt2$是极小值点。此时$x^2 = 3 + 2\sqrt2$，所以

$$
y = \frac{4 + 2\sqrt2}{\sqrt2} = 2\sqrt2 + 2 \approx 4.83.
$$
:::
:::

::: exercise 一个简洁的导数 {level=3}
证明$\dfrac{d}{dx}\left(\dfrac{x}{\sqrt{x^2 + 1}}\right) = \dfrac{1}{(x^2 + 1)^{3/2}}$。
::: hint
用商的求导法则，然后把分子和分母同乘$\sqrt{x^2 + 1}$。
:::
::: solution
取$u = x$，$v = (x^2 + 1)^{1/2}$，则$u' = 1$，$v' = \dfrac{x}{\sqrt{x^2 + 1}}$（由链式法则，如[[#ex-root]]）。由商的求导法则得

$$
\frac{\sqrt{x^2 + 1} - \dfrac{x^2}{\sqrt{x^2 + 1}}}{x^2 + 1} = \frac{(x^2 + 1) - x^2}{(x^2 + 1)\sqrt{x^2 + 1}} = \frac{1}{(x^2 + 1)^{3/2}},
$$

这里把分子和分母同乘了$\sqrt{x^2 + 1}$。
:::
:::

::: exercise 用反函数法则求根式的导数 {level=3}
设$q$是正整数，$y = x^{1/q}$，$x > 0$。用[[#thm-inverse]]证明$\dfrac{dy}{dx} = \dfrac1q x^{\frac1q - 1}$，从而幂的求导法则对$n = \dfrac1q$成立。
::: hint
于是$x = y^q$，而你会求正整数次幂的导数。
:::
::: solution
由$y = x^{1/q}$得$x = y^q$，所以$\dfrac{dx}{dy} = qy^{q-1}$，当$y > 0$时它不为零。由[[#thm-inverse]]，

$$
\frac{dy}{dx} = \frac{1}{qy^{q-1}} = \frac1q\bigl(x^{1/q}\bigr)^{1-q} = \frac1q x^{\frac{1-q}{q}} = \frac1q x^{\frac1q - 1}.
$$

再结合链式法则，$x^{p/q} = \bigl(x^{1/q}\bigr)^p$的导数为$p\bigl(x^{1/q}\bigr)^{p-1} \cdot \dfrac1q x^{\frac1q - 1} = \dfrac pq x^{\frac pq - 1}$，这就证明了幂的求导法则对每个有理数指数成立。
:::
:::

::: exercise 两个驻点 {level=3 check="8192/3125"}
求$f(x) = x(x - 2)^4$的驻点，判断其类型，并把极大值写成精确的分数。
::: hint
提出$(x - 2)^3$，把$f'(x)$因式分解。
:::
::: solution
由积的求导法则，$f'(x) = (x - 2)^4 + x \cdot 4(x - 2)^3 = (x - 2)^3\bigl[(x - 2) + 4x\bigr] = (x - 2)^3(5x - 2)$。驻点：$x = \tfrac25$和$x = 2$。

符号：当$x < \tfrac25$时两个因式都为负，所以$f' > 0$；当$\tfrac25 < x < 2$时，$(x - 2)^3 < 0$且$5x - 2 > 0$，所以$f' < 0$；当$x > 2$时两个都为正，所以$f' > 0$。所以$x = \tfrac25$是极大值点，$x = 2$是极小值点，$f(2) = 0$。

极大值为$f\left(\tfrac25\right) = \tfrac25\left(-\tfrac85\right)^4 = \tfrac25 \cdot \tfrac{4096}{625} = \tfrac{8192}{3125} \approx 2.62$。
:::
:::
