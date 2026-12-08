从硬纸板上剪下一个三角形，试着把它放在铅笔尖上保持平衡。恰好有一个点能让它平衡。再画出连接每个顶点与对边中点的三条线：它们都经过这个平衡点。三条线过同一点是一个小小的奇迹——平面上的两条直线通常会相交，但第三条直线并没有理由恰好经过同一个点。三角形中有许多这样的奇迹，发生这种奇迹的点叫做**三角形的心**。

本章讲四个经典的心——重心$G$、外心$O$、内心$I$和垂心$H$——以及三个旁心（合称三角形的五心），还有把它们联系起来的令人惊讶的事实：$O$、$G$、$H$总在一条直线上，九个特殊的点总在一个圆上。这些点几乎出现在每一道竞赛几何题中，所以值得把它们的性质记得烂熟，并且知道它们**为什么**成立。

本章中三角形记为$ABC$，边长$a = BC$，$b = CA$，$c = AB$，角为$A$、$B$、$C$，半周长$s = \frac12(a + b + c)$，面积$[ABC]$，外接圆半径$R$，内切圆半径$r$。

## 重心

::: definition 塞瓦线与共点 {#def-cevian}
三角形的**塞瓦线**是从一个顶点到对边（或对边所在直线）上一点的线段。**中线**连接一个顶点与对边的中点。如果三条或更多条直线都经过同一点，就说它们**共点**。
:::

::: theorem 重心 {#thm-centroid}
三角形的三条中线共点。它们的公共点$G$叫做**重心**，它把每条中线分成从顶点量起$2 : 1$的两段：若$M_a$是$BC$的中点，则$AG = 2\,GM_a$。用坐标（或位置向量）表示，$G = \frac13(A + B + C)$。
:::

::: proof
设$M_b$和$M_c$分别是$CA$和$AB$的中点，中线$BM_b$与$CM_c$交于$G$。由中位线定理（[[olympiad-geometry-1/similar-triangles]]），$M_cM_b \parallel BC$且$M_cM_b = \frac12 BC$。三角形$GM_bM_c$与$GBC$的内错角相等（平行线），在$G$处的对顶角相等，所以它们相似，相似比为$\frac12$。因此$GM_b = \frac12 GB$，$GM_c = \frac12 GC$：点$G$把从$B$出发的中线分成$2 : 1$。

对从$A$和$B$出发的两条中线作同样的论证，可知它们交于$BM_b$上从$B$量起分成$2 : 1$的那个点——这又是$G$。所以三条中线都经过$G$。

至于公式：把$AM_a$分成$2:1$的点是$A + \frac23\left(\frac{B + C}{2} - A\right) = \frac13(A + B + C)$。
:::

::: quiz
三角形的中线$AM_a$长为$18$。重心到顶点$A$的距离是多少？
- [ ] $6$
- [ ] $9$
- [x] $12$
- [ ] $13.5$
::: solution
$AG = \frac23 AM_a = 12$，$GM_a = 6$。较长的一段总是靠近顶点的那一段。
:::
:::

::: warning 哪一端是2？
比$2 : 1$是**从顶点**量起的：重心到顶点的距离是它到对边中点距离的两倍，所以它离边更近。快速检验：$G = \frac13(A + B + C)$是三个顶点的平均，它必在三角形内部，离“中间”比离任何一个顶点都近。
:::

## 外心、内心与旁心

在[[olympiad-geometry-1/circle-problems]]中我们见过另外两个共点的结论。三边的垂直平分线交于**外心**$O$，即过$A$、$B$、$C$的圆的圆心。三条内角平分线交于**内心**$I$，即与三边都相切的圆的圆心，并且$[ABC] = rs$。还有三个圆与三条边所在的**直线**都相切。

::: definition 旁切圆 {#def-excircle}
**$A$所对的旁切圆**（或**$A$-旁切圆**）是与边$BC$以及边$AB$、$AC$在$B$、$C$之外的延长线都相切的圆。它的圆心$I_A$叫做**$A$-旁心**，它的半径$r_a$叫做**$A$-旁切圆半径**。$B$和$C$所对的旁切圆类似地定义。
:::

::: theorem 旁心 {#thm-excentre}
角$A$的内角平分线与角$B$、$C$的外角平分线交于一点$I_A$，它到三条边所在直线的距离相等。从$A$到$A$-旁切圆的切线长为$s$，并且
$$
r_a = \frac{[ABC]}{s - a}.
$$ {#eq-exradius}
:::

::: proof
一点到过$B$的两条直线距离相等，当且仅当它在这两条直线所成角的两条平分线之一（内角平分线或外角平分线）上，这和内心的情形一样，可以用全等三角形证明。$B$和$C$处的外角平分线交于边$BC$另一侧的点$I_A$；它到直线$BA$和$BC$的距离相等，到直线$CB$和$CA$的距离也相等，所以它到$AB$和$AC$的距离相等。它在角$BAC$的内部，所以在$A$的**内**角平分线上。以$I_A$为圆心、以这个公共距离为半径的圆与三条直线都相切：它就是$A$-旁切圆。

设它与$BC$切于$D'$，与直线$AB$切于$T$（在$B$之外），与直线$AC$切于$U$（在$C$之外）。从一点引出的切线长相等，所以$BT = BD'$，$CU = CD'$，$AT = AU$。于是
$$
AT + AU = (AB + BT) + (AC + CU) = c + b + (BD' + D'C) = a + b + c = 2s,
$$
所以$AT = AU = s$。

为了求半径，比较面积。四边形$ABI_AC$由三角形$ABI_A$和$ACI_A$组成，也由$ABC$和$BI_AC$组成。三个小三角形从$I_A$出发的高都是$r_a$，所以$\frac12 c\,r_a + \frac12 b\,r_a = [ABC] + \frac12 a\,r_a$，得$r_a \cdot \frac12(b + c - a) = [ABC]$，即$r_a (s - a) = [ABC]$。
:::

下面这个事实把内心、旁心与外接圆联系起来。它用得如此频繁，竞赛学生给它起了绰号（英文称为“内心–旁心引理”或“三叶草”，在我国叫做**鸡爪定理**）。

::: theorem 鸡爪定理（内心–旁心引理） {#thm-trillium}
设角$A$的平分线与$ABC$的外接圆再交于$M$。则$M$是不含$A$的弧$BC$的中点，并且
$$
MB = MC = MI = MI_A.
$$
换句话说，$B$、$C$、$I$、$I_A$在以$M$为圆心的一个圆上，且$M$是$II_A$的中点。
:::

::: proof
圆周角$\angle BAM$与$\angle MAC$相等，所以它们所对的弧$BM$与$MC$相等，等弧所对的弦相等：$MB = MC$。

其次，$\angle MBC = \angle MAC = \frac12 A$（弧$MC$所对的圆周角），所以
$$
\angle MBI = \angle MBC + \angle CBI = \tfrac12 A + \tfrac12 B.
$$
角$\angle MIB$是三角形$ABI$的外角，所以$\angle MIB = \angle IAB + \angle ABI = \frac12 A + \frac12 B$。三角形$MBI$有两个角相等，所以它是等腰三角形，$MB = MI$。

最后，$B$处的内角平分线与外角平分线互相垂直（它们平分的两个角之和为$180^\circ$），所以$\angle IBI_A = 90^\circ$。点$M$在直线$II_A$上且满足$MB = MI$；直角三角形$IBI_A$的斜边$II_A$的中点也满足这一点，而直线$II_A$上到$I$和$B$距离相等的点只有一个。所以$M$就是这个中点，$MI_A = MI$。
:::

::: example 13–14–15三角形 {#ex-131415}
对于$a = 14$，$b = 15$，$c = 13$的三角形，求$R$、$r$和三个旁切圆半径。
::: solution
**思路：**一切都来自面积。在[[olympiad-geometry-1/circle-problems]]中我们求出面积为$84$（$BC$上的高为$12$），$s = 21$，所以$r = \frac{84}{21} = 4$。

求$R$，用$[ABC] = \dfrac{abc}{4R}$（在[[olympiad-geometry-2/trig-and-coordinates]]中证明；它由$[ABC] = \frac12 bc \sin A$和$a = 2R\sin A$得到）：
$$
R = \frac{abc}{4[ABC]} = \frac{14 \cdot 15 \cdot 13}{336} = \frac{2730}{336} = \frac{65}{8} = 8.125.
$$
由[[#eq-exradius]]，其中$s - a = 7$，$s - b = 6$，$s - c = 8$：
$$
r_a = \frac{84}{7} = 12, \qquad r_b = \frac{84}{6} = 14, \qquad r_c = \frac{84}{8} = 10.5.
$$
（一个漂亮的验证：$\frac{1}{r_a} + \frac{1}{r_b} + \frac{1}{r_c} = \frac{s-a + s-b + s-c}{[ABC]} = \frac{s}{[ABC]} = \frac{1}{r}$，而确实$\frac1{12} + \frac1{14} + \frac2{21} = \frac{7 + 6 + 8}{84} = \frac14$。）
:::
:::

## 垂心

::: theorem 垂心 {#thm-orthocentre}
三角形的三条高（过每个顶点且垂直于对边的直线）共点。它们的公共点叫做**垂心**$H$。
:::

::: proof
过每个顶点作对边的平行线。这三条直线围成一个更大的三角形$A_1B_1C_1$，其中$A_1$与$A$相对。四边形$ABA_1C$、$BCB_1A$和$CAC_1B$的两组对边分别平行，所以它们都是平行四边形；因此$AC_1 = BC = AB_1$，$A$是$B_1C_1$的中点。同理$B$和$C$分别是$C_1A_1$和$A_1B_1$的中点。

从$A$出发的高垂直于$BC$，所以垂直于$B_1C_1$，并且经过它的中点$A$：它是$B_1C_1$的垂直平分线。另外两条高也是如此。$A_1B_1C_1$三边的垂直平分线共点（交于它的外心），所以$ABC$的三条高共点。
:::

在锐角三角形中$H$在内部；在直角三角形中它就是直角顶点（两条高就是两条边）；在钝角三角形中它在外部。外心的情形相同：在内部、在斜边中点、在外部。内心和重心总在内部。

::: widget polygon
points: 0,0; 8,0; 2,6
angles: true
caption: [[#ex-euler]]中的三角形：$A = (0, 0)$，$B = (8, 0)$，$C = (2, 6)$，三个角约为$71.6^\circ$、$45^\circ$和$63.4^\circ$——都是锐角，所以$O$和$H$在内部。把$C$拖到$(1, 2)$使$C$处的角成为钝角，或拖到$(0, 6)$使$A$处成为直角；然后画出$H$和$O$会跑到哪里。
:::

::: theorem 心处的三个角 {#thm-angles}
在锐角三角形$ABC$中，
$$
\angle BOC = 2A, \qquad \angle BIC = 90^\circ + \tfrac12 A, \qquad \angle BHC = 180^\circ - A.
$$
$\angle BIC$的公式对每个三角形都成立。
:::

::: proof
**$O$：**$\angle BAC$是圆周角，$\angle BOC$是同弧所对的圆心角，所以$\angle BOC = 2A$（圆周角定理；$A$为锐角保证$O$与$A$在$BC$的同侧）。

**$I$：**在三角形$BIC$中，$\angle IBC = \frac12 B$，$\angle ICB = \frac12 C$，所以$\angle BIC = 180^\circ - \frac12(B + C) = 180^\circ - \frac12(180^\circ - A) = 90^\circ + \frac12 A$。

**$H$：**设$E$和$F$分别是从$B$和$C$出发的高的垂足。四边形$AFHE$在$E$和$F$处是直角，所以它在$A$和$H$处的两个角之和为$180^\circ$：$\angle FHE = 180^\circ - A$。角$\angle BHC$与$\angle FHE$是对顶角，所以也等于$180^\circ - A$。
:::

::: lemma 垂心的对称点 {#lem-reflect}
在锐角三角形中，垂心$H$关于边$BC$的对称点在外接圆上。
:::

::: proof
设$H'$为这个对称点。轴对称保持角不变，所以由[[#thm-angles]]，$\angle BH'C = \angle BHC = 180^\circ - A$。点$A$和$H'$在$BC$的两侧，且$\angle BAC + \angle BH'C = 180^\circ$，所以$ABH'C$是圆内接四边形（圆内接四边形定理的逆定理，在[[olympiad-geometry-2/cyclic-quadrilaterals]]中证明）。所以$H'$在过$A$、$B$、$C$的圆上。
:::

::: example 三个心处的角 {#ex-angles}
在三角形$ABC$中，$\angle A = 70^\circ$，$\angle B = 60^\circ$，$\angle C = 50^\circ$。求$\angle BOC$、$\angle BIC$和$\angle BHC$。如果改为$\angle A = 60^\circ$，点$O$、$I$、$H$中哪些与$B$、$C$在同一个圆上？
::: solution
**思路：**[[#thm-angles]]把每个角都化为关于$A$的公式。这个三角形是锐角三角形，所以三个公式都适用：
$$
\angle BOC = 140^\circ, \qquad \angle BIC = 90^\circ + 35^\circ = 125^\circ, \qquad \angle BHC = 180^\circ - 70^\circ = 110^\circ.
$$
当$\angle A = 60^\circ$（且三角形为锐角三角形）时，三个公式给出$120^\circ$、$90^\circ + 30^\circ = 120^\circ$和$120^\circ$。三个点看线段$BC$的视角都是$120^\circ$，并且都在$BC$的同侧（$A$所在的一侧），所以$B$、$C$、$O$、$I$、$H$都在一个圆上——这是“同弧所对的圆周角相等”的逆命题，同样见[[olympiad-geometry-2/cyclic-quadrilaterals]]。
:::
:::

::: quiz
三角形$ABC$在$C$处是直角。它的垂心在哪里？
- [ ] 在$AB$的中点
- [x] 在$C$
- [ ] 在三角形外部
- [ ] 在重心
::: solution
两条直角边$CA$与$CB$互相垂直，所以边$CA$就是从$A$出发的高，边$CB$就是从$B$出发的高。它们交于$C$，所以$H = C$。（**外心**在$AB$的中点。）
:::
:::

## 欧拉线

下面两个定理用向量证明最简洁。把原点放在外心$O$，用$\mathbf a$、$\mathbf b$、$\mathbf c$表示三个顶点的位置向量。于是$\lvert\mathbf a\rvert = \lvert\mathbf b\rvert = \lvert\mathbf c\rvert = R$。

::: theorem 欧拉线 {#thm-euler}
以$O$为原点，垂心为$\mathbf h = \mathbf a + \mathbf b + \mathbf c$。因此$O$、$G$、$H$在一条直线上（若它们不全重合，这条直线叫做**欧拉线**），并且
$$
\overrightarrow{OH} = 3\,\overrightarrow{OG}, \qquad HG = 2\,GO.
$$ {#eq-euler}
此外$AH = 2\,OM_a$，其中$M_a$是$BC$的中点。
:::

::: proof
设$\mathbf h = \mathbf a + \mathbf b + \mathbf c$。则
$$
(\mathbf h - \mathbf a)\cdot(\mathbf b - \mathbf c) = (\mathbf b + \mathbf c)\cdot(\mathbf b - \mathbf c) = \lvert\mathbf b\rvert^2 - \lvert\mathbf c\rvert^2 = R^2 - R^2 = 0,
$$
所以从$A$到点$\mathbf h$的直线垂直于$BC$：点$\mathbf h$在从$A$出发的高上。同理它在另外两条高上，所以它是垂心。（这是[[#thm-orthocentre]]的第二个证明。）

由[[#thm-centroid]]，$\mathbf g = \frac13(\mathbf a + \mathbf b + \mathbf c) = \frac13 \mathbf h$。所以$\overrightarrow{OH} = 3\overrightarrow{OG}$：三点在过$O$的一条直线上，$G$在从$O$到$H$的三分之一处，所以$HG = 2GO$。

最后$\overrightarrow{AH} = \mathbf h - \mathbf a = \mathbf b + \mathbf c = 2\cdot\frac12(\mathbf b + \mathbf c) = 2\,\overrightarrow{OM_a}$，所以$AH = 2\,OM_a$，而且$AH$还与$OM_a$平行。
:::

::: example 用坐标求心 {#ex-euler}
对于$A = (0, 0)$，$B = (8, 0)$，$C = (2, 6)$，求$O$、$G$和$H$，验证[[#eq-euler]]，并求$R$。
::: solution
**思路：**$O$由两条垂直平分线求出；$G$取平均；$H$由[[#thm-euler]]求出——然后直接验证$H$。

- $AB$的垂直平分线是$x = 4$。在它上面，$OA^2 = OC^2$给出$16 + y^2 = 4 + (y - 6)^2 = y^2 - 12y + 40$，所以$12y = 24$，$y = 2$。于是$O = (4, 2)$，$R = OA = \sqrt{16 + 4} = 2\sqrt5$。
- $G = \frac13\big((0,0) + (8,0) + (2,6)\big) = \left(\frac{10}{3}, 2\right)$。
- 以$O$为原点时，公式$\mathbf h = \mathbf a + \mathbf b + \mathbf c$变为$H - O = (A - O) + (B - O) + (C - O)$，即$H = A + B + C - 2O = (10, 6) - (8, 4) = (2, 2)$。

验证$H$：从$C$出发的高是竖直线$x = 2$，$H$在它上面。边$BC$的方向为$(-6, 6)$，$\overrightarrow{AH} = (2, 2)$与它的数量积为$-12 + 12 = 0$，所以$H$也在从$A$出发的高上。

三个点都满足$y = 2$：欧拉线是$y = 2$。沿着它，$O$在$x = 4$，$G$在$x = \frac{10}{3}$，$H$在$x = 2$，所以$GO = \frac23$，$HG = \frac43 = 2\,GO$。
:::
:::

::: widget plot
f: 0*sqrt(x*(8-x)); q*x/p + 0*sqrt(x*(p-x)); q*(8-x)/(8-p) + 0*sqrt((x-p)*(8-x)); q*x/(8+p) + 0*sqrt(x*((8+p)/2-x)); q*(x-8)/(p-16) + 0*sqrt((x-p/2)*(8-x)); (8-p)*x/q; p*(8-x)/q; (p^2+q^2-8p)/(2q) + (p*(8-p)/q - (p^2+q^2-8p)/(2q))*(x-4)/(p-4)
sliders: p=2:0.5:3.5:0.1; q=6:2:8:0.1
labels: ; ; ; 中线; 中线; 高; 高; 欧拉线
x: -3, 11
y: -4, 10
equal: true
caption: 三角形$A = (0, 0)$，$B = (8, 0)$，$C = (p, q)$，画出两条中线、两条高以及过$O$和$H$的直线。中线交于$G$，高交于$H$——而欧拉线总是经过这两个交点。从$p = 2$，$q = 6$（[[#ex-euler]]）开始，然后使$C$处的角成为钝角（$p = 3.5$，$q = 2$），观察$H$离开三角形。
:::

::: example 内心在圆上运动 {#ex-locus}
点$B$和$C$固定在一个圆上，$A$沿两段弧$BC$中的一段运动。证明$ABC$的内心$I$沿一段圆弧运动，并求这个圆的圆心。
::: solution
**思路：**鸡爪定理给出一个到$B$、$C$、$I$距离相等的定点。

设$M$是**不**含$A$的弧$BC$的中点。它与$A$无关：对于$A$在另一段弧上的每个位置，它都是同一个点。由[[#thm-trillium]]，角$A$的平分线经过$M$，且$MI = MB$。所以$I$总在以$M$为圆心、$MB$为半径的圆上；$A$运动时，$I$沿这个圆的一段弧（在原来的圆内部的部分）运动。

也可以用角来证明：由[[#thm-angles]]，$\angle BIC = 90^\circ + \frac12 A$，而$A$在这段弧上是常数（同弧所对的圆周角），所以$I$看$BC$的视角不变，沿一段过$B$和$C$的弧运动。
:::
:::

## 九点圆

::: theorem 九点圆 {#thm-ninepoint}
在任何三角形中，三边的中点、三条高的垂足，以及$AH$、$BH$、$CH$的中点在同一个圆上。它的圆心$N$是$OH$的中点，半径为$\frac12 R$。
:::

::: proof
仍以$O$为原点，所以$\mathbf h = \mathbf a + \mathbf b + \mathbf c$，$\mathbf n = \frac12(\mathbf a + \mathbf b + \mathbf c)$。

**$BC$的中点：**$\mathbf m_a = \frac12(\mathbf b + \mathbf c)$，所以$\mathbf n - \mathbf m_a = \frac12\mathbf a$，它到$N$的距离为$\frac12 R$。

**$AH$的中点：**$\mathbf x_a = \frac12(\mathbf a + \mathbf h) = \mathbf a + \frac12(\mathbf b + \mathbf c)$，所以$\mathbf x_a - \mathbf n = \frac12\mathbf a$，到$N$的距离同样为$\frac12 R$。而且$\mathbf x_a - \mathbf n = -(\mathbf m_a - \mathbf n)$：点$M_a$和$X_a$是以$N$为圆心、$\frac12 R$为半径的圆的一条**直径**的两端。

**从$A$出发的高的垂足：**记为$D$。它在包含$M_a$的直线$BC$上，也在包含$X_a$的高$AH$上。这两条直线互相垂直，所以$\angle M_aDX_a = 90^\circ$（或$D$与$M_a$重合）。由直径所对的圆周角是直角，$D$在以$M_aX_a$为直径的圆上。

对另外两边作同样的论证，就得到全部九个点。
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2); -2 + sqrt(25/9 - x^2); -2 - sqrt(25/9 - x^2); -6 + sqrt(25 - x^2); -6 - sqrt(25 - x^2)
labels: 外接圆; ; $G$的轨迹; ; $H$的轨迹;
points: -4,-3; 4,-3; 0,0
x: -7, 7
y: -12, 6
equal: true
caption: $B = (-4, -3)$和$C = (4, -3)$固定在圆$x^2 + y^2 = 25$上，$A = (5\cos t, 5\sin t)$在圆上运动。以$O$为原点，[[#thm-euler]]给出$H = A + B + C$，所以$H$沿一个以$(0, -6)$为圆心、半径为$5$的圆运动——正如[[#lem-reflect]]所预言的，这是外接圆关于$BC$的对称图形——而$G = \frac13 H$沿一个以$(0, -2)$为圆心、半径为$\frac53$的圆运动。把鼠标悬停在图像上可以读出数值。
:::

::: remark 欧拉公式
外心与内心之间的距离也有一个公式：
$$
OI^2 = R^2 - 2Rr.
$$
对于13–14–15三角形，它给出$OI^2 = \left(\frac{65}{8}\right)^2 - 2 \cdot \frac{65}{8} \cdot 4 = \frac{4225 - 4160}{64} = \frac{65}{64}$。由于$OI^2 \ge 0$，它给出**欧拉不等式**$R \ge 2r$，当且仅当三角形为正三角形时取等号。我们在[[olympiad-geometry-2/power-of-a-point]]中用圆幂证明这个公式，关键的一步是鸡爪定理。
:::

::: history
阿基米德（Archimedes）在《论平面图形的平衡》（On the Equilibrium of Planes，公元前三世纪）中证明了三角形的重心在它的每条中线上——重心就是纸板三角形的平衡点。欧几里得（Euclid）的《几何原本》（Elements）第四卷作出了外接圆和内切圆。三条高共点的结论不在欧几里得的书中。欧拉（Leonhard Euler）在18世纪60年代的一篇论文中证明了垂心、重心和外心在一条直线上，他由三角形的边计算出了这些心之间的距离。九点圆在19世纪初被描述出来，1822年费尔巴哈（Karl Wilhelm Feuerbach）证明了它与内切圆和三个旁切圆都相切——这是三角形几何中最受赞叹的定理之一。
:::

## 后续内容

中线、角平分线和高的共点都是同一个定理——塞瓦定理——的特殊情形，见[[olympiad-geometry-2/ceva-and-menelaus]]。本章的许多证明用到了圆内接四边形定理的逆定理，它在[[olympiad-geometry-2/cyclic-quadrilaterals]]中证明。欧拉公式$OI^2 = R^2 - 2Rr$在[[olympiad-geometry-2/power-of-a-point]]中用圆幂证明；把欧拉线看作一个位似（以$G$为中心、相似比为负的位似变换）见[[olympiad-geometry-2/transformations-in-proofs]]；公式$a = 2R\sin A$和$AH = 2R\cos A$见[[olympiad-geometry-2/trig-and-coordinates]]。

::: summary
- 三条中线交于重心$G = \frac13(A + B + C)$，它把每条中线分成从顶点量起$2:1$的两段（[[#thm-centroid]]）。
- 三条垂直平分线交于$O$，三条内角平分线交于$I$，$A$处的内角平分线与$B$、$C$处的外角平分线交于旁心$I_A$；$r_a = [ABC]/(s - a)$，从$A$到$A$-旁切圆的切线长为$s$（[[#thm-excentre]]）。
- 从$A$出发的角平分线与外接圆交于弧的中点$M$，$MB = MC = MI = MI_A$（[[#thm-trillium]]）。
- 三条高交于$H$（[[#thm-orthocentre]]）；对锐角三角形，$\angle BOC = 2A$，$\angle BHC = 180^\circ - A$，而总有$\angle BIC = 90^\circ + \frac12 A$（[[#thm-angles]]）。
- 以$O$为原点：$\mathbf h = \mathbf a + \mathbf b + \mathbf c$，所以$O$、$G$、$H$共线，$HG = 2GO$，且$AH = 2\,OM_a$（[[#thm-euler]]）。
- 九个点在一个圆上，圆心为$OH$的中点，半径为$\frac12 R$（[[#thm-ninepoint]]）。
:::

## 习题

::: exercise 整条中线 {level=1 check="12"}
三角形$ABC$的重心$G$到$A$的距离为$8$。从$A$出发的中线有多长？
::: solution
$AG = \frac23 AM_a$（[[#thm-centroid]]），所以$AM_a = \frac32 \cdot 8 = 12$。
:::
:::

::: exercise 内心处的角 {level=1 check="115"}
在三角形$ABC$中，$\angle A = 50^\circ$。求$\angle BIC$的度数。
::: solution
由[[#thm-angles]]，$\angle BIC = 90^\circ + \frac12 \cdot 50^\circ = 115^\circ$。注意答案与$B$、$C$各自的大小无关。
:::
:::

::: exercise 3–4–5三角形的旁切圆 {level=2 check="6"}
一个直角三角形的三边为$3$、$4$、$5$。求与斜边相切的旁切圆的半径。
::: solution
**思路：**对边$a = 5$用[[#eq-exradius]]。

面积为$\frac12 \cdot 3 \cdot 4 = 6$，$s = 6$。与斜边相切的旁切圆半径为$\frac{6}{s - 5} = \frac{6}{1} = 6$。（它和半周长一样大：在直角三角形中，这个旁切圆半径总等于$s$，因为当$c$为斜边时$s(s - c) = [ABC]$。）
:::
:::

::: exercise 旁切圆的切线 {level=2 check="2"}
三角形$ABC$中$BC = 5$，$CA = 6$，$AB = 7$。$A$-旁切圆与直线$AB$切于$B$之外的点$T$。求$BT$。
::: hint
$AT$有多长？
:::
::: solution
由[[#thm-excentre]]，$AT = s = \frac12(5 + 6 + 7) = 9$，所以$BT = AT - AB = 9 - 7 = 2$。一般地，$BT = s - c$：旁切圆与$BC$切于点$D'$，$BD' = s - c$；而内切圆与$BC$切于点$D$，$BD = s - b$。
:::
:::

::: exercise 用坐标求欧拉线 {level=2 check="sqrt(2)"}
对于$A = (0, 0)$，$B = (6, 0)$，$C = (2, 4)$，求外心$O$、垂心$H$以及距离$OH$。
::: solution
**思路：**同[[#ex-euler]]：由垂直平分线求$O$，再用$H = A + B + C - 2O$。

在$AB$的垂直平分线$x = 3$上，$OA^2 = OC^2$给出$9 + y^2 = 1 + (y - 4)^2$，所以$8y = 8$，$O = (3, 1)$。于是$H = (8, 4) - (6, 2) = (2, 2)$。

验证：$H$在从$C$出发的高$x = 2$上，且$\overrightarrow{AH} = (2, 2)$垂直于$\overrightarrow{BC} = (-4, 4)$。最后$OH = \sqrt{(3 - 2)^2 + (1 - 2)^2} = \sqrt2$。
:::
:::

::: exercise 从顶点到垂心 {level=2 check="33/4"}
在13–14–15三角形中（$a = 14$，$b = 15$，$c = 13$，$R = \frac{65}{8}$，三个角都是锐角），求距离$AH$。
::: hint
用$AH = 2\,OM_a$以及三角形$OM_aB$中的勾股定理。
:::
::: solution
**思路：**[[#thm-euler]]把$AH$化为$O$到边$BC$距离的两倍。

$OM_a$垂直于$BC$，$BM_a = 7$，所以$OM_a^2 = R^2 - 49 = \frac{4225}{64} - \frac{3136}{64} = \frac{1089}{64}$，$OM_a = \frac{33}{8}$。因此$AH = 2 \cdot \frac{33}{8} = \frac{33}{4} = 8.25$。
:::
:::

::: exercise 旁心处的直角 {level=3}
证明三角形$ABC$的内心$I$是由三个旁心构成的三角形$I_AI_BI_C$的垂心。
::: hint
过$A$的哪些直线包含$I_B$和$I_C$？哪条直线包含$I_A$？
:::
::: solution
**思路：**一个顶点处的内角平分线与外角平分线互相垂直，而每个旁心都在一条内角平分线和两条外角平分线上。

旁心$I_B$和$I_C$都在角$A$的外角平分线上（对$B$和$C$应用[[#thm-excentre]]），所以直线$I_BI_C$**就是**$A$处的外角平分线。旁心$I_A$和内心$I$都在$A$处的内角平分线上。$A$处的内角平分线与外角平分线互相垂直，所以直线$I_AI$垂直于$I_BI_C$：它是$I_AI_BI_C$从$I_A$出发的高。同理$I_BI$和$I_CI$是另外两条高，它们都经过$I$。所以$I$是$I_AI_BI_C$的垂心，而$A$、$B$、$C$是它的三条高的垂足。
:::
:::

::: exercise 内心组成的圆 {level=3 check="2*sqrt(5)"}
在半径为$5$的圆中，弦$BC$长为$8$。点$A$沿较大的弧$BC$运动。$ABC$的内心沿一段圆弧运动：求这个圆的半径。
::: hint
用[[#ex-locus]]：圆心是较小的弧$BC$的中点$M$。
:::
::: solution
**思路：**由[[#ex-locus]]，半径是$MB$，其中$M$是与$A$不同侧的弧$BC$的中点。

圆心$O$到弦的距离为$\sqrt{5^2 - 4^2} = 3$。点$M$在$BC$的垂直平分线上，在远离$A$的一侧，到$O$的距离为$5$，所以它在弦外$5 - 3 = 2$处。于是$MB = \sqrt{4^2 + 2^2} = \sqrt{20} = 2\sqrt5$。
:::
:::

::: exercise 垂心与外接圆半径 {level=3}
证明在每个三角形中$AH^2 + BC^2 = 4R^2$。
::: hint
把原点放在$O$。则$\overrightarrow{AH} = \mathbf b + \mathbf c$，$\overrightarrow{CB} = \mathbf b - \mathbf c$。
:::
::: solution
**思路：**已知和与差的两个向量：平行四边形法则。

以$O$为原点，[[#thm-euler]]给出$\overrightarrow{AH} = \mathbf b + \mathbf c$，而$\overrightarrow{CB} = \mathbf b - \mathbf c$。所以
$$
AH^2 + BC^2 = \lvert\mathbf b + \mathbf c\rvert^2 + \lvert\mathbf b - \mathbf c\rvert^2 = 2\lvert\mathbf b\rvert^2 + 2\lvert\mathbf c\rvert^2 = 4R^2,
$$
因为交叉项$\pm 2\,\mathbf b\cdot\mathbf c$相互抵消。（用[[#ex-euler]]验证：$AH^2 = 8$，$BC^2 = 72$，$4R^2 = 80$。）
:::
:::
