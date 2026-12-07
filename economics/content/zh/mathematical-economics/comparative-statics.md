政府推出了一项工资补贴。就业会增加吗？增加多少？征收了一项关税。国内价格会上升关税的全部数额，还是上升得更少？一次石油冲击提高了一家企业的能源成本。它会削减产量吗？即使在重新优化之后，它的利润又会怎样？

这些都是**比较静态**问题：当一个参数变动时，均衡或最优解如何移动？原材料已经在手——均衡是一个函数的根，最优解是拉格朗日函数的临界点——额外需要的数学是**隐函数定理**，它对这些条件求导，以及**包络定理**，它说参数对**最大化后**目标函数的一阶效应就是直接效应，即保持选择变量不变时的效应。本章发展这两者，并以税收、竞争性企业与家庭作为主要例子。

## 均衡作为隐函数

均衡条件$F(x, \theta) = 0$把内生变量$x$定义为参数$\theta$的函数，前提是该条件能对$x$“求解”。线性市场可以用闭式求解；大多数模型则不行。对恒等式$F\bigl(x^*(\theta), \theta\bigr) = 0$求导仍然能给出$dx^*/d\theta$。

::: theorem 隐函数定理（一元） {#thm-ift}
设$F(x, \theta)$在$(x_0, \theta_0)$的某个邻域内为$C^1$，$F(x_0, \theta_0) = 0$且$F_x(x_0, \theta_0) \neq 0$。那么存在$\theta_0$的邻域与$x_0$的邻域，以及定义在前者上的唯一$C^1$函数$x^*(\theta)$，使得$x^*(\theta_0) = x_0$，$F\bigl(x^*(\theta), \theta\bigr) = 0$，并且

$$
\frac{\dd x^*}{\dd \theta} = -\frac{F_\theta}{F_x}\Big|_{\bigl(x^*(\theta), \theta\bigr)}.
$$ {#eq-ift}
:::
::: proof 概要
这就是把第二个变量当作参数的[[mathematical-economics/functions-of-several-variables#prop-implicit]]。含多个方程与多个参数的完整表述见[数学图谱](/a/maths/lesson.php?c=multivariable&l=partial-derivatives&lang=zh)和de la Fuente（2000，第5章）：需要雅可比矩阵$D_x F$可逆，此时$D_\theta x^* = -\bigl(D_x F\bigr)^{-1} D_\theta F$。
:::

$F_x \neq 0$的经济内容是一个**正则性**条件：均衡在局部是唯一的，并且对参数作出平滑的响应。如果$F_x = 0$，图景通常是一个折叠——两个均衡相撞后消失，如某些多重均衡的宏观模型中那样——导数意义上的比较静态就失效了。

::: example 线性市场中的税收 {#ex-tax-ift}
反需求$p = a - b q$与反供给$p = c + t + d q$，其中$t$是对卖方征收的从量税。均衡数量满足$F(q, t) := a - bq - (c+t+dq) = 0$。由[[#eq-ift]]计算$dq^*/dt$，并与闭式解比较。
::: solution
$F_q = -b-d$，$F_t = -1$，所以$dq^*/dt = -(-1)/(-b-d) = -1/(b+d) < 0$。对闭式解$q^* = (a-c-t)/(b+d)$求导得到同样的结果。于是买方价格$p_b = a - b q^*$满足$dp_b/dt = -b\, dq^*/dt = b/(b+d) \in (0,1)$：价格上升，但上升幅度小于税额，与[[mathematical-economics/functions-and-models#ex-linear-market]]一致。
:::
:::

::: example 一个非线性市场 {#ex-nonlinear-cs}
需求为$q = A p^{-\eta}$，供给为$q = B p^{\gamma}$，其中$\eta, \gamma > 0$。求$d\ln p^*/d\ln A$，即均衡价格对需求移动因子的弹性。
::: solution
均衡：$A p^{-\eta} = B p^{\gamma}$，所以$p^{\eta+\gamma} = A/B$，$p^* = (A/B)^{1/(\eta+\gamma)}$。于是$d\ln p^*/d\ln A = 1/(\eta+\gamma)$。由隐函数定理：$F(p, A) = A p^{-\eta} - B p^{\gamma} = 0$，$F_p = -\eta A p^{-\eta-1} - \gamma B p^{\gamma-1}$，$F_A = p^{-\eta}$，所以

$$
\frac{\dd p^*}{\dd A} = -\frac{p^{-\eta}}{-\eta A p^{-\eta-1} - \gamma B p^{\gamma-1}} = \frac{p}{\eta A + \gamma B p^{\eta+\gamma}}.
$$

在均衡处$B p^{\eta+\gamma} = A$，所以分母为$(\eta+\gamma)A$，$dp^*/dA = p^*/\bigl(A(\eta+\gamma)\bigr)$，因此$d\ln p^*/d\ln A = 1/(\eta+\gamma)$，两者一致。市场任一方越富有弹性，需求冲击对价格的影响就越小。
:::
:::

::: widget plot
f: a - 2*x; 4 + t + x
x: 0, 20
y: 0, 42
sliders: a=40:24:48:1; t=0:0:12:0.5
labels: \text{需求}; \text{含税供给}
caption: 把$t$向上滑：供给曲线随税额一比一地上移，均衡数量下降，买方价格上升$t$的$b/(b+d) = 2/3$。把$a$向上滑：需求冲击使价格与数量都上升。这些斜率就是[[#ex-tax-ift]]中的比较静态导数。
:::

## 最优解的比较静态

当$x^*(\theta)$最大化$f(x, \theta)$时，一阶条件$f_x\bigl(x^*(\theta), \theta\bigr) = 0$就是前一类均衡条件。对它求导，就得到**选择**对参数的响应。

::: proposition 无约束极大值的移动 {#prop-opt-cs}
设$f(x, \theta)$为$C^2$，并设$x^*(\theta)$是满足$f_{xx}\bigl(x^*,\theta\bigr) < 0$的内点极大值点。那么

$$
\frac{\dd x^*}{\dd \theta} = -\frac{f_{x\theta}}{f_{xx}}.
$$ {#eq-opt-cs}

选择$x^*$与边际收益的移动$f_{x\theta}$同方向变动，因为在极大值处$f_{xx} < 0$。
:::
::: proof
把$f_x\bigl(x^*(\theta),\theta\bigr) = 0$对$\theta$求导：$f_{xx} x^{*\prime} + f_{x\theta} = 0$，然后求解。二阶条件$f_{xx} < 0$给出符号。
:::

这就是一维情形下萨缪尔森的**对应原理**：使$x^*$成为极大值点的同一个二阶条件，也确定了比较静态的符号。

::: example 竞争性企业 {#ex-firm-cs}
一家竞争性企业的$C(q)$严格凸，面对价格$p$。于是[[#prop-opt-cs]]中的$x^*$是产量，$\theta$是$p$，$f = p q - C(q)$。计算$dq^*/dp$。
::: solution
$f_q = p - C'(q)$，$f_{qq} = -C''(q) < 0$，$f_{qp} = 1$。所以$dq^*/dp = 1/C''(q) > 0$：供给向上倾斜，其斜率等于边际成本斜率的倒数。这就是竞争性企业的供给曲线。
:::
:::

在有多个选择变量时，同样的恒等式写作$Hf \, \dd\mathbf{x}^* + f_{\mathbf{x}\theta}\, \dd\theta = \mathbf{0}$，所以$\dd\mathbf{x}^*/\dd\theta = -(Hf)^{-1} f_{\mathbf{x}\theta}$。黑塞矩阵的负定性——我们为了极大值本来就需要它——使$-(Hf)^{-1}$正定，从而确定了自身效应的符号：一种投入的价格上升会减少对该投入的需求。

::: intuition 为什么间接效应会消失
在极大值处，目标函数对选择而言是平的：$f_x = 0$。因此，强制$x$作一个小的移动，在一阶意义上不付出任何代价。当一个参数变动时，家庭或企业**确实**会移动$x$，但这种移动在局部是沿着一条平坦山脊的行走，在一阶意义上不会改变$v$。只有直接的偏效应$f_\theta$保留下来。这就是为什么一笔小额税$t$使企业损失$q^* t$的利润，尽管企业也会削减产量：削减产量带来的宽慰是二阶的。
:::

::: warning 全导数与偏导数
导数$dx^*/d\theta$是一个**全**导数：随着$\theta$变动，$x$也跟着变动。偏导数$f_\theta$保持$x$不变。混淆两者正是包络定理所要防止——并加以利用——的错误。
:::

## 包络定理

最大值函数$v(\theta) = f\bigl(x^*(\theta), \theta\bigr)$既直接依赖于$\theta$，也通过$x^*$依赖于$\theta$。间接效应会消失。

::: theorem 包络定理（无约束） {#thm-envelope}
设$v(\theta) = \max_x f(x, \theta) = f\bigl(x^*(\theta), \theta\bigr)$，其中$x^*$是内点的$C^1$极大值点。那么

$$
v'(\theta) = f_\theta\bigl(x^*(\theta), \theta\bigr).
$$ {#eq-envelope}

最大化后的目标函数对参数的导数，就是目标函数在最优点处取值的偏导数——就好像选择没有作出响应一样。
:::
::: proof
$v'(\theta) = f_x x^{*\prime} + f_\theta$。在内点极大值处$f_x = 0$，所以第一项消失。
:::

约束版本是把同样的论证应用于拉格朗日函数：在最优点处$v'(\theta) = \mathcal{L}_\theta$，[[mathematical-economics/constrained-optimisation#thm-shadow]]正是这样证明的（$c$只通过$\lambda(c-g)$进入$\mathcal{L}$，所以$\mathcal{L}_c = \lambda$）。

::: example 利润与价格 {#ex-hotelling}
对于[[#ex-firm-cs]]中的竞争性企业，最大化后的利润为$\pi^*(p) = p q^*(p) - C\bigl(q^*(p)\bigr)$。由[[#eq-envelope]]，$\pi^{*\prime}(p) = q^*(p)$（$pq - C$对$p$的偏导数是$q$）。这就是**霍特林引理**：供给函数是利润函数的导数。一个离散验证：如果$C(q) = q^2/2$，那么$q^* = p$，$\pi^* = p^2/2$，其导数为$p = q^*$。
:::

::: example 罗伊恒等式概述 {#ex-roy}
一个家庭在约束$\mathbf{p}\cdot\mathbf{x} = m$下最大化$u(\mathbf{x})$。间接效用为$v(\mathbf{p}, m) = u\bigl(\mathbf{x}(\mathbf{p}, m)\bigr)$。拉格朗日函数为$u + \lambda(m - \mathbf{p}\cdot\mathbf{x})$，所以包络定理给出$v_m = \lambda$与$v_{p_i} = -\lambda x_i$。两式相除，$x_i(\mathbf{p}, m) = -v_{p_i}/v_m$：这就是**罗伊恒等式**，由间接效用还原出需求函数。完整的展开见[[microeconomics/consumer-choice]]。
:::

::: quiz
一家企业最大化$\pi(q, t) = (p-t)q - C(q)$，其中$t$是从量税。在最优点处，$d\pi^*/dt$等于
- [ ] $-q^* - (p-t-C') dq^*/dt$，即包含产量响应的全导数
- [x] $-q^*$，即$\pi$在最优点处对$t$的偏导数
- [ ] $0$，因为企业会重新优化
- [ ] $-C'(q^*)$
::: solution
由包络定理，产量响应项乘以$\pi_q = 0$而消失。剩下的偏导数是$-q^*$。重新优化对**产量**有影响，但对利润的一阶效应没有影响。（在二阶意义上，企业重新优化比不重新优化更好：这就是为什么$\pi^*$的二阶导数涉及$dq^*/dt$。）
:::
:::

::: widget plot
f: p*x - 0.5*x*x; p*p/2
x: 0, 12
y: 0, 55
sliders: p=6:2:10:0.2
labels: \text{该 } q \text{ 下的利润}; \text{最大化后的利润 } \pi^*(p)
caption: 对于$C = q^2/2$与价格$p$，作为$q$的函数的利润是抛物线，最大化后的利润是高度为$p^2/2$的水平线。滑动$p$：抛物线的峰顶随之移动，峰顶高度以速率$q^* = p$上升，这就是霍特林引理。抛物线本身在每个$q$处移动$q\,\Delta p$；在原来的最优点处，这就是全部的一阶变化。
:::

## 多个参数与多个方程

一般的比较静态公式是矩阵代数。如果$\mathbf{F}(\mathbf{x}, \boldsymbol\theta) = \mathbf{0}$由关于$n$个内生变量的$n$个方程组成，且$D_x \mathbf{F}$可逆，那么

$$
D_\theta \mathbf{x}^* = -\bigl(D_x \mathbf{F}\bigr)^{-1} D_\theta \mathbf{F}.
$$ {#eq-ift-n}

对于最优解，$D_x \mathbf{F}$是黑塞矩阵（有约束时是加边黑塞矩阵）。于是克莱姆法则把每个$dx_i^*/d\theta_j$表示为行列式之比，这正是在消费者理论中确定替代效应符号的方式：自身替代矩阵是半负定的，因为约束极大值的加边黑塞矩阵具有确定的符号模式。这一论证是[[microeconomics/slutsky-and-welfare]]的内容；其线性代数就是[[#eq-ift-n]]加上[[mathematical-economics/matrices-and-linear-models#prop-leading-minors]]。

::: remark 定性比较静态
有时仅凭二阶条件无法确定$dx^*/d\theta$的符号。此时模型并不回答这个问题，诚实的报告是：该效应不确定。增加一个假设（总替代、正常品、小的收入效应）是对$F$的一种限制，而不是隐函数定理的性质。萨缪尔森的对应原理——由调整过程的稳定性推断比较静态的符号——是增加这种限制的一种方式；它不是静态学的定理，我们将在下一章回到它。
:::

当多个参数同时变动时，均衡的全微分为$D_x F\, \dd\mathbf{x}^* + D_\theta F\, \dd\boldsymbol\theta = \mathbf{0}$。由于系统已被线性化，叠加原理成立：在一阶意义上，两项税的效应是每项税效应之和。大的变化需要闭式解，或者用有限差分重新求解$F(x,\theta)=0$。导数是一个局部的答案；50%的关税并不是一个小的$\dd\theta$。

**勒夏特列原理**——萨缪尔森把它引入经济学时的形式——是比较静态的一种精细化：当施加一个额外约束时，选择对参数的响应（按绝对值）更小。在资本固定的短期中，劳动需求比资本可以调整的长期中更缺乏弹性。形式上，如果$x^*(\theta)$在$z$不受约束时最大化$f(x,z,\theta)$，而$x^{**}(\theta)$在$z$保持于原最优值时最大化它，那么在凹性下$\abs{dx^*/d\theta} \ge \abs{dx^{**}/d\theta}$。包络定理是引擎：额外的调整余地只会有所帮助，所以当$z$自由时，值函数在$\theta$上“更凸”，因而它的导数（由霍特林引理，就是选择）更陡。

并非每一个比较静态都是最优解的导数。博弈的均衡，或带外部性的市场的均衡，不一定是某个单一函数的临界点，此时就没有包络定理，也没有对应原理来确定雅可比矩阵的符号。人们照样利用[[#eq-ift-n]]对均衡条件求导，并在雅可比矩阵给不出符号时报告符号不确定。增加一个稳定性假设——即瓦尔拉斯摸索过程$\dot p = D(p)-S(p)$收敛——可以确定$D_p - S_p < 0$的符号，从而确定税收归宿的符号，这就是全局意义上的萨缪尔森对应原理。它是关于调整的一个额外假设，而不是静态学的定理。

## 由此通向何处

罗伊恒等式、谢泼德引理、霍特林引理与斯勒茨基方程都是包络结果。它们是[[microeconomics]]的工作工具。在[[public-economics]]中，包络定理是无需重新求解家庭问题就能计算公共资金边际成本的方法。在[[economic-growth]]中，把包络定理应用于贝尔曼方程就得到欧拉方程。下一章把时间引入图景：均衡条件变成差分方程或微分方程，“稳定性”有了含义。

隐函数定理给出的局部唯一性并不是全局唯一性。一个市场可以有三个均衡，每个都是正则的，而一个参数既可以移动均衡的位置，也可以改变均衡的**个数**。在一个均衡处的比较静态对其他均衡保持沉默，对均衡在折叠处消失时的跳跃也保持沉默。在有多重均衡的模型中报告一项税的“那个”效应，需要一个选择规则（稳定性、历史、太阳黑子），而导数本身并不提供这样的规则。

经验比较静态是从数据中估计出来的导数。双重差分、控制其他变量后数量对税收的回归、围绕价格上限变化的事件研究——每一种都是试图在不写出$F$的情况下度量$dx^*/d\theta$。本章的理论说明了该导数在给定模型中**是**什么，因而它应当具有什么符号，以及它应当等于哪些其他导数（霍特林、罗伊、斯勒茨基对称性）。当估计值与模型的预测不一致时，要么模型是错的，要么估计值并不是模型所说的那个导数（是偏效应而不是总效应，是短期而不是长期，是补偿的而不是非补偿的）。比较静态正是表述这种分歧的词汇。

::: history
**1937年，约翰·希克斯（John Hicks）。**《自由竞争体制下的价值的数学理论》（*Théorie mathématique de la valeur en régime de libre concurrence*）以及《价值与资本》（*Value and Capital*，1939）使比较静态——均衡的位移——成为一种方法，并引入了确定替代效应符号的补偿需求曲线。

**1947年，保罗·萨缪尔森（Paul Samuelson）。**《经济分析基础》（*Foundations of Economic Analysis*）陈述了对应原理，并把包络定理（当时还没有这个现代名称）当作霍特林引理以及最大值函数各种性质的来源。

**1974年，尤金·西尔伯伯格（Eugene Silberberg）。**《经济学中比较静态方法论的修正》（“A revision of comparative statics methodology in economics”，《经济理论杂志》（*Journal of Economic Theory*））把包络定理置于研究生比较静态教学的中心，Silberberg与Suen（2001）沿用了这一组织方式。
:::

::: summary
- 满足$F_x \neq 0$的均衡$F(x,\theta) = 0$定义了一个$C^1$函数$x^*(\theta)$，且$x^{*\prime} = -F_\theta/F_x$（**隐函数定理**）。
- 在无约束极大值处，$dx^*/d\theta = -f_{x\theta}/f_{xx}$。二阶条件确定响应的符号：边际收益上升会提高选择。
- **包络定理**说在最优点处$v'(\theta) = f_\theta$：经由$x^*$的间接效应在一阶意义上为零。霍特林引理、罗伊恒等式与影子价格定理都是它的实例。
- 在有多个方程时，$D_\theta x^* = -(D_x F)^{-1} D_\theta F$。确定结果的符号要用到黑塞矩阵或加边黑塞矩阵的定性。
:::

## 习题

::: exercise 线性税 {level=1 check="-0.5"}
在市场$p = 30 - q$、$p = 6 + q + t$中，计算$dq^*/dt$。（以小数形式输入$dq^*/dt$，例如`-0.5`。）
::: solution
$F(q,t) = 30 - q - (6 + q + t) = 24 - 2q - t$。于是$F_q = -2$，$F_t = -1$，所以$dq^*/dt = -(-1)/(-2) = -1/2$。闭式解：$q^* = (24-t)/2$，导数相同。
:::
:::

::: exercise 竞争性供给的斜率 {level=1}
成本为$C(q) = 2q + \tfrac12 q^2$。一家竞争性企业面对价格$p$。求$q^*(p)$与$dq^*/dp$，并验证[[#eq-opt-cs]]。
::: solution
$MC = 2 + q$，所以对$p \ge 2$有$q^* = p-2$（否则$q^* = 0$）。于是$dq^*/dp = 1$。由[[#eq-opt-cs]]，$f = pq - 2q - q^2/2$，$f_{qq} = -1$，$f_{qp} = 1$，所以$-f_{qp}/f_{qq} = 1$。
:::
:::

::: exercise 手算霍特林引理 {level=1}
对于上一题中的企业，计算$p \ge 2$时最大化后的利润$\pi^*(p)$并对其求导。与$q^*(p)$比较。
::: solution
$\pi^*(p) = p(p-2) - 2(p-2) - \tfrac12 (p-2)^2 = (p-2)\bigl(p-2 - \tfrac12(p-2)\bigr) = \tfrac12 (p-2)^2$。于是$\pi^{*\prime}(p) = p-2 = q^*(p)$，这就是霍特林引理。
:::
:::

::: exercise 等弹性情形下的税收 {level=2}
需求$q = 100/p$，供给$q = 2p$。对卖方征收的从量税$t$把供给替换为$q = 2(p_s) = 2(p_b - t)$，其中$p_b$是买方价格。利用$F(p_b, t) = 100/p_b - 2(p_b - t) = 0$，计算$t = 0$处的$dp_b/dt$。
::: solution
在$t = 0$时，$100/p = 2p$，$p^* = \sqrt{50} = 5\sqrt{2} \approx 7.071$。现在$F_p = -100/p^2 - 2$，$F_t = 2$，所以$dp_b/dt = -2 / (-100/p^2 - 2) = 2 / (2 + 100/p^2)$。在$t = 0$时，$100/p^2 = 2$，所以$dp_b/dt = 2/(2+2) = 1/2$。买方承担一笔小额税的一半；另一半落在卖方身上。（弹性为$-1$的等弹性需求与弹性为$1$的线性供给，在原均衡处平分税负。）
:::
:::

::: exercise 两投入的包络定理 {level=2}
一家企业有$\pi(K, L; p) = p K^{1/3} L^{1/3} - 4K - L$，即把[[mathematical-economics/unconstrained-optimisation#ex-two-inputs]]中的$20$换成变量$p$。在该例的最优点处，$p = 20$，$K^* = 500/27$，$L^* = 2000/27$。不重新求解一阶条件，用包络定理计算$\partial\pi^*/\partial p$。
::: solution
在$K,L$保持于最优值时，$\pi$对$p$的偏导数为$K^{1/3} L^{1/3} = (500/27)^{1/3}(2000/27)^{1/3} = 100/9$，正如该例中所计算的（那里$p F = 2000/9$，所以$F = 100/9$）。因此$d\pi^*/dp = 100/9 \approx 11.11$。这是两投入情形下的霍特林引理：利润对产品价格的导数就是产量。
:::
:::

::: exercise 确定自身价格效应的符号 {level=2}
一个家庭在约束$p x + y = m$（$y$的价格为1）下最大化$u(x,y) = \ln x + \ln y$。求$x^*(p,m)$与$\partial x^*/\partial p$。该效应为负吗？非正式地把它分解为替代效应与收入效应。
::: solution
$x^* = m/(2p)$，所以$\partial x^*/\partial p = -m/(2p^2) < 0$。替代效应：较高的$p$使$x$相对于$y$变贵，这减少$x$。收入效应：实际收入下降，而$x$是正常品，这进一步减少$x$。对于这种正常品，两种效应方向相同；吉芬商品需要收入效应占主导，而柯布-道格拉斯效用无法产生这种情况。
:::
:::

::: exercise 带约束的包络定理 {level=3}
设$v(a,m) = \max_{x,y} \bigl\{\, x^a y^{1-a} : p_x x + p_y y = m \,\bigr\}$，其中$0 < a < 1$。利用拉格朗日函数，用包络定理计算最优点处的$\partial v/\partial a$。用$\ln x^* - \ln y^*$解释结果。
::: hint
$a$进入目标函数，而不进入约束。包络导数为$\partial\mathcal{L}/\partial a = x^a y^{1-a} \ln(x/y)$。
:::
::: solution
$\mathcal{L} = x^a y^{1-a} + \lambda(m - p_x x - p_y y)$。于是$\mathcal{L}_a = x^a y^{1-a} \bigl(\ln x - \ln y\bigr) = v \ln(x/y)$。在柯布-道格拉斯最优点处，$p_x x = a m$，$p_y y = (1-a)m$，所以$x/y = \bigl(a/(1-a)\bigr)(p_y/p_x)$，$\partial v/\partial a = v \ln\bigl( \tfrac{a}{1-a} \tfrac{p_y}{p_x} \bigr)$。提高$a$会提高最大化后的效用，当且仅当$x^* > y^*$，即家庭原本就消费更多的、其指数正在上升的那种商品。（这是对偏好参数的导数，而不是一个政策杠杆。）
:::
:::

::: exercise 隐函数定理失效时 {level=3}
设$F(x, \theta) = x^2 - \theta$。对于$\theta > 0$有两个均衡$x = \pm\sqrt{\theta}$；在$\theta = 0$处它们相撞。计算$\theta = 0$处的$F_x$，并解释为什么[[#thm-ift]]不能给出一条经过$(0,0)$、并可延续到$\theta < 0$的$C^1$分支。勾画折叠在$(x,\theta)$平面中的样子。
::: solution
$F_x = 2x$，它在$(x,\theta) = (0,0)$处为零。假设$F_x \neq 0$不成立。对于$\theta > 0$存在两个实根；对于$\theta < 0$则一个都没有。在$(x,\theta)$平面中，轨迹$x^2 = \theta$是一条横躺的抛物线，在原点处有一个折叠。没有任何$C^1$函数$x^*(\theta)$能经过原点并在$\theta = 0$两侧都保持为实数。（对于$\theta > 0$，**可以**沿任一分支走下去，而每一支都有$dx/d\theta = 1/(2x) \to \infty$（当$x \to 0$时）：接近折叠时导数趋于无穷。）宏观经济学中的多重均衡模型常常在鞍结分岔处具有这种几何形状。
:::
:::
