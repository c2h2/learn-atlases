把两个滚珠带到国际空间站上释放，它们相距一米，从地球看去一个在另一个的正上方，并且在由陀螺仪保持指向不变的参考系中相对静止。（空间站自身每绕地球一圈就转一圈。）两个滚珠都飘浮着；在下落的空间站里，引力似乎已被取消。一分钟后再来看，它们之间的距离比原来多了$4.6\,\mathrm{mm}$。没有人碰过它们，空间站里也没有任何东西推过它们。

这个效应很小，却无法辩解掉。由[[general-relativity/geodesics]]，我们可以选取坐标，使所有克里斯托费尔符号在第一个滚珠处为零；但没有任何选取能使它们在包含两个滚珠的整个区域内都为零。把一切依赖参考系的东西去掉之后，引力所剩下的是一个张量，它由克里斯托费尔符号的导数构成。这就是黎曼曲率张量。

我们将以三种形式遇到它：协变导数不可交换，矢量绕小回路搬运一周后转过一个角度，以及相邻测地线的相对加速度。第一种给出公式，第二种给出几何，第三种给出测量方法。然后我们把这个张量拆开，因为爱因斯坦方程只用到它的一半。和以前一样，请先在球面上动手计算，恒星留到后面。

## 黎曼张量 {#riemann}

偏导数可以交换次序。对协变导数，则要算一算才知道。从$\nabla_\nu V^\rho = \partial_\nu V^\rho + \Gamma^\rho{}_{\nu\sigma}V^\sigma$出发，它是$(1,1)$型张量，再求一次导数：

$$
\nabla_\mu\nabla_\nu V^\rho = \partial_\mu\bigl(\nabla_\nu V^\rho\bigr) + \Gamma^\rho{}_{\mu\lambda}\nabla_\nu V^\lambda - \Gamma^\lambda{}_{\mu\nu}\nabla_\lambda V^\rho .
$$

代入一阶导数并展开：

$$
\nabla_\mu\nabla_\nu V^\rho = \partial_\mu\partial_\nu V^\rho + (\partial_\mu\Gamma^\rho{}_{\nu\sigma})V^\sigma + \Gamma^\rho{}_{\nu\sigma}\partial_\mu V^\sigma + \Gamma^\rho{}_{\mu\lambda}\partial_\nu V^\lambda + \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma}V^\sigma - \Gamma^\lambda{}_{\mu\nu}\nabla_\lambda V^\rho .
$$

现在减去交换$\mu$与$\nu$后的同一表达式。第一项和最后一项是对称的，互相抵消。第三项与第四项互换位置，作为一对抵消。$V$的导数一个也没有留下。

::: definition 黎曼张量 {#def-riemann}
**黎曼曲率张量**由下式定义：

$$
[\nabla_\mu, \nabla_\nu]V^\rho = \nabla_\mu\nabla_\nu V^\rho - \nabla_\nu\nabla_\mu V^\rho = R^\rho{}_{\sigma\mu\nu}V^\sigma
$$ {#eq-commutator}

其中$V$是任意矢量场。它的分量为

$$
R^\rho{}_{\sigma\mu\nu} = \partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\Gamma^\rho{}_{\mu\sigma} + \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma} .
$$ {#eq-riemann}
:::

[[#eq-commutator]]的左边是张量，并且由$V$在该点的值经线性运算给出。商定理在[[general-relativity/tensors]]中作为习题证明过；由它可知$R^\rho{}_{\sigma\mu\nu}$是张量，尽管[[#eq-riemann]]中没有哪一项单独是张量。对标量$\omega_\rho V^\rho$，导数是可交换的，于是乘积法则给出对偶矢量的相应公式

$$
[\nabla_\mu, \nabla_\nu]\,\omega_\sigma = -R^\rho{}_{\sigma\mu\nu}\,\omega_\rho .
$$ {#eq-commutator-form}

对更高阶的张量，每个指标有一个这样的项。

::: warning 符号约定
[[#eq-riemann]]的正负号有两种选择，由缩并得到里奇张量时又有两种选择，各种组合在教科书中都出现过。我们与米斯纳、索恩和惠勒以及卡罗尔的书一致。检验任何一本书的快捷办法是看球面：在我们的约定下，它的曲率标量为正。
:::

::: example 动手计算球面 {#ex-sphere}
计算球面$\dd s^2 = a^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$的黎曼张量。
::: solution
克里斯托费尔符号为$\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta$和$\Gamma^\phi{}_{\theta\phi} = \Gamma^\phi{}_{\phi\theta} = \cot\theta$。取分量$R^\theta{}_{\phi\theta\phi}$，即$\rho = \theta$，$\sigma = \phi$，$\mu = \theta$，$\nu = \phi$：

$$
R^\theta{}_{\phi\theta\phi} = \partial_\theta\Gamma^\theta{}_{\phi\phi} - \partial_\phi\Gamma^\theta{}_{\theta\phi} + \Gamma^\theta{}_{\theta\lambda}\Gamma^\lambda{}_{\phi\phi} - \Gamma^\theta{}_{\phi\lambda}\Gamma^\lambda{}_{\theta\phi} .
$$

第二项为零，因为没有任何量依赖$\phi$；第三项为零，因为$\Gamma^\theta{}_{\theta\lambda} = 0$。在第四项中只有$\lambda = \phi$有贡献。所以

$$
R^\theta{}_{\phi\theta\phi} = -(\cos^2\theta - \sin^2\theta) + \sin\theta\cos\theta\cot\theta = \sin^2\theta .
$$

用$g_{\theta\theta} = a^2$把第一个指标降下来：$R_{\theta\phi\theta\phi} = a^2\sin^2\theta$。下面将看到，曲面只有一个独立分量，所以这就是完整的答案。要换成沿单位矢量测得的分量，除以$g_{\theta\theta}g_{\phi\phi} = a^4\sin^2\theta$，结果是$1/a^2$，在每一点都相同。
:::
:::

### 绕小回路一周

::: proposition 绕平行四边形的平行移动 {#prop-loop}
设矢量$V$从$p$点出发，沿边为$a^\mu$和$b^\mu$的小平行四边形平行移动一周，先沿$a$，再沿$b$，然后沿$-a$，最后沿$-b$。准确到回路尺寸的二阶，它回来时的改变量为

$$
\Delta V^\rho = -R^\rho{}_{\sigma\mu\nu}\,V^\sigma a^\mu b^\nu .
$$ {#eq-loop}
:::

::: proof
取以$p$为原点的坐标$x^\mu$。把平行移动方程沿回路积分，得$\Delta V^\rho = -\oint\Gamma^\rho{}_{\nu\sigma}V^\sigma\,\dd x^\nu$。在所需的精度内，被积函数可用一阶表达式：$\Gamma^\rho{}_{\nu\sigma}(x) \approx \Gamma^\rho{}_{\nu\sigma} + x^\mu\partial_\mu\Gamma^\rho{}_{\nu\sigma}$；再由平行移动方程本身，$V^\sigma(x) \approx V^\sigma - \Gamma^\sigma{}_{\mu\lambda}x^\mu V^\lambda$，右边的所有符号都在$p$点取值。于是

$$
\Delta V^\rho = -\Gamma^\rho{}_{\nu\sigma}V^\sigma\oint\dd x^\nu - \bigl(\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma}\bigr)V^\sigma\oint x^\mu\,\dd x^\nu .
$$

第一个积分对闭合回路为零。第二个积分是反对称的，因为$\oint(x^\mu\dd x^\nu + x^\nu\dd x^\mu) = \oint\dd(x^\mu x^\nu) = 0$。对平行四边形，它等于$a^\mu b^\nu - a^\nu b^\mu$；对$xy$平面内逆时针绕行的单位正方形，这就是$\oint x\,\dd y = 1$。与反对称数组缩并，只挑出括号的反对称部分：

$$
\Delta V^\rho = -\bigl(\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\Gamma^\rho{}_{\mu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma} + \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma}\bigr)V^\sigma a^\mu b^\nu .
$$

括号就是$R^\rho{}_{\sigma\mu\nu}$。
:::

用球面来检验。在单位矢量$e_1$、$e_2$构成的标架中，由[[#eq-loop]]和$R^1{}_{212} = 1/a^2$，边为$\varepsilon e_1$和$\varepsilon e_2$的回路把$V = e_2$变为$e_2 - (\varepsilon^2/a^2)\,e_1$。这是沿回路绕行方向转过角度$\varepsilon^2/a^2$的转动，即所围面积除以$a^2$。大回路可以用小回路填满，公共边互相抵消，转角则相加。这就是[[general-relativity/geodesics]]中对纬线得到的结果，现在对任意形状的回路都成立。

::: widget transport
loop: triangle
phi: 90
caption: 球面上的三角形，一个顶点在极点，另外两个直角在赤道上。三条边都是大圆，所以一路上没有任何转弯，矢量回来时却转过了一个角度。当极点处的张角为$90^\circ$时，三角形覆盖球面的八分之一，即$\tfrac12\pi a^2$，矢量转过$90^\circ$。改变张角，验证转角总是等于它：三角形的内角和超过$180^\circ$的部分，恰好是所围面积除以$a^2$。
:::

## 黎曼张量的对称性 {#symmetries}

四维中，有四个指标的张量有$256$个分量，其中绝大部分是多余的。

::: theorem 对称性 {#thm-riemann-symmetries}
分量$R_{\rho\sigma\mu\nu} = g_{\rho\lambda}R^\lambda{}_{\sigma\mu\nu}$满足

$$
\begin{aligned}
R_{\rho\sigma\mu\nu} &= -R_{\rho\sigma\nu\mu}, &\qquad R_{\rho\sigma\mu\nu} &= -R_{\sigma\rho\mu\nu},\\
R_{\rho\sigma\mu\nu} &= R_{\mu\nu\rho\sigma}, & R_{\rho\sigma\mu\nu} + R_{\rho\mu\nu\sigma} + R_{\rho\nu\sigma\mu} &= 0 .
\end{aligned}
$$ {#eq-symmetries}

在$n$维中有$\tfrac1{12}n^2(n^2 - 1)$个独立分量：$n = 2$时有$1$个，$n = 3$时有$6$个，$n = 4$时有$20$个。
:::

::: proof
它们是张量等式，所以只需在一点处、在一个坐标系中证明。取$p$点的局部惯性坐标，其中$\Gamma = 0$且$\partial g = 0$。这时[[#eq-riemann]]中的乘积项为零，并且$g_{\rho\lambda}$可以移到导数号内：

$$
R_{\rho\sigma\mu\nu} = \tfrac12\partial_\mu\bigl(\partial_\nu g_{\rho\sigma} + \partial_\sigma g_{\rho\nu} - \partial_\rho g_{\nu\sigma}\bigr) - \tfrac12\partial_\nu\bigl(\partial_\mu g_{\rho\sigma} + \partial_\sigma g_{\rho\mu} - \partial_\rho g_{\mu\sigma}\bigr) .
$$

两个括号的第一项互相抵消，得

$$
R_{\rho\sigma\mu\nu} = \tfrac12\bigl(\partial_\mu\partial_\sigma g_{\rho\nu} + \partial_\nu\partial_\rho g_{\sigma\mu} - \partial_\mu\partial_\rho g_{\sigma\nu} - \partial_\nu\partial_\sigma g_{\rho\mu}\bigr) \qquad\text{在 }p\text{ 点} .
$$ {#eq-riemann-lic}

交换$\mu$与$\nu$，或者交换$\rho$与$\sigma$，每次都把正项与负项互换。把指标对$\rho\sigma$与指标对$\mu\nu$互换，重新得到同样的四项。在对$\sigma, \mu, \nu$的轮换和中，十二项两两抵消；例如$\partial_\mu\partial_\sigma g_{\rho\nu}$在$R_{\rho\sigma\mu\nu}$中带正号，在$R_{\rho\mu\nu\sigma}$中带负号。

**计数。**由前两条对称性，这个张量是一个矩阵，行和列由反对称指标对标记，共有$N = \tfrac12n(n-1)$对。由第三条，这个矩阵对称，剩下$\tfrac12N(N+1)$个分量。轮换恒等式只有在四个指标互不相同时才是新的条件：若有两个指标相等，它可由其他对称性推出。对给定的四个不同值，它是一个条件。所以

$$
\tfrac12N(N+1) - \binom n4 = \tfrac18n(n-1)(n^2 - n + 2) - \tfrac1{24}n(n-1)(n-2)(n-3) = \tfrac1{12}n^2(n^2-1) .
$$

对$n = 4$，这就是$21 - 1 = 20$。
:::

$20$这个数，正是任何坐标选择都消除不了的度规二阶导数的个数，在[[general-relativity/tensors#thm-local-frame]]中曾用另一种计数得到。黎曼张量包含了度规直到二阶的全部信息，除此之外别无其他。

## 空间何时是平直的？ {#flat}

如果存在坐标，使整个区域内都有$g_{\mu\nu} = \eta_{\mu\nu}$，那么$\Gamma = 0$，黎曼张量在那里为零，并且在一切坐标中都为零。使这个张量真正有用的是逆命题。

::: theorem 曲率为零即平直 {#thm-flat}
黎曼张量在$p$的一个邻域内处处为零，当且仅当在$p$附近存在坐标，使得在一个邻域的每一点都有$g_{\mu\nu} = \eta_{\mu\nu}$。
:::

::: proof
一个方向刚刚已经说明。对另一个方向，我们给出主要步骤。

**第一步：平行移动与路径无关。**用两条路径连接$p$与邻近的点$q$。它们之间的带形区域可以分成$N^2$个小格，每格的边长为$1/N$量级。由[[#prop-loop]]和$R = 0$，绕一个小格平行移动，矢量的改变是三阶的，即$O(1/N^3)$，所有小格合起来是$O(1/N)$。令$N \to \infty$：两条路径在$q$点给出相同的矢量。

**第二步：处处不变的标架。**在$p$点选取一个标准正交标架$e_{(a)}$，把它平行移动到$p$附近的所有点。由第一步，这定义了四个满足$\nabla_\mu e_{(a)} = 0$的矢量场。它们处处标准正交，因为平行移动保持标量积。

**第三步：坐标。**设$\omega^{(a)}$是对偶基，$\omega^{(a)}(e_{(b)}) = \delta^a_b$。它们的协变导数也为零。由于联络没有挠率，$\partial_\mu\omega_\nu - \partial_\nu\omega_\mu = \nabla_\mu\omega_\nu - \nabla_\nu\omega_\mu = 0$。旋度为零的对偶矢量在局部是梯度，所以对四个函数$y^a$有$\omega^{(a)} = \dd y^a$。它们互相独立，可以用作坐标。于是$g = \eta_{ab}\,\omega^{(a)}\omega^{(b)} = \eta_{ab}\,\dd y^a\,\dd y^b$。

第一步中的极限和第二步中各个场的光滑性需要一些分析，斯皮瓦克（Spivak）在《微分几何综合导论》（A Comprehensive Introduction to Differential Geometry）第二卷中作了详细论证。
:::

这个定理为“这是引力，还是只不过坐标卡古怪？”这一问题提供了判定步骤。对林德勒度规$-\rho^2\dd\omega^2 + \dd\rho^2$，有$\Gamma^\rho{}_{\omega\omega} = \rho$和$\Gamma^\omega{}_{\omega\rho} = 1/\rho$，唯一的独立分量是

$$
R^\rho{}_{\omega\rho\omega} = \partial_\rho\Gamma^\rho{}_{\omega\omega} - \Gamma^\rho{}_{\omega\omega}\Gamma^\omega{}_{\rho\omega} = 1 - \rho\cdot\frac1\rho = 0 .
$$

它是平直时空，在那里感受到均匀“引力”的观测者其实是在加速。这个定理是局部的。圆柱面和圆锥面（去掉顶点）在每一点都是平直的，虽然它们不是平面。

## 里奇、爱因斯坦与外尔 {#ricci}

::: definition 里奇张量与曲率标量 {#def-ricci}
**里奇张量**与**曲率标量**（也称里奇标量）为

$$
R_{\mu\nu} = R^\lambda{}_{\mu\lambda\nu}, \qquad R = g^{\mu\nu}R_{\mu\nu} .
$$ {#eq-ricci}
:::

由指标对的对称性，$R_{\mu\nu} = g^{\lambda\kappa}R_{\kappa\mu\lambda\nu} = g^{\lambda\kappa}R_{\lambda\nu\kappa\mu} = R_{\nu\mu}$，所以里奇张量是对称的，在四维中有$10$个分量。黎曼张量的其他缩并，要么为零，要么是$\pm R_{\mu\nu}$。对球面，[[#ex-sphere]]给出$R_{\phi\phi} = R^\theta{}_{\phi\theta\phi} = \sin^2\theta$和$R_{\theta\theta} = R^\phi{}_{\theta\phi\theta} = 1$，即

$$
R_{\mu\nu} = \frac{1}{a^2}\,g_{\mu\nu}, \qquad R = \frac{2}{a^2} .
$$ {#eq-sphere-ricci}

曲率中有哪一部分是里奇张量没有包含的？

::: definition 外尔张量 {#def-weyl}
在$n \ge 3$维中，**外尔张量**是去掉所有迹之后的黎曼张量，

$$
\begin{aligned}
C_{\rho\sigma\mu\nu} = R_{\rho\sigma\mu\nu} &- \frac{1}{n-2}\bigl(g_{\rho\mu}R_{\sigma\nu} - g_{\rho\nu}R_{\sigma\mu} - g_{\sigma\mu}R_{\rho\nu} + g_{\sigma\nu}R_{\rho\mu}\bigr)\\
&+ \frac{R}{(n-1)(n-2)}\bigl(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu}\bigr) .
\end{aligned}
$$ {#eq-weyl}

它具有对称性[[#eq-symmetries]]，并且它的每一种缩并都为零。
:::

为验证最后一句话，与$g^{\rho\mu}$缩并。三组项依次给出$R_{\sigma\nu}$、$-\frac{1}{n-2}\bigl((n-2)R_{\sigma\nu} + g_{\sigma\nu}R\bigr)$和$+\frac{1}{n-2}\,g_{\sigma\nu}R$，其和为零。两部分各占多少，取决于维数。

| 维数 | 黎曼 | 里奇 | 外尔 | 推论 |
|---|---|---|---|---|
| $2$ | $1$ | $1$（只有$R$） | 无 | $R_{\rho\sigma\mu\nu} = \tfrac12R\,(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$ |
| $3$ | $6$ | $6$ | $0$ | $R_{\mu\nu} = 0$蕴含平直 |
| $4$ | $20$ | $10$ | $10$ | $R_{\mu\nu} = 0$处仍可弯曲 |

在二维中，表中的公式成立，因为两边都具有只含一个独立分量的张量的对称性，而两次缩并后两边都是$R$。曲率标量是曲面的高斯曲率$K$的两倍，高斯曲率即两个主曲率的乘积。在三维中，外尔张量没有存在的余地（[[#exr-three]]）。

第四行正是引力有意思的原因。爱因斯坦方程将告诉我们，一点处的里奇张量由该点的物质决定。如果曲率仅止于此，恒星外部就不会有引力。外尔张量的十个分量在真空中也可以不为零。月球引起的潮汐、黑洞的场以及引力波，都由它们携带。

::: quiz
在远离一切物质的真空中，某个事件处的里奇张量为零。下列哪种说法正确？
- [ ] 时空在该事件附近是平直的。
- [ ] 该事件附近自由下落的粒子之间保持固定的距离。
- [x] 那里的曲率完全由外尔张量描述，它可以不为零。
- [ ] 曲率标量仍可能不为零。
::: solution
若$R_{\mu\nu} = 0$，则$R = 0$，[[#eq-weyl]]给出$C_{\rho\sigma\mu\nu} = R_{\rho\sigma\mu\nu}$。在四维中，仍有十个分量可以不为零。它们就是潮汐场，会改变下落粒子之间的距离。地球外部的引力场便是一例。
:::
:::

## 比安基恒等式 {#bianchi}

黎曼张量在不同点处的分量也不是互相独立的。它们满足一个微分恒等式，而该恒等式的一种缩并决定了爱因斯坦方程的形式。

::: theorem 比安基恒等式 {#thm-bianchi}
列维–奇维塔联络的黎曼张量满足

$$
\nabla_\lambda R^\rho{}_{\sigma\mu\nu} + \nabla_\mu R^\rho{}_{\sigma\nu\lambda} + \nabla_\nu R^\rho{}_{\sigma\lambda\mu} = 0 .
$$ {#eq-bianchi}
:::

::: proof
取$p$点的局部惯性坐标，在那里$\nabla_\lambda = \partial_\lambda$。对[[#eq-riemann]]求$\partial_\lambda$时，来自乘积$\Gamma\Gamma$的每一项都还含有一个未求导的$\Gamma$，在$p$点为零。所以在$p$点

$$
\nabla_\lambda R^\rho{}_{\sigma\mu\nu} = \partial_\lambda\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\lambda\partial_\nu\Gamma^\rho{}_{\mu\sigma} .
$$

加上$(\lambda, \mu, \nu)$的另外两个轮换：

$$
\bigl(\partial_\lambda\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\lambda\partial_\nu\Gamma^\rho{}_{\mu\sigma}\bigr) + \bigl(\partial_\mu\partial_\nu\Gamma^\rho{}_{\lambda\sigma} - \partial_\mu\partial_\lambda\Gamma^\rho{}_{\nu\sigma}\bigr) + \bigl(\partial_\nu\partial_\lambda\Gamma^\rho{}_{\mu\sigma} - \partial_\nu\partial_\mu\Gamma^\rho{}_{\lambda\sigma}\bigr) = 0 ,
$$

这是因为偏导数可以交换。[[#eq-bianchi]]的左边是张量，它在$p$点于一个坐标系中为零，因而在所有坐标系中为零，而$p$是任意的。
:::

现在来缩并。令$\rho = \mu$并求和。第一项给出$\nabla_\lambda R_{\sigma\nu}$。在第三项中，$R^\mu{}_{\sigma\lambda\mu} = -R^\mu{}_{\sigma\mu\lambda} = -R_{\sigma\lambda}$。所以

$$
\nabla_\lambda R_{\sigma\nu} + \nabla_\mu R^\mu{}_{\sigma\nu\lambda} - \nabla_\nu R_{\sigma\lambda} = 0 .
$$

再与$g^{\sigma\nu}$缩并，它可以穿过$\nabla$。第一项变为$\nabla_\lambda R$，第三项变为$-\nabla^\sigma R_{\sigma\lambda}$。在第二项中，$g^{\sigma\nu}R^\mu{}_{\sigma\nu\lambda} = R^{\mu\nu}{}_{\nu\lambda} = -R^{\nu\mu}{}_{\nu\lambda} = -R^\mu{}_\lambda$。因此$\nabla_\lambda R - 2\nabla^\mu R_{\mu\lambda} = 0$。

::: definition 爱因斯坦张量 {#def-einstein-tensor}
**爱因斯坦张量**是$G_{\mu\nu} = R_{\mu\nu} - \tfrac12R\,g_{\mu\nu}$。由刚刚导出的**缩并比安基恒等式**，对任何度规它的散度都为零：

$$
\nabla^\mu R_{\mu\nu} = \tfrac12\nabla_\nu R \qquad\Longleftrightarrow\qquad \nabla^\mu G_{\mu\nu} = 0 .
$$ {#eq-contracted-bianchi}
:::

这是一个恒等式，像$\nabla\cdot(\nabla\times\mathbf A) = 0$一样，而不是运动方程。电动力学中有类似的情形。在那里，场张量的反对称性使$\partial_\nu\partial_\mu F^{\nu\mu} = 0$自动成立，麦克斯韦方程组之所以可能成立，只因为电荷守恒。这里$\nabla^\mu G_{\mu\nu} = 0$自动成立，所以“$G_{\mu\nu}$正比于某个源”这样的方程，只有在源守恒时才可能成立。能量和动量正是守恒的。[[general-relativity/einstein-equation]]就从这一点出发。

## 测地偏离 {#deviation}

怎样测量黎曼张量？用那两个滚珠。考虑一族类时测地线$x^\mu(\tau, s)$，其中$s$标记不同的测地线，$\tau$是沿每条测地线的固有时。矢量

$$
u^\mu = \pdv{x^\mu}{\tau}, \qquad \xi^\mu = \pdv{x^\mu}{s}
$$

分别是四维速度和**分离矢量**：$\xi^\mu\,\dd s$连接两条相邻测地线上$\tau$相等的点。

::: theorem 测地偏离 {#thm-deviation}
相邻测地线的分离矢量满足

$$
\frac{D^2\xi^\rho}{\dd\tau^2} = R^\rho{}_{\sigma\mu\nu}\,u^\sigma u^\mu\xi^\nu .
$$ {#eq-deviation}
:::

::: proof
对$\tau$和对$s$的偏导数可以交换，所以$\partial u^\mu/\partial s = \partial\xi^\mu/\partial\tau$。两边加上关于$\xi$与$u$对称的$\Gamma^\mu{}_{\alpha\beta}\xi^\alpha u^\beta$：

$$
\xi^\nu\nabla_\nu u^\mu = u^\nu\nabla_\nu\xi^\mu .
$$ {#eq-lie-dragged}

现在沿$u$求两次导数，先用[[#eq-lie-dragged]]：

$$
\frac{D^2\xi^\rho}{\dd\tau^2} = u^\mu\nabla_\mu\bigl(\xi^\nu\nabla_\nu u^\rho\bigr) = \bigl(u^\mu\nabla_\mu\xi^\nu\bigr)\nabla_\nu u^\rho + u^\mu\xi^\nu\nabla_\mu\nabla_\nu u^\rho .
$$

在最后一项中用[[#eq-commutator]]交换导数的次序，在第一项中再用一次[[#eq-lie-dragged]]：

$$
\frac{D^2\xi^\rho}{\dd\tau^2} = \bigl(\xi^\mu\nabla_\mu u^\nu\bigr)\nabla_\nu u^\rho + \xi^\nu u^\mu\nabla_\nu\nabla_\mu u^\rho + R^\rho{}_{\sigma\mu\nu}u^\sigma u^\mu\xi^\nu .
$$

由乘积法则，右边前两项合并为$\xi^\nu\nabla_\nu\bigl(u^\mu\nabla_\mu u^\rho\bigr)$。它等于零，因为这一族中的每条曲线都是测地线。
:::

在下落观测者的标架中，$u = c\,e_{(0)}$，[[#eq-deviation]]成为三个空间分量的方程。由于$R^i{}_{00j} = -R^i{}_{0j0}$，

$$
\frac{D^2\xi^i}{\dd\tau^2} = -\mathcal E^i{}_j\,\xi^j, \qquad \mathcal E_{ij} = c^2R_{i0j0} .
$$ {#eq-tidal-tensor}

对称矩阵$\mathcal E_{ij}$称为**潮汐张量**。在静态弱场中，由[[general-relativity/geodesics]]有$\Gamma^i{}_{00} = \partial_i\Phi/c^2$，代入[[#eq-riemann]]，准确到$\Phi$的一阶得

$$
\mathcal E_{ij} = c^2\,\partial_j\Gamma^i{}_{00} = \partial_i\partial_j\Phi .
$$ {#eq-newton-tide}

这就是牛顿的潮汐加速度$\ddot\xi_i = -\partial_i\partial_j\Phi\,\xi_j$，与[[gravitation/equivalence#thm-tidal|引力课程]]中的相同。两种理论之间的对照表现在有三行：度规对应势，克里斯托费尔符号对应力，黎曼张量对应潮汐。在该标架中，潮汐张量的迹为$\mathcal E^i{}_i = c^2R_{00} = \nabla^2\Phi$。在真空中，牛顿理论说$\nabla^2\Phi = 0$；这最有力地暗示，爱因斯坦理论的真空方程应当是$R_{\mu\nu} = 0$。

::: widget deviation
K: 0.5
caption: 两条测地线在常曲率$K$的曲面上并排、平行地出发。它们的间距满足$\xi'' = -K\xi$。当$K > 0$时，它是余弦函数：像两艘船从赤道出发，沿相邻的经线向北航行，无论起初相距多远，两条测地线都会相遇。当$K = 0$时，间距不变；当$K < 0$时，间距按双曲余弦增长。先把$K$设为零，再设为很小的正值或负值：与平直情形的差别按行进距离的平方增长。
:::

::: example 测量过黎曼张量的卫星 {#ex-goce}
GOCE卫星在2009年至2013年间绕地球运行，大部分时间的高度约为$255\,\mathrm{km}$。它携带成对的加速度计，每对相距$0.50\,\mathrm{m}$，并记录两者读数之差。求这一高度处的潮汐张量、沿径向放置的一对加速度计的读数差，以及黎曼张量的相应分量。开头的实验说明了什么？
::: solution
取$r = 6371 + 255 = 6626\,\mathrm{km}$和$GM_\oplus = 3.986\times 10^{14}\,\mathrm{m^3/s^2}$，在第一轴沿径向的标架中

$$
\frac{GM_\oplus}{r^3} = 1.370\times 10^{-6}\,\mathrm{s^{-2}}, \qquad \mathcal E_{ij} = \frac{GM_\oplus}{r^3}\,\diag(-2, 1, 1)
$$

径向分量为$-2.74\times 10^{-6}\,\mathrm{s^{-2}}$，即$2740$厄特沃什；厄特沃什是地球物理学家使用的单位，等于$10^{-9}\,\mathrm{s^{-2}}$。沿竖直方向相距$0.50\,\mathrm{m}$固定的两个加速度计，读数相差$1.37\times 10^{-6}\,\mathrm{m/s^2}$；此外还有卫星转动的影响，已经扣除。曲率分量为

$$
\abs{R_{1010}} = \frac{2GM_\oplus}{c^2r^3} = \frac{2.74\times 10^{-6}}{(2.998\times 10^{8})^2} = 3.05\times 10^{-23}\,\mathrm{m^{-2}} .
$$

它的平方根的倒数是一个曲率半径，等于$1.8\times 10^{11}\,\mathrm m$，比到太阳的距离还大一些。这就是我们周围的时空看上去平直的原因。GOCE测绘了$\mathcal E_{ij}$在地球各处的变化，并把它们转换成大地水准面图，即静止的海洋所具有的表面的图。

在空间站的高度$420\,\mathrm{km}$处，$2GM_\oplus/r^3 = 2.55\times 10^{-6}\,\mathrm{s^{-2}}$。两个球沿径向相距$1.00\,\mathrm m$释放，在非旋转参考系中没有相对速度，经过$60\,\mathrm s$后，间距又增加$\tfrac12\times 2.55\times 10^{-6}\times 60^2\,\mathrm m = 4.6\,\mathrm{mm}$。
:::
:::

::: quiz
你醒来时失重，身处一个没有窗户的小舱中。你想通过舱内的实验尽快弄清，自己是在绕一颗行星运行，还是飘浮在远离一切的地方。哪个实验能告诉你？
- [ ] 释放一个球，看它是否下落。
- [x] 在不同位置由静止释放几个球，在一段时间内非常精确地测量它们之间的距离。
- [ ] 用放在同一处的原子钟测量激光的频率。
- [ ] 按照等效原理，什么实验都不行。
::: solution
在两种情形下，你身边的单个球都会飘浮，在同一地点比较钟和激光也都只显示狭义相对论。等效原理说，在你所在的位置可以做到$g = \eta$和$\Gamma = 0$，但它没有对黎曼张量说什么。几个球检验的是[[#eq-deviation]]：在行星附近，有些球对互相远离，有些互相靠近，比例为$+2 : -1 : -1$。偏移的大小随球的间距增长，并随时间的平方增长，所以舱小、时间短，就需要精细的测量。
:::
:::

## 史瓦西场的曲率 {#schwarzschild}

::: example 静态球对称度规的黎曼张量 {#ex-static-riemann}
计算$\dd s^2 = -f(r)(\dd x^0)^2 + \dd r^2/f(r) + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$的曲率。然后取$f = 1 - r_s/r$的特例，求里奇张量、潮汐张量和不变量$R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu}$。
::: solution
克里斯托费尔符号已在[[general-relativity/geodesics]]中求出。我们需要$\Gamma^r{}_{00} = \tfrac12ff'$，$\Gamma^0{}_{0r} = f'/(2f) = -\Gamma^r{}_{rr}$，$\Gamma^r{}_{\theta\theta} = -rf$，$\Gamma^r{}_{\phi\phi} = -rf\sin^2\theta$和$\Gamma^\theta{}_{r\theta} = 1/r$。由[[#eq-riemann]]：

$$
\begin{aligned}
R^r{}_{0r0} &= \partial_r\Gamma^r{}_{00} + \Gamma^r{}_{rr}\Gamma^r{}_{00} - \Gamma^r{}_{00}\Gamma^0{}_{r0} = \tfrac12(f'^2 + ff'') - \tfrac14f'^2 - \tfrac14f'^2 = \tfrac12ff'',\\[4pt]
R^\theta{}_{0\theta0} &= \Gamma^\theta{}_{\theta r}\Gamma^r{}_{00} = \frac{ff'}{2r},\\[4pt]
R^r{}_{\theta r\theta} &= \partial_r\Gamma^r{}_{\theta\theta} + \Gamma^r{}_{rr}\Gamma^r{}_{\theta\theta} - \Gamma^r{}_{\theta\theta}\Gamma^\theta{}_{r\theta} = -(f + rf') + \tfrac12rf' + f = -\tfrac12rf',\\[4pt]
R^\theta{}_{\phi\theta\phi} &= \sin^2\theta + \Gamma^\theta{}_{\theta r}\Gamma^r{}_{\phi\phi} = (1 - f)\sin^2\theta .
\end{aligned}
$$

最后一行中的$\sin^2\theta$是[[#ex-sphere]]的结果。以$\phi$代替$\theta$的分量由球对称性得到。所有含三个或四个不同指标的分量都为零，因为度规在反射$x^0 \to -x^0$和$\phi \to -\phi$下不变，在绕径向的转动下也不变。

现在转到静态观测者的标准正交标架：把第一个指标降下来，再除以各基矢量的长度。结果很简短。

$$
R_{\hat r\hat0\hat r\hat0} = \tfrac12f'', \qquad R_{\hat\theta\hat0\hat\theta\hat0} = \frac{f'}{2r}, \qquad R_{\hat r\hat\theta\hat r\hat\theta} = -\frac{f'}{2r}, \qquad R_{\hat\theta\hat\phi\hat\theta\hat\phi} = \frac{1 - f}{r^2} .
$$ {#eq-static-riemann}

对史瓦西度规，$f' = r_s/r^2$，$f'' = -2r_s/r^3$，$1 - f = r_s/r$；引入缩写$q = r_s/(2r^3) = GM/(c^2r^3)$，这四个数就是$-2q$、$q$、$-q$和$2q$。

**里奇张量。**在标准正交标架中，缩并就是对另外三个方向求和，其中时间方向带负号：

$$
R_{\hat0\hat0} = -2q + q + q = 0, \qquad R_{\hat r\hat r} = 2q - q - q = 0, \qquad R_{\hat\theta\hat\theta} = -q - q + 2q = 0 .
$$

里奇张量为零。[[gravitation/schwarzschild]]中只是引用的度规确实是真空解，它的曲率全部是外尔曲率。

**潮汐张量。**由[[#eq-tidal-tensor]]，$\mathcal E_{ij} = c^2q\,\diag(-2, 1, 1)$，所以相邻自由粒子的相对加速度为

$$
\frac{D^2}{\dd\tau^2}\,(\xi^r, \xi^\theta, \xi^\phi) = \frac{GM}{r^3}\,(+2\,\xi^r,\; -\xi^\theta,\; -\xi^\phi) .
$$ {#eq-schwarzschild-tide}

**不变量。**由两个反对称性，六个指标对各贡献四次；在平方和中，时间分量的正负号互相抵消：

$$
R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu} = 4\bigl[(2q)^2 + 2q^2 + 2q^2 + (2q)^2\bigr] = 48q^2 = \frac{12\,r_s^2}{r^6} .
$$ {#eq-kretschmann}
:::
:::

潮汐具有与牛顿理论完全相同的形式，拉伸为$2GM/r^3$，挤压为$GM/r^3$，其中$r$是面积半径，没有任何$r_s/r$的修正。径向下落的观测者与悬停的观测者得到相同的数值（[[#exr-boost]]）。标量[[#eq-kretschmann]]即**克雷奇曼（Kretschmann）不变量**，在[[gravitation/black-holes#eq-kretschmann|黑洞一章]]中曾被引用，以说明视界并无危险。它在所有坐标中取相同的值：在视界处是$12/r_s^4$，在$r = 0$处为无穷大，那里没有任何坐标卡能帮上忙。

::: example 被整个吞下的恒星 {#ex-tde}
一颗半径为$R_*$、质量为$m$的恒星接近质量为$M$的黑洞，当其表面受到的潮汐拉伸超过自身引力时，恒星就被撕碎。对类似太阳的恒星，估计发生这种情况的距离。对哪些黑洞，恒星会先到达视界？
::: solution
恒星表面的自身引力加速度是$Gm/R_*^2$，在距离$R_*$上的拉伸为$GMR_*/r^3$量级。两者在**潮汐半径**处相等：

$$
r_{\mathrm t} \approx R_*\Bigl(\frac Mm\Bigr)^{1/3} .
$$

对$M = 10^6M_\odot$和类似太阳的恒星，它是$100\,R_\odot = 0.47\,\mathrm{au}$，约为$24$个史瓦西半径。碎屑回落，并发光数月。如今，巡天观测每年都在遥远星系的中心发现许多这样的耀发。比较$r_{\mathrm t} \propto M^{1/3}$与$r_s \propto M$：对大的$M$，视界占了上风。令$r_{\mathrm t} = r_s = (M/M_\odot)\times 2.953\,\mathrm{km}$，得

$$
\frac{M}{M_\odot} = \Bigl(\frac{R_\odot}{2.953\,\mathrm{km}}\Bigr)^{3/2} = (2.356\times 10^{5})^{3/2} = 1.1\times 10^{8} .
$$

质量超过约$10^8$个太阳的黑洞，会把类似太阳的恒星悄无声息地整个吞下，因为由[[#eq-kretschmann]]，其视界处的曲率为$1/r_s^2$量级，太弱，撕不碎它们。
:::
:::

## 常曲率空间 {#constant}

最简单的曲率，是不偏向任何点、任何方向的曲率。在这种空间的一点$p$处，$R_{\rho\sigma\mu\nu}$必须在切空间的每个转动（以及推动）下不变，所以它只能由$g_{\mu\nu}$和列维–奇维塔张量构成。具有对称性[[#eq-symmetries]]的唯一组合是

$$
R_{\rho\sigma\mu\nu} = K\,\bigl(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu}\bigr) .
$$ {#eq-max-symmetric}

（$\varepsilon_{\rho\sigma\mu\nu}$这样的项被轮换恒等式排除。）若$n \ge 3$，每一点处的各向同性就已迫使$K$处处相同，这就是舒尔（Schur）引理（[[#exr-schur]]）。这样的空间称为**最大对称**空间，因为它们具有数目尽可能多的独立基林矢量，即$\tfrac12n(n+1)$个（[[#exr-killing]]）。把[[#eq-max-symmetric]]缩并一次和两次，得

$$
R_{\mu\nu} = (n-1)K\,g_{\mu\nu}, \qquad R = n(n-1)K, \qquad G_{\mu\nu} = -\tfrac12(n-1)(n-2)K\,g_{\mu\nu} .
$$ {#eq-max-ricci}

除$K$的选择和整体形状外，对每个维数和每种号差，这样的空间只有一个。在欧几里得号差下，三种类型是半径为$1/\sqrt K$的球面、平直空间，以及$K < 0$的双曲空间。在时空中，它们是德西特空间（$K > 0$）、闵可夫斯基空间和反德西特空间（$K < 0$）。对四维的情形，[[#eq-max-ricci]]给出$G_{\mu\nu} = -3Kg_{\mu\nu}$，[[general-relativity/cosmological-spacetimes]]将发现它们就是带有宇宙学常数的空宇宙。

空间中的居民不必离开这个空间就能测定$K$。在常曲率曲面上，设$2\pi S(\rho)$是一个圆的周长，$\rho$是沿曲面测量的半径。度规是$\dd\rho^2 + S(\rho)^2\dd\phi^2$，[[#exr-warped]]证明$S'' = -KS$。对小圆有$S \approx \rho$，所以

$$
S = \frac{\sin(\sqrt K\rho)}{\sqrt K},\quad \rho,\quad \frac{\sinh(\sqrt{-K}\rho)}{\sqrt{-K}} \qquad\text{分别对应 } K > 0,\ K = 0,\ K < 0, \qquad\qquad 2\pi S \approx 2\pi\rho\Bigl(1 - \frac{K\rho^2}{6}\Bigr) .
$$ {#eq-circumference}

::: widget plot
f: sin(x)/x; 1; sinh(x)/x; 1 - x^2/6
x: 0.001, 3.2
y: 0, 2.5
labels: $K = +1$; $K = 0$; $K = -1$; $1 - \rho^2/6$
caption: 曲率为$+1$、$0$和$-1$时，圆的周长除以$2\pi\rho$随半径$\rho$的变化，半径沿曲面测量。在单位球面上，圆周偏短，到$\rho = \pi$时圆已缩成对面的极点。在双曲平面上，圆周偏长，而且越来越长。第四条曲线是$K = 1$时的首项修正。直到$\rho \approx 1$，它与第一条几乎无法区分，所以从偏离$1$的最初一点差别就能读出曲率。
:::

::: example 测量地球的曲率 {#ex-survey}
测量员从一座城镇出发，沿地面朝每个方向量出$1000\,\mathrm{km}$的距离，然后测量经过各终点的闭合曲线的长度。它比$2\pi\times 1000\,\mathrm{km}$短多少？他们由首项修正推出的地球半径是多少？
::: solution
取$a = 6371\,\mathrm{km}$和$\rho/a = 0.15696$，周长为

$$
2\pi a\sin\frac\rho a = 2\pi\times 995.90\,\mathrm{km} = 6257.4\,\mathrm{km},
$$

而$2\pi\rho = 6283.2\,\mathrm{km}$。差额是$25.8\,\mathrm{km}$，占$4.101\times 10^{-3}$。由[[#eq-circumference]]，$K\rho^2/6 = 4.101\times 10^{-3}$，所以$K = 2.461\times 10^{-14}\,\mathrm{m^{-2}}$，$1/\sqrt K = 6.37\times 10^{6}\,\mathrm m$。测量员既没有仰望天空，也没有钻入地下，就求出了地球的半径。物理学家测量潮汐，就是对时空做同样的事。
:::
:::

::: history 从高斯的曲面到皮拉尼的粒子
1827年，高斯（Carl Friedrich Gauss）证明曲面的曲率可以由曲面内部的测量求出。他称这一结果是绝妙的，即**绝妙定理**（theorema egregium）。1854年，黎曼（Bernhard Riemann）把这一思想推广到任意维数；1861年，他在提交给巴黎科学院的一篇关于热传导的论文中写出了有四个指标的量，这篇论文没有获奖，到他去世后才发表。缩并到两个指标的做法归功于里奇（Gregorio Ricci-Curbastro）。比安基（Luigi Bianchi）于1902年发表了微分恒等式；福斯（Aurel Voss）早在1880年就叙述过它的缩并形式，里奇也知道完整的形式。1915年，爱因斯坦（Albert Einstein）和希尔伯特（David Hilbert）都不知道有这样一个恒等式，爱因斯坦是用单独的计算来检验其理论中的能量守恒的。测地偏离方程由列维–奇维塔（Tullio Levi-Civita）在1926年导出，曲率的无迹部分则由外尔（Hermann Weyl）在1918年分离出来。1956年，皮拉尼（Felix Pirani）指出偏离方程说明了怎样测量曲率，这一论证帮助解决了引力波是否真实的争论。
:::

## 后续内容 {#leads}

现在我们有了张量$G_{\mu\nu}$，它由度规及其一阶、二阶导数构成，散度恒为零。[[general-relativity/einstein-equation]]令它正比于物质的能量与动量。曲率分量[[#eq-static-riemann]]将在[[general-relativity/spherical-spacetimes]]中用于其他的函数$f$。潮汐张量的迹决定一束测地线是否会聚，由此通向[[general-relativity/horizons]]的奇点定理；它在真空中的无迹部分，则是[[general-relativity/gravitational-radiation]]中引力波探测器所响应的东西。

::: summary
- 协变导数不可交换：$[\nabla_\mu, \nabla_\nu]V^\rho = R^\rho{}_{\sigma\mu\nu}V^\sigma$。黎曼张量含有$\Gamma$的一阶导数和度规的二阶导数。
- 矢量绕边为$a$、$b$的小回路搬运一周，改变量为$-R^\rho{}_{\sigma\mu\nu}V^\sigma a^\mu b^\nu$。
- $R_{\rho\sigma\mu\nu}$在每个指标对内反对称，在交换两个指标对时对称，轮换和为零：共有$n^2(n^2-1)/12$个独立分量，在时空中是$20$个。
- 黎曼张量在一个区域内为零，当且仅当该区域局部平直。
- 里奇张量、曲率标量和爱因斯坦张量由缩并得到。外尔张量是其余的无迹部分，只在$n \ge 4$时存在，它就是真空的曲率。
- 比安基恒等式蕴含：对任何度规都有$\nabla^\mu G_{\mu\nu} = 0$。
- 相邻自由粒子的相对加速度为$-\mathcal E^i{}_j\xi^j$，其中$\mathcal E_{ij} = c^2R_{i0j0} \to \partial_i\partial_j\Phi$。在球对称质量周围，它精确地等于$(+2, -1, -1)\,GM/r^3$。
- 史瓦西度规有$R_{\mu\nu} = 0$和$R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu} = 12r_s^2/r^6$。
- 常曲率即$R_{\rho\sigma\mu\nu} = K(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$，此时$R = n(n-1)K$。
:::

## 习题 {#exercises}

::: exercise 五维空间 {level=1 check="50"}
五维空间的黎曼张量有多少个独立分量？（请输入这个数。）其中有多少个属于外尔张量？
::: solution
$n^2(n^2 - 1)/12 = 25\times 24/12 = 50$。里奇张量是有$15$个分量的$5\times5$对称矩阵，所以外尔张量有$50 - 15 = 35$个分量。
:::
:::

::: exercise 地球表面的曲率标量 {level=1 check="4.93e-14"}
地球表面是半径为$6371\,\mathrm{km}$的球面，求它的曲率标量$R$，以$\mathrm{m^{-2}}$为单位。它与[[#ex-goce]]中时空的曲率分量相比如何？
::: solution
由[[#eq-sphere-ricci]]，$R = 2/a^2 = 2/(6.371\times 10^{6}\,\mathrm m)^2 = 4.93\times 10^{-14}\,\mathrm{m^{-2}}$。这是地球附近时空的$3.05\times 10^{-23}\,\mathrm{m^{-2}}$的十亿多倍。两者毫无关系：前者是一个二维曲面的曲率，而这个曲面所在的空间极其接近平直。
:::
:::

::: exercise 物质内部的潮汐 {level=1 check="84.3"}
在密度$\varrho$均匀的物体内部，牛顿势是$\Phi = \tfrac23\pi G\varrho r^2 + \text{常数}$。求潮汐张量。设想一小团粒子，它们感受引力，却能自由穿过普通物质，正如人们所设想的暗物质那样；它们在这个物体内部由静止释放，其中任意两个粒子的间隔都会振荡。若$\varrho = 5515\,\mathrm{kg/m^3}$，即地球的平均密度，一次完整振荡的周期是多少分钟？忽略粒子团自身的引力。
::: solution
$\mathcal E_{ij} = \partial_i\partial_j\Phi = \tfrac43\pi G\varrho\,\delta_{ij}$。它的迹是$4\pi G\varrho = \nabla^2\Phi$，理应如此。每一对粒子的间隔都满足$\ddot\xi_i = -\tfrac43\pi G\varrho\,\xi_i$，这是$\omega^2 = \tfrac43\pi G\varrho = 1.542\times 10^{-6}\,\mathrm{s^{-2}}$的振动，周期为

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{1.2417\times 10^{-3}\,\mathrm{s^{-1}}} = 5060\,\mathrm s = 84.3\ \text{分钟}.
$$

在这段时间里，粒子团的尺寸两次经过零，分别在四分之一周期和四分之三周期时。物质引起的潮汐同时在三个方向上挤压。如果在岩石中挖出一个空腔，其中的潮汐就会不同，因为在那里迹必须为零：均匀的挤压属于里奇张量，属于有物质的地方。
:::
:::

::: exercise 极坐标形式的曲面 {level=2 #exr-warped}
计算曲面$\dd s^2 = \dd\rho^2 + S(\rho)^2\,\dd\phi^2$的曲率，并证明其高斯曲率$K = \tfrac12R$等于$-S''/S$。对常数$K$，求在小$\rho$处满足$S \approx \rho$的$S$。$S = \alpha\rho$（$0 < \alpha < 1$）是什么曲面？
::: solution
由拉格朗日量$\tfrac12(\dot\rho^2 + S^2\dot\phi^2)$，得$\Gamma^\rho{}_{\phi\phi} = -SS'$，$\Gamma^\phi{}_{\rho\phi} = S'/S$。于是

$$
R^\rho{}_{\phi\rho\phi} = \partial_\rho\Gamma^\rho{}_{\phi\phi} - \Gamma^\rho{}_{\phi\phi}\Gamma^\phi{}_{\rho\phi} = -(S'^2 + SS'') + S'^2 = -SS'' .
$$

所以$R_{\phi\phi} = -SS''$，而由二维的公式，$R_{\phi\phi} = Kg_{\phi\phi} = KS^2$。因此$K = -S''/S$。对常数$K$，方程$S'' = -KS$在$S(0) = 0$，$S'(0) = 1$下的解就是[[#eq-circumference]]。

对$S = \alpha\rho$有$S'' = 0$，曲面是平直的。令$\phi' = \alpha\phi$，度规就是平面的度规，但$\phi'$只取到$2\pi\alpha$：这个曲面是圆锥面，即剪去一个楔形的一张纸。除顶点外，曲率处处为零，而绕顶点搬运一周的矢量转过$2\pi(1 - \alpha)$。
:::
:::

::: exercise 三维中没有潮汐 {level=2 #exr-three}
证明在三维中，具有对称性[[#eq-symmetries]]且一切缩并为零的张量必为零。由此推出：在有两个空间维和一个时间维的世界里，若真空方程为$R_{\mu\nu} = 0$，恒星外部就没有潮汐。
::: hint
在标准正交标架中计算。独立分量或者形如$C_{abab}$，含两个不同的指标，或者形如$C_{abac}$，含三个不同的指标。
:::
::: solution
设标架满足$g(e_a, e_a) = \varepsilon_a = \pm1$。反对称指标对有三个，所以独立分量是$C_{1212}, C_{1313}, C_{2323}$和$C_{1213}, C_{2123}, C_{3132}$。当$b \neq c$时，缩并$\sum_a\varepsilon_aC_{abac} = 0$只有一项，因为$a$必须与两者都不同：例如$b = 2$，$c = 3$给出$C_{1213} = 0$。所以第二组分量为零。当$b = c$时，缩并为

$$
\varepsilon_2C_{2121} + \varepsilon_3C_{3131} = 0, \qquad \varepsilon_1C_{1212} + \varepsilon_3C_{3232} = 0, \qquad \varepsilon_1C_{1313} + \varepsilon_2C_{2323} = 0 .
$$

记$X_{ab} = \varepsilon_a\varepsilon_bC_{abab}$。三个方程分别乘以$\varepsilon_1$、$\varepsilon_2$、$\varepsilon_3$，得$X_{12} + X_{13} = X_{12} + X_{23} = X_{13} + X_{23} = 0$，所以一切$X_{ab} = 0$。

因此在三维中，黎曼张量由里奇张量决定。在$R_{\mu\nu} = 0$处时空是平直的，相邻自由粒子没有相对加速度。物质只在自己所在之处使这样的时空弯曲；在外部，质点留下的是像[[#exr-warped]]中那样的圆锥。
:::
:::

::: exercise 常曲率的不变量 {level=2 check="24"}
对满足$R_{\rho\sigma\mu\nu} = K(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$的四维时空，计算$R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu}$，以$K^2$为单位。德西特空间在什么地方有奇异性吗？
::: solution
把平方展开。两个平方项各给出$g_{\rho\mu}g^{\rho\mu}\,g_{\sigma\nu}g^{\sigma\nu} = n^2$。两个交叉项各为$-g_{\rho\mu}g_{\sigma\nu}g^{\rho\nu}g^{\sigma\mu} = -\delta^\nu_\mu\delta^\mu_\nu = -n$。所以

$$
R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu} = K^2(2n^2 - 2n) = 2n(n-1)K^2 = 24K^2 .
$$

它处处相同。德西特空间的度规分量在某些坐标中会出现奇异性，那是坐标的失效。
:::
:::

::: exercise 光波感受到里奇张量 {level=2}
在弯曲时空中，麦克斯韦方程组是$\nabla_\mu F^{\nu\mu} = \mu_0J^\nu$，其中$F_{\mu\nu} = \nabla_\mu A_\nu - \nabla_\nu A_\mu$。证明在规范条件$\nabla_\mu A^\mu = 0$下，势满足

$$
\nabla_\mu\nabla^\mu A^\nu - R^\nu{}_\sigma A^\sigma = -\mu_0J^\nu .
$$

如果在平直时空的波动方程中把$\partial$换成$\nabla$，为什么会得到不同的结果？
::: solution
代入$F^{\nu\mu} = \nabla^\nu A^\mu - \nabla^\mu A^\nu$：

$$
\nabla_\mu F^{\nu\mu} = \nabla_\mu\nabla^\nu A^\mu - \nabla_\mu\nabla^\mu A^\nu .
$$

在第一项中用[[#eq-commutator]]交换导数的次序：

$$
\nabla_\mu\nabla^\nu A^\mu = \nabla^\nu\nabla_\mu A^\mu + R^\mu{}_{\sigma\mu}{}^\nu A^\sigma = 0 + R_\sigma{}^\nu A^\sigma .
$$

因此$R^\nu{}_\sigma A^\sigma - \nabla_\mu\nabla^\mu A^\nu = \mu_0J^\nu$，这就是所要证的方程。在平直时空的波动方程中，$\partial_\mu\partial^\nu A^\mu$里的两个导数可以随意交换。所以，“把$\partial$换成$\nabla$”的规则用于含二阶导数的方程时是含糊的，相差含曲率的项。应当把它用于一阶方程，在那里局部惯性系给出明确的说法。这个附加项是电荷守恒所必需的。
:::
:::

::: exercise 下落观测者的潮汐 {level=3 #exr-boost}
在静态标准正交标架中，史瓦西曲率为$R_{\hat r\hat0\hat r\hat0} = -2q$，$R_{\hat\theta\hat0\hat\theta\hat0} = R_{\hat\phi\hat0\hat\phi\hat0} = q$，$R_{\hat r\hat\theta\hat r\hat\theta} = R_{\hat r\hat\phi\hat r\hat\phi} = -q$，$R_{\hat\theta\hat\phi\hat\theta\hat\phi} = 2q$，其中$q = GM/(c^2r^3)$。证明：以任意**径向**速度经过的观测者测得同样的潮汐张量。并证明：对以速率$\beta c$沿切向运动的观测者，径向拉伸为$(2 + 3\gamma^2\beta^2)\,GM/r^3$。
::: hint
新标架是$e_{0'} = \gamma(e_0 + \beta e_1)$，$e_{1'} = \gamma(e_1 + \beta e_0)$，其中$e_1$沿运动方向。利用每个指标对内的反对称性。
:::
::: solution
**径向运动**，$e_1 = e_r$。$e_{1'}, e_{0'}$这一对以反对称的方式出现：

$$
R_{1'0'1'0'} = R(e_{1'}, e_{0'}, e_{1'}, e_{0'}) = \bigl[\gamma^2(1 - \beta^2)\bigr]^2R_{1010} = R_{1010} = -2q ,
$$

因为$e_{1'}\wedge e_{0'} = \gamma^2(e_1 + \beta e_0)\wedge(e_0 + \beta e_1) = \gamma^2(1 - \beta^2)\,e_1\wedge e_0$。对横向，由于没有混合分量$R_{\theta0\theta r}$，

$$
R_{\theta0'\theta0'} = \gamma^2\bigl(R_{\theta0\theta0} + \beta^2R_{\theta r\theta r}\bigr) = \gamma^2(q - \beta^2q) = q ,
$$

对$\phi$也一样。非对角分量$R_{\theta0'1'0'}$含有奇数个指标$\theta$，因而为零。所以对每个径向运动的观测者，$\mathcal E_{ij} = c^2q\,\diag(-2, 1, 1)$。特别地，落过视界的观测者在那里只感受到$GM/r_s^3$量级的有限潮汐。

**切向运动**，$e_1 = e_\phi$。径向分量为

$$
R_{r0'r0'} = \gamma^2\bigl(R_{r0r0} + \beta^2R_{r\phi r\phi}\bigr) = \gamma^2(-2q - \beta^2q) = -q\,\gamma^2(2 + \beta^2) .
$$

由于$\gamma^2 = 1 + \gamma^2\beta^2$，有$\gamma^2(2 + \beta^2) = 2 + 3\gamma^2\beta^2$。径向拉伸为$(2 + 3\gamma^2\beta^2)\,GM/r^3$。快速的横向运动使潮汐无限制地增强，而径向运动不受影响，因为在这种几何中$R_{\hat r\hat\theta\hat r\hat\theta} = -R_{\hat\theta\hat0\hat\theta\hat0}$。
:::
:::

::: exercise 舒尔引理 {level=3 #exr-schur}
设在$n$维空间（$n \ge 3$）的每一点，都有$R_{\rho\sigma\mu\nu} = K(x)\,(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$，其中$K(x)$是某个函数。证明$K$是常数。对$n = 2$，证明在哪里失效？
::: hint
利用缩并比安基恒等式。
:::
::: solution
像[[#eq-max-ricci]]那样缩并，得$R_{\mu\nu} = (n-1)K(x)\,g_{\mu\nu}$，$R = n(n-1)K(x)$。缩并比安基恒等式[[#eq-contracted-bianchi]]说$\nabla^\mu R_{\mu\nu} = \tfrac12\partial_\nu R$。度规的协变导数为零，所以左边是$(n-1)\,\partial_\nu K$，右边是$\tfrac12n(n-1)\,\partial_\nu K$。两者之差为

$$
(n-1)\Bigl(1 - \frac n2\Bigr)\partial_\nu K = -\tfrac12(n-1)(n-2)\,\partial_\nu K = 0 .
$$

当$n \ge 3$时系数不为零，所以$\partial_\nu K = 0$，$K$是常数（在连通空间上）。当$n = 2$时系数为零，得不出任何结论。事实上，每个曲面都满足题设，其中$K$就是高斯曲率，而大多数曲面的曲率是变化的。因此，三维或更高维的空间，如果从每一点看去各个方向都相同，那么它在每一点也都相同；宇宙学用到这一事实。
:::
:::

::: exercise 一个空间可以有多少对称性？ {level=3 #exr-killing}
设$\xi$是基林矢量。证明

$$
\nabla_\mu\nabla_\nu\xi_\rho = R_{\sigma\mu\nu\rho}\,\xi^\sigma ,
$$

并由此推出，$n$维空间至多有$\tfrac12n(n+1)$个独立的基林矢量。
::: hint
对指标组$(\mu\nu\rho)$、$(\nu\rho\mu)$、$(\rho\mu\nu)$分别写出对易关系[[#eq-commutator-form]]。用$\nabla_\mu\xi_\nu = -\nabla_\nu\xi_\mu$把一切化为三个量，再以适当的正负号相加。
:::
::: solution
设$T_{\mu\nu\rho} = \nabla_\mu\nabla_\nu\xi_\rho$，由基林方程，它关于$\nu\rho$反对称。对易关系是$T_{\mu\nu\rho} - T_{\nu\mu\rho} = -R^\sigma{}_{\rho\mu\nu}\xi_\sigma = -R_{\sigma\rho\mu\nu}\xi^\sigma$。利用$T_{\nu\mu\rho} = -T_{\nu\rho\mu}$及其轮换，

$$
\begin{aligned}
T_{\mu\nu\rho} + T_{\nu\rho\mu} &= -R_{\sigma\rho\mu\nu}\xi^\sigma,\\
T_{\nu\rho\mu} + T_{\rho\mu\nu} &= -R_{\sigma\mu\nu\rho}\xi^\sigma,\\
T_{\rho\mu\nu} + T_{\mu\nu\rho} &= -R_{\sigma\nu\rho\mu}\xi^\sigma .
\end{aligned}
$$

第一式与第三式相加，减去第二式：

$$
2T_{\mu\nu\rho} = \bigl(-R_{\sigma\rho\mu\nu} - R_{\sigma\nu\rho\mu} + R_{\sigma\mu\nu\rho}\bigr)\xi^\sigma = 2R_{\sigma\mu\nu\rho}\,\xi^\sigma ,
$$

最后一步用到了轮换恒等式$R_{\sigma\rho\mu\nu} + R_{\sigma\nu\rho\mu} + R_{\sigma\mu\nu\rho} = 0$。

所以$\xi$的二阶导数由$\xi$本身决定。沿着从$p$点出发的任何曲线，$(\xi_\rho, \nabla_\nu\xi_\rho)$这一对量满足一阶线性微分方程组，因而处处由它在$p$点的值决定。$\xi_\rho$的值是$n$个数，反对称的$\nabla_\nu\xi_\rho$的值是$\tfrac12n(n-1)$个数。解空间的维数至多是$n + \tfrac12n(n-1) = \tfrac12n(n+1)$。第一组是移动$p$的平移，第二组是绕$p$的转动。
:::
:::
