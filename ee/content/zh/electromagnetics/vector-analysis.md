两个端子之间的电压是一个数。产生这个电压的电场却不是：在空间的每一点，它都有大小和方向，而且两者都随位置变化。同轴电缆周围的电场沿径向向外，并按$1/\rho$减弱；输电线周围的磁场环绕导体；波导内部的两种场形成沿波导重复的图样。要描述这样的场，要计算一个曲面内有多少电荷、场沿一条路径做了多少功，或者场在一点处“散开”或“旋转”得有多快，我们就需要矢量分析的语言。

其中的大部分数学你在多元微积分中已经见过：参见数学图谱中的[曲线积分](/a/maths/lesson.php?c=multivariable&l=line-integrals)、[曲面积分](/a/maths/lesson.php?c=multivariable&l=surface-integrals)以及[斯托克斯定理与高斯定理](/a/maths/lesson.php?c=multivariable&l=stokes-divergence)。本章汇集电磁学所需的内容，并补充大多数微积分课程一笔带过的部分：在**圆柱**坐标系和**球**坐标系中运算——在这两种坐标系中，单位矢量的方向随点而变，而大多数真实的几何结构（导线、电缆、球体、天线）在其中都变得简单。最后我们讲两个积分定理，它们把麦克斯韦方程组的积分形式转化为微分形式；还要讲亥姆霍兹定理，它告诉我们为什么散度和旋度恰恰是关于一个场需要知道的东西。

## 矢量、分量与坐标系

**标量场**给每一点指定一个数，例如电位$V(x,y,z)$或导体的温度。**矢量场**给每一点指定一个矢量，例如以伏特每米为单位的电场强度$\mathbf E(x,y,z)$。我们用粗体表示矢量，用带下标的$\mathbf a$表示单位矢量，下标指明方向（这是 Hayt 与 Buck 的记号），并把$\mathbf A$的大小记作$\abs{\mathbf A}$或简记为$A$。

### 直角坐标系

在直角坐标系中，一点记为$(x, y, z)$，一个矢量为

$$
\mathbf A = A_x\mathbf a_x + A_y\mathbf a_y + A_z\mathbf a_z ,
$$

其中$\mathbf a_x$、$\mathbf a_y$、$\mathbf a_z$是构成右手系的固定单位矢量：$\mathbf a_x\times\mathbf a_y = \mathbf a_z$。**点积**$\mathbf A\cdot\mathbf B = A_xB_x + A_yB_y + A_zB_z = AB\cos\theta_{AB}$把一个矢量投影到另一个矢量上；**叉积**$\mathbf A\times\mathbf B$的大小为$AB\sin\theta_{AB}$，并垂直于两者，方向由右手定则给出。电磁学用点积计算功和通量，用叉积计算电流所受的力以及功率流的方向。

从点$P_1$到点$P_2$的矢量是**距离矢量**$\mathbf R_{12} = \mathbf r_2 - \mathbf r_1$，其中$\mathbf r$是从原点出发的**位置矢量**。库仑定律和毕奥-萨伐尔定律都用这样一个矢量来书写：从源点指向场点。

::: example 距离矢量及其单位矢量 {#ex-distance}
求从$P_1(1, 2, 3)$到$P_2(4, -2, 3)$的矢量、它的长度，以及沿其方向的单位矢量。坐标以米为单位。
::: solution
$$
\mathbf R_{12} = (4-1)\mathbf a_x + (-2-2)\mathbf a_y + (3-3)\mathbf a_z = 3\mathbf a_x - 4\mathbf a_y\ \mathrm{m}.
$$

其长度为$R_{12} = \sqrt{3^2 + 4^2} = 5\,\mathrm m$，单位矢量为$\mathbf a_{R} = \mathbf R_{12}/R_{12} = 0.6\,\mathbf a_x - 0.8\,\mathbf a_y$。单位矢量是无量纲的；米这个单位留在长度上。
:::
:::

### 圆柱坐标系

一点用$(\rho, \phi, z)$描述：到$z$轴的距离$\rho \ge 0$，从$x$轴转向$y$轴量度的角$\phi$，以及高度$z$。于是

$$
x = \rho\cos\phi,\quad y = \rho\sin\phi,\quad z = z; \qquad \rho = \sqrt{x^2+y^2},\quad \phi = \operatorname{atan2}(y, x).
$$ {#eq-cyl}

单位矢量$\mathbf a_\rho$（背离轴线）、$\mathbf a_\phi$（指向$\phi$增大的方向，与绕轴的圆相切）和$\mathbf a_z$两两垂直并构成右手系，$\mathbf a_\rho\times\mathbf a_\phi = \mathbf a_z$。但是**$\mathbf a_\rho$和$\mathbf a_\phi$依赖于$\phi$**：

$$
\mathbf a_\rho = \cos\phi\,\mathbf a_x + \sin\phi\,\mathbf a_y, \qquad \mathbf a_\phi = -\sin\phi\,\mathbf a_x + \cos\phi\,\mathbf a_y .
$$ {#eq-cyl-unit}

要求一个以直角坐标形式给出的矢量的圆柱分量，就做投影：$A_\rho = \mathbf A\cdot\mathbf a_\rho = A_x\cos\phi + A_y\sin\phi$，$A_\phi = \mathbf A\cdot\mathbf a_\phi = -A_x\sin\phi + A_y\cos\phi$。

### 球坐标系

一点记为$(r, \theta, \phi)$：到原点的距离$r$，从$z$轴正向量起的**极角**$\theta$（$0 \le \theta \le \pi$），以及与前面相同的方位角$\phi$：

$$
x = r\sin\theta\cos\phi,\quad y = r\sin\theta\sin\phi,\quad z = r\cos\theta .
$$ {#eq-sph}

单位矢量$\mathbf a_r$（沿径向向外）、$\mathbf a_\theta$（指向$\theta$增大的方向，在北极位于$z$轴上的地球仪上即“向南”）和$\mathbf a_\phi$（向东）构成右手系，$\mathbf a_r\times\mathbf a_\theta = \mathbf a_\phi$，而且三者都随位置变化：

$$
\begin{aligned}
\mathbf a_r &= \sin\theta\cos\phi\,\mathbf a_x + \sin\theta\sin\phi\,\mathbf a_y + \cos\theta\,\mathbf a_z,\\
\mathbf a_\theta &= \cos\theta\cos\phi\,\mathbf a_x + \cos\theta\sin\phi\,\mathbf a_y - \sin\theta\,\mathbf a_z .
\end{aligned}
$$

::: example 点与矢量的坐标变换 {#ex-convert}
在点$P(x=-2, y=6, z=3)$处，把$P$用圆柱坐标和球坐标表示，并求$\mathbf A = y\,\mathbf a_x + (x+z)\,\mathbf a_y$的圆柱分量。
::: solution
**点。**$\rho = \sqrt{(-2)^2 + 6^2} = \sqrt{40} = 6.325$。该点位于$xy$平面的第二象限，所以$\phi = \operatorname{atan2}(6, -2) = 108.43^\circ$。（计算器给出的$\arctan(6/-2) = -71.57^\circ$落在错误的象限：一定要检查。）在球坐标中，$r = \sqrt{4 + 36 + 9} = 7$，$\theta = \arccos(3/7) = 64.62^\circ$，$\phi$相同。

**矢量。**在$P$处，$A_x = y = 6$，$A_y = x + z = 1$。由$\cos\phi = -2/\sqrt{40} = -0.3162$和$\sin\phi = 6/\sqrt{40} = 0.9487$，

$$
\begin{aligned}
A_\rho &= A_x\cos\phi + A_y\sin\phi = 6(-0.3162) + 1(0.9487) = -0.949,\\
A_\phi &= -A_x\sin\phi + A_y\cos\phi = -6(0.9487) + 1(-0.3162) = -6.008 .
\end{aligned}
$$

所以在$P$处$\mathbf A = -0.949\,\mathbf a_\rho - 6.008\,\mathbf a_\phi$。作为检验，两者的大小一致：$\sqrt{6^2+1^2} = 6.083 = \sqrt{0.949^2 + 6.008^2}$。
:::
:::

::: warning 会移动的单位矢量
由于$\mathbf a_\rho$、$\mathbf a_r$、$\mathbf a_\theta$和$\mathbf a_\phi$的方向随点而变，你**不能**把位于不同点的矢量的圆柱分量或球分量直接相加，也不能把这些单位矢量提到积分号外面。例如，带电圆环在其中心处的电场是圆环上每一点贡献$\propto -\mathbf a_\rho$的积分；把“$-\mathbf a_\rho$”当作常矢量来积分会得到非零的结果，而真正的答案是零。在对位置的积分中，应先用[[#eq-cyl-unit]]把单位矢量化成直角坐标形式。
:::

## 微分元与积分

电磁学中的每一个积分都由三种微元构成：沿路径的线元$\mathrm d\mathbf l$，带有方向（即其法向）的面元$\mathrm d\mathbf S$，以及体积元$\mathrm dv$。

::: definition 度量系数与微分元 {#def-elements}
当一个坐标有一个小变化而其他坐标固定时，点移动的距离等于坐标的变化量乘以一个**度量系数**（拉梅系数）$h$：

| 坐标系 | 坐标 | $h_1,\ h_2,\ h_3$ | $\mathrm d\mathbf l$ | $\mathrm dv$ |
|---|---|---|---|---|
| 直角坐标系 | $x, y, z$ | $1,\ 1,\ 1$ | $\mathrm dx\,\mathbf a_x + \mathrm dy\,\mathbf a_y + \mathrm dz\,\mathbf a_z$ | $\mathrm dx\,\mathrm dy\,\mathrm dz$ |
| 圆柱坐标系 | $\rho, \phi, z$ | $1,\ \rho,\ 1$ | $\mathrm d\rho\,\mathbf a_\rho + \rho\,\mathrm d\phi\,\mathbf a_\phi + \mathrm dz\,\mathbf a_z$ | $\rho\,\mathrm d\rho\,\mathrm d\phi\,\mathrm dz$ |
| 球坐标系 | $r, \theta, \phi$ | $1,\ r,\ r\sin\theta$ | $\mathrm dr\,\mathbf a_r + r\,\mathrm d\theta\,\mathbf a_\theta + r\sin\theta\,\mathrm d\phi\,\mathbf a_\phi$ | $r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\phi$ |

坐标面上的面元等于位于该面内的两个线元之积，方向沿第三个单位矢量：例如在圆柱面$\rho = $常数上，$\mathrm d\mathbf S = \rho\,\mathrm d\phi\,\mathrm dz\,\mathbf a_\rho$；在球面$r = $常数上，$\mathrm d\mathbf S = r^2\sin\theta\,\mathrm d\theta\,\mathrm d\phi\,\mathbf a_r$。
:::

角坐标是无量纲的，因此正是度量系数$\rho$、$r$和$r\sin\theta$把角度增量变成长度。出现因子$\sin\theta$，是因为极角为$\theta$的纬线圆的半径是$r\sin\theta$。作为检验，在球体上对$\mathrm dv$积分得到$\int_0^{2\pi}\!\int_0^\pi\!\int_0^a r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\phi = \tfrac{4}{3}\pi a^3$，在半径为$a$、长为$L$的圆柱面上对$\mathrm dS$积分得到$2\pi aL$。

::: definition 曲线积分、曲面积分与体积分 {#def-integrals}
对矢量场$\mathbf F$和路径$C$，**曲线积分**$\int_C \mathbf F\cdot\mathrm d\mathbf l$把$\mathbf F$沿$C$的切向分量累加起来；对闭合路径，它就是**环量**$\oint_C\mathbf F\cdot\mathrm d\mathbf l$。对曲面$S$，$\mathbf F$穿过$S$的**通量**是$\int_S\mathbf F\cdot\mathrm d\mathbf S$，它累加法向分量；对闭合曲面，$\mathrm d\mathbf S$指向外侧。对标量密度$f$，**体积分**$\int_V f\,\mathrm dv$把$f$在整个$V$中累加起来。
:::

从物理上看，$-\int \mathbf E\cdot\mathrm d\mathbf l$是电位差（克服电场对单位电荷所做的功），由安培环路定律，$\oint\mathbf H\cdot\mathrm d\mathbf l$是电流，由高斯定律，$\oint \mathbf D\cdot\mathrm d\mathbf S$是所包围的电荷，而$\int\rho_v\,\mathrm dv$是总电荷。积分形式的每一个麦克斯韦方程（[[electromagnetics/maxwells-equations]]）都是关于这些积分之一的陈述。

::: example 沿两条路径的功 {#ex-line}
对$\mathbf F = xy\,\mathbf a_x - 2x\,\mathbf a_y$，计算从$(0,0,0)$到$(1,1,0)$的$\int\mathbf F\cdot\mathrm d\mathbf l$：(a) 沿直线$y = x$；(b) 沿抛物线$y = x^2$。
::: solution
在$xy$平面内，$\mathbf F\cdot\mathrm d\mathbf l = xy\,\mathrm dx - 2x\,\mathrm dy$。

(a) 在$y = x$上，$\mathrm dy = \mathrm dx$，所以积分为$\int_0^1 (x^2 - 2x)\,\mathrm dx = \tfrac13 - 1 = -\tfrac23$。

(b) 在$y = x^2$上，$\mathrm dy = 2x\,\mathrm dx$，所以积分为$\int_0^1 (x^3 - 4x^2)\,\mathrm dx = \tfrac14 - \tfrac43 = -\tfrac{13}{12}$。

两个结果不同，所以这个$\mathbf F$不是任何标量的梯度：无法为它定义“电位差”。我们将看到，这种情况恰好在其旋度不为零时发生；这里$(\nabla\times\mathbf F)_z = \partial F_y/\partial x - \partial F_x/\partial y = -2 - x \neq 0$。静电场的积分结果总是与路径无关。
:::
:::

## 梯度、散度与旋度

三个微分算子描述场的局部变化。它们都由算子$\nabla$（读作“del”或“哈密顿算子”）构成，在直角坐标系中$\nabla = \mathbf a_x\,\partial/\partial x + \mathbf a_y\,\partial/\partial y + \mathbf a_z\,\partial/\partial z$。在其他坐标系中，这些算子最好用其物理意义来**定义**，这样得到的公式在任何坐标系中都成立。

::: definition 梯度 {#def-gradient}
标量场$V$的**梯度**$\nabla V$是这样一个矢量场：它在任一方向$\mathbf a_l$上的分量等于$V$沿该方向随距离的变化率，即$\mathrm dV = \nabla V\cdot\mathrm d\mathbf l$。它指向增长最快的方向，大小等于该变化率。在三种坐标系中，

$$
\begin{aligned}
\nabla V &= \frac{\partial V}{\partial x}\mathbf a_x + \frac{\partial V}{\partial y}\mathbf a_y + \frac{\partial V}{\partial z}\mathbf a_z
= \frac{\partial V}{\partial\rho}\mathbf a_\rho + \frac{1}{\rho}\frac{\partial V}{\partial\phi}\mathbf a_\phi + \frac{\partial V}{\partial z}\mathbf a_z\\
&= \frac{\partial V}{\partial r}\mathbf a_r + \frac{1}{r}\frac{\partial V}{\partial\theta}\mathbf a_\theta + \frac{1}{r\sin\theta}\frac{\partial V}{\partial\phi}\mathbf a_\phi .
\end{aligned}
$$ {#eq-grad}
:::

[[#def-elements]]中的度量系数出现在分母上：$\phi$变化$\mathrm d\phi$时点移动$\rho\,\mathrm d\phi$，因此每米的变化率是$(1/\rho)\,\partial V/\partial\phi$。梯度垂直于曲面$V = $常数。在静电学中$\mathbf E = -\nabla V$：电场指向“下坡”，从高电位指向低电位，并与等位面正交。

::: widget contour
f: 1/sqrt((x-1)^2 + y^2 + 0.05) - 1/sqrt((x+1)^2 + y^2 + 0.05)
x: -3, 3
y: -2.5, 2.5
levels: 18
gradient: true
point: 0.3, 0.8
caption: 一个正电荷与一个负电荷的等位线（略作平滑，使图像保持有限）。拖动该点：梯度箭头总是垂直于经过该点的等值线，并在等值线密集处最长。电场就是这个箭头的反方向。打开梯度场，可以看到熟悉的偶极子图样。
:::

::: definition 散度 {#def-divergence}
矢量场$\mathbf A$在一点处的**散度**，是包围该点的一个小闭合曲面上的向外通量与体积之比在体积缩小到零时的极限：

$$
\nabla\cdot\mathbf A = \lim_{\Delta v\to 0}\frac{\oint_S\mathbf A\cdot\mathrm d\mathbf S}{\Delta v}.
$$ {#eq-div-def}

在一个小坐标体元上计算这个极限，得到

$$
\begin{aligned}
\nabla\cdot\mathbf A &= \frac{\partial A_x}{\partial x} + \frac{\partial A_y}{\partial y} + \frac{\partial A_z}{\partial z}
= \frac{1}{\rho}\frac{\partial(\rho A_\rho)}{\partial\rho} + \frac{1}{\rho}\frac{\partial A_\phi}{\partial\phi} + \frac{\partial A_z}{\partial z}\\
&= \frac{1}{r^2}\frac{\partial(r^2A_r)}{\partial r} + \frac{1}{r\sin\theta}\frac{\partial(\sin\theta\,A_\theta)}{\partial\theta} + \frac{1}{r\sin\theta}\frac{\partial A_\phi}{\partial\phi}.
\end{aligned}
$$ {#eq-div}
:::

::: proof
我们推导圆柱坐标形式；其他形式可同样得到。取小体积$\rho_0 \le \rho \le \rho_0 + \Delta\rho$，$\phi_0\le\phi\le\phi_0+\Delta\phi$，$z_0\le z\le z_0+\Delta z$，其体积为$\Delta v \approx \rho_0\,\Delta\rho\,\Delta\phi\,\Delta z$。法向为$\mathbf a_\rho$的两个面的面积为$\rho\,\Delta\phi\,\Delta z$，分别在$\rho_0+\Delta\rho$和$\rho_0$处取值，所以它们的净向外通量为

$$
\bigl[\rho A_\rho\bigr]_{\rho_0+\Delta\rho}\Delta\phi\,\Delta z - \bigl[\rho A_\rho\bigr]_{\rho_0}\Delta\phi\,\Delta z \approx \frac{\partial(\rho A_\rho)}{\partial\rho}\Delta\rho\,\Delta\phi\,\Delta z .
$$

面积本身随$\rho$增大，这就是为什么被求导的是$\rho A_\rho$而不是$A_\rho$。法向为$\mathbf a_\phi$的两个面面积相等，都是$\Delta\rho\,\Delta z$，贡献$(\partial A_\phi/\partial\phi)\,\Delta\phi\,\Delta\rho\,\Delta z$；法向为$\mathbf a_z$的两个面面积为$\rho_0\Delta\rho\,\Delta\phi$，贡献$(\partial A_z/\partial z)\,\Delta z\,\rho_0\Delta\rho\,\Delta\phi$。把总和除以$\Delta v$并令体元收缩，就得到[[#eq-div]]中间的那个表达式。
:::

正的散度意味着场线从该点散开：那里有一个**源**。微分形式的高斯定律$\nabla\cdot\mathbf D = \rho_v$表明电通量的源是电荷；$\nabla\cdot\mathbf B = 0$则表明磁通量根本没有源。

::: definition 旋度 {#def-curl}
$\mathbf A$的**旋度**是这样一个矢量：它沿单位法向$\mathbf a_n$的分量，等于绕垂直于$\mathbf a_n$的小回路的环量与面积之比（从$\mathbf a_n$的箭头一端看去沿逆时针方向绕行）：

$$
(\nabla\times\mathbf A)\cdot\mathbf a_n = \lim_{\Delta S\to0}\frac{\oint_C\mathbf A\cdot\mathrm d\mathbf l}{\Delta S}.
$$ {#eq-curl-def}

在直角坐标系和圆柱坐标系中，

$$
\begin{aligned}
\nabla\times\mathbf A &= \left(\frac{\partial A_z}{\partial y} - \frac{\partial A_y}{\partial z}\right)\mathbf a_x + \left(\frac{\partial A_x}{\partial z} - \frac{\partial A_z}{\partial x}\right)\mathbf a_y + \left(\frac{\partial A_y}{\partial x} - \frac{\partial A_x}{\partial y}\right)\mathbf a_z\\
&= \left(\frac{1}{\rho}\frac{\partial A_z}{\partial\phi} - \frac{\partial A_\phi}{\partial z}\right)\mathbf a_\rho + \left(\frac{\partial A_\rho}{\partial z} - \frac{\partial A_z}{\partial\rho}\right)\mathbf a_\phi + \frac{1}{\rho}\left(\frac{\partial(\rho A_\phi)}{\partial\rho} - \frac{\partial A_\rho}{\partial\phi}\right)\mathbf a_z ,
\end{aligned}
$$ {#eq-curl}

在球坐标系中，

$$
\nabla\times\mathbf A = \frac{1}{r\sin\theta}\left(\frac{\partial(\sin\theta\,A_\phi)}{\partial\theta} - \frac{\partial A_\theta}{\partial\phi}\right)\mathbf a_r + \frac{1}{r}\left(\frac{1}{\sin\theta}\frac{\partial A_r}{\partial\phi} - \frac{\partial(rA_\phi)}{\partial r}\right)\mathbf a_\theta + \frac{1}{r}\left(\frac{\partial(rA_\theta)}{\partial r} - \frac{\partial A_r}{\partial\theta}\right)\mathbf a_\phi .
$$
:::

旋度度量局部的旋转：在速度场为$\mathbf A$的流体中放一个小桨轮；若$\nabla\times\mathbf A\neq\mathbf 0$，它就会绕旋度的轴线转动，角速度为旋度大小的一半。微分形式的安培环路定律$\nabla\times\mathbf H = \mathbf J$表明磁场环绕着电流密度旋转；静电学中的$\nabla\times\mathbf E = \mathbf 0$则表明静电场从不旋转。

::: widget vectorfield
P: -y + a*x
Q: x + a*y
x: -3, 3
y: -3, 3
shade: curl
streamlines: true
sliders: a=0:-1:1:0.1
caption: 场$(-y + ax)\,\mathbf a_x + (x + ay)\,\mathbf a_y$。它的旋度为$2\,\mathbf a_z$，散度为$2a$，两者都是均匀的。在着色设为旋度时改变$a$：旋转不变，但流线从圆张开成螺线。把着色切换为散度，颜色就随$a$变化，而旋度的颜色保持不变。散度和旋度是彼此独立的两类信息。
:::

::: example 圆柱坐标系中的散度与旋度 {#ex-div-curl}
对$\rho > 0$，求 (a) $\mathbf A = \rho\,\mathbf a_\phi$和 (b) $\mathbf H = \dfrac{k}{\rho}\,\mathbf a_\phi$的散度与旋度，其中$k$为常数。
::: solution
两个场都只有一个仅依赖于$\rho$的$\phi$分量。在[[#eq-div]]中，$\phi$项为$(1/\rho)\,\partial A_\phi/\partial\phi = 0$，所以两者的散度都为零：场线是没有源的闭合圆。

对旋度，[[#eq-curl]]中只有$z$分量保留下来：

(a) $(\nabla\times\mathbf A)_z = \dfrac1\rho\dfrac{\partial(\rho\cdot\rho)}{\partial\rho} = \dfrac{2\rho}{\rho} = 2$，所以$\nabla\times\mathbf A = 2\,\mathbf a_z$。这是刚体转动：转盘的速度场。

(b) $(\nabla\times\mathbf H)_z = \dfrac1\rho\dfrac{\partial(\rho\cdot k/\rho)}{\partial\rho} = \dfrac1\rho\dfrac{\partial k}{\partial\rho} = 0$。这个场在环绕，但它的旋度除了在轴线上（那里公式没有定义）以外处处为零。这就是直导线外部的磁场（[[electromagnetics/magnetostatics]]）：驱动它的电流全都在轴线上，放在导线外任何地方的桨轮都不会转动，因为其内侧较快的流动恰好被其外侧较长的路径所抵消。
:::
:::

::: quiz
球坐标系中的一个场为$\mathbf D = \dfrac{Q}{4\pi r^2}\,\mathbf a_r$，$r > 0$。那里的$\nabla\cdot\mathbf D$是多少？
- [ ] $-\dfrac{Q}{2\pi r^3}$，即$D_r$对$r$的导数
- [x] $0$
- [ ] $\dfrac{Q}{4\pi r^2}$
- [ ] 不转换到直角坐标就无法求出。
::: solution
由[[#eq-div]]，$\nabla\cdot\mathbf D = \dfrac{1}{r^2}\dfrac{\partial}{\partial r}\left(r^2\cdot\dfrac{Q}{4\pi r^2}\right) = \dfrac{1}{r^2}\dfrac{\partial}{\partial r}\dfrac{Q}{4\pi} = 0$。点电荷的场在离开电荷处没有源：按$1/r^2$的减弱恰好被球面面积按$r^2$的增长所补偿。像第一个选项那样忘掉$r^2$因子，是计算球坐标散度时最常见的错误。
:::
:::

### 拉普拉斯算子与二阶恒等式

接连施加两个算子，就得到场论中的二阶算子。最重要的是标量的**拉普拉斯算子**$\nabla^2V = \nabla\cdot\nabla V$：

$$
\nabla^2V = \frac{\partial^2V}{\partial x^2} + \frac{\partial^2V}{\partial y^2} + \frac{\partial^2V}{\partial z^2}
= \frac{1}{\rho}\frac{\partial}{\partial\rho}\left(\rho\frac{\partial V}{\partial\rho}\right) + \frac{1}{\rho^2}\frac{\partial^2V}{\partial\phi^2} + \frac{\partial^2V}{\partial z^2},
$$ {#eq-laplacian}

在球坐标系中为

$$
\nabla^2V = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial V}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial V}{\partial\theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^2V}{\partial\phi^2}.
$$

它是泊松方程与拉普拉斯方程（[[electromagnetics/boundary-value-problems]]）以及波动方程（[[electromagnetics/plane-waves]]）中的算子。

::: theorem 两个零恒等式 {#thm-null}
对任何具有连续二阶导数的标量场$V$和矢量场$\mathbf A$，

$$
\nabla\times(\nabla V) = \mathbf 0, \qquad \nabla\cdot(\nabla\times\mathbf A) = 0 .
$$
:::

::: proof
在直角坐标系中，$\nabla\times\nabla V$的$z$分量为$\partial^2V/\partial x\,\partial y - \partial^2V/\partial y\,\partial x = 0$，这是由于混合偏导数相等；其他分量同理。类似地，$\nabla\cdot(\nabla\times\mathbf A)$展开后是六个两两相消的二阶导数。两个恒等式都是关于矢量而不是关于坐标的陈述，因此在每个坐标系中都成立。
:::

这两个恒等式有直接的物理推论。旋度为零的场可以写成梯度，这就是静电场具有标量电位$\mathbf E = -\nabla V$的原因。散度为零的场可以写成旋度，这就是磁场具有矢量磁位$\mathbf B = \nabla\times\mathbf A$的原因。我们还会用到矢量拉普拉斯算子，它在任何坐标系中定义为$\nabla^2\mathbf A = \nabla(\nabla\cdot\mathbf A) - \nabla\times\nabla\times\mathbf A$；在直角坐标系中——而且**只有**在那里——它就是对每个分量施加标量拉普拉斯算子。

## 散度定理与斯托克斯定理

[[#eq-div-def]]和[[#eq-curl-def]]把散度和旋度描述为“单位体积”的通量和“单位面积”的环量。把许多小块加起来，就得到支撑整个场论的两个积分定理。

::: theorem 散度定理（高斯定理） {#thm-divergence}
设$V$是由具有外法向的闭合曲面$S$所包围的体积，$\mathbf A$在整个$V$中具有连续的一阶导数。则

$$
\oint_S\mathbf A\cdot\mathrm d\mathbf S = \int_V\nabla\cdot\mathbf A\,\mathrm dv .
$$ {#eq-divthm}
:::

::: proof
把$V$分成大量小单元。对每个单元，[[#eq-div-def]]给出其向外通量近似为$(\nabla\cdot\mathbf A)\,\Delta v$。对所有单元求和。在每一个内部面上，相邻的两个单元看到同样的通量但符号相反，因为它们的外法向相反，所以所有内部贡献都相互抵消，只剩下穿过外表面$S$的通量。在单元趋于无穷小的极限下，$(\nabla\cdot\mathbf A)\,\Delta v$之和就成为体积分。严格的证明见[数学图谱](/a/maths/lesson.php?c=multivariable&l=stokes-divergence)。
:::

::: theorem 斯托克斯定理 {#thm-stokes}
设$S$是以闭合路径$C$为边界的开放曲面，$C$的方向与$S$的法向按右手定则相联系，$\mathbf A$在$S$上具有连续的一阶导数。则

$$
\oint_C\mathbf A\cdot\mathrm d\mathbf l = \int_S(\nabla\times\mathbf A)\cdot\mathrm d\mathbf S .
$$ {#eq-stokes}
:::

::: proof
把$S$分成小面片。由[[#eq-curl-def]]，绕每个面片的环量近似为$(\nabla\times\mathbf A)\cdot\Delta\mathbf S$。把所有面片的环量相加时，每条内部边都沿相反方向走过两次而相互抵消，只剩下绕外边界$C$的环量。
:::

斯托克斯定理中的曲面可以是张在$C$上的任何曲面：一个平的圆盘，或者从它鼓出来的一个肥皂泡。答案必须相同，而这之所以自洽，仅仅是因为旋度穿过闭合曲面的通量为零：由[[#thm-divergence]]，它等于$\int\nabla\cdot(\nabla\times\mathbf A)\,\mathrm dv$，而由[[#thm-null]]这为零。当麦克斯韦发现安培环路定律需要位移电流时（[[electromagnetics/maxwells-equations]]），这个自洽性检验还会再次出现。

::: quiz
闭合路径$C$是一个杯子的杯口。你计算$\int_S(\nabla\times\mathbf A)\cdot\mathrm d\mathbf S$两次：一次在张于杯口的平圆盘上，一次在杯子本身的弯曲表面上，法向都与$C$的方向一致地选取。若$\mathbf A$处处光滑，两个结果相比如何？
- [x] 相等，因为两者都等于$\oint_C\mathbf A\cdot\mathrm d\mathbf l$。
- [ ] 杯子给出的更大，因为它的面积更大。
- [ ] 大小相等、符号相反，因为法向指向不同。
- [ ] 除非$\nabla\times\mathbf A$是均匀的，否则两者无关。
::: solution
斯托克斯定理说每个曲面积分都等于绕公共边界的环量，所以两者相等。等价地，圆盘和杯子合起来构成一个闭合曲面（圆盘的法向取反），由散度定理和$\nabla\cdot\nabla\times\mathbf A = 0$，旋度穿过任何闭合曲面的向外通量为零。面积无关紧要：由杯口决定的是旋度的通量，而不是面积。
:::
:::

::: example 在圆柱上验证散度定理 {#ex-divthm}
设$\mathbf A = \rho^2\,\mathbf a_\rho + z\,\mathbf a_z$。对闭合圆柱$\rho\le2$，$0\le z\le3$计算[[#eq-divthm]]的两边。
::: solution
**体积分一侧。**$\nabla\cdot\mathbf A = \dfrac1\rho\dfrac{\partial(\rho^3)}{\partial\rho} + \dfrac{\partial z}{\partial z} = 3\rho + 1$，所以

$$
\int_V\nabla\cdot\mathbf A\,\mathrm dv = \int_0^3\!\!\int_0^{2\pi}\!\!\int_0^2(3\rho+1)\,\rho\,\mathrm d\rho\,\mathrm d\phi\,\mathrm dz = 3\cdot2\pi\left[\rho^3 + \frac{\rho^2}{2}\right]_0^2 = 6\pi(8 + 2) = 60\pi .
$$

**曲面积分一侧。**分三部分：

- 侧面$\rho = 2$：$\mathrm d\mathbf S = 2\,\mathrm d\phi\,\mathrm dz\,\mathbf a_\rho$，$A_\rho = 4$，给出$4\times(2\pi\cdot2\cdot3) = 48\pi$；
- 顶面$z = 3$：$\mathrm d\mathbf S = \rho\,\mathrm d\rho\,\mathrm d\phi\,\mathbf a_z$，$A_z = 3$，给出$3\times\pi\cdot2^2 = 12\pi$；
- 底面$z = 0$：外法向为$-\mathbf a_z$，但那里$A_z = 0$，给出$0$。

总和为$60\pi \approx 188.5$，与定理一致。
:::
:::

::: example 绕导线的环量 {#ex-stokes-wire}
对[[#ex-div-curl]]中的$\mathbf H = \dfrac{k}{\rho}\,\mathbf a_\phi$，求绕平面$z = 0$内的圆$\rho = a$的环量（从$+z$看去沿逆时针方向）。这与斯托克斯定理矛盾吗？
::: solution
在圆上$\mathrm d\mathbf l = a\,\mathrm d\phi\,\mathbf a_\phi$，所以

$$
\oint_C\mathbf H\cdot\mathrm d\mathbf l = \int_0^{2\pi}\frac{k}{a}\,a\,\mathrm d\phi = 2\pi k ,
$$

与$a$无关。然而对每个$\rho > 0$都有$\nabla\times\mathbf H = \mathbf 0$。这并不矛盾：以该圆为边界的圆盘包含了轴线，而$\mathbf H$在轴线上是奇异的，所以[[#thm-stokes]]的前提不成立。全部旋度都集中在轴线上。从物理上说，$\mathbf H$是线电流$I = 2\pi k$的场，正确的陈述是安培环路定律$\oint\mathbf H\cdot\mathrm d\mathbf l = I$。对于**不**包围轴线的路径，斯托克斯定理适用，环量为零。
:::
:::

::: widget vectorfield
P: -y/(x^2 + y^2 + 0.01)
Q: x/(x^2 + y^2 + 0.01)
x: -3, 3
y: -3, 3
cx: c + r*cos(t)
cy: r*sin(t)
t: 0, 2pi
sliders: c=0:-2.5:2.5:0.1; r=1:0.3:2:0.1
caption: 沿$z$轴的线电流的场，正比于$\mathbf a_\phi/\rho$，以及一条以$(c, 0)$为圆心、半径为$r$的圆形路径。图中计算了环量。只要圆包围导线，无论其大小或位置如何，环量都保持在约$2\pi$；滑动圆心$c$，直到圆不再包围原点，环量就降为零。
:::

## 场的分类：亥姆霍兹定理

现在我们有了矢量场的两种局部描述：散度（源）和旋度（涡旋）。它们够用吗？

::: theorem 亥姆霍兹定理 {#thm-helmholtz}
在无穷远处足够快地趋于零（快于$1/r$）的矢量场$\mathbf F$，由其处处的散度和旋度唯一确定。具体地说，若$\nabla\cdot\mathbf F = s$且$\nabla\times\mathbf F = \mathbf c$，则

$$
\mathbf F = -\nabla\Phi + \nabla\times\mathbf A, \qquad \Phi(\mathbf r) = \int\frac{s(\mathbf r')}{4\pi\abs{\mathbf r - \mathbf r'}}\,\mathrm dv', \qquad \mathbf A(\mathbf r) = \int\frac{\mathbf c(\mathbf r')}{4\pi\abs{\mathbf r - \mathbf r'}}\,\mathrm dv'.
$$
:::

这里不证明该定理（见 Griffiths 一书附录 B），但它的两个位函数恰好就是[[electromagnetics/electrostatics]]和[[electromagnetics/magnetostatics]]中的标量电位和矢量磁位，其中$s$是电荷密度除以$\epsilon_0$，$\mathbf c$是电流密度乘以$\mu_0$。这个定理解释了麦克斯韦方程组的形式：其中两个方程给出场的散度，两个给出场的旋度，而这就是需要知道的全部。

场分为四类：

| 类别 | $\nabla\cdot\mathbf F$ | $\nabla\times\mathbf F$ | 例子 |
|---|---|---|---|
| 无散且无旋 | $0$ | $\mathbf 0$ | 静电学中无电荷区域内的$\mathbf E$ |
| 无散、有旋 | $0$ | $\neq\mathbf 0$ | 载流导体内部的$\mathbf B$ |
| 无旋、有散 | $\neq 0$ | $\mathbf 0$ | 电荷云内部的$\mathbf E$ |
| 一般情形 | $\neq 0$ | $\neq\mathbf 0$ | 存在时变场和电荷时的$\mathbf E$ |

**无旋**（旋度为零）场也称为**保守**场：它的曲线积分只依赖于端点，并且它是某个标量的梯度。**无散**（散度为零）场，也称管形场，穿入任何闭合曲面的通量与穿出的通量一样多。

::: remark 坐标系的选择
坐标系是工具，而不是物理的一部分。应选择使边界成为坐标面、使场的分量最少的坐标系：平行板和矩形波导用直角坐标系，导线、同轴电缆和螺线管用圆柱坐标系，点源、球体和远处的天线用球坐标系。一个在错误坐标系中要写一页纸的问题，在正确的坐标系中往往只需三行。
:::

::: application 场求解器
工程师用来设计连接器、天线、电动机和印制电路互连的商用电磁求解器，从不直接处理光滑的场。有限元法把场写在四面体网格上，并逐个单元地施加本章的积分定律；时域有限差分法把$\mathbf E$和$\mathbf H$的分量存放在两套交错网格上，使每个旋度都是绕一个单元面的环量——恰好就是取有限$\Delta S$的[[#eq-curl-def]]。高斯定理和斯托克斯定理正是保证这类离散格式守恒电荷、不产生虚假源的东西。
:::

::: history
“散度”和“旋度”这两个词，以及把场当作单一矢量来处理的习惯，出现得出人意料地晚。格林（George Green）在1828年发表了把位函数的体积分与面积分联系起来的定理，奥斯特罗格拉茨基（Mikhail Ostrogradsky）在1826年给出了一般的散度定理并于1831年发表；高斯（Gauss）在其关于引力和磁学的工作中用到了特殊情形。斯托克斯定理最早由威廉·汤姆孙（William Thomson，即开尔文勋爵）在1850年致斯托克斯（George Stokes）的一封信中陈述，斯托克斯于1854年把它出成剑桥大学的一道考试题，这个定理就此得名。麦克斯韦（Maxwell）1873年的《电磁通论》（*Treatise*）仍然用分量和哈密顿（Hamilton）的四元数来书写场方程；“旋度”（curl）一词是他创造的。现代矢量记号由吉布斯（Josiah Willard Gibbs）和亥维赛（Oliver Heaviside）在19世纪80年代各自独立创立，而带有点积和叉积的算子$\nabla$通过吉布斯的讲义成为标准——这份讲义由威尔逊（Edwin Bidwell Wilson）整理，于1901年以《矢量分析》（*Vector Analysis*）为名出版。
:::

## 后续内容

本课程的每一章都使用本章的工具。在[[electromagnetics/electrostatics]]中，散度定理把高斯定律变为$\nabla\cdot\mathbf D = \rho_v$，梯度把电场与电位联系起来；在[[electromagnetics/boundary-value-problems]]中，各坐标系中的拉普拉斯算子给出可分离变量的解；在[[electromagnetics/magnetostatics]]中，斯托克斯定理把安培环路定律变为$\nabla\times\mathbf H = \mathbf J$；在[[electromagnetics/maxwells-equations]]中，两个定理把四个积分定律转化为四个微分方程，而它们的波动解充满了课程的其余部分。要从物理学家的角度看同样的内容，参见[物理图谱电动力学课程的静电学一章](/a/physics/lesson.php?c=electrodynamics&l=electrostatics)。

::: summary
- 圆柱坐标$(\rho,\phi,z)$和球坐标$(r,\theta,\phi)$与导线、电缆和球体相适应；它们的单位矢量$\mathbf a_\rho$、$\mathbf a_\phi$、$\mathbf a_r$、$\mathbf a_\theta$随位置变化，因此在积分中要先转换为直角坐标形式。
- 线元、面元和体积元带有度量系数（$\rho$、$r$、$r\sin\theta$）；例如$\mathrm dv = r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\phi$。
- 梯度给出增长最快的方向和速率，并垂直于等值面；$\mathbf E = -\nabla V$。
- 散度是单位体积的向外通量（源）；旋度是单位面积的环量（涡旋）。它们在曲线坐标系中的公式由这两个定义得出。
- $\nabla\times\nabla V = \mathbf 0$且$\nabla\cdot\nabla\times\mathbf A = 0$：无旋场有标量位，无散场有矢量位。
- 散度定理$\oint\mathbf A\cdot\mathrm d\mathbf S = \int\nabla\cdot\mathbf A\,\mathrm dv$和斯托克斯定理$\oint\mathbf A\cdot\mathrm d\mathbf l = \int(\nabla\times\mathbf A)\cdot\mathrm d\mathbf S$要求场光滑；奇异源（线电流）必须单独考虑。
- 由亥姆霍兹定理，一个场由其散度和旋度确定，这就是麦克斯韦方程组恰好规定这两者的原因。
:::

## 习题

::: exercise 两点间的距离 {level=1 check="7"}
求$A(1, 2, -1)$与$B(3, -1, 5)$之间以米为单位的距离（坐标以米为单位），以及从$A$指向$B$的单位矢量。
::: solution
$\mathbf R_{AB} = 2\,\mathbf a_x - 3\,\mathbf a_y + 6\,\mathbf a_z$，所以$R_{AB} = \sqrt{4 + 9 + 36} = 7\,\mathrm m$，$\mathbf a_{AB} = \tfrac{2}{7}\mathbf a_x - \tfrac37\mathbf a_y + \tfrac67\mathbf a_z$。
:::
:::

::: exercise 从圆柱坐标到球坐标 {level=1 check="sqrt(20)"}
一点的圆柱坐标为$\rho = 4$，$\phi = 120^\circ$，$z = -2$。求它的直角坐标及其球坐标$r$（长度单位相同）。
::: solution
$x = 4\cos120^\circ = -2$，$y = 4\sin120^\circ = 3.464$，$z = -2$。于是$r = \sqrt{\rho^2 + z^2} = \sqrt{16 + 4} = \sqrt{20} = 4.472$，$\theta = \arccos(-2/4.472) = 116.6^\circ$（在$xy$平面下方，正如$z<0$时所预期的）。
:::
:::

::: exercise 一个散度 {level=1 check="14"}
对$\mathbf A = x^2y\,\mathbf a_x + yz^2\,\mathbf a_y + xz\,\mathbf a_z$，计算$\nabla\cdot\mathbf A$在$(1, 2, 3)$处的值。
::: solution
$\nabla\cdot\mathbf A = 2xy + z^2 + x$。在$(1,2,3)$处，它等于$4 + 9 + 1 = 14$。
:::
:::

::: exercise 穿出立方体的通量 {level=2 check="3"}
求$\mathbf F = x^2\,\mathbf a_x + y^2\,\mathbf a_y + z^2\,\mathbf a_z$穿过单位立方体$0\le x,y,z\le1$表面的向外通量：(a) 用散度定理；(b) 直接计算。
::: solution
(a) $\nabla\cdot\mathbf F = 2(x + y + z)$，而$\int_0^1\!\int_0^1\!\int_0^1 2(x+y+z)\,\mathrm dx\,\mathrm dy\,\mathrm dz = 2\left(\tfrac12 + \tfrac12 + \tfrac12\right) = 3$。

(b) 在面$x = 1$上，外法向为$\mathbf a_x$，$F_x = 1$，给出通量$1$；在$x = 0$上，$F_x = 0$。$y$和$z$同理，所以总通量为$3$。
:::
:::

::: exercise 由电位求电场 {level=2 check="sqrt(12.5^2 + (100*sin(pi/3)/8)^2)"}
小电偶极子的电位为$V = 100\cos\theta/r^2$伏（$r$以米计）。求$\mathbf E = -\nabla V$及其在$r = 2\,\mathrm m$、$\theta = 60^\circ$处以$\mathrm{V/m}$为单位的大小。
::: solution
由[[#eq-grad]]的球坐标形式，

$$
E_r = -\frac{\partial V}{\partial r} = \frac{200\cos\theta}{r^3}, \qquad E_\theta = -\frac1r\frac{\partial V}{\partial\theta} = \frac{100\sin\theta}{r^3}, \qquad E_\phi = 0 .
$$

在该点，$E_r = 200(0.5)/8 = 12.5\,\mathrm{V/m}$，$E_\theta = 100(0.8660)/8 = 10.83\,\mathrm{V/m}$，所以$\abs{\mathbf E} = \sqrt{12.5^2 + 10.83^2} = 16.5\,\mathrm{V/m}$。
:::
:::

::: exercise 正方形上的斯托克斯定理 {level=2 check="2"}
计算$\mathbf F = -y^2\,\mathbf a_x + x\,\mathbf a_y$沿平面$z=0$内顶点为$(0,0)$、$(1,0)$、$(1,1)$、$(0,1)$的正方形逆时针方向的环量，分别直接计算和用斯托克斯定理计算。
::: solution
**直接计算。**底边（$y = 0$，$x: 0\to1$）：$F_x = 0$，贡献$0$。右边（$x = 1$，$y: 0\to1$）：$\int_0^1F_y\,\mathrm dy = \int_0^1 1\,\mathrm dy = 1$。顶边（$y = 1$，$x: 1\to0$）：$\int_1^0(-1)\,\mathrm dx = 1$。左边（$x=0$）：$F_y = 0$，贡献$0$。总和为$2$。

**斯托克斯定理。**$(\nabla\times\mathbf F)_z = \partial F_y/\partial x - \partial F_x/\partial y = 1 + 2y$，而$\int_0^1\!\int_0^1(1 + 2y)\,\mathrm dx\,\mathrm dy = 1 + 1 = 2$。
:::
:::

::: exercise 它是保守场吗？ {level=2}
证明$\mathbf G = 2xy\,\mathbf a_x + (x^2 + 2z)\,\mathbf a_y + 2y\,\mathbf a_z$是保守场，求满足$\mathbf G = \nabla f$的标量$f$，并沿任意路径计算从$(0,0,0)$到$(1,2,3)$的$\int\mathbf G\cdot\mathrm d\mathbf l$。
::: hint
先计算旋度；然后把$G_x$对$x$积分，再用$G_y$和$G_z$确定其中的“常数”。
:::
::: solution
$\nabla\times\mathbf G = (2 - 2)\,\mathbf a_x + (0 - 0)\,\mathbf a_y + (2x - 2x)\,\mathbf a_z = \mathbf 0$，所以$\mathbf G$是保守场。对$\partial f/\partial x = 2xy$积分得$f = x^2y + g(y,z)$；于是$\partial f/\partial y = x^2 + \partial g/\partial y = x^2 + 2z$，所以$g = 2yz + h(z)$；又$\partial f/\partial z = 2y + h'(z) = 2y$，所以$h$为常数。因此$f = x^2y + 2yz$，对每条路径，曲线积分都是$f(1,2,3) - f(0,0,0) = 2 + 12 = 14$。
:::
:::

::: exercise 球坐标系中的散度 {level=3}
利用由$r$、$r+\Delta r$、$\theta$、$\theta+\Delta\theta$、$\phi$、$\phi+\Delta\phi$围成的小体积，从定义式[[#eq-div-def]]出发推导球坐标散度的径向项$\dfrac{1}{r^2}\dfrac{\partial(r^2A_r)}{\partial r}$。
::: hint
法向为$\mathbf a_r$的面的面积为$r^2\sin\theta\,\Delta\theta\,\Delta\phi$，分别在两个半径处取值。
:::
::: solution
体积为$\Delta v \approx r^2\sin\theta\,\Delta r\,\Delta\theta\,\Delta\phi$。位于$r + \Delta r$处的外侧面面积为$(r+\Delta r)^2\sin\theta\,\Delta\theta\,\Delta\phi$，外法向为$\mathbf a_r$；位于$r$处的内侧面面积为$r^2\sin\theta\,\Delta\theta\,\Delta\phi$，外法向为$-\mathbf a_r$。它们的净通量为

$$
\bigl[r^2A_r\bigr]_{r+\Delta r}\sin\theta\,\Delta\theta\,\Delta\phi - \bigl[r^2A_r\bigr]_{r}\sin\theta\,\Delta\theta\,\Delta\phi \approx \frac{\partial(r^2A_r)}{\partial r}\,\Delta r\,\sin\theta\,\Delta\theta\,\Delta\phi .
$$

除以$\Delta v$得到$\dfrac{1}{r^2}\dfrac{\partial(r^2A_r)}{\partial r}$。导数内的因子$r^2$记录了面的面积随半径的增长；同样，$\theta$项中含有$\sin\theta\,A_\theta$，是因为$\theta$面的面积为$r\sin\theta\,\Delta r\,\Delta\phi$，它依赖于$\theta$。
:::
:::

::: exercise 点源与散度定理 {level=3 check="4*pi"}
对$\mathbf F = \mathbf a_r/r^2$，证明当$r>0$时$\nabla\cdot\mathbf F = 0$，并计算穿过半径为$a$的球面的向外通量。解释为什么这并不违背散度定理。穿过以原点为中心、边长为$10a$的立方体的通量是多少？
::: hint
看看[[#thm-divergence]]的前提，并把定理用于立方体与一个小球面之间的区域。
:::
::: solution
由[[#eq-div]]，当$r > 0$时$\nabla\cdot\mathbf F = r^{-2}\,\partial(r^2\cdot r^{-2})/\partial r = 0$。在球面上$\mathbf F\cdot\mathrm d\mathbf S = a^{-2}\cdot a^2\sin\theta\,\mathrm d\theta\,\mathrm d\phi$，所以对任何$a$，通量都是$\int_0^{2\pi}\!\int_0^\pi\sin\theta\,\mathrm d\theta\,\mathrm d\phi = 4\pi$。

定理要求$\mathbf F$在整个体积内光滑，而$\mathbf F$在$r=0$处是奇异的：它的源全部集中在那里。（用广义函数的语言，$\nabla\cdot\mathbf F = 4\pi\,\delta(\mathbf r)$。）对于立方体，把定理用于立方体与绕原点的一个小球面之间的区域，在那里$\mathbf F$光滑且无散：穿过立方体的向外通量等于穿过小球面的向外通量，所以它也是$4\pi$。这就是点电荷的高斯定律。
:::
:::

::: exercise 拉普拉斯算子 {level=2}
证明当$\rho > 0$时$V = \ln\rho$满足$\nabla^2V = 0$，当$r > 0$时$V = 1/r$满足$\nabla^2V = 0$。它们是哪些物理上的电位？
::: solution
在圆柱坐标系中$\partial V/\partial\rho = 1/\rho$，所以$\nabla^2V = \rho^{-1}\,\partial(\rho\cdot\rho^{-1})/\partial\rho = 0$。在球坐标系中$\partial V/\partial r = -1/r^2$，所以$\nabla^2V = r^{-2}\,\partial(r^2\cdot(-r^{-2}))/\partial r = 0$。除常数外，$-\ln\rho$是无限长线电荷的电位，$1/r$是点电荷的电位；两者在离开电荷处都满足拉普拉斯方程。
:::
:::
