在圆上标出两点$A$和$B$，然后在优弧上任取第三点$P$，量出角$APB$。把$P$移到这段弧上的另一个位置，再量一次。无论$P$在哪里，得到的角都完全相同。现在把$A$和$B$取在一条直径的两端：这个角总是$90^\circ$。

圆中充满了这样的事实：点在移动，角却保持不变。它们叫做**圆的定理**。这一课我们给圆的各部分命名，叙述关于角、弦和切线的定理，并且——最重要的是——用你已经知道的三角形知识证明每一条定理。然后用它们求角，并像考试要求的那样，为每一步写出理由。

## 圆的术语

在[[angles-and-shapes/circles]]中你学过圆心、半径、直径和圆周。圆的定理还需要几个新词。

::: definition 弦、弧、弓形和切线 {#def-parts}
设圆的圆心为$O$。

- 连接圆上两点的线段叫做**弦**。直径是经过$O$的弦。
- 弦$AB$把圆分成两段**弧**：较短的叫**劣弧**，较长的叫**优弧**。
- 弦还把圆面分成两个**弓形**：劣弧所在的弓形和优弧所在的弓形。
- 与圆只有一个公共点的直线叫做**切线**，这个点叫做**切点**。
- 顶点$P$在圆上的角$APB$叫做**圆周角**，角$AOB$叫做**圆心角**。我们说这两个角都是与它们相对的弧$AB$（或弦$AB$）**所对的**角。
:::

::: definition 圆内接四边形 {#def-cyclic}
四个顶点都在同一个圆上的四边形叫做**圆内接四边形**。
:::

几乎每个证明都会用到一个事实：**同圆的半径都相等**，所以以两条半径为边的三角形，例如$\triangle OAB$，是等腰三角形，它的两个底角相等（[[geometric-reasoning/congruence]]）。

::: widget parametric
fx: r*cos(t)
fy: r*sin(t)
t: 0, 2pi
x: -6, 6
y: -6, 6
sliders: r=5:1:5:0.5
trace: true
caption: 圆是到圆心的距离始终等于$r$的点的轨迹。改变$t$，让点绕圆运动：点上的箭头是它运动的方向，它总是与半径垂直——这是对[[#thm-tangent]]的初步观察。
:::

## 弧所对的角

第一条定理是其他大多数定理的关键。

::: theorem 圆周角定理 {#thm-centre}
一条弧所对的圆心角等于它在圆周其余部分上任一点处所对的圆周角的两倍：

$$
\angle AOB = 2\,\angle APB.
$$
:::

::: proof
从$P$经过$O$作直径，设它与圆的另一个交点为$Q$。先假设$O$在角$APB$的内部。

$OA = OP$（半径），所以$\triangle OAP$是等腰三角形，$\angle OAP = \angle OPA$；把这个角记作$x$。三角形的外角等于与它不相邻的两个内角之和，所以在$\triangle OAP$中

$$
\angle AOQ = \angle OAP + \angle OPA = 2x.
$$

同理$OB = OP$，记$y = \angle OPB = \angle OBP$，得$\angle BOQ = 2y$。相加，

$$
\angle AOB = \angle AOQ + \angle QOB = 2x + 2y = 2(x + y) = 2\,\angle APB.
$$

如果$O$在角$APB$的外部，同样出现这两个等腰三角形，但这时$\angle APB = y - x$，$\angle AOB = 2y - 2x$（或者反过来），所以仍有$\angle AOB = 2\,\angle APB$。当$\angle APB$是钝角时，只要把$\angle AOB$取为远离$P$一侧的优角，这个论证同样成立。
:::

由此立即得到两个著名的结论。

::: corollary 半圆上的圆周角 {#cor-semicircle}
如果$AB$是直径，$P$是圆上另外任意一点，那么$\angle APB = 90^\circ$。
:::

::: proof
圆心角是平角$\angle AOB = 180^\circ$，所以由[[#thm-centre]]，$\angle APB = \tfrac12 \times 180^\circ = 90^\circ$。
:::

::: corollary 同弧所对的圆周角 {#cor-same-segment}
同一条弧在同一个弓形内的圆周上各点处所对的圆周角相等：如果$P$和$Q$在弦$AB$的同侧，那么$\angle APB = \angle AQB$。
:::

::: proof
由[[#thm-centre]]，这两个角都等于同一个圆心角$\angle AOB$的一半。
:::

::: example 运用圆心角 {#ex-centre}
$A$、$B$、$C$、$D$是以$O$为圆心的圆上的点。$C$在优弧$AB$上，$D$在劣弧上。$\angle AOB = 130^\circ$。求$\angle ACB$和$\angle ADB$，并说明理由。
::: solution
$\angle ACB = \tfrac12 \times 130^\circ = 65^\circ$（圆心角等于圆周角的两倍）。

$ACBD$是圆内接四边形，$C$和$D$是相对的顶点，所以$\angle ADB = 180^\circ - 65^\circ = 115^\circ$（圆内接四边形的对角之和为$180^\circ$——下面的[[#thm-cyclic]]将证明这一点）。

用圆心角检验：$D$处的角是优弧所对的角，优弧所对的圆心角是优角$360^\circ - 130^\circ = 230^\circ$，它的一半是$115^\circ$。
:::
:::

::: example 半圆上的圆周角 {#ex-semicircle}
$AB$是圆的直径，$C$是圆上一点，$\angle CAB = 34^\circ$。求$\angle ABC$。
::: solution
$\angle ACB = 90^\circ$（直径所对的圆周角是直角）。三角形$ABC$的内角和是$180^\circ$，所以

$$
\angle ABC = 180^\circ - 90^\circ - 34^\circ = 56^\circ.
$$
:::
:::

::: warning 那真的是圆心吗？
[[#thm-centre]]需要的是**圆心**处的角，[[#cor-semicircle]]需要的是**直径**。一条看起来经过圆心的弦，或者标在圆中间的一个点，可能根本不是圆心。只有当题目告诉你$O$是圆心、或$AB$是直径、或者你能证明这一点时，才能使用这些定理。
:::

::: quiz
$P$和$Q$在弦$AB$所对的优弧上，$\angle APB = 38^\circ$。$\angle AQB$是多少？圆心$O$处的角$AOB$是多少？
- [ ] $\angle AQB = 38^\circ$，$\angle AOB = 19^\circ$
- [x] $\angle AQB = 38^\circ$，$\angle AOB = 76^\circ$
- [ ] $\angle AQB = 142^\circ$，$\angle AOB = 76^\circ$
- [ ] $\angle AQB = 76^\circ$，$\angle AOB = 38^\circ$
::: solution
$P$和$Q$在同一个弓形内，所以$\angle AQB = \angle APB = 38^\circ$（同弧所对的圆周角相等）。圆心角是它的两倍：$76^\circ$。
:::
:::

## 圆内接四边形

::: theorem 圆内接四边形的对角 {#thm-cyclic}
在圆内接四边形$ABCD$中，对角之和为$180^\circ$：

$$
\angle A + \angle C = 180^\circ \qquad\text{且}\qquad \angle B + \angle D = 180^\circ.
$$
:::

::: proof
设$O$是圆心。$A$处的角是弧$BCD$所对的圆周角，$C$处的角是另一段弧$BAD$所对的圆周角。由[[#thm-centre]]，这两段弧所对的圆心角分别是$2\angle A$和$2\angle C$。两段弧合起来是整个圆，所以这两个圆心角合起来是一个周角：

$$
2\angle A + 2\angle C = 360^\circ \quad\Longrightarrow\quad \angle A + \angle C = 180^\circ.
$$

任何四边形的内角和都是$360^\circ$，所以也有$\angle B + \angle D = 360^\circ - 180^\circ = 180^\circ$。
:::

它的**逆命题**也成立：如果一个四边形的对角之和为$180^\circ$，那么它的四个顶点在同一个圆上。这给出了**证明**四点共圆的一种方法。

::: widget polygon
points: 5,0; 0,5; -4,-3; 3,-4
angles: true
caption: 这个四边形的四个顶点都在以原点为圆心、半径为$5$的圆上，因为$3^2 + 4^2 = 5^2$。它的一组对角约为$108.4^\circ$和$71.6^\circ$，和为$180^\circ$。把一个顶点拖离圆（例如拖到$(4, 4)$），对角之和就不再是$180^\circ$了。
:::

::: example 圆内接四边形中的角 {#ex-cyclic}
$ABCD$是圆内接四边形，$\angle A = 3x$，$\angle C = x + 20^\circ$，$\angle B = 2x - 5^\circ$。求$x$和四个角。
::: solution
圆内接四边形的对角之和为$180^\circ$：

$$
3x + (x + 20^\circ) = 180^\circ \quad\Longrightarrow\quad 4x = 160^\circ \quad\Longrightarrow\quad x = 40^\circ.
$$

所以$\angle A = 120^\circ$，$\angle C = 60^\circ$，$\angle B = 2(40^\circ) - 5^\circ = 75^\circ$，于是$\angle D = 180^\circ - 75^\circ = 105^\circ$（仍由对角之和为$180^\circ$）。检验：$120 + 75 + 60 + 105 = 360$。
:::
:::

## 弦

::: theorem 垂径定理 {#thm-chord}
从圆心向弦作的垂线平分这条弦。反过来，圆心与弦中点的连线垂直于这条弦，并且任意一条弦的垂直平分线都经过圆心。
:::

::: proof
设弦为$AB$，从$O$作的垂线与它交于$M$。三角形$OMA$和$OMB$在$M$处都是直角，斜边$OA$和$OB$相等（半径），并且有公共边$OM$。所以它们全等（HL），$AM = MB$。

对于逆命题，如果$M$是中点，那么$OA = OB$，$AM = BM$，$OM$是公共边，所以三角形$OMA$和$OMB$全等（SSS）。因此$\angle OMA = \angle OMB$，又因为它们的和是$180^\circ$，所以每个都是$90^\circ$。所以直线$OM$是$AB$的垂直平分线，并且它经过$O$。
:::

::: example 弦离圆心多远？ {#ex-chord}
一个圆的半径是$13$ cm，一条弦长$24$ cm。这条弦离圆心多远？
::: solution
设$M$是从圆心$O$向弦$AB$所作垂线的垂足。由[[#thm-chord]]，$M$是中点，所以$AM = 12$ cm。三角形$OMA$在$M$处是直角，斜边$OA = 13$ cm，所以由勾股定理

$$
OM = \sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5 \text{ cm}.
$$
:::
:::

::: application 找圆心
要找一个圆盘或圆拱的圆心，画两条不平行的弦，作出它们的垂直平分线（[[geometric-reasoning/constructions]]）。由[[#thm-chord]]，每条垂直平分线都经过圆心，所以圆心就是它们的交点。考古学家用同样的想法，从盘子边缘的一块碎片推算出整个盘子的大小。
:::

## 切线

::: theorem 切线与半径 {#thm-tangent}
圆的切线垂直于经过切点的半径。
:::

::: proof
设切线与圆相切于$T$，所以$OT = r$。切线上的其他每一点$Q$都在圆外（切线与圆只在$T$处相交），所以$OQ > r = OT$。因此$T$是切线上离$O$最近的点。

现在设$F$是从$O$向切线所作垂线的垂足。如果$F$不是$T$，那么$\triangle OFT$在$F$处是直角，它的斜边$OT$比$OF$长——但$T$是最近的点，这不可能。所以$F = T$，半径$OT$垂直于切线。
:::

::: theorem 切线长定理 {#thm-two-tangents}
从圆外一点引圆的两条切线，它们的切线长相等，并且这一点与圆心的连线平分两条切线的夹角。
:::

::: proof
设从$T$引的两条切线与圆相切于$A$和$B$。由[[#thm-tangent]]，$\angle OAT = \angle OBT = 90^\circ$。三角形$OAT$和$OBT$有公共斜边$OT$，并且$OA = OB$（半径），所以它们全等（HL）。因此$TA = TB$，$\angle OTA = \angle OTB$。
:::

::: example 两条切线 {#ex-tangents}
$TA$和$TB$是从$T$引的以$O$为圆心的圆的切线，$\angle ATB = 48^\circ$。$C$是优弧$AB$上一点。求$\angle AOB$、$\angle ACB$和$\angle TAB$。
::: solution
$\angle OAT = \angle OBT = 90^\circ$（切线垂直于半径）。四边形$OATB$的内角和是$360^\circ$，所以

$$
\angle AOB = 360^\circ - 90^\circ - 90^\circ - 48^\circ = 132^\circ.
$$

$\angle ACB = \tfrac12 \times 132^\circ = 66^\circ$（圆心角等于圆周角的两倍）。

$TA = TB$（切线长定理），所以$\triangle TAB$是等腰三角形，$\angle TAB = \dfrac{180^\circ - 48^\circ}{2} = 66^\circ$。它等于$\angle ACB$并非偶然：这就是下一条定理。
:::
:::

::: theorem 弦切角定理 {#thm-alternate}
切线与经过切点的弦所成的角（弦切角），等于这条弦在另一侧弓形（弦的另一侧的弓形）内任一点处所对的圆周角。
:::

::: proof
设切线与圆相切于$A$，$AB$是弦，$T$是切线上一点，$\theta = \angle TAB$是锐角。设$C$是圆上与$T$在$AB$异侧的一点。我们证明$\angle ACB = \theta$。

作直径$AD$。则$\angle DAT = 90^\circ$（切线垂直于半径），所以$\angle DAB = 90^\circ - \theta$。又$\angle ABD = 90^\circ$（直径所对的圆周角是直角），所以在三角形$ABD$中

$$
\angle ADB = 180^\circ - 90^\circ - (90^\circ - \theta) = \theta.
$$

最后，$D$和$C$在弦$AB$的同一个弓形内，所以$\angle ACB = \angle ADB = \theta$（同弧所对的圆周角相等）。如果$\theta$是钝角，就把这个论证用于弦另一侧的角$180^\circ - \theta$，并利用[[#thm-cyclic]]。
:::

::: example 弦切角定理 {#ex-alternate}
$A$、$B$、$C$在一个圆上。直线$TA$是过$A$的切线，$T$与$C$在$AB$的异侧。$\angle TAB = 70^\circ$，$\angle BAC = 50^\circ$。求$\angle ACB$和$\angle ABC$。
::: solution
$\angle ACB = \angle TAB = 70^\circ$（弦切角定理）。在三角形$ABC$中，

$$
\angle ABC = 180^\circ - 50^\circ - 70^\circ = 60^\circ.
$$
:::
:::

::: warning 写出定理，而不是说“看图”
考试中，“圆中的角”或“圆的定理”不能作为理由。要把定理完整地写出来：“圆心角等于同弧所对圆周角的两倍”“同弧所对的圆周角相等”“切线垂直于经过切点的半径”“弦切角定理”。并且只有在有**切线**和**经过切点**的弦时，才能使用弦切角定理。
:::

::: quiz
$TA$是过$A$的切线，$AB$是直径。$\angle TAB$是多少？
- [ ] $45^\circ$
- [x] $90^\circ$
- [ ] $180^\circ$
- [ ] 取决于圆的大小。
::: solution
经过$A$的直径沿着半径$OA$，而过$A$的切线垂直于这条半径。所以$\angle TAB = 90^\circ$。这与弦切角定理一致：另一侧弓形内的圆周角是直径所对的圆周角。
:::
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2)
x: -6, 6
y: -6, 6
equal: true
points: -5,0; 5,0; 3,4; -4,3; 0,-5
caption: 圆$x^2 + y^2 = 25$，它的一条直径从$(-5, 0)$到$(5, 0)$，圆上还有另外三个点。算出从$(-5, 0)$和从$(5, 0)$到$(3, 4)$的直线的斜率：它们是$\tfrac12$和$-2$，乘积是$-1$，所以$(3, 4)$处的角是直角。对$(-4, 3)$和$(0, -5)$做同样的计算——每次都是直径所对的圆周角。
:::

::: history
按照希腊人的传统说法，米利都的泰勒斯（Thales of Miletus）在大约公元前$600$年发现并证明了直径所对的圆周角是直角，所以这个结论常被称为**泰勒斯定理**；我们对他的了解都来自几个世纪以后的作家。大约公元前$300$年，欧几里得（Euclid）在《几何原本》（*Elements*）第三卷中汇集了圆的理论。其中包括弦的垂直平分线、切线垂直于半径、圆心角、同弧所对的圆周角、圆内接四边形和弦切角定理——基本上就是这一课的内容，证明也与我们的相近。
:::

## 后续内容

圆的定理是[[similarity-circles-vectors/geometric-proof]]的基本材料，在那里它们与全等三角形和相似三角形结合，构成更长的论证，其中包括相交弦定理。引入坐标后，在[[functions-and-graphs/circles-and-coordinate-geometry]]中圆变成方程$(x - a)^2 + (y - b)^2 = r^2$，切线与半径垂直这一事实给出切线的方程。关于圆的竞赛题见[[olympiad-geometry-1/circle-problems]]和[[olympiad-geometry-2/cyclic-quadrilaterals]]。

::: summary
- 圆心角等于同弧所对的圆周角的两倍。
- 直径所对的圆周角是$90^\circ$；同弧所对的圆周角相等。
- 圆内接四边形的对角之和为$180^\circ$。
- 从圆心向弦作的垂线平分这条弦，弦的垂直平分线经过圆心。
- 切线垂直于经过切点的半径；从圆外一点引的两条切线的切线长相等。
- 弦切角定理：切线与弦所成的角等于另一侧弓形内的圆周角。
- 每条定理都来自由半径构成的等腰三角形、全等三角形和角的和——答案的每一步都需要写出理由。
:::

## 习题

::: exercise 圆心角 {level=1 check="52"}
$A$、$B$、$C$在以$O$为圆心的圆上，$C$在优弧$AB$上。$\angle AOB = 104^\circ$。求$\angle ACB$的度数。
::: solution
$\angle ACB = \tfrac12 \times 104^\circ = 52^\circ$（圆心角等于圆周角的两倍）。
:::
:::

::: exercise 半圆上的角 {level=1 check="63"}
$AB$是圆的直径，$C$在圆上。$\angle ABC = 27^\circ$。求$\angle BAC$的度数。
::: solution
$\angle ACB = 90^\circ$（直径所对的圆周角是直角），所以$\angle BAC = 180^\circ - 90^\circ - 27^\circ = 63^\circ$（三角形内角和）。
:::
:::

::: exercise 圆内接四边形 {level=1 check="82"}
$PQRS$是圆内接四边形，$\angle P = 98^\circ$。求$\angle R$的度数。
::: solution
$\angle R = 180^\circ - 98^\circ = 82^\circ$（圆内接四边形的对角之和为$180^\circ$）。
:::
:::

::: exercise 切线长 {level=2 check="15"}
一个圆的圆心为$O$，半径为$8$ cm。点$T$到$O$的距离是$17$ cm。求从$T$引圆的切线的切线长。
::: solution
设切线与圆相切于$A$。则$\angle OAT = 90^\circ$（切线垂直于半径），所以由勾股定理，$TA = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15$ cm。
:::
:::

::: exercise 由半径构成的等腰三角形 {level=2 check="62"}
$A$、$B$、$C$在以$O$为圆心的圆上，$C$在优弧$AB$上。$\angle OAB = 28^\circ$。求$\angle ACB$的度数。
::: solution
$OA = OB$（半径），所以$\angle OBA = \angle OAB = 28^\circ$（等腰三角形的底角），$\angle AOB = 180^\circ - 2 \times 28^\circ = 124^\circ$（三角形内角和）。于是$\angle ACB = \tfrac12 \times 124^\circ = 62^\circ$（圆心角等于圆周角的两倍）。
:::
:::

::: exercise 由圆心角到切线 {level=2 check="70"}
$TA$和$TB$是从$T$引的以$O$为圆心的圆的切线，$\angle AOB = 110^\circ$。求$\angle ATB$的度数。
::: solution
$\angle OAT = \angle OBT = 90^\circ$（切线垂直于半径）。在四边形$OATB$中：$\angle ATB = 360^\circ - 90^\circ - 90^\circ - 110^\circ = 70^\circ$。
:::
:::

::: exercise 拆分一个角 {level=2 check="105"}
$ABCD$是圆内接四边形，$AC$是对角线。$\angle BAC = 35^\circ$，$\angle CAD = 40^\circ$。求$\angle BCD$的度数。
::: solution
$\angle BAD = \angle BAC + \angle CAD = 35^\circ + 40^\circ = 75^\circ$。圆内接四边形的对角之和为$180^\circ$，所以$\angle BCD = 180^\circ - 75^\circ = 105^\circ$。
:::
:::

::: exercise 两条平行弦 {level=3 check="23"}
一个圆的半径是$17$ cm。长$16$ cm和$30$ cm的两条平行弦分别在圆心的两侧。求两弦之间的距离。
::: hint
利用[[#thm-chord]]和勾股定理，求每条弦到圆心的距离。
:::
::: solution
从圆心作的垂线平分每条弦，又因为两弦平行，两条垂线在经过圆心的同一条直线上。对于$16$ cm的弦，半弦长$8$ cm，到圆心的距离是$\sqrt{17^2 - 8^2} = \sqrt{225} = 15$ cm。对于$30$ cm的弦，半弦长$15$ cm，距离是$\sqrt{17^2 - 15^2} = \sqrt{64} = 8$ cm。两弦在圆心的两侧，所以它们之间的距离是$15 + 8 = 23$ cm。
:::
:::

::: exercise 圆内接平行四边形 {level=3}
证明：如果一个平行四边形内接于圆，那么它是矩形。
::: hint
关于平行四边形的对角和圆内接四边形的对角，你知道些什么？
:::
::: solution
设$ABCD$是顶点都在一个圆上的平行四边形。平行四边形的对角相等，所以$\angle A = \angle C$。圆内接四边形的对角之和为$180^\circ$，所以$\angle A + \angle C = 180^\circ$。因此$2\angle A = 180^\circ$，$\angle A = \angle C = 90^\circ$。同理$\angle B = \angle D = 90^\circ$。四个角都是直角，所以$ABCD$是矩形。
:::
:::

::: exercise 圆内接四边形的外角 {level=3}
$ABCD$是圆内接四边形，把边$BC$延长到点$E$（越过$C$）。证明外角$\angle DCE$等于它的内对角$\angle DAB$。
::: solution
$B$、$C$、$E$在一条直线上，所以$\angle DCE = 180^\circ - \angle BCD$（邻补角）。圆内接四边形的对角之和为$180^\circ$，所以$\angle DAB = 180^\circ - \angle BCD$。两个角都等于同一个量，所以$\angle DCE = \angle DAB$。
:::
:::
