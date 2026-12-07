在1948年之前，工程师们理所当然地认为噪声迫使人们在速度与可靠性之间作出取舍：要让错误更少，就重复每个比特，或者放慢速度；要让错误消失，就必须把速度降到零。香农的信道编码定理推翻了这一信念。每个有噪信道都有一个**容量**$C$，即每次使用确定的比特数；在低于$C$的任何速率下，都存在错误概率要多小就有多小的码，而在高于$C$的任何速率下则不存在这样的码。信号到达时远低于噪声基底的深空探测器、拥挤公寓中的Wi-Fi链路、位于小区边缘的5G手机，在设计时都要问：它们的码离这个极限有多近？

本课对**离散无记忆信道**定义容量，对标准信道以及用布拉胡特–有本（Blahut–Arimoto）算法计算容量，并用法诺不等式证明编码定理的逆定理；可达性一半由香农的随机编码论证证明，我们按其梗概加以介绍。然后我们推导**高斯信道**的容量$C = \tfrac12\log_2(1 + P/N)$比特每样本、在[[communication-systems/signals-spectra-channels]]中引用的带限公式$C = B\log_2(1 + S/N)$、香农极限$E_b/N_0 \ge -1.59\,\mathrm{dB}$，以及在每个OFDM调制解调器中使用的、在并行信道间分配功率的**注水**法。我们始终依赖[[information-theory/entropy-information]]中的互信息、数据处理不等式、法诺不等式与高斯分布的最大熵性质，以及[[information-theory/source-coding]]中的典型序列。

## 离散无记忆信道 {#sec-dmc}

::: definition 离散无记忆信道 {#def-dmc}
**离散无记忆信道**（DMC）有一个有限输入字母表$\mathcal X$、一个有限输出字母表$\mathcal Y$和转移概率$p(y\mid x)$，通常写成矩阵$W$，其行以输入为下标、列以输出为下标（每行之和为$1$）。在无反馈的情况下使用$n$次，它对每个符号独立地起作用：

$$
p(y_1, \dots, y_n\mid x_1, \dots, x_n) = \prod_{i=1}^n p(y_i\mid x_i) .
$$ {#eq-memoryless}

它的**信息容量**为

$$
C = \max_{p(x)}I(X; Y)\quad\text{比特每次信道使用} .
$$ {#eq-capacity}
:::

最大值存在，因为$I(X; Y)$是概率向量构成的紧单纯形上$p(x)$的连续函数；而且它关于$p(x)$是**凹的**（见习题），所以任何局部极大值都是全局最大值。下面四种信道在本课程中反复出现。

| 信道 | $W$ | 容量 |
|---|---|---|
| 二元对称信道（BSC），交叉概率$p$ | $\begin{pmatrix}1 - p & p\\ p & 1 - p\end{pmatrix}$ | $1 - H_b(p)$ |
| 二元删除信道（BEC），删除概率$\alpha$ | $\begin{pmatrix}1 - \alpha & \alpha & 0\\ 0 & \alpha & 1 - \alpha\end{pmatrix}$（输出为$0, {?}, 1$） | $1 - \alpha$ |
| Z信道，漏检概率$\varepsilon$ | $\begin{pmatrix}1 & 0\\ \varepsilon & 1 - \varepsilon\end{pmatrix}$ | $\log_2\big(1 + (1 - \varepsilon)\varepsilon^{\varepsilon/(1 - \varepsilon)}\big)$ |
| 有噪打字机，$26$个字母 | 每个字母变为它自身或下一个字母，概率各为$\tfrac12$ | $\log_213$ |

BSC模拟硬判决解调器：接收机对每个比特作出判决，有时会出错。BEC模拟知道自己何时没有把握的接收机（或者丢弃校验和失败的分组的分组网络）。Z信道已在[[information-theory/entropy-information#ex-z-design]]中见过。

## 计算容量 {#sec-computing}

对于具有足够对称性的信道，使互信息最大的输入是显然的。

::: theorem 对称信道的容量 {#thm-symmetric}
若DMC的$W$的每一行都是其他每一行的置换，每一列都是其他每一列的置换，则称它是**对称的**。此时

$$
C = \log_2\lvert\mathcal Y\rvert - H(\mathbf r),
$$ {#eq-symmetric}

其中$H(\mathbf r)$是任一行的熵，并且容量由均匀输入分布达到。
:::

::: proof
由于每一行都是$\mathbf r$的置换，对每个$x$有$H(Y\mid X = x) = H(\mathbf r)$，所以无论$p(x)$如何，$H(Y\mid X) = H(\mathbf r)$。因此由最大熵界[[information-theory/entropy-information#cor-max-entropy]]，$I(X; Y) = H(Y) - H(\mathbf r) \le \log_2\lvert\mathcal Y\rvert - H(\mathbf r)$。在均匀输入下，$p(y) = \frac1{\lvert\mathcal X\rvert}\sum_xp(y\mid x)$是列和除以$\lvert\mathcal X\rvert$；所有的列彼此互为置换，因而列和相同，所以$Y$是均匀的，界得以达到。
:::

对BSC，$\lvert\mathcal Y\rvert = 2$且$H(\mathbf r) = H_b(p)$，给出$C = 1 - H_b(p)$。BEC在这种严格意义下不是对称的（它的中间一列不同），但[[information-theory/entropy-information]]中的直接计算给出$H(X\mid Y) = \alpha H(X)$，所以$I = (1 - \alpha)H(X)$，由均匀输入取得最大：$C = 1 - \alpha$。

::: widget plot
f: 1 + x*log2(x) + (1 - x)*log2(1 - x); 1 - x
x: 0.0005, 0.9995
y: 0, 1
labels: \text{BSC}, 1 - H_b(p); \text{BEC}, 1 - \alpha
tangent: 0.11
caption: 二元对称信道的容量随其交叉概率$p$的变化（蓝色），以及二元删除信道的容量随其删除概率$\alpha$的变化（橙色），单位均为比特每次使用。$p = 0.11$的BSC与删除一半比特的BEC具有相同的容量$0.5$：一个你无法定位的错误，其代价远大于一个你能定位的删除。注意当$p > \tfrac12$时BSC的容量又会上升——一个几乎总是出错的信道，只要把它的输出取反，就和一个几乎总是正确的信道一样好。
:::

::: example 有噪打字机 {#ex-typewriter}
一台有$26$个键的打字机出了故障：每个键以各$\tfrac12$的概率打出它自己的字母或字母表中的下一个字母（Z循环回到A）。求容量，以及一种以零错误达到容量的码。
::: solution
每一行有两个$\tfrac12$的元素，其余为零，每一列也是如此（字母$y$由$y$及其前一个字母打出），所以该信道是对称的，[[#eq-symmetric]]给出

$$
C = \log_226 - H_b(\tfrac12) = \log_226 - 1 = \log_213 = 3.70\,\text{比特每次击键}.
$$

要达到它，只使用A、C、E、……、Y这$13$个键。它们可能的输出——$\{A, B\}$、$\{C, D\}$、……、$\{Y, Z\}$——互不相交，所以接收端总是知道按下的是哪个键：每次使用$\log_213$比特，而且完全没有错误。在大多数信道中，不同输入的输出相互重叠，所以没有哪个子集是完全可区分的。香农的洞见在于，输入的**长序列**表现得就像有噪打字机中相间的键：每个输入序列产生的输出落在一个由约$2^{nH(Y\mid X)}$个典型序列构成的“噪声球”中，而在$2^{nH(Y)}$个典型输出之中，大约能放下$2^{nI(X;Y)}$个互不重叠的球。
:::
:::

对一般的信道，最优输入满足一组可以检验并可迭代求解的方程。

::: theorem 达到容量的输入的条件 {#thm-kkt}
输入分布$p^*(x)$达到容量，当且仅当在$p^*(y) = \sum_xp^*(x)p(y\mid x)$下

$$
D\big(p(\cdot\mid x)\,\Vert\,p^*(y)\big) = \sum_yp(y\mid x)\log_2\frac{p(y\mid x)}{p^*(y)}\ \begin{cases} = C & \text{若 } p^*(x) > 0,\\ \le C & \text{若 } p^*(x) = 0 .\end{cases}
$$ {#eq-kkt}
:::

::: proof
注意$I(X; Y) = \sum_xp(x)D\big(p(\cdot\mid x)\Vert p(y)\big)$，即左边各散度的平均。函数$I$在单纯形上是凹的，所以$p^*$是最大值点当且仅当没有可行方向能使它增大（卡鲁什–库恩–塔克条件）。把$I = \sum_{x, y}p(x)p(y\mid x)\log_2\frac{p(y\mid x)}{\sum_{x'}p(x')p(y\mid x')}$对$p(x)$求导，得$\partial I/\partial p(x) = D\big(p(\cdot\mid x)\Vert p(y)\big) - \log_2e$。在$\sum_xp(x) = 1$、$p(x) \ge 0$上求最大值的KKT条件要求所有被使用的输入具有相等的偏导数，且不小于未使用输入的偏导数，这就是相差一个公共常数的[[#eq-kkt]]；以$p^*(x)$为权对这些等式取平均，可知该常数为$C$。
:::

这个定理说明，在达到容量时，每个被使用的输入每次使用所“付出”的信息都相同——否则把概率移向更好的输入就会提高$I$。它还给出了一个算法。

::: algorithm 布拉胡特–有本算法 {#alg-blahut}
从任意$p_0(x) > 0$（比如均匀分布）开始。对$k = 0, 1, 2, \dots$：
1. 计算输出分布$p_k(y) = \sum_xp_k(x)p(y\mid x)$。
2. 对每个输入计算$c_k(x) = 2^{D(p(\cdot\mid x)\Vert p_k(y))}$。
3. 更新$p_{k+1}(x) = p_k(x)c_k(x)/\sum_{x'}p_k(x')c_k(x')$。

界$\log_2\sum_xp_k(x)c_k(x) \le C \le \log_2\max_xc_k(x)$在每一步都成立并收敛到$C$；当两者在所需精度内一致时停止。
:::

::: example 二元非对称信道 {#ex-asymmetric}
一个光接收机以概率$0.1$把$0$误认为$1$，以概率$0.3$把$1$误认为$0$。求容量与最优输入分布，并与等概输入比较。
::: solution
$W = \begin{pmatrix}0.9 & 0.1\\ 0.3 & 0.7\end{pmatrix}$。从$p_0 = (0.5, 0.5)$开始：$p_0(y) = (0.6, 0.4)$，且

$$
D_0 = 0.9\log_2\tfrac{0.9}{0.6} + 0.1\log_2\tfrac{0.1}{0.4} = 0.326,\qquad D_1 = 0.3\log_2\tfrac{0.3}{0.6} + 0.7\log_2\tfrac{0.7}{0.4} = 0.265 .
$$

输入$0$是更好的那个，所以更新提高了它的概率：$p_1(0) = 2^{0.326}/(2^{0.326} + 2^{0.265}) = 0.511$。迭代收敛到$p^* = (0.528, 0.472)$，输出分布为$(0.617, 0.383)$，两个散度都等于$0.2967$比特，正如[[#thm-kkt]]所要求的。所以$C = 0.297$比特每次使用。等概输入给出$I = \tfrac12(0.326 + 0.265) = 0.296$比特——只少$0.3\,\%$。对大多数二元信道，均匀输入非常接近最优，这就是实用的码使用等概比特的原因；可靠性非常不均等的Z信道是极端情形。
:::
:::

## 信道编码定理 {#sec-coding-theorem}

信息容量是由一个最大化来定义的。它的操作意义是香农定理的主题。

::: definition 码与可达速率 {#def-code}
信道的一个$(M, n)$**码**由以下部分组成：消息集合$\{1, \dots, M\}$；把每个消息$w$映射为由$n$个信道输入构成的码字$x^n(w)$的**编码器**；以及把每个接收序列$y^n$映射为消息估计$\hat w$的**译码器**$g$。它的**码率**为$R = \frac{\log_2M}n$比特每次信道使用，最大错误概率为$P_e^{(n)} = \max_wP\big(g(Y^n) \ne w\mid w\text{ 被发送}\big)$。若存在一列$(\lceil2^{nR}\rceil, n)$码，当$n \to \infty$时$P_e^{(n)} \to 0$，则称速率$R$是**可达的**。
:::

::: theorem 信道编码定理 {#thm-coding}
对容量$C$由[[#eq-capacity]]给出的离散无记忆信道：
1. （可达性。）每个速率$R < C$都是可达的。
2. （逆定理。）任何满足$P_e^{(n)} \to 0$的一列$(2^{nR}, n)$码都有$R \le C$。更精确地说，任何这样的码的平均错误概率满足

$$
P_e^{(n)} \ge 1 - \frac CR - \frac1{nR} .
$$ {#eq-converse}
:::

::: proof
**逆定理。** 设消息$W$在$2^{nR}$个值上均匀分布，所以$H(W) = nR$。它经过链$W \to X^n \to Y^n \to \hat W$。于是

$$
nR = H(W) = H(W\mid Y^n) + I(W; Y^n) \le \big(1 + P_e^{(n)}nR\big) + I(X^n; Y^n),
$$

其中第一项用了法诺不等式[[information-theory/entropy-information#thm-fano]]（弱形式，$\log_2\lvert\mathcal W\rvert = nR$），第二项用了数据处理不等式[[information-theory/entropy-information#thm-dpi]]。对无反馈的无记忆信道，

$$
I(X^n; Y^n) = H(Y^n) - \sum_{i=1}^nH(Y_i\mid X_i) \le \sum_{i=1}^n\big[H(Y_i) - H(Y_i\mid X_i)\big] = \sum_{i=1}^nI(X_i; Y_i) \le nC,
$$

因为由[[#eq-memoryless]]有$H(Y^n\mid X^n) = \sum_iH(Y_i\mid X_i)$，且$H(Y^n) \le \sum_iH(Y_i)$。合并起来，$nR \le 1 + P_e^{(n)}nR + nC$；除以$nR$即得[[#eq-converse]]。若$R > C$，则对一切大的$n$，错误概率都有一个大于零的下界。

**可达性（梗概）。** 固定达到$C$的输入分布$p(x)$以及$\epsilon > 0$。
- **随机码本。** 把$2^{nR}$个码字中的每一个，独立地取为从$p(x)$抽取的$n$个独立同分布符号。把码本告知编码器与译码器。
- **联合典型译码。** 若$x^n(\hat w)$是与$y^n$**联合典型**的唯一码字——即$p(x^n)$、$p(y^n)$与$p(x^n, y^n)$的$-\frac1n\log_2$分别与$H(X)$、$H(Y)$与$H(X, Y)$相差在$\epsilon$以内——译码器就判定为$\hat w$。
- **错误事件。** 把渐近均分性[[information-theory/source-coding#thm-aep]]应用于对$(X_i, Y_i)$，发送的码字与输出以趋于$1$的概率联合典型。其他任何码字$X^n(w')$都与$Y^n$独立。一个独立的对是联合典型的概率，等于联合典型对的个数（至多$2^{n(H(X, Y) + \epsilon)}$）乘以每个对在乘积分布下的概率（至多$2^{-n(H(X) - \epsilon)}2^{-n(H(Y) - \epsilon)}$）：总共至多$2^{-n(I(X;Y) - 3\epsilon)}$。对$2^{nR} - 1$个错误码字用联合界，某个错误码字为联合典型的概率至多为$2^{-n(C - R - 3\epsilon)}$，当$R < C - 3\epsilon$时它趋于$0$。
- **从平均到一个好码。** 对消息与随机码本取平均的错误概率趋于零，所以至少有一个码本的平均错误很小；丢弃其较差的一半码字（码率损失$1/n$），就使**最大**错误也很小。

完整的证明（包括联合渐近均分性的精确表述）见Cover与Thomas的第7章。
:::

这个证明是非构造性的：它表明大多数长随机码都是好码，却没有给出对它们译码的实用方法——对随机码进行联合典型译码意味着要把接收序列与$2^{nR}$个码字逐一比较。本课程余下的部分，就是这场长达六十年的探索：寻找结构足以高效译码、随机性又足以逼近容量的码：代数分组码（[[information-theory/linear-block-codes]]、[[information-theory/cyclic-codes]]）、卷积码（[[information-theory/convolutional-codes]]），以及最终与容量相差不到一分贝的Turbo码、LDPC码与极化码（[[information-theory/modern-codes]]）。

::: warning 定理承诺了什么，没有承诺什么
定理承诺的是：对低于容量的速率，**随着分组长度增长**，错误概率可以很小；在固定的短长度下，与容量之间的差距是不可避免的（这一代价大致按$1/\sqrt n$缩小）。它并不承诺**零**错误——那是一个不同的、难得多的量，即零错误容量，对BSC它为零。而且容量是以**比特每次信道使用**为单位的速率：要得到比特每秒，需乘以每秒的使用次数。在没有核对单位之前，不要把BSC的“$0.5$”与AWGN信道的“$0.5$”相比较。
:::

### 重复不是答案

对抗错误的显而易见的方法是重复。在BSC上把每个比特发送$n$次（$n$为奇数）并按多数表决译码，只有当超过一半的副本被翻转时才会失败：

$$
P_e = \sum_{k=(n+1)/2}^n\binom nkp^k(1 - p)^{n-k} .
$$ {#eq-repetition}

对$p = 0.1$，当$n = 3$时它为$0.028$，$n = 5$时为$0.0086$，$n = 11$时为$0.0003$：错误概率按指数下降——但码率$1/n$也随之下降。要使$P_e \to 0$，重复会把码率驱向零。香农定理说，对$p = 0.1$，在直到$0.531$的任何码率下我们都能使$P_e \to 0$。

::: widget plot
f: sum(binom(2*m + 1, k)*x^k*(1 - x)^(2*m + 1 - k), k, m + 1, 2*m + 1); x
x: 0, 0.5
y: 0, 0.5
sliders: m=1:1:15:1
labels: P_e\ \text{（重复码）}; P_e\ \text{（未编码）}
caption: 在交叉概率为$p$（横轴）的BSC上，对长度为$n = 2m + 1$的重复码进行多数译码后的误比特概率，与每个比特只发送一次的情形相比较。增大$m$：对每个$p < \tfrac12$，编码后的错误率都趋向零，但码率$1/(2m + 1)$也随之下降。在$p = 0.1$处，码率为$\tfrac1{11}$的码（$m = 5$）达到$P_e = 3\times10^{-4}$，而编码定理承诺在码率$0.53$下错误率可以要多小有多小。
:::

::: quiz
一个BSC的交叉概率为$0.11$。哪一种说法是正确的？
- [ ] 若分组长度足够大，码率为$0.6$的码可以达到$P_e = 10^{-6}$
- [x] 存在码率为$0.45$且$P_e \to 0$的码，但对于大的分组长度，不存在码率为$0.55$且$P_e < 0.05$的码
- [ ] 每个码率为$0.45$的码当$n \to \infty$时都有$P_e \to 0$
- [ ] 容量为$0.89$比特每次使用，即正确接收的概率
::: solution
$C = 1 - H_b(0.11) = 0.500$。码率$0.45 < C$是可达的，但只能由好码达到——一个坏码（例如对一个码率为$0.45$的码的比特再作重复）未必可行。对$R = 0.55$，[[#eq-converse]]给出$P_e \ge 1 - 0.5/0.55 - 1/(0.55n) \to 0.091$：错误概率不能降到约$9\,\%$以下。事实上，“强逆定理”表明它趋于$1$。
:::
:::

### 信源–信道分离

香农的两个定理相互契合。一个每次信道使用相当于$H$比特熵率的信源，可以被压缩到约$H$比特（[[information-theory/source-coding]]），而若$H < C$，这些比特就能被可靠地发送。反之，若$H > C$，由类似于上面的逆定理论证，没有任何方案——无论它如何巧妙地把压缩与保护结合起来——能以趋于零的错误概率传送该信源。这个**信源–信道分离定理**为数字系统的分层设计提供了依据：压缩器不必了解信道，信道码也不必了解信源。（在短分组长度下、对某些多用户网络以及在时延受到严格约束时，分离可能不成立，这使联合信源–信道编码一直是活跃的研究课题。）

## 高斯信道 {#sec-gaussian}

大多数物理信道传送的是电压，而不是符号。基本模型是离散时间的**加性高斯白噪声**信道，它像在[[communication-systems/optimal-detection]]中那样，通过采样由带限连续信道得到。

::: definition 离散时间高斯信道 {#def-gaussian}
**高斯信道**在时刻$i$的输出为$Y_i = X_i + Z_i$，其中噪声样本$Z_i \sim \mathcal N(0, N)$独立同分布且与输入独立，输入满足**功率约束**

$$
\frac1n\sum_{i=1}^nx_i^2(w) \le P \quad\text{对每个码字 } w .
$$ {#eq-power}
:::

没有功率约束，容量将是无穷大：码字可以相距任意远。有了功率约束，信息容量就是$C = \max I(X; Y)$，最大值在满足$\E[X^2] \le P$的输入密度上取。

::: theorem 高斯信道的容量 {#thm-awgn}
$$
C = \tfrac12\log_2\left(1 + \frac PN\right)\quad\text{比特每次信道使用},
$$ {#eq-awgn-capacity}

由高斯输入$X \sim \mathcal N(0, P)$达到。编码定理及其逆定理对这个$C$成立。
:::

::: proof
$I(X; Y) = h(Y) - h(Y\mid X) = h(Y) - h(X + Z\mid X) = h(Y) - h(Z)$，因为给定$X$时$Y$中唯一的不确定性是噪声，而噪声与$X$独立。由[[information-theory/entropy-information#thm-gauss-maxent]]，噪声熵为$h(Z) = \tfrac12\log_2(2\pi eN)$。输出的方差为$\E[Y^2] = \E[X^2] + N \le P + N$（由独立性，交叉项为零），所以由同一定理，$h(Y) \le \tfrac12\log_2\big(2\pi e(P + N)\big)$。因此

$$
I(X; Y) \le \tfrac12\log_2\big(2\pi e(P + N)\big) - \tfrac12\log_2(2\pi eN) = \tfrac12\log_2\left(1 + \frac PN\right),
$$

当$Y$为高斯分布时等号成立，而这在$X \sim \mathcal N(0, P)$时发生（独立高斯变量之和是高斯的）。编码定理由同样的、使用高斯码字的随机编码论证推出，逆定理也同前，其中由对数的凹性有$\sum_iI(X_i; Y_i) \le \sum_i\tfrac12\log_2(1 + P_i/N) \le \tfrac n2\log_2(1 + P/N)$。
:::

几何图景是**球填充**。接收序列$y^n$以很大的概率位于半径为$\sqrt{n(P + N)}$的球面附近；噪声把每个码字移到它周围半径为$\sqrt{nN}$的小球的球面附近的一个点。大球中至多能放下

$$
\frac{\big(n(P + N)\big)^{n/2}}{(nN)^{n/2}} = \left(1 + \frac PN\right)^{n/2}
$$

个互不重叠的噪声球，所以$n$次使用至多能发送$\tfrac n2\log_2(1 + P/N)$比特；随机编码表明这么多比特是能够发送的。

### 带限信道

由采样定理，带宽为$B$赫兹、双边功率谱密度为$N_0/2$的高斯白噪声的连续时间信道，可以用每秒$2B$个独立实样本来描述。若接收信号功率为$S$瓦，则每个样本的信号能量与噪声$N_0/2$之比为$S/(2B)$对$N_0/2$，所以每样本的信噪比为$S/(N_0B)$——即信号功率与带内噪声功率之比。把[[#eq-awgn-capacity]]乘以每秒$2B$个样本，就得到**香农–哈特利**公式。

::: theorem 带限AWGN信道的容量 {#thm-shannon-hartley}
$$
C = B\log_2\left(1 + \frac{S}{N_0B}\right)\quad\mathrm{bit/s} .
$$ {#eq-shannon-hartley}

在**频谱效率**为$\eta = R/B$（bit/s/Hz）、每比特能量为$E_b = S/R$时，以速率$R \le C$可靠传输要求

$$
\frac{E_b}{N_0} \ge \frac{2^\eta - 1}{\eta}, \qquad\text{在宽带极限 } \eta \to 0 \text{ 下},\quad \frac{E_b}{N_0} \ge \ln2 = 0.693 = -1.59\,\mathrm{dB} .
$$ {#eq-shannon-limit}
:::

::: proof
[[#eq-shannon-hartley]]已在上面导出。把$R = \eta B$与$S = E_bR = E_b\eta B$代入$R \le C$：$\eta \le \log_2(1 + \eta E_b/N_0)$，即$E_b/N_0 \ge (2^\eta - 1)/\eta$。右边随$\eta$增大，而当$\eta \to 0$时，$2^\eta - 1 = e^{\eta\ln2} - 1 \approx \eta\ln2$，所以该界趋于$\ln2$。
:::

由此出现两种工作区。在**带宽受限**区（$S/N_0B \gg 1$），$C \approx B\log_2(S/N_0B)$：功率加倍只增加$B$ bit/s，每赫兹每秒多一个比特要多付出$3\,\mathrm{dB}$的信噪比。在**功率受限**区（$S/N_0B \ll 1$），$C \approx \frac{S}{N_0}\log_2e$：容量正比于功率而几乎与带宽无关，当$B \to \infty$时趋于$C_\infty = S/(N_0\ln2)$。深空链路处于第二种工作区，电缆调制解调器以及靠近接入点的Wi-Fi处于第一种。

::: widget plot
f: 10*log10((2^x - 1)/x); 10*log10(log(2))
x: 0.05, 8
y: -3, 20
points: 1,9.6; 2,9.6; 4,13.4; 6,17.8
labels: \text{香农界}; -1.59\ \text{dB}
caption: 由[[#eq-shannon-limit]]得到的、在频谱效率$\eta$ bit/s/Hz（横轴）下可靠传输所需的最小$E_b/N_0$（纵轴，dB）；任何系统都不能在蓝色曲线以下工作。各点是误比特率为$10^{-5}$时（采用理想奈奎斯特脉冲）未编码的BPSK、QPSK、16-QAM与64-QAM，取自[[communication-systems/optimal-detection]]。每个点到曲线的水平距离——对QPSK约为$8\,\mathrm{dB}$——就是纠错码所能赢回的部分。把鼠标悬停在$\eta \to 0$附近的曲线上：它在$-1.59\,\mathrm{dB}$处趋于平坦。
:::

::: example 未编码的QPSK离容量有多远？ {#ex-qpsk-gap}
未编码的QPSK在$E_b/N_0 = 9.6\,\mathrm{dB}$时达到$10^{-5}$的误比特率，并在采用理想奈奎斯特脉冲时传送$\eta = 2\,\mathrm{bit/s/Hz}$。能够可靠地发送$2\,\mathrm{bit/s/Hz}$的最小$E_b/N_0$是多少？如果改为与QPSK一起使用码率为$\tfrac12$的码（$\eta = 1$），极限是多少？
::: solution
由[[#eq-shannon-limit]]，在$\eta = 2$处：$E_b/N_0 \ge (2^2 - 1)/2 = 1.5 = 1.76\,\mathrm{dB}$。未编码的QPSK与极限相差$9.6 - 1.8 = 7.8\,\mathrm{dB}$——它每比特所用的能量是必需值的六倍。使用码率为$\tfrac12$的码时，频谱效率为$1\,\mathrm{bit/s/Hz}$，极限为$(2 - 1)/1 = 1 = 0\,\mathrm{dB}$。（像BPSK与QPSK那样把输入限制为每维两个电平$\pm A$，会使码率$\tfrac12$的极限略有提高，变为$0.19\,\mathrm{dB}$，因为不再允许高斯输入。）最好的码率为$\tfrac12$的LDPC码与Turbo码在距此零点几分贝之内达到$10^{-5}$，赢回约$9\,\mathrm{dB}$——相当于发射功率的八倍或距离的近三倍。
:::
:::

::: example 确定链路的规模 {#ex-link-design}
一条点对点微波链路必须在$2\,\mathrm{MHz}$的信道中传送$10\,\mathrm{Mbit/s}$。(a) 最小信噪比是多少？(b) 接收机的噪声谱密度为$N_0 = 4\times10^{-21}\,\mathrm{W/Hz}$（噪声温度约为$290\,\mathrm K$）。需要多大的接收功率？一个与容量相差$3\,\mathrm{dB}$工作的实现，还需要在此之上增加多少余量？
::: solution
(a) $\eta = 10/2 = 5\,\mathrm{bit/s/Hz}$，所以$\log_2(1 + \mathrm{SNR}) \ge 5$，$\mathrm{SNR} \ge 2^5 - 1 = 31$，即$14.9\,\mathrm{dB}$。

(b) 带内噪声功率为$N_0B = 4\times10^{-21}\times2\times10^6 = 8\times10^{-15}\,\mathrm W$（$-111\,\mathrm{dBm}$）。最小接收功率为$31\times8\times10^{-15} = 2.5\times10^{-13}\,\mathrm W$，即$-96\,\mathrm{dBm}$。与容量相差$3\,\mathrm{dB}$的实际调制解调器需要$-93\,\mathrm{dBm}$，典型的设计还要加上衰落余量（例如微波中继段取$20\,\mathrm{dB}$），目标约为$-73\,\mathrm{dBm}$。用$E_b/N_0$表示：$E_b/N_0 = \mathrm{SNR}/\eta = 31/5 = 6.2 = 7.9\,\mathrm{dB}$，与[[#eq-shannon-limit]]在$\eta = 5$处的值相符。
:::
:::

## 并行信道与注水 {#sec-waterfill}

OFDM调制解调器把一个频率选择性信道分成数百个窄子信道，每个子信道都是具有各自噪声电平（按信道增益归一化之后）的高斯信道。DSL线路在高频处衰减很大；无线信道在某些频率上有衰落而在另一些频率上没有。在总功率固定的情况下，应该如何分配功率？

::: theorem 注水 {#thm-waterfill}
对$K$个独立的高斯信道$Y_k = X_k + Z_k$，$Z_k \sim \mathcal N(0, N_k)$，在总功率约束$\sum_kP_k \le P$下，容量为

$$
C = \sum_{k=1}^K\tfrac12\log_2\left(1 + \frac{P_k}{N_k}\right), \qquad P_k = (\nu - N_k)^+ ,
$$ {#eq-waterfill}

其中$(u)^+ = \max(u, 0)$，**水位**$\nu$的选取使$\sum_k(\nu - N_k)^+ = P$。
:::

::: proof
在独立输入下，对每个信道应用[[#thm-awgn]]，$I(X_1, \dots, X_K; Y_1, \dots, Y_K) \le \sum_kI(X_k; Y_k) \le \sum_k\tfrac12\log_2(1 + P_k/N_k)$，对功率为$P_k$的独立高斯输入等号成立。剩下的是在$\sum_kP_k = P$、$P_k \ge 0$的约束下最大化凹函数$\sum_k\tfrac12\log_2(1 + P_k/N_k)$。拉格朗日条件为

$$
\frac{\partial}{\partial P_k}\left[\sum_j\tfrac12\ln(N_j + P_j) - \lambda\sum_jP_j\right] = \frac1{2(N_k + P_k)} - \lambda \le 0,
$$

在$P_k > 0$处取等号。所以对每个被使用的信道，$N_k + P_k = 1/(2\lambda) = \nu$，是同一个常数，而当$N_k \ge \nu$时该信道不被使用。由于目标函数是凹的，这些条件刻画了最大值。
:::

把噪声电平$N_k$想象成一个容器凹凸不平的底面，往里倒入体积为$P$的水：水面在高度$\nu$处是平的，信道$k$上方的水深就是它的功率，而底面高出水面的信道什么也得不到。好的信道得到更多的功率——这与均衡器相反，均衡器会提升弱的信道。

::: example 给三个子载波分配功率 {#ex-waterfill}
三个子信道的噪声方差为$N = 1, 2, 4$（按信道增益归一化后以$\mathrm{mW}$为单位），总功率为$P = 5\,\mathrm{mW}$。求注水分配与容量，并与等功率分配比较。
::: solution
先试三个都使用：$3\nu - (1 + 2 + 4) = 5$给出$\nu = 4$，这会使$P_3 = 4 - 4 = 0$。所以信道$3$（恰好）被关闭。用信道$1$和$2$：$2\nu - 3 = 5$，$\nu = 4$；$P_1 = 3\,\mathrm{mW}$，$P_2 = 2\,\mathrm{mW}$，$P_3 = 0$。容量为

$$
C = \tfrac12\log_2\tfrac41 + \tfrac12\log_2\tfrac42 = 1 + 0.5 = 1.50\,\text{比特每次使用三个信道}.
$$

各分配等功率$\tfrac53\,\mathrm{mW}$时：$\tfrac12\big[\log_2(1 + 1.667) + \log_2(1 + 0.833) + \log_2(1 + 0.417)\big] = 0.708 + 0.437 + 0.251 = 1.40$比特。这里注水带来$7\,\%$的增益；当信噪比低且噪声电平差别很大时增益很大，而在高信噪比下增益很小，那时等功率几乎是最优的。实际的OFDM系统用**比特加载**来近似注水：每个子载波得到其信噪比所能支持的最大QAM星座。
:::
:::

::: application 实际系统中的容量
旅行者2号从海王星以外发回的下行链路是功率受限的：从数十亿公里之外发射的约二十瓦功率，到达时远低于任何实用接收带宽内的噪声功率，速率由$S/N_0$而不是由带宽决定——这正是编码增益最有价值的工作区，这也是深空任务率先采用里德–所罗门码与卷积码的级联码、后来又采用Turbo码与LDPC码的原因。DSL调制解调器在训练期间测量数千个单音中每一个的信噪比并对它们进行比特加载，这是注水的一种离散形式。Wi-Fi与LTE根据测得的信噪比从表中选择调制方式与码率（**自适应调制编码**），使吞吐量沿着比香农曲线低几分贝的阶梯变化。多天线（MIMO）链路按奇异值把信道矩阵分解为并行的高斯信道，并在它们之间注水。
:::

## 后续内容 {#sec-leads}

容量是一个承诺；码兑现这个承诺。[[information-theory/linear-block-codes]]引入代数结构——把码看作子空间，用伴随式译码——它使编码与译码变得易于处理，并且用最小距离而不是互信息来衡量码。[[information-theory/cyclic-codes]]加入多项式结构（CRC、BCH、里德–所罗门码），[[information-theory/convolutional-codes]]介绍用维特比算法译码的网格码，[[information-theory/modern-codes]]则说明Turbo码、LDPC码与极化码如何弥合香农界图中所示的差距。该图中误码率各点背后的检测理论见[[communication-systems/optimal-detection]]，而容量本身成为随机量的衰落信道在[[communication-systems/wireless-communication]]中讨论。

::: history
哈里·奈奎斯特（Harry Nyquist）在1924年和1928年证明，带宽为$B$的信道每秒支持$2B$个独立脉冲；拉尔夫·哈特利（Ralph Hartley）在1928年用可区分电平数的对数来度量信息。1948年，克劳德·香农（Claude Shannon）把容量定义为最大化的互信息，用随机编码论证证明了信道编码定理，并对带限高斯信道导出了$C = W\log_2(1 + P/N)$；他1949年的论文《噪声中的通信》（“Communication in the Presence of Noise”）给出了几何的球填充证明。离散无记忆信道的强逆定理由雅各布·沃尔福威茨（Jacob Wolfowitz）于1957年证明。理查德·布拉胡特（Richard Blahut）与有本卓（Suguru Arimoto）于1972年各自独立发表了计算容量的算法。注水解出现在香农1949年关于有色噪声的论文中，并在随后的几十年里被发展用于并行信道；在20世纪90年代，它随着多载波调制解调器成为一种设计工具。
:::

::: summary
- 离散无记忆信道是一个转移矩阵$p(y\mid x)$；它的容量是$C = \max_{p(x)}I(X; Y)$比特每次使用。BSC：$1 - H_b(p)$；BEC：$1 - \alpha$；对称信道：$\log_2\lvert\mathcal Y\rvert - H(\text{行})$，由均匀输入达到。
- 在达到容量时，每个被使用的输入都具有相同的散度$D(p(\cdot\mid x)\Vert p^*(y)) = C$；布拉胡特–有本算法数值地求出最优解。
- 信道编码定理：每个速率$R < C$都可以以趋于零的错误概率达到（随机编码加联合典型译码）；对$R > C$，错误概率至少为$1 - C/R - 1/(nR)$（法诺）。
- 重复码只能靠把码率驱向零来减少错误；好的码保持码率不变，而让分组长度增长。
- 高斯信道：每样本$C = \tfrac12\log_2(1 + P/N)$，由高斯输入达到；带限情形：$C = B\log_2(1 + S/(N_0B))$。
- 香农极限为$E_b/N_0 \ge (2^\eta - 1)/\eta$，当$\eta \to 0$时趋于$-1.59\,\mathrm{dB}$；在$10^{-5}$下，未编码的QPSK与它相差约$8\,\mathrm{dB}$。
- 并行高斯信道被注水到一个共同的水位，$P_k = (\nu - N_k)^+$：这是OFDM与DSL中比特加载的基础。
:::

## 习题

::: exercise BSC的容量 {level=1 check="1+0.05*log2(0.05)+0.95*log2(0.95)"}
求交叉概率为$0.05$的BSC的容量（比特每次使用）。
::: solution
$C = 1 - H_b(0.05) = 1 - (0.216 + 0.070) = 0.714$比特每次使用。
:::
:::

::: exercise 电话线信道的容量 {level=1 check="3000*log2(1+1000)"}
一个话音频带信道的带宽为$3\,\mathrm{kHz}$，信噪比为$30\,\mathrm{dB}$。求其香农容量（bit/s）。
::: solution
$\mathrm{SNR} = 10^3$，所以$C = 3000\log_2(1001) = 3000\times9.97 = 29.9\,\mathrm{kbit/s}$。20世纪90年代的V.34调制解调器在这类线路上达到$28.8$–$33.6\,\mathrm{kbit/s}$，接近这一极限（它们使用的频带比$3\,\mathrm{kHz}$略宽）。
:::
:::

::: exercise 所需的信噪比 {level=1 check="2^5-1"}
要通过$2\,\mathrm{MHz}$的AWGN信道发送$10\,\mathrm{Mbit/s}$，需要多大的信噪比（功率比，不用dB）？用dB表示是多少？
::: solution
$2\times10^6\log_2(1 + \mathrm{SNR}) \ge 10^7$给出$\mathrm{SNR} \ge 2^5 - 1 = 31$，即$14.9\,\mathrm{dB}$，与[[#ex-link-design]]相同。
:::
:::

::: exercise 相等的容量 {level=2 check="-(0.1*log2(0.1)+0.9*log2(0.9))"}
多大的删除概率$\alpha$能使二元删除信道与交叉概率为$0.1$的BSC具有相同的容量？解释为什么删除信道能容忍多得多的“坏”符号。
::: solution
$1 - \alpha = 1 - H_b(0.1)$，所以$\alpha = H_b(0.1) = 0.469$。BEC可以丢失近$47\,\%$的比特，而传送的信息仍与损坏$10\,\%$比特的BSC一样多：在BEC上接收端知道损失在哪里，而在BSC上它还必须花费冗余去找出错误。这就是标记不可靠符号的软判决接收机优于硬判决接收机的原因。
:::
:::

::: exercise 无限带宽 {level=2 check="1e6/log(2)"}
一条链路的接收功率与噪声谱密度之比为$S/N_0 = 10^6\,\mathrm{Hz}$（$60\,\mathrm{dB\,Hz}$）。求当$B \to \infty$时的容量（bit/s）。当$B = 1\,\mathrm{MHz}$时容量是多少？
::: solution
$C_\infty = \frac{S}{N_0}\log_2e = 10^6/\ln2 = 1.443\,\mathrm{Mbit/s}$。当$B = 1\,\mathrm{MHz}$时，$S/(N_0B) = 1$，$C = 10^6\log_22 = 1.0\,\mathrm{Mbit/s}$：已经达到宽带极限的$69\,\%$，因为在功率受限区，增加带宽的帮助来得很慢。
:::
:::

::: exercise 重复码 {level=2 check="10*0.1^3*0.9^2+5*0.1^4*0.9+0.1^5"}
每个比特在$p = 0.1$的BSC上发送五次，并按多数译码。求译码后的误比特概率与码率。把码率与容量相比较。
::: solution
出错至少需要三次翻转：$P_e = \binom53p^3(1 - p)^2 + \binom54p^4(1 - p) + p^5 = 0.0081 + 0.00045 + 0.00001 = 0.00856$。码率为$0.2$，不到容量$0.531$的$40\,\%$，而错误概率仍接近$10^{-2}$。
:::
:::

::: exercise 两个信道的注水 {level=2 check="0.5*log2(4)+0.5*log2(4/3)"}
两个并行高斯信道的噪声方差为$1$和$3$。对总功率(a) $P = 1$与(b) $P = 4$，求注水分配与容量（比特每次使用这一对信道）。以(b)作为数值答案。
::: solution
(a) 只用信道$1$：$\nu - 1 = 1$，$\nu = 2 < 3$，所以信道$2$确实被关闭。$C = \tfrac12\log_2(1 + 1) = 0.5$比特。(b) 两者都用：$2\nu - 4 = 4$，$\nu = 4 > 3$，所以两者都开启，$P_1 = 3$，$P_2 = 1$。$C = \tfrac12\log_2\tfrac41 + \tfrac12\log_2\tfrac43 = 1 + 0.2075 = 1.21$比特。
:::
:::

::: exercise 每赫兹半比特时的香农极限 {level=3 check="10*log10(2*(sqrt(2)-1))"}
::: hint
从$R \le B\log_2(1 + E_bR/(N_0B))$出发，并令$\eta = R/B$。
:::
推导[[#eq-shannon-limit]]，并求$\eta = 0.5\,\mathrm{bit/s/Hz}$时的最小$E_b/N_0$（dB）。把频谱效率从$1$减半到$0.5$，所需的$E_b/N_0$降低多少分贝？如果一再减半会怎样？
::: solution
与[[#thm-shannon-hartley]]的证明一样，$\eta \le \log_2(1 + \eta E_b/N_0)$给出$E_b/N_0 \ge (2^\eta - 1)/\eta$。在$\eta = 0.5$处：$(\sqrt2 - 1)/0.5 = 0.828 = -0.82\,\mathrm{dB}$。在$\eta = 1$处极限为$0\,\mathrm{dB}$，所以把$\eta$减半节省$0.82\,\mathrm{dB}$。进一步减半给出$\eta = 0.25$：$4(2^{0.25} - 1) = 0.757 = -1.21\,\mathrm{dB}$；$\eta = 0.125$：$-1.40\,\mathrm{dB}$；依此类推，趋于$-1.59\,\mathrm{dB}$。频谱效率每减半一次，换来的好处就更少，这就是深空系统把码率定在约$\tfrac16$到$\tfrac12$、而不是无限扩展带宽的原因。
:::
:::

::: exercise 设计一条深空链路 {level=3}
::: hint
数值地对$B$求解$B\log_2(1 + (S/N_0)/B) = R$。
:::
一个探测器的信号到达时$S/N_0 = 10^5\,\mathrm{Hz}$（$50\,\mathrm{dB\,Hz}$）。(a) 最高可能的数据速率是多少？(b) 发送$120\,\mathrm{kbit/s}$所需的最小带宽是多少？(c) 若实用的码在码率$\tfrac12$、BPSK（$\eta \approx 0.5$）下在距极限$1\,\mathrm{dB}$处工作，能支持多大的数据速率？
::: solution
(a) $C_\infty = 10^5/\ln2 = 144\,\mathrm{kbit/s}$。(b) 数值求解$B\log_2(1 + 10^5/B) = 1.2\times10^5$得$B = 233\,\mathrm{kHz}$（$\eta = 0.52$）。(c) 在$\eta = 0.5$处极限为$E_b/N_0 = -0.82\,\mathrm{dB}$，所以该码需要$+0.18\,\mathrm{dB} = 1.04$。于是$R = (S/N_0)/(E_b/N_0) = 10^5/1.04 = 96\,\mathrm{kbit/s}$，为绝对极限的三分之二，所需带宽约为$2R = 190\,\mathrm{kHz}$。每一分贝的编码增益相当于数据速率提高$26\,\%$，这就是航天任务不惜重金追求更好的码的原因。
:::
:::

::: exercise 互信息的凹性 {level=3}
::: hint
写$I(X; Y) = H(Y) - \sum_xp(x)H(Y\mid X = x)$，并注意对固定的信道，每一项如何依赖于$p(x)$。
:::
证明对固定的信道$p(y\mid x)$，$I(X; Y)$是输入分布$p(x)$的凹函数。为什么这使布拉胡特–有本算法以及[[#thm-kkt]]的KKT条件是可靠的？
::: solution
输出分布$p(y) = \sum_xp(x)p(y\mid x)$是$p(x)$的线性函数，而$H(Y)$是$p(y)$的凹函数（因为$-u\log u$是凹的），所以$H(Y)$关于$p(x)$是凹的。第二项$\sum_xp(x)H(Y\mid X = x)$关于$p(x)$是线性的，因为$H(Y\mid X = x)$只依赖于信道。凹函数减去线性函数仍是凹函数。凸集上的凹函数除了全局最大值之外没有其他局部极大值，所以任何满足一阶（KKT）条件的点都是全局最大值点，而像布拉胡特–有本这样的上升算法不会陷入虚假的最优点。
:::
:::
