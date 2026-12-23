你静静地漂浮在空无一物的空间里。很远的地方，从四面八方，一层薄薄的辐射球壳正以光速向你会聚，它携带的能量相当于$4.3\times 10^{6}$个太阳的静能。根据[[general-relativity/spherical-spacetimes#thm-birkhoff|伯克霍夫定理]]，壳的内部根本没有引力场：你周围的时空严格平坦，任何实验都不会告诉你有什么东西正在赶来。那么，你自己，或者你发出的一道闪光，最晚要在什么时刻动身才来得及逃走？

答案是球壳到达**之前**$85$秒。从那一刻起你就在黑洞里面了，尽管你所在的那片时空是平坦的，而且什么都还没有发生。这个数字将在[[#ex-shell]]中推导。它说明，视界不是恒星表面那样摆在某处的一件东西，而是关于哪些事件能影响哪些事件的陈述，因而也是关于整个时空的陈述。

在[[gravitation/black-holes]]中，我们穿过了史瓦西视界。这里我们要找到能一次展示整个时空的坐标，把它画在一张有限的纸上，并定义事件视界、基林视界和俘获面。然后推导支配光线如何会聚的方程，看清坍缩为什么无论是否球对称都以奇点告终。全章记$r_s = 2GM/c^2$，$f = 1 - r_s/r$，$\dd\Omega^2 = \dd\theta^2 + \sin^2\theta\,\dd\phi^2$。

## 因果结构 {#causal}

如果一条世界线的切矢量处处类时或类光，而且从不为零，就称它是**因果的**。我们假定时空是**时间定向的**：在每个事件处，光锥的一半已被标为“未来”，而且这个选择连续变化。

::: definition 时序未来与因果未来 {#def-causal-future}
事件$p$的**时序未来**$I^+(p)$，是从$p$出发沿指向未来的类时曲线能够到达的事件的集合。**因果未来**$J^+(p)$由$p$本身以及从$p$出发沿指向未来的因果曲线能够到达的所有事件组成。对事件的集合$S$，$I^+(S)$和$J^+(S)$是对$p \in S$取的并集。把曲线换成指向过去的，就同样定义了**时序过去**$I^-$和**因果过去**$J^-$。
:::

在闵可夫斯基空间中，$I^+(p)$是$p$的未来光锥的内部，$J^+(p)$是光锥连同它的内部。在弯曲时空中，有两个事实仍然成立。

::: proposition 未来的边界 {#prop-boundary}
1. 如果$q \in J^+(p)$但$q \notin I^+(p)$，那么从$p$到$q$的每条因果曲线都是类光测地线。
2. 设$S$是闭集。边界$\partial I^+(S)$上任何两点都不能用类时曲线连接；而且过$\partial I^+(S)$上不属于$S$的每一点，都有一条位于$\partial I^+(S)$内的类光测地线，它向过去延伸时，要么终止在$S$上，要么永不终止。
:::

::: proof 概要
先看(1)。设从$p$到$q$的一条因果曲线有一个拐角，在那里从类光方向$k$转到另一个类光方向$l$。位移$\eps(k + l)$满足$(k + l)\cdot(k + l) = 2k\cdot l < 0$，所以在一个小的局部惯性系里，可以用一段类时线段抄近路切掉拐角。不是测地线的类光曲线在每个局部惯性系中都是弯的，可以用同样的办法抄近路；含有一段类时部分的曲线，则可以把那里的余量分摊到整条曲线上。经得起这种改动的，只有不间断的类光测地线。

再看(2)。注意$I^+(S)$是开集。如果$x$和$y$是边界点且$y \in I^+(x)$，那么$I^+(S)$中离$x$足够近的事件仍能沿类时曲线到达$y$，于是$y \in I^+(S)$，而这对开集的边界点是不可能的。现在取不属于$S$的$q \in \partial I^+(S)$，以及$I^+(S)$中趋于它的事件$q_n \to q$，每个都有一条回到$S$的类时曲线。这些曲线聚积到一条过$q$的因果曲线上（这是技术性的部分，见Wald，1984，§8.1）。它不能进入$I^+(S)$，否则$q$就会属于$I^+(S)$；所以它位于边界上，而由(1)，它是类光测地线。
:::

因此，一组事件所能影响的范围，其前沿是由光线扫出来的。

::: definition 类光超曲面 {#def-null-hypersurface}
设超曲面$\Phi = \text{常量}$的法矢量为$k_\mu = \partial_\mu\Phi \neq 0$。如果在它上面处处有$k_\mu k^\mu = 0$，就称它是**类光的**。
:::

当$k_\mu w^\mu = 0$时，矢量$w^\mu$与超曲面相切。由于$k_\mu k^\mu = 0$，类光超曲面的法矢量$k^\mu$**自己就是切矢量**；其余的切方向都是类空的。$k^\mu$的积分曲线位于曲面之内，称为它的**生成元**。

::: theorem 生成元是类光测地线 {#thm-generators}
在类光超曲面上，$k^\nu\nabla_\nu k^\mu = \beta\,k^\mu$，其中$\beta$是某个函数。因此每条生成元都是类光测地线，不过一般不是以仿射参数表示的。设生成元的参数$s$由$k^\mu = \dd x^\mu/\dd s$定义，如果$\beta$沿这条生成元是非零常量，那么$\lambda = e^{\beta s}$是一个仿射参数。
:::

::: proof
因为$k_\mu = \partial_\mu\Phi$且联络是对称的，所以$\nabla_\nu k_\mu = \nabla_\mu k_\nu$。于是

$$
k^\nu\nabla_\nu k_\mu = k^\nu\nabla_\mu k_\nu = \tfrac12\,\partial_\mu\bigl(k_\nu k^\nu\bigr).
$$

函数$k_\nu k^\nu$在超曲面上处处为零，所以它的梯度没有沿曲面的分量，也就是与法矢量$k_\mu$成正比。这就是第一个论断；而由[[general-relativity/geodesics#eq-geodesic]]，切矢量满足这个式子的曲线，除参数化之外就是一条测地线。

设$l^\mu = \dd x^\mu/\dd\lambda = h\,k^\mu$，其中$h = \dd s/\dd\lambda$。那么

$$
l^\nu\nabla_\nu l^\mu = h\Bigl(h\beta + \deriv{h}{s}\Bigr)k^\mu,
$$

当$h \propto e^{-\beta s}$，即$\dd\lambda/\dd s \propto e^{\beta s}$时，它等于零。对常量$\beta \neq 0$积分，得到$\lambda = e^{\beta s}$，至多相差一个仿射变换。
:::

类光超曲面是一层单向膜。选取$\Phi$的符号，使$k^\mu$指向未来。对每个指向未来的因果矢量$u^\mu$都有$k_\mu u^\mu \le 0$，仅当$u \propto k$时取等号。所以沿每条穿过该曲面的因果世界线，$\Phi$都在减小，所有的穿越都朝着同一侧。

::: example 哪些球面是类光的？ {#ex-r-surfaces}
在史瓦西度规的入射爱丁顿–芬克尔斯坦形式$\dd s^2 = -f\,\dd v^2 + 2\,\dd v\,\dd r + r^2\dd\Omega^2$中，判断超曲面$r = \text{常量}$是类时、类光还是类空的。对类光的那一个，求出它的生成元以及沿生成元的一个仿射参数。
::: solution
度规的$v$–$r$块及其逆为

$$
\begin{pmatrix} -f & 1 \\ 1 & 0 \end{pmatrix}, \qquad \begin{pmatrix} 0 & 1 \\ 1 & f \end{pmatrix}.
$$

法矢量是$N_\mu = \partial_\mu r = (0, 1, 0, 0)$，所以$N_\mu N^\mu = g^{rr} = f$。当$r > r_s$时，法矢量类空，曲面类时：世界线可以停留在它上面。当$r < r_s$时，法矢量类时，曲面类空：它是一个**时刻**，只穿过一次。在$r = r_s$处，曲面是类光的。

在那里$N^\mu = g^{\mu r} = (1, 0, 0, 0)$，所以生成元就是$r = r_s$、$\theta$、$\phi$都不变的曲线，以$v$为参数。它们是悬停在视界上的光线。沿着它们$N^\nu\nabla_\nu N^\mu = \Gamma^\mu{}_{vv}$。由[[general-relativity/geodesics#eq-christoffel]]，

$$
\Gamma^v{}_{vv} = \tfrac12 g^{vr}\bigl(2\partial_vg_{rv} - \partial_rg_{vv}\bigr) = \frac{f'(r)}{2} = \frac{r_s}{2r^2}, \qquad \Gamma^r{}_{vv} = \frac{f f'}{2}.
$$

在$r = r_s$处，它们分别是$1/(2r_s)$和$0$。所以$\beta = 1/(2r_s)$，由[[#thm-generators]]，一个仿射参数是$\lambda = e^{v/(2r_s)}$。当$v \to -\infty$时，它趋于**有限**值$0$：这些光线来自一个入射坐标没有覆盖的地方。
:::
:::

## 完整的史瓦西时空 {#kruskal}

[[gravitation/black-holes]]用到了龟坐标$r_* = r + r_s\ln\abs{r/r_s - 1}$，它满足$\dd r_*/\dd r = 1/f$，以及入射类光坐标$v = ct + r_*$。对称地，还有一个出射类光坐标$u = ct - r_*$。两个一起用，在$r > r_s$处有

$$
\dd u\,\dd v = c^2\dd t^2 - \frac{\dd r^2}{f^2} \quad\Longrightarrow\quad \dd s^2 = -f\,\dd u\,\dd v + r^2\dd\Omega^2.
$$ {#eq-double-null}

径向光线满足$u = \text{常量}$（出射）或$v = \text{常量}$（入射）。但是$f$在视界处为零，而视界位于$r_* = (v - u)/2 \to -\infty$。[[#ex-r-surfaces]]告诉我们该怎么办：把$v$换成仿射参数$e^{v/(2r_s)}$，对$u$也照此办理。

::: theorem 克鲁斯卡尔–塞凯赖什坐标 {#thm-kruskal}
在$r > r_s$处，令$U = -e^{-u/(2r_s)}$，$V = e^{v/(2r_s)}$。史瓦西度规变为

$$
\dd s^2 = -\frac{4r_s^3}{r}\,e^{-r/r_s}\,\dd U\,\dd V + r^2\dd\Omega^2, \qquad UV = \Bigl(1 - \frac{r}{r_s}\Bigr)e^{r/r_s}.
$$ {#eq-kruskal}

对满足$UV < 1$的一切实数$U$、$V$，也就是对一切$r > 0$，它都是正则且非退化的。除$1/(2r_s)$之外，没有别的指数能给出在$r = r_s$处正则且非退化的度规。
:::

::: proof
试取$U = -e^{-\alpha u}$，$V = e^{\alpha v}$，其中$\alpha > 0$。那么$\dd U\,\dd V = \alpha^2e^{\alpha(v - u)}\,\dd u\,\dd v$，且$v - u = 2r_*$，所以

$$
\dd s^2 = -\frac{f}{\alpha^2}\,e^{-2\alpha r_*}\,\dd U\,\dd V + r^2\dd\Omega^2.
$$

由$r_*$的定义，在$r > r_s$处，

$$
e^{-2\alpha r_*} = e^{-2\alpha r}\Bigl(\frac{r}{r_s} - 1\Bigr)^{-2\alpha r_s}, \qquad f = \frac{r_s}{r}\Bigl(\frac{r}{r_s} - 1\Bigr),
$$

于是$\dd U\,\dd V$的系数是

$$
-\frac{r_s}{\alpha^2r}\,e^{-2\alpha r}\Bigl(\frac{r}{r_s} - 1\Bigr)^{1 - 2\alpha r_s}.
$$

只有最后一个指数为零，即$\alpha = 1/(2r_s)$时，它在$r = r_s$处才有限且不为零。这时系数是$-(4r_s^3/r)e^{-r/r_s}$。取同一个$\alpha$，

$$
UV = -e^{(v - u)/(2r_s)} = -e^{r_*/r_s} = -\Bigl(\frac{r}{r_s} - 1\Bigr)e^{r/r_s}.
$$

函数$h(r) = (1 - r/r_s)e^{r/r_s}$在$r > 0$时满足$h'(r) = -(r/r_s^2)e^{r/r_s} < 0$。它从$r = 0$处的$1$下降，在$r_s$处经过$0$，直至$-\infty$，所以每个$UV < 1$的值恰好对应一个$r > 0$。$r$光滑地依赖于$UV$，度规的所有分量都是$U$和$V$的光滑函数。度规在$U < 0 < V$的区域满足真空方程，而它的分量是$U$和$V$的解析函数，所以它处处满足这个方程。
:::

我们从外部区域$U < 0 < V$出发，但在$U = 0$或$V = 0$处并没有任何奇异之处，所以让两者取遍满足$UV < 1$的所有值。令$T = \tfrac12(U + V)$，$X = \tfrac12(V - U)$，则$\dd U\,\dd V = \dd T^2 - \dd X^2$，并且

$$
T^2 - X^2 = \Bigl(1 - \frac{r}{r_s}\Bigr)e^{r/r_s}, \qquad \frac{T}{X} = \tanh\frac{ct}{2r_s} \quad (r > r_s).
$$ {#eq-kruskal-tx}

在$(X, T)$平面上，径向光线处处是$45^\circ$的直线，$r$为常量的曲线是双曲线，$t$为常量的线是过原点的直线。两条直线$U = 0$和$V = 0$都对应$r = r_s$，把图分成四个区域。

| 区域 | 符号 | 含义 |
|---|---|---|
| I | $U < 0$，$V > 0$ | 我们所在的外部$r > r_s$ |
| II | $U > 0$，$V > 0$ | 黑洞：$r < r_s$，奇点$r = 0$在它的未来 |
| III | $U > 0$，$V < 0$ | 第二个外部，$r > r_s$，有它自己的无穷远 |
| IV | $U < 0$，$V < 0$ | 白洞：$r < r_s$，奇点在它的过去 |

时间平移$t \to t + \delta t$把$V$乘以$e^{c\,\delta t/(2r_s)}$，把$U$乘以它的倒数。因此基林矢量是

$$
\xi = \partial_0 = \frac1c\,\partial_t = \frac{1}{2r_s}\bigl(V\,\partial_V - U\,\partial_U\bigr), \qquad \xi_\mu\xi^\mu = -f.
$$ {#eq-kruskal-killing}

它对图的作用就像一个洛伦兹变换。它在I和III中类时，在$r = r_s$的两条线上类光，在交叉点为零，而在II和IV中**类空**：黑洞的内部不是静态的。

::: widget lightcones
coords: kruskal
r: 3
caption: 史瓦西黑洞附近的径向光线、一个可移动的光锥和一位下落的观测者。先看克鲁斯卡尔坐标，其中每条径向光线都沿$45^\circ$，把光锥从$r = 2GM/c^2$之外移到之内：它的形状不变，视界不过是又一条光线。然后切换到史瓦西坐标，那里的光锥在接近视界时逐渐合拢；再切换到爱丁顿–芬克尔斯坦坐标，那里的光锥则是逐渐倾倒。几何在各种坐标中都相同，不同的只是标号。
:::

### 爱因斯坦–罗森桥

在切片$T = 0$上，当$X$从$-\infty$变到$\infty$时，半径$r$从无穷大减小到$r_s$，然后又增大到无穷大：这是黑洞外部空间的两个复本，在面积为$4\pi r_s^2$的球面上接合。这就是**爱因斯坦–罗森桥**。它并不持久。在$X = 0$处$(1 - r/r_s)e^{r/r_s} = T^2$，所以桥的喉部在$T = -1$时从$r = 0$张开，$T = 0$时达到$r_s$，$T = 1$时掐断。沿$X = 0$，全过程的固有时是$\pi r_s/c$，对$10\,M_\odot$来说是$0.31\,\mathrm{ms}$。

::: proposition 桥无法通过 {#prop-bridge}
没有指向未来的因果曲线从区域I通到区域III，也没有从III通到I的。离开I的曲线进入II，在那里$r$不断减小，直到$r = 0$。
:::

::: proof
沿因果曲线$\dd s^2 \le 0$，由[[#eq-kruskal]]，这要求$\dd U\,\dd V \ge 0$。未来方向是$T = \tfrac12(U + V)$增大的方向，所以指向未来的因果曲线满足$\dd U \ge 0$和$\dd V \ge 0$。从I出发的曲线有$V > 0$，并且始终保持，而III中$V < 0$。把$U$和$V$对调就得到另一个方向的情形。曲线离开I的唯一方式是$U$变为正，这就进入了II。在那里$U$和$V$只能增大，所以$UV$增大，$r$减小。
:::

::: example 最后的消息 {#ex-last-message}
爱丽丝悬停在人马座A*（$4.30\times 10^{6}\,M_\odot$，$r_s/c = 42.4\,\mathrm{s}$）外$r = 2r_s$处。在$t = 0$时，她把鲍勃从静止释放，鲍勃沿径向自由下落。按她的时钟，她最多可以等多久，发出的无线电消息仍能在鲍勃被毁灭之前到达他那里？如果要求消息在他穿过视界之前到达，又能等多久？
::: solution
爱丽丝的消息是一条入射光线，沿着它$v$是常量。只要它的$v$小于鲍勃撞上$r = 0$时的值$v_{\mathrm{end}}$，消息就能到达鲍勃。所以我们需要鲍勃路径上的$v$。

从$r_0 = 2r_s$处静止下落的粒子有$e^2 = f(r_0) = \tfrac12$。在入射坐标中，$f\,\dd v/\dd\tau - \dd r/\dd\tau = ce$守恒，而归一化条件给出$\dd r/\dd\tau = -c\sqrt{e^2 - f}$，与$\ell = 0$时的[[gravitation/schwarzschild#eq-veff]]一致。令$r = r_s(1 + \cos\eta)$，$\eta$从$0$变到$\pi$。那么

$$
e^2 - f = \frac{r_s}{r} - \frac12 = \frac{1 - \cos\eta}{2(1 + \cos\eta)} = \frac12\tan^2\frac\eta2, \qquad c\,\dd\tau = -\frac{\dd r}{\sqrt{e^2 - f}} = 2\sqrt2\,r_s\cos^2\frac\eta2\,\dd\eta.
$$

$v$的方程是$\dd v/\dd\tau = c(e - \sqrt{e^2 - f})/f = c/(e + \sqrt{e^2 - f})$。因此

$$
\deriv{v}{\eta} = \frac{2\sqrt2\,r_s\cos^2(\eta/2)}{\tfrac{1}{\sqrt2}\bigl(1 + \tan(\eta/2)\bigr)} = 4r_s\,\frac{\cos^3(\eta/2)}{\cos(\eta/2) + \sin(\eta/2)}.
$$

令$\psi = \eta/2$，积分可以用初等函数表示。求导即可验证

$$
\int\frac{4\cos^3\psi}{\cos\psi + \sin\psi}\,\dd\psi = 2\psi + \sin\psi\cos\psi + \cos^2\psi + \ln(\cos\psi + \sin\psi).
$$

我们有$\dd\eta = 2\,\dd\psi$，而出发时$v = r_*(2r_s) = 2r_s$，所以不必再加常量：

$$
\frac{v}{r_s} = 4\psi + 2\sin\psi\cos\psi + 2\cos^2\psi + 2\ln(\cos\psi + \sin\psi).
$$

在奇点$\psi = \pi/2$处，它恰好给出$v_{\mathrm{end}} = 2\pi r_s$。在视界$\psi = \pi/4$处，它等于$\pi + 2 + \ln2 = 5.83$。

爱丽丝停留在$r_* = 2r_s$处，所以她在$t$时刻发出的信号有$v = ct + 2r_s$。信号及时到达的条件是

$$
ct < (2\pi - 2)r_s = 4.28\,r_s, \qquad t < 4.28\times 42.4\,\mathrm{s} = 181\,\mathrm{s}.
$$

她的时钟的快慢是$t$的$\sqrt{1 - r_s/r} = 1/\sqrt2$倍，所以她有$128\,\mathrm{s}$。如果要在视界之外追上他，她必须在$ct = (\pi + \ln2)r_s = 3.83\,r_s$之前发出，即$t$为$162\,\mathrm{s}$，她的时钟为$115\,\mathrm{s}$。在最后的$13$秒里，她是在对一个已在黑洞内部的人说话。他听得见她，却无法回答。
:::
:::

::: quiz
爱丽丝从区域I落入黑洞。伊芙住在区域III，从她那一侧落进来。下列哪个说法正确？
- [ ] 她们永远不能相互影响，因为没有因果曲线连接区域I和III。
- [x] 她们可以在区域II中相遇，但谁也不能把消息带回或送回自己的家。
- [ ] 她们可以在$T = 0$时在桥上相遇，然后回到各自的外部。
- [ ] 她们只能在奇点相遇。
::: solution
[[#prop-bridge]]禁止的是**从I到III**的曲线。它并不禁止I和III的因果未来相互重叠，而它们在区域II中确实重叠。两位跳得足够早的观测者可以在那里握手。此后两人的$r$都不断减小，直到$r = 0$。
:::
:::

## 把无穷远画在有限的纸上 {#penrose}

要说光“逃逸到无穷远”，就得说清楚无穷远是什么。彭罗斯的想法是用一次重新标度把它拉到有限距离处，而不改变光锥。设$\tilde g_{\mu\nu} = \omega^2g_{\mu\nu}$，其中$\omega$是正函数。一个矢量对$\tilde g$是类时、类光还是类空的，与对$g$完全一样。两个度规有相同的因果结构，甚至除参数化外有相同的类光测地线（[[#exr-conformal]]）。

取球坐标中的闵可夫斯基空间，令$u = ct - r$，$v = ct + r$，于是$\dd s^2 = -\dd u\,\dd v + \tfrac14(v - u)^2\dd\Omega^2$且$u \le v$。任选一个长度$L$，令$u = L\tan P$，$v = L\tan Q$，其中$-\pi/2 < P \le Q < \pi/2$。由于

$$
\dd u\,\dd v = \frac{L^2\,\dd P\,\dd Q}{\cos^2P\cos^2Q}, \qquad \frac{v - u}{2} = \frac L2(\tan Q - \tan P) = \frac{L\sin(Q - P)}{2\cos P\cos Q},
$$

度规为

$$
\dd s^2 = \frac{L^2}{4\cos^2P\cos^2Q}\bigl[-4\,\dd P\,\dd Q + \sin^2(Q - P)\,\dd\Omega^2\bigr].
$$ {#eq-compact}

前面的因子在无穷远处发散，我们把它丢掉。令$\bar T = P + Q$，$\bar R = Q - P$，方括号就是$-\dd\bar T^2 + \dd\bar R^2 + \sin^2\bar R\,\dd\Omega^2$，它直到边缘都是正则的。整个闵可夫斯基空间都装进了三角形$0 \le \bar R < \pi$，$\abs{\bar T} < \pi - \bar R$。

| 记号 | 位置 | 什么终止或开始于此 |
|---|---|---|
| $i^+$，$i^-$ | 上、下两个顶点，$\bar T = \pm\pi$ | 所有类时测地线的未来端和过去端 |
| $i^0$ | 右顶点，$\bar R = \pi$ | 所有类空测地线的端点 |
| $\mathscr I^+$ | 边$Q = \pi/2$ | **未来类光无穷远**，出射光线终止于此 |
| $\mathscr I^-$ | 边$P = -\pi/2$ | **过去类光无穷远**，入射光线开始于此 |

::: definition 彭罗斯图 {#def-penrose-diagram}
球对称时空的**彭罗斯图**，是作共形重新标度并选取适当坐标之后，画出的它的时间方向和径向，其中径向光线保持$45^\circ$，无穷远被拉到有限距离处。图上每一点代表一个二维球面，只有正则中心处的$r = 0$线除外。
:::

对史瓦西时空，我们从[[#eq-kruskal]]出发，令$U = \tan P$，$V = \tan Q$。视界是直线$P = 0$和$Q = 0$。奇点$UV = 1$变成$\tan P\tan Q = 1$，也就是$\cos(P + Q) = 0$，即

$$
P + Q = \pm\frac{\pi}{2}.
$$

在图中，每个奇点都是一条**水平**直线。它是类空的：不是空间中心的一个点，而是一个时刻。区域I和III各有自己的$\mathscr I^\pm$和$i^0$。整个图是一个立在一角上的正方形，上下两个角被切掉了。

::: widget lightcones
coords: penrose
r: 1.5
caption: 同一个黑洞，无穷远画在有限距离处。在彭罗斯图中把光锥放到视界之内，即半径小于$2$（以$GM/c^2$为单位）处。未来光锥的两条边都撞上奇点，而奇点是一条水平线：没有哪个方向能避开它。把光锥移到外面：现在有一条边到达未来类光无穷远。视界正是把这两种情形分开的那条线。
:::

### 恒星坍缩 {#collapse}

真实的黑洞曾经是恒星，而真空解只在恒星外部成立。奥本海默（J. Robert Oppenheimer）和斯奈德（Hartland Snyder）在1939年解出了最简单的情形：一个由无压强尘埃组成的均匀球，从静止释放。

**外部。**球的表面在史瓦西度规中自由下落。从$R_0$处静止开始，径向方程是$(\dd R/\dd\tau)^2 = c^2(r_s/R - r_s/R_0)$，它的解是摆线：

$$
R = \frac{R_0}{2}(1 + \cos\eta), \qquad \tau = \frac{R_0}{2c}\sqrt{\frac{R_0}{r_s}}\,(\eta + \sin\eta), \qquad 0 \le \eta \le \pi.
$$ {#eq-cycloid}

**内部。**从静止开始的均匀尘埃是一个充满物质的闭合宇宙的一部分，从它最大的时刻起坍缩：

$$
\dd s^2 = b(\eta)^2\bigl(-\dd\eta^2 + \dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr), \qquad b = \frac{b_0}{2}(1 + \cos\eta), \qquad c\tau = \frac{b_0}{2}(\eta + \sin\eta),
$$ {#eq-os-interior}

其中$0 \le \chi \le \chi_0$（见[[general-relativity/cosmological-spacetimes]]）。尘埃停留在$\chi$不变处。在表面上，两种描述给出的球面半径必须一致，即$R = b\sin\chi_0$，固有时也必须一致。与[[#eq-cycloid]]比较，要使两者对所有$\eta$都成立，应有

$$
b_0 = R_0\sqrt{\frac{R_0}{r_s}}, \qquad \sin\chi_0 = \sqrt{\frac{r_s}{R_0}}.
$$ {#eq-os-match}

衔接是光滑的，表面上没有额外的物质层，验证见Poisson（2004）§3.8。在彭罗斯图中，恒星占据左侧部分，它的正则中心是竖直的左边缘。奇点是一条水平线，从这条边缘的顶端向右伸展，在拐角$i^+$处与$\mathscr I^+$相接。事件视界是终止于这个拐角的$45^\circ$直线；沿它倒退回去，它进入恒星，到达中心。区域III和IV，即第二个外部和白洞，根本不存在。

::: example 尘埃球的坍缩 {#ex-collapse}
一个$10\,M_\odot$的均匀尘埃球在$R_0 = 10r_s = 295\,\mathrm{km}$处从静止释放。求由尘埃测得的下列固有时：(a)表面穿过$r_s$；(b)到达奇点；(c)能够逃逸的最后一条光线离开**中心**。
::: solution
这里$r_s/c = 98.51\,\mathrm{\mu s}$，[[#eq-cycloid]]中的系数是$\tfrac12\times 10\times\sqrt{10}\times 98.51\,\mathrm{\mu s} = 1.558\,\mathrm{ms}$。由[[#eq-os-match]]，$\sin\chi_0 = 1/\sqrt{10}$，所以$\chi_0 = 0.3218$。

(a)当$\tfrac12(1 + \cos\eta) = \cos^2(\eta/2) = r_s/R_0 = \sin^2\chi_0$时，表面位于$r_s$，即

$$
\eta_c = \pi - 2\chi_0 = 2.498, \qquad \tau_c = 1.558\,(2.498 + \sin2.498) = 4.826\,\mathrm{ms}.
$$

(b)奇点位于$\eta = \pi$：$\tau = \pi\times 1.558 = 4.893\,\mathrm{ms}$。它等于从$R_0$开始的牛顿自由下落时间。

(c)在[[#eq-os-interior]]中，径向光线满足$\dd\eta = \pm\dd\chi$。没能逃逸的光线中最靠外的一条，恰好在表面穿过$r_s$时到达表面，此后永远停留在$r_s$。它离开中心$\chi = 0$的时刻是

$$
\eta_e = \eta_c - \chi_0 = \pi - 3\chi_0 = 2.176, \qquad \tau_e = 1.558\,(2.176 + \sin2.176) = 4.670\,\mathrm{ms}.
$$

所以视界在表面穿过$r_s$之前$155\,\mathrm{\mu s}$诞生于中心，那时表面还在$5(1 + \cos\eta_e)r_s = 2.15\,r_s$处。它以光速穿过尘埃向外扩展，最后停在$r_s$。
:::
:::

## 事件视界 {#event}

::: definition 事件视界 {#def-event-horizon}
设$\mathcal M$是渐近平坦时空，$\mathscr I^+$是它的未来类光无穷远。**黑洞区域**是这样一些事件的集合：从它们出发，没有因果曲线能到达$\mathscr I^+$，

$$
\mathcal B = \mathcal M \setminus J^-(\mathscr I^+),
$$

而**事件视界**$\mathcal H^+$是它的边界。
:::

这里“渐近平坦”是指时空具有像闵可夫斯基空间的$\mathscr I^\pm$那样的共形边界。要知道$J^-(\mathscr I^+)$，就必须知道整个未来。视界是**目的论式的**：决定它的是光线最终到了哪里，而不是眼下的任何情况。

::: proposition 视界的结构 {#prop-horizon-structure}
事件视界（在它光滑的地方）是类光超曲面，由类光测地线生成；这些测地线一旦进入视界，朝未来就再也不会离开。
:::

::: proof 概要
把[[#prop-boundary]]中的时间方向反过来，用于$\mathscr I^+$的过去。过$\mathcal H^+$上每一点$p$，都有一条朝未来始终留在边界上的类光测地线，它只可能终止在$\mathscr I^+$上。但如果真是这样，$p$附近的所有事件都能向$\mathscr I^+$上更晚的点发出信号，$p$就不会在边界上了。精确的条件见Wald（1984）§12.2。
:::

生成元可以有**起点**：在[[#ex-collapse]]中，它们都从同一个事件，即恒星中心处开始。但没有一条会离开。

有一个简单的精确解展示了视界的增长。让爱丁顿–芬克尔斯坦形式中的质量随入射光线而变：

$$
\dd s^2 = -\Bigl(1 - \frac{r_s(v)}{r}\Bigr)\dd v^2 + 2\,\dd v\,\dd r + r^2\dd\Omega^2, \qquad T_{vv} = \frac{c^4}{8\pi G}\,\frac{r_s'(v)}{r^2}.
$$ {#eq-vaidya}

这就是**魏迪雅（Vaidya）度规**，它满足爱因斯坦方程，其中的辐射沿光线$v = \text{常量}$向内流动。出射的径向光线满足$\dd r/\dd v = \tfrac12\bigl(1 - r_s(v)/r\bigr)$。

::: example 八十五秒 {#ex-shell}
求解本章开头的问题。一层薄的辐射球壳总能量为$Mc^2$，其中$M = 4.30\times 10^{6}\,M_\odot$，沿$v = 0$向中心会聚。壳内的空间空无一物。事件视界什么时候到达位于中心的观测者？
::: solution
在[[#eq-vaidya]]中，$v < 0$时取$r_s(v) = 0$，$v > 0$时取$r_s(v) = r_s$。$v > 0$时视界在$r = r_s$处：那里$r > r_s$的出射光线满足$\dd r/\dd v > 0$，能够逃逸，而$r < r_s$的光线落回去。$v < 0$时度规是平坦的，我们沿视界光线倒推。它满足$\dd r/\dd v = \tfrac12$，并且在$v = 0$时必须位于$r = r_s$，所以

$$
r_{\mathrm{hor}}(v) = \begin{cases} r_s + \tfrac12v, & -2r_s \le v \le 0,\\ r_s, & v \ge 0. \end{cases}
$$

视界在$v = -2r_s$时从中心$r = 0$开始。在中心$v = ct$，球壳在$v = 0$时到达那里。因此，视界先于球壳

$$
\Delta t = \frac{2r_s}{c} = 2\times 42.4\,\mathrm{s} = 84.7\,\mathrm{s}
$$

经过观测者。比这更早发出的闪光在$r > r_s$处遇到入射的球壳，能够逃逸，只是有所延迟并发生红移。更晚发出的闪光在$r < r_s$处遇到球壳，就此一去不返。
:::
:::

::: widget plot
f: if(x <= s, 2*(x - s), if(s > 1, 2*(x - s + ln((x - 1)/(s - 1))), sqrt(-1))); if(s < 1, if(x < s, 2*(x - s + ln((1 - x)/(1 - s))), sqrt(-1)), sqrt(-1)); if(x < 1, 2*(x - 1), 1500*(x - 1))
x: 0, 2.4
y: -3, 5
sliders: s=1.1:0.6:1.6:0.02
labels: \text{从中心发出的闪光}; \text{同一闪光落回}; \text{事件视界}
caption: 横轴是半径$r$，纵轴是入射时间$v$，都以$r_s$为单位。辐射球壳沿直线$v = 0$到达。在$v = -2s$时从中心发出的闪光，在$r = s$处遇到球壳。$s > 1$时它能逃逸，但如果$s$只比$1$大一点点，它会在$r = 1$附近久久徘徊。把$s$调到$1$以下：闪光遇到球壳后掉头，落向$r = 0$。第三条曲线是事件视界。它从$v = -2$处开始，位于平坦的空无一物的空间中，那时还没有任何东西到达这个区域。
:::

::: warning 用仪器寻找视界
没有任何局域实验能探测到事件视界。在[[#ex-shell]]中，它穿过平坦空间，而且在物质落到它上面**之前**就开始增长。这并不违反因果律：视界不是任何事情的原因。它是我们在已经完成的时空上画出的一条线。
:::

::: quiz
一个计算机模拟追踪两个黑洞的并合。要画出某一步的事件视界，需要知道什么？
- [ ] 那一步的度规及其一阶导数。
- [ ] 那一步的度规，以及到那时为止物质的历史。
- [x] 模拟余下的部分，直到最终的黑洞稳定下来。
- [ ] 什么都不需要：视界就在$g_{tt} = 0$处。
::: solution
视界是$\partial J^-(\mathscr I^+)$，所以它在某一时刻的位置取决于未来。实际做法是在末尾黑洞几乎稳态时找到它，再沿时间反向追踪光线。在运行过程中，程序寻找的是**俘获面**（[[#trapped]]），它可以在单个时间切片上找到。对旋转黑洞，判据$g_{tt} = 0$并不成立。
:::
:::

## 基林视界与表面引力 {#killing}

在稳态时空中，对称性提供了一个优先的矢量场，视界也就终究可以局部地找到：它就是基林矢量（[[general-relativity/geodesics#def-killing]]）变为类光的地方。

::: definition 基林视界 {#def-killing-horizon}
设$\mathcal H$是类光超曲面，$\xi$是基林矢量。如果在$\mathcal H$上$\xi$不为零、类光并且垂直于$\mathcal H$，也就是与它的生成元相切，就称$\mathcal H$是$\xi$的**基林视界**。
:::

在基林视界上，函数$\xi_\nu\xi^\nu$为零，所以它的梯度垂直于$\mathcal H$，因而与$\xi_\mu$成正比。

::: definition 表面引力 {#def-surface-gravity}
基林视界的**表面引力**$\kappa$由下列两个在$\mathcal H$上成立的方程中的任一个定义：

$$
\partial_\mu(\xi_\nu\xi^\nu) = -\frac{2\kappa}{c^2}\,\xi_\mu \qquad\Longleftrightarrow\qquad \xi^\nu\nabla_\nu\xi^\mu = \frac{\kappa}{c^2}\,\xi^\mu.
$$ {#eq-surface-gravity}

对黑洞，$\xi$的归一化使它的时间平移部分为$\partial_0$，并且在无穷远处$g_{00} \to -1$。
:::

由基林方程[[general-relativity/geodesics#eq-killing]]，两种形式一致：$\partial_\mu(\xi_\nu\xi^\nu) = 2\xi^\nu\nabla_\mu\xi_\nu = -2\xi^\nu\nabla_\nu\xi_\mu$。第二种形式说明，$\kappa/c^2$就是[[#thm-generators]]中的数$\beta$。因子$c^2$使$\kappa$成为加速度。

::: theorem 静态视界的表面引力 {#thm-static-kappa}
设$\dd s^2 = -f(r)c^2\dd t^2 + \dd r^2/f(r) + r^2\dd\Omega^2$，其中$f(r_h) = 0$且$f'(r_h) > 0$。那么$r = r_h$是$\xi = \partial_0$的基林视界，并且

$$
\kappa = \tfrac12c^2f'(r_h).
$$ {#eq-static-kappa}

对史瓦西度规，$\kappa = \dfrac{c^2}{2r_s} = \dfrac{c^4}{4GM}$。
:::

::: proof
使用入射坐标$v = ct + \int\dd r/f$，像在[[gravitation/black-holes#prop-ef]]中那样，$\dd s^2 = -f\,\dd v^2 + 2\,\dd v\,\dd r + r^2\dd\Omega^2$。于是$\xi = \partial_v$，$\xi_\mu\xi^\mu = g_{vv} = -f$。降下指标后的分量是$\xi_\mu = g_{\mu v} = (-f, 1, 0, 0)$，在$r_h$处等于$\partial_\mu r$。所以$\xi$在那里类光，并且垂直于该曲面。此外，在视界上$\partial_\mu(\xi_\nu\xi^\nu) = -f'(r_h)\,\partial_\mu r = -f'(r_h)\,\xi_\mu$。与[[#eq-surface-gravity]]比较，得到$2\kappa/c^2 = f'(r_h)$。对史瓦西度规，$f' = r_s/r^2$。
:::

**表面引力是在远处测得的、维持悬停所需的力。**静态观测者有$u^\mu = c\,\xi^\mu/\sqrt f$。由于$f$沿她的世界线不变，她的加速度是

$$
a_\mu = u^\nu\nabla_\nu u_\mu = \frac{c^2}{f}\,\xi^\nu\nabla_\nu\xi_\mu = -\frac{c^2}{2f}\,\partial_\mu(\xi_\nu\xi^\nu) = \frac{c^2}{2f}\,\partial_\mu f,
$$

大小为$a = \sqrt{g^{rr}}\,c^2f'/(2f) = c^2f'/(2\sqrt f)$。它在视界处发散。但是设想她吊在一根很长的轻绳上。把她提高固有距离$\delta s$，在当地需要能量$ma\,\delta s$，而从那里送到无穷远的能量会红移一个因子$\sqrt f$。所以绳子远端的力，按单位质量计，是$\sqrt f\,a = \tfrac12c^2f'$，它趋于$\kappa$。对一个太阳质量，$\kappa = 1.52\times 10^{13}\,\mathrm{m/s^2}$，而且黑洞越重，它越**小**。

**它决定了每个这样的视界附近的几何。**设$\rho$是在$t$不变时到视界的固有距离。在$r_h$附近$f \approx (2\kappa/c^2)(r - r_h)$，所以

$$
\rho = \int_{r_h}^r\frac{\dd r'}{\sqrt{f(r')}} \approx \sqrt{\frac{2c^2(r - r_h)}{\kappa}}, \qquad f \approx \Bigl(\frac{\kappa\rho}{c^2}\Bigr)^2,
$$

度规近似为

$$
\dd s^2 \approx -\Bigl(\frac{\kappa\rho}{c^2}\Bigr)^2c^2\dd t^2 + \dd\rho^2 + r_h^2\,\dd\Omega^2.
$$ {#eq-near-horizon}

前两项其实是换了装束的平直时空。令$c\hat T = \rho\sinh(\kappa t/c)$，$\hat X = \rho\cosh(\kappa t/c)$，它们就变成$-c^2\dd\hat T^2 + \dd\hat X^2$。从近处看，黑洞的视界就是空无一物的空间中加速观测者的视界。

::: example 火箭的视界 {#ex-rindler}
平直时空中的一枚火箭具有恒定的固有加速度$a$，于是$x = (c^2/a)\cosh(a\tau/c)$，$ct = (c^2/a)\sinh(a\tau/c)$。求与它的运动相联系的基林视界；$a = 9.80\,\mathrm{m/s^2}$时视界到火箭的距离；以及把$\xi$归一化为在火箭上$\xi_\mu\xi^\mu = -1$时，视界的表面引力。
::: solution
这条世界线是洛伦兹变换的一条轨道，由基林矢量$\xi = (a/c^2)(x\,\partial_0 + ct\,\partial_x)$生成。它的模方是$\xi_\mu\xi^\mu = (a/c^2)^2(c^2t^2 - x^2)$，在火箭上等于$-1$，在平面$x = ct > 0$上为零。从这个平面之外发出的信号永远到不了火箭。在火箭的静止系中，到它的距离始终是$c^2/a = 9.2\times 10^{15}\,\mathrm{m}$，即$0.97$光年。

在$x = ct$上，按$(ct, x)$的顺序，各分量为

$$
\partial_\mu(\xi_\nu\xi^\nu) = \Bigl(\frac{a}{c^2}\Bigr)^2(2ct, -2x) = \frac{2a^2x}{c^4}(1, -1), \qquad \xi_\mu = \frac{a}{c^2}(-x, ct) = \frac{ax}{c^2}(-1, 1).
$$

所以$\partial_\mu(\xi_\nu\xi^\nu) = -(2a/c^2)\xi_\mu$，$\kappa = a$。这个**林德勒（Rindler）视界**的表面引力，就是用来归一化$\xi$的那位观测者的加速度。
:::
:::

::: remark 加速的温度计
1976年，安鲁（William Unruh）证明，具有恒定加速度$a$的探测器对量子场真空的响应，就好像它处在温度为$T = \hbar a/(2\pi ck_B)$的热辐射中一样。结合[[#eq-near-horizon]]，这提示每个有表面引力的视界都有温度，见[[general-relativity/rotating-black-holes#eq-hawking-kerr]]。
:::

## 俘获面与光线的会聚 {#trapped}

事件视界是整体性的，基林视界则需要对称性。对一颗歪歪斜斜地坍缩的恒星，我们需要某种局部的概念。

让平直空间中一个闭合凸曲面的每一点在同一瞬间发出闪光。有两个波前离开它：外面的面积增大，里面的面积减小。在黑洞内部，两个都减小。为了把这一点定量化，考虑一族光线，某个区域中的每个事件都恰有一条通过：这称为**类光线汇**。它的切矢量以仿射参数表示，$k^\mu = \dd x^\mu/\dd\lambda$，所以$k_\mu k^\mu = 0$，$k^\nu\nabla_\nu k^\mu = 0$。它的**膨胀**定义为$\theta = \nabla_\mu k^\mu$。

相邻光线之间的位移$\zeta^\mu$随光线一起被携带，所以$k^\nu\nabla_\nu\zeta^\mu = \zeta^\nu\nabla_\nu k^\mu$。记$B_{\mu\nu} = \nabla_\nu k_\mu$。对$k_\mu k^\mu = 0$求导给出$k^\mu B_{\mu\nu} = 0$，测地线方程给出$B_{\mu\nu}k^\nu = 0$。所以$B$只作用在垂直于光线的两个横向上。设$e_1$、$e_2$是一对垂直于$k$的标准正交矢量，沿光线平行移动。对垂直于$k$的位移，其分量满足$\dd\zeta_A/\dd\lambda = B_{AB}\zeta_B$，$A, B = 1, 2$。两个这样的位移张成的面积$\mathcal A$，其变化率由迹给出：

$$
\theta = B_{11} + B_{22} = \frac{1}{\mathcal A}\deriv{\mathcal A}{\lambda}.
$$ {#eq-area-rate}

膨胀就是细光束横截面积的相对变化率。

::: theorem 光线的瑞乔杜里方程 {#thm-raychaudhuri}
沿以仿射参数表示的类光测地线汇，

$$
\deriv{\theta}{\lambda} = -\tfrac12\theta^2 - \sigma_{\mu\nu}\sigma^{\mu\nu} + \omega_{\mu\nu}\omega^{\mu\nu} - R_{\mu\nu}k^\mu k^\nu,
$$ {#eq-raychaudhuri}

其中剪切$\sigma$和转动$\omega$分别是$B_{AB}$的对称无迹部分和反对称部分。两个平方项都非负。如果光线垂直于一族超曲面$\Phi = \text{常量}$，例如当光线垂直地离开一个二维曲面时，则$\omega = 0$。
:::

::: proof
沿光线对$\theta = \nabla_\mu k^\mu$求导，并利用对易式[[general-relativity/curvature#eq-commutator]]交换求导次序：

$$
k^\lambda\nabla_\lambda\nabla_\mu k^\mu = k^\lambda\nabla_\mu\nabla_\lambda k^\mu + k^\lambda R^\mu{}_{\sigma\lambda\mu}k^\sigma.
$$

最后一项中$R^\mu{}_{\sigma\lambda\mu} = -R^\mu{}_{\sigma\mu\lambda} = -R_{\sigma\lambda}$。在第一项中，把$k^\lambda$移到导数里面：

$$
k^\lambda\nabla_\mu\nabla_\lambda k^\mu = \nabla_\mu\bigl(k^\lambda\nabla_\lambda k^\mu\bigr) - (\nabla_\mu k^\lambda)(\nabla_\lambda k^\mu) = 0 - B^\lambda{}_\mu B^\mu{}_\lambda.
$$

至此$\dd\theta/\dd\lambda = -B^\lambda{}_\mu B^\mu{}_\lambda - R_{\mu\nu}k^\mu k^\nu$。为了计算平方项，补充第二个类光矢量$n$，使$k\cdot n = -1$，$n\cdot e_A = 0$，从而把$k$、$e_1$、$e_2$扩充为一组基。逆度规是$g^{\mu\nu} = -k^\mu n^\nu - n^\mu k^\nu + e_1^\mu e_1^\nu + e_2^\mu e_2^\nu$。把它代入$B_{\mu\nu}B_{\rho\sigma}g^{\mu\sigma}g^{\nu\rho}$。每个含$n$的项，其配对的位置上都有一个$k$，而$k$与$B$的任一指标缩并都得零。只有横向部分留下来：

$$
B^\lambda{}_\mu B^\mu{}_\lambda = \sum_{A,B}B_{AB}B_{BA}.
$$

把这个$2\times2$矩阵分解为$B_{AB} = \tfrac12\theta\,\delta_{AB} + \sigma_{AB} + \omega_{AB}$。在它的平方的迹中，交叉项为零，对称部分贡献$\tfrac12\theta^2 + \sigma_{AB}\sigma_{AB}$，反对称部分贡献$\omega_{AB}\omega_{BA} = -\omega_{AB}\omega_{AB}$。这就是[[#eq-raychaudhuri]]。

如果$k_\mu = \partial_\mu\Phi$，那么$B_{\mu\nu}$是对称的，$\omega = 0$。
:::

推导这个方程时没有用到爱因斯坦方程。现在来用它。把[[general-relativity/einstein-equation#eq-einstein]]与类光矢量缩并两次，正比于$g_{\mu\nu}$的项，包括$\Lambda$项，都消失了：

$$
R_{\mu\nu}k^\mu k^\nu = \frac{8\pi G}{c^4}\,T_{\mu\nu}k^\mu k^\nu.
$$

如果物质满足**类光能量条件**（[[general-relativity/einstein-equation#def-energy-conditions]]），右边就是非负的，普通的经典物质都满足它。于是引力使光线会聚：当$\omega = 0$时，[[#eq-raychaudhuri]]右边的每一项都是负的或为零。

::: theorem 会聚定理 {#thm-focusing}
设$\omega = 0$且$R_{\mu\nu}k^\mu k^\nu \ge 0$。如果在一条光线的某点$\theta = \theta_0 < 0$，那么只要光线能延伸那么远，在仿射距离$2/\abs{\theta_0}$以内就有$\theta \to -\infty$。
:::

::: proof
由[[#eq-raychaudhuri]]，$\dd\theta/\dd\lambda \le -\tfrac12\theta^2$。所以$\theta$始终为负，并且

$$
\deriv{}{\lambda}\Bigl(\frac1\theta\Bigr) = -\frac{1}{\theta^2}\deriv{\theta}{\lambda} \ge \frac12 \quad\Longrightarrow\quad \frac{1}{\theta(\lambda)} \ge -\frac{1}{\abs{\theta_0}} + \frac\lambda2.
$$

左边是负的，必定在某个$\lambda \le 2/\abs{\theta_0}$处从下方达到零。在那里$\theta \to -\infty$，相邻的光线相交。
:::

相邻光线相交的地方称为**焦点**。它本身没有什么危害：每个透镜都会造出一个。

::: definition 俘获面 {#def-trapped}
**俘获面**是闭合的（紧致且无边界的）类空二维曲面，垂直于它的两族指向未来的类光测地线，在曲面的每一点都有$\theta < 0$。
:::

::: example 史瓦西时空中的球面 {#ex-expansions}
对视界外和视界内半径为$r$的球面，求垂直于它的两族径向类光线汇的膨胀。
::: solution
细的径向光束的横截面积$\mathcal A \propto r^2$，所以由[[#eq-area-rate]]，$\theta = (2/r)\,\dd r/\dd\lambda$。对径向类光测地线，守恒的能量给出$\dd r/\dd\lambda = \pm E$，$E$是常量，我们可以重新标度$\lambda$使$E = 1$。

- **视界外**，一族有$\dd r/\dd\lambda = +1$和$\theta = 2/r$，另一族有$\dd r/\dd\lambda = -1$和$\theta = -2/r$，与平直空间中完全一样。
- **黑洞内**，每条指向未来的类光曲线都有$\dd r < 0$。两族都有$\theta = -2/r$，每个$r < r_s$的球面都是俘获面。
- **视界上**，“出射”光线就是生成元，$r$沿它们不变：$\theta = 0$。

作为检验，对$\dd r/\dd\lambda = \pm1$时的$\theta = \pm2/r$，有$\dd\theta/\dd\lambda = -2/r^2 = -\tfrac12\theta^2$。这就是$\sigma = \omega = 0$且$R_{\mu\nu} = 0$时的[[#eq-raychaudhuri]]。在魏迪雅度规中，出射光线恰好当$r < r_s(v)$时有$\dd r/\dd v < 0$，所以这些球面就是俘获面。因此在[[#ex-shell]]中，$v < 0$时没有俘获球面，尽管那个区域的一部分已在事件视界之内。
:::
:::

时间切片上俘获区域的外边界称为**表观视界**。它可以由这个切片上的数据算出。在类光能量条件和宇宙监督成立时，它位于事件视界之内或与之重合（Wald，1984，§12.2）；对稳态黑洞，两者重合。

俘获面的定义用的是紧致曲面上的严格不等式。所以，如果球对称坍缩产生了俘获球面，稍微变形的坍缩仍会产生俘获面。下面的结果不依赖于对称性。

## 彭罗斯奇点定理 {#singularity}

$r = 0$处的奇点会不会只是完美对称造成的偶然？精确地朝一点下落的尘埃必然在那里相撞，但真实的物质也许会相互擦过，再飞出来。1965年，彭罗斯证明不对称无济于事：俘获面一旦形成，奇点就随之而来。

如果某条类光测地线不能延伸到任意大的仿射参数值，就称时空朝未来是**类光测地不完备**的：一个光子的历史到此中断。**柯西超曲面**是这样一个超曲面：每条不可延伸的因果曲线都与它相遇，每条不可延伸的类时曲线恰好相遇一次，因此它上面的数据决定了整个时空。具有柯西超曲面的时空称为**整体双曲**的。

::: theorem 彭罗斯奇点定理（1965） {#thm-penrose}
设$(\mathcal M, g)$是连通的、时间定向的时空，满足

1. 对每个类光矢量$k$，$R_{\mu\nu}k^\mu k^\nu \ge 0$；
2. 存在柯西超曲面$\Sigma$，而且它不是紧致的；
3. 存在俘获面$S$。

在$S$上连续地选取两族垂直测地线的切矢量$k$，设$\theta_0 < 0$是两个膨胀的最大值。那么，至少有一条垂直于$S$的指向未来的类光测地线，不能延伸到从$S$起算的仿射参数$2/\abs{\theta_0}$之外。特别地，$\mathcal M$是类光测地不完备的。
:::

::: proof 概要
假设每条垂直于$S$的指向未来的类光测地线都至少能延伸到仿射参数$\ell = 2/\abs{\theta_0}$。我们来导出矛盾。

**第一步：$S$的未来的边界是紧致的。**由[[#prop-boundary]]和整体双曲性，$\partial J^+(S)$由从$S$出发的类光测地线上的点组成。它们垂直地出发，否则$S$上邻近的某一点就有一条类时路线通到同一事件。类光测地线一旦越过焦点，就离开$\partial J^+(S)$而进入$I^+(S)$。由假设1和[[#thm-focusing]]，每条测地线在仿射距离$\ell$以内都有焦点。所以$\partial J^+(S)$包含在紧致集$S\times\{\text{两个方向}\}\times[0, \ell]$在“沿测地线前进”这个连续映射下的像中。它是闭集，而紧致集的闭子集是紧致的。

**第二步：但它不可能紧致。**边界$\partial J^+(S)$是没有边缘的三维拓扑流形，任何类时曲线都不会与它相遇两次。在$\mathcal M$上选一个光滑的类时矢量场。它的每条积分曲线与$\Sigma$恰好相遇一次，与$\partial J^+(S)$至多相遇一次，所以沿这些曲线移动，就给出从$\partial J^+(S)$到$\Sigma$的连续单射。它的像是紧致的，因而是闭集。它的像又是开集，因为同维数流形之间的连续单射是开映射（布劳威尔区域不变性定理）。由于$\Sigma$是连通的，像就是整个$\Sigma$，$\Sigma$就会是紧致的。这与假设2矛盾。

未加证明而引用的事实，即测地线越过焦点后离开边界，以及边界是拓扑流形，见Wald（1984）§§8.1、9.3和9.5。
:::

用一句话说：从俘获面发出的波前会合拢成一堵没有边缘的有限的墙，而开放的宇宙容不下这样的墙，所以有些光线必定中断。压强帮不了忙，因为它只会使$T_{\mu\nu}k^\mu k^\nu$更大，会聚更强。

定理说的是有一条光线到了尽头，并没有说曲率在那里变为无穷大。它也没有提到事件视界：奇点是否被遮住是另一回事。它的假设也可能不成立：霍金辐射就违反类光能量条件。

::: quiz
普通的平坦闵可夫斯基空间不含奇点。[[#thm-penrose]]的哪个假设不成立？
- [ ] 类光能量条件。
- [ ] 存在非紧致的柯西超曲面。
- [x] 存在俘获面。
- [ ] 都成立，因为定理不适用于平直空间。
::: solution
平直空间有$R_{\mu\nu} = 0$，所以第一个条件成立，取等号。任何超平面$t = \text{常量}$都是非紧致的柯西超曲面。由于闵可夫斯基空间是完备的，其中没有任何闭合曲面是俘获面，无论在空间和时间中怎样弯曲它。（两个过去光锥的交面，两个波前处处会聚，但它伸展到无穷远。）
:::
:::

坍缩产生的奇点总是藏在黑洞里面吗？彭罗斯在1969年提出，确实如此。用现代的说法，**弱宇宙监督假设**断言：由合理的物质构成的、一般的、正则的、渐近平坦的初始数据，不会产生从$\mathscr I^+$看得见的奇点。“一般的”这个词必不可少：乔普图伊克（Matthew Choptuik）1993年的模拟表明，如果把坍缩的标量场恰好调到黑洞形成的临界点，确实会产生可见的奇点。目前没有普遍的证明。下一章的面积定理以这个假设为前提。

::: history 慢动作穿越视界
爱丁顿（Arthur Eddington）在1924年写下了在$r_s$处正则的坐标，却没有指出这一点。勒梅特（Georges Lemaître）在1933年指出，那里的奇异性只是表面上的。爱因斯坦（Albert Einstein）和罗森（Nathan Rosen）在1935年引入了他们的桥，希望用它作为粒子的模型。克鲁斯卡尔（Martin Kruskal）在20世纪50年代得出了他的坐标，由惠勒（John Wheeler）替他写成论文；论文发表于1960年，塞凯赖什（George Szekeres）也在同一年独立发表了同样的构造。

瑞乔杜里（Amal Kumar Raychaudhuri）在加尔各答工作，1955年发表了关于物质世界线的方程；萨克斯（Rainer Sachs）在1961年给出了光线的形式。彭罗斯（Roger Penrose）关于坍缩的三页论文发表于1965年1月。霍金（Stephen Hawking）很快就把这个方法在时间反演后用于宇宙的开端。
:::

## 后续内容 {#leads}

[[general-relativity/rotating-black-holes]]计算旋转黑洞的表面引力，用[[#thm-focusing]]说明视界面积永不减小，并由[[#eq-near-horizon]]得到温度。膨胀的宇宙也有视界，见[[general-relativity/cosmological-spacetimes#def-horizons]]。[[#exr-timelike]]中的类时形式的瑞乔杜里方程，说明了为什么含有普通物质的宇宙必定有一个开端。

::: summary
- $I^+(S)$和$J^+(S)$汇集了$S$能够影响的事件。它们的边界由类光测地线扫出。类光超曲面只能朝一个方向穿过。
- 克鲁斯卡尔–塞凯赖什坐标$U = -e^{-u/2r_s}$，$V = e^{v/2r_s}$覆盖整个真空解：两个外部、一个黑洞和一个白洞。桥合拢得太快，连光也来不及通过。
- 彭罗斯图展示时空时，径向光线沿$45^\circ$，无穷远位于有限距离处。史瓦西奇点是一条水平线：是一个时刻，不是一个地点。
- 事件视界是$\partial J^-(\mathscr I^+)$。它取决于整个未来，不能局部地探测到。在坍缩中，它从中心开始，向外增长。
- 在基林视界上$\xi^\nu\nabla_\nu\xi^\mu = (\kappa/c^2)\xi^\mu$。对静态度规$\kappa = \tfrac12c^2f'(r_h)$，史瓦西情形下为$c^4/(4GM)$。视界附近的几何就是平直空间中加速观测者所见的几何。
- 瑞乔杜里方程$\dd\theta/\dd\lambda = -\tfrac12\theta^2 - \sigma^2 + \omega^2 - R_{\mu\nu}k^\mu k^\nu$，加上类光能量条件，使会聚的光线在仿射距离$2/\abs{\theta_0}$以内相交。
- 离开俘获面的两个波前都收缩。彭罗斯定理：在类光能量条件成立且柯西面非紧致时，有俘获面就必有某条光线中断。奇点总被遮住则是一个猜想，即宇宙监督。
:::

## 习题 {#exercises}

::: exercise 人马座A*的表面引力 {level=1 check="3.54e6"}
求质量为$4.30\times 10^{6}\,M_\odot$的史瓦西黑洞的表面引力，以$\mathrm{m/s^2}$为单位。
::: solution
由[[#thm-static-kappa]]，

$$
\kappa = \frac{c^4}{4GM} = \frac{(2.99792\times 10^{8})^4}{4\times 4.30\times 10^{6}\times 1.327124\times 10^{20}} = \frac{8.0776\times 10^{33}}{2.2827\times 10^{27}} = 3.54\times 10^{6}\,\mathrm{m/s^2}.
$$

:::
:::

::: exercise 克鲁斯卡尔坐标中的一个事件 {level=1 check="1.688"}
区域I中有一个事件，$r = 1.5\,r_s$，$ct = r_s$。求它的克鲁斯卡尔坐标$X$，并给出$T$。
::: solution
由[[#eq-kruskal-tx]]，$X^2 - T^2 = (r/r_s - 1)e^{r/r_s} = 0.5\,e^{1.5} = 2.2408$，$T/X = \tanh(0.5) = 0.46212$。所以

$$
X = \sqrt{2.2408}\,\cosh0.5 = 1.4969\times 1.1276 = 1.688, \qquad T = 1.4969\times\sinh0.5 = 0.780.
$$

:::
:::

::: exercise 一个g下的温度计 {level=1 check="3.97e-20"}
用安鲁公式求固有加速度为$9.80\,\mathrm{m/s^2}$的探测器所指示的温度，以开尔文为单位。取$\hbar = 1.054572\times 10^{-34}\,\mathrm{J\,s}$，$k_B = 1.380649\times 10^{-23}\,\mathrm{J/K}$。
::: solution
$$
T = \frac{\hbar a}{2\pi ck_B} = \frac{1.054572\times 10^{-34}\times 9.80}{2\pi\times 2.99792\times 10^{8}\times 1.380649\times 10^{-23}} = \frac{1.03348\times 10^{-33}}{2.60066\times 10^{-14}} = 3.97\times 10^{-20}\,\mathrm{K}.
$$

:::
:::

::: exercise 带电的黑洞更冷 {level=2 check="3/4"}
赖斯纳–努德斯特伦度规[[general-relativity/spherical-spacetimes#eq-reissner]]有$f = (r - r_+)(r - r_-)/r^2$，其中$r_+ + r_- = r_s$。证明$\kappa = c^2(r_+ - r_-)/(2r_+^2)$。求$r_- = \tfrac12r_+$时，$\kappa$与同质量的不带电黑洞的表面引力之比。$r_- = r_+$时会怎样？
::: solution
对$f$求导并令$r = r_+$。只有对因子$(r - r_+)$求导的项留下：

$$
f'(r_+) = \frac{r_+ - r_-}{r_+^2}, \qquad \kappa = \tfrac12c^2f'(r_+) = \frac{c^2(r_+ - r_-)}{2r_+^2}.
$$

如果$r_- = \tfrac12r_+$，那么$r_s = \tfrac32r_+$，$\kappa = c^2/(4r_+) = 3c^2/(8r_s)$。不带电时的值是$c^2/(2r_s)$。比值是$3/4$。

$r_- = r_+$时黑洞是**极端**的，$\kappa = 0$。这时$f$有二重零点，在$t$不变时到视界的固有距离$\int\dd r/\sqrt f$是无穷大。
:::
:::

::: exercise 预知将来的视界 {level=2 check="4.785"}
一个视界半径为$r_1$的史瓦西黑洞在$v = 0$时被一层薄的辐射球壳击中，视界半径增大到$r_2 = 1.10\,r_1$。在球壳到达之前多长的超前时间，事件视界位于$1.01\,r_1$？以$r_1/c$为单位。证明在遥远的过去$r_{\mathrm{hor}} - r_1$按指数增长，并用表面引力表示时间常数。
::: hint
$v < 0$时，视界是半径为$r_1$的度规中的一条出射光线，它在$v = 0$时到达$r_2$。
:::
::: solution
在球壳之前，$\dd r/\dd v = \tfrac12(1 - r_1/r)$，所以$\dd v = 2\,\dd r_*$，其中$r_* = r + r_1\ln(r/r_1 - 1)$。在$v = 0$时到达$r_2$的光线满足$v = 2\bigl[r_*(r) - r_*(r_2)\bigr]$。对$r = 1.01\,r_1$，

$$
-\frac{v}{r_1} = 2\Bigl[(1.10 - 1.01) + \ln\frac{0.10}{0.01}\Bigr] = 2\,(0.090 + 2.3026) = 4.785.
$$

在遥远的过去，$r$接近$r_1$，对数项起主导作用：$v \approx 2r_1\ln(r/r_1 - 1) + \text{常量}$，所以$r_{\mathrm{hor}} - r_1 \propto e^{v/(2r_1)}$。由于$\kappa = c^2/(2r_1)$，这就是$e^{\kappa v/c^2}$，时间常数是$c/\kappa$。与此不同，表观视界在$v = 0$之前一直停在$r_1$，然后跳到$r_2$。
:::
:::

::: exercise 平直空间中的焦点 {level=2}
在平直空间中，光从半径为$R$的球面垂直向内发出。计算$\theta(\lambda)$，验证瑞乔杜里方程，并证明[[#thm-focusing]]中的上界可以达到。
::: solution
取$\lambda$为光走过的距离，波前是半径为$R - \lambda$的球面，所以

$$
\theta = \frac{1}{(R - \lambda)^2}\,\deriv{}{\lambda}(R - \lambda)^2 = -\frac{2}{R - \lambda}, \qquad \deriv{\theta}{\lambda} = -\frac{2}{(R - \lambda)^2} = -\tfrac12\theta^2.
$$

这就是剪切、转动和曲率都为零时的[[#eq-raychaudhuri]]。最初$\theta_0 = -2/R$，而$\theta$在$\lambda = R = 2/\abs{\theta_0}$处发散。上界达到了。

在凸曲面上主曲率为$k_1 > k_2 > 0$的一点，膨胀的初始值是$-(k_1 + k_2)$，相邻光线在$\lambda = 1/k_1$处相交，早于$2/\abs{\theta_0}$：剪切有助于会聚。
:::
:::

::: exercise 光看不见共形因子 {level=3 #exr-conformal}
设$\tilde g_{\mu\nu} = \omega^2g_{\mu\nu}$，$\omega > 0$。证明$g$的每条类光测地线也是$\tilde g$的类光测地线，并且如果$\lambda$是$g$的仿射参数，那么满足$\dd\tilde\lambda/\dd\lambda = \omega^2$的$\tilde\lambda$是$\tilde g$的仿射参数。为什么这个论证对类时测地线不成立？
::: hint
由[[general-relativity/geodesics#eq-christoffel]]计算差$\tilde\Gamma^\rho{}_{\mu\nu} - \Gamma^\rho{}_{\mu\nu}$。
:::
::: solution
由于$\tilde g^{\rho\sigma} = \omega^{-2}g^{\rho\sigma}$，$\partial_\mu\tilde g_{\sigma\nu} = \omega^2\bigl(\partial_\mu g_{\sigma\nu} + 2g_{\sigma\nu}\partial_\mu\ln\omega\bigr)$，克里斯托费尔符号为

$$
\tilde\Gamma^\rho{}_{\mu\nu} = \Gamma^\rho{}_{\mu\nu} + \delta^\rho{}_\nu\,\partial_\mu\ln\omega + \delta^\rho{}_\mu\,\partial_\nu\ln\omega - g_{\mu\nu}\,g^{\rho\sigma}\partial_\sigma\ln\omega.
$$

设$k^\mu = \dd x^\mu/\dd\lambda$是$g$的一条以仿射参数表示的类光测地线的切矢量。与$k^\mu k^\nu$缩并。因为$g_{\mu\nu}k^\mu k^\nu = 0$，最后一项消失：

$$
k^\nu\tilde\nabla_\nu k^\rho = k^\nu\nabla_\nu k^\rho + 2k^\rho\,k^\nu\partial_\nu\ln\omega = 2\,\deriv{\ln\omega}{\lambda}\,k^\rho.
$$

这条曲线是$\tilde g$的测地线，只是参数不是仿射的；又因为$\tilde g_{\mu\nu}k^\mu k^\nu = 0$，它对$\tilde g$也是类光的。由[[#thm-generators]]的证明中的计算，满足$h = \dd\lambda/\dd\tilde\lambda$的新参数是仿射参数的条件是$\dd h/\dd\lambda + 2h\,\dd\ln\omega/\dd\lambda = 0$，所以$h \propto \omega^{-2}$，$\dd\tilde\lambda/\dd\lambda = \omega^2$。

对类时测地线，$g_{\mu\nu}u^\mu u^\nu = -c^2$，最后一项贡献$c^2g^{\rho\sigma}\partial_\sigma\ln\omega$。它一般不与$u^\rho$成正比。有质量的粒子能察觉这个因子，光却不能。
:::
:::

::: exercise 物质的瑞乔杜里方程 {level=3 #exr-timelike}
设$u^\mu$是自由下落的尘埃或均匀流体的粒子的四维速度场，$u^\nu\nabla_\nu u^\mu = 0$，$\theta = \nabla_\mu u^\mu$。证明

$$
\deriv{\theta}{\tau} = -\tfrac13\theta^2 - \sigma_{\mu\nu}\sigma^{\mu\nu} + \omega_{\mu\nu}\omega^{\mu\nu} - R_{\mu\nu}u^\mu u^\nu.
$$

然后把它用于$\theta = 3\dot a/a$、含有理想流体物质（$\Lambda = 0$）的均匀各向同性宇宙，重新得到加速度方程$\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3p/c^2)$。
::: solution
[[#thm-raychaudhuri]]的证明的前几步只用到测地线方程和对易式，所以令$B_{\mu\nu} = \nabla_\nu u_\mu$，

$$
\deriv{\theta}{\tau} = -B^\lambda{}_\mu B^\mu{}_\lambda - R_{\mu\nu}u^\mu u^\nu.
$$

现在$u^\mu B_{\mu\nu} = \tfrac12\partial_\nu(u_\mu u^\mu) = 0$且$B_{\mu\nu}u^\nu = 0$，所以$B$只作用在垂直于$u$的三维空间中。在这个空间的标准正交基下写$B_{ij} = \tfrac13\theta\,\delta_{ij} + \sigma_{ij} + \omega_{ij}$，后两项分别是对称无迹部分和反对称部分。交叉项为零，所以平方的迹是$\tfrac19\theta^2\cdot3 + \sigma_{ij}\sigma_{ij} - \omega_{ij}\omega_{ij}$。公式得证。$\tfrac13$取代$\tfrac12$，是因为横向有三个，而不是两个。

对宇宙，各向同性给出$\sigma = \omega = 0$。由迹反转方程[[general-relativity/einstein-equation#eq-trace-reversed]]，以及$T_{\mu\nu}u^\mu u^\nu = \rho c^4$和$T = -\rho c^2 + 3p$，

$$
R_{\mu\nu}u^\mu u^\nu = \frac{8\pi G}{c^4}\Bigl(\rho c^4 + \tfrac12c^2(-\rho c^2 + 3p)\Bigr) = 4\pi G\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$

代入$\theta = 3\dot a/a$，左边是$3\ddot a/a - 3\dot a^2/a^2$，右边第一项是$-3\dot a^2/a^2$。因此

$$
\frac{\ddot a}{a} = -\frac{4\pi G}{3}\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$

如果$\rho + 3p/c^2 \ge 0$，那么像[[#thm-focusing]]中那样，把膨胀的宇宙追溯到过去，在时间$3/\theta_0 = 1/H_0$以内就有$\theta \to \infty$：它的年龄小于哈勃时间。
:::
:::

::: exercise 坍缩恒星内部的俘获球面 {level=3}
在内部度规[[#eq-os-interior]]中，考虑$(\eta, \chi)$处的球面，它的半径是$r = b(\eta)\sin\chi$。证明它是俘获面，当且仅当$\eta > \pi - 2\chi$。最早的俘获球面出现在哪里？俘获区域的边界朝哪个方向移动？
::: hint
沿径向光线，$\theta$的符号就是$\dd r$的符号。使用半角公式。
:::
::: solution
径向光线满足$\dd\chi = \pm\dd\eta$。由于仿射参数随$\eta$增大，$\theta$的符号与沿光线的$\dd r/\dd\eta$相同。由$b = b_0\cos^2(\eta/2)$和$b' = -b_0\sin(\eta/2)\cos(\eta/2)$，

$$
\frac{\dd r}{\dd\eta}\Big|_\pm = b'\sin\chi \pm b\cos\chi = b_0\cos\frac\eta2\Bigl(\pm\cos\frac\eta2\cos\chi - \sin\frac\eta2\sin\chi\Bigr) = \pm b_0\cos\frac\eta2\,\cos\Bigl(\frac\eta2 \pm \chi\Bigr).
$$

这里$0 < \eta < \pi$，$0 < \chi < \pi/2$。对入射的一族（取下面的符号），$\cos(\eta/2 - \chi) > 0$，所以$r$总在减小。对出射的一族，$r$恰好当$\eta/2 + \chi > \pi/2$，即$\eta > \pi - 2\chi$时减小。这时两个膨胀都是负的。

这个条件最先在表面上满足，时刻是$\eta = \pi - 2\chi_0$，也就是[[#ex-collapse]]中表面穿过$r_s$的时刻$\eta_c$。此后边界$\chi = (\pi - \eta)/2$**向内**移动，直到$\eta = \pi$才与奇点一同到达中心。事件视界的走向相反：它从中心开始，向外移动，在表面处与俘获区域的边界相遇。在此之前，恒星的一部分已在事件视界之内，却不含任何俘获球面。

在边界上$r = b_0\cos^2(\eta/2)\sin\chi = b_0\sin^3\chi$。$\chi$以内的质量与$\sin^3\chi$成正比，而$b_0\sin^3\chi_0 = r_s$。所以，恒星中的一个球面成为俘获面的时刻，就是它的半径小于它所包围物质的史瓦西半径的时刻。
:::
:::
