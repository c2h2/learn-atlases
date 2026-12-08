现在你已经有了一整套工具：导角与圆内接四边形、三角形的心、塞瓦定理与梅涅劳斯定理、圆幂、变换，以及计算。但真正的竞赛题不会告诉你用哪个工具，难点通常不在任何单独的一步——而在于**找到**这些步骤。最后这一章讲的就是这种寻找：怎样开始，找什么，卡住时怎么办。本章还汇集了几种反复出现的构形，最后是综合运用一切的问题。

这些都不是固定的套路。优秀的解题者只是见过许多构形、尝试过许多方法，所以正确的想法来得更快。这里的目的是让寻找变得有意识，而不是靠运气。

## 从图形开始

几乎每个成功的解答都从一张**又大又准确的图**开始，用直尺和圆规（或计算机）画出。一张仔细画出的图能做三件事。

1. **它提示答案。**如果题目要求一个角，就量一量。如果要求证明三点共线，图中就会显出这条直线——而且常常显出**更多**：同一直线上的第四个点，过几个点的圆，看起来相等的两条线段。这些额外的观察常常就是关键。
2. **它暴露构形问题。**这个点在三角形内还是外？在另一张图中圆上点的顺序会改变吗？用不同形状的三角形画第二张图，可以看出哪些事实是稳定的，哪些只是第一张图的偶然。
3. **它提示特殊情形。**在攻克一般问题之前，先解决三角形为等腰、直角或正三角形的情形，或者动点在特殊位置的情形。特殊情形常常揭示一般的想法，也是对你以后得到的任何答案的检验。

::: example 从特殊情形猜测 {#ex-special}
$P$是三角形$ABC$的边$BC$上一点，$O_1$、$O_2$分别是三角形$ABP$和$ACP$的外心。证明三角形$AO_1O_2$与三角形$ABC$相似（设$B$和$C$为锐角）。
::: solution
**思路：**先看$P$的一个特殊位置，看看结论**为什么**可能成立；再用圆心角和圆周角证明它。

**特殊情形。**设$P$是从$A$出发的高的垂足。则$\angle APB = \angle APC = 90^\circ$，所以圆$ABP$和$ACP$分别以$AB$和$AC$为直径，$O_1$、$O_2$分别是$AB$和$AC$的中点。三角形$AO_1O_2$是$ABC$在以$A$为中心、位似比为$\frac12$的位似下的像：正如所说，它们相似。这提示一般情形下$O_1$和$O_2$处的角就是$B$和$C$。

**一般情形。**直线$O_1O_2$连接交于$A$和$P$的两圆的圆心，所以它是公共弦$AP$的垂直平分线（[[olympiad-geometry-2/power-of-a-point]]）。因此在等腰三角形$O_1AP$中，直线$O_1O_2$平分顶角，所以$\angle AO_1O_2 = \frac12\angle AO_1P$。角$\angle AO_1P$是第一个圆中弦$AP$所对的圆心角，同一弦所对的圆周角是$\angle ABP = B$（锐角），所以$\angle AO_1P = 2B$，$\angle AO_1O_2 = B$。同理$\angle AO_2O_1 = C$。两个角相等，所以$\triangle AO_1O_2 \sim \triangle ABC$。
:::
:::

## 熟悉标准构形

许多问题建立在少数几种构形之上。当图中出现其中一种时，它的全部性质立刻就可以使用。下面是本课程中最重要的几种。

- **一条线段上的两个直角**给出以这条线段为直径的圆：高的垂足和垂心产生六个这样的圆（[[olympiad-geometry-2/cyclic-quadrilaterals]]）。
- **鸡爪定理**：从$A$出发的角平分线与外接圆交于弧$BC$的中点$M$，$MB = MC = MI = MI_A$（[[olympiad-geometry-2/triangle-centres]]）。
- **垂心的对称点**：关于一边的对称点在外接圆上；关于一边中点的对称点是$A$的对径点（见下面的引理）。
- **相切的圆**：切点是一个位似中心（[[olympiad-geometry-2/transformations-in-proofs]]）。
- **两两相交的三个圆**：三条公共弦交于根心（[[olympiad-geometry-2/power-of-a-point]]）。

::: lemma 对径点与垂心 {#lem-antipode}
设$A'$是$ABC$的外接圆上与$A$径向相对的点（$A$的**对径点**），$H$是垂心，$M$是$BC$的中点。则$M$是$HA'$的中点；换句话说，$H$关于$M$的对称点是$A'$，且$H$、$M$、$A'$共线。
:::

::: proof
把原点放在外心$O$。于是$\mathbf h = \mathbf a + \mathbf b + \mathbf c$（[[olympiad-geometry-2/triangle-centres]]），$\mathbf m = \frac12(\mathbf b + \mathbf c)$，$\mathbf a' = -\mathbf a$。$H$关于$M$的对称点是
$$
2\mathbf m - \mathbf h = (\mathbf b + \mathbf c) - (\mathbf a + \mathbf b + \mathbf c) = -\mathbf a = \mathbf a'.
$$
（一个综合法证明：因为$AA'$是直径，$BA' \perp AB$，又$CH \perp AB$，所以$BA' \parallel CH$；同理$CA' \parallel BH$。所以$BHCA'$是平行四边形，它的对角线在$M$处互相平分。）
:::

::: example 外接圆上的直角 {#ex-queue}
在垂心为$H$的锐角三角形$ABC$中，设$M$是$BC$的中点。从$M$出发经过$H$的射线与外接圆交于$X$。证明$\angle AXH = 90^\circ$。
::: solution
**思路：**认出这个构形——直线$MH$经过对径点$A'$——然后用直径所对的圆周角是直角。

由[[#lem-antipode]]，直线$MH$经过$A'$，且$M$在$H$与$A'$之间。所以直线$MH$与外接圆交于$A'$（在$M$的一侧）和$X$（在另一侧，$H$之外）；特别地，$X$、$H$、$A'$共线。因为$AA'$是直径，$\angle AXA' = 90^\circ$；又因为$H$在线段$XA'$上，$\angle AXH = \angle AXA' = 90^\circ$。

所以$X$也在以$AH$为直径的圆上。这样的点——过两个特殊点的圆与外接圆的交点——是现代竞赛几何中最受欢迎的隐藏对象。
:::
:::

::: example 当$A$处的角为$60^\circ$时 {#ex-sixty}
在$\angle A = 60^\circ$的锐角三角形$ABC$中，证明内心$I$到外心$O$和垂心$H$的距离相等。
::: solution
**思路：**结合三个标准事实：$AH = 2R\cos A$，直线$AO$与$AH$和两边所成的角相等，$I$在$A$的角平分线上。

**第1步：$AH = AO$。**由[[olympiad-geometry-2/trig-and-coordinates]]，$AH = 2R\cos A = 2R\cos 60^\circ = R = AO$。

**第2步：$AI$平分角$OAH$。**由高得$\angle BAH = 90^\circ - B$。在等腰三角形$AOC$中，圆心角$\angle AOC = 2B$，所以$\angle OAC = \frac12(180^\circ - 2B) = 90^\circ - B$。所以$\angle BAH = \angle OAC$：直线$AH$与$AO$关于角平分线$AI$对称（它们是**等角线**）。因此$AI$平分角$OAH$。

**第3步。**在等腰三角形$OAH$（$AO = AH$）中，顶角的平分线是底边$OH$的垂直平分线。点$I$在它上面，所以$IO = IH$。（若$O = H$，三角形是正三角形，无需证明。）
:::
:::

::: quiz
在三角形$ABC$中，$A'$是$A$在外接圆上的对径点，$H$是垂心。$BHCA'$是什么样的四边形？
- [ ] 矩形
- [ ] 筝形
- [x] 平行四边形
- [ ] 圆内接四边形
::: solution
它的对边互相平行（$BA' \parallel CH$，都垂直于$AB$；$CA' \parallel BH$，都垂直于$AC$），所以它是平行四边形，它的对角线$HA'$和$BC$在$M$处互相平分（[[#lem-antipode]]）。
:::
:::

## 倒推：幻影点

当你必须证明某个以复杂方式定义的点$X$具有一个简单性质时，有一个有力的技巧：**定义一个显然具有该性质的新点$X'$，证明$X'$满足$X$的定义，从而得出$X' = X$。**这个新点有时叫做**幻影点**（这就是我国教材中的**同一法**）。这个方法最后需要一个唯一性的陈述（“两条直线只交于一点”）。

::: lemma 角平分线与垂直平分线的交点 {#lem-arc}
在$AB \ne AC$的三角形中，角$A$的平分线与$BC$的垂直平分线交于外接圆上，即不含$A$的弧$BC$的中点。
:::

::: proof
设$X$是两条直线的交点；我们不容易算出它在哪里。改为设$M$是不含$A$的弧$BC$的中点——这就是幻影点。于是：

- $MB = MC$（等弧所对的弦相等），所以$M$在$BC$的垂直平分线上；
- $\angle BAM = \angle MAC$（等弧所对的圆周角），所以$M$在角$A$的平分线上。

所以$M$在两条直线上。两条直线不同（垂直平分线只有在$AB = AC$时才经过$A$），所以它们恰好交于一点，$X = M$。
:::

幻影点方法把“证明交点具有性质$P$”变为“找出具有性质$P$的点，并验证它在两条直线上”——这通常容易得多，因为我们知道幻影点在哪里。

::: warning 不要假设你要证明的东西
幻影点方法之所以有效，完全是因为最后的唯一性步骤。竞赛答卷中一个常见的错误是：**假设**结论成立（比如三条直线交于一点）来画图，在导角中用到这一点，然后“证明”了结论。对每一步都要问：它只用了已知事实，还是暗中用了我要证明的东西？倒推对于**寻找**证明是可以的，但写出的证明必须是正推的。
:::

## 想法用尽时，就计算

另一条路来自[[olympiad-geometry-2/trig-and-coordinates]]：建立坐标或设出角，然后计算。**蝴蝶定理**是一个经典结论，它的综合法证明很有技巧，但只要坐标轴选得好，坐标证明就很短。

::: theorem 蝴蝶定理 {#thm-butterfly}
设$M$是圆的弦$PQ$的中点。另外两条弦$AB$和$CD$经过$M$。若弦$AC$和$BD$与直线$PQ$分别交于$X$和$Y$，则$MX = MY$。
:::

::: proof
**思路：**把$M$放在原点，$PQ$放在$x$轴上。于是圆心在$y$轴上，过$M$的两条弦是直线$y = m_1x$和$y = m_2x$。一切都归结为一个二次方程两根的倒数之和。

设$P = (-p, 0)$，$Q = (p, 0)$。圆心在$PQ$的垂直平分线即$y$轴上，所以对某个$k$，圆为$x^2 + y^2 - 2ky - p^2 = 0$（它经过$(\pm p, 0)$）。

直线$y = m_1x$与圆相交于满足$(1 + m_1^2)x^2 - 2km_1x - p^2 = 0$的点。它的两根是$A$和$B$的横坐标$x_A$、$x_B$，由根与系数的关系（韦达定理），
$$
\frac{1}{x_A} + \frac{1}{x_B} = \frac{x_A + x_B}{x_Ax_B} = \frac{2km_1}{-p^2}.
$$ {#eq-recip}
同理，对直线$y = m_2x$有$\frac{1}{x_C} + \frac{1}{x_D} = -\frac{2km_2}{p^2}$。

过$A = (x_A, m_1x_A)$和$C = (x_C, m_2x_C)$的直线与$x$轴交于
$$
x_X = \frac{x_Ax_C(m_2 - m_1)}{m_2x_C - m_1x_A}, \qquad\text{所以}\qquad \frac{1}{x_X} = \frac{1}{m_2 - m_1}\left(\frac{m_2}{x_A} - \frac{m_1}{x_C}\right).
$$
（要求$x_X$，就求直线$AC$上$y = 0$的点。）同理，对过$B$和$D$的直线，$\frac{1}{x_Y} = \frac{1}{m_2 - m_1}\left(\frac{m_2}{x_B} - \frac{m_1}{x_D}\right)$。相加并利用[[#eq-recip]]，
$$
\frac{1}{x_X} + \frac{1}{x_Y} = \frac{1}{m_2 - m_1}\left(m_2\cdot\frac{-2km_1}{p^2} - m_1\cdot\frac{-2km_2}{p^2}\right) = 0.
$$
所以$x_Y = -x_X$，这恰好说明$MX = MY$。
:::

::: widget plot
f: 1 + sqrt(10 - x^2); 1 - sqrt(10 - x^2); 0*sqrt(9 - x^2); x + 0*sqrt((x - (1-sqrt(19))/2)*((1+sqrt(19))/2 - x)); -2x + 0*sqrt((x + 1.8)*(1 - x)); -2 + 2.78630*(x - 1); 3.6 - 43.79449*(x + 1.8)
labels: ; ; 弦 $PQ$; $AB$; $CD$; $AC$; $BD$
points: 0,0; 2.6794,2.6794; -1.6794,-1.6794; 1,-2; -1.8,3.6; 1.7178,0; -1.7178,0
x: -5, 5
y: -3, 5
equal: true
caption: 圆$x^2 + (y - 1)^2 = 10$，弦$PQ$从$(-3, 0)$到$(3, 0)$，中点$M = (0, 0)$。在$y = x$上的弦$AB$和在$y = -2x$上的弦$CD$都经过$M$。直线$AC$和$BD$与$PQ$交于$x = \pm(2\sqrt{19} - 7) \approx \pm 1.718$——正如蝴蝶定理所说，关于$M$对称。
:::

对于角的问题，三角起着同样的作用。最著名的例子是这样一个三角形：其中每个角都是整数度，但未知角似乎无法通过导角求得。

::: example 兰利问题 {#ex-langley}
三角形$ABC$中$AB = AC$，$\angle A = 20^\circ$。$AC$上的点$D$满足$\angle DBC = 60^\circ$，$AB$上的点$E$满足$\angle ECB = 50^\circ$。求$\angle BDE$。
::: solution
**思路：**单靠导角会卡住——$D$和$E$周围的每个角都依赖于这个未知角。所以用正弦定理算出从$B$出发的两条长度，再解三角形$BDE$。

底角为$\angle B = \angle C = 80^\circ$。取$BC = 1$。

- 三角形$EBC$：$B$处为$80^\circ$，$C$处为$50^\circ$，所以$E$处为$50^\circ$。它是等腰三角形：$BE = BC = 1$。
- 三角形$DBC$：$B$处为$60^\circ$，$C$处为$80^\circ$，所以$D$处为$40^\circ$。正弦定理给出$BD = \frac{\sin 80^\circ}{\sin 40^\circ} = 2\cos 40^\circ$（因为$\sin 80^\circ = 2\sin 40^\circ\cos 40^\circ$）。
- 三角形$BDE$：$\angle EBD = 80^\circ - 60^\circ = 20^\circ$。设$\angle BDE = x$；则$\angle BED = 160^\circ - x$，正弦定理给出
$$
\frac{BE}{\sin x} = \frac{BD}{\sin(160^\circ - x)}, \qquad\text{即}\qquad \sin(160^\circ - x) = 2\cos 40^\circ\sin x.
$$
试$x = 30^\circ$：左边为$\sin 130^\circ = \sin 50^\circ = \cos 40^\circ$，右边为$2\cos 40^\circ\cdot\frac12 = \cos 40^\circ$。成立。

这是唯一解：除以$\sin x$，方程变为$\frac{\sin(160^\circ - x)}{\sin x} = \sin 160^\circ\cot x - \cos 160^\circ = 2\cos 40^\circ$，而中间的表达式在$0^\circ < x < 160^\circ$上严格递减（因为$\cot x$递减且$\sin 160^\circ > 0$）。所以$\angle BDE = 30^\circ$。

（也有综合法的解答，但每一种都需要一个巧妙放置的辅助点；找出一个是很好的挑战。）
:::
:::

::: widget polygon
points: 0,0; 10,0; 7.6604,13.2683; 1.7365,9.8481
angles: true
caption: [[#ex-langley]]中的四边形$BCDE$，$B = (0, 0)$，$C = (10, 0)$。读出它的角：$B$和$C$处为$80^\circ$，$D$处为$70^\circ$，$E$处为$130^\circ$。由于$\angle BDC = 40^\circ$（三角形$DBC$），未知角为$\angle BDE = 70^\circ - 40^\circ = 30^\circ$，与计算一致。（拖动顶点会改变问题。）
:::

## 写出解答

只有写得让读者能检查每一步，解答才算完成。优秀的竞赛解答有这样一些习惯：

- **说明你所处的构形**（“$P$在$A$与$B$之间，如图”）；如果还可能有其他构形，要么分别处理，要么解释为什么论证不依赖于它们。有向角（按模$180^\circ$度量）是处理这个问题的专业工具。
- **每个等式都给出理由**：“$\angle ABD = \angle ACD$（同弧$AD$）”，“$MB = MI$（鸡爪定理）”。
- **一开始就点明关键想法**（“我们证明$H$、$M$、$A'$共线，然后用直径所对的圆周角是直角”）。知道了计划的读者就能跟上细节。
- **计算时，说明你在算什么以及为什么**，并保持条理；然后在一个特殊情形中检验最终结果。

::: remark 下一步学什么
本课程是国际数学奥林匹克几何的入门。下一步是有向角、反演、射影思想（交比、极点与极线）、复数和重心坐标。本课程参考文献中的书，特别是Evan Chen的《Euclidean Geometry in Mathematical Olympiads》，涵盖了所有这些内容。
:::

::: history
国际数学奥林匹克于1959年在罗马尼亚首次举办，有七个国家参加；如今有一百多个国家派队参赛，每年六道题中至少有一道是几何题。匈牙利裔美国数学家波利亚（George Pólya）在他的《怎样解题》（How to Solve It，1945）中描述了解题的艺术——理解题目、拟订计划、执行计划、回顾——竞赛学生至今仍在读这本书。[[#ex-langley]]中的兰利问题由兰利（Edward Langley）于1922年发表在《数学公报》（The Mathematical Gazette）上。
:::

## 后续内容

本课程的每一章都为竞赛题服务，配套课程[[olympiad-algebra-2]]、[[olympiad-number-theory-2]]和[[olympiad-combinatorics-2]]对另外三个领域也是如此；它们的最后一章（[[olympiad-combinatorics-2/combinatorics-problem-solving]]、[[olympiad-algebra-2/algebra-problem-solving]]）讨论这些领域中的策略。大量解题——并在自己尝试之后阅读好的解答——仍然是提高的最好方法。

::: summary
- 从一张又大又准的图开始，再画第二张图检验稳定性，并用特殊情形猜测答案和想法（[[#ex-special]]）。
- 熟悉标准构形：直角给出圆、鸡爪定理、$H$的对称点，以及对径点引理$HM = MA'$（[[#lem-antipode]]）。
- 幻影点：构造具有所需性质的点，利用唯一性证明它就是给定的点（[[#lem-arc]]）。
- 综合法的想法用尽时就计算：蝴蝶定理用坐标（[[#thm-butterfly]]），兰利问题用正弦定理（[[#ex-langley]]）。
- 正推地写出解答，说明构形，每一步都给出理由。
:::

## 习题

::: exercise 三个$120^\circ$的角 {level=1 check="120"}
在$\angle A = 60^\circ$的锐角三角形中，求$\angle BOC$的度数，并验证$\angle BHC$和$\angle BIC$的值与它相同。
::: solution
$\angle BOC = 2A = 120^\circ$，$\angle BHC = 180^\circ - A = 120^\circ$，$\angle BIC = 90^\circ + \frac12 A = 120^\circ$（[[olympiad-geometry-2/triangle-centres]]）。所以$B$、$C$、$O$、$H$、$I$共圆——由鸡爪定理，这个圆的圆心是弧的中点$M$。
:::
:::

::: exercise 对径点 {level=1 check="10"}
三角形$ABC$的外接圆半径为$5$。把垂心$H$关于$BC$的中点作对称。像到$A$的距离是多少？
::: solution
由[[#lem-antipode]]，像是$A$的对径点$A'$，所以它到$A$的距离是直径$10$。
:::
:::

::: exercise 等角线 {level=2}
在锐角三角形中，证明$\angle BAH = \angle OAC$，并由此推出角$A$的平分线也平分角$HAO$。
::: solution
**思路：**同[[#ex-sixty]]，把两个角都算成$90^\circ - B$。

设$D$是从$A$出发的高的垂足。在直角三角形$ABD$中，$\angle BAD = 90^\circ - B$，且$\angle BAH = \angle BAD$。在等腰三角形$AOC$中，圆心角$\angle AOC = 2B$（三角形是锐角三角形，所以$O$与$B$在$AC$的同侧），底角为$\angle OAC = \frac12(180^\circ - 2B) = 90^\circ - B$。

所以$\angle BAH = \angle OAC$。从相等的两半$\angle BAI = \angle IAC$中分别减去这两个相等的角，得$\angle HAI = \angle IAO$（$H$和$O$都在角$A$的内部）：角平分线$AI$平分角$HAO$。
:::
:::

::: exercise 何时$AH = AO$？ {level=2}
证明锐角三角形满足$AH = AO$当且仅当$\angle A = 60^\circ$。
::: solution
**思路：**两个长度都可以用$R$和$A$表示。

$AO = R$，$AH = 2R\cos A$（[[olympiad-geometry-2/trig-and-coordinates]]）。所以$AH = AO$当且仅当$\cos A = \frac12$，对锐角这意味着$A = 60^\circ$。
:::
:::

::: exercise 蝴蝶定理的数值例子 {level=2 check="2*sqrt(19)-7"}
用蝴蝶定理的图：圆$x^2 + (y - 1)^2 = 10$，直线$y = x$上的点$A = \left(\frac{1 + \sqrt{19}}{2}, \frac{1 + \sqrt{19}}{2}\right)$，直线$y = -2x$上的点$C = (1, -2)$。求直线$AC$与$x$轴的交点$X$的横坐标。
::: hint
用[[#thm-butterfly]]的证明中$x_X$的公式，其中$m_1 = 1$，$m_2 = -2$，$x_C = 1$。
:::
::: solution
**思路：**代入并有理化。

先验证这两个点：$C = (1, -2)$给出$1 + 9 = 10$；对于$A$，直线$y = x$与圆相交于满足$2x^2 - 2x - 9 = 0$的点，它的正根为$x_A = \frac{1 + \sqrt{19}}{2}$。于是
$$
x_X = \frac{x_Ax_C(m_2 - m_1)}{m_2x_C - m_1x_A} = \frac{-3x_A}{-2 - x_A} = \frac{3x_A}{2 + x_A} = \frac{3(1 + \sqrt{19})}{5 + \sqrt{19}}.
$$
分子分母同乘以$5 - \sqrt{19}$：分母变为$25 - 19 = 6$，分子变为$3(5 - \sqrt{19} + 5\sqrt{19} - 19) = 3(4\sqrt{19} - 14)$。所以$x_X = \frac{4\sqrt{19} - 14}{2} = 2\sqrt{19} - 7 \approx 1.718$，由蝴蝶定理，直线$BD$与轴交于$-(2\sqrt{19} - 7)$。
:::
:::

::: exercise 兰利问题的变式 {level=3 check="20"}
三角形$ABC$中$AB = AC$，$\angle A = 20^\circ$。$AC$上的点$D$满足$\angle DBC = 70^\circ$，$AB$上的点$E$满足$\angle ECB = 60^\circ$。求$\angle BDE$的度数。
::: hint
同[[#ex-langley]]：取$BC = 1$，用正弦定理求$BD$和$BE$，再解三角形$BDE$，其中$\angle EBD = 10^\circ$。恒等式$2\sin a\cos b = \sin(a + b) + \sin(a - b)$有助于精确地验证答案。
:::
::: solution
**思路：**同样的方法——从$B$出发的两条长度，再在$BDE$中用正弦定理。

取$BC = 1$，$\angle B = \angle C = 80^\circ$：

- 三角形$DBC$的角为$70^\circ$、$80^\circ$和$30^\circ$（在$D$处），所以$BD = \frac{\sin 80^\circ}{\sin 30^\circ} = 2\sin 80^\circ$。
- 三角形$EBC$的角为$80^\circ$、$60^\circ$和$40^\circ$（在$E$处），所以$BE = \frac{\sin 60^\circ}{\sin 40^\circ}$。
- 在三角形$BDE$中，$\angle EBD = 80^\circ - 70^\circ = 10^\circ$。设$x = \angle BDE$，正弦定理给出$\frac{\sin(170^\circ - x)}{\sin x} = \frac{BD}{BE} = \frac{2\sin 80^\circ\sin 40^\circ}{\sin 60^\circ}$。

试$x = 20^\circ$：左边为$\frac{\sin 150^\circ}{\sin 20^\circ} = \frac{1}{2\sin 20^\circ}$。对于右边，$2\sin 80^\circ\sin 40^\circ = 2\cos 10^\circ\cos 50^\circ = \cos 40^\circ + \cos 60^\circ = \cos 40^\circ + \frac12$。两边相等当且仅当$(\cos 40^\circ + \frac12)\cdot 2\sin 20^\circ = \sin 60^\circ$，而确实
$$
2\sin 20^\circ\cos 40^\circ + \sin 20^\circ = (\sin 60^\circ - \sin 20^\circ) + \sin 20^\circ = \sin 60^\circ.
$$
同[[#ex-langley]]，左边$\frac{\sin(170^\circ - x)}{\sin x}$关于$x$严格递减，所以解是唯一的：$\angle BDE = 20^\circ$。
:::
:::

::: exercise 九点圆平分 {level=3}
证明对三角形$ABC$外接圆上的每个点$P$，$HP$的中点都在九点圆上。
::: hint
找一个把外接圆变为九点圆的位似（[[olympiad-geometry-2/transformations-in-proofs]]）。
:::
::: solution
**思路：**以$H$为中心、位似比为$\frac12$的位似把从$H$出发的每条线段减半——而它把外接圆变为九点圆。

设$h$是以$H$为中心、位似比为$\frac12$的位似。它把$O$变为$HO$的中点，即九点圆的圆心$N$，并把外接圆（圆心$O$，半径$R$）变为圆心为$N$、半径为$\frac R2$的圆——这就是九点圆（[[olympiad-geometry-2/triangle-centres]]）。对外接圆上的点$P$，$h(P)$是$HP$的中点，所以它在九点圆上。（取$P = A$、$B$、$C$，得到$HA$、$HB$、$HC$的三个中点；由[[#lem-antipode]]，取$P = A'$得到$BC$的中点。）
:::
:::

::: exercise 过内心的直线上的中点 {level=3}
三角形$ABC$的内切圆与$BC$切于$D$，$I$是内心，$M$是$BC$的中点。证明直线$MI$经过$AD$的中点。
::: hint
设$DE$是内切圆过$D$的直径，$A$-旁切圆与$BC$切于$D'$。证明$A$、$E$、$D'$共线（以$A$为中心的位似），且$M$是$DD'$的中点。
:::
::: solution
**思路：**两个中点事实——$I$是$DE$的中点，$M$是$DD'$的中点——使$MI$平行于经过$A$的$ED'$。

**第1步：$A$、$E$、$D'$共线。**以$A$为中心、位似比为$\frac{r_a}{r}$的位似把内切圆变为$A$-旁切圆（两个圆都与两条直线$AB$和$AC$相切，圆心都在从$A$出发的角平分线上）。内切圆在$E$处的切线平行于$BC$（因为$DE \perp BC$），并且在内切圆靠近$A$的一侧。它的像是旁切圆的一条平行于$BC$的切线，在离$A$较远的一侧——那就是$BC$本身，切点为$D'$。所以这个位似把$E$变为$D'$，$A$、$E$、$D'$在一条直线上。

**第2步：$M$是$DD'$的中点。**$BD = s - b$，$CD' = s - b$（[[olympiad-geometry-2/power-of-a-point]]的习题），所以$D$和$D'$关于$M$对称。

**第3步。**在三角形$DED'$中，$I$是$DE$的中点，$M$是$DD'$的中点，所以由中位线定理$MI \parallel ED'$；即$MI$平行于直线$AD'$。在三角形$ADD'$中，过$DD'$的中点$M$且平行于$AD'$的直线经过$AD$的中点（中位线定理的逆定理，或平行线分线段成比例定理）。所以直线$MI$经过$AD$的中点。
:::
:::
