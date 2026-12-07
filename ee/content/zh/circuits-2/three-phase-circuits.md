看看高压输电铁塔的顶部，你几乎总会看到导线三根一组。世界上几乎全部电能都以**三相**交流电的形式产生、输送和分配：三个振幅相等、彼此相差三分之一周期的正弦电压。一户人家可能只接入其中一相，但它所挂接的变电站、发电厂里的发电机以及工厂里的每台大型电动机，都同时使用三相。

这样做有三个充分的理由。第一，输送给对称三相负载的总瞬时功率是**恒定的**，而不像[[circuits-2/ac-power]]中那样以$2\omega$脉动，所以发电机与电动机以平稳的转矩运行，没有振动。第二，在相同线电压下，三相输电输送给定功率所需的导体材料比单相输电少。第三，在空间上相差$120^\circ$的三个线圈中通以相位相差$120^\circ$的三个电流，会产生**旋转磁场**，这使得完全不需要换向器的感应电动机成为可能。

对分析而言，好消息是：对称三相电路就是带有相移的单相电路的三份拷贝，所以[[circuits-2/ac-analysis]]中的所有相量方法都适用。本课定义对称电源及其相序、星形与三角形连接以及线量与相量之间的关系，把任何对称电路化为**单相等效电路**，并计算三相功率、其测量与校正。与电力工程师一样，我们全程使用**有效值相量**。

## 对称三相电压

三相发电机的定子上有三个相同的绕组，沿电机圆周彼此相隔$120^\circ$。当转子磁场扫过它们时，每个绕组中都感应出相同的正弦电动势，但每个绕组达到峰值的时刻都比前一个晚三分之一转。

::: definition 对称三相电压与相序 {#def-balanced}
若三个正弦电压振幅相等、频率相同、相位彼此相差$120^\circ$，则称它们构成**对称组**。在**正序**（或**abc相序**）中，以中性点$n$为参考的有效值相量为

$$
\mathbf V_{an} = V_p\angle 0^\circ, \qquad \mathbf V_{bn} = V_p\angle -120^\circ, \qquad \mathbf V_{cn} = V_p\angle +120^\circ,
$$ {#eq-abc}

所以$\mathbf V_{an}$超前$\mathbf V_{bn}$，$\mathbf V_{bn}$又超前$\mathbf V_{cn}$，各超前$120^\circ$。在**负序**（**acb相序**）中，$\mathbf V_{bn}$与$\mathbf V_{cn}$互换。$V_p$称为**相电压**（有效值）。
:::

相序是各电压到达最大值的先后顺序。它是一种物理属性：把它反转（交换任意两根电源线）会使感应电动机的旋转方向反转。在现场，电动机接线之前要用相序表检查相序。

一种简洁的记法使用算子$a = 1\angle 120^\circ = -\tfrac12 + j\tfrac{\sqrt3}{2}$，它把相量旋转$120^\circ$。于是正序就是$\mathbf V_{an}$、$a^2\mathbf V_{an}$、$a\mathbf V_{an}$（注意$a^2 = 1\angle 240^\circ = 1\angle -120^\circ$，$a^3 = 1$）。

::: proposition 对称组的相量之和为零 {#prop-sum-zero}
对任何对称组，$\mathbf V_{an} + \mathbf V_{bn} + \mathbf V_{cn} = 0$，并且瞬时电压在每一时刻都满足$v_{an}(t) + v_{bn}(t) + v_{cn}(t) = 0$。
:::

::: proof
其和为$V_p(1 + a^2 + a) = V_p\,\dfrac{a^3 - 1}{a - 1} = 0$，因为$a^3 = 1$且$a \neq 1$。从几何上看，三个相量首尾相接构成一个等边三角形的三条边。瞬时值之和是相量之和乘以$\sqrt2 e^{j\omega t}$后的实部，因而为零。
:::

::: widget plot
f: cos(x); cos(x - 2pi/3); cos(x + 2pi/3); cos(x) + cos(x - 2pi/3) + cos(x + 2pi/3)
x: 0, 4pi
y: -1.2, 1.2
piticks: true
labels: v_{an}; v_{bn}; v_{cn}; \text{和}
caption: 一组归一化为单位振幅的对称正序电压。在任一时刻悬停并把三个值相加：第四条曲线即它们的和，恒等于零。从左到右读出峰值的次序：先是$a$，三分之一周期后是$b$，然后是$c$。这一次序就是相序。
:::

## 星形连接与三角形连接

电源的三个绕组以及负载的三个阻抗，都可以用两种方式连接。

- 在**星形**（Y形）连接中，每个绕组的一端接在公共的**中性点**$n$上；另外三端是**线端**$a$、$b$、$c$。可以从中性点引出第四根线。
- 在**三角形**（$\Delta$形）连接中，三个绕组首尾相接构成一个闭合三角形，线端从三个顶点引出。没有中性点。

出现在电源或负载每个元件上的量是**相**电压与**相**电流；连接电源与负载的各线之间及各线中的量是**线**电压与**线**电流。对三角形负载，相电压**就是**线电压；对星形负载，相电流**就是**线电流。另一对量之间相差因子$\sqrt3$与角度$30^\circ$。

::: theorem 线量与相量 {#thm-line-phase}
对对称正序系统：

1. **星形。** 线电压是相电压的$\sqrt3$倍，并超前相电压$30^\circ$：

   $$
   \mathbf V_{ab} = \sqrt3\,\mathbf V_{an}\angle 30^\circ, \quad \mathbf V_{bc} = \sqrt3\,\mathbf V_{bn}\angle 30^\circ, \quad \mathbf V_{ca} = \sqrt3\,\mathbf V_{cn}\angle 30^\circ.
   $$ {#eq-wye-v}

   线电流等于相电流。
2. **三角形。** 线电流是相电流的$\sqrt3$倍，并滞后相电流$30^\circ$：

   $$
   \mathbf I_a = \sqrt3\,\mathbf I_{AB}\angle -30^\circ, \quad \mathbf I_b = \sqrt3\,\mathbf I_{BC}\angle -30^\circ, \quad \mathbf I_c = \sqrt3\,\mathbf I_{CA}\angle -30^\circ.
   $$ {#eq-delta-i}

   线电压等于相电压。

对负序，角度$+30^\circ$与$-30^\circ$改变符号；因子$\sqrt3$不变。
:::

::: proof
**星形。** 由KVL，$\mathbf V_{ab} = \mathbf V_{an} - \mathbf V_{bn} = V_p\bigl(1 - 1\angle -120^\circ\bigr)$。而$1 - 1\angle -120^\circ = 1 - (-\tfrac12 - j\tfrac{\sqrt3}2) = \tfrac32 + j\tfrac{\sqrt3}2 = \sqrt3\angle 30^\circ$。故$\mathbf V_{ab} = \sqrt3V_p\angle 30^\circ = \sqrt3\,\mathbf V_{an}\angle 30^\circ$。另外两个式子只需把每个相量旋转$-120^\circ$与$+120^\circ$即得。

**三角形。** 设负载各相为$AB$、$BC$、$CA$，电流为$\mathbf I_{AB}$、$\mathbf I_{BC}$、$\mathbf I_{CA}$（对称正序，故$\mathbf I_{CA} = \mathbf I_{AB}\angle 120^\circ$）。顶点$A$处的KCL给出$\mathbf I_a = \mathbf I_{AB} - \mathbf I_{CA} = \mathbf I_{AB}(1 - 1\angle 120^\circ)$，而$1 - 1\angle 120^\circ = \tfrac32 - j\tfrac{\sqrt3}{2} = \sqrt3\angle -30^\circ$。
:::

三相系统的**标称电压**总是指**线**电压的有效值。“$400\,\mathrm{V}$”的欧洲电源相电压为$400/\sqrt3 = 231\,\mathrm{V}$，即一根相线与中性线之间熟悉的$230\,\mathrm{V}$家用电压；北美的“$208\,\mathrm{V}$”系统相电压为$120\,\mathrm{V}$。

::: warning 哪个电压是系统电压？
除非另有说明，“$400\,\mathrm{V}$三相电源”指的是线间有效值$400\,\mathrm{V}$。对星形除以$\sqrt3$得到相电压，而对三角形**不**除，这是因子$\sqrt3$错误最常见的来源。另一个来源是忘记$30^\circ$的相移，结果发现沿回路的KVL不成立。在任何计算之前，先写出电路每一部分的$V_L$、$V_p$、$I_L$与$I_p$，并标明哪个是哪个。
:::

## 单相等效电路

考虑一个对称星形电源，经三根阻抗均为$Z_\ell$的线路接到一个对称星形负载，负载每相阻抗为$Z_Y$，两个中性点$n$与$N$之间有一根阻抗为$Z_N$的中性线。

::: theorem 对称Y–Y系统的单相等效电路 {#thm-per-phase}
在对称Y–Y电路中，无论中性线阻抗$Z_N$为何（包括开路），两个中性点等电位，$\mathbf V_{Nn} = 0$，中性线电流为零。因此每一相都可以单独分析，作为一个由$\mathbf V_{an}$、$Z_\ell$与$Z_Y$从相线接到中性点构成的单相电路；$b$相与$c$相的电流与电压就是$a$相的电流与电压分别移相$-120^\circ$与$+120^\circ$。
:::

::: proof
以$n$为参考，在负载中性点$N$处列KCL。每相支路的总阻抗为$Z = Z_\ell + Z_Y$，故

$$
\frac{\mathbf V_{an} - \mathbf V_{Nn}}{Z} + \frac{\mathbf V_{bn} - \mathbf V_{Nn}}{Z} + \frac{\mathbf V_{cn} - \mathbf V_{Nn}}{Z} = \frac{\mathbf V_{Nn}}{Z_N}.
$$

由[[#prop-sum-zero]]，三个电源相量之和为零，剩下$\mathbf V_{Nn}\,(3/Z + 1/Z_N) = 0$，因此$\mathbf V_{Nn} = 0$，中性线中没有电流。于是每个线电流为$\mathbf I_a = \mathbf V_{an}/(Z_\ell + Z_Y)$，只与$a$相有关。
:::

三角形电源与负载可通过转换为等效星形而化为这种形式。对对称负载，[[circuits-1/resistive-circuits]]中的$\Delta$–Y变换（对复阻抗以相同的证明成立）简单地给出

$$
Z_Y = \frac{Z_\Delta}{3}.
$$ {#eq-delta-y}

::: quiz
三个相同的$30\,\Omega$电阻先接成三角形，再接成星形，接到同一个三相电源上。三角形接法的总功率与星形接法相比如何？
- [ ] 相同
- [ ] 大$\sqrt3$倍
- [x] 大$3$倍
- [ ] 小$3$倍
::: solution
接成三角形时，每个电阻承受线电压$V_L$；接成星形时承受$V_L/\sqrt3$。功率与$V^2/R$成正比，所以每个电阻（从而总功率）在三角形接法中吸收的功率是星形的$3$倍。等价地，由[[#eq-delta-y]]，$30\,\Omega$电阻接成的三角形相当于$10\,\Omega$电阻接成的星形。星–三角起动器正是利用这一点：电动机先以星形起动，把起动电流降为三分之一，再切换为三角形。
:::
:::

由[[#thm-line-phase]]，线电压为$\mathbf V_{ab}$的三角形电源等效于相电压为$\mathbf V_{an} = (\mathbf V_{ab}/\sqrt3)\angle -30^\circ$的星形电源。

::: algorithm 对称三相电路的分析 {#alg-per-phase}
1. 把每个三角形电源和负载转换为等效星形（$V_p = V_L/\sqrt3$，并带$-30^\circ$相移；$Z_Y = Z_\Delta/3$）。
2. 画出$a$相的单相电路：$\mathbf V_{an}$、线路阻抗与$Z_Y$串联在相线$a$与（理想的、零阻抗的）中性点之间。
3. 用单相相量方法求解。
4. 移相$-120^\circ$与$+120^\circ$得到$b$相与$c$相（正序）。
5. 回到原电路：用[[#eq-wye-v]]求线电压，用[[#eq-delta-i]]求三角形的相电流。
:::

::: example 400 V电源上的对称星形负载 {#ex-yy}
每相$Z_Y = 12 + j9\,\Omega$的对称星形负载由$400\,\mathrm{V}$、$50\,\mathrm{Hz}$的正序系统供电。求线电流与总复功率。
::: solution
相电压为$V_p = 400/\sqrt3 = 230.9\,\mathrm{V}$。取$\mathbf V_{an} = 230.9\angle 0^\circ\,\mathrm{V}$。阻抗为$Z_Y = 15\angle 36.87^\circ\,\Omega$，故

$$
\mathbf I_a = \frac{230.9\angle 0^\circ}{15\angle 36.87^\circ} = 15.40\angle -36.87^\circ\,\mathrm{A}, \quad \mathbf I_b = 15.40\angle -156.87^\circ\,\mathrm{A}, \quad \mathbf I_c = 15.40\angle 83.13^\circ\,\mathrm{A}.
$$

每相吸收$\mathbf S_\phi = \abs{\mathbf I_a}^2 Z_Y = 237.0\times(12 + j9) = 2844 + j2133\,\mathrm{VA}$，故总和为

$$
\mathbf S = 3\mathbf S_\phi = 8533 + j6400\,\mathrm{VA}, \qquad \abs{\mathbf S} = 10.67\,\mathrm{kVA},
$$

功率因数为$0.8$滞后。中性线（如有）中没有电流。检验：$\sqrt3V_LI_L = \sqrt3\times400\times15.40 = 10.67\,\mathrm{kVA}$。
:::
:::

::: example 三角形负载 {#ex-delta}
每相$Z_\Delta = 30 + j40\,\Omega$的对称三角形负载接到同一个$400\,\mathrm{V}$电源上。求相电流、线电流与总平均功率。
::: solution
三角形的每一相都直接跨接在一个线电压上。取$\mathbf V_{AB} = 400\angle 30^\circ\,\mathrm{V}$（由[[#eq-wye-v]]，与$\mathbf V_{an} = 230.9\angle 0^\circ$一致），$Z_\Delta = 50\angle 53.13^\circ\,\Omega$，

$$
\mathbf I_{AB} = \frac{400\angle 30^\circ}{50\angle 53.13^\circ} = 8\angle -23.13^\circ\,\mathrm{A}.
$$

由[[#eq-delta-i]]，线电流为$\mathbf I_a = \sqrt3\times8\angle(-23.13^\circ - 30^\circ) = 13.86\angle -53.13^\circ\,\mathrm{A}$。功率为$P = 3I_p^2R = 3\times64\times30 = 5760\,\mathrm{W}$。

用单相法检验：$Z_Y = Z_\Delta/3 = 10 + j13.33\,\Omega = 16.67\angle 53.13^\circ$，故$\mathbf I_a = 230.9/16.67\angle -53.13^\circ = 13.86\angle -53.13^\circ\,\mathrm{A}$，结果相同。
:::
:::

::: example 带三角形负载时的线路损耗 {#ex-line}
$\mathbf V_{an} = 230\angle 0^\circ\,\mathrm{V}$（有效值）的星形电源经每根阻抗为$Z_\ell = 0.5 + j1\,\Omega$的线路向对称三角形负载$Z_\Delta = 27 + j18\,\Omega$供电。求线电流、负载处的线电压、三角形每相中的电流以及线路上损耗的功率。
::: solution
转换负载：$Z_Y = (27 + j18)/3 = 9 + j6\,\Omega$。单相电路是$230\angle 0^\circ$与$Z_\ell + Z_Y = 9.5 + j7\,\Omega = 11.80\angle 36.38^\circ\,\Omega$串联：

$$
\mathbf I_a = \frac{230}{11.80\angle 36.38^\circ} = 19.49\angle -36.38^\circ\,\mathrm{A}.
$$

负载相电压（相线到等效中性点）为$\mathbf V_{AN} = \mathbf I_aZ_Y = 19.49\angle -36.38^\circ\times10.82\angle 33.69^\circ = 210.8\angle -2.69^\circ\,\mathrm{V}$，所以负载处的线电压为$\sqrt3\times210.8 = 365.2\,\mathrm{V}$，而电源处为$\sqrt3\times230 = 398.4\,\mathrm{V}$。三角形的相电流为$\abs{\mathbf I_a}/\sqrt3 = 11.25\,\mathrm{A}$，相角为$-36.38^\circ + 30^\circ = -6.38^\circ$。

三根线路耗散$3\abs{\mathbf I_a}^2(0.5) = 3\times379.9\times0.5 = 570\,\mathrm{W}$，而负载吸收$3\times379.9\times9 = 10.26\,\mathrm{kW}$。因此电源发出$10.83\,\mathrm{kW}$，输电效率为$94.7\,\%$。
:::
:::

## 三相功率

当我们把三相的瞬时功率相加时，对称三相系统的巨大优点便显现出来。

::: theorem 恒定的瞬时功率 {#thm-constant-power}
在对称三相系统中，设每相的相电压为$V_p$、相电流为$I_p$（均为有效值）、功率因数角为$\theta$，则总瞬时功率是恒定的：

$$
p(t) = p_a(t) + p_b(t) + p_c(t) = 3V_pI_p\cos\theta.
$$

用线量表示，对两种连接方式都有

$$
P = \sqrt3\,V_LI_L\cos\theta, \qquad Q = \sqrt3\,V_LI_L\sin\theta, \qquad \abs{\mathbf S} = \sqrt3\,V_LI_L,
$$ {#eq-p3}

其中$\theta$仍是**相**阻抗的辐角，而不是线电压与线电流之间的夹角。
:::

::: proof
取峰值$\sqrt2V_p$与$\sqrt2I_p$，第$k = 0, 1, 2$相有$v_k = \sqrt2V_p\cos(\omega t - k\,120^\circ)$与$i_k = \sqrt2I_p\cos(\omega t - k\,120^\circ - \theta)$。由积化和差公式，

$$
p_k = V_pI_p\bigl[\cos\theta + \cos(2\omega t - k\,240^\circ - \theta)\bigr].
$$

三个二倍频项的相位为$-\theta$、$-240^\circ-\theta$与$-480^\circ-\theta \equiv -120^\circ-\theta$：这是一个对称组，由[[#prop-sum-zero]]其和为零。剩下的是$3V_pI_p\cos\theta$。对星形，$V_p = V_L/\sqrt3$，$I_p = I_L$；对三角形，$V_p = V_L$，$I_p = I_L/\sqrt3$；两种情形都有$3V_pI_p = \sqrt3V_LI_L$。
:::

::: widget plot
f: 2*cos(x)*cos(x - th); 2*cos(x - 2pi/3)*cos(x - 2pi/3 - th); 2*cos(x + 2pi/3)*cos(x + 2pi/3 - th); 2*(cos(x)*cos(x - th) + cos(x - 2pi/3)*cos(x - 2pi/3 - th) + cos(x + 2pi/3)*cos(x + 2pi/3 - th))
x: 0, 4pi
y: -1.5, 3.5
piticks: true
sliders: th=0.6435:0:1.5708:0.01
labels: p_a; p_b; p_c; p_a + p_b + p_c
caption: 对称负载三相的瞬时功率，以$V_pI_p$为单位，功率因数角为$\theta$（滑块，弧度；$0.6435$对应$\mathrm{pf}=0.8$）。每一相都以电源频率的两倍脉动，有时为负，但总和是一条位于$3\cos\theta$的水平直线。移动$\theta$，可见总和保持平直，只是高度改变。
:::

恒定的功率意味着三相发电机或电动机轴上的转矩恒定，这就是大型电机总是多相的原因。它也给出了经济上的论据。设要在线电压$V_L$下以单位功率因数输送功率$P$，每根导线电阻为$R$。两线制单相需要电流$P/V_L$，损耗为$2R(P/V_L)^2$。三线制三相每根线需要$P/(\sqrt3V_L)$，损耗为$3R\,P^2/(3V_L^2) = R(P/V_L)^2$，只有前者的**一半**，而导线数只是前者的$1.5$倍。在损耗相同时，三相只需要$75\,\%$的铜。

::: quiz
某对称三相负载以功率因数$0.85$滞后从$400\,\mathrm{V}$电源取用$20\,\mathrm{A}$线电流。其平均功率最接近
- [ ] $6.8\,\mathrm{kW}$
- [x] $11.8\,\mathrm{kW}$
- [ ] $20.4\,\mathrm{kW}$
- [ ] $13.9\,\mathrm{kW}$
::: solution
$P = \sqrt3V_LI_L\cos\theta = 1.732\times400\times20\times0.85 = 11.78\,\mathrm{kW}$。忘记$\sqrt3$得到$6.8\,\mathrm{kW}$；用$3V_LI_L$得到$20.4$；而$13.9\,\mathrm{kVA}$是视在功率，不是平均功率。
:::
:::

### 功率的测量：二瓦计法

功率表读出的是$\mathrm{Re}[\mathbf V\mathbf I^*]$，其中$\mathbf V$是其电压线圈两端的电压，$\mathbf I$是流过其电流线圈的电流。在四线制系统中，三只功率表（每相一只）测量总功率。在三线制系统中，两只就够了。

::: theorem 二瓦计法 {#thm-two-wattmeter}
在三线制三相系统中，无论对称与否，令功率表1流过线电流$\mathbf I_a$、电压线圈跨接$\mathbf V_{ab}$，功率表2流过$\mathbf I_c$、电压线圈跨接$\mathbf V_{cb}$。则总平均功率为$P = W_1 + W_2$。若负载对称、功率因数角为$\theta$且为正序，则

$$
W_1 = V_LI_L\cos(\theta + 30^\circ), \qquad W_2 = V_LI_L\cos(\theta - 30^\circ), \qquad Q = \sqrt3\,(W_2 - W_1).
$$
:::

::: proof
令$n$为任一参考点（例如一个人为的星点）。则$W_1 + W_2 = \mathrm{Re}[(\mathbf V_{an} - \mathbf V_{bn})\mathbf I_a^* + (\mathbf V_{cn} - \mathbf V_{bn})\mathbf I_c^*] = \mathrm{Re}[\mathbf V_{an}\mathbf I_a^* + \mathbf V_{cn}\mathbf I_c^* - \mathbf V_{bn}(\mathbf I_a + \mathbf I_c)^*]$。三线制下KCL给出$\mathbf I_a + \mathbf I_c = -\mathbf I_b$，所以方括号内是$\sum_k \mathbf V_{kn}\mathbf I_k^*$，即总复功率，其实部为$P$。对对称情形，$\mathbf V_{ab} = V_L\angle 30^\circ$与$\mathbf I_a = I_L\angle -\theta$给出$W_1 = V_LI_L\cos(30^\circ + \theta)$；$\mathbf V_{cb} = -\mathbf V_{bc} = V_L\angle 90^\circ$与$\mathbf I_c = I_L\angle(120^\circ - \theta)$给出$W_2 = V_LI_L\cos(\theta - 30^\circ)$。最后，$W_2 - W_1 = 2V_LI_L\sin\theta\sin30^\circ = V_LI_L\sin\theta = Q/\sqrt3$。
:::

::: example 二瓦计的读数 {#ex-two-wattmeter}
求[[#ex-yy]]中负载的两只功率表读数，并由它们求出$P$与$Q$。
::: solution
那里$V_L = 400\,\mathrm{V}$，$I_L = 15.40\,\mathrm{A}$，$\theta = 36.87^\circ$，故$V_LI_L = 6158\,\mathrm{VA}$，且

$$
W_1 = 6158\cos 66.87^\circ = 2419\,\mathrm{W}, \qquad W_2 = 6158\cos 6.87^\circ = 6114\,\mathrm{W}.
$$

于是$P = W_1 + W_2 = 8533\,\mathrm{W}$，$Q = \sqrt3(6114 - 2419) = 6400\,\mathrm{var}$，与前面求得的一致。注意当$\theta > 60^\circ$（功率因数低于$0.5$）时$W_1$变为负值：这时必须把该表反接，并减去其读数。
:::
:::

## 三相系统中的功率因数校正

三相负载的校正与[[circuits-2/ac-power#alg-pfc]]完全相同，只是总无功功率由三个电容器平均分担。电容器可以接成星形（每个跨接一个相电压），也可以接成三角形（每个跨接一个线电压）。由于电容器的无功功率为$\omega CV^2$，三角形电容器组承受的电压平方是星形的$3$倍，只需要星形电容器组**三分之一**的电容，代价是额定电压要高$\sqrt3$倍。

::: example 校正三相电动机 {#ex-3ph-pfc}
某三相感应电动机从$400\,\mathrm{V}$、$50\,\mathrm{Hz}$电源以功率因数$0.8$滞后取用$50\,\mathrm{kW}$。设计一个三角形连接的电容器组，把功率因数提高到$0.95$滞后，并与星形电容器组作比较。
::: solution
无功功率必须从$Q_1 = 50\tan(\arccos0.8) = 37.50\,\mathrm{kvar}$降到$Q_2 = 50\tan(\arccos0.95) = 16.43\,\mathrm{kvar}$，所以电容器组总共提供$21.07\,\mathrm{kvar}$，每个电容器$7.02\,\mathrm{kvar}$。

接成三角形时，每个电容器两端为$400\,\mathrm{V}$：

$$
C_\Delta = \frac{7022}{\omega V_L^2} = \frac{7022}{314.16\times400^2} = 140\,\mathrm{\mu F}.
$$

接成星形时，每个电容器两端为$231\,\mathrm{V}$，$C_Y = 7022/(314.16\times230.9^2) = 419\,\mathrm{\mu F} = 3C_\Delta$。线电流从$50\,000/(\sqrt3\times400\times0.8) = 90.2\,\mathrm{A}$降到$50\,000/(\sqrt3\times400\times0.95) = 76.0\,\mathrm{A}$。商品电容器组按给定电压下的kvar标定额定值；一个$3\times7.5\,\mathrm{kvar}$、$440\,\mathrm{V}$的三角形电容器组是典型的选择，略高于需求。
:::
:::

## 不对称负载

实际配电系统并不完全对称：一条街上的住户分布在三相上，它们的负载各自独立变化。各相阻抗不等时，单相法失效，必须用节点分析把电路作为整体求解。在中性线可靠接通的四线制系统中，每相电压仍由电源决定，各相电流可以独立计算，而中性线承载它们的相量和$\mathbf I_N = \mathbf I_a + \mathbf I_b + \mathbf I_c \neq 0$。

::: example 不对称负载下的中性线电流 {#ex-neutral}
$400/230\,\mathrm{V}$四线制电源从$a$、$b$、$c$相到中性线分别接有$10\,\Omega$、$20\,\Omega$与$40\,\Omega$的电阻负载。求中性线电流。
::: solution
取$\mathbf V_{an} = 230\angle 0^\circ$，各相电流为$\mathbf I_a = 23\angle 0^\circ$、$\mathbf I_b = 11.5\angle -120^\circ$与$\mathbf I_c = 5.75\angle 120^\circ\,\mathrm{A}$。用直角坐标形式，

$$
\mathbf I_N = 23 + (-5.75 - j9.959) + (-2.875 + j4.980) = 14.375 - j4.980 = 15.2\angle -19.1^\circ\,\mathrm{A}.
$$

中性线中的电流与线电流大小相当。这就是配电中性线按相线规格选定的原因，也是中性线断开十分危险的原因（见[[#exr-broken-neutral]]）。
:::
:::

::: remark 对称分量
一组不对称的三个相量总可以写成三个对称组之和：一个正序组、一个负序组和一个零序组（三个相等的相量）。每一组作用于对称网络时，都可以按单相进行分析。这一分解由 Fortescue 提出，是[[power-systems]]中处理不对称故障的标准工具。在上例中，零序电流为$\mathbf I_N/3$，而中性线恰恰就是零序电流流通之处。
:::

::: application 中性线中的谐波
电子负载取用富含三次谐波的畸变电流。把三次谐波按基波的相移$0$、$-120^\circ$、$+120^\circ$移相，相当于把它移相$0$、$-360^\circ$、$+360^\circ$：三相的三次谐波电流**同相**，在中性线中相加而不是相互抵消。在满是计算机的办公楼中，即使负载完全对称，中性线电流也可能超过线电流，现代规范要求这类装置使用加大截面的中性线。
:::

::: history
19世纪80年代，有几位发明家致力于多相系统。费拉里斯（Galileo Ferraris）于1888年描述了由相位不同的电流产生的旋转磁场，同年特斯拉（Nikola Tesla）的多相电动机专利获得授权，并被西屋公司买下。在德国，哈泽尔旺德（Friedrich August Haselwander）于1887年制成了三相发电机；AEG公司的多利沃-多布罗沃尔斯基（Mikhail Dolivo-Dobrovolsky）于1889–1891年研制了鼠笼转子三相感应电动机与三相变压器。1891年，由米勒（Oskar von Miller）为国际电工展览会组织的劳芬–法兰克福线路以高压三相方式输电$175\,\mathrm{km}$，使工程师们相信三相交流电代表着未来。二瓦计法是布朗德尔定理（André Blondel，1893年）的特例：$n$线制系统用$n-1$只功率表就够了。福蒂斯丘（Charles Fortescue）于1918年提出了对称分量法。
:::

## 后续内容

单相等效电路是[[power-systems]]的日常工具，在那里发电机、变压器与线路都以标幺值按单相建模，不对称故障则用对称分量处理。三相电流的旋转磁场是[[electric-machines]]中感应电机与同步电机的工作原理。由[[circuits-2/magnetically-coupled-circuits]]中的耦合线圈构成的三相变压器可以接成Y–Y、Y–Δ与Δ–Δ，而[[#thm-line-phase]]中的$30^\circ$相移又以Y–Δ变压器的相移形式重新出现。三相整流器与逆变器出现在[[power-electronics]]中。

::: summary
- 对称三相组由三个相等且相差$120^\circ$的正弦量组成；其相量与瞬时值之和均为零。相序（abc或acb）决定电动机的旋转方向。
- 星形：$V_L = \sqrt3V_p$，超前$30^\circ$，$I_L = I_p$。三角形：$I_L = \sqrt3I_p$，滞后$30^\circ$，$V_L = V_p$。系统电压是线电压的有效值。
- 用$Z_Y = Z_\Delta/3$转换三角形之后，对称电路化为一相的单相（相线对中性点）等效电路；中性线中没有电流。
- 对称系统的总瞬时功率是恒定的：$P = 3V_pI_p\cos\theta = \sqrt3V_LI_L\cos\theta$，其中$\theta$是相阻抗的辐角。
- 两只功率表可以测量任何三线制系统的功率；对对称负载，$Q = \sqrt3(W_2 - W_1)$。
- 接成三角形的功率因数校正电容只需星形电容器组三分之一的电容；不对称负载产生中性线电流，需要用节点分析。
:::

## 习题

::: exercise 线电压 {level=1 check="120*sqrt(3)"}
某对称星形电源的相电压为$120\,\mathrm{V}$（有效值）。其线电压是多少伏？
::: solution
$V_L = \sqrt3\times120 = 207.8\,\mathrm{V}$，即北美楼宇中的“$208\,\mathrm{V}$”系统。
:::
:::

::: exercise 三角形的线电流 {level=1 check="10*sqrt(3)"}
对称三角形负载每相流过$10\,\mathrm{A}$（有效值）。线电流是多少安？
::: solution
$I_L = \sqrt3I_p = 17.32\,\mathrm{A}$，在正序中滞后相电流$\mathbf I_{AB}$ $30^\circ$。
:::
:::

::: exercise 三相功率 {level=1 check="sqrt(3)*400*20*0.85"}
验证测验题：以功率因数$0.85$从$400\,\mathrm{V}$电源取用$20\,\mathrm{A}$的对称负载，平均功率是多少瓦？
::: solution
$P = \sqrt3\times400\times20\times0.85 = 11\,778\,\mathrm{W}$。
:::
:::

::: exercise Y–Y电路 {level=2 check="208/sqrt(3)/10"}
每相$8 + j6\,\Omega$的对称星形负载接到$208\,\mathrm{V}$三相电源上。求线电流（以安计）与总复功率。
::: solution
$V_p = 208/\sqrt3 = 120.1\,\mathrm{V}$，$\abs{Z_Y} = 10\,\Omega$，故$I_L = 12.01\,\mathrm{A}$。于是$\mathbf S = 3I_L^2Z_Y = 3\times144.2\times(8 + j6) = 3461 + j2596\,\mathrm{VA}$。
:::
:::

::: exercise 415 V电源上的三角形负载 {level=2 check="sqrt(3)*415/30"}
每相$24 + j18\,\Omega$的对称三角形负载接到$415\,\mathrm{V}$电源上。求线电流（以安计）。
::: hint
可以先求相电流再乘以$\sqrt3$，也可以转换为$Z_Y = Z_\Delta/3$。
:::
::: solution
$\abs{Z_\Delta} = 30\,\Omega$，故$I_p = 415/30 = 13.83\,\mathrm{A}$，$I_L = \sqrt3\times13.83 = 23.96\,\mathrm{A}$。经由星形：$\abs{Z_Y} = 10\,\Omega$，$I_L = (415/\sqrt3)/10 = 23.96\,\mathrm{A}$。
:::
:::

::: exercise 读取两只功率表 {level=2 check="8/sqrt(64+48)"}
按[[#thm-two-wattmeter]]连接在对称负载上的两只功率表读数为$W_1 = 2\,\mathrm{kW}$与$W_2 = 6\,\mathrm{kW}$。求$P$、$Q$与功率因数（即要填入的答案）。
::: solution
$P = 8\,\mathrm{kW}$，$Q = \sqrt3(6 - 2) = 6.93\,\mathrm{kvar}$。功率因数为$P/\sqrt{P^2 + Q^2} = 8/\sqrt{64 + 48} = 0.756$滞后（因为正序中$W_2 > W_1$）。
:::
:::

::: exercise 两只功率表读数之比 {level=3}
对对称负载，证明$\tan\theta = \sqrt3\,(W_2 - W_1)/(W_2 + W_1)$。在单位功率因数和功率因数$0.5$滞后时，两只表各读多少？
::: solution
由[[#thm-two-wattmeter]]，$W_2 + W_1 = V_LI_L[\cos(\theta-30^\circ) + \cos(\theta+30^\circ)] = 2V_LI_L\cos\theta\cos30^\circ = \sqrt3V_LI_L\cos\theta$，且$W_2 - W_1 = V_LI_L\sin\theta$。相除得$\tan\theta = \sqrt3(W_2 - W_1)/(W_2 + W_1)$。在单位功率因数下$\theta = 0$，$W_1 = W_2 = V_LI_L\cos30^\circ$：读数相等。在$\mathrm{pf} = 0.5$时$\theta = 60^\circ$，故$W_1 = V_LI_L\cos90^\circ = 0$，全部功率由$W_2$读出。
:::
:::

::: exercise 中性线断开 {#exr-broken-neutral level=3}
在[[#ex-neutral]]中，中性线断开，使负载星点$N$悬浮。求$N$相对于电源中性点的电压，以及每个负载两端的电压。轻载那一相上的设备会怎样？
::: hint
在$N$处列KCL：$\sum_k (\mathbf V_{kn} - \mathbf V_{Nn})/R_k = 0$，所以$\mathbf V_{Nn}$是各相电压的加权平均。
:::
::: solution
$\mathbf V_{Nn} = \dfrac{\mathbf V_{an}/10 + \mathbf V_{bn}/20 + \mathbf V_{cn}/40}{1/10 + 1/20 + 1/40}$。分子就是例题中的中性线电流$15.21\angle -19.1^\circ\,\mathrm{A}$，分母为$0.175\,\mathrm{S}$，故$\mathbf V_{Nn} = 86.9\angle -19.1^\circ\,\mathrm{V}$。负载电压$\abs{\mathbf V_{kn} - \mathbf V_{Nn}}$分别为$150.6\,\mathrm{V}$（$10\,\Omega$负载）、$260.8\,\mathrm{V}$（$20\,\Omega$）与$301.1\,\mathrm{V}$（$40\,\Omega$）。负载最轻的一相承受$301\,\mathrm{V}$，比其额定值高$31\,\%$，其上的设备可能被烧毁，而重载的一相则跌落到$151\,\mathrm{V}$。这就是中性线从不单独装熔断器的原因。
:::
:::

::: exercise 三相节省的铜 {level=3}
要在线间电压$V_L$下以单位功率因数把功率$P$输送距离$\ell$，并规定总损耗为$P_{\text{loss}}$。假设导体电阻率为$\rho$、截面积为$A$，同一系统内所有导体相同，比较 (a) 两线制单相线路与 (b) 三线制三相线路所需的导体总体积。
::: hint
对每个系统，把$P_{\text{loss}}$用$A$表示，解出$A$，再乘以导体根数与$\ell$。
:::
::: solution
(a) 电流$I = P/V_L$，损耗$2I^2\rho\ell/A_1$，故$A_1 = 2\rho\ell P^2/(V_L^2P_{\text{loss}})$，体积为$2\ell A_1 = 4\rho\ell^2P^2/(V_L^2P_{\text{loss}})$。

(b) 每根线电流$I = P/(\sqrt3V_L)$，损耗$3I^2\rho\ell/A_3 = \rho\ell P^2/(V_L^2A_3)$，故$A_3 = \rho\ell P^2/(V_L^2P_{\text{loss}})$，体积为$3\ell A_3 = 3\rho\ell^2P^2/(V_L^2P_{\text{loss}})$。

比值为$3/4$：在功率、电压与损耗相同时，三相输电所需的导体材料是单相的$75\,\%$。
:::
:::
