大米价格上涨对购物者有两个后果。相对于豆子，大米更贵了，所以她转向豆子。并且她的预算集缩小了：在原来的组合下她变穷了，如果大米是正常品，她也会因此少买大米。马歇尔需求$x(\mathbf{p}, m)$把这两种效应混在一起。为了把它们拆开，我们求解一个不同的问题——以尽可能低的花费达到一个*目标效用*——其解即**希克斯需求**，它在效用意义上保持实际收入不变。连接这两种需求的恒等式就是**斯勒茨基方程**，由欧根·斯勒茨基（Eugen Slutsky）于1915年推导，是应用需求分析的核心事实。

同一个对偶问题产生了一种以货币度量的福利指标。在新价格下能够恢复原效用的额外现金是**补偿变化**；在原价格下消费者为避免这一变化而愿意放弃的现金是**等价变化**。二者都是希克斯曲线下方的面积。消费者剩余，即马歇尔曲线下方的面积，位于二者之间，并在收入效应消失时与二者都重合。

本章与[[microeconomics/consumer-choice]]互为对偶。数学引擎是包络定理（[[mathematical-economics/comparative-statics]]）。记号：马歇尔需求$x(\mathbf{p}, m)$，希克斯需求$h(\mathbf{p}, u)$，间接效用$v(\mathbf{p}, m)$，支出$e(\mathbf{p}, u)$。

## 支出最小化

::: definition 支出最小化问题 {#def-emp}
给定$u$以及$u$值域中的目标效用$\bar u$，**支出最小化问题**（EMP）是

$$
\min_{\mathbf{x} \ge \mathbf{0}} \mathbf{p}\cdot\mathbf{x} \quad\text{约束为}\quad u(\mathbf{x}) \ge \bar u.
$$ {#eq-emp}

其解$h(\mathbf{p}, \bar u)$称为**希克斯需求（补偿需求）**。该问题的值是**支出函数**$e(\mathbf{p}, \bar u) = \mathbf{p}\cdot h(\mathbf{p}, \bar u)$。
:::

几何：仍与无差异曲线$u = \bar u$接触的最低预算线。在内点切点处，条件仍是$\mathrm{MRS}_{ij} = p_i/p_j$，但第二个方程是$u(\mathbf{x}) = \bar u$，而不是$\mathbf{p}\cdot\mathbf{x} = m$。斜率相同，约束不同。

拉格朗日函数为$\mathcal{L} = \mathbf{p}\cdot\mathbf{x} + \mu\bigl(\bar u - u(\mathbf{x})\bigr)$。一阶条件$p_i = \mu u_i$与$u_i = \lambda p_i$（$\lambda = 1/\mu$）相同。两个问题具有相同的内点切点条件；它们的区别在于保持什么不变。

::: proposition 对偶恒等式 {#prop-duality}
设$u$连续、严格递增且严格拟凹，从而两个问题都有唯一解。那么

$$
h(\mathbf{p}, u) = x\bigl(\mathbf{p},\, e(\mathbf{p}, u)\bigr), \qquad x(\mathbf{p}, m) = h\bigl(\mathbf{p},\, v(\mathbf{p}, m)\bigr),
$$ {#eq-duality}

并且$e(\mathbf{p}, v(\mathbf{p}, m)) = m$，$v(\mathbf{p}, e(\mathbf{p}, u)) = u$。希克斯需求是在调整消费者收入以使效用保持在$u$时她会购买的东西；马歇尔需求是在她实际达到的效用水平上的希克斯需求。
:::

::: proof
令$\mathbf{x}^* = x(\mathbf{p}, m)$。那么$u(\mathbf{x}^*) = v(\mathbf{p}, m)$且$\mathbf{p}\cdot\mathbf{x}^* = m$。组合$\mathbf{x}^*$对目标为$v(\mathbf{p}, m)$的EMP是可行的，所以$e(\mathbf{p}, v(\mathbf{p}, m)) \le m$。如果不等式严格成立，就存在一个仍能带来$v(\mathbf{p}, m)$的更便宜的组合；加上剩余的现金并利用单调性，就能在UMP中超过$v(\mathbf{p}, m)$，矛盾。因此$e(\mathbf{p}, v) = m$，并由唯一性得$h(\mathbf{p}, v) = x(\mathbf{p}, m)$。另一对恒等式是角色互换后的同一论证。
:::

::: example 柯布-道格拉斯的希克斯需求 {#ex-cd-hicks}
对$u = x_1^a x_2^{1-a}$，支出函数与希克斯需求为

$$
e(\mathbf{p}, u) = \frac{u\, p_1^a p_2^{1-a}}{a^a (1-a)^{1-a}},\qquad
h_1(\mathbf{p}, u) = a\,\frac{e(\mathbf{p}, u)}{p_1},\qquad
h_2(\mathbf{p}, u) = (1-a)\,\frac{e(\mathbf{p}, u)}{p_2}.
$$ {#eq-cd-hicks}

取$a = 1/2$，于是$e = 2u\sqrt{p_1 p_2}$，$h_1 = u\sqrt{p_2/p_1}$。在$p_1 = 1$、$p_2 = 1$、$m = 8$时，消费者达到$v = 4$（因为$v = m/(2\sqrt{p_1 p_2})$）。计算原价格下以及$p_1' = 4$时的$h_1$。
::: solution
在$(1,1)$且$u = 4$时：$h_1 = 4\sqrt{1/1} = 4$，等于马歇尔需求$x_1 = 8/(2\cdot 1) = 4$。在$p_1' = 4$时：$h_1 = 4\sqrt{1/4} = 2$。得到补偿的消费者获得足够的额外现金以保持在$u = 4$，当大米价格变为四倍时，她把大米消费从4减到2。未得到补偿的消费者收入仍为8，减得更多：$x_1(4, 1, 8) = 8/(2\cdot 4) = 1$。
:::
:::

从2到1的额外减少就是收入效应。把这一拆分说精确，是下一节的内容。

## 谢泼德引理与替代矩阵

::: theorem 谢泼德引理 {#thm-shephard}
如果$e$在$(\mathbf{p}, u)$处可微，那么

$$
h_i(\mathbf{p}, u) = \frac{\partial e}{\partial p_i}(\mathbf{p}, u).
$$ {#eq-shephard}

因此，$e$关于$\mathbf{p}$是凹的、关于$\mathbf{p}$是1次齐次的、关于$u$递增、关于每个$p_i$非减，而替代矩阵$D_p h(\mathbf{p}, u) = D_{pp}^2 e(\mathbf{p}, u)$是对称、半负定的，并满足$D_p h(\mathbf{p}, u)\,\mathbf{p} = \mathbf{0}$。
:::

::: proof
包络：EMP的拉格朗日函数为$\mathbf{p}\cdot\mathbf{x} + \mu(u - u(\mathbf{x}))$；在$\mathbf{x}$与$\mu$保持其最优值的情况下，它对$p_i$的导数为$x_i = h_i$。齐次性：$e(\lambda\mathbf{p}, u) = \lambda e(\mathbf{p}, u)$，因为EMP的可行集不依赖于价格，而目标函数按比例缩放。将这一恒等式在$\lambda = 1$处对$\lambda$求导并利用谢泼德引理，得到$\mathbf{p}\cdot h = e$，这我们已经知道；对$p$求导则得到$D_p h\,\mathbf{p} = \mathbf{0}$（希克斯需求关于$\mathbf{p}$零次齐次）。关于$\mathbf{p}$的凹性：$e(\mathbf{p}, u) = \min_{\mathbf{x}: u(\mathbf{x})\ge u} \mathbf{p}\cdot\mathbf{x}$是$\mathbf{p}$的一族线性函数的最小值，因而是凹的。凹的$C^2$函数有半负定的黑塞矩阵；这个黑塞矩阵就是$D_p h$，并且由杨定理，它是对称的。
:::

$D_p h$的半负定性就是**补偿需求定律**：在效用保持不变时，$h_i$不会随$p_i$上升。自替代项$\partial h_i/\partial p_i \le 0$。非对角项$\partial h_i/\partial p_j$可正可负（为正时是净替代品，为负时是净互补品），但对称性$\partial h_i/\partial p_j = \partial h_j/\partial p_i$是马歇尔交叉导数并不遵守的一个限制。

::: warning 希克斯需求不可观测
没有人会报告自己走进商店时带着多少效用。$h(\mathbf{p}, u)$是构造出来的，或者由$x(\mathbf{p}, m)$加上收入调整得到，或者由设定的$u$得到。把市场需求曲线当作福利分析中“那条”需求曲线的图，是把马歇尔需求$x(\mathbf{p}, m)$当作希克斯需求来用。只有当收入效应为零时（拟线性效用），这一误差才为零。接下来两节将量化这一差距。
:::

## 斯勒茨基方程

固定除$p_i$以外的所有价格，并固定收入$m$。当$p_i$变化时，马歇尔需求出于两个原因而变动：预算线转动（相对价格），以及消费者的实际收入变化。对偶性说$x_i(\mathbf{p}, m) = h_i(\mathbf{p}, v(\mathbf{p}, m))$。对$p_j$求导。

::: theorem 斯勒茨基方程 {#thm-slutsky}
如果$h$与$v$可微，

$$
\frac{\partial x_i}{\partial p_j}(\mathbf{p}, m) = \frac{\partial h_i}{\partial p_j}\bigl(\mathbf{p}, v(\mathbf{p}, m)\bigr) - x_j(\mathbf{p}, m)\,\frac{\partial x_i}{\partial m}(\mathbf{p}, m).
$$ {#eq-slutsky}

右边第一项是**替代效应**；第二项是**收入效应**。写成矩阵形式，$D_p x = D_p h - (\partial x/\partial m)\, x^{\T}$。
:::

::: proof
将$x_i(\mathbf{p}, m) = h_i(\mathbf{p}, v(\mathbf{p}, m))$对$p_j$求导：

$$
\frac{\partial x_i}{\partial p_j} = \frac{\partial h_i}{\partial p_j} + \frac{\partial h_i}{\partial u}\cdot\frac{\partial v}{\partial p_j}.
$$

罗伊恒等式给出$\partial v/\partial p_j = -x_j\,\partial v/\partial m$。对偶性还给出$h_i(\mathbf{p}, u) = x_i(\mathbf{p}, e(\mathbf{p}, u))$，所以$\partial h_i/\partial u = (\partial x_i/\partial m)\,(\partial e/\partial u)$。又因为$e(\mathbf{p}, v(\mathbf{p}, m)) = m$，有$\partial e/\partial u \cdot \partial v/\partial m = 1$。合起来，$(\partial h_i/\partial u)(\partial v/\partial p_j) = -x_j\,\partial x_i/\partial m$，这就是[[#eq-slutsky]]。
:::

对于自价格变化（$i = j$），替代效应为负（谢泼德）。收入效应$-x_i \partial x_i/\partial m$的符号与$\partial x_i/\partial m$相反：

- **正常品**（$\partial x_i/\partial m > 0$）：收入效应强化替代效应。马歇尔需求比希克斯需求下倾得更陡。
- **低档品**（$\partial x_i/\partial m < 0$）：收入效应与替代效应方向相反。马歇尔需求比希克斯需求平坦；如果收入效应占优，则$\partial x_i/\partial p_i > 0$：这是**吉芬商品**。

吉芬商品必然是低档品，但低档品不一定是吉芬商品。吉芬行为是对一种已经占据很大预算份额$x_i$的商品的大收入效应，使$x_i \partial x_i/\partial m$能够超过$\partial h_i/\partial p_i$。

::: example 斯勒茨基分解的数值算例 {#ex-slutsky-num}
继续使用$u = \sqrt{x_1 x_2}$，$(p_1, p_2, m) = (1, 1, 8)$，于是$x = (4, 4)$，$v = 4$。商品1的价格上升到$4$。利用[[#ex-cd-hicks]]，把$x_1$的变化分解为替代效应与收入效应（希克斯分解，以原效用为准）。
::: solution
原马歇尔需求：$x_1(1, 1, 8) = 4$。新马歇尔需求：$x_1(4, 1, 8) = 1$。总变化$\Delta x_1 = -3$。

原效用下的希克斯需求：$h_1(1, 1, 4) = 4$，$h_1(4, 1, 4) = 2$。替代效应：$2 - 4 = -2$。

收入效应：新马歇尔需求减去新希克斯需求，$1 - 2 = -1$。（等价地：在新价格下恢复$u = 4$所需的收入为$e(4, 1, 4) = 2\cdot 4\cdot 2 = 16$，所以以货币度量，消费者穷了$8$个单位；在新价格下失去$8$单位收入对商品1的恩格尔效应为$x_1(4, 1, 16) - x_1(4, 1, 8) = 2 - 1 = 1$，收入效应是它的相反数。）

检验：$-2 + (-1) = -3$。商品1是正常品，所以两部分都为负，马歇尔需求比希克斯需求下降得更多。
:::
:::

**斯勒茨基补偿**需求使用原*组合的花费*而不是原效用：把收入调整为$p'\cdot x(\mathbf{p}, m)$，使原组合恰好仍买得起。对于小的变化，两种补偿一致；对于离散的变化，它们相差一个二阶项。进入福利分析的是希克斯补偿。显示偏好检验能够使用的是斯勒茨基补偿，因为它是可观测的。

::: widget plot
f: 4/x; 4/sqrt(x)
x: 0.4, 8
y: 0, 12
labels: \text{马歇尔需求 } x_1=4/p_1; \text{希克斯需求 } h_1=4/\sqrt{p_1}
caption: 来自[[#ex-slutsky-num]]的商品1需求作为$p_1$的函数，$p_2=1$，原效用$u=4$（于是在$p_1=1$时原收入$m=8$）。马歇尔需求$x_1=4/p_1$（收入固定为8）；希克斯需求$h_1=4/\sqrt{p_1}$（效用固定为4）。在$p_1=1$时两条曲线交于$4$；在$p_1=4$时，马歇尔需求为$1$，希克斯需求为$2$。竖直差距就是收入效应。希克斯曲线更平坦，对正常品而言必然如此：$\lvert\partial h/\partial p\rvert \le \lvert\partial x/\partial p\rvert$。
:::

::: quiz
如果商品$i$是吉芬商品，由斯勒茨基方程可以推出哪个说法？
- [ ] 替代效应$\partial h_i/\partial p_i$为正
- [x] 商品$i$是低档品，且收入效应超过替代效应
- [ ] 希克斯需求向上倾斜
- [ ] 该商品的预算份额必定很小
::: solution
谢泼德引理仍给出$\partial h_i/\partial p_i \le 0$；补偿需求不可能向上倾斜。要使马歇尔需求向上倾斜，$-x_i \partial x_i/\partial m$必须为正，且绝对值大于$\partial h_i/\partial p_i$，所以$\partial x_i/\partial m < 0$（低档品），并且$x_i$必须大到足以使乘积占优。*小*的预算份额使吉芬行为更难而不是更容易出现。
:::
:::

## 度量福利：CV、EV与消费者剩余

在收入固定为$m$的情况下，价格从$\mathbf{p}^0$变为$\mathbf{p}^1$，使消费者从$u^0 = v(\mathbf{p}^0, m)$移到$u^1 = v(\mathbf{p}^1, m)$。对这一移动有两种标准的货币度量。

::: definition 补偿变化与等价变化 {#def-cv-ev}
这一变化的**补偿变化**是在新价格下恢复原效用所需的额外收入，

$$
\mathrm{CV} = e(\mathbf{p}^1, u^0) - e(\mathbf{p}^1, u^1) = e(\mathbf{p}^1, u^0) - m.
$$ {#eq-cv}

**等价变化**是消费者在原价格下为避免这一变化而愿意放弃的收入（或者说，在原价格下达到新效用所需的收入调整），

$$
\mathrm{EV} = e(\mathbf{p}^0, u^0) - e(\mathbf{p}^0, u^1) = m - e(\mathbf{p}^0, u^1).
$$ {#eq-ev}

由谢泼德引理，二者都是希克斯需求的积分。对单个价格$p_i$从$p_i^0$上升到$p_i^1$，

$$
\mathrm{CV} = \int_{p_i^0}^{p_i^1} h_i(\mathbf{p}, u^0)\,\mathrm{d}p_i,\qquad
\mathrm{EV} = \int_{p_i^0}^{p_i^1} h_i(\mathbf{p}, u^1)\,\mathrm{d}p_i.
$$ {#eq-cv-integral}
:::

这里的符号约定是：当消费者*受损*时（价格上涨、征税），CV与EV为正。有些教材把符号反过来，讲的是为获得收益而愿意支付的金额。重要的是选定一种约定并坚持下去；本课程使用“正值=需要补偿”。

**消费者剩余**是马歇尔需求下的对应物，

$$
\Delta\mathrm{CS} = \int_{p_i^0}^{p_i^1} x_i(\mathbf{p}, m)\,\mathrm{d}p_i.
$$ {#eq-cs}

它是普通需求曲线下方的面积。它是可观测的，这就是为什么[[principles/markets-and-welfare]]使用它；一般而言，它既不等于CV也不等于EV。

::: proposition CV、CS与EV的大小顺序 {#prop-cv-cs-ev}
对于*正常品*的自价格*上涨*，$\mathrm{CV} \ge \Delta\mathrm{CS} \ge \mathrm{EV} \ge 0$。对于价格*下降*，不等式反向（按我们的符号约定，此时三者都为负，且$\lvert\mathrm{EV}\rvert \ge \lvert\Delta\mathrm{CS}\rvert \ge \lvert\mathrm{CV}\rvert$）。如果偏好关于另一种商品是拟线性的，商品$i$的收入效应消失，于是$\mathrm{CV} = \Delta\mathrm{CS} = \mathrm{EV}$。
:::

::: proof
对于正常品，在$p_i^0$右侧，经过$u^0$的希克斯曲线位于马歇尔曲线之上，而马歇尔曲线又位于经过$u^1$的希克斯曲线之上（因为价格上涨后$u^1 < u^0$，而对正常品，希克斯需求随$u$递增）。从$p_i^0$到$p_i^1$积分即得大小顺序。拟线性：在内点处$\partial x_i/\partial m = 0$，所以斯勒茨基方程说$\partial x_i/\partial p_i = \partial h_i/\partial p_i$，三条曲线重合，三个积分也重合。
:::

::: example 价格上涨为四倍时的CV、EV与CS {#ex-cv-ev}
使用[[#ex-slutsky-num]]中的数字——$u = \sqrt{x_1 x_2}$，$p_2 = 1$，$m = 8$，$p_1$从$1$升到$4$——计算CV、EV与$\Delta\mathrm{CS}$。
::: solution
$u^0 = 4$，$u^1 = v(4, 1, 8) = 8/(2\cdot 2) = 2$。支出函数$e = 2u\sqrt{p_1 p_2}$。

$\mathrm{CV} = e(4, 1, 4) - 8 = 16 - 8 = 8$。在新价格下，消费者需要额外8单位收入才能回到$u = 4$。

$\mathrm{EV} = 8 - e(1, 1, 2) = 8 - 4 = 4$。在原价格下，她愿意支付4来避免这次涨价。

$\Delta\mathrm{CS} = \int_1^4 x_1(p_1, 1, 8)\,\mathrm{d}p_1 = \int_1^4 4/p_1\,\mathrm{d}p_1 = 4\ln 4 \approx 5.545$。

大小顺序$8 > 5.545 > 4$与[[#prop-cv-cs-ev]]对正常品的结论一致。这里马歇尔面积是一个不错的近似；但并不精确。对拟线性的$u = \ln x_1 + x_2$，三个数会完全相同。
:::
:::

::: example 拟线性下三种度量相等 {#ex-ql-cv}
设$u = \ln x_1 + x_2$，$p_2 = 1$，$m$足够大以保证内点解，于是$x_1 = 1/p_1$。商品1的价格从$1$升到$e$。计算CV、EV与$\Delta\mathrm{CS}$。
::: solution
内点需求不依赖于$m$或$u$，所以马歇尔曲线与两条希克斯曲线是同一条直角双曲线$h_1 = 1/p_1$。每个积分都是$\int_1^e (1/p_1)\,\mathrm{d}p_1 = \ln e - \ln 1 = 1$。因此$\mathrm{CV} = \mathrm{EV} = \Delta\mathrm{CS} = 1$。这就是用一个数表达的[[#prop-cv-cs-ev]]：当收入效应为零时，对哪条曲线积分都无所谓。
:::
:::

::: widget riemann
f: 4/x
a: 1
b: 4
n: 8
method: mid
x: 0.5, 5
y: 0, 5
caption: $\Delta\mathrm{CS} = \int_1^4 4/p_1\,\mathrm{d}p_1 = 4\ln 4 \approx 5.545$的中点黎曼和，即[[#ex-cv-ev]]中的马歇尔面积。增大$n$，和趋近于$4\ln 4$。相应的CV积分使用希克斯需求$h_1=4/\sqrt{p_1}$（面积$8$），EV积分使用$h_1=2/\sqrt{p_1}$（面积$4$）。消费者剩余位于二者之间。
:::

::: quiz
某拟线性消费者有$u = v(x_1) + x_2$，且为内点解。一项税收使$p_1$上升。应使用哪种福利度量？
- [ ] 只能用CV，因为税收需要补偿
- [ ] 只能用EV，因为它使用原价格
- [x] CV、EV或$\Delta\mathrm{CS}$中任何一个；它们相等
- [ ] 都不行，因为拟线性是序数的
::: solution
内点处的拟线性消除了商品1的收入效应，所以马歇尔曲线与两条希克斯曲线重合，三个积分是同一个数。拟线性是一种基数化，但三种货币度量的*相等*是偏好关系的性质（平行的无差异曲线），而不是某个特定$u$的性质。
:::
:::

## 图解收入效应与替代效应，以及吉芬商品的证据

在无差异曲线图中画出的离散价格下降的**希克斯分解**，是标准的两步图：先让预算线沿原无差异曲线转动（替代效应，$A \to B$），再把它平行外移到新预算线（收入效应，$B \to C$）。对于价格*上涨*，平行移动是向内的。如果在$x_1$轴上$C$位于$A$的左边，该商品是普通商品；如果$C$位于$A$的右边，它就是吉芬商品。

吉芬行为在数据中很少见，因为它需要大的预算份额、低档性以及小的替代效应（缺乏替代品）。罗伯特·吉芬（Robert Giffen）关于19世纪英国面包的原始论断从未得到很好的记录。Jensen与Miller（2008，《美国经济评论》）在湖南省城市贫困家庭中发现了大米的吉芬行为：随机补贴大米*减少*了那些贫穷但还没有穷到只吃大米的家庭的大米消费。估计出的吉芬反应集中在这一区间内，正如理论所预测的那样。这是一个真实的现象，也是一个范围狭窄的现象。

没有吉芬行为的低档性很常见：公共汽车出行、廉价肉块，以及（在某些样本中）收入增长超出吉芬区间后的大米，都有向下倾斜的恩格尔曲线和向下倾斜的马歇尔需求。替代效应胜出。

::: history
**1915年，欧根·斯勒茨基（Eugen Slutsky）。** 发表于《经济学家杂志》（*Giornale degli Economisti*）的《论消费者预算理论》（*Sulla teoria del bilancio del consumatore*）以需求导数的形式推导了[[#eq-slutsky]]。直到20世纪30年代R. G. D.艾伦（R. G. D. Allen）与约翰·希克斯（John Hicks）重新发现这一分解之前，这篇论文在英语世界几乎无人知晓。

**1939年，约翰·希克斯（John Hicks）。** 《价值与资本》（*Value and Capital*）定义了补偿变化与等价变化，并使替代效应与收入效应的无差异曲线图解流行起来。希克斯使用的是效用不变（希克斯）补偿；斯勒茨基使用的是组合不变补偿。

**1942年，约翰·希克斯（John Hicks）。** 《消费者剩余的一般化理论》（*The generalised theory of consumer's surplus*）把CV、EV与马歇尔剩余联系起来；哈罗德·霍特林（Harold Hotelling，1938）已经处理过相关的需求线积分。

**1980年，安格斯·迪顿（Angus Deaton）与约翰·米尔鲍尔（John Muellbauer）。** 几乎理想需求系统使斯勒茨基矩阵成为对估计的预算份额方程的一组可检验约束，把[[#thm-slutsky]]变成了应用计量经济学。
:::

## 后续内容

有了$x(\mathbf{p}, m)$、$h(\mathbf{p}, u)$、$v$与$e$，对两种商品和现金收入而言，消费者的分析工具就完整了。接下来两章讨论两种推广：预算可以是*禀赋*而不是现金，劳动供给与储蓄就是这样建立的（[[microeconomics/labour-and-intertemporal-choice]]）；“商品”可以是依状态而定的消费，这就是期望效用（[[microeconomics/uncertainty]]）。在企业一方，EMP变为成本最小化，谢泼德引理变为成本函数的导数（[[microeconomics/production-and-cost]]）。[[public-economics/efficiency-costs-of-taxation]]与[[principles/markets-and-welfare]]中对税收、补贴与价格管制的福利比较，归根结底是CV或EV的比较；[[microeconomics/welfare-theorems]]中的福利第一定理说明了在什么情况下未经补偿的市场配置已经使这样的某种度量达到最大。

::: summary
- EMP在$u(\mathbf{x}) \ge \bar u$约束下最小化$\mathbf{p}\cdot\mathbf{x}$。其解是希克斯需求$h(\mathbf{p}, u)$；其值是支出函数$e(\mathbf{p}, u)$。
- 对偶性：$h(\mathbf{p}, u) = x(\mathbf{p}, e(\mathbf{p}, u))$，$x(\mathbf{p}, m) = h(\mathbf{p}, v(\mathbf{p}, m))$。谢泼德引理：$h = \nabla_p e$。替代矩阵$D_p h$对称且半负定。
- 斯勒茨基方程$\partial x_i/\partial p_j = \partial h_i/\partial p_j - x_j \partial x_i/\partial m$把每个马歇尔价格效应拆分为替代效应（效用不变）与收入效应。吉芬商品是收入效应占优的低档品。
- CV是$h(\cdot, u^0)$的积分；EV是$h(\cdot, u^1)$的积分；$\Delta\mathrm{CS}$是$x(\cdot, m)$的积分。对于正常品的价格上涨，$\mathrm{CV} \ge \Delta\mathrm{CS} \ge \mathrm{EV}$。拟线性使三者相等。
- 希克斯需求不能直接观测；马歇尔需求可以。由马歇尔面积算出的福利数值是近似值，只有在收入效应为零时才精确。
:::

## 习题

::: exercise 读出希克斯需求 {level=1 check="2"}
由[[#ex-cd-hicks]]，取$a = 1/2$、$u = 4$，在$p_1 = 4$、$p_2 = 1$时$h_1$是多少？（输入数量。）
::: solution
$h_1 = u\sqrt{p_2/p_1} = 4 \sqrt{1/4} = 2$。
:::
:::

::: exercise 支出函数 {level=1 check="16"}
在相同偏好下，计算$e((4, 1), 4)$。（输入支出。）
::: solution
$e = 2u\sqrt{p_1 p_2} = 8\sqrt{4} = 16$。用谢泼德引理检验：$h_1 = 2$，$h_2 = u\sqrt{p_1/p_2} = 4\cdot 2 = 8$，而$4\cdot 2 + 1\cdot 8 = 16$。
:::
:::

::: exercise 收入效应的符号 {level=1}
当$p_1$上升时，某消费者对商品1的马歇尔需求从10降到7，而原效用下的希克斯需求从10降到8。商品1是正常品还是低档品？收入效应是多少？
::: solution
替代效应$= 8-10 = -2$。总效应$= -3$。收入效应$= -3-(-2) = -1 < 0$。对于自价格上涨，负的收入效应意味着$\partial x_1/\partial m > 0$：消费者因为变穷而少买。商品1是正常品。
:::
:::

::: exercise 某一点上的斯勒茨基方程 {level=2}
对$a = 1/2$的柯布-道格拉斯，在$(p_1, p_2, m) = (2, 1, 12)$处有$x_1 = 3$。计算$\partial x_1/\partial p_1$、$\partial x_1/\partial m$、收入效应项$x_1 \partial x_1/\partial m$以及替代项$\partial h_1/\partial p_1$。
::: solution
$x_1 = m/(2p_1)$，所以$\partial x_1/\partial p_1 = -m/(2p_1^2) = -12/8 = -1.5$，$\partial x_1/\partial m = 1/(2p_1) = 1/4$。收入效应项$x_1 \partial x_1/\partial m = 3\cdot 1/4 = 0.75$。斯勒茨基方程：$\partial h_1/\partial p_1 = \partial x_1/\partial p_1 + x_1 \partial x_1/\partial m = -1.5 + 0.75 = -0.75$。（检验：$\partial h_1/\partial p_1 = -a(1-a)m/p_1^2 = -(1/4)\cdot 12/4 = -0.75$。）
:::
:::

::: exercise 线性需求的消费者剩余 {level=2 check="6"}
某拟线性消费者的内点反需求为$p_1 = 8 - x_1$。价格从$6$降到$4$。计算剩余增加$\Delta\mathrm{CS} = -\mathrm{CV}$（三种度量重合）。（输入增加量。）
::: solution
需求量从$x_1(6) = 2$增加到$x_1(4) = 4$。剩余增加是梯形面积$\int_4^6 (8-p)\,\mathrm{d}p = \bigl[8p - p^2/2\bigr]_4^6 = (48-18) - (32-8) = 30-24 = 6$。等价地，上下底为$2$与$4$、高为$2$的梯形面积为$(2+4)/2 \cdot 2 = 6$。
:::
:::

::: exercise 由支出函数求CV与EV {level=2}
利用$e(\mathbf{p}, u) = 2u\sqrt{p_1 p_2}$以及[[#ex-cv-ev]]中的数字（$m = 8$，$p_2 = 1$，$p_1$从$1$升到$4$），不查答案，由[[#eq-cv]]与[[#eq-ev]]重新计算CV与EV。确认$\mathrm{CV} > \Delta\mathrm{CS} > \mathrm{EV}$。
::: solution
$u^0 = 8/(2\sqrt{1}) = 4$，$u^1 = 8/(2\sqrt{4}) = 2$。于是$\mathrm{CV} = e((4,1), 4) - 8 = 16-8 = 8$，$\mathrm{EV} = 8 - e((1,1), 2) = 8-4 = 4$。而$\Delta\mathrm{CS} = 4\ln 4 \approx 5.545$，严格位于$4$与$8$之间。
:::
:::

::: exercise 柯布-道格拉斯的谢泼德引理 {level=3}
从$e(\mathbf{p}, u) = u\, p_1^a p_2^{1-a} / \bigl(a^a (1-a)^{1-a}\bigr)$出发，计算$\partial e/\partial p_1$，并证明它等于$h_1 = a\, e/p_1$。然后再求一次导数得到$\partial h_1/\partial p_1$，并验证它为负。
::: hint
对数求导：$\partial e/\partial p_1 = (a/p_1)\, e$。
:::
::: solution
取$\ln e = \ln u + a\ln p_1 + (1-a)\ln p_2 - \text{常数}$，得$\partial\ln e/\partial p_1 = a/p_1$，所以$\partial e/\partial p_1 = a e/p_1 = h_1$。于是

$$
\frac{\partial h_1}{\partial p_1} = a\cdot\frac{(\partial e/\partial p_1)\, p_1 - e}{p_1^2} = a\cdot\frac{a e - e}{p_1^2} = -\frac{a(1-a)e}{p_1^2} < 0.
$$

在马歇尔点处$e = m$，这就是$-a(1-a)m/p_1^2$，即[[#ex-slutsky-num]]与前面求导习题中使用的替代项。
:::
:::

::: exercise 商品何时是吉芬商品？ {level=3}
某消费者有$x_1(\mathbf{p}, m) = 3m/p_1 - 10\, p_2/p_1$（一个线性需求系统，定义在该式为正、且可以用$x_2$补全瓦尔拉斯法则的区域上）。计算$\partial x_1/\partial p_1$与$\partial x_1/\partial m$。对哪些$(p_1, p_2, m)$值，商品1是吉芬商品？是低档品？确认吉芬商品蕴含低档品。
::: hint
吉芬商品意味着$\partial x_1/\partial p_1 > 0$；低档品意味着$\partial x_1/\partial m < 0$。
:::
::: solution
$\partial x_1/\partial p_1 = -3m/p_1^2 + 10 p_2/p_1^2 = (10 p_2 - 3m)/p_1^2$，$\partial x_1/\partial m = 3/p_1 > 0$。在$p_1 > 0$上收入导数总为正，所以商品1从不是低档品，因而也从不是吉芬商品。事实上，$\partial x_1/\partial p_1 > 0$要求$m < (10/3) p_2$，但此时$x_1 = (3m - 10 p_2)/p_1 < 0$，超出了这一式子作为需求的区域。两个限制是一致的：凡$x_1 > 0$之处都有$3m > 10 p_2$，因而$\partial x_1/\partial p_1 < 0$。收入斜率为正的线性需求在其取正值的定义域上不可能是吉芬商品。
:::
:::

::: exercise 拟线性下CV与EV相等 {level=3}
设$u = v(x_1) + x_2$，$v' > 0$，$v'' < 0$，$p_2 = 1$。设内点解$x_1(p_1)$与$m$无关。利用支出函数证明，对$p_1$的变化，$\mathrm{CV} = \mathrm{EV}$。
::: hint
支出函数为$e(p_1, u) = p_1 x_1(p_1) + \bigl(u - v(x_1(p_1))\bigr)$，而$x_1$不依赖于$u$。
:::
::: solution
在内点最优处$v'(x_1) = p_1$，所以$x_1 = x_1(p_1)$只由$p_1$决定。于是$x_2 = e - p_1 x_1$且$u = v(x_1) + x_2$，因此$e(p_1, u) = p_1 x_1(p_1) + u - v(x_1(p_1))$。对于收入为$m$时的变化$p_1^0 \to p_1^1$，

$$
\mathrm{CV} = e(p_1^1, u^0) - m = p_1^1 x_1(p_1^1) + u^0 - v(x_1(p_1^1)) - m,
$$

而$m = e(p_1^0, u^0) = p_1^0 x_1(p_1^0) + u^0 - v(x_1(p_1^0))$，所以

$$
\mathrm{CV} = \bigl[p_1^1 x_1(p_1^1) - v(x_1(p_1^1))\bigr] - \bigl[p_1^0 x_1(p_1^0) - v(x_1(p_1^0))\bigr].
$$

对$\mathrm{EV} = m - e(p_1^0, u^1)$作同样的计算，得到完全相同的差，因为$u^1$以同样的方式被消去。由谢泼德引理，二者都等于$\int_{p_1^0}^{p_1^1} x_1(p)\,\mathrm{d}p$，因为$h_1 = x_1$与$u$无关。
:::
:::
