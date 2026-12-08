并非每道几何题都会被一个巧妙的想法攻破。有时合适的辅助线就是不肯出现，这时还有另一条路：**计算**。给长度和角命名，用正弦定理和余弦定理，或者把图形放到坐标网格上，把答案硬算出来。竞赛学生把这叫做“暴力计算”（英文称bashing），这是完全正当的方法——许多官方解答都用它——只要计算组织得好、保持简短。

本章汇集使三角形中的计算高效的公式：扩展正弦定理、四个面积公式、求塞瓦线长度的斯图尔特定理，以及各心之间的距离。然后说明怎样选取坐标，使一个问题变成简短而不是冗长的计算，以及什么时候计算才是好主意。目的不是取代几何洞察，而是拥有一条可靠的第二条路：计算可以验证一个猜想，收尾一个综合法部分已完成的问题，或者解决一个抵抗一切巧妙想法的构形。

记号同前：边$a$、$b$、$c$分别对着角$A$、$B$、$C$，半周长$s$，面积$[ABC]$，外接圆半径$R$，内切圆半径$r$。正弦定理和余弦定理本身见[[trigonometry/sine-and-cosine-rules]]。

## 扩展正弦定理

::: theorem 扩展正弦定理 {#thm-sine-rule}
在每个三角形中，
$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R.
$$ {#eq-sine-rule}
:::

::: proof
设$BB'$是外接圆过$B$的直径。则$\angle BCB' = 90^\circ$（直径所对的圆周角），所以在直角三角形$BCB'$中，$BC = BB'\sin\angle BB'C = 2R\sin\angle BB'C$。

若$A$为锐角，$A$与$B'$在$BC$的同侧，$\angle BB'C = \angle BAC = A$（同弧）。若$A$为钝角，它们在两侧，$ABB'C$是圆内接四边形，$\angle BB'C = 180^\circ - A$，它的正弦相同。若$A = 90^\circ$，$BC$本身就是直径，$a = 2R = 2R\sin 90^\circ$。在所有情形下$a = 2R\sin A$，对另外两边同样成立。
:::

扩展形式的要点在于$2R$：它把边与外接圆联系起来，让我们可以把每条边换成一个正弦。一个标准技巧是写出$a = 2R\sin A$，$b = 2R\sin B$，$c = 2R\sin C$，把关于长度的命题化为一个三角恒等式。

::: theorem 面积公式 {#thm-area}
三角形$ABC$的面积为
$$
[ABC] = \tfrac12 ab\sin C = \frac{abc}{4R} = rs = \sqrt{s(s - a)(s - b)(s - c)}.
$$ {#eq-area}
最后一个表达式是**海伦公式**。
:::

::: proof
第一个公式是“底乘高的一半”：从$A$到$BC$的高是$b\sin C$。把[[#thm-sine-rule]]中的$\sin C = \frac{c}{2R}$代入，得$\frac{abc}{4R}$。公式$rs$已在[[olympiad-geometry-1/circle-problems]]中证明（把三角形分成以$I$为顶点的三个三角形）。

对于海伦公式，把第一个公式平方，并利用$\sin^2 C = 1 - \cos^2 C$以及余弦定理$2ab\cos C = a^2 + b^2 - c^2$：
$$
16[ABC]^2 = 4a^2b^2\sin^2 C = 4a^2b^2 - (a^2 + b^2 - c^2)^2.
$$
这是两个平方的差：
$$
\begin{aligned}
16[ABC]^2 &= \big(2ab - a^2 - b^2 + c^2\big)\big(2ab + a^2 + b^2 - c^2\big) \\
&= \big(c^2 - (a - b)^2\big)\big((a + b)^2 - c^2\big) \\
&= (c - a + b)(c + a - b)(a + b - c)(a + b + c).
\end{aligned}
$$
四个因子分别是$2(s - a)$、$2(s - b)$、$2(s - c)$和$2s$，所以$16[ABC]^2 = 16\,s(s - a)(s - b)(s - c)$。
:::

::: example 5–6–7三角形的一切 {#ex-567}
一个三角形的三边为$5$、$6$、$7$。求它的面积、$r$和$R$。
::: solution
**思路：**先用海伦公式；然后其他面积公式给出两个半径。

$s = 9$，所以$[ABC] = \sqrt{9\cdot 4\cdot 3\cdot 2} = \sqrt{216} = 6\sqrt6 \approx 14.70$。

$r = \dfrac{[ABC]}{s} = \dfrac{6\sqrt6}{9} = \dfrac{2\sqrt6}{3} \approx 1.633$，且
$$
R = \frac{abc}{4[ABC]} = \frac{210}{24\sqrt6} = \frac{35}{4\sqrt6} = \frac{35\sqrt6}{24} \approx 3.572.
$$
验证欧拉不等式：$R \approx 3.572 \ge 2r \approx 3.266$。
:::
:::

::: widget polygon
points: 0,0; 14,0; 5,12
lengths: true
angles: true
caption: 13–14–15三角形，顶点为$B = (0, 0)$，$C = (14, 0)$，$A = (5, 12)$。验证扩展正弦定理：$\frac{14}{\sin 59.49^\circ} \approx \frac{13}{\sin 53.13^\circ} \approx \frac{15}{\sin 67.38^\circ} \approx 16.25 = 2R$。把$A$拖到$(7, 12)$或$(2, 6)$，再算一次这三个比：它们总是相等，并且都等于过三个顶点的圆的直径。
:::

::: quiz
一个三角形中$a = 12$，$A = 30^\circ$。它的外接圆半径是多少？
- [ ] $6$
- [x] $12$
- [ ] $24$
- [ ] 取决于其他角
::: solution
$2R = \frac{a}{\sin A} = \frac{12}{1/2} = 24$，所以$R = 12$。其他角无关紧要：每个有一边为$12$、其对角为$30^\circ$的三角形都能放进同一个圆。
:::
:::

## 斯图尔特定理

::: theorem 斯图尔特定理 {#thm-stewart}
设$D$是边$BC$上一点，$BD = m$，$DC = n$（所以$a = m + n$），$AD = d$。则
$$
b^2 m + c^2 n = a\,(d^2 + mn).
$$ {#eq-stewart}
:::

::: proof
设$\theta = \angle ADB$；则$\angle ADC = 180^\circ - \theta$，它的余弦为$-\cos\theta$。在三角形$ABD$和$ADC$中用余弦定理，得
$$
c^2 = d^2 + m^2 - 2dm\cos\theta, \qquad b^2 = d^2 + n^2 + 2dn\cos\theta.
$$
第一式乘以$n$，第二式乘以$m$，相加：余弦项约去，得
$$
c^2 n + b^2 m = d^2(m + n) + mn(m + n) = a(d^2 + mn).
$$
:::

::: corollary 中线长 {#cor-median}
从$A$出发的中线长$m_a$满足
$$
m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}.
$$ {#eq-median}
:::

::: proof
在[[#eq-stewart]]中令$m = n = \frac a2$：$\frac a2(b^2 + c^2) = a\left(m_a^2 + \frac{a^2}{4}\right)$。除以$a$并整理即可。
:::

::: example 一条塞瓦线与一条中线 {#ex-stewart}
在三角形$ABC$中，$AB = 6$，$AC = 8$，$BC = 7$，$D$在$BC$上，$BD = 3$。求$AD$以及从$A$出发的中线长。
::: solution
**思路：**代入[[#eq-stewart]]和[[#eq-median]]——注意$b^2$乘的是$m = BD$，即$BC$上不与边$b = CA$相接的那一段。

这里$b = 8$，$c = 6$，$a = 7$，$m = 3$，$n = 4$：
$$
64\cdot 3 + 36\cdot 4 = 7(d^2 + 12), \qquad 336 = 7d^2 + 84, \qquad d^2 = 36, \qquad AD = 6.
$$
中线：$m_a^2 = \dfrac{2\cdot 64 + 2\cdot 36 - 49}{4} = \dfrac{151}{4}$，所以$m_a = \dfrac{\sqrt{151}}{2} \approx 6.14$。
:::
:::

::: warning 哪一段配哪条边？
在斯图尔特定理中，每条边乘以$BC$上**不**与它相接的那一段：$b = CA$（端点为$C$）乘以$m = BD$（端点为$B$），$c = AB$乘以$n = DC$。如果配反了，会得到一个看似合理的错误答案。快速检验：当$D = B$（$m = 0$，$n = a$，$d = c$）时，公式必须变为$c^2 a = a\cdot c^2$——只有配对正确时才如此。
:::

## 三角计算

两个习惯能使三角形中的三角计算变短。第一，**给角命名，而不是给长度命名**：一旦知道了角，每个长度都是$2R$乘以一个正弦，正弦定理完成其余的工作。第二，**在切点处分割长度**：从各顶点到内切圆的切线长为$r\cot\frac A2$、$r\cot\frac B2$、$r\cot\frac C2$，因为内心沿角平分线看各个顶点（在由$A$、$I$和一个切点构成的直角三角形中，$A$处的角为$\frac A2$，它的对边为$r$）。

::: example 黄金三角形 {#ex-golden}
在三角形$ABC$中，$AB = AC = 1$，$\angle A = 36^\circ$。角$B$的平分线与$AC$交于$D$。证明$AD = BD = BC$，求$BC$，并由此推出$\cos 36^\circ$的精确值。
::: solution
**思路：**导角给出两个等腰三角形；角平分线定理给出一个方程；正弦定理把答案化为一个余弦。

底角为$\angle B = \angle C = \frac12(180^\circ - 36^\circ) = 72^\circ$，所以$\angle ABD = \angle DBC = 36^\circ$。

- 在三角形$ABD$中，$\angle BAD = \angle ABD = 36^\circ$，所以$AD = BD$。
- 在三角形$BDC$中，$\angle BDC = 180^\circ - 36^\circ - 72^\circ = 72^\circ = \angle BCD$，所以$BD = BC$。

设$BC = x$。则$AD = x$，$DC = 1 - x$，在三角形$ABC$中用角平分线定理得$\frac{AD}{DC} = \frac{AB}{BC}$：
$$
\frac{x}{1 - x} = \frac1x, \qquad x^2 + x - 1 = 0, \qquad x = \frac{\sqrt5 - 1}{2} \approx 0.618.
$$
在三角形$ABC$中用正弦定理得$\frac{x}{\sin 36^\circ} = \frac{1}{\sin 72^\circ} = \frac{1}{2\sin 36^\circ\cos 36^\circ}$，所以$x = \frac{1}{2\cos 36^\circ}$，且
$$
\cos 36^\circ = \frac{1}{2x} = \frac{1}{\sqrt5 - 1} = \frac{\sqrt5 + 1}{4} \approx 0.809.
$$
:::
:::

::: example 用角表示内切圆半径 {#ex-inradius}
证明$r = 4R\sin\frac A2\sin\frac B2\sin\frac C2$，并对正三角形验证。
::: solution
**思路：**把边$a$计算两次——一次由切线长，一次由正弦定理。

设内切圆与$BC$切于$D$。切线长为$BD = r\cot\frac B2$，$DC = r\cot\frac C2$，所以
$$
a = r\left(\cot\tfrac B2 + \cot\tfrac C2\right) = r\cdot\frac{\sin\left(\frac B2 + \frac C2\right)}{\sin\frac B2\sin\frac C2} = r\cdot\frac{\cos\frac A2}{\sin\frac B2\sin\frac C2},
$$
这里用到$\cot x + \cot y = \frac{\cos x\sin y + \cos y\sin x}{\sin x\sin y} = \frac{\sin(x + y)}{\sin x\sin y}$以及$\frac B2 + \frac C2 = 90^\circ - \frac A2$。另一方面，由[[#thm-sine-rule]]和二倍角公式，$a = 2R\sin A = 4R\sin\frac A2\cos\frac A2$。令两个表达式相等并约去$\cos\frac A2$，得$r = 4R\sin\frac A2\sin\frac B2\sin\frac C2$。

对于正三角形，每个半角都是$30^\circ$，所以$r = 4R\cdot\frac18 = \frac R2$——这是欧拉不等式$R \ge 2r$取等号的情形。
:::
:::

## 各心之间的距离

::: proposition 垂心的数量关系 {#prop-oh}
在每个三角形中，$A$到垂心的距离以及外心与垂心之间的距离为
$$
AH = 2R\,\lvert\cos A\rvert, \qquad OH^2 = 9R^2 - (a^2 + b^2 + c^2).
$$ {#eq-oh}
:::

::: proof
把原点放在$O$，于是$\lvert\mathbf a\rvert = \lvert\mathbf b\rvert = \lvert\mathbf c\rvert = R$，$\mathbf h = \mathbf a + \mathbf b + \mathbf c$（[[olympiad-geometry-2/triangle-centres]]）。

对于$AH$：$AH = \lvert\mathbf b + \mathbf c\rvert = 2\,OM_a$，其中$M_a$是$BC$的中点。圆心角$\angle BOC$为$2A$（或$360^\circ - 2A$），所以在直角三角形$OM_aB$中，$O$处的角为$A$或$180^\circ - A$，$OM_a = R\lvert\cos A\rvert$。

对于$OH$：由$c^2 = \lvert\mathbf a - \mathbf b\rvert^2 = 2R^2 - 2\,\mathbf a\cdot\mathbf b$得$\mathbf a\cdot\mathbf b = R^2 - \frac12 c^2$，其他各对同理。于是
$$
OH^2 = \lvert\mathbf a + \mathbf b + \mathbf c\rvert^2 = 3R^2 + 2(\mathbf a\cdot\mathbf b + \mathbf b\cdot\mathbf c + \mathbf c\cdot\mathbf a) = 3R^2 + 6R^2 - (a^2 + b^2 + c^2).
$$
:::

::: example 用坐标验证 {#ex-check}
对于$B = (0, 0)$，$C = (14, 0)$，$A = (5, 12)$的13–14–15三角形，用坐标求$O$和$H$，并验证[[#eq-oh]]。
::: solution
**思路：**两种独立的计算必须一致——这是任何暴力计算之后的好习惯。

**用坐标。**$O$在$x = 7$上；$OB^2 = OA^2$给出$49 + y^2 = 4 + (y - 12)^2$，所以$24y = 99$，$O = \left(7, \frac{33}{8}\right)$。$H$在从$A$出发的高$x = 5$上；从$B$出发的高垂直于$AC$，而$AC$的方向为$(9, -12)$，所以这条高是直线$9x - 12y = 0$，在$x = 5$处$y = \frac{15}{4}$：$H = \left(5, \frac{15}{4}\right)$。于是
$$
OH^2 = 2^2 + \left(\tfrac{33}{8} - \tfrac{30}{8}\right)^2 = 4 + \tfrac{9}{64} = \tfrac{265}{64}.
$$
**用公式。**$R = \frac{65}{8}$，所以$9R^2 = \frac{38025}{64}$，而$a^2 + b^2 + c^2 = 196 + 225 + 169 = 590 = \frac{37760}{64}$。两者之差为$\frac{265}{64}$。

又$AH = 12 - \frac{15}{4} = \frac{33}{4}$，而$2R\cos A = 2\cdot\frac{65}{8}\cdot\frac{33}{65} = \frac{33}{4}$，这里用到$\cos A = \frac{b^2 + c^2 - a^2}{2bc} = \frac{198}{390} = \frac{33}{65}$。
:::
:::

## 选取坐标

坐标把几何化为代数，所需的工作量几乎完全取决于坐标轴放在哪里。一些经验法则：

- 把最重要的点放在**原点**，把最重要的直线放在一条**坐标轴**上。对于三角形，常见的选择是$B = (0, 0)$，$C = (a, 0)$，$A = (p, q)$；对于有直角的图形，把坐标轴沿直角的两边放置。
- 利用**对称性**：如果图形关于一条直线对称，就把这条直线作为$y$轴，这样点成对出现$(\pm x, y)$。
- 选择方便的**单位长度**：如果只有比是重要的，就取一条边长为$1$、$2$或$6$，以避免分数。
- 尽量少设未知数；只有当直线不可能竖直时才把它写成$y = mx + k$。
- **向量**常常比坐标更好：以外心为原点，各顶点的长度相等，并且如我们所见，$\mathbf h = \mathbf a + \mathbf b + \mathbf c$。

有用的公式有：距离公式、定比分点公式（按$\lambda : \mu$分$PQ$的点是$\frac{\mu P + \lambda Q}{\lambda + \mu}$）、用数量积判定两直线垂直，以及顶点为原点、$(x_1, y_1)$和$(x_2, y_2)$的三角形的面积$\frac12\lvert x_1y_2 - x_2y_1\rvert$。

::: example 正方形与一条垂线 {#ex-square}
$ABCD$是正方形，$M$是$CD$的中点，$P$是从$D$到直线$AM$的垂线的垂足。证明$BP = AB$。
::: solution
**思路：**把正方形放在网格上，边长取$2$，使中点的坐标是整数。

设$A = (0, 0)$，$B = (2, 0)$，$C = (2, 2)$，$D = (0, 2)$，于是$M = (1, 2)$，直线$AM$为$y = 2x$，方向为$(1, 2)$。从$D$出发的垂线的垂足是$\overrightarrow{AD} = (0, 2)$在这个方向上的投影：
$$
P = \frac{(0, 2)\cdot(1, 2)}{(1, 2)\cdot(1, 2)}(1, 2) = \frac45(1, 2) = \left(\tfrac45, \tfrac85\right).
$$
于是$BP^2 = \left(2 - \frac45\right)^2 + \left(\frac85\right)^2 = \frac{36}{25} + \frac{64}{25} = 4$，所以$BP = 2 = AB$。

（也存在综合法证明——$P$在以$AD$为直径的圆上；试着找出它——但坐标证明根本不需要想法，只需要选好坐标轴。）
:::
:::

::: example 英国国旗定理 {#ex-flag}
$ABCD$是矩形，$P$是平面上任意一点。证明$PA^2 + PC^2 = PB^2 + PD^2$。
::: solution
**思路：**坐标轴沿矩形的两边；于是每个平方都是两个差的平方之和。

设$A = (0, 0)$，$B = (w, 0)$，$C = (w, h)$，$D = (0, h)$，$P = (x, y)$。则
$$
\begin{aligned}
PA^2 + PC^2 &= x^2 + y^2 + (x - w)^2 + (y - h)^2, \\
PB^2 + PD^2 &= (x - w)^2 + y^2 + x^2 + (y - h)^2.
\end{aligned}
$$
两个右边恰好包含相同的四项。（这个名称来自从$P$出发的四条线段的图形，它看起来像英国国旗上的斜十字。）
:::
:::

::: example 阿波罗尼斯圆 {#ex-apollonius}
点$A$和$B$相距$3$。求满足$PA = 2\,PB$的点$P$的集合。
::: solution
**思路：**把$A$放在原点，$B$放在$x$轴上；把条件平方，使根号消失。

设$A = (0, 0)$，$B = (3, 0)$，$P = (x, y)$。条件$PA^2 = 4\,PB^2$为
$$
x^2 + y^2 = 4\big((x - 3)^2 + y^2\big) \iff 3x^2 + 3y^2 - 24x + 36 = 0 \iff (x - 4)^2 + y^2 = 4.
$$
这个集合是以$(4, 0)$为圆心、$2$为半径的圆。它与直线$AB$交于$(2, 0)$——按$2 : 1$内分$AB$——以及$(6, 0)$——按同一比外分$AB$；由内、外角平分线定理，它们是角$APB$的内角平分线和外角平分线的垂足。对于不等于$1$的任何比，这个集合都是这样一个圆（**阿波罗尼斯圆**）；比为$1$时，它是$AB$的垂直平分线。
:::
:::

::: remark 何时计算
当问题关于一个自由参数很少的**特定**构形（一个正方形、一个角已知的三角形、一个由比定义的点）时，计算是好的选择；当问题涉及好几个圆，它们的交点又由其他圆来定义时，计算是差的选择：这时坐标变成方程的根，代数运算会爆炸。一个有用的折中是先做综合法的部分——找出哪些点共圆、哪些三角形相似——只计算最后一步。无论怎样做，在写出解答之前都要在一个具体例子上检验结果。
:::

::: widget plot
f: 0.5*a*b*sin(x)
sliders: a=5:1:8:0.5; b=6:1:8:0.5
x: 0, pi
y: 0, 33
piticks: true
points: 1.5708, 15
labels: 面积 $\frac12 ab\sin C$
caption: 两边为$a$和$b$的三角形的面积，作为它们的夹角$C$（弧度）的函数。当$C = \frac\pi2$时面积最大——等于$\frac12 ab$；标出的点是$a = 5$，$b = 6$时的最大值$15$。角为$C$和$\pi - C$的三角形面积相同。
:::

::: application 三角测量
在卫星出现之前，地图是用**三角测量**绘制的：测量员非常精确地测量一条基线，然后只测量角，用正弦定理算出所有其他距离。19世纪的印度大三角测量（Great Trigonometrical Survey）就用这种方法测量了横贯南亚次大陆的整条三角形链，它的计算确定了喜马拉雅山脉最高峰的高度。海伦公式至今仍被用来由一块田地所分成的各个三角形的三边长计算它的面积。
:::

::: history
亚历山大的海伦（Heron of Alexandria）在《度量论》（Metrica，公元1世纪）中给出了由三边求三角形面积的公式，并附有一个数值例子。中国数学家秦九韶在1247年的《数书九章》中给出了一个等价的公式，即他的“三斜求积术”。坐标几何由笛卡儿（René Descartes）和费马（Pierre de Fermat）在17世纪创立；笛卡儿的《几何学》（La Géométrie）于1637年出版。苏格兰数学家斯图尔特（Matthew Stewart）于1746年发表了现在以他命名的定理。
:::

## 后续内容

计算是每道竞赛几何题之下的安全网；[[olympiad-geometry-2/geometry-problem-solving]]讨论何时暴力计算、何时寻找想法，并用正弦定理解决一道著名的角问题。这类计算中用到的三角恒等式见[[trigonometry/trig-identities]]和[[trigonometry/addition-formulae]]。在本课程之外，**复数**（[[olympiad-algebra-2/complex-numbers-and-roots-of-unity]]）和**重心坐标**（顶点处的权重，如质点法中那样）是三角形几何中最有力的坐标系。

::: summary
- 扩展正弦定理：$\frac{a}{\sin A} = 2R$（[[#thm-sine-rule]]）。
- 面积：$\frac12 ab\sin C = \frac{abc}{4R} = rs = \sqrt{s(s - a)(s - b)(s - c)}$（[[#thm-area]]）。
- 斯图尔特定理：$b^2m + c^2n = a(d^2 + mn)$，每条边乘以离它较远的那一段（[[#thm-stewart]]）；中线$m_a^2 = \frac14(2b^2 + 2c^2 - a^2)$（[[#cor-median]]）。
- 给角命名：黄金三角形给出$\cos 36^\circ = \frac{\sqrt5 + 1}{4}$（[[#ex-golden]]），以及$r = 4R\sin\frac A2\sin\frac B2\sin\frac C2$（[[#ex-inradius]]）。
- $AH = 2R\lvert\cos A\rvert$，$OH^2 = 9R^2 - (a^2 + b^2 + c^2)$（[[#prop-oh]]）。
- 用坐标时：重要的点放在原点，重要的直线放在坐标轴上，利用对称性和方便的单位长度；用第二种方法检验暴力计算的结果。
:::

## 习题

::: exercise 外接圆半径 {level=1 check="10"}
一个三角形有一边为$10$，其对角为$30^\circ$。求它的外接圆半径。
::: solution
$2R = \frac{10}{\sin 30^\circ} = 20$，所以$R = 10$（[[#thm-sine-rule]]）。
:::
:::

::: exercise 海伦公式 {level=1 check="12"}
求三边为$5$、$5$、$6$的三角形的面积。
::: solution
$s = 8$，所以面积为$\sqrt{8\cdot 3\cdot 3\cdot 2} = \sqrt{144} = 12$。（验证：边$6$上的高为$\sqrt{25 - 9} = 4$，而$\frac12\cdot 6\cdot 4 = 12$。）
:::
:::

::: exercise 中线 {level=2 check="7"}
一个三角形中$BC = 8$，$CA = 7$，$AB = 9$。求从$A$出发的中线长。
::: solution
由[[#eq-median]]，$m_a^2 = \frac{2\cdot 49 + 2\cdot 81 - 64}{4} = \frac{196}{4} = 49$，所以$m_a = 7$。
:::
:::

::: exercise 塞瓦线 {level=2 check="5"}
在三角形$ABC$中，$BC = 6$，$CA = 7$，$AB = 5$，$D$在$BC$上，$BD = 2$。求$AD$。
::: solution
**思路：**斯图尔特定理，每条边与离它较远的那一段配对。

$b = 7$配$m = BD = 2$，$c = 5$配$n = DC = 4$：$49\cdot 2 + 25\cdot 4 = 6(d^2 + 8)$，即$198 = 6d^2 + 48$，所以$d^2 = 25$，$AD = 5$。
:::
:::

::: exercise 从$O$到$H$ {level=2 check="5/2"}
一个直角三角形的三边为$3$、$4$、$5$。用[[#eq-oh]]求$OH$，并从几何上解释这个答案。
::: solution
$R = \frac52$，所以$OH^2 = 9\cdot\frac{25}{4} - (9 + 16 + 25) = \frac{225}{4} - 50 = \frac{25}{4}$，$OH = \frac52$。

几何上：$O$是斜边的中点，$H$是直角顶点，而斜边的中点到三个顶点的距离都是$R = \frac52$。
:::
:::

::: exercise 另一个阿波罗尼斯圆 {level=2 check="3"}
点$A$和$B$相距$8$。满足$PA = 3\,PB$的点$P$构成一个圆。求它的半径。
::: hint
仿照[[#ex-apollonius]]，取$A = (0, 0)$，$B = (8, 0)$。
:::
::: solution
**思路：**把条件平方并配方。

设$P = (x, y)$：$x^2 + y^2 = 9\big((x - 8)^2 + y^2\big)$，即$8x^2 + 8y^2 - 144x + 576 = 0$，或$x^2 + y^2 - 18x + 72 = 0$。配方得$(x - 9)^2 + y^2 = 9$：以$(9, 0)$为圆心、$3$为半径的圆。

用直线$AB$上的两个点验证：它们按$3 : 1$内分和外分$AB$，在$x = 6$和$x = 12$处，以它们之间的线段为直径的圆的圆心为$9$，半径为$3$。
:::
:::

::: exercise 角平分线的长 {level=3}
角$A$的平分线与$BC$交于$D$。证明
$$
AD^2 = bc\left(1 - \frac{a^2}{(b + c)^2}\right).
$$
::: hint
由角平分线定理，$BD = \frac{ac}{b + c}$，$DC = \frac{ab}{b + c}$。把它们代入斯图尔特定理。
:::
::: solution
**思路：**用角平分线定理给出的两段代入斯图尔特定理。

由$m = \frac{ac}{b + c}$和$n = \frac{ab}{b + c}$，[[#eq-stewart]]为
$$
b^2\cdot\frac{ac}{b + c} + c^2\cdot\frac{ab}{b + c} = a\left(d^2 + \frac{a^2bc}{(b + c)^2}\right).
$$
左边为$\frac{abc(b + c)}{b + c} = abc$。除以$a$：$bc = d^2 + \frac{a^2bc}{(b + c)^2}$，所以$d^2 = bc\left(1 - \frac{a^2}{(b + c)^2}\right)$。
:::
:::

::: exercise 互相垂直的中线 {level=3}
证明三角形$ABC$中从$A$和$B$出发的中线互相垂直，当且仅当$a^2 + b^2 = 5c^2$。
::: hint
它们交于重心$G$，$GA = \frac23 m_a$，$GB = \frac23 m_b$。角$AGB$何时为直角？
:::
::: solution
**思路：**直角应在三角形$ABG$中的$G$处，所以结合中线公式使用勾股定理及其逆定理。

两条中线互相垂直当且仅当$\angle AGB = 90^\circ$，由勾股定理及其逆定理，这当且仅当$GA^2 + GB^2 = AB^2$，即$\frac49(m_a^2 + m_b^2) = c^2$。由[[#eq-median]]，
$$
m_a^2 + m_b^2 = \frac{2b^2 + 2c^2 - a^2 + 2a^2 + 2c^2 - b^2}{4} = \frac{a^2 + b^2 + 4c^2}{4}.
$$
所以条件为$\frac{a^2 + b^2 + 4c^2}{9} = c^2$，即$a^2 + b^2 = 5c^2$。
:::
:::

::: exercise 过正方形中三点的圆 {level=3 check="13*sqrt(5)/8"}
$ABCD$是边长为$6$的正方形，$E$是$AB$的中点，$F$是$BC$上满足$BF = 2$的点。求过$D$、$E$、$F$的圆的半径。
::: hint
求出$DEF$的三边长和面积，再用$[DEF] = \frac{xyz}{4R}$。
:::
::: solution
**思路：**用坐标求长度和面积，再用面积公式求$R$。

取$A = (0, 0)$，$B = (6, 0)$，$C = (6, 6)$，$D = (0, 6)$，于是$E = (3, 0)$，$F = (6, 2)$。则
$$
DE = \sqrt{9 + 36} = \sqrt{45}, \quad EF = \sqrt{9 + 4} = \sqrt{13}, \quad FD = \sqrt{36 + 16} = \sqrt{52}.
$$
由$\overrightarrow{DE} = (3, -6)$和$\overrightarrow{DF} = (6, -4)$，面积为$\frac12\lvert 3\cdot(-4) - (-6)\cdot 6\rvert = \frac12\cdot 24 = 12$。由[[#eq-area]]，
$$
R = \frac{\sqrt{45}\cdot\sqrt{13}\cdot\sqrt{52}}{4\cdot 12} = \frac{\sqrt{45\cdot 13\cdot 52}}{48} = \frac{\sqrt{13^2\cdot 180}}{48} = \frac{13\cdot 6\sqrt5}{48} = \frac{13\sqrt5}{8} \approx 3.63.
$$
:::
:::
