取一只内壁是镜面的刚性盒子，装满总能量为$E$的光。由[[relativity/velocity-energy]]可知，盒子变得更难推动：它的惯性增加了$E/c^2$。它的引力也会增加同样多吗？牛顿方程$\nabla^2\Phi = 4\pi G\rho$回答不了，因为光没有静质量可以充当$\rho$。本章将得到的答案有些出人意料。漂浮在光**内部**的小石子彼此靠拢的加速度，是同样多的能量以冷物质形式存在时的两倍，因为光的压强和它的能量一样产生引力。可是从外面看，盒子的引力恰好相当于质量$E/c^2$，因为约束光的盒壁处于张紧状态，而张力产生的引力符号相反。

要把这些话说清楚，需要两样东西。第一是对物质的正确描述：一个把能量、动量和应力合在一起的张量。第二是一个方程，说明这个张量怎样使时空弯曲。[[general-relativity/curvature]]已经备好了方程的左边。本章建立右边，论证方程的形式，由牛顿理论定出其中唯一的常量，然后再从作用量把它推导一遍。号差和曲率的约定与前几章相同：$\eta_{\mu\nu} = \diag(-1,1,1,1)$，$x^0 = ct$，$u_\mu u^\mu = -c^2$。

## 能量、动量及其流动 {#source}

最简单的物质是**尘埃**：一团质量为$m$的粒子，在任一点附近都以相同的四维速度$u^\mu$运动，彼此没有作用力。设$n$是在粒子局部静止的参考系中单位体积内的粒子数。在另一个参考系中体积发生洛伦兹收缩，所以粒子数密度是$\gamma n$，粒子流密度是$\gamma n\mathbf v$。二者合成四维矢量$N^\mu = nu^\mu = \gamma n(c, \mathbf v)$。每个粒子携带四维动量$p^\mu = mu^\mu$。因此四维动量的流动需要两个指标，一个表示携带的是什么，一个表示朝哪个方向携带：

$$
T^{\mu\nu} = p^\mu N^\nu = \rho\,u^\mu u^\nu, \qquad \rho = mn.
$$ {#eq-dust}

在尘埃以速率$v$运动的参考系中，能量密度是$T^{00} = \gamma^2\rho c^2$。一个因子$\gamma$来自每个粒子的能量，另一个来自体积的收缩。正因为如此，标量和矢量都不能充当相对论性的引力源：能量密度是二阶张量的一个分量，我们必须接受整个张量。

::: definition 能量动量张量 {#def-stress-energy}
物质的**能量动量张量**是对称张量$T^{\mu\nu}$，它在局部惯性系中的分量为

- $T^{00}$：能量密度；
- $T^{0i}$：单位时间通过垂直于$x^i$的单位面积的能量，除以$c$；
- $T^{i0}$：动量$i$分量的密度，乘以$c$；
- $T^{ij}$：单位时间通过垂直于$x^j$的单位面积的动量$i$分量；$i = j$时为压强，$i \neq j$时为切应力。

所有分量的单位都是$\mathrm{J/m^3} = \mathrm{Pa}$。
:::

对称性是一个物理命题。$T^{0i} = T^{i0}$说的是，能流$\mathbf S$带有密度为$\mathbf S/c^2$的动量。$T^{ij} = T^{ji}$说的是，小立方体不会被自身的应力带着越转越快：边长为$L$的立方体受到的力矩会是$L^3(T^{ij} - T^{ji})$，而转动惯量按$L^5$减小，这正是[[continuum/stress-strain]]中的论证。

**理想流体**是在自身静止系中既无热流也无切应力的物质，因此随它运动的观测者看到各个方向都相同：$T^{\mu\nu} = \diag(\rho c^2, p, p, p)$。这里$\rho c^2$是**总的**固有能量密度，静能和内能都包括在内。在静止系中具有这些分量的张量是

$$
T^{\mu\nu} = \Bigl(\rho + \frac{p}{c^2}\Bigr)u^\mu u^\nu + p\,g^{\mu\nu}.
$$ {#eq-perfect-fluid}

验证时取$u^\mu = (c, 0, 0, 0)$和$g^{\mu\nu} = \eta^{\mu\nu}$：$00$分量是$(\rho c^2 + p) - p = \rho c^2$，$ij$分量是$p\,\delta^{ij}$。等式两边都是张量，在一个参考系中相等就在所有参考系中相等。由它得到的不变量有$T_{\mu\nu}u^\mu u^\nu = \rho c^4$和迹

$$
T \equiv g_{\mu\nu}T^{\mu\nu} = -\rho c^2 + 3p.
$$ {#eq-trace}

::: example 从你身边流过的流体 {#ex-moving-fluid}
一种流体的固有密度为$\rho$，压强为$p = w\rho c^2$，以速率$v = \beta c$沿$x$方向从某观测者身边流过。求该观测者测得的能量密度和能流。$w$取什么值时，所有观测者测得的能量密度都相同？
::: solution
把$u^\mu = \gamma c(1, \beta, 0, 0)$代入[[#eq-perfect-fluid]]：

$$
T^{00} = (\rho c^2 + p)\gamma^2 - p = \gamma^2(\rho c^2 + \beta^2p) = \rho c^2\,\frac{1 + w\beta^2}{1 - \beta^2},
$$

$$
T^{0x} = (\rho c^2 + p)\gamma^2\beta = \rho c^2\,\frac{(1 + w)\beta}{1 - \beta^2},
$$

其中第一行用到$\gamma^2 - 1 = \gamma^2\beta^2$。能量密度、能流和压强是同一个张量的分量，变换参考系会使它们相互混合。

能量密度与$\beta$无关，只有当$1 + w\beta^2 = 1 - \beta^2$对所有$\beta$成立，即$w = -1$时才可能。这时$T^{0x} = 0$，并且$T^{\mu\nu} = -\rho c^2\,g^{\mu\nu}$：这是一种根本没有静止系的物质。后面它将以真空能量的身份再次出现。
:::
:::

::: widget plot
f: (1 + w*x^2)/(1 - x^2); (1 + w)*x/(1 - x^2)
x: 0, 0.95
y: -3, 9
sliders: w=0:-1.5:1:0.05
labels: 能量密度$T^{00}/\rho c^2$; 能流$T^{0x}/\rho c^2$
caption: 状态为$p = w\rho c^2$的流体以速率$\beta$（横轴）流过时观测者测得的量。$w = 0$（尘埃）时能量密度为$\gamma^2\rho c^2$。把$w$调到$-1$：两条曲线都变成水平线，相对于流体的运动无从察觉。再调到$-1.5$，速率超过$0.82c$的观测者会测到负的能量密度，这正是本章末尾的弱能量条件所禁止的。
:::

::: example 热气体的引力比冷气体强 {#ex-gas}
一种气体单位体积内有$n$个质量为$m$的粒子，速率都是$v = \beta c$，方向随机。求$\rho$和$p$，以及组合量$\rho + 3p/c^2$，后面会看到它就是牛顿势的源。
::: solution
把[[#eq-dust]]对粒子求和。一个粒子的能量为$\gamma mc^2$，动量为$\gamma m\mathbf v$，它以速度$\mathbf v$携带这些量，所以

$$
\rho c^2 = T^{00} = n\gamma mc^2, \qquad T^{ij} = n\gamma m\,\langle v^iv^j\rangle = \tfrac13n\gamma mv^2\,\delta^{ij},
$$

这是因为$\langle v_x^2\rangle = \langle v_y^2\rangle = \langle v_z^2\rangle = v^2/3$，而交叉项的平均为零。于是$p = \tfrac13\rho v^2$，即$w = \beta^2/3$，并且

$$
\rho + \frac{3p}{c^2} = n\gamma m\,(1 + \beta^2).
$$

对于慢速粒子，这等于$nm(1 + \tfrac32\beta^2)$。对于以光速运动的粒子，$p = \tfrac13\rho c^2$，$\rho + 3p/c^2 = 2\rho$。迹[[#eq-trace]]为$T = -n\gamma mc^2(1 - \beta^2) = -nmc^2/\gamma$，对光趋于零。
:::
:::

### 电磁场

电磁场由[[electrodynamics/relativistic-fields]]中的张量$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$描述。那门课采用号差$(+,-,-,-)$。在我们的号差下$A_\mu = (-V/c, \mathbf A)$，所以$F_{0i} = -E_i/c$，$F_{ij} = \varepsilon_{ijk}B_k$；上指标分量$F^{\mu\nu}$与那里列出的相差一个负号，有源的麦克斯韦方程写成$\nabla_\nu F^{\mu\nu} = \mu_0J^\mu$。能量动量张量为

$$
T^{\mu\nu} = \frac{1}{\mu_0}\Bigl(F^{\mu\alpha}F^\nu{}_\alpha - \frac14g^{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\Bigr),
$$ {#eq-em}

我们将在[[#ex-em-action]]中由作用量推导它。在惯性系中$F_{\alpha\beta}F^{\alpha\beta} = 2(B^2 - E^2/c^2)$，并且

$$
T^{00} = \frac{\varepsilon_0E^2}{2} + \frac{B^2}{2\mu_0}, \qquad T^{0i} = \frac{(\mathbf E\times\mathbf B)_i}{\mu_0c}, \qquad T^{ij} = T^{00}\delta^{ij} - \varepsilon_0E_iE_j - \frac{B_iB_j}{\mu_0}.
$$

它们分别是能量密度、坡印廷矢量除以$c$，以及麦克斯韦应力张量的负值。迹为零，因为在[[#eq-em]]中$g_{\mu\nu}g^{\mu\nu} = 4$。$\mathbf E$沿$x$方向的电场有$T^{xx} = -\tfrac12\varepsilon_0E^2$和$T^{yy} = T^{zz} = +\tfrac12\varepsilon_0E^2$：沿场线方向是张力，垂直于场线方向是压强。

::: example 太阳光的能量动量张量 {#ex-sunlight}
到达地球的太阳光强度为$S = 1361\,\mathrm{W/m^2}$。设光沿$x$方向传播，写出它的能量动量张量。
::: solution
由能流得$T^{0x} = S/c = 1361/(2.998\times 10^{8}) = 4.54\times 10^{-6}\,\mathrm{J/m^3}$。光束以$c$运动，所以能量密度也是$S/c$；它每秒通过单位面积带走的动量，即对黑色表面的辐射压，同样是$S/c$。其他分量全为零：

$$
T^{\mu\nu} = 4.54\times 10^{-6}\,\mathrm{Pa}\begin{pmatrix}1 & 1 & 0 & 0\\ 1 & 1 & 0 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\end{pmatrix}.
$$

这就是$T^{\mu\nu} \propto k^\mu k^\nu$，其中$k^\mu = (1,1,0,0)$是类光矢量：以光速运动的粒子组成的尘埃。盒子里的光是这类张量对所有方向的平均，于是单一方向的压强$S/c$变成每个轴向上各为能量密度的三分之一。
:::
:::

## 守恒及其含义 {#conservation}

在平直时空中，一个区域损失的能量等于流出其表面的通量，动量的每个分量也是如此。对封闭系统，这就是$\partial_\mu T^{\mu\nu} = 0$。等效原理把它搬到弯曲时空。在局部惯性系（[[general-relativity/tensors#thm-local-frame]]）中，克里斯托费尔符号在所选事件处为零，所以$\partial_\mu$与$\nabla_\mu$在那里一致。能化为平直情形的张量方程是

$$
\nabla_\mu T^{\mu\nu} = 0.
$$ {#eq-conservation}

这里$T^{\mu\nu}$是全部物质和非引力场的总和。如果其中一部分作用于另一部分，只有总和守恒：对电磁场中的带电流体，$\nabla_\mu T^{\mu\nu}_{\mathrm{em}} = -F^{\nu\lambda}J_\lambda$，即洛伦兹力密度的负值。

::: theorem 理想流体的运动 {#thm-fluid}
对理想流体，[[#eq-conservation]]等价于能量方程和**相对论性欧拉方程**

$$
u^\mu\nabla_\mu\rho + \Bigl(\rho + \frac{p}{c^2}\Bigr)\nabla_\mu u^\mu = 0, \qquad \Bigl(\rho + \frac{p}{c^2}\Bigr)u^\mu\nabla_\mu u^\nu = -\Bigl(g^{\mu\nu} + \frac{u^\mu u^\nu}{c^2}\Bigr)\nabla_\mu p.
$$ {#eq-fluid-motion}
:::

::: proof
记$q = \rho + p/c^2$。因为$\nabla_\mu g^{\mu\nu} = 0$，

$$
\nabla_\mu T^{\mu\nu} = \nabla_\mu(qu^\mu)\,u^\nu + q\,u^\mu\nabla_\mu u^\nu + \nabla^\nu p = 0.
$$ {#eq-fluid-div}

对$u_\nu u^\nu = -c^2$求导得$u_\nu\nabla_\mu u^\nu = 0$，所以用$u_\nu$缩并[[#eq-fluid-div]]时中间一项消失：

$$
-c^2\nabla_\mu(qu^\mu) + u^\nu\nabla_\nu p = 0.
$$

展开$\nabla_\mu(qu^\mu) = u^\mu\nabla_\mu\rho + u^\mu\nabla_\mu p/c^2 + q\nabla_\mu u^\mu$，两个压强梯度项相消，剩下的就是第一个方程。再把$\nabla_\mu(qu^\mu) = u^\mu\nabla_\mu p/c^2$代回[[#eq-fluid-div]]，得到第二个方程。反过来，第一个方程乘以$u^\nu$再加上第二个方程，就还原出[[#eq-fluid-div]]。
:::

第一个方程是流体微元的热力学第一定律：$\nabla_\mu u^\mu$是微元体积$V$的相对增长率，所以$\dd(\rho c^2V) = -p\,\dd V$。在第二个方程中，单位体积的惯性是$\rho + p/c^2$，括号里的张量把压强梯度投影到流体的静止空间。在[[gravitation/equivalence]]的弱场度规中，当速率和压强都很小时，$u^\mu\nabla_\mu u^i$化为$\partial_t v_i + (\mathbf v\cdot\nabla)v_i + \partial_i\Phi$，我们重新得到[[continuum/ideal-flow]]的欧拉方程。

两种特殊情形最为重要。对尘埃，$p = 0$，第二个方程化为$u^\mu\nabla_\mu u^\nu = 0$，这正是测地线方程[[general-relativity/geodesics#eq-geodesic]]。**自由粒子沿测地线运动，是因为能量和动量守恒**；这一点不必另作假设。

对静止于静态度规中的流体，设$g_{00} = -e^{2\alpha}$，四维速度为$u^0 = ce^{-\alpha}$，$u^i = 0$，它的加速度是$\Gamma^i{}_{00}(u^0)^2 = -\tfrac12g^{ij}\partial_jg_{00}\,c^2e^{-2\alpha} = c^2g^{ij}\partial_j\alpha$。欧拉方程成为流体静力平衡定律

$$
\partial_ip = -(\rho c^2 + p)\,\partial_i\alpha .
$$ {#eq-static-fluid}

::: warning 协变守恒并不意味着总能量守恒
[[#eq-conservation]]看上去像一条守恒律，但它并不给出守恒的数值。用一个下指标写开来就是

$$
\frac{1}{\sqrt{-g}}\,\partial_\mu\bigl(\sqrt{-g}\,T^\mu{}_\nu\bigr) = \frac12\,(\partial_\nu g_{\alpha\beta})\,T^{\alpha\beta}.
$$

高斯定理把左边变成内含量与通量的收支平衡，而右边是一个源项：物质与引力场交换能量和动量。在膨胀的宇宙中光发生红移，它的能量就是单纯地减少了。当度规有基林矢量$\xi^\nu$（[[general-relativity/geodesics#def-killing]]）时，才存在守恒的总量，因为这时$J^\mu = T^{\mu\nu}\xi_\nu$满足$\nabla_\mu J^\mu = T^{\mu\nu}\nabla_{(\mu}\xi_{\nu)} = 0$。引力场自身的能量没有局域的张量：在任一事件处，局部惯性系都能使引力场消失。
:::

::: quiz
在某参考系中，一段张力为$\tau$（指力的大小）、横截面积为$A$的钢丝沿$x$方向静止放置。$T^{xx}$等于多少？
- [ ] $+\tau/A$
- [x] $-\tau/A$
- [ ] $0$，因为钢丝静止，不携带动量
- [ ] $\tau c/A$
::: solution
$T^{xx}$是$x$方向动量沿$+x$方向的通量。在受压的杆中，左边部分给右边部分$+x$方向的动量，动量向右流动，$T^{xx}$为正，即压强。在拉紧的钢丝中，左边部分把右边部分拉向$-x$方向，$x$方向动量向左流动：$T^{xx} = -\tau/A$。动量**密度**$T^{x0}/c$为零时，仍然可以有动量**通量**。
:::
:::

## 场方程 {#field-equation}

牛顿的$\nabla^2\Phi = 4\pi G\rho$左边是势的二阶导数，右边是物质密度。现在我们知道，弱场中$g_{00} = -(1 + 2\Phi/c^2)$，而密度是$T_{\mu\nu}$的一个分量。所以我们寻找这样的方程：

$$
(\text{由 } g \text{ 及其一、二阶导数构成的对称张量})_{\mu\nu} = \kappa\,T_{\mu\nu}
$$

其中$\kappa$是常量。第一个候选者是里奇张量。

::: proposition 为什么$R_{\mu\nu} = \kappa T_{\mu\nu}$行不通 {#prop-ricci-fails}
如果$R_{\mu\nu} = \kappa T_{\mu\nu}$且$\nabla^\mu T_{\mu\nu} = 0$，那么迹$T$在整个时空中取同一个值。
:::

::: proof
缩并的比安基恒等式[[general-relativity/curvature#eq-contracted-bianchi]]说，对任何度规都有$\nabla^\mu R_{\mu\nu} = \tfrac12\partial_\nu R$。所设方程的迹为$R = \kappa T$。对方程取散度，得$\tfrac12\kappa\,\partial_\nu T = \kappa\nabla^\mu T_{\mu\nu} = 0$。
:::

对冷物质$T = -\rho c^2$，于是恒星内部的密度必须等于外部的密度。只要宇宙中有一处物质团块，就无法满足这个方程。补救办法就在同一个恒等式里：组合$G_{\mu\nu} = R_{\mu\nu} - \tfrac12Rg_{\mu\nu}$恒满足$\nabla^\mu G_{\mu\nu} = 0$。**爱因斯坦方程**为

$$
G_{\mu\nu} \equiv R_{\mu\nu} - \frac12R\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}.
$$ {#eq-einstein}

其中的常量将在下一节定出。请注意这里的逻辑：守恒律[[#eq-conservation]]不再是额外的假设，它由场方程**推出**，正如电荷守恒由麦克斯韦方程推出。那么，左边的选择究竟有多大自由度？

::: theorem 洛夫洛克定理 {#thm-lovelock}
在四维时空中，设$D^{\mu\nu}$是仅由度规及其一阶、二阶偏导数构成的张量，并且对任何度规都有$\nabla_\mu D^{\mu\nu} = 0$。则

$$
D^{\mu\nu} = a\,G^{\mu\nu} + b\,g^{\mu\nu}
$$

其中$a$和$b$是常量。
:::

::: proof
我们证明$D^{\mu\nu}$关于二阶导数为线性的情形；一般证明见D. Lovelock, *J. Math. Phys.* **12** (1971) 498和**13** (1972) 874。在任一事件处选取局部惯性系。那里$g = \eta$，一阶导数为零，而任何坐标变换都消不掉的二阶导数就是黎曼张量的分量。所以$D^{\mu\nu}$等于$g^{\mu\nu}$的常数倍，加上关于$R_{\rho\sigma\lambda\kappa}$线性、其余指标用度规缩并的项。（与$\varepsilon^{\mu\nu\rho\sigma}$缩并得不到新的项：它或者把黎曼张量的三个指标反对称化，由循环对称性结果为零；或者把对称的里奇张量的两个指标反对称化。）由黎曼张量的对称性，线性的缩并只有两种，所以

$$
D^{\mu\nu} = a\,R^{\mu\nu} + a'R\,g^{\mu\nu} + b\,g^{\mu\nu}, \qquad \nabla_\mu D^{\mu\nu} = \bigl(\tfrac12a + a'\bigr)\nabla^\nu R.
$$

它对任何度规都为零，仅当$a' = -\tfrac12a$。
:::

因此，如果引力就是几何，如果方程像物理学其他方程一样是二阶的，如果物质守恒，那么剩下可选的只有数值$\kappa$和另一个常量$b$，后者将成为下文的宇宙学常数。这是一个论证，并没有证明自然界采用了[[#eq-einstein]]。那要由实验来判定。

## 由牛顿极限定出常量 {#newtonian}

把[[#eq-einstein]]对里奇张量解出来会很方便。用$\kappa$表示那个常量，$R_{\mu\nu} - \tfrac12Rg_{\mu\nu} = \kappa T_{\mu\nu}$的迹是$R - 2R = \kappa T$，所以$R = -\kappa T$。代回去得

$$
R_{\mu\nu} = \kappa\Bigl(T_{\mu\nu} - \frac12T\,g_{\mu\nu}\Bigr), \qquad \kappa = \frac{8\pi G}{c^4}.
$$ {#eq-trace-reversed}

这个**迹反转形式**与原式等价。在真空中它就是$R_{\mu\nu} = 0$。曲率的外尔部分（[[general-relativity/curvature#def-weyl]]）不出现在方程中，也不必为零，所以没有物质的地方仍然可以有引力场。

::: theorem 牛顿极限 {#thm-newtonian}
设静态弱场$g_{\mu\nu} = \eta_{\mu\nu} + h_{\mu\nu}$（$\abs{h_{\mu\nu}} \ll 1$）由静止且$p \ll \rho c^2$的物质产生，并满足带有某个常量$\kappa$的[[#eq-trace-reversed]]。则慢速粒子的加速度为$\ddot{\mathbf x} = -\nabla\Phi$，其中

$$
h_{00} = -\frac{2\Phi}{c^2}, \qquad \nabla^2\Phi = \tfrac12\kappa c^4\rho .
$$

要与牛顿的$\nabla^2\Phi = 4\pi G\rho$一致，必须有$\kappa = 8\pi G/c^4$。取这个值时，度规

$$
\dd s^2 = -\Bigl(1 + \frac{2\Phi}{c^2}\Bigr)c^2\dd t^2 + \Bigl(1 - \frac{2\Phi}{c^2}\Bigr)(\dd x^2 + \dd y^2 + \dd z^2)
$$

在一阶近似下满足全部十个方程。
:::

::: proof
**运动。**慢速粒子有$\dd x^0/\dd\tau \approx c$和$\dd x^i/\dd\tau \ll c$，所以测地线方程为$\ddot x^i = -c^2\Gamma^i{}_{00}$。在静态场中，准确到一阶，

$$
\Gamma^i{}_{00} = \tfrac12g^{i\sigma}(2\partial_0g_{\sigma0} - \partial_\sigma g_{00}) = -\tfrac12\partial_ih_{00}
$$

于是$\ddot x^i = \tfrac12c^2\partial_ih_{00}$；若$h_{00} = -2\Phi/c^2$，它就等于$-\partial_i\Phi$。（还可以加上一个常量；如果两边在远处都为零，这个常量就是零。）

**曲率。**在$R_{00} = \partial_\lambda\Gamma^\lambda{}_{00} - \partial_0\Gamma^\lambda{}_{\lambda0} + \Gamma\Gamma - \Gamma\Gamma$中，时间导数为零，乘积项是二阶小量。因此

$$
R_{00} = \partial_i\Gamma^i{}_{00} = -\tfrac12\nabla^2h_{00} = \frac{\nabla^2\Phi}{c^2}.
$$

**源。**除微小修正外，$T_{00} = \rho c^2$，$T = -\rho c^2$，而且$g_{00} \approx -1$。所以

$$
T_{00} - \tfrac12Tg_{00} = \rho c^2 - \tfrac12\rho c^2 = \tfrac12\rho c^2 .
$$

$00$方程就是$\nabla^2\Phi/c^2 = \tfrac12\kappa\rho c^2$，正如定理所述；再由$\tfrac12\kappa c^4 = 4\pi G$得出$\kappa$。

**其他分量。**试取$g_{ij} = (1 - 2\Psi/c^2)\delta_{ij}$，其中$\Psi$是另一个静态函数。准确到一阶，

$$
\Gamma^0{}_{0i} = \frac{\partial_i\Phi}{c^2}, \qquad \Gamma^i{}_{jk} = -\frac{1}{c^2}\bigl(\delta_{ij}\partial_k\Psi + \delta_{ik}\partial_j\Psi - \delta_{jk}\partial_i\Psi\bigr), \qquad \Gamma^\lambda{}_{\lambda k} = \frac{\partial_k(\Phi - 3\Psi)}{c^2}.
$$

于是$R_{0i} = 0$，并且

$$
R_{jk} = \partial_i\Gamma^i{}_{jk} - \partial_j\Gamma^\lambda{}_{\lambda k} = \frac{1}{c^2}\bigl[\delta_{jk}\nabla^2\Psi + \partial_j\partial_k(\Psi - \Phi)\bigr].
$$

源为$\kappa(T_{jk} - \tfrac12Tg_{jk}) = \tfrac12\kappa\rho c^2\,\delta_{jk} = (4\pi G\rho/c^2)\,\delta_{jk}$。当$\Psi = \Phi$时两边相等。
:::

[[gravitation/equivalence]]中只能引用的度规，现在推导出来了。它的时间部分与空间部分系数相等，使光线偏折加倍，这一点来自$jk$方程。

::: example 时空有多硬？ {#ex-stiff}
求$\kappa$的数值，以及平均密度为$5514\,\mathrm{kg/m^3}$的地球内部的曲率标量。它对应多大的长度？
::: solution
$$
\kappa = \frac{8\pi\times 6.674\times 10^{-11}}{(2.998\times 10^{8})^4} = 2.08\times 10^{-43}\,\mathrm{N^{-1}}.
$$

如果把“曲率$= \kappa\,\times$应力”看作一条弹性定律，这个数值说明时空极其坚硬。对冷物质$R = -\kappa T = \kappa\rho c^2 = 8\pi G\rho/c^2$，所以

$$
R = 1.866\times 10^{-26}\,\mathrm{m/kg}\times 5514\,\mathrm{kg/m^3} = 1.03\times 10^{-22}\,\mathrm{m^{-2}}.
$$

相应的长度是$R^{-1/2} = 9.9\times 10^{10}\,\mathrm m$，为日地距离的三分之二。地球远小于这个尺度，其内部的几何与欧几里得几何只相差约$10^9$分之一。然而苹果的重量全部来自这点微小的曲率：设地球半径为$r_\oplus$，则$\tfrac16c^2R\,r_\oplus = \tfrac43\pi G\rho\,r_\oplus = 9.8\,\mathrm{m/s^2}$。
:::
:::

## 方程说了什么 {#meaning}

爱因斯坦方程的含义可以不用指标来表述。取一小团彼此相对静止的试验粒子，放手让它们自由下落。

::: proposition 收缩的小球 {#prop-ball}
在小球中心的局部惯性系中，设物质的密度为$\rho$，沿三个坐标轴的压强为$p_x, p_y, p_z$，则在释放的瞬间，小球的体积$V$满足

$$
\frac{\ddot V}{V} = -4\pi G\Bigl(\rho + \frac{p_x + p_y + p_z}{c^2}\Bigr).
$$ {#eq-ball}
:::

::: proof
粒子相对于中心的分离矢量$\xi^i$满足测地偏离方程[[general-relativity/curvature#eq-deviation]]，当$u^\mu = (c, 0, 0, 0)$时它化为$\ddot\xi^i = -c^2R^i{}_{0j0}\,\xi^j$。经过很短的时间$t$，小球经历了线性映射$\xi^i(t) = (\delta^i_j - \tfrac12c^2t^2R^i{}_{0j0})\,\xi^j(0)$，体积乘上了矩阵的行列式，准确到这一阶即$1 - \tfrac12c^2t^2R^i{}_{0i0}$。因为$R^0{}_{000} = 0$，这个迹就是$R^\lambda{}_{0\lambda0} = R_{00}$，于是$\ddot V/V = -c^2R_{00}$。在[[#eq-trace-reversed]]中取$g_{00} = -1$和$T = -T_{00} + \sum_iT_{ii}$，得

$$
R_{00} = \frac{8\pi G}{c^4}\Bigl(T_{00} + \tfrac12T\Bigr) = \frac{4\pi G}{c^4}\Bigl(T_{00} + \sum_iT_{ii}\Bigr) = \frac{4\pi G}{c^2}\Bigl(\rho + \frac{p_x + p_y + p_z}{c^2}\Bigr).
$$
:::

这个命题包含了整个理论。如果[[#eq-ball]]对以任意速度自由下落的观测者都成立，那么对每个类时的$u^\mu$，$R_{\mu\nu}u^\mu u^\nu$都等于相应的源，这就完全确定了对称张量$R_{\mu\nu}$。在真空中，准确到这一阶，小球的体积保持不变，而潮汐力改变它的形状。

[[#eq-ball]]括号中的量是**主动引力质量密度**。重复[[#thm-newtonian]]中$R_{00}$的计算但不略去$p$，对弱场中的静态流体得到

$$
\nabla^2\Phi = 4\pi G\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$ {#eq-active-mass}

对盒子里的光，$p = \rho c^2/3$，源是$2\rho$。差额由盒壁补足：任何静态孤立物体的应力对全空间积分都为零（[[#exr-laue]]），所以盒壁中的张力贡献$-E/c^2$，远处感受到的引力只由能量决定。

::: widget plot
f: 1/sqrt(1 - x^2); (1 + x^2)/sqrt(1 - x^2)
x: 0, 0.95
y: 0, 6
labels: 能量密度 / $nmc^2$; 主动引力质量密度 / $nm$
caption: [[#ex-gas]]中的气体：单位体积内有$n$个粒子，速率都是$\beta$（横轴）。下面的曲线是总能量与静能之比，上面的曲线再加上三倍压强。两条曲线起初分开得很慢：$\beta = 0.1$时主动引力质量只比能量大$1\%$，$\beta = 0.5$时大$25\%$。当$\beta \to 1$时比值趋于$2$，即光的数值。
:::

::: example 真实恒星中压强重要吗？ {#ex-real-pressure}
比较$3p/c^2$与$\rho$：(a) 在太阳中心，$\rho = 1.5\times 10^{5}\,\mathrm{kg/m^3}$，$p = 2.5\times 10^{16}\,\mathrm{Pa}$；(b) 在中子星核心，典型模型给出$\rho = 8\times 10^{17}\,\mathrm{kg/m^3}$，$p = 1.3\times 10^{34}\,\mathrm{Pa}$。
::: solution
(a) $\rho c^2 = 1.35\times 10^{22}\,\mathrm{J/m^3}$，所以$3p/(\rho c^2) = 7.5\times 10^{16}/1.35\times 10^{22} = 5.6\times 10^{-6}$。牛顿理论的恒星结构是可靠的。

(b) $\rho c^2 = 7.19\times 10^{34}\,\mathrm{J/m^3}$，所以$3p/(\rho c^2) = 3.9\times 10^{34}/7.19\times 10^{34} = 0.54$。支撑恒星的压强，反而使中心的引力又增强了一半。中子星序列以坍缩告终，根源就在这里，见[[general-relativity/spherical-spacetimes]]。
:::
:::

::: quiz
下列哪一种情形有$R = 0$但$R_{\mu\nu} \neq 0$？
- [ ] 恒星外部的真空
- [x] 充满静电场的区域
- [ ] 一团冷尘埃
- [ ] 平直时空
::: solution
由[[#eq-trace-reversed]]，$R = -\kappa T$，所以凡是$T_{\mu\nu}$的迹为零的地方$R$都为零。电磁场的张量[[#eq-em]]无迹但不为零，所以$R = 0$而$R_{\mu\nu} = \kappa T_{\mu\nu} \neq 0$。恒星外部$R_{\mu\nu} = 0$完全成立（那里的曲率全是外尔曲率）。尘埃有$T = -\rho c^2$，所以$R \neq 0$。
:::
:::

## 宇宙学常数 {#lambda}

洛夫洛克定理还允许多一项。一般的方程是

$$
G_{\mu\nu} + \Lambda\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu},
$$ {#eq-lambda}

其中$\Lambda$是**宇宙学常数**，单位为$\mathrm{m^{-2}}$。这时迹为$-R + 4\Lambda = \kappa T$，迹反转形式变成$R_{\mu\nu} = \kappa(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}) + \Lambda g_{\mu\nu}$。对$00$分量重复弱场计算，得

$$
\nabla^2\Phi = 4\pi G\Bigl(\rho + \frac{3p}{c^2}\Bigr) - \Lambda c^2, \qquad \text{故在质量 } M \text{ 外部：}\quad \ddot r = -\frac{GM}{r^2} + \frac{\Lambda c^2}{3}\,r .
$$ {#eq-lambda-newton}

正的$\Lambda$是一种随距离增大的斥力。把新的一项移到[[#eq-lambda]]的右边，它就是一个能量动量张量$T^{\Lambda}_{\mu\nu} = -(\Lambda c^4/8\pi G)\,g_{\mu\nu}$，相当于具有下列密度和压强的理想流体：

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2 .
$$

这就是[[#ex-moving-fluid]]中$w = -1$的流体。对所有惯性观测者都一样的真空，其能量动量张量只能是$g_{\mu\nu}$的倍数，所以就引力而言，真空能量与宇宙学常数是一回事。它的主动引力质量密度$\rho_\Lambda + 3p_\Lambda/c^2 = -2\rho_\Lambda$为负，这就是斥力的来源。

::: widget plot
f: -1/x^2 + L*x; -1/x^2
x: 0.3, 2.5
y: -6, 6
sliders: L=1:0:4:0.05
labels: 有$\Lambda$; 牛顿
caption: 质量$M$附近的径向加速度[[#eq-lambda-newton]]，$r$以$r_0 = (3GM/\Lambda_0c^2)^{1/3}$为单位，$L = \Lambda/\Lambda_0$。$L = 1$时引力与斥力在$x = 1$处平衡。把$L$增大到$4$，平衡点也只内移到$x = 0.63$；减小到$0.2$，它外移到$1.71$。静止在平衡点的物体处于不稳定平衡。爱因斯坦1917年的静态宇宙有同样的缺陷。
:::

::: example 测得的真空能量 {#ex-lambda-size}
普朗克卫星给出的参数是$H_0 = 67.4\,\mathrm{km\,s^{-1}\,Mpc^{-1}} = 2.184\times 10^{-18}\,\mathrm{s^{-1}}$和$\Omega_\Lambda = 0.685$，其中$\Omega_\Lambda = \Lambda c^2/(3H_0^2)$（[[gravitation/cosmology]]）。求$\Lambda$和$\rho_\Lambda$，并与一个无质量量子场的零点能比较，模式计到普朗克波数$1/\ell_P$为止，$\ell_P = 1.616\times 10^{-35}\,\mathrm m$。
::: solution
$$
\Lambda = \frac{3\Omega_\Lambda H_0^2}{c^2} = \frac{3\times 0.685\times(2.184\times 10^{-18})^2}{8.988\times 10^{16}} = 1.09\times 10^{-52}\,\mathrm{m^{-2}},
$$

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G} = 5.84\times 10^{-27}\,\mathrm{kg/m^3}, \qquad \rho_\Lambda c^2 = 5.25\times 10^{-10}\,\mathrm{J/m^3}.
$$

这相当于每立方米三四个质子的静质量。长度$\Lambda^{-1/2} = 9.6\times 10^{25}\,\mathrm m$是一百亿光年：$\Lambda$只对整个宇宙的尺度才有意义。

波数为$k$的模式的零点能是$\tfrac12\hbar ck$，单位体积内有$\dd^3k/(2\pi)^3$个模式。截断在$K$时，能量密度为

$$
\int_0^K\frac{4\pi k^2\,\dd k}{(2\pi)^3}\,\frac{\hbar ck}{2} = \frac{\hbar cK^4}{16\pi^2}.
$$

取$K = 1/\ell_P$，结果是$2.9\times 10^{111}\,\mathrm{J/m^3}$，比测量值大$6\times 10^{120}$倍。要与观测相符，求和必须截止在$K^{-1} = 0.025\,\mathrm{mm}$，而电动力学在这个长度上已经得到很好的检验。这个估计很粗糙，而且在量子场论中真空能量是需要重正化的参数，并不是理论的预言。但是没有人能令人信服地说明，为什么总和如此之小却又不为零。这就是**宇宙学常数问题**。
:::
:::

::: quiz
一个气缸里除了密度为$\rho_\Lambda c^2 > 0$的真空能量外什么也没有，气缸外没有真空能量。你缓慢地把活塞向外拉，使体积增加$\Delta V$。会发生什么？
- [ ] 真空把活塞向外推，它的能量密度下降。
- [ ] 不做功，因为气缸是空的。
- [x] 你做功$\rho_\Lambda c^2\,\Delta V$：真空把活塞向里拉。
- [ ] 你做功$\tfrac13\rho_\Lambda c^2\,\Delta V$。
::: solution
真空的能量密度是固定的，所以气缸内的能量增加$\rho_\Lambda c^2\,\Delta V$，必须由你提供。对气缸内容物所做的功是$-p\,\Delta V$，所以$p = -\rho_\Lambda c^2$：真空处于张紧状态。这并不使$\Lambda$成为吸引作用。均匀的张力对任何物体都不产生合力，决定一团粒子如何膨胀的是它的负的主动引力质量密度$-2\rho_\Lambda$。
:::
:::

## 十个方程，其中六个是动力学方程 {#counting}

爱因斯坦方程有十个分量，对应十个函数$g_{\mu\nu}$。它不应当把十个函数全部确定下来，因为坐标可以自由选取：四个函数$x'^\mu(x)$可以任意选择而不改变物理。比安基恒等式使这笔账恰好对得上。

::: proposition 约束方程 {#prop-constraints}
四个分量$G^{0\nu}$不含度规对时间的二阶导数。
:::

::: proof
把$\nabla_\mu G^{\mu\nu} = 0$写开：

$$
\partial_0G^{0\nu} = -\partial_iG^{i\nu} - \Gamma^\mu{}_{\mu\lambda}G^{\lambda\nu} - \Gamma^\nu{}_{\mu\lambda}G^{\mu\lambda}.
$$

右边至多含有度规对时间的二阶导数，因为$G$含二阶导数，$\Gamma$含一阶导数，而$\partial_i$不增加时间导数。这是对任何度规都成立的恒等式。如果$G^{0\nu}$含有对时间的二阶导数，左边就会出现三阶导数，而没有任何项能与之相消。
:::

所以四个方程$G^{0\nu} = \kappa T^{0\nu}$是**约束**：它们限制$g_{\mu\nu}$和$\partial_0g_{\mu\nu}$的初始值，就像电动力学中的高斯定律$\nabla\cdot\mathbf E = \rho/\varepsilon_0$。其余六个方程$G^{ij} = \kappa T^{ij}$支配演化。同一个恒等式还表明，如果约束在某一时刻成立，而演化方程始终成立，那么约束永远成立。十个函数中，四个可以通过选择坐标来规定，另外四个被约束所限定。每一点剩下两个，就是[[general-relativity/gravitational-radiation]]中引力波的两种偏振。

## 由作用量得到爱因斯坦方程 {#action}

通往场方程的另一条路从变分原理出发，如同[[analytical-mechanics/lagrangian]]。作用量必须是标量，所以被积函数是一个标量乘以不变体积元$\sqrt{-g}\,\dd^4x$[[general-relativity/tensors#eq-volume]]。由度规的二阶导数构成的最简单的标量是$R$。包含物质的**爱因斯坦–希尔伯特作用量**为

$$
S = \frac{c^3}{16\pi G}\int(R - 2\Lambda)\sqrt{-g}\,\dd^4x + S_M, \qquad S_M = \frac1c\int\mathcal L_M\sqrt{-g}\,\dd^4x,
$$ {#eq-action}

其中$\dd^4x = c\,\dd t\,\dd^3x$，$\mathcal L_M$是物质的拉格朗日密度，单位为$\mathrm{J/m^3}$。能量动量张量**定义**为$S_M$对度规变化的响应：

$$
\delta S_M = -\frac{1}{2c}\int T_{\mu\nu}\,\delta g^{\mu\nu}\sqrt{-g}\,\dd^4x, \qquad\text{即}\qquad T_{\mu\nu} = -\frac{2}{\sqrt{-g}}\,\frac{\delta(\sqrt{-g}\,\mathcal L_M)}{\delta g^{\mu\nu}}.
$$ {#eq-stress-from-action}

它按构造就是对称的；它守恒，是因为作用量不依赖于坐标（[[#exr-diffeo]]）。

::: theorem 希尔伯特变分原理 {#thm-hilbert}
对所有在积分区域边界上连同一阶导数都为零的变分$\delta g^{\mu\nu}$，作用量[[#eq-action]]取驻值，当且仅当爱因斯坦方程[[#eq-lambda]]成立。
:::

::: proof
被积函数是$\sqrt{-g}\,(g^{\mu\nu}R_{\mu\nu} - 2\Lambda)$。其中有三个量在变化：$g^{\mu\nu}$、$\sqrt{-g}$和$R_{\mu\nu}$。

**行列式。**对任何可逆矩阵，$\delta\ln\abs{\det g} = \tr(g^{-1}\delta g)$，所以$\delta g = g\,g^{\mu\nu}\delta g_{\mu\nu}$。由$g^{\mu\nu}g_{\mu\nu} = 4$得$g^{\mu\nu}\delta g_{\mu\nu} = -g_{\mu\nu}\delta g^{\mu\nu}$。因此

$$
\delta\sqrt{-g} = \frac{-\delta g}{2\sqrt{-g}} = -\tfrac12\sqrt{-g}\,g_{\mu\nu}\,\delta g^{\mu\nu}.
$$ {#eq-delta-det}

**里奇张量。**联络的变化$\delta\Gamma^\rho{}_{\mu\nu}$是两个联络之差，变换律中的非齐次项相消，所以它是张量。在任一事件处选用使$\Gamma = 0$的坐标。在那里

$$
\delta R^\rho{}_{\sigma\mu\nu} = \partial_\mu\delta\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\delta\Gamma^\rho{}_{\mu\sigma} = \nabla_\mu\delta\Gamma^\rho{}_{\nu\sigma} - \nabla_\nu\delta\Gamma^\rho{}_{\mu\sigma},
$$ {#eq-palatini}

因为乘积$\Gamma\,\delta\Gamma$在该事件处为零。等式的两端都是张量，所以它们在一切坐标系中、在每个事件处都相等。这就是**帕拉蒂尼恒等式**。把$\rho$与$\mu$缩并，乘以$g^{\sigma\nu}$，并利用$\nabla g = 0$把度规移到导数里面：

$$
g^{\sigma\nu}\delta R_{\sigma\nu} = \nabla_\rho v^\rho, \qquad v^\rho = g^{\sigma\nu}\delta\Gamma^\rho{}_{\nu\sigma} - g^{\sigma\rho}\delta\Gamma^\lambda{}_{\lambda\sigma}.
$$

因为$\sqrt{-g}\,\nabla_\rho v^\rho = \partial_\rho(\sqrt{-g}\,v^\rho)$，它的积分是一个边界项，只涉及边界上的$\delta g$和$\partial\delta g$，而按假设它们为零。

**合并。**剩下的是

$$
\delta S = \int\Bigl[\frac{c^3}{16\pi G}\Bigl(R_{\mu\nu} - \tfrac12Rg_{\mu\nu} + \Lambda g_{\mu\nu}\Bigr) - \frac{1}{2c}T_{\mu\nu}\Bigr]\delta g^{\mu\nu}\sqrt{-g}\,\dd^4x .
$$

变分$\delta g^{\mu\nu}$在区域内部是任意的，方括号中的量是对称的，所以对一切变分都有$\delta S = 0$，恰好等价于方括号为零。乘以$16\pi G/c^3$，就得到[[#eq-lambda]]。
:::

::: remark 边界项
必须在边界上固定一阶导数，这并不常见。原因在于$R$含有度规的二阶导数。如果在边界上只固定度规，就必须给作用量补上吉本斯–霍金–约克项$\frac{c^3}{8\pi G}\oint\epsilon K\sqrt{\abs h}\,\dd^3y$，其中$K$是边界外曲率的迹，$h$是边界诱导度规的行列式，$\epsilon = \pm1$视边界法向为类空还是类时而定。它抵消了$\delta g$的法向导数，而不影响场方程。具体计算见Poisson的《相对论者的工具箱》（*A Relativist's Toolkit*）第4章。
:::

::: example 由作用量得到电磁场的能量动量张量 {#ex-em-action}
自由电磁场的拉格朗日密度为$\mathcal L = -\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}$。由[[#eq-stress-from-action]]推导[[#eq-em]]。
::: solution
把度规明确写出来：$\mathcal L = -\frac{1}{4\mu_0}g^{\mu\alpha}g^{\nu\beta}F_{\mu\nu}F_{\alpha\beta}$。带下指标的场$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$不含度规，因为克里斯托费尔符号在反对称组合中相消。两个逆度规的贡献相等：

$$
\delta\mathcal L = -\frac{1}{2\mu_0}F_{\mu\alpha}F_\nu{}^\alpha\,\delta g^{\mu\nu}.
$$

利用[[#eq-delta-det]]，

$$
\delta(\sqrt{-g}\,\mathcal L) = \sqrt{-g}\Bigl(-\frac{1}{2\mu_0}F_{\mu\alpha}F_\nu{}^\alpha - \tfrac12g_{\mu\nu}\mathcal L\Bigr)\delta g^{\mu\nu}.
$$

乘以$-2/\sqrt{-g}$，得

$$
T_{\mu\nu} = \frac{1}{\mu_0}F_{\mu\alpha}F_\nu{}^\alpha + g_{\mu\nu}\mathcal L = \frac{1}{\mu_0}\Bigl(F_{\mu\alpha}F_\nu{}^\alpha - \tfrac14g_{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\Bigr).
$$

符号可以用纯电场来检验：$T_{00} = \frac{1}{\mu_0}(E^2/c^2) - \frac{1}{2\mu_0}(E^2/c^2) = \tfrac12\varepsilon_0E^2$，确实是正的。
:::
:::

## 能量条件 {#energy-conditions}

爱因斯坦方程本身什么也不禁止：随便写下一个度规，算出$G_{\mu\nu}$，再把结果称为$\kappa T_{\mu\nu}$就行了。关于黑洞和奇点的一般定理，需要合理的物质所共有的某种性质。

::: definition 能量条件 {#def-energy-conditions}
在每个事件处，对所有类时矢量$t^\mu$和所有类光矢量$k^\mu$：

- **类光能量条件**（NEC）：$T_{\mu\nu}k^\mu k^\nu \geq 0$；
- **弱能量条件**（WEC）：$T_{\mu\nu}t^\mu t^\nu \geq 0$，即没有观测者会测到负的能量密度；
- **强能量条件**（SEC）：$\bigl(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}\bigr)t^\mu t^\nu \geq 0$；
- **主导能量条件**（DEC）：WEC成立，并且当$t^\mu$指向未来时，$-T^\mu{}_\nu t^\nu$类时或类光且指向未来，即没有观测者会看到能量流动得比光快。
:::

由[[#eq-trace-reversed]]，当$\Lambda = 0$时SEC就是$R_{\mu\nu}t^\mu t^\nu \geq 0$：根据[[#prop-ball]]，引力从不把一团粒子推散。[[general-relativity/horizons]]中用的就是这种形式。对理想流体，每个条件都是$\rho c^2$与$p$之间的不等式，证明见[[#exr-energy]]：

| 条件 | 理想流体 | 冷物质 | 辐射 | 真空，$\rho_\Lambda > 0$ |
|---|---|---|---|---|
| NEC | $\rho c^2 + p \geq 0$ | 满足 | 满足 | 恰好满足 |
| WEC | $\rho \geq 0$且$\rho c^2 + p \geq 0$ | 满足 | 满足 | 满足 |
| SEC | $\rho c^2 + p \geq 0$且$\rho c^2 + 3p \geq 0$ | 满足 | 满足 | **不满足** |
| DEC | $\rho c^2 \geq \abs p$ | 满足 | 满足 | 满足 |

DEC蕴含WEC，WEC蕴含NEC。SEC也蕴含NEC，但它名为“强”，却并不蕴含WEC。暗能量和驱动暴胀的场违反强能量条件，它们正是因此使膨胀加速。量子场可以在局部违反全部四个条件，例如在卡西米尔实验的两块平板之间。所以这些条件是普通物质的性质，不是自然定律。

::: history 1915年11月
1912至1913年间，爱因斯坦（Einstein）和格罗斯曼（Marcel Grossmann）在苏黎世考虑过用里奇张量作场方程的左边。他们认为它在极限下得不出牛顿理论，因而放弃了它，并发表了“纲要”（*Entwurf*）理论，其方程不是广义协变的。爱因斯坦为这个理论辩护了两年多，1915年夏天还应希尔伯特（David Hilbert）之邀在格丁根讲授它。到了秋天，他对它失去了信心：它给出的水星近日点进动不对，在旋转参考系中也不成立。

随后他在接连四个星期四向普鲁士科学院提交了四篇论文。11月4日，他回到黎曼张量，但方程只在行列式为一的变换下协变。11月11日，他提出$R_{\mu\nu} \propto T_{\mu\nu}$，也就是[[#prop-ricci-fails]]中的方程。它要求$T$为常量，而他假定$T = 0$，理由是一切物质归根结底也许都是电磁性的。11月18日，他得到了水星的$43''$，这只需要真空方程。11月25日，他加上含迹的一项，得到了最终的方程，写成[[#eq-trace-reversed]]的形式。他当时不知道缩并的比安基恒等式，而是用直接的论证说明了守恒。

希尔伯特在研究同一个问题，他用的是把引力和电磁合在一起的变分原理，那个月里两人书信不断。他于11月20日在格丁根报告了自己的论文，比爱因斯坦的最后一篇早五天。1916年刊印的版本明确写有场方程。现存的校样日期为1915年12月6日，科里（Leo Corry）、雷恩（Jürgen Renn）和施塔赫尔（John Stachel）在1997年作了分析：其中有作用量，但没有明确写出的场方程；有一页被裁去了一部分，那里原来写着什么已不得而知。希尔伯特本人把这个理论归功于爱因斯坦。爱因斯坦在1917年加上了宇宙学项，帕拉蒂尼（Attilio Palatini）于1919年发表了以他命名的恒等式。
:::

## 后续内容 {#leads}

[[general-relativity/spherical-spacetimes]]在球对称条件下求解这个方程：恒星外部、恒星内部，以及电荷周围。能量条件将在[[general-relativity/horizons]]中再次出现，由它们可以推出光线会聚并形成奇点。[[general-relativity/gravitational-radiation]]把方程线性化，得到波动；[[general-relativity/cosmological-spacetimes]]把它用于整个宇宙，那时$\Lambda$将扮演主角。

::: summary
- 能量动量张量$T^{\mu\nu}$包含能量和动量的密度与流动。理想流体有$T^{\mu\nu} = (\rho + p/c^2)u^\mu u^\nu + pg^{\mu\nu}$。
- $\nabla_\mu T^{\mu\nu} = 0$给出运动方程：对流体是相对论性欧拉方程，对尘埃是测地线。只有存在基林矢量时，它才给出守恒的总量。
- $G_{\mu\nu} + \Lambda g_{\mu\nu} = (8\pi G/c^4)T_{\mu\nu}$。左边散度为零，由洛夫洛克定理，它是四维中唯一的二阶选择。$R_{\mu\nu} \propto T_{\mu\nu}$会迫使$T$为常量。
- 牛顿极限定出常量。迹反转形式为$R_{\mu\nu} = (8\pi G/c^4)(T_{\mu\nu} - \tfrac12Tg_{\mu\nu})$，真空中$R_{\mu\nu} = 0$。
- 压强产生引力：一团自由粒子的收缩满足$\ddot V/V = -4\pi G(\rho + 3p/c^2)$。
- $\Lambda$等价于$p = -\rho c^2$的真空能量。它的测量值是$1.1\times 10^{-52}\,\mathrm{m^{-2}}$，约为粗略估计的$10^{120}$分之一。
- 十个方程中有四个是对初始数据的约束，又有四个函数是坐标的选择。剩下两个自由度。
- 作用量$\frac{c^3}{16\pi G}\int(R - 2\Lambda)\sqrt{-g}\,\dd^4x$给出同样的方程，而$T_{\mu\nu}$是物质作用量对度规的响应。
:::

## 习题 {#exercises}

::: exercise 水中的曲率 {level=1 check="1.87"}
水的密度为$1000\,\mathrm{kg/m^3}$，压强可以忽略。求水箱内的曲率标量$R$，以$10^{-23}\,\mathrm{m^{-2}}$为单位，取三位有效数字。
::: solution
$\Lambda = 0$的爱因斯坦方程的迹为$R = -\kappa T$，而$p \ll \rho c^2$时$T = -\rho c^2$。所以

$$
R = \frac{8\pi G}{c^4}\,\rho c^2 = \frac{8\pi G\rho}{c^2} = \frac{8\pi\times 6.6743\times 10^{-11}\times 1000}{8.98755\times 10^{16}}\,\mathrm{m^{-2}} = 1.87\times 10^{-23}\,\mathrm{m^{-2}}.
$$

水面上的大气压$10^5\,\mathrm{Pa}$对它的改变只有$3p/(\rho c^2) \approx 3\times 10^{-15}$。
:::
:::

::: exercise 地球内部的真空能量 {level=1 check="6.3"}
地球是半径$6371\,\mathrm{km}$的球。真空能量密度$\rho_\Lambda = 5.84\times 10^{-27}\,\mathrm{kg/m^3}$在地球体积内贡献多少毫克的质量？取两位有效数字。
::: solution
体积为$\tfrac43\pi(6.371\times 10^{6})^3 = 1.083\times 10^{21}\,\mathrm{m^3}$，所以质量为

$$
5.84\times 10^{-27}\times 1.083\times 10^{21}\,\mathrm{kg} = 6.3\times 10^{-6}\,\mathrm{kg},
$$

即$6.3$毫克，而岩石和铁共有$6\times 10^{24}\,\mathrm{kg}$。
:::
:::

::: exercise 运动的光子气体 {level=1 check="7/4"}
一个装满各向同性辐射（$p = \tfrac13\rho c^2$）的盒子以$0.6c$从你身边经过。你测得的能量密度与固有能量密度$\rho c^2$之比是多少？
::: solution
在[[#ex-moving-fluid]]中取$w = \tfrac13$和$\beta^2 = 0.36$，

$$
\frac{T^{00}}{\rho c^2} = \frac{1 + w\beta^2}{1 - \beta^2} = \frac{1 + 0.12}{0.64} = 1.75 = \frac74 .
$$

尘埃给出的则是$1/0.64 = 1.5625$。多出的部分来自压强。
:::
:::

::: exercise 真空在哪里与太阳平衡 {level=2 check="3.63e2"}
如果银河系中没有别的天体，在离太阳多远处（以光年计，$1\,\mathrm{ly} = 9.461\times 10^{15}\,\mathrm m$，取三位有效数字），$\Lambda = 1.09\times 10^{-52}\,\mathrm{m^{-2}}$的斥力等于太阳的引力？
::: solution
在[[#eq-lambda-newton]]中令$\ddot r = 0$：$r^3 = 3GM_\odot/(\Lambda c^2)$。于是

$$
r = \left(\frac{3\times 1.327124\times 10^{20}}{1.09\times 10^{-52}\times 8.98755\times 10^{16}}\right)^{1/3}\mathrm m = (4.064\times 10^{55})^{1/3}\,\mathrm m = 3.44\times 10^{18}\,\mathrm m = 363\,\mathrm{ly}.
$$

在地球轨道处，斥力与引力之比为$(1.496\times 10^{11}/3.44\times 10^{18})^3 = 8\times 10^{-23}$，所以在太阳系中从未察觉到$\Lambda$。对$10^{15}M_\odot$的星系团，这个距离要大$10^5$倍，为$11\,\mathrm{Mpc}$：更大的系统会被膨胀拉开。
:::
:::

::: exercise 热有重量 {level=2 check="32.7"}
(a) 证明：在$g_{00} = -e^{2\alpha}$的静态度规中，处于平衡的光子气体满足$Te^{\alpha} = \text{常量}$，这里$T$是当地温度计测得的温度。(b) 在地球表面附近，一根高$1000\,\mathrm m$的气柱在$300\,\mathrm K$下处于热平衡，其底部比顶部热多少皮开（$10^{-12}\,\mathrm K$）？
::: hint
在[[#eq-static-fluid]]中用$p = \tfrac13\rho c^2$和$\rho c^2 \propto T^4$。
:::
::: solution
(a) 由$\rho c^2 = 3p$，[[#eq-static-fluid]]化为$\partial_ip = -4p\,\partial_i\alpha$，所以$pe^{4\alpha}$是常量。因为$p \propto T^4$，$Te^\alpha$是常量。这就是**托尔曼–埃伦费斯特定律**。凡是与这种辐射接触的物体，不论由什么构成，都必须服从它，否则就可以让热量永不停息地循环流动。它就是引力红移：向上运动的光子到达时变红，平衡要求它们与顶部较冷的气体相匹配。

(b) 在弱场中$e^\alpha \approx 1 + gh/c^2$，所以

$$
\Delta T = T\,\frac{gh}{c^2} = 300\,\mathrm K\times\frac{9.80\times 1000}{8.98755\times 10^{16}} = 3.27\times 10^{-11}\,\mathrm K = 32.7\,\mathrm{pK}.
$$
:::
:::

::: exercise 从外面看光盒 {level=2 #exr-laue}
证明**冯·劳厄定理**：对平直时空中的静态孤立物体，$\int T^{ij}\,\dd^3x = 0$对所有$i, j$成立。由此推出：准确到场的一阶，引言中那只装光的盒子（包括盒壁）对远处物体的吸引，相当于质量等于其总能量除以$c^2$的物体。
::: hint
考虑$\partial_k(x^iT^{kj})$。
:::
::: solution
对静态物体$\partial_0T^{0j} = 0$，所以守恒律给出$\partial_kT^{kj} = 0$。于是

$$
\partial_k(x^iT^{kj}) = \delta^i_kT^{kj} + x^i\partial_kT^{kj} = T^{ij}.
$$

在比物体更大的区域上积分。由高斯定理，左边化为$x^iT^{kj}$的面积分，而在该曲面上$T^{kj} = 0$。所以$\int T^{ij}\,\dd^3x = 0$。

在静态弱场中，势满足$\nabla^2\Phi = 4\pi G(\rho + \sum_iT^{ii}/c^2)$，这是[[#eq-active-mass]]在各方向压强不等时的形式，计算与[[#prop-ball]]相同。在远处$\Phi = -GM/r$，其中

$$
M = \int\Bigl(\rho + \frac1{c^2}\sum_iT^{ii}\Bigr)\dd^3x = \int\rho\,\dd^3x + 0 .
$$

$\rho c^2$的积分是光和盒壁的总能量。光对第二项的贡献是$\int\sum_iT^{ii}\,\dd^3x = 3pV = E$，所以盒壁中应力的贡献恰好是$-E$：盒壁处于张紧状态。加倍的吸引只有处在光内部的物体才能感受到。
:::
:::

::: exercise 作为流体的标量场 {level=2 #exr-scalar}
标量场的拉格朗日密度为$\mathcal L = -\tfrac12g^{\mu\nu}\partial_\mu\varphi\,\partial_\nu\varphi - U(\varphi)$。(a) 求$T_{\mu\nu}$。(b) 证明惯性系中的均匀场$\varphi(t)$是理想流体，求出$\rho$和$p$，并证明$U \geq 0$时$-1 \leq w \leq 1$。(c) 它在什么时候违反强能量条件？
::: solution
(a) $\varphi$和$\partial_\mu\varphi$都不涉及度规，所以$\delta\mathcal L = -\tfrac12\partial_\mu\varphi\,\partial_\nu\varphi\,\delta g^{\mu\nu}$。由[[#eq-delta-det]]和[[#eq-stress-from-action]]，

$$
T_{\mu\nu} = \partial_\mu\varphi\,\partial_\nu\varphi + g_{\mu\nu}\mathcal L .
$$

(b) 由$\partial_0\varphi = \dot\varphi/c$和$\partial_i\varphi = 0$，有$\mathcal L = \dot\varphi^2/(2c^2) - U$。于是$T_{00} = \dot\varphi^2/c^2 - \mathcal L$，$T_{ij} = \mathcal L\,\delta_{ij}$，所以

$$
\rho c^2 = \frac{\dot\varphi^2}{2c^2} + U, \qquad p = \frac{\dot\varphi^2}{2c^2} - U .
$$

记$K = \dot\varphi^2/(2c^2) \geq 0$。当$U \geq 0$且二者不同时为零时，$w = (K - U)/(K + U)$介于$-1$（$K = 0$）和$1$（$U = 0$）之间。

(c) $\rho c^2 + p = 2K \geq 0$总成立，而$\rho c^2 + 3p = 4K - 2U$。当$U > 2K$，即势能大于动能的两倍时，SEC被违反。在势中缓慢滚动的场因此产生斥力，这就是[[general-relativity/cosmological-spacetimes]]中暴胀的机制。
:::
:::

::: exercise 理想流体的能量条件 {level=3 #exr-energy}
证明能量条件一节表格第二列中的不等式。
::: hint
在流体静止系中，每个类时单位矢量都可写成$t^\mu = \gamma(u^\mu/c + \beta n^\mu)$，其中$n^\mu$是与$u^\mu$正交的类空单位矢量，$0 \leq \beta < 1$。关于$\beta^2$为线性的表达式在一个区间上非负，当且仅当它在两个端点处非负。
:::
::: solution
把$t^\mu$或$k^\mu$乘以常数不改变任何一个符号，而且前三个条件与$t^\mu$指向过去还是未来无关，所以只需考虑提示中的矢量。令$\varepsilon = \rho c^2$。我们有$T_{\mu\nu}u^\mu u^\nu = \varepsilon c^2$，$T_{\mu\nu}u^\mu n^\nu = 0$，$T_{\mu\nu}n^\mu n^\nu = p$。

**NEC。**类光矢量正比于$k^\mu = u^\mu/c + n^\mu$，而$T_{\mu\nu}k^\mu k^\nu = \varepsilon + p$。

**WEC。**$T_{\mu\nu}t^\mu t^\nu = \gamma^2(\varepsilon + \beta^2p)$。它对一切$0 \leq \beta < 1$非负，恰好等价于线性函数$\varepsilon + \beta^2p$在$\beta^2 = 0$处非负，并且由连续性在$\beta^2 = 1$处非负：$\varepsilon \geq 0$且$\varepsilon + p \geq 0$。

**SEC。**因为$g_{\mu\nu}t^\mu t^\nu = -1$，表达式为$\gamma^2(\varepsilon + \beta^2p) + \tfrac12(3p - \varepsilon)$。乘以$2/\gamma^2 = 2(1 - \beta^2)$得

$$
2\varepsilon + 2\beta^2p + (1 - \beta^2)(3p - \varepsilon) = (\varepsilon + 3p) + \beta^2(\varepsilon - p),
$$

它关于$\beta^2$为线性，在$\beta = 0$处等于$\varepsilon + 3p$，在$\beta = 1$处等于$2(\varepsilon + p)$。

**DEC。**由[[#eq-perfect-fluid]]和$u_\nu t^\nu = -\gamma c$，

$$
-T^\mu{}_\nu t^\nu = \gamma\Bigl(\varepsilon + p\Bigr)\frac{u^\mu}{c} - p\gamma\Bigl(\frac{u^\mu}{c} + \beta n^\mu\Bigr) = \gamma\Bigl(\varepsilon\,\frac{u^\mu}{c} - \beta p\,n^\mu\Bigr).
$$

它指向未来且不是类空矢量，当且仅当$\varepsilon \geq \beta\abs p$。要求它对一切$\beta < 1$成立，得$\varepsilon \geq \abs p$。其中已包含$\varepsilon \geq 0$和$\varepsilon + p \geq 0$，即WEC。
:::
:::

::: exercise 坐标不变性蕴含守恒 {level=3 #exr-diffeo}
设物质作用量$S_M$是标量，物质场满足各自的运动方程。不使用爱因斯坦方程，证明由[[#eq-stress-from-action]]定义的张量满足$\nabla^\mu T_{\mu\nu} = 0$。
::: hint
让一切都作一个在边界上为零的微小位移$\xi^\mu(x)$。度规的变化为$\delta g_{\mu\nu} = \nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu$，如同推导基林方程[[general-relativity/geodesics#eq-killing]]时那样。
:::
::: solution
当度规和物质场都随映射$x^\mu \to x^\mu + \xi^\mu(x)$一起搬动时，标量作用量的值不变，因为这不过是把坐标变换看成了位移。准确到一阶，度规的变化就是提示中的表达式，至多相差一个公共的符号，取决于映射朝哪个方向理解。由$\delta g^{\mu\nu} = -g^{\mu\alpha}g^{\nu\beta}\delta g_{\alpha\beta}$，

$$
\delta g^{\mu\nu} = -(\nabla^\mu\xi^\nu + \nabla^\nu\xi^\mu).
$$

$S_M$的总变化等于物质场引起的变化与度规引起的变化之和。前者对任何变分都为零，因为物质场满足运动方程。所以后者也为零：

$$
0 = -\frac{1}{2c}\int T_{\mu\nu}\,\delta g^{\mu\nu}\sqrt{-g}\,\dd^4x = \frac1c\int T_{\mu\nu}\nabla^\mu\xi^\nu\sqrt{-g}\,\dd^4x,
$$

这里利用$T_{\mu\nu}$的对称性合并了两项。又因为$T_{\mu\nu}\nabla^\mu\xi^\nu = \nabla^\mu(T_{\mu\nu}\xi^\nu) - \xi^\nu\nabla^\mu T_{\mu\nu}$，其中第一项是散度，积分后成为边界项，由于$\xi$在边界上为零而消失。所以

$$
\int\xi^\nu\,\nabla^\mu T_{\mu\nu}\,\sqrt{-g}\,\dd^4x = 0
$$

对每个在边界上为零的$\xi^\nu$都成立，因此$\nabla^\mu T_{\mu\nu} = 0$。把同样的论证用于不含物质场的$\int R\sqrt{-g}\,\dd^4x$，得$\nabla^\mu G_{\mu\nu} = 0$：缩并的比安基恒等式表达的正是选择坐标的自由。
:::
:::

::: exercise 凭空出现的宇宙学常数 {level=3}
假设只有爱因斯坦方程的无迹部分成立：

$$
R_{\mu\nu} - \tfrac14Rg_{\mu\nu} = \kappa\bigl(T_{\mu\nu} - \tfrac14Tg_{\mu\nu}\bigr),
$$

并且$\nabla^\mu T_{\mu\nu} = 0$。证明由此可以推出[[#eq-lambda]]，其中$\Lambda$是积分常量。
::: solution
取散度。由缩并的比安基恒等式$\nabla^\mu R_{\mu\nu} = \tfrac12\partial_\nu R$，左边得$\tfrac12\partial_\nu R - \tfrac14\partial_\nu R = \tfrac14\partial_\nu R$，右边得$-\tfrac14\kappa\,\partial_\nu T$。所以$\partial_\nu(R + \kappa T) = 0$，即$R + \kappa T$是常量。把它记为$4\Lambda$，并在右边的迹项中代入$\kappa T = 4\Lambda - R$：

$$
R_{\mu\nu} - \tfrac14Rg_{\mu\nu} = \kappa T_{\mu\nu} - \tfrac14(4\Lambda - R)g_{\mu\nu} = \kappa T_{\mu\nu} - \Lambda g_{\mu\nu} + \tfrac14Rg_{\mu\nu}.
$$

整理得$R_{\mu\nu} - \tfrac12Rg_{\mu\nu} + \Lambda g_{\mu\nu} = \kappa T_{\mu\nu}$。这种表述称为幺模引力。在$T_{\mu\nu}$中加入的真空能量会从出发的方程中消失，因为$g_{\mu\nu}$没有无迹部分。这时$\Lambda$的值由初始条件决定。它的大小之谜只是换了地方，并没有解决。
:::
:::
