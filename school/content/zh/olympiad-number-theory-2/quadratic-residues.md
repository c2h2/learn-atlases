把数$1, 2, \dots, 10$平方，取模$11$的余数：

$$
1,\ 4,\ 9,\ 5,\ 3,\ 3,\ 5,\ 9,\ 4,\ 1.
$$

只出现了五个不同的余数——$1, 3, 4, 5, 9$——每个恰好出现两次，而且这个列表是对称的，因为$(11 - x)^2 \equiv x^2$。所以模$11$时，非零余数中恰好有一半是平方数。另一半$2, 6, 7, 8, 10$不是：没有哪个整数的平方除以$11$余$2$。

在[[olympiad-number-theory-1/parity-and-squares]]中，我们用模$3$、$4$和$8$的平方数证明方程无解。本章对每个素数模回答这个问题：哪些数是模$p$的平方？我们数出它们的个数，找到一个快速的检验方法（**欧拉判别法**），确切地判定$-1$何时是平方，并顺便证明**威尔逊定理**——一个关于$(p - 1)!$模$p$的出人意料的公式。收获是一组关于$n^2 + 1$这类数的事实，竞赛题一次又一次地用到它们。

本章中$p$始终表示奇素数。

## 模素数的平方

::: definition 二次剩余 {#def-qr}
设整数$a$不被$p$整除。如果$x^2 \equiv a \pmod p$有解，就称$a$是模$p$的**二次剩余**；否则称$a$是**二次非剩余**。**勒让德符号**记录了是哪一种：

$$
\left(\frac{a}{p}\right) = \begin{cases} \phantom{-}1 & \text{若 } a \text{ 是模 } p \text{ 的二次剩余}, \\ -1 & \text{若 } a \text{ 是模 } p \text{ 的非剩余}, \\ \phantom{-}0 & \text{若 } p \mid a. \end{cases}
$$
:::

所以$\left(\frac{3}{11}\right) = 1$（因为$5^2 = 25 \equiv 3$），而$\left(\frac{2}{11}\right) = -1$。这个符号只依赖于$a$模$p$的余数。

::: theorem 一半是平方 {#thm-half}
模奇素数$p$时，在$1, 2, \dots, p - 1$中恰有$\frac{p-1}{2}$个二次剩余，即

$$
1^2,\ 2^2,\ \dots,\ \left(\tfrac{p-1}{2}\right)^2
$$

的余数，它们两两不同。每个二次剩余模$p$恰有两个平方根，形如$\pm x$。
:::

::: proof
每个非零的$x$都与某个$k \in \{1, \dots, \frac{p-1}{2}\}$的$\pm k$同余，而$(-k)^2 = k^2$；所以每个二次剩余都是$1^2, \dots, \left(\frac{p-1}{2}\right)^2$之一。

它们两两不同：如果$j^2 \equiv k^2$，$1 \le j, k \le \frac{p-1}{2}$，那么$p \mid (j - k)(j + k)$。因为$2 \le j + k \le p - 1$，$p \nmid j + k$；所以$p \mid j - k$，$j = k$。因此恰有$\frac{p-1}{2}$个剩余。

如果$x^2 \equiv a$，那么也有$(-x)^2 \equiv a$，并且$x \not\equiv -x$（因为$p$是奇数且$p \nmid x$）。如果又有$y^2 \equiv a$，那么$p \mid (y - x)(y + x)$，所以$y \equiv \pm x$。所以恰有两个根。
:::

::: widget modular
n: 11
mode: multiply
caption: 模$11$的乘法表。平方数在对角线上：$1, 4, 9, 5, 3, 3, 5, 9, 4, 1$——五个剩余，每个出现两次。试试$n = 13$（剩余为$1, 3, 4, 9, 10, 12$）和$n = 7$（剩余为$1, 2, 4$）。你能看出哪些素数的对角线上有$p - 1$吗？
:::

剩余与非剩余怎样相乘？利用[[olympiad-number-theory-2/modular-arithmetic#thm-shuffle]]中打乱次序的思想，可以得到一条简洁的法则。

::: theorem 剩余的乘积 {#thm-product}
对不被$p$整除的$a, b$：

$$
\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right).
$$

用文字说：剩余$\times$剩余$=$剩余，剩余$\times$非剩余$=$非剩余，非剩余$\times$非剩余$=$剩余。
:::

::: proof
**剩余乘剩余。**如果$a \equiv x^2$，$b \equiv y^2$，那么$ab \equiv (xy)^2$。

**剩余乘非剩余。**如果$a \equiv x^2$且$ab \equiv z^2$，那么$b \equiv (z x^{-1})^2$会是剩余。所以如果$b$是非剩余，$ab$就是非剩余。

**非剩余乘非剩余。**设$a$是非剩余。把$\frac{p-1}{2}$个剩余乘以$a$，得到$\frac{p-1}{2}$个不同的余数（因为$a$有逆元），由上一种情形它们都是非剩余。非剩余只有$\frac{p-1}{2}$个，所以$a \cdot (\text{剩余})$取遍所有非剩余。现在如果$b$也是非剩余，而$ab$是非剩余，那么对某个剩余$r$有$ab \equiv ar$，约去$a$得$b \equiv r$，是剩余——矛盾。所以$ab$是剩余。
:::

::: example 哪些数是模13的平方？ {#ex-13}
列出模$13$的二次剩余，并用它们判断$x^2 \equiv 10 \pmod{13}$和$x^2 \equiv 5 \pmod{13}$是否有解。
::: solution
**思路：**由[[#thm-half]]，只需把$1, \dots, 6$平方。

$1, 4, 9, 16 \equiv 3, 25 \equiv 12, 36 \equiv 10$。所以剩余是$1, 3, 4, 9, 10, 12$，非剩余是$2, 5, 6, 7, 8, 11$。

$10$是剩余：$x \equiv \pm 6$，即$x \equiv 6$或$7 \pmod{13}$。$5$是非剩余，所以$x^2 \equiv 5 \pmod{13}$无解。这与[[#thm-product]]一致：$10 = 2 \cdot 5$是两个非剩余之积。
:::
:::

::: quiz
模$13$的非剩余是$2, 5, 6, 7, 8, 11$。下面哪些数是模$13$的二次剩余？
- [x] $2 \cdot 7 = 14$
- [ ] $3 \cdot 5 = 15$
- [x] $6 \cdot 11 = 66$
- [x] $4 \cdot 10 = 40$
::: solution
由[[#thm-product]]：$14$是非剩余$\times$非剩余，所以是剩余（$14 \equiv 1$）。$15$是剩余$\times$非剩余，所以是非剩余（$15 \equiv 2$）。$66$是非剩余$\times$非剩余，是剩余（$66 \equiv 1$）。$40$是剩余$\times$剩余，是剩余（$40 \equiv 1$）。
:::
:::

::: remark 模合数的平方
对于合数模，用[[olympiad-number-theory-2/chinese-remainder-theorem]]把各个素数结合起来：对互质的$m$和$n$，$a$是模$mn$的平方，恰好当它是模$m$和模$n$的平方时。例如$x^2 \equiv 4 \pmod{15}$有四个解$x \equiv 2, 7, 8, 13$，对应于模$3$取$\pm 2$与模$5$取$\pm 2$的每一种选择；而$11$不是模$15$的平方，因为$11 \equiv 2 \pmod 3$不是模$3$的平方。
:::

## 威尔逊定理

在给出剩余的检验方法之前，先看一个关于阶乘的漂亮事实，它用同样的配对思想证明。

::: theorem 威尔逊定理 {#thm-wilson}
对每个素数$p$，

$$
(p - 1)! \equiv -1 \pmod p.
$$ {#eq-wilson}

反过来，如果$n \ge 2$且$(n - 1)! \equiv -1 \pmod n$，那么$n$是素数。
:::

::: proof
对$p = 2$：$1! = 1 \equiv -1 \pmod 2$。设$p$是奇数。

**思路：**把每个数与它的逆元配对；大多数对的乘积是$1$。

每个$a \in \{1, \dots, p-1\}$在同一个集合中恰有一个逆元$a'$（[[olympiad-number-theory-2/modular-arithmetic#thm-inverse]]），并且$(a')' = a$。一个数是自己的逆元当$a^2 \equiv 1$，即$a \equiv \pm 1$（只有$1$和$p - 1$），因为$p \mid (a - 1)(a + 1)$。所以数$2, 3, \dots, p - 2$分成$\frac{p-3}{2}$对$\{a, a'\}$，$aa' \equiv 1$。把所有的数乘起来：

$$
(p-1)! = 1 \cdot (p - 1) \cdot \prod_{\text{各对}} aa' \equiv 1 \cdot (-1) \cdot 1 = -1 \pmod p.
$$

**逆命题。**如果$n$是合数，它有一个因数$d$，$1 < d < n$。那么$d$是$(n - 1)!$的因数之一，所以$d \mid (n - 1)!$。如果$(n-1)! \equiv -1 \pmod n$，那么也有$d \mid (n-1)! + 1$，所以$d \mid 1$——矛盾。
:::

对$p = 7$：$6! = 720 = 103 \cdot 7 - 1$。证明中的对是$\{2, 4\}$和$\{3, 5\}$，$2 \cdot 4 = 8 \equiv 1$，$3 \cdot 5 = 15 \equiv 1$。

::: example 阶乘的一部分 {#ex-97}
求$97!$除以$101$的余数。
::: solution
**思路：**把$97!$补成威尔逊定理知道的$100!$，缺少的因数用小的负数表示。

$101$是素数，所以$100! \equiv -1 \pmod{101}$。又$100! = 97! \cdot 98 \cdot 99 \cdot 100 \equiv 97! \cdot (-3)(-2)(-1) = -6 \cdot 97!$。因此$-6 \cdot 97! \equiv -1$，即$6 \cdot 97! \equiv 1 \pmod{101}$，$97!$是$6$的逆元。因为$6 \cdot 17 = 102 \equiv 1$，得$97! \equiv 17 \pmod{101}$。
:::
:::

::: remark 威尔逊定理作为素性检验
由[[#thm-wilson]]的逆命题部分，“$n$是素数当且仅当$n \mid (n-1)! + 1$”是一个完美的素数检验。它在实际中毫无用处：计算$(n-1)! \bmod n$大约需要$n$次乘法，远多于用不超过$\sqrt n$的数试除。它的价值在于证明，在那里它把关于素数的命题变成乘积之间的恒等式——就像下面[[#thm-minus-one]]的证明中那样，把$k$与$p - k$配对，求出阶乘的一半。
:::

::: quiz
$15!$除以$17$的余数是多少？
- [ ] $0$
- [x] $1$
- [ ] $15$
- [ ] $16$
::: solution
由威尔逊定理，$16! \equiv -1 \pmod{17}$。而$16! = 15! \cdot 16 \equiv 15! \cdot (-1)$，所以$-15! \equiv -1$，$15! \equiv 1$。
:::
:::

## 欧拉判别法

当$p$很大时，列出所有平方很慢。欧拉找到了一个只用一次乘方的检验——可以用反复平方法计算。我们需要一个关于模素数的多项式的事实。

::: lemma 拉格朗日：根不多 {#lem-lagrange}
设$f(x) = c_d x^d + \dots + c_1 x + c_0$是整系数多项式，$p \nmid c_d$。那么$f(x) \equiv 0 \pmod p$模$p$至多有$d$个解。
:::

::: proof
对$d$用归纳法。当$d = 0$时，$f = c_0 \not\equiv 0$没有根。设命题对$d - 1$次成立，而$d$次的$f$有一个根$r$。因为$x^k - r^k = (x - r)(x^{k-1} + \dots + r^{k-1})$，减去$f(r) \equiv 0$得

$$
f(x) \equiv f(x) - f(r) = \sum_k c_k (x^k - r^k) = (x - r)\,g(x) \pmod p,
$$

其中$g$是整系数、$d - 1$次、首项系数为$c_d$的多项式。如果$s \not\equiv r$是另一个根，那么$p \mid (s - r) g(s)$而$p \nmid s - r$，所以$g(s) \equiv 0$——这里用到了$p$是素数。由归纳假设，$g$至多有$d - 1$个根，所以$f$至多有$d$个根。
:::

::: theorem 欧拉判别法 {#thm-euler-criterion}
对不被奇素数$p$整除的$a$，

$$
a^{\frac{p-1}{2}} \equiv \left(\frac{a}{p}\right) \pmod p.
$$ {#eq-euler-criterion}

即：如果$a$是二次剩余，则$a^{(p-1)/2} \equiv 1$；如果不是，则$\equiv -1$。
:::

::: proof
**剩余。**如果$a \equiv b^2$，那么由费马小定理（[[olympiad-number-theory-2/fermat-and-euler#thm-fermat]]），$a^{(p-1)/2} \equiv b^{p-1} \equiv 1$。

**非剩余。**由第一部分，$\frac{p-1}{2}$个剩余都是$x^{(p-1)/2} - 1 \equiv 0$的根。由[[#lem-lagrange]]，这个多项式至多有$\frac{p-1}{2}$个根，所以剩余就是它的**全部**根，而非剩余$a$满足$a^{(p-1)/2} \not\equiv 1$。但$\left(a^{(p-1)/2}\right)^2 = a^{p-1} \equiv 1$，所以$a^{(p-1)/2} \equiv \pm 1$（模素数时$1$仅有的平方根）。因此$a^{(p-1)/2} \equiv -1$。
:::

::: example 2026是模101的平方吗？ {#ex-2026}
判断$x^2 \equiv 2026 \pmod{101}$是否有解。
::: solution
**思路：**欧拉判别法加反复平方法。

$2026 = 20 \cdot 101 + 6$，所以检验$a = 6$，需要$6^{50} \bmod 101$。模$101$平方：$6^2 = 36$，$6^4 \equiv 36^2 = 1296 \equiv 84$，$6^8 \equiv 84^2 = 7056 \equiv 87$，$6^{16} \equiv 87^2 = 7569 \equiv 95$，$6^{32} \equiv 95^2 = 9025 \equiv 36$。由$50 = 32 + 16 + 2$：

$$
6^{50} \equiv 36 \cdot 95 \cdot 36 \pmod{101}.
$$

$36 \cdot 95 = 3420 = 33 \cdot 101 + 87 \equiv 87$，$87 \cdot 36 = 3132 = 31 \cdot 101 + 1 \equiv 1$。所以$6^{50} \equiv 1$，由[[#thm-euler-criterion]]，$2026$**是**模$101$的平方。（确实$39^2 = 1521 = 15 \cdot 101 + 6$。）
:::
:::

::: example p ≡ 3 (mod 4)时的平方根 {#ex-root-formula}
设$p \equiv 3 \pmod 4$，$a$是模$p$的二次剩余。证明$x = a^{(p+1)/4}$是$a$的平方根，并用它求$5$模$19$的一个平方根。
::: solution
**思路：**把$x$平方，对多出来的因数用欧拉判别法。

因为$p \equiv 3 \pmod 4$，$\frac{p+1}{4}$是整数。于是由[[#thm-euler-criterion]]，

$$
x^2 = a^{\frac{p+1}{2}} = a \cdot a^{\frac{p-1}{2}} \equiv a \cdot 1 = a \pmod p
$$

成立。对$p = 19$，$a = 5$：$\frac{p+1}{4} = 5$，$5^5 = 5^4 \cdot 5 \equiv 17 \cdot 5 = 85 = 4 \cdot 19 + 9 \equiv 9$。检验：$9^2 = 81 = 4 \cdot 19 + 5$。所以$5$模$19$的平方根是$\pm 9$。对$p \equiv 1 \pmod 4$，没有这样简单的公式，求平方根需要更巧妙的算法。
:::
:::

::: widget modular
n: 23
mode: powers
a: 5
caption: $a$模$23$的幂。看第$11$次幂$a^{(23-1)/2}$：当$a = 5$时它是$22 \equiv -1$，所以$5$是非剩余；当$a = 2$时它是$1$，所以$2$是剩余（$5^2 = 25 \equiv 2$）。这就是欧拉判别法。非剩余的阶永远不整除$11$。
:::

::: warning 欧拉判别法需要p ∤ a
如果$p \mid a$，那么$a^{(p-1)/2} \equiv 0$，它既不是$1$也不是$-1$；判别法只针对与$p$互质的数。此外，这个检验回答的是平方根**是否**存在，而不是它**是什么**——求出平方根是另一个（更难的）问题。
:::

## −1何时是平方？

对$a = -1$用欧拉判别法，立刻得到完整的答案。

::: theorem −1的平方根 {#thm-minus-one}
对奇素数$p$，$-1$是模$p$的二次剩余当且仅当$p \equiv 1 \pmod 4$。这时

$$
\left(\left(\tfrac{p-1}{2}\right)!\right)^2 \equiv -1 \pmod p.
$$ {#eq-root}
:::

::: proof
由[[#thm-euler-criterion]]，$\left(\frac{-1}{p}\right) \equiv (-1)^{(p-1)/2}$，当$\frac{p-1}{2}$为偶数，即$p \equiv 1 \pmod 4$时它是$1$；当$p \equiv 3 \pmod 4$时它是$-1$。（两个都是$\pm 1$、并且模$p > 2$同余的值相等。）

为了得到明确的根，把$(p-1)!$的每个因数$k$与$p - k \equiv -k$配对：

$$
-1 \equiv (p-1)! = \prod_{k=1}^{(p-1)/2} k\,(p - k) \equiv \prod_{k=1}^{(p-1)/2} (-k^2) = (-1)^{\frac{p-1}{2}} \left(\left(\tfrac{p-1}{2}\right)!\right)^2,
$$

这里用到了威尔逊定理。当$p \equiv 1 \pmod 4$时，$(-1)^{(p-1)/2} = 1$，这就给出[[#eq-root]]。
:::

对$p = 13$：$6! = 720 = 55 \cdot 13 + 5$，而$5^2 = 25 \equiv -1 \pmod{13}$。因为$x^2 \equiv -1 \pmod p$意味着$p \mid x^2 + 1$，这个定理说：

::: corollary n² + 1的素因数 {#cor-n2-plus-1}
$n^2 + 1$的每个奇素因数都$\equiv 1 \pmod 4$。
:::

::: proof
如果$p$是奇数且$p \mid n^2 + 1$，那么$p \nmid n$且$n^2 \equiv -1 \pmod p$，所以$-1$是二次剩余，由[[#thm-minus-one]]得$p \equiv 1 \pmod 4$。
:::

::: example 形如4k + 1的素数有无穷多个 {#ex-infinite}
证明有无穷多个素数$p \equiv 1 \pmod 4$。
::: solution
**思路：**欧几里得的论证（[[olympiad-number-theory-1/primes-and-divisors]]），用$n^2 + 1$代替$n + 1$。

假设$p_1, \dots, p_k$是全部$\equiv 1 \pmod 4$的素数。令$N = (2p_1 p_2 \cdots p_k)^2 + 1$。$N$是大于$1$的奇数，所以它有一个奇素因数$q$。由[[#cor-n2-plus-1]]，$q \equiv 1 \pmod 4$，所以$q$是某个$p_i$。但这样$q$同时整除$N$和$N - 1 = (2p_1 \cdots p_k)^2$，从而整除$1$——不可能。所以这个列表永远不完整。
:::
:::

::: example 一个无解的方程 {#ex-4xy}
证明$4xy - x - y = z^2$没有正整数解。
::: solution
**思路：**乘以$4$并因式分解，使一个$\equiv 3 \pmod 4$的数整除一个形如$m^2 + 1$的数。

乘以$4$再加$1$：$16xy - 4x - 4y + 1 = 4z^2 + 1$，即

$$
(4x - 1)(4y - 1) = (2z)^2 + 1.
$$

数$4x - 1 \ge 3$满足$\equiv 3 \pmod 4$。全都$\equiv 1 \pmod 4$的数之积$\equiv 1 \pmod 4$，所以$4x - 1$有一个素因数$q \equiv 3 \pmod 4$（它是奇数，所以$2$不是它的因数）。于是$q \mid (2z)^2 + 1$，与[[#cor-n2-plus-1]]矛盾。所以无解。
:::
:::

::: remark 另外两个事实，不加证明
类似但更长的论证表明：$\left(\frac{2}{p}\right) = 1$恰好当$p \equiv \pm 1 \pmod 8$（所以$2$是模$7$、$17$、$23$、$31$、…的平方，但不是模$3$、$5$、$11$、$13$、…的平方）；以及**二次互反律**：对不同的奇素数$p$和$q$，$\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$，除非两者都$\equiv 3 \pmod 4$，这时$\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$。有了这些，任何勒让德符号都可以很快地手算出来；例如$\left(\frac{6}{101}\right) = \left(\frac{2}{101}\right)\left(\frac{3}{101}\right) = (-1)\left(\frac{101}{3}\right) = (-1)\left(\frac{2}{3}\right) = 1$，与[[#ex-2026]]一致。
:::

::: application 两个平方数之和
费马提出、欧拉证明了：素数$p$是两个平方数之和，恰好当$p = 2$或$p \equiv 1 \pmod 4$时：$5 = 1 + 4$，$13 = 4 + 9$，$17 = 1 + 16$，$29 = 4 + 25$。一个方向只需检验余数（两个平方数之和永远不$\equiv 3 \pmod 4$）；另一个方向从[[#thm-minus-one]]出发：$x^2 \equiv -1 \pmod p$的一个解可以变成$p = a^2 + b^2$。这是“哪些数是两个、三个或四个平方数之和”这一理论的起点。
:::

::: history
威尔逊定理由华林（Edward Waring）于1770年发表，他把这一发现归功于他的学生威尔逊（John Wilson）；两人都没能证明它，拉格朗日（Joseph-Louis Lagrange）在1771年给出了第一个证明。欧拉（Euler）研究了二次剩余，发现了以他命名的判别法。勒让德（Adrien-Marie Legendre）在1798年的《数论》（Essai sur la théorie des nombres）中引入了他的符号，并尝试证明二次互反律。第一个完整的证明由高斯（Carl Friedrich Gauss）给出，他在1796年还是十几岁的少年时找到了这个证明，并在1801年的《算术研究》（Disquisitiones Arithmeticae）中发表；后来他又给出了好几个证明，称这个结果为这门学科的“基本定理”。
:::

## 由此通向何处

二次剩余解决了许多不定方程：一旦右边模某个素数是非剩余，形如$x^2 = \dots$的方程就无解。在[[olympiad-number-theory-2/nt-problem-solving]]中，我们在完整的问题上运用[[#cor-n2-plus-1]]和欧拉判别法。一种典型的模式：要证明方程$x^2 = f(y)$没有整数解，就去找一个素数$p$，使得无论$y$是什么，$f(y)$模$p$都只取非剩余的值。更大的图景——二次互反律、两个和四个平方数之和，以及勒让德符号向所有模的推广（雅可比符号）——是大学数论课程的开篇；二次剩余还用于密码学和纠错码的设计。

::: summary
- 模奇素数$p$时，$1, \dots, p - 1$中恰有一半是二次剩余：$1, \dots, \frac{p-1}{2}$的平方（[[#thm-half]]）。
- 勒让德符号是可乘的：非剩余$\times$非剩余$=$剩余（[[#thm-product]]）。
- **威尔逊：**$(p - 1)! \equiv -1 \pmod p$，并且这刻画了素数（[[#thm-wilson]]）。
- $d$次多项式模素数至多有$d$个根（[[#lem-lagrange]]）。
- **欧拉判别法：**$a^{(p-1)/2} \equiv \left(\frac ap\right) \pmod p$（[[#thm-euler-criterion]]）。
- $-1$是模$p$的平方恰好当$p \equiv 1 \pmod 4$（[[#thm-minus-one]]）；所以$n^2 + 1$的奇素因数都$\equiv 1 \pmod 4$（[[#cor-n2-plus-1]]）。
:::

## 习题

::: exercise 剩余之和 {level=1 check="39"}
求$1, 2, \dots, 12$中模$13$的二次剩余之和。
::: solution
由[[#ex-13]]，剩余是$1, 3, 4, 9, 10, 12$，和为$39$。（注意$39 = 3 \cdot 13$：对$p \equiv 1 \pmod 4$，$r$是剩余恰好当$p - r$是剩余，所以剩余两两配对，每对之和为$p$。）
:::
:::

::: exercise 23的威尔逊定理 {level=1 check="1"}
求$21!$除以$23$的余数。
::: solution
由威尔逊定理，$22! \equiv -1 \pmod{23}$。而$22! = 21! \cdot 22 \equiv 21! \cdot (-1)$，所以$21! \equiv 1$。
:::
:::

::: exercise −1的一个平方根 {level=2 check="13"}
用[[#eq-root]]求一个$0$到$16$之间的数$x$，使$x^2 \equiv -1 \pmod{17}$；写出$8!$模$17$的值。
::: solution
**思路：**$17 \equiv 1 \pmod 4$，所以$x = 8! \bmod 17$满足要求。

模$17$：$1 \cdot 2 \cdot 3 \cdot 4 = 24 \equiv 7$；$7 \cdot 5 = 35 \equiv 1$；$1 \cdot 6 = 6$；$6 \cdot 7 = 42 \equiv 8$；$8 \cdot 8 = 64 \equiv 13$。所以$8! \equiv 13$，确实$13^2 = 169 = 10 \cdot 17 - 1 \equiv -1$。（另一个根是$17 - 13 = 4$：$4^2 = 16 \equiv -1$。）
:::
:::

::: exercise 阶乘的平方 {level=2 check="100"}
求$(50!)^2$除以$101$的余数。
::: solution
**思路：**$101 \equiv 1 \pmod 4$且$50 = \frac{101 - 1}{2}$，所以可以直接用[[#eq-root]]。

$(50!)^2 \equiv -1 \equiv 100 \pmod{101}$。
:::
:::

::: exercise 非剩余与5 {level=2}
用欧拉判别法判断$x^2 \equiv 5 \pmod{19}$是否有解；如果有，求出一个解。
::: solution
**思路：**计算$5^9 \bmod 19$。

$5^2 = 25 \equiv 6$，$5^4 \equiv 36 \equiv 17 \equiv -2$，$5^8 \equiv 4$，所以$5^9 \equiv 20 \equiv 1 \pmod{19}$。由[[#thm-euler-criterion]]，$5$是剩余。搜索$1, \dots, 9$模$19$的平方：$1, 4, 9, 16, 6, 17, 11, 7, 5$——所以$9^2 = 81 = 4 \cdot 19 + 5$，$x \equiv \pm 9$，即$x \equiv 9$或$10 \pmod{19}$。
:::
:::

::: exercise 两个平方数之和与模4余3的素数 {level=3}
设$p \equiv 3 \pmod 4$是素数，且$p \mid x^2 + y^2$。证明$p \mid x$且$p \mid y$。
::: hint
如果$p \nmid y$，乘以$y$的逆元的平方。
:::
::: solution
**思路：**除以$y^2$，把条件变成“$-1$是模$p$的平方”。

设$p \nmid y$，$y'$是$y$模$p$的逆元。把$x^2 + y^2 \equiv 0$乘以$y'^2$得$(xy')^2 + 1 \equiv 0$，所以$(xy')^2 \equiv -1 \pmod p$。于是$-1$是二次剩余，这与$p \equiv 3 \pmod 4$时的[[#thm-minus-one]]矛盾。因此$p \mid y$，进而$p \mid x^2$，所以$p \mid x$。

推论：在$x^2 + y^2 = n$中，整除$n$的每个$\equiv 3 \pmod 4$的素数都整除$x$和$y$，所以它在$n$中以偶数次幂出现。例如$21 = 3 \cdot 7$不是两个平方数之和。
:::
:::

::: exercise 剩余之积 {level=3}
设$p$是奇素数。证明$1, \dots, p-1$中的二次剩余之积，当$p \equiv 3 \pmod 4$时$\equiv 1 \pmod p$，当$p \equiv 1 \pmod 4$时$\equiv -1 \pmod p$。
::: hint
由[[#thm-half]]，剩余之积与$\left(\left(\frac{p-1}{2}\right)!\right)^2$同余。利用[[#thm-minus-one]]证明中的恒等式。
:::
::: solution
**思路：**这个积是半个阶乘的平方，威尔逊定理可以求出它的值。

由[[#thm-half]]，剩余按某种顺序是$1^2, 2^2, \dots, \left(\frac{p-1}{2}\right)^2$，所以它们的积$\equiv P^2$，其中$P = \left(\frac{p-1}{2}\right)!$。在[[#thm-minus-one]]的证明中我们证明了$-1 \equiv (-1)^{(p-1)/2} P^2$，所以$P^2 \equiv (-1)^{(p+1)/2}$。如果$p \equiv 3 \pmod 4$，$\frac{p+1}{2}$是偶数，积$\equiv 1$；如果$p \equiv 1 \pmod 4$，它是奇数，积$\equiv -1$。检验：模$7$，$1 \cdot 2 \cdot 4 = 8 \equiv 1$；模$13$，$1 \cdot 3 \cdot 4 \cdot 9 \cdot 10 \cdot 12 = 12960 = 997 \cdot 13 - 1 \equiv -1$。
:::
:::

::: exercise 威尔逊定理的一个逆 {level=3}
证明对每个合数$n > 4$，$(n - 1)! \equiv 0 \pmod n$。$n = 4$时会怎样？
::: hint
设$q$是$n$的最小素因数。单独处理$n = q^2$的情形。
:::
::: solution
**思路：**在$1, 2, \dots, n - 1$中找出$n$的因数，作为两个不同的数。

设$q$是$n$的最小素因数。

- 如果$n \ne q^2$，令$a = q$，$b = n/q$。那么$b \ge q$（$b$的每个素因数都至少是$q$）且$b \ne q$，所以$1 < a < b < n$。$a$和$b$都在$1, \dots, n - 1$中并且不同，所以$ab = n$整除$(n-1)!$。
- 如果$n = q^2$，那么因为$n > 4$，$q > 2$，所以$2q < q^2 = n$。于是$q$和$2q$是$1, \dots, n - 1$中两个不同的数，所以$q \cdot 2q = 2n$整除$(n - 1)!$，$n$也整除它。

对$n = 4$：$3! = 6 \equiv 2 \pmod 4$，这是唯一的例外。与威尔逊定理合起来：$(n-1)! \bmod n$对素数是$n - 1$，对$n = 4$是$2$，对其他每个合数$n$是$0$。
:::
:::
