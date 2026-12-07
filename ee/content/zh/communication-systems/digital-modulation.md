离你的笔记本电脑很近的Wi-Fi接入点，通过从$1024$种幅度与相位组合中选择一种，在每个子载波符号上发送$10$个比特；远在$20\,000\,\mathrm{km}$之外的GPS卫星则通过在两个值之间翻转其载波相位，一次发送一个比特。两者都是**数字调制**：在信道能够通过的频率上——一个无线电频段、一个光波长、电缆上的一个频隙——按照从有限集合中取出的符号，改变载波的幅度、相位或频率。[[communication-systems/amplitude-modulation]]和[[communication-systems/angle-modulation]]中的模拟方法再次出现，但有一个关键区别：接收机不再需要重现一个波形，只需判决发送的是$M$个已知信号中的哪一个。

这一区别使几何成为自然的语言。$M$个可能的信号各是一个几维空间中的点，它到原点的距离度量其能量，它到其他点的距离度量它与它们被混淆的难易程度。本课构建这个**信号空间**，把标准调制方式——幅移键控、相移键控、正交幅度调制和频移键控——描述为其中的**星座**，并用本课程的两种“货币”来比较它们：带宽（每赫兹每秒传送多少比特）和功率（每比特多少能量才能换来点之间给定的间距）。使功率比较变得精确的差错概率在[[communication-systems/optimal-detection]]中推导；这里我们为它准备好一切所需。

## 信号空间 {#sec-signal-space}

在一个符号周期$0 \le t < T$内，发送机发送$M$个有限能量波形$s_1(t), \dots, s_M(t)$之一。这些波形很少需要用到函数空间的全部维数。例如QPSK使用四个波形，它们都只是两个函数——载波频率上的余弦和正弦——的组合。

::: definition 信号空间与星座 {#def-signal-space}
设$\phi_1(t), \dots, \phi_N(t)$是$[0, T)$上的**标准正交**函数：

$$
\int_0^T\phi_i(t)\,\phi_j(t)\,\dd t = \begin{cases}1, & i = j,\\ 0, & i \ne j.\end{cases}
$$ {#eq-orthonormal}

若每个信号都是线性组合$s_m(t) = \sum_{i=1}^Ns_{mi}\phi_i(t)$，则系数

$$
s_{mi} = \int_0^Ts_m(t)\,\phi_i(t)\,\dd t
$$ {#eq-coefficients}

构成**信号矢量**$\mathbf s_m = (s_{m1}, \dots, s_{mN})$。$M$个信号矢量的集合称为**星座**，$N$称为信号集的维数。
:::

这一定义的要点是，波形的量变成了矢量的量。

::: theorem 信号空间中的能量与距离 {#thm-signal-geometry}
对于位于某个标准正交基张成空间中的信号，

$$
\int_0^Ts_m(t)s_k(t)\,\dd t = \mathbf s_m\cdot\mathbf s_k, \qquad E_m = \int_0^Ts_m^2(t)\,\dd t = \lVert\mathbf s_m\rVert^2, \qquad \int_0^T\big(s_m(t) - s_k(t)\big)^2\dd t = \lVert\mathbf s_m - \mathbf s_k\rVert^2 .
$$ {#eq-geometry}

此外，任何$M$个有限能量信号的集合都可以用$N \le M$个基函数以这种方式表示，这些基函数由格拉姆–施密特过程构造。
:::

::: proof
展开，由[[#eq-orthonormal]]，$\int s_ms_k\,\dd t = \sum_i\sum_js_{mi}s_{kj}\int\phi_i\phi_j\,\dd t = \sum_is_{mi}s_{ki}$。能量是$k = m$的情形，距离的平方是$s_m - s_k$的能量，其矢量为$\mathbf s_m - \mathbf s_k$。至于构造，取$\phi_1 = s_1/\sqrt{E_1}$。对每个后续信号$s_m$，减去它在已求得的基函数上的投影，$g_m = s_m - \sum_i\big(\int s_m\phi_i\big)\phi_i$；若$g_m \ne 0$，将其归一化即得一个新的基函数。按构造，每个$g_m$都与之前的$\phi_i$正交，而且每个信号至多增加一个函数，所以$N \le M$。这与[线性代数](/a/maths/)中对矢量所用的算法相同。
:::

**平均符号能量**为$E_s = \frac1M\sum_m\lVert\mathbf s_m\rVert^2$（等概符号），**每比特能量**为$E_b = E_s/\log_2M$。**最小距离**$d_{\min} = \min_{m \ne k}\lVert\mathbf s_m - \mathbf s_k\rVert$将控制差错概率。好的星座在给定$E_b$下具有大的$d_{\min}$。

::: example 三个基带脉冲的格拉姆–施密特正交化 {#ex-gram-schmidt}
$0 \le t < T$上的三个信号为：$s_1(t)$全程为$A$；$s_2(t)$在$t < T/2$时为$A$，在$t \ge T/2$时为$-A$；$s_3(t)$在$t < T/2$时为$A$，之后为$0$。求一组标准正交基、信号矢量、平均能量和最小距离。
::: solution
$E_1 = A^2T$，所以$\phi_1 = s_1/\sqrt{E_1}$，它在$[0, T)$上等于$1/\sqrt T$。接着，$\int s_2\phi_1\,\dd t = \frac{1}{\sqrt T}(A\frac T2 - A\frac T2) = 0$：$s_2$已经与$\phi_1$正交，所以$\phi_2 = s_2/\sqrt{A^2T}$，它在前后两半上分别为$\pm1/\sqrt T$。最后$s_3 = \frac12(s_1 + s_2)$，所以投影之后其剩余为零，不需要第三个函数：$N = 2 < M = 3$。

矢量为$\mathbf s_1 = (A\sqrt T, 0)$，$\mathbf s_2 = (0, A\sqrt T)$，$\mathbf s_3 = (A\sqrt T/2, A\sqrt T/2)$。能量分别为$A^2T$、$A^2T$和$A^2T/2$，平均为$\frac56A^2T$。距离为$\lVert\mathbf s_1 - \mathbf s_2\rVert^2 = 2A^2T$，$\lVert\mathbf s_1 - \mathbf s_3\rVert^2 = \lVert\mathbf s_2 - \mathbf s_3\rVert^2 = A^2T/2$，所以$d_{\min} = A\sqrt{T/2}$。直接验证：$s_1 - s_3$只在后半段等于$A$，能量为$A^2T/2$。
:::
:::

### 频带基

本课中的大多数调制使用同一组二维基：

$$
\phi_1(t) = \sqrt{\frac2T}\cos(2\pi f_ct), \qquad \phi_2(t) = -\sqrt{\frac2T}\sin(2\pi f_ct), \qquad 0 \le t < T .
$$ {#eq-passband-basis}

当$f_cT$为整数时它们是标准正交的，只要$f_cT \gg 1$，它们就非常接近标准正交：$\int_0^T\frac2T\cos^2(2\pi f_ct)\,\dd t = 1 + \frac{\sin(4\pi f_cT)}{4\pi f_cT}$，$\int_0^T\phi_1\phi_2\,\dd t = -\frac{1 - \cos(4\pi f_cT)}{4\pi f_cT}$，两者与理想值之差都在$1/(2\pi f_cT)$以内。矢量为$(s_1, s_2)$的信号为

$$
s(t) = \sqrt{\frac2T}\big[s_1\cos(2\pi f_ct) - s_2\sin(2\pi f_ct)\big] = \operatorname{Re}\Big\{\sqrt{\frac2T}\,(s_1 + js_2)\,e^{j2\pi f_ct}\Big\} ,
$$ {#eq-iq}

所以两个坐标恰好就是[[communication-systems/signals-spectra-channels]]中的**同相**分量和**正交**分量，而复平面上的点$s_1 + js_2$就是信号的复包络（相差常数$\sqrt{2/T}$）。星座图就是所有可能复包络的图示。

## 幅移键控与相移键控 {#sec-ask-psk}

::: definition ASK、BPSK与M-PSK {#def-psk}
采用基[[#eq-passband-basis]]：

- **通断键控**（OOK）是最简单的**幅移键控**，对$1$发送$s_1(t) = \sqrt{2E/T}\cos(2\pi f_ct)$，对$0$什么也不发送：即$\phi_1$轴上的点$\sqrt E$和$0$。
- **二进制相移键控**（BPSK）发送$\pm\sqrt{2E_b/T}\cos(2\pi f_ct)$：一个轴上反极性的点$\pm\sqrt{E_b}$。等价地，载波相位为$0$或$\pi$。
- **$M$进制相移键控**（M-PSK）发送$s_m(t) = \sqrt{2E_s/T}\cos(2\pi f_ct + \theta_m)$，$\theta_m = 2\pi m/M$（常偏移$\pi/M$）：在半径为$\sqrt{E_s}$的圆上等间隔分布的$M$个点，

$$
\mathbf s_m = \sqrt{E_s}\,(\cos\theta_m, \sin\theta_m), \qquad d_{\min} = 2\sqrt{E_s}\sin\frac{\pi}{M} .
$$ {#eq-psk}

**QPSK**即4-PSK，通常取$\theta_m = \pi/4 + m\pi/2$，即点$(\pm\sqrt{E_s/2}, \pm\sqrt{E_s/2})$。
:::

最小距离由圆上相邻两点之间的弦得到，这两点对圆心所张的角为$2\pi/M$。所有PSK信号都具有恒定包络，这对功率放大器很重要：可以把放大器驱动到压缩状态而不使信息失真。

QPSK值得再看一眼。它的四个点为$(\pm a, \pm a)$，$a = \sqrt{E_s/2}$，所以其同相坐标和正交坐标是**独立**选取的，各自是一个BPSK符号。QPSK就是在正交载波$\cos$与$\sin$上、共享同一频带的两个BPSK信号。每个携带一个比特，能量为$a^2 = E_s/2 = E_b$，所以QPSK在相同带宽内发送两倍于BPSK的比特，每比特能量相同，每比特距离也相同：$d_{\min} = 2a = 2\sqrt{E_b}$，恰好是BPSK的$d_{\min}$。

::: definition 格雷编码 {#def-gray}
**格雷映射**给星座点分配比特组合，使处于最小距离的点恰好相差一个比特。例如对8-PSK，圆周上的各点依次携带$000, 001, 011, 010, 110, 111, 101, 100$。
:::

噪声中最可能的差错是错到最近的邻点，所以采用格雷映射时，大多数符号差错只造成一个比特差错，误比特率接近误符号率除以$\log_2M$。

::: quiz
在相同的**平均**每比特能量$E_b$下比较通断键控与BPSK。OOK的最小距离与BPSK相比如何？
- [ ] 相同，因为两者都是一维二进制方案
- [x] $d_{\min}^2$只有一半（差$3\,\mathrm{dB}$）
- [ ] $d_{\min}^2$只有四分之一（差$6\,\mathrm{dB}$）
- [ ] $d_{\min}^2$是两倍，因为OOK把全部能量放在一个符号上
::: solution
OOK的点为$0$和$\sqrt{E_1}$，平均能量$E_b = E_1/2$，所以$d^2 = E_1 = 2E_b$。BPSK的点$\pm\sqrt{E_b}$有$d^2 = 4E_b$。OOK把一半能量浪费在均值上（星座的中心不在原点），与[[communication-systems/baseband-transmission]]中单极性NRZ的直流谱线完全一样。若以**峰值**能量衡量，OOK差$6\,\mathrm{dB}$。
:::
:::

::: example QPSK链路的带宽 {#ex-qpsk-bandwidth}
一条卫星链路用滚降系数$\alpha = 0.35$的根升余弦脉冲发送$10\,\mathrm{Mbit/s}$。分别求采用BPSK和QPSK时的占用带宽以及各自的频谱效率。
::: solution
频带线性调制把复包络的基带频谱搬移到$\pm f_c$，所以其带宽是基带带宽的两倍：$B = (1 + \alpha)R_s$（见下文的[[#thm-passband-psd]]）。

BPSK：$R_s = R_b = 10\,\mathrm{Mbaud}$，所以$B = 1.35 \times 10 = 13.5\,\mathrm{MHz}$，$\eta = 10/13.5 = 0.74\,\mathrm{bit/s/Hz}$。

QPSK：$R_s = R_b/2 = 5\,\mathrm{Mbaud}$，所以$B = 1.35 \times 5 = 6.75\,\mathrm{MHz}$，$\eta = 1.48\,\mathrm{bit/s/Hz}$。在相同的$E_b$和相同的$d_{\min}$下只用一半带宽：这就是卫星通信的主力是QPSK而不是BPSK的原因。
:::
:::

## 正交幅度调制 {#sec-qam}

PSK把它的点分布在圆周上，随着$M$增大，它们挤在一起：$d_{\min} \approx 2\pi\sqrt{E_s}/M$。如果这些点在幅度上也有变化，平面就能提供更多空间。**正交幅度调制**把点放在网格上。

::: definition 方形QAM {#def-qam}
**方形$M$-QAM**（$M = 4, 16, 64, 256, \dots$）从$\sqrt M$电平PAM字母表$\{\pm\frac d2, \pm\frac{3d}{2}, \dots, \pm\frac{(\sqrt M - 1)d}{2}\}$中独立地选取每个坐标，使星座成为间距为$d = d_{\min}$的$\sqrt M \times \sqrt M$方形网格。发送信号为

$$
s(t) = \sqrt{\frac2T}\big[a_I\cos(2\pi f_ct) - a_Q\sin(2\pi f_ct)\big] ,
$$ {#eq-qam}

其中$a_I$与$a_Q$是两个坐标。非方形尺寸（32-QAM、128-QAM）使用“十字形”星座。
:::

::: theorem 方形QAM的能量与距离 {#thm-qam-energy}
对于等概的点，间距为$d$的方形$M$-QAM的平均符号能量为

$$
E_s = \frac{(M - 1)\,d^2}{6} ,
$$ {#eq-qam-energy}

因此

$$
\frac{d_{\min}^2}{E_b} = \frac{6\log_2M}{M - 1} .
$$ {#eq-qam-dmin}
:::

::: proof
每个坐标在$L = \sqrt M$个电平$(2i - 1 - L)d/2$（$i = 1, \dots, L$）上均匀分布。其均方值为

$$
\frac{d^2}{4L}\sum_{i=1}^{L}(2i - 1 - L)^2 = \frac{d^2}{4}\cdot\frac{L^2 - 1}{3} = \frac{(L^2 - 1)d^2}{12},
$$

这里用到$L$个间隔为2的值$-(L - 1), \dots, L - 1$的平方和等于$L(L^2 - 1)/3$。两个坐标相互独立且均方值相同，所以$E_s = 2(L^2 - 1)d^2/12 = (M - 1)d^2/6$。用$E_b = E_s/\log_2M$去除$d^2$即得[[#eq-qam-dmin]]。
:::

对QPSK（$M = 4$），公式给出$d^2/E_b = 4$，与上面所得一致。对16-QAM给出$1.6$，相对于QPSK损失$10\log_{10}(4/1.6) = 4.0\,\mathrm{dB}$；对64-QAM为$0.571$（$8.5\,\mathrm{dB}$）；对256-QAM为$0.188$（$13.3\,\mathrm{dB}$）。对大的$M$，$M$每变为四倍（每符号多两个比特）约需付出$6\,\mathrm{dB}$——与[[communication-systems/pulse-code-modulation]]中量化的每维每比特$6\,\mathrm{dB}$相同，原因也相同：每维电平数加倍时网格间距减半。

与16-PSK比较：$d^2/E_b = 4 \times 4\sin^2(\pi/16) = 0.609$，比16-QAM差$4.2\,\mathrm{dB}$。超过八个点之后，QAM在每种尺寸下都优于PSK，这就是每个高速系统都使用QAM的原因。

::: example 为无线链路选择星座 {#ex-qam-design}
一个$20\,\mathrm{MHz}$信道必须用$\alpha = 0.25$的根升余弦脉冲传送$80\,\mathrm{Mbit/s}$。(a) 信道允许的最高符号率是多少？每个符号需要多少比特？(b) 选择一种方形QAM星座，并求实际的符号率与占用带宽。(c) 在相同$d_{\min}$下，它比QPSK多需多少$E_b$？(d) 求其峰均功率比。
::: solution
(a) $B = (1 + \alpha)R_s \le 20\,\mathrm{MHz}$给出$R_s \le 16\,\mathrm{Mbaud}$。于是每个符号需要$\log_2M \ge 80/16 = 5$比特。

(b) 至少有$5$比特的最小方形星座是64-QAM（$6$比特）。于是$R_s = 80/6 = 13.33\,\mathrm{Mbaud}$，$B = 1.25 \times 13.33 = 16.7\,\mathrm{MHz}$，在信道之内。（32点十字形星座恰好能以$16\,\mathrm{Mbaud}$装进$20\,\mathrm{MHz}$，但毫无余量。）

(c) 在相同$d_{\min}$下多需$10\log_{10}(4/0.571) = 8.5\,\mathrm{dB}$的$E_b$。

(d) 取$d = 2$，电平为$\pm1, \pm3, \pm5, \pm7$；$E_s = 63 \times 4/6 = 42$，角点$(7, 7)$的能量为$98$。峰均功率比为$98/42 = 2.33$，即$3.7\,\mathrm{dB}$：功率放大器必须回退约这么多（经过脉冲成形之后还要更多），以免使外侧的点失真，这一点与PSK不同。
:::
:::

::: quiz
以相同的平均功率和相同的符号率接收一个16-QAM信号和一个QPSK信号。与QPSK相比，16-QAM信号携带
- [ ] 两倍的比特率，最小距离相同
- [x] 两倍的比特率，最小距离小$\sqrt{5}$倍
- [ ] 四倍的比特率，最小距离小四倍
- [ ] 相同的比特率，最小距离更大
::: solution
16-QAM每个符号携带$4$比特，而QPSK为$2$，所以比特率为两倍。在相同$E_s$下，QPSK有$d^2 = 2E_s$（由$E_s = 3d^2/6$），16-QAM有$d^2 = 6E_s/15 = 0.4E_s$。距离平方之比为$5$，所以距离小$\sqrt5 = 2.24$倍（符号能量相同时为$7\,\mathrm{dB}$，比特能量相同时为$4\,\mathrm{dB}$）。
:::
:::

## 频移键控与正交信号 {#sec-fsk}

PSK和QAM在同样的两个维度中放入更多比特。**频移键控**反其道而行之：它的$M$个信号各用一个自己的维度。

::: definition M进制FSK {#def-fsk}
**$M$进制频移键控**对符号$m = 1, \dots, M$发送

$$
s_m(t) = \sqrt{\frac{2E_s}{T}}\cos\big(2\pi(f_c + m\,\Delta f)t\big), \qquad 0 \le t < T ,
$$ {#eq-fsk}

其中$\Delta f$是**单音间隔**（频率间隔）。二进制FSK（$M = 2$）有两个单音$f_c + \Delta f$与$f_c + 2\Delta f$，常以它们的中心为基准写成$f_c \pm \Delta f/2$。
:::

::: theorem FSK单音的正交性 {#thm-fsk-orthogonal}
对$f_cT \gg 1$，相隔$\Delta f$的两个FSK单音的归一化相关为

$$
\rho = \frac{1}{E_s}\int_0^Ts_m(t)s_k(t)\,\dd t \approx \frac{\sin(2\pi\Delta f_{mk}T)}{2\pi\Delta f_{mk}T}, \qquad \Delta f_{mk} = (m - k)\Delta f .
$$ {#eq-fsk-rho}

当$\Delta f$是$1/(2T)$的倍数时各单音正交，这是**相干**检测（接收机知道载波相位）的最小间隔。若每个单音的相位未知，要对每种相位都正交，间隔必须是$1/T$的倍数，这是**非相干**检测的最小间隔。
:::

::: proof
利用$\cos A\cos B = \frac12[\cos(A - B) + \cos(A + B)]$：

$$
\frac{2}{T}\int_0^T\cos(2\pi f_1t)\cos(2\pi f_2t)\,\dd t = \frac{\sin(2\pi(f_1 - f_2)T)}{2\pi(f_1 - f_2)T} + \frac{\sin(2\pi(f_1 + f_2)T)}{2\pi(f_1 + f_2)T} .
$$

第二项至多为$1/(2\pi(f_1 + f_2)T)$，当$f_cT \gg 1$时可以忽略。当$2(f_1 - f_2)T$是非零整数时第一项为零。若第二个单音具有任意相位$\psi$，相关变为$\frac1T\int_0^T\cos(2\pi(f_1 - f_2)t - \psi)\,\dd t$（同样略去和频项），它对每个$\psi$都为零，当且仅当$\int\cos(2\pi\Delta ft)$与$\int\sin(2\pi\Delta ft)$在$[0, T)$上都为零，这要求$\Delta fT$是非零整数。
:::

::: widget plot
f: sin(2*pi*x)/(2*pi*x); abs(sin(pi*x)/(pi*x))
x: 0.01, 3
y: -0.3, 1.05
labels: \rho\ \text{(相干)}; \lvert\rho\rvert\ \text{(相位未知)}
caption: 两个FSK单音之间的相关随其间隔$\Delta f$（以符号率$1/T$为单位）的变化。相位已知时（蓝色），在$\Delta fT = 0.5$的每个倍数处单音正交，在$0.7$附近略呈**负**相关，这使两个信号比正交信号相距稍远。相位未知时（橙色：对所有相位差取最大的相关），正交需要$\Delta fT = 1, 2, \dots$，间隔加倍。把鼠标悬停在$\Delta fT = 0.833$附近，这是老式Bell 202调制解调器的间隔。
:::

正交信号的每一对都有$\lVert\mathbf s_m - \mathbf s_k\rVert^2 = 2E_s$，所以$d_{\min}^2/E_b = 2\log_2M$：它随$M$**增大**。正交信令以带宽换取功率效率，因为间隔为$1/(2T)$的$M$个单音约占$M/(2T)$赫兹，其频谱效率$\eta \approx 2\log_2M/M$随$M$增大而下降。它是QAM的镜像。

::: example Bell 202调制解调器 {#ex-bell202}
Bell 202调制解调器（至今仍用于来电显示和某些工业链路）以二进制FSK发送$1200\,\mathrm{bit/s}$，单音位于$1200\,\mathrm{Hz}$和$2200\,\mathrm{Hz}$。(a) 求两个单音在一个比特内的相关。(b) 在相同$E_b$下，将其距离平方与正交BFSK和BPSK比较。(c) 什么样的间隔能使两个单音对非相干检测是正交的？
::: solution
(a) $\Delta fT = 1000/1200 = 0.833$，所以$\rho = \sin(2\pi \times 0.833)/(2\pi \times 0.833) = -0.866/5.236 = -0.165$。（这里$f_cT$只有约$1.4$，所以被忽略的和频项并不是微不足道的；这一估计只具参考意义。）

(b) 对能量为$E_b$、相关为$\rho$的两个信号，$d^2 = \lVert\mathbf s_1\rVert^2 + \lVert\mathbf s_2\rVert^2 - 2\mathbf s_1\cdot\mathbf s_2 = 2E_b(1 - \rho) = 2.33E_b$。正交BFSK为$2E_b$，所以这里好$0.66\,\mathrm{dB}$；BPSK为$4E_b$，还要再好$2.3\,\mathrm{dB}$。最佳的二进制FSK间隔$\Delta fT = 0.715$（$\rho = -0.217$）比正交情形好$0.85\,\mathrm{dB}$。

(c) $1/T = 1200\,\mathrm{Hz}$的倍数，例如$1200$与$2400\,\mathrm{Hz}$。实际中Bell 202接收机是非相干的（一个鉴频器，或一对带包络检波器的滤波器），所以单音并非严格正交，会损失一点性能；在电话线上以$1200\,\mathrm{bit/s}$传输时，这对于一个非常简单的接收机来说是可以接受的代价。
:::
:::

::: application 最小频移键控与GSM
采用最小相干间隔$\Delta f = 1/(2T)$、且相位在比特之间保持连续的二进制FSK，称为**最小频移键控**（MSK）。它可以看作采用半正弦脉冲的偏移QPSK，具有恒定包络且没有相位跳变，其频谱按$1/f^4$下降，而不是矩形脉冲PSK的$1/f^2$。用高斯滤波器平滑频率跳变就得到**GMSK**，即GSM蜂窝系统的调制方式（带宽–时间积$BT = 0.3$，在$200\,\mathrm{kHz}$信道中传送$270.8\,\mathrm{kbit/s}$），之所以选择它，是因为其恒定包络使手机可以使用高效廉价的放大器。
:::

## 频谱与带宽效率 {#sec-spectra}

线性调制的频带信号（ASK、PSK、QAM）是放在载波上的、由复符号构成的基带PAM信号：

$$
s(t) = \operatorname{Re}\Big\{\tilde s(t)e^{j2\pi f_ct}\Big\}, \qquad \tilde s(t) = \sum_k c_k\,p(t - kT), \quad c_k = a_{I,k} + ja_{Q,k} .
$$ {#eq-linear-mod}

::: theorem 线性调制的功率谱 {#thm-passband-psd}
若复符号$c_k$互不相关、均值为零且$\E\lvert c_k\rvert^2 = \sigma_c^2$，则复包络的功率谱密度为$S_{\tilde s}(f) = \frac{\sigma_c^2}{T}\lvert P(f)\rvert^2$，而频带信号的功率谱密度为

$$
S_s(f) = \frac14\big[S_{\tilde s}(f - f_c) + S_{\tilde s}(-f - f_c)\big] .
$$ {#eq-passband-psd}

因此占用带宽是$p(t)$的基带带宽的两倍：升余弦成形时为$B = (1 + \alpha)R_s$，矩形脉冲时第一零点带宽为$2R_s$。**频谱效率**为

$$
\eta = \frac{R_b}{B} = \frac{\log_2M}{1 + \alpha}\ \mathrm{bit/s/Hz} .
$$ {#eq-eta}
:::

::: proof
复包络是一个由复符号构成的PAM信号，用$\E[c_kc_{k+m}^*]$代替$R_a(m)$，[[communication-systems/baseband-transmission#thm-pam-psd]]的论证照样成立，给出$\sigma_c^2\lvert P\rvert^2/T$。对于在约定$s = \operatorname{Re}\{\tilde se^{j2\pi f_ct}\}$下复包络为$\tilde s$的带通信号，其功率谱密度是包络功率谱密度平移到$+f_c$后的$\frac14$，再加上它在$-f_c$处的镜像（把[[communication-systems/signals-spectra-channels#thm-bandpass-spectrum]]应用于功率谱）。占据$\lvert f\rvert \le (1 + \alpha)/(2T)$的基带频谱变为$f_c$周围宽度为$(1 + \alpha)/T$的频带。由$R_b = R_s\log_2M$即得效率。
:::

所以在相同符号率下，频带系统需要实基带系统两倍的带宽，但它每个符号携带两个实维度（I和Q），因此每维的效率不变。取$\alpha = 0.25$：BPSK为$0.8$，QPSK为$1.6$，16-QAM为$3.2$，64-QAM为$4.8$，256-QAM为$6.4\,\mathrm{bit/s/Hz}$。正交FSK约需$M/(2T)$赫兹，达到$2\log_2M/M$：$M = 2$和$4$时为$1$，$8$时为$0.75$，$16$时为$0.5$。

::: warning 符号能量、比特能量与SNR
通行的“信噪比”有三种：$E_b/N_0$（每比特能量与噪声密度之比）、$E_s/N_0 = (E_b/N_0)\log_2M$，以及与带宽定义有关的SNR $S/N = (E_s/T)/(N_0B)$。它们相差$10\log_{10}\log_2M$（例如16-QAM为$6\,\mathrm{dB}$）和$10\log_{10}(BT)$。不同$M$的调制之间的比较只有在$E_b/N_0$下才是公平的；链路预算通常给出$S/N$或$C/N_0$，你必须进行换算。总要写上下标。
:::

## 功率–带宽权衡 {#sec-tradeoff}

现在每种调制都有两个数字：带宽效率$\eta$和功率效率$d_{\min}^2/E_b$。下表把它们汇集在一起。

| 调制方式 | $\eta$（$\alpha = 0$） | $d_{\min}^2/E_b$ | 相对BPSK的损失 |
|---|---|---|---|
| BPSK | $1$ | $4$ | $0\,\mathrm{dB}$ |
| QPSK | $2$ | $4$ | $0\,\mathrm{dB}$ |
| 8-PSK | $3$ | $1.76$ | $3.6\,\mathrm{dB}$ |
| 16-QAM | $4$ | $1.60$ | $4.0\,\mathrm{dB}$ |
| 16-PSK | $4$ | $0.61$ | $8.2\,\mathrm{dB}$ |
| 64-QAM | $6$ | $0.571$ | $8.5\,\mathrm{dB}$ |
| 256-QAM | $8$ | $0.188$ | $13.3\,\mathrm{dB}$ |
| 4-FSK（正交） | $1$ | $4$ | $0\,\mathrm{dB}$ |
| 16-FSK（正交） | $0.5$ | $8$ | $-3.0\,\mathrm{dB}$（增益） |

香农容量定理划定了边界。以接收功率$P = E_bR_b$在带宽$B$内以速率$R_b$传输的系统，只有当$R_b \le C = B\log_2(1 + P/(N_0B))$时才能可靠。记$\eta = R_b/B$及$P/(N_0B) = \eta E_b/N_0$，这就是$\eta \le \log_2(1 + \eta E_b/N_0)$，或

$$
\frac{E_b}{N_0} \ge \frac{2^\eta - 1}{\eta} .
$$ {#eq-shannon-bound}

当$\eta \to 0$时，这个界趋于$\ln2$，即$-1.59\,\mathrm{dB}$，这是白高斯噪声中可靠通信所需每比特能量的绝对最小值。

::: widget plot
f: 10*log10((2^x - 1)/x)
x: 0.1, 9
y: -3, 24
points: 1, 9.6; 2, 9.6; 3, 13.0; 4, 13.4; 4, 17.4; 6, 17.8; 8, 22.5; 1, 9.9; 0.75, 8.4; 0.5, 7.4; 1, 12.6
labels: \text{香农极限 } (2^\eta - 1)/\eta
caption: 功率–带宽平面：频谱效率$\eta$（bit/s/Hz，横轴）对不编码时达到$10^{-5}$误比特率所需的$E_b/N_0$（分贝，纵轴）。曲线是香农极限：任何系统都不能在它下方工作。各点从左起：16-、8-和4-FSK以及相干二进制FSK；BPSK位于$(1, 9.6)$；QPSK $(2, 9.6)$；8-PSK $(3, 13.0)$；16-QAM $(4, 13.4)$与16-PSK $(4, 17.4)$；64-QAM $(6, 17.8)$；256-QAM $(8, 22.5)$。向右移动要付出功率；向下移动要付出带宽。在$10^{-5}$处，每个未编码系统都距极限约$7.5$到$10\,\mathrm{dB}$，这一差距由纠错码来弥补。
:::

这个平面使工程上的选择一目了然。深空探测器有富余的带宽而功率极少：它工作在左侧，使用低码率编码以及（历史上的）正交信令。电缆调制解调器或微波回程链路SNR高而授权信道窄：它工作在右侧，使用256-QAM或更高阶的调制。蜂窝系统则自适应：随着接收SNR的变化，它在平面上移动，从小区边缘的QPSK到基站附近的256-QAM。

::: remark 差分调制与非相干调制
相干PSK和QAM接收机必须知道载波相位，它由锁相环从接收信号中恢复（对对称星座存在$\pi$或$\pi/2$的模糊）。**差分PSK**把信息编码在从一个符号到下一个符号的相位**变化**中，从而同时避开这两个问题：接收机把每个符号与前一个符号比较，恒定的未知相位被抵消。在实用误码率下，二进制DPSK约损失$1\,\mathrm{dB}$，$M$更大时损失更多。采用包络检波器的非相干FSK完全不需要相位参考；[[communication-systems/optimal-detection]]计算其代价。
:::

## 后续内容

本课的星座将在[[communication-systems/optimal-detection]]中转化为具体的差错概率，那里将证明最优接收机把接收信号投影到基函数上并选择最近的星座点，于是$d_{\min}$与$E_b/N_0$通过$Q$函数决定了一切。[[communication-systems/wireless-communication]]把QAM放到OFDM的子载波上，并使星座适应衰落信道。弥补与香农极限之间的差距是[[information-theory/channel-capacity]]及其后各编码章节的主题，而产生和放大这些信号的射频硬件在[[rf-microwave]]中讨论。

::: history
电报本来就是通断键控，频移键控在20世纪30年代用于无线电传打字，也用于最早的电话线调制解调器：1962年的Bell 103以FSK发送$300\,\mathrm{bit/s}$，Bell 202发送$1200\,\mathrm{bit/s}$。20世纪60年代初，相位调制与四相差分PSK随Bell 201数据机出现。把信号看作空间中的点、差错概率由距离支配的几何观点，由弗拉基米尔·科捷利尼科夫（Vladimir Kotelnikov）在他1947年关于信号“潜在抗噪声性”的博士论文中，以及克劳德·香农（Claude Shannon）在1949年发展起来，并通过约翰·沃曾克拉夫特（John Wozencraft）与欧文·雅各布斯（Irwin Jacobs）的教科书《通信工程原理》（*Principles of Communication Engineering*，1965）成为标准教学内容。星座越来越大的QAM调制解调器把电话线速率从$9600\,\mathrm{bit/s}$（ITU V.29与V.32，后者于1984年通过，采用基于戈特弗里德·昂格尔伯克（Gottfried Ungerboeck）1982年工作的网格编码QAM）提高到20世纪90年代中期V.34的$33.6\,\mathrm{kbit/s}$。GMSK于20世纪80年代后期被GSM采用。
:::

::: summary
- 信号是标准正交基中的矢量：能量是长度的平方，波形之间的距离就是其矢量之间的距离；格拉姆–施密特过程求出维数$N \le M$的基。
- 频带基$\sqrt{2/T}\cos$、$-\sqrt{2/T}\sin$使星座点成为复包络$s_1 + js_2$。
- BPSK与QPSK的$d_{\min}^2 = 4E_b$；QPSK在相同带宽内发送两倍的比特。M-PSK的$d_{\min} = 2\sqrt{E_s}\sin(\pi/M)$。
- 方形QAM的$E_s = (M - 1)d^2/6$，$d_{\min}^2/E_b = 6\log_2M/(M - 1)$：每符号每多两个比特约多需$6\,\mathrm{dB}$功率，且当$M \ge 16$时优于PSK。
- FSK单音在间隔为$1/(2T)$时对相干检测正交，在$1/T$时对非相干检测正交；随着$M$增大，正交信令获得功率效率而失去带宽效率。
- 采用升余弦脉冲的线性调制占用$B = (1 + \alpha)R_s$，达到$\eta = \log_2M/(1 + \alpha)$。
- 香农界$E_b/N_0 \ge (2^\eta - 1)/\eta$（至少$-1.59\,\mathrm{dB}$）是功率–带宽平面的边界；在$P_b = 10^{-5}$时未编码调制距它$7.5$到$10\,\mathrm{dB}$。
:::

## 习题

::: exercise BPSK带宽 {level=1 check="3e6"}
一个BPSK信号以$\alpha = 0.5$的升余弦成形传送$2\,\mathrm{Mbit/s}$。求占用带宽（赫兹）。
::: solution
$R_s = 2\,\mathrm{Mbaud}$，$B = (1 + \alpha)R_s = 3\,\mathrm{MHz}$。
:::
:::

::: exercise 16-QAM的能量 {level=1 check="10"}
16-QAM星座的坐标取值为$\pm1$和$\pm3$。求平均符号能量（以同样单位的平方计）和$d_{\min}$。
::: solution
$d = 2$，[[#eq-qam-energy]]给出$E_s = 15 \times 4/6 = 10$。直接计算：每个坐标的均方值为$(1 + 9)/2 = 5$，共有两个坐标。$d_{\min} = 2$。
:::
:::

::: exercise 8-PSK的距离 {level=1 check="2*sin(pi/8)"}
求$E_s = 1$的8-PSK的$d_{\min}$。
::: solution
$d_{\min} = 2\sqrt{E_s}\sin(\pi/8) = 2 \times 0.3827 = 0.765$。
:::
:::

::: exercise 64-QAM的频谱效率 {level=2 check="5"}
求采用滚降系数$0.2$的根升余弦脉冲的64-QAM的频谱效率（bit/s/Hz），以及在$10\,\mathrm{MHz}$信道中的比特率。
::: solution
$\eta = 6/1.2 = 5\,\mathrm{bit/s/Hz}$，所以在$10\,\mathrm{MHz}$中为$50\,\mathrm{Mbit/s}$（$R_s = 8.33\,\mathrm{Mbaud}$）。
:::
:::

::: exercise FSK单音间隔 {level=2 check="4800"}
一个二进制FSK系统以$9600\,\mathrm{baud}$运行。分别求正交相干检测和非相干检测的最小单音间隔（赫兹）。
::: solution
相干：$1/(2T) = 4800\,\mathrm{Hz}$。非相干：$1/T = 9600\,\mathrm{Hz}$。
:::
:::

::: exercise PSK与QAM {level=2 check="10*log10(1.6/(16*sin(pi/16)^2))"}
在相同$d_{\min}$下，16-PSK比16-QAM多需多少分贝的$E_b$？
::: solution
16-PSK：$d^2/E_b = 4\log_216\sin^2(\pi/16) = 16 \times 0.03806 = 0.609$。16-QAM：$1.6$。比值为$2.63$，即$4.2\,\mathrm{dB}$。
:::
:::

::: exercise 16-QAM的峰均比 {level=2 check="10*log10(1.8)"}
求16-QAM星座（脉冲成形之前）的峰均功率比（分贝）。它为什么对发送机很重要？
::: solution
电平为$\pm1, \pm3$时，角点能量为$9 + 9 = 18$，平均值为$10$。比值为$1.8$，即$2.55\,\mathrm{dB}$。功率放大器必须不压缩地处理峰值，所以它的平均功率至少要比饱和电平低$2.55\,\mathrm{dB}$（脉冲成形增加过冲之后还要更多），这降低了其效率。PSK星座的峰均比为$0\,\mathrm{dB}$。
:::
:::

::: exercise QAM的渐近性质 {level=3}
(a) 从[[#thm-qam-energy]]出发，证明对大的$M$，$M$每变为四倍，$d_{\min}^2/E_b$就减小一个趋于$4\cdot\frac{\log_2M}{\log_2M + 2}$的因子，并计算从64-QAM到256-QAM以及从1024-QAM到4096-QAM的损失（分贝）。(b) 在固定$E_s$下，对大的$M$，$M$每变为四倍$d_{\min}^2$下降多少分贝？把你的答案与量化器的每比特$6\,\mathrm{dB}$规则联系起来。
::: solution
(a) $M$与$4M$的$d^2/E_b$之比为$\frac{6\log_2M/(M - 1)}{6(\log_2M + 2)/(4M - 1)} = \frac{\log_2M}{\log_2M + 2}\cdot\frac{4M - 1}{M - 1} \to 4\frac{\log_2M}{\log_2M + 2}$。从64到256：$d^2/E_b$从$36/63 = 0.5714$降到$48/255 = 0.1882$，比值$3.04$，即$4.8\,\mathrm{dB}$。从1024到4096：$d^2/E_b = 60/1023 = 0.05865$与$72/4095 = 0.01758$，比值$3.34$，即$5.2\,\mathrm{dB}$；它只是缓慢地趋于$6\,\mathrm{dB}$，因为每符号多出的两个比特也分摊了符号能量，所以在固定$E_s$下$E_b$按因子$\log_2M/(\log_2M + 2)$下降。

(b) 在固定$E_s$下，$d^2 = 6E_s/(M - 1)$，所以$M$变为四倍时$d^2$几乎恰好除以$4$：$6.0\,\mathrm{dB}$。每维电平数加倍使间距减半，正如量化器电平数加倍使步长减半并损失$6\,\mathrm{dB}$的SQNR；在QAM中，每维多一个比特要损失$6\,\mathrm{dB}$的$E_s/N_0$。
:::
:::

::: exercise 最佳二进制FSK间隔 {level=3}
对$f_cT \gg 1$的相干二进制FSK，两个信号之间的距离平方为$2E_b(1 - \rho)$，$\rho$由[[#eq-fsk-rho]]给出。(a) 证明使$\rho$最小的间隔满足$\tan(2\pi x) = 2\pi x$，其中$x = \Delta fT$，并用数值方法求出它。(b) 求相对于正交BFSK的增益（分贝）。(c) 解释为什么没有任何二进制信号集能超过BPSK的$d^2 = 4E_b$，以及最佳FSK差多少。
::: hint
对$u = 2\pi x$求$\sin u/u$的导数。
:::
::: solution
(a) $\frac{\dd}{\dd u}\frac{\sin u}{u} = \frac{u\cos u - \sin u}{u^2} = 0$给出$\tan u = u$。第一个非零根为$u = 4.4934$，所以$x = 0.7151$，此时$\rho = \sin(4.4934)/4.4934 = -0.2172$。

(b) $d^2 = 2E_b \times 1.2172$，相对于正交信号的增益为$10\log_{10}1.2172 = 0.85\,\mathrm{dB}$。

(c) 对能量为$E_b$的两个信号，$d^2 = 2E_b(1 - \rho)$且$\rho \ge -1$，所以$d^2 \le 4E_b$，等号只在$\rho = -1$即$s_2 = -s_1$时成立：反极性信号（BPSK）。最佳FSK的$d^2 = 2.43E_b$，比BPSK差$2.15\,\mathrm{dB}$。
:::
:::
