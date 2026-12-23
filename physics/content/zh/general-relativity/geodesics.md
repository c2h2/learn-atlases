一架客机沿北纬40度线飞越太平洋，航向正东，速率稳定在$250\,\mathrm{m/s}$。几个小时里，罗盘上的航向始终不变。它是在笔直向前飞吗？

不是。先不管地球的自转，它会另外带来一个科里奥利项。这时，只要加速度计足够灵敏，乘客就会发现飞机正在向左转弯，加速度为$8.2\,\mathrm{mm/s^2}$；飞行员必须保持约$0.05^\circ$的倾侧角，才能留在这条纬线上。另一架从不转弯的飞机则沿大圆飞行，它的航向不断变化，速度在纬度和经度方向的两个分量也都在变。分量不变不等于矢量不变，分量改变也不等于矢量在转动。

我们在[[general-relativity/tensors]]中见过其中的原因：坐标系的基矢量逐点变化，而分量的偏导数对此毫无察觉。本章要构造一种能察觉这一点的导数。有了它，我们就能说清：怎样把一个矢量沿路径搬运而不使它转动，什么是直线，观测者感受到的是哪个加速度。时空中的直线就是自由下落的路径，所以引力正是在这一章里不再是一种力。最后，度规的对称性将给出守恒量，使运动方程可以求解。你需要[[analytical-mechanics/lagrangian]]中的欧拉–拉格朗日方程。

## 偏导数为什么不行 {#failure}

对矢量场的变换律$V'^\nu = (\partial x'^\nu/\partial x^\beta)V^\beta$求导：

$$
\partial'_\mu V'^\nu = \pdv{x^\alpha}{x'^\mu}\,\pdv{x'^\nu}{x^\beta}\,\partial_\alpha V^\beta + \pdv{x^\alpha}{x'^\mu}\,\frac{\partial^2x'^\nu}{\partial x^\alpha\partial x^\beta}\,V^\beta .
$$ {#eq-partial-fails}

第一项符合$(1,1)$型张量的变换律。第二项除非坐标变换是线性的，否则不为零。所以$\partial_\mu V^\nu$是否为零取决于坐标卡，不能用它来表述“$V$是常矢量”。

背后的几何很简单。求导就是把$x + \dd x$处的矢量与$x$处的矢量相比较。它们属于两个不同的切空间，在我们有了把矢量从一点搬到邻近一点的规则之前，它们的分量之差没有意义。这样的规则叫做**联络**。我们将看到，度规恰好给出一个当之无愧的联络。

## 协变导数 {#covariant}

我们先问一个好的导数应当做到什么，再看这些要求还留下多少自由。

::: definition 协变导数 {#def-covariant-derivative}
**协变导数**$\nabla$把$(k, l)$型张量场变为$(k, l+1)$型张量场，记作$\nabla_\mu T^{\cdots}{}_{\cdots}$，满足：

1. 线性：对常数$a, b$，$\nabla(aS + bT) = a\nabla S + b\nabla T$；
2. 乘积法则：对任意的张量乘积，$\nabla_\mu(ST) = (\nabla_\mu S)T + S\,\nabla_\mu T$；
3. 作用在函数上就是梯度：$\nabla_\mu f = \partial_\mu f$；
4. 与缩并可交换。

它在一个坐标卡中的**联络系数**$\Gamma^\lambda{}_{\mu\nu}$说明基矢量如何变化：$\nabla_\mu\partial_\nu = \Gamma^\lambda{}_{\mu\nu}\,\partial_\lambda$。
:::

这些规则决定了其他一切导数。对矢量，把乘积法则用于$V = V^\nu\partial_\nu$，其中诸$V^\nu$是函数：

$$
\nabla_\mu V = (\partial_\mu V^\nu)\,\partial_\nu + V^\lambda\,\Gamma^\nu{}_{\mu\lambda}\,\partial_\nu
\quad\Longrightarrow\quad
\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu{}_{\mu\lambda}V^\lambda .
$$ {#eq-nabla-vector}

第一项是分量的变化，第二项是基的变化。对于对偶矢量，利用$\omega_\nu V^\nu$是函数这一事实。由规则2、3、4，

$$
\partial_\mu(\omega_\nu V^\nu) = (\nabla_\mu\omega_\nu)V^\nu + \omega_\nu\bigl(\partial_\mu V^\nu + \Gamma^\nu{}_{\mu\lambda}V^\lambda\bigr).
$$

用普通的乘积法则展开左边，消去$\omega_\nu\partial_\mu V^\nu$，并重新命名求和指标。由于$V$是任意的，

$$
\nabla_\mu\omega_\nu = \partial_\mu\omega_\nu - \Gamma^\lambda{}_{\mu\nu}\,\omega_\lambda .
$$ {#eq-nabla-form}

对一般的张量，每个上指标带来一个[[#eq-nabla-vector]]那样的项，每个下指标带来一个[[#eq-nabla-form]]那样的项。例如

$$
\nabla_\rho T^\mu{}_\nu = \partial_\rho T^\mu{}_\nu + \Gamma^\mu{}_{\rho\lambda}T^\lambda{}_\nu - \Gamma^\lambda{}_{\rho\nu}T^\mu{}_\lambda, \qquad
\nabla_\rho g_{\mu\nu} = \partial_\rho g_{\mu\nu} - \Gamma^\lambda{}_{\rho\mu}g_{\lambda\nu} - \Gamma^\lambda{}_{\rho\nu}g_{\mu\lambda} .
$$ {#eq-nabla-tensor}

::: proposition 联络系数不是张量 {#prop-gamma-law}
在坐标变换下

$$
\Gamma'^\nu{}_{\mu\lambda} = \pdv{x'^\nu}{x^\gamma}\,\pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\lambda}\,\Gamma^\gamma{}_{\alpha\beta} + \pdv{x'^\nu}{x^\gamma}\,\frac{\partial^2x^\gamma}{\partial x'^\mu\partial x'^\lambda} .
$$ {#eq-gamma-law}

两组联络系数之差是张量；同一组联络系数的反对称部分$\Gamma^\nu{}_{\mu\lambda} - \Gamma^\nu{}_{\lambda\mu}$也是张量。
:::

::: proof
在新坐标卡中使用定义。新的基矢量是$\partial'_\lambda = (\partial x^\beta/\partial x'^\lambda)\,\partial_\beta$，并且因为$\nabla$增加一个张量下指标，有$\nabla'_\mu = (\partial x^\alpha/\partial x'^\mu)\nabla_\alpha$。由乘积法则，

$$
\nabla'_\mu\partial'_\lambda = \pdv{x^\alpha}{x'^\mu}\nabla_\alpha\Bigl(\pdv{x^\beta}{x'^\lambda}\,\partial_\beta\Bigr) = \frac{\partial^2x^\gamma}{\partial x'^\mu\partial x'^\lambda}\,\partial_\gamma + \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\lambda}\,\Gamma^\gamma{}_{\alpha\beta}\,\partial_\gamma .
$$

写出$\partial_\gamma = (\partial x'^\nu/\partial x^\gamma)\,\partial'_\nu$，读出$\partial'_\nu$的系数即可。[[#eq-gamma-law]]的第二项不含$\Gamma$，并且关于$\mu$与$\lambda$对称，所以在两个联络之差中抵消，在一个联络的反对称部分中也抵消。剩下的部分变换时每个指标带一个雅可比因子。
:::

反对称部分称为**挠率**。若它为零，则$\nabla_\mu\nabla_\nu f = \partial_\mu\partial_\nu f - \Gamma^\lambda{}_{\mu\nu}\partial_\lambda f$关于$\mu$与$\nu$对称，函数的二阶导数便像通常那样可以交换。

## 度规的联络 {#levi-civita}

::: theorem 列维–奇维塔联络 {#thm-levi-civita}
在带有度规的流形上，恰有一个协变导数既无挠率，即$\Gamma^\lambda{}_{\mu\nu} = \Gamma^\lambda{}_{\nu\mu}$，又与度规相容，即$\nabla_\rho g_{\mu\nu} = 0$。它的系数是**克里斯托费尔符号**

$$
\Gamma^\rho{}_{\mu\nu} = \tfrac12\,g^{\rho\sigma}\bigl(\partial_\mu g_{\sigma\nu} + \partial_\nu g_{\sigma\mu} - \partial_\sigma g_{\mu\nu}\bigr) .
$$ {#eq-christoffel}
:::

::: proof
**唯一性。**定义$\Gamma_{\sigma\mu\nu} = g_{\sigma\rho}\Gamma^\rho{}_{\mu\nu}$，它关于后两个指标对称。由[[#eq-nabla-tensor]]，相容性就是$\partial_\rho g_{\mu\nu} = \Gamma_{\nu\rho\mu} + \Gamma_{\mu\rho\nu}$。把指标轮换，写出三个这样的式子：

$$
\begin{aligned}
\partial_\mu g_{\sigma\nu} &= \Gamma_{\nu\mu\sigma} + \Gamma_{\sigma\mu\nu},\\
\partial_\nu g_{\sigma\mu} &= \Gamma_{\mu\nu\sigma} + \Gamma_{\sigma\nu\mu},\\
\partial_\sigma g_{\mu\nu} &= \Gamma_{\nu\sigma\mu} + \Gamma_{\mu\sigma\nu}.
\end{aligned}
$$

前两式相加，减去第三式。由后两个指标的对称性，$\Gamma_{\nu\mu\sigma}$与$\Gamma_{\nu\sigma\mu}$抵消，$\Gamma_{\mu\nu\sigma}$与$\Gamma_{\mu\sigma\nu}$抵消，剩下的是$2\Gamma_{\sigma\mu\nu}$。用$g^{\rho\sigma}$升$\sigma$，就得到[[#eq-christoffel]]。所以具有这两条性质的联络只能有这些系数。

**存在性。**在每个坐标卡中用[[#eq-christoffel]]定义$\Gamma$。它是对称的，代入[[#eq-nabla-tensor]]即得$\nabla_\rho g_{\mu\nu} = 0$。还要验证两个坐标卡中的定义由[[#eq-gamma-law]]相联系，这样它们描述的才是同一个导数。用[[#eq-gamma-law]]变换第一个坐标卡中的系数。所得结果仍是对称的，因为附加项对称；它仍与度规相容，因为$\nabla g = 0$是张量等式。把刚证明的唯一性用于第二个坐标卡，可知它就等于该坐标卡中的[[#eq-christoffel]]。
:::

从现在起，$\nabla$总是指这一个。相容性意味着可以在导数号内升降指标：$g_{\mu\nu}\nabla_\rho V^\nu = \nabla_\rho V_\mu$。在[[general-relativity/tensors#thm-local-frame]]的局部惯性坐标中，度规的一阶导数在事件$p$处为零，所以那里所有克里斯托费尔符号为零，在$p$点有$\nabla_\mu = \partial_\mu$。这就是等效原理的计算形式：用$\partial_\mu$写出的狭义相对论定律，把$\partial_\mu$换成$\nabla_\mu$，就成为引力场中的定律。

::: warning 克里斯托费尔符号不是引力场强
人们很容易把$\Gamma \neq 0$读成“这里有引力”。平面在极坐标中有$\Gamma^r{}_{\phi\phi} = -r$，却没有引力；而在最强的引力场中，自由下落的参考系在一点处有$\Gamma = 0$。这些符号同时描述坐标卡和引力，正如惯性力与引力总是一起被感受到。只有由$\Gamma$的导数构成的曲率张量（见[[general-relativity/curvature]]）才能把两者分开。
:::

::: example 极坐标中的常矢量场 {#ex-polar}
求平面在极坐标中的克里斯托费尔符号，并验证均匀场$V = \partial_x$的协变导数为零。
::: solution
度规为$g_{rr} = 1$，$g_{\phi\phi} = r^2$，唯一不为零的导数是$\partial_rg_{\phi\phi} = 2r$。由[[#eq-christoffel]]，

$$
\Gamma^r{}_{\phi\phi} = \tfrac12g^{rr}(-\partial_rg_{\phi\phi}) = -r, \qquad \Gamma^\phi{}_{r\phi} = \Gamma^\phi{}_{\phi r} = \tfrac12g^{\phi\phi}\,\partial_rg_{\phi\phi} = \frac1r .
$$

$\partial_x$的分量已在[[general-relativity/tensors]]中求出：$V^r = \cos\phi$，$V^\phi = -\sin\phi/r$。四个协变导数全部为零：

$$
\begin{aligned}
\nabla_rV^r &= \partial_r\cos\phi = 0, &
\nabla_rV^\phi &= \partial_r\Bigl(-\frac{\sin\phi}{r}\Bigr) + \frac1rV^\phi = \frac{\sin\phi}{r^2} - \frac{\sin\phi}{r^2} = 0,\\[6pt]
\nabla_\phi V^r &= -\sin\phi - rV^\phi = 0, &
\nabla_\phi V^\phi &= -\frac{\cos\phi}{r} + \frac1rV^r = 0 .
\end{aligned}
$$

在笛卡儿坐标中$\Gamma = 0$，分量是常数，张量$\nabla V$为零，所以它在这里也必定为零。
:::
:::

对球面$\dd s^2 = a^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$，由$\partial_\theta g_{\phi\phi} = 2a^2\sin\theta\cos\theta$作同样简短的计算，得

$$
\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi{}_{\theta\phi} = \Gamma^\phi{}_{\phi\theta} = \cot\theta ,
$$ {#eq-sphere-gamma}

其余都为零。半径消掉了。

### 不用克里斯托费尔符号求散度

::: proposition 散度与达朗贝尔算符 {#prop-divergence}
对矢量场$V$和函数$f$，

$$
\nabla_\mu V^\mu = \frac{1}{\sqrt{-g}}\,\partial_\mu\bigl(\sqrt{-g}\,V^\mu\bigr), \qquad
\nabla_\mu\nabla^\mu f = \frac{1}{\sqrt{-g}}\,\partial_\mu\bigl(\sqrt{-g}\,g^{\mu\nu}\partial_\nu f\bigr) .
$$ {#eq-divergence}
:::

::: proof
由[[#eq-nabla-vector]]，$\nabla_\mu V^\mu = \partial_\mu V^\mu + \Gamma^\mu{}_{\mu\lambda}V^\lambda$。在缩并后的符号中，因为$g^{\mu\sigma}$对称，三项中有两项抵消：

$$
\Gamma^\mu{}_{\mu\lambda} = \tfrac12g^{\mu\sigma}\bigl(\partial_\mu g_{\sigma\lambda} + \partial_\lambda g_{\sigma\mu} - \partial_\sigma g_{\mu\lambda}\bigr) = \tfrac12g^{\mu\sigma}\partial_\lambda g_{\mu\sigma} .
$$

行列式求导的雅可比公式是$\partial_\lambda g = g\,g^{\mu\sigma}\partial_\lambda g_{\mu\sigma}$。因此$\Gamma^\mu{}_{\mu\lambda} = \tfrac12\partial_\lambda\ln\abs g = \partial_\lambda\ln\sqrt{-g}$，并且

$$
\nabla_\mu V^\mu = \partial_\mu V^\mu + \frac{\partial_\mu\sqrt{-g}}{\sqrt{-g}}\,V^\mu ,
$$

这就是第一个公式。令$V^\mu = g^{\mu\nu}\partial_\nu f$即得第二个公式。
:::

使用[[general-relativity/tensors#eq-volume]]的不变体积元，$\int\nabla_\mu V^\mu\sqrt{-g}\,\dd^4x = \int\partial_\mu(\sqrt{-g}\,V^\mu)\,\dd^4x$是一个曲面积分。这就是弯曲时空中的高斯定理，它把$\nabla_\mu J^\mu = 0$变为电荷守恒。在三维平直空间中取$\sqrt g = r^2\sin\theta$，[[#eq-divergence]]不必画任何小体积元，就重新给出球坐标中的拉普拉斯算符（[[#exr-laplacian]]）。

## 平行移动 {#transport}

联络沿曲线搬运矢量。对切矢量为$\dot x^\mu$的曲线$x^\mu(\lambda)$，只需要沿曲线方向的导数。

::: definition 平行移动 {#def-parallel-transport}
**沿曲线的协变导数**是

$$
\frac{DV^\mu}{\dd\lambda} = \dot x^\nu\nabla_\nu V^\mu = \deriv{V^\mu}{\lambda} + \Gamma^\mu{}_{\nu\sigma}\,\dot x^\nu V^\sigma .
$$ {#eq-transport}

若$DV^\mu/\dd\lambda = 0$，就说矢量沿该曲线**平行移动**。
:::

这是一阶线性微分方程，所以初始矢量决定了它在以后每一点处移动所得的矢量。若$V$和$W$都作平行移动，则由乘积法则和$\nabla g = 0$，$\dd(g_{\mu\nu}V^\mu W^\nu)/\dd\lambda = 0$。长度和角度都保持不变，这正是“搬运一个矢量而不改变它”的含义。

对普通空间中的曲面，有一个直观的图像。像在平直空间中那样沿曲面移动矢量，每走一小步，就去掉它沿法线方向冒出曲面的那一部分。先求导再投影到切平面上，这一运算是线性的，服从乘积法则，没有挠率，并且与曲面的度规相容；所以由[[#thm-levi-civita]]，它就是列维–奇维塔导数。

::: example 沿纬线绕行一周 {#ex-latitude}
在半径为$a$的球面上，把一个矢量沿余纬为$\theta_0$的圆向东搬运一周。它回来时转过了多少？
::: solution
以$\phi$为参数，则$\dot\theta = 0$，$\dot\phi = 1$。由[[#eq-sphere-gamma]]，平行移动方程为

$$
\deriv{V^\theta}{\phi} = \sin\theta_0\cos\theta_0\,V^\phi, \qquad \deriv{V^\phi}{\phi} = -\cot\theta_0\,V^\theta .
$$

取沿单位矢量测得的分量$A = aV^\theta$（向南）和$B = a\sin\theta_0\,V^\phi$（向东），则$\dd A/\dd\phi = \cos\theta_0\,B$，$\dd B/\dd\phi = -\cos\theta_0\,A$。起初指向南方的矢量，即$A = V_0$，$B = 0$，变为

$$
A = V_0\cos(\phi\cos\theta_0), \qquad B = -V_0\sin(\phi\cos\theta_0).
$$

从球外看，它相对于当地的南、东方向顺时针转过了$\phi\cos\theta_0$。绕行一周后，转角为顺时针$2\pi\cos\theta_0$，最终的方向与逆时针转过

$$
\alpha = 2\pi(1 - \cos\theta_0)
$$ {#eq-holonomy}

相同，而逆时针正是回路绕北极行进的方向。回路内球冠的面积是$2\pi a^2(1 - \cos\theta_0)$，所以$\alpha$等于所围面积除以$a^2$。在赤道上$\alpha = 2\pi$，矢量回来时没有改变，对大圆来说本该如此。在极点附近$\alpha \to 0$：小球冠几乎是平的。
:::
:::

沿闭合回路绕行一周所得的转动，称为该回路的**和乐**。它不为零，是弯曲最清楚的标志；[[general-relativity/curvature]]将把它变成一个张量。

::: widget transport
loop: latitude
theta: 50
caption: 切矢量沿一条纬线绕行一周，这里的余纬是$50^\circ$，即北纬40度线，$\alpha = 2\pi(1 - \cos50^\circ) = 129^\circ$。比较最终的矢量与初始的矢量，然后改变回路的大小。在极点附近，矢量几乎不转；在余纬$60^\circ$处，它回来时恰好反向。转角只取决于所围的面积。
:::

::: example 傅科摆 {#ex-foucault}
1851年，傅科（Léon Foucault）在巴黎先贤祠悬挂了一个摆，那里的纬度是$48.846^\circ$。把摆动的水平方向看作平行移动的矢量，求摆动平面相对于地板转一整圈需要多长时间。
::: solution
在不随地球自转的参考系中，悬挂点每经过一个恒星日，即$23.934\,\mathrm{h}$，就沿纬线绕行一周。重力和摆线的张力都作用在摆动的竖直平面内，不能使该平面绕当地的竖直线转动；摆动方向仅有的变化，是沿竖直方向的那一部分，它使摆动方向保持水平。这正是上面的投影规则，所以摆动方向作平行移动。

由[[#ex-latitude]]，相对于当地的南、东方向，摆动方向顺时针转动，每个恒星日转$\cos\theta_0 = \sin48.846^\circ = 0.7530$圈，即一天转$271^\circ$。转一整圈需要

$$
\frac{23.934\,\mathrm{h}}{0.7530} = 31.8\,\mathrm{h},
$$

与观察相符。一个恒星日之后，摆回到非旋转参考系中的同一位置，它的摆动平面转过了$360^\circ - 271^\circ = 89^\circ$。这个角以弧度计，就是巴黎以北那个球冠的立体角。没有任何力使摆转动，是地球表面弯曲所致。
:::
:::

::: quiz
一个矢量从球面的北极出发，沿一条经线搬到赤道，再沿赤道走四分之一圈，然后沿经线回到北极，全程都是平行移动。它转过了多大角度？
- [ ] $0^\circ$，因为三角形的每一边都是大圆
- [ ] $45^\circ$
- [x] $90^\circ$
- [ ] $180^\circ$
::: solution
这个三角形有三个直角，覆盖球面的八分之一，面积为$4\pi a^2/8 = \tfrac12\pi a^2$。转角等于面积$/a^2 = \pi/2$。你可以动手跟踪它。设矢量起初沿第一条经线方向。到达赤道时它指向南方，沿赤道行进时继续指向南方，再沿第二条经线搬回去，始终背向极点。到了极点，它沿着第二条经线，与出发时的方向相差$90^\circ$。
:::
:::

## 测地线 {#geodesics}

在没有笛卡儿坐标的空间里，什么是直线？普通直线的两种刻画可以搬过来：直线保持自己的方向；直线的长度取极值。在时空中，两者引出同样的曲线。

如果曲线保持自己的方向，它的切矢量就沿曲线自身平行移动：

$$
\frac{D\dot x^\mu}{\dd\lambda} = \frac{\dd^2x^\mu}{\dd\lambda^2} + \Gamma^\mu{}_{\alpha\beta}\,\deriv{x^\alpha}{\lambda}\,\deriv{x^\beta}{\lambda} = 0 .
$$ {#eq-geodesic}

这就是**测地线方程**。给定一个事件和一个初始切矢量，它恰有一个解。沿着解，模方$g_{\mu\nu}\dot x^\mu\dot x^\nu$保持不变，所以测地线起初是类时、类光或类空的，以后也一直如此。

这个方程还确定了参数。若把$\lambda$换成$\sigma(\lambda)$，由链式法则，[[#eq-geodesic]]变为

$$
\frac{\dd^2x^\mu}{\dd\sigma^2} + \Gamma^\mu{}_{\alpha\beta}\,\deriv{x^\alpha}{\sigma}\,\deriv{x^\beta}{\sigma} = \kappa\,\deriv{x^\mu}{\sigma}, \qquad \kappa = -\frac{\dd^2\sigma/\dd\lambda^2}{(\dd\sigma/\dd\lambda)^2} .
$$ {#eq-nonaffine}

路径还是同一条，但速度沿自身方向的长度在变化。使右边为零的参数称为**仿射参数**；由$\kappa$的公式，任意两个仿射参数之间的关系是$\sigma = a\lambda + b$。对类时测地线，固有时是仿射参数，因为$u^\mu$的模方是常数。光线没有固有时，但有仿射参数。通常的选择是使$p^\mu = \dd x^\mu/\dd\lambda$等于它的四维动量。

::: theorem 测地线使固有时取极值 {#thm-extremal}
设一条类时曲线连接两个事件。它的固有时$\tau = \frac1c\int\sqrt{-g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\sigma$在保持两端事件固定的一切微小变分下驻定，当且仅当以固有时为参数时，这条曲线满足测地线方程[[#eq-geodesic]]，其中的联络系数是克里斯托费尔符号[[#eq-christoffel]]。
:::

::: proof
固有时驻定，当且仅当$L(x, \dot x) = \sqrt{-g_{\mu\nu}(x)\,\dot x^\mu\dot x^\nu}$的欧拉–拉格朗日方程成立。两个导数为

$$
\pdv{L}{\dot x^\rho} = -\frac{g_{\rho\nu}\dot x^\nu}{L}, \qquad \pdv{L}{x^\rho} = -\frac{1}{2L}\,\partial_\rho g_{\mu\nu}\,\dot x^\mu\dot x^\nu .
$$

积分不依赖参数的选择，所以方程对一个参数成立，当且仅当它对所有参数成立。在所考虑的曲线上取$\sigma = \tau$，则$L = c$沿曲线为常数，可以提到导数$\dd/\dd\tau$之外。方程变为

$$
\deriv{}{\tau}\bigl(g_{\rho\nu}\dot x^\nu\bigr) = \tfrac12\,\partial_\rho g_{\mu\nu}\,\dot x^\mu\dot x^\nu .
$$ {#eq-geodesic-lower}

算出左边的导数：$g_{\rho\nu}\ddot x^\nu + \partial_\mu g_{\rho\nu}\,\dot x^\mu\dot x^\nu$。第二项中只有关于$\mu\nu$对称的部分有贡献，所以

$$
g_{\rho\nu}\ddot x^\nu + \tfrac12\bigl(\partial_\mu g_{\rho\nu} + \partial_\nu g_{\rho\mu} - \partial_\rho g_{\mu\nu}\bigr)\dot x^\mu\dot x^\nu = 0 .
$$

乘以$g^{\lambda\rho}$。括号变为$\Gamma^\lambda{}_{\mu\nu}$，这就是[[#eq-geodesic]]。每一步都可以倒推回去。
:::

所以，只要联络是列维–奇维塔联络，两种概念就一致。由此可知，自由下落的物体服从[[#eq-geodesic]]，因为按照[[gravitation/equivalence#def-geodesic|自由下落原理]]，它的运动使固有时取极值。在邻近的事件之间，测地线的固有时是极大值。距离很长时，它可能只是驻定的，道理与绕远路的大圆弧是测地线却不是最短路径一样。

这个证明还附带一份实用的礼物。[[#eq-geodesic-lower]]也是一个更简单的函数

$$
K = \tfrac12\,g_{\mu\nu}\,\dot x^\mu\dot x^\nu
$$ {#eq-lagrangian-k}

在仿射参数下的欧拉–拉格朗日方程。它没有平方根，对类光测地线也适用。写出这些方程，通常是**求**克里斯托费尔符号的最快办法：与[[#eq-geodesic]]比较，直接读出即可，只要记住每个下指标不同的符号在求和中出现两次。

::: example 由拉格朗日量求史瓦西联络 {#ex-schwarzschild-gamma}
求$\dd s^2 = -f(r)\,(\dd x^0)^2 + \dd r^2/f(r) + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$的克里斯托费尔符号，再取$f = 1 - r_s/r$的特例。
::: solution
拉格朗日量是$K = \tfrac12\bigl(-f(\dot x^0)^2 + \dot r^2/f + r^2\dot\theta^2 + r^2\sin^2\theta\,\dot\phi^2\bigr)$。记$f' = \dd f/\dd r$。四个欧拉–拉格朗日方程解出二阶导数后为

$$
\begin{aligned}
\ddot x^0 + \frac{f'}{f}\,\dot r\dot x^0 &= 0, &
\ddot r + \tfrac12ff'(\dot x^0)^2 - \frac{f'}{2f}\,\dot r^2 - rf\,\dot\theta^2 - rf\sin^2\theta\,\dot\phi^2 &= 0,\\[6pt]
\ddot\theta + \frac2r\,\dot r\dot\theta - \sin\theta\cos\theta\,\dot\phi^2 &= 0, &
\ddot\phi + \frac2r\,\dot r\dot\phi + 2\cot\theta\,\dot\theta\dot\phi &= 0 .
\end{aligned}
$$

第二个方程中的各项，来自左边的$\dd(\dot r/f)/\dd\lambda = \ddot r/f - f'\dot r^2/f^2$和右边的$\partial K/\partial r = -\tfrac12f'(\dot x^0)^2 - \tfrac12f'\dot r^2/f^2 + r\dot\theta^2 + r\sin^2\theta\,\dot\phi^2$。直接读出

$$
\begin{gathered}
\Gamma^0{}_{0r} = \frac{f'}{2f}, \quad \Gamma^r{}_{00} = \tfrac12ff', \quad \Gamma^r{}_{rr} = -\frac{f'}{2f}, \quad \Gamma^r{}_{\theta\theta} = -rf, \quad \Gamma^r{}_{\phi\phi} = -rf\sin^2\theta,\\[6pt]
\Gamma^\theta{}_{r\theta} = \Gamma^\phi{}_{r\phi} = \frac1r, \quad \Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \quad \Gamma^\phi{}_{\theta\phi} = \cot\theta .
\end{gathered}
$$ {#eq-schwarzschild-gamma}

对史瓦西度规，$f' = r_s/r^2$，所以例如$\Gamma^r{}_{00} = r_sf/(2r^2) = GMf/(c^2r^2)$。四行微积分就得出九个符号，而用公式[[#eq-christoffel]]则要分别计算四十次。
:::
:::

这些方程也包含了开头的问题。在球面上，由[[#eq-sphere-gamma]]，$\theta$为常数的曲线有$D\dot\theta/\dd\lambda = -\sin\theta\cos\theta\,\dot\phi^2$，它只在赤道上为零。纬线不是测地线，而每个大圆都是，因为总可以选取坐标轴，使它成为赤道。

::: widget plot
f: atan(tan(b*pi/180)*sin(x))*180/pi; b
x: -pi, pi
y: -90, 90
sliders: b=40:0:85:1
piticks: true
labels: \text{大圆}; \text{与它相切的纬线}
caption: 画在平面地图上的地球，横轴是经度（弧度），纵轴是纬度（度）。曲线是最高到达纬度$b$的大圆，最高点在经度$\pi/2$处。它在地球上是直的，在地图上是弯的；纬线在地图上是直的，在地球上是弯的。把$b$增大到接近$85^\circ$：经过极点附近的路径在地图上像一个急转弯，而沿它飞行的飞机从未转弯。
:::

## 加速度与自由下落 {#acceleration}

::: definition 四维加速度 {#def-acceleration}
四维速度为$u^\mu$的世界线的**四维加速度**是

$$
a^\mu = \frac{Du^\mu}{\dd\tau} = u^\nu\nabla_\nu u^\mu = \deriv{u^\mu}{\tau} + \Gamma^\mu{}_{\alpha\beta}u^\alpha u^\beta .
$$ {#eq-acceleration}
:::

对$u\cdot u = -c^2$求导，得$a\cdot u = 0$。所以在观测者自己的标架中$a$是纯空间的，它的长度$\abs a = \sqrt{a_\mu a^\mu}$就是观测者随身携带的加速度计的读数。只受引力作用的物体有$a^\mu = 0$。坐在椅子上的你则不然。

::: example 转弯的飞机与悬停的火箭 {#ex-hover}
(a) 验证引言中客机的加速度。(b) 求史瓦西几何中静止在半径$r$处的观测者感受到的加速度，并对质量为$4.3\times 10^{6}$个太阳的黑洞人马座A*，在$r = 1.01\,r_s$处算出数值。
::: solution
(a) 在半径为$a$的球面上，以时间为参数，飞机有$\dot\theta = 0$，$\dot\phi = v/(a\sin\theta)$。两者都是常数，所以只有$\Gamma$项有贡献：$D\dot\theta/\dd t = -\sin\theta\cos\theta\,\dot\phi^2$，指向$\theta$较小的方向，即北方。其大小为

$$
a\sin\theta\cos\theta\,\dot\phi^2 = \frac{v^2\cot\theta}{a} = \frac{250^2\times\tan40^\circ}{6.371\times 10^{6}} = 8.2\times 10^{-3}\,\mathrm{m/s^2} .
$$

倾侧角是它除以$g$，即$8.4\times 10^{-4}\,\mathrm{rad} = 0.048^\circ$。

(b) 静止的观测者只有一个分量$u^0 = c/\sqrt f$，它是常数。由[[#eq-schwarzschild-gamma]]，加速度唯一不为零的分量是

$$
a^r = \Gamma^r{}_{00}\,(u^0)^2 = \tfrac12ff'\cdot\frac{c^2}{f} = \tfrac12c^2f' = \frac{GM}{r^2} .
$$

它的长度是$\abs a = \sqrt{g_{rr}}\,a^r$，所以

$$
\abs a = \frac{GM}{r^2}\Bigl(1 - \frac{r_s}{r}\Bigr)^{-1/2} .
$$ {#eq-hover}

它指向外：火箭要推着观测者远离黑洞。在远处，这就是牛顿的$GM/r^2$。在视界上它为无穷大，没有任何东西能在那里悬停。对人马座A*，$r_s = 1.270\times 10^{10}\,\mathrm{m}$。在$1.01\,r_s$处，牛顿因子为$GM/r^2 = 3.47\times 10^{6}\,\mathrm{m/s^2}$，$f^{-1/2} = 10.05$，所以$\abs a = 3.49\times 10^{7}\,\mathrm{m/s^2}$，即$g$的$3.6$百万倍。在同一地点自由下落的观测者什么也感觉不到。
:::
:::

测地线方程必须包含牛顿定律。取静态弱场，$g_{00} = -(1 + 2\Phi/c^2)$，$\abs\Phi \ll c^2$，其他分量接近$\eta$的分量；再取慢速粒子，$\abs{\dd x^i/\dd\tau} \ll c$。在求和式$\Gamma^i{}_{\alpha\beta}u^\alpha u^\beta$中，含$u^0u^0 \approx c^2$的项占主导。由于度规不依赖时间，$\Gamma^i{}_{00} = \tfrac12g^{ij}(-\partial_jg_{00}) \approx \partial_i\Phi/c^2$，并且在最低阶$\dd\tau = \dd t$。运动方程变为

$$
\frac{\dd^2x^i}{\dd t^2} = -c^2\,\Gamma^i{}_{00} = -\partial_i\Phi .
$$ {#eq-newton-geodesic}

质量消去了：自由下落对一切物体都相同，因为它是几何。对慢速物体，起作用的只有$g_{00}$。度规的空间部分以$v^2/c^2$的量级出现，只有用光或快速粒子才能看到。[[gravitation/equivalence#thm-newton-limit|引力课程]]从作用量出发得到过同样的结果。

::: quiz
一部电梯刚刚开始自由下落，从你房间的地板旁经过。在地板上的某个事件处，所有克里斯托费尔符号在电梯的坐标中为零。由此可以推出什么？
- [ ] 时空在该事件处是平直的。
- [ ] 你在该事件处的四维加速度为零。
- [x] 在那里释放的物体，在电梯的坐标中，有一瞬间没有坐标加速度。
- [ ] 在房间的坐标中，克里斯托费尔符号也为零。
::: solution
由$\Gamma = 0$，测地线方程在该事件处为$\dd^2x^\mu/\dd\tau^2 = 0$，所以自由下落的物体在那里没有坐标加速度。关于曲率则推不出任何结论，因为曲率涉及$\Gamma$的导数。你的加速度是一个矢量，在任何坐标中都不为零：在电梯的坐标中，它是$\dd u^\mu/\dd\tau$，即地板向上的加速度。在房间的坐标中$\Gamma^z{}_{tt} \neq 0$，因为$\Gamma$不是张量。
:::
:::

## 对称性与守恒量 {#killing}

测地线方程是四个耦合的二阶方程。力学中求解这样的方程组要靠守恒律，而守恒律来自对称性。时空的对称性，就是使度规保持原样的点的移动。

让每一点沿一个矢量场作微小移动：$x'^\mu = x^\mu + \varepsilon\,\xi^\mu(x)$。如果用移动后所在位置的度规计算两个移动后的点之间的间隔，它等于原来的间隔，那么距离就保持不变：

$$
g_{\alpha\beta}(x')\,\pdv{x'^\alpha}{x^\mu}\,\pdv{x'^\beta}{x^\nu} = g_{\mu\nu}(x) .
$$

代入$g_{\alpha\beta}(x') = g_{\alpha\beta} + \varepsilon\,\xi^\lambda\partial_\lambda g_{\alpha\beta}$，准确到$\varepsilon$的一阶，它成为

$$
\xi^\lambda\partial_\lambda g_{\mu\nu} + g_{\lambda\nu}\,\partial_\mu\xi^\lambda + g_{\mu\lambda}\,\partial_\nu\xi^\lambda = 0 .
$$ {#eq-killing-lie}

左边等于$\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu$。事实上，由[[#eq-nabla-form]]和[[#eq-christoffel]]，

$$
\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu = \partial_\mu(g_{\nu\lambda}\xi^\lambda) + \partial_\nu(g_{\mu\lambda}\xi^\lambda) - \xi^\lambda\bigl(\partial_\mu g_{\lambda\nu} + \partial_\nu g_{\lambda\mu} - \partial_\lambda g_{\mu\nu}\bigr) ,
$$

除最后一项外，度规的导数全部抵消。

::: definition 基林矢量 {#def-killing}
**基林矢量**是满足如下**基林方程**的矢量场$\xi$：

$$
\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu = 0 .
$$ {#eq-killing}
:::

有一种情形不用计算就能看出来。如果度规的所有分量都不依赖某个坐标，比如$x^1$，那么分量为常数的矢量场$\xi = \partial_1$就是[[#eq-killing-lie]]的解。史瓦西度规不含$t$和$\phi$，所以$\partial_0$和$\partial_\phi$是基林矢量。

::: theorem 沿测地线的守恒律 {#thm-killing-conserved}
设$\xi$是基林矢量，$p^\mu = \dd x^\mu/\dd\lambda$是一条以仿射参数表示的测地线的切矢量，测地线可以是类时、类光或类空的。则$\xi_\mu p^\mu$沿该测地线为常数。
:::

::: proof
沿曲线

$$
\deriv{}{\lambda}(\xi_\nu p^\nu) = p^\mu\nabla_\mu(\xi_\nu p^\nu) = p^\mu p^\nu\nabla_\mu\xi_\nu + \xi_\nu\,p^\mu\nabla_\mu p^\nu .
$$

由测地线方程，第二项为零。第一项中$p^\mu p^\nu$是对称的，所以只有$\nabla_\mu\xi_\nu$的对称部分有贡献，而由[[#eq-killing]]，它为零。
:::

这是自由粒子的诺特定理。对史瓦西度规和四维速度为$u$的粒子，两个对称性给出常数

$$
e = -\frac{\partial_0\cdot u}{c} = \Bigl(1 - \frac{r_s}{r}\Bigr)\deriv{t}{\tau} , \qquad \ell = \partial_\phi\cdot u = r^2\sin^2\theta\,\deriv{\phi}{\tau} .
$$ {#eq-e-and-l}

在赤道面内，它们就是[[gravitation/schwarzschild#eq-constants|引力课程]]中的常数，而这里不再提到拉格朗日量。其余的球对称性说明运动在一个平面内。除$\partial_\phi$以外，还有两个转动基林矢量，由[[#prop-killing-sphere]]给出。选取坐标轴，使粒子从平面$\theta = \pi/2$内出发，并且初速度也在该平面内。那么另外两个运动常数起初为零，以后也一直为零：

$$
-\sin\phi\,\dot\theta - \sin\theta\cos\theta\cos\phi\,\dot\phi = 0, \qquad \cos\phi\,\dot\theta - \sin\theta\cos\theta\sin\phi\,\dot\phi = 0 .
$$

第一式乘以$-\sin\phi$，第二式乘以$\cos\phi$，再相加，得到任何时刻都有$\dot\theta = 0$。连同$u\cdot u = -c^2$，常数$e$、$\ell$和运动平面这三者把四个二阶方程化为关于$r(\tau)$的一个一阶方程。

::: widget grorbit
mode: particle
L: 4.2
r: 20
caption: 史瓦西几何中的一个粒子，$\ell = 4.2\,GM/c$，从位于$r = 20\,GM/c^2$的转折点出发。有效势所用的输入只有常数$e$和$\ell$。轨道在$r = 20$与$r = 10.3$之间运行，在这两处有效势等于能量。因为$r^2\,\mathrm{d}\phi/\mathrm{d}\tau$守恒，粒子在内转折点处扫过$\phi$的速率几乎是外转折点处的四倍。一个径向周期转过$482^\circ$而不是$360^\circ$，所以轨道不闭合。减小角动量，看看内转折点何时消失。
:::

::: example 由基林矢量求红移 {#ex-redshift}
光子在史瓦西几何中的两个静态观测者之间传播。不追踪波峰，导出精确的红移公式。
::: solution
设$p$是以仿射参数定义的光子四维动量。由[[#thm-killing-conserved]]，$-\partial_0\cdot p$在两端相同。静态观测者的四维速度是$u = (c/\sqrt f)\,\partial_0$，由[[general-relativity/tensors]]的能量公式，他测得

$$
h\nu = -p\cdot u = \frac{c}{\sqrt{f(r)}}\,\bigl(-\partial_0\cdot p\bigr) .
$$

所以沿光线的所有静态观测者的$\nu\sqrt{f(r)}$都相同，无论光线是不是径向的：

$$
\frac{\nu_{\mathrm{rec}}}{\nu_{\mathrm{em}}} = \sqrt{\frac{f(r_{\mathrm{em}})}{f(r_{\mathrm{rec}})}} = \sqrt{\frac{1 - r_s/r_{\mathrm{em}}}{1 - r_s/r_{\mathrm{rec}}}} .
$$

这就是[[gravitation/schwarzschild#eq-exact-redshift|引力课程中的精确红移公式]]。因子$\sqrt f = \sqrt{-\partial_0\cdot\partial_0}$是基林矢量的长度。光子保持自己的守恒能量，不同的是钟。
:::
:::

一个空间可以有多少种对称性？平直空间和球面给出答案。

::: proposition 平直时空与球面的基林矢量 {#prop-killing-sphere}
在平直时空的惯性坐标中，每个基林矢量都具有形式

$$
\xi_\mu = a_\mu + b_{\mu\nu}x^\nu, \qquad b_{\mu\nu} = -b_{\nu\mu},
$$ {#eq-killing-flat}

其中$a_\mu$和$b_{\mu\nu}$是常数：四个平移和六个洛伦兹变换，共十个。球面的基林矢量，是下列三个转动的常系数线性组合：

$$
L_x = -\sin\phi\,\partial_\theta - \cot\theta\cos\phi\,\partial_\phi, \qquad
L_y = \cos\phi\,\partial_\theta - \cot\theta\sin\phi\,\partial_\phi, \qquad
L_z = \partial_\phi .
$$ {#eq-killing-sphere}
:::

::: proof
**平直时空。**基林方程为$\partial_\mu\xi_\nu = -\partial_\nu\xi_\mu$。设$D_{\lambda\mu\nu} = \partial_\lambda\partial_\mu\xi_\nu$。它关于前两个指标对称，关于后两个指标反对称。交替使用这两条性质：

$$
D_{\lambda\mu\nu} = -D_{\lambda\nu\mu} = -D_{\nu\lambda\mu} = D_{\nu\mu\lambda} = D_{\mu\nu\lambda} = -D_{\mu\lambda\nu} = -D_{\lambda\mu\nu} .
$$

所以一切二阶导数为零，$\xi_\mu$是坐标的线性函数。基林方程进而说明系数$b_{\mu\nu}$是反对称的。

**球面。**由$g_{\theta\theta} = a^2$和$g_{\phi\phi} = a^2\sin^2\theta$，[[#eq-killing-lie]]的三个分量为

$$
\partial_\theta\xi^\theta = 0, \qquad \partial_\phi\xi^\phi + \cot\theta\,\xi^\theta = 0, \qquad \partial_\phi\xi^\theta + \sin^2\theta\,\partial_\theta\xi^\phi = 0 .
$$

第一式给出$\xi^\theta = F(\phi)$。第三式给出$\partial_\theta\xi^\phi = -F'(\phi)/\sin^2\theta$，所以$\xi^\phi = F'(\phi)\cot\theta + H(\phi)$。代入第二式：对所有$\theta$有$(F'' + F)\cot\theta + H' = 0$，因此$F'' = -F$，$H' = 0$。所以$F = -A\sin\phi + B\cos\phi$，$H = C$，即$\xi = AL_x + BL_y + CL_z$。
:::

$n$维空间至多有$\tfrac12n(n+1)$个独立的基林矢量（[[general-relativity/curvature]]说明原因）：曲面至多$3$个，时空至多$10$个。球面和闵可夫斯基空间达到了最大值。大多数时空一个也没有。

::: example 航线最北到哪里？ {#ex-clairaut}
从北京（北纬$40.08^\circ$）到洛杉矶（北纬$33.94^\circ$）的大圆航线，离开北京时的方向是北偏东$42.8^\circ$。航线上的最高纬度是多少？
::: solution
沿球面上单位速率的测地线，$\partial_\phi$对应的守恒量是$g_{\phi\phi}\dot\phi = a^2\sin^2\theta\,\dot\phi$。单位切矢量向东的分量是$a\sin\theta\,\dot\phi = \sin\psi$，其中$\psi$是从正北量起的方向角。所以

$$
\sin\theta\,\sin\psi = \cos(\text{纬度})\,\sin\psi = \text{常数} .
$$ {#eq-clairaut}

这就是**克莱罗（Clairaut）关系**。在最北点，航线指向正东，$\sin\psi = 1$。因此

$$
\cos\lambda_{\max} = \cos40.08^\circ\,\sin42.8^\circ = 0.7651\times 0.6794 = 0.5198, \qquad \lambda_{\max} = 58.7^\circ .
$$

航线从北纬$40^\circ$上升到白令海上空的北纬$58.7^\circ$，再下降到洛杉矶，全长$10\,040\,\mathrm{km}$，是可能的最短路程。一个守恒量代替了求解微分方程。
:::
:::

::: application 似乎没有基林矢量的地方
一个星系或一对正在并合的黑洞没有精确的对称性，但在离它们很远的地方，度规趋于平直度规，平直度规的十个基林矢量就定义了系统的总能量、总动量和总角动量。充满物质的膨胀宇宙根本没有类时基林矢量，所以没有什么能使光子的能量沿途保持不变：它的波长随尺度因子增长。如果宇宙是均匀的，它确实还有六个空间的基林矢量，[[#exr-peculiar]]用其中一个求出运动的星系怎样慢下来。[[general-relativity/cosmological-spacetimes]]就从这六个开始。
:::

::: history 直线：从地图测绘到相对论
1733年，克莱罗（Alexis Clairaut）在一篇由卡西尼的法国测量所引发的论文中发现了关系[[#eq-clairaut]]。1869年，克里斯托费尔（Elwin Bruno Christoffel）在一篇讨论两个二次微分形式何时可以互相变换的论文中引入了他的符号。在随后的几十年里，里奇（Gregorio Ricci-Curbastro）把协变微分发展成系统的演算。基林（Wilhelm Killing）在研究几何学基础时，于1892年发表了空间无穷小运动的方程。奇怪的是，几何意义反而最后才出现。直到1917年，列维–奇维塔（Tullio Levi-Civita）才描述了平行移动，那时爱因斯坦的理论已经完成，他正是受其启发；1918年，外尔（Hermann Weyl）使联络的概念脱离了度规。爱因斯坦（Albert Einstein）自己也曾为变量的选择而苦恼：在1915年11月的第一篇论文中，他把自己曾以度规的导数、而不是以克里斯托费尔符号作为引力场的分量，称为一种偏见。
:::

## 后续内容 {#leads}

协变导数不可交换。$\nabla_\mu\nabla_\nu V^\rho$关于$\mu$与$\nu$不对称，以及[[#ex-latitude]]中的和乐，是同一个张量的两种表现，它就是[[general-relativity/curvature]]的主题。散度公式以及用$\nabla_\mu$代替$\partial_\mu$的做法，在[[general-relativity/einstein-equation]]中把流体和场的守恒律变为$\nabla_\mu T^{\mu\nu} = 0$。带有一般函数$f$的联络[[#eq-schwarzschild-gamma]]，在[[general-relativity/spherical-spacetimes]]中还要用于恒星和带电黑洞。只要出现视界，基林矢量就会再次登场：[[general-relativity/horizons]]中的表面引力就由一个基林矢量定义；而在[[general-relativity/rotating-black-holes]]中，能从旋转黑洞提取能量，靠的是$\partial_0$可以变为类空这一事实。

::: summary
- 张量分量的偏导数不是张量。协变导数对它加以修正：$\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu{}_{\mu\lambda}V^\lambda$，对下指标则取负号。
- 度规恰有一个无挠率且与度规相容的联络，$\Gamma^\rho{}_{\mu\nu} = \tfrac12g^{\rho\sigma}(\partial_\mu g_{\sigma\nu} + \partial_\nu g_{\sigma\mu} - \partial_\sigma g_{\mu\nu})$。这些符号不是张量，在局部惯性坐标中于一个事件处为零。
- $\nabla_\mu V^\mu = \partial_\mu(\sqrt{-g}\,V^\mu)/\sqrt{-g}$不需要克里斯托费尔符号。
- 平行移动保持长度和角度。在球面上沿闭合回路绕行一周，矢量转过的角等于所围面积除以$a^2$。
- 测地线使自己的切矢量平行移动，并使固有时取极值。由拉格朗日量$\tfrac12g_{\mu\nu}\dot x^\mu\dot x^\nu$可得测地线方程和各个$\Gamma$。
- 加速度计的读数是$a^\mu = u^\nu\nabla_\nu u^\mu$的长度。自由下落时它为零，对静止在质量外部的观测者它是$GM/(r^2\sqrt{1 - r_s/r})$。
- 对静态弱场中的慢速运动，测地线方程就是$\ddot{\mathbf x} = -\nabla\Phi$，只来自$g_{00}$。
- 基林矢量满足$\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu = 0$，而$\xi\cdot p$沿测地线守恒。
:::

## 习题 {#exercises}

::: exercise 离心项与科里奥利项 {level=1}
一个粒子在平面内沿$r(t)$，$\phi(t)$运动。用[[#ex-polar]]的克里斯托费尔符号写出其加速度的分量$D\dot r/\dd t$和$D\dot\phi/\dd t$。沿$\phi$方向的单位矢量测得的加速度分量是多少？
::: solution
由$\Gamma^r{}_{\phi\phi} = -r$以及在求和中出现两次的$\Gamma^\phi{}_{r\phi} = 1/r$，

$$
\frac{D\dot r}{\dd t} = \ddot r - r\dot\phi^2, \qquad \frac{D\dot\phi}{\dd t} = \ddot\phi + \frac2r\,\dot r\dot\phi .
$$

它们就是初等力学中的向心项和科里奥利项。第二个分量属于基矢量$\partial_\phi$，它的长度是$r$。所以测得的分量是$r\ddot\phi + 2\dot r\dot\phi$。
:::
:::

::: exercise 站在中子星上 {level=1 check="1.59e12"}
一颗中子星质量为$1.40\,M_\odot$，半径为$12.0\,\mathrm{km}$。求静止在其表面的加速度计的读数，以$\mathrm{m/s^2}$为单位，取三位有效数字。
::: solution
由[[#eq-hover]]，取$GM = 1.40\times 1.327124\times 10^{20} = 1.858\times 10^{20}\,\mathrm{m^3/s^2}$和$r_s = 4.135\,\mathrm{km}$，

$$
\frac{GM}{r^2} = \frac{1.858\times 10^{20}}{(1.20\times 10^{4})^2} = 1.290\times 10^{12}\,\mathrm{m/s^2}, \qquad \Bigl(1 - \frac{4.135}{12.0}\Bigr)^{-1/2} = 1.235 ,
$$

所以$\abs a = 1.59\times 10^{12}\,\mathrm{m/s^2}$。相对论因子使牛顿值增加$24\%$。
:::
:::

::: exercise 沿北纬三十度线移动 {level=1 check="pi"}
一个矢量沿北纬$30^\circ$的纬线平行移动一周。回到出发点时，它转过了多大角度？用弧度表示，取$0$与$2\pi$之间的值。
::: solution
余纬为$\theta_0 = 60^\circ$。由[[#eq-holonomy]]，$\alpha = 2\pi(1 - \cos60^\circ) = \pi$。矢量回来时指向相反的方向。作为检验，北纬$30^\circ$以北的球冠面积为$2\pi a^2(1 - \tfrac12) = \pi a^2$，是球面的四分之一。
:::
:::

::: exercise 不画小体积元求拉普拉斯算符 {level=2 #exr-laplacian}
(a) 用[[#eq-divergence]]求平直三维空间在球坐标中的拉普拉斯算符。(b) 证明：在史瓦西黑洞外，$\nabla_\mu\nabla^\mu\psi = 0$的静态球对称解是$\psi = A + B\ln(1 - r_s/r)$，并且它在远处与库仑势的形式相同。
::: solution
(a) 度规为$\diag(1, r^2, r^2\sin^2\theta)$，$\sqrt g = r^2\sin\theta$，所以

$$
\nabla^2f = \frac{1}{r^2}\,\partial_r(r^2\partial_rf) + \frac{1}{r^2\sin\theta}\,\partial_\theta(\sin\theta\,\partial_\theta f) + \frac{1}{r^2\sin^2\theta}\,\partial_\phi^2f .
$$

(b) 现在仍有$\sqrt{-g} = r^2\sin\theta$，但$g^{rr} = f(r) = 1 - r_s/r$。对$\psi(r)$，方程是$\partial_r(r^2f\,\partial_r\psi) = 0$，所以

$$
\deriv\psi r = \frac{C}{r^2(1 - r_s/r)} = \frac{C}{r_s}\,\deriv{}{r}\ln\Bigl(1 - \frac{r_s}{r}\Bigr) ,
$$

从而$\psi = A + B\ln(1 - r_s/r)$，其中$B = C/r_s$。当$r \gg r_s$时，$\ln(1 - r_s/r) \approx -r_s/r$。对数在视界处发散，所以这样的静态球对称标量场除非是常数，否则不可能光滑地围绕黑洞。
:::
:::

::: exercise 弯曲空间中的电荷 {level=2}
(a) 证明对反对称张量有$\nabla_\mu F^{\nu\mu} = \frac{1}{\sqrt{-g}}\,\partial_\mu(\sqrt{-g}\,F^{\nu\mu})$。(b) 一颗不自转的恒星带有少量电荷$Q$，均匀分布在星体上。在恒星外部的史瓦西度规中，对径向场求解真空麦克斯韦方程$\nabla_\mu F^{0\mu} = 0$。静态观测者测得的电场是多少？
::: solution
(a) 由上指标的规则，

$$
\nabla_\mu F^{\nu\mu} = \partial_\mu F^{\nu\mu} + \Gamma^\nu{}_{\mu\lambda}F^{\lambda\mu} + \Gamma^\mu{}_{\mu\lambda}F^{\nu\lambda} .
$$

中间一项是对称数组与反对称数组的缩并，因此为零。在最后一项中，由[[#prop-divergence]]的证明，$\Gamma^\mu{}_{\mu\lambda} = \partial_\lambda\ln\sqrt{-g}$。剩下的两项合起来就是所要的公式。

(b) 唯一的分量是$F^{0r}(r)$，而$\sqrt{-g} = r^2\sin\theta$。所以$\partial_r(r^2F^{0r}) = 0$，$F^{0r} = k/r^2$。在静态标准正交标架中，测得的分量是$F^{(0)(1)} = \sqrt{-g_{00}}\sqrt{g_{rr}}\,F^{0r} = \sqrt f\cdot\frac{1}{\sqrt f}\,F^{0r} = F^{0r}$，而在我们的号差下$F^{(0)(1)} = E/c$。远处的场必须是库仑场，所以

$$
E = \frac{Q}{4\pi\varepsilon_0r^2}
$$

在外部每个$r$处都精确成立。这就是高斯定律：面积半径的定义使球面的面积为$4\pi r^2$，而通量等于电荷除以$\varepsilon_0$。
:::
:::

::: exercise 星系慢下来 {level=2 #exr-peculiar check="1200"}
在空间平直的膨胀宇宙中，度规为$\dd s^2 = -c^2\dd t^2 + a(t)^2(\dd x^2 + \dd y^2 + \dd z^2)$，今天$a = 1$。一个星系今天相对于周围的共动观测者以$600\,\mathrm{km/s}$运动，并且一直处于自由下落状态。当宇宙的尺度是现在的一半时，它的速率是多少？以$\mathrm{km/s}$为单位。
::: hint
这里有哪个基林矢量？找出守恒量与共动观测者测得的速率之间的关系。
:::
::: solution
没有任何东西依赖$x$，所以$\partial_x$是基林矢量，沿$x$方向运动时$\partial_x\cdot u = a^2\,\dd x/\dd\tau$守恒。共动观测者在时间$\dd t$内测得距离$a\,\dd x$，所以测得的速率是$v = a\,\dd x/\dd t$，而$a\,\dd x/\dd\tau = \gamma v$。守恒量是$a\gamma v$：**动量按$1/a$减小**。当$v \ll c$时，这给出$v \propto 1/a$，在$a = 1/2$时速率为$1200\,\mathrm{km/s}$。并没有力使星系减速。它在彼此远离的共动观测者之间运动，不断追上那些退行得更快的观测者。对光来说，同一条定律就是宇宙学红移。
:::
:::

::: exercise 落过林德勒视界 {level=2 check="1"}
在[[general-relativity/tensors]]的度规$\dd s^2 = -\rho^2\dd\omega^2 + \dd\rho^2$中，一个粒子在$\rho_0$处由静止释放。(a) 证明保持在固定$\rho$处的观测者的加速度为$c^2/\rho$。(b) 求粒子到达$\rho = 0$所需的固有时，以$\rho_0/c$为单位。
::: solution
(a) 由$K = \tfrac12(-\rho^2\dot\omega^2 + \dot\rho^2)$，$\rho$方程为$\ddot\rho + \rho\dot\omega^2 = 0$，所以$\Gamma^\rho{}_{\omega\omega} = \rho$。静止的观测者有$u^\omega = c/\rho$，因此$a^\rho = \rho\,(c/\rho)^2 = c^2/\rho$，而$g_{\rho\rho} = 1$。

(b) $\partial_\omega$是基林矢量，所以$\rho^2\dot\omega = k$。归一化条件是$-\rho^2\dot\omega^2 + \dot\rho^2 = -c^2$。释放时$\dot\rho = 0$，$\rho = \rho_0$，所以$k = \rho_0c$。于是

$$
\dot\rho^2 = c^2\Bigl(\frac{\rho_0^2}{\rho^2} - 1\Bigr), \qquad \tau = \frac1c\int_0^{\rho_0}\frac{\rho\,\dd\rho}{\sqrt{\rho_0^2 - \rho^2}} = \frac{\rho_0}{c} .
$$

答案是$1$。与此同时，$\dot\omega = \rho_0c/\rho^2$发散，坐标$\omega$趋于无穷：保持静止的观测者永远看不到粒子穿越。在惯性坐标中，粒子只是停在$x = \rho_0$处，直线$x = ct$在$t = \rho_0/c$时到达它。若$c^2/\rho_0 = 9.80\,\mathrm{m/s^2}$，这就是$3.06\times 10^{7}\,\mathrm{s}$，将近一年。
:::
:::

::: exercise 从纽约到伦敦 {level=2 check="53.7"}
从纽约（北纬$40.64^\circ$）到伦敦的大圆航线，离开纽约时的方向是北偏东$51.35^\circ$。求航线上的最高纬度，以度为单位，取三位有效数字。
::: solution
由克莱罗关系[[#eq-clairaut]]，$\cos\lambda_{\max} = \cos40.64^\circ\,\sin51.35^\circ = 0.7588\times 0.7810 = 0.5926$，所以$\lambda_{\max} = 53.7^\circ$。伦敦位于北纬$51.5^\circ$，所以飞机在大西洋上空经过最北点，然后从西北偏西方向飞来。
:::
:::

::: exercise 沿基林矢量悬停 {level=3}
设$\xi$是类时基林矢量，$V = \sqrt{-\xi\cdot\xi}$。一个观测者沿它运动，$u^\mu = c\,\xi^\mu/V$。证明其四维加速度是梯度$a_\mu = c^2\,\partial_\mu\ln V$。由此重新得到[[#eq-hover]]和牛顿定律。
::: hint
先证明$V$沿$\xi$不变，再用基林方程交换$\nabla_\nu\xi_\mu$的指标。
:::
::: solution
沿$\xi$有$\xi^\nu\nabla_\nu(\xi^\mu\xi_\mu) = 2\xi^\mu\xi^\nu\nabla_\nu\xi_\mu = 0$，因为$\nabla_\nu\xi_\mu$反对称。所以$\xi^\nu\partial_\nu V = 0$，并且

$$
a_\mu = u^\nu\nabla_\nu u_\mu = \frac{c}{V}\,\xi^\nu\nabla_\nu\Bigl(\frac{c\,\xi_\mu}{V}\Bigr) = \frac{c^2}{V^2}\,\xi^\nu\nabla_\nu\xi_\mu .
$$

由基林方程，$\xi^\nu\nabla_\nu\xi_\mu = -\xi^\nu\nabla_\mu\xi_\nu = -\tfrac12\partial_\mu(\xi^\nu\xi_\nu) = \tfrac12\partial_\mu(V^2) = V\,\partial_\mu V$。因此$a_\mu = c^2\,\partial_\mu V/V = c^2\,\partial_\mu\ln V$。

对史瓦西度规，$\xi = \partial_0$，$V = \sqrt f$，所以$a_r = c^2f'/(2f) = GM/(r^2f)$，$\abs a = \sqrt{g^{rr}}\,a_r = \sqrt f\,GM/(r^2f)$，这就是[[#eq-hover]]。对弱场，$V \approx 1 + \Phi/c^2$，$a_i \approx \partial_i\Phi$就是抵抗引力、使物体保持静止时单位质量所需的力。由于$V$也是[[#ex-redshift]]中的红移因子，这个结果是说：你必须朝着钟走得快的地方加速。
:::
:::

::: exercise 光看不见共形因子 {level=3}
两个度规之间的关系为$\tilde g_{\mu\nu} = \Omega^2(x)\,g_{\mu\nu}$，其中$\Omega$是正函数。证明它们有相同的类光测地线（作为路径），并求出两组仿射参数之间的关系。为什么这个证明对类时测地线不成立？
::: hint
计算$\tilde\Gamma^\rho{}_{\mu\nu} - \Gamma^\rho{}_{\mu\nu}$，并与$k^\mu k^\nu$缩并，再与[[#eq-nonaffine]]比较。
:::
::: solution
把$\tilde g_{\mu\nu} = \Omega^2g_{\mu\nu}$和$\tilde g^{\mu\nu} = \Omega^{-2}g^{\mu\nu}$代入[[#eq-christoffel]]。$\Omega^2$的导数给出

$$
\tilde\Gamma^\rho{}_{\mu\nu} = \Gamma^\rho{}_{\mu\nu} + \delta^\rho_\nu\,\partial_\mu\ln\Omega + \delta^\rho_\mu\,\partial_\nu\ln\Omega - g_{\mu\nu}\,g^{\rho\sigma}\partial_\sigma\ln\Omega .
$$

设$k^\mu = \dd x^\mu/\dd\lambda$是$g$的一条以仿射参数表示的类光测地线的切矢量。则$g_{\mu\nu}k^\mu k^\nu = 0$，最后一项消失，

$$
\deriv{k^\rho}{\lambda} + \tilde\Gamma^\rho{}_{\mu\nu}k^\mu k^\nu = 2\,(k^\mu\partial_\mu\ln\Omega)\,k^\rho = 2\,\deriv{\ln\Omega}{\lambda}\,k^\rho .
$$

右边与$k^\rho$成比例。由[[#eq-nonaffine]]，这条路径是$\tilde g$的测地线，只是$\lambda$不是仿射参数。$\tilde g$的仿射参数$\tilde\lambda$必须满足

$$
\frac{\dd^2\tilde\lambda/\dd\lambda^2}{\dd\tilde\lambda/\dd\lambda} = 2\,\deriv{\ln\Omega}{\lambda} \quad\Longrightarrow\quad \dd\tilde\lambda = C\,\Omega^2\,\dd\lambda .
$$

（事实上，代入$\dot x = (\dd\tilde\lambda/\dd\lambda)\,\dd x/\dd\tilde\lambda$，上面的方程就变为$\tilde D(\dd x/\dd\tilde\lambda)/\dd\tilde\lambda = 0$。）这条路径对$\tilde g$也是类光的，因为$\tilde g_{\mu\nu}k^\mu k^\nu = \Omega^2\cdot0$。对类时曲线，$-g_{\mu\nu}k^\mu k^\nu\,g^{\rho\sigma}\partial_\sigma\ln\Omega$这一项保留下来。它是沿$\Omega$梯度方向的力，两组路径因而不同。所以，只相差一个因子$\Omega^2$的度规有相同的光锥和相同的光线。[[general-relativity/horizons]]中的彭罗斯图就是根据这一原理画出来的。
:::
:::
