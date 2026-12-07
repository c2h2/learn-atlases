附近导线中的电流一接通，罗盘磁针就会摆动。奥斯特在1820年做出的这一观察，揭示了第二种场：它不是由电荷产生的，而是由运动的电荷产生的。磁场驱动着每一台电动机和扬声器，储存着每一个电感器和变压器中的能量，在质谱仪中引导粒子束，把数据保存在硬盘上，还在MRI扫描仪中为人体成像——扫描仪的超导线圈产生$1.5$或$3\,\mathrm T$的磁场，是地磁场的数万倍。

本章讨论**恒定**电流及其产生的静磁场。其结构与静电学十分相似，始终记住这种类比是有益的：毕奥-萨伐尔定律扮演库仑定律的角色，安培环路定律扮演高斯定律的角色，矢量磁位扮演电位的角色。但两者的差异同样重要。磁场线没有起点也没有终点，所以不存在磁荷；运动电荷所受的力垂直于其速度；磁性材料，尤其是铁，使场改变数千倍，而电介质的典型影响只有几倍。这一学科的物理在物理图谱中展开（[毕奥-萨伐尔定律](/a/physics/lesson.php?c=magnetism&l=biot-savart)、[静磁学](/a/physics/lesson.php?c=electrodynamics&l=magnetostatics)）；这里我们专注于工程几何结构与数值，并使用[[electromagnetics/vector-analysis]]中的矢量工具。

## 磁场力与磁通密度

实验表明，在电流附近以速度$\mathbf v$运动的电荷$Q$所受的力与$Q$成正比，垂直于$\mathbf v$，并与$\mathbf v$垂直于某一特定方向的分量成正比。单个矢量场就能描述所有这些。

::: definition 磁通密度与洛伦兹力 {#def-b}
**磁通密度**$\mathbf B$是这样一个矢量场：以速度$\mathbf v$运动的电荷$Q$所受的力为

$$
\mathbf F = Q\left(\mathbf E + \mathbf v\times\mathbf B\right) ,
$$ {#eq-lorentz}

即**洛伦兹力**。$\mathbf B$的单位是特斯拉，$1\,\mathrm T = 1\,\mathrm{N/(A\,m)} = 1\,\mathrm{Wb/m^2}$。
:::

由于$\mathbf v\times\mathbf B$垂直于$\mathbf v$，磁场对运动电荷**不做功**：它改变运动方向，但不改变速率。因此，垂直于均匀$\mathbf B$运动的电荷做圆周运动，$QvB = mv^2/r$，所以半径为$r = mv/(QB)$，角频率$\omega_c = QB/m$（**回旋频率**）与速率无关。

导线中的电流就是运动的电荷。载有电流$I$的一段导线$\mathrm d\mathbf l$中的运动电荷满足$Q\mathbf v = I\,\mathrm d\mathbf l$，所以它所受的力为

$$
\mathrm d\mathbf F = I\,\mathrm d\mathbf l\times\mathbf B ,
$$ {#eq-force-element}

而长为$L$、处于与之垂直的均匀磁场中的直导线受力$BIL$，这是每一台电动机的原理。

典型的磁通密度：地磁场约为$25$–$65\,\mathrm{\mu T}$，视纬度而定；冰箱贴约$5\,\mathrm{mT}$；电动机气隙或变压器铁心中为$1$–$2\,\mathrm T$；钕磁铁表面约$0.5$–$1.4\,\mathrm T$；医院的MRI磁体为$1.5$–$3\,\mathrm T$。

## 毕奥-萨伐尔定律

::: theorem 毕奥-萨伐尔定律 {#thm-biot-savart}
细导线中的恒定电流$I$在点$\mathbf r$处产生的磁场强度为

$$
\mathbf H(\mathbf r) = \oint\frac{I\,\mathrm d\mathbf l'\times\mathbf a_R}{4\pi R^2}, \qquad \mathbf R = \mathbf r - \mathbf r',\quad \mathbf a_R = \frac{\mathbf R}{R},
$$ {#eq-biot-savart}

以安培每米为单位，积分沿整个闭合电路进行。在真空中$\mathbf B = \mu_0\mathbf H$，其中**真空磁导率**$\mu_0 = 4\pi\times10^{-7}\,\mathrm{H/m}$（精确到约$10^9$分之一；自2019年起它是一个测量常数）。对分布电流，$I\,\mathrm d\mathbf l'$换成$\mathbf K\,\mathrm dS'$（面电流密度$\mathbf K$，以$\mathrm{A/m}$为单位）或$\mathbf J\,\mathrm dv'$。
:::

和库仑定律一样，这条定律是实验定律。它有同样的平方反比关系，但叉积使每个电流元产生的场环绕该电流元所在的直线，而不是背离它：右手定则（拇指沿电流方向）给出环绕的方向。只有完整的电路才能承载恒定电流，所以只有沿闭合路径的积分才有直接的物理意义，尽管我们常常计算一段直线段的贡献再相加。

::: example 一段直导线 {#ex-segment}
沿$z$轴的直导线从$z = z_1$到$z = z_2$载有沿$+z$方向的电流$I$。求平面$z = 0$内到轴线距离为$\rho$的点处的$\mathbf H$。
::: solution
把场点放在$(\rho, 0, 0)$。源元为位于$(0,0,z')$的$\mathrm d\mathbf l' = \mathrm dz'\,\mathbf a_z$，$\mathbf R = \rho\,\mathbf a_\rho - z'\,\mathbf a_z$。于是$\mathrm d\mathbf l'\times\mathbf R = \rho\,\mathrm dz'\,\mathbf a_\phi$，所以

$$
\mathbf H = \frac{I}{4\pi}\int_{z_1}^{z_2}\frac{\rho\,\mathrm dz'}{(\rho^2 + z'^2)^{3/2}}\,\mathbf a_\phi = \frac{I}{4\pi\rho}\left[\frac{z'}{\sqrt{\rho^2+z'^2}}\right]_{z_1}^{z_2}\mathbf a_\phi = \frac{I}{4\pi\rho}\left(\sin\alpha_2 - \sin\alpha_1\right)\mathbf a_\phi ,
$$ {#eq-segment}

其中$\alpha_{1,2}$是从场点看两端的角度，从垂线量起（$\sin\alpha = z'/\sqrt{\rho^2+z'^2}$）。对无限长导线，$\alpha_1 = -90^\circ$，$\alpha_2 = 90^\circ$：

$$
\mathbf H = \frac{I}{2\pi\rho}\,\mathbf a_\phi .
$$ {#eq-wire}
:::
:::

::: example 正方形线圈的中心 {#ex-square}
边长$L = 10\,\mathrm{cm}$的正方形线圈载有$I = 5\,\mathrm A$。求其中心处的$\mathbf B$。
::: solution
每条边到中心的距离都是$\rho = L/2$，并在$\alpha = -45^\circ$到$+45^\circ$之间被看到。由[[#eq-segment]]，每条边贡献

$$
H_1 = \frac{I}{4\pi(L/2)}\left(\sin45^\circ + \sin45^\circ\right) = \frac{\sqrt2\,I}{2\pi L},
$$

四条边的贡献方向都相同（由右手定则，垂直于线圈）。于是$H = 4H_1 = 2\sqrt2\,I/(\pi L) = 2\sqrt2(5)/(\pi\times0.1) = 45.0\,\mathrm{A/m}$，$B = \mu_0H = 56.6\,\mathrm{\mu T}$，大约与地磁场相当。作为比较，直径$10\,\mathrm{cm}$的圆形线圈在其中心给出$I/(2a) = 50\,\mathrm{A/m}$（见下文）：正方形的拐角离得更远，给出的值略小。
:::
:::

### 圆形线圈与亥姆霍兹线圈

在载有$I$、半径为$a$的圆形线圈的轴线上，高出线圈平面$z$处，每个电流元的距离都是$\sqrt{a^2+z^2}$，并贡献一个有轴向分量的场；径向分量绕线圈一周相互抵消。结果为

$$
\mathbf H = \frac{Ia^2}{2(a^2+z^2)^{3/2}}\,\mathbf a_z ,
$$ {#eq-loop}

在中心为$I/(2a)$，在远处为$Ia^2/(2z^3) = m/(2\pi z^3)$，其中**磁偶极矩**$m = I\pi a^2$。任何形状的小线圈都有磁偶极矩$\mathbf m = IS\,\mathbf a_n$，其远场形式与[[electromagnetics/electrostatics]]中的电偶极子相同，只是把$p/\epsilon_0$换成$\mu_0m$。

::: widget plot
f: 1/(2*(1 + (x - d/2)^2)^(3/2)) + 1/(2*(1 + (x + d/2)^2)^(3/2))
x: -2, 2
y: 0, 1
sliders: d=1:0.2:2:0.05
caption: 两个半径$a = 1$、载有相同电流、相距$d$（以$a$为单位）的同轴线圈的轴向磁场，以$I/a$归一化。当$d$远大于$a$时，两线圈之间的磁场下凹；当$d$较小时，它在中心处出现峰值。恰好在$d = a$（**亥姆霍兹**间距）时曲线最平坦：在间隙中间$40\,\%$的范围内，磁场均匀到$0.2\,\%$以内。
:::

::: example 亥姆霍兹线圈的设计 {#ex-helmholtz}
亥姆霍兹线圈由两个半径为$a$、相距$a$的同轴圆形线圈组成，用于校准磁强计。设计一个$a = 10\,\mathrm{cm}$、每个线圈$N = 100$匝、在中心处产生$1\,\mathrm{mT}$的亥姆霍兹线圈。磁场的均匀程度如何？
::: solution
在中心处，每个线圈都位于$z = a/2$。由[[#eq-loop]]，考虑$N$匝，

$$
H = 2\cdot\frac{NIa^2}{2(a^2 + a^2/4)^{3/2}} = \frac{NI}{a}\left(\frac45\right)^{3/2} = 0.7155\,\frac{NI}{a} .
$$

所需电流为

$$
I = \frac{Ba}{0.7155\,\mu_0N} = \frac{(10^{-3})(0.1)}{0.7155(1.2566\times10^{-6})(100)} = 1.11\,\mathrm A .
$$

均匀性：间距$d = a$使$H$的二阶导数在中心处为零，由对称性奇数阶导数也为零，所以磁场只随到中心距离的四次方变化。对两个线圈计算[[#eq-loop]]，沿轴线偏离中心$z = 0.1a$处，磁场比中心值低$0.01\,\%$，在$z = 0.2a$处低$0.18\,\%$。校准工作中常常再加一对更大的线圈来抵消地球的$50\,\mathrm{\mu T}$，它是这个磁场的$5\,\%$。
:::
:::

## 安培环路定律

毕奥-萨伐尔积分总是可用，但往往很繁琐。对于对称的电流分布，一条积分定律——高斯定律的磁学对应——能一行就给出磁场。

::: theorem 安培环路定律 {#thm-ampere}
对恒定电流，$\mathbf H$沿任何闭合路径的环量等于该路径所包围的电流：

$$
\oint_C\mathbf H\cdot\mathrm d\mathbf l = I_{\text{enc}} = \int_S\mathbf J\cdot\mathrm d\mathbf S ,
$$ {#eq-ampere}

其中$S$是以$C$为边界的任意曲面，其方向按右手定则确定。由斯托克斯定理（[[electromagnetics/vector-analysis#thm-stokes]]），等价的点形式为

$$
\nabla\times\mathbf H = \mathbf J .
$$ {#eq-ampere-point}
:::

::: proof
对无限长直导线，场[[#eq-wire]]沿任何环绕导线一周的路径的环量为$\oint(I/2\pi\rho)\rho\,\mathrm d\phi = I$，因为只有$\mathrm d\mathbf l$的$\phi$分量有贡献，而$\phi$增加$2\pi$；对不环绕导线的路径，$\phi$回到初始值，环量为零（比较[[electromagnetics/vector-analysis#ex-stokes-wire]]）。一般情形由毕奥-萨伐尔定律得出：闭合电路$C'$的场沿路径$C$的环量等于$I$乘以$C$与$C'$相互链接的次数，这是高斯的结果（环量等于$I/4\pi$乘以$C'$所张立体角的变化，而路径每穿过电路一次，立体角就跳变$4\pi$）。从[[#eq-biot-savart]]出发的完整推导见 Griffiths 一书§5.3。
:::

与高斯定律一样，[[#eq-ampere]]总是成立，但只有当对称性告诉我们$\mathbf H$的方向、并允许我们选取一条使$\mathbf H$在其上要么相切且为常数、要么垂直的**安培回路**时，它才能给出$\mathbf H$。有用的情形是无限长导线和同轴电缆（圆形路径），无限大面电流和长螺线管（矩形路径），以及环形线圈（铁心内的圆形路径）。

::: example 粗导线与同轴电缆 {#ex-ampere-coax}
(a) 半径为$a$的长圆导体载有在其截面上均匀分布的电流$I$。求内部和外部的$\mathbf H$。(b) 一根同轴电缆的内导体（半径$a$）载有电流$I$，并经半径为$b$的薄外导体返回。求各区域中的$\mathbf H$。
::: solution
由对称性$\mathbf H = H_\phi(\rho)\,\mathbf a_\phi$；用半径为$\rho$的圆作为安培回路，在其上$\oint\mathbf H\cdot\mathrm d\mathbf l = 2\pi\rho H_\phi$。

(a) 在内部，所包围的电流为$I\rho^2/a^2$，所以$H_\phi = I\rho/(2\pi a^2)$，从轴线上的零线性增大。在外部，$I_{\text{enc}} = I$，$H_\phi = I/(2\pi\rho)$。磁场在表面处最大，为$I/(2\pi a)$。对$I = 10\,\mathrm A$和$a = 1\,\mathrm{mm}$，它是$1592\,\mathrm{A/m}$（$2.0\,\mathrm{mT}$），在半径一半处它只有一半大。

(b) 在内导体内部，同 (a)。在两导体之间，$I_{\text{enc}} = I$，$H_\phi = I/(2\pi\rho)$。在外部，$I_{\text{enc}} = I - I = 0$，所以$\mathbf H = \mathbf 0$。与电场（[[electromagnetics/electrostatics#ex-coax]]）一样，同轴电缆的磁场被限制在两导体之间。
:::
:::

::: quiz
一根长的薄壁金属管沿其长度方向载有恒定电流$I$，电流沿圆周均匀分布。管内的磁场是多少？
- [ ] $I/(2\pi\rho)$，与导线相同，因为电流仍然在某处被包围。
- [x] 零。
- [ ] 均匀且沿轴线方向。
- [ ] 在轴线上最大。
::: solution
由对称性$\mathbf H = H_\phi(\rho)\,\mathbf a_\phi$。管内半径为$\rho$的圆不包围任何电流，所以$2\pi\rho H_\phi = 0$，$\mathbf H = \mathbf 0$。（轴向磁场需要环绕的电流而非轴向电流，就像在螺线管中那样。）在外部，管的磁场与轴线上载有$I$的导线的磁场相同。
:::
:::

::: example 环形线圈 {#ex-toroid}
一个$N$匝的环形线圈均匀地绕在矩形截面的铁心上，铁心内半径为$a$，外半径为$b$，高为$h$。求铁心内的$\mathbf H$，以及磁导率为$\mu$的铁心中的总磁通。
::: solution
由对称性$\mathbf H = H_\phi(\rho)\,\mathbf a_\phi$。铁心内半径为$a < \rho < b$的圆形路径链接全部$N$匝，所以$2\pi\rho H_\phi = NI$，

$$
H_\phi = \frac{NI}{2\pi\rho} .
$$

孔内的路径（$\rho < a$）不包围电流；外部的路径（$\rho > b$）包围向上的$NI$和向下的$NI$，净值为零。所以磁场被限制在铁心中：理想的环形线圈没有外部磁场。穿过一个截面的磁通为

$$
\Phi = \int\mathbf B\cdot\mathrm d\mathbf S = \int_a^b\frac{\mu NI}{2\pi\rho}\,h\,\mathrm d\rho = \frac{\mu NIh}{2\pi}\ln\frac ba .
$$

对$N = 500$，$I = 0.2\,\mathrm A$，$a = 4\,\mathrm{cm}$，$b = 6\,\mathrm{cm}$，$h = 1\,\mathrm{cm}$，空气铁心给出$\Phi = 8.1\times10^{-8}\,\mathrm{Wb}$；$\mu_r = 2000$的铁氧体铁心给出$1.6\times10^{-4}\,\mathrm{Wb}$，前提是铁心不饱和（见下文）。这个磁通乘以$N$再除以$I$，就是[[electromagnetics/induction-inductance]]中的电感。
:::
:::

对每米$n$匝的长**螺线管**，一边在内、一边在外的矩形安培回路给出内部$H = nI$，外部（在理想的长螺线管极限下）为零。面电流为$\mathbf K$的无限大薄层在两侧给出$\mathbf H = \tfrac12\mathbf K\times\mathbf a_n$，其中$\mathbf a_n$从薄层指向场点，这是带电薄层的磁学对应。

::: widget vectorfield
P: -y/((x - 1)^2 + y^2 + 0.02) - s*y/((x + 1)^2 + y^2 + 0.02)
Q: (x - 1)/((x - 1)^2 + y^2 + 0.02) + s*(x + 1)/((x + 1)^2 + y^2 + 0.02)
x: -3, 3
y: -2.5, 2.5
streamlines: true
sliders: s=-1:-1:1:0.1
caption: 位于$x = \pm1$、垂直于纸面的两根长平行导线的磁场线，右边的导线载有流出纸面的电流，左边导线的电流是它的$s$倍。当$s = -1$（反向电流，即双线传输线）时，两根导线之间的磁场相加，外部的磁场大部分相互抵消。当$s = +1$（同向电流）时，它们在中点相互抵消，在远处场线环绕两根导线。每条场线都是闭合的：磁场线无处起始，也无处终止。
:::

::: warning 安培环路定律需要闭合电流和合适的对称性
与高斯定律一样，[[#eq-ampere]]只给出环量。对于有限长直线段、圆形线圈或短螺线管，$\mathbf H$沿任何方便的路径都不是常数，把它提到积分号外会得到错误的答案；这时要用毕奥-萨伐尔定律。还要注意右手定则：右手四指沿路径方向时，沿拇指方向的被包围电流计为正。这里的符号错误以后会传递到感应电动势的符号上。
:::

## 磁通、磁场的高斯定律与矢量磁位

穿过一个曲面的**磁通**为$\Phi = \int_S\mathbf B\cdot\mathrm d\mathbf S$，以韦伯为单位。我们画出的每一条场线都是闭合回路，这并非偶然：毕奥-萨伐尔场是一个旋度（见下文），而旋度的散度为零。

::: theorem 磁场的高斯定律 {#thm-gauss-b}
穿出任何闭合曲面的磁通为零：

$$
\oint_S\mathbf B\cdot\mathrm d\mathbf S = 0, \qquad \nabla\cdot\mathbf B = 0 .
$$ {#eq-divb}
:::

不存在磁荷（“磁单极子”）：没有任何实验发现过它。把条形磁铁切成两半，得到的是两块磁铁，各有一个北极和一个南极。由于$\mathbf B$无散，它可以写成另一个场的旋度（见[[electromagnetics/vector-analysis#thm-null]]）。

::: definition 矢量磁位 {#def-a}
**矢量磁位**$\mathbf A$（以$\mathrm{Wb/m}$为单位）是满足

$$
\mathbf B = \nabla\times\mathbf A
$$

的场。对真空中的电流，可以取

$$
\mathbf A(\mathbf r) = \int\frac{\mu_0\mathbf J(\mathbf r')}{4\pi\abs{\mathbf r - \mathbf r'}}\,\mathrm dv' \qquad\left(\text{对细导线为 } \oint\frac{\mu_0I\,\mathrm d\mathbf l'}{4\pi R}\right),
$$ {#eq-a}

它满足$\nabla\cdot\mathbf A = 0$和矢量泊松方程$\nabla^2\mathbf A = -\mu_0\mathbf J$。
:::

$\mathbf A$的每个直角坐标分量由$\mathbf J$的相应分量得到，方式与由$\rho_v$得到$V$完全相同，这就是为什么[[#eq-a]]往往比毕奥-萨伐尔定律更容易：$\mathbf A$沿电流方向。由斯托克斯定理，穿过一个线圈的磁通等于$\mathbf A$沿它的环量$\Phi = \oint\mathbf A\cdot\mathrm d\mathbf l$，这个公式在计算电感时经常用到。与$V$不同，$\mathbf A$在静态情形下并不是单位电荷的势能；它在时变场和辐射中变得不可或缺（[[rf-microwave/antennas]]）。

::: quiz
下列哪一个可能是无电流区域中的静态磁通密度？
- [ ] $\mathbf B = x\,\mathbf a_x$
- [x] $\mathbf B = y\,\mathbf a_x + x\,\mathbf a_y$
- [ ] $\mathbf B = -y\,\mathbf a_x + x\,\mathbf a_y$
- [ ] $\mathbf B = x\,\mathbf a_x + y\,\mathbf a_y$
::: solution
静磁场必须处处满足$\nabla\cdot\mathbf B = 0$，在无电流区域中还要满足$\nabla\times\mathbf B = \mathbf 0$。$x\,\mathbf a_x$和$x\,\mathbf a_x + y\,\mathbf a_y$的散度分别为$1$和$2$：它们需要磁荷。$-y\,\mathbf a_x + x\,\mathbf a_y$无散，但旋度为$2\,\mathbf a_z$，所以需要电流密度。$y\,\mathbf a_x + x\,\mathbf a_y$的散度和旋度都为零：它是四极磁铁中心附近的磁场。
:::
:::

## 电流之间的作用力

相距$d$、载有电流$I_1$和$I_2$的两根平行导线：第一根在第二根处产生$B = \mu_0I_1/(2\pi d)$，由[[#eq-force-element]]，第二根每单位长度所受的力为

$$
\frac FL = \frac{\mu_0I_1I_2}{2\pi d} ,
$$ {#eq-wire-force}

同向电流相吸，反向电流相斥。直到2019年，这个方程都是安培的定义：相距$1\,\mathrm m$、各载$1\,\mathrm A$的两根导线之间的力为$2\times10^{-7}\,\mathrm{N/m}$，这使$\mu_0 = 4\pi\times10^{-7}\,\mathrm{H/m}$精确成立。现在安培通过元电荷来定义，$\mu_0$成为测量值；它仍以优于$10^9$分之一的精度等于$4\pi\times10^{-7}$。

::: example 母线上的短路电动力 {#ex-busbar}
开关柜中相距$10\,\mathrm{cm}$的两根平行母线载有一个电路的去向电流和返回电流。正常运行时电流为$1\,\mathrm{kA}$；短路时可达$20\,\mathrm{kA}$（峰值）。求两种情况下每米的作用力。
::: solution
两电流反向，所以作用力是斥力。由[[#eq-wire-force]]，

$$
\frac FL = \frac{(4\pi\times10^{-7})I^2}{2\pi(0.1)} = 2\times10^{-6}I^2\ \mathrm{N/m} .
$$

在$1\,\mathrm{kA}$时为$2\,\mathrm{N/m}$，可以忽略。在$20\,\mathrm{kA}$时为$800\,\mathrm{N/m}$，相当于在每米母线上突然施加约$80\,\mathrm{kg}$的重量。作用力随电流的平方增长，所以开关设备要按其额定峰值耐受电流进行设计和型式试验，母线由间隔很短的绝缘支架加固。（当母线间距远大于其截面尺寸时，把母线当作细导线处理是合理的。）
:::
:::

## 磁性材料

绕原子核运动和绕自身轴自旋的电子是微小的电流环，各有一个磁偶极矩。在大多数材料中，这些磁矩相互抵消，或只对磁场作出微弱的响应；在铁、镍、钴及其合金中，它们在称为**磁畴**的区域内自发地排列一致，外加磁场可以使磁畴排列一致，从而使$\mathbf B$增大数千倍。

::: definition 磁化强度与磁导率 {#def-magnetisation}
**磁化强度**$\mathbf M$是单位体积的磁偶极矩，以$\mathrm{A/m}$为单位。物质中的磁场强度由

$$
\mathbf B = \mu_0(\mathbf H + \mathbf M)
$$

定义。在线性、各向同性的材料中，$\mathbf M = \chi_m\mathbf H$，其中$\chi_m$为**磁化率**，于是$\mathbf B = \mu_0(1+\chi_m)\mathbf H = \mu_r\mu_0\mathbf H = \mu\mathbf H$，$\mu_r$为**相对磁导率**。
:::

排列一致的偶极子等效于束缚电流密度$\mathbf J_b = \nabla\times\mathbf M$。按这种方式定义$\mathbf H$后，物质中的安培环路定律为$\nabla\times\mathbf H = \mathbf J$，其中$\mathbf J$只是**自由**电流：即绕组中我们所控制的电流。这是$\mathbf D$吸收束缚电荷这一做法的磁学对应。

材料分为三类：

- **抗磁性**（$\chi_m$很小且为负，约$-10^{-5}$）：铜、银、水、铋。磁场略有减弱。
- **顺磁性**（$\chi_m$很小且为正，$10^{-6}$至$10^{-3}$）：铝、铂、氧。
- **铁磁性**和**亚铁磁性**（$\mu_r$从约一百到超过$10^5$，强烈非线性）：铁、硅钢、镍铁合金、铁氧体。

就工程目的而言，前两类的$\mu_r = 1$。铁磁体用其**$B$–$H$曲线**描述。从退磁状态开始，$B$随$H$陡峭上升，然后随着磁畴排列一致而弯曲，材料**饱和**（硅钢约$1.6$–$2\,\mathrm T$，铁氧体$0.3$–$0.5\,\mathrm T$）。减小$H$时不会沿原曲线返回：材料在$H = 0$时保留**剩余**磁通密度$B_r$，需要反向的**矫顽场**$H_c$才能使它退磁。$H$循环变化时描出一条**磁滞回线**，其面积就是每个周期单位体积以热的形式损失的能量。**软磁**材料（变压器钢、铁氧体）的回线窄、$H_c$小；**硬磁**材料（永磁体，如$H_c$约为$10^6\,\mathrm{A/m}$的钕铁硼）的回线宽。

::: widget plot
f: m*tanh((x + c)/w); m*tanh((x - c)/w)
x: -4, 4
y: -2, 2
sliders: c=0.5:0:2:0.05; w=0.6:0.2:2:0.05; m=1.6:0.5:2:0.05
labels: H\ \text{减小}; H\ \text{增大}
caption: 磁滞回线的一个简单模型：$B$（特斯拉）随$H$（任意单位）的变化，$H$减小时描出上支，增大时描出下支。滑块$c$设定矫顽场，$w$设定陡度，$m$设定饱和磁通密度。令$c = 0$得到没有损耗的理想软磁材料；把回线加宽可以模拟永磁材料，其剩磁（与$B$轴的交点）正是使它成为磁铁的原因。
:::

### 边界条件

在两种磁介质的分界面上，把与静电学相同的两个论证（扁盒与细回路，[[electromagnetics/conductors-dielectrics#thm-bc]]）应用于[[#eq-divb]]和[[#eq-ampere]]，得到

$$
B_{n1} = B_{n2}, \qquad \mathbf a_n\times(\mathbf H_1 - \mathbf H_2) = \mathbf K ,
$$ {#eq-mag-bc}

其中$\mathbf K$是分界面上的自由面电流（通常为零，因为真实电流有有限的厚度）。当$\mathbf K = \mathbf 0$时，切向$\mathbf H$连续，场线按$\tan\theta_1/\tan\theta_2 = \mu_1/\mu_2$折射。

::: example 离开铁的场线 {#ex-iron}
在$\mu_r = 1000$的一块铁内部，表面处的磁通密度与法线成$85^\circ$角。磁场以什么角度进入空气？
::: solution
$\tan\theta_{\text{air}} = \tan\theta_{\text{iron}}\cdot\mu_{\text{air}}/\mu_{\text{iron}} = \tan85^\circ/1000 = 11.43/1000 = 0.01143$，所以$\theta_{\text{air}} = 0.65^\circ$。磁场几乎完全垂直于表面离开铁，尽管它在铁内部几乎平行于表面。这就是为什么高磁导率极靴的表面近似是一个“磁等位面”，也是为什么电动机或继电器气隙中的磁场由铁面的形状决定。
:::
:::

铁的高磁导率还能引导磁通，就像铜引导电流一样：闭合铁心几乎承载着绕组的全部磁通，这是**磁路**模型（$NI = \Phi\mathcal R$，磁阻$\mathcal R = l/(\mu A)$）的基础，该模型在[[electric-machines/magnetic-circuits]]中用于设计变压器、电感器和电机。

::: application 霍尔效应电流传感器
夹在电缆上的电流传感器必须在不断开电路的情况下测量$\oint\mathbf H\cdot\mathrm d\mathbf l = I$。一个铁氧体环把电缆的磁场集中到一个窄气隙中，由霍尔元件（一块薄半导体片，其中洛伦兹力[[#eq-lorentz]]使载流子偏转，产生与$B$成正比的电压）进行测量。由于磁环绕导体一周进行积分，读数几乎与电缆从环中何处穿过无关，这正是安培环路定律在起作用。闭环型传感器在磁环上驱动一个补偿绕组，使气隙磁场归零，因此铁氧体永远不会饱和，补偿电流就是一次电流的一个精确的、隔离的副本。
:::

::: history
奥斯特（Hans Christian Ørsted）于1820年7月宣布电流能使罗盘磁针偏转。几个月内，毕奥（Jean-Baptiste Biot）与萨伐尔（Félix Savart）测量了长直导线的磁场并发现它按$1/\rho$变化；安培（André-Marie Ampère）在1820年9月演示了载流导线之间的作用力之后，建立了电动力学的数学理论，其完整形式发表于1826年。高斯（Carl Friedrich Gauss）和韦伯（Wilhelm Weber）在19世纪30年代以绝对单位测量了地磁场。今天所用形式的环路定律$\oint\mathbf H\cdot\mathrm d\mathbf l = I$是麦克斯韦在1855—1856年写下的。外斯（Pierre Weiss）于1907年提出了铁磁性的磁畴理论，巴克豪森（Heinrich Barkhausen）于1919年在扬声器中以咔嗒声的形式探测到了单个磁畴的跳变。
:::

## 后续内容

静磁场只是图景的一半。在[[electromagnetics/induction-inductance]]中，**变化的**磁通会感应出电动势（法拉第电磁感应定律），由此得到电感、磁场能量和电机中的力；本章的磁通公式是每一次电感计算的出发点。在[[electromagnetics/maxwells-equations]]中，安培环路定律对时变场需要麦克斯韦的修正。磁路近似和实际钢材的$B$–$H$曲线是[[electric-machines/magnetic-circuits]]和[[electric-machines/transformers]]的工具。

::: summary
- 洛伦兹力$\mathbf F = Q(\mathbf E + \mathbf v\times\mathbf B)$定义了$\mathbf B$（以特斯拉为单位）；磁场力对运动电荷不做功，电流元受力$I\,\mathrm d\mathbf l\times\mathbf B$。
- 毕奥-萨伐尔定律由电流给出$\mathbf H$：长直导线周围为$I/(2\pi\rho)$，线圈中心为$I/(2a)$，其轴线上为$Ia^2/(2(a^2+z^2)^{3/2})$。
- 安培环路定律$\oint\mathbf H\cdot\mathrm d\mathbf l = I_{\text{enc}}$，即$\nabla\times\mathbf H = \mathbf J$，借助对称性给出磁场：螺线管中为$nI$，环形线圈中为$NI/(2\pi\rho)$，同轴电缆外为零。
- $\nabla\cdot\mathbf B = 0$：没有磁荷，场线闭合，并且$\mathbf B = \nabla\times\mathbf A$，矢量磁位沿电流方向。
- 同向电流相吸，单位长度的力为$\mu_0I_1I_2/(2\pi d)$；短路电动力按$I^2$增长。
- 在物质中$\mathbf B = \mu_0(\mathbf H + \mathbf M) = \mu\mathbf H$；铁磁体的$\mu_r$可达$10^5$，会饱和，并表现出磁滞。
- 在分界面上$B_n$连续，切向$\mathbf H$跳变的量等于面电流；场线几乎垂直地离开高磁导率的铁。
:::

## 习题

::: exercise 长直导线 {level=1 check="4*pi*1e-7*10/(2*pi*0.05)"}
一根长直导线载有$10\,\mathrm A$。求距离它$5\,\mathrm{cm}$处的$B$，以特斯拉为单位。
::: solution
$B = \mu_0I/(2\pi\rho) = (4\pi\times10^{-7})(10)/(2\pi\times0.05) = 4.0\times10^{-5}\,\mathrm T = 40\,\mathrm{\mu T}$，与地磁场相当：这是罗盘在电缆附近会指错方向的原因之一。
:::
:::

::: exercise 螺线管 {level=1 check="4*pi*1e-7*1000*2"}
一个长螺线管每米$1000$匝，载有$2\,\mathrm A$。求内部的$B$，以特斯拉为单位。
::: solution
$H = nI = 2000\,\mathrm{A/m}$，$B = \mu_0H = 2.51\times10^{-3}\,\mathrm T$。
:::
:::

::: exercise 导体所受的力 {level=1 check="0.3"}
一根长$0.5\,\mathrm m$、载有$3\,\mathrm A$的直导线垂直于$0.2\,\mathrm T$的均匀磁场。求它所受的力，以牛顿为单位。
::: solution
$F = BIL = (0.2)(3)(0.5) = 0.3\,\mathrm N$，同时垂直于导线和磁场。
:::
:::

::: exercise 线圈的中心 {level=2 check="4*pi*1e-7*1/(2*0.05)"}
直接从[[#eq-biot-savart]]推导圆形线圈中心处的$H = I/(2a)$，并对$a = 5\,\mathrm{cm}$、$I = 1\,\mathrm A$求$B$，以特斯拉为单位。
::: solution
每个电流元$\mathrm d\mathbf l'$都垂直于指向中心的半径$\mathbf R$，且$R = a$，所以$\abs{\mathrm d\mathbf l'\times\mathbf a_R} = \mathrm dl'$，所有贡献都沿轴线方向。因此$H = I(2\pi a)/(4\pi a^2) = I/(2a)$，$B = \mu_0I/(2a) = (4\pi\times10^{-7})/0.1 = 1.26\times10^{-5}\,\mathrm T$。
:::
:::

::: exercise 磁场中的电子 {level=2 check="sqrt(2*9.1093837e-31*1000*1.602176634e-19)/(1.602176634e-19*1e-3)"}
一个经$1\,\mathrm{kV}$加速的电子进入垂直于其速度的均匀磁场$B = 1\,\mathrm{mT}$。求其轨道半径（以米为单位）和回旋频率（以赫兹为单位）。（$m_e = 9.109\times10^{-31}\,\mathrm{kg}$。）
::: solution
其动能为$1\,\mathrm{keV} = 1.602\times10^{-16}\,\mathrm J$，所以$v = \sqrt{2E/m} = 1.876\times10^7\,\mathrm{m/s}$（这里非相对论公式的精度约为$0.2\,\%$）。于是$r = mv/(eB) = (9.109\times10^{-31})(1.876\times10^7)/(1.602\times10^{-19}\times10^{-3}) = 0.107\,\mathrm m$，$f_c = eB/(2\pi m) = 28.0\,\mathrm{MHz}$，与速率无关。
:::
:::

::: exercise 环形线圈中的磁通 {level=2 check="2000*4*pi*1e-7*500*0.2*0.01*log(1.5)/(2*pi)"}
对[[#ex-toroid]]中带铁氧体铁心（$\mu_r = 2000$）的环形线圈，验证以韦伯为单位的磁通。铁心中最大和最小的磁通密度是多少？在$0.35\,\mathrm T$时饱和的铁氧体会饱和吗？
::: solution
$\Phi = \mu NIh\ln(b/a)/(2\pi) = 2000(4\pi\times10^{-7})(500)(0.2)(0.01)(0.4055)/(2\pi) = 1.62\times10^{-4}\,\mathrm{Wb}$。$B = \mu NI/(2\pi\rho)$在内半径处最大：$2000(4\pi\times10^{-7})(100)/(2\pi\times0.04) = 1.0\,\mathrm T$，在外半径处为$0.67\,\mathrm T$。两者都超过$0.35\,\mathrm T$，所以铁心**将会**饱和，线性计算无效：实际磁通要小得多。必须把电流减小到约$0.07\,\mathrm A$以下，才能使内边缘保持在$0.35\,\mathrm T$以下。
:::
:::

::: exercise 铁与空气 {level=2}
在空气（区域1）与$\mu_r = 500$的铁（区域2）之间的平坦分界面上，空气中的磁通密度为$\mathbf B_1 = 0.5\,\mathbf a_x + 1.0\,\mathbf a_z\,\mathrm T$，$\mathbf a_z$垂直于分界面，没有面电流。求$\mathbf B_2$和$\mathbf H_2$。
::: solution
$B_n$连续：$B_{z2} = 1.0\,\mathrm T$。切向$H$连续：$H_{x1} = 0.5/\mu_0 = 3.98\times10^5\,\mathrm{A/m} = H_{x2}$，所以$B_{x2} = 500\times0.5 = 250\,\mathrm T$。这在物理上是不可能的：铁在约$2\,\mathrm T$时就饱和了。这个计算表明，紧邻线性铁的空气中若有$0.5\,\mathrm T$的切向磁场，就意味着铁内有荒谬的切向磁通；实际上铁会饱和，或者更常见的情况是，铁附近空气中的磁场几乎是法向的，其切向分量非常小。若取一个现实的空气磁场，比如$\mathbf B_1 = 0.001\,\mathbf a_x + 1.0\,\mathbf a_z\,\mathrm T$，则$\mathbf B_2 = 0.5\,\mathbf a_x + 1.0\,\mathbf a_z\,\mathrm T$，$\mathbf H_2 = \mathbf B_2/(500\mu_0) = 796\,\mathbf a_x + 1592\,\mathbf a_z\,\mathrm{A/m}$。
:::
:::

::: exercise 有限长螺线管 {level=3}
一个半径为$a$的螺线管沿$z$轴从$z_1$延伸到$z_2$，每米$n$匝，载有电流$I$。把[[#eq-loop]]对各匝积分，证明在其轴线上的点$z$处

$$
H = \frac{nI}{2}\left(\cos\theta_2 - \cos\theta_1\right),
$$

其中$\theta_1$和$\theta_2$是$+z$方向与从场点到$z_1$和$z_2$两端边缘的连线之间的夹角。对长螺线管，求一端的磁场与中心磁场之比。
::: hint
长为$\mathrm dz'$的一薄片就是一个载有$nI\,\mathrm dz'$的线圈。令$z' - z = a\cot\theta$。
:::
::: solution
位于$z'$的一薄片贡献$\mathrm dH = nI\,\mathrm dz'\,a^2/(2(a^2 + (z'-z)^2)^{3/2})$。令$z' - z = a\cot\theta$，则$\mathrm dz' = -a\csc^2\theta\,\mathrm d\theta$，$a^2 + (z'-z)^2 = a^2\csc^2\theta$，所以$\mathrm dH = -\tfrac12nI\sin\theta\,\mathrm d\theta$。当$z'$从$z_1$变到$z_2$时，$\theta$从$\theta_1$变到$\theta_2$，于是

$$
H = -\frac{nI}{2}\int_{\theta_1}^{\theta_2}\sin\theta\,\mathrm d\theta = \frac{nI}{2}\left(\cos\theta_2 - \cos\theta_1\right).
$$

在长螺线管的中心，$\theta_2\to0$，$\theta_1\to\pi$，给出$nI$。在端点$z = z_1$处，$\theta_1 = \pi/2$，$\theta_2\to0$，给出$\tfrac12nI$：长螺线管端部的磁场是中心值的一半，因为只有一侧的线匝有贡献。
:::
:::

::: exercise 均匀磁场的矢量磁位 {level=3}
证明$\mathbf A = \tfrac12\mathbf B_0\times\mathbf r$给出均匀磁场$\mathbf B_0 = B_0\,\mathbf a_z$，把它写成圆柱坐标形式，并用$\Phi = \oint\mathbf A\cdot\mathrm d\mathbf l$求穿过以轴线为中心、半径为$a$的圆的磁通。
::: solution
$\tfrac12B_0\mathbf a_z\times(x\,\mathbf a_x + y\,\mathbf a_y + z\,\mathbf a_z) = \tfrac12B_0(-y\,\mathbf a_x + x\,\mathbf a_y)$，其旋度为$\tfrac12B_0(1 + 1)\,\mathbf a_z = B_0\,\mathbf a_z$。在圆柱坐标中，$-y\,\mathbf a_x + x\,\mathbf a_y = \rho\,\mathbf a_\phi$，所以$\mathbf A = \tfrac12B_0\rho\,\mathbf a_\phi$。绕圆一周，$\oint\mathbf A\cdot\mathrm d\mathbf l = \tfrac12B_0a\cdot2\pi a = \pi a^2B_0$，即$B_0$乘以面积，理应如此。（给$\mathbf A$加上任何梯度都得到同一个$\mathbf B$；这个特定的选择满足$\nabla\cdot\mathbf A = 0$。）
:::
:::
