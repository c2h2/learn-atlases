数字信号接收机不需要重现它收到的波形。它只需对每个符号回答一个问题：**发送的是$M$个可能信号中的哪一个？**噪声使答案不确定，于是这个问题变成一个统计判决问题，而它有一个精确的最优解。对加性高斯白噪声，这个解非常简单。把接收信号与每个基函数作相关（或者等价地，让它通过**匹配滤波器**再采样），在[[communication-systems/digital-modulation]]的信号空间中标出所得的点，然后选择最近的星座点。其余的一切——每种调制的差错概率、给定误比特率所需的$E_b/N_0$、相干与非相干接收机的比较——都由该空间中的距离和高斯尾函数$Q$得出。

本课从基本原理出发推导这种接收机。我们证明投影到信号空间不损失任何东西，最大后验与最大似然准则归结为门限和最小距离，并且两个信号之间的差错概率为$Q(d/\sqrt{2N_0})$。由这一个公式，我们计算BPSK、QPSK、M-PSK、QAM和FSK的误比特率与误符号率，给出非相干接收机的结果，并说明这些数字如何进入链路设计。匹配滤波器本身已在[[random-signals/optimal-filtering]]中作为使输出SNR最大的滤波器推导过；在这里它作为最优判决规则的一部分再次出现。

## 检测问题 {#sec-problem}

在一个符号间隔$[0, T)$内，发送机以**先验概率**$\pi_m$（通常为$1/M$）发送$M$个已知信号之一$s_m(t)$。接收机观测到

$$
r(t) = s_m(t) + w(t), \qquad 0 \le t < T ,
$$ {#eq-awgn-model}

其中$w(t)$是双边功率谱密度为$N_0/2$、与信号独立的白高斯噪声（[[communication-systems/signals-spectra-channels#def-awgn]]中的AWGN信道）。我们假设定时完美，对相干检测还假设载波相位已知；不存在码间干扰（如奈奎斯特脉冲所允许的那样，每个符号单独检测）。**检测器**把每个接收波形映射为一个判决$\hat m$。质量的度量是**误符号概率**$P_s = \Prob(\hat m \ne m)$，或误比特概率$P_b$。

### 从波形到矢量

信号位于以$\phi_1, \dots, \phi_N$为标准正交基的$N$维空间中。接收机计算投影

$$
r_i = \int_0^Tr(t)\,\phi_i(t)\,\dd t = s_{mi} + w_i, \qquad i = 1, \dots, N ,
$$ {#eq-projection}

它们构成**接收矢量**$\mathbf r = \mathbf s_m + \mathbf w$。计算它们的装置是一组$N$个相关器，或者等价地，冲激响应为$\phi_i(T - t)$、在$t = T$采样的$N$个滤波器（即[[random-signals/optimal-filtering]]中的匹配滤波器）。

::: theorem AWGN的充分统计量 {#thm-sufficient}
噪声分量$w_i = \int_0^Tw(t)\phi_i(t)\,\dd t$是零均值、方差为$N_0/2$的独立高斯随机变量。$r(t)$在信号空间之外的部分$r(t) - \sum_ir_i\phi_i(t)$与$\mathbf r$以及所发送的符号都独立。因此$\mathbf r$是**充分统计量**：最优判决可以仅基于$\mathbf r$作出。
:::

::: proof
每个$w_i$都是高斯过程的线性泛函，因而是高斯的，且$\E[w_i] = 0$。利用$\E[w(t)w(u)] = \frac{N_0}{2}\delta(t - u)$，

$$
\E[w_iw_j] = \int_0^T\!\!\int_0^T\phi_i(t)\phi_j(u)\,\frac{N_0}{2}\delta(t - u)\,\dd t\,\dd u = \frac{N_0}{2}\int_0^T\phi_i(t)\phi_j(t)\,\dd t = \frac{N_0}{2}\delta_{ij} .
$$

不相关的联合高斯变量是独立的。剩余部分$w'(t) = w(t) - \sum_iw_i\phi_i(t)$不含信号（信号完全位于各$\phi_i$张成的空间中），且$\E[w'(t)w_j] = \frac{N_0}{2}\phi_j(t) - \frac{N_0}{2}\phi_j(t) = 0$，所以它与每个$w_j$不相关，又因为是联合高斯的，所以与之独立。因此，无论是直接地还是通过$\mathbf r$，它都不携带关于发送哪个信号的任何信息，可以丢弃。
:::

这是决定性的简化。一个关于随机波形的问题变成了一个关于$\R^N$中随机点的问题：一个星座点加上一团在每个方向上方差都为$N_0/2$的球对称高斯云。噪声在每个方向上都相同，所以只有距离才有意义。

## 最优判决规则 {#sec-decision}

::: theorem MAP检测与ML检测 {#thm-map}
使差错概率最小的判决规则是**最大后验**（MAP）准则：选择使$\Prob(s_m \mid \mathbf r)$最大的$m$，等价地

$$
\hat m = \arg\max_m\ \pi_m\,f(\mathbf r \mid s_m) .
$$ {#eq-map}

对等概信号，这就是**最大似然**（ML）准则$\hat m = \arg\max_mf(\mathbf r \mid s_m)$。在AWGN中，ML准则就是**最小距离**准则

$$
\hat m = \arg\min_m\ \lVert\mathbf r - \mathbf s_m\rVert^2 = \arg\max_m\Big(\mathbf r\cdot\mathbf s_m - \frac{E_m}{2}\Big) ,
$$ {#eq-min-distance}

而MAP准则为$\hat m = \arg\max_m\big(\mathbf r\cdot\mathbf s_m - \frac{E_m}{2} + \frac{N_0}{2}\ln\pi_m\big)$。
:::

::: proof
正确判决的概率为$\int\Prob(\text{正确} \mid \mathbf r)f(\mathbf r)\,\dd\mathbf r$，而对每个观测到的$\mathbf r$，判决$\hat m$正确的条件概率就是后验概率$\Prob(s_{\hat m} \mid \mathbf r)$。对每个$\mathbf r$都选择最大的后验概率，就逐点地使被积函数最大，从而使积分最大。由贝叶斯定理，$\Prob(s_m \mid \mathbf r) = \pi_mf(\mathbf r \mid s_m)/f(\mathbf r)$，而$f(\mathbf r)$与$m$无关，于是得到[[#eq-map]]。

由[[#thm-sufficient]]，给定$s_m$时矢量$\mathbf r$是均值为$\mathbf s_m$、协方差为$\frac{N_0}{2}\mathbf I$的高斯矢量：

$$
f(\mathbf r \mid s_m) = (\pi N_0)^{-N/2}\exp\Big(-\frac{\lVert\mathbf r - \mathbf s_m\rVert^2}{N_0}\Big) .
$$

使之最大就是使$\lVert\mathbf r - \mathbf s_m\rVert^2 = \lVert\mathbf r\rVert^2 - 2\mathbf r\cdot\mathbf s_m + E_m$最小，而$\lVert\mathbf r\rVert^2$对所有$m$都相同。有先验概率时，对$\pi_mf(\mathbf r \mid s_m)$取对数，去掉公共项，再乘以$N_0/2$即可。
:::

该规则把信号空间划分为**判决区域**，每个信号一个：$\mathbf s_m$的区域是比其他任何信号点都更靠近$\mathbf s_m$的点的集合。对等概信号，边界是相邻点之间的垂直平分线（**沃罗诺伊**划分）。[[#eq-min-distance]]的第二种形式表明，接收机只需要相关值$\mathbf r\cdot\mathbf s_m = \int r(t)s_m(t)\,\dd t$，再用半个能量加以修正；对于恒定能量的星座（PSK、FSK），连这个修正也不需要。

::: quiz
一台接收机的相关器使用参考波形$2\phi_i(t)$而不是$\phi_i(t)$，判决门限也相应缩放。它的差错概率与正确归一化的接收机相比如何？
- [x] 相同
- [ ] 更低，因为信号分量加倍了
- [ ] 更高，因为噪声方差变为四倍
- [ ] 取决于调制方式
::: solution
缩放参考波形使每个投影的信号部分乘以$2$，噪声部分也乘以$2$（其方差乘以$4$）。距离与噪声标准差之比——这是进入$Q(d/2\sigma)$的唯一的量——不变。只有对信号和噪声区别对待的操作——例如在正确的区间上积分、与脉冲形状匹配——才会影响性能。
:::
:::

::: warning 单边与双边噪声密度
本课中噪声的双边密度为$N_0/2$，所以每个投影的方差为$\sigma^2 = N_0/2$，所有差错公式都用这个$N_0$（单边密度，对热噪声为$kT_{\mathrm{sys}}$）以$E_b/N_0$写出。有些教材用$\eta$或$N_0$表示**双边**密度；采用那种约定时，下面公式中的每个$E_b/N_0$都相差因子二，即$3\,\mathrm{dB}$。“BPSK在$P_b = 10^{-5}$时需要$9.6\,\mathrm{dB}$”这个基准能告诉你一个来源用的是哪种约定。
:::

## 二进制信令 {#sec-binary}

::: theorem 两个信号的差错概率 {#thm-binary-pe}
AWGN中相距$d = \lVert\mathbf s_1 - \mathbf s_2\rVert$的两个等概信号，用ML准则检测时，其差错概率为

$$
P_e = Q\Big(\frac{d}{2\sigma}\Big) = Q\Big(\frac{d}{\sqrt{2N_0}}\Big) = Q\Big(\sqrt{\frac{d^2}{2N_0}}\Big) ,
$$ {#eq-binary-pe}

其中$Q(x) = \frac{1}{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}\,\dd u$是高斯尾概率。
:::

::: proof
判决边界是从$\mathbf s_1$到$\mathbf s_2$的线段的垂直平分线。设发送的是$\mathbf s_1$。当$\mathbf r = \mathbf s_1 + \mathbf w$落在平分线的另一侧时发生差错，即当$\mathbf w$沿单位矢量$\mathbf u = (\mathbf s_2 - \mathbf s_1)/d$的分量超过$d/2$时。由于噪声是球对称的，无论$\mathbf u$的方向如何，$\mathbf w\cdot\mathbf u$都是均值为$0$、方差为$\sigma^2 = N_0/2$的高斯变量。所以$P_e = \Prob(\mathbf w\cdot\mathbf u > d/2) = Q(d/(2\sigma))$，由对称性，发送$\mathbf s_2$时同样成立。代入$\sigma = \sqrt{N_0/2}$得$d/(2\sigma) = d/\sqrt{2N_0}$。
:::

只有距离才重要，而不是信号的形状。利用[[communication-systems/digital-modulation]]中的距离平方：

| 二进制方案 | $d^2$ | $P_b$ |
|---|---|---|
| BPSK（反极性） | $4E_b$ | $Q\big(\sqrt{2E_b/N_0}\big)$ |
| 相干正交FSK | $2E_b$ | $Q\big(\sqrt{E_b/N_0}\big)$ |
| OOK（平均能量$E_b$） | $2E_b$ | $Q\big(\sqrt{E_b/N_0}\big)$ |

BPSK的结果是数字通信的基准：$P_b = 10^{-5}$要求$Q(x) = 10^{-5}$，$x = 4.265$，所以$E_b/N_0 = x^2/2 = 9.09$，即$9.6\,\mathrm{dB}$。相干FSK与OOK需要两倍的能量，即$12.6\,\mathrm{dB}$。由于$x$很大时$Q(x) \approx e^{-x^2/2}/(x\sqrt{2\pi})$，差错概率随$E_b/N_0$大致按指数下降：在高SNR下，每增加一分贝都使误码率降低一个很大的因子。

::: widget plot
f: log10(0.5*(1 - erf(sqrt(10^(x/10))))); log10(0.5*(1 - erf(sqrt(10^(x/10)/2)))); log10(0.5*exp(-10^(x/10)/2)); log10(0.375*(1 - erf(sqrt(0.4*10^(x/10)))))
x: 0, 16
y: -8, 0
labels: \text{BPSK, QPSK}; \text{相干BFSK, OOK}; \text{非相干BFSK}; \text{16-QAM (格雷)}
caption: 误比特概率（以$\log_{10}P_b$表示）随以分贝计的$E_b/N_0$的变化。读出$P_b = 10^{-5}$（$-5$处的水平线）所需的$E_b/N_0$：BPSK为$9.6\,\mathrm{dB}$，相干正交BFSK为$12.6\,\mathrm{dB}$（恰好右移$3\,\mathrm{dB}$），非相干BFSK和16-QAM为$13.4\,\mathrm{dB}$。所有曲线在下降时都变得越来越陡：在$P_b = 10^{-6}$时，BPSK只比$10^{-5}$时多需$0.9\,\mathrm{dB}$。把鼠标悬停在曲线上，可以在固定的$E_b/N_0$下比较各种方案。
:::

::: example BPSK链路的接收功率 {#ex-bpsk-link}
一条BPSK链路传送$1\,\mathrm{Mbit/s}$，必须达到$P_b = 10^{-6}$。接收机的噪声系数为$5\,\mathrm{dB}$（参考温度$290\,\mathrm{K}$）。(a) 求所需的$E_b/N_0$。(b) 求所需的接收功率（dBm）。(c) 相干BFSK需要多大的接收功率？
::: solution
(a) $Q(x) = 10^{-6}$给出$x = 4.753$，所以$E_b/N_0 = x^2/2 = 11.3$，即$10.5\,\mathrm{dB}$。

(b) $N_0 = kT_0F$：$-174\,\mathrm{dBm/Hz} + 5\,\mathrm{dB} = -169\,\mathrm{dBm/Hz}$。接收功率为$P_R = E_bR_b = (E_b/N_0)\,N_0R_b$，以分贝表示为

$$
P_R = 10.5 - 169 + 10\log_{10}(10^6) = 10.5 - 169 + 60 = -98.5\,\mathrm{dBm} .
$$

(c) 相干BFSK需要$E_b/N_0 = 13.5\,\mathrm{dB}$，所以$P_R = -95.5\,\mathrm{dBm}$：功率加倍，在自由空间中这意味着距离变为$1/\sqrt2$。
:::
:::

### 不等先验概率

当一个符号比另一个可能得多时，MAP门限向可能性较小的符号的点移动，使模棱两可的观测被归于可能性较大的那个符号。

::: example 一个MAP门限 {#ex-map-threshold}
反极性信号$\pm a$（投影）在方差为$\sigma^2 = N_0/2$的噪声中被接收，$\Prob(+a) = \pi_1$，$\Prob(-a) = \pi_0$。(a) 推导MAP门限。(b) 对$a = 1$、$E_b/N_0 = a^2/N_0 = 4$（$6\,\mathrm{dB}$）、$\pi_0 = 0.8$与$\pi_1 = 0.2$，比较ML准则与MAP准则的差错概率。
::: solution
(a) 当$\pi_1e^{-(r - a)^2/N_0} > \pi_0e^{-(r + a)^2/N_0}$时判为$+a$。取对数，$(r + a)^2 - (r - a)^2 = 4ar > N_0\ln(\pi_0/\pi_1)$，所以门限为

$$
\gamma = \frac{N_0}{4a}\ln\frac{\pi_0}{\pi_1} = \frac{\sigma^2}{2a}\ln\frac{\pi_0}{\pi_1} .
$$

(b) $N_0 = 0.25$，$\sigma = 0.354$，$\gamma = \frac{0.25}{4}\ln4 = 0.0866$。ML（$\gamma = 0$）：无论先验如何，$P_e = Q(a/\sigma) = Q(2.83) = 2.34\times10^{-3}$。MAP：$P_e = \pi_1Q\big((a - \gamma)/\sigma\big) + \pi_0Q\big((a + \gamma)/\sigma\big) = 0.2Q(2.583) + 0.8Q(3.073) = 1.82\times10^{-3}$，降低了$22\,\%$。除非先验概率非常不等或SNR很低，这一改善是有限的；这就是实际接收机采用ML准则，而把精力花在使符号等概（通过信源编码或扰码）上的原因。
:::
:::

::: widget plot
f: p*exp(-(x - 1)^2/(2*s^2))/(s*sqrt(2*pi)); (1 - p)*exp(-(x + 1)^2/(2*s^2))/(s*sqrt(2*pi))
x: -3, 3
y: 0, 1.2
sliders: p=0.5:0.05:0.95:0.01; s=0.5:0.2:1.2:0.01
labels: \pi_1 f(r\mid +1); \pi_0 f(r\mid -1)
caption: 标准差为$s$的高斯噪声中反极性信号$\pm1$的两个加权似然函数；$p$是$+1$的先验概率。MAP准则判为较高的那条曲线所对应的符号，所以门限位于两者的交点。$p = 0.5$时交点在$0$（ML门限）。增大$p$：蓝色曲线升高，交点左移，移向可能性较小的符号。增大$s$：两条曲线重叠更多，同样的先验使门限移得更远，因为$\gamma = (s^2/2)\ln((1 - p)/p)$。
:::

## M进制信令 {#sec-mary}

对于两个以上的信号，精确的差错概率是高斯密度在某个判决区域的补集上的积分，只对特殊形状才有封闭形式。有两种工具几乎涵盖了所有实际情形。

::: theorem 联合界与最近邻近似 {#thm-union}
对ML检测的等概信号，

$$
P_s \le \frac1M\sum_{m=1}^{M}\sum_{k \ne m}Q\Big(\frac{d_{mk}}{\sqrt{2N_0}}\Big) ,
$$ {#eq-union}

其中$d_{mk} = \lVert\mathbf s_m - \mathbf s_k\rVert$。在高SNR下$d_{mk} = d_{\min}$的项占主导，给出**最近邻近似**

$$
P_s \approx \bar K\,Q\Big(\sqrt{\frac{d_{\min}^2}{2N_0}}\Big) ,
$$ {#eq-nearest}

其中$\bar K$是每个点的平均最近邻个数。
:::

::: proof
给定$s_m$，差错意味着$\mathbf r$比$\mathbf s_m$更靠近某个$\mathbf s_k$。事件之并的概率至多等于其概率之和，而事件“比$\mathbf s_m$更靠近$\mathbf s_k$”是一个二元判决，由[[#thm-binary-pe]]其概率为$Q(d_{mk}/\sqrt{2N_0})$。再对$m$取平均。由于$x$很大时$Q(x)$的行为类似$e^{-x^2/2}$，距离较大的项要小一些，其比值随$N_0 \to 0$无界增大，于是只剩下最近邻。
:::

如下例所示，这些近似在关键之处非常精确。采用格雷编码时，几乎每个符号差错都是错到邻点并只翻转一个比特，所以$P_b \approx P_s/\log_2M$。

::: example 8-PSK的联合界 {#ex-8psk-union}
在$E_s/N_0 = 14\,\mathrm{dB}$下接收一个8-PSK信号。(a) 按距离分组计算联合界的每一项。(b) 把联合界与最近邻近似以及精确值$6.680\times10^{-3}$（在楔形判决区域上数值积分得到）进行比较。(c) 估计格雷编码下的$P_b$，并与相同$E_b/N_0$下的BPSK比较。
::: solution
(a) $E_s/N_0 = 25.12$。角间隔为$2\pi k/8$的点相距$d_k = 2\sqrt{E_s}\sin(\pi k/8)$，所以$Q$的自变量为$d_k/\sqrt{2N_0} = \sqrt{2E_s/N_0}\sin(\pi k/8) = 7.088\sin(\pi k/8)$。每个点在$k = 1, 2, 3$处各有两个邻点，在$k = 4$处有一个：

| $k$ | 自变量 | $Q$ | 个数 |
|---|---|---|---|
| $1$ | $2.712$ | $3.34\times10^{-3}$ | $2$ |
| $2$ | $5.012$ | $2.7\times10^{-7}$ | $2$ |
| $3$ | $6.548$ | $2.9\times10^{-11}$ | $2$ |
| $4$ | $7.088$ | $6.8\times10^{-13}$ | $1$ |

(b) 联合界为$2(3.34\times10^{-3}) + 2(2.7\times10^{-7}) + \dots = 6.6802\times10^{-3}$；最近邻近似只保留第一行，为$6.6797\times10^{-3}$，与精确值在四位数字上一致。联合界的高估不到$0.01\,\%$：它重复计算的区域远在高斯尾部。

(c) $P_b \approx P_s/3 = 2.23\times10^{-3}$。每比特能量为$E_b/N_0 = 14 - 10\log_{10}3 = 9.23\,\mathrm{dB}$，在此BPSK（或QPSK）将达到$Q(\sqrt{2 \times 8.37}) = 2.1\times10^{-5}$，好一百倍。这就是8-PSK每符号多一个比特的代价：在相同误码率下约为$3.6\,\mathrm{dB}$的$E_b/N_0$。
:::
:::

::: theorem 标准调制的误码率 {#thm-mary-rates}
在AWGN中采用相干ML检测时：

- **QPSK**（格雷）：$P_b = Q\big(\sqrt{2E_b/N_0}\big)$，与BPSK完全相同，且$P_s = 2Q - Q^2$，其中$Q = Q\big(\sqrt{2E_b/N_0}\big)$。
- **M-PSK**：对$M \ge 4$，$P_s \approx 2Q\Big(\sqrt{2E_s/N_0}\,\sin\dfrac{\pi}{M}\Big)$。
- **方形M-QAM**：$P_s = 1 - (1 - P_{\sqrt M})^2$，其中$P_{\sqrt M} = 2\Big(1 - \dfrac{1}{\sqrt M}\Big)Q\Big(\sqrt{\dfrac{3E_s}{(M - 1)N_0}}\Big)$是每个$\sqrt M$电平PAM坐标的差错概率。
- **正交M-FSK**：$P_s \le (M - 1)\,Q\big(\sqrt{E_s/N_0}\big)$，且$P_b = \dfrac{M/2}{M - 1}P_s$。
:::

::: proof
**QPSK。** 判决区域是四个象限，两个坐标在独立噪声中携带能量为$E_b$的独立BPSK符号。每个坐标出错的概率为$Q = Q(\sqrt{2E_b/N_0})$；采用格雷映射时每个坐标携带一个比特，所以$P_b = Q$，而只有两个坐标都正确时符号才正确：$P_s = 1 - (1 - Q)^2 = 2Q - Q^2$。

**M-PSK。** 每个点在$d_{\min} = 2\sqrt{E_s}\sin(\pi/M)$处有两个最近邻；[[#eq-nearest]]给出$2Q\big(d_{\min}/\sqrt{2N_0}\big) = 2Q\big(\sqrt{2E_s/N_0}\sin(\pi/M)\big)$。

**QAM。** 判决区域是矩形，所以两个坐标独立地判决。对间距为$d$的$\sqrt M$电平PAM坐标，$\sqrt M - 2$个内部点在两侧各以概率$Q(d/(2\sigma))$出错，两个外侧点只在一侧出错：平均起来$P_{\sqrt M} = 2(1 - 1/\sqrt M)Q(d/(2\sigma))$。由[[communication-systems/digital-modulation#thm-qam-energy]]的$d^2 = 6E_s/(M - 1)$及$\sigma^2 = N_0/2$，得$d/(2\sigma) = \sqrt{3E_s/((M - 1)N_0)}$。两个坐标都正确时符号才正确。

**FSK。** 每对正交信号都有$d^2 = 2E_s$；联合界有$M - 1$个相等的项。由对称性，在发生符号差错的条件下，$M - 1$个错误符号中的每一个都是等可能的，而某个给定比特在其中$M/2$个中不同，所以$P_b = \frac{M/2}{M - 1}P_s$。
:::

QPSK的结果值得强调：在相同的$E_b/N_0$下，QPSK与BPSK的误比特率相同，而所需带宽只有一半。下表列出由这些公式计算的每种方案所需的$E_b/N_0$。

| 调制方式 | $P_b = 10^{-5}$所需$E_b/N_0$ | $10^{-6}$所需 |
|---|---|---|
| BPSK、QPSK | $9.6\,\mathrm{dB}$ | $10.5\,\mathrm{dB}$ |
| DPSK（二进制） | $10.3\,\mathrm{dB}$ | $11.2\,\mathrm{dB}$ |
| 相干BFSK | $12.6\,\mathrm{dB}$ | $13.5\,\mathrm{dB}$ |
| 非相干BFSK | $13.4\,\mathrm{dB}$ | $14.2\,\mathrm{dB}$ |
| 8-PSK | $13.0\,\mathrm{dB}$ | $14.0\,\mathrm{dB}$ |
| 16-QAM | $13.4\,\mathrm{dB}$ | $14.4\,\mathrm{dB}$ |
| 64-QAM | $17.8\,\mathrm{dB}$ | $18.8\,\mathrm{dB}$ |

::: example 20 Mbit/s链路上的QPSK与16-QAM {#ex-qam-link}
一条$20\,\mathrm{Mbit/s}$链路必须用噪声系数为$7\,\mathrm{dB}$的接收机达到$P_b = 10^{-6}$。(a) 求QPSK和16-QAM所需的接收功率。(b) 取$\alpha = 0.25$，求各自的带宽。(c) 对卫星链路和拥挤频段中的地面点对点微波链路，你各选择哪一种？
::: solution
(a) $N_0 = -174 + 7 = -167\,\mathrm{dBm/Hz}$，$10\log_{10}(20\times10^6) = 73.0\,\mathrm{dB}$。QPSK：$P_R = 10.5 - 167 + 73.0 = -83.5\,\mathrm{dBm}$。16-QAM：$P_R = 14.4 - 167 + 73.0 = -79.6\,\mathrm{dBm}$，多$3.9\,\mathrm{dB}$。

(b) QPSK：$R_s = 10\,\mathrm{Mbaud}$，$B = 12.5\,\mathrm{MHz}$。16-QAM：$R_s = 5\,\mathrm{Mbaud}$，$B = 6.25\,\mathrm{MHz}$。

(c) 卫星链路是功率受限的（发射机远在天边，其功率代价高昂），其转发器放大器最适合恒定包络信号：选QPSK。授权频段中的地面链路是带宽受限的，且在短距离跳上有富余的SNR：16-QAM（或更高阶）以多$3.9\,\mathrm{dB}$的功率在信道中装入两倍的数据。
:::
:::

::: quiz
在$E_b/N_0 = 10\,\mathrm{dB}$时，把BPSK、DPSK、相干BFSK和非相干BFSK按误比特率从低到高排序。
- [x] BPSK、DPSK、相干BFSK、非相干BFSK
- [ ] BPSK、相干BFSK、DPSK、非相干BFSK
- [ ] DPSK、BPSK、非相干BFSK、相干BFSK
- [ ] BPSK、DPSK、非相干BFSK、相干BFSK
::: solution
取$E_b/N_0 = 10$：BPSK为$Q(\sqrt{20}) = 3.9\times10^{-6}$；DPSK为$\frac12e^{-10} = 2.3\times10^{-5}$；相干BFSK为$Q(\sqrt{10}) = 7.8\times10^{-4}$；非相干BFSK为$\frac12e^{-5} = 3.4\times10^{-3}$。DPSK本质上是反极性的，所以与BPSK相差不远；FSK是正交的，落后$3\,\mathrm{dB}$，而非相干检测还要再多付出一点。
:::
:::

## 非相干检测 {#sec-noncoherent}

相干接收机需要载波相位，它必须由锁相环恢复，在突发开始时或在快速变化的信道上可能无法获得。**非相干**接收机把相位视为未知且均匀分布的。对二进制正交FSK，最优非相干接收机把接收信号与每个单音的余弦和正弦分别作相关，构成**包络**$\ell_k = \sqrt{r_{k,c}^2 + r_{k,s}^2}$，并选择较大的那个。

::: theorem 非相干BFSK与DPSK {#thm-noncoherent}
对采用包络检测的二进制正交FSK，

$$
P_b = \frac12\exp\Big(-\frac{E_b}{2N_0}\Big) .
$$ {#eq-ncfsk}

对通过比较每个符号与前一个符号的相位来检测的二进制差分PSK，

$$
P_b = \frac12\exp\Big(-\frac{E_b}{N_0}\Big) .
$$ {#eq-dpsk}
:::

::: proof {collapsed}
**FSK的证明概要。** 每个包络都是一个二维高斯矢量的长度，每个分量的方差为$\sigma^2 = N_0/2$。在没有信号的支路中包络服从瑞利分布；在有信号的支路中服从幅度为$A = \sqrt{E_b}$的莱斯分布（相位只使矢量旋转）。当瑞利包络超过莱斯包络时发生差错：由于$\Prob(\text{瑞利} > r) = e^{-r^2/(2\sigma^2)}$，$P_b = \int_0^\infty f_{\text{莱斯}}(r)\,e^{-r^2/(2\sigma^2)}\,\dd r$。对指数配方，把被积函数变为$\frac12e^{-A^2/(4\sigma^2)}$乘以另一个莱斯密度，后者积分为一，得到$\frac12e^{-E_b/(4\sigma^2)} = \frac12e^{-E_b/(2N_0)}$（见[[#ex-ncfsk-derivation]]）。

**DPSK的证明概要。** 两个相继的符号构成一个持续时间为$2T$、能量为$2E_b$的信号；“相位相同”与“相位反转”在该区间上是正交的。因此DPSK就是能量为$2E_b$的非相干正交信令，把FSK公式中的$E_b$换成$2E_b$即得[[#eq-dpsk]]。
:::

在$P_b = 10^{-5}$时，非相干BFSK需要$13.4\,\mathrm{dB}$，只比相干BFSK多$0.8\,\mathrm{dB}$；DPSK需要$10.3\,\mathrm{dB}$，比BPSK多$0.7\,\mathrm{dB}$。在低误码率下，对二进制信令忽略相位的代价很小，这解释了FSK和DPSK在简单、廉价或突发系统中长期流行的原因（寻呼机、蓝牙的GFSK、Bell 202调制解调器、早期Wi-Fi的DBPSK）。

## 匹配滤波器与实际接收机 {#sec-matched}

相关器输出$r_i = \int_0^Tr(t)\phi_i(t)\,\dd t$可以由滤波器产生。冲激响应为$h_i(t) = \phi_i(T - t)$的滤波器在$t = T$时的输出等于$\int r(\tau)\phi_i(\tau)\,\dd\tau = r_i$。这就是[[random-signals/optimal-filtering]]中的**匹配滤波器**，它使采样时刻的输出SNR最大；对于$E = d^2/4$的反极性信号对，其最大SNR $2E/N_0$恰好是$d^2/(2N_0)$，即[[#eq-binary-pe]]中$Q$函数自变量的平方。

对于经脉冲成形的线性调制，$\phi(t)$就是（载波上的）发送脉冲$p(t)$，所以接收滤波器应与$p$匹配：$H_R(f) = P^*(f)$（相差一个延迟）。把这与[[communication-systems/baseband-transmission]]中的奈奎斯特准则结合起来，设计就确定了：总响应$P(f)H_R(f) = \lvert P(f)\rvert^2$必须是升余弦，所以$\lvert P(f)\rvert$是**根升余弦**。两端都采用根升余弦滤波器时，每个符号采样一次的接收机同时做到了无码间干扰和对白噪声最优，于是[[#thm-mary-rates]]中的误码率适用于连续的符号流，而不仅仅是孤立的单个符号。

::: definition 编码增益与实现损失 {#def-coding-gain}
接收机的**实现损失**是它为达到给定误码率，相对于理论曲线所需的额外$E_b/N_0$（由于不完善的同步、滤波器、量化、相位噪声）。纠错码的**编码增益**是在给定误比特率下，相对于采用同一调制的未编码传输，在计入码率降低之后（$E_b$是每个**信息**比特的能量）所需$E_b/N_0$的减少量。
:::

实际调制解调器通常有$1$到$2\,\mathrm{dB}$的实现损失，而现代编码（Turbo码、LDPC码、极化码）在$10^{-5}$到$10^{-6}$处提供$7$到$9\,\mathrm{dB}$的编码增益，使系统距[[communication-systems/digital-modulation]]中画出的香农极限约$1\,\mathrm{dB}$以内。

::: application 深空链路
NASA的深空探测器是功率受限的极端情形：外太阳系中的探测器送到地球上$70\,\mathrm{m}$天线的功率远低于一飞瓦（$10^{-15}\,\mathrm{W}$）。其设计是本课的直接应用：BPSK或QPSK（功率效率最高的反极性信号），采用极窄锁相环的相干检测，用低温冷却的接收机降低$N_0$，以及强大的编码——旅行者号时代是采用维特比译码的卷积码，与里德–所罗门码级联，如今是Turbo码和LDPC码——使系统工作在$1$到$2\,\mathrm{dB}$的$E_b/N_0$，而不是未编码BPSK的$9.6\,\mathrm{dB}$。
:::

## 后续内容

这里推导的误码率假设接收信号是恒定的。在衰落无线信道中，接收的$E_b/N_0$本身是随机的，对其分布取$Q(\sqrt{2\gamma})$的平均，会把陡峭的指数曲线变为缓慢的直线；[[communication-systems/wireless-communication]]计算这一损失，并说明分集如何恢复陡峭性。弥补与香农极限之间大部分剩余差距的纠错码，在[[information-theory/linear-block-codes]]、[[information-theory/convolutional-codes]]和[[information-theory/modern-codes]]中展开。同样的检测理论，以目标代替符号，就是[[rf-microwave/wireless-links-radar]]中雷达检测的基础。

::: history
匹配滤波器由德怀特·O·诺斯（Dwight O. North）在1943年一份关于雷达信号检测的RCA保密报告中提出，J·H·范弗莱克（J. H. Van Vleck）与戴维·米德尔顿（David Middleton）也独立地提出了它（1944年的报告，1946年发表），并创造了这个名称。弗拉基米尔·科捷利尼科夫（Vladimir Kotelnikov）1947年的博士论文《最佳抗噪声性理论》（1956年以俄文出版，1959年出版英文版）以几何方式表述了高斯噪声中已知信号的检测，并推导出基本二进制方案的差错概率。菲利普·伍德沃德（Philip Woodward）的《概率与信息论及其在雷达中的应用》（*Probability and Information Theory, with Applications to Radar*，1953）以及亚伯拉罕·瓦尔德（Abraham Wald）的统计决策理论提供了贝叶斯框架。约翰·沃曾克拉夫特（John Wozencraft）与欧文·雅各布斯（Irwin Jacobs）的《通信工程原理》（*Principles of Communication Engineering*，1965）使带有联合界和判决区域的信号空间检测成为这门学科的标准讲授方式。
:::

::: summary
- 把接收信号投影到信号空间基上（相关器或匹配滤波器）不损失任何东西：噪声分量是独立的$\Normal(0, N_0/2)$，其余部分无关紧要。
- MAP准则使差错概率最小；在AWGN中对等概先验，它就是最小距离（ML）准则，由相关值减去半能量来实现。
- 相距$d$的两个信号：$P_e = Q(d/\sqrt{2N_0})$。BPSK与QPSK达到$P_b = Q(\sqrt{2E_b/N_0})$（$10^{-5}$时为$9.6\,\mathrm{dB}$）；正交FSK与OOK多需$3\,\mathrm{dB}$。
- 联合界与最近邻近似$P_s \approx \bar KQ(d_{\min}/\sqrt{2N_0})$给出精确的M进制误码率；采用格雷编码时$P_b \approx P_s/\log_2M$。
- M-QAM的误码率由独立的$\sqrt M$-PAM判决得出；每升一级（16 → 64 → 256）约需多付出$4$到$5\,\mathrm{dB}$的$E_b/N_0$。
- 非相干BFSK（$\frac12e^{-E_b/2N_0}$）与DPSK（$\frac12e^{-E_b/N_0}$）在$10^{-5}$处比相应的相干方案代价不到$1\,\mathrm{dB}$。
- 两端的根升余弦滤波器同时给出零码间干扰与匹配滤波；所需接收功率为$P_R = (E_b/N_0)\,N_0R_b$。
:::

## 习题

::: exercise 6 dB时的BPSK {level=1 check="2.39e-3"}
求$E_b/N_0 = 6\,\mathrm{dB}$时BPSK的误比特概率，保留三位有效数字。
::: solution
$E_b/N_0 = 3.981$，所以$P_b = Q(\sqrt{7.962}) = Q(2.822) = 2.39\times10^{-3}$。
:::
:::

::: exercise 每比特能量 {level=1 check="3.64e-20"}
某接收机的$N_0 = 4\times10^{-21}\,\mathrm{W/Hz}$。求BPSK达到$P_b = 10^{-5}$所需的每比特能量（焦耳），保留三位有效数字。
::: solution
$E_b/N_0 = 9.09$（$9.59\,\mathrm{dB}$），所以$E_b = 9.09 \times 4\times10^{-21} = 3.64\times10^{-20}\,\mathrm{J}$。在$1\,\mathrm{Mbit/s}$时，这相当于$3.64\times10^{-14}\,\mathrm{W}$的接收功率，约$-104\,\mathrm{dBm}$。
:::
:::

::: exercise 非相干FSK {level=1 check="0.5*exp(-10^1.2/2)"}
求$E_b/N_0 = 12\,\mathrm{dB}$时非相干二进制FSK的$P_b$。
::: solution
$E_b/N_0 = 15.85$，所以$P_b = \frac12e^{-7.92} = 1.81\times10^{-4}$。
:::
:::

::: exercise QPSK的精确误符号率 {level=2 check="2*0.000190908-0.000190908^2"}
求$E_b/N_0 = 8\,\mathrm{dB}$时QPSK的误符号概率，并与误比特概率的两倍比较。
::: solution
$E_b/N_0 = 6.310$；$Q = Q(\sqrt{12.62}) = Q(3.552) = 1.909\times10^{-4}$。$P_s = 2Q - Q^2 = 3.818\times10^{-4}$，基本上等于$2P_b$，因为双重差错（两个坐标都错）非常罕见。
:::
:::

::: exercise 不等先验下的门限 {level=2 check="0.1/2*log(9)"}
反极性投影$\pm1$在方差$\sigma^2 = 0.1$的高斯噪声中被接收，$\Prob(-1) = 0.9$。求MAP门限。
::: solution
$\gamma = \frac{\sigma^2}{2a}\ln\frac{\pi_0}{\pi_1} = \frac{0.1}{2}\ln9 = 0.110$。只有当$r > 0.110$时接收机才判为$+1$。
:::
:::

::: exercise DPSK链路预算 {level=2 check="9.3-174+4+10*log10(250000)"}
一条$250\,\mathrm{kbit/s}$的DPSK遥测链路需要$P_b = 10^{-4}$。接收机噪声系数为$4\,\mathrm{dB}$。求所需的接收功率（dBm）。
::: solution
$\frac12e^{-E_b/N_0} = 10^{-4}$给出$E_b/N_0 = \ln5000 = 8.52$，即$9.3\,\mathrm{dB}$。$P_R = 9.3 - 174 + 4 + 54.0 = -106.7\,\mathrm{dBm}$。
:::
:::

::: exercise 16-QAM的联合界 {level=2}
对16-QAM，数出角点、边点和内点的最近邻个数，并求$\bar K$。用$E_b/N_0$写出$P_s$的最近邻近似，并在高SNR下与精确结果[[#thm-mary-rates]]比较。
::: solution
角点（4个）有$2$个邻点，边点（8个）有$3$个，内点（4个）有$4$个：$\bar K = (8 + 24 + 16)/16 = 3$。由$d^2 = 0.4E_s = 1.6E_b$：$P_s \approx 3Q\big(\sqrt{0.8E_b/N_0}\big)$。精确公式给出$P_{\sqrt M} = 1.5Q(\sqrt{E_s/(5N_0)}) = 1.5Q(\sqrt{0.8E_b/N_0})$，以及$P_s = 2P_{\sqrt M} - P_{\sqrt M}^2 \approx 3Q(\cdot)$：除了可以忽略的平方项外，两者相同。
:::
:::

::: exercise 由莱斯统计推导非相干FSK {level=3 #ex-ncfsk-derivation}
在非相干BFSK中，信号支路的包络具有莱斯密度$f(r) = \frac{r}{\sigma^2}e^{-(r^2 + A^2)/(2\sigma^2)}I_0(Ar/\sigma^2)$，另一支路的包络服从瑞利分布，$\Prob(\ell > r) = e^{-r^2/(2\sigma^2)}$。证明$P_b = \frac12e^{-A^2/(4\sigma^2)}$，并取$A^2 = E_b$、$\sigma^2 = N_0/2$，得到[[#eq-ncfsk]]。
::: hint
作代换$u = \sqrt2\,r$，并认出一个幅度为$A/\sqrt2$的莱斯密度。
:::
::: solution
$P_b = \int_0^\infty\frac{r}{\sigma^2}e^{-(2r^2 + A^2)/(2\sigma^2)}I_0(Ar/\sigma^2)\,\dd r$。令$u = \sqrt2r$，则$r\,\dd r = u\,\dd u/2$，$Ar = (A/\sqrt2)u$：

$$
P_b = \frac12\int_0^\infty\frac{u}{\sigma^2}e^{-(u^2 + A^2)/(2\sigma^2)}I_0\Big(\frac{(A/\sqrt2)u}{\sigma^2}\Big)\dd u .
$$

写$e^{-A^2/(2\sigma^2)} = e^{-A^2/(4\sigma^2)}e^{-(A/\sqrt2)^2/(2\sigma^2)}$。积分内剩下的部分是幅度为$A/\sqrt2$的莱斯密度，其积分为$1$。所以$P_b = \frac12e^{-A^2/(4\sigma^2)}$，取$A^2 = E_b$、$\sigma^2 = N_0/2$：$P_b = \frac12e^{-E_b/(2N_0)}$。
:::
:::

::: exercise 按功率与带宽预算选择调制方式 {level=3}
一条链路必须在$12\,\mathrm{MHz}$的信道中用根升余弦脉冲（$\alpha = 0.2$）传送$30\,\mathrm{Mbit/s}$，且$P_b \le 10^{-6}$。接收功率为$-75\,\mathrm{dBm}$，噪声系数为$6\,\mathrm{dB}$。(a) 哪些尺寸的方形QAM能装进该带宽？(b) 求可用的$E_b/N_0$。(c) 你选择哪种星座？还剩多少余量？
::: hint
利用所需$E_b/N_0$值的表，并记住带宽约束的是符号率，而功率约束的是$E_b/N_0$。
:::
::: solution
(a) $R_s \le 12/1.2 = 10\,\mathrm{Mbaud}$，所以每个符号至少需要$3$比特：16-QAM（$R_s = 7.5\,\mathrm{Mbaud}$，$9\,\mathrm{MHz}$）及更大的能装下；QPSK（$15\,\mathrm{Mbaud}$，$18\,\mathrm{MHz}$）装不下。

(b) $E_b/N_0 = P_R - N_0 - 10\log_{10}R_b = -75 - (-174 + 6) - 74.8 = 18.2\,\mathrm{dB}$。

(c) 16-QAM需要$14.4\,\mathrm{dB}$，留下$3.8\,\mathrm{dB}$的余量；64-QAM需要$18.8\,\mathrm{dB}$，差$0.6\,\mathrm{dB}$。选择16-QAM。余量可以覆盖实现损失（$1$到$2\,\mathrm{dB}$）和一定的衰落；如果功率再提高几分贝，64-QAM就能把占用带宽减半到$6\,\mathrm{MHz}$。
:::
:::
