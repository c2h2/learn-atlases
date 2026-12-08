站在一个半圆形舞台弧形边缘的任意一处，看舞台的两端。无论你站在哪里，在你眼中两端恰好相隔$90^\circ$。沿着一个圆形池塘的边走，看池边两根固定的柱子：只要你一直在柱子的同一侧，它们之间的夹角就保持不变。圆里充满了**不变**的角，这正是圆在竞赛中如此有用的原因：图中有一个圆，就意味着一下子有许多相等的角。

本章我们整理关于圆中的角、切线，以及每个三角形都有的两个圆——经过它三个顶点的圆和在它内部与三边相切的圆——的结论。每条结论都可以由前面各章的知识简短地证明：等腰三角形（每两条半径都构成一个）、全等三角形和相似三角形。

## 圆中的角

::: definition 圆心角与圆周角 {#def-angles}
设$A$和$B$是以$O$为圆心的圆上的两点。连接圆上两点的线段叫做**弦**；点$A$和$B$把圆分成两段**弧**。$\angle AOB$叫做**圆心角**。如果$C$是圆上的另一点，$\angle ACB$叫做**圆周角**；它所**对**的是不含$C$的那段弧$AB$。
:::

::: theorem 圆周角定理 {#thm-inscribed}
圆周角等于它所对的弧上的圆心角的一半：$\angle ACB = \frac12 \angle AOB$。
:::

::: proof
作过$C$的直径，设它的另一端为$D$。因为$OA = OC = OB$（半径），三角形$OAC$和$OBC$都是等腰三角形。

在三角形$OAC$中，两底角$\angle OAC = \angle OCA$，$O$处的外角为$\angle AOD = \angle OAC + \angle OCA = 2\angle OCA$（[[olympiad-geometry-1/triangle-facts#thm-exterior]]）。同理$\angle BOD = 2\angle OCB$。

如果$O$在$\angle ACB$的内部，那么$D$在弧$AB$上，两部分相加：$\angle AOB = \angle AOD + \angle BOD = 2(\angle OCA + \angle OCB) = 2\angle ACB$。如果$O$在$\angle ACB$的外部，把这两个等式相减而不是相加，结果相同。（如果$O$在角的一边上，两部分中有一个为零。）
:::

有两个推论经常用到。

::: corollary 相等的角与直角 {#cor-same-arc}
1. 同弧所对的圆周角相等。
2. 半圆（直径）所对的圆周角是直角：如果$AB$是直径，$C$是圆上的任意另一点，那么$\angle ACB = 90^\circ$。
:::

::: proof
1. 它们都等于同一个圆心角的一半。2. 半圆所对的圆心角是平角$\angle AOB = 180^\circ$，它的一半是$90^\circ$。
:::

::: widget polygon
points: -5,0; 5,0; 3,4
angles: true
caption: 顶点$(-5, 0)$和$(5, 0)$是圆$x^2 + y^2 = 25$的一条直径的两端，$(3, 4)$在圆上。那里的角是$90^\circ$。把这个顶点拖到圆上其他的格点——$(4, 3)$、$(0, 5)$、$(-3, 4)$、$(-4, -3)$——角始终是$90^\circ$。把它拖离圆：在圆内，角大于$90^\circ$；在圆外，角小于$90^\circ$。
:::

::: theorem 圆内接四边形 {#thm-cyclic}
如果四边形$ABCD$的四个顶点在一个圆上（这个四边形是**圆内接四边形**，即四点共圆），那么它的对角之和为$180^\circ$：$\angle A + \angle C = 180^\circ$，$\angle B + \angle D = 180^\circ$。
:::

::: proof
$\angle DAB$和$\angle BCD$是圆周角，分别对着$B$和$D$把圆分成的两段弧。这两段弧上的圆心角之和为$360^\circ$，所以由[[#thm-inscribed]]，这两个圆周角之和为$180^\circ$。对$\angle B$和$\angle D$同样的论证也成立。
:::

逆命题也成立——对角之和为$180^\circ$的四边形是圆内接四边形（四点共圆）——它是[[olympiad-geometry-2/cyclic-quadrilaterals]]的主要工具之一。

::: example 由圆心角出发 {#ex-central}
点$A, B, C, D$依次在以$O$为圆心的圆上。$\angle AOB = 110^\circ$，$C$在较大的弧$AB$上。求$\angle ACB$和$\angle ADB$。若又知$\angle ABC = 70^\circ$，求$\angle ADC$。
::: solution
**思路：**把圆心角减半；再用相等的圆周角和圆内接四边形。

- $\angle ACB = \frac12 \angle AOB = 55^\circ$（[[#thm-inscribed]]）。
- $D$也在较大的弧$AB$上（它在$C$与$A$之间），所以$\angle ADB = \angle ACB = 55^\circ$（同弧，[[#cor-same-arc]]）。
- $ABCD$是圆内接四边形，所以$\angle ADC = 180^\circ - \angle ABC = 110^\circ$（[[#thm-cyclic]]）。
:::
:::

::: example 相交弦 {#ex-chords}
圆的两条弦$AB$和$CD$相交于圆内一点$P$。求证：$AP \cdot PB = CP \cdot PD$。若$AP = 4$，$PB = 6$，$CP = 3$，求$PD$。
::: solution
**思路：**相等的圆周角给出两个相似三角形。

连接弦$AC$和$BD$。在三角形$APC$与$DPB$中：

- $\angle CAP = \angle CAB = \angle CDB = \angle BDP$（同弧$CB$所对的圆周角）；
- $\angle APC = \angle DPB$（对顶角）。

所以$\triangle APC \sim \triangle DPB$（AA），由对应边得$\dfrac{AP}{DP} = \dfrac{CP}{BP}$，即$AP \cdot PB = CP \cdot PD$（相交弦定理）。

代入数字：$4 \cdot 6 = 3 \cdot PD$，所以$PD = 8$。
:::
:::

::: quiz
$ABCD$是圆内接四边形，$\angle A = 80^\circ$，$\angle B = 95^\circ$。$\angle C$是多少？
- [ ] $80^\circ$
- [ ] $85^\circ$
- [x] $100^\circ$
- [ ] $95^\circ$
::: solution
对角之和为$180^\circ$，而$C$与$A$相对：$\angle C = 180^\circ - 80^\circ = 100^\circ$。（而$\angle D = 180^\circ - 95^\circ = 85^\circ$。）
:::
:::

## 切线

::: definition 切线 {#def-tangent}
与圆恰有一个公共点的直线叫做圆的**切线**，这个公共点叫做**切点**。
:::

::: theorem 切线 {#thm-tangent}
1. 以$O$为圆心的圆在点$P$处的切线垂直于半径$OP$。
2. 从圆外一点$T$引圆的两条切线，它们的切线长相等：如果它们与圆切于$P$和$Q$，那么$TP = TQ$。并且$TO$平分$\angle PTQ$（切线长定理）。
:::

::: proof
1. 假设过$P$的直线$\ell$不垂直于$OP$。设$F$是从$O$到$\ell$的垂线的垂足，则$F \ne P$；设$P'$是$P$关于$F$的对称点（在$\ell$上，$FP' = FP$）。那么$OP' = OP$（三角形$OFP$与$OFP'$由SAS全等），所以$P'$是$\ell$上在圆上的第二个点，$\ell$不是切线。因此切线垂直于$OP$。

2. 由第1部分，三角形$TPO$与$TQO$在$P$和$Q$处是直角。它们有公共斜边$TO$，且$OP = OQ$，所以它们全等（HL）。因此$TP = TQ$，$\angle PTO = \angle QTO$。
:::

::: example 圆外切四边形 {#ex-pitot}
一个圆在四边形$ABCD$内部，并与四条边都相切。求证：$AB + CD = BC + DA$。
::: solution
**思路：**每条边在切点处分成两段切线长，把相等的段配对。

设圆与$AB, BC, CD, DA$分别切于$K, L, M, N$。由[[#thm-tangent]]，从每个顶点引的两条切线长相等：

$$
AK = AN = a, \quad BK = BL = b, \quad CL = CM = c, \quad DM = DN = d.
$$

于是$AB + CD = (a + b) + (c + d)$，$BC + DA = (b + c) + (d + a)$。这是同一个和。
:::
:::

::: warning 切线要求在切点处有直角
[[#thm-tangent]]中的直角在切点处，位于切线与到这一点的**半径**之间——不在圆心处，也不在切线与别的弦之间。在题目中看到切线时，立刻连接圆心与切点的半径，并标出直角。
:::

## 三角形的圆

::: theorem 外接圆与内切圆 {#thm-centres}
1. 三角形三条边的垂直平分线交于一点$O$，它到三个顶点的距离相等。以$O$为圆心、经过三个顶点的圆叫做**外接圆**，它的半径为$R$。
2. 三角形三个角的平分线交于一点$I$，它到三条边的距离相等。以$I$为圆心、与三边相切的圆叫做**内切圆**，它的半径为$r$，三角形的面积为

$$
[ABC] = r \cdot s, \qquad \text{其中 } s = \tfrac12(a + b + c).
$$ {#eq-area-rs}
:::

::: proof
1. 一点在$AB$的垂直平分线上，当且仅当它到$A$和$B$的距离相等（对$AB$的中点用SAS和SSS）。设$AB$与$BC$的垂直平分线交于$O$。那么$OA = OB$，$OB = OC$，所以$OA = OC$，$O$也在$AC$的垂直平分线上。

2. 角内部的一点在角平分线上，当且仅当它到角两边的距离相等（用AAS和HL，和[[olympiad-geometry-1/similar-triangles#thm-bisector]]的证明一样）。设$A$与$B$处的角平分线交于$I$。那么$I$到$AB$和$AC$的距离相等，到$AB$和$BC$的距离也相等，所以它到$AC$和$BC$的距离相等，从而在$C$处的角平分线上。把这个公共距离记作$r$。

至于面积，把$I$与各顶点相连。三角形$IBC$、$ICA$、$IAB$填满$ABC$，底分别为$a, b, c$，高都是$r$：$[ABC] = \frac12 ra + \frac12 rb + \frac12 rc = rs$。
:::

从每个顶点到内切圆的两条切线长相等（[[#thm-tangent]]），由此可以求出它们的长度。如果内切圆与$BC$、$CA$、$AB$分别切于$D$、$E$、$F$，从$A$、$B$、$C$出发的切线长分别为$x$、$y$、$z$，那么$y + z = a$，$z + x = b$，$x + y = c$。相加得$x + y + z = s$，所以

$$
x = s - a, \qquad y = s - b, \qquad z = s - c.
$$ {#eq-tangent-lengths}

::: example 13–14–15三角形 {#ex-131415}
三角形$ABC$中，$AB = 13$，$BC = 14$，$CA = 15$。求从各顶点到内切圆的切线长，以及内切圆半径$r$。
::: solution
**思路：**切线长用[[#eq-tangent-lengths]]；$r$等于面积除以$s$。

这里$a = 14$，$b = 15$，$c = 13$，$s = \frac12(14 + 15 + 13) = 21$。切线长：从$A$出发为$s - a = 7$，从$B$出发为$s - b = 6$，从$C$出发为$s - c = 8$。检验：$7 + 6 = 13 = AB$，$6 + 8 = 14 = BC$，$8 + 7 = 15 = CA$。

求面积：从$A$向$BC$作高，垂足为$H$，高为$h$，设$BH = t$。在两个直角三角形中用勾股定理得$13^2 - t^2 = h^2 = 15^2 - (14 - t)^2$，所以$169 - t^2 = 225 - 196 + 28t - t^2$，得$t = 5$，$h = 12$。面积为$\frac12 \cdot 14 \cdot 12 = 84$，由[[#eq-area-rs]]，$r = \frac{84}{21} = 4$。
:::
:::

::: example 直角三角形 {#ex-right}
求证：在直角边为$a$、$b$，斜边为$c$的直角三角形中，外接圆半径$R = \frac12 c$，内切圆半径$r = \frac12(a + b - c)$。对三角形$3, 4, 5$求出两者。
::: solution
**思路：**直角对着直径；在直角顶点处，两条切线和两条半径构成一个正方形。

直角是圆周角，所以它对着半圆（[[#thm-inscribed]]）：斜边是外接圆的直径，$R = \frac12 c$。

设直角在$C$处，内切圆与$CA$、$CB$分别切于$E$和$D$。那么$IECD$在$E$、$D$（切线与半径）和$C$处都是直角，所以它是矩形；又$IE = ID = r$，所以它是正方形：从$C$出发的切线长$s - c = r$。所以$r = s - c = \frac12(a + b + c) - c = \frac12(a + b - c)$。

对于$3, 4, 5$：$R = 2.5$，$r = \frac12(3 + 4 - 5) = 1$。（用[[#eq-area-rs]]检验：面积为$6$，$s = 6$，所以$r = 1$。）
:::
:::

::: widget polygon
points: 5,0; 3,4; -4,3; 0,-5
angles: true
caption: 四个顶点都在圆$x^2 + y^2 = 25$上，所以这个四边形是圆内接四边形。读出各角：对角之和为$180^\circ$（约$108.4^\circ + 71.6^\circ$）。把一个顶点拖到圆上另一个整点，比如$(4, -3)$或$(-3, -4)$：规律仍然成立。把它拖离圆，规律就不成立了。
:::

::: application 找圆心
要由圆盘边缘上的三个记号找出它的圆心，把记号两两相连，作其中两条线段的垂直平分线：由[[#thm-centres]]，它们交于圆心。考古学家用同样的想法，由一块盘子边缘的碎片估计整个盘子的大小。
:::

::: history
希腊传统认为，米利都的泰勒斯（Thales of Miletus，公元前六世纪）发现了半圆所对的圆周角是直角。欧几里得（Euclid）《几何原本》（*Elements*，约公元前300年）第三卷讲圆：命题20是圆周角定理，命题22说圆内接四边形的对角之和等于两个直角，命题31是半圆上的圆周角，命题35是[[#ex-chords]]中的相交弦定理。第四卷讲怎样作三角形的内切圆和外接圆。
:::

## 后续内容

圆是[[olympiad-geometry-2]]的核心：三角形的特殊点以及经过它们的圆见[[olympiad-geometry-2/triangle-centres]]，[[#thm-cyclic]]的逆定理和托勒密定理见[[olympiad-geometry-2/cyclic-quadrilaterals]]，[[#ex-chords]]中相交弦的一般形式——圆幂——见[[olympiad-geometry-2/power-of-a-point]]。圆的定理的课本版本和考试类型的题目见[[similarity-circles-vectors/circle-theorems]]。

::: summary
- 圆周角等于同弧所对圆心角的一半（[[#thm-inscribed]]）；同弧所对的圆周角相等，半圆所对的圆周角是$90^\circ$（[[#cor-same-arc]]）。
- 圆内接四边形的对角之和为$180^\circ$（[[#thm-cyclic]]）。
- 相交弦：$AP \cdot PB = CP \cdot PD$（[[#ex-chords]]）。
- 切线垂直于过切点的半径；从一点引的两条切线长相等（[[#thm-tangent]]）。
- 外心是三条垂直平分线的交点；内心是三条角平分线的交点；$[ABC] = rs$（[[#thm-centres]]）。
- 到内切圆的切线长：$s - a$、$s - b$、$s - c$；在直角三角形中$R = \frac12 c$，$r = \frac12(a + b - c)$。
:::

## 习题

::: exercise 圆心角的一半 {level=1 check="65"}
$A$、$B$、$C$在以$O$为圆心的圆上，$\angle AOB = 130^\circ$，$C$在较大的弧$AB$上。求$\angle ACB$的度数。
::: solution
由[[#thm-inscribed]]，$\angle ACB = \frac12 \cdot 130^\circ = 65^\circ$。
:::
:::

::: exercise 对角 {level=1 check="105"}
$ABCD$是圆内接四边形，$\angle A = 75^\circ$。求$\angle C$的度数。
::: solution
由[[#thm-cyclic]]，$\angle C = 180^\circ - 75^\circ = 105^\circ$。
:::
:::

::: exercise 两条切线 {level=2 check="130"}
从以$O$为圆心的圆外一点$P$引切线$PA$和$PB$，$\angle APB = 50^\circ$。求$\angle AOB$的度数。
::: solution
**思路：**过切点的半径垂直于切线。

在四边形$PAOB$中，$A$和$B$处的角是$90^\circ$（[[#thm-tangent]]）。四边形的内角和为$360^\circ$，所以$\angle AOB = 360^\circ - 90^\circ - 90^\circ - 50^\circ = 130^\circ$。
:::
:::

::: exercise 5, 12, 13的内切圆 {level=2 check="2"}
求三边为$5$、$12$、$13$的直角三角形的内切圆半径。
::: solution
由[[#ex-right]]，$r = \frac12(5 + 12 - 13) = 2$。用[[#eq-area-rs]]检验：面积为$30$，$s = 15$，所以$r = 2$。
:::
:::

::: exercise 四边形中的圆 {level=2 check="6"}
一个圆与四边形$ABCD$的四条边都相切。若$AB = 7$，$BC = 9$，$CD = 8$，求$DA$。
::: solution
由[[#ex-pitot]]，$AB + CD = BC + DA$，所以$15 = 9 + DA$，$DA = 6$。
:::
:::

::: exercise 相交弦 {level=2 check="13"}
圆的两条弦$AB$和$CD$交于$P$。若$AP = 6$，$PB = 6$，$CP = 4$，求弦$CD$的长。
::: solution
**思路：**[[#ex-chords]]给出$PD$；再把两段相加。

由$AP \cdot PB = CP \cdot PD$得$36 = 4 \cdot PD$，所以$PD = 9$。弦长$CD = CP + PD = 4 + 9 = 13$。
:::
:::

::: exercise 切线与弦 {level=3}
直线$t$与以$O$为圆心的圆切于$A$，$AB$是一条弦。$T$是$t$上的一点，$C$是圆上与$T$在直线$AB$异侧的一点，且$\angle ACB$是锐角。求证：$\angle TAB = \angle ACB$。
::: hint
连接$O$与$A$、$B$。三角形$OAB$是等腰三角形，且$\angle AOB = 2\angle ACB$。
:::
::: solution
**思路：**半径$OA$垂直于切线，所以$\angle TAB$等于$90^\circ$减去等腰三角形$OAB$的一个底角——而这个底角与圆心角有关。

设$\angle ACB = \gamma$。由于$\gamma$是锐角，它所对的弧$AB$小于半圆，圆心$O$与$C$在$AB$的同侧，即与$T$在异侧。

- $\angle AOB = 2\gamma$（[[#thm-inscribed]]）。
- 三角形$OAB$是等腰三角形（$OA = OB$），所以$\angle OAB = \frac12(180^\circ - 2\gamma) = 90^\circ - \gamma$。
- $\angle TAO = 90^\circ$（[[#thm-tangent]]），而射线$AB$在$AT$与$AO$之间（因为$T$和$O$在$AB$的两侧）。所以$\angle TAB = 90^\circ - \angle OAB = \gamma$。

所以$\angle TAB = \angle ACB$。这就是**弦切角定理**：切线与弦所成的角，等于弦另一侧的圆周角。（当$\gamma$是钝角时，$O$在$T$的一侧，同样的步骤也成立。）
:::
:::

::: exercise 由半径求周长 {level=3 check="36"}
一个直角三角形的内切圆半径为$3$，外接圆半径为$7.5$。求它的周长。
::: hint
对两个半径都使用[[#ex-right]]。
:::
::: solution
**思路：**[[#ex-right]]的两个公式给出斜边和两条直角边之和。

由$R = \frac12 c$得$c = 15$。由$r = \frac12(a + b - c)$得$a + b = 2 \cdot 3 + 15 = 21$。所以周长为$21 + 15 = 36$。

（这个三角形存在：由$a + b = 21$和$a^2 + b^2 = 225$得$ab = \frac{441 - 225}{2} = 108$，所以两条直角边是$9$和$12$。）
:::
:::

::: exercise 圆中的梯形 {level=3}
求证：如果$AB \parallel CD$的梯形$ABCD$是圆内接四边形，那么它是等腰梯形：$AD = BC$。
::: hint
比较$\angle A + \angle D$（平行线）与$\angle A + \angle C$（圆内接四边形）。
:::
::: solution
**思路：**两个不同的理由给出两个和为$180^\circ$的角；合起来说明两底角相等。

由于$AB \parallel CD$，同旁内角给出$\angle A + \angle D = 180^\circ$。由于$ABCD$是圆内接四边形，$\angle A + \angle C = 180^\circ$（[[#thm-cyclic]]）。因此$\angle C = \angle D$。

现在从$A$和$B$向直线$CD$作垂线，垂足为$P$和$Q$。它们的长度相同（两平行线间的距离），所以直角三角形$APD$与$BQC$中$AP = BQ$，且$\angle ADP = \angle BCQ$；它们全等（AAS），$AD = BC$。
:::
:::
