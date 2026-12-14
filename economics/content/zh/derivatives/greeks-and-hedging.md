布莱克–斯科尔斯公式是五个输入$S, K, r, \sigma, T$的函数，并通过剩余期限成为日历时间$t$的函数。它的偏导数就是**希腊字母**。Delta是对$S$的斜率，它就是上一章套期保值论证中被抵消的那个$\Delta$。Gamma是对$S$的曲率，vega是对$\sigma$的斜率，theta是对时间的斜率，rho是对$r$的斜率。持有期权的交易台持有的是由这些数构成的向量。一个匹配了delta、或许还匹配了gamma和vega的离散套期保值，是在陈述哪些一阶变动已被抵消。它并不是在陈述该头寸不会亏钱。

本章在本课程标准数字的看涨期权$S = K = 100$，$r = 0.05$，$q = 0$，$\sigma = 0.20$，$T = 1$上计算希腊字母，其价值为$C = 10.4506$。Delta为$0.6368$，gamma为$0.01876$，vega为每个波动率点$0.375$，theta为每年$-6.414$。布莱克–斯科尔斯偏微分方程是把它们捆在一起的恒等式。随后，一个一天、一次再平衡的故事展示离散delta套期保值留下了什么。这些数字都不是建议去套期保值、让某个希腊字母不匹配，或对$S$或$\sigma$表达看法。

## 五个名字

:::definition 希腊字母 {#def-greeks}
对[[derivatives/black-scholes#thm-bs]]的布莱克–斯科尔斯模型中的欧式或有权益$V(S,t; K, r, \sigma, q)$，

- **Delta** $\Delta = \partial V / \partial S$，
- **Gamma** $\Gamma = \partial^2 V / \partial S^2$，
- **Vega** $\nu = \partial V / \partial \sigma$（按$\sigma$的每单位计；“每个百分点的vega”是$\nu/100$），
- **Theta** $\Theta = \partial V / \partial t$（按每年日历时间计；“每天的theta”是$\Theta/365$），
- **Rho** $\rho = \partial V / \partial r$（按$r$的每单位计；“每个基点的rho”是$\rho/10{,}000$）。

同样的名字也用于二叉树delta（树上的差商）和有限差分希腊字母（对输入的扰动）。当模型是布莱克–斯科尔斯时，它们是这些偏导数的近似；当模型是树或模拟时，它们就是该希腊字母的*定义*。
:::

对$q = 0$的欧式看涨与看跌期权，对[[derivatives/black-scholes#eq-call]]求导得到闭式表达。

:::proposition $q = 0$时欧式看涨期权的布莱克–斯科尔斯希腊字母 {#prop-greeks}
$d_1, d_2$如[[derivatives/black-scholes#eq-d1d2]]所示，$n(x) = e^{-x^2/2}/\sqrt{2\pi}$，则

$$
\begin{aligned}
\Delta_{\mathrm{call}} &= N(d_1), &
\Delta_{\mathrm{put}} &= N(d_1) - 1, \\
\Gamma &= \frac{n(d_1)}{S\sigma\sqrt{T}} \quad\text{（看涨与看跌）}, &
\nu &= S n(d_1)\sqrt{T} \quad\text{（看涨与看跌）}, \\
\Theta_{\mathrm{call}} &= -\frac{S n(d_1)\sigma}{2\sqrt{T}} - r K e^{-rT} N(d_2), &
\rho_{\mathrm{call}} &= K T e^{-rT} N(d_2).
\end{aligned}
$$ {#eq-greeks}

看跌期权的theta把第二项换成$+ r K e^{-rT} N(-d_2)$。看跌期权的rho是$-K T e^{-rT} N(-d_2)$。假定：[[derivatives/black-scholes#thm-bs]]的布莱克–斯科尔斯世界，$q = 0$。
:::

:::proof
将[[derivatives/black-scholes#eq-call]]对$S$求导。来自$\partial d_1/\partial S$和$\partial d_2/\partial S$的项相互抵消，因为$S n(d_1) = K e^{-rT} n(d_2)$（由$d_1$和$d_2$的定义可直接验证）。剩下的是$N(d_1)$。再对$S$求导得到$\Gamma = n(d_1)/(S\sigma\sqrt{T})$。经过同样的抵消，对$\sigma$求导得到$S n(d_1)\sqrt{T}$。对$t$（通过$T = T_{\mathrm{cal}} - t$）和对$r$求导，得到theta和rho。看跌期权的希腊字母由平价关系$P = C - S + K e^{-rT}$得出：$\Delta_{\mathrm{put}} = \Delta_{\mathrm{call}} - 1$；而$\Gamma$和vega所求导的那个量，按平价关系在二阶导数中与$\sigma$和$S$无关，所以看涨与看跌期权的$\Gamma$和vega相同。
:::

抵消关系$S n(d_1) = K e^{-rT} n(d_2)$是这些公式简短的原因。它也是在本课程标准数字下，对$S$做大小为$1$的有限差分扰动就已能把delta恢复到三位小数的原因，[[#ex-bump]]会验证这一点。

:::example 标准数字下的希腊字母 {#ex-house-greeks}
$S = K = 100$，$r = 0.05$，$q = 0$，$\sigma = 0.20$，$T = 1$，于是$d_1 = 0.35$，$d_2 = 0.15$，$C = 10.4506$。计算看涨期权的$\Delta$、$\Gamma$、每个百分点的vega、每年和每天的theta，以及每个百分点的rho。然后计算相应看跌期权的$\Delta$。
:::solution
$N(0.35) = 0.63683$，所以保留四位小数$\Delta_{\mathrm{call}} = 0.6368$。$n(0.35) = 0.37524$，所以

$$
\Gamma = \frac{0.37524}{100 \times 0.20 \times 1} = 0.01876,\qquad
\nu = 100 \times 0.37524 \times 1 = 37.524
$$

按$\sigma$的每单位计，即每个波动率点$0.3752$。Theta：

$$
\Theta_{\mathrm{call}} = -\frac{100 \times 0.37524 \times 0.20}{2} - 0.05 \times 100 e^{-0.05} \times 0.55962 = -3.752 - 2.662 = -6.414
$$

每年，即每个日历日$-0.0176$。Rho $= 100 \times 1 \times e^{-0.05} \times 0.55962 = 53.232$，按$r$的每单位计，即$r$每个百分点$0.532$。看跌期权的delta是$0.6368 - 1 = -0.3632$。按一阶近似，$S$上升一个点使看涨期权约上升$0.64$，使看跌期权约变动$-0.36$。这些是公式的偏导数，不是对这些上升的预测。
:::
:::

:::example 一个点的扰动 {#ex-bump}
同一看涨期权用布莱克–斯科尔斯公式在$S = 101$和$S = 99$处重新计算，价值分别为$11.0967$和$9.8232$。用三点差分模板求出delta和gamma，并与[[#ex-house-greeks]]比较。
:::solution
$$
\Delta_{\mathrm{fd}} = \frac{11.0967 - 9.8232}{2} = 0.63675,\qquad
\Gamma_{\mathrm{fd}} = 11.0967 - 2\times 10.4506 + 9.8232 = 0.0187.
$$

闭式值是$0.63683$和$0.01876$；用未舍入的价格，这一模板同样给出$\Gamma_{\mathrm{fd}} = 0.01876$。在这里，对价格为$100$的标的做一美元的扰动已经是很好的近似，因为四阶导数不大。在没有闭式表达的树或蒙特卡洛中，这一差分模板就是希腊字母的定义。
:::
:::

:::widget plot
f: 0.5*(1+erf(((ln(x/100)+(0.05+0.5*0.04)*1)/(0.2))/sqrt(2))); 20*exp(-((ln(x/100)+0.07)/0.2)^2/2)/sqrt(2*pi)/(x*0.2)
x: 40, 160
y: -0.1, 1.1
labels: \text{看涨期权delta}; \text{20倍gamma}
caption: 本课程标准数字下，布莱克–斯科尔斯看涨期权delta $N(d_1)$与$20$倍gamma随$S$的变化。Delta从$0$爬升到$1$；gamma在行权价附近达到峰值（因子$20$仅为刻度）。在$S = 100$处匹配了delta的套期保值，到$S = 110$时已经约有$0.13$不匹配。曲线是公式的偏导数，不是一条路径。
:::

:::definition Delta中性与gamma中性 {#def-neutral}
若$\sum_i n_i \Delta_i = 0$，则账簿是**delta中性**的；若$\sum_i n_i \Gamma_i = 0$，则是**gamma中性**的，其中$n_i$是第$i$类合约的带符号数量。股票的$\Gamma = 0$，所以gamma中性需要第二种期权。每一种中性都是某个指名模型中的陈述：在布莱克–斯科尔斯中delta中性的账簿，在跳跃模型中不一定delta中性，因为两个模型并不共用一个$\Delta$。
:::

## 作为希腊字母恒等式的偏微分方程

$q = 0$时，[[derivatives/black-scholes#eq-pde]]的布莱克–斯科尔斯偏微分方程是

$$
\Theta + r S \Delta + \tfrac12 \sigma^2 S^2 \Gamma = r V.
$$ {#eq-pde-greeks}

模型中的每个欧式或有权益都满足它。左边是delta套期保值组合的漂移；右边说该漂移必须等于$r$乘以组合价值。整理后，theta就是使恒等式成立所必须的值：

$$
\Theta = r V - r S \Delta - \tfrac12 \sigma^2 S^2 \Gamma.
$$

多头看涨期权有$\Gamma > 0$，所以最后一项拖累theta：看涨期权损失时间价值，并且在gamma大时（行权价附近、临近到期）损失得更多。空头看涨期权的符号相反：正theta，负gamma。这个恒等式里没有免费的午餐。在这个模型中，对单一普通期权，你不能同时是多头gamma和多头theta。

:::example 标准看涨期权上的恒等式 {#ex-pde-check}
把标准数字下的希腊字母代入[[#eq-pde-greeks]]的左边，并与$r C$比较。
:::solution
$\Theta = -6.414$，$r S \Delta = 0.05 \times 100 \times 0.63683 = 3.184$，$\tfrac12 \sigma^2 S^2 \Gamma = 0.5 \times 0.04 \times 10000 \times 0.018762 = 3.752$。求和：$-6.414 + 3.184 + 3.752 = 0.522$。而$r C = 0.05 \times 10.4506 = 0.5225$。两边在theta的舍入范围内相符。这个恒等式是对一组希腊字母的检验，也正因如此，一组不满足它的报价不可能来自这个公式。
:::
:::

:::intuition Delta是概率，gamma是密度
当$q = 0$时，$\Delta_{\mathrm{call}} = N(d_1)$是看涨期权以实值到期的、以股票为计价单位的概率，而$\Gamma = n(d_1)/(S\sigma\sqrt{T})$是相应的密度，从$d_1$换算到$S$。多头一份看涨期权、空头$N(d_1)$股的套期保值，按一阶近似，是股票测度下的数字期权与股票持仓之差。Gamma在该概率变化最快的地方最大，也就是$T$较小时的行权价附近。这就是为什么短期平值期权是gamma的通常来源，也是为什么对它的离散套期保值在大幅变动时风险最大。
:::

:::quiz
布莱克–斯科尔斯模型中$K$和$T$相同的欧式看涨期权与欧式看跌期权具有
- [ ] 相同的delta和相同的gamma
- [x] 相同的gamma和相同的vega，但delta相差$1$
- [ ] 相同的theta
- [ ] 无法比较的希腊字母，因为看跌与看涨期权是不同的合约
:::solution
平价关系$P = C - S + K e^{-rT}$（对$q = 0$）求导后得到$\Delta_P = \Delta_C - 1$，$\Gamma_P = \Gamma_C$，$\nu_P = \nu_C$。Theta相差远期的theta，即$-r K e^{-rT}$。合约不同；它们对$S$的二阶导数和对$\sigma$的导数并无不同。
:::
:::

## 离散delta套期保值

在模型中，看涨期权的卖方持有$\Delta$股并借款，并连续再平衡。在市场中，再平衡是离散的。在两次再平衡之间，卖方的损益按二阶近似为

$$
\Delta\Pi \approx \tfrac12 \Gamma\, (\Delta S)^2 + \Theta\, \Delta t
$$ {#eq-gamma-theta}

再加上套期保值按$r$融资的部分。布莱克–斯科尔斯恒等式表明：若$(\Delta S)^2$实现为$\sigma^2 S^2 \Delta t$，两项与$r V \Delta t$相抵，套期保值盈亏平衡。若实现的变动*大于*$\sigma\sqrt{\Delta t}\, S$，$(\Delta S)^2$项占上风：多头gamma头寸获利，空头gamma头寸亏损。若实现的变动更小，theta占上风。这就是“卖期权就是收theta、付gamma”的全部内容，作为这个模型中的一个二阶故事。

这是关于一步的故事。跳跃、变动的$\sigma$、再平衡时的买卖价差，以及用错误的$\sigma$计算的$\Delta$，每一种都会添加一个[[#eq-gamma-theta]]中没有的项。1987年的崩盘、1998年长期资本管理公司（LTCM）的账簿，以及2008年的若干交易台，除其他原因外，都是在公式中的$\sigma$没有覆盖到的变动上持有空头gamma头寸。

:::example 一天，两种实现的变动 {#ex-one-day}
标准数字下的看涨期权，$\Delta = 0.6368$，$\Gamma = 0.01876$，$\Theta = -6.414$每年。卖方空头一份看涨期权、多头$0.6368$股，在当天开始时再平衡。忽略融资。比较*卖方*（所以符号相反）在$S$变动$+1$的一天和$S$变动$+4$的一天的二阶损益[[#eq-gamma-theta]]。取$\Delta t = 1/365$。
:::solution
Theta对卖方的贡献是$+6.414/365 = +0.0176$。Gamma对卖方的贡献是$-\tfrac12 \times 0.01876 \times (\Delta S)^2$。对$\Delta S = 1$，这是$-0.0094$，二阶净损益为$0.0176 - 0.0094 = +0.0082$。对$\Delta S = 4$，gamma项为$-0.0094 \times 16 = -0.150$，净值为$0.0176 - 0.150 = -0.132$。相对于$\sigma\sqrt{\Delta t}\, S \approx 1.05$，一美元的一天是平静的一天，卖方收到一点theta。四美元的一天不是，卖方支付gamma。这两个数是泰勒展开，不是实现的损益，也不是建议去卖出看涨期权。
:::
:::

:::warning 匹配了delta就说头寸已套期保值
$\Delta = 0$的头寸仍然有gamma、vega、theta和rho，并且仍有这份清单中任何希腊字母都没有指名的跳跃风险。“Delta已套期保值”是关于对$S$的一阶导数的陈述。它不是“无风险”的同义词。在布莱克–斯科尔斯论证中，其余风险是靠*连续*再平衡加上无跳跃和$\sigma$不变的假定来抵消的。去掉其中任何一条，零delta的账簿就是一本剩余风险的账簿。只报告delta——某些内部仪表盘至今仍是如此——是一种压缩，[[derivatives/risk-management]]将拒绝把它当作安全证书。
:::

:::application 由两种期权构成的账簿
一本模型账簿多头一份标准数字下的看涨期权，空头两份$K = 105$、$T = 1$、同一$S$上的看涨期权。$105$看涨期权的$\Delta = N(0.1060) = 0.5422$，gamma较小。净delta为$0.6368 - 2\times 0.5422 = -0.4476$。按一阶近似，对该账簿delta的套期保值是多头持有$0.45$股。净gamma不为零：每份期权中，行权价$100$的期权贡献的gamma多于行权价$105$的期权，但后者有两份。计算净gamma，然后对该*账簿*讲[[#ex-one-day]]的一天故事，是本章末尾的习题。这本账簿是一个数值对象，不是推荐的结构。
:::

## 组合的希腊字母

在模型中，希腊字母可以相加，因为求导是线性的。持有$n_i$份第$i$类合约的账簿有$\Delta = \sum n_i \Delta_i$，其他希腊字母类似。**delta中性**账簿有$\sum n_i \Delta_i = 0$；**gamma中性**账簿有$\sum n_i \Gamma_i = 0$。使账簿gamma中性通常要用第二种期权，因为股票的$\Gamma = 0$。使其vega中性要用不同到期日或不同行权价的期权，因为vega的峰值与gamma的峰值不在同一处。每多一种中性就多一个约束，而每个约束的好坏都取决于计算该希腊字母所用的模型。

随机波动率模型所指名的即期-波动率相关性，不在这种加法之内。在布莱克–斯科尔斯中delta中性的账簿，当$S$和$\sigma_{\mathrm{imp}}$一起跳动时仍可能变动，正如2008年的指数账簿那样。修补办法是使用带两个布朗运动的模型，或做同时移动$S$和微笑的压力测试。[[#def-greeks]]中的五个名字是第一层，不是最后一层。匹配了delta和gamma的交易台仍有vega，匹配了全部五个的交易台仍有跳跃风险、离散套期保值误差，以及公式中的$\sigma$所遗漏的一切。增加一个希腊字母很便宜；补上缺失的假定则不然。

数值检验总是可用的。在$S+\varepsilon$和$S-\varepsilon$处重新计算$C$，如[[#ex-bump]]那样求出$\Delta$和$\Gamma$。在$\sigma+\varepsilon$处重新计算，求出vega。如果这些差商与[[#eq-greeks]]的差距超过舍入误差，那么要么公式的实现有误，要么扰动太大。本章的闭式表达是检验这些扰动的样件；一旦或有权益是障碍期权或美式看跌期权，这些扰动就成为希腊字母的*定义*。

## 这通向哪里

当闭式表达缺失时，在树或蒙特卡洛上用扰动计算的希腊字母是同一个对象：[[derivatives/numerical-methods]]。希腊字母已被匹配的账簿仍有损失分布，而该分布是[[derivatives/risk-management]]的输入。[[derivatives/credit-derivatives]]中的信用估值调整是同一个$V$对风险率的导数，这是五个名字中没有列出的希腊字母。偏微分方程恒等式仍是检验一组布莱克–斯科尔斯希腊字母内部是否一致的手段。

:::history
**1973年，以及后来才有的名字。**偏导数$\partial C/\partial S$在布莱克和斯科尔斯（1973）以及默顿（1973）中就已出现：它就是套期保值比率。“gamma、vega、theta、rho”这些交易场上的名字是在1980年代的期权交易台中逐渐积累起来的；“vega”不是希腊字母（通常的数学名称是nu）。塔勒布（Taleb）的*Dynamic Hedging*（1997）是一位从业者对离散再平衡以及希腊字母与损益之间差距的叙述。恒等式[[#eq-pde-greeks]]就是1973年的偏微分方程，用交易台的词汇改写。这些词汇并没有增加新的定理；它们给了定理一些可以在交易大厅里喊出来的名字。
:::

:::summary
- 对$q = 0$的看涨期权，delta $\Delta = N(d_1)$；gamma $\Gamma = n(d_1)/(S\sigma\sqrt{T})$；vega $\nu = S n(d_1)\sqrt{T}$；theta和rho如[[#eq-greeks]]所示。
- 标准数字下的看涨期权：$\Delta = 0.6368$，$\Gamma = 0.01876$，vega $= 0.375$每个百分点，$\Theta = -6.414$每年，rho $= 0.532$每个$r$百分点。
- 偏微分方程是$\Theta + r S \Delta + \tfrac12 \sigma^2 S^2 \Gamma = r V$。在这个模型中，多头gamma就是空头theta。
- 离散delta套期保值留下损益$\tfrac12 \Gamma (\Delta S)^2 + \Theta \Delta t$。平静的日子里，多头gamma持有人支付负theta；变动大的日子符号反转。
- “Delta已套期保值”是一个一阶陈述。跳跃、变动的$\sigma$、成本以及公式中错误的$\sigma$都在其外。
:::

## 习题

:::exercise 看涨期权delta {level=1 check="0.6368"}
本课程标准数字，$d_1 = 0.35$。输入看涨期权delta，保留四位小数。
:::solution
$N(0.35) = 0.6368$（四位小数），见[[#ex-house-greeks]]。
:::
:::

:::exercise 看跌期权delta {level=1 check="-0.3632"}
输入相应看跌期权的delta，保留四位小数。
:::solution
$N(d_1) - 1 = 0.6368 - 1 = -0.3632$。
:::
:::

:::exercise Gamma {level=1 check="0.01876"}
$n(0.35) = 0.37524$，$S = 100$，$\sigma = 0.20$，$T = 1$。输入gamma，保留五位小数。
:::solution
$\Gamma = 0.37524 / (100 \times 0.20) = 0.01876$，见[[#ex-house-greeks]]。
:::
:::

:::exercise 每个百分点的vega {level=2 check="0.3752"}
输入每个波动率点（$\sigma$每$0.01$）的vega，保留四位小数。
:::solution
$S n(d_1)\sqrt{T} / 100 = 37.524 / 100 = 0.3752$，见[[#ex-house-greeks]]。$\sigma$上升一个点，从$0.20$到$0.21$，使$C$约上升$0.375$。
:::
:::

:::exercise 偏微分方程检验 {level=2 check="0.522"}
用$\Theta = -6.414$，$r S \Delta = 3.184$，$\tfrac12 \sigma^2 S^2 \Gamma = 3.752$，输入[[#eq-pde-greeks]]的左边，保留三位小数。
:::solution
$-6.414 + 3.184 + 3.752 = 0.522$，与$r C$相符，见[[#ex-pde-check]]。
:::
:::

:::exercise 平静的一天与剧烈的一天 {level=2 check="-0.132"}
根据[[#ex-one-day]]，输入卖方在$\Delta S = 4$那天的二阶损益，保留三位小数（包含负号）。
:::solution
$+0.0176 - \tfrac12 \times 0.01876 \times 16 = 0.0176 - 0.1501 = -0.132$。平静的$\Delta S = 1$那天为$+0.008$。
:::
:::

:::exercise 有限差分delta {level=3}
用$C(101) = 11.0967$，$C(99) = 9.8232$，计算中心差分delta及其相对于$N(0.35) = 0.636831$的误差。然后再用$C(100) = 10.4506$，计算二阶差分gamma及其相对于$0.018762$的误差。
:::hint
中心delta是$(C(S+h)-C(S-h))/(2h)$，$h = 1$。Gamma是$(C(S+h) - 2C(S) + C(S-h))/h^2$。
:::
:::solution
$\Delta_{\mathrm{fd}} = (11.0967-9.8232)/2 = 0.63675$，误差$0.63675 - 0.636831 = -0.00008$。$\Gamma_{\mathrm{fd}} = 11.0967 - 2\times 10.4506 + 9.8232 = 0.0187$，而闭式值为$0.018762$。这一误差几乎全部来自把价格舍入到四位小数：用未舍入的价格，$\Gamma_{\mathrm{fd}} = 0.018760$，误差约为$-0.000002$。相对于$S = 100$，一美元的扰动是很小的$h$。在每步变动$10\%$的树上，$h$不再小，差商是另一个对象，仍叫delta，但偏差更大。
:::
:::

:::exercise 两种期权账簿的净gamma {level=3}
[[derivatives/black-scholes#ex-bs-105]]中$K = 105$的看涨期权有$d_1 = 0.10605$，所以$n(d_1) = n(0.10605) = 0.3967$。计算它的gamma，然后在$S = 100$，$\sigma = 0.20$，$T = 1$下，计算多头一份$K = 100$看涨期权（$\Gamma = 0.01876$）、空头两份$K = 105$看涨期权的账簿的净gamma。就一天的故事解释其符号。
:::hint
对每份看涨期权，$\Gamma = n(d_1)/(S\sigma\sqrt{T})$。净$\Gamma = 1 \times \Gamma_{100} - 2 \times \Gamma_{105}$。
:::
:::solution
$\Gamma_{105} = 0.3967 / (100 \times 0.20 \times 1) = 0.019835$。净gamma $= 0.01876 - 2\times 0.019835 = 0.01876 - 0.03967 = -0.02091$。尽管该账簿多头一份期权、空头两份另一行权价的期权，它仍是*空头*gamma：两份$105$看涨期权合计贡献的gamma多于一份$100$看涨期权。在剧烈的一天，[[#eq-gamma-theta]]的二阶故事与空头看涨期权同号。在平静的一天，账簿收取theta（两份空头期权贡献的正theta通常多于多头期权贡献的负theta，不过这一比较需要两个theta，仅凭gamma的符号并不能强制得出——除非通过偏微分方程，在delta已被套期保值之后）。这本账簿是希腊字母相加的数值说明，不是要建立的结构。
:::
:::
