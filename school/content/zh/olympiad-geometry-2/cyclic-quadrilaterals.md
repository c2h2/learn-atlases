不在一条直线上的任意三点恰在一个圆上。四个点通常不在一个圆上：第四个点必须恰好落在过另外三点的圆上。所以当四个点**确实**在一个圆上时，这是真正的信息——在竞赛几何中，它是最有用的一种信息，因为过四点的圆一下子产生一整族相等的角。

本章讲怎样**识别**四点共圆（圆的各定理的逆定理），怎样**利用**共圆（借助圆导角，以及用托勒密定理处理长度），还有两个展示这一方法的经典结论：西姆松线和密克定理。

## 四点何时共圆？

::: definition 共圆的点 {#def-concyclic}
如果一个圆经过所有这些点，就说这些点**共圆**。如果一个四边形的四个顶点共圆，它就是**圆内接四边形**；这个圆是它的**外接圆**。
:::

由[[olympiad-geometry-1/circle-problems]]我们知道圆内接四边形$ABCD$的两个事实：同弧所对的角相等（例如$\angle ABD = \angle ACD$），对角之和为$180^\circ$。正是它们的逆定理使这些事实如此有力。

::: theorem 四点共圆的判定 {#thm-tests}
设$ABCD$是凸四边形。下列每个条件都能推出$ABCD$是圆内接四边形（并且当它是圆内接四边形时每个条件都成立）：

1. 一条边对另两个顶点所张的角相等：$\angle ABD = \angle ACD$（或对任意一边和它对面的两个顶点同样成立）；
2. 对角之和为$180^\circ$：$\angle A + \angle C = 180^\circ$；
3. 一个外角等于它的内对角。
:::

::: proof
**判定1。**点$B$和$C$在直线$AD$的同侧（四边形是凸的）。设$\omega$是过$A$、$B$、$D$的圆，射线$AC$与$\omega$再交于$C'$，它与$B$在$AD$的同侧。由圆周角定理，$\angle AC'D = \angle ABD = \angle ACD$。假设$C \ne C'$。两点都在从$A$出发的射线上，所以在三角形$DCC'$中，$\angle ACD$与$\angle AC'D$这两个角一个是外角，另一个是与它不相邻的内角；由外角定理（[[olympiad-geometry-1/triangle-facts]]），外角严格大于这个内角——但它们相等。所以$C = C'$在$\omega$上。

**判定2。**设$\omega$是过$B$、$C$、$D$的圆，$A'$是$\omega$上不含$C$的弧$BD$上的任意一点。则$BA'DC$是圆内接四边形，所以$\angle BA'D = 180^\circ - \angle C = \angle A$。点$A$和$A'$在$BD$的同侧，看线段$BD$的视角相同；由判定1（应用于由$B$、$D$、$A$、$A'$构成的四边形），$A$在过$B$、$D$、$A'$的圆上，即在$\omega$上。

**判定3**是判定2换了一种说法：$B$处的外角是$180^\circ - \angle B$，所以它等于$\angle D$当且仅当$\angle B + \angle D = 180^\circ$。
:::

最常见的特殊情形：若$\angle ABD = \angle ACD = 90^\circ$，则$B$和$C$在以$AD$为直径的圆上。**同一线段上的两个直角给出一个圆。**

::: example 圆内接四边形中的角 {#ex-chase}
$ABCD$是圆内接四边形，$\angle ABD = 35^\circ$，$\angle DBC = 45^\circ$，$\angle BDC = 40^\circ$。求$ABCD$的四个角以及两条对角线的夹角。
::: solution
**思路：**把每个已知角移到它所对的弦的另一端。

- $\angle ACD = \angle ABD = 35^\circ$（都对着$AD$）；$\angle CAD = \angle CBD = 45^\circ$（对着$CD$）；$\angle BAC = \angle BDC = 40^\circ$（对着$BC$）。
- $\angle A = \angle BAC + \angle CAD = 85^\circ$，所以$\angle C = 180^\circ - 85^\circ = 95^\circ$。
- $\angle B = \angle ABD + \angle DBC = 80^\circ$，所以$\angle D = 100^\circ$。
- 设对角线交于$P$。在三角形$ABP$中，$\angle BAP = 40^\circ$，$\angle ABP = 35^\circ$，所以$\angle APB = 105^\circ$，对角线的夹角为$105^\circ$和$75^\circ$。

验证：$85^\circ + 80^\circ + 95^\circ + 100^\circ = 360^\circ$。
:::
:::

::: example 高的垂足 {#ex-orthic}
在锐角三角形$ABC$中，高为$AD$、$BE$、$CF$，交于$H$。证明：(a) $B$、$C$、$E$、$F$四点共圆，且$\angle AFE = \angle C$；(b) 三条高平分三角形$DEF$的三个角，所以$H$是它的内心，并且$\angle EDF = 180^\circ - 2A$。
::: solution
**思路：**同一线段上的直角给出圆；圆给出相等的角。

(a) $\angle BEC = \angle BFC = 90^\circ$，所以$E$和$F$在以$BC$为直径的圆上，$BCEF$是圆内接四边形。它在$F$处的外角等于内对角$C$（[[#thm-tests]]的判定3，正向使用）：$\angle AFE = \angle ECB = \angle C$。（所以三角形$AEF$与三角形$ACB$相似，顶点顺序相反。）

(b) 同理，$A$、$C$、$D$、$F$在以$AC$为直径的圆上，$\angle BFD = \angle C$。因为$CF \perp AB$，
$$
\angle EFC = 90^\circ - \angle AFE = 90^\circ - C = 90^\circ - \angle BFD = \angle CFD.
$$
所以$FC$——即高$FH$——平分角$EFD$。在$D$和$E$处作同样的论证，可知另外两条高平分$DEF$的另两个角，所以$H$是它的内心。最后$\angle EFD = 180^\circ - \angle AFE - \angle BFD = 180^\circ - 2C$，同理$\angle EDF = 180^\circ - 2A$。
:::
:::

::: quiz
在三角形$ABC$中，$CA$上的点$E$与$AB$上的点$F$满足$\angle AFE = \angle ACB$。哪四点必定共圆？
- [ ] $A$、$E$、$F$、$C$
- [x] $B$、$C$、$E$、$F$
- [ ] $A$、$B$、$E$、$F$
- [ ] 一般没有
::: solution
$\angle AFE$是四边形$BCEF$在$F$处的外角，它等于内对角$C$。由[[#thm-tests]]的判定3，$BCEF$是圆内接四边形。这样的直线$EF$叫做$BC$的**逆平行线**。
:::
:::

::: warning 用等角之前先检查在哪一侧
判定1要求两个顶点在线段的**同侧**。如果$B$和$C$在$AD$的两侧，那么等角$\angle ABD = \angle ACD$**不能**推出$A$、$B$、$C$、$D$共圆（把$B$关于直线$AD$作对称就能看出原因）；在两侧时，共圆的条件是两个角之和为$180^\circ$。在书面解答中，要说明你处于哪种情形——这是竞赛导角中最常见的漏洞。
:::

## 托勒密定理

圆的各定理是关于角的。托勒密定理是圆内接四边形中关于**长度**的重要事实。

::: theorem 托勒密定理 {#thm-ptolemy}
在圆内接四边形$ABCD$中，两条对角线之积等于两组对边乘积之和：
$$
AC \cdot BD = AB \cdot CD + AD \cdot BC.
$$ {#eq-ptolemy}
:::

::: proof
**思路：**把对角线$AC$分成两段，每一段都由一对相似三角形求出。

在对角线$AC$上取点$E$，使$\angle ABE = \angle DBC$。

**第一对。**在三角形$ABE$与$DBC$中：由$E$的取法，$\angle ABE = \angle DBC$；又$\angle BAE = \angle BAC = \angle BDC$（都对着弧$BC$）。所以$\triangle ABE \sim \triangle DBC$，$\dfrac{AE}{AB} = \dfrac{DC}{DB}$，即
$$
AE \cdot BD = AB \cdot CD.
$$
**第二对。**在$\angle ABE = \angle DBC$两边都加上$\angle EBD$，得$\angle ABD = \angle EBC$。又$\angle BDA = \angle BCA = \angle BCE$（都对着弧$AB$）。所以$\triangle ABD \sim \triangle ECB$，$\dfrac{EC}{BC} = \dfrac{AD}{BD}$，即
$$
EC \cdot BD = AD \cdot BC.
$$
两式相加，$(AE + EC)\cdot BD = AB\cdot CD + AD\cdot BC$，而$AE + EC = AC$。
:::

::: remark 托勒密不等式
对于**不是**圆内接的四边形，这个等式不成立；事实上对每个这样的四边形都有$AC\cdot BD < AB\cdot CD + AD\cdot BC$。所以**托勒密不等式**$AC\cdot BD \le AB\cdot CD + AD\cdot BC$取等号是四点共圆的又一个判定。通常的证明要用反演或复数，超出了本课程的范围。
:::

::: widget polygon
points: 5,0; 3,4; -4,3; 0,-5
lengths: true
diagonals: true
caption: 四个顶点都在圆$x^2 + y^2 = 25$上。四条边为$\sqrt{20}$、$\sqrt{50}$、$\sqrt{80}$、$\sqrt{50}$，两条对角线都是$\sqrt{90}$。托勒密：$\sqrt{90}\cdot\sqrt{90} = 90$，而$\sqrt{20}\cdot\sqrt{80} + \sqrt{50}\cdot\sqrt{50} = 40 + 50 = 90$。把一个顶点拖到圆上另一个整点，例如$(-3, -4)$，再验证一次；然后把它拖离圆，看对角线之积变得小于那个和。
:::

::: example 托勒密定理给出勾股定理 {#ex-rectangle}
对矩形应用托勒密定理。
::: solution
**思路：**矩形是圆内接四边形（对角为$90^\circ + 90^\circ$），所以可以用托勒密定理。

在矩形$ABCD$中，边$AB = CD = a$，$BC = AD = b$，对角线$AC = BD = d$，[[#eq-ptolemy]]给出$d \cdot d = a\cdot a + b\cdot b$：这就是勾股定理。托勒密定理是勾股定理向所有圆内接四边形的推广。
:::
:::

::: example 正三角形外接圆上的点 {#ex-equilateral}
$ABC$是正三角形，$P$是它的外接圆上不含$A$的弧$BC$上的一点。证明$PA = PB + PC$。
::: solution
**思路：**$ABPC$是圆内接四边形，它的边$AB$、$AC$和对角线$BC$都相等——所以在托勒密定理中可以约去。

沿圆依次排列的顶点是$A$、$B$、$P$、$C$。对$ABPC$（对角线为$AP$和$BC$）用托勒密定理：
$$
AP \cdot BC = AB \cdot PC + AC \cdot BP.
$$
由$AB = BC = CA = x$，这就是$AP\cdot x = x\cdot PC + x\cdot PB$，除以$x$得$PA = PB + PC$。
:::
:::

::: example 正五边形的对角线 {#ex-pentagon}
正五边形的边长为$1$。求它的对角线长$d$。
::: solution
**思路：**正五边形的四个顶点构成一个圆内接四边形，它的边和对角线都是$1$或$d$。

设五边形为$ABCDE$。它的所有顶点都在一个圆上，所以$ABCD$是圆内接四边形，边$AB = BC = CD = 1$，$DA = d$（五边形的一条对角线），对角线$AC = BD = d$。托勒密：
$$
d\cdot d = 1\cdot 1 + d\cdot 1, \qquad d^2 - d - 1 = 0, \qquad d = \frac{1 + \sqrt5}{2} \approx 1.618,
$$
取正根。正五边形的对角线等于边长乘以黄金比。
:::
:::

## 西姆松线

::: theorem 西姆松线 {#thm-simson}
设$P$是三角形$ABC$外接圆上的一点，$X$、$Y$、$Z$是从$P$到直线$BC$、$CA$、$AB$的垂线的垂足。则$X$、$Y$、$Z$共线。（这条直线叫做$P$的**西姆松线**。）
:::

::: proof
我们在下图所示的情形下给出证明：$P$在不含$A$的弧$BC$上，$X$和$Z$分别在边$BC$和$AB$上，$Y$在$AC$于$C$之外的延长线上。其他位置的证明相同，只是有些角要换成它们的补角。

因为$\angle PZB = \angle PXB = 90^\circ$，点$Z$和$X$在以$PB$为直径的圆上。因为$\angle PXC = \angle PYC = 90^\circ$，点$X$和$Y$在以$PC$为直径的圆上。

- 在圆$PZBX$中，角$\angle BXZ$与$\angle BPZ$对着同一条弦$BZ$，所以$\angle BXZ = \angle BPZ = 90^\circ - \angle PBZ = 90^\circ - \angle ABP$。
- 在圆$PXCY$中，同理$\angle CXY = \angle CPY = 90^\circ - \angle PCY$。
- 角$\angle PCY$是圆内接四边形$ABPC$在$C$处的外角，所以它等于内对角：$\angle PCY = \angle ABP$。

因此$\angle BXZ = \angle CXY$。点$B$、$X$、$C$在一条直线上，$Z$、$Y$在它的两侧，所以这两个角是对顶角，$Z$、$X$、$Y$在一条直线上。
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2); -(x + 5)/3; 25 - 7x; (x + 5)/2; (-3x - 5)/4
labels: 外接圆; ; $BC$; $CA$; $AB$; 西姆松线
points: 3,4; -5,0; 4,-3; 0,-5; 1,-2; 4.2,-4.4; -3,1
x: -7, 7
y: -7, 7
equal: true
caption: 圆$x^2 + y^2 = 25$上的三角形$A = (3, 4)$，$B = (-5, 0)$，$C = (4, -3)$，以及弧$BC$上的点$P = (0, -5)$。从$P$出发的垂线的垂足是$BC$上的$X = (1, -2)$、$CA$延长线上的$Y = (4.2, -4.4)$和$AB$上的$Z = (-3, 1)$——三点都在直线$y = -\frac{3x + 5}{4}$上。自己验证一个垂足：$PX$的斜率为$3$，而$3 \cdot \left(-\frac13\right) = -1$。
:::

逆命题也成立：若三个垂足共线，则$P$在外接圆上——把证明倒过来读即可。

## 密克定理

::: theorem 密克定理 {#thm-miquel}
设$D$、$E$、$F$是三角形$ABC$的边$BC$、$CA$、$AB$上的点。则圆$AEF$、$BFD$和$CDE$经过一个公共点（**密克点**）。
:::

::: proof
我们在圆$AEF$与$BFD$再交于三角形内部一点$M$的情形下给出证明（其他情形相同，只需对角作适当的改变）。我们证明$M$在圆$CDE$上。

四边形$AFME$是圆内接四边形，所以$\angle FME = 180^\circ - A$；四边形$BDMF$是圆内接四边形，所以$\angle DMF = 180^\circ - B$。$M$周围的三个角之和为$360^\circ$，所以
$$
\angle EMD = 360^\circ - (180^\circ - A) - (180^\circ - B) = A + B = 180^\circ - C.
$$
所以在四边形$CDME$中，$M$和$C$处的角之和为$180^\circ$，由[[#thm-tests]]的判定2，它是圆内接四边形。
:::

::: example 两个圆与一条转动的直线 {#ex-two-circles}
两圆交于$P$和$Q$。过$P$的一条直线与第一个圆再交于$A$，与第二个圆再交于$B$，$P$在$A$与$B$之间。证明无论这条直线怎样取，三角形$QAB$的各角都不变。
::: solution
**思路：**$QAB$在$A$和$B$处的角都是一条固定弦$QP$所对的圆周角。

在第一个圆中，$\angle QAB = \angle QAP$是弦$QP$所对的圆周角；直线转动时，$A$沿同一段弧运动，所以这个角不变。在第二个圆中，$\angle QBA = \angle QBP$也是弦$QP$所对的圆周角，也不变。所以$QAB$的三个角都是固定的：对不同直线得到的三角形$QAB$都相似，并以$Q$为公共顶点。（在[[olympiad-geometry-2/transformations-in-proofs]]中，这成为以$Q$为中心的**旋转相似**，而$Q$是一个密克点。）
:::
:::

::: application 托勒密的弦表
托勒密需要他的定理来研究天文学。在半径固定的圆中，圆心角为$\theta$的弧所对的弦长为$2R\sin\frac\theta2$，所以弦表就是正弦表。把托勒密定理应用于以一条直径为一边的四边形，可以由两段弧的弦求出它们之差所对的弦——这就是我们今天写成$\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$的公式。借助它，从几条已知的弦出发，他计算出了每隔半度的弦表。
:::

::: history
托勒密（Claudius Ptolemy）约在公元150年前后于亚历山大工作，他在现称《天文学大成》（Almagest）的天文学著作第一卷中证明了关于圆内接四边形的这个定理，并用它造出了弦表。西姆松线以苏格兰数学家西姆松（Robert Simson，1687–1768）命名，但在他的著作中并没有找到它；已知最早发表的陈述是华莱士（William Wallace）在1799年给出的。密克定理以19世纪发表它的密克（Auguste Miquel）命名。
:::

## 后续内容

识别圆内接四边形是竞赛中导角的核心，后面几乎每一章都要用到它。[[olympiad-geometry-2/power-of-a-point]]给出用长度判定四点共圆的方法（$PA\cdot PB = PC\cdot PD$），它常常比用角更容易验证。[[#ex-two-circles]]中的密克点在[[olympiad-geometry-2/transformations-in-proofs]]中作为旋转相似的中心再次出现，而隐藏在托勒密定理中的和角公式见[[trigonometry/addition-formulae]]。

::: summary
- 如果一条线段对同侧另两点所张的角相等，或四边形的对角之和为$180^\circ$，或一个外角等于内对角，那么四点共圆（[[#thm-tests]]）。
- 同一线段上的两个直角使四点在以该线段为直径的圆上。
- 在锐角三角形中，$BCEF$是圆内接四边形，$\angle AFE = C$，三条高平分垂足三角形的三个角（[[#ex-orthic]]）。
- 托勒密定理：对圆内接四边形$ABCD$，$AC\cdot BD = AB\cdot CD + AD\cdot BC$（[[#thm-ptolemy]]）；它包含勾股定理，并给出正五边形中的黄金比。
- 从外接圆上一点到三边的垂线的垂足共线（[[#thm-simson]]）。
- 圆$AEF$、$BFD$、$CDE$有一个公共点（[[#thm-miquel]]）。
:::

## 习题

::: exercise B处的两个角 {level=1 check="95"}
$ABCD$是圆内接四边形，$\angle ABD = 38^\circ$，$\angle DBC = 47^\circ$。求$\angle ADC$的度数。
::: solution
$\angle ABC = 38^\circ + 47^\circ = 85^\circ$，圆内接四边形的对角之和为$180^\circ$，所以$\angle ADC = 95^\circ$。
:::
:::

::: exercise 正三角形的外接圆上 {level=1 check="8"}
$P$在正三角形$ABC$的外接圆上不含$A$的弧$BC$上，$PB = 3$，$PC = 5$。求$PA$。
::: solution
由[[#ex-equilateral]]，$PA = PB + PC = 8$。
:::
:::

::: exercise 梯形的对角线 {level=2 check="sqrt(65)"}
一个等腰梯形的两条平行边长为$4$和$10$，两腰长为$5$。求它的对角线长。
::: hint
等腰梯形是圆内接四边形。
:::
::: solution
**思路：**对两条相等的对角线和两条相等的腰用托勒密定理。

等腰梯形的两底角相等，两平行边之间的同旁内角之和为$180^\circ$，所以对角之和为$180^\circ$，梯形是圆内接四边形（[[#thm-tests]]）。它的两条对角线相等，设为$d$。托勒密：$d\cdot d = 5\cdot 5 + 4\cdot 10 = 65$，所以$d = \sqrt{65}$。

用坐标验证：顶点为$(0, 0)$、$(10, 0)$、$(7, 4)$、$(3, 4)$（两腰为$\sqrt{9 + 16} = 5$）；从$(0, 0)$到$(7, 4)$的对角线长为$\sqrt{49 + 16} = \sqrt{65}$。
:::
:::

::: exercise 垂足三角形 {level=2 check="80"}
在三角形$ABC$中，$\angle A = 50^\circ$，$\angle B = 60^\circ$，$\angle C = 70^\circ$，$D$、$E$、$F$是从$A$、$B$、$C$出发的高的垂足。求$\angle EDF$的度数。
::: solution
三角形是锐角三角形，所以由[[#ex-orthic]]，$\angle EDF = 180^\circ - 2A = 180^\circ - 100^\circ = 80^\circ$。（同理$DEF$的另两个角为$180^\circ - 120^\circ = 60^\circ$和$180^\circ - 140^\circ = 40^\circ$；三角之和为$180^\circ$。）
:::
:::

::: exercise 四边形的角平分线 {level=2}
凸四边形$ABCD$的四条内角平分线围成四边形$KLMN$，其中$K$是$A$、$B$处角平分线的交点，$L$是$B$、$C$处的，$M$是$C$、$D$处的，$N$是$D$、$A$处的。假设这四个点互不相同。证明$KLMN$是圆内接四边形。
::: solution
**思路：**$KLMN$每个顶点处的角来自一个含两个半角的三角形。

在三角形$ABK$中，$\angle AKB = 180^\circ - \frac12 A - \frac12 B$。在三角形$CDM$中，$\angle CMD = 180^\circ - \frac12 C - \frac12 D$。$KLMN$在$K$和$M$处的角就是这两个角（依图形而定，为对顶角或就是同一个角），所以它们之和为
$$
360^\circ - \tfrac12(A + B + C + D) = 360^\circ - 180^\circ = 180^\circ.
$$
由[[#thm-tests]]，$KLMN$是圆内接四边形。
:::
:::

::: exercise 一个不变的角 {level=2 check="80"}
两圆交于$P$和$Q$。过$P$的一条直线与第一个圆再交于$A$，与第二个圆再交于$B$，$P$在$A$与$B$之间。对其中一条这样的直线，$\angle QAB = 40^\circ$，$\angle QBA = 60^\circ$。过$P$的另一条直线与两圆再交于$A'$和$B'$（$P$同样在它们之间）。求$\angle A'QB'$的度数。
::: solution
**思路：**由[[#ex-two-circles]]，三角形$QA'B'$与$QAB$的各角相同。

$\angle QA'B' = \angle QAB = 40^\circ$，$\angle QB'A' = \angle QBA = 60^\circ$，所以$\angle A'QB' = 180^\circ - 40^\circ - 60^\circ = 80^\circ$。
:::
:::

::: exercise 互相垂直的对角线 {level=3}
圆内接四边形$ABCD$的两条对角线互相垂直，交于$P$。过$P$且垂直于$AB$的直线与$CD$交于$M$。证明$M$是$CD$的中点。
::: hint
在三角形$MPC$中找到两个相等的角，证明$MP = MC$；然后对$MD$做同样的事。
:::
::: solution
**思路：**导角，使三角形$MPC$和$MPD$成为等腰三角形。

设从$P$出发的垂线与$AB$交于$H$。在直角三角形$APB$中，高$PH$给出$\angle HPA = 90^\circ - \angle PAH = \angle PBA$。角$\angle MPC$与$\angle HPA$是对顶角，而$\angle PBA = \angle DBA = \angle DCA = \angle MCP$（弧$AD$所对的圆周角）。因此$\angle MPC = \angle MCP$，三角形$MPC$是等腰三角形，$MP = MC$。

同理$\angle MPD = \angle HPB = \angle PAB = \angle CAB = \angle CDB = \angle MDP$，所以$MP = MD$。因此$MC = MD$，$M$是$CD$的中点。（这就是**婆罗摩笈多定理**（Brahmagupta's theorem）。）
:::
:::

::: exercise 正七边形 {level=3}
正七边形的边长为$a$，它有两种不同长度的对角线$b < c$。证明$\dfrac1a = \dfrac1b + \dfrac1c$。
::: hint
对由顶点$A_0, A_1, A_2, A_4$构成的四边形应用托勒密定理。
:::
::: solution
**思路：**同[[#ex-pentagon]]，选四个顶点，使它们的边和对角线恰好是$a$、$b$、$c$的适当组合。

把顶点编号为$A_0, A_1, \dots, A_6$。$A_i$与$A_j$之间的距离只取决于它们沿七边形相隔几步：相隔$1$步为$a$，$2$步为$b$，$3$步为$c$。四边形$A_0A_1A_2A_4$是圆内接四边形，边$A_0A_1 = a$，$A_1A_2 = a$，$A_2A_4 = b$，$A_4A_0 = c$（反方向相隔三步），对角线$A_0A_2 = b$，$A_1A_4 = c$。托勒密：
$$
b\cdot c = a\cdot b + a\cdot c.
$$
除以$abc$得$\frac1a = \frac1c + \frac1b$。
:::
:::

::: exercise 对角线之比 {level=3}
证明在圆内接四边形$ABCD$中，
$$
\frac{AC}{BD} = \frac{AB\cdot AD + CB\cdot CD}{BA\cdot BC + DA\cdot DC}.
$$
::: hint
用两种方法计算$ABCD$的面积：作为$[ABD] + [CBD]$，以及作为$[ABC] + [ADC]$。四个三角形的外接圆半径都是$R$，三边为$x, y, z$的三角形面积为$\frac{xyz}{4R}$（[[olympiad-geometry-2/trig-and-coordinates]]）。
:::
::: solution
**思路：**由三个顶点构成的每个三角形都有相同的外接圆，所以公式$[\,\cdot\,] = \frac{xyz}{4R}$把面积化为分母相同的长度之积。

沿$BD$切开：
$$
[ABCD] = [ABD] + [CBD] = \frac{AB\cdot AD\cdot BD}{4R} + \frac{CB\cdot CD\cdot BD}{4R} = \frac{BD\,(AB\cdot AD + CB\cdot CD)}{4R}.
$$
沿$AC$切开：
$$
[ABCD] = [ABC] + [ADC] = \frac{AC\,(BA\cdot BC + DA\cdot DC)}{4R}.
$$
两个表达式相等；约去$4R$并整理就得到这个公式。它与托勒密定理（给出乘积$AC\cdot BD$）一起，由四条边确定了两条对角线。
:::
:::
