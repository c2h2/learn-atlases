试着对$x e^x$积分。没有括号可以展开，也没有哪个内层函数的导数作为因式出现，所以幂函数的积分法则和[[integration/integration-by-substitution]]都帮不上忙。$x\sin x$、$x^2e^{x}$和$x\ln x$也是如此：每一个都是两类截然不同的函数的乘积。那么单独的$\ln x$呢？我们知道它的导数$\dfrac1x$，却还不知道它的积分。

求导时，乘积由**乘积的求导法则**处理，所以自然想到把这条法则倒过来。得到的结果——**分部积分法**——并不能一步完成任务。它是用一个积分换另一个积分——如果换得好，新的积分就比原来的容易。本课证明这个公式，说明如何选择两部分使这种交换有利，并用它求$\ln x$的积分、幂函数与指数函数或三角函数之积的积分，甚至求原来的积分又重新出现的那种乘积的积分。和积分中一贯的做法一样，每个答案都可以用求导来检验，而对分部积分法来说这种检验格外值得，因为这个方法包含好几个步骤和好几个负号，很容易出错。

## 乘积求导法则的逆用

::: theorem 分部积分法 {#thm-parts}
如果$u$和$v$都是$x$的可导函数，那么

$$
\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx.
$$ {#eq-parts}
:::

::: proof
由[[differentiation/chain-product-quotient]]中的乘积求导法则，

$$
\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}.
$$

两边对$x$积分。左边积分后回到$uv$（一个导数的原函数就是函数本身，至多相差一个常数），所以

$$
uv = \int u\frac{dv}{dx}\,dx + \int v\frac{du}{dx}\,dx.
$$

移项即得[[#eq-parts]]。积分常数可以并入剩下的不定积分中，最后写成一个$c$。
:::

::: intuition 矩形的两块
设当$x$从$a$变到$b$时$u$和$v$都增大，在以$u$轴和$v$轴为坐标轴的平面上，把点$(u, v)$画成一条曲线。从原点到终点$\bigl(u(b), v(b)\bigr)$的大矩形面积为$u(b)v(b)$；到起点的小矩形面积为$u(a)v(a)$。它们之间的 L 形差被曲线分成两块：一块在曲线与$v$轴之间，面积为$\displaystyle\int u\,dv$；另一块在曲线与$u$轴之间，面积为$\displaystyle\int v\,du$。所以两个积分之和等于$\bigl[uv\bigr]_a^b$，这就是分部积分法。如果两块中的一块难以度量，这个公式让我们度量另一块，再从两矩形的差中减去它。
:::

使用这个公式时，把被积函数分成两个因式：一个叫作$u$，我们要对它**求导**；另一个叫作$\dfrac{dv}{dx}$，我们要对它**积分**得到$v$。于是公式把原来的积分换成$uv$减去一个新的积分$\displaystyle\int v\dfrac{du}{dx}\,dx$。全部的技巧在于选择拆分方式，使这个新的积分更简单。

::: example 幂乘指数函数 {#ex-xex}
求$\displaystyle\int xe^x\,dx$。
::: solution
令$u = x$，这样求导后它会变简单：$\dfrac{du}{dx} = 1$。令$\dfrac{dv}{dx} = e^x$，所以$v = e^x$。由[[#eq-parts]]，

$$
\int xe^x\,dx = xe^x - \int e^x \cdot 1\,dx = xe^x - e^x + c = (x - 1)e^x + c.
$$

用乘积求导法则检验：$\dfrac{d}{dx}\bigl[(x - 1)e^x\bigr] = e^x + (x - 1)e^x = xe^x$。
:::
:::

如果反过来选择，$u = e^x$，$\dfrac{dv}{dx} = x$，会怎样？那么$v = \dfrac{x^2}{2}$，公式给出$\dfrac{x^2}{2}e^x - \displaystyle\int\dfrac{x^2}{2}e^x\,dx$。新的积分比原来的**更难**：$x$的次数不降反升。公式仍然成立，但它把我们引向了倒退。

::: warning u 选反了
分部积分法总能给出一个正确的等式，但只有好的选择才能带来进展。选$u$为求导后变简单的那个因式（$x$的幂降低一次；$\ln x$变成$\dfrac1x$），选$\dfrac{dv}{dx}$为积分后不会变糟的因式（$e^x$、$\sin x$、$\cos x$仍是同一类函数）。如果新的积分看起来比开始时的更难，就回头交换两者。
:::

::: example 幂乘余弦 {#ex-xcos}
求$\displaystyle\int x\cos x\,dx$。
::: solution
令$u = x$，$\dfrac{dv}{dx} = \cos x$。则$\dfrac{du}{dx} = 1$，$v = \sin x$。所以

$$
\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x - (-\cos x) + c = x\sin x + \cos x + c.
$$

注意两个负号：公式减去新的积分，而$\sin x$的积分是$-\cos x$，所以结果是正号。检验：$\dfrac{d}{dx}(x\sin x + \cos x) = \sin x + x\cos x - \sin x = x\cos x$。
:::
:::

::: quiz
用分部积分法求$\displaystyle\int x\sin 3x\,dx$，哪种选择最好？
- [x] $u = x$，$\dfrac{dv}{dx} = \sin 3x$
- [ ] $u = \sin 3x$，$\dfrac{dv}{dx} = x$
- [ ] $u = x\sin 3x$，$\dfrac{dv}{dx} = 1$
- [ ] 这里不能用分部积分法
::: solution
对$x$求导得$1$，使新的积分更简单，而$\sin 3x$可以毫无困难地积分为$-\tfrac13\cos 3x$。积分变为$-\tfrac13x\cos 3x + \tfrac13\displaystyle\int\cos 3x\,dx = -\tfrac13x\cos 3x + \tfrac19\sin 3x + c$。第二种选择会使$x$的次数升高。
:::
:::

## ln x 的积分

对数是一个经典的例子，其诀窍是在看似没有乘积的地方看出乘积。写成$\ln x = \ln x \times 1$。

::: theorem ln x 的积分 {#thm-ln}
当$x > 0$时，

$$
\int \ln x\,dx = x\ln x - x + c.
$$ {#eq-lnx}
:::

::: proof
令$u = \ln x$，$\dfrac{dv}{dx} = 1$。则$\dfrac{du}{dx} = \dfrac1x$，$v = x$。由[[#eq-parts]]，

$$
\int \ln x\,dx = x\ln x - \int x\cdot\frac1x\,dx = x\ln x - \int 1\,dx = x\ln x - x + c.
$$

检验：$\dfrac{d}{dx}(x\ln x - x) = \ln x + x\cdot\dfrac1x - 1 = \ln x$。
:::

对数必须作$u$，而不是$\dfrac{dv}{dx}$：我们还不知道怎样对$\ln x$积分（这正是要问的问题），但我们当然能对它求导，而求导把它变成友好得多的$\dfrac1x$。只要$\ln x$乘以$x$的幂，同样的思路就行得通。

::: example 幂乘对数 {#ex-xlnx}
计算$\displaystyle\int_1^e x\ln x\,dx$。
::: solution
令$u = \ln x$，$\dfrac{dv}{dx} = x$，所以$\dfrac{du}{dx} = \dfrac1x$，$v = \dfrac{x^2}{2}$。于是

$$
\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac1x\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4} + c.
$$

利用$\ln e = 1$和$\ln 1 = 0$，

$$
\int_1^e x\ln x\,dx = \left(\frac{e^2}{2} - \frac{e^2}{4}\right) - \left(0 - \frac14\right) = \frac{e^2}{4} + \frac14 = \frac{e^2 + 1}{4} \approx 2.10.
$$

这里与通常的建议相反，被积分的是幂$x$这个因式，因为另一种选择需要对$\ln x$乘以某个东西积分。
:::
:::

::: widget plot
f: x ln(x) - x; ln(x)
x: 0.05, 5
y: -2, 4
labels: y = x\ln x - x; y = \ln x
tangent: 2
caption: 原函数$x\ln x - x$和函数$\ln x$本身。沿第一条曲线拖动切线，把它的斜率与第二条曲线的高度作比较：两者总是相等。原函数在$x = 1$处（$\ln x$在此变号）有极小值，在$x > 1$时（此时$\ln x > 0$）递增。
:::

### 大致的优先顺序

有一个几乎对所有中学积分都适用的记忆方法：在下面的列表中，选被积函数中最先出现的那一类函数作$u$：

1. **对**数函数，如$\ln x$；
2. **幂**函数（代数函数），如$x$、$x^2$、$\sqrt x$；
3. **三**角函数和**指**数函数，如$\sin x$、$\cos x$、$e^{x}$。

这就是口诀“对幂三指”。列表中靠前的函数求导后变简单；靠后的函数容易积分。这是一个指导，而不是定律，而$\ln x$本身的积分（其中“另一个因式”是$1$）说明它也可以用于隐藏的乘积。

例外是存在的，值得认清。在$\displaystyle\int x^3e^{x^2}\,dx$中，按指导应取$u = x^3$，但$e^{x^2}$不能单独积分。出路是换一种方式拆分乘积：$x^3e^{x^2} = x^2 \cdot xe^{x^2}$。现在取$u = x^2$，$\dfrac{dv}{dx} = xe^{x^2}$，后者**可以**用逆用链式法则积分，得$v = \tfrac12e^{x^2}$。于是

$$
\int x^3e^{x^2}\,dx = \tfrac12x^2e^{x^2} - \int xe^{x^2}\,dx = \tfrac12x^2e^{x^2} - \tfrac12e^{x^2} + c = \tfrac12\bigl(x^2 - 1\bigr)e^{x^2} + c.
$$

这里的启示是，两个“部分”不必是显而易见的那两个因式。只要叫作$\dfrac{dv}{dx}$的那部分能积分，并且得到的积分比原来的容易，任何拆分都可以。

::: quiz
$\displaystyle\int 2x\ln x\,dx$等于哪一个？
- [ ] $x^2\ln x + c$
- [x] $x^2\ln x - \dfrac{x^2}{2} + c$
- [ ] $2\ln x - 2x + c$
- [ ] $x^2\bigl(x\ln x - x\bigr) + c$
::: solution
取$u = \ln x$，$\dfrac{dv}{dx} = 2x$，所以$v = x^2$：积分为$x^2\ln x - \displaystyle\int x^2\cdot\frac1x\,dx = x^2\ln x - \frac{x^2}{2} + c$。第一个选项漏掉了第二个积分；最后一个把两个因式分别积分再相乘，这是绝对不允许的。
:::
:::

## 用分部积分法求定积分

对于定积分，$uv$部分像任何其他原函数一样在上下限之间求值。

::: theorem 带积分限的分部积分法 {#thm-parts-def}
$$
\int_a^b u\frac{dv}{dx}\,dx = \Bigl[uv\Bigr]_a^b - \int_a^b v\frac{du}{dx}\,dx.
$$
:::

::: proof
由微积分基本定理，$\displaystyle\int_a^b \frac{d}{dx}(uv)\,dx = \bigl[uv\bigr]_a^b$。因此把乘积求导法则从$a$到$b$积分，得$\bigl[uv\bigr]_a^b = \displaystyle\int_a^b u\frac{dv}{dx}\,dx + \int_a^b v\frac{du}{dx}\,dx$，移项即证得结论。
:::

::: example 一个拱形下方的面积 {#ex-xsin}
求当$0 \le x \le \pi$时曲线$y = x\sin x$与$x$轴之间区域的面积。
::: solution
在$[0, \pi]$上，$x$和$\sin x$都非负，所以曲线在$x$轴上或其上方，面积为$\displaystyle\int_0^\pi x\sin x\,dx$。令$u = x$，$\dfrac{dv}{dx} = \sin x$，所以$\dfrac{du}{dx} = 1$，$v = -\cos x$：

$$
\int_0^\pi x\sin x\,dx = \Bigl[-x\cos x\Bigr]_0^\pi + \int_0^\pi \cos x\,dx = \bigl(-\pi\cos\pi - 0\bigr) + \Bigl[\sin x\Bigr]_0^\pi = \pi + 0 = \pi.
$$

一个漂亮的答案：面积恰好是$\pi$。
:::
:::

::: widget plot
f: x*sin(x)
x: -0.5, 7
y: -5, 2.5
shade: 0, pi
caption: [[#ex-xsin]]中区域的面积恰好是$\pi$。下一个拱形（从$\pi$到$2\pi$）位于$x$轴下方；分部积分法表明它的面积是$3\pi$，一般地，第$k$个拱形的面积为$(2k - 1)\pi$。
:::

::: example 两次分部积分 {#ex-twice}
计算$\displaystyle\int_0^1 x^2e^x\,dx$。
::: solution
令$u = x^2$，$\dfrac{dv}{dx} = e^x$，所以$\dfrac{du}{dx} = 2x$，$v = e^x$：

$$
\int_0^1 x^2e^x\,dx = \Bigl[x^2e^x\Bigr]_0^1 - \int_0^1 2xe^x\,dx = e - 2\int_0^1 xe^x\,dx.
$$

新的积分仍含有乘积，但$x$的次数已从$2$降到$1$。像[[#ex-xex]]那样再用一次分部积分：$\displaystyle\int_0^1 xe^x\,dx = \Bigl[(x - 1)e^x\Bigr]_0^1 = 0 - (-1) = 1$。所以

$$
\int_0^1 x^2e^x\,dx = e - 2 \times 1 = e - 2 \approx 0.718.
$$

一般地，$x^n$乘以指数函数或正弦、余弦函数，需要用$n$次分部积分，每用一次，次数降低一。
:::
:::

::: warning 负号后面要保留括号
公式减去的是整个积分。当这个积分本身又用分部积分法算出时，它的结果必须放在括号里：$e - 2\bigl[\,\ldots\,\bigr]$。丢掉括号会改变后面各项的符号，这是多次分部积分中最常见的错误。把每一次运用都单独写一行，并把内层积分的结果抄在括号里，就能避免这个错误。
:::

::: example 一个逐渐减速的物体 {#ex-particle}
一个小机器人沿直线轨道运动。$t$秒后它的速度为$v = te^{-t/2}$ m/s。求它在最初$4$秒内经过的路程，给出精确值和小数值。
::: solution
当$t > 0$时两个因式都是正的，所以机器人从不后退，路程为$\displaystyle\int_0^4 te^{-t/2}\,dt$。

令$u = t$，$\dfrac{dv}{dt} = e^{-t/2}$。则$\dfrac{du}{dt} = 1$，$v = -2e^{-t/2}$（对$e^{-t/2}$积分要除以系数$-\tfrac12$）。由[[#thm-parts-def]]，

$$
\int_0^4 te^{-t/2}\,dt = \Bigl[-2te^{-t/2}\Bigr]_0^4 + 2\int_0^4 e^{-t/2}\,dt = -8e^{-2} + 2\Bigl[-2e^{-t/2}\Bigr]_0^4 = -8e^{-2} - 4e^{-2} + 4.
$$

所以路程为$4 - 12e^{-2} \approx 2.38$ m。

由于因式$t$，速度起初增大；又由于因式$e^{-t/2}$，速度随后衰减；它在$t = 2$时最大，为$2e^{-1} \approx 0.74$ m/s。即使机器人永远运动下去，路程也绝不会超过$4$ m，因为在时刻$T$，$-12e^{-2}$这一项变为$-2(T + 2)e^{-T/2}$，它趋近于$0$。
:::
:::

### 分部积分还是换元？

有些乘积可以用不止一种方法积分。当两种方法都行得通时，得到的答案至多相差一个常数，比较它们是很好的代数练习。

::: example 同一个积分的两种求法 {#ex-two-ways}
分别用 (a) 分部积分法和 (b) 代换$w = x + 1$求$\displaystyle\int x\sqrt{x + 1}\,dx$，并证明两个答案一致。
::: solution
(a) 令$u = x$，$\dfrac{dv}{dx} = (x + 1)^{1/2}$，所以$\dfrac{du}{dx} = 1$，$v = \tfrac23(x + 1)^{3/2}$。于是

$$
\int x\sqrt{x + 1}\,dx = \tfrac23x(x + 1)^{3/2} - \tfrac23\int (x + 1)^{3/2}\,dx = \tfrac23x(x + 1)^{3/2} - \tfrac4{15}(x + 1)^{5/2} + c.
$$

(b) 设$w = x + 1$，则$dx = dw$，$x = w - 1$：

$$
\int (w - 1)w^{1/2}\,dw = \tfrac25w^{5/2} - \tfrac23w^{3/2} + c = \tfrac25(x + 1)^{5/2} - \tfrac23(x + 1)^{3/2} + c.
$$

为了比较，利用$x = w - 1$把 (a) 的答案用$w$表示：

$$
\tfrac23(w - 1)w^{3/2} - \tfrac4{15}w^{5/2} = \left(\tfrac23 - \tfrac4{15}\right)w^{5/2} - \tfrac23w^{3/2} = \tfrac25w^{5/2} - \tfrac23w^{3/2}.
$$

两个答案完全相同。这里换元稍快一些，因为它不需要第二个积分；在考试中，如果指定了方法，就必须用它，否则用哪一种都可以得满分。
:::
:::

::: remark 多次分部积分的表格
当$u$是一个求导若干次后变为零的多项式时，多次分部积分可以用表格来组织。把$u$及其逐次导数写成一列，把$\dfrac{dv}{dx}$及其逐次积分写成另一列，然后沿对角线相乘，符号依次为$+,\ -,\ +,\ \ldots$，直到导数变为零。对于$\displaystyle\int x^2e^x\,dx$，导数为$x^2,\ 2x,\ 2,\ 0$，积分为$e^x,\ e^x,\ e^x$，得到$x^2e^x - 2xe^x + 2e^x + c$。这并不是新东西——只是把[[#eq-parts]]用了好几次，并预先做好了记录——值得与[[#ex-twice]]对照检验，在上下限$0$和$1$之间它给出同一个函数值。只有在你对公式本身有把握之后才使用它，因为表格隐藏了每个符号的来由。
:::

## 当积分重新出现时

指数函数和正弦函数在求导或积分下永远不会变简单：它们只会循环。对$e^x\sin x$用两次分部积分似乎是在兜圈子，但这个圈子可以用代数来闭合。

::: example 重新出现的乘积 {#ex-cyclic}
求$\displaystyle\int e^x\sin x\,dx$。
::: solution
把这个积分记作$I$。令$u = \sin x$，$\dfrac{dv}{dx} = e^x$，所以$\dfrac{du}{dx} = \cos x$，$v = e^x$：

$$
I = e^x\sin x - \int e^x\cos x\,dx.
$$

对新的积分再用一次分部积分，令$u = \cos x$，$\dfrac{dv}{dx} = e^x$，所以$\dfrac{du}{dx} = -\sin x$，$v = e^x$：

$$
\int e^x\cos x\,dx = e^x\cos x - \int e^x(-\sin x)\,dx = e^x\cos x + I.
$$

代回：

$$
I = e^x\sin x - \bigl(e^x\cos x + I\bigr) = e^x\sin x - e^x\cos x - I.
$$

原来的积分带着负号重新出现了。解出$I$：$2I = e^x(\sin x - \cos x)$，所以

$$
\int e^x\sin x\,dx = \frac12e^x(\sin x - \cos x) + c.
$$

检验：$\dfrac{d}{dx}\left[\tfrac12e^x(\sin x - \cos x)\right] = \tfrac12e^x(\sin x - \cos x) + \tfrac12e^x(\cos x + \sin x) = e^x\sin x$。两次我们都选三角函数作$u$；如果第二步改为$u = e^x$，就会抵消第一步，回到$I = I$。
:::
:::

::: quiz
下列哪些积分需要用分部积分法（而不是换元或基本积分公式）？
- [x] $\displaystyle\int x e^{2x}\,dx$
- [ ] $\displaystyle\int x e^{x^2}\,dx$
- [x] $\displaystyle\int x^3\ln x\,dx$
- [ ] $\displaystyle\int \frac{\ln x}{x}\,dx$
::: solution
在$\displaystyle\int xe^{x^2}\,dx$中，因式$x$是内层函数$x^2$的导数的一半，所以逆用链式法则得$\tfrac12e^{x^2} + c$。在$\displaystyle\int\frac{\ln x}{x}\,dx$中，$\dfrac1x$是$\ln x$的导数，所以它等于$\tfrac12(\ln x)^2 + c$。另外两个是不相关的函数的乘积，需要用分部积分法。总要先找换元：行得通时它通常更快。
:::
:::

::: remark 分部积分法无能为力时
分部积分法不是万能钥匙。对于$\displaystyle\int \frac{e^x}{x}\,dx$，取$u = \dfrac1x$，$\dfrac{dv}{dx} = e^x$，得到$\dfrac{e^x}{x} + \displaystyle\int\frac{e^x}{x^2}\,dx$，更糟了；而另一种选择$u = e^x$，$\dfrac{dv}{dx} = \dfrac1x$，导致$\displaystyle\int e^x\ln\lvert x\rvert\,dx$，也好不到哪里去。事实上，$\dfrac{e^x}{x}$和$e^{-x^2}$、$\dfrac{\sin x}{x}$一样，根本没有由基本函数构成的原函数，再聪明也找不到。这样的积分用数值方法计算，例如[[integration/area-between-curves]]中的梯形法则，或者在大学里被赋予专门的名称。一个有用的习惯：如果两三次合理的尝试每次都使积分更复杂，就退一步想一想，需要的是否是另一种方法，或者一个数值估计。
:::

::: application 矩与平均值
形如$\displaystyle\int x f(x)\,dx$的积分出现在一切需要求平均位置的地方：密度沿长度变化的细杆的质心，或连续型概率分布的均值。当$f$是指数函数或三角函数时，分部积分法就是工具。例如，如果一个元件失效前的时间的概率密度为$\lambda e^{-\lambda t}$（$t \ge 0$），它的平均寿命就是$\displaystyle\int_0^\infty t\lambda e^{-\lambda t}\,dt$；分部积分恰好给出$\dfrac1\lambda$。这就是为什么一个平均每年以$0.1$的速率失效的元件，平均能用$10$年。
:::

::: history
用莱布尼茨的记号，乘积求导法则写作$d(uv) = u\,dv + v\,du$，他在1684年以这种形式发表了它。两边同时积分得$\displaystyle\int u\,dv = uv - \int v\,du$，分部积分法至今仍常以这种简洁的形式书写。这一方法在十八世纪成为标准工具；像[[#ex-twice]]那样多次使用分部积分，就导出了泰勒（Taylor）定理中的余项，它估计一个多项式逼近一个函数的精确程度。
:::

## 后续内容

分部积分法补全了逆用主要求导法则的一对方法：换元法撤销链式法则，分部积分法撤销乘积求导法则。在[[integration/standard-integrals]]中结果表进一步扩充，而所有这些方法都用于求解[[integration/differential-equations]]中的微分方程。在大学里，分部积分法无处不在：它给出递推公式、带余项的泰勒定理，也是傅里叶（Fourier）级数和物理学中许多证明的关键一步。它还解释了一个你可能已经注意到的规律：每当多项式与指数函数或三角函数相乘，答案就是同一类函数乘以一个同次多项式，因为每用一次分部积分，次数降低一，而另一个因式保持其形式。预先知道答案的形状是一种有力的检验，这也是微分方程中待定系数法的出发点，如果你继续学习进阶数学或工程，就会遇到它。

::: summary
- 分部积分法：$\displaystyle\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx$，即积分后的乘积求导法则。
- 选$u$为求导后变简单的因式，选$\dfrac{dv}{dx}$为容易积分的因式；作为指导，“对幂三指”：先对数，再幂函数，然后三角函数和指数函数。
- 取$u = \ln x$，$\dfrac{dv}{dx} = 1$，得$\displaystyle\int \ln x\,dx = x\ln x - x + c$。
- 对于定积分，求出$\bigl[uv\bigr]_a^b$，再减去$v\dfrac{du}{dx}$的定积分。
- $x^n$乘$e^x$、$\sin x$或$\cos x$需要用$n$次分部积分；保留括号。
- 如果原来的积分重新出现，如$e^x\sin x$，把它记作$I$，解关于$I$的方程。
:::

## 习题

::: exercise 一个指数函数 {level=1}
求$\displaystyle\int xe^{3x}\,dx$。
::: solution
$u = x$，$\dfrac{dv}{dx} = e^{3x}$，所以$\dfrac{du}{dx} = 1$，$v = \tfrac13e^{3x}$（由[[integration/integration-by-substitution#thm-linear-inner]]）。于是

$$
\int xe^{3x}\,dx = \frac13xe^{3x} - \frac13\int e^{3x}\,dx = \frac13xe^{3x} - \frac19e^{3x} + c = \frac19(3x - 1)e^{3x} + c.
$$
:::
:::

::: exercise 一个正弦函数 {level=1}
求$\displaystyle\int x\sin x\,dx$。
::: solution
$u = x$，$\dfrac{dv}{dx} = \sin x$，所以$v = -\cos x$：

$$
\int x\sin x\,dx = -x\cos x + \int\cos x\,dx = -x\cos x + \sin x + c.
$$
:::
:::

::: exercise 一个定积分 {level=1 check="1"}
计算$\displaystyle\int_0^1 xe^x\,dx$。
::: solution
由[[#ex-xex]]，$\displaystyle\int_0^1 xe^x\,dx = \Bigl[(x - 1)e^x\Bigr]_0^1 = 0 - (-1) = 1$。
:::
:::

::: exercise 对数函数 {level=2 check="2*ln(2) - 1"}
求$\displaystyle\int_1^2 \ln x\,dx$的精确值。
::: solution
由[[#thm-ln]]，$\Bigl[x\ln x - x\Bigr]_1^2 = (2\ln 2 - 2) - (0 - 1) = 2\ln 2 - 1 \approx 0.386$。
:::
:::

::: exercise 含余弦的两次分部积分 {level=2 check="pi^2/4 - 2"}
计算$\displaystyle\int_0^{\pi/2} x^2\cos x\,dx$。
::: solution
先取$u = x^2$，$v = \sin x$：

$$
\int_0^{\pi/2} x^2\cos x\,dx = \Bigl[x^2\sin x\Bigr]_0^{\pi/2} - \int_0^{\pi/2} 2x\sin x\,dx = \frac{\pi^2}{4} - 2\int_0^{\pi/2} x\sin x\,dx.
$$

而$\displaystyle\int_0^{\pi/2} x\sin x\,dx = \Bigl[-x\cos x + \sin x\Bigr]_0^{\pi/2} = (0 + 1) - (0 + 0) = 1$。所以答案为$\dfrac{\pi^2}{4} - 2 \approx 0.467$。
:::
:::

::: exercise 幂乘对数 {level=2 check="(2*e^3 + 1)/9"}
计算$\displaystyle\int_1^e x^2\ln x\,dx$。
::: solution
$u = \ln x$，$\dfrac{dv}{dx} = x^2$，所以$\dfrac{du}{dx} = \dfrac1x$，$v = \dfrac{x^3}{3}$：

$$
\int x^2\ln x\,dx = \frac{x^3}{3}\ln x - \int\frac{x^2}{3}\,dx = \frac{x^3}{3}\ln x - \frac{x^3}{9} + c.
$$

在$1$与$e$之间：$\left(\dfrac{e^3}{3} - \dfrac{e^3}{9}\right) - \left(0 - \dfrac19\right) = \dfrac{2e^3}{9} + \dfrac19 = \dfrac{2e^3 + 1}{9}$。
:::
:::

::: exercise 一个面积 {level=2 check="1 - 3*e^(-2)"}
求曲线$y = xe^{-x}$、$x$轴和直线$x = 2$之间区域面积的精确值。
::: solution
当$x \ge 0$时曲线在$x$轴上或其上方。取$u = x$，$v = -e^{-x}$：

$$
\int_0^2 xe^{-x}\,dx = \Bigl[-xe^{-x}\Bigr]_0^2 + \int_0^2 e^{-x}\,dx = -2e^{-2} + \Bigl[-e^{-x}\Bigr]_0^2 = -2e^{-2} - e^{-2} + 1 = 1 - 3e^{-2} \approx 0.594.
$$
:::
:::

::: exercise 含余弦的循环 {level=3 check="(e^(pi/2) - 1)/2"}
计算$\displaystyle\int_0^{\pi/2} e^x\cos x\,dx$。
::: hint
仿照[[#ex-cyclic]]，或者用它的两行推导证明$\displaystyle\int e^x\cos x\,dx = \tfrac12e^x(\sin x + \cos x) + c$。
:::
::: solution
设$J = \displaystyle\int e^x\cos x\,dx$。取$u = \cos x$，$v = e^x$：$J = e^x\cos x + \displaystyle\int e^x\sin x\,dx$。取$u = \sin x$，$v = e^x$：$\displaystyle\int e^x\sin x\,dx = e^x\sin x - J$。所以$J = e^x\cos x + e^x\sin x - J$，$J = \tfrac12e^x(\sin x + \cos x) + c$。于是

$$
\int_0^{\pi/2} e^x\cos x\,dx = \tfrac12\Bigl[e^x(\sin x + \cos x)\Bigr]_0^{\pi/2} = \tfrac12\bigl(e^{\pi/2} - 1\bigr) \approx 1.91.
$$
:::
:::

::: exercise 一个递推公式 {level=3 check="6 - 2*e"}
当$n \ge 0$时，设$I_n = \displaystyle\int_0^1 x^ne^x\,dx$。证明当$n \ge 1$时$I_n = e - nI_{n-1}$，并用它求$I_3$的精确值。
::: hint
取$u = x^n$，$\dfrac{dv}{dx} = e^x$。从$I_0 = e - 1$开始。
:::
::: solution
取$u = x^n$，$\dfrac{du}{dx} = nx^{n-1}$，$v = e^x$：

$$
I_n = \Bigl[x^ne^x\Bigr]_0^1 - n\int_0^1 x^{n-1}e^x\,dx = e - nI_{n-1},
$$

因为当$n \ge 1$时，$x^ne^x$在$x = 1$处为$e$，在$x = 0$处为$0$。而$I_0 = \bigl[e^x\bigr]_0^1 = e - 1$，所以

$$
I_1 = e - (e - 1) = 1, \qquad I_2 = e - 2 \times 1 = e - 2, \qquad I_3 = e - 3(e - 2) = 6 - 2e \approx 0.563.
$$

$I_1$和$I_2$与[[#ex-xex]]和[[#ex-twice]]一致。一次证明代替了任意多次分部积分。
:::
:::

::: exercise 先换元，再分部积分 {level=3 check="2"}
用代换$x = u^2$（$u \ge 0$），再用分部积分法，计算$\displaystyle\int_0^1 e^{\sqrt x}\,dx$。
::: hint
$dx = 2u\,du$，所以积分变为$\displaystyle\int_0^1 2ue^u\,du$。
:::
::: solution
设$x = u^2$，则$dx = 2u\,du$，积分限仍为$0$和$1$。所以

$$
\int_0^1 e^{\sqrt x}\,dx = \int_0^1 2ue^u\,du = 2\Bigl[(u - 1)e^u\Bigr]_0^1 = 2\bigl(0 - (-1)\bigr) = 2,
$$

这里用[[#ex-xex]]求$ue^u$的积分。
:::
:::
