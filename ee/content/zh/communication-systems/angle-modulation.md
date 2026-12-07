20世纪30年代初，无线电工程师们的普遍看法是，频率调制是一条死胡同。约翰·卡森（John Carson）在1922年证明，FM所占的带宽永远不可能比AM**更小**；既然噪声功率随带宽增长，FM似乎毫无可取之处。埃德温·阿姆斯特朗（Edwin Armstrong）把这个论证颠倒了过来：他有意让频偏比消息带宽**大**得多，从而得到比AM安静得多的接收信号，代价是使用好几倍的频谱。FM广播、模拟电视的伴音、双向无线电和第一代移动电话都建立在这一交换之上，而与FM一同成长起来的锁相环，如今存在于每一台无线电设备、每一个时钟恢复电路和每一个频率合成器中。

在**角度调制**中，消息改变载波的相位或频率，而幅度保持不变。这使信号不受幅度扰动的影响，并允许发送机使用高效率的饱和放大器，但也使调制成为**非线性**的：频谱不是消息频谱的平移副本，叠加原理不再成立。本课定义相位调制与频率调制，用贝塞尔函数计算单音调制的频谱，推导卡森带宽规则，描述FM如何产生和解调，并分析锁相环。噪声性能——采用FM的真正理由——是[[communication-systems/noise-in-analog-systems]]的主题。与[[communication-systems/amplitude-modulation]]中一样，$m(t)$是带宽为$W$的实消息。

## 瞬时频率、PM与FM {#sec-definitions}

恒定幅度的信号$s(t) = A_c\cos\theta(t)$具有**角度**$\theta(t)$。对未调载波，$\theta(t) = 2\pi f_ct + \theta_0$线性增长，其变化率除以$2\pi$就是频率$f_c$。这提示我们可以对任意角度作出定义。

::: definition 瞬时频率 {#def-inst-freq}
$s(t) = A_c\cos\theta(t)$的**瞬时频率**为

$$
f_i(t) = \frac{1}{2\pi}\frac{\dd\theta}{\dd t} .
$$ {#eq-inst-freq}

记$\theta(t) = 2\pi f_ct + \phi(t)$，则**相位偏移**为$\phi(t)$，**频率偏移**为$f_i(t) - f_c = \frac{1}{2\pi}\phi'(t)$。复包络为$\tilde s(t) = A_ce^{j\phi(t)}$，其模为常数。
:::

::: definition 相位调制与频率调制 {#def-pm-fm}
在**相位调制**（PM，调相）中，相位偏移与消息成正比，

$$
s_{PM}(t) = A_c\cos\big(2\pi f_ct + k_pm(t)\big),
$$ {#eq-pm}

其中**相位灵敏度**$k_p$以$\mathrm{rad/V}$计。在**频率调制**（FM，调频）中，频率偏移与消息成正比，$f_i(t) = f_c + k_fm(t)$，所以

$$
s_{FM}(t) = A_c\cos\!\Big(2\pi f_ct + 2\pi k_f\int_0^tm(\tau)\,\dd\tau\Big),
$$ {#eq-fm}

其中**频率灵敏度**$k_f$以$\mathrm{Hz/V}$计。**峰值频偏**为$\Delta f = k_f\max_t\lvert m(t)\rvert$，**频偏比**为$D = \Delta f/W$。
:::

PM与FM是同一事物的两种看法。消息为$m$的FM就是消息为$\int m$的PM；消息为$m$的PM就是消息为$m'$的FM。前面接一个微分器的频率调制器就是相位调制器，前面接一个积分器的相位调制器就是频率调制器。从外部——仅给定$s(t)$——除非知道消息，否则无法判断用的是哪一种。

### 单音调制与调制指数

对单个单音$m(t) = A_m\cos(2\pi f_mt)$，FM给出

$$
\phi(t) = 2\pi k_f\int_0^tA_m\cos(2\pi f_m\tau)\,\dd\tau = \frac{k_fA_m}{f_m}\sin(2\pi f_mt) = \beta\sin(2\pi f_mt),
$$ {#eq-tone-fm}

其中

$$
\beta = \frac{\Delta f}{f_m}, \qquad \Delta f = k_fA_m ,
$$ {#eq-beta}

称为**调制指数**：以弧度计的峰值相位偏移。瞬时频率在$f_c - \Delta f$与$f_c + \Delta f$之间摆动，每秒$f_m$次。对PM，相位偏移为$k_pA_m\cos(2\pi f_mt)$，同样是正弦信号，其指数$\beta = k_pA_m$与$f_m$无关。两者的差别只在$f_m$变化时才显现出来：在FM中频偏固定，$\beta$随$f_m$增大而减小；在PM中相位偏移固定，频偏$\beta f_m$随$f_m$增大而增大。

::: widget plot
f: cos(2*pi*c*x + b*sin(2*pi*x)); cos(2*pi*x)
x: 0, 2
y: -1.5, 1.5
sliders: b=3:0:8:0.1; c=10:4:20:1
labels: s(t)/A_c; m(t)/A_m
caption: 单音调制的FM波，时间以消息周期为单位（$f_m = 1$），载波频率为$c$。在瞬时频率$f_i = c + \beta\cos(2\pi t)$高的地方波形被压紧，低的地方被拉开。增大$\beta$：频偏$\Delta f = \beta f_m$增大，压紧区与拉开区之间的对比也随之增大，但幅度始终不变。振荡在消息的峰值处最快，在波谷处最慢。
:::

## 窄带FM {#sec-nbfm}

当峰值相位偏移很小，$\lvert\phi(t)\rvert \ll 1$ rad时，复包络可以线性化：$\tilde s = A_ce^{j\phi} \approx A_c(1 + j\phi(t))$，所以

$$
s(t) \approx A_c\cos(2\pi f_ct) - A_c\phi(t)\sin(2\pi f_ct) .
$$ {#eq-nbfm}

这就是**窄带FM**（NBFM）或窄带PM：一个载波加上一个与之**正交**的DSB信号。与常规AM$A_c\cos(2\pi f_ct) + A_c\mu m_n(t)\cos(2\pi f_ct)$相比，后者的边带与载波**同相**。两者的带宽都是$2W$。对单音，NBFM为

$$
s(t) \approx A_c\cos(2\pi f_ct) + \frac{\beta A_c}{2}\cos(2\pi(f_c + f_m)t) - \frac{\beta A_c}{2}\cos(2\pi(f_c - f_m)t),
$$

与AM的三条谱线相同，只是下边频反了号。

::: intuition 相量图景
把载波画成一个固定的相量。在AM中，两个边频相量沿相反方向旋转，它们的和总是**沿着**载波方向：合成相量时长时短。在NBFM中，下边频反号，所以它们的和总是**垂直于**载波：合成相量的角度来回摆动，长度几乎不变。长度上残留的微小变化（合成相量为$A_c\sqrt{1 + \beta^2\sin^2}$而不是$A_c$）是线性近似的误差；真正的FM中的高阶边带纠正了它。
:::

窄带FM本身用处不大——它相对于AM没有抗噪声优势——但它很容易用一个平衡调制器和一个$90^\circ$移相器产生，并且是下面阿姆斯特朗间接法的出发点。

## 宽带FM的频谱 {#sec-spectrum}

当$\beta$不小时，线性化失效，我们必须精确地计算$A_ce^{j\beta\sin(2\pi f_mt)}$的频谱。复包络以$1/f_m$为周期，所以它有傅里叶级数，而其系数就是贝塞尔函数。

::: definition 第一类贝塞尔函数 {#def-bessel}
对整数$n$，$n$阶**第一类贝塞尔函数**为

$$
J_n(\beta) = \frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j(\beta\sin x - nx)}\,\dd x = \sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(k + n)!}\left(\frac\beta2\right)^{2k + n}\quad(n \ge 0),
$$ {#eq-bessel}

且$J_{-n}(\beta) = (-1)^nJ_n(\beta)$。当$\beta$很小时，$J_0(\beta) \approx 1 - \beta^2/4$，$J_1(\beta) \approx \beta/2$，$J_n(\beta) \approx (\beta/2)^n/n!$。
:::

::: theorem 单音调制FM的频谱 {#thm-fm-spectrum}
FM（或PM）信号$s(t) = A_c\cos\big(2\pi f_ct + \beta\sin(2\pi f_mt)\big)$可写为

$$
s(t) = A_c\sum_{n=-\infty}^{\infty}J_n(\beta)\cos\big(2\pi(f_c + nf_m)t\big) .
$$ {#eq-fm-bessel}

它由幅度为$A_cJ_0(\beta)$的载波分量，以及对每个$n \ge 1$位于$f_c \pm nf_m$、幅度为$A_c\lvert J_n(\beta)\rvert$的边频组成。总功率为$\tfrac12A_c^2$，与$\beta$无关，且$\sum_nJ_n^2(\beta) = 1$。
:::

::: proof
复包络$\tilde s(t) = A_ce^{j\beta\sin(2\pi f_mt)}$对$t$以$T_m = 1/f_m$为周期，所以$\tilde s(t) = \sum_nc_ne^{j2\pi nf_mt}$，其中

$$
c_n = \frac{1}{T_m}\int_{-T_m/2}^{T_m/2}A_ce^{j\beta\sin(2\pi f_mt)}e^{-j2\pi nf_mt}\,\dd t = \frac{A_c}{2\pi}\int_{-\pi}^{\pi}e^{j(\beta\sin x - nx)}\,\dd x = A_cJ_n(\beta),
$$

这里作了代换$x = 2\pi f_mt$并用到了[[#eq-bessel]]。于是$s = \operatorname{Re}\{\tilde se^{j2\pi f_ct}\} = A_c\sum_nJ_n(\beta)\operatorname{Re}\{e^{j2\pi(f_c + nf_m)t}\}$，由于各$J_n$都是实数（积分的虚部$\int\sin(\beta\sin x - nx)\,\dd x$的被积函数是奇函数），这就是[[#eq-fm-bessel]]。由于$\lvert\tilde s\rvert = A_c$，功率为$\tfrac12\overline{\lvert\tilde s\rvert^2} = \tfrac12A_c^2$；由傅里叶级数的帕塞瓦尔定理，它也等于$\tfrac12\sum\lvert c_n\rvert^2 = \tfrac12A_c^2\sum J_n^2$，所以$\sum J_n^2 = 1$。[[#eq-bessel]]中的幂级数可以这样得到：令$z = e^{jx}$，把$e^{(\beta/2)(z - 1/z)}$展开为两个指数级数之积，再合并$z$的同次幂。
:::

有三个推论值得注意。第一，频谱有无穷多条谱线：FM从来不是严格带限的。第二，功率是被重新分配而不是被创造的：随着$\beta$增大，功率从载波转移到边带中，而在$J_0$的零点——$\beta = 2.405, 5.520, 8.654, \dots$——载波完全消失，这提供了校准调制器频偏的一种精确方法（增大单音电平，直到频谱分析仪上的载波谱线消失）。第三，一旦$n > \beta + 1$，$J_n(\beta)$就迅速变小；这正是卡森规则的基础。

| $\beta$ | $J_0$ | $J_1$ | $J_2$ | $J_3$ | $J_4$ | $J_5$ | $J_6$ | $J_7$ |
|---|---|---|---|---|---|---|---|---|
| $0.2$ | $0.990$ | $0.100$ | $0.005$ | | | | | |
| $0.5$ | $0.938$ | $0.242$ | $0.031$ | $0.003$ | | | | |
| $1$ | $0.765$ | $0.440$ | $0.115$ | $0.020$ | $0.002$ | | | |
| $2$ | $0.224$ | $0.577$ | $0.353$ | $0.129$ | $0.034$ | $0.007$ | $0.001$ | |
| $5$ | $-0.178$ | $-0.328$ | $0.047$ | $0.365$ | $0.391$ | $0.261$ | $0.131$ | $0.053$ |

::: widget plot
f: abs(sum((-1)^k/(fact(k)*fact(k + round(abs(x))))*(b/2)^(2*k + round(abs(x))), k, 0, 45))*heaviside(0.18 - abs(x - round(x))); 0.05*heaviside(b + 1 - abs(x))
x: -14, 14
y: 0, 1.05
sliders: b=2:0:10:0.05
labels: \lvert J_n(\beta)\rvert; \text{卡森带宽}
caption: 单音调制FM的线状频谱：$n$处的竖条是$f_c + nf_m$处边频相对于$A_c$的幅度$\lvert J_n(\beta)\rvert$。橙色条带标出卡森带宽$\lvert n\rvert \le \beta + 1$。把$\beta$从$0$开始滑动：$\beta$很小时只有载波和第一对边频重要（窄带FM）。在$\beta = 2.405$处载波（$n = 0$）消失。对每个$\beta$，卡森带宽之外的谱线都很小。
:::

::: example FM测试信号的频谱 {#ex-fm-spectrum}
幅度为$10\,\mathrm{V}$（加在$50\,\Omega$上）的$100\,\mathrm{MHz}$载波被$10\,\mathrm{kHz}$单音调频，峰值频偏$\Delta f = 20\,\mathrm{kHz}$。列出幅度大于$A_c$的$1\,\%$的谱线，求载波中的功率，以及$f_c \pm 30\,\mathrm{kHz}$以内的功率所占比例。
::: solution
$\beta = \Delta f/f_m = 2$。由表，谱线位于$f_c$（$J_0 = 0.224$，$2.24\,\mathrm{V}$）、$f_c \pm 10\,\mathrm{kHz}$（$0.577$，$5.77\,\mathrm{V}$）、$\pm20\,\mathrm{kHz}$（$0.353$）、$\pm30\,\mathrm{kHz}$（$0.129$）、$\pm40\,\mathrm{kHz}$（$0.034$）；在$\pm50\,\mathrm{kHz}$处，$J_5 = 0.007$低于$1\,\%$。共十一条谱线，从$99.96$到$100.04\,\mathrm{MHz}$。

总功率为$\tfrac12A_c^2/R = \tfrac12\cdot100/50 = 1\,\mathrm{W}$，载波占其中的$J_0^2 = 0.050$，即$50\,\mathrm{mW}$。$\pm30\,\mathrm{kHz}$以内（谱线$n = -3$到$3$）的功率为$J_0^2 + 2(J_1^2 + J_2^2 + J_3^2) = 0.0501 + 2(0.3326 + 0.1245 + 0.0166) = 0.998$倍总功率。这个频带恰好就是卡森带宽$2(\beta + 1)f_m = 60\,\mathrm{kHz}$。
:::
:::

### 卡森规则

::: theorem 卡森规则 {#thm-carson}
峰值频偏为$\Delta f$、消息带宽为$W$的FM信号，包含其功率约$98\,\%$或更多的带宽近似为

$$
B_T \approx 2(\Delta f + W) = 2W(D + 1) ,
$$ {#eq-carson}

其中$D = \Delta f/W$。对单音调制，这就是$2(\beta + 1)f_m$。
:::

::: proof {collapsed}
对单音调制，由[[#eq-bessel]]和斯特林公式可知，一旦$n$超过$\beta$，$J_n(\beta)$就比几何级数衰减得更快：对$n > \beta$，$\lvert J_n(\beta)\rvert \le (\beta/2)^n/n!\cdot e^{\beta^2/4}$，相邻项之比约为$\beta/2n$。数值上，对整数$\beta$，$\lvert n\rvert \le \beta + 1$的谱线中的功率在$\beta = 1$时为$99.9\,\%$，$\beta = 2$时为$99.8\,\%$，$\beta = 5$时为$99.4\,\%$，$\beta = 10$时为$99.0\,\%$，随$\beta$增大只缓慢下降；对非整数$\beta$，$\beta + 1$恰好够不到下一条谱线时，这一比例可能降到约$96\,\%$。这就是该规则对单音成立的含义。两种极限情形解释了规则的形式：$\beta \ll 1$时频谱是载波加一对谱线，带宽为$2f_m$；$\beta \gg 1$时瞬时频率在$f_c \pm \Delta f$上缓慢扫过，频谱填满这一范围，带宽为$2\Delta f$。卡森规则把两者相加。对一般消息，它是一条经验法则，使用最坏情况$D = \Delta f/W$；对于极低失真的要求，它略微低估了所需带宽，此时有时使用$2(\Delta f + 2W)$。
:::

::: example FM广播 {#ex-fm-broadcast}
广播FM使用$75\,\mathrm{kHz}$的峰值频偏，音频到$15\,\mathrm{kHz}$。求频偏比和卡森带宽，并与$200\,\mathrm{kHz}$的信道间隔比较。立体声广播把音频换成延伸到$53\,\mathrm{kHz}$的复合基带信号；此时卡森规则预测什么？
::: solution
$D = 75/15 = 5$，$B_T = 2(75 + 15) = 180\,\mathrm{kHz}$，宽裕地处于$200\,\mathrm{kHz}$信道之内。采用立体声复合信号时，$W = 53\,\mathrm{kHz}$，$B_T = 2(75 + 53) = 256\,\mathrm{kHz}$。这里规则估计偏高，因为峰值频偏由复合信号的各分量分摊，而高频部分（$38\,\mathrm{kHz}$的DSB-SC差信号通道）产生的指数较小；立体声电台实测的占用带宽约为$200$–$250\,\mathrm{kHz}$，这就是同一地区的相邻电台不分配相邻信道的原因。对同样$15\,\mathrm{kHz}$的音频，AM只需$30\,\mathrm{kHz}$。FM使用了六倍的带宽。
:::
:::

::: quiz
一个单音对载波调频，$\Delta f = 50\,\mathrm{kHz}$，$f_m = 5\,\mathrm{kHz}$。保持幅度不变，把单音频率加倍到$10\,\mathrm{kHz}$。$\beta$和卡森带宽会怎样变化？
- [ ] $\beta$加倍；带宽加倍
- [x] $\beta$减半（从$10$到$5$）；带宽只从$110$增大到$120\,\mathrm{kHz}$
- [ ] $\beta$不变；带宽加倍
- [ ] $\beta$减半；带宽减半
::: solution
在FM中，$\Delta f = k_fA_m$只取决于幅度，所以它保持为$50\,\mathrm{kHz}$，而$\beta = \Delta f/f_m$从$10$减半到$5$。卡森规则给出变化前$2(50 + 5) = 110\,\mathrm{kHz}$，变化后$2(50 + 10) = 120\,\mathrm{kHz}$：宽带FM的带宽主要由频偏决定，而不是由消息频率决定。在PM中，**相位**偏移将保持不变，而$\Delta f$会加倍。
:::
:::

## FM的产生 {#sec-generation}

### 直接调频

产生FM的直接方法是让消息控制振荡器的频率：$f_i = f_0 + K m(t)$的**压控振荡器**（VCO）就是一个$k_f = K$的FM调制器。在LC振荡器中，控制元件是**变容二极管**，其结电容随反向偏压升高而减小。谐振频率$f = 1/(2\pi\sqrt{LC})$对$C$不是线性的，$C$对电压也不是线性的，所以直接调频只在相对频偏很小时才是线性的；而且自由振荡的LC振荡器随温度的漂移，远大于广播载波所允许的约$\pm2\,\mathrm{kHz}$。因此现代直接调制器把VCO放在一个锁相环（见下文）之中，环路带宽比最低消息频率还窄：环路把平均频率保持在晶体参考上，而消息在环路的“盲区”内进行调制。如今，大多数FM是用数字方式产生的：DSP计算$\phi(t) = 2\pi k_f\int m$，再由I/Q调制器发送$\tilde s = A_ce^{j\phi}$。

### 间接调频（阿姆斯特朗法）

阿姆斯特朗的发射机从晶体振荡器出发——它很稳定，但几乎无法对它进行大幅调制——分两步由窄带FM构造出宽带FM。

1. 用[[#eq-nbfm]]产生频偏极小的NBFM：对消息积分，在平衡调制器中乘以$\sin(2\pi f_1t)$，再从载波中减去。
2. 让结果通过一串**倍频器**——由$\cos\theta(t)$产生$\cos(n\theta(t))$的非线性级（例如调谐在某次谐波上的丙类放大器）。乘以$n$使瞬时频率乘以$n$，所以载波和频偏都被乘以$n$：$nf_1$与$n\Delta f_1$。然后用**混频器**平移载波而不改变频偏，于是载波频率与频偏可以独立设定。

::: example 阿姆斯特朗间接调频发射机 {#ex-armstrong}
一个晶体控制的NBFM调制器产生$f_1 = 200\,\mathrm{kHz}$，峰值频偏$\Delta f_1 = 25\,\mathrm{Hz}$。设计由两个倍频器和一个混频器组成的链路，产生$f_c = 91.2\,\mathrm{MHz}$、$\Delta f = 76.8\,\mathrm{kHz}$的FM信号。验证对$100\,\mathrm{Hz}$以上的音频NBFM近似成立。
::: solution
频偏必须乘以$76\,800/25 = 3072 = 64\times48$。先乘以$64$，得到载波$64\times0.2 = 12.8\,\mathrm{MHz}$，频偏$64\times25 = 1.6\,\mathrm{kHz}$。如果接着直接乘以$48$，载波将是$614.4\,\mathrm{MHz}$——太高了。所以用一个混频器配合$10.9\,\mathrm{MHz}$的晶体振荡器，把载波下变频到$12.8 - 10.9 = 1.9\,\mathrm{MHz}$，频偏仍为$1.6\,\mathrm{kHz}$。第二个倍频器（$\times48$）给出$48\times1.9 = 91.2\,\mathrm{MHz}$和频偏$48\times1.6 = 76.8\,\mathrm{kHz}$，符合要求。

在NBFM级中，$\beta_1 = \Delta f_1/f_m = 25/f_m$，当$f_m \ge 100\,\mathrm{Hz}$时至多为$0.25$。在$\beta = 0.25$时，$J_1(0.25)/(\beta/2) = 0.992$，二阶边带$J_2 \approx 0.008$相对于载波为$-42\,\mathrm{dB}$，所以线性近似[[#eq-nbfm]]很好。$10.9\,\mathrm{MHz}$振荡器的任何频率误差都会被乘以$48$，所以它也必须由晶体控制。
:::
:::

## FM的解调 {#sec-demodulation}

FM解调器必须产生一个与瞬时频偏$k_fm(t)$成正比的输出，理想情况下与幅度无关。

::: theorem FM鉴频器 {#thm-discriminator}
设$s(t) = A_c\cos(2\pi f_ct + \phi(t))$，其中$\phi(t) = 2\pi k_f\int m$且$\lvert k_fm(t)\rvert < f_c$。则

$$
\frac{\dd s}{\dd t} = -A_c\big[2\pi f_c + 2\pi k_fm(t)\big]\sin\big(2\pi f_ct + \phi(t)\big),
$$ {#eq-discriminator}

这是一个类似AM的信号，其包络$2\pi A_c[f_c + k_fm(t)]$是消息的线性函数。因此，微分器后接包络检波器再去掉直流，就能恢复$2\pi A_ck_fm(t)$。
:::

::: proof
用链式法则求导：$\dd s/\dd t = -A_c\sin(\theta)\,\theta'(t)$，其中$\theta' = 2\pi f_c + \phi' = 2\pi f_c + 2\pi k_fm(t)$。由于$f_c + k_fm(t) > 0$，该包络为正，只要时间常数按[[communication-systems/amplitude-modulation#thm-envelope-rc]]中那样选取，包络检波器就能跟随它。
:::

由于输出与$A_c$成正比，任何幅度变化——衰落、噪声、干扰——都会直接通过。因此实际的FM接收机在鉴频器之前加一个**限幅器**：一个高增益放大器把信号削成固定幅度的方波，后接一个带通滤波器，恢复载波频率上的正弦波。限幅器除去幅度变化而不扰动过零点，而FM的全部信息都在过零点中。

任何增益在$f_c \pm \Delta f$范围内随频率线性上升的电路都可以充当微分器：工作在其斜坡上的调谐回路（**斜率鉴频器**）、两个参差调谐回路相减（**平衡鉴频器**），或集成FM接收机中使用的**正交鉴频器**，它把信号与经过移相网络延迟的副本相乘，而移相网络的相位随频率线性变化。数字接收机由I/Q样本计算相位$\phi = \arg\tilde s$并对其进行数值微分，或使用等价的$\phi' = (x_Ix_Q' - x_Qx_I')/(x_I^2 + x_Q^2)$。

::: quiz
一个FM信号发生衰落，其幅度在几毫秒内降到一半。哪种接收机的输出不受影响？
- [ ] 没有限幅器的鉴频器
- [x] 限幅器后接鉴频器
- [ ] 包络检波器
- [ ] 都不是：每种FM解调器的输出都随幅度缩放
::: solution
由[[#thm-discriminator]]，鉴频器的输出包络为$2\pi A_c[f_c + k_fm(t)]$，所以没有限幅器时恢复出的消息会减半。限幅器在鉴频器之前恢复恒定幅度，同时保留过零点，从而保留瞬时频率，所以输出不变。包络检波器只看到衰落，看不到任何消息。（PLL在很大程度上也不敏感，因为其鉴相器输出只通过环路增益随$A_c$缩放。）
:::
:::

## 锁相环 {#sec-pll}

**锁相环**（PLL）是一个迫使本地振荡器跟踪输入信号相位的反馈系统。它能解调FM、为相干检测恢复载波、合成频率，以及从数据中提取时钟。

::: definition 锁相环 {#def-pll}
**锁相环**由**鉴相器**、**环路滤波器**$F(s)$和**压控振荡器**连接成环路组成。设输入为$A_c\cos(2\pi f_ct + \phi_i(t))$，VCO输出为$\sin(2\pi f_ct + \phi_v(t))$，鉴相器（最简单的形式是一个乘法器，后面去掉$2f_c$项）产生$e(t) = K_d\sin\big(\phi_i(t) - \phi_v(t)\big)$，环路滤波器产生$v(t) = (f * e)(t)$，VCO以速率$\phi_v'(t) = K_v\,v(t)$推进其相位，其中$K_d$（以$\mathrm{V/rad}$计）和$K_v$（以$\mathrm{rad\,s^{-1}/V}$计）分别是鉴相器增益和VCO增益。当**相位误差**$\phi_e = \phi_i - \phi_v$保持很小时，称环路处于**锁定**状态。
:::

在锁定附近，$\sin\phi_e \approx \phi_e$，环路成为线性的。对$\phi_v' = K_vK_d(f * \phi_e)$取拉普拉斯变换，得到$s\Phi_v(s) = K_dK_vF(s)\,[\Phi_i(s) - \Phi_v(s)]$，所以相位传递函数为

$$
H(s) = \frac{\Phi_v(s)}{\Phi_i(s)} = \frac{KF(s)}{s + KF(s)}, \qquad \frac{\Phi_e(s)}{\Phi_i(s)} = 1 - H(s) = \frac{s}{s + KF(s)}, \qquad K = K_dK_v .
$$ {#eq-pll}

这是一个开环增益为$KF(s)/s$的单位反馈控制回路；VCO就是环路中的积分器，正如[[control-systems]]中所分析的那样。

::: theorem 作为FM解调器的PLL {#thm-pll-fm}
若输入为FM，$\phi_i = 2\pi k_f\int m$，且环路的相位响应在$\lvert f\rvert \le W$上满足$H(j2\pi f) \approx 1$，则VCO控制电压为

$$
v(t) \approx \frac{2\pi k_f}{K_v}\,m(t) .
$$ {#eq-pll-fm}
:::

::: proof
若在消息频带内$H \approx 1$，则VCO相位跟随输入相位：$\phi_v \approx \phi_i$。于是$K_vv = \phi_v' \approx \phi_i' = 2\pi k_fm(t)$。
:::

这个论证简单得几乎过分，它隐藏了一个设计条件：线性模型要求相位误差很小，而误差随频偏增大。对于**一阶环**，$F(s) = 1$，$H(s) = K/(s + K)$的3 dB带宽为$K/2\pi$赫兹，由终值定理，恒定的频率偏移$\Delta\omega$（输入相位为$\Delta\omega\,t$）留下稳态相位误差$\phi_e = \Delta\omega/K$。由于鉴相器输出$K_d\sin\phi_e$不能超过$K_d$，环路只在$\lvert\Delta\omega\rvert < K$时保持锁定：这就是**同步带**（保持范围）。采用比例加积分滤波器$F(s) = (1 + s\tau_2)/(s\tau_1)$的**二阶环**给出

$$
H(s) = \frac{2\zeta\omega_ns + \omega_n^2}{s^2 + 2\zeta\omega_ns + \omega_n^2}, \qquad \omega_n = \sqrt{K/\tau_1},\quad \zeta = \tfrac12\omega_n\tau_2 ,
$$ {#eq-pll2}

其积分器使频率阶跃下的稳态相位误差趋于零。它对频率阶跃$\Delta\omega$的误差为$\Phi_e(s) = \Delta\omega/(s^2 + 2\zeta\omega_ns + \omega_n^2)$，即当$\zeta < 1$时

$$
\phi_e(t) = \frac{\Delta\omega}{\omega_n\sqrt{1 - \zeta^2}}\,e^{-\zeta\omega_nt}\sin\!\big(\omega_n\sqrt{1 - \zeta^2}\,t\big) .
$$ {#eq-pll-step}

::: widget plot
f: exp(-z*x)*sin(sqrt(1 - z^2)*x)/sqrt(1 - z^2); exp(-x)*x
x: 0, 12
y: -0.4, 1.1
sliders: z=0.707:0.1:0.99:0.01
labels: \phi_e\omega_n/\Delta\omega\ (\zeta); \zeta=1
caption: 输入频率突然阶跃$\Delta\omega$之后，二阶PLL的相位误差（以$\Delta\omega/\omega_n$归一化）随$\omega_nt$的变化。误差先上升，振荡，然后衰减到零：环路滤波器中的积分器消除了任何稳态误差。降低$\zeta$：峰值误差增大，振荡持续更久。通常的选择$\zeta = 0.707$给出约$0.46\,\Delta\omega/\omega_n$的峰值；若它远小于$1\,\mathrm{rad}$，环路就保持在线性范围内。
:::

::: example 设计PLL FM解调器 {#ex-pll-design}
一个$\Delta f = 75\,\mathrm{kHz}$、$W = 15\,\mathrm{kHz}$、中频为$10.7\,\mathrm{MHz}$的FM信号，要用一个一阶PLL解调，其VCO的$K_v/2\pi = 1\,\mathrm{MHz/V}$。(a) 选择环路增益$K$，使环路带宽超过$W$，且峰值相位误差低于$0.15\,\mathrm{rad}$。(b) 求鉴相器增益和峰值输出电压。(c) 环路的3 dB带宽是多少？为什么它比$W$大这么多？
::: solution
(a) 对缓慢变化的$m$，一阶环的相位误差为$\phi_e \approx \phi_i'/K = 2\pi k_fm(t)/K$，峰值为$2\pi\Delta f/K$。要求$2\pi\Delta f/K \le 0.15$，得$K \ge 2\pi\cdot75\times10^3/0.15 = 3.14\times10^6\,\mathrm{s^{-1}}$，即$K/2\pi = 500\,\mathrm{kHz}$。在这个误差下，$\sin(0.15) = 0.1494$，非线性为$0.4\,\%$。

(b) $K_d = K/K_v = (2\pi\cdot5\times10^5)/(2\pi\cdot10^6) = 0.5\,\mathrm{V/rad}$。由[[#eq-pll-fm]]，输出为$v = (2\pi k_f/K_v)m$，其峰值为$\Delta f/(K_v/2\pi) = 75\,\mathrm{kHz}/(1\,\mathrm{MHz/V}) = 75\,\mathrm{mV}$。

(c) 3 dB带宽为$K/2\pi = 500\,\mathrm{kHz}$，是$W$的三十多倍。环路不仅要让消息频率通过；它还必须在输入频率摆动$\pm75\,\mathrm{kHz}$时保持相位误差很小，而对一阶环，这要求增益与频偏成正比。二阶环（或在PLL输出之后加一个低通滤波器）能使噪声带宽变窄，这在[[communication-systems/noise-in-analog-systems]]中的FM门限附近很重要。
:::
:::

::: warning 卡森规则需要的是频偏
卡森规则使用的是**频率**偏移。对相位灵敏度为$k_p$的PM，频偏为$\Delta f = \frac{k_p}{2\pi}\max\lvert m'(t)\rvert$，它取决于消息的**斜率**：携带高频单音的PM信号比同样幅度的低频单音需要更多带宽。用$\beta = k_pA_m$代替$\Delta f/W$，或忘记$\beta$以弧度计，是常见的错误。总是先算出$\Delta f$，再算$B_T = 2(\Delta f + W)$。
:::

::: application 无处不在的锁相环
解调FM的同一种环路是每个**频率合成器**的核心：在VCO与鉴相器之间加一个$N$分频计数器，环路就把VCO锁定在晶体参考频率的$N$倍上，于是手机通过改变$N$来选择信道。PLL在每条串行链路（USB、PCIe、以太网）中恢复比特时钟，由$25\,\mathrm{MHz}$晶体产生处理器的吉赫兹时钟，并在相干数字接收机中跟踪载波相位，其中[[communication-systems/amplitude-modulation]]中的科斯塔斯环就是一个采用改进鉴相器的PLL。手机中的GPS接收机在软件中运行着几十个这样的环路。
:::

## 后续内容

使FM不受幅度噪声影响的恒定包络，与有意多用的带宽相结合，在[[communication-systems/noise-in-analog-systems]]中给出与$\beta^2$成正比的输出SNR——即“FM改善”——直到信号降到门限以下，优势随之崩溃。利用FM噪声频谱形状的预加重也在那里讨论。数字频移键控及其连续相位变体（MSK，GSM中的GMSK）就是以数字消息进行的FM（[[communication-systems/digital-modulation]]），而相移键控则是以数字消息进行的PM。环路动态特性是[[control-systems]]的直接应用，频率合成器则在[[rf-microwave]]中构建。

::: history
约翰·伦肖·卡森（John Renshaw Carson）1922年的论文《调制理论札记》（“Notes on the theory of modulation”）对FM作了数学分析，推导出线状频谱，并得出结论说它相对于AM并不节省带宽——这对窄带FM是正确的。埃德温·霍华德·阿姆斯特朗（Edwin Howard Armstrong）于1933年12月26日获得了四项宽带FM专利，1935年向无线电工程师学会演示了该系统，并于1936年发表了《用频率调制系统减少无线电信令中干扰的方法》。商业FM广播于1941年在美国开始，1945年波段移到$88$–$108\,\mathrm{MHz}$；立体声复用系统于1961年获批。锁相环由亨利·德·贝勒西兹（Henri de Bellescize）于1932年为AM的同步接收而提出，而[[#thm-fm-spectrum]]中的贝塞尔函数公式可以追溯到弗里德里希·贝塞尔（Friedrich Bessel）对行星运动的研究（1824），同样的积分出现在开普勒方程中。
:::

::: summary
- 角度调制保持幅度恒定：$\tilde s = A_ce^{j\phi(t)}$，其中$\phi = k_pm$（PM）或$\phi = 2\pi k_f\int m$（FM）；瞬时频率$f_i = f_c + \phi'/2\pi$。
- 单音FM的调制指数为$\beta = \Delta f/f_m$（以弧度计的峰值相位偏移），线状频谱为$A_c\sum J_n(\beta)\cos(2\pi(f_c + nf_m)t)$；总功率$\tfrac12A_c^2$与$\beta$无关，载波在$\beta = 2.405, 5.520, \dots$处消失。
- 窄带FM（$\beta \ll 1$）是载波加正交DSB，带宽$2W$；宽带FM需要卡森带宽$B_T \approx 2(\Delta f + W)$。
- 直接调频使用VCO（用PLL稳定）；间接调频通过倍频把晶体控制的NBFM信号的频偏放大，并用混频器设定载波。
- 鉴频器（限幅器之后的微分器加包络检波器）或PLL可解调FM；当环路跟踪输入相位时，PLL的VCO控制电压为$(2\pi k_f/K_v)m(t)$。
- 线性化PLL的$H(s) = KF(s)/(s + KF(s))$；一阶环的稳态相位误差为$\Delta\omega/K$，同步带为$\pm K$，而带积分器的二阶环以零稳态误差跟踪频率阶跃。
:::

## 习题

::: exercise 调制指数 {level=1 check="4"}
一个$2\,\mathrm{kHz}$的单音产生$8\,\mathrm{kHz}$的峰值频偏。调制指数$\beta$是多少？
::: solution
$\beta = \Delta f/f_m = 8/2 = 4$。
:::
:::

::: exercise 卡森带宽 {level=1 check="2*(5e3+3e3)"}
一台双向无线电台使用峰值频偏$5\,\mathrm{kHz}$的FM，语音限于$3\,\mathrm{kHz}$。求卡森带宽，以赫兹计。
::: solution
$B_T = 2(5 + 3) = 16\,\mathrm{kHz}$；这类电台使用$25\,\mathrm{kHz}$信道（后来缩窄到$12.5\,\mathrm{kHz}$，频偏$2.5\,\mathrm{kHz}$，卡森带宽$11\,\mathrm{kHz}$）。
:::
:::

::: exercise 瞬时频率 {level=1}
求$s(t) = \cos(2\pi\cdot10^6t + 5\sin(2\pi\cdot10^3t))$的瞬时频率及其最大值与最小值。若这是一个FM信号，消息是什么（可差一个常数）？
::: solution
$f_i = 10^6 + \frac{1}{2\pi}\cdot5\cdot2\pi\cdot10^3\cos(2\pi\cdot10^3t) = 10^6 + 5000\cos(2\pi\cdot10^3t)\,\mathrm{Hz}$，在$995$与$1005\,\mathrm{kHz}$之间。作为FM，$k_fm(t) = 5000\cos(2\pi\cdot10^3t)$：消息是一个$1\,\mathrm{kHz}$的余弦（若作为PM则是正弦）。
:::
:::

::: exercise 载波零点 {level=2 check="2.405*1000"}
校准频偏表的方法是：用$1\,\mathrm{kHz}$单音调制，增大其电平，直到载波第一次消失。此时的峰值频偏是多少赫兹？
::: solution
载波幅度为$A_cJ_0(\beta)$，它第一次为零是在$\beta = 2.405$处。于是$\Delta f = \beta f_m = 2405\,\mathrm{Hz}$。在第二个零点（$\beta = 5.520$）重复，可得第二个校准点$5520\,\mathrm{Hz}$。
:::
:::

::: exercise PM与FM的带宽 {level=2}
把消息$m(t) = \cos(2\pi f_mt)$分别加到(a) $k_f = 10\,\mathrm{kHz/V}$的FM调制器，和(b) $k_p = 2\,\mathrm{rad/V}$的PM调制器上。分别求$f_m = 1\,\mathrm{kHz}$与$f_m = 5\,\mathrm{kHz}$时的$\beta$和卡森带宽。
::: solution
(a) FM：两种情况下都是$\Delta f = 10\,\mathrm{kHz}$。$f_m = 1\,\mathrm{kHz}$：$\beta = 10$，$B_T = 2(10 + 1) = 22\,\mathrm{kHz}$。$f_m = 5\,\mathrm{kHz}$：$\beta = 2$，$B_T = 2(10 + 5) = 30\,\mathrm{kHz}$。

(b) PM：两种情况下都是$\beta = k_p = 2$，且$\Delta f = \beta f_m$。$f_m = 1\,\mathrm{kHz}$：$\Delta f = 2\,\mathrm{kHz}$，$B_T = 2(2 + 1) = 6\,\mathrm{kHz}$。$f_m = 5\,\mathrm{kHz}$：$\Delta f = 10\,\mathrm{kHz}$，$B_T = 30\,\mathrm{kHz}$。PM的带宽与消息频率成正比增长；FM的带宽几乎不变。
:::
:::

::: exercise 倍频 {level=2}
一个$f_1 = 1\,\mathrm{MHz}$、对$1\,\mathrm{kHz}$单音$\beta_1 = 0.1$的NBFM信号，先通过三倍频器，再通过二倍频器，最后与$5\,\mathrm{MHz}$混频（保留差频）。求最终的载波频率、频偏、调制指数以及卡森带宽。
::: solution
初始频偏为$\beta_1f_m = 100\,\mathrm{Hz}$。乘以$3\times2 = 6$得到载波$6\,\mathrm{MHz}$、频偏$600\,\mathrm{Hz}$，$\beta = 0.6$。与$5\,\mathrm{MHz}$混频后得到$1\,\mathrm{MHz}$载波，频偏仍为$600\,\mathrm{Hz}$，$\beta = 0.6$。卡森带宽：$2(600 + 1000) = 3.2\,\mathrm{kHz}$。
:::
:::

::: exercise 有频率偏移的一阶PLL {level=2}
一个$K = 2\pi\times20\times10^3\,\mathrm{s^{-1}}$的一阶PLL锁定到一个频率比VCO自由振荡频率高$3\,\mathrm{kHz}$的输入上。分别在线性模型下和采用精确的正弦鉴相器时求稳态相位误差。它能保持的最大偏移是多少？
::: solution
线性模型：$\phi_e = \Delta\omega/K = (2\pi\cdot3000)/(2\pi\cdot20\,000) = 0.15\,\mathrm{rad}$。精确地，环路稳定在$K\sin\phi_e = \Delta\omega$处，所以$\phi_e = \arcsin(0.15) = 0.1506\,\mathrm{rad}$——几乎相同。同步带为$\lvert\Delta\omega\rvert < K$，即偏移可达$20\,\mathrm{kHz}$；在这一极限处$\phi_e = \pi/2$，鉴相器输出无法再增大。
:::
:::

::: exercise 卡森带宽内的功率 {level=3}
用级数[[#eq-bessel]]计算$\beta = 3$时的$J_0, \dots, J_4$，精确到三位小数，并求$\beta = 3$的单音调制FM信号在卡森带宽内的功率比例。要包含$99\,\%$的功率需要多少对边频？
::: hint
卡森带宽覆盖$\lvert n\rvert \le \beta + 1 = 4$。
:::
::: solution
对级数求和：$J_0(3) = -0.260$，$J_1(3) = 0.339$，$J_2(3) = 0.486$，$J_3(3) = 0.309$，$J_4(3) = 0.132$。$\lvert n\rvert \le 4$以内的比例为$J_0^2 + 2\sum_{n=1}^4J_n^2 = 0.0676 + 2(0.1150 + 0.2362 + 0.0955 + 0.0174) = 0.0676 + 0.9282 = 0.996$。只取三对：$0.0676 + 2(0.1150 + 0.2362 + 0.0955) = 0.961$，不够；所以需要四对才能达到$99\,\%$，恰好就是卡森带宽。
:::
:::

::: exercise 双音FM与互调 {level=3}
一个FM信号由两个单音调制，$\phi(t) = \beta_1\sin(2\pi f_1t) + \beta_2\sin(2\pi f_2t)$。证明其频谱包含对所有整数$n, k$位于$f_c + nf_1 + kf_2$处、幅度为$A_cJ_n(\beta_1)J_k(\beta_2)$的谱线。解释为什么这表明FM是非线性的，并指出线性调制中不会出现的谱线。
::: hint
把复包络写成两个指数之积，并用[[#thm-fm-spectrum]]分别展开。
:::
::: solution
$\tilde s = A_ce^{j\beta_1\sin(2\pi f_1t)}e^{j\beta_2\sin(2\pi f_2t)} = A_c\sum_nJ_n(\beta_1)e^{j2\pi nf_1t}\sum_kJ_k(\beta_2)e^{j2\pi kf_2t} = A_c\sum_{n,k}J_n(\beta_1)J_k(\beta_2)e^{j2\pi(nf_1 + kf_2)t}$。取$\operatorname{Re}\{\tilde se^{j2\pi f_ct}\}$，得到位于$f_c + nf_1 + kf_2$、幅度为$A_cJ_n(\beta_1)J_k(\beta_2)$的谱线。对线性调制（DSB、AM），两个单音之和的频谱将是两个单音频谱之和，谱线只位于$f_c$、$f_c \pm nf_1$（$k = 0$）和$f_c \pm kf_2$（$n = 0$）。$n \ne 0$且$k \ne 0$的交叉乘积谱线，例如$f_c + f_1 - f_2$，是互调项，它们之所以存在，只是因为$e^{j(\phi_1 + \phi_2)} \neq e^{j\phi_1} + e^{j\phi_2}$。它们并不是失真：鉴频器能精确地恢复$\phi'$。
:::
:::

::: exercise 设计二阶PLL {level=3}
二阶PLL [[#eq-pll2]]必须以低于$0.5\,\mathrm{rad}$的峰值相位误差跟踪$\Delta f = 2\,\mathrm{kHz}$的频率阶跃，取$\zeta = 0.707$。(a) 利用[[#eq-pll-step]]的峰值，求最小自然频率$f_n = \omega_n/2\pi$。(b) 取$K = 2\pi\times10^5\,\mathrm{s^{-1}}$，求$\tau_1$与$\tau_2$。(c) 误差需要多长时间才能降到$\Delta\omega/\omega_n$的$1\,\%$以下？
::: hint
对$\zeta = 0.707$，$e^{-\zeta x}\sin(\sqrt{1-\zeta^2}x)/\sqrt{1-\zeta^2}$的最大值约为$0.456$。
:::
::: solution
(a) 峰值误差为$0.456\,\Delta\omega/\omega_n \le 0.5$，所以$\omega_n \ge 0.912\,\Delta\omega = 0.912\cdot2\pi\cdot2000$，$f_n \ge 1.82\,\mathrm{kHz}$。取$f_n = 2\,\mathrm{kHz}$，$\omega_n = 1.257\times10^4\,\mathrm{s^{-1}}$，峰值误差为$0.456\cdot(2\pi\cdot2000)/\omega_n = 0.456\,\mathrm{rad}$。

(b) $\tau_1 = K/\omega_n^2 = 6.283\times10^5/(1.579\times10^8) = 3.98\,\mathrm{ms}$，$\tau_2 = 2\zeta/\omega_n = 1.414/1.257\times10^4 = 112.5\,\mathrm{\mu s}$。

(c) 误差的包络为$e^{-\zeta\omega_nt}/\sqrt{1 - \zeta^2}$（以$\Delta\omega/\omega_n$为单位）；当$\zeta\omega_nt = \ln(100/\sqrt{1 - \zeta^2}) = \ln(141.4) = 4.95$时它降到$0.01$以下，即$t = 4.95/(0.707\cdot1.257\times10^4) = 0.56\,\mathrm{ms}$。
:::
:::
