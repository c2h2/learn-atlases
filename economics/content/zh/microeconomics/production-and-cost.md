一家每天想要生产100个面包的面包店，可以使用烤炉与工时的多种组合。有些组合是浪费的：用两种投入都更多的组合生产同样的100个面包。其余组合位于一条**等产量线**上。在这些组合中，按现行工资与租金成本最低的那个，就是追求成本最小化的面包店所使用的组合；而这一最低成本作为工资、租金与100个面包的函数，就是**成本函数**。需求理论是最大化问题；生产理论首先是一个最小化问题。二者之间的对偶关系，与UMP和EMP之间的对偶关系相同。

本章写出**生产函数**、相应的边际产量与**边际技术替代率**，对**规模报酬**进行分类，求解成本最小化问题，并构造短期与长期成本曲线。利润最大化与竞争性行业留到[[microeconomics/competitive-markets]]。谢泼德引理再次出现：成本函数对某种投入价格的导数就是条件要素需求。记号：产出$q$，投入为资本$K$与劳动$L$，工资$w$，资本租金率$r$。在本章中，$r$是租金率，而不是实际利率。

## 技术

::: definition 生产函数 {#def-production}
**生产函数**$f : \R_+^2 \to \R_+$为每个投入组合$(K, L)$指定由这些投入所能得到的最大产出$q = f(K, L)$。产出$q$的**等产量线**是集合$\set{(K, L) : f(K, L) = q}$。在导数存在时，劳动的**边际产量**为$f_L = \partial f/\partial L$，资本的边际产量为$f_K = \partial f/\partial K$。劳动对资本的**边际技术替代率**为

$$
\mathrm{MRTS}_{L,K} = \frac{f_L}{f_K} = -\frac{\mathrm{d}K}{\mathrm{d}L}\Big|_{\text{等产量线}}.
$$ {#eq-mrts}

我们假设$f$连续、在正象限上严格递增，并且拟凹（从而等产量线凸向原点）。$f$的凹性是更强的条件：它给出边际产量递减以及凸的生产集。
:::

等产量线就是产出的无差异曲线。凸向原点就是MRTS递减：当面包店使用更多劳动、更少资本时，多一个工时所能替代的烤炉分钟数越来越少。完全替代（线性$f$）的MRTS不变；里昂惕夫（min）等产量线呈L形，MRTS在拐角处没有定义。这里的几何与消费者的几何足够接近，值得把对照表放在眼前：等产量线$\leftrightarrow$无差异曲线，MRTS$\leftrightarrow$MRS，等成本线$\leftrightarrow$预算线，产出$q$$\leftrightarrow$目标效用。经济上的差别很重要。产出在序数效用所不具备的意义上是基数的——200个面包是100个面包的两倍，而$u=200$并不是$u=100$的两倍——并且在投入价格进入成本最小化问题之前，企业的约束是技术约束，而不是市场约束。

边际产量递减是关于$f$的假设，而不是定理。在另一种投入固定时，对单一投入而言这是通常的情形（一个厨房里面包师太多），而且它与两种投入*同比例*扩张时的任何规模报酬都相容。柯布-道格拉斯函数$f = K^{1/3} L^{2/3}$同时具有递减的$f_L$与$f_K$以及不变的规模报酬。混淆这二者——把边际产量递减当作规模报酬递减——是一个标准错误，它会导致错误的成本曲线。

::: definition 规模报酬 {#def-rts}
如果对所有$\lambda > 0$有$f(\lambda K, \lambda L) = \lambda f(K, L)$，则技术具有**规模报酬不变**（CRS）；如果对$\lambda > 1$有$f(\lambda K, \lambda L) > \lambda f(K, L)$，则具有**规模报酬递增**（IRS）；如果不等式反向，则具有**规模报酬递减**（DRS）。如果$f$是$k$次齐次的，欧拉定理给出$K f_K + L f_L = k f(K, L)$；CRS对应$k = 1$。
:::

CRS是竞争模型的基准：所有投入加倍使产出加倍，并且（我们将会看到）平均成本与$q$无关。IRS是固定成本与自然垄断的自然语言；DRS可以代表一种隐藏的固定要素。柯布-道格拉斯函数$f = A K^a L^b$的规模报酬为$a+b$。

::: example 三种技术 {#ex-three-tech}
对每种技术，计算$\mathrm{MRTS}_{L,K}$并对规模报酬分类。(a) $f = \sqrt{K L}$。(b) $f = 2K + L$。(c) $f = \min\set{K, 2L}$。
::: solution
(a) $f_K = \tfrac12 \sqrt{L/K}$，$f_L = \tfrac12 \sqrt{K/L}$，所以$\mathrm{MRTS} = K/L$。1次齐次：CRS。等产量线是直角双曲线，就像柯布-道格拉斯的无差异曲线。

(b) $f_K = 2$，$f_L = 1$，$\mathrm{MRTS} = 1/2$，为常数。1次齐次：CRS。等产量线是斜率为$-1/2$的直线。劳动与资本按二比一完全替代。

(c) 拐角射线为$K = 2L$。MRTS在拐角处没有定义，在水平臂上为$0$，在竖直臂上为$+\infty$。1次齐次：CRS。一个机器工时需要两个劳动工时；单独增加任何一种投入都不会生产任何东西。
:::
:::

::: widget contour
f: (x*y)^0.5
x: 0.2, 24
y: 0.2, 12
levels: 10
gradient: true
constraint: r*x + w*y - 32
point: 16, 4
sliders: r=1:0.4:2:0.1; w=4:1:8:0.5
caption: $q=\sqrt{K L}$（$x=K$，$y=L$）的等产量线与等成本线$rK+wL=32$。在$(w,r)=(4,1)$时，生产$q=8$的成本最小组合为$(K,L)=(16,4)$，它位于这条等成本线上。提高$w$：劳动更贵，切点向更多$K$、更少$L$的方向滑动。在成本最小化的点上，$f$的梯度与$(r,w)$平行。
:::

## 成本最小化

::: definition 成本最小化 {#def-cost-min}
在投入价格$(w, r) \gg 0$与产出$q > 0$下，**成本最小化问题**是

$$
\min_{K, L \ge 0} w L + r K \quad\text{约束为}\quad f(K, L) \ge q.
$$ {#eq-cmp}

其解$(K(w, r, q), L(w, r, q))$是一对**条件要素需求**。其值是**成本函数**$c(w, r, q) = w L(w, r, q) + r K(w, r, q)$。
:::

这就是把[[microeconomics/slutsky-and-welfare]]中EMP的$u$换成$f$、$\bar u$换成$q$。内点一阶条件：$\mathrm{MRTS}_{L,K} = w/r$，以及$f(K, L) = q$。花在每种投入上的最后一单位货币必须带来相同的边际产量。当MRTS永远不等于$w/r$时（完全替代），就出现角点。在竞争模型中，成本最小化不是可选项：一家用错误的$K$与$L$组合生产$q$的企业，成本高于$c(w, r, q)$，面对价格$p$时，它的利润将少于进行成本最小化的对手。在短期，企业可能被困在错误的$K$上；这就是为什么除了继承下来的$K$恰好最优的那一个产出水平之外，短期成本都高于长期成本。

一旦一阶条件成立，一个有用的会计恒等式是：在柯布-道格拉斯下，成本份额等于产出弹性；更一般地，$wL/c = f_L L / (f_K K + f_L L)$。在CRS下，由欧拉定理，分母等于$q$；如果企业按$p = MC = AC$出售，$wL/q$就是收益中的劳动份额。这就是用国民账户校准$a$与$b$时所用的“三分之一、三分之二”划分的微观基础。

::: proposition 成本的谢泼德引理 {#prop-shephard-cost}
如果$c$可微，

$$
L(w, r, q) = \frac{\partial c}{\partial w},\qquad K(w, r, q) = \frac{\partial c}{\partial r}.
$$ {#eq-shephard-cost}

函数$c$关于$(w, r)$是1次齐次的、关于$(w, r)$是凹的、关于$q$递增，并且条件要素需求的替代矩阵是半负定的。如果$f$是CRS，那么$c(w, r, q) = q\, c(w, r, 1)$：平均成本与规模无关。
:::

::: proof
包络：拉格朗日函数为$wL + rK + \mu(q - f(K, L))$；在最优点处$\partial\mathcal{L}/\partial w = L$。齐次性：同比例缩放两个价格会缩放目标函数，而不改变可行集。关于价格的凹性：$c$是$(w, r)$的一族线性函数的最小值。CRS：$f(\lambda K, \lambda L) = \lambda f(K, L)$意味着，在相同的要素价格下，生产$q$的最便宜方式是生产1的最便宜方式的$q$倍。
:::

::: example 柯布-道格拉斯成本 {#ex-cd-cost}
设$f = \sqrt{K L}$，$w = 4$，$r = 1$，$q = 8$。求成本最小的$(K, L)$与$c$。然后写出一般价格下的$c(w, r, q)$。
::: solution
$\mathrm{MRTS} = K/L = w/r = 4$，所以$K = 4L$。于是$\sqrt{4L\cdot L} = 2L = 8$，$L = 4$，$K = 16$。成本$c = 4\cdot 4 + 1\cdot 16 = 32$。

一般地，由$K/L = w/r$与$\sqrt{K L} = q$得$K = q\sqrt{w/r}$，$L = q\sqrt{r/w}$，以及

$$
c(w, r, q) = 2q\sqrt{w r}.
$$ {#eq-cd-cost}

谢泼德检验：$\partial c/\partial w = q \sqrt{r/w} = L$。代入数字，$2\cdot 8\cdot\sqrt{4} = 32$，一致。关于价格的1次齐次性一目了然；$f$的CRS使$c$关于$q$是线性的。
:::
:::

::: example 里昂惕夫与完全替代的成本 {#ex-leontief-cost}
(a) $f = \min\set{K, 2L}$，$w = 4$，$r = 1$，$q = 8$。(b) $f = 2K + L$，价格与产出相同。在每种情形下求$(K, L)$与成本。
::: solution
(a) 在射线$K = 2L$上生产，$K = 8$，所以$L = 4$，$K = 8$。成本$4\cdot 4 + 1\cdot 8 = 24$。在射线之外，多余的投入被浪费。

(b) $\mathrm{MRTS} = 1/2$。与$w/r = 4$比较。只用劳动生产一单位产出的成本为$w/1 = 4$；只用资本的成本为$r/2 = 1/2$。资本是更便宜的来源，所以$K = 4$，$L = 0$，成本为$4$。（如果$w/r$低于$1/2$，企业将只使用劳动。）
:::
:::

## 短期与长期

在**短期**，某种投入是固定的；按惯例取$K = \bar K$。短期成本为

$$
c_s(w, r, q; \bar K) = w L(q, \bar K) + r \bar K,
$$

其中$L(q, \bar K)$由$f(\bar K, L) = q$定义（假设这是可行的）。**固定成本**为$r\bar K$；**可变成本**为$w L(q, \bar K)$。**边际成本**$MC = \partial c_s/\partial q$；**平均成本**$AC = c_s/q$；**平均可变成本**$AVC = VC/q$。在**长期**，两种投入都可以自由选择，$c(w, r, q)$就是[[#def-cost-min]]中的函数。

::: proposition 长期成本作为包络 {#prop-envelope-cost}
$c(w, r, q) = \min_{\bar K} c_s(w, r, q; \bar K)$。因此，长期平均成本曲线是短期平均成本曲线的下包络线，并且在对给定$q$最优的$\bar K$处，短期与长期边际成本相等。
:::

::: proof
长期问题可以这样求解：先在给定$K$下选择$L$，再选择$K$；这个嵌套问题恰好就是$\min_{\bar K} c_s$。包络：在最优$\bar K$处把$c_s$对$q$求导时保持$\bar K$不变，这就是短期MC，而包络定理说它等于长期MC。
:::

::: example 资本固定时的短期成本 {#ex-sr-cost}
继续使用$f = \sqrt{K L}$，$w = 4$，$r = 1$，现在$\bar K = 9$。(a) 求短期的$L(q)$、$c_s(q)$、$MC$与$AVC$。(b) 在$q = 8$时，把短期成本与[[#ex-cd-cost]]中的长期成本32比较。(c) 哪个$\bar K$会使$q = 8$时的短期成本等于长期成本？
::: solution
(a) $\sqrt{9 \cdot L} = q$，所以$3\sqrt{L} = q$，$L = q^2/9$。于是$VC = 4q^2/9$，$FC = 9$，$c_s = 4q^2/9 + 9$。$MC = 8q/9$，$AVC = 4q/9$，$AC = 4q/9 + 9/q$。

(b) 在$q = 8$时，$L = 64/9 \approx 7.11$，$c_s = 4\cdot 64/9 + 9 = 256/9 + 9 \approx 37.44$，超过长期的32。企业被困在过少的资本上（是9而不是16），只好大量使用劳动。

(c) $q = 8$时的长期$K$为16。在$\bar K = 16$时，$L = q^2/K = 64/16 = 4$，$c_s = 16 + 16 = 32$，一致。这就是用数字表达的[[#prop-envelope-cost]]。
:::
:::

::: widget plot
f: 2*x; 2*x + 16/x; x
x: 0.5, 12
y: 0, 24
labels: MC=2q; AC=q+16/q; AVC=q
caption: $C(q) = q^2 + 16$的成本曲线（一个简化形式：资本已经优化，或者是单一投入的技术）。边际成本在平均成本的最低点与之相交：$q = 4$，$AC = 8$。AVC比AC低出平均固定成本$16/q$。这些曲线是[[microeconomics/competitive-markets]]中企业供给的组成部分：企业沿着最低AVC以上的MC供给。
:::

图中$AC$的U形来自二次成本，即DRS。在CRS下，长期$AC$是位于$c(w, r, 1)$的水平线。在IRS下，长期$AC$随$q$下降。教科书中U形的*长期*$AC$把低$q$处的IRS（分摊一项启动成本）与高$q$处的DRS（一种稀缺的管理投入）结合在一起。代数中没有任何东西强迫出这种形状；它是关于$f$的假设。

短期与长期的区分是一个时间跨度，而不是日历。当资本在企业应对需求冲击的时间内无法调整时，它就是“固定的”；一家“资本”是代码的软件企业，其长期可能非常短，而一座核电站的短期可能非常长。马歇尔的语言之所以延续下来，是因为只要某种投入比另一种调整得慢，嵌套最小化——先在给定$K$下选$L$，再选$K$——就是正确的数学。包络[[#prop-envelope-cost]]并不依赖于把慢的投入称为资本。

关于图形的第二个警告：$MC$之所以画成穿过$AC$与$AVC$的最低点，是因为一个同义反复，而不是一条技术规律。如果$MC < AC$，多生产一点会把平均值拉低；如果$MC > AC$，则会把平均值拉高。因此，只要$AC$的最低点是内点，$MC$就在该最低点处从下方穿过$AC$。同样的同义反复把$MC$与$AVC$联系起来。检查画出的$MC$是否确实穿过这些最低点，是检验一幅图是否自洽的最便宜的方法。

::: warning 边际成本不是最后一单位的成本
$MC = \mathrm{d}C/\mathrm{d}q$是导数，即多生产一小单位的额外成本，而不是$C(q) - C(q-1)$，除非$q$是整数且导数不变。平均成本$C(q)/q$包括沉没成本与固定成本；在有沉没成本的行业中按AC定价的企业，并没有遵循下一章的一阶条件，即$p = MC$（再加上基于AVC的停产检验）。混淆AC与MC是成本曲线上最常见的计算错误。
:::

::: quiz
一家CRS的柯布-道格拉斯企业有$c(w, r, q) = 2q\sqrt{w r}$。如果工资与租金都加倍，条件要素需求与成本会怎样？
- [ ] 需求加倍，成本加倍
- [x] 需求不变，成本加倍
- [ ] 需求减半，成本不变
- [ ] 企业换到另一条等产量线
::: solution
齐次性：由[[#prop-shephard-cost]]，$c(2w, 2r, q) = 2 c(w, r, q)$。谢泼德引理：$L = \partial c/\partial w$关于价格是0次齐次的，所以要素需求不变——在同一条等产量线上的同一点，只是更贵了。等产量线由$q$决定，而$q$在CMP中保持不变。
:::
:::

## 经验证据

生产函数是要估计的，而不仅仅是求导的。这里两个规律加上一个警告就足够了。

**要素份额。** 在CRS与竞争性要素市场下，欧拉定理说$wL + rK = q$，所以劳动份额$wL/q$等于产出弹性$f_L L/f$。对柯布-道格拉斯而言，这一份额就是指数$b$，是一个常数。在二十世纪的大部分时间里，美国国民收入中的劳动份额接近三分之二（卡尔多事实），这就是为什么$f = K^{1/3} L^{2/3}$是常见的校准；大约2000年以来，若干富裕国家的劳动份额有所下降（Karabarbounis与Neiman，2014），这是偏好$\sigma \neq 1$的CES的一个理由。

**工厂层面的规模报酬。** 对特定工艺的工程研究常常发现，在低产出处是IRS（一条管道、一座工厂），一旦工艺被复制，则是CRS或轻微的DRS。估计的加成与市场集中度是[[industrial-organisation/market-structure]]的主题；在这一阶段，要点只是$a+b = 1$是一个方便的中心情形，而不是一个测量结果。

**识别。** 如果投入选择与未观测到的生产率相关，$\ln q$对$\ln K$与$\ln L$的回归并不能还原出$a$与$b$（Marschak与Andrews，1944）。现代的生产函数估计方法（Olley与Pakes，1996；Levinsohn与Petrin，2003）使用投资或中间投入作为代理变量。本章的拉格朗日方法把$f$视为已知；估计则不然。

::: history
**1890年，阿尔弗雷德·马歇尔（Alfred Marshall）。** 《经济学原理》（*Principles of Economics*）区分了资本固定的短期与两种要素都可调整的长期，并画出了平均成本曲线的包络线。

**1928年，查尔斯·柯布（Charles Cobb）与保罗·道格拉斯（Paul Douglas）。** 《一个生产理论》（*A theory of production*）用美国制造业数据拟合$q = A K^a L^{1-a}$，发现$a$接近三分之一，与资本份额相符。

**1934年，约翰·希克斯（John Hicks）。** 《工资理论》（*The Theory of Wages*）定义了替代弹性，即后来由CES参数化的等产量线曲率。

**1953年，保罗·萨缪尔森（Paul Samuelson）。** 《一般均衡中的要素价格与商品价格》（*Prices of factors and goods in general equilibrium*）把成本函数发展为CMP的值，并用谢泼德引理（Shephard，《成本与生产函数》（*Cost and Production Functions*），1953）还原要素需求。
:::

## 后续内容

成本函数是企业对应于消费者支出函数的东西。下一章最大化$p q - c(w, r, q)$并读出供给曲线（[[microeconomics/competitive-markets]]）。条件劳动需求$L(w, r, q)$是[[labour-economics/labour-demand]]的一个组成部分；另一个是竞争性企业所选择的产出。在一般均衡中，同样的$f$出现在鲁滨逊·克鲁索经济与两部门经济的生产集中（[[microeconomics/general-equilibrium]]）。规模报酬决定竞争均衡能否存在：IRS是通往[[industrial-organisation/monopoly-pricing]]的邀请。

::: summary
- 生产函数$f(K, L)$概括了技术。等产量线是等值线；$\mathrm{MRTS} = f_L/f_K$。规模报酬是$f(\lambda K, \lambda L)$的行为。
- 成本最小化使MRTS等于$w/r$。条件要素需求是其解；$c(w, r, q)$是其值。谢泼德引理：$L = \partial c/\partial w$，$K = \partial c/\partial r$。
- 对$f = \sqrt{K L}$，$c = 2q\sqrt{w r}$。里昂惕夫在射线上生产；完全替代在角点生产。
- 短期成本保持$K$不变。长期成本是短期成本的包络。$MC$在最低$AC$处与$AC$相交。
- CRS意味着$c(w, r, q) = q\, c(w, r, 1)$。IRS与DRS使长期$AC$随$q$下降或上升。
:::

## 习题

::: exercise MRTS {level=1 check="2"}
对$f = K^{1/3} L^{2/3}$，计算$(K, L) = (8, 8)$处的$\mathrm{MRTS}_{L,K}$。（输入MRTS的值。）
::: solution
$f_L = (2/3) K^{1/3} L^{-1/3}$，$f_K = (1/3) K^{-2/3} L^{2/3}$，所以在$(8, 8)$处$\mathrm{MRTS} = 2K/L = 2$。
:::
:::

::: exercise 规模报酬 {level=1}
把$f = K^{1/2} L^{1/2}$、$g = K^{1/2} L$与$h = 2K + 3L$分类为IRS、CRS或DRS。
::: solution
$f(\lambda K, \lambda L) = \lambda f$：CRS。$g(\lambda K, \lambda L) = \lambda^{3/2} g$：IRS。$h(\lambda K, \lambda L) = \lambda h$：CRS。
:::
:::

::: exercise 条件劳动需求 {level=1 check="4"}
由[[#ex-cd-cost]]，在$w = 4$、$r = 1$、$q = 8$时，$L$是多少？（输入劳动量。）
::: solution
$L = 4$。
:::
:::

::: exercise 谢泼德检验 {level=2}
对$c = 2q\sqrt{w r}$，计算$\partial c/\partial w$与$\partial c/\partial r$，并将它们与$L = q\sqrt{r/w}$和$K = q\sqrt{w/r}$对应起来。
::: solution
$\partial c/\partial w = q \sqrt{r/w} = L$，$\partial c/\partial r = q \sqrt{w/r} = K$。
:::
:::

::: exercise 角点技术 {level=2}
$f = 2K + L$，$q = 10$。在什么样的工资-租金比下，企业只使用资本？只使用劳动？两者都用？
::: solution
每单位产出的成本：资本为$r/2$，劳动为$w$。若$r/2 < w$，即$w/r > 1/2$，只用资本。若$w/r < 1/2$，只用劳动。若$w/r = 1/2$，两者都用（任何组合）。
:::
:::

::: exercise 短期数字 {level=2 check="9"}
在[[#ex-sr-cost]]中，$\bar K = 9$，$w = 4$，$r = 1$。$q = 0$时的短期总成本（即固定成本）是多少？（输入成本。）
::: solution
在$q = 0$时，$L = 0$，$c_s = r\bar K = 9$。
:::
:::

::: exercise 推导柯布-道格拉斯成本函数 {level=3}
设$f = K^a L^{1-a}$。由$\mathrm{MRTS} = w/r$与$f = q$，推导$c(w, r, q) = q \bigl(r/a\bigr)^a \bigl(w/(1-a)\bigr)^{1-a}$。检验$a = 1/2$时可得$c = 2q\sqrt{w r}$。
::: hint
$f_L/f_K = ((1-a)/a)(K/L) = w/r$，所以$rK = a c$，$wL = (1-a)c$（成本份额等于指数）。
:::
::: solution
$\mathrm{MRTS} = ((1-a)/a)(K/L) = w/r$整理得$r K = \frac{a}{1-a} w L$。于是$c = wL + rK = wL/(1-a)$，所以$wL = (1-a)c$，$rK = a c$。代入$q = K^a L^{1-a}$：

$$
q = \Bigl(\frac{a c}{r}\Bigr)^a \Bigl(\frac{(1-a)c}{w}\Bigr)^{1-a} = c \Bigl(\frac{a}{r}\Bigr)^a \Bigl(\frac{1-a}{w}\Bigr)^{1-a}.
$$

解出$c$得$c = q (r/a)^a (w/(1-a))^{1-a}$。在$a = 1/2$时：$(r/(1/2))^{1/2} (w/(1/2))^{1/2} q = q \cdot 2 \sqrt{w r}$。
:::
:::

::: exercise 短期成本的包络 {level=3}
对$f = \sqrt{K L}$，$w = 4$，$r = 1$，写出$c_s(q; \bar K) = 4q^2/\bar K + \bar K$。对$\bar K$求最小值，还原长期成本$c(q) = 4q$。确认使之最小的$\bar K$等于长期条件需求$K = q\sqrt{w/r} = 2q$。
::: solution
对$\bar K$求导：$-4q^2/\bar K^2 + 1 = 0$，所以$\bar K = 2q$。于是$c_s = 4q^2/(2q) + 2q = 2q + 2q = 4q$。而$c(w, r, q) = 2q\sqrt{w r} = 2q\sqrt{4} = 4q$，一致。条件资本需求为$K = q\sqrt{w/r} = 2q$，恰好就是使之最小的$\bar K$。这就是作为微积分练习的[[#prop-envelope-cost]]。
:::
:::
