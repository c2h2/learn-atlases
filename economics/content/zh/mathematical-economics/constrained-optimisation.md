一个家庭有12个货币单位，面对价格$(p_x, p_y) = (2, 1)$，并用$u(x,y) = \sqrt{xy}$对商品组合排序。它无法买到无约束的极乐点——由于越多越好，根本不存在这样的点——它的花费也不能超过12。问题是**在约束**$2x + y = 12$（以及$x,y \ge 0$）**下**最大化$u$。把$y = 12-2x$代入$u$，就把问题化为一元问题，而我们已经知道如何求解。**拉格朗日函数**无需代入就能求解同一个问题，并且产生一个有名字的数$\lambda$：约束的**影子价格**，即多一单位货币所能买到的额外效用。

本章用拉格朗日乘数处理等式约束，用库恩-塔克条件处理不等式约束。几何就是[[mathematical-economics/functions-of-several-variables]]中的几何：在内点最优处，目标函数的梯度平行于约束的梯度，所以无差异曲线与预算线相切。拉格朗日定理的完整证明见[数学图谱](/a/maths/lesson.php?c=multivariable&l=extrema&lang=zh)。

## 等式约束与拉格朗日函数

::: definition 拉格朗日函数 {#def-lagrangian}
为了在约束$g(\mathbf{x}) = c$下最大化$f(\mathbf{x})$，其中$f$和$g$在$\R^n$的某个开集上属于$C^1$类，构造**拉格朗日函数**

$$
\mathcal{L}(\mathbf{x}, \lambda) = f(\mathbf{x}) + \lambda \bigl(c - g(\mathbf{x})\bigr).
$$ {#eq-L}

约束问题的**临界点**是使$\nabla_{\mathbf{x}} \mathcal{L} = \mathbf{0}$且$\partial \mathcal{L}/\partial \lambda = 0$的一对$(\mathbf{x}^*, \lambda^*)$，即

$$
\nabla f(\mathbf{x}^*) = \lambda^* \nabla g(\mathbf{x}^*), \qquad g(\mathbf{x}^*) = c.
$$ {#eq-lagrange}
:::

第一个向量方程说两个梯度平行：不存在使$f$仍然增加的可行方向。第二个方程就是约束。乘数$\lambda^*$与$\mathbf{x}^*$一起被决定。

::: theorem 拉格朗日必要条件 {#thm-lagrange}
设$f$和$g$为$C^1$，并设$\mathbf{x}^*$是$f$在约束集$g(\mathbf{x}) = c$上的局部极大值点。如果$\nabla g(\mathbf{x}^*) \neq \mathbf{0}$（**约束规范**），那么存在$\lambda^*$使[[#eq-lagrange]]成立。
:::
::: proof 概要
由于$\nabla g(\mathbf{x}^*) \neq \mathbf{0}$，约束集在$\mathbf{x}^*$附近是一张超曲面；由隐函数定理可以把它参数化，从而化为一个含$n-1$个变量的无约束问题。链式法则于是表明，$\nabla f(\mathbf{x}^*)$与约束的每个切向量正交，因此平行于$\nabla g(\mathbf{x}^*)$。完整证明见[数学图谱](/a/maths/lesson.php?c=multivariable&l=extrema&lang=zh)。
:::

在两种商品、预算为$p_x x + p_y y = m$的情形下，[[#eq-lagrange]]写作$u_x = \lambda p_x$，$u_y = \lambda p_y$，再加上预算约束。两式相除，$u_x / u_y = p_x / p_y$：**MRS等于价格比**，这就是本科微观经济学中的相切条件。乘数为$\lambda = u_x / p_x = u_y / p_y$，即每单位货币的边际效用，在各商品之间相等。

::: example 一个柯布-道格拉斯家庭 {#ex-cd-lagrange}
在约束$2x + y = 12$、$x,y > 0$下最大化$u(x,y) = \sqrt{xy}$。
::: solution
$\mathcal{L} = \sqrt{xy} + \lambda (12 - 2x - y)$。一阶条件为
$$
\frac12 \sqrt{y/x} = 2\lambda, \qquad \frac12 \sqrt{x/y} = \lambda, \qquad 2x + y = 12.
$$
第一式除以第二式，$y/x = 2$，所以$y = 2x$。预算于是给出$2x + 2x = 12$，$x^* = 3$，$y^* = 6$。由第二式，$\lambda^* = \tfrac12 \sqrt{3/6} = \tfrac12 \cdot 1/\sqrt{2} = \sqrt{2}/4 \approx 0.3536$。效用为$\sqrt{18} = 3\sqrt{2} \approx 4.243$。把$y = 12-2x$代入$u$并最大化$h(x) = \sqrt{x(12-2x)}$也得到同一点：$h'(x) = 0$在$x = 3$处成立。
:::
:::

::: widget contour
f: sqrt(x*y)
x: 0.2, 8
y: 0.2, 14
levels: 12
gradient: true
constraint: 2*x + y - 12
point: 3, 6
caption: $\sqrt{xy}$的无差异曲线与预算$2x+y=12$。在$(3,6)$处两个梯度共线：$\nabla u = \bigl(\sqrt{2}/2,\, \sqrt{2}/4\bigr)$，$\nabla g = (2,1)$，且对$\lambda = \sqrt{2}/4$有$\nabla u = \lambda \nabla g$。沿预算线拖动该点，观察无差异曲线与预算线相交——只有在这个切点处例外。
:::

约束极大值的二阶条件涉及$\mathcal{L}$的**加边黑塞矩阵**。对于两个变量与一个约束，一个充分条件是在临界点处

$$
\det \begin{pmatrix} 0 & g_x & g_y \\ g_x & \mathcal{L}_{xx} & \mathcal{L}_{xy} \\ g_y & \mathcal{L}_{yx} & \mathcal{L}_{yy} \end{pmatrix} > 0
$$

（加边黑塞矩阵的3阶主子式）。在经济实践中，人们常常凭凹性就能知道：如果$f$是凹函数且$g$是线性的，那么约束集是凸的，把上一章的凹函数最大化定理应用于$\mathcal{L}$关于$\mathbf{x}$的部分，[[#thm-lagrange]]就既是必要的也是充分的。

::: warning 约束规范
如果$\nabla g(\mathbf{x}^*) = \mathbf{0}$，拉格朗日条件可能失效。标准的课堂例子是在约束$x^3 = 0$下求$\max x$：唯一的可行点是$x = 0$，它就是极大值点，但$\nabla g = 3x^2$在那里为零，没有$\lambda$满足$1 = \lambda \cdot 0$。在消费者理论中，预算的梯度是价格向量，它不为零。始终要陈述约束规范；对非线性约束而言它不是自动成立的（形如$(q-\bar q)^3 = 0$的产能约束就是会出问题的那一类）。
:::

## 乘数作为影子价格

保留$\lambda$而不是把约束代入消去，原因在于$\lambda$回答了一个比较静态问题：额外的约束容量值多少？

::: theorem 影子价格 {#thm-shadow}
设$v(c) = \max_{\mathbf{x}} \bigl\{ f(\mathbf{x}) : g(\mathbf{x}) = c \bigr\}$是**最大值函数**，并设[[#thm-lagrange]]的假设在一个关于$c$为$C^1$的内点解$\mathbf{x}^*(c)$处成立。那么

$$
v'(c) = \lambda^*(c).
$$ {#eq-shadow}

也就是说，$\lambda^*$是当约束放松时最大化后的目标函数上升的速率。
:::
::: proof
$v(c) = f\bigl(\mathbf{x}^*(c)\bigr)$。求导得$v'(c) = \nabla f \cdot \mathbf{x}^{*\prime}(c)$。由[[#eq-lagrange]]，$\nabla f = \lambda^* \nabla g$，所以$v'(c) = \lambda^* \nabla g \cdot \mathbf{x}^{*\prime}(c)$。对恒等式$g\bigl(\mathbf{x}^*(c)\bigr) = c$求导得$\nabla g \cdot \mathbf{x}^{*\prime}(c) = 1$。因此$v'(c) = \lambda^*$。
:::

这是下一章包络定理的一个特例。在家庭问题中，$c = m$是收入，$v(m)$是**间接效用**；$\lambda^*$是收入的边际效用。在成本最小化问题$\min w L + r K$（约束为$F(K,L) = q$）中，产量约束上的乘数是**边际成本**。在带资源约束的计划者问题中，乘数是该资源的社会价值。

::: example 放松预算 {#ex-shadow}
在[[#ex-cd-lagrange]]中，$\lambda^* \approx 0.3536$。如果收入从12升到13，新的需求为$x = 13/4 = 3.25$，$y = 13/2 = 6.5$，$u = \sqrt{3.25 \times 6.5} = \sqrt{21.125} \approx 4.596$。离散的额外效用为$4.596 - 4.243 = 0.353$，与$\lambda^*$在三位小数上一致。这种一致并非偶然：对于这一设定下的柯布-道格拉斯效用，$v(m) = m/(2\sqrt{2})$，并且在每个$m$处都恰好有$v'(m) = 1/(2\sqrt{2}) = \sqrt{2}/4 = \lambda^*$。
:::

::: quiz
在成本最小化问题$\min wL + rK$（约束为$F(K,L) = q$）中，产量约束上的拉格朗日乘数是
- [ ] 工资
- [x] 边际成本$\dd C/\dd q$
- [ ] 资本的租金率
- [ ] 负的边际成本，因为是在最小化成本
::: solution
由[[#thm-shadow]]，乘数是最小化后的目标函数（成本）对约束水平$q$的导数，也就是边际成本。符号为正：所要求的产量增加会提高最小成本。（如果写成$\mathcal{L} = wL + rK + \mu (q - F)$，那么$\mu = MC$；如果约束以相反的符号约定写成$F-q = 0$，乘数就会变号。请说明所用的约定。）
:::
:::

## 不等式约束：库恩-塔克条件

如果极乐点位于预算集内部，家庭可能不会花光全部收入；企业可能不会用满产能约束；劳动不能为负。这些都是**不等式**。库恩-塔克条件通过加上互补松弛性来推广拉格朗日方法。

::: definition 库恩-塔克条件 {#def-kt}
为了在$g_j(\mathbf{x}) \le c_j$（$j = 1, \dots, m$）以及（可选的）$\mathbf{x} \ge \mathbf{0}$的约束下最大化$f(\mathbf{x})$，构造$\mathcal{L} = f(\mathbf{x}) + \sum_j \lambda_j \bigl(c_j - g_j(\mathbf{x})\bigr)$。点$\mathbf{x}^*$连同乘数$\boldsymbol\lambda^* \ge \mathbf{0}$满足**库恩-塔克条件**，如果

1. **平稳性。**$\nabla_{\mathbf{x}} \mathcal{L}(\mathbf{x}^*, \boldsymbol\lambda^*) = \mathbf{0}$（或者，如果以这种方式施加$\mathbf{x} \ge \mathbf{0}$，则为$\le \mathbf{0}$并附带互补松弛性）。
2. **原始可行性。**对所有$j$有$g_j(\mathbf{x}^*) \le c_j$。
3. **对偶可行性。**对所有$j$有$\lambda_j^* \ge 0$。
4. **互补松弛性。**对所有$j$有$\lambda_j^* \bigl(c_j - g_j(\mathbf{x}^*)\bigr) = 0$。

互补松弛性是说：如果一个约束是松弛的，它的乘数就为零（该约束在局部不值什么）；如果一个乘数为正，该约束就是紧的。
:::

::: theorem 库恩-塔克必要性 {#thm-kt}
如果$\mathbf{x}^*$在不等式约束集上最大化$f$，$f$与每个$g_j$都是$C^1$的，并且在$\mathbf{x}^*$处某个约束规范成立（例如，**紧**约束的梯度线性无关——**线性无关约束规范**，LICQ），那么存在$\boldsymbol\lambda^* \ge \mathbf{0}$使库恩-塔克条件成立。
:::

与之前一样，充分性来自凹性：如果$f$是凹函数且每个$g_j$都是凸函数，那么库恩-塔克点就是全局极大值点。

实用的做法是：猜测哪些约束是紧的，求解所得的等式约束问题，然后检查其余的不等式以及乘数的符号。在有两三个约束时，情形不多；在有许多约束时，问题就是一个真正的互补问题，需要使用求解器。

::: example 产能约束 {#ex-kt-capacity}
在约束$x + y \le 6$与$x,y \ge 0$下最大化$\pi(x,y) = 10x - x^2 + 8y - y^2$。
::: solution
先忽略不等式：无约束最大化给出$10-2x = 0$，$8-2y = 0$，所以$(x,y) = (5,4)$。但$5+4 = 9 > 6$，所以产能约束必定是紧的。现在在$x+y = 6$上最大化。拉格朗日函数为$\mathcal{L} = 10x-x^2+8y-y^2 + \lambda(6-x-y)$，平稳性给出$10-2x = \lambda = 8-2y$，所以$x - y = 1$。连同$x+y = 6$，得$x^* = 3.5$，$y^* = 2.5$，$\lambda^* = 10-7 = 3 > 0$。两个产量都为正，所以非负约束是松弛的。互补松弛性成立：产能约束是紧的且$\lambda^* > 0$。由于$\pi$严格凹（黑塞矩阵为$\operatorname{diag}(-2,-2)$）而约束是线性的，这就是唯一的全局极大值。利润为$10\cdot 3.5 - 3.5^2 + 8\cdot 2.5 - 2.5^2 = 35 - 12.25 + 20 - 6.25 = 36.5$。影子价格$\lambda^* = 3$表明，多一单位产能会使利润提高3。
:::
:::

::: example 松弛的预算 {#ex-kt-slack}
在约束$x+y \le 20$与$x,y \ge 0$下最大化$u(x,y) = 10x - x^2 + 10y - y^2$。
::: solution
无约束峰值是$(5,5)$，而$5+5 = 10 \le 20$：它是可行的。所以预算是松弛的，$\lambda^* = 0$，库恩-塔克点是$(5,5)$，$\lambda^* = 0$。互补松弛性：$\lambda^* \times (20-10) = 0$。这是一个处于极乐点的消费者；额外收入在边际上毫无价值，这恰好就是$\lambda^* = 0$。
:::
:::

::: widget plot
f: 10*x - x*x; 8*(6-x) - (6-x)*(6-x); (10*x-x*x) + (8*(6-x)-(6-x)*(6-x))
x: 0, 6
y: -5, 45
labels: \text{来自 } x \text{ 的利润}; \text{来自 } y=6-x \text{ 的利润}; \text{产能线上的总利润}
caption: 在[[#ex-kt-capacity]]的紧产能约束上，$y = 6-x$，总利润只是$x$的函数。它的峰值在$x = 3.5$处，与库恩-塔克点一致。两条单一产品利润曲线在$10-2x = 8-2(6-x)$处相交，这就是$\lambda$所强制的边际利润相等。
:::

非负约束与其他不等式没有区别。对于可能停产某一产品的企业，该坐标上的平稳性条件变为$\partial\mathcal{L}/\partial x_i \le 0$，当$x_i > 0$时取等号。这就是我们熟悉的$MR \le MC$的互补松弛形式，当该商品被生产时取等号。

多个约束用多个乘数处理。一个有两种商品、一个预算和一项配给$x \le \bar x$的家庭有$\mathcal{L} = u(x,y) + \lambda(m-p_x x-p_y y) + \mu(\bar x - x)$。关于$\mu$的互补松弛性是说：如果配给不是紧的，$\mu = 0$，我们回到普通的相切条件；如果它是紧的，$\mu > 0$且$u_x = \lambda p_x + \mu$，所以MRS超过价格比——家庭想要比配给所允许的更多的$x$，而$\mu$是配给边际放松的货币价值。战时配给券、外汇管制以及生产中的产能约束都具有这种形式。

$\lambda$的符号约定是一个长期存在的混淆来源。本章写成$\mathcal{L} = f + \lambda(c-g)$，这样较大的$c$会提高$\mathcal{L}$，并且在极大值处$\lambda = v'(c) \ge 0$。有些作者写成$\mathcal{L} = f - \lambda(g-c)$（是一回事），有些则在约束为$g = 0$时写成$\mathcal{L} = f + \lambda g$，此时$\lambda$的符号取决于$g$是按哪个方向写的。始终从一阶条件计算$\lambda$而不是猜测其符号，并且在报告影子价格时始终说明所用的约定。

## 由此通向何处

消费者问题、企业的成本最小化问题以及计划者问题都是拉格朗日问题；它们占据了[[microeconomics/consumer-choice]]与企业理论。不等式约束是配给、有限产能、有限责任以及[[information-economics]]中激励相容的语言。作为参数函数的乘数，是[[mathematical-economics/comparative-statics]]中包络定理的原材料。在连续时间中，同样的构造变成[[mathematical-economics/dynamic-optimisation]]中的哈密顿函数，由一个协态变量扮演$\lambda$的角色。

线性规划是$f$与每个$g_j$都为线性的库恩-塔克问题。此时一阶条件是说，在可行多面体的顶点处，$f$的梯度位于紧约束梯度所张成的锥中。单纯形法从一个顶点走到另一个顶点；内点法则带着一个编码了不等式的障碍函数在内部行进。对偶是精确的：对偶变量就是乘数，而互补松弛性是说松弛的原始约束具有零对偶价格。经济学家最初是以活动分析（库普曼斯（Koopmans））和膳食问题的形式遇到它的；如今则以带有许多线性资源约束的计划者问题，以及[[market-design]]中的运输问题与指派问题的形式遇到它。本章的凹规划是其光滑的类比：有唯一的内点解而不是顶点，但对$\lambda$的影子价格解读相同。

::: history
**1788年，约瑟夫-路易·拉格朗日（Joseph-Louis Lagrange）。**《分析力学》（*Mécanique analytique*）为力学中的等式约束引入了乘数法；把它解读为影子价格的经济学解释则晚得多。

**1951年，哈罗德·库恩（Harold Kuhn）与阿尔伯特·塔克（Albert Tucker）。**发表于《第二届伯克利研讨会论文集》（*Proceedings of the Second Berkeley Symposium*）的《非线性规划》（“Nonlinear programming”）给出了以他们命名的不等式约束问题的必要条件。（卡鲁什（Karush）在1939年一篇未发表的硕士论文中已经得到这些条件。）

**1958年，保罗·萨缪尔森（Paul Samuelson）。**《线性规划与经济分析》（*Linear programming and economic analysis*，与多夫曼（Dorfman）和索洛（Solow）合著）使对偶变量的影子价格解读在经济学中成为标准，先是用于线性规划，然后用于本章的凹规划。
:::

::: summary
- 为了在$g(\mathbf{x}) = c$的约束下最大化$f$，把$\nabla f = \lambda \nabla g$与约束联立求解。从几何上看，水平集相切。
- 乘数$\lambda^*$等于$v'(c)$，即最大值函数的导数：它是约束的**影子价格**。
- 对于不等式$g_j \le c_j$，**库恩-塔克**条件加上了$\lambda_j \ge 0$以及互补松弛性$\lambda_j (c_j - g_j) = 0$。
- 必要性需要约束规范（通常是$\nabla g \neq \mathbf{0}$，或LICQ）。$f$的凹性与约束集的凸性给出充分性。
- 松弛约束的乘数为零；正的乘数意味着该约束是紧的，并且在局部是有价值的。
:::

## 习题

::: exercise 先代入再最大化 {level=1}
通过代入消去$y$，在约束$x + 2y = 16$下最大化$u(x,y) = xy$。确认同一点满足拉格朗日条件，并求$\lambda^*$。
::: solution
$y = 8 - x/2$，$h(x) = x(8-x/2) = 8x - x^2/2$，$h'(x) = 8 - x = 0$，故$x^* = 8$，$y^* = 4$。于是$u_x = y = 4$，$u_y = x = 8$，$\nabla g = (1, 2)$，所以$4 = \lambda \cdot 1$与$8 = \lambda \cdot 2$都给出$\lambda^* = 4$。预算约束成立。
:::
:::

::: exercise 柯布-道格拉斯份额 {level=1 check="6"}
在约束$x + 2y = 18$下最大化$x^{1/3} y^{2/3}$。求$x^*$。（输入$x^*$。）
::: solution
对于$u = x^{a} y^{1-a}$，家庭把收入的$a$份额花在$x$上。这里$a = 1/3$，收入为$18$，$p_x = 1$，所以$x^* = (1/3)\cdot 18 / 1 = 6$。于是由$p_y = 2$时的$p_y y = 12$得$y^* = 6$。验证：$\mathrm{MRS} = u_x/u_y = y/(2x) = 6/12 = 1/2$，而$p_x/p_y = 1/2$。
:::
:::

::: exercise 成本最小化 {level=1}
在约束$K^{1/2} L^{1/2} = 8$下最小化$4K + 2L$。求成本最小化的投入组合以及产量约束上的乘数。最小成本是多少？它与乘数相比如何？
::: solution
$\mathcal{L} = 4K + 2L + \lambda \bigl(8 - \sqrt{KL}\bigr)$。平稳性：$4 = \lambda \cdot \tfrac12 \sqrt{L/K}$，$2 = \lambda \cdot \tfrac12 \sqrt{K/L}$。相除得$2 = L/K$，所以$L = 2K$。于是$\sqrt{K \cdot 2K} = 8$，$K\sqrt{2} = 8$，$K^* = 8/\sqrt{2} = 4\sqrt{2}$，$L^* = 8\sqrt{2}$。成本为$4\cdot 4\sqrt{2} + 2\cdot 8\sqrt{2} = 16\sqrt{2} + 16\sqrt{2} = 32\sqrt{2} \approx 45.25$。由第二个平稳性方程，$\lambda^* = 4 / \sqrt{K/L} = 4 / \sqrt{1/2} = 4\sqrt{2} \approx 5.657$。规模报酬不变的CES-柯布-道格拉斯函数的边际成本是常数，这里$C(q) = 4\sqrt{2}\, q$，因为$C(8) = 32\sqrt{2}$蕴含$C(q) = 4\sqrt{2}\, q$；的确$C'(q) = 4\sqrt{2} = \lambda^*$。
:::
:::

::: exercise 两个约束 {level=2}
在约束$x + y = 5$与$x + 3y = 9$下最大化$x + 2y$。用代入法或两个乘数求解，并评论这是否是一个真正的优化问题。
::: solution
两个线性约束已经决定了唯一的一点：相减得$2y = 4$，$y = 2$，$x = 3$。没有什么可以再最大化的了——可行集是单点集。双乘数拉格朗日函数$\mathcal{L} = x+2y + \lambda(5-x-y) + \mu(9-x-3y)$给出$1 = \lambda + \mu$，$2 = \lambda + 3\mu$，所以$\mu = 1/2$，$\lambda = 1/2$，且约束成立。条件被满足了，但它们只不过是一个$2 \times 2$线性方程组的对偶。优化需要一个有一定活动余地的可行集。
:::
:::

::: exercise 紧的非负约束 {level=2}
在约束$x+y \le 6$与$x,y \ge 0$下最大化$\pi(x,y) = 8x - x^2 + 2y - y^2$。求库恩-塔克点。
::: solution
无约束解：$(x,y) = (4,1)$，而$4+1 = 5 \le 6$，所以产能是松弛的。两个产量都为正，所以点$(4,1)$连同$\lambda_{\text{cap}} = 0$是库恩-塔克点。利润为$16 + 1 = 17$。（如果$y$的线性项为负，比如$-2y$，无约束的$y$就会为负，最优解将位于$y = 0$上。）
:::
:::

::: exercise 检验互补松弛性 {level=2}
一家企业在约束$x \le 4$、$x+y \le 10$、$x,y \ge 0$下最大化$12x + 8y - x^2 - y^2$。证明无约束峰值违反$x \le 4$，在该约束为紧的情况下求解，并验证全部库恩-塔克条件。
::: solution
无约束解：$(6,4)$，其中$x = 6 > 4$。令$x = 4$为紧。于是关于$y$的目标函数是$8y - y^2$加一个常数，在$y = 4$处取最大值，而$4+4 = 8 \le 10$。乘数：关于$x$的平稳性为$12 - 2x - \lambda_x - \lambda_{xy} = 0$。在$x = 4$、$y = 4$、$\lambda_{xy} = 0$（产能松弛）时，$12-8-\lambda_x = 0$，$\lambda_x = 4 > 0$。关于$y$的平稳性：$8-2y -\lambda_{xy} = 0$以$0=0$的形式成立。互补松弛性：$\lambda_x (4-x) = 0$，$\lambda_{xy}(10-x-y) = 0$。非负约束是松弛的。全部条件都成立。利润为$12\cdot 4 + 8\cdot 4 - 16 - 16 = 48+32-32 = 48$。
:::
:::

::: exercise 税收的影子价格 {level=3}
一个家庭在约束$(1+t)x + y = m$下最大化$\ln x + \ln y$，其中$t > 0$是对商品$x$征收的税。求$x^*(t,m)$、$y^*(t,m)$与$\lambda^*(t,m)$。用两种方法计算$\partial v/\partial t$：直接对$v(t,m) = \ln x^* + \ln y^*$求导，以及把包络定理应用于$\mathcal{L} = \ln x + \ln y + \lambda\bigl(m - (1+t)x - y\bigr)$。确认两者一致。
::: hint
包络定理是说，你**在$(x,y,\lambda)$保持其最优值的情况下**对$\mathcal{L}$关于$t$求导。
:::
::: solution
加权边际效用相等：$1/x = \lambda(1+t)$，$1/y = \lambda$，所以$y = (1+t)x$且$(1+t)x + (1+t)x = m$，因此$x^* = m/\bigl(2(1+t)\bigr)$，$y^* = m/2$，$\lambda^* = 2/m$。间接效用为$v = \ln\bigl(m/(2(1+t))\bigr) + \ln(m/2) = 2\ln m - \ln(1+t) - 2\ln 2$。于是$\partial v/\partial t = -1/(1+t)$。包络公式：$\partial\mathcal{L}/\partial t = -\lambda^* x^* = -(2/m)\cdot m/\bigl(2(1+t)\bigr) = -1/(1+t)$。两者一致。税收的一阶成本等于被征税的数量乘以货币的边际效用——即税收迫使家庭多出的支出，按$\lambda$估值。
:::
:::

::: exercise 充分性需要凹性 {level=3}
在约束$-2 \le x \le 2$下最大化$f(x) = x^3 - x$。求出所有的库恩-塔克点（把两个界当作不等式处理）。其中哪一个是全局极大值点？为什么这里不能使用[[#thm-kt]]的充分性？
::: hint
$\mathcal{L} = x^3 - x + \lambda_+(2-x) + \lambda_- (x+2)$的平稳性为$3x^2 - 1 - \lambda_+ + \lambda_- = 0$，其中$\lambda_\pm \ge 0$，且每个界都满足互补松弛性。
:::
::: solution
内点KT点满足$\lambda_+ = \lambda_- = 0$且$3x^2-1 = 0$，所以$x = \pm 1/\sqrt{3}$。在$x = 2$处，上界是紧的，$\lambda_- = 0$，而$3\cdot 4 - 1 - \lambda_+ = 0$给出$\lambda_+ = 11 > 0$。在$x = -2$处，下界是紧的，$\lambda_+ = 0$，而$3\cdot 4 - 1 + \lambda_- = 0$给出$\lambda_- = -11$，它**不**满足$\ge 0$：$x = -2$不是库恩-塔克点（事实上$f$在那里是递增的）。所以KT点是$x = \pm 1/\sqrt{3}$与$x = 2$。于是$f(2) = 6$，$f(-1/\sqrt{3}) = 2/(3\sqrt{3}) \approx 0.385$，$f(1/\sqrt{3}) = -2/(3\sqrt{3}) \approx -0.385$。全局极大值点是$x = 2$。内点$x = -1/\sqrt{3}$是**局部**极大值点（$f''(-1/\sqrt{3}) < 0$）但不是全局的，而$x = 1/\sqrt{3}$是局部极小值点。充分性之所以失效，是因为$f$不是凹函数（$f'' = 6x$会变号）。库恩-塔克点可以是局部极大值点、局部极小值点或全局极大值点；起筛选作用的是凹性（或二阶检验）。
:::
:::
