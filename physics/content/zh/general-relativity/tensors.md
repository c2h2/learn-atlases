一束闪光径直落向一个质量为十个太阳的黑洞。在[[gravitation/schwarzschild]]一章的史瓦西坐标中，径向光线满足$\dd s^2 = 0$，因此

$$
\deriv{r}{t} = -\Bigl(1 - \frac{r_s}{r}\Bigr)c .
$$ {#eq-crawl}

在$r = 1.5\,r_s$处，闪光以$c/3$缓慢前行，接近$r_s$时几乎停住。现在改用[[gravitation/black-holes]]一章的坐标$r_*$来标记同样的球面，它由$\dd r_* = \dd r/(1 - r_s/r)$定义。同一束闪光处处都有$\dd r_*/\dd t = -c$。那么光在$r = 1.5\,r_s$处究竟跑得多快？

两个数都不是答案，因为两者都不是测量结果，都只是标签的变化率。一个带着钟和尺悬停在那里的观测者测得的是$c$，本章讲到一半时，我们就能用两行算式从度规得出这一点。为此需要一些属于时空本身、而不属于标签的对象：流形上的矢量、对偶矢量和张量。整门课程都用这种语言写成。

你需要[[relativity/four-vectors]]中的四维矢量，[[gravitation/equivalence]]中的度规与局部惯性系，以及[[electrodynamics/relativistic-fields]]的指标记号。有两条约定贯穿始终。第一，第零个坐标是$x^0 = ct$，它是一个长度；希腊指标取$0, 1, 2, 3$，拉丁指标$i, j, k$取$1, 2, 3$；在一个乘积中一上一下各出现一次的指标要求和。第二，号差为$(-,+,+,+)$，于是$\eta_{\mu\nu} = \diag(-1, 1, 1, 1)$，固有时满足$c^2\dd\tau^2 = -\dd s^2$。引力课程也采用这种选择，而相对论和电动力学课程采用$(+,-,-,-)$。下文[[#signature|两种号差]]一节给出两者之间的对照表。

## 坐标只是标签 {#manifolds}

门牌号告诉你是哪一座房子。两个门牌号之差并不是距离，尽管在某些街道上它大致与距离成正比。狭义相对论的惯性坐标同时担任两项工作：它们为事件命名，而它们的差就是钟和尺的读数。在引力场中，没有任何坐标能在一个小区域以外还胜任第二项工作，这正是[[gravitation/equivalence#thm-tidal|潮汐加速度]]给我们的教训。所以我们把两项工作分开。命名由坐标来做，坐标可以任意选取；测量由度规来做，度规不能任意选取。

被命名的对象是一个点的集合，即全体事件。对它我们只要求：每一点附近都有坐标，并且两组坐标在共同适用之处光滑地相互联系。

::: definition 流形、坐标卡与图册 {#def-manifold}
设$M$是一个点集。**坐标卡**是从子集$U \subset M$到$\R^n$的一个开子集上的一一映射$\varphi\colon U \to \R^n$，它给每个点$p \in U$指定$n$个**坐标**$x^\mu(p)$。如果两个坐标卡$x^\mu$与$x'^\mu$的重叠部分在每个坐标卡中都对应$\R^n$的开集，并且在那里每一组坐标都是另一组坐标的无穷次可微函数，就称它们**相容**。**图册**是一族相容的坐标卡，它们合起来覆盖$M$。带有图册的集合称为$n$维**光滑流形**。

（作为拓扑空间，还要求$M$是豪斯多夫（Hausdorff）的，即不同的点有不相交的邻域，并且要求它的开集有可数基。这些条件排除了病态情形，在计算中不起作用。）
:::

$M$上的函数$f$若是坐标的光滑函数，就称为光滑的；由相容性，这与坐标卡的选择无关。重叠部分上的链式法则

$$
\pdv{x'^\mu}{x^\alpha}\,\pdv{x^\alpha}{x'^\nu} = \delta^\mu_\nu ,
$$ {#eq-inverse-jacobian}

说明两个雅可比矩阵互逆，因此都不可能奇异。如果某个熟悉的坐标变换破坏了这一条，例如极坐标在原点处，那么有关的点只是不在这个坐标卡之内罢了。

一个坐标卡往往不够。地球表面没有任何一套坐标系是处处没有缺陷的：经度在两极没有定义，并且沿着太平洋上的一条线从$180^\circ$跳到$-180^\circ$。

::: example 球面的两个坐标卡 {#ex-stereographic}
证明两个球极投影构成单位球面$x^2 + y^2 + z^2 = 1$的一个图册，并解释为什么单独一个坐标卡不能覆盖它。
::: solution
从北极$N = (0,0,1)$向平面$z = 0$投影。过$N$和点$(x, y, z)$的直线与该平面交于

$$
u = \frac{x}{1 - z}, \qquad v = \frac{y}{1 - z}.
$$

它覆盖除$N$以外的所有点。从南极作投影得到第二个坐标卡，它只漏掉南极：

$$
u' = \frac{x}{1 + z}, \qquad v' = \frac{y}{1 + z}.
$$

在重叠部分上，$u^2 + v^2 = (x^2 + y^2)/(1 - z)^2 = (1 - z^2)/(1 - z)^2 = (1 + z)/(1 - z)$。因此

$$
u' = u\,\frac{1 - z}{1 + z} = \frac{u}{u^2 + v^2}, \qquad v' = \frac{v}{u^2 + v^2}.
$$

重叠部分是去掉两极的球面。在那里$(u, v) \neq (0, 0)$，两个函数都光滑。逆变换形式相同，即$u = u'/(u'^2 + v'^2)$，等等。两个坐标卡相容，合起来覆盖整个球面。

若只用一个坐标卡，它就是整个球面到$\R^2$的一个开集上的连续一一映射，并且逆映射也连续。球面是紧的（有界闭集），所以它的像应当既紧又开。平面上既紧又开的子集只有空集，因此这样的坐标卡不存在。
:::
:::

时空中也有同样的情况。史瓦西坐标$(t, r)$是区域$r > r_s$的一个坐标卡。它在$r = r_s$处失效，就像经度在极点失效一样，这时要由另一个坐标卡来接替。

## 矢量是沿曲线的导数 {#vectors}

从一个事件指向另一个事件的箭头，只在平直空间中才有意义。在球面上，从巴黎指向东京的“箭头”要穿过地球内部；而对弯曲时空来说，外面并没有什么可供它穿过。保留下来的是曲线在一点处的速度。描述速度并不需要画箭头：它告诉你，当你沿曲线移动时，每个函数变化得多快。

::: definition 切矢量 {#def-vector}
设$x^\mu(\lambda)$是一条光滑曲线，在$\lambda = 0$时通过点$p$。它在$p$点的**切矢量**是一个算符$V$，把光滑函数$f$映为它沿曲线的变化率，

$$
Vf = \deriv{f}{\lambda}\bigg\rvert_{0} = V^\mu\,\pdv{f}{x^\mu}, \qquad V^\mu = \deriv{x^\mu}{\lambda}\bigg\rvert_{0}.
$$ {#eq-vector}

数$V^\mu$称为$V$的**分量**。$p$点处全体切矢量的集合称为**切空间**$T_pM$。**矢量场**给每个点$p$指定$T_pM$中的一个矢量，其分量是光滑函数。
:::

::: proposition 坐标基 {#prop-basis}
$T_pM$是$n$维矢量空间，$p$点处的偏导数$\partial_\mu = \partial/\partial x^\mu$是它的一组基，称为**坐标基**。每个矢量都可写成$V = V^\mu\partial_\mu$。坐标变换时，分量变为

$$
V'^\mu = \pdv{x'^\mu}{x^\nu}\,V^\nu .
$$ {#eq-vector-law}
:::

::: proof
**对线性组合封闭。**设$V$与$W$分别与过$p$点的曲线相切，则对任意数$a, b$，曲线$x^\mu(\lambda) = x^\mu(p) + \lambda(aV^\mu + bW^\mu)$通过$p$点，其切矢量为$aV + bW$。所以切矢量的和与倍数仍是切矢量。

**基。**由[[#eq-vector]]，每个$V$都是$V^\mu\partial_\mu$，所以诸$\partial_\mu$张成$T_pM$。它们线性无关：若$V^\mu\partial_\mu$作用在每个函数上都得零，取函数$f = x^\nu$便得$V^\nu = 0$。每个$\partial_\mu$本身也与一条曲线相切，就是只有$x^\mu$变化的那条曲线。

**坐标变换。**无论用哪个坐标卡来描述，矢量都是同一个算符。由链式法则，$\partial_\nu = (\partial x'^\mu/\partial x^\nu)\,\partial'_\mu$，所以$V = V^\nu\partial_\nu = V^\nu(\partial x'^\mu/\partial x^\nu)\,\partial'_\mu$。$\partial'_\mu$的系数就是[[#eq-vector-law]]。
:::

分量在变，基矢量按相反的方式在变，而矢量$V^\mu\partial_\mu$完全不变。最重要的例子是粒子的四维速度$u^\mu = \dd x^\mu/\dd\tau$：它是以固有时为参数时世界线的切矢量。

::: example 雷达屏幕上的飞机 {#ex-radar}
位于原点的雷达跟踪一架以$250\,\mathrm{m/s}$向正东飞行、与雷达同高的飞机。某一时刻它在雷达以东$30\,\mathrm{km}$、以北$40\,\mathrm{km}$处。求它的速度在极坐标$(r, \phi)$中的分量。
::: solution
这个矢量是$V = 250\,\mathrm{m/s}\;\partial_x$。由$r = \sqrt{x^2 + y^2}$和$\phi = \operatorname{atan2}(y, x)$，所需的导数为

$$
\pdv{r}{x} = \frac xr = \cos\phi, \qquad \pdv{\phi}{x} = -\frac{y}{r^2} = -\frac{\sin\phi}{r}.
$$

这里$r = 50\,\mathrm{km}$，$\cos\phi = 0.6$，$\sin\phi = 0.8$。变换律[[#eq-vector-law]]给出

$$
V^r = 0.6\times 250 = 150\,\mathrm{m/s}, \qquad V^\phi = -\frac{0.8\times 250}{5.0\times 10^{4}} = -4.0\times 10^{-3}\,\mathrm{rad/s}.
$$

两个分量连单位都不相同。这很正常：$V^\phi$是角度的变化率。飞机继续飞行，两个数都会改变，尽管它的速度始终不变。分量属于坐标卡，而坐标卡的基矢量逐点转动。
:::
:::

下图展示相反的情形：分量不变，而矢量在变。

::: widget parametric
fx: 0.3*t*cos(t)
fy: 0.3*t*sin(t)
t: 0, 4pi
caption: 螺线$r = 0.3\lambda$，$\phi = \lambda$，图中的$t$代表$\lambda$。在极坐标中，它的切矢量在每一点的分量都是$(\dd r/\dd\lambda, \dd\phi/\dd\lambda) = (0.3, 1)$。沿曲线移动那个点，观察箭头如何转动并变长。两个不同点处的分量相等，并不意味着矢量相等；正因为如此，下一章必须对导数加以修正。
:::

::: warning 矢量∂ᵣ并不由坐标r单独决定
算符$\partial/\partial r$的意思是“改变$r$，同时保持**其他**坐标不变”。把$(t, r)$换成$(v, r)$，其中$v$是$t$与$r$的任意某种组合，$\partial_r$就成了另一个矢量，尽管$r$还是同一个函数。在史瓦西坐标中，$\partial_r$在视界外是类空的；而在[[gravitation/black-holes#prop-ef|黑洞一章]]的爱丁顿–芬克尔斯坦坐标中，同名的矢量处处类光（[[#exr-partial-r]]）。相反，下一节的对偶矢量$\dd r$只依赖于函数$r$本身。
:::

## 对偶矢量 {#one-forms}

函数的导数要先给定一个方向，才是一个数。把这句话反过来说：$f$的梯度是一台机器，输入一个矢量，输出$f$沿它的变化率。这样的机器是第二类对象，有它自己的变换律。

::: definition 对偶矢量（一形式） {#def-one-form}
$p$点处的**对偶矢量**（也称**一形式**）是线性映射$\omega\colon T_pM \to \R$。它的分量是它在基矢量上的取值$\omega_\mu = \omega(\partial_\mu)$，于是

$$
\omega(V) = \omega_\mu V^\mu .
$$

函数$f$的**梯度**是由$\dd f(V) = Vf$定义的对偶矢量$\dd f$，其分量为$\partial_\mu f$。
:::

把梯度的定义用于坐标函数本身：$\dd x^\mu(\partial_\nu) = \partial_\nu x^\mu = \delta^\mu_\nu$。所以$n$个对偶矢量$\dd x^\mu$构成与坐标基对偶的一组基，每个对偶矢量都可写成$\omega = \omega_\mu\,\dd x^\mu$。特别地，$\dd f = \partial_\mu f\,\dd x^\mu$，这个熟悉的公式现在有了确切的含义。因为$\omega_\mu V^\mu$是一个不依赖坐标卡的数，由[[#eq-vector-law]]必有

$$
\omega'_\mu = \pdv{x^\nu}{x'^\mu}\,\omega_\nu ,
$$ {#eq-one-form-law}

其中出现的是逆雅可比矩阵。对$\partial'_\mu f$用链式法则，得到的是同样的结论。

::: intuition 箭头与波前
把矢量想象成箭头，把对偶矢量想象成一叠平行的薄片，即该点附近某个函数的等值面。数$\omega(V)$就是箭头穿过的薄片数。梯度越陡，薄片越密。平面波把两者同时展示出来。它的相位$\Phi$的梯度是$k_\mu = \partial_\mu\Phi$，而沿一段位移的相位变化$k_\mu\,\dd x^\mu$数的是波峰，每$2\pi$一个。数波峰既不需要尺也不需要钟，所以波矢天然是对偶矢量，而速度天然是矢量。
:::

::: quiz
一块金属板用极坐标描述，在$r = 3\,\mathrm{m}$的某点处，温度$T$满足$\partial_rT = 2\,\mathrm{K/m}$，$\partial_\phi T = 6\,\mathrm{K}$。一只蚂蚁以$V^r = 1\,\mathrm{m/s}$、$V^\phi = 0.5\,\mathrm{rad/s}$经过该点。蚂蚁脚下的温度上升得多快？
- [x] $5\,\mathrm{K/s}$
- [ ] $11\,\mathrm{K/s}$，因为$\phi$分量要乘一个因子$r$
- [ ] $29\,\mathrm{K/s}$，因为$\phi$分量要乘一个因子$r^2$
- [ ] 不知道金属板的度规就无法求出
::: solution
变化率为$\dd T(V) = \partial_\mu T\,V^\mu = 2\times 1 + 6\times 0.5 = 5\,\mathrm{K/s}$。对偶矢量直接作用于矢量，不需要度规，也没有因子$r$：链式法则$\dd T/\dd\lambda = \partial_rT\,\dot r + \partial_\phi T\,\dot\phi$中就没有这样的因子。因子$r^2 = g_{\phi\phi}$是在两个**矢量**相乘时才出现的。
:::
:::

## 张量 {#tensors}

::: definition 张量 {#def-tensor}
$p$点处的$(k, l)$型**张量**是一个映射$T$，它把$k$个对偶矢量和$l$个矢量映为一个实数，并且对每个自变量分别是线性的。它的分量是它在各组基元素上的取值，

$$
T^{\mu_1\cdots\mu_k}{}_{\nu_1\cdots\nu_l} = T\bigl(\dd x^{\mu_1}, \dots, \dd x^{\mu_k}, \partial_{\nu_1}, \dots, \partial_{\nu_l}\bigr).
$$

**张量场**给每个点指定一个张量，其分量是光滑的。
:::

标量是$(0,0)$型张量，对偶矢量是$(0,1)$型张量；矢量是$(1,0)$型张量，因为它把对偶矢量$\omega$映为$\omega(V)$。由对每个位置的线性立即得到变换律。把$\dd x'^\mu = (\partial x'^\mu/\partial x^\alpha)\,\dd x^\alpha$和$\partial'_\nu = (\partial x^\beta/\partial x'^\nu)\,\partial_\beta$代入定义，再把因子提到外面。对$(1,1)$型张量有

$$
T'^\mu{}_\nu = \pdv{x'^\mu}{x^\alpha}\,\pdv{x^\beta}{x'^\nu}\,T^\alpha{}_\beta ,
$$ {#eq-tensor-law}

其他类型仿此：每个指标对应一个因子，上指标对应$\partial x'/\partial x$，下指标对应$\partial x/\partial x'$。许多书把[[#eq-tensor-law]]当作定义。两者等价，因为任何一组服从该变换律的数，在每个坐标卡中定义的都是同一个多重线性映射。

变换律是线性齐次的。张量的所有分量若在一个坐标卡中为零，在所有坐标卡中也为零。所以，**在一个坐标系中成立的张量等式，在每个坐标系中都成立**。这就是广义协变性原理的实际作用，也是本课程的标准方法：在最方便的坐标中证明一个张量等式，然后在任何坐标中使用它。

::: proposition 得到张量的运算 {#prop-operations}
在任一坐标卡中对分量作以下运算，得到的仍是张量：

1. 同类型张量的和与倍数，以及同类自变量的置换；
2. 乘积，例如$S^\mu{}_\nu V^\lambda$；
3. **缩并**，即对一个上指标和一个下指标求和，例如$T^{\mu\lambda}{}_{\nu\lambda}$。
:::

::: proof
前两条由[[#eq-tensor-law]]立即得到：每一项带有相同的雅可比因子。对于缩并，由[[#eq-inverse-jacobian]]，属于求和指标对的因子为$(\partial x'^\lambda/\partial x^\alpha)(\partial x^\beta/\partial x'^\lambda) = \delta^\beta_\alpha$，所以对$(1,1)$型张量

$$
T'^\lambda{}_\lambda = \pdv{x'^\lambda}{x^\alpha}\,\pdv{x^\beta}{x'^\lambda}\,T^\alpha{}_\beta = \delta^\beta_\alpha\,T^\alpha{}_\beta = T^\alpha{}_\alpha .
$$

其余的指标原样保留即可。
:::

对两个上指标或两个下指标求和，得到的将是两个相同的雅可比矩阵，而不是互逆的一对。结果会依赖坐标卡，所以绝不允许这样做。

有两个下指标的张量，其**对称**部分与**反对称**部分为

$$
T_{(\mu\nu)} = \tfrac12(T_{\mu\nu} + T_{\nu\mu}), \qquad T_{[\mu\nu]} = \tfrac12(T_{\mu\nu} - T_{\nu\mu}), \qquad T_{\mu\nu} = T_{(\mu\nu)} + T_{[\mu\nu]}.
$$ {#eq-symmetrise}

在$n$维中，它们分别有$\tfrac12n(n+1)$个和$\tfrac12n(n-1)$个独立分量，在时空中就是$10$个和$6$个。若$S^{\mu\nu}$对称而$A_{\mu\nu}$反对称，则$S^{\mu\nu}A_{\mu\nu} = 0$，因为交换求和指标的名称会使和变号。这一点以后要用很多次。它还说明，对$T_{\mu\nu}V^\mu V^\nu$有贡献的只是$T_{\mu\nu}$的对称部分。

::: example 电磁场不需要度规 {#ex-field-tensor}
设$A_\nu$是对偶矢量。证明$\partial_\mu A_\nu$不是张量，而$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$是张量。
::: solution
用$\partial'_\mu = (\partial x^\alpha/\partial x'^\mu)\,\partial_\alpha$对变换律[[#eq-one-form-law]]求导：

$$
\partial'_\mu A'_\nu = \pdv{}{x'^\mu}\Bigl(\pdv{x^\beta}{x'^\nu}A_\beta\Bigr) = \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\nu}\,\partial_\alpha A_\beta + \frac{\partial^2x^\beta}{\partial x'^\mu\partial x'^\nu}\,A_\beta .
$$

第一项符合张量变换律，第二项破坏了它：它含有坐标变换的二阶导数，只有在变换为线性时才为零。但它关于$\mu$与$\nu$对称，所以在作差时抵消：

$$
F'_{\mu\nu} = \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\nu}\,F_{\alpha\beta}.
$$

因此，[[electrodynamics/relativistic-fields]]中的场张量，以及齐次麦克斯韦方程组，可以原封不动地搬到任何流形上。狭义相对论只允许洛伦兹变换，它们是线性的，所以在那里$\partial_\mu A_\nu$也是张量，困难被掩盖了。怎样对一般的张量求导，是[[general-relativity/geodesics]]一章的主题。
:::
:::

## 度规 {#metric}

到目前为止，还没有任何东西能用来测量。只有矢量和对偶矢量的流形，既没有长度，也没有角度，更没有光锥。再加一个张量，这些就全都有了。

::: definition 度规 {#def-metric}
$M$上的**度规**是一个$(0,2)$型张量场$g$，它对称，即$g_{\mu\nu} = g_{\nu\mu}$，并且非退化，即$\det(g_{\mu\nu}) \neq 0$。它定义了同一点处两个矢量的**标量积**$V\cdot W = g(V, W) = g_{\mu\nu}V^\mu W^\nu$，以及**线元**

$$
\dd s^2 = g_{\mu\nu}\,\dd x^\mu\,\dd x^\nu .
$$ {#eq-line-element}

通过选取基，可以把一点处的矩阵$g_{\mu\nu}$化为对角元为$\pm1$的对角形，剩下的那一列正负号称为它的**号差**。时空度规的号差是$(-,+,+,+)$。对非零矢量，依$V\cdot V$为负、为零或为正，称它是**类时**、**类光**或**类空**的。
:::

由线性代数中的西尔维斯特（Sylvester）惯性定理，这些正负号与化为对角形的方式无关；又因为$\det g$从不为零，它们在连通区域内也不能逐点改变。$(-,+,+,+)$是时空本身的性质。

**长度。**类空曲线的长度是$\int\sqrt{g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\lambda$，沿类时曲线的固有时是$\tau = \tfrac1c\int\sqrt{-g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\lambda$。两者都不依赖参数的选择。对某个观测者的空间中的两个方向（即所张平面内只有类空方向的两个矢量），**夹角**由$\cos\alpha = V\cdot W/(\abs{V}\,\abs{W})$给出，其中$\abs V = \sqrt{V\cdot V}$，与欧几里得几何相同。

**指标的升降。**填入一个位置，度规就把矢量变成对偶矢量：$V_\mu = g_{\mu\nu}V^\nu$。非退化意味着这个矩阵有逆$g^{\mu\nu}$，满足$g^{\mu\lambda}g_{\lambda\nu} = \delta^\mu_\nu$，它把对偶矢量变回来：$V^\mu = g^{\mu\nu}V_\nu$。我们用同一个字母表示两者，并称之为$V$的上分量和下分量。同样的规则可以移动任何张量的任何指标，于是$V\cdot W = V_\mu W^\mu = V^\mu W_\mu$。只有有了度规，才谈得上**梯度矢量**$\partial^\mu f = g^{\mu\nu}\partial_\nu f$，或者有两个下指标的张量的迹$T^\mu{}_\mu = g^{\mu\nu}T_{\mu\nu}$。

欧几里得空间中曲面的度规可以通过代换得到。对半径为$a$的球面，把$x = a\sin\theta\cos\phi$，$y = a\sin\theta\sin\phi$，$z = a\cos\theta$代入$\dd x^2 + \dd y^2 + \dd z^2$：

$$
\dd s^2 = a^2\,\dd\theta^2 + a^2\sin^2\theta\,\dd\phi^2 .
$$ {#eq-sphere-metric}

这是最小的弯曲例子，后两章的每一项计算都会回到它。下面是一个同样简短的时空例子，它说明乍看之下线元能告诉我们的东西多么少。

::: example 伪装的平直时空：林德勒坐标 {#ex-rindler}
在平直时空中取惯性坐标$(ct, x)$（另外两个坐标用不到），用下式定义$(\omega, \rho)$：

$$
ct = \rho\sinh\omega, \qquad x = \rho\cosh\omega, \qquad \rho > 0.
$$

求度规、所覆盖的区域，以及$\rho$固定的观测者的固有时。在$\rho = 0$处有什么特别的事发生吗？
::: solution
求微分：$c\,\dd t = \sinh\omega\,\dd\rho + \rho\cosh\omega\,\dd\omega$，$\dd x = \cosh\omega\,\dd\rho + \rho\sinh\omega\,\dd\omega$。在$-c^2\dd t^2 + \dd x^2$中交叉项抵消，再利用$\cosh^2\omega - \sinh^2\omega = 1$，得

$$
\dd s^2 = -\rho^2\,\dd\omega^2 + \dd\rho^2 .
$$ {#eq-rindler}

由于$x^2 - c^2t^2 = \rho^2 > 0$且$x > 0$，这个坐标卡只覆盖楔形区域$x > \abs{ct}$，即平面的四分之一。

$\rho$固定的观测者沿双曲线$x^2 - c^2t^2 = \rho^2$运动。这就是狭义相对论中的匀加速运动，下一章将证实加速度为$c^2/\rho$。固有时满足$c\,\dd\tau = \rho\,\dd\omega$：对相同的$\omega$间隔，$\rho$较大处的钟走得较快，正如引力场中位置较高的钟走得较快。若加速度为$9.80\,\mathrm{m/s^2}$，到$\rho = 0$的距离是$c^2/g = 9.17\times 10^{15}\,\mathrm{m}$，约$0.97$光年。

在$\rho = 0$处，分量$g_{\omega\omega}$为零，矩阵退化。那里的时空并没有任何毛病：它们就是普通平直平面上的直线$x = \abs{ct}$，只是坐标卡到此为止。不过，这些线对加速观测者确实重要。从直线$x = ct$另一侧发出的光信号永远追不上他们，所以对他们来说这条线是一个视界。[[general-relativity/horizons]]一章将在$r = r_s$处发现同样的结构。
:::
:::

## 观测者测到什么 {#observers}

观测者带着一只钟和三把互相垂直的尺。用本章的语言说，这就是观测者世界线上每个事件处的四个矢量。

::: definition 标准正交标架 {#def-frame}
$p$点处的**标准正交标架**（又称四维标架）是$T_pM$中的四个矢量$e_{(0)}, \dots, e_{(3)}$，满足

$$
g(e_{(a)}, e_{(b)}) = \eta_{ab}.
$$

四维速度为$u$的观测者，其标架有$e_{(0)} = u/c$。展开式$V = V^{(a)}e_{(a)}$中的分量$V^{(a)}$就是该观测者**测得**的值。
:::

对$e_{(0)}$的要求与四维速度的归一化一致：$c^2\dd\tau^2 = -\dd s^2$给出$u\cdot u = g_{\mu\nu}u^\mu u^\nu = -c^2$。测得的分量都是标量积，$V^{(0)} = -V\cdot e_{(0)}$，$V^{(i)} = V\cdot e_{(i)}$，而标量积不依赖坐标。

::: proposition 测得的能量与速率 {#prop-measure}
四维速度为$u$的观测者，对一个从身旁经过、四维动量为$p$的粒子，测得的能量为

$$
E = -p\cdot u = -g_{\mu\nu}\,p^\mu u^\nu .
$$ {#eq-energy}

若粒子有质量，四维速度为$w$，则测得的速率$v$由$\gamma = (1 - v^2/c^2)^{-1/2} = -u\cdot w/c^2$给出。无质量粒子测得的速率总是$c$。
:::

::: proof
在观测者的标架中度规是$\eta$，各分量服从狭义相对论的定律，所以$p^{(a)} = (E/c, \mathbf p)$。因此$E = c\,p^{(0)} = -c\,p\cdot e_{(0)} = -p\cdot u$。再由$p = mw$和$E = \gamma mc^2$得到第二个结论。对无质量粒子，$0 = p\cdot p = -E^2/c^2 + \abs{\mathbf p}^2$，其速率$\abs{\mathbf p}c^2/E$等于$c$。
:::

开头的问题就此有了答案。悬停的观测者发现光以$c$运动，在$r = 1.5\,r_s$处如此，在其他每个可以悬停的地方也如此。为了看清坐标速率$c/3$怎样变成$c$，取史瓦西度规，记$f = 1 - r_s/r$。静态观测者的标架为

$$
e_{(0)} = \frac{1}{\sqrt f}\,\partial_0, \qquad e_{(1)} = \sqrt f\,\partial_r, \qquad e_{(2)} = \frac1r\,\partial_\theta, \qquad e_{(3)} = \frac{1}{r\sin\theta}\,\partial_\phi .
$$ {#eq-static-frame}

当坐标改变$\dd t$和$\dd r$时，观测者的钟走过$\sqrt f\,\dd t$，尺上显示$\dd r/\sqrt f$。测得的速率是$(1/f)\,\abs{\dd r/\dd t}$，对[[#eq-crawl]]中的光线，它等于$c$。

::: example 落向中子星的物质 {#ex-accretion}
一颗中子星质量为$1.60\,M_\odot$，半径为$12.0\,\mathrm{km}$。一个质子从远处由静止开始径直落到星体表面。静止在表面的观测者测得它到达时的速率和动能各是多少？
::: solution
由[[gravitation/schwarzschild#thm-radial|引力课程中的径向方程]]，从无穷远处由静止释放的粒子保持$e = f\,\dd t/\dd\tau = 1$，其径向运动满足$(\dd r/\dd\tau)^2 = c^2(1 - f) = c^2r_s/r$。它的四维速度的分量为

$$
w^0 = c\,\deriv{t}{\tau} = \frac cf, \qquad w^r = -c\sqrt{\frac{r_s}{r}} .
$$

静止的观测者只有一个非零分量$u^0 = c/\sqrt f$。于是

$$
\gamma = -\frac{g_{00}u^0w^0}{c^2} = f\cdot\frac{1}{\sqrt f}\cdot\frac1f = \frac{1}{\sqrt f}, \qquad \frac{v}{c} = \sqrt{1 - f} = \sqrt{\frac{r_s}{r}} .
$$

这个速率恰好等于牛顿理论的逃逸速率$\sqrt{2GM/r}$，没有任何修正。对这颗星，$r_s = 1.60\times 2.953\,\mathrm{km} = 4.725\,\mathrm{km}$，$r_s/R = 0.3938$，所以

$$
v = \sqrt{0.3938}\,c = 0.628\,c, \qquad \gamma = \frac{1}{\sqrt{1 - 0.3938}} = 1.284 .
$$

每个质子的动能为$(\gamma - 1)m_pc^2 = 0.284\times 938.3\,\mathrm{MeV} = 267\,\mathrm{MeV}$。这大约是氢聚变成铁时每个核子所放能量的三十倍，也正因为如此，气体落到中子星上会形成银河系中一些最亮的X射线源。
:::
:::

::: widget plot
f: sqrt(1 - (1 - 1/x)/e0^2); (1 - 1/x)*sqrt(1 - (1 - 1/x)/e0^2)
x: 1.001, 8
y: 0, 1.05
sliders: e0=1:1:3:0.01
labels: \text{静态观测者测得的速率 } v/c; \text{坐标速率 } \lvert\mathrm{d}r/\mathrm{d}t\rvert/c
caption: 粒子在史瓦西几何中径向下落，守恒能量为$e_0mc^2$；横轴是$x = r/r_s$。$e_0 = 1$时，它从远处由静止出发。当$x \to 1$时，测得的速率稳步升到$c$，而坐标速率在$x = 3$处达到极大值$0.385$，随后降为零。粒子并没有慢下来，是标签$t$跑掉了。增大$e_0$，第一条曲线处处趋近$1$，第二条趋近光线的值$1 - 1/x$。
:::

::: application 实际应用中的坐标时
民用时间的定义中就写进了同样的区分。国际天文学联合会（IAU）通过写出度规张量来定义地球的参考系。这个参考系的坐标时叫做地心坐标时，它不是地面上任何一只钟的读数。由原子钟实现的地球时，按定义以固定因子$1 - 6.969290134\times 10^{-10}$走得更慢，使它与自转地球上静止在海平面的钟一致。两者每年相差$22$毫秒。卫星导航接收机使用坐标位置和坐标时进行计算，再用度规换算成当地的钟读数；[[gravitation/equivalence#ex-gps|GPS修正]]就是一例。
:::

## 局部惯性坐标 {#local-frames}

在单独一个事件处，标准正交标架把度规化为$\eta$。等效原理许诺的更多：在一个自由下落的实验室里，引力不仅在一个事件处消失，而且在它周围直到一阶都消失。下面的定理确切地说明坐标能做到什么程度，又有什么是坐标消除不了的。

::: theorem 局部惯性坐标 {#thm-local-frame}
设$p$是时空中的任一事件。在$p$附近存在坐标$x'^\mu$，使得

$$
g'_{\mu\nu}(p) = \eta_{\mu\nu}, \qquad \pdv{g'_{\mu\nu}}{x'^\lambda}(p) = 0 .
$$ {#eq-local-frame}

度规在$p$点的二阶导数一般不能消除：在四维中，它们有$20$个独立的组合，对所有满足[[#eq-local-frame]]且在$p$点有相同基矢量的坐标都取相同的值。
:::

::: proof
**函数值。**把旧坐标的原点选在$p$。$p$点处存在标准正交基$e_{(a)} = e_{(a)}{}^\mu\partial_\mu$。用$x^\mu = e_{(a)}{}^\mu y^a$引入线性坐标，则在$p$点$\partial/\partial y^a = e_{(a)}$，那里的度规分量为$g(e_{(a)}, e_{(b)}) = \eta_{ab}$。从现在起把这些坐标改称$x^\mu$，于是$g_{\mu\nu}(p) = \eta_{\mu\nu}$已经成立。

**一阶导数。**试加一个二次修正，系数为常数$C^\mu{}_{\alpha\beta} = C^\mu{}_{\beta\alpha}$：

$$
x^\mu = x'^\mu - \tfrac12C^\mu{}_{\alpha\beta}\,x'^\alpha x'^\beta, \qquad \pdv{x^\mu}{x'^\alpha} = \delta^\mu_\alpha - C^\mu{}_{\alpha\gamma}\,x'^\gamma .
$$

代入$g'_{\alpha\beta} = (\partial x^\mu/\partial x'^\alpha)(\partial x^\nu/\partial x'^\beta)\,g_{\mu\nu}$，展开$g_{\mu\nu} = \eta_{\mu\nu} + x^\gamma\partial_\gamma g_{\mu\nu}(p) + \cdots$，并保留一阶项。记$C_{\alpha\beta\gamma} = \eta_{\alpha\mu}C^\mu{}_{\beta\gamma}$，得

$$
g'_{\alpha\beta} = \eta_{\alpha\beta} + x'^\gamma\bigl(\partial_\gamma g_{\alpha\beta} - C_{\alpha\beta\gamma} - C_{\beta\alpha\gamma}\bigr) + O(x'^2) .
$$

我们需要$C_{\alpha\beta\gamma} + C_{\beta\alpha\gamma} = \partial_\gamma g_{\alpha\beta}$。它的解是

$$
C_{\alpha\beta\gamma} = \tfrac12\bigl(\partial_\beta g_{\alpha\gamma} + \partial_\gamma g_{\alpha\beta} - \partial_\alpha g_{\beta\gamma}\bigr) ,
$$ {#eq-c-solution}

它确实关于$\beta\gamma$对称。把它与交换$\alpha$、$\beta$后的同一表达式相加，四项两两抵消，只剩$\partial_\gamma g_{\alpha\beta}$。所以[[#eq-local-frame]]可以达到。

**二阶导数。**解[[#eq-c-solution]]是唯一的：两个解之差关于后两个指标对称，关于前两个指标反对称，而下面用到的置换论证表明这样的数组为零。因此，两组都满足[[#eq-local-frame]]并且在$p$点有相同基的坐标，至多相差三阶及更高阶的项。三次项$-\tfrac16D^\mu{}_{\alpha\beta\gamma}\,x'^\alpha x'^\beta x'^\gamma$（$D$关于三个下指标对称）既不改变度规在$p$点的值，也不改变其一阶导数。用同样的展开可知，它使二阶导数改变为

$$
\partial'_\gamma\partial'_\delta\,g'_{\alpha\beta} \;\to\; \partial'_\gamma\partial'_\delta\,g'_{\alpha\beta} - \bigl(D_{\alpha\beta\gamma\delta} + D_{\beta\alpha\gamma\delta}\bigr) .
$$

更高阶的项在$p$点没有影响。独立的$D^\mu{}_{\alpha\beta\gamma}$的个数，是$4$乘以对称三元指标组的个数$4\cdot5\cdot6/3! = 20$，共$80$个。二阶导数$\partial_\gamma\partial_\delta g_{\alpha\beta}$共有$10\times10 = 100$个。不同的$D$产生不同的改变。为证明这一点，设对所有指标都有$D_{\alpha\beta\gamma\delta} = -D_{\beta\alpha\gamma\delta}$。轮流使用这条规则和关于后三个指标的对称性：

$$
D_{\alpha\beta\gamma\delta} = -D_{\beta\alpha\gamma\delta} = -D_{\beta\gamma\alpha\delta} = D_{\gamma\beta\alpha\delta} = D_{\gamma\alpha\beta\delta} = -D_{\alpha\gamma\beta\delta} = -D_{\alpha\beta\gamma\delta},
$$

所以$D = 0$。因此，这些改变充满二阶导数的$100$维空间中的一个$80$维子空间，有$100 - 80 = 20$个组合是坐标够不着的。
:::

这笔账值得列成表。在每一阶，坐标变换的自由系数与需要消除的数一一较量。

| 阶 | $x(x')$中的自由度 | 度规中的数 | 剩余 |
|---|---|---|---|
| 函数值 | $\partial x^\mu/\partial x'^\alpha$：$16$ | $g_{\mu\nu}$：$10$ | 变换多出$6$个 |
| 一阶导数 | $C^\mu{}_{\alpha\beta}$：$40$ | $\partial_\lambda g_{\mu\nu}$：$40$ | 无 |
| 二阶导数 | $D^\mu{}_{\alpha\beta\gamma}$：$80$ | $\partial_\lambda\partial_\sigma g_{\mu\nu}$：$100$ | $20$个数 |

第一行多出的六个变换是洛伦兹变换，即三个推动（boost）和三个转动，它们使$\eta$保持不变。第二行恰好相抵，这就是等效原理。第三行亏空的$20$个数，是任何参考系都掩盖不了的引力：它们就是曲率张量的分量，[[general-relativity/curvature]]一章将把这个张量构造出来。在$n$维中，同样的计数给出$\bigl[\tfrac12n(n+1)\bigr]^2 - \tfrac16n^2(n+1)(n+2) = \tfrac1{12}n^2(n^2-1)$，对曲面是一个数，对三维空间是六个数。

::: quiz
在时空中某个给定的事件处，通过适当选取坐标，下列哪些总是可以做到？选出所有正确的选项。
- [x] 在该事件处$g_{\mu\nu} = \eta_{\mu\nu}$
- [x] 在该事件处$g_{\mu\nu}$的所有一阶导数为零
- [ ] 在该事件处$g_{\mu\nu}$的所有二阶导数为零
- [ ] 在该事件的某个小邻域内处处有$g_{\mu\nu} = \eta_{\mu\nu}$
::: solution
前两项就是[[#thm-local-frame]]。第三项做不到，因为要对付$100$个二阶导数，却只有$80$个系数可用。第四项会使所有导数都为零，比第三项更强，所以也做不到。一个小区域是**近似**惯性的，误差随其尺寸的平方增长；严格惯性的邻域只存在于时空平直之处。
:::
:::

## 体积与定向 {#volume}

积分需要体积元。乘积$\dd^4x = \dd x^0\,\dd x^1\,\dd x^2\,\dd x^3$不能充当体积元，因为坐标改变时它会乘上一个雅可比行列式。度规提供了补救它的因子。记$g = \det(g_{\mu\nu})$，在我们的号差下它是负的。

::: proposition 不变体积元与列维–奇维塔张量 {#prop-volume}
四维体积元

$$
\dd V_4 = \sqrt{-g}\;\dd^4x
$$ {#eq-volume}

在所有坐标中取相同的值。设$[\mu\nu\rho\sigma]$依$\mu\nu\rho\sigma$是$0123$的偶置换、奇置换或两者都不是而取$+1$、$-1$或$0$。那么

$$
\varepsilon_{\mu\nu\rho\sigma} = \sqrt{-g}\;[\mu\nu\rho\sigma], \qquad \varepsilon^{\mu\nu\rho\sigma} = -\frac{1}{\sqrt{-g}}\;[\mu\nu\rho\sigma]
$$ {#eq-levi-civita}

是同一个张量的下分量和上分量，这里只考虑雅可比行列式为正的坐标变换。这个张量称为**列维–奇维塔张量**。
:::

::: proof
设$J$是矩阵$J^\mu{}_\alpha = \partial x^\mu/\partial x'^\alpha$，$\mathsf g$是由诸$g_{\mu\nu}$组成的矩阵。度规的变换律就是矩阵等式$\mathsf g' = J\T\mathsf gJ$，所以行列式满足$g' = (\det J)^2g$。积分的换元公式是$\dd^4x = \abs{\det J}\,\dd^4x'$。因此$\sqrt{-g'}\,\dd^4x' = \abs{\det J}\sqrt{-g}\,\dd^4x' = \sqrt{-g}\,\dd^4x$。

行列式的定义就是$[\mu\nu\rho\sigma]\,J^\mu{}_\alpha J^\nu{}_\beta J^\rho{}_\gamma J^\sigma{}_\delta = \det J\,[\alpha\beta\gamma\delta]$。两边乘以$\sqrt{-g}$。左边是对$\varepsilon_{\mu\nu\rho\sigma}$施行变换律的结果；当$\det J > 0$时，右边是$\sqrt{-g}\,\det J\,[\alpha\beta\gamma\delta] = \sqrt{-g'}\,[\alpha\beta\gamma\delta]$。最后，把$\varepsilon_{\mu\nu\rho\sigma}$的四个指标全部升上去，相当于乘以逆度规的行列式$1/g$，而$\sqrt{-g}/g = -1/\sqrt{-g}$。
:::

在标准正交标架中$\sqrt{-g} = 1$，[[#eq-volume]]就是$c\,\dd\tau$乘以观测者测得的固有体积。在较低维数中，同样的论证给出球面的面积元$\sqrt{g}\,\dd\theta\,\dd\phi = a^2\sin\theta\,\dd\theta\,\dd\phi$，以及静态时空中$t$为常数的截面的固有体积元$\sqrt{\det(g_{ij})}\,\dd^3x$。

::: example 数一数热层发出的光子 {#ex-layer}
[[#ex-accretion]]中的中子星被一层薄而热的大气覆盖，它位于$r = 12.0\,\mathrm{km}$与$12.5\,\mathrm{km}$之间，每单位固有体积、每单位固有时发射$n$个光子。求这一层的固有体积，以及按远处的钟计时，每单位时间$t$发射的光子数。
::: solution
空间度规满足$\sqrt{\det(g_{ij})} = f^{-1/2}r^2\sin\theta$，所以固有体积为

$$
V = 4\pi\int_{12.0\,\mathrm{km}}^{12.5\,\mathrm{km}}\frac{r^2\,\dd r}{\sqrt{1 - r_s/r}} = 1.203\times 10^{12}\,\mathrm{m^3},
$$

这是取$r_s = 4.725\,\mathrm{km}$作数值积分的结果。欧几里得值$\tfrac43\pi(r_2^3 - r_1^3)$是$9.430\times 10^{11}\,\mathrm{m^3}$，前者是它的$1.276$倍。

时空的一个区域内的发射次数是$n/c$乘以它的四维体积。对完整的度规，

$$
\sqrt{-g} = \sqrt{f\cdot f^{-1}\cdot r^2\cdot r^2\sin^2\theta} = r^2\sin\theta ,
$$

与平直时空完全相同：变慢的钟与伸长的径向距离恰好互相抵偿。所以每单位$t$的光子数是$n\times 9.430\times 10^{11}\,\mathrm{m^3}$。如果只拿$n$乘以固有体积，就会把发射率高估$28\%$。（这些光子还会红移，有一些还会落回去；这里数的只是发射次数。）
:::
:::

## 两种号差 {#signature}

本站的[[relativity]]和[[electrodynamics]]采用$(+,-,-,-)$，大部分粒子物理文献也是如此；这里和[[gravitation]]采用$(-,+,+,+)$。在两者之间切换，就是把$g_{\mu\nu}$换成$-g_{\mu\nu}$，而一切不借助度规定义的量都不动。所以规则是：**数一数度规或其逆用了多少次**。用了奇数次，就要变号。

| 量 | 本课程，$(-,+,+,+)$ | 相对论与电动力学，$(+,-,-,-)$ |
|---|---|---|
| $x^\mu$，$u^\mu$，$p^\mu$，$A^\mu$，$J^\mu$，$\partial_\mu$ | 相同 | 相同 |
| $x_\mu$ | $(-ct, \mathbf x)$ | $(ct, -\mathbf x)$ |
| 类时矢量 | $V\cdot V < 0$ | $V\cdot V > 0$ |
| 固有时 | $c^2\dd\tau^2 = -\dd s^2$ | $c^2\dd\tau^2 = \dd s^2$ |
| $u_\mu u^\mu$，$p_\mu p^\mu$ | $-c^2$，$-m^2c^2$ | $c^2$，$m^2c^2$ |
| 观测者$u$测得的能量 | $-p_\mu u^\mu$ | $p_\mu u^\mu$ |
| 平直时空的$g^{\mu\nu}\partial_\mu\partial_\nu$ | $-c^{-2}\partial_t^2 + \nabla^2$ | $c^{-2}\partial_t^2 - \nabla^2$ |
| $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ | $F_{10} = E_x/c$，$F_{12} = B_z$ | $F_{10} = -E_x/c$，$F_{12} = -B_z$ |
| 力的定律 | $\dd p^\mu/\dd\tau = qF^\mu{}_\nu u^\nu$ | 相同 |
| 有源的麦克斯韦方程 | $\partial_\mu F^{\nu\mu} = \mu_0J^\nu$ | $\partial_\mu F^{\mu\nu} = \mu_0J^\nu$ |

最后三行需要小心。势$A^\mu = (V/c, \mathbf A)$的上分量在两种约定中相同，所以$A_\nu$以及$F_{\mu\nu}$变号。把两个指标都升上去要用两次度规，所以$F^{\mu\nu}$也变号；但$F^\mu{}_\nu$不变号，电荷受的力也就相同。在后面的章节里，克里斯托费尔符号以及张量$R^\rho{}_{\sigma\mu\nu}$和$R_{\mu\nu}$在切换号差时保持不变，而曲率标量$R = g^{\mu\nu}R_{\mu\nu}$反号。

::: warning 能量不能不带负号就写成下分量
在我们的号差下，对平直时空中静止的粒子，$p_0 = g_{00}p^0$是**负**的：$p_0 = -E/c$。如果从采用另一种号差的书上照抄$E = p_0c$，就会得到负能量，再过一页，吸引力就变成了排斥力。稳妥的写法是$E = -p\cdot u$，并明确说出观测者是谁。
:::

::: history 从黎曼的演讲到爱因斯坦的记号
1854年6月，黎曼（Bernhard Riemann）在就职演讲中引入了$n$维流形，其线元逐点变化；演讲直到1868年才印行，那时他去世已有两年。克里斯托费尔（Elwin Bruno Christoffel，1869年）和随后的里奇（Gregorio Ricci-Curbastro）弄清了在这种空间中如何求导；1900年，里奇和他的学生列维–奇维塔（Tullio Levi-Civita）发表了“绝对微分学”。“张量”一词的现代含义来自福格特（Woldemar Voigt）1898年关于晶体的著作。闵可夫斯基（Hermann Minkowski）在1907至1908年赋予狭义相对论四维的形式。从1912年起，爱因斯坦（Albert Einstein）在苏黎世从朋友格罗斯曼（Marcel Grossmann）那里学习里奇的演算，并在1916年的综述文章中引入了省略求和号的约定。用相互重叠的坐标卡来定义流形，是后来才严格化的：外尔（Hermann Weyl）在1913年针对曲面，惠特尼（Hassler Whitney）在1936年针对一般情形。
:::

## 后续内容 {#leads}

[[#ex-field-tensor]]说明张量的偏导数不是张量，螺线的图说明了原因：基矢量在转动。[[general-relativity/geodesics]]一章用系数[[#eq-c-solution]]来修正导数，这些系数就是换了装束的克里斯托费尔符号，然后用所得结果说明什么是直线。没有任何坐标能消除的那$20$个数，在[[general-relativity/curvature]]中成为黎曼张量。体积元[[#eq-volume]]是[[general-relativity/einstein-equation]]中作用量的第一个组成部分。至于标量积$-p\cdot u$，把其中的四维速度换成属于时空某种对称性的矢量，它就会在[[general-relativity/rotating-black-holes]]中告诉我们：旋转黑洞附近的粒子，从远处来核算怎么会有负能量，尽管与它相遇的任何观测者都不会测到负能量。

::: summary
- 坐标为事件命名，不测量任何东西。流形是由相容的坐标卡覆盖的点集；球面至少需要两个坐标卡。
- 切矢量是沿曲线的导数，$V = V^\mu\partial_\mu$。对偶矢量是矢量上的线性映射，基本例子是梯度$\dd f$。
- 张量是多重线性映射。分量变换时每个指标带一个雅可比因子，所以在一个坐标卡中成立的张量等式在所有坐标卡中都成立。缩并把一个上指标与一个下指标配对。
- 度规给出长度、角度、固有时和光锥，并用来升降指标。本课程中它的号差是$(-,+,+,+)$。
- 测量结果是与标准正交标架的标量积：能量为$E = -p\cdot u$，对两个四维速度有$\gamma = -u\cdot w/c^2$。
- 适当的坐标可以使一个事件处$g_{\mu\nu} = \eta_{\mu\nu}$，并使所有一阶导数为零。$100$个二阶导数中有$20$个组合无法消除，它们就是曲率。
- 不变体积元是$\sqrt{-g}\,\dd^4x$。
- 要改换号差，就数度规用了几次：$V^\mu$不变号，$V_\mu$和$V\cdot V$变号。
:::

## 习题 {#exercises}

::: exercise 雷达上的小船 {level=1 check="5"}
港口的一部雷达位于极坐标原点，报告一艘小船在$r = 400\,\mathrm{m}$处，$V^r = 3.0\,\mathrm{m/s}$，$V^\phi = 0.010\,\mathrm{rad/s}$。求它的速率，以米每秒为单位。
::: solution
平面的度规是$\dd s^2 = \dd r^2 + r^2\dd\phi^2$，所以

$$
\abs{V}^2 = g_{\mu\nu}V^\mu V^\nu = (V^r)^2 + r^2(V^\phi)^2 = 3.0^2 + (400\times 0.010)^2 = 9.0 + 16.0 = 25.0\,\mathrm{m^2/s^2} .
$$

速率为$5.0\,\mathrm{m/s}$。不用度规而直接把分量的平方相加，就会把单位不同的量加在一起。
:::
:::

::: exercise 看似很慢，其实太快 {level=1 check="187.2"}
在黑洞附近$r = 2r_s$处，同一条径线上的两个事件相隔$\dd t = 1.000\,\mu\mathrm{s}$和$\dd r = 200.0\,\mathrm{m}$。连接它们的信号的坐标速率应为$2.0\times 10^{8}\,\mathrm{m/s}$，小于$c$。能发出这样的信号吗？以米为单位给出$\sqrt{\abs{\dd s^2}}$，取四位有效数字。
::: solution
在$r = 2r_s$处，史瓦西度规的$f = 1/2$：

$$
\dd s^2 = -\tfrac12(c\,\dd t)^2 + 2\,\dd r^2 = -\tfrac12(299.792\,\mathrm{m})^2 + 2(200.0\,\mathrm{m})^2 = -44\,938 + 80\,000 = 35\,062\,\mathrm{m^2} .
$$

间隔为正，所以两事件的分隔是类空的，没有信号能把它们联系起来。它们之间的固有距离是$\sqrt{35\,062} = 187.2\,\mathrm{m}$。光在这里的坐标速率是$fc = c/2$，每微秒$200\,\mathrm{m}$比它更快。
:::
:::

::: exercise 数分量 {level=1 check="4"}
四维中$(0,3)$型全反对称张量有多少个独立分量？
::: solution
两个指标相等时分量为零；三个互异的指标值相同而次序不同的分量，只相差正负号。所以从四个值中每选出三个不同的值，就有一个独立分量：$\binom43 = 4$，即$T_{012}$、$T_{013}$、$T_{023}$和$T_{123}$。在$n$维中，有$k$个指标的反对称张量有$\binom nk$个独立分量。
:::
:::

::: exercise 球极投影坐标中的球面 {level=2}
对半径为$a$的球面，[[#ex-stereographic]]中投影的逆映射是

$$
x = \frac{2au}{1 + u^2 + w^2}, \qquad y = \frac{2aw}{1 + u^2 + w^2}, \qquad z = a\,\frac{u^2 + w^2 - 1}{1 + u^2 + w^2}
$$

（第二个坐标记为$w$）。求这组坐标中的度规，并验证总面积为$4\pi a^2$。
::: hint
在平面上使用极坐标$u = q\cos\phi$，$w = q\sin\phi$，并找出$q$与$\theta$的关系。
:::
::: solution
令$u = q\cos\phi$，$w = q\sin\phi$。则$a\sin\theta = \sqrt{x^2 + y^2} = 2aq/(1 + q^2)$，$\cos\theta = (q^2 - 1)/(q^2 + 1)$。对第二个关系式求微分：

$$
-\sin\theta\,\dd\theta = \frac{4q\,\dd q}{(1 + q^2)^2} \quad\Longrightarrow\quad \dd\theta = -\frac{4q}{(1 + q^2)^2}\cdot\frac{1 + q^2}{2q}\,\dd q = -\frac{2\,\dd q}{1 + q^2} .
$$

把两者代入[[#eq-sphere-metric]]：

$$
\dd s^2 = a^2\left[\frac{4\,\dd q^2}{(1 + q^2)^2} + \frac{4q^2\,\dd\phi^2}{(1 + q^2)^2}\right] = \frac{4a^2(\dd u^2 + \dd w^2)}{(1 + u^2 + w^2)^2} .
$$

这个度规是平直度规乘以一个函数，所以地图上的角度就是球面上的真实角度。面积元是$\sqrt{\det g}\,\dd u\,\dd w = 4a^2(1 + q^2)^{-2}\,q\,\dd q\,\dd\phi$，总面积为

$$
2\pi\int_0^\infty\frac{4a^2q\,\dd q}{(1 + q^2)^2} = 4\pi a^2\int_1^\infty\frac{\dd s}{s^2} = 4\pi a^2, \qquad s = 1 + q^2 .
$$

漏掉的那个极点没有面积。
:::
:::

::: exercise 同名的两个矢量 {level=2 #exr-partial-r}
设$v = ct + r_*$，其中$\dd r_*/\dd r = 1/f$，$f = 1 - r_s/r$。用坐标卡$(x^0, r)$的$\partial_0$和$\partial_r$表示坐标卡$(v, r)$的坐标基矢量，并求两个坐标卡中的标量积$\partial_r\cdot\partial_r$。
::: hint
把第二个坐标卡的矢量记为$\bar\partial$，并利用$\bar\partial_r = (\partial x^\mu/\partial r)_v\,\partial_\mu$。
:::
::: solution
把$(v, r)$的基记为$\bar\partial_v, \bar\partial_r$。用新坐标表示旧坐标，有$x^0 = v - r_*(r)$，$r = r$，所以

$$
\bar\partial_v = \pdv{x^0}{v}\,\partial_0 = \partial_0, \qquad \bar\partial_r = \Bigl(\pdv{x^0}{r}\Bigr)_v\partial_0 + \partial_r = -\frac1f\,\partial_0 + \partial_r .
$$

函数$r$是同一个，但$\bar\partial_r \neq \partial_r$：保持$v$不变而沿$r$移动，意味着同时在$t$上倒退。在第一个坐标卡中，$\partial_r\cdot\partial_r = g_{rr} = 1/f > 0$（$r > r_s$），是类空的。在第二个坐标卡中，

$$
\bar\partial_r\cdot\bar\partial_r = \frac{1}{f^2}\,g_{00} + g_{rr} = -\frac{f}{f^2} + \frac1f = 0 ,
$$

是类光矢量。它沿着入射光线的方向，在这些光线上$v$为常数。这与[[gravitation/black-holes#eq-ef|度规的爱丁顿–芬克尔斯坦形式]]中$g_{rr} = 0$一致。
:::
:::

::: exercise 光子追赶下落的观测者 {level=2 check="2/3"}
从远处沿径向向内发出一个光子，那里的静态观测者测得它的能量为$E_\infty$。在$r = 4r_s$处，它追上一个从无穷远由静止沿径向下落的观测者。求这个观测者测得的能量，以$E_\infty$为单位，并与同一地点的静态观测者测得的能量比较。
::: hint
对光子，$p^0 = E_\infty/(cf)$；再由$p\cdot p = 0$确定$p^r$。第一个关系式表达了$-p_0$的守恒，下一章将给出证明。
:::
::: solution
光子有$p^0 = E_\infty/(cf)$。由$-f(p^0)^2 + (p^r)^2/f = 0$以及运动向内，得$p^r = -fp^0 = -E_\infty/c$。与[[#ex-accretion]]一样，观测者有$u^0 = c/f$，$u^r = -cs$，其中$s = \sqrt{r_s/r}$，而$f = 1 - s^2$。于是

$$
E = -p\cdot u = fp^0u^0 - \frac{p^ru^r}{f} = \frac{E_\infty}{f} - \frac{E_\infty s}{f} = \frac{1 - s}{1 - s^2}\,E_\infty = \frac{E_\infty}{1 + s} .
$$

在$r = 4r_s$处$s = 1/2$，$E = \tfrac23E_\infty$，是红移。静态观测者有$u^0 = c/\sqrt f$，$u^r = 0$，测得$E_\infty/\sqrt f = E_\infty/\sqrt{0.75} = 1.155\,E_\infty$，是蓝移。下落的观测者以速率$sc = c/2$逃离光，多普勒因子$\sqrt{(1 - s)/(1 + s)} = 0.577$把$1.155$变成$0.667$。同一个光子、同一个事件却有两个能量，因为能量属于光子与观测者这一对。
:::
:::

::: exercise 翻译克莱因–戈尔登方程 {level=2}
在一本采用号差$(+,-,-,-)$的书中，一个相对论性波动方程写作$\bigl(\partial_\mu\partial^\mu + m^2c^2/\hbar^2\bigr)\psi = 0$。把它改写成我们的号差。然后取$k_\mu = p_\mu/\hbar$，验证平面波$\psi = e^{ik_\mu x^\mu}$给出$E^2 = p^2c^2 + m^2c^4$。
::: solution
算符$\partial_\mu\partial^\mu = g^{\mu\nu}\partial_\mu\partial_\nu$用了一次逆度规，所以变号。质量项没有用到度规。在我们的号差下，方程是

$$
\Bigl(\partial_\mu\partial^\mu - \frac{m^2c^2}{\hbar^2}\Bigr)\psi = 0, \qquad \partial_\mu\partial^\mu = -\frac{1}{c^2}\frac{\partial^2}{\partial t^2} + \nabla^2 .
$$

对平面波，$\partial_\mu\partial^\mu\psi = -k_\mu k^\mu\psi$，所以$k_\mu k^\mu = -m^2c^2/\hbar^2$，即$p_\mu p^\mu = -m^2c^2$。代入$p^\mu = (E/c, \mathbf p)$，得$-E^2/c^2 + p^2 = -m^2c^2$，也就是$E^2 = p^2c^2 + m^2c^4$。在我们的号差下，相位$k_\mu x^\mu = \mathbf k\cdot\mathbf x - \omega t$就是通常的相位，指数中不必另加负号。
:::
:::

::: exercise 列维–奇维塔张量的平方 {level=2 check="-24"}
在号差为$(-,+,+,+)$的四维时空中，计算$\varepsilon_{\mu\nu\rho\sigma}\,\varepsilon^{\mu\nu\rho\sigma}$。
::: solution
由[[#eq-levi-civita]]，和式中的每一项为

$$
\sqrt{-g}\,[\mu\nu\rho\sigma]\cdot\Bigl(-\frac{1}{\sqrt{-g}}\Bigr)[\mu\nu\rho\sigma] = -[\mu\nu\rho\sigma]^2 .
$$

对$4! = 24$个置换，平方为$1$，其余为$0$，所以和是$-24$。负号来自唯一的时间方向。在三维欧几里得空间中，相应的和是$+3! = 6$。
:::
:::

::: exercise 商定理 {level=3}
设数组$T_{\mu\nu}$在每个坐标系中都已给出，并且具有如下性质：对**每一个**矢量$V^\nu$，乘积$T_{\mu\nu}V^\nu$都是某个对偶矢量的分量。证明$T_{\mu\nu}$是张量。并举例说明，如果只知道这一性质对某一个矢量场成立，则结论不成立。
::: hint
对$\omega_\mu = T_{\mu\nu}V^\nu$写出对偶矢量的变换律，用$V'$表示$V$，再利用$V'$的任意性。
:::
::: solution
设$\omega_\mu = T_{\mu\nu}V^\nu$，$\omega'_\mu = T'_{\mu\nu}V'^\nu$。按假设，$\omega'_\mu = (\partial x^\alpha/\partial x'^\mu)\,\omega_\alpha$。矢量变换律的逆是$V^\beta = (\partial x^\beta/\partial x'^\nu)V'^\nu$。因此

$$
T'_{\mu\nu}V'^\nu = \pdv{x^\alpha}{x'^\mu}\,T_{\alpha\beta}V^\beta = \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\nu}\,T_{\alpha\beta}\,V'^\nu .
$$

所以数组$X_{\mu\nu} = T'_{\mu\nu} - (\partial x^\alpha/\partial x'^\mu)(\partial x^\beta/\partial x'^\nu)T_{\alpha\beta}$对每个$V'$都满足$X_{\mu\nu}V'^\nu = 0$。取只有一个非零分量的$V'$，即$V'^\nu = \delta^\nu_\lambda$，则对每个$\lambda$有$X_{\mu\lambda} = 0$，这就是张量变换律。

反例如下。设$V$是某一个矢量场，在某个坐标卡$x^\mu$中$V^0 = 0$。定义数组如下：在坐标卡$x^\mu$中$T_{\mu0} = 1$，$T_{\mu i} = 0$；在其他每个坐标卡中$T'_{\mu\nu} = 0$。那么在所有坐标卡中都有$T_{\mu\nu}V^\nu = 0$，这是一个对偶矢量；但一个数组若在一个坐标卡中为零而在另一个中不为零，就不是张量。
:::
:::

::: exercise 时空中的直角 {level=3}
证明两个以后常用的事实。(a) 与类时矢量正交的非零矢量是类空的。(b) 两个互相正交的非零类光矢量成比例。
::: hint
所有论断都只涉及一点处的标量积，所以可以在标准正交标架中讨论。对(a)，选取$e_{(0)}$沿类时矢量方向的标架。对(b)，利用柯西–施瓦茨不等式中等号成立的条件。
:::
::: solution
(a) 设$u$类时。选取标准正交标架，使$e_{(0)}$与$u$成比例。若$V\cdot u = 0$，则$V^{(0)} = -V\cdot e_{(0)} = 0$，所以$V\cdot V = \sum_i(V^{(i)})^2$。除非所有$V^{(i)}$为零，它是正的；而若全为零，则$V = 0$。所以$V$是类空的。

(b) 设$k$与$l$类光，且$k\cdot l = 0$。在任一标准正交标架中写$k = (k^0, \mathbf k)$，$l = (l^0, \mathbf l)$。类光条件说明$\abs{\mathbf k}^2 = (k^0)^2$，$\abs{\mathbf l}^2 = (l^0)^2$。如果$k^0$为零，$\mathbf k$也会为零，所以$k^0 \neq 0$且$\mathbf k \neq 0$。正交性说明$\mathbf k\cdot\mathbf l = k^0l^0$，所以

$$
(\mathbf k\cdot\mathbf l)^2 = (k^0)^2(l^0)^2 = \abs{\mathbf k}^2\,\abs{\mathbf l}^2 .
$$

这是普通三维矢量的柯西–施瓦茨不等式取等号的情形，只有当$\mathbf l = \alpha\mathbf k$（$\alpha$为某个数）时才成立。于是$k^0l^0 = \alpha\abs{\mathbf k}^2 = \alpha(k^0)^2$，所以$l^0 = \alpha k^0$，从而$l = \alpha k$。

事实(b)有一个奇特的推论：在类光曲面上，曲面的法矢量是类光的，因而与自身正交，所以它同时又**位于**曲面之内。黑洞的视界就是这样的曲面。
:::
:::

::: exercise 地球仪上的局部惯性坐标 {level=3 #exr-normal}
在半径为$a$的球面的北极附近，使用$x = a\theta\cos\phi$和$y = a\theta\sin\phi$，这是一张到极点的距离都准确的地图的坐标。证明：准确到坐标的二阶项，

$$
\dd s^2 = \dd x^2 + \dd y^2 - \frac{(x\,\dd y - y\,\dd x)^2}{3a^2} + \cdots ,
$$

所以在极点处度规为$\delta_{ij}$，且一阶导数为零。在离地球极点$100\,\mathrm{km}$处（$a = 6371\,\mathrm{km}$），修正有多大？
::: hint
记$R = a\theta = \sqrt{x^2 + y^2}$，把$\sin^2\theta$展开到四阶，并注意$R^2\dd\phi = x\,\dd y - y\,\dd x$。
:::
::: solution
用$R = a\theta$表示，度规[[#eq-sphere-metric]]是$\dd s^2 = \dd R^2 + a^2\sin^2(R/a)\,\dd\phi^2$。展开得

$$
a^2\sin^2\frac Ra = a^2\Bigl(\frac Ra - \frac{R^3}{6a^3} + \cdots\Bigr)^2 = R^2 - \frac{R^4}{3a^2} + \cdots .
$$

因此

$$
\dd s^2 = \bigl(\dd R^2 + R^2\dd\phi^2\bigr) - \frac{(R^2\dd\phi)^2}{3a^2} + \cdots = \dd x^2 + \dd y^2 - \frac{(x\,\dd y - y\,\dd x)^2}{3a^2} + \cdots ,
$$

因为$(R, \phi)$是$(x, y)$平面的极坐标，在那里$R^2\dd\phi = x\,\dd y - y\,\dd x$。写成分量，$g_{xx} = 1 - y^2/(3a^2)$，$g_{xy} = xy/(3a^2)$，$g_{yy} = 1 - x^2/(3a^2)$。所有修正都是二次的，所以在极点处一阶导数为零，而二阶导数不为零。它们携带着曲面所具有的那唯一一个曲率数$1/a^2$。

在$R = 100\,\mathrm{km}$处，东西方向一小步的长度平方的修正是$R^2/(3a^2) = (100/6371)^2/3 = 8.2\times 10^{-5}$，所以地图上的横向长度约有$10^5$分之四的误差。在一张城区地图上，没有人会注意到地球是圆的。
:::
:::
