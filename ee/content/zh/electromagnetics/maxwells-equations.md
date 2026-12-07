到19世纪60年代初，电学和磁学的定律都已经以某种形式为人所知：关于电荷的库仑定律和高斯定律，关于电流的安培定律，关于感应的法拉第定律。麦克斯韦（James Clerk Maxwell）注意到，把它们写成场方程时，它们与电荷守恒是矛盾的。他的修补——在安培定律中加上他称之为**位移电流**的一项——所起的作用远不止修正逻辑。它使电场和磁场能够在真空中相互维持，于是方程组预言了波的存在，其速度被麦克斯韦由电学测量算出，并发现它等于实测的光速。光、无线电、雷达、Wi-Fi以及每一块高速电路板上的信号，都是这同样四个方程的解。

本章汇集**麦克斯韦方程组**。我们推导位移电流，写出积分形式和微分形式的方程并逐一解释，给出时变场的边界条件，并引入工程师几乎专门使用的**时谐**（相量）形式，其中用复介电常数描述有损耗材料。最后我们追问：场何时可以当作准静态处理——这也就是电路理论何时足够好的问题。静态定律来自[[electromagnetics/electrostatics]]、[[electromagnetics/magnetostatics]]和[[electromagnetics/induction-inductance]]；物理学处理见物理图谱的[麦克斯韦方程组](/a/physics/lesson.php?c=electrodynamics&l=maxwell-equations)。

## 位移电流

点形式的安培环路定律$\nabla\times\mathbf H = \mathbf J$有一个隐含的推论。对两边取散度，并利用$\nabla\cdot(\nabla\times\mathbf H) = 0$（[[electromagnetics/vector-analysis#thm-null]]），得到$\nabla\cdot\mathbf J = 0$。但连续性方程（[[electromagnetics/conductors-dielectrics#thm-continuity]]）说$\nabla\cdot\mathbf J = -\partial\rho_v/\partial t$，当某处有电荷积累时它不为零。原来形式的安培环路定律只对恒定电流成立。

积分形式把同一个问题表现得更加生动。通过一根导线给电容器充电。取一条环绕导线的闭合路径$C$，应用$\oint_C\mathbf H\cdot\mathrm d\mathbf l = \int_S\mathbf J\cdot\mathrm d\mathbf S$。若$S$是被导线穿过的平圆盘，右边就是电流$i$。若$S$是一个边缘相同、从电容器两极板之间穿过的袋形曲面，就没有传导电流穿过它，右边为零。$\mathbf H$的环量不可能同时是两者。

::: theorem 安培-麦克斯韦定律 {#thm-ampere-maxwell}
对时变场，安培环路定律必须用**位移电流密度**$\partial\mathbf D/\partial t$加以补全：

$$
\nabla\times\mathbf H = \mathbf J + \frac{\partial\mathbf D}{\partial t}, \qquad \oint_C\mathbf H\cdot\mathrm d\mathbf l = \int_S\left(\mathbf J + \frac{\partial\mathbf D}{\partial t}\right)\cdot\mathrm d\mathbf S .
$$ {#eq-ampere-maxwell}
:::

::: proof
我们寻找一项$\mathbf G$，使$\nabla\times\mathbf H = \mathbf J + \mathbf G$并保持散度自洽：$0 = \nabla\cdot\mathbf J + \nabla\cdot\mathbf G$。由连续性，$\nabla\cdot\mathbf J = -\partial\rho_v/\partial t$；由高斯定律（麦克斯韦假设它对时变场也成立），$\rho_v = \nabla\cdot\mathbf D$。所以$\nabla\cdot\mathbf J = -\nabla\cdot(\partial\mathbf D/\partial t)$，而$\mathbf G = \partial\mathbf D/\partial t$满足要求。对静态场它也化为安培环路定律。这是**正确的**选择，而不仅仅是一个自洽的选择（还可以加上任何无散场），这是一个实验事实，由具有完全符合预言性质的电磁波的存在所证实。
:::

在电容器中，两极板之间的位移电流恰好接续了导线中的传导电流。设极板面积为$A$、电荷为$q$，两极板之间$D = q/A$，所以$\int\partial\mathbf D/\partial t\cdot\mathrm d\mathbf S = \mathrm dq/\mathrm dt = i$。现在两个曲面给出相同的环量。

::: example 充电电容器内部的磁场 {#ex-capacitor-h}
一个电容器的圆形极板半径为$a = 5\,\mathrm{cm}$，相隔$d = 1\,\mathrm{mm}$的空气，由$v(t) = 10\sin(2\pi\times10^6t)\,\mathrm V$驱动。求两极板之间的峰值位移电流密度、总位移电流，以及极板边缘处的峰值磁场。忽略边缘效应。
::: solution
两极板之间的电场为$E = v/d$，峰值为$10/10^{-3} = 10^4\,\mathrm{V/m}$。位移电流密度为$\epsilon_0\,\partial E/\partial t$，其峰值为

$$
J_d = \epsilon_0\omega E_{\text{peak}} = (8.854\times10^{-12})(2\pi\times10^6)(10^4) = 0.556\,\mathrm{A/m^2}.
$$

在极板面积$\pi a^2 = 7.85\times10^{-3}\,\mathrm m^2$上，总位移电流峰值为$I_d = 4.37\,\mathrm{mA}$。作为检验，$C = \epsilon_0\pi a^2/d = 69.5\,\mathrm{pF}$，引线中的传导电流为$C\omega V = (69.5\times10^{-12})(6.283\times10^6)(10) = 4.37\,\mathrm{mA}$：两者相同。由对称性，$\mathbf H$环绕轴线，沿半径为$a$的圆应用安培-麦克斯韦定律，得

$$
H = \frac{I_d}{2\pi a} = \frac{4.37\times10^{-3}}{2\pi(0.05)} = 0.0139\,\mathrm{A/m}, \qquad B = \mu_0H = 17.5\,\mathrm{nT}.
$$

这个磁场约为地磁场的三千分之一，这就是为什么位移电流是通过其推论（电磁波）确立的，远早于在电容器极板之间直接测量到这样的磁场。
:::
:::

::: widget plot
f: if(x < 1, x/2, 1/(2x))
x: 0, 4
y: 0, 0.6
vlines: 1
caption: 正在充电的圆形电容器两极板之间的磁场$H$（以$a\,\partial D/\partial t$为单位）随到轴线距离$\rho/a$的变化。在内部，所包围的位移电流按$\rho^2$增长，$H$线性上升；在极板以外，全部电流都被包围，$H$按$1/\rho$下降，与给电容器供电的导线周围完全一样。位移电流与传导电流一样产生磁场。
:::

## 麦克斯韦方程组

加入位移电流之后，四个场方程连同本构关系和洛伦兹力，就构成了完整的经典电磁理论。

::: theorem 麦克斯韦方程组 {#thm-maxwell}
微分（点）形式为

$$
\begin{aligned}
\nabla\times\mathbf E &= -\frac{\partial\mathbf B}{\partial t} &&\text{（法拉第）}\\
\nabla\times\mathbf H &= \mathbf J + \frac{\partial\mathbf D}{\partial t} &&\text{（安培-麦克斯韦）}\\
\nabla\cdot\mathbf D &= \rho_v &&\text{（高斯）}\\
\nabla\cdot\mathbf B &= 0 &&\text{（无磁荷）}
\end{aligned}
$$ {#eq-maxwell-point}

积分形式为（对以$C$为边界的固定曲面$S$，以及以闭合曲面$S_c$为边界的固定体积$V$）

$$
\begin{aligned}
\oint_C\mathbf E\cdot\mathrm d\mathbf l &= -\frac{\mathrm d}{\mathrm dt}\int_S\mathbf B\cdot\mathrm d\mathbf S, &
\oint_C\mathbf H\cdot\mathrm d\mathbf l &= \int_S\mathbf J\cdot\mathrm d\mathbf S + \frac{\mathrm d}{\mathrm dt}\int_S\mathbf D\cdot\mathrm d\mathbf S,\\
\oint_{S_c}\mathbf D\cdot\mathrm d\mathbf S &= \int_V\rho_v\,\mathrm dv, &
\oint_{S_c}\mathbf B\cdot\mathrm d\mathbf S &= 0 .
\end{aligned}
$$ {#eq-maxwell-integral}

在线性、各向同性媒质中，还要补充**本构关系**$\mathbf D = \epsilon\mathbf E$、$\mathbf B = \mu\mathbf H$和$\mathbf J = \sigma\mathbf E$（外加任何外施源电流）。
:::

由斯托克斯定理和高斯定理（[[electromagnetics/vector-analysis#thm-stokes]]、[[electromagnetics/vector-analysis#thm-divergence]]），两种形式是等价的。积分形式用于边界处、导线周围和测量中；微分形式则用于求解。用文字来读：

- 变化的磁通被电场环绕（变压器就是这样工作的）。
- 电流和变化的电通量被磁场环绕（天线的场就是这样脱离天线的）。
- 电通量起始并终止于电荷。
- 磁通量没有起点也没有终点。

当场随时间变化时，两个散度方程并不独立于旋度方程。对法拉第定律取散度，得$\partial(\nabla\cdot\mathbf B)/\partial t = 0$，所以若某一时刻$\nabla\cdot\mathbf B = 0$，它就一直为零；同样，对安培-麦克斯韦定律取散度并利用连续性方程，得$\partial(\nabla\cdot\mathbf D - \rho_v)/\partial t = 0$。关于六个场分量的六个标量旋度方程（在本构关系已知的媒质中）承载着动力学；散度方程则是初始条件。

::: warning 哪些场是基本的？
方程组涉及四个场，但只有$\mathbf E$和$\mathbf B$出现在力定律$\mathbf F = Q(\mathbf E + \mathbf v\times\mathbf B)$中；$\mathbf D$和$\mathbf H$是辅助场，其定义使物质中的束缚电荷和束缚电流从方程中消去。在真空中$\mathbf D = \epsilon_0\mathbf E$，$\mathbf B = \mu_0\mathbf H$，实际上只有两个场。在边界条件中不要把它们混淆：总是连续的是$\mathbf B$（而不是$\mathbf H$）的法向分量和$\mathbf E$（而不是$\mathbf D$）的切向分量。
:::

::: example 用麦克斯韦方程组检验一个波 {#ex-check-wave}
在自由空间中（没有电荷和电流），电场为$\mathbf E = E_0\cos(\omega t - \beta z)\,\mathbf a_x$。用麦克斯韦方程组求$\mathbf H$，以及$\beta$与$\omega$之间的关系。对$E_0 = 1\,\mathrm{V/m}$、$f = 100\,\mathrm{MHz}$计算$\beta$和$\mathbf H$的幅值。
::: solution
**法拉第定律。**$\nabla\times\mathbf E = \dfrac{\partial E_x}{\partial z}\,\mathbf a_y = \beta E_0\sin(\omega t - \beta z)\,\mathbf a_y$，它必须等于$-\mu_0\,\partial\mathbf H/\partial t$。对时间积分（略去任何静态部分），

$$
\mathbf H = \frac{\beta E_0}{\mu_0\omega}\cos(\omega t - \beta z)\,\mathbf a_y .
$$

**安培-麦克斯韦定律**，$\mathbf J = \mathbf 0$：$\nabla\times\mathbf H = -\dfrac{\partial H_y}{\partial z}\,\mathbf a_x = -\dfrac{\beta^2E_0}{\mu_0\omega}\sin(\omega t - \beta z)\,\mathbf a_x$，它必须等于$\epsilon_0\,\partial\mathbf E/\partial t = -\epsilon_0\omega E_0\sin(\omega t - \beta z)\,\mathbf a_x$。因此

$$
\beta^2 = \omega^2\mu_0\epsilon_0, \qquad \beta = \omega\sqrt{\mu_0\epsilon_0} = \frac\omega c .
$$

散度方程自动成立（$E_x$不依赖于$x$，$H_y$不依赖于$y$）。这个场是一个以速度$\omega/\beta = 1/\sqrt{\mu_0\epsilon_0} = 2.998\times10^8\,\mathrm{m/s}$沿$+z$方向传播的波，$\mathbf E$、$\mathbf H$和传播方向两两垂直。在$100\,\mathrm{MHz}$时，$\beta = 2\pi\times10^8/(2.998\times10^8) = 2.10\,\mathrm{rad/m}$（波长$3.0\,\mathrm m$），$\mathbf H$的幅值为$E_0\sqrt{\epsilon_0/\mu_0} = 1/376.7 = 2.65\,\mathrm{mA/m}$。比值$E/H = \sqrt{\mu_0/\epsilon_0}\approx377\,\Omega$是**自由空间的本征阻抗**（波阻抗），将在[[electromagnetics/plane-waves]]中研究。
:::
:::

## 时变场的边界条件

把积分方程[[#eq-maxwell-integral]]应用于跨在分界面上的细回路和薄扁盒，得到与静态情形相同的四个条件。含时间导数的项没有贡献，因为当高度趋于零时，穿过回路的磁通和扁盒的体积都趋于零，而场保持有限。

::: theorem 一般边界条件 {#thm-bc-general}
在媒质1与媒质2的分界面上，设单位法向$\mathbf a_n$从媒质2指向媒质1，面电流密度为$\mathbf K$，面电荷密度为$\rho_s$，则

$$
\begin{aligned}
\mathbf a_n\times(\mathbf E_1 - \mathbf E_2) &= \mathbf 0, & \mathbf a_n\times(\mathbf H_1 - \mathbf H_2) &= \mathbf K,\\
\mathbf a_n\cdot(\mathbf D_1 - \mathbf D_2) &= \rho_s, & \mathbf a_n\cdot(\mathbf B_1 - \mathbf B_2) &= 0 .
\end{aligned}
$$ {#eq-bc-general}
:::

在两种普通媒质（电导率有限）之间没有面电流，因为有限的电流密度乘以零厚度等于零，切向$\mathbf E$和切向$\mathbf H$都连续。在**理想电导体**（PEC，$\sigma\to\infty$）表面，内部的场为零，所以紧靠外侧

$$
\mathbf E_t = \mathbf 0, \qquad B_n = 0, \qquad \mathbf K = \mathbf a_n\times\mathbf H, \qquad \rho_s = \mathbf a_n\cdot\mathbf D .
$$

良导体金属在射频下的表现几乎就像PEC；偏离之处——场在其中衰减的一个薄层——就是[[electromagnetics/plane-waves]]中的趋肤效应。PEC条件用于波导壁、接地平面和天线。

::: example 接地平面上的面电流 {#ex-pec}
在位于平面$z = 0$的一块大的平坦铜接地平面紧上方，附近一条走线的磁场为$\mathbf H = 20\cos(\omega t)\,\mathbf a_y\,\mathrm{A/m}$，电场为$\mathbf E = 1.5\cos(\omega t)\,\mathbf a_z\,\mathrm{kV/m}$。把铜当作理想导体，求面电流密度和面电荷密度。
::: solution
从导体指向空气的法向为$\mathbf a_n = \mathbf a_z$。于是

$$
\mathbf K = \mathbf a_z\times20\cos(\omega t)\,\mathbf a_y = -20\cos(\omega t)\,\mathbf a_x\ \mathrm{A/m},
$$

这是在走线下方沿$-x$方向流动的面电流，正如沿$+x$方向走线的返回电流所应有的那样。电荷密度为$\rho_s = \epsilon_0E_z = (8.854\times10^{-12})(1500)\cos\omega t = 1.33\times10^{-8}\cos(\omega t)\,\mathrm{C/m^2}$。高频信号的返回电流在走线正下方、场集中的平面内流动，而不是沿最短路径流动：在走线下方横穿平面开一条槽，会迫使返回电流绕过它，把走线变成一根天线。
:::
:::

::: quiz
一个时变场遇到$\epsilon_{r1} = 2$与$\epsilon_{r2} = 6$的两种非磁性电介质的分界面，分界面上没有面电荷或面电流。哪些分量在跨越分界面时连续？
- [ ] 只有切向$\mathbf E$和法向$\mathbf E$。
- [x] 切向$\mathbf E$、切向$\mathbf H$、法向$\mathbf D$和法向$\mathbf B$。
- [ ] $\mathbf E$和$\mathbf H$的所有分量，因为分界面上没有源。
- [ ] 只有法向$\mathbf D$和法向$\mathbf B$；切向场会跳变，因为场随时间变化。
::: solution
当$\mathbf K = \mathbf 0$且$\rho_s = 0$时，[[#eq-bc-general]]使切向$\mathbf E$和$\mathbf H$以及法向$\mathbf D$和$\mathbf B$连续。由于$\mathbf D = \epsilon\mathbf E$且两侧的$\epsilon$不同，$\mathbf E$的法向分量跳变一个因子$\epsilon_{r2}/\epsilon_{r1} = 3$。由于两种媒质都是非磁性的，法向$\mathbf H$恰好也连续，但这是这些材料的性质，而不是一般规律。时间变化并不改变边界条件。
:::
:::

## 时谐场

在大多数工程问题中，源是单一角频率$\omega$的正弦量，或者用傅里叶方法逐个频率进行分析。与电路理论（[[circuits-2/sinusoids-phasors]]）一样，每个场分量都用一个复**相量**表示：场$\mathbf E(\mathbf r, t) = \mathrm{Re}\bigl[\mathbf E_s(\mathbf r)e^{j\omega t}\bigr]$，其中矢量相量$\mathbf E_s$具有携带幅值和相位的复分量。对时间求导变成乘以$j\omega$。

::: theorem 相量形式的麦克斯韦方程组 {#thm-phasor-maxwell}
对线性、各向同性媒质中按$e^{j\omega t}$变化的场，

$$
\begin{aligned}
\nabla\times\mathbf E_s &= -j\omega\mu\mathbf H_s, & \nabla\times\mathbf H_s &= (\sigma + j\omega\epsilon)\mathbf E_s,\\
\nabla\cdot(\epsilon\mathbf E_s) &= \rho_{vs}, & \nabla\cdot(\mu\mathbf H_s) &= 0 .
\end{aligned}
$$ {#eq-phasor-maxwell}
:::

时间变量消失了：现在这些方程只是关于空间的偏微分方程。第二个方程的右边把传导电流和位移电流合在一起，这提示我们使用一个单一的复材料参数。

::: definition 复介电常数与损耗角正切 {#def-complex-eps}
媒质的**复介电常数**为

$$
\epsilon_c = \epsilon - j\frac{\sigma}{\omega} = \epsilon' - j\epsilon'' ,
$$

于是$\nabla\times\mathbf H_s = j\omega\epsilon_c\mathbf E_s$。**损耗角正切**为

$$
\tan\delta = \frac{\epsilon''}{\epsilon'} = \frac{\sigma}{\omega\epsilon} ,
$$ {#eq-loss-tangent}

即传导电流密度与位移电流密度大小之比。在电介质中，$\epsilon''$还包括极化损耗（分子摩擦），制造商给出的是指定频率下的$\epsilon_r'$和$\tan\delta$，而不是$\sigma$。
:::

损耗角正切按频率给媒质分类。当$\sigma/\omega\epsilon\gg1$时，传导电流占主导，媒质是**良导体**；当$\sigma/\omega\epsilon\ll1$时，位移电流占主导，媒质是**良（低损耗）电介质**。同一种材料可以是其中任何一种：

| 媒质 | $\sigma$（$\mathrm{S/m}$） | $\epsilon_r$ | $50\,\mathrm{Hz}$时的$\sigma/\omega\epsilon$ | $1\,\mathrm{MHz}$时 | $1\,\mathrm{GHz}$时 |
|---|---|---|---|---|---|
| 铜 | $5.8\times10^7$ | $1$ | $2\times10^{16}$ | $1\times10^{12}$ | $1\times10^9$ |
| 海水 | $4$ | $81$ | $2\times10^7$ | $890$ | $0.89$ |
| 湿土 | $10^{-3}$ | $10$ | $4\times10^4$ | $1.8$ | $0.0018$ |
| 玻璃 | $10^{-12}$ | $6$ | $6\times10^{-5}$ | $3\times10^{-9}$ | $3\times10^{-12}$ |

（真实海水和土壤的$\epsilon_r$与$\sigma$随频率变化；表中用低频值来显示趋势。）在电子学所用的每个频率上铜都是导体；海水在$1\,\mathrm{GHz}$附近不再是导体，这一点连同其高衰减，就是潜艇用甚低频通信的原因。

::: widget plot
f: log10(s/(2*pi*10^x*er*8.854e-12))
x: 0, 12
y: -6, 12
sliders: s=4:-3:8:0.1; er=81:1:100:1
hlines: 0
caption: 损耗角正切$\sigma/\omega\epsilon$的常用对数随$\log_{10}f$（频率以赫兹计）的变化，电导率$\sigma = s$（以$\mathrm{S/m}$为单位），相对介电常数为$\epsilon_r$。初始值对应海水。在水平线以上传导占主导（良导体）；在其以下位移电流占主导（电介质）。频率每增加十倍，比值就下降十倍，所以交越频率$\sigma/(2\pi\epsilon)$是对材料进行分类的单一数值。
:::

::: example 电路板层压材料的等效电导率 {#ex-loss-tangent}
一种微波层压材料在$1\,\mathrm{GHz}$时$\epsilon_r' = 4$，$\tan\delta = 0.02$。求该频率下的$\epsilon''$和等效电导率$\sigma_{\text{eff}} = \omega\epsilon''$。每振荡一弧度，损失的能量占每周期储存能量的多大比例？
::: solution
$\epsilon'' = \epsilon'\tan\delta = 4(0.02)\epsilon_0 = 0.08\epsilon_0 = 7.08\times10^{-13}\,\mathrm{F/m}$，而

$$
\sigma_{\text{eff}} = \omega\epsilon'' = (2\pi\times10^9)(7.08\times10^{-13}) = 4.45\times10^{-3}\,\mathrm{S/m}.
$$

对同一种材料做直流测量，会得到小许多个数量级的电导率：$1\,\mathrm{GHz}$下的损耗来自极化滞后于电场，而不是来自自由电荷。单位体积消耗的功率为$\tfrac12\omega\epsilon''\abs{E}^2$，储存的电能密度峰值为$\tfrac12\epsilon'\abs{E}^2$，所以每弧度两者之比$\epsilon''/\epsilon' = \tan\delta = 2\,\%$，它是填充这种电介质的谐振器品质因数的倒数（$Q = 1/\tan\delta = 50$）。用于雷达和$5\mathrm{G}$前端的更好的层压材料，$\tan\delta$约为$0.001$–$0.004$。
:::
:::

::: quiz
一个场以相量形式给出为$\mathbf E_s = 5e^{-j0.1z}\,\mathbf a_y\,\mathrm{V/m}$，角频率为$\omega$。瞬时场是什么？
- [x] $5\cos(\omega t - 0.1z)\,\mathbf a_y\,\mathrm{V/m}$
- [ ] $5e^{-j0.1z}\cos\omega t\,\mathbf a_y\,\mathrm{V/m}$
- [ ] $5\cos(0.1z)\cos(\omega t)\,\mathbf a_y\,\mathrm{V/m}$
- [ ] $5\sin(\omega t + 0.1z)\,\mathbf a_y\,\mathrm{V/m}$
::: solution
$\mathbf E = \mathrm{Re}\bigl[\mathbf E_se^{j\omega t}\bigr] = \mathrm{Re}\bigl[5e^{j(\omega t - 0.1z)}\bigr]\mathbf a_y = 5\cos(\omega t - 0.1z)\,\mathbf a_y$，这是一个沿$+z$传播的波。第二个选项把相量形式和时域形式混在一起，这永远没有意义；第三个是驻波，是另一个场。
:::
:::

## 位函数与准静态极限

与静态情形一样，场可以由位函数导出。由于总有$\nabla\cdot\mathbf B = 0$，$\mathbf B = \nabla\times\mathbf A$；于是法拉第定律成为$\nabla\times(\mathbf E + \partial\mathbf A/\partial t) = \mathbf 0$，所以$\mathbf E + \partial\mathbf A/\partial t$是一个梯度：

$$
\mathbf E = -\nabla V - \frac{\partial\mathbf A}{\partial t} .
$$ {#eq-e-potentials}

现在电场有两部分：来自电荷的保守部分$-\nabla V$，以及来自变化电流的感应部分$-\partial\mathbf A/\partial t$，后者就是电感器电动势的来源。代入其余方程并选择**洛伦茨规范**$\nabla\cdot\mathbf A = -\mu\epsilon\,\partial V/\partial t$，得到两个波动方程，它们在均匀媒质中的解是**推迟位**

$$
V(\mathbf r, t) = \int\frac{\rho_v(\mathbf r', t - R/u)}{4\pi\epsilon R}\,\mathrm dv', \qquad \mathbf A(\mathbf r, t) = \int\frac{\mu\mathbf J(\mathbf r', t - R/u)}{4\pi R}\,\mathrm dv',
$$ {#eq-retarded}

其中$R = \abs{\mathbf r - \mathbf r'}$，$u = 1/\sqrt{\mu\epsilon}$。它们就是[[electromagnetics/electrostatics#eq-v-integral]]和[[electromagnetics/magnetostatics#eq-a]]中的静态公式，只有一处改变：每个源按它在时间$R/u$之前的状态作出贡献，这正是信号从源传播过来所需的时间。推导见 Cheng 一书第7章或 Griffiths 一书第10章；它们是天线理论的出发点（[[rf-microwave/antennas]]）。

### 电路理论何时足够？

若推迟时间$R/u$与源变化的时间尺度相比可以忽略，每一点看到的就是源此刻的状态：场是**准静态**的，每一时刻都由静态公式给出。这时电容器有明确定义的$C$，电感器有$L$，导线沿其长度只有单一的电流，基尔霍夫定律成立。对正弦激励，条件是电路尺寸远小于波长$\lambda = u/f$；对数字信号边沿，条件是跨越电路的传播延迟远小于上升时间。

::: example 集总还是分布？ {#ex-lumped}
一个上升时间为$100\,\mathrm{ps}$的逻辑信号在埋于$\epsilon_r = 4.4$的FR-4中的带状线上传播。在这样的线上，信号以$u = c/\sqrt{\epsilon_r}$传播。按常用的经验法则——若连接的单程延迟小于上升时间的约六分之一，则可把它当作集总元件——求可以当作集总处理的最长走线。与$50\,\mathrm{Hz}$电力电路进行比较。
::: solution
$u = 2.998\times10^8/\sqrt{4.4} = 1.43\times10^8\,\mathrm{m/s}$，所以延迟为$1/u = 7.0\,\mathrm{ps/mm}$。判据$t_d < t_r/6 = 16.7\,\mathrm{ps}$允许的长度为$16.7/7.0 = 2.4\,\mathrm{mm}$。这样一块板上几乎每条走线都比这长，所以必须把它们当作传输线来设计和端接（[[electromagnetics/transmission-lines]]）。对$50\,\mathrm{Hz}$电源，自由空间波长为$c/f = 6000\,\mathrm{km}$；一栋建筑的布线是集总的，但一个洲际电网则不是，对几百公里长的线路，长线效应在[[power-systems/line-models]]中出现。
:::
:::

::: application 仿真与合规
每一种内含电子电路的上市产品都必须通过电磁兼容测试，测试限制它向外辐射的量（大多数标准针对$30\,\mathrm{MHz}$以上）以及它对外部场的耐受能力。设计者把求解[[#eq-maxwell-point]]的全波求解器（时域有限差分法、有限元法或矩量法）应用于电路板布局、电缆和机箱，来预测这两者。通常的罪魁祸首恰恰就是方程组所指出的那些：载有快速变化电流的大面积回路（通过$\partial\mathbf B/\partial t$辐射），以及电位快速变化的长导体（通过$\partial\mathbf D/\partial t$辐射），例如一根充当天线的未端接电缆。
:::

::: history
麦克斯韦（James Clerk Maxwell）在《论物理力线》（On Physical Lines of Force，1861—1862）中引入了位移电流，他在文中把真空模拟为由分子涡旋构成的力学介质，并算出其中的横波将以光速传播。在《电磁场的动力学理论》（A Dynamical Theory of the Electromagnetic Field，1865）中，他抛弃了力学模型，仅从场方程推导出波动方程；他的《电磁通论》（*Treatise on Electricity and Magnetism*，1873）完整地给出了这一理论，以分量形式写成约二十个方程。亥维赛（Oliver Heaviside）以及独立地赫兹（Heinrich Hertz）在19世纪80年代中期把它们浓缩为今天使用的四个矢量方程。洛伦茨（Ludvig Lorenz）在1867年已写出推迟位。赫兹于1887—1888年在卡尔斯鲁厄证实了电磁波的存在，他用驻波测量了其波长，并演示了它们的反射、折射和极化。
:::

## 后续内容

课程的其余部分讨论这些方程的解。在[[electromagnetics/plane-waves]]中，两个旋度方程合成波动方程，其最简单的解——均匀平面波——已经包含了光速、本征阻抗、衰减、趋肤深度以及描述功率流的坡印廷矢量。[[electromagnetics/reflection-refraction]]把边界条件[[#eq-bc-general]]应用于遇到分界面的波，[[electromagnetics/transmission-lines]]则说明一对导体如何引导一个在横截面内为准静态场的波，从而回到加入了传播的电路理论。[[rf-microwave/waveguides]]和[[rf-microwave/antennas]]中的波导和天线，是相量方程[[#eq-phasor-maxwell]]的边值问题。

::: summary
- 除非加上位移电流密度$\partial\mathbf D/\partial t$，安培环路定律与电荷守恒相矛盾；位移电流使传导电流穿过电容器得以接续，并使场能够传播。
- 麦克斯韦方程组：$\nabla\times\mathbf E = -\partial\mathbf B/\partial t$，$\nabla\times\mathbf H = \mathbf J + \partial\mathbf D/\partial t$，$\nabla\cdot\mathbf D = \rho_v$，$\nabla\cdot\mathbf B = 0$，本构关系为$\mathbf D = \epsilon\mathbf E$，$\mathbf B = \mu\mathbf H$，$\mathbf J = \sigma\mathbf E$。
- 在分界面上，切向$\mathbf E$和法向$\mathbf B$连续；切向$\mathbf H$和法向$\mathbf D$分别跳变$\mathbf K$和$\rho_s$。在理想导体上$\mathbf E_t = \mathbf 0$，$B_n = 0$，$\mathbf K = \mathbf a_n\times\mathbf H$。
- 对正弦场使用相量：$\partial/\partial t\to j\omega$，$\nabla\times\mathbf E_s = -j\omega\mu\mathbf H_s$，$\nabla\times\mathbf H_s = j\omega\epsilon_c\mathbf E_s$。
- 复介电常数$\epsilon_c = \epsilon' - j\epsilon''$和损耗角正切$\sigma/\omega\epsilon$在给定频率下把媒质分为良导体（$\gg1$）或良电介质（$\ll1$）。
- 场由推迟位导出，$\mathbf E = -\nabla V - \partial\mathbf A/\partial t$；当电路远小于波长（或延迟远短于上升时间）时，准静态的集总电路描述成立。
:::

## 习题

::: exercise 位移电流密度 {level=1 check="8.854187817e-12*1e9*100"}
在真空中，$\mathbf E = 100\cos(10^9t)\,\mathbf a_x\,\mathrm{V/m}$。求位移电流密度的幅值，以$\mathrm{A/m^2}$为单位。
::: solution
$\partial\mathbf D/\partial t = -\epsilon_0(10^9)(100)\sin(10^9t)\,\mathbf a_x$，幅值为$8.85\times10^{-1}\,\mathrm{A/m^2} = 0.885\,\mathrm{A/m^2}$。
:::
:::

::: exercise 甚低频下的海水 {level=1 check="4/(2*pi*1e4*81*8.854187817e-12)"}
求海水（$\sigma = 4\,\mathrm{S/m}$，$\epsilon_r = 81$）在$10\,\mathrm{kHz}$时传导电流密度与位移电流密度之比。
::: solution
$\sigma/(\omega\epsilon) = 4/(2\pi\times10^4\times81\times8.854\times10^{-12}) = 8.9\times10^4$：在甚低频下海水是非常好的导体。
:::
:::

::: exercise 从相量到时域 {level=1 check="5*cos(pi/4)"}
一个场的相量为$\mathbf E_s = 5e^{-j(0.1z + \pi/4)}\,\mathbf a_y\,\mathrm{V/m}$。写出瞬时场，并计算$z = 0$、$t = 0$时的$E_y$，以$\mathrm{V/m}$为单位。
::: solution
$\mathbf E = 5\cos(\omega t - 0.1z - \pi/4)\,\mathbf a_y$。在$z = 0$、$t = 0$时：$5\cos(-\pi/4) = 3.54\,\mathrm{V/m}$。
:::
:::

::: exercise 电介质中的波 {level=2 check="2*2*pi*1e9/299792458"}
在$\epsilon_r = 4$的非磁性无损耗电介质中重做[[#ex-check-wave]]。求$1\,\mathrm{GHz}$时的$\beta$（以$\mathrm{rad/m}$为单位）、波速以及比值$E/H$。
::: solution
同样的步骤给出$\beta = \omega\sqrt{\mu_0\epsilon} = \omega\sqrt{\epsilon_r}/c = 2(2\pi\times10^9)/(2.998\times10^8) = 41.9\,\mathrm{rad/m}$。波速为$c/\sqrt{\epsilon_r} = 1.50\times10^8\,\mathrm{m/s}$，$E/H = \sqrt{\mu_0/\epsilon} = 376.7/2 = 188\,\Omega$。
:::
:::

::: exercise 电容器的磁场 {level=2 check="8.854187817e-12*2*pi*1e6*1e4*0.02/2"}
在[[#ex-capacitor-h]]中，求间隙内距轴线$\rho = 2\,\mathrm{cm}$处的峰值磁场强度，以$\mathrm{A/m}$为单位。
::: solution
半径为$\rho < a$的圆包围位移电流$J_d\pi\rho^2$，所以$H = J_d\rho/2 = (0.556)(0.02)/2 = 5.56\times10^{-3}\,\mathrm{A/m}$，是边缘处数值的五分之二，正如内部的线性增长所要求的。
:::
:::

::: exercise 层压材料中的损耗 {level=2 check="2*pi*2.4e9*3.5*0.004*8.854187817e-12"}
一种层压材料在$2.4\,\mathrm{GHz}$时$\epsilon_r' = 3.5$，$\tan\delta = 0.004$。求它在该频率下的等效电导率（以$\mathrm{S/m}$为单位），以及唯一损耗来自这种电介质的谐振器的$Q$值。
::: solution
$\sigma_{\text{eff}} = \omega\epsilon'\tan\delta = (2\pi\times2.4\times10^9)(3.5)(0.004)(8.854\times10^{-12}) = 1.87\times10^{-3}\,\mathrm{S/m}$，$Q = 1/\tan\delta = 250$。
:::
:::

::: exercise 导电壁上的场 {level=2}
区域$x > 0$是空气，$x < 0$是理想导体。紧靠壁外侧，$\mathbf H = 0.2\cos(\omega t)\,\mathbf a_z\,\mathrm{A/m}$，$\mathbf E = 75\sin(\omega t)\,\mathbf a_x\,\mathrm{V/m}$。求壁上的$\mathbf K$和$\rho_s$，并在$\mathbf K$均匀的假设下检验它们是否满足连续性方程的面形式$\nabla_s\cdot\mathbf K = -\partial\rho_s/\partial t$。
::: solution
取$\mathbf a_n = \mathbf a_x$：$\mathbf K = \mathbf a_x\times0.2\cos(\omega t)\,\mathbf a_z = -0.2\cos(\omega t)\,\mathbf a_y\,\mathrm{A/m}$，$\rho_s = \epsilon_0E_x = 6.64\times10^{-10}\sin(\omega t)\,\mathrm{C/m^2}$。均匀的$\mathbf K$面散度为零，这要求$\partial\rho_s/\partial t = 0$；但$\rho_s$在振荡，所以给定的场不可能在整个壁上都是均匀的。在真实的场分布（例如驻波）中，$\mathbf K$沿壁变化，其散度提供了变化的电荷。边界条件是局部的；跨越整个表面的自洽性是额外的检验。
:::
:::

::: exercise 由麦克斯韦方程组导出连续性方程 {level=3}
证明连续性方程$\nabla\cdot\mathbf J = -\partial\rho_v/\partial t$是安培-麦克斯韦定律和高斯定律的推论。再在相量形式下证明，对$\omega\neq0$，散度方程$\nabla\cdot\mathbf B_s = 0$和$\nabla\cdot\mathbf D_s = \rho_{vs}$可以由旋度方程和连续性方程推出。
::: solution
对$\nabla\times\mathbf H = \mathbf J + \partial\mathbf D/\partial t$取散度：左边恒为零，所以由高斯定律$0 = \nabla\cdot\mathbf J + \partial(\nabla\cdot\mathbf D)/\partial t = \nabla\cdot\mathbf J + \partial\rho_v/\partial t$。在相量形式下，对$\nabla\times\mathbf E_s = -j\omega\mathbf B_s$取散度得$0 = -j\omega\nabla\cdot\mathbf B_s$，所以当$\omega\neq0$时$\nabla\cdot\mathbf B_s = 0$。对$\nabla\times\mathbf H_s = \mathbf J_s + j\omega\mathbf D_s$取散度得$0 = \nabla\cdot\mathbf J_s + j\omega\nabla\cdot\mathbf D_s$；相量形式的连续性方程为$\nabla\cdot\mathbf J_s = -j\omega\rho_{vs}$，所以$j\omega(\nabla\cdot\mathbf D_s - \rho_{vs}) = 0$，$\nabla\cdot\mathbf D_s = \rho_{vs}$。在单一非零频率下，旋度方程和电荷守恒包含了一切。
:::
:::

::: exercise 波动方程 {level=3}
从无源、无损耗、均匀媒质中的相量麦克斯韦方程组出发，证明$\nabla^2\mathbf E_s + \omega^2\mu\epsilon\mathbf E_s = \mathbf 0$（矢量亥姆霍兹方程），并确定波速。若媒质有损耗，会有什么变化？
::: hint
对法拉第定律取旋度，并利用$\nabla\times\nabla\times\mathbf E = \nabla(\nabla\cdot\mathbf E) - \nabla^2\mathbf E$。
:::
::: solution
$\nabla\times\nabla\times\mathbf E_s = -j\omega\mu\nabla\times\mathbf H_s = -j\omega\mu(j\omega\epsilon\mathbf E_s) = \omega^2\mu\epsilon\mathbf E_s$。由于没有电荷且$\epsilon$均匀，$\nabla\cdot\mathbf E_s = 0$，所以$\nabla\times\nabla\times\mathbf E_s = -\nabla^2\mathbf E_s$，于是$\nabla^2\mathbf E_s + \omega^2\mu\epsilon\mathbf E_s = \mathbf 0$。与一维波$e^{-j\beta z}$比较，$\beta = \omega\sqrt{\mu\epsilon}$，波速为$u = \omega/\beta = 1/\sqrt{\mu\epsilon}$。在有损耗媒质中，$\epsilon$被换成$\epsilon_c = \epsilon - j\sigma/\omega$，$\omega^2\mu\epsilon$变为复数量$-\gamma^2 = \omega^2\mu\epsilon_c$，给出在传播中衰减的波；这是[[electromagnetics/plane-waves]]的出发点。
:::
:::
