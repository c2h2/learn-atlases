对日收益率的一步区间，如果只用一个由五年数据估计出的数$\hat\sigma$，那它是针对**典型**一天的区间。有些日子并不典型。在一次崩盘之后，在一项政策公告之后，或者在一场推动商品价格的歉收期间，近期收益率的平方很大，此时把明天当作从同一个$\Normal(0,\hat\sigma^2)$中的一次抽取，会低估95%带的宽度。线性ARMA是关于**均值**的模型，对这一宽度无话可说。

股票、汇率和大宗商品的日收益率与周收益率，具有线性ARMA捕捉不到的面貌。**水平**接近不相关——昨天的收益率是今天收益率的糟糕的线性预测量——但**平方**是强相关的。大幅变动会聚集：一个动荡的星期之后跟着另一个动荡星期的频率，高于高斯白噪声模型所允许的。曼德博（Mandelbrot，1963）和法马（Fama，1965）记录了这一现象；恩格尔（Engle，1982）和博勒斯列夫（Bollerslev，1986）为它提供了参数化的归宿，即**ARCH**与**GARCH**，其中条件方差$\sigma_t^2 = \Var(r_t\mid\mathcal{F}_{t-1})$是过去平方（以及过去方差）的函数。

本章陈述聚集的事实，设定ARCH和GARCH，推导平稳性与持续性公式，在一条已知种子的模拟路径上估计GARCH(1,1)，并区分**条件**波动率与由高频收益率计算的**已实现**波动率。这些模型描述的是一个二阶矩过程。它们不是卖出、对冲或建立头寸的建议，拟合出的$\sigma_t$也不是可供交易的市场预测。

## 典型事实

对许多流动性好的金融工具而言，日（对数）收益率$r_t = \log P_t - \log P_{t-1}$近似是鞅差：$\E[r_t\mid\mathcal{F}_{t-1}]\approx 0$，$r_t$的样本ACF在滞后$0$之后落在[[time-series/stationarity#prop-bartlett]]的巴特利特带内。$r_t^2$的样本ACF则不然。孔特（Cont，2001，《定量金融》）把这一对事实——收益率不相关，平方相关——列入资产收益率的**典型事实**之中，同列的还有厚尾（超额峰度）、$\widehat{\Corr}(r_t^2, r_{t-k}^2)$的缓慢衰减，以及杠杆效应（负收益率比同样大小的正收益率更多地提高随后的波动率，在股票指数中尤为明显）。

这些是有来源和日期的样本规律，不是定理，也不是断言任何特定金融工具明年会表现出它们。它们是这样一个原因：即使常数$\sigma$的高斯ARMA是**点**预测的合格模型，它也是收益率**区间**的糟糕模型。

::: definition 条件方差 {#def-condvar}
设$r_t$是收益率（或均值模型的残差），$\E[r_t\mid\mathcal{F}_{t-1}] = 0$。**条件方差**是$\sigma_t^2 = \Var(r_t\mid\mathcal{F}_{t-1}) = \E[r_t^2\mid\mathcal{F}_{t-1}]$。若$\sigma_t^2$不是常数，并且正向依赖于近期的$r_{t-j}^2$（或近期的$\sigma_{t-j}^2$），则过程具有**波动聚集**。**无条件**方差（若存在）是$\gamma_0 = \E[r_t^2] = \E[\sigma_t^2]$。
:::

这一区别与AR(1)中$\Var(Y_t)$和$\Var(Y_t\mid\mathcal{F}_{t-1})$的区别相同：前者是一个数，后者是一个随机变量。GARCH对$\sigma_t^2$做参数化建模，使一步区间可以是**今天的**$\pm 1.96\hat\sigma_t$，而不是永远的$\pm 1.96\hat\sigma$。

::: example 模拟的GARCH，种子43 {#ex-garch-path}
从下文[[#def-garch]]中定义的GARCH(1,1)抽取一条长度为$800$的序列，$(\omega,\alpha,\beta) = (0.05, 0.10, 0.80)$，$z_t\iid\Normal(0,1)$，种子$43$。舍弃$100$个预热观测之后（$T = 700$）：

- 样本均值$\bar r = -0.004$，样本方差$0.473$（理论无条件方差$0.50$）；
- $r_t$在滞后$1$–$6$的样本ACF：$0.024,\ -0.013,\ 0.027,\ -0.006,\ -0.049,\ -0.010$；
- $r_t^2$的样本ACF：$0.129,\ 0.052,\ 0.062,\ 0.020,\ 0.110,\ 0.049,\ -0.016,\ -0.029$；
- 样本峰度$3.05$（理论值$3.35$）；
- [[#ex-arch-lm]]中定义的ARCH-LM统计量，在四个滞后上$TR^2 = 14.76$（相对$\chi^2_4$，$p = 0.005$）。

预热期之后的前八个收益率是$0.127$、$-1.116$、$0.258$、$0.808$、$-0.467$、$-0.131$、$-1.918$、$-1.071$。
::: solution
水平的ACF落在巴特利特带$\pm 1.96/\sqrt{700} \approx \pm 0.074$之内，只有滞后$5$处于边缘。平方的ACF在滞后$1$处是$0.129$，远在带外，$TR^2$在1%水平上拒绝条件同方差。这就是聚集的特征：$r_t$不相关，$r_t^2$相关。峰度只是略高于$3$，因为这组参数隐含的超额峰度不大（见[[#prop-garch-mom]]）；更厚的尾部需要更大的$\alpha$或学生$t$分布的$z_t$。这条路径是一个模拟过程，不是来自任何交易所的收益率序列。
:::
:::

::: widget distribution
dist: t
params: nu=5
a: -2
b: 2
caption: 自由度为$5$的学生$t$密度，当高斯$z_t$无法匹配样本峰度时，这是GARCH新息$z_t$的标准选择。把尾部与正态分布比较（在脑中把部件设为`normal`，或打开一个正态部件）：$\pm 2$之外有更多的概率质量，这就是厚尾这一典型事实。对$t_5$数据使用高斯一步区间$\pm 1.96\sigma_t$会覆盖不足，这就是为什么本章中的尾部风险是关于分布的陈述，而不是交易信号。
:::

## ARCH与GARCH

::: definition ARCH($q$)与GARCH($p,q$) {#def-garch}
**ARCH($q$)**过程（恩格尔，1982）是$r_t = \sigma_t z_t$，其中$z_t$独立同分布$(0,1)$，且

$$
\sigma_t^2 = \omega + \alpha_1 r_{t-1}^2 + \cdots + \alpha_q r_{t-q}^2, \qquad \omega > 0,\ \alpha_i \ge 0.
$$

**GARCH($p,q$)**过程（博勒斯列夫，1986）加入滞后的条件方差，

$$
\sigma_t^2 = \omega + \sum_{i=1}^{q}\alpha_i r_{t-i}^2 + \sum_{j=1}^{p}\beta_j \sigma_{t-j}^2.
$$ {#eq-garch}

**GARCH(1,1)**$\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta\sigma_{t-1}^2$（$\omega>0$，$\alpha\ge 0$，$\beta\ge 0$）是主力模型。过程常写在均值方程的残差上，$r_t = \mu + \phi r_{t-1} + \sigma_t z_t$；除非需要均值，本章令$\mu = \phi = 0$。
:::

$(\omega,\alpha,\beta)$的非负性保证$\sigma_t^2 \ge 0$。GARCH(1,1)是**平方**上的ARMA(1,1)：$r_t^2 = \omega + (\alpha+\beta)r_{t-1}^2 + v_t - \beta v_{t-1}$，其中$v_t = r_t^2 - \sigma_t^2$是鞅差。这就是为什么$r_t^2$的样本ACF看起来像持续性ARMA的ACF，也是为什么$\alpha+\beta$是持续性参数。

::: proposition GARCH(1,1)的矩 {#prop-garch-mom}
设$\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta\sigma_{t-1}^2$，$r_t = \sigma_t z_t$，$z_t$独立同分布$(0,1)$，且$\E[z_t^4] = \kappa_z < \infty$。

1. 若$\alpha + \beta < 1$，则$\{r_t\}$弱平稳，且$\E[r_t^2] = \omega/(1-\alpha-\beta)$。
2. 若另外有$(\kappa_z-1)\alpha^2 + 2\alpha\beta + \beta^2 < 1$（对高斯$z_t$，$\kappa_z = 3$，这就是$3\alpha^2+2\alpha\beta+\beta^2 < 1$），则$\E[r_t^4] < \infty$，并且无条件峰度超过$\kappa_z$。
3. 在(1)下，方差冲击的**半衰期**是$\log(1/2)/\log(\alpha+\beta)$期。

把$\sigma_{t-1}^2$固定在其无条件均值时，**新闻冲击**曲线是$\sigma_t^2 = \omega + \beta\bar\sigma^2 + \alpha r_{t-1}^2$，它是滞后收益率的抛物线。
:::

::: proof
对[[#eq-garch]]取$\E[\,\cdot\mid\mathcal{F}_{t-1}]$，再取$\E[\,\cdot\,]$：$\E[\sigma_t^2] = \omega + \alpha\E[r_{t-1}^2] + \beta\E[\sigma_{t-1}^2]$。在平稳性下$\E[r^2] = \E[\sigma^2]$，所以$\E[r^2](1-\alpha-\beta) = \omega$。对四阶矩，展开$\E[r_t^4] = \kappa_z\E[\sigma_t^4]$并代入[[#eq-garch]]；在所述不等式下，关于$\E[\sigma^4]$的线性方程有有限正解（博勒斯列夫，1986）。平方上的ARMA表示的AR系数是$\alpha+\beta$，其几何衰减的半衰期为$\log 2 / |\log(\alpha+\beta)|$。新闻冲击就是固定$\sigma_{t-1}^2$时的[[#eq-garch]]。
:::

若$\alpha+\beta = 1$，过程是**IGARCH**：$r_t^2$有单位根，$\E[r_t^2]$不存在（或在给定有限起点时依赖于$t$），方差预测不会回复。对于日收益率估计中常见的$\alpha+\beta \approx 0.98$，IGARCH是有用的局部近似；它是平方上的单位根模型，对预测的影响与[[time-series/unit-roots]]中水平上的单位根相同。

::: example 持续性与半衰期 {#ex-halflife}
对[[#ex-garch-path]]中的$(\omega,\alpha,\beta) = (0.05, 0.10, 0.80)$，计算无条件方差、高斯四阶矩条件、理论峰度和半衰期。
::: solution
$\alpha+\beta = 0.90 < 1$，所以$\E[r_t^2] = 0.05/0.10 = 0.50$。高斯条件：$3(0.10)^2 + 2(0.10)(0.80) + 0.80^2 = 0.03+0.16+0.64 = 0.83 < 1$，所以四阶矩存在。公式$\E[r^4]/(\E[r^2])^2 = 3\bigl(1-(\alpha+\beta)^2\bigr)/\bigl(1-2\alpha^2-(\alpha+\beta)^2\bigr)$给出$3(1-0.81)/(1-0.02-0.81) = 3\times 0.19/0.17 \approx 3.35$。半衰期：$\log 0.5 / \log 0.9 \approx 6.58$期。若一期是一天，估计方差冲击在大约一周的日数据中消失一半。[[#ex-garch-path]]中模拟的样本峰度$3.05$低于$3.35$，这是普通的有限样本噪声。
:::
:::

::: widget plot
f: omega/(1-alpha-beta); omega + alpha*x^2 + beta*(omega/(1-alpha-beta))
sliders: omega=0.05:0.01:0.12:0.01; alpha=0.1:0.02:0.3:0.02; beta=0.8:0.4:0.92:0.02
x: -3, 3
y: 0, 2.5
labels: \bar\sigma^2; \sigma^2(r_{t-1})
caption: GARCH(1,1)的无条件方差（水平线）与新闻冲击曲线，即把$\sigma_{t-1}^2$固定在其均值时，$\sigma_t^2$作为$r_{t-1} = x$的函数。提高$\alpha$：新闻冲击变陡（平方的作用更大）。在$\alpha+\beta$仍低于$1$时提高$\beta$：平均方差上升，冲击持续更久。若$\alpha+\beta$达到$1$，均值公式失效——那就是IGARCH。
:::

::: warning $\alpha+\beta < 1$不是可有可无的装饰
软件有时会报告$\hat\alpha+\hat\beta = 1.02$和一个有限的$\hat\omega$。此时隐含的无条件方差是负的或无穷大，$\sigma_t^2$的递推不是弱平稳的。要么模型是IGARCH（施加$\alpha+\beta = 1$并去掉$\omega$，或者把$\omega$保留为初始值的拐杖），要么均值方程设定有误，要么一次罕见的聚集主导了一个短样本。当分母非正时不要计算$\omega/(1-\alpha-\beta)$，也不要把非平稳GARCH当作一个定义良好的长期方差，用于预测期$60$的区间预测。
:::

## 估计与检验

高斯（拟）极大似然极大化

$$
\ell = -\frac12\sum_{t=1}^{T}\Bigl(\log\sigma_t^2 + \frac{r_t^2}{\sigma_t^2}\Bigr),
$$

其中给定$(\omega,\alpha,\beta)$和起始值$\sigma_1^2$（无条件均值，或回推值），由[[#eq-garch]]递归计算$\sigma_t^2$。在[[#prop-garch-mom]]的条件(1)以及温和的额外正则条件下，即使$z_t$不是高斯的，只要使用夹心协方差，QMLE也是一致且渐近正态的（博勒斯列夫与伍德里奇（Bollerslev and Wooldridge），1992）。若尾部是$t$分布并且估计自由度，学生$t$ MLE更有效率。

聚集的标准预检验是恩格尔的**ARCH-LM**：把$r_t^2$对常数和$r_t^2$的$q$个滞后回归，并把$TR^2$与$\chi^2_q$比较。它是ARCH($q$)中$\alpha_1 = \cdots = \alpha_q = 0$的拉格朗日乘数检验。

::: example ARCH-LM，种子43 {#ex-arch-lm}
在[[#ex-garch-path]]中$T = 700$的预热后路径上，$r_t^2$对常数和$r_t^2$四个滞后的回归有$R^2 = 0.0212$，有效观测$n = 696$，所以$TR^2 = 14.76$。$\chi^2_4$的5%临界值是$9.49$；$p$值是$0.005$。
::: solution
检验在1%水平上拒绝条件同方差。$R^2$很小，为$0.021$：在任何给定的一天，平方的四个滞后对$r_t^2$**水平**的解释很少，但它们联合起来足以拒绝常数方差。这很典型。随后GARCH(1,1)对这些平方施加一个简约的ARMA结构，而不是一个长的ARCH($q$)。
:::
:::

::: example 样本末尾的一步$\sigma_t$ {#ex-last-sigma}
[[#ex-garch-path]]的最后五个模拟收益率是$0.020$、$-0.244$、$0.008$、$0.973$、$0.728$，对应的$\sigma_t$（数据生成过程条件方差的平方根）是$0.700$、$0.665$、$0.640$、$0.615$、$0.668$。验证最后一步在舍入误差内服从给定参数下的[[#eq-garch]]。
::: solution
把所列的第四个$\sigma = 0.615$和$r = 0.973$代入**最后**一个方差的递推：

$$
\sigma_{\mathrm{last}}^2 = 0.05 + 0.10(0.973)^2 + 0.80(0.615)^2 = 0.05 + 0.0947 + 0.3026 = 0.4473,
$$

所以$\sigma_{\mathrm{last}} = \sqrt{0.4473} = 0.669$，与$0.668$在三位小数上相符（表中的$0.615$和$0.668$已经过舍入）。在平静的观测$0.020$、$-0.244$、$0.008$之后，$\sigma_t$朝着下限$\sqrt{\omega/(1-\beta)}$的方向下降；$0.973$的变动又把它推了上去。这是作为递推的聚集，而不是关于某个市场的叙事。
:::
:::

::: quiz
在日收益率上拟合的GARCH(1,1)有$\hat\alpha = 0.06$，$\hat\beta = 0.91$，$\hat\omega = 0.02$。哪一句陈述正确？
- [ ] 无条件方差是$0.02$
- [x] $\hat\alpha+\hat\beta = 0.97 < 1$，所以存在有限的无条件方差，等于$0.02/(1-0.97) \approx 0.67$；冲击的持续性很强
- [ ] 过程是IGARCH，因为$\hat\beta > 0.9$
- [ ] $\hat\alpha$不显著，因为它小于$\hat\beta$，所以模型只是$\sigma_t^2$上的AR
::: solution
$\alpha+\beta = 0.97 < 1$，不是IGARCH。无条件方差是$\omega/(1-\alpha-\beta)$，不是$\omega$。小$\alpha$配大$\beta$是通常的模式：今天的方差主要是昨天的方差，再加上昨天平方带来的适度冲击。令$\alpha = 0$会使$\sigma_t^2$在给定$\sigma_0^2$时成为确定性的，那就不是GARCH了。
:::
:::

非对称推广——**GJR-GARCH**（格洛斯滕、贾格纳坦与朗克尔（Glosten, Jagannathan and Runkle），1993）和**EGARCH**（纳尔逊（Nelson），1991）——让负的$r_{t-1}$比正的更多地提高$\sigma_t^2$，以匹配股票指数的杠杆效应。它们增加的是一个参数，而不是一条交易规则。多元GARCH（BEKK、DCC）对矩阵$\Sigma_t$建模；其识别与维数灾难问题就是[[time-series/var-models]]中的那些，再加上$\Sigma_t$的正定性。

## 已实现波动率

GARCH是根据日（或周）平方建立的$\sigma_t^2$的**模型**。如果数据是高频成交或报价，就可以通过加总日内收益率的平方来**测量**一天的方差。

::: definition 已实现方差 {#def-rv}
给定第$t$天的$M$个日内对数收益率$r_{t,i}$，**已实现方差**是$\mathrm{RV}_t = \sum_{i=1}^{M} r_{t,i}^2$，**已实现波动率**是$\sqrt{\mathrm{RV}_t}$。在对数价格为伊藤半鞅、天数固定而$M\to\infty$时，$\mathrm{RV}_t$是当天二次变差的一致估计。市场微观结构噪声（买卖价反弹、舍入）随$M$增大使$\mathrm{RV}_t$向上偏；稀疏抽样、核估计量（巴恩多夫-尼尔森、汉森、伦德与谢泼德（Barndorff-Nielsen, Hansen, Lunde and Shephard），2008）以及预平均是标准的修补办法。
:::

安德森、博勒斯列夫、迪博尔德与拉比斯（Andersen, Bollerslev, Diebold and Labys，2003，《计量经济学》）表明，$\log\mathrm{RV}_t$接近高斯分布，并且可以用基于日、周、月已实现波动率的异质自回归（科尔西（Corsi），2009）很好地建模。与GARCH的比较是实证性的：RV使用更多信息，GARCH使用较少信息和一个参数化滤波器。两者都不是对价格的预测，由某个特定合约构造的已实现波动率序列是对一种测量的示例，不是交易该合约的建议。

一个有用的诊断是把$\mathrm{RV}_t$当作$\sigma_t^2$的代理变量，并询问GARCH的$\hat\sigma_t^2$是否与之同向变动。把$\mathrm{RV}_t$对$\hat\sigma_t^2$做明瑟-扎诺维茨回归（[[time-series/forecasting]]中的预测评估）就是提出这个问题的方式。在日度预测期上$R^2$通常不高，经周度加总后更高。

::: application 风险测量不是建议
由GARCH滤波器计算的风险价值与预期损失数字——在高斯$z_t$下$\mathrm{VaR}_{t+1}^{0.05} = -\hat\mu_{t+1} - 1.65\hat\sigma_{t+1}$，在$t_\nu$下则用更厚尾的分位数——是给定过程的**模型隐含**分位数。业界把它们用作风险报告；在本图谱中，它们是把$(\hat\mu,\hat\sigma,z\text{ 的分布律})$映射为一个数字的练习。把$z_t$从高斯换成$t_5$，会使5%分位数从$1.65\sigma$变为约$2.02\sigma$（缩放后的$t_5$），增加20%，而$\hat\sigma$没有任何变化。这种敏感性正是教学要点。它不是对资本数额、对冲或投资组合的建议。
:::

::: widget sequence
a: (alpha+beta)^n
sliders: alpha=0.1:0.02:0.3:0.02; beta=0.8:0.5:0.95:0.01
N: 30
start: 0
mode: terms
limit: 0
y: -0.05, 1.05
caption: GARCH(1,1)方差冲击的持续性，$(\alpha+\beta)^{n}$。在本章默认的$(0.1,0.8)$下，半衰期约为$6.6$步。把$\alpha+\beta$推向$1$，冲击在你会画出的任何样本中都不会消失。若滑块组合超过$1$，图像就不再是平稳的GARCH。
:::

## 由此通向何处

GARCH残差$r_t/\hat\sigma_t$是许多资产定价检验的输入：仍有聚集的因子模型残差需要GARCH（或至少HAC）标准误，这是[[time-series/financial-econometrics]]的实用要点之一。随机波动率模型和已实现波动率模型，是超越单个GARCH(1,1)的自然下一步；多元情形也是如此，其中研究对象是协方差$\Sigma_t$而不是标量$\sigma_t^2$。期权隐含波动率又是另一种测量，它建立在定价模型之上（[[asset-pricing]]和衍生品课程），比较隐含波动率与已实现波动率是关于信息集的**计量经济学**练习，不是一笔交易。

::: history
**1963年，曼德博（Benoit Mandelbrot）。**棉花期货价格变动有厚尾，大幅变动会聚集；高斯独立同分布增量是错误的模型。

**1965年，法马（Eugene Fama）。**美国股票日收益率接近不相关，但不是高斯分布的。

**1982年，恩格尔（Robert Engle）。**ARCH：作为滞后平方之函数的参数化条件方差，附有LM检验和MLE。（2003年诺贝尔奖，与格兰杰分享。）

**1986年，博勒斯列夫（Tim Bollerslev）。**GARCH：$\sigma_t^2$的一种简约的类ARMA递推，用两个参数而不是长的ARCH滞后来拟合持续性。

**1991年，纳尔逊（Daniel Nelson）；1993年，格洛斯滕、贾格纳坦与朗克尔（Glosten, Jagannathan and Runkle）。**EGARCH与GJR-GARCH，容许杠杆效应。

**2003年，安德森、博勒斯列夫、迪博尔德与拉比斯（Andersen, Bollerslev, Diebold and Labys）。**由高频收益率得到的已实现波动率，作为一种测量，而不仅是一个模型。
:::

::: summary
- 收益率在**水平**上的ACF往往很小，在**平方**上的ACF则很大：波动聚集（[[#def-condvar]]）。这是典型事实，不是交易信号。
- ARCH($q$)与GARCH($p,q$)对$\sigma_t^2 = \Var(r_t\mid\mathcal{F}_{t-1})$建模。若$\alpha+\beta<1$，GARCH(1,1)弱平稳，且$\E[r_t^2]=\omega/(1-\alpha-\beta)$（[[#def-garch]]，[[#prop-garch-mom]]）。
- 持续性是$\alpha+\beta$；半衰期为$\log 2/|\log(\alpha+\beta)|$。IGARCH（$\alpha+\beta=1$）没有有限的无条件方差。
- QMLE是默认估计量；ARCH-LM是默认预检验。若$z_t$有厚尾，高斯区间会覆盖不足。
- 已实现方差加总日内平方，在经过微观结构校正后测量一天的二次变差（[[#def-rv]]）。把RV与GARCH的$\hat\sigma_t^2$比较就是预测评估。
- 这些对象都不是投资建议。拟合出的$\sigma_t$是一个给定过程的模型中的一个数字。
:::

## 习题

::: exercise 无条件方差 {level=1 check="0.5"}
对$\omega = 0.05$，$\alpha = 0.10$，$\beta = 0.80$，计算$\E[r_t^2]$。（输入方差。）
::: solution
$0.05/(1-0.10-0.80) = 0.05/0.10 = 0.5$。
:::
:::

::: exercise 持续性 {level=1 check="0.9"}
在同一个GARCH(1,1)中，$\alpha+\beta$是多少？（输入这个和。）
::: solution
$0.10+0.80 = 0.90$。
:::
:::

::: exercise 半衰期 {level=2 check="6.58"}
在$\alpha+\beta = 0.9$时，把半衰期$\log(1/2)/\log(\alpha+\beta)$算到两位小数。（输入半衰期。）
::: solution
$\log 0.5 / \log 0.9 \approx (-0.693147)/(-0.105361) = 6.58$。
:::
:::

::: exercise ARCH-LM判断 {level=1}
$TR^2 = 14.76$，$q = 4$。$\chi^2_4$的5%临界值是$9.49$。你在5%水平上拒绝条件同方差吗？
::: solution
拒绝：$14.76 > 9.49$。
:::
:::

::: exercise 新闻冲击 {level=2}
一个GARCH(1,1)有$\omega = 0.05$，$\alpha = 0.10$，$\beta = 0.80$，$\sigma_{t-1}^2 = 0.50$。分别对$r_{t-1} = 2$和$r_{t-1} = 0$计算$\sigma_t^2$。
::: solution
$\sigma_t^2 = 0.05 + 0.10 r_{t-1}^2 + 0.80\times 0.50 = 0.45 + 0.10 r_{t-1}^2$。对$r_{t-1} = 2$，$\sigma_t^2 = 0.45+0.40 = 0.85$。对$r_{t-1} = 0$，$\sigma_t^2 = 0.45$。一次两个标准差的变动（相对于无条件的$\sigma = \sqrt{0.5}\approx 0.71$，所以$2$是很大的收益率）使条件方差比平静日的值几乎翻倍。
:::
:::

::: exercise IGARCH {level=2}
若$\alpha+\beta = 1$且$\omega > 0$，为什么$\omega/(1-\alpha-\beta)$不是方差？给定今天的$\sigma_t^2$，$h$步方差预测随$h$增大会怎样？
::: solution
分母为零，所以公式没有定义（或为无穷大）。在IGARCH下，若$\omega>0$，则$\E[r_{t+h}^2\mid\mathcal{F}_t] = \sigma_{t+h\mid t}^2 = \sigma_t^2 + \omega h$（方差中的漂移）；若$\omega = 0$，则$=\sigma_t^2$（方差中的随机游走）。无论哪种情形，预测都不会回复到有限的均值。长预测期的区间会不断变宽。
:::
:::

::: exercise 四阶矩界 {level=2}
对高斯GARCH(1,1)，检查$(\alpha,\beta) = (0.20, 0.70)$是否满足有限峰度条件$3\alpha^2+2\alpha\beta+\beta^2 < 1$。$(0.10, 0.80)$呢？
::: solution
对$(0.20, 0.70)$：$3(0.04)+2(0.14)+0.49 = 0.12+0.28+0.49 = 0.89 < 1$，峰度有限。对$(0.10, 0.80)$：$0.03+0.16+0.64 = 0.83 < 1$，也有限，如[[#ex-halflife]]所示。（$(0.30, 0.60)$给出$0.27+0.36+0.36 = 0.99$，处于边缘。）
:::
:::

::: exercise 为什么水平看起来是白噪声 {level=3}
利用$r_t = \sigma_t z_t$，其中$z_t$独立于$\mathcal{F}_{t-1}$，$\E[z_t] = 0$，$\sigma_t$是$\mathcal{F}_{t-1}$可测的，证明对$k \ge 1$有$\E[r_t r_{t-k}] = 0$。为什么这**并不**意味着$r_t^2$与$r_{t-k}^2$不相关？
::: solution
$\E[r_t r_{t-k}\mid\mathcal{F}_{t-1}] = \sigma_t r_{t-k}\E[z_t\mid\mathcal{F}_{t-1}] = 0$，所以$\E[r_t r_{t-k}] = 0$。对平方，$\E[r_t^2 r_{t-k}^2] = \E[\sigma_t^2 r_{t-k}^2]$，而$\sigma_t^2$是$r_{t-1}^2, \sigma_{t-1}^2, \ldots$的函数，因而也是$r_{t-k}^2$的函数。乘积不必能够分解。不相关的水平与相关的平方可以共存于同一个过程，因为相关是线性运算，而聚集是关于二次量的陈述。
:::
:::

::: exercise 改变新息分布 {level=3}
一步5%高斯VaR数字是$1.65\sigma_t$。对标准化的$t_5$（方差为$1$），5%分位数约为$2.02$。在保持$\sigma_t$不变时，若从高斯$z_t$换成$t_5$，VaR数字增加百分之几？这说明了什么教学要点？
::: solution
$2.02/1.65 - 1 \approx 0.224$，增加$22\%$。同一个GARCH滤波器、同一个$\sigma_t$，一旦尾部分布改变，就产生显著不同的分位数。因此报告的VaR是关于$(\sigma_t, z\text{ 的分布律})$的联合陈述，而不是对“那个”风险的测量。这是报告新息假设的理由，而不是挑一个数字并据此交易的理由。
:::
:::

::: exercise 已实现与GARCH {level=2}
给出两个理由，说明即使$\mathrm{RV}_t$和由日收益率估计的GARCH $\hat\sigma_t^2$都是“当天的方差”，它们也不必相等。
::: solution
(1) 信息：RV使用日内收益率；GARCH只使用日平方和一个关于过去的参数化滤波器。(2) 对象：RV估计的是一条观测路径的二次变差，包括跳跃；GARCH的$\sigma_t^2$是**条件期望**$\E[r_t^2\mid\mathcal{F}_{t-1}^{\mathrm{daily}}]$，不包括当天实现的冲击。明瑟-扎诺维茨$R^2$远低于$1$是预料之中的，并不是任一测量的失败。
:::
:::
