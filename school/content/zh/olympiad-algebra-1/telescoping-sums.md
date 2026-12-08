下面的和是多少？

$$
\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \frac{1}{3 \cdot 4} + \dots + \frac{1}{99 \cdot 100}\ ?
$$

把$99$个分母不同的分数加起来，看起来毫无希望。但每一项都可以拆成一个差：$\frac{1}{2 \cdot 3} = \frac12 - \frac13$，$\frac{1}{3 \cdot 4} = \frac13 - \frac14$，依此类推。这样写出来，和就是

$$
\left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \dots + \left(\frac{1}{99} - \frac{1}{100}\right),
$$

而且几乎所有项都抵消了：$-\frac12$与$+\frac12$抵消，$-\frac13$与$+\frac13$抵消，一直到最后。只有第一项和最后一项留了下来，和为$1 - \frac{1}{100} = \frac{99}{100}$。

像这样“收缩”的和，英文叫做 telescoping（像老式望远镜那样，镜筒一节套一节地缩进去，直到短得可以随身携带），中文叫做**裂项相消**。裂项相消是竞赛代数中的绝妙技巧之一。本章我们学习它，同时学习每个解题者都必须掌握的两类经典数列求和：等差数列和等比数列。

## 等差数列

::: definition 等差数列 {#def-arithmetic}
**等差数列**是这样一列数：每一项等于前一项加上一个固定的数$d$，$d$叫做**公差**。若首项为$a$，则各项为

$$
a,\ a + d,\ a + 2d,\ \dots, \quad\text{第 } n \text{ 项是 } a + (n - 1)d.
$$
:::

例如$3, 7, 11, 15, \dots$的$a = 3$，$d = 4$；它的第$25$项是$3 + 24 \cdot 4 = 99$。数项数是常见的出错之处：数列$3, 7, \dots, 99$有$\frac{99 - 3}{4} + 1 = 25$项，而不是$24$项。（想想植树问题：$24$个间隔，每个长$4$，但有$25$棵树。）

::: theorem 等差数列的和 {#thm-arithmetic-sum}
首项为$a$、末项为$\ell$的等差数列的$n$项之和是

$$
S = \frac{n(a + \ell)}{2}.
$$ {#eq-arithmetic-sum}

特别地，$1 + 2 + 3 + \dots + n = \dfrac{n(n + 1)}{2}$。
:::

::: proof
把和正着写一遍、倒着写一遍，再把两行逐项相加（倒序相加）：

$$
\begin{aligned}
S &= a + (a + d) + \dots + (\ell - d) + \ell, \\
S &= \ell + (\ell - d) + \dots + (a + d) + a.
\end{aligned}
$$

每一列的两项之和都是$a + \ell$（一项增加$d$，另一项恰好减少$d$）。共有$n$列，所以$2S = n(a + \ell)$。对于$1 + 2 + \dots + n$，取$a = 1$，$\ell = n$。
:::

::: intuition 积木台阶
用积木搭一个台阶：第一列$1$块，下一列$2$块，直到最后一列$n$块。这就是$1 + 2 + \dots + n$块积木。再搭一个完全相同的台阶，把它倒过来，推到第一个台阶旁边。两个台阶拼成一个$n$列宽、$n + 1$块高的长方形，共有$n(n + 1)$块。一个台阶是它的一半：$\frac{n(n + 1)}{2}$。这就是证明中“正着加倒着”的思想，画成了图。
:::

用文字说：和等于**项数乘以首项与末项的平均数**。等差数列的平均数等于两端的平均数，因为各项分布均匀——中间以下的每一项，都有中间以上距离相同的一项与它平衡。对于$3 + 7 + 11 + \dots + 99$：$25$项，平均数$\frac{3 + 99}{2} = 51$，和为$25 \cdot 51 = 1275$。

::: example 奇数之和是平方数 {#ex-odd}
求前$n$个奇数之和$1 + 3 + 5 + \dots + (2n - 1)$。
::: solution
**思路：**这是一个等差数列，$a = 1$，$\ell = 2n - 1$，共$n$项。

由[[#thm-arithmetic-sum]]，和为$\dfrac{n(1 + 2n - 1)}{2} = \dfrac{n \cdot 2n}{2} = n^2$。

所以$1 = 1^2$，$1 + 3 = 2^2$，$1 + 3 + 5 = 3^2$，又如$1 + 3 + \dots + 99 = 50^2 = 2500$。
:::
:::

::: widget array
rows: 5
cols: 5
split: 0
caption: 一个$5 \times 5$的正方形点阵。把它看成一层套一层的L形：角上的一个点（$1$），围着它的$3$个点组成的L形，然后是$5$个点的L形，再是$7$个，再是$9$个。所以$1 + 3 + 5 + 7 + 9 = 5^2$。把行数和列数改成$6 \times 6$：下一个L形有$11$个点。
:::

## 等比数列

::: definition 等比数列 {#def-geometric}
**等比数列**是这样一列数：每一项等于前一项乘以一个固定的数$r \neq 0$，$r$叫做**公比**。若首项为$a$，则各项为$a, ar, ar^2, \dots$，第$n$项是$ar^{n - 1}$。
:::

例如$1, 2, 4, 8, \dots$的$a = 1$，$r = 2$；$3, 1, \frac13, \frac19, \dots$的$a = 3$，$r = \frac13$。等比数列增长（或缩小）得比等差数列快得多：把$1$翻倍$30$次，就超过十亿。

::: theorem 等比数列的和 {#thm-geometric-sum}
当$r \neq 1$时，

$$
a + ar + ar^2 + \dots + ar^{n - 1} = \frac{a(r^n - 1)}{r - 1}.
$$ {#eq-geometric-sum}
:::

::: proof
把这个和记作$S$，两边乘以$r$：

$$
\begin{aligned}
S &= a + ar + ar^2 + \dots + ar^{n - 1}, \\
rS &= \phantom{a + {}} ar + ar^2 + \dots + ar^{n - 1} + ar^n.
\end{aligned}
$$

两式相减（错位相减），除了$S$的第一项和$rS$的最后一项，其余全部抵消：$rS - S = ar^n - a$。所以$(r - 1)S = a(r^n - 1)$，又因为$r \neq 1$，可以两边相除。
:::

注意，这个证明本身就是裂项相消的论证：两行几乎完全重叠，重叠部分相互抵消。

::: remark 公比小于1的情形
若$0 < r < 1$，同一个公式写成$\dfrac{a(1 - r^n)}{1 - r}$的形式更好用（分子分母同乘以$-1$），这样分子和分母都是正的。例如$1 + \frac12 + \frac14 + \dots + \frac{1}{2^{9}} = \dfrac{1 - (1/2)^{10}}{1 - 1/2} = 2 - \dfrac{1}{512}$。项加得越来越多时，$r^n$变得非常小，和越来越接近$\frac{a}{1 - r}$——这里是$2$——但永远达不到。想象朝着$2$米外的一面墙走，每一步走剩下距离的一半：你想离墙多近都可以，但每一步之后总还剩一点距离。
:::

::: example 2的幂 {#ex-powers}
求$1 + 2 + 4 + 8 + \dots + 2^{10}$。
::: solution
**思路：**这是等比数列求和，$a = 1$，$r = 2$，共$11$项（从$2^0$到$2^{10}$）。

由[[#thm-geometric-sum]]，和为$\dfrac{2^{11} - 1}{2 - 1} = 2048 - 1 = 2047$。一般地，$1 + 2 + \dots + 2^{n} = 2^{n + 1} - 1$：比下一个2的幂小1。用二进制写，这就是由$n + 1$个1组成的数。
:::
:::

::: example 弹跳的球 {#ex-ball}
一个球从$81$厘米高处落下。每次落地后，它弹回到下落高度的$\frac23$。当它第五次落地时，上上下下一共经过了多少路程？
::: solution
**思路：**列出每一段行程，注意到等比数列，并仔细数清哪些高度被经过了两次。

各次弹起的高度是$81 \cdot \frac23 = 54$，然后是$36$、$24$、$16$厘米——一个公比为$\frac23$的等比数列。球先下落$81$厘米。此后，第五次落地之前的四次弹跳，每次都经过两遍，一次向上、一次向下。所以总路程是

$$
81 + 2(54 + 36 + 24 + 16) = 81 + 2 \cdot 130 = 341 \text{ 厘米}.
$$

括号里的和也可以用[[#thm-geometric-sum]]求出：$54 \cdot \dfrac{1 - (2/3)^4}{1 - 2/3} = 54 \cdot \dfrac{65/81}{1/3} = 130$。画一张简单的弹跳草图，是避免把第一次下落算两遍、或漏掉最后一次弹跳的最好办法。
:::
:::

::: application 翻倍增长得很快
一个著名的故事讲到在棋盘上放米粒作为奖赏：第一格放$1$粒，第二格放$2$粒，第三格放$4$粒，每格翻倍，一直放到第$64$格。由[[#thm-geometric-sum]]，总数是$2^{64} - 1$，这是一个二十位数——比全世界有史以来种出的大米还要多得多。同样的数学描述一切按固定百分比增长的事物：按复利计息的钱，出生率不变的人口，或者在每人都告诉另外两个人的情况下听到某个传言的人数。
:::

::: quiz
数列$5, 8, 11, \dots, 62$有多少项？
- [ ] $19$
- [x] $20$
- [ ] $21$
- [ ] $57$
::: solution
公差是$3$，跨度是$62 - 5 = 57 = 19 \cdot 3$：$19$个间隔，所以有$20$项。（检验：第$20$项是$5 + 19 \cdot 3 = 62$。）
:::
:::

## 裂项相消求和

现在来看引言中那个技巧的一般形式。

::: theorem 裂项相消 {#thm-telescoping}
对任意数$b_1, b_2, \dots, b_{n + 1}$，

$$
(b_2 - b_1) + (b_3 - b_2) + \dots + (b_{n + 1} - b_n) = b_{n + 1} - b_1.
$$ {#eq-telescoping}
:::

::: proof
$b_2, b_3, \dots, b_n$中的每一个都恰好出现两次：一次带$+$号（作为某个括号的前一部分），一次带$-$号（作为下一个括号的后一部分），所以它们相互抵消。剩下的是最后一个括号中的$+b_{n + 1}$和第一个括号中的$-b_1$。
:::

::: intuition 爬楼梯
把$b_1, b_2, \dots, b_{n+1}$想象成你一级一级爬楼梯时离地面的高度。每个括号$b_{k+1} - b_k$是一级台阶的高度（如果这一级向下走，就是负数）。无论台阶怎样变化，所有台阶高度的总和就是终点高度减去起点高度。你不需要知道中间台阶的任何情况。
:::

这条法则本身几乎是显然的；技巧在于**把每一项写成差**$b_{k + 1} - b_k$的形式（裂项）。一些标准的裂项方式：

$$
\frac{1}{k(k + 1)} = \frac1k - \frac{1}{k + 1}, \qquad \frac{1}{k(k + 2)} = \frac12\left(\frac1k - \frac{1}{k + 2}\right), \qquad k \cdot k! = (k + 1)! - k!.
$$ {#eq-splittings}

每一个都可以通过计算右边来验证：例如$\frac1k - \frac{1}{k + 1} = \frac{(k + 1) - k}{k(k + 1)} = \frac{1}{k(k + 1)}$，$(k + 1)! - k! = k!\,(k + 1 - 1) = k \cdot k!$。

::: widget sequence
a: 1/(n(n + 1))
N: 30
mode: both
limit: 1
caption: 各项$\dfrac{1}{n(n+1)}$（小点）和部分和$S_n = 1 - \dfrac{1}{n + 1}$。部分和慢慢向$1$爬升，但永远达不到：加了$n$项之后，恰好还差$\dfrac{1}{n + 1}$。
:::

::: example 奇数分母 {#ex-odd-denominators}
计算$\dfrac{1}{1 \cdot 3} + \dfrac{1}{3 \cdot 5} + \dfrac{1}{5 \cdot 7} + \dots + \dfrac{1}{19 \cdot 21}$。
::: solution
**思路：**两个因数相差$2$，所以用$\frac{1}{k(k + 2)} = \frac12\left(\frac1k - \frac{1}{k + 2}\right)$。

$$
\frac12\left[\left(1 - \frac13\right) + \left(\frac13 - \frac15\right) + \dots + \left(\frac{1}{19} - \frac{1}{21}\right)\right] = \frac12\left(1 - \frac{1}{21}\right) = \frac12 \cdot \frac{20}{21} = \frac{10}{21}.
$$
:::
:::

::: warning 别丢掉前面的系数
在[[#ex-odd-denominators]]中，$\frac1k - \frac{1}{k + 2}$等于$\frac{2}{k(k + 2)}$，而不是$\frac{1}{k(k + 2)}$。忘掉系数$\frac12$会使答案加倍。在依赖某个裂项式之前，一定要像对[[#eq-splittings]]那样计算右边来验证它。第二种检验只需片刻：把$k = 1$代入两边。这里$\frac{1}{1 \cdot 3} = \frac13$，而$\frac12\left(1 - \frac13\right) = \frac13$也成立，但$1 - \frac13 = \frac23$大了一倍。错误的系数在小的情形中立刻就会暴露。
:::

::: example 相互抵消的平方根 {#ex-roots}
计算$\dfrac{1}{\sqrt1 + \sqrt2} + \dfrac{1}{\sqrt2 + \sqrt3} + \dots + \dfrac{1}{\sqrt{99} + \sqrt{100}}$。
::: solution
**思路：**用平方差公式把每个分母有理化；每一项都变成两个平方根的差。

$$
\frac{1}{\sqrt k + \sqrt{k + 1}} = \frac{\sqrt{k + 1} - \sqrt k}{(\sqrt{k + 1} + \sqrt k)(\sqrt{k + 1} - \sqrt k)} = \frac{\sqrt{k + 1} - \sqrt k}{(k + 1) - k} = \sqrt{k + 1} - \sqrt k.
$$

所以和为$(\sqrt2 - \sqrt1) + (\sqrt3 - \sqrt2) + \dots + (\sqrt{100} - \sqrt{99}) = \sqrt{100} - \sqrt1 = 10 - 1 = 9$。
:::
:::

### 剩下不止两项的情形

在[[#ex-odd-denominators]]中，相邻两项的分母跳了$2$（$1 \cdot 3$，$3 \cdot 5$，……），所以每个$-\frac{1}{k + 2}$都在紧接着的下一个括号里遇到与之对应的$+\frac{1}{k + 2}$。如果分母是$1 \cdot 3$、$2 \cdot 4$、$3 \cdot 5$、……，那么与之抵消的项在两个括号之后，两端各剩下**两项**。

::: example 间隔为二 {#ex-gap-two}
计算$\dfrac{1}{1 \cdot 3} + \dfrac{1}{2 \cdot 4} + \dfrac{1}{3 \cdot 5} + \dots + \dfrac{1}{8 \cdot 10}$。
::: solution
**思路：**用同样的裂项方式，然后写出开头几个和末尾几个括号，确切地看出剩下什么。

$$
\frac12\left[\left(1 - \frac13\right) + \left(\frac12 - \frac14\right) + \left(\frac13 - \frac15\right) + \dots + \left(\frac17 - \frac19\right) + \left(\frac18 - \frac{1}{10}\right)\right].
$$

每个$3 \le m \le 8$的$-\frac{1}{m}$都被两个括号之后的$+\frac1m$抵消。开头的正项$1$和$\frac12$没有配对的项，末尾的负项$-\frac19$和$-\frac{1}{10}$也没有。所以和为

$$
\frac12\left(1 + \frac12 - \frac19 - \frac{1}{10}\right).
$$

而$1 + \frac12 = \frac{135}{90}$，$\frac19 + \frac1{10} = \frac{19}{90}$，所以和为$\frac12 \cdot \frac{116}{90} = \frac{29}{45}$。
:::
:::

教训是：当你不确定剩下什么时，把前三个和后三个括号完整地写出来。这样抵消的规律就容易看清，你也不会漏掉任何一项。

### 裂项相消求积

同样的思想也适用于乘积，只是用除法代替减法：在$\frac{b_2}{b_1} \cdot \frac{b_3}{b_2} \cdots \frac{b_{n + 1}}{b_n}$中，除了$\frac{b_{n + 1}}{b_1}$以外全部约去。

::: example 差的乘积 {#ex-product}
计算$\left(1 - \dfrac{1}{2^2}\right)\left(1 - \dfrac{1}{3^2}\right)\left(1 - \dfrac{1}{4^2}\right) \cdots \left(1 - \dfrac{1}{100^2}\right)$。
::: solution
**思路：**每个因式都是平方差除以平方，可以拆成两个分数，它们分别相消。

$$
1 - \frac{1}{k^2} = \frac{k^2 - 1}{k^2} = \frac{(k - 1)(k + 1)}{k \cdot k} = \frac{k - 1}{k} \cdot \frac{k + 1}{k}.
$$

所以乘积为

$$
\left(\frac12 \cdot \frac23 \cdot \frac34 \cdots \frac{99}{100}\right) \cdot \left(\frac32 \cdot \frac43 \cdot \frac54 \cdots \frac{101}{100}\right) = \frac{1}{100} \cdot \frac{101}{2} = \frac{101}{200}.
$$

在第一个括号中，每个分子都与前一个分母约去，剩下$\frac{1}{100}$；在第二个括号中，剩下$\frac{101}{2}$。
:::
:::

::: quiz
$\left(1 + \dfrac11\right)\left(1 + \dfrac12\right)\left(1 + \dfrac13\right)\cdots\left(1 + \dfrac19\right)$等于多少？
- [ ] $9$
- [x] $10$
- [ ] $\frac{10}{9}$
- [ ] $45$
::: solution
$1 + \frac1k = \frac{k + 1}{k}$，所以乘积为$\frac21 \cdot \frac32 \cdot \frac43 \cdots \frac{10}{9} = \frac{10}{1} = 10$。
:::
:::

## 用裂项相消估计范围

裂项相消也是证明不等式的工具：如果和的每一项都**小于**一个差$b_{k + 1} - b_k$，那么和就小于相消后的结果。

::: example 一个上界 {#ex-bound}
证明：对每个$n \ge 2$，$\dfrac{1}{2^2} + \dfrac{1}{3^2} + \dots + \dfrac{1}{n^2} < 1$。
::: solution
**思路：**$\frac{1}{k^2}$不能裂项相消，但它小于能裂项相消的$\frac{1}{(k - 1)k}$。

当$k \ge 2$时，$k^2 > (k - 1)k$，所以

$$
\frac{1}{k^2} < \frac{1}{(k - 1)k} = \frac{1}{k - 1} - \frac1k.
$$

对$k = 2, 3, \dots, n$相加：

$$
\frac{1}{2^2} + \dots + \frac{1}{n^2} < \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \dots + \left(\frac{1}{n - 1} - \frac1n\right) = 1 - \frac1n < 1.
$$
:::
:::

::: remark 怎样寻找裂项
面对一个很长的和或积，问自己：**能否把每一项写成（在$k + 1$处的某个量）$-$（同一个量在$k$处的值）？**分母是两个因数之积的分数、分母是平方根之和的式子，以及阶乘，都是常见的对象。在信任你的猜测之前，先在前两三项上检验。如果不存在精确的裂项方式，就找一个稍大或稍小、能够裂项相消的项，就像[[#ex-bound]]那样：这样得不到精确的和，但常常足以证明一个不等式。
:::

::: history
等比数列是我们拥有的最古老的数学之一。埃及的莱因德纸草书（Rhind papyrus，约公元前1550年）第79题列出了七座房子、$49$只猫、$343$只老鼠、$2401$穗斯佩尔特小麦和$16\,807$斗谷物——都是$7$的幂——并把它们加起来。欧几里得（Euclid）《几何原本》（*Elements*，约公元前300年）第九卷包含一条等比数列求和的法则。有一个著名的故事：少年高斯（Carl Friedrich Gauss）被老师要求把从$1$到$100$的数加起来，他像[[#thm-arithmetic-sum]]的证明那样把数配对，几乎立刻给出了答案$5050$；这个故事广为人知，但细节是很久以后才讲述的，可能经过了润色。
:::

## 后续内容

等差数列和等比数列的求和，包括像$1 + \frac12 + \frac14 + \dots = 2$这样的无穷项之和，见[[sequences-and-proof/arithmetic-sequences]]和[[sequences-and-proof/geometric-sequences]]，求和符号$\sum$见[[sequences-and-proof/sigma-notation]]。用数学归纳法证明求和公式见[[sequences-and-proof/proof-by-induction]]，由递推关系定义的数列见[[olympiad-algebra-2/recurrences]]。裂项相消还会在微积分中再次出现：微积分基本定理从本质上说就是一个裂项相消的和。

::: summary
- 等差数列：每次加$d$；第$n$项为$a + (n - 1)d$；和$=$项数$\times$首末两项的平均数（[[#thm-arithmetic-sum]]）。仔细数项数：$\frac{\ell - a}{d} + 1$。
- $1 + 2 + \dots + n = \frac{n(n + 1)}{2}$，$1 + 3 + \dots + (2n - 1) = n^2$。
- 等比数列：每次乘以$r$；$a + ar + \dots + ar^{n - 1} = \frac{a(r^n - 1)}{r - 1}$（[[#thm-geometric-sum]]）。
- 裂项相消：$(b_2 - b_1) + \dots + (b_{n + 1} - b_n) = b_{n + 1} - b_1$（[[#thm-telescoping]]）。技巧在于把每一项写成差，例如$\frac{1}{k(k + 1)} = \frac1k - \frac{1}{k + 1}$。
- 乘积也能相消，用比代替差。
- 要估计一个和的范围，把每一项与一个能裂项相消的差比较。
:::

## 习题

::: exercise 等差数列求和 {level=1 check="610"}
求$2 + 5 + 8 + \dots + 59$。
::: solution
公差是$3$，所以共有$\frac{59 - 2}{3} + 1 = 20$项。和为$20 \cdot \frac{2 + 59}{2} = 10 \cdot 61 = 610$。
:::
:::

::: exercise 等比数列求和 {level=1 check="1093"}
求$1 + 3 + 9 + 27 + \dots + 3^6$。
::: solution
共$7$项，$a = 1$，$r = 3$，所以和为$\frac{3^7 - 1}{3 - 1} = \frac{2186}{2} = 1093$。
:::
:::

::: exercise 从后面开始 {level=2 check="2/5"}
计算$\dfrac{1}{2 \cdot 3} + \dfrac{1}{3 \cdot 4} + \dots + \dfrac{1}{9 \cdot 10}$。
::: solution
**思路：**与引言中相同的裂项方式，从$k = 2$开始。

$\left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \dots + \left(\frac19 - \frac{1}{10}\right) = \frac12 - \frac{1}{10} = \frac{2}{5}$。
:::
:::

::: exercise 又是平方根 {level=2 check="8"}
计算$\displaystyle \sum_{k=1}^{80} \frac{1}{\sqrt{k} + \sqrt{k + 1}}$。
::: solution
**思路：**像[[#ex-roots]]那样，每一项等于$\sqrt{k + 1} - \sqrt k$。

相消后和为$\sqrt{81} - \sqrt{1} = 9 - 1 = 8$。
:::
:::

::: exercise 增长的乘积 {level=2 check="100"}
计算$\left(1 + \dfrac11\right)\left(1 + \dfrac12\right)\cdots\left(1 + \dfrac{1}{99}\right)$。
::: solution
**思路：**裂项相消求积。$1 + \frac1k = \frac{k + 1}{k}$，所以乘积为$\frac21 \cdot \frac32 \cdots \frac{100}{99} = 100$。
:::
:::

::: exercise 三个因数 {level=3 check="11/45"}
计算$\dfrac{1}{1 \cdot 2 \cdot 3} + \dfrac{1}{2 \cdot 3 \cdot 4} + \dots + \dfrac{1}{8 \cdot 9 \cdot 10}$。
::: hint
证明$\dfrac{1}{k(k + 1)(k + 2)} = \dfrac12\left(\dfrac{1}{k(k + 1)} - \dfrac{1}{(k + 1)(k + 2)}\right)$。
:::
::: solution
**思路：**拆成两个**形状相同**、相差一步的项之差。

验证提示：$\frac{1}{k(k + 1)} - \frac{1}{(k + 1)(k + 2)} = \frac{(k + 2) - k}{k(k + 1)(k + 2)} = \frac{2}{k(k + 1)(k + 2)}$，所以加上系数$\frac12$就对了。和相消为：

$$
\frac12\left(\frac{1}{1 \cdot 2} - \frac{1}{9 \cdot 10}\right) = \frac12\left(\frac12 - \frac{1}{90}\right) = \frac12 \cdot \frac{44}{90} = \frac{11}{45}.
$$
:::
:::

::: exercise 阶乘 {level=3 check="3628799"}
计算$1 \cdot 1! + 2 \cdot 2! + 3 \cdot 3! + \dots + 9 \cdot 9!$。
::: hint
$k \cdot k! = (k + 1)! - k!$。
:::
::: solution
**思路：**每一项都是相邻两个阶乘之差（[[#eq-splittings]]）。

$(2! - 1!) + (3! - 2!) + \dots + (10! - 9!) = 10! - 1! = 3\,628\,800 - 1 = 3\,628\,799$。
:::
:::

::: exercise 一个下界 {level=3}
证明：对每个$n \ge 2$，$\dfrac{1}{1^2} + \dfrac{1}{2^2} + \dots + \dfrac{1}{n^2} > \dfrac{3}{2} - \dfrac{1}{n + 1}$。
::: hint
把$\frac{1}{k^2}$与$\frac{1}{k(k + 1)}$比较。
:::
::: solution
**思路：**这是[[#ex-bound]]的镜像：现在把每一项与一个更小的、能裂项相消的量比较。

当$k \ge 1$时，$k^2 < k(k + 1)$，所以$\frac{1}{k^2} > \frac{1}{k(k + 1)} = \frac1k - \frac{1}{k + 1}$。保留第一项$1$不变，对$k = 2, \dots, n$使用这个估计（因为$n \ge 2$，至少有一个这样的$k$，所以不等号是严格的）：

$$
1 + \frac{1}{2^2} + \dots + \frac{1}{n^2} > 1 + \left(\frac12 - \frac13\right) + \dots + \left(\frac1n - \frac{1}{n + 1}\right) = 1 + \frac12 - \frac{1}{n + 1} = \frac32 - \frac{1}{n + 1}.
$$
:::
:::
