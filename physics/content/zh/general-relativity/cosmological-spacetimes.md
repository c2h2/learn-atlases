把射电天线对准一个红移为$3$的星系，向它发一条消息。按今天的距离，这个星系在$210$亿光年之外，中间没有任何遮挡。消息以光速行进，永远不会被吸收，但它永远到不了。给那个星系写信的最后机会在$39$亿年前就已过去，尽管今晚我们用望远镜仍然把它看得清清楚楚。

一个以光速运动、时间不受限制的信号，怎么会走不完一段有限的距离？答案在于膨胀时空的因果结构。过去的方向上也有与此对应的事：朝两个相反的方向看微波背景，看到的是两个区域，按照热大爆炸的标准图像，它们从未交换过信号，温度却相同，只差几个$10^5$分之一。这两件事，前一件是预言，后一件是疑难；对这个疑难，目前最好的解释是，极早期的宇宙曾以遥远未来那样的方式膨胀。

[[gravitation/cosmology]]一章写出了均匀宇宙的度规，用牛顿式的论证得到弗里德曼方程，并用它计算了年龄和距离。本章从[[general-relativity/einstein-equation]]出发推导这两者，再考察这些时空作为整体是什么样子。尺度因子$a(t)$无量纲，今天$a = 1$；$k$的单位是$\mathrm{m^{-2}}$；$H = \dot a/a$；字母上的点表示$\dd/\dd t$。数值计算采用[[gravitation/cosmology#eq-planck|Planck 2018参数]]：$H_0 = 67.4\,\mathrm{km\,s^{-1}\,Mpc^{-1}}$，$\Omega_{m,0} = 0.315$，$\Omega_{r,0} = 9.2\times 10^{-5}$，以及使宇宙平坦的宇宙学常数$\Omega_{\Lambda,0} = 0.685$。

## 对称性允许的度规 {#symmetry}

在几亿秒差距的尺度上取平均，对随物质一起运动的观测者来说，宇宙在各个方向上看起来都一样。如果我们的位置并不特殊，那么每一个这样的观测者看到的都相同。现在把这句话变成对度规的条件。

::: definition 空间各向同性 {#def-isotropic}
如果时空被一族四维速度为$u^\mu$的世界线（**共动观测者**）充满，并且在每个事件处，与$u^\mu$正交的空间的任何转动都是时空的对称性，就称这个时空是**空间各向同性**的。这时，由几何或物质都构造不出与$u^\mu$正交的矢量，也构造不出任何一种特殊的轴。
:::

::: theorem 弗里德曼–勒梅特–罗伯逊–沃克度规 {#thm-flrw}
在空间各向同性的时空中，局部存在坐标，使

$$
\dd s^2 = -c^2\,\dd t^2 + a(t)^2\,\tilde\gamma_{ij}\,\dd x^i\,\dd x^j, \qquad \tilde\gamma_{ij}\,\dd x^i\,\dd x^j = \frac{\dd r^2}{1 - kr^2} + r^2\bigl(\dd\theta^2 + \sin^2\theta\,\dd\phi^2\bigr),
$$ {#eq-flrw}

其中$k$为常数。共动观测者的$r, \theta, \phi$固定，$t$是他们的固有时。
:::

::: proof
**第一步：观测者的运动彼此相同。**加速度$u^\nu\nabla_\nu u^\mu$与$u^\mu$正交，所以必为零：观测者自由下落。$\nabla_\nu u_\mu$的其余部分作用在与$u^\mu$正交的空间中。它的反对称部分等价于这个空间中的一个矢量，即邻近观测者的转动轴，所以为零。它的对称无迹部分会有主轴，所以也为零。剩下的只有迹，

$$
\nabla_\nu u_\mu = H\Bigl(g_{\mu\nu} + \frac{u_\mu u_\nu}{c^2}\Bigr), \qquad \nabla_\mu u^\mu = 3H .
$$ {#eq-congruence}

**第二步：共同的时间。**右端是对称的，所以$\partial_\nu u_\mu = \partial_\mu u_\nu$，局部有$u_\mu = -c^2\partial_\mu t$，$t$为某个函数。沿每条世界线$u^\mu\partial_\mu t = -u^\mu u_\mu/c^2 = 1$，所以$t$就是固有时。用三个数$x^i$标记每条世界线。在坐标$(t, x^i)$中，矢量$u^\mu$就是$\partial_t$，因此$g_{tt} = -c^2$，$g_{ti} = u_i = -c^2\partial_it = 0$：

$$
\dd s^2 = -c^2\dd t^2 + \gamma_{ij}(t, x)\,\dd x^i\,\dd x^j .
$$

**第三步：共同的膨胀。**在这组坐标中$\nabla_iu_j = -\Gamma^t{}_{ij}u_t = c^2\Gamma^t{}_{ij} = \tfrac12\partial_t\gamma_{ij}$，所以[[#eq-congruence]]给出$\partial_t\gamma_{ij} = 2H\gamma_{ij}$。$H$在等$t$切片内的梯度会是一个特殊的矢量，所以$H$只依赖$t$。积分得$\gamma_{ij} = a(t)^2\,\tilde\gamma_{ij}(x)$，其中$\dot a/a = H$。

**第四步：常曲率。**在三维空间中，一对反对称指标等价于一个矢量指标，所以$\tilde\gamma_{ij}$的黎曼张量等价于一个对称矩阵$M_{mn}$。由各向同性，这个矩阵没有特殊的轴，只能是单位矩阵的倍数，这就是说

$$
\tilde R_{ijkl} = k\,(\tilde\gamma_{ik}\tilde\gamma_{jl} - \tilde\gamma_{il}\tilde\gamma_{jk}), \qquad \tilde R_{ij} = 2k\,\tilde\gamma_{ij} .
$$

$k$的梯度又会是一个特殊的矢量，所以$k$是常数。这正是最大对称的形式[[general-relativity/curvature#eq-max-symmetric]]。

**第五步：切片上的坐标。**关于原点的各向同性允许取$\tilde\gamma = B(r)\,\dd r^2 + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$，其中$4\pi r^2$是球面的面积。这个度规的里奇张量有

$$
\tilde R_{rr} = \frac{B'}{rB}, \qquad \tilde R_{\theta\theta} = 1 - \frac1B + \frac{rB'}{2B^2} .
$$

方程$\tilde R_{rr} = 2kB$给出$(1/B)' = -2kr$，所以$1/B = C - kr^2$。方程$\tilde R_{\theta\theta} = 2kr^2$化为$1 - C + 2kr^2 = 2kr^2$，所以$C = 1$。
:::

关于每一点的各向同性，顺带就给出了均匀性：$H$和$k$在一个切片上处处相同。对下文来说，固有径向距离是更好的坐标。令$\dd\chi = \dd r/\sqrt{1 - kr^2}$，

$$
\tilde\gamma = \dd\chi^2 + S_k(\chi)^2\bigl(\dd\theta^2 + \sin^2\theta\,\dd\phi^2\bigr), \qquad S_k(\chi) = \begin{cases} \sin(\sqrt k\,\chi)/\sqrt k & k > 0\\ \chi & k = 0\\ \sinh(\sqrt{-k}\,\chi)/\sqrt{-k} & k < 0 .\end{cases}
$$ {#eq-chi}

$k > 0$时，这是半径为$a/\sqrt k$的三维球面，有限而无边，坐标$r$只覆盖它的一半。$k = 0$时是欧几里得空间，$k < 0$时是双曲空间。这个定理是局部的：$k = 0$的空间仍然可以是有限的，例如环面，而这样的宇宙在一切局部测量中都是各向同性的。

::: warning 空间的弯曲与时空的弯曲
“宇宙是平坦的”是指$k = 0$，即等$t$的三维切片是欧几里得的。时空仍然是弯曲的，因为它的曲率中还含有$\dot a$和$\ddot a$。反过来，平直时空也可以有弯曲的切片：取$a = ct\sqrt{-k}$、$k < 0$，[[#eq-flrw]]就是闵可夫斯基空间中一个光锥的内部，由同一时刻从同一点出发的一群观测者看来的样子。
:::

## 均匀宇宙的爱因斯坦方程 {#dynamics}

取$x^0 = ct$，[[#eq-flrw]]的克里斯托费尔符号为

$$
\Gamma^0{}_{ij} = \frac{a\dot a}{c}\,\tilde\gamma_{ij}, \qquad \Gamma^i{}_{0j} = \frac{\dot a}{ca}\,\delta^i_j, \qquad \Gamma^i{}_{jk} = \tilde\Gamma^i{}_{jk},
$$ {#eq-flrw-gamma}

带波浪号的量属于$\tilde\gamma_{ij}$。特别地，$\Gamma^\mu{}_{00} = 0$，这说明在这组坐标中静止的观测者处于自由下落。对里奇张量，先算

$$
R^i{}_{0j0} = -\partial_0\Gamma^i{}_{j0} - \Gamma^i{}_{0k}\Gamma^k{}_{j0} = -\frac{1}{c^2}\bigl(\dot H + H^2\bigr)\delta^i_j = -\frac{\ddot a}{c^2a}\,\delta^i_j ,
$$

它的迹就是$R_{00}$。对空间分量，把带时间指标的项集中起来，其余的归于切片本身：

$$
R_{ij} = \partial_0\Gamma^0{}_{ij} + \Gamma^k{}_{k0}\Gamma^0{}_{ij} - 2\,\Gamma^0{}_{ik}\Gamma^k{}_{0j} + \tilde R_{ij} = \Bigl[\frac{(a\ddot a + \dot a^2) + 3\dot a^2 - 2\dot a^2}{c^2} + 2k\Bigr]\tilde\gamma_{ij} .
$$

所以

$$
R_{00} = -\frac{3}{c^2}\,\frac{\ddot a}{a}, \qquad R_{ij} = \frac{1}{c^2}\Bigl(\frac{\ddot a}{a} + 2H^2 + \frac{2kc^2}{a^2}\Bigr)g_{ij}, \qquad R = \frac{6}{c^2}\Bigl(\frac{\ddot a}{a} + H^2 + \frac{kc^2}{a^2}\Bigr).
$$ {#eq-flrw-ricci}

各向同性对物质也有限制。$T_{0i}$会是一个特殊的矢量，$T_{ij}$只能是$g_{ij}$的倍数，所以不论物质由什么组成，$T_{\mu\nu}$都是静止理想流体的形式[[general-relativity/einstein-equation#eq-perfect-fluid]]：$T_{00} = \rho c^2$，$T_{ij} = p\,g_{ij}$。

::: theorem 弗里德曼方程 {#thm-friedmann}
空间各向同性的宇宙满足带宇宙学常数的爱因斯坦方程[[general-relativity/einstein-equation#eq-lambda]]，当且仅当

$$
H^2 = \frac{8\pi G}{3}\,\rho - \frac{kc^2}{a^2} + \frac{\Lambda c^2}{3}
$$ {#eq-friedmann}

并且

$$
\frac{\ddot a}{a} = -\frac{4\pi G}{3}\Bigl(\rho + \frac{3p}{c^2}\Bigr) + \frac{\Lambda c^2}{3} .
$$ {#eq-acceleration}

由它们可以推出**流体方程**

$$
\dot\rho = -3H\Bigl(\rho + \frac{p}{c^2}\Bigr).
$$ {#eq-fluid}
:::

::: proof
由[[#eq-flrw-ricci]]，$G_{00} = R_{00} + \tfrac12R = \frac{3}{c^2}(H^2 + kc^2/a^2)$：二阶导数相消，约束方程必定如此。$00$分量$G_{00} - \Lambda = \frac{8\pi G}{c^4}\rho c^2$就是[[#eq-friedmann]]。第二个方程用迹反转的形式$R_{\mu\nu} = \frac{8\pi G}{c^4}(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}) + \Lambda g_{\mu\nu}$。由$T = -\rho c^2 + 3p$，它的$00$分量是

$$
-\frac{3}{c^2}\,\frac{\ddot a}{a} = \frac{4\pi G}{c^4}\bigl(\rho c^2 + 3p\bigr) - \Lambda .
$$

由各向同性，$ij$分量归结为一个方程。它是上面两个方程的组合，因为$g^{ij}R_{ij} = 2G_{00} - R_{00}$。流体方程就是能量守恒[[general-relativity/einstein-equation#eq-conservation]]。用[[#eq-flrw-gamma]]，

$$
0 = \nabla_\mu T^{\mu0} = \partial_0(\rho c^2) + \Gamma^i{}_{i0}\,\rho c^2 + \Gamma^0{}_{ij}T^{ij} = \frac1c\bigl(\dot\rho c^2 + 3H\rho c^2 + 3Hp\bigr).
$$
:::

只要$\dot a \neq 0$，三个方程中任意两个就推出第三个；若推出的是[[#eq-friedmann]]，则还差一个积分常数。对静态宇宙，这个条件不可忽视：单凭[[#eq-friedmann]]和[[#eq-fluid]]，得不出$\ddot a = 0$。

::: remark 牛顿论证做对了什么
[[gravitation/cosmology]]中的[[gravitation/cosmology#thm-friedmann|牛顿推导]]由一团物质球的能量得到了[[#eq-friedmann]]。它行得通，是因为小球可以用牛顿理论描述，而由均匀性，每个球都服从与小球相同的方程。有三点是它力所不及的：能量常数就是空间的曲率；密度包括一切形式的能量；压强也产生引力，其权重是任何牛顿论证都给不出的。
:::

::: example 爱因斯坦的静态宇宙 {#ex-static}
1917年，爱因斯坦寻找一个既不膨胀也不收缩的尘埃宇宙。用$\rho$表示$\Lambda$和空间的半径，并对今天物质的平均密度$2.69\times 10^{-27}\,\mathrm{kg/m^3}$求出数值。这个解稳定吗？
::: solution
取$p = 0$，由[[#eq-acceleration]]，$\ddot a = 0$要求$\Lambda c^2 = 4\pi G\rho$。再在[[#eq-friedmann]]中取$H = 0$，得$kc^2/a^2 = \tfrac{8\pi G}{3}\rho + \tfrac{4\pi G}{3}\rho = 4\pi G\rho$。所以$k/a^2 = \Lambda$：空间是半径为$\Lambda^{-1/2}$的三维球面。数值上

$$
\Lambda = \frac{4\pi G\rho}{c^2} = 2.51\times 10^{-53}\,\mathrm{m^{-2}}, \qquad \Lambda^{-1/2} = 2.0\times 10^{26}\,\mathrm{m} = 210\ \text{亿光年}.
$$

现在令$a = 1 + \delta$，$\delta \ll 1$，以静态值归一化。尘埃的密度按$\rho(1 - 3\delta)$变稀，[[#eq-acceleration]]变为

$$
\ddot\delta = -\frac{4\pi G\rho}{3}(1 - 3\delta) + \frac{\Lambda c^2}{3} = 4\pi G\rho\,\delta = \Lambda c^2\,\delta .
$$

解按$\exp(\sqrt\Lambda\,ct)$增长，每$210$亿年增大$e$倍。稍大一点的宇宙会永远膨胀，稍小一点的会坍缩。爱丁顿在1930年指出了这一点，那时观测已经表明宇宙在膨胀。
:::
:::

::: widget expansion
Om: 0.31
OL: 0.69
Or: 0
caption: [[#eq-friedmann]]的解，画成膨胀史$a(t)$，可调的是今天的各项密度。从接近我们宇宙的情形开始，取$\Omega_\Lambda = 0$，并把$\Omega_m$增大到$1$以上（或在密度平面上拖动那个点）：曲线回头，宇宙以坍缩告终。若改为增大$\Omega_\Lambda$，结局总是指数增长。$\Omega_\Lambda$足够大时，连过去也变了：曲线不再从$a = 0$出发，而是来自先收缩再反弹的过程。在这个区域的边界上，过去趋近于[[#ex-static]]的静态宇宙。
:::

## 宇宙有开端吗？ {#singularity}

设$\Lambda = 0$且$\rho + 3p/c^2 \geq 0$，则$\ddot a \leq 0$，$a(t)$的图像位于它在当前时刻的切线下方。切线在$1/H_0$之前到达零，所以$a$到达零的时刻比这更近；由[[#eq-fluid]]，只要有任何物质，那里的密度就是无穷大。也许可以指望，这只是完美对称性造成的假象：在不均匀的宇宙中，物质在过去会彼此错过，正如把一群台球的运动倒放，它们未必会撞到同一点上。霍金证明了事情并非如此。

用到的工具是瑞乔杜里方程[[general-relativity/horizons#eq-raychaudhuri]]的类时形式。取一族自由下落的观测者，其世界线与切片$\Sigma$正交，$B_{\mu\nu} = \nabla_\nu u_\mu$对称，膨胀为$\theta = \nabla_\mu u^\mu$。对易子[[general-relativity/curvature#eq-commutator]]给出$u^\nu\nabla_\nu\nabla_\mu u^\mu = u^\nu\nabla_\mu\nabla_\nu u^\mu - R_{\mu\nu}u^\mu u^\nu$；因为$u^\nu\nabla_\nu u^\mu = 0$，第一项等于$-B_{\mu\nu}B^{\mu\nu}$。迹为$\theta$的$3\times3$对称矩阵满足$B_{\mu\nu}B^{\mu\nu} \geq \tfrac13\theta^2$，所以

$$
\deriv{\theta}{\tau} = -B_{\mu\nu}B^{\mu\nu} - R_{\mu\nu}u^\mu u^\nu \leq -\tfrac13\theta^2 \qquad\text{当}\  R_{\mu\nu}u^\mu u^\nu \geq 0 .
$$ {#eq-timelike-raychaudhuri}

由爱因斯坦方程，要求右边的条件对一切类时矢量成立，就是强能量条件（[[general-relativity/einstein-equation#def-energy-conditions]]）。对流体，它就是$\rho + 3p/c^2 \geq 0$且$\rho + p/c^2 \geq 0$。

::: theorem 霍金奇点定理 {#thm-hawking}
设时空是全局双曲的，且对一切类时矢量$t^\mu$有$R_{\mu\nu}t^\mu t^\nu \geq 0$。若在某个柯西面$\Sigma$上，与它正交的观测者处处满足$\theta \geq \theta_0 > 0$，则从$\Sigma$出发、指向过去的任何类时曲线，其固有时都不超过$3/\theta_0$。
:::

::: proof
（概要；完整证明见Wald（1984）§9.5。）由[[#eq-timelike-raychaudhuri]]，$\dd(1/\theta)/\dd\tau \geq \tfrac13$。朝过去方向，$1/\theta$从至多$1/\theta_0$在固有时$3/\theta_0$之内降到零，邻近的测地线在那里交于一个焦点。越过焦点之后，测地线就不再是回到$\Sigma$的最长曲线。但在全局双曲时空中，$\Sigma$过去的每个事件$q$都有一条最长的类时曲线与$\Sigma$相连，而它必须是与$\Sigma$正交、不含焦点的测地线。所以没有事件位于比$3/\theta_0$更早的地方。
:::

这里没有假设任何对称性，只要求在一个切片上处处膨胀。对均匀宇宙$\theta = 3H$，上限是$1/H_0 = 145$亿年。定理说的是世界线会终止，而没有说那里发生了什么。它也指明了自己的出路：一段$\rho + 3p/c^2 < 0$的时期。今天的宇宙就处在这样的时期，但它在$z = 0.63$时才开始，对过去没有帮助。极早期的这样一段时期则是另一回事，见[[#inflation]]。

## 自由运动的粒子 {#motion}

遥远星系的光发生红移，自由运动的物质慢下来，这两件事都来自度规的同一个性质。用$\dd\eta = \dd t/a(t)$定义**共形时间**。于是

$$
\dd s^2 = a(\eta)^2\bigl[-c^2\dd\eta^2 + \dd\chi^2 + S_k(\chi)^2\,\dd\Omega^2\bigr],
$$ {#eq-conformal}

即一个依赖时间的因子乘以一个静态度规。对方括号中的度规，$\partial_\eta$是基林矢量。对整个度规则不是，因为$\partial_\eta g_{\mu\nu} = 2(a'/a)g_{\mu\nu}$，其中$a' = \dd a/\dd\eta$。写成协变形式，

$$
\nabla_\mu K_\nu + \nabla_\nu K_\mu = 2\psi\,g_{\mu\nu}, \qquad K = \partial_\eta, \quad \psi = a'/a .
$$ {#eq-conformal-killing}

具有这种性质的矢量场称为**共形基林矢量**。对光来说，它与基林矢量同样好用。

::: proposition 膨胀宇宙中的动量 {#prop-redshift}
(a) 共动观测者测得的光子能量按$1/a$减小，所以$1 + z = a_{\mathrm{rec}}/a_{\mathrm{em}}$。(b) 共动观测者测得的自由有质量粒子的动量，也按$1/a$减小。
:::

::: proof
(a) 沿以仿射参数表示、切矢量为$p^\mu$的类光测地线，

$$
\deriv{}{\lambda}(K_\mu p^\mu) = p^\mu p^\nu\nabla_\nu K_\mu = \psi\,g_{\mu\nu}p^\mu p^\nu = 0 .
$$

而$\partial_\eta = a\,\partial_t$，所以$K^\mu = a\,u^\mu$，守恒量为$-K_\mu p^\mu = a\,(-u_\mu p^\mu) = aE$。

(b) 把原点取在粒子的路径上。由各向同性，此后它沿径向运动。分量$p_\chi$沿测地线的变化率为$\dd p_\chi/\dd\lambda = \tfrac12(\partial_\chi g_{\alpha\beta})p^\alpha p^\beta$，而依赖$\chi$的度规分量只有$g_{\theta\theta}$和$g_{\phi\phi}$，它们乘的是$p^\theta = p^\phi = 0$。所以$p_\chi = a^2p^\chi$为常量。共动观测者测得的动量是$\sqrt{g_{\chi\chi}}\,p^\chi = p_\chi/a$。
:::

对光子，(b)已经包含了(a)。它还表明，并没有什么东西在拖慢粒子。粒子始终作惯性运动，只是不断来到这样的观测者中间：他们正在远离粒子的出发点，运动方向与粒子相同。

::: example 遗迹中微子何时慢下来？ {#ex-neutrino}
宇宙中微子在退耦时是相对论性的，今天的动量分布对应于$T_\nu = 1.945\,\mathrm{K}$，平均动量为$3.15\,k_BT_\nu/c$。对质量为$0.05\,\mathrm{eV}/c^2$的一种中微子，求今天的典型速率，以及它不再是相对论性粒子（$p = mc$）时的红移。
::: solution
今天$k_BT_\nu = 1.676\times 10^{-4}\,\mathrm{eV}$，所以$pc = 5.28\times 10^{-4}\,\mathrm{eV}$，约为$mc^2$的百分之一。速率为$v/c = pc/\sqrt{(pc)^2 + (mc^2)^2} = 0.0106$，即$3.2\times 10^3\,\mathrm{km/s}$。

由[[#prop-redshift]]，过去的动量大$1 + z$倍，所以$p = mc$发生在$1 + z = 0.05/(5.28\times 10^{-4}) = 95$。在此之前，这种中微子算作辐射，此后算作物质。它们仍然太快，星系留不住，因此不可能是星系中的暗物质。
:::
:::

## 视界 {#horizons}

在[[#eq-conformal]]中，因子$a^2$从$\dd s^2 = 0$中消去。不论$a(t)$怎样变化，在$\chi$与$c\eta$的平面上，径向光线都是$45^\circ$的直线。谁能给谁发信号，这类问题全都归结为一个问题：有多少共形时间可用？

::: definition 粒子视界与事件视界 {#def-horizons}
对宇宙时$t$的共动观测者，到粒子视界和事件视界的共动距离分别为

$$
\chi_{\mathrm p}(t) = c\int_0^t\frac{\dd t'}{a(t')}, \qquad \chi_{\mathrm e}(t) = c\int_t^\infty\frac{\dd t'}{a(t')} .
$$ {#eq-horizons}

自宇宙开端以来发出的信号，能到达她的，最远来自共动距离$\chi_{\mathrm p}$处。现在（$t$时刻）发出的信号，只要出发点在$\chi_{\mathrm e}$以内，将来总会到达她。乘以$a(t)$就得到固有距离。积分发散时，相应的视界不存在。
:::

::: proposition 哪些宇宙有视界 {#prop-which}
在只含一种流体的平坦宇宙中，设$p = w\rho c^2$，$w > -1$为常数。粒子视界存在当且仅当$w > -\tfrac13$，这时

$$
\chi_{\mathrm p} = \frac{2}{1 + 3w}\,\frac{c}{aH} .
$$

事件视界存在当且仅当$w < -\tfrac13$。
:::

::: proof
[[#eq-fluid]]给出$\rho \propto a^{-3(1+w)}$，因而$aH = H_1a^{-(1+3w)/2}$，$H_1$为常数。因为$\dd t/a = \dd a/(a^2H)$，

$$
\int\frac{c\,\dd t}{a} = \frac{c}{H_1}\int a^{(1+3w)/2}\,\frac{\dd a}{a} = \frac{2}{1 + 3w}\,\frac{c}{H_1}\,a^{(1+3w)/2} = \frac{2}{1 + 3w}\,\frac{c}{aH} .
$$

当$w > -\tfrac13$时，它在$a \to 0$时趋于零，在$a \to \infty$时无限增大；当$w < -\tfrac13$时情形相反。当$w = -\tfrac13$时，积分是对数的，在两端都发散。
:::

由[[#eq-acceleration]]，$w = -\tfrac13$也正是减速与加速的分界。减速的宇宙对我们隐藏它的过去，加速的宇宙则将隐藏它的未来。

::: warning 哈勃球不是视界
在距离$c/H$处，退行速度等于$c$。它反映的是一个变化率，而不是因果边界。有些星系在任何时候都位于我们的哈勃球之外，我们今天仍然收到它们的光：在物质时代，哈勃球的共动半径不断增大，追上了起初被膨胀带离我们的光。只有积分[[#eq-horizons]]才知道全部历史。
:::

::: example 还能到达谁？ {#ex-reach}
对Planck模型计算今天的两个视界。现在发出的消息还能到达多大红移的星系？要到达在$z = 3$处看到的星系，最后的机会是什么时候？
::: solution
用$a = 1/(1 + z)$和$\dd t/a = \dd a/(a^2H)$，数值计算得

$$
\chi_{\mathrm p} = \frac{c}{H_0}\int_0^1\frac{\dd a}{\sqrt{\Omega_{r,0} + \Omega_{m,0}a + \Omega_{\Lambda,0}a^4}} = 4448\,\mathrm{Mpc}\times 3.180 = 14.1\,\mathrm{Gpc},
$$

即$461$亿光年。同一个积分从$1$到$\infty$为$1.150$，所以$\chi_{\mathrm e} = 5.11\,\mathrm{Gpc}$，即$167$亿光年。共动距离$\chi(z)$在$z = 1.87$处等于这个值。红移更大的星系占我们所见体积的$95\%$，它们永远无法到达了。

$z = 3$处的星系，$\chi = 6.50\,\mathrm{Gpc}$，即$212$亿光年。当$\chi_{\mathrm e}(t) = 6.50\,\mathrm{Gpc}$时它正好在我们的事件视界上，那时$a = 0.746$，是$39$亿年前。这就回答了开头的问题：剩下的共形时间是有限的，只有$167$亿年，而每过一年共形时间，消息走过一光年的共动距离。我们还会继续看到这个星系，越来越红，越来越暗，看到的是它越过视界之前的样子。
:::
:::

::: widget plot
f: 14.507*sum(2*(k - 0.5)/100*10^x/100/sqrt(9.2e-5 + 0.315*((k - 0.5)/100)^2*10^x + 0.685*(((k - 0.5)/100)^2*10^x)^4), k, 1, 100); 62.81 - 14.507*sum(2*(k - 0.5)/100*10^x/100/sqrt(9.2e-5 + 0.315*((k - 0.5)/100)^2*10^x + 0.685*(((k - 0.5)/100)^2*10^x)^4), k, 1, 100); 14.507/(10^x*sqrt(9.2e-5*10^(-4*x) + 0.315*10^(-3*x) + 0.685))
x: -4, 1.5
y: 0, 66
labels: 粒子视界$\chi_{\mathrm p}$; 事件视界$\chi_{\mathrm e}$; 哈勃半径$c/aH$
caption: Planck模型中的共动距离（单位：十亿光年）随$\log_{10}a$的变化。今天是$x = 0$，可读出$46.1$、$16.7$和$14.5$。前两条曲线之和在任何时刻都是$62.8$，即这个宇宙的共形时间总量。只要膨胀在减速，哈勃半径就增大；它在$x = -0.21$处达到最大值$16.5$，加速从那里开始，此后它缩小。微波背景在$x = -3.04$处释放，那时粒子视界只有$0.9$。
:::

### 宇宙的彭罗斯图

$k = 0$时，[[#eq-conformal]]的方括号就是闵可夫斯基空间，所以平坦宇宙的彭罗斯图（[[general-relativity/horizons#def-penrose-diagram]]）是代表闵可夫斯基空间的那个三角形的一部分。是哪一部分，由$\eta$的取值范围决定。

| 平坦宇宙 | 共形时间 | 起始 | 终结 | 视界 |
|---|---|---|---|---|
| 物质与辐射 | $0 < \eta < \infty$ | 类空奇点 | 未来类光无穷远 | 粒子视界 |
| 物质、辐射与$\Lambda$ | $0 < \eta < 62.8\,\mathrm{Gyr}$ | 类空奇点 | 类空的未来无穷远 | 两者都有 |
| 只有$\Lambda$ | $-\infty < \eta < 0$ | 类光面，并非奇点 | 类空的未来无穷远 | 事件视界 |

大爆炸是一条水平线，而不是一个点。每个共动观测者从这条线上不同的位置出发，他们的过去光锥被这条线截断，起初互不重叠。若$\Lambda > 0$，无限的未来也是一条水平线：每个观测者终止于线上不同的点，而那一点的过去光锥就是她的事件视界。

::: quiz
一个宇宙只含辐射。随着时间推移，共动观测者会发现什么？
- [ ] 一个事件视界向她收紧。
- [x] 看得见的星系越来越多，而且现在发出的信号能够到达其中每一个。
- [ ] 不存在任何一种视界。
- [ ] 看得见的星系总是那些，因为共动距离不变。
::: solution
对$w = \tfrac13$，[[#prop-which]]给出粒子视界$\chi_{\mathrm p} = c/aH \propto a$，它无限增大，而事件视界不存在。宇宙中越来越多的部分进入视野。在我们自己的宇宙中，遥远的未来出现的将是第一种情形。
:::
:::

## 德西特空间 {#de-sitter}

随着物质变稀，$\Lambda > 0$的宇宙趋于真空。$G_{\mu\nu} + \Lambda g_{\mu\nu} = 0$的对称性最高的解，可以不用坐标来描述。在五维闵可夫斯基空间$\dd s^2 = -\dd X_0^2 + \dd X_1^2 + \dots + \dd X_4^2$中取双曲面

$$
-X_0^2 + X_1^2 + X_2^2 + X_3^2 + X_4^2 = \ell^2, \qquad \ell = \sqrt{\frac3\Lambda} .
$$ {#eq-de-sitter}

这就是**德西特空间**。五个坐标的洛伦兹变换把它映到自身，并能把它的任意一点移到任何另一点。这样的变换有十个独立的生成方向，与闵可夫斯基空间的对称性一样多，也是四维时空所能有的最大数目。因此曲率具有形式$R_{\mu\nu\rho\sigma} = K(g_{\mu\rho}g_{\nu\sigma} - g_{\mu\sigma}g_{\nu\rho})$，$K$为常数，并且$R_{\mu\nu} = 3Kg_{\mu\nu}$。含$\Lambda$的真空要求$R_{\mu\nu} = \Lambda g_{\mu\nu}$。下面会得到$K = 1/\ell^2$，从而$\Lambda = 3/\ell^2$。

在这同一个时空中，不同族的观测者看到的景象大不相同。

::: proposition 德西特空间的三种图像 {#prop-slicings}
在双曲面上，设$n_a$和$n_i$分别是四维和三维空间中的单位矢量。

1. $X_0 = \ell\sinh(ct/\ell)$，$X_a = \ell\cosh(ct/\ell)\,n_a$给出闭合形式

$$
\dd s^2 = -c^2\dd t^2 + \ell^2\cosh^2\frac{ct}{\ell}\,\bigl(\dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr);
$$ {#eq-ds-closed}

2. $X_0 + X_4 = \ell e^{ct/\ell}$，$X_i = e^{ct/\ell}x_i$给出平坦形式

$$
\dd s^2 = -c^2\dd t^2 + e^{2ct/\ell}\,\bigl(\dd x^2 + \dd y^2 + \dd z^2\bigr);
$$ {#eq-ds-flat}

3. $X_0 = \sqrt{\ell^2 - r^2}\sinh(ct/\ell)$，$X_4 = \sqrt{\ell^2 - r^2}\cosh(ct/\ell)$，$X_i = rn_i$给出静态形式

$$
\dd s^2 = -\Bigl(1 - \frac{r^2}{\ell^2}\Bigr)c^2\dd t^2 + \Bigl(1 - \frac{r^2}{\ell^2}\Bigr)^{-1}\dd r^2 + r^2\,\dd\Omega^2 .
$$ {#eq-ds-static}

三种情形中的时间$t$是不同的坐标。
:::

::: proof
第一种情形：$\dd X_0 = \cosh(ct/\ell)\,c\,\dd t$；因为$n_a\dd n_a = 0$，$\dd X_a\dd X_a = \sinh^2(ct/\ell)\,c^2\dd t^2 + \ell^2\cosh^2(ct/\ell)\,\dd n_a\dd n_a$。度规$\dd n_a\dd n_a$就是单位三维球面的度规。

第二种情形：令$s = ct/\ell$。约束条件写成$(X_4 + X_0)(X_4 - X_0) = \ell^2 - e^{2s}\mathbf x^2$，所以$X_4 - X_0 = \ell e^{-s} - e^s\mathbf x^2/\ell$。于是

$$
\dd X_4^2 - \dd X_0^2 = \dd(X_4 + X_0)\,\dd(X_4 - X_0) = -\ell^2\dd s^2 - e^{2s}\bigl(\mathbf x^2\dd s^2 + 2\,\mathbf x\cdot\dd\mathbf x\,\dd s\bigr),
$$

而$\dd X_i\dd X_i = e^{2s}(\dd\mathbf x^2 + 2\,\mathbf x\cdot\dd\mathbf x\,\dd s + \mathbf x^2\dd s^2)$。两者之和为$-\ell^2\dd s^2 + e^{2s}\dd\mathbf x^2$。

第三种情形：令$q = \sqrt{\ell^2 - r^2}$，则$\dd q = -r\,\dd r/q$。于是$\dd X_4^2 - \dd X_0^2 = \dd q^2 - q^2\dd s^2$，$\dd X_i\dd X_i = \dd r^2 + r^2\dd\Omega^2$，并且$\dd q^2 + \dd r^2 = \ell^2\dd r^2/(\ell^2 - r^2)$。
:::

在平坦形式中$a = e^{ct/\ell}$，所以$R^i{}_{0j0} = -(\ddot a/c^2a)\delta^i_j = -\delta^i_j/\ell^2$。最大对称的形式给出$K\delta^i_jg_{00} = -K\delta^i_j$。因此$K = 1/\ell^2$，与前面所说的一致。

可见同一个时空，既是一个先收缩、反弹再膨胀的闭宇宙，又是一个永远指数膨胀的平坦宇宙，还是一个根本不膨胀的空间。此外还有开放形式，$a \propto \sinh(ct/\ell)$。闭合、平坦和开放三种形式都满足$\rho = 0$的[[#eq-friedmann]]，分别对应$k > 0$、$k = 0$和$k < 0$。没有物质，就没有谁的运动是特殊的，“膨胀”是所选观测者的性质。

平坦形式只覆盖双曲面的一半，$X_0 + X_4 > 0$；静态形式只覆盖四分之一，$X_4 > \abs{X_0}$。为了看清它们怎样拼在一起，在[[#eq-ds-closed]]中用$\cosh(ct/\ell) = 1/\cos T$定义$T$。于是

$$
\dd s^2 = \frac{\ell^2}{\cos^2T}\bigl(-\dd T^2 + \dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr), \qquad -\tfrac\pi2 < T < \tfrac\pi2, \quad 0 \leq \chi \leq \pi .
$$ {#eq-ds-conformal}

彭罗斯图是一个正方形。

::: widget plot
f: acos(min(1, sin(x)/r) + 2*heaviside(sin(x) - 1.02*r) + 2*heaviside(x - pi/2)) + 0*sqrt(x*(pi - x)); atan(exp(s)) - asin(cos(x)/sqrt(1 + exp(2*s))) + 0*sqrt(x*(pi - x)); x - pi/2 + 0*sqrt(x*(pi - x)); pi/2 - x + 0*sqrt(x*(pi - x)); -acos(min(1, sin(x)/r) + 2*heaviside(sin(x) - 1.02*r) + 2*heaviside(x - pi/2)) + 0*sqrt(x*(pi - x))
x: 0, pi
y: -pi/2, pi/2
equal: true
piticks: true
sliders: s=0:-3:3:0.1; r=0.6:0.1:0.95:0.05
labels: $r$处的静止观测者; $t = s\ell/c$的平坦切片; 过去视界; 未来视界
caption: 德西特空间的彭罗斯图，$T$向上，$\chi$向右。我们住在左边缘$\chi = 0$上，光沿$45^\circ$传播。上边缘是无限的未来。两条对角线是我们的视界，它们与左边缘围成的三角形是静态区。把$r$朝$1$增大（以$\ell$为单位）：与我们保持固定距离的观测者，其世界线逐渐弯向两条对角线。减小$s$：平坦形式的切片挤向过去视界，但从不越到它下面。平坦图像中缺少正方形的右下半部分。
:::

在[[#eq-ds-flat]]中，位于原点的共动观测者有一个事件视界，固有距离为$e^{ct/\ell}\,c\int_t^\infty e^{-ct'/\ell}\dd t' = \ell$，永远不变。在[[#eq-ds-static]]中，它就是曲面$r = \ell$，基林矢量$\partial_t$在那里变为类光：这是一个基林视界，与黑洞的视界相似，只不过是从里面看的。对$g_{tt} = -f(r)c^2$、$g_{rr} = 1/f$的度规，按[[general-relativity/horizons#def-killing-horizon]]和[[general-relativity/horizons#eq-surface-gravity]]定义的表面引力为$\tfrac12c^2\abs{f'}$，这里就是$\kappa = c^2/\ell$。推出黑洞温度[[general-relativity/rotating-black-holes#eq-hawking-kerr]]的论证在这里原样适用：

$$
T_{\mathrm{dS}} = \frac{\hbar\kappa}{2\pi ck_B} = \frac{\hbar c}{2\pi k_B\ell} .
$$ {#eq-ds-temperature}

::: example 遥远的未来 {#ex-far-future}
求我们宇宙最终状态的$\ell$、距离增大$e$倍所需的时间，以及视界的温度。
::: solution
只剩下$\Lambda$时，$H = c/\ell = H_0\sqrt{\Omega_{\Lambda,0}}$。由$1/H_0 = 145.1$亿年，$\ell/c = 145.1/0.8276 = 175$亿年，所以$\ell = 175$亿光年，即$1.66\times 10^{26}\,\mathrm{m}$。每过$175$亿年，距离增大$e$倍。由[[#eq-ds-temperature]]

$$
T_{\mathrm{dS}} = \frac{1.055\times 10^{-34}\times 2.998\times 10^8}{2\pi\times 1.381\times 10^{-23}\times 1.66\times 10^{26}}\,\mathrm{K} = 2.2\times 10^{-30}\,\mathrm{K}.
$$

这种辐射的典型波长比视界的尺度还长。今天束缚在一起的星系团那时仍会束缚在一起，各自孤零零地处在自己的视界之内。
:::
:::

::: remark 反德西特空间
对$\Lambda < 0$，把[[#eq-ds-static]]中的$\ell^2$换成$-\ell^2$。得到的**反德西特空间**具有负的常曲率，没有视界。它在$r \to \infty$处的边界是类时的，光到达边界再返回，在中心观测者看来只需有限的固有时$\pi\ell/c$。它的行为像一个盒子。它描述的不是我们的宇宙，却是全息对应的舞台：马尔达西那（Juan Maldacena）在1997年提出，盒子内的引力与其边界上的量子场论相互对应。
:::

## 两个疑难与暴胀 {#inflation}

### 视界疑难

::: example 天空中的斑块 {#ex-patches}
把Planck模型一直回推到$t = 0$。最后散射（$z = 1090$）时的粒子视界，在我们的天空中张多大的角？总共有多少个互不相关的斑块？
::: solution
把[[#ex-reach]]中的积分算到$a = 1/1091$，得$\chi_{\mathrm p} = 280\,\mathrm{Mpc}$。最后散射面在$\chi = 13\,860\,\mathrm{Mpc}$处。张角为$280/13\,860 = 0.0202\,\mathrm{rad} = 1.2^\circ$。以此为角半径的圆盘，立体角为$\pi(0.0202)^2$，整个天空容得下$4\pi/\pi(0.0202)^2 \approx 10^4$个。相距超过$2.3^\circ$的两点根本没有共同的过去。天空本应是由一万个互不相关的温度拼成的。
:::
:::

### 平坦性疑难

::: theorem 平坦是不稳定的 {#thm-flatness}
令$\Omega = 8\pi G\rho/3H^2$，$\Lambda$计入$\rho$，并令$w = p/\rho c^2$。则

$$
\deriv{\ln\abs{\Omega - 1}}{\ln a} = (1 + 3w)\,\Omega .
$$ {#eq-flatness}

对$\Omega = 1$的微小偏离，在膨胀减速时增大，在膨胀加速时衰减。
:::

::: proof
[[#eq-friedmann]]除以$H^2$，得$\Omega - 1 = kc^2/(aH)^2 = kc^2/\dot a^2$。所以$\dd\ln\abs{\Omega - 1} = -2\,\dd\ln\abs{\dot a}$。由于$\dd\ln a = H\,\dd t$，再由[[#eq-acceleration]]，

$$
\deriv{\ln\abs{\dot a}}{\ln a} = \frac{\ddot a}{\dot aH} = \frac{\ddot a/a}{H^2} = -\frac{4\pi G\rho(1 + 3w)}{3H^2} = -\tfrac12(1 + 3w)\,\Omega .
$$
:::

在辐射时代，偏离按$a^2$增大，在物质时代按$a$增大。今天$\abs{\Omega - 1}$小于约$0.002$。开端之后一秒时，它必定小于$10^{-18}$（[[#exr-flat]]）。

### 同一个解法

两个疑难都涉及共动哈勃半径$c/aH = c/\dot a$。从第一秒直到不久前加速开始，它一直在增大，于是越来越大的区域相互接触，$\abs{\Omega - 1} \propto (c/aH)^2$也随之增大。假设它曾经有一段时间在缩小，即$\ddot a > 0$，这就是**暴胀**。由[[#prop-which]]，这时$\chi_{\mathrm p}$的积分主要来自早期，一个比我们今天所见大得多的区域，在那之前就可能已经相互接触过。由[[#thm-flatness]]，曲率被压向零。在共形图像中，暴胀在代表大爆炸的$\eta = 0$线之下添加了时间。

::: example 需要多少暴胀？ {#ex-efolds}
设暴胀期间$H$近似不变，暴胀结束时，能量密度$(10^{16}\,\mathrm{GeV})^4/(\hbar c)^3 = 2.1\times 10^{101}\,\mathrm{J/m^3}$全部转化为辐射。要使今天的哈勃半径在暴胀开始时位于当时的哈勃半径之内，$a$必须增大多少倍？
::: solution
开始时需要$a_iH_i \leq a_0H_0$。$H$不变时，**e折叠数**为$N = \ln(a_e/a_i) = \ln(a_eH_e/a_iH_i) \geq \ln(a_eH_e/a_0H_0)$。

辐射按$a^{-4}$稀释，今天$\rho_{r,0}c^2 = 7.05\times 10^{-14}\,\mathrm{J/m^3}$。忽略粒子种类数的变化，$a_e = (7.05\times 10^{-14}/2.1\times 10^{101})^{1/4} = 2.4\times 10^{-29}$。在辐射时代$H = H_0\sqrt{\Omega_{r,0}}\,a^{-2}$，所以

$$
\frac{a_eH_e}{a_0H_0} = \frac{\sqrt{\Omega_{r,0}}}{a_e} = \frac{9.6\times 10^{-3}}{2.4\times 10^{-29}} = 4.0\times 10^{26}, \qquad N \geq 61 .
$$

结果只以对数形式依赖能标：在$10^3\,\mathrm{GeV}$处需要$31$。若$N$再大$5$，今天剩下的曲率就缩小到原来的$e^{-10}$，所以暴胀预言$\Omega = 1$以很高的精度成立。
:::
:::

### 缓慢滚动的标量场

暴胀需要$p < -\tfrac13\rho c^2$，而且必须能够结束，这是真正的宇宙学常数做不到的。具有势能密度$V(\varphi)$的标量场$\varphi$两者都能做到。由拉格朗日量$\mathcal L = -\tfrac12g^{\mu\nu}\partial_\mu\varphi\,\partial_\nu\varphi - V$，法则[[general-relativity/einstein-equation#eq-stress-from-action]]给出$T_{\mu\nu} = \partial_\mu\varphi\,\partial_\nu\varphi + g_{\mu\nu}\mathcal L$。对均匀的场，

$$
\rho c^2 = \frac{\dot\varphi^2}{2c^2} + V, \qquad p = \frac{\dot\varphi^2}{2c^2} - V .
$$

把它代入[[#eq-fluid]]，除以$\dot\varphi/c^2$，得

$$
\ddot\varphi + 3H\dot\varphi + c^2V'(\varphi) = 0 ,
$$ {#eq-klein-gordon}

这就是小球在势$V$中带着摩擦$3H$滚动的方程。因为$\rho c^2 + 3p = 2(\dot\varphi^2/c^2 - V)$，只要$\dot\varphi^2 < c^2V$，膨胀就加速。若摩擦很强，场很快达到终极速度，这时$\ddot\varphi$和动能都可以忽略。这就是**慢滚**：

$$
3H\dot\varphi \approx -c^2V', \qquad H^2 \approx \frac{8\pi G}{3c^2}\,V .
$$ {#eq-slow-roll}

::: proposition 慢滚条件 {#prop-slow-roll}
令$\varphi_{\mathrm P}^2 = c^4/8\pi G$。在近似[[#eq-slow-roll]]下，

$$
\eps \equiv -\frac{\dot H}{H^2} = \frac{\varphi_{\mathrm P}^2}{2}\Bigl(\frac{V'}{V}\Bigr)^2, \qquad N = \int H\,\dd t = \frac{1}{\varphi_{\mathrm P}^2}\int_{\varphi_e}^{\varphi_i}\frac{V}{V'}\,\dd\varphi .
$$ {#eq-efolds}

暴胀在$\eps < 1$期间持续。当$\eps \ll 1$且$\varphi_{\mathrm P}^2\abs{V''/V} \ll 1$时，这个近似是自洽的。
:::

::: proof
由$\ddot a/a = \dot H + H^2 = H^2(1 - \eps)$，加速意味着$\eps < 1$。$k = 0$时，[[#eq-friedmann]]对时间求导并用[[#eq-fluid]]，得$\dot H = -4\pi G(\rho + p/c^2) = -4\pi G\dot\varphi^2/c^4$。代入$\dot\varphi = -c^2V'/3H$，再两次代入$H^2$：

$$
\eps = \frac{4\pi GV'^2}{9H^4} = \frac{4\pi GV'^2}{9}\cdot\frac{9c^4}{64\pi^2G^2V^2} = \frac{c^4}{16\pi G}\Bigl(\frac{V'}{V}\Bigr)^2 .
$$

对e折叠数，$\dd N = H\,\dd t = (H/\dot\varphi)\,\dd\varphi = -(3H^2/c^2V')\,\dd\varphi = -(V/\varphi_{\mathrm P}^2V')\,\dd\varphi$。最后，$\dot\varphi^2/2c^2V = \eps/3$，而对$3H\dot\varphi = -c^2V'$求导，得$\ddot\varphi/3H\dot\varphi = \tfrac13(\eps - \varphi_{\mathrm P}^2V''/V)$，所以在所述条件下，两个被忽略的项都很小。
:::

对$V \propto \varphi^2$，$\eps = 2\varphi_{\mathrm P}^2/\varphi^2$，暴胀在$\varphi_e = \sqrt2\,\varphi_{\mathrm P}$处结束，$N = (\varphi_i^2 - \varphi_e^2)/4\varphi_{\mathrm P}^2$。六十个e折叠需要$\varphi_i = 15.6\,\varphi_{\mathrm P}$。从这个值出发对[[#eq-klein-gordon]]作数值积分，得到$61.4$，可见慢滚是很好的近似。

支持暴胀的最有力的论据来得出人意料。$\varphi$的量子涨落，与赋予德西特空间温度的那种涨落同类，被拉伸到哈勃半径之外，变成密度的起伏，在各种尺度上强度几乎相同。微波背景显示的正是这样的谱，并略有倾斜，其大小与慢滚给出的一致。暴胀还应当产生引力波，强度与$\eps$成正比。这种引力波尚未观测到，而现有的上限已经排除了$V \propto \varphi^2$。这个场究竟是什么，在它之前又有什么，都还不知道。

::: quiz
暴胀期间，一个区域在一种意义上收缩，在另一种意义上膨胀。哪些说法是正确的？（可能不止一个。）
- [x] 两个共动点之间的固有距离至少增大$e^{60}$倍。
- [x] 共动哈勃半径$c/aH$缩小。
- [ ] 固有哈勃半径$c/H$缩小$e^{60}$倍。
- [x] 开始时相距一个哈勃半径$c/H$的两个共动点，到结束时已不能再交换信号。
::: solution
$H$几乎不变，所以$c/H$几乎不变，$c/aH$按$1/a$减小。共动点被带到固定的距离$c/H$之外，正如星系在遥远的未来那样。暴胀之后，共动哈勃半径重新增大，它们又恢复接触。我们在天空两端看到的区域，就是这样的老相识。
:::
:::

::: history 从德西特的世界到暴胀
德西特（Willem de Sitter）在1917年找到了真空解。此后多年，人们讨论的都是它的静态形式，有些人把$r = \ell$处的“视界”当作奇点，或当作一圈隐藏的物质。1925年，勒梅特（Georges Lemaître）把它改写成平坦的、膨胀的形式，罗伯逊（Howard Robertson）在1928年独立地做了同样的事。1935–36年，罗伯逊和沃克（Arthur Walker）证明，单凭对称性就能得出[[#eq-flrw]]，不需要爱因斯坦方程。霍金在1965–67年证明了他最早的几个宇宙学奇点定理，1970年与彭罗斯一起给出了一般的形式。粒子视界和事件视界这两个概念，是由林德勒（Wolfgang Rindler）在1956年理清的。

1977年，吉本斯（Gary Gibbons）和霍金求出了德西特视界的温度。1980年，斯塔罗宾斯基（Alexei Starobinsky）提出宇宙始于一个德西特阶段；1981年，古斯（Alan Guth）看出这样的阶段能够解决视界疑难和平坦性疑难，并把它命名为暴胀。他的方案结局不妙，终结于一片泡沫般的真空泡。1982年，林德（Andrei Linde），以及独立工作的阿尔布雷希特（Andreas Albrecht）和斯坦哈特（Paul Steinhardt），用缓慢滚动的场取代了它。而在此之前的1981年，穆哈诺夫（Viatcheslav Mukhanov）和奇比索夫（Gennady Chibisov）已经算出了涨落。
:::

## 后续内容 {#leads}

均匀宇宙是一个背景。物质中微小的密度反差$\delta$在它上面增长，在远小于哈勃半径的尺度上满足$\ddot\delta + 2H\dot\delta = 4\pi G\rho_m\delta$；在物质时代$\delta \propto a$，$\Lambda$占主导之后增长停止。星系和微波背景的理论就从这个方程开始，参见Mukhanov的*Physical Foundations of Cosmology*（2005），或Dodelson和Schmidt的*Modern Cosmology*（2020）。这个背景上的波满足[[general-relativity/gravitational-radiation]]中的方程，外加一个摩擦项。观测见[[gravitation/cosmology]]；暴胀子所要扩展的粒子物理见[[particles/standard-model]]。

::: summary
- 围绕每个共动观测者的各向同性，必然导致自由下落、共同的时间、共同的膨胀率和常曲率的切片，这就是FLRW度规[[#eq-flrw]]，只含一个函数$a(t)$和一个常数$k$。
- 爱因斯坦方程给出$H^2 = \tfrac{8\pi G}{3}\rho - kc^2/a^2 + \Lambda c^2/3$和$\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3p/c^2) + \Lambda c^2/3$；守恒律给出$\dot\rho = -3H(\rho + p/c^2)$。
- 若强能量条件成立，处处膨胀的宇宙沿任何世界线的年龄都不超过$3/\theta_0$（霍金），不论有没有对称性。
- 度规等于$a^2(\eta)$乘以一个静态度规。由此得出红移、动量按$1/a$衰减，以及沿$45^\circ$传播的光线。
- 有限的共形过去意味着粒子视界（今天为$461$亿光年），有限的共形未来意味着事件视界（$167$亿光年）。减速的宇宙有前者，加速的宇宙有后者，我们的宇宙两者都有。
- 德西特空间是$\ell = \sqrt{3/\Lambda}$的双曲面。它可以切成闭合的、平坦的或静态的世界，每个观测者在$\ell$处都有一个视界，温度为$\hbar c/2\pi k_B\ell$。
- 减速使平坦变得不稳定，并在微波天空上留下$10^4$个互不关联的斑块。由缓慢滚动的场驱动约$60$个e折叠的加速膨胀，可以同时解决这两个问题。
:::

## 习题 {#exercises}

::: exercise 年轻宇宙的大小 {level=1 check="3"}
在只含物质的平坦宇宙中$a \propto t^{2/3}$。求$t$时刻到粒子视界的固有距离，以$ct$为单位。它为什么大于$1$？
::: solution
由[[#eq-horizons]]，固有距离为

$$
a\chi_{\mathrm p} = ct^{2/3}\int_0^t\frac{\dd t'}{t'^{2/3}} = ct^{2/3}\cdot3t^{1/3} = 3ct .
$$

用沿途所经过的观测者来量，光只走了$ct$，但它已经走过的路段还在继续增长。对辐射，$a \propto t^{1/2}$，同样的计算给出$2ct$。
:::
:::

::: exercise 离群的气体云 {level=1 check="300"}
一团气体云在$z = 1$时离开一个星系团，相对于当地共动观测者的速度为$600\,\mathrm{km/s}$，此后一直自由运动。今天它相对于当地共动观测者的速度是多少，以$\mathrm{km/s}$为单位？
::: solution
由[[#prop-redshift]]，动量按$1/a$减小。气体云是非相对论性的，所以也有$v \propto 1/a$，而$a$增大到两倍：$v = 300\,\mathrm{km/s}$。因此，星系若有很大的本动速度，就必须用附近正在加速它们的质量来解释。
:::
:::

::: exercise 暴胀的温度 {level=1 check="4.38e25"}
在能标为$10^{16}\,\mathrm{GeV}$的暴胀期间，哈勃率为$H = 3.6\times 10^{37}\,\mathrm{s^{-1}}$。求德西特温度，以开尔文为单位，取三位有效数字。
::: solution
取$\ell = c/H$，[[#eq-ds-temperature]]给出

$$
T = \frac{\hbar H}{2\pi k_B} = \frac{1.0546\times 10^{-34}\times 3.6\times 10^{37}}{2\pi\times 1.3806\times 10^{-23}}\,\mathrm{K} = 4.38\times 10^{25}\,\mathrm{K},
$$

即$k_BT \approx 3.8\times 10^{12}\,\mathrm{GeV}$。同一个量，在我们的未来是$10^{-30}\,\mathrm{K}$，当初却决定了最早的密度涨落的大小。
:::
:::

::: exercise 一秒时有多平坦？ {level=2 #exr-flat check="6.3e-19"}
设今天$\abs{\Omega - 1} = 0.002$。求尺度因子为$a = 1.7\times 10^{-10}$、即开端之后约一秒时它的值，取两位有效数字。用$\Omega_{r,0} = 9.2\times 10^{-5}$。
::: hint
$\abs{\Omega - 1} = \abs kc^2/(aH)^2$，在辐射时代$H = H_0\sqrt{\Omega_{r,0}}\,a^{-2}$。
:::
::: solution
两个值之比为

$$
\frac{\abs{\Omega - 1}}{\abs{\Omega_0 - 1}} = \frac{H_0^2}{a^2H^2} = \frac{a^2}{\Omega_{r,0}} = \frac{(1.7\times 10^{-10})^2}{9.2\times 10^{-5}} = 3.14\times 10^{-16},
$$

所以$\abs{\Omega - 1} = 6.3\times 10^{-19}$。假如那一时刻的密度比临界密度大$10^{14}$分之一，宇宙在大约八千万年后就会重新坍缩，赶在最早的星系形成之前。
:::
:::

::: exercise 绕宇宙一圈 {level=2}
一个闭宇宙只含尘埃。证明$a = \tfrac12a_{\max}\bigl(1 - \cos(\sqrt k\,c\eta)\bigr)$，并证明从大爆炸出发的光，到最终坍缩时恰好绕空间一圈。
::: solution
对尘埃，$\tfrac{8\pi G}{3}\rho = B/a^3$，$B$为常数，[[#eq-friedmann]]写成$\dot a^2 = B/a - kc^2$。最大值为$a_{\max} = B/kc^2$。用共形时间，$\dd a/\dd\eta = a\dot a$，所以

$$
\Bigl(\deriv{a}{\eta}\Bigr)^2 = a^2\dot a^2 = kc^2\,(a_{\max}a - a^2).
$$

代入所给的解，记$\alpha = \sqrt k\,c\eta$，左边为$\tfrac14a_{\max}^2kc^2\sin^2\alpha$，右边为$kc^2a(a_{\max} - a) = kc^2\cdot\tfrac14a_{\max}^2(1 - \cos\alpha)(1 + \cos\alpha)$，两者相同。宇宙存在于$0 < \alpha < 2\pi$，即历时共形时间$2\pi/(\sqrt k\,c)$。在这段时间里，光走过共动距离$2\pi/\sqrt k$，这正是三维球面的周长。观测者在膨胀达到最大（$\alpha = \pi$）的时刻才第一次看到自己的对跖点，而要看到自己的后脑勺，只有等到最后一刻。
:::
:::

::: exercise 一个星系离去 {level=2 check="69.8"}
在$\ell/c = 175.3$亿年的德西特空间中，一个在平坦形式[[#eq-ds-flat]]中共动的星系，目前距离为$100\,\mathrm{Mpc} = 3.262$亿光年。它在多少时间之后越过我们的视界？以十亿年为单位作答。它越过时，[[#eq-ds-static]]的静态时间怎样变化？
::: solution
固有距离就是静态半径，$r = \sqrt{X_iX_i} = e^{ct/\ell}\lvert\mathbf x\rvert$。以十亿年和十亿光年为单位，它到达$\ell$所需的时间为

$$
t = \frac\ell c\,\ln\frac{\ell}{r_0} = 17.53\times\ln\frac{17.53}{0.3262} = 17.53\times 3.984 = 69.8
$$

即$698$亿年，对星系来说是有限的固有时。对静态时间$t_s$，$\tanh(ct_s/\ell) = X_0/X_4$，而在$r = \ell$处$X_4^2 - X_0^2 = 0$，所以$t_s \to \infty$。我们看到星系在视界上变暗、凝固，与在黑洞视界上看到的一样。（在真实的宇宙中，物质对$H$仍有贡献，数值会略有不同。）
:::
:::

::: exercise 加速度限制年龄 {level=2}
设宇宙满足$\rho + 3p/c^2 \geq 0$和$\Lambda = 0$，且目前正在膨胀。证明它的年龄满足$t_0 \leq 1/H_0$。在哪种宇宙中等号成立？
::: solution
由[[#eq-acceleration]]，$\ddot a \leq 0$，所以对一切$t \leq t_0$有$\dot a(t) \geq \dot a(t_0) = H_0$，其中$a(t_0) = 1$。从$t$到$t_0$积分：$1 - a(t) \geq H_0(t_0 - t)$，即$a(t) \leq 1 - H_0(t_0 - t)$。因为$a > 0$，时刻$t$不能早于$t_0 - 1/H_0$。从$a = 0$开始计时，就有$t_0 \leq 1/H_0$。等号要求始终$\ddot a = 0$，即任何时刻都有$\rho + 3p/c^2 = 0$。例子是$k < 0$、$a = H_0t$的空宇宙，它是闵可夫斯基空间的一部分。
:::
:::

::: exercise 指数势 {level=3}
证明：势为$V(\varphi) = V_0\exp\bigl(-\sqrt{2/q}\,\varphi/\varphi_{\mathrm P}\bigr)$（$q > \tfrac13$）的平坦宇宙有精确解$a \propto t^q$，不需要慢滚近似。用$\varphi = \sqrt{2q}\,\varphi_{\mathrm P}\ln(t/t_1)$中的时间尺度$t_1$表示$V_0$。$q$取哪些值时宇宙会暴胀？$\eps$是多少？
::: hint
用$\dot H = -\dot\varphi^2/2\varphi_{\mathrm P}^2$求$\dot\varphi$，再用弗里德曼方程$H^2 = \frac{c^2}{3\varphi_{\mathrm P}^2}\bigl(\frac{\dot\varphi^2}{2c^2} + V\bigr)$求$V$。
:::
::: solution
由$a \propto t^q$，$H = q/t$，$\dot H = -q/t^2$。因为$4\pi G/c^4 = 1/2\varphi_{\mathrm P}^2$，关于$\dot H$的方程给出$\dot\varphi^2 = 2q\varphi_{\mathrm P}^2/t^2$，所以$\dot\varphi = \sqrt{2q}\,\varphi_{\mathrm P}/t$，积分后就是题中的$\varphi$。于是弗里德曼方程要求

$$
V = \frac{3\varphi_{\mathrm P}^2H^2}{c^2} - \frac{\dot\varphi^2}{2c^2} = \frac{\varphi_{\mathrm P}^2}{c^2}\,\frac{q(3q - 1)}{t^2} .
$$

由$\ln(t/t_1) = \varphi/(\sqrt{2q}\,\varphi_{\mathrm P})$得$t^{-2} = t_1^{-2}\exp\bigl(-2\varphi/(\sqrt{2q}\,\varphi_{\mathrm P})\bigr)$，而$2/\sqrt{2q} = \sqrt{2/q}$。这就是题中的势，$V_0 = q(3q - 1)\varphi_{\mathrm P}^2/(c^2t_1^2)$，当$q > \tfrac13$时为正。弗里德曼方程和关于$\dot H$的方程都成立，两者合起来推出[[#eq-klein-gordon]]：对前一个方程求导，再除以$\dot\varphi$即可。

$q > 1$时宇宙加速膨胀。精确地有$\eps = -\dot H/H^2 = 1/q$，而[[#eq-efolds]]也给出$\tfrac12\varphi_{\mathrm P}^2\cdot\frac{2}{q\varphi_{\mathrm P}^2} = 1/q$。这样的场永远不会停止暴胀，所以实际的模型必须在某处改变势的形状。
:::
:::

::: exercise 永恒的膨胀也有开端 {level=3}
在德西特空间的平坦形式[[#eq-ds-flat]]中，$t$从$-\infty$开始。证明：共动观测者已经存在了无限长的固有时；而在$t = 0$时相对于他们以动量$p_1 \neq 0$运动的自由下落观测者，在这组坐标中只存在了固有时$\frac\ell c\operatorname{arsinh}(mc/p_1)$。关于平坦形式，这说明了什么？
::: hint
$\dd t/\dd\tau = \sqrt{1 + (p/mc)^2}$，其中$p = p_1/a$。
:::
::: solution
对共动观测者$\tau = t$，没有什么会终止。对另一个观测者，共动观测者测得的洛伦兹因子是$\dd t/\dd\tau = \sqrt{1 + (p/mc)^2}$，由[[#prop-redshift]]，$p = p_1e^{-ct/\ell}$。记$q = p_1/mc$，$y = e^{ct/\ell}$，则

$$
\tau = \int_{-\infty}^0\frac{\dd t}{\sqrt{1 + q^2e^{-2ct/\ell}}} = \frac\ell c\int_0^1\frac{\dd y}{\sqrt{y^2 + q^2}} = \frac\ell c\,\operatorname{arsinh}\frac1q ,
$$

这是有限的。当$t \to -\infty$时，动量无限增大，世界线在有限的固有时内就到达坐标所覆盖区域的边缘。那里没有任何奇异之处：双曲面上的曲率处处相同。世界线穿过过去视界$X_0 + X_4 = 0$，进入平坦形式没有覆盖的那一半。所以，始终在指数膨胀的并不是一个完整的时空。2003年，Arvind Borde、古斯和维连金（Alexander Vilenkin）证明了这是普遍的：平均而言一直在膨胀的宇宙，不论其能量成分如何，朝过去都是不完备的。
:::
:::
