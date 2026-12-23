赫尔斯–泰勒系统PSR B1913+16的两颗中子星每$7.75$小时绕行一圈，每绕一圈，轨道就缩小$3.1\,\mathrm{mm}$。消失的轨道能量相当于$7.8\times 10^{24}\,\mathrm{W}$的功率，是太阳光度的百分之二，却没有任何望远镜看得见它。引力课程的[[gravitation/gravitational-waves]]一章指出了带走能量的是什么，并引用了一个公式，它给出的损失与观测相差不到百分之一。当时留下了两个问题。这个公式连同它古怪的系数$G/5c^5$从何而来？真空中爱因斯坦方程的右端是零，空无一物的空间又怎么能携带能量？

本章回答这两个问题。我们把爱因斯坦方程对平直时空的微小扰动展开到一阶，分清扰动中哪一部分是物理的、哪一部分只是坐标的选择，再对慢速运动的源求解得到的波动方程。第二个问题要再往前走一阶才有答案：波的能量藏在线性理论丢掉的那些项里。

阅读本章需要[[general-relativity/curvature]]中的曲率张量、[[general-relativity/einstein-equation]]中的场方程，以及[[electrodynamics/radiation]]中的推迟势，后者是下文许多内容的范本。小扰动场的指标用$\eta_{\mu\nu} = \diag(-1,1,1,1)$升降，$\partial_0 = \frac1c\partial_t$，并且

$$
\Box = \partial^\mu\partial_\mu = -\frac{1}{c^2}\frac{\partial^2}{\partial t^2} + \nabla^2 .
$$

字母上的点表示对$t$求导。

## 一阶近似下的曲率 {#linear}

设存在一组坐标，使度规接近闵可夫斯基度规：

$$
g_{\mu\nu} = \eta_{\mu\nu} + h_{\mu\nu}, \qquad \lvert h_{\mu\nu}\rvert \ll 1 .
$$ {#eq-weak}

**线性化引力**只保留$h_{\mu\nu}$及其导数的一次项。这时逆度规为$g^{\mu\nu} = \eta^{\mu\nu} - h^{\mu\nu}$；克里斯托费尔符号[[general-relativity/geodesics#eq-christoffel]]只含$h$的导数，本身已经是一阶量：

$$
\Gamma^\rho{}_{\mu\nu} = \tfrac12\bigl(\partial_\mu h^\rho{}_\nu + \partial_\nu h^\rho{}_\mu - \partial^\rho h_{\mu\nu}\bigr).
$$ {#eq-linear-gamma}

在黎曼张量[[general-relativity/curvature#eq-riemann]]中，乘积项$\Gamma\Gamma$是二阶的，可以略去，剩下$R_{\rho\sigma\mu\nu} = \partial_\mu\Gamma_{\rho\nu\sigma} - \partial_\nu\Gamma_{\rho\mu\sigma}$。其中$\pm\tfrac12\partial_\mu\partial_\nu h_{\rho\sigma}$两项相消，于是

$$
R_{\rho\sigma\mu\nu} = \tfrac12\bigl(\partial_\sigma\partial_\mu h_{\rho\nu} + \partial_\rho\partial_\nu h_{\sigma\mu} - \partial_\rho\partial_\mu h_{\sigma\nu} - \partial_\sigma\partial_\nu h_{\rho\mu}\bigr).
$$ {#eq-linear-riemann}

把$\rho$与$\mu$缩并得到里奇张量，再缩并一次得到曲率标量。记$h = \eta^{\mu\nu}h_{\mu\nu}$，则

$$
R_{\mu\nu} = \tfrac12\bigl(\partial_\mu\partial^\alpha h_{\alpha\nu} + \partial_\nu\partial^\alpha h_{\alpha\mu} - \Box h_{\mu\nu} - \partial_\mu\partial_\nu h\bigr), \qquad R = \partial^\alpha\partial^\beta h_{\alpha\beta} - \Box h .
$$ {#eq-linear-ricci}

组合$R_{\mu\nu} - \tfrac12\eta_{\mu\nu}R$用**迹反转**场来写更整齐：

$$
\bar h_{\mu\nu} = h_{\mu\nu} - \tfrac12\eta_{\mu\nu}h, \qquad h_{\mu\nu} = \bar h_{\mu\nu} - \tfrac12\eta_{\mu\nu}\bar h, \qquad \bar h = -h .
$$

::: proposition 线性化的爱因斯坦张量 {#prop-linear-einstein}
准确到$h_{\mu\nu}$的一阶，

$$
G_{\mu\nu} = -\tfrac12\bigl(\Box\bar h_{\mu\nu} + \eta_{\mu\nu}\,\partial^\alpha\partial^\beta\bar h_{\alpha\beta} - \partial_\mu\partial^\alpha\bar h_{\alpha\nu} - \partial_\nu\partial^\alpha\bar h_{\alpha\mu}\bigr),
$$ {#eq-linear-einstein}

并且$\partial^\mu G_{\mu\nu} = 0$恒成立。
:::

::: proof
把$h_{\alpha\nu} = \bar h_{\alpha\nu} - \tfrac12\eta_{\alpha\nu}\bar h$代入[[#eq-linear-ricci]]。两个散度项在括号内各贡献$-\tfrac12\partial_\mu\partial_\nu\bar h$，恰与$-\partial_\mu\partial_\nu h = +\partial_\mu\partial_\nu\bar h$相消。于是

$$
R_{\mu\nu} = \tfrac12\bigl(\partial_\mu\partial^\alpha\bar h_{\alpha\nu} + \partial_\nu\partial^\alpha\bar h_{\alpha\mu} - \Box\bar h_{\mu\nu} + \tfrac12\eta_{\mu\nu}\Box\bar h\bigr), \qquad R = \partial^\alpha\partial^\beta\bar h_{\alpha\beta} + \tfrac12\Box\bar h .
$$

在$R_{\mu\nu} - \tfrac12\eta_{\mu\nu}R$中，含$\Box\bar h$的两项相消，剩下的就是[[#eq-linear-einstein]]。再求散度，用$\partial^\mu$作用：第一项与第三项给出$\Box\partial^\mu\bar h_{\mu\nu} - \Box\partial^\alpha\bar h_{\alpha\nu} = 0$，第二项与第四项给出$\partial_\nu\partial^\alpha\partial^\beta\bar h_{\alpha\beta} - \partial_\nu\partial^\mu\partial^\alpha\bar h_{\alpha\mu} = 0$。
:::

这个恒等式就是缩并的比安基恒等式[[general-relativity/curvature#eq-contracted-bianchi]]在线性理论中留下的样子。它是有代价的：这一阶的爱因斯坦方程$G_{\mu\nu} = \frac{8\pi G}{c^4}T_{\mu\nu}$迫使

$$
\partial^\mu T_{\mu\nu} = 0 ,
$$ {#eq-flat-conservation}

成立，而且用的是普通导数。也就是说，在线性理论中，物质与它自己产生的场之间不交换能量和动量。这似乎把我们最关心的双星排除在外，这个问题留到[[#source]]再谈。

::: example 能以任意速度行进的涟漪 {#ex-ripple}
在度规

$$
\dd s^2 = -c^2\dd t^2 - 2\eps v\cos\psi\,\dd t\,\dd z + \dd x^2 + \dd y^2 + (1 + 2\eps\cos\psi)\,\dd z^2, \qquad \psi = \kappa(z - vt),
$$

中（$\eps \ll 1$），有一个扰动以速度$v$沿$z$方向行进。$v$不受任何限制，甚至可以取$v = 10c$。它是引力波吗？
::: solution
这里$h_{zz} = 2\eps\cos\psi$；交叉项是$2h_{0z}\,c\,\dd t\,\dd z$，所以$h_{0z} = -\eps(v/c)\cos\psi$。两者都只依赖$t$和$z$，因此[[#eq-linear-riemann]]中唯一可能不为零的曲率分量是

$$
R_{0z0z} = \tfrac12\bigl(2\,\partial_0\partial_zh_{0z} - \partial_0^2h_{zz} - \partial_z^2h_{00}\bigr).
$$

由$\partial_0\partial_z\cos\psi = \kappa^2(v/c)\cos\psi$和$\partial_0^2\cos\psi = -\kappa^2(v/c)^2\cos\psi$，第一项为$-2\eps\kappa^2(v/c)^2\cos\psi$，第二项为$+2\eps\kappa^2(v/c)^2\cos\psi$，第三项为零。曲率处处为零。这不过是用起了皱的坐标描述的平直时空：令$z' = z + (\eps/\kappa)\sin\psi$，准确到一阶有$\dd z'^2 = (1 + 2\eps\cos\psi)\dd z^2 - 2\eps v\cos\psi\,\dd t\,\dd z$，度规就成为$-c^2\dd t^2 + \dd x^2 + \dd y^2 + \dd z'^2$。

度规在振荡，并不能证明有波存在。爱丁顿（Arthur Eddington）在1922年针对爱因斯坦第一篇引力波论文中的某些解指出了这一点，说它们是以思想的速度传播的。证据要到曲率中去找。
:::
:::

## 坐标与规范 {#gauge}

[[#ex-ripple]]表明，$h_{\mu\nu}$中有一部分没有任何意义。现在把它分离出来。

::: theorem 弱场的规范变换 {#thm-gauge}
在坐标变换$x'^\mu = x^\mu + \xi^\mu(x)$下，若$\partial_\mu\xi_\nu$与$h_{\mu\nu}$同样小，则扰动变为

$$
h'_{\mu\nu} = h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu ,
$$ {#eq-gauge}

而线性化的黎曼张量[[#eq-linear-riemann]]不变。
:::

::: proof
张量变换律[[general-relativity/tensors#eq-tensor-law]]写成$g_{\mu\nu} = (\partial x'^\alpha/\partial x^\mu)(\partial x'^\beta/\partial x^\nu)\,g'_{\alpha\beta}$，其中$\partial x'^\alpha/\partial x^\mu = \delta^\alpha_\mu + \partial_\mu\xi^\alpha$。准确到一阶，

$$
\eta_{\mu\nu} + h_{\mu\nu} = \eta_{\mu\nu} + h'_{\mu\nu} + \partial_\mu\xi_\nu + \partial_\nu\xi_\mu ,
$$

这就是[[#eq-gauge]]；$h'$在$x$处还是在$x'$处取值，只影响二阶项。黎曼张量的改变量，是把[[#eq-linear-riemann]]中的$h_{\mu\nu}$换成$-(\partial_\mu\xi_\nu + \partial_\nu\xi_\mu)$的结果，共有八项，每项含三重导数。例如，$\partial_\sigma\partial_\mu h_{\rho\nu}$贡献$-\partial_\sigma\partial_\mu\partial_\rho\xi_\nu - \partial_\sigma\partial_\mu\partial_\nu\xi_\rho$，前一项与$-\partial_\rho\partial_\mu h_{\sigma\nu}$中含$\xi_\nu$的部分相消，后一项与$-\partial_\sigma\partial_\nu h_{\rho\mu}$中含$\xi_\rho$的部分相消。由于偏导数可以交换次序，含$\xi_\mu$和$\xi_\sigma$的项同样两两相消。
:::

这正是电磁学的结构。在那里，$A_\mu \to A_\mu + \partial_\mu\chi$改变势，却不改变$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$。在这里，$h_{\mu\nu}$是势，$\xi_\mu$扮演$\chi$的角色，曲率则是场强。逆命题也成立，留作习题（[[#exr-converse]]）：凡是线性黎曼张量为零的地方，$h_{\mu\nu}$都是纯规范。完全不改变$h_{\mu\nu}$的规范变换满足$\partial_\mu\xi_\nu + \partial_\nu\xi_\mu = 0$，这就是平直时空中的基林方程[[general-relativity/geodesics#eq-killing]]。

四个任意函数$\xi_\mu$允许我们施加四个条件。**洛伦兹（Lorenz）规范**的条件

$$
\partial^\mu\bar h_{\mu\nu} = 0 ,
$$ {#eq-lorenz}

消去了[[#eq-linear-einstein]]四项中的三项。

::: proposition 波动方程 {#prop-wave}
任何弱场都可以变到洛伦兹规范。在这一规范中，准确到一阶的爱因斯坦方程为

$$
\Box\bar h_{\mu\nu} = -\frac{16\pi G}{c^4}\,T_{\mu\nu} .
$$ {#eq-wave}
:::

::: proof
对[[#eq-gauge]]取迹，得$h' = h - 2\partial^\alpha\xi_\alpha$，所以$\bar h'_{\mu\nu} = \bar h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu + \eta_{\mu\nu}\partial^\alpha\xi_\alpha$。取散度，最后两项相消，得到

$$
\partial^\mu\bar h'_{\mu\nu} = \partial^\mu\bar h_{\mu\nu} - \Box\xi_\nu .
$$ {#eq-divergence-change}

选取$\xi_\nu$为方程$\Box\xi_\nu = \partial^\mu\bar h_{\mu\nu}$的解；这是源已知的波动方程，总是有解的。于是$\bar h'$满足[[#eq-lorenz]]，而[[#eq-linear-einstein]]化为$G_{\mu\nu} = -\tfrac12\Box\bar h_{\mu\nu}$。
:::

每个分量都满足速度为$c$的波动方程。规范还没有用尽：只要$\Box\xi_\nu = 0$，再作一次变换仍保持[[#eq-lorenz]]成立。下文就要用到这个**剩余规范自由度**。

::: quiz
某个区域内，度规扰动$h_{\mu\nu}$处处随时间振荡。下面哪一个发现能证明有引力波正在通过？
- [ ] 某个分量$h_{\mu\nu}$大于$10^{-20}$。
- [ ] $\bar h_{\mu\nu}$满足$\Box\bar h_{\mu\nu} = 0$。
- [x] 由它算出的线性黎曼张量在振荡。
- [ ] 它不能变到洛伦兹规范。
::: solution
根据[[#thm-gauge]]，只有曲率与坐标的选取无关。不管多大的分量都可能是纯规范，如[[#ex-ripple]]所示；取$v = c$时，那个涟漪甚至满足波动方程。而且任何弱场都可以变到洛伦兹规范。
:::
:::

## 稳恒源：引力的磁性 {#steady}

在让物体振荡之前，先对不随时间变化的源求解[[#eq-wave]]，比如匀速自转的恒星或行星。这时$\Box = \nabla^2$，每个分量都是一个泊松问题。对慢速物质，$T_{00} = \rho c^2$，$T_{0i} = -\rho cv_i$，而$T_{ij}$还要再乘上小因子$v^2/c^2$，可以略去。

第一个分量给出$\bar h_{00} = -4\Phi/c^2$，$\Phi$是牛顿势。因为$\bar h_{ij} = 0$，迹为$\bar h = 4\Phi/c^2$，于是$h_{00} = -2\Phi/c^2$，$h_{ij} = -2\Phi\,\delta_{ij}/c^2$，这就是[[general-relativity/einstein-equation#thm-newtonian]]中的静态弱场。新出现的部分是

$$
h_{0i}(\mathbf x) = -\frac{4G}{c^3}\int\frac{\rho v_i(\mathbf x')}{\lvert\mathbf x - \mathbf x'\rvert}\,\dd^3x' .
$$

质量流产生一个矢势，正如[[electrodynamics/magnetostatics]]中的电荷流那样，它在$r$很大时的展开也与磁偶极子相同。总动量$\int\rho v_i$为零；对稳恒流动，$\int\rho(x_jv_i + x_iv_j)\,\dd^3x$是$\int\rho x_ix_j$的变化率，所以$\int\rho(x_jv_i + x_iv_j)\,\dd^3x = 0$。因此$\int\rho x_jv_i$只剩反对称部分，而它就是角动量$\mathbf J$：

$$
h_{0i} = -\frac{2G}{c^3}\,\frac{(\mathbf J\times\mathbf x)_i}{r^3} .
$$ {#eq-gravitomagnetic}

::: proposition 伦泽–蒂林度规 {#prop-lense-thirring}
一个缓慢自转的物体，质量为$M$，角动量$J$沿$z$轴。在离它很远处，准确到$G$的一阶，

$$
\dd s^2 = -\Bigl(1 - \frac{2GM}{c^2r}\Bigr)c^2\dd t^2 + \Bigl(1 + \frac{2GM}{c^2r}\Bigr)\bigl(\dd r^2 + r^2\dd\theta^2 + r^2\sin^2\theta\,\dd\phi^2\bigr) - \frac{4GJ}{c^2r}\sin^2\theta\,\dd t\,\dd\phi .
$$ {#eq-lense-thirring}
:::

::: proof
代入$\Phi = -GM/r$和$2h_{0i}\,c\,\dd t\,\dd x^i$，其中$(\mathbf J\times\mathbf x)\cdot\dd\mathbf x = J(x\,\dd y - y\,\dd x) = Jr^2\sin^2\theta\,\dd\phi$。
:::

最后一项与克尔度规[[general-relativity/rotating-black-holes#eq-kerr]]在$r$很大时的极限一致，把克尔参数$a$认定为$J/(Mc)$，依据就在这里。慢速粒子感受到的这一项像是磁力。由$\Gamma^i{}_{00} = \partial_i\Phi/c^2$和$\Gamma^i{}_{0j} = \tfrac12(\partial_jh_{0i} - \partial_ih_{0j})$，测地线方程为

$$
\ddot{\mathbf x} = -\nabla\Phi + \mathbf v\times\mathbf B_g, \qquad \mathbf B_g = c\,\nabla\times\mathbf h_0 = -\frac{2G}{c^2r^3}\bigl[3(\mathbf J\cdot\mathbf n)\mathbf n - \mathbf J\bigr], \qquad \mathbf n = \frac{\mathbf x}{r},
$$ {#eq-gravitomagnetic-force}

其中$\mathbf h_0$的分量是$h_{0i}$。负号表示平行的质量流彼此排斥，与它们之间的牛顿吸引相反；平行的电流则是相互吸引的。这一效应使卫星的轨道平面缓慢转动，对LAGEOS卫星是每年$31$毫角秒（[[#exr-lageos]]）。

## 真空中的波：横向无迹规范 {#tt}

现在取$T_{\mu\nu} = 0$，考虑平面波

$$
\bar h_{\mu\nu} = A_{\mu\nu}\,e^{ik_\lambda x^\lambda},
$$

约定取实部。波动方程要求$k_\mu k^\mu = 0$：引力波以光速传播。洛伦兹规范要求$k^\mu A_{\mu\nu} = 0$。对称矩阵$A_{\mu\nu}$有十个分量，四个条件之后还剩六个，其中四个仍然只是规范。

::: theorem 横向无迹规范 {#thm-tt}
设$\bar h_{\mu\nu} = A_{\mu\nu}e^{ik_\lambda x^\lambda}$是洛伦兹规范中的真空平面波，沿$z$方向传播，$k^\mu = (\kappa, 0, 0, \kappa)$，$\kappa = \omega/c$。恰有一个剩余规范变换$\xi_\mu = -iB_\mu e^{ik_\lambda x^\lambda}$，使变换后$h_{0\mu} = 0$且$h = 0$。这时$h_{\mu\nu} = \bar h_{\mu\nu}$，并且

$$
h^{\mathrm{TT}}_{ij} = \begin{pmatrix} h_+ & h_\times & 0\\ h_\times & -h_+ & 0\\ 0 & 0 & 0\end{pmatrix}e^{ik_\lambda x^\lambda}, \qquad h_+ = \tfrac12(A_{11} - A_{22}), \quad h_\times = A_{12} .
$$ {#eq-tt}
:::

::: proof
因为$k_\lambda k^\lambda = 0$，所以$\Box\xi_\mu = 0$，洛伦兹规范得以保持。降下指标后$k_\mu = (-\kappa, 0, 0, \kappa)$，于是$k^\mu A_{\mu\nu} = 0$就是$A_{0\nu} = -A_{3\nu}$。因此凡带零指标的分量都由六个空间分量决定。由$\partial_\mu\xi_\nu = k_\mu B_\nu e^{ik_\lambda x^\lambda}$和[[#prop-wave]]的证明中$\bar h$的变换，

$$
A'_{\mu\nu} = A_{\mu\nu} - k_\mu B_\nu - k_\nu B_\mu + \eta_{\mu\nu}\,\kappa(B_0 + B_3).
$$

对六个空间分量逐一写出，

$$
\begin{aligned}
A'_{11} &= A_{11} + \kappa(B_0 + B_3), & A'_{22} &= A_{22} + \kappa(B_0 + B_3), & A'_{12} &= A_{12},\\
A'_{13} &= A_{13} - \kappa B_1, & A'_{23} &= A_{23} - \kappa B_2, & A'_{33} &= A_{33} + \kappa(B_0 - B_3).
\end{aligned}
$$

我们要求$A'_{3\nu} = 0$（等价于$A'_{0\nu} = 0$）且迹为零。条件$A'_{13} = A'_{23} = A'_{33} = 0$定出$B_1$、$B_2$和$B_0 - B_3$，条件$A'_{11} + A'_{22} = 0$定出$B_0 + B_3 = -(A_{11} + A_{22})/2\kappa$。四个$B_\mu$全部唯一确定。剩下的是$A'_{12} = A_{12}$和$A'_{11} = -A'_{22} = \tfrac12(A_{11} - A_{22})$。迹为零时，$\bar h_{\mu\nu} = h_{\mu\nu}$。
:::

十个分量，减四，再减四：引力波有**两种偏振**。一般的真空波是平面波的叠加，每一个平面波都可以这样处理。在物质内部这个论证不成立，因为那里$\Box\bar h_{\mu\nu} \neq 0$，不可能用满足$\Box\xi_\mu = 0$的$\xi_\mu$消去。

这两个振幅并不只是在某个方便的规范中剩下来的东西。在TT规范中，[[#eq-linear-riemann]]给出

$$
R_{0i0j} = -\frac{1}{2c^2}\,\ddot h^{\mathrm{TT}}_{ij},
$$ {#eq-wave-curvature}

而左端在任何规范中都相同。

### 投影算符

对沿$\mathbf n$方向传播的波，任一对称张量$S_{ij}$的TT部分可以这样求得：把两个指标都投影到垂直于$\mathbf n$的平面上，再减去迹：

$$
S^{\mathrm{TT}}_{ij} = \Lambda_{ij,kl}\,S_{kl}, \qquad \Lambda_{ij,kl} = P_{ik}P_{jl} - \tfrac12P_{ij}P_{kl}, \qquad P_{ij} = \delta_{ij} - n_in_j .
$$ {#eq-lambda}

当$\mathbf n = \hat{\mathbf z}$时，它给出$\tfrac12(S_{11} - S_{22})$和$S_{12}$，与[[#eq-tt]]完全一致。所以，只要在某个洛伦兹规范中知道了平面波，物理的场就是$\Lambda_{ij,kl}\bar h_{kl}$，不必真的去求规范矢量。这个算符使$\delta_{kl}$变为零，因为$\Lambda_{ij,kl}\delta_{kl} = P_{ij} - \tfrac12P_{ij}\cdot2 = 0$；因此把它作用于$h_{kl}$、$\bar h_{kl}$，还是作用于已去掉迹的张量，结果都一样。

### 波的转动

把$x$轴和$y$轴绕传播方向转过角度$\psi$，分量按$h'_{ij} = \mathsf R_{ik}\mathsf R_{jl}h_{kl}$变化。取$\mathsf R = \begin{pmatrix}\cos\psi & \sin\psi\\ -\sin\psi & \cos\psi\end{pmatrix}$，则

$$
h'_+ = h_+\cos2\psi + h_\times\sin2\psi, \qquad h'_\times = -h_+\sin2\psi + h_\times\cos2\psi .
$$ {#eq-spin-two}

对乘在$e^{ik_\lambda x^\lambda}$前面的复振幅来说，有两种组合只改变相位：若$h_\times = \pm ih_+$，则$h'_+ = e^{\pm2i\psi}h_+$。它们就是圆偏振态。坐标轴转过$\psi$时，振幅获得因子$e^{\pm is\psi}$的波，称其**螺旋度**为$\pm s$。对光$s = 1$；这里$s = 2$，在量子理论中，它们就是自旋为$2$的无质量粒子的两个状态。

::: widget gwring
pol: circular
h: 0.4
caption: 引力波穿过纸面时一圈自由检验质量的运动，图中的应变放大了约二十个数量级。圆偏振时，椭圆的形状不变而整体转动；但请盯住其中一个质量：它只在自己的平均位置附近绕一个小圆，没有哪个质量沿着圈跑。波经过一个周期，椭圆转半圈，这正是螺旋度为$2$的标志。再切换到加号偏振和叉号偏振，验证两种图样彼此相差$45^\circ$的转动。
:::

## 自由质量怎样运动 {#masses}

在TT规范中$\Gamma^i{}_{00} = \tfrac12(2\partial_0h_{i0} - \partial_ih_{00}) = 0$，所以静止的质量始终停在自己的坐标上。这并不意味着什么都没有发生。引力课程[[gravitation/gravitational-waves#thm-effect|算出了两个这样的质量之间固有距离的变化]]。下面换到实验室的角度来看同一件事，那里的位置是用尺子量的。

在自由下落观测者的**固有参考系**中，坐标$x^i$就是到她的固有距离，度规与平直时空的度规只相差曲率乘以$x^2$量级的项（[[general-relativity/tensors#thm-local-frame]]）。位于小位移$\xi^i$处的静止质量满足测地偏离方程[[general-relativity/curvature#eq-deviation]]，其中$u^\mu = (c, 0, 0, 0)$：

$$
\ddot\xi^i = -c^2R_{i0j0}\,\xi^j .
$$

曲率分量就是[[#eq-wave-curvature]]。它是在另一个规范中算出的，但线性黎曼张量在所有规范中都一样。于是

$$
\ddot\xi^i = \tfrac12\,\ddot h^{\mathrm{TT}}_{ij}\,\xi^j .
$$ {#eq-tidal}

准确到一阶，右端的$\xi^j$可以换成它的静止值，得$\xi^i(t) = \xi^i_0 + \tfrac12h^{\mathrm{TT}}_{ij}(t)\,\xi^j_0$，与TT规范中的计算一致。在这个参考系中，引力波就是一种牛顿式的潮汐力，无迹而且横向。这种描述在$\lvert\xi\rvert$远小于$\lambda/2\pi$时成立；TT坐标则没有这个限制。

::: example LIGO反射镜受到的潮汐力 {#ex-tidal}
一列加号偏振的引力波，$h = 1.0\times 10^{-21}$，$f = 150\,\mathrm{Hz}$，垂直射到一台探测器上，探测器的两臂沿$x$和$y$方向，长$4.0\,\mathrm{km}$。求曲率的振幅，以及同一条臂上两面反射镜的相对加速度。把它与月球在同样距离上产生的潮汐加速度比较，并解释月球为什么没有淹没信号。
::: solution
由[[#eq-wave-curvature]]，振幅为

$$
\lvert R_{0x0x}\rvert = \frac{(2\pi f)^2h}{2c^2} = \frac{(942.5\,\mathrm{s^{-1}})^2\times 10^{-21}}{2\times(2.998\times 10^8\,\mathrm{m/s})^2} = 4.9\times 10^{-33}\,\mathrm{m^{-2}},
$$

由[[#eq-tidal]]，相对加速度为

$$
c^2\lvert R_{0x0x}\rvert L = \tfrac12(2\pi f)^2hL = 1.8\times 10^{-12}\,\mathrm{m/s^2}.
$$

月球的潮汐场沿地月连线方向拉伸，大小为$2GM_{\text{月}}L/d^3 = 2\times 4.90\times 10^{12}\times 4000/(3.844\times 10^8)^3 = 6.9\times 10^{-10}\,\mathrm{m/s^2}$，是引力波的四百倍。但月球潮汐以小时计变化，引力波以毫秒计变化。把两者分开的是频率，不是大小；而且反射镜悬挂在共振频率约$1\,\mathrm{Hz}$的摆上，只有对远快于此的运动才算是自由质量。臂长$4\,\mathrm{km}$远小于$\lambda/2\pi = c/2\pi f = 318\,\mathrm{km}$，所以固有参考系的描述是可靠的。
:::
:::

## 运动的源发出的波 {#source}

波动方程[[#eq-wave]]与洛伦兹规范中电磁势的方程形式相同，在没有入射波的条件下解也相同，就是[[electrodynamics/radiation]]中的推迟势：

$$
\bar h_{\mu\nu}(t, \mathbf x) = \frac{4G}{c^4}\int\frac{T_{\mu\nu}\bigl(t - \lvert\mathbf x - \mathbf x'\rvert/c,\ \mathbf x'\bigr)}{\lvert\mathbf x - \mathbf x'\rvert}\,\dd^3x' .
$$ {#eq-retarded}

它满足洛伦兹规范，因为$\partial^\mu T_{\mu\nu} = 0$（[[#exr-lorenz]]）。

设源的尺度为$d$，内部速度为$v$，在$\mathbf n$方向上距离$r \gg d$处观测。这时$\lvert\mathbf x - \mathbf x'\rvert = r - \mathbf n\cdot\mathbf x' + O(d^2/r)$。分母中可以直接取$r$。推迟时刻中的修正$\mathbf n\cdot\mathbf x'/c$至多为$d/c$，而源变化的时间尺度是$d/v$。若$v \ll c$，这个修正可以忽略，看到的是源的各部分在同一推迟时刻的情形，于是

$$
\bar h_{ij}(t, \mathbf x) = \frac{4G}{c^4r}\int T_{ij}\bigl(t - r/c, \mathbf x'\bigr)\,\dd^3x' .
$$ {#eq-far-field}

我们只需要空间分量，因为TT部分是由它们构成的。守恒律把它们的积分化成一个容易求的量。

::: lemma 应力与质量的二阶矩 {#lem-virial}
若$T^{\mu\nu}$在有界区域之外为零，且$\partial_\mu T^{\mu\nu} = 0$，则

$$
\int T^{ij}\,\dd^3x = \frac12\,\frac{\dd^2}{\dd t^2}I_{ij}, \qquad I_{ij}(t) = \frac{1}{c^2}\int T^{00}x^ix^j\,\dd^3x .
$$ {#eq-virial}
:::

::: proof
两条守恒律是$\partial_0T^{00} = -\partial_kT^{k0}$和$\partial_0T^{0k} = -\partial_lT^{lk}$。对第一条求导并利用第二条，得$\partial_0^2T^{00} = \partial_k\partial_lT^{kl}$。乘以$x^ix^j$，分部积分两次。表面项在源外为零，而$\partial_k\partial_l(x^ix^j) = \delta^i_k\delta^j_l + \delta^i_l\delta^j_k$，所以

$$
\frac{1}{c^2}\frac{\dd^2}{\dd t^2}\int T^{00}x^ix^j\,\dd^3x = \int T^{kl}\,\partial_k\partial_l(x^ix^j)\,\dd^3x = 2\int T^{ij}\,\dd^3x .
$$
:::

对慢速物质，$T^{00} = \rho c^2$，$I_{ij} = \int\rho\,x_ix_j\,\dd^3x$是**质量的二阶矩**。它的无迹部分就是[[gravitation/gravitational-waves]]中的[[gravitation/gravitational-waves#def-quadrupole|约化四极矩]]：

$$
Q_{ij} = I_{ij} - \tfrac13\delta_{ij}I_{kk} = \int\rho\,\bigl(x_ix_j - \tfrac13\delta_{ij}\lvert\mathbf x\rvert^2\bigr)\,\dd^3x .
$$

::: theorem 四极公式 {#thm-quadrupole}
内部速度$v \ll c$的源，在$\mathbf n$方向上距离$r$处观测，若$r$远大于源的尺度和波长，则产生的场为

$$
h^{\mathrm{TT}}_{ij}(t) = \frac{2G}{c^4r}\,\Lambda_{ij,kl}(\mathbf n)\,\ddot Q_{kl}\Bigl(t - \frac rc\Bigr).
$$ {#eq-quadrupole}
:::

::: proof
把[[#eq-virial]]代入[[#eq-far-field]]，得$\bar h_{ij} = \frac{2G}{c^4r}\ddot I_{ij}(t - r/c)$。在远处，这在局部就是洛伦兹规范中沿$\mathbf n$传播的平面波，因为对因子$1/r$求导得到的项只有其余项的约$\lambda/2\pi r$倍。由[[#thm-tt]]和[[#eq-lambda]]，它的TT部分是$\Lambda_{ij,kl}\bar h_{kl}$，又因$\Lambda_{ij,kl}\delta_{kl} = 0$，可以把$I_{kl}$换成$Q_{kl}$。
:::

可见因子$2$的来历是：爱因斯坦方程中的$16\pi$，除以格林函数的$4\pi$，再除以[[#eq-virial]]中的$2$。

### 为什么没有单极辐射和偶极辐射

场的其他分量说明了为什么四极之前什么都没有。准确到$v/c$的最低几阶，[[#eq-retarded]]给出

$$
\bar h_{00} \approx \frac{4G}{c^4r}\Bigl[Mc^2 + c\,\mathbf n\cdot\mathbf P + \dots\Bigr], \qquad \bar h_{0i} \approx -\frac{4G}{c^3r}\bigl[P_i + \dots\bigr],
$$

其中$\mathbf P = \int\rho\mathbf v\,\dd^3x$是质量偶极矩$\int\rho\mathbf x\,\dd^3x$的变化率。把[[#eq-flat-conservation]]在源上积分，可知$M$和$\mathbf P$都是常量。这些项是静态的：它们就是源以及源的匀速运动所对应的牛顿场。电磁学中电荷也守恒，但没有什么定律使$\int\rho_{\mathrm{el}}\mathbf x\,\dd^3x$或其导数守恒，因为不同粒子的荷质比不同。对引力来说，“荷”就是质量本身，偶极矩的二阶导数是孤立物体所受的合力。电磁学中的下一个矩是磁偶极矩，它对应于$\int\rho\,\mathbf x\times\mathbf v\,\dd^3x = \mathbf J$，而这也是守恒的。

::: warning 漏掉了力
对双星，人们很容易想跳过[[#lem-virial]]，把两颗星的$T^{ij} = \sum mv^iv^j$直接代入[[#eq-far-field]]。这样得到的结果小了一半，即差一个因子$2$。对圆轨道，$\mu\dot x^2$的振荡部分是$-\tfrac12\mu a^2\omega^2\cos2\omega t$，而$\tfrac12\ddot I_{xx}$的振荡部分是$-\mu a^2\omega^2\cos2\omega t$。差额来自维系轨道的应力。对连在杆两端的两个重物，它是杆中的张力；对两颗恒星，它是引力场的应力，是$h$的二阶量，根本不出现在线性方程中。含$\ddot I_{ij}$的形式只需要$T^{00} \approx \rho c^2$，在两种情形下都正确。
:::

::: remark 靠引力维系的源
严格说来，[[#eq-flat-conservation]]不允许双星存在：照它的说法，自由的恒星只能沿直线运动。补救的办法是把精确的爱因斯坦方程写成$\Box\bar h^{\mu\nu} = -\frac{16\pi G}{c^4}(T^{\mu\nu} + t^{\mu\nu})$，坐标取成使$\partial_\mu\bar h^{\mu\nu} = 0$，所有非线性项都收进$t^{\mu\nu}$。于是$\partial_\mu(T^{\mu\nu} + t^{\mu\nu}) = 0$精确成立，[[#lem-virial]]可以用于两者之和。在慢速、弱束缚的源中，$t^{00}$只有$\rho c^2$的$v^2/c^2$倍，所以$I_{ij}$仍是质量的二阶矩，轨道也可以用牛顿力学的结果。场$t^{\mu\nu}$并不局限在源内，处理它缓慢的衰减需要小心；Poisson和Will的*Gravity*（2014）第6至11章对此有完整的论述。
:::

::: example LISA的一个食双星 {#ex-lisa}
ZTF J1539+5027是一对白矮星，质量为$0.610$和$0.210\,M_\odot$，每$414.8\,\mathrm{s}$相互绕行一圈，距离约$2.34\,\mathrm{kpc}$。它们会互相掩食，因为我们几乎是从侧面看这个轨道的：倾角$\iota = 84.2^\circ$。对任意倾角的圆轨道，求地球处的两种偏振；再算出这个系统的数值。
::: solution
设轨道在$xy$平面内，相对位置为$a(\cos\omega t, \sin\omega t, 0)$，约化质量为$\mu$。于是$I_{xx} = \tfrac12\mu a^2(1 + \cos2\omega t)$，$I_{yy} = \tfrac12\mu a^2(1 - \cos2\omega t)$，$I_{xy} = \tfrac12\mu a^2\sin2\omega t$，并且

$$
\ddot I_{xx} = -\ddot I_{yy} = -2\mu a^2\omega^2\cos2\omega t, \qquad \ddot I_{xy} = -2\mu a^2\omega^2\sin2\omega t .
$$

观测者在$\mathbf n = (\sin\iota, 0, \cos\iota)$方向。与$\mathbf n$垂直的两个单位矢量是$\mathbf p = (\cos\iota, 0, -\sin\iota)$和$\mathbf q = (0, 1, 0)$。在这组基中，由[[#eq-lambda]]，$h_+ = \frac{G}{c^4r}(\ddot I_{pp} - \ddot I_{qq})$，$h_\times = \frac{2G}{c^4r}\ddot I_{pq}$，其中$I_{pp} = I_{ij}p_ip_j$，其余类推。这里$\ddot I_{pp} = \cos^2\iota\,\ddot I_{xx}$，$\ddot I_{qq} = \ddot I_{yy}$，$\ddot I_{pq} = \cos\iota\,\ddot I_{xy}$，因此

$$
h_+ = -h_0\,\frac{1 + \cos^2\iota}{2}\cos2\omega t_r, \qquad h_\times = -h_0\cos\iota\,\sin2\omega t_r, \qquad h_0 = \frac{4G\mu a^2\omega^2}{c^4r},
$$ {#eq-binary-pattern}

其中$t_r = t - r/c$。用开普勒定律改写$h_0$，就得到[[gravitation/gravitational-waves]]中的[[gravitation/gravitational-waves#eq-binary-strain|含啁啾质量的公式]]。

再看数值：$\omega = 2\pi/414.8\,\mathrm{s} = 0.01515\,\mathrm{s^{-1}}$，$a = (GM/\omega^2)^{1/3} = 7.80\times 10^7\,\mathrm{m}$，是地月距离的五分之一。相对速度为$a\omega = 1.18\times 10^6\,\mathrm{m/s} = 0.0039c$，所以慢速运动的公式非常准确。取$\mu = 0.1562\,M_\odot$，$G\mu = 2.073\times 10^{19}\,\mathrm{m^3/s^2}$，$r = 7.22\times 10^{19}\,\mathrm{m}$，得

$$
h_0 = \frac{4\times 2.073\times 10^{19}\times(1.181\times 10^6)^2}{(2.998\times 10^8)^4\times 7.22\times 10^{19}} = 1.98\times 10^{-22}.
$$

轨道接近侧向，$\cos\iota = 0.101$，所以加号振幅为$1.00\times 10^{-22}$，叉号振幅只有$2.0\times 10^{-23}$。波的频率为$2/P = 4.8\,\mathrm{mHz}$，正处在空间探测器LISA频带的中部。
:::
:::

::: widget plot
f: (1 + cos(inc*pi/180)^2)/2*cos(2*x); cos(inc*pi/180)*sin(2*x)
x: 0, 2pi
y: -1.2, 1.2
piticks: true
sliders: inc=60:0:180:1
labels: $h_+/h_0$; $h_\times/h_0$
caption: [[#eq-binary-pattern]]的两种偏振（略去共同的负号）随轨道相位的变化，横轴为一圈轨道；滑块是倾角$\iota$，单位为度。轨道转一圈，波振荡两次。在$\iota = 0$处，两个振幅相等，相位差四分之一个波，是圆偏振。在$90^\circ$处，叉号波消失，加号波只有正面观看时的一半。超过$90^\circ$后叉号波变号，因为这时看到的轨道转向相反。能同时测出两种偏振的探测器，就能测出倾角。
:::

::: quiz
一颗完全球对称的恒星在剧烈脉动，半径每毫秒变化百分之十。对远处的探测器，四极公式预言什么？
- [ ] 频率$1\,\mathrm{kHz}$的强信号。
- [ ] 频率$2\,\mathrm{kHz}$的强信号，是脉动频率的两倍。
- [x] 任何频率上都没有信号。
- [ ] 只有来自两极方向的信号。
::: solution
由对称性，任何时刻都有$I_{ij} = \tfrac13\delta_{ij}I_{kk}$，所以$Q_{ij} = 0$。迹$I_{kk}$确实在振荡，但$\Lambda_{ij,kl}$把它去掉了。精确理论的结论相同：由伯克霍夫定理[[general-relativity/spherical-spacetimes#thm-birkhoff]]，恒星外部是静态的史瓦西度规。
:::
:::

## 波的能量 {#energy}

波携带能量吗？在线性理论中，这个问题没有答案。波的黎曼张量是一阶的，里奇张量为零。也不可能用度规的一阶导数构造出局域的能量密度，因为在任意选定的一点，总可以让这些导数为零。但波延展在许多个波长上，对若干个波长取的平均，不会因为在某一点上选择坐标而消失。

::: intuition 有摩擦的珠子
一根硬杆横在波的路径上，杆上套着两颗珠子，滑动时略有摩擦。杆靠弹性力保持长度不变，珠子则要按[[#eq-tidal]]运动。它们来回摩擦，杆和珠子都变热了。这些热总得有个来处。费曼（Richard Feynman）和邦迪（Hermann Bondi）在1957年提出的这个论证，使大多数物理学家不再怀疑引力波的真实性。剩下的问题是：能量有多少。
:::

把度规写成缓慢变化的**背景**加上波，$g_{\mu\nu} = g^{\mathrm B}_{\mu\nu} + h_{\mu\nu}$，再把真空方程按$h$的幂次展开：

$$
0 = R_{\mu\nu}[g] = R_{\mu\nu}[g^{\mathrm B}] + R^{(1)}_{\mu\nu} + R^{(2)}_{\mu\nu} + \dots
$$

在跨越若干个波长、而背景几乎不变的区域上取平均。一阶项是振荡的，平均为零。（度规的振荡部分还有二阶修正，出于同样的原因，它们的平均也为零。）剩下的式子说明，波使背景弯曲：

$$
R_{\mu\nu}[g^{\mathrm B}] = -\bigl\langle R^{(2)}_{\mu\nu}\bigr\rangle .
$$ {#eq-averaged}

关于平均，我们只需要一条规则。全导数的平均值等于边界值之差除以区域的尺度，可以忽略，因此可以分部积分：$\langle A\,\partial_\mu B\rangle = -\langle B\,\partial_\mu A\rangle$。

::: theorem 引力波的能量动量 {#thm-isaacson}
对若干个波长取平均后，真空中的波对背景的作用，相当于具有如下的能量动量张量：

$$
t_{\mu\nu} = \frac{c^4}{32\pi G}\bigl\langle\partial_\mu h^{\mathrm{TT}}_{ij}\,\partial_\nu h^{\mathrm{TT}}_{ij}\bigr\rangle, \qquad G_{\mu\nu}[g^{\mathrm B}] = \frac{8\pi G}{c^4}\,t_{\mu\nu} .
$$ {#eq-isaacson}
:::

::: proof
在几个波长的尺度上背景是平直的，我们用TT规范：$h = 0$，$\partial^\alpha h_{\alpha\beta} = 0$，$\Box h_{\alpha\beta} = 0$。准确到二阶，联络为$\Gamma^\rho{}_{\mu\nu} = \Gamma^{(1)\rho}{}_{\mu\nu} - h^{\rho\sigma}\Gamma^{(1)}_{\sigma\mu\nu}$，$\Gamma^{(1)}$由[[#eq-linear-gamma]]给出。里奇张量为

$$
R_{\mu\nu} = \partial_\lambda\Gamma^\lambda{}_{\mu\nu} - \partial_\nu\Gamma^\lambda{}_{\lambda\mu} + \Gamma^\lambda{}_{\lambda\sigma}\Gamma^\sigma{}_{\mu\nu} - \Gamma^\lambda{}_{\nu\sigma}\Gamma^\sigma{}_{\lambda\mu} .
$$

前两项的二阶部分是全导数，平均为零。第三项中，$\Gamma^{(1)\lambda}{}_{\lambda\sigma} = \tfrac12\partial_\sigma h = 0$。只有最后一项留下来：

$$
\bigl\langle R^{(2)}_{\mu\nu}\bigr\rangle = -\bigl\langle\Gamma^{(1)\lambda}{}_{\nu\sigma}\,\Gamma^{(1)\sigma}{}_{\mu\lambda}\bigr\rangle .
$$

把每个因子分成对称部分和反对称部分，

$$
2\Gamma^{(1)}_{\lambda\nu\sigma} = \partial_\nu h_{\lambda\sigma} + \bigl(\partial_\sigma h_{\lambda\nu} - \partial_\lambda h_{\sigma\nu}\bigr), \qquad 2\Gamma^{(1)}_{\sigma\mu\lambda} = \partial_\mu h_{\sigma\lambda} + \bigl(\partial_\lambda h_{\sigma\mu} - \partial_\sigma h_{\lambda\mu}\bigr),
$$

括号中的部分关于$\lambda\sigma$反对称。对称因子与反对称因子的交叉项为零。两个括号的乘积是

$$
2\,\partial_\sigma h_{\lambda\nu}\,\partial^\lambda h^\sigma{}_\mu - 2\,\partial_\sigma h_{\lambda\nu}\,\partial^\sigma h^\lambda{}_\mu ,
$$

分部积分后，它的平均值变为$-2\langle h_{\lambda\nu}\,\partial^\lambda\partial_\sigma h^\sigma{}_\mu\rangle + 2\langle h_{\lambda\nu}\,\Box h^\lambda{}_\mu\rangle$，在这个规范中为零。所以

$$
\bigl\langle R^{(2)}_{\mu\nu}\bigr\rangle = -\tfrac14\bigl\langle\partial_\mu h_{\alpha\beta}\,\partial_\nu h^{\alpha\beta}\bigr\rangle .
$$ {#eq-second-order}

它的迹为$-\tfrac14\langle\partial_\mu h_{\alpha\beta}\,\partial^\mu h^{\alpha\beta}\rangle = \tfrac14\langle h_{\alpha\beta}\Box h^{\alpha\beta}\rangle = 0$。于是由[[#eq-averaged]]，背景满足$R[g^{\mathrm B}] = 0$和$G_{\mu\nu}[g^{\mathrm B}] = \tfrac14\langle\partial_\mu h_{\alpha\beta}\partial_\nu h^{\alpha\beta}\rangle$。在TT规范中只有空间分量有贡献；再乘以$c^4/8\pi G$即可。
:::

这就是**艾萨克森张量**。用同样的两条规则可知它是守恒的，$\partial^\mu t_{\mu\nu} = 0$。计算虽然在TT规范中进行，但这个平均值在此精度内是规范不变的（Isaacson 1968；Misner、Thorne和Wheeler，§35.15）。对沿$z$方向传播的波，$h_{ij}$只依赖$t - z/c$，因而$t^{00} = t^{0z}$：能量以光速传播。单位时间通过单位面积的能量为

$$
F = c\,t^{00} = \frac{c^3}{32\pi G}\bigl\langle\dot h^{\mathrm{TT}}_{ij}\,\dot h^{\mathrm{TT}}_{ij}\bigr\rangle = \frac{c^3}{16\pi G}\bigl\langle\dot h_+^2 + \dot h_\times^2\bigr\rangle .
$$ {#eq-flux}

::: example GW150914有多亮？ {#ex-flux}
在峰值前不久，这个首次探测到的信号的应变约为$1.0\times 10^{-21}$，频率为$150\,\mathrm{Hz}$。按单一偏振求地球处的能流密度，并求能流密度相同的无线电波的电场振幅。
::: solution
对$h_+ = h\cos2\pi ft$，平均值$\langle\dot h_+^2\rangle$为$\tfrac12(2\pi f)^2h^2$。前面的系数是$c^3/16\pi G = 8.03\times 10^{33}\,\mathrm{J\,s/m^2}$，所以

$$
F = 8.03\times 10^{33}\times\tfrac12\times(942.5)^2\times 10^{-42}\,\mathrm{W/m^2} = 3.6\times 10^{-3}\,\mathrm{W/m^2},
$$

与满月的光差不多，而事件发生在十多亿光年之外。能流密度相同的无线电波满足$\tfrac12E^2/(\mu_0c) = F$，即$E = \sqrt{2\times 376.7\times 3.6\times 10^{-3}} = 1.6\,\mathrm{V/m}$，任何接收机都能收到。引力波却只使$4\,\mathrm{km}$的臂移动了$2\times 10^{-18}\,\mathrm{m}$。能量很平常，微弱的是耦合，因为$c^3/G$很大。
:::
:::

## 源的功率 {#power}

推导本章开头那个公式所需的一切，现在都已齐备。

::: theorem 四极辐射的光度 {#thm-luminosity}
慢速运动的源以引力波形式辐射的功率为

$$
P = \frac{G}{5c^5}\bigl\langle\dddot Q_{ij}\,\dddot Q_{ij}\bigr\rangle .
$$ {#eq-luminosity}
:::

::: proof
把[[#eq-quadrupole]]代入[[#eq-flux]]，在半径为$r$的球面上积分。算符$\Lambda$是投影：对对称的$S$，有$\Lambda_{ij,kl}\Lambda_{ij,mn}S_{kl}S_{mn} = \Lambda_{kl,mn}S_{kl}S_{mn}$，所以

$$
P = r^2\,\frac{c^3}{32\pi G}\Bigl(\frac{2G}{c^4r}\Bigr)^2\int\Lambda_{ij,kl}(\mathbf n)\,\dd\Omega\,\bigl\langle\dddot Q_{ij}\dddot Q_{kl}\bigr\rangle = \frac{G}{8\pi c^5}\int\Lambda_{ij,kl}(\mathbf n)\,\dd\Omega\,\bigl\langle\dddot Q_{ij}\dddot Q_{kl}\bigr\rangle .
$$

用$P_{ij} = \delta_{ij} - n_in_j$展开$\Lambda$。对对称无迹的$S_{ij}$，

$$
\Lambda_{ij,kl}S_{ij}S_{kl} = S_{ij}S_{ij} - 2n_jn_kS_{ij}S_{ik} + \tfrac12n_in_jn_kn_l\,S_{ij}S_{kl} .
$$

角度积分由对称性即可求出。$n_in_j$的积分必是$\delta_{ij}$的倍数，迹为$4\pi$。$n_in_jn_kn_l$的积分必是全对称的，把两对指标缩并后又得到$4\pi$：

$$
\int n_in_j\,\dd\Omega = \frac{4\pi}{3}\delta_{ij}, \qquad \int n_in_jn_kn_l\,\dd\Omega = \frac{4\pi}{15}\bigl(\delta_{ij}\delta_{kl} + \delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}\bigr).
$$

因为$S$无迹，三项的积分之和为

$$
4\pi\Bigl(1 - \frac23 + \frac12\cdot\frac{2}{15}\Bigr)S_{ij}S_{ij} = \frac{8\pi}{5}\,S_{ij}S_{ij},
$$

而$\frac{G}{8\pi c^5}\cdot\frac{8\pi}{5} = \frac{G}{5c^5}$。
:::

$5$来自几何：对方向取平均后，四极矩的平方在投影后留下五分之二。常数$G/c^5 = 2.76\times 10^{-53}\,\mathrm{W^{-1}}$使一切实验室源都毫无希望。

### 双星

对[[#ex-lisa]]中的圆轨道双星，$\dddot Q_{ij}\dddot Q_{ij} = 32\,\mu^2a^4\omega^6$，于是

$$
P = \frac{32}{5}\,\frac{G}{c^5}\,\mu^2a^4\omega^6 .
$$ {#eq-circular-power}

这一损失对轨道的影响，就是[[gravitation/gravitational-waves]]中的[[gravitation/gravitational-waves#thm-chirp|啁啾]]。辐射不是各向同性的。把[[#eq-binary-pattern]]代入[[#eq-flux]]，

$$
\deriv{P}{\Omega} = \frac{2G\mu^2a^4\omega^6}{\pi c^5}\Bigl[\Bigl(\frac{1 + \cos^2\iota}{2}\Bigr)^2 + \cos^2\iota\Bigr].
$$ {#eq-angular-power}

方括号沿轴向为$2$，在轨道平面内为$\tfrac14$，平均为$\tfrac45$。同一个双星，正面看比侧面看亮八倍，所以探测星表中正面朝向的系统比随机样本中的多。

在偏心轨道上，恒星在近星点运动得最快，而$\dddot Q_{ij}$依赖于速度的高次幂。对偏心率为$e$、半长轴为$a$的开普勒椭圆求[[#eq-luminosity]]的平均，彼得斯（Peters）和马修斯（Mathews）在1963年得到

$$
P = \frac{32}{5}\,\frac{G^4}{c^5}\,\frac{m_1^2m_2^2M}{a^5}\,F(e), \qquad F(e) = \frac{1 + \frac{73}{24}e^2 + \frac{37}{96}e^4}{(1 - e^2)^{7/2}} .
$$ {#eq-peters}

这个平均是对偏近点角的初等积分，计算见Maggiore（2007）§4.1.2。如果想确认这些分数，可以用[[computation/integrating-motion]]的方法对某个$e$值作数值检验。

::: widget plot
f: log10((1 + 73/24*x^2 + 37/96*x^4)/(1 - x^2)^3.5); log10((1 + 7/8*x^2)/(1 - x^2)^2)
x: 0, 0.95
y: 0, 4.2
labels: 能量，$\log_{10}F(e)$; 角动量，$\log_{10}\bigl[(1 + \tfrac78e^2)/(1 - e^2)^2\bigr]$
caption: 半长轴固定时，偏心率$e$（横轴）怎样增大[[#eq-peters]]和[[#eq-peters-j]]的损失，纵轴为对数标度。在赫尔斯–泰勒轨道的$e = 0.617$处读出$1.07$，即$12$倍。在$e = 0.9$处，能量损失增大到一千倍以上，角动量损失只增大到$47$倍。轨道之所以变圆，原因就在这个差距：大部分辐射在近星点附近发出，在那里轨道失去的能量多，失去的角动量少。
:::

::: example 每圈三毫米 {#ex-hulse-taylor}
PSR B1913+16的两个质量为$1.438$和$1.390\,M_\odot$，周期为$27\,907\,\mathrm{s}$，$e = 0.6171$。求辐射功率和每圈半长轴的变化。
::: solution
由开普勒定律，$a = (GMP_b^2/4\pi^2)^{1/3} = 1.949\times 10^9\,\mathrm{m}$，不到三个太阳半径。这样大小的圆轨道辐射的功率为

$$
\frac{32}{5}\,\frac{(GM_\odot)^5}{G\,c^5a^5}\,(1.438\times 1.390)^2\times 2.828 = 6.55\times 10^{23}\,\mathrm{W},
$$

再乘以$F(0.6171) = 11.85$，得$P = 7.76\times 10^{24}\,\mathrm{W}$。轨道能量为$E = -Gm_1m_2/2a = -1.353\times 10^{41}\,\mathrm{J}$。因为$a \propto 1/\lvert E\rvert$，

$$
\frac{\dot a}{a} = -\frac{P}{\lvert E\rvert} = -5.74\times 10^{-17}\,\mathrm{s^{-1}}, \qquad \Delta a = -5.74\times 10^{-17}\times 1.949\times 10^9\times 27\,907\,\mathrm{m} = -3.1\,\mathrm{mm}
$$

这是每圈的变化，合每年$3.5\,\mathrm{m}$。这就是本章开头的那个数，现在它的来历一直追溯到了爱因斯坦方程。观测上，它表现为周期每秒缩短$2.4\times 10^{-12}$秒，这正是[[gravitation/gravitational-waves]]中[[gravitation/gravitational-waves#ex-hulse-taylor|拿来与计时数据比较的数值]]。
:::
:::

### 角动量与对源的反作用

能量必定来自源。准确到最低阶，场对慢速源的反作用是一个牛顿力，它的势为（由William Burke和索恩（Kip Thorne）导出，见Misner、Thorne和Wheeler第36章）

$$
\Phi_{\mathrm{RR}} = \frac{G}{5c^5}\,\frac{\dd^5Q_{ij}}{\dd t^5}\,x_ix_j .
$$ {#eq-reaction}

它很像加速电荷所受的自作用力：含有奇数次时间导数，因此时间反演时变号。

::: proposition 角动量的损失 {#prop-angular}
慢速源损失角动量的平均速率为

$$
\deriv{J_i}{t} = -\frac{2G}{5c^5}\,\varepsilon_{ijk}\bigl\langle\ddot Q_{jl}\,\dddot Q_{kl}\bigr\rangle .
$$ {#eq-angular-loss}
:::

::: proof
接受[[#eq-reaction]]，先用能量检验它。这个力对物质做功的功率为

$$
-\int\rho\,v_i\,\partial_i\Phi_{\mathrm{RR}}\,\dd^3x = -\frac{2G}{5c^5}\,Q^{(5)}_{ij}\int\rho\,v_ix_j\,\dd^3x = -\frac{G}{5c^5}\,Q^{(5)}_{ij}\,\dot Q_{ij},
$$

因为$\int\rho(v_ix_j + x_iv_j) = \dot I_{ij}$，而迹的部分不起作用。分部积分两次，得$-\frac{G}{5c^5}\langle\dddot Q_{ij}\dddot Q_{ij}\rangle$，恰为光度的负值。力矩为

$$
-\varepsilon_{ijk}\int\rho\,x_j\,\partial_k\Phi_{\mathrm{RR}}\,\dd^3x = -\frac{2G}{5c^5}\,\varepsilon_{ijk}\,Q^{(5)}_{kl}I_{jl} ,
$$

其中$I_{jl}$的迹部分给出$\varepsilon_{ijk}Q^{(5)}_{kj} = 0$。再把两个导数从$Q^{(5)}_{kl}$移到$Q_{jl}$上。
:::

对圆轨道双星，结果是$\dot J = -P/\omega$，以角速度$\omega$刚性转动的辐射图样必定如此。对椭圆轨道，平均值为

$$
\deriv{J}{t} = -\frac{32}{5}\,\frac{G^{7/2}}{c^5}\,\frac{m_1^2m_2^2M^{1/2}}{a^{7/2}}\,\frac{1 + \frac78e^2}{(1 - e^2)^2},
$$ {#eq-peters-j}

由它和[[#eq-peters]]可知，偏心率随轨道一起衰减（[[#exr-circular]]）。

## 线性理论的边界 {#beyond}

推导中用了两个假设：弱场和慢速。对束缚系统，这两者是一回事，因为$v^2/c^2 \sim GM/c^2a$。赫尔斯–泰勒双星的$x \equiv (GM\omega/c^3)^{2/3} \approx 2\times 10^{-6}$，修正远小于衰减测量所能分辨的程度。而对GW150914，波的频率才到$35\,\mathrm{Hz}$时，就有$x = 0.113$，$v/c = 0.34$。**后牛顿**展开给出这些修正。对圆轨道，记$\nu = \mu/M$，频率的增长为

$$
\dot\omega = \frac{96}{5}\,\nu\,\Bigl(\frac{GM\omega}{c^3}\Bigr)^{5/3}\omega^2\Bigl[1 - \Bigl(\frac{743}{336} + \frac{11}{4}\nu\Bigr)x + 4\pi\,x^{3/2} + \dots\Bigr].
$$

取$x = 0.113$和$\nu = \tfrac14$，第二项和第三项分别为$-0.33$和$+0.48$：这个级数几乎派不上用场，频率越高情况越糟。$4\pi x^{3/2}$一项是新的效应，称为**尾迹**：一部分波被源周围的曲率散射，到得晚，落在光锥内部。目前已知的项到$x^{9/2}$为止。最后几圈轨道和并合需要在计算机上求解完整的方程。程序不稳定的难题延续了几十年，直到2005年，Frans Pretorius才第一次算完一对黑洞从绕转到并合的全过程，几个月内又有两个小组成功。信号以克尔黑洞的阻尼振荡告终（[[general-relativity/rotating-black-holes]]），整个事件的能量可以用面积定理[[general-relativity/rotating-black-holes#thm-area]]来检验。

::: history 四十年的怀疑
爱因斯坦（Albert Einstein）在1916年由线性化方程得到了引力波，但其中有一个错误，使球对称的源也会辐射。1918年他改正了错误，给出四极公式，不过仍差一个因子$2$，由爱丁顿（Arthur Eddington）在1922年改正。同在1918年，伦泽（Josef Lense）和蒂林（Hans Thirring）求出了旋转物体的场。这些波是不是仅仅属于坐标，一直有争议。1936年，爱因斯坦本人和罗森（Nathan Rosen）曾一度以为证明了引力波不存在。

问题得到解决的时候，还没有人敢指望探测到什么。1956年，皮拉尼（Felix Pirani）指出，探测器测量的是通过测地偏离表现出来的黎曼张量。1957年1月在教堂山召开的会议上，费曼用这个结果提出了有摩擦的珠子这一论证（“粘珠论证”），邦迪在同年发表了它。1962年，邦迪、M. G. J. van der Burg、A. W. K. Metzner以及萨克斯（Rainer Sachs）在完整的非线性理论中证明，发出引力波的孤立源会损失质量。1963年，彼得斯（Philip Peters）和马修斯（Jon Mathews）处理了双星问题；1968年，艾萨克森（Richard Isaacson）给出了平均的能量动量张量，六年之后，双星脉冲星才被发现。
:::

## 后续内容 {#leads}

本章把度规分成背景和波的做法，也用来研究黑洞和膨胀宇宙的微小扰动。在[[general-relativity/cosmological-spacetimes]]中，背景是FLRW度规，人们预期暴胀在其上留下了引力波。探测器、波源以及双星脉冲星衰减的测量，见[[gravitation/gravitational-waves]]。后牛顿理论的完整论述见Poisson和Will（2014），探测器与波源见Maggiore（2007）。

::: summary
- 准确到$h_{\mu\nu}$的一阶，曲率是二阶导数之和[[#eq-linear-riemann]]，在$h_{\mu\nu} \to h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu$下不变。只有曲率在振荡，振荡的度规才是波。
- 在洛伦兹规范$\partial^\mu\bar h_{\mu\nu} = 0$中，爱因斯坦方程为$\Box\bar h_{\mu\nu} = -(16\pi G/c^4)T_{\mu\nu}$。稳恒自转给出$h_{0i} = -(2G/c^3r^3)(\mathbf J\times\mathbf x)_i$，即引力磁性。
- 真空波有$10 - 4 - 4 = 2$种偏振，横向、无迹，螺旋度为$\pm2$。投影算符$\Lambda_{ij,kl}$把它们提取出来，探测器感受到的是$R_{0i0j} = -\ddot h^{\mathrm{TT}}_{ij}/2c^2$。
- 守恒律给出$\int T^{ij}\dd^3x = \tfrac12\ddot I_{ij}$，从而$h^{\mathrm{TT}}_{ij} = (2G/c^4r)\,\ddot Q^{\mathrm{TT}}_{ij}(t - r/c)$。质量、动量和角动量守恒排除了更低的多极辐射。
- 二阶里奇张量的平均值给出波的能量动量张量$t_{\mu\nu} = (c^4/32\pi G)\langle\partial_\mu h_{ij}\partial_\nu h_{ij}\rangle$和能流密度$(c^3/16\pi G)\langle\dot h_+^2 + \dot h_\times^2\rangle$。
- 功率为$(G/5c^5)\langle\dddot Q_{ij}\dddot Q_{ij}\rangle$。圆轨道双星辐射$(32/5)(G/c^5)\mu^2a^4\omega^6$，沿轴向最强；偏心率使它再乘以$F(e)$。
- 公式要求$v \ll c$。致密双星临近并合时，需要后牛顿修正和数值相对论。
:::

## 习题 {#exercises}

::: exercise 转过角度的探测器 {level=1 check="0.5"}
一列波相对于$x$、$y$轴有$h_+ = h$和$h_\times = 0$。某探测器两臂所在的轴绕传播方向转过了$30^\circ$。在探测器的轴上，加号振幅是$h$的多少倍？
::: solution
由[[#eq-spin-two]]，$h'_+ = h\cos60^\circ = 0.5\,h$。其余部分表现为$h'_\times = -h\sin60^\circ = -0.866\,h$，这两条臂对它毫无反应。若转过$45^\circ$，探测器什么也看不到。
:::
:::

::: exercise 白矮星双星的能流 {level=1 check="3.8e-14"}
利用[[#ex-lisa]]的振幅，即频率$4.82\,\mathrm{mHz}$处的$h_+ = 1.00\times 10^{-22}$和$h_\times = 2.0\times 10^{-23}$，求地球处的能流密度，以$\mathrm{W/m^2}$为单位，取两位有效数字。
::: solution
两种偏振都是正弦式的，所以$\langle\dot h_+^2 + \dot h_\times^2\rangle = \tfrac12(2\pi f)^2(h_+^2 + h_\times^2)$。取$2\pi f = 0.03028\,\mathrm{s^{-1}}$和$h_+^2 + h_\times^2 = 1.04\times 10^{-44}$，由[[#eq-flux]]得

$$
F = 8.03\times 10^{33}\times\tfrac12\times 9.17\times 10^{-4}\times 1.04\times 10^{-44}\,\mathrm{W/m^2} = 3.8\times 10^{-14}\,\mathrm{W/m^2}.
$$
:::
:::

::: exercise 脉冲星上的一座山 {level=2 check="7.3e27"}
蟹状星云脉冲星每秒自转$29.6$圈。设它绕赤道面内两条主轴的转动惯量相差$\eps I$，其中$I = 1.0\times 10^{38}\,\mathrm{kg\,m^2}$是绕自转轴的转动惯量，$\eps = 1.0\times 10^{-5}$。求它以引力波形式辐射的功率，以瓦为单位，取两位有效数字。该脉冲星损失转动能的功率为$4.3\times 10^{31}\,\mathrm{W}$；要用引力波解释全部损失，$\eps$应为多少？
::: hint
沿星体主轴的转动惯量与质量二阶矩之间的关系为$I^{\mathrm{inertia}}_x - I^{\mathrm{inertia}}_y = -(I_{xx} - I_{yy})$。把转动的$I_{ij}$与双星的比较。
:::
::: solution
在星体参考系中，沿赤道面内两条主轴的质量二阶矩相差$\eps I$。以$\Omega$自转时，$I_{xx} = \text{const} + \tfrac12\eps I\cos2\Omega t$，$I_{yy} = \text{const} - \tfrac12\eps I\cos2\Omega t$，$I_{xy} = \tfrac12\eps I\sin2\Omega t$。这就是把双星的$\mu a^2$换成$\eps I$，因此[[#eq-circular-power]]变为

$$
P = \frac{32}{5}\,\frac{G}{c^5}\,\eps^2I^2\Omega^6 .
$$

由$\Omega = 186.0\,\mathrm{s^{-1}}$，$\Omega^6 = 4.138\times 10^{13}\,\mathrm{s^{-6}}$，得

$$
P = 6.4\times 2.756\times 10^{-53}\times 10^{-10}\times 10^{76}\times 4.138\times 10^{13}\,\mathrm{W} = 7.3\times 10^{27}\,\mathrm{W}.
$$

若要带走全部自转减慢的功率，需要$\eps = 10^{-5}\sqrt{4.3\times 10^{31}/7.3\times 10^{27}} = 7.7\times 10^{-4}$。LIGO和Virgo的搜寻没有发现信号，表明引力波至多带走自转减慢功率的约万分之一，因此$\eps$小于约$10^{-5}$。
:::
:::

::: exercise 弹簧上的质量 {level=2}
两个相等的质量沿$z$轴关于公共中心振动，只有$I_{zz}(t)$不为零。证明：与轴成$\theta$角的观测者接收到纯加号偏振的波，$h_+ = \frac{G}{c^4r}\ddot I_{zz}\sin^2\theta$（符号对应于轴$\mathbf p$取在$\mathbf n$与$z$所张的平面内）。把能流对方向积分，验证[[#eq-luminosity]]。
::: solution
取$\mathbf n = (\sin\theta, 0, \cos\theta)$，$\mathbf p = (\cos\theta, 0, -\sin\theta)$，$\mathbf q = (0, 1, 0)$，唯一不为零的投影是$I_{pp} = \sin^2\theta\,I_{zz}$。所以$h_+ = \frac{G}{c^4r}(\ddot I_{pp} - \ddot I_{qq}) = \frac{G}{c^4r}\sin^2\theta\,\ddot I_{zz}$，$h_\times = \frac{2G}{c^4r}\ddot I_{pq} = 0$。沿轴向没有辐射，从那里看，运动正对着视线。由[[#eq-flux]]，

$$
P = r^2\int F\,\dd\Omega = \frac{c^3}{16\pi G}\,\frac{G^2}{c^8}\,\langle\dddot I_{zz}^2\rangle\int\sin^4\theta\,\dd\Omega = \frac{G}{16\pi c^5}\cdot\frac{32\pi}{15}\,\langle\dddot I_{zz}^2\rangle = \frac{2G}{15c^5}\langle\dddot I_{zz}^2\rangle,
$$

其中用到$\int_0^\pi\sin^5\theta\,\dd\theta = 16/15$。另一方面，$Q_{ij} = I_{zz}\diag(-\tfrac13, -\tfrac13, \tfrac23)$，所以$\dddot Q_{ij}\dddot Q_{ij} = \tfrac69\dddot I_{zz}^2 = \tfrac23\dddot I_{zz}^2$，[[#eq-luminosity]]给出$\frac{G}{5c^5}\cdot\frac23\langle\dddot I_{zz}^2\rangle$，两者相同。
:::
:::

::: exercise 从辐射图样到32/5 {level=2 check="32/5"}
把[[#eq-angular-power]]对所有方向积分。$G\mu^2a^4\omega^6/c^5$前面的系数是多少？
::: solution
令$u = \cos\iota$，

$$
\int\Bigl[\frac{(1 + u^2)^2}{4} + u^2\Bigr]\dd\Omega = 2\pi\int_{-1}^{1}\Bigl(\frac14 + \frac32u^2 + \frac14u^4\Bigr)\dd u = 2\pi\Bigl(\frac12 + 1 + \frac{1}{10}\Bigr) = \frac{16\pi}{5}.
$$

乘以$2/\pi$得$32/5$，与[[#eq-circular-power]]一致。方括号的平均值为$\frac{16\pi}{5}/4\pi = \tfrac45$，所以轴向的观测者看到的是平均值的$2.5$倍。
:::
:::

::: exercise 卫星轨道面的转动 {level=2 #exr-lageos check="30.7"}
证明：力[[#eq-gravitomagnetic-force]]使半径为$a$的圆轨道的轨道平面绕$\mathbf J$进动，角速度为$2GJ/c^2a^3$。对LAGEOS卫星，$a = 1.2270\times 10^7\,\mathrm{m}$，地球的$J = 5.86\times 10^{33}\,\mathrm{kg\,m^2/s}$，求进动的数值，以毫角秒每年为单位。
::: hint
计算单位质量所受的力矩$\mathbf x\times(\mathbf v\times\mathbf B_g)$，并对一圈轨道取平均，其中$\mathbf v = \omega\,\hat{\boldsymbol\ell}\times\mathbf x$，$\langle n_in_j\rangle = \tfrac12(\delta_{ij} - \hat\ell_i\hat\ell_j)$。
:::
::: solution
在圆轨道上$\mathbf x\cdot\mathbf v = 0$，所以$\mathbf x\times(\mathbf v\times\mathbf B_g) = \mathbf v(\mathbf x\cdot\mathbf B_g)$，而$\mathbf x\cdot\mathbf B_g = -\frac{2G}{c^2a^2}(3 - 1)\,\mathbf J\cdot\mathbf n = -\frac{4G}{c^2a^2}\,\mathbf J\cdot\mathbf n$。由$\mathbf v = a\omega\,\hat{\boldsymbol\ell}\times\mathbf n$，平均值为

$$
\langle\mathbf v\,(\mathbf J\cdot\mathbf n)\rangle = a\omega\,\hat{\boldsymbol\ell}\times\langle\mathbf n(\mathbf n\cdot\mathbf J)\rangle = \tfrac12a\omega\,\hat{\boldsymbol\ell}\times\mathbf J ,
$$

因为$\langle n_in_j\rangle J_j$中沿$\hat{\boldsymbol\ell}$的部分在叉乘中消失。单位质量的轨道角动量为$\boldsymbol\ell = a^2\omega\,\hat{\boldsymbol\ell}$，所以

$$
\dot{\boldsymbol\ell} = -\frac{4G}{c^2a^2}\cdot\frac{a\omega}{2}\,\hat{\boldsymbol\ell}\times\mathbf J = \frac{2G}{c^2a^3}\,\mathbf J\times\boldsymbol\ell ,
$$

这是绕$\mathbf J$的进动，方向与地球自转方向相同。数值上$2GJ/c^2a^3 = 4.71\times 10^{-15}\,\mathrm{rad/s}$，即每年$30.7$毫角秒。轨道的交点每年移动$1.8\,\mathrm{m}$。对两颗LAGEOS卫星的激光测距已在约百分之十的精度上证实了这一效应；困难在于把它与地球扁率引起的进动分开，后者要大一千万倍。
:::
:::

::: exercise 推迟解满足洛伦兹规范 {level=2 #exr-lorenz}
证明：若$T_{\mu\nu}$守恒且在有界区域之外为零，则推迟解[[#eq-retarded]]满足$\partial^\mu\bar h_{\mu\nu} = 0$。
::: hint
作代换$\mathbf x' = \mathbf x - \mathbf s$，使导数只作用于$T_{\mu\nu}$。
:::
::: solution
把积分变量换成$\mathbf s = \mathbf x - \mathbf x'$：

$$
\bar h_{\mu\nu}(t, \mathbf x) = \frac{4G}{c^4}\int\frac{1}{\lvert\mathbf s\rvert}\,T_{\mu\nu}\bigl(t - \lvert\mathbf s\rvert/c,\ \mathbf x - \mathbf s\bigr)\,\dd^3s .
$$

现在$t$和$\mathbf x$只出现在$T_{\mu\nu}$的自变量中；在$\mathbf s$固定时，对$t$或$\mathbf x$求导，就是$T_{\mu\nu}$对它自己的第一个或第二个自变量求导。被积函数在$\mathbf s$的一个有界区域之外为零，$1/\lvert\mathbf s\rvert$在原点处可积，所以可以在积分号下求导：

$$
\partial^\mu\bar h_{\mu\nu}(t, \mathbf x) = \frac{4G}{c^4}\int\frac{1}{\lvert\mathbf s\rvert}\,(\partial^\mu T_{\mu\nu})\bigl(t - \lvert\mathbf s\rvert/c,\ \mathbf x - \mathbf s\bigr)\,\dd^3s = 0 .
$$
:::
:::

::: exercise 没有曲率就没有波 {level=3 #exr-converse}
证明[[#thm-gauge]]的逆命题：若$h_{\mu\nu}$的线性黎曼张量在整个闵可夫斯基空间中为零，则存在$\xi_\mu$，使$h_{\mu\nu} = -\partial_\mu\xi_\nu - \partial_\nu\xi_\mu$。
::: hint
把曲率写成$\partial_\mu\Gamma_{\rho\nu\sigma} - \partial_\nu\Gamma_{\rho\mu\sigma}$，并两次利用下面的事实：在整个$\R^4$上满足$\partial_\mu w_\nu = \partial_\nu w_\mu$的场$w_\nu$是某个函数的梯度。
:::
::: solution
设$\Gamma_{\rho\nu\sigma} = \tfrac12(\partial_\nu h_{\rho\sigma} + \partial_\sigma h_{\rho\nu} - \partial_\rho h_{\nu\sigma})$。曲率为零意味着$\partial_\mu\Gamma_{\rho\nu\sigma} = \partial_\nu\Gamma_{\rho\mu\sigma}$。对每一对固定的$\rho$、$\sigma$，这说明$w_\nu = \Gamma_{\rho\nu\sigma}$的旋度为零，所以存在函数$M_{\rho\sigma}$，使

$$
\Gamma_{\rho\nu\sigma} = \partial_\nu M_{\rho\sigma} .
$$

把$\Gamma$的定义与交换$\rho$、$\sigma$后的式子相加，得$\Gamma_{\rho\nu\sigma} + \Gamma_{\sigma\nu\rho} = \partial_\nu h_{\rho\sigma}$。因此$\partial_\nu(h_{\rho\sigma} - M_{\rho\sigma} - M_{\sigma\rho}) = 0$；每个$M_{\rho\sigma}$本来就只确定到相差一个常数，可以选取这些常数，使

$$
h_{\rho\sigma} = M_{\rho\sigma} + M_{\sigma\rho} .
$$

其次，$\Gamma_{\rho\nu\sigma}$关于$\nu$和$\sigma$对称，所以$\partial_\nu M_{\rho\sigma} = \partial_\sigma M_{\rho\nu}$。对固定的$\rho$，这又是旋度为零，这次是$w_\sigma = M_{\rho\sigma}$，因此存在函数$\xi_\rho$，使$M_{\rho\sigma} = -\partial_\sigma\xi_\rho$。于是$h_{\rho\sigma} = -\partial_\sigma\xi_\rho - \partial_\rho\xi_\sigma$。由[[#thm-gauge]]，坐标$x'^\mu = x^\mu + \xi^\mu$把$h$完全消去。
:::
:::

::: exercise LIGO看到的轨道为什么是圆的 {level=3 #exr-circular check="6.8e-5"}
由[[#eq-peters]]和[[#eq-peters-j]]证明：偏心率很小时，双星在收缩过程中满足$e \propto a^{19/12}$。某双星的半长轴为$a_1$时$e = 0.10$。当$a = a_1/100$时，偏心率是多少？取两位有效数字。
::: hint
利用$E = -Gm_1m_2/2a$和$J^2 = GM\mu^2a(1 - e^2)$，求$\dd\ln(1 - e^2)/\dd\ln a$。
:::
::: solution
由$\lvert E\rvert \propto 1/a$，$\dot a/a = -P/\lvert E\rvert$。记$K = \frac{G^3m_1m_2M}{c^5a^4}$，则

$$
\deriv{\ln a}{t} = -\frac{64}{5}K\,\frac{1 + \frac{73}{24}e^2 + \frac{37}{96}e^4}{(1 - e^2)^{7/2}} .
$$

用$J = \mu\sqrt{GMa(1 - e^2)}$除[[#eq-peters-j]]，并利用$\mu M = m_1m_2$，

$$
\deriv{\ln J}{t} = -\frac{32}{5}K\,\frac{1 + \frac78e^2}{(1 - e^2)^{5/2}} .
$$

因为$1 - e^2 \propto J^2/a$，所以$\dd\ln(1 - e^2) = 2\,\dd\ln J - \dd\ln a$，并且

$$
\deriv{\ln(1 - e^2)}{\ln a} = \frac{(1 + \frac78e^2)(1 - e^2)}{1 + \frac{73}{24}e^2 + \frac{37}{96}e^4} - 1 = \Bigl(\frac78 - 1 - \frac{73}{24}\Bigr)e^2 + O(e^4) = -\frac{19}{6}e^2 + O(e^4).
$$

准确到最低阶，$\ln(1 - e^2) = -e^2$，所以$-2e\,\dd e/\dd\ln a = -\tfrac{19}{6}e^2$，即

$$
\deriv{\ln e}{\ln a} = \frac{19}{12}, \qquad e \propto a^{19/12} .
$$

收缩到$1/100$时，$e = 0.10\times 100^{-19/12} = 0.10/1468 = 6.8\times 10^{-5}$。赫尔斯–泰勒双星今天的偏心率为$e = 0.62$，到它的波达到$10\,\mathrm{Hz}$时，将只剩$e \approx 5\times 10^{-6}$。如果地面探测器收到偏心的信号，那就说明双星形成不久，例如是在稠密星团中通过俘获形成的。
:::
:::
