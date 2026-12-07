一个人是否参加劳动力市场、接种疫苗、偿还贷款或完成中学教育？结果$y$是**二元的**：$y \in \{0,1\}$。这时线性模型$y = \beta_0 + \beta_1 x + u$就是一个**线性概率模型**（LPM）：$\E(y \mid x) = \Prob(y = 1 \mid x) = \beta_0 + \beta_1 x$。LPM容易用OLS估计，也容易解释，而且往往是一个良好的近似。但它不可能是全部：概率必须落在$[0,1]$之内，而$\Var(y \mid x) = p(x)\bigl(1-p(x)\bigr)$按构造就是异方差的。**probit**模型和**logit**模型用一个累积分布函数取代线性指数，用**极大似然**估计，并报告起着LPM斜率作用的**边际效应**。本章发展这三种模型，似然理论则参见数学图谱中的[估计](/a/maths/lesson.php?c=statistics&l=estimation&lang=zh)。

## 线性概率模型

::: definition 线性概率模型 {#def-lpm}
若$y \in \{0,1\}$，**线性概率模型**为$y = \beta_0 + \mathbf{x}\T\boldsymbol\beta + u$，且$\E(u \mid \mathbf{x}) = 0$，因此

$$
\Prob(y = 1 \mid \mathbf{x}) = \beta_0 + \mathbf{x}\T\boldsymbol\beta.
$$

OLS估计这些参数。系数$\beta_j$是在保持其他回归元不变时，与$x_j$变化一个单位相联系的$y = 1$概率的变化。
:::

立即可得三个特点。

二元结果看起来像一个受限因变量，它也确实是，但LPM仍然是$y$对$\mathbf{x}$的线性投影。只要$X$满秩，这个投影就总是存在，其斜率是$y$的平均差异。LPM*不*提供的是：拟合值是概率的保证，或者$\Var(u \mid \mathbf{x})$为常数的保证。这些是额外的愿望，而它们落空了。实际问题在于，这一近似在数据内部是否有用。对于随机分配的虚拟处理变量，它根本不是近似：它就是均值之差。

拟合值可能落在$[0,1]$之外。作为预测概率这很难看，但对于一个没有把$p$推向边界的回归元，它不必毁掉该回归元的平均偏效应。

误差是异方差的：$\Var(y \mid \mathbf{x}) = p(\mathbf{x})\bigl(1-p(\mathbf{x})\bigr)$，在$p = 1/2$时最大，在$p \in \{0,1\}$时为零。因此通常的OLS标准误是错的；怀特（或聚类）标准误是默认选择（[[econometrics/heteroskedasticity]]）。

如果真实的$p(\mathbf{x})$是$0$与$1$之间的一条光滑曲线，LPM就是该曲线在样本中$\mathbf{x}$范围上的线性近似。对于虚拟回归元，LPM系数恰好是$y$的均值之差（在FWL的意义上对其他回归元作了调整），这往往就是所关心的数字。

::: example 均值之差就是一个LPM {#ex-lpm-dummy}
一百人获得一门课程的机会，另一百人没有。后来的一次考试，处理组中有$58$人通过（$y = 1$），未处理组中有$40$人通过。$y$对处理虚拟变量的LPM为$\hat y = 0.40 + 0.18 d$。斜率$0.18$恰好是通过率之差。对同一虚拟变量的logit给出以对数优势比为单位的系数；其平均边际效应同样是$0.18$，因为只有单个虚拟变量时，任何作为累积分布函数的$F$的AME都是均值之差。
::: solution
处理组均值$0.58$，未处理组均值$0.40$，差为$0.18$。LPM的截距是未处理组均值。对于没有其他回归元的二元$x$，LPM、logit的AME与probit的AME都等于$\bar y_1 - \bar y_0$。这就是为什么实验论文如此经常地报告LPM：它*就是*实验设计所要估计的那个差。
:::
:::

::: example 模拟数据上的LPM，种子3 {#ex-lpm}
用`numpy.random.default_rng(3)`从真实logit $\Prob(y=1 \mid x) = \Lambda(-0.5 + 1.2 x)$中抽取$n = 80$个观测，其中$x \sim \Normal(0,1)$。拟合$y$对$x$的LPM。
::: solution
样本有$\bar y = 0.40$（32个1）和$\bar x = -0.095$。OLS给出$\hat y = 0.422 + 0.231 x$。$x$上升一个单位与$y = 1$的概率上升$0.231$相联系。拟合值从$-0.23$到$1.19$；八十个中有七个落在$[0,1]$之外。LPM捕捉的是真实logit在$x$中心附近的斜率，那里$\Lambda'(z) = \Lambda(z)\bigl(1-\Lambda(z)\bigr)$不小，而它对尾部的描述很差。推断应使用稳健标准误；这里为了把算术集中在点估计上，我们略去它们。
:::
:::

::: widget plot
f: 1/(1+exp(0.5-1.2*x)); 0.422+0.231*x
x: -3, 3
y: -0.3, 1.3
labels: \text{真实logit }p(x); \text{LPM拟合}
hlines: 0; 1
caption: [[#ex-lpm]]的真实logit概率与LPM拟合。LPM在中部是一种类似切线的近似，在尾部则越出$[0,1]$。要琢磨的是思路，而不是拖动点：对于取值范围有限的回归元，两条曲线在数据范围内几乎无法区分，这就是LPM被广泛使用的原因。
:::

::: warning 落在$[0,1]$之外的预测概率
LPM拟合值$1.19$不是一个概率。如果目的是为$\mathbf{x}$取极端值的单位*预测*$p$，应使用probit或logit。如果目的是在$\mathbf{x}$并不极端的总体中估计$x$的平均效应，LPM系数仍然是线性投影的一个定义良好的平均导数，而且往往接近logit的平均边际效应。不要因为少数拟合值表现不佳就抛弃LPM；也不要把那些拟合值当作概率。
:::

## logit与probit

潜在指数构造修补了取值范围问题。令$y^* = \beta_0 + \mathbf{x}\T\boldsymbol\beta + e$不可观测，并令$y = 1\{y^* \ge 0\}$。则

$$
\Prob(y = 1 \mid \mathbf{x}) = \Prob(e \ge -(\beta_0 + \mathbf{x}\T\boldsymbol\beta)) = F(\beta_0 + \mathbf{x}\T\boldsymbol\beta),
$$

其中$F$是$-e$的累积分布函数（若$e$对称，也就是$e$的累积分布函数）。$F$的两种标准选择给出两种主力模型。

::: definition logit与probit {#def-logit-probit}
**logit**模型取$F(z) = \Lambda(z) = e^{z}/(1+e^{z})$，即逻辑斯谛累积分布函数，等价于$e$服从逻辑斯谛分布。**probit**模型取$F(z) = \Phi(z)$，即标准正态累积分布函数，等价于$e \sim \Normal(0,1)$。在两者中，**指数**$z = \beta_0 + \mathbf{x}\T\boldsymbol\beta$对参数是线性的；概率是指数的一个严格递增的$S$形变换，取值于$(0,1)$。
:::

由于$y^*$不可观测，$e$的尺度被标准化了（逻辑斯谛方差为$\pi^2/3$，或正态方差为$1$）：把$\beta$和$e$的尺度乘以同一个常数不会改变$y$。因此系数**不是**以概率为单位的，并且不经重新缩放，logit与probit之间的系数不可比。可比的、也是应用论文所报告的，是**边际效应**。

::: proposition 边际效应 {#prop-me}
在二元模型$p(\mathbf{x}) = F(\beta_0 + \mathbf{x}\T\boldsymbol\beta)$中，

$$
\frac{\partial p}{\partial x_j} = f(\beta_0 + \mathbf{x}\T\boldsymbol\beta)\,\beta_j,
$$

其中$f = F'$是密度。**平均边际效应**（AME）是该导数的样本均值。**均值处的偏效应**（PEM）在$\bar{\mathbf{x}}$处计算它。对于虚拟回归元，类似的量是差$F(\beta_0 + \mathbf{x}_{-j}\T\boldsymbol\beta_{-j} + \beta_j) - F(\beta_0 + \mathbf{x}_{-j}\T\boldsymbol\beta_{-j})$，取平均或在某一点处计算。
:::

::: proof
链式法则：$dF(z)/dx_j = f(z) \cdot \beta_j$。对logit，$f(z) = \Lambda(z)\bigl(1-\Lambda(z)\bigr)$；对probit，$f(z) = \phi(z)$，即标准正态密度。由于$f > 0$，边际效应的符号就是$\beta_j$的符号，各$j$之间效应的排序就是$\beta_j$的排序。大小则需要$f$。
:::

在数据中心，对平衡的logit而言$f$约为$0.25$，对平衡的probit而言约为$0.40$，因此对同一数据，logit系数通常约为probit系数的$1.6$倍，而LPM系数接近两者中任一个的AME。这是经验法则，不是恒等式。

## 极大似然

OLS不是logit或probit的自然估计量：模型是关于$\Prob(y_i = 1 \mid \mathbf{x}_i)$的陈述，而一个独立样本的**似然**是这些概率的乘积。

::: theorem 伯努利对数似然 {#thm-mle}
如果观测是独立的，且$\Prob(y_i = 1 \mid \mathbf{x}_i) = F(\mathbf{x}_i\T\boldsymbol\beta)$（把截距吸收进$\mathbf{x}_i$），对数似然为

$$
\ell(\boldsymbol\beta) = \sum_{i=1}^n \Bigl\{ y_i \log F(\mathbf{x}_i\T\boldsymbol\beta) + (1-y_i)\log\bigl(1 - F(\mathbf{x}_i\T\boldsymbol\beta)\bigr) \Bigr\}.
$$ {#eq-ll}

**极大似然估计量**（MLE）最大化$\ell$。在标准正则条件下（真实$\boldsymbol\beta$为内点，$F$设定正确，$\mathbf{x}$有足够的变异），MLE是一致的、渐近正态的，并且在正则估计量中渐近有效。其渐近方差是信息矩阵的逆，用黑塞矩阵的逆或得分的外积来估计。
:::

::: proof
伯努利概率质量函数为$p^y (1-p)^{1-y}$。取对数并对独立观测求和即得[[#eq-ll]]。MLE的一致性与渐近正态性是[点估计](/a/maths/lesson.php?c=statistics&l=estimation&lang=zh)的一般定理；该模型的信息矩阵为$\E\bigl(f(\mathbf{x}\T\boldsymbol\beta)^2 / \bigl(F(1-F)\bigr) \,\mathbf{x}\mathbf{x}\T\bigr)$。对logit，黑塞矩阵为$-\sum_i \Lambda_i(1-\Lambda_i)\mathbf{x}_i\mathbf{x}_i\T$，只要$\mathbf{x}_i$张成全空间它就是负定的，因此对数似然是全局凹的，从$\mathbf{0}$出发的牛顿-拉弗森迭代表现良好。
:::

在`numpy`中，logit的牛顿-拉弗森迭代是一个很短的循环：每一步中$p_i = \Lambda(\mathbf{x}_i\T\boldsymbol\beta)$，$W = \operatorname{diag}\bigl(p_i(1-p_i)\bigr)$，得分为$X\T(\mathbf{y}-\mathbf{p})$，黑塞矩阵为$-X\T W X$。对于[[#ex-lpm]]的模拟样本：

::: example 越出$[0,1]$的概率 {#ex-lpm-outside}
在[[#ex-lpm]]中，LPM为$\hat y = 0.422 + 0.231 x$。在$x = -3$处，$\hat y = -0.271$；在$x = 3$处，$\hat y = 1.115$。两者作为概率都是不可能的。同样这两点上的logit拟合概率$\Lambda(-0.457 + 1.492 x)$为$\Lambda(-4.933) \approx 0.007$和$\Lambda(4.019) \approx 0.982$，按构造落在$(0,1)$之内。如果样本的$x$从未达到$\pm 3$，LPM在*数据内部*仍可能是良好的近似；失败发生在外推之中。
::: solution
$0.422 + 0.231\times(-3) = 0.422 - 0.693 = -0.271$，$0.422 + 0.693 = 1.115$。对logit，$-0.457 + 1.492\times(-3) = -4.933$，$-0.457 + 1.492\times 3 = 4.019$。于是$\Lambda(z) = e^{z}/(1+e^{z})$给出约$0.007$和$0.982$。当关心的对象是极端$\mathbf{x}$处的预测概率时，使用logit或probit；当关心的对象是$\mathbf{x}$观测范围内的平均斜率时，使用LPM。
:::
:::

::: example logit与probit的MLE，种子3 {#ex-logit}
在与[[#ex-lpm]]相同的$80$个观测上，计算logit与probit的MLE、由信息矩阵的逆得到的logit标准误，以及$x$的logit AME和PEM。
::: solution
从$\boldsymbol\beta = \mathbf{0}$出发的牛顿-拉弗森迭代在六步内收敛到$\hat\beta_0 = -0.457$、$\hat\beta_1 = 1.492$（logit），信息矩阵标准误为$0.274$和$0.382$。真实的logit参数为$(-0.5, 1.2)$；在$n = 80$时斜率略高，这在抽样允许的范围之内。$\Lambda_i(1-\Lambda_i)\hat\beta_1$的平均为$\mathrm{AME} = 0.255$；$\bar x$处的偏效应为$0.341$。LPM斜率为$0.231$，接近AME——这是通常的经验模式。probit的MLE为$(-0.281, 0.886)$。logit与probit斜率之比为$1.492/0.886 \approx 1.68$，接近$1.6$的经验法则。符号处处一致：$x$提高$y = 1$的概率。
:::
:::

```python
from scipy.special import expit
b = np.zeros(2)
for _ in range(20):
    p = np.clip(expit(X @ b), 1e-12, 1-1e-12)
    grad = X.T @ (y - p)
    H = -(X.T * (p*(1-p))) @ X
    step = np.linalg.inv(-H) @ grad
    b = b + step
    if np.linalg.norm(step) < 1e-10:
        break
se = np.sqrt(np.diag(np.linalg.inv(-H)))
ame = np.mean(p*(1-p)) * b[1]
```

::: quiz
受教育年数的logit系数为$0.20$。哪个陈述是正确的？
- [ ] 多一年教育使结果的概率提高$0.20$。
- [x] 多一年教育使结果的对数优势比提高$0.20$；概率的变化等于$0.20$乘以$\Lambda(z)\bigl(1-\Lambda(z)\bigr)$，它依赖于$z$。
- [ ] LPM系数必定是$0.20$。
- [ ] probit系数必定是$0.20$。
::: solution
logit系数是对数优势比的斜率，而不是概率的斜率。概率效应是边际效应，它随指数变化。LPM和probit的系数又是另外的单位。应在系数旁边报告AME（或在说明了的某一点处的PEM）。
:::
:::

## 优势比、拟合与设定

对logit，$\Lambda(z)/(1-\Lambda(z)) = e^{z}$，因此$\beta_j$是**对数优势比**的导数。$x_j$上升一个单位使优势比$\Prob(y=1)/\Prob(y=0)$乘以$e^{\beta_j}$。这一解读是精确的，且不依赖于$\mathbf{x}$；这就是一些领域报告优势比的原因。在平衡logit的中心，概率变化“约为$\beta_j/4$”，是一种换算回LPM尺度的粗略方法。

拟合优度不是$R^2$。两种常见的替代：**正确预测百分比**（若$\hat p > 0.5$则预测$y = 1$，并计数匹配数——当$\bar y$远离$1/2$时它很弱，因为总是预测多数类就已经表现很好），以及**伪$R^2$**，如麦克法登（McFadden）的$1 - \ell(\hat{\boldsymbol\beta})/\ell(\hat\beta_0)$，对只含常数的模型为$0$，对完美拟合为$1$。两者都不能与OLS的$R^2$相比。

$F$的设定错误（世界是probit却用了logit，或者指数不是线性的而用了两者中任一个）一般会损害对$\boldsymbol\beta$的解释，但正确纳入的$x_j$的平均边际效应往往是稳健的。潜在$e$中的异方差危害更大：在二元模型中它无法与指数分离，甚至可能使$\beta_j$的符号有偏。这是对潜在指数论断比对LPM平均效应更加谨慎的理由，也是后续课程[[causal-inference/potential-outcomes]]在平均处理效应上常常偏好LPM的原因。

::: application 谁参加了项目？
发展经济学田野实验常常随机化一个提供机会的邀请，并记录一个二元的参与结果。参与对邀请的LPM（村庄层面聚类标准误）估计的是参与率之差——这就是项目对后续结果效应的工具变量分析的第一阶段（[[econometrics/instrumental-variables]]）。对同一回归做logit和probit，会得到S形的参与曲线，并且当邀请是虚拟变量时得到相近的AME。这时LPM不是logit的竞争者；它*就是*均值之差。
:::

::: history
**1944年，约瑟夫·伯克森（Joseph Berkson）；1973年，丹尼尔·麦克法登（Daniel McFadden）。**伯克森在生物检定中推广logit，作为probit（加德姆（Gaddum）和布利斯（Bliss）在1930年代使用过）在计算上更友好的替代。麦克法登的条件logit（*Frontiers in Econometrics*，1973；2000年诺贝尔奖）为该模型提供了随机效用基础，开创了离散选择计量经济学。LPM要古老得多：它就是对虚拟因变量的OLS，早在其异方差被常规校正之前就已被使用。
:::

## 后续内容

二元$y$是最简单的受限因变量。有序结果、计数和角点解（Tobit、样本选择）使用同样的似然思想，只是换一个$F$或增加一个方程；它们属于后续课程。对于具有二元*处理*的因果问题，结果对处理的LPM是均值之差，处理对工具的LPM是IV的第一阶段。[[econometrics/panel-data]]讨论带有单位效应的二元$y$（条件logit、相关随机效应）。[[econometrics/instrumental-variables]]回到虚拟内生回归元。

::: summary
- LPM是对二元$y$的OLS：$\beta_j$是概率的变化。使用稳健标准误；拟合值可能越出$[0,1]$。
- logit与probit令$p = F(\beta_0 + \mathbf{x}\T\boldsymbol\beta)$，其中$F = \Lambda$或$\Phi$，并用极大似然估计。
- 系数不是概率效应。报告平均边际效应（或在说明了的某一点处的偏效应）。$\beta_j$与边际效应的符号一致。
- logit的$\beta_j$是对数优势比的斜率；$e^{\beta_j}$乘以优势比。在平衡logit的中心，换算到LPM尺度的粗略值为$\beta_j/4$。
- 正确预测百分比与麦克法登伪$R^2$是通常的拟合指标；它们不是OLS的$R^2$。
:::

## 习题

::: exercise LPM虚拟变量 {level=1 check="0.15"}
在一个$200$人的样本中，$100$名处理者中有$40$人$y = 1$，$100$名未处理者中有$25$人$y = 1$。$y$对处理虚拟变量（及截距）的LPM就是均值之差。计算$\hat\beta_1$。（输入差值。）
::: solution
$0.40 - 0.25 = 0.15$。截距是$0.25$，即未处理组均值。
:::
:::

::: exercise LPM拟合概率 {level=1 check="0.884"}
利用[[#ex-lpm]]，$\hat y = 0.422 + 0.231 x$。计算$x = 2$处的拟合概率，保留三位小数。（输入$\hat y$。）
::: solution
$0.422 + 0.231\times 2 = 0.884$。这个值碰巧落在$(0,1)$之内。在$x = 3$处它将是$1.115$，就不在了。
:::
:::

::: exercise 优势比 {level=1 check="1.221"}
某logit系数为$\hat\beta_j = 0.20$。当$x_j$上升一时，$y = 1$的拟合优势比变为原来的多少倍？输入$e^{0.20}$，保留三位小数。
::: solution
$e^{0.20} \approx 1.221$。优势比高$22\%$；概率的变化更小，并且取决于初始的$p$。
:::
:::

::: exercise logit边际效应 {level=2 check="0.25"}
在$\Lambda(z) = 0.5$的点处，logit密度为$\Lambda(1-\Lambda) = 0.25$。若$\hat\beta_1 = 1$，$x_1$在该点的边际效应是多少？（输入边际效应。）
::: solution
$0.25 \times 1 = 0.25$。这就是平衡logit在中心处的“$\beta/4$”经验法则。
:::
:::

::: exercise 比较AME与LPM {level=2}
在[[#ex-logit]]中，LPM斜率为$0.231$，logit的AME为$0.255$。给出两个理由，说明即使在大样本中它们也不必相同。
::: solution
LPM估计的是$y$对$x$的线性投影；logit的AME是非线性$F$下$f(z_i)\beta_1$的均值。如果真实的$p(x)$是logit，LPM斜率是logit边际效应的一个加权平均，在$x$变异更大处权重更大，不一定等于未加权的AME。如果真实的$p(x)$不是logit，两者都是近似，而且近似的是不同的对象。实践中它们常常很接近，这是有用的，但不是定理。
:::
:::

::: exercise LPM中的异方差 {level=2}
证明当$y \in \{0,1\}$且$p(\mathbf{x}) = \E(y \mid \mathbf{x})$时，$\Var(y \mid \mathbf{x}) = p(\mathbf{x})\bigl(1-p(\mathbf{x})\bigr)$。方差在哪个$p$处最大？
::: solution
对二元$y$有$y^2 = y$，因此$\E(y^2 \mid \mathbf{x}) = p$，$\Var(y \mid \mathbf{x}) = p - p^2 = p(1-p)$。二次式$p-p^2$在$p = 1/2$处取最大值，此时方差为$1/4$，在$p \in \{0,1\}$处为零。这就是为什么LPM残差通常在拟合概率范围的中部最大，也是为什么需要稳健标准误。
:::
:::

::: exercise logit的得分与黑塞矩阵 {level=3}
对$F = \Lambda$的logit对数似然[[#eq-ll]]，证明观测$i$的得分贡献为$(y_i - \Lambda_i)\mathbf{x}_i$，黑塞矩阵贡献为$-\Lambda_i(1-\Lambda_i)\mathbf{x}_i\mathbf{x}_i\T$。由此推出$\ell$是凹的。
::: hint
$\Lambda'(z) = \Lambda(z)\bigl(1-\Lambda(z)\bigr)$。先对$z$求$\ell_i = y_i \log\Lambda + (1-y_i)\log(1-\Lambda)$的导数。
:::
::: solution
利用$\Lambda' = \Lambda(1-\Lambda)$，$\frac{d\ell_i}{dz} = y_i (1-\Lambda) - (1-y_i)\Lambda = y_i - \Lambda$。链式法则给出得分$(y_i - \Lambda_i)\mathbf{x}_i$。再求导一次，$\frac{d^2\ell_i}{dz^2} = -\Lambda(1-\Lambda)$，因此黑塞矩阵贡献为$-\Lambda_i(1-\Lambda_i)\mathbf{x}_i\mathbf{x}_i\T$。求和得$H = -X\T W X$，其中$W = \operatorname{diag}(\Lambda_i(1-\Lambda_i))$。由于$W$在内部为正，$H$是半负定的，若$X$的各列线性无关则是负定的。因此$\ell$是凹的，临界点若存在，就是唯一的最大值点。
:::
:::

::: exercise 潜在尺度 {level=3}
解释为什么在潜在模型$y^* = \beta_0 + \beta_1 x + e$、$y = 1\{y^* \ge 0\}$中无法估计$\sigma = \sqrt{\Var(e)}$，以及为什么这迫使probit做一个标准化。如果有人把$\Var(e)$标准化为$4$而不是$1$，报告的probit系数$0.5$会变成多少？
::: solution
只有$y^*$的符号是可观测的，因此对$c > 0$，$(\beta, \sigma)$与$(c\beta, c\sigma)$产生相同的$y$。probit设定$\sigma = 1$。若改为$\sigma = 2$（方差为$4$），所有系数都乘以$2$：报告的$0.5$会变成$1.0$。所隐含的概率$\Phi((\beta_0 + \beta_1 x)/\sigma)$不变，边际效应也不变。绝不要在可能具有不同隐含尺度的设定之间比较原始的probit（或logit）系数——应比较AME。
:::
:::
