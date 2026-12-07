把一个高速运放接成电压跟随器，用它驱动一根长同轴电缆，输出很可能在每次阶跃后出现振铃——或者干脆在没有任何输入的情况下以几兆赫的频率持续振荡。并没有什么东西坏了。在[[electronics-2/feedback]]中使放大器变得精确的反馈，在某个高频上变成了正反馈。布莱克最早的反馈放大器也是如此，而驯服它们的理论——出自奈奎斯特和伯德——正是本章的内容。

问题在于相位。开环放大器的每个极点最多增加$90^\circ$的相位滞后。在低频，反馈信号如预期那样与输入相抵；但在滞后累计达到$180^\circ$的频率上，反馈信号与输入**相加**，如果此时环路增益仍至少为$1$，信号就能在环路中自我维持。我们先求闭环极点，看它们如何随环路增益的增大而移动；然后用环路增益的伯德图表述稳定判据，把**相位裕度**与阶跃响应的超调联系起来；最后学习如何对放大器进行**补偿**——有意地重塑其频率响应——使它对将会遇到的每一个反馈系数都是稳定的。核心技术是两级放大器的密勒补偿，几乎每个集成运放都使用它。

## 反馈放大器的极点

当增益$A(s)$和反馈系数$\beta(s)$与频率有关时，[[electronics-2/feedback#thm-feedback-equation]]的反馈方程变为

$$
A_f(s) = \frac{A(s)}{1 + A(s)\beta(s)} = \frac{A(s)}{1 + T(s)},
$$ {#eq-closed-loop}

其中$T(s) = A(s)\beta(s)$是环路增益。若$A(s) = N(s)/D(s)$是多项式之比，$\beta$为常数，则$A_f(s) = N(s)/[D(s) + \beta N(s)]$：闭环零点就是$A$的零点，但闭环极点是新的。

::: definition 稳定性 {#def-stability}
若线性放大器对每个有界输入的响应都有界，则称它是**稳定的**。对有理传递函数，这恰好在每个极点都位于$s$平面的开左半平面时成立。因此，反馈放大器稳定当且仅当**特征方程**

$$
1 + T(s) = 0
$$ {#eq-characteristic}

的所有根都具有负实部。
:::

右半平面的极点给出按指数增长的暂态，直到放大器饱和；$j\omega$轴上的复极点给出持续振荡。实际放大器随后会进入一种大信号振荡，其幅度受电源轨限制。

### 一个、两个和三个极点

对单极点放大器，[[electronics-2/feedback#thm-bandwidth]]表明闭环极点位于$-\omega_H(1 + A_0\beta)$：它沿实轴向左移动，放大器对每个$\beta > 0$都稳定。

对两个极点，$A(s) = A_0/[(1 + s/\omega_1)(1 + s/\omega_2)]$，特征方程为

$$
s^2 + (\omega_1 + \omega_2)s + (1 + A_0\beta)\omega_1\omega_2 = 0.
$$

随着$A_0\beta$增大，两个实极点相互靠近、相遇，然后分裂为一对复极点，其实部固定为$-(\omega_1 + \omega_2)/2$，虚部则无限增大。**极点品质因数**为

$$
Q = \frac{\sqrt{(1 + A_0\beta)\,\omega_1\omega_2}}{\omega_1 + \omega_2}.
$$ {#eq-two-pole-q}

极点永远不会越过右半平面，所以两极点环路永远不会不稳定——但$Q$可能变得很大，在频率响应中产生峰值、在阶跃响应中产生振铃，这在实践中是不可接受的。

有三个或更多极点时，复极点对可能越过$j\omega$轴。

::: example 三个相同的极点 {#ex-three-poles}
一个放大器的$A(s) = A_0/(1 + s/\omega_p)^3$，其中$A_0 = 1000$，$\omega_p = 2\pi\times1\,\mathrm{MHz}$。$\beta$取何值时反馈放大器稳定？它能提供的最小闭环增益是多少？
::: solution
每个极点贡献$-\arctan(\omega/\omega_p)$的相位，所以当$\arctan(\omega/\omega_p) = 60^\circ$，即在$\omega_{180} = \sqrt3\,\omega_p$处，$T(j\omega)$的相位达到$-180^\circ$。此处

$$
\abs{T(j\omega_{180})} = \frac{A_0\beta}{\bigl(1 + 3\bigr)^{3/2}} = \frac{A_0\beta}{8}.
$$

当它等于$1$时环路处于振荡边缘，所以稳定要求$A_0\beta < 8$，即$\beta < 0.008$。（把$s = j\sqrt3\omega_p$代入$(1 + s/\omega_p)^3 + A_0\beta = 0$可以验证：$(1 + j\sqrt3)^3 = -8$。）于是闭环增益至少为$A_0/(1 + 8) = 111$；任何以例如$10$的增益（$\beta = 0.1$，$A_0\beta = 100$）使用该放大器的尝试，都会得到一个频率约为$\sqrt3\times1\,\mathrm{MHz} = 1.73\,\mathrm{MHz}$的振荡器。
:::
:::

## 由环路增益判断稳定性

求$1 + T(s)$的根需要每个极点的模型。奈奎斯特的伟大贡献是一种只用$j\omega$轴上环路增益的检验——而这是可以在实际放大器上测量的。

::: theorem 奈奎斯特稳定判据 {#thm-nyquist}
设环路增益$T(s)$在右半平面没有极点。则反馈放大器稳定当且仅当**奈奎斯特图**——复平面上$-\infty < \omega < \infty$时的曲线$T(j\omega)$——不包围点$-1$。更一般地，右半平面闭环极点的个数等于绕$-1$的顺时针包围次数加上$T$的右半平面极点个数。
:::

::: proof
**证明概要。**闭环极点是$F(s) = 1 + T(s)$的零点。由辐角原理（见[数学图谱：留数](/a/maths/lesson.php?c=complex-analysis&l=residues)），当$s$沿包围右半平面的围道顺时针走一周时，曲线$F(s)$顺时针包围原点$Z - P$次，其中$Z$和$P$分别是$F$在围道内的零点数和极点数。$F$的极点就是$T$的极点。对于物理放大器，在大半圆上$T(s) \to 0$，所以整个围道映射为曲线$T(j\omega)$，而$1 + T$对原点的包围就是$T$对$-1$的包围。当$P = 0$时，稳定（$Z = 0$）意味着没有包围。完整论证见[[control-systems/frequency-response-methods]]。
:::

放大器的环路增益几乎总是没有右半平面极点，且其模随频率下降、只穿过$1$一次。于是奈奎斯特检验归结为关于伯德图上两个频率的陈述。

::: definition 增益裕度与相位裕度 {#def-margins}
设$\omega_c$为**增益交越频率**，在该处$\abs{T(j\omega_c)} = 1$（**单位环路增益频率**），$\omega_{180}$为**相位交越频率**，在该处$\angle T(j\omega_{180}) = -180^\circ$。则

$$
\mathrm{PM} = 180^\circ + \angle T(j\omega_c), \qquad \mathrm{GM} = -20\log_{10}\abs{T(j\omega_{180})}\ \mathrm{dB}.
$$ {#eq-margins}

对于模只下穿$1$一次、相位只下穿$-180^\circ$一次的环路增益，放大器稳定恰好当$\mathrm{PM} > 0$，等价地$\mathrm{GM} > 0\,\mathrm{dB}$，等价地$\omega_c < \omega_{180}$。
:::

**相位裕度**是环路在交越处振荡之前还能容忍多少额外的滞后；**增益裕度**是环路增益在振荡之前还能升高多少。常见的设计目标是$\mathrm{PM} \ge 45^\circ$——更常见的是$60^\circ$——以及$\mathrm{GM} \ge 10\,\mathrm{dB}$。

::: widget parametric
fx: K*cos(3*atan(t))/(1 + t^2)^1.5
fy: -K*sin(3*atan(t))/(1 + t^2)^1.5
t: -40, 40
x: -3, 12
y: -8, 8
sliders: K=4:1:12:0.1
trace: false
caption: [[#ex-three-poles]]中环路增益$T(j\omega) = K/(1 + j\omega/\omega_p)^3$的奈奎斯特图，$t = \omega/\omega_p$，$K = A_0\beta$由滑块设定。曲线在$-K/8$处穿过负实轴。当$K < 8$时交点位于$-1$与$0$之间，点$-1$未被包围；把$K$拖过$8$，曲线就吞没了$-1$：放大器振荡。
:::

::: example 两极点运放的裕度 {#ex-two-pole-margins}
一个运放的主极点给出单位增益频率$f_t = 10\,\mathrm{MHz}$，第二个极点位于$f_2 = 20\,\mathrm{MHz}$，因此在远高于主极点处$A(jf) \approx f_t/\bigl(jf(1 + jf/f_2)\bigr)$。求它在下列用法下的相位裕度：(a) 作跟随器，$\beta = 1$；(b) $\beta = 0.1$。
::: solution
(a) 交越频率满足$\abs{T} = (f_t/f_c)/\sqrt{1 + (f_c/f_2)^2} = 1$。数值求解（或两边平方，得到关于$f_c^2$的二次方程）得$f_c = 9.10\,\mathrm{MHz}$。此处相位为$-90^\circ - \arctan(9.10/20) = -114.5^\circ$，所以$\mathrm{PM} = 65.5^\circ$。

(b) 当$\beta = 0.1$时环路增益小十倍，交越频率下移到$f_c = 0.999\,\mathrm{MHz}$，此处第二个极点只贡献$\arctan(0.999/20) = 2.9^\circ$：$\mathrm{PM} = 87.1^\circ$。

跟随器是最困难的情形：**$\beta$越大，交越频率越高，相位裕度越小。**作跟随器时稳定的运放称为**单位增益稳定**的，它对每个电阻性的$\beta \le 1$都稳定。
:::
:::

::: warning 用环路增益，而不是闭环增益
稳定裕度是$T = A\beta$的性质，既不是单独$A$的性质，也不是$A_f$的性质。一个常见错误是在运放开环伯德图的单位增益频率处读取相位裕度，这只在$\beta = 1$时正确。对其他$\beta$，把幅值曲线下移$20\log_{10}(1/\beta)\,\mathrm{dB}$（等价地，找出$\abs{A}$与直线$1/\beta$的交点），在那里读取相位。还要记住，反馈网络中的电容会使$\beta$本身与频率有关。
:::

## 相位裕度与闭环响应

为什么是$45^\circ$或$60^\circ$？答案来自交越频率附近的闭环响应，它由环路增益中最靠近$\omega_c$的两个极点主导。用一个积分器加一个额外极点来模拟主极点放大器的环路增益：

$$
T(s) = \frac{\omega_u}{s\,(1 + s/\omega_2)},
$$

其中$\omega_u = \beta A_0\omega_1$是没有第二个极点时环路的单位增益频率。于是

$$
\frac{T}{1 + T} = \frac{\omega_u\omega_2}{s^2 + \omega_2 s + \omega_u\omega_2},
$$

这是一个二阶低通响应，$\omega_0 = \sqrt{\omega_u\omega_2}$，$Q = \sqrt{\omega_u/\omega_2}$。

::: proposition 相位裕度与极点Q {#prop-pm-q}
对环路增益$T(s) = \omega_u/[s(1 + s/\omega_2)]$，闭环极点品质因数与相位裕度的关系为

$$
Q^2 = \frac{\cos\mathrm{PM}}{\sin^2\mathrm{PM}}.
$$ {#eq-pm-q}

特别地，$\mathrm{PM} = 45^\circ$给出$Q = 1.19$（阶跃超调$23\,\%$），$\mathrm{PM} = 60^\circ$给出$Q = 0.82$（超调$8.8\,\%$），$\mathrm{PM} = 76.3^\circ$给出$Q = 0.5$，即两个重合的实极点，没有超调。
:::

::: proof
在交越处，$\abs{T(j\omega_c)} = 1$且$\angle T(j\omega_c) = -90^\circ - \arctan(\omega_c/\omega_2)$，所以$\mathrm{PM} = 90^\circ - \arctan(\omega_c/\omega_2)$，$x = \omega_c/\omega_2 = \cot\mathrm{PM}$。幅值条件为$\omega_u = \omega_c\sqrt{1 + x^2}$，所以

$$
Q^2 = \frac{\omega_u}{\omega_2} = x\sqrt{1 + x^2} = \cot\mathrm{PM}\cdot\frac{1}{\sin\mathrm{PM}} = \frac{\cos\mathrm{PM}}{\sin^2\mathrm{PM}}.
$$

阻尼比$\zeta = 1/(2Q) < 1$的二阶阶跃响应的超调为$\exp\bigl(-\pi\zeta/\sqrt{1 - \zeta^2}\bigr)$（[[circuits-1/second-order-circuits]]）；代入$Q$值即得所列数字。
:::

| 相位裕度 | $Q$ | $\zeta$ | 阶跃超调 | $\lvert A_f\rvert$的峰值 |
|---|---|---|---|---|
| $30^\circ$ | $1.86$ | $0.27$ | $42\,\%$ | $5.7\,\mathrm{dB}$ |
| $45^\circ$ | $1.19$ | $0.42$ | $23\,\%$ | $2.4\,\mathrm{dB}$ |
| $60^\circ$ | $0.82$ | $0.61$ | $8.8\,\%$ | $0.3\,\mathrm{dB}$ |
| $70^\circ$ | $0.62$ | $0.80$ | $1.4\,\%$ | 无 |

约$60^\circ$的相位裕度是通常的折中：超调小，频率响应几乎没有峰值，建立时间也相当短。更大的裕度换来无超调，代价是响应变慢，因为$\omega_c$必须放在离$\omega_2$更远的下方。

::: widget plot
f: 1 - exp(-x/2)*(cos(sqrt(cos(m*pi/180)/sin(m*pi/180)^2 - 0.25)*x) + 0.5/sqrt(cos(m*pi/180)/sin(m*pi/180)^2 - 0.25)*sin(sqrt(cos(m*pi/180)/sin(m*pi/180)^2 - 0.25)*x))
x: 0, 25
y: 0, 1.5
sliders: m=60:30:76:1
hlines: 1
labels: \text{阶跃响应 } v_o/(v_s/\beta)
caption: 环路增益为积分器加一个额外极点的反馈放大器的闭环阶跃响应，横轴为$\omega_2t$，相位裕度$m$（度）由滑块设定。在$30^\circ$时响应强烈振铃，超调$42\,\%$；在$45^\circ$时超调为$23\,\%$；接近$60^\circ$时降到$9\,\%$以下；在$76^\circ$时响应几乎是临界阻尼的。
:::

::: quiz
一个反馈放大器的相位裕度为$10^\circ$。你预期它有怎样的表现？
- [ ] 它持续振荡。
- [x] 它是稳定的，但其阶跃响应强烈振铃，频率响应在交越频率附近有一个很高的峰。
- [ ] 它的阶跃响应缓慢、过阻尼。
- [ ] 它的闭环增益比$1/\beta$低$10\,\%$。
::: solution
相位裕度为正意味着放大器是稳定的。但由[[#eq-pm-q]]，$\mathrm{PM} = 10^\circ$给出$Q^2 = \cos10^\circ/\sin^210^\circ = 32.7$，$Q = 5.7$：$\abs{A_f}$有约$15\,\mathrm{dB}$的峰值，超调约$76\,\%$。这样的放大器在实践中毫无用处，稍加一点容性负载就会振荡。
:::
:::

## 频率补偿

未补偿的放大器——两到三个增益级，每级在$1$到$100\,\mathrm{MHz}$之间某处有一个极点——在$\beta$较大时相位裕度远远不够。**频率补偿**修改$A(s)$，使环路增益在所关心的最大$\beta$下以足够的相位裕度穿过单位增益。各种策略都瞄准同一种形状：从低频直到交越频率由单个极点主导环路增益，使$\abs{T}$以$20\,\mathrm{dB/decade}$下降，相位一直保持在$-90^\circ$附近，直到远超过$\omega_c$。

### 主极点补偿

最简单的方法是在很低的频率$f_D$处增加一个新极点，例如在某个高阻抗节点上接一个对地大电容，而让原有极点保持不变。于是环路增益从$f_D$起以$20\,\mathrm{dB/decade}$下降，我们选择$f_D$，使$\abs{T}$在下一个极点增加许多相移之前就降到$1$。

::: theorem 主极点的配置 {#thm-dominant}
若在中频增益为$A_0$、自身极点为$f_1 < f_2 < \cdots$的放大器中加入主极点$f_D$，且$f_D \ll f_c$，则在$f_1$以前$\abs{T(jf)} \approx A_0\beta f_D/f$。把交越频率放在第一个原有极点处，

$$
f_D = \frac{f_1}{A_0\beta},
$$ {#eq-dominant}

给出约$45^\circ$的相位裕度（再减去更高极点的滞后）；放得更低则裕度更大。
:::

::: proof
当$f_D \ll f \ll f_1$时，$\abs{1 + jf/f_D} \approx f/f_D$，其他极点贡献很小，所以$\abs{T} \approx A_0\beta f_D/f$，它在$f = A_0\beta f_D$处等于$1$。令此频率等于$f_1$即得[[#eq-dominant]]。在$f_1$处，主极点贡献几乎$-90^\circ$，$f_1$处的极点贡献$-45^\circ$，剩下的裕度为$45^\circ$减去更高极点的滞后$\sum_{k\ge2}\arctan(f_1/f_k)$。
:::

::: example 补偿一个三极点放大器 {#ex-dominant}
一个放大器的$A_0 = 10^4$（$80\,\mathrm{dB}$），极点位于$1$、$10$和$100\,\mathrm{MHz}$。它必须作为跟随器（$\beta = 1$）时稳定。(a) 证明它在未补偿时不稳定。(b) 按[[#eq-dominant]]加入主极点，并求相位裕度。(c) 为得到$\mathrm{PM} = 60^\circ$，主极点应放在哪里？
::: solution
(a) 相位在$\arctan(f/1) + \arctan(f/10) + \arctan(f/100) = 180^\circ$（$f$以MHz计）处达到$-180^\circ$，即$f_{180} = 33.3\,\mathrm{MHz}$。此处$\abs{T} = 10^4/(33.3\times3.47\times1.05)$，为$+38\,\mathrm{dB}$：增益裕度为$-38\,\mathrm{dB}$，跟随器振荡。

(b) $f_D = 1\,\mathrm{MHz}/10^4 = 100\,\mathrm{Hz}$。数值求解$\abs{T} = 1$得$f_c = 0.78\,\mathrm{MHz}$（略低于$1\,\mathrm{MHz}$，因为$1\,\mathrm{MHz}$处的极点已使增益降低了$\sqrt{1 + 0.78^2}$倍）。相位裕度为$180^\circ - 90^\circ - \arctan(0.78) - \arctan(0.078) - \arctan(0.0078) = 47^\circ$。

(c) 为得到$60^\circ$，需要$\arctan(f_c/1) + \arctan(f_c/10) + \arctan(f_c/100) = 30^\circ$，由此得$f_c = 0.51\,\mathrm{MHz}$。幅值条件$A_0f_D/f_c \times 0.89 = 1$（因子$0.89$是三个原有极点在该处造成的衰减）给出$f_D = 57\,\mathrm{Hz}$。

代价一目了然：补偿后的放大器开环带宽为$57\,\mathrm{Hz}$，单位增益频率约为$0.5\,\mathrm{MHz}$，尽管单是它的第一级就能工作到$1\,\mathrm{MHz}$。主极点补偿简单但浪费，而且要在一个比如$100\,\mathrm{k\Omega}$的节点上把极点放到$57\,\mathrm{Hz}$，所需电容为$28\,\mathrm{nF}$——对芯片来说太大了。
:::
:::

### 密勒补偿与极点分裂

更巧妙的替代方法利用[[electronics-1/amplifier-frequency-response]]中的**密勒效应**。考虑大多数运放核心的两级放大器（[[electronics-2/operational-amplifier-design]]）：跨导为$g_{m1}$的第一级驱动一个电阻为$R_1$、电容为$C_1$的节点，后接跨导为$g_{m2}$的反相第二级，驱动输出节点$R_2$和$C_2$（包括负载）。未补偿时它有两个极点$1/(R_1C_1)$和$1/(R_2C_2)$，二者常常靠得很近。现在从输出接一个**补偿电容**$C_c$回到第二级的输入。

::: theorem 极点分裂 {#thm-pole-splitting}
采用密勒补偿时，两级放大器的传递函数为

$$
\frac{V_o(s)}{V_i(s)} = \frac{g_{m1}R_1g_{m2}R_2\,(1 - sC_c/g_{m2})}{1 + s\bigl[R_1(C_1 + C_c) + R_2(C_2 + C_c) + g_{m2}R_1R_2C_c\bigr] + s^2R_1R_2\bigl[C_1C_2 + C_c(C_1 + C_2)\bigr]}.
$$ {#eq-miller-tf}

当两极点相距很远且$g_{m2}R_2 \gg 1$时，它们近似为

$$
\omega_{p1} \approx \frac{1}{g_{m2}R_2R_1C_c}, \qquad \omega_{p2} \approx \frac{g_{m2}C_c}{C_1C_2 + C_c(C_1 + C_2)} \approx \frac{g_{m2}}{C_2}\ \ (C_c \gg C_1),
$$ {#eq-split-poles}

并且在$\omega_z = g_{m2}/C_c$处有一个右半平面零点。$A$的单位增益频率为

$$
\omega_t = A_0\,\omega_{p1} \approx \frac{g_{m1}}{C_c}.
$$ {#eq-miller-wt}
:::

::: proof
以节点电压$V_1$（第一级输出）和$V_o$作节点分析。在节点1，第一级注入$-g_{m1}V_i$：

$$
V_1\Bigl(\frac{1}{R_1} + sC_1 + sC_c\Bigr) - sC_cV_o = -g_{m1}V_i.
$$

在输出端，第二级吸收$g_{m2}V_1$：

$$
(g_{m2} - sC_c)V_1 + V_o\Bigl(\frac{1}{R_2} + sC_2 + sC_c\Bigr) = 0.
$$

由第二个方程，$V_1 = -V_o(1/R_2 + sC_2 + sC_c)/(g_{m2} - sC_c)$。代入第一个方程，两边乘以$R_1R_2(g_{m2} - sC_c)$，按$s$的幂次合并后即得[[#eq-miller-tf]]。零点位于$g_{m2} - sC_c = 0$处：流过$C_c$的电流抵消了第二级的电流，零点位于正的$s$。

若分母为$1 + a_1s + a_2s^2$且两实根相距很远，则低根$\approx 1/a_1$，高根$\approx a_1/a_2$。当$g_{m2}R_2 \gg 1$时，$a_1$中$g_{m2}R_1R_2C_c$项占主导，给出$\omega_{p1}$；而$a_1/a_2 \approx g_{m2}C_c/[C_1C_2 + C_c(C_1 + C_2)]$，给出$\omega_{p2}$。最后$A_0\omega_{p1} = g_{m1}R_1g_{m2}R_2/(g_{m2}R_2R_1C_c) = g_{m1}/C_c$。
:::

**极点分裂**这一名称描述的是$C_c$增大时发生的事：$\omega_{p1}$下降（经密勒倍增的电容$g_{m2}R_2C_c$加载在节点1上），而$\omega_{p2}$升向$g_{m2}/C_2$（在高频，$C_c$把第二级的输出短接到其输入，使它变成电阻为$1/g_{m2}$的二极管连接器件）。几皮法的电容就能完成单纯主极点补偿所需的几纳法电容的工作，因为第二级用其增益把它放大了。而单位增益频率$g_{m1}/C_c$只取决于两个控制良好的量。

右半平面零点是代价。它像左半平面零点一样抬高$\abs{A}$，却增加相位**滞后**$-\arctan(\omega/\omega_z)$，蚕食相位裕度。两种标准的补救办法是：与$C_c$串联一个**调零电阻**$R_z$，它把零点移到$\omega_z = 1/\bigl[C_c(1/g_{m2} - R_z)\bigr]$（当$R_z = 1/g_{m2}$时移到无穷远，当$R_z > 1/g_{m2}$时移入左半平面，在那里提供超前相位）；以及加一个缓冲器，阻断经$C_c$的前馈电流。

::: algorithm 两级密勒补偿 {#alg-miller}
要使两级放大器单位增益稳定且相位裕度约为$60^\circ$：

1. 把右半平面零点放在远高于交越频率处：$\omega_z = g_{m2}/C_c \ge 10\,\omega_t = 10\,g_{m1}/C_c$，即$g_{m2} \ge 10\,g_{m1}$。
2. 把非主极点放在$\omega_{p2} \approx g_{m2}/C_2 \ge 2.2\,\omega_t$。与第1步结合，得$C_c \ge 0.22\,C_2$。
3. 选定$C_c$，再按所需的单位增益频率取$g_{m1} = \omega_tC_c$。
4. 用完整传递函数[[#eq-miller-tf]]或仿真验证相位裕度，然后可选地加入$R_z \approx 1/g_{m2}$或略大的电阻。
:::

第2步中的数字来自相位预算：当$\omega_{p2} = 2.2\,\omega_t$、$\omega_z = 10\,\omega_t$时，交越处的滞后为$\arctan(1/2.2) + \arctan(0.1) = 24.4^\circ + 5.7^\circ = 30^\circ$，剩下$60^\circ$。

::: example 设计密勒补偿 {#ex-miller}
一个两级CMOS放大器的$g_{m1} = 1\,\mathrm{mS}$，$R_1 = 200\,\mathrm{k\Omega}$，$C_1 = 0.2\,\mathrm{pF}$，$g_{m2} = 10\,\mathrm{mS}$，$R_2 = 20\,\mathrm{k\Omega}$，负载（连同输出节点自身的电容）为$C_2 = 5\,\mathrm{pF}$。(a) 求直流增益、未补偿时的极点，以及作跟随器时的相位裕度。(b) 按[[#alg-miller]]选择$C_c$，并估算极点、零点和单位增益频率。(c) 与精确结果比较。
::: solution
(a) $A_0 = g_{m1}R_1g_{m2}R_2 = 200\times200 = 4\times10^4$（$92\,\mathrm{dB}$）。极点为$1/(2\pi R_1C_1) = 3.98\,\mathrm{MHz}$和$1/(2\pi R_2C_2) = 1.59\,\mathrm{MHz}$。作跟随器时，环路增益在约$500\,\mathrm{MHz}$处穿过单位增益，在那里两个极点都贡献接近$90^\circ$：相位裕度约为$0.6^\circ$。这个放大器几乎会无休止地振铃。

(b) 第1步成立：$g_{m2} = 10\,g_{m1}$。第2步：$C_c \ge 0.22\times5\,\mathrm{pF} = 1.1\,\mathrm{pF}$；取$C_c = 1.1\,\mathrm{pF}$。于是

$$
\begin{aligned}
\omega_t &\approx \frac{g_{m1}}{C_c} = \frac{10^{-3}}{1.1\times10^{-12}} = 9.09\times10^8\,\mathrm{rad/s} \quad (145\,\mathrm{MHz}),\\
\omega_{p1} &\approx \frac{1}{g_{m2}R_2R_1C_c} = \frac{1}{0.01\times2\times10^4\times2\times10^5\times1.1\times10^{-12}} = 2.27\times10^4\,\mathrm{rad/s} \quad (3.6\,\mathrm{kHz}),\\
\omega_{p2} &\approx \frac{g_{m2}C_c}{C_1C_2 + C_c(C_1 + C_2)} = \frac{0.01\times1.1}{1.0 + 5.72}\times10^{12} = 1.64\times10^9\,\mathrm{rad/s} \quad (261\,\mathrm{MHz}),\\
\omega_z &= \frac{g_{m2}}{C_c} = 9.09\times10^9\,\mathrm{rad/s} \quad (1.45\,\mathrm{GHz}).
\end{aligned}
$$

较粗略的$g_{m2}/C_2 = 2\times10^9\,\mathrm{rad/s}$高估了$\omega_{p2}$，因为与$C_c$相比$C_1$并非可以忽略。

(c) 精确计算[[#eq-miller-tf]]，极点位于$2.25\times10^4$和$1.65\times10^9\,\mathrm{rad/s}$，跟随器的环路增益在$129\,\mathrm{MHz}$处穿过单位增益（低于估算值，因为$\omega_{p2}$在那里已经使$\abs{A}$降低），相位裕度为$59^\circ$。加入调零电阻$R_z = 1/g_{m2} = 100\,\Omega$可消除零点，把裕度提高到约$64^\circ$；$R_z = 300\,\Omega$把零点移入左半平面，得到$73^\circ$。
:::
:::

::: quiz
在一个密勒补偿的两级放大器中，补偿电容$C_c$加倍。作跟随器时，单位增益频率$\omega_t$和相位裕度会怎样？
- [ ] $\omega_t$加倍，相位裕度下降。
- [x] $\omega_t$减半，相位裕度上升。
- [ ] 两者都不变，因为直流增益不变。
- [ ] $\omega_t$减半，相位裕度下降，因为右半平面零点下移。
::: solution
由[[#eq-miller-wt]]，$\omega_t \approx g_{m1}/C_c$减半。非主极点$\approx g_{m2}/C_2$几乎不动（略有上升），所以交越频率现在离它更远；虽然零点$g_{m2}/C_c$也减半，但它与$\omega_t$之比不变。净效果是相位裕度增大——对[[#ex-miller]]取$C_c = 2\,\mathrm{pF}$时约为$69^\circ$——代价是带宽。
:::
:::

### 其他补偿方法

当密勒补偿不够或不可行时，还会使用另外几种技术。

- **在反馈网络中进行超前补偿。**在同相或反相放大器的反馈电阻$R_2$两端并联一个小电容，为$\beta(s)$增加一个零点，从而在交越频率附近为$T$提供相位超前。这是解决跨阻放大器输入电容问题的标准办法。
- **去补偿运放。**只打算用于闭环增益高于（比如说）$5$的运放所需的补偿较少，因而能提供更高的增益带宽积。其数据手册会给出最小稳定增益。
- **隔离容性负载。**在输出端、环路之外串联一个小电阻，把负载电容与运放的输出电阻隔开（见[[#exr-capacitive-load]]）。
- **共源共栅（Ahuja）补偿**通过一个共源共栅器件把电容电流反馈回去，无需调零电阻即可消除右半平面零点；**多级嵌套密勒**方案则把这一思想推广到三个或更多增益级；两者在Razavi的书中都有论述。

::: application 容性负载与电缆
数据手册中的相位裕度是以电阻性负载为前提的。运放的开环输出电阻$r_o$（典型值为$20$–$100\,\Omega$）与负载电容$C_L$在环路内形成一个位于$1/(2\pi r_oC_L)$的额外极点。当$r_o = 50\,\Omega$、负载为$10\,\mathrm{nF}$（几十米电缆）时，这个极点位于$318\,\mathrm{kHz}$，远低于$10\,\mathrm{MHz}$运放的交越频率，跟随器的相位裕度骤降到约$10^\circ$。因此，用于驱动电缆、压电执行器和ADC基准输入的运放，其数据手册会给出最大稳定负载电容，或注明“可驱动无限大容性负载”。
:::

::: history
出生于瑞典的贝尔实验室工程师奈奎斯特（Harry Nyquist，1889–1976）于1932年在《贝尔系统技术杂志》（Bell System Technical Journal）上发表了《再生理论》（Regeneration theory），表明反馈放大器的稳定性可以从其环路增益频率响应的图上读出。他的同事伯德（Hendrik Wade Bode，1905–1982）把这变成了设计实践：他1940年关于反馈放大器中衰减与相位之间关系的论文，以及1945年的著作《网络分析与反馈放大器设计》（Network Analysis and Feedback Amplifier Design），引入了增益裕度与相位裕度，以及今天称为伯德图的折线近似。早期的集成运放，如威德拉（Robert Widlar）的μA709（仙童公司，1965年），需要外接补偿元件；由富拉格（David Fullagar）设计的μA741（1968年）集成了一个$30\,\mathrm{pF}$的密勒电容，成为单位增益稳定的标准运放。所罗门（James Solomon）1974年关于单片运放的教程阐明了密勒补偿与压摆率之间的联系。
:::

## 后续内容

密勒补偿被设计进[[electronics-2/operational-amplifier-design]]中的两级运放，在那里补偿电容还决定了**压摆率**。同样的裕度支配着电子学中的每一个环路：稳压器、[[power-electronics/converter-control]]中的电流环，以及锁相环。在[[control-systems/frequency-response-methods]]和[[control-systems/compensator-design]]中，奈奎斯特判据和超前–滞后校正被发展为通用工具。而当相位裕度被有意地设为零时，放大器就变成了振荡器（[[electronics-2/oscillators]]）。

::: summary
- 闭环极点是$1 + T(s) = 0$的根；当它们全部位于左半平面时放大器稳定。
- 单极点环路总是稳定的；两极点环路稳定但可能严重欠阻尼；有三个或更多极点时，一旦$T$足够大环路就会振荡（对三个相同的极点，$A_0\beta \ge 8$）。
- 奈奎斯特判据从$T(j\omega)$读取稳定性：不包围$-1$。对普通放大器，这意味着在$\abs{T} = 1$的频率处相位裕度为正。
- 对带一个额外极点的主极点环路，$Q^2 = \cos\mathrm{PM}/\sin^2\mathrm{PM}$：$45^\circ$给出$23\,\%$的超调，$60^\circ$给出$9\,\%$。
- 跟随器（$\beta = 1$）是最坏情形；在那里稳定的运放是单位增益稳定的。
- 主极点补偿可行，但浪费带宽且需要大电容。
- 密勒补偿使极点分裂：$\omega_{p1} \approx 1/(g_{m2}R_2R_1C_c)$，$\omega_{p2} \approx g_{m2}/C_2$，$\omega_t \approx g_{m1}/C_c$，并在$g_{m2}/C_c$处有一个可由调零电阻消除的右半平面零点。要得到约$60^\circ$，取$g_{m2} \ge 10\,g_{m1}$且$C_c \ge 0.22\,C_2$。
:::

## 习题

::: exercise 由伯德图求相位裕度 {level=1 check="180-90-atan(0.5)*180/pi"}
某环路增益的主极点远低于交越频率，第二个极点位于交越频率的两倍处。相位裕度是多少度？
::: solution
主极点贡献$-90^\circ$，第二个极点贡献$-\arctan(0.5) = -26.6^\circ$。$\mathrm{PM} = 180^\circ - 90^\circ - 26.6^\circ = 63.4^\circ$。
:::
:::

::: exercise 增益裕度 {level=1 check="20*log10(8/5)"}
一个有三个相同极点的放大器在$A_0\beta = 5$下使用。其增益裕度是多少dB？
::: solution
在$\omega_{180} = \sqrt3\,\omega_p$处，$\abs{T} = 5/8$，所以$\mathrm{GM} = -20\log_{10}(5/8) = 4.08\,\mathrm{dB}$（见[[#ex-three-poles]]）。环路是稳定的，但仅仅勉强：$10\,\mathrm{dB}$的增益裕度需要$A_0\beta \le 2.5$。
:::
:::

::: exercise 密勒补偿的单位增益频率 {level=1 check="0.5e-3/(2*pi*2e-12)"}
一个密勒补偿运放的$g_{m1} = 0.5\,\mathrm{mS}$，$C_c = 2\,\mathrm{pF}$。估算其单位增益频率（赫兹）。
::: solution
$f_t \approx g_{m1}/(2\pi C_c) = 5\times10^{-4}/(2\pi\times2\times10^{-12}) = 39.8\,\mathrm{MHz}$。
:::
:::

::: exercise 由相位裕度求超调 {level=2}
一个单位增益缓冲器的相位裕度为$50^\circ$。利用[[#prop-pm-q]]，求闭环$Q$、阻尼比以及其阶跃响应的超调百分比。
::: solution
$Q^2 = \cos50^\circ/\sin^250^\circ = 0.6428/0.5868 = 1.095$，所以$Q = 1.047$，$\zeta = 1/(2Q) = 0.478$。超调为$\exp(-\pi\times0.478/\sqrt{1 - 0.478^2}) = \exp(-1.709) = 18.1\,\%$。
:::
:::

::: exercise 最小稳定增益 {level=2 check="200"}
[[#ex-three-poles]]中的放大器（$A_0 = 1000$，三个极点均在$1\,\mathrm{MHz}$）必须有至少$6\,\mathrm{dB}$的增益裕度。此时它能用于的最小闭环增益是多少？
::: solution
$\mathrm{GM} = -20\log_{10}(A_0\beta/8) \ge 6\,\mathrm{dB}$要求$A_0\beta/8 \le 0.5$，所以$A_0\beta \le 4$，$\beta \le 0.004$。于是闭环增益为$A_0/(1 + A_0\beta) \ge 1000/5 = 200$。若没有裕度要求，极限将是$1000/9 = 111$，与例题相同。
:::
:::

::: exercise 主极点电容 {level=2 check="1/(2*pi*500e3*100)"}
在一个三级放大器中，要在电阻为$500\,\mathrm{k\Omega}$的节点上用一个对地电容产生位于$100\,\mathrm{Hz}$的主极点。求电容值（法拉）。再求：若把电容跨接在后面一个增益为$-500$的反相级两端，起同样作用的密勒电容是多少。
::: solution
$C = 1/(2\pi\times5\times10^5\times100) = 3.18\,\mathrm{nF}$，对集成电路来说太大了。跨接在增益$-500$两端时，节点处看到的密勒电容为$C_c(1 + 500)$，所以$C_c = 3.18\,\mathrm{nF}/501 = 6.35\,\mathrm{pF}$，很容易做在芯片上。
:::
:::

::: exercise 容性负载 {#exr-capacitive-load level=2}
一个$f_t = 10\,\mathrm{MHz}$（单一主极点）、开环输出电阻$r_o = 50\,\Omega$的运放作为跟随器驱动$C_L = 10\,\mathrm{nF}$。(a) 求额外极点的频率。(b) 估算相位裕度。(c) 在输出端、环路之外串联一个电阻$R_{iso}$（反馈取自运放自身的输出引脚）。这改变了什么，代价是什么？
::: solution
(a) $f_L = 1/(2\pi r_oC_L) = 1/(2\pi\times50\times10^{-8}) = 318\,\mathrm{kHz}$。

(b) 环路增益为$T \approx (f_t/jf)/(1 + jf/f_L)$。求解$\abs{T} = 1$得$f_c = 1.77\,\mathrm{MHz}$，在该处额外极点贡献$\arctan(1.77/0.318) = 79.8^\circ$：$\mathrm{PM} \approx 10^\circ$。

(c) 反馈取自$R_{iso}$之前，负载电容就在环路之外：运放看到的是$r_o$加上一个在高频下呈电阻性（$R_{iso}$）的负载，额外极点从$T$中消失，相位裕度恢复到约$90^\circ$。代价是$R_{iso}$与$C_L$现在在放大器之后构成一个位于$1/(2\pi R_{iso}C_L)$的开环低通滤波器，而且负载处的直流精度取决于流过$R_{iso}$的负载电流。一种常见的改进是从负载侧取直流反馈，并通过一个小电容从运放侧取高频反馈。
:::
:::

::: exercise 调零电阻 {level=3}
对[[#ex-miller]]中的密勒补偿放大器，(a) 证明当$R_z$与$C_c$串联时，零点移到$\omega_z = 1/\bigl[C_c(1/g_{m2} - R_z)\bigr]$；(b) 选择$R_z$，使零点落在非主极点$\omega_{p2} = 1.65\times10^9\,\mathrm{rad/s}$上并将其抵消。(c) 为什么在生产中难以保持精确抵消？
::: hint
零点是流过$R_z$–$C_c$支路的电流等于第二级电流$g_{m2}V_1$、从而使输出电压为零的频率。
:::
::: solution
(a) 当$V_o = 0$时，支路电流为$V_1/(R_z + 1/(sC_c))$，第二级吸收$g_{m2}V_1$；要使输出为零，二者必须相等，$g_{m2}(R_z + 1/(sC_c)) = 1$，所以$s = 1/[C_c(1/g_{m2} - R_z)]$。当$R_z < 1/g_{m2}$时它为正（右半平面）；当$R_z > 1/g_{m2}$时它为负（左半平面）。

(b) 位于$-1.65\times10^9\,\mathrm{rad/s}$的左半平面零点需要$C_c(R_z - 1/g_{m2}) = 1/(1.65\times10^9)$，即$R_z - 100\,\Omega = 1/(1.65\times10^9\times1.1\times10^{-12}) = 551\,\Omega$，所以$R_z = 651\,\Omega$。于是放大器表现为单极点放大器，直到电阻引入的、位于$1/(R_zC_1) = 7.7\times10^9\,\mathrm{rad/s}$附近的第三个极点。

(c) $\omega_{p2}$取决于负载电容和$g_{m2}$，它们随负载、温度和工艺变化，而$R_z$（一个电阻或工作在三极管区的MOSFET）的变化方式不同。不能精确抵消的极点–零点对会在阶跃响应中留下缓慢建立的“拖尾”；因此设计者通常把零点放在略高于$\omega_t$处，而不追求精确抵消，并常用电阻跟踪$1/g_{m2}$的MOSFET来实现$R_z$。
:::
:::

::: exercise 一个补偿设计 {level=3}
一个两级运放在驱动$C_2 = 10\,\mathrm{pF}$时必须单位增益稳定，$\mathrm{PM} \approx 60^\circ$，单位增益频率为$20\,\mathrm{MHz}$。利用[[#alg-miller]]求$C_c$、$g_{m1}$和最小的$g_{m2}$。若第二级是$g_m/I_D = 10\,\mathrm{V^{-1}}$的MOSFET，它需要多大的偏置电流？
::: solution
第2步给出$C_c \ge 0.22\times10\,\mathrm{pF} = 2.2\,\mathrm{pF}$。于是$g_{m1} = \omega_tC_c = 2\pi\times2\times10^7\times2.2\times10^{-12} = 0.276\,\mathrm{mS}$。第1步要求$g_{m2} \ge 10\,g_{m1} = 2.76\,\mathrm{mS}$；检验第2步：$g_{m2}/C_2 = 2.76\times10^{-3}/10^{-11} = 2.76\times10^8\,\mathrm{rad/s}$，恰等于$2.2\,\omega_t = 2.2\times1.26\times10^8 = 2.76\times10^8\,\mathrm{rad/s}$，与预期一致。第二级需要$I_D = g_{m2}/10 = 276\,\mu\mathrm{A}$。负载电容决定了功耗：$C_2$减半，第二级电流也可减半。
:::
:::
