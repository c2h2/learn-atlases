偏远海岛上的一个气象站每天发出一份报告：“雨”或“晴”。如果五天中有一天下雨，一份报告究竟携带多少比特？相机传感器产生$12$比特的样本，而无损压缩器却能把文件缩小到原来的三分之一：其余的比特到哪里去了？一条有噪声的遥测链路送达的比特中每十个就有一个出错：发送的内容有多少得以保留？这些问题都要求一种**信息的度量**，它只依赖于概率，而不依赖于消息的含义，也不依赖于消息碰巧采用的书写方式。

克劳德·香农（Claude Shannon）在1948年给出了这种度量。随机变量的**熵**是描述其取值平均所需的比特数，两个随机变量之间的**互信息**是观察其中一个所揭示的关于另一个的比特数。本课定义这两者，推导它们的性质——链式法则、几乎支撑本课程每一个证明的不等式$D(p\Vert q) \ge 0$、数据处理不等式与法诺不等式——并对本课程其余部分反复出现的二元信道与二元信源计算它们。我们使用[[random-signals/probability-for-engineers]]中的离散概率：取值于有限字母表的随机变量、联合分布与条件分布、数学期望与贝叶斯公式。

## 一个结果的信息量 {#sec-self-info}

设一个信源从$M$个等可能的消息中选出一个。说出是哪个消息需要$\log_2 M$个二进制数字，因为$k$个比特可以标记$2^k$个消息。拉尔夫·哈特利（Ralph Hartley）在1928年恰好提出了这一度量。但大多数信源并不是均匀的：在英文文本中，字母E的出现频率约为Z的一百倍，而在一个干燥的岛上，一份“晴”的报告几乎没有告诉你什么。一个结果的概率**越小**，它携带的信息就应当**越多**。

::: definition 自信息 {#def-self-info}
以概率$p(x) > 0$出现的结果$x$的**自信息**（或**惊奇度**）为

$$
I(x) = \log_2\frac{1}{p(x)} = -\log_2 p(x)\quad\text{比特}.
$$ {#eq-self-info}

若用自然对数，单位为**奈特**（nat）；$1\,\mathrm{nat} = \log_2 e = 1.443\,\mathrm{bits}$。
:::

一次公平的掷硬币给出$I = 1$比特，公平骰子的某一特定点数给出$\log_2 6 = 2.585$比特，必然事件（$p = 1$）给出零比特。对数并不是一个随意的选择。

::: theorem 对数度量的唯一性 {#thm-log-unique}
设$I(p)$定义在$0 < p \le 1$上，连续、递减，并且对独立事件可加：$I(pq) = I(p) + I(q)$。则对某个常数$k > 0$，有$I(p) = -k\log p$。
:::

::: proof
对$u \ge 0$令$g(u) = I(e^{-u})$。可加性变为$g(u + v) = g(u) + g(v)$，即柯西（Cauchy）函数方程。由归纳法，对整数$n$有$g(nu) = ng(u)$，所以对每个有理数$m/n \ge 0$有$g(m/n) = (m/n)g(1)$，再由连续性推广为对一切实数$u \ge 0$有$g(u) = ug(1)$。因此$I(p) = g(-\ln p) = -g(1)\ln p$，而$I$递减要求$k = g(1) > 0$。选取$k$使$I(\tfrac12) = 1$，就把单位定为比特。
:::

可加性是很自然的要求：得知两个独立试验的结果，所获得的信息应当等于每个试验各自告诉你的信息之和。仅这一条要求就迫使度量取对数形式。

## 熵 {#sec-entropy}

一个结果的信息量本身是随机的。对长序列编码而言，起作用的是它的平均值。

::: definition 熵 {#def-entropy}
取值于字母表$\mathcal X$、概率质量函数为$p(x)$的离散随机变量$X$的**熵**为

$$
H(X) = \E\left[\log_2\frac{1}{p(X)}\right] = -\sum_{x\in\mathcal X}p(x)\log_2 p(x)\quad\text{比特},
$$ {#eq-entropy}

并约定$0\log 0 = 0$（理由是当$p \to 0$时$p\log p \to 0$）。对$P(X = 1) = p$的二元变量，熵就是**二元熵函数**

$$
H_b(p) = -p\log_2 p - (1 - p)\log_2(1 - p) .
$$ {#eq-binary-entropy}
:::

熵只依赖于概率，而不依赖于取值：对结果重新标记不改变熵，$H(X)$也与$X$的方差不是一回事。它度量的是观察**之前的不确定性**，这等于观察所**获得的信息**。

::: widget plot
f: -x*log2(x) - (1 - x)*log2(1 - x); -log2(x)
x: 0.0005, 0.9995
y: 0, 3
labels: H_b(p); -\log_2 p
tangent: 0.11
caption: 二元熵函数$H_b(p)$（蓝色）与结果$1$的自信息（橙色）。拖动切点：$H_b$是凹函数，关于$p = \tfrac12$对称并在该处取得最大值$1$比特，在$p = 0$和$p = 1$处斜率为无穷大。注意它在两端附近有多陡——$H_b(0.11) \approx 0.5$，所以一个只有$11\,\%$的时间发出$1$的信源，每个符号仍携带半个比特。
:::

::: example 二十个问题 {#ex-questions}
符号$X$以概率$\tfrac12, \tfrac14, \tfrac18, \tfrac18$取值$a, b, c, d$。求$H(X)$。再找出一种用是/否问题确定$X$的策略，并计算平均提问次数。
::: solution
由[[#eq-entropy]]，

$$
H(X) = \tfrac12\log_22 + \tfrac14\log_24 + \tfrac18\log_28 + \tfrac18\log_28 = \tfrac12 + \tfrac12 + \tfrac38 + \tfrac38 = 1.75\,\text{比特}.
$$

先问“是$a$吗？”（回答“是”的概率为$\tfrac12$：一个问题）。若不是，再问“是$b$吗？”（“是”：两个问题）。若仍不是，问“是$c$吗？”——无论回答如何，三个问题都能确定结果。平均次数为$\tfrac12\cdot1 + \tfrac14\cdot2 + \tfrac14\cdot3 = 1.75$个问题，恰好等于$H(X)$。每个问题都被选择成回答“是”的概率为$\tfrac12$，所以每个回答都携带了整整一个比特。把回答写成比特（是$= 0$），就得到编码$a \to 0$，$b \to 10$，$c \to 110$，$d \to 111$——这正是[[information-theory/source-coding]]中所构造的那种前缀码。当概率不是$\tfrac12$的幂时，没有哪种提问策略的平均次数恰好等于$H(X)$，但熵仍然是下界。
:::
:::

这个例子说明了[[information-theory/source-coding]]将要证明的操作意义：$H(X)$是无损描述该信源时每个符号所需的最小平均比特数。下一个结果给出它的界。

::: theorem 熵的界 {#thm-entropy-bounds}
对字母表大小为$\lvert\mathcal X\rvert$的随机变量，

$$
0 \le H(X) \le \log_2\lvert\mathcal X\rvert .
$$ {#eq-entropy-bounds}

$H(X) = 0$当且仅当$X$是确定性的（某一结果的概率为$1$），$H(X) = \log_2\lvert\mathcal X\rvert$当且仅当$X$是均匀分布的。
:::

下界是显然的：每一项$-p\log p$都非负，且仅在$p = 0$或$p = 1$时为零。上界由下面的吉布斯不等式推出（[[#cor-max-entropy]]）。一枚骰子无论如何灌铅，每掷一次至多有$\log_2 6 = 2.585$比特；字母表的$26$个字母至多有$\log_2 26 = 4.70$比特。英语的单字母频率给出约$4.1$比特，而香农在1951年用人类预测者所做的实验表明，若考虑上下文，英语每个字母只携带约一个比特——这正是文本压缩器所利用的冗余。

::: quiz
哪个信源的熵更大：在$\{1, 2, 3, 4\}$上均匀分布的$X$，还是以概率$\tfrac12$等于$0$、否则在$\{1, \dots, 8\}$上均匀分布的$Y$？
- [ ] $X$，因为它是均匀的
- [x] $Y$：$H(Y) = 2.5$比特，$H(X) = 2$比特
- [ ] 两者相等
- [ ] $Y$，因为它的均值更大
::: solution
$H(X) = \log_24 = 2$。对于$Y$：$H(Y) = \tfrac12\log_22 + 8\cdot\tfrac1{16}\log_216 = \tfrac12 + 2 = 2.5$比特。均匀分布只在字母表大小**固定**时使熵最大；$Y$有九个结果。等价地，描述$Y$时先说明它是否为$0$（一个比特），有一半的时间再说明它是八个值中的哪一个（三个比特）：$1 + \tfrac12\cdot3 = 2.5$。变量的均值与它的熵毫无关系。
:::
:::

## 联合熵与条件熵 {#sec-joint}

通信至少涉及两个随机变量：发送的内容与接收的内容。它们的联合熵就是这一对变量的熵。

::: definition 联合熵与条件熵 {#def-joint-entropy}
对联合概率质量函数为$p(x, y)$的随机变量$X, Y$，**联合熵**为

$$
H(X, Y) = -\sum_{x, y}p(x, y)\log_2 p(x, y) ,
$$

给定$X$时$Y$的**条件熵**是条件分布$p(y\mid x)$的熵对$x$的平均：

$$
H(Y\mid X) = \sum_x p(x)\,H(Y\mid X = x) = -\sum_{x, y}p(x, y)\log_2 p(y\mid x) .
$$ {#eq-cond-entropy}
:::

::: theorem 熵的链式法则 {#thm-chain}
$$
H(X, Y) = H(X) + H(Y\mid X) = H(Y) + H(X\mid Y) .
$$ {#eq-chain}

更一般地，$H(X_1, X_2, \dots, X_n) = \sum_{i=1}^n H(X_i\mid X_1, \dots, X_{i-1})$。
:::

::: proof
对$p(x, y) = p(x)p(y\mid x)$取对数：$-\log p(x, y) = -\log p(x) - \log p(y\mid x)$。两边对$p(x, y)$取数学期望，得$H(X, Y) = H(X) + H(Y\mid X)$，因为$\E[-\log p(X)] = H(X)$，并由[[#eq-cond-entropy]]有$\E[-\log p(Y\mid X)] = H(Y\mid X)$。另一种顺序以及$n$个变量的形式同样由$p(x_1, \dots, x_n) = \prod_i p(x_i\mid x_1, \dots, x_{i-1})$推出。
:::

用文字来说：描述这一对变量的代价，等于先描述$X$、再向已经知道$X$的人描述$Y$的代价。若$X$与$Y$独立，则$p(y\mid x) = p(y)$，所以$H(Y\mid X) = H(Y)$且$H(X, Y) = H(X) + H(Y)$；若$Y = g(X)$是$X$的函数，则$H(Y\mid X) = 0$且$H(X, Y) = H(X)$。由此推出$H(g(X)) \le H(X)$：用确定性函数处理一个变量不能增加它的熵（把$H(X, g(X))$按两种方式展开即可）。

::: example 天气与预报 {#ex-weather}
在一个岛上，$20\,\%$的日子下雨（$X = r$）。预报$Y$说“雨”或“晴”，联合概率为

| | $Y = $ 雨 | $Y = $ 晴 |
|---|---|---|
| $X = r$ | $0.15$ | $0.05$ |
| $X = d$ | $0.10$ | $0.70$ |

求$H(X)$、$H(Y)$、$H(X, Y)$、$H(X\mid Y)$与$H(X\mid Y = \text{雨})$。
::: solution
边缘概率为$P(X = r) = 0.20$与$P(Y = \text{雨}) = 0.25$。因此$H(X) = H_b(0.2) = 0.722$比特，$H(Y) = H_b(0.25) = 0.811$比特。联合熵为

$$
H(X, Y) = -\big(0.15\log_20.15 + 0.05\log_20.05 + 0.10\log_20.10 + 0.70\log_20.70\big) = 1.319\,\text{比特}.
$$

由链式法则，$H(X\mid Y) = H(X, Y) - H(Y) = 1.319 - 0.811 = 0.508$比特：预报消除了关于天气的不确定性中的$0.722 - 0.508 = 0.214$比特。

给定下雨预报，$P(X = r\mid Y = \text{雨}) = 0.15/0.25 = 0.6$，所以$H(X\mid Y = \text{雨}) = H_b(0.6) = 0.971$比特——**大于**$H(X)$。给定晴天预报，$P(r\mid\text{晴}) = 0.05/0.75 = 0.0667$，$H(X\mid Y = \text{晴}) = H_b(0.0667) = 0.353$比特。两者的平均$0.25\times0.971 + 0.75\times0.353 = 0.508$比特，正如[[#eq-cond-entropy]]所说，就是$H(X\mid Y)$。
:::
:::

::: warning 条件作用只在平均意义上减小熵
我们将证明$H(X\mid Y) \le H(X)$。但由此**不能**推出对每个$y$都有$H(X\mid Y = y) \le H(X)$：在[[#ex-weather]]中，下雨预报让你比之前（0.722比特）更不确定（0.971比特），因为它把一个相当稳妥的晴天赌注变成了近乎掷硬币。只有对各种预报的平均才保证有帮助。第二个常见的失误是把$H(X\mid Y)$算成$-\sum_{x,y}p(x\mid y)\log_2p(x\mid y)$，即把各条件熵不加权地相加；每一项的权重应是**联合**概率$p(x, y)$。
:::

## 相对熵 {#sec-kl}

为了证明$H(X\mid Y) \le H(X)$这样的不等式，我们还需要一个量，它比较同一字母表上的两个概率分布。

::: definition 相对熵 {#def-kl}
同一字母表上的概率质量函数$p$相对于概率质量函数$q$的**相对熵**（库尔贝克–莱布勒散度，KL散度）为

$$
D(p\Vert q) = \sum_x p(x)\log_2\frac{p(x)}{q(x)} = \E_p\left[\log_2\frac{p(X)}{q(X)}\right],
$$ {#eq-kl}

并约定$0\log\tfrac0q = 0$，且当$p > 0$时$p\log\tfrac p0 = \infty$。
:::

$D(p\Vert q)$是相信了错误分布所付出的代价。如果信源的分布是$p$，你却按$q$设计编码，给结果$x$分配长度为$\log_2(1/q(x))$的码字，那么平均码长为$\sum p\log(1/q) = H(p) + D(p\Vert q)$：散度就是每个符号多付出的比特数（[[information-theory/source-coding]]将把这一点精确化）。它也是来自$q$的长样本看起来像是来自$p$的概率的指数，这就是它出现在假设检验与检测的误差指数中的原因。

::: theorem 吉布斯不等式 {#thm-gibbs}
$D(p\Vert q) \ge 0$，等号成立当且仅当$p = q$。
:::

::: proof
利用对$u > 0$成立的$\ln u \le u - 1$，等号仅在$u = 1$时成立（凹函数对数在$u = 1$处的切线位于其上方）。令$S = \{x : p(x) > 0\}$。则

$$
-D(p\Vert q) = \sum_{x\in S}p(x)\log_2\frac{q(x)}{p(x)} \le \log_2e\sum_{x\in S}p(x)\left(\frac{q(x)}{p(x)} - 1\right) = \log_2e\left(\sum_{x\in S}q(x) - 1\right) \le 0 .
$$

第一步取等号要求对一切$x \in S$有$q(x) = p(x)$，第二步要求$\sum_{x\in S}q(x) = 1$；合起来即$p = q$。
:::

::: corollary 有限字母表上的最大熵 {#cor-max-entropy}
$H(X) \le \log_2\lvert\mathcal X\rvert$，等号成立当且仅当$X$是均匀分布的。
:::

::: proof
令$u(x) = 1/\lvert\mathcal X\rvert$。则$D(p\Vert u) = \sum p\log_2(p\lvert\mathcal X\rvert) = \log_2\lvert\mathcal X\rvert - H(X) \ge 0$，等号仅在$p = u$时成立。
:::

::: warning 相对熵不是距离
一般地$D(p\Vert q) \ne D(q\Vert p)$，三角不等式也不成立。对$p = (0.9, 0.1)$与$q = (0.5, 0.5)$：$D(p\Vert q) = 1 - H_b(0.1) = 0.531$比特，而$D(q\Vert p) = 0.5\log_2(0.5/0.9) + 0.5\log_2(0.5/0.1) = 0.737$比特。务必说明哪一个是“真实”分布（第一个自变量，平均是对它取的）。若$q$给$p$所允许的某个结果分配零概率，则$D(p\Vert q)$为无穷大——为$q$设计的编码没有为该结果准备码字。
:::

::: widget plot
f: x*log2(x/q) + (1 - x)*log2((1 - x)/(1 - q)); q*log2(q/x) + (1 - q)*log2((1 - q)/(1 - x))
x: 0.001, 0.999
y: 0, 3
sliders: q=0.5:0.02:0.98:0.01
labels: D(p\Vert q); D(q\Vert p)
caption: 固定$q$时二元相对熵作为$p$的函数（横轴为$p$）。两条曲线都只在$p = q$处触及零，这正是吉布斯不等式的要求。把$q$移离$\tfrac12$，观察其不对称性：当$p \to 0$或$1$时$D(q\Vert p)$（橙色）急剧增大，因为此时“真实”分布$q$具有$p$认为几乎不可能的结果。
:::

## 互信息 {#sec-mutual}

观察$Y$能告诉我们多少关于$X$的信息？关于$X$的不确定性从$H(X)$降到$H(X\mid Y)$，两者之差就是$Y$所携带的关于$X$的信息。

::: definition 互信息 {#def-mutual}
$X$与$Y$之间的**互信息**为

$$
I(X; Y) = H(X) - H(X\mid Y) = \sum_{x, y}p(x, y)\log_2\frac{p(x, y)}{p(x)p(y)} = D\big(p(x, y)\,\Vert\,p(x)p(y)\big) .
$$ {#eq-mutual}

**条件互信息**为$I(X; Y\mid Z) = H(X\mid Z) - H(X\mid Y, Z)$。
:::

三种形式是相等的：$H(X) - H(X\mid Y) = \E[-\log p(X)] + \E[\log p(X\mid Y)] = \E[\log\tfrac{p(X\mid Y)}{p(X)}] = \E[\log\tfrac{p(X, Y)}{p(X)p(Y)}]$，这就是联合分布相对于其边缘分布之积的散度。

::: theorem 互信息的性质 {#thm-mutual-props}
1. 对称性：$I(X; Y) = I(Y; X) = H(Y) - H(Y\mid X) = H(X) + H(Y) - H(X, Y)$。
2. 非负性：$I(X; Y) \ge 0$，等号成立当且仅当$X$与$Y$独立。等价地，**条件作用减小熵**：$H(X\mid Y) \le H(X)$。
3. $I(X; X) = H(X)$：熵是平均意义上的自信息。
4. 链式法则：$I(X; Y_1, Y_2) = I(X; Y_1) + I(X; Y_2\mid Y_1)$。
:::

::: proof
(1) [[#eq-mutual]]中的最后一种形式关于$x$与$y$对称；用熵表示的各式由链式法则[[#eq-chain]]推出。(2) $I(X; Y)$是一个相对熵，所以由[[#thm-gibbs]]它非负，并且恰在$p(x, y) = p(x)p(y)$时为零。(3) $H(X\mid X) = 0$。(4) 由熵的链式法则，$H(X\mid Y_1) - H(X\mid Y_1, Y_2) + H(X) - H(X\mid Y_1) = H(X) - H(X\mid Y_1, Y_2)$，这就是左边。
:::

韦恩图是一种有用的记忆方法：画两个相交的圆盘，面积分别为$H(X)$与$H(Y)$。它们的并是$H(X, Y)$，重叠部分是$I(X; Y)$，两个月牙形分别是$H(X\mid Y)$与$H(Y\mid X)$。在[[#ex-weather]]中，每次预报$I(X; Y) = 0.722 + 0.811 - 1.319 = 0.214$比特。（对于三个变量这幅图会失效，因为中心的“面积”$I(X; Y; Z)$可以为负。）

::: example 二元对称信道 {#ex-bsc}
交叉概率为$p$的**二元对称信道**（BSC）以概率$1 - p$正确传送其输入比特$X$，以概率$p$将其取反。输入以概率$q$为$1$。求$I(X; Y)$。对$p = 0.1$且输入等概的情形求其值，并对$p = 0.5$求其值。
::: solution
写$Y = X \oplus Z$，其中错误比特$Z$以概率$p$为$1$，与$X$独立。给定$X = x$，$Y$以概率$1 - p, p$取$x$或$\bar x$，所以对两种输入都有$H(Y\mid X = x) = H_b(p)$，从而$H(Y\mid X) = H_b(p)$。输出为$1$的概率为$r = q(1 - p) + (1 - q)p$。利用形式$I = H(Y) - H(Y\mid X)$，

$$
I(X; Y) = H_b\big(q(1 - p) + (1 - q)p\big) - H_b(p) .
$$ {#eq-bsc-info}

当$q = \tfrac12$时输出也等概，$H(Y) = 1$，$I = 1 - H_b(0.1) = 1 - 0.469 = 0.531$比特每次信道使用。在$10\,\%$的错误率下，每个发送比特只有约半个比特得以保留——而不是对“正确比特”的朴素计数所暗示的$0.9$比特，因为接收端不知道**哪些**比特是错的。当$p = 0.5$时，输出与输入独立，$H_b(0.5) = 1$，对每个$q$都有$I = 0$。
:::
:::

::: widget plot
f: -(x*(1 - p) + (1 - x)*p)*log2(x*(1 - p) + (1 - x)*p) - (1 - x*(1 - p) - (1 - x)*p)*log2(1 - x*(1 - p) - (1 - x)*p) + p*log2(p) + (1 - p)*log2(1 - p); -x*(1 - e)*log2(x*(1 - e)) - (1 - x*(1 - e))*log2(1 - x*(1 - e)) + x*(e*log2(e) + (1 - e)*log2(1 - e))
x: 0.0005, 0.9995
y: 0, 1
sliders: p=0.1:0.001:0.5:0.001; e=0.5:0.001:0.999:0.001
labels: \text{BSC}, I(X;Y); \text{Z信道}, I(X;Y)
caption: 互信息$I(X; Y)$（比特）随输入概率$q = P(X = 1)$（横轴）的变化：交叉概率为$p$的BSC（蓝色），以及$1$以概率$\varepsilon$变为$0$的Z信道（橙色）。由对称性，BSC曲线总在$q = \tfrac12$处取得峰值。Z信道的峰值位于$\tfrac12$以下——不可靠的符号少发一些更合算。令$\varepsilon = 0.5$，可以看到峰值在$q = 0.4$附近，$I = 0.32$比特（[[#ex-z-design]]）。每个峰的高度就是该信道的容量。
:::

### 选择输入以使信息最大

互信息取决于两样东西：信道$p(y\mid x)$，通常是工程师给定的；输入分布$p(x)$，由工程师选择。最好的选择给出**容量**$C = \max_{p(x)}I(X; Y)$，这是[[information-theory/channel-capacity]]的主题。下面是第一个实例。

::: example Z信道输入的设计 {#ex-z-design}
一条光链路用一个光脉冲发送$1$，用黑暗发送$0$。黑暗从不会被误认为脉冲，但由于衰落，脉冲以概率$\varepsilon = 0.5$被漏检。选择发送脉冲的概率$q$以使$I(X; Y)$最大，并求出最大值。
::: solution
只有当发送了脉冲且脉冲未丢失时输出才为$1$：$P(Y = 1) = q(1 - \varepsilon)$。给定$X = 0$，输出是确定的（$H = 0$）；给定$X = 1$，输出是偏置为$\varepsilon$的硬币（$H = H_b(\varepsilon)$）。所以

$$
I(q) = H_b\big(q(1 - \varepsilon)\big) - qH_b(\varepsilon) .
$$

利用$H_b'(r) = \log_2\frac{1 - r}{r}$，条件$\dd I/\dd q = 0$为

$$
(1 - \varepsilon)\log_2\frac{1 - q(1 - \varepsilon)}{q(1 - \varepsilon)} = H_b(\varepsilon) .
$$

取$\varepsilon = 0.5$与$H_b(0.5) = 1$：$\log_2\frac{1 - q/2}{q/2} = 2$，所以$1 - q/2 = 2q$，$q = 0.4$。由于$I$关于$q$是凹的（线性函数的凹函数$H_b$减去一个线性项），这个驻点就是最大值点：

$$
I_{\max} = H_b(0.2) - 0.4\times1 = 0.722 - 0.400 = 0.322\,\text{比特} = \log_2\tfrac54 .
$$

等概输入给出$H_b(0.25) - 0.5 = 0.311$比特，约少$3.5\,\%$。这里的增益不大，但其原理——使输入统计特性与信道相匹配——与在[[information-theory/channel-capacity]]中导出频率上注水的原理是相同的。
:::
:::

## 信息只会丢失 {#sec-processing}

信号经过一串处理环节——信道、量化器、译码器。有没有哪个环节能**增加**关于原始消息的信息？直觉上不能，而其形式化的表述是这门学科最有用的工具之一。

::: definition 马尔可夫链 {#def-markov}
若$Z$只通过$Y$依赖于$X$，即$p(x, y, z) = p(x)\,p(y\mid x)\,p(z\mid y)$，则称随机变量$X, Y, Z$构成**马尔可夫链**$X \to Y \to Z$。等价地，给定$Y$时$X$与$Z$条件独立，所以$I(X; Z\mid Y) = 0$。任何仅由$Y$计算出来的$Z = g(Y)$都满足这一点。
:::

::: theorem 数据处理不等式 {#thm-dpi}
若$X \to Y \to Z$，则$I(X; Z) \le I(X; Y)$。
:::

::: proof
用链式法则（[[#thm-mutual-props]]第4条）按两种顺序展开$I(X; Y, Z)$：

$$
I(X; Y, Z) = I(X; Z) + I(X; Y\mid Z) = I(X; Y) + I(X; Z\mid Y) .
$$

马尔可夫性给出$I(X; Z\mid Y) = 0$，所以$I(X; Y) = I(X; Z) + I(X; Y\mid Z) \ge I(X; Z)$，因为条件互信息非负（它是若干互信息的平均，每个互信息都是一个相对熵）。
:::

对接收信号施加任何巧妙的算法，都不能恢复已被信道破坏的信息。把含噪电压变成比特的硬判决解调器就是这样一个处理环节，它会丢失信息——这就是[[information-theory/convolutional-codes]]与[[information-theory/modern-codes]]中的软判决译码器用电压或似然值而不是比特来工作的原因。当$Z$是$X$的**充分统计量**时等号成立，正如[[communication-systems/optimal-detection]]中匹配滤波器的输出对于发送符号那样。

::: example 级联信道 {#ex-cascade}
一个比特经交叉概率为$0.1$的BSC送到中继，中继把收到的内容原样经第二个独立的、交叉概率为$0.1$的BSC转发。输入等概时，求中继处的$I(X; Y)$与目的地处的$I(X; Z)$。
::: solution
在中继处，由[[#ex-bsc]]，$I(X; Y) = 1 - H_b(0.1) = 0.531$比特。端到端信道是一个BSC，当两段链路中恰有一段翻转该比特时其输出出错：交叉概率$p' = 2\times0.1\times0.9 = 0.18$。因此$I(X; Z) = 1 - H_b(0.18) = 1 - 0.680 = 0.320$比特，正如[[#thm-dpi]]所要求的那样更小。只转发比特的中继每次使用损失$0.21$比特；而在转发之前先对纠错码进行**译码**的中继（译码转发）可以避免级联损失，这就是长距离数字链路上再生中继器取代模拟放大器的原因。
:::
:::

### 法诺不等式

数据处理不等式说信息不能增长；法诺（Fano）不等式说，如果剩下的信息很少，错误就不可避免。它是本课程中每一个逆定理的关键。

::: theorem 法诺不等式 {#thm-fano}
设$\hat X = g(Y)$是由$Y$对$X$所作的任一估计，错误概率为$P_e = P(\hat X \ne X)$。则

$$
H(X\mid Y) \le H_b(P_e) + P_e\log_2\big(\lvert\mathcal X\rvert - 1\big) \le 1 + P_e\log_2\lvert\mathcal X\rvert .
$$ {#eq-fano}
:::

::: proof
令$E$为错误指示变量，当$\hat X \ne X$时$E = 1$。用链式法则按两种方式展开$H(E, X\mid Y)$。第一种，$H(E, X\mid Y) = H(X\mid Y) + H(E\mid X, Y) = H(X\mid Y)$，因为$E$是$X$与$\hat X = g(Y)$的函数。第二种，$H(E, X\mid Y) = H(E\mid Y) + H(X\mid E, Y)$。这里$H(E\mid Y) \le H(E) = H_b(P_e)$，因为条件作用减小熵。而$H(X\mid E, Y) = P(E = 0)H(X\mid E = 0, Y) + P(E = 1)H(X\mid E = 1, Y)$：当$E = 0$时，$X = g(Y)$已知，所以第一项为零；当$E = 1$时，$X$是$g(Y)$以外的$\lvert\mathcal X\rvert - 1$个值之一，所以其条件熵至多为$\log_2(\lvert\mathcal X\rvert - 1)$。合并即得[[#eq-fano]]；较弱的形式用到$H_b \le 1$。
:::

倒过来读，法诺不等式是错误概率的一个下界：$P_e \ge (H(X\mid Y) - 1)/\log_2\lvert\mathcal X\rvert$。如果信道对从众多消息中选出的一个消息留下了大量不确定性，就没有哪个接收机能可靠地对它译码。[[information-theory/channel-capacity]]把它应用于在$n$次信道使用中发送的$nR$比特的消息，以证明高于容量的速率必然导致错误。

## 连续随机变量 {#sec-differential}

噪声电压与模拟样本是连续的。把[[#eq-entropy]]中的求和换成积分，得到一个相关但不同的量。

::: definition 微分熵 {#def-diff-entropy}
密度为$f(x)$的连续随机变量的**微分熵**为

$$
h(X) = -\int_{-\infty}^{\infty}f(x)\log_2 f(x)\,\dd x .
$$ {#eq-diff-entropy}
:::

对在$[0, a]$上均匀分布的$X$，$h(X) = \log_2 a$，当$a < 1$时为负：微分熵不是信息的绝对量。以步长$\Delta$对$X$量化，得到一个熵约为$h(X) - \log_2\Delta$的离散变量，当$\Delta \to 0$时它无界增长——精确描述一个实数需要无穷多个比特。然而微分熵之差是有意义的：连续变量的互信息$I(X; Y) = h(Y) - h(Y\mid X)$是其量化版本的互信息的极限，并且与离散情形一样是非负的、与坐标无关的。这就是用于模拟信道的量。

::: theorem 给定方差时高斯分布使熵最大 {#thm-gauss-maxent}
若$X \sim \mathcal N(\mu, \sigma^2)$，则

$$
h(X) = \tfrac12\log_2\big(2\pi e\sigma^2\big) .
$$ {#eq-gauss-entropy}

方差为$\sigma^2$的每一个连续随机变量都有$h(X) \le \tfrac12\log_2(2\pi e\sigma^2)$，等号仅对高斯分布成立。
:::

::: proof
对高斯密度$\phi(x) = (2\pi\sigma^2)^{-1/2}e^{-(x - \mu)^2/2\sigma^2}$，

$$
-\log_2\phi(x) = \tfrac12\log_2(2\pi\sigma^2) + \frac{(x - \mu)^2}{2\sigma^2}\log_2e ,
$$

利用$\E[(X - \mu)^2] = \sigma^2$取平均，得$\tfrac12\log_2(2\pi\sigma^2) + \tfrac12\log_2e$，这就是[[#eq-gauss-entropy]]。现在设$f$是均值为$\mu$、方差为$\sigma^2$的任一密度。吉布斯不等式的连续形式（证明相同，只是用积分）给出

$$
0 \le D(f\Vert\phi) = \int f\log_2\frac f\phi = -h(f) - \int f\log_2\phi .
$$

由于$-\log_2\phi$是$x$的二次式，$\int f(-\log_2\phi)$只依赖于$f$的均值与方差，而它们等于$\phi$的均值与方差；所以它等于$h(\phi)$。因此$h(f) \le h(\phi)$，等号仅当$f = \phi$时成立。
:::

这就是为什么对通信链路而言高斯噪声是给定功率下最坏的噪声，也是为什么高斯分布的信号是通过它发送的最好的信号：在[[information-theory/channel-capacity]]推导每个样本的容量$C = \tfrac12\log_2(1 + P/N)$时，这两个结论都由[[#thm-gauss-maxent]]推出。热噪声（[[random-signals/gaussian-noise]]的主题）是高斯的——大自然选择了最困难的情形。

::: example 含噪测量中的信息 {#ex-gauss-info}
一个传感器报告$Y = X + N$，其中被测量$X \sim \mathcal N(0, \sigma_X^2)$与噪声$N \sim \mathcal N(0, \sigma_N^2)$相互独立。对$\sigma_X = 4\,\mathrm{mV}$与$\sigma_N = 1\,\mathrm{mV}$，求$I(X; Y)$（以比特计）。
::: solution
$Y$是方差为$\sigma_X^2 + \sigma_N^2$的高斯变量。给定$X = x$，$Y$是均值为$x$、方差为$\sigma_N^2$的高斯变量，所以$h(Y\mid X) = h(N)$。由[[#eq-gauss-entropy]]，

$$
I(X; Y) = h(Y) - h(Y\mid X) = \tfrac12\log_2\big(2\pi e(\sigma_X^2 + \sigma_N^2)\big) - \tfrac12\log_2\big(2\pi e\sigma_N^2\big) = \tfrac12\log_2\left(1 + \frac{\sigma_X^2}{\sigma_N^2}\right) .
$$

单位在比值中相消：$\sigma_X^2/\sigma_N^2 = 16$，$I = \tfrac12\log_217 = 2.04$比特每次测量。$12\,\mathrm{dB}$的信噪比约值两个比特——大致就是[[communication-systems/pulse-code-modulation]]中量化时熟悉的规则：幅度信噪比每增大一倍（6 dB）换来一个比特。这个公式在$\sigma_X^2$为信号功率时，就是香农的每样本容量。
:::
:::

::: quiz
$X \to Y \to Z$是马尔可夫链，$I(X; Y) = 0.8$比特。下列哪一项是可能的？
- [ ] $I(X; Z) = 0.9$比特，如果$Z$是由$Y$的某个巧妙的非线性函数计算出来的
- [x] $I(X; Z) = 0.8$比特
- [ ] $I(X; Z) = 0.9$比特，如果$Z$是由$Y$加上额外的独立随机噪声计算出来的
- [ ] $I(X; Z) = -0.1$比特
::: solution
由数据处理不等式，$0 \le I(X; Z) \le I(X; Y) = 0.8$比特。等号是可能的：例如$Z = Y$，或$Z$是$Y$的任一可逆函数，或更一般地，任一充分统计量。巧妙的函数和附加的随机性都不能创造关于$X$的信息，而互信息永远不会为负。
:::
:::

::: application 实践中在哪里测量熵
熵的估计指导着实际设计。图像与音频压缩器（PNG、FLAC、JPEG的最后一级）的好坏，看的是其输出速率与所编码的预测残差的熵有多接近。用于密码学的随机数发生器按**最小熵**$-\log_2\max_xp(x)$来评级，这是$H$的一个保守的近亲；一个比特偏向$p = 0.6$的硬件噪声源，每比特有$H_b(0.6) = 0.971$比特的香农熵，但只有$-\log_20.6 = 0.737$比特的最小熵，后处理“调理器”据此进行压缩。在机器学习中，**交叉熵**损失$H(p) + D(p\Vert q)$把分类器的预测分布$q$训练得趋向经验分布$p$，而互信息被用来选择有信息量的特征。
:::

## 后续内容 {#sec-leads}

在[[information-theory/source-coding]]中熵成为一个操作性的极限：渐近均分性表明，来自信源的长序列几乎必然是大约$2^{nH}$个“典型”序列之一，所以每个符号$H$比特就足够了，而更少则不够。在[[information-theory/channel-capacity]]中互信息成为信道容量：法诺不等式证明了信道编码定理的逆定理，高斯最大熵定理给出了$C = B\log_2(1 + S/N)$，即在[[communication-systems]]中处处引用的界。编码各章——从[[information-theory/linear-block-codes]]开始——构造逼近这些极限的实用方案，而在[[information-theory/modern-codes]]中迭代译码器之间传递的软信息是对数似然比，它是自信息[[#eq-self-info]]的直系后代。

::: history
哈里·奈奎斯特（Harry Nyquist，1924）与拉尔夫·哈特利（Ralph Hartley，1928）都供职于贝尔实验室及其前身，他们把电报速度与带宽联系起来，并提出用可能消息数的对数作为信息的度量。克劳德·香农（Claude Shannon）的《通信的数学理论》（“A Mathematical Theory of Communication”）于1948年7月和10月分两部分发表在《贝尔系统技术杂志》（*Bell System Technical Journal*）上，它为概率不等的信源定义了熵、条件熵和传输速率——即互信息——并证明了建立在它们之上的编码定理；同一个公式$-\sum p\log p$此前已出现在路德维希·玻尔兹曼（Ludwig Boltzmann）与J·威拉德·吉布斯（J. Willard Gibbs）的统计力学中。所罗门·库尔贝克（Solomon Kullback）与理查德·莱布勒（Richard Leibler）于1951年在一篇关于统计充分性的论文中引入了以他们的名字命名的散度。罗伯特·法诺（Robert Fano）于20世纪50年代初在他的MIT课程中讲授了他的不等式，并于1961年在其著作《信息的传输》（*Transmission of Information*）中发表。1951年，香农通过让人们猜测文本下一个字母的实验估计了印刷英语的熵。
:::

::: summary
- 一个结果的自信息为$-\log_2 p$比特；对独立事件的可加性迫使度量取对数形式。
- 熵$H(X) = -\sum p\log_2 p$是平均不确定性，介于$0$（确定性）与$\log_2\lvert\mathcal X\rvert$（均匀）之间；对二元信源它是$H_b(p)$。
- 链式法则$H(X, Y) = H(X) + H(Y\mid X)$分解联合不确定性；条件作用在平均意义上减小熵，但并非对每个观察值都如此。
- 相对熵$D(p\Vert q) \ge 0$（吉布斯不等式，由$\ln u \le u - 1$得出）是真实分布为$p$而假定为$q$的代价；它不对称。
- 互信息$I(X; Y) = H(X) - H(X\mid Y) = D(p_{XY}\Vert p_Xp_Y)$对称且非负；对输入等概的BSC，它等于$1 - H_b(p)$。
- 处理不能创造信息（$X \to Y \to Z$蕴涵$I(X; Z) \le I(X; Y)$），法诺不等式用剩余的不确定性从下方界定错误概率。
- 微分熵$h(X)$与测量单位有关，但连续变量的互信息与之无关；给定方差时高斯分布的$h$最大，对高斯噪声中的高斯信号给出$I = \tfrac12\log_2(1 + \sigma_X^2/\sigma_N^2)$。
:::

## 习题

::: exercise 四符号信源的熵 {level=1 check="-(0.4*log2(0.4)+0.3*log2(0.3)+0.2*log2(0.2)+0.1*log2(0.1))"}
一个信源以概率$0.4$、$0.3$、$0.2$与$0.1$发出四个符号。求其熵（以比特计）。
::: solution
$H = -(0.4\log_20.4 + 0.3\log_20.3 + 0.2\log_20.2 + 0.1\log_20.1) = 0.529 + 0.521 + 0.464 + 0.332 = 1.846$比特，低于四个符号的最大值$\log_24 = 2$比特。
:::
:::

::: exercise 有偏的比特 {level=1 check="-(0.25*log2(0.25)+0.75*log2(0.75))"}
一个传感器以概率$0.25$输出$1$。它每次输出的熵是多少比特？在长序列的极限下，平均而言$1000$比特能存储多少个这样的输出？
::: solution
$H_b(0.25) = 0.25\times2 + 0.75\times0.415 = 0.811$比特。长序列可以压缩到每个输出约$0.811$比特，所以$1000$比特中大约能放下$1000/0.811 \approx 1230$个输出。
:::
:::

::: exercise 骰子的奇偶性 {level=1 check="1"}
$X$是公平骰子的点数，$Y = X \bmod 2$是它的奇偶性。求$H(Y)$（以比特计），并验证$H(Y) \le H(X)$。$H(X\mid Y)$是多少？
::: solution
$Y$是等概的，所以$H(Y) = 1$比特$\le H(X) = \log_26 = 2.585$比特。由于$Y$是$X$的函数，$H(X, Y) = H(X)$，于是$H(X\mid Y) = H(X) - H(Y) = \log_26 - 1 = \log_23 = 1.585$比特：给定奇偶性后，还剩三个等可能的点数。
:::
:::

::: exercise 二元删除信道 {level=2 check="0.8"}
在**二元删除信道**中，每个输入比特以概率$1 - \alpha$被正确接收，以概率$\alpha$被替换为删除符号“?”；它从不被取反。证明输入等概时$I(X; Y) = 1 - \alpha$，并对$\alpha = 0.2$求其值（以比特计）。
::: solution
计算$H(X\mid Y)$。若$Y \in \{0, 1\}$（概率$1 - \alpha$），则$X = Y$已知：熵为$0$。若$Y = {?}$（概率$\alpha$），删除与$X$独立，所以$X$仍然等概：熵为$1$。因此$H(X\mid Y) = \alpha$，$I(X; Y) = H(X) - H(X\mid Y) = 1 - \alpha = 0.8$比特。与BSC不同，删除信道恰好损失它所删除的那一部分比特，因为接收端知道哪些比特被删除了。
:::
:::

::: exercise 由表格求互信息 {level=2 check="0.5*log2(0.5/(0.6*0.6))+0.1*log2(0.1/(0.6*0.4))*2+0.3*log2(0.3/(0.4*0.4))"}
$X$与$Y$是二元变量，$p(0, 0) = 0.5$，$p(0, 1) = p(1, 0) = 0.1$，$p(1, 1) = 0.3$。用两个不同的公式求$I(X; Y)$（以比特计）。
::: solution
边缘概率为$P(X = 0) = P(Y = 0) = 0.6$。直接由[[#eq-mutual]]：

$$
I = 0.5\log_2\frac{0.5}{0.36} + 2\times0.1\log_2\frac{0.1}{0.24} + 0.3\log_2\frac{0.3}{0.16} = 0.2370 - 0.2526 + 0.2721 = 0.256\,\text{比特}.
$$

验算：$H(X) = H(Y) = H_b(0.6) = 0.9710$，$H(X, Y) = -(0.5\log_20.5 + 0.2\log_20.1 + 0.3\log_20.3) = 0.5 + 0.6644 + 0.5211 = 1.6855$，所以$I = 2\times0.9710 - 1.6855 = 0.256$比特。
:::
:::

::: exercise 热噪声的微分熵 {level=2 check="0.5*log2(2*pi*e*4)"}
一个噪声电压服从高斯分布，标准差为$2$（以$\mu\mathrm V$为单位）。求其微分熵（以比特计）。如果电压以纳伏表示，答案如何变化？为什么这不影响[[#ex-gauss-info]]中的互信息？
::: solution
$h = \tfrac12\log_2(2\pi e\cdot4) = \tfrac12\log_2(68.3) = 3.047$比特。以纳伏表示时$\sigma = 2000$，所以$h$增加$\log_21000 = 9.97$比特：尺度变换$X \to aX$使$h$增加$\log_2\lvert a\rvert$。互信息是两个以相同单位表示的量的微分熵之差$h(Y) - h(Y\mid X)$，所以$\log_2\lvert a\rvert$项相互抵消。
:::
:::

::: exercise 独立符号的熵 {level=2}
证明$H(X_1, \dots, X_n) \le \sum_i H(X_i)$，等号成立当且仅当各$X_i$相互独立。一个文本文件有$10^6$个字符，每个字符的单字母熵为$4.1$比特；这个不等式对压缩该文件说明了什么？为什么实际的压缩器能做得比$4.1\times10^6$比特更好？
::: solution
由链式法则，$H(X_1, \dots, X_n) = \sum_iH(X_i\mid X_1, \dots, X_{i-1})$，而由于条件作用减小熵，每一项至多为$H(X_i)$；每一项都取等号意味着每个$X_i$都与它之前的变量独立，即这些变量相互独立。对于该文件，只有当字符相互独立时，$4.1\times10^6$比特才是其熵；在英语中字符之间有很强的依赖性（Q后面跟着U，单词会重复），所以联合熵要小得多，而对上下文建模的压缩器——例如[[information-theory/source-coding]]中的字典方法——能达到每个字符$2$–$2.5$比特甚至更低。
:::
:::

::: exercise Z信道的容量 {level=3 check="log2(1+0.9*0.1^(0.1/0.9))"}
::: hint
仿照[[#ex-z-design]]，对一般的$\varepsilon$进行推导，记$r = q(1 - \varepsilon)$为输出$1$的概率，并对$r$求解驻点条件。
:::
证明对于漏检概率为$\varepsilon$的Z信道，$I(X; Y)$对输入分布的最大值为$C = \log_2\big(1 + (1 - \varepsilon)\varepsilon^{\varepsilon/(1 - \varepsilon)}\big)$，并对$\varepsilon = 0.1$求其值（以比特计）。最优的$q$是多少？
::: solution
记$r = q(1 - \varepsilon)$，则$I = H_b(r) - \frac{r}{1 - \varepsilon}H_b(\varepsilon)$。写$s = H_b(\varepsilon)/(1 - \varepsilon)$，于是$I = H_b(r) - rs$。令$\dd I/\dd r = \log_2\frac{1 - r}{r} - s = 0$，得$\frac{1 - r}{r} = 2^{s}$，所以$r = 1/(1 + 2^s)$且$\log_2(1 - r) = \log_2r + s$。代入$I = -r\log_2r - (1 - r)\log_2(1 - r) - rs$，得$I = -\log_2r - s(1 - r) - rs = -\log_2r - s = \log_2(1 + 2^s) - s = \log_2(1 + 2^{-s})$。又$2^{-s} = 2^{-H_b(\varepsilon)/(1 - \varepsilon)} = \big(\varepsilon^\varepsilon(1 - \varepsilon)^{1 - \varepsilon}\big)^{1/(1 - \varepsilon)} = (1 - \varepsilon)\varepsilon^{\varepsilon/(1 - \varepsilon)}$，这就证明了该公式。对$\varepsilon = 0.1$：$s = 0.469/0.9 = 0.5211$，$2^{-s} = 0.6968$，$C = \log_2 1.6965 = 0.763$比特，$r = 1/(1 + 2^{s}) = 0.4107$，$q = r/0.9 = 0.456$。对$\varepsilon = 0.5$，公式给出$\log_2(1 + 0.5\times0.5) = \log_21.25$，与[[#ex-z-design]]一致。
:::
:::

::: exercise 推导分组性质 {level=3}
::: hint
令$Y$指示是否$X \in \{x_1, x_2\}$，并利用链式法则$H(X) = H(Y) + H(X\mid Y)$。
:::
证明对分布$(p_1, p_2, \dots, p_m)$，

$$
H(p_1, p_2, p_3, \dots, p_m) = H(p_1 + p_2, p_3, \dots, p_m) + (p_1 + p_2)\,H_b\!\left(\frac{p_1}{p_1 + p_2}\right),
$$

并用它把[[#ex-questions]]的熵作为一串二元问题重新计算。
::: solution
若$X \in \{x_1, x_2\}$则令$Y = 1$，否则令$Y = X$（$Y$把前两个结果合并）。$Y$是$X$的函数，且除$Y = 1$外$X$由$Y$确定，所以$H(X) = H(Y) + H(X\mid Y) = H(p_1 + p_2, p_3, \dots) + P(Y = 1)H(X\mid Y = 1)$。给定$Y = 1$，$X$以概率$p_1/(p_1 + p_2)$与$p_2/(p_1 + p_2)$取$x_1$或$x_2$，由此得到该公式。对$(\tfrac12, \tfrac14, \tfrac18, \tfrac18)$：合并最后两个，$H = H(\tfrac12, \tfrac14, \tfrac14) + \tfrac14H_b(\tfrac12) = H(\tfrac12, \tfrac14, \tfrac14) + \tfrac14$；再合并，$H(\tfrac12, \tfrac14, \tfrac14) = H_b(\tfrac12) + \tfrac12H_b(\tfrac12) = 1.5$；总计$1.75$比特——第一个问题一个比特，加上半个比特（第二个问题有一半的时间被问到），再加上四分之一比特（第三个问题有四分之一的时间被问到）。
:::
:::

::: exercise 一次判决的法诺界 {level=3}
接收机必须判定$4$个等可能的消息中发送的是哪一个。信道输出留下了$H(X\mid Y) = 1$比特的不确定性。用法诺不等式的弱形式求错误概率的一个下界，再用强形式数值地求出一个更好的下界。
::: solution
消息有$H(X) = 2$比特，$I(X; Y) = 1$比特。弱形式：$1 \le 1 + P_e\log_24$，即$P_e \ge 0$——在这里毫无用处。强形式：$1 \le H_b(P_e) + P_e\log_23$。右边在$[0, \tfrac34]$上关于$P_e$递增；在$P_e = 0.1$处为$0.469 + 0.158 = 0.627$，在$P_e = 0.2$处为$0.722 + 0.317 = 1.039$，数值求解得$P_e \ge 0.189$。当一半的信息已经丢失时，没有哪个接收机的错误率能低于约$19\,\%$。弱形式是为大字母表设计的，那时$1$与$P_e\log_2\lvert\mathcal X\rvert$相比可以忽略。
:::
:::
