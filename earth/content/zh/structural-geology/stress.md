褶皱记录了力，而这个力可以从褶皱中反推出来。这是构造地质学的追求，而它建立在一个值得一开始就讲清楚的区别之上：力作用于物体，应力则作用于物体**内部的某个面**，并随这个面的方位而变。同一个应力状态，可以在一个面上产生五十兆帕的剪应力，在另一个面上却完全没有剪应力；决定岩石是否破裂、沿什么方向破裂的，正是剪应力在所有方位上的分布。本章几乎所有内容，都来自认真对待这种方位依赖性。

地壳岩石并不坚固。使它们变形所需的应力只有几十兆帕，比实验室里同种岩石圆柱的抗压强度低一个数量级，因为地质过程有数百万年的时间，孔隙中又有水。结果是，地壳所记录的应力足够小，岩石自重和对流地幔的拖曳就能产生；又足够大，可以从岩石本身读出来。

## 应力矢量与应力张量

::: definition 应力矢量与应力 {#def-traction}
内部某个面的单位法向量为$\mathbf{n}$，穿过该面传递的单位面积上的力称为该面上的**应力矢量**（面力）$\mathbf{T}^{(\mathbf{n})}$。一点的**应力**是一个线性映射：给定一个法线方向，它给出以此为法线的面上的应力矢量。在选定的坐标系中，应力是二阶张量
$$
\boldsymbol{\sigma} = \begin{pmatrix} \sigma_{xx} & \sigma_{xy} & \sigma_{xz} \\ \sigma_{yx} & \sigma_{yy} & \sigma_{yz} \\ \sigma_{zx} & \sigma_{zy} & \sigma_{zz} \end{pmatrix},
\qquad
T_i^{(\mathbf{n})} = n_j\,\sigma_{ji} .
$$
对角线上的分量是**正应力**，非对角线分量是**剪应力**。第一个下标表示作用面，第二个下标表示方向，所以$\sigma_{xz}$是法线为$x$的面上沿$z$方向的应力分量。
:::

::: proposition 应力张量是对称的 {#prop-symmetric}
不存在体力偶时，$\sigma_{ij} = \sigma_{ji}$。因此一点的应力状态由六个而不是九个独立的数确定，并且总存在三个相互正交的方向，以它们为法线的面上只有正应力。
:::

::: proof
取边长为$\mathrm{d}x$、$\mathrm{d}y$、$\mathrm{d}z$的长方体单元，对竖直轴列力矩平衡。两个法线为$x$的面上的剪应力构成一个力偶，力为$\sigma_{xy}\,\mathrm{d}y\,\mathrm{d}z$，力臂为$\mathrm{d}x$，力矩为$\sigma_{xy}\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z$；两个法线为$y$的面上的剪应力构成的力偶为$\sigma_{yx}\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z$，方向相反。平衡要求两者相等，所以$\sigma_{xy} = \sigma_{yx}$，其余两对依此类推。体积因子在等式两边约去，因此结论对一点成立，与单元大小无关。

再证第二个结论。实对称矩阵的特征值都是实数，特征向量相互正交。二次型$\mathbf{n}\cdot\boldsymbol{\sigma}\mathbf{n}$在单位球面上必取得最大值；在最大值处，应力矢量一定平行于$\mathbf{n}$，否则把$\mathbf{n}$向应力矢量的切向分量转一点，正应力分量还会增大。这样得到的特征向量就是一个**主方向**。把$\boldsymbol{\sigma}$限制在与之垂直的平面上，得到一个$2\times2$的对称映射，它还有两个相互正交的特征向量。三个特征值就是**主应力**$\sigma_1 \geq \sigma_2 \geq \sigma_3$；在这组基下张量是对角的，所有剪应力都为零。
:::

::: definition 主应力、平均应力与偏应力 {#def-principal}
**平均应力**（按地质学以压为正的符号约定，也就是压力）为
$$
\sigma_m = \tfrac13(\sigma_1 + \sigma_2 + \sigma_3),
$$
**偏应力**为$\mathbf{s} = \boldsymbol{\sigma} - \sigma_m\mathbf{I}$，**差应力**为$\Delta\sigma = \sigma_1 - \sigma_3$。这两部分的作用截然不同：平均应力改变岩石的体积、使裂隙闭合；偏应力改变岩石的形状，只有它能引起屈服或断裂。偏应力的第二不变量
$$
J_2 = \tfrac12 s_{ij}s_{ij} = \tfrac16\left[(\sigma_1-\sigma_2)^2 + (\sigma_2-\sigma_3)^2 + (\sigma_3-\sigma_1)^2\right]
$$
是流动律中衡量偏应力大小的标量，$\sqrt{J_2}$与八面体剪应力成正比。
:::

::: example 平原之下地壳中的应力 {#ex-lithostatic}
设地壳密度$\rho = 2700\ \mathrm{kg\,m^{-3}}$。求5 km和30 km深处的竖直应力，并说明若该地区不受构造载荷，水平应力应为多少。
::: solution
竖直应力就是上覆岩层的重量：
$$
\sigma_v = \rho g z = 2700\times9.81\times5000 = 1.32\times10^{8}\ \mathrm{Pa} = 132\ \mathrm{MPa},
$$
30 km处为$795\ \mathrm{MPa}$。有几个数值值得记住：地壳岩石的$\rho g = 26.5\ \mathrm{MPa\,km^{-1}}$，橄榄岩为$32\ \mathrm{MPa\,km^{-1}}$；又$100\ \mathrm{MPa} = 1\ \mathrm{kbar}$，所以每千米地壳岩柱的重量约为$0.27\ \mathrm{kbar}$。

即使没有地形和构造载荷，水平应力也不必等于竖直应力。岩石与周围地壳的弹性约束给出
$$
\sigma_H = \frac{\nu}{1-\nu}\,\sigma_v = 0.39\,\sigma_v
$$
（泊松比$\nu = 0.28$），所以5 km处$\sigma_H \approx 50\ \mathrm{MPa}$。实际的上地壳中，由于构造挤压，水平应力几乎总是比这个值大，而且常常大于竖直应力。$\sigma_1$、$\sigma_2$、$\sigma_3$的三种可能排序，就是下文安德森理论的内容。
:::
:::

## 莫尔圆

::: theorem 莫尔作图 {#thm-mohr}
二维应力状态的主应力为$\sigma_1$和$\sigma_3$。某平面的法线与$\sigma_1$方向夹角为$\theta$，则该面上的正应力和剪应力为
$$
\sigma_n = \frac{\sigma_1+\sigma_3}{2} + \frac{\sigma_1-\sigma_3}{2}\cos 2\theta,
\qquad
\tau = \frac{\sigma_1-\sigma_3}{2}\sin 2\theta .
$$
$\theta$变化时，点$(\sigma_n, \tau)$落在一个**圆**上，圆心为$((\sigma_1+\sigma_3)/2,\,0)$，半径为$(\sigma_1-\sigma_3)/2$；圆上的角度是实际角度的两倍。
:::

::: proof
把应力矢量分解到该平面上。主应力$\sigma_1$和$\sigma_3$作用在相互垂直的两个面上；在主应力坐标系中，所论平面的法线为$\mathbf{n} = (\cos\theta, \sin\theta)$，于是应力矢量为$\mathbf{T} = (\sigma_1\cos\theta, \sigma_3\sin\theta)$。它的法向分量是$\sigma_n = \mathbf{T}\cdot\mathbf{n} = \sigma_1\cos^2\theta + \sigma_3\sin^2\theta$，切向分量是$\tau = |\mathbf{T} - \sigma_n\mathbf{n}| = (\sigma_1-\sigma_3)\sin\theta\cos\theta$。利用倍角公式$\cos^2\theta = (1+\cos2\theta)/2$、$\sin^2\theta = (1-\cos2\theta)/2$和$\sin\theta\cos\theta = \tfrac12\sin2\theta$，即得上面两式。记$\bar\sigma = (\sigma_1+\sigma_3)/2$、$R = (\sigma_1-\sigma_3)/2$，消去$\theta$得$(\sigma_n - \bar\sigma)^2 + \tau^2 = R^2$，这正是圆的方程。
:::

::: example 最大剪应力 {#ex-maxshear}
岩石在$\sigma_1 = 200\ \mathrm{MPa}$、$\sigma_3 = 60\ \mathrm{MPa}$下变形。求最大剪应力及其所在的面，以及该面上的正应力。
::: solution
莫尔圆的圆心为$(200+60)/2 = 130\ \mathrm{MPa}$，半径为$(200-60)/2 = 70\ \mathrm{MPa}$。最大剪应力等于半径，$\tau_{\max} = 70\ \mathrm{MPa}$，作用在与$\sigma_1$成$\theta = 45^\circ$的面上，该面上的正应力等于圆心值$130\ \mathrm{MPa}$。

由此得到两个对断层作用很重要的推论。第一，最大剪应力只由**差应力**决定，与平均应力无关：两个主应力同时加100 MPa的压力，莫尔圆向右平移而大小不变，任何面上的剪应力都不变。第二，最大剪应力面上的正应力却会改变；而摩擦力与正应力成正比，所以最大剪应力面**并不是**最先破裂的面。正是这一点，使断层不在与$\sigma_1$成$45^\circ$的方向上形成。
:::
:::

::: widget parametric
fx: 130 + 70*cos(t)
fy: 70*sin(t)
t: 0, 2pi
x: 40, 220
y: -80, 80
equal: true
caption: [[#ex-maxshear]]中应力状态的莫尔圆，$\sigma_1 = 200\ \mathrm{MPa}$，$\sigma_3 = 60\ \mathrm{MPa}$。横轴右端的点代表$\sigma_1$作用的面（剪应力为零），左端代表$\sigma_3$作用的面，圆的顶点代表最大剪应力面：剪应力$70\ \mathrm{MPa}$，正应力$130\ \mathrm{MPa}$。读角度时要减半：在圆上转过$2\theta$，相当于岩石中的平面转过$\theta$。这就是公式中出现$2\theta$的原因，也是与$\sigma_1$成$30^\circ$的断层在圆上位于$60^\circ$处的原因。
:::

## 破裂：莫尔-库仑准则与拜尔利定律

::: definition 莫尔-库仑破裂准则 {#def-mohrcoulomb}
当某个面上的剪应力达到
$$
\tau = \tau_0 + \mu\,\sigma_n = \tau_0 + \sigma_n\tan\varphi
$$
时，岩石发生剪切破裂。式中$\tau_0$是**内聚力**，$\varphi$是**内摩擦角**。在莫尔图上，这一准则是一条过点$(\,-\tau_0/\tan\varphi,\,0)$、与横轴成$\varphi$角的直线，莫尔圆一旦与它相切，破裂就开始。破裂面的方位可由几何关系得出：断层与$\sigma_1$方向的夹角为
$$
\theta = 45^\circ - \frac{\varphi}{2},
$$
因此两条共轭断层的夹角为$2\theta = 90^\circ - \varphi$。
:::

::: example 断层的角度 {#ex-fault-angle}
无内聚力的岩石$\mu = \tan\varphi = 0.68$。它沿与$\sigma_1$成多大角度的面破裂？破裂时$\sigma_1/\sigma_3$是多少？
::: solution
$\varphi = \arctan 0.68 = 34.2^\circ$，所以
$$
\theta = 45^\circ - 17.1^\circ = 27.9^\circ ,
$$
共轭断层夹角为$56^\circ$，从另一侧量则为$124^\circ$。应力比由与破裂线相切的圆求出：
$$
\frac{\sigma_1}{\sigma_3} = \frac{1+\sin\varphi}{1-\sin\varphi} = \frac{1+0.562}{1-0.562} = 3.57 .
$$
这两个数是断层分析的常备工具。野外观察到的断层与$\sigma_1$成$25$–$30^\circ$，共轭断层组夹角约$60^\circ$，这直接证实了$\mu \approx 0.6$–$0.7$。应力比则表明，在无内聚力的地壳中，最大主应力达到最小主应力的三倍半时才形成断层，这对应力场的可能取值是很强的约束。

拜尔利对大量岩石测得的普适摩擦定律为
$$
\tau = 50 + 0.6\,\sigma_n\ \mathrm{MPa} \quad (\sigma_n > 200\ \mathrm{MPa}), \qquad \tau = 0.85\,\sigma_n \quad (\sigma_n < 200\ \mathrm{MPa}),
$$
它几乎处处适用，这正是断层力学能够成立的原因：地壳的摩擦系数在百分之二十以内到处都一样。
:::
:::

::: definition 有效应力 {#def-effective-stress}
孔隙流体承担了一部分法向载荷，所以使裂隙闭合、控制摩擦的是**有效正应力**
$$
\sigma_n^{\mathrm{eff}} = \sigma_n - P_p ,
$$
其中$P_p$为孔隙流体压力。破裂条件变为$\tau = \tau_0 + \mu(\sigma_n - P_p)$。孔隙压力升高$\Delta P$，莫尔圆就向左平移$\Delta P$而半径不变；也就是说，外加应力完全不变，岩石也可能破裂。
:::

::: example 流体压力能否使断层复活？ {#ex-overpressure}
5 km深处的一条逆冲断层，$\sigma_1 = \sigma_H = 240\ \mathrm{MPa}$，$\sigma_3 = \sigma_v = 132\ \mathrm{MPa}$，无内聚力，$\mu = 0.75$。在静水孔隙压力下它是否稳定？多大的孔隙压力会使它重新活动？
::: solution
摩擦角$\varphi = \arctan 0.75 = 36.9^\circ$，$\sin\varphi = 0.600$，临界有效应力比为
$$
\left(\frac{\sigma_1'}{\sigma_3'}\right)_\text{临界} = \frac{1.600}{0.400} = 4.00 .
$$
5 km处的静水压力为$\rho_w g z = 1000\times9.81\times5000 = 49\ \mathrm{MPa}$，于是$\sigma_1' = 191$，$\sigma_3' = 83\ \mathrm{MPa}$，比值为$2.30$，远低于4.00，所以断层是**锁定**的。

要使断层复活，需要两个主应力减去同一个$P_p$后满足$\sigma_1' = 4.00\,\sigma_3'$：
$$
240 - P_p = 4.00\,(132 - P_p)
\quad\Longrightarrow\quad
240 - P_p = 528 - 4.00P_p
\quad\Longrightarrow\quad
3.00P_p = 288
\quad\Longrightarrow\quad
P_p = 96\ \mathrm{MPa}.
$$
这相当于岩石静压力的$96/132 = 0.73$，接近静水压力的两倍，地质学家记作$\lambda = 0.73$。对逆冲带来说，重要的结论是：处于挤压状态、埋深中等的地壳**稳定锁定，除非流体超压**。因此，大型逆冲地震的复发由每次地震后孔隙压力恢复的快慢控制，而不是由板块汇聚的快慢控制。把这套算法倒过来，就能解释为什么钻井、注水乃至储层排液都能使断层重新活动，而构造应力丝毫未变。
:::
:::

::: warning 岩石圈的强度远低于摩擦定律的预测
在竖直应力等于上覆岩层重量的地壳中对拜尔利定律积分，可以预测：支撑山脉或挠曲隆起的差应力在冷的地壳中应达到几百兆帕，在岩石圈地幔中应达到几千兆帕。观测却不支持这一点。由海沟处板块弯曲测得的大洋岩石圈有效弹性厚度，比这样的强度剖面所预测的要小；驱动板块的力，即洋脊推力和板片拉力，每单位长度板块边界只有几个$10^{12}\ \mathrm{N\,m^{-1}}$，平均到100 km厚的板块上，差应力约为$10$–$50\ \mathrm{MPa}$；圣安德烈斯断层上方没有摩擦生热造成的热流异常，这把断层上的平均剪应力限制在约$20\ \mathrm{MPa}$以下。这一矛盾称为“岩石圈强度悖论”。经得起检验的解释是：地壳比在洁净实验室样品上测得的拜尔利定律所示的要弱，原因是流体超压，以及成熟断层上的层状硅酸盐和滑石；地幔则在远低于其干摩擦强度的应力下以幂律蠕变变形。对构造地质学家而言，实际的推论是：由显微构造估算出几十兆帕的应力，并不说明方法失败，这恰恰是正确答案。
:::

::: quiz
一块岩石的$\sigma_1 = 300\ \mathrm{MPa}$，$\sigma_3 = 100\ \mathrm{MPa}$。随后两个主应力都增加200 MPa。岩石发生断裂的倾向如何变化？
- [ ] 更容易断裂，因为应力更大了。
- [x] 更不容易断裂，因为正应力升高使摩擦强度增大，而剪应力不变。
- [ ] 没有变化，因为只有差应力起作用。
- [ ] 更容易断裂，因为平均应力把莫尔圆推向右方。
::: solution
两个主应力加上同一个量，莫尔圆向右平移而半径不变，所以任何面上的剪应力都不变。但破裂包络线随正应力升高，莫尔圆离它更远，岩石因而**更加稳定**。这就是为什么地壳深部的岩石比浅部更难断裂，为什么同样的差应力能使浅部岩石破裂而不能使深部岩石破裂，也是为什么莫尔圆必须和破裂线画在一起看，不能单独看。
:::
:::

## 安德森断层理论

::: definition 断层作用类型 {#def-anderson}
假设主应力分别为竖直和水平方向；在地面平坦、地表没有剪切力作用的地方，这在一级近似下成立。于是主应力的三种可能排序对应三种断层样式。**应力比**
$$
R = \frac{\sigma_2 - \sigma_3}{\sigma_1 - \sigma_3}
$$
表示$\sigma_2$在另两个主应力之间所处的位置。

| 应力状态 | 排序 | $\sigma_1$方向 | 断层类型 | $R$ |
|---|---|---|---|---|
| 正断层型 | $\sigma_v > \sigma_H > \sigma_h$ | 竖直 | 正断层，倾角$\sim$60° | 0–1 |
| 走滑型 | $\sigma_H > \sigma_v > \sigma_h$ | 水平，$\sigma_2$竖直 | 走滑断层 | 0–1 |
| 逆冲型 | $\sigma_H > \sigma_h > \sigma_v$ | 水平 | 逆冲断层，倾角$\sim$30° | 0–1 |
:::

::: example 这条断层是怎样形成的？ {#ex-regime}
一条断层倾角$62^\circ$，擦痕沿倾向下倾，侧伏角$8^\circ$。区域应力场为$\sigma_v = 90\ \mathrm{MPa}$，$\sigma_H = 130\ \mathrm{MPa}$，$\sigma_h = 45\ \mathrm{MPa}$。判断断层类型，并预测其走向与$\sigma_H$的关系。
::: solution
排序为$\sigma_H > \sigma_v > \sigma_h$，所以$\sigma_1$水平，$\sigma_2$竖直，属于**走滑**应力状态。在倾角$62^\circ$的面上，擦痕侧伏角只有$8^\circ$，与以水平滑动为主相符。

在这个应力场中新形成的断层包含$\sigma_2$，而$\sigma_2$是竖直的，所以新断层应当直立（这条断层倾角$62^\circ$，说明它可能是利用了一个先存面，或者$\sigma_2$并不严格竖直）；断层的走向就是面内的水平线。这条线与$\sigma_1$成$28^\circ$的破裂角，所以**走向与$\sigma_H$方向相差$28^\circ$**。共轭的一组断层向另一侧偏$28^\circ$，两组走向夹角为$56^\circ$，其锐角平分线就是$\sigma_H$方向。这是从断层群恢复古应力方向的标准方法，也是为什么擦痕资料要先归纳成直二面角图再作解释。

取$\sigma_1 = 130$、$\sigma_2 = 90$、$\sigma_3 = 45\ \mathrm{MPa}$，应力比为
$$
R = \frac{\sigma_2-\sigma_3}{\sigma_1-\sigma_3} = \frac{90-45}{130-45} = 0.53 .
$$
$R$取中间值，说明$\sigma_2$与$\sigma_1$、$\sigma_3$都相差较远，所以滑动近乎纯走滑，断层方位也集中。也正因为如此，应力反演在$R$取中间值时约束最好；而当$R$接近0或1时，有两个主应力几乎相等，它们的方向无法区分，反演就不稳定。
:::
:::

::: widget plot
f: (1+sin(x*pi/180))/(1-sin(x*pi/180))
x: 15, 45
y: 1, 10
hlines: 3.5
vlines: 34
labels: \text{破裂应力比}
caption: 摩擦破裂所需的应力比$\sigma_1/\sigma_3$随内摩擦角$\varphi$的变化。这一关系是强烈非线性的：取拜尔利值$\varphi \approx 34^\circ$，地壳在应力比约3.5时破裂；而富含滑石的断层泥和超压的蒙皂石所给出的摩擦角只有$15^\circ$，所需应力比降到2以下。这条曲线说明了地壳弱断层模型为什么重要：摩擦角减半，推动断层所需的应力并不是减半，而是应力比下降近一半，绝对值下降得更多。
:::

::: history
力学的起点是库仑（Charles-Augustin de Coulomb）1773年关于土体对挡土墙推力的论文，除了记号之外，其中已经包含了破裂准则；另一个起点是莫尔（Christian Otto Mohr）1882年的图解法，它把同样的代数变成了每个构造地质学家都会徒手画的圆。把这套力学引入地质学的是安德森（Ernest Martin Anderson）：他1905年发表在《爱丁堡地质学会会刊》（Transactions of the Edinburgh Geological Society）上的断层动力学论文，从“有一个主应力是竖直的”这一假设出发，推出正断层、逆断层和走滑断层记录了三种不同的应力场，并预测了每种断层的几何形态。这番推理完成于第一次世界大战之前，至今无需修改。美国的Walter Bucher、德国的Hans Cloos，尤其是英国的杰弗里斯（Harold Jeffreys），使应力分析成为一门正经学问；杰弗里斯的《地球》（The Earth）确立了把地球当作力学问题处理的标准。更早，海姆（Albert Heim）在1878年的《造山机制》（Mechanismus der Gebirgsbildung）中已尝试对阿尔卑斯的褶皱作力学分析。实验基础奠定于20世纪五六十年代：堪培拉Paterson、洛杉矶Griggs、休斯敦壳牌公司Handin和Heard的三轴实验机，加上拜尔利1967—1978年的摩擦实验，得出了摩擦定律以及橄榄石和石英岩的流动律，使流变学走向定量。哈伯特（King Hubbert）与William Rubey在1959年发表的见解，即控制破裂的是孔隙压力而非总应力，是在解释巨大的逆冲岩席如何能在远低于岩石强度的应力下移动时得出的。它是本章中实际影响最大的一个思想，石油圈闭、注入盐水和诱发地震的力学都以它为基础。
:::

## 后续内容

应力的结果是应变，见下一章[[structural-geology/strain]]；联系两者的流变性质见[[structural-geology/rheology]]；随之而来的几何形态是断层和褶皱，见[[structural-geology/fractures-faults]]和[[structural-geology/folds]]；驱动它们的应力则由[[geophysics/flexure]]和[[geophysics/heat-flow]]中的过程产生。

::: summary
- 应力是从面的方位到应力矢量的线性映射；它是对称张量，有六个独立分量和三个相互正交的主方向。
- 只有应力的偏量部分能引起屈服；平均应力改变体积，并通过摩擦改变强度。
- 莫尔圆包含了二维应力状态的全部信息，实际角度在圆上加倍；最大剪应力等于差应力的一半。
- 摩擦破裂遵循$\tau = \tau_0 + \mu\sigma_n$，断层与$\sigma_1$约成$30^\circ$，破裂应力比约为3.5。
- 孔隙压力从正应力中扣除，所以外加应力不变也能使断层滑动。
- 竖直和水平主应力的三种排序分别对应正断层、走滑断层和逆冲断层（安德森理论）。
- 实测的岩石圈强度远低于在干燥地壳上积分拜尔利定律所得的值，构造地质学按较低的值工作。
:::

## 习题

::: exercise 单位 {level=1 check="27"}
取$\rho = 2700\ \mathrm{kg\,m^{-3}}$，岩石静压力梯度是多少$\mathrm{MPa\,km^{-1}}$？
::: solution
$\rho g = 2700\times9.81 = 2.65\times10^{4}\ \mathrm{kN\,m^{-3}}$，即每千米$26.5\ \mathrm{MPa}$，约为$27$。由$1\ \mathrm{kbar} = 100\ \mathrm{MPa}$，这相当于$0.27\ \mathrm{kbar\,km^{-1}}$。所以经验法则“每4 km增加1 kbar”在地壳中准确到百分之十以内，在地幔中则应取“每3 km增加1 kbar”。
:::
:::

::: exercise 独立分量 {level=1 check="6"}
应力张量有几个独立分量？为什么？
::: solution
六个。角动量平衡要求应力张量对称，这把九个分量减为六个：三个正应力和三个独立的剪应力。
:::
:::

::: exercise 莫尔圆 {level=1 check="80"}
$\sigma_1 = 250\ \mathrm{MPa}$，$\sigma_3 = 90\ \mathrm{MPa}$，最大剪应力是多少？
::: solution
$\tau_{\max} = (250-90)/2 = 80\ \mathrm{MPa}$，作用在与$\sigma_1$成$45^\circ$的面上，该面上的正应力为$(250+90)/2 = 170\ \mathrm{MPa}$。
:::
:::

::: exercise 断层角 {level=1 check="30"}
岩石的摩擦角为$30^\circ$，它沿与$\sigma_1$成多大角度的面破裂？
::: solution
$\theta = 45^\circ - \varphi/2 = 45^\circ - 15^\circ = 30^\circ$。于是共轭断层的夹角为$60^\circ$和$120^\circ$，$\sigma_1$方向平分锐角。
:::
:::

::: exercise 应力比 {level=2 check="2.8"}
摩擦角为$28^\circ$时，破裂时的$\sigma_1/\sigma_3$是多少？
::: solution
$(1+\sin28^\circ)/(1-\sin28^\circ) = (1+0.469)/(1-0.469) = 1.469/0.531 = 2.77$，约为$2.8$。摩擦角$28^\circ$对应$\mu = 0.53$，处在拜尔利范围的低端；所需应力比明显低于$\varphi = 34^\circ$时的3.5。
:::
:::

::: exercise 应力状态 {level=2}
3 km深处实测水平应力为$\sigma_H = 85\ \mathrm{MPa}$、$\sigma_h = 60\ \mathrm{MPa}$，竖直应力为$81\ \mathrm{MPa}$。判断断层作用类型并计算$R$。
::: solution
排序为$\sigma_H > \sigma_v > \sigma_h$，所以$\sigma_1$水平，$\sigma_2$竖直，属于**走滑**型。$R = (81-60)/(85-60) = 21/25 = 0.84$。$R$接近1表示$\sigma_2$与$\sigma_1$相近，断层群的方位约束较差，应力反演也不稳定。这在走滑地区是常见而又容易被忽视的问题，也是应力反演既需要断层方位、又需要滑动方向的原因。
:::
:::

::: exercise 孔隙压力 {level=2 check="19"}
10 km深处的一条正断层，$\sigma_v = 270\ \mathrm{MPa}$，$\sigma_H = 90\ \mathrm{MPa}$。$\varphi = 34^\circ$时，多大的孔隙压力会使有效应力比达到破裂值？答案以MPa表示。
::: solution
破裂要求$\sigma_v' / \sigma_H' = 3.54$：
$$
270 - P_p = 3.54(90 - P_p)
\quad\Longrightarrow\quad
270 - P_p = 319 - 3.54P_p
\quad\Longrightarrow\quad
2.54P_p = 49
\quad\Longrightarrow\quad
P_p = 19\ \mathrm{MPa}.
$$
10 km处的静水压力约为$98\ \mathrm{MPa}$，所以在任何现实的流体压力下，这条断层都早已越过破裂条件，假设的应力场与摩擦平衡的地壳不相容。这道题很好地说明了摩擦对应力的约束：在上地壳中，差应力大致不能超过最小主应力的三倍，违背这一点的应力场一定有错。把论证反过来，就得到正断层区最大水平应力的上限，钻孔周围的应力正是这样由井壁崩落来约束的。
:::
:::

::: exercise 偏应力 {level=2 check="57"}
$\sigma_1 = 200$，$\sigma_2 = 140$，$\sigma_3 = 60\ \mathrm{MPa}$，计算八面体剪应力$\tau_\text{oct} = \tfrac13\sqrt{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}$。
::: solution
三个差值为$60$、$80$、$140$；平方和为$3600 + 6400 + 19600 = 29600$，开方得$172$，所以$\tau_\text{oct} = 172/3 = 57\ \mathrm{MPa}$。平均应力为$(200+140+60)/3 = 133\ \mathrm{MPa}$；最大剪应力为$(200-60)/2 = 70\ \mathrm{MPa}$，是另一个更大的量：八面体剪应力是在八个方位相同的面上分解得到的，总是较小。矿物的流动律用$\sqrt{J_2} = \tfrac{1}{\sqrt2}\sqrt{s_{ij}s_{ij}}$表示，对这个应力状态它等于$70\ \mathrm{MPa}$。
:::
:::

::: exercise 地形应力 {level=2 check="79"}
取$\rho = 2700\ \mathrm{kg\,m^{-3}}$，高3 km的高原之下的水平应力比相邻平原高多少？
::: solution
载荷为$\rho g h = 2700\times9.81\times3000 = 7.9\times10^{7}\ \mathrm{Pa} = 79\ \mathrm{MPa}$。这与一千米地壳的全部摩擦强度相当，所以山脉以大型逆冲断层系为界，高原之下地壳中的水平应力也主要由地形而非板块运动决定。这也说明，[[geophysics/gravity-isostasy]]中的均衡论证与本章的应力论证其实是同一个论证，只是作用在不同的体积上。
:::
:::

::: exercise 共轭断层 {level=3}
一套灰岩中有两组直立的走滑断层，走向分别为$020^\circ$和$070^\circ$，擦痕近水平。假定两者为共轭断层，求$\sigma_H$的走向，说明为什么仅凭几何形态答案并不唯一，以及怎样才能确定。
::: solution
对共轭断层而言，$\sigma_1$平分两断层面之间的一个夹角，$\sigma_3$平分另一个夹角。两组走向夹角为$50^\circ$，所以两条平分线的走向为$045^\circ$和$135^\circ$。断层直立、滑动水平，所以$\sigma_2$竖直，$\sigma_1 = \sigma_H$和$\sigma_3 = \sigma_h$都是水平的；$\sigma_H$的走向为$045^\circ$或$135^\circ$，$\sigma_h$与之垂直，取另一个。按库仑准则，$\sigma_1$位于锐角平分线上，因此$045^\circ$的可能性更大。

这是一个经典的多解问题：仅凭两组面无法判断哪条平分线是$\sigma_1$、哪条是$\sigma_3$，因为两种选择给出同一对面；而且对于重新活动的先存破裂或摩擦很低的岩石，锐角平分线法则并不成立。解决办法是看**每组断层的滑动方向**：若$\sigma_1$为$045^\circ$，$020^\circ$组必为右行、$070^\circ$组必为左行；若$\sigma_1$为$135^\circ$，滑动方向正好相反。实际工作中还可以借助独立的伸展方向约束：同裂谷沉积中心的延伸方向、核杂岩中的拉伸线理、岩墙群的走向，或者经探槽确定了运动方向的第四纪断层的方位。
:::
:::

::: exercise 断层做了多少功 {level=3}
一条正断层的破裂面积为$700\ \mathrm{km^2}$，滑动$1\ \mathrm{m}$。断层上的有效正应力为$100\ \mathrm{MPa}$，$\mu = 0.6$。求克服摩擦所做的功，并与这次破裂所对应的6.8级地震辐射的地震波能量作比较。
::: solution
断层承受的剪应力为$\tau = 0.6\times100 = 60\ \mathrm{MPa}$，所以摩擦功为
$$
W = \tau\, A\, d = 6\times10^{7}\times7\times10^{8}\times1 = 4\times10^{16}\ \mathrm{J}.
$$
6.8级地震辐射约$10^{15}\ \mathrm{J}$，少了四十倍。这一差别既不是错误，也不是谜：断层上的绝对剪应力很大，几乎全部消耗在生热和围岩的准静态变形上，能够以地震波辐射出去的只有**应力降**，即断层上剪应力的变化，通常为1–10 MPa。取$\Delta\tau = 3\ \mathrm{MPa}$，释放的应变能为
$$
E \approx \frac{\Delta\tau\, A\, d}{2} = \frac{3\times10^{6}\times7\times10^{8}\times1}{2} = 1\times10^{15}\ \mathrm{J},
$$
与观测到的$10^{15}\ \mathrm{J}$相当：应力降所释放的能量大部分被辐射出去，但**地震效率**，即辐射能占总功的比例，只有$10^{15}/4\times10^{16}$，百分之几。其余的功用于加热断层带（所以有些断层岩记录了数秒内几百度的升温），以及滑动面的破裂能。

这里的构造地质学教训支配着本学科的每一次应力估算：断层记录的是它承受过的绝对剪应力，量级为几十兆帕；地震记录的则是剪应力的变化，量级为一兆帕。两者相差一个数量级，不能互换。
:::
:::
