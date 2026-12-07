你用过的几乎每一度电都是由**同步电机**产生的。燃煤、燃气与核电厂中的汽轮机驱动二极或四极同步发电机，单机容量可达$1.7\,\mathrm{GW}$；水轮机驱动低速多极的同步发电机；所有这些发电机，在整个大陆的范围内，都与电网频率严格同步地转动。作为电动机运行时，同步电机以精确恒定的转速驱动大型压缩机、轧机和船舶推进器；而且由于其功率因数可以随意调节，它们还能向工厂或电网提供无功功率。电动汽车和机器人中的永磁同步电动机是它们的近亲，在[[electric-machines/special-machines]]中讨论。

本章分析处于对称稳态的同步电机。定子就是[[electric-machines/rotating-magnetic-fields]]中的三相绕组；转子带有直流励磁绕组，恰好以同步转速转动。我们推导每相模型——**同步电抗**后的内电动势——并说明如何用空载试验与短路试验测量它。相量图给出发电机的励磁与电压调整率。**功角特性**表明有功功率如何依赖于功角以及它如何限制稳定性；接在**无穷大母线**上的电机的行为说明了运行人员如何用原动机控制有功功率、用励磁控制无功功率。最后我们讨论同步电动机、功率因数补偿，以及凸极电机的双反应理论。

## 结构

同步电机的定子是一个带有分布式三相绕组的叠片铁心，在这种电机中该绕组称为**电枢**绕组，因为它承载负载电流。转子上装有**励磁**绕组，通过集电环供以直流电，或者——在大多数大型电机中——由**无刷励磁机**供电：无刷励磁机是装在同一轴上的一台小型交流发电机，其输出由随转子旋转的二极管整流。

转子有两种类型。**隐极**（圆柱形、非凸极）电机的励磁绕组分布在实心钢圆柱的槽中，气隙均匀，磁场接近正弦。它们用于高速：$3000$或$3600\,\mathrm{r/min}$（两极）以及$1500$或$1800\,\mathrm{r/min}$（四极），因为细长的转子能承受巨大的离心力；这类**汽轮发电机**直径可达$1.2\,\mathrm m$、长$8\,\mathrm m$。**凸极**电机的集中励磁线圈装在突出的磁极上。它们用于低速，典型的是$75$到$500\,\mathrm{r/min}$的水轮机，由$n = 120f/P$，这需要很多极，从而得到一个短而直径大的转子。由于气隙不均匀，凸极电机沿磁极方向与横跨磁极方向具有不同的电抗。

## 等效电路

### 内电动势与电枢反应

当转子以同步转速转动、励磁电流为$I_f$时，转子磁场扫过定子绕组，由[[electric-machines/rotating-magnetic-fields#thm-ac-emf]]在每相中感应出**内电动势**或**励磁电动势**

$$
E_f = 4.44fk_wN_{\text{ph}}\Phi_f,
$$

其中$\Phi_f$是仅由励磁产生的每极磁通。空载时，$E_f$就是端电压，它对$I_f$的依赖关系就是电机的**空载特性**（OCC）：起初是线性的（**气隙线**），然后随着铁的饱和而弯曲。

当电枢载有对称电流时，它们产生自己的以同步转速旋转的磁场，即**电枢反应**，它与转子磁场相加。因此，合成气隙磁场——它感应出实际的气隙电压——并不是仅由转子产生的磁场。

::: definition 同步电抗 {#def-sync-reactance}
在铁为线性的隐极电机中，电枢反应磁场与电枢电流成正比，在每相中感应出滞后电流$90^\circ$的电压$-jX_{\text{ar}}\mathbf I_a$。把它与电枢绕组的漏电抗$X_\ell$合在一起，定义**同步电抗**

$$
X_s = X_\ell + X_{\text{ar}},
$$

以及**同步阻抗**$Z_s = R_a + jX_s$，其中$R_a$为每相电枢电阻。典型的不饱和值：汽轮发电机为$1$到$2.5\,\mathrm{pu}$，凸极电机为$0.6$到$1.5\,\mathrm{pu}$；$R_a$通常低于$0.01\,\mathrm{pu}$，常被忽略。
:::

::: theorem 隐极同步电机的每相模型 {#thm-sync-model}
在对称稳态下，铁为线性的隐极同步电机的每一相等效于励磁电动势$\mathbf E_f$（其大小由励磁电流决定，其相位由转子位置确定）与同步阻抗串联。按发电机惯例（电流$\mathbf I_a$流出端子），

$$
\mathbf V_t = \mathbf E_f - (R_a + jX_s)\mathbf I_a,
$$ {#eq-sync-gen}

按电动机惯例（电流流入），$\mathbf V_t = \mathbf E_f + (R_a + jX_s)\mathbf I_a$。$\mathbf E_f$超前$\mathbf V_t$的角度$\delta$称为**功角**（转矩角、负载角）；发电机$\delta > 0$，电动机$\delta < 0$。
:::

::: proof
铁为线性时，气隙磁动势是转子磁动势与电枢磁动势之和，气隙磁通以及感应电压是各自贡献之和。转子贡献$\mathbf E_f$。[[electric-machines/rotating-magnetic-fields#thm-rotating-field]]的电枢磁动势与它正经过其轴线的那一相的电流在空间上同相；其磁通在每相中感应出与$\omega$乘以磁链成正比的电压，因而滞后产生它的电流$90^\circ$，即$-jX_{\text{ar}}\mathbf I_a$。合成的**气隙电压**为$\mathbf E_r = \mathbf E_f - jX_{\text{ar}}\mathbf I_a$。端电压等于气隙电压减去漏电抗与电阻上的压降：$\mathbf V_t = \mathbf E_r - (R_a + jX_\ell)\mathbf I_a$。合并即得[[#eq-sync-gen]]。把电流方向反过来就得到电动机形式。
:::

这个模型表明，从端子看去，同步电机就像一个位于大电抗之后的电压源。这个电抗主要是电枢反应而不是漏抗：它是一种虚构，代表负载电流对气隙磁场的改变，只有在铁为线性、或在给定工作点附近近似线性时才成立。

### 测量同步电抗

两个试验就够了。**空载试验**在电枢开路的情况下以同步转速驱动电机，记录端电压对$I_f$的关系（空载特性）。**短路试验**把三个端子短接，记录电枢电流对$I_f$的关系（短路特性，SCC）。电枢短路时，电枢反应几乎抵消了励磁磁场，所以铁不饱和，短路特性是一条直线。于是在同一励磁电流下

$$
X_s \approx \frac{V_{\text{ph,oc}}(I_f)}{I_{\text{sc}}(I_f)},
$$

其中开路电压取自气隙线时得到**不饱和**值，取自额定电压下的空载特性时得到近似的**饱和**值。**短路比**（SCR）即产生额定空载电压所需的励磁电流除以产生额定短路电流所需的励磁电流，近似等于以标幺值表示的$1/X_s$（饱和值）。短路比高（$X_s$低）的电机更大、更贵，但更稳定。

::: example 由试验求同步电抗 {#ex-tests}
一台三相、星形连接、$20\,\mathrm{MVA}$、$11\,\mathrm{kV}$、$50\,\mathrm{Hz}$发电机，在空载特性的线性部分上，励磁电流为$200\,\mathrm A$时给出额定空载电压。同一励磁电流在短路试验中驱动出$1300\,\mathrm A$。求以欧和标幺值表示的$X_s$，以及短路比。
::: solution
相电压为$11\,000/\sqrt3 = 6351\,\mathrm V$，所以每相$X_s = 6351/1300 = 4.885\,\Omega$。基准阻抗为$Z_b = 11^2/20 = 6.05\,\Omega$，所以$X_s = 0.807\,\mathrm{pu}$。额定电流为$20\times10^6/(\sqrt3\times11\,000) = 1050\,\mathrm A$，在直线短路特性上需要$200\times1050/1300 = 161.5\,\mathrm A$的励磁电流，所以$\mathrm{SCR} = 200/161.5 = 1.24 = 1/0.807$。由于试验点在气隙线上，这是不饱和电抗。
:::
:::

## 相量图与电压调整率

对于在端电压$\mathbf V_t$下输出电流$\mathbf I_a$的发电机，[[#eq-sync-gen]]给出所需的励磁：$\mathbf E_f = \mathbf V_t + (R_a + jX_s)\mathbf I_a$。把$\mathbf V_t$画成水平的，压降$jX_s\mathbf I_a$垂直于电流，所以对滞后电流它指向右上方，$\mathbf E_f$比$\mathbf V_t$大得多；对超前电流它指向左上方，$\mathbf E_f$可能比$\mathbf V_t$小。发电机的**电压调整率**为$(E_f - V_t)/V_t$，即在励磁电流与转速不变时卸去负载后端电压的升高。

::: example 20 MVA发电机的励磁与电压调整率 {#ex-regulation}
[[#ex-tests]]中的发电机在额定电压下输出额定电流。忽略$R_a$与饱和，求以下功率因数下的$E_f$、功角与电压调整率：(a) $0.8$滞后；(b) $1$；(c) $0.8$超前。
::: solution
取$\mathbf V_t = 6351\angle 0^\circ\,\mathrm V$，$X_s = 4.885\,\Omega$：

(a) $\mathbf I_a = 1050\angle -36.87^\circ\,\mathrm A$；$jX_s\mathbf I_a = 5128\angle 53.13^\circ = 3077 + j4102\,\mathrm V$；$\mathbf E_f = 9428 + j4102 = 10\,282\angle 23.5^\circ\,\mathrm V$（线电压$17.8\,\mathrm{kV}$）。电压调整率$(10\,282 - 6351)/6351 = 62\,\%$。

(b) $\mathbf E_f = 6351 + j5128 = 8163\angle 38.9^\circ\,\mathrm V$，电压调整率$29\,\%$。

(c) $\mathbf I_a = 1050\angle 36.87^\circ$；$\mathbf E_f = 6351 - 3077 + j4102 = 5249\angle 51.4^\circ\,\mathrm V$，电压调整率$-17\,\%$：卸去超前负载会使电压**降低**。

同步发电机的电压调整率很大，因为$X_s$很大；没有任何发电机在恒定励磁电流下运行。**自动电压调节器**连续调节$I_f$以保持$V_t$。由于铁会饱和，(a) 中实际的$E_f$需要的励磁电流会比线性模型所示的稍多一些。
:::
:::

::: warning 相与线，发电机与电动机
每相模型中的$E_f$、$V_t$与$X_s$是星形等效电路的**相**量；只在最后才给出线电压，乘以$\sqrt3$。三相功率是每相功率的三倍。还要分清惯例：按发电机惯例$\mathbf E_f = \mathbf V_t + jX_s\mathbf I_a$，$\mathbf E_f$超前$\mathbf V_t$；按电动机惯例$\mathbf E_f = \mathbf V_t - jX_s\mathbf I_a$，$\mathbf E_f$滞后。混用两者会使$\delta$变号，在纸面上把发电机变成电动机。
:::

## 功角特性

::: theorem 隐极电机的有功功率与无功功率 {#thm-power-angle}
对于$R_a = 0$、相电压为$V_t$与$E_f$、功角为$\delta$的隐极同步发电机，端口输出的三相有功功率与无功功率为

$$
P = \frac{3V_tE_f}{X_s}\sin\delta,\qquad Q = \frac{3V_t}{X_s}\left(E_f\cos\delta - V_t\right).
$$ {#eq-power-angle}

有功功率在$\delta = 90^\circ$处最大，$P_{\max} = 3V_tE_f/X_s$：这就是**静态稳定极限**。转矩为$T = P/\omega_s$。
:::

::: proof
取$\mathbf V_t = V_t\angle 0^\circ$、$\mathbf E_f = E_f\angle\delta$，[[#eq-sync-gen]]给出$\mathbf I_a = (\mathbf E_f - \mathbf V_t)/(jX_s)$。每相复功率为

$$
\mathbf V_t\mathbf I_a^* = V_t\,\frac{E_f\angle -\delta - V_t}{-jX_s} = \frac{jV_t}{X_s}\bigl(E_f\cos\delta - jE_f\sin\delta - V_t\bigr) = \frac{V_tE_f\sin\delta}{X_s} + j\frac{V_t(E_f\cos\delta - V_t)}{X_s}.
$$

乘以$3$即得[[#eq-power-angle]]。无损耗时，端口功率等于气隙功率，转子以$\omega_s$转动，所以$T = P/\omega_s$。
:::

由此得出三个事实。**有功功率取决于$\delta$**：要输出更多功率，原动机必须把转子推得更超前于端电压。**无功功率主要取决于$E_f$**：$\delta$小时$Q\approx3V_t(E_f - V_t)/X_s$，所以$E_f$超过$V_t$的发电机（**过励**）提供无功功率，而$E_f < V_t$的发电机（**欠励**）吸收无功功率。并且存在一个**稳定极限**：超过$\delta = 90^\circ$后，角度越大功率反而越小，所以若原动机的输入超过$P_{\max}$，转子就会加速、滑极并失去同步。

::: widget plot
f: E*sin(x)/X; E*sin(x)/X + 0.5*(1/Xq - 1/X)*sin(2*x)
x: 0, pi
y: 0, 3
piticks: true
sliders: E=1.5:0.5:2.5:0.05; X=1:0.5:2:0.05; Xq=0.6:0.3:1:0.05
labels: P\ \text{（隐极，} X_s = X\text{）}; P\ \text{（凸极，} X_d = X\text{）}
caption: $V_t = 1\,\mathrm{pu}$时的标幺功角曲线，励磁为$E$，同步（直轴）电抗为$X$；第二条曲线加上了交轴电抗为$X_q$的凸极电机的磁阻项。增大$E$：隐极曲线的峰值成比例升高，给定功率所需的角度减小，所以电机更稳定。使$X_q$小于$X$：凸极曲线的峰值移到$90^\circ$以下并增大。令$X_q = X$，两条曲线重合。
:::

曲线的斜率$\mathrm dP/\mathrm d\delta = (3V_tE_f/X_s)\cos\delta$称为**整步功率系数**。它度量转子受扰动而超前于其平衡位置时的恢复功率，因而起着把转子连到电网上的弹簧刚度的作用。它与转子的惯量一起决定功角振荡的固有频率，通常为$0.5$到$2\,\mathrm{Hz}$，在[[power-systems]]中用**摇摆方程**研究。

## 在无穷大母线上运行

接入大电网的发电机看到的是一条电压与频率由成千上万台其他电机决定的母线：**无穷大母线**。其转速被锁定在电网上，运行人员无法改变它。剩下两种控制手段。

- **原动机转矩（调速器）。**开大蒸汽阀或水门，轴转矩增大。转子瞬间前移，$\delta$增大，电功率上升，直到与新的机械输入平衡。有功功率由原动机控制。
- **励磁电流（励磁机）。**改变$I_f$即改变$E_f$。在有功功率恒定时，由[[#eq-power-angle]]，$E_f\sin\delta$固定，所以$\mathbf E_f$的端点在相量图中沿一条水平线移动，$\delta$随之调整，电流的无功分量发生变化。无功功率由励磁控制。

::: theorem 恒功率轨迹与V形曲线 {#thm-v-curves}
对于向相电压为$V$的无穷大母线输出恒定有功功率$P$的隐极电机，电枢电流随励磁的变化为

$$
I_a = \frac1{X_s}\sqrt{\left(\sqrt{E_f^2 - c^2} - V\right)^2 + c^2},\qquad c = \frac{PX_s}{3V},
$$ {#eq-v-curve}

它在功率因数为1、$E_f = \sqrt{V^2 + c^2}$时最小，$I_a = P/(3V)$；励磁更高（滞后，过励）或更低（超前，欠励）时都会增大。当$E_f$降到$c$、此时$\delta = 90^\circ$时，失去同步。
:::

::: proof
由[[#eq-power-angle]]，$E_f\sin\delta = PX_s/(3V) = c$，所以对$\delta \le 90^\circ$有$E_f\cos\delta = \sqrt{E_f^2 - c^2}$。于是$jX_s\mathbf I_a = \mathbf E_f - \mathbf V = (E_f\cos\delta - V) + jc$，其模除以$X_s$即得[[#eq-v-curve]]。当实部为零即$E_f\cos\delta = V$时电流最小，此时$jX_s\mathbf I_a$竖直，$\mathbf I_a$与$\mathbf V$同相。在$E_f = c$处根号内为零，$\delta = 90^\circ$；低于此值不存在稳态解。
:::

::: widget plot
f: abs(x - 1)/X; sqrt((sqrt(x^2 - (0.4*X)^2) - 1)^2 + (0.4*X)^2)/X; sqrt((sqrt(x^2 - (0.8*X)^2) - 1)^2 + (0.8*X)^2)/X
x: 0, 2.5
y: 0, 1.6
sliders: X=1:0.6:2:0.05
labels: P = 0; P = 0.4; P = 0.8
caption: 无穷大母线（$V = 1\,\mathrm{pu}$）上同步电机的V形曲线：在恒定有功功率$P$（pu）下，电枢电流（pu）对励磁$E_f$（pu）的曲线，同步电抗为$X$。每条曲线的最低点都在功率因数为1处；其右侧电机过励，提供无功功率，左侧欠励，吸收无功功率。$P > 0$的曲线在左端终止于$E_f = PX$，即稳定极限。增大$X$，极限移向更高的励磁：高电抗电机不能深度欠励。
:::

::: example 在母线上减小励磁 {#ex-infinite-bus}
[[#ex-tests]]中的发电机接在$11\,\mathrm{kV}$无穷大母线上，以$0.8$滞后功率因数输出$16\,\mathrm{MW}$，所以$E_f = 10\,282\,\mathrm V$，$\delta = 23.5^\circ$（来自[[#ex-regulation]]）。(a) 求此励磁下的最大功率以及每度的整步功率。(b) 在原动机功率不变的情况下，把励磁电流减小$20\,\%$。求新的功角、电枢电流与功率因数。(c) 它仍能输出$16\,\mathrm{MW}$的最小励磁是多少？
::: solution
(a) $P_{\max} = 3\times6351\times10\,282/4.885 = 40.1\,\mathrm{MW}$。整步功率：$P_{\max}\cos23.5^\circ = 36.8\,\mathrm{MW/rad} = 0.642\,\mathrm{MW}$每度。

(b) 铁为线性时，$E_f = 0.8\times10\,282 = 8225\,\mathrm V$。由$P = 3V_tE_f\sin\delta/X_s$：$\sin\delta = 16\times10^6\times4.885/(3\times6351\times8225) = 0.499$，所以$\delta = 29.9^\circ$。于是$\mathbf I_a = (8225\angle 29.9^\circ - 6351)/(j4.885) = 855\angle -10.7^\circ\,\mathrm A$。功率因数为$\cos10.7^\circ = 0.982$滞后；无功输出从$12\,\mathrm{Mvar}$降到$3.0\,\mathrm{Mvar}$，电流从$1050\,\mathrm A$降到$855\,\mathrm A$，而有功功率保持$16\,\mathrm{MW}$。

(c) 极限是$\delta = 90^\circ$：$E_f = PX_s/(3V_t) = 16\times10^6\times4.885/(3\times6351) = 4103\,\mathrm V$，即额定相电压的$0.65$。发电机从不在如此接近极限的状态下运行；保护装置与电压调节器使励磁保持在远高于它的水平，电机的**运行极限图**标出了安全的欠励区域。
:::
:::

::: quiz
无穷大母线上的一台同步发电机以功率因数1输出功率。运行人员增大励磁电流，调速器整定不变。会发生什么？
- [ ] 有功输出增大
- [ ] 转子加速
- [x] 功角减小，发电机开始向母线提供滞后无功功率
- [ ] 发电机开始从母线吸收无功功率
::: solution
有功功率由原动机决定，所以$E_f\sin\delta$不变：$E_f$升高时$\delta$减小。转速被锁定在电网上。由[[#eq-power-angle]]，$Q$从零开始上升：过励发电机提供无功功率（从电网看，它表现得像一个电容器，输出滞后于母线电压的电流）。
:::
:::

## 同步电动机

同步电动机在直到其失步转矩$T_{\max} = 3V_tE_f/(X_s\omega_s)$的任何负载下都恰好以同步转速运行。与发电机一样，它的无功功率由励磁决定：欠励时它像感应电动机一样吸取滞后电流，过励时吸取**超前**电流，向工厂提供无功功率。不带机械负载、纯粹用来提供无功功率的同步电动机称为**同步调相机**。

同步电动机自身没有起动转矩：静止时定子磁场以全速扫过转子，转矩的平均值为零（[[electric-machines/energy-conversion#thm-average-torque]]）。电动机或者由变频器起动，或者利用**阻尼绕组**（极面中的笼型导条）作为感应电动机起动，在转子接近同步转速时再加上直流励磁。阻尼绕组还在正常运行中阻尼功角的振荡。

::: example 用同步电动机补偿功率因数 {#ex-pf-correction}
某工厂以$6.6\,\mathrm{kV}$供电，负荷为$2\,\mathrm{MW}$、功率因数$0.75$滞后。一台新压缩机需要一台$520\,\mathrm{kW}$（电输入）的同步电动机，额定$1\,\mathrm{MVA}$、$6.6\,\mathrm{kV}$，$X_s = 1.0\,\mathrm{pu}$，$R_a$可忽略。选择电动机的励磁，使工厂的总功率因数变为$0.92$滞后。检验电动机是否在其额定范围之内。
::: solution
**无功功率平衡。**现有负荷吸取$Q_L = 2\tan(\cos^{-1}0.75) = 1.764\,\mathrm{Mvar}$。加上电动机后有功功率为$2.52\,\mathrm{MW}$，在$0.92$滞后时总无功功率必须为$2.52\tan(\cos^{-1}0.92) = 1.074\,\mathrm{Mvar}$。因此电动机必须在吸收$0.520\,\mathrm{MW}$的同时**提供**$0.690\,\mathrm{Mvar}$。其视在功率为$\sqrt{0.520^2 + 0.690^2} = 0.864\,\mathrm{MVA}$，在$1\,\mathrm{MVA}$额定值之内。

**励磁。**每相$V_t = 6600/\sqrt3 = 3811\,\mathrm V$，$X_s = 1.0\times6.6^2/1 = 43.56\,\Omega$。电动机吸收的复功率为$\mathbf S = 0.520 - j0.690\,\mathrm{MVA}$，所以

$$
\mathbf I_a = \left(\frac{\mathbf S}{3\mathbf V_t}\right)^* = \frac{(0.520 + j0.690)\times10^6}{3\times3811} = 75.6\angle 53.0^\circ\,\mathrm A,
$$

为超前电流。按电动机惯例，$\mathbf E_f = \mathbf V_t - jX_s\mathbf I_a = 3811 - j43.56\times75.6\angle 53.0^\circ = 6739\angle -17.1^\circ\,\mathrm V$，即线电压$11.7\,\mathrm{kV}$、$1.77\,\mathrm{pu}$：深度过励，转子滞后端电压$17.1^\circ$。

励磁电流必须大到足以在空载特性上产生$E_f = 1.77\,\mathrm{pu}$，励磁绕组必须按此设计。工厂的线电流从$233\,\mathrm A$变为$240\,\mathrm A$：尽管增加了$520\,\mathrm{kW}$，它几乎没有上升，因为无功电流减小了。
:::
:::

::: application 运行极限图
发电机的运行极限构成其**运行极限图**，画在$P$–$Q$平面上。电枢发热极限是一个半径等于额定MVA的圆；励磁发热极限是一个圆心在$Q = -3V_t^2/X_s$、半径为$3V_tE_{f,\max}/X_s$的圆，它限制了滞后功率因数下的运行；原动机限制$P$；在欠励区，静态稳定极限与定子端部发热限制了所能吸收的无功功率。电网调度人员在这些极限图之内调度发电机，额定功率因数（常为$0.85$或$0.9$滞后）标出了电枢极限与励磁极限的交点。
:::

## 凸极电机

在凸极电机中，气隙在极面上方很短（**直轴**，$d$），在两极之间很长（**交轴**，$q$）。沿$d$轴的电枢磁动势遇到的磁阻比沿$q$轴的小，所以单一的同步电抗无法描述这种电机。安德烈·布隆代尔（André Blondel）的**双反应理论**把电枢电流分解为沿两个轴的分量，每个分量有自己的电抗：**直轴同步电抗**$X_d$与较小的**交轴同步电抗**$X_q$（通常$X_q\approx0.6X_d$到$0.7X_d$）。

::: theorem 双反应模型与功角方程 {#thm-two-reaction}
把电枢电流分解为$\mathbf I_d$（沿$d$轴，垂直于$\mathbf E_f$）与$\mathbf I_q$（与$\mathbf E_f$同相）。在$R_a = 0$时，按发电机惯例，

$$
\mathbf E_f = \mathbf V_t + jX_d\mathbf I_d + jX_q\mathbf I_q,
$$ {#eq-two-reaction}

在功角$\delta$下输出的三相功率为

$$
P = \frac{3V_tE_f}{X_d}\sin\delta + \frac{3V_t^2}2\left(\frac1{X_q} - \frac1{X_d}\right)\sin2\delta.
$$ {#eq-salient-power}
:::

::: proof
每个电流分量沿其自身的轴产生正弦电枢磁动势，该轴上磁阻恒定，所以每个分量以自己的电抗感应出滞后它$90^\circ$的电压；叠加即得[[#eq-two-reaction]]。取$\mathbf E_f$沿$q$轴，与$\mathbf V_t = V_t\angle0^\circ$成角$\delta$。把$\mathbf V_t$分解为沿$\mathbf E_f$与垂直于$\mathbf E_f$的分量：沿$\mathbf E_f$为$V_t\cos\delta$，垂直于它为$V_t\sin\delta$（指向$-d$方向）。沿$\mathbf E_f$方向唯一的压降是$X_dI_d$（因为$jX_d\mathbf I_d$平行于$\mathbf E_f$），所以$E_f = V_t\cos\delta + X_dI_d$，得$I_d = (E_f - V_t\cos\delta)/X_d$。垂直于$\mathbf E_f$方向唯一的压降是$X_qI_q$：$X_qI_q = V_t\sin\delta$，所以$I_q = V_t\sin\delta/X_q$。每相功率等于沿各轴电压分量与电流分量乘积之和：$P/3 = I_qV_t\cos\delta + I_dV_t\sin\delta$，其中$I_d$取使发出功率为正的方向为正（即$\mathbf V_t$沿$-d$的分量方向）。代入，

$$
\frac P3 = \frac{V_t^2\sin\delta\cos\delta}{X_q} + \frac{V_t\sin\delta(E_f - V_t\cos\delta)}{X_d} = \frac{V_tE_f\sin\delta}{X_d} + V_t^2\sin\delta\cos\delta\left(\frac1{X_q} - \frac1{X_d}\right),
$$

且$\sin\delta\cos\delta = \tfrac12\sin2\delta$。
:::

第二项是**磁阻功率**：即使没有励磁电流它也存在，因为凸极转子倾向于与电枢磁场对齐（[[electric-machines/energy-conversion]]）。它使功角曲线在小角度时更陡，并把峰值移到$90^\circ$以下。要由端口条件求$\mathbf E_f$，先构造$\mathbf E_Q = \mathbf V_t + jX_q\mathbf I_a$：它沿$\mathbf E_f$方向，因而给出$\delta$；然后$E_f = E_Q + (X_d - X_q)\abs{I_d}$。

::: example 凸极发电机 {#ex-salient}
一台$X_d = 1.0\,\mathrm{pu}$、$X_q = 0.6\,\mathrm{pu}$的凸极发电机，在额定电压、功率因数$0.8$滞后下输出额定电流（$1\,\mathrm{pu}$）。求$E_f$与$\delta$，并与取$X_s = X_d$的隐极计算比较。求此励磁下的最大功率。
::: solution
$\mathbf I_a = 1\angle -36.87^\circ = 0.8 - j0.6$。于是$\mathbf E_Q = 1 + j0.6(0.8 - j0.6) = 1.36 + j0.48 = 1.442\angle 19.44^\circ$，所以$\delta = 19.44^\circ$。电流与$\mathbf E_f$的夹角为$19.44^\circ + 36.87^\circ = 56.31^\circ$，所以$\abs{I_d} = \sin56.31^\circ = 0.832$，$I_q = \cos56.31^\circ = 0.555\,\mathrm{pu}$。因此$E_f = 1.442 + (1.0 - 0.6)\times0.832 = 1.775\,\mathrm{pu}$。

用标幺值形式的[[#eq-salient-power]]校核（去掉$3$）：$1.775\sin19.44^\circ + 0.5(1/0.6 - 1)\sin38.88^\circ = 0.591 + 0.209 = 0.800\,\mathrm{pu}$。正确。

取$X_s = 1.0$的隐极模型会给出$\mathbf E_f = 1 + j(0.8 - j0.6) = 1.6 + j0.8 = 1.789\angle 26.57^\circ$：励磁几乎相同，但角度更大，为$26.6^\circ$而不是$19.4^\circ$。对$P(\delta)$数值求最大值得$P_{\max} = 1.884\,\mathrm{pu}$，位于$\delta = 72.2^\circ$处，而仅有励磁项时为$90^\circ$处的$1.775\,\mathrm{pu}$。凸极性使电机更"硬"，也稍强一些。
:::
:::

## 发电机的并网

发电机接入带电母线之前，其电压必须在四个方面与母线一致：相同的**相序**、相同的**频率**（实际上略高一些，使它在并网时带上一点负载）、相同的**电压幅值**，以及断路器合闸瞬间相同的**相角**。不一致会引起冲击电流——它只受电机很小的次暂态电抗限制——并在轴上产生剧烈的转矩。过去靠观察灯光和**同步表**来并网；如今自动准同期装置在四个条件都在容差范围之内时合上断路器。

::: history
早期的交流电站，如塞巴斯蒂安·齐亚尼·德费兰蒂（Sebastian Ziani de Ferranti）在伦敦设计的德特福德电站（1887年设计，1890年起供应$10\,\mathrm{kV}$电力），使用单相交流发电机。1891年从劳芬到法兰克福的三相输电，由奥利康公司的查尔斯·E. L. 布朗（Charles E. L. Brown）设计的三相发电机供电；1895年，尼亚加拉瀑布的亚当斯电站开始运行西屋公司的$5000$马力两相发电机。布朗——此时已是布朗-博韦里公司的创始人之一——在1900年前后随着汽轮机取代往复式蒸汽机，为高速汽轮发电机研制了开槽的圆柱形转子。安德烈·布隆代尔（André Blondel）于1899年发表了凸极电机的双反应理论，通用电气公司的罗伯特·H. 帕克（Robert H. Park）于1929年提出了$dq$变换以及同步电机的一般动态模型。
:::

## 后续内容

同步电机是[[power-systems]]的核心：每相模型加上描述扰动后最初几个周期内电机响应的**暂态**电抗与**次暂态**电抗，是故障计算的基础；功角曲线与摇摆方程是稳定性研究的基础。励磁系统与自动电压调节器以及调速器是电力系统控制的主题。在[[electric-machines/special-machines]]中，励磁绕组被永磁体代替，配上逆变器与转子位置传感器，同步电机就成为现代传动中的无刷电动机，用帕克所引入的同样的$dq$思想来控制。

::: summary
- 同步电机有一个直流励磁的转子，恰好以$n_s = 120f/P$转动；高速时用隐极转子，低速时用凸极。
- 每相是同步电抗$X_s$后的电动势$E_f$（由励磁电流决定），$X_s$主要来自电枢反应；$X_s$由空载试验与短路试验求得，短路比$\approx 1/X_s$（标幺值）。
- 发电机：$\mathbf E_f = \mathbf V_t + jX_s\mathbf I_a$，$\mathbf E_f$超前$\mathbf V_t$功角$\delta$。电压调整率很大，所以励磁是自动控制的。
- $P = 3V_tE_f\sin\delta/X_s$，$Q = 3V_t(E_f\cos\delta - V_t)/X_s$：有功功率由原动机通过$\delta$决定，无功功率由励磁通过$E_f$决定；静态极限为$\delta = 90^\circ$。
- 在无穷大母线上，V形曲线给出恒功率下电枢电流对励磁的关系，最低点在功率因数为1处；过励电机提供无功功率。
- 同步电动机以恒定转速运行，过励时可补偿工厂的功率因数；它们借助阻尼绕组作为感应电动机起动，或由变频器起动。
- 凸极电机需要$X_d$与$X_q$；其功率包含磁阻项$\propto(1/X_q - 1/X_d)\sin2\delta$。
:::

## 习题

::: exercise 同步电抗 {level=1 check="(6600/sqrt(3))/420"}
一台星形连接的$6.6\,\mathrm{kV}$发电机给出额定空载电压，在气隙线上同一励磁电流下的短路电流为$420\,\mathrm A$。求每相不饱和同步电抗（以欧计）。
::: solution
$X_s = (6600/\sqrt3)/420 = 3811/420 = 9.07\,\Omega$。
:::
:::

::: exercise 最大功率 {level=1 check="3*6351*8000/5"}
一台每相$X_s = 5\,\Omega$、每相$E_f = 8000\,\mathrm V$的隐极发电机接到每相$6351\,\mathrm V$的母线上。求静态最大功率（以瓦计）。
::: solution
$P_{\max} = 3V_tE_f/X_s = 3\times6351\times8000/5 = 30.5\,\mathrm{MW}$。
:::
:::

::: exercise 功角 {level=1 check="asin(0.5)*180/pi"}
一台发电机在励磁不变的情况下输出其最大功率的一半，它运行在多大的功角下（以度计）？
::: solution
$\sin\delta = 0.5$，所以$\delta = 30^\circ$。
:::
:::

::: exercise 功率因数为1时的励磁 {level=2 check="sqrt(1+0.9^2)"}
一台$X_s = 0.9\,\mathrm{pu}$的隐极发电机在功率因数为1、端电压$1\,\mathrm{pu}$下输出$1\,\mathrm{pu}$电流。求以标幺值表示的$E_f$与功角。
::: solution
$\mathbf E_f = 1 + j0.9\times1 = 1.345\angle 42.0^\circ\,\mathrm{pu}$。$E_f = 1.345\,\mathrm{pu}$，$\delta = 42.0^\circ$。
:::
:::

::: exercise 同步电动机的失步转矩 {level=2 check="3*(400/sqrt(3))*300/(2*2*pi*1500/60)"}
一台$400\,\mathrm V$、四极、$50\,\mathrm{Hz}$同步电动机每相$X_s = 2\,\Omega$，励磁到每相$E_f = 300\,\mathrm V$。求其失步转矩（以N·m计）。
::: solution
$P_{\max} = 3\times230.9\times300/2 = 103.9\,\mathrm{kW}$；$\omega_s = 157.1\,\mathrm{rad/s}$；$T_{\max} = 661\,\mathrm{N\,m}$。
:::
:::

::: exercise 由励磁决定无功功率 {level=2}
[[#ex-infinite-bus]]中的发电机正输出$16\,\mathrm{MW}$。求使它输出无功功率为零的励磁$E_f$（相值），以及此时的电枢电流。
::: solution
功率因数为1时，$E_f = \sqrt{V^2 + c^2}$，$c = PX_s/(3V) = 4103\,\mathrm V$（[[#thm-v-curves]]）：$E_f = \sqrt{6351^2 + 4103^2} = 7561\,\mathrm V$，$\delta = \arctan(4103/6351) = 32.9^\circ$。电流为$P/(3V) = 16\times10^6/(3\times6351) = 840\,\mathrm A$，即V形曲线的最低点。
:::
:::

::: exercise 同步调相机 {level=2 check="3*(6600/sqrt(3))*(9000-6600/sqrt(3))/43.56"}
$6.6\,\mathrm{kV}$母线上的一台同步调相机每相$X_s = 43.56\,\Omega$（忽略损耗）。求每相$E_f = 9000\,\mathrm V$时它提供的无功功率（以var计）。
::: solution
$P = 0$时$\delta = 0$，$Q = 3V_t(E_f - V_t)/X_s = 3\times3811\times(9000 - 3811)/43.56 = 1.362\,\mathrm{Mvar}$。若欠励（$E_f < 3811\,\mathrm V$），它将转而吸收无功功率。
:::
:::

::: exercise 由凸极电机变成的磁阻电动机 {level=3}
一台$X_d = 1.0\,\mathrm{pu}$、$X_q = 0.6\,\mathrm{pu}$的凸极同步电动机在接于$1\,\mathrm{pu}$电源时失去励磁（$E_f = 0$）。(a) 它仍能转换的最大标幺功率是多少？在什么角度？(b) 它能否继续驱动$0.3\,\mathrm{pu}$的负载？(c) 隐极电机在同样情况下会怎样？
::: solution
(a) $E_f = 0$时，标幺值形式的[[#eq-salient-power]]给出$P = \tfrac12(1/0.6 - 1)\sin2\delta = 0.333\sin2\delta$。最大值为$0.333\,\mathrm{pu}$，在$\delta = 45^\circ$处（指大小；电动运行时$\delta = -45^\circ$）。

(b) 能，在$\abs\delta = \tfrac12\arcsin(0.3/0.333) = 32.1^\circ$处；电机作为磁阻电动机继续运行，吸取很大的滞后电流来使自身磁化。

(c) 隐极电机有$X_d = X_q$，所以磁阻项为零，$E_f = 0$时它根本没有同步转矩：它失去同步，（即便能运行的话）借助阻尼绕组作为一台性能很差的感应电动机运行。失磁保护会使这类电机跳闸。
:::
:::

::: exercise 设计励磁范围 {level=3}
一台$100\,\mathrm{MVA}$、$13.8\,\mathrm{kV}$隐极发电机，$X_s = 1.8\,\mathrm{pu}$，额定功率因数为$0.85$滞后。(a) 求额定输出时所需的标幺励磁。(b) 运行人员还希望在输出$60\,\mathrm{MW}$的同时吸收$30\,\mathrm{Mvar}$。求此时的励磁与功角，并判断该运行点是否满足$\delta \le 70^\circ$的实际稳定裕度。(c) 求励磁系统在这两点之间必须覆盖的励磁范围。
::: hint
以$100\,\mathrm{MVA}$为基值、取$V_t = 1$进行标幺计算；于是$P = E_f\sin\delta/X_s$，$Q = (E_f\cos\delta - 1)/X_s$。
:::
::: solution
(a) $\mathbf I = 1\angle -31.79^\circ = 0.85 - j0.527$。$\mathbf E_f = 1 + j1.8(0.85 - j0.527) = 1.949 + j1.53 = 2.478\angle 38.1^\circ\,\mathrm{pu}$。

(b) $P = 0.6$，$Q = -0.3$：$E_f\sin\delta = 0.6\times1.8 = 1.08$，$E_f\cos\delta = 1 + (-0.3)(1.8) = 0.46$。所以$E_f = \sqrt{1.08^2 + 0.46^2} = 1.174\,\mathrm{pu}$，$\delta = \arctan(1.08/0.46) = 66.9^\circ$，在$70^\circ$裕度之内，但只是勉强满足；在这一输出下再多吸收无功功率就会突破它。

(c) 励磁必须覆盖$E_f$从约$1.17$到$2.48\,\mathrm{pu}$（在气隙线上），比值为$2.1$；考虑到上端的饱和，励磁电流的范围还要更宽。这对大型发电机是典型的，其励磁机的额定值约为额定输出时空载励磁电流的两倍，再加上用于暂态强励的顶值裕度。
:::
:::
