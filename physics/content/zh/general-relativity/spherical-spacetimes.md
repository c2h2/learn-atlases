脉冲星PSR J0740+6620把$2.08$个太阳质量压进半径约$12\,\mathrm{km}$的球里。它的史瓦西半径是$6.1\,\mathrm{km}$，为自身大小的一半。设想我们能把它进一步压缩。当半径小于$6.1\,\mathrm{km}$时，它就是黑洞。但是，它能不能靠极硬的核心支撑，静止地停在$6.2\,\mathrm{km}$？在牛顿理论中，只要压强足够高，任何恒星都能被支撑住。在广义相对论中答案是否定的，而且并不是因为我们知道中子星物质由什么构成。只要密度不向外增大，没有任何流体能支撑一颗比史瓦西半径的$\tfrac98$还小的恒星。对这颗脉冲星，极限是$6.9\,\mathrm{km}$。

本章由爱因斯坦方程推导这个极限。我们把最一般的静态球对称度规的曲率算一次，然后用它四次：在真空中，它给出[[gravitation/schwarzschild]]当作已知的史瓦西解；在恒星内部，它给出托尔曼–奥本海默–沃尔科夫方程；此外还用于电荷周围，以及有宇宙学常数的情形。途中我们将证明伯克霍夫定理：即使球对称物体本身不是静态的，它的外部也是静态的。所用的工具是[[general-relativity/geodesics]]的克里斯托费尔符号、[[general-relativity/curvature]]的里奇张量，以及写成[[general-relativity/einstein-equation#eq-trace-reversed]]形式的场方程。同前面一样，$r_s = 2GM/c^2$。

## 静态球对称度规 {#static-metric}

如果每个事件都位于一个各点等价的球面上，就称时空是**球对称**的。在每个这样的球面上，度规与具有某个面积的普通球面相同，我们把这个面积记为$4\pi r^2$。这就定义了坐标$r$，即**面积半径**，而不必提到球心。如果时空还是**静态**的，就存在一个时间坐标$t$，度规不依赖于它，把它反向也不引起任何变化。$\dd t\,\dd r$这样的项在$t \to -t$下变号，所以不出现。$\dd r\,\dd\theta$这样的项会在球面上选出一个特殊方向，所以也不出现。如果$r$从一个球面到另一个球面是变化的，因而可以用作坐标，那么最一般的形式是

$$
\dd s^2 = -e^{2\alpha(r)}c^2\,\dd t^2 + e^{2\beta(r)}\,\dd r^2 + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2).
$$ {#eq-static-metric}

写成指数形式只是为了保证符号正确。静止的钟的速率为$\dd\tau/\dd t = e^{\alpha}$，径向的尺量得的固有长度为$e^{\beta}\,\dd r$。

### 克里斯托费尔符号

由$g_{00} = -e^{2\alpha}$、$g_{rr} = e^{2\beta}$和度规的对角性，用撇号表示$\dd/\dd r$，[[general-relativity/geodesics#eq-christoffel]]给出

$$
\begin{aligned}
&\Gamma^0{}_{0r} = \alpha', \qquad \Gamma^r{}_{00} = e^{2(\alpha - \beta)}\alpha', \qquad \Gamma^r{}_{rr} = \beta', \\
&\Gamma^r{}_{\theta\theta} = -re^{-2\beta}, \qquad \Gamma^r{}_{\phi\phi} = -re^{-2\beta}\sin^2\theta, \qquad \Gamma^\theta{}_{r\theta} = \Gamma^\phi{}_{r\phi} = \frac1r, \\
&\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi{}_{\theta\phi} = \cot\theta,
\end{aligned}
$$ {#eq-gammas}

其余的都为零。例如$\Gamma^r{}_{00} = -\tfrac12g^{rr}\partial_rg_{00} = \tfrac12e^{-2\beta}(e^{2\alpha})'$。

### 里奇张量

有一条捷径。缩并后的符号是一个梯度，$\Gamma^\lambda{}_{\lambda\mu} = \partial_\mu\ln\sqrt{-g}$，所以记$L = \ln\sqrt{-g}$，里奇张量就是

$$
R_{\mu\nu} = \partial_\lambda\Gamma^\lambda{}_{\mu\nu} + \Gamma^\lambda{}_{\mu\nu}\,\partial_\lambda L - \partial_\mu\partial_\nu L - \Gamma^\lambda{}_{\mu\sigma}\Gamma^\sigma{}_{\nu\lambda}.
$$ {#eq-ricci-shortcut}

这里$L = \alpha + \beta + 2\ln r + \ln\sin\theta$，所以$\partial_rL = \alpha' + \beta' + 2/r$，$\partial_\theta L = \cot\theta$。$00$分量为

$$
\begin{aligned}
R_{00} &= (\Gamma^r{}_{00})' + \Gamma^r{}_{00}\,\partial_rL - 2\,\Gamma^0{}_{0r}\Gamma^r{}_{00} \\
&= e^{2(\alpha-\beta)}\Bigl[\alpha'' + 2\alpha'^2 - 2\alpha'\beta' + \alpha'\Bigl(\alpha' + \beta' + \frac2r\Bigr) - 2\alpha'^2\Bigr] \\
&= e^{2(\alpha-\beta)}\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' + \frac{2\alpha'}{r}\Bigr].
\end{aligned}
$$

对$R_{rr}$，[[#eq-ricci-shortcut]]的最后一项是$\Gamma^0{}_{0r}$、$\Gamma^r{}_{rr}$、$\Gamma^\theta{}_{r\theta}$和$\Gamma^\phi{}_{r\phi}$的平方和：

$$
\begin{aligned}
R_{rr} &= \beta'' + \beta'\Bigl(\alpha' + \beta' + \frac2r\Bigr) - \Bigl(\alpha'' + \beta'' - \frac{2}{r^2}\Bigr) - \Bigl(\alpha'^2 + \beta'^2 + \frac{2}{r^2}\Bigr) \\
&= -\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' - \frac{2\beta'}{r}\Bigr].
\end{aligned}
$$

对$R_{\theta\theta}$，这一项是$2\Gamma^r{}_{\theta\theta}\Gamma^\theta{}_{r\theta} + (\Gamma^\phi{}_{\theta\phi})^2$：

$$
\begin{aligned}
R_{\theta\theta} &= -(re^{-2\beta})' - re^{-2\beta}\Bigl(\alpha' + \beta' + \frac2r\Bigr) + \frac{1}{\sin^2\theta} + 2e^{-2\beta} - \cot^2\theta \\
&= 1 - e^{-2\beta}\bigl[1 + r(\alpha' - \beta')\bigr].
\end{aligned}
$$

由对称性$R_{\phi\phi} = \sin^2\theta\,R_{\theta\theta}$，非对角分量为零。最好升高一个指标，因为$R^\mu{}_\nu$的分量就是静态观测者测得的分量。引入缩写$\mathcal A = \alpha'' + \alpha'^2 - \alpha'\beta'$，

$$
R^0{}_0 = -e^{-2\beta}\Bigl[\mathcal A + \frac{2\alpha'}{r}\Bigr], \qquad R^r{}_r = -e^{-2\beta}\Bigl[\mathcal A - \frac{2\beta'}{r}\Bigr], \qquad R^\theta{}_\theta = R^\phi{}_\phi = \frac{R_{\theta\theta}}{r^2}.
$$ {#eq-ricci-static}

由此得到爱因斯坦张量。$G^0{}_0 = R^0{}_0 - \tfrac12R$等于$\tfrac12(R^0{}_0 - R^r{}_r) - R^\theta{}_\theta$，其中$\mathcal A$消去；其他分量类似：

$$
\begin{aligned}
G^0{}_0 &= -\frac{1}{r^2}\,\frac{\dd}{\dd r}\Bigl[r\bigl(1 - e^{-2\beta}\bigr)\Bigr], \\
G^r{}_r &= \frac{1}{r^2}\Bigl[e^{-2\beta}(1 + 2r\alpha') - 1\Bigr], \\
G^\theta{}_\theta &= G^\phi{}_\phi = e^{-2\beta}\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' + \frac{\alpha' - \beta'}{r}\Bigr].
\end{aligned}
$$ {#eq-einstein-static}

本章其余的一切都出自这三行。最有用的是第一行：它只含$\beta$，而且是一个全导数。

## 真空：史瓦西解 {#schwarzschild}

::: theorem 史瓦西解 {#thm-schwarzschild}
$R_{\mu\nu} = 0$的每个静态球对称解，在适当选择$t$的单位后，都具有形式

$$
\dd s^2 = -\Bigl(1 - \frac{r_s}{r}\Bigr)c^2\dd t^2 + \Bigl(1 - \frac{r_s}{r}\Bigr)^{-1}\dd r^2 + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)
$$

其中$r_s$是常量。如果它是某个物体的场，在远处化为质量为$M$的牛顿引力场，则$r_s = 2GM/c^2$。
:::

::: proof
由[[#eq-ricci-static]]，

$$
0 = R^r{}_r - R^0{}_0 = \frac{2e^{-2\beta}}{r}(\alpha' + \beta'),
$$

所以$\alpha + \beta$是常量。用$e^{\alpha + \beta}t$代替$t$可使它为零，于是$\alpha = -\beta$。这时$R_{\theta\theta} = 0$化为

$$
1 = e^{-2\beta}(1 - 2r\beta') = \bigl(re^{-2\beta}\bigr)' \quad\Longrightarrow\quad e^{-2\beta} = 1 - \frac{r_s}{r},
$$

其中$-r_s$是积分常量。还需检验的方程是$R_{00} = 0$。令$f = e^{2\alpha} = 1 - r_s/r$，则$\alpha' = f'/2f$，$R_{00}$中的方括号变成$(f'' + 2f'/r)/2f$。因为$f' = r_s/r^2$，$f'' = -2r_s/r^3$，它为零。

在远处，$g_{00} = -(1 - r_s/r)$必须与[[general-relativity/einstein-equation#thm-newtonian]]中的$-(1 + 2\Phi/c^2)$一致，其中$\Phi = -GM/r$。因此$r_s = 2GM/c^2$。
:::

这个解是渐近平直的，尽管我们并没有这样要求。它的曲率全部是外尔曲率。标量$R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = 12r_s^2/r^6$在$r = r_s$处有限，这初步表明那里除了坐标以外并没有什么毛病。这是[[general-relativity/horizons]]的主题。

::: widget grorbit
mode: light
b: 5.6
caption: 在刚推导出的几何中，光线从质量$M$旁经过，长度以$GM/c^2$为单位。把碰撞参数$b$朝$3\sqrt3 = 5.196$减小：光线离开之前会在$r = 3$附近绕行；小于这个值，它就被俘获。这个几何一直适用到物体表面。$R < 3GM/c^2$的恒星，其表面之外就会有这样的光轨道。后面将看到，广义相对论允许恒星小到$R = 2.25\,GM/c^2$，但不能再小。
:::

## 伯克霍夫定理 {#birkhoff}

上面假设了场是静态的。下一个定理说明，这个假设并不必要。

::: theorem 伯克霍夫定理 {#thm-birkhoff}
在一个真空（$R_{\mu\nu} = 0$）且球对称的区域中，如果面积半径$r$的梯度既不为零也不类光，则存在坐标，使度规取[[#thm-schwarzschild]]的形式，$r_s$是某个常量。在$r$的梯度为类空的地方（$r > r_s$），该区域是静态的。
:::

::: proof
**坐标的选择。**设$(\bar t, \bar r)$是标记各球面的坐标。仅凭球对称性，度规可以是$\bar t$、$\bar r$的任意二维度规加上$r^2(\bar t, \bar r)\,\dd\Omega^2$，其中$\dd\Omega^2 = \dd\theta^2 + \sin^2\theta\,\dd\phi^2$。因为$r$的梯度不为零，可以取$r$本身作为两个坐标之一：

$$
\dd s^2 = -A\,c^2\dd\bar t^2 + 2B\,c\,\dd\bar t\,\dd r + C\,\dd r^2 + r^2\dd\Omega^2,
$$

其中$A, B, C$是$\bar t$和$r$的函数。逆度规有$g^{rr} = A/(AC + B^2)$，对洛伦兹度规分母为正，而$r$的梯度不是类光的，所以$A \neq 0$。配方得：

$$
-A\,c^2\dd\bar t^2 + 2B\,c\,\dd\bar t\,\dd r = -\frac1A\bigl(A\,c\,\dd\bar t - B\,\dd r\bigr)^2 + \frac{B^2}{A}\,\dd r^2.
$$

二维中的任何一形式都是某个微分的倍数（它有积分因子），所以存在函数$F$和$t$，使$A\,c\,\dd\bar t - B\,\dd r = F\,c\,\dd t$。在坐标$(t, r)$中交叉项消失了。先设$A > 0$。则

$$
\dd s^2 = -e^{2\alpha(t,r)}c^2\dd t^2 + e^{2\beta(t,r)}\dd r^2 + r^2\dd\Omega^2 .
$$

**场方程。**用点表示$\partial/\partial x^0 = c^{-1}\partial/\partial t$。除[[#eq-gammas]]外，现在还有

$$
\Gamma^0{}_{00} = \dot\alpha, \qquad \Gamma^r{}_{0r} = \dot\beta, \qquad \Gamma^0{}_{rr} = e^{2(\beta - \alpha)}\dot\beta .
$$

对$0r$分量使用[[#eq-ricci-shortcut]]，其中$\Gamma^0{}_{0r} = \alpha'$，$\Gamma^r{}_{0r} = \dot\beta$，$\partial_0L = \dot\alpha + \dot\beta$：

$$
\begin{aligned}
R_{0r} &= \dot\alpha' + \dot\beta' + \alpha'(\dot\alpha + \dot\beta) + \dot\beta\Bigl(\alpha' + \beta' + \frac2r\Bigr) - (\dot\alpha' + \dot\beta') \\
&\quad - \bigl(\Gamma^0{}_{00}\Gamma^0{}_{0r} + \Gamma^0{}_{0r}\Gamma^r{}_{0r} + \Gamma^r{}_{00}\Gamma^0{}_{rr} + \Gamma^r{}_{0r}\Gamma^r{}_{rr}\bigr).
\end{aligned}
$$

最后一个括号等于$\dot\alpha\alpha' + \alpha'\dot\beta + \alpha'\dot\beta + \dot\beta\beta'$，最终只剩下

$$
R_{0r} = \frac{2\dot\beta}{r}.
$$ {#eq-r0r}

所以$R_{0r} = 0$使$\beta$与时间无关。$R_{00}$和$R_{rr}$中多出的项都含有$\dot\beta$或$\ddot\beta$，而$R_{\theta\theta}$没有多出的项，因为$\Gamma^\lambda{}_{\theta\theta}$只在$\lambda = r$时不为零。因此当$\dot\beta = 0$时，在每个时刻$t$，方程都与静态情形相同。它们给出$e^{-2\beta} = 1 - r_s/r$，$r_s$为常量，以及$\alpha' + \beta' = 0$，所以$\alpha = -\beta(r) + h(t)$。取新的时间坐标$\dd t_{\mathrm{new}} = e^{h(t)}\dd t$就把$h$吸收掉了。所有系数都与$t$无关，解就是静态解，且$r > r_s$。

如果$A < 0$，则$r$是时间坐标，$e^{2\alpha}$和$e^{2\beta}$的符号都反过来。代数运算不变，因为计算中从未用到这些符号；它得出同样的度规，但$1 - r_s/r < 0$：这就是视界以内的区域。它不是静态的，因为它的几何随时间$r$变化。
:::

$r$的梯度不可能在整个开的真空区域中类光或为零：同样的计算在那里给出$R_{\theta\theta} = 1$。所以这个条件只排除了视界之类的曲面。

定理的物理内容是，物质的球对称运动不向外发出任何信号。一颗恒星无论是脉动、坍缩还是爆炸，只要保持球对称，它外部的场就不变。不存在球对称的引力波，正如不存在球对称的电磁波，理由也是同一类：源的单极矩是守恒量。

::: example 空心球壳里的钟 {#ex-cavity}
一个质量为$10\,M_\odot$的薄球壳，某一瞬间半径为$R = 100\,\mathrm{km}$。球壳内部空腔中的几何是什么？与很远处的钟相比，位于中心的钟走得多快？
::: solution
空腔是真空且球对称的，所以由[[#thm-birkhoff]]，其中的度规是史瓦西度规，带有某个常量$r_s'$。它包含中心$r = 0$，那里的几何必须正则，所以$r_s' = 0$。空腔是**平直**的，即使球壳在运动也是如此。这是牛顿的结论“球壳对内部没有作用力”的相对论形式。用它自然的时间$\bar t$，内部的度规是$-c^2\dd\bar t^2 + \dd r^2 + r^2\dd\Omega^2$。

但是$\bar t$并不是远处的钟的时间$t$。设球壳被固定不动。球壳上流逝的时间，从两侧计算必须相同，所以$\dd\bar t = \sqrt{1 - r_s/R}\;\dd t$。由$r_s = 10\times 2.953\,\mathrm{km} = 29.53\,\mathrm{km}$，

$$
\frac{\dd\bar t}{\dd t} = \sqrt{1 - 0.2953} = 0.839 .
$$

空腔中所有的钟，无论放在哪里，都以远处速率的$84\%$运行。里面的观测者完全感受不到引力场，却看到远处的恒星发生蓝移。起作用的是势本身，而不仅仅是它的梯度。
:::
:::

::: quiz
一颗质量为$M$的球对称恒星坍缩成黑洞，过程中保持球对称，也不损失物质和辐射。远处一颗行星的轨道会怎样？
- [ ] 轨道缩小，因为黑洞的引力更强。
- [ ] 当坍缩产生的引力波经过时，受到一次扰动。
- [x] 没有任何变化。
- [ ] 轨道扩大，因为一部分质量消失在视界后面。
::: solution
行星在恒星外部的真空区域中运动。由[[#thm-birkhoff]]，在整个坍缩过程中，那里的度规都是$r_s$不变的史瓦西度规。球对称坍缩不发射引力波。真实的坍缩并非严格球对称，并且会以中微子和光的形式辐射掉质量，行星能感受到的只有这些偏离。
:::
:::

## 恒星内部：质量与束缚能 {#interior}

现在让内部充满静止的理想流体。它的能量动量张量[[general-relativity/einstein-equation#eq-perfect-fluid]]有$T^0{}_0 = -\rho c^2$和$T^r{}_r = T^\theta{}_\theta = T^\phi{}_\phi = p$。由[[#eq-einstein-static]]的第一行，$00$方程为

$$
\frac{1}{r^2}\frac{\dd}{\dd r}\Bigl[r\bigl(1 - e^{-2\beta}\bigr)\Bigr] = \frac{8\pi G}{c^2}\,\rho .
$$

用$r(1 - e^{-2\beta}) = 2Gm/c^2$定义**质量函数**$m(r)$。则

$$
e^{-2\beta} = 1 - \frac{2Gm(r)}{c^2r}, \qquad \deriv{m}{r} = 4\pi r^2\rho, \qquad m(0) = 0 .
$$ {#eq-mass-function}

中心处的值由正则性决定：除非$r \to 0$时$e^{2\beta} \to 1$，否则小球面的面积就不会与平直空间中的相同。在表面$r = R$处，度规必须与真空度规相接，所以支配行星轨道的质量是

$$
M = m(R) = \int_0^R4\pi r^2\rho\,\dd r .
$$

它看上去与牛顿的公式一模一样，但这是一种假象。$r$与$r + \dd r$之间的体积不是$4\pi r^2\dd r$，而是$4\pi r^2e^{\beta}\,\dd r$。如果把恒星切成小块，把当地观测者测得的能量加起来，得到的是更大的数值

$$
M_{\mathrm p} = \int_0^R\frac{4\pi r^2\rho}{\sqrt{1 - 2Gm(r)/(c^2r)}}\,\dd r > M .
$$

两者之差就是**引力束缚能**$E_b = (M_{\mathrm p} - M)c^2$。在弱场中把根式展开：

$$
E_b \approx \int_0^R\frac{Gm(r)}{r}\,4\pi r^2\rho\,\dd r = \int_0^M\frac{Gm\,\dd m}{r},
$$

这正是牛顿理论中把恒星一层一层搬到无穷远所需的功。引力能没有局域的密度，但它有重量：它使恒星比各部分之和更轻。

::: example 中子星的束缚能 {#ex-binding}
对密度均匀、$M = 1.40\,M_\odot$、$R = 12.0\,\mathrm{km}$的恒星，估算$M_{\mathrm p}$和$E_b$。
::: solution
$\rho$为常量时，$m = Mr^3/R^3$，$2Gm/(c^2r) = r_sr^2/R^3$。作代换$r = \sqrt{R^3/r_s}\,\sin\chi$，其中$\sin\chi_R = \sqrt{r_s/R}$：

$$
\frac{M_{\mathrm p}}{M} = \frac{3}{R^3}\int_0^R\frac{r^2\,\dd r}{\sqrt{1 - r_sr^2/R^3}} = \frac{3}{\sin^3\chi_R}\int_0^{\chi_R}\sin^2\chi\,\dd\chi = \frac{3}{2}\,\frac{\chi_R - \sin\chi_R\cos\chi_R}{\sin^3\chi_R}.
$$

这里$r_s = 1.40\times 2.953 = 4.135\,\mathrm{km}$，$r_s/R = 0.3445$，所以$\chi_R = 0.627$，$M_{\mathrm p}/M = 1.128$。束缚能为

$$
E_b = 0.128\,Mc^2 = 0.18\,M_\odot c^2 = 3.2\times 10^{46}\,\mathrm J .
$$

牛顿的$\tfrac35GM^2/R$给出$2.6\times 10^{46}\,\mathrm J$。大质量恒星的核心坍缩成中子星时，释放的能量就是这个量级。（并不是$E_b$的全部：有一部分作为被压缩物质的内能留了下来，而$M_{\mathrm p}$包含这部分内能。）其中几乎全部由中微子带走，从超新星1987A探测到的二十来个中微子，推算出的总能量也大致如此。
:::
:::

::: quiz
一颗中子星由$N$个核子形成，它们相距很远且静止时的总质量为$M_0$。恒星已经冷却，行星按质量$M$绕它运行。$M$与$M_0$有什么关系？
- [ ] $M = M_0$，因为核子数守恒。
- [ ] $M > M_0$，因为中子物质的压强也产生引力。
- [x] $M < M_0$，因为形成过程中辐射的能量带走了质量。
- [ ] 取决于行星离得多远。
::: solution
很远处的度规测量的是总能量。不损失能量就不能形成束缚的恒星，这里的能量主要由中微子带走，所以$M_0 - M$等于辐射的能量除以$c^2$，约为$0.1$至$0.2\,M_\odot$。压强确实是引力源，但[[#exr-tolman]]表明，它的贡献是$M$的一部分，而不是在$M$之外另加的。
:::
:::

## 托尔曼–奥本海默–沃尔科夫方程 {#tov}

::: theorem 相对论性流体静力平衡 {#thm-tov}
在由理想流体构成的静态球对称恒星中，设$m(r)$由[[#eq-mass-function]]给出，则

$$
\deriv{\alpha}{r} = \frac{G\bigl(m + 4\pi r^3p/c^2\bigr)}{c^2r^2\bigl(1 - 2Gm/(c^2r)\bigr)},
$$ {#eq-alpha-prime}

$$
\deriv{p}{r} = -\frac{G\,\bigl(\rho + p/c^2\bigr)\bigl(m + 4\pi r^3p/c^2\bigr)}{r^2\bigl(1 - 2Gm/(c^2r)\bigr)} .
$$ {#eq-tov}

其中第二式称为**托尔曼–奥本海默–沃尔科夫（TOV）方程**。
:::

::: proof
由[[#eq-einstein-static]]，$rr$方程$G^r{}_r = (8\pi G/c^4)p$为

$$
e^{-2\beta}(1 + 2r\alpha') = 1 + \frac{8\pi G}{c^4}\,r^2p .
$$

代入$e^{-2\beta} = 1 - 2Gm/(c^2r)$，解出$\alpha'$：

$$
2r\alpha'\Bigl(1 - \frac{2Gm}{c^2r}\Bigr) = \frac{2Gm}{c^2r} + \frac{8\pi G}{c^4}\,r^2p ,
$$

这就是[[#eq-alpha-prime]]。流体静止于静态度规中，所以其能量动量张量的守恒给出$p' = -(\rho c^2 + p)\,\alpha'$，即[[general-relativity/einstein-equation#eq-static-fluid]]。两式合并得[[#eq-tov]]。$\theta\theta$方程自动成立：由缩并的比安基恒等式，它可由另外两个方程和守恒律推出。
:::

当$c \to \infty$时，[[#eq-tov]]化为[[gravitation/stars]]中牛顿理论的$p' = -Gm\rho/r^2$。三个相对论修正都使压强梯度变陡。压强通过$\rho + p/c^2$增加单位体积的惯性；它又通过$m + 4\pi r^3p/c^2$增加引力源；而空间的弯曲通过$1/(1 - 2Gm/c^2r)$使场增强。支撑恒星的是压强，而在相对论中，压强也参与把恒星向内拉。

再加上**物态方程**$p(\rho)$，方程组就封闭了。选定中心压强$p_c$，从$r = 0$向外积分$m$和$p$，直到$p = 0$；该处就是表面$R$，而$M = m(R)$。每个物态方程给出一个单参数的恒星族，即$(R, M)$平面上的一条曲线。

### 密度均匀的恒星 {#uniform}

有一种情形可以完全解出，史瓦西在1916年就做到了。设$\rho$为常量，记$\varepsilon = \rho c^2$，并定义

$$
Y(r) = \sqrt{1 - \frac{r_sr^2}{R^3}}, \qquad Y_R = Y(R) = \sqrt{1 - \frac{r_s}{R}} .
$$

则$m + 4\pi r^3p/c^2 = \frac{4\pi r^3}{3c^2}(\varepsilon + 3p)$，又因为$\frac{4\pi G}{3c^2}\rho = \frac{r_s}{2R^3}$，[[#eq-tov]]可以分离变量：

$$
\frac{2\varepsilon\,\dd p}{(\varepsilon + p)(\varepsilon + 3p)} = -\frac{(r_s/R^3)\,r\,\dd r}{1 - r_sr^2/R^3} .
$$

用部分分式，左边是$\dd\ln\frac{\varepsilon + 3p}{\varepsilon + p}$，右边是$\dd\ln Y$。在表面$p = 0$，所以

$$
\frac{\varepsilon + 3p}{\varepsilon + p} = \frac{Y}{Y_R} \quad\Longrightarrow\quad p(r) = \rho c^2\,\frac{Y(r) - Y_R}{3Y_R - Y(r)} .
$$ {#eq-uniform}

钟的速率由$\alpha' = -p'/(\varepsilon + p)$得出，即$e^{\alpha}(\varepsilon + p) = \text{常量} = \varepsilon Y_R$：

$$
e^{\alpha} = \frac{3Y_R - Y(r)}{2} .
$$ {#eq-uniform-alpha}

在中心$Y = 1$，于是

$$
\frac{p_c}{\rho c^2} = \frac{1 - Y_R}{3Y_R - 1} .
$$ {#eq-central-pressure}

只有当$Y_R > \tfrac13$，即$r_s/R < \tfrac89$时，它才是有限的。达到这个致密度时，所需的中心压强为无穷大，中心的钟停止不动。无论物质有多硬，均匀恒星都不能小于$\tfrac98r_s$，尽管那时它还没有落入自身的视界之内。

::: widget plot
f: (sqrt(1 - s*x^2) - sqrt(1 - s))/(3*sqrt(1 - s) - sqrt(1 - s*x^2)); (3*sqrt(1 - s) - sqrt(1 - s*x^2))/2
x: 0, 1
y: 0, 1.6
sliders: s=0.345:0.02:0.88:0.005
labels: 压强$p/\rho c^2$; 钟的速率$e^{\alpha}$
caption: 密度均匀的恒星内部，横轴为$r/R$，致密度为$s = r_s/R$。$s = 0.345$对应典型的中子星，中心压强为$0.13\,\rho c^2$，中心的钟以远处速率的$0.71$倍运行。慢慢增大$s$并越过$0.75$，那里的中心压强达到$\rho c^2$。$s = 0.8$时它已是$1.62\,\rho c^2$，超出了图的范围；当$s \to 8/9 = 0.889$时，它无限增大，中心的钟速降到零。表面处的变化则平淡无奇。
:::

::: example 相对论要多用多大的力？ {#ex-central}
求[[#ex-binding]]中均匀恒星的中心压强，并与牛顿理论比较。
::: solution
$Y_R = \sqrt{1 - 0.3445} = 0.8096$，所以[[#eq-central-pressure]]给出

$$
\frac{p_c}{\rho c^2} = \frac{0.1904}{1.4288} = 0.133 .
$$

密度为$\rho = 1.40\times 1.988\times 10^{30}/(7.238\times 10^{12}) = 3.85\times 10^{17}\,\mathrm{kg/m^3}$，$\rho c^2 = 3.46\times 10^{34}\,\mathrm{J/m^3}$，所以$p_c = 4.6\times 10^{33}\,\mathrm{Pa}$。

把[[#eq-central-pressure]]对小的$r_s/R$展开，就得到牛顿理论的值：$1 - Y_R \approx r_s/2R$，$3Y_R - 1 \approx 2$，所以$p_c \approx \rho c^2r_s/(4R) = GM\rho/(2R) = 3.0\times 10^{33}\,\mathrm{Pa}$。相对论要求再多出一半。

看看多出的梯度从何而来，会很有启发。在半途$r = R/2$处，[[#eq-uniform]]给出$p = 0.099\,\rho c^2$。[[#eq-tov]]超出牛顿梯度的三个因子是

$$
1 + \frac{p}{\rho c^2} = 1.099, \qquad 1 + \frac{4\pi r^3p}{mc^2} = 1 + \frac{3p}{\rho c^2} = 1.298, \qquad \frac{1}{1 - 2Gm/(c^2r)} = 1.094,
$$

乘积为$1.56$。在恒星内部，三者中最大的是压强的引力。在表面附近$p \to 0$，只剩下第三个因子，那里它等于$1/(1 - 0.3445) = 1.53$。
:::
:::

## 布赫达尔界限 {#buchdahl}

真实的恒星并不均匀。这个界限仍然成立，而且证明中关于物质只用到一点：密度不向外增大。

::: theorem 布赫达尔定理 {#thm-buchdahl}
设静态恒星由理想流体构成，满足$\rho \geq 0$和$\dd\rho/\dd r \leq 0$，且内部正则。则

$$
\frac{2GM}{c^2R} < \frac89, \qquad\text{即}\qquad M < \frac{4Rc^2}{9G} .
$$ {#eq-buchdahl}

从它表面发出的光的红移满足$z < 2$。
:::

::: proof
**不含压强的方程。**理想流体在各个方向的压强相同，所以$G^r{}_r = G^\theta{}_\theta$。记$\zeta = e^{\alpha}$，则$\zeta' = \alpha'\zeta$，$\zeta'' = (\alpha'' + \alpha'^2)\zeta$。令[[#eq-einstein-static]]的第二行与第三行相等，再乘以$\zeta$，得

$$
e^{-2\beta}\Bigl[\zeta'' - \beta'\zeta' - \frac{\zeta'}{r}\Bigr] = \zeta\Bigl[e^{-2\beta}\Bigl(\frac{\beta'}{r} + \frac{1}{r^2}\Bigr) - \frac{1}{r^2}\Bigr].
$$

左边是$re^{-\beta}\,\frac{\dd}{\dd r}\bigl(e^{-\beta}\zeta'/r\bigr)$。在右边代入$e^{-2\beta} = 1 - 2\mu/r$，$\mu = Gm/c^2$，于是$\beta'e^{-2\beta} = -\tfrac12(e^{-2\beta})' = \mu'/r - \mu/r^2$。方括号变成$\mu'/r^2 - 3\mu/r^3 = r(\mu/r^3)'$。因此

$$
\frac{\dd}{\dd r}\Bigl(\frac{e^{-\beta}\zeta'}{r}\Bigr) = \frac{G}{c^2}\,e^{\beta}\zeta\,\frac{\dd}{\dd r}\Bigl(\frac{m}{r^3}\Bigr).
$$ {#eq-buchdahl-ode}

**密度条件。**$m/(\tfrac43\pi r^3)$是$r$以内的平均密度。如果$\rho$不向外增大，平均密度就不小于$\rho(r)$，于是$(m/r^3)' = (3/r)(\tfrac43\pi\rho - m/r^3) \leq 0$。静态恒星处处有$\zeta > 0$，所以[[#eq-buchdahl-ode]]的右边不为正。因此$e^{-\beta}\zeta'/r$不向外增大。（由[[#eq-alpha-prime]]，即使在$\rho$有跃变的地方它也是连续的。）它在$r$处的值不小于在表面处的值，而由外部解，表面处$\zeta = e^{-\beta} = Y_R$，$\zeta' = r_s/(2R^2Y_R)$：

$$
\frac{e^{-\beta}\zeta'}{r} \geq \frac{r_s}{2R^3} \quad\Longrightarrow\quad \zeta' \geq \frac{r_s}{2R^3}\,\frac{r}{\sqrt{1 - 2Gm/(c^2r)}} .
$$

**积分。**$r$以内的平均密度不小于整颗恒星的平均密度，即$m \geq Mr^3/R^3$，所以上面的根式不大于$\sqrt{1 - r_sr^2/R^3}$。从$0$积分到$R$，

$$
\zeta(R) - \zeta(0) \geq \frac{r_s}{2R^3}\int_0^R\frac{r\,\dd r}{\sqrt{1 - r_sr^2/R^3}} = \frac12(1 - Y_R).
$$

由$\zeta(R) = Y_R$，这就是

$$
\zeta(0) \leq \tfrac12(3Y_R - 1).
$$

正则的静态内部要求$\zeta(0) = e^{\alpha(0)} > 0$，所以$Y_R > \tfrac13$，$r_s/R = 1 - Y_R^2 < \tfrac89$。表面的红移满足$1 + z = 1/Y_R < 3$。
:::

如[[#eq-uniform-alpha]]所示，均匀恒星使最后一个不等式取等号：在给定的$M$和$R$下，没有别的恒星中心钟速能这么大，所以没有别的恒星能更接近这个界限。但均匀恒星并不现实，因为其中声音的传播速度会是无穷大。如果要求声速不超过$c$，即$\dd p/\dd\rho \leq c^2$，数值积分对稳定恒星给出更严格的限制$R > 2.82\,GM/c^2$和$z < 0.85$。许多类星体的红移远大于$2$，任何静态恒星的表面都产生不了这样的红移。

::: example 真实天体离界限有多近？ {#ex-real-bodies}
对太阳、白矮星天狼星B（$1.018\,M_\odot$，$0.0081\,R_\odot$）和PSR J0740+6620（$2.08\,M_\odot$，$R \approx 12.4\,\mathrm{km}$），计算$r_s/R$和表面红移$z$。
::: solution
每个太阳质量对应$r_s = 2.953\,\mathrm{km}$，并且$1 + z = (1 - r_s/R)^{-1/2}$：

| 天体 | $r_s$（km） | $R$（km） | $r_s/R$ | $z$ |
|---|---|---|---|---|
| 太阳 | $2.953$ | $695\,700$ | $4.2\times 10^{-6}$ | $2.1\times 10^{-6}$ |
| 天狼星B | $3.006$ | $5635$ | $5.3\times 10^{-4}$ | $2.7\times 10^{-4}$ |
| PSR J0740+6620 | $6.143$ | $12.4$ | $0.495$ | $0.41$ |
| 因果性极限 | | | $0.708$ | $0.85$ |
| 布赫达尔极限 | | | $0.889$ | $2$ |

天狼星B的红移相当于多普勒速度$cz = 80\,\mathrm{km/s}$，与哈勃空间望远镜的测量结果一致。这颗脉冲星已经超过布赫达尔极限的一半，达到因果性极限的$70\%$。在已知最重的中子星与坍缩之间，余地已经不多。
:::
:::

::: warning 密度不能向外增大，压强必须各向同性
这个界限有时被说成“任何东西都不能小于$\tfrac98r_s$”。它其实是关于静态流体球的定理，要求$\dd\rho/\dd r \leq 0$，并且各方向压强相等。靠切向应力支撑的空心薄球壳同时违反这两个假设，在应力超过能量密度之前，它可以达到$r_s/R = \tfrac{24}{25}$。正在坍缩的恒星不是静态的，它会不知不觉地越过$\tfrac98r_s$。这个界限说的是，它不可能在那里**停住**。
:::

::: quiz
一颗$r_s/R = 0.80$的均匀密度恒星缓慢吸积同样密度的物质。它的质量和半径一起增大，$M \propto R^3$。[[#eq-central-pressure]]预言了什么？
- [ ] 当$R = r_s$时它才成为黑洞，在此之前不会。
- [x] 当$r_s/R = 8/9$时中心压强发散，此后不再存在静态的构形。
- [ ] 它可以永远增长，因为不可压缩流体能支撑任何负荷。
- [ ] 它的中心压强下降，因为它变大了。
::: solution
由$M \propto R^3$，致密度$r_s/R \propto R^2$不断增大。由[[#eq-central-pressure]]，在$0.80$处$p_c = 1.62\,\rho c^2$，而在$8/9$处$p_c \to \infty$，此时半径只增大了$\sqrt{0.889/0.80} - 1 = 5.4\%$。越过这一点就不存在平衡，恒星必定坍缩。不可压缩流体能提供任意大的有限压强，但任何有限压强都不够用。
:::
:::

## 中子星与最大质量 {#neutron-stars}

对给定的物态方程，从较低的中心密度开始逐渐增大。起初$M$增大。但是所需的压强比$\rho$增长得更快，而压强本身又产生引力，到某个中心密度时，$M(\rho_c)$达到极大。越过极大后，解仍然存在，但不稳定：对$\dd M/\dd\rho_c < 0$的恒星稍加压缩，它的质量就超过新密度下平衡所允许的值，于是继续坍缩。曲线的极大值就是最大质量。

::: remark 坍缩先于压强发散
恒星能否抵抗微小的压缩，取决于其物质在成分不变时的**绝热指数**$\Gamma_1 = \dd\ln p/\dd\ln n$，其中$n$是重子数密度。压缩一颗牛顿恒星，使所有半径都缩小到原来的$\lambda < 1$倍。压强按$\lambda^{-3\Gamma_1}$增大，作用的面积按$\lambda^2$减小，而每层壳的重量按$\lambda^{-2}$增大。如果$3\Gamma_1 - 2 > 2$，即$\Gamma_1 > \tfrac43$，压强占上风，恒星会弹回来。相对论使引力增强，提高了这个阈值。钱德拉塞卡（Subrahmanyan Chandrasekhar）在1964年证明，对接近牛顿情形的均匀密度恒星，条件变为

$$
\Gamma_1 > \frac43 + \frac{19}{42}\,\frac{r_s}{R} .
$$

如果物质的压强来自相对论性粒子，$\Gamma_1$就接近$\tfrac43$，对它来说极小的$r_s/R$也是致命的。大质量恒星的核心和接近最大质量的白矮星正处于这种状况。它们开始坍缩时$r_s/R$只有千分之几，离布赫达尔界限还非常远。
:::

::: example 奥本海默和沃尔科夫的计算 {#ex-ov}
对自由中子组成的冷理想气体积分TOV方程，求它的最大质量。
::: solution
这种简并气体用$x = p_F/(m_nc)$描述，即以$m_nc$为单位的费米动量。把$\sqrt{(pc)^2 + (m_nc^2)^2}$和动量通量对费米球求和（[[statistical-mechanics/bose-fermi]]），记$K = m_n^4c^5/(8\pi^2\hbar^3)$，$s = \sqrt{1 + x^2}$，得

$$
\rho c^2 = K\bigl[xs(2x^2 + 1) - \operatorname{arsinh}x\bigr], \qquad p = \tfrac13K\bigl[xs(2x^2 - 3) + 3\operatorname{arsinh}x\bigr].
$$

在零温下$\dd p/(\rho c^2 + p) = \dd\ln s$，所以$h = \ln s$满足简单的$h' = -\alpha'$。用$h$代替$p$来积分，可以避免接近表面时的刚性问题；表面在$h = 0$处。

```python
from math import pi, sqrt, asinh, exp, log

G, c, hbar, m_n = 6.67430e-11, 2.99792458e8, 1.054571817e-34, 1.674927e-27
K = m_n**4 * c**5 / (8*pi**2 * hbar**3)            # J/m^3
Msun = 1.327124e20 / G

def matter(h):                                     # h = ln sqrt(1 + x^2), x = p_F/(m_n c)
    x = sqrt(max(exp(2*h) - 1, 0.0)); s = sqrt(1 + x*x)
    e = K * (x*s*(2*x*x + 1) - asinh(x))           # 能量密度 rho c^2
    p = K * (x*s*(2*x*x - 3) + 3*asinh(x)) / 3     # 压强
    return e, p

def rhs(r, h, m):                                  # dh/dr = -d(alpha)/dr, dm/dr
    e, p = matter(h)
    da = G*(m + 4*pi*r**3*p/c**2) / (c**2 * r**2 * (1 - 2*G*m/(c**2*r)))
    return -da, 4*pi*r*r*e/c**2

def star(xc, dr=5.0):
    h = 0.5*log(1 + xc*xc); r = 1.0
    m = 4*pi/3 * r**3 * matter(h)[0]/c**2
    while h > 0:
        a1, b1 = rhs(r, h, m)
        a2, b2 = rhs(r + dr/2, h + dr/2*a1, m + dr/2*b1)
        a3, b3 = rhs(r + dr/2, h + dr/2*a2, m + dr/2*b2)
        a4, b4 = rhs(r + dr, h + dr*a3, m + dr*b3)
        h += dr*(a1 + 2*a2 + 2*a3 + a4)/6; m += dr*(b1 + 2*b2 + 2*b3 + b4)/6; r += dr
    return r, m

for xc in (0.3, 0.5, 0.7, 0.8, 0.9, 1.0, 1.2, 1.6):
    R, M = star(xc)
    e, p = matter(0.5*log(1 + xc*xc))
    print(f"{xc:4.1f} {e/c**2:9.2e} {p/e:6.3f} {R/1000:6.2f} {M/Msun:6.3f} {2*G*M/(c*c*R):6.3f}")
```

输出如下，表头是后加的：

| $x_c$ | $\rho_c$（$\mathrm{kg/m^3}$） | $p_c/\rho_cc^2$ | $R$（km） | $M/M_\odot$ | $r_s/R$ |
|---|---|---|---|---|---|
| $0.3$ | $1.69\times 10^{17}$ | $0.017$ | $18.78$ | $0.369$ | $0.058$ |
| $0.5$ | $8.18\times 10^{17}$ | $0.043$ | $13.51$ | $0.594$ | $0.130$ |
| $0.7$ | $2.38\times 10^{18}$ | $0.074$ | $10.53$ | $0.695$ | $0.195$ |
| $0.8$ | $3.67\times 10^{18}$ | $0.091$ | $9.48$ | $0.709$ | $0.221$ |
| $0.9$ | $5.41\times 10^{18}$ | $0.107$ | $8.62$ | $0.707$ | $0.242$ |
| $1.0$ | $7.70\times 10^{18}$ | $0.122$ | $7.92$ | $0.695$ | $0.259$ |
| $1.2$ | $1.43\times 10^{19}$ | $0.150$ | $6.86$ | $0.653$ | $0.281$ |
| $1.6$ | $3.94\times 10^{19}$ | $0.196$ | $5.63$ | $0.555$ | $0.291$ |

更细的扫描表明极大值在$x_c = 0.83$处：$M_{\max} = 0.710\,M_\odot$，$R = 9.2\,\mathrm{km}$，这就是奥本海默和沃尔科夫在1939年得到的$0.7\,M_\odot$。达到极大时致密度只有$0.23$，远低于布赫达尔界限：早在几何设限之前，软的流体就已经支撑不住了。
:::
:::

$1.4\,M_\odot$的中子星很常见，已知还有一颗为$2.08\,M_\odot$，所以真实的中子物质比自由气体硬得多。在数倍核密度下，核子之间的排斥占主导，物态方程还不很清楚。尽管如此，仍然存在上限。在某个密度$\rho_0$以下采用已知的物态方程，在它以上采用因果性允许的最硬的物态方程$\dd p/\dd\rho = c^2$。1974年，罗兹（Clifford Rhoades）和鲁菲尼（Remo Ruffini）用这种方法得到$3.2\,M_\odot$。即使不用已知的部分，直接取$p = (\rho - \rho_0)c^2$，TOV方程也给出

$$
M_{\max} = 2.88\,M_\odot\left(\frac{5.4\times 10^{17}\,\mathrm{kg/m^3}}{\rho_0}\right)^{1/2},
$$ {#eq-causal-mass}

其中的参考值是核物质密度的两倍；标度关系见[[#exr-scaling]]。质量超过约$3\,M_\odot$的致密天体不会是中子星，除非广义相对论或因果性失效。许多X射线双星中的致密星就是根据这个论证被认定为黑洞的。

## 电荷与宇宙学常数 {#charge}

由[[#eq-einstein-static]]的第一行，几乎不费力气就能再得到两个解。

::: proposition 满足$T^0{}_0 = T^r{}_r$的源 {#prop-equal}
如果静态球对称的源满足$T^0{}_0 = T^r{}_r = -u(r)$，则度规为

$$
\dd s^2 = -f\,c^2\dd t^2 + \frac{\dd r^2}{f} + r^2\dd\Omega^2, \qquad f = 1 - \frac{2Gm(r)}{c^2r}, \qquad \deriv{m}{r} = \frac{4\pi r^2u}{c^2} .
$$
:::

::: proof
$G^r{}_r - G^0{}_0 = R^r{}_r - R^0{}_0 = 2e^{-2\beta}(\alpha' + \beta')/r$为零，所以像[[#thm-schwarzschild]]中那样重新标度$t$之后，$\alpha = -\beta$。$00$方程就是把$\rho$换成$u/c^2$的[[#eq-mass-function]]。
:::

**带电物体。**电荷为$Q$的物体外部有径向电场。设静态观测者测得的电场为$E$。由[[general-relativity/einstein-equation#eq-em]]，沿$r$方向的场有$T^0{}_0 = -\tfrac12\varepsilon_0E^2$；沿场线方向是张力，$T^r{}_r = -\tfrac12\varepsilon_0E^2$；垂直于场线方向是压强，$T^\theta{}_\theta = +\tfrac12\varepsilon_0E^2$。所以命题适用。无源的麦克斯韦方程$\nabla_\nu F^{\mu\nu} = 0$为

$$
\frac{1}{\sqrt{-g}}\,\partial_r\bigl(\sqrt{-g}\,F^{0r}\bigr) = 0, \qquad \sqrt{-g} = e^{\alpha + \beta}r^2\sin\theta = r^2\sin\theta .
$$

静态观测者测得$E/c = e^{\alpha + \beta}F^{0r} = F^{0r}$，所以$r^2E$是常量，$E = Q/(4\pi\varepsilon_0r^2)$严格成立：面积半径正是为高斯定律量身定做的。于是

$$
\deriv{m}{r} = \frac{4\pi r^2}{c^2}\,\frac{\varepsilon_0}{2}\,\frac{Q^2}{16\pi^2\varepsilon_0^2r^4} = \frac{Q^2}{8\pi\varepsilon_0c^2r^2} \quad\Longrightarrow\quad m(r) = M - \frac{Q^2}{8\pi\varepsilon_0c^2r} .
$$

$r$以内的质量等于总质量$M$减去$r$以外的电场能量。由此得到**赖斯纳–努德斯特伦度规**：

$$
f = 1 - \frac{r_s}{r} + \frac{r_Q^2}{r^2}, \qquad r_Q^2 = \frac{GQ^2}{4\pi\varepsilon_0c^4} .
$$ {#eq-reissner}

剩下的方程可用作检验：$G^\theta{}_\theta = \tfrac12f'' + f'/r = r_Q^2/r^4$，与$\frac{8\pi G}{c^4}\cdot\frac{\varepsilon_0E^2}{2}$相同。函数$f$的零点为

$$
r_\pm = \tfrac12\Bigl(r_s \pm \sqrt{r_s^2 - 4r_Q^2}\Bigr).
$$ {#eq-rn-horizons}

当$2r_Q < r_s$时有两个视界，$2r_Q = r_s$时有一个（**极端**情形），电荷更大时则没有视界：这样的物体会把奇点暴露在外。

::: widget plot
f: 1 - 2/x + q^2/x^2; 1 - 2/x
x: 0.25, 6
y: -1.2, 1.6
sliders: q=0.8:0:1.3:0.02
labels: 带电; 不带电
caption: [[#eq-reissner]]中的函数$f$，$r$以$GM/c^2$为单位，$q = r_Q/(GM/c^2)$。$q = 0.8$时它的零点在$r_+ = 1.6$和$r_- = 0.4$，两者之间$r$是时间坐标。增大$q$：$q = 1$时两个视界在$r = 1$处会合，再大就没有视界了。在中心附近，电荷项总是占上风，$f$为正，所以下落的物体能够避开带电黑洞的奇点。
:::

::: remark 中心处的排斥
位于$r$处的静态观测者要停在原处，需要固有加速度$\tfrac12c^2f'/\sqrt f$，这可以由$\Gamma^r{}_{00}$验证。对带电解，$f' = r_s/r^2 - 2r_Q^2/r^3$在$r = 2r_Q^2/r_s$处变号，该处位于两个视界之间。在$r_-$以内，所需的加速度指向内：引力表现为排斥。用质量函数来说，在中心附近，$r$以外的场能超过$Mc^2$，$m(r)$为负。正是这一点使自由下落的中性粒子在到达$r = 0$之前掉头。
:::

::: example 恒星能带电吗？ {#ex-charge}
求使一个太阳质量的物体成为极端情形所需的电荷，并与表面质子所受电斥力恰好平衡其重量时的电荷比较。
::: solution
极端条件是$r_Q = GM/c^2$，所以

$$
Q_{\mathrm{ext}} = \sqrt{4\pi\varepsilon_0G}\,M = 8.62\times 10^{-11}\,\mathrm{C/kg}\times 1.988\times 10^{30}\,\mathrm{kg} = 1.71\times 10^{20}\,\mathrm C .
$$

如果$Qe/(4\pi\varepsilon_0) > GMm_p$，电荷$Q > 0$的物体外面的质子就会被推开。平衡发生在

$$
Q = \frac{4\pi\varepsilon_0GMm_p}{e} = \frac{1.327\times 10^{20}\times 1.673\times 10^{-27}}{8.988\times 10^{9}\times 1.602\times 10^{-19}}\,\mathrm C = 154\,\mathrm C .
$$

正电荷多于这个数的物体会排斥质子、吸引电子，直到恢复中性；对负电荷，极限只有它的$1836$分之一。比值$154/(1.71\times 10^{20}) = 9\times 10^{-19}$与$M$无关。就引力而言，天体物理中的黑洞都可以看作中性的。赖斯纳–努德斯特伦度规的意义在于它的因果结构，它与[[general-relativity/rotating-black-holes]]中旋转黑洞的因果结构相似。
:::
:::

**宇宙学常数。**[[general-relativity/einstein-equation#eq-lambda]]中的真空能量有$T^\mu{}_\nu = -\rho_\Lambda c^2\delta^\mu_\nu$，所以同样有$T^0{}_0 = T^r{}_r$。取$u = \rho_\Lambda c^2 = \Lambda c^4/(8\pi G)$，质量函数为$m = M + \tfrac43\pi\rho_\Lambda r^3$，于是

$$
f = 1 - \frac{r_s}{r} - \frac{\Lambda r^2}{3} .
$$ {#eq-kottler}

这就是**科特勒度规**，也称**史瓦西–德西特度规**。质量较小时，它在$r_s$附近有一个黑洞视界，在$\sqrt{3/\Lambda} = 1.7\times 10^{26}\,\mathrm m$附近有一个宇宙学视界，对测得的$\Lambda$就是$175$亿光年；在它以外，任何东西都不能保持静止。$M = 0$时，它就是静态坐标中的德西特空间，[[general-relativity/cosmological-spacetimes]]还会讨论它。

::: history 内部解与外部解
在最终的场方程问世后不到三个月，史瓦西（Karl Schwarzschild）从俄国前线给爱因斯坦寄去了两篇论文。第一篇是外部解。第二篇解出了不可压缩流体球的内部，并指出当半径等于我们今天所说的史瓦西半径的$\tfrac98$时，中心压强变为无穷大。赖斯纳（Hans Reissner）在1916年求出了点电荷的场，努德斯特伦（Gunnar Nordström）在1918年重新推导了它；同一年，科特勒（Friedrich Kottler）加入了宇宙学常数。

恒星平衡的方程则一直等到中子星受到认真对待时才出现。托尔曼（Richard Tolman）研究了内部的精确解，奥本海默（J. Robert Oppenheimer）和沃尔科夫（George Volkoff）对自由中子气体积分了这个方程；他们的论文于1939年一同发表在《物理评论》（*Physical Review*）上。布赫达尔（Hans Buchdahl）在1959年发表了一般的界限。八年后，乔斯琳·贝尔·伯内尔（Jocelyn Bell Burnell）注意到一颗脉冲星的信号，第一颗中子星由此得到确认。
:::

## 后续内容 {#leads}

比最大质量更重的恒星会坍缩，而由伯克霍夫定理，它的外部自始至终都是史瓦西几何。随恒星一起下落的观测者在$r_s$处会遇到什么，带电解的两个视界又意味着什么，需要在那里不失效的坐标才能回答：这是[[general-relativity/horizons]]的内容。坍缩的恒星还会自转，[[general-relativity/rotating-black-holes]]给出取代史瓦西度规的度规；对它没有与伯克霍夫定理相当的结论。观测方面的内容，包括脉冲星的质量和半径，见[[gravitation/stars]]和[[gravitation/black-holes]]。

::: summary
- $\dd s^2 = -e^{2\alpha}c^2\dd t^2 + e^{2\beta}\dd r^2 + r^2\dd\Omega^2$的爱因斯坦张量很简短，它的$00$分量只含$\beta$，而且是一个全导数。
- 真空中的解是史瓦西解。由伯克霍夫定理（$R_{0r} = 2\dot\beta/r$），即使源在运动，只要保持球对称，这一点仍然成立。真空的球形空腔是平直的。
- 恒星内部$e^{-2\beta} = 1 - 2Gm(r)/(c^2r)$，$m' = 4\pi r^2\rho$。质量$M = m(R)$小于各部分能量之和，差额就是束缚能，对中子星超过$10\%$。
- TOV方程有三个相对论修正，都使引力增强。压强是引力源之一。
- 均匀恒星的中心压强在$R = \tfrac98r_s$处发散。布赫达尔定理：密度不向外增大的静态流体恒星都有$M < 4Rc^2/9G$，表面红移小于$2$。
- 对任何物态方程，$M(\rho_c)$都有极大值：自由中子为$0.71\,M_\odot$，任何满足因果性的物质都不超过约$3\,M_\odot$。
- 电荷给出$f = 1 - r_s/r + r_Q^2/r^2$，有两个视界，当$Q = \sqrt{4\pi\varepsilon_0G}\,M$时合并。真实物体所带的电荷至多是它的$10^{-18}$左右。宇宙学常数给出$f = 1 - r_s/r - \Lambda r^2/3$。
:::

## 习题 {#exercises}

::: exercise 最小的中子星 {level=1 check="4.65"}
对$1.40\,M_\odot$的静态恒星，布赫达尔定理允许的最小半径是多少千米？
::: solution
$R > \tfrac98r_s$，其中$r_s = 1.40\times 2.9532\,\mathrm{km} = 4.1345\,\mathrm{km}$，所以$R > 4.65\,\mathrm{km}$。测得的半径约为$12\,\mathrm{km}$，是它的两倍多。
:::
:::

::: exercise 表面位于光环处的恒星的红移 {level=1 check="sqrt(3) - 1"}
一颗静态恒星的半径为$R = 3GM/c^2$。在远处接收到的来自其表面的光的红移$z$是多少？
::: solution
$r_s/R = \tfrac23$，所以$1 + z = (1 - \tfrac23)^{-1/2} = \sqrt3$，$z = \sqrt3 - 1 = 0.732$。它低于布赫达尔极限$2$，也低于满足因果性的物质的极限$0.85$，所以本章的界限并不排除这样的恒星。
:::
:::

::: exercise 极端黑洞 {level=1 check="1.71e21"}
求十个太阳质量（$M_\odot = 1.988\times 10^{30}\,\mathrm{kg}$）的极端赖斯纳–努德斯特伦黑洞所带的电荷，以库仑为单位。
::: solution
$$
Q = \sqrt{4\pi\varepsilon_0G}\,M = \sqrt{4\pi\times 8.8542\times 10^{-12}\times 6.6743\times 10^{-11}}\times 1.988\times 10^{31}\,\mathrm C = 1.71\times 10^{21}\,\mathrm C .
$$

在它的视界$r_+ = GM/c^2 = 14.8\,\mathrm{km}$处，电场为$Q/(4\pi\varepsilon_0r_+^2) = 7\times 10^{22}\,\mathrm{V/m}$。这远高于$1.3\times 10^{18}\,\mathrm{V/m}$，在后者的强度下真空就会大量产生正负电子对，所以这个黑洞会自行放电。
:::
:::

::: exercise 中心满足因果性的均匀恒星 {level=2 check="3/4"}
主导能量条件要求$p \leq \rho c^2$。处处满足这个条件的均匀密度恒星，致密度$r_s/R$最大是多少？
::: solution
压强在中心最大。在[[#eq-central-pressure]]中令$p_c = \rho c^2$，得$1 - Y_R = 3Y_R - 1$，所以$Y_R = \tfrac12$，

$$
\frac{r_s}{R} = 1 - Y_R^2 = \frac34 .
$$

质量的界限变成$M \leq 3Rc^2/8G$，红移为$z \leq 1/Y_R - 1 = 1$。
:::
:::

::: exercise 均匀恒星内部空间的形状 {level=2}
证明均匀密度恒星内部$t = \text{常量}$的空间几何是三维球面的一部分，并求该球面的半径。对$M = 1.40\,M_\odot$、$R = 12.0\,\mathrm{km}$，用尺去量，表面离中心有多远？
::: solution
由$2Gm/(c^2r) = r^2/\mathcal R^2$和$\mathcal R^2 = R^3/r_s = 3c^2/(8\pi G\rho)$，空间度规为

$$
\frac{\dd r^2}{1 - r^2/\mathcal R^2} + r^2\dd\Omega^2 = \mathcal R^2\bigl(\dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr), \qquad r = \mathcal R\sin\chi,
$$

这是半径为$\mathcal R$的三维球面的度规，$\chi$是从极点量起的角。恒星是球冠$\chi \leq \chi_R$，$\sin\chi_R = R/\mathcal R = \sqrt{r_s/R}$。在布赫达尔极限处$\chi_R = 70.5^\circ$，所以恒星从不会占满半个球面。

对给定的数值，$\mathcal R = 12.0\,\mathrm{km}/\sqrt{0.3445} = 20.4\,\mathrm{km}$，$\chi_R = 0.627$。从中心到表面的距离为$\mathcal R\chi_R = 12.8\,\mathrm{km}$，而周长与平面上半径为$12.0\,\mathrm{km}$的圆相同。
:::
:::

::: exercise 没有特征尺度的恒星 {level=2 check="3/7"}
设$p = w\rho c^2$，$w > 0$为常量。寻找TOV方程的形如$\rho = a/r^2$的解，把$2Gm/(c^2r)$表示为$w$的函数，并给出$w = \tfrac13$（极端相对论性粒子的极限）时的值。
::: hint
$m/r$和$4\pi r^2p/c^2$都是常量。
:::
::: solution
$m = 4\pi ar$，$4\pi r^3p/c^2 = 4\pi wa\,r$。令$\sigma = 2Gm/(c^2r) = 8\pi Ga/c^2$。[[#eq-tov]]的左边为$-2wac^2/r^3$，右边为

$$
-\frac{G(1 + w)(a/r^2)\,4\pi a(1 + w)r}{r^2(1 - \sigma)} = -\frac{ac^2}{r^3}\,\frac{(1 + w)^2\sigma}{2(1 - \sigma)} .
$$

所以$4w(1 - \sigma) = (1 + w)^2\sigma$，

$$
\sigma = \frac{4w}{4w + (1 + w)^2} = \frac{4w}{1 + 6w + w^2} .
$$

$w = \tfrac13$时，$\sigma = \frac{4/3}{28/9} = \frac37$。这个解的密度在中心发散，但当中心密度趋于无穷时，中子星模型的核心正是趋近于这个极限。因此它们的质量和半径趋于确定的值，而不是继续增大。
:::
:::

::: exercise 有Λ的宇宙中最大的黑洞 {level=2 check="2.16e22"}
设$\Lambda > 0$，对哪些质量，函数[[#eq-kottler]]存在视界？对$\Lambda = 1.09\times 10^{-52}\,\mathrm{m^{-2}}$，求最大的质量，以$M_\odot$为单位。
::: solution
$f = 0$即$r - \Lambda r^3/3 = r_s$。对$r > 0$，左边从$0$上升，在$r = \Lambda^{-1/2}$处达到最大值$\tfrac23\Lambda^{-1/2}$，然后下降。所以当$r_s < \tfrac23\Lambda^{-1/2}$时有两个视界，$r_s$更大时没有视界。极限质量为

$$
M = \frac{c^2}{3G\sqrt\Lambda} = \frac{(2.998\times 10^{8})^2}{3\times 1.327\times 10^{20}\times 1.044\times 10^{-26}}\,M_\odot = 2.16\times 10^{22}\,M_\odot .
$$

这时两个视界在$r = \Lambda^{-1/2}$即一百亿光年处重合。已知最重的黑洞约为$10^{10}$至$10^{11}M_\odot$，远没有这种危险。
:::
:::

::: exercise 标度关系与最大质量 {level=2 check="4.07" #exr-scaling}
设物态方程的形式为$p = \rho_0c^2F(\rho/\rho_0)$，其中$F$是固定的函数，$\rho_0$是唯一的密度标度。证明$M_{\max} \propto \rho_0^{-1/2}$，并且极大处的致密度与$\rho_0$无关。然后用[[#eq-causal-mass]]求：如果硬物质从核密度$\rho_0 = 2.7\times 10^{17}\,\mathrm{kg/m^3}$开始，$M_{\max}$是多少个太阳质量？
::: solution
用$\rho = \rho_0\tilde\rho$、$p = \rho_0c^2\tilde p$、$r = \ell\tilde r$和$m = \rho_0\ell^3\tilde m$定义无量纲变量，其中$\ell = c/\sqrt{G\rho_0}$。则$Gm/(c^2r) = (G\rho_0\ell^2/c^2)\,\tilde m/\tilde r = \tilde m/\tilde r$，[[#eq-tov]]和[[#eq-mass-function]]变成

$$
\deriv{\tilde p}{\tilde r} = -\frac{(\tilde\rho + \tilde p)(\tilde m + 4\pi\tilde r^3\tilde p)}{\tilde r^2(1 - 2\tilde m/\tilde r)}, \qquad \deriv{\tilde m}{\tilde r} = 4\pi\tilde r^2\tilde\rho, \qquad \tilde p = F(\tilde\rho),
$$

其中不再含有任何常量。$\tilde M$对所有中心密度取的最大值是一个纯数，在确定的$\tilde M/\tilde R = GM/(c^2R)$处达到。换回普通单位，

$$
M_{\max} = \rho_0\ell^3\tilde M_{\max} = \frac{c^3}{G^{3/2}\rho_0^{1/2}}\,\tilde M_{\max} \propto \rho_0^{-1/2}.
$$

把$\rho_0$从$5.4$减半到$2.7\times 10^{17}\,\mathrm{kg/m^3}$，质量就乘以$\sqrt2$：$2.88\times 1.414 = 4.07$个太阳质量。物态方程已知的部分越多，上限就越低。
:::
:::

::: exercise 有宇宙学常数的伯克霍夫定理 {level=3}
证明：$R_{\mu\nu} = \Lambda g_{\mu\nu}$的每个球对称解，只要$r$的梯度既不为零也不类光，就是科特勒度规[[#eq-kottler]]。再证明：与$\Lambda = 0$的情形不同，存在$r$为常量的解。
::: hint
仿照[[#thm-birkhoff]]的证明。对最后一部分，可以利用$r$为常量时$R_{\theta\theta} = 1$。
:::
::: solution
坐标的选择没有用到场方程，所以仍有$\dd s^2 = -e^{2\alpha}c^2\dd t^2 + e^{2\beta}\dd r^2 + r^2\dd\Omega^2$，其中$\alpha, \beta$是$t$和$r$的函数，或者是把两个符号反过来的同样形式。因为$g_{0r} = 0$，$0r$方程仍然是$2\dot\beta/r = 0$，所以$\beta = \beta(r)$。其他含时间导数的项都含有$\dot\beta$，因而为零。

混合分量满足$R^0{}_0 = R^r{}_r = \Lambda$，所以它们之差为零，$\alpha' + \beta' = 0$。取新的$t$，得$\alpha = -\beta$。角向方程为$R_{\theta\theta} = \Lambda r^2$：

$$
1 - \bigl(re^{-2\beta}\bigr)' = \Lambda r^2 \quad\Longrightarrow\quad re^{-2\beta} = r - r_s - \frac{\Lambda r^3}{3},
$$

这就是[[#eq-kottler]]。还需检验$R^0{}_0 = \Lambda$。令$f = e^{2\alpha} = e^{-2\beta}$，[[#eq-ricci-static]]给出$R^0{}_0 = -\tfrac12f'' - f'/r$。和前面一样，$-r_s/r$一项没有贡献，而$-\Lambda r^2/3$贡献$\tfrac13\Lambda + \tfrac23\Lambda = \Lambda$。

如果$r$为常量，角向方程化为$1 = \Lambda r^2$。对$\Lambda \leq 0$这不可能成立。对$\Lambda > 0$，解为$r = \Lambda^{-1/2}$，这正是质量取最大可能值时[[#eq-kottler]]的两个视界合并处的半径。这时另外两维具有常曲率$\Lambda$。这就是Nariai解：大小固定的球面与二维德西特空间的乘积。
:::
:::

::: exercise 质量在哪里？ {level=3 #exr-tolman}
对静态恒星证明**托尔曼公式**

$$
M = \int_0^R4\pi r^2\Bigl(\rho + \frac{3p}{c^2}\Bigr)e^{\alpha + \beta}\,\dd r,
$$

并解释它为什么能与$M = \int4\pi r^2\rho\,\dd r$一致。
::: hint
证明$R^0{}_0 = -\dfrac{1}{r^2e^{\alpha + \beta}}\dfrac{\dd}{\dd r}\bigl(r^2e^{\alpha - \beta}\alpha'\bigr)$，并利用迹反转的场方程。
:::
::: solution
求导：

$$
\frac{\dd}{\dd r}\bigl(r^2e^{\alpha-\beta}\alpha'\bigr) = r^2e^{\alpha-\beta}\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' + \frac{2\alpha'}{r}\Bigr].
$$

除以$-r^2e^{\alpha+\beta}$，就是[[#eq-ricci-static]]的$R^0{}_0$。迹反转方程给出

$$
R^0{}_0 = \frac{8\pi G}{c^4}\Bigl(T^0{}_0 - \tfrac12T\Bigr) = \frac{8\pi G}{c^4}\Bigl(-\rho c^2 - \tfrac12(3p - \rho c^2)\Bigr) = -\frac{4\pi G}{c^2}\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$

令两者相等，并从$0$积分到$R$，

$$
\frac{4\pi G}{c^2}\int_0^R\Bigl(\rho + \frac{3p}{c^2}\Bigr)r^2e^{\alpha+\beta}\,\dd r = \bigl[r^2e^{\alpha-\beta}\alpha'\bigr]_{r=R} .
$$

因为内部是正则的，下限没有贡献。在表面，外部解有$e^{2\alpha} = e^{-2\beta} = f$和$\alpha' = f'/2f = r_s/(2R^2f)$，所以方括号等于$R^2f\cdot r_s/(2R^2f) = r_s/2 = GM/c^2$。公式得证。

在托尔曼公式中，恒星的每一小块都以固有体积$4\pi r^2e^{\beta}\dd r$加权，并乘以红移因子$e^{\alpha}$，后者使它的能量从远处看来减小。压强也计为引力源，如同[[general-relativity/einstein-equation#eq-active-mass]]。体积较大和压强带来的增加，恰好补偿了红移造成的减少。对[[#ex-binding]]的均匀恒星，经红移修正的能量为$0.87\,Mc^2$，压强提供其余的$0.13\,Mc^2$。对这颗恒星，两个被积函数甚至在每个$r$处都相等，因为[[#eq-uniform]]和[[#eq-uniform-alpha]]给出$(\rho + 3p/c^2)e^{\alpha} = \rho Y$，而$e^{\beta} = 1/Y$。对其他任何恒星，它们是$r$的不同函数，只有总和相等，所以两个公式都不能告诉我们质量在哪里：引力能无法定域。
:::
:::
