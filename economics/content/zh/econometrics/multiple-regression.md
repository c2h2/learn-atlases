一个工人的工资取决于受教育程度，*也*取决于工作经验、能力、行业以及十几种其他因素。工资对受教育年数的简单回归把所有这些都折叠进了$u$。如果其中任何一个与受教育程度相关，$\hat\beta_1$作为其他条件不变效应的估计就是有偏的（[[econometrics/economic-data#prop-ovb-preview]]）。**多元回归**把可观测变量放到方程右边：

$$
y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \cdots + \beta_k x_k + u.
$$ {#eq-mlr}

斜率$\beta_j$是在保持其他回归元不变时$x_j$的偏效应。普通最小二乘法仍然适用；公式变成$\hat{\boldsymbol\beta} = (X\T X)^{-1} X\T\mathbf{y}$。本章推导这一估计量，用**偏出**（Frisch–Waugh–Lovell定理）来解释它，完整计算遗漏变量偏误公式，并证明**高斯-马尔可夫定理**：在所述假定下，OLS是最佳线性无偏估计量。所用的线性代数是[最小二乘](/a/maths/lesson.php?c=linear-algebra&l=least-squares&lang=zh)与[矩阵](/a/maths/lesson.php?c=linear-algebra&l=matrices&lang=zh)的线性代数；无约束最小化的微积分见[[mathematical-economics/unconstrained-optimisation]]。

## 矩阵形式的模型

关于$k$个回归元加一个截距的$n$个观测构成的样本，存储为一个$n \times (k+1)$的**设计矩阵**$X$（第一列全为1，其余各列为$x_1, \dots, x_k$）以及一个$n$维向量$\mathbf{y}$。样本的总体模型为

$$
\mathbf{y} = X\boldsymbol\beta + \mathbf{u}, \qquad \boldsymbol\beta = (\beta_0, \beta_1, \dots, \beta_k)\T.
$$ {#eq-matrix}

::: definition 假定MLR.1–MLR.4 {#def-mlr-assumptions}
**MLR.1（线性）。**总体为[[#eq-mlr]]，等价地为[[#eq-matrix]]。

**MLR.2（随机抽样）。**各行$(x_{i1}, \dots, x_{ik}, y_i)$独立同分布地取自该总体。

**MLR.3（无完全共线性）。**$X$的秩为$k+1$：在样本中，没有一列是其他列的线性组合。特别地，$n \ge k+1$，且每个回归元（以及截距）都有一些不冗余的变异。

**MLR.4（零条件均值）。**$\E(u \mid x_1, \dots, x_k) = 0$。

**MLR.5（同方差）**，从高斯-马尔可夫定理起使用：$\Var(u \mid x_1, \dots, x_k) = \sigma^2$。
:::

MLR.3是“$x$不是常数”的多元回归版本。如果$x_2 = 2 x_1$，或者“男性”虚拟变量和“女性”虚拟变量与截距一起被同时纳入，$X\T X$就是奇异的，OLS不存在。较宽松的日常意义上的**多重共线性**——回归元高度相关但不完全相关——并不会破坏OLS；它会抬高标准误，因为用来估计偏效应的独立变异很少。

目标函数仍然是残差平方和$Q(\mathbf{b}) = (\mathbf{y} - X\mathbf{b})\T(\mathbf{y} - X\mathbf{b})$。

::: theorem 矩阵形式的OLS {#thm-ols-matrix}
在MLR.3下，$Q(\mathbf{b})$的唯一最小值点为

$$
\hat{\boldsymbol\beta} = (X\T X)^{-1} X\T \mathbf{y}.
$$ {#eq-beta-hat}

拟合向量为$\hat{\mathbf{y}} = X\hat{\boldsymbol\beta} = P\mathbf{y}$，残差向量为$\hat{\mathbf{u}} = \mathbf{y} - \hat{\mathbf{y}} = M\mathbf{y}$，其中$P = X(X\T X)^{-1}X\T$是到$X$列空间的**投影**，$M = I_n - P$是**残差生成矩阵**。$P$与$M$都是对称幂等矩阵，$PX = X$且$MX = 0$，并且$\hat{\mathbf{u}}$与$X$的每一列正交：$X\T\hat{\mathbf{u}} = \mathbf{0}$。
:::

::: proof
展开$Q(\mathbf{b}) = \mathbf{y}\T\mathbf{y} - 2\mathbf{b}\T X\T\mathbf{y} + \mathbf{b}\T X\T X\mathbf{b}$。对$\mathbf{b}$的梯度为$-2X\T\mathbf{y} + 2 X\T X\mathbf{b}$。令其为零，得到**正规方程**$X\T X\hat{\boldsymbol\beta} = X\T\mathbf{y}$。MLR.3说明$X\T X$可逆（[最小二乘](/a/maths/lesson.php?c=linear-algebra&l=least-squares&lang=zh)），由此得到[[#eq-beta-hat]]。黑塞矩阵$2X\T X$正定，因此该临界点是唯一的最小值点。几何解读与数学图谱中相同：$\hat{\mathbf{y}}$是$\operatorname{Col}(X)$中离$\mathbf{y}$最近的点，残差与该子空间正交，即$X\T\hat{\mathbf{u}} = \mathbf{0}$。
:::

在`numpy`中：

```python
import numpy as np
X = np.column_stack([np.ones(n), x1, x2])   # intercept and two regressors
beta_hat = np.linalg.inv(X.T @ X) @ X.T @ y
# or: beta_hat = np.linalg.lstsq(X, y, rcond=None)[0]
```

::: example 工资对受教育年数与工作经验：手算 {#ex-wage-two}
五名工人：

| 受教育年数$x_1$ | $8$ | $10$ | $12$ | $14$ | $16$ |
|---|---|---|---|---|---|
| 工作经验$x_2$ | $15$ | $10$ | $8$ | $6$ | $4$ |
| 工资$y$ | $12$ | $13$ | $16$ | $17$ | $20$ |

用OLS估计$y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + u$。
::: solution
设计矩阵与各乘积为

$$
X = \begin{pmatrix}1&8&15\\1&10&10\\1&12&8\\1&14&6\\1&16&4\end{pmatrix},\quad
X\T X = \begin{pmatrix}5&60&43\\60&760&464\\43&464&441\end{pmatrix},\quad
X\T\mathbf{y} = \begin{pmatrix}78\\976\\620\end{pmatrix}.
$$

求逆（或解三个正规方程）得到$\hat{\boldsymbol\beta} = (-4.467,\ 1.433,\ 0.333)\T$，保留三位小数。保持工作经验不变，多一年教育与工资多$1.433$个单位相联系；保持受教育年数不变，多一年工作经验与工资多$0.333$个单位相联系。相比之下，仅对$x_1$做$y$的简单回归得到$\hat\beta_1^{\text{short}} = 1.00$。在这个样本中工作经验与受教育年数负相关（受教育多的工人更年轻），因此遗漏它会*低估*受教育年数的斜率——这是[[#thm-ovb]]的一个数值实例。
:::
:::

::: widget plot
f: -4.467+1.433*x; 3.6+1.0*x
x: 7, 17
y: 8, 22
labels: \text{长回归（经验取0）}; \text{短回归（仅受教育年数）}
caption: $(x_1, y)$平面上的两条直线：工资对受教育年数的短回归，以及长回归中受教育年数的斜率（为了说明，画在$x_2 = 0$处）。两个斜率不同，是因为$x_2$与$x_1$相关。长回归的截距与短回归的截距不可比：它是$(x_1, x_2) = (0,0)$处的拟合工资。
:::

## 偏出：Frisch–Waugh–Lovell定理

$x_1$的多元回归斜率*不是*$y$对$x_1$的简单回归斜率。它是$y$对$x_1$中与其他回归元不成线性关系的那部分的简单回归斜率。

::: theorem Frisch–Waugh–Lovell定理 {#thm-fwl}
把$X$分块为$X = (X_1,\ X_2)$，$\boldsymbol\beta = (\boldsymbol\beta_1, \boldsymbol\beta_2)$。令$M_2 = I - X_2(X_2\T X_2)^{-1}X_2\T$为$X_2$的残差生成矩阵。则长回归中$\boldsymbol\beta_1$的OLS估计量，等于$M_2\mathbf{y}$对$M_2 X_1$回归得到的OLS估计量：

$$
\hat{\boldsymbol\beta}_1 = \bigl((M_2 X_1)\T (M_2 X_1)\bigr)^{-1} (M_2 X_1)\T (M_2\mathbf{y}).
$$

用文字说：把$y$和$x_1$分别对其他回归元取残差，再做残差对残差的简单（或更短的）回归。
:::

::: proof
正规方程$X\T X\hat{\boldsymbol\beta} = X\T\mathbf{y}$分拆为$X_1\T X_1\hat{\boldsymbol\beta}_1 + X_1\T X_2\hat{\boldsymbol\beta}_2 = X_1\T\mathbf{y}$与$X_2\T X_1\hat{\boldsymbol\beta}_1 + X_2\T X_2\hat{\boldsymbol\beta}_2 = X_2\T\mathbf{y}$。由第二个方程解出$\hat{\boldsymbol\beta}_2$并代入第一个。利用$M_2 X_2 = 0$和$M_2\T M_2 = M_2$，结果化简为$(X_1\T M_2 X_1)\hat{\boldsymbol\beta}_1 = X_1\T M_2\mathbf{y}$，这就是上面所列的公式。
:::

对于单个系数$\beta_1$，FWL定理说：把$x_1$对$(1, x_2, \dots, x_k)$回归并保留残差$\tilde r_i$；把$y$对同样的变量回归并保留$\tilde y_i$；那么$\hat\beta_1 = \sum_i \tilde r_i \tilde y_i / \sum_i \tilde r_i^2$。这就是为什么$\beta_1$是一个**偏**效应：它是$y$对$x_1$中*不*与其他回归元相关联的那部分变异的斜率。如果其他回归元在$x_1$中留下的剩余变异很少（严重的多重共线性），分母就很小，$\hat\beta_1$的噪声就很大。

::: example 多重共线性不等于失效 {#ex-multicol}
取[[#ex-wage-two]]的五名工人，加入第三个回归元$x_3 = x_1 + 0.1 x_2$，它几乎是受教育年数的副本。$X$的秩仍为$4$（截距加三个斜率），因此MLR.3成立，OLS存在。受教育年数的系数噪声变大，因为$x_1$的变异几乎全部与$x_3$共享：FWL中的残差$\tilde r_1$极小，$\operatorname{se}(\hat\beta_1)$膨胀。这是作为精度问题的多重共线性。如果改为$x_3 = x_1$精确成立，$X\T X$就是奇异的，OLS无定义——虚拟变量陷阱是同一现象在指示变量上的表现。
::: solution
区别在于$\operatorname{rank}(X) = k+1$（OLS存在，标准误可能很大）与$\operatorname{rank}(X) < k+1$（OLS不存在）。替你删掉一列的软件施加了一种标准化；它并没有“解决”共线性。经济上的回应是追问：这两个回归元是否真的应该作为各自独立的偏效应出现，还是说一个和、一个比率或单个虚拟变量才是关注的对象。
:::
:::

::: example 五名工人的FWL {#ex-fwl}
对[[#ex-wage-two]]，把$y$和受教育年数分别对常数和工作经验取残差，并验证残差对残差的简单斜率等于$1.433$。
::: solution
$y$对$(1, x_2)$以及$x_1$对$(1, x_2)$的OLS产生残差$\tilde y$和$\tilde x_1$（各五个数）。它们的简单斜率为$\sum \tilde x_1 \tilde y / \sum \tilde x_1^2 = 1.433$，在[[#ex-wage-two]]所报告的小数位上与长回归中受教育年数的系数相符。（任何微小的差异都来自舍入；在精确算术中两者相同。）
:::
:::

::: intuition 保持其他因素不变
“保持$x_2$不变”并不意味着我们真的冻结每个人的工作经验。它的意思是：我们比较的是那些受教育程度不同、但在把工资和受教育年数都投影到工作经验上之后，看起来像是有相同工作经验的人。如果在数据中高受教育*总是*伴随着低工作经验，就不存在这样的比较，偏效应无法识别——这就是MLR.3不成立。如果有少许剩余变异，比较存在但噪声很大。
:::

## 遗漏变量偏误

假设长模型$y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + u$满足MLR.1–MLR.4，但我们估计的是$y$仅对$x_1$的短回归。

::: theorem 遗漏变量偏误 {#thm-ovb}
令$\tilde\beta_1$为$y$对$x_1$（及截距）的短回归的OLS斜率。令$\hat\delta_1$为$x_2$对$x_1$回归的OLS斜率。则在每个样本中，

$$
\tilde\beta_1 = \hat\beta_1 + \hat\beta_2\hat\delta_1,
$$

其中$\hat\beta_1, \hat\beta_2$是长回归的估计值。在MLR.1–MLR.4下取概率极限，

$$
\operatorname{plim}\tilde\beta_1 = \beta_1 + \beta_2 \delta_1,
$$

其中$\delta_1$是$x_2$对$x_1$的总体斜率。**遗漏变量偏误**为$\beta_2\delta_1$。若$\beta_2 = 0$或$\delta_1 = 0$，它为零。
:::

::: proof
由FWL定理，或直接代入：写$x_2 = \hat\delta_0 + \hat\delta_1 x_1 + \hat v$，其中$\sum \hat v = 0$且$\sum x_1 \hat v = 0$。代入拟合的长方程$y = \hat\beta_0 + \hat\beta_1 x_1 + \hat\beta_2 x_2 + \hat u$并合并$x_1$的系数。残差$\hat u + \hat\beta_2\hat v$与$x_1$正交，因此短回归的斜率——即$y$对$x_1$的简单OLS——必然等于$\hat\beta_1 + \hat\beta_2\hat\delta_1$。长回归与辅助回归中OLS的一致性给出概率极限的陈述。
:::

**偏误表**值得记住。如果被遗漏的变量以正系数属于模型（$\beta_2 > 0$）并与$x_1$正相关（$\delta_1 > 0$），短回归斜率就过大。工资-受教育回归中的能力是标准情形。如果被遗漏的变量与$x_1$负相关，短回归斜率就过小：给定年龄样本中的工作经验，或者针对低能力学生的奖学金。

::: example 模拟样本中遗漏的工作经验 {#ex-ovb-sim}
用`numpy.random.default_rng(11)`从$y = 2 + 1.0\,\mathrm{educ} + 0.4\,\mathrm{exper} + u$中抽取$n = 80$个观测，其中$\mathrm{educ} \sim \Normal(12, 2^2)$，$\mathrm{exper} = 8 - 0.4(\mathrm{educ}-12) + \Normal(0, 1.5^2)$，$u \sim \Normal(0, 1.2^2)$。比较受教育年数系数的长回归与短回归OLS估计。
::: solution
长回归给出$\hat\beta_{\mathrm{educ}} = 1.004$和$\hat\beta_{\mathrm{exper}} = 0.524$（围绕$1.0$和$0.4$的抽样噪声）。$y$仅对educ的短回归给出$0.802$。exper对educ的辅助斜率为$\hat\delta_1 = -0.384$，而$0.524 \times (-0.384) = -0.201$，在三位小数上等于$0.802 - 1.004$——这是[[#thm-ovb]]在单个样本中的体现。遗漏一个取正值、但与受教育程度*负*相关的回归元，会把受教育年数的斜率往下拉。
:::
:::

::: warning “厨房水槽”式回归不是解决办法
纳入所有可用变量并不会自动消除遗漏变量偏误。本身*由*$x$导致的控制变量$z$（**中介变量**）会吸收我们想要的一部分效应；由$y$导致的控制变量（**对撞变量**）会制造原本不存在的偏误。正确的控制变量是那些属于零条件均值假定的变量：混杂因素，而不是中介变量，也不是对撞变量。这种选择是一个经济论证，而不是对$R^2$的最大化。同一要点的潜在结果表述见[[causal-inference/selection-on-observables]]。
:::

## 拟合优度与自由度

与简单回归一样，对含截距的回归有$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$，且$R^2 = 1 - \mathrm{SSE}/\mathrm{SST}$。增加一个回归元不可能提高SSE，因此加入变量时$R^2$从不下降。这使$R^2$成为选择回归元的糟糕评分标准。

::: definition 调整$R^2$ {#def-r2-adj}
有$k$个回归元加一个截距时，

$$
\bar R^2 = 1 - \frac{\mathrm{SSE}/(n-k-1)}{\mathrm{SST}/(n-1)} = 1 - \frac{n-1}{n-k-1}(1-R^2).
$$

$\bar R^2$惩罚额外的回归元；加入一个无用变量时它可能下降，它也可能为负。
:::

将用于标准误的残差方差估计量为

$$
\hat\sigma^2 = \frac{\mathrm{SSE}}{n-k-1} = \frac{\hat{\mathbf{u}}\T\hat{\mathbf{u}}}{n-k-1}.
$$ {#eq-sigma2}

除数$n-k-1$是残差**自由度**：拟合了$k+1$个参数。在MLR.1–MLR.5下，$\hat\sigma^2$是$\sigma^2$的无偏估计。

在[[#ex-wage-two]]中，$\mathrm{SSE} = 0.80$，$\mathrm{SST} = 41.2$，因此$R^2 = 0.981$，$\hat\sigma^2 = 0.80/(5-2-1) = 0.40$。仅对受教育年数的短回归有较低的$R^2$和不同的斜率；在*因变量不同*（水平对对数）的模型之间比较$R^2$是没有意义的。

## 高斯-马尔可夫定理

OLS是众多线性估计量之一。$\boldsymbol\beta$的**线性估计量**是$\tilde{\boldsymbol\beta} = A\mathbf{y}$，其中$A$是某个可依赖于$X$但不依赖于$\mathbf{y}$的$(k+1)\times n$矩阵。OLS对应$A = (X\T X)^{-1}X\T$。以$X$为条件，线性估计量的**无偏性**就是$A X = I_{k+1}$，因为在MLR.4下$\E(A\mathbf{y}\mid X) = AX\boldsymbol\beta$。

::: theorem 高斯-马尔可夫定理 {#thm-gm}
假定MLR.1–MLR.5，并以$X$为条件（或把$x_i$视为非随机）。在$\boldsymbol\beta$的所有线性无偏估计量中，OLS具有最小的方差矩阵：若$\tilde{\boldsymbol\beta}$是任何其他线性无偏估计量，则$\Var(\tilde{\boldsymbol\beta}\mid X) - \Var(\hat{\boldsymbol\beta}\mid X)$是半正定的。特别地，每个$\hat\beta_j$的（条件）方差都小于任何其他线性无偏规则给出的对应系数的方差。OLS是**BLUE**：最佳线性无偏估计量。
:::

::: proof
在MLR.4–MLR.5下，$\Var(\mathbf{y}\mid X) = \sigma^2 I_n$，因此$\Var(\hat{\boldsymbol\beta}\mid X) = \sigma^2 (X\T X)^{-1}$。把一个竞争估计量写成$\tilde{\boldsymbol\beta} = A\mathbf{y} = \bigl((X\T X)^{-1}X\T + C\bigr)\mathbf{y}$。无偏性要求$AX = I$，因此$CX = 0$。于是

$$
\Var(\tilde{\boldsymbol\beta}\mid X) = \sigma^2 AA\T = \sigma^2\Bigl[(X\T X)^{-1} + CC\T\Bigr],
$$

因为由$CX = 0$，交叉项$(X\T X)^{-1}X\T C\T$消失。矩阵$CC\T$是半正定的，且当且仅当$C = 0$时为零。所以$\Var(\tilde{\boldsymbol\beta}\mid X) - \Var(\hat{\boldsymbol\beta}\mid X) = \sigma^2 CC\T \ge 0$，等号仅对OLS成立。
:::

以下四点说明，每一点都针对一种常见误解。

高斯-马尔可夫定理**并没有**说OLS在所有估计量中最佳，只是在线性无偏估计量中最佳。如果$u$服从正态分布，极大似然估计量与OLS重合，此时OLS在*所有*无偏估计量中都是最佳的（它达到克拉默-拉奥下界；[估计](/a/maths/lesson.php?c=statistics&l=estimation&lang=zh)）。如果$u$服从厚尾分布，中位数回归可能胜过OLS。

高斯-马尔可夫定理**需要同方差**。若$\Var(u \mid X) = \sigma^2 \Omega$且$\Omega \ne I$，BLUE是广义最小二乘，而不是OLS。仅在MLR.1–MLR.4下OLS仍然无偏；只是它不再最佳，而且$(X\T X)^{-1}\hat\sigma^2$不再是它的方差（[[econometrics/heteroskedasticity]]）。

高斯-马尔可夫定理是一个**以$X$为条件**的陈述（或固定$x$的陈述）。在随机$x$下无条件地看，只要期望存在，同样的排序对无条件方差矩阵也成立。

**最佳**指方差最小，而不是“最接近因果效应”。如果MLR.4不成立，OLS就是有偏的，它的小方差是围绕错误目标的小方差。

::: quiz
OLS的无偏性*不*需要哪一条假定？
- [ ] MLR.1 参数线性
- [ ] MLR.3 无完全共线性
- [ ] MLR.4 零条件均值
- [x] MLR.5 同方差
::: solution
无偏性用到MLR.1–MLR.4（见下面的[[#thm-unbiased-mlr]]）。同方差用于计算$\Var(\hat{\boldsymbol\beta}\mid X) = \sigma^2(X\T X)^{-1}$，以及在线性无偏估计量中给OLS排序。求期望时并不用到它。
:::
:::

::: proposition 多元OLS的无偏性 {#thm-unbiased-mlr}
在MLR.1–MLR.4下，$\E(\hat{\boldsymbol\beta}\mid X) = \boldsymbol\beta$，因此$\E(\hat{\boldsymbol\beta}) = \boldsymbol\beta$。
:::

::: proof
$\hat{\boldsymbol\beta} = (X\T X)^{-1}X\T(X\boldsymbol\beta + \mathbf{u}) = \boldsymbol\beta + (X\T X)^{-1}X\T\mathbf{u}$。MLR.4说明$\E(\mathbf{u}\mid X) = \mathbf{0}$，因此第二项的条件期望为零。
:::

若MLR.5也成立，方差矩阵为

$$
\Var(\hat{\boldsymbol\beta}\mid X) = \sigma^2 (X\T X)^{-1}.
$$ {#eq-varbeta}

把$\sigma^2$替换为$\hat\sigma^2$后，第$j$个对角元的平方根就是$\hat\beta_j$的**通常OLS标准误**。用这个数做推断是下一章的内容。

::: application 教育回报率：加入工作经验之后
明瑟方程$\log w = \beta_0 + \beta_1 s + \beta_2 e + \beta_3 e^2 + u$是一个多元回归。受教育年数的系数是保持工作经验二次式不变的偏效应。卡德（Card）1999年对美国估计值的综述把OLS的$\hat\beta_1$定在$0.10$左右。这已不再是上一章的简单回归关联；它更接近一个其他条件不变的数字，但仅仅是就已纳入的可观测变量而言。能力、学校质量和家庭背景仍留在$u$中，而关于剩余偏误符号的争论，就是[[#thm-ovb]]的论证。
:::

::: history
**1934年，拉格纳·弗里希（Ragnar Frisch）与弗雷德里克·沃（Frederick Waugh）；1963年，迈克尔·洛弗尔（Michael Lovell）。**弗里希与沃在时间序列情境中证明，可以对$y$和$x$都先“去趋势”，再做残差对残差的回归，得到与包含趋势项的回归相同的斜率。洛弗尔把这一结果推广到$X$的任意分块。这个定理比它的名字更古老：它就是对正规方程做分块求逆的代数。安德烈·马尔可夫（Andrey Markov，1900，1912）重新表述了高斯关于线性无偏估计量的最优性结果；上面的现代矩阵证明是整个计量经济学中通用的证明。
:::

## 后续内容

我们能够估计偏效应，也知道OLS何时是BLUE。[[econometrics/inference]]把[[#eq-varbeta]]变成$t$检验、$F$检验和置信区间。[[econometrics/specification]]把对数、二次项、交互项和虚拟变量放进$X$。[[econometrics/heteroskedasticity]]去掉MLR.5并修补标准误。如果即使在一份合理的控制变量清单之后MLR.4仍不成立，[[econometrics/panel-data]]和[[econometrics/instrumental-variables]]提供了其他变异来源。

::: summary
- 多元回归用$\hat{\boldsymbol\beta} = (X\T X)^{-1}X\T\mathbf{y}$估计$y = \beta_0 + \beta_1 x_1 + \cdots + \beta_k x_k + u$。斜率$\beta_j$是一个偏效应。
- Frisch–Waugh–Lovell定理：$\hat\beta_1$是对其他回归元取残差后的$y$对同样取残差后的$x_1$的简单斜率。
- 遗漏$x_2$使$x_1$的斜率产生$\beta_2\delta_1$的偏误。其符号是被遗漏变量的系数与该变量和$x_1$相关性的符号之积。
- 在MLR.1–MLR.4下，OLS无偏。在MLR.1–MLR.5下，它是BLUE（高斯-马尔可夫定理）。无偏性不需要同方差。
- 完全共线性使OLS无定义；强但不完全的共线性抬高方差。增加回归元时$R^2$从不下降；$\bar R^2$则可能下降。
:::

## 习题

::: exercise 读出偏效应 {level=1 check="1.433"}
在[[#ex-wage-two]]中，估计方程为$\hat y = -4.467 + 1.433 x_1 + 0.333 x_2$。保持工作经验不变，受教育年数增加一年时拟合工资变化多少？（输入变化量。）
::: solution
受教育年数的偏效应就是系数$1.433$。
:::
:::

::: exercise 秩与共线性 {level=1}
一个$n = 40$人的样本包含截距、男性虚拟变量$m$和女性虚拟变量$f$，对每个人都有$m + f = 1$。MLR.3成立吗？如果你尝试`np.linalg.inv(X.T @ X)`，OLS会返回什么？
::: solution
MLR.3不成立：截距列等于$m + f$，因此这三列线性相关，$X\T X$是奇异的。`numpy`会抛出`LinAlgError`（或者，若用`lstsq`，会返回无穷多个最小二乘解中的一个，通常是最小范数解，而那并不是任何人想要的“男性效应”）。标准的修正是去掉一个虚拟变量：$\hat y = \hat\beta_0 + \hat\beta_1 m$，其中$\hat\beta_1$是男女之差（[[econometrics/specification]]）。
:::
:::

::: exercise $R^2$与$\bar R^2$ {level=1 check="0.644"}
一个$n = 20$、$k = 3$（加截距）的回归有$R^2 = 0.70$。计算$\bar R^2$，保留三位小数。（输入$\bar R^2$。）
::: solution
$\bar R^2 = 1 - \dfrac{n-1}{n-k-1}(1-R^2) = 1 - \dfrac{19}{16}\times 0.30 = 1 - 0.35625 = 0.64375$，四舍五入为$0.644$。在只有$16$个残差自由度的情况下，三个额外斜率的惩罚清晰可见：$\bar R^2$明显低于$R^2$。
:::
:::

::: exercise 偏误表 {level=2}
长模型为$y = \beta_0 + \beta_1 x + \beta_2 z + u$，其中$\beta_1 > 0$。对每种情形，说明$y$对$x$的短回归是高估、低估还是一致地估计了$\beta_1$。

(a) $z$是能力的度量，$\beta_2 > 0$，$\Corr(x,z) > 0$。

(b) $z$是在职培训，$\beta_2 > 0$，$\Corr(x,z) = 0$。

(c) $z$是较贫困地区的虚拟变量，$\beta_2 < 0$，且该地区的$x$（受教育年数）较低，$\Corr(x,z) < 0$。
::: solution
偏误$= \beta_2\delta_1$，其中$\operatorname{sign}(\delta_1) = \operatorname{sign}(\Corr(x,z))$。(a) 正乘正：短回归斜率高估$\beta_1$。(b) $\delta_1 = 0$：无偏误。(c) 负乘负：乘积为正，因此短回归斜率同样高估$\beta_1$。（较贫困地区受教育程度较低，$y$也较低；遗漏地区虚拟变量就把地区间的工资差距归因于受教育程度。）
:::
:::

::: exercise 重建短回归斜率 {level=2 check="1"}
在[[#ex-wage-two]]中，长回归估计值为$\hat\beta_1 = 1.433$、$\hat\beta_2 = 0.333$，工作经验对受教育年数的辅助斜率为$\hat\delta_1 = -1.3$。利用[[#thm-ovb]]，计算工资对受教育年数的短回归斜率。（输入短回归斜率，它是一个整数。）
::: solution
$\tilde\beta_1 = 1.433 + 0.333\times(-1.3) = 1.433 - 0.433 = 1.000$，与[[#ex-wage-two]]中报告的简单OLS相符。
:::
:::

::: exercise 斜率的方差 {level=2}
在MLR.1–MLR.5下，$\Var(\hat\beta_j \mid X) = \sigma^2 / \mathrm{SST}_j^{\text{res}}$，其中$\mathrm{SST}_j^{\text{res}}$是$x_j$对$X$其他各列回归的残差平方和。利用FWL定理，解释为什么加入一个与$x_j$高度相关的回归元往往会提高$\operatorname{se}(\hat\beta_j)$。
::: solution
FWL定理把$\hat\beta_j$写成取残差后的$y$对取残差后的$x_j$的简单斜率，因此$\Var(\hat\beta_j \mid X) = \sigma^2 / \sum_i \tilde r_{ij}^2$。与$x_j$相关的新回归元吸收了$x_j$的一部分变异，使$\sum_i \tilde r_{ij}^2$缩小。除非它也使$\sigma^2$缩小足够多，否则$\hat\beta_j$的方差上升。这是作为精度问题的多重共线性，而不是偏误问题。
:::
:::

::: exercise 证明一个对角元公式 {level=3}
对简单回归（$k = 1$），证明$(X\T X)^{-1}$等于$\dfrac{1}{n S_{xx}}\begin{pmatrix} \sum_i x_i^2 & -\sum_i x_i \\ -\sum_i x_i & n \end{pmatrix}$，并推出$\Var(\hat\beta_1 \mid X) = \sigma^2 / S_{xx}$。
::: hint
$X\T X = \begin{pmatrix}n & \sum x_i \\ \sum x_i & \sum x_i^2\end{pmatrix}$，且$\det(X\T X) = n\sum x_i^2 - (\sum x_i)^2 = n S_{xx}$。
:::
::: solution
$X\T X = \begin{pmatrix}n & \sum x_i \\ \sum x_i & \sum x_i^2\end{pmatrix}$。行列式为$n\sum x_i^2 - (\sum x_i)^2 = n\sum(x_i - \bar x)^2 = n S_{xx}$。于是逆矩阵为$\frac{1}{n S_{xx}}\begin{pmatrix}\sum x_i^2 & -\sum x_i \\ -\sum x_i & n\end{pmatrix}$。$\sigma^2(X\T X)^{-1}$的$(2,2)$元为$\sigma^2 n / (n S_{xx}) = \sigma^2 / S_{xx}$，这就是简单回归的公式。
:::
:::

::: exercise 一个线性无偏的竞争者 {level=3}
在简单回归中，考虑连接第一个与最后一个观测的估计量：$\tilde\beta_1 = (y_n - y_1)/(x_n - x_1)$，假设$x_n \ne x_1$。证明在$x_i$非随机、SLR.1成立且$\E(u_i) = 0$的条件下，$\tilde\beta_1$是$\beta_1$的无偏估计。为什么高斯-马尔可夫定理说OLS仍然更可取？
::: hint
写出$y_n - y_1 = \beta_1(x_n - x_1) + (u_n - u_1)$。对于第二部分，$\tilde\beta_1$只用了两个观测。
:::
::: solution
$y_n - y_1 = \beta_1(x_n-x_1) + (u_n-u_1)$，因此$\tilde\beta_1 = \beta_1 + (u_n-u_1)/(x_n-x_1)$，且$\E(\tilde\beta_1) = \beta_1$。该估计量关于$\mathbf{y}$是线性的且无偏，因此属于高斯-马尔可夫类。在SLR.5下其方差为$2\sigma^2/(x_n-x_1)^2$，只用到两个误差；OLS使用全部$n$个观测，方差为$\sigma^2/S_{xx} \le 2\sigma^2/(x_n-x_1)^2$，等号仅在其他每个$x_i$都等于$\bar x$（没有额外信息）时成立。高斯-马尔可夫定理所陈述的正是：在MLR.1–MLR.5下，没有任何这类线性无偏技巧能胜过OLS。
:::
:::
