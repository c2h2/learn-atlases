拟合好的ARMA模型只有在它对样本之外的日期有所言说时才有用。**预测**是用日期为$t$及更早的信息构造$Y_{t+h}$的预测量，并诚实地说明该预测量可能错多少。这一理论比ARMA更古老：最小均方误差预测量是条件期望，对高斯过程它是线性的。博克斯（Box）与詹金斯（Jenkins）把线性预测量变成估计出的ARMA的递归函数；迪博尔德（Diebold）与马里亚诺（Mariano）（1995）把两种预测方法的比较变成一个[假设检验](/a/maths/lesson.php?c=statistics&l=hypothesis-testing&lang=zh)。

本章推导因果ARMA过程的线性$h$步预测及其均方误差，构造区间预测，讨论作为面向预测的模型选择准则的信息准则，并在样本外评估预测。例题中的数字来自[[time-series/arma-models]]中使用的同一条种子$7$的AR(1)，因此估计值相互吻合。这些数字是那条模拟路径的性质。它们不是对任何真实经济或市场的预测，本章中也没有任何内容是投资、交易或政策建议。

## 预测问题

令$\mathcal{F}_t$表示日期$t$可得的信息——在本章中通常是$\{Y_s : s \le t\}$，或它的一个有限窗口。$Y_{t+h}$的**点预测**是任意一个$\mathcal{F}_t$可测的随机变量$\hat Y_{t+h\mid t}$。除非指明其他损失，其准确性用**均方误差**$\E[(Y_{t+h}-\hat Y_{t+h\mid t})^2]$来评判。

::: theorem 最小均方误差预测 {#thm-mse}
若$\E[Y_{t+h}^2] < \infty$，则在$\mathcal{F}_t$可测的$g$中，$\E[(Y_{t+h}-g)^2]$的唯一（在几乎必然相等的意义下）极小化者是条件期望

$$
\hat Y_{t+h\mid t}^{\star} = \E[Y_{t+h}\mid \mathcal{F}_t].
$$

达到的均方误差是$\E\bigl[\Var(Y_{t+h}\mid\mathcal{F}_t)\bigr]$。若$(Y_t)$是联合高斯的，则$\E[Y_{t+h}\mid\mathcal{F}_t]$是生成$\mathcal{F}_t$的那些变量的仿射函数。
:::

::: proof
对任何竞争者$g$，

$$
Y_{t+h} - g = \bigl(Y_{t+h} - \E[Y_{t+h}\mid\mathcal{F}_t]\bigr) + \bigl(\E[Y_{t+h}\mid\mathcal{F}_t] - g\bigr).
$$

取期望时交叉项消失，因为第一个因子在给定$\mathcal{F}_t$时条件均值为零，而第二个因子是$\mathcal{F}_t$可测的。配方得到$\E[(Y_{t+h}-g)^2] = \E[(Y_{t+h}-\E[Y_{t+h}\mid\mathcal{F}_t])^2] + \E[(\E[Y_{t+h}\mid\mathcal{F}_t]-g)^2]$，它在$g = \E[Y_{t+h}\mid\mathcal{F}_t]$处唯一地取到极小。联合高斯性使每一个条件期望都是线性的，这是关于多元正态分布的标准事实（[联合分布](/a/maths/lesson.php?c=probability&l=joint-distributions&lang=zh)）。
:::

有两点说明可以防止对[[#thm-mse]]的过度解读。第一，平方误差是对损失的一种选择。对偏斜的变量——日降雨量，或接近零的短期利率——期望绝对误差的极小化者是条件中位数，而不是均值。第二，$\mathcal{F}_t$是对信息的一种选择。使用了GDP未来修订值的预测，不是在$t$时刻能够做出的预测；这就是预测评估中所强调的**实时**约束。

当我们把$g$限制为$\{Y_s, s\le t\}$的线性函数时，极小化者是**线性投影**$P(Y_{t+h}\mid \{Y_s, s\le t\})$，它对高斯ARMA与条件期望重合，而且在没有高斯性时仍然定义良好。下面所有ARMA预测都是线性投影。它们由沃尔德表示$Y_t - \mu = \sum_{j=0}^{\infty}\psi_j\varepsilon_{t-j}$（$\psi_0 = 1$）计算。

::: proposition 线性预测的沃尔德公式 {#prop-wold-fcast}
设$Y_t - \mu = \sum_{j=0}^{\infty}\psi_j\varepsilon_{t-j}$是因果且弱平稳的，$\varepsilon_t$是一步新息，$\varepsilon_t = Y_t - P(Y_t\mid \{Y_s, s<t\})$。则$h$步线性预测量及其均方误差为

$$
\hat Y_{t+h\mid t} = \mu + \sum_{j=h}^{\infty}\psi_j\varepsilon_{t+h-j}, \qquad \mathrm{MSE}(h) = \sigma^2\sum_{j=0}^{h-1}\psi_j^2.
$$ {#eq-wold-fcast}

当$h\to\infty$时，$\hat Y_{t+h\mid t} \to \mu$且$\mathrm{MSE}(h) \to \gamma_0$。
:::

::: proof
把$Y_{t+h}-\mu$拆成$\sum_{j=0}^{h-1}\psi_j\varepsilon_{t+h-j} + \sum_{j=h}^{\infty}\psi_j\varepsilon_{t+h-j}$。第一个和与$\mathcal{F}_t$正交，因为$\varepsilon_{t+1},\ldots,\varepsilon_{t+h}$中的每一个都与之正交。第二个和是$\mathcal{F}_t$可测的（它涉及$\varepsilon_t, \varepsilon_{t-1},\ldots$）。因此线性投影是第二个和加上$\mu$，均方误差是第一个和的方差，由各$\varepsilon$的正交性，它就是[[#eq-wold-fcast]]。$\psi$的平方可和性使均方误差的尾部趋于$\gamma_0 = \sigma^2\sum_{j=0}^{\infty}\psi_j^2$，并使预测中过去$\varepsilon$的系数消失。
:::

这个公式有一个简单的解读。$h$步预测保留了乘以**已经观测到**的冲击的每一个沃尔德系数，并丢弃那些乘以尚未实现的冲击的系数。在线性预测量中，被丢弃的系数是预测误差的唯一来源。

## 由ARMA模型做预测

对因果AR($p$)，沃尔德系数服从与过程相同的递推，预测也服从它。

::: proposition AR($p$)预测 {#prop-ar-fcast}
对因果AR($p$)$Y_t = c + \phi_1 Y_{t-1}+\cdots+\phi_p Y_{t-p}+\varepsilon_t$，线性预测满足齐次递推

$$
\hat Y_{t+h\mid t} = c + \phi_1 \hat Y_{t+h-1\mid t} + \cdots + \phi_p \hat Y_{t+h-p\mid t}, \qquad h \ge 1,
$$

约定对$j \ge 0$有$\hat Y_{t-j\mid t} = Y_{t-j}$。对AR(1)$Y_t = c + \phi Y_{t-1}+\varepsilon_t$，$|\phi|<1$，

$$
\hat Y_{t+h\mid t} = \mu + \phi^h (Y_t - \mu), \qquad \mathrm{MSE}(h) = \sigma^2\frac{1-\phi^{2h}}{1-\phi^2},
$$ {#eq-ar1-fcast}

其中$\mu = c/(1-\phi)$。
:::

::: proof
把日期$t+h$的AR方程线性投影到$\mathcal{F}_t$上。对$h=1$，$P(\varepsilon_{t+1}\mid\mathcal{F}_t) = 0$且$P(Y_t\mid\mathcal{F}_t) = Y_t$，这就是递推的一步情形。对$h > 1$，同样的论证适用，只是把$Y_{t+h-j}$换成它已经算出的预测。对AR(1)，从$\hat Y_{t\mid t} = Y_t$出发迭代$\hat Y_{t+h\mid t} = c + \phi\hat Y_{t+h-1\mid t}$，得到[[#eq-ar1-fcast]]。均方误差是$\sigma^2\sum_{j=0}^{h-1}\phi^{2j}$，即$\psi_j = \phi^j$的几何部分和。
:::

AR(1)预测是最后一个观测与无条件均值的加权平均，前者的权重为$\phi^h$。持续性强的序列（$\phi$接近$1$）的预测会长时间停留在$Y_t$附近；弱相依的序列几乎立刻弹回$\mu$。这是**预测**的均值回复，并不是断言任何特定的真实序列将会回复。

对MA($q$)，当$j > q$时$\psi_j = 0$，所以对所有$h > q$有$\mathrm{MSE}(h) = \gamma_0$：超出MA的记忆之后，预测就只是$\mu$，区间就是无条件区间。对ARMA，一步预测可直接由方程得到（MA部分使用已估计的残差）；$h$步预测如[[#prop-ar-fcast]]那样迭代，把未来的$\varepsilon$换成零。

::: example 理论AR(1)预测 {#ex-ar1-theo-f}
设$Y_t = 0.7 Y_{t-1} + \varepsilon_t$，$\sigma^2 = 1$，$Y_t = 2$。对$h = 1,2,5$计算$\hat Y_{t+h\mid t}$和$\mathrm{MSE}(h)$，以及长期均方误差。
::: solution
这里$\mu = 0$，$\phi = 0.7$。于是$\hat Y_{t+1\mid t} = 0.7\times 2 = 1.4$，$\hat Y_{t+2\mid t} = 0.49\times 2 = 0.98$，$\hat Y_{t+5\mid t} = 0.7^5 \times 2 = 0.16807\times 2 = 0.336$。均方误差为

$$
\mathrm{MSE}(1) = 1, \quad \mathrm{MSE}(2) = 1+0.49 = 1.49, \quad \mathrm{MSE}(5) = \frac{1-0.7^{10}}{1-0.49} = \frac{1-0.02825}{0.51} \approx 1.905,
$$

长期均方误差是$\gamma_0 = 1/0.51 \approx 1.961$。在$h = 5$时，预测误差方差已经是无条件方差的97%：对$\phi = 0.7$而言，五步已是很长的预测期。
:::
:::

::: example 估计的预测，种子7 {#ex-ar1-est-f}
在长度为$T = 200$（舍弃预热期之后）的种子$7$ AR(1)样本上，OLS给出$\hat c = -0.0264$，$\hat\phi = 0.6793$，$\hat\sigma^2 = 0.8485$。最后一个观测是$y_T = -1.473$。用这些估计值代替$(c,\phi,\sigma^2)$代入[[#eq-ar1-fcast]]，对$h = 1,2,5,10$计算预测、均方误差和近似95%区间的半宽$1.96\sqrt{\mathrm{MSE}(h)}$。
::: solution
隐含的均值是$\hat\mu = \hat c/(1-\hat\phi) = -0.0264/0.3207 = -0.0825$。于是$\hat Y_{T+h\mid T} = -0.0825 + (0.6793)^h\bigl(-1.473 - (-0.0825)\bigr) = -0.0825 + (0.6793)^h(-1.390)$。数值上

| $h$ | 预测 | 均方误差 | 标准误 | 95%半宽 |
|---|---|---|---|---|
| $1$ | $-1.027$ | $0.849$ | $0.921$ | $1.805$ |
| $2$ | $-0.724$ | $1.240$ | $1.114$ | $2.183$ |
| $5$ | $-0.284$ | $1.543$ | $1.242$ | $2.434$ |
| $10$ | $-0.112$ | $1.575$ | $1.255$ | $2.460$ |

点预测从$-1.03$移向均值$-0.08$；$h = 10$处的区间已几乎就是无条件区间。这些数字描述的是模拟序列。它们不是对某个真实变量的预测。
:::
:::

::: widget plot
f: s2*(1-phi^(2*x))/(1-phi^2); s2/(1-phi^2)
sliders: phi=0.7:0.1:0.95:0.05; s2=1:0.4:2:0.1
x: 1, 24
y: 0, 12
labels: \mathrm{MSE}(h); \gamma_0
caption: 因果AR(1)的预测均方误差作为预测期$h = x$的函数，与无条件方差$\gamma_0$（水平线）对照。把$\phi$升向$1$：均方误差爬升缓慢，要很多步才达到“长期”区间。在$\phi = 1$时公式失效——随机游走的均方误差是$h\sigma^2$，它不会趋平。
:::

::: warning [[#eq-wold-fcast]]中缺少参数不确定性
[[#eq-wold-fcast]]中的均方误差把$(\phi,\theta,\sigma^2)$当作已知。实践中它们是估计出来的，这一额外的不确定性在小样本和长预测期中是实质性的。一种博克斯-詹金斯风格的粗略修正，把一步均方误差放大$k/T$，其中$k$是被估计参数的个数。自助法和贝叶斯预测分布能更仔细地把参数不确定性纳入其中。在$T = 40$、有三个被估计参数时，把$\hat Y \pm 1.96\hat\sigma$报告为一步预测的95%区间是过于乐观的。
:::

## 区间预测

若新息是高斯的，则$Y_{t+h}\mid\mathcal{F}_t \sim \Normal\bigl(\hat Y_{t+h\mid t}, \mathrm{MSE}(h)\bigr)$，区间

$$
\hat Y_{t+h\mid t} \pm z_{1-\alpha/2}\sqrt{\mathrm{MSE}(h)}
$$

具有精确的条件覆盖率$1-\alpha$。若新息不是高斯的但方差有限，则在许多$\psi_j\varepsilon_{t+h-j}$之和已经起作用的预测期上，由[中心极限定理](/a/maths/lesson.php?c=probability&l=limit-theorems&lang=zh)，同一区间具有渐近覆盖率$1-\alpha$。在$h = 1$时，覆盖率的好坏完全取决于新息分布：金融收益率（在[[time-series/volatility]]中处理）有厚尾，高斯一步区间会覆盖不足。

一个有用的检查是在留出样本上比较过去区间预测的**经验覆盖率**与名义的$1-\alpha$。声称95%、实际只有80%的时间包含结果的区间，不管公式如何，都不是95%区间。

::: example 一个高斯区间 {#ex-interval}
利用[[#ex-ar1-est-f]]，构造$h = 1$和$h = 10$的95%区间。相对于$Y_t$的无条件分布解释$h = 10$的区间。
::: solution
对$h = 1$：$-1.027 \pm 1.96\times 0.921 = (-2.832,\ 0.778)$。对$h = 10$：$-0.112 \pm 1.96\times 1.255 = (-2.571,\ 2.348)$。在$h = 10$时无条件标准差已是$\sqrt{1.575}\approx 1.255$（而由样本方差$1.591$得到的$\sqrt{\hat\gamma_0}$是$1.261$），所以$h = 10$的区间基本上就是$\Normal(-0.08, 1.59)$随机变量的无条件95%带。十步已经抹去了$y_T = -1.47$中的信息。
:::
:::

::: widget sequence
a: -0.0825 + (phi^n)*(-1.390)
sliders: phi=0.68:0.2:0.95:0.01
N: 16
start: 0
mode: terms
limit: -0.0825
y: -1.6, 0.3
caption: 种子$7$ AR(1)的点预测作为预测期$n$的函数，使用[[#ex-ar1-est-f]]中的$\hat\mu = -0.0825$和$y_T - \hat\mu = -1.390$。增大$\phi$，向均值的回归就被拉长。在$n = 0$处，“预测”就是$y_T$本身。
:::

## 面向预测的模型选择

AIC和BIC已在[[time-series/arma-models#def-aic]]中定义。它们作为**预测**准则的理由是：AIC是拟合模型的期望一步库尔贝克-莱布勒（Kullback–Leibler）风险的近似无偏估计量，并且在真实过程不是有限阶ARMA时是渐近有效的（柴田（Shibata），1980）；当存在真实有限阶数时，BIC对该阶数是一致的（施瓦茨（Schwarz），1978）。如果目标是一步预测，而你不相信世界是一个低阶ARMA，那么AIC（或其小样本版本AICc）是默认选择。如果目标是还原一个你相信是有限阶的数据生成过程，就用BIC。

两个准则都不能替代**样本外**评估。一个模型可能在AIC上胜出，却在真正的留出样本上落败，因为AIC是样本内均方误差所用的同一组残差的函数。

对长度为$T$的序列，一种实用的划分是在$1,\ldots,R$上估计，在$R+1,\ldots,T$上评估一步（或$h$步）预测，可以用**固定**起点（参数冻结在$R$）、长度为$R$的**滚动**窗口，或者不断增长的**递归**窗口。滚动与递归方案产生一列预测误差$e_{t+h\mid t} = Y_{t+h} - \hat Y_{t+h\mid t}$，其均方就是**均方预测误差**（MSPE）

$$
\mathrm{MSPE} = \frac{1}{T-R-h+1}\sum_{t=R}^{T-h} e_{t+h\mid t}^2.
$$

用MSPE比较两种方法是预测评估的起点；接下来的迪博尔德-马里亚诺检验要问的是，MSPE上的差距能否与噪声区分开。

::: example 留出样本MSPE，种子7 {#ex-holdout}
把长度为$200$的种子$7$ AR(1)样本分为$160$个观测的训练样本和$40$个观测的留出样本。在训练样本上估计的带截距AR(1)给出$\hat c = -0.0341$，$\hat\phi = 0.6956$。在留出样本上的递归一步预测（用实现值更新滞后$Y$，参数保持固定）有$\mathrm{MSPE}_{\mathrm{AR}} = 0.616$。无变化（随机游走）预测有$\mathrm{MSPE}_{\mathrm{RW}} = 0.763$。训练样本均值预测有$\mathrm{MSPE}_{\mathrm{mean}} = 0.797$。第一个留出观测是$-1.224$；由$y_{160} = -0.124$得到的AR预测是$-0.120$。
::: solution
AR(1)胜出——当数据生成过程是$\phi = 0.7$的平稳AR(1)时，面对随机游走竞争者它理应如此。差距$0.763-0.616 = 0.147$约为AR的MSPE的24%。均值预测最差：留出样本中恰好有几个较大的负值，常数预测量无法跟踪它们。第一步的示例是普通的AR(1)算术：$-0.034 + 0.696\times(-0.124) = -0.120$。四十个留出点是一个很小的评估样本；[[#ex-dm]]给这一比较加上标准误。
:::
:::

## 评估预测

令$e_{1,t}$和$e_{2,t}$为两种方法的预测误差（同一目标、同一数据版本、同一信息集），令$d_t = e_{1,t}^2 - e_{2,t}^2$为平方误差下的**损失差**。若$\E[d_t] < 0$，则方法1在总体中更好。

::: definition 迪博尔德-马里亚诺检验 {#def-dm}
同等预测准确性的**迪博尔德-马里亚诺统计量**是

$$
\mathrm{DM} = \frac{\bar d}{\widehat{\mathrm{se}}(\bar d)},
$$

其中$\bar d$是评估窗口上$d_t$的样本均值，$\widehat{\mathrm{se}}(\bar d)$是异方差与自相关一致（HAC）标准误（Newey-West，对$h$步误差截断滞后至少为$h-1$，因为在正确设定下$h$步误差是MA($h-1$)）。在原假设$\E[d_t] = 0$与温和的正则条件下，$\mathrm{DM} \to_d \Normal(0,1)$。
:::

该检验比较的是**预测方法**，不是模型。当方法非嵌套时、当方法嵌套时（在边界处有一些注意事项；见克拉克与麦克拉肯（Clark and McCracken，2001）），以及当预测来自调查而非估计的模型时，它都有效。它不能做的是告诉你某个模型是“真的”。一种方法的MSPE可以低于另一种，却仍然严重失准。

第二个、要求更高的检查是**明瑟-扎诺维茨（Mincer–Zarnowitz）**校准：若预测是条件均值，则回归

$$
Y_{t+h} = a + b\,\hat Y_{t+h\mid t} + u_{t+h}
$$

应有$(a,b) = (0,1)$。当预测比目标更嘈杂时，通常的发现是斜率$b < 1$——这是衰减的后果，不一定是$a$中有偏误。

::: example 一个DM计算 {#ex-dm}
在$P = 40$的留出样本上，设损失差$d_t = e_{\mathrm{AR},t}^2 - e_{\mathrm{RW},t}^2$的样本均值为$\bar d = 0.616 - 0.763 = -0.147$（把[[#ex-holdout]]的MSPE差距当作$\bar d$使用），Newey-West标准误为$0.090$。计算DM以及相对$\Normal(0,1)$的双侧$p$值。
::: solution
$\mathrm{DM} = -0.147/0.090 = -1.63$。双侧$p$值是$2(1-\Phi(1.63)) \approx 0.10$。在5%水平上我们不会拒绝同等准确性；在10%水平上会拒绝。四十个损失差观测并不多，$0.15$的差距配上$0.09$的HAC标准误，正是对此的诚实陈述。AR方法看起来更好；在通常的5%检验水平上，样本并不能证明这一点。（数值标准误$0.090$是一个示意性的HAC数字，与这一留出样本上$d_t$的数量级一致；论文中应报告的数字，是由40个单独的$d_t$完整计算的Newey-West标准误。）
:::
:::

::: quiz
在$P = 200$个预测上比较两种一步方法。方法A的MSPE为$1.00$，方法B为$1.04$。DM统计量是$0.4$。哪种报告是准确的？
- [ ] A显著更好，因为$1.00 < 1.04$
- [x] 相对于损失差的抽样变异，这一差距很小；我们不拒绝同等准确性
- [ ] B更好，因为它的MSPE更大，因而更保守
- [ ] 不能使用DM，因为两个MSPE很接近
::: solution
DM是$0.4$，远低于$1.96$。考虑到HAC标准误所捕捉的任何序列相关，在$P = 200$时MSPE上4%的差距完全在噪声范围之内。MSPE越小越好，所以B并不在任何使其更可取的意义上“更保守”。MSPE接近是**运行**DM的理由，而不是跳过它的理由。
:::
:::

::: intuition 为什么一步误差应当是白噪声
若$\hat Y_{t+1\mid t} = \E[Y_{t+1}\mid\mathcal{F}_t]$，则误差$\varepsilon_{t+1} = Y_{t+1}-\hat Y_{t+1\mid t}$与每一个$\mathcal{F}_t$可测随机变量不相关，包括过去的误差。因此一步预测误差中残留的ACF，是$\mathcal{F}_t$中的信息未被利用的证据——这是坏的预测，而不是“只是噪声”。多步误差是另一回事：即使一步误差是白噪声，$h$步误差也是MA($h-1$)，因为它们共享中间的冲击。
:::

::: application 宏观经济预测比较
米斯-罗格夫（Meese–Rogoff，1983，《美国经济评论》）发现，在样本外均方误差上，随机游走胜过一系列结构性汇率模型。这是本章精神下最著名的否定性结果：样本内拟合没有经受住真正的预测比较。后续工作（罗格夫与斯塔夫拉凯娃（Rogoff and Stavrakeva，2008）；罗西（Rossi，2013））对这一结果做了限定——有些模型在长预测期上胜出，有些则因参数的小样本不稳定而落败——但没有推翻其方法论上的教训。一支相关的、更为积极的文献，用MSPE和校准来评估调查预测（SPF、Consensus Economics、中央银行工作人员预测）。这些评估是关于**方法与机构**的，不是关于交易规则的，而且它们有时间标记：截至2019年的SPF比较，不是截至2024年的比较。
:::

::: widget montecarlo
mode: pi
n: 1000
caption: 用随机点对$\pi$做蒙特卡罗估计，以此展示模拟误差如何像$1/\sqrt{n}$那样缩小。同样的$1/\sqrt{n}$速度支配着MSPE和迪博尔德-马里亚诺统计量的标准误：把评估窗口加倍并不会使精度加倍。下一章中单位根检验的临界值，最初就是用这种模拟制表的。
:::

## 由此通向何处

平稳ARMA的点预测和区间预测假定未来与过去取自同一过程。若序列有单位根，正确的预测（近似地）是最后一个观测，均方误差随$h$线性增长而不是趋平；这就是[[time-series/unit-roots]]。若几条序列被联合预测，[[time-series/var-models]]的VAR会产生一个预测向量和一个均方误差矩阵。若一步误差的**方差**随时间变化，ARMA的点预测也许仍然合理，而区间则不然；[[time-series/volatility]]修复区间。一旦有几种方法摆在桌面上，组合预测——贝茨与格兰杰（Bates and Granger，1969）、蒂默曼（Timmermann，2006）——就是自然的下一步，而它仍然是关于方法的陈述，不是建议持有某个头寸。

::: history
**1939年，柯尔莫哥洛夫（Kolmogorov）；1941年，维纳（Wiener）。**平稳过程的线性最小二乘预测问题在谱域中得到解决，给出了ARMA预测所特化的公式。

**1969年，贝茨（J. M. Bates）与格兰杰（Clive Granger）。**《预测的组合》（*The combination of forecasts*）表明两个预测的加权平均可以胜过两者，这一结果至今仍在组织集成预测。

**1970年，博克斯（Box）与詹金斯（Jenkins）。**递归ARMA预测、由$\psi$权重得到的预测误差方差，以及区间预测进入了应用工作。

**1983年，米斯（Richard Meese）与罗格夫（Kenneth Rogoff）。**结构模型给出的样本外汇率“预测”输给了随机游走，使真正的留出样本评估成为一项要求而非选项。

**1995年，迪博尔德（Francis Diebold）与马里亚诺（Roberto Mariano）。**他们的同等预测准确性检验，为应用工作一直在非正式地进行的MSPE比较给出了标准误。
:::

::: summary
- 最小均方误差预测是条件均值；对因果ARMA，它是线性的沃尔德公式[[#eq-wold-fcast]]（[[#thm-mse]]，[[#prop-wold-fcast]]）。
- AR预测迭代差分方程，把未来的$Y$换成预测，把未来的$\varepsilon$换成零。对AR(1)，$\hat Y_{t+h\mid t} = \mu + \phi^h(Y_t-\mu)$且$\mathrm{MSE}(h)=\sigma^2(1-\phi^{2h})/(1-\phi^2)$（[[#prop-ar-fcast]]）。
- 区间预测加上$\pm z\sqrt{\mathrm{MSE}(h)}$。除非使用修正或自助法，它们忽略参数不确定性；若一步新息有厚尾，它们会覆盖不足。
- AIC是面向预测的样本内准则；留出样本上的样本外MSPE是直接的检查。迪博尔德-马里亚诺检验判断MSPE上的差距是否只是噪声（[[#def-dm]]）。
- 一步预测误差应当与$\mathcal{F}_t$不相关。残留的ACF意味着有信息未被利用。这些程序都不是交易规则或政策建议。
:::

## 习题

::: exercise AR(1)一步预测 {level=1 check="1.4"}
对$Y_t = 0.7 Y_{t-1}+\varepsilon_t$和$Y_t = 2$，$\hat Y_{t+1\mid t}$是多少？（输入预测值。）
::: solution
$0.7\times 2 = 1.4$。
:::
:::

::: exercise AR(1)五步预测 {level=1 check="0.336"}
在同样的设定下，把$\hat Y_{t+5\mid t}$算到三位小数。（输入预测值。）
::: solution
$0.7^5 \times 2 = 0.16807\times 2 = 0.336$。
:::
:::

::: exercise 一步均方误差 {level=1 check="1"}
若该AR(1)中$\sigma^2 = 1$，$\mathrm{MSE}(1)$是多少？（输入均方误差。）
::: solution
一步误差是$\varepsilon_{t+1}$，所以$\mathrm{MSE}(1) = \sigma^2 = 1$。
:::
:::

::: exercise 两步均方误差 {level=2 check="1.49"}
对同一AR(1)，计算$\mathrm{MSE}(2)$。（输入均方误差。）
::: solution
$\mathrm{MSE}(2) = \sigma^2(1+\phi^2) = 1+0.49 = 1.49$。
:::
:::

::: exercise 预测的均值回复 {level=2}
一个AR(1)有$\mu = 4$，$\phi = 0.5$，$Y_t = 10$。计算$\hat Y_{t+1\mid t}$、$\hat Y_{t+2\mid t}$和$\lim_{h\to\infty}\hat Y_{t+h\mid t}$。
::: solution
$\hat Y_{t+1\mid t} = 4 + 0.5(10-4) = 7$，$\hat Y_{t+2\mid t} = 4 + 0.25\times 6 = 5.5$，极限是$\mu = 4$。每一步把与均值的差距减半。
:::
:::

::: exercise MA(1)两步预测 {level=2}
对$Y_t = \varepsilon_t + 0.4\varepsilon_{t-1}$，$\sigma^2 = 1$，证明$\hat Y_{t+2\mid t} = 0$，并计算$\mathrm{MSE}(1)$和$\mathrm{MSE}(2)$。
::: hint
$\psi_0 = 1$，$\psi_1 = 0.4$，对$j \ge 2$有$\psi_j = 0$。
:::
::: solution
由[[#prop-wold-fcast]]，两步预测丢弃$\psi_0\varepsilon_{t+2}$和$\psi_1\varepsilon_{t+1}$，什么也不剩，所以$\hat Y_{t+2\mid t} = \mu = 0$。$\mathrm{MSE}(1) = \psi_0^2 = 1$，$\mathrm{MSE}(2) = 1+0.16 = 1.16 = \gamma_0$。超过滞后$1$，MA(1)就无话可说了。
:::
:::

::: exercise 高斯区间的覆盖率 {level=2}
一个一步95%区间是$\hat Y_{t+1\mid t} \pm 1.96\hat\sigma$，$\hat\sigma = 0.92$。若真实新息是缩放到方差$\hat\sigma^2$的$\mathrm{t}_5$，该区间会覆盖不足还是覆盖过度，为什么？
::: solution
$\mathrm{t}_5$密度比同方差的正态分布有更厚的尾部，所以$\Prob(|Z|>1.96\sigma)$超过$5\%$。区间覆盖不足：实际覆盖率低于名义的95%。（确切的覆盖率取决于缩放；方向则不取决于此。）
:::
:::

::: exercise 迪博尔德-马里亚诺算术 {level=2 check="-2"}
设$\bar d = -0.20$，$\widehat{\mathrm{se}}(\bar d) = 0.10$。计算DM统计量。（输入DM。）
::: solution
$\mathrm{DM} = -0.20/0.10 = -2$。相对$\Normal(0,1)$，这是在双侧5%水平上对同等准确性的拒绝（临界值$1.96$）。
:::
:::

::: exercise 为什么$h$步误差是MA($h-1$) {level=3}
利用[[#eq-wold-fcast]]，把$h$步误差$Y_{t+h}-\hat Y_{t+h\mid t}$写成$\varepsilon_{t+1},\ldots,\varepsilon_{t+h}$的移动平均。由此推出相邻的$h$步误差（起点为$t$和$t+1$）是相关的，并且[[#def-dm]]中需要至少$h-1$的HAC滞后。
::: hint
误差是$\sum_{j=0}^{h-1}\psi_j\varepsilon_{t+h-j}$。
:::
::: solution
$Y_{t+h}-\hat Y_{t+h\mid t} = \sum_{j=0}^{h-1}\psi_j\varepsilon_{t+h-j}$。起点为$t+1$的误差是$\sum_{j=0}^{h-1}\psi_j\varepsilon_{t+1+h-j}$。这两个移动平均共享$\varepsilon_{t+2},\ldots,\varepsilon_{t+h}$，所以它们的协方差一般不为零。一旦起点相隔$h$或更多，它们就不再共享任何冲击。因此$h$步误差是MA($h-1$)，DM所用的Newey-West应使用至少$h-1$个滞后（若损失差有额外的持续性则更多）。
:::
:::

::: exercise 参数不确定性带来的放大 {level=3}
一个经验法则是在用$T$个观测估计$k$个参数之后，把一步均方误差$\sigma^2$换成$\sigma^2(1+k/T)$。对带截距的AR(1)（把$\sigma^2$计算在内$k = 3$）和$T = 50$，已知参数下的区间半宽被放大了百分之几？$T = 500$时呢？
::: solution
半宽按$\sqrt{1+k/T}$缩放。对$T = 50$，$\sqrt{1+3/50} = \sqrt{1.06} \approx 1.030$，放大3.0%。对$T = 500$，$\sqrt{1+3/500} = \sqrt{1.006} \approx 1.003$，放大0.3%。参数不确定性是一步ARMA区间的小样本问题；在$T = 500$时它不是主要问题。（在长预测期上，$\phi$接近$1$时关于$\phi$的不确定性是另一个更大的问题。）
:::
:::
