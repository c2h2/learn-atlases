一颗位于赤道上空$36\,000\,\mathrm{km}$的地球静止电视卫星，每个频道辐射约$100\,\mathrm W$。当这个信号到达阳台上一副$60\,\mathrm{cm}$的碟形天线时，它已被衰减了$200\,\mathrm{dB}$以上，即$10^{20}$倍，收集到的功率约为一皮瓦。然而图像完美无瑕，因为接收功率仍然远高于碟形天线自身的低噪声下变频器所产生的噪声以及从天空拾取的噪声。气象雷达做的事情还要更难：它的脉冲传到雨滴再返回，探测到的回波按距离的四次方减弱。这样的系统能否工作，由一笔算术——**链路预算**——决定，它把本课程中的一切都汇集在一起：天线增益与口径、传播、匹配与失配损耗、放大器增益与噪声。

本章就来汇总这笔算术。我们从[[rf-microwave/antennas]]中的有效口径出发推导自由空间链路的弗里斯传输方程，计入极化失配和阻抗失配，并简要地看看地面附近会发生什么。然后我们把接收机噪声表示为**噪声温度**，把它与天线从周围环境收集到的噪声合成**系统噪声温度**，并把链路预算写成载波与噪声功率谱密度之比。最后我们推导**雷达方程**，看看为什么雷达作用距离只随发射功率的四次方根增长，并设计一部现代汽车FMCW雷达。无线信道的统计方面——衰落、分集、OFDM——是[[communication-systems/wireless-communication]]的主题，本章从射频方面发展该课程中的弗里斯方程和链路预算定义。

## 自由空间链路 {#sec-friis}

考虑一台向增益为$G_t$的天线输送功率$P_t$的发射机，以及在自由空间中位于其远场、距离为$d$、增益为$G_r$的接收天线。

::: theorem 弗里斯传输方程 {#thm-friis}
输送给匹配接收机的功率为

$$
P_r = P_tG_tG_r\Bigl(\frac{\lambda}{4\pi d}\Bigr)^2 .
$$ {#eq-friis}

用分贝表示，$P_r = P_t + G_t + G_r - L_{\text{fs}}$，其中**自由空间路径损耗**为

$$
L_{\text{fs}} = 20\log_{10}\frac{4\pi d}{\lambda} = 20\log_{10}d_{\mathrm{km}} + 20\log_{10}f_{\mathrm{MHz}} + 32.44\ \mathrm{dB} .
$$ {#eq-fspl}

计入两副天线处的阻抗失配，以及它们的单位极化矢量$\hat{\boldsymbol\rho}_t$与$\hat{\boldsymbol\rho}_r$之间的极化失配，

$$
P_r = P_tG_tG_r\Bigl(\frac{\lambda}{4\pi d}\Bigr)^2\bigl(1 - \abs{\Gamma_t}^2\bigr)\bigl(1 - \abs{\Gamma_r}^2\bigr)\abs{\hat{\boldsymbol\rho}_t\cdot\hat{\boldsymbol\rho}_r^*}^2 .
$$ {#eq-friis-full}
:::

::: proof
辐射$P_t$的各向同性天线在距离$d$处产生的功率密度为$P_t/(4\pi d^2)$；发射天线的增益使它在接收机方向上乘以$G_t$。接收天线以[[rf-microwave/antennas#thm-aperture]]中的$A_e = \lambda^2G_r/(4\pi)$收集$S\,A_e$：

$$
P_r = \frac{P_tG_t}{4\pi d^2}\cdot\frac{\lambda^2G_r}{4\pi} ,
$$

这就是[[#eq-friis]]。对于[[#eq-fspl]]，代入$\lambda = c/f$，$d$以千米计，$f$以兆赫兹计：$20\log_{10}(4\pi\times10^3\times10^6/c) = 32.44$。失配因子是每个端口所接受的入射功率比例（[[rf-microwave/lines-smith-chart#thm-conjugate]]）；极化因子是入射波功率中处于接收天线所响应的极化上的比例，对两个线极化而言是它们夹角余弦的平方。
:::

路径损耗中的$\lambda^2$是**接收天线**的性质，而不是空间的性质：对于固定的增益，频率越高意味着有效口径越小。对于固定的天线**面积**，$G_tG_r\lambda^2\propto A_tA_r/\lambda^2$，接收功率随频率升高，这就是大容量点对点链路和卫星采用高频率加碟形天线的原因。

::: warning 以分贝计的增益和损耗：每一行使用一种约定
链路预算中混合了以dBm或dBW计的功率、以dBi计的增益、以dB计的损耗，以及以dBm/Hz或dBK计的噪声。每一项都应带上单位，损耗应在同一列中写上负号，而dBm与dBW相差$30$。常见的错误是把路径损耗的符号加错，或者对诸如场强这样的电压比使用$10\log_{10}$。
:::

::: example 微波回传链路 {#ex-backhaul}
一条$6\,\mathrm{GHz}$点对点链路跨越$40\,\mathrm{km}$，两端各有一副$38\,\mathrm{dBi}$的碟形天线，发射功率$1\,\mathrm W$，每端波导损耗$2\,\mathrm{dB}$。接收机带宽为$28\,\mathrm{MHz}$，噪声系数为$5\,\mathrm{dB}$。若调制解调器需要$25\,\mathrm{dB}$的信噪比，求接收功率、信噪比和衰落余量。
::: solution
$\lambda = 0.05\,\mathrm m$，$L_{\text{fs}} = 20\log_{10}(4\pi\times4\times10^4/0.05) = 140.0\,\mathrm{dB}$。预算如下：

| 项目 | 数值 |
|---|---|
| 发射功率 | $+30.0\,\mathrm{dBm}$ |
| 发射馈线损耗 | $-2.0\,\mathrm{dB}$ |
| 发射天线增益 | $+38.0\,\mathrm{dBi}$ |
| 自由空间路径损耗 | $-140.0\,\mathrm{dB}$ |
| 接收天线增益 | $+38.0\,\mathrm{dBi}$ |
| 接收馈线损耗 | $-2.0\,\mathrm{dB}$ |
| **接收功率** | $-38.0\,\mathrm{dBm}$ |

折合到接收机输入端的噪声功率为$kT_0BF$，即$-174\,\mathrm{dBm/Hz} + 10\log_{10}(2.8\times10^7) + 5 = -174 + 74.5 + 5 = -94.5\,\mathrm{dBm}$。信噪比为$56.5\,\mathrm{dB}$，衰落余量为$56.5 - 25 = 31.5\,\mathrm{dB}$。这个余量并不奢侈：在$6\,\mathrm{GHz}$、$40\,\mathrm{km}$的距离上，大气分层引起的多径会在一小部分时间内造成深衰落，而链路的设计可用度要达到$99.99\,\%$或更高。
:::
:::

### 地面附近

实际链路并不在自由空间中。若直射路径靠近地面或障碍物，反射波就会与直射波发生干涉。反射波的路径稍长，在掠入射时地面的反射系数接近$-1$（[[electromagnetics/reflection-refraction]]）。对于天线高度$h_t$、$h_r$以及$d\gg h_t, h_r$，路程差为$2h_th_r/d$，**双射线模型**给出

$$
P_r = P_tG_tG_r\Bigl(\frac{\lambda}{4\pi d}\Bigr)^2\cdot4\sin^2\Bigl(\frac{2\pi h_th_r}{\lambda d}\Bigr)\approx P_tG_tG_r\frac{h_t^2h_r^2}{d^4}\quad(d\gg4h_th_r/\lambda) .
$$ {#eq-two-ray}

在近处，接收功率围绕自由空间值在$+6\,\mathrm{dB}$与深零点之间振荡；超过**断点**距离$4h_th_r/\lambda$后，它按$d^{-4}$下降，即每十倍距离下降$40\,\mathrm{dB}$，与频率无关。要使直射路径畅通，必须使障碍物不进入第一**菲涅耳区**，即路程差小于$\lambda/2$的椭球；在距一端$d_1$、距另一端$d_2$的点上，其半径为$r_1 = \sqrt{\lambda d_1d_2/(d_1 + d_2)}$。

::: widget plot
f: -20*log10(4*pi*10^x*f/0.3); -20*log10(4*pi*10^x*f/0.3) + 10*log10(4*sin(2*pi*h*g*f/(0.3*10^x))^2)
x: 1, 5
y: -170, -30
sliders: f=0.9:0.1:6:0.1; h=30:2:100:1; g=1.5:1:10:0.1
labels: \text{自由空间}; \text{双射线（地面反射）}
caption: 路径增益$P_r/(P_tG_tG_r)$（分贝）随以米计的距离的$\log_{10}$的变化（所以$x = 3$为$1\,\mathrm{km}$），频率$f$以吉赫兹计，天线高度$h$和$g$以米计。自由空间直线每十倍距离下降$20\,\mathrm{dB}$。双射线曲线在近距离围绕它振荡，超过断点$4hg/\lambda$（初始值下约为$540\,\mathrm m$）后每十倍距离下降$40\,\mathrm{dB}$。升高天线，断点就向外移：高度是延伸地面链路最便宜的办法。
:::

其他效应会增加损耗：氧气（在$60\,\mathrm{GHz}$附近有峰值）和水汽（$22$和$183\,\mathrm{GHz}$）引起的大气吸收，约$10\,\mathrm{GHz}$以上的雨衰（在$30\,\mathrm{GHz}$大雨中每千米几分贝），以及城市中的绕射和散射，后者用[[communication-systems/wireless-communication]]中的对数距离模型和阴影模型经验地建模。

## 噪声温度 {#sec-noise-temp}

在微波频率下，所涉及的噪声功率非常小，噪声源又多种多样（接收机、电缆、地面、天空），所以用一个等效温度来描述每个噪声源很方便。温度为$T$的电阻向匹配负载输送的资用噪声功率为$kTB$（[[electronics-2/electronic-noise]]），其中$k = 1.381\times10^{-23}\,\mathrm{J/K}$；在$T_0 = 290\,\mathrm K$时$kT_0$为$-174\,\mathrm{dBm/Hz}$。

::: definition 等效噪声温度 {#def-noise-temperature}
二端口网络的**等效噪声温度**$T_e$是这样一个匹配源电阻的温度：把它接到该二端口网络的无噪声副本上，产生的输出噪声与真实二端口网络接无噪声源时相同。它与噪声系数的关系为

$$
T_e = (F - 1)T_0, \qquad F = 1 + \frac{T_e}{T_0} .
$$ {#eq-te}

**天线噪声温度**$T_A$是输送与天线相同噪声功率的匹配电阻的温度；它是天线周围环境的亮度温度按其方向图加权的平均值。
:::

$3\,\mathrm{dB}$的噪声系数对应$T_e = 289\,\mathrm K$；$F = 0.5\,\mathrm{dB}$的优良低噪声放大器有$T_e = 35\,\mathrm K$，温度标度区分这类低噪声器件的能力远胜于以分贝计的噪声系数。在几吉赫兹下指向晴空的天线看到的$T_A$为$10$–$50\,\mathrm K$（宇宙背景、大气，以及旁瓣中的地面）；指向地面或太阳的天线看到的则是几百或几千开尔文。

::: theorem 级联与有损耗元件 {#thm-cascade-t}
增益为$G_1, G_2, \dots$、噪声温度为$T_1, T_2, \dots$的二端口网络级联有

$$
T_e = T_1 + \frac{T_2}{G_1} + \frac{T_3}{G_1G_2} + \cdots .
$$ {#eq-cascade-t}

处于物理温度$T_p$、损耗为$L$（$G = 1/L$）的匹配无源元件有$T_e = (L - 1)T_p$。折合到天线端子的**系统噪声温度**为$T_{\text{sys}} = T_A + T_e$，带宽$B$内的噪声功率为$kT_{\text{sys}}B$。
:::

::: proof
把每个噪声源都折合到输入端。第一级在其自身输入端贡献$kT_1B$。第二级的噪声折合到其输入端为$kT_2B$，在第一级输入端表现为除以$G_1$；依此类推。求和即得[[#eq-cascade-t]]，这就是取$F_n = 1 + T_n/T_0$的弗里斯噪声公式。对于有损耗元件，把它放在温度为$T_p$的匹配信号源与匹配负载之间，并处于热平衡：由于一切都处于同一温度，输出噪声必须是$kT_pB$。信号源的噪声贡献$kT_pB/L$，所以元件本身必须在其输出端贡献$kT_pB(1 - 1/L)$，折合到其输入端为$kT_pB(L - 1)$：$T_e = (L - 1)T_p$。
:::

第二个结果解释了为什么低噪声放大器前面每一分贝的损耗都代价高昂：它增加$(L - 1)T_p$的噪声，**并且**把其后所有部件的噪声乘以$L$。

::: example 卫星地面终端的系统噪声温度 {#ex-tsys}
一副接收碟形天线有$T_A = 30\,\mathrm K$。一段在$290\,\mathrm K$下损耗为$0.3\,\mathrm{dB}$的波导馈线把它连接到$T_e = 40\,\mathrm K$、增益$50\,\mathrm{dB}$的低噪声放大器，其后是噪声系数为$8\,\mathrm{dB}$的接收机。求天线端子处的$T_{\text{sys}}$，以及[[rf-microwave/antennas#ex-dish]]中$41.4\,\mathrm{dBi}$碟形天线的品质因数$G/T$。
::: solution
馈线：$L = 10^{0.03} = 1.0715$，$T_{\text{feed}} = 0.0715\times290 = 20.7\,\mathrm K$。接收机：$T_{\text{rx}} = (10^{0.8} - 1)\times290 = 1540\,\mathrm K$。由[[#eq-cascade-t]]，以馈线为第一级（$G_1 = 1/L$），

$$
T_e = 20.7 + 1.0715\times40 + \frac{1.0715\times1540}{10^5} = 20.7 + 42.9 + 0.02 = 63.6\,\mathrm K, \qquad T_{\text{sys}} = 30 + 63.6 = 93.6\,\mathrm K .
$$

低噪声放大器的高增益使噪声大的接收机变得无关紧要，但馈线损耗使低噪声放大器之前贡献的噪声几乎加倍。于是

$$
\frac GT = 41.4 - 10\log_{10}93.6 = 41.4 - 19.7 = 21.7\,\mathrm{dB/K} .
$$

把低噪声放大器直接安装在馈源喇叭上（每副卫星碟形天线的“低噪声下变频器”都是这样做的）就能消除馈线损耗：$T_{\text{sys}}\approx30 + 40 = 70\,\mathrm K$，$G/T = 23.0\,\mathrm{dB/K}$，移动一个部件就改善了$1.3\,\mathrm{dB}$。
:::
:::

::: quiz
一台接收机在天线与$T_e = 50\,\mathrm K$的低噪声放大器之间有一根$2\,\mathrm{dB}$的电缆。在$290\,\mathrm K$环境温度下，电缆与低噪声放大器组合的噪声温度大约是多少？
- [ ] $52\,\mathrm K$
- [ ] $130\,\mathrm K$
- [x] $250\,\mathrm K$
- [ ] $580\,\mathrm K$
::: solution
$L = 10^{0.2} = 1.585$，所以电缆贡献$(0.585)(290) = 170\,\mathrm K$，而低噪声放大器的$50\,\mathrm K$被乘以$L$变为$79\,\mathrm K$：$T_e = 249\,\mathrm K$，是低噪声放大器单独时的五倍。等价地，噪声系数从$0.7\,\mathrm{dB}$升到了$2.7\,\mathrm{dB}$——电缆的损耗直接加上，再多一点。
:::
:::

## 链路预算 {#sec-budget}

把弗里斯方程与系统噪声温度结合起来，就得到决定任何数字链路性能的量：接收载波功率与噪声功率谱密度之比。

::: theorem 载噪比密度 {#thm-cn0}
对于发射机EIRP $= P_tG_t$、路径损耗为$L_p$（自由空间损耗加上任何额外损耗）、接收品质因数为$G_r/T_{\text{sys}}$的链路，

$$
\frac{C}{N_0} = \frac{\mathrm{EIRP}\cdot(G_r/T_{\text{sys}})}{L_p\,k}, \qquad \Bigl(\frac{C}{N_0}\Bigr)_{\mathrm{dB\text{-}Hz}} = \mathrm{EIRP}_{\mathrm{dBW}} - L_p + \Bigl(\frac GT\Bigr)_{\mathrm{dB/K}} + 228.6 .
$$ {#eq-cn0}

带宽$B$内的载噪比为$C/N = (C/N_0)/B$，对比特率$R_b$，每比特能量与噪声密度之比为$E_b/N_0 = (C/N_0)/R_b$。
:::

::: proof
由[[#eq-friis]]，$C = \mathrm{EIRP}\cdot G_r/L_p$，其中$L_p = (4\pi d/\lambda)^2$乘以其他损耗；由[[#thm-cascade-t]]，$N_0 = kT_{\text{sys}}$。两者相除，并利用$10\log_{10}k = -228.6\,\mathrm{dBW/(K\,Hz)}$，即得[[#eq-cn0]]。$E_b/N_0 = CT_b/N_0$，其中$T_b = 1/R_b$。
:::

接收站只通过$G/T$进入公式，这就是卫星地球站用这一个数来规定的原因；而$E_b/N_0$是链路对[[communication-systems/digital-modulation]]中误码率曲线的输入。

::: example 直播卫星下行链路 {#ex-dbs}
一颗地球静止卫星在$12\,\mathrm{GHz}$时每个转发器的EIRP为$52\,\mathrm{dBW}$。到接收机的斜距为$38\,000\,\mathrm{km}$，大气损耗和指向损耗合计$1\,\mathrm{dB}$，接收终端即[[#ex-tsys]]中的终端（$G/T = 21.7\,\mathrm{dB/K}$）。求$C/N_0$以及$27\,\mathrm{MHz}$转发器带宽内的$C/N$。
::: solution
$L_{\text{fs}} = 20\log_{10}(4\pi\times3.8\times10^7/0.025) = 205.6\,\mathrm{dB}$。由[[#eq-cn0]]，

$$
\frac{C}{N_0} = 52 - 205.6 - 1 + 21.7 + 228.6 = 95.7\,\mathrm{dB\text{-}Hz}, \qquad \frac CN = 95.7 - 10\log_{10}(2.7\times10^7) = 95.7 - 74.3 = 21.4\,\mathrm{dB} .
$$

采用8PSK和码率$3/4$编码的DVB-S2信号约需$8\,\mathrm{dB}$，为雨衰留下了$13\,\mathrm{dB}$以上的余量。在$12\,\mathrm{GHz}$的大雨中，路径损耗可能增加$5$–$10\,\mathrm{dB}$，**并且**天空噪声温度向$290\,\mathrm K$升高（由[[#thm-cascade-t]]，有损耗的大气会辐射），所以余量从两方面缩小；在$20$–$30\,\mathrm{GHz}$，自适应编码调制是必不可少的。
:::
:::

## 雷达 {#sec-radar}

**雷达**发射信号，检测来自目标的回波，并测量时延（距离）、多普勒频移（径向速度）和到达方向。与通信链路不同，信号要去而复返，而目标不是天线，而是散射体。

::: definition 雷达截面 {#def-rcs}
目标的**雷达截面**（RCS）$\sigma$是这样一个面积：它截获入射功率密度$S_i$并将其各向同性地再辐射，在雷达处产生的散射功率密度与实际观测到的相同：

$$
\sigma = \lim_{R\to\infty}4\pi R^2\frac{S_s}{S_i}\quad(\mathrm m^2) .
$$

它取决于目标的尺寸、形状、材料、姿态和频率；常以dBsm（相对于$1\,\mathrm m^2$的分贝数）给出。
:::

微波频率下的典型值：小型无人机$0.01\,\mathrm m^2$，人$1\,\mathrm m^2$，汽车$10$–$100\,\mathrm m^2$，大型客机$10$–$100\,\mathrm m^2$，船舶数千平方米。半径$a\gg\lambda$的导电球有$\sigma = \pi a^2$，即其几何截面；正对着看的平板有$\sigma = 4\pi A^2/\lambda^2$，由于它像镜子一样反射，这个值极大；隐身设计通过塑造目标外形使散射偏离雷达。

::: theorem 雷达方程 {#thm-radar}
单站雷达（收发共用一副增益为$G$的天线）以波长$\lambda$发射峰值功率$P_t$，从距离$R$处RCS为$\sigma$的目标接收到的功率为

$$
P_r = \frac{P_tG^2\lambda^2\sigma}{(4\pi)^3R^4} .
$$ {#eq-radar}

若在噪声系数为$F$、带宽为$B$的接收机中检测需要信噪比$\mathrm{SNR}_{\min}$，系统损耗为$L$，则最大作用距离为

$$
R_{\max} = \left[\frac{P_tG^2\lambda^2\sigma}{(4\pi)^3kT_0BFL\cdot\mathrm{SNR}_{\min}}\right]^{1/4} .
$$ {#eq-rmax}
:::

::: proof
目标处的功率密度为$S_i = P_tG/(4\pi R^2)$。目标仿佛各向同性地散射$\sigma S_i$，所以返回雷达处的功率密度为$\sigma S_i/(4\pi R^2)$。天线以有效口径$A_e = G\lambda^2/(4\pi)$收集它：

$$
P_r = \frac{P_tG}{4\pi R^2}\cdot\frac{\sigma}{4\pi R^2}\cdot\frac{G\lambda^2}{4\pi} ,
$$

这就是[[#eq-radar]]。令$P_r/(kT_0BFL) = \mathrm{SNR}_{\min}$（噪声折合到输入端，为简单起见取$T_A\approx T_0$）并解出$R$，即得[[#eq-rmax]]。
:::

四次方根是雷达设计者的负担：作用距离加倍需要十六倍的功率，或者四倍的天线增益。[[communication-systems/optimal-detection]]中的匹配滤波接收机使信噪比取决于脉冲能量而不是峰值功率，这就是雷达发射长的编码脉冲并对其进行压缩（**脉冲压缩**）的原因；而对$n$个脉冲进行相干积累可使信噪比乘以$n$。

::: example 警戒雷达的作用距离 {#ex-radar-range}
一部$3\,\mathrm{GHz}$的S波段雷达，峰值功率$P_t = 1\,\mathrm{MW}$，天线增益$35\,\mathrm{dBi}$，接收机带宽$1\,\mathrm{MHz}$，噪声系数$3\,\mathrm{dB}$，系统损耗$6\,\mathrm{dB}$。可靠检测需要$13\,\mathrm{dB}$的信噪比。求单个脉冲时对$1\,\mathrm m^2$目标的最大作用距离，以及相干积累$10$个脉冲时的最大作用距离。
::: solution
$\lambda = 0.1\,\mathrm m$，$G = 3162$，$kT_0B = 4.0\times10^{-15}\,\mathrm W$，$F = 2$，$L = 4$，$\mathrm{SNR}_{\min} = 20$。由[[#eq-rmax]]，

$$
R_{\max}^4 = \frac{10^6\times3162^2\times0.01\times1}{1984\times4.0\times10^{-15}\times2\times4\times20} = 7.9\times10^{19}\,\mathrm m^4, \qquad R_{\max} = 94\,\mathrm{km} .
$$

相干积累$10$个脉冲使信噪比提高十倍，相当于把$\mathrm{SNR}_{\min}$除以$10$；作用距离增大$10^{1/4} = 1.78$倍，达到$168\,\mathrm{km}$。对$0.01\,\mathrm m^2$的目标（小型无人机），单个脉冲只能在$94/\sqrt{10} = 30\,\mathrm{km}$处发现。
:::
:::

::: widget plot
f: 10*log10(P*1e3*10^7*0.01*s/((4*pi)^3*1.381e-23*290*1e6*10^0.9*(x*1000)^4))
x: 10, 300
y: -10, 40
sliders: P=1000:10:5000:10; s=1:0.01:100:0.01
hlines: 13
labels: \text{SNR (dB)，单脉冲}
caption: [[#ex-radar-range]]中的雷达（$35\,\mathrm{dBi}$，$3\,\mathrm{GHz}$，$1\,\mathrm{MHz}$，$F\cdot L = 9\,\mathrm{dB}$）的单脉冲信噪比随距离（千米）的变化，峰值功率$P$以千瓦计，目标截面$s$以平方米计。距离每增大十倍，信噪比下降$40\,\mathrm{dB}$；水平线是$13\,\mathrm{dB}$的检测门限，对$1\,\mathrm{MW}$和$1\,\mathrm m^2$在$94\,\mathrm{km}$处与之相交。把功率乘以$16$（滑块上放不下），交点只加倍；把$s$乘以$100$，作用距离增大$\sqrt{10}$倍。
:::

### 距离、多普勒与FMCW雷达

持续时间为$\tau$的脉冲，若两个目标的回波不重叠，就能分辨它们：对带宽$B\approx1/\tau$的脉冲（或脉冲压缩后，编码脉冲所占的任何带宽），**距离分辨率**为$\Delta R = c\tau/2 = c/(2B)$。脉冲重复频率为$f_r$时的**最大不模糊距离**为$c/(2f_r)$。以径向速度$v_r$运动的目标使回波产生**多普勒频移**

$$
f_d = \frac{2v_r}{\lambda} ,
$$ {#eq-doppler}

对接近的目标为正；因子$2$是因为路径长度以$2v_r$变化。

**调频连续波**（FMCW）雷达发射在时间$T_c$内扫过带宽$B$的线性调频信号（chirp），把回波与发射信号混频，并测量**差拍频率**$f_b = 2RS/c$，其中$S = B/T_c$是调频斜率。距离分辨率同样为$c/(2B)$。相继的调频脉冲通过差拍信号在脉冲之间的相位变化揭示多普勒频移；用$N$个调频脉冲时，速度分辨率为$\lambda/(2NT_c)$，最大不模糊速度为$\lambda/(4T_c)$。

::: example 设计77 GHz汽车雷达 {#ex-fmcw}
一部$77\,\mathrm{GHz}$汽车雷达必须分辨距离上相隔$15\,\mathrm{cm}$的目标，探测到$100\,\mathrm m$远，并以$0.3\,\mathrm{m/s}$的分辨率测量相对于本车最高$\pm19\,\mathrm{m/s}$的速度。选择调频带宽、持续时间和调频脉冲数，并求$100\,\mathrm m$处的差拍频率和$30\,\mathrm{m/s}$时的多普勒频移。
::: solution
**带宽。** 由$\Delta R = c/(2B) = 0.15\,\mathrm m$得$B = 3\times10^8/0.3 = 1\,\mathrm{GHz}$，在$76$–$81\,\mathrm{GHz}$频段之内。

**调频持续时间。** $\lambda = c/f = 3.90\,\mathrm{mm}$。最大不模糊速度$\lambda/(4T_c) = 19.5\,\mathrm{m/s}$要求$T_c = 3.9\times10^{-3}/(4\times19.5) = 50\,\mu\mathrm s$。调频斜率为$S = 10^9/(5\times10^{-5}) = 2\times10^{13}\,\mathrm{Hz/s}$，即$20\,\mathrm{MHz/\mu s}$。

**差拍频率。** 在$R = 100\,\mathrm m$处，$f_b = 2RS/c = 2\times100\times2\times10^{13}/(3\times10^8) = 13.3\,\mathrm{MHz}$，所以中频链路和模数转换器需要处理约$15\,\mathrm{MHz}$，远小于$1\,\mathrm{GHz}$的扫频宽度：这正是FMCW的巨大经济性所在。

**调频脉冲数。** 由速度分辨率$\lambda/(2NT_c) = 0.3\,\mathrm{m/s}$得$N = 3.9\times10^{-3}/(2\times0.3\times5\times10^{-5}) = 130$；取二的幂$N = 128$，在$6.4\,\mathrm{ms}$的一帧内给出$0.30\,\mathrm{m/s}$。

**多普勒。** 在$30\,\mathrm{m/s}$时，$f_d = 2\times30/3.9\times10^{-3} = 15.4\,\mathrm{kHz}$——超出了本设计$\pm19.5\,\mathrm{m/s}$的不模糊范围，所以会发生混叠；实际雷达交替使用不同持续时间的调频脉冲来解决这类模糊。
:::
:::

::: quiz
雷达的发射功率加倍，其他一切不变。最大探测距离增加多少？
- [ ] $100\,\%$
- [ ] $41\,\%$
- [x] $19\,\%$
- [ ] $3\,\mathrm{dB}$
::: solution
$R_{\max}\propto P_t^{1/4}$，所以增大为$2^{1/4} = 1.19$倍。在同样的变化下，单程链路的作用距离会增大为$\sqrt2 = 1.41$倍（自由空间中$P_r\propto1/d^2$）。
:::
:::

::: application 射电天文与深空链路
链路预算的极端情形出现在射电天文和深空通信中。美国航空航天局的深空网使用配有低温冷却放大器的$70\,\mathrm m$碟形天线，在$8.4\,\mathrm{GHz}$时系统噪声温度约为$20\,\mathrm K$，$G/T$超过$60\,\mathrm{dB/K}$。凭借这些，远在$200$亿千米以外、带有$20\,\mathrm W$发射机和$3.7\,\mathrm m$碟形天线的旅行者号探测器，仍能以约$10^{-18}\,\mathrm W$量级的接收功率传送约每秒$160$比特。[[#eq-cn0]]中的每一项都被推到了极限：最大的实用天线、最低的噪声、接近香农极限的纠错码，以及极低的数据速率。
:::

::: history
赫兹（Heinrich Hertz）在1886–88年注意到金属物体会反射无线电波，许尔斯迈尔（Christian Hülsmeyer）于1904年为一种探测船只的“远程移动物体观察仪”（telemobiloscope）申请了专利。实用的雷达在20世纪30年代同时出现在几个国家；在英国，沃森-瓦特（Robert Watson-Watt）和威尔金斯（Arnold Wilkins）于1935年2月在达文特里探测到一架飞机，“本土链”（Chain Home）雷达网于1938年投入运行。1940年的空腔磁控管使微波雷达成为可能，战时的麻省理工学院辐射实验室建立了其大部分理论，包括现代形式的雷达方程。贝尔实验室的弗里斯（Harald Friis）于1946年发表了他的传输公式，而他1944年关于无线电接收机噪声系数的论文已经给出了级联公式。彭齐亚斯（Arno Penzias）和威尔逊（Robert Wilson）于1964–65年在贝尔实验室测量一副喇叭天线的噪声温度时，在每个方向上都发现了约$3.5\,\mathrm K$的无法解释的额外噪声：这就是宇宙微波背景辐射，它决定了可能达到的最低天线温度。
:::

## 后续内容 {#sec-next}

本章把课程中的各个部件放进系统，为课程画上句号。这里计算的信噪比和$E_b/N_0$是[[communication-systems/digital-modulation]]和[[communication-systems/optimal-detection]]中调制与检测理论的输入，而自由空间模型和双射线模型所忽略的多径和衰落，则在[[communication-systems/wireless-communication]]中以统计方式处理。噪声中雷达回波的检测是一个假设检验问题（[[random-signals]]），FMCW差拍信号的频谱分析则是[[dsp]]中的FFT处理。光链路遵循同样的弗里斯算术，只是口径为毫米量级，波长为微米量级（[[photonics]]）。

::: summary
- 弗里斯方程：$P_r = P_tG_tG_r(\lambda/4\pi d)^2$，自由空间路径损耗为$20\log_{10}(4\pi d/\lambda)$；要计入失配因子$(1 - \abs\Gamma^2)$和极化因子。
- 在地面附近，双射线模型在断点$4h_th_r/\lambda$之外给出$d^{-4}$；要保持第一菲涅耳区畅通。
- 噪声用温度表示：$T_e = (F - 1)T_0$；处于$T_p$的有损耗元件有$T_e = (L - 1)T_p$；级联按$T_1 + T_2/G_1 + \cdots$相加；$T_{\text{sys}} = T_A + T_e$。
- 链路预算：$C/N_0 = \mathrm{EIRP} - L_p + G/T + 228.6$（dB-Hz）；接收机只通过$G/T$进入。
- 雷达方程：$P_r = P_tG^2\lambda^2\sigma/((4\pi)^3R^4)$，所以$R_{\max}\propto P_t^{1/4}$；积累和脉冲压缩可提高信噪比。
- 距离分辨率为$c/(2B)$，多普勒频移为$2v_r/\lambda$；FMCW雷达通过差拍频率$2RS/c$测距，并通过多个调频脉冲测速。
:::

## 习题

::: exercise 2.4 GHz的路径损耗 {level=1 check="20*log10(4*pi*100*2.4e9/3e8)"}
求$2.4\,\mathrm{GHz}$下$100\,\mathrm m$距离上的自由空间路径损耗（分贝）（取$c = 3\times10^8\,\mathrm{m/s}$）。
::: solution
$L = 20\log_{10}(4\pi\times100/0.125) = 20\log_{10}(10\,053) = 80.0\,\mathrm{dB}$。用公式计算，$20\log_{10}0.1 + 20\log_{10}2400 + 32.44 = -20 + 67.6 + 32.44 = 80.0\,\mathrm{dB}$。
:::
:::

::: exercise 由噪声系数求噪声温度 {level=1 check="290*(10^0.3 - 1)"}
噪声系数为$3\,\mathrm{dB}$的放大器的等效噪声温度是多少开尔文？
::: solution
$T_e = 290(10^{0.3} - 1) = 290\times0.995 = 289\,\mathrm K$。
:::
:::

::: exercise 多普勒频移 {level=1 check="2*20/(3e8/24e9)"}
一部$24\,\mathrm{GHz}$交通雷达观测到一辆以$20\,\mathrm{m/s}$驶近的汽车。求多普勒频移（赫兹）。
::: solution
$\lambda = 12.5\,\mathrm{mm}$，$f_d = 2\times20/0.0125 = 3.2\,\mathrm{kHz}$。
:::
:::

::: exercise 接收功率 {level=2 check="40 + 20 + 10 - 20*log10(4*pi*1e4*1e10/3e8)"}
一台配有$20\,\mathrm{dBi}$天线的$10\,\mathrm W$发射机在$10\,\mathrm{GHz}$下向$10\,\mathrm{km}$外的一副$10\,\mathrm{dBi}$天线发送信号。求接收功率（dBm）。
::: solution
$P_t = 40\,\mathrm{dBm}$；$L_{\text{fs}} = 20\log_{10}(4\pi\times10^4/0.03) = 132.4\,\mathrm{dB}$；$P_r = 40 + 20 + 10 - 132.4 = -62.4\,\mathrm{dBm}$。
:::
:::

::: exercise 有损耗电缆的噪声温度 {level=2 check="290*(10^0.1 - 1)"}
一根在$290\,\mathrm K$下损耗为$1\,\mathrm{dB}$的匹配电缆位于接收机之前。电缆本身在其输入端贡献多少开尔文的噪声温度？
::: solution
$T_e = (L - 1)T_p = (10^{0.1} - 1)\times290 = 0.259\times290 = 75\,\mathrm K$。它的噪声系数恰为$1\,\mathrm{dB}$，与其损耗相同——这对任何处于$T_0$的匹配无源元件都成立。
:::
:::

::: exercise 让出菲涅耳区 {level=2 check="sqrt(0.05*20e3*20e3/40e3)"}
[[#ex-backhaul]]中$40\,\mathrm{km}$、$6\,\mathrm{GHz}$链路中点处第一菲涅耳区的半径是多少米？
::: solution
$r_1 = \sqrt{\lambda d_1d_2/d} = \sqrt{0.05\times2\times10^4\times2\times10^4/(4\times10^4)} = \sqrt{500} = 22.4\,\mathrm m$。规划者通常要求其中至少$60\,\%$不被地形和树木遮挡，并考虑地球曲率（在标准的$k = 4/3$等效地球半径模型下，$40\,\mathrm{km}$路径中点处的凸起为$d_1d_2/(2kR_E)\approx24\,\mathrm m$）。
:::
:::

::: exercise 脉冲雷达的时序 {level=2 check="3e8/(2*1000)"}
一部脉冲雷达的脉冲重复频率为$1\,\mathrm{kHz}$，脉冲长度为$1\,\mu\mathrm s$。求其最大不模糊距离（米）和距离分辨率。要获得$1.5\,\mathrm m$的分辨率，压缩脉冲需要多大带宽？
::: solution
最大不模糊距离为$c/(2f_r) = 3\times10^8/2000 = 150\,\mathrm{km}$；分辨率为$c\tau/2 = 150\,\mathrm m$。对$1.5\,\mathrm m$，$B = c/(2\Delta R) = 100\,\mathrm{MHz}$，可以用仍为$1\,\mu\mathrm s$长的线性调频脉冲实现（时宽带宽积为$100$），这样可保持较高的脉冲能量。
:::
:::

::: exercise 为卫星链路选择碟形天线 {level=3}
一颗距离$1000\,\mathrm{km}$的低轨卫星在$8\,\mathrm{GHz}$以$10\,\mathrm{dBW}$的EIRP发送$10\,\mathrm{Mbit/s}$。地面站有$T_{\text{sys}} = 150\,\mathrm K$，调制解调器需要$E_b/N_0 = 6\,\mathrm{dB}$，并且为低仰角下的大气损耗和指向损耗需要$5\,\mathrm{dB}$的余量。求口径效率为$0.6$时最小的碟形天线直径。
::: solution
$\lambda = 37.5\,\mathrm{mm}$，$L_{\text{fs}} = 20\log_{10}(4\pi\times10^6/0.0375) = 170.5\,\mathrm{dB}$。所需的$C/N_0 = E_b/N_0 + 10\log_{10}R_b + \text{余量} = 6 + 70 + 5 = 81\,\mathrm{dB\text{-}Hz}$。由[[#eq-cn0]]，$G/T = 81 - 10 + 170.5 - 228.6 = 12.9\,\mathrm{dB/K}$，所以$G = 12.9 + 10\log_{10}150 = 12.9 + 21.8 = 34.7\,\mathrm{dBi}$，即$G = 2950$。由$G = 0.6(\pi D/\lambda)^2$，$D = (\lambda/\pi)\sqrt{2950/0.6} = (0.0375/\pi)(70.1) = 0.84\,\mathrm m$。会选用$1\,\mathrm m$的碟形天线；由于它的波束宽度（$70\lambda/D\approx2.6^\circ$）比卫星的运动范围小，它必须在天空中跟踪卫星。
:::
:::

::: exercise 衰减大气的噪声温度 {level=3}
用[[#thm-cascade-t]]证明：一副透过一层物理温度为$T_p = 275\,\mathrm K$、衰减为$A$分贝的雨层观看冷空间（$T\approx3\,\mathrm K$）的天线看到$T_A = 3/L + T_p(1 - 1/L)$，其中$L = 10^{A/10}$。对$A = 0$、$3$和$10\,\mathrm{dB}$求值，并在晴空$T_{\text{sys}}$为$93.6\,\mathrm K$、$T_A = 30\,\mathrm K$时，求$3\,\mathrm{dB}$情形下$C/N_0$的总恶化量。
::: solution
雨层是位于“信号源”（$3\,\mathrm K$的空间）与天线之间的一个有损耗二端口网络。温度为$T_s$的源经过处于$T_p$的损耗$L$后，输出噪声温度为$T_s/L + T_p(1 - 1/L)$：衰减后的源噪声，加上媒质自身的辐射（折合到输入端为$T_e = (L - 1)T_p$，即在输出端为$(1 - 1/L)T_p$）。对$A = 0$：$3\,\mathrm K$（加上这里略去的晴空贡献）。对$3\,\mathrm{dB}$（$L = 2$）：$1.5 + 137.5 = 139\,\mathrm K$。对$10\,\mathrm{dB}$：$0.3 + 247.5 = 248\,\mathrm K$。在$3\,\mathrm{dB}$情形下，若雨使晴空天线温度增加$139 - 3 = 136\,\mathrm K$（悲观地忽略了部分晴空贡献也被衰减这一点），$T_{\text{sys}}$从$93.6$升到约$230\,\mathrm K$，噪声增加$3.9\,\mathrm{dB}$，再加上$3\,\mathrm{dB}$的信号损失：$C/N_0$下降约$6.9\,\mathrm{dB}$。低噪声接收系统比噪声大的系统更受雨噪声之害，因为它的晴空$T_{\text{sys}}$更小。
:::
:::
