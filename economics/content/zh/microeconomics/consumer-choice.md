上一章的购物者买得起预算线$2x_1 + x_2 = 12$上或其下方的任何组合。她用一个偏好关系对这些组合排序，比如说由$u = x_1^{1/3} x_2^{2/3}$表示。她会选哪一点？当大米价格从2降到1时，她的选择会如何变化？这就是**效用最大化问题**（UMP）。它的解作为价格与收入的函数，就是**马歇尔需求**。该问题的值作为同样这些变量的函数，就是**间接效用**。勒内·罗伊（René Roy）的一个恒等式随后只需一次求导就能由间接效用还原出需求——这是贯穿本课程的若干包络技巧中的第一个。

本章建立UMP，写出拉格朗日函数与一阶条件，针对[[microeconomics/preferences-and-utility]]中的标准函数族求解，记录马歇尔需求的一般性质（齐次性、瓦尔拉斯法则、恩格尔加总），定义间接效用函数$v(\mathbf{p}, m)$，并证明罗伊恒等式。对偶问题——支出最小化——与斯勒茨基方程留到[[microeconomics/slutsky-and-welfare]]。数学引擎是带等式约束的约束最优化（[[mathematical-economics/constrained-optimisation]]）；我们给出适用于角点的库恩-塔克形式，但主要计算内点切点。

## 效用最大化问题

::: definition 效用最大化问题 {#def-ump}
给定$\R_+^n$上的效用函数$u$、价格$\mathbf{p} \gg \mathbf{0}$与收入$m > 0$，**效用最大化问题**是

$$
\max_{\mathbf{x} \ge \mathbf{0}} u(\mathbf{x}) \quad\text{约束为}\quad \mathbf{p}\cdot\mathbf{x} \le m.
$$ {#eq-ump}

其解$\mathbf{x}^*(\mathbf{p}, m)$称为**马歇尔需求（非补偿需求、瓦尔拉斯需求）**。如果$u$连续且$B(\mathbf{p}, m)$是紧集，则解存在。如果$u$严格拟凹，则解唯一，我们把对商品$i$的需求记为$x_i(\mathbf{p}, m)$。
:::

局部非饱和性（[[microeconomics/preferences-and-utility#def-prefs]]）把不等式约束升级为等式约束：预算有剩余就会给附近一个更好的组合留下空间。因此，除非某个非负约束$x_i = 0$起作用（**角点**），我们都使用$\mathbf{p}\cdot\mathbf{x} = m$。存在性来自魏尔斯特拉斯定理：非空紧集上的连续函数能取得最大值。唯一性来自严格拟凹性：两个不同的最大值点会给出一个严格更好的凸组合，而由预算集的凸性，它仍然买得起。

两种商品情形下的几何就是每本教科书都画的那幅图：仍与预算线接触的最高无差异曲线。在内点切点处，两者斜率相等，

$$
\mathrm{MRS}_{12}(x_1, x_2) = \frac{p_1}{p_2},
$$ {#eq-tangency}

同时满足$p_1 x_1 + p_2 x_2 = m$。方程[[#eq-tangency]]说，消费者*愿意*交换的比率等于市场*允许*她交换的比率。如果在每个内点处MRS都大于$p_1/p_2$，她就把全部收入花在商品1上；如果都小于，就全部花在商品2上。这些就是角点。

::: intuition 最后一单位检验
[[#eq-tangency]]的一个等价表述是$u_1/p_1 = u_2/p_2$：花在每种商品上的最后一单位货币必须带来相同的边际效用。否则，消费者可以把一小部分支出转向每单位货币带来更多效用的商品，在不多花钱的情况下提高$u$。这一重新安排的论证就是下面拉格朗日乘数的经济含义。
:::

## 拉格朗日函数与内点需求

对于内点解（所有$i$都有$x_i > 0$），约束是单个等式$\mathbf{p}\cdot\mathbf{x} = m$。[[mathematical-economics/constrained-optimisation]]中的拉格朗日函数是

$$
\mathcal{L}(\mathbf{x}, \lambda) = u(\mathbf{x}) + \lambda\bigl(m - \mathbf{p}\cdot\mathbf{x}\bigr).
$$ {#eq-lagrange}

::: proposition 内点一阶条件 {#prop-foc}
设$u$连续可微，且$\mathbf{x}^* \gg \mathbf{0}$是UMP的解。那么存在$\lambda^* \ge 0$，使得

$$
\frac{\partial u}{\partial x_i}(\mathbf{x}^*) = \lambda^* p_i \qquad\text{对所有 } i, \qquad \mathbf{p}\cdot\mathbf{x}^* = m.
$$ {#eq-foc}

等价地，$\nabla u(\mathbf{x}^*) = \lambda^* \mathbf{p}$，或者对每一对商品有$\mathrm{MRS}_{ij}(\mathbf{x}^*) = p_i/p_j$。乘数$\lambda^*$是**收入的边际效用**：在最优点处$\lambda^* = \partial v/\partial m$，其中$v$是[[#def-indirect]]中的间接效用函数。
:::

::: proof
拉格朗日函数[[#eq-lagrange]]的一阶条件是$\partial\mathcal{L}/\partial x_i = u_i - \lambda p_i = 0$与$\partial\mathcal{L}/\partial\lambda = m - \mathbf{p}\cdot\mathbf{x} = 0$。（由于$\mathbf{p} \neq \mathbf{0}$，约束规范条件成立。）用两个$u_i = \lambda p_i$方程相除即得MRS形式。$\lambda = \partial v/\partial m$是对$\mathcal{L}$应用包络定理的结果：把最大化后的拉格朗日函数对$m$求导时，$\mathbf{x}$与$\lambda$保持在其最优值上，剩下$\partial\mathcal{L}/\partial m = \lambda$。$\lambda$的非负性来自$u$的单调性。
:::

二阶条件：如果$u$拟凹，那么满足[[#eq-foc]]的点就是最大值点（对严格拟凹的$u$，[[mathematical-economics/constrained-optimisation]]中的加边海塞矩阵条件自动成立）。我们在例题中不检验加边海塞矩阵；我们选用已知拟凹的函数形式。

当非负约束$x_k \ge 0$可能起作用时，一阶条件变为库恩-塔克条件：

$$
u_i - \lambda p_i \le 0,\qquad x_i \ge 0,\qquad x_i(u_i - \lambda p_i) = 0,
$$

同时满足$\lambda \ge 0$、$\mathbf{p}\cdot\mathbf{x} \le m$以及预算上的互补松弛条件。在两种商品的情形下，这说的是：如果$x_1 = 0$，那么在所选点处$u_1/u_2 \le p_1/p_2$（无差异曲线比预算线平坦，所以消费者不想购买任何商品1）。完全替代是一个干净的例证。

::: example 柯布-道格拉斯算例 {#ex-cd-ump}
设$u(x_1, x_2) = x_1^{1/3} x_2^{2/3}$，$p_1 = 2$，$p_2 = 1$，$m = 12$。求马歇尔需求与乘数$\lambda^*$。
::: solution
拉格朗日函数为$\mathcal{L} = x_1^{1/3} x_2^{2/3} + \lambda(12 - 2x_1 - x_2)$。一阶条件：

$$
\frac13 x_1^{-2/3} x_2^{2/3} = 2\lambda,\qquad \frac23 x_1^{1/3} x_2^{-1/3} = \lambda,\qquad 2x_1 + x_2 = 12.
$$

用第一式除以第二式消去$\lambda$：

$$
\frac{1/3}{2/3}\cdot\frac{x_2}{x_1} = 2 \implies \frac12\cdot\frac{x_2}{x_1} = 2 \implies x_2 = 4x_1.
$$

（由$\mathrm{MRS}_{12} = p_1/p_2$得到同样结果：$(1/2)(x_2/x_1) = 2$。）代入预算：$2x_1 + 4x_1 = 12$，所以$x_1^* = 2$，$x_2^* = 8$。于是$\lambda^* = (2/3)\, 2^{1/3}\, 8^{-1/3} = (2/3)\cdot 2^{1/3}/2 = (1/3)\, 2^{1/3} \approx 0.420$。等价地，在最优点处$\lambda^* = u_2/p_2$。

检验：在商品1上的支出为$2\cdot 2 = 4 = (1/3)m$；在商品2上的支出为$8 = (2/3)m$。份额等于指数。最优点处的效用为$2^{1/3}\, 8^{2/3} = 2^{1/3}\,(2^3)^{2/3} = 2^{1/3}\cdot 2^2 = 2^{7/3} \approx 5.040$。
:::
:::

[[#ex-cd-ump]]中的模式具有一般性。

::: proposition 柯布-道格拉斯需求 {#prop-cd-demand}
对$u(x_1, x_2) = x_1^a x_2^{b}$，$a, b > 0$，马歇尔需求为

$$
x_1(\mathbf{p}, m) = \frac{a}{a+b}\cdot\frac{m}{p_1},\qquad x_2(\mathbf{p}, m) = \frac{b}{a+b}\cdot\frac{m}{p_2}.
$$ {#eq-cd-demand}

支出份额是不变的分数$a/(a+b)$与$b/(a+b)$，与价格和收入无关。两种商品都是正常品，自价格弹性等于$-1$，交叉价格弹性等于$0$。
:::

::: proof
$\mathrm{MRS}_{12} = (a/b)(x_2/x_1) = p_1/p_2$整理得$a p_2 x_2 = b p_1 x_1$。代入$p_2 x_2 = m - p_1 x_1$：$a(m - p_1 x_1) = b p_1 x_1$，所以$(a+b)p_1 x_1 = a m$。关于弹性的结论：$\partial x_1/\partial p_1 = -a m/((a+b)p_1^2)$，所以$\varepsilon_{11} = (\partial x_1/\partial p_1)(p_1/x_1) = -1$；$\partial x_1/\partial p_2 = 0$；$\partial x_1/\partial m = a/((a+b)p_1) > 0$。
:::

不变的份额是柯布-道格拉斯成为默认例子的原因：一旦记住“把$a/(a+b)$的收入花在商品1上”，这类数值问题就都成了心算。它们也是一个很强的经验限制，上一章的恩格尔定律已经说明了这一点。

::: widget contour
f: x^(1/3) * y^(2/3)
x: 0.2, 10
y: 0.2, 16
levels: 10
gradient: true
constraint: 2*x + y - m
point: 2, 8
sliders: m=12:6:18:0.5
caption: $u=x^{1/3} y^{2/3}$与预算$2x+y=m$下的UMP。在$m=12$时，切点为$(2,8)$，与[[#ex-cd-ump]]一致：$\nabla u$与约束的梯度$(2,1)$平行。提高$m$；由于偏好是位似的，切点沿射线$y=4x$向外滑动。把该点拖离切点，梯度就不再垂直于预算线——沿预算线的一个可行移动就能提高$u$。
:::

::: example 完全互补与角点 {#ex-complements-corner}
(a) $u = \min\set{x_1, x_2}$，$p_1 = 1$，$p_2 = 2$，$m = 12$。求需求。(b) $u = 2x_1 + x_2$，价格与收入相同。求需求。
::: solution
(a) 消费者从不在射线$x_1 = x_2$之外购买：某种商品多余的单位对$u$毫无增加。在预算中令$x_1 = x_2 = x$：$x + 2x = 12$，所以$x = 4$。需求为$(4, 4)$，效用为$4$。（拉格朗日方法在折点处不适用；这是直接论证。）

(b) $\mathrm{MRS}_{12} = 2 > p_1/p_2 = 1/2$。无差异曲线比预算线陡峭，所以消费者一直移动到$x_1$轴截距：$x_1 = 12/1 = 12$，$x_2 = 0$。在这个角点检验库恩-塔克条件：$u_1/p_1 = 2/1 = 2$，$u_2/p_2 = 1/2$，且$2 > 1/2$，所以商品1每单位货币带来的边际效用超过商品2，与只买商品1一致。
:::
:::

::: example 拟线性需求：内点与角点 {#ex-ql}
设$u = \ln x_1 + x_2$，$x_1 > 0$，$p_2 = 1$，$p_1 > 0$。求$x_1(\mathbf{p}, m)$与$x_2(\mathbf{p}, m)$，包括消费者到达角点$x_2 = 0$时的收入临界值。
::: solution
内点一阶条件：$u_1/u_2 = 1/x_1 = p_1/p_2 = p_1$，所以$x_1 = 1/p_1$。于是$x_2 = m - p_1 x_1 = m - 1$。只要$x_2 > 0$，即$m > 1$，这就是内点解。如果$m \le 1$，消费者买了内点的$x_1$之后就没有剩余可用于计价物；她令$x_2 = 0$，$x_1 = m/p_1$。所以

$$
x_1(\mathbf{p}, m) = \begin{cases} 1/p_1 & \text{当 } m > 1,\\ m/p_1 & \text{当 } m \le 1, \end{cases}
\qquad
x_2(\mathbf{p}, m) = \max\set{m-1,\, 0}.
$$

当$m > 1$时，商品1的需求与收入无关：收入效应为零，这正是拟线性的标志性便利。注意临界值$m = 1$等于$p_1 \cdot (1/p_1)$，不依赖于$p_1$——这是$v(x_1) = \ln x_1$的一个特殊之处，它的$x_1 = 1/p_1$总是恰好花费1。
:::
:::

## 马歇尔需求的性质

无论由什么样的$u$生成，内点马歇尔需求都满足三个不需要具体函数形式的恒等式。

::: theorem 马歇尔需求的性质 {#thm-marshall-props}
设$x(\mathbf{p}, m)$是由局部非饱和偏好关系得到的唯一内点需求。那么：

1. **零次齐次性。** 对所有$\lambda > 0$，$x(\lambda\mathbf{p}, \lambda m) = x(\mathbf{p}, m)$。只有相对价格与实际收入重要。
2. **瓦尔拉斯法则。** $\mathbf{p}\cdot x(\mathbf{p}, m) = m$。消费者花掉全部$m$。
3. **恩格尔加总。** $\sum_i p_i \partial x_i/\partial m = 1$。按价格加权的边际消费倾向之和为一。

如果$x$还可微，那么对每个$j$，古诺加总$\sum_i p_i \partial x_i/\partial p_j + x_j = 0$成立。
:::

::: proof
(1) $B(\lambda\mathbf{p}, \lambda m) = B(\mathbf{p}, m)$，所以可行集不变，最大值点也不变。(2) 局部非饱和性：预算有剩余就会容许附近一个更好的组合。(3) 将瓦尔拉斯法则对$m$求导：$\mathbf{p}\cdot \partial x/\partial m = 1$。古诺加总：将瓦尔拉斯法则对$p_j$求导，注意$p_j$既作为系数出现，又出现在$x$内部：$x_j + \mathbf{p}\cdot \partial x/\partial p_j = 0$。
:::

齐次性是我们总能把某个价格设为1（选择一个**计价物**）而不改变问题的原因。瓦尔拉斯法则是为什么在$n$种商品的需求系统中报告$n-1$个需求就够了。恩格尔加总是对计算出的导数的检验：如果你把$n$个需求对$m$求了导，加权和必须为1。这些都不是经验发现；它们是由UMP所蕴含的会计恒等式。需求估计中的加总检验检验的是数据看起来是否像某个UMP的结果，而不是检验某个特定的$u$。

[[#thm-marshall-props]]并不确定自价格效应的符号。需求定律——$\partial x_i/\partial p_i \le 0$——对**吉芬商品**可能不成立，而吉芬商品需要很强的负收入效应。下一章的斯勒茨基方程正是用来分离这种可能性的。对柯布-道格拉斯以及任何位似或拟线性的内点需求，自价格效应都是负的。

::: quiz
一位具有局部非饱和偏好的消费者面临$(p_1, p_2, m) = (2, 1, 12)$，并选择了$(3, 6)$。哪个说法必定正确？
- [ ] 她的偏好是柯布-道格拉斯型的
- [x] 在价格$(4, 2)$与收入$24$下，她也会选择$(3, 6)$
- [ ] 商品1是正常品
- [ ] 她在$(3, 6)$处的MRS等于$1$
::: solution
零次齐次性：把所有价格与收入都乘以2，预算集不变，因而选择也不变。柯布-道格拉斯对这一选择是充分的但不是必要的（任何在$(3,6)$处切点斜率为$-2$的偏好都可以）。单个观测并不蕴含正常品性质。*内点*最优处的MRS等于价格比$2$，而不是$1$；如果$(3,6)$是角点，MRS根本不必等于价格比。
:::
:::

## 间接效用与罗伊恒等式

::: definition 间接效用函数 {#def-indirect}
**间接效用函数**是UMP的值，

$$
v(\mathbf{p}, m) = u\bigl(x(\mathbf{p}, m)\bigr) = \max\set{u(\mathbf{x}) : \mathbf{p}\cdot\mathbf{x} \le m}.
$$ {#eq-indirect}

它是消费者在价格$\mathbf{p}$与收入$m$下能够达到的最高效用。
:::

$v$的性质是$u$与预算的性质的对偶。

::: proposition 间接效用的性质 {#prop-v}
设$u$连续且局部非饱和。那么$v(\mathbf{p}, m)$：

1. 关于$(\mathbf{p}, m)$零次齐次；
2. 关于$m$严格递增，关于每个$p_i$非增；
3. 关于$(\mathbf{p}, m)$拟凸；
4. 在$\mathbf{p} \gg \mathbf{0}$、$m > 0$上关于$(\mathbf{p}, m)$连续。

如果$u$严格拟凹，那么在$x(\mathbf{p}, m)$可微之处$v$也可微，并且$\partial v/\partial m = \lambda(\mathbf{p}, m) > 0$，即收入的边际效用。
:::

::: proof
(1) 由$x$的齐次性得到。(2) 更大的$m$扩大预算集，所以最大值不会下降；局部非饱和性使上升是严格的。更大的$p_i$缩小预算集，所以$v$不会上升。(3) 如果$v(\mathbf{p}, m) \le \bar u$且$v(\mathbf{p}', m') \le \bar u$，那么两个预算集都位于$u$在$\bar u$处的下等值集中；价格-收入对的任何凸组合所对应的预算集都包含在两个预算集的凸组合中，因而仍在该下等值集中，所以$v$在该凸组合处$\le \bar u$。(4) 是贝尔热最大值定理。关于包络的结论就是[[#prop-foc]]。
:::

$v$的拟凸性容易被忘记：$v$关于价格*不是*拟凹的。达到至多$\bar u$的价格-收入对的集合是凸集，这正是下一章支出最小化所需要的形状。

引入$v$的回报是：不必重新求解UMP，就能从它读出需求。

::: theorem 罗伊恒等式 {#thm-roy}
如果$v$在$(\mathbf{p}, m)$处可微且$\partial v/\partial m \neq 0$，那么马歇尔需求为

$$
x_i(\mathbf{p}, m) = -\frac{\partial v/\partial p_i}{\partial v/\partial m},\qquad i = 1, \dots, n.
$$ {#eq-roy}
:::

::: proof
记$v(\mathbf{p}, m) = u\bigl(x(\mathbf{p}, m)\bigr)$。对$p_i$求导并利用链式法则，

$$
\frac{\partial v}{\partial p_i} = \sum_j u_j \frac{\partial x_j}{\partial p_i}.
$$

由[[#eq-foc]]，在最优点处$u_j = \lambda p_j$，所以右边等于$\lambda \sum_j p_j \partial x_j/\partial p_i$。古诺加总（[[#thm-marshall-props]]）说这个和等于$-x_i$。因此$\partial v/\partial p_i = -\lambda x_i$。包络定理还给出$\partial v/\partial m = \lambda$。相除得$x_i = -(\partial v/\partial p_i)/(\partial v/\partial m)$。

一个更短的包络证明：当$\mathbf{x}$与$\lambda$保持在其最优值时，拉格朗日函数$\mathcal{L} = u(\mathbf{x}) + \lambda(m - \mathbf{p}\cdot\mathbf{x})$满足$\partial\mathcal{L}/\partial p_i = -\lambda x_i$与$\partial\mathcal{L}/\partial m = \lambda$。而$v$等于最大化后的$\mathcal{L}$，所以同样的比值就是[[#eq-roy]]。
:::

罗伊恒等式是霍特林引理（我们将在[[microeconomics/competitive-markets]]中针对利润函数遇到它）在消费者方面的对应物。这就是为什么应用研究有时直接设定$v$——即**间接效用设定**——再求导，而不是每次都设定$u$并求解拉格朗日问题。

::: example 柯布-道格拉斯的罗伊恒等式 {#ex-roy-cd}
对$u = x_1^a x_2^{1-a}$，间接效用函数为

$$
v(\mathbf{p}, m) = \Bigl(\frac{a}{p_1}\Bigr)^a \Bigl(\frac{1-a}{p_2}\Bigr)^{1-a} m.
$$ {#eq-cd-v}

取$a = 1/2$，于是$v = m/(2\sqrt{p_1 p_2})$。用罗伊恒等式还原$x_1$，并与[[#eq-cd-demand]]对照。
::: solution
记$v = \tfrac12 m\, p_1^{-1/2} p_2^{-1/2}$。则

$$
\frac{\partial v}{\partial p_1} = \frac12 m \Bigl(-\frac12\Bigr) p_1^{-3/2} p_2^{-1/2} = -\frac{m}{4}\, p_1^{-3/2} p_2^{-1/2},
$$

且$\partial v/\partial m = (1/2) p_1^{-1/2} p_2^{-1/2}$。于是

$$
x_1 = -\frac{\partial v/\partial p_1}{\partial v/\partial m} = \frac{m/4 \cdot p_1^{-3/2} p_2^{-1/2}}{(1/2)\, p_1^{-1/2} p_2^{-1/2}} = \frac{m}{2 p_1}.
$$

这就是$a = 1/2$时的[[#eq-cd-demand]]。数值检验：$p_1 = 2$、$p_2 = 1$、$m = 12$给出$x_1 = 3$，$v = 12/(2\sqrt{2}) = 3\sqrt{2} \approx 4.243$，而$u(\sqrt{3\cdot 6}) = \sqrt{18} = 3\sqrt{2}$，二者一致。
:::
:::

::: warning 间接效用与$u$一样不唯一
如果把$u$换成$f(u)$，$f' > 0$，那么$v$就换成$f(v)$。罗伊恒等式仍然成立，因为分子与分母中的$f'$因子相互抵消。不能做的是把$v(\mathbf{p}, m) = 10$对$v(\mathbf{p}', m) = 5$当作“境况好一倍”。$v(\mathbf{p}, m) - v(\mathbf{p}', m')$的*符号*是有意义的（对两个预算的序数比较）；数值差距则没有意义，直到我们转向[[microeconomics/slutsky-and-welfare]]中以货币度量的指标。
:::

::: widget plot
f: a*m/x
x: 0.5, 12
y: 0, 16
sliders: a=0.5:0.2:0.8:0.05; m=12:6:20:0.5
labels: p_1 = a m / x_1
caption: 由柯布-道格拉斯得到的商品1的反马歇尔需求$p_1 = a m / x_1$，$p_2$隐于背后（它不出现：交叉价格弹性为零）。提高$m$或$a$，这条直角双曲线向外移动：收入更多或偏好权重更大，消费者在每个价格下都买得更多。这是$x_1(p_1, p_2, m)$在固定$m$下的一个*切片*；它不是补偿（希克斯）需求曲线。
:::

## CES需求简述

对$u = (x_1^{\rho} + x_2^{\rho})^{1/\rho}$，$\rho < 1$，$\rho \neq 0$，替代弹性为$\sigma = 1/(1-\rho)$，马歇尔需求为

$$
x_i(\mathbf{p}, m) = \frac{m\, p_i^{-\sigma}}{p_1^{1-\sigma} + p_2^{1-\sigma}}.
$$ {#eq-ces-demand}

推导用的是同样的拉格朗日方法：$\mathrm{MRS}_{12} = (x_1/x_2)^{\rho-1} = p_1/p_2$，整理得$x_1/x_2 = (p_1/p_2)^{-\sigma}$，然后由预算确定规模。柯布-道格拉斯是$\rho \to 0$、$\sigma \to 1$的极限，当$\sigma = 1$时[[#eq-ces-demand]]退化为相等的份额。完全替代对应$\sigma \to \infty$；里昂惕夫对应$\sigma \to 0$。

::: example CES计算 {#ex-ces}
设$\sigma = 2$（于是$\rho = 1/2$），$p_1 = 4$，$p_2 = 1$，$m = 10$。计算$(x_1, x_2)$以及商品1的支出份额。与相同价格下的柯布-道格拉斯（$\sigma = 1$）比较。
::: solution
由[[#eq-ces-demand]]：$p_1^{1-\sigma} + p_2^{1-\sigma} = 4^{-1} + 1^{-1} = 1/4 + 1 = 5/4$。于是$x_1 = 10 \cdot 4^{-2} / (5/4) = 10 \cdot (1/16) \cdot 4/5 = 40/80 = 1/2$，$x_2 = 10 \cdot 1 / (5/4) = 8$。在商品1上的支出为$4 \cdot 1/2 = 2$，份额为$1/5$。柯布-道格拉斯无论价格相差四倍，都会把一半收入花在每种商品上，给出$x_1 = 5/4 = 1.25$与$x_2 = 5$。$\sigma = 2$的CES更积极地转向较便宜的商品。
:::
:::

## 经验证据

马歇尔需求是要估计的，而不仅仅是求解的。这里两个经典发现加上一个识别方面的警告就足够了。

**恩格尔曲线不是射线。** 如前所述，食品份额随收入下降（恩格尔定律）。沃金（Working，1943）与莱瑟（Leser，1963）提出了$\text{份额}_i = \alpha_i + \beta_i \ln m$，即沃金-莱瑟形式，它后来成为几乎理想需求系统（Deaton与Muellbauer，1980）的恩格尔曲线。食品的$\beta_i < 0$是标准估计结果。位似偏好，包括柯布-道格拉斯与CES，迫使$\beta_i = 0$，无法拟合这一点。带维持生存量$\gamma_i$的斯通-吉尔里效用$u = \prod (x_i - \gamma_i)^{a_i}$产生截距为正的线性恩格尔曲线，它是斯通（Stone）1954年为英国估计的线性支出系统背后的函数形式。

**对宽泛的总量，自价格弹性聚集在$-1$附近；对品种则大得多。** 迪顿（Deaton）对住户调查的研究（例如Deaton 1997，*The Analysis of Household Surveys*）通常发现，在低收入环境中食品价格弹性介于$-0.3$与$-0.8$之间；Broda与Weinstein（2006）发现条形码品种之间的替代弹性为4到12。CES参数$\sigma$不是一个普适常数；它取决于加总的层次。

**识别问题。** 除非控制了收入与其他价格，并且剩余的价格变动来自供给而非需求，否则数量对价格的回归并不能还原出$x_i(\mathbf{p}, m)$。这就是[[principles/supply-and-demand]]中的联立方程问题，也是为什么现代需求论文使用成本移动因素、税收变化或扫描数据工具变量。罗伊恒等式中没有任何内容能免除对研究设计的需要。

::: history
**1871年，威廉·斯坦利·杰文斯（William Stanley Jevons）与卡尔·门格尔（Carl Menger）。** 边际效用革命把消费者问题表述为使加权边际效用$u_i/p_i$相等，这就是拉格朗日方法出现之前的[[#eq-foc]]。

**1874年，莱昂·瓦尔拉斯（Léon Walras）。** 《纯粹经济学要义》（*Éléments*）把需求写成整个价格向量的函数，并把$\mathbf{p}\cdot x = m$即瓦尔拉斯法则作为恒等式施加。

**1947年，保罗·萨缪尔森（Paul Samuelson）。** 《经济分析基础》（*Foundations of Economic Analysis*）用包络定理从UMP推导出$x(\mathbf{p}, m)$的性质，并引入显示偏好，作为完全绕开$u$的一种方法。

**1947年，勒内·罗伊（René Roy）。** 《收入在各种商品之间的分配》（*La distribution du revenu entre les divers biens*）给出了[[#eq-roy]]，从间接效用函数读出马歇尔需求。这一恒等式如今是[[mathematical-economics/comparative-statics]]中包络定理的标准应用。
:::

## 后续内容

马歇尔需求$x(\mathbf{p}, m)$是可观测的对象：家庭在它所面临的价格与收入下购买什么。它不是用于福利分析或分解价格变化的合适曲线，因为随着$p_i$变动，消费者的效用也随之变动。下一章构造保持效用不变的**希克斯**（补偿）需求$h(\mathbf{p}, u)$，证明把$\partial x/\partial p$与$\partial h/\partial p$联系起来的斯勒茨基方程，并用补偿变化与等价变化——希克斯需求以货币度量的积分——来度量价格变化的福利效应（[[microeconomics/slutsky-and-welfare]]）。同样的UMP，换一个预算，就是劳动供给与储蓄（[[microeconomics/labour-and-intertemporal-choice]]）。企业将最大化利润而不是效用，但包络模式——霍特林、谢泼德——是一样的（[[microeconomics/production-and-cost]]，[[microeconomics/competitive-markets]]）。

::: summary
- UMP是在$\mathbf{p}\cdot\mathbf{x} \le m$约束下$\max u(\mathbf{x})$。内点解使$\mathrm{MRS}_{ij}$等于$p_i/p_j$，或使各商品的$u_i/p_i$相等；这一共同值就是收入的边际效用$\lambda$。
- 柯布-道格拉斯需求在每种商品上花费$m$的一个不变份额，[[#eq-cd-demand]]。完全互补在拐角射线上购买；完全替代购买一个角点（如果价格比等于MRS，则购买任何组合）。拟线性情形下，对非线性商品的内点需求与$m$无关。
- 马歇尔需求是零次齐次的，并满足瓦尔拉斯法则。这些是恒等式，而不是经验论断。
- 间接效用$v(\mathbf{p}, m)$是UMP的值。罗伊恒等式还原出$x_i = -(\partial v/\partial p_i)/(\partial v/\partial m)$。
- CES需求[[#eq-ces-demand]]有一个自由的替代弹性$\sigma$；柯布-道格拉斯对应$\sigma = 1$。
:::

## 习题

::: exercise 柯布-道格拉斯内点解 {level=1 check="6"}
设$u = x_1^{1/2} x_2^{1/2}$，$p_1 = 2$，$p_2 = 2$，$m = 24$。求$x_1(\mathbf{p}, m)$。（输入商品1的数量。）
::: solution
指数相等、价格相等：数量相等，由$2x_1 + 2x_2 = 24$及$x_1 = x_2$得$x_1 = 6$。由[[#eq-cd-demand]]，$x_1 = (1/2)\cdot 24/2 = 6$。
:::
:::

::: exercise 乘数 {level=1}
在[[#ex-cd-ump]]中，$u = x_1^{1/3} x_2^{2/3}$，$(p_1, p_2, m) = (2, 1, 12)$，$\mathbf{x}^* = (2, 8)$。计算$u_2(\mathbf{x}^*)$，并确认它等于$\lambda^* p_2$。
::: solution
$u_2 = (2/3) x_1^{1/3} x_2^{-1/3} = (2/3)\, 2^{1/3}\, 8^{-1/3} = (2/3)\, 2^{1/3}/2 = (1/3)\, 2^{1/3} \approx 0.420$。而$p_2 = 1$，所以$\lambda^* = u_2/p_2 \approx 0.420$，与例题中由$u_1 = \lambda p_1$算出的值一致。
:::
:::

::: exercise 齐次性检验 {level=1 check="3"}
一位$a = 1/2$的柯布-道格拉斯消费者有$x_1(2, 1, 12) = 3$。$x_1(4, 2, 24)$是多少？（输入数量。）
::: solution
由零次齐次性，或直接计算$x_1 = (1/2)\cdot 24/4 = 3$。组合相同。
:::
:::

::: exercise 完全替代，两组价格 {level=2}
设$u = 3x_1 + x_2$，$m = 30$。求$(p_1, p_2) = (2, 1)$与$(p_1, p_2) = (4, 1)$时的马歇尔需求。
::: solution
$\mathrm{MRS}_{12} = 3$。若$p_1/p_2 = 2 < 3$，只买商品1：$x_1 = 30/2 = 15$，$x_2 = 0$。若$p_1/p_2 = 4 > 3$，只买商品2：$x_1 = 0$，$x_2 = 30$。
:::
:::

::: exercise 带角点的拟线性 {level=2 check="5"}
取$u = \ln x_1 + x_2$，$p_1 = 1$，$p_2 = 1$。当$m = 5$时$x_1$是多少？当$m = 0.4$时呢？对$m = 5$的情形，输入$x_1$。
::: solution
由[[#ex-ql]]，内点解为$x_1 = 1/p_1 = 1$，$x_2 = m-1$，对$m > 1$有效。在$m = 5$时，$x_1 = 1$，$x_2 = 4$。在$m = 0.4 < 1$时，为角点$x_2 = 0$，$x_1 = 0.4$。
:::
:::

::: exercise 手算罗伊恒等式 {level=2}
某消费者有$v(p_1, p_2, m) = m / p_1 + \ln(p_1/p_2)$。（这个$v$如所要求的那样是零次齐次的。）用罗伊恒等式计算$x_1$与$x_2$，并验证瓦尔拉斯法则。
::: hint
$\partial v/\partial p_1 = -m/p_1^2 + 1/p_1$，$\partial v/\partial m = 1/p_1$。
:::
::: solution
$x_1 = -(\partial v/\partial p_1)/(\partial v/\partial m) = \bigl(m/p_1^2 - 1/p_1\bigr) / (1/p_1) = m/p_1 - 1$。又$\partial v/\partial p_2 = -1/p_2$，所以$x_2 = (1/p_2)/(1/p_1) = p_1/p_2$。于是$\mathbf{p}\cdot x = p_1(m/p_1 - 1) + p_2(p_1/p_2) = m - p_1 + p_1 = m$。瓦尔拉斯法则成立。（这个$v$并非对所有价格都由一个全局单调的$u$生成——若$m < p_1$，$x_1$为负——所以该公式适用于$m > p_1$的区域。）
:::
:::

::: exercise CES替代 {level=2}
利用[[#eq-ces-demand]]，取$\sigma = 2$、$p_2 = 1$、$m = 10$，计算$p_1 = 1$与$p_1 = 4$时的$x_1$。$x_1$的百分比变化是多少？与相同两个价格下的柯布-道格拉斯相比如何？
::: solution
在$p_1 = 1$时：分母为$1^{1-2} + 1 = 2$，$x_1 = 10 \cdot 1 / 2 = 5$。在$p_1 = 4$时：如[[#ex-ces]]，$x_1 = 1/2$。商品1的数量从5降到0.5，下降90%。柯布-道格拉斯：$x_1 = 5/p_1$，所以从5降到$1.25$，下降75%。更高的$\sigma$产生更大的数量反应，这就是“替代更容易”的含义。
:::
:::

::: exercise 由拉格朗日函数推导柯布-道格拉斯 {level=3}
设$u = x_1^a x_2^{1-a}$。写出拉格朗日函数，得到一阶条件，在不引用[[#prop-cd-demand]]的情况下推导[[#eq-cd-demand]]。然后计算$v(\mathbf{p}, m)$并应用罗伊恒等式还原$x_1$。
::: hint
如果愿意，可以先对$u$取对数：$\max a\ln x_1 + (1-a)\ln x_2$有相同的解。
:::
::: solution
$\mathcal{L} = a\ln x_1 + (1-a)\ln x_2 + \lambda(m - p_1 x_1 - p_2 x_2)$。一阶条件：$a/x_1 = \lambda p_1$，$(1-a)/x_2 = \lambda p_2$，以及预算约束。于是$p_1 x_1 = a/\lambda$，$p_2 x_2 = (1-a)/\lambda$，所以$m = 1/\lambda$，$\lambda = 1/m$。因此$x_1 = a m/p_1$，$x_2 = (1-a)m/p_2$。

间接效用：$v = (a m/p_1)^a ((1-a)m/p_2)^{1-a} = (a/p_1)^a ((1-a)/p_2)^{1-a} m$。于是$\partial v/\partial p_1 = -a v/p_1$，$\partial v/\partial m = v/m$，所以$-\,(\partial v/\partial p_1)/(\partial v/\partial m) = (a v/p_1)\cdot(m/v) = a m/p_1$，还原出$x_1$。
:::
:::

::: exercise 角点处的库恩-塔克条件 {level=3}
某消费者有$u = 2x_1 + \ln(1+x_2)$，价格$(1, 1)$，收入$m = 2$。证明没有内点满足一阶条件，并用库恩-塔克条件求出需求。
::: hint
计算$\mathrm{MRS}_{12} = u_1/u_2$并与$p_1/p_2$比较。然后检查两条坐标轴。
:::
::: solution
$u_1 = 2$，$u_2 = 1/(1+x_2)$，所以在每个组合处$\mathrm{MRS}_{12} = 2(1+x_2) \ge 2 > 1 = p_1/p_2$。内点条件$\mathrm{MRS}_{12} = p_1/p_2$不可能成立。

库恩-塔克条件：$u_i - \lambda p_i \le 0$，$x_i \ge 0$，互补松弛，以及$x_1 + x_2 = 2$。设$x_2 > 0$且$x_1 = 0$。那么$u_2 = \lambda p_2$给出$\lambda = 1/(1+x_2) \le 1$，而$u_1 \le \lambda p_1$给出$2 \le \lambda$，不可能成立。设两者都为正：那么$u_1 = \lambda p_1$与$u_2 = \lambda p_2$又回到不可能成立的内点一阶条件。剩下的情形是$x_2 = 0$，$x_1 = 2$。此时$u_1 = \lambda p_1$给出$\lambda = 2$，商品2的不等式为$u_2 = 1 \le \lambda p_2 = 2$，成立。需求为$(2, 0)$。直接比较：任何$x_2 > 0$、$x_1 = 2-x_2$的组合有$u = 2(2-x_2) + \ln(1+x_2) = 4 - 2x_2 + \ln(1+x_2) < 4$，因为对$x_2 > 0$有$\ln(1+x_2) < 2x_2$。
:::
:::
