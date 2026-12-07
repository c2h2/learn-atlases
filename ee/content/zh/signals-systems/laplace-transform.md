一位为汽车悬架、无人机自动驾驶仪或运放补偿网络调参的工程师，首先想到的并不是冲激响应，甚至也不是频率响应。她看的是复平面上的几个叉和圈，即系统函数的**极点**与**零点**，并从它们的位置读出系统是否稳定、稳定得多快、是否过冲，以及频率响应大致是什么样子。那个平面就是**拉普拉斯变换**的$s$平面，本课解释它为什么承载着如此多的信息。

你已经在[[circuits-2/laplace-circuit-analysis]]中把拉普拉斯变换用作求解带初始条件电路的工具，其数学内容在数学图谱的[拉普拉斯变换](/a/maths/lesson.php?c=ode&l=laplace-transform)一课中展开。这里我们采取系统的视角。我们把**双边**变换定义为傅里叶变换向复频率$s = \sigma + j\omega$的推广，这使我们能够处理增长的信号与系统；我们还要认识一个电路课程可以不明言的概念：**收敛域**（ROC）。收敛域把代数表达式$H(s)$与一个确定的冲激响应联系起来，也是从零极点图读出因果性与稳定性的关键。最后讨论处理初始条件的单边变换、频率响应的几何解释，以及二阶系统——滤波器与控制设计的主力。

## 双边拉普拉斯变换 {#sec-definition}

对于像$e^{t}u(t)$这样增长的信号，傅里叶变换失效：积分$\int x(t)e^{-j\omega t}\,\dd t$发散。先乘以一个衰减指数$e^{-\sigma t}$就能挽救它。$x(t)e^{-\sigma t}$的傅里叶变换为$\int x(t)e^{-(\sigma + j\omega)t}\,\dd t$，它是单个复变量$s = \sigma + j\omega$的函数。

::: definition 双边拉普拉斯变换与收敛域 {#def-laplace}
$x(t)$的**（双边）拉普拉斯变换**为

$$
X(s) = \int_{-\infty}^{\infty}x(t)\,e^{-st}\,\dd t,\qquad s = \sigma + j\omega,
$$ {#eq-laplace}

它对使积分绝对收敛的那些$s$有定义。这个集合称为**收敛域（ROC）**。一个拉普拉斯变换由表达式$X(s)$**连同**其收敛域构成。若收敛域包含虚轴，则傅里叶变换存在，且$X(j\omega) = X(s)\big|_{s=j\omega}$。
:::

收敛性只依赖于$\sigma = \operatorname{Re}s$，因为$\lvert x(t)e^{-st}\rvert = \lvert x(t)\rvert e^{-\sigma t}$。所以收敛域总是$s$平面中由竖直线组成的集合：一个竖直带、一个半平面或整个平面。

::: example 同一公式，不同信号 {#ex-same-formula}
求$x_1(t) = e^{-at}u(t)$与$x_2(t) = -e^{-at}u(-t)$（$a$为实数）的拉普拉斯变换。
::: solution
对$x_1$：

$$
X_1(s) = \int_0^\infty e^{-(s + a)t}\,\dd t = \frac{1}{s + a},\qquad \text{ROC：} \operatorname{Re}s > -a,
$$

因为当$t \to \infty$时$e^{-(s+a)t} \to 0$恰当$\operatorname{Re}(s + a) > 0$。对$x_2$：

$$
X_2(s) = -\int_{-\infty}^{0}e^{-(s + a)t}\,\dd t = -\left[\frac{e^{-(s+a)t}}{-(s + a)}\right]_{-\infty}^{0} = \frac{1}{s + a},\qquad \text{ROC：} \operatorname{Re}s < -a,
$$

因为现在需要当$t \to -\infty$时$e^{-(s+a)t} \to 0$，即$\operatorname{Re}(s + a) < 0$。这两个信号，一个右边、一个左边，具有**相同的代数变换式**；只有收敛域能区分它们。在两种情形下，收敛域的边界都通过**极点**$s = -a$，在那里$X(s)$为无穷大。
:::
:::

对有理变换$X(s) = N(s)/D(s)$，$N$的根称为**零点**，$D$的根称为**极点**；我们在$s$平面中把零点画成$\circ$，把极点画成$\times$。有理的$X(s)$由其极点与零点确定到相差一个常数增益；再加上收敛域，就确定了$x(t)$。

::: theorem 收敛域的性质 {#thm-roc}
1. 收敛域由竖直带组成：$s$是否属于它只取决于$\operatorname{Re}s$。
2. 对有理变换，收敛域不含极点，它以极点为边界或延伸到无穷远。
3. 若$x$是有限持续时间的且绝对可积，则收敛域是整个$s$平面。
4. 若$x$是**右边信号**（$t < T_1$时$x(t) = 0$），且$\operatorname{Re}s = \sigma_0$在收敛域内，则每个满足$\operatorname{Re}s > \sigma_0$的$s$都在收敛域内。对有理变换，收敛域是最右边极点右侧的半平面。
5. 若$x$是**左边信号**（$t > T_2$时$x(t) = 0$），则收敛域是一个左半平面；对有理变换，是最左边极点左侧的半平面。
6. 若$x$是**双边信号**，则收敛域是两个极点之间的竖直带（可能为空）。
:::

::: proof
(1) 已在上面说明。(2) 在极点处$X(s)$为无穷大，所以积分在那里不可能收敛。(3) 在有限区间上，对每个$\sigma$，$e^{-\sigma t}$都有界。(4) 对右边的$x$及$\sigma > \sigma_0$，$\lvert x(t)\rvert e^{-\sigma t} = \lvert x(t)\rvert e^{-\sigma_0t}e^{-(\sigma - \sigma_0)t}$，而当$t \ge T_1$时最后一个因子至多为常数$e^{-(\sigma - \sigma_0)T_1}$；所以只要$\int\lvert x\rvert e^{-\sigma_0t}$有限，$\int\lvert x\rvert e^{-\sigma t}$就有限。(5) 是其镜像。(6) 把$x$分成一个右边部分与一个左边部分；收敛域是一个右半平面与一个左半平面的交。
:::

::: example 双边信号 {#ex-two-sided}
求$x(t) = e^{-2t}u(t) + e^{-t}u(-t)$的拉普拉斯变换与收敛域。
::: solution
第一项给出$\frac{1}{s + 2}$，收敛域为$\operatorname{Re}s > -2$。第二项由[[#ex-same-formula]]取$a = 1$并改变符号，给出$-\frac{1}{s + 1}$，收敛域为$\operatorname{Re}s < -1$。和在两者都收敛之处收敛：

$$
X(s) = \frac{1}{s + 2} - \frac{1}{s + 1} = \frac{-1}{(s + 1)(s + 2)},\qquad -2 < \operatorname{Re}s < -1 .
$$

收敛域是两个极点之间的带。它不包含虚轴，所以$x$没有傅里叶变换：的确，$e^{-t}u(-t)$在$t \to -\infty$时无限增长。倘若第二项是$e^{t}u(-t)$，带就是$-2 < \operatorname{Re}s < 1$，它包含$j\omega$轴，傅里叶变换就存在。
:::
:::

## 性质与反变换 {#sec-properties}

拉普拉斯变换继承了傅里叶变换的性质，只是以$s$代替$j\omega$；新的要素是收敛域会发生什么变化。

| 性质 | 信号 | 变换 | 收敛域 |
|---|---|---|---|
| 线性 | $ax_1 + bx_2$ | $aX_1 + bX_2$ | 至少为$R_1\cap R_2$ |
| 时移 | $x(t - t_0)$ | $e^{-st_0}X(s)$ | $R$ |
| $s$域平移 | $e^{s_0t}x(t)$ | $X(s - s_0)$ | $R$平移$\operatorname{Re}s_0$ |
| 时间尺度变换 | $x(at)$ | $\frac{1}{\lvert a\rvert}X(s/a)$ | $aR$ |
| 微分 | $\dd x/\dd t$ | $sX(s)$ | 至少为$R$ |
| 积分 | $\int_{-\infty}^tx(\tau)\,\dd\tau$ | $X(s)/s$ | 至少为$R\cap\{\operatorname{Re}s > 0\}$ |
| 乘以$t$ | $t\,x(t)$ | $-\dd X/\dd s$ | $R$ |
| 卷积 | $x_1 * x_2$ | $X_1(s)X_2(s)$ | 至少为$R_1\cap R_2$ |

当一个极点被零点抵消时，收敛域可以比交集更大。由这些性质与[[#ex-same-formula]]可以得到的变换包括：$\delta(t) \leftrightarrow 1$（所有$s$），$u(t) \leftrightarrow 1/s$（$\operatorname{Re}s > 0$），$t^ne^{-at}u(t) \leftrightarrow n!/(s + a)^{n+1}$（$\operatorname{Re}s > -a$），以及$e^{-at}\cos(\omega_0t)u(t) \leftrightarrow (s + a)/((s + a)^2 + \omega_0^2)$（$\operatorname{Re}s > -a$）。

形式上，反变换是沿收敛域内一条竖直线的围道积分，$x(t) = \frac{1}{2\pi j}\int_{\sigma - j\infty}^{\sigma + j\infty}X(s)e^{st}\,\dd s$（即$x(t)e^{-\sigma t}$的傅里叶逆变换）。实际中，有理变换用**部分分式**求逆，而收敛域逐项决定每个极点给出右边指数还是左边指数：位于收敛域**左侧**的极点给出右边项$e^{-at}u(t)$；位于收敛域**右侧**的极点给出左边项$-e^{-at}u(-t)$。

::: example 一个表达式，三个信号 {#ex-three-roc}
求所有拉普拉斯变换为$X(s) = \dfrac{1}{(s + 1)(s + 2)}$的信号，并说明哪一个有傅里叶变换。
::: solution
部分分式：$X(s) = \dfrac{1}{s + 1} - \dfrac{1}{s + 2}$（用遮盖法求系数：在$s = -1$处，$1/(-1 + 2) = 1$；在$s = -2$处，$1/(-2 + 1) = -1$）。位于$-1$与$-2$的极点把平面分成三种可能的收敛域。

**$\operatorname{Re}s > -1$**（两个极点都在左侧）：$x(t) = (e^{-t} - e^{-2t})u(t)$。右边信号；收敛域包含$j\omega$轴，所以傅里叶变换存在。

**$-2 < \operatorname{Re}s < -1$**（极点$-2$在左侧，极点$-1$在右侧）：$x(t) = -e^{-t}u(-t) - e^{-2t}u(t)$。双边信号，没有傅里叶变换。

**$\operatorname{Re}s < -2$**（两个极点都在右侧）：$x(t) = (-e^{-t} + e^{-2t})u(-t)$。左边信号，在$t \to -\infty$时增长，没有傅里叶变换。
:::
:::

## 系统函数、因果性与稳定性 {#sec-system-function}

对冲激响应为$h(t)$的LTI系统，拉普拉斯变换$H(s)$称为**系统函数**或**传递函数**，即[[signals-systems/convolution#thm-eigen]]中对输入$e^{st}$的特征值。由卷积性质，$Y(s) = H(s)X(s)$。系统的性质可以从$H(s)$及其收敛域读出。

::: theorem 由系统函数判断因果性与稳定性 {#thm-causal-stable}
对系统函数为$H(s)$的LTI系统：

1. 若系统是**因果的**，则$H(s)$的收敛域是一个右半平面。对有理的$H(s)$，系统是因果的，当且仅当收敛域是最右边极点右侧的半平面。
2. 系统是**BIBO稳定的**，当且仅当$H(s)$的收敛域包含虚轴$\operatorname{Re}s = 0$。
3. 因此，具有有理$H(s)$的因果系统是稳定的，当且仅当**其所有极点都位于开左半平面**$\operatorname{Re}s < 0$内。
:::

::: proof
(1) 因果的$h$是右边信号，所以由[[#thm-roc]]其收敛域是一个右半平面；对有理的$H$，它位于最右边极点的右侧。反过来，若有理$H$的收敛域是一个右半平面，则每个极点都在收敛域左侧，部分分式只给出右边项$t^ke^{-p t}u(t)$，所以$h$是因果的（对真分式$H$而言；假分式部分产生的冲激位于$t = 0$，也是因果的）。

(2) 稳定意味着$\int\lvert h(t)\rvert\,\dd t < \infty$（[[signals-systems/convolution#thm-lti-props]]）。这恰好是[[#eq-laplace]]在$\sigma = 0$处的绝对收敛，即虚轴位于收敛域内。

(3) 结合(1)与(2)：最右边极点右侧的半平面包含虚轴，恰当最右边极点的实部为负。
:::

第3部分是电路与控制设计中每天都要用的法则。注意其前提。右半平面有极点的系统不一定无用：取不同的收敛域，它可以是稳定而非因果的，这对录制数据的离线处理是可以接受的。而极点位于虚轴**上**的因果系统，例如积分器$1/s$或理想LC谐振器$1/(s^2 + \omega_0^2)$，不是BIBO稳定的：在谐振频率上的有界输入产生随时间线性增长的响应。

::: example 由微分方程求系统 {#ex-lccde}
某因果LTI系统满足$y'' + 3y' + 2y = x' + 3x$。求其系统函数、极点与零点、冲激响应、阶跃响应和直流增益，并判断它是否稳定。
::: solution
用微分性质变换，$(s^2 + 3s + 2)Y = (s + 3)X$，所以

$$
H(s) = \frac{s + 3}{s^2 + 3s + 2} = \frac{s + 3}{(s + 1)(s + 2)} .
$$

零点在$s = -3$；极点在$s = -1$与$s = -2$。系统是因果的，所以收敛域为$\operatorname{Re}s > -1$；它包含$j\omega$轴，所以系统是稳定的（两个极点都在左半平面）。部分分式：在$s = -1$处系数为$(-1 + 3)/(-1 + 2) = 2$；在$s = -2$处为$(-2 + 3)/(-2 + 1) = -1$。因此

$$
h(t) = \big(2e^{-t} - e^{-2t}\big)u(t).
$$

直流增益为$H(0) = 3/2$。阶跃响应的变换为$H(s)/s$；部分分式给出$\frac{3/2}{s} - \frac{2}{s + 1} + \frac{1/2}{s + 2}$，所以$s(t) = \big(\tfrac32 - 2e^{-t} + \tfrac12e^{-2t}\big)u(t)$。检验：$s(0) = \frac32 - 2 + \frac12 = 0$，$s(\infty) = \frac32 = H(0)$，正如终值定理所要求的。
:::
:::

::: quiz
某因果系统的极点位于$s = -2$、$s = -1 \pm 3j$和$s = 0.5$，零点位于$s = 1$和$s = -4$。它稳定吗？
- [ ] 稳定，因为位于$1$和$-4$的零点相互抵消
- [ ] 稳定，因为大多数极点在左半平面
- [x] 不稳定，因为有位于$s = 0.5$的极点
- [ ] 不稳定，因为有位于$s = 1$的零点
::: solution
对因果系统，收敛域位于最右边极点的右侧，即$\operatorname{Re}s > 0.5$，它不包含虚轴。位于$0.5$的极点给$h(t)$贡献一项$e^{0.5t}u(t)$。零点与稳定性无关；右半平面零点只使系统成为**非最小相位**系统（其阶跃响应开始时朝错误的方向移动）。
:::
:::

## 零极点与频率响应 {#sec-geometry}

对稳定系统，频率响应就是$H(j\omega)$，即虚轴上的系统函数。把有理的$H$写成因式分解形式，

$$
H(s) = K\,\frac{(s - z_1)(s - z_2)\cdots(s - z_M)}{(s - p_1)(s - p_2)\cdots(s - p_N)},
$$ {#eq-factored}

每个因子$(j\omega - z_i)$是从零点$z_i$指向虚轴上点$j\omega$的向量，极点也类似。因此

$$
\lvert H(j\omega)\rvert = \lvert K\rvert\,\frac{\prod_i\lvert j\omega - z_i\rvert}{\prod_k\lvert j\omega - p_k\rvert},\qquad \angle H(j\omega) = \angle K + \sum_i\angle(j\omega - z_i) - \sum_k\angle(j\omega - p_k).
$$ {#eq-geometric}

当点$j\omega$沿虚轴向上移动时，经过某个极点附近（分母中的短向量）时增益上升，经过某个零点附近时增益下降。靠近虚轴的极点产生尖锐的谐振；位于虚轴上的零点产生完全的零点（陷波）。正是这一几何图景使零极点图一目了然。

::: widget complexmap
f: 1/(z^2 + 2*c*z + 1)
mode: domain
x: -2, 2
y: -2, 2
sliders: c=0.3:0.05:1.5:0.05
caption: $H(s) = 1/(s^2 + 2\zeta s + 1)$在$s$平面上的定义域着色图（横轴为$\sigma$，纵轴为$\omega$；滑块$c = \zeta$）。两个极点是所有颜色汇聚、亮度达到峰值的点。减小$\zeta$：极点沿单位圆向虚轴移动，$\lvert H\rvert$在虚轴上的值——即频率响应——在$\omega = \pm1$附近形成尖峰。当$\zeta \ge 1$时，两个极点在实轴上相遇，然后沿实轴分开。
:::

## 二阶系统 {#sec-second-order}

大多数工程上感兴趣的动态行为——谐振电路、弹簧上的质量、伺服电机、闭合的控制回路——都由一对极点主导。这使二阶系统成为本学科中最重要的模型。

::: definition 标准二阶系统 {#def-second-order}
**标准二阶低通系统**为

$$
H(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_ns + \omega_n^2},
$$ {#eq-second-order}

其中$\omega_n > 0$为**自然频率**，$\zeta \ge 0$为**阻尼比**。其极点为$s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$。当$0 < \zeta < 1$时系统为**欠阻尼**（复极点$-\zeta\omega_n \pm j\omega_d$，$\omega_d = \omega_n\sqrt{1 - \zeta^2}$），当$\zeta = 1$时为**临界阻尼**（一个二重实极点），当$\zeta > 1$时为**过阻尼**（两个实极点）。品质因数为$Q = 1/(2\zeta)$。
:::

在欠阻尼情形，极点位于半径为$\omega_n$的圆上，与负实轴的夹角为$\theta = \arccos\zeta$。其实部$-\zeta\omega_n$决定衰减速率，虚部$\omega_d$决定振荡频率。对$H(s)/s$求逆得到阶跃响应

$$
s(t) = \left[1 - \frac{e^{-\zeta\omega_nt}}{\sqrt{1 - \zeta^2}}\sin\big(\omega_dt + \arccos\zeta\big)\right]u(t),\qquad 0 < \zeta < 1,
$$ {#eq-step-second}

其第一个峰值位于$t_p = \pi/\omega_d$，相对**过冲**为$M_p = e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$，大约经过$t_s \approx 4/(\zeta\omega_n)$——包络的四个时间常数——稳定到$2\%$以内。

::: widget plot
f: 1 - exp(-c*x)/sqrt(1 - c^2)*sin(sqrt(1 - c^2)*x + acos(c)); 1/sqrt((1 - (x/4)^2)^2 + (2*c*x/4)^2)
x: 0, 16
y: 0, 2.2
sliders: c=0.3:0.05:0.95:0.01
hlines: 1
labels: s(t)\ (t\ \text{以 } 1/\omega_n \text{ 为单位}); \lvert H(j\omega)\rvert\ (\omega\ \text{以 } \omega_n/4 \text{ 为单位})
caption: 阻尼比为$\zeta$（滑块$c$）时标准二阶系统的阶跃响应（蓝色，时间以$1/\omega_n$为单位）与幅度响应（橙色，频率以$\omega_n/4$为单位，所以谐振位于横轴上的$4$处）。阻尼越小，时域中的过冲与振铃越多，频域中的谐振峰越高越窄：这是从两个角度看到的同一组极点位置。在$\zeta = 0.7$附近，阶跃过冲约为$5\%$，频率响应最为平坦。
:::

::: example 设计限制过冲的RLC低通滤波器 {#ex-rlc-design}
由$v_{\text{in}}$驱动、输出取自电容两端的串联RLC电路具有$H(s) = 1/(LCs^2 + RCs + 1)$。取$L = 10\,\mathrm{mH}$，$C = 100\,\mathrm{nF}$，从E24系列中选择$R$，使阶跃响应过冲至多为$5\%$，并求$\omega_n$、$\zeta$、过冲、峰值时间以及$2\%$稳定时间。
::: solution
与[[#eq-second-order]]比较：$\omega_n^2 = 1/(LC)$，$2\zeta\omega_n = R/L$，所以

$$
\omega_n = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{10^{-2}\times10^{-7}}} = 31\,623\,\mathrm{rad/s}\ (5.03\,\mathrm{kHz}),\qquad \zeta = \frac{R}{2}\sqrt{\frac{C}{L}} .
$$

$5\%$的过冲意味着$e^{-\pi\zeta/\sqrt{1 - \zeta^2}} = 0.05$；解得$\zeta = \dfrac{-\ln0.05}{\sqrt{\pi^2 + \ln^20.05}} = 0.690$。由于过冲随$\zeta$增大而减小，我们需要$\zeta \ge 0.690$，即$R \ge 2\zeta\sqrt{L/C} = 2\times0.690\times316.2\,\Omega = 436\,\Omega$。下一个E24值为$470\,\Omega$。

取$R = 470\,\Omega$：$\zeta = 235\times\sqrt{10^{-5}} = 0.743$，过冲为$e^{-\pi\cdot0.743/0.669} = 3.1\%$。阻尼振荡频率为$\omega_d = \omega_n\sqrt{1 - 0.552} = 21\,170\,\mathrm{rad/s}$，所以峰值出现在$t_p = \pi/\omega_d = 0.148\,\mathrm{ms}$，$2\%$稳定时间约为$4/(\zeta\omega_n) = 0.170\,\mathrm{ms}$。（选$430\,\Omega$会给出$\zeta = 0.680$和$5.4\%$的过冲，恰好超出技术要求。）记住，电源内阻要加到$R$上。
:::
:::

::: quiz
两个稳定系统的主导极点对分别位于$s = -1 \pm 10j$与$s = -5 \pm 5j$。哪个陈述是正确的？
- [ ] 第一个稳定得更快，因为其极点的模更大
- [x] 第二个稳定得更快，过冲也更小
- [ ] 二者稳定得一样快，因为它们的$\omega_n$相同
- [ ] 第一个过冲更小，因为其极点更靠近实轴
::: solution
稳定速度由实部决定：第一个的包络按$e^{-1\cdot t}$衰减，第二个按$e^{-5t}$衰减，所以第二个稳定得快约五倍。过冲由角度决定：第一对的$\zeta = 1/\sqrt{101} \approx 0.10$（过冲约$73\%$），第二对的$\zeta = 0.707$（约$4\%$）。它们的自然频率$10.05$与$7.07$也不同。
:::
:::

::: warning 极点描述的是系统，而不是电路的初始状态
极点来自系统自身的动态；对每个输入它们都相同。响应中各指数项的**幅度**取决于输入和初始条件，如果某个极点的留数为零，它甚至可能在某个特定响应中“不可见”。反过来，在$H(s)$中被零点抵消的极点并不会从物理系统中消失：被零点抵消的不稳定极点仍然会使内部信号增长、使硬件饱和。永远不要用零点抵消极点的办法来“修复”一个不稳定的被控对象。
:::

### 反馈

对LTI方框，[[signals-systems/systems]]中的静态反馈公式可以立即推广：设前向系统为$G(s)$，反馈为$F(s)$，则$Y = G(X - FY)$，所以闭环系统函数为

$$
H(s) = \frac{G(s)}{1 + G(s)F(s)} .
$$ {#eq-closed-loop}

闭环极点是$1 + G(s)F(s) = 0$的根；反馈会移动极点，这就是它能使不稳定的被控对象稳定、也能使稳定的被控对象不稳定的原因。

::: example 选择环路增益 {#ex-feedback}
一台传递函数为$G_0(s) = 1/(s(s + 1))$（归一化单位）的电机，置于带增益为$K$的比例控制器的单位反馈回路中，所以$G = KG_0$，$F = 1$。求闭环系统函数、使系统稳定的$K$的范围，以及使$\zeta = 0.5$的$K$。
::: solution
由[[#eq-closed-loop]]，$H(s) = \dfrac{K/(s(s+1))}{1 + K/(s(s+1))} = \dfrac{K}{s^2 + s + K}$。这就是$\omega_n = \sqrt K$、$2\zeta\omega_n = 1$的[[#eq-second-order]]，所以$\zeta = 1/(2\sqrt K)$。系数全为正的二次多项式的两个根都在左半平面，所以对每个$K > 0$回路都是稳定的。要$\zeta = 0.5$，需$\sqrt K = 1$，$K = 1$，得$\omega_n = 1$，过冲为$e^{-\pi\cdot0.5/0.866} = 16.3\%$。更大的$K$加快响应（$\omega_n$增大），但减小阻尼：这是[[control-systems]]中的基本权衡。
:::
:::

## 单边拉普拉斯变换 {#sec-unilateral}

系统通常在$t = 0$时接通，且带有一些储能，我们想要的是$t > 0$时的响应。初始松弛下的双边变换无法表示初始条件；**单边拉普拉斯变换**

$$
\mathcal X(s) = \int_{0^-}^{\infty}x(t)\,e^{-st}\,\dd t
$$ {#eq-unilateral}

则可以。它忽略$t < 0$（所以其收敛域总是右半平面，无需说明），包含$t = 0$处的任何冲激，并具有微分性质

$$
\frac{\dd x}{\dd t} \;\leftrightarrow\; s\mathcal X(s) - x(0^-),\qquad \frac{\dd^2x}{\dd t^2} \;\leftrightarrow\; s^2\mathcal X(s) - sx(0^-) - x'(0^-),
$$ {#eq-unilateral-diff}

这由分部积分得到。于是对微分方程做变换就给出**零状态响应**（仅由输入经$H(s)$产生）加上**零输入响应**（仅由初始条件产生），这正是[[circuits-2/laplace-circuit-analysis]]中的方法，在那里电容的初始电压与电感的初始电流成为$s$域电路中的电源。对$t < 0$时为零的信号，两种变换一致。

::: application 实际中的稳定裕度
运放的数据手册会给出一个“相位裕度”，通常为$45^\circ$到$70^\circ$，指的是放大器在单位增益下使用时形成的反馈回路。它度量闭环极点离虚轴有多远：相位裕度约为$60^\circ$的主导极点对大致对应于$\zeta \approx 0.6$，即阻尼良好的阶跃响应。容性负载给回路增加一个极点，减小裕度，把闭环极点推向虚轴，表现为阶跃响应中的过冲和振铃；若极点越过虚轴进入右半平面，则表现为彻底的振荡。这些陈述中的每一条都是关于$s$平面中极点位置的陈述。
:::

## 后续内容

拉普拉斯变换是[[control-systems]]的母语，在那里根轨迹法、伯德图法和奈奎斯特法研究的都是反馈如何移动[[#eq-closed-loop]]的极点；它也是[[circuits-2/filters]]与[[electronics-2]]中模拟滤波器设计的母语。它的离散时间对应物是[[signals-systems/z-transform]]，在那里虚轴变成单位圆，稳定性条件变成“所有极点都在单位圆内”；[[dsp]]中的双线性变换把一个平面映射到另一个平面，从而把模拟滤波器设计转换为数字滤波器设计。

::: history
皮埃尔-西蒙·拉普拉斯（Pierre-Simon Laplace）在他的《概率的解析理论》（*Théorie analytique des probabilités*，1812）中把形如$\int e^{-st}f(t)\,\dd t$的积分用作生成函数，而欧拉（Euler）更早时已用过类似的积分。奥利弗·亥维赛（Oliver Heaviside）在19世纪80至90年代的运算微积分把$p = \dd/\dd t$当作代数量来求解电路方程，取得了惊人的成功，却几乎没有理论依据。大约在1916—1926年间，托马斯·布罗米奇（Thomas Bromwich）与约翰·卡森（John Carson）证明亥维赛的方法可以建立在拉普拉斯型围道积分的基础上，而古斯塔夫·德奇（Gustav Doetsch）的教科书（自1937年起）确立了拉普拉斯变换作为工程数学标准工具的地位。系统设计中的零极点与$s$平面观点，是在20世纪30至40年代于贝尔实验室和麻省理工学院辐射实验室中形成的。
:::

::: summary
- $X(s) = \int x(t)e^{-st}\,\dd t$须连同其收敛域一起定义，收敛域是一个竖直带或半平面；不同的信号可以具有相同的$X(s)$而收敛域不同。
- 右边信号的收敛域位于所有极点右侧，左边信号的位于左侧，双边信号的位于两极点之间的带内；有限持续时间信号处处收敛。
- 在部分分式求逆中，收敛域左侧的极点给出右边项，收敛域右侧的极点给出左边项。
- LTI系统稳定，当且仅当$H(s)$的收敛域包含$j\omega$轴；因果有理系统稳定，当且仅当所有极点满足$\operatorname{Re}s < 0$。
- 频率响应是虚轴上的$H(s)$；其幅度是到零点与到极点的距离之比，所以靠近虚轴的极点产生峰值，位于虚轴上的零点产生零值。
- 二阶系统：$\omega_n$决定速度，$\zeta$决定过冲$e^{-\pi\zeta/\sqrt{1-\zeta^2}}$与谐振；$\zeta \approx 0.7$是常用的设计目标。
- 反馈给出$G/(1 + GF)$并移动极点；单边变换通过$sX - x(0^-)$引入初始条件。
:::

## 习题

::: exercise 变换及其收敛域 {level=1}
求$x(t) = e^{3t}u(t)$与$x(t) = e^{-3\lvert t\rvert}$的拉普拉斯变换及收敛域。哪一个有傅里叶变换？
::: solution
$e^{3t}u(t) \leftrightarrow 1/(s - 3)$，$\operatorname{Re}s > 3$：没有傅里叶变换。$e^{-3\lvert t\rvert} = e^{-3t}u(t) + e^{3t}u(-t) \leftrightarrow \frac{1}{s + 3} - \frac{1}{s - 3} = \frac{-6}{s^2 - 9}$，收敛域为$-3 < \operatorname{Re}s < 3$，它包含$j\omega$轴；其傅里叶变换为$6/(9 + \omega^2)$。
:::
:::

::: exercise 稳定与否 {level=1}
某因果LTI系统的$H(s) = \dfrac{s - 2}{s^2 + 4s + 13}$。求其极点与零点，并判断它是否稳定。
::: solution
极点：$s = -2 \pm 3j$（由$(s + 2)^2 + 9$）；零点：$s = 2$。系统因果且两个极点都在左半平面：稳定。右半平面零点使它成为非最小相位系统，但不影响稳定性。
:::
:::

::: exercise 直流增益与终值 {level=1 check="0.75"}
某稳定系统的$H(s) = \dfrac{3(s + 1)}{(s + 2)^2}$。其单位阶跃响应的终值是多少？
::: solution
由终值定理，阶跃响应趋于$H(0) = 3/4 = 0.75$。
:::
:::

::: exercise 收敛域为带状时的反变换 {level=2}
若$X(s) = \dfrac{s + 4}{(s + 1)(s - 2)}$，收敛域为$-1 < \operatorname{Re}s < 2$，求$x(t)$。对应的系统稳定吗？因果吗？
::: solution
部分分式：在$s = -1$处，$(3)/(-3) = -1$；在$s = 2$处，$6/3 = 2$。所以$X = \frac{-1}{s + 1} + \frac{2}{s - 2}$。位于$-1$的极点在收敛域左侧：$-e^{-t}u(t)$。位于$2$的极点在收敛域右侧：$-2e^{2t}u(-t)$。所以$x(t) = -e^{-t}u(t) - 2e^{2t}u(-t)$。作为冲激响应：稳定（收敛域包含$j\omega$轴，两项都在远离$t = 0$时衰减），非因果。
:::
:::

::: exercise 由极点位置求过冲 {level=2 check="exp(-pi*0.6/0.8)"}
某系统的主导极点对位于$s = -3 \pm 4j$。求$\omega_n$、$\zeta$以及其阶跃响应的相对过冲。
::: solution
$\omega_n = \lvert-3 + 4j\rvert = 5$，$\zeta = 3/5 = 0.6$，$\sqrt{1 - \zeta^2} = 0.8$。过冲为$e^{-\pi\cdot0.6/0.8} = e^{-2.356} = 0.0948$，约$9.5\%$。峰值出现在$t_p = \pi/4 = 0.785$个时间单位处。
:::
:::

::: exercise 由一对零点形成的陷波 {level=2}
画出$H(s) = \dfrac{s^2 + 1}{s^2 + 0.2s + 1}$的零极点图，并用[[#eq-geometric]]描述$\lvert H(j\omega)\rvert$。$\lvert H\rvert$在$\omega = 0$、$\omega = 1$与$\omega \to \infty$时各为多少？
::: solution
零点在$\pm j$（位于虚轴上）；极点在$-0.1 \pm j\sqrt{0.99} \approx -0.1 \pm 0.995j$，紧挨在零点左侧。在远离$\pm j$处，极点向量与零点向量长度几乎相等，所以$\lvert H\rvert \approx 1$：$\lvert H(0)\rvert = 1$，且当$\omega \to \infty$时$\lvert H\rvert \to 1$。在$\omega = 1$处零点向量长度为$0$：$\lvert H(j1)\rvert = 0$。这是一个陷波滤波器；极点越靠近零点，陷波越窄（其$3\,\mathrm{dB}$宽度为$0.2\,\mathrm{rad/s}$，是极点到虚轴距离的两倍）。
:::
:::

::: exercise 用单边变换处理初始条件 {level=2}
用单边变换求解$y' + 2y = 4u(t)$，$y(0^-) = 1$，并指出零输入部分与零状态部分。
::: solution
$s\mathcal Y - 1 + 2\mathcal Y = 4/s$，所以$\mathcal Y = \frac{1}{s + 2} + \frac{4}{s(s + 2)} = \frac{1}{s + 2} + \frac{2}{s} - \frac{2}{s + 2}$。因此当$t \ge 0$时$y(t) = e^{-2t} + 2(1 - e^{-2t}) = 2 - e^{-2t}$。零输入部分为$e^{-2t}$（来自$y(0^-) = 1$）；零状态部分为$2(1 - e^{-2t})$（来自$y(0^-) = 0$时的输入）。检验：$y(0) = 1$，$y(\infty) = 2$。
:::
:::

::: exercise 镇定不稳定的被控对象 {level=3}
某磁悬浮系统的模型为$G_0(s) = \dfrac{1}{s^2 - 4}$（极点在$\pm2$）。(a) 证明比例反馈$F = 1$、$G = KG_0$对任何实数$K$都不能使它稳定。(b) 证明单位反馈下的比例–微分控制器$G = (K + K_ds)G_0$可以，并选择$K$与$K_d$，把闭环极点放在$s = -4 \pm 4j$。
::: hint
把闭环分母$1 + GF = 0$写成多项式，并与$(s + 4)^2 + 16$比较。
:::
::: solution
(a) 闭环分母为$s^2 - 4 + K$。其根为$\pm\sqrt{4 - K}$：当$K < 4$时有一个根为正；当$K > 4$时两个根都在虚轴上（$\pm j\sqrt{K - 4}$），至多是临界稳定（无阻尼振荡）。没有一次项来提供阻尼，所以没有哪个$K$能使两个根都位于开左半平面。

(b) 分母变为$s^2 + K_ds + (K - 4)$。所需的分母为$(s + 4)^2 + 16 = s^2 + 8s + 32$。比较系数：$K_d = 8$，$K - 4 = 32$，所以$K = 36$。微分项提供了被控对象所缺少的阻尼；所得闭环的$\omega_n = \sqrt{32} = 5.66$，$\zeta = 8/(2\times5.66) = 0.707$。（位于$s = -K/K_d = -4.5$的控制器零点也影响响应，在仅由极点对决定的$4.3\%$之外又增加一些过冲。）
:::
:::

::: exercise 二阶系统的谐振峰 {level=3}
证明当$0 < \zeta < 1/\sqrt2$时，[[#eq-second-order]]的幅度$\lvert H(j\omega)\rvert$在$\omega_r = \omega_n\sqrt{1 - 2\zeta^2}$处取最大值$\dfrac{1}{2\zeta\sqrt{1 - \zeta^2}}$，并对$\zeta = 0.2$求出其值。为什么当$\zeta \ge 1/\sqrt2$时没有峰值？
::: hint
令$u = (\omega/\omega_n)^2$，求$D(u) = (1 - u)^2 + 4\zeta^2u$的最小值。
:::
::: solution
$\lvert H\rvert^{-2} = (1 - u)^2 + 4\zeta^2u$，其中$u = \omega^2/\omega_n^2$。其导数$-2(1 - u) + 4\zeta^2$在$u = 1 - 2\zeta^2$处为零，这只在$\zeta < 1/\sqrt2$时为正。在该处$D = 4\zeta^4 + 4\zeta^2(1 - 2\zeta^2) = 4\zeta^2(1 - \zeta^2)$，所以峰值为$1/(2\zeta\sqrt{1 - \zeta^2})$。对$\zeta = 0.2$：$1/(0.4\times0.9798) = 2.55$，即$+8.1\,\mathrm{dB}$，位于$\omega_r = 0.959\,\omega_n$。当$\zeta \ge 1/\sqrt2$时，$D$在$u \ge 0$上的最小值在$u = 0$处，所以$\lvert H\rvert$单调递减；$\zeta = 1/\sqrt2$是最大平坦（二阶巴特沃斯）的情形。
:::
:::
