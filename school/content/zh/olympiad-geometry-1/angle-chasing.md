不抬笔，一笔画出一个五角星：五条线段，每条都与另外两条相交。画得多歪都可以。现在量一量五个角尖处的角，把它们加起来。无论谁来试，得到的都约是$180^\circ$——每一次、每一个五角星都是这样。在这样一个歪歪扭扭的图形里，五个角之和为什么总等于一个三角形的内角和？

答案不是靠量得更仔细得来的，而是靠**导角**：从已知的角出发，一个一个地求出其他角，每一步都有理由。导角是竞赛几何中最常用的第一步。本章我们学习把它做好：用哪些结论，怎样给一个未知角命名，以及怎样把过程写下来，让读者能检查每一步。

## 工具箱与游戏规则

::: definition 导角 {#def-chasing}
**导角**就是在图形中一步一步地求出未知角。每一步用一条已知的结论，并把这条结论作为**理由**写在这一步旁边：“平角”“内错角，$AB \parallel CD$”“底角，$AB = AC$”，等等。
:::

下面就是工具箱。其中的结论都来自前面的几何（[[geometric-reasoning/parallel-lines]]和[[geometric-reasoning/angles-in-polygons]]）；在本课程中，我们要快速地、组合地使用它们。

::: theorem 关于角的基本结论 {#thm-basic}
1. 一条直线上的角（平角）之和为$180^\circ$；一个点周围的角（周角）之和为$360^\circ$。
2. 对顶角相等。
3. 一条直线与两条平行线相交时，内错角相等，同位角相等，同旁内角之和为$180^\circ$。反过来，如果内错角（或同位角）相等，那么两直线平行。
4. 三角形的内角和为$180^\circ$。
5. 等腰三角形的两个底角相等：若$AB = AC$，则$\angle ABC = \angle ACB$。
:::

::: proof
结论1–3是[[geometric-reasoning/parallel-lines]]中直线与平行线的基本性质；结论5在[[olympiad-geometry-1/triangle-facts]]中证明。结论4可以由结论3推出。取三角形$ABC$，过$A$作$BC$的平行线。在这条直线上、$A$的两侧分别取点$P$和$Q$，其中$P$在$B$的一侧。于是$\angle PAB = \angle ABC$，$\angle QAC = \angle ACB$（内错角，$PQ \parallel BC$）。三个角$\angle PAB$、$\angle BAC$、$\angle CAQ$合起来恰好是平角$PAQ$，所以

$$
\angle ABC + \angle BAC + \angle ACB = 180^\circ.
$$
:::

::: example 热身：平行线 {#ex-warmup}
直线$AB$与$CD$平行，$A$和$C$在左侧。第三条直线与$AB$交于$P$，与$CD$交于$Q$，且$\angle BPQ = 62^\circ$。$\angle PQD$的平分线与$AB$交于$R$。求$\angle PRQ$。
::: solution
**思路：**借助平行线把角搬过去，每次用一条结论。

- $\angle PQD = 180^\circ - 62^\circ = 118^\circ$（同旁内角，$AB \parallel CD$）。
- $\angle RQD = \frac12 \cdot 118^\circ = 59^\circ$（$QR$平分$\angle PQD$）。
- $\angle PRQ = \angle RQD = 59^\circ$（内错角，$AB \parallel CD$）。

所以$\angle PRQ = 59^\circ$。

检验：角平分线从$Q$出发向右上方延伸，所以$R$在射线$PB$上，三角形$PQR$在$P$处的角是$\angle RPQ = \angle BPQ = 62^\circ$。在$Q$处的角是$\angle PQR = 59^\circ$（$\angle PQD$的另一半）。而$62^\circ + 59^\circ + 59^\circ = 180^\circ$。额外的收获：这个三角形有两个角相等，所以它是等腰三角形，$PR = PQ$。
:::
:::

这次检验体现了两个值得保持的习惯：图要画得足够大、足够准，能看清哪个角是哪个——这里就是要看清$R$在$P$的左边还是右边；最后要做一次检验，比如用三角形内角和。

## 给未知角命名

如果没有哪个角能直接求出，就给一个未知角起个名字，比如$x$，然后**用$x$表示**其他的角。迟早会有两条不同的途径到达同一个角，或者某个三角形的三个角之和必须是$180^\circ$——这就得到关于$x$的方程。

::: example 有名字的角 {#ex-name}
在三角形$ABC$中，$AB = AC$。边$AC$上的点$D$满足$BD = BC$，且$\angle ABD = 24^\circ$。求$\angle BAC$。
::: solution
**思路：**设$\angle ACB = x$，用$x$表示其他一切。

- $\angle ABC = x$（底角，$AB = AC$）。
- $\angle BDC = x$（三角形$BDC$的底角，$BD = BC$）。
- $\angle DBC = 180^\circ - 2x$（三角形$BDC$的内角和）。
- $\angle ABD = \angle ABC - \angle DBC = x - (180^\circ - 2x) = 3x - 180^\circ$。

所以$3x - 180^\circ = 24^\circ$，得$x = 68^\circ$，于是$\angle BAC = 180^\circ - 2 \cdot 68^\circ = 44^\circ$（三角形$ABC$的内角和）。

检验：$\angle DBC = 180^\circ - 136^\circ = 44^\circ$，且$\angle ABD + \angle DBC = 24^\circ + 44^\circ = 68^\circ = \angle ABC$。
:::
:::

::: example 两条角平分线的夹角 {#ex-bisectors}
三角形$ABC$中，$B$、$C$两处的角平分线交于$I$。求证：$\angle BIC = 90^\circ + \frac12\angle A$。
::: solution
**思路：**我们不知道$\angle B$和$\angle C$，但只需要它们的和，而三角形内角和恰好给出这个和。

用$A, B, C$表示三角形的三个内角。在三角形$IBC$中，$\angle IBC = \frac12 B$，$\angle ICB = \frac12 C$（角平分线把角分成两半）。由三角形$IBC$的内角和，

$$
\angle BIC = 180^\circ - \tfrac12(B + C) = 180^\circ - \tfrac12(180^\circ - A) = 90^\circ + \tfrac12 A.
$$

例如，若$\angle A = 50^\circ$，则无论另外两个角是多少，都有$\angle BIC = 115^\circ$。（点$I$是三角形内切圆的圆心，我们将在[[olympiad-geometry-1/circle-problems]]中遇到它。）
:::
:::

::: warning 不要相信图形的样子
“看起来是直角”或“这两条线看起来平行”都不是理由。手画的图从来都不精确，而题目常常故意设计成容易画出误导人的图。只能使用题目给出的条件和你已经证明的结论。如果需要两条直线平行，就证明内错角相等；如果需要某个角是$90^\circ$，就把它算出来。
:::

::: quiz
两条平行线被第三条直线所截。所成的八个角中有一个是$65^\circ$。下面哪一个也是这八个角之一？
- [ ] $25^\circ$
- [x] $115^\circ$
- [ ] $130^\circ$
- [ ] $295^\circ$
::: solution
在每个交点处，四个角依次是$65^\circ$、$115^\circ$、$65^\circ$、$115^\circ$（平角和对顶角），而平行线使两个交点处的角完全相同。所以只出现$65^\circ$和$115^\circ$。
:::
:::

## 多边形

::: theorem 多边形的角 {#thm-polygon}
$n$边凸多边形的内角和为$(n - 2) \cdot 180^\circ$。它的外角（每个顶点取一个）之和为$360^\circ$。
:::

::: proof
从一个顶点出发，向所有与它不相邻的顶点作对角线。这些对角线把多边形分成$n - 2$个三角形，这些三角形的角合起来恰好是多边形的全部内角。所以内角和为$(n - 2) \cdot 180^\circ$。

在每个顶点处，内角与外角在一条直线上，所以它们的和为$180^\circ$。$n$个顶点合起来是$n \cdot 180^\circ$，所以外角和为$n \cdot 180^\circ - (n - 2) \cdot 180^\circ = 360^\circ$。
:::

::: intuition 绕多边形走一圈
沿着多边形的边走一圈，在每个顶点处转弯。在每个顶点处你转过的角就是那里的外角；回到出发点时，你面朝的方向和开始时一样：你恰好转了一整圈。所以对每个凸多边形，外角和都是$360^\circ$。
:::

::: widget polygon
points: 0,0; 6,0; 8,4; 3,7; -1,4
angles: true
caption: 拖动五边形的顶点，观察五个内角。无论怎样改变形状（保持凸的），内角和始终是$540^\circ = 3 \cdot 180^\circ$。在脑子里从一个顶点画出两条对角线：它们把五边形分成三个三角形。
:::

::: example 正多边形 {#ex-regular}
一个正多边形的每个内角都是$156^\circ$。它有几条边？
::: solution
**思路：**用外角来做；无论$n$是多少，外角和总是$360^\circ$。

每个外角是$180^\circ - 156^\circ = 24^\circ$。$n$个外角都相等，和为$360^\circ$，所以$n = 360 / 24 = 15$。这个多边形有$15$条边。

用内角和检验：$(15 - 2) \cdot 180^\circ = 2340^\circ$，而$2340^\circ / 15 = 156^\circ$。
:::
:::

::: quiz
一个正多边形的每个外角都是$20^\circ$。它有几条边？
- [ ] $9$
- [ ] $16$
- [x] $18$
- [ ] $20$
::: solution
外角和为$360^\circ$，所以共有$360 / 20 = 18$个外角，每个顶点一个：$18$条边。
:::
:::

::: widget polygon
sides: 15
angles: true
caption: 一个$15$边的正多边形：每个内角是$156^\circ$，和[[#ex-regular]]一样。改变边数，检验这条规律：每个外角等于$360^\circ$除以边数，内角等于$180^\circ$减去外角。
:::

## 平行线间的折线

竞赛中一种非常常见的图形：两条平行线，一条路径从一条平行线走到另一条，中间拐了一个弯。添一条线——过拐点作已知两线的平行线——问题就迎刃而解。

::: theorem 折线法则 {#thm-bent}
直线$AB$与$CD$平行。点$E$在两线之间，并且与$A$、$C$在直线$BD$的同侧。那么

$$
\angle BED = \angle ABE + \angle CDE.
$$ {#eq-bent}
:::

::: proof
过$E$作$AB$的平行线（于是它也平行于$CD$），在这条线上、$B$和$D$的一侧取一点$F$。那么

- $\angle BEF = \angle ABE$（内错角，$EF \parallel AB$；$A$和$F$在$BE$的两侧），
- $\angle FED = \angle CDE$（内错角，$EF \parallel CD$）。

射线$EF$在$\angle BED$的内部，所以$\angle BED = \angle BEF + \angle FED = \angle ABE + \angle CDE$。
:::

要记住的图景是：拐点处“尖朝一边”的角，等于两条平行线处“尖朝另一边”的两个角之和。拐弯更多时，同样的思路给出：尖朝左的角之和等于尖朝右的角之和。这不必当作公式来背——过每个拐点作平行线，然后导角即可。

::: example 带数字的折线 {#ex-bend}
直线$AB$与$CD$平行，$E$在两线之间，位置如[[#thm-bent]]，$\angle ABE = 38^\circ$，$\angle BED = 85^\circ$。$\angle ABE$与$\angle CDE$的平分线交于两平行线之间的点$F$。求$\angle CDE$和$\angle BFD$。
::: solution
**思路：**两次使用[[#thm-bent]]——一次用于拐点$E$，再一次用于拐点$F$。

由[[#eq-bent]]，$85^\circ = 38^\circ + \angle CDE$，所以$\angle CDE = 47^\circ$。

由角平分线得$\angle ABF = 19^\circ$，$\angle CDF = 23.5^\circ$。路径$B \to F \to D$是同样两条平行线之间的另一条折线，并且$F$与$A$、$C$在$BD$的同侧（两条角平分线都从直线$BD$伸向这一侧）。所以再由[[#thm-bent]]，

$$
\angle BFD = \angle ABF + \angle CDF = 19^\circ + 23.5^\circ = 42.5^\circ.
$$

注意$42.5^\circ$恰好是$85^\circ$的一半。这不是巧合：无论这些角是多少，都有$\angle BFD = \frac12\angle ABE + \frac12\angle CDE = \frac12\angle BED$。
:::
:::

## 一道真正的题：五角星

现在我们可以回答本章开头的问题了。

::: example 五角星 {#ex-star}
用线段$AC$、$CE$、$EB$、$BD$、$DA$连接五个点$A, B, C, D, E$，构成一个以$A, B, C, D, E$为角尖的五角星。求证：五个角尖处的角之和为$180^\circ$。
::: solution
**思路：**把五个角尖处的角集中到一个三角形里。角尖$A$在一个三角形中；其余四个角可以两两搬过去，因为三角形内角和让我们能用一个外面的角代替两个角。

用$\hat A, \hat B, \dots$表示角尖处的角。线段$BE$与$AC$交于点$P$，与$AD$交于点$Q$，其中$P$离$B$较近，$Q$离$E$较近。

- 在三角形$PCE$中，$C$和$E$处的角就是角尖处的角$\hat C$和$\hat E$，所以$P$处的角为$\angle CPE = 180^\circ - \hat C - \hat E$。由于$A, P, C$共线，$\angle APE = 180^\circ - \angle CPE = \hat C + \hat E$。又因为$Q$在$PE$上，这个角就是$\angle APQ$。
- 同理，三角形$QBD$含有角尖处的角$\hat B$和$\hat D$，且$\angle AQP = \hat B + \hat D$。
- 在三角形$APQ$中：$\hat A + \angle APQ + \angle AQP = 180^\circ$。

把这些合起来，得$\hat A + \hat B + \hat C + \hat D + \hat E = 180^\circ$。证明中从未用到任何长度，所以它对每个五角星都成立，无论多歪。在正五角星中，每个角尖处的角是$36^\circ$，而$5 \cdot 36^\circ = 180^\circ$。
:::
:::

“三角形的两个内角之和等于第三个顶点处的外角”这一步用了两次。它叫做**三角形外角定理**，是下一章[[olympiad-geometry-1/triangle-facts]]的第一条结论。

::: remark 怎样写解答
一份好的导角解答是一串短行，每行的形式都是“角 = 值（理由）”，排列顺序保证每个用到的值都已经求出。只看图形和上面的各行，就应当能检查每一行。如果给未知角命了名，要写明（“设$\angle ACB = x$”），最后做一次检验。
:::

::: history
欧几里得（Euclid）约在公元前300年用希腊文写成的《几何原本》（*Elements*），在第一卷中证明了我们工具箱中的这些结论：命题29讲的是一条直线与两条平行线相交所成的角，命题32证明三角形的内角和等于两个直角，用的是一条与一边平行的直线，和[[#thm-basic]]中的证明很像。命题29的证明需要欧几里得著名的第五公设，即平行公设；两千年间，数学家们一直试图由其他公理证明这条公设。到了十九世纪，人们才明白为什么总是失败：存在一些相容的几何，在其中这条公设不成立，而在这些几何里，三角形的内角和**不**等于$180^\circ$。
:::

## 后续内容

导角几乎在后面每一章都会用到：在[[olympiad-geometry-1/triangle-facts]]中与等腰三角形和外角一起使用；在[[olympiad-geometry-1/congruence-tricks]]和[[olympiad-geometry-1/similar-triangles]]中用来为全等和相似三角形找相等的角；最重要的是在圆中，那里会同时出现许多相等的角（[[olympiad-geometry-1/circle-problems]]，以及后面的[[olympiad-geometry-2/cyclic-quadrilaterals]]）。

::: summary
- 导角一次求出一个角，每一步都写出理由（[[#def-chasing]]）。
- 工具箱：平角与周角、对顶角、平行线、三角形内角和、等腰三角形的底角（[[#thm-basic]]）。
- 如果没有角能直接求出，就设一个角为$x$，用$x$表示其他角，再找方程。
- 凸$n$边形的内角和为$(n - 2) \cdot 180^\circ$，外角和为$360^\circ$（[[#thm-polygon]]）。
- 平行线间的折线：过拐点作平行线（[[#thm-bent]]）。
- 不要从图上读角；最后要检验答案。
:::

## 习题

::: exercise 角的比 {level=1 check="80"}
一个三角形三个内角的比是$2 : 3 : 4$。求最大的角是多少度。
::: solution
三个角是$2k$、$3k$、$4k$，且$9k = 180^\circ$，所以$k = 20^\circ$，三个角是$40^\circ$、$60^\circ$、$80^\circ$。最大的角是$80^\circ$。
:::
:::

::: exercise 一个正多边形 {level=1 check="9"}
一个正多边形的每个内角都是$140^\circ$。它有几条边？
::: solution
每个外角是$180^\circ - 140^\circ = 40^\circ$，外角和为$360^\circ$，所以有$360 / 40 = 9$条边。
:::
:::

::: exercise 反过来用折线 {level=2 check="65"}
直线$AB$与$CD$平行，$E$在两线之间，并且与$A$、$C$在直线$BD$的同侧。若$\angle BED = 110^\circ$，$\angle ABE = 45^\circ$，求$\angle CDE$。
::: solution
**思路：**无论哪个角未知，[[#thm-bent]]都成立。

$110^\circ = 45^\circ + \angle CDE$，所以$\angle CDE = 65^\circ$。
:::
:::

::: exercise 由角平分线反推 {level=2 check="76"}
三角形$ABC$中，$B$、$C$两处的角平分线交于$I$，且$\angle BIC = 128^\circ$。求$\angle BAC$。
::: solution
**思路：**反过来使用[[#ex-bisectors]]中的公式。

$\angle BIC = 90^\circ + \frac12\angle A$，所以$\frac12 \angle A = 38^\circ$，$\angle A = 76^\circ$。
:::
:::

::: exercise 四倍 {level=2 check="10"}
一个正多边形的每个内角都是每个外角的四倍。这个多边形有几条边？
::: solution
**思路：**同一个顶点处的内角与外角之和为$180^\circ$。

设外角为$e$，则$4e + e = 180^\circ$，所以$e = 36^\circ$，边数为$360 / 36 = 10$。
:::
:::

::: exercise 三条相等的线段 {level=3 check="36"}
在三角形$ABC$中，$AB = AC$。边$AC$上的点$D$满足$AD = DB = BC$。求$\angle BAC$的度数。
::: hint
设$\angle BAC = x$，用$x$表示$\angle ABD$、$\angle BDC$、$\angle C$和$\angle ABC$。
:::
::: solution
**思路：**给未知角命名，然后逐个利用等腰三角形。

设$\angle BAC = x$。

- $\angle ABD = x$（底角，$DA = DB$）。
- $\angle ADB = 180^\circ - 2x$（三角形$ABD$的内角和），所以$\angle BDC = 2x$（直线$ADC$上的平角）。
- $\angle BCD = \angle BDC = 2x$（底角，$BD = BC$）。
- $\angle ABC = \angle ACB = 2x$（底角，$AB = AC$）。

由三角形$ABC$的内角和得$x + 2x + 2x = 180^\circ$，所以$x = 36^\circ$。这个三角形的三个角是$36^\circ$、$72^\circ$、$72^\circ$——它会在[[olympiad-geometry-1/similar-triangles]]中再次出现，并引出黄金比。
:::
:::

::: exercise 最多几个锐角？ {level=3 check="3"}
一个凸多边形最多能有几个锐角内角？证明你的答案。
::: hint
内角是锐角，意味着外角很大。
:::
::: solution
**思路：**用外角来计数，因为外角和是确切知道的。

如果某个顶点处的内角是锐角（小于$90^\circ$），那么那里的外角大于$90^\circ$。所有外角都是正的，和为$360^\circ$（[[#thm-polygon]]）。如果有四个内角是锐角，仅这四个外角之和就大于$4 \cdot 90^\circ = 360^\circ$——不可能。所以最多有$3$个锐角。

三个是可以做到的：等边三角形的三个角都是$60^\circ$。（边数更多时也可以有三个：例如四个角为$80^\circ, 80^\circ, 80^\circ, 120^\circ$的四边形。）答案是$3$。
:::
:::

::: exercise 高与角平分线 {level=3}
在锐角三角形$ABC$中，$\angle B > \angle C$，从$A$引的高与$BC$交于$H$，$\angle A$的平分线与$BC$交于$L$。求证：$\angle HAL = \frac12(\angle B - \angle C)$。
::: hint
用角$B$和$C$表示$\angle BAH$和$\angle BAL$。
:::
::: solution
**思路：**两条线都从$A$出发，所以比较它们与同一条边$AB$所成的角。

用$A, B, C$表示三角形的三个内角。

- 在直角三角形$ABH$中，$\angle BAH = 90^\circ - B$。
- $\angle BAL = \frac12 A = \frac12(180^\circ - B - C) = 90^\circ - \frac12(B + C)$。

由于$B > C$，有$B > \frac12(B + C)$，所以$\angle BAH < \angle BAL$：高位于$AB$与角平分线之间。因此

$$
\angle HAL = \angle BAL - \angle BAH = 90^\circ - \tfrac12(B + C) - 90^\circ + B = \tfrac12(B - C).
$$

特别地，$H$与$L$重合当且仅当$B = C$，即三角形是$AB = AC$的等腰三角形。
:::
:::
