一名学生有100的助学金，要在今年和明年花掉。今天多消费是愉快的；明天多消费也是愉快的；明天的消费可以通过储蓄来提高，实际利率为10%。这100应该如何分配？这个问题是一个约束优化问题，就像[[mathematical-economics/constrained-optimisation]]中的那些问题一样，只不过两种商品是同一种商品在两个日期上，而贴现因子$\beta$记录了不耐心程度。

一旦有许多个日期，或者日期构成一个连续统，把约束代入消去就变得难以处理。**动态规划**用一系列两期问题取代多变量问题，这些两期问题由一个满足**贝尔曼方程**的**值函数**联系起来。**最优控制**在连续时间中做同样的事，由一个**哈密顿函数**以及一个扮演拉格朗日乘数角色的协态变量来完成。本章是一个入门：两期问题、吃蛋糕问题的贝尔曼方程、欧拉方程，以及拉姆齐计划者的概述。研究生层次的论述是Stokey、Lucas与Prescott（1989）；增长方面的应用见[[economic-growth/ramsey-model]]。

下面的数字都是示意性的。它们不是关于储蓄的建议，也不是对任何收益率的预测。

## 两期消费

一个家庭在第1期拥有财富$m$，面对实际利率$r$，并按照

$$
U(c_1, c_2) = u(c_1) + \beta u(c_2), \qquad 0 < \beta < 1,
$$

对消费流进行排序，其中$u$严格递增且严格凹。预算为$c_1 + c_2/(1+r) = m$，即$c_2 = (1+r)(m-c_1)$。代入后，问题成为关于$c_1$的无约束问题。

::: proposition 欧拉方程（两期） {#prop-euler-two}
在内点最优处，

$$
u'(c_1) = \beta (1+r)\, u'(c_2).
$$ {#eq-euler-two}

家庭储蓄到这样一点：今天消费一单位的边际效用，等于这一单位明天变成的$(1+r)$单位经贴现后的边际效用。
:::
::: proof
令$h(c_1) = u(c_1) + \beta u\bigl((1+r)(m-c_1)\bigr)$。于是$h'(c_1) = u'(c_1) - \beta(1+r) u'(c_2)$，而$h'(c_1) = 0$就是[[#eq-euler-two]]。二阶导数$h''(c_1) = u''(c_1) + \beta(1+r)^2 u''(c_2) < 0$确认这是极大值。
:::

如果$u(c) = \ln c$，欧拉方程变为$c_2 / c_1 = \beta(1+r)$，所以当$\beta(1+r) > 1$时消费增长，当$\beta(1+r) < 1$时消费下降。结合预算，

$$
c_1^* = \frac{m}{1+\beta}, \qquad c_2^* = \beta(1+r)\, c_1^*.
$$ {#eq-log-two}

对于对数效用，利率从$c_1^*$中消失了：对当期消费的收入效应与替代效应相互抵消。这是对数函数所特有的，而不是一般事实。

::: example 一个数值分配 {#ex-two-period}
设$u(c) = \ln c$，$\beta = 0.9$，$r = 0.1$，$m = 100$。求$c_1^*$、$c_2^*$以及隐含的储蓄。
::: solution
$c_1^* = 100/(1+0.9) = 1000/19 \approx 52.63$，$c_2^* = 0.9 \times 1.1 \times c_1^* = 0.99\, c_1^* = 990/19 \approx 52.11$。储蓄为$m-c_1^* \approx 47.37$，它增长到$52.11$。由于$\beta(1+r) = 0.99 < 1$，消费略有下降：不耐心恰好略微压过利率。这些数字是对[[#eq-log-two]]的演示；它们不是建议。
:::
:::

::: widget plot
f: log(x) + 0.9*log(1.1*(100-x))
x: 5, 95
y: 6, 9
labels: \text{两期效用 } U(c_1)
caption: [[#ex-two-period]]中作为$c_1$函数的$U$。峰值位于$c_1 \approx 52.63$处。在头脑中提高$\beta$（更有耐心）：峰值向右滑动，趋向更多储蓄。提高$r$：对于对数效用，峰值不动，但$c_2$上升。
:::

同一个欧拉方程是拉格朗日函数$\mathcal{L} = u(c_1)+\beta u(c_2) + \lambda\bigl(m - c_1 - c_2/(1+r)\bigr)$的一阶条件。乘数$\lambda = u'(c_1)$是财富的边际效用。在有许多期时，拉格朗日函数在每个日期都有一个$\lambda_t$；动态规划把这些乘数打包成一个单一的值函数。

## 动态规划与贝尔曼方程

考虑无限期界、离散时间，有一个**状态**$w_t$（财富、资本、一块蛋糕），它由一个**行动**$c_t$（消费）控制，并按$w_{t+1} = g(w_t, c_t)$演化。家庭在这一运动规律以及给定的$w_0$的约束下最大化$\sum_{t=0}^\infty \beta^t u(c_t)$。在标准条件下（$u$有界，或$u$满足某种增长限制，并且可行集紧），存在唯一的**值函数**$V$，并且从任何日期开始的问题看起来都一样。

::: definition 贝尔曼方程 {#def-bellman}
**值函数**$V(w)$是从状态$w$出发的效用现值的最大值。它满足**贝尔曼方程**

$$
V(w) = \max_{c} \Bigl\{ u(c) + \beta V\bigl(g(w,c)\bigr) \Bigr\},
$$ {#eq-bellman}

其中最大化是对从$w$出发可行的行动进行的。达到最大值的策略$c = \sigma(w)$是**最优策略**。贝尔曼的**最优性原理**说，从$w_0$出发的最优路径由迭代$\sigma$给出：取$c_0 = \sigma(w_0)$，移动到$w_1 = g(w_0,c_0)$，取$c_1 = \sigma(w_1)$，依此类推。
:::

[[#eq-bellman]]的内容是：多变量问题已被化为一个两期问题，其中“明天”由$V$概括。明天的$V$本身就是一个相同问题的值。由[[#eq-bellman]]产生唯一$V$的数学引擎是**压缩映射定理**：贝尔曼算子$T v = \max_c \bigl\{u(c)+\beta v(g(w,c))\bigr\}$在候选值函数构成的完备空间上是模为$\beta$的压缩映射，因此有唯一的不动点，并且从任何初始函数出发迭代$T$都收敛到$V$。细节见Stokey、Lucas与Prescott（1989，第4章）以及[数学图谱关于度量空间的一章](/a/maths/lesson.php?c=real-analysis&l=metric-spaces&lang=zh)。

::: example 吃蛋糕 {#ex-cake}
一块大小为$w$的蛋糕可以在无穷多天里吃掉。运动规律为$w' = w - c$，$0 \le c \le w$，且$u(c) = \ln c$。猜测$V(w) = A + B \ln w$，求$A$、$B$与最优策略。
::: solution
贝尔曼方程：$V(w) = \max_{0 < c < w} \bigl\{\ln c + \beta \bigl(A + B \ln(w-c)\bigr)\bigr\}$。一阶条件为$1/c = \beta B /(w-c)$，所以$c = w/(1+\beta B)$，$w-c = \beta B\, w/(1+\beta B)$。代回：

$$
A + B \ln w = \ln\Bigl(\frac{w}{1+\beta B}\Bigr) + \beta A + \beta B \ln\Bigl(\frac{\beta B\, w}{1+\beta B}\Bigr).
$$

比较$\ln w$的系数：$B = 1 + \beta B$，所以$B = 1/(1-\beta)$。于是$c = (1-\beta) w$：家庭吃掉剩余蛋糕的一个固定比例。常数$A$为$\bigl(\ln(1-\beta) + \tfrac{\beta}{1-\beta} \ln \beta\bigr)/(1-\beta)$，对策略而言我们不需要它。验证：取$\beta = 0.9$与$w = 10$，消费依次为$1$、$0.9$、$0.81$，剩余蛋糕依次为$10$、$9$、$8.1$：两者都是公比为$\beta$的几何数列。沿着该路径$c_t = (1-\beta)\beta^t w = 0.9^t$，且$V(10) = A + B \ln 10$，其中$B = 10$。
:::
:::

::: intuition 为什么需要值函数
有$T$个日期，就有$T$个消费选择和$T$个约束。拉格朗日函数可以用，但一阶条件的个数随$T$增长，而无限期界问题有无穷多个。值函数$V(w)$把整个未来存储为一个数，它是当前状态的函数。于是今天的问题只有一个选择$c$和一个约束——运动规律。明天并没有被忽略：它在$V$之中。这就是为什么同一个$V$必须满足贝尔曼方程——明天剩下的问题**就是**今天的问题，只是从另一个$w$开始。
:::

::: warning 猜测必须经过验证
猜测$V(w) = A + B \ln w$之所以有效，是因为对数效用与线性约束产生一个关于状态为对数形式的值。对于不同的$u$，猜测也不同（二次的$u$给出二次的$V$；CRRA的$u$给出与$w^{1-\theta}/(1-\theta)$成正比的$V$）。不满足贝尔曼方程的猜测就不是解。压缩映射论证表明，即使无法猜出解，解也存在；此时人们通过数值迭代$T$来计算$V$。
:::

::: widget sequence
a: 10*(0.9)**n
N: 30
start: 0
mode: terms
limit: 0
y: 0, 12
caption: 在[[#ex-cake]]中$\beta = 0.9$时的最优策略下，剩余蛋糕为$w_t = 10 \times 0.9^t$。消费为$c_t = w_t - w_{t+1} = 0.9^t$，是同一个几何数列。蛋糕在有限时间内永远吃不完；它是渐近地被吃掉的。在头脑中提高$\beta$：数列衰减得更慢——更有耐心，留给以后的蛋糕更多。
:::

利用[[mathematical-economics/comparative-statics]]中的包络定理对贝尔曼方程求导，就以递归形式还原出欧拉方程。

::: proposition 包络与欧拉方程 {#prop-envelope-euler}
如果$V$可微，且约束为$w' = (1+r)(w-c)$（线性储蓄技术），那么$V'(w) = (1+r) \beta V'(w')$，而最大值点满足$u'(c) = \beta (1+r) u'(c')$，即无限期界的欧拉方程。
:::
::: proof
把包络定理应用于[[#eq-bellman]]得到$V'(w) = \beta V'(w') \cdot \partial g/\partial w = \beta(1+r) V'(w')$。关于$c$的一阶条件为$u'(c) = \beta V'(w') \cdot (1+r)$。两者结合，$u'(c) = V'(w)$，再代入包络条件，$u'(c) = \beta(1+r) u'(c')$。
:::

这就是在每个日期上的[[#eq-euler-two]]。动态规划并没有改变一阶条件；它组织了$V$与$\sigma$的计算。

::: quiz
在$u = \ln c$且$0 < \beta < 1$的吃蛋糕问题中，最优策略
- [ ] 在有限时间内吃完整块蛋糕
- [x] 每期吃掉剩余蛋糕的固定比例$1-\beta$
- [ ] 每期吃掉固定的**数量**
- [ ] 把所有消费推迟到无限远的未来
::: solution
[[#ex-cake]]给出$\sigma(w) = (1-\beta)w$。固定的数量会在有限时间内耗尽蛋糕，并在最后一口之后留下$u'(c) = +\infty$，违反欧拉方程。把一切都推迟会产生$-\infty$的效用，因为$\ln 0$关于$\beta^t$无法以任何有用的方式求和；家庭宁愿今天吃一点。
:::
:::

## 最优控制初探

在连续时间中，计划者在约束$\dot k = f(k) - c - \delta k$、$k(0)$给定下最大化$\int_0^\infty e^{-\rho t} u(c(t))\, \dd t$。这就是**拉姆齐问题**。现值**哈密顿函数**为

$$
H = u(c) + \mu \bigl(f(k) - c - \delta k\bigr),
$$ {#eq-hamiltonian}

其中$\mu(t)$是**协态变量**（资本约束上的连续时间拉格朗日乘数，即资本的影子价格）。一阶条件为

$$
\frac{\partial H}{\partial c} = 0 \quad\Rightarrow\quad u'(c) = \mu, \qquad \dot\mu = \rho\mu - \frac{\partial H}{\partial k} = \mu\bigl(\rho + \delta - f'(k)\bigr),
$$

连同$k$的运动规律以及**横截性**条件$\lim_{t\to\infty} e^{-\rho t} \mu(t) k(t) = 0$。消去$\mu$得到**凯恩斯-拉姆齐法则**

$$
\frac{\dot c}{c} = \frac{1}{\theta(c)}\bigl(f'(k) - \delta - \rho\bigr),
$$ {#eq-kr}

其中$\theta(c) = -c u''(c)/u'(c)$是边际效用弹性（跨期替代弹性的倒数）。当资本的净边际产量超过贴现率时，消费增长。

$(k,c)$平面中的系统$(\dot k, \dot c)$在$f'(\bar k) = \delta + \rho$（**修正的黄金律**）与$\bar c = f(\bar k)-\delta\bar k$处有唯一的正稳态。该稳态是一个**鞍点**：有一条稳定臂，那就是最优路径。计划者把$c(0)$跳到这条臂上；任何其他的$c(0)$都会违反横截性或可行性。相图是[[economic-growth/ramsey-model]]的主题；鞍点的线性代数见[数学图谱](/a/maths/lesson.php?c=ode&l=linear-systems&lang=zh)。

::: example 线性-二次情形的概述 {#ex-lq}
假设在一个极乐点附近$u(c) = - \tfrac12 (c-\bar c)^2$，且$f(k) = rk$，其中$r$为常数（AK技术，没有收益递减）。那么[[#eq-kr]]表明，若$r = \rho + \delta$则$\dot c = 0$，否则$\dot c$与$r-\rho-\delta$同号。没有收益递减，$k$就没有内点的修正黄金律：如果$r > \rho+\delta$，消费（与资本）永远增长；如果$r < \rho+\delta$，它们就收缩。内生增长的AK模型处于第一种情形。在拉姆齐模型中，正是收益递减$f'' < 0$产生了有限的$\bar k$。
:::

::: widget phaseplane
f: 0.4*x**(0.5) - 0.1*x - y
g: y*(0.2*x**(-0.5) - 0.1 - 0.05)
x: 0.4, 12
y: 0.05, 2.2
nullclines: true
points: 1.2, 0.4
caption: 一个类拉姆齐相平面：$\dot k = 0.4\sqrt{k} - 0.1 k - c$与$\dot c = c\bigl(0.2 k^{-1/2} - 0.15\bigr)$（因此$\rho+\delta = 0.15$）。$\dot c = 0$零值线是竖直线$k = (0.2/0.15)^2 \approx 1.78$；$\dot k = 0$零值线是驼峰$c = 0.4\sqrt{k}-0.1k$。交点是一个鞍点。从$(1.2, 0.4)$出发，观察轨迹是奔向鞍点还是偏离；对每个$k$只有一个$c$留在稳定臂上。
:::

::: example 有限期界中的横截性 {#ex-transversality}
一块大小为$w$的蛋糕必须恰好在$T$天内吃完，$u = \ln c$，$\beta < 1$，剩余蛋糕没有任何价值。欧拉方程仍为$1/c_t = \beta / c_{t+1}$，所以$c_{t+1} = \beta c_t$，但现在蛋糕必须吃完：$\sum_{t=0}^{T-1} c_t = w$。于是$c_0 (1-\beta^T)/(1-\beta) = w$，因此$c_0 = (1-\beta)w/(1-\beta^T)$。当$T \to \infty$时，它趋于$(1-\beta)w$，即[[#ex-cake]]中的无限期界策略。对于有限的$T$，家庭在开头吃得多一点，因为$T$时剩下的蛋糕毫无价值。这就是横截性的缩影：$T$时蛋糕的影子价格$\beta^T / c_T$乘以剩余蛋糕必须为零，而在没有残值的情况下，它通过吃完蛋糕而为零。
:::

在连续时间中，同样的逻辑就是$\lim_{t\to\infty} e^{-\rho t} \mu(t) k(t) = 0$。它排除了为积累而永远积累资本的路径，也排除了在有限时间内碰到$k = 0$且$\mu$爆炸的路径。连同给定的$k(0)$，横截性正是选出拉姆齐鞍点稳定臂的条件。

::: remark 庞特里亚金与贝尔曼
哈密顿条件就是**庞特里亚金极大值原理**（庞特里亚金（Pontryagin）、博尔佳斯基（Boltyanskii）、加姆克列利泽（Gamkrelidze）与米先科（Mishchenko），《最优过程的数学理论》（*The Mathematical Theory of Optimal Processes*），英文版1962年）。贝尔曼方程是离散时间的方法，或哈密顿-雅可比-贝尔曼方法。在内点最优处，两者一致：$\mu = V'(k)$，而协态方程就是贝尔曼方程的导数。带不等式约束的连续时间问题（不可逆投资、零利率下限）还需要额外加上互补松弛性，就像库恩-塔克条件那样。
:::

## 由此通向何处

两期消费是[[microeconomics/labour-and-intertemporal-choice]]以及[[macroeconomics/consumption-and-saving]]入门课程的主力。贝尔曼方程是[[economic-growth/ramsey-model]]中递归竞争性均衡的语言、[[business-cycles/real-business-cycles]]中实际经济周期理论的语言，也是现代金融学很大一部分的语言（随机贴现因子是$u'(c)$的近亲）。最优控制是拉姆齐计划者、中央银行的线性-二次问题以及[[environmental-economics/non-renewable-resources]]中可耗竭资源开采的语言。当状态是随机变量时所需的概率论在[数学图谱](/a/maths/course.php?c=probability&lang=zh)中讲授；随机动态规划是自然的下一步，这里不展开。

时间不一致性是即使目标函数看起来是递归的、贝尔曼方程也可能失效的原因。如果今天与明天之间的贴现因子不同于明天与后天之间的贴现因子——$(\beta, \delta)$现时偏差偏好，或双曲型的$1/(1+\alpha t)$——那么$t$时的计划者与$t+1$时的计划者并不共享一个值函数，解是前后相继的各个自我之间的一场博弈，而不是单一的贝尔曼方程。斯特罗茨（Strotz，1956）是经典文献；经济分析见[[behavioural-economics/present-bias]]。正是标准的指数贴现$\beta^t$使[[#eq-bellman]]成立。

随机动态规划把$V(g(w,c))$换成$\E\bigl[V(g(w,c,\varepsilon'))\bigm|w\bigr]$，即对下一期冲击的期望。欧拉方程也带上了期望：$u'(c) = \beta \E\bigl[(1+r') u'(c')\bigr]$。这就是现代宏观经济学中的消费欧拉方程，一旦允许$1+r'$在不同资产之间不同，它也是消费CAPM的资产定价方程。确定性等价——忽略冲击的策略就是最优的——对线性-二次问题成立，但一般不成立；当$u''' > 0$时，预防性储蓄（金博尔（Kimball））是主要的额外项。概率论在数学图谱中讲授；经济结构就是同一个贝尔曼方程，只是其中多了一个$\E$。

::: history
**1928年，弗兰克·拉姆齐（Frank Ramsey）。**《储蓄的数学理论》（“A mathematical theory of saving”，《经济学杂志》（*Economic Journal*））在连续时间中写下了计划者问题并推导出[[#eq-kr]]，比最优控制教科书早了几十年。

**1957年，理查德·贝尔曼（Richard Bellman）。**《动态规划》（*Dynamic Programming*）陈述了最优性原理以及函数方程[[#eq-bellman]]。这一方法来自工程学；经济学在20世纪60年代采用了它，并使之成为递归宏观经济学的默认语言。

**1965年，戴维·卡斯（David Cass）**与**1965年，佳林·库普曼斯（Tjalling Koopmans）。**他们在拉姆齐的基础上发表的论文，给出了新古典$f$下[[#eq-kr]]的完整相图，包括鞍点路径与修正的黄金律。与拉姆齐的工作合在一起，这就是拉姆齐-卡斯-库普曼斯模型。

**1989年，南希·斯托基（Nancy Stokey）、罗伯特·卢卡斯（Robert Lucas）与爱德华·普雷斯科特（Edward Prescott）。**《经济动态中的递归方法》（*Recursive Methods in Economic Dynamics*）是用压缩映射处理[[#eq-bellman]]以及随机递归竞争性均衡的研究生标准教材。
:::

::: summary
- 两期消费给出**欧拉方程**$u'(c_1) = \beta(1+r) u'(c_2)$。对于对数效用，$c_1 = m/(1+\beta)$。
- **贝尔曼方程**$V(w) = \max_c \bigl\{u(c)+\beta V(g(w,c))\bigr\}$把无限期界问题化为两期问题。最优策略达到最大值；迭代它就生成路径。
- 把包络定理应用于贝尔曼方程就还原出欧拉方程。在对数效用的吃蛋糕问题中，$\sigma(w) = (1-\beta)w$。
- 在连续时间中，**哈密顿函数**$H = u(c) + \mu(f(k)-c-\delta k)$给出$u'(c)=\mu$以及一个协态方程。消去$\mu$得到关于$\dot c$的**凯恩斯-拉姆齐法则**。
- 拉姆齐稳态是一个**鞍点**。横截性选出稳定臂。
:::

## 习题

::: exercise 两期算术 {level=1 check="50"}
在对数效用、$\beta = 1$、$r = 0$与$m = 100$下，求$c_1^*$。（输入$c_1^*$。）
::: solution
[[#eq-log-two]]给出$c_1^* = 100/(1+1) = 50$，且$c_2^* = 50$。完全的耐心与零利率使财富被平分。
:::
:::

::: exercise 一个欧拉方程验证 {level=1}
在$u(c) = -1/c$、$\beta = 0.8$、$r = 0.25$与$m = 20$下，欧拉方程为$1/c_1^2 = \beta(1+r)/c_2^2$。结合预算，求$c_1$与$c_2$。
::: solution
$\beta(1+r) = 0.8 \times 1.25 = 1$，所以$c_2 = c_1$。预算$c_1 + c_2/1.25 = 20$变为$c_1(1+0.8) = 20$，$c_1 = 20/1.8 = 100/9 \approx 11.11$，$c_2 = 100/9$。（这里$u'(c) = 1/c^2$，所以当$c_1 = c_2$时$u'(c_1) = u'(c_2)$。）
:::
:::

::: exercise 三期拉格朗日函数 {level=1}
写出在约束$c_1 + c_2/(1+r) + c_3/(1+r)^2 = m$下求$\max \ln c_1 + \beta \ln c_2 + \beta^2 \ln c_3$的拉格朗日函数。推导两个欧拉方程。
::: solution
$\mathcal{L} = \ln c_1 + \beta \ln c_2 + \beta^2 \ln c_3 + \lambda\bigl(m - c_1 - c_2/(1+r) - c_3/(1+r)^2\bigr)$。平稳性：$1/c_1 = \lambda$，$\beta/c_2 = \lambda/(1+r)$，$\beta^2/c_3 = \lambda/(1+r)^2$。消去$\lambda$，得$1/c_1 = \beta(1+r)/c_2$与$1/c_2 = \beta(1+r)/c_3$。同一个欧拉方程在每一对相邻日期之间都成立。
:::
:::

::: exercise 蛋糕策略 {level=2}
在[[#ex-cake]]中，令$\beta = 0.8$，$w_0 = 25$。计算$c_0, c_1, c_2$与$w_3$。
::: solution
$\sigma(w) = 0.2 w$，所以$c_0 = 5$，$w_1 = 20$，$c_1 = 4$，$w_2 = 16$，$c_2 = 3.2$，$w_3 = 12.8$。每一期蛋糕与消费都乘以$\beta = 0.8$。
:::
:::

::: exercise 猜测并验证：CRRA {level=2}
设$u(c) = c^{1-\theta}/(1-\theta)$，其中$\theta > 0$，$\theta \neq 1$，且$w' = w-c$。猜测$V(w) = A w^{1-\theta}/(1-\theta)$。证明最优策略仍然是蛋糕的一个固定比例，并求出这个比例。
::: hint
一阶条件为$c^{-\theta} = \beta A (w-c)^{-\theta}$，所以$c/(w-c) = (\beta A)^{-1/\theta}$。
:::
::: solution
一阶条件：$c^{-\theta} = \beta A (w-c)^{-\theta}$，因此$c = \kappa w$，其中$\kappa = 1 / \bigl(1 + (\beta A)^{1/\theta}\bigr)$。代入贝尔曼方程并比较$w^{1-\theta}$的系数：$A = \kappa^{1-\theta} + \beta A (1-\kappa)^{1-\theta}$。结合一阶条件关系$(\beta A)^{1/\theta} = (1-\kappa)/\kappa$，得到$A = \bigl(1-\beta^{1/\theta}\bigr)^{-\theta}$与$\kappa = 1 - \beta^{1/\theta}$。（当$\theta = 1$时它为$1-\beta$，与对数情形一致。）当家庭较不耐心（$\beta$较小）或$\theta$较小（更愿意跨期替代）时，它吃掉的蛋糕比例更大。
:::
:::

::: exercise 修正的黄金律 {level=2}
在$f(k) = k^{1/2}$、$\delta = 0.1$、$\rho = 0.05$的拉姆齐模型中，计算$\bar k$与$\bar c$。把$\bar k$与使$\bar c = f(k)-\delta k$最大化的黄金律资本相比较。
::: solution
修正的黄金律：$f'(\bar k) = \delta + \rho$，所以$\tfrac12 \bar k^{-1/2} = 0.15$，$\bar k^{-1/2} = 0.3$，$\bar k = 1/0.09 \approx 11.11$。于是$\bar c = \sqrt{11.11} - 0.1\times 11.11 \approx 3.333 - 1.111 = 2.222$。黄金律最大化$f(k)-\delta k$：$f'(k_g) = \delta$，$\tfrac12 k_g^{-1/2} = 0.1$，$k_g = 25$，$c_g = 5 - 2.5 = 2.5$。修正黄金律下的资本更低，因为计划者进行贴现：$\rho > 0$使未来消费的价值较低，所以计划者在达到使消费最大化的存量之前就停下了。
:::
:::

::: exercise 带CRRA的离散欧拉方程 {level=3}
设$u(c) = c^{1-\theta}/(1-\theta)$。写出两期欧拉方程，并整理为$c_2/c_1 = \bigl(\beta(1+r)\bigr)^{1/\theta}$。把$\theta$解释为控制消费增长对$r$的响应的参数。
::: solution
$u'(c) = c^{-\theta}$，所以$c_1^{-\theta} = \beta(1+r) c_2^{-\theta}$，因此$(c_2/c_1)^\theta = \beta(1+r)$，$c_2/c_1 = \bigl(\beta(1+r)\bigr)^{1/\theta}$。$c_2/c_1$对$1+r$的弹性为$1/\theta$，即跨期替代弹性。较小的$\theta$（在$\theta \to 0$的极限下$u$为线性）使消费对$r$非常敏感；较大的$\theta$使家庭决意平滑消费，$c_2/c_1$几乎不动。对数效用对应$\theta = 1$。
:::
:::

::: exercise 为什么是鞍点 {level=3}
在$(\bar k, \bar c)$附近把拉姆齐系统线性化：$(\dot k, \dot c)$的雅可比矩阵具有$\begin{pmatrix} f'(\bar k)-\delta & -1 \\ \bar c f''(\bar k)/\theta(\bar c) & 0 \end{pmatrix}$的形式。计算其行列式。为什么$\det < 0$意味着鞍点？为什么经济学在这里需要一个鞍点？
::: hint
在修正的黄金律处$f'(\bar k)-\delta = \rho > 0$，并且$f'' < 0$。
:::
::: solution
$\det J = 0 \cdot \rho - (-1)\cdot \bar c f''(\bar k)/\theta(\bar c) = \bar c f''(\bar k)/\theta(\bar c)$。由于$\bar c > 0$、$\theta > 0$且$f'' < 0$，所以$\det J < 0$。行列式为负的$2\times 2$矩阵有符号相反的特征值（特征值之积等于行列式）：一个稳定方向与一个不稳定方向，即鞍点。经济学需要鞍点，是因为$k(0)$是给定的（状态变量），而$c(0)$是自由的（跳跃变量）。一个自由度恰好足以把系统放到稳定臂上。如果是汇，附近的每个$c(0)$都会收敛，最优解就无法由横截性确定；如果是源，每条路径都会发散。
:::
:::
