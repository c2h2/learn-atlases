这里有一道看起来毫无希望的题。等边三角形$ABC$内部的一点$P$到$A$的距离是$3$ cm，到$B$是$4$ cm，到$C$是$5$ cm。$\angle APB$有多大？这三段长度在图中相距甚远，图中没有哪个三角形以它们为三边。但把图形的一部分绕$B$旋转$60^\circ$，长度$3$、$4$、$5$就聚到同一个直角三角形里了。答案$150^\circ$只需要三行就能得到。

全等三角形是几何证明的主力：两个互为复制品的三角形，所有边和角都对应相等，所以证出一个相等关系，就能得到好几个我们需要的相等关系。在竞赛中，全等三角形很少从一开始就在图中。本章讲构造它们的两种方法：作**辅助线**，以及把图形的一部分**旋转**。

## 全等三角形

::: definition 全等三角形 {#def-congruent}
如果一个三角形能通过平移、旋转（必要时翻折）移到另一个三角形上，使两者完全重合，这两个三角形就叫做**全等三角形**。当$A, B, C$依次与$D, E, F$重合时，记作$\triangle ABC \cong \triangle DEF$；这时$AB = DE$，$BC = EF$，$CA = FD$，且$\angle A = \angle D$，$\angle B = \angle E$，$\angle C = \angle F$。
:::

字母的顺序很重要：它告诉读者哪个顶点对应哪个顶点。我们不必检验全部六个相等关系，三个合适的就够了。

::: theorem 全等三角形的判定 {#thm-tests}
两个三角形全等，如果它们满足：

- **SSS**（边边边）：三对边分别相等；
- **SAS**（边角边）：两对边分别相等，且它们的**夹角**相等；
- **ASA**（角边角）或**AAS**（角角边）：两对角分别相等，且有一对对应边相等；
- **HL**（斜边、直角边）：都有直角，斜边相等，且另有一对边相等。
:::

::: proof
每种判定方法所给的条件，都使三角形只能以一种方式画出（不计位置和翻折）。SAS：画出第一条边和它一端的角，再沿角的另一边截取第二条边——第三个顶点就确定了。ASA：边和两端的两个角确定了两条射线，它们的交点就是第三个顶点；对于AAS，第三个角等于$180^\circ$减去另外两个角，于是回到ASA。SSS：第三个顶点在以第一条边两端为圆心的两个圆上，两个交点互为镜像。HL：由勾股定理，第三条边也确定了，于是就是SSS。因此，由相同条件画出的两个三角形互为复制品。（在欧几里得的《几何原本》中，SAS是通过把一个三角形放到另一个上来说明的，其他判定方法都由它证出。）
:::

::: warning SSA不是判定方法
两条边和一个**不是**它们夹角的角，不能确定一个三角形。取$AB = 10$，$\angle B = 30^\circ$，$AC = 6$：以$A$为圆心、$6$为半径的圆与$\angle B$的另一边交于两点，得到两个三个量都相同的不同三角形。（HL是例外：所给的角是直角时，只有一个三角形。）同样，AAA也不是判定方法：角相等只能保证形状相同，不能保证大小相同——这两个三角形是相似的（[[olympiad-geometry-1/similar-triangles]]）。
:::

::: example 热身：筝形 {#ex-kite}
在四边形$ABCD$中，$AB = AD$，$CB = CD$。求证：对角线$AC$平分$A$和$C$处的角，并且它与对角线$BD$垂直。
::: solution
**思路：**一次全等得到相等的角；再用这些角进行第二次全等，得到直角。

三角形$ABC$与$ADC$中，$AB = AD$，$CB = CD$，$AC$是公共边，所以$\triangle ABC \cong \triangle ADC$（SSS）。因此$\angle BAC = \angle DAC$，$\angle BCA = \angle DCA$：$AC$平分这两个角。

设$AC$与$BD$交于$M$。三角形$ABM$与$ADM$中，$AB = AD$，$\angle BAM = \angle DAM$，$AM$是公共边，所以它们全等（SAS）。因此$\angle AMB = \angle AMD$；这两个角之和为$180^\circ$，所以都是$90^\circ$。同时$BM = DM$：对角线$AC$是$BD$的垂直平分线。
:::
:::

::: widget polygon
points: 0,0; 3,-2; 8,0; 3,2
symmetry: true
angles: true
lengths: true
caption: 筝形：两组相邻的边分别相等。它的对称轴是经过相等的边相交处两个顶点的那条对角线——[[#ex-kite]]中的全等$\triangle ABC \cong \triangle ADC$就是这个轴对称。拖动一个顶点，看看什么时候对称性能保持。
:::

## 辅助线

如果需要的三角形不在图中，就画一条线把它们造出来。有用的辅助线没有完整的清单，但有几种反复出现：连接两点、作垂线、作平行线，或者把中线延长一倍。

::: theorem 斜边的中点 {#thm-hypotenuse}
在直角三角形中，斜边的中点到三个顶点的距离相等。换句话说，斜边上的中线等于斜边的一半。
:::

::: proof
设三角形为$ABC$，$\angle C = 90^\circ$，$M$为$AB$的中点。**倍长中线**：把$CM$延长到$M$外的一点$D$，使$MD = MC$。

三角形$AMC$与$BMD$中，$MA = MB$，$MC = MD$，$M$处的对顶角相等，所以它们全等（SAS）。因此$BD = AC$，且$\angle MBD = \angle MAC$。这两个角是直线$AC$、$BD$被$AB$所截得的内错角，所以$BD \parallel AC$。于是$\angle DBC = 180^\circ - \angle ACB = 90^\circ$（同旁内角）。

现在三角形$ACB$与$DBC$中，$AC = DB$，直角$\angle ACB = \angle DBC$，$CB$是公共边，所以它们全等（SAS）。因此$CD = AB$，$CM = \frac12 CD = \frac12 AB = MA = MB$。
:::

这个证明中的技巧——**倍长中线**——值得记住它的名字。只要题目中出现一条边的中点，就试着把过这个中点的线段延长一倍：图形的两半就变得全等，并且出现一个平行四边形（上面的$ACBD$其实是矩形）。在[[olympiad-geometry-1/triangle-facts]]中，我们用同样的技巧证明了中线小于它两旁两边之和的一半。

::: example 含30°角的三角形 {#ex-thirty}
在三角形$ABC$中，$\angle C = 90^\circ$，$\angle A = 30^\circ$。求证：$BC = \frac12 AB$。
::: solution
**思路：**斜边的中点构成一个有$60^\circ$角的等腰三角形——所以它是等边三角形。

设$M$为$AB$的中点。由[[#thm-hypotenuse]]，$MB = MC$。所以三角形$MBC$是等腰三角形，且$\angle MBC = \angle ABC = 180^\circ - 90^\circ - 30^\circ = 60^\circ$；它的底角是$60^\circ$，所以三个角都是$60^\circ$，它是等边三角形。因此$BC = MB = \frac12 AB$。
:::
:::

::: application 找圆心
[[#thm-hypotenuse]]说明：直角三角形的三个顶点在一个以斜边中点为圆心的圆上。木工用这一点找圆桌面的圆心：把三角板（或一张纸）的直角顶点放在桌边上，标出它的两条边与桌边的交点，连接这两个记号——这条线段就是直径。这样做两次，两条直径的交点就是圆心。
:::

::: quiz
在三角形$ABC$中，$\angle C = 90^\circ$，$AB = 12$，$M$是$AB$的中点。$CM$是多少？
- [ ] $12$
- [x] $6$
- [ ] $4$
- [ ] 取决于另外两条边
::: solution
由[[#thm-hypotenuse]]，斜边上的中线等于斜边的一半：无论三角形形状如何，$CM = 6$。
:::
:::

## 旋转三角形

当图形中有两条相等的线段交于一点$O$——比如正方形或等边三角形的两条边——绕$O$的一次**旋转**就能把其中一条转到另一条上。把整个三角形跟着一起转，就能把长度和角从图形的一处搬到另一处。

::: theorem 旋转保持什么 {#thm-rotation}
设绕$O$旋转角$\theta$把$P$变到$P'$，把$Q$变到$Q'$。那么$\triangle OPQ \cong \triangle OP'Q'$；特别地，$P'Q' = PQ$。并且$OP = OP'$，$\angle POP' = \theta$，所以三角形$OPP'$是顶角为$\theta$的等腰三角形：$\theta = 60^\circ$时它是等边三角形，$\theta = 90^\circ$时它是等腰直角三角形。
:::

::: proof
绕$O$的旋转保持每个点到$O$的距离不变，并把从$O$出发的每条射线都转过同一个角$\theta$。所以$OP' = OP$，$OQ' = OQ$，且$\angle P'OQ' = \angle POQ$（两条射线转过同样的角，它们的夹角不变）。由SAS，$\triangle OPQ \cong \triangle OP'Q'$，所以$P'Q' = PQ$。最后，$OP = OP'$且$\angle POP' = \theta$给出等腰三角形$OPP'$；它的底角为$\frac12(180^\circ - \theta)$，$\theta = 60^\circ$时是$60^\circ$，$\theta = 90^\circ$时是$45^\circ$。
:::

::: widget transform2d
matrix: 0,-1; 1,0
vector: 2,1
caption: 矩阵$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$把平面绕原点旋转$90^\circ$。单位正方形被旋转而没有被拉伸（面积仍是$1$），向量转过一个直角而长度不变。拖动向量：箭头和它的像总是互相垂直且一样长——这就是[[#ex-squares]]背后的工具。
:::

::: example 两边上的正方形 {#ex-squares}
在三角形$ABC$的边$AB$和$AC$上向外作正方形$ABDE$和$ACFG$。求证：$EC = BG$，且$EC \perp BG$。
::: solution
**思路：**绕$A$旋转四分之一圈，把$E$变到$B$，把$C$变到$G$，所以把线段$EC$变到$BG$。

三角形$EAC$与$BAG$中，$AE = AB$，$AC = AG$（正方形的边），且

$$
\angle EAC = 90^\circ + \angle BAC = \angle BAG.
$$

所以$\triangle EAC \cong \triangle BAG$（SAS），$EC = BG$。

全等还给出$\angle AEC = \angle ABG$。设$EC$与$AB$交于$X$，与$BG$交于$Y$。三角形$AEX$与$YBX$中，$\angle AEX = \angle YBX$，$X$处的对顶角相等，所以它们的第三个角也相等：$\angle XYB = \angle XAE = 90^\circ$。因此$EC \perp BG$。
:::
:::

::: example 正方形中的45°角 {#ex-fortyfive}
$ABCD$是正方形。$BC$上的点$E$和$CD$上的点$F$满足$\angle EAF = 45^\circ$。求证：$EF = BE + DF$。
::: solution
**思路：**长度$BE$和$DF$在不同的边上。把三角形$ADF$绕$A$旋转$90^\circ$，使$AD$落到$AB$上；这样$DF$就落到$BE$旁边，与它在同一直线上。

绕$A$把$D$转到$B$的旋转，把$F$转到一点$F'$，$AF' = AF$，$BF' = DF$，$\angle ABF' = \angle ADF = 90^\circ$。由于$\angle ABC$也是$90^\circ$，$F'$在直线$CB$上，且在$B$的与$C$相反的一侧。所以$EF' = EB + BF' = BE + DF$。

现在比较三角形$F'AE$与$FAE$：

- $AF' = AF$；
- $AE$是公共边；
- $\angle F'AE = \angle F'AB + \angle BAE = \angle FAD + \angle BAE = 90^\circ - 45^\circ = 45^\circ = \angle FAE$。

所以$\triangle F'AE \cong \triangle FAE$（SAS），$EF = EF' = BE + DF$。

一个漂亮的推论：无论$E$和$F$在哪里（只要$A$处的角是$45^\circ$），三角形$CEF$的周长$CE + EF + FC = CE + BE + DF + FC = CB + DC$，都等于正方形边长的两倍。
:::
:::

::: example 距离为3、4、5的点 {#ex-345}
$P$是等边三角形$ABC$内部的一点，$PA = 3$，$PB = 4$，$PC = 5$。求$\angle APB$。
::: solution
**思路：**把三角形$BPA$绕$B$旋转$60^\circ$，使$A$转到$C$。这样三段长度就聚到一个三角形里。

绕$B$旋转$60^\circ$、把$A$变到$C$的旋转，把$P$变到一点$P'$。由[[#thm-rotation]]：

- $BP' = BP = 4$，$\angle PBP' = 60^\circ$，所以三角形$BPP'$是等边三角形：$PP' = 4$，$\angle BP'P = 60^\circ$；
- $CP' = AP = 3$，且$\angle BP'C = \angle BPA$（三角形$BPA$与$BP'C$全等）。

三角形$PP'C$的三边为$PP' = 4$，$P'C = 3$，$PC = 5$，而$3^2 + 4^2 = 5^2$，所以由勾股定理的逆定理，它在$P'$处是直角。因此

$$
\angle APB = \angle BP'C = \angle BP'P + \angle PP'C = 60^\circ + 90^\circ = 150^\circ.
$$
:::
:::

::: remark 绕哪里转？
找两条有公共端点的相等线段：[[#ex-345]]中等边三角形的边$BA$和$BC$，[[#ex-fortyfive]]中正方形的边$AD$和$AB$。绕公共端点、按它们之间的夹角（$60^\circ$或$90^\circ$）旋转，并把含有你想聚到一起的长度的那个三角形一起转过去。
:::

::: history
欧几里得（Euclid）的《几何原本》（*Elements*）在第一卷中证明了全等三角形的判定方法：SAS是命题4，通过把一个三角形叠放到另一个上来证明；SSS是命题8；ASA和AAS合起来是命题26。后来的许多数学家对在证明中“移动”三角形感到不安。1899年，希尔伯特（David Hilbert）在《几何基础》（*Foundations of Geometry*）中干脆把SAS的一种形式作为公理。像本章这样通过旋转三角形来证明，是运用同一思想的现代方式：旋转是一种保持所有长度和角的“运动”。
:::

## 后续内容

全等可以证明后面各章的基本结论：勾股定理（[[olympiad-geometry-1/pythagoras-problems]]），从一点到圆的两条切线长相等（[[olympiad-geometry-1/circle-problems]]），以及用位似代替旋转得到的相似三角形（[[olympiad-geometry-1/similar-triangles]]）。把旋转、轴对称和位似作为证明工具，在[[olympiad-geometry-2/transformations-in-proofs]]中进一步展开；用全等三角形写出完整的证明，是[[similarity-circles-vectors/geometric-proof]]的主题。

::: summary
- 全等三角形的所有边和角都对应相等；按对应顺序列出顶点（[[#def-congruent]]）。
- 判定方法：SSS、SAS（两边的夹角）、ASA/AAS、HL。SSA不行，AAA也不行（[[#thm-tests]]）。
- 辅助线能造出需要的三角形；**倍长中线**得到两个全等三角形和一个平行四边形。
- 斜边的中点到三个顶点的距离相等（[[#thm-hypotenuse]]）。
- 旋转保持长度和角；旋转$60^\circ$或$90^\circ$，得到等边三角形或等腰直角三角形$OPP'$（[[#thm-rotation]]）。
- 有两条从同一点出发的相等线段时，绕这一点旋转，把分散的长度聚到一起（[[#ex-fortyfive]]，[[#ex-345]]）。
:::

## 习题

::: exercise 筝形的角 {level=1 check="90"}
在筝形$ABCD$中，$AB = AD$，$CB = CD$，$\angle BAD = 70^\circ$，$\angle ABC = 100^\circ$。求$\angle BCD$的度数。
::: solution
由[[#ex-kite]]，$\triangle ABC \cong \triangle ADC$，所以$\angle ADC = \angle ABC = 100^\circ$。四边形的内角和为$360^\circ$，所以$\angle BCD = 360^\circ - 70^\circ - 100^\circ - 100^\circ = 90^\circ$。
:::
:::

::: exercise 直角三角形中的中线 {level=1 check="5"}
一个直角三角形的斜边为$10$。从直角顶点引的中线有多长？
::: solution
由[[#thm-hypotenuse]]，它等于斜边的一半：$5$。
:::
:::

::: exercise 带数字的30°三角形 {level=2 check="7"}
在三角形$ABC$中，$\angle C = 90^\circ$，$\angle A = 30^\circ$，$AB = 14$。求$BC$，并说明你的答案为什么正确。
::: solution
**思路：**[[#ex-thirty]]。$AB$的中点$M$满足$MB = MC$（[[#thm-hypotenuse]]），且$\angle B = 60^\circ$，所以三角形$MBC$是等边三角形，$BC = MB = 7$。
:::
:::

::: exercise 两边上的等边三角形 {level=2}
在三角形$ABC$的边$AB$和$AC$上向外作等边三角形$ABD$和$ACE$。求证：$BE = CD$。
::: hint
绕$A$的哪个旋转把$D$变到$B$？
:::
::: solution
**思路：**绕$A$旋转$60^\circ$，把$D$变到$B$，把$C$变到$E$，所以把$DC$变到$BE$。用三角形来写：

三角形$DAC$与$BAE$中，$AD = AB$，$AC = AE$，且$\angle DAC = 60^\circ + \angle BAC = \angle BAE$。所以它们全等（SAS），$CD = BE$。
:::
:::

::: exercise 中线能有多长？ {level=2 check="4"}
在三角形$ABC$中，$AB = 5$，$AC = 7$，$AM$是$BC$边上的中线。长度$AM$可以取多少个整数值？
::: hint
倍长中线，在新三角形中使用三角形三边关系。
:::
::: solution
**思路：**倍长中线得到一个三边为$5$、$7$和$2AM$的三角形。

把$AM$延长到$M$外的$D$，使$MD = AM$。和[[#thm-hypotenuse]]中一样，$\triangle AMC \cong \triangle DMB$，所以$BD = AC = 7$。三角形$ABD$的三边为$AB = 5$，$BD = 7$，$AD = 2AM$，所以由三角形三边关系，$7 - 5 < 2AM < 7 + 5$，即$1 < AM < 6$。整数值为$2, 3, 4, 5$：共$4$个。（每个值都确实能取到：三边为$5, 7, 2AM$的三角形$ABD$存在，由它可以重新作出$ABC$。）
:::
:::

::: exercise 三角形中的三角形 {level=2}
$ABC$是等边三角形。在边$AB, BC, CA$上取点$D, E, F$，使$AD = BE = CF$。求证：三角形$DEF$是等边三角形。
::: solution
**思路：**三个角上的三角形$ADF$、$BED$、$CFE$互为复制品。

设$ABC$的边长为$s$，$AD = BE = CF = t$。那么$AF = s - t$，$BD = s - t$，$CE = s - t$。三角形$ADF$、$BED$、$CFE$都有两边$t$和$s - t$，夹角为$60^\circ$，所以它们全等（SAS）。因此它们的第三边相等：$DF = ED = FE$，$DEF$是等边三角形。
:::
:::

::: exercise 正方形中的一点 {level=3 check="135"}
$P$是正方形$ABCD$内部的一点，$PA = 1$，$PB = 2$，$PC = 3$。求$\angle APB$的度数。
::: hint
仿照[[#ex-345]]，但把三角形$BPA$绕$B$旋转$90^\circ$，使$A$转到$C$。
:::
::: solution
**思路：**和[[#ex-345]]一样，绕$B$旋转四分之一圈，把三段长度聚到一个三角形里。

绕$B$旋转$90^\circ$、把$A$变到$C$的旋转，把$P$变到$P'$。那么$BP' = BP = 2$，$\angle PBP' = 90^\circ$，所以$BPP'$是等腰直角三角形：$PP'^2 = 2^2 + 2^2 = 8$，$\angle BP'P = 45^\circ$。又$CP' = AP = 1$，$\angle BP'C = \angle BPA$。

在三角形$PP'C$中：$PP'^2 + P'C^2 = 8 + 1 = 9 = PC^2$，所以$P'$处的角是直角。因此$\angle APB = \angle BP'C = 45^\circ + 90^\circ = 135^\circ$。
:::
:::

::: exercise 正方形的边长 {level=3 check="6"}
在正方形$ABCD$中，$BC$上的点$E$和$CD$上的点$F$满足$\angle EAF = 45^\circ$，$BE = 3$，$DF = 2$。求正方形的边长。
::: hint
先用[[#ex-fortyfive]]求出$EF$。再在三角形$CEF$中用勾股定理。
:::
::: solution
**思路：**旋转的论证给出$EF$；$C$处的直角给出方程。

由[[#ex-fortyfive]]，$EF = BE + DF = 5$。设边长为$s$。那么$CE = s - 3$，$CF = s - 2$，$C$处的角是直角，所以

$$
(s - 3)^2 + (s - 2)^2 = 25 \quad\Longrightarrow\quad 2s^2 - 10s + 13 = 25 \quad\Longrightarrow\quad s^2 - 5s - 6 = 0 \quad\Longrightarrow\quad (s - 6)(s + 1) = 0.
$$

所以$s = 6$。检验：$CE = 3$，$CF = 4$，$EF = 5$。
:::
:::

::: exercise 逆命题 {level=3}
在三角形$ABC$中，中线$AM$等于边$BC$的一半。求证：$\angle BAC = 90^\circ$。
::: hint
找出两个等腰三角形。
:::
::: solution
**思路：**$MA = MB = MC$给出两个等腰三角形，再导角就完成了——这是[[#thm-hypotenuse]]的逆命题。

由于$MB = MC = \frac12 BC = MA$，三角形$MAB$和$MAC$都是等腰三角形。设$\angle B = x$，$\angle C = y$。那么$\angle MAB = x$，$\angle MAC = y$（底角），所以$\angle BAC = x + y$。由三角形$ABC$的内角和得$x + y + (x + y) = 180^\circ$，所以$\angle BAC = x + y = 90^\circ$。
:::
:::
