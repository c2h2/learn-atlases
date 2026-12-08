同一家工厂生产的两个组装书架，把一块板子叠在另一块上，它们完全重合——每条边、每个角、每个孔都对得上。在几何中，像这样能完全重合的图形叫做**全等**图形。对于三角形，有一条了不起的捷径：你不必检查全部六个量（三条边和三个角）。选得好的三个量就够了，另外三个量随之确定。

这条捷径是几何证明的主要工具。在[[geometric-reasoning/constructions]]和[[geometric-reasoning/loci]]中我们用过它，并答应以后再解释；这一课兑现这个承诺，然后用全等证明关于等腰三角形、平行四边形和筝形的一些结论，这些结论你到目前为止只是观察到而已。

## 全等图形 {#sec-congruent}

::: definition 全等 {#def-congruent}
如果一个图形经过平移（滑动）、旋转（转动）和轴对称（翻折）的组合能与另一个图形完全重合，这两个图形就叫做**全等**的。全等图形的形状和大小都相同：所有对应的边相等，所有对应的角相等。
:::

对于三角形，我们写作$\triangle ABC \equiv \triangle PQR$，读作“三角形$ABC$全等于三角形$PQR$”。**字母的顺序很重要**：它说明$A$与$P$对应，$B$与$Q$对应，$C$与$R$对应。所以这个式子立刻告诉你

$$
AB = PQ, \quad BC = QR, \quad CA = RP, \quad \angle A = \angle P, \quad \angle B = \angle Q, \quad \angle C = \angle R.
$$

镜像也算全等：同样大小的左鞋和右鞋是全等图形，因为经过一次轴对称，一只就能与另一只重合。

::: example 读全等式 {#ex-reading}
$\triangle ABC \equiv \triangle XYZ$，$AB = 7$ cm，$BC = 9$ cm，$\angle B = 48°$，$\angle C = 70°$。求$YZ$、$XY$和$\angle X$。
::: solution
字母按顺序对应：$A \leftrightarrow X$，$B \leftrightarrow Y$，$C \leftrightarrow Z$。

- $YZ$与$BC$对应，所以$YZ = 9$ cm。
- $XY$与$AB$对应，所以$XY = 7$ cm。
- $\angle X$与$\angle A = 180° - 48° - 70° = 62°$对应（三角形内角和），所以$\angle X = 62°$。
:::
:::

## 四种判定条件 {#sec-conditions}

三角形的哪三个量能把它确定下来？想一想像[[geometric-reasoning/constructions]]中那样作出它。如果作图只能得到一个三角形（不计它的镜像），那么具有这三个量的任意两个三角形一定全等。

::: theorem 三角形全等的判定 {#thm-conditions}
如果下列任一条成立，两个三角形就全等：

- **SSS（边边边）**：一个三角形的三条边与另一个三角形的三条边分别相等；
- **SAS（边角边）**：两边及其**夹角**分别相等；
- **ASA（角边角）**：两角及其夹边分别相等（或者**AAS（角角边）**：两角及任意一组对应边分别相等）；
- **HL（斜边、直角边）**：两个都是直角三角形，斜边相等，并且另一组边（直角边）相等。
:::

::: proof
**SSS、SAS和ASA。** 每组数据都通过作图确定了三角形。对于SAS，画出第一条边$AB$；$A$处的已知角确定了第二条边的方向，它的长度确定了第三个顶点$C$，所以没有别的选择。对于ASA，画出边$AB$；两个角确定了另外两条边的方向，两条不平行的直线恰好相交于一点。对于SSS，以$A$和$B$为圆心的弧恰好相交于两点，$AB$两侧各一个，它们给出的两个三角形关于$AB$互为镜像。在每种情形下，如果第二个三角形有同样的数据，就把它的第一条边放到$AB$上（通过平移和旋转，必要时再加一次轴对称）：它的第三个顶点一定落在同一点上，所以两个三角形完全重合。

**AAS。** 如果两个角分别相等，那么第三个角也相等，因为每个第三角都是$180°$减去另外两个角。于是这条边夹在两个已知角之间，可以用ASA。

**HL。** 设三角形$ABC$和$DEF$在$B$和$E$处是直角，$AC = DF$，$AB = DE$。必要时把$DEF$翻折过来，把它放在$ABC$旁边，使$DE$与$AB$重合，$F$落在$AB$另一侧（与$C$不同侧）的点$F'$处。$B$处的两个直角合起来是$180°$，所以$C$、$B$、$F'$在一条直线上。这时三角形$ACF'$中$AC = AF'$，所以它是等腰三角形，它在$C$和$F'$处的底角相等（见下面的[[#thm-isosceles]]，它的证明只用到SAS）。所以三角形$ABC$和$AF'B$在$C$和$F'$处的角相等，在$B$处都是直角，并且$AC = AF'$：由AAS，它们全等。
:::

字母要仔细读。在SAS中，角是两条边**之间的**那个角（夹角）；在HL中，“H”表示斜边，即直角所对的边，“L”表示直角边。

::: widget polygon
points: 0,0; 6,0; 2,4
lengths: true
angles: true
caption: 拖动三角形的顶点，观察边和角。确定两条边和它们的夹角，比如$5$、$6$和它们的夹角：你会发现具有这三个量的三角形只有一个（以及它的镜像）——这就是SAS。
:::

::: warning AAA和SSA不是判定条件
**AAA**：三个角分别相等的两个三角形形状相同，但大小不一定相同——一个可能是另一个的放大。这样的三角形是**相似**的，而不是全等的。

**SSA**：两边及其中一边的对角（**不是**夹角）不能确定一个三角形。在下图中，$A$处的角是$30°$，$AB = 8$；当$BC = 5$时，$C$有两个可能的位置，得到两个不同的三角形。绝不要用“SSA”作理由。（HL是“边边角”中唯一成立的特殊情形，因为那个角是直角。）
:::

::: widget plot
f: tan(pi/6)*x; 4 + sqrt(r^2 - (x - 4*sqrt(3))^2); 4 - sqrt(r^2 - (x - 4*sqrt(3))^2)
sliders: r=5:3:9:0.1
x: -1, 13
y: -2, 9
equal: true
hlines: 0
points: 0,0; 6.928,4; 3.928,0; 9.928,0
labels: 与$x$轴成$30°$的边$AB$; 以$B$为圆心、$BC$为半径的圆（上）; 以$B$为圆心、$BC$为半径的圆（下）
caption: $A$是原点，第三条边在$x$轴上，$B$与$A$相距$8$个单位，方向与$x$轴成$30°$。如果$BC = r$，这个圆表示$C$可能在的位置。当$r = 5$时，圆与$x$轴相交两次（已标出）：同样的SSA数据给出两个不同的三角形。$r$取哪些值时只有一个三角形？
:::

::: example 用哪个条件？ {#ex-which}
对每一对三角形，说出它们是否一定全等；如果是，给出判定条件。

(a) $\triangle ABC$：$AB = 5$，$BC = 7$，$\angle B = 40°$。$\triangle DEF$：$DE = 5$，$EF = 7$，$\angle E = 40°$。

(b) $\triangle PQR$：$\angle P = 50°$，$\angle Q = 60°$，$QR = 8$。$\triangle XYZ$：$\angle X = 50°$，$\angle Y = 60°$，$YZ = 8$。

(c) $\triangle KLM$和$\triangle STU$的角都是$35°$、$65°$和$80°$。
::: solution
(a) 在两个三角形中，$40°$的角都夹在两条已知边之间：全等，**SAS**，$\triangle ABC \equiv \triangle DEF$。

(b) 两个角和一条对应边（$QR$是$\angle P$的对边，$YZ$是$\angle X$的对边）：全等，**AAS**，$\triangle PQR \equiv \triangle XYZ$。

(c) 只给出了角（AAA）。两个三角形形状相同，但大小可能不同，所以不一定全等。
:::
:::

::: quiz
两个直角三角形的斜边都是$13$ cm，另一条边都是$5$ cm。它们全等吗？
- [x] 全等，根据HL
- [ ] 全等，根据SAS
- [ ] 不全等，因为SSA不是判定条件
- [ ] 只有朝向相同时才全等
::: solution
一个直角、相等的斜边和另一组相等的边：这就是HL。镜像也算全等，所以朝向无关紧要。
:::
:::

## 用全等三角形证明 {#sec-proofs}

全等证明有一个标准的格式：

1. 说出两个三角形，顶点按对应顺序写。
2. 列出三组相等的边或角，每组都写理由（已知、公共边、对顶角、内错角……）。
3. 写出判定条件：“所以$\triangle \ldots \equiv \triangle \ldots$（SAS）”。
4. 推出你要的结论：“所以$\ldots = \ldots$（全等三角形的对应边/对应角相等）”。

::: theorem 等腰三角形的底角 {#thm-isosceles}
如果一个三角形有两条边相等，那么它们所对的角相等。反过来，如果一个三角形有两个角相等，那么它们所对的边相等。
:::

::: proof
设$AB = AC$。把三角形$ABC$与反过来读的它自己——三角形$ACB$——作比较：

- $AB = AC$（已知），
- $\angle BAC = \angle CAB$（同一个角），
- $AC = AB$（已知）。

所以$\triangle ABC \equiv \triangle ACB$（SAS）。按顺序对应顶点，$B$与$C$对应，所以$\angle ABC = \angle ACB$。

再证逆命题，设$\angle B = \angle C$。那么三角形$ABC$和$ACB$中$\angle B = \angle C$，公共边$BC = CB$，$\angle C = \angle B$，所以它们全等（ASA），$AB = AC$。
:::

::: example 平行四边形的对角线 {#ex-parallelogram}
$ABCD$是平行四边形：$AB \parallel DC$，$AD \parallel BC$。证明$AB = DC$，$AD = BC$。
::: solution
画对角线$AC$，比较三角形$ABC$和$CDA$。

- $\angle BAC = \angle DCA$（内错角，$AB \parallel DC$，截线为$AC$）。
- $AC = CA$（公共边）。
- $\angle BCA = \angle DAC$（内错角，$AD \parallel BC$，截线为$AC$）。

所以$\triangle ABC \equiv \triangle CDA$（ASA）。对应顶点：$A \leftrightarrow C$，$B \leftrightarrow D$，$C \leftrightarrow A$。因此$AB = CD$，$BC = DA$（全等三角形的对应边相等）。平行四边形的对边相等；同一组全等还说明对角$\angle B$和$\angle D$也相等。
:::
:::

::: example 平行四边形的两条对角线 {#ex-diagonals}
平行四边形$ABCD$的对角线$AC$和$BD$相交于$M$。证明$M$是两条对角线的中点。
::: solution
比较三角形$ABM$和$CDM$。

- $\angle MAB = \angle MCD$（内错角，$AB \parallel DC$，截线为$AC$）。
- $AB = CD$（平行四边形的对边，[[#ex-parallelogram]]）。
- $\angle MBA = \angle MDC$（内错角，$AB \parallel DC$，截线为$BD$）。

所以$\triangle ABM \equiv \triangle CDM$（ASA），因此$AM = CM$，$BM = DM$（对应边）。所以$M$是$AC$的中点，也是$BD$的中点：平行四边形的对角线互相平分。
:::
:::

::: example 筝形 {#ex-kite}
在筝形$ABCD$中，$AB = AD$，$CB = CD$。证明对角线$AC$平分$A$处和$C$处的角，并且两条对角线互相垂直。
::: solution
三角形$ABC$和$ADC$中，$AB = AD$（已知），$CB = CD$（已知），$AC$是公共边，所以$\triangle ABC \equiv \triangle ADC$（SSS）。因此$\angle BAC = \angle DAC$，$\angle BCA = \angle DCA$：$AC$平分$A$处和$C$处的角。

设两条对角线相交于$M$。三角形$ABM$和$ADM$中，$AB = AD$（已知），$\angle BAM = \angle DAM$（刚刚证明），$AM$是公共边，所以$\triangle ABM \equiv \triangle ADM$（SAS）。因此$\angle AMB = \angle AMD$。这两个角在直线$BD$上，所以每个都是$90°$：两条对角线互相垂直。
:::
:::

::: remark 既然能量，为什么还要证明？
量几个筝形，可能让我们相信它的对角线互相垂直，但测量无法说明**每一个**筝形都有这个性质，而且测量永远不是精确的。[[#ex-kite]]中的证明一次就涵盖了所有的筝形，而且它解释了**为什么**：筝形由两个全等的部分组成，它们关于对角线$AC$互为镜像。
:::

::: quiz
小珊在证明中写道：“$PQ = RS$，$QR = SP$，$\angle P = \angle R$，所以$\triangle PQR \equiv \triangle RSP$（SAS）”。哪里错了？
- [ ] 没有错
- [x] 这个角不是所用的两组边的夹角
- [ ] SAS需要三条边
- [ ] 全等证明中永远不能用角
::: solution
在$\triangle PQR$中，$PQ$和$QR$的夹角是$\angle Q$，而不是$\angle P$。小珊的数据是两边及其中一边的对角——SSA，这不是有效的判定条件。（改用公共边$PR$就得到SSS。）
:::
:::

::: application 加固和稳定的框架
用三根杆在顶点处连成的三角形不会变形：由SSS，三条边长确定了各个角。而一个正方形框架却能被推成菱形，因为四条边不能确定角。这就是为什么桥梁、起重机、屋架和自行车车架都由三角形构成，也是为什么摇晃的门要用一根斜撑来加固。
:::

::: history 欧几里得的全等定理
全等是欧几里得（Euclid）《几何原本》（约公元前$300$年）第一卷的核心。命题$4$是SAS，证明时设想把一个三角形叠放在另一个上面；命题$5$是等腰三角形的两个底角相等的定理，绰号“驴桥”（*pons asinorum*），据说因为基础较弱的学生会卡在这里过不去；命题$8$是SSS，命题$26$包括ASA和AAS。[[#thm-isosceles]]中把三角形与它自己的镜像作比较的简短证明，被认为出自亚历山大城的帕普斯（Pappus of Alexandria）。
:::

## 后续内容 {#sec-leads}

在[[geometric-reasoning/transformations]]的轴对称、旋转和平移下保持不变的正是全等；放大只保持形状，由此引出[[similarity-circles-vectors/similarity]]。用全等三角形进行的更长的证明见[[similarity-circles-vectors/geometric-proof]]和[[similarity-circles-vectors/circle-theorems]]；竞赛技巧——例如添一条线构造一对全等三角形——见[[olympiad-geometry-1/congruence-tricks]]。

::: summary
- 全等图形形状和大小都相同；经过平移、旋转和轴对称，一个能与另一个重合。
- 在$\triangle ABC \equiv \triangle PQR$中，字母按顺序对应：$A \leftrightarrow P$，$B \leftrightarrow Q$，$C \leftrightarrow R$。
- 三角形全等的判定：SSS，SAS（两边的夹角），ASA或AAS，以及HL（直角、斜边、直角边）。
- AAA只能得到形状相同（相似）；SSA不是有效的判定条件。
- 全等证明：说出两个三角形，给出三组相等的量及理由，写出判定条件，得出结论。
- 等腰三角形的两个底角相等；平行四边形的对边相等，对角线互相平分；筝形的对角线互相垂直。
:::

## 练习 {#sec-exercises}

::: exercise {#exr-read level=1 check="11"}
$\triangle PQR \equiv \triangle LMN$，$PQ = 6$ cm，$QR = 11$ cm，$PR = 8$ cm。求$MN$的长（单位：cm）。
::: solution
$M$与$Q$对应，$N$与$R$对应，所以$MN = QR = 11$ cm。
:::
:::

::: exercise {#exr-angle-read level=1 check="77"}
$\triangle ABC \equiv \triangle DEF$，$\angle A = 41°$，$\angle B = 62°$。求$\angle F$的度数。
::: solution
$F$与$C$对应，而$\angle C = 180° - 41° - 62° = 77°$。所以$\angle F = 77°$。
:::
:::

::: exercise {#exr-condition level=1}
三角形$ABC$中，$AB = 4$ cm，$\angle A = 90°$，$AC = 3$ cm。三角形$DEF$中，$DE = 4$ cm，$\angle D = 90°$，$DF = 3$ cm。它们全等吗？给出判定条件。
::: solution
全等。$A$处的直角夹在边$AB$和$AC$之间，$D$处的直角夹在$DE$和$DF$之间。所以由SAS，两个三角形全等：$\triangle ABC \equiv \triangle DEF$。（不能直接用HL，因为没有给出斜边——尽管结果斜边是相等的。）
:::
:::

::: exercise {#exr-isos-angle level=2 check="38"}
在三角形$PQR$中，$PQ = PR$，$\angle Q = 71°$。求$\angle P$的度数。
::: solution
两个底角相等（[[#thm-isosceles]]）：$\angle R = \angle Q = 71°$。所以$\angle P = 180° - 71° - 71° = 38°$。
:::
:::

::: exercise {#exr-ssa-count level=2}
画草图说明：为什么“两个三角形满足$AB = 8$，$BC = 5$，$\angle A = 30°$”不能确定唯一的三角形，而“$AB = 8$，$BC = 5$，$\angle B = 30°$”却能。
::: solution
在第一种情形中，$A$处的$30°$角不在已知边$AB$和$BC$之间。画出$AB$和$A$处$30°$角的另一条边；那么$C$必须在这条边上，并且到$B$的距离是$5$。从$B$到这条边的垂线段与$AB$组成边长为$8$的等边三角形的一半，所以$B$到这条边的距离是$4$。它小于$5$，所以以$B$为圆心、半径为$5$的圆与这条边相交两次，得到两个不同的三角形（见[[#sec-conditions]]中的图）。

在第二种情形中，$B$处的角夹在$AB$和$BC$之间，所以数据是SAS，确定了三角形。
:::
:::

::: exercise {#exr-midpoint-proof level=2}
线段$AD$和$BE$相交于$C$，$C$是两条线段的中点。证明$AB = DE$，并且$AB \parallel DE$。
::: solution
比较三角形$ACB$和$DCE$。$AC = DC$（$C$是$AD$的中点）；$\angle ACB = \angle DCE$（对顶角）；$BC = EC$（$C$是$BE$的中点）。所以$\triangle ACB \equiv \triangle DCE$（SAS）。因此$AB = DE$（对应边），$\angle CAB = \angle CDE$（对应角）。这两个角是直线$AB$和$DE$被截线$AD$所截形成的内错角，它们相等，所以$AB \parallel DE$。
:::
:::

::: exercise {#exr-isos-median level=3}
在三角形$ABC$中，$AB = AC$，$M$是$BC$的中点。证明$AM$垂直于$BC$，并且平分角$BAC$。
::: hint
三角形$ABM$和$ACM$中，哪三组边相等？
:::
::: solution
三角形$ABM$和$ACM$中，$AB = AC$（已知），$BM = CM$（$M$是中点），$AM$是公共边。所以$\triangle ABM \equiv \triangle ACM$（SSS）。

因此$\angle BAM = \angle CAM$，所以$AM$平分$\angle BAC$；并且$\angle AMB = \angle AMC$。这两个角在直线$BC$上，所以它们加起来是$180°$，每个都是$90°$。所以$AM \perp BC$。在等腰三角形中，从顶点到底边中点的线是它的对称轴。
:::
:::

::: exercise {#exr-equilateral level=3}
证明等边三角形的每个角都是$60°$。
::: hint
用两次[[#thm-isosceles]]。
:::
::: solution
设$ABC$中$AB = BC = CA$。因为$AB = AC$，它们所对的角相等：$\angle C = \angle B$。因为$BA = BC$，它们所对的角相等：$\angle C = \angle A$。所以三个角都相等，又因为它们加起来是$180°$，每个角都是$\frac{180°}{3} = 60°$。
:::
:::

::: exercise {#exr-square-diag level=3 check="150"}
$ABCD$是正方形，$E$是它内部的一点，使三角形$ABE$是等边三角形。求角$CED$的度数。
::: hint
说明三角形$BCE$是等腰三角形，并求出它的角。再利用图形的对称性。
:::
::: solution
$BE = AB = BC$（等边三角形和正方形），所以三角形$BCE$是等腰三角形，$BE = BC$。角$EBC = 90° - 60° = 30°$，所以它的两个底角$\angle BEC = \angle BCE = \frac{180° - 30°}{2} = 75°$。

同样，三角形$ADE$中$AE = AD$，$\angle EAD = 30°$，所以$\angle AED = 75°$。

$E$周围的角加起来是$360°$：$\angle AEB + \angle BEC + \angle CED + \angle DEA = 360°$，所以$60° + 75° + \angle CED + 75° = 360°$，$\angle CED = 150°$。
:::
:::
