1888年，伽利略·费拉里斯（Galileo Ferraris）与尼古拉·特斯拉（Nikola Tesla）各自独立地发表了同一个惊人的发现：如果两三个相互成一定角度放置的固定线圈中通以在时间上相差适当相位角的交流电流，它们共同产生的磁场就不只是脉动，而是**旋转**的——平稳地、以恒定强度旋转，就好像有一块磁铁在其中转动一样。使它转动并不需要任何运动部件。正是这一旋转磁场造就了三相电力的存在；它是驱动世界上大部分工业的感应电动机的工作原理，也是产生世界上大部分电能的同步发电机的工作原理。

本章在分别讨论感应电机与同步电机之前，先建立交流电机的共同理论。我们首先描述单个线圈在气隙中的磁动势及其基波空间分量，并为多极电机引入**电角度**。然后我们看到实际绕组如何分布在许多槽中并采用短距，并定义**绕组系数**——它衡量这样做的代价以及它所消除的谐波。核心结果——对称多相绕组的**旋转磁场**——由三角运算得出。最后我们推导被旋转磁场扫过的绕组中的**感应电压**，以及定子磁场与转子磁场之间的**转矩**，每一种交流电机模型都由这两个方程建立。三相电路来自[[circuits-2/three-phase-circuits]]，能量法来自[[electric-machines/energy-conversion]]。

## 线圈的气隙磁动势

交流电机有一个叠片铁制成的圆柱形定子，其内表面开槽，还有一个圆柱形转子，两者之间隔着一个小而均匀的气隙$g$（零点几毫米到几厘米）。由于铁的磁导率远大于气隙，绕组的磁动势几乎全部用于驱动磁通两次穿过气隙：一次向外，一次返回。气隙是磁场起作用的地方。

首先考虑一个$N_c$匝、通以电流$i$的单线圈，它的两个边位于径向相对的两个槽中，即两极电机中的一个**整距**线圈。从线圈的磁轴起沿气隙度量角度$\theta$。由安培环路定律，任何在$\theta$与$\theta + \pi$处两次穿过气隙的闭合路径都包围线圈的全部电流$N_ci$；由对称性，两次穿越各占一半。因此气隙上的磁动势是一个矩形波：在磁通离开转子的那半个气隙上为$+N_ci/2$，在另一半上为$-N_ci/2$。

这个方波有许多空间谐波，但对大多数用途只有基波是重要的：定子被设计成谐波很小，它们产生的有用转矩也很少。

::: theorem 整距线圈的基波磁动势 {#thm-coil-mmf}
两极电机中一个$N_c$匝、通以电流$i$的整距线圈，其矩形气隙磁动势的傅里叶级数为

$$
\mathcal F(\theta) = \frac4\pi\frac{N_ci}{2}\left(\cos\theta - \frac13\cos3\theta + \frac15\cos5\theta - \cdots\right),
$$ {#eq-coil-series}

所以其基波是空间中的正弦量$\mathcal F_1 = \dfrac4\pi\dfrac{N_ci}2\cos\theta$，峰值位于线圈轴线上，是矩形高度的$4/\pi \approx 1.27$倍。
:::

::: proof
这个波关于$\theta$是偶函数，并具有半波对称性：当$\abs\theta < \pi/2$时等于$+A = N_ci/2$，当$\pi/2 < \abs\theta < \pi$时等于$-A$。其余弦系数为$a_h = \frac2\pi\int_0^\pi\mathcal F(\theta)\cos h\theta\,\mathrm d\theta = \frac{2A}\pi\Bigl[\int_0^{\pi/2}\cos h\theta\,\mathrm d\theta - \int_{\pi/2}^{\pi}\cos h\theta\,\mathrm d\theta\Bigr] = \frac{4A}{\pi h}\sin\frac{h\pi}2$。它们对偶数$h$为零，对奇数$h$等于$\pm4A/(\pi h)$，符号交替。（这就是[傅里叶级数](/a/maths/)中平移了四分之一周期的方波。）
:::

### 电角度与机械角度

电机可以有任意偶数$P$个极。于是其绕组每一对极重复一次，气隙磁动势与磁通分布沿圆周重复$P/2$次。用**电弧度**度量角度很方便，在电弧度中一对极跨越$2\pi$：

$$
\theta_e = \frac P2\,\theta_m,\qquad \omega_e = \frac P2\,\omega_m.
$$ {#eq-electrical-angle}

用电角度表示时，$P$极电机看起来与两极电机完全一样，每个结果都可以先对两极推导再加以换算。**极距**即相邻N极与S极之间的距离，总是$\pi$电弧度（$180^\circ$电角度）。

::: warning 电角度与机械角度
槽距角、线圈节距、绕组的相位移以及功角都以**电**角度给出。转速、轴的转角以及$T = P/\omega_m$中的转矩计算使用**机械**单位。一台四极电机的转子转过$30^\circ$机械角度，其磁场就移动了$60^\circ$电角度。当一个结果看起来错了$2$倍、$3$倍或$P/2$倍时，原因通常就在这里。
:::

## 分布绕组与短距绕组

实际的定子绕组并不是每相一个线圈。每相有许多线圈，分布在每个极下若干相邻的槽中（**分布**绕组），而且线圈常常跨距小于一个整极距（**短距**绕组）。把绕组分散开可以利用整个定子表面、改善散热，更重要的是使气隙磁动势与感应电压更接近正弦。代价是各线圈的电压（与磁动势）不再同相相加。

设电机有$S$个槽、$P$个极、$m$相。每极每相槽数为$q = S/(Pm)$，以电角度表示的槽距角为$\gamma = P\pi/S$。

::: definition 绕组系数 {#def-winding-factor}
对于每极每相槽数为$q$、槽距角为$\gamma$（电角度）、线圈跨距为极距的$\rho$倍的绕组，第$h$次空间谐波的**分布系数**、**节距系数**与**绕组系数**为

$$
k_{d,h} = \frac{\sin(hq\gamma/2)}{q\sin(h\gamma/2)},\qquad k_{p,h} = \sin\left(h\rho\frac\pi2\right),\qquad k_{w,h} = k_{d,h}k_{p,h}.
$$ {#eq-winding-factors}

于是，一个有$N_{\text{ph}}$串联匝的相绕组，对第$h$次谐波而言，表现得像一个$k_{w,h}N_{\text{ph}}$匝的集中整距绕组。对基波（$h = 1$）我们简写为$k_w$；它通常在$0.85$与$0.96$之间。
:::

::: theorem 绕组系数的推导 {#thm-winding-factors}
(i) 一个极下某相线圈组的$q$个线圈位于相互错开$\gamma$的相邻槽中，它们产生的电压（或基波磁动势）大小相等、相位依次相差$\gamma$；其和为算术和的$k_d$倍。(ii) 两边相距$\rho\pi$的线圈所交链的基波磁通，是整距线圈的$k_p$倍。对第$h$次谐波，角度乘以$h$。
:::

::: proof
(i) 把$q$个线圈电压表示为长为$E_c$、角度为$0, \gamma, 2\gamma, \ldots, (q - 1)\gamma$的相量。它们是内接于半径为$R$的圆的正多边形的弦，每条弦在圆心所张的角为$\gamma$，所以$E_c = 2R\sin(\gamma/2)$。它们的和是所张角为$q\gamma$的弦，长为$2R\sin(q\gamma/2)$。相量和与算术和$qE_c$之比为$\sin(q\gamma/2)/(q\sin(\gamma/2))$。对第$h$次谐波，电角度大$h$倍。

(ii) 在两极图景中，设基波磁通密度为$B(\theta) = B_p\cos\theta$。两边位于$\pm\rho\pi/2$的线圈交链磁通$\int_{-\rho\pi/2}^{\rho\pi/2}B_p\cos\theta\,lr\,\mathrm d\theta = 2B_plr\sin(\rho\pi/2)$，而整距线圈（$\rho = 1$）交链$2B_plr$。两者之比为$\sin(\rho\pi/2)$。对第$h$次谐波，$B\propto\cos h\theta$，比值变为$\sin(h\rho\pi/2)$。由互易性，同样的系数也适用于线圈产生的磁动势。
:::

::: example 36槽四极定子的绕组系数 {#ex-winding-factors}
一个三相四极定子有$36$个槽，采用双层绕组，线圈跨$7$个槽。求基波绕组系数以及$5$次与$7$次谐波的绕组系数。
::: solution
$q = 36/(4\times3) = 3$，$\gamma = 4\times180^\circ/36 = 20^\circ$电角度。一个极距为$9$个槽，所以$\rho = 7/9$，线圈跨距为$140^\circ$电角度。

基波：$k_d = \sin30^\circ/(3\sin10^\circ) = 0.5/0.5209 = 0.960$；$k_p = \sin70^\circ = 0.940$；$k_w = 0.902$。

5次：$k_{d5} = \sin150^\circ/(3\sin50^\circ) = 0.218$，$k_{p5} = \sin350^\circ = -0.174$，$\abs{k_{w5}} = 0.038$。

7次：$k_{d7} = \sin210^\circ/(3\sin70^\circ) = -0.177$，$k_{p7} = \sin490^\circ = 0.766$，$\abs{k_{w7}} = 0.136$。

与集中整距线圈（所有系数均为$1$）相比，基波只减小了$10\,\%$，而$5$次谐波减小为$1/26$，$7$次谐波减小为$1/7$。再结合[[#eq-coil-series]]中的$1/h$，$5$次谐波磁动势不到基波的$1\,\%$。
:::
:::

::: example 选择线圈节距 {#ex-pitch-design}
一个大型三相定子的每极每相槽数为$q = 4$，所以每极$12$个槽。线圈跨距可以是$9$、$10$、$11$或$12$个槽。选择使$5$次与$7$次谐波节距系数中较大者最小的跨距，并说明基波的代价。
::: solution
取$\rho = s/12$，$k_{p,h} = \sin(h\rho\pi/2)$：

| 跨距$s$ | $\rho$ | $k_{p1}$ | $\abs{k_{p5}}$ | $\abs{k_{p7}}$ |
|---|---|---|---|---|
| $12$ | $1$ | $1.000$ | $1.000$ | $1.000$ |
| $11$ | $11/12$ | $0.991$ | $0.793$ | $0.609$ |
| $10$ | $5/6$ | $0.966$ | $0.259$ | $0.259$ |
| $9$ | $3/4$ | $0.924$ | $0.383$ | $0.924$ |

$5/6$节距（跨$10$个槽）给出$\abs{k_{p5}} = \abs{k_{p7}} = 0.259$，是最好的折中，基波只损失$3.4\,\%$。恰好$4/5$的节距可消除$5$次谐波，$6/7$的节距可消除$7$次谐波，但每极$12$个槽时两者都无法实现，而且各自都使另一个谐波很大。对$q = 4$、$\gamma = 15^\circ$，$k_d = 0.958$、$k_{d5} = 0.205$、$k_{d7} = 0.158$，总的系数为$k_w = 0.925$、$\abs{k_{w5}} = 0.053$、$\abs{k_{w7}} = 0.041$。$5/6$节距是实践中最常用的选择。3的倍数次谐波（$3$次、$9$次）在磁动势中不需要处理，因为它们在对称三相绕组的各相之间相互抵消，下一节将说明这一点。
:::
:::

对于$P$极上有$N_{\text{ph}}$串联匝的分布相绕组，每极匝数为$N_{\text{ph}}/P$，把[[#thm-coil-mmf]]与绕组系数结合起来，得到基波磁动势

$$
\mathcal F_{a1}(\theta_e, t) = \frac4\pi\frac{k_wN_{\text{ph}}}{P}\,i_a(t)\cos\theta_e,
$$ {#eq-phase-mmf}

这是一个空间正弦量，其幅值在时间上随电流变化。因此单相产生一个**脉振**磁场，它在空间中静止，强度以电源频率振荡。

## 旋转磁场

现在取三个这样的相绕组$a$、$b$、$c$，其轴线沿气隙相互错开$120^\circ$电角度，并通以对称三相电流$i_a = I_m\cos\omega t$、$i_b = I_m\cos(\omega t - 120^\circ)$、$i_c = I_m\cos(\omega t + 120^\circ)$。

::: theorem 旋转磁场 {#thm-rotating-field}
对称三相绕组通以峰值为$I_m$、角频率为$\omega$的对称三相电流时，其合成基波磁动势为

$$
\mathcal F(\theta_e, t) = \frac32F_{\max}\cos(\theta_e - \omega t),\qquad F_{\max} = \frac4\pi\frac{k_wN_{\text{ph}}}{P}I_m.
$$ {#eq-rotating-field}

它是一个幅值恒定的正弦波，幅值为单相峰值的$\tfrac32$倍，以每秒$\omega$电弧度沿气隙行进，即以**同步转速**

$$
\omega_s = \frac2P\,\omega\ \ \mathrm{rad/s},\qquad n_s = \frac{120f}{P}\ \ \mathrm{r/min}
$$ {#eq-synchronous-speed}

旋转。改变相序（对调任意两根电源线）使旋转方向反转。一般地，$m$个相互错开$2\pi/m$、通以对称$m$相电流的绕组给出幅值$\tfrac m2F_{\max}$。
:::

::: proof
把三相磁动势[[#eq-phase-mmf]]相加，每一相都以其自身的轴线为中心：

$$
\mathcal F = F_{\max}\bigl[\cos\omega t\cos\theta_e + \cos(\omega t - 120^\circ)\cos(\theta_e - 120^\circ) + \cos(\omega t + 120^\circ)\cos(\theta_e + 120^\circ)\bigr].
$$

对各项逐一使用$\cos A\cos B = \tfrac12[\cos(B - A) + \cos(A + B)]$。在第一个乘积中$A = \omega t$、$B = \theta_e$，得$\tfrac12\cos(\theta_e - \omega t) + \tfrac12\cos(\theta_e + \omega t)$。在第二个中，$B - A = \theta_e - \omega t$，$A + B = \theta_e + \omega t - 240^\circ$；在第三个中，$B - A = \theta_e - \omega t$，$A + B = \theta_e + \omega t + 240^\circ$。三个"差"项完全相同，相加得$\tfrac32\cos(\theta_e - \omega t)$。三个"和"项是$\theta_e + \omega t$、$\theta_e + \omega t - 240^\circ$与$\theta_e + \omega t + 240^\circ$的余弦：三个大小相等、相差$120^\circ$的相量，其和为零。因此$\mathcal F = \tfrac32F_{\max}\cos(\theta_e - \omega t)$。

峰值位于$\theta_e = \omega t$处，它以每秒$\omega$电弧度前进，由[[#eq-electrical-angle]]即机械角速度$\omega_s = (2/P)\omega$；以r/min计，$n_s = 60\omega_s/(2\pi) = 120f/P$。对调$b$与$c$使电流的相角变为$\mp120^\circ$，而轴线仍在$\pm120^\circ$，于是"和"项相加、"差"项抵消，剩下$\tfrac32F_{\max}\cos(\theta_e + \omega t)$，它反向旋转。对$m$相，同样的论证给出相加的$m$个差项与相互抵消的$m$个和项。
:::

::: widget plot
f: cos(x)*cos(w) + cos(x - 2*pi/3)*cos(w - 2*pi/3) + cos(x + 2*pi/3)*cos(w + 2*pi/3); cos(x)*cos(w); cos(x - 2*pi/3)*cos(w - 2*pi/3); cos(x + 2*pi/3)*cos(w + 2*pi/3)
x: 0, 2pi
y: -1.8, 1.8
piticks: true
sliders: w=0:0:6.283:0.02
labels: \mathcal F_a + \mathcal F_b + \mathcal F_c; \mathcal F_a; \mathcal F_b; \mathcal F_c
caption: 对称三相绕组沿气隙的气隙磁动势（横轴：电角度$\theta_e$），以单相峰值磁动势为单位。拖动时间滑块$\omega t$。每一相的磁动势只在自己的轴线上上下脉动，但它们的和是一个高度恒为$1.5$的正弦波，其峰值稳定地向右移动，到达$\theta_e = \omega t$。电流的一个电周期使波移过一对极。
:::

旋转磁场也可以描绘为一个**空间矢量**。用一个指向基波磁动势波正峰值、长度等于峰值的矢量来表示该波。每一相贡献一个沿其自身轴线、长度与其电流成正比的矢量；合成矢量是它们的矢量和。对于对称电流，其端点以恒定速度描出一个圆。若电流不对称，它描出一个椭圆：此时磁场是一个正向旋转波与一个较弱的反向旋转波之和，后者在电动机中产生制动转矩和额外发热。

::: widget parametric
fx: cos(t) - 0.5*mb*cos(t - 2*pi/3) - 0.5*mc*cos(t + 2*pi/3)
fy: 0.866*mb*cos(t - 2*pi/3) - 0.866*mc*cos(t + 2*pi/3)
t: 0, 2pi
x: -2, 2
y: -2, 2
sliders: mb=1:0:1.5:0.05; mc=1:0:1.5:0.05
caption: 一个周期内磁动势空间矢量端点的轨迹，$a$相为单位电流，$b$相与$c$相的相对幅值为$m_b$与$m_c$。当$m_b = m_c = 1$时，轨迹是以恒定速度描出的半径为$1.5$的圆：纯旋转磁场。使电流不相等，圆就变成椭圆（正向与反向旋转分量）。令$m_b = m_c = 0$，即单相，轨迹退化为一条直线：脉振磁场，它是两个大小相等、方向相反旋转的波之和。
:::

::: remark 单相磁场是两个旋转磁场
单相的脉振磁动势可以写成$F_{\max}\cos\omega t\cos\theta_e = \tfrac12F_{\max}\cos(\theta_e - \omega t) + \tfrac12F_{\max}\cos(\theta_e + \omega t)$：两个幅值减半、方向相反旋转的波。这就是为什么单相感应电动机没有起动转矩（静止时两个波以相等的力朝相反方向拉），但一旦起动就能朝任一方向运行，也是为什么它需要一个通以移相电流的辅助绕组来起动。用两个在空间上正交、通以时间上正交电流的绕组，反向波相互抵消，磁场旋转，与费拉里斯最初的两相实验完全一样。
:::

::: example 同步转速与磁化电流 {#ex-sync-speed}
(a) 列出$2$极、$4$极、$6$极与$8$极电机在$50\,\mathrm{Hz}$与$60\,\mathrm{Hz}$下的同步转速。(b) [[#ex-winding-factors]]中的四极定子每相有$N_{\text{ph}} = 84$串联匝，气隙为$0.5\,\mathrm{mm}$（忽略铁与开槽）。产生峰值为$0.9\,\mathrm T$的旋转气隙磁通密度需要多大的相电流有效值？
::: solution
(a) $n_s = 120f/P$：

| 极数 | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|
| $50\,\mathrm{Hz}$ | $3000$ | $1500$ | $1000$ | $750$ |
| $60\,\mathrm{Hz}$ | $3600$ | $1800$ | $1200$ | $900$ |

(b) 所需的每极气隙磁动势为$\mathcal F = B_pg/\mu_0 = 0.9\times5\times10^{-4}/(4\pi\times10^{-7}) = 358\,\mathrm A$。由[[#eq-rotating-field]]，$\tfrac32\cdot\tfrac4\pi\cdot\tfrac{k_wN_{\text{ph}}}{P}\cdot\sqrt2I = 358$，所以

$$
I = \frac{358}{1.5\times1.273\times(0.902\times84/4)\times1.414} = 7.0\,\mathrm A\ \text{有效值}.
$$

只要电机通电，这个**磁化电流**就会流动。由于有气隙，它在感应电动机中占额定电流的比例（通常为$25$到$50\,\%$）比在变压器中（$1$到$5\,\%$）大得多，这就是感应电动机功率因数较差、轻载时尤甚的原因。
:::
:::

## 感应电压

当旋转磁场扫过一个绕组，或者绕组被带着经过一个静止磁场时，绕组的磁链正弦变化，感应出电动势。两种情况的计算相同，因为只有相对运动才是重要的。

::: theorem 交流绕组的电动势 {#thm-ac-emf}
设峰值为$B_p$的正弦分布气隙磁通密度相对于一个相绕组以$\omega$电弧度每秒旋转，电机内径为$D$、轴向长度为$l$、极数为$P$。**每极磁通**为

$$
\Phi_p = \frac{2B_pDl}{P},
$$ {#eq-flux-per-pole}

在绕组系数为$k_w$、串联匝数为$N_{\text{ph}}$的相绕组中感应的电动势有效值为

$$
E_{\text{ph}} = \frac{2\pi}{\sqrt2}fk_wN_{\text{ph}}\Phi_p = 4.44\,fk_wN_{\text{ph}}\Phi_p,\qquad f = \frac{\omega}{2\pi} = \frac{Pn}{120}.
$$ {#eq-ac-emf}
:::

::: proof
一个极在内圆表面上的面积为$\pi Dl/P$，半个正弦波的平均值是其峰值的$2/\pi$，所以$\Phi_p = (2/\pi)B_p(\pi Dl/P) = 2B_pDl/P$。当波经过时，一个单匝集中整距线圈交链$\Phi_p\cos\omega t$（当磁极中心对准线圈时最大）。由[[#thm-winding-factors]]，$N_{\text{ph}}$匝的一相交链$\lambda = k_wN_{\text{ph}}\Phi_p\cos\omega t$。电动势$-\mathrm d\lambda/\mathrm dt$的幅值为$\omega k_wN_{\text{ph}}\Phi_p$，有效值为$2\pi fk_wN_{\text{ph}}\Phi_p/\sqrt2$。电频率是每秒经过的极对数，$(P/2)(n/60) = Pn/120$。
:::

这就是[[electric-machines/magnetic-circuits#thm-emf]]中的变压器电动势方程，只有两点变化：匝数要乘以绕组系数，磁通是运动磁场的每极磁通。频率方程$f = Pn/120$解释了为什么由汽轮机驱动的同步发电机（两极，$3000$或$3600\,\mathrm{r/min}$）与由低速水轮机驱动的同步发电机（四十极或更多，$150$到$300\,\mathrm{r/min}$）看起来如此不同。

::: example 设计定子绕组的匝数 {#ex-turns}
[[#ex-winding-factors]]中的四极电机内径$D = 0.20\,\mathrm m$，长度$l = 0.15\,\mathrm m$，要在$400\,\mathrm V$（线电压）、$50\,\mathrm{Hz}$、星形连接下以$B_p = 0.9\,\mathrm T$运行。每相由$12$个线圈串联组成。每个线圈需要多少匝？
::: solution
相电压为$400/\sqrt3 = 231\,\mathrm V$。每极磁通为$\Phi_p = 2\times0.9\times0.20\times0.15/4 = 13.5\,\mathrm{mWb}$。忽略定子阻抗压降，[[#eq-ac-emf]]要求

$$
N_{\text{ph}} = \frac{231}{4.44\times50\times0.902\times0.0135} = 85.4.
$$

每相$12$个线圈，每个线圈$85.4/12 = 7.1$匝；我们取$7$匝，得到$N_{\text{ph}} = 84$，在$0.9\,\mathrm T$时$E_{\text{ph}} = 4.44\times50\times0.902\times84\times0.0135 = 227\,\mathrm V$。为得到完整的$231\,\mathrm V$，磁通密度升到$0.915\,\mathrm T$，这是可以接受的。匝数只能是整数，所以设计者调整铁心长度或磁通密度来适应。
:::
:::

::: quiz
一台发电机的转子磁场不变，但驱动转速提高$10\,\%$。它的空载电压与频率变化为
- [ ] 电压$+10\,\%$，频率不变
- [x] 电压$+10\,\%$，频率$+10\,\%$
- [ ] 电压$+21\,\%$，频率$+10\,\%$
- [ ] 电压不变，频率$+10\,\%$
::: solution
$f = Pn/120$上升$10\,\%$，而由于$\Phi_p$由转子磁场决定，$E = 4.44fk_wN_{\text{ph}}\Phi_p$也上升同样的$10\,\%$。比值$E/f$（伏每赫）由磁通决定，这就是变频驱动保持$V/f$恒定以保持磁通恒定的原因。
:::
:::

## 由相互作用的磁场产生转矩

在交流电机中，定子与转子都载有电流，每一方都在气隙中产生一个正弦磁动势波。当两者以相同速度旋转时，它们彼此相对静止，电机产生稳定的转矩，力图使它们对齐，就像两根条形磁铁那样。

::: theorem 两个磁动势波的转矩 {#thm-torque-waves}
设定子与转子产生峰值为$F_s$与$F_r$、相差电角度$\delta_{sr}$的正弦气隙磁动势波，电机具有光滑均匀的气隙$g$、内径$D$、长度$l$、极数$P$，铁是理想的。电磁转矩为

$$
T = -\frac P2\,\frac{\pi\mu_0Dl}{2g}\,F_sF_r\sin\delta_{sr}.
$$ {#eq-torque-mmf}

等价地，用合成气隙每极磁通$\Phi_{sr}$以及合成磁动势与转子磁动势之间的夹角$\delta_r$表示，

$$
T = -\frac\pi2\left(\frac P2\right)^2\Phi_{sr}F_r\sin\delta_r.
$$ {#eq-torque-flux}
:::

::: proof
合成磁动势为$F_{sr}\cos(\theta_e - \varphi)$，其中$F_{sr}^2 = F_s^2 + F_r^2 + 2F_sF_r\cos\delta_{sr}$（对两个空间矢量应用余弦定理）。在气隙中$H = \mathcal F/g$沿径向，磁共能（由于铁是线性且理想的，它等于磁能）为

$$
W' = \frac{\mu_0}2\int_{\text{gap}}H^2\,\mathrm dV = \frac{\mu_0}{2g^2}\int_0^{2\pi}F_{sr}^2\cos^2\!\Bigl(\frac P2\theta_m - \varphi\Bigr)\,g\,l\frac D2\,\mathrm d\theta_m = \frac{\mu_0\pi Dl}{4g}F_{sr}^2,
$$

因为在$2\pi$机械角度上$\cos^2$的平均值为$\tfrac12$。在电流不变时，把转子的机械位置改变$\mathrm d\theta_m$，使$\delta_{sr}$改变$(P/2)\mathrm d\theta_m$，所以由[[electric-machines/energy-conversion#thm-force-coenergy]]

$$
T = \frac{\partial W'}{\partial\theta_m} = \frac P2\frac{\partial W'}{\partial\delta_{sr}} = \frac P2\,\frac{\mu_0\pi Dl}{4g}\,(-2F_sF_r\sin\delta_{sr}),
$$

这就是[[#eq-torque-mmf]]。对第二种形式，磁动势矢量三角形给出$F_s\sin\delta_{sr} = F_{sr}\sin\delta_r$，合成磁通密度峰值为$B_{sr} = \mu_0F_{sr}/g$，所以由[[#eq-flux-per-pole]]，$\mu_0F_{sr}/g = P\Phi_{sr}/(2Dl)$。代入得$T = -(P/2)(\pi Dl/2)(P\Phi_{sr}/(2Dl))F_r\sin\delta_r$，化简即为[[#eq-torque-flux]]。
:::

负号表示转矩的作用是减小两个磁场之间的夹角。有三个结论决定了所有交流电机的设计。

1. 稳定的转矩要求定子磁场与转子磁场**以相同速度旋转**；否则$\delta$变化，转矩的平均值为零。这是[[electric-machines/energy-conversion#thm-average-torque]]的磁场版本。
2. 正常运行时，合成磁通$\Phi_{sr}$通过[[#eq-ac-emf]]由电源电压决定，并受铁的限制。于是转矩与转子磁动势以及它与合成磁场夹角的正弦成正比：转矩通过转子电流与夹角来控制。
3. 对给定的气隙磁通密度与电流负荷，转矩与$D^2l$即**转子体积**成正比。

### 由转矩确定电机尺寸

第三点使得在任何详细设计之前就能粗略确定电机的尺寸。转子表面单位面积上的切向力，即**气隙剪切应力**$\sigma$，取决于气隙磁通密度与圆周单位长度上电流的乘积，两者分别受饱和与散热的限制。对于给定类型与冷却方式的电机，它惊人地相近：小型全封闭电动机约为$5$到$15\,\mathrm{kPa}$，大型工业电动机为$15$到$30\,\mathrm{kPa}$，大型液冷发电机可达$100\,\mathrm{kPa}$。转矩等于剪切应力乘以转子表面积再乘以半径：

$$
T = \sigma\,(\pi Dl)\,\frac D2 = \frac\pi2\sigma D^2l.
$$ {#eq-shear}

::: example 11 kW电动机的转子尺寸 {#ex-sizing}
一台$11\,\mathrm{kW}$、四极、$50\,\mathrm{Hz}$感应电动机以$1460\,\mathrm{r/min}$运行，若气隙剪切应力为$25\,\mathrm{kPa}$，长度等于直径，估算转子的直径与长度。
::: solution
额定转矩为$T = 11\,000/(1460\times2\pi/60) = 71.9\,\mathrm{N\,m}$。由[[#eq-shear]]，

$$
D^2l = \frac{2T}{\pi\sigma} = \frac{2\times71.9}{\pi\times25\,000} = 1.83\times10^{-3}\,\mathrm{m^3}.
$$

取$l = D$，$D = (1.83\times10^{-3})^{1/3} = 0.122\,\mathrm m$。直径约$12\,\mathrm{cm}$、长$12\,\mathrm{cm}$的转子确实是这类电动机的典型尺寸（机座号约为IEC 160）。同样的输出功率在$3000\,\mathrm{r/min}$下只需一半的转矩，因而只需一半的转子体积：这就是高速电机更小的原因，也是电动汽车使用转速为$10\,000$到$20\,000\,\mathrm{r/min}$、后接减速齿轮的电动机的原因。
:::
:::

作为[[#eq-torque-flux]]的交叉校核，[[#ex-turns]]中的电机在$\Phi_{sr} = 13.5\,\mathrm{mWb}$、转子磁动势每极峰值$F_r = 1500\,\mathrm{A}$、$\delta_r = 80^\circ$时，产生$T = (\pi/2)(2)^2(0.0135)(1500)\sin80^\circ = 125\,\mathrm{N\,m}$，剪切应力为$2T/(\pi D^2l) = 13\,\mathrm{kPa}$，在预期范围之内。

::: history
弗朗索瓦·阿拉戈（François Arago）于1824年表明，旋转的铜盘会带动悬挂的磁铁一起转动（"阿拉戈旋转"），法拉第于1831年用电磁感应解释了这一效应；它就是反过来运行的感应电动机原理。沃尔特·贝利（Walter Baily）于1879年证明，在相继的线圈中切换直流电流而使之旋转的磁场能够转动铜盘。伽利略·费拉里斯（Galileo Ferraris）于1885年制成两相旋转磁场电动机，并于1888年3月发表了他的分析；尼古拉·特斯拉（Nikola Tesla）于1887年底提交了多相专利申请，并于1888年5月在美国电气工程师学会就此作了演讲。在AEG公司工作的米哈伊尔·多利沃-多布罗沃利斯基（Mikhail Dolivo-Dobrovolsky）于1889年引入了带分布绕组的三相系统和笼型转子，1891年从劳芬到法兰克福演示了$175\,\mathrm{km}$的三相输电。用分布系数与节距系数分析绕组的方法，是在19世纪90年代与20世纪头十年随着为新的电力系统设计交流电机而发展起来的。
:::

## 后续内容

本章的两个结果——感应电压$E = 4.44fk_wN_{\text{ph}}\Phi_p$与两个同步旋转波之间的转矩——是后两章的基础。在[[electric-machines/induction-machines]]中，转子转得比磁场稍慢，相对运动以转差频率感应出转子电流，其磁动势相对于定子恰好以同步转速旋转，所以在任何转速下都满足产生转矩的条件。在[[electric-machines/synchronous-machines]]中，转子通直流，必须恰好以同步转速转动；功角$\delta$成为决定功率的变量。[[electric-machines/special-machines]]中的无刷永磁电动机使用同样的绕组，配以磁体转子。旋转磁场的空间矢量图景直接引出现代传动中使用的$dq$变换与磁场定向控制（[[power-electronics]]）。

::: summary
- 整距线圈的气隙磁动势是矩形波，其基波峰值为$(4/\pi)(N_ci/2)$；$P$极电机用电角度$\theta_e = (P/2)\theta_m$分析。
- 分布短距绕组的绕组系数为$k_w = k_dk_p$，其中$k_d = \sin(q\gamma/2)/(q\sin(\gamma/2))$，$k_p = \sin(\rho\pi/2)$；它们使基波损失百分之几，而强烈抑制谐波（$5/6$节距是通常的折中）。
- 单相产生脉振磁场；相差$120^\circ$、通以对称电流的三个绕组产生幅值恒定的磁场$\tfrac32F_{\max}\cos(\theta_e - \omega t)$，以$n_s = 120f/P$旋转。对调两根线使其反转；不对称会附加一个反向磁场。
- 一相的电动势为$E = 4.44fk_wN_{\text{ph}}\Phi_p$，其中$\Phi_p = 2B_pDl/P$，$f = Pn/120$。
- 定子波与转子波之间的转矩为$-(P/2)(\pi\mu_0Dl/2g)F_sF_r\sin\delta_{sr}$；只有当两个波一起旋转时它才是稳定的，并且它与转子体积成正比，$T = (\pi/2)\sigma D^2l$。
:::

## 习题

::: exercise 同步转速 {level=1 check="120*60/10"}
求十极电机在$60\,\mathrm{Hz}$电源上的同步转速（以r/min计）。
::: solution
$n_s = 120\times60/10 = 720\,\mathrm{r/min}$。
:::
:::

::: exercise 由转速求极数 {level=1 check="12"}
一台水轮发电机在$500\,\mathrm{r/min}$下输出$50\,\mathrm{Hz}$。它有多少个极？
::: solution
$P = 120f/n = 120\times50/500 = 12$。
:::
:::

::: exercise 分布系数 {level=1 check="sin(2*pi/12)/(2*sin(pi/12))"}
求每极每相槽数$q = 2$、槽距角为$30^\circ$电角度的绕组的分布系数。
::: solution
$k_d = \sin(2\times15^\circ)/(2\sin15^\circ) = 0.5/0.5176 = 0.966$。
:::
:::

::: exercise 发电机电动势 {level=2 check="4.44*50*0.92*120*0.05"}
一台三相$50\,\mathrm{Hz}$同步发电机每相有$120$串联匝，绕组系数为$0.92$，每极磁通为$50\,\mathrm{mWb}$。求相电动势有效值（以伏计），以及星形连接时的线电压。
::: solution
$E_{\text{ph}} = 4.44\times50\times0.92\times120\times0.05 = 1225\,\mathrm V$；线电压$\sqrt3\times1225 = 2122\,\mathrm V$。
:::
:::

::: exercise 每极磁通 {level=2 check="2*0.8*0.5*0.4/6"}
一台六极电机内径为$0.5\,\mathrm m$，铁心长度为$0.4\,\mathrm m$，正弦气隙磁通密度峰值为$0.8\,\mathrm T$。求每极磁通（以韦伯计）。
::: solution
$\Phi_p = 2B_pDl/P = 2\times0.8\times0.5\times0.4/6 = 0.0533\,\mathrm{Wb}$。
:::
:::

::: exercise 两相旋转磁场 {level=2}
两个相同的绕组轴线相差$90^\circ$电角度，分别通以$i_a = I_m\cos\omega t$与$i_b = I_m\sin\omega t$。证明合成基波磁动势以恒定幅值$F_{\max}$旋转，并求其方向。若$i_b = I_m\sin(\omega t + \epsilon)$，有一个小的相位误差$\epsilon$，会怎样？
::: solution
$\mathcal F = F_{\max}[\cos\omega t\cos\theta_e + \sin\omega t\sin\theta_e] = F_{\max}\cos(\theta_e - \omega t)$：幅值恒为$F_{\max}$（即$m = 2$时的$\tfrac m2F_{\max}$），朝绕组$b$的轴线方向旋转。有相位误差时，$\sin(\omega t + \epsilon)\sin\theta_e$贡献$\tfrac12[\cos(\theta_e - \omega t - \epsilon) - \cos(\theta_e + \omega t + \epsilon)]$，反向项不再抵消：出现一个幅值为$F_{\max}\abs{\sin(\epsilon/2)}$的反向波，正向波减小为$F_{\max}\cos(\epsilon/2)$。这就是电容运转式单相电动机偏离其设计点时的情形。
:::
:::

::: exercise 三相绕组中的三次谐波 {level=3}
证明：每相磁动势的三次空间谐波$\mathcal F_3\propto i\cos3\theta_e$在对称三相绕组中相互抵消；五次谐波以同步转速的五分之一**反向**旋转，而七次谐波以七分之一正向旋转。
::: hint
$b$相的三次谐波轴线位于$3\times120^\circ = 360^\circ$。对五次谐波，对$\cos5(\theta_e - 120^\circ)$使用与[[#thm-rotating-field]]中相同的积化和差恒等式。
:::
::: solution
三次：$\cos3(\theta_e \mp 120^\circ) = \cos3\theta_e$，所以和为$\cos3\theta_e[\cos\omega t + \cos(\omega t - 120^\circ) + \cos(\omega t + 120^\circ)] = 0$。五次：$b$相贡献$\cos(\omega t - 120^\circ)\cos(5\theta_e - 600^\circ) = \cos(\omega t - 120^\circ)\cos(5\theta_e - 240^\circ)$。差项的宗量为$5\theta_e - \omega t - 120^\circ$，和项为$5\theta_e + \omega t - 360^\circ = 5\theta_e + \omega t$。三相的和项都是$\cos(5\theta_e + \omega t)$，相加得$\tfrac32\cos(5\theta_e + \omega t)$，而差项相差$120^\circ$，相互抵消。五次谐波是一个波$\cos(5\theta_e + \omega t)$，其峰值以$\mathrm d\theta_e/\mathrm dt = -\omega/5$移动：以同步转速的五分之一反向旋转。对七次谐波，$7\times120^\circ = 840^\circ \equiv 120^\circ$，差项相加，得$\cos(7\theta_e - \omega t)$，以$\omega/7$正向旋转。这些谐波磁场在感应电动机中产生寄生转矩（转矩—转速曲线上的"凹陷"），这是采用短距的原因之一。
:::
:::

::: exercise 按目标电压设计 {level=3}
一台两极$50\,\mathrm{Hz}$汽轮发电机要在峰值为$1.0\,\mathrm T$的气隙磁通密度下产生$11\,\mathrm{kV}$线电压（星形）。其内径为$1.0\,\mathrm m$，有效长度为$4.0\,\mathrm m$；定子有$48$个槽，采用双层绕组，线圈跨$20$个槽（极距为$24$个槽）。(a) 求$q$、$\gamma$与$k_w$。(b) 求所需的每相串联匝数。(c) 若每个线圈一匝（大型发电机使用单匝条式绕组），多少条并联支路能给出最接近的整数串联匝数？得到的电压是多少？
::: hint
$48$槽的双层绕组有$48$个线圈，每相$16$个。
:::
::: solution
(a) $q = 48/(2\times3) = 8$，$\gamma = 2\times180^\circ/48 = 7.5^\circ$；$k_d = \sin30^\circ/(8\sin3.75^\circ) = 0.5/0.5232 = 0.956$；$\rho = 20/24$，$k_p = \sin75^\circ = 0.966$；$k_w = 0.923$。

(b) $\Phi_p = 2\times1.0\times1.0\times4.0/2 = 4.0\,\mathrm{Wb}$。$E_{\text{ph}} = 11\,000/\sqrt3 = 6351\,\mathrm V$，所以$N_{\text{ph}} = 6351/(4.44\times50\times0.923\times4.0) = 7.75$匝。

(c) 每相有$16$个单匝线圈。全部串联时$N_{\text{ph}} = 16$，太多了；两条并联支路时$N_{\text{ph}} = 8$，得$E_{\text{ph}} = 4.44\times50\times0.923\times8\times4.0 = 6557\,\mathrm V$，线电压为$11.36\,\mathrm{kV}$。设计者随后会稍微降低磁通密度（到$0.97\,\mathrm T$）或缩短铁心，以恰好达到$11\,\mathrm{kV}$。大型汽轮发电机确实每相只有寥寥几匝，由粗大的水冷导条制成，因为它们的每极磁通非常大。
:::
:::
