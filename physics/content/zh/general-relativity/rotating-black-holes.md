星系M87从它的核心射出一道五千光年长的等离子体喷流。喷流携带的功率约为$10^{37}\,\mathrm{W}$，它的起点紧挨着一个$6.5\times 10^{9}\,M_\odot$的黑洞。落入的物质在下落途中可以提供其中一部分功率。但也许还有一个更大的储备：黑洞本身。一个黑洞的质量，有多少能重新取出来？

对史瓦西黑洞，经典物理的答案是一点也取不出。对旋转黑洞，最多可取出$29\%$，限制它的是一个永不减小的量，即视界的面积。这听起来像热力学第二定律；到本章结束时，它**就是**热力学第二定律。

我们从克尔度规出发，[[gravitation/black-holes]]描述过它，但没有把它写出来；然后讨论空间的拖曳和旋转黑洞周围的轨道，再到能量的提取、面积定理，以及霍金发现的温度。记号：$r_s = 2GM/c^2$；$a = J/(Mc)$，它是一个长度；$\chi = ac^2/(GM) = cJ/(GM^2)$，它是一个纯数。

## 克尔度规 {#metric}

::: definition 克尔度规 {#def-kerr}
在**博耶–林德奎斯特坐标**$(t, r, \theta, \phi)$中，质量为$M$、角动量为$J$的稳态旋转黑洞外部的真空具有度规

$$
\begin{aligned}
\dd s^2 = {}& -\Bigl(1 - \frac{r_sr}{\Sigma}\Bigr)c^2\dd t^2 - \frac{2r_sra\sin^2\theta}{\Sigma}\,c\,\dd t\,\dd\phi + \frac{\Sigma}{\Delta}\,\dd r^2 + \Sigma\,\dd\theta^2 \\
& + \Bigl(r^2 + a^2 + \frac{r_sra^2\sin^2\theta}{\Sigma}\Bigr)\sin^2\theta\,\dd\phi^2,
\end{aligned}
$$ {#eq-kerr}

$$
\Sigma = r^2 + a^2\cos^2\theta, \qquad \Delta = r^2 - r_sr + a^2.
$$
:::

我们不推导它。人们花了将近五十年才找到它，而即使事后来看，推导也要占去许多页（Chandrasekhar，《黑洞的数学理论》（*The Mathematical Theory of Black Holes*），1983）。验证它则是另一回事：计算机代数系统几秒钟就能确认$R_{\mu\nu} = 0$。与球对称物体的外部不同，旋转**恒星**的外部一般不是克尔度规。但是根据[[gravitation/black-holes#thm-no-hair]]中引用的唯一性定理，真空中的每个稳态黑洞都是克尔度规。

几乎所有的计算，用同一度规的另一种形式都更容易。由于$r^2 + a^2 = \Sigma + a^2\sin^2\theta$，把平方展开就可以看出

$$
\dd s^2 = -\frac{\Delta}{\Sigma}\bigl(c\,\dd t - a\sin^2\theta\,\dd\phi\bigr)^2 + \frac{\sin^2\theta}{\Sigma}\bigl((r^2 + a^2)\dd\phi - ac\,\dd t\bigr)^2 + \frac{\Sigma}{\Delta}\,\dd r^2 + \Sigma\,\dd\theta^2.
$$ {#eq-kerr-squares}

度规不依赖于$t$和$\phi$，所以$\partial_t$和$\partial_\phi$都是基林矢量。三个极限告诉我们各参数的含义。

- 当$a = 0$时，它是史瓦西度规。
- 当$M = 0$时，它是平直空间，只是所用坐标中$r$为常量的曲面是椭球面（[[#exr-flat]]）。所以连$r = 0$也不是一个点。
- 在远处，精确到$1/r$的一阶，它是史瓦西度规加上一个交叉项：

$$
2g_{0\phi}\,c\,\dd t\,\dd\phi \to -\frac{2r_sa\sin^2\theta}{r}\,c\,\dd t\,\dd\phi, \qquad g_{0\phi} \to -\frac{2GMa\sin^2\theta}{c^2r}.
$$ {#eq-kerr-far}

::: proposition a的含义 {#prop-spin}
度规[[#eq-kerr]]的源的角动量是$J = Mac$，沿$\theta = 0$轴。
:::

::: proof
与弱场理论中缓慢旋转的物体比较。在那里，质量流$\rho\mathbf v$是$h_{0i}$的源，正如电流是矢势的源。[[general-relativity/gravitational-radiation]]推导出

$$
h_{0i}(\mathbf x) = -\frac{4G}{c^3}\int\frac{\rho v_i(\mathbf x')}{\abs{\mathbf x - \mathbf x'}}\,\dd^3x'.
$$

展开$1/\abs{\mathbf x - \mathbf x'} \approx 1/r + \mathbf x\cdot\mathbf x'/r^3$。对恒定流，第一项积分为零，而与磁偶极子完全一样，$\int\rho\,x'_jv_i\,\dd^3x' = \tfrac12\eps_{jik}J_k$。因此

$$
h_{0i} = -\frac{2G}{c^3r^3}\,(\mathbf J\times\mathbf x)_i, \qquad h_{0i}\,\dd x^i = -\frac{2GJ\sin^2\theta}{c^3r}\,\dd\phi,
$$

其中用到$(\mathbf J\times\mathbf x)\cdot\dd\mathbf x = Jr^2\sin^2\theta\,\dd\phi$。当$J = Mac$时，这就是[[#eq-kerr-far]]。按照定义，远场相同的任何其他源都有相同的角动量。
:::

曲率只在$\Sigma = 0$处发散。克雷奇曼标量是

$$
R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = \frac{12r_s^2\,(r^2 - a^2\cos^2\theta)(\Sigma^2 - 16a^2r^2\cos^2\theta)}{\Sigma^6},
$$

而$\Sigma = 0$要求$r = 0$**并且**$\theta = \pi/2$。在$M = 0$极限的几何中，这是一个半径为$a$的圆：奇点是一个**环**。

::: proposition 克尔黑洞的视界 {#prop-kerr-horizons}
如果$a \le GM/c^2$，那么$\Delta = (r - r_+)(r - r_-)$，其中

$$
r_\pm = \frac{GM}{c^2} \pm \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2}, \qquad r_+ + r_- = r_s, \quad r_+r_- = a^2.
$$ {#eq-kerr-horizons}

度规在$r = r_+$处正则，$r = r_+$是类光超曲面，也就是事件视界。当$a > GM/c^2$时没有视界。
:::

::: proof
奇异的项是$\Sigma\,\dd r^2/\Delta$。引入随入射光线运动的坐标，

$$
\dd v = c\,\dd t + \frac{r^2 + a^2}{\Delta}\,\dd r, \qquad \dd\psi = \dd\phi + \frac a\Delta\,\dd r.
$$

令$w = \dd v - a\sin^2\theta\,\dd\psi$，用这些坐标表示，[[#eq-kerr-squares]]中的两个括号是

$$
c\,\dd t - a\sin^2\theta\,\dd\phi = w - \frac{\Sigma}{\Delta}\,\dd r, \qquad (r^2 + a^2)\dd\phi - ac\,\dd t = (r^2 + a^2)\dd\psi - a\,\dd v.
$$

第一个平方中含$\dd r^2$的项是$-\Sigma\,\dd r^2/\Delta$，它抵消了奇异的项。剩下的是

$$
\dd s^2 = -\frac\Delta\Sigma\,w^2 + 2w\,\dd r + \Sigma\,\dd\theta^2 + \frac{\sin^2\theta}{\Sigma}\bigl((r^2 + a^2)\dd\psi - a\,\dd v\bigr)^2,
$$ {#eq-kerr-ingoing}

只要$\Sigma \neq 0$，它就是正则的。由于在两种坐标系中都有$g^{rr} = \Delta/\Sigma$，曲面$r = \text{常量}$的法矢量恰好在$\Delta = 0$处类光。

**什么也出不来。**矢量$-\partial_r$是类光的，并且指向未来（它就是入射光线），它与一个位移的内积是$-w$。所以指向未来的因果位移有$w \ge 0$，仅当沿着那条光线时$w = 0$。对$r_- < r < r_+$，有$\Delta < 0$，而当$w > 0$时，$\dd s^2 \le 0$给出$2w\,\dd r \le \Delta w^2/\Sigma < 0$。所以那里每条指向未来的因果曲线都有$\dd r < 0$。在$r = r_+$处$\Delta = 0$，同一个不等式给出$\dd r \le 0$。这样的曲线没有一条能向外穿过$r_+$。

**外面的一切都能出去。**对$r > r_+$，由[[#eq-kerr-squares]]，$\theta$不变、$\dd\phi/\dd t = ac/(r^2 + a^2)$且$\dd r/\dd t = c\Delta/(r^2 + a^2) > 0$的曲线是类光的，它们一直通向无穷远。如果$a > GM/c^2$，那么对每个$r$都有$\Delta > 0$，从环以外的每个事件都有这样一条曲线出发：没有视界。
:::

所以对黑洞$\chi \le 1$。$\chi = 1$是**极端**情形，两个视界在$r = GM/c^2$处合并。第二个根$r_-$是**内**视界。精确解可以穿过它延拓到一个区域，那里有绕着环的闭合类时曲线；但是扰动在$r_-$处无限增长，没有人指望那一部分描述真实的黑洞。

::: example 谁转得太快？ {#ex-spins}
太阳的角动量是$J = 1.92\times 10^{41}\,\mathrm{kg\,m^2/s}$，地球的是$J = 5.86\times 10^{33}\,\mathrm{kg\,m^2/s}$，$M_\oplus = 5.972\times 10^{24}\,\mathrm{kg}$。分别求$a$和$\chi$。
::: solution
对太阳，$a = J/(Mc) = 1.92\times 10^{41}/(1.988\times 10^{30}\times 2.998\times 10^{8}) = 322\,\mathrm{m}$，而$GM_\odot/c^2 = 1477\,\mathrm{m}$。所以$\chi = 0.218$。对地球，$a = 3.27\,\mathrm{m}$，而$GM_\oplus/c^2 = 4.43\,\mathrm{mm}$：$\chi = 738$。

对行星来说，$\chi = 738$并没有什么不对。它的意思是，地球若不先失去几乎全部角动量，就不可能变成黑洞。恒星核心在坍缩之前保留多少角动量，决定了黑洞诞生时转得多快。
:::
:::

## 旋转的空间 {#dragging}

停留在固定$r$、$\theta$、$\phi$处的观测者，相对于远处恒星是静止的。只有$g_{tt} < 0$时，她的世界线才是类时的。由[[#eq-kerr]]，$g_{tt} = -c^2(\Delta - a^2\sin^2\theta)/\Sigma$，它在视界**之外**就改变符号。

::: definition 静界与能层 {#def-ergosphere}
**静界**是曲面$g_{tt} = 0$，

$$
r_E(\theta) = \frac{GM}{c^2} + \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2\cos^2\theta}.
$$ {#eq-static-limit}

**能层**是它与视界之间的区域$r_+ < r < r_E(\theta)$。
:::

对任何自旋，静界都在两极与视界相接，在赤道上位于$r = r_s$。在它里面，任何发动机都不能使观测者保持静止。她可以保持$r$和$\theta$不变，但必须绕着转。

::: proposition 允许的角速度 {#prop-stationary}
在视界外固定$r$和$\theta$处的观测者，其角速度$\Omega = \dd\phi/\dd t$只能在$\Omega_- < \Omega < \Omega_+$的范围内，其中

$$
\Omega_\pm = \omega \pm \frac{c\sqrt\Delta\,\sin\theta}{g_{\phi\phi}}, \qquad \omega = -\frac{g_{t\phi}}{g_{\phi\phi}} = \frac{c\,r_sra}{(r^2 + a^2)^2 - a^2\Delta\sin^2\theta}.
$$ {#eq-frame-dragging}

在视界处，这个范围缩小为单一的值

$$
\Omega_H = \frac{ac}{r_+^2 + a^2} = \frac{ac}{r_sr_+},
$$ {#eq-omega-h}

它在所有纬度上都相同：视界像刚体一样旋转。
:::

::: proof
条件是$g_{tt} + 2g_{t\phi}\Omega + g_{\phi\phi}\Omega^2 < 0$，所以$\Omega$位于两个根$\omega \pm \sqrt{g_{t\phi}^2 - g_{tt}g_{\phi\phi}}/g_{\phi\phi}$之间。根号下的表达式是度规的$t$–$\phi$部分的行列式的相反数。在[[#eq-kerr-squares]]中，这一部分是两个平方之和，系数为$-\Delta/\Sigma$和$\sin^2\theta/\Sigma$，而从$(\dd t, \dd\phi)$到两个括号的线性映射的行列式是$c(r^2 + a^2) - ca^2\sin^2\theta = c\Sigma$。所以那个行列式是$-c^2\Delta\sin^2\theta$。从[[#eq-kerr-squares]]读出$g_{\phi\phi}$，得$g_{\phi\phi} = \bigl[(r^2 + a^2)^2 - a^2\Delta\sin^2\theta\bigr]\sin^2\theta/\Sigma$，于是得到$\omega$。在$r_+$处，$\Delta = 0$且$r_+^2 + a^2 = r_sr_+$。
:::

这个范围的中点自有其含义。角速度为$\Omega = \omega(r, \theta)$的观测者有$u_\phi = g_{t\phi}u^t + g_{\phi\phi}u^\phi = 0$：她的角动量为零，称为**零角动量观测者**（ZAMO）。从远处静止下落的石头也有$u_\phi = 0$，并且始终保持，因为$\partial_\phi$是基林矢量（[[general-relativity/geodesics#thm-killing-conserved]]）。所以它以$\dd\phi/\dd t = \omega$下落。没有人从侧面推它，它却绕着转起来。这就是**参考系拖曳**。

::: widget plot
f: if(x^2 - 2*x + a^2 >= 0, (2*a + x*sqrt(x^2 - 2*x + a^2))/(x^3 + a^2*x + 2*a^2), sqrt(-1)); if(x^2 - 2*x + a^2 >= 0, 2*a/(x^3 + a^2*x + 2*a^2), sqrt(-1)); if(x^2 - 2*x + a^2 >= 0, (2*a - x*sqrt(x^2 - 2*x + a^2))/(x^3 + a^2*x + 2*a^2), sqrt(-1))
x: 1, 7
y: -0.25, 0.5
sliders: a=0.9:0:0.998:0.002
labels: \Omega_+\ \text{（最快）}; \omega\ \text{（零角动量）}; \Omega_-\ \text{（最慢）}
caption: 赤道面内观测者允许的角速度，以$c^3/(GM)$为单位，横轴是以$GM/c^2$为单位的$r$。滑块$a$是自旋$\chi$。三条曲线从视界开始，在那里会合于$\Omega_H$。对任何自旋，最低的曲线都在$r = 2$处穿过零：那就是静界，在它左边，连最慢的观测者也被黑洞带着转。令$a = 0$，图像就变得关于零对称。
:::

::: widget kerr
a: 0.9
caption: 视界与能层的截面，以及各特殊轨道随自旋的变化。把自旋从$0$增大：外视界从$2GM/c^2$向$GM/c^2$收缩，而静界在赤道上始终位于$2GM/c^2$，所以能层在两者之间张开。注意它在两极闭合，还要注意顺着自转方向的轨道向内移动，逆着自转方向的轨道向外移动。
:::

::: quiz
一艘飞船在克尔黑洞的能层之内，但在视界之外。下列哪一件事不可能做到？
- [ ] 返回很远的地方。
- [ ] 停留在固定的$r$和$\theta$。
- [x] 调整发动机的方向，使它相对于远处恒星保持$\phi$不变。
- [ ] 以与黑洞相反的角动量运动。
::: solution
能层在视界之外，所以能够逃逸。$r$和$\theta$不变是允许的，只要$\Omega$在$\Omega_-$与$\Omega_+$之间。但在那里$\Omega_- > 0$，所以$\Omega = 0$被排除。负的角动量是可能的：$\Omega_- < \Omega < \omega$的观测者有$u_\phi < 0$，尽管她仍然顺着黑洞的方向转。
:::
:::

### 轨道上的陀螺

在远离任何旋转物体的地方，$\omega \approx 2GJ/(c^2r^3)$，可以用陀螺来测量参考系拖曳。静止陀螺的自旋矢量$\mathbf S$作平行移动。取$u^\mu = (c, 0, 0, 0)$和[[#prop-spin]]中的稳态弱场$h_{0i}$，

$$
\deriv{S^i}{t} = -c\,\Gamma^i{}_{0j}S^j = -\frac c2\bigl(\partial_jh_{0i} - \partial_ih_{0j}\bigr)S^j \quad\Longrightarrow\quad \deriv{\mathbf S}{t} = \mathbf\Omega_{LT}\times\mathbf S, \quad \mathbf\Omega_{LT} = -\frac c2\,\nabla\times\mathbf h_0,
$$

其中$\mathbf h_0$的分量是$h_{0i}$。场$\mathbf h_0 = -(2G/c^3)\,\mathbf J\times\mathbf x/r^3$具有磁偶极子矢势的形式，它的旋度在[[electrodynamics]]中已经见过。结果就是**伦泽–蒂林（Lense–Thirring）进动**

$$
\mathbf\Omega_{LT} = \frac{G}{c^2r^3}\bigl[3(\mathbf J\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf J\bigr].
$$ {#eq-lense-thirring}

::: example 引力探测器B {#ex-gpb}
从2004年4月起，四个陀螺在$642\,\mathrm{km}$的高度，即$r = 7.02\times 10^{6}\,\mathrm{m}$处，沿经过两极的轨道绕地球运行。它们的自旋指向飞马座IM星，其赤纬为$16.8^\circ$。预言参考系拖曳引起的漂移，以毫角秒每年为单位。
::: solution
在极轨道上，$\hat{\mathbf r}$在一个包含$\mathbf J$的平面内匀速转动，所以$(\mathbf J\cdot\hat{\mathbf r})\hat{\mathbf r}$的平均值是$\tfrac12\mathbf J$。平均进动角速度是

$$
\langle\mathbf\Omega_{LT}\rangle = \frac{G\mathbf J}{2c^2r^3}, \qquad \frac{GJ}{2c^2r^3} = \frac{6.6743\times 10^{-11}\times 5.86\times 10^{33}}{2\times 8.98755\times 10^{16}\times 3.4595\times 10^{20}} = 6.29\times 10^{-15}\,\mathrm{rad/s}.
$$

在$3.156\times 10^{7}\,\mathrm s$的一年里，这是$1.985\times 10^{-7}\,\mathrm{rad}$，即$40.9\,\mathrm{mas}$（毫角秒）。进动轴就是地轴。赤纬为$\delta$的自旋与它的夹角是$90^\circ - \delta$，其方向以$40.9\cos16.8^\circ = 39.2\,\mathrm{mas/yr}$的速率沿东西方向移动。

实验测得$37.2 \pm 7.2\,\mathrm{mas/yr}$（Everitt等，2011），与预言值$39.2$相符。在南北方向上有大得多的漂移，即**测地**进动。它来自在静态场中的运动，而不是来自旋转，速率为$\tfrac32(GM)^{3/2}/(c^2r^{5/2})$。精细计算的预言是$6606.1\,\mathrm{mas/yr}$，测量值是$6601.8 \pm 18.3$。两种效应能清楚地分开，是因为轨道经过两极。
:::
:::

## 赤道面内的轨道 {#orbits}

由反射对称性，从平面$\theta = \pi/2$出发并与它相切的测地线始终留在这个平面内。它有两个守恒量：$e = -u_t/c^2$，即单位静能的能量；$\ell = u_\phi$，即单位质量的角动量。

::: theorem 径向方程 {#thm-kerr-radial}
克尔度规中赤道面内的类时测地线满足

$$
r^4\Bigl(\deriv{r}{\tau}\Bigr)^2 = \bigl[(r^2 + a^2)ce - a\ell\bigr]^2 - \Delta\bigl[c^2r^2 + (\ell - ace)^2\bigr].
$$ {#eq-kerr-radial}
:::

::: proof
这里$\Sigma = r^2$。用点表示$\dd/\dd\tau$，设$A = c\dot t - a\dot\phi$和$B = (r^2 + a^2)\dot\phi - ac\dot t$是[[#eq-kerr-squares]]中的两个括号。用这种形式的度规降下指标，

$$
ce = -\frac{u_t}{c} = \frac{\Delta A + aB}{r^2}, \qquad \ell = u_\phi = \frac{a\Delta A + (r^2 + a^2)B}{r^2}.
$$

有两个组合很简单：$\ell - ace = B$，$(r^2 + a^2)ce - a\ell = \Delta A$。归一化条件$u_\mu u^\mu = -c^2$写成

$$
-c^2 = -\frac{\Delta A^2}{r^2} + \frac{B^2}{r^2} + \frac{r^2\dot r^2}{\Delta}.
$$

乘以$r^2\Delta$，并代入$A$和$B$。
:::

当$a = 0$时，这就是[[gravitation/schwarzschild#thm-radial]]中的径向方程。

::: theorem 圆轨道 {#thm-kerr-circular}
视界外$r = \varrho\,GM/c^2$处的赤道圆形测地线满足

$$
\Omega = \frac{c^3}{GM}\,\frac{1}{\varrho^{3/2} + \chi}, \qquad e = \frac{1 - 2x + \chi x^{3/2}}{\sqrt{1 - 3x + 2\chi x^{3/2}}}, \qquad x = \frac1\varrho.
$$ {#eq-kerr-circular}

这样的轨道在被开方数为正处存在；它的零点处是光的圆轨道。这里及以下，顺着黑洞自转的轨道取$\chi > 0$，逆着自转的轨道取$\chi < 0$。轨道直到ISCO都是稳定的，ISCO的半径和能量满足

$$
\chi = \frac{\sqrt\varrho}{3}\bigl(4 - \sqrt{3\varrho - 2}\bigr), \qquad e^2 = 1 - \frac{2}{3\varrho}.
$$ {#eq-kerr-isco}
:::

::: proof
对常量$r$，径向测地线方程是$\partial_rg_{tt} + 2\Omega\,\partial_rg_{t\phi} + \Omega^2\partial_rg_{\phi\phi} = 0$。在赤道面内，$g_{tt} = -c^2(1 - r_s/r)$，$g_{t\phi} = -cr_sa/r$，$g_{\phi\phi} = r^2 + a^2 + r_sa^2/r$，所以

$$
-\frac{c^2r_s}{r^2} + \frac{2cr_sa\,\Omega}{r^2} + \Bigl(2r - \frac{r_sa^2}{r^2}\Bigr)\Omega^2 = 0 \quad\Longrightarrow\quad 2r^3\Omega^2 = r_s(c - a\Omega)^2.
$$

开平方并解出$\Omega$。根号取另一个符号，得到的是同一公式，只是$a$和$\Omega$反号。

对能量，令$y = x^{3/2}$，于是$GM\Omega/c^3 = y/(1 + \chi y)$。归一化条件$\dot t^{-2} = -(g_{tt} + 2g_{t\phi}\Omega + g_{\phi\phi}\Omega^2)/c^2$乘以$(1 + \chi y)^2$并利用$y^2 = x^3$，化为

$$
\dot t = \frac{1 + \chi y}{\sqrt{1 - 3x + 2\chi y}}, \qquad e = -\frac{(g_{tt} + g_{t\phi}\Omega)\,\dot t}{c^2} = \frac{(1 - 2x)(1 + \chi y) + 2\chi xy}{\sqrt{1 - 3x + 2\chi y}},
$$

其中的分子就是$1 - 2x + \chi y$。

在ISCO处，$\ell$相同的一条稳定圆轨道与一条不稳定圆轨道合并，所以$\ell$沿圆轨道族取驻值。这时$e$也取驻值。因为设$\mathcal R(r, e, \ell)$是[[#eq-kerr-radial]]的右边，沿轨道族$\mathcal R = \partial_r\mathcal R = 0$，所以$\partial_e\mathcal R\,\dd e + \partial_\ell\mathcal R\,\dd\ell = 0$，由$\dd\ell = 0$得到$\dd e = 0$。令$s = \sqrt x$，设$N$和$D$分别是$e$的分子和被开方数。条件$\dd e/\dd s = 0$就是$2N'D = ND'$，展开后为

$$
1 - 6s^2 + 8\chi s^3 - 3\chi^2s^4 = 0.
$$

这是关于$q = \chi s^2$的二次方程$3q^2 - 8sq + 6s^2 - 1 = 0$，解为$q = \tfrac13(4s - k)$，$k = \sqrt{3 - 2s^2}$。（另一个根在$s^2 = 1/6$时不给出$\chi = 0$。）这就是[[#eq-kerr-isco]]中的第一个公式。代入$q$，得到$N = \tfrac13k(k - s)$和$D = \tfrac13(k - s)^2$，所以$e^2 = N^2/D = \tfrac13k^2 = 1 - \tfrac23x$。
:::

解出$\varrho$，就得到巴丁、普雷斯和图科尔斯基在1972年发表的形式：令$Z_1 = 1 + (1 - \chi^2)^{1/3}\bigl[(1 + \chi)^{1/3} + (1 - \chi)^{1/3}\bigr]$，$Z_2 = \sqrt{3\chi^2 + Z_1^2}$，

$$
\varrho_{\mathrm{ISCO}} = 3 + Z_2 \mp \sqrt{(3 - Z_1)(3 + Z_1 + 2Z_2)},
$$

顺着自转的轨道取上面的符号。当$\chi$从$0$变到$1$时，$\varrho$从$6$减小到$1$，而逆着自转的轨道则增大到$9$。通过吸积盘旋入的气体辐射出其静能的$1 - e_{\mathrm{ISCO}}$倍：$\chi = 0$时为$5.7\%$，$\chi = 1$时为$1 - 1/\sqrt3 = 42\%$。

::: example 快速旋转黑洞周围的吸积盘 {#ex-disc}
一个$10\,M_\odot$的黑洞有$\chi = 0.9$。求顺着自转的ISCO的半径、那里的轨道频率以及吸积盘的效率，并与$\chi = 0$比较。
::: solution
由上面的公式，$Z_1 = 1.979$，$Z_2 = 2.519$，$\varrho = 2.321$。代入[[#eq-kerr-isco]]，$\tfrac13\sqrt{2.321}\,(4 - \sqrt{4.963}) = 0.900$，结果得到验证。由$GM/c^2 = 14.77\,\mathrm{km}$，$r = 34.3\,\mathrm{km}$，而没有自旋时是$88.6\,\mathrm{km}$。

由[[#eq-kerr-circular]]，$GM\Omega/c^3 = 1/(2.321^{3/2} + 0.9) = 0.2254$，而$c^3/(GM) = 2.030\times 10^{4}\,\mathrm{s^{-1}}$，得到$\Omega/2\pi = 728\,\mathrm{Hz}$，没有自旋时是$220\,\mathrm{Hz}$。能量是$e = \sqrt{1 - 2/(3\times 2.321)} = 0.844$，所以吸积盘辐射出所得静能的$15.6\%$，将近史瓦西值的三倍。X射线天文学家利用这种强烈的依赖关系测量自旋：盘的内边缘会在光谱中显示出来。
:::
:::

::: remark 第四个常量
在赤道面之外，$e$、$\ell$和静质量是三个常量，而运动是四维的，还差一个。1968年，卡特（Brandon Carter）用哈密顿–雅可比方程的分离变量找到了第四个常量$\mathcal Q$。它是动量的二次式，不属于任何基林矢量，而属于一个对称的**基林张量**。有了它，克尔度规的每条测地线都可以化为积分。
:::

## 取出能量 {#extraction}

四维动量为$p_\mu$的粒子具有守恒的能量$E = -p_t = -c\,p_\mu(\partial_0)^\mu$（在无穷远处测量）和$L = p_\phi$。在$\partial_0$类时的地方，$E > 0$。在能层中$\partial_0$是**类空的**。在那里$E$其实是动量的一个分量，像任何动量分量一样可以为负。彭罗斯在1969年看出了由此得到的结果。把一个能量为$E_0$的粒子送入能层，让它碎成两块，使其中一块的能量$E_1 < 0$并落入视界。能量守恒，所以另一块带着$E_2 = E_0 - E_1 > E_0$出来。多出的能量取自黑洞。

::: theorem 彭罗斯过程的限制 {#thm-penrose-process}
如果能量为$E$、角动量为$L$的粒子落入克尔黑洞的视界，那么$E \ge \Omega_HL$。黑洞重新稳定下来后，它的质量和角动量发生微小的改变，满足

$$
\delta(Mc^2) \ge \Omega_H\,\delta J.
$$ {#eq-penrose-bound}
:::

::: proof
考虑基林矢量

$$
\xi = \partial_0 + \frac{\Omega_H}{c}\,\partial_\phi.
$$ {#eq-horizon-killing}

在[[#eq-kerr-ingoing]]的坐标中，它是$\partial_v + (\Omega_H/c)\partial_\psi$。在$r_+$处$\Delta = 0$，并且因为$(r_+^2 + a^2)\Omega_H/c = a$，[[#eq-kerr-ingoing]]的最后一个括号作用在$\xi$上得零。所以$\xi$在那里是类光的。像那里一样令$w = \dd v - a\sin^2\theta\,\dd\psi$，$\xi$与指向未来的矢量$-\partial_r$的内积是$-w(\xi) = -(1 - a\sin^2\theta\,\Omega_H/c) < 0$，所以$\xi$指向未来。穿过视界的粒子的动量是指向未来的因果矢量。两个这样的矢量的内积从不为正：$p_\mu\xi^\mu \le 0$。但是$p_\mu\xi^\mu = p_0 + (\Omega_H/c)p_\phi = -(E - \Omega_HL)/c$。所以$E \ge \Omega_HL$。黑洞得到能量$E$和角动量$L$。
:::

因此$E < 0$的粒子必定有$L < 0$：它使黑洞转得更慢。提取能量会消耗旋转，而旋转是有限的。

::: definition 不可约质量 {#def-irreducible}
视界的面积是$\mathcal A = 4\pi(r_+^2 + a^2) = 4\pi r_sr_+$，**不可约质量**$M_{\mathrm{irr}}$是具有相同面积的史瓦西黑洞的质量：

$$
M_{\mathrm{irr}}^2 = \frac{c^4\mathcal A}{16\pi G^2} = \frac{M^2}{2}\Bigl(1 + \sqrt{1 - \chi^2}\Bigr), \qquad M^2 = M_{\mathrm{irr}}^2 + \frac{c^2J^2}{4G^2M_{\mathrm{irr}}^2}.
$$ {#eq-irreducible}
:::

为了验证面积，在[[#eq-kerr-squares]]中令$r = r_+$和$\dd t = \dd r = 0$：面积元是$\sqrt{g_{\theta\theta}g_{\phi\phi}} = (r_+^2 + a^2)\sin\theta$。为了得到最后一个公式，把$2M_{\mathrm{irr}}^2 - M^2 = \sqrt{M^4 - c^2J^2/G^2}$平方，再解出$M^2$。

::: proposition 能取出多少 {#prop-extraction}
对克尔黑洞的任何微小改变，

$$
\delta(Mc^2) = \Omega_H\,\delta J + \frac{c^2}{2M}\,\frac{r_+ - r_-}{r_+}\,\delta\bigl(M_{\mathrm{irr}}^2\bigr).
$$ {#eq-mass-change}

所以限制[[#eq-penrose-bound]]说的是$M_{\mathrm{irr}}$永不减小。最多可以取出质量的$1 - M_{\mathrm{irr}}/M \le 1 - 1/\sqrt2 = 29\%$。
:::

::: proof
对[[#eq-irreducible]]的最后一个公式求微分：

$$
2M\,\delta M = \Bigl(1 - \frac{c^2J^2}{4G^2M_{\mathrm{irr}}^4}\Bigr)\delta(M_{\mathrm{irr}}^2) + \frac{c^2J}{2G^2M_{\mathrm{irr}}^2}\,\delta J.
$$

由[[#eq-irreducible]]，$M_{\mathrm{irr}}^2 = M^2r_+/r_s$。利用$J = Mac$和$4G^2M^2 = c^4r_s^2$，括号中的分式是$a^2/r_+^2 = r_-/r_+$，而$\delta J$的系数乘以$c^2/(2M)$是$ac/(r_sr_+) = \Omega_H$。这就是[[#eq-mass-change]]。当$r_+ > r_-$时，$\delta(M_{\mathrm{irr}}^2)$的系数为正，由此得到第二个论断。提取最多进行到$J = 0$、$M = M_{\mathrm{irr}}$为止，而$M_{\mathrm{irr}}/M$在$\chi = 1$时最小，等于$1/\sqrt2$。
:::

::: widget plot
f: 1 - sqrt((1 + sqrt(1 - x^2))/2); 1 - sqrt(1 - 2/(3*(3 + sqrt(3*x^2 + (1 + cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)))^2) - sqrt((2 - cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)))*(4 + cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)) + 2*sqrt(3*x^2 + (1 + cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)))^2))))))
x: 0, 1
y: 0, 0.45
labels: \text{黑洞质量中可提取的比例}; \text{吸积盘辐射出的静能比例}
caption: 从旋转黑洞获得能量的两种方式，横轴是它的自旋$\chi$。第一条曲线是$1 - M_{\mathrm{irr}}/M$，即黑洞自身质量中能够提取的最大比例。第二条是落入的气体释放静能的效率$1 - e_{\mathrm{ISCO}}$。注意第一条曲线上升得多么缓慢：$\chi = 0.5$时只有$3.4\%$的质量是转动能。两条曲线都在$\chi = 1$附近陡然上升，终点分别是$0.29$和$0.42$。
:::

::: example M87喷流背后的能量储备 {#ex-m87}
设M87中$6.5\times 10^{9}\,M_\odot$的黑洞有$\chi = 0.9$。从它的旋转中能提取多少能量？这些能量能供应$10^{37}\,\mathrm W$的喷流多久？
::: solution
由$\sqrt{1 - 0.81} = 0.4359$，[[#eq-irreducible]]给出$M_{\mathrm{irr}}/M = \sqrt{1.4359/2} = 0.8473$，所以可用的是质量的$15.3\%$。静能是

$$
Mc^2 = 6.5\times 10^{9}\times 1.988\times 10^{30}\,\mathrm{kg}\times c^2 = 1.16\times 10^{57}\,\mathrm J,
$$

储备是$0.153\times 1.16\times 10^{57} = 1.8\times 10^{56}\,\mathrm J$。以$10^{37}\,\mathrm W$计，它能维持$1.8\times 10^{19}\,\mathrm s$，即$6\times 10^{11}$年，是宇宙年龄的四十倍。

自然界并不是靠粒子分裂来做到这一点的，因为碎片彼此分开的速率必须超过光速的一半。1977年，布兰福德（Roger Blandford）和日纳耶克（Roman Znajek）证明，穿过视界的磁场能起到同样的作用：旋转的黑洞就像发电机的电枢。限制[[#eq-penrose-bound]]对这个过程同样适用。
:::
:::

## 面积永不减小 {#area}

对彭罗斯过程，$M_{\mathrm{irr}}$不能减小，而$M_{\mathrm{irr}}^2$与视界的面积成正比。1971年，霍金证明这对每个过程都成立，包括剧烈的过程。

::: theorem 面积定理 {#thm-area}
设渐近平坦时空中有黑洞，物质满足类光能量条件，并且宇宙监督成立，因此视界外没有看得见的奇点。那么事件视界在较晚的时间切片上的总面积，决不会小于在较早的时间切片上的总面积。
:::

::: proof 概要
由[[general-relativity/horizons#prop-horizon-structure]]，事件视界由类光测地线生成，这些测地线朝未来永不离开视界。追踪生成元的膨胀$\theta$，它是一小束生成元的截面积的相对变化率。生成元垂直于视界，所以它们的转动为零。

假设某处$\theta < 0$。由[[general-relativity/horizons#thm-focusing]]，相邻的生成元在有限的仿射距离内相交。但是越过这样的焦点之后，类光测地线不可能再留在$\mathscr I^+$的过去的边界上：它的两端之间存在类时路径。所以这条生成元就得离开视界，而这是不可能的。唯一的例外是生成元在此之前先撞上奇点。完整的论证把曲面稍微向外推，推到光能够到达无穷远的地方，并在那里利用宇宙监督，从而排除这种可能，见Wald（1984）定理12.2.6。

所以处处$\theta \ge 0$，没有哪一束会收缩。新的生成元可以加入视界，但没有一条会离开。总面积不能减小。
:::

::: example 用引力波称量视界 {#ex-gw150914}
在GW150914中，质量约为$36$和$29\,M_\odot$的两个黑洞并合成一个约$62\,M_\odot$、$\chi = 0.67$的黑洞。把最初的黑洞当作不旋转的。比较并合前后的面积，并求面积定理允许这个事件辐射的最大能量。
::: solution
面积是$\mathcal A = 16\pi(GM_{\mathrm{irr}}/c^2)^2$，对一个太阳质量，$16\pi(1.4766\,\mathrm{km})^2 = 109.6\,\mathrm{km^2}$。并合前

$$
\mathcal A_i = 109.6\,(36^2 + 29^2)\,\mathrm{km^2} = 109.6\times 2137\,\mathrm{km^2} = 2.34\times 10^{5}\,\mathrm{km^2}.
$$

并合后，$\sqrt{1 - 0.67^2} = 0.742$，所以以$M_\odot^2$为单位，$M_{\mathrm{irr}}^2 = \tfrac12\times 62^2\times 1.742 = 3349$，并且

$$
\mathcal A_f = 109.6\times 3349\,\mathrm{km^2} = 3.67\times 10^{5}\,\mathrm{km^2}.
$$

面积增大了$57\%$。如果面积保持不变，而且最终的黑洞不旋转，释放的能量最多。这时$M_f = \sqrt{2137}\,M_\odot = 46.2\,M_\odot$，辐射$18.8\,M_\odot c^2$，占总量的$29\%$。实际数字是$3\,M_\odot c^2$。

这只是自洽性检查，因为最终的质量本身就是用广义相对论推断出来的。真正的检验必须独立地测量并合前后的面积，前者来自旋近，后者来自铃宕。伊西（Maximiliano Isi）等人在2021年对GW150914做了这件事，发现面积增大的概率约为$95\%$。LIGO、Virgo和KAGRA合作组在2025年分析了响亮得多的信号GW250114，以高得多的置信度证实了这一点。
:::
:::

::: quiz
单独来看，下列过程中哪一个被面积定理禁止？
- [ ] 一个克尔黑洞失去质量，同时视界增大。
- [ ] 两个黑洞并合，辐射出总质量的$5\%$。
- [x] 一个史瓦西黑洞分裂成两个史瓦西黑洞，每个的质量是原来的一半。
- [ ] 一个克尔黑洞在视界面积不变的情况下减慢到$J = 0$。
::: solution
面积正比于$M_{\mathrm{irr}}^2$之和。把$M$分成两半，得到$2(M/2)^2 = \tfrac12M^2$，面积减半。（事实上，无论面积如何，视界都不可能分裂。）失去质量而面积增大，正是效率不高的彭罗斯过程所做的事，而面积不变是理想的可逆极限。
:::
:::

## 四条定律 {#laws}

不能减小的面积，不能提取的那部分能量：它与熵和废热的相似难以忽视。要使类比完整，还需要与温度对应的量。它就是[[general-relativity/horizons#def-surface-gravity]]中的表面引力。

::: proposition 克尔视界的表面引力 {#prop-kerr-kappa}
曲面$r = r_+$是$\xi = \partial_0 + (\Omega_H/c)\partial_\phi$的基林视界，并且

$$
\kappa = \frac{c^2(r_+ - r_-)}{2(r_+^2 + a^2)} = \frac{c^4}{4GM}\,\frac{2\sqrt{1 - \chi^2}}{1 + \sqrt{1 - \chi^2}}.
$$ {#eq-kerr-kappa}
:::

::: proof
在入射坐标中$\xi = \partial_v + (\Omega_H/c)\partial_\psi$。利用$\Omega_H/c = a/(r_+^2 + a^2)$，[[#eq-kerr-ingoing]]中的两个一形式作用在$\xi$上，得

$$
w(\xi) = 1 - \frac{a^2\sin^2\theta}{r_+^2 + a^2} = \frac{\Sigma_+}{r_+^2 + a^2}, \qquad (r^2 + a^2)\frac{\Omega_H}{c} - a = \frac{a(r^2 - r_+^2)}{r_+^2 + a^2},
$$

其中$\Sigma_+$是$r_+$处的$\Sigma$。第二个在视界上为零，而它以平方的形式进入$\xi_\mu\xi^\mu$，所以精确到$r - r_+$的一阶

$$
\xi_\mu\xi^\mu = -\frac\Delta\Sigma\Bigl(\frac{\Sigma_+}{r_+^2 + a^2}\Bigr)^2, \qquad \partial_r(\xi_\mu\xi^\mu)\Big|_{r_+} = -\frac{(r_+ - r_-)\,\Sigma_+}{(r_+^2 + a^2)^2}.
$$

在视界上$\Delta = 0$，$\xi_\mu$唯一的非零分量来自$2w\,\dd r$项：$\xi_r = w(\xi) = \Sigma_+/(r_+^2 + a^2)$。所以$\xi$是类光的，并且垂直于曲面。定义$\partial_\mu(\xi_\nu\xi^\nu) = -(2\kappa/c^2)\xi_\mu$给出$\kappa$；因子$\Sigma_+$相消。第二种形式由$r_+^2 + a^2 = r_sr_+$得到。
:::

$\Sigma_+$的相消值得注意。旋转黑洞的视界是扁的，$\kappa$却与纬度无关。对极端黑洞，它为零。

::: theorem 第一定律 {#thm-first-law}
从一个克尔黑洞到另一个克尔黑洞的微小改变满足

$$
\delta(Mc^2) = \frac{\kappa c^2}{8\pi G}\,\delta\mathcal A + \Omega_H\,\delta J.
$$ {#eq-first-law}

此外$Mc^2 = \dfrac{\kappa c^2}{4\pi G}\,\mathcal A + 2\Omega_HJ$（**斯马尔公式**）。
:::

::: proof
在[[#eq-mass-change]]中代入$\delta(M_{\mathrm{irr}}^2) = c^4\,\delta\mathcal A/(16\pi G^2)$和$M = c^2r_s/(2G)$。$\delta\mathcal A$的系数是

$$
\frac{c^2}{2M}\,\frac{r_+ - r_-}{r_+}\,\frac{c^4}{16\pi G^2} = \frac{c^4(r_+ - r_-)}{16\pi G\,r_sr_+} = \frac{c^2}{8\pi G}\cdot\frac{c^2(r_+ - r_-)}{2r_sr_+} = \frac{\kappa c^2}{8\pi G}.
$$

斯马尔公式即[[#exr-smarr]]。
:::

与$\delta E = T\,\delta S + (\text{功})$比较。$\Omega_H\,\delta J$这一项是改变以角速度$\Omega_H$转动的物体的旋转所做的功。巴丁（James Bardeen）、卡特（Brandon Carter）和霍金（Stephen Hawking）在1973年写出了完整的对应关系。

| 定律 | 热力学 | 稳态黑洞 |
|---|---|---|
| 第零 | 平衡时$T$处处相同 | $\kappa$在视界上是常量 |
| 第一 | $\delta E = T\,\delta S + \text{功}$ | $\delta(Mc^2) = (\kappa c^2/8\pi G)\,\delta\mathcal A + \Omega_H\,\delta J$ |
| 第二 | $\delta S \ge 0$ | $\delta\mathcal A \ge 0$ |
| 第三 | 有限步内不能达到$T = 0$ | 按照猜想，$\kappa = 0$也不能 |

我们对克尔黑洞验证了第零定律；一般的证明要假设主导能量条件。第三定律是四条中最弱的。2022年，克勒（Christoph Kehle）和昂格尔（Ryan Unger）构造了坍缩的带电物质，它在有限时间内达到极端状态，所以第三定律并非对每种物质都成立。

## 黑洞是热的 {#temperature}

巴丁、卡特和霍金坚持认为这只是一种类比，因为只吸收、不发射的黑洞温度为零。贝肯斯坦（Jacob Bekenstein）不同意。他说，把一箱热气体扔进黑洞，它的熵就从世界上消失了。除非黑洞自身有熵，否则第二定律就失效了。1974年，霍金出乎自己意料地发现，黑洞周围的量子场以确定的温度带走辐射。他的计算追踪量子场的波穿过坍缩恒星的过程。我们用一个更短的论证，它给出相同的温度。

**热与虚时间。**在热平衡中，算符的平均值是$\langle X\rangle = \tr(e^{-\beta H}X)/\tr(e^{-\beta H})$，其中$\beta = 1/(k_BT)$，而算符按$A(t) = e^{iHt/\hbar}Ae^{-iHt/\hbar}$演化。因子$e^{-\beta H}$本身就是一次演化，经过的是虚时间$-i\hbar\beta$。因为迹是循环不变的，

$$
\langle A(t)B\rangle = \langle B\,A(t + i\hbar\beta)\rangle.
$$

热态的标志是，关联函数每隔虚时间$\hbar\beta = \hbar/(k_BT)$就重复一次。

::: proposition 霍金温度 {#prop-hawking}
在表面引力为$\kappa$的视界处正则的稳态量子态是热态，温度为

$$
T_H = \frac{\hbar\kappa}{2\pi ck_B} = \frac{\hbar c^3}{8\pi GMk_B}\,\frac{2\sqrt{1 - \chi^2}}{1 + \sqrt{1 - \chi^2}}.
$$ {#eq-hawking-kerr}

第二种形式适用于克尔黑洞。
:::

::: proof 欧几里得论证
先考虑静态情形。由[[general-relativity/horizons#eq-near-horizon]]，在视界附近度规是$\dd s^2 \approx -(\kappa\rho/c)^2\dd t^2 + \dd\rho^2 + r_h^2\,\dd\Omega^2$。令$t = -it_E$，$t_E$为实数：

$$
\dd s^2 \approx \rho^2\Bigl(\frac{\kappa}{c}\,\dd t_E\Bigr)^2 + \dd\rho^2 + r_h^2\,\dd\Omega^2.
$$

前两项是极坐标中的平面，$\kappa t_E/c$是极角。视界$\rho = 0$是原点。只有角度的周期为$2\pi$时，原点才是正则点；取任何其他周期，曲面都是一个尖端奇异的圆锥面。所以视界处的正则性要求$t_E$的一切函数每隔$2\pi c/\kappa$重复一次。令它等于$\hbar/(k_BT)$，就得到$T_H = \hbar\kappa/(2\pi ck_B)$。

对克尔黑洞，在随视界转动的坐标$\phi' = \phi - \Omega_Ht$中，同样的步骤仍然成立。这时量子态对于[[#thm-penrose-process]]中的能量$E - \Omega_HL$是热态。
:::

这个论证假设量子态在视界处是正则的；坍缩会导致这样的态，这正是霍金原来的计算所证明的。对克尔黑洞，它只是一种启发：黑洞会放大落到它上面的某些波，没有任何稳态量子态在包括过去和未来两部分的整个视界上都正则（Kay和Wald，1991）。霍金的计算给出同样的$T_H$。把这个论证用于[[general-relativity/horizons]]中的林德勒视界，就得到安鲁温度。

有了温度，第一定律就确定了熵。令$T_H\,\delta S = (\kappa c^2/8\pi G)\,\delta\mathcal A$，消去$\kappa$，得$\delta S = k_Bc^3\,\delta\mathcal A/(4G\hbar)$。取面积为零时$S = 0$，

$$
S_{BH} = \frac{k_Bc^3\mathcal A}{4G\hbar} = \frac{k_B\mathcal A}{4\ell_P^2}, \qquad \ell_P = \sqrt{\frac{G\hbar}{c^3}} = 1.616\times 10^{-35}\,\mathrm m.
$$ {#eq-bh-entropy}

这就是**贝肯斯坦–霍金熵**：以普朗克长度的平方为单位的视界面积的四分之一。那些力学定律原来一直就是热力学。

::: example 并合产生的熵 {#ex-merger-entropy}
求GW150914最终黑洞的温度和熵，以及并合所产生的熵。
::: solution
对不旋转的$62\,M_\odot$黑洞，$T_H = 6.17\times 10^{-8}\,\mathrm K/62 = 0.995\,\mathrm{nK}$。[[#eq-hawking-kerr]]中的自旋因子是$2\times 0.742/1.742 = 0.852$，所以$T_H = 0.85\,\mathrm{nK}$。熵由[[#ex-gw150914]]中的面积和$4\ell_P^2 = 1.045\times 10^{-69}\,\mathrm{m^2}$得到：

$$
\frac{S_f}{k_B} = \frac{3.670\times 10^{11}\,\mathrm{m^2}}{1.045\times 10^{-69}\,\mathrm{m^2}} = 3.51\times 10^{80}, \qquad \frac{S_i}{k_B} = 2.24\times 10^{80}.
$$

并合产生的熵是$1.3\times 10^{80}\,k_B$，与可观测宇宙中的原子数大致相当。形成这两个黑洞的恒星，其熵的量级为$10^{60}\,k_B$，与之相比可以忽略。
:::
:::

::: quiz
两个质量相等的史瓦西黑洞并合成一个史瓦西黑洞，辐射的能量可以忽略。最终的熵$S_f$和温度$T_f$与并合前的总熵$S_i$和温度$T_i$相比如何？
- [ ] $S_f = S_i$，$T_f = T_i$
- [ ] $S_f = 2S_i$，$T_f = 2T_i$
- [x] $S_f = 2S_i$，$T_f = \tfrac12T_i$
- [ ] $S_f = 4S_i$，$T_f = \tfrac12T_i$
::: solution
熵正比于$M^2$。最终的值是$(2M)^2 = 4M^2$，而之前是$2M^2$，是原来的$2$倍。温度正比于$1/M$，减半。对两箱相同的气体，合并后熵和温度都不变：黑洞的熵不是广延量。
:::
:::

### 蒸发

空无一物的空间中的史瓦西黑洞，其辐射近似于面积为$4\pi r_s^2$的黑体。斯特藩–玻尔兹曼常量是$\sigma = \pi^2k_B^4/(60\hbar^3c^2)$，仅光子带走的功率就是

$$
P = \sigma\,4\pi r_s^2\,T_H^4 = \frac{\pi^2k_B^4}{60\hbar^3c^2}\cdot\frac{16\pi G^2M^2}{c^4}\cdot\Bigl(\frac{\hbar c^3}{8\pi GMk_B}\Bigr)^4 = \frac{\hbar c^6}{15360\pi G^2M^2}.
$$ {#eq-hawking-power}

质量按$\dd M/\dd t = -P/c^2 = -K/M^2$减小，所以$M^3$随时间线性下降，黑洞在下列时间后消失：

$$
t_{\mathrm{ev}} = \frac{M^3}{3K} = \frac{5120\pi G^2M^3}{\hbar c^4}.
$$ {#eq-evaporation}

对太阳质量，这是$2.1\times 10^{67}$年。其中的数值因子只是估计：长波有一部分被散射回黑洞，而热的黑洞还会发射中微子、引力子，最后是所有其他粒子。

::: example 最后一秒 {#ex-last-second}
根据[[#eq-evaporation]]，黑洞在消失前一秒的质量是多少？它在这一秒内释放多少能量？
::: solution
$$
M = \Bigl(\frac{\hbar c^4\times 1\,\mathrm s}{5120\pi G^2}\Bigr)^{1/3} = 2.3\times 10^{5}\,\mathrm{kg}, \qquad Mc^2 = 2.1\times 10^{22}\,\mathrm J,
$$

相当于五百万个百万吨TNT当量，出自一个比质子小得多的物体。如果计入所有粒子种类，这个黑洞的质量会大几倍。早期宇宙中形成的约$5\times 10^{11}\,\mathrm{kg}$的黑洞，现在应该正走到生命的尽头。伽马射线望远镜寻找过这样的闪光，至今没有找到。
:::
:::

黑洞蒸发时，视界收缩。这与面积定理并不矛盾，因为量子场在视界附近违反类光能量条件。取而代之的是**广义第二定律**：总和$S_{BH} + S_{\mathrm{outside}}$永不减小。对蒸发的情形，见[[#exr-gsl]]。

::: warning 越小越热
黑洞失去能量时会变得**更热**：$T_H \propto 1/M$，它的热容是负的。所以它不能与一个很大的热库处于稳定平衡。如果它比周围稍热一点，就会失去能量，温度升高，一发不可收拾。从[[thermodynamics/entropy]]得来的关于广延量的直觉在这里也不适用：熵随质量的平方增长，而且随面积而不是体积增长。
:::

::: remark 信息问题
如果一颗处于确定量子态的恒星坍缩成黑洞，而黑洞完全蒸发成严格的热辐射，那么一个纯态就变成了混合态。对孤立系统，量子力学不允许这样的事。霍金在1976年断定量子力学失效了；现在大多数理论家认为，辐射以微妙的关联携带着信息。2019年以来，用引力路径积分进行的计算，重现了这一看法所要求的辐射熵先升后降的行为（**佩奇曲线**）。但它们还没有具体说明信息是怎样出来的。从施特罗明格（Andrew Strominger）和瓦法（Cumrun Vafa）1996年的工作开始，弦理论对某些极端黑洞数出了$S_{BH}$背后的量子态，得到$\mathcal A/4\ell_P^2$。对克尔黑洞或史瓦西黑洞，还没有公认的计数。这一切都没有经过观测检验。
:::

::: history 从一个奇怪的度规到一条自然定律
伦泽（Josef Lense）和蒂林（Hans Thirring）在1918年计算了旋转物体对参考系的拖曳。克尔（Roy Kerr）在1963年寻找曲率具有特殊代数结构的真空解时，发现了他的度规；博耶（Robert Boyer）和林德奎斯特（Richard Lindquist）在1967年给出了这里所用的坐标。彭罗斯（Roger Penrose）在1969年描述了能量的提取；1970年，当时在普林斯顿跟随惠勒（John Wheeler）学习的克里斯托祖卢（Demetrios Christodoulou）发现了不可约质量。霍金的面积定理随后在1971年出现。惠勒的另一个学生贝肯斯坦（Jacob Bekenstein）在1972年提出，面积就是一种熵。霍金起初认为他错了，而他在1974年作出那项计算，部分原因正是想把这件事弄个明白。
:::

## 后续内容 {#leads}

两个克尔黑洞并合时，能量以引力波的形式离开：[[general-relativity/gravitational-radiation]]推导运动的源发射多少能量。欧几里得论证适用于任何具有表面引力的视界，[[general-relativity/cosmological-spacetimes]]中的德西特空间的视界也有温度。关于温度和熵的统计含义，见[[statistical-mechanics/canonical]]。

::: summary
- 克尔度规有两个参数$M$和$a = J/(Mc)$。它的视界在$r_\pm = GM/c^2 \pm \sqrt{(GM/c^2)^2 - a^2}$，奇点是一个环。黑洞要求$\chi \le 1$。
- 在能层$r_+ < r < r_E(\theta)$中，没有东西能保持静止。零角动量观测者以$\omega = -g_{t\phi}/g_{\phi\phi}$转动，视界以$\Omega_H = ac/(r_+^2 + a^2)$转动。
- 在远处，参考系拖曳使陀螺以$G[3(\mathbf J\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf J]/(c^2r^3)$的角速度转动。引力探测器B测得$37.2 \pm 7.2\,\mathrm{mas/yr}$，预言是$39.2$。
- 自旋使顺行的ISCO从$6GM/c^2$移到$GM/c^2$，并且$e_{\mathrm{ISCO}}^2 = 1 - 2GM/(3c^2r)$：吸积盘辐射出静能的$5.7\%$到$42\%$。
- 穿过视界的物质有$E \ge \Omega_HL$。不可约质量$M_{\mathrm{irr}}^2 = \tfrac12M^2(1 + \sqrt{1 - \chi^2})$不能减小，黑洞的质量最多有$29\%$可以取出。
- 在类光能量条件和宇宙监督成立时，视界的总面积永不减小。
- $\delta(Mc^2) = (\kappa c^2/8\pi G)\,\delta\mathcal A + \Omega_H\,\delta J$。配上$T_H = \hbar\kappa/(2\pi ck_B)$，它就是熵为$S = k_B\mathcal A/(4\ell_P^2)$的热力学第一定律。
- 孤立黑洞的蒸发时间正比于$M^3$：对太阳质量是$2\times 10^{67}$年。
:::

## 习题 {#exercises}

::: exercise 并合产物的自转 {level=1 check="100.2"}
GW150914的最终黑洞有$62\,M_\odot$和$\chi = 0.67$。求$\Omega_H/2\pi$，以赫兹为单位，取四位有效数字。
::: solution
由[[#eq-omega-h]]，以及$a = \chi GM/c^2$和$r_+ = (GM/c^2)(1 + \sqrt{1 - \chi^2})$，

$$
\Omega_H = \frac{ac}{r_sr_+} = \frac{c^3}{GM}\,\frac{\chi}{2(1 + \sqrt{1 - \chi^2})} = \frac{c^3}{GM}\times\frac{0.67}{2\times 1.74236} = 0.19227\,\frac{c^3}{GM}.
$$

由$GM/c^3 = 62\times 4.92549\,\mathrm{\mu s} = 305.38\,\mathrm{\mu s}$，得$\Omega_H = 629.6\,\mathrm{s^{-1}}$，$\Omega_H/2\pi = 100.2\,\mathrm{Hz}$。黑洞并不以这个频率的倍数辐射。它的主要铃宕模式在静止系中约为$270\,\mathrm{Hz}$，来自视界外光子轨道附近的波。
:::
:::

::: exercise 中等自旋时的转动能 {level=1 check="0.0742"}
$\chi = 0.7$的黑洞，其质量有多大比例可以提取？
::: solution
$\sqrt{1 - 0.49} = 0.71414$，所以$M_{\mathrm{irr}}/M = \sqrt{1.71414/2} = 0.92578$，比例是$1 - 0.92578 = 0.0742$，即$7.4\%$，是$\chi = 1$时的四分之一。
:::
:::

::: exercise 自旋使黑洞变冷 {level=1 check="0.607"}
求$\chi = 0.9$的黑洞与同质量的不旋转黑洞的霍金温度之比。
::: solution
由[[#eq-hawking-kerr]]，比值是$2s/(1 + s)$，其中$s = \sqrt{1 - 0.81} = 0.43589$：

$$
\frac{0.87178}{1.43589} = 0.607.
$$

在$\chi = 1$时温度为零。
:::
:::

::: exercise 测量自旋 {level=2 check="0.558"}
一个已知质量的黑洞周围的吸积盘，其X射线谱表明内边缘位于$4.00\,GM/c^2$。假设它就是ISCO，并且盘顺着黑洞的自转旋转。求$\chi$和盘的效率。
::: solution
由$\varrho = 4$时的[[#eq-kerr-isco]]，

$$
\chi = \frac{\sqrt4}{3}\bigl(4 - \sqrt{10}\bigr) = \frac23\times 0.83772 = 0.558, \qquad e = \sqrt{1 - \frac16} = 0.9129.
$$

效率是$8.7\%$。这种方法很灵敏：内边缘如果在$5\,GM/c^2$，就意味着$\chi = \tfrac13\sqrt5\,(4 - \sqrt{13}) = 0.294$。
:::
:::

::: exercise 没有质量的克尔度规 {level=2 #exr-flat}
证明$M = 0$时度规[[#eq-kerr]]是平坦的，方法是说明它就是闵可夫斯基度规在下列坐标中的形式：

$$
x = \sqrt{r^2 + a^2}\,\sin\theta\cos\phi, \quad y = \sqrt{r^2 + a^2}\,\sin\theta\sin\phi, \quad z = r\cos\theta.
$$

描述$r$为常量的曲面以及集合$r = 0$。环在哪里？
::: solution
设$R = \sqrt{r^2 + a^2}\,\sin\theta$，于是$\dd x^2 + \dd y^2 = \dd R^2 + R^2\dd\phi^2$。微分是

$$
\dd R = \frac{r\sin\theta}{\sqrt{r^2 + a^2}}\,\dd r + \sqrt{r^2 + a^2}\cos\theta\,\dd\theta, \qquad \dd z = \cos\theta\,\dd r - r\sin\theta\,\dd\theta.
$$

在$\dd R^2 + \dd z^2$中，交叉项是$2r\sin\theta\cos\theta\,\dd r\,\dd\theta - 2r\sin\theta\cos\theta\,\dd r\,\dd\theta = 0$。$\dd r^2$的系数是

$$
\frac{r^2\sin^2\theta}{r^2 + a^2} + \cos^2\theta = \frac{r^2 + a^2\cos^2\theta}{r^2 + a^2} = \frac{\Sigma}{\Delta}\Big|_{M = 0},
$$

$\dd\theta^2$的系数是$(r^2 + a^2)\cos^2\theta + r^2\sin^2\theta = \Sigma$。加上$R^2\dd\phi^2 = (r^2 + a^2)\sin^2\theta\,\dd\phi^2$和$-c^2\dd t^2$，这就是$r_s = 0$时的[[#eq-kerr]]。

$r$为常量的曲面满足$(x^2 + y^2)/(r^2 + a^2) + z^2/r^2 = 1$，是沿轴向压扁的椭球面。当$r = 0$时，它退化为圆盘$z = 0$，$x^2 + y^2 \le a^2$。$\theta = \pi/2$的点是圆盘的边缘，即圆$x^2 + y^2 = a^2$。在平直空间中，那里没有什么特别。当$M \neq 0$时，曲率在这个环上发散，但在圆盘的其余部分不发散。
:::
:::

::: exercise 斯马尔公式 {level=2 #exr-smarr}
把$M$看作$\mathcal A$和$J$的函数。证明$M(\lambda\mathcal A, \lambda J) = \lambda^{1/2}M(\mathcal A, J)$，并推出$Mc^2 = \dfrac{\kappa c^2}{4\pi G}\,\mathcal A + 2\Omega_HJ$。对$J = 0$验证它。
::: hint
在$\lambda = 1$处对$\lambda$求导，并从第一定律读出偏导数。
:::
::: solution
在[[#eq-irreducible]]中代入$M_{\mathrm{irr}}^2 = c^4\mathcal A/(16\pi G^2)$：

$$
M^2 = \frac{c^4\mathcal A}{16\pi G^2} + \frac{4\pi J^2}{c^2\mathcal A}.
$$

把$\mathcal A$和$J$换成$\lambda\mathcal A$和$\lambda J$，右边就乘以$\lambda$，所以$M$乘以$\lambda^{1/2}$。在$\lambda = 1$处求导：

$$
\mathcal A\,\pdv{M}{\mathcal A} + J\,\pdv{M}{J} = \tfrac12M.
$$

由第一定律，$c^2\,\partial M/\partial\mathcal A = \kappa c^2/(8\pi G)$，$c^2\,\partial M/\partial J = \Omega_H$。两边乘以$2c^2$。

对$J = 0$，$\kappa = c^4/(4GM)$，$\mathcal A = 16\pi G^2M^2/c^4$，右边是$\dfrac{c^6}{16\pi G^2M}\cdot\dfrac{16\pi G^2M^2}{c^4} = Mc^2$。
:::
:::

::: exercise 最理想的并合 {level=2 check="1/2"}
两个质量都为$M$的极端黑洞（$\chi = 1$）并合成一个不旋转的黑洞，它们的自旋相互抵消了。面积定理允许辐射的能量，最多占初始静能$2Mc^2$的多大比例？
::: solution
对$\chi = 1$，$M_{\mathrm{irr}}^2 = \tfrac12M^2$。两个黑洞之和是$M^2$。最终的黑洞有$M_{\mathrm{irr}} = M_f$，所以$M_f^2 \ge M^2$。最好的情形是$M_f = M$，辐射出初始能量的一半。在这一半中，有$29.3$个百分点是转动能$2Mc^2(1 - 1/\sqrt2)$，它本来就可以分别从两个黑洞中提取出来。
:::
:::

::: exercise 蒸发服从广义第二定律 {level=2 check="4/3" #exr-gsl}
温度为$T$的黑体向空无一物的空间发出的辐射，携带的能流密度是$\sigma T^4$，熵流密度是$\tfrac43\sigma T^3$。对以这种方式辐射的史瓦西黑洞，求辐射得到的熵与黑洞失去的熵之比。广义第二定律满足吗？
::: solution
在很短的时间内，黑洞失去能量$\delta E$。由第一定律，它的熵减少$\delta E/T_H$。辐射得到

$$
\delta S_{\mathrm{rad}} = \frac{\tfrac43\sigma T_H^3}{\sigma T_H^4}\,\delta E = \frac43\,\frac{\delta E}{T_H}.
$$

比值是$4/3$，总熵增加$\tfrac13\,\delta E/T_H$。尽管面积减小，广义第二定律仍然成立。这个过程是不可逆的，因为辐射扩散到了空无一物的空间中。如果黑洞周围的辐射的温度恰好是$T_H$，发射与吸收就会平衡，不产生熵。
:::
:::

::: exercise 黑洞不会转得过快 {level=3}
极端克尔黑洞有$cJ = GM^2$。证明把一个小粒子扔进去，不能使它超过极端极限，也就是说，精确到粒子能量和角动量的一阶，$GM^2 - cJ$不会变成负的。
::: hint
计算$\chi = 1$时的$\Omega_H$，并利用[[#thm-penrose-process]]。
:::
::: solution
对$\chi = 1$，有$a = r_+ = GM/c^2$，以及

$$
\Omega_H = \frac{ac}{r_+^2 + a^2} = \frac{c}{2a} = \frac{c^3}{2GM}.
$$

粒子使$\delta M = E/c^2$，$\delta J = L$。精确到一阶，

$$
\delta(GM^2 - cJ) = \frac{2GM}{c^2}\,E - cL = \frac{2GM}{c^2}\Bigl(E - \frac{c^3}{2GM}L\Bigr) = \frac{2GM}{c^2}\bigl(E - \Omega_HL\bigr).
$$

由[[#thm-penrose-process]]，进入黑洞的粒子有$E \ge \Omega_HL$，所以上式不为负。角动量超过这个限度的粒子，能量太少，进不去：离心势垒把它挡回来。视界保护了自己，正如宇宙监督所要求的。对略低于极限的黑洞，需要二阶计算，结论相同（Sorce和Wald，2017）。
:::
:::

::: exercise 旋转何时驯服黑洞 {level=3 check="sqrt(2*sqrt(3)-3)"}
在$J$不变时，得到能量的史瓦西黑洞会变冷。证明旋转得足够快的克尔黑洞反而会变热，并求$(\partial T_H/\partial M)_J$变号时的$\chi$值。
::: hint
令$s = \sqrt{1 - \chi^2}$，并使用对数导数。在$J$不变时，$\chi \propto M^{-2}$。
:::
::: solution
由[[#eq-hawking-kerr]]，$\ln T_H = \ln s - \ln(1 + s) - \ln M + \text{常量}$。在$J$不变时，$\dd\ln\chi = -2\,\dd\ln M$，由$s^2 = 1 - \chi^2$，

$$
\deriv{s}{\ln M} = -\frac{\chi}{s}\,\deriv{\chi}{\ln M} = \frac{2\chi^2}{s} = \frac{2(1 - s^2)}{s}.
$$

因此

$$
\deriv{\ln T_H}{\ln M} = \Bigl(\frac1s - \frac{1}{1 + s}\Bigr)\frac{2(1 - s^2)}{s} - 1 = \frac{2(1 - s)}{s^2} - 1.
$$

当$s = 1$时它是$-1$，即史瓦西的值。当$s^2 + 2s - 2 < 0$，即$s < \sqrt3 - 1$时，它为正。变号发生在

$$
\chi^2 = 1 - (\sqrt3 - 1)^2 = 2\sqrt3 - 3, \qquad \chi = 0.681.
$$

自旋超过这个值时，$J$不变的热容为正。原因是，在$J$固定时增加能量会降低$\chi$，而离极端状态越远的黑洞越热；对快速旋转的黑洞，这一点胜过质量增大的影响。在临界自旋处，热容经过无穷大。
:::
:::
