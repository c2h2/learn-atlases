OLS需要$\E(u \mid x) = 0$。当这一条件不成立时，$\hat\beta_1$是某个线性投影的一致估计，而不是$y = \beta_0 + \beta_1 x + u$中其他条件不变效应的一致估计。在[[econometrics/economic-data]]中已经提到的三种机制会造成这种失效：遗漏的混杂因素、反向因果（或联立性），以及$x$的测量误差。**工具变量**（IV）用一个**外生移动因子**$z$来代替内生的$x$，它移动$x$，但不属于$y$的方程。于是IV估计量是协方差之比，或者在有多个工具和回归元时，是**两阶段最小二乘法**（2SLS）：$\hat{\boldsymbol\beta}_{\mathrm{2SLS}} = (X\T P_Z X)^{-1} X\T P_Z \mathbf{y}$。本章陈述条件，推导估计量，诊断弱工具，并勾勒[[causal-inference/iv-and-late]]将完整展开的局部平均处理效应。

## 内生性

::: definition 内生性 {#def-endogenous}
在$y = \beta_0 + \beta_1 x + u$中，若$\Cov(x, u) \ne 0$，回归元$x$就是**内生的**；若$\Cov(x, u) = 0$，就是**外生的**。在内生性下，OLS斜率的概率极限为$\beta_1 + \Cov(x,u)/\Var(x)$，不等于$\beta_1$。
:::

三种经典来源：

**遗漏变量。**工资-受教育方程中的能力：若$u$包含能力，则$\Cov(s, u) > 0$，因此OLS高估$\beta_1$（[[econometrics/multiple-regression#thm-ovb]]）。

**联立性。**市场中的价格与数量：散点是均衡点构成的云。数量对价格的OLS既不是需求斜率，也不是供给斜率。一个不属于供给的需求移动因子（收入、偏好冲击）可以描绘出供给曲线，反之亦然——这就是沃金（Working）和哈维尔莫（Haavelmo）的识别问题。

**测量误差。**如果我们观测到$\tilde x = x + e$，其中$e$是经典的（与$x$和$u$都不相关），那么$y$对$\tilde x$的OLS会偏向零：**衰减**偏误为$-\beta_1 \sigma_e^2 / (\sigma_x^2 + \sigma_e^2)$。调查中报告的受教育年数是有噪声的；OLS的教育回报率估计被向下拉，这可能在任一方向上抵消能力偏误。

::: example 误差相关时的OLS，种子17 {#ex-ols-endog}
用`numpy.random.default_rng(17)`从$y = 2 + 1\cdot x + u$与$x = 3 + 0.8 z + 0.6 u + v$中抽取$n = 100$个观测，其中$z, u, v$为独立的标准正态变量。计算$y$对$x$的OLS，以及$(x, u)$与$(z, u)$的样本相关系数。
::: solution
OLS给出$\hat y = 1.111 + 1.355 x$。斜率超过了$1$，因为$\widehat{\Corr}(x, u) = 0.46$：$x$方程中的$0.6 u$是联立性（或者，取决于所讲的故事，是遗漏变量偏误）。$\widehat{\Corr}(z, u) = -0.06$，与设计中的$\Cov(z, u) = 0$相符，而$\widehat{\Corr}(z, x) = 0.62$，因此$z$移动$x$。这两个事实——$z$与$u$不相关，$z$与$x$相关——就是IV假定。
:::
:::

## IV估计量

::: definition 工具 {#def-iv}
若变量$z$满足以下条件，它就是$y = \beta_0 + \beta_1 x + u$中$x$的**有效工具**：

1. **外生性（排除性）：**$\Cov(z, u) = 0$，等价地，$z$除了通过$x$之外不属于$y$的方程；
2. **相关性：**$\Cov(z, x) \ne 0$。

含截距时，**IV估计量**为

$$
\hat\beta_{1,\mathrm{IV}} = \frac{\sum_i (z_i - \bar z)(y_i - \bar y)}{\sum_i (z_i - \bar z)(x_i - \bar x)} = \frac{\widehat{\Cov}(z,y)}{\widehat{\Cov}(z,x)}, \qquad \hat\beta_{0,\mathrm{IV}} = \bar y - \hat\beta_{1,\mathrm{IV}}\bar x.
$$ {#eq-iv}

在矩阵形式中，令$Z$为$(1, z)$构成的$n \times 2$矩阵，$X$为$(1, x)$构成的矩阵，当$Z$与$X$列数相同时（**恰好识别**的IV），$\hat{\boldsymbol\beta}_{\mathrm{IV}} = (Z\T X)^{-1} Z\T\mathbf{y}$。
:::

::: theorem IV的一致性 {#thm-iv-cons}
在[[#eq-iv]]的两个条件、随机抽样以及有限二阶矩且$\Cov(z,x) \ne 0$之下，$\hat\beta_{1,\mathrm{IV}} \to_p \beta_1$。OLS只有在另外满足$\Cov(x,u) = 0$时才一致。IV在有限样本中不是无偏的。
:::

::: proof
写$y - \bar y = \beta_1 (x - \bar x) + (u - \bar u)$。于是$\widehat{\Cov}(z,y) = \beta_1 \widehat{\Cov}(z,x) + \widehat{\Cov}(z,u)$。除以$\widehat{\Cov}(z,x)$并取概率极限：$\operatorname{plim}\widehat{\Cov}(z,u) = \Cov(z,u) = 0$，$\operatorname{plim}\widehat{\Cov}(z,x) = \Cov(z,x) \ne 0$，因此$\operatorname{plim}\hat\beta_{1,\mathrm{IV}} = \beta_1$。无偏性不成立，是因为我们除以了一个随机的$\widehat{\Cov}(z,x)$；比值的期望不是期望的比值，而在第一阶段很弱时，这个比值可能很狂野。
:::

在恰好识别的情形下，排除性是一个实质性论断，而不是可检验的论断：我们已经用掉了矩$\E(z u) = 0$来估计$\beta_1$。相关性*是*可检验的：它就是$x$对$z$的**第一阶段**回归中的$t$（或$F$）统计量。

::: example 手算沃尔德IV {#ex-wald}
十个人被分配一个邀请$z \in \{0,1\}$。在$z = 1$的五人中，$y$的均值为$6$，$x$的均值为$0.8$；在$z = 0$的五人中，$y$的均值为$4$，$x$的均值为$0.4$。沃尔德IV斜率为$(6-4)/(0.8-0.4) = 5$。$y$对$x$的OLS会使用个人的$(x_i, y_i)$对，若$x$是内生的，结果就不会等于$5$。
::: solution
$z$为虚拟变量时，[[#eq-iv]]化为均值差之比（即最后一道习题所证明的沃尔德公式）。这里邀请使$x$提高$0.4$、$y$提高$2$，因此由邀请引起的每一单位$x$与$5$单位$y$相联系。这是IV斜率，而不是OLS斜率：OLS会对$x$的全部变异加权，包括与$u$相关的那部分变异。
:::
:::

::: example 模拟样本上的IV {#ex-iv}
对[[#ex-ols-endog]]的数据，计算$\hat\beta_{1,\mathrm{IV}}$以及$x$对$z$的第一阶段回归。
::: solution
$\widehat{\Cov}(z,y)/\widehat{\Cov}(z,x) = 0.926$。在矩阵形式中，$(Z\T X)^{-1}Z\T\mathbf{y} = (2.276,\ 0.926)\T$。第一阶段为$\hat x = 2.816 + 0.759 z$，$R^2 = 0.384$，$F = 61.2$（$n = 100$，一个被排除的工具）。第一阶段很强：$F$远高于下文讨论的经验法则$10$。IV把斜率从OLS的$1.355$拉向真实的$1$，在这次抽样中还略微越过了它。复现这一计算：

```python
Z = np.column_stack([np.ones(n), z])
X = np.column_stack([np.ones(n), x])
b_iv = np.linalg.inv(Z.T @ X) @ Z.T @ y
pi = np.linalg.inv(Z.T @ Z) @ Z.T @ x   # first stage
```
:::
:::

::: widget plot
f: 1.111+1.355*x; 2.276+0.926*x; 2+1*x
x: 0, 6
y: 0, 12
labels: \text{OLS}; \text{IV}; \text{真实}
caption: [[#ex-ols-endog]]的OLS、IV与真实直线。OLS更陡，因为$x$分担了冲击$u$。IV只使用由$z$产生的$x$的变异，按构造它与$u$不相关，结果落在真实斜率附近。在一个$z$几乎不移动$x$的样本中，IV直线会剧烈摆动。
:::

::: warning 排除性不是“$z$与$x$不相关”
相关性*就是*$\Corr(z,x) \ne 0$。排除性是$\Corr(z,u) = 0$。一个与$x$高度相关的变量是诱人的工具，却往往是糟糕的工具：它与$x$相关，恰恰*因为*它属于$u$（另一个结果，混杂因素的代理变量）。第一阶段的$F$并不证明排除性。排除性是一个经济论证——一个关于$z$为什么移动$x$、以及为什么除了通过$x$之外不移动$y$的故事。
:::

## 两阶段最小二乘法

有$k$个内生回归元时，我们至少需要$k$个工具。额外的工具使模型过度识别，可用来提高精度并检验排除性。

::: theorem 两阶段最小二乘法 {#thm-2sls}
令$X$为$n \times (k+1)$矩阵（包括截距和任何外生回归元），$Z$为$n \times (m+1)$矩阵，$m \ge k$，包含外生回归元与**被排除的工具**。令$P_Z = Z(Z\T Z)^{-1}Z\T$。**2SLS**估计量为

$$
\hat{\boldsymbol\beta}_{\mathrm{2SLS}} = (X\T P_Z X)^{-1} X\T P_Z \mathbf{y}.
$$ {#eq-2sls}

它等于$\mathbf{y}$对$\hat X = P_Z X$的OLS，$\hat X$是$X$的每一列对$Z$的第一阶段回归的拟合值。当$m = k$（恰好识别）时，2SLS等于IV，即$(Z\T X)^{-1}Z\T\mathbf{y}$。在相关性（$\operatorname{plim} n^{-1} Z\T X$满秩$k+1$）、排除性（$\E(z_{ij} u_i) = 0$）以及标准矩条件下，2SLS是$\boldsymbol\beta$的一致估计。
:::

::: proof
矩条件为$\E(Z\T\mathbf{u}) = \mathbf{0}$。代入$\mathbf{u} = \mathbf{y} - X\boldsymbol\beta$并用样本平均代替期望，得到权重为$(Z\T Z)^{-1}$的线性GMM估计量，这就是2SLS。两阶段的解读：$P_Z X$是$X$在$\operatorname{Col}(Z)$上的投影，因此在排除性下是外生的；由通常的论证，$\mathbf{y}$对该投影的OLS是一致的，因为$\operatorname{plim} n^{-1}\hat X\T\mathbf{u} = 0$。当$m = k$时，$P_Z X$与$Z$张成同一空间（若$Z\T X$可逆），因此2SLS $= (Z\T X)^{-1}Z\T\mathbf{y}$。
:::

**不要**像$\hat X$是原始数据那样，从$y$对$\hat X$的OLS计算第二阶段标准误：那忽略了第一阶段的估计。2SLS残差是$y - X\hat{\boldsymbol\beta}_{\mathrm{2SLS}}$（使用$X$，而不是$\hat X$），渐近方差是使用这些残差的三明治。也存在异方差稳健与聚类的版本，形状与[[econometrics/heteroskedasticity]]中相同。

属于$y$方程的外生回归元（控制变量）既应在$X$中，也应在$Z$中。把一个控制变量纳入$X$却排除在$Z$之外，会使2SLS试图为该控制变量找工具，这并非本意。

::: quiz
用一个内生$x$和两个被排除的工具做2SLS。两个工具在第一阶段的$F$为$3.2$。哪个问题最迫切？
- [ ] 过度识别：工具太多了。
- [x] 弱工具：这些工具几乎不移动$x$，因此2SLS可能严重偏向OLS，并具有非正态的抽样分布。
- [ ] 由于$F$很小，排除性必定不成立。
- [ ] 只要$m > k$，2SLS就不一致。
::: solution
$m > k$是过度识别，它是检验排除性的机会（萨甘/汉森检验），本身并不是问题。第一阶段$F$小是弱工具问题；它与排除性无关。当$m \ge k$且工具既强又有效时，2SLS在大样本中仍然一致。
:::
:::

## 弱工具与过度识别

如果$\Cov(z,x)$接近零，[[#eq-iv]]的分母就接近零，IV的方差巨大，并且在有限样本中偏向OLS。斯泰格与斯托克（Staiger and Stock，1997）建议把低于$10$的第一阶段$F$视为警示；斯托克与尤戈（Stock and Yogo，2005）给出了更精确的临界值表，这些临界值取决于工具的个数以及人们愿意容忍多大的偏误。工具多而弱时，问题会更糟，而不是更好。

一个**经验法则**，而不是定理：检查*被排除的*工具在第一阶段的$F$。如果它低于$10$（或低于斯托克-尤戈线），就不要信任通常的2SLS $t$统计量。稳健的替代方法包括安德森-鲁宾（Anderson–Rubin）置信集——它反转一个即使工具任意弱也有效的检验——以及有限信息极大似然（LIML）。

当$m > k$时，过度识别约束的**萨甘检验**（Sargan，同方差）或**汉森$J$检验**（Hansen，稳健）询问：$m+1$个矩条件$\E(z_j u) = 0$是否与单一的$\boldsymbol\beta$联合相容。统计量是2SLS残差对$Z$回归的$n R^2$，在*所有*工具都有效的原假设下渐近服从$\chi^2_{m-k}$。拒绝意味着至少有一个工具无效——或者模型在其他方面设定有误。**不拒绝并不证明有效性**：如果所有工具都以相同的方式违反排除性，$J$不会察觉。

::: example 过度识别的2SLS，种子17 {#ex-overid}
用`numpy.random.default_rng(17)`从$y = 2 + 1\cdot x + u$与$x = 3 + 0.5 z_1 + 0.4 z_2 + 0.6 u + v$中抽取$n = 100$个观测，其中$z_1, z_2, u, v$为独立的标准正态变量。用$Z = (1, z_1, z_2)$估计2SLS，并计算萨甘的$n R^2$。
::: solution
2SLS给出$\hat{\boldsymbol\beta} = (1.650,\ 1.043)\T$。斜率接近真实的$1$。2SLS残差对$Z$回归，得到$n R^2 = 0.22$，服从$\chi^2_1$，$p = 0.64$：我们不拒绝，这是应该的，因为按构造两个工具都有效。两个被排除工具在第一阶段的$F$为$14.5$，高于经验法则$10$。在观测数据中，萨甘检验不拒绝是一个必要条件，而不是充分条件：如果两个工具都以相同的方式违反排除性，$J$不会察觉。
:::
:::

## LATE预览

当$x$是虚拟处理变量、$z$是虚拟工具（一个邀请、一次抽签、一个法定门槛）时，IV估计的是**遵从者**——处理状态被$z$移动的人——的**局部平均处理效应**（LATE）（因本斯与安格里斯特（Imbens and Angrist），1994）。它估计的既不是整个总体的平均效应，也不是总是接受者的平均效应。作为受教育年数工具的出生季度（安格里斯特与克鲁格（Angrist and Krueger），*QJE* 1991），移动的是受义务教育入学法约束的那些人的受教育程度，而不是所有人的。这就是为什么教育回报率的IV估计常常*大于*OLS，与朴素的能力偏误预测相反：遵从者的局部效应可能超过总体平均，而OLS还受到测量误差的衰减。完整的LATE论证——单调性、潜在结果形式的排除性约束——见[[causal-inference/iv-and-late]]。

::: application 义务教育
安格里斯特与克鲁格（1991）在对数工资方程中用出生季度作为受教育年数$x$的工具$z$，因为年初出生的孩子达到法定辍学年龄时所受的教育比年末出生的孩子少。第一阶段很小（一年的一小部分），但在巨大的人口普查样本中是精确的。后续研究（邦德、耶格与贝克（Bound, Jaeger and Baker），1995）表明，弱的第一阶段加上许多出生季度$\times$州$\times$年份的工具，会使OLS偏误死灰复燃——这是一个著名应用中的弱工具教训。这一设计仍是一个经典例证：排除性（出生季节除了通过受教育之外不应影响工资）是一种论证，而且是有争议的论证（出生季节与健康和家庭背景相关）。
:::

::: history
**1928年，菲利普·赖特（Philip Wright）；1944年，特里夫·哈维尔莫（Trygve Haavelmo）；1991年，约书亚·安格里斯特（Joshua Angrist）与艾伦·克鲁格（Alan Krueger）。**赖特在《动植物油关税》（*The Tariff on Animal and Vegetable Oils*）的附录中陈述了IV公式，作为描绘需求与供给的一种方法。哈维尔莫的概率方法使联立性问题成为一个统计问题。安格里斯特与克鲁格的出生季度研究，以及因本斯与安格里斯特的LATE定理（1994），把IV重新塑造为识别因果效应的研究设计，而不是对“那个”内生回归元的校正，并设定了[[causal-inference/potential-outcomes]]的议程。
:::

## 后续内容

IV是本课程的最后一个估计量，也是下一门课程的第一个。[[causal-inference/iv-and-late]]把虚拟处理、虚拟工具的情形推进到LATE、弱工具稳健推断以及对无效排除性的批评。[[causal-inference/difference-in-differences]]和[[causal-inference/regression-discontinuity]]是另外两种设计，它们像好的工具一样，为一个明确界定的总体产生与随机无异的$x$的变异。面板FE（[[econometrics/panel-data]]）与IV是互补的：FE-IV在差分掉$a_i$之后使用一个随时间变化的工具。以滞后项为工具的时间序列IV是另一场更危险的游戏（[[time-series/stationarity]]）。

::: summary
- 当$\Cov(x,u) \ne 0$时，$x$是内生的。这时OLS偏离$\beta_1$的量为$\Cov(x,u)/\Var(x)$。来源：遗漏变量、联立性、测量误差（衰减）。
- 有效工具是相关的，$\Cov(z,x) \ne 0$，并且是外生的，$\Cov(z,u) = 0$。恰好识别的IV为$\widehat{\Cov}(z,y)/\widehat{\Cov}(z,x)$。
- 2SLS是$y$对投影到$Z$上的$X$的OLS。属于$y$方程的控制变量也属于$Z$。计算标准误时使用2SLS残差$y - X\hat\beta$，而不是$y - \hat X\hat\beta$。
- 第一阶段$F$低于$10$（或低于斯托克-尤戈临界值）是弱工具警示：2SLS偏向OLS，通常的$t$检验会误导。
- 过度识别使人能够检验排除性（萨甘/汉森$J$），但永远不能证明它。LATE是遵从者的效应；它不是“那个”平均效应。
:::

## 习题

::: exercise 衰减 {level=1 check="0.5"}
在经典测量误差公式中，$\operatorname{plim}\hat\beta_{\mathrm{OLS}} = \beta_1 \sigma_x^2 / (\sigma_x^2 + \sigma_e^2)$。若$\beta_1 = 1$且$\sigma_e^2 = \sigma_x^2$，OLS的概率极限是多少？（输入plim。）
::: solution
$1 \times 1/2 = 0.5$：OLS被拉向零一半的距离。使用与真实$x$相关、但与$e$不相关的工具的IV可以恢复$1$。
:::
:::

::: exercise IV比值 {level=1 check="2"}
设$\widehat{\Cov}(z,y) = 4$，$\widehat{\Cov}(z,x) = 2$。计算$\hat\beta_{1,\mathrm{IV}}$。（输入IV斜率。）
::: solution
$4/2 = 2$。
:::
:::

::: exercise 第一阶段$F$ {level=1 check="61"}
在[[#ex-iv]]中，第一阶段$F$为$61.2$。按照斯泰格-斯托克的经验法则$10$，该工具弱吗？输入$61$，即四舍五入到最接近整数的$F$统计量，以提醒自己要看这个数字。
::: solution
$F \approx 61 > 10$：按经验法则不弱。（该法则是一个警示门槛，而不是定理。）
:::
:::

::: exercise 模拟中的OLS与IV {level=2}
在[[#ex-ols-endog]]和[[#ex-iv]]中，OLS为$1.355$，IV为$0.926$，真实$\beta_1 = 1$。在这次抽样中哪个估计量更接近$1$？为什么OLS过高？
::: solution
IV（$0.926$）比OLS（$1.355$）更接近。OLS过高，是因为$x$被构造为包含$0.6 u$，因此$\Cov(x,u) > 0$，且$\operatorname{plim}\hat\beta_{\mathrm{OLS}} = 1 + \Cov(x,u)/\Var(x) > 1$。IV只使用$x$中由$z$驱动的部分，它独立于$u$。
:::
:::

::: exercise 简化式 {level=2 check="0.703"}
**简化式**是$y$对$z$的OLS。在恰好识别的情形下，$\hat\beta_{1,\mathrm{IV}} = \hat\pi_{y z} / \hat\pi_{x z}$，即简化式斜率与第一阶段斜率之比（对去均值后的变量）。若第一阶段斜率为$0.759$，IV斜率为$0.926$，计算简化式斜率，保留三位小数。（输入$\hat\pi_{yz}$。）
::: solution
$\hat\pi_{yz} = 0.926 \times 0.759 = 0.7028$，四舍五入为$0.703$。弱的简化式与弱的第一阶段相伴而生；强的第一阶段配上为零的简化式意味着IV接近零。
:::
:::

::: exercise 为什么不用$\hat x$上OLS的标准误 {level=2}
一名学生做了第一阶段，保存$\hat x$，然后做$y$对$\hat x$的OLS，并报告所打印的斜率的OLS标准误。这名学生做对了哪两件事？标准误错在哪里？
::: solution
点估计是2SLS（恰好识别，一个$x$），所以斜率是对的。应进入方差的残差是使用原始$x$的$y - x\hat\beta_{\mathrm{IV}}$；$y$对$\hat x$的OLS使用的是$y - \hat x\hat\beta$，它太小了（第一阶段过度拟合了$x$），因此打印出的se太小。这名学生还把$\hat x$当作非随机的，忽略了第一阶段的不确定性。应使用2SLS公式，最好配合稳健三明治。
:::
:::

::: exercise 排除性与相关性 {level=3}
对工资-受教育方程中的每个候选$z$，说明显而易见的担忧是相关性、排除性、两者都有还是两者都没有：(a) 到最近大学的距离；(b) 工人自己的IQ分数；(c) 随机分配的多上一年学的教育券；(d) 工人当前的职业。
::: solution
(a) 距离是一个经典工具（卡德（Card），1995）：相关性是经验问题（距离是否移动受教育程度？），担忧在于排除性（住在大学附近的家庭在$u$上有所不同）。(b) IQ高度相关，但显然不满足*排除性*：它属于$u$。(c) 如果人们使用随机教育券，它就是相关的，并且按设计是外生的——这是教科书式的工具。(d) 职业是受教育的一个结果或中介变量；如果关注对象是教育的全部回报，它既不是有效的工具，也不是无害的控制变量。
:::
:::

::: exercise 虚拟工具的沃尔德IV {level=3}
设$z \in \{0,1\}$，$x$与$y$不受限制，我们估计一个不含其他回归元的恰好识别IV。证明$\hat\beta_{1,\mathrm{IV}} = (\bar y_1 - \bar y_0)/(\bar x_1 - \bar x_0)$，其中$\bar y_1$是$z = 1$的单位中$y$的均值。当$x$也是虚拟变量时（沃尔德估计量），解释这个公式。
::: hint
$\widehat{\Cov}(z,y) = \bar z(1-\bar z)(\bar y_1 - \bar y_0)$，对$x$同理。
:::
::: solution
$\widehat{\Cov}(z,y) = n^{-1}\sum_i (z_i - \bar z)(y_i - \bar y) = \bar z(1-\bar z)(\bar y_1 - \bar y_0)$，因为$z_i - \bar z$在$z = 1$组中等于$1-\bar z$，在$z = 0$组中等于$-\bar z$。用$x$代替$y$的同一恒等式给出$\widehat{\Cov}(z,x) = \bar z(1-\bar z)(\bar x_1 - \bar x_0)$。二者之比为$(\bar y_1 - \bar y_0)/(\bar x_1 - \bar x_0)$。当$x$是虚拟变量时，$\bar x_1 - \bar x_0$是处理率之差（第一阶段的参与差距），$\bar y_1 - \bar y_0$是简化式的平均结果之差。这时IV就是**沃尔德估计量**：对$y$的ITT效应除以对$x$的ITT效应。在单调性下，它就是遵从者的LATE（[[causal-inference/iv-and-late]]）。
:::
:::
