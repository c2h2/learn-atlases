继电器咔嗒一声吸合，电磁阀打开，扬声器纸盆移动，汽轮发电机把$500\,\mathrm{MW}$的蒸汽功率变成电能。这些装置中的每一个都在电路与机械系统之间转换能量，而且每一个都是通过磁场完成转换的。磁场起着储能库的作用：电的一侧向其中注入能量，机械的一侧从中取出能量，运动部件所受的力或转矩由部件移动时储能的变化决定。

本章把这一思想变成一种方法。我们建立机电系统的能量平衡，并分离出一个无损的**耦合场**。由它的储能以及一个密切相关的量——**磁共能**——出发，我们用虚功原理推导出任何磁性装置上的力与转矩，而无须计算作用在各个电流上的力。我们把这一方法用于电磁铁和产生**磁阻转矩**的单边励磁旋转系统，以及双边励磁系统——其互感转矩是每一种旋转电机的基础；结果表明，这类电机产生平均转矩的条件，正是同步电机与感应电机的条件。我们还研究最简单的电机——在磁场中运动的导体，它把力与动生电动势直接联系起来。磁路工具来自[[electric-machines/magnetic-circuits]]，磁场能量来自[[electromagnetics/induction-inductance]]。

## 能量平衡

考虑一个具有一对电端口和一个机械自由度（例如柱塞的位置$x$）的装置。在任一时间间隔内，能量守恒写作

$$
\underbrace{\mathrm dW_{\text{elec}}}_{\text{电输入}} = \underbrace{\mathrm dW_{\text{mech}}}_{\text{机械输出}} + \underbrace{\mathrm dW_{\text{fld}}}_{\text{储能的增加}} + \underbrace{\mathrm dW_{\text{loss}}}_{\text{热}}.
$$

损耗有三类：绕组中的电阻损耗、铁中的铁心损耗，以及机械系统中的摩擦与风阻损耗。我们把绕组电阻放到外部电路中，把摩擦放到外部机械系统中，并忽略铁心损耗（或像[[electric-machines/transformers]]中那样用电阻表示它），从而把这三类损耗都从转换问题中移除。剩下的是一个**无损耦合场**，它有一个电端口（电压为$e = \mathrm d\lambda/\mathrm dt$，电流为$i$）和一个机械端口（场在$x$增大的方向上对运动部件施加力$f_{\text{fld}}$）。

在时间间隔$\mathrm dt$内，场从电端口接收$ei\,\mathrm dt = i\,\mathrm d\lambda$，并对机械端口做功$f_{\text{fld}}\,\mathrm dx$，所以

$$
\mathrm dW_{\text{fld}} = i\,\mathrm d\lambda - f_{\text{fld}}\,\mathrm dx.
$$ {#eq-energy-balance}

这是本章的核心方程。由于耦合场是无损的，其能量是一个**状态函数**：它只取决于$\lambda$与$x$的当前值，而与如何到达这些值无关。

::: definition 储存的磁场能量 {#def-field-energy}
单边励磁系统在状态$(\lambda, x)$下**耦合场中储存的能量**为

$$
W_{\text{fld}}(\lambda, x) = \int_0^{\lambda} i(\lambda', x)\,\mathrm d\lambda'.
$$ {#eq-wfld}

它是在运动部件固定于$x$（因而不做机械功）的情况下，把磁链从零升高到$\lambda$时电端口输入的能量，等于$\lambda$–$i$曲线与$\lambda$轴之间的面积。对线性系统，$\lambda = L(x)i$，$W_{\text{fld}} = \lambda^2/(2L(x))$。
:::

计算能量时，我们可以选择从未励磁状态到$(\lambda, x)$的任意路径，因为结果与路径无关。方便的路径是：先在$\lambda = 0$时把部件移到$x$（无电流，因而无力也无功），再在$x$固定时升高$\lambda$（无运动，因而无机械功）。沿第二段$\mathrm dW_{\text{fld}} = i\,\mathrm d\lambda$，这就给出[[#eq-wfld]]。

## 由能量与磁共能求力

::: theorem 由储能求力 {#thm-force-energy}
耦合场在$x$增大的方向上对运动部件施加的力为

$$
f_{\text{fld}} = -\left.\frac{\partial W_{\text{fld}}(\lambda, x)}{\partial x}\right|_{\lambda}.
$$ {#eq-force-energy}

对线性系统，$f_{\text{fld}} = \dfrac{\lambda^2}{2L(x)^2}\dfrac{\mathrm dL}{\mathrm dx}$。
:::

::: proof
由于$W_{\text{fld}}$是状态$(\lambda, x)$的函数，其全微分为

$$
\mathrm dW_{\text{fld}} = \frac{\partial W_{\text{fld}}}{\partial\lambda}\,\mathrm d\lambda + \frac{\partial W_{\text{fld}}}{\partial x}\,\mathrm dx.
$$

与[[#eq-energy-balance]]比较——它对任意独立的变化$\mathrm d\lambda$与$\mathrm dx$都成立——系数必须相同：$i = \partial W_{\text{fld}}/\partial\lambda$，$f_{\text{fld}} = -\partial W_{\text{fld}}/\partial x$。对$W_{\text{fld}} = \lambda^2/(2L(x))$，在$\lambda$不变时求导得$-\partial W/\partial x = \lambda^2L'(x)/(2L^2)$。
:::

保持$\lambda$不变求导是一种数学手段。它**不是**对部件运动时物理上发生了什么的陈述；某一时刻的力只取决于该时刻的状态，我们可以设想任何喜欢的虚位移来计算它。保持$\lambda$固定之所以方便，是因为此时没有电能输入，全部机械功都来自储能。

然而，大多数装置是用电流而不是磁链来描述的。另一个以$i$为自然变量的状态函数，直接用电流给出力。

::: definition 磁共能 {#def-coenergy}
耦合场的**磁共能**为

$$
W'_{\text{fld}}(i, x) = i\lambda - W_{\text{fld}}(\lambda, x) = \int_0^i\lambda(i', x)\,\mathrm di',
$$ {#eq-coenergy}

即$\lambda$–$i$曲线与$i$轴之间的面积。磁能与磁共能合起来填满矩形$i\lambda$。对线性系统，两者相等，$W'_{\text{fld}} = \tfrac12L(x)i^2 = W_{\text{fld}}$。
:::

::: theorem 由磁共能求力 {#thm-force-coenergy}
运动部件所受的力为

$$
f_{\text{fld}} = +\left.\frac{\partial W'_{\text{fld}}(i, x)}{\partial x}\right|_{i},
$$ {#eq-force-coenergy}

对线性系统，

$$
f_{\text{fld}} = \frac{i^2}{2}\frac{\mathrm dL}{\mathrm dx}.
$$ {#eq-force-linear}

对转角为$\theta$的旋转部件，把力换成转矩、$x$换成$\theta$，同样的结果成立：$T_{\text{fld}} = -\partial W_{\text{fld}}(\lambda,\theta)/\partial\theta = \partial W'_{\text{fld}}(i,\theta)/\partial\theta$。
:::

::: proof
对定义求微分：$\mathrm dW' = \mathrm d(i\lambda) - \mathrm dW = i\,\mathrm d\lambda + \lambda\,\mathrm di - (i\,\mathrm d\lambda - f_{\text{fld}}\,\mathrm dx) = \lambda\,\mathrm di + f_{\text{fld}}\,\mathrm dx$。所以$W'$自然地是$(i, x)$的函数，且$\lambda = \partial W'/\partial i$，$f_{\text{fld}} = \partial W'/\partial x$。积分形式由与前面相同的两段路径得出。对旋转部件，机械功为$T\,\mathrm d\theta$而不是$f\,\mathrm dx$，每一步都不变。
:::

[[#eq-force-linear]]的物理内容很简单：**磁系统总是朝着使其电感增大的方向拉动。**铁柱塞被吸入螺线管，衔铁被吸向电磁铁的极面，旋转电机中的一块铁转动以与磁场对齐，都是因为这些运动减小了磁阻，从而增大了电感。

::: warning λ不变或i不变，绝不混用
两个公式符号相反：$\lambda$不变时是$-\partial W/\partial x$，而$i$不变时是$+\partial W'/\partial x$。一个常见错误是写出$W = \tfrac12L(x)i^2$，然后在$i$不变的情况下求导并在前面加负号：这会得到大小正确但**方向错误**的力，把柱塞推出螺线管。磁能配$\lambda$，磁共能配$i$。在线性系统中两者数值相等，但它们是不同变量的不同函数，其偏导数符号相反。
:::

::: widget plot
f: 1.2*tanh(x/2); 1.2*tanh(x/(2*k))
x: 0, 8
y: 0, 1.4
sliders: k=1.5:1:3:0.05
shade: 0, 4
labels: \lambda(i, x_1); \lambda(i, x_2)
caption: 一个饱和电磁铁在衔铁两个位置下的磁链（以Wb计）对电流（以A计）曲线；第二条曲线对应较大的气隙，上升较慢。第一条曲线下方到$i = 4\,\mathrm A$为止的阴影面积是磁共能$W'$；该曲线与纵轴之间、到$\lambda(4)$为止的面积是磁能$W$。增大参数$k$（加大第二个位置的气隙），注意两条曲线之间的面积——即在恒定电流下一个小位移所做的机械功——随之增大。饱和使$W$与$W'$不相等：磁共能是两者中较大的一个。
:::

### 电磁铁

::: example U形铁心电磁铁的吸力 {#ex-electromagnet}
一个U形铁心与一块平板衔铁之间有两个长为$g$的气隙，每个面积为$A = 10\,\mathrm{cm^2}$，在磁路中串联。绕组$N = 500$匝，通以$i = 2\,\mathrm A$。把铁视为理想的，忽略边缘效应。求$g = 1\,\mathrm{mm}$时的电感、气隙磁通密度以及衔铁所受的力。
::: solution
两个串联气隙的磁阻为$\mathcal R = 2g/(\mu_0A)$，所以

$$
L(g) = \frac{N^2}{\mathcal R} = \frac{\mu_0N^2A}{2g} = \frac{4\pi\times10^{-7}\times500^2\times10^{-3}}{2\times10^{-3}} = 0.157\,\mathrm H.
$$

由[[#eq-force-linear]]，取$x = g$，

$$
f_{\text{fld}} = \frac{i^2}{2}\frac{\mathrm dL}{\mathrm dg} = -\frac{\mu_0N^2Ai^2}{4g^2} = -\frac{4\pi\times10^{-7}\times250\,000\times10^{-3}\times4}{4\times10^{-6}} = -314\,\mathrm N.
$$

负号表示力的作用是**减小**气隙：衔铁被吸引。磁通密度为$B = \mu_0Ni/(2g) = 0.628\,\mathrm T$。用$B$表示，力为$\abs{f} = B^2(2A)/(2\mu_0) = B^2A/\mu_0$，同样得到$314\,\mathrm N$：每个极面以**磁压强**$B^2/(2\mu_0) = 157\,\mathrm{kPa}$拉动，约$1.6$个大气压。

在电流不变时，气隙减半会使力变为四倍，达到$1257\,\mathrm N$，并使$B$加倍到$1.26\,\mathrm T$，接近饱和；此后铁限制了力。
:::
:::

单位面积上的结果$B^2/(2\mu_0)$值得记住：它是承载法向磁通密度$B$的铁表面上单位面积所受的力；由于铁在约$2\,\mathrm T$时饱和，任何电磁铁的吸力都不能比$1.6\,\mathrm{MPa}$（约$16\,\mathrm{kg/cm^2}$）大很多。同样的压强沿切向作用在转子表面上，限制了每一种旋转电机单位体积的转矩。

::: example 吸持电磁铁的设计 {#ex-holding-design}
一个两极吸持电磁铁必须以至少$400\,\mathrm N$的力吸住一块钢板。气隙磁通密度限制在$1.0\,\mathrm T$，每个极处不可避免的气隙（油漆与表面粗糙度）为$0.1\,\mathrm{mm}$，铁磁路长$0.25\,\mathrm m$、$\mu_r = 2000$。选择极面积和安匝数，以及电流为$1\,\mathrm A$时的匝数。然后求钢板离每个极$1\,\mathrm{mm}$时的力。
::: solution
**面积。**两个面积为$A$的极产生的力为$f = 2\times B^2A/(2\mu_0) = B^2A/\mu_0$，所以

$$
A = \frac{\mu_0f}{B^2} = \frac{4\pi\times10^{-7}\times400}{1.0^2} = 5.03\times10^{-4}\,\mathrm{m^2},
$$

即每极约$5\,\mathrm{cm^2}$，例如$2\,\mathrm{cm}\times2.5\,\mathrm{cm}$。

**安匝数。**两个气隙需要$B(2g)/\mu_0 = 1.0\times2\times10^{-4}/\mu_0 = 159\,\mathrm A$，铁需要$Bl/(\mu_r\mu_0) = 0.25/(2000\mu_0) = 99.5\,\mathrm A$，所以$NI = 259\,\mathrm A$。取$I = 1\,\mathrm A$需要$N = 260$匝，得到$B = 1.005\,\mathrm T$、$f = 404\,\mathrm N$。

**有距离时。**气隙为$1\,\mathrm{mm}$时，同样的$260\,\mathrm A$给出$B = \mu_0\times260/(2\times10^{-3} + 1.25\times10^{-4}) = 0.154\,\mathrm T$，$f = 9.5\,\mathrm N$，小了四十倍。接触时吸得很牢的电磁铁，在有距离时几乎吸不动；起重电磁铁与继电器是针对闭合气隙设计的，力—位移曲线是技术规范的一部分。
:::
:::

## 单边励磁旋转系统：磁阻转矩

现在让一个没有绕组的铁转子在带有单个线圈的定子内转动。如果转子不是圆的，而是凸极（突出）形状，定子电感就依赖于转子角$\theta$。当转子长轴与线圈轴线对齐时（**直轴**，$\theta = 0$），电感最大，为$L_d$；当转子横置时（**交轴**，$\theta = 90^\circ$），电感最小，为$L_q$。由于转子转过半圈后看起来相同，电感的周期为$\pi$，一阶近似下

$$
L(\theta) = L_0 + L_2\cos2\theta,\qquad L_0 = \frac{L_d + L_q}{2},\quad L_2 = \frac{L_d - L_q}{2}.
$$ {#eq-ltheta}

由[[#thm-force-coenergy]]，线圈中电流为$i$时，

$$
T_{\text{fld}} = \frac{i^2}{2}\frac{\mathrm dL}{\mathrm d\theta} = -L_2i^2\sin2\theta.
$$ {#eq-reluctance-torque}

这就是**磁阻转矩**：它把转子拉向最近的对齐位置$\theta = 0$或$\pi$，而与电流方向无关，因为它取决于$i^2$。转子偏转一个小的正角度时受到负转矩而回复，所以$\theta = 0$是稳定的；$\theta = 90^\circ$是不稳定平衡点。步进电动机正是这样保持其位置的（[[electric-machines/special-machines]]）。

::: example 磁阻电动机 {#ex-reluctance-motor}
一个凸极铁转子在单个定子线圈中有$L_d = 0.20\,\mathrm H$、$L_q = 0.05\,\mathrm H$。(a) 通以$5\,\mathrm A$直流，求最大转矩及其出现的角度。(b) 线圈通以$50\,\mathrm{Hz}$、有效值$5\,\mathrm A$的电流$i = I_m\cos\omega t$，转子以$\theta = \omega t - \delta$转动。证明平均转矩为$\tfrac14L_2I_m^2\sin2\delta$，并求最大平均转矩与机械功率。
::: solution
(a) $L_2 = (0.20 - 0.05)/2 = 0.075\,\mathrm H$。转矩$-0.075\times25\sin2\theta$的大小至多为$1.875\,\mathrm{N\,m}$，出现在$\theta = \mp45^\circ$处，即对齐位置与横置位置的正中间。

(b) 代入[[#eq-reluctance-torque]]，

$$
T = -L_2I_m^2\cos^2\omega t\,\sin(2\omega t - 2\delta) = -\frac{L_2I_m^2}{2}\bigl(1 + \cos2\omega t\bigr)\sin(2\omega t - 2\delta).
$$

项$\sin(2\omega t - 2\delta)$的平均值为零。乘积$\cos2\omega t\,\sin(2\omega t - 2\delta) = \tfrac12[\sin(4\omega t - 2\delta) - \sin2\delta]$的平均值为$-\tfrac12\sin2\delta$。因此$T_{\text{avg}} = \tfrac14L_2I_m^2\sin2\delta$。取$I_m = 5\sqrt2\,\mathrm A$，在$\delta = 45^\circ$处的最大值为$\tfrac14\times0.075\times50 = 0.94\,\mathrm{N\,m}$，在同步转速$\omega = 314\,\mathrm{rad/s}$下功率为$0.94\times314 = 294\,\mathrm W$。

这台电动机**只有**在与电源保持同步的转速下（这里是$3000\,\mathrm{r/min}$）才产生平均转矩；在任何其他转速下$\delta$不断漂移，转矩的平均值为零。它是一台同步电机。转矩还以$2\omega$和$4\omega$脉动，这是单相电源无法避免的。
:::
:::

## 双边励磁系统

大多数电机在两个部件上都有绕组：定子绕组（电流$i_1$）和转子绕组（电流$i_2$）。对线性系统，磁链为

$$
\lambda_1 = L_{11}(\theta)i_1 + L_{12}(\theta)i_2,\qquad \lambda_2 = L_{12}(\theta)i_1 + L_{22}(\theta)i_2.
$$

磁共能是两个电流和角度的函数；把[[#thm-force-coenergy]]推广到两个电端口（证明完全相同，只是$\mathrm dW = i_1\,\mathrm d\lambda_1 + i_2\,\mathrm d\lambda_2 - T\,\mathrm d\theta$），得到以下结果。

::: theorem 双边励磁系统的转矩 {#thm-double}
对具有两个绕组的线性系统，

$$
W'_{\text{fld}} = \tfrac12L_{11}i_1^2 + \tfrac12L_{22}i_2^2 + L_{12}i_1i_2,
$$

$$
T_{\text{fld}} = \frac{i_1^2}{2}\frac{\mathrm dL_{11}}{\mathrm d\theta} + \frac{i_2^2}{2}\frac{\mathrm dL_{22}}{\mathrm d\theta} + i_1i_2\frac{\mathrm dL_{12}}{\mathrm d\theta}.
$$ {#eq-double-torque}

前两项是磁阻转矩；第三项是**互感**（或对齐）转矩。
:::

::: proof
在$i_2 = 0$、$\theta$固定时把$i_1$从$0$升高：$\int\lambda_1\,\mathrm di_1 = \tfrac12L_{11}i_1^2$。然后在$i_1$固定时升高$i_2$：$\int\lambda_2\,\mathrm di_2 = \int(L_{12}i_1 + L_{22}i_2)\,\mathrm di_2 = L_{12}i_1i_2 + \tfrac12L_{22}i_2^2$。两者之和就是$W'$；由于$\mathrm dW' = \lambda_1\,\mathrm di_1 + \lambda_2\,\mathrm di_2 + T\,\mathrm d\theta$，转矩是电流不变时的$\partial W'/\partial\theta$，这就是[[#eq-double-torque]]。
:::

在具有**隐极**（圆柱形）转子和光滑定子的电机中，$L_{11}$与$L_{22}$不依赖于$\theta$；定子线圈与转子线圈之间的互感在两者轴线对齐时最大，对正弦分布绕组按$L_{12} = M\cos\theta$变化。于是转矩纯粹是互感转矩：

$$
T_{\text{fld}} = -Mi_1i_2\sin\theta.
$$ {#eq-mutual-torque}

它力图使两个绕组的轴线对齐，两个绕组的表现就像两根条形磁铁。电机设计的问题是：如何得到一个在转子转动时平均值不为零的转矩。

::: theorem 产生平均转矩的条件 {#thm-average-torque}
设$i_1 = I_1\cos\omega_1t$，$i_2 = I_2\cos(\omega_2t + \alpha)$，$\theta = \omega_mt + \delta$，其中$\omega_1, \omega_2, \omega_m \ge 0$。转矩[[#eq-mutual-torque]]具有非零平均值，仅当

$$
\omega_m = \omega_1 + \omega_2\qquad\text{或}\qquad\omega_m = \abs{\omega_1 - \omega_2}.
$$

特别地，当转子中通直流$I_2$（$\omega_2 = 0$，$\alpha = 0$）时，转子必须以$\omega_m = \omega_1$转动，此时$T_{\text{avg}} = -\tfrac12MI_1I_2\sin\delta$。
:::

::: proof
由恒等式$\cos A\cos B = \tfrac12[\cos(A - B) + \cos(A + B)]$，乘积$i_1i_2$包含频率为$\omega_1 \pm \omega_2$的项。乘以$\sin(\omega_mt + \delta)$并利用$\sin C\cos D = \tfrac12[\sin(C + D) + \sin(C - D)]$，得到频率为$\omega_m \pm(\omega_1 \pm \omega_2)$的四个正弦量。正弦量的平均值为零，除非其频率为零，所以非零平均值要求对某种符号选择有$\omega_m = \pm\omega_1 \pm\omega_2$，在频率非负时这就是所述条件。对$\omega_2 = 0$与$\alpha = 0$：$i_1i_2\sin\theta = I_1I_2\cos\omega_1t\sin(\omega_1t + \delta)$，其平均值为$\tfrac12I_1I_2\sin\delta$，所以$T_{\text{avg}} = -\tfrac12MI_1I_2\sin\delta$。
:::

这两个条件就是旋转电机的全部分类。当$\omega_2 = 0$，即转子通直流、定子通交流时，转子必须恰好以电源频率运行：这就是[[electric-machines/synchronous-machines]]中的**同步电机**，$\delta$成为它的功角。当两者都通交流时，只要转子电流频率调整为$\omega_2 = \omega_1 - \omega_m$，转子可以以任何转速运行；在**感应电机**（[[electric-machines/induction-machines]]）中这是自动发生的，因为转子电流恰好以转差频率被感应出来。当定子通直流、转子必须以任意转速运行时，转子电流必须以$\omega_2 = \omega_m$交变：在[[electric-machines/dc-machines]]中，**换向器**以机械方式完成这一点。单相绕组仍会给出两倍频率的脉动转矩；[[electric-machines/rotating-magnetic-fields]]中多相绕组的旋转磁场使转矩变得平稳。

::: example 双边励磁电机的转矩 {#ex-double}
一台隐极转子电机的定子—转子互感为$M\cos\theta$，$M = 0.1\,\mathrm H$。(a) 当$i_1 = 10\,\mathrm A$、$i_2 = 5\,\mathrm A$（均为直流）时，求最大转矩及其角度。(b) 现在$i_1 = 10\cos\omega t\,\mathrm A$，频率$50\,\mathrm{Hz}$，$i_2 = 5\,\mathrm A$直流，转子以$\theta = \omega t + \delta$转动。求$\delta = -22.5^\circ$时的平均转矩，以及电机所能转换的最大平均功率。
::: solution
(a) $T = -0.1\times10\times5\sin\theta = -5\sin\theta\,\mathrm{N\,m}$，最大幅值为$5\,\mathrm{N\,m}$，出现在$\theta = \mp90^\circ$处，此时两绕组互相垂直。

(b) 由[[#thm-average-torque]]，$T_{\text{avg}} = -\tfrac12(0.1)(10)(5)\sin(-22.5^\circ) = 2.5\times0.383 = 0.957\,\mathrm{N\,m}$，方向与旋转方向相同：转子滞后于定子电流的相位，电机作电动机运行。最大平均转矩$2.5\,\mathrm{N\,m}$出现在$\delta = -90^\circ$处，对应功率$2.5\times314 = 785\,\mathrm W$。当$\delta > 0$时，转矩阻碍旋转，电机作发电机运行。
:::
:::

::: quiz
一个单边励磁装置的电感为$L(x) = L_0/(1 + x/x_0)$，其中$x$为气隙。在电流不变时，运动部件所受的力
- [ ] 为零，因为电流不变
- [ ] 指向$x$增大的方向，因为$W = \tfrac12Li^2$随$x$减小，且$f = -\partial W/\partial x$
- [x] 指向$x$减小的方向，大小为$\tfrac12i^2L_0/(x_0(1 + x/x_0)^2)$
- [ ] 与$i$成正比，而不是与$i^2$成正比
::: solution
$f = \tfrac12i^2\,\mathrm dL/\mathrm dx = -\tfrac12i^2L_0/(x_0(1 + x/x_0)^2)$：为负，使气隙闭合，因为系统朝着电感更大的方向运动。第二个选项恰好犯了上面警示中所说的错误。
:::
:::

## 动生电动势与洛伦兹力

能量法把装置当作黑箱。当导体本身在磁场中运动时，有一种更直接的描述，它表明电的一面与机械的一面是同一机理的两个侧面。

::: theorem 运动导体上的力与电动势 {#thm-lorentz}
一根长为$l$的直导体以垂直于自身和均匀磁场$B$的速度$u$运动时，沿导体感应出**动生电动势**$e = Blu$。若它载有电流$i$，则受到垂直于自身与$\mathbf B$的力$f = Bli$。当电流沿电动势方向流动时，力阻碍运动，电功率与机械功率相等：

$$
ei = (Blu)\,i = (Bli)\,u = fu.
$$ {#eq-ei-fu}
:::

::: proof
随导体运动的电荷$q$所受的磁力为$q\mathbf u\times\mathbf B$，它沿导体作用，大小为$quB$；沿长度积分，单位电荷所做的功为$e = Blu$。电流元所受的力为$i\,\mathrm d\mathbf l\times\mathbf B$；对整根导体，$\abs{\mathbf f} = Bli$。取$\mathbf u = u\hat{\mathbf x}$，$\mathbf B = B\hat{\mathbf z}$：则$\mathbf u\times\mathbf B = -uB\hat{\mathbf y}$，所以电动势驱动电流沿$-\hat{\mathbf y}$方向流动。沿该方向的电流$i$受力$i(-l\hat{\mathbf y})\times B\hat{\mathbf z} = -Bli\,\hat{\mathbf x}$，与$\mathbf u$相反（楞次定律）。两种功率都等于$Blui$。
:::

[[#eq-ei-fu]]是机电转换最简短的表述：**把速度转换为电压的同一个$Bl$，也把电流转换为力。**若外部电源迫使$i$逆着电动势流动，力就反向并驱动导体：装置成为电动机。若外力驱动导体，电动势驱动电流流入负载，它就是发电机。每一种电机都能两者兼做。

::: example 直线直流电机 {#ex-linear-machine}
一根长$l = 0.5\,\mathrm m$的导体棒在$B = 0.8\,\mathrm T$的磁场中沿两根导轨无摩擦滑动。一个$12\,\mathrm V$电池经总电阻$0.1\,\mathrm\Omega$接在两根导轨之间。(a) 求起动电流与起动力，以及空载速度。(b) 一个$20\,\mathrm N$的负载力阻碍运动。求稳态速度、电流以及功率平衡。
::: solution
(a) 静止时$e = 0$，所以$i = 12/0.1 = 120\,\mathrm A$，$f = Bli = 0.4\times120 = 48\,\mathrm N$。棒加速；随着$u$上升，$e = Blu$与电池电压相对抗，电流下降。空载时它稳定在$i = 0$处，所以$Blu = 12$，$u_0 = 12/0.4 = 30\,\mathrm{m/s}$。

(b) 稳态时磁力与负载平衡：$Bli = 20$，所以$i = 50\,\mathrm A$。于是$e = 12 - 50\times0.1 = 7\,\mathrm V$，$u = e/(Bl) = 17.5\,\mathrm{m/s}$。功率：电池提供$12\times50 = 600\,\mathrm W$；电阻耗散$50^2\times0.1 = 250\,\mathrm W$；转换的功率为$ei = 7\times50 = 350\,\mathrm W = fu = 20\times17.5$。效率为$e/V = 58\,\%$，随着速度接近空载速度而趋向$100\,\%$。这台小电机已经表现出直流电动机的所有特点：与转速成正比的反电动势、与电流成正比的转矩，以及随负载线性下降的转速。
:::
:::

## 动态：作为整体的机电系统

耦合场把两组微分方程联系起来。对一个质量为$m$、由刚度为$k$的弹簧和阻尼系数为$b$的阻尼器约束、经电阻为$R$的绕组由电源$v$驱动的柱塞，

$$
v = Ri + \frac{\mathrm d\lambda(i, x)}{\mathrm dt},\qquad m\frac{\mathrm d^2x}{\mathrm dt^2} = f_{\text{fld}}(i, x) - k(x - x_0) - b\frac{\mathrm dx}{\mathrm dt}.
$$ {#eq-dynamics}

这些方程是非线性的，因为力依赖于$i^2$和$1/x^2$；它们表现出一种典型现象。在电流恒定的继电器中，随着气隙闭合，磁吸力的增长快于弹簧恢复力的增长，所以越过某一点后衔铁会猛然闭合：这就是**吸合**。一旦闭合，保持它所需的电流就小得多，而释放时的电流也低于吸合时的电流——这是机械结构中固有的一种滞回。

::: widget phaseplane
f: y
g: -a/x^2 + (1 - x) - 0.6*y
x: 0.15, 1.4
y: -1.5, 1.5
sliders: a=0.1:0:0.25:0.005
points: 1.2,0; 0.9,0
caption: 电流恒定时继电器衔铁的相图，采用归一化单位：$x$为气隙（仅有弹簧时它会停在$x = 1$），$y$为其速度。磁吸力为$a/x^2$，其中$a\propto i^2$。$a$较小时有两个平衡点：$x = 1$附近的一个稳定平衡点，以及更靠里的一个鞍点；从鞍点分界线内侧出发的轨线被吸合。把$a$增大到超过$4/27 \approx 0.148$：两个平衡点合并并消失，每条轨线都趋向$x \to 0$。这就是吸合电流。
:::

图中的阈值由静力平衡$a/x^2 = 1 - x$求得，它仅当$a \le \max_x x^2(1 - x) = 4/27$（在$x = 2/3$处）时有解。在物理单位下，同样的论证表明：若力按$1/x^2$变化，带线性弹簧的继电器在气隙闭合到其弹簧静止值的三分之二时总会吸合。

::: history
迈克尔·法拉第（Michael Faraday）于1821年9月演示了连续的电磁旋转：一根载流导线在一杯水银中绕着磁铁旋转。威廉·斯特金（William Sturgeon）于1825年制成第一个电磁铁——一个涂了清漆、绕着裸线的马蹄形铁块；约瑟夫·亨利（Joseph Henry）用丝绸使导线绝缘并绕上多层，于1831年制成了能提起一吨多重物的磁铁。詹姆斯·克拉克·麦克斯韦（James Clerk Maxwell）的《电磁通论》（*Treatise on Electricity and Magnetism*，1873）用磁应力给出了力的一般表达式。本章所用的、以磁能与磁共能方法系统处理机电装置的方法，由麻省理工学院的戴维·怀特（David White）与赫伯特·伍德森（Herbert Woodson）在《机电能量转换》（*Electromechanical Energy Conversion*，1959）中，以及赫伯特·伍德森与詹姆斯·梅尔彻（James Melcher）在《机电动力学》（*Electromechanical Dynamics*，1968）中系统阐述，其基础是20世纪50年代初电路理论中引入的共能概念。
:::

## 后续内容

磁能与磁共能是本课程其余部分中每一个力与转矩计算的工具。在[[electric-machines/dc-machines]]中，[[#thm-double]]的互感转矩在换向器使夹角保持为$90^\circ$的情况下，给出与磁通乘以电流成正比的转矩，而[[#thm-lorentz]]的动生电动势给出反电动势。在[[electric-machines/rotating-magnetic-fields]]中，我们用产生旋转磁场的分布式多相绕组代替单个线圈，使[[#thm-average-torque]]的条件能以平稳的转矩得到满足。磁阻转矩将在凸极同步电机以及[[electric-machines/special-machines]]中的步进电动机与开关磁阻电动机中再次出现。执行器、扬声器与MEMS器件用同样的方程[[#eq-dynamics]]分析，在工作点附近线性化后，采用[[control-systems]]的方法。

::: summary
- 无损机电装置的耦合场满足$\mathrm dW_{\text{fld}} = i\,\mathrm d\lambda - f\,\mathrm dx$；其能量是状态函数。
- 由磁能求力：在$\lambda$不变时$f = -\partial W_{\text{fld}}(\lambda, x)/\partial x$；由磁共能$W' = \int\lambda\,\mathrm di$求力：在$i$不变时$f = +\partial W'(i, x)/\partial x$。转矩同理，用$\theta$代替。
- 对线性系统，$f = \tfrac12i^2\,\mathrm dL/\mathrm dx$：装置朝使其电感增大的方向运动。铁表面单位面积所受的吸力为$B^2/(2\mu_0)$。
- 单个线圈中的凸极转子产生磁阻转矩$-L_2i^2\sin2\theta$；通交流时，它只在同步转速下才有非零平均值。
- 有两个绕组时，$T = \tfrac12i_1^2L_{11}' + \tfrac12i_2^2L_{22}' + i_1i_2L_{12}'$；互感转矩仅当$\omega_m = \omega_1 \pm \omega_2$时才有非零平均值，这是同步电机、感应电机与直流电机背后的条件。
- 对磁场中的导体，$e = Blu$、$f = Bli$，所以$ei = fu$：同一机理既构成电动机也构成发电机。
:::

## 习题

::: exercise 磁压强 {level=1 check="1.5^2/(2*4*pi*1e-7)"}
求承载$1.5\,\mathrm T$法向磁通密度的铁表面上的磁压强（以帕斯卡计）。
::: solution
$p = B^2/(2\mu_0) = 2.25/(2\times4\pi\times10^{-7}) = 8.95\times10^5\,\mathrm{Pa}$，约$9$个大气压。
:::
:::

::: exercise 由dL/dx求力 {level=1 check="0.5*3^2*0.2"}
一个螺线管执行器的电感随柱塞移入以$0.2\,\mathrm{H/m}$的速率增大。求$3\,\mathrm A$时柱塞所受的力（以牛顿计，铁为线性）。
::: solution
$f = \tfrac12i^2\,\mathrm dL/\mathrm dx = \tfrac12\times9\times0.2 = 0.9\,\mathrm N$，指向内侧。
:::
:::

::: exercise 动生电动势 {level=1 check="1.2*0.3*15"}
一根长$0.3\,\mathrm m$的导体以$15\,\mathrm{m/s}$的速度垂直于$1.2\,\mathrm T$的磁场运动。求感应电动势（以伏计）。
::: solution
$e = Blu = 1.2\times0.3\times15 = 5.4\,\mathrm V$。
:::
:::

::: exercise 饱和装置的磁能与磁共能 {level=2 check="1.6*ln(cosh(2))"}
一个处于固定位置的装置有$\lambda(i) = 0.8\tanh(i/2)\,\mathrm{Wb}$。求它在$i = 4\,\mathrm A$时的磁共能（以焦耳计）。
::: hint
$\int\tanh(i/2)\,\mathrm di = 2\ln\cosh(i/2)$。
:::
::: solution
$W' = \int_0^4 0.8\tanh(i/2)\,\mathrm di = 1.6\ln\cosh2 = 1.6\times1.325 = 2.12\,\mathrm J$。磁链为$0.8\tanh2 = 0.771\,\mathrm{Wb}$，所以$i\lambda = 3.08\,\mathrm J$，磁能为$W = 3.08 - 2.12 = 0.96\,\mathrm J$，不到磁共能的一半：饱和使两者差别很大。
:::
:::

::: exercise 某一角度下的磁阻转矩 {level=2 check="0.075*25*sin(pi/3)"}
对[[#ex-reluctance-motor]]中的转子，求通$5\,\mathrm A$直流、$\theta = 30^\circ$时转矩的大小（以N·m计）。它朝哪个方向作用？
::: solution
$T = -L_2i^2\sin2\theta = -0.075\times25\times\sin60^\circ = -1.62\,\mathrm{N\,m}$。大小为$1.62\,\mathrm{N\,m}$；负号表示它的作用是减小$\theta$，趋向对齐。
:::
:::

::: exercise 作发电机运行的直线电机 {level=2 check="(0.4*40-12)/0.1"}
[[#ex-linear-machine]]中的棒现在由外力以恒定的$40\,\mathrm{m/s}$推动。求流入电池的电流（以安计）、所需的外力以及充电效率。
::: solution
$e = Blu = 0.4\times40 = 16\,\mathrm V$，所以有$i = (16 - 12)/0.1 = 40\,\mathrm A$流入电池。磁力以$Bli = 16\,\mathrm N$阻碍运动，所以推力必须为$16\,\mathrm N$，提供$16\times40 = 640\,\mathrm W$。电池接收$12\times40 = 480\,\mathrm W$，电阻耗散$160\,\mathrm W$；效率为$75\,\%$。速度超过$30\,\mathrm{m/s}$的空载速度后，电动机就变成了发电机。
:::
:::

::: exercise 用磁链表示力 {level=2}
对[[#ex-electromagnet]]中的电磁铁，利用$\lambda$保持不变的[[#thm-force-energy]]，证明力可以写成$f = -\lambda^2/(\mu_0N^2A)$，与$g$无关。解释为什么磁通不变时的力不依赖于气隙，而电流不变时的力按$1/g^2$变化。
::: solution
$W = \lambda^2/(2L) = \lambda^2\,2g/(2\mu_0N^2A) = \lambda^2g/(\mu_0N^2A)$，所以$f = -\partial W/\partial g = -\lambda^2/(\mu_0N^2A)$。由$\lambda = NBA$，这就是$-B^2A/\mu_0$：力只取决于气隙中的磁通密度，即取决于磁压强。磁通不变时，气隙变化不改变气隙中的$B$，所以力也不变。电流不变时，$B = \mu_0Ni/(2g)$随气隙闭合而增大，所以力按$1/g^2$增长。在给定状态下两者给出相同的值；它们的区别在于状态如何随$g$演变。
:::
:::

::: exercise 在给定磁通下饱和不改变力 {level=3}
一个电磁铁有总长$2g$、面积$A$的两个气隙，铁磁路会饱和，使得$i(\lambda, g) = \dfrac{2g}{\mu_0N^2A}\lambda + c\lambda^3$，其中三次项代表铁（与$g$无关）。(a) 求$W_{\text{fld}}(\lambda, g)$与力。(b) 取$N = 500$、$A = 10\,\mathrm{cm^2}$、$g = 1\,\mathrm{mm}$、$c = 20\,\mathrm{A/Wb^3}$，求$i = 2\,\mathrm A$时的$\lambda$与力，并与[[#ex-electromagnet]]的线性结果$314\,\mathrm N$比较。
::: hint
对 (b)，用二分法或几步牛顿法求解关于$\lambda$的三次方程。
:::
::: solution
(a) $W = \int_0^\lambda i\,\mathrm d\lambda' = \dfrac{g\lambda^2}{\mu_0N^2A} + \dfrac{c\lambda^4}{4}$，所以$f = -\partial W/\partial g = -\lambda^2/(\mu_0N^2A)$：与$g$无关的铁项没有贡献。在给定磁通下，力就是仅由气隙产生的力。

(b) 线性系数为$2\times10^{-3}/(4\pi\times10^{-7}\times250\,000\times10^{-3}) = 6.366\,\mathrm{A/Wb}$。求解$6.366\lambda + 20\lambda^3 = 2$。仅有线性项时会得到$\lambda = 0.314\,\mathrm{Wb}$；试$\lambda = 0.26$得$1.655 + 0.352 = 2.007$，稍大，二分法收敛到$\lambda = 0.2594\,\mathrm{Wb}$（气隙用$1.651\,\mathrm A$，铁用$0.349\,\mathrm A$）。力为$-\lambda^2/(\mu_0N^2A) = -0.0672/0.000314 = -214\,\mathrm N$，而线性铁时为$314\,\mathrm N$。饱和减小力，是通过减小给定电流所能产生的磁通，而不是通过改变给定磁通下的力。
:::
:::

::: exercise 继电器的吸合 {level=3}
一个继电器衔铁由刚度$k = 200\,\mathrm{N/m}$的弹簧保持打开，弹簧的静止位置对应气隙$x_0 = 2\,\mathrm{mm}$。线圈电感为$L(x) = \beta/x$，$\beta = 4\times10^{-5}\,\mathrm{H\,m}$（气隙磁阻占主导；$x$为气隙）。(a) 证明电流不变时的磁力为$\beta i^2/(2x^2)$，方向为使气隙闭合。(b) 求吸合电流，即衔铁从$x_0$处静止开始闭合所需的最小电流。(c) 若闭合后的衔铁靠在一个$0.1\,\mathrm{mm}$的非磁性垫片上，抵住一个硬止挡，弹簧必须克服它才能重新打开，求保持电流。
::: hint
对 (b)，平衡要求$\beta i^2/(2x^2) = k(x_0 - x)$。当它无解时发生吸合；求$x^2(x_0 - x)$的最大值。
:::
::: solution
(a) $f = \tfrac12i^2\,\mathrm dL/\mathrm dx = -\beta i^2/(2x^2)$，为负：它使气隙闭合。

(b) 平衡点满足$\beta i^2/2 = kx^2(x_0 - x)$。右边在$x = 2x_0/3$处最大，等于$4kx_0^3/27 = 4\times200\times8\times10^{-9}/27 = 2.37\times10^{-7}\,\mathrm{N\,m^2}$。当$\beta i^2/2$超过它时发生吸合：$i^2 = 2\times2.37\times10^{-7}/(4\times10^{-5}) = 1.185\times10^{-2}$，$i = 0.109\,\mathrm A$。

(c) 在$x = 0.1\,\mathrm{mm}$处闭合时，弹簧力为$k(x_0 - x) = 200\times1.9\times10^{-3} = 0.38\,\mathrm N$。只要$\beta i^2/(2x^2) \ge 0.38$，衔铁就保持闭合：$i^2 \ge 2\times0.38\times10^{-8}/(4\times10^{-5}) = 1.9\times10^{-4}$，$i \ge 13.8\,\mathrm{mA}$。释放电流约为吸合电流的八分之一，这就是继电器线圈常常用较大的吸合电流驱动、再用低得多的保持电流以节省功率的原因。
:::
:::
