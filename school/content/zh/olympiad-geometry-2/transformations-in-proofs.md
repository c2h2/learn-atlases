有时理解一个图形最快的办法是**让它动起来**。把一个三角形绕一个顶点旋转$60^\circ$，它恰好落在另一个三角形上；把一个小圆从它与大圆的切点出发放大，它就变成了大圆；把一个点关于镜子作对称，一条折线就变直了。每一次，在静止的图中难以看出的事实，在运动的图中都变得一目了然——而且运动的图也给出了完整的证明，因为这些变换保持长度、角或比。

我们在[[geometric-reasoning/transformations]]中见过轴对称、旋转和放大，在[[olympiad-geometry-1/congruence-tricks]]中把旋转作为处理全等三角形的技巧。本章把它们作为证明工具：**位似**（从一个中心出发的放大，相似比可以为负）、**旋转**和**反射**（轴对称），以及把其中两个复合起来会发生什么。

在有帮助的时候，我们把点看作位置向量：$X' = O + k(X - O)$的意思是“从$O$向$X$走，走$k$倍那么远”。

## 位似

::: definition 位似 {#def-homothety}
以$O$为**位似中心**、位似比为$k \ne 0$的**位似**，是把每个点$X$变为满足
$$
\overrightarrow{OX'} = k\,\overrightarrow{OX}
$$
的点$X'$的变换。当$k > 0$时，它是从$O$出发、比例为$k$的放大；当$k < 0$时，$X'$在$O$的另一侧（$k = -1$时它是绕$O$的**半周旋转**，即中心对称）。
:::

::: theorem 位似的性质 {#thm-homothety}
位似比为$k$的位似：

1. 把所有长度乘以$\lvert k\rvert$，把所有面积乘以$k^2$；
2. 把每条直线变为与它平行的直线（若直线过$O$，则变为它自身），所以保持所有的角；
3. 把圆心为$P$、半径为$r$的圆变为圆心为$P'$、半径为$\lvert k\rvert r$的圆。

每个点、它的像与中心$O$三点共线。
:::

::: proof
对任意两点，$\overrightarrow{X'Y'} = \overrightarrow{OY'} - \overrightarrow{OX'} = k\,\overrightarrow{OY} - k\,\overrightarrow{OX} = k\,\overrightarrow{XY}$。所以$X'Y' = \lvert k\rvert XY$，且线段$X'Y'$平行于$XY$（或在同一直线上）。这给出了第1、2条：直线$XY$的像是过$X'$且平行于$XY$的直线，而平行线之间的角相等。三角形的面积按$\lvert k\rvert^2 = k^2$缩放，而每个多边形都由三角形组成。

对第3条，点$X$在圆上当且仅当$PX = r$，这时$P'X' = \lvert k\rvert r$；反过来，到$P'$距离为$\lvert k\rvert r$的每个点都是到$P$距离为$r$的某个点的像（应用位似比为$\frac1k$的位似）。
:::

当问题中有**平行线**或**两个相切的圆**时，位似是合适的工具，因为这些恰好是位似所产生的东西。

::: theorem 相似中心 {#thm-similitude}
圆心为$O_1 \ne O_2$、半径不同$r_1 \ne r_2$的两个圆，恰好被两个位似互相映射：一个位似比为正$\frac{r_2}{r_1}$，它的中心$E$（**外相似中心**，外位似中心）在直线$O_1O_2$上、线段之外；另一个位似比为$-\frac{r_2}{r_1}$，它的中心$I$（**内相似中心**）在线段$O_1O_2$内。在两种情形下，
$$
\frac{EO_1}{EO_2} = \frac{IO_1}{IO_2} = \frac{r_1}{r_2}.
$$
若两圆相切，则切点是这两个中心之一。
:::

::: proof
把第一个圆变为第二个圆的位似，必定把它的圆心$O_1$变为圆心$O_2$（由[[#thm-homothety]]的第3条，像圆的圆心是圆心的像），并把半径乘以$\lvert k\rvert$，所以$\lvert k\rvert = \frac{r_2}{r_1}$。它的中心$Z$满足$\overrightarrow{ZO_2} = k\,\overrightarrow{ZO_1}$，所以$Z$在直线$O_1O_2$上，且$\frac{ZO_2}{ZO_1} = \frac{r_2}{r_1}$；当$k > 0$时，点$O_1$、$O_2$在$Z$的同侧（所以$Z$在线段外），当$k < 0$时在两侧（在线段内）。每种情形恰给出一个点；反过来，这两个位似中的每一个确实把第一个圆变为第二个圆。

若两圆切于$T$，则$T$在直线$O_1O_2$上，$TO_1 = r_1$，$TO_2 = r_2$，所以$\frac{TO_1}{TO_2} = \frac{r_1}{r_2}$：它是内相似中心（两圆外切）或外相似中心（一个圆在另一个圆内）。
:::

::: example 把欧拉线看作位似 {#ex-euler}
设$G$是三角形$ABC$的重心。证明以$G$为中心、位似比为$-\frac12$的位似$h$把三角形$ABC$变为它的中点三角形$M_aM_bM_c$，并由此再次推出$O$、$G$、$H$共线，且$HG = 2\,GO$。
::: solution
**思路：**位似把一个三角形的垂心变为像三角形的垂心——而中点三角形的垂心是$O$。

重心分中线$AM_a$使$AG = 2\,GM_a$，且$G$在$A$与$M_a$之间，所以$\overrightarrow{GM_a} = -\frac12\overrightarrow{GA}$：$h(A) = M_a$。同理$h(B) = M_b$，$h(C) = M_c$。

位似把$ABC$的每条高变为过像顶点且与这条高平行的直线。从$A$出发的高垂直于$BC$，所以它的像是过$M_a$且垂直于$M_bM_c$的直线——而$M_bM_c$平行于$BC$——所以像是过$M_a$且垂直于$BC$的直线：$BC$的垂直平分线。所以$h$把$ABC$的三条高变为三条垂直平分线，把它们的公共点$H$变为它们的公共点$O$。

所以$\overrightarrow{GO} = -\frac12\overrightarrow{GH}$：点$H$、$G$、$O$在一条直线上，$G$在它们之间，且$HG = 2\,GO$。
:::
:::

::: widget transform2d
matrix: -0.5, 0; 0, -0.5
vector: 2, 1
caption: 以原点为中心、位似比为$-\frac12$的位似——即[[#ex-euler]]中把$G$放在原点时的变换。每个向量都被掉转方向并减半；单位正方形变为面积为$\frac14 = k^2$的正方形，直线与它们的像保持平行。拖动这个向量，然后试试位似比$2$（矩阵元素$2, 0; 0, 2$）。
:::

::: example 两个内切的圆 {#ex-touching}
圆$\omega$在$T$处与较大的圆$\Omega$内切。$\Omega$的弦$AB$与$\omega$切于$P$。证明$TP$平分角$ATB$。
::: solution
**思路：**以$T$为中心、把$\omega$放大为$\Omega$的位似，把$P$变为一个切线平行于$AB$的点——即一段弧的中点。

由[[#thm-similitude]]，以$T$为中心、位似比为正$\frac{R}{r}$的位似$h$把$\omega$变为$\Omega$。设$M = h(P)$；它在$\Omega$上，也在射线$TP$上。$\omega$在$P$处的切线是直线$AB$，所以它的像——$\Omega$在$M$处的切线——平行于$AB$（[[#thm-homothety]]的第2条）。

$M$处的切线垂直于$\Omega$的半径$OM$，所以$OM \perp AB$：半径$OM$在弦$AB$的垂直平分线上，$M$是一段弧$AB$的中点——是不含$T$的那段，因为$M$在从$T$出发的射线上$P$之外。等弧$AM = MB$给出相等的圆周角$\angle ATM = \angle MTB$。所以$TM$，也就是直线$TP$，平分角$ATB$。
:::
:::

::: quiz
半径为$3$和$6$的两个圆在$T$处外切。哪个位似把小圆变为大圆并保持$T$不动？
- [ ] 中心$T$，位似比$2$
- [x] 中心$T$，位似比$-2$
- [ ] 中心$T$，位似比$\frac12$
- [ ] 没有位似保持$T$不动
::: solution
对于外切的两个圆，切点是**内**相似中心：它在两个圆心之间，所以位似比为负，且$\lvert k\rvert = \frac63 = 2$。
:::
:::

## 旋转

::: definition 旋转 {#def-rotation}
绕中心$O$旋转角$\theta$，把每个点$X$变为满足$OX' = OX$且$\angle XOX' = \theta$的点$X'$，按逆时针方向度量（$\theta$为负时按顺时针方向）。中心是唯一不动的点（除非$\theta$是$360^\circ$的倍数）。
:::

::: theorem 旋转的性质 {#thm-rotation}
旋转角$\theta$保持长度和角，并把每条直线转过角$\theta$：若线段$XY$变为$X'Y'$，则$X'Y' = XY$，且直线$XY$与$X'Y'$的夹角为$\theta$（或者，作为无向直线的夹角，为$180^\circ - \theta$）。
:::

::: proof
把整个平面绕$O$旋转$\theta$是一个刚体运动：三角形$OXY$与$OX'Y'$全等（边角边：$OX = OX'$，$OY = OY'$，且$\angle XOY = \angle X'OY'$，因为两条射线转过了相同的角）。所以$X'Y' = XY$。向量$\overrightarrow{XY}$与其他一切一起转过$\theta$——用坐标表示，绕原点的旋转把每个位置向量，因而把位置向量的每个差，都乘以旋转矩阵——所以$X'Y'$的方向就是$XY$的方向转过$\theta$。
:::

经验法则：**当图形中有两条有公共端点的相等线段时，就找旋转**，尤其是它们之间的角很“好”时（正三角形中的$60^\circ$，正方形中的$90^\circ$）。

::: example 两边上的正三角形 {#ex-equilateral}
在三角形$ABC$的边$AB$和$AC$上向外作正三角形$ABD$和$ACE$。证明$BE = DC$，且直线$BE$与$DC$的夹角为$60^\circ$。
::: solution
**思路：**绕$A$旋转$60^\circ$把$D$变为$B$，把$C$变为$E$，所以把线段$DC$变为线段$BE$。

给顶点命名，使$A$、$B$、$C$按逆时针排列。因为$ABD$是向外作的，所以绕$A$看，$D$在$B$的顺时针方向，$AD = AB$，$\angle DAB = 60^\circ$：绕$A$逆时针旋转$60^\circ$的旋转$\rho$把$D$变为$B$。因为$ACE$是向外作的，$E$在$C$的逆时针方向，$AE = AC$，$\angle CAE = 60^\circ$：同一个旋转把$C$变为$E$。

所以$\rho$把线段$DC$变为线段$BE$。由[[#thm-rotation]]，$BE = DC$，且两直线的夹角为$60^\circ$。
:::
:::

::: widget transform2d
matrix: 0.5, -0.866; 0.866, 0.5
vector: 3, 1
caption: 绕原点旋转$60^\circ$：它的矩阵为$\begin{pmatrix}\cos 60^\circ & -\sin 60^\circ\\ \sin 60^\circ & \cos 60^\circ\end{pmatrix} \approx \begin{pmatrix}0.5 & -0.866\\ 0.866 & 0.5\end{pmatrix}$。单位正方形保持形状和面积（行列式为$1$）。拖动这个向量，把它与它的像比较：长度相同，相差$60^\circ$。把元素改为$0, -1; 1, 0$，就是[[#ex-squares]]中用到的四分之一周旋转。
:::

::: example 两边上的正方形 {#ex-squares}
在三角形$ABC$的边$AB$和$AC$上向外作正方形$ABDE$和$ACFG$（所以$AE \perp AB$，$AG \perp AC$）。证明$BG = CE$且$BG \perp CE$。
::: solution
**思路：**用四分之一周旋转作同样的论证。

$A$、$B$、$C$按逆时针排列时，$AB$上外正方形的顶点$E$绕$A$看在$B$的顺时针方向，$AE = AB$，$\angle EAB = 90^\circ$；$AC$上外正方形的顶点$G$在$C$的逆时针方向，$AG = AC$，$\angle CAG = 90^\circ$。所以绕$A$逆时针旋转$90^\circ$把$E \mapsto B$，$C \mapsto G$，因此把线段$EC$变为线段$BG$。由[[#thm-rotation]]，$BG = CE$且$BG \perp CE$。
:::
:::

::: remark 旋转相似
先旋转、再作同一中心的位似，得到的变换叫做**旋转相似**（位似旋转）。若线段$AB$与$CD$不平行，则恰有一个旋转相似把$A \mapsto C$，$B \mapsto D$，它的中心是圆$ABP$与圆$CDP$的第二个交点，其中$P$是直线$AC$与$BD$的交点。[[olympiad-geometry-2/cyclic-quadrilaterals]]中两个圆的构形——其中所有三角形$QAB$都相似——恰好就是以$Q$为中心的这样一个旋转相似。旋转相似是国际数学奥林匹克中很受欢迎的工具。
:::

## 反射

::: theorem 两次反射构成旋转 {#thm-two-reflections}
设$s_1$和$s_2$是关于两条直线$\ell_1$和$\ell_2$的反射（轴对称）。若两直线交于$O$，夹角为$\alpha$，则先关于$\ell_1$反射、再关于$\ell_2$反射，就是绕$O$旋转$2\alpha$（方向从$\ell_1$转向$\ell_2$）。若两直线平行，距离为$d$，则得到一个垂直于它们、距离为$2d$的平移。
:::

::: proof
取过$O$的$\ell_1$和$\ell_2$，方向角为$\beta$和$\beta + \alpha$（从$O$出发的一条固定射线按逆时针量起）。关于过$O$的直线的反射保持到$O$的距离，并把方向角为$\varphi$的点变到方向角$2\beta - \varphi$（方向角为$\beta$的直线是镜子，所以$\beta - \varphi$变为$\varphi - \beta$）。再关于$\ell_2$反射，把方向角$2\beta - \varphi$变到$2(\beta + \alpha) - (2\beta - \varphi) = \varphi + 2\alpha$。所以每个点保持到$O$的距离并转过$2\alpha$：这是一个旋转。

对于平行线，取它们为$x = 0$和$x = d$。第一次反射把$(x, y)$变为$(-x, y)$，第二次把它变为$(2d + x, y)$：平移$2d$。
:::

反射最著名的用途是求最短路径，如海伦问题（[[olympiad-geometry-1/triangle-facts]]）：要求从$A$到一条直线再到$B$的最短路径，就把$A$关于这条直线作对称；每条路径$A \to P \to B$都与$A' \to P \to B$等长，而直线段$A'B$是其中最短的。

::: example 一条最短路径 {#ex-river}
点$A = (0, 3)$和$B = (6, 5)$在$x$轴的同侧。求从$A$到$x$轴上一点$P$再到$B$的路径的最短长度，以及点$P$。
::: solution
**思路：**把$A$关于这条轴作对称，然后走直线。

$A$的对称点是$A' = (0, -3)$，对轴上的每个$P$都有$AP = A'P$。所以$AP + PB = A'P + PB \ge A'B$（三角形不等式），当$P$在线段$A'B$上时取等号。最小值为
$$
A'B = \sqrt{6^2 + 8^2} = 10.
$$
直线$A'B$为$y = -3 + \frac43 x$，它与轴交于$x = \frac94$：$P = \left(\frac94, 0\right)$。（验证：$AP = \sqrt{\frac{81}{16} + 9} = \frac{15}{4}$，$PB = \sqrt{\frac{225}{16} + 25} = \frac{25}{4}$，总和为$10$。）
:::
:::

::: widget plot
f: sqrt(x^2 + 9) + sqrt((x - 6)^2 + 25)
x: -2, 9
y: 8, 14
points: 2.25, 10
labels: $AP + PB$
caption: 当$P = (x, 0)$时，[[#ex-river]]中路径$A \to P \to B$的长度。最小值恰为$10$，在$x = \frac94$处取到，这时路径服从反射定律：进入和离开时与轴所成的角相等。
:::

::: example 角内的三角形 {#ex-angle}
一个以$O$为顶点的角为$30^\circ$，$P$是角内一点，$OP = 10$。在角的两边上分别取点$X$和$Y$。求三角形$PXY$周长的最小值。
::: solution
**思路：**把$P$关于两边分别作对称；周长就变成两个对称点之间的一条路径。

设$P_1$和$P_2$分别是$P$关于含$X$和含$Y$的边的对称点。则$PX = P_1X$，$PY = P_2Y$，所以
$$
PX + XY + YP = P_1X + XY + YP_2 \ge P_1P_2,
$$
当$X$和$Y$是线段$P_1P_2$与两边的交点时取等号。由[[#thm-two-reflections]]，$P_2$是由$P_1$先关于第一条边反射回去（到$P$）、再关于第二条边反射得到的，即绕$O$旋转$2 \cdot 30^\circ = 60^\circ$。所以$OP_1 = OP_2 = OP = 10$，$\angle P_1OP_2 = 60^\circ$：三角形$OP_1P_2$是正三角形，$P_1P_2 = 10$。最小周长为$10$。（因为$60^\circ < 180^\circ$，线段$P_1P_2$确实与两边都相交，所以最小值能够取到。）
:::
:::

::: warning 注意方向
“旋转$60^\circ$”只是一半的描述：要说明绕哪个点、朝哪个方向。在[[#ex-equilateral]]中，两个三角形都是**向外**作的，所以一个旋转对两者都适用；若一个向内、一个向外，两个旋转方向相反，论证就失效了。画图时取定方向（$A$、$B$、$C$按逆时针），并检查每个点变到哪里。
:::

::: application 镜子与潜望镜
夹角为$\alpha$的两面镜子把每条光线转过$2\alpha$（[[#thm-two-reflections]]），无论光线从哪个方向射入——这就是为什么由互相垂直的镜子（在空间中是三面）构成的角反射器能把光线原路送回。这样的反射器用在自行车、路标上，也用在月球上：阿波罗任务留下的反射器至今仍被用来通过激光测量地月距离。
:::

::: history
公元1世纪，亚历山大的海伦（Heron of Alexandria）在解释光的反射定律时，用反射求最短路径。把几何看作研究在一个变换群下保持不变的性质，这一系统观点是克莱因（Felix Klein）在1872年的爱尔兰根纲领（Erlangen programme）中提出的：欧氏几何研究在刚体运动（旋转、反射、平移）下保持不变的东西，相似几何研究加入位似后仍保持不变的东西。
:::

## 后续内容

变换给出简短而概念清晰的证明，竞赛解答常常只写“考虑以$T$为中心的位似”，其余的作为常规留给读者。背后的计算——像的坐标、旋转矩阵、长度——见[[olympiad-geometry-2/trig-and-coordinates]]；复数（其中旋转就是乘以$\cos\theta + i\sin\theta$）见[[olympiad-algebra-2/complex-numbers-and-roots-of-unity]]。用矩阵表示变换属于大学的线性代数。

::: summary
- 位似比为$k$的位似把长度乘以$\lvert k\rvert$，把直线变为平行线，把圆变为圆（[[#thm-homothety]]）。
- 半径不同的两个圆有一个外相似中心和一个内相似中心，它们按$r_1 : r_2$分$O_1O_2$；切点是其中之一（[[#thm-similitude]]）。
- 以$G$为中心、位似比为$-\frac12$的位似把$ABC$变为它的中点三角形，把$H$变为$O$（[[#ex-euler]]）。
- 旋转$\theta$保持长度，并把每条直线转过$\theta$（[[#thm-rotation]]）：当两条相等的线段有公共端点时就找旋转。
- 关于夹角为$\alpha$的两条直线的两次反射构成旋转$2\alpha$；关于平行线则构成平移（[[#thm-two-reflections]]）。
- 用反射把路径拉直：最短路线和最小周长。
:::

## 习题

::: exercise 位似下的面积 {level=1 check="20"}
面积为$5$的三角形经位似比为$-2$的位似变换。像的面积是多少？
::: solution
面积乘以$k^2 = 4$（[[#thm-homothety]]），所以像的面积为$20$。负号使三角形掉转方向，但不改变它的大小。
:::
:::

::: exercise 外相似中心 {level=1 check="8"}
两个圆的半径为$2$和$6$，圆心$O_1$、$O_2$相距$16$。外相似中心到$O_1$的距离是多少？
::: solution
由[[#thm-similitude]]，外相似中心$E$在线段之外，$\frac{EO_1}{EO_2} = \frac26 = \frac13$；它在较小的圆一侧之外，所以$EO_2 = EO_1 + 16$。于是$3\,EO_1 = EO_1 + 16$，$EO_1 = 8$。
:::
:::

::: exercise 到河边再回来 {level=2 check="13"}
求从$A = (0, 4)$到$x$轴上一点再到$B = (12, 1)$的路径的最短长度。
::: solution
**思路：**同[[#ex-river]]，把$A$对称到$A' = (0, -4)$。最短路径长为$A'B = \sqrt{12^2 + 5^2} = 13$。
:::
:::

::: exercise 更窄的角 {level=2 check="7.713"}
一个以$O$为顶点的角为$40^\circ$，$P$在角内，$OP = 6$。求顶点$X$和$Y$在角的两边上的三角形$PXY$的最小周长（给出精确值，或精确到小数点后$3$位的值）。
::: solution
**思路：**同[[#ex-angle]]，把$P$关于两边对称到$P_1$、$P_2$。则$OP_1 = OP_2 = 6$，$\angle P_1OP_2 = 80^\circ$，最小周长为$P_1P_2$。在等腰三角形$OP_1P_2$中，底边的一半为$6\sin 40^\circ$，所以
$$
P_1P_2 = 12\sin 40^\circ \approx 7.713.
$$
:::
:::

::: exercise 平行的切线 {level=2}
两圆在$T$处外切。过$T$的一条直线与第一个圆再交于$A$，与第二个圆再交于$B$。证明在$A$和$B$处的切线平行。
::: solution
**思路：**切点是一个相似中心。

由[[#thm-similitude]]，以$T$为中心、位似比为$-\frac{r_2}{r_1}$的位似$h$把第一个圆变为第二个圆。它把直线$TA$变为自身（这条直线过中心），所以它把$A$——这条直线与第一个圆的第二个交点——变为这条直线与第二个圆的第二个交点，即$B$。$A$处的切线被变为$B$处的切线，而位似把每条直线变为平行线。所以两条切线平行。
:::
:::

::: exercise 三个正三角形 {level=3}
在三角形$ABC$的三边上向外作正三角形$BCX$、$CAY$、$ABZ$。证明$AX = BY = CZ$。
::: hint
两次使用[[#ex-equilateral]]，分别以不同的顶点为旋转中心。
:::
::: solution
**思路：**三条线段中的每两条都由绕一个顶点的$60^\circ$旋转联系起来。

绕$C$旋转$60^\circ$（取适当的方向）把$X$变为$B$，把$A$变为$Y$：事实上$CX = CB$且$\angle XCB = 60^\circ$，$CA = CY$且$\angle ACY = 60^\circ$；因为两个三角形都向外，两次转动方向相同，与[[#ex-equilateral]]完全一样（以$C$代替$A$）。所以它把线段$XA$变为线段$BY$，$AX = BY$。用绕$A$的旋转作同样的论证，得$BY = CZ$（它把$Z \mapsto B$，$C \mapsto Y$，因此$ZC \mapsto BY$）。所以$AX = BY = CZ$。

（这三条直线两两成$60^\circ$角，并且事实上经过同一点——**费马点**，当三个角都小于$120^\circ$时，它使到$A$、$B$、$C$的距离之和最小。）
:::
:::

::: exercise 蒙日定理 {level=3}
三个圆的半径互不相同，圆心不共线。对每两个圆，设外相似中心为$E_{12}$、$E_{23}$、$E_{31}$。证明这三个点共线。
::: hint
用[[#thm-similitude]]求比，并在三角形$O_1O_2O_3$中用梅涅劳斯定理的逆定理（[[olympiad-geometry-2/ceva-and-menelaus]]）。
:::
::: solution
**思路：**外相似中心分$O_1O_2O_3$各边所成的比之积为$1$，并且三个点都在边外。

$E_{12}$在直线$O_1O_2$上、线段之外，$\frac{O_1E_{12}}{E_{12}O_2} = \frac{r_1}{r_2}$；同理$\frac{O_2E_{23}}{E_{23}O_3} = \frac{r_2}{r_3}$，$\frac{O_3E_{31}}{E_{31}O_1} = \frac{r_3}{r_1}$。乘积为
$$
\frac{r_1}{r_2}\cdot\frac{r_2}{r_3}\cdot\frac{r_3}{r_1} = 1,
$$
且三个点都在三角形$O_1O_2O_3$各边的延长线上——奇数个。由梅涅劳斯定理的逆定理，$E_{12}$、$E_{23}$、$E_{31}$共线。
:::
:::

::: exercise 射击引理（shooting lemma） {level=3}
在[[#ex-touching]]的图形中，设$M$是$\Omega$上不含$T$的弧$AB$的中点（所以$M$在直线$TP$上）。证明$MA^2 = MP\cdot MT$。
::: hint
找两个以$M$为公共顶点的相似三角形。
:::
::: solution
**思路：**等弧给出等角，而三角形$MAP$与$MTA$在$M$处有公共角。

弧$MA$与$MB$相等，所以它们所对的圆周角相等：$\angle MAB = \angle MTA$（$\angle MAB$对着弧$MB$，$\angle MTA$对着弧$MA$）。在三角形$MAP$与$MTA$中：$\angle MAP = \angle MAB = \angle MTA$，且$M$处的角是公共角（$P$在线段$MT$上）。所以$\triangle MAP \sim \triangle MTA$，且
$$
\frac{MA}{MT} = \frac{MP}{MA}, \qquad\text{即}\qquad MA^2 = MP\cdot MT.
$$
因为$P$和$T$都在$\omega$上，乘积$MP\cdot MT$是$M$对$\omega$的幂（[[olympiad-geometry-2/power-of-a-point]]）。所以从$M$到$\omega$的切线长为$MA = MB$，以$M$为圆心、过$A$和$B$的圆与$\omega$正交。
:::
:::
