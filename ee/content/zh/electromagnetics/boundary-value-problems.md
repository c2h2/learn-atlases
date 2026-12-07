前两章我们从已知电荷出发求场：库仑定律对电荷积分，高斯定律利用电荷的对称性。大多数实际问题的提法却正好相反。你知道电极的**电位**，因为它们接在电源上或接地，但不知道电荷如何在电极表面上分布；这个分布本身就是答案的一部分。电路板上一条微带线的电容是多少？$20\,\mathrm{kV}$母线拐角处的电场有多强？反向偏置二极管内部的电位是多少？这些都是**边值问题**：一个区域内电位所满足的微分方程，加上区域边界上的条件。

这个微分方程就是泊松方程，它由高斯定律和$\mathbf E = -\nabla V$一行即可得出。本章推导它，证明使边值问题适定的唯一性定理，然后逐一讲解主要的求解方法：一维问题的直接积分法，矩形和圆柱几何结构的分离变量法，导体为平面或球面时的镜像法，以及有限差分法——最简单的数值方法，也是每一个商用场求解器的鼻祖。拉普拉斯方程的数学理论见数学图谱的[拉普拉斯方程](/a/maths/lesson.php?c=pde&l=laplace-equation)一章；这里的重点是电极、器件和数值。

## 泊松方程与拉普拉斯方程

线性电介质中的高斯定律为$\nabla\cdot(\epsilon\mathbf E) = \rho_v$（[[electromagnetics/conductors-dielectrics#def-polarisation]]），而静电场是电位的负梯度（[[electromagnetics/electrostatics#thm-conservative]]）。把后者代入前者，就得到关于$V$的一个标量方程。

::: theorem 泊松方程与拉普拉斯方程 {#thm-poisson}
在介电常数为$\epsilon(\mathbf r)$、自由电荷密度为$\rho_v$的区域中，静电位满足

$$
\nabla\cdot(\epsilon\nabla V) = -\rho_v .
$$

若$\epsilon$是均匀的，这就是**泊松方程**

$$
\nabla^2V = -\frac{\rho_v}{\epsilon} ,
$$ {#eq-poisson}

在无电荷的区域中它化为**拉普拉斯方程**$\nabla^2V = 0$。
:::

各坐标系中的拉普拉斯算子见[[electromagnetics/vector-analysis#eq-laplacian]]。拉普拉斯方程的解称为**调和函数**。调和函数有一个性质，它解释了调和函数的许多行为。

::: proposition 平均值性质 {#prop-mean}
若在一个区域中$\nabla^2V = 0$，则$V$在任一点的值等于$V$在以该点为中心、位于区域内的任何球面上的平均值。因此，在无电荷区域内部$V$没有局部极大值或极小值：它的最值出现在边界上。
:::

::: proof
设$\bar V(R)$是$V$在以点$P$为中心、半径为$R$的球面上的平均值，$\bar V(R) = \frac{1}{4\pi}\oint V(R,\theta,\phi)\,\mathrm d\Omega$。在积分号下求导，$\bar V'(R) = \frac1{4\pi}\oint\frac{\partial V}{\partial r}\,\mathrm d\Omega = \frac{1}{4\pi R^2}\oint\nabla V\cdot\mathrm d\mathbf S$，由散度定理它等于$\frac{1}{4\pi R^2}\int\nabla^2V\,\mathrm dv = 0$。所以$\bar V$为常数，而当$R\to0$时它趋于$V(P)$。若$V$在$P$处有严格极大值，则它在小球面上的平均值将小于$V(P)$，矛盾。
:::

一个直接的工程推论是**恩肖定理**：单靠静电力不能使电荷处于稳定平衡，因为那要求其势能$qV$在自由空间中有一个极小值。另一个推论是下面有限差分法的基础：在网格上，每个节点的电位近似等于其相邻节点的平均值。

### 唯一性

只有当边值问题的数据能确定答案时，它才有用。它们确实能。

::: theorem 唯一性定理 {#thm-uniqueness}
设$V$在由导体（或其他曲面）所包围的区域$\Omega$中满足带给定$\rho_v$的泊松方程。若在边界的每一部分上要么给定$V$（**狄利克雷**条件），要么给定法向导数$\partial V/\partial n$（**诺伊曼**条件），则解是唯一的；若只给定诺伊曼条件，则解在相差一个附加常数的意义下唯一。
:::

::: proof
设$V_1$和$V_2$都是解，令$W = V_1 - V_2$。则在$\Omega$中$\nabla^2W = 0$，并且在边界的每一部分上要么$W = 0$，要么$\partial W/\partial n = 0$。对$W\nabla W$应用散度定理，并利用$\nabla\cdot(W\nabla W) = \abs{\nabla W}^2 + W\nabla^2W$：

$$
\int_\Omega\abs{\nabla W}^2\,\mathrm dv = \oint_{\partial\Omega}W\frac{\partial W}{\partial n}\,\mathrm dS - \int_\Omega W\nabla^2W\,\mathrm dv = 0 .
$$

左边的被积函数非负，所以处处$\nabla W = \mathbf 0$，$W$为常数。只要有至少一个狄利克雷条件，这个常数就是零。
:::

唯一性正是本章每一个技巧的合法依据。无论是靠猜测、分离变量、镜像还是数值松弛，只要找到**任何一个**满足方程和边界条件的函数，它就是**那个**解。它也为法拉第笼提供了依据：在不包围电荷的闭合导体内部，$V = $常数满足拉普拉斯方程和边界条件，所以它是唯一的解，内部电场为零。

## 一维问题：直接积分

当电位只依赖于一个坐标时，拉普拉斯方程是一个常微分方程，可以积分两次；两个积分常数由两个电极的电位确定。

| 几何结构 | 方程 | 通解 |
|---|---|---|
| 平行板，$V(x)$ | $\dfrac{\mathrm d^2V}{\mathrm dx^2} = 0$ | $V = Ax + B$ |
| 同轴圆柱，$V(\rho)$ | $\dfrac1\rho\dfrac{\mathrm d}{\mathrm d\rho}\left(\rho\dfrac{\mathrm dV}{\mathrm d\rho}\right) = 0$ | $V = A\ln\rho + B$ |
| 同心球，$V(r)$ | $\dfrac1{r^2}\dfrac{\mathrm d}{\mathrm dr}\left(r^2\dfrac{\mathrm dV}{\mathrm dr}\right) = 0$ | $V = -\dfrac Ar + B$ |
| 平面$\phi = 0$与$\phi = \alpha$之间的楔形区域，$V(\phi)$ | $\dfrac{1}{\rho^2}\dfrac{\mathrm d^2V}{\mathrm d\phi^2} = 0$ | $V = A\phi + B$ |

::: example 由拉普拉斯方程求同轴电容器 {#ex-coax-laplace}
同轴线的内导体（$\rho = a$）保持在$V_0$，外导体（$\rho = b$）保持在$0$。求$V(\rho)$、$\mathbf E$、内导体上的面电荷以及单位长度的电容。
::: solution
由表得$V = A\ln\rho + B$。条件$V(b) = 0$和$V(a) = V_0$给出$B = -A\ln b$和$A\ln(a/b) = V_0$，所以

$$
V(\rho) = V_0\,\frac{\ln(b/\rho)}{\ln(b/a)}, \qquad \mathbf E = -\frac{\mathrm dV}{\mathrm d\rho}\,\mathbf a_\rho = \frac{V_0}{\rho\ln(b/a)}\,\mathbf a_\rho .
$$

在内导体上，由[[electromagnetics/conductors-dielectrics#prop-conductor]]，$\rho_s = D_n = \epsilon V_0/(a\ln(b/a))$。单位长度的电荷为$\rho_s\cdot2\pi a = 2\pi\epsilon V_0/\ln(b/a)$，所以$C' = 2\pi\epsilon/\ln(b/a)$。这就是[[electromagnetics/conductors-dielectrics]]中的结果，但这里没有事先假设电荷：我们假设了电压，让方程告诉我们电荷。
:::
:::

存在空间电荷时，泊松方程可以用同样的方式积分，电荷密度作为源项。电子学中最重要的例子是$pn$结的耗尽区。

::: example 二极管的耗尽区 {#ex-pn}
在一个单边$p^+n$硅结（$\epsilon_r = 11.7$）中，$n$侧的掺杂浓度为$N_D = 10^{22}\,\mathrm m^{-3}$（$10^{16}\,\mathrm{cm^{-3}}$）。在反向偏置下，区域$0 < x < W$中的电子被耗尽，只留下电离施主的固定电荷$\rho_v = qN_D$；重掺杂的$p^+$侧贡献的宽度可以忽略。耗尽区两端的总电位（内建电位加反向偏压）为$5\,\mathrm V$。求$V(x)$、$E(x)$、耗尽区宽度$W$和峰值电场。
::: solution
耗尽区中的泊松方程为$\mathrm d^2V/\mathrm dx^2 = -qN_D/\epsilon$。在$x = W$以外，硅是电中性且无电场的，所以$E(W) = 0$；取$V(W) = 0$。积分一次，

$$
E(x) = -\frac{\mathrm dV}{\mathrm dx} = -\frac{qN_D}{\epsilon}(W - x),
$$

这个电场在结面$x = 0$处数值最大，并线性下降到边缘处的零（它指向$-x$方向，从带正电的施主指向带负电的受主）。在$V(W) = 0$的条件下再积分一次，

$$
V(x) = \frac{qN_D}{2\epsilon}(W - x)^2, \qquad V_{\text{tot}} = V(0) = \frac{qN_DW^2}{2\epsilon} .
$$

解出宽度，

$$
W = \sqrt{\frac{2\epsilon V_{\text{tot}}}{qN_D}} = \sqrt{\frac{2(11.7)(8.854\times10^{-12})(5)}{(1.602\times10^{-19})(10^{22})}} = 8.04\times10^{-7}\,\mathrm m = 0.80\,\mathrm{\mu m},
$$

峰值电场为$\abs{E(0)} = qN_DW/\epsilon = 2V_{\text{tot}}/W = 1.24\times10^7\,\mathrm{V/m}$，即$124\,\mathrm{kV/cm}$。不到一微米上的五伏电压就产生了空气击穿强度四倍的电场；硅能承受它，但只能承受到[[semiconductor-devices/pn-junction]]中讨论的某个极限。
:::
:::

::: widget plot
f: -(1 - x)*if(x < 1, 1, 0); (1 - x)^2*if(x < 1, 1, 0)
x: -0.2, 1.4
y: -1.1, 1.1
labels: E/\lvert E_{\max}\rvert; V/V_{\text{tot}}
vlines: 0; 1
caption: 单边结中耗尽的$n$区内的电场与电位，位置以耗尽区宽度$W$为单位。均匀电荷给出线性变化的电场（一个三角形）和抛物线形的电位。电场三角形的面积$\tfrac12\abs{E_{\max}}W$等于总电位，这就是$\abs{E_{\max}} = 2V_{\text{tot}}/W$的原因。
:::

::: example 按击穿场强设计 {#ex-pn-design}
中等掺杂的硅约在$3\times10^7\,\mathrm{V/m}$时发生雪崩击穿。对[[#ex-pn]]中的单边结，在总反向电压为$50\,\mathrm V$时，要使峰值电场保持在这个值以下，施主浓度最高可以是多少？此时耗尽区有多宽？
::: solution
由该例，$\abs{E_{\max}} = qN_DW/\epsilon$，且$W = \sqrt{2\epsilon V/(qN_D)}$，所以

$$
\abs{E_{\max}} = \sqrt{\frac{2qN_DV}{\epsilon}}\quad\Longrightarrow\quad N_D \le \frac{\epsilon E_{\text{br}}^2}{2qV} = \frac{(1.036\times10^{-10})(3\times10^7)^2}{2(1.602\times10^{-19})(50)} = 5.8\times10^{21}\,\mathrm m^{-3},
$$

即$5.8\times10^{15}\,\mathrm{cm^{-3}}$。此时耗尽区宽度为$W = 2V/E_{\text{br}} = 100/(3\times10^7) = 3.3\,\mathrm{\mu m}$，所以轻掺杂层至少要这么厚。更高的额定电压需要更轻的掺杂和更厚的层：额定一千伏的功率二极管的漂移区约为$100\,\mathrm{\mu m}$量级，其额外的电阻就是达到这个额定值的代价。（实际的击穿场强依赖于掺杂；器件教材中有其表格。）
:::
:::

## 分离变量法

当电位依赖于两个或三个坐标时，拉普拉斯方程是一个偏微分方程。若边界是坐标面，我们可以寻找由各只含一个变量的函数之积构成的解。

### 直角坐标系

考虑一个沿$z$方向均匀的长矩形槽，$0 < x < a$，$0 < y < b$。两侧壁和底面接地，顶盖通过细缝与它们绝缘，保持在$V_0$。拉普拉斯方程为$\partial^2V/\partial x^2 + \partial^2V/\partial y^2 = 0$。试取$V = X(x)Y(y)$；除以$XY$，

$$
\frac{X''}{X} = -\frac{Y''}{Y} .
$$

左边只依赖于$x$，右边只依赖于$y$，所以两者都等于一个常数$-k^2$。于是$X'' + k^2X = 0$，$Y'' - k^2Y = 0$。条件$X(0) = X(a) = 0$要求$X = \sin(n\pi x/a)$，$k = n\pi/a$，$n = 1, 2, \dots$；条件$Y(0) = 0$要求$Y = \sinh(n\pi y/a)$。每个乘积都满足拉普拉斯方程和三个接地壁上的条件，它们的任意和也是如此：

$$
V(x,y) = \sum_{n=1}^\infty c_n\sin\frac{n\pi x}{a}\,\sinh\frac{n\pi y}{a} .
$$

最后一个条件$V(x, b) = V_0$是一个傅里叶正弦级数（[数学图谱：傅里叶级数](/a/maths/lesson.php?c=pde&l=fourier-series)）：$c_n\sinh(n\pi b/a)$必须是常数$V_0$在$(0, a)$上的正弦系数，对奇数$n$为$4V_0/(n\pi)$，对偶数$n$为$0$。因此

$$
V(x,y) = \frac{4V_0}{\pi}\sum_{n\ \text{奇数}}\frac1n\,\sin\frac{n\pi x}{a}\,\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)} .
$$ {#eq-trough}

::: widget contour
f: if(x < 0, 0, if(x > 1, 0, if(y > b, 0, sum(4/(pi*(2k - 1))*sin((2k - 1)*pi*x)*sinh((2k - 1)*pi*y)/sinh((2k - 1)*pi*b), k, 1, 25))))
x: 0, 1
y: 0, 2
levels: 20
gradient: true
point: 0.5, 0.5
sliders: b=1:0.5:2:0.05
caption: [[#eq-trough]]所描述的槽中的等位线（归一化为$V_0 = 1$，宽度$a = 1$，高度$b$），取25个奇数项求和。该点起初位于正方形槽的中心，那里的电位恰好是$V_0/4$。增大$b$（顶盖上方的区域显示为零）：顶盖附近的区域看起来一样，但电场随深度迅速衰减，大致按$e^{-\pi y/a}$，因为高次项衰减得最快。在顶盖与侧壁相接的拐角附近等值线密集：电场在绝缘细缝处是奇异的。
:::

::: example 正方形槽的中心 {#ex-trough-centre}
对正方形槽（$a = b$），求中心处的电位：(a) 由级数[[#eq-trough]]；(b) 不用任何级数。
::: solution
(a) 在$x = a/2$，$y = a/2$处，对奇数$n$有$\sin(n\pi/2) = \pm1$，且$\sinh(n\pi/2)/\sinh(n\pi) = 1/(2\cosh(n\pi/2))$，所以

$$
V = \frac{4V_0}{\pi}\left(\frac{1}{2\cosh(\pi/2)} - \frac{1}{3\cdot2\cosh(3\pi/2)} + \cdots\right) = \frac{4V_0}{\pi}(0.19927 - 0.00299 + 0.00008 - \cdots) = 0.2500\,V_0 .
$$

级数在中心处收敛得非常快：只取一项就已得到$0.254\,V_0$。

(b) 设想四个问题，每个问题中不同的一条边处于$V_0$，其余三条边接地。由对称性，每个问题在中心处给出相同的电位$V_c$。把它们加起来（叠加），就得到四条边都处于$V_0$的问题，由唯一性，其解处处为$V = V_0$。所以$4V_c = V_0$，$V_c = V_0/4$精确成立。
:::
:::

### 圆柱坐标系

在圆柱坐标系中，对沿$z$均匀的问题，令$V = R(\rho)\Phi(\phi)$，拉普拉斯方程分离为$\Phi'' + n^2\Phi = 0$和$\rho^2R'' + \rho R' - n^2R = 0$。为使电位单值，$n$必须是整数，解为

$$
V = (A_0 + B_0\ln\rho) + \sum_{n=1}^\infty\left(A_n\rho^n + B_n\rho^{-n}\right)\left(C_n\cos n\phi + D_n\sin n\phi\right).
$$

（在球坐标系中，轴对称的解为$(A_nr^n + B_nr^{-n-1})P_n(\cos\theta)$，其中$P_n$为勒让德多项式；见 Cheng 或 Griffiths 的书。）

::: example 均匀电场中的导体圆柱 {#ex-cylinder}
一根沿$z$轴、半径为$a$的接地长导体圆柱被放进一个在远处均匀的电场$\mathbf E_0 = E_0\,\mathbf a_x$中。求圆柱外的电位、面电荷以及最大电场。
::: solution
在远处$V\to-E_0x = -E_0\rho\cos\phi$，这提示我们只保留$n = 1$的$\cos\phi$项：$V = (A\rho + B/\rho)\cos\phi$。远处条件给出$A = -E_0$，而对所有$\phi$都有$V(a, \phi) = 0$给出$B = E_0a^2$。因此

$$
V(\rho,\phi) = -E_0\left(\rho - \frac{a^2}{\rho}\right)\cos\phi .
$$

它满足拉普拉斯方程、圆柱上的边界条件以及无穷远处的条件，所以由[[#thm-uniqueness]]，它就是解。在表面上电场是径向的，$E_\rho = -\partial V/\partial\rho\big|_{\rho=a} = 2E_0\cos\phi$，感应电荷为$\rho_s = \epsilon_0E_\rho = 2\epsilon_0E_0\cos\phi$：在面向下游的一侧（$\phi = 0$）为正，在上游一侧为负。最大电场出现在$\phi = 0$和$\pi$处，为$2E_0$，**与半径无关**。圆形截面的导体使局部电场加倍；球体使之变为三倍（见下面的习题），而更尖锐的形状则糟糕得多。
:::
:::

## 镜像法

某些含导体平面或导体球的问题，可以通过用放在所关心区域之外的虚构**镜像电荷**代替导体来求解，镜像电荷的选取使导体表面成为等位面。由唯一性，真实区域中的场就是真实电荷与镜像电荷共同产生的场。

::: theorem 导体平面中的镜像 {#thm-image}
位于无限大接地导体平面$z = 0$上方高度$h$处的点电荷$Q$，在区域$z > 0$中产生的场，与去掉平面后位于$(0,0,h)$的$Q$连同位于$(0,0,-h)$的镜像电荷$-Q$所产生的场相同。对线电荷以及平面上方的任何电荷分布都同样成立，其中每个电荷元都有一个符号相反的镜像。
:::

::: proof
$Q$与$-Q$的电位为$V = \dfrac{Q}{4\pi\epsilon_0}\left(\dfrac1{R_+} - \dfrac1{R_-}\right)$，其中$R_\pm$是到$(0,0,\pm h)$的距离。在$z > 0$中，它满足以真实电荷为唯一源的泊松方程，因为镜像在区域之外。在平面$z = 0$上，每一点到两个电荷的距离相等，所以$V = 0$；并且在无穷远处$V\to0$。这些恰好是真实问题的条件，所以由[[#thm-uniqueness]]，两个解在$z > 0$中重合。（在平面下方，真实的场为零，而不是镜像场：镜像只描述它们所不在的区域。）
:::

::: example 接地平面上方的电荷 {#ex-image}
电荷$Q = 10\,\mathrm{nC}$位于一块大的接地金属板上方$h = 5\,\mathrm{cm}$处。求板上的感应面电荷密度、其总量以及$Q$所受的力。
::: solution
在板上距垂足为$\rho$处，两个电荷的距离都是$\sqrt{\rho^2 + h^2}$。它们的场的水平分量等值反向，竖直分量相等，所以紧靠板上方的电场为

$$
E_z = -2\cdot\frac{Q}{4\pi\epsilon_0(\rho^2+h^2)}\cdot\frac{h}{\sqrt{\rho^2+h^2}} = -\frac{Qh}{2\pi\epsilon_0(\rho^2+h^2)^{3/2}} ,
$$

而$\rho_s = \epsilon_0E_z = -\dfrac{Qh}{2\pi(\rho^2+h^2)^{3/2}}$。在垂足处（$\rho = 0$），它等于$-Q/(2\pi h^2) = -10^{-8}/(2\pi\times0.0025) = -6.37\times10^{-7}\,\mathrm{C/m^2}$。在整个平面上积分，

$$
\int_0^\infty\rho_s\,2\pi\rho\,\mathrm d\rho = -Qh\int_0^\infty\frac{\rho\,\mathrm d\rho}{(\rho^2+h^2)^{3/2}} = -Qh\cdot\frac1h = -Q :
$$

$Q$的全部通量都终止于板上。$Q$所受的力就是来自其镜像（相距$2h$）的力：

$$
F = \frac{Q^2}{4\pi\epsilon_0(2h)^2} = \frac{(8.988\times10^9)(10^{-8})^2}{0.1^2} = 8.99\times10^{-5}\,\mathrm N ,
$$

为吸引力，指向板。
:::
:::

::: widget contour
f: 1/sqrt(x^2 + (y - h)^2 + 0.002) - 1/sqrt(x^2 + (y + h)^2 + 0.002)
x: -2.5, 2.5
y: -2, 2.5
levels: 22
gradient: true
point: 0.5, 0.5
sliders: h=1:0.3:2:0.1
caption: 位于平面$y = 0$上方高度$h$处的电荷及其位于$-h$处的镜像。直线$y = 0$是零等位线，所以可以在那里放一个接地导体而不改变其上方的任何东西。把该点拖到平面上：那里的电场总是垂直于平面，正如在真实导体上那样。只有上半部分是物理的；下半部分显示的是虚构的镜像场。
:::

位于地面上方高度$h$处的线电荷$\rho_L$的镜像给出了**地面上方单根导线**的电容，这是架空线或电路板接地平面上方导线的模型。半径为$a$的导线的精确结果为

$$
C' = \frac{2\pi\epsilon}{\operatorname{arccosh}(h/a)} \approx \frac{2\pi\epsilon}{\ln(2h/a)} \quad (h\gg a),
$$ {#eq-wire-ground}

是间距为$2h$的双线传输线电容的两倍（对相同的电荷，平面使电压减半）。镜像法也适用于以角度$\pi/n$相交的两个平面（需要$2n - 1$个镜像）以及球面：与半径为$a$的接地球的球心相距$d$的电荷$Q$，其镜像为位于距球心$a^2/d$处的$-Qa/d$。

::: warning 镜像只描述它们所不在的区域
镜像电荷是记账手段，不是真实的。它们只在导体的真实一侧给出正确的场；在导体内部，场为零。并且平面附近一个电荷的能量，是把镜像当作真实电荷所得结果的**一半**：电荷移动时镜像也随之移动，只在真实的半空间上积分$\tfrac12\epsilon_0E^2$，得到的是$W = -Q^2/(16\pi\epsilon_0h)$，而不是$-Q^2/(8\pi\epsilon_0h)$。
:::

::: quiz
一根带电荷$\rho_L$的长导线平行于接地平面，位于高度$h$处。你把$h$加倍。当$h\gg a$时，导线与平面之间的单位长度电容如何变化？
- [ ] 减半。
- [x] 减小，但远少于一半。
- [ ] 加倍。
- [ ] 不变，因为镜像也随之移动。
::: solution
由[[#eq-wire-ground]]，$C'\approx2\pi\epsilon/\ln(2h/a)$：高度只通过对数进入。对$a = 1\,\mathrm{mm}$和$h = 1\,\mathrm m$，$\ln(2000) = 7.6$；把$h$加倍得$\ln(4000) = 8.3$，只减小了$9\,\%$。正因为如此，传输线的电容和电感出了名地对几何结构不敏感。
:::
:::

## 数值解法：有限差分

当边界不规则时——实际上几乎总是如此——我们用数值方法求解拉普拉斯方程。最简单的方法是用间距为$h$的正方形网格代替区域，并用差分近似导数。

::: definition 五点有限差分近似 {#def-fd}
在间距为$h$的网格上，泰勒展开给出$V(x\pm h, y) = V \pm hV_x + \tfrac12h^2V_{xx} \pm \tfrac16h^3V_{xxx} + O(h^4)$，所以

$$
\nabla^2V \approx \frac{V_E + V_W + V_N + V_S - 4V_0}{h^2}
$$

误差为$O(h^2)$，其中$V_0$是该节点，$V_E$、$V_W$、$V_N$、$V_S$是它的四个相邻节点。在每个内部节点上，拉普拉斯方程变为

$$
V_0 = \tfrac14\left(V_E + V_W + V_N + V_S\right) ,
$$ {#eq-fd}

泊松方程则在右边加上一项$h^2\rho_v/(4\epsilon)$。
:::

[[#eq-fd]]是离散的平均值性质。对所有内部节点写出它，就是一个大型稀疏线性方程组。小型方程组可以直接求解；大型方程组用迭代求解：扫过整个网格，用每个节点相邻节点的平均值替换它（若新值只在下一轮扫描中使用，就是**雅可比**迭代；若每个新值立即使用，就是**高斯-赛德尔**迭代），直到变化可以忽略。

::: algorithm 拉普拉斯方程的有限差分解法 {#alg-fd}
1. 用网格覆盖区域；把边界节点设为电极电位，内部节点设为一个猜测值（零，或边界值的平均）。
2. 重复：对每个内部节点，用其四个相邻节点的平均值替换$V_0$（高斯-赛德尔），或用$V_0 + \omega(\bar V - V_0)$替换，其中$1 < \omega < 2$（逐次超松弛，收敛快得多）。
3. 当一轮扫描中的最大变化低于容差时停止。
4. 由$V$的差分计算$\mathbf E$，由$\rho_s = \epsilon E_n$在电极表面上求和得到电极上的电荷，从而得到电容。
5. 把$h$减半后重复，以检查答案是否已经收敛。
:::

::: example 手算规模的网格 {#ex-fd}
在间距$h = a/3$的网格上求解正方形槽（$a = b$，顶盖处于$V_0 = 100\,\mathrm V$，其余各边接地），这样共有四个内部节点。与级数[[#eq-trough]]比较。
::: solution
由关于$x = a/2$的对称性，上面两个内部节点的电位相同，记为$V_1$；下面两个的电位相同，记为$V_2$。应用[[#eq-fd]]：上方节点的相邻节点为$100$（顶盖）、$0$（侧壁）、$V_1$（与它对称的节点）和$V_2$（下方）；下方节点的相邻节点为$V_1$、$V_2$、$0$和$0$。所以

$$
4V_1 = 100 + V_1 + V_2, \qquad 4V_2 = V_1 + V_2 \quad\Longrightarrow\quad 3V_1 - V_2 = 100, \qquad -V_1 + 3V_2 = 0,
$$

得$V_1 = 37.5\,\mathrm V$，$V_2 = 12.5\,\mathrm V$。级数在这些点给出$38.07\,\mathrm V$和$11.93\,\mathrm V$，所以即使这样粗的网格误差也在$0.6\,\mathrm V$以内。取$h = a/4$（九个节点）时，中心节点恰好得到$25.00\,\mathrm V$，紧靠顶盖下方的节点得到$52.68\,\mathrm V$，而精确值为$54.05\,\mathrm V$；最大的误差出现在顶盖与侧壁相接的奇异拐角附近。
:::
:::

::: widget iterative
matrix: 3,-1; -1,3
b: 100,0
method: gauss-seidel
start: 0,0
caption: [[#ex-fd]]的两个节点方程$3V_1 - V_2 = 100$和$-V_1 + 3V_2 = 0$，从零初值出发迭代求解。每一步用节点方程所给出的平均值替换一个节点。在雅可比迭代和高斯-赛德尔迭代之间切换：两者都收敛到$(37.5, 12.5)$，高斯-赛德尔大约快一倍。对角占优（每个节点依赖于其相邻节点的平均值）正是保证收敛的条件。
:::

::: application 互连的场求解器
信号完整性工程师用**二维场求解器**提取电路板或芯片上每种走线几何结构的单位长度电容和电感，这类求解器用有限元法或边界元法在横截面上求解拉普拉斯方程。有限元法使用三角形单元，它们比正方形网格更能贴合弯曲和倾斜的边界，并在电场奇异的拐角附近自动加密网格；但每个单元仍然施加同一平均值性质的某种离散形式。一束走线的电容矩阵——依次令一根导体为$1\,\mathrm V$、其余为$0$而得到——给出了它们之间的串扰。
:::

::: history
泊松（Siméon Denis Poisson）于1813年发表了他的方程，修正了拉普拉斯方程在含物质的物体内部的形式；拉普拉斯（Pierre-Simon Laplace）在18世纪80年代就已对引力位使用了$\nabla^2V = 0$。威廉·汤姆孙（William Thomson，即开尔文勋爵）于1848年提出了镜像法，麦克斯韦（James Clerk Maxwell）在其1873年的《电磁通论》（*Treatise*）中大量使用了它。在网格上反复取平均来求解该方程的想法，由理查森（Lewis Fry Richardson）于1911年为计算砖石坝中的应力而发表；索思韦尔（Richard Southwell）在20世纪40年代的“松弛法”使它成为工程师的一种手算技术，而扬（David Young）1950年对逐次超松弛法的分析，使它在最早的电子计算机上变得高效。
:::

## 后续内容

只要一个类似电位的量处于平衡状态，拉普拉斯方程就会再次出现：无电流区域中的标量磁位（[[electromagnetics/magnetostatics]]），电阻性媒质中的恒定电流场（用同样的方法求解$\nabla\cdot(\sigma\nabla V) = 0$），以及以修正形式出现的传输线和波导的横向场，其静态横截面场决定了$C'$和$L'$（[[electromagnetics/transmission-lines]]）。直角坐标系和圆柱坐标系中的分离变量法给出[[rf-microwave/waveguides]]中矩形波导和圆波导的模式，而半导体中的泊松方程是[[semiconductor-devices/pn-junction]]和[[semiconductor-devices/mos-capacitor]]的出发点。

::: summary
- 由$\mathbf E = -\nabla V$和$\nabla\cdot\mathbf D = \rho_v$，电位服从泊松方程$\nabla^2V = -\rho_v/\epsilon$，在无电荷处服从拉普拉斯方程$\nabla^2V = 0$。
- 调和函数等于其在球面上的平均值，在内部没有极值；静电场不能稳定地俘获电荷。
- 唯一性定理：在边界上给定$V$或$\partial V/\partial n$，解是唯一的。任何能产生一个解的方法所产生的都是**那个**解。
- 一维问题可以直接积分（$Ax+B$、$A\ln\rho+B$、$-A/r+B$）；均匀空间电荷给出线性的电场和抛物线形的电位，如$pn$结中那样，其中$W = \sqrt{2\epsilon V/(qN)}$。
- 分离变量法给出矩形和圆柱边界的级数解；均匀电场中的圆柱使其表面处的电场加倍。
- 镜像法用虚构的电荷代替平面和球面；位于地面上方高度$h$处的电荷$Q$受到大小为$Q^2/(16\pi\epsilon_0h^2)$的吸引力。
- 有限差分把拉普拉斯方程变为“每个节点等于其相邻节点的平均值”，用迭代求解；加密网格以检查收敛性。
:::

## 习题

::: exercise 它是电位吗？ {level=1 check="-4*8.854187817e-12"}
证明$V_1 = x^2 - y^2$满足拉普拉斯方程。函数$V_2 = x^2 + y^2$（伏特，米）则不满足；在真空中需要多大的电荷密度（以$\mathrm{C/m^3}$为单位），它才能成为一个电位？
::: solution
$\nabla^2V_1 = 2 - 2 = 0$。对$V_2$，$\nabla^2V_2 = 4$，所以泊松方程要求$\rho_v = -\epsilon_0\nabla^2V_2 = -4\epsilon_0 = -3.54\times10^{-11}\,\mathrm{C/m^3}$。
:::
:::

::: exercise 同心球之间 {level=1 check="25"}
半径为$1\,\mathrm{cm}$、电位为$100\,\mathrm V$的球被一个半径为$3\,\mathrm{cm}$的同心接地球壳包围。求$r = 2\,\mathrm{cm}$处的电位，以伏特为单位。
::: solution
$V = -A/r + B$，由$V(3) = 0$和$V(1) = 100$（$r$以cm计）得$V = 100\,(1/r - 1/3)/(1 - 1/3)$。在$r = 2$处：$V = 100(0.5 - 0.3333)/0.6667 = 25\,\mathrm V$。（不是$50\,\mathrm V$：在电场最强的内球附近，电位下降得很陡。）
:::
:::

::: exercise 一步松弛 {level=1 check="37.5"}
在正方形网格上，一个内部节点的相邻节点分别为$0$、$0$、$100$和$50\,\mathrm V$。一次高斯-赛德尔更新给它什么值（以伏特为单位）？
::: solution
$V_0 = \tfrac14(0 + 0 + 100 + 50) = 37.5\,\mathrm V$。
:::
:::

::: exercise 地面上方的导线 {level=2 check="2*pi*8.854187817e-12/acosh(1000)"}
一根半径为$2\,\mathrm{mm}$的导线位于平坦地面上方$2\,\mathrm m$处。求它每米对地的电容，以$\mathrm{F/m}$为单位。近似式$\ln(2h/a)$与精确公式相差多少？
::: solution
$h/a = 1000$，$\operatorname{arccosh}(1000) = 7.6009$，所以$C' = 2\pi(8.854\times10^{-12})/7.6009 = 7.32\times10^{-12}\,\mathrm{F/m}$。近似式用的$\ln2000$也等于$7.6009$：在这个比值下，两者的差别小于百万分之一。
:::
:::

::: exercise 镜像力 {level=2 check="1e-12/(16*pi*8.854187817e-12)"}
一个$1\,\mathrm{\mu C}$的电荷被固定在接地导体平面上方$1\,\mathrm m$处。求它所受的力，以牛顿为单位。
::: solution
镜像$-1\,\mathrm{\mu C}$在$2\,\mathrm m$之外，所以$F = Q^2/(4\pi\epsilon_0(2h)^2) = (8.988\times10^9)(10^{-12})/4 = 2.25\times10^{-3}\,\mathrm N$，为吸引力。
:::
:::

::: exercise 接地平板之间的空间电荷 {level=2 check="1e-5*1e-4/(8*8.854187817e-12)"}
位于$x = 0$和$x = d$的两块接地平板之间的真空区域含有均匀电荷密度$\rho_0$。求解关于$V(x)$的泊松方程，并对$\rho_0 = 10^{-5}\,\mathrm{C/m^3}$和$d = 1\,\mathrm{cm}$求最大电位，以伏特为单位。
::: solution
$V'' = -\rho_0/\epsilon_0$给出$V = -\rho_0x^2/(2\epsilon_0) + Ax + B$；$V(0) = 0$给出$B = 0$，$V(d) = 0$给出$A = \rho_0d/(2\epsilon_0)$。所以$V = \rho_0x(d - x)/(2\epsilon_0)$，在$x = d/2$处最大，$V_{\max} = \rho_0d^2/(8\epsilon_0) = 10^{-5}\times10^{-4}/(7.083\times10^{-11}) = 14.1\,\mathrm V$。
:::
:::

::: exercise 耗尽区宽度 {level=2 check="sqrt(2*11.7*8.854187817e-12*10/(1.602176634e-19*1e21))"}
一个单边硅结轻掺杂一侧的$N_D = 10^{21}\,\mathrm m^{-3}$，总结电位为$10\,\mathrm V$。求耗尽区宽度（以米为单位）和峰值电场。
::: solution
$W = \sqrt{2\epsilon V/(qN_D)} = \sqrt{2(1.036\times10^{-10})(10)/(1.602\times10^{-19}\times10^{21})} = 3.60\times10^{-6}\,\mathrm m$，$\abs{E_{\max}} = 2V/W = 5.6\times10^6\,\mathrm{V/m}$。掺杂轻十倍、电压高一倍，使宽度变为[[#ex-pn]]的$\sqrt{20}\approx4.5$倍。
:::
:::

::: exercise 均匀电场中的球 {level=3}
把半径为$a$的接地导体球放进均匀电场$E_0\,\mathbf a_z$中。证明球外$V = -E_0\left(r - a^3/r^2\right)\cos\theta$，求面电荷密度，并证明最大表面电场为$3E_0$。
::: hint
验证$r\cos\theta$和$\cos\theta/r^2$都满足球坐标系中的拉普拉斯方程，然后施加$V(a,\theta) = 0$以及远处$V\to-E_0z$的条件。
:::
::: solution
$r\cos\theta = z$是调和的，$\cos\theta/r^2$是偶极子电位，在$r > 0$时是调和的。给定的$V$对所有$\theta$在$r = a$处为零，并在无穷远处趋于$-E_0r\cos\theta = -E_0z$；由唯一性，它就是解。在表面上$E_r = -\partial V/\partial r|_a = E_0(1 + 2a^3/a^3)\cos\theta = 3E_0\cos\theta$，$E_\theta = 0$（因为整个表面上$V = 0$），所以$\rho_s = 3\epsilon_0E_0\cos\theta$，最大电场$3E_0$出现在两极$\theta = 0, \pi$处。项$E_0a^3\cos\theta/r^2$是感应偶极子$p = 4\pi\epsilon_0a^3E_0$的场。
:::
:::

::: exercise 槽中的叠加 {level=3}
在[[#ex-trough-centre]]的正方形槽中，顶盖处于$V_0$，左壁处于$2V_0$，右壁和底面处于$0$。不对级数求和，求中心处的电位，并用[[#eq-trough]]写出完整的解。
::: hint
叠加两个问题，每个问题只有一条边不为零。[[#eq-trough]]旋转后的副本描述侧壁问题。
:::
::: solution
由叠加，解是顶盖问题（顶盖$V_0$，其余为$0$）与左壁问题（左壁$2V_0$，其余为$0$）之和。每个单边问题的中心电位等于该边电位的四分之一（由四条边的论证），所以$V_c = V_0/4 + 2V_0/4 = 3V_0/4$。完整地写出，在$a = b$时，$V(x,y) = V_{\text{lid}}(x, y) + 2V_{\text{lid}}(y, a - x)$，其中$V_{\text{lid}}$就是[[#eq-trough]]：把槽旋转$90^\circ$就把左壁映射到顶盖上。由唯一性，这个和就是解，因为它满足拉普拉斯方程和全部四个边界条件。
:::
:::
