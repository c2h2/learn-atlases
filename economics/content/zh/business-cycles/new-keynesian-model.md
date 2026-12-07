三个线性方程、三个变量——产出缺口$\tilde y_t$、通货膨胀$\pi_t$和名义利率$i_t$——构成了应用货币经济学的主力模型。它们不是一个小型的IS-LM。**动态IS曲线**是[[business-cycles/real-business-cycles]]中的家庭欧拉方程，改写为缺口形式。**新凯恩斯菲利普斯曲线**是[[business-cycles/nominal-rigidities]]中卡尔沃定价的加总。第三个方程是**利率规则**，代表一个设定$i_t$而不是货币存量的中央银行。它们合在一起就是**新凯恩斯（NK）模型**，其三方程形式由克拉里达（Clarida）、加利（Galí）和格特勒（Gertler）（《经济文献杂志》（*Journal of Economic Literature*），1999年）推广，并在加利的《货币政策、通货膨胀与经济周期》（*Monetary Policy, Inflation, and the Business Cycle*，第2版，2015年）和伍德福德（Woodford）的《利息与价格》（*Interest and Prices*，2003年）中讲授。

本章推导这三个方程，求解冲击独立同分布这一特殊情形，并解读脉冲响应。它按照模型自身的逻辑来呈现模型：一个具有垄断竞争和价格黏性、定义良好的动态一般均衡，而不是1960年代水力学式宏观经济学的复活。它也报告证据在哪里发挥作用——菲利普斯曲线的斜率、成本推动冲击的作用、诸如斯梅茨（Smets）和沃特斯（Wouters）（《美国经济评论》（*American Economic Review*），2007年）那样的估计DSGE系统——以及对同一组事实的RBC解读和NK解读在哪里仍然相互竞争。

记号，从这里一直用到课程结束。小写字母表示对数。$\tilde y_t = y_t - y_t^n$是实际产出与**自然**（弹性价格）水平之间的缺口。$\pi_t = p_t - p_{t-1}$是通货膨胀。$i_t$是一期名义利率。$r_t^n$是**自然实际利率**，即在$y_t^n$处使商品市场出清的实际利率。$\beta$是贴现因子；$\sigma>0$是相对风险厌恶系数，因此$1/\sigma$是跨期替代弹性（加利的约定）。$\kappa$是缺口形式的菲利普斯斜率。其他变量上的帽子仍表示相对于确定性稳态的对数偏离。

## 动态IS曲线

一个单期效用为$(C_t^{1-\sigma}-1)/(1-\sigma) - \chi N_t^{1+\varphi}/(1+\varphi)$、可以买卖一期名义债券的代表性家庭，服从欧拉方程

$$
C_t^{-\sigma} = \beta\,\E_t\Bigl[ C_{t+1}^{-\sigma} (1+i_t)\frac{P_t}{P_{t+1}}\Bigr].
$$ {#eq-euler}

围绕$1+i=1/\beta$的零通胀稳态做对数线性化，得到

$$
\hat c_t = \E_t\hat c_{t+1} - \frac{1}{\sigma}\bigl(i_t - \E_t\pi_{t+1} - \rho\bigr),
$$

其中$\rho=-\ln\beta$是贴现率，等于稳态实际利率。在没有资本的教科书式封闭经济中，商品市场出清条件取对数后为$c_t=y_t$（至多相差一个政府支出项）。减去在弹性价格配置下写出的同一个欧拉方程，就定义了缺口。

::: definition 动态IS曲线 {#def-dis}
**动态IS曲线**为

$$
\tilde y_t = \E_t\tilde y_{t+1} - \frac{1}{\sigma}\bigl(i_t - \E_t\pi_{t+1} - r_t^n\bigr).
$$ {#eq-dis}

实际利率高于自然利率，即$i_t-\E_t\pi_{t+1}>r_t^n$，会使缺口相对于其预期未来值下降：家庭想要一条上升的消费路径，而由于预期$\tilde y_{t+1}$会回到零附近，这就意味着今天的$\tilde y_t$较低。自然利率$r_t^n$吸收了技术冲击、政府支出冲击和偏好冲击——任何会在弹性价格经济中改变实际利率的东西。
:::

方程[[#eq-dis]]是一条**预期**IS曲线，而不是静态的$Y=C(Y)+I(i)+G$。这里没有LM曲线：中央银行设定$i_t$，任何货币需求方程随后都只是被动地确定货币存量（伍德福德2003年的无现金极限）。政府支出作为$r_t^n$以及$\tilde y$与$\hat c$之间关系的移动项进入；它本身并不添加凯恩斯乘数。乘数属于[[business-cycles/fiscal-stabilisation]]。

::: example 一期的实际利率缺口 {#ex-dis}
假设$\sigma=1$，$\E_t\tilde y_{t+1}=0$，$\E_t\pi_{t+1}=0$，$r_t^n=0$。如果中央银行设定$i_t=0.01$（比自然利率高一个百分点，持续一期），$\tilde y_t$是多少？
::: solution
[[#eq-dis]]简化为$\tilde y_t=-(1/\sigma)i_t=-0.01$。当$\sigma=1$时，一个季度的一个百分点实际利率缺口（完全预期明天会消失）产生$1$%的负产出缺口。若$\sigma=2$（替代意愿较弱），同样的利率缺口只产生$0.5$%的产出缺口。当$1/\sigma$较小时，IS曲线在$(\tilde y,r)$空间中更陡峭。
:::
:::

## 新凯恩斯菲利普斯曲线

[[business-cycles/nominal-rigidities]]一章在卡尔沃定价下把通货膨胀推导为实际边际成本的现值，

$$
\pi_t = \beta\E_t\pi_{t+1} + \lambda\,\widehat{\mathrm{mc}}_t,
\qquad \lambda=\frac{(1-\theta)(1-\beta\theta)}{\theta}.
$$

在RBC一章的劳动市场结构下——在没有资本的教科书特例中生产为$Y=N$——实际边际成本追随边际替代率与劳动边际产量之间的缺口。做对数线性化，

$$
\widehat{\mathrm{mc}}_t = (\sigma+\varphi)\tilde y_t
$$

这对应于没有资本、意愿加成不变的情形（加利2015年，第3章）。边际报酬递减会改变系数，但不会改变符号。

::: definition 新凯恩斯菲利普斯曲线 {#def-nkpc}
缺口形式的**新凯恩斯菲利普斯曲线（NKPC）**为

$$
\pi_t = \beta\E_t\pi_{t+1} + \kappa\,\tilde y_t + u_t,
\qquad \kappa = \lambda(\sigma+\varphi),
$$ {#eq-nkpc}

其中$u_t$是**成本推动**（或加成）冲击——对意愿加成、工资设定或任何在给定缺口下使通货膨胀变动的东西的扰动。当$u_t\equiv 0$时，通货膨胀是当前和未来缺口的现值：

$$
\pi_t = \kappa\sum_{k=0}^{\infty}\beta^k \E_t\tilde y_{t+k}.
$$ {#eq-nkpc-pv}
:::

以$\beta$贴现是从企业的现值问题继承来的：明天的重设如果发生，会处理明天的成本，因此今天的通货膨胀只在今天的价格可能仍然有效的程度上关心明天的通货膨胀。纯NKPC中没有滞后项$\pi_{t-1}$。通货膨胀的持续性就是$\tilde y$和$u$的持续性。

::: proposition 神圣巧合 {#prop-divine}
如果对所有$t$都有$u_t\equiv 0$，且中央银行能在每一期设定$\tilde y_t=0$，那么$\pi_t=0$与[[#eq-nkpc]]相容，也与$i_t=r_t^n$时的IS曲线相容。稳定产出缺口与稳定通货膨胀是同一个问题。布兰查德（Blanchard）和加利（《欧洲经济协会杂志》（*Journal of the European Economic Association*），2007年）称之为**神圣巧合**。
:::
::: proof
在[[#eq-nkpc]]中令$\tilde y_t=0$和$u_t=0$：$\pi_t=\beta\E_t\pi_{t+1}$。唯一的有界解是$\pi_t=0$。于是IS曲线要求$i_t=r_t^n$。反过来，由[[#eq-nkpc-pv]]，对所有$t$有$\pi_t=0$且$u=0$意味着$\tilde y_t=0$。
:::

成本推动冲击打破了这一巧合：$u_t>0$迫使人们在$\pi$与$\tilde y$之间做出选择。价格黏性之外再加上工资黏性（埃尔切格（Erceg）、亨德森（Henderson）和莱文（Levin），《货币经济学杂志》（*Journal of Monetary Economics*）2000年），即使没有$u_t$也会打破它，因为除非缺口取某个不一定为零的特定值，否则工资通胀和价格通胀无法同时被稳定。神圣巧合是三方程教科书模型的性质，而不是现实世界的性质。

::: example 缺口单位下的卡尔沃斜率 {#ex-kappa}
取$\theta=0.75$，$\beta=0.99$，$\sigma=1$，$\varphi=1$，计算$\lambda$和$\kappa$。若$\E_t\pi_{t+1}=0$且$u_t=0$，$1$%的产出缺口在本季度产生多少季度通货膨胀？
::: solution
与上一章一样，$\lambda=(1-0.75)(1-0.99\times 0.75)/0.75=0.08583$。于是$\kappa=\lambda(\sigma+\varphi)=0.1717$。$1$%的缺口产生$0.17$个百分点的季度通货膨胀，如果乘以四，按年率计约为$0.7$%。相对于1960年代教科书中的菲利普斯曲线，这是一条平坦的NKPC，这也是为什么估计的三方程模型常常需要较小的$\theta$或额外的实际刚性（它们缩小了从$\tilde y$到$\widehat{\mathrm{mc}}$的映射）才能匹配通货膨胀的波动性。
:::
:::

## 用规则使模型闭合

对任意的$i_t$，$(\tilde y_t,\pi_t)$的有界理性预期解并不存在。如果利率被钉住，系统通常有一个连续统的有界路径，或者一条也没有——这是萨金特（Sargent）和华莱士（Wallace）（1975）的结论，在[[business-cycles/monetary-policy-rules]]中作为**泰勒原理**重新出现。标准的闭合方式是**泰勒型规则**。必须区分两种截距。

::: definition 三方程新凯恩斯模型 {#def-three}
**三方程NK模型**由[[#eq-dis]]、[[#eq-nkpc]]和一条利率规则组成。**完全信息规则**

$$
i_t = r_t^n + \phi_\pi\pi_t + \phi_y\tilde y_t
$$ {#eq-taylor-full}

追踪自然利率。**操作性规则**

$$
i_t = \bar r + \phi_\pi\pi_t + \phi_y\tilde y_t
$$ {#eq-taylor-op}

用常数$\bar r$（在围绕均值的线性化中等于$\E r^n$）取代$r_t^n$。在$\phi_\pi$足够大时，每一条规则都给出唯一的有界理性预期解。在教科书中，$\phi_\pi>1$且$\phi_y\ge 0$。
:::

如果银行能够执行[[#eq-taylor-full]]，并且$u_t\equiv 0$，那么神圣巧合加上截距会使每一期都有$\tilde y_t=\pi_t=0$：需求冲击会被完全抵消。操作性规则才是现实的规则。银行观察不到$r_t^n$（也无法实时观察$\tilde y_t$，这是奥尔法尼德斯（Orphanides）所强调的）。于是需求冲击会残留到$\tilde y$和$\pi$中。

::: proposition 独立同分布需求冲击下的唯一解 {#prop-iid}
令$u_t\equiv 0$，$\sigma=1$，$\bar r=0$，并令$r_t^n$独立同分布、均值为零。在唯一的有界解上，$\E_t\tilde y_{t+1}=\E_t\pi_{t+1}=0$。在操作性规则[[#eq-taylor-op]]下，

$$
\tilde y_t = \frac{1}{1+\phi_\pi\kappa+\phi_y}\, r_t^n,
\qquad
\pi_t = \frac{\kappa}{1+\phi_\pi\kappa+\phi_y}\, r_t^n.
$$ {#eq-iid}

正的自然利率冲击会提高缺口和通货膨胀，但规则的反应越激进，提高得越少。在完全信息规则[[#eq-taylor-full]]下，$\tilde y_t=\pi_t=0$。
:::
::: proof
在未来预期为零且$\sigma=1$时，IS曲线为$\tilde y_t = -(i_t-r_t^n)$，NKPC为$\pi_t=\kappa\tilde y_t$。操作性规则给出$i_t=\phi_\pi\pi_t+\phi_y\tilde y_t$，所以$i_t-r_t^n = \phi_\pi\kappa\tilde y_t+\phi_y\tilde y_t-r_t^n$。代入IS：

$$
\tilde y_t = -(\phi_\pi\kappa+\phi_y)\tilde y_t + r_t^n \implies \tilde y_t\bigl(1+\phi_\pi\kappa+\phi_y\bigr)=r_t^n,
$$

这就是[[#eq-iid]]。在[[#eq-taylor-full]]下，$i_t-r_t^n=\phi_\pi\pi_t+\phi_y\tilde y_t$，同样的代数运算得出$\tilde y_t(1+\phi_\pi\kappa+\phi_y)=0$，因此$\tilde y_t=\pi_t=0$。
:::

::: example 需求冲击的数值 {#ex-iid}
取$\kappa=0.172$，$\phi_\pi=1.5$，$\phi_y=0.5$，$\sigma=1$，以及独立同分布的自然利率冲击$r_t^n=0.01$。计算操作性规则下的$\tilde y_t$、$\pi_t$和$i_t$。
::: solution
分母为$1+1.5\times 0.172+0.5=1+0.258+0.5=1.758$。于是$\tilde y_t=0.01/1.758=0.00569$（$0.57$%），$\pi_t=0.172\times 0.00569=0.00098$（$0.10$个百分点的季度通货膨胀）。操作性规则设定$i_t=1.5\times 0.00098+0.5\times 0.00569=0.00432$，所以实际利率缺口$i_t-r_t^n=-0.00568$约等于负的产出缺口，这正是$\sigma=1$且$\E\pi=0$时IS所要求的。更激进的$\phi_\pi$会使$\tilde y$和$\pi$都进一步缩小。
:::
:::

成本推动冲击则不同。在$r_t^n=0$且$u_t$独立同分布时，同样的代数运算给出

$$
\tilde y_t = -\frac{\phi_\pi}{1+\phi_\pi\kappa+\phi_y}\, u_t,
\qquad
\pi_t = \frac{1+\phi_y}{1+\phi_\pi\kappa+\phi_y}\, u_t.
$$ {#eq-costpush}

通货膨胀上升而缺口**下降**：银行逆通胀而动，这需要提高实际利率并造成衰退。这就是教科书中的供给冲击权衡，也是为什么油价事件（1973—74年、1979—80年、2022年）不能用来检验IS曲线。

::: example 成本推动算术 {#ex-cp}
利用[[#eq-costpush]]，取$\kappa=0.2$，$\phi_\pi=1.5$，$\phi_y=0.5$和$u_t=0.01$，计算$\tilde y_t$和$\pi_t$。
::: solution
分母为$1+1.5\times 0.2+0.5=1.8$。于是$\tilde y_t=-(1.5/1.8)\times 0.01=-0.0083$，$\pi_t=(1.5/1.8)\times 0.01=0.0083$。通货膨胀的季度率上升$0.83$个百分点；缺口下降$0.83$%。这里幅度相等只是$1+\phi_y=\phi_\pi$造成的巧合。
:::
:::

::: quiz
在$u_t=0$且采用操作性泰勒规则的三方程模型中，一个正的独立同分布$r_t^n$冲击
- [ ] 降低通货膨胀，因为银行将$i_t$提高得超过一比一
- [x] 提高产出缺口和通货膨胀，但幅度小于利率钉住时
- [ ] 提高通货膨胀并降低产出缺口，就像成本推动冲击一样
- [ ] 没有影响，因为存在神圣巧合
::: solution
只有当规则追踪$r_t^n$时，神圣巧合才会消除冲击。在操作性规则下，冲击以相同的符号渗入$\tilde y$和$\pi$，并受到$\phi_\pi$和$\phi_y$的抑制。钉住利率（$\phi_\pi=\phi_y=0$）会把$r_t^n$一比一地传递给$\tilde y$。成本推动冲击使$\pi$和$\tilde y$朝相反方向变动。
:::
:::

## 脉冲响应与相图

持续性冲击才是在经验上重要的冲击。如果$r_t^n=\rho_r r_{t-1}^n+\varepsilon_t$且$\rho_r$接近于一，预期的未来缺口就不为零，[[#eq-iid]]中的冲击当期系数会被放大：持续的高$r^n$就是持续的需求繁荣，前瞻性的企业今天会更多地提价。同样的逻辑反过来，就是为什么持续的成本推动冲击比一次性冲击更难以“看穿”。

一个有用的连续时间图景——用于获得直觉，而不是作为一个单独的模型——把产出视为向IS缓慢调整，把通货膨胀视为加速主义的：

$$
\dot y = -a y - b(\phi_\pi-1)\pi,
\qquad
\dot\pi = \kappa y.
$$ {#eq-phase}

这里$y$代表缺口，$a>0$是惯性，泰勒原理$\phi_\pi>1$使原点成为汇。如果$\phi_\pi<1$，原点就是源：通货膨胀和缺口发散（或者，按理性预期的解读，均衡是不确定的）。下一章将在离散时间中把这一点说清楚。

::: widget phaseplane
f: -0.35*x - 0.8*(p-1)*y
g: 0.4*x
sliders: p=1.5:0.4:2.5
x: -3, 3
y: -3, 3
points: 1.5, 0.8; -1.2, -0.5
caption: [[#eq-phase]]的相平面，其中$x=\tilde y$，$y=\pi$。滑块$p$就是$\phi_\pi$。在$p=1.5$时，轨迹螺旋进入（或直接进入）原点：泰勒原理得到满足。把$p$拖到$1$以下，观察原点失去稳定性。点击以添加更多初始缺口和通货膨胀率。
:::

::: widget plot
f: k*x; -(1+s*0.5)/(s*(p-1)+0.001)*x
sliders: k=0.4:0.1:1; p=1.5:1.05:2.5; s=1:0.2:2
x: -4, 4
y: -4, 4
labels: \text{NKPC}; \text{IS-MP}
caption: NKPC $\pi=\kappa\tilde y$与把操作性规则代入IS（取$\E\pi=\E\tilde y=0$）后得到的IS-MP曲线的静态快照。横轴是缺口，纵轴是通货膨胀。提高$\kappa$使菲利普斯曲线变陡；提高$\phi_\pi$（$p$）使IS-MP变平，并缩小给定冲击下的均衡缺口（IS-MP的平行移动，可以通过移动$s$来想象）。当曲线因冲击而移动时，交点就是[[#prop-iid]]中独立同分布情形的均衡。
:::

::: warning 缺口不是经HP滤波的GDP
$\tilde y_t$是相对于**弹性价格**产出$y_t^n$的偏离，而$y_t^n$本身随技术和$r_t^n$变动。像[[business-cycles/business-cycle-facts]]中那样对GDP做HP滤波，得到的是另一种对象。技术繁荣可以使$y_t$和$y_t^n$一起上升，使$\tilde y_t$很小，而HP周期却看起来很大。反过来，如果滤波器把需求萧条当作趋势处理，需求萧条可以造成很大的$\tilde y$，而HP周期却不大。估计的DSGE模型（斯梅茨和沃特斯2007年）还原出一个与模型一致的缺口，它与CBO或OECD的统计缺口并不一致。在泰勒规则中混用它们是一种设定选择，而不是测量。
:::

## 证据，双方都有

NK模型是一个实验室，而不是数据的概括。若干经验主张确实存在争议。

**菲利普斯曲线。**加利和格特勒（《货币经济学杂志》，1999年）以劳动份额作为$\widehat{\mathrm{mc}}$的代理变量，用美国数据估计了混合NKPC，发现前瞻性权重占主导。鲁德（Rudd）和惠兰（Whelan）（《货币经济学杂志》，2005年）认为，一旦让通胀的滞后项发挥作用，支持预期通胀的简约式证据就很弱。2008年以后，美国和欧元区的通货膨胀下降幅度小于1960年代菲利普斯曲线在给定失业缺口下的预测（“缺失的反通胀”；霍尔（Hall），《美国经济评论》2011年；IMF WEO，2013年4月）。2021年以后，通货膨胀的上升幅度和持续性都超过了许多$\kappa$平坦的NK校准的预测。两段经历都可以解读为成本推动冲击，也都可以解读为关于$\kappa$的警告。它们不能都被解读为在没有替代品的情况下放弃NKPC的理由：纯粹实际的模型中$\pi$由货币或记账单位被动决定，对于给定$Z_t$下2022年的通胀飙升无话可说。

**已识别的货币冲击。**克里斯蒂亚诺（Christiano）、艾肯鲍姆（Eichenbaum）和埃文斯（Evans）（2005）以及罗默（Romer）和罗默（2004）仍然是基准：在紧缩性冲击之后，产出和工时在若干季度内下降，通货膨胀下降得更慢（某些VAR中的“价格之谜”是关于识别的警告）。这种模式正是三方程模型要匹配的，而RBC模型只能通过让货币冲击与某个实际冲击相关来匹配它。政策公告前后的高频意外（居尔凯纳克（Gürkaynak）、萨克（Sack）和斯旺森（Swanson）2005年；2010年后的大量文献）证实了货币消息对债券收益率、汇率以及（噪声更大地）对产出的实际影响。

**估计的DSGE。**针对美国的斯梅茨和沃特斯（2007）以及欧洲中央银行针对欧元区的新全区域模型（New Area-Wide Model），是带有资本、习惯、工资黏性和多种冲击、用贝叶斯方法估计的NK模型。它们把通货膨胀方差的很大一部分归因于价格加成冲击和工资加成冲击（$u_t$及其工资对应物），把产出方差的很大一部分归因于需求冲击和工资加成冲击。技术冲击存在，而且看起来更像加利（Gali）（1999），而不是基德兰德（Kydland）和普雷斯科特（Prescott）（1982）：工时可以下降。沙里（Chari）、基欧（Kehoe）和麦格拉坦（McGrattan）（《经济展望杂志》（*Journal of Economic Perspectives*），2009年）认为，加成冲击是没有明确微观基础的“楔子”，因此估计的模型还不是关于这些楔子的理论。这一批评是公允的，但它并不能抹去货币VAR的结论。

**RBC仍然成立的主张。**技术冲击仍然会使$y_t^n$变动。[[business-cycles/financial-frictions]]中的金融冲击可以写成对$r_t^n$的冲击，或对进入IS的利差的冲击。三方程模型中没有任何东西禁止实际冲击；它禁止的**只是**把实际冲击当作对$\pi$和$\tilde y$的完整描述。金（King）和雷贝洛（Rebelo）（收于《宏观经济学手册》（*Handbook of Macroeconomics*），1999年）就已经把RBC呈现为一个基准，而不是声称货币在每个时间跨度上都是面纱。

::: application 实验室中的2022年式成本推动冲击
取[[#eq-costpush]]，$\kappa=0.17$，$\phi_\pi=1.5$，$\phi_y=0.5$，$u_t=0.01$（在给定缺口下额外一个百分点的季度通货膨胀）。分母为$1+1.5\times 0.17+0.5=1.755$。于是$\tilde y_t=-(1.5/1.755)\times 0.01=-0.0085$，$\pi_t=(1.5/1.755)\times 0.01=0.0085$。通货膨胀仍然上升；缺口下降$0.85$%。一家对通货膨胀不赋予任何权重的银行会有$\phi_\pi=0$，$\tilde y_t=0$，$\pi_t=u_t=0.01$：通胀更多，没有衰退。一家对缺口不赋予权重、$\phi_\pi$非常大的银行会压垮$\pi$，代价是很大的负$\tilde y$。模型展示了这一权衡；它不在其上选定一个点。那个选择是一个损失函数，将在[[business-cycles/monetary-policy-rules]]中讨论。
:::

## 由此通向何处

[[business-cycles/monetary-policy-rules]]研究$\phi_\pi$、通货膨胀目标制以及动态不一致性问题，带有$\pi$和$\tilde y$二次损失的三方程模型使这一问题变得精确。[[business-cycles/zero-lower-bound]]要问：当规则要求$i_t<0$却无法实现时会发生什么。[[business-cycles/financial-frictions]]在政策利率与IS曲线中的利率之间加入利差。[[business-cycles/fiscal-stabilisation]]把$G_t$放回IS，并探讨乘数何时较大。所有这些章节都沿用[[#def-three]]。如果卡尔沃斜率是错的，本章脉冲响应的**符号**通常依然成立，而**大小**则不然。

::: history
**1999年，理查德·克拉里达（Richard Clarida）、霍尔迪·加利（Jordi Galí）和马克·格特勒（Mark Gertler）。**发表于《经济文献杂志》的*The Science of Monetary Policy*写下了三方程实验室，以及支持$\phi_\pi>1$的泰勒型规则的论证。**2003年，迈克尔·伍德福德（Michael Woodford）。**《利息与价格》（*Interest and Prices*）从完整的一般均衡推导出同一组方程，并证明当价格为卡尔沃式且冲击较小时，$\pi$和$\tilde y$的二次损失是正确的福利近似。**2007年，弗兰克·斯梅茨（Frank Smets）和拉斐尔·沃特斯（Rafael Wouters）。**他们估计的DSGE成为中央银行预测模型的模板，也成为“加成冲击仍是简约式楔子”这一批评的靶子。
:::

::: summary
- 动态IS曲线是缺口形式的欧拉方程：高于$r_t^n$的实际利率使$\tilde y_t$相对于$\E_t\tilde y_{t+1}$下降。
- NKPC是作为缺口现值的卡尔沃通货膨胀，再加上成本推动冲击$u_t$。没有$u_t$时，神圣巧合成立：$\tilde y=0$与$\pi=0$是同一个目标。
- 不追踪$r_t^n$的操作性泰勒规则让需求冲击使$\tilde y$和$\pi$同向变动；成本推动冲击使它们反向变动。
- 已识别的货币冲击支持若干季度的实际效应。斜率$\kappa$、预期通胀的权重以及估计的DSGE模型中加成冲击的解释，仍是活跃的争论，而不是已定论的定理。
- $\tilde y$是与模型一致的缺口，而不是HP周期。
:::

## 习题

::: exercise IS算术 {level=1 check="-0.5"}
在[[#eq-dis]]中，取$\sigma=2$，$\E\tilde y_{t+1}=0$，$\E\pi_{t+1}=0$，$r^n=0$，$i=0.01$，以百分比表示的$\tilde y$是多少？（输入带符号的数，例如-0.5。）
::: solution
$\tilde y=-(1/2)\times 0.01=-0.005$，即$-0.5$%。
:::
:::

::: exercise 神圣巧合 {level=1}
用一句话陈述[[#prop-divine]]，并指出在三方程模型中打破它的冲击。
::: solution
在没有成本推动冲击时，使每一期的产出缺口为零也同时带来零通货膨胀。成本推动（加成）冲击$u_t$会打破这一巧合，工资黏性也会。
:::
:::

::: exercise 完全信息截距 {level=1}
如果银行能够执行[[#eq-taylor-full]]且$u_t=0$，需求冲击之后$\tilde y_t$和$\pi_t$是多少？为什么这在实时中不是一项可行的政策？
::: solution
二者都为零：截距追踪$r_t^n$并抵消冲击。自然利率观察不到，甚至缺口的实时估计也有很大误差（奥尔法尼德斯）。操作性规则才是可行工具的样子。
:::
:::

::: exercise 需求冲击算术 {level=2 check="0.5"}
在[[#eq-iid]]中取$\kappa=0.2$，$\phi_\pi=2$，$\phi_y=0.6$，$r_t^n=1$（百分之一）。以百分比表示的$\tilde y_t$是多少？（输入该数。）
::: solution
分母为$1+2\times 0.2+0.6=2$。于是$\tilde y_t=1/2=0.5$。
:::
:::

::: exercise 成本推动的符号 {level=2}
利用[[#eq-costpush]]，解释为什么在$\phi_\pi>0$时，正的加成冲击会提高通货膨胀并**降低**产出缺口。如果$\phi_\pi=0$且$\phi_y=0$，会发生什么？
::: solution
银行对$u_t$所造成的通货膨胀作出反应而提高$i_t$。较高的实际利率通过IS降低$\tilde y$，这又会**抑制**通货膨胀（NKPC），但当$\phi_\pi$有限时不会反转其符号。如果$\phi_\pi=\phi_y=0$（钉住在$\bar r$），则$i_t=0$，于是在$r^n=0$且$\E=0$时IS给出$\tilde y_t=0$，NKPC给出$\pi_t=u_t$：缺口不受影响，通货膨胀吸收全部冲击。
:::
:::

::: exercise 模型缺口与HP {level=2}
一次技术繁荣使$y_t$和$y_t^n$都上升$2$%，而需求在自然利率下保持不变。$\tilde y_t$是多少？对$y_t$做HP滤波可能报告什么？为什么在这一事件中把那个HP周期放进泰勒规则是错误的？
::: solution
按构造$\tilde y_t=0$。HP滤波器不知道$y_t^n$，如果繁荣不是极其持续，它会把这$2$%中的一部分视为周期，因此HP缺口为正。一条针对该HP缺口提高$i_t$的泰勒规则，会在弹性价格的繁荣中收紧——这与追踪$r_t^n$恰恰相反。这是奥尔法尼德斯实时缺口问题的纯粹形式。
:::
:::

::: exercise 持续的需求 {level=3}
假设$r_t^n$是根为$\rho_r=0.9$的AR(1)而不是独立同分布，且预期是理性的。论证为什么按当前$r_t^n$的每单位计算，$\pi_t$的反应比[[#eq-iid]]中**更大**。
::: hint
NKPC是当前**和未来**缺口的现值。持续的$r^n$意味着未来缺口也预期为正。
:::
::: solution
在独立同分布下，$\E_t\tilde y_{t+1}=0$，所以$\pi_t=\kappa\tilde y_t$。在AR(1)下，今天高的$r_t^n$预示着高的$r_{t+k}^n$，因而预示着高的$\tilde y_{t+k}$。由[[#eq-nkpc-pv]]，$\pi_t=\kappa\sum\beta^k\E_t\tilde y_{t+k}$相对于当前$\tilde y_t$就更大——在$\pi_t$对当前$\tilde y_t$的图中，菲利普斯曲线看起来更陡。IS中也有$\E_t\tilde y_{t+1}>0$，它在给定实际利率缺口下**提高**了当前的$\tilde y_t$。两个渠道都放大了通胀反应。这就是为什么一家会“看穿”一次性需求波动的中央银行，不会看穿持续性的需求波动。
:::
:::

::: exercise 从卡尔沃到$\kappa$ {level=3}
在没有资本的情形下，从作为MRS与劳动边际产量之间缺口的$\widehat{\mathrm{mc}}_t$出发，推导$\kappa=\lambda(\sigma+\varphi)$，并说明即使$\theta=0.75$，数据中也可能估计出较小$\kappa$的两个原因。
::: hint
MRS $= \chi N^{\varphi} C^{\sigma}$；在$Y=N$和$C=Y$下做对数线性化。实际刚性和混合NKPC都会使简约式变平。
:::
::: solution
在$Y=N$和$C=Y$下，MRS为$\chi Y^{\varphi} Y^{\sigma}=\chi Y^{\sigma+\varphi}$，边际产量为$1$。弹性价格下的工时（和产出）满足$\chi (Y^n)^{\sigma+\varphi}$等于意愿加成的倒数。因此实际边际成本缺口为$(\sigma+\varphi)(\hat y-\hat y^n)=(\sigma+\varphi)\tilde y$。卡尔沃模块以斜率$\lambda$把$\widehat{\mathrm{mc}}$映射为通货膨胀，因此$\kappa=\lambda(\sigma+\varphi)$。较小的简约式$\kappa$可能来自：(i) 实际刚性——中间投入品、企业专用劳动——它们在$\widehat{\mathrm{mc}}$方程中给$(\sigma+\varphi)\tilde y$乘上一个小于一的系数；(ii) 混合NKPC，其中滞后通胀分走了部分权重，因此给定的$\tilde y$产生的**新**通胀更少。$\tilde y$的测量（HP与模型一致的缺口）是估计的$\kappa$脆弱的第三个原因。
:::
:::
