把手机贴在耳边走几步，接收信号强度就可能变化一千倍，每隔几厘米就起伏一次。走到一栋楼后面，平均值下降十倍。离基站远一公里，它又下降一万倍。[[communication-systems/optimal-detection]]中的链路都不是这样的：在那里每比特接收能量是一个固定的数，一旦$E_b/N_0$超过$10\,\mathrm{dB}$左右，差错概率就断崖式下降。处在杂乱环境中、终端在移动的无线电信道是另一类信道，现代无线系统——蜂窝网络、Wi-Fi、蓝牙——都是围绕它的种种特性构建的。

本课在三个尺度上描述无线电信道。**路径损耗**决定数公里范围内的平均接收功率，是**链路预算**的基础。建筑物和地形造成的**阴影**使这个平均值在几十米的范围内变化。**多径衰落**，即沿不同路径到达的信号副本之间的干涉，使信号在不到一个波长的范围内变化，对宽带信号还会随频率变化。我们计算衰落使上一课的误码率恶化到什么程度，以及**分集**如何把它们挽回，说明**OFDM**如何把频率选择性信道变成许多简单的平坦信道，并概述许多用户共享一个频段的**多址**方法，最后讨论使蜂窝网络成为可能的频率复用。

## 路径损耗与链路预算 {#sec-path-loss}

在自由空间中，发射机辐射的功率分布在面积不断增大的球面上，接收天线收集落在其有效面积上的那一部分。

::: theorem 弗里斯传输方程 {#thm-friis}
功率为$P_T$、天线增益为$G_T$的发射机与天线增益为$G_R$的接收机，在自由空间中相距$d$（互处远场，极化匹配），给出接收功率

$$
P_R = P_TG_TG_R\Big(\frac{\lambda}{4\pi d}\Big)^2 ,
$$ {#eq-friis}

其中$\lambda = c/f$是波长。以分贝表示，$P_R = P_T + G_T + G_R - L_{fs}$，其中**自由空间路径损耗**为

$$
L_{fs} = 20\log_{10}\frac{4\pi d}{\lambda}\ \mathrm{dB} .
$$ {#eq-fspl}
:::

::: proof
各向同性源把$P_T$均匀分布在面积为$4\pi d^2$的球面上；增益为$G_T$的天线使之集中，在其主方向上给出功率密度$P_TG_T/(4\pi d^2)$。增益为$G_R$的接收天线具有**有效面积**$A_e = G_R\lambda^2/(4\pi)$，这是天线理论的一个结果（在[[rf-microwave/antennas]]中由互易性和一个热力学论证推导）。接收功率等于密度乘以面积：

$$
P_R = \frac{P_TG_T}{4\pi d^2}\cdot\frac{G_R\lambda^2}{4\pi} = P_TG_TG_R\Big(\frac{\lambda}{4\pi d}\Big)^2 . \qquad
$$
:::

自由空间损耗随距离每十倍增加$20\,\mathrm{dB}$，随频率每十倍也增加$20\,\mathrm{dB}$。对频率的依赖并不是空间的性质，而是固定增益天线的性质：固定**面积**的天线其增益按$f^2$增长，恰好抵消了它。在地面附近，反射和遮挡使损耗比$d^2$增长得更快。

::: definition 对数距离路径损耗与阴影 {#def-path-loss}
**对数距离模型**给出距离$d$处的路径损耗为

$$
L(d) = L(d_0) + 10n\log_{10}\frac{d}{d_0} + X_\sigma\ \ \mathrm{dB} ,
$$ {#eq-log-distance}

其中$L(d_0)$是参考距离$d_0$处的损耗（室内常取$1\,\mathrm m$处、室外常取$100\,\mathrm m$处的自由空间值），$n$是**路径损耗指数**（自由空间为$2$，城市小区约为$2.7$–$3.5$，建筑物内为$3$–$4$），$X_\sigma$是**阴影**，建模为以分贝计的零均值高斯随机变量（**对数正态阴影**），其标准差$\sigma$通常为$4$到$10\,\mathrm{dB}$。
:::

::: definition 链路预算 {#def-link-budget}
**链路预算**是以分贝对发射机与检测器之间的每一项增益和损耗所作的核算：

$$
\frac{E_b}{N_0} = P_T + G_T + G_R - L - L_{\mathrm{other}} - \big(-174\,\mathrm{dBm/Hz} + F\big) - 10\log_{10}R_b ,
$$ {#eq-link-budget}

其中功率以dBm计，$L$是路径损耗，$L_{\mathrm{other}}$是电缆、人体和穿透损耗，$F$是接收机噪声系数。**链路余量**是可用的与所需的$E_b/N_0$（或SNR）之差；它必须覆盖阴影和衰落。
:::

::: example Wi-Fi链路预算 {#ex-wifi-budget}
一个$2.4\,\mathrm{GHz}$的接入点在$20\,\mathrm{MHz}$信道中发射$20\,\mathrm{dBm}$；两副天线都有$2\,\mathrm{dBi}$的增益，客户端的噪声系数为$7\,\mathrm{dB}$。(a) 求$1\,\mathrm m$和$100\,\mathrm m$处的自由空间损耗。(b) 在室内，$d_0 = 1\,\mathrm m$以外取$n = 3$，求$50\,\mathrm m$处的接收功率和SNR。(c) 留出$8\,\mathrm{dB}$的阴影余量，如果64-QAM及其编码需要约$25\,\mathrm{dB}$的SNR、16-QAM需要约$18\,\mathrm{dB}$，能维持哪种调制？
::: solution
(a) $\lambda = c/f = 0.125\,\mathrm m$。$1\,\mathrm m$处：$20\log_{10}(4\pi/0.125) = 40.1\,\mathrm{dB}$；$100\,\mathrm m$处：$40.1 + 40 = 80.1\,\mathrm{dB}$。

(b) $L(50) = 40.1 + 30\log_{10}50 = 40.1 + 51.0 = 91.0\,\mathrm{dB}$，所以$P_R = 20 + 2 + 2 - 91.0 = -67.0\,\mathrm{dBm}$。噪声功率为$-174 + 10\log_{10}(2\times10^7) + 7 = -174 + 73.0 + 7 = -94.0\,\mathrm{dBm}$。SNR为$27.0\,\mathrm{dB}$。

(c) 留出$8\,\mathrm{dB}$的阴影余量后，规划SNR为$19\,\mathrm{dB}$：足够16-QAM，不够64-QAM。实际中速率逐包适应实际SNR，所以位置好的客户端用上64-QAM，墙后的客户端则回退。
:::
:::

## 多径衰落 {#sec-multipath}

无线电信号沿许多路径到达接收机——直射的、被建筑物反射的、被树叶和车辆散射的——各有不同的时延$\tau_i$和幅度$a_i$。对于发送的复包络$\tilde x(t)$，接收包络为

$$
\tilde y(t) = \sum_ia_i\,e^{-j2\pi f_c\tau_i}\,\tilde x(t - \tau_i) .
$$ {#eq-multipath}

每条路径贡献一个相位$2\pi f_c\tau_i$，其长度每变化一个波长（$2.4\,\mathrm{GHz}$时为$12.5\,\mathrm{cm}$），该相位就变化$2\pi$。因此微小的移动就会使各相位完全改变，各路径时而相长、时而相消地叠加：接收幅度发生**衰落**。两个时间尺度和两个频率尺度刻画了这一结果。

::: definition 时延扩展与相干带宽 {#def-coherence-bandwidth}
**均方根时延扩展**$\sigma_\tau$是以路径功率加权的路径时延的标准差。**相干带宽**$B_c$是信道频率响应保持强相关的频率间隔；常用的估计（对应相关系数$0.5$）为

$$
B_c \approx \frac{1}{5\sigma_\tau} .
$$ {#eq-coherence-bw}

带宽$B \ll B_c$的信号经历**平坦衰落**（其所有频率一起衰落，没有码间干扰）；$B \gtrsim B_c$的信号经历**频率选择性衰落**（不同频率衰落不同，等价于时域中的码间干扰）。
:::

::: definition 多普勒扩展与相干时间 {#def-coherence-time}
以速度$v$运动的接收机看到每条路径的频率至多偏移**最大多普勒频率**$f_D = v/\lambda$。信道近似保持不变的**相干时间**$T_c$的量级为$1/f_D$；对于运动接收机周围路径均匀散射的经典模型（克拉克模型），相关系数在

$$
T_c \approx \frac{0.423}{f_D}
$$ {#eq-coherence-time}

处降到$0.5$。远短于$T_c$的符号经历**慢衰落**（在符号内恒定）；否则衰落是**快**的。
:::

::: widget plot
f: 10*log10(1 + a^2 + 2*a*cos(2*pi*x*t))
x: 0, 20
y: -30, 8
sliders: a=0.8:0:1:0.01; t=1:0.1:5:0.05
labels: \lvert H(f)\rvert^2\ \mathrm{[dB]}
caption: 两径信道在$20\,\mathrm{MHz}$频带上的频率响应：幅度为$1$的直射路径加上相对幅度为$a$、时延为$t$微秒的回波（频率以相对频带边缘的兆赫计）。响应每隔$1/t$兆赫有一个凹口，所以相干带宽的量级为$1/t$。加长时延：凹口变得密集，$20\,\mathrm{MHz}$的信号遭受频率选择性衰落。把$a$增大到接近$1$：凹口无限加深；$a = 1$时响应为$2\cos(\pi ft)$，恰好为零。位于凹口中的窄带信号会完全丢失，无论其功率多大。
:::

::: example 蜂窝信道的衰落参数 {#ex-coherence}
一个工作在$2\,\mathrm{GHz}$的LTE终端在均方根时延扩展为$1\,\mathrm{\mu s}$的城市宏小区中以$120\,\mathrm{km/h}$行驶。(a) 求$f_D$和$T_c$。(b) 求$B_c$。(c) LTE使用子载波为$15\,\mathrm{kHz}$、符号长约$71\,\mathrm{\mu s}$（含循环前缀）的OFDM，信道为$20\,\mathrm{MHz}$。对一个子载波符号和整个信道所经历的衰落分类。
::: solution
(a) $\lambda = 0.15\,\mathrm m$，$v = 33.3\,\mathrm{m/s}$，所以$f_D = v/\lambda = 222\,\mathrm{Hz}$，$T_c \approx 0.423/222 = 1.9\,\mathrm{ms}$。

(b) $B_c \approx 1/(5 \times 1\,\mathrm{\mu s}) = 200\,\mathrm{kHz}$。

(c) $15\,\mathrm{kHz}$的子载波远窄于$200\,\mathrm{kHz}$，所以每个子载波经历平坦衰落；$71\,\mathrm{\mu s}$的符号远短于$1.9\,\mathrm{ms}$，所以衰落是慢的。整个$20\,\mathrm{MHz}$信道跨越约$100$个相干带宽：具有严重的频率选择性。单载波$20\,\mathrm{MHz}$信号需要跨越许多符号的均衡器；我们将看到，OFDM避免了这一点。信道必须大约每毫秒重新估计一次，这就是LTE在时间和频率上散布参考符号的原因。
:::
:::

### 瑞利衰落及其代价

当存在许多强度相当的路径且没有占主导的路径时，接收复包络增益$h = \sum_ia_ie^{-j\theta_i}$是许多具有随机相位的独立项之和。由中心极限定理，它是零均值复高斯变量，其幅度$\lvert h\rvert$服从**瑞利**分布，与[[communication-systems/noise-in-analog-systems]]中窄带噪声的包络完全一样。（有强直射路径时幅度则服从**莱斯**分布。）于是瞬时SNR $\gamma = \lvert h\rvert^2E_b/N_0$服从均值为$\bar\gamma$的指数分布：

$$
f(\gamma) = \frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}, \qquad \gamma \ge 0 .
$$ {#eq-exponential}

深衰落并不罕见：$\gamma$比均值低$10\,\mathrm{dB}$以上的概率为$1 - e^{-0.1} = 9.5\,\%$，低$20\,\mathrm{dB}$以上的概率为$1\,\%$。

::: theorem 瑞利衰落中的BPSK {#thm-rayleigh-ber}
对于在缓变平坦瑞利信道上、接收机完全知道信道的相干BPSK，平均SNR为$\bar\gamma = \E[\lvert h\rvert^2]E_b/N_0$时的平均误比特概率为

$$
\bar P_b = \int_0^\infty Q\big(\sqrt{2\gamma}\big)\frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}\,\dd\gamma = \frac12\Big(1 - \sqrt{\frac{\bar\gamma}{1 + \bar\gamma}}\Big) \approx \frac{1}{4\bar\gamma}\quad(\bar\gamma \gg 1) .
$$ {#eq-rayleigh-ber}
:::

::: proof
取$u = Q(\sqrt{2\gamma})$和$\dd v = \frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}\dd\gamma$、$v = -e^{-\gamma/\bar\gamma}$作分部积分。由于$\frac{\dd}{\dd\gamma}Q(\sqrt{2\gamma}) = -\frac{1}{\sqrt{2\pi}}e^{-\gamma}\cdot\frac{1}{\sqrt{2\gamma}}$，

$$
\bar P_b = \Big[-Q(\sqrt{2\gamma})e^{-\gamma/\bar\gamma}\Big]_0^\infty - \int_0^\infty\frac{e^{-\gamma}}{2\sqrt{\pi\gamma}}e^{-\gamma/\bar\gamma}\,\dd\gamma = \frac12 - \frac{1}{2\sqrt\pi}\int_0^\infty\gamma^{-1/2}e^{-\gamma(1 + 1/\bar\gamma)}\,\dd\gamma .
$$

最后一个积分为$\Gamma(\tfrac12)(1 + 1/\bar\gamma)^{-1/2} = \sqrt\pi\sqrt{\bar\gamma/(1 + \bar\gamma)}$，由此得到封闭形式。对大的$\bar\gamma$，$\sqrt{\bar\gamma/(1 + \bar\gamma)} = (1 + 1/\bar\gamma)^{-1/2} \approx 1 - \frac{1}{2\bar\gamma}$，所以$\bar P_b \approx \frac{1}{4\bar\gamma}$。
:::

这个结果令人清醒。在AWGN中BPSK在$9.6\,\mathrm{dB}$时达到$10^{-5}$；在瑞利衰落中它需要$44\,\mathrm{dB}$，超过两千倍的功率。误码率只按$1/\bar\gamma$下降——功率增加十倍只换来差错减少十倍——因为平均值由深衰落主导，而在深衰落期间，无论平均SNR多大，链路都会中断。增加功率是错误的补救办法。正确的办法是避免依赖任何单一的衰落信道。

## 分集 {#sec-diversity}

**分集**在若干独立衰落的信道上发送或接收同一信息：间隔半个波长或更远的天线（**空间分集**），间隔大于$B_c$的载波（**频率分集**），或间隔大于$T_c$、与编码和交织相结合的时隙（**时间分集**）。**所有**支路同时衰落的概率远小于任何一个支路衰落的概率。

::: theorem 最大比合并 {#thm-mrc}
设一个符号$x$在$L$个支路上被接收为$r_\ell = h_\ell x + n_\ell$，各噪声独立且方差相等。使输出SNR最大的线性组合$y = \sum_\ell w_\ell^*r_\ell$采用$w_\ell = h_\ell$（**最大比合并**，MRC），其SNR为各支路SNR之和：

$$
\gamma_{\mathrm{MRC}} = \sum_{\ell=1}^{L}\gamma_\ell .
$$ {#eq-mrc}

对于在$L$个平均SNR均为$\bar\gamma$的独立瑞利支路上的BPSK，平均误比特概率为

$$
\bar P_b = \Big(\frac{1 - \mu}{2}\Big)^L\sum_{k=0}^{L-1}\binom{L - 1 + k}{k}\Big(\frac{1 + \mu}{2}\Big)^k \approx \binom{2L - 1}{L}\Big(\frac{1}{4\bar\gamma}\Big)^L, \qquad \mu = \sqrt{\frac{\bar\gamma}{1 + \bar\gamma}} .
$$ {#eq-mrc-ber}
:::

::: proof
合并器输出为$y = \big(\sum_\ell w_\ell^*h_\ell\big)x + \sum_\ell w_\ell^*n_\ell$。记$E_s = \E\lvert x\rvert^2$，每个支路的噪声方差为$N_0$，则SNR为

$$
\gamma = \frac{E_s\big\lvert\sum_\ell w_\ell^*h_\ell\big\rvert^2}{N_0\sum_\ell\lvert w_\ell\rvert^2} \le \frac{E_s\sum_\ell\lvert w_\ell\rvert^2\sum_\ell\lvert h_\ell\rvert^2}{N_0\sum_\ell\lvert w_\ell\rvert^2} = \sum_\ell\frac{E_s\lvert h_\ell\rvert^2}{N_0} = \sum_\ell\gamma_\ell ,
$$

这由柯西–施瓦茨不等式得到，当$w_\ell \propto h_\ell$时等号成立。$L$个均值为$\bar\gamma$的独立指数变量之和服从伽马分布（自由度为$2L$的卡方分布）；像[[#thm-rayleigh-ber]]中那样反复分部积分，对它取$Q(\sqrt{2\gamma})$的平均，即得封闭形式，其完整推导见普罗基斯与萨利希或戈德史密斯的著作（见参考文献）。其高SNR形式由$(1 - \mu)/2 \approx 1/(4\bar\gamma)$、$(1 + \mu)/2 \approx 1$以及$\sum_{k=0}^{L-1}\binom{L - 1 + k}{k} = \binom{2L - 1}{L}$得出。
:::

指数$L$就是**分集阶数**：在双对数坐标图上，误码曲线的斜率为$-L$而不是$-1$。每个支路也加上了它的平均SNR（**阵列增益**为$L$），但关键在于斜率的改变。

::: widget plot
f: log10(0.5*(1 - erf(sqrt(10^(x/10))))); log10(((1 - sqrt(10^(x/10)/(1 + 10^(x/10))))/2)^L*sum(binom(L - 1 + k, k)*((1 + sqrt(10^(x/10)/(1 + 10^(x/10))))/2)^k, k, 0, L - 1))
x: 0, 40
y: -6, 0
sliders: L=1:1:4:1
labels: \text{AWGN}; \text{瑞利, } L \text{ 支路 (MRC)}
caption: BPSK的误比特概率（$\log_{10}P_b$）随以分贝计的每支路平均SNR $\bar\gamma$的变化：无衰落时（蓝色），以及采用$L$支路最大比合并的瑞利衰落中（橙色）。$L = 1$时衰落曲线是一条直线，每$10\,\mathrm{dB}$下降一个数量级；$10^{-3}$需要$24\,\mathrm{dB}$，而无衰落时只需$6.8\,\mathrm{dB}$。逐步增大$L$：斜率变为每$10\,\mathrm{dB}$下降$L$个数量级，$L = 4$时达到$10^{-3}$的要求降到每支路约$4\,\mathrm{dB}$。治疗衰落的良方是分集，而不是功率。
:::

::: example 分集能节省多少？ {#ex-diversity}
瑞利衰落中的一条BPSK链路必须达到平均$P_b = 10^{-3}$。分别求无分集、两支路MRC和四支路MRC时所需的每支路平均SNR，并与AWGN比较。忽略分集的设计者必须留出多大的衰落余量？
::: solution
AWGN：$\gamma = 6.8\,\mathrm{dB}$时$Q(\sqrt{2\gamma}) = 10^{-3}$。

$L = 1$：$\frac12(1 - \mu) = 10^{-3}$给出$\mu = 0.998$，$\bar\gamma = \mu^2/(1 - \mu^2) = 249$，即$24.0\,\mathrm{dB}$（近似式$1/(4\bar\gamma)$给出$250$）。

$L = 2$：数值求解[[#eq-mrc-ber]]得每支路$\bar\gamma = 11.1\,\mathrm{dB}$；近似式$3/(16\bar\gamma^2) = 10^{-3}$给出$\bar\gamma = 13.7$，即$11.4\,\mathrm{dB}$。

$L = 4$：每支路$\bar\gamma = 4.0\,\mathrm{dB}$（四个支路合计$10.0\,\mathrm{dB}$）。

没有分集时，链路需要比AWGN多$24.0 - 6.8 = 17.2\,\mathrm{dB}$的衰落余量。第二副接收天线把它降到$4.3\,\mathrm{dB}$——节省$13\,\mathrm{dB}$，即发射功率的二十倍，代价只是一副天线和一条接收链路。在$10^{-5}$处节省更大：无分集时为$44.0\,\mathrm{dB}$，两支路时为$21.3\,\mathrm{dB}$。
:::
:::

::: application 发射分集与MIMO
手机上安放天线的空间很小，所以基站从发射端提供分集。西亚瓦什·阿拉穆蒂（Siavash Alamouti）1998年的空时分组码在两个符号周期内从两副天线发送两个符号（先$x_1, x_2$，再$-x_2^*, x_1^*$），使单天线接收机用简单的线性处理就获得完整的二阶分集。当**两端**都有多副天线时，信道变成一个矩阵，杰拉德·福斯基尼（Gerard Foschini，1996）与埃姆雷·泰拉塔尔（Emre Telatar）证明其容量与两端天线数中较小者成正比地增长：**多输入多输出**（MIMO）系统在同一频段中发送多个独立的数据流。Wi-Fi和LTE使用多达4或8个流；5G基站使用64个或更多单元的阵列，向各个用户形成波束。
:::

::: quiz
一台接收机的两副天线安装得非常靠近，而信道的散射又很少，以至于它们经历**完全相同**的衰落（完全相关）。与单天线相比，最大比合并能达到什么效果？
- [ ] 分集阶数$2$和$3\,\mathrm{dB}$阵列增益
- [x] $3\,\mathrm{dB}$阵列增益，但分集阶数为$1$
- [ ] 分集阶数$2$，但没有阵列增益
- [ ] 毫无效果
::: solution
$h_1 = h_2 = h$时合并后的SNR为$2\gamma$：信号相干叠加，而独立的噪声按功率叠加，增益为$3\,\mathrm{dB}$。但两个支路一起衰落，所以误码曲线仍按$1/\bar\gamma$下降：分集阶数为$1$。天线之间必须相距足够远（在丰富散射环境中约半个波长或更远，在基站处要远得多），它们的衰落才近似独立。
:::
:::

## OFDM {#sec-ofdm}

在时延扩展为微秒量级的信道中，$20\,\mathrm{MHz}$的单载波信号会遭受跨越几十个符号的码间干扰。**正交频分复用**（OFDM）把频带分成$N$个窄**子载波**，每个子载波携带一个低速的QAM符号流，从而避免了这一点。每个子载波都窄于$B_c$，所以经历平坦衰落：一个复增益，用一次乘法即可校正。

::: definition OFDM符号 {#def-ofdm}
有用持续时间为$T$的**OFDM符号**在间隔为$\Delta f = 1/T$的子载波上携带$N$个复数据符号$X_0, \dots, X_{N-1}$：

$$
\tilde x(t) = \sum_{k=0}^{N-1}X_k\,e^{j2\pi k\Delta f\,t}, \qquad 0 \le t < T .
$$ {#eq-ofdm}

在$t = nT/N$处采样，得$x[n] = \sum_kX_ke^{j2\pi kn/N}$，即数据的逆DFT的$N$倍。因此发送机计算$N$点逆FFT；接收机用FFT恢复符号。发送之前，把最后$N_{cp}$个样本复制到数据块前面，作为**循环前缀**。
:::

各子载波在频率上相互重叠（每个都有$\sin(\pi fT)/(\pi fT)$形状的频谱），但它们并不相互干扰：在一个长度为$T$的区间上，当$\Delta f = 1/T$时$\int_0^Te^{j2\pi k\Delta ft}e^{-j2\pi l\Delta ft}\,\dd t = T\delta_{kl}$，这就是[[communication-systems/digital-modulation#thm-fsk-orthogonal]]中的非相干正交条件。对相位任意的正交单音而言，这一间隔是可能的最小间隔，所以OFDM的频谱几乎是矩形的，其效率接近$\log_2M$ bit/s/Hz。

::: theorem 循环前缀使信道对角化 {#thm-cyclic-prefix}
设离散时间信道的冲激响应为$h[0], \dots, h[L_h - 1]$，循环前缀长度满足$N_{cp} \ge L_h - 1$。接收机丢弃前缀并对其余样本取$N$点DFT之后，子载波$k$上的输出为

$$
Y_k = H_k\,X_k + W_k, \qquad H_k = \sum_{n=0}^{L_h-1}h[n]e^{-j2\pi kn/N} ,
$$ {#eq-ofdm-diag}

其中$W_k$是噪声的DFT。子载波之间互不干扰，相继的OFDM符号之间也互不干扰。
:::

::: proof
信道输出是发送块$s$（前缀后接$x[0], \dots, x[N-1]$）的线性卷积$y[n] = \sum_mh[m]\,s[n - m]$。对$n = 0, \dots, N - 1$（从前缀末尾开始编号），$m \le L_h - 1 \le N_{cp}$的样本$s[n - m]$至多向前延伸到前缀中，而按构造，那里$s[n - m] = x[(n - m) \bmod N]$。因此在保留的样本上

$$
y[n] = \sum_mh[m]\,x[(n - m) \bmod N] ,
$$

这是一个**循环**卷积，而且它们不受前一个OFDM符号的影响，后者的回波在前缀之内就已消失。由DFT的循环卷积性质（[[dsp/discrete-fourier-transform]]），循环卷积的DFT等于各DFT之积：$Y_k = H_kX_k$。加上噪声并利用线性即得[[#eq-ofdm-diag]]。
:::

接收机由已知的**导频**符号估计每个$H_k$，然后相除（每个子载波一个单抽头均衡器）。前缀占用$N_{cp}/(N + N_{cp})$的时间和能量，所以其长度选得刚好长于信道的最大附加时延。落入深衰落的子载波会丢失数据，由分布在整个频带上的纠错编码加以恢复：OFDM把频率选择性变成了频率分集。

::: example Wi-Fi的OFDM参数 {#ex-wifi-ofdm}
IEEE 802.11a/g采用$20\,\mathrm{MHz}$采样率、64点FFT、$0.8\,\mathrm{\mu s}$的循环前缀，以及$48$个数据子载波加$4$个导频。(a) 求子载波间隔、有用符号持续时间、总符号持续时间和前缀开销。(b) 求采用64-QAM和码率$3/4$的编码时的比特率。(c) 前缀能吸收多大的时延扩展？与室内环境（$\sigma_\tau \approx 50\,\mathrm{ns}$，最大附加时延为几百纳秒）相比如何？
::: solution
(a) $\Delta f = 20\,\mathrm{MHz}/64 = 312.5\,\mathrm{kHz}$；$T = 1/\Delta f = 3.2\,\mathrm{\mu s}$；加上前缀后符号持续$4.0\,\mathrm{\mu s}$，开销为$0.8/4.0 = 20\,\%$。

(b) 每个符号每$4\,\mathrm{\mu s}$携带$48 \times 6 \times \frac34 = 216$个信息比特：$54\,\mathrm{Mbit/s}$，即802.11a/g的最高速率。

(c) 前缀能吸收长达$0.8\,\mathrm{\mu s}$（$16$个样本）的回波，是典型室内信道附加时延的几倍，还能为室外短距离链路留出余地。室内的相干带宽$1/(5 \times 50\,\mathrm{ns}) = 4\,\mathrm{MHz}$，宽于十个子载波，所以每个子载波都以非常好的近似是平坦的。
:::
:::

::: quiz
一个OFDM系统保持带宽和循环前缀持续时间不变，但把子载波数加倍。哪种说法正确？
- [ ] 前缀开销加倍，系统对多普勒更稳健
- [x] 前缀开销大约减半，但系统对多普勒更敏感
- [ ] 什么都不变，因为带宽相同
- [ ] 子载波间隔加倍
::: solution
在相同带宽下把$N$加倍，间隔$\Delta f$减半，有用持续时间$T = 1/\Delta f$加倍，所以固定的前缀在符号中所占比例变小。但现在信道必须在更长的符号内保持恒定，而给定的多普勒频移在更窄的间隔中所占比例更大，所以子载波间干扰增大。$N$的选择要在两者之间权衡，如下例所示。
:::
:::

::: example 设计OFDM参数 {#ex-ofdm-design}
一个新系统将在最大附加时延为$5\,\mathrm{\mu s}$、最大多普勒频率为$200\,\mathrm{Hz}$的室外环境中使用$20\,\mathrm{MHz}$信道。循环前缀开销不得超过$10\,\%$，为使多普勒引起的子载波间干扰可以忽略，子载波间隔应至少为$100f_D$。选择前缀长度、子载波间隔和FFT点数。
::: solution
前缀必须覆盖附加时延：$T_{cp} = 5\,\mathrm{\mu s}$。开销$T_{cp}/(T + T_{cp}) \le 0.1$要求$T \ge 9T_{cp} = 45\,\mathrm{\mu s}$，即$\Delta f = 1/T \le 22.2\,\mathrm{kHz}$。多普勒条件要求$\Delta f \ge 100 \times 200 = 20\,\mathrm{kHz}$。选择$\Delta f = 20\,\mathrm{kHz}$：$T = 50\,\mathrm{\mu s}$，开销为$5/55 = 9.1\,\%$。

频带容纳$20\,\mathrm{MHz}/20\,\mathrm{kHz} = 1000$个子载波，所以使用1024点FFT，采样率为$1024 \times 20\,\mathrm{kHz} = 20.48\,\mathrm{MHz}$，边缘留几个空子载波作为保护带。前缀为$5\,\mathrm{\mu s} \times 20.48\,\mathrm{MHz} = 102.4$，向上取整为$103$个样本。两个约束只留下一个狭窄的窗口：为更高速度而设计的LTE选择了$15\,\mathrm{kHz}$和更短的$4.7\,\mathrm{\mu s}$常规前缀。
:::
:::

::: warning OFDM的峰均功率比
OFDM信号是许多独立子载波之和，所以由中心极限定理，其样本近似服从高斯分布，偶尔出现比平均功率高$10$到$12\,\mathrm{dB}$的峰值。功率放大器必须在这些峰值上保持线性，否则会把能量扩散到相邻信道并使星座失真。这迫使它工作在远低于饱和的状态，效率很低——对电池供电的手机来说是一个严重问题。因此LTE在上行链路上使用峰均比更低的预编码变体（单载波FDMA）。
:::

## 多址与蜂窝系统 {#sec-multiple-access}

一个频段必须由许多用户共享。经典的**多址**方法划分信号空间：**FDMA**给每个用户一个频率信道（模拟蜂窝系统AMPS）；**TDMA**给每个用户共享载波中的时隙（GSM：每个$200\,\mathrm{kHz}$载波八个用户）；**CDMA**让所有用户同时在整个频带上发送，各自把数据乘以一个不同的高速扩频码，使与某个码作相关的接收机把其他用户看作被**处理增益**（码片速率与比特率之比：WCDMA中$3.84\,\mathrm{Mchip/s}$对$12.2\,\mathrm{kbit/s}$语音为$315$，即$25\,\mathrm{dB}$）所抑制的噪声；**OFDMA**把成组符号中的成组OFDM子载波分配给不同用户（LTE、5G、Wi-Fi 6），把频分与时分结合起来，并使调度器可以自由地给每个用户分配其当前衰落最轻的子载波。

**蜂窝概念**在相距足够远、干扰可以容忍的小区中复用相同的频率。对于半径为$R$的六边形小区，频率在$N$个小区构成的**区群**中分配，使用相同信道组的小区（同频小区）相距$D = R\sqrt{3N}$。

::: proposition 六边形布局中的同频干扰 {#prop-sir}
对于位于其小区边缘的移动台，路径损耗指数为$n$，且有六个距离约为$D$的同频干扰源，信干比近似为

$$
\frac SI \approx \frac{R^{-n}}{6D^{-n}} = \frac{(D/R)^n}{6} = \frac{(\sqrt{3N})^n}{6} .
$$ {#eq-sir}
:::

::: proof
来自距离为$R$的服务基站的接收信号功率与$R^{-n}$成正比。六边形布局中第一圈同频小区包含六个小区，其基站与移动台相距约$D$，各贡献与$D^{-n}$成正比的功率；当$n \ge 3$时，更远各圈的贡献要小得多。比值为$(D/R)^n/6$。关系$D/R = \sqrt{3N}$是六边形几何对于允许的区群大小$N = i^2 + ij + j^2$所具有的性质。
:::

::: example 选择区群大小 {#ex-reuse}
一个模拟FM蜂窝系统需要$S/I \ge 18\,\mathrm{dB}$。取$n = 4$，比较$N = 3, 4, 7$和$12$的区群。一个带编码的数字系统工作于$S/I = 9\,\mathrm{dB}$：它能使用多大的区群，其容量相比如何？
::: solution
由[[#eq-sir]]，$n = 4$时$S/I = 9N^2/6 = 1.5N^2$：$N = 3$给出$13.5$（$11.3\,\mathrm{dB}$），$N = 4$给出$24$（$13.8\,\mathrm{dB}$），$N = 7$给出$73.5$（$18.7\,\mathrm{dB}$），$N = 12$给出$216$（$23.3\,\mathrm{dB}$）。模拟系统需要$N = 7$，这正是AMPS所用的区群。数字系统可以用$N = 3$（采用干扰平均技术时甚至可以用$N = 1$），所以每个小区从同样的频谱中得到$7/3 = 2.3$倍的信道，这还没有算上更高效的调制带来的任何增益。这是业界转向数字的重要原因之一。
:::
:::

## 后续内容

本课结束了这门课程，也开启了其他几门课程。在这里作为增益和噪声系数出现的天线和射频硬件，在[[rf-microwave]]中设计，其中的[[rf-microwave/wireless-links-radar]]一章更详细地讨论链路预算和雷达。把频率分集和时间分集转化为可靠性的编码，以及衰落信道和MIMO信道的容量，属于[[information-theory]]。OFDM核心中的FFT见[[dsp/fast-fourier-transform]]，而每台接收机中的信道估计与跟踪使用[[random-signals/estimation-kalman]]中的估计方法。

::: history
贝尔实验室的哈拉尔德·弗里斯（Harald Friis）于1946年发表了他的传输公式。1947年12月，同在贝尔实验室的道格拉斯·H·林（Douglas H. Ring）在一份内部备忘录中描述了由复用频率的低功率基站构成的蜂窝网络的设想。R·H·克拉克（R. H. Clarke）1968年的移动无线电接收统计理论解释了瑞利衰落和多普勒谱，威廉·C·杰克斯（William C. Jakes）的《微波移动通信》（*Microwave Mobile Communications*，1974）汇集了这一理论及其仿真。美国第一个商用蜂窝系统AMPS（模拟FM，$30\,\mathrm{kHz}$信道，7小区复用）于1983年在芝加哥开通。随后是数字系统：GSM（TDMA，1991年）、由高通公司开发并于1995年首次商用部署的IS-95 CDMA，以及第三代的WCDMA。罗伯特·张（Robert Chang）于1966年描述了OFDM，温斯坦（Weinstein）与埃伯特（Ebert）于1971年提出了DFT实现；它先后进入广播（DAB、DVB-T）、DSL、Wi-Fi（IEEE 802.11a，1999年），最后随着2009年首次商用的LTE进入蜂窝系统。阿拉穆蒂的发射分集码（1998年）和福斯基尼的分层空时结构（1996年）开启了MIMO时代。
:::

::: summary
- 自由空间路径损耗为$20\log_{10}(4\pi d/\lambda)$；地面损耗按$10n\log_{10}d$增长，$n \approx 3$–$4$，另加$4$–$10\,\mathrm{dB}$的对数正态阴影。链路预算以分贝累加增益和损耗，求出$E_b/N_0$和余量。
- 多径使信道随距离变化（相干时间$T_c \approx 0.423/f_D$，$f_D = v/\lambda$），也随频率变化（相干带宽$B_c \approx 1/(5\sigma_\tau)$）。
- 没有主导路径时增益服从瑞利分布，SNR服从指数分布；BPSK的平均误码率变为$\frac12(1 - \sqrt{\bar\gamma/(1 + \bar\gamma)}) \approx 1/(4\bar\gamma)$，达到$10^{-3}$约需$24\,\mathrm{dB}$，而不是$6.8\,\mathrm{dB}$。
- 在$L$个独立支路上采用最大比合并的分集把各支路SNR相加，使$P_b \propto \bar\gamma^{-L}$；两个支路就能节省$10\,\mathrm{dB}$以上。
- OFDM在间隔为$1/T$、由IFFT产生的$N$个正交子载波上发送数据；长于信道记忆长度的循环前缀把信道变为$N$个平坦子信道$Y_k = H_kX_k$。
- FDMA、TDMA、CDMA和OFDMA共享频谱；区群大小为$N$的蜂窝复用给出$S/I \approx (\sqrt{3N})^n/6$，数字系统对干扰的容忍允许更紧密的复用。
:::

## 习题

::: exercise 自由空间损耗 {level=1 check="20*log10(4*pi*1000/(299792458/900e6))"}
求$900\,\mathrm{MHz}$时$1\,\mathrm{km}$距离上的自由空间路径损耗（分贝）。
::: solution
$\lambda = 0.333\,\mathrm m$；$L = 20\log_{10}(4\pi \times 1000/0.333) = 20\log_{10}(37\,730) = 91.5\,\mathrm{dB}$。
:::
:::

::: exercise 多普勒频率 {level=1 check="(100/3.6)/(299792458/900e6)"}
求以$100\,\mathrm{km/h}$行驶、接收$900\,\mathrm{MHz}$信号的汽车的最大多普勒频率（赫兹）。
::: solution
$v = 27.8\,\mathrm{m/s}$，$\lambda = 0.333\,\mathrm m$，所以$f_D = v/\lambda = 83.4\,\mathrm{Hz}$。
:::
:::

::: exercise 深衰落的概率 {level=1 check="1-exp(-0.01)"}
在瑞利衰落中，求瞬时SNR比其均值低$20\,\mathrm{dB}$以上的概率。
::: solution
$\Prob(\gamma < 0.01\bar\gamma) = 1 - e^{-0.01} = 0.00995$，约$1\,\%$。
:::
:::

::: exercise 瑞利误码率 {level=2 check="0.5*(1-sqrt(100/101))"}
求$\bar\gamma = 20\,\mathrm{dB}$时瑞利衰落中BPSK的平均误比特概率，并与相同SNR下的AWGN以及近似式$1/(4\bar\gamma)$比较。
::: solution
$\bar P_b = \frac12(1 - \sqrt{100/101}) = 2.48\times10^{-3}$；近似式给出$2.50\times10^{-3}$。在AWGN中$Q(\sqrt{200}) \approx 10^{-45}$：衰落把一条基本上完美的链路变成了每四百个比特错一个的链路。
:::
:::

::: exercise 蜂窝链路预算 {level=2 check="43+15+0-128-(-174+7+10*log10(5e6))"}
基站以$15\,\mathrm{dBi}$的天线增益发射$43\,\mathrm{dBm}$；手机天线增益为$0\,\mathrm{dBi}$，噪声系数为$7\,\mathrm{dB}$。小区边缘的路径损耗为$128\,\mathrm{dB}$。求$5\,\mathrm{MHz}$信道中的SNR（分贝），以及所需SNR为$-5\,\mathrm{dB}$（一种稳健的编码模式）时的余量。
::: solution
$P_R = 43 + 15 + 0 - 128 = -70\,\mathrm{dBm}$。噪声：$-174 + 7 + 67.0 = -100.0\,\mathrm{dBm}$。$\mathrm{SNR} = 30.0\,\mathrm{dB}$，余量为$35\,\mathrm{dB}$，足以覆盖阴影（$\approx 8\,\mathrm{dB}$）、建筑物穿透（$10$–$20\,\mathrm{dB}$）和人体损耗。
:::
:::

::: exercise 循环前缀长度 {level=2 check="144"}
LTE用2048点FFT以$30.72\,\mathrm{MHz}$对$20\,\mathrm{MHz}$信道采样。其常规循环前缀（在大多数符号上）持续$4.6875\,\mathrm{\mu s}$。求前缀长度（样本数）、子载波间隔和前缀开销。
::: solution
$4.6875\times10^{-6} \times 30.72\times10^6 = 144$个样本。$\Delta f = 30.72\,\mathrm{MHz}/2048 = 15\,\mathrm{kHz}$，所以$T = 66.7\,\mathrm{\mu s}$，开销为$4.7/71.4 = 6.6\,\%$。
:::
:::

::: exercise 复用与干扰 {level=2 check="10*log10(1.5*16)"}
利用[[#eq-sir]]，取$n = 4$，求$N = 4$时的$S/I$（分贝）。若$n = 3$，要达到$18\,\mathrm{dB}$需要多大的区群？
::: solution
$S/I = 1.5 \times 16 = 24$，即$13.8\,\mathrm{dB}$。$n = 3$时：$(\sqrt{3N})^3/6 \ge 63.1$给出$(3N)^{1.5} \ge 378.6$，$3N \ge 52.3$，$N \ge 17.4$；下一个允许的大小是$N = 19$。较低的路径损耗指数使干扰传得更远，所以复用必须更稀疏。
:::
:::

::: exercise 选择分集 {level=3}
选择合并器在$L$个均值为$\bar\gamma$的独立瑞利支路中选出瞬时SNR最大的支路。(a) 证明输出SNR低于门限$\gamma_0$的概率（**中断概率**）为$(1 - e^{-\gamma_0/\bar\gamma})^L$。(b) 对$1\,\%$的中断概率，求$L = 1, 2, 4$时所需的$\bar\gamma/\gamma_0$（分贝）。(c) 为什么选择合并比MRC更易实现？它大约损失多少？
::: hint
只有每个支路都低于$\gamma_0$时，最大值才低于$\gamma_0$。
:::
::: solution
(a) 每个支路有$\Prob(\gamma_\ell < \gamma_0) = 1 - e^{-\gamma_0/\bar\gamma}$；由独立性得乘积。

(b) $1 - e^{-x} = 0.01^{1/L}$，$x = \gamma_0/\bar\gamma$。$L = 1$：$x = -\ln0.99 = 0.01005$，$\bar\gamma/\gamma_0 = 99.5$，即$20.0\,\mathrm{dB}$。$L = 2$：$0.01^{1/2} = 0.1$，$x = 0.1054$，$\bar\gamma/\gamma_0 = 9.49$，即$9.8\,\mathrm{dB}$。$L = 4$：$0.01^{1/4} = 0.316$，$x = 0.380$，$\bar\gamma/\gamma_0 = 2.63$，即$4.2\,\mathrm{dB}$。

(c) 选择合并只需每个支路的SNR测量和一个开关，不需要相干的相位对齐和加权；一条接收链路就能服务所有天线。它达到相同的分集阶数$L$（中断概率按$\bar\gamma^{-L}$下降），但放弃了阵列增益：对于$\bar P_b = 10^{-3}$的BPSK，$L = 2$时它需要每支路$12.6\,\mathrm{dB}$，而MRC为$11.1\,\mathrm{dB}$，损失$1.5\,\mathrm{dB}$；$L = 4$时损失增大到$3.3\,\mathrm{dB}$。
:::
:::

::: exercise 两径信道与OFDM {level=3}
某信道的冲激响应为$h[0] = 1$、$h[3] = 0.9$（其他抽头全为零），与$N = 64$个子载波一起使用。(a) 求$\lvert H_k\rvert$以及最弱子载波的序号。(b) 循环前缀的最小长度是多少个样本？(c) 如果前缀只有$2$个样本，定性地解释会出现什么问题。(d) 为什么一个码字的编码数据应分散到各子载波上，而不是放在相邻的子载波上？
::: solution
(a) $H_k = 1 + 0.9e^{-j2\pi\cdot3k/64}$，所以$\lvert H_k\rvert^2 = 1.81 + 1.8\cos(6\pi k/64)$。最小值$\lvert H_k\rvert = 0.1$（$-20\,\mathrm{dB}$）出现在$\cos(6\pi k/64) = -1$处，即$3k/64 = \tfrac12, \tfrac32, \tfrac52$：$k = 10.67, 32, 53.33$。子载波$32$恰好位于凹口中，$k = 10, 11, 53, 54$也很接近（$\lvert H\rvert \approx 0.2$）。最大值$1.9$位于$k = 0, 21.3, 42.7$。

(b) $N_{cp} \ge L_h - 1 = 3$个样本。

(c) 前缀只有$2$个样本时，延迟$3$个样本的回波会伸入前一个OFDM符号的数据，于是保留的样本不再是循环卷积：每个符号都受到前一个符号的干扰（符号间干扰），子载波也失去正交性（子载波间干扰）。单抽头均衡器不再能精确消除信道的影响，留下一个误码平台。

(d) 凹口有几个子载波宽，相距约$21$个子载波，所以相邻子载波一起衰落。把一个码字的比特分散（交织）到整个频带上，使它们的衰落近似独立，于是译码器看到的是几个它能纠正的删除符号，而不是一个它无法纠正的突发：这就是频率分集。
:::
:::
