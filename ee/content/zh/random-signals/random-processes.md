把示波器接到一个电阻上并调高增益：屏幕上是一条参差不齐、永不重复的抖动曲线。一秒钟后再看一次，你会看到另一条不同的抖动曲线，然而任何人都能看出这两条迹线是“同一类”信号，大小相同，纹理相同。以太网电缆上的比特流、麦克风输出的语音、你走在街上时手机信号起伏的功率、光接收机中的光电流，也都是如此。每一个都是我们无法在细节上预测、但其统计特性稳定且可测的波形。

**随机过程**就是这类信号的数学模型。在[[random-signals/probability-for-engineers]]中，随机变量是由机会选出的一个数；随机过程则是由机会选出的一整条**波形**。本章建立相应的语言：可能波形的集合，概括它的均值函数与自相关函数，**平稳性**（统计特性不随时间变化）的概念，以及**遍历性**——这一性质使我们能够从单条长记录中测量集统计量，而单条记录正是工程师所能拥有的全部。这里引入的例子——随机相位正弦波、随机电报信号、随机二进制波形和离散时间白噪声——将贯穿整个课程。

## 集合与样本函数

设想有一大批完全相同的电阻，都处在同一温度下，每个都接到自己的示波器上。每块屏幕显示一条不同的波形。所有可能出现的波形，连同它们出现的概率，构成了**集合**（系综）。

::: definition 随机过程 {#def-process}
**随机过程**$X(t)$是以时间$t$为指标、全都定义在同一概率空间上的一族随机变量。对基础试验的每个结果$\omega$，$t\mapsto X(t, \omega)$是一个普通的时间函数，称为**样本函数**或**实现**$x(t)$；对每个固定时刻$t_1$，$X(t_1)$是一个随机变量。若$t$取遍实数，该过程是**连续时间**的；若$t$取遍整数，则是**离散时间**的，记作$X[n]$。
:::

因此随机过程可以从两个角度看待，两者都不可或缺。

- **在固定时刻横跨集合**（“纵向”）：$X(t_1)$是一个具有密度$f_{X}(x; t_1)$的随机变量，我们可以问它的均值或方差。
- **沿着一个样本函数**（“横向”）：$x(t)$是一个确定性信号，我们可以计算它的时间平均、功率或傅里叶变换。

过程的完整描述需要对每个$n$和每一组时刻给出$X(t_1), X(t_2), \ldots, X(t_n)$的联合分布——即**$n$维分布**。一般说来，这是多得无法处理的信息。幸运的是，对大多数工程问题——信号的功率、它的谱、线性滤波器的输出——一阶和二阶统计量就足够了，而对高斯过程它们就是完整的描述。

::: definition 均值、自相关与自协方差 {#def-mean-acf}
$X(t)$的**均值函数**为$\mu_X(t) = \E[X(t)]$。**自相关函数**和**自协方差函数**为

$$
R_X(t_1, t_2) = \E\bigl[X(t_1)X(t_2)\bigr], \qquad C_X(t_1, t_2) = R_X(t_1, t_2) - \mu_X(t_1)\mu_X(t_2).
$$ {#eq-acf}

对两个过程$X$和$Y$，**互相关**为$R_{XY}(t_1, t_2) = \E[X(t_1)Y(t_2)]$。对复值过程，第二个因子取共轭：$R_X(t_1, t_2) = \E[X(t_1)X^*(t_2)]$。
:::

同一时刻的自相关$R_X(t, t) = \E[X^2(t)]$是时刻$t$的**平均功率**（均方值）。在不同时刻，它度量$t_1$处的值与$t_2$处的值关联的强弱：缓慢变化的过程在相近时刻有$R_X(t_1, t_2)$接近$R_X(t_1, t_1)$，而快速起伏的过程则很快“忘记”它的值。

::: example 随机相位正弦波 {#ex-random-phase}
一个振荡器产生$X(t) = A\cos(\omega_0t + \Theta)$，其中$A$和$\omega_0$固定，相位$\Theta$在$[0, 2\pi)$上均匀分布（我们不知道振荡器是何时开启的）。求均值函数和自相关函数。
::: solution
每个样本函数都是完全普通的正弦波；只有它的相位是随机的。对均值，

$$
\mu_X(t) = \frac{A}{2\pi}\int_0^{2\pi}\cos(\omega_0t + \theta)\,\dd\theta = 0,
$$

因为余弦在$\theta$的一个完整周期上积分为零。对自相关，利用$\cos a\cos b = \tfrac12[\cos(a - b) + \cos(a + b)]$：

$$
R_X(t_1, t_2) = A^2\,\E\bigl[\cos(\omega_0t_1 + \Theta)\cos(\omega_0t_2 + \Theta)\bigr] = \frac{A^2}{2}\cos\omega_0(t_1 - t_2) + \frac{A^2}{2}\E\bigl[\cos(\omega_0(t_1 + t_2) + 2\Theta)\bigr].
$$

最后一个期望同样为零，所以$R_X(t_1, t_2) = \frac{A^2}{2}\cos\omega_0(t_1 - t_2)$。它只依赖于时间差$t_1 - t_2$，在时间差为零处的值就是熟悉的平均功率$A^2/2$。
:::
:::

::: example 随机幅度、固定相位 {#ex-random-amplitude}
现在设$X(t) = A\cos\omega_0t$，其中幅度$A$是均值为$0$、方差为$\sigma^2$的随机变量，相位固定。求$\mu_X$和$R_X$。
::: solution
$\mu_X(t) = \E[A]\cos\omega_0t = 0$，且

$$
R_X(t_1, t_2) = \E[A^2]\cos\omega_0t_1\cos\omega_0t_2 = \frac{\sigma^2}{2}\bigl[\cos\omega_0(t_1 - t_2) + \cos\omega_0(t_1 + t_2)\bigr].
$$

第二项依赖于绝对时间。特别地，平均功率$R_X(t, t) = \sigma^2\cos^2\omega_0t$在过零点$\omega_0t = \pi/2 + k\pi$处为零（所有样本函数共有这些过零点），在峰值处最大。整个集合随时间“呼吸”：它的统计特性在时间平移下不是不变的。
:::
:::

## 平稳性

开头那段中电阻的噪声现在看起来与一小时后看起来一样：它的统计特性不依赖于我们何时去观察。这就是平稳性。

::: definition 严平稳与宽平稳 {#def-stationary}
若一个过程的所有$n$维分布在时间原点平移下不变，即对每个$n$、所有时刻和每个平移量$c$，$(X(t_1), \ldots, X(t_n))$与$(X(t_1 + c), \ldots, X(t_n + c))$具有相同的联合分布，则称该过程是**严平稳**（SSS）的。

若一个过程的均值为常数，且其自相关只依赖于时间差：

$$
\E[X(t)] = \mu_X, \qquad \E\bigl[X(t + \tau)X(t)\bigr] = R_X(\tau) \quad\text{对所有 } t,
$$ {#eq-wss}

则称它是**宽平稳**（WSS，广义平稳）的。变量$\tau$称为**时滞**。若两个过程各自宽平稳，且$R_{XY}(\tau) = \E[X(t + \tau)Y(t)]$只依赖于$\tau$，则称它们是**联合宽平稳**的。
:::

严平稳蕴涵宽平稳（若均方值有限），因为决定$\mu_X$和$R_X$的一维和二维分布在平移下不变。反之一般不成立，但对高斯过程成立，因为高斯过程的分布由均值和自相关决定（[[random-signals/gaussian-noise]]）。实际中，“平稳”几乎总是指宽平稳。[[#ex-random-phase]]的随机相位正弦波是宽平稳的，$R_X(\tau) = \frac{A^2}{2}\cos\omega_0\tau$；[[#ex-random-amplitude]]的随机幅度正弦波则不是。

::: warning 时滞的符号约定
有些书定义$R_X(\tau) = \E[X(t)X(t + \tau)]$，另一些定义为$\E[X(t + \tau)X(t)]$。对实宽平稳过程二者一致，因为$R_X$是偶函数。对互相关则不然：按我们的约定$R_{XY}(\tau) = \E[X(t + \tau)Y(t)]$，且$R_{YX}(\tau) = R_{XY}(-\tau)$。使用来自其他资料的公式之前要核对约定，尤其是[[random-signals/random-signals-lti]]中的输入–输出互相关。
:::

宽平稳过程的自相关绝不是任意函数。它的性质来自它作为乘积平均的定义。

::: theorem 自相关函数的性质 {#thm-acf-props}
设$X(t)$是自相关为$R_X(\tau)$的实宽平稳过程。则

1. $R_X(0) = \E[X^2(t)] \ge 0$是平均功率；
2. $R_X$是偶函数：$R_X(-\tau) = R_X(\tau)$；
3. $R_X$在原点处最大：$\abs{R_X(\tau)} \le R_X(0)$；
4. 若对某个$T \neq 0$有$R_X(T) = R_X(0)$，则$R_X$是以$T$为周期的周期函数，每个样本函数（以概率1）也是如此；
5. $R_X$是**半正定**的：对所有实数$a_1, \ldots, a_n$和时刻$t_1, \ldots, t_n$，$\sum_i\sum_k a_ia_kR_X(t_i - t_k) \ge 0$。

若$X$的均值为$\mu_X$，则$C_X(\tau) = R_X(\tau) - \mu_X^2$；若$X$不含周期分量，则当$\abs\tau\to\infty$时$C_X(\tau) \to 0$，从而$R_X(\infty) = \mu_X^2$是直流功率。
:::

::: proof
(1)就是$\tau = 0$时的定义。(2)：代换$s = t + \tau$，由平稳性，$R_X(-\tau) = \E[X(t - \tau)X(t)] = \E[X(s)X(s + \tau)] = R_X(\tau)$。(3)：平方的期望非负，所以

$$
0 \le \E\bigl[(X(t + \tau) \pm X(t))^2\bigr] = 2R_X(0) \pm 2R_X(\tau),
$$

由此得$-R_X(0)\le R_X(\tau)\le R_X(0)$。(4)：$\E[(X(t + T) - X(t))^2] = 2R_X(0) - 2R_X(T) = 0$，所以对每个$t$以概率1有$X(t + T) = X(t)$，于是$R_X(\tau + T) = \E[X(t + \tau + T)X(t)] = R_X(\tau)$。(5)：$\sum_{i,k}a_ia_kR_X(t_i - t_k) = \E\bigl[\bigl(\sum_ia_iX(t_i)\bigr)^2\bigr] \ge 0$。最后的论断是$C_X$的定义，再加上如下事实：对于不含周期部分的过程，时间上相距很远的值变得不相关（这是一个对物理噪声成立的建模假设）。
:::

性质5看起来很技术性，但它是最要紧的一条：在[[random-signals/correlation-spectra]]中，它变成功率谱密度永不为负这一论断。像$\tau$的矩形脉冲这样的函数是偶函数且在零处取峰值，但它**不是**合法的自相关函数，因为它的傅里叶变换——sinc函数——会取负值。

::: quiz
下列哪个函数可能是实宽平稳过程的自相关$R_X(\tau)$？
- [ ] 对所有$\tau$为$e^{-\tau}$
- [ ] $\sin(\omega_0\tau)$
- [x] $4e^{-3\abs\tau} + 1$
- [ ] $2 - e^{-\abs{\tau}}$
::: solution
$e^{-\tau}$和$\sin\omega_0\tau$不是偶函数。$2 - e^{-\abs\tau}$在$\tau = 0$处等于$1$，而在$\abs{\tau}$很大时趋于$2$，违反了$\abs{R_X(\tau)}\le R_X(0)$。$4e^{-3\abs\tau} + 1$是偶函数，在$\tau = 0$处取峰值，平均功率为$5$，并趋于$1 = \mu_X^2$：这是直流值为$\pm1$、外加功率为$4$的起伏部分的过程。（它的傅里叶变换非负，所以它确实是合法的。）
:::
:::

## 过程举例

### 随机电报信号

许多物理信号在随机时刻于两个电平之间切换：MOSFET氧化层中俘获和释放一个电子的陷阱电荷（随机电报噪声，闪烁噪声的微观起源）、忙或闲的信道、继电器触点。最简单的模型把切换时刻取为泊松过程。

::: definition 泊松过程 {#def-poisson}
速率为$\lambda$的**泊松过程**是一个计数过程$N(t)$，$t\ge0$，$N(0) = 0$，满足：不相交时间区间内的事件数相互独立，且任一长度为$\tau$的区间内的事件数服从均值为$\lambda\tau$的泊松分布：

$$
\Prob\bigl(N(t + \tau) - N(t) = k\bigr) = e^{-\lambda\tau}\frac{(\lambda\tau)^k}{k!}, \qquad k = 0, 1, 2, \ldots
$$ {#eq-poisson}

相继事件之间的时间间隔相互独立，且服从均值为$1/\lambda$的指数分布。
:::

泊松过程可以模拟电子越过结的到达（散粒噪声）、光子到达探测器、放射源的衰变以及电话交换机的呼叫：任何彼此独立地以恒定平均速率发生的事件流。

::: example 随机电报信号 {#ex-telegraph}
$X(t)$取值$\pm1$。在$t = 0$时它以各$\tfrac12$的概率为$+1$或$-1$，并在一个速率为$\lambda$、与初值独立的泊松过程的事件处改变符号。证明$X$是宽平稳的，并求$R_X(\tau)$。
::: solution
每个$X(t)$以概率$\tfrac12$为$\pm1$：初值是对称的，而翻转保持这种对称性。所以$\mu_X(t) = 0$。对$\tau \ge 0$，若$(t, t + \tau]$中发生了偶数次切换，乘积$X(t + \tau)X(t)$为$+1$；若发生了奇数次，则为$-1$。由[[#eq-poisson]]，

$$
R_X(\tau) = \sum_{k=0}^\infty(-1)^k e^{-\lambda\tau}\frac{(\lambda\tau)^k}{k!} = e^{-\lambda\tau}e^{-\lambda\tau} = e^{-2\lambda\tau}.
$$

结果只依赖于$\tau$，由对称性，对所有$\tau$有$R_X(\tau) = e^{-2\lambda\abs\tau}$。该过程是宽平稳的。它的相关以**相关时间**$\tau_c = 1/(2\lambda)$衰减：相距远小于$\tau_c$的值很可能相等，相距远大于$\tau_c$的值几乎不相关。
:::
:::

在离散时间中，其类比是一个两状态**马尔可夫链**，每一步以概率$1 - p$保持原状态，以概率$p$切换。它在时滞$k$处的相关为$(1 - 2p)^k$，这一几何衰减是$e^{-2\lambda\abs\tau}$的采样版本。

::: widget markov
matrix: 0.9, 0.1; 0.1, 0.9
states: +1; −1
start: 0
steps: 40
caption: 离散时间电报信号：每一步电平以概率$p = 0.1$切换。观察一次模拟游走——相等值的游程，典型长度为$1/p = 10$步——并注意，无论初始状态如何，经过许多步后的分布都是$(\tfrac12, \tfrac12)$：过程忘记了它的起点，进入平稳状态。把切换概率改为$0.4$，可得到更粗糙、相关时间更短的信号。
:::

### 随机二进制波形

一台数字发射机发送一串相互独立、等可能的比特，每个比特是高度为$+A$或$-A$、持续时间为$T$的矩形脉冲（不归零信号）。不知道比特时钟的观察者看到的是

$$
X(t) = \sum_{k=-\infty}^{\infty}A_k\,p(t - kT - D),
$$

其中当$0 \le t < T$时$p(t) = 1$，否则为$0$；各$A_k = \pm A$相互独立且等可能；定时偏移$D$在$[0, T)$上均匀分布且与比特独立。

::: example 随机二进制波形的自相关 {#ex-binary-wave}
求随机二进制波形的$R_X(\tau)$。
::: solution
均值为零，因为每个$A_k$的均值为零。固定$t$和$\tau$，$0\le\tau < T$。值$X(t)$与$X(t + \tau)$要么位于同一个比特区间，此时其乘积为$A_k^2 = A^2$；要么位于相邻区间，此时乘积$A_kA_{k+1}$的均值为零，因为各比特相互独立。它们位于不同区间当且仅当有一个比特边界落在$(t, t + \tau]$中。边界位于$kT + D$，$D$均匀分布，所以这一情形发生的概率为$\tau/T$。因此

$$
R_X(\tau) = A^2\Bigl(1 - \frac{\abs\tau}{T}\Bigr)\ \text{ 当 } \abs\tau < T, \qquad R_X(\tau) = 0 \ \text{ 当 } \abs\tau \ge T,
$$ {#eq-binary-acf}

对负的$\tau$用到了偶性；当$\abs\tau\ge T$时两个值总位于不同比特中。这个三角形的高度为$A^2$，即波形的功率，宽度为$\pm T$：相隔超过一个比特周期的比特不相关。
:::
:::

如果没有随机偏移$D$，该过程就不是平稳的：时钟已知时，对小的$\tau$，除了在已知的比特边界附近之外，$X(t)$与$X(t + \tau)$必然相等，$R_X(t + \tau, t)$将依赖于$t$在比特内的位置。随机化时间原点是把这类**循环平稳**信号变为宽平稳模型的标准方法。它的谱在[[random-signals/correlation-spectra]]中计算。

::: widget plot
f: exp(-2*l*abs(x)); if(abs(x) < T, 1 - abs(x)/T, 0); cos(2*pi*x)
x: -3, 3
y: -1.1, 1.1
sliders: l=1:0.1:5:0.1; T=1:0.2:3:0.1
labels: \text{电报信号，} e^{-2\lambda|\tau|}; \text{二进制波形}; \text{随机相位正弦波}
caption: 归一化自相关$R_X(\tau)/R_X(0)$随时滞$\tau$（单位为秒）的变化：切换速率为$\lambda$（滑块$l$）的随机电报信号、比特周期为$T$的随机二进制波形，以及频率为$1\,\mathrm{Hz}$的随机相位正弦波。三者都在$\tau = 0$处取峰值且都是偶函数。前两者衰减，所以相距很远的值变得不相关；正弦波的相关永不衰减，因为它的未来由它的过去确定。增大$\lambda$，电报信号去相关得更快。
:::

### 离散时间白噪声

::: definition 离散时间白噪声 {#def-white-dt}
若离散时间过程$W[n]$的样本均值为零且互不相关：

$$
\E\bigl[W[n]\bigr] = 0, \qquad R_W[k] = \E\bigl[W[n + k]W[n]\bigr] = \sigma^2\,\delta[k],
$$ {#eq-white-dt}

则称它是方差为$\sigma^2$的**白噪声**。若各样本还是独立同分布的，则称为**独立同分布（i.i.d.）噪声**；若它们是高斯的，则称为**高斯白噪声**。
:::

白噪声是构件，更有意思的过程都由它经滤波得到。最简单的例子是两个样本的滑动平均$Y[n] = W[n] + W[n - 1]$。它的自相关为

$$
R_Y[k] = \E\bigl[(W[n + k] + W[n + k - 1])(W[n] + W[n - 1])\bigr] = 2\sigma^2\delta[k] + \sigma^2\delta[k - 1] + \sigma^2\delta[k + 1],
$$

因为只有下标相同的样本之积才保留下来。滤波在相邻样本之间引入了相关。白噪声的连续时间版本更为微妙——其自相关是冲激$\delta(\tau)$，功率为无穷大——在[[random-signals/gaussian-noise]]中讨论。

### 一个非平稳过程：随机游走

把白噪声累加起来：对$n\ge1$，$S[n] = W[1] + W[2] + \cdots + W[n]$，且$S[0] = 0$。这个**随机游走**可以模拟自由振荡的振荡器的相位（相位噪声）、扩散粒子的位置以及积分式陀螺仪的漂移。它的均值为零，但由[[random-signals/probability-for-engineers#thm-sum]]，它的方差线性增长，$\Var(S[n]) = n\sigma^2$，且对$m\le n$，

$$
R_S[n, m] = \E\Bigl[\sum_{i=1}^n W[i]\sum_{k=1}^m W[k]\Bigr] = \sigma^2 \min(n, m).
$$

它依赖于绝对时间，而不只依赖于$n - m$：随机游走不是平稳的，它的典型偏移$\sigma\sqrt n$无界增长。其连续时间极限是**维纳过程**（布朗运动），即白噪声的积分。

## 时间平均与遍历性

在实验室里我们无法对一批电阻的集合求平均；我们只有一个电阻和一条长记录。它在长度为$T$的记录上的**时间平均**为

$$
\langle x\rangle_T = \frac1T\int_0^T x(t)\,\dd t,
$$

时间平均的乘积$\langle x(t + \tau)x(t)\rangle_T$也类似。这些量由一个样本函数算出，本身也是随机变量——换一个电阻或换一段时间，会得到稍有不同的值。若一个过程的时间平均在$T\to\infty$时收敛到相应的集平均，则称它是**遍历**的。遍历性正是用电压表估计$\mu_X$、用相关器估计$R_X(\tau)$的依据。

::: theorem 关于均值的均方遍历定理 {#thm-ergodic}
设$X(t)$是均值为$\mu_X$、自协方差为$C_X(\tau)$的宽平稳过程。时间平均$\langle X\rangle_T$的均值为$\mu_X$，方差为

$$
\Var\bigl(\langle X\rangle_T\bigr) = \frac{1}{T}\int_{-T}^{T}\Bigl(1 - \frac{\abs\tau}{T}\Bigr)C_X(\tau)\,\dd\tau .
$$ {#eq-ergodic-var}

因此，当$T\to\infty$时$\langle X\rangle_T \to \mu_X$（均方意义下）当且仅当该方差趋于零；特别地，若$\int_{-\infty}^\infty\abs{C_X(\tau)}\,\dd\tau < \infty$，情况就是如此。此时称该过程是**均值遍历**的。
:::

::: proof
交换期望与积分，$\E\langle X\rangle_T = \frac1T\int_0^T\mu_X\,\dd t = \mu_X$。对方差，

$$
\Var\bigl(\langle X\rangle_T\bigr) = \E\Bigl[\Bigl(\frac1T\int_0^T(X(t) - \mu_X)\,\dd t\Bigr)^2\Bigr] = \frac{1}{T^2}\int_0^T\!\!\int_0^T C_X(t - s)\,\dd t\,\dd s .
$$

被积函数只依赖于$\tau = t - s$。在正方形$[0, T]^2$中，直线$t - s = \tau$的长度与$T - \abs\tau$成正比，所以二重积分等于$\int_{-T}^T(T - \abs\tau)C_X(\tau)\,\dd\tau$，由此得[[#eq-ergodic-var]]。若$\int\abs{C_X} = K<\infty$，方差至多为$K/T \to 0$。
:::

这个定理有一个简单的解读。若过程在$\tau_c$量级的时间内去相关，则长度为$T$的记录大约包含$T/\tau_c$个实际上独立的样本，它们平均值的方差按$\tau_c/T$下降。更精确地，对大的$T$，

$$
\Var\bigl(\langle X\rangle_T\bigr) \approx \frac{1}{T}\int_{-\infty}^\infty C_X(\tau)\,\dd\tau .
$$ {#eq-ergodic-approx}

离散时间版本同样有用。宽平稳序列的样本均值$\hat\mu = \frac1N\sum_{n=0}^{N-1}X[n]$的方差为$\frac1N\sum_{k=-(N-1)}^{N-1}\bigl(1 - \frac{\abs k}{N}\bigr)C_X[k]$；对白噪声它等于$\sigma^2/N$，即对独立读数求平均时熟悉的$1/\sqrt N$规律。

::: example 平稳但不遍历的过程 {#ex-not-ergodic}
生产一批电压基准，每个的输出为常数$X(t) = V$，其中$V$因单元而异，均值为$2.5\,\mathrm{V}$，标准差为$5\,\mathrm{mV}$。这个过程是宽平稳的吗？是均值遍历的吗？
::: solution
对所有$t$有$\E[X(t)] = 2.5\,\mathrm{V}$，且$R_X(t_1, t_2) = \E[V^2]$与两个时刻都无关，所以$X$是宽平稳的（实际上是严平稳的）。但每个样本函数都是常数，所以任一单元的时间平均就是它自己的$V$，无论平均多久：$\langle X\rangle_T = V$，其方差$(5\,\mathrm{mV})^2$不随$T$减小。在定理中，对所有$\tau$有$C_X(\tau) = \sigma_V^2$，[[#eq-ergodic-var]]恰好给出$\sigma_V^2$。该过程不是遍历的。对一个基准测量一年，能精确得知它自己的值，却得不到关于这批产品离散程度的任何信息。
:::
:::

::: quiz
你以$1\,\mathrm{MHz}$对一个宽平稳噪声采样$10\,\mathrm{ms}$，并对这$10\,000$个样本求平均以估计其均值。该噪声的相关时间约为$1\,\mathrm{ms}$。与单个样本相比，平均大约使标准差减小多少？
- [ ] 减小$\sqrt{10\,000} = 100$倍
- [x] 只减小$\sqrt{T/\tau_c}\approx3$量级的倍数，因为记录只跨越约十个相关时间
- [ ] 完全不减小，因为样本是相关的
- [ ] 减小$10\,000$倍
::: solution
间隔小于相关时间的样本携带几乎相同的信息。$10\,\mathrm{ms}$的记录包含$T/\tau_c = 10$量级个实际上独立的值（确切数目取决于$C_X$的形状），所以由[[#eq-ergodic-approx]]，标准差减小$\sqrt{10}$量级的倍数（对[[#ex-averaging-time]]的指数协方差，为$\sqrt{T/2\tau_c} = 2.2$）。采样更快不会改变这一点；记录更长则会。
:::
:::

::: example 要平均多长时间？ {#ex-averaging-time}
某传感器的输出包含一个待测的直流值，外加一个有效值为$\sigma = 1\,\mathrm{mV}$、自协方差为$C(\tau) = \sigma^2 e^{-\abs\tau/\tau_c}$（$\tau_c = 1\,\mathrm{ms}$）的宽平稳噪声。要使估计的标准差为$10\,\mu\mathrm{V}$，需要平均多长时间？
::: solution
由[[#eq-ergodic-approx]]，并利用$\int_{-\infty}^\infty\sigma^2e^{-\abs\tau/\tau_c}\,\dd\tau = 2\sigma^2\tau_c$，

$$
\Var\bigl(\langle X\rangle_T\bigr) \approx \frac{2\sigma^2\tau_c}{T} \quad\Longrightarrow\quad T = \frac{2\sigma^2\tau_c}{(10\,\mu\mathrm{V})^2} = \frac{2\times10^{-6}\times10^{-3}}{10^{-10}}\,\mathrm{s} = 20\,\mathrm{s}.
$$

对这个协方差计算精确公式[[#eq-ergodic-var]]，得$\frac{2\sigma^2\tau_c}{T}\bigl[1 - \frac{\tau_c}{T}(1 - e^{-T/\tau_c})\bigr]$；在$T = 20\,\mathrm{s}$时修正量为$5\times10^{-5}$，标准差为$9.99975\,\mu\mathrm{V}$。记录包含约$T/(2\tau_c) = 10\,000$个实际上独立的样本，而$1\,\mathrm{mV}/\sqrt{10\,000} = 10\,\mu\mathrm{V}$，与预期相符。注意，一旦样本间隔小于$\tau_c$，每秒取更多样本就无济于事：相关的样本不是独立的证据。
:::
:::

::: example 由一条记录测量自相关 {#ex-measure-acf}
仿真$\lambda = 1\,\mathrm{s^{-1}}$的随机电报信号的一个长样本函数，并用时间平均估计$R_X(\tau)$。与[[#ex-telegraph]]比较。
::: solution
以$\Delta t = 10\,\mathrm{ms}$采样：在每一步中，若该步内落入奇数个泊松事件，电平就翻转，其概率为$\tfrac12(1 - e^{-2\lambda\Delta t})$。一个Python脚本（`random.seed(3)`，$10^6$步，记录长度$10^4\,\mathrm{s}$）以$k = \tau/\Delta t$估计$\hat R(\tau) = \frac{1}{N - k}\sum_n x[n + k]x[n]$，输出为

| $\tau$（s） | $0.25$ | $0.5$ | $1$ | $2$ |
|---|---|---|---|---|
| 估计值$\hat R(\tau)$ | $0.607$ | $0.368$ | $0.132$ | $0.011$ |
| 理论值$e^{-2\tau}$ | $0.607$ | $0.368$ | $0.135$ | $0.018$ |

时间平均的均值为$0.0025$（理论值$0$）。在小时滞处吻合得极好。在$\tau = 2\,\mathrm{s}$处，误差约为$0.007$，与在约$10^4$个相关时间上求平均的统计起伏（$\sim 1/\sqrt{10^4} = 0.01$）相符：在长时滞处对小相关值的估计总是相对含噪的。该过程是遍历的，一条记录就足够了。
:::
:::

::: widget lln
experiment: bernoulli
p: 0.5
trials: 2000
runs: 5
caption: 一个独立同分布二值过程的五条独立记录的滑动时间平均。每条记录的平均都收敛到集平均$0.5$，误差像$1/\sqrt n$那样缩小——这是[[#thm-ergodic]]的离散形式。对于相关过程，收敛会更慢，慢的倍数就是每个相关时间内的样本数。
:::

::: remark 实际中的遍历性
遍历性无法由单条记录检验——它是关于记录与一个我们永远看不到的集合之间关系的论断。实际中，当物理机制是平稳的并且会“忘记”其初始条件时（热噪声、散粒噪声、经过扰码的数据流），我们假设它成立；当存在隐藏的随机常数时（未知的偏移、固定的制造参数、测量期间不变的信道），我们就不信任它。上面的均方定理只涉及均值；自相关的遍历性需要关于四阶矩的类似条件，对协方差衰减的高斯过程，这一条件成立。
:::

::: application 频谱分析仪与平均
扫频式或FFT频谱分析仪通过时间平均来估计噪声信号在每个频率仓中的功率；它的“视频带宽”或“平均次数”设置正是[[#thm-ergodic]]中的$T$。白噪声的单次FFT显示出参差不齐的谱，其起伏与均值一样大（每个频率仓都是一个高斯量的模的平方，参见[[random-signals/probability-for-engineers]]）；对$100$个谱求平均可把起伏降到$10\,\%$。同样的折中——测量时间与统计精度之间——支配着噪声系数背后的噪声功率测量和通信链路的误码率测试。
:::

::: history
阿尔伯特·爱因斯坦（Albert Einstein）1905年对布朗运动的分析和马里安·斯莫卢霍夫斯基（Marian Smoluchowski）1906年的工作，首次定量地处理了一个物理随机过程，预言粒子的均方位移随时间线性增长。诺伯特·维纳（Norbert Wiener）于1923年给出了布朗运动的数学构造。阿格纳·克拉鲁普·爱尔朗（Agner Krarup Erlang）从1909年起把泊松过程应用于电话话务。亚历山大·辛钦（Aleksandr Khinchin）1934年关于平稳过程相关理论的论文引入了我们现在所称的宽平稳性，乔治·戴维·伯克霍夫（George David Birkhoff，1931）和约翰·冯·诺伊曼（John von Neumann，1932）证明了联系时间平均与集平均的遍历定理。
:::

## 后续内容

宽平稳过程的自相关是通向频率的桥梁：它的傅里叶变换就是**功率谱密度**，即[[random-signals/correlation-spectra]]的主题。随后[[random-signals/random-signals-lti]]追踪均值和自相关通过线性滤波器后的变化，[[random-signals/gaussian-noise]]则专门讨论高斯过程，在那里二阶统计量说明了一切。像离散电报信号这样的马尔可夫链将在[[random-signals/estimation-kalman]]中作为状态模型再次出现，而[[#thm-ergodic]]中关于平均时间的折中是[[dsp/spectral-analysis]]中谱估计的基础。

::: summary
- 随机过程是波形的集合：在固定时刻它是一个随机变量，每个结果给出一个确定性的样本函数。
- 均值$\mu_X(t)$和自相关$R_X(t_1, t_2) = \E[X(t_1)X(t_2)]$构成二阶描述；$R_X(t, t)$是平均功率。
- 宽平稳：均值为常数，$R_X$只依赖于时滞$\tau$。此时$R_X$是偶函数，在$0$处最大（$R_X(0)$是功率），半正定，并在大时滞处趋于$\mu_X^2$。
- 关键例子：随机相位正弦波$\frac{A^2}{2}\cos\omega_0\tau$；随机电报信号$e^{-2\lambda\abs\tau}$；随机二进制波形，宽度为$\pm T$的三角形；白噪声$\sigma^2\delta[k]$。随机游走不是平稳的。
- 泊松过程对以速率$\lambda$发生的独立事件计数；计数服从泊松分布，间隔服从指数分布。
- 遍历性使一条记录上的时间平均可以代替集平均；时间平均的方差约为$\frac1T\int C_X(\tau)\,\dd\tau$，所以精度随平均所跨越的相关时间个数而提高。
:::

## 习题

::: exercise 读懂自相关 {level=1 check="34"}
某宽平稳过程的$R_X(\tau) = 25e^{-\abs{\tau}/2} + 9$（单位为$\mathrm{V^2}$）。求它的平均功率（单位为$\mathrm{V^2}$，在$1\,\Omega$上）、均值的大小以及方差。
::: solution
平均功率$R_X(0) = 25 + 9 = 34\,\mathrm{V^2}$。当$\tau\to\infty$时，$R_X \to 9 = \mu_X^2$，所以$\abs{\mu_X} = 3\,\mathrm{V}$（符号无法由$R_X$确定）。方差$C_X(0) = 34 - 9 = 25\,\mathrm{V^2}$，标准差为$5\,\mathrm{V}$。
:::
:::

::: exercise 电报信号的相关 {level=1 check="exp(-1)"}
一个随机电报信号平均每秒切换$500$次。相隔$1\,\mathrm{ms}$的两个值之间的相关系数是多少？
::: solution
$\rho = R_X(\tau)/R_X(0) = e^{-2\lambda\tau} = e^{-2\times500\times10^{-3}} = e^{-1} = 0.368$。
:::
:::

::: exercise 相位受限的正弦波 {level=1}
设$X(t) = \cos(\omega_0t + \Theta)$，其中$\Theta$在$[0, \pi]$上而不是在$[0, 2\pi)$上均匀分布。求$\mu_X(t)$。该过程是宽平稳的吗？
::: solution
$\mu_X(t) = \frac1\pi\int_0^\pi\cos(\omega_0t + \theta)\,\dd\theta = \frac1\pi\bigl[\sin(\omega_0t + \pi) - \sin\omega_0t\bigr] = -\frac{2}{\pi}\sin\omega_0t$。均值依赖于$t$，所以该过程不是宽平稳的。正是在一个完整周期上均匀分布的相位使[[#ex-random-phase]]成为平稳的。
:::
:::

::: exercise 独立过程之和 {level=2}
$X(t)$是幅度为$2\,\mathrm{V}$、频率为$1\,\mathrm{kHz}$的随机相位正弦波，$N(t)$是与之独立的零均值宽平稳噪声，$R_N(\tau) = 0.5e^{-10^4\abs\tau}\,\mathrm{V^2}$。求$Y(t) = X(t) + N(t)$的自相关及其在$\tau = 0$和$\tau = 1\,\mathrm{ms}$处的值。如何利用$R_Y$检测淹没在噪声中的正弦波？
::: solution
$R_Y(\tau) = \E[(X(t + \tau) + N(t + \tau))(X(t) + N(t))] = R_X(\tau) + R_N(\tau)$，因为交叉项为$\E[X]\E[N] = 0$。所以$R_Y(\tau) = 2\cos(2\pi\cdot1000\,\tau) + 0.5e^{-10^4\abs\tau}$。在$\tau = 0$处：$2.5\,\mathrm{V^2}$。在$\tau = 1\,\mathrm{ms}$处：$2\cos2\pi + 0.5e^{-10} = 2.00002\,\mathrm{V^2}$。噪声的相关在不到一毫秒内就消失了，而正弦波的相关永远持续，所以在大时滞处$R_Y$只显示周期分量。相关器正是这样检测微弱的周期信号的，即使它比噪声还弱。
:::
:::

::: exercise 滑动平均过程 {level=2}
$W[n]$是方差为$\sigma^2$的白噪声。求$Y[n] = \tfrac12(W[n] + W[n - 1])$的均值、自相关$R_Y[k]$以及相邻样本之间的相关系数。$Y$是宽平稳的吗？
::: solution
$\E[Y[n]] = 0$。按正文中的计算并带上因子$\tfrac14$：$R_Y[0] = \tfrac12\sigma^2$，$R_Y[\pm1] = \tfrac14\sigma^2$，且当$\abs k\ge2$时$R_Y[k] = 0$。相邻样本的相关系数为$\tfrac14/\tfrac12 = 0.5$。$Y$是宽平稳的，因为它的均值为常数且$R_Y$只依赖于$k$。平均使方差减半，但使相邻样本变得相关。
:::
:::

::: exercise 泊松到达 {level=2 check="exp(-2)"}
光电子作为泊松过程发射，平均速率为每秒$1000$个。(a) 在$2\,\mathrm{ms}$窗口内没有光电子发射的概率是多少？(b) 求该窗口内计数的均值和方差。(c) 证明计数过程$N(t)$满足$R_N(t_1, t_2) = \lambda\min(t_1, t_2) + \lambda^2t_1t_2$，并由此断定它不是平稳的。
::: hint
对$t_1\le t_2$，写$N(t_2) = N(t_1) + [N(t_2) - N(t_1)]$，并利用增量的独立性。
:::
::: solution
(a) $\lambda\tau = 2$，所以$\Prob(0) = e^{-2} = 0.135$。(b) 均值和方差都是$\lambda\tau = 2$。(c) 对$t_1\le t_2$，$\E[N(t_1)N(t_2)] = \E[N(t_1)^2] + \E[N(t_1)]\E[N(t_2) - N(t_1)] = (\lambda t_1 + \lambda^2t_1^2) + \lambda t_1\cdot\lambda(t_2 - t_1) = \lambda t_1 + \lambda^2t_1t_2$。均值$\lambda t$随时间增长，且$R_N$分别依赖于$t_1$和$t_2$，所以$N$不是平稳的。（它在固定长度区间上的增量是平稳的，这就是为什么散粒噪声中的**电流**$\dd N/\dd t$是平稳的。）
:::
:::

::: exercise 时间平均的方差 {level=3}
对自协方差$C(\tau) = \sigma^2 e^{-\abs\tau/\tau_c}$，精确计算[[#eq-ergodic-var]]，并证明

$$
\Var\bigl(\langle X\rangle_T\bigr) = \frac{2\sigma^2\tau_c}{T}\Bigl[1 - \frac{\tau_c}{T}\bigl(1 - e^{-T/\tau_c}\bigr)\Bigr].
$$

检验$T\ll\tau_c$和$T\gg\tau_c$两种极限，并加以解释。
::: solution
由偶性，$\Var = \frac{2\sigma^2}{T}\int_0^T\bigl(1 - \frac\tau T\bigr)e^{-\tau/\tau_c}\,\dd\tau$。而$\int_0^Te^{-\tau/\tau_c}\dd\tau = \tau_c(1 - e^{-T/\tau_c})$，$\int_0^T\tau e^{-\tau/\tau_c}\dd\tau = \tau_c^2\bigl[1 - e^{-T/\tau_c}(1 + T/\tau_c)\bigr]$。合并，

$$
\Var = \frac{2\sigma^2}{T}\Bigl[\tau_c(1 - e^{-T/\tau_c}) - \frac{\tau_c^2}{T}\bigl(1 - e^{-T/\tau_c}\bigr) + \tau_c e^{-T/\tau_c}\Bigr] = \frac{2\sigma^2\tau_c}{T}\Bigl[1 - \frac{\tau_c}{T}\bigl(1 - e^{-T/\tau_c}\bigr)\Bigr].
$$

当$T\gg\tau_c$时方括号趋于$1$，$\Var\approx 2\sigma^2\tau_c/T$，与[[#ex-averaging-time]]相同。当$T\ll\tau_c$时，以$u = T/\tau_c$展开$1 - e^{-u} = u - u^2/2 + u^3/6$：方括号为$u/2 - u^2/6$，所以$\Var\approx\sigma^2(1 - T/(3\tau_c)) \to \sigma^2$。非常短的平均就只是一个样本，具有全部方差$\sigma^2$；只有当记录跨越许多相关时间时，平均才有帮助。
:::
:::

::: exercise 随机游走与相位噪声 {level=3}
自由振荡的振荡器的相位被建模为随机游走：每$1\,\mu\mathrm{s}$它获得一个有效值为$10^{-4}\,\mathrm{rad}$的独立高斯增量。(a) $1\,\mathrm{s}$后相位误差的有效值是多少？(b) 求$R_S[n, m]$并证明该过程不是宽平稳的。(c) 证明**固定间隔上的相位差**$S[n + k] - S[n]$是平稳的，并求其方差。
::: solution
(a) 经过$n = 10^6$步后方差为$n\sigma^2 = 10^6\times10^{-8} = 10^{-2}\,\mathrm{rad^2}$，所以相位误差有效值为$0.1\,\mathrm{rad}$。(b) 如正文所推导，$R_S[n, m] = \sigma^2\min(n, m)$，它分别依赖于$n$和$m$（例如$R_S[n, n] = n\sigma^2$在增长），所以$S$不是宽平稳的。(c) 无论$n$是多少，$S[n + k] - S[n] = \sum_{i=n+1}^{n+k}W[i]$都是$k$个独立增量之和；它的分布——方差为$k\sigma^2$的高斯分布——不依赖于$n$。这就是为什么振荡器相位噪声用固定时间上相位**差**的统计量（某一间隔上的抖动）来刻画，而不是用绝对相位。
:::
:::

::: exercise 调制过程的平稳性 {level=3}
均值为零、自相关为$R_X(\tau)$的宽平稳过程$X(t)$调制一个载波：$Y(t) = X(t)\cos(\omega_ct + \Theta)$，其中$\Theta$在$[0, 2\pi)$上均匀分布且与$X$独立。证明$Y$是宽平稳的，且$R_Y(\tau) = \tfrac12R_X(\tau)\cos\omega_c\tau$。若相位$\Theta$固定，会出什么问题？
::: solution
由独立性，$\E[Y(t)] = \E[X(t)]\E[\cos(\omega_ct + \Theta)] = 0$，且

$$
\E[Y(t + \tau)Y(t)] = R_X(\tau)\,\E\bigl[\cos(\omega_c(t + \tau) + \Theta)\cos(\omega_ct + \Theta)\bigr] = R_X(\tau)\cdot\tfrac12\cos\omega_c\tau,
$$

这里用到了$A = 1$时的[[#ex-random-phase]]。它只依赖于$\tau$，所以$Y$是宽平稳的。相位固定时，该期望变为$\tfrac12[\cos\omega_c\tau + \cos(\omega_c(2t + \tau) + 2\Theta)]$，它依赖于$t$：已调信号是循环平稳的，其功率以$2\omega_c$周期性变化。随机相位是不知道载波相位的接收机的平稳模型。
:::
:::
