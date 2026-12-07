静止电荷产生电场，恒定电流产生磁场，到目前为止两者各自独立。1831年，法拉第找到了二者之间的联系：穿过电路的磁通**变化**时，即使没有接电池，也会驱动电流沿电路流动。这一个发现几乎是整个电力工程的基础。每座发电厂里的每台发电机都通过让导体在磁场中运动，把机械转动变成电压；每台变压器都在互不接触的绕组之间传递能量；每台感应电动机、无线充电器、金属探测器和吉他拾音器都以同样的方式工作。感应也会带来麻烦：电源电缆附近的接地环路拾取的嗡嗡声，使变压器铁心发热的涡流，以及切断感性负载时出现的电压尖峰。

本章陈述法拉第电磁感应定律，区分它的两种机制（电路在场中运动，以及场在电路中变化），并得出最重要的工程结论：电场不再是保守场，因此使用基尔霍夫电压定律需要小心；自感和互感由磁链得出；磁场能量以密度$\tfrac12\mathbf B\cdot\mathbf H$储存在场中；磁性结构所受的力可以由这一能量通过虚功原理求出。本章建立在[[electromagnetics/magnetostatics]]的基础之上；物理视角见物理图谱中[法拉第电磁感应定律](/a/physics/lesson.php?c=magnetism&l=faraday)和[电感](/a/physics/lesson.php?c=magnetism&l=inductance)两章，耦合线圈的电路视角见[[circuits-2/magnetically-coupled-circuits]]。

## 法拉第电磁感应定律

把沿闭合路径$C$的**电动势**定义为：电荷沿该路径绕行一周时，场对单位电荷所做的功，

$$
\mathcal E = \oint_C\left(\mathbf E + \mathbf v\times\mathbf B\right)\cdot\mathrm d\mathbf l ,
$$

其中$\mathbf v$是路径元的速度（对静止电路为零）。在静电学中$\oint\mathbf E\cdot\mathrm d\mathbf l = 0$，静止电路中没有电动势；电池通过化学作用提供电动势。法拉第发现磁通也能提供电动势。

::: theorem 法拉第电磁感应定律 {#thm-faraday}
沿任何闭合路径的电动势等于穿过以该路径为边界的任意曲面的磁通变化率的负值：

$$
\mathcal E = -\frac{\mathrm d\Phi}{\mathrm dt}, \qquad \Phi = \int_S\mathbf B\cdot\mathrm d\mathbf S ,
$$ {#eq-faraday}

路径的方向与$S$的法向按右手定则相联系。对每匝都交链同一磁通的$N$匝线圈，$\mathcal E = -N\,\mathrm d\Phi/\mathrm dt = -\mathrm d\lambda/\mathrm dt$，其中$\lambda = N\Phi$为**磁链**。
:::

负号就是**楞次定律**：感应电动势所驱动的电流，其自身的磁场阻碍磁通的变化。把磁铁推入线圈，感应电流会排斥磁铁；把它拉出，感应电流会吸引它。无论哪种情况，你都要克服磁场力做功，而这个功就是输出的电能。如果是正号，一个小扰动就会无限增长，凭空创造出能量。

穿过电路的磁通可以通过两种方式变化，把它们分开处理是有益的。

### 感生（变压器）电动势：变化的场

对于时变场中的静止路径，$\mathbf v = \mathbf 0$，法拉第定律给出$\oint_C\mathbf E\cdot\mathrm d\mathbf l = -\int_S\partial\mathbf B/\partial t\cdot\mathrm d\mathbf S$。对左边应用斯托克斯定理，对每个小曲面都有

$$
\nabla\times\mathbf E = -\frac{\partial\mathbf B}{\partial t} .
$$ {#eq-faraday-point}

这是麦克斯韦方程组中的第二个方程。变化的磁场周围环绕着一个**涡旋电场**，无论那里有没有导线来承载电流。感应电场是真实的：它在电子感应加速器中加速电子，并在金属块中驱动涡流。

::: widget vectorfield
P: k*y*if(x^2 + y^2 < 1, 1, 1/(x^2 + y^2))/2
Q: -k*x*if(x^2 + y^2 < 1, 1, 1/(x^2 + y^2))/2
x: -3, 3
y: -3, 3
streamlines: true
shade: curl
sliders: k=1:-1:1:0.1
caption: 半径为$1$的长螺线管（横截面）周围的感应电场，其内部磁通密度以速率$k = \partial B_z/\partial t$变化。在内部，$E_\phi = -\tfrac12\rho\,\partial B/\partial t$；在外部，$E_\phi = -\tfrac{a^2}{2\rho}\,\partial B/\partial t$。旋度着色表明，$\nabla\times\mathbf E$只在$\mathbf B$变化之处（螺线管内部）不为零，然而电场在螺线管外部也在环绕。把$k$反向，环绕方向也随之反向，正如楞次定律所要求的。
:::

::: warning 在磁通变化之处KVL失效
存在变化的磁场时，$\oint\mathbf E\cdot\mathrm d\mathbf l\neq0$，所以两点之间的“电压”依赖于路径，基尔霍夫电压定律不再精确。电路理论之所以还能成立，是因为它把每一处变化的磁通都集中到一个电感器或变压器中，并坚持没有其他磁通交链回路。实际上，附近电流的杂散磁通会交链你所搭建的每一个回路：示波器探头的引线和它的接地夹构成一个回路，读数取决于这个回路如何布置。应使测量回路尽量小，并把去线和回线绞合在一起。
:::

### 动生电动势：运动的电路

以速度$\mathbf v$在静态场$\mathbf B$中运动的导体带着其中的自由电荷一起运动，每个电荷都受到力$Q\mathbf v\times\mathbf B$。沿闭合电路的动生电动势为

$$
\mathcal E = \oint_C(\mathbf v\times\mathbf B)\cdot\mathrm d\mathbf l .
$$ {#eq-motional}

可以证明，它等于穿过运动电路的变化磁通的$-\mathrm d\Phi/\mathrm dt$，所以[[#eq-faraday]]涵盖了两种机制。一般地，$\mathcal E = -\int_S\partial\mathbf B/\partial t\cdot\mathrm d\mathbf S + \oint(\mathbf v\times\mathbf B)\cdot\mathrm d\mathbf l$，即感生部分与动生部分之和。

::: example 滑动导体棒 {#ex-sliding-bar}
一根长$\ell = 0.2\,\mathrm m$的金属棒以$v = 5\,\mathrm{m/s}$沿两条平行导轨滑动，导轨一端接有电阻$R = 2\,\Omega$。均匀磁场$B = 0.5\,\mathrm T$垂直于导轨平面。忽略棒和导轨的电阻，求电动势、电流、维持棒运动所需的力以及功率平衡。
::: solution
穿过电路的磁通为$\Phi = B\ell x$，其中$x$是电阻到棒的距离，且$\mathrm dx/\mathrm dt = v$。所以

$$
\abs{\mathcal E} = B\ell v = (0.5)(0.2)(5) = 0.5\,\mathrm V,
$$

由[[#eq-motional]]也得到同样的结果，因为$\mathbf v\times\mathbf B$沿棒的大小为$vB$，在静止部分上为零。电流为$I = 0.5/2 = 0.25\,\mathrm A$，其方向由楞次定律决定，阻碍磁通的增加。棒中的电流受力$F = BI\ell = (0.5)(0.25)(0.2) = 0.025\,\mathrm N$，阻碍运动。要保持$v$不变，外力必须以$0.025\,\mathrm N$推动，输入机械功率$Fv = 0.125\,\mathrm W$；电阻消耗$I^2R = (0.25)^2(2) = 0.125\,\mathrm W$。磁场把机械功率转换为电功率，而自身并不做功：电动势与阻力是同一个洛伦兹力的两个方面。
:::
:::

::: example 交流发电机 {#ex-generator}
一个$N = 100$匝、面积$A = 100\,\mathrm{cm^2}$的矩形线圈，以每秒$50$转的速度绕垂直于均匀磁场$B = 0.5\,\mathrm T$的轴转动。求电动势。
::: solution
若线圈的法线与$\mathbf B$成角$\omega t$，则穿过每匝的磁通为$\Phi = BA\cos\omega t$，

$$
\mathcal E = -N\frac{\mathrm d\Phi}{\mathrm dt} = NBA\omega\sin\omega t .
$$

由$\omega = 2\pi\times50 = 314.2\,\mathrm{rad/s}$，峰值电动势为$NBA\omega = (100)(0.5)(0.01)(314.2) = 157\,\mathrm V$，即有效值$111\,\mathrm V$。匀速转动自然地产生正弦电压，这是电力系统采用交流电的原因之一。实际的发电机把线圈固定在定子上而让励磁绕组转动，这样大电流就不需要滑动接触；见[[electric-machines/synchronous-machines]]。
:::
:::

::: widget plot
f: N*B*A*w*sin(w*x); N*B*A*cos(w*x)
x: 0, 0.04
sliders: N=100:10:200:10; B=0.5:0.1:1:0.05; A=0.01:0.002:0.02:0.001; w=314.16:100:700:1
labels: \mathcal E(t)\ (\mathrm V); \lambda(t)\ (\mathrm{Wb}\ \text{匝})
caption: [[#ex-generator]]中发电机在两个周期内的电动势（时间以秒计），以及磁链$\lambda = N\Phi$（在这个尺度上它太小而看不见，除非增大$N$、$B$和$A$；其峰值为$NBA$）。电动势在磁通为零、变化最快时最大，在磁通最大时为零。提高角速度$\omega$：电动势按比例增大，这就是发电机要高速运转的原因。
:::

### 涡流

穿过一块实心金属的变化磁通会在其中感应出环流的**涡流**。涡流消耗功率，并由楞次定律，其磁场阻碍磁通的变化。在变压器铁心中，涡流将是一场灾难，所以铁心用薄的绝缘**叠片**（在$50$–$60\,\mathrm{Hz}$下通常为$0.23$–$0.35\,\mathrm{mm}$的硅钢片）或电阻率高出百万倍的铁氧体制成。对厚度为$d$、处于峰值为$B_m$、频率为$f$的正弦磁场中的叠片，单位体积的涡流损耗近似为$\sigma\pi^2f^2B_m^2d^2/6$：它随厚度的平方增长，这就是薄叠片如此有效的原因。涡流也被派上用场：电磁炉、感应炉、火车和过山车上的涡流制动器，以及金属零件的无损检测。

::: quiz
一个铜环套在一个长螺线管外，环与螺线管绕组之间有很大的空气间隙。螺线管中的电流正在增大。环中有感应电流吗？
- [ ] 没有，因为环处的磁场为零（它在螺线管外部）。
- [x] 有，因为穿过环的磁通在变化，尽管铜所在处的$\mathbf B$可以忽略。
- [ ] 只有当环接触螺线管时才有。
- [ ] 只有当环在运动时才有。
::: solution
电动势取决于穿过环的磁通，也就是螺线管内部的磁通，而这个磁通在变化。感应电场在螺线管外部环绕（见上图），并在那里驱动环中的电流。变压器的二次绕组正是这样获得能量的：通过它所感应的电场，而不是通过铜本身所在处的任何磁场。
:::
:::

## 电感

电路中的电流产生磁通，其中一部分磁通交链电路自身以及附近的任何电路。对线性材料，磁通与电流成正比。

::: definition 自感与互感 {#def-inductance}
电路的**自感**是其单位电流的磁链，

$$
L = \frac{\lambda}{I} = \frac{N\Phi}{I},
$$

以亨利为单位（$1\,\mathrm H = 1\,\mathrm{Wb/A}$）。电路1对电路2的**互感**是电路1中单位电流在电路2中产生的磁链，$M_{21} = \lambda_{21}/I_1 = N_2\Phi_{21}/I_1$。
:::

有了这些定义，法拉第定律就给出[[circuits-1/capacitors-inductors]]和[[circuits-2/magnetically-coupled-circuits]]中的电路定律$v = L\,\mathrm di/\mathrm dt$和$v_2 = M\,\mathrm di_1/\mathrm dt$。与电容一样，电感只依赖于几何结构和材料。

::: theorem 诺伊曼公式与互易性 {#thm-neumann}
对磁导率为$\mu$的线性媒质中的两个细导线回路$C_1$和$C_2$，

$$
M_{21} = M_{12} = \frac{\mu}{4\pi}\oint_{C_1}\oint_{C_2}\frac{\mathrm d\mathbf l_1\cdot\mathrm d\mathbf l_2}{R}, \qquad R = \abs{\mathbf r_2 - \mathbf r_1} .
$$ {#eq-neumann}
:::

::: proof
由斯托克斯定理和$\mathbf B = \nabla\times\mathbf A$，$C_1$中的电流$I_1$穿过$C_2$的磁通等于矢量磁位沿$C_2$的环量：$\Phi_{21} = \oint_{C_2}\mathbf A_1\cdot\mathrm d\mathbf l_2$。由[[electromagnetics/magnetostatics#eq-a]]，$\mathbf A_1 = (\mu I_1/4\pi)\oint_{C_1}\mathrm d\mathbf l_1/R$。代入并除以$I_1$，就得到这个二重积分，它对两个回路是对称的，所以$M_{21} = M_{12}$。
:::

互易性在物理上远非显而易见（大线圈中的小线圈，或者反过来，给出相同的$M$），正是它使我们能在耦合电路方程中只写一个$M$。**耦合系数**$k = M/\sqrt{L_1L_2}$满足$0\le k\le1$；电力变压器的$k$在$0.99$以上，松耦合的无线充电器为$0.1$–$0.7$。

::: algorithm 电感的计算 {#alg-inductance}
1. 假设电路中有电流$I$。
2. 求$\mathbf B$（对称性允许时用安培环路定律，否则用毕奥-萨伐尔定律或数值求解器）。
3. 求穿过每匝所围曲面的磁通$\Phi$以及磁链$\lambda$，计算磁通的每一部分交链了多少匝。
4. $L = \lambda/I$（或$M = \lambda_{21}/I_1$）。当电流分布在一个截面上时（例如在粗导线内部），改用[[#thm-magnetic-energy]]的能量法。
:::

$N$匝、长$\ell$、截面积$A$的**长螺线管**：$B = \mu NI/\ell$，每匝交链$\Phi = BA$，所以$L = \mu N^2A/\ell$。矩形截面铁心的**环形线圈**：由[[electromagnetics/magnetostatics#ex-toroid]]，$L = (\mu N^2h/2\pi)\ln(b/a)$。**同轴电缆**：两导体之间$B = \mu I/(2\pi\rho)$，穿过跨越$a < \rho < b$、长为$\ell$的矩形的磁通为$(\mu I\ell/2\pi)\ln(b/a)$，所以单位长度的**外电感**为

$$
L'_{\text{ext}} = \frac{\mu}{2\pi}\ln\frac ba .
$$ {#eq-l-coax}

导线半径为$a$、间距$D\gg a$的**双线传输线**：$L'_{\text{ext}}\approx(\mu/\pi)\ln(D/a)$。

::: example 同轴电缆的电感 {#ex-coax-l}
求[[electromagnetics/conductors-dielectrics#ex-rg58]]中电缆（$a = 0.45\,\mathrm{mm}$，$b = 1.475\,\mathrm{mm}$，非磁性）每米的外电感、其实心内导体在低频时的内电感，以及用外电感和$C' = 105.4\,\mathrm{pF/m}$计算的$\sqrt{L'/C'}$和$1/\sqrt{L'C'}$。
::: solution
由[[#eq-l-coax]]，$L'_{\text{ext}} = (2\times10^{-7})\ln(3.278) = 2.374\times10^{-7}\,\mathrm{H/m} = 0.237\,\mathrm{\mu H/m}$。电流均匀分布的圆导体的内电感为$\mu_0/(8\pi) = 0.05\,\mathrm{\mu H/m}$（见下面的习题），所以在低频时总电感约为$0.29\,\mathrm{\mu H/m}$。在射频时，电流挤到导体表面（[[electromagnetics/plane-waves]]中的趋肤效应），内电感部分消失。于是

$$
\sqrt{\frac{L'}{C'}} = \sqrt{\frac{2.374\times10^{-7}}{1.054\times10^{-10}}} = 47.5\,\Omega, \qquad \frac{1}{\sqrt{L'C'}} = 2.00\times10^8\,\mathrm{m/s} .
$$

前者接近电缆的标称特性阻抗$50\,\Omega$，后者恰好等于$c/\sqrt{\epsilon_r} = 3.00\times10^8/1.5$：我们将在[[electromagnetics/transmission-lines]]中证明，对均匀媒质中的任何双导体传输线，$L'C' = \mu\epsilon$。
:::
:::

::: example 电源电缆引起的嗡声拾取 {#ex-hum}
一根长电缆载有有效值$10\,\mathrm A$的$50\,\mathrm{Hz}$电流，其返回导体在很远处。由信号布线形成的一个$10\,\mathrm{cm}\times10\,\mathrm{cm}$的矩形回路与电缆位于同一平面内，其近边与电缆平行，相距$1\,\mathrm{cm}$。求互感和感应电动势。
::: solution
电缆的磁场为$B = \mu_0I/(2\pi\rho)$，垂直于该平面。回路的边从$\rho = d = 1\,\mathrm{cm}$延伸到$\rho = d + w = 11\,\mathrm{cm}$，长度为$h = 10\,\mathrm{cm}$，穿过它的磁通为

$$
\Phi = \int_d^{d+w}\frac{\mu_0I}{2\pi\rho}h\,\mathrm d\rho = \frac{\mu_0Ih}{2\pi}\ln\frac{d+w}{d}, \qquad M = \frac{\mu_0h}{2\pi}\ln 11 = (2\times10^{-7})(0.1)(2.398) = 4.80\times10^{-8}\,\mathrm H .
$$

感应电动势为$\omega MI = (314.2)(4.80\times10^{-8})(10) = 1.51\times10^{-4}\,\mathrm V$，即有效值$0.15\,\mathrm{mV}$。这对扬声器可以忽略，但与传声器或热电偶的$\mathrm{\mu V}$级信号相比就很大了。把信号线对绞合，可以使回路方向每半个绞距反转一次，相继的贡献相互抵消；让电缆的去线与回线靠在一起，则能减小磁场本身。
:::
:::

## 磁场能量

在电感器中建立电流需要克服感应电动势做功：电源必须提供$vi = Li\,\mathrm di/\mathrm dt$，电流从$0$上升到$I$期间输入的能量为$\int_0^ILi\,\mathrm di = \tfrac12LI^2$。与电容器一样，场论把这份能量定位在场中。

::: theorem 磁场能量 {#thm-magnetic-energy}
线性媒质中恒定电流系统的磁场中储存的能量为

$$
W_m = \frac12\int_{\text{全空间}}\mathbf B\cdot\mathbf H\,\mathrm dv = \frac12\int\mathbf J\cdot\mathbf A\,\mathrm dv ,
$$ {#eq-wm}

能量密度为$w_m = \tfrac12\mathbf B\cdot\mathbf H = B^2/(2\mu)$。对单个电路$W_m = \tfrac12LI^2$，对两个耦合电路$W_m = \tfrac12L_1I_1^2 + MI_1I_2 + \tfrac12L_2I_2^2$。
:::

::: proof
让所有电流按$\lambda\mathbf J$一起从零增大，$\lambda$从$0$到$1$。在阶段$\lambda$，矢量磁位为$\lambda\mathbf A$，感应电场$-\partial(\lambda\mathbf A)/\partial t$作用在电流$\lambda\mathbf J$上；电源必须以速率$\int\lambda\mathbf J\cdot\mathbf A\,\dot\lambda\,\mathrm dv$克服它做功。对$\lambda$积分得$\tfrac12\int\mathbf J\cdot\mathbf A\,\mathrm dv$。现在代入$\mathbf J = \nabla\times\mathbf H$，并利用$\nabla\cdot(\mathbf A\times\mathbf H) = \mathbf H\cdot\nabla\times\mathbf A - \mathbf A\cdot\nabla\times\mathbf H$：

$$
\frac12\int\mathbf A\cdot\nabla\times\mathbf H\,\mathrm dv = \frac12\int\mathbf H\cdot\mathbf B\,\mathrm dv - \frac12\oint_{S_\infty}(\mathbf A\times\mathbf H)\cdot\mathrm d\mathbf S .
$$

对有界电流，在远处$A\sim1/r$，$H\sim1/r^2$，所以当$S$退向无穷远时曲面项趋于零。对单根细导线，$\int\mathbf J\cdot\mathbf A\,\mathrm dv = I\oint\mathbf A\cdot\mathrm d\mathbf l = I\Phi = LI^2$，给出$\tfrac12LI^2$。
:::

当电流分散分布时，能量公式也是电感的最佳定义，因为此时“磁链”含义模糊：$L = 2W_m/I^2$。在铁磁材料中，$B$–$H$关系是非线性的并有磁滞，$B$变化时提供给单位体积的能量为$\int\mathbf H\cdot\mathrm d\mathbf B$；绕一个完整的循环，它等于磁滞回线的面积，以热的形式损失。

## 由能量求磁场力

磁性结构所受的力（继电器衔铁的吸力、电动机的转矩、电磁铁的吸引力）通常很难由$I\,\mathrm d\mathbf l\times\mathbf B$计算，因为磁场位于形状复杂的铁和气隙中。能量方法能直接给出这些力。

::: theorem 虚功原理 {#thm-virtual-work}
若磁系统的一部分在保持磁链不变的情况下位移$\mathrm dx$，则它在$x$方向所受的力为

$$
F_x = -\left.\frac{\partial W_m}{\partial x}\right|_{\lambda\ \text{不变}} ;
$$

若改为保持电流不变，则$F_x = +\partial W_m/\partial x\big|_{I}$。两者给出相同的力。对单个电路，$F_x = \tfrac12I^2\,\mathrm dL/\mathrm dx$。
:::

::: proof
在磁链不变时没有感应电动势，所以电源不输入能量；机械功$F_x\,\mathrm dx$必须来自储存的能量，$F_x\,\mathrm dx = -\mathrm dW_m$。在电流不变时，位移使$\lambda$改变$I\,\mathrm dL$，电源克服感应电动势输入$I\,\mathrm d\lambda = I^2\,\mathrm dL$；储存的能量$\tfrac12LI^2$增加$\tfrac12I^2\,\mathrm dL$，所以另一半$F_x\,\mathrm dx = \tfrac12I^2\,\mathrm dL = \mathrm dW_m$是机械功。两个表达式一致，因为在$\lambda$不变时$W_m = \lambda^2/(2L)$，而$-\partial(\lambda^2/2L)/\partial x = (\lambda^2/2L^2)\,\mathrm dL/\mathrm dx = \tfrac12I^2\,\mathrm dL/\mathrm dx$。
:::

把它应用于面积为$A$、磁通密度$B$（垂直于端面）穿过的两个平坦铁面之间的气隙，在磁通不变的情况下把气隙张开$\mathrm dx$，就增加了体积为$A\,\mathrm dx$、能量密度为$B^2/(2\mu_0)$的场，而铁中储存的能量可以忽略。因此两个端面以力

$$
F = \frac{B^2A}{2\mu_0}
$$ {#eq-pull}

相吸，即**磁压强**$B^2/(2\mu_0)$，在$1\,\mathrm T$时约为$400\,\mathrm{kPa}$（四个大气压）。

::: example 起重电磁铁的设计 {#ex-lifting-magnet}
一个U形电磁铁必须吸住质量为$100\,\mathrm{kg}$的钢板。它的两个磁极端面各有面积$10\,\mathrm{cm^2}$，油漆和表面粗糙度在每个端面处留下$0.5\,\mathrm{mm}$的等效气隙。忽略铁的磁阻，求所需的磁通密度和安匝数。若绕组为$500$匝，需要多大电流？
::: solution
重力为$mg = 100\times9.81 = 981\,\mathrm N$，由总面积为$A = 2\times10^{-3}\,\mathrm m^2$的两个端面分担。由[[#eq-pull]]，$B^2A/(2\mu_0) = 981\,\mathrm N$，所以

$$
B = \sqrt{\frac{2\mu_0F}{A}} = \sqrt{\frac{2(1.2566\times10^{-6})(981)}{2\times10^{-3}}} = 1.11\,\mathrm T .
$$

磁通穿过两个串联的气隙，总长度为$2g = 1\,\mathrm{mm}$。若铁的磁阻可以忽略，沿磁路应用安培环路定律给出$NI = H_{\text{gap}}\cdot2g = (B/\mu_0)(2g)$：

$$
NI = \frac{1.11\times10^{-3}}{1.2566\times10^{-6}} = 884\,\mathrm{A\text{-}turns}, \qquad I = \frac{884}{500} = 1.77\,\mathrm A .
$$

这个磁通密度低于低碳钢的饱和值（约$1.5$–$1.8\,\mathrm T$），所以设计是可行的。设计者会对吸力取二到三倍的安全系数（在电流固定时，吸力随气隙迅速下降，按$1/g^2$变化），并核算铁中的磁路，它大概还需要多$10$–$20\,\%$的安匝数。
:::
:::

::: quiz
一个电磁铁在线圈电流保持不变的情况下隔着一个小气隙吸住一块板。气隙减半。忽略铁的磁阻，吸力如何变化？
- [ ] 减半。
- [ ] 加倍。
- [x] 增大到约四倍。
- [ ] 不变，因为电流没有改变。
::: solution
忽略铁的磁阻时，$B = \mu_0NI/(2g)$，所以$g$减半使$B$加倍。吸力$B^2A/(2\mu_0)$随$B^2$变化，所以增大到四倍。正是这种对气隙的陡峭依赖，使磁扣会“啪”地吸合，也使继电器需要一根复位弹簧，其弹力大于断开位置的磁吸力，又小于闭合位置的磁吸力。
:::
:::

::: application 无线充电
Qi手机充电器是一个松耦合的变压器。充电板中的扁平螺旋线圈以大约$100$–$200\,\mathrm{kHz}$驱动，它的一部分磁通与手机中一个类似的线圈交链；两个线圈背后的铁氧体片塑造磁场并屏蔽电子电路。由于耦合系数远小于一，每个线圈都与一个电容器谐振，使大的励磁电流在谐振电路中而不是在驱动器中环流；传输的功率取决于互感，而当手机偏离中心时，互感会迅速下降。错位检测和异物检测（被涡流加热的硬币会吸收功率）都是该标准的一部分。
:::

::: history
法拉第（Michael Faraday）于1831年8月29日用绕在一个铁环上的两个线圈发现了电磁感应：接通或断开一个线圈的电路时，另一个线圈中会出现瞬时电流。几周之内，他又通过移动磁铁感应出电流，并制造了第一台发电机——一个在磁铁两极之间转动的铜盘。奥尔巴尼的亨利（Joseph Henry）大约在同一时期独立地观察到了自感和互感，电感的单位就以他的名字命名。楞次（Heinrich Lenz）于1834年提出了判断感应电流方向的定则。诺伊曼（Franz Neumann）于1845年给出了电磁感应的数学理论，包括互感公式；傅科（Léon Foucault）于1855年在转动的铜盘中演示了涡流。积分形式$\mathcal E = -\mathrm d\Phi/\mathrm dt$和场形式$\nabla\times\mathbf E = -\partial\mathbf B/\partial t$出自麦克斯韦。
:::

## 后续内容

法拉第电磁感应定律是麦克斯韦方程组中的第二个方程；在[[electromagnetics/maxwells-equations]]中，麦克斯韦给安培环路定律加上位移电流，两个旋度方程合在一起就产生了电磁波。单位长度电感和单位长度电容合成为[[electromagnetics/transmission-lines]]中的特性阻抗和波速。变压器以及电感器的磁路设计是[[electric-machines/transformers]]和[[electric-machines/magnetic-circuits]]的主题，而借助虚功原理在电能与机械能之间进行的能量转换是[[electric-machines/energy-conversion]]的基础。

::: summary
- 法拉第电磁感应定律：$\mathcal E = -\mathrm d\lambda/\mathrm dt$；负号（楞次定律）使感应电流阻碍磁通的变化。
- 点形式为$\nabla\times\mathbf E = -\partial\mathbf B/\partial t$：变化的$\mathbf B$被电场环绕，所以$\mathbf E$不再是保守场，只有把杂散磁通排除在回路之外，KVL才成立。
- 动生电动势$\oint(\mathbf v\times\mathbf B)\cdot\mathrm d\mathbf l$解释了发电机：以$\omega$转动的线圈产生$NBA\omega\sin\omega t$。
- 电感是单位电流的磁链：螺线管为$\mu N^2A/\ell$，同轴线每米为$(\mu/2\pi)\ln(b/a)$；由诺伊曼公式，互感是互易的。
- 磁场能量为$\tfrac12LI^2 = \tfrac12\int\mathbf B\cdot\mathbf H\,\mathrm dv$，密度为$B^2/(2\mu)$；每个周期的磁滞损耗等于回线面积。
- 力可以由能量通过虚功原理得出：$F = \tfrac12I^2\,\mathrm dL/\mathrm dx$，铁面之间以压强$B^2/(2\mu_0)$相吸。
:::

## 习题

::: exercise 平均电动势 {level=1 check="10"}
一个$50$匝线圈中每匝的磁通在$0.1\,\mathrm s$内均匀地变化了$0.02\,\mathrm{Wb}$。求感应电动势的大小，以伏特为单位。
::: solution
$\abs{\mathcal E} = N\,\Delta\Phi/\Delta t = 50\times0.02/0.1 = 10\,\mathrm V$。
:::
:::

::: exercise 螺线管的电感 {level=1 check="4*pi*1e-7*200^2*pi*0.01^2/0.1"}
一个空心螺线管在$10\,\mathrm{cm}$长度上绕有$200$匝，半径为$1\,\mathrm{cm}$。用长螺线管公式估算其电感，以亨利为单位。这个估算偏高还是偏低？
::: solution
$L = \mu_0N^2A/\ell = (4\pi\times10^{-7})(4\times10^4)(\pi\times10^{-4})/0.1 = 1.58\times10^{-4}\,\mathrm H = 158\,\mathrm{\mu H}$。该公式假设整个长度上都是完整的中心磁场，但磁场在两端降到一半，所以估算偏高；对长径比为$5$的情形，修正（长冈系数）约为$0.92$，给出大约$145\,\mathrm{\mu H}$。
:::
:::

::: exercise 储存的能量 {level=1 check="0.5*10e-3*3^2"}
一个$10\,\mathrm{mH}$的电感器载有$3\,\mathrm A$。它储存多少能量（以焦耳为单位）？
::: solution
$W = \tfrac12LI^2 = \tfrac12(0.01)(9) = 0.045\,\mathrm J = 45\,\mathrm{mJ}$。在$1\,\mathrm{\mu s}$内切断这个电流需要$L\,\mathrm di/\mathrm dt = 30\,\mathrm{kV}$：这就是继电器线圈两端要并联续流二极管的原因。
:::
:::

::: exercise 发电机的有效值电压 {level=2 check="100*0.5*0.01*2*pi*50/sqrt(2)"}
求[[#ex-generator]]中发电机的电动势有效值，以伏特为单位。用同样的线圈和磁场，需要每秒多少转才能产生有效值$230\,\mathrm V$？
::: solution
$E_{\text{rms}} = NBA\omega/\sqrt2 = 157.1/\sqrt2 = 111.1\,\mathrm V$。电动势与转速成正比，所以$230\,\mathrm V$需要$50\times230/111.1 = 104\,\mathrm{rev/s}$，此时频率也是$104\,\mathrm{Hz}$。实践中改为增大磁场或匝数，因为频率由电网固定。
:::
:::

::: exercise 嵌套线圈的互感 {level=2 check="4*pi*1e-7*(1000/0.5)*100*pi*0.01^2"}
一个$1000$匝、长$50\,\mathrm{cm}$的长螺线管中心附近有一个$100$匝、半径$1\,\mathrm{cm}$的同轴小线圈。求互感，以亨利为单位。
::: solution
螺线管中的电流$I_1$在小线圈处产生$B = \mu_0(N_1/\ell)I_1$，小线圈的磁链为$N_2B\pi a^2$。所以$M = \mu_0(N_1/\ell)N_2\pi a^2 = (4\pi\times10^{-7})(2000)(100)(\pi\times10^{-4}) = 7.90\times10^{-5}\,\mathrm H$。由互易性，这也是小线圈中每安培电流在螺线管中产生的磁链，而这个量很难直接计算。
:::
:::

::: exercise 双线传输线的电感 {level=2 check="4*pi*1e-7/pi*log(20)"}
求空气中导线半径$0.5\,\mathrm{mm}$、中心间距$10\,\mathrm{mm}$的双线传输线每米的外电感（以$\mathrm{H/m}$为单位），以及它与[[electromagnetics/conductors-dielectrics]]中所求电容的乘积$L'C'$。
::: solution
$L' = (\mu_0/\pi)\ln(D/a) = (4\times10^{-7})\ln20 = 1.20\times10^{-6}\,\mathrm{H/m}$。由$C' = \pi\epsilon_0/\ln(D/a)$，$L'C' = \mu_0\epsilon_0 = 1/c^2$，与尺寸无关，与同轴电缆的情形一样。
:::
:::

::: exercise 螺线管外的圆环 {level=2 check="pi*0.02^2*100"}
一个半径为$2\,\mathrm{cm}$的长螺线管内部的磁通密度以$100\,\mathrm{T/s}$的速率增大。求与它同轴、半径为$5\,\mathrm{cm}$的单匝圆环中感应的电动势（以伏特为单位），以及圆环处的感应电场。
::: solution
穿过圆环的磁通就是螺线管内部的磁通$\pi(0.02)^2B$，所以$\abs{\mathcal E} = \pi(0.02)^2(100) = 0.126\,\mathrm V$，与圆环的半径无关（只要它包围螺线管）。由对称性，$E_\phi$沿圆环均匀，所以$E = \mathcal E/(2\pi\times0.05) = 0.40\,\mathrm{V/m}$。
:::
:::

::: exercise 内电感 {level=3}
一根半径为$a$的长直圆导线载有在其截面上均匀分布的电流$I$。利用储存在导线内部的能量，证明其单位长度的内电感为$\mu_0/(8\pi)$，与半径无关。
::: hint
由[[electromagnetics/magnetostatics#ex-ampere-coax]]，导线内部$H_\phi = I\rho/(2\pi a^2)$。在长$1\,\mathrm m$的圆柱壳上积分$\tfrac12\mu_0H^2$。
:::
::: solution
导线内部单位长度的能量为

$$
W' = \int_0^a\frac12\mu_0\left(\frac{I\rho}{2\pi a^2}\right)^2 2\pi\rho\,\mathrm d\rho = \frac{\mu_0I^2}{4\pi a^4}\int_0^a\rho^3\,\mathrm d\rho = \frac{\mu_0I^2}{16\pi} .
$$

令$W' = \tfrac12L'_{\text{int}}I^2$，得$L'_{\text{int}} = \mu_0/(8\pi) = 0.05\,\mathrm{\mu H/m}$，对任何半径都成立。（若改用磁链，则需要把半径$\rho$处的磁通按其所环绕的电流比例$\rho^2/a^2$加权，结果相同但很容易出错；能量法避免了这种含混。）
:::
:::

::: exercise 柱塞所受的力 {level=3}
一个螺线管执行器的电感随柱塞位置$x$变化，在$0 < x < x_0$时$L(x) = L_0 + L_1x/x_0$，其中$L_0 = 20\,\mathrm{mH}$，$L_1 = 30\,\mathrm{mH}$，$x_0 = 2\,\mathrm{cm}$。求恒定电流$1\,\mathrm A$时柱塞所受的力，并说明它的方向。通过计算小位移的能量平衡来检验你的答案。
::: solution
由[[#thm-virtual-work]]，$F = \tfrac12I^2\,\mathrm dL/\mathrm dx = \tfrac12(1)^2(0.03/0.02) = 0.75\,\mathrm N$，沿$x$增大（电感增大）的方向：柱塞被拉入线圈。对位移$\mathrm dx = 1\,\mathrm{mm}$，$\mathrm dL = 1.5\,\mathrm{mH}$；电源提供$I^2\,\mathrm dL = 1.5\,\mathrm{mJ}$；储存的能量增加$\tfrac12I^2\,\mathrm dL = 0.75\,\mathrm{mJ}$；其余的$0.75\,\mathrm{mJ}$就是机械功$F\,\mathrm dx = 0.75\,\mathrm N\times1\,\mathrm{mm}$。
:::
:::
