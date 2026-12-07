工程师所做的每一次测量都带有一点不确定性。热电偶引线上的电压从一次读数到下一次读数会漂移几微伏；接收机偶尔会把发送的0判定为1；模数转换器对每个样本取整，因而引入一个每次都不相同的小误差；一微秒内到达光电二极管的光子数从来不会两次完全相同。这些效应都无法逐个样本地预测，但它们**在平均意义上**却是完全可以预测的：一条设计良好的链路确实每十亿比特出一个错，一个12位转换器确实引入$0.14\,\mathrm{mV}$有效值的舍入误差。使“细节上不可预测、平均上可预测”这一说法精确化的工具就是**概率论**。

本章汇集课程其余部分所需的概率知识，并赋予它工程的视角。公理和一般理论在数学图谱的课程[概率论](/a/maths/lesson.php?c=probability&l=probability-spaces)中展开；这里只作简要复习，而把重点放在电气工程师用它们做什么：把均值解释为直流电平、把方差解释为交流功率，用高斯$Q$函数计算差错概率，用联合分布和相关系数同时描述两个信号，以及求信号通过整流器或包络检波器之类的非线性器件后的分布。这些是[[random-signals/random-processes]]中随机过程的基本构件。

## 事件、概率与贝叶斯公式

一个随机试验有一组可能的结果，即**样本空间**$\Omega$。**事件**是结果的集合，**概率**$\Prob$给每个事件指定$[0, 1]$中的一个数，使得$\Prob(\Omega) = 1$，且互不相容事件的概率可加（柯尔莫哥洛夫公理；见[概率空间](/a/maths/lesson.php?c=probability&l=probability-spaces)）。对工程师而言，$\Prob(A)$最有用的解读是长期的**相对频率**：把试验重复$N$次，数出$A$出现的次数$N_A$，则当$N\to\infty$时$N_A/N \to \Prob(A)$。误码率$10^{-6}$意味着每传送一百万个比特大约错一个。

在$\Prob(B) > 0$时，给定$B$下$A$的**条件概率**为$\Prob(A\mid B) = \Prob(A\cap B)/\Prob(B)$：即在$B$发生的那些试验中$A$出现的相对频率。若$\Prob(A\cap B) = \Prob(A)\Prob(B)$，即知道$B$已发生并不改变$A$的概率，则称两个事件**相互独立**。

::: theorem 全概率公式与贝叶斯公式 {#thm-bayes}
若事件$B_1, \ldots, B_n$互不相容、概率均为正且合起来构成$\Omega$，则对任意事件$A$

$$
\Prob(A) = \sum_{k=1}^n \Prob(A\mid B_k)\,\Prob(B_k)
$$ {#eq-total-prob}

并且当$\Prob(A) > 0$时，

$$
\Prob(B_k\mid A) = \frac{\Prob(A\mid B_k)\,\Prob(B_k)}{\sum_{i}\Prob(A\mid B_i)\,\Prob(B_i)}.
$$ {#eq-bayes}
:::

::: proof
由于各$B_k$构成$\Omega$的一个划分，集合$A\cap B_k$互不相容且其并为$A$，所以由可加性公理和条件概率的定义，$\Prob(A) = \sum_k\Prob(A\cap B_k) = \sum_k\Prob(A\mid B_k)\Prob(B_k)$。写出$\Prob(B_k\mid A) = \Prob(A\cap B_k)/\Prob(A)$，再把分子换成$\Prob(A\mid B_k)\Prob(B_k)$、分母换成[[#eq-total-prob]]，即得贝叶斯公式。
:::

在通信中，$B_k$是可能被发送的各条消息，$A$是接收到的东西，贝叶斯公式把信道的**前向**概率$\Prob(\text{收到}\mid\text{发送})$（我们可以测量它）变为**后向**概率$\Prob(\text{发送}\mid\text{收到})$（接收机做判决需要它）。

::: example 二进制信道 {#ex-binary-channel}
发射机以概率$0.6$发送0，以概率$0.4$发送1。信道以概率$0.01$把0翻转为1，以概率$0.02$把1翻转为0。求收到1的概率、收到的1确实是作为1发送的概率，以及总的误比特概率。
::: solution
设$S_0, S_1$分别为事件“发送0”“发送1”，$R_1$为事件“收到1”。由全概率公式，

$$
\Prob(R_1) = \Prob(R_1\mid S_0)\Prob(S_0) + \Prob(R_1\mid S_1)\Prob(S_1) = 0.01\times0.6 + 0.98\times0.4 = 0.006 + 0.392 = 0.398.
$$

由贝叶斯公式，

$$
\Prob(S_1\mid R_1) = \frac{0.392}{0.398} = 0.9849.
$$

类似地，$\Prob(S_0\mid R_0) = 0.594/0.602 = 0.9867$。当发送0且被翻转，或发送1且被翻转时，就发生差错：

$$
P_e = 0.01\times0.6 + 0.02\times0.4 = 0.014 .
$$

注意$\Prob(S_1\mid R_1) = 0.985$与$\Prob(R_1\mid S_1) = 0.98$**并不**相同：前向概率与后向概率不同，因为两个符号的先验概率不同。
:::
:::

## 随机变量及其分布

大多数工程结果都是数：电压、计数、误差。**随机变量**$X$是给每个结果$\omega$指定一个实数$X(\omega)$的规则。它的概率行为由一个函数概括。

::: definition 分布与密度 {#def-cdf-pdf}
随机变量$X$的**累积分布函数**（CDF）为

$$
F_X(x) = \Prob(X \le x), \qquad x\in\R .
$$

它单调不减、右连续，从$F_X(-\infty) = 0$变到$F_X(\infty) = 1$。若$X$只取值$x_1, x_2, \ldots$，则它是**离散的**，其**概率质量函数**（PMF）为$p_X(x_k) = \Prob(X = x_k)$。若$F_X$可导，则$X$是**连续的**，其**概率密度函数**（PDF）为

$$
f_X(x) = \deriv{F_X}{x}, \qquad \Prob(a < X \le b) = \int_a^b f_X(x)\,\dd x, \qquad \int_{-\infty}^\infty f_X(x)\,\dd x = 1 .
$$ {#eq-pdf}
:::

密度不是概率：$f_X(x)\,\dd x$是$X$落在小区间$(x, x+\dd x]$中的概率，$f_X$的单位是$1/x$的单位（对电压而言是每伏）。密度可以超过1，概率则不能。既有密度又有点质量的混合型随机变量也会出现——用噪声驱动的半波整流器的输出恰好有一半时间为$0$——处理方法是允许密度中出现冲激$\delta(x - x_k)$，正如[[signals-systems/fourier-transform]]的频谱中出现冲激一样。

下列分布在电气工程中一再出现。它们的性质在[离散型随机变量](/a/maths/lesson.php?c=probability&l=discrete-random-variables)和[连续型随机变量](/a/maths/lesson.php?c=probability&l=continuous-random-variables)中推导。

| 分布 | PMF或PDF | 均值 | 方差 | 出现场合 |
|---|---|---|---|---|
| 伯努利分布$(p)$ | $\Prob(X=1) = p$，$\Prob(X=0) = 1-p$ | $p$ | $p(1-p)$ | 一个比特是否出错 |
| 二项分布$(n, p)$ | $\binom nk p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ | $n$比特分组中的差错数 |
| 泊松分布$(\lambda)$ | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ | 一个时隙内的光子、电子、分组数 |
| 均匀分布$(a, b)$ | $[a, b]$上为$1/(b-a)$ | $(a+b)/2$ | $(b-a)^2/12$ | 量化误差、随机相位 |
| 指数分布$(\lambda)$ | $\lambda e^{-\lambda x}$，$x\ge0$ | $1/\lambda$ | $1/\lambda^2$ | 泊松事件之间的时间间隔、寿命 |
| 高斯分布$\Normal(\mu,\sigma^2)$ | $\frac{1}{\sqrt{2\pi}\sigma}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ | 热噪声、众多效应之和 |
| 瑞利分布$(\sigma)$ | $\frac{r}{\sigma^2}e^{-r^2/2\sigma^2}$，$r\ge0$ | $\sigma\sqrt{\pi/2}$ | $(2-\pi/2)\sigma^2$ | 窄带噪声的包络、衰落 |

## 数学期望、功率与高斯分布

::: definition 数学期望与矩 {#def-moments}
$X$的**期望值**或**均值**为

$$
\E[X] = \int_{-\infty}^\infty x\,f_X(x)\,\dd x \quad\text{或}\quad \E[X] = \sum_k x_k\,p_X(x_k),
$$

更一般地，对任意函数$g$有$\E[g(X)] = \int g(x)f_X(x)\,\dd x$。**均方值**为$\E[X^2]$，**方差**为$\Var(X) = \sigma_X^2 = \E[(X - \mu_X)^2]$，其中$\mu_X = \E[X]$，**标准差**为$\sigma_X$。把平方展开，

$$
\E[X^2] = \sigma_X^2 + \mu_X^2 .
$$ {#eq-power-split}
:::

恒等式[[#eq-power-split]]是每个工程师都熟知的一个关于信号的事实的概率形式。若$X$是$1\,\Omega$电阻两端电压的值，则$\mu_X$是它的**直流值**，$\E[X^2]$是它的**总平均功率**，$\mu_X^2$是**直流功率**，$\sigma_X^2$是**交流功率**；$\sqrt{\E[X^2]}$是有效值，$\sigma_X$是起伏部分的有效值。零均值噪声电压的有效值等于其标准差，这就是为什么对噪声而言“$\sigma$”与“有效值”可以互换使用。

数学期望是线性的：对任意随机变量，不论独立与否，都有$\E[aX + bY + c] = a\E[X] + b\E[Y] + c$。方差不是线性的：$\Var(aX + c) = a^2\Var(X)$，而和的方差涉及各项之间的相关（见下文）。

::: example 量化噪声 {#ex-quantisation}
一个理想的$N$位ADC，输入范围为$\pm V_\mathrm{FS}$，把每个样本舍入到间隔为$\Delta = 2V_\mathrm{FS}/2^N$的$2^N$个电平中最近的一个。把舍入误差$e$建模为$[-\Delta/2, \Delta/2]$上的均匀分布。求其均值和有效值，以及满量程正弦波的信号与量化噪声比。对$N = 12$和$V_\mathrm{FS} = 1\,\mathrm{V}$求值。
::: solution
密度在$[-\Delta/2, \Delta/2]$上为$f_e = 1/\Delta$，关于零对称，所以$\E[e] = 0$，且

$$
\sigma_e^2 = \E[e^2] = \frac1\Delta\int_{-\Delta/2}^{\Delta/2}e^2\,\dd e = \frac{1}{\Delta}\cdot\frac{2}{3}\Bigl(\frac\Delta2\Bigr)^3 = \frac{\Delta^2}{12}.
$$

幅度为$V_\mathrm{FS} = 2^{N-1}\Delta$的满量程正弦波的功率为$V_\mathrm{FS}^2/2 = 2^{2N}\Delta^2/8$，所以

$$
\mathrm{SQNR} = \frac{2^{2N}\Delta^2/8}{\Delta^2/12} = \frac32\,2^{2N}, \qquad 10\log_{10}\mathrm{SQNR} = 6.02N + 1.76\ \mathrm{dB}.
$$

对$N = 12$和$V_\mathrm{FS} = 1\,\mathrm{V}$：$\Delta = 2/4096 = 0.488\,\mathrm{mV}$，$\sigma_e = \Delta/\sqrt{12} = 0.141\,\mathrm{mV}$有效值，$\mathrm{SQNR} = 74.0\,\mathrm{dB}$。一个固定随机种子、对$200\,000$个均匀分布输入取整的仿真给出的误差有效值为$0.14099\,\mathrm{mV}$，而预测值为$0.14095\,\mathrm{mV}$。当信号变化频繁、跨越许多电平时，均匀模型很好；对于小信号或缓慢变化的信号，误差与信号强相关，均匀模型就失效了（见[[electronics-2/data-converters]]）。
:::
:::

### 高斯分布与Q函数

高斯（或正态）分布之所以特殊，有两个原因。在物理上，由大量微小的独立贡献相加而成的噪声——电子的热运动、众多光子的到达——根据**中心极限定理**是高斯的（[极限定理](/a/maths/lesson.php?c=probability&l=limit-theorems)）。在数学上，高斯分布在每一种线性运算下都保持为高斯分布，因此滤波后的高斯噪声仍是高斯的（[[random-signals/gaussian-noise]]）。

::: widget clt
dist: uniform
n: 4
samples: 4000
caption: 每个样本是$n$个独立均匀随机变量的均值——可以设想为$n$个独立的噪声贡献相加。在$n = 4$时，直方图就已很难与高斯曲线区分；试试偏斜总体和双峰总体，看看它们需要多少项。这就是为什么由约$10^{20}$个电子的运动构成的电阻噪声能以很高的精度服从高斯分布。
:::

高斯分布的CDF没有封闭形式。工程师用**Q函数**表示尾部概率。

::: definition Q函数 {#def-q}
对标准高斯随机变量$Z \sim \Normal(0, 1)$，

$$
Q(x) = \Prob(Z > x) = \frac{1}{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}\,\dd u = \tfrac12\operatorname{erfc}\bigl(x/\sqrt2\bigr).
$$ {#eq-q}

若$X\sim\Normal(\mu,\sigma^2)$，则$(X-\mu)/\sigma \sim \Normal(0,1)$，所以$\Prob(X > x) = Q\bigl((x - \mu)/\sigma\bigr)$。此外$Q(-x) = 1 - Q(x)$，并且对$x > 0$有界$\dfrac{x}{1+x^2}\dfrac{e^{-x^2/2}}{\sqrt{2\pi}} < Q(x) < \dfrac{e^{-x^2/2}}{x\sqrt{2\pi}}$，所以$Q(x)$像$e^{-x^2/2}$那样下降。
:::

| $x$ | $1$ | $2$ | $3$ | $4$ | $4.75$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $Q(x)$ | $0.159$ | $0.0228$ | $1.35\times10^{-3}$ | $3.17\times10^{-5}$ | $1.0\times10^{-6}$ | $2.87\times10^{-7}$ | $9.87\times10^{-10}$ |

尾部的极端陡峭是关于高斯噪声最重要的实际事实。从$4\sigma$到$6\sigma$——幅度上相差$1.5$倍，即$3.5\,\mathrm{dB}$——使超过门限的概率降低三万倍。

::: widget distribution
dist: normal
params: mu=0, sigma=1
a: 2
b: 6
caption: 阴影面积是标准高斯分布的$\Prob(2 < Z \le 6) \approx Q(2)$。把$a$从$1$移到$4$，观察尾部概率从$0.16$骤降到$3\times10^{-5}$；改变$\sigma$，可以看到只有门限与$\sigma$之比才起作用。
:::

::: example 设计门限接收机 {#ex-threshold-design}
一条基带链路对1发送$+A$，对0发送$-A$，两者等可能。接收机对信号加上有效值为$\sigma = 10\,\mathrm{mV}$的零均值高斯噪声进行采样，若样本为正则判为“1”。多大的幅度$A$能使误比特概率为$10^{-6}$？若$A$减半，差错概率变为多少？
::: solution
若发送1，样本为$X = A + N$，其中$N\sim\Normal(0,\sigma^2)$；当$X < 0$即$N < -A$时发生差错。由对称性$\Prob(N < -A) = Q(A/\sigma)$，发送0时情况相同，所以

$$
P_e = \tfrac12 Q(A/\sigma) + \tfrac12 Q(A/\sigma) = Q(A/\sigma).
$$

我们需要$Q(A/\sigma) = 10^{-6}$，（对[[#eq-q]]用二分法，或查表）得$A/\sigma = 4.753$。因此$A = 4.753\times10\,\mathrm{mV} = 47.5\,\mathrm{mV}$。

幅度减半给出$A/\sigma = 2.377$和$P_e = Q(2.377) = 8.7\times10^{-3}$：信号损失$6\,\mathrm{dB}$使误码率升高近一万倍。每一台数字接收机都工作在这条陡峭的曲线上；[[random-signals/optimal-filtering]]说明如何使$A/\sigma$尽可能大。
:::
:::

::: warning σ是有效值，不是峰值
高斯噪声没有峰值：任何电平最终都会被超过。数据手册给出“峰峰值噪声”时，指的是一个很少被超过的范围，通常为$6.6\sigma$（$\pm3.3\sigma$，有$0.1\,\%$的时间被超过）。不要把峰峰值代入$Q(A/\sigma)$；要先把它换算成有效值。
:::

::: quiz
某传感器的输出服从高斯分布，均值为$2.0\,\mathrm{V}$，标准差为$0.1\,\mathrm{V}$。读数超过$2.3\,\mathrm{V}$的概率是多少？
- [ ] $0.3$
- [ ] $Q(0.3) \approx 0.38$
- [x] $Q(3) \approx 1.35\times10^{-3}$
- [ ] $Q(23)$，基本为零
::: solution
标准化：$\Prob(X > 2.3) = Q\bigl((2.3 - 2.0)/0.1\bigr) = Q(3) = 1.35\times10^{-3}$。$Q$的自变量是以标准差而不是以伏特计量的、到均值的距离。
:::
:::

## 两个随机变量

信号及叠加在它上面的噪声、电缆两端的电压、解调器的同相与正交输出：工程问题通常同时涉及几个随机量，而有意思的问题在于它们如何相互关联。

::: definition 联合分布、独立性与相关 {#def-joint}
两个连续随机变量的**联合密度**$f_{XY}(x, y)$对平面上任意区域$D$给出$\Prob\bigl((X, Y)\in D\bigr) = \iint_D f_{XY}\,\dd x\,\dd y$。**边缘**密度为$f_X(x) = \int f_{XY}(x, y)\,\dd y$和$f_Y(y) = \int f_{XY}(x,y)\,\dd x$。若对所有$x, y$都有$f_{XY}(x, y) = f_X(x)f_Y(y)$，则$X$与$Y$**相互独立**。$X$与$Y$的**相关**为$\E[XY]$；它们的**协方差**和**相关系数**为

$$
\Cov(X, Y) = \E\bigl[(X - \mu_X)(Y - \mu_Y)\bigr] = \E[XY] - \mu_X\mu_Y, \qquad \rho_{XY} = \frac{\Cov(X, Y)}{\sigma_X\sigma_Y}.
$$ {#eq-cov}

若$\Cov(X, Y) = 0$，则称$X$与$Y$**不相关**；若$\E[XY] = 0$，则称它们**正交**。
:::

相关系数总满足$-1\le\rho_{XY}\le1$（对中心化的变量应用柯西–施瓦茨不等式$\abs{\E[UV]}^2 \le \E[U^2]\E[V^2]$），且$\abs{\rho} = 1$当且仅当$Y$是$X$的线性函数。它只度量**线性**相依性。独立蕴涵不相关，因为$\E[XY] = \iint xy f_X(x)f_Y(y)\,\dd x\,\dd y = \E[X]\E[Y]$，但反之不然：若$X$在$[-1, 1]$上均匀分布而$Y = X^2$，则$Y$完全由$X$决定，然而$\Cov(X, Y) = \E[X^3] - \E[X]\E[X^2] = 0$。对联合高斯变量——且只在这类特殊情形下——不相关确实蕴涵独立。

注意术语：在信号处理中，“相关”指未归一化的$\E[XY]$，对零均值变量它等于协方差。接下来两章正是建立在这类相关之上，构建整个随机信号理论。

::: quiz
$X$是一个零均值噪声电压，其密度关于零对称，$Y = \abs{X}$是理想全波整流器的输出。下列哪个说法正确？
- [ ] $X$与$Y$相互独立，因为$\Cov(X, Y) = 0$。
- [x] $X$与$Y$不相关，但不独立。
- [ ] $X$与$Y$正相关，因为$Y$随$\abs{X}$增大。
- [ ] $\rho_{XY} = 1$，因为$Y$是$X$的函数。
::: solution
$\Cov(X, Y) = \E[X\abs{X}] - \E[X]\E[\abs{X}] = 0 - 0$，因为$x\abs{x}$是奇函数而密度是偶函数。所以它们不相关。但知道$X$就完全确定了$Y$，所以它们肯定不独立。相关系数为$\pm1$要求**线性**关系，而$\abs{x}$不是线性的。
:::
:::

::: theorem 随机变量之和 {#thm-sum}
对任意随机变量$X$和$Y$，

$$
\Var(X + Y) = \Var(X) + \Var(Y) + 2\Cov(X, Y).
$$ {#eq-var-sum}

若$X$与$Y$不相关，它们的方差相加。若它们相互独立，则$Z = X + Y$的密度是它们密度的卷积：

$$
f_Z(z) = \int_{-\infty}^{\infty}f_X(x)\,f_Y(z - x)\,\dd x .
$$ {#eq-pdf-conv}
:::

::: proof
记$\tilde X = X - \mu_X$，$\tilde Y = Y - \mu_Y$。则$\Var(X + Y) = \E[(\tilde X + \tilde Y)^2] = \E[\tilde X^2] + \E[\tilde Y^2] + 2\E[\tilde X\tilde Y]$，这就是[[#eq-var-sum]]。对于密度，由独立性，$F_Z(z) = \Prob(X + Y \le z) = \int f_X(x)\Bigl[\int_{-\infty}^{z - x}f_Y(y)\,\dd y\Bigr]\dd x$；在积分号下对$z$求导即得[[#eq-pdf-conv]]。
:::

这个定理就是“独立噪声源按功率相加”（[[electronics-2/electronic-noise]]）的原因：功率就是方差，而对不相关的源，交叉项为零。卷积公式形象地解释了中心极限定理：两个均匀密度卷积得到三角形，再卷积一次得到分段二次函数，反复卷积会把任何形状平滑成高斯形状。

::: example 信号加独立噪声 {#ex-signal-noise}
均值为$0$、有效值为$3\,\mathrm{mV}$的传感器信号$S$以$X = S + N$的形式被观测，其中噪声$N$与$S$独立，均值为零，有效值为$4\,\mathrm{mV}$。求$X$的有效值以及$X$与$S$之间的相关系数。
::: solution
由[[#thm-sum]]并利用$\Cov(S, N) = 0$，$\sigma_X^2 = 9 + 16 = 25\,\mathrm{mV^2}$，所以$\sigma_X = 5\,\mathrm{mV}$有效值（而不是$3 + 4 = 7\,\mathrm{mV}$）。协方差为

$$
\Cov(X, S) = \E[(S + N)S] = \E[S^2] + \E[NS] = 9\,\mathrm{mV^2} + 0,
$$

所以$\rho_{XS} = 9/(5\times3) = 0.6$。一般地，$\rho_{XS} = \sigma_S/\sqrt{\sigma_S^2 + \sigma_N^2} = \sqrt{\mathrm{SNR}/(1 + \mathrm{SNR})}$，其中$\mathrm{SNR} = \sigma_S^2/\sigma_N^2$：与纯净信号的相关程度是信噪比的一种度量。
:::
:::

### 联合高斯变量与随机向量

变量很多时，我们把它们排成列向量$\mathbf{X} = [X_1, \ldots, X_n]\T$，其**均值向量**为$\boldsymbol\mu = \E[\mathbf X]$，**协方差矩阵**为$\mathbf{C} = \E\bigl[(\mathbf X - \boldsymbol\mu)(\mathbf X - \boldsymbol\mu)\T\bigr]$，其$(i,k)$元为$\Cov(X_i, X_k)$。协方差矩阵是对称半正定的，因为对每个向量$\mathbf a$都有$\mathbf a\T\mathbf C\mathbf a = \Var(\mathbf a\T\mathbf X) \ge 0$。

::: definition 联合高斯随机向量 {#def-gauss-vector}
若

$$
f_{\mathbf X}(\mathbf x) = \frac{1}{(2\pi)^{n/2}\sqrt{\det\mathbf C}}\exp\Bigl(-\tfrac12(\mathbf x - \boldsymbol\mu)\T\mathbf C^{-1}(\mathbf x - \boldsymbol\mu)\Bigr),
$$ {#eq-gauss-vector}

则称$\mathbf X$是均值为$\boldsymbol\mu$、协方差为非奇异矩阵$\mathbf C$的**联合高斯**随机向量，记作$\mathbf X\sim\Normal(\boldsymbol\mu, \mathbf C)$。等价地，每个线性组合$\mathbf a\T\mathbf X$都是（标量）高斯随机变量。
:::

::: theorem 高斯向量的线性变换 {#thm-linear-gauss}
若$\mathbf X\sim\Normal(\boldsymbol\mu, \mathbf C)$，且对矩阵$\mathbf A$和向量$\mathbf b$有$\mathbf Y = \mathbf A\mathbf X + \mathbf b$，则$\mathbf Y$是联合高斯的，且

$$
\E[\mathbf Y] = \mathbf A\boldsymbol\mu + \mathbf b, \qquad \mathbf C_{\mathbf Y} = \mathbf A\mathbf C\mathbf A\T .
$$ {#eq-linear-cov}

特别地，不相关的联合高斯变量是相互独立的。
:::

::: proof
由数学期望的线性性得到均值。对协方差，$\mathbf Y - \E[\mathbf Y] = \mathbf A(\mathbf X - \boldsymbol\mu)$，所以$\mathbf C_{\mathbf Y} = \E[\mathbf A(\mathbf X-\boldsymbol\mu)(\mathbf X-\boldsymbol\mu)\T\mathbf A\T] = \mathbf A\mathbf C\mathbf A\T$。$\mathbf Y$的任一线性组合都是$\mathbf a\T\mathbf A\mathbf X + \mathbf a\T\mathbf b$，即$\mathbf X$的一个线性组合加上一个常数，因而是高斯的；所以由[[#def-gauss-vector]]的第二种形式，$\mathbf Y$是联合高斯的。最后，若$\mathbf C$是对角矩阵，则$\mathbf C^{-1}$也是对角矩阵，[[#eq-gauss-vector]]中的二次型是平方和，于是指数因子分解为一维高斯密度的乘积：各分量相互独立。
:::

规则$\mathbf C_{\mathbf Y} = \mathbf A\mathbf C\mathbf A\T$对**任意**随机向量都成立，无论是否高斯；高斯分布的特殊之处在于均值和协方差决定了整个分布。这就是为什么二阶统计量——均值与相关——是高斯噪声的完整描述，也是本课程集中讨论它们的原因。

## 随机变量的函数

信号要通过非线性器件：整流器、平方器（功率计）、限幅器、包络检波器、模数转换器。若$Y = g(X)$且已知$f_X$，$f_Y$是什么？

::: theorem 随机变量函数的密度 {#thm-transform}
设$Y = g(X)$，其中$g$可导，并设对给定的$y$，方程$g(x) = y$有有限个根$x_1, \ldots, x_m$，且$g'(x_k) \neq 0$。则

$$
f_Y(y) = \sum_{k=1}^m\frac{f_X(x_k)}{\abs{g'(x_k)}} .
$$ {#eq-transform}

若$g(x) = y$无根，则$f_Y(y) = 0$。
:::

::: proof
对小的$\dd y > 0$，事件$y < Y \le y + \dd y$发生当且仅当$X$位于各根$x_k$附近、被$g$映射到$(y, y + \dd y]$上的某个小区间中。在$x_k$附近，$g(x) \approx y + g'(x_k)(x - x_k)$，所以该区间长度为$\dd y/\abs{g'(x_k)}$，概率为$f_X(x_k)\,\dd y/\abs{g'(x_k)}$。对小的$\dd y$这些区间互不相交，所以概率相加：$f_Y(y)\,\dd y = \sum_k f_X(x_k)\,\dd y/\abs{g'(x_k)}$。
:::

因子$1/\abs{g'}$有清楚的含义：器件特性陡峭之处把概率稀疏地摊到许多输出值上，平坦之处则把概率堆积起来。斜率为零的平坦区域，例如削波限幅器，会在$f_Y$中产生点质量。

::: example 随机相位正弦波 {#ex-arcsine}
在一个与正弦波$A\cos\Theta$相位无关的时刻对它采样，因而$\Theta$在$[0, 2\pi)$上均匀分布。求样本$Y = A\cos\Theta$的密度及其均值和均方值。
::: solution
对$\abs{y} < A$，方程$A\cos\theta = y$在$[0, 2\pi)$中有两个根$\theta_{1,2} = \pm\arccos(y/A)$（模$2\pi$），在每个根处$\abs{g'(\theta)} = \abs{A\sin\theta} = \sqrt{A^2 - y^2}$。由$f_\Theta = 1/(2\pi)$，[[#eq-transform]]给出

$$
f_Y(y) = 2\cdot\frac{1/(2\pi)}{\sqrt{A^2 - y^2}} = \frac{1}{\pi\sqrt{A^2 - y^2}}, \qquad \abs{y} < A,
$$

而当$\abs{y} > A$时$f_Y = 0$。这个**反正弦密度**在$\pm A$处为无穷大：正弦波的大部分时间都处在峰值附近，在那里它瞬时静止。由对称性$\E[Y] = 0$，且

$$
\E[Y^2] = \E[A^2\cos^2\Theta] = \frac{A^2}{2\pi}\int_0^{2\pi}\cos^2\theta\,\dd\theta = \frac{A^2}{2},
$$

这就是熟悉的正弦波平均功率。直接由$\Theta$而不是由$f_Y$计算$\E[Y^2]$，是规则$\E[g(X)] = \int g(x)f_X(x)\,\dd x$的一个实例，该规则从不需要$g(X)$的密度。
:::
:::

::: widget plot
f: if(abs(x) < A, 1/(pi*sqrt(A^2 - x^2)), 0); exp(-x^2/A^2)/(sqrt(pi)*A)
x: -3, 3
y: 0, 1.5
sliders: A=1:0.3:2.5:0.1
labels: \text{正弦波，幅度 } A; \text{相同功率的高斯分布}
caption: 幅度为$A$的随机相位正弦波样本的密度（反正弦律）与具有相同平均功率$A^2/2$的高斯密度的对比。二者有效值相同，但正弦波从不超过$A$，且大部分时间处在$\pm A$附近，而高斯分布集中在零附近，其细长的尾部延伸到远超过$A$的地方。样本的直方图一眼就能把正弦波与噪声区分开。
:::

### 两个变量：瑞利包络

对于两个变量的函数$(U, V) = \mathbf g(X, Y)$，若映射是一一对应且光滑的，用面积代替长度作同样的论证，得到$f_{UV}(u, v) = f_{XY}(x, y)/\abs{J}$，其中$J$是在原像处取值的雅可比行列式$\partial(u, v)/\partial(x, y)$（见[联合分布](/a/maths/lesson.php?c=probability&l=joint-distributions)）。下面是它在通信中最重要的应用。

::: example 两个高斯分量的包络 {#ex-rayleigh}
无线电接收机中的窄带噪声信号可以写成$X\cos\omega_ct - Y\sin\omega_ct$，其中$X$和$Y$是相互独立的$\Normal(0,\sigma^2)$随机变量（[[random-signals/gaussian-noise]]）。求包络$R = \sqrt{X^2 + Y^2}$和相位$\Phi = \operatorname{atan2}(Y, X)$的密度、$R$的均值，以及$R$超过$3\sigma$的概率。
::: solution
联合密度为$f_{XY} = \frac{1}{2\pi\sigma^2}e^{-(x^2+y^2)/2\sigma^2}$。换成极坐标$x = r\cos\phi$，$y = r\sin\phi$；面积元$\dd x\,\dd y = r\,\dd r\,\dd\phi$，所以

$$
f_{R\Phi}(r, \phi) = \frac{r}{2\pi\sigma^2}e^{-r^2/2\sigma^2}, \qquad r \ge 0,\ -\pi < \phi \le \pi .
$$

它可以分解：$\Phi$在$(-\pi, \pi]$上均匀分布，与$R$独立，而$R$具有**瑞利密度**

$$
f_R(r) = \frac{r}{\sigma^2}e^{-r^2/2\sigma^2}, \qquad r\ge 0 .
$$ {#eq-rayleigh}

其均值为$\E[R] = \int_0^\infty \frac{r^2}{\sigma^2}e^{-r^2/2\sigma^2}\,\dd r = \sigma\sqrt{\pi/2} = 1.253\sigma$，且$\E[R^2] = \E[X^2] + \E[Y^2] = 2\sigma^2$。尾部为

$$
\Prob(R > r) = \int_r^\infty f_R\,\dd r' = e^{-r^2/2\sigma^2}, \qquad \Prob(R > 3\sigma) = e^{-4.5} = 0.0111 .
$$

用Python的`random.gauss`、种子$2$、$200\,000$对样本和$\sigma = 1$进行的仿真，输出的包络均值为$1.2530$（理论值$1.2533$），均方值为$1.9970$（理论值$2$），$\Prob(R > 3) = 0.01101$（理论值$0.01111$）。注意包络超过$3\sigma$的频率约为单个高斯分量超过$3\sigma$的四倍（对$\abs{X} > 3\sigma$，$2Q(3) = 0.0027$）。
:::
:::

::: remark 莱斯分布与衰落
若在窄带噪声上叠加一个幅度为$A$的正弦波，包络就服从**莱斯**（Rice）密度：当$A\to0$时它趋于瑞利密度，当$A/\sigma\to\infty$时它趋于均值为$A$的高斯密度。同样这两种密度也描述了经由许多散射路径到达的无线电信号的幅度，分别对应没有（瑞利）或有（莱斯）直射视距路径的情形；见[[communication-systems/wireless-communication]]。
:::

::: application 分布在哪里起作用
功率和有效值只取决于二阶矩，但许多实际限制取决于整个分布。信号的**峰值因数**（峰值/有效值）决定了放大器或转换器需要多少余量：正弦波为$\sqrt2$，类高斯信号（如OFDM无线电波形或音频节目素材）约为$3.3$–$4$。在$3.3\sigma$处对这样的信号削波会使$0.1\,\%$的样本失真；Wi-Fi和LTE发射机中所用的功率放大器“回退”正是高斯尾部的直接后果。
:::

::: history
概率论始于1654年布莱兹·帕斯卡（Blaise Pascal）与皮埃尔·德·费马（Pierre de Fermat）之间关于机会游戏的通信。亚伯拉罕·棣莫弗（Abraham de Moivre）于1733年作为二项分布的近似发现了正态曲线；卡尔·弗里德里希·高斯（Carl Friedrich Gauss）于1809年把它推导为天文观测的误差规律，皮埃尔-西蒙·拉普拉斯（Pierre-Simon Laplace）于1810年证明了中心极限定理的一种一般形式。瑞利勋爵（Lord Rayleigh）于1880年在研究许多随机相位声振动的合成时，得到了以他命名的分布。如今普遍采用的公理化基础由安德烈·柯尔莫哥洛夫（Andrey Kolmogorov）于1933年给出。斯蒂芬·O·赖斯（Stephen O. Rice）在《贝尔系统技术杂志》（*Bell System Technical Journal*，1944–45）上发表的长篇论文《随机噪声的数学分析》（*Mathematical Analysis of Random Noise*）把这些工具用于电噪声，至今仍是该领域的经典。
:::

## 后续内容

随机变量描述单次测量。噪声波形是不可数多个随机变量构成的族，每个时刻一个，而不同时刻取值之间的关系——[[#def-joint]]中的相关——承载着关于其频谱的信息。[[random-signals/random-processes]]使这一点精确化，[[random-signals/correlation-spectra]]把相关函数变为功率谱密度，[[random-signals/estimation-kalman]]则利用联合高斯向量和[[#thm-linear-gauss]]从含噪测量中估计信号。Q函数将在[[communication-systems/optimal-detection]]和[[communication-systems/digital-modulation]]的每一个误码率计算中再次出现。

::: summary
- 概率是长期相对频率；贝叶斯公式（[[#thm-bayes]]）把信道的前向概率变为接收机所需的后向概率。
- 随机变量由其CDF和PDF（或PMF）描述；密度的单位是$1/x$的单位，只有$f_X\,\dd x$才是概率。
- 均值$=$直流值，均方值$=$总功率，方差$=$交流功率：$\E[X^2] = \sigma_X^2 + \mu_X^2$。均匀量化误差的方差为$\Delta^2/12$，由此得到$6.02N + 1.76\,\mathrm{dB}$。
- 高斯尾部概率为$Q\bigl((x-\mu)/\sigma\bigr)$；$Q$像$e^{-x^2/2}$那样下降，所以误码率对幅度与$\sigma$之比极其敏感。
- 协方差和相关系数度量线性相依性；不相关时方差相加，独立时密度卷积。
- 线性映射把$\Normal(\boldsymbol\mu, \mathbf C)$变为$\Normal(\mathbf A\boldsymbol\mu + \mathbf b, \mathbf A\mathbf C\mathbf A\T)$；对高斯变量，不相关即意味着独立。
- 经过器件$Y = g(X)$后，$f_Y = \sum f_X(x_k)/\abs{g'(x_k)}$；随机相位正弦波具有反正弦密度，两个独立高斯分量的包络服从瑞利分布。
:::

## 习题

::: exercise 均匀分布电压的矩 {level=1 check="1/3"}
电压$X$在$0$与$2\,\mathrm{V}$之间均匀分布。求它的均值、均方值和方差（单位为$\mathrm{V^2}$）。
::: solution
$\E[X] = 1\,\mathrm{V}$。$\E[X^2] = \frac12\int_0^2x^2\,\dd x = \frac{8}{6} = \frac43\,\mathrm{V^2}$。由[[#eq-power-split]]，$\Var(X) = \frac43 - 1 = \frac13\,\mathrm{V^2}$，与$(b-a)^2/12 = 4/12$一致。在$1\,\Omega$电阻上，直流功率为$1\,\mathrm{W}$，交流功率为$\frac13\,\mathrm{W}$。
:::
:::

::: exercise 超过噪声门限 {level=1 check="0.0026997961"}
零均值高斯噪声的有效值为$2\,\mathrm{mV}$。一个样本的绝对值大于$6\,\mathrm{mV}$的概率是多少？
::: solution
$\Prob(\abs{N} > 6\,\mathrm{mV}) = 2Q(6/2) = 2Q(3) = 2\times1.3499\times10^{-3} = 2.70\times10^{-3}$。
:::
:::

::: exercise 光子计数 {level=1 check="exp(-4)"}
一个光电二极管每个比特间隔平均接收$4$个光子，光子数服从泊松分布。一个间隔内没有光子到达（从而发送的1被读成0）的概率是多少？
::: solution
$\Prob(K = 0) = e^{-\lambda}\lambda^0/0! = e^{-4} = 0.0183$。即使电子线路是完美的，光接收机每比特也需要最少数目的光子；若仅由这一机制就要求差错概率为$10^{-9}$，则需$\lambda = 9\ln10 \approx 20.7$个光子（“量子极限”）。
:::
:::

::: exercise 噪声更大的信道 {level=2 check="0.95/(0.95+0.08)"}
在[[#ex-binary-channel]]的信道中，设0和1等可能，0以概率$0.08$变为1，1以概率$0.05$变为0。求收到的1是作为1发送的概率。
::: solution
$\Prob(R_1) = 0.5\times0.08 + 0.5\times0.95 = 0.515$，且$\Prob(S_1\mid R_1) = 0.475/0.515 = 0.922$（两个$0.5$约去，得$0.95/1.03$）。
:::
:::

::: exercise 平方律检波器 {level=2}
功率计对其输入取平方：$Y = X^2$，其中$X \sim \Normal(0, \sigma^2)$。求$Y$的密度、均值和方差。$Y$的起伏有效值与其均值之比是多少？
::: hint
用[[#thm-transform]]，有两个根$\pm\sqrt y$。求方差需要$\E[X^4] = 3\sigma^4$。
:::
::: solution
对$y > 0$，根为$x = \pm\sqrt y$，且$\abs{g'(x)} = 2\sqrt y$。所以

$$
f_Y(y) = 2\cdot\frac{1}{\sqrt{2\pi}\sigma}e^{-y/2\sigma^2}\cdot\frac{1}{2\sqrt y} = \frac{1}{\sigma\sqrt{2\pi y}}e^{-y/2\sigma^2}, \qquad y > 0,
$$

这是以$\sigma^2$缩放的自由度为一的卡方密度。$\E[Y] = \sigma^2$，$\E[Y^2] = \E[X^4] = 3\sigma^4$，所以$\Var(Y) = 2\sigma^4$，比值为$\sqrt2\sigma^2/\sigma^2 = \sqrt2$。单个平方样本是很差的功率估计；功率计必须对许多独立样本求平均，起伏按$1/\sqrt{n}$下降（[[random-signals/random-processes]]）。
:::
:::

::: exercise 线性变换的协方差 {level=2}
两个相互独立的零均值噪声电压$X_1$、$X_2$的方差分别为$1\,\mathrm{mV^2}$和$4\,\mathrm{mV^2}$。差分放大器构成$Y_1 = X_1 + X_2$和$Y_2 = X_1 - X_2$。求$(Y_1, Y_2)$的协方差矩阵和相关系数。若各$X_i$是高斯的，$Y_1$与$Y_2$是否独立？
::: solution
取$\mathbf A = \begin{bmatrix}1&1\\1&-1\end{bmatrix}$和$\mathbf C = \diag(1, 4)$，[[#eq-linear-cov]]给出

$$
\mathbf C_{\mathbf Y} = \mathbf A\mathbf C\mathbf A\T = \begin{bmatrix}5 & -3\\ -3 & 5\end{bmatrix}\,\mathrm{mV^2},
$$

所以$\rho = -3/5 = -0.6$。它们是相关的，因而不独立。（若两个方差相等，$Y_1$与$Y_2$将不相关，而由于它们是联合高斯的，因而相互独立。）
:::
:::

::: exercise 半波整流器 {level=2 check="1/(2*sqrt(2*pi))"}
单位方差的零均值高斯噪声$X$驱动一个理想半波整流器，$Y = \max(X, 0)$。求$\Prob(Y = 0)$、$\E[Y]$（直流输出，即需要填入的数）和$\E[Y^2]$。
::: solution
$\Prob(Y = 0) = \Prob(X \le 0) = \tfrac12$：输出密度有一个点质量$\tfrac12\delta(y)$，再加上$y > 0$部分的高斯密度。$\E[Y] = \int_0^\infty x\frac{e^{-x^2/2}}{\sqrt{2\pi}}\,\dd x = \frac{1}{\sqrt{2\pi}} = 0.399$。功率被去掉一半：$\E[Y^2] = \int_0^\infty x^2\frac{e^{-x^2/2}}{\sqrt{2\pi}}\dd x = \tfrac12$。输出的方差为$\tfrac12 - \tfrac{1}{2\pi} = 0.341$。
:::
:::

::: exercise 先验概率不等时的最佳门限 {level=3}
在[[#ex-threshold-design]]中，设0（以$-A$发送）的先验概率为$P_0$，1（以$+A$发送）的先验概率为$P_1 = 1 - P_0$。若样本超过门限$t$，接收机判为1。(a) 把差错概率写成$t$的函数。(b) 证明它在$t^* = \dfrac{\sigma^2}{2A}\ln\dfrac{P_0}{P_1}$处取最小值。(c) 对$A = 1\,\mathrm{V}$、$\sigma = 0.5\,\mathrm{V}$、$P_0 = 0.8$求$t^*$和$P_e$，并与$t = 0$比较。
::: hint
利用$\dfrac{\dd}{\dd x}Q(x) = -\dfrac{1}{\sqrt{2\pi}}e^{-x^2/2}$求导。
:::
::: solution
(a) 当发送$-A$且$-A + N > t$，或发送$+A$且$A + N < t$时发生差错：

$$
P_e(t) = P_0\,Q\Bigl(\frac{t + A}{\sigma}\Bigr) + P_1\,Q\Bigl(\frac{A - t}{\sigma}\Bigr).
$$

(b) 令导数为零，

$$
-\frac{P_0}{\sigma\sqrt{2\pi}}e^{-(t+A)^2/2\sigma^2} + \frac{P_1}{\sigma\sqrt{2\pi}}e^{-(A-t)^2/2\sigma^2} = 0 \;\Longrightarrow\; \ln\frac{P_0}{P_1} = \frac{(t+A)^2 - (A-t)^2}{2\sigma^2} = \frac{2At}{\sigma^2},
$$

所以$t^* = \sigma^2\ln(P_0/P_1)/(2A)$。门限向可能性较小的符号移动。

(c) $t^* = 0.25\ln4/2 = 0.173\,\mathrm{V}$。于是$P_e = 0.8\,Q(2.347) + 0.2\,Q(1.653) = 0.8\times9.46\times10^{-3} + 0.2\times0.0491 = 0.0174$。取$t = 0$时，$P_e = Q(2) = 0.0228$。最佳门限使误码率降低约四分之一。
:::
:::

::: exercise 选择转换器分辨率 {level=3 check="15"}
一个范围为$\pm1\,\mathrm{V}$的信号带有$50\,\mu\mathrm{V}$有效值的高斯模拟噪声。求最小位数$N$，使量化噪声（按均匀分布建模）的有效值至多为模拟噪声的一半。此时量化使总噪声有效值增加多少？
::: solution
我们需要$\Delta/\sqrt{12} \le 25\,\mu\mathrm{V}$，即$\Delta \le 86.6\,\mu\mathrm{V}$，而$\Delta = 2/2^N$，所以$2^N \ge 23\,094$。由于$2^{14} = 16\,384$而$2^{15} = 32\,768$，故$N = 15$。此时$\Delta = 61.0\,\mu\mathrm{V}$，$\sigma_q = 17.6\,\mu\mathrm{V}$。量化误差与模拟噪声相互独立，所以方差相加（由[[#thm-sum]]）：总噪声为$\sqrt{50^2 + 17.6^2} = 53.0\,\mu\mathrm{V}$，增加了$6\,\%$（约$0.5\,\mathrm{dB}$）。
:::
:::

::: exercise 推导瑞利分布的矩 {level=3}
从[[#eq-rayleigh]]出发，证明$\E[R] = \sigma\sqrt{\pi/2}$，$\E[R^2] = 2\sigma^2$，并求$R$的中位数和最可能值（众数）。某接收机的窄带噪声有$\sigma = 1\,\mu\mathrm{V}$；其包络超过$5\,\mu\mathrm{V}$的概率是多少？
::: solution
令$u = r^2/2\sigma^2$，$\E[R^2] = \int_0^\infty \frac{r^3}{\sigma^2}e^{-r^2/2\sigma^2}\dd r = 2\sigma^2\int_0^\infty ue^{-u}\dd u = 2\sigma^2$。对均值用分部积分：$\E[R] = \int_0^\infty r\cdot\frac{r}{\sigma^2}e^{-r^2/2\sigma^2}\dd r = \bigl[-re^{-r^2/2\sigma^2}\bigr]_0^\infty + \int_0^\infty e^{-r^2/2\sigma^2}\dd r = \sigma\sqrt{\pi/2}$，这里用到了高斯积分$\int_0^\infty e^{-r^2/2\sigma^2}\dd r = \sigma\sqrt{\pi/2}$。中位数满足$e^{-r^2/2\sigma^2} = \tfrac12$：$r = \sigma\sqrt{2\ln2} = 1.177\sigma$。众数在$\deriv{}{r}\bigl(re^{-r^2/2\sigma^2}\bigr) = (1 - r^2/\sigma^2)e^{-r^2/2\sigma^2} = 0$处：$r = \sigma$。最后，$\Prob(R > 5\sigma) = e^{-12.5} = 3.7\times10^{-6}$。
:::
:::
