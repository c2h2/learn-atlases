取素数$7$，把$1, 2, 3, 4, 5, 6$中的每一个都乘$6$次方，只保留模$7$的余数：

$$
1^6 = 1, \quad 2^6 = 64 = 9\cdot 7 + 1, \quad 3^6 = 729 = 104 \cdot 7 + 1, \quad 4^6 = 4096 = 585 \cdot 7 + 1, \ \dots
$$

每一个的余数都是$1$，$5^6$和$6^6$也一样。试试素数$11$和指数$10$，或者$13$和指数$12$：同样的事情发生了。这就是**费马小定理**，竞赛数论中用得最多的定理。它立刻告诉我们$3^{2026}$除以$11$余$3$，$n^7 - n$总是$42$的倍数，还有许多别的事情。

本章我们证明费马定理，用欧拉函数把它推广到每一个模，然后用一个数的**阶**——它的幂的循环的确切长度——这一思想使它更加精确。阶是一整类竞赛题的钥匙，这类题问的是哪些素数能整除像$2^n - 1$或$n^4 + 1$这样的数。

## 费马小定理

::: theorem 费马小定理 {#thm-fermat}
设$p$是素数，$a$是不被$p$整除的整数。那么

$$
a^{p-1} \equiv 1 \pmod p.
$$ {#eq-fermat}

等价地，对**每个**整数$a$有$a^p \equiv a \pmod p$。
:::

::: proof
**思路：**把$1, 2, \dots, p-1$乘以$a$只是把它们模$p$重新排列，所以两个乘积同余。

数$0, 1, \dots, p-1$构成模$p$的完全剩余系。因为$\gcd(a, p) = 1$，由[[olympiad-number-theory-2/modular-arithmetic#thm-shuffle]]，$0, a, 2a, \dots, (p-1)a$也构成完全剩余系。在两个剩余系中，被$p$整除的都是数$0$，所以其余的数$a, 2a, \dots, (p-1)a$按某种顺序与$1, 2, \dots, p-1$同余。把每一组分别乘起来：

$$
a \cdot 2a \cdot 3a \cdots (p-1)a \equiv 1 \cdot 2 \cdot 3 \cdots (p-1) \pmod p,
$$

即$a^{p-1}(p-1)! \equiv (p-1)! \pmod p$。$1, \dots, p-1$都不被$p$整除，所以$(p-1)!$也不被$p$整除（因为$p$是素数），可以把它约去——乘以它的逆元。剩下$a^{p-1} \equiv 1$。

对于第二种形式：如果$p \nmid a$，把[[#eq-fermat]]乘以$a$；如果$p \mid a$，$a^p \equiv a$的两边都$\equiv 0$。
:::

::: remark 第二种证明
形式$a^p \equiv a$也可以对$a \ge 0$用数学归纳法证明。当$1 \le k \le p-1$时，二项式系数$\binom{p}{k} = \frac{p!}{k!(p-k)!}$是$p$的倍数，因为$p$整除分子但不整除分母。所以由二项式展开（[[sequences-and-proof/binomial-expansion]]），$(a + 1)^p \equiv a^p + 1 \pmod p$。如果$a^p \equiv a$，那么$(a+1)^p \equiv a + 1$，归纳从$0^p = 0$开始。负的$a$也成立，因为对很大的$k$有$a \equiv a + kp$。
:::

这个定理有两种用法：**降低指数**（$a$模$p$的幂以整除$p - 1$的周期重复），以及在多项式表达式中把$a^p$换成$a$。

::: example 模11的幂 {#ex-mod-11}
求$3^{2026}$除以$11$的余数。
::: solution
**思路：**由费马小定理，$3^{10} \equiv 1 \pmod{11}$，所以只有指数模$10$的余数起作用。

$2026 = 10 \cdot 202 + 6$，所以

$$
3^{2026} = (3^{10})^{202} \cdot 3^6 \equiv 1^{202} \cdot 3^6 = 729 \pmod{11}.
$$

$729 = 66 \cdot 11 + 3$，所以余数是$3$。
:::
:::

::: example 对所有n成立的整除 {#ex-42}
证明对每个整数$n$有$42 \mid n^7 - n$。
::: solution
**思路：**$42 = 2 \cdot 3 \cdot 7$；用费马小定理证明被每个素数整除，再合起来（几个不同的素数都整除一个数，则它们的积也整除它）。

- 模$7$：$n^7 \equiv n$就是$p = 7$时的[[#thm-fermat]]。
- 模$3$：费马小定理给出$n^3 \equiv n$，所以$n^7 = n^3 \cdot n^3 \cdot n \equiv n \cdot n \cdot n = n^3 \equiv n$。
- 模$2$：$n^2 \equiv n$，用同样的化简得$n^7 \equiv n$（或者：$n^7$与$n$奇偶性相同）。

所以$2$、$3$和$7$都整除$n^7 - n$。它们是不同的素数，由唯一分解定理，它们的积$42$也整除它。
:::
:::

::: warning 逆命题不成立
费马定理说：$p$是素数$\Rightarrow$ $a^{p-1} \equiv 1$。逆命题——“如果$2^{n-1} \equiv 1 \pmod n$，那么$n$是素数”——是**错误的**。最小的反例是$n = 341 = 11 \cdot 31$：可以验证$2^{340} \equiv 1 \pmod{341}$。更糟的是，$561 = 3 \cdot 11 \cdot 17$对**每个**与$561$互质的$a$都满足$a^{560} \equiv 1 \pmod{561}$；这样的数叫做**卡迈克尔数**。费马检验不通过就证明了$n$是合数，但通过检验什么也证明不了。
:::

::: quiz
$2^{100}$除以$13$的余数是多少？
- [ ] $1$
- [x] $3$
- [ ] $9$
- [ ] $12$
::: solution
由费马小定理，$2^{12} \equiv 1 \pmod{13}$。$100 = 12 \cdot 8 + 4$，所以$2^{100} \equiv 2^4 = 16 \equiv 3$。
:::
:::

## 欧拉函数

对于合数模$n$，即使$a$与$n$互质，费马定理原样也不成立：$3^4 = 81 \equiv 1 \pmod{10}$，所以$3^{9} = (3^4)^2 \cdot 3 \equiv 3 \not\equiv 1 \pmod{10}$；又$5^{8} \equiv 7 \pmod 9$。正确的指数由数一数有逆元的数给出。

::: definition 欧拉函数 {#def-phi}
对$n \ge 1$，**欧拉函数**$\varphi(n)$是满足$1 \le k \le n$且$\gcd(k, n) = 1$的整数$k$的个数。由$\varphi(n)$个与$n$互质且模$n$两两不同余的整数组成的集合，叫做模$n$的一个**简化剩余系**。
:::

所以$\varphi(1) = 1$，$\varphi(10) = 4$（数$1, 3, 7, 9$），$\varphi(12) = 4$（$1, 5, 7, 11$），对素数$p$有$\varphi(p) = p - 1$。由[[olympiad-number-theory-2/modular-arithmetic#thm-inverse]]，$\varphi(n)$恰好是模$n$有逆元的类的个数。

::: theorem 计算φ {#thm-phi}
1. 对素数$p$和$k \ge 1$：$\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)$。
2. 如果$\gcd(m, n) = 1$，那么$\varphi(mn) = \varphi(m)\varphi(n)$。
3. 因此，如果$n = p_1^{k_1} \cdots p_r^{k_r}$，那么

$$
\varphi(n) = n \left(1 - \frac{1}{p_1}\right)\left(1 - \frac{1}{p_2}\right) \cdots \left(1 - \frac{1}{p_r}\right).
$$ {#eq-phi}
:::

::: proof
1. 一个数与$p^k$互质，恰好当它不是$p$的倍数时。在$1, \dots, p^k$中，$p$的倍数是$p, 2p, \dots, p^{k-1} \cdot p$，共$p^{k-1}$个。所以$\varphi(p^k) = p^k - p^{k-1}$。

2. 把$1, 2, \dots, mn$排成有$m$列的表：第$r$列（$1 \le r \le m$）是$r, r + m, r + 2m, \dots, r + (n-1)m$。一个数与$mn$互质，恰好当它与$m$和$n$都互质时。
   - 第$r$列中的数都$\equiv r \pmod m$，所以它们与$m$互质恰好当$\gcd(r, m) = 1$。这样的列有$\varphi(m)$个。
   - 在每一列中，$n$个数$r + km$（$k = 0, \dots, n-1$）构成模$n$的完全剩余系，由[[olympiad-number-theory-2/modular-arithmetic#thm-shuffle]]（因为$\gcd(m, n) = 1$）。所以其中恰有$\varphi(n)$个与$n$互质。

   总共有$\varphi(m) \cdot \varphi(n)$个数与$mn$互质。

3. 素数幂$p_i^{k_i}$两两互质，所以由2和1，
   $\varphi(n) = \prod p_i^{k_i}\bigl(1 - \frac{1}{p_i}\bigr) = n \prod \bigl(1 - \frac{1}{p_i}\bigr)$。
:::

::: example 360的φ {#ex-phi-360}
计算$\varphi(360)$，并说明它数的是什么。
::: solution
$360 = 2^3 \cdot 3^2 \cdot 5$，所以由[[#eq-phi]]

$$
\varphi(360) = 360 \cdot \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{4}{5} = 96.
$$

等价地，$\varphi(8)\varphi(9)\varphi(5) = 4 \cdot 6 \cdot 4 = 96$。它数的是$1$到$360$中不被$2$、$3$、$5$中任何一个整除的数——例如，$1 \le k \le 360$时已经是最简分数的那些$\frac{k}{360}$。
:::
:::

::: warning φ并非对每一对数都可乘
$\varphi(mn) = \varphi(m)\varphi(n)$需要$\gcd(m, n) = 1$。例如$\varphi(4) = 2$，但$\varphi(2)\varphi(2) = 1$。总是要把$n$拆成**互质**的部分，比如它的素数幂。
:::

## 欧拉定理

如果只把有逆元的数乘起来，费马定理的证明对任意模都适用。

::: theorem 欧拉定理 {#thm-euler}
如果$\gcd(a, n) = 1$，那么

$$
a^{\varphi(n)} \equiv 1 \pmod n.
$$
:::

::: proof
设$r_1, r_2, \dots, r_{\varphi(n)}$是$1$到$n$之间与$n$互质的数。每个$ar_i$也与$n$互质，并且各个$ar_i$两两不同余：如果$ar_i \equiv ar_j$，乘以$a$的逆元得$r_i \equiv r_j$。所以$\varphi(n)$个数$ar_1, \dots, ar_{\varphi(n)}$按某种顺序与$r_1, \dots, r_{\varphi(n)}$同余。相乘：

$$
a^{\varphi(n)} \, r_1 r_2 \cdots r_{\varphi(n)} \equiv r_1 r_2 \cdots r_{\varphi(n)} \pmod n.
$$

乘积$r_1 \cdots r_{\varphi(n)}$与$n$互质，所以它有逆元，约去它就得到$a^{\varphi(n)} \equiv 1$。当$n = p$是素数时，$\varphi(p) = p - 1$，这就是费马定理。
:::

::: example 末两位数字 {#ex-last-two}
求$3^{2026}$的末两位数字。
::: solution
**思路：**用欧拉定理在模$100$下计算：$\varphi(100) = 100 \cdot \frac12 \cdot \frac45 = 40$，且$\gcd(3, 100) = 1$，所以$3^{40} \equiv 1 \pmod{100}$。

$2026 = 40 \cdot 50 + 26$，所以$3^{2026} \equiv 3^{26} \pmod{100}$。模$100$反复平方：$3^2 = 9$，$3^4 = 81$，$3^8 \equiv 81^2 = 6561 \equiv 61$，$3^{16} \equiv 61^2 = 3721 \equiv 21$。于是$3^{26} = 3^{16} \cdot 3^8 \cdot 3^2 \equiv 21 \cdot 61 \cdot 9$。而$21 \cdot 61 = 1281 \equiv 81$，$81 \cdot 9 = 729 \equiv 29$。末两位数字是$29$。
:::
:::

::: warning 先检查最大公因数
欧拉定理需要$\gcd(a, n) = 1$。例如$\varphi(10) = 4$，但$2^4 = 16 \not\equiv 1 \pmod{10}$——$2$的任何幂的个位都不是$1$。当$a$与$n$有公因数时，把$n$拆成互质的部分（例如$n = 100$时拆成$4$和$25$），分别处理每一部分；然后由[[olympiad-number-theory-2/chinese-remainder-theorem]]把答案合起来。
:::

## 元素的阶

欧拉的指数$\varphi(n)$总是可用，但它往往不是最小的。例如$\varphi(7) = 6$，而$2^3 = 8 \equiv 1 \pmod 7$已经成立。最小的指数才包含真正的信息。

::: definition 阶 {#def-order}
设$\gcd(a, n) = 1$。$a$模$n$的**阶**，记作$\ord_n(a)$，是使$a^d \equiv 1 \pmod n$成立的最小正整数$d$。
:::

由欧拉定理，阶是存在的。例如$\ord_7(2) = 3$（$2, 4, 1$），$\ord_7(3) = 6$（$3, 2, 6, 4, 5, 1$），$\ord_7(6) = 2$（$6 \equiv -1$，$36 \equiv 1$），$\ord_{10}(3) = 4$（$3, 9, 7, 1$）。

::: theorem 阶整除每一个可行的指数 {#thm-order}
设$d = \ord_n(a)$。那么对每个整数$k \ge 0$：

$$
a^k \equiv 1 \pmod n \iff d \mid k.
$$

特别地，$d \mid \varphi(n)$；对素数$p \nmid a$，$\ord_p(a) \mid p - 1$。
:::

::: proof
如果$k = dq$，那么$a^k = (a^d)^q \equiv 1$。反过来，设$a^k \equiv 1$，用$d$除$k$：$k = dq + r$，$0 \le r < d$。那么

$$
1 \equiv a^k = (a^d)^q a^r \equiv a^r \pmod n.
$$

因为$r < d$，而$d$是给出$1$的**最小**正指数，$r$不能是正数；所以$r = 0$，$d \mid k$。取$k = \varphi(n)$（[[#thm-euler]]）就得到最后一个结论，而$\varphi(p) = p - 1$。
:::

[[#thm-order]]把“$a^k \equiv 1$”变成了关于指数的整除命题。典型的竞赛用法：如果$a^k \equiv 1$且$a^m \equiv 1$，那么$\ord(a)$整除$k$和$m$，从而整除$\gcd(k, m)$。

::: example 梅森数的因数 {#ex-mersenne}
设$q$是奇素数。证明$2^q - 1$的每个素因数$p$都满足$p \equiv 1 \pmod{2q}$。对$2^{11} - 1 = 2047$验证这一点。
::: solution
**思路：**由两个整除事实求出$2$模$p$的阶。

因为$p \mid 2^q - 1$，$p$是奇数且$2^q \equiv 1 \pmod p$。所以由[[#thm-order]]，$d = \ord_p(2)$整除$q$。因为$q$是素数，$d = 1$或$d = q$；但$d = 1$意味着$2 \equiv 1 \pmod p$，不可能。所以$d = q$。又由费马小定理$d \mid p - 1$，所以$q \mid p - 1$。最后，$p - 1$是偶数而$q$是奇数，所以$2q \mid p - 1$。

对$q = 11$：$2047 = 23 \cdot 89$，确实$23 = 22 + 1$，$89 = 4 \cdot 22 + 1$。知道了这一点，寻找$2^q - 1$的因数时只需试形如$2qk + 1$的素数。
:::
:::

::: example 幂塔 {#ex-tower}
求$7^{7^7}$（即$7$的$7^7$次幂）的末两位数字。
::: solution
**思路：**求出$7$模$100$的阶；这样只有指数$7^7$模这个阶的余数起作用。

$7^2 = 49$，$7^4 = 49^2 = 2401 \equiv 1 \pmod{100}$，所以$\ord_{100}(7) \mid 4$——实际上它等于$4$，因为$49 \not\equiv 1$。所以需要$7^7 \bmod 4$：因为$7 \equiv -1 \pmod 4$，$7^7 \equiv (-1)^7 \equiv 3 \pmod 4$。写$7^7 = 4m + 3$，

$$
7^{7^7} = (7^4)^m \cdot 7^3 \equiv 7^3 = 343 \equiv 43 \pmod{100}.
$$

末两位数字是$43$。用$\varphi(100) = 40$也可以，但需要$7^7 \bmod 40$；阶给出了更小的模。
:::
:::

::: example 加一还是减一 {#ex-plus-minus}
对哪些正整数$n$，$2^n - 1$能被$7$整除？对哪些$n$，$2^n + 1$能被$7$整除？
::: solution
**思路：**$2$模$7$的幂以长度$\ord_7(2) = 3$循环；列出一个循环，读出答案。

$2^1 \equiv 2$，$2^2 \equiv 4$，$2^3 \equiv 1 \pmod 7$，然后循环$2, 4, 1$重复。所以由[[#thm-order]]，$7 \mid 2^n - 1 \iff 2^n \equiv 1 \iff 3 \mid n$。

对于第二个问题，需要$2^n \equiv -1 \equiv 6 \pmod 7$。但$2^n$模$7$的值只有$2, 4, 1$，所以对每个$n$都有$7 \nmid 2^n + 1$。

一般的教训：$a^n \equiv -1 \pmod p$只有在$\ord_p(a)$为偶数时才可能。事实上，如果$a^n \equiv -1$，那么$a^{2n} \equiv 1$，所以阶$d$整除$2n$但不整除$n$；这迫使$d$是偶数。
:::
:::

::: intuition 阶就是循环
把模$n$的幂$1, a, a^2, a^3, \dots$想象成绕着一个有$d = \ord_n(a)$个站的圆圈走，每走$d$步就回到$1$。走$k$步后落在$1$上，意味着走了整数圈，即$d \mid k$。费马定理和欧拉定理说，走$p - 1$步或$\varphi(n)$步总是整数圈——但一圈可能短得多。
:::

::: quiz
对某个不被$11$整除的$a$，下面哪些是$\ord_{11}(a)$可能的值？
- [x] $1$
- [x] $5$
- [ ] $3$
- [x] $10$
::: solution
阶整除$\varphi(11) = 10$，所以它是$1, 2, 5, 10$之一。这些都会出现：$\ord(1) = 1$，$\ord(10) = 2$，$\ord(3) = 5$（因为$3^5 = 243 = 22 \cdot 11 + 1$），$\ord(2) = 10$。阶为$3$是不可能的，因为$3 \nmid 10$。
:::
:::

::: widget modular
n: 13
mode: powers
a: 2
caption: $a$模$13$的幂。当$a = 2$时循环长度为$12$，这是可能的最大值：每个非零余数都出现了。试试$a = 3$（阶为$3$）、$a = 5$（阶为$4$）和$a = 12$（阶为$2$）：每个阶都整除$12$，正如[[#thm-order]]所说。
:::

满足$\ord_p(g) = p - 1$的数$g$——它的幂取遍模$p$的所有非零余数——叫做模$p$的**原根**。例如$2$是模$13$的原根，$3$是模$7$的原根。高斯的一个定理说**每个素数都有原根**；我们不需要它的证明，那个证明更长。

::: application 循环节与密码
对与$10$互质的$n$，$\frac{1}{n}$的小数展开以恰好$\ord_n(10)$为周期循环：$\frac17 = 0.\overline{142857}$的循环节长度是$6 = \ord_7(10)$，$\frac{1}{13} = 0.\overline{076923}$的循环节长度也是$6$。欧拉定理还是RSA密码系统背后的数学，该系统由李维斯特（Rivest）、沙米尔（Shamir）和阿德曼（Adleman）于1977年发表：消息$m$被加密为$m^e \bmod N$，其中$N = pq$是两个秘密的大素数之积；解密时乘一个满足$ed \equiv 1 \pmod{\varphi(N)}$的幂$d$，使$(m^e)^d = m \cdot (m^{\varphi(N)})^k \equiv m$。计算$d$需要$\varphi(N) = (p-1)(q-1)$，而这似乎需要分解$N$。
:::

::: history
费马（Pierre de Fermat）在1640年给弗雷尼克尔·德贝西（Frénicle de Bessy）的一封信中提出了小定理，但没有证明。莱布尼茨（Gottfried Wilhelm Leibniz）写下过一个证明，生前从未发表；第一个发表的证明是欧拉（Leonhard Euler）在1736年给出的。欧拉多次回到这个定理；在1763年发表的一篇论文中，他引入了现在称为$\varphi(n)$的函数，并证明了一般的定理$a^{\varphi(n)} \equiv 1 \pmod n$。符号$\varphi$本身是后来由高斯（Gauss）引入的，他在《算术研究》（Disquisitiones Arithmeticae，1801年）中还系统地研究了阶，并证明了每个素数都有原根。
:::

## 由此通向何处

元素的阶是[[olympiad-number-theory-2/nt-problem-solving]]中“对哪些$n$有$n \mid 2^n + 1$？”这类问题的主要工具。欧拉定理与[[olympiad-number-theory-2/chinese-remainder-theorem]]结合，可以处理与底数有公因数的模。费马定理是[[olympiad-number-theory-2/quadratic-residues]]的出发点：乘$\frac{p-1}{2}$次方而不是$p - 1$次方，就能判断一个数是不是模$p$的平方。而在[[olympiad-number-theory-2/prime-powers]]中，升幂引理确切地告诉我们一个素数整除$a^n - 1$多少次。

::: summary
- **费马：**对素数$p \nmid a$，$a^{p-1} \equiv 1 \pmod p$；并且对所有$a$有$a^p \equiv a$（[[#thm-fermat]]）。证明把$1, \dots, p-1$乘以$a$，这只是把它们打乱次序。
- $\varphi(n)$数的是与$n$互质的$1 \le k \le n$；$\varphi(p^k) = p^{k-1}(p-1)$，$\varphi$对互质的数可乘，$\varphi(n) = n\prod(1 - \frac1p)$（[[#thm-phi]]）。
- **欧拉：**当$\gcd(a, n) = 1$时$a^{\varphi(n)} \equiv 1 \pmod n$（[[#thm-euler]]）。先检查最大公因数。
- **阶**$\ord_n(a)$是使$a^d \equiv 1$的最小$d \ge 1$；$a^k \equiv 1 \iff \ord_n(a) \mid k$，所以阶整除$\varphi(n)$和$p - 1$（[[#thm-order]]）。
- 要降低一个巨大的指数，就把它模阶（或模$\varphi(n)$）取余。
- 费马定理的逆命题不成立：$341$和$561$通过了检验，却不是素数。
:::

## 习题

::: exercise 模13的幂 {level=1 check="1"}
求$5^{2028}$除以$13$的余数。
::: solution
由费马小定理，$5^{12} \equiv 1 \pmod{13}$，而$2028 = 12 \cdot 169$。所以$5^{2028} = (5^{12})^{169} \equiv 1$。余数是$1$。
:::
:::

::: exercise 1000的欧拉函数 {level=1 check="400"}
计算$\varphi(1000)$。
::: solution
$1000 = 2^3 \cdot 5^3$，所以$\varphi(1000) = 1000 \cdot \frac12 \cdot \frac45 = 400$。（或$\varphi(8)\varphi(125) = 4 \cdot 100 = 400$。）
:::
:::

::: exercise 最简分数 {level=2 check="16"}
分数$\frac{1}{60}, \frac{2}{60}, \dots, \frac{59}{60}$中有多少个已经是最简分数？
::: solution
**思路：**$\frac{k}{60}$是最简分数恰好当$\gcd(k, 60) = 1$；这正是$\varphi$所数的。（$60$本身与$60$不互质，所以列表中缺了$\frac{60}{60}$没有关系。）

$60 = 2^2 \cdot 3 \cdot 5$，所以$\varphi(60) = 60 \cdot \frac12 \cdot \frac23 \cdot \frac45 = 16$。
:::
:::

::: exercise 末两位数字 {level=2 check="9"}
求$13^{2026}$的末两位数字（写成$0$到$99$之间的数）。
::: solution
**思路：**模$100$用欧拉定理，把指数模$40$化简；然后反复平方。

$\gcd(13, 100) = 1$，$\varphi(100) = 40$；$2026 = 40 \cdot 50 + 26$，所以$13^{2026} \equiv 13^{26} \pmod{100}$。模$100$：$13^2 = 169 \equiv 69$，$13^4 \equiv 69^2 = 4761 \equiv 61$，$13^8 \equiv 61^2 = 3721 \equiv 21$，$13^{16} \equiv 21^2 = 441 \equiv 41$。于是$13^{26} = 13^{16} \cdot 13^8 \cdot 13^2 \equiv 41 \cdot 21 \cdot 69$；$41 \cdot 21 = 861 \equiv 61$，$61 \cdot 69 = 4209 \equiv 9$。末两位数字是$09$。
:::
:::

::: exercise 一个阶 {level=2 check="8"}
求$\ord_{17}(2)$。
::: solution
**思路：**阶整除$16$，所以只需检验$1, 2, 4, 8, 16$。

$2^1 = 2$，$2^2 = 4$，$2^4 = 16 \equiv -1$，所以$2^8 \equiv 1 \pmod{17}$。$1, 2, 4$都不行，所以由[[#thm-order]]，阶是$8$的因数但不是$4$的因数：它是$8$。
:::
:::

::: exercise 双层幂塔 {level=2 check="2"}
求$2^{2^{2026}}$除以$7$的余数。
::: hint
$\ord_7(2) = 3$。$2^{2026}$模$3$余几？
:::
::: solution
**思路：**把指数模$2$的阶化简。

$2^3 = 8 \equiv 1 \pmod 7$，所以$\ord_7(2) = 3$，只有$2^{2026} \bmod 3$起作用。因为$2 \equiv -1 \pmod 3$，$2^{2026} \equiv (-1)^{2026} = 1 \pmod 3$。写$2^{2026} = 3m + 1$：$2^{2^{2026}} = (2^3)^m \cdot 2 \equiv 2 \pmod 7$。
:::
:::

::: exercise φ是偶数 {level=2}
证明对每个$n \ge 3$，$\varphi(n)$是偶数。
::: hint
把$k$与$n - k$配对。
:::
::: solution
**思路：**与$n$互质的数成对出现：$\{k, n-k\}$。

$\gcd(k, n) = \gcd(n - k, n)$，因为$k$与$n$的任一公因数都整除$n - k$，反之亦然。所以$k \mapsto n - k$把$\{1, \dots, n-1\}$中与$n$互质的数映到它们自身。一个数与自己配对仅当$k = n - k$，即$n = 2k$；但这时$\gcd(k, n) = k$，它等于$1$仅当$k = 1$，$n = 2$。当$n \ge 3$时没有不动点，所以互质的数分成一对一对，$\varphi(n)$是偶数。
:::
:::

::: exercise 循环单位数 {level=3}
设$p$是不等于$2$、$3$、$5$的素数。证明$p$整除由$p - 1$个$1$组成的数$11\dots1$。
::: hint
这个数的九倍是$10^{p-1} - 1$。
:::
::: solution
**思路：**这个全$1$数是$\frac{10^{p-1} - 1}{9}$；费马小定理处理分子，$p \ne 3$处理$9$。

$\underbrace{11\dots1}_{p-1} = 1 + 10 + \dots + 10^{p-2} = \dfrac{10^{p-1} - 1}{9}$。因为$p \ne 2, 5$，$p \nmid 10$，所以由费马小定理$p \mid 10^{p-1} - 1 = 9 \cdot \underbrace{11\dots1}_{p-1}$。因为$p \ne 3$，$p \nmid 9$，所以$p$（作为素数）整除这个全$1$数。例如$7 \mid 111111 = 7 \cdot 15873$。
:::
:::

::: exercise 整除n⁴ + 1的素数 {level=3}
设$n$是整数，$p$是奇素数，且$p \mid n^4 + 1$。证明$p \equiv 1 \pmod 8$。
::: hint
证明$\ord_p(n) = 8$。
:::
::: solution
**思路：**$n^4 \equiv -1$确切地确定了$n$的阶，而阶整除$p - 1$。

$p \nmid n$（否则$p \mid 1$）。由$n^4 \equiv -1 \pmod p$得$n^8 \equiv 1$，所以$d = \ord_p(n)$整除$8$（[[#thm-order]]）：$d \in \{1, 2, 4, 8\}$。如果$d$是$1$、$2$或$4$，那么$d \mid 4$，$n^4 \equiv 1$；与$n^4 \equiv -1$合起来得$1 \equiv -1$，所以$p \mid 2$，对奇数$p$不可能。因此$d = 8$，由[[#thm-order]]得$8 \mid p - 1$。例如$2^4 + 1 = 17$，$3^4 + 1 = 82 = 2 \cdot 41$，而$17 = 2 \cdot 8 + 1$，$41 = 5 \cdot 8 + 1$。
:::
:::

::: exercise 欧拉定理失效，答案依然可求 {level=3 check="76"}
求$2026^{2026}$的末两位数字。
::: hint
$\gcd(2026, 100) \ne 1$，所以分别处理模$4$和模$25$的余数。
:::
::: solution
**思路：**因为$2026$是偶数，欧拉定理不适用，所以把$100 = 4 \cdot 25$拆成互质的部分。

模$4$：$2026 \equiv 2$，而$2^{2026}$是$4$的倍数，所以$2026^{2026} \equiv 0 \pmod 4$。

模$25$：$2026 = 81 \cdot 25 + 1 \equiv 1$，所以$2026^{2026} \equiv 1 \pmod{25}$。

$0$到$99$中$\equiv 1 \pmod{25}$的数是$1, 26, 51, 76$；其中唯一的$4$的倍数是$76$。因为一个数模$100$的余数由它模$4$和模$25$的余数决定（余数相同的两个数之差是$4$和$25$的倍数，从而是$100$的倍数），末两位数字是$76$。
:::
:::
