互联电力系统中的所有同步发电机都步调一致地旋转，每个转子都被网络施加在它上面的电磁转矩保持在相对于其他转子的确定角度上。故障会突然撤去这一转矩的大部分：原动机仍在驱动，电磁输出功率骤降，靠近故障的转子加速。故障切除后，电磁转矩恢复，但转子已经获得了额外的转速与角度。要么它们摆回来并稳定在新的平衡点上，要么它们摆得太远，**失去同步**，“滑极”，必须被切除，并可能引发使整个地区停电的连锁反应。系统能否承受给定的扰动，就是**电力系统稳定性**问题。

本章讨论同步电机的**功角稳定**。我们推导支配转子运动的**摇摆方程**，并把它与[[electric-machines/synchronous-machines]]和[[power-systems/line-models]]中的功角特性结合起来。线性化给出**小干扰稳定性**以及机电振荡的自然频率。对于大扰动，**等面积定则**无须求解任何微分方程就能回答单机-无穷大母线系统的稳定性问题，并给出把稳定性与保护速度联系起来的**极限切除角与极限切除时间**。然后我们像对实际系统那样对摇摆方程进行数值积分，并讨论实践中如何提高稳定性。电机模型由[[power-systems/symmetrical-faults]]中的暂态电抗提供。

## 稳定性的分类

IEEE/CIGRE的分类区分三种稳定性：

- **功角稳定**：同步电机保持同步的能力。它分为**小干扰**稳定（小扰动，例如负荷波动，用线性化分析；失稳表现为增幅振荡）与**暂态**稳定（大扰动，例如故障，在最初几秒内用非线性方程分析）。
- **频率稳定**：在发电与负荷严重失衡之后保持频率的能力，在[[power-systems/economic-dispatch-control]]中与负荷频率控制一起讨论。
- **电压稳定**：维持可接受电压的能力，与[[power-systems/power-system-structure]]中的最大传输能力（鼻形曲线）有关。

基于逆变器的电源又增加了**变流器驱动**稳定与**谐振**稳定两类，在[[power-systems/protection-smart-grid]]中提及。这里我们集中讨论转子角。

## 摇摆方程

考虑一台同步发电机，其转子与原动机的合成转动惯量为$J$，受机械转矩$T_m$驱动，并受电磁转矩$T_e$阻碍。设$\theta_m$为转子相对于固定参考的机械角度。

::: definition 惯性常数 {#def-inertia}
电机的**惯性常数**$H$是它在同步转速下储存的动能除以其额定视在功率：
$$
H = \frac{\tfrac12J\omega_{sm}^2}{S_{\text{rated}}}\quad(\mathrm{MJ/MVA}\text{，即秒}),
$$ {#eq-h}
其中$\omega_{sm}$为同步机械角速度。它是所储存的能量能够提供额定功率的时间。典型值：水轮发电机组为$2$至$4\,\mathrm s$，汽轮发电机与燃气轮发电机为$4$至$9\,\mathrm s$，同步调相机与同步电动机为$1$至$2\,\mathrm s$。
:::

$J$随电机大小变化好几个数量级，而$H$与标幺阻抗一样，落在一个狭窄的范围内。要把$H$换算到系统基准，乘以$S_{\text{rated}}/S_b$。

::: theorem 摇摆方程 {#thm-swing}
设$\delta$为转子相对于以同步角速度$\omega_s$（rad/s，电角度）旋转的参考的电角度。以电机自身额定值为基准的标幺值表示，并忽略转矩与功率换算中转速的微小变化，
$$
\frac{2H}{\omega_s}\,\frac{\mathrm d^2\delta}{\mathrm dt^2} = P_m - P_e - D\frac{\mathrm d\delta}{\mathrm dt},
$$ {#eq-swing}
其中$P_m$为输入机械功率，$P_e$为输出电磁功率，$D\ge0$为综合阻尼绕组与负荷效应的阻尼系数。等价地，记$M = 2H/\omega_s$，则$M\ddot\delta = P_a$，即**加速功率**。
:::

::: proof
转动的牛顿定律为$J\,\mathrm d^2\theta_m/\mathrm dt^2 = T_m - T_e$。写成$\theta_m = \omega_{sm}t + \delta_m$，则$\mathrm d^2\theta_m/\mathrm dt^2 = \mathrm d^2\delta_m/\mathrm dt^2$。乘以转速$\omega_m\approx\omega_{sm}$把转矩化为功率：$J\omega_{sm}\ddot\delta_m = P_m - P_e$。除以$S_{\text{rated}}$，并利用[[#eq-h]]，$J\omega_{sm} = 2HS_{\text{rated}}/\omega_{sm}$：
$$
\frac{2H}{\omega_{sm}}\ddot\delta_m = P_m - P_e\quad(\text{标幺值}).
$$
对于$p$极电机，电角度为$\delta = (p/2)\delta_m$，$\omega_s = (p/2)\omega_{sm}$，所以$\ddot\delta_m/\omega_{sm} = \ddot\delta/\omega_s$，得到不含阻尼的[[#eq-swing]]。阻尼绕组产生的转矩大致与转差速度$\dot\delta$成正比，我们把它作为$-D\dot\delta$加上。
:::

由于$\omega_s = 2\pi f$，系数$2H/\omega_s$常写成$H/(\pi f)$。若$\delta$以电角度的度而不是弧度计，它变为$H/(180f)$。

::: remark 同调机组
同一电厂中的电机，或在一个区域内一起摇摆的电机，可以合并为一台等值电机，其$H$（在统一基准下）等于它们的$H$之和。两台相互摇摆的电机可以化为关于其相对角$\delta_{12} = \delta_1 - \delta_2$的单个方程，等值惯量为$M_1M_2/(M_1 + M_2)$，所以下面的单机-无穷大母线分析也描述了两个区域之间的振荡。
:::

### 单机-无穷大母线系统

在扰动之后约一秒之内，励磁磁链变化很小，发电机可以很好地用**经典模型**表示：暂态电抗$X_d'$后的恒定电压$E'$。若发电机经总转移电抗为$X$（包括$X_d'$）的网络接到电压为$V$的无穷大母线上，则
$$
P_e = \frac{E'V}{X}\sin\delta = P_{\max}\sin\delta,
$$ {#eq-pe}
此处$\delta$为$E'$相对于无穷大母线的角度。这就是[[electric-machines/synchronous-machines]]与[[power-systems/line-models]]中的功角关系。故障或操作会突然改变$X$，从而改变$P_{\max}$，而作为机械角度的$\delta$只能连续变化。

::: example 双回线路发电机的功角曲线 {#ex-smib}
一台发电机（$H = 5\,\mathrm s$，$X_d' = 0.30\,\mathrm{pu}$，$50\,\mathrm{Hz}$）经一台变压器（$0.20\,\mathrm{pu}$）与两条并联线路（每条$0.40\,\mathrm{pu}$）接到电压为$V = 1.0\,\mathrm{pu}$的无穷大母线上。它在$E' = 1.15\,\mathrm{pu}$下输出$P_m = 0.8\,\mathrm{pu}$。求下列情况下的功角曲线与初始角：(a) 故障前；(b) 一条线路中点发生三相故障期间；(c) 该线路被断开之后。
::: solution
(a) $X = 0.30 + 0.20 + 0.40\parallel0.40 = 0.70$；$P_{\max} = 1.15/0.70 = 1.643\,\mathrm{pu}$。运行角为$\delta_0 = \arcsin(0.8/1.643) = 29.1^\circ$。

(b) 设A为变压器之后的高压母线，F为接地的故障点，与A及无穷大母线B的距离各为$0.2\,\mathrm{pu}$。从网络中消去节点A（$E'$–A：$0.5$；A–B：$0.4$；A–F：$0.2$；F–B：$0.2$，F为零电位），得$E'$与B之间的转移电抗为$1.90\,\mathrm{pu}$（用星形-三角形变换：在A处相交的三个电抗两两乘积之和$0.5\times0.4 + 0.4\times0.2 + 0.2\times0.5 = 0.38$，除以与$E'$–B支路相对的电抗$0.2$）。所以$P_{\max,\text{fault}} = 1.15/1.90 = 0.605\,\mathrm{pu}$。仍有一些功率越过线路中点的故障流过。

(c) 切除故障线路后，$X = 0.30 + 0.20 + 0.40 = 0.90$，$P_{\max} = 1.278\,\mathrm{pu}$。新的平衡点在$\arcsin(0.8/1.278) = 38.8^\circ$。
:::
:::

## 小干扰稳定性

设电机运行在平衡点$\delta_0$，$P_m = P_{\max}\sin\delta_0$，考虑一个小偏差$\Delta\delta$。在$\delta_0$处把$P_e$线性化，$P_e\approx P_m + P_s\Delta\delta$，其中
$$
P_s = \left.\frac{\mathrm dP_e}{\mathrm d\delta}\right|_{\delta_0} = P_{\max}\cos\delta_0
$$ {#eq-sync-coefficient}
称为**整步功率系数**。

::: theorem 小干扰摇摆动态 {#thm-small-signal}
小偏差满足
$$
\frac{2H}{\omega_s}\Delta\ddot\delta + D\Delta\dot\delta + P_s\Delta\delta = 0,
$$ {#eq-linear-swing}
这是一个阻尼振子，其无阻尼自然频率与阻尼比为
$$
\omega_n = \sqrt{\frac{\omega_sP_s}{2H}},\qquad \zeta = \frac D2\sqrt{\frac{\omega_s}{2HP_s}}.
$$ {#eq-wn}
若$P_s > 0$且$D > 0$，即$\delta_0 < 90^\circ$位于功角曲线的上升段，则平衡点是稳定的；当$\delta_0 > 90^\circ$时则不稳定。
:::

::: proof
把$\delta = \delta_0 + \Delta\delta$代入[[#eq-swing]]，并利用$P_e(\delta_0 + \Delta\delta) = P_e(\delta_0) + P_s\Delta\delta + O(\Delta\delta^2)$及$P_e(\delta_0) = P_m$。略去二阶项即得[[#eq-linear-swing]]。除以$2H/\omega_s$，化为标准形式$\ddot x + 2\zeta\omega_n\dot x + \omega_n^2x = 0$，由此得[[#eq-wn]]。特征根$-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2 - 1}$的实部为负当且仅当$\omega_n^2 > 0$且$\zeta > 0$；若$P_s < 0$，则有一个根是正实数。
:::

对于[[#ex-smib]]的系统，$P_s = 1.643\cos29.1^\circ = 1.435\,\mathrm{pu}$，$\omega_n = \sqrt{314.16\times1.435/10} = 6.71\,\mathrm{rad/s}$，即$1.07\,\mathrm{Hz}$。这样的**本地模式**（一座电厂相对于系统其余部分摇摆）在约$0.7$至$2\,\mathrm{Hz}$之间；**区间模式**（大群电机经弱联络线相互摇摆）在$0.1$至$0.7\,\mathrm{Hz}$之间。它们的固有阻尼很小，快速励磁调节器甚至会使阻尼变为负值；**电力系统稳定器**（PSS）向励磁系统附加一个阻尼信号来纠正这一点。

::: widget phaseplane
f: y
g: 31.416*(P - 1.278*sin(x)) - D*y
x: -1, 4
y: -8, 8
sliders: P=0.8:0:1.25:0.01; D=0.5:0:3:0.1
caption: [[#ex-smib]]的故障切除后摇摆方程的相图：$x = \delta$（rad），$y = \mathrm d\delta/\mathrm dt$（rad/s），$H = 5\,\mathrm s$，$50\,\mathrm{Hz}$，$P_{\max} = 1.278$；$D$是按$\mathrm d\delta/\mathrm dt$计的单位阻尼系数。点击即可开始画轨线。$\delta = 0.68$附近的稳定平衡点是焦点；$\delta = 2.47$附近的不稳定平衡点是鞍点，经过它的轨线（分界线）围成吸引域。切除时刻的状态$(\delta_c, \dot\delta_c)$若在该区域之内，就会回到平衡点；若在其外，转子就会滑极。把$P$增大到接近$1.278$：两个平衡点相互靠近，吸引域缩小到消失。
:::

## 暂态稳定与等面积定则

对于大扰动，线性化失效，我们需要非线性的摇摆方程。对于单机-无穷大母线系统，能量推理无须求解方程就能给出答案。

::: theorem 等面积定则 {#thm-equal-area}
考虑一台无损电机（$D = 0$），它最初在角度$\delta_0$处相对于无穷大母线静止。扰动之后，转子角达到最大值$\delta_{\max}$（然后摆回）当且仅当对某个不超过扰动后不稳定平衡点的$\delta_{\max}$，有
$$
\int_{\delta_0}^{\delta_{\max}}\bigl(P_m - P_e(\delta)\bigr)\,\mathrm d\delta = 0.
$$ {#eq-equal-area}
从图形上看，在$P_m > P_e$处的**加速面积**$A_1$必须在$\delta$越过$P_e$重新降到$P_m$以下的那个角度之前，由在$P_e > P_m$处的相等的**减速面积**$A_2$来抵消。若可用的减速面积小于$A_1$，电机就失去同步。
:::

::: proof
把$D = 0$时的[[#eq-swing]]写成$\ddot\delta = \frac{\omega_s}{2H}(P_m - P_e)$。两边乘以$2\dot\delta$：左边是$\frac{\mathrm d}{\mathrm dt}(\dot\delta^2)$，右边是$\frac{\omega_s}{H}(P_m - P_e)\frac{\mathrm d\delta}{\mathrm dt}$。从扰动开始时刻（此时$\dot\delta = 0$，$\delta = \delta_0$）对时间积分，
$$
\dot\delta^2 = \frac{\omega_s}{H}\int_{\delta_0}^{\delta}\bigl(P_m - P_e(u)\bigr)\,\mathrm du.
$$
当$\dot\delta$再次为零时，即积分回到零时，转子相对于母线停止加速并开始返回。只有当积分能在$P_m - P_e$为负的区间内回到零，即在$\delta$越过峰值之后$P_e$重新降到$P_m$以下的那一点之前，这才有可能：越过该点后被积函数又变为正值，$\dot\delta$再也不能达到零。该积分就是$P_m$直线与$P_e$曲线之间的有向面积。
:::

关系式$\dot\delta^2 = \frac{\omega_s}{H}\int(P_m - P_e)\,\mathrm d\delta$是一个能量平衡：加速面积是转子中储存的（相对于同步转速的）动能，减速面积是故障后网络所能吸收的能量。

### 极限切除角与极限切除时间

设故障使$P_e$从$P_{\max,1}\sin\delta$（故障前）变为$P_{\max,2}\sin\delta$（故障期间），切除故障后又变为$P_{\max,3}\sin\delta$（故障后）。使电机保持稳定的最大切除角称为**极限切除角**$\delta_{cr}$，在该角度下，直到故障后不稳定平衡点$\delta_m = \pi - \arcsin(P_m/P_{\max,3})$为止的减速面积恰好够用。

::: theorem 极限切除角 {#thm-critical-angle}
采用上述记号，
$$
\cos\delta_{cr} = \frac{P_m(\delta_m - \delta_0) + P_{\max,3}\cos\delta_m - P_{\max,2}\cos\delta_0}{P_{\max,3} - P_{\max,2}}.
$$ {#eq-critical-angle}
对于使电磁功率降为零的故障（$P_{\max,2} = 0$），故障期间角度按$\delta(t) = \delta_0 + \frac{\omega_sP_m}{4H}t^2$增长，**极限切除时间**为
$$
t_{cr} = \sqrt{\frac{4H(\delta_{cr} - \delta_0)}{\omega_sP_m}}.
$$ {#eq-critical-time}
:::

::: proof
在极限情况下令$A_1 = A_2$：
$$
\int_{\delta_0}^{\delta_{cr}}(P_m - P_{\max,2}\sin\delta)\,\mathrm d\delta = \int_{\delta_{cr}}^{\delta_m}(P_{\max,3}\sin\delta - P_m)\,\mathrm d\delta.
$$
求出积分，$P_m(\delta_{cr} - \delta_0) + P_{\max,2}(\cos\delta_{cr} - \cos\delta_0) = P_{\max,3}(\cos\delta_{cr} - \cos\delta_m) - P_m(\delta_m - \delta_{cr})$。合并含$\cos\delta_{cr}$的项即得[[#eq-critical-angle]]。若$P_{\max,2} = 0$，故障期间的摇摆方程为$\ddot\delta = \omega_sP_m/(2H)$，是常数，所以$\delta = \delta_0 + \frac{\omega_sP_m}{4H}t^2$；令$\delta = \delta_{cr}$即得[[#eq-critical-time]]。当$P_{\max,2}\ne0$时没有封闭形式，必须通过对摇摆方程积分求出时间。
:::

::: widget plot
f: 1.643*sin(x); 0.8; 1.278*sin(x); 0
x: 0, pi
y: 0, 1.8
piticks: true
shade: 0.5086, 1.1094
between: true
vlines: 0.5086; 1.1094; 2.4652
labels: P_e\ \text{故障前}; P_m; P_e\ \text{故障后}; P_e\ \text{故障期间}
caption: [[#ex-ccl]]中送端故障的等面积。故障前电机在上方曲线上的$\delta_0 = 29.1^\circ$处运行。故障期间$P_e = 0$，从$\delta_0$到极限切除角$\delta_{cr} = 63.6^\circ$、介于$P_m = 0.8$与零之间的阴影面积就是加速面积$A_1$。切除后电机沿故障后曲线运行，从$\delta_{cr}$到$\delta_m = 141.2^\circ$（第三条竖线）、介于该曲线与$P_m$之间的区域就是最大减速面积$A_2$：在极限切除角处二者恰好相等。
:::

::: example 送端故障的极限切除时间 {#ex-ccl}
在[[#ex-smib]]的系统中，一条线路紧靠高压母线处发生三相故障（因此故障期间$P_e = 0$），并通过断开该线路切除。求极限切除角与极限切除时间。
::: solution
$\delta_0 = 29.14^\circ = 0.5086\,\mathrm{rad}$；$P_{\max,2} = 0$；$P_{\max,3} = 1.278$，所以$\delta_m = 180^\circ - 38.76^\circ = 141.24^\circ = 2.4652\,\mathrm{rad}$。由[[#eq-critical-angle]]，
$$
\cos\delta_{cr} = \frac{0.8(2.4652 - 0.5086) + 1.278\cos141.24^\circ}{1.278} = \frac{1.5653 - 0.9969}{1.278} = 0.4448,
$$
所以$\delta_{cr} = 63.6^\circ = 1.109\,\mathrm{rad}$。由[[#eq-critical-time]]，
$$
t_{cr} = \sqrt{\frac{4\times5\times(1.109 - 0.5086)}{314.16\times0.8}} = 0.219\,\mathrm s,
$$
在$50\,\mathrm{Hz}$下约为十一个周期。数值积分证实了这一点：在$0.209\,\mathrm s$切除时，角度在$120^\circ$达到峰值后摆回；在$0.229\,\mathrm s$切除时，角度越过$\delta_m$并无限增大。
:::
:::

::: example 线路中点的故障 {#ex-midline}
对线路中点的故障（$P_{\max,2} = 0.605\,\mathrm{pu}$，见[[#ex-smib]]）重做[[#ex-ccl]]。
::: solution
此时[[#eq-critical-angle]]给出
$$
\cos\delta_{cr} = \frac{0.8\times1.9566 + 1.278\cos141.24^\circ - 0.605\cos29.14^\circ}{1.278 - 0.605} = \frac{1.5653 - 0.9969 - 0.5285}{0.673} = 0.0592,
$$
所以$\delta_{cr} = 86.6^\circ$。时间没有封闭形式；从静止于$\delta_0$开始对$\ddot\delta = 31.42(0.8 - 0.605\sin\delta)$积分到$\delta = 86.6^\circ$，得$t_{cr} = 0.389\,\mathrm s$。越过远方故障流过的功率减缓了加速，使可用于切除故障的时间几乎增加一倍：靠近发电厂的故障对稳定性最为严重。
:::
:::

::: warning 弧度、度与时间常数
在$\omega_s$以rad/s计的[[#eq-swing]]中，$\delta$必须以**弧度**计；在等面积积分中，$P_m(\delta_m - \delta_0)$一项也需要用弧度，而余弦可以用度来计算。把二者混用（写成$P_m\times(141.2 - 29.1)$）会使该项放大$57$倍。此外，$H$必须与$P_m$、$P_e$在同一MVA基准下：一台$500\,\mathrm{MVA}$、$H = 5\,\mathrm s$的电机，在$100\,\mathrm{MVA}$基准下$H = 25\,\mathrm s$。
:::

::: quiz
对于给定的故障，哪种改变使发电机的暂态稳定性**更好**？
- [ ] 增大其输出$P_m$
- [ ] 减小其惯性常数$H$
- [x] 更快地切除故障
- [ ] 在故障前断开一条并联线路，使网络变弱
::: solution
更快的切除减小加速面积$A_1$，并留下更多的减速面积。更高的$P_m$抬高$\delta_0$，增大$A_1$而缩小$A_2$；较小的$H$使转子加速更快，缩短极限切除时间（$t_{cr}\propto\sqrt H$）；较弱的网络降低所有的$P_{\max}$值。
:::
:::

## 摇摆方程的数值求解

等面积定则只适用于单机-无穷大母线系统（或两机系统）。实际系统有数百台电机、其励磁与调速器的详细模型，以及随电压变化的负荷，所以它们的稳定性用**时域仿真**来研究：把所有电机的摇摆方程与网络的代数方程一起进行数值积分。

::: algorithm 暂态稳定仿真（经典模型） {#alg-transient}
1. 求解故障前潮流（[[power-systems/power-flow]]）。把负荷化为恒定导纳。对每台发电机计算$\mathbf E_i' = \mathbf V_i + jX_{di}'\mathbf I_i$；其幅值保持不变，其相角为初始$\delta_i$。
2. 对故障前、故障期间与故障后的网络，消去除发电机内节点以外的所有母线，形成降阶导纳矩阵。发电机$i$的电磁功率为$P_{ei} = \sum_kE_i'E_k'\abs{Y_{ik}}\cos(\theta_{ik} - \delta_i + \delta_k)$，即在内节点处应用潮流方程[[power-systems/power-flow#eq-pf]]。
3. 在故障期间用故障期间的矩阵积分$\dot\delta_i = \Delta\omega_i$、$\frac{2H_i}{\omega_s}\Delta\dot\omega_i = P_{mi} - P_{ei} - D_i\Delta\omega_i$，在切除时刻换用故障后的矩阵，再继续积分几秒（采用改进欧拉法、龙格-库塔法或隐式梯形法，步长约为半个周期）。
4. 检查**摇摆曲线**$\delta_i(t) - \delta_{\text{ref}}(t)$：若所有相对角都保持有界并振荡回来，则系统是稳定的。
:::

工业程序用含励磁系统、调速器与稳定器的详细电机模型代替经典模型，并用隐式梯形法则处理微分-代数联立方程的刚性。**极限切除时间**通过逐步增大切除时间、反复仿真求得。

::: example 选择最大安全出力 {#ex-design-output}
[[#ex-smib]]中的发电机由继电器与断路器保护，近端故障在$0.10\,\mathrm s$内切除（主保护）；若主断路器拒动，后备保护在$0.15\,\mathrm s$内切除故障。对于由 (a) 主保护、(b) 后备保护切除的送端故障，电厂保持稳定的最大出力$P_m$（$E'$不变）是多少？
::: solution
对每个试算的$P_m$，计算$\delta_0 = \arcsin(P_m/1.643)$、$\delta_m = \pi - \arcsin(P_m/1.278)$，由[[#eq-critical-angle]]（$P_{\max,2} = 0$）求$\delta_{cr}$，并由[[#eq-critical-time]]求$t_{cr}$。极限切除时间随出力增大而减小：$P_m = 0.6$时为$0.327\,\mathrm s$，$0.8$时为$0.219\,\mathrm s$，$0.9$时为$0.171\,\mathrm s$，$1.0\,\mathrm{pu}$时为$0.125\,\mathrm s$。用数值方法求解$t_{cr}(P_m) = t_{\text{clear}}$：

(a) $P_m = 1.054\,\mathrm{pu}$时$t_{cr} = 0.10\,\mathrm s$（$\delta_0 = 39.9^\circ$，$\delta_{cr} = 49.4^\circ$，$\delta_m = 124.5^\circ$）。

(b) $P_m = 0.947\,\mathrm{pu}$时$t_{cr} = 0.15\,\mathrm s$。

规划准则通常要求在后备保护切除时间下保持稳定，所以在这种网络条件下电厂出力将被限制在约$0.94\,\mathrm{pu}$，为模型的不确定性留出少许裕度。更快的断路器、第三条线路或电抗更低的变压器都能提高这一限值。
:::
:::

## 提高稳定性

稳定极限常常决定一条输电通道能输送多少功率，所以人们在提高稳定极限上投入了大量的工程努力。

- **快速切除故障。** 现代继电器与断路器在$3$至$5$个周期（$60$至$100\,\mathrm{ms}$）内切除输电线路故障，这是最有效的单项措施。
- **单相跳闸与自动重合闸。** 大多数故障是单相的瞬时性故障（断电后即熄灭的电弧）；只断开故障相，可使另外两相继续传输功率，约半秒后重合闸即可恢复线路。
- **提高系统电压、增加并联线路与串联补偿**可以减小$X$，提高所有的$P_{\max}$值。
- **快速励磁系统**在故障期间及故障后提高$E'$，增大减速面积；**电力系统稳定器**恢复被快速励磁削弱的阻尼。
- 汽轮机的**快关汽门**、在发电机端投入的**制动电阻**，以及紧急情况下的**切机**，都能减小加速功率。
- **高压直流与FACTS**控制器能够快速调制功率以阻尼振荡。

::: history
20世纪20年代，当长距离线路把偏远的水电站与城市连接起来时，稳定性成为一个实际的限制。西屋公司的埃文斯（R. D. Evans）与瓦格纳（C. F. Wagner）从1926年起发表了系统的稳定性研究，并利用实验室中的“微型系统”与网络分析仪进行研究；等面积定则到20世纪20年代末已在使用，并在达尔（O. G. C. Dahl）的《电力电路》（*Electric Power Circuits*，1938）与爱德华·金巴克（Edward W. Kimbark）的《电力系统稳定性》（*Power System Stability*，1948）中得到阐述。在20世纪50年代末与60年代数字计算机接手之前，摇摆曲线都是用手工逐点计算的。1969年，弗朗西斯科·德梅洛（Francisco P. deMello）与查尔斯·康科迪亚（Charles Concordia）解释了快速电压调节器如何减小转子振荡的阻尼，这导致电力系统稳定器的广泛应用。失稳在许多大停电中起了作用，包括1965年11月9日的北美东北部大停电。
:::

## 后续内容

系统整体的频率由所有电机摇摆方程的平均所支配，在[[power-systems/economic-dispatch-control]]中由调速器与自动发电控制来控制；本章的“$H$”将在那里作为系统惯量再次出现，它决定了发电机跳闸后频率下降的速度。决定稳定性的切除时间是由保护实现的，这是[[power-systems/protection-smart-grid]]的主题，在那里我们还将看到用基于逆变器的发电取代同步电机如何减小系统惯量。关于多机动态、详细电机模型与模态分析，见昆德（Kundur）的《电力系统稳定与控制》（*Power System Stability and Control*）。

::: summary
- 功角稳定是同步电机保持同步的能力；小干扰稳定涉及小扰动（振荡），暂态稳定涉及大扰动（故障）。
- 摇摆方程为$\frac{2H}{\omega_s}\ddot\delta = P_m - P_e - D\dot\delta$，惯性常数$H$ = 储存能量/额定MVA（一般为$2$–$9\,\mathrm s$）。
- 采用经典模型时，$P_e = (E'V/X)\sin\delta$；故障与操作使$X$突变，而$\delta$连续变化。
- 线性化后，转子以$\omega_n = \sqrt{\omega_sP_{\max}\cos\delta_0/(2H)}$振荡，约为$0.5$–$2\,\mathrm{Hz}$；运行点必须位于曲线的上升段。
- 等面积定则：若切除后可用的减速面积至少等于加速面积，单机就是暂态稳定的；由此得到极限切除角，并且当故障期间$P_e = 0$时，$t_{cr} = \sqrt{4H(\delta_{cr} - \delta_0)/(\omega_sP_m)}$。
- 多机系统用数值积分研究；快速切除、重合闸、更强的网络、配有稳定器的快速励磁以及高压直流/FACTS控制都能提高稳定性。
:::

## 习题

::: exercise 储存的能量 {level=1 check="6*800"}
一台$800\,\mathrm{MVA}$的汽轮发电机$H = 6\,\mathrm s$。求它在同步转速下储存的动能（MJ）。
::: solution
$W = HS = 6\times800 = 4800\,\mathrm{MJ}$。
:::
:::

::: exercise 变换H的基准 {level=1 check="4*250/100"}
一台$250\,\mathrm{MVA}$的水轮发电机组，以其额定值为基准$H = 4\,\mathrm s$。求它在$100\,\mathrm{MVA}$系统基准下的$H$。
::: solution
$H_{\text{sys}} = 4\times250/100 = 10\,\mathrm s$：储存的能量$1000\,\mathrm{MJ}$不变，变的只是基准。
:::
:::

::: exercise 自然频率 {level=1 check="sqrt(2*pi*60*1.2/(2*4))/(2*pi)"}
一台$H = 4\,\mathrm s$的$60\,\mathrm{Hz}$电机运行时的整步功率系数为每弧度$P_s = 1.2\,\mathrm{pu}$。求其振荡自然频率（Hz）。
::: solution
$\omega_n = \sqrt{376.99\times1.2/8} = 7.52\,\mathrm{rad/s}$，所以$f_n = 1.20\,\mathrm{Hz}$。
:::
:::

::: exercise 留有裕度的静态极限 {level=2 check="asin(0.8)*180/pi"}
一台$P_{\max} = 2.0\,\mathrm{pu}$的电机必须保持静态稳定裕度，使其输出至多为$P_{\max}$的$80\,\%$。在这一限值处，其功角是多少度？整步功率系数比空载时低多少？
::: solution
$\sin\delta_0 = 0.8$，所以$\delta_0 = 53.1^\circ$；$P_s = 2\cos53.1^\circ = 1.2$，即空载值$2.0$的$0.6$倍。振荡频率降为原来的$\sqrt{0.6} = 0.77$倍。
:::
:::

::: exercise 网络不变时的极限切除角 {level=2 check="acos((pi-2*asin(0.5))*0.5-cos(asin(0.5)))*180/pi"}
一台$P_m = 0.5P_{\max}$的电机遭受使$P_e$降为零的故障；切除后网络恢复到故障前状态（$P_{\max,3} = P_{\max,1}$）。求极限切除角（度）。
::: solution
由$P_{\max,3} = P_{\max}$与$P_m = 0.5P_{\max}$：$\delta_0 = 30^\circ$，$\delta_m = 150^\circ$。在[[#eq-critical-angle]]中取$P_{\max,2} = 0$并全部除以$P_{\max}$：$\cos\delta_{cr} = 0.5(\delta_m - \delta_0) + \cos\delta_m = 0.5\times2.0944 - 0.8660 = 0.1812$，所以$\delta_{cr} = 79.6^\circ$。（对这种情况，一般有$\cos\delta_{cr} = (\pi - 2\delta_0)\sin\delta_0 - \cos\delta_0$。）
:::
:::

::: exercise 极限切除时间 {level=2 check="sqrt(4*3*(79.56-30)*pi/180/(2*pi*50*0.5*1.5))"}
在上一题中，$P_{\max} = 1.5\,\mathrm{pu}$，$H = 3\,\mathrm s$，$f = 50\,\mathrm{Hz}$。求极限切除时间（秒）。
::: solution
$P_m = 0.75\,\mathrm{pu}$；$\delta_{cr} - \delta_0 = (79.56 - 30)^\circ = 0.8650\,\mathrm{rad}$。$t_{cr} = \sqrt{4\times3\times0.8650/(314.16\times0.75)} = \sqrt{0.04406} = 0.210\,\mathrm s$。
:::
:::

::: exercise 两台相互摇摆的电机 {level=2}
两台电机$H_1 = 5\,\mathrm s$、$H_2 = 3\,\mathrm s$（相同基准、相同频率）由一条无损联络线连接，从1流向2的功率为$P_e = P_{\max}\sin\delta_{12}$。证明相对角满足一个等值惯量为$H_{\text{eq}} = H_1H_2/(H_1 + H_2)$的单个摇摆方程，并求出其值。
::: solution
$\frac{2H_1}{\omega_s}\ddot\delta_1 = P_{m1} - P_e$，$\frac{2H_2}{\omega_s}\ddot\delta_2 = P_{m2} + P_e$。于是$\ddot\delta_{12} = \ddot\delta_1 - \ddot\delta_2 = \frac{\omega_s}2\bigl(\frac{P_{m1} - P_e}{H_1} - \frac{P_{m2} + P_e}{H_2}\bigr)$。乘以$\frac{2}{\omega_s}\frac{H_1H_2}{H_1 + H_2}$得$\frac{2H_{\text{eq}}}{\omega_s}\ddot\delta_{12} = \frac{H_2P_{m1} - H_1P_{m2}}{H_1 + H_2} - P_e$，这是一个单机摇摆方程，$H_{\text{eq}} = 15/8 = 1.875\,\mathrm s$，并有一个等值机械功率。若电机2非常大（$H_2\to\infty$），则$H_{\text{eq}}\to H_1$：即无穷大母线。
:::
:::

::: exercise 重合闸后的稳定性 {level=3}
对于[[#ex-smib]]的系统，设故障线路重合闸成功（故障是瞬时性的），使切除后恢复故障前的网络。求送端故障的极限切除角，并解释为什么结果比[[#ex-ccl]]的大。
::: hint
在[[#eq-critical-angle]]中取$P_{\max,3} = P_{\max,1} = 1.643$。
:::
::: solution
$\delta_m = 180^\circ - 29.14^\circ = 150.86^\circ = 2.6330\,\mathrm{rad}$。$\cos\delta_{cr} = \bigl[0.8(2.6330 - 0.5086) + 1.643\cos150.86^\circ\bigr]/1.643 = (1.6995 - 1.4352)/1.643 = 0.1609$，所以$\delta_{cr} = 80.7^\circ$，而线路保持断开时为$63.6^\circ$。故障后网络更强，减速面积更大，因此可以容许更多的加速。（实际上重合闸需要几百毫秒，所以首先经历的是一条线路断开的故障后阶段；该计算表明了保持网络完整的好处，而这正是单相跳闸所实现的。）
:::
:::

::: exercise 手工积分摇摆方程 {level=3}
对于[[#ex-ccl]]的送端故障，在故障期间用精确的恒加速度解、以$0.05\,\mathrm s$为时间步长对摇摆方程积分，并证明在$0.20\,\mathrm s$切除时电机保持稳定，而在$0.25\,\mathrm s$切除时则不稳定。
::: hint
故障期间$\delta(t) = \delta_0 + \frac{\omega_sP_m}{4H}t^2$，$t$以秒计时第二项以弧度计。
:::
::: solution
$\frac{\omega_sP_m}{4H} = 314.16\times0.8/20 = 12.566\,\mathrm{rad/s^2}$。在$t = 0.05$、$0.10$、$0.15$、$0.20$、$0.25\,\mathrm s$时，角度为$\delta_0 + 0.0314$、$0.1257$、$0.2827$、$0.5027$、$0.7854\,\mathrm{rad}$，即$30.9^\circ$、$36.3^\circ$、$45.3^\circ$、$57.9^\circ$、$74.1^\circ$。在$0.20\,\mathrm s$切除发生在$57.9^\circ < \delta_{cr} = 63.6^\circ$处：稳定。在$0.25\,\mathrm s$切除发生在$74.1^\circ > \delta_{cr}$处：不稳定，因为此时加速面积超过了可用的减速面积。这与$t_{cr} = 0.219\,\mathrm s$一致。
:::
:::
