在[[similarity-circles-vectors/geometric-proof]]中，我们用相似三角形证明了三角形中位线定理：要找出合适的三角形，检查两个比和一个角，再用对应角的论证得到平行线。用向量证明同一条定理只需要三行，而且平行关系和因数$\tfrac12$由同一个等式一起给出。

这就是**向量几何**的威力。给图中的两个向量命名，用它们表示其余一切，几何事实就变成了代数：“平行”意味着“是……的数乘”，“在同一条直线上”意味着“是……的数乘，并且有公共点”，而“两条直线的交点”意味着“解两个简单的方程”。这一课用各种常见类型的考试题说明怎样做。

## 沿路线表示向量

一切都建立在[[similarity-circles-vectors/vectors]]中的两个事实之上：三角形法则$\overrightarrow{PQ} + \overrightarrow{QR} = \overrightarrow{PR}$，以及平行且相等的箭头是相等的向量。要求两点之间的向量，沿已知的箭头任选一条路线，把它们加起来，倒着走的箭头前面加负号。

::: example 用向量证明三角形中位线定理 {#ex-midpoint}
$OAB$是三角形，$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$M$是$OA$的中点，$N$是$OB$的中点。证明$MN$平行于$AB$并且等于它的一半。
::: solution
$\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}$。

$\overrightarrow{OM} = \tfrac12\mathbf{a}$，$\overrightarrow{ON} = \tfrac12\mathbf{b}$，所以

$$
\overrightarrow{MN} = \overrightarrow{MO} + \overrightarrow{ON} = -\tfrac12\mathbf{a} + \tfrac12\mathbf{b} = \tfrac12(\mathbf{b} - \mathbf{a}) = \tfrac12\overrightarrow{AB}.
$$

$\overrightarrow{MN}$是$\overrightarrow{AB}$的数乘，所以$MN \parallel AB$；倍数是$\tfrac12$，所以$MN = \tfrac12 AB$。
:::
:::

::: example 正六边形 {#ex-hexagon}
$ABCDEF$是中心为$O$的正六边形。$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。用$\mathbf{a}$和$\mathbf{b}$表示$\overrightarrow{AB}$、$\overrightarrow{OC}$、$\overrightarrow{AD}$和$\overrightarrow{AC}$。
::: solution
从$O$到六个顶点的线段把正六边形分成六个等边三角形，所以六边形的每条边都与$OA$等长，并且每条边都与经过$O$的某条线平行。

- $\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = \mathbf{b} - \mathbf{a}$。
- $OABC$是由两个等边三角形组成的菱形，所以$\overrightarrow{OC} = \overrightarrow{AB} = \mathbf{b} - \mathbf{a}$。
- $D$与$A$关于中心相对，所以$\overrightarrow{OD} = -\mathbf{a}$，$\overrightarrow{AD} = \overrightarrow{AO} + \overrightarrow{OD} = -2\mathbf{a}$。
- $\overrightarrow{AC} = \overrightarrow{AO} + \overrightarrow{OC} = -\mathbf{a} + \mathbf{b} - \mathbf{a} = \mathbf{b} - 2\mathbf{a}$。
:::
:::

::: widget polygon
sides: 6
size: 3
diagonals: true
caption: 画出所有对角线的正六边形。三条最长的对角线相交于中心，把六边形分成六个等边三角形。找出[[#ex-hexagon]]中的箭头：六边形的每条边都平行于某条长对角线，所以只需要两个向量$\mathbf{a}$和$\mathbf{b}$就能把它们全部表示出来。
:::

## 按比分线段

::: definition 按比分线段 {#def-divide}
如果线段$AB$上的点$P$满足$AP : PB = m : n$，就说$P$**把$AB$分成$m : n$**。这时$\overrightarrow{AP} = \dfrac{m}{m + n}\,\overrightarrow{AB}$：点$P$位于从$A$到$B$的$\dfrac{m}{m + n}$处。
:::

::: theorem 定比分点公式 {#thm-section}
如果$A$和$B$的位置向量分别是$\mathbf{a}$和$\mathbf{b}$，$P$把$AB$分成$m : n$，那么

$$
\mathbf{p} = \frac{n\,\mathbf{a} + m\,\mathbf{b}}{m + n}.
$$ {#eq-section}

特别地，$AB$中点的位置向量是$\tfrac12(\mathbf{a} + \mathbf{b})$。
:::

::: proof
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$，$P$位于它的$\dfrac{m}{m + n}$处，所以

$$
\mathbf{p} = \mathbf{a} + \frac{m}{m + n}(\mathbf{b} - \mathbf{a}) = \frac{(m + n)\mathbf{a} - m\mathbf{a} + m\mathbf{b}}{m + n} = \frac{n\,\mathbf{a} + m\,\mathbf{b}}{m + n}.
$$

取$m = n = 1$就得到中点。
:::

注意权重是“交叉”的：比中靠近$B$的数$n$与$\mathbf{a}$相配。这是有道理的：如果$P$离$A$很近（$m$很小），$\mathbf{a}$的权重就必须很大。想象一个跷跷板，$A$处放质量$n$，$B$处放质量$m$：它在满足$AP : PB = m : n$的点$P$处平衡，平衡点靠近较重的一端。[[#eq-section]]中的两个权重之和总是$1$，这可以快速检验任何答案：在$\tfrac14\mathbf{a} + \tfrac34\mathbf{b}$中，$\tfrac14 + \tfrac34 = 1$。如果$\mathbf{a}$和$\mathbf{b}$的系数之和不是$1$，这个点就不在直线$AB$上。

::: example 四分之三处的点 {#ex-ratio}
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$P$在$AB$上，$AP : PB = 3 : 1$。求$\overrightarrow{OP}$。
::: solution
$P$位于从$A$到$B$的$\tfrac34$处，所以

$$
\overrightarrow{OP} = \mathbf{a} + \tfrac34(\mathbf{b} - \mathbf{a}) = \tfrac14\mathbf{a} + \tfrac34\mathbf{b}.
$$

定比分点公式给出同样的结果：$\dfrac{1 \cdot \mathbf{a} + 3\,\mathbf{b}}{4}$。
:::
:::

::: widget parametric
fx: p + t*(r - p)
fy: q + t*(s - q)
t: -0.5, 1.5
x: -6, 6
y: -6, 6
sliders: p=-3:-5:5:1; q=-2:-5:5:1; r=4:-5:5:1; s=3:-5:5:1
caption: 位置向量为$\mathbf{a} + t(\mathbf{b} - \mathbf{a})$的点，其中$A = (p, q)$，$B = (r, s)$。改变$t$：$t = 0$时点在$A$，$t = 1$时在$B$，$t = \tfrac12$时在中点，$t = \tfrac34$时它把$AB$分成$3 : 1$。$t$小于$0$或大于$1$时，点在直线上$A$以外或$B$以外。
:::

::: quiz
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$P$在$AB$上，$AP : PB = 1 : 4$。$\overrightarrow{OP}$是什么？
- [ ] $\tfrac15\mathbf{a} + \tfrac45\mathbf{b}$
- [x] $\tfrac45\mathbf{a} + \tfrac15\mathbf{b}$
- [ ] $\tfrac14\mathbf{a} + \tfrac34\mathbf{b}$
- [ ] $\mathbf{a} + \tfrac14\mathbf{b}$
::: solution
$P$位于从$A$到$B$的$\tfrac15$处，所以$\overrightarrow{OP} = \mathbf{a} + \tfrac15(\mathbf{b} - \mathbf{a}) = \tfrac45\mathbf{a} + \tfrac15\mathbf{b}$。$P$靠近$A$，所以较大的权重与$\mathbf{a}$相配。
:::
:::

::: warning 是比还是分数？
“$AP : PB = 3 : 1$”表示$P$位于$\tfrac34$处，**而不是**$\tfrac13$处。把比的各部分相加得到分母：一共$3 + 1 = 4$份，$AP$占其中$3$份。画一个$P$靠近$B$的草图，就能发现这个错误。
:::

## 平行线与共线的点

::: definition 共线 {#def-collinear}
如果三个或更多的点都在同一条直线上，就说它们**共线**。
:::

::: theorem 三点共线的判定 {#thm-collinear}
三点$A$、$B$、$C$共线，当且仅当存在数$k$使$\overrightarrow{AB} = k\,\overrightarrow{AC}$（或$\overrightarrow{AB} = k\,\overrightarrow{BC}$，或者两个有公共点的向量之间的任何类似关系）。
:::

::: proof
如果$\overrightarrow{AB} = k\,\overrightarrow{AC}$，那么直线$AB$和$AC$平行（或者一个向量是零向量，这时$A = B$）。有公共点$A$的两条平行线是同一条直线，所以$B$和$C$都在经过$A$、沿这个方向的直线上。

反过来，如果$A$、$B$、$C$在一条直线上并且$A \ne C$，那么从$A$沿$\overrightarrow{AC}$的方向移动它的某个倍数$k$（如果$B$在$A$的另一侧，$k$为负数）就到达$B$，所以$\overrightarrow{AB} = k\,\overrightarrow{AC}$。
:::

::: warning 只有平行还不够
要证明三点共线，只说明两个向量平行是不够的：这两个向量还必须**有公共点**。$\overrightarrow{AB} = 2\overrightarrow{CD}$只说明$AB \parallel CD$；这两条线可能并排平行。$\overrightarrow{AB} = 2\overrightarrow{BC}$有公共点$B$，所以$A$、$B$、$C$共线。结论一定要写完整：“$\overrightarrow{CX}$是$\overrightarrow{CM}$的数乘，并且它们有公共点$C$，所以$C$、$X$、$M$共线。”
:::

::: example 它是梯形吗？ {#ex-trapezium}
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$，其中$\mathbf{a}$和$\mathbf{b}$不平行。$\overrightarrow{OC} = 3\mathbf{b}$，$\overrightarrow{OD} = 3\mathbf{a}$。证明$ABCD$是梯形，并求比$AB : DC$。
::: solution
梯形恰好有一组对边平行。求出沿四条边的向量：

$$
\begin{aligned}
\overrightarrow{AB} &= \mathbf{b} - \mathbf{a}, & \overrightarrow{BC} &= 3\mathbf{b} - \mathbf{b} = 2\mathbf{b}, \\
\overrightarrow{DC} &= 3\mathbf{b} - 3\mathbf{a} = 3(\mathbf{b} - \mathbf{a}), & \overrightarrow{AD} &= 3\mathbf{a} - \mathbf{a} = 2\mathbf{a}.
\end{aligned}
$$

$\overrightarrow{DC} = 3\,\overrightarrow{AB}$，所以$AB \parallel DC$。另一组对边$\overrightarrow{BC} = 2\mathbf{b}$和$\overrightarrow{AD} = 2\mathbf{a}$不平行，因为$\mathbf{a}$和$\mathbf{b}$不平行。所以$ABCD$恰好有一组对边平行：它是梯形。倍数$3$给出$AB : DC = 1 : 3$。

背后的图形是：$C$和$D$是$B$和$A$在以$O$为位似中心、相似比为$3$的位似下的像，所以$DC$平行于$AB$且长度是它的三倍，正如[[similarity-circles-vectors/similarity]]中那样。
:::
:::

::: example 一条直线上的三个点 {#ex-collinear}
$OABC$是平行四边形，$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OC} = \mathbf{c}$。$M$是$AB$的中点，$X$是对角线$OB$上满足$OX : XB = 2 : 1$的点。证明$C$、$X$、$M$共线，并求比$CX : XM$。
::: solution
因为$OABC$是平行四边形，$\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{c}$，$\overrightarrow{OB} = \mathbf{a} + \mathbf{c}$。

$$
\overrightarrow{OM} = \overrightarrow{OA} + \tfrac12\overrightarrow{AB} = \mathbf{a} + \tfrac12\mathbf{c}, \qquad \overrightarrow{OX} = \tfrac23\overrightarrow{OB} = \tfrac23\mathbf{a} + \tfrac23\mathbf{c}.
$$

现在求从$C$出发的两个向量：

$$
\begin{aligned}
\overrightarrow{CM} &= \overrightarrow{OM} - \overrightarrow{OC} = \mathbf{a} - \tfrac12\mathbf{c} = \tfrac12(2\mathbf{a} - \mathbf{c}), \\
\overrightarrow{CX} &= \overrightarrow{OX} - \overrightarrow{OC} = \tfrac23\mathbf{a} - \tfrac13\mathbf{c} = \tfrac13(2\mathbf{a} - \mathbf{c}).
\end{aligned}
$$

所以$\overrightarrow{CX} = \tfrac23\,\overrightarrow{CM}$。这两个向量平行并且有公共点$C$，所以$C$、$X$、$M$共线。$X$位于从$C$到$M$的$\tfrac23$处，所以$CX : XM = 2 : 1$。
:::
:::

::: quiz
$\overrightarrow{PQ} = 3\mathbf{a} - 6\mathbf{b}$，$\overrightarrow{QR} = -\mathbf{a} + 2\mathbf{b}$。可以得出什么结论？
- [x] $P$、$Q$、$R$共线。
- [ ] $PQ$平行于$QR$，但这三点不在一条直线上。
- [ ] $PQ$与$QR$垂直。
- [ ] 不知道$\mathbf{a}$和$\mathbf{b}$，什么也得不出。
::: solution
$\overrightarrow{PQ} = -3\,\overrightarrow{QR}$，所以这两个向量平行，并且有公共点$Q$。因此$P$、$Q$、$R$共线。事实上$\overrightarrow{QR} = -\tfrac13\overrightarrow{PQ}$，所以从$Q$出发，点$R$在朝$P$方向往回三分之一处：它在$P$和$Q$之间。
:::
:::

## 比较系数

最难的题目问两条直线在哪里相交。关键在于：一个向量用两个不平行的向量表示时，表示方法是唯一的。

::: theorem 比较系数（平面向量基本定理） {#thm-coefficients}
设$\mathbf{a}$和$\mathbf{b}$是不平行的非零向量。如果

$$
\lambda\mathbf{a} + \mu\mathbf{b} = \lambda'\mathbf{a} + \mu'\mathbf{b},
$$

那么$\lambda = \lambda'$，$\mu = \mu'$。
:::

::: proof
移项得$(\lambda - \lambda')\mathbf{a} = (\mu' - \mu)\mathbf{b}$。假设$\lambda \ne \lambda'$。那么可以相除：$\mathbf{a} = \dfrac{\mu' - \mu}{\lambda - \lambda'}\,\mathbf{b}$，所以$\mathbf{a}$是$\mathbf{b}$的数乘——或者与它平行，或者（倍数为$0$时）是零向量。两者都被排除了。所以$\lambda = \lambda'$；于是$(\mu' - \mu)\mathbf{b} = \mathbf{0}$，又因为$\mathbf{b} \ne \mathbf{0}$，所以$\mu = \mu'$。
:::

::: intuition 斜的网格
两个不平行的向量$\mathbf{a}$和$\mathbf{b}$在整个平面上画出一张斜的网格，就像被推斜了的方格纸。从$O$出发，沿$\mathbf{a}$走一段，再沿$\mathbf{b}$走一段，可以到达每一个点，这两个数$\lambda$和$\mu$就是它在这张网格上的“坐标”。正如一个点只有一对普通坐标，它也只有一对$(\lambda, \mu)$：[[#thm-coefficients]]说的就是这件事。
:::

求两直线交点的方法：把交点$X$用两种方式表示，分别作为每条直线上的点，在第一条直线上用未知比例$s$，在第二条直线上用$t$。然后比较$\mathbf{a}$和$\mathbf{b}$的系数，解出$s$和$t$。

::: example 两条直线的交点 {#ex-intersect}
$OAB$是三角形，$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$M$是$OB$的中点，$N$是$OA$上满足$ON : NA = 2 : 1$的点。直线$AM$和$BN$相交于$X$。用$\mathbf{a}$和$\mathbf{b}$表示$\overrightarrow{OX}$，并求比$BX : XN$。
::: solution
$\overrightarrow{OM} = \tfrac12\mathbf{b}$，$\overrightarrow{ON} = \tfrac23\mathbf{a}$。

$X$在$AM$上，所以存在数$s$，使

$$
\overrightarrow{OX} = \mathbf{a} + s\left(\tfrac12\mathbf{b} - \mathbf{a}\right) = (1 - s)\,\mathbf{a} + \tfrac{s}{2}\,\mathbf{b}.
$$

$X$也在$BN$上，所以存在数$t$，使

$$
\overrightarrow{OX} = \mathbf{b} + t\left(\tfrac23\mathbf{a} - \mathbf{b}\right) = \tfrac{2t}{3}\,\mathbf{a} + (1 - t)\,\mathbf{b}.
$$

$\mathbf{a}$和$\mathbf{b}$不平行，所以由[[#thm-coefficients]]，系数对应相等：

$$
1 - s = \tfrac{2t}{3} \qquad\text{且}\qquad \tfrac{s}{2} = 1 - t.
$$

第二个式子给出$s = 2 - 2t$；代入第一个式子，$1 - (2 - 2t) = \tfrac{2t}{3}$，所以$2t - 1 = \tfrac{2t}{3}$，$\tfrac{4t}{3} = 1$，$t = \tfrac34$。于是$s = 2 - \tfrac32 = \tfrac12$。

所以$\overrightarrow{OX} = \tfrac12\mathbf{a} + \tfrac14\mathbf{b}$。因为$t = \tfrac34$，$X$位于从$B$到$N$的$\tfrac34$处，$BX : XN = 3 : 1$。（而$s = \tfrac12$说明$X$是$AM$的中点。）
:::
:::

::: example 平行四边形的对角线 {#ex-diagonals}
用向量证明平行四边形的对角线互相平分。
::: solution
设$OABC$是平行四边形，$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OC} = \mathbf{c}$，它们不平行。则$\overrightarrow{OB} = \mathbf{a} + \mathbf{c}$。设对角线$OB$和$AC$相交于$X$。

在$OB$上：$\overrightarrow{OX} = s(\mathbf{a} + \mathbf{c}) = s\,\mathbf{a} + s\,\mathbf{c}$。

在$AC$上：$\overrightarrow{OX} = \mathbf{a} + t(\mathbf{c} - \mathbf{a}) = (1 - t)\,\mathbf{a} + t\,\mathbf{c}$。

比较系数：$s = 1 - t$，$s = t$，所以$s = t = \tfrac12$。因此$X$既是$OB$的中点又是$AC$的中点：对角线互相平分。把它与[[similarity-circles-vectors/geometric-proof]]中用全等的证明比较一下。
:::
:::

::: remark 选择两个基底向量
选择从同一点出发、互不平行的两个向量（通常沿着从一个顶点出发的两条边），用它们表示一切。[[#thm-coefficients]]的方法要求它们不平行：如果$\mathbf{b}$是$\mathbf{a}$的数乘，同一个向量就有许多种表示方法，比较系数会得出错误的答案。
:::

### 向量证明的策略

大多数向量几何的考试题都遵循同样的模式，用同样的五步就能解决。

1. **画图**：画一张大图，把两个已知向量画成从同一点出发的箭头。
2. **转化**：把每个比都化成向量的一部分：“$AP : PB = 2 : 3$”变成$\overrightarrow{AP} = \tfrac25\overrightarrow{AB}$。
3. **选路线**：沿已知的箭头表示所需的每个向量，并化简成$\lambda\mathbf{a} + \mu\mathbf{b}$的形式。
4. **比较**：看一个向量是不是另一个的数乘（平行；有公共点则共线），或者把一个点用两种方式表示并比较系数。
5. **下结论**：用文字写出结论，说明倍数的含义：平行、共线、长度之比。

第4步中因式分解很有帮助：$\tfrac23\mathbf{a} - \tfrac13\mathbf{c} = \tfrac13(2\mathbf{a} - \mathbf{c})$让人一眼看出它是$2\mathbf{a} - \mathbf{c}$的数乘。

::: application 计算机图形学与机器人
定比分点公式$\mathbf{a} + t(\mathbf{b} - \mathbf{a})$在计算机图形学中每秒要用上数百万次，在那里它叫做**线性插值**：要画出从一个位置到另一个位置的平滑动画，程序把物体依次移到$t = 0, 0.01, 0.02, \ldots, 1$对应的位置。机械臂、绘图软件和字体中的曲线，都是把同样的想法反复运用而构建起来的。
:::

::: history
通过位置向量及其组合来研究几何的思想是在19世纪发展起来的。莫比乌斯（August Ferdinand Möbius）在$1827$年提出了“重心演算”，用放在固定点上的权重来描述一个点——这正是定比分点公式背后的思想，在那里$P$是$A$处权重$n$与$B$处权重$m$的平衡点。格拉斯曼（Hermann Grassmann）在$1844$年建立了这类组合的完整代数，这一课的向量方法就是由此发展而来的。
:::

## 后续内容

同样的方法不加改变就适用于三维空间，[[similarity-circles-vectors/vectors-in-3d]]将说明这一点，在那里直线由向量方程$\mathbf{r} = \mathbf{a} + t\mathbf{d}$给出。在力学中，位置、速度和力正是用这些向量技能来处理的（[[mechanics/kinematics]]）；到了大学，比较系数背后的事实发展成**线性无关**的概念，这是线性代数的核心思想之一。

::: summary
- 沿已知箭头组成的路线表示每个向量：把箭头相加，倒着走的箭头前面加负号。
- 如果$P$把$AB$分成$m : n$，那么$\overrightarrow{AP} = \dfrac{m}{m + n}\overrightarrow{AB}$，$\mathbf{p} = \dfrac{n\mathbf{a} + m\mathbf{b}}{m + n}$；中点是$\tfrac12(\mathbf{a} + \mathbf{b})$。
- 当直线的向量互为数乘时，直线**平行**。
- 当连接各点的两个向量互为数乘**并且有公共点**时，这些点**共线**。
- 如果$\mathbf{a}$和$\mathbf{b}$是不平行的非零向量，那么由$\lambda\mathbf{a} + \mu\mathbf{b} = \lambda'\mathbf{a} + \mu'\mathbf{b}$必有$\lambda = \lambda'$，$\mu = \mu'$。
- 求两直线的交点：用未知数$s$和$t$把交点表示成两种形式，比较系数，解方程。
:::

## 习题

::: exercise 三角形中的向量 {level=1}
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$，$M$是$AB$的中点。用$\mathbf{a}$和$\mathbf{b}$表示$\overrightarrow{AB}$、$\overrightarrow{AM}$和$\overrightarrow{OM}$。
::: solution
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$；$\overrightarrow{AM} = \tfrac12(\mathbf{b} - \mathbf{a})$；$\overrightarrow{OM} = \mathbf{a} + \tfrac12(\mathbf{b} - \mathbf{a}) = \tfrac12(\mathbf{a} + \mathbf{b})$。
:::
:::

::: exercise 求倍数 {level=1 check="1.5"}
$\overrightarrow{PQ} = 2\mathbf{a} + 6\mathbf{b}$，$\overrightarrow{RS} = 3\mathbf{a} + 9\mathbf{b}$。求使$\overrightarrow{RS} = k\,\overrightarrow{PQ}$的数$k$。
::: solution
$\dfrac32 = 1.5$，$\dfrac96 = 1.5$，所以$\overrightarrow{RS} = 1.5\,\overrightarrow{PQ}$，$k = 1.5$。所以$RS \parallel PQ$，并且$RS$的长度是$PQ$的$1.5$倍。
:::
:::

::: exercise 线段上的点 {level=1}
$A$是$(2, 4)$，$B$是$(10, 0)$。$P$在$AB$上，$AP : PB = 1 : 3$。求$P$的坐标。
::: solution
$\overrightarrow{AB} = \begin{pmatrix} 8 \\ -4 \end{pmatrix}$，$P$位于$\tfrac14$处，所以$\overrightarrow{OP} = \begin{pmatrix} 2 \\ 4 \end{pmatrix} + \tfrac14\begin{pmatrix} 8 \\ -4 \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \end{pmatrix}$。$P$是$(4, 3)$。
:::
:::

::: exercise 共线点的坐标 {level=2 check="14"}
点$A(1, 2)$、$B(4, 8)$和$C(7, k)$共线。求$k$。
::: solution
$\overrightarrow{AB} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$，$\overrightarrow{BC} = \begin{pmatrix} 3 \\ k - 8 \end{pmatrix}$。它们有公共点$B$，所以三点共线当且仅当$\overrightarrow{BC}$是$\overrightarrow{AB}$的数乘。第一个分量相等，所以倍数是$1$，$k - 8 = 6$，得$k = 14$。
:::
:::

::: exercise 定比分点公式 {level=2}
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$P$在$AB$上，$AP : PB = 2 : 3$。求$\overrightarrow{OP}$。
::: solution
$\overrightarrow{OP} = \mathbf{a} + \tfrac25(\mathbf{b} - \mathbf{a}) = \tfrac35\mathbf{a} + \tfrac25\mathbf{b}$。
:::
:::

::: exercise 平行于一边的线段 {level=2 check="3"}
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$P$在$OA$上，$OP : PA = 1 : 2$；$Q$在$OB$上，$OQ : QB = 1 : 2$。证明$PQ$平行于$AB$，并求$\dfrac{AB}{PQ}$。
::: solution
$\overrightarrow{OP} = \tfrac13\mathbf{a}$，$\overrightarrow{OQ} = \tfrac13\mathbf{b}$，所以$\overrightarrow{PQ} = \tfrac13\mathbf{b} - \tfrac13\mathbf{a} = \tfrac13(\mathbf{b} - \mathbf{a}) = \tfrac13\overrightarrow{AB}$。所以$PQ \parallel AB$，$\dfrac{AB}{PQ} = 3$。
:::
:::

::: exercise 一条直线上的三点 {level=2 check="3"}
$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$，$\overrightarrow{OC} = 3\mathbf{b} - 2\mathbf{a}$。证明$A$、$B$、$C$共线，并求$\dfrac{AC}{AB}$。
::: hint
求出$\overrightarrow{AB}$和$\overrightarrow{AC}$。它们有哪个公共点？
:::
::: solution
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$，$\overrightarrow{AC} = 3\mathbf{b} - 2\mathbf{a} - \mathbf{a} = 3\mathbf{b} - 3\mathbf{a} = 3(\mathbf{b} - \mathbf{a}) = 3\,\overrightarrow{AB}$。这两个向量平行并且有公共点$A$，所以$A$、$B$、$C$共线，$\dfrac{AC}{AB} = 3$：$C$在直线上$B$以外，$AB : BC = 1 : 2$。
:::
:::

::: exercise 比较系数 {level=2}
$\mathbf{a}$和$\mathbf{b}$是不平行的非零向量，$(\lambda + 1)\mathbf{a} + 2\mathbf{b} = 3\mathbf{a} + (\mu - 1)\mathbf{b}$。求$\lambda$和$\mu$。
::: solution
比较$\mathbf{a}$的系数：$\lambda + 1 = 3$，所以$\lambda = 2$。比较$\mathbf{b}$的系数：$2 = \mu - 1$，所以$\mu = 3$。
:::
:::

::: exercise 梯形 {level=2}
$OABC$是四边形，$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OC} = \mathbf{c}$，$\overrightarrow{CB} = 2\mathbf{a}$。$M$是$AB$的中点。求$\overrightarrow{OM}$，并证明除非$\mathbf{a}$和$\mathbf{c}$平行，否则$\overrightarrow{OM}$不平行于$\overrightarrow{AB}$。
::: solution
$\overrightarrow{OB} = \overrightarrow{OC} + \overrightarrow{CB} = \mathbf{c} + 2\mathbf{a}$，所以$\overrightarrow{AB} = \mathbf{c} + 2\mathbf{a} - \mathbf{a} = \mathbf{a} + \mathbf{c}$，并且

$$
\overrightarrow{OM} = \mathbf{a} + \tfrac12(\mathbf{a} + \mathbf{c}) = \tfrac32\mathbf{a} + \tfrac12\mathbf{c}.
$$

如果$\overrightarrow{OM} = k\,\overrightarrow{AB}$，那么$\tfrac32\mathbf{a} + \tfrac12\mathbf{c} = k\mathbf{a} + k\mathbf{c}$。如果$\mathbf{a}$和$\mathbf{c}$不平行，比较系数得$k = \tfrac32$且$k = \tfrac12$，这不可能。所以$OM$不平行于$AB$。
:::
:::

::: exercise 两条直线的交点 {level=3 check="3"}
$OAB$是三角形，$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OB} = \mathbf{b}$。$P$是$OA$的中点，$Q$在$AB$上，$AQ : QB = 2 : 1$。直线$OQ$和$BP$相交于$X$。把比$OX : XQ$写成$k : 1$的形式，求$k$。
::: hint
写出$\overrightarrow{OX} = \lambda\,\overrightarrow{OQ}$，同时$\overrightarrow{OX} = \mathbf{b} + \mu\,\overrightarrow{BP}$。
:::
::: solution
$\overrightarrow{OQ} = \mathbf{a} + \tfrac23(\mathbf{b} - \mathbf{a}) = \tfrac13\mathbf{a} + \tfrac23\mathbf{b}$，$\overrightarrow{BP} = \tfrac12\mathbf{a} - \mathbf{b}$。

在$OQ$上：$\overrightarrow{OX} = \tfrac{\lambda}{3}\mathbf{a} + \tfrac{2\lambda}{3}\mathbf{b}$。在$BP$上：$\overrightarrow{OX} = \mathbf{b} + \mu\left(\tfrac12\mathbf{a} - \mathbf{b}\right) = \tfrac{\mu}{2}\mathbf{a} + (1 - \mu)\mathbf{b}$。

比较系数：$\tfrac{\lambda}{3} = \tfrac{\mu}{2}$，$\tfrac{2\lambda}{3} = 1 - \mu$。第一个式子给出$\mu = \tfrac{2\lambda}{3}$，所以$\tfrac{2\lambda}{3} = 1 - \tfrac{2\lambda}{3}$，$\tfrac{4\lambda}{3} = 1$，$\lambda = \tfrac34$。所以$X$位于从$O$到$Q$的$\tfrac34$处：$OX : XQ = 3 : 1$，$k = 3$。
:::
:::

::: exercise 重心 {level=3}
$A$、$B$、$C$的位置向量分别是$\mathbf{a}$、$\mathbf{b}$、$\mathbf{c}$。三角形$ABC$的**中线**是从每个顶点到对边中点的线段。证明位置向量为$\tfrac13(\mathbf{a} + \mathbf{b} + \mathbf{c})$的点$G$在三条中线上，并且把每条中线分成（从顶点算起）$2 : 1$。
::: hint
设$L$是$BC$的中点。求从$A$到$L$的$\tfrac23$处的点。
:::
::: solution
$BC$的中点是$L$，$\mathbf{l} = \tfrac12(\mathbf{b} + \mathbf{c})$。由定比分点公式，把$AL$分成$2 : 1$的点的位置向量是

$$
\frac{1 \cdot \mathbf{a} + 2\,\mathbf{l}}{3} = \frac{\mathbf{a} + \mathbf{b} + \mathbf{c}}{3},
$$

这就是$G$。表达式$\tfrac13(\mathbf{a} + \mathbf{b} + \mathbf{c})$在交换$A$、$B$、$C$的角色时不变，所以对从$B$和从$C$出发的中线做同样的计算，得到同一个点$G$。因此三条中线都经过$G$，并且$G$把每条中线分成（从顶点算起）$2 : 1$。$G$叫做三角形的**重心**。
:::
:::
