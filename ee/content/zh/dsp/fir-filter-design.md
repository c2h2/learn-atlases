一台音频接口以$96\,\mathrm{kHz}$录音，却必须交付$48\,\mathrm{kHz}$的文件。在每隔一个样本丢弃一个样本之前，它必须去除$24\,\mathrm{kHz}$以上的一切成分，同时让$20\,\mathrm{kHz}$以下的频带保持不变，误差在百分之几分贝以内，而且不能因为对某些频率的延迟多于另一些频率而使瞬态变得模糊。这项工作由一个具有严格线性相位的**有限冲激响应（FIR）滤波器**完成：一个也许有一百个系数的对称列表。选择这些系数，用尽可能少的抽头满足技术指标，这就是**FIR滤波器设计**，也是本章的主题。

FIR滤波器已在[[dsp/discrete-time-systems]]中作为计算引入。它们的吸引力在于：总是稳定的，可以具有严格的线性相位，并且易于用定点实现。它们的缺点是长度：一个陡峭的滤波器可能需要几百个抽头，而IIR滤波器（[[dsp/iir-filter-design]]）只需十个系数。我们首先把技术指标表述精确，然后对线性相位滤波器进行分类，再讨论三种设计方法：**窗函数法**，包括凯泽的设计公式；**频率采样法**，它使用[[dsp/discrete-fourier-transform]]中的DFT；以及用Parks-McClellan算法进行的**最优等波纹**设计。

## 技术指标 {#sec-spec}

理想低通滤波器在截止频率以下增益为$1$、以上为$0$，它的冲激响应是无限长且非因果的（[[signals-systems/discrete-time-fourier]]）。实际的滤波器用容差图来规定。

::: definition 低通滤波器的容差图 {#def-tolerance}
低通技术指标由**通带边缘频率**$\omega_p$、**阻带边缘频率**$\omega_s > \omega_p$、**通带波纹**$\delta_p$和**阻带波纹**$\delta_s$组成，要求

$$
1 - \delta_p \le \lvert H(e^{j\omega})\rvert \le 1 + \delta_p\quad (0 \le \omega \le \omega_p),\qquad \lvert H(e^{j\omega})\rvert \le \delta_s\quad (\omega_s \le \omega \le \pi).
$$ {#eq-tolerance}

区间$\omega_p < \omega < \omega_s$是**过渡带**，宽度为$\Delta\omega = \omega_s - \omega_p$，在其上没有任何要求。以分贝表示，**通带峰值波纹**为$A_p = 20\log_{10}\frac{1 + \delta_p}{1 - \delta_p}$，**最小阻带衰减**为$A_s = -20\log_{10}\delta_s$。
:::

例如，$\delta_p = 0.01$给出$A_p = 0.17\,\mathrm{dB}$，$\delta_s = 0.001$给出$A_s = 60\,\mathrm{dB}$。技术指标的难度主要由两个数决定：波纹（以分贝计）以及过渡带宽度相对于采样率的大小。FIR滤波器的长度在很好的近似下与以分贝计的衰减成正比，与$\Delta\omega$成反比，每一种设计方法都会证实这一点。

## 线性相位FIR滤波器 {#sec-linear-phase}

由[[dsp/discrete-time-systems#thm-group-delay]]，满足$H(e^{j\omega}) = A(\omega)e^{-j\omega M/2}$（$A$为实函数）的滤波器把每个频率都延迟同样的$M/2$个样本，从而保持波形形状。当系数关于$n = M/2$对称或反对称时，$M$阶（长度$M + 1$）的FIR滤波器就具有这一性质。

::: theorem 四类线性相位FIR滤波器 {#thm-types}
设$h[n]$（$0 \le n \le M$）为实序列，且$h[n] = \pm h[M - n]$。则$H(e^{j\omega}) = e^{-j\omega M/2}\,j^{\,\epsilon}A(\omega)$，其中$A$为实函数，对称的$h$取$\epsilon = 0$，反对称的$h$取$\epsilon = 1$，并且：

| 类型 | 对称性 | $M$ | $A(\omega)$ | 必有的零点 |
|---|---|---|---|---|
| I | 对称 | 偶数 | $\sum_n h[n]\cos(\omega(n - M/2))$ | 无 |
| II | 对称 | 奇数 | $\sum_n h[n]\cos(\omega(n - M/2))$ | $\omega = \pi$（$z = -1$） |
| III | 反对称 | 偶数 | $-\sum_n h[n]\sin(\omega(n - M/2))$ | $\omega = 0$与$\omega = \pi$ |
| IV | 反对称 | 奇数 | $-\sum_n h[n]\sin(\omega(n - M/2))$ | $\omega = 0$（$z = 1$） |

此外，$H(z)$的零点成组出现：若$z_0$是零点，则$1/z_0$、$z_0^*$和$1/z_0^*$也是零点。
:::

::: proof
提出$e^{-j\omega M/2}$，并把第$n$项与第$M - n$项配对，对它们而言$n - M/2$改变符号。对称的$h$，每一对给出$h[n](e^{-j\omega(n - M/2)} + e^{j\omega(n - M/2)}) = 2h[n]\cos(\omega(n - M/2))$，为实数；反对称的$h$，每一对给出$-2jh[n]\sin(\omega(n - M/2))$，即$j$乘以一个实数。（当$M$为偶数时，中间项为$h[M/2]$，若$h$反对称它必须为零。）这就得到了$A$的公式。

必有的零点可以通过在$\omega = 0$或$\pi$处取值得到。对类型II，$M$为奇数，每个$n - M/2$都是$\tfrac12$的奇数倍，所以每一项的$\cos(\pi(n - M/2)) = 0$，$A(\pi) = 0$。对类型III和IV，$\sin(0) = 0$给出$A(0) = 0$；对类型III，$n - M/2$是整数，所以$\sin(\pi(n - M/2)) = 0$，也有$A(\pi) = 0$。

关于零点分布：对称性$h[n] = \pm h[M - n]$等价于$H(z) = \pm z^{-M}H(z^{-1})$。若$H(z_0) = 0$，则$H(1/z_0) = \pm z_0^{-M}H(z_0) = 0$；又由于$h$是实的，零点也成共轭对出现。
:::

这张表是一条设计规则。**高通**或**带阻**滤波器需要在$\omega = \pi$处有增益，所以不能是类型II或III；**微分器**或**希尔伯特变换器**需要因子$j$和直流处的零点，所以是类型III或IV。互为倒数的零点对说明了线性相位FIR滤波器为什么从来不是最小相位的（除非所有零点都在单位圆上）：圆内的每个零点在圆外都有一个伙伴。

::: quiz
设计者需要一个$40$抽头的线性相位高通FIR滤波器。问题出在哪里？
- [ ] 没有问题：任何对称滤波器都可以
- [x] $40$个抽头意味着阶数$M = 39$为奇数；此时对称滤波器是类型II，在$\omega = \pi$处必有零点，而反对称滤波器（类型IV）在直流处必有零点——这对高通没问题，但它附加了$90^\circ$的相移
- [ ] FIR滤波器不能是高通的
- [ ] 线性相位滤波器必须有奇数个抽头
::: solution
抽头数为偶数时，阶数为奇数。对称（类型II）滤波器有$H(-1) = 0$，这会扼杀高通滤波器的通带。类型IV滤波器是可行的，但带有额外的因子$j$，这在频率选择性滤波器中通常是不需要的。标准的解决办法是用$41$个抽头，即类型I。
:::
:::

## 窗函数法 {#sec-window}

最简单的设计从理想响应出发，并使之变为有限长。截止频率为$\omega_c$的理想低通滤波器，延迟$M/2$个样本使其以长度为$M+1$的滤波器的中点为中心，其冲激响应为

$$
h_d[n] = \frac{\sin\big(\omega_c(n - M/2)\big)}{\pi(n - M/2)}\qquad (h_d[M/2] = \omega_c/\pi \text{ 当 } M \text{ 为偶数}).
$$ {#eq-ideal-lp}

其他理想响应都可由它得到：高通滤波器为$\delta[n - M/2] - h_d[n]$（对偶数$M$），带通滤波器是两个低通滤波器之差。

::: definition 窗函数设计 {#def-window-design}
**窗函数法**设计FIR滤波器$h[n] = h_d[n]\,w[n]$，$0 \le n \le M$，其中$h_d$是延迟后的理想冲激响应，$w[n]$是一个**窗函数**，即在$0 \le n \le M$之外为零的对称序列。
:::

由DTFT的乘积性质，所得的频率响应是周期卷积

$$
H(e^{j\omega}) = \frac{1}{2\pi}\int_{-\pi}^{\pi}H_d(e^{j\theta})\,W(e^{j(\omega - \theta)})\,\dd\theta .
$$ {#eq-window-conv}

把理想的“砖墙”与$W$卷积有两个效果，两者都由窗的形状控制。$W$的**主瓣**把不连续点抹成一个过渡带，其宽度大致等于主瓣宽度；当$\omega$移动时，$W$的**旁瓣**滑过边缘，在边缘两侧产生波纹。由于通带波纹和阻带波纹由同样的旁瓣产生，窗函数法给出$\delta_p \approx \delta_s$。矩形窗（直接截断）的主瓣最窄，但旁瓣很高，无论$M$多大都产生约$9\%$的吉布斯过冲。渐缩的窗以主瓣变宽为代价降低旁瓣。

标准的窗函数（$0 \le n \le M$）为

$$
\begin{aligned}
\text{汉宁窗：}\quad& w[n] = 0.5 - 0.5\cos(2\pi n/M),\\
\text{汉明窗：}\quad& w[n] = 0.54 - 0.46\cos(2\pi n/M),\\
\text{布莱克曼窗：}\quad& w[n] = 0.42 - 0.5\cos(2\pi n/M) + 0.08\cos(4\pi n/M).
\end{aligned}
$$

在阶数为$M = 50$和$100$的窗以及用它们设计的低通滤波器上测得的性质如下：

| 窗函数 | 主瓣宽度 | 旁瓣峰值 | 滤波器$A_s$ | 过渡带宽度$\Delta\omega$ |
|---|---|---|---|---|
| 矩形窗 | $4\pi/(M+1)$ | $-13\,\mathrm{dB}$ | $21\,\mathrm{dB}$ | $1.8\pi/M$ |
| 汉宁窗 | $8\pi/M$ | $-31\,\mathrm{dB}$ | $44\,\mathrm{dB}$ | $6.2\pi/M$ |
| 汉明窗 | $8\pi/M$ | $-43\,\mathrm{dB}$ | $53\,\mathrm{dB}$ | $6.6\pi/M$ |
| 布莱克曼窗 | $12\pi/M$ | $-58\,\mathrm{dB}$ | $74\,\mathrm{dB}$ | $11\pi/M$ |

有两个特点很突出。滤波器的衰减只取决于窗的形状，而与$M$无关：更长的滤波器过渡带更窄，但波纹相同。并且滤波器的衰减比窗的旁瓣电平更好，因为波纹是旁瓣在通带上的**积分**。

::: widget plot
f: 20*log10(abs(sum((w/pi)*sinc(w*(k - L))*cos(x*(k - L)), k, 0, 2*L)) + 1e-6); 20*log10(abs(sum((w/pi)*sinc(w*(k - L))*(0.54 - 0.46*cos(pi*k/L))*cos(x*(k - L)), k, 0, 2*L)) + 1e-6)
x: 0, pi
y: -100, 5
sliders: L=20:5:60:1; w=1.571:0.3:2.8:0.01
piticks: true
labels: \text{矩形窗}; \text{汉明窗}
caption: 用矩形窗（蓝）和汉明窗（橙）设计的、阶数为$M = 2L$、截止频率$\omega_c = w$的低通滤波器的幅度（分贝）。增大$L$：过渡带按$1/L$的比例变窄，但阻带的最高波纹对矩形窗始终在$-21\,\mathrm{dB}$附近，对汉明窗始终在$-53\,\mathrm{dB}$附近。滤波器长度换来陡峭度；窗的形状换来衰减。
:::

::: example 一个十一抽头的汉明窗低通滤波器 {#ex-hamming11}
用汉明窗设计一个截止频率为$\omega_c = \pi/4$的$11$抽头（$M = 10$）低通滤波器。列出系数，求出直流增益并将其归一化。
::: solution
取$M/2 = 5$和$\omega_c/\pi = 0.25$，[[#eq-ideal-lp]]给出$h_d[5] = 0.25$，$h_d[5 \pm 1] = \sin(\pi/4)/\pi = 0.22508$，$h_d[5 \pm 2] = 1/(2\pi) = 0.15915$，$h_d[5 \pm 3] = 0.07503$，$h_d[5 \pm 4] = 0$，$h_d[5 \pm 5] = -0.04502$。汉明窗为$w[5] = 1$，$w[4] = w[6] = 0.912$，$w[3] = w[7] = 0.682$，$w[2] = w[8] = 0.398$，$w[1] = w[9] = 0.168$，$w[0] = w[10] = 0.08$。相乘得

$$
h = \{-0.0036,\ 0,\ 0.0299,\ 0.1086,\ 0.2053,\ 0.25,\ 0.2053,\ 0.1086,\ 0.0299,\ 0,\ -0.0036\}.
$$

直流增益为$\sum h[n] = 0.930$（$-0.63\,\mathrm{dB}$）：抽头这么少，加窗后的sinc之和不等于$1$。把每个系数除以$0.930$即可修正。归一化之前，$\omega = \pi/4$处的幅度为$0.503$（$-6\,\mathrm{dB}$，正如窗函数设计在截止频率处所预期的那样，响应在那里通过一半的高度），$\pi/2$处为$-29.7\,\mathrm{dB}$，$\pi$附近约为$-48$到$-50\,\mathrm{dB}$。过渡带宽度$6.6\pi/10 = 0.66\pi$非常宽；这只是一个滤波器的雏形，而不是一个陡峭的滤波器。
:::
:::

### 凯泽窗

固定的窗函数只提供少数几种衰减水平。詹姆斯·凯泽（James Kaiser）的窗有一个形状参数$\beta$，能连续地在主瓣宽度与旁瓣电平之间权衡：

$$
w[n] = \frac{I_0\Big(\beta\sqrt{1 - \big((n - M/2)/(M/2)\big)^2}\Big)}{I_0(\beta)},\qquad 0 \le n \le M,
$$ {#eq-kaiser}

其中$I_0$是第一类零阶修正贝塞尔函数，$I_0(x) = \sum_{k\ge0}\big((x/2)^k/k!\big)^2$。$\beta = 0$时它是矩形窗；$\beta \approx 5$时它与汉明窗相似。凯泽找到了直接由技术指标给出$\beta$和$M$的经验公式。

::: algorithm 凯泽窗设计 {#alg-kaiser}
给定$\omega_p$、$\omega_s$和$\delta = \min(\delta_p, \delta_s)$：

1. $A = -20\log_{10}\delta$，$\Delta\omega = \omega_s - \omega_p$。
2. 当$A > 50$时$\beta = 0.1102(A - 8.7)$；当$21 \le A \le 50$时$\beta = 0.5842(A - 21)^{0.4} + 0.07886(A - 21)$；当$A < 21$时$\beta = 0$。
3. $M = \left\lceil\dfrac{A - 8}{2.285\,\Delta\omega}\right\rceil$。
4. $h[n] = h_d[n]\,w[n]$，其中$\omega_c = (\omega_p + \omega_s)/2$，$w$由[[#eq-kaiser]]给出。
5. 检查响应；若未满足技术指标，稍微增大$M$（或$A$）并重复。
:::

::: example 一个凯泽窗设计 {#ex-kaiser}
设计一个$\omega_p = 0.4\pi$、$\omega_s = 0.6\pi$、$\delta_p = \delta_s = 0.001$的低通滤波器。把它的长度与汉明窗和布莱克曼窗设计比较。
::: solution
$A = 60\,\mathrm{dB}$，$\Delta\omega = 0.2\pi$。于是$\beta = 0.1102(60 - 8.7) = 5.653$，$M = \lceil52/(2.285\times0.2\pi)\rceil = \lceil36.2\rceil = 37$，$\omega_c = 0.5\pi$。下面的标准库程序执行[[#alg-kaiser]]，并测量通带和阻带中的峰值误差。

```python
import math

def i0(x):
    """Modified Bessel function I0 by its power series."""
    s = term = 1.0
    k = 0
    while term > 1e-12 * s:
        k += 1
        term *= (x / (2 * k)) ** 2
        s += term
    return s

def kaiser_lowpass(wp, ws, A, M=None):
    """Kaiser-window low-pass: edges in rad/sample, attenuation A in dB."""
    if A > 50:
        beta = 0.1102 * (A - 8.7)
    elif A >= 21:
        beta = 0.5842 * (A - 21) ** 0.4 + 0.07886 * (A - 21)
    else:
        beta = 0.0
    if M is None:                                     # filter order
        M = math.ceil((A - 8) / (2.285 * (ws - wp)))
    wc, a = (wp + ws) / 2, M / 2
    h = []
    for n in range(M + 1):
        ideal = wc / math.pi if n == a else math.sin(wc * (n - a)) / (math.pi * (n - a))
        h.append(ideal * i0(beta * math.sqrt(1 - ((n - a) / a) ** 2)) / i0(beta))
    return h, beta

def amplitude(h, w):
    a = (len(h) - 1) / 2
    return sum(hn * math.cos(w * (n - a)) for n, hn in enumerate(h))

def peak_errors(h, wp, ws, K=2000):
    dp = max(abs(amplitude(h, wp * i / K) - 1) for i in range(K + 1))
    ds = max(abs(amplitude(h, ws + (math.pi - ws) * i / K)) for i in range(K + 1))
    return dp, ds

for A, M in ((60, None), (61, None), (61, 38)):
    h, beta = kaiser_lowpass(0.4 * math.pi, 0.6 * math.pi, A, M)
    dp, ds = peak_errors(h, 0.4 * math.pi, 0.6 * math.pi)
    print(A, len(h) - 1, round(beta, 3), round(dp, 5), round(ds, 5))
```

```text
60 37 5.653 0.00113 0.00096
61 37 5.763 0.00101 0.00092
61 38 5.763 0.00099 0.00099
```

第一个设计略微未达到通带指标（$\delta_p = 0.00113$，$58.9\,\mathrm{dB}$），凯泽的经验公式有时会这样。按$A = 61\,\mathrm{dB}$设计并取$M = 38$，两项指标都满足：$39$个抽头。

汉明窗只给出$53\,\mathrm{dB}$，所以无论多长都不能满足该指标。布莱克曼窗给出$74\,\mathrm{dB}$，但需要$11\pi/M \le 0.2\pi$，即$M \ge 55$：$56$个抽头，比凯泽窗设计多，因为它的衰减超出了需要。凯泽窗可调的$\beta$恰好只花费所需要的衰减。
:::
:::

::: warning 窗函数法的边缘不是技术指标的边缘
在窗函数设计中，名义截止频率$\omega_c$处的响应约为$\tfrac12$（$-6\,\mathrm{dB}$），而不是$-3\,\mathrm{dB}$，过渡带在$\omega_c$两侧各延伸约$\Delta\omega/2$。应把$\omega_c$放在$\omega_p$与$\omega_s$的正中间，而不是放在$\omega_p$处。然后一定要对照容差图检查所设计的响应：表格和公式都是近似，一个在通带中“几乎”正确的设计可能差零点几分贝而不合格。
:::

## 频率采样法 {#sec-frequency-sampling}

第二种方法通过DFT来规定滤波器。由[[dsp/discrete-fourier-transform#thm-sampling-dtft]]，长度为$N$的滤波器由其频率响应在$\omega_k = 2\pi k/N$处的$N$个样本确定；在样本之间，响应平滑地插值。为得到线性相位，取样本为$H[k] = A_ke^{-j2\pi k\alpha/N}$，其中$\alpha = (N - 1)/2$，幅度$A_k$为实数且$A_{N-k} = A_k$。对类型I（$N$为奇数），逆DFT化为

$$
h[n] = \frac1N\Big[A_0 + 2\sum_{k=1}^{(N-1)/2}A_k\cos\big(2\pi k(n - \alpha)/N\big)\Big],\qquad 0 \le n \le N - 1.
$$ {#eq-freq-sampling}

滤波器的响应在每个频点上恰好等于$A_k$。把通带中的样本设为$1$、阻带中的设为$0$，所得响应在样本之间有很大的波纹，原因与截断相同：一个突变的阶跃。补救办法是保留一两个取中间值的**过渡样本**，其值的选择使阻带波纹最小。

::: example 带一个过渡样本的频率采样 {#ex-freq-sampling}
用频率采样法设计一个$15$抽头低通滤波器，取$A_0 = A_1 = A_2 = 1$，$A_4 = \dots = A_7 = 0$。比较$A_3 = 0$与优化的过渡值$A_3 = T$。
::: solution
$N = 15$时频点为$2\pi k/15$，所以通带样本覆盖$0 \le \omega \le 0.267\pi$。用[[#eq-freq-sampling]]并取$A_3 = 0$，系数为

$$
h = \{0.0581, 0, -0.0667, -0.0777, 0, 0.1419, 0.2777, 0.3333, 0.2777, 0.1419, 0, -0.0777, -0.0667, 0, 0.0581\},
$$

在细网格上计算的响应，其阻带（$\omega \ge 2\pi\cdot3/15 = 0.4\pi$）的峰值波纹为$-15.1\,\mathrm{dB}$，通带波纹约为$0.10$。以$0.001$为步长搜索$T$，使下一个频点以外（$\omega \ge 2\pi\cdot4/15$）的峰值波纹最小，得$T = 0.41$，阻带波纹为$-41.2\,\mathrm{dB}$，通带波纹为$0.043$。一个过渡样本换来了约$26\,\mathrm{dB}$的衰减，代价是过渡带宽度从$2\pi/15$加倍到$4\pi/15$。用两个过渡样本，可以达到$60$到$70\,\mathrm{dB}$的衰减。
:::
:::

当所期望的响应不规则时（例如由一组频率上实测的增益所定义的均衡器），频率采样法很有吸引力；对某些长度，它还可以非常廉价地实现为一个梳状滤波器后接一组谐振器，每个非零样本对应一个谐振器。

## 最优等波纹设计 {#sec-equiripple}

窗函数法和频率采样法都没有最好地利用滤波器的自由度。窗函数设计的最大波纹紧挨着过渡带，而远离过渡带的波纹要小得多：滤波器在阻带的大部分区域都好于所需。**最优**设计把误差均匀地分布开。

对类型I滤波器，$A(\omega) = \sum_{m=0}^{L}c_m\cos(m\omega)$（$L = M/2$）是$\cos\omega$的$L$次多项式。给定期望响应$D(\omega)$（通带中为$1$，阻带中为$0$）和正的权函数$W(\omega)$（例如通带中为$1$，阻带中为$\delta_p/\delta_s$，使单个加权误差能同时代表两种波纹），**极小化极大**问题就是选择$c_0, \dots, c_L$使

$$
\lVert E\rVert_\infty = \max_{\omega\in F}\lvert W(\omega)\big(A(\omega) - D(\omega)\big)\rvert
$$

最小，其中$F$是通带与阻带的并集。

::: theorem 交错定理 {#thm-alternation}
$A(\omega) = \sum_{m=0}^{L}c_m\cos(m\omega)$是闭集$F$上以$W$为权的$D$的唯一极小化极大逼近，当且仅当加权误差$E(\omega)$在$F$中至少$L + 2$个频率$\omega_1 < \omega_2 < \dots < \omega_{L+2}$处以交替的符号达到其最大模$\lVert E\rVert_\infty$。
:::

其证明就是多项式逼近的切比雪夫交错定理（见数值分析教材，或Oppenheim与Schafer的§7.7）。它的推论是**等波纹**形状：最优滤波器在整个通带内有等高的波纹，在整个阻带内也有等高的波纹，只是高度不同，由权函数决定。

**Parks-McClellan算法**用**雷米兹交换**求最优解：猜测$L + 2$个极值频率；对系数和波纹$\delta$求解$L + 2$个线性方程$W(\omega_i)(A(\omega_i) - D(\omega_i)) = (-1)^i\delta$；在密集网格上找出所得误差的实际极值点；用它们替换猜测值；重复直到极值点集不再改变。它在几次迭代内收敛，每个滤波器设计软件包都实现了它（`remez`或`firpm`）。

一个有用的所需阶数估计式来自凯泽：

$$
M \approx \frac{-10\log_{10}(\delta_p\delta_s) - 13}{2.324\,\Delta\omega}.
$$ {#eq-pm-order}

对[[#ex-kaiser]]的技术指标，$-10\log_{10}(10^{-6}) = 60$，$M \approx 47/(2.324\times0.2\pi) = 32.2$，所以约$33$阶（34个抽头）的等波纹滤波器就能满足凯泽窗需要$38$阶才能满足的技术指标。当$\delta_p$与$\delta_s$不同时节省更多：窗函数法必须在两个频带中都满足两者中较小的那个，而等波纹设计利用权函数使每个频带恰好具有自己的波纹。

::: quiz
一个等波纹低通设计的$\delta_p = 0.01$，$\delta_s = 0.001$，过渡带宽度为$0.05\pi$。[[#eq-pm-order]]预测的阶数大约是多少？
- [ ] 约$50$
- [x] 约$100$
- [ ] 约$200$
- [ ] 约$25$
::: solution
$-10\log_{10}(10^{-5}) - 13 = 37$，而$2.324\times0.05\pi = 0.365$，所以$M \approx 101$。过渡带宽度减半，阶数加倍。
:::
:::

::: example 为抽取滤波器选择方法 {#ex-design-choice}
引言中$96 \to 48\,\mathrm{kHz}$的转换器需要通带边缘$20\,\mathrm{kHz}$、阻带边缘$24\,\mathrm{kHz}$、通带波纹$\delta_p = 0.001$（$0.017\,\mathrm{dB}$）和阻带衰减$80\,\mathrm{dB}$（$\delta_s = 10^{-4}$）。分别估计凯泽窗设计和等波纹设计的长度，以及延迟。
::: solution
在$f_s = 96\,\mathrm{kHz}$下，$\omega_p = 2\pi\cdot20/96 = 0.4167\pi$，$\omega_s = 2\pi\cdot24/96 = 0.5\pi$，所以$\Delta\omega = 0.0833\pi = 0.2618$。凯泽窗：必须达到$\delta = \min(\delta_p, \delta_s) = 10^{-4}$，$A = 80\,\mathrm{dB}$，所以$M = (80 - 8)/(2.285\times0.2618) = 120.4$，阶数为$121$，检查后可能还要稍多一点。等波纹：$-10\log_{10}(10^{-7}) - 13 = 57$，$M \approx 57/(2.324\times0.2618) = 93.7$，约为$94$。等波纹滤波器约短$22\%$。其延迟为$47$个样本，即$0.49\,\mathrm{ms}$。（由于只保留每隔一个的输出样本，多相实现只需计算一半的输出，见[[dsp/multirate-processing]]；又由于$\omega_s = \pi/2$，这几乎是一个半带滤波器，其中几乎每隔一个系数就是零。）
:::
:::

::: application 线性相位在重要之处
在波形形状承载信息的场合，线性相位FIR滤波器占主导地位。数字音频采样率转换器和过采样DAC滤波器使用数百个抽头的FIR滤波器，以免瞬态被模糊。数据接收机使用FIR脉冲成形滤波器和匹配滤波器（升余弦滤波器，[[communication-systems/baseband-transmission]]），因为群延迟的变化会造成码间干扰。图像处理用短的二维FIR核进行模糊和边缘检测，因为非线性相位会使边缘在不同方向上移动不同的量。在波形形状无关紧要而代价重要的地方——交流声滤波器、单音检测器——IIR滤波器通常是更好的选择。
:::

::: history
对傅里叶级数加窗以减弱吉布斯现象，可以追溯到费耶尔（Fejér）的平均法（1900）和兰乔斯（Lanczos）的σ因子。理查德·汉明（Richard Hamming）和尤利乌斯·冯·汉（Julius von Hann）的名字被赋予了布莱克曼（Blackman）和图基（Tukey）（1958）在谱分析中使用的升余弦窗，而贝尔实验室的詹姆斯·凯泽（James Kaiser）于1974年提出了贝塞尔函数窗及其设计公式。频率采样设计由劳伦斯·拉比纳（Lawrence Rabiner）、伯纳德·戈尔德（Bernard Gold）和C·A·麦戈尼格尔（C. A. McGonegal）在1970年前后发展起来。1972年，莱斯大学的托马斯·帕克斯（Thomas Parks）和詹姆斯·麦克莱伦（James McClellan）把雷米兹交换算法（叶夫根尼·雷米兹（Evgeny Remez），1934）与切比雪夫交错定理结合起来设计最优等波纹滤波器；他们与拉比纳一起于1973年发表的程序成为标准的FIR设计工具。
:::

## 后续内容

这里设计的FIR滤波器在[[dsp/filter-structures]]中实现，那里将讨论系数量化以及使乘法次数减半的对称结构。长FIR滤波器可以用快速卷积（[[dsp/discrete-fourier-transform]]）高效地实现，在采样率改变时则用多相分解（[[dsp/multirate-processing]]）。窗函数本身将在[[dsp/spectral-analysis]]中再次出现，那里主瓣宽度与旁瓣电平之间同样的权衡支配着频率分辨率和泄漏。

::: summary
- 滤波器技术指标给出频带边缘和波纹；FIR长度与以分贝计的衰减成正比增长，与过渡带宽度成反比。
- 对称或反对称的FIR滤波器具有严格的线性相位；四种类型的区别在于$\omega = 0$和$\pi$处必有的零点，它们决定了每种类型能实现哪些滤波器。
- 窗函数法把理想冲激响应乘以一个窗；窗的主瓣决定过渡带宽度，旁瓣决定波纹，而波纹在两个频带中相同且与长度无关。
- 矩形窗、汉宁窗、汉明窗和布莱克曼窗分别给出约$21$、$44$、$53$和$74\,\mathrm{dB}$；凯泽窗的$\beta$和凯泽关于$M$的公式可以匹配任何衰减。
- 频率采样法规定滤波器的DFT；过渡样本能大大减小波纹。
- 最优等波纹滤波器（Parks-McClellan）满足交错定理，所需抽头最少，尤其当通带波纹与阻带波纹不同时。
- 一定要对照技术指标检查所设计的响应：设计公式都是近似。
:::

## 习题

::: exercise 以分贝表示波纹 {level=1 check="60"}
把$\delta_s = 0.001$换算为阻带衰减，把$\delta_p = 0.01$换算为通带峰-峰波纹，均以分贝表示。（填写阻带衰减。）
::: solution
$A_s = -20\log_{10}0.001 = 60\,\mathrm{dB}$。$A_p = 20\log_{10}(1.01/0.99) = 0.174\,\mathrm{dB}$。
:::
:::

::: exercise 哪一类？ {level=1}
把$h = \{1, 2, 2, 1\}$和$h = \{1, 0, -1\}$按线性相位类型分类，给出它们的群延迟，并说明每个能否用作高通滤波器。
::: solution
$\{1, 2, 2, 1\}$：对称，$M = 3$为奇数，类型II，延迟$1.5$个样本；$H(-1) = 1 - 2 + 2 - 1 = 0$，所以它不能是高通的。$\{1, 0, -1\}$：反对称，$M = 2$，类型III，延迟$1$；在$\omega = 0$和$\pi$处有零点（$H(z) = 1 - z^{-2}$），所以它只能是带通的，不能是高通的。
:::
:::

::: exercise 理想高通滤波器 {level=1}
写出截止频率为$\omega_c$、延迟$M/2$个样本（$M$为偶数）的理想高通滤波器的冲激响应，及其在$n = M/2$处的值。
::: solution
$h_d[n] = \delta[n - M/2] - \dfrac{\sin(\omega_c(n - M/2))}{\pi(n - M/2)}$，其中$h_d[M/2] = 1 - \omega_c/\pi$。它是“全通减去低通”。
:::
:::

::: exercise 汉明窗的长度 {level=2 check="132"}
一个低通滤波器需要$50\,\mathrm{dB}$的衰减和$0.05\pi$的过渡带宽度。应使用哪种固定窗？表格给出的阶数$M$是多少？
::: solution
汉宁窗只给出$44\,\mathrm{dB}$；汉明窗给出$53\,\mathrm{dB}$，足够。其过渡带宽度为$6.6\pi/M \le 0.05\pi$，所以$M \ge 132$（$133$个抽头）。
:::
:::

::: exercise 凯泽窗参数 {level=2 check="45"}
对$A = 40\,\mathrm{dB}$和$\Delta\omega = 0.1\pi$，由[[#alg-kaiser]]求$\beta$和阶数$M$。（填写$M$。）
::: solution
$21 \le A \le 50$：$\beta = 0.5842\times19^{0.4} + 0.07886\times19 = 1.897 + 1.498 = 3.395$。$M = \lceil32/(2.285\times0.1\pi)\rceil = \lceil44.6\rceil = 45$。
:::
:::

::: exercise 等波纹阶数 {level=2 check="51"}
用[[#eq-pm-order]]估计$\delta_p = 0.01$、$\delta_s = 0.001$、$\Delta\omega = 0.1\pi$的等波纹滤波器的阶数，向上取整。
::: solution
$M \approx (50 - 13)/(2.324\times0.1\pi) = 37/0.730 = 50.7$，所以$M = 51$。凯泽窗需要在两个频带中都达到$A = 60\,\mathrm{dB}$：$M = 52/(2.285\times0.1\pi) = 72.4$，约长$40\%$。
:::
:::

::: exercise 一个很小的频率采样滤波器 {level=2 check="3/7"}
用频率采样法设计一个$7$抽头滤波器，取$A_0 = A_1 = 1$，$A_2 = A_3 = 0$。给出全部系数，并填写$h[3]$。
::: solution
由[[#eq-freq-sampling]]，$N = 7$，$\alpha = 3$：$h[n] = \frac17\big(1 + 2\cos(2\pi(n - 3)/7)\big)$，得$h = \{-0.1146, 0.0793, 0.3210, 0.4286, 0.3210, 0.0793, -0.1146\}$，其中$h[3] = 3/7$。验证：$\sum h = A_0 = 1$，即直流增益。
:::
:::

::: exercise 类型II必有的零点 {level=3}
直接由$H(z) = z^{-M}H(z^{-1})$证明奇数阶对称滤波器满足$H(-1) = 0$，并推出任何阶数的反对称滤波器都满足$H(1) = 0$。
::: solution
令$z = -1$：对奇数$M$，$H(-1) = (-1)^{-M}H(-1) = -H(-1)$，所以$H(-1) = 0$。对反对称的$h$，$H(z) = -z^{-M}H(z^{-1})$；在$z = 1$处，$H(1) = -H(1)$，所以$H(1) = 0$。（在$z = -1$处，反对称滤波器给出$H(-1) = -(-1)^MH(-1)$，当$M$为偶数时它迫使出现零点：类型III。）
:::
:::

::: exercise 一个带通设计 {level=3}
设计（给出$h_d[n]$、窗函数和阶数）一个通过$0.3\pi$到$0.5\pi$的线性相位带通滤波器，两侧过渡带宽度均为$0.1\pi$，衰减至少$50\,\mathrm{dB}$。解释为什么结果具有与低通汉明窗设计相同的衰减。
::: hint
带通滤波器是两个低通滤波器之差；把每个截止频率放在其过渡带的中间。
:::
::: solution
截止频率$\omega_1 = 0.25\pi$和$\omega_2 = 0.55\pi$（分别位于过渡带$0.2\pi$–$0.3\pi$和$0.5\pi$–$0.6\pi$的中间）。延迟$M/2$的理想响应：$h_d[n] = \dfrac{\sin(\omega_2(n - M/2)) - \sin(\omega_1(n - M/2))}{\pi(n - M/2)}$，其中$h_d[M/2] = (\omega_2 - \omega_1)/\pi = 0.3$。汉明窗（$53\,\mathrm{dB}$），由$6.6\pi/M \le 0.1\pi$得$M = 66$（类型I，$67$个抽头）。由[[#eq-window-conv]]，理想带通响应的每个边缘都被同样的窗频谱抹开，所以在每个边缘附近，误差就是用同一窗函数设计的低通滤波器的误差；只要两个边缘之间的距离大于主瓣宽度（$8\pi/66 = 0.12\pi$，小于$0.2\pi$的通带），两个边缘产生的波纹只是微弱地叠加，衰减保持在约$53\,\mathrm{dB}$。使用前要进行数值验证。
:::
:::
