比特是一种抽象；导线上传送的是电压。在[[communication-systems/pulse-code-modulation]]的PCM编码器与电缆、光纤或电路板走线之间，横着一个每个以太网端口、USB链路和DSL调制解调器都要解决的设计问题：把符号序列变成连续波形，使之适合信道的带宽，不含麻烦的直流分量，让接收机能够恢复时钟，并且到达时每个符号仍能与其相邻符号区分开来。信号频谱向下延伸到（或接近）零频、不使用载波的传输，称为**基带**传输。

核心困难是**码间干扰**（ISI）。带宽有限的信道无法让矩形脉冲原样通过：它在时间上把每个脉冲抹开，使一个符号的拖尾与下一个符号重叠，破坏接收机的判决。把脉冲做短以避免重叠，其频谱就会宽得信道容纳不下；把脉冲做长，它们又会重叠。哈里·奈奎斯特（Harry Nyquist）在1928年解决了这一两难：脉冲可以自由重叠，只要每个脉冲在所有其他符号的采样时刻都通过零点。本课讨论线路码的频谱、零码间干扰的奈奎斯特准则、用实际滤波器满足该准则的升余弦脉冲族、工程师用来一眼看出码间干扰与噪声容限的眼图，以及校正信道失真的均衡器。

## 脉冲幅度信号与线路码 {#sec-line-codes}

几乎每个数字基带信号都具有相同的形式。符号序列$a_k$（每个取自一个有限字母表）以每秒$R_s = 1/T$个符号的**符号率**（单位**波特**）发送，方法是对同一个**脉冲形状**$p(t)$进行缩放和平移：

$$
x(t) = \sum_{k=-\infty}^{\infty} a_k\,p(t - kT) .
$$ {#eq-pam-signal}

若符号有$M$种可能取值，每个符号携带$\log_2M$比特，所以**比特率**为$R_b = R_s\log_2M$。二进制信令（$M = 2$）有$R_b = R_s$；4电平PAM以一半的符号率每个符号发送两比特。把符号与比特区分开是至关重要的：带宽由**符号**率决定。

::: definition 线路码 {#def-line-code}
**线路码**把比特映射为在电缆上传输的符号和脉冲。常见的二进制码（比特周期$T$，幅度$A$）有：

- **单极性NRZ**（不归零）：在整个比特周期内$1 \mapsto +A$，$0 \mapsto 0$；
- **极性NRZ**：在整个比特周期内$1 \mapsto +A$，$0 \mapsto -A$；
- **双极性**码或**传号交替反转**码（AMI）：$0 \mapsto 0$，相继的$1$交替地以$+A$和$-A$发送，通常使用半宽（归零）脉冲；
- **曼彻斯特码**（分相码）：$1 \mapsto$前半个比特为$+A$、后半个为$-A$；$0 \mapsto$相反。每个比特在其中心都有一次跳变。
:::

哪种码最好取决于信道。经变压器耦合的电话线对和交流耦合的接收机会阻断直流，所以低频成分强的码会遭受**基线漂移**：长串相同比特会向零漂移。接收机还需要跳变来保持时钟对齐，而一长串相同的NRZ比特没有任何跳变。带宽同样重要。所有这些性质都可以从功率谱密度中读出。

::: theorem PAM信号的功率谱密度 {#thm-pam-psd}
设符号$a_k$构成自相关为$R_a(m) = \E[a_ka_{k+m}]$的广义平稳序列，且时间原点在一个符号周期内均匀随机。则信号[[#eq-pam-signal]]的功率谱密度为

$$
S_x(f) = \frac{\lvert P(f)\rvert^2}{T}\sum_{m=-\infty}^{\infty} R_a(m)\,e^{-j2\pi fmT} .
$$ {#eq-pam-psd}

若符号互不相关，均值为$\mu_a$、方差为$\sigma_a^2$，则上式变为

$$
S_x(f) = \frac{\sigma_a^2}{T}\lvert P(f)\rvert^2 + \frac{\mu_a^2}{T^2}\sum_{n=-\infty}^{\infty}\Big\lvert P\Big(\frac nT\Big)\Big\rvert^2\delta\Big(f - \frac nT\Big) .
$$ {#eq-pam-psd-uncorr}
:::

::: proof {collapsed}
随机偏移$\theta$在$[0, T)$上均匀分布且与符号独立，于是信号是广义平稳的。其自相关为

$$
R_x(\tau) = \E\Big[\sum_k\sum_l a_ka_l\,p(t - kT - \theta)\,p(t + \tau - lT - \theta)\Big] = \sum_m R_a(m)\sum_k\frac1T\int_0^T p(t - kT - \theta)\,p(t + \tau - kT - mT - \theta)\,\dd\theta ,
$$

其中记$l = k + m$。对$k$求和的各个单周期积分合并为一个全时间轴上的积分$\frac1T\int p(u)\,p(u + \tau - mT)\,\dd u = \frac1T r_p(\tau - mT)$，其中$r_p$是$p$的确定性自相关，其变换为$\lvert P(f)\rvert^2$。因此$R_x(\tau) = \frac1T\sum_mR_a(m)r_p(\tau - mT)$，逐项变换（平移$mT$相当于乘以$e^{-j2\pi fmT}$）即得[[#eq-pam-psd]]。对于互不相关的符号，$R_a(0) = \sigma_a^2 + \mu_a^2$，其余$R_a(m) = \mu_a^2$；和式$\sum_m e^{-j2\pi fmT}$等于$\frac1T\sum_n\delta(f - n/T)$（泊松求和公式），由此产生[[#eq-pam-psd-uncorr]]中的谱线。
:::

由此立即得到两点结论。频谱的**形状**来自脉冲，通过$\lvert P(f)\rvert^2$体现；符号的**相关性**会重塑频谱，AMI正是这样去掉直流的。而符号均值不为零会把功率浪费在不携带信息的离散谱线上。

::: example 四种线路码的频谱 {#ex-line-code-psd}
对等概独立比特，求单极性NRZ、极性NRZ、曼彻斯特码和AMI（半宽脉冲）的功率谱密度及其第一零点带宽。对$10\,\mathrm{Mbit/s}$曼彻斯特码（10BASE-T以太网）和$1.544\,\mathrm{Mbit/s}$ AMI（T1）计算具体数值。
::: solution
在本解答中记$\operatorname{sinc}(u) = \sin(\pi u)/(\pi u)$。全宽矩形满足$\lvert P(f)\rvert^2 = T^2\operatorname{sinc}^2(fT)$。

**极性NRZ：** $a_k = \pm A$，$\mu_a = 0$，$\sigma_a^2 = A^2$：$S = A^2T\operatorname{sinc}^2(fT)$。第一零点在$1/T = R_b$。

**单极性NRZ：** $a_k \in \{0, A\}$，$\mu_a = A/2$，$\sigma_a^2 = A^2/4$：$S = \frac{A^2T}{4}\operatorname{sinc}^2(fT) + \frac{A^2}{4}\delta(f)$。由于$\operatorname{sinc}(n) = 0$，$n/T$（$n \ne 0$）处的谱线消失；直流谱线占一半功率。第一零点在$R_b$。

**曼彻斯特码：** 脉冲为各持续$T/2$的$+A$然后$-A$，$P(f) = AT\operatorname{sinc}(fT/2)\cdot j\sin(\pi fT/2)e^{-j\pi fT}$（两个符号相反的半宽矩形），$a_k = \pm1$：$S = A^2T\operatorname{sinc}^2(fT/2)\sin^2(\pi fT/2)$。它在直流处为零，第一零点在$2/T$。

**AMI：** $a_k \in \{0, \pm A\}$；$1$出现的概率为$\tfrac12$，相继的传号交替变号，所以$R_a(0) = A^2/2$，$R_a(\pm1) = -A^2/4$（两个比特都必须是$1$，概率$\tfrac14$，此时它们符号相反），且对$\lvert m\rvert \ge 2$有$R_a(m) = 0$。[[#eq-pam-psd]]中的和为$\frac{A^2}{2}(1 - \cos2\pi fT) = A^2\sin^2(\pi fT)$。半宽脉冲有$\lvert P\rvert^2 = \frac{T^2}{4}\operatorname{sinc}^2(fT/2)$，所以$S = \frac{A^2T}{4}\operatorname{sinc}^2(fT/2)\sin^2(\pi fT)$：在直流处为零，峰值在$f = 1/(2T)$附近，第一零点在$1/T$。

对10BASE-T，曼彻斯特码的第一零点在$2R_b = 20\,\mathrm{MHz}$，是极性NRZ的$10\,\mathrm{MHz}$的两倍：这是保证跳变和零直流的代价。对T1，AMI的频谱峰值在$772\,\mathrm{kHz}$附近，第一零点在$1.544\,\mathrm{MHz}$，直流处没有能量，因此能通过电话设备中的线路变压器。
:::
:::

::: widget plot
f: sinc(pi*x)^2; sinc(pi*x/2)^2*sin(pi*x/2)^2; 0.25*sinc(pi*x/2)^2*sin(pi*x)^2
x: 0, 3
y: 0, 1.05
labels: \text{极性NRZ}; \text{曼彻斯特码}; \text{AMI (RZ)}
caption: 三种二进制线路码的功率谱密度（以$A^2T$归一化）随$fT$（以比特率的倍数表示的频率）的变化。极性NRZ在直流处最大，而变压器或电容会阻断直流。曼彻斯特码与AMI都在$f = 0$处为零，但曼彻斯特码把功率散布到约两倍比特率，而AMI大部分保持在比特率以下。把鼠标悬停在每条曲线上读出其峰值位置：曼彻斯特码在$0.74R_b$附近，AMI在$0.46R_b$附近。
:::

::: remark 基本码之外
实际链路选择线路码时考虑的不只是频谱。8b/10b（千兆以太网、PCI Express 1和2）等**分组码**把每个8比特字节映射为一个10比特字，所选的字使1和0的累计数目保持平衡并保证跳变，开销为$25\,\%$；64b/66b把开销降到$3\,\%$。**扰码器**使数据随机化，从而使长串相同比特变得不太可能出现。**多电平码**对给定比特率降低符号率：ISDN中的2B1Q每个4电平符号发送两个比特，100BASE-TX使用三电平的MLT-3。
:::

## 码间干扰与奈奎斯特准则 {#sec-nyquist}

在接收端，信号已经通过了发送滤波器、信道和接收滤波器。它们对一个符号的总效应是一个总体脉冲，我们仍记为$p(t)$，所以接收信号为$y(t) = \sum_ka_kp(t - kT) + n(t)$。接收机每个符号对$y$采样一次，在$t = mT$处（时间原点选在脉冲峰值处），并根据样本判决$a_m$：

$$
y(mT) = a_m\,p(0) + \underbrace{\sum_{k \ne m}a_k\,p\big((m - k)T\big)}_{\text{码间干扰}} + n(mT) .
$$ {#eq-isi}

::: definition 码间干扰 {#def-isi}
[[#eq-isi]]的中间项是**码间干扰**：其他符号对符号$m$的样本的贡献。若一个脉冲满足

$$
p(nT) = \begin{cases}1, & n = 0,\\ 0, & n \ne 0,\end{cases}
$$ {#eq-zero-isi}

（归一化$p(0) = 1$），则称它在速率$1/T$下产生**零码间干扰**。对最大幅值为$a_{\max}$的符号，最坏情况下的码间干扰为$a_{\max}\sum_{n \ne 0}\lvert p(nT)\rvert$，比值$D = \sum_{n \ne 0}\lvert p(nT)\rvert/\lvert p(0)\rvert$称为**峰值畸变**。
:::

这个条件只针对**样本**：在采样时刻之间，脉冲可以随意重叠。什么样的频谱$P(f)$具有这样的样本？

::: theorem 零码间干扰的奈奎斯特准则 {#thm-nyquist}
傅里叶变换为$P(f)$的脉冲$p(t)$满足零码间干扰条件[[#eq-zero-isi]]，当且仅当

$$
\sum_{k=-\infty}^{\infty}P\Big(f - \frac kT\Big) = T \quad\text{对所有 } f .
$$ {#eq-nyquist}
:::

::: proof
用周期为$T$的冲激串对$p(t)$采样：$p_\delta(t) = \sum_np(nT)\delta(t - nT)$。由采样信号频谱定理（[[signals-systems/sampling#thm-spectrum]]），其变换为$P_\delta(f) = \frac1T\sum_kP(f - k/T)$。另一方面，零码间干扰条件成立当且仅当$p_\delta(t) = \delta(t)$，后者的变换为$1$。因此[[#eq-zero-isi]]成立当且仅当$\frac1T\sum_kP(f - k/T) = 1$，即[[#eq-nyquist]]。
:::

该准则表明，$P(f)$按符号率的整数倍平移后的各个副本之和必须为常数。它最重要的推论关乎带宽。

::: corollary 最小带宽 {#cor-min-bandwidth}
符号率为$R_s = 1/T$的零码间干扰脉冲至少需要$R_s/2$赫兹的带宽（**奈奎斯特带宽**）。唯一达到它的脉冲是

$$
p(t) = \frac{\sin(\pi t/T)}{\pi t/T}, \qquad P(f) = \begin{cases}T, & \lvert f\rvert < \dfrac{1}{2T},\\ 0, & \text{其他.}\end{cases}
$$ {#eq-sinc-pulse}

等价地，带宽为$B$的信道每秒至多能无码间干扰地传送$2B$个独立符号。
:::

::: proof
若当$\lvert f\rvert \ge B$时$P(f) = 0$且$B < 1/(2T)$，则在$f = 1/(2T)$处，每个平移副本$P(1/(2T) - k/T)$都为零，因为每个自变量的模至少为$1/(2T) > B$；和为$0 \ne T$，违反[[#eq-nyquist]]。当$B = 1/(2T)$时，各副本互不重叠（除了带边），所以每个副本必须在自己的频带上单独等于$T$：$P$是矩形，其反变换就是sinc脉冲。
:::

sinc脉冲在纸面上是理想的，在实践中却毫无用处。其频谱需要无法实现的理想矩形（砖墙）滤波器。更糟的是，它的拖尾只按$1/t$衰减，因此在略有偏差的时刻采样时，样本之和$\sum_n\lvert p(\epsilon T - nT)\rvert$像调和级数一样发散：一个小的**定时误差**就会产生无界的最坏情况码间干扰。我们需要以略多一点的带宽换取衰减更快的拖尾的脉冲。

## 升余弦脉冲 {#sec-raised-cosine}

任何从$T$下降到$0$、并关于奈奎斯特频率$1/(2T)$具有**奇对称性**的频谱都满足准则[[#eq-nyquist]]，这样一个副本的下降沿与下一个副本的上升沿相加为常数。最广泛使用的一族把这个边沿做成半个余弦周期的形状。

::: definition 升余弦脉冲 {#def-raised-cosine}
**滚降系数**为$\alpha \in [0, 1]$的**升余弦**频谱为

$$
P(f) = \begin{cases}T, & \lvert f\rvert \le \dfrac{1 - \alpha}{2T},\\[1.5ex] \dfrac T2\Big[1 + \cos\Big(\dfrac{\pi T}{\alpha}\Big(\lvert f\rvert - \dfrac{1 - \alpha}{2T}\Big)\Big)\Big], & \dfrac{1 - \alpha}{2T} < \lvert f\rvert \le \dfrac{1 + \alpha}{2T},\\[1.5ex] 0, & \lvert f\rvert > \dfrac{1 + \alpha}{2T},\end{cases}
$$ {#eq-rc-spectrum}

相应的脉冲为

$$
p(t) = \frac{\sin(\pi t/T)}{\pi t/T}\cdot\frac{\cos(\pi\alpha t/T)}{1 - (2\alpha t/T)^2} .
$$ {#eq-rc-pulse}

其带宽为

$$
B = \frac{(1 + \alpha)R_s}{2} .
$$ {#eq-rc-bandwidth}
:::

::: theorem 升余弦脉冲具有零码间干扰 {#thm-rc-zero-isi}
对每个$\alpha \in [0, 1]$，升余弦脉冲满足[[#eq-zero-isi]]；对$\alpha > 0$，其拖尾按$1/\lvert t\rvert^3$衰减。
:::

::: proof
在时域中：[[#eq-rc-pulse]]的第一个因子是sinc脉冲，它在$t = 0$处为$1$，在$t = nT$（$n \ne 0$）处为$0$。第二个因子在$t = 0$处为$1$，在每个$t = nT$处都有限（在分母为零的$t = \pm T/(2\alpha)$处，分子$\cos(\pi/2)$也为零，极限为$\pi/4$）。所以乘积保留了sinc的零点。当$\lvert t\rvert$很大时，第一个因子按$1/\lvert t\rvert$衰减，第二个按$1/t^2$衰减，合起来为$1/\lvert t\rvert^3$。

在频域中：在过渡带上令$f = \frac{1}{2T} + \nu$，$\lvert\nu\rvert \le \frac{\alpha}{2T}$。则$P(\frac{1}{2T} + \nu) = \frac T2[1 + \cos(\frac{\pi T}{\alpha}(\nu + \frac{\alpha}{2T}))] = \frac T2[1 - \sin(\frac{\pi T\nu}{\alpha})]$，而平移$1/T$的副本给出$P(\frac{1}{2T} + \nu - \frac1T) = P(-\frac{1}{2T} + \nu) = P(\frac{1}{2T} - \nu) = \frac T2[1 + \sin(\frac{\pi T\nu}{\alpha})]$。两者之和为$T$，所以[[#eq-nyquist]]成立。
:::

$\alpha = 0$时升余弦就是带宽为$R_s/2$的sinc脉冲；$\alpha = 1$时（“全”升余弦）它使用带宽$R_s$，是最小值的两倍，但其拖尾衰减很快，并且有额外的过零点，使定时恢复变得容易。实际系统选择的$\alpha$大约在$0.1$（带宽紧张的电缆和卫星系统）到$0.5$之间。在受白噪声限制的接收机中，总体升余弦响应在发送端和接收端之间平分：每端各有一个**根升余弦**滤波器$\sqrt{P(f)}$。于是接收滤波器与发送脉冲相匹配，[[communication-systems/optimal-detection]]将证明这对噪声而言是最优的，而级联仍然具有零码间干扰。

::: widget plot
f: sinc(pi*x)*cos(pi*a*x)/(1 - (2*a*x)^2 + 1e-12); sinc(pi*x)
x: -5, 5
y: -0.3, 1.05
sliders: a=0.5:0:1:0.05
labels: \text{升余弦}, \alpha; \text{sinc} (\alpha = 0)
caption: 滚降系数为$\alpha$的升余弦脉冲（蓝色，时间以符号周期为单位）与最小带宽的sinc脉冲（橙色）的比较。两者都在每个非零整数处——其他符号的采样时刻——通过零点：零码间干扰。增大$\alpha$：蓝色的拖尾迅速缩小，所以小的定时误差只拾取很少的干扰，代价是带宽为最小值的$(1 + \alpha)$倍。在$\alpha = 1$时，脉冲还在$\pm1.5, \pm2.5, \dots$处过零。
:::

::: example 选择符号字母表与滚降系数 {#ex-modem-design}
要在可用带宽为$16\,\mathrm{kHz}$的基带信道上用升余弦脉冲发送$R_b = 48\,\mathrm{kbit/s}$的数据。(a) 能否使用二进制信令？(b) 选择$M$和$\alpha$。(c) 频谱效率是多少？
::: solution
(a) 二进制：$R_s = 48\,\mathrm{kbaud}$需要$B = (1 + \alpha) \times 24\,\mathrm{kHz} \ge 24\,\mathrm{kHz}$，对任何$\alpha$都超过$16\,\mathrm{kHz}$。不可能。

(b) 4电平PAM：$R_s = 48/2 = 24\,\mathrm{kbaud}$，$B = (1 + \alpha) \times 12\,\mathrm{kHz} \le 16\,\mathrm{kHz}$要求$\alpha \le 1/3$。选择$\alpha = 0.25$，得$B = 15\,\mathrm{kHz}$，留出$1\,\mathrm{kHz}$供滤波器容差。（8-PAM允许$\alpha = 1$，但正如[[communication-systems/optimal-detection]]所示，在相同误码率下它比4-PAM约多需$6\,\mathrm{dB}$的功率。）

(c) $\eta = R_b/B = 48/15 = 3.2\,\mathrm{bit/s/Hz}$。一般地，基带$M$进制升余弦系统达到$\eta = 2\log_2M/(1 + \alpha)$。
:::
:::

::: quiz
一个$\alpha = 0.5$的升余弦系统占用$3\,\mathrm{MHz}$的基带带宽，使用4电平符号。比特率是多少？
- [ ] $3\,\mathrm{Mbit/s}$
- [ ] $6\,\mathrm{Mbit/s}$
- [x] $8\,\mathrm{Mbit/s}$
- [ ] $12\,\mathrm{Mbit/s}$
::: solution
$B = (1 + \alpha)R_s/2$给出$R_s = 2 \times 3/1.5 = 4\,\mathrm{Mbaud}$，每符号两比特给出$8\,\mathrm{Mbit/s}$。$12\,\mathrm{Mbit/s}$忽略了滚降；$6\,\mathrm{Mbit/s}$把带宽与符号率混淆了。
:::
:::

## 眼图 {#sec-eye}

奈奎斯特准则是关于理想脉冲的论断。实际系统有不完善的滤波器、定时抖动和噪声，工程师需要看到它们离理想有多近。所用的工具是**眼图**。

::: definition 眼图 {#def-eye}
**眼图**由接收波形$y(t)$的许多片段叠加而成，每段跨越一到两个符号周期，并由符号时钟触发，于是相邻符号的每种可能组合都叠加在一起显示出来。对二进制信令，迹线在每个采样时刻周围形成一个开口——即**眼睛**。它在采样时刻的**垂直张开度**是最低的“$+1$”迹线与最高的“$-1$”迹线之间在最坏情况下的距离；其**水平张开度**是眼睛保持张开的采样时间范围。
:::

眼图就像接收机余量的地图一样来阅读。最佳采样时刻是眼睛垂直方向最宽的地方。垂直张开度除以无码间干扰时的值，就是在码间干扰之后剩余的噪声容限比例。眼睛两侧的斜率显示对定时误差的敏感度，过零点的分散程度显示时钟恢复电路将看到的抖动。眼睛闭合意味着即使没有噪声，某些符号组合也会被错误判决。

::: widget plot
f: sum((2*mod(floor(1337/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(714/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(1650/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(397/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(1170/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(1877/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(170/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5); sum((2*mod(floor(925/2^(k + 5)), 2) - 1)*if(abs(1 - (2*a*(x - k))^2) < 1e-6, pi/4*sinc(pi/(2*a)), sinc(pi*(x - k))*cos(pi*a*(x - k))/(1 - (2*a*(x - k))^2)), k, -5, 5)
x: -1, 1
y: -1.8, 1.8
sliders: a=0.5:0.05:1:0.05
caption: 二进制眼图：八条接收波形，每条是携带不同$\pm1$符号组合的十一个升余弦脉冲之和，画在以$t = 0$处采样时刻为中心的两个符号周期上（时间以符号周期为单位）。在$t = 0$处，每条迹线都恰好通过$+1$或$-1$：零码间干扰。离开中心，迹线就散开了。减小滚降系数$\alpha$：眼睛在水平方向变窄，过冲增大，所以定时误差的代价更高；在$\alpha = 1$时，过零点还聚集在$t = \pm0.5$处，这有利于时钟恢复。
:::

::: quiz
示波器显示的二进制眼图在最佳采样时刻的垂直张开度，是同幅度无码间干扰信号张开度的$60\,\%$。最坏情况下的噪声容限降低了多少分贝？
- [ ] $2.2\,\mathrm{dB}$
- [x] $4.4\,\mathrm{dB}$
- [ ] $6.0\,\mathrm{dB}$
- [ ] $8.9\,\mathrm{dB}$
::: solution
噪声容限是电压，所以损失为$20\log_{10}(0.6) = -4.4\,\mathrm{dB}$：信号功率必须提高$4.4\,\mathrm{dB}$才能恢复最坏情况下的误码率。用$10\log_{10}$会得到错误答案$2.2\,\mathrm{dB}$。
:::
:::

::: example 眼图对定时误差的敏感度 {#ex-timing}
用升余弦脉冲发送二进制$\pm1$符号，但接收机采样迟了$0.1T$。对$\alpha = 0$、$0.25$、$0.5$和$1$，求信号项和最坏情况下的码间干扰，并说明哪些眼睛仍保持张开。
::: solution
符号$0$的样本为$p(0.1T) + \sum_{n \ne 0}a_np(0.1T - nT)$。信号项为$p(0.1T)$，最坏情况码间干扰为$\sum_{n \ne 0}\lvert p(0.1T - nT)\rvert$。对[[#eq-rc-pulse]]作数值求和（每侧两千项）：

| $\alpha$ | $p(0.1T)$ | 最坏情况码间干扰 | 垂直张开度 |
|---|---|---|---|
| $0$ | $0.984$ | $\approx1.6$（随项数增加而无界增长） | 闭合 |
| $0.25$ | $0.983$ | $0.331$ | $0.652$ |
| $0.5$ | $0.981$ | $0.197$ | $0.785$ |
| $1$ | $0.974$ | $0.079$ | $0.896$ |

垂直张开度等于信号减去最坏情况码间干扰。对sinc脉冲，码间干扰之和的行为类似$0.1\sum 1/n$，即发散的调和级数：只要随机序列足够长，总有某种组合会使眼睛闭合。适度的滚降就能完全解决这个问题；$\alpha = 0.5$在$10\,\%$的定时误差下仍保留$79\,\%$的张开度。
:::
:::

## 信道失真与均衡 {#sec-equalisation}

奈奎斯特准则适用于**总体**脉冲：发送滤波器、信道和接收滤波器合在一起。当信道已知且固定时，可以设计滤波器使总响应成为升余弦。但信道常常既不已知也不固定（长度未知的电话线、随温度变化的电缆），其失真产生的码间干扰需要设计者估计并消除。

::: example 一阶信道引起的码间干扰 {#ex-rc-channel}
幅度为$\pm A$、持续时间为$T$的极性NRZ脉冲通过一个行为如同时间常数为$\tau$的一阶RC低通滤波器的信道，并在每个比特的末尾采样。(a) 证明以$A$归一化的最坏情况垂直眼图张开度为$1 - 2e^{-T/\tau}$。(b) 对$3\text{-dB}$带宽为$500\,\mathrm{kHz}$的电缆，计算$1$和$3\,\mathrm{Mbit/s}$时的张开度，并求眼睛保持张开的最高比特率。(c) 若无码间干扰时样本的$A/\sigma = 4$（$\sigma$为噪声有效值），估计$1\,\mathrm{Mbit/s}$时最坏情况下的差错概率$Q(\text{张开度}\times A/\sigma)$。
::: solution
(a) $[0, T)$上高度为$A$的脉冲在$t = T$时把RC输出充电到$A(1 - e^{-x})$（$x = T/\tau$），此后按$A(1 - e^{-x})e^{-(t - T)/\tau}$衰减。所以当前比特的样本为$\pm A(1 - e^{-x})$，而$m$个周期之前发送的比特贡献$\pm A(1 - e^{-x})e^{-mx}$。最坏情况是所有过去的贡献都以错误的符号相加：

$$
\text{张开度} = (1 - e^{-x}) - (1 - e^{-x})\sum_{m=1}^{\infty}e^{-mx} = (1 - e^{-x}) - e^{-x} = 1 - 2e^{-x} .
$$

(b) $\tau = 1/(2\pi \times 500\,\mathrm{kHz}) = 318\,\mathrm{ns}$。在$1\,\mathrm{Mbit/s}$时，$x = 1\,\mathrm{\mu s}/318\,\mathrm{ns} = 3.14$，张开度为$1 - 2e^{-3.14} = 0.914$。在$3\,\mathrm{Mbit/s}$时，$x = 1.047$，张开度为$1 - 2 \times 0.351 = 0.298$：眼睛张开不到三分之一。当$e^{-x} = \tfrac12$即$T = \tau\ln2$时眼睛闭合，所以最高速率为$R_b = 1/(\tau\ln2) = 2\pi \times 500\,\mathrm{kHz}/0.693 = 4.53\,\mathrm{Mbit/s}$。

(c) 无码间干扰时，$Q(4) = 3.2\times10^{-5}$。在最坏组合下，$Q(0.914 \times 4) = Q(3.65) = 1.3\times10^{-4}$，大了四倍，尽管眼睛仍有$91\,\%$的张开度。由于$Q$下降得极陡，眼图张开度的小损失就会使误码率付出很大代价；对各种组合取平均比最坏情况好，但仍在同一数量级。
:::
:::

**均衡器**是接收机中抵消信道失真的滤波器。最常见的形式是**横向**（抽头延迟线，FIR）滤波器，其抽头间隔为一个符号周期，因而可以直接在采样后的脉冲上进行设计。

::: algorithm 迫零均衡器 {#alg-zero-forcing}
给定接收脉冲的样本$p_n = p(nT)$，求$2N + 1$个抽头权值$c_{-N}, \dots, c_N$，使均衡后的脉冲$q_n = \sum_{k=-N}^{N}c_kp_{n-k}$满足$q_0 = 1$且对$1 \le \lvert n\rvert \le N$有$q_n = 0$：

1. 构造$(2N + 1)\times(2N + 1)$矩阵$\mathbf P$，其元素为$P_{nk} = p_{n-k}$，$n, k = -N, \dots, N$。
2. 求解$\mathbf P\mathbf c = \mathbf e_0$，其中$\mathbf e_0$在中心位置为$1$，其余为零。
3. 检查$\lvert n\rvert > N$处的剩余码间干扰$q_n$，均衡器不控制这些值。
:::

迫零均衡器近似于信道的逆。它的弱点在于噪声：在信道响应小的地方，逆具有大的增益，从而放大噪声。**最小均方误差**均衡器在剩余码间干扰与噪声增强之间取得平衡，而**自适应**均衡器用最小均方算法根据数据连续地调整其抽头；这些属于[[random-signals/optimal-filtering]]和[[dsp]]的内容。

::: example 三抽头迫零均衡器 {#ex-zf}
接收脉冲的样本为$p_{-1} = 0.1$，$p_0 = 1$，$p_1 = -0.2$，$p_2 = 0.05$，其余均为零。设计一个3抽头迫零均衡器，并比较均衡前后的峰值畸变。
::: solution
方程$q_{-1} = 0$，$q_0 = 1$，$q_1 = 0$为

$$
\begin{bmatrix}1 & 0.1 & 0\\ -0.2 & 1 & 0.1\\ 0.05 & -0.2 & 1\end{bmatrix}\begin{bmatrix}c_{-1}\\ c_0\\ c_1\end{bmatrix} = \begin{bmatrix}0\\ 1\\ 0\end{bmatrix} ,
$$

（第$n$行为$k = -1, 0, 1$时的$p_{n-k}$）。解为$c_{-1} = -0.0961$，$c_0 = 0.9611$，$c_1 = 0.1970$。受控范围之外的均衡后样本为$q_{-2} = c_{-1}p_{-1} = -0.0096$，$q_2 = c_{-1}p_3 + c_0p_2 + c_1p_1 = 0.0481 - 0.0394 = 0.0086$，以及$q_3 = c_1p_2 = 0.0099$。

均衡前的峰值畸变：$(0.1 + 0.2 + 0.05)/1 = 0.35$。均衡后：$0.0096 + 0.0086 + 0.0099 = 0.028$，减小了十倍以上。最坏情况下的眼图张开度从$65\,\%$升到$97\,\%$。更长的均衡器会把剩余码间干扰推得更远，并使之更小。
:::
:::

::: warning 比特、符号与带宽
奈奎斯特极限针对的是**符号**率：$R_s \le 2B$，而不是$R_b \le 2B$。$B$赫兹的带宽用$M$电平符号每秒传送$2B\log_2M$比特，仅由奈奎斯特准则本身并不限制$M$能有多大。限制来自噪声：在同一峰值幅度内塞进更多的电平，它们彼此更靠近，更容易混淆。哈特利公式$R = 2B\log_2M$与香农容量$C = B\log_2(1 + S/N)$正是通过这一论证联系起来的。
:::

::: application 部分响应信令
**部分响应**（相关）编码不是靠多余的带宽去对付砖墙滤波器问题，而是引入接收机已知的、受控的码间干扰。在**双二进制**信令中，每个发送脉冲为$p(t) = \operatorname{sinc}(t/T) + \operatorname{sinc}((t - T)/T)$，其频谱$2T\cos(\pi fT)e^{-j\pi fT}$装在最小带宽$1/(2T)$之内，但在带边平滑地降到零，因而可以实现。每个样本是两个相邻符号之和，取三个值。发送端一个简单的预编码器使接收机能够由一个样本判决每个比特，而不会产生差错传播。其变体用于光传输，也曾用于磁记录读通道（PRML），在那里信道自身的响应被整形为部分响应脉冲。
:::

## 后续内容

这里的每个结果都可以推广到载波调制系统，在那里实符号$a_k$变为星座图中的复数点，脉冲则对复包络进行成形：在[[communication-systems/digital-modulation]]中，升余弦QPSK或QAM信号在其载波周围占据$(1 + \alpha)R_s$赫兹。迄今为止我们只用单一的$A/\sigma$处理的噪声，将在[[communication-systems/optimal-detection]]中得到严格分析，那里将证明接收滤波器应与发送脉冲匹配，并计算由此得到的差错概率。多径无线信道产生的码间干扰远比电缆严重；[[communication-systems/wireless-communication]]通过把数据分散到许多慢速子载波上（OFDM）来避免对它们进行均衡。

::: history
AT&T的哈里·奈奎斯特（Harry Nyquist）在两篇论文中分析了电报传输：《影响电报速度的若干因素》（“Certain factors affecting telegraph speed”，1924）和《电报传输理论的若干问题》（“Certain topics in telegraph transmission theory”，《AIEE汇刊》，1928）。后者证明了每秒可以通过带宽$B$发送$2B$个独立脉冲，并推导出使脉冲样本不失真的频谱条件，即现在所称的奈奎斯特准则，其中包括升余弦脉冲背后的残留对称构造。拉尔夫·哈特利（Ralph Hartley）同年的论文把信息速率与带宽和可区分电平数联系起来。亚当·伦德（Adam Lender）于1963年引入了双二进制信令。贝尔实验室的罗伯特·勒基（Robert Lucky）在1965–66年发明了自动均衡器和自适应均衡器，使通过交换电话网以每秒几千比特传输数据成为现实。
:::

::: summary
- 基带PAM信号为$\sum_ka_kp(t - kT)$；带宽由符号率$R_s = 1/T$决定，且$R_b = R_s\log_2M$。
- 其功率谱密度为$\lvert P(f)\rvert^2/T$乘以符号序列的频谱：脉冲决定形状，符号相关性（AMI）或脉冲设计（曼彻斯特码）去除直流，而非零的符号均值把功率浪费在谱线上。
- 零码间干扰要求$p(nT) = \delta_n$，等价于$\sum_kP(f - k/T) = T$（奈奎斯特准则）；最小带宽为$R_s/2$，只有不实用的sinc脉冲能达到。
- 滚降系数为$\alpha$的升余弦脉冲以带宽$(1 + \alpha)R_s/2$满足该准则，其拖尾按$1/t^3$衰减；根升余弦滤波器把成形任务分摊到发送端和接收端。
- 眼图显示码间干扰、噪声容限和定时敏感度；小的滚降系数使眼睛变窄并对定时误差敏感。
- 信道失真引起码间干扰，可由迫零（或MMSE，或自适应）横向均衡器消除，但有增强噪声的风险。
:::

## 习题

::: exercise 奈奎斯特带宽 {level=1 check="4800"}
求无码间干扰地每秒发送$9600$个二进制符号所需的最小带宽（赫兹）。
::: solution
$B_{\min} = R_s/2 = 4800\,\mathrm{Hz}$，只有用sinc脉冲才能达到。
:::
:::

::: exercise 升余弦带宽 {level=1 check="750000"}
一个系统用滚降系数$\alpha = 0.5$的升余弦脉冲以$1\,\mathrm{Mbaud}$发送。求基带带宽（赫兹）。
::: solution
$B = (1 + \alpha)R_s/2 = 1.5 \times 10^6/2 = 750\,\mathrm{kHz}$。
:::
:::

::: exercise 多电平比特率 {level=1 check="6e6"}
一个8电平PAM系统以$2\,\mathrm{Mbaud}$运行。求比特率（比特每秒），以及$\alpha = 0.25$时的带宽。
::: solution
$R_b = 2\times10^6 \times \log_28 = 6\,\mathrm{Mbit/s}$。$B = 1.25 \times 2\times10^6/2 = 1.25\,\mathrm{MHz}$。
:::
:::

::: exercise 单极性NRZ的直流谱线 {level=2 check="0.5"}
对等概独立比特的单极性NRZ，求直流谱线所占的总功率比例。为什么这部分功率是浪费的？
::: solution
总功率为$\E[a^2] = A^2/2$。$f = 0$处谱线的权重为$\mu_a^2\lvert P(0)\rvert^2/T^2 = (A/2)^2 = A^2/4$。比例为$0.5$。这条谱线是确定性分量，事先已知，所以不携带信息；它也无法通过交流耦合的链路。峰峰值摆幅同为$A$（电平$\pm A/2$）的极性NRZ功率为$A^2/4$，随机部分相同。
:::
:::

::: exercise 最大滚降系数 {level=2 check="1/3"}
在[[#ex-modem-design]]中，4电平PAM能使用的最大滚降系数是多少？对16电平PAM又是多少？
::: solution
$(1 + \alpha) \times 12\,\mathrm{kHz} \le 16\,\mathrm{kHz}$给出$\alpha \le 1/3$。用16电平时，$R_s = 12\,\mathrm{kbaud}$，$(1 + \alpha)6 \le 16$允许任何$\alpha \le 1$；全升余弦也能装下，还余$4\,\mathrm{kHz}$。
:::
:::

::: exercise 样本之间的脉冲值 {level=2 check="sin(pi/2)/(pi/2)*cos(pi/4)/0.75"}
求$\alpha = 0.5$的升余弦脉冲在$t = T/2$（两个采样时刻的正中间）处的值。
::: solution
由[[#eq-rc-pulse]]，取$t/T = 1/2$：$\frac{\sin(\pi/2)}{\pi/2}\cdot\frac{\cos(\pi/4)}{1 - 0.25} = 0.6366 \times 0.7071/0.75 = 0.600$。
:::
:::

::: exercise 一个迫零均衡器 {level=2 check="1/0.88"}
采样脉冲为$p_{-1} = 0.2$，$p_0 = 1$，$p_1 = 0.3$（其余为零）。求3抽头迫零均衡器的中心抽头$c_0$以及剩余码间干扰样本。
::: solution
求解$\begin{bmatrix}1 & 0.2 & 0\\ 0.3 & 1 & 0.2\\ 0 & 0.3 & 1\end{bmatrix}\mathbf c = (0, 1, 0)^{\mathsf T}$。由第1行和第3行，$c_{-1} = -0.2c_0$，$c_1 = -0.3c_0$；第2行给出$c_0(1 - 0.06 - 0.06) = 1$，所以$c_0 = 1/0.88 = 1.136$，$c_{-1} = -0.227$，$c_1 = -0.341$。剩余：$q_{-2} = c_{-1}p_{-1} = -0.045$，$q_2 = c_1p_1 = -0.102$。峰值畸变从$0.5$降到$0.148$。
:::
:::

::: exercise 全升余弦的零点 {level=3}
证明$\alpha = 1$时升余弦脉冲可以写成$p(t) = \dfrac{\sin(2\pi t/T)}{(2\pi t/T)(1 - 4t^2/T^2)}$，并由此推出它除采样时刻外，还在$t = \pm1.5T, \pm2T, \pm2.5T, \dots$处过零。为什么这有助于接收机从极性信号的过零点恢复符号时钟？
::: hint
利用$\sin\theta\cos\theta = \tfrac12\sin2\theta$。
:::
::: solution
取$\alpha = 1$，$p(t) = \frac{\sin(\pi t/T)\cos(\pi t/T)}{(\pi t/T)(1 - 4t^2/T^2)} = \frac{\frac12\sin(2\pi t/T)}{(\pi t/T)(1 - 4t^2/T^2)} = \frac{\sin(2\pi t/T)}{(2\pi t/T)(1 - 4t^2/T^2)}$。分子在$t = kT/2$（每个整数$k \ne 0$）处为零。在$k = \pm1$处分母也为零，极限为$\frac{\sin(\pi + 2\pi\epsilon)}{\pi(-4\epsilon)}\to\frac12$（记$t/T = \tfrac12 + \epsilon$），所以$p(\pm T/2) = \tfrac12$。$T$的其余所有半整数倍都是零点。因此，当符号$a_0 = +1$之后跟着$a_1 = -1$时，波形在$t = T/2$处等于$\tfrac12 - \tfrac12$，再加上其他符号在$t = T/2 - nT$处的贡献，而这些贡献全为零：无论其他符号如何，跳变都**恰好**在两个采样时刻的正中间过零。没有抖动的过零点为时钟恢复电路提供了干净的定时基准。
:::
:::

::: exercise 双二进制信令 {level=3}
在双二进制信令中，总体脉冲为$p(t) = \operatorname{sinc}(t/T) + \operatorname{sinc}((t - T)/T)$，其中$\operatorname{sinc}u = \sin(\pi u)/(\pi u)$。(a) 证明在$\lvert f\rvert < 1/(2T)$上$P(f) = 2T\cos(\pi fT)e^{-j\pi fT}$，其外为零。(b) 取$a_k = \pm1$，证明样本$y(kT) = a_k + a_{k-1}$取三个值，并解释若接收机按$a_k = y(kT) - \hat a_{k-1}$译码，为什么单个判决错误会传播。(c) 发送端改为发送$a_k = 2d_k - 1$，其中预编码比特为$d_k = b_k \oplus d_{k-1}$。证明$b_k = 1$当且仅当$y(kT) = 0$，从而每个比特由一个样本判决。
::: solution
(a) $\operatorname{sinc}(t/T)$的变换在$\lvert f\rvert < 1/(2T)$上为$T$；延迟的副本为$Te^{-j2\pi fT}$。两者之和为$T(1 + e^{-j2\pi fT}) = Te^{-j\pi fT}(e^{j\pi fT} + e^{-j\pi fT}) = 2T\cos(\pi fT)e^{-j\pi fT}$，它在带边$\lvert f\rvert = 1/(2T)$处降为零。

(b) $p(0) = 1$，$p(T) = 1$，其余$p(nT) = 0$，所以$y(kT) = a_k + a_{k-1} \in \{-2, 0, +2\}$。减去前一个**判决**意味着错误的$\hat a_{k-1}$会使$\hat a_k$也出错，依此类推：差错传播。

(c) $y = a_k + a_{k-1} = 2(d_k + d_{k-1} - 1)$。若$b_k = 0$，则$d_k = d_{k-1}$，所以$y = \pm2$；若$b_k = 1$，则$d_k \ne d_{k-1}$，所以$d_k + d_{k-1} = 1$，$y = 0$。因此规则“若$\lvert y(kT)\rvert < 1$则$\hat b_k = 1$，否则为$0$”只用到当前样本，一个差错只影响一个比特。
:::
:::
