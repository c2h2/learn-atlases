随便画一个四边形——又长又窄的、歪歪扭扭的、毫无特别之处的都行——标出它四条边的中点，再依次把它们连起来。中间得到的图形总是平行四边形。你可以在十张图上、甚至一百张图上检验，它从来不会出错。但是你怎样才能**确信**它对每一个四边形都成立，包括那些从来没有人画过的四边形呢？

测量解决不了这个问题：测量永远不会绝对精确，而且四边形有无穷多个。能解决问题的是**证明**——一条推理的链条，从我们已经知道的事实出发，经过一步步不可能出错的推理到达结论。这一课你将学习怎样写几何证明：怎样书写格式，哪些理由可以使用，以及全等三角形和相似三角形怎样承担大部分工作。在这个过程中我们会证明三条有用的定理，其中包括关于中点的那一条。

## 什么是证明

::: definition 证明 {#def-proof}
一个命题的**证明**是一串语句，其中每一句或者是

- 题目中**已知**的条件，
- 一个**定义**（例如“平行四边形的两组对边分别平行”），或者
- 由前面的语句根据一个**已经证明的结论**（关于角的事实、全等的判定、圆的定理……）推出的事实，

并且最后一句就是我们要得到的结论。已知条件之后的每一句都要注明它的**理由**。
:::

一个好的几何证明分三部分书写。

1. **已知：** 我们知道什么，用符号写出。画一张清楚的、标好字母的图，并在图上标出已知条件。
2. **求证：** 我们要证明什么，用符号写出。
3. **证明：** 按顺序写出各个语句，每句都用文字或在括号里注明理由。

下面是可以使用的理由。它们都来自[[geometric-reasoning/parallel-lines]]、[[geometric-reasoning/congruence]]、[[similarity-circles-vectors/similarity]]和[[similarity-circles-vectors/circle-theorems]]。

| 类型 | 常用理由 |
|---|---|
| 直线与角 | 邻补角（平角上的角）之和为$180^\circ$；周角为$360^\circ$；对顶角相等 |
| 平行线 | 内错角相等；同位角相等；同旁内角之和为$180^\circ$ |
| 三角形 | 三角形内角和为$180^\circ$；三角形的外角等于与它不相邻的两个内角之和；等腰三角形的两个底角相等 |
| 全等 | SSS、SAS、ASA、HL——然后用“全等三角形的对应部分相等” |
| 相似 | AA、三边成比例、两边成比例且夹角相等——然后用“对应边成比例” |
| 圆 | 圆的定理，每条都写出全称 |

::: warning 证明出错的三种方式
- **从图上读出结论。** 图能提示什么可能成立，却证明不了任何东西。两条**看起来**平行的直线，或者一个**看起来**是$90^\circ$的角，未必真是这样。只能使用已知的或已经证明的事实。
- **把要证明的结论当作条件。** 如果题目要你证明$AB = AC$，那么在证明中任何地方都不能用$AB = AC$——即使是藏在“这个三角形是等腰三角形”里也不行。
- **用例子检验。** 测量一张图，或者给角代入具体的数，只能说明结论在那一种情形下成立。证明必须对题目允许的每一种情形都成立，所以要用字母来推理。
:::

::: intuition 倒着想，顺着写
大多数证明都是从结论出发**倒着**找到的。问自己：“要得出这个结论，我需要知道什么？”要证明两条线段相等，可能需要两个包含它们的全等三角形；要证明这两个三角形全等，需要三组对应相等的条件；其中哪些是已知的，哪些可以由平行线或圆的定理推出？在草稿上画出这个思路。然后**顺着**写证明，从已知条件出发，使每一句都只依赖它前面的语句。按发现顺序写出来的证明往往很难读懂。
:::

::: example 两条角平分线 {#ex-bisectors}
$ABCD$是平行四边形。$A$处和$B$处的角平分线相交于$P$。证明$\angle APB = 90^\circ$。
::: solution
**已知：** $ABCD$是平行四边形；$AP$平分$\angle DAB$；$BP$平分$\angle ABC$。

**求证：** $\angle APB = 90^\circ$。

**证明。** 记$\angle DAB = 2a$，$\angle ABC = 2b$。则

1. $\angle PAB = a$，$\angle PBA = b$（角平分线的定义）。
2. $AD \parallel BC$（平行四边形的定义），所以$2a + 2b = 180^\circ$（同旁内角之和为$180^\circ$），因此$a + b = 90^\circ$。
3. 在三角形$APB$中：$\angle APB = 180^\circ - a - b$（三角形内角和为$180^\circ$）$= 180^\circ - 90^\circ = 90^\circ$。

我们用的是字母$a$和$b$，而不是具体的数，所以这个证明对每一个平行四边形都成立。
:::
:::

## 用全等三角形证明

要证明两条线段或两个角相等，一个很好的思路是：找到包含它们的两个三角形，证明这两个三角形全等，然后得出对应部分相等。先选定三角形，再列出三组对应相等的条件并逐一注明理由，最后写出判定方法。

::: theorem 平行四边形的对角线 {#thm-diagonals}
平行四边形的对角线互相平分。
:::

::: proof
**已知：** $ABCD$是平行四边形，对角线$AC$和$BD$相交于$X$。**求证：** $AX = XC$，$BX = XD$。

1. $AB \parallel DC$（平行四边形的定义）。
2. $\angle XAB = \angle XCD$（内错角，$AB \parallel DC$，截线为$AC$）。
3. $\angle XBA = \angle XDC$（内错角，$AB \parallel DC$，截线为$BD$）。
4. $AB = DC$（平行四边形的对边相等；证明见习题）。
5. 所以$\triangle XAB \cong \triangle XCD$（ASA），因此$AX = CX$，$BX = DX$（全等三角形的对应边相等）。
:::

::: widget polygon
points: 0,0; 6,0; 8,4; 2,4
diagonals: true
lengths: true
caption: 一个平行四边形及其对角线。它们的交点是$(4, 2)$，正是两条对角线的中点，与[[#thm-diagonals]]所说的一致。拖动一个顶点：一旦图形不再是平行四边形（图中会显示它是什么图形），对角线一般就不再互相平分。
:::

::: example 到底边中点的线段 {#ex-isosceles}
三角形$ABC$中$AB = AC$，$M$是$BC$的中点。证明$AM$垂直于$BC$。
::: solution
**已知：** $AB = AC$；$BM = MC$。**求证：** $\angle AMB = 90^\circ$。

1. $AB = AC$（已知）。
2. $BM = CM$（$M$是$BC$的中点）。
3. $AM$是三角形$ABM$和$ACM$的公共边。
4. 所以$\triangle ABM \cong \triangle ACM$（SSS）。
5. 因此$\angle AMB = \angle AMC$（全等三角形的对应角相等）。
6. $\angle AMB + \angle AMC = 180^\circ$（邻补角），所以$2\angle AMB = 180^\circ$，$\angle AMB = 90^\circ$。
:::
:::

::: example 正方形中的两条线段 {#ex-square}
$ABCD$是正方形。$E$是$BC$上一点，$F$是$CD$上一点，$BE = CF$。证明$AE = BF$，并且$AE$垂直于$BF$。
::: solution
**全等。** 比较三角形$ABE$和$BCF$。

1. $AB = BC$（正方形的边）。
2. $\angle ABE = \angle BCF = 90^\circ$（正方形的角）。
3. $BE = CF$（已知）。
4. 所以$\triangle ABE \cong \triangle BCF$（SAS），因此$AE = BF$，$\angle BAE = \angle CBF$（对应部分）。

**垂直。** 设$AE$和$BF$相交于$G$，记$x = \angle BAE = \angle CBF$。

5. $\angle ABG = \angle ABC - \angle CBF = 90^\circ - x$。
6. 在三角形$ABG$中：$\angle AGB = 180^\circ - \angle GAB - \angle ABG = 180^\circ - x - (90^\circ - x) = 90^\circ$（三角形内角和）。

所以$AE \perp BF$。
:::
:::

::: quiz
一个学生用“$\angle A = \angle P$，$\angle B = \angle Q$，$\angle C = \angle R$”证明两个三角形全等。错在哪里？
- [ ] 没有错：三个条件总是足够的。
- [x] 三个角分别相等只能说明两个三角形相似，而不是全等；至少需要一组边相等。
- [ ] 角应该按别的顺序列出。
- [ ] 永远不能用角来证明全等。
::: solution
三个角分别相等的三角形可以大小不同，所以AAA只是**相似**的条件。ASA另外要求一组对应边相等，才能证明全等。
:::
:::

## 用相似三角形证明

当证明涉及线段的**比**或**积**时，要找相似三角形。像$AX \cdot XB = CX \cdot XD$这样的乘积其实是改头换面的比：它说的是$\dfrac{AX}{CX} = \dfrac{XD}{XB}$。

::: theorem 三角形中位线定理 {#thm-midpoint}
连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。
:::

::: proof
**已知：** 在三角形$ABC$中，$M$是$AB$的中点，$N$是$AC$的中点。**求证：** $MN \parallel BC$，$MN = \tfrac12 BC$。

1. $\dfrac{AM}{AB} = \dfrac12$，$\dfrac{AN}{AC} = \dfrac12$（$M$、$N$是中点）。
2. $\angle MAN = \angle BAC$（公共角）。
3. 所以$\triangle AMN \sim \triangle ABC$（两边成比例且夹角相等），相似比为$\tfrac12$。
4. 因此$MN = \tfrac12 BC$（对应边），$\angle AMN = \angle ABC$（相似三角形的对应角相等）。
5. $\angle AMN$和$\angle ABC$是直线$AB$截$MN$和$BC$所成的同位角，它们相等，所以$MN \parallel BC$。
:::

现在可以解决这一课开头的谜题了。

::: example 中点四边形 {#ex-varignon}
$ABCD$是任意四边形，$P$、$Q$、$R$、$S$分别是$AB$、$BC$、$CD$、$DA$的中点。证明$PQRS$是平行四边形。
::: solution
连接对角线$AC$。

1. 在三角形$ABC$中，$P$和$Q$是$AB$和$BC$的中点，所以$PQ \parallel AC$，$PQ = \tfrac12 AC$（三角形中位线定理）。
2. 在三角形$ADC$中，$S$和$R$是$AD$和$DC$的中点，所以$SR \parallel AC$，$SR = \tfrac12 AC$（三角形中位线定理）。
3. 因此$PQ \parallel SR$（都平行于$AC$），$PQ = SR$（都等于$\tfrac12 AC$）。
4. 一组对边平行且相等的四边形是平行四边形，所以$PQRS$是平行四边形。

这个论证从来没有用到$ABCD$的形状，所以它对每一个四边形都成立——这个结论叫做**瓦里尼翁定理**。
:::
:::

::: widget polygon
points: 4,0; 7,3; 3.5,5; 0.5,2
lengths: true
caption: 这个图形的顶点是以$(0, 0)$、$(8, 0)$、$(6, 6)$和$(1, 4)$为顶点的四边形各边的中点。它的对边长度相等，图中显示它是平行四边形。长为$4.24$的两条边是从$(0, 0)$到$(6, 6)$的对角线的一半，这条对角线长$\sqrt{72} \approx 8.49$，正如三角形中位线定理所说。
:::

::: theorem 相交弦定理 {#thm-chords}
如果圆的两条弦$AB$和$CD$相交于圆内一点$X$，那么

$$
AX \cdot XB = CX \cdot XD.
$$ {#eq-chords}
:::

::: proof
连接$AC$和$DB$，比较三角形$AXC$和$DXB$。

1. $\angle AXC = \angle DXB$（对顶角）。
2. $\angle CAB = \angle CDB$（同弧所对的圆周角相等，它们都是弧$CB$所对的角），即$\angle XAC = \angle XDB$。
3. 所以$\triangle AXC \sim \triangle DXB$（AA），其中$A \leftrightarrow D$，$X \leftrightarrow X$，$C \leftrightarrow B$。
4. 因此$\dfrac{AX}{DX} = \dfrac{XC}{XB}$（相似三角形的对应边成比例）。
5. 两边同乘$DX \cdot XB$，得$AX \cdot XB = CX \cdot XD$。
:::

::: example 运用相交弦定理 {#ex-chords}
圆的弦$AB$和$CD$相交于$X$。$AX = 4$ cm，$XB = 6$ cm，$CX = 3$ cm。求$XD$和弦$CD$的长。
::: solution
由[[#thm-chords]]，$AX \cdot XB = CX \cdot XD$，所以

$$
4 \times 6 = 3 \times XD \quad\Longrightarrow\quad XD = \frac{24}{3} = 8 \text{ cm}.
$$

弦$CD = CX + XD = 3 + 8 = 11$ cm。
:::
:::

::: intuition 为什么乘积不变
固定点$X$，让一条弦绕它转动。弦的一部分变短时，另一部分恰好按适当的比例变长：经过$X$的每条弦被分成的两段之积都相同。在[[olympiad-geometry-2/power-of-a-point]]中，这个乘积叫做点$X$的**幂**，它是竞赛几何中的有力工具。
:::

## 逆命题与反例

许多定理具有“如果$P$，那么$Q$”的形式。把两部分交换，就得到一个新的命题。

::: definition 逆命题 {#def-converse}
命题“如果$P$，那么$Q$”的**逆命题**是“如果$Q$，那么$P$”。一个命题和它的逆命题是不同的命题：一个可以是真的，另一个却是假的。如果两者都真，我们说“$P$当且仅当$Q$”。
:::

要说明一个命题是**假**的，一个**反例**就够了：只要有一种情形，“如果”部分成立而“那么”部分不成立。

::: example 真的和假的逆命题 {#ex-converse}
写出下列每个命题的逆命题，并判断它是否为真。

(a) 如果一个四边形是正方形，那么它的对角线相等。

(b) 如果一个三角形在$C$处是直角，那么$AC^2 + BC^2 = AB^2$。
::: solution
(a) 逆命题：“如果一个四边形的对角线相等，那么它是正方形。”这是**假**的。反例：$2$ cm × $4$ cm的长方形对角线相等（由勾股定理，都是$\sqrt{20}$ cm），但它不是正方形。

(b) 逆命题：“如果在三角形$ABC$中$AC^2 + BC^2 = AB^2$，那么$C$处的角是直角。”这是**真**的：它就是[[geometric-reasoning/pythagoras]]中的勾股定理的逆定理。证明：作一个两条直角边为$AC$和$BC$的直角三角形；由勾股定理，它的斜边是$\sqrt{AC^2 + BC^2} = AB$，所以它与$\triangle ABC$全等（SSS），$C$处的角是$90^\circ$。
:::
:::

::: quiz
下面哪一个是命题“如果一个四边形的四条边相等，那么它是正方形”的反例？
- [ ] 边长$3$ cm的正方形。
- [x] 边长$3$ cm、角为$60^\circ$和$120^\circ$的菱形。
- [ ] $3$ cm × $5$ cm的长方形。
- [ ] 边长为$3$、$3$、$5$、$5$ cm的筝形。
::: solution
反例必须满足“如果”部分（四条边相等），并且不满足“那么”部分（不是正方形）。菱形两者都做到了。正方形两部分都满足，长方形和筝形没有四条相等的边，所以它们对这个命题什么也说明不了。
:::
:::

::: remark 你已经见过的逆命题
这门课中有几个事实是双向成立的：一个四边形的对角之和为$180^\circ$，**当且仅当**它内接于圆；连接圆心与弦上一点的直线垂直于弦，当且仅当它经过弦的中点。使用逆命题时要说明：“对角之和为$180^\circ$，所以$ABCD$四点共圆（圆内接四边形定理的逆定理）”。
:::

::: history
欧几里得（Euclid）约公元前$300$年写成的《几何原本》（*Elements*）为证明确立了延续两千多年的模式：先列出少量定义和**公理**（不加证明而接受的事实），然后是数以百计的定理，每条定理都由公理和它前面的定理证明。后来的数学家发现了一些小漏洞——欧几里得的有些步骤依赖于图中显示的情况，例如两个圆相交。$1899$年，希尔伯特（David Hilbert）出版了《几何基础》（*Foundations of Geometry*），给出了一套完整的公理，由它们可以证明欧几里得的每一条定理，完全不必看图。
:::

## 后续内容

写出清楚的证明是在数学各处都用得到的技能，不只在几何中：[[sequences-and-proof/proof]]和[[sequences-and-proof/proof-by-contradiction]]把同样的严格要求用于数和代数。在[[similarity-circles-vectors/vector-geometry]]中，你将用向量代替三角形，再一次证明三角形中位线定理和瓦里尼翁定理。竞赛几何从[[olympiad-geometry-1/congruence-tricks]]开始，正是由这一课中的这些手法构成的。

::: summary
- **证明**是一串语句，每一句或是已知条件，或是定义，或由已经证明的结论推出，最后一句是我们要的结论。
- 按**已知**、**求证**、**证明**的格式书写，每一步都写理由；不要从图上读出事实，也不要把结论当作条件。
- 要证明线段或角相等，就找**全等三角形**（SSS、SAS、ASA、HL），再利用对应部分相等。
- 对于线段的比和积，就找**相似三角形**（AA、三边成比例、两边成比例且夹角相等）。
- 平行四边形的对角线互相平分；三角形中位线定理：$MN \parallel BC$，$MN = \tfrac12 BC$。
- 相交弦定理：$AX \cdot XB = CX \cdot XD$。
- “如果$P$，那么$Q$”的**逆命题**是“如果$Q$，那么$P$”；它需要单独证明，而一个**反例**就能说明一个命题是假的。
:::

## 习题

::: exercise 相交弦 {level=1 check="10"}
弦$AB$和$CD$相交于$X$，$AX = 5$ cm，$XB = 8$ cm，$CX = 4$ cm。求$XD$。
::: solution
$AX \cdot XB = CX \cdot XD$（相交弦定理），所以$5 \times 8 = 4 \times XD$，$XD = \dfrac{40}{4} = 10$ cm。
:::
:::

::: exercise 三角形中位线定理 {level=1 check="7"}
在三角形$ABC$中，$BC = 14$ cm。$M$是$AB$的中点，$N$是$AC$的中点。求$MN$。
::: solution
由三角形中位线定理，$MN = \tfrac12 BC = 7$ cm。
:::
:::

::: exercise 写出逆命题 {level=1}
写出命题“如果$AB$是圆的直径，$P$在圆上，那么$\angle APB = 90^\circ$”的逆命题。你认为这个逆命题是真的吗？
::: solution
逆命题：“如果$A$、$B$、$P$在一个圆上，并且$\angle APB = 90^\circ$，那么$AB$是直径。”它是真的：$AB$所对的圆心角是$2 \times 90^\circ = 180^\circ$（圆心角等于圆周角的两倍），所以$A$、$O$、$B$在一条直线上，$AB$经过圆心。
:::
:::

::: exercise 平行四边形的对边 {level=2}
$ABCD$是平行四边形。连接对角线$AC$，证明$AB = CD$，$AD = CB$。
::: solution
比较三角形$ABC$和$CDA$。

1. $\angle BAC = \angle DCA$（内错角，$AB \parallel DC$）。
2. $\angle BCA = \angle DAC$（内错角，$AD \parallel BC$）。
3. $AC$是公共边。
4. 所以$\triangle ABC \cong \triangle CDA$（ASA），$AB = CD$，$BC = DA$（全等三角形的对应边相等）。
:::
:::

::: exercise 弦的未知部分 {level=2 check="3"}
弦$AB$和$CD$相交于$X$。$AX = x$ cm，$XB = (x + 5)$ cm，$CX = 6$ cm，$XD = 4$ cm。求$x$。
::: solution
由相交弦定理，$x(x + 5) = 6 \times 4 = 24$，所以$x^2 + 5x - 24 = 0$，因式分解得$(x + 8)(x - 3) = 0$。长度是正数，所以$x = 3$。
:::
:::

::: exercise 等腰三角形中相等的线段 {level=2}
三角形$ABC$中$AB = AC$。$D$在$AB$上，$E$在$AC$上，$BD = CE$。证明$BE = CD$。
::: hint
比较三角形$DBC$和$ECB$。
:::
::: solution
1. $BD = CE$（已知）。
2. $\angle DBC = \angle ECB$（等腰三角形$ABC$的底角）。
3. $BC$是公共边。
4. 所以$\triangle DBC \cong \triangle ECB$（SAS），$CD = BE$（全等三角形的对应边相等）。
:::
:::

::: exercise 切割线定理 {level=3}
从圆外一点$T$引圆的切线，切点为$A$；经过$T$的一条直线与圆相交于$B$和$C$，$B$在$T$和$C$之间。证明$TA^2 = TB \cdot TC$。
::: hint
比较三角形$TAB$和$TCA$。哪条圆的定理给出第二组相等的角？
:::
::: solution
1. $\angle ATB = \angle CTA$（$T$处的公共角）。
2. $\angle TAB = \angle ACB$（弦切角定理：切线$TA$与弦$AB$所成的角等于另一侧弓形内的圆周角），即$\angle TAB = \angle TCA$。
3. 所以$\triangle TAB \sim \triangle TCA$（AA），其中$T \leftrightarrow T$，$A \leftrightarrow C$，$B \leftrightarrow A$。
4. 因此$\dfrac{TA}{TC} = \dfrac{TB}{TA}$（对应边成比例），两边同乘$TA \cdot TC$，得$TA^2 = TB \cdot TC$。
:::
:::

::: exercise 运用切割线定理 {level=3 check="6"}
从点$T$引圆的切线$TA$，经过$T$的一条直线与圆相交于$B$和$C$，$TB = 4$ cm，$BC = 5$ cm。求$TA$。
::: hint
利用上一题的结论。$TC$是多少？
:::
::: solution
$TC = TB + BC = 4 + 5 = 9$ cm。由切割线定理，$TA^2 = TB \cdot TC = 4 \times 9 = 36$，所以$TA = 6$ cm。
:::
:::

::: exercise 角平分线定理 {level=3}
在三角形$ABC$中，$A$处的角平分线与$BC$相交于$D$。证明$\dfrac{BD}{DC} = \dfrac{AB}{AC}$。
::: hint
过$C$作$DA$的平行线，延长$BA$（越过$A$）与它相交于$E$。证明三角形$ACE$是等腰三角形。
:::
::: solution
设过$C$且平行于$AD$的直线与$BA$越过$A$的延长线相交于$E$。记$\angle BAD = \angle DAC = \alpha$（$AD$平分这个角）。

1. $\angle ACE = \angle DAC = \alpha$（内错角，$AD \parallel EC$，截线为$AC$）。
2. $\angle AEC = \angle BAD = \alpha$（同位角，$AD \parallel EC$，截线为$BE$）。
3. 所以$\triangle ACE$在$C$处和$E$处的两个角相等，$AE = AC$（等角对等边）。
4. 在三角形$BEC$中，$AD$平行于$EC$，所以$\triangle BAD \sim \triangle BEC$（AA：公共角$B$，以及$A$处和$E$处的同位角）。因此$\dfrac{BD}{BC} = \dfrac{BA}{BE}$，又因为$BC = BD + DC$，$BE = BA + AE$，这给出$\dfrac{BD}{DC} = \dfrac{BA}{AE}$。（交叉相乘：$BD(BA + AE) = BA(BD + DC)$，所以$BD \cdot AE = BA \cdot DC$。）
5. 利用第3步中的$AE = AC$：$\dfrac{BD}{DC} = \dfrac{AB}{AC}$。
:::
:::
