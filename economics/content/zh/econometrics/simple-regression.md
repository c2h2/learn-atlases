一家小企业记录了五个月的广告支出$x$（千货币单位）与销售额$y$（同样以千为单位）：

| 月份 | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| 广告$x$ | $2$ | $4$ | $6$ | $8$ | $10$ |
| 销售额$y$ | $3$ | $5$ | $8$ | $9$ | $13$ |

销售额随广告增加，大致沿一条直线。是哪一条直线？我们应把多大的额外销售额与多一单位广告联系起来？如果下个月的广告是$7$，我们应预测多少销售额？**简单线性回归**通过给点云拟合一条直线$y = \beta_0 + \beta_1 x + u$来回答这些问题。**普通最小二乘法**（OLS）选择使纵向差距平方和最小的直线。本章推导这一估计量，记录它总是满足的代数恒等式，解释系数，并引入$R^2$。统计性质——无偏性、高斯-马尔可夫定理、标准误——需要假定，我们在这里陈述这些假定，并在[[econometrics/multiple-regression]]和[[econometrics/inference]]中使用它们。

最小二乘的线性代数在数学图谱中（[最小二乘](/a/maths/lesson.php?c=linear-algebra&l=least-squares&lang=zh)）；统计线性模型在[回归](/a/maths/lesson.php?c=statistics&l=regression&lang=zh)中。我们沿用伍德里奇（Wooldridge）的记号：$y = \beta_0 + \beta_1 x + u$，误差为$u$，残差为$\hat u$。

## 总体模型

::: definition 简单线性回归 {#def-slr}
总体的**简单线性回归模型**为

$$
y = \beta_0 + \beta_1 x + u,
$$ {#eq-slr}

其中$y$是**因变量**，$x$是**解释变量**，$u$是**误差**（或**扰动项**），$\beta_0$是**截距**，$\beta_1$是**斜率**。斜率是与$x$变化一个单位相联系的、其他条件不变时$y$的变化：若保持$u$不变，则$\Delta y = \beta_1 \Delta x$。
:::

误差$u$代表了其他所有使$y$变动的因素：遗漏变量、$y$的测量误差以及真正的随机性。它不是残差；残差只有在我们得到估计值之后才出现。[[#eq-slr]]有两种并列的解释。作为$\E(y \mid x)$的**线性近似**，这个方程是穿过散点的一条描述性曲线。作为**因果模型**，$\beta_1$是一个改变$x$而不改变$u$中任何东西的干预的效应。OLS的代数在两种解读下相同；使$\hat\beta_1$成为因果$\beta_1$的良好估计量的假定则更强，正如[[econometrics/economic-data]]所强调的。

要讨论估计，我们需要一个由$n$对$(x_i, y_i)$组成的样本和一份假定清单。按照伍德里奇的做法，简单回归的清单是SLR.1–SLR.5。

::: definition 假定SLR.1–SLR.4 {#def-slr-assumptions}
**SLR.1（线性）。**总体为[[#eq-slr]]。

**SLR.2（随机抽样）。**样本$\{(x_i, y_i)\}_{i=1}^n$独立同分布地取自该总体。

**SLR.3（$x$有变异）。**$S_{xx} = \sum_{i=1}^n (x_i - \bar x)^2 > 0$：解释变量在样本中不是常数。

**SLR.4（零条件均值）。**$\E(u \mid x) = 0$。等价地，$\E(y \mid x) = \beta_0 + \beta_1 x$。

SLR.4的一个较弱、有时更方便的版本是$\E(u) = 0$同时$\Cov(x, u) = 0$。SLR.4蕴含这一较弱的组合；反之不成立。
:::

SLR.4是实质性的经济假定。它说的是：一旦知道$x$，$y$的其余决定因素均值为零——不存在$x$大时$u$系统性地为正的倾向。$x$的随机分配凭设计提供了SLR.4。在观测数据中，它是关于现实世界的一个论断，而且往往是错的：这就是上一章的遗漏变量、反向因果与联立性问题。

第五个假定**SLR.5（同方差）**：$\Var(u \mid x) = \sigma^2$为常数，对于OLS的无偏性并不需要。它是通常的方差公式和高斯-马尔可夫定理所需要的。我们在使用它时再陈述。

::: remark 固定$x$与随机$x$
有些处理把$x_i$视为非随机的（在重复样本中固定），如同在选定剂量的设计实验中那样。这时SLR.2被$u_i$的独立性所代替，SLR.4被$\E(u_i) = 0$所代替。OLS公式不变，下面的代数也写成对两种解读都适用的形式。对于观测数据，更自然的做法是把$(x, y)$视为联合随机的，这是我们遵循的约定。
:::

## 普通最小二乘法

给定一个样本，每一对候选$(b_0, b_1)$都产生拟合值$b_0 + b_1 x_i$和残差$y_i - b_0 - b_1 x_i$。最小二乘选择使残差平方和最小的那一对。

::: theorem 简单回归中的OLS估计量 {#thm-ols-simple}
假定SLR.3成立。$Q(b_0, b_1) = \sum_{i=1}^n (y_i - b_0 - b_1 x_i)^2$的唯一最小值点为

$$
\hat\beta_1 = \frac{S_{xy}}{S_{xx}} = \frac{\sum_i (x_i - \bar x)(y_i - \bar y)}{\sum_i (x_i - \bar x)^2}, \qquad \hat\beta_0 = \bar y - \hat\beta_1 \bar x,
$$ {#eq-ols}

其中$\bar x = n^{-1}\sum_i x_i$，$\bar y = n^{-1}\sum_i y_i$。等价地，$\hat\beta_1 = s_{xy}/s_x^2$，即样本协方差与$x$的样本方差之比。
:::

::: proof
这是一个二元无约束最小化问题（[[mathematical-economics/unconstrained-optimisation]]）。偏导数（**正规方程**）为

$$
\frac{\partial Q}{\partial b_0} = -2\sum_i (y_i - b_0 - b_1 x_i) = 0, \qquad \frac{\partial Q}{\partial b_1} = -2\sum_i x_i (y_i - b_0 - b_1 x_i) = 0.
$$

第一个方程说明$\bar y = b_0 + b_1 \bar x$，因此$b_0 = \bar y - b_1 \bar x$。代入第二个方程：$\sum_i x_i \bigl(y_i - \bar y - b_1 (x_i - \bar x)\bigr) = 0$。利用$\sum_i (x_i - \bar x) = 0$，整理得$S_{xy} - b_1 S_{xx} = 0$。SLR.3给出$S_{xx} > 0$，因此$b_1 = S_{xy}/S_{xx}$。$Q$的黑塞矩阵是正定的（其一阶顺序主子式为$2n > 0$，行列式为$4n S_{xx} > 0$），所以该临界点是唯一的最小值点。用配方法也能得到同样的结论，如[数学图谱中的推导](/a/maths/lesson.php?c=statistics&l=regression&lang=zh)。
:::

于是拟合值和残差为

$$
\hat y_i = \hat\beta_0 + \hat\beta_1 x_i, \qquad \hat u_i = y_i - \hat y_i.
$$

OLS可以由四个汇总量$\bar x, \bar y, S_{xx}, S_{xy}$手算得到，也可以用一步矩阵运算得到。设$X$是$n \times 2$矩阵，第一列全为1，第二列为$x_i$，$\mathbf{y}$是$y_i$构成的向量，则

$$
\hat{\boldsymbol\beta} = (X\T X)^{-1} X\T \mathbf{y},
$$ {#eq-ols-matrix}

从[[econometrics/multiple-regression]]起我们将一直使用这个公式。对一个回归元，它恰好就是[[#eq-ols]]。在`numpy`中，无需任何统计软件包：

```python
import numpy as np
X = np.column_stack([np.ones(n), x])
beta_hat = np.linalg.inv(X.T @ X) @ X.T @ y
```

（数值上更稳定的`np.linalg.lstsq(X, y, rcond=None)`不构造$X\T X$而求解同一个最小二乘问题。对于本课程中的小$n$，两者在许多位小数上一致。）

::: example 广告与销售额：手算 {#ex-advertising}
对引言中的五个月数据拟合OLS。
::: solution
$n = 5$，$\bar x = 6$，$\bar y = 7.6$。$x$的离差为$-4,-2,0,2,4$，$y$的离差为$-4.6,-2.6,0.4,1.4,5.4$，因此

$$
S_{xx} = 16+4+0+4+16 = 40, \qquad S_{xy} = 18.4 + 5.2 + 0 + 2.8 + 21.6 = 48.
$$

所以$\hat\beta_1 = 48/40 = 1.2$，$\hat\beta_0 = 7.6 - 1.2\times 6 = 0.4$。拟合直线为$\hat y = 0.4 + 1.2 x$。在这个样本中，多一单位广告与多$1.2$单位销售额相联系。拟合值为$2.8, 5.2, 7.6, 10.0, 12.4$，残差为$0.2, -0.2, 0.4, -1.0, 0.6$，其和为零。在$x = 7$处，预测销售额为$0.4 + 1.2\times 7 = 8.8$。
:::
:::

::: widget regression
points: 2,3; 4,5; 6,8; 8,9; 10,13
degree: 1
x: 0, 12
y: 0, 16
caption: 广告数据与OLS直线$\hat y = 0.4 + 1.2x$。显示残差：OLS最小化的是那些正方形面积之和。上下拖动$x = 10$处的点——它比靠近$\bar x = 6$的点有更大的**杠杆**，因为$(x_i - \bar x)^2$更大——观察斜率如何摆动。
:::

::: example 五名工人：工资对受教育年数 {#ex-five-wages}
五名工人的受教育年数为$x = (8, 10, 12, 14, 16)$，工资为$y = (9, 11, 14, 16, 20)$。计算$\hat\beta_0$、$\hat\beta_1$以及$x = 14$处的残差。
::: solution
$\bar x = 12$，$\bar y = 14$，$S_{xx} = 40$，$S_{xy} = 54$，因此$\hat\beta_1 = 54/40 = 1.35$，$\hat\beta_0 = 14 - 1.35\times 12 = -2.2$。直线为$\hat y = -2.2 + 1.35 x$。在$x = 14$处，$\hat y = 16.7$，残差为$16 - 16.7 = -0.7$。截距$-2.2$是零年教育时的拟合工资，远在样本之外；它是线性拟合的副产品，而不是我们会使用的预测。
:::
:::

::: warning 不要把截距当作数据范围之外的预测
$\hat\beta_0$是$x = 0$处的拟合值。如果$x = 0$远离观测到的$x_i$——受教育年数、从不为零的价格、以$500$为中心的考试成绩——截距就是一种外推。代数上需要它（直线总要在某处穿过$y$轴），残差均值为零也需要它，但它本身并不是一个有意思的经济数字。斜率通常才是关注的对象。
:::

## OLS的代数性质

无论数据如何，只要SLR.3成立从而拟合存在，OLS的残差和拟合值就满足一小组恒等式。它们是会计关系，而不是统计：它们不需要SLR.4。

::: proposition 简单OLS的代数性质 {#prop-algebra}
对含截距的简单OLS拟合：

1. 残差之和为零：$\sum_i \hat u_i = 0$，因此$\overline{\hat u} = 0$且$\bar y = \overline{\hat y}$。
2. 残差与$x$以及拟合值正交：$\sum_i x_i \hat u_i = 0$且$\sum_i \hat y_i \hat u_i = 0$。
3. 拟合直线经过均值点$(\bar x, \bar y)$。
4. $\hat u$与$x$的样本相关系数为零。
:::

::: proof
(1)是第一个正规方程。(3)是$\hat\beta_0 = \bar y - \hat\beta_1 \bar x$的改写。(2)：$\sum_i x_i \hat u_i = 0$是第二个正规方程；于是$\sum_i \hat y_i \hat u_i = \hat\beta_0 \sum_i \hat u_i + \hat\beta_1 \sum_i x_i \hat u_i = 0$。(4)由(1)和(2)得出，因为$x$与$\hat u$的样本协方差是$\sum_i (x_i - \bar x)\hat u_i = \sum_i x_i \hat u_i - \bar x \sum_i \hat u_i = 0$的倍数。
:::

性质(4)说明了为什么残差对$x$的图永远不会显示*线性*趋势：OLS已经把这一趋势剔除了。这张图*能*显示的是弯曲、离散程度变化形成的扇形，或一个离群点——这些都是不信任简单线性拟合的理由。

斜率的一种有用改写将经常为我们所用：

$$
\hat\beta_1 = \sum_{i=1}^n w_i y_i, \qquad w_i = \frac{x_i - \bar x}{S_{xx}}.
$$ {#eq-linear-combo}

OLS是一个**线性估计量**：$y_i$的加权和，权重依赖于$x$而不依赖于$y$。权重之和为零且$\sum_i w_i x_i = 1$，这就是为什么在SLR.1–SLR.4下$\hat\beta_1$是$\beta_1$的无偏估计（见下一节）。远离$\bar x$的观测获得更大的$\lvert w_i\rvert$：它们有更大的**杠杆**。

## 拟合优度

这条直线捕捉了$y$的多少变异？把相对于均值的总平方和分解为拟合所解释的部分和剩余部分。

::: definition SST、SSE、SSR与$R^2$ {#def-r2}
记$\mathrm{SST} = \sum_i (y_i - \bar y)^2$，$\mathrm{SSE} = \sum_i \hat u_i^2$（**残差平方和**，有些教材也称SSR——我们保留SSE，取“误差”之意），$\mathrm{SSR} = \sum_i (\hat y_i - \bar y)^2$（**回归**平方和或**解释**平方和）。对含截距的回归，

$$
\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}, \qquad R^2 = \frac{\mathrm{SSR}}{\mathrm{SST}} = 1 - \frac{\mathrm{SSE}}{\mathrm{SST}}.
$$ {#eq-r2}

$R^2$是**决定系数**，即拟合直线所解释的$y$的样本变异的比例。在简单回归中，$R^2 = r_{xy}^2$。
:::

分解SST $=$ SSR $+$ SSE用到了$\sum_i \hat u_i(\hat y_i - \bar y) = 0$，即[[#prop-algebra]]。对含截距的回归，$R^2$总在$[0, 1]$之内。$R^2 = 1$意味着每个点都在直线上；$R^2 = 0$意味着$\hat\beta_1 = 0$，“拟合”是水平线$y = \bar y$。高$R^2$对于$\hat\beta_1$的因果解释既不必要也不充分，它也不是对SLR.4的检验。它是关于这个样本的描述性数字。

::: example 广告的$R^2$ {#ex-r2-advertising}
对[[#ex-advertising]]的数据，计算SST、SSR、SSE和$R^2$。
::: solution
$S_{yy} = \mathrm{SST} = 59.2$。由于$\mathrm{SSR} = \hat\beta_1 S_{xy} = 1.2 \times 48 = 57.6$，$\mathrm{SSE} = \sum_i \hat u_i^2 = 0.04+0.04+0.16+1+0.36 = 1.6$，我们有$59.2 = 57.6 + 1.6$，且$R^2 = 57.6/59.2 \approx 0.973$。销售额样本变异的约$97\%$由对广告的线性拟合所解释。只有五个点且散点紧密，这并不奇怪；它不是广告*导致*销售额的证据，而且一旦样本包含其他因素变动的月份，它就会下降。
:::
:::

::: quiz
$y$对$x$的简单回归得到$R^2 = 0.09$。哪个陈述是正确的？
- [ ] $\hat\beta_1$必定不显著。
- [ ] 线性模型设定有误。
- [x] 拟合直线解释了$y$样本变异的$9\%$；如果$n$很大且SLR.4成立，这与一个估计良好的、甚至是因果的斜率相容。
- [ ] $r_{xy} = 0.09$。
::: solution
$R^2 = r_{xy}^2$，所以$r_{xy} = \pm 0.3$，而不是$0.09$。在截面微观数据中（个人工资、企业投资），小的$R^2$是常态：$y$的大部分是其他因素。它本身既不说明$\hat\beta_1$噪声很大——那取决于$n$和$\Var(x)$——也不说明SLR.4不成立。
:::
:::

## 解释、单位与函数形式

如果$y$以千货币单位计、$x$以年计，那么$\hat\beta_1$的单位是千货币单位每年。把$x$乘以因子$a$（年换成月：$a = 1/12$）会使$\hat\beta_1$除以$a$；把$y$乘以$c$会使$\hat\beta_1$乘以$c$。拟合值、残差和$R^2$不随$x$的尺度变换而改变；它们按显然的方式随$y$缩放。始终要说明单位。

有三种函数形式会反复出现。它们仍然是*简单*回归：一个斜率，用[[#eq-ols]]估计，作用于$y$或$x$的某种变换。

- **水平-水平。**$y = \beta_0 + \beta_1 x + u$。$x$变化一个单位与$y$变化$\beta_1$个单位相联系。
- **对数-水平。**$\log y = \beta_0 + \beta_1 x + u$。对于较小的$\beta_1$，$x$变化一个单位近似地与$y$变化百分之$100\beta_1$相联系（*百分比*变化）。（精确数字是百分之$100(e^{\beta_1} - 1)$。）这就是明瑟方程中受教育年数的斜率：$\hat\beta_1 = 0.10$意味着每多一年教育工资大约高$10.5\%$，或作为线性近似说“$10\%$”。
- **对数-对数。**$\log y = \beta_0 + \beta_1 \log x + u$。$\beta_1$是一个**弹性**：$x$变化$1\%$与$y$变化$\beta_1\%$相联系。需求曲线常常写成这种形式。

二次项、交互项和虚拟变量需要不止一个回归元，属于[[econometrics/specification]]。函数形式的选择既是统计选择，也同样是经济选择（有意思的数字是导数、半弹性还是弹性？）。在做出决定之前，先画出$y$对$x$以及$\log y$对$x$的图。

::: example 对数工资的斜率 {#ex-log-wage}
在一个大样本中，$\log w$对受教育年数的回归给出$\hat\beta_1 = 0.080$。解释这个斜率，并计算与多一年教育相联系的精确百分比变化。
::: solution
线性近似表明，多一年教育与高$8\%$的工资相联系。对数模型给出的精确数字是$100(e^{0.080} - 1) = 8.33\%$。对于$0.08$的斜率，两者接近；对于$0.40$的斜率（一个大的离散变化），应当报告精确变换。除非对这个$u$而言SLR.4成立，否则两个数字都不是因果效应。
:::
:::

## OLS的无偏性

代数性质在每个样本中都成立。**无偏性**是关于抽样分布的陈述：如果我们从同一总体中抽取许多样本，每次都计算$\hat\beta_1$，这些$\hat\beta_1$的平均就是$\beta_1$。

::: theorem 简单OLS的无偏性 {#thm-unbiased}
在SLR.1–SLR.4下，$\E(\hat\beta_0) = \beta_0$且$\E(\hat\beta_1) = \beta_1$。期望既可以理解为以实现的$x_1, \dots, x_n$为条件，也可以理解为无条件的；两者都成立。
:::

::: proof
由[[#eq-linear-combo]]和SLR.1，$y_i = \beta_0 + \beta_1 x_i + u_i$，因此

$$
\hat\beta_1 = \sum_i w_i (\beta_0 + \beta_1 x_i + u_i) = \beta_1 \sum_i w_i x_i + \sum_i w_i u_i = \beta_1 + \sum_i w_i u_i,
$$

因为$\sum_i w_i = 0$且$\sum_i w_i x_i = 1$。以$x_1, \dots, x_n$为条件（这固定了$w_i$）并利用SLR.4，即$\E(u_i \mid x_1, \dots, x_n) = 0$，得到$\E(\hat\beta_1 \mid x_1, \dots, x_n) = \beta_1$。迭代期望定律给出$\E(\hat\beta_1) = \beta_1$。截距的结论则由$\hat\beta_0 = \bar y - \hat\beta_1 \bar x$和$\E(\bar y \mid x_1, \dots, x_n) = \beta_0 + \beta_1 \bar x$得出。
:::

如果SLR.4不成立，$\E(\sum_i w_i u_i \mid x) \ne 0$，OLS就是有偏的。这就是一行字里的遗漏变量偏误。SLR.5没有用到：在异方差下OLS仍是无偏的，尽管这时它不再是最佳线性无偏估计量，而且通常的标准误是错的（[[econometrics/heteroskedasticity]]）。

::: example 蒙特卡洛检验 {#ex-montecarlo-ols}
固定$x_i = 1, 1.47, \ldots, 10$等间距，$n = 20$，用`numpy.random.default_rng(42)`生成$y_i = 4 + 1.5 x_i + u_i$，其中$u_i \iid \Normal(0, 2^2)$，重复$1{,}000$次。$1{,}000$个斜率估计值的均值为$1.499$，截距估计值的均值为$4.018$。斜率估计值的标准差为$0.076$，理论值为$\sigma / \sqrt{S_{xx}} = 2 / \sqrt{693.16} \approx 0.076$。
::: solution
$\hat\beta_1$的蒙特卡洛均值与$\beta_1 = 1.5$在三位小数上吻合，正如[[#thm-unbiased]]所预言的。$\hat\beta_1$在重复中的散布*就是*抽样分布；它的标准差就是我们将在[[econometrics/inference]]中从*单个*样本估计的标准误。记录生成器和种子是为了使这些数字可以复现。
:::
:::

::: widget plot
f: 4+1.5*x; 4+1.5*x + 2; 4+1.5*x - 2
x: 0, 11
y: 0, 22
labels: \E(y\mid x); \E(y\mid x)+2\sigma; \E(y\mid x)-2\sigma
caption: [[#ex-montecarlo-ols]]的总体回归函数$\E(y \mid x) = 4 + 1.5x$，以及两倍标准差的带。每个由$20$个点组成的样本都是围绕这条直线的随机点云；OLS估计的是这条直线，而不是任何一个点云。同方差（SLR.5）是说在每个$x$处纵向离散程度都相同。
:::

::: quiz
在SLR.1–SLR.4下，下列哪一项是有保证的？
- [ ] $R^2$接近$1$。
- [x] $\E(\hat\beta_1) = \beta_1$。
- [ ] 在每个样本中$\hat\beta_1 = \beta_1$。
- [ ] 残差$\hat u_i$独立于$x_i$。
::: solution
无偏性说的是$\hat\beta_1$在样本间的*平均*为$\beta_1$，而不是任何一个样本都正好命中$\beta_1$，它对$R^2$也什么都没说。残差在每个样本中都与$x$正交（[[#prop-algebra]]），这是一个数值恒等式，而不是不可观测误差$u_i$独立于$x_i$。
:::
:::

## 后续内容

我们有了一个公式、一组恒等式、一种解释以及无偏性。还缺两样东西。第一，**多个**解释变量：几乎每个应用回归都有，而上一章的遗漏变量公式就是关于短回归与长回归之比较的陈述。这是[[econometrics/multiple-regression]]的内容，那里将用矩阵形式证明高斯-马尔可夫定理。第二，**精度**：$\hat\beta_1$的标准误、对$H_0$：$\beta_1 = 0$的$t$检验、置信区间。它们需要SLR.5（或一个稳健的替代），是[[econometrics/inference]]的主题。函数形式——我们已经预览过的对数、二次项、虚拟变量——属于[[econometrics/specification]]。

::: history
**1805年，阿德里安-马里·勒让德（Adrien-Marie Legendre）；1809年，卡尔·弗里德里希·高斯（Carl Friedrich Gauss）。**勒让德在《确定彗星轨道的新方法》（*Nouvelles méthodes pour la détermination des orbites des comètes*）的附录中发表了最小二乘法，作为调和不一致的天文观测的规则。高斯在《天体运行论》（*Theoria motus corporum coelestium*，1809）中通过假定误差服从正态分布给出了概率论上的辩护，并声称自1795年起就在使用这一方法。**回归**这个名称出现得更晚：弗朗西斯·高尔顿（Francis Galton）在1886年研究父母与成年子女的身高时，描述了“向平庸的回归”——在标准化单位下，最小二乘直线的斜率就是相关系数，只要散点不完美，其绝对值就小于一。这一现象是代数上的，而不是生物学上的：换句话说，它就是$R^2 < 1$。
:::

::: summary
- 简单模型为$y = \beta_0 + \beta_1 x + u$。OLS最小化$\sum_i (y_i - b_0 - b_1 x_i)^2$，得到$\hat\beta_1 = S_{xy}/S_{xx}$、$\hat\beta_0 = \bar y - \hat\beta_1 \bar x$，或$\hat{\boldsymbol\beta} = (X\T X)^{-1}X\T\mathbf{y}$。
- 残差之和为零，与$x$和$\hat y$正交，且直线经过$(\bar x, \bar y)$。
- $R^2 = \mathrm{SSR}/\mathrm{SST} = r_{xy}^2$是拟合所解释的$y$样本变异的比例；它不是对因果关系的检验。
- 在SLR.1–SLR.4下，OLS是无偏的。SLR.4即$\E(u \mid x) = 0$，是经济假定，也是最常不成立的假定。
- 单位和对数改变$\beta_1$的含义：导数、半弹性或弹性。截距往往是一种外推。
:::

## 习题

::: exercise 手算斜率 {level=1 check="1.1"}
对点$(1, 2)$、$(2, 2)$、$(3, 4)$、$(4, 5)$，计算$\hat\beta_1$和$\hat\beta_0$。输入斜率。
::: solution
$\bar x = 2.5$，$\bar y = 3.25$。$x$的离差：$-1.5,-0.5,0.5,1.5$；$y$的离差：$-1.25,-1.25,0.75,1.75$。于是$S_{xx} = 5$，$S_{xy} = 1.875 + 0.625 + 0.375 + 2.625 = 5.5$，所以$\hat\beta_1 = 5.5/5 = 1.1$，$\hat\beta_0 = 3.25 - 1.1\times 2.5 = 0.5$。直线为$\hat y = 0.5 + 1.1 x$。
:::
:::

::: exercise 拟合值 {level=1 check="8.8"}
利用[[#ex-advertising]]的广告拟合$\hat y = 0.4 + 1.2 x$，预测广告等于$7$时的销售额。（输入拟合值。）
::: solution
$0.4 + 1.2\times 7 = 8.8$。
:::
:::

::: exercise 残差之和为零 {level=1 check="0"}
在[[#ex-advertising]]中，残差为$0.2, -0.2, 0.4, -1.0, 0.6$。报告它们的和。（输入和。）
::: solution
$0.2 - 0.2 + 0.4 - 1.0 + 0.6 = 0$，正如[[#prop-algebra]]对任何含截距的OLS拟合所要求的。
:::
:::

::: exercise 由SSE和SST求$R^2$ {level=2 check="0.973"}
在[[#ex-r2-advertising]]中，$\mathrm{SST} = 59.2$，$\mathrm{SSE} = 1.6$。计算$R^2$，保留三位小数。（输入$R^2$。）
::: solution
$R^2 = 1 - 1.6/59.2 = 57.6/59.2 = 0.97297\ldots$，四舍五入为$0.973$。
:::
:::

::: exercise 改变$x$的单位 {level=2 check="12"}
假设在[[#ex-advertising]]中，广告是以十个单位而不是以单位来度量的，因此每个$x$都被替换为$x/10$（新值为$0.2, 0.4, 0.6, 0.8, 1.0$）。新的斜率是多少？（输入新的$\hat\beta_1$。）
::: solution
若$x^* = x/10$，则$S_{x^*x^*} = S_{xx}/100$，$S_{x^*y} = S_{xy}/10$，因此$\hat\beta_1^* = (S_{xy}/10)/(S_{xx}/100) = 10\hat\beta_1 = 12$。多一个*十*单位的广告与多$12$单位销售额相联系，这与每单位$1.2$的斜率是同一个关系。拟合值、残差和$R^2$不变。
:::
:::

::: exercise 对数-水平的解释 {level=2 check="10.5"}
$\log y$对$x$的回归给出$\hat\beta_1 = 0.10$。当$x$增加一时，$y$精确地变化百分之几？使用$100(e^{0.10}-1)$并保留一位小数。（输入百分数，不带百分号。）
::: solution
$e^{0.10} - 1 \approx 0.10517$，所以是$10.5\%$。通常引用的是线性近似$100\hat\beta_1 = 10$；精确变换略大一些。
:::
:::

::: exercise 作为加权和的OLS {level=3}
利用[[#eq-linear-combo]]，证明$\sum_i w_i = 0$且$\sum_i w_i x_i = 1$。由此推出：若$y_i = \beta_0 + \beta_1 x_i$精确成立（没有误差），则在每个样本中$\hat\beta_1 = \beta_1$。
::: hint
写出$w_i = (x_i - \bar x)/S_{xx}$，并利用$\sum_i (x_i - \bar x) = 0$和$\sum_i (x_i - \bar x)x_i = S_{xx}$。
:::
::: solution
$\sum_i w_i = S_{xx}^{-1}\sum_i (x_i - \bar x) = 0$。其次，$\sum_i w_i x_i = S_{xx}^{-1}\sum_i (x_i - \bar x)x_i = S_{xx}^{-1}\sum_i (x_i - \bar x)\bigl((x_i - \bar x) + \bar x\bigr) = S_{xx}^{-1}(S_{xx} + \bar x \cdot 0) = 1$。若$y_i = \beta_0 + \beta_1 x_i$，则$\hat\beta_1 = \sum_i w_i(\beta_0 + \beta_1 x_i) = \beta_0\cdot 0 + \beta_1\cdot 1 = \beta_1$。无偏性是同样的计算，只是多了一项$\sum_i w_i u_i$，其条件期望在SLR.4下为零。
:::
:::

::: exercise 过原点的回归 {level=3}
假设我们省略截距，最小化$\sum_i (y_i - b_1 x_i)^2$。证明$\tilde\beta_1 = \bigl(\sum_i x_i y_i\bigr)/\bigl(\sum_i x_i^2\bigr)$。给出一个理由，说明在经济数据中，为什么不应仅仅因为某个理论说$x = 0$时$y = 0$就去掉截距。
::: hint
对$b_1$求导并令导数为零。对于第二部分，考虑$x = 0$是否在样本中，以及设定错误的问题。
:::
::: solution
$\frac{d}{db_1}\sum_i (y_i - b_1 x_i)^2 = -2\sum_i x_i(y_i - b_1 x_i) = 0$给出$\tilde\beta_1 = \sum_i x_i y_i / \sum_i x_i^2$。这一拟合的残差之和不必为零，由[[#eq-r2]]计算的$R^2$可能落在$[0,1]$之外，而且无偏性论证需要在*每个*$x_i$处都有$\E(u_i) = 0$，包括远离原点的值。“$x = 0$时$y = 0$”的理论是关于一个可能远在数据之外的点的陈述；强迫直线经过该点可能会使观测范围内的斜率严重倾斜。更好的检查是带截距进行估计，并检验$H_0$：$\beta_0 = 0$（[[econometrics/inference]]）。
:::
:::
