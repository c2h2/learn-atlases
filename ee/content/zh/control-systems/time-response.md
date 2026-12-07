问一位工程师一个控制环路好不好，答案通常是一条阶跃响应：给出一个突变的指令，记录输出，然后读出它上升得多快、超调多少、需要多长时间稳定下来以及最终停在哪里。磁盘驱动器的磁头必须在一毫秒内在磁道之间移动，并稳定到磁道宽度的几分之一以内；实验室电源必须在负载阶跃后恢复，而其输出的跳变不超过几十毫伏；打印机的字车必须停在指定的位置而不振铃。这些要求被写成**暂态性能指标**和**稳态误差**，本章把它们与闭环传递函数的极点和零点联系起来。

我们从一阶系统开始，然后推导标准二阶系统的阶跃响应以及峰值时间、超调量和调节时间的公式。实际环路有不止两个极点，而且常常有一个零点，所以接下来我们探讨一对**主导极点**何时能描述一个高阶系统，以及附加的极点和零点有何作用——包括右半平面零点引起的奇特的“反向”响应，它限制了升压变换器的电压环。最后，我们用终值定理计算稳态误差，并说明为什么环路中的积分器能消除它。模型来自[[control-systems/modelling-dynamic-systems]]；二阶系统已在[[signals-systems/laplace-transform]]中介绍过，其电路形式见[[circuits-1/second-order-circuits]]。

## 测试输入与响应指标

控制系统用几种标准输入来测试：**单位阶跃**$u(t)$，其变换为$1/s$（设定值或负载的突变）；**斜坡**$t\,u(t)$，其变换为$1/s^2$（对位置环的恒速指令）；偶尔也用**抛物线**$\tfrac12t^2u(t)$，其变换为$1/s^3$（恒加速度）。对每种输入的响应都由**暂态**和**稳态**组成，前者在稳定系统中逐渐消失，后者保留下来。

::: definition 阶跃响应指标 {#def-specs}
对于单位阶跃响应$y(t)$稳定到终值$y_\infty$的稳定系统：

- **上升时间**$t_r$是从$y_\infty$的$10\,\%$上升到$90\,\%$所用的时间；
- **峰值时间**$t_p$是第一个（也是最大的）极大值出现的时刻；
- **百分比超调量**为$\mathrm{OS} = 100\,(y_{max} - y_\infty)/y_\infty$；
- **调节时间**$t_s$是此后$\abs{y(t) - y_\infty}$保持在规定误差带内的时刻，误差带通常取$y_\infty$的$2\,\%$；
- 对给定的参考输入$r$，**稳态误差**为$e_\infty = \lim_{t\to\infty}\bigl(r(t) - y(t)\bigr)$。
:::

::: warning 分数、百分数与误差带
超调量既有以分数（$M_p = 0.1$）给出的，也有以百分数（$10\,\%$）给出的；下面的公式给出的是分数。$2\,\%$和$5\,\%$的调节误差带都很常见，有些教材对欠阻尼系统使用$0$–$100\,\%$的上升时间。要说明你所用的约定，并确认给你的指标使用的是同一约定。
:::

## 一阶系统

直流增益为$K$、时间常数为$\tau$的一阶系统

$$
G(s) = \frac{K}{\tau s + 1},
$$ {#eq-first-order}

在$s = -1/\tau$处有单个极点。由电压驱动的电机的电枢电流、被加热块体的温度以及RC滤波器的输出都是这样变化的，电感可以忽略的电机上的比例速度环也是如此。

::: proposition 一阶阶跃响应 {#prop-first-order}
[[#eq-first-order]]的单位阶跃响应为$y(t) = K\bigl(1 - e^{-t/\tau}\bigr)$，$t \ge 0$。它在$t = \tau$时达到终值的$63.2\,\%$，上升时间为$t_r = \tau\ln9 = 2.20\tau$，在$t_s = \tau\ln50 = 3.91\tau \approx 4\tau$时进入$2\,\%$误差带，并且从不超调。
:::

::: proof
部分分式给出$Y(s) = K/[s(\tau s + 1)] = K/s - K\tau/(\tau s + 1)$，其反变换为$K(1 - e^{-t/\tau})$。当$e^{-t/\tau} = 1 - f$，即$t = -\tau\ln(1 - f)$时，响应达到$K$的$f$倍。所以$t_{10} = 0.105\tau$，$t_{90} = 2.303\tau$，$t_r = \tau\ln(0.9/0.1) = \tau\ln9$；当$e^{-t/\tau} = 0.02$，即$t = \tau\ln50$时，进入$2\,\%$误差带。响应是单调的，因为它的导数$(K/\tau)e^{-t/\tau}$从不变号。
:::

极点位置说明了一切：把极点移到左半平面中两倍远处，响应中的每个时间都减半。这正是在[[control-systems/modelling-dynamic-systems#ex-speed-loop]]中反馈对电机所做的：环路把极点到原点的距离乘以$1 + L(0)$。

## 二阶系统

位置伺服——反馈的是电机的转角而不是转速——是经典的二阶环路。采用一阶电机模型$\Omega/V = K_m/(\tau s + 1)$，转角为$\Theta = \Omega/s$，在单位反馈环路中加一个比例放大器$K_a$，得到

$$
\frac{\Theta(s)}{R(s)} = \frac{K_aK_m/\tau}{s^2 + s/\tau + K_aK_m/\tau}.
$$ {#eq-servo}

这就是自然频率为$\omega_n$、阻尼比为$\zeta$的**标准二阶系统**$\omega_n^2/(s^2 + 2\zeta\omega_ns + \omega_n^2)$；对该伺服系统，$\omega_n^2 = K_aK_m/\tau$，$2\zeta\omega_n = 1/\tau$。增大放大器增益会提高$\omega_n$，但由于$2\zeta\omega_n$固定，$\zeta$会按$1/\sqrt{K_a}$的比例降低。只拧一个旋钮无法同时获得快速性和阻尼，这是贯穿本课程的种种权衡的第一个迹象。

::: theorem 欠阻尼阶跃响应 {#thm-step-second}
当$0 < \zeta < 1$时，标准二阶系统的极点为$s = -\sigma \pm j\omega_d$，其中$\sigma = \zeta\omega_n$，**阻尼自然频率**为$\omega_d = \omega_n\sqrt{1 - \zeta^2}$，其单位阶跃响应为

$$
y(t) = 1 - \frac{e^{-\zeta\omega_nt}}{\sqrt{1 - \zeta^2}}\sin\bigl(\omega_dt + \phi\bigr),\qquad \phi = \arccos\zeta,\quad t \ge 0.
$$ {#eq-step-second}
:::

::: proof
$Y(s) = \omega_n^2/[s(s^2 + 2\zeta\omega_ns + \omega_n^2)]$。保留二次式不分解，作部分分式：

$$
Y(s) = \frac1s - \frac{s + 2\zeta\omega_n}{(s + \sigma)^2 + \omega_d^2} = \frac1s - \frac{s + \sigma}{(s + \sigma)^2 + \omega_d^2} - \frac{\sigma}{\omega_d}\,\frac{\omega_d}{(s + \sigma)^2 + \omega_d^2},
$$

因为$(s + \sigma)^2 + \omega_d^2 = s^2 + 2\zeta\omega_ns + \omega_n^2$。利用余弦和正弦的频移变换，

$$
y(t) = 1 - e^{-\sigma t}\Bigl(\cos\omega_dt + \frac{\zeta}{\sqrt{1 - \zeta^2}}\sin\omega_dt\Bigr).
$$

括号等于$\dfrac{1}{\sqrt{1 - \zeta^2}}\bigl(\sqrt{1 - \zeta^2}\cos\omega_dt + \zeta\sin\omega_dt\bigr) = \dfrac{\sin(\omega_dt + \phi)}{\sqrt{1 - \zeta^2}}$，其中$\sin\phi = \sqrt{1 - \zeta^2}$，$\cos\phi = \zeta$。
:::

::: proposition 二阶系统的暂态指标 {#prop-specs}
当$0 < \zeta < 1$时，阶跃响应[[#eq-step-second]]满足

$$
t_p = \frac{\pi}{\omega_d},\qquad M_p = e^{-\pi\zeta/\sqrt{1 - \zeta^2}},\qquad t_s \approx \frac{4}{\zeta\omega_n}\ \ (2\,\%),
$$ {#eq-specs}

反过来，给出超调量$M_p$的阻尼比为

$$
\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + \ln^2M_p}} .
$$ {#eq-zeta-from-os}

上升时间没有封闭形式；拟合曲线$\omega_nt_r \approx 1 + 1.039\zeta - 0.417\zeta^2 + 1.768\zeta^3$在$0 < \zeta < 0.9$时精确到百分之几。
:::

::: proof
冲激响应是阶跃响应的导数，$\omega_n^2/[(s + \sigma)^2 + \omega_d^2]$的反变换给出$\dot y(t) = (\omega_n/\sqrt{1 - \zeta^2})\,e^{-\sigma t}\sin\omega_dt$。对$t > 0$，它首次为零是在$\omega_dt = \pi$处，这就是$t_p$。在那里$\sin(\pi + \phi) = -\sin\phi = -\sqrt{1 - \zeta^2}$，所以$y(t_p) = 1 + e^{-\sigma\pi/\omega_d}$，而$\sigma/\omega_d = \zeta/\sqrt{1 - \zeta^2}$给出$M_p$。取对数，$\ln M_p\sqrt{1 - \zeta^2} = -\pi\zeta$；两边平方并解出$\zeta$，得到[[#eq-zeta-from-os]]。对于调节时间，与$1$的偏差以**包络线**$e^{-\sigma t}/\sqrt{1 - \zeta^2}$为界；忽略因子$1/\sqrt{1 - \zeta^2}$，当$\sigma t = \ln50 = 3.9 \approx 4$时它降到$0.02$以下。
:::

估计式$t_s \approx 4/(\zeta\omega_n)$是基于包络线的一个界；实际的调节时间随着相继的峰值落入误差带而阶跃式地跳变，并且常常略短一些。对$\zeta = 0.5$，精确的$2\,\%$调节时间为$8.08/\omega_n$，估计值为$8.0/\omega_n$；对$\zeta = 0.7$，精确值为$5.98/\omega_n$，估计值为$5.7/\omega_n$。

::: widget plot
f: 1 - exp(-c*w*x)/sqrt(1 - c^2)*sin(w*sqrt(1 - c^2)*x + acos(c)); 1 + exp(-c*w*x)/sqrt(1 - c^2); 1 - exp(-c*w*x)/sqrt(1 - c^2)
x: 0, 12
y: 0, 2
sliders: c=0.5:0.05:0.95:0.01; w=1:0.5:3:0.1
hlines: 1.02; 0.98
labels: y(t); \text{包络线}; \text{包络线}
caption: 阻尼比为$c = \zeta$、自然频率为$w = \omega_n$（rad/s）的标准二阶系统的阶跃响应，以及衰减的包络线$1 \pm e^{-\zeta\omega_nt}/\sqrt{1 - \zeta^2}$和$2\,\%$误差带。固定$c$改变$w$：整个响应在时间上被压缩，但超调量不变——超调量只取决于$\zeta$。改变$c$：峰值下降，响应最后一次离开误差带的位置大致就是包络线进入误差带之处。
:::

### 作为s平面区域的性能指标

公式[[#eq-specs]]各自只依赖于极点位置的一个坐标。超调量只依赖于$\zeta = \cos\theta$，其中$\theta$是极点与负实轴之间的夹角：位于从原点出发的同一条射线上的极点具有相同的超调量。调节时间依赖于实部$\sigma = \zeta\omega_n$：位于同一条竖直线上的极点稳定得一样快。峰值时间依赖于虚部$\omega_d$。因此，“超调量低于$10\,\%$且调节时间低于$0.1\,\mathrm{s}$”这样的指标就变成$s$平面中的一个区域：在以负实轴为中心、半角为$\arccos0.59 = 54^\circ$的楔形内，并且在直线$\sigma = 4/0.1 = 40\,\mathrm{s^{-1}}$的左侧。[[control-systems/root-locus]]中的根轨迹法就是通过把闭环极点引入这样的区域来设计控制器的。

::: example 设计超调量为10 %的位置伺服 {#ex-servo}
[[control-systems/modelling-dynamic-systems#ex-motor]]中的电机，一阶模型为$K_m = 19.84\,\mathrm{rad\,s^{-1}/V}$，$\tau = 15.87\,\mathrm{ms}$，用于带比例放大器的单位反馈位置环[[#eq-servo]]。选择放大器增益$K_a$（单位V/rad）使超调量为$10\,\%$，并求$\omega_n$、$t_p$、$t_r$和$t_s$。
::: solution
由[[#eq-zeta-from-os]]，$M_p = 0.1$要求

$$
\zeta = \frac{-\ln0.1}{\sqrt{\pi^2 + \ln^20.1}} = \frac{2.303}{3.895} = 0.591 .
$$

由$2\zeta\omega_n = 1/\tau$，$\omega_n = 1/(2\times0.591\times0.01587) = 53.3\,\mathrm{rad/s}$，再由$\omega_n^2 = K_aK_m/\tau$，

$$
K_a = \frac{\omega_n^2\tau}{K_m} = \frac{53.3^2\times0.01587}{19.84} = 2.27\,\mathrm{V/rad}.
$$

于是$\omega_d = 53.3\sqrt{1 - 0.349} = 43.0\,\mathrm{rad/s}$，$t_p = \pi/43.0 = 73\,\mathrm{ms}$，拟合曲线给出$t_r \approx 1.83/53.3 = 34\,\mathrm{ms}$，估计值$t_s \approx 4/(\zeta\omega_n) = 4/31.5 = 127\,\mathrm{ms}$。对该环路进行仿真，得到在$73\,\mathrm{ms}$处恰好$10.0\,\%$的超调量，$t_r = 34\,\mathrm{ms}$，$t_s = 111\,\mathrm{ms}$——包络线估计是保守的。要在相同超调量下更快地稳定，需要移动$\sigma = 1/(2\tau) = 31.5\,\mathrm{s^{-1}}$，而比例控制无法改变它：我们将需要一个校正器（[[control-systems/compensator-design]]）。
:::
:::

::: quiz
两个闭环的主导极点分别位于$-2 \pm 6j$和$-6 \pm 6j$。下列哪个说法正确？
- [ ] 它们的超调量相同，因为它们的虚部相等。
- [x] 它们的峰值时间相同，但第二个稳定得更快，超调也更小。
- [ ] 它们的调节时间相同。
- [ ] 第一个稳定得更快，因为它的极点离原点更近。
::: solution
峰值时间$\pi/\omega_d$只依赖于虚部，两者都是$6\,\mathrm{rad/s}$，所以两种情况下都有$t_p = 0.52\,\mathrm{s}$。调节时间$\approx 4/\sigma$，第一个为$2\,\mathrm{s}$，第二个为$0.67\,\mathrm{s}$。阻尼比分别为$\cos\theta = 2/\sqrt{40} = 0.32$（超调量$35\,\%$）和$6/\sqrt{72} = 0.71$（超调量$4.3\,\%$）。
:::
:::

## 附加的极点与零点

实际环路有不止两个极点——电机的电气极点、传感器滤波器、放大器的带宽——并且常常有零点，它们来自校正器或被控对象本身。如果有一对极点占主导，二阶公式仍然有用。

::: definition 主导极点 {#def-dominant}
稳定系统的一个极点（或一对复极点）称为**主导**的，如果其他每个极点都位于远得多的左侧——常用的经验法则是到虚轴的距离至少为其五倍——并且没有零点靠近它。此时响应近似为仅由主导极点产生的响应，其直流增益取整个系统的直流增益。

:::

原因在于，每个极点的留数决定其对应项的幅值，而实部决定该项衰减得多快；远在左侧的极点所贡献的项既小，又在主导调节时间的一小部分内就消失了。这条法则只是经验法则，下一个例子说明了这一点。

::: example 多远才算足够远？ {#ex-extra-pole}
系统$G(s) = \dfrac{p}{(s^2 + s + 1)(s + p)}$有主导极点对$\zeta = 0.5$，$\omega_n = 1$（单独时：超调量$16.3\,\%$，$t_p = 3.63\,\mathrm{s}$），以及一个位于$-p$的实极点。当$p = 10, 5, 2, 1, 0.5$时，超调量和峰值时间如何变化？
::: solution
对阶跃响应进行仿真（各种情况下直流增益均为$1$）：

| $p$ | $10$ | $5$ | $2$ | $1$ | $0.5$ |
|---|---|---|---|---|---|
| 超调量 | $16.2\,\%$ | $15.9\,\%$ | $13.9\,\%$ | $8.1\,\%$ | 无 |
| $t_p$（s） | $3.73$ | $3.85$ | $4.23$ | $4.92$ | — |

当实极点在左侧的距离是极点对（$\sigma = 0.5$）的十倍时，响应与二阶响应无法区分；五倍时相差在百分之几以内。当附加极点向极点对靠近时，它使响应变慢并减小超调量；在$p = 0.5$时，它本身成为主导极点：响应变成一个迟缓的、单调的、本质上一阶的上升。附加极点总是增加滞后；它从不使系统变快。
:::
:::

零点的作用则不同。把在$s = -z$处有一个零点的系统写成$G(s) = (1 + s/z)G_0(s)$，其中$G_0$具有相同的极点和直流增益。

::: proposition 零点对阶跃响应的影响 {#prop-zero}
若$y_0(t)$是$G_0(s)$的阶跃响应，则$G(s) = (1 + s/z)G_0(s)$的阶跃响应为

$$
y(t) = y_0(t) + \frac{1}{z}\,\dot y_0(t).
$$ {#eq-zero}

左半平面零点（$z > 0$）加上$y_0$的导数的一个倍数，这会加快上升并增大超调量，零点离原点越近，效果越明显。右半平面零点（$z < 0$）减去导数，所以响应首先向错误的方向运动（**负调**）。
:::

::: proof
$Y(s) = G_0(s)/s + (1/z)\,sG_0(s)/s$。第一项是$y_0$的变换，而把变换乘以$s$对应于求导（对严格正则的$G_0$，$y_0(0) = 0$）。在$t = 0^+$时，$\dot y_0 > 0$而$y_0 \approx 0$，所以当$z < 0$时，和在开始时为负。
:::

对于极点对$\zeta = 0.5$，$\omega_n = 1$，位于$-5$的零点使超调量从$16.3\,\%$升至$16.7\,\%$，位于$-2$时升至$19.1\,\%$，位于$-1$时升至$29.8\,\%$，位于$-0.5$时升至$70\,\%$。位于$+1$的右半平面零点使响应在上升之前先下探到$-0.28$——超调量也升高了，达到$20.9\,\%$。

::: widget plot
f: 1 - exp(-c*x)/sqrt(1 - c^2)*sin(sqrt(1 - c^2)*x + acos(c)) + k*exp(-c*x)/sqrt(1 - c^2)*sin(sqrt(1 - c^2)*x); 1 - exp(-c*x)/sqrt(1 - c^2)*sin(sqrt(1 - c^2)*x + acos(c))
x: 0, 14
y: -0.8, 2
sliders: k=0.5:-1.5:1.5:0.05; c=0.5:0.2:0.9:0.05
hlines: 1
labels: \text{有零点}; \text{无零点}
caption: $(1 + s/z)/(s^2 + 2\zeta s + 1)$的阶跃响应（蓝色）与去掉零点后同一系统的阶跃响应（橙色），时间以$1/\omega_n$为单位，滑块为$k = 1/z$和$c = \zeta$。正的$k$对应位于$s = -1/k$的左半平面零点：响应上升更快，超调更大。把$k$拖到零以下：零点移入右半平面，响应一开始就朝错误的方向走。
:::

::: application 升压变换器的右半平面零点
平均化的升压变换器的控制-输出传递函数有一个位于$\omega_z = (1 - D)^2R/L$的右半平面零点，其中$D$是占空比，$R$是负载。当控制器为提高输出而增大占空比时，电感在每个周期中接到输出端的时间比例变小，所以在电感电流建立起来的过程中，输出先是**下降**，然后才上升。对于$V_{in} = 5\,\mathrm{V}$，$V_o = 12\,\mathrm{V}$（$D = 0.583$），$R = 12\,\Omega$，$L = 10\,\mathrm{\mu H}$，零点位于$2.08\times10^5\,\mathrm{s^{-1}}$（$33\,\mathrm{kHz}$）。任何控制器都无法消除被控对象的右半平面零点——抵消它需要一个不稳定极点——所以升压变换器的电压环在设计时使穿越频率远低于该零点，通常为其五分之一或更低（[[power-electronics/converter-control]]）。
:::

## 稳态误差

暂态告诉我们输出如何到达终点；稳态误差告诉我们它最终停在哪里。对于环路增益为$L(s)$的单位反馈环路，误差为

$$
E(s) = R(s) - Y(s) = \frac{1}{1 + L(s)}\,R(s).
$$ {#eq-error}

函数$S(s) = 1/(1 + L(s))$称为**灵敏度函数**；它在[[control-systems/frequency-response-methods]]中作为鲁棒性的一种度量再次出现。若闭环稳定，则终值定理（[[circuits-2/laplace-circuit-analysis#thm-ivt-fvt]]）给出$e_\infty = \lim_{s\to0}sE(s)$。

::: definition 系统型别与误差系数 {#def-type}
把环路增益写成$L(s) = \dfrac{K\,N(s)}{s^N D(s)}$，其中$N(0) = D(0) = 1$。整数$N$，即环路中积分器（位于原点的极点）的个数，称为系统的**型别**。**位置误差系数**、**速度误差系数**和**加速度误差系数**为

$$
K_p = \lim_{s\to0}L(s),\qquad K_v = \lim_{s\to0}sL(s),\qquad K_a = \lim_{s\to0}s^2L(s).
$$ {#eq-error-constants}
:::

::: theorem 单位反馈环路的稳态误差 {#thm-ss-error}
若闭环稳定，则稳态误差为

| 环路型别 | 阶跃$r = u(t)$ | 斜坡$r = t\,u(t)$ | 抛物线$r = \tfrac12t^2u(t)$ |
|---|---|---|---|
| $0$ | $\dfrac{1}{1 + K_p}$ | $\infty$ | $\infty$ |
| $1$ | $0$ | $\dfrac{1}{K_v}$ | $\infty$ |
| $2$ | $0$ | $0$ | $\dfrac{1}{K_a}$ |
:::

::: proof
对阶跃，$e_\infty = \lim_{s\to0}s\cdot\frac{1}{s}\cdot\frac{1}{1 + L(s)} = \frac{1}{1 + K_p}$；对0型系统$K_p$有限，对1型或更高型系统$K_p$为无穷大。对斜坡，$e_\infty = \lim_{s\to0}\frac{1}{s + sL(s)} = \frac{1}{\lim sL(s)} = \frac{1}{K_v}$，其中对0型系统$K_v = 0$，对1型系统$K_v$有限，对2型或更高型系统$K_v$为无穷大。对抛物线，用$1/s^3$作同样的论证给出$1/K_a$。
:::

这个定理有简单的物理解释。在1型环路中，误差与输出之间有一个积分器；只有当它的输入为零时，它的输出才能保持恒定，所以恒定的输出要求误差为零。为了跟随斜坡，积分器的输出必须稳定地增长，这需要一个恒定的输入：一个与斜坡速率成正比的恒定误差。

::: example 跟随斜坡 {#ex-ramp}
命令[[#ex-servo]]中的伺服系统跟踪一个以$2\,\mathrm{rad/s}$增大的转角。求稳态跟踪误差。然后证明对这个环路有$K_v = \omega_n/(2\zeta)$，并加以评论。
::: solution
环路增益为$L(s) = K_aK_m/[s(\tau s + 1)]$，为1型，$K_v = K_aK_m = 2.27\times19.84 = 45.1\,\mathrm{s^{-1}}$。斜率为$2\,\mathrm{rad/s}$的斜坡给出$e_\infty = 2/45.1 = 0.044\,\mathrm{rad}$（$2.5^\circ$）。由$\omega_n^2 = K_aK_m/\tau$和$2\zeta\omega_n = 1/\tau$，

$$
K_v = K_aK_m = \omega_n^2\tau = \frac{\omega_n^2}{2\zeta\omega_n} = \frac{\omega_n}{2\zeta}.
$$

在比例控制下，更小的跟踪误差（更大的$K_v$）只能以更小的阻尼为代价换取。滞后校正器（[[control-systems/compensator-design]]）只提高低频增益，从而打破了这种联系。
:::
:::

### 扰动与积分器的位置

误差系数描述的是跟踪。对于扰动，重要的是积分器相对于扰动进入点的位置。

::: example 位置伺服上的负载转矩 {#ex-disturbance}
[[#ex-servo]]中的伺服系统承受恒定的负载转矩$\tau_L = 10\,\mathrm{mN\,m}$。利用电机的扰动增益$K_d = 794\,\mathrm{rad\,s^{-1}/(N\,m)}$（[[control-systems/modelling-dynamic-systems#ex-motor]]），求$r = 0$时的稳态转角误差。
::: solution
转角为$\Theta = \frac{1}{s}\bigl[G_v(s)K_a(R - \Theta) - G_d(s)T_L\bigr]$，其中$G_v = K_m/(\tau s + 1)$，$G_d = K_d/(\tau s + 1)$。乘以$s(\tau s + 1)$并令$R = 0$，

$$
\Theta(s) = \frac{-K_d}{\tau s^2 + s + K_aK_m}\,T_L(s).
$$

对恒定转矩，终值定理给出$\theta_\infty = -K_d\tau_L/(K_aK_m) = -794\times0.01/45.1 = -0.176\,\mathrm{rad}$，约$10^\circ$。该环路是1型的，能完美地跟随$r$的阶跃，但负载转矩的阶跃却留下误差，因为积分器（电机的转角是转速的积分）位于转矩进入点**之后**。为了以零转角误差承受负载转矩，控制器必须在其输入误差为零时输出一个稳定的电压——只有控制器中的积分器才能做到这一点。这是PID控制中积分项的主要理由（[[control-systems/pid-control]]）。
:::
:::

::: quiz
单位反馈环路有$L(s) = \dfrac{20(s + 2)}{s(s + 1)(s + 10)}$且是稳定的。对单位斜坡的稳态误差是多少？
- [ ] $0$
- [x] $0.25$
- [ ] $1/21$
- [ ] 无穷大
::: solution
该环路为1型，$K_v = \lim_{s\to0}sL(s) = 20\times2/(1\times10) = 4$，所以$e_\infty = 1/K_v = 0.25$。阶跃误差为零；抛物线误差将为无穷大。（该环路是稳定的：特征多项式$s^3 + 11s^2 + 30s + 40$的系数为正且$11\times30 > 40$，[[control-systems/stability]]将说明这是必需的。）
:::
:::

::: warning 终值定理要求闭环稳定
$\lim_{s\to0}sE(s)$总会返回一个数，但只有当$sE(s)$的极点全部位于左半平面时，这个数才是稳态误差。把它用于不稳定的环路，它会对一个实际上无界增长的响应报告一个小的有限误差。先检查稳定性（[[control-systems/stability]]）。
:::

::: history
这里使用的性能指标源于20世纪30年代的伺服机构研究。麻省理工学院的哈罗德·黑曾（Harold Hazen）于1934年发表了《伺服机构理论》（Theory of servo-mechanisms），创造了这个词，并分析了位置控制系统的暂态响应和稳态误差，包括它们对斜坡的响应。第二次世界大战期间，麻省理工学院辐射实验室和贝尔实验室的火炮指挥仪与雷达跟踪项目使阶跃响应指标、误差系数和系统型别成为标准做法；战时的成果被收集在詹姆斯（James）、尼科尔斯（Nichols）和菲利普斯（Phillips）的《伺服机构理论》（*Theory of Servomechanisms*，1947）中，这是第一本反馈控制教科书。
:::

## 后续内容

决定暂态的极点位置是闭环极点，即$1 + L(s) = 0$的根。它们是否全部位于左半平面是[[control-systems/stability]]的主题；它们如何随增益变化而移动则是[[control-systems/root-locus]]的内容。主导极点对公式[[#eq-specs]]是[[control-systems/compensator-design]]的设计目标，误差系数是积分作用和滞后校正所要改善的，而超调量和调节时间在频域中的对应物——相位裕度和穿越频率——出现在[[control-systems/frequency-response-methods]]中。

::: summary
- 一阶系统$K/(\tau s + 1)$的上升时间为$t_r = 2.2\tau$，调节时间为$t_s \approx 4\tau$，从不超调。
- 标准二阶系统有$t_p = \pi/\omega_d$，超调量$e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$，$t_s \approx 4/(\zeta\omega_n)$；超调量只依赖于$\zeta$，调节时间只依赖于极点的实部。
- 性能指标定义了$s$平面中的一个区域：超调量对应一个楔形，调节时间对应一个半平面。
- 当其他极点在左侧的距离至少约为五倍时，一对极点占主导；附加极点使响应变慢并减小超调量。
- 零点给响应加上$(1/z)\dot y_0$：左半平面零点增大超调量，右半平面零点引起负调且无法被抵消。
- 在单位反馈下误差为$R/(1 + L)$；$N$型环路以零误差跟随直到$t^{N-1}$的输入，以误差$1/K_p$、$1/K_v$或$1/K_a$跟随$t^N$。
- 要抑制恒定扰动，积分器必须位于误差与扰动进入点之间。
:::

## 习题

::: exercise 一阶系统的调节 {level=1 check="-2e-3*ln(0.05)"}
一个电流环表现为$\tau = 2\,\mathrm{ms}$的一阶系统。它的阶跃响应需要多长时间（以秒计）才能达到终值的$95\,\%$？
::: solution
$1 - e^{-t/\tau} = 0.95$给出$t = \tau\ln20 = 2\,\mathrm{ms}\times3.00 = 5.99\,\mathrm{ms}$——即熟悉的“三个时间常数达到$95\,\%$”。
:::
:::

::: exercise 由阻尼求超调量 {level=1 check="100*exp(-pi*0.4/sqrt(1 - 0.16))"}
一个二阶系统的$\zeta = 0.4$。求它的百分比超调量。
::: solution
$M_p = e^{-\pi\times0.4/\sqrt{0.84}} = e^{-1.371} = 0.254$，超调量为$25.4\,\%$。
:::
:::

::: exercise 读出极点位置 {level=1 check="pi/4"}
一个系统的极点位于$s = -3 \pm 4j$，没有零点。求$\zeta$、$\omega_n$、估计的$2\,\%$调节时间和峰值时间（峰值时间以秒给出）。
::: solution
$\omega_n = \abs{-3 + 4j} = 5\,\mathrm{rad/s}$，$\zeta = 3/5 = 0.6$，$t_s \approx 4/3 = 1.33\,\mathrm{s}$，$t_p = \pi/4 = 0.785\,\mathrm{s}$。超调量为$e^{-\pi\times0.6/0.8} = 9.5\,\%$。
:::
:::

::: exercise 由阶跃响应辨识系统 {level=2}
对一个闭环进行阶跃试验，显示超调量为$25\,\%$，峰值出现在$10\,\mathrm{ms}$，终值等于指令值。假设是标准二阶响应，求$\zeta$和$\omega_n$，并预测$2\,\%$调节时间。
::: solution
由[[#eq-zeta-from-os]]，$\zeta = 1.386/\sqrt{9.870 + 1.922} = 0.404$。由$t_p = \pi/\omega_d$，$\omega_d = 314.2\,\mathrm{rad/s}$，所以$\omega_n = 314.2/\sqrt{1 - 0.163} = 343\,\mathrm{rad/s}$。于是$t_s \approx 4/(0.404\times343) = 28.9\,\mathrm{ms}$。
:::
:::

::: exercise 这对极点是主导的吗？ {level=2}
把$G(s) = 160/[(s^2 + 4s + 8)(s + 20)]$的阶跃响应与其主导极点近似的阶跃响应进行比较。给出该近似（具有正确的直流增益）以及两者的超调量和峰值时间。
::: solution
极点对$s^2 + 4s + 8$有$\omega_n = 2.83\,\mathrm{rad/s}$，$\zeta = 0.707$，实部为$-2$；位于$-20$的第三个极点在左侧的距离是它的十倍。保持直流增益$160/(8\times20) = 1$的近似为$8/(s^2 + 4s + 8)$，超调量为$4.3\,\%$，$t_p = \pi/2 = 1.57\,\mathrm{s}$。对完整系统仿真，得到在$1.63\,\mathrm{s}$处$4.3\,\%$的超调量：附加极点增加了约$1/20\,\mathrm{s}$的小延迟，除此之外没有可见的变化。
:::
:::

::: exercise 速度误差系数 {level=2 check="0.1"}
单位反馈环路有$L(s) = 50/(s(s + 5))$。求对斜坡$r(t) = t$的稳态误差（以输入的单位计）。
::: solution
$K_v = \lim_{s\to0}sL(s) = 50/5 = 10\,\mathrm{s^{-1}}$，所以$e_\infty = 1/K_v = 0.1$。该环路是稳定的（$s^2 + 5s + 50$的系数为正），所以结果有效。它的阻尼比为$5/(2\sqrt{50}) = 0.35$：斜坡误差不错，但超调量为$30\,\%$。
:::
:::

::: exercise 升压变换器的零点 {level=2 check="(1 - 0.5)^2*6/22e-6"}
一个升压变换器把$12\,\mathrm{V}$升至$24\,\mathrm{V}$（$D = 0.5$），负载$R = 6\,\Omega$，$L = 22\,\mathrm{\mu H}$。求其控制-输出传递函数的右半平面零点（单位$\mathrm{s^{-1}}$，即rad/s），并为其电压环建议一个最大穿越频率。
::: solution
$\omega_z = (1 - D)^2R/L = 0.25\times6/(22\times10^{-6}) = 6.82\times10^4\,\mathrm{s^{-1}}$，即$10.9\,\mathrm{kHz}$。按照穿越频率至多为零点频率五分之一的规则，电压环的穿越频率应低于约$2\,\mathrm{kHz}$。重载时（$R$小）零点下移，所以只有当$6\,\Omega$是最重的负载时，这才是最坏情况。
:::
:::

::: exercise 用速度反馈进行设计 {level=3}
给[[#ex-servo]]中的伺服系统（$K_m = 19.84\,\mathrm{rad\,s^{-1}/V}$，$\tau = 15.87\,\mathrm{ms}$）加上测速发电机内环，使其闭环传递函数为$\Theta/R = K_aK_m/[\tau s^2 + (1 + K_mK_t)s + K_aK_m]$（见[[control-systems/modelling-dynamic-systems]]中的习题“带内环的环路”）。选择$K_a$和$K_t$使$\zeta = 0.7$，$\omega_n = 100\,\mathrm{rad/s}$。求所得的超调量、调节时间和速度误差系数，并与[[#ex-servo]]比较。
::: solution
除以$\tau$：$\omega_n^2 = K_aK_m/\tau$，$2\zeta\omega_n = (1 + K_mK_t)/\tau$。因此$K_a = \omega_n^2\tau/K_m = 10^4\times0.01587/19.84 = 8.00\,\mathrm{V/rad}$，且$1 + K_mK_t = 2\times0.7\times100\times0.01587 = 2.222$，所以$K_t = 1.222/19.84 = 0.0616\,\mathrm{V\,s/rad}$。超调量为$4.6\,\%$，$t_s \approx 4/70 = 57\,\mathrm{ms}$，而没有测速发电机时为$10\,\%$和$111\,\mathrm{ms}$。代价是斜坡误差：测速发电机在环内时，1型环路增益为$L = K_aK_m/[s(\tau s + 1 + K_mK_t)]$，所以$K_v = K_aK_m/2.222 = 71.4\,\mathrm{s^{-1}}$——由于$K_a$更大，仍优于$45\,\mathrm{s^{-1}}$，但小于单独取$K_a = 8$时所能得到的$159\,\mathrm{s^{-1}}$。
:::
:::

::: exercise 有零点时的峰值时间与超调量 {level=3}
(a) 利用[[#eq-zero]]，证明对$G(s) = (1 + s/z)\omega_n^2/(s^2 + 2\zeta\omega_ns + \omega_n^2)$，只要右端有定义，响应在$\tan(\omega_dt) = \sqrt{1 - \zeta^2}/(\zeta - \omega_n/z)$处有峰值。(b) 对$\zeta = 0.5$，$\omega_n = 1$，$z = 1$计算峰值时间，并与正文中给出的$29.8\,\%$超调量相核对。
::: hint
对$y = y_0 + \dot y_0/z$求导，并利用[[#prop-specs]]的证明中$\dot y_0$的表达式。
:::
::: solution
(a) 由$\dot y_0 = (\omega_n/\sqrt{1 - \zeta^2})\,e^{-\sigma t}\sin\omega_dt$，

$$
\dot y = \dot y_0 + \frac{\ddot y_0}{z} = \frac{\omega_ne^{-\sigma t}}{\sqrt{1 - \zeta^2}}\Bigl[\sin\omega_dt + \frac{1}{z}\bigl(\omega_d\cos\omega_dt - \sigma\sin\omega_dt\bigr)\Bigr].
$$

令括号为零：$\sin\omega_dt\,(1 - \sigma/z) = -(\omega_d/z)\cos\omega_dt$，即$\tan\omega_dt = -\omega_d/(z - \sigma)$。分子分母同除以$\omega_n$，并利用$\sigma = \zeta\omega_n$，得$\tan\omega_dt = \sqrt{1 - \zeta^2}/(\zeta - \omega_n/z)$。

(b) $\tan(0.866t) = 0.866/(0.5 - 1) = -1.732$；第一个正解为$0.866t = 2\pi/3$，$t = 2.418\,\mathrm{s}$。在那里$y = 1 - \frac{e^{-1.209}}{0.866}\sin(2.094 + 1.047) + \frac{e^{-1.209}}{0.866}\sin2.094 = 1 + 0 + 0.3447\times0.866 = 1.298$：超调量为$29.8\,\%$，与给出的值一致。零点使峰值从$3.63\,\mathrm{s}$提前到$2.42\,\mathrm{s}$。
:::
:::
