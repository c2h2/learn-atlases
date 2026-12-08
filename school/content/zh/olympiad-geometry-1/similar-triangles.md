一个晴朗的下午，一根$1.5$ m长的竿子投下$2$ m长的影子，同一时刻一棵树投下$12$ m长的影子。树有多高？太阳光线是平行的，所以竿子和它的影子、树和它的影子构成两个形状相同的三角形——一个是另一个的放大。树影长$6$倍，所以树也高$6$倍：$9$ m。

形状相同而大小不同的三角形叫做**相似三角形**，它们是几何中**比**的主要来源。本章我们用竞赛中最喜欢的三种方式使用它们：平行线截得成比例的线段、三角形中位线定理、角平分线定理。而且由于我们已经会比较面积（[[olympiad-geometry-1/area-methods]]），可以用面积来证明这些关键结论。

## 相似三角形

::: definition 相似三角形 {#def-similar}
如果三角形$ABC$与$DEF$的角分别相等，$\angle A = \angle D$，$\angle B = \angle E$，$\angle C = \angle F$，并且它们的边成相同的比：

$$
\frac{DE}{AB} = \frac{EF}{BC} = \frac{FD}{CA} = k,
$$

就说它们**相似**，记作$\triangle ABC \sim \triangle DEF$。数$k$叫做**相似比**。和全等一样，字母的顺序说明哪些顶点对应。
:::

::: theorem 相似三角形的判定 {#thm-tests}
两个三角形相似，如果：

- **AA**：一个三角形的两个角分别等于另一个三角形的两个角；或
- **SAS**：两对边成相同的比，且它们的夹角相等；或
- **SSS**：三对边都成相同的比。
:::

::: proof
设第二个三角形$DEF$以比$k$满足其中一个判定条件（对于AA，令$k = DE / AB$）。把三角形$ABC$按相似比$k$放大。放大把所有长度都乘以$k$，并保持所有角不变，所以放大后的三角形$A'B'C'$与$ABC$相似，且$A'B' = DE$。现在比较$A'B'C'$与$DEF$：在AA的情形，它们有一对相等的边以及这条边两端相等的角（ASA）；在SAS的情形，有两条相等的边及其夹角（SAS）；在SSS的情形，有三条相等的边（SSS）。所以$A'B'C' \cong DEF$，而$DEF$作为$ABC$的放大的复制品，与$ABC$相似。
:::

最常用的是AA判定：两个角相等就够了（第三个角自动相等）。所以**导角能找出相似三角形**，而相似三角形给出长度之间的方程。

::: example 直角三角形中的高 {#ex-altitude}
在三角形$ABC$中，$\angle C = 90^\circ$，$CH$是斜边上的高。求证：$CH^2 = AH \cdot HB$。若$AH = 4$，$HB = 9$，求$CH$。
::: solution
**思路：**高把三角形分成两个与它相似的三角形——它们彼此也相似。

设$\angle A = \alpha$。在直角三角形$AHC$中，$\angle ACH = 90^\circ - \alpha$。于是$\angle HCB = 90^\circ - \angle ACH = \alpha$。所以三角形$AHC$与$CHB$在$H$处都是直角，且$\angle HAC = \angle HCB = \alpha$：由AA，$\triangle AHC \sim \triangle CHB$。对应边成比例，

$$
\frac{CH}{AH} = \frac{HB}{CH} \quad\Longrightarrow\quad CH^2 = AH \cdot HB.
$$

当$AH = 4$，$HB = 9$时：$CH^2 = 36$，所以$CH = 6$。
:::
:::

::: widget polygon
points: 0,0; 6,0; 2,3
angles: true
lengths: true
caption: 记下这个三角形的角和边长。现在把顶点拖到$(0, 0)$、$(12, 0)$和$(4, 6)$：每个长度都加倍，每个角都不变——这是相似比为$2$的相似三角形。再试试$(3, 0)$和$(1, 1.5)$，相似比为$\frac12$。
:::

## 平行线截得成比例的线段

::: theorem 平行线分线段成比例定理 {#thm-intercept}
在三角形$ABC$中，设$D$在$AB$上，$E$在$AC$上。那么$DE \parallel BC$当且仅当

$$
\frac{AD}{DB} = \frac{AE}{EC}.
$$ {#eq-intercept}

此时$\triangle ADE \sim \triangle ABC$，所以也有$\dfrac{AD}{AB} = \dfrac{AE}{AC} = \dfrac{DE}{BC}$。
:::

::: proof
**用面积证明。** 看三角形$DBE$和$DCE$。它们同底$DE$，而$DE \parallel BC$意味着$B$和$C$到直线$DE$的距离相等，所以$[DBE] = [DCE]$（[[olympiad-geometry-1/area-methods#thm-ratio]]）。三角形$ADE$与$DBE$的底$AD$、$DB$在同一直线上，顶点都是$E$；三角形$ADE$与$DCE$的底$AE$、$EC$在同一直线上，顶点都是$D$。所以

$$
\frac{AD}{DB} = \frac{[ADE]}{[DBE]} = \frac{[ADE]}{[DCE]} = \frac{AE}{EC}.
$$

反过来，如果[[#eq-intercept]]成立，把同样的等式倒过来读就得到$[DBE] = [DCE]$，所以$DE \parallel BC$。

当$DE \parallel BC$时，同位角给出$\angle ADE = \angle ABC$，$\angle AED = \angle ACB$，所以$\triangle ADE \sim \triangle ABC$（AA），由此得到第二组比。
:::

::: corollary 三角形中位线定理 {#thm-midpoint}
连接三角形两边中点的线段（中位线）平行于第三边，并且等于第三边的一半。
:::

::: proof
如果$M$和$N$分别是$AB$和$AC$的中点，那么$AM / MB = 1 = AN / NC$，所以由[[#thm-intercept]]，$MN \parallel BC$，且$MN / BC = AM / AB = \frac12$。
:::

::: warning 哪个比？
[[#eq-intercept]]比较的是两条边被分成的线段：$AD : DB = AE : EC$。但平行线段$DE$与$BC$之比是$AD : AB$——是**整条**边，而不是线段$DB$。如果$AD = 2$，$DB = 3$，那么$DE = \frac25 BC$，而不是$\frac23 BC$。使用比之前，先按对应字母写下两个相似三角形$ADE$和$ABC$。
:::

::: example 再谈梯形 {#ex-trapezium}
在梯形$ABCD$中，$AB \parallel CD$，$AB = 15$，$CD = 10$。对角线交于$O$，过$O$且平行于两底的直线与$AD$交于$E$，与$BC$交于$F$。求$EF$。
::: solution
**思路：**$O$按两底之比分每条对角线；再在两个三角形中使用平行线分线段成比例定理。

三角形$AOB$与$COD$相似（AA：内错角，$AB \parallel CD$），相似比为$AB : CD = 15 : 10 = 3 : 2$。所以$AO : OC = 3 : 2$，即$AO = \frac35 AC$，同样$BO = \frac35 BD$。

- 在三角形$ACD$中，$EO \parallel DC$，所以$\dfrac{EO}{DC} = \dfrac{AO}{AC} = \dfrac35$，$EO = 6$。
- 在三角形$BCD$中，$OF \parallel DC$，所以$\dfrac{OF}{DC} = \dfrac{BO}{BD} = \dfrac35$，$OF = 6$。

所以$EF = 12$，$O$是它的中点。一般地，若两底为$a$和$b$，同样的步骤给出$EF = \dfrac{2ab}{a + b}$：这里$\dfrac{2 \cdot 15 \cdot 10}{25} = 12$。
:::
:::

::: quiz
在三角形$ABC$中，$M$和$N$分别是$AB$和$AC$的中点，$BC = 14$。三角形$ABC$的周长是$40$。三角形$AMN$的周长是多少？
- [ ] $7$
- [x] $20$
- [ ] $27$
- [ ] $10$
::: solution
由[[#thm-midpoint]]，三角形$AMN$与$ABC$相似，相似比为$\frac12$，所以它的各边——以及周长——都减半：$20$。
:::
:::

## 角平分线定理

::: theorem 角平分线定理 {#thm-bisector}
在三角形$ABC$中，设$\angle A$的平分线与$BC$交于$D$。那么

$$
\frac{BD}{DC} = \frac{AB}{AC}.
$$ {#eq-bisector}
:::

::: proof
**再次用面积证明。** 首先，$D$到直线$AB$和$AC$的距离相等，都是$h$：设$P$和$Q$分别是从$D$向$AB$和$AC$所作垂线的垂足，直角三角形$APD$与$AQD$在$A$处的角相等，斜边$AD$是公共边，所以它们全等（AAS），$DP = DQ = h$。

现在用两种方法计算$[ABD] / [ACD]$。以同一直线上的$BD$和$DC$为底、公共顶点为$A$，这个比是$BD / DC$。以$AB$和$AC$为底、相等的高$h$，这个比是$\frac12 AB \cdot h \,/\, \frac12 AC \cdot h = AB / AC$。所以$BD / DC = AB / AC$。
:::

用文字说：角平分线分对边所成的比，等于夹这个角的两边之比。较长的边得到较长的一段。

::: example 分一条边 {#ex-bisector}
三角形$ABC$中，$AB = 6$，$AC = 8$，$BC = 7$。$\angle A$的平分线与$BC$交于$D$。求$BD$和$DC$。
::: solution
**思路：**[[#eq-bisector]]给出比；边$BC$给出总长。

$BD : DC = 6 : 8 = 3 : 4$，且$BD + DC = 7$，所以$BD = 3$，$DC = 4$。
:::
:::

## 相似图形的面积

::: theorem 相似三角形的面积 {#thm-areas}
如果两个三角形相似，相似比为$k$，那么它们的面积之比为$k^2$。
:::

::: proof
按$k$放大，把每个长度都乘以$k$，特别是一条底和这条底上的高。所以面积$\frac12 \times \text{底} \times \text{高}$乘以$k \cdot k = k^2$。
:::

::: widget transform2d
matrix: 2,0; 0,2
caption: 以原点为中心、相似比为$2$的位似（放大）。每个长度都加倍，单位正方形变成面积为$4 = 2^2$（行列式）的正方形。把矩阵改为$3, 0; 0, 3$：面积乘以$9$。面积总是按长度相似比的平方变化。
:::

::: example 三角形中的正方形 {#ex-square}
一个三角形的底为$12$，高为$6$。一个正方形立在底边上，它的两个上顶点分别在三角形的另外两条边上。求正方形的边长。
::: solution
**思路：**正方形的上边在顶部截出一个与整个三角形相似的小三角形；比较它们的底和高。

设正方形的边长为$s$。它的上边平行于底边，所以截出一个与整个三角形相似的三角形（[[#thm-intercept]]），底为$s$，高为$6 - s$。在相似三角形中，底与高成相同的比：

$$
\frac{s}{12} = \frac{6 - s}{6} \quad\Longrightarrow\quad 6s = 72 - 12s \quad\Longrightarrow\quad s = 4.
$$

一般地，底为$b$、高为$h$的三角形能容纳边长为$\dfrac{bh}{b + h}$的正方形。
:::
:::

::: quiz
两个相似三角形的对应边为$4$和$6$。较小的面积为$20$。较大的面积是多少？
- [ ] $30$
- [x] $45$
- [ ] $36$
- [ ] $40$
::: solution
相似比为$\frac64 = \frac32$，所以面积之比为$\left(\frac32\right)^2 = \frac94$。较大的面积为$20 \cdot \frac94 = 45$。
:::
:::

::: application 测量够不着的东西
几千年来，测量员和绘图员一直用相似三角形求出无法直接测量的高度和距离——由影子求建筑物的高，在河的一岸求河宽。小孔成像也是同样的道理：像是物体的一个缩小的、倒立的相似复制品，大小之比等于到小孔的距离之比。
:::

::: history
据后来的希腊作者记载，米利都的泰勒斯（Thales of Miletus，公元前六世纪）把埃及金字塔的影子与一根竿子的影子相比较，测出了金字塔的高度——正是本章开头的方法。欧几里得（Euclid）《几何原本》（*Elements*，约公元前300年）第六卷讲相似图形：命题2是平行线分线段成比例定理，命题3是角平分线定理。欧几里得用三角形的面积证明命题2，和我们的做法一样。任意四边形各边中点构成平行四边形这一事实（见下面的习题），以约1700年前后的法国数学家伐里农（Pierre Varignon）命名。
:::

## 后续内容

相似三角形是三角学的基础（[[trigonometry/right-angled-triangles]]）：直角三角形各边之比只取决于它的角，因为角相同的直角三角形都相似。在圆中，相似三角形给出相交弦定理（[[olympiad-geometry-1/circle-problems]]）和圆幂（[[olympiad-geometry-2/power-of-a-point]]）。角平分线定理在[[olympiad-geometry-2/ceva-and-menelaus]]中再次出现，把位似作为证明工具见[[olympiad-geometry-2/transformations-in-proofs]]。

::: summary
- 相似三角形的角相等，边成比例（[[#def-similar]]）；判定方法AA、SAS、SSS（[[#thm-tests]]）。导角能找出它们。
- 平行于一边的直线截另两边成相同的比，并截出一个相似三角形（[[#thm-intercept]]）。
- 连接两边中点的线段平行于第三边，且等于它的一半（[[#thm-midpoint]]）。
- $\angle A$的平分线分$BC$成$AB : AC$（[[#thm-bisector]]）。
- 相似图形的面积按$k^2$变化（[[#thm-areas]]）。
- 有用的结论：直角三角形中$CH^2 = AH \cdot HB$；梯形中过对角线交点的线段长为$\frac{2ab}{a + b}$；三角形中的正方形边长为$\frac{bh}{b + h}$。
:::

## 习题

::: exercise 影子 {level=1 check="9"}
一根高$1.5$ m的柱子投下$2$ m长的影子。同一时刻一棵树投下$12$ m长的影子。树高多少米？
::: solution
两个三角形相似，相似比为$\frac{12}{2} = 6$，所以树高$6 \cdot 1.5 = 9$ m。
:::
:::

::: exercise 一条平行线 {level=1 check="15/2"}
在三角形$ABC$中，$D$在$AB$上，$E$在$AC$上，$DE \parallel BC$。若$AD = 4$，$DB = 6$，$AE = 5$，求$EC$。
::: solution
由[[#eq-intercept]]，$\dfrac{4}{6} = \dfrac{5}{EC}$，所以$EC = \dfrac{30}{4} = 7.5$。
:::
:::

::: exercise 角平分线 {level=2 check="5"}
三角形$ABC$中，$AB = 10$，$AC = 6$，$BC = 8$。$\angle A$的平分线与$BC$交于$D$。求$BD$。
::: solution
由[[#thm-bisector]]，$BD : DC = 10 : 6 = 5 : 3$，且$BD + DC = 8$，所以$BD = 5$（$DC = 3$）。
:::
:::

::: exercise 过交点的线段 {level=2 check="8"}
一个梯形平行的两边为$6$和$12$。过对角线交点且平行于两底的直线与另外两边交于$E$和$F$。求$EF$。
::: solution
**思路：**仿照[[#ex-trapezium]]。对角线被分成$12 : 6 = 2 : 1$，所以$EF$的每一半是$\frac{1}{3} \cdot 12 = 4$（或$\frac23 \cdot 6 = 4$），$EF = 8 = \frac{2 \cdot 6 \cdot 12}{18}$。
:::
:::

::: exercise 另一个正方形 {level=2 check="6"}
一个三角形的底为$10$，高为$15$。一个正方形立在底边上，两个上顶点在另外两条边上。求正方形的边长。
::: solution
和[[#ex-square]]一样，$\dfrac{s}{10} = \dfrac{15 - s}{15}$，所以$15s = 150 - 10s$，$s = 6$。（用公式检验：$\frac{10 \cdot 15}{25} = 6$。）
:::
:::

::: exercise 从斜边出发 {level=2 check="6"}
直角三角形从直角顶点引的高把斜边分成长为$3$和$12$的两段。求这条高。
::: solution
由[[#ex-altitude]]，$h^2 = 3 \cdot 12 = 36$，所以$h = 6$。
:::
:::

::: exercise 黄金三角形 {level=3 check="(sqrt(5)-1)/2"}
三角形$ABC$中，$AB = AC = 1$，$\angle A = 36^\circ$。求$BC$。
::: hint
作$\angle B$的平分线。你在[[olympiad-geometry-1/angle-chasing]]的一道习题中见过这个三角形。
:::
::: solution
**思路：**$\angle B$的平分线截出一个角相同的较小三角形；相似给出一个二次方程。

两底角都是$72^\circ$。设$\angle B$的平分线与$AC$交于$D$，设$BC = x$。

- $\angle DBC = 36^\circ$，$\angle C = 72^\circ$，所以$\angle BDC = 72^\circ$：三角形$BDC$是等腰三角形，$BD = BC = x$。
- $\angle DBA = 36^\circ = \angle A$，所以三角形$ABD$是等腰三角形，$AD = BD = x$。因此$DC = 1 - x$。
- 三角形$BDC$与$ABC$的角都是$36^\circ, 72^\circ, 72^\circ$，所以它们相似：$\dfrac{DC}{BC} = \dfrac{BC}{AC}$，即$\dfrac{1 - x}{x} = \dfrac{x}{1}$。

所以$x^2 + x - 1 = 0$，正根为$x = \dfrac{\sqrt5 - 1}{2} \approx 0.618$——黄金比出现了。
:::
:::

::: exercise 四边形各边的中点 {level=3}
$ABCD$是任意四边形，$K, L, M, N$分别是$AB, BC, CD, DA$的中点。求证：$KLMN$是平行四边形。
::: hint
作对角线$AC$，两次使用三角形中位线定理。
:::
::: solution
**思路：**中位线定理把$KL$和$NM$都与同一条对角线联系起来。

在三角形$ABC$中，$K$和$L$是$AB$和$BC$的中点，所以$KL \parallel AC$，$KL = \frac12 AC$（[[#thm-midpoint]]）。在三角形$ADC$中，$N$和$M$是$AD$和$DC$的中点，所以$NM \parallel AC$，$NM = \frac12 AC$。因此$KL$与$NM$平行且相等，而一组对边平行且相等的四边形是平行四边形。
:::
:::

::: exercise 两根杆子 {level=3 check="2"}
两根竖直的杆子立在平地上，高分别为$6$ m和$3$ m。从每根杆子的顶端向另一根杆子的底部拉一根绳子。两根绳子在离地面多高处相交？
::: hint
设交点高度为$h$，两杆之间的距离为$d$。用两对相似三角形；$d$会消去。
:::
::: solution
**思路：**交点把地面上的距离分成两部分；每部分由一对相似三角形给出，相加后消去$d$。

设两杆立在$P$和$Q$，相距$d$，绳子在地面上一点$X$上方高$h$处相交，$PX = u$，$XQ = v$，$u + v = d$。从$P$处$6$ m杆的顶端到$Q$的绳子给出相似三角形：$\dfrac{h}{6} = \dfrac{v}{d}$。从$Q$处$3$ m杆的顶端到$P$的绳子给出$\dfrac{h}{3} = \dfrac{u}{d}$。相加，

$$
\frac{h}{6} + \frac{h}{3} = \frac{u + v}{d} = 1 \quad\Longrightarrow\quad \frac{h}{2} = 1 \quad\Longrightarrow\quad h = 2.
$$

无论两杆相距多远，绳子都在离地面$2$ m处相交。（一般地，$\frac{1}{h} = \frac1a + \frac1b$；比较[[#ex-trapezium]]，那里的$EF$是它的两倍。）
:::
:::
