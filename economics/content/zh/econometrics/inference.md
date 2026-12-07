由五个月广告数据得到的斜率$1.2$是一个数字。它能与零区分开吗？与一呢？与样本相容的斜率范围有多宽？**推断**把$\hat{\boldsymbol\beta}$视为一个随机变量并利用其抽样分布来回答这些问题。在高斯-马尔可夫假定加上$u$的正态性之下，可以得到精确的$t$检验和$F$检验。在大样本中，由于中心极限定理，同样的程序在没有正态性时也近似有效。本章推导OLS的抽样方差，构造$t$检验和置信区间，发展对多个约束的$F$检验，并记录当我们依赖渐近理论时哪些会改变、哪些不会改变。统计背景见[假设检验](/a/maths/lesson.php?c=statistics&l=hypothesis-testing&lang=zh)、[置信区间](/a/maths/lesson.php?c=statistics&l=confidence-intervals&lang=zh)和[抽样分布](/a/maths/lesson.php?c=statistics&l=sampling&lang=zh)。

## OLS的抽样分布

在MLR.1–MLR.5下，$\hat{\boldsymbol\beta} = \boldsymbol\beta + (X\T X)^{-1}X\T\mathbf{u}$，且$\Var(\hat{\boldsymbol\beta}\mid X) = \sigma^2 (X\T X)^{-1}$。这一矩阵的通常估计量把$\sigma^2$替换为$\hat\sigma^2 = \mathrm{SSE}/(n-k-1)$：

$$
\widehat{\Var}(\hat{\boldsymbol\beta}) = \hat\sigma^2 (X\T X)^{-1}.
$$ {#eq-vhat}

$\hat\beta_j$的**标准误**是相应对角元的平方根，记为$\operatorname{se}(\hat\beta_j)$。对简单回归，这就是熟悉的

$$
\operatorname{se}(\hat\beta_1) = \frac{\hat\sigma}{\sqrt{S_{xx}}}, \qquad \operatorname{se}(\hat\beta_0) = \hat\sigma\sqrt{\frac{1}{n} + \frac{\bar x^2}{S_{xx}}}.
$$

当$n$增大、$x_j$有更多剩余变异、$\sigma$更小时，标准误下降。它们不是关于偏误的陈述：对错误数字的精确估计仍然是错的。

要把$\operatorname{se}(\hat\beta_j)$变成一个检验，我们需要一个分布。加上：

::: definition 假定MLR.6 {#def-mlr6}
**MLR.6（正态性）。**$u \mid X \sim \Normal(0, \sigma^2 I_n)$。等价地，$y \mid X \sim \Normal(X\boldsymbol\beta, \sigma^2 I_n)$。
:::

::: theorem OLS的精确分布 {#thm-exact}
在MLR.1–MLR.6下，以$X$为条件，

$$
\hat{\boldsymbol\beta} \sim \Normal\bigl(\boldsymbol\beta,\ \sigma^2(X\T X)^{-1}\bigr), \qquad \frac{\mathrm{SSE}}{\sigma^2} \sim \chi^2_{n-k-1},
$$

且SSE与$\hat{\boldsymbol\beta}$独立。因此

$$
t_j = \frac{\hat\beta_j - \beta_j}{\operatorname{se}(\hat\beta_j)} \sim t_{n-k-1}.
$$ {#eq-t}
:::

::: proof
正态向量的线性像是正态的，因此$\hat{\boldsymbol\beta}\mid X$服从正态分布，其均值和方差已经算出。关于$\chi^2$的论断以及SSE与$\hat{\boldsymbol\beta}$的独立性，是正态线性模型中残差平方和的标准事实（[回归](/a/maths/lesson.php?c=statistics&l=regression&lang=zh)）：$\mathrm{SSE}/\sigma^2 = \mathbf{u}\T M\mathbf{u}/\sigma^2$，其中$M$是秩为$n-k-1$的幂等矩阵。于是$(\hat\beta_j - \beta_j)/(\sigma\sqrt{(X\T X)^{-1}_{jj}})$服从标准正态分布，$\hat\sigma/\sigma$是一个独立的$\chi^2_{n-k-1}$除以其自由度后的平方根，二者之比服从$t_{n-k-1}$。
:::

没有MLR.6时，$t$比率并不精确地服从$t$分布，但在MLR.1–MLR.5和若干矩条件下，它在大样本中近似服从$\Normal(0,1)$。这就是对非正态的微观数据做“$t$检验”的渐近理由。

## $t$检验

::: definition 单个约束的$t$检验 {#def-t-test}
要在水平$\alpha$下检验$H_0$：$\beta_j = a$对$H_1$：$\beta_j \ne a$，计算$t = (\hat\beta_j - a)/\operatorname{se}(\hat\beta_j)$，若$\lvert t\rvert > t_{n-k-1,\,1-\alpha/2}$则拒绝，后者是自由度为$n-k-1$的$t$分布的双侧临界值。**$p$值**为$2\Prob(T > \lvert t\rvert)$，其中$T \sim t_{n-k-1}$。单侧备择假设使用一侧尾部及相应的临界值。
:::

应用研究中的默认报告是对$H_0$：$\beta_j = 0$的检验——“在纳入其他回归元之后，是否存在与$x_j$的偏关联？”——以及双侧$p$值。在$5\%$水平上拒绝是一种惯例，而不是科学定律。来自巨大样本的极小$p$值可能附着在一个经济上可以忽略的斜率上；来自小样本的大$p$值可能附着在一个若能更精确估计就会很要紧的斜率上。始终要按$\hat\beta_j$的单位来解读它，而不只是看它旁边的星号。检验零假设的同一个$t$统计量也用来构造置信区间，因此完整的报告包括点估计、区间（或标准误），以及一句关于单位和所关心比较的话。缺少这三样的星号不是结果。

::: example 广告：一个$t$检验 {#ex-t-advertising}
对[[econometrics/simple-regression#ex-advertising]]的五个广告月份，$\hat\beta_1 = 1.2$，$\mathrm{SSE} = 1.6$，$n-k-1 = 3$，$S_{xx} = 40$。在$5\%$水平上对双侧备择假设检验$H_0$：$\beta_1 = 0$。$t_3$的$5\%$双侧临界值为$3.182$。
::: solution
$\hat\sigma^2 = 1.6/3 = 0.5333$，$\hat\sigma = 0.730$，$\operatorname{se}(\hat\beta_1) = 0.730/\sqrt{40} = 0.1155$。于是$t = 1.2/0.1155 = 10.39$。它超过$3.182$（双侧$p$值约为$0.0019$），因此在$5\%$水平上拒绝$H_0$。只有五个点时$t$分布有厚尾，而我们仍然拒绝，是因为围绕直线的散点很紧密。该检验假定MLR.6，这对五个观测来说是很高的要求；应把$p$值视为对这个样本信噪比的描述，而不是广告无关紧要的概率。
:::
:::

::: example 模拟的简单回归，种子7 {#ex-t-sim}
用`numpy.random.default_rng(7)`从$y = 2 + 0.8 x + u$中抽取$n = 40$个观测，其中$x \sim \Normal(10, 2^2)$，$u \sim \Normal(0, 1.5^2)$。OLS拟合为$\hat y = 3.062 + 0.692 x$，$\hat\sigma = 1.376$，$\operatorname{se}(\hat\beta_0) = 1.256$，$\operatorname{se}(\hat\beta_1) = 0.134$。检验$H_0$：$\beta_1 = 0$和$H_0$：$\beta_1 = 0.8$。
::: solution
自由度$n-2 = 38$；$t_{38, 0.975} = 2.024$。对$H_0$：$\beta_1 = 0$，$t = 0.692/0.134 = 5.15$，$p \approx 8\times 10^{-6}$：拒绝。对$H_0$：$\beta_1 = 0.8$，$t = (0.692-0.8)/0.134 = -0.81$，完全落在$(-2.024, 2.024)$之内：不拒绝。样本与真实斜率相容，而与零斜率不相容，这正是一个表现良好的检验应该做到的。
:::
:::

::: widget hypothesis
test: t
tail: two
alpha: 0.05
effect: 0.5
n: 40
observed: 5.15
caption: 原假设下的$t_{38}$密度（以及按科恩$d$平移的备择分布）。双侧$5\%$拒绝域是$\pm 2.024$之外的两尾。[[#ex-t-sim]]中观测到的$t = 5.15$远在右尾：$p$值是$5.15$之外的两尾面积，基本为零。增大$n$，观察功效上升；增大$\alpha$，观察拒绝域扩大。
:::

::: warning 统计显著性不是经济显著性
当$n = 100{,}000$时，工资对受教育年数的斜率$0.002$（每年千分之二）可能有$t = 4$和三颗星。它仍然是一个很小的数字。反过来，在$80$个观测的样本中，斜率$0.12$、$t = 1.6$在$5\%$水平上不显著，却可能仍是论文中最有意思的数字。报告系数、标准误（或置信区间）以及单位；不要让$p$值替你说话。
:::

## 置信区间

在水平$\alpha$下对$H_0$：$\beta_j = a$的双侧$t$检验不被拒绝，当且仅当$a$位于

$$
\hat\beta_j \pm t_{n-k-1,\,1-\alpha/2}\,\operatorname{se}(\hat\beta_j)
$$ {#eq-ci}

之中。这个区间是$\beta_j$的**$1-\alpha$置信区间**。频率学派的解读针对的是*程序*：在重复样本中，$95\%$的这类区间覆盖真实的$\beta_j$。它不是这个特定区间在算出之后包含$\beta_j$的概率——那个概率是$0$或$1$。这一区别在数学图谱中有详细讨论（[置信区间](/a/maths/lesson.php?c=statistics&l=confidence-intervals&lang=zh)）。

::: example 广告斜率的$95\%$区间 {#ex-ci-advertising}
利用[[#ex-t-advertising]]，报告$\beta_1$的$95\%$置信区间。
::: solution
$1.2 \pm 3.182 \times 0.1155 = 1.2 \pm 0.368$，即$[0.832,\ 1.567]$。区间不包含$0$，与检验一致；而且它很宽：五个点无法把斜率确定到十分位。无论真实斜率是多少，它要么在这个区间内，要么不在；$95\%$描述的是方法。
:::
:::

::: widget confidence
dist: normal
n: 20
level: 0.95
intervals: 50
method: t
caption: 均值的五十个模拟$95\%$ $t$区间，样本取自正态总体，样本量为$20$。其中约$95\%$覆盖真实值（竖线）；其余的未覆盖，这就是该方法付出的$5\%$。多点几次抽样：覆盖率是整体的性质，而不是你碰巧在看的那个区间的性质。
:::

::: quiz
某斜率的$95\%$置信区间为$[0.4, 1.2]$。哪个陈述是正确的？
- [ ] $\Prob(0.4 \le \beta_1 \le 1.2) = 0.95$。
- [x] 产生这个区间的程序在$95\%$的样本中覆盖真实斜率；这个特定区间要么覆盖它，要么不覆盖。
- [ ] $H_0$：$\beta_1 = 0$在$5\%$水平上不被拒绝。
- [ ] 该斜率在$5\%$水平上显著。
::: solution
区间不包含$0$，因此$H_0$：$\beta_1 = 0$在$5\%$水平上*被*拒绝，斜率在该水平上显著。概率陈述$\Prob(0.4 \le \beta_1 \le 1.2) = 0.95$把$\beta_1$当作随机的；在频率学派框架下$\beta_1$是固定的，区间才是随机的。正确的解读是程序的覆盖率。
:::
:::

## $F$检验

$t$检验处理一个约束。同时处理多个约束——“这三个行业虚拟变量联合不显著”、“$\beta_2 = \beta_3 = 0$”、“两组的斜率相同”——需要$F$检验。

::: theorem $q$个约束的$F$检验 {#thm-f}
考虑$H_0$：$R\boldsymbol\beta = \mathbf{r}$，即一组$q$个独立的线性约束，对无约束的备择假设。令$\mathrm{SSE}_r$为**受约束**OLS估计量（在$R\boldsymbol\beta = \mathbf{r}$约束下SSE的最小值点）的残差平方和，$\mathrm{SSE}_{ur}$为无约束的SSE。在MLR.1–MLR.6及$H_0$下，

$$
F = \frac{(\mathrm{SSE}_r - \mathrm{SSE}_{ur})/q}{\mathrm{SSE}_{ur}/(n-k-1)} \sim F_{q,\,n-k-1}.
$$ {#eq-f}

若$F > F_{q,\,n-k-1}(1-\alpha)$，则在水平$\alpha$下拒绝。等价地，当$\mathbf{r} \ne \mathbf{0}$时，$F = \dfrac{\hat{\boldsymbol\beta}\T R\T \bigl(R\,\widehat{\Var}(\hat{\boldsymbol\beta})\, R\T\bigr)^{-1} R\hat{\boldsymbol\beta} - \text{（含 }\mathbf{r}\text{ 的项）}}{q}$；当$\mathbf{r} = \mathbf{0}$时有显然的简化。
:::

::: proof
在$H_0$下，额外平方和$\mathrm{SSE}_r - \mathrm{SSE}_{ur}$等于$\sigma^2$乘以一个$\chi^2_q$，并独立于$\mathrm{SSE}_{ur} \sim \sigma^2\chi^2_{n-k-1}$。两个均方之比服从$F_{q, n-k-1}$。（这是正态线性模型的额外平方和定理。）在同方差高斯模型中，对线性约束而言，使用$\widehat{\Var}(\hat{\boldsymbol\beta})$的沃尔德形式在代数上与之完全相同。
:::

最常见的情形是$H_0$：$\beta_{k-q+1} = \cdots = \beta_k = 0$，即“最后$q$个回归元可以去掉”。这时受约束模型只是省略这些回归元，[[#eq-f]]就是两个嵌套拟合的比较。$H_0$：$\beta_1 = \cdots = \beta_k = 0$（没有任何解释变量起作用）的**整体$F$检验**是$q = k$的特例，可以改写为$F = \dfrac{R^2/k}{(1-R^2)/(n-k-1)}$。

单个约束$q = 1$给出$F = t^2$：$F$检验与双侧$t$检验一致。

::: example 模拟样本中的联合不显著 {#ex-f-sim}
用`numpy.random.default_rng(13)`从$y = 1 + 2 x_1 + 0.3 x_2 + 0.1 x_3 + u$中抽取$n = 50$个观测，其中回归元与$u$为独立的$\Normal(0,1)$。无约束拟合有$\mathrm{SSE}_{ur} = 83.61$。仅对$x_1$的回归有$\mathrm{SSE}_r = 85.51$。在$5\%$水平上检验$H_0$：$\beta_2 = \beta_3 = 0$。$F_{2, 46, 0.95} = 3.20$。
::: solution
$k = 3$，$n-k-1 = 46$，$q = 2$。于是

$$
F = \frac{(85.51 - 83.61)/2}{83.61/46} = 0.52,
$$

远低于$3.20$（$p$值约为$0.60$）。我们不拒绝：在这个样本中，$x_2$与$x_3$联合起来对拟合的改善不足以从噪声中凸显出来，尽管它们的真实系数并不为零。检验的水平是正确的，但在$n = 50$且斜率很小的情况下，它的**功效**有限。未能拒绝并不是$\beta_2 = \beta_3 = 0$的证明。
:::
:::

::: remark 嵌套模型与非嵌套模型
$F$检验比较的是**嵌套**模型：受约束模型就是无约束模型加上约束。它不比较$y$对$x$的回归与$\log y$对$x$的回归，也不比较回归元不同且互不重叠的两个回归。那些是非嵌套比较（Vuong检验、$J$检验，或者干脆用样本外拟合）；它们不是$F$检验。改变因变量也会使$R^2$不可比。
:::

置信区间与检验是对同一算术的两种解读。如果一个政策论断是“$\beta_1$至少为$0.08$”，诚实的报告是$0.08$是否位于区间内，而不只是$0$是否被排除。功效——拒绝一个错误原假设的概率——随$n$、随$x_j$的剩余变异、随真实$\beta_j$与原假设值之间的差距而上升。小样本中的“零结果”往往是关于功效的陈述，而不是关于$\beta_j$为零的陈述。

## 大样本推断

MLR.6很方便，但很少成立。工资是偏斜的，二元结果不是正态的，企业截面中的残差有厚尾。两个渐近结果弥补了这一缺口。

在MLR.1–MLR.4、有限二阶矩以及一点正则性（$x_i x_i\T$的平均收敛到一个正定矩阵）之下，OLS是**一致的**：$\hat{\boldsymbol\beta} \to_p \boldsymbol\beta$。在相同条件再加上MLR.5之下，中心极限定理给出

$$
\sqrt{n}\,(\hat{\boldsymbol\beta} - \boldsymbol\beta) \ \to_d \ \Normal\bigl(\mathbf{0},\ \sigma^2 Q^{-1}\bigr), \qquad Q = \operatorname{plim} n^{-1} X\T X.
$$

因此在大样本中$t_j$近似服从$\Normal(0,1)$，用$1.96$代替$t_{n-k-1, 0.975}$的通常置信区间近似为$95\%$。使用$t$临界值而不是$1.96$无害，而且略微保守；大多数软件无论如何都报告$t$分布的$p$值。

如果MLR.5不成立，渐近方差就不是$\sigma^2 Q^{-1}$，通常的标准误是不一致的。在[[econometrics/heteroskedasticity]]中推导的**异方差稳健**（怀特）标准误，在不要求MLR.5的情况下恢复了基于中心极限定理的$t$检验和$F$（或沃尔德）检验。在现代应用截面研究中，它们是默认选择。

::: intuition 为什么$n$必须大
中心极限定理作用于作为$u_i$加权平均的$\hat{\boldsymbol\beta}$。如果少数观测有巨大的杠杆，或者$u$严重偏斜，那么在$n = 40$时近似可能很差。这时残差直方图、按样本校准的蒙特卡洛模拟或自助法，比精确到三位小数的$p$值更有信息量。渐近理由是使用$t$表的许可证，而不是该表精确无误的证明。
:::

::: application 已发表工资方程中的$t$比率
卡德（Card）1999年对美国教育回报率估计值的综述报告，在大规模的人口普查和CPS样本中，OLS斜率约为$0.10$，标准误通常为$0.01$或更小：$t$比率达到$10$或更高。“关联是否为零？”这一统计问题没有疑问。真正悬而未决的问题是：$0.10$是否接近因果效应，它是否在人与人之间保持不变，以及对数线性形式是否正确——对$H_0$：$\beta_1 = 0$的$t$检验对这些都无能为力。推断与识别是不同的工作。
:::

::: history
**1908年，威廉·西利·戈塞（William Sealy Gosset）；1925年，罗纳德·费希尔（Ronald Fisher）。**戈塞在吉尼斯酒厂工作期间以“Student”为笔名发表文章，推导出正态样本均值的$t$分布。费希尔把它推广到回归系数，并在《研究工作者的统计方法》（*Statistical Methods for Research Workers*，1925）以及他关于方差分析的工作中，引入了$F$分布（由乔治·斯内德克（George Snedecor）以他的名字命名），作为均方之比的抽样分布。应用计量经济学实际使用的大样本、非正态的OLS理论出现得更晚：它是把中心极限定理应用于得分$X\T\mathbf{u}$，在1960年代和1970年代被写成教科书形式。
:::

## 后续内容

通常的$t$检验与$F$检验假定同方差，并且为了精确还假定正态性。[[econometrics/heteroskedasticity]]去掉前者，提供稳健标准误与聚类标准误。[[econometrics/specification]]把同样的检验用于虚拟变量、交互项和RESET型约束。当回归元是内生的时候，使用OLS标准误的$t$比率检验的是总体关联，而不是因果效应；[[econometrics/instrumental-variables]]构建相应的IV检验。

::: summary
- 在MLR.1–MLR.5下，$\Var(\hat{\boldsymbol\beta}\mid X) = \sigma^2(X\T X)^{-1}$，用$\hat\sigma^2(X\T X)^{-1}$估计，其中$\hat\sigma^2 = \mathrm{SSE}/(n-k-1)$。
- MLR.6（正态误差）给出精确的$t_{n-k-1}$检验和$F_{q, n-k-1}$检验。没有它，同样的统计量在大样本中近似服从$N(0,1)$和$\chi^2_q/q$。
- $95\%$置信区间是不被$5\%$双侧$t$检验拒绝的$a$的集合。覆盖率是程序的性质。
- $F$检验通过$(\mathrm{SSE}_r - \mathrm{SSE}_{ur})/q$除以$\hat\sigma^2$来比较嵌套模型。对一个约束，$F = t^2$。
- 统计显著性不是经济显著性。报告系数、单位和标准误，而不只是星号。
:::

## 习题

::: exercise 一个$t$统计量 {level=1 check="2.5"}
一个$n = 30$、$k = 2$（加截距）的回归给出$\hat\beta_2 = 1.5$，$\operatorname{se}(\hat\beta_2) = 0.6$。计算$H_0$：$\beta_2 = 0$的$t$统计量。（输入$t$。）
::: solution
$t = 1.5/0.6 = 2.5$。自由度为$n-k-1 = 27$，$t_{27, 0.975} \approx 2.052$，因此在$5\%$双侧水平上拒绝$H_0$。
:::
:::

::: exercise 解读置信区间 {level=1 check="1"}
$\beta_1$的$95\%$区间为$[0.2, 1.4]$。$H_0$：$\beta_1 = 0$在$5\%$双侧水平上被拒绝吗？是则输入$1$，否则输入$0$。
::: solution
零位于$[0.2, 1.4]$之外，因此双侧$5\%$检验拒绝。输入$1$。
:::
:::

::: exercise 临界值 {level=1 check="3.182"}
在[[#ex-t-advertising]]中，残差自由度为$3$。使用本章的临界值，$t_{3, 0.975}$是多少？（按给出的值输入临界值。）
::: solution
正文使用$t_{3, 0.975} = 3.182$。（来自$t$表或`scipy.stats.t.ppf(0.975, 3)`。）
:::
:::

::: exercise 整体$F$ {level=2 check="26.53"}
在[[#ex-t-sim]]中，$n = 40$，$k = 1$，$R^2 = 0.4111$。计算$H_0$：$\beta_1 = 0$的整体$F$统计量，保留两位小数。（输入$F$。）
::: solution
$F = \dfrac{R^2/k}{(1-R^2)/(n-k-1)} = \dfrac{0.4111}{0.5889/38} = 26.53$。它等于$t^2 = 5.1505^2$，这对$q = 1$必然成立。$F_{1,38,0.95} = 4.10$，因此拒绝$H_0$。
:::
:::

::: exercise 由$t$得到区间 {level=2 check="0.42"}
利用[[#ex-t-sim]]，$\hat\beta_1 = 0.692$，$\operatorname{se}(\hat\beta_1) = 0.134$，$t_{38,0.975} = 2.024$。计算$\beta_1$的$95\%$区间的下端，保留两位小数。（输入下端。）
::: solution
$0.692 - 2.024\times 0.134 = 0.692 - 0.271 = 0.421$，四舍五入为$0.42$。区间为$[0.42, 0.96]$，包含真实值$0.8$。
:::
:::

::: exercise 受约束与无约束的SSE {level=2}
一个长回归（$k = 4$，加截距，$n = 60$）有$\mathrm{SSE}_{ur} = 120$。去掉两个回归元使SSE升至$150$。已知$F_{2, 55, 0.95} \approx 3.17$，在$5\%$水平上检验这一联合约束。
::: solution
$q = 2$，$n-k-1 = 55$，$F = \dfrac{(150-120)/2}{120/55} = \dfrac{15}{2.182} = 6.87 > 3.17$。拒绝$H_0$：两个被去掉的回归元在$5\%$水平上联合显著。
:::
:::

::: exercise 为什么$F = t^2$ {level=3}
对单个约束$H_0$：$\beta_j = 0$，证明额外平方和$F$统计量等于$\beta_j$的$t$统计量的平方。（可以使用FWL定理。）
::: hint
受约束模型去掉$x_j$。FWL定理把无约束的$\hat\beta_j$写成取残差后的$y$对取残差后的$x_j$的简单斜率，该简单回归的$t$比率的平方就是它的额外平方和$F$。
:::
::: solution
由FWL定理，$\hat\beta_j = \sum_i \tilde r_i \tilde y_i / \sum_i \tilde r_i^2$，其残差SSE等于$\mathrm{SSE}_{ur}$。受约束模型强制$\beta_j = 0$，因此$\mathrm{SSE}_r - \mathrm{SSE}_{ur} = \hat\beta_j^2 \sum_i \tilde r_i^2$（残差对残差拟合的解释平方和）。于是

$$
F = \frac{\hat\beta_j^2 \sum_i \tilde r_i^2}{\mathrm{SSE}_{ur}/(n-k-1)} = \left(\frac{\hat\beta_j}{\operatorname{se}(\hat\beta_j)}\right)^2 = t_j^2,
$$

因为$\operatorname{se}(\hat\beta_j) = \hat\sigma / \sqrt{\sum_i \tilde r_i^2}$。
:::
:::

::: exercise 单侧检验 {level=3}
在[[#ex-t-sim]]中，在$5\%$水平上检验$H_0$：$\beta_1 \le 0.5$对$H_1$：$\beta_1 > 0.5$。$t_{38}$的单侧$5\%$临界值为$1.686$。给出$t$统计量和决策，并说明为什么单侧检验需要关于方向的经济论证。
::: solution
$t = (0.692 - 0.5)/0.134 = 1.43$，小于$1.686$：在$5\%$水平上不拒绝。（单侧$p$值约为$0.08$。）单侧检验对指定的备择假设功效更高，但只有当另一侧尾部*在看到数据之前*确实无关紧要时它才有效。看了$\hat\beta_1$之后再选择方向会使$p$值失效。对于教育回报率，有意思的备择假设通常是$\beta_1 > 0$，可以事先陈述；对于符号不由理论给定的广告斜率，双侧检验是诚实的默认选择。
:::
:::
