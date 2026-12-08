一架无人机从田野上起飞，向东飞$30$ m，向北飞$40$ m，再爬升$120$ m。它离起飞点的直线距离是多少？在平面地图上，两个数就能确定一个位置，但无人机生活在空间里，而空间需要三个数。好消息是：你所知道的平面向量的几乎一切，只要增加一个分量就能搬到三维空间中——而唯一真正新的计算，即向量的长度，来自两次使用勾股定理。

这一课我们在空间中建立坐标系，用三个分量以及单位向量$\mathbf{i}$、$\mathbf{j}$、$\mathbf{k}$表示向量，求模和距离，用位置向量判断直线平行和三点共线，并求向量与坐标轴所成的角。（顺便说一句，无人机离起飞点$130$ m。）

## 空间坐标

::: definition 空间直角坐标 {#def-3d}
取一点$O$作为**原点**，过它作三条两两互相垂直的坐标轴：$x$轴、$y$轴和$z$轴。如果从$O$出发，沿平行于$x$轴的方向移动$x$个单位，沿平行于$y$轴的方向移动$y$个单位，再沿平行于$z$轴的方向移动$z$个单位到达点$P$，那么$P$的**坐标**就是$(x, y, z)$。
:::

想象房间的一个墙角：$x$轴和$y$轴沿着两面墙的墙根，$z$轴沿着墙角竖直向上。坐标轴总是画成**右手系**：如果右手四指从$x$轴正方向弯向$y$轴正方向，大拇指就指向$z$轴正方向。

每两条坐标轴确定一个平的**坐标平面**：$xy$平面（$z = 0$，即地面）、$xz$平面（$y = 0$）和$yz$平面（$x = 0$）。

::: intuition 在平面的纸上画空间
纸只有两个维度，所以三维图形总是一种折中。通常的画法是：$y$轴横着画，$z$轴竖直向上，$x$轴斜着朝向你画，沿它的长度略微缩短。空间中的平行线在图中仍然平行，所以长方体看起来像个盒子，但直角和长度都变形了：纸上$x$轴与$y$轴之间的角不是$90^\circ$。这就是为什么在三维中必须由分量**计算**长度和角，而不能在图上量。要画出点$(2, 3, 4)$，沿斜着的$x$方向走$2$，再横着走$3$，再向上走$4$——正像从上往下读一个列向量。
:::

## 有三个分量的向量

::: definition 空间向量 {#def-3d-vectors}
空间向量写成有三个分量的列向量，或者用沿三条坐标轴的**单位向量**$\mathbf{i}$、$\mathbf{j}$、$\mathbf{k}$表示：

$$
\begin{pmatrix} x \\ y \\ z \end{pmatrix} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}, \qquad \mathbf{i} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix},\ \mathbf{j} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix},\ \mathbf{k} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}.
$$

点$P(x, y, z)$的**位置向量**是$\overrightarrow{OP} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$。
:::

加法、减法和数乘与[[similarity-circles-vectors/vectors]]中完全一样，都是逐个分量进行。平面中的所有法则仍然成立：三角形法则、$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$、定比分点公式，以及[[similarity-circles-vectors/vector-geometry]]中的比较系数。如果一个向量是另一个的数乘，它们就**平行**。

::: example 空间向量的运算 {#ex-combine}
$\mathbf{a} = 2\mathbf{i} - \mathbf{j} + 4\mathbf{k}$，$\mathbf{b} = -\mathbf{i} + 3\mathbf{j} + 2\mathbf{k}$。求$3\mathbf{a} - 2\mathbf{b}$。
::: solution
逐个分量计算：

$$
3\mathbf{a} - 2\mathbf{b} = (6\mathbf{i} - 3\mathbf{j} + 12\mathbf{k}) - (-2\mathbf{i} + 6\mathbf{j} + 4\mathbf{k}) = 8\mathbf{i} - 9\mathbf{j} + 8\mathbf{k}.
$$

写成列向量是$\begin{pmatrix} 8 \\ -9 \\ 8 \end{pmatrix}$。
:::
:::

::: warning 缺少的分量是零
像$3\mathbf{i} - 2\mathbf{k}$这样的向量**没有**$\mathbf{j}$项，所以它的列向量是$\begin{pmatrix} 3 \\ 0 \\ -2 \end{pmatrix}$，而不是$\begin{pmatrix} 3 \\ -2 \end{pmatrix}$。在两种形式之间转换时，要写出全部三个分量，空缺处填$0$；否则$\mathbf{k}$分量就会滑到$\mathbf{j}$的位置上，后面的每一步都会出错。
:::

::: remark 为什么三个单位向量就够了
向量$\mathbf{i}$、$\mathbf{j}$、$\mathbf{k}$的长度都是$1$并且两两垂直，空间中的每个向量都可以唯一地写成$x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$的形式。这是比较系数的三维形式（空间向量基本定理）：如果$x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = x'\mathbf{i} + y'\mathbf{j} + z'\mathbf{k}$，那么$x = x'$，$y = y'$，$z = z'$。两个向量相等，当且仅当三组分量都对应相等——这样一个向量等式就给出三个方程，如下面的[[#ex-skew]]。
:::

## 模与距离

::: theorem 空间向量的模 {#thm-magnitude-3d}
$\mathbf{a} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$的模是

$$
|\mathbf{a}| = \sqrt{x^2 + y^2 + z^2}.
$$ {#eq-magnitude-3d}
:::

::: proof
设$\mathbf{a} = \overrightarrow{OP}$，$P = (x, y, z)$，设$Q = (x, y, 0)$是地面上位于$P$正下方（或正上方）的点。在$xy$平面中，$OQ$是两条直角边为$|x|$和$|y|$的直角三角形的斜边，所以由勾股定理，$OQ^2 = x^2 + y^2$。

直线$QP$是竖直的，平行于$z$轴，长度为$|z|$，它垂直于地面上的每一条直线，特别是垂直于$OQ$。所以三角形$OQP$在$Q$处是直角，再用一次勾股定理，

$$
OP^2 = OQ^2 + QP^2 = x^2 + y^2 + z^2.
$$

取正的平方根就得到结论。
:::

::: widget polygon
points: 0,0; 3,0; 3,4
lengths: true
angles: true
caption: [[#thm-magnitude-3d]]的第一步，在地面上：$3$ × $4$的盒子底面对角线长$\sqrt{3^2 + 4^2} = 5$。拖动顶点改变盒子，观察对角线的变化。
:::

::: widget polygon
points: 0,0; 5,0; 5,12
lengths: true
angles: true
caption: 第二步，竖起来：底面对角线$5$和竖直的棱$12$构成第二个直角三角形，它的斜边是$3 \times 4 \times 12$盒子的体对角线，$\sqrt{5^2 + 12^2} = 13 = \sqrt{3^2 + 4^2 + 12^2}$。左边顶点处的角约为$67.4^\circ$，就是体对角线与地面所成的角。
:::

两点之间的距离是连接它们的向量的模。

::: corollary 两点之间的距离 {#cor-distance}
$A(x_1, y_1, z_1)$与$B(x_2, y_2, z_2)$之间的距离是

$$
AB = |\mathbf{b} - \mathbf{a}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}.
$$
:::

::: proof
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$的分量是$x_2 - x_1$、$y_2 - y_1$、$z_2 - z_1$；应用[[#thm-magnitude-3d]]即可。
:::

::: example 距离与单位向量 {#ex-distance}
$A$是点$(1, -2, 3)$，$B$是点$(4, 2, 15)$。求距离$AB$以及与$\overrightarrow{AB}$同方向的单位向量。
::: solution
$$
\overrightarrow{AB} = \begin{pmatrix} 4 - 1 \\ 2 - (-2) \\ 15 - 3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \\ 12 \end{pmatrix}, \qquad AB = \sqrt{9 + 16 + 144} = \sqrt{169} = 13.
$$

单位向量是$\dfrac{1}{13}(3\mathbf{i} + 4\mathbf{j} + 12\mathbf{k}) = \dfrac{3}{13}\mathbf{i} + \dfrac{4}{13}\mathbf{j} + \dfrac{12}{13}\mathbf{k}$。检验：$\dfrac{9 + 16 + 144}{169} = 1$。
:::
:::

本课开头的无人机的位移是$30\mathbf{i} + 40\mathbf{j} + 120\mathbf{k}$（单位为米，$\mathbf{i}$向东，$\mathbf{j}$向北，$\mathbf{k}$向上），$\sqrt{30^2 + 40^2 + 120^2} = \sqrt{16\,900} = 130$ m。

::: quiz
$\mathbf{i} - 2\mathbf{j} + 2\mathbf{k}$的模是多少？
- [ ] $1$
- [x] $3$
- [ ] $5$
- [ ] $9$
::: solution
$\sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1 + 4 + 4} = \sqrt9 = 3$。平方使负的分量变成正数；$9$是模的平方，不是模。
:::
:::

## 平行向量与共线的点

::: example 空间中一条直线上的点 {#ex-collinear}
$A$、$B$、$C$是点$(1, 2, 3)$、$(3, 5, 4)$和$(7, 11, 6)$。证明它们共线，并求$AB : BC$。
::: solution
$$
\overrightarrow{AB} = \begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix}, \qquad \overrightarrow{BC} = \begin{pmatrix} 4 \\ 6 \\ 2 \end{pmatrix} = 2\begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix} = 2\,\overrightarrow{AB}.
$$

这两个向量平行并且有公共点$B$，所以$A$、$B$、$C$共线。因为$BC = 2\,AB$，比是$AB : BC = 1 : 2$。
:::
:::

::: example 求未知分量 {#ex-parallel}
向量$\mathbf{u} = 6\mathbf{i} - 4\mathbf{j} + p\mathbf{k}$与$\mathbf{v} = -3\mathbf{i} + 2\mathbf{j} + 5\mathbf{k}$平行。求$p$。
::: solution
存在$\lambda$使$\mathbf{u} = \lambda\mathbf{v}$。由$\mathbf{i}$分量，$6 = -3\lambda$，所以$\lambda = -2$。用$\mathbf{j}$分量检验：$-4 = 2 \times (-2)$。✓ 于是由$\mathbf{k}$分量得$p = 5\lambda = -10$。
:::
:::

在三维空间中出现了一种新的可能：两条直线可以既不平行也不相交。想一想桥上的公路和从桥下斜着穿过的铁路——它们永远不会相遇，但也不平行。这样的直线叫做**异面直线**。所以在空间中，“不平行”并不意味着“相交”，比较系数得到的方程可能无解。

::: example 这两条直线相交吗？ {#ex-skew}
$A = (0, 0, 0)$，$B = (1, 1, 0)$；$C = (0, 1, 1)$，$D = (1, 0, 1)$。证明直线$AB$和$CD$不平行也不相交。如果把$C$和$D$向下移到$(0, 1, 0)$和$(1, 0, 0)$，情况会有什么变化？
::: solution
$\overrightarrow{AB} = \mathbf{i} + \mathbf{j}$，$\overrightarrow{CD} = \mathbf{i} - \mathbf{j}$。哪一个都不是另一个的数乘（$\mathbf{i}$分量与$\mathbf{j}$分量的比分别是$1$和$-1$），所以两条直线不平行。

直线$AB$上的点的位置向量是$\mathbf{a} + s\,\overrightarrow{AB} = s\mathbf{i} + s\mathbf{j}$，直线$CD$上的点的位置向量是$\mathbf{c} + t\,\overrightarrow{CD} = t\mathbf{i} + (1 - t)\mathbf{j} + \mathbf{k}$。如果两条直线相交，$\mathbf{k}$分量就应相等：$0 = 1$，这不可能。所以两条直线不相交：它们是异面直线。直线$AB$在地面$z = 0$上，而直线$CD$在它上方高度$1$处沿另一个方向穿过。

当$C = (0, 1, 0)$，$D = (1, 0, 0)$时，第二条直线变成$t\mathbf{i} + (1 - t)\mathbf{j}$。比较分量：$s = t$且$s = 1 - t$，$\mathbf{k}$分量都是$0$。所以$s = t = \tfrac12$，两条直线相交于$\left(\tfrac12, \tfrac12, 0\right)$。在三维中，关于两个未知数$s$和$t$有**三个**方程：解其中两个，再检验第三个。如果检验不通过，两条直线就是异面直线。
:::
:::

::: example 中点与重心 {#ex-midpoint}
$A(2, -1, 5)$、$B(4, 3, -1)$和$C(0, 4, 2)$是一个三角形的顶点。求$BC$的中点$M$和中线$AM$的长。
::: solution
由定比分点公式，$\overrightarrow{OM} = \tfrac12(\mathbf{b} + \mathbf{c}) = \tfrac12\begin{pmatrix} 4 \\ 7 \\ 1 \end{pmatrix}$，所以$M = (2, 3.5, 0.5)$。于是

$$
\overrightarrow{AM} = \begin{pmatrix} 0 \\ 4.5 \\ -4.5 \end{pmatrix}, \qquad AM = \sqrt{0 + 20.25 + 20.25} = \sqrt{40.5} = \frac{9}{\sqrt2} = \frac{9\sqrt2}{2} \approx 6.36.
$$
:::
:::

## 与坐标轴所成的角

空间向量的方向用它与$x$轴、$y$轴、$z$轴正方向所成的三个角来描述。

::: theorem 向量与坐标轴所成的角 {#thm-axis-angle}
如果向量$\mathbf{a} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$与$x$轴、$y$轴、$z$轴正方向所成的角分别是$\alpha$、$\beta$、$\gamma$（在$0^\circ$到$180^\circ$之间），那么

$$
\cos\alpha = \frac{x}{|\mathbf{a}|}, \qquad \cos\beta = \frac{y}{|\mathbf{a}|}, \qquad \cos\gamma = \frac{z}{|\mathbf{a}|}.
$$ {#eq-direction-cosines}
:::

::: proof
设$\mathbf{a} = \overrightarrow{OP}$，$P = (x, y, z)$，先假设$x > 0$。从$P$向$x$轴作垂线，垂足是$N = (x, 0, 0)$，因为$\overrightarrow{NP} = y\mathbf{j} + z\mathbf{k}$没有$\mathbf{i}$分量，所以垂直于$x$轴。三角形$ONP$在$N$处是直角，斜边$OP = |\mathbf{a}|$，边$ON = x$是$O$处的角$\alpha$的邻边。所以$\cos\alpha = \dfrac{x}{|\mathbf{a}|}$（余弦等于邻边比斜边）。

如果$x < 0$，$\mathbf{a}$与$x$轴**负**方向所成的角是$180^\circ - \alpha$，同一个三角形给出$\cos(180^\circ - \alpha) = \dfrac{-x}{|\mathbf{a}|}$；因为$\cos(180^\circ - \alpha) = -\cos\alpha$（[[trigonometry/trig-graphs]]），仍有$\cos\alpha = \dfrac{x}{|\mathbf{a}|}$。如果$x = 0$，向量垂直于$x$轴，$\alpha = 90^\circ$，两边都是$0$。另外两条坐标轴的情形相同。
:::

::: widget projection
u: 1,0
v: 2,3
caption: 看包含这个向量和$x$轴的那个平面。向量在坐标轴上的影子，即它的投影，长为$|\mathbf{a}|\cos\alpha$，这个影子恰好就是$x$分量。拖动$\mathbf{v}$：当它向后倾斜越过竖直方向时，影子指向另一边，余弦为负。
:::

::: example 与坐标轴所成的角 {#ex-angles}
求$\mathbf{a} = 2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}$与三条坐标轴所成的角。
::: solution
$|\mathbf{a}| = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$。由[[#thm-axis-angle]]，

$$
\alpha = \cos^{-1}\left(\frac27\right) = 73.4^\circ, \qquad \beta = \cos^{-1}\left(-\frac37\right) = 115.4^\circ, \qquad \gamma = \cos^{-1}\left(\frac67\right) = 31.0^\circ,
$$

都精确到$1$位小数。与$y$轴所成的角是钝角，因为$\mathbf{j}$分量是负的：向量偏离$y$轴正方向。
:::
:::

::: warning 用cos，不用tan
在平面中，$x\mathbf{i} + y\mathbf{j}$的方向由$\tan\theta = \dfrac{y}{x}$求出。在空间中这条捷径行不通：$\tan^{-1}\left(\dfrac{6}{2}\right)$是向量$2\mathbf{i} + 6\mathbf{k}$在$xz$平面中的角，而不是$2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}$的角。与坐标轴所成的角必须用完整的模：$\cos\alpha = \dfrac{x}{|\mathbf{a}|}$。
:::

::: quiz
一个向量的$\mathbf{i}$分量为正，$\mathbf{j}$分量为负，$\mathbf{k}$分量为零。关于它与$z$轴所成的角$\gamma$，你能说什么？
- [ ] $\gamma = 0^\circ$
- [ ] $\gamma$是锐角
- [x] $\gamma = 90^\circ$
- [ ] $\gamma$是钝角
::: solution
$\cos\gamma = \dfrac{0}{|\mathbf{a}|} = 0$，所以$\gamma = 90^\circ$。没有$\mathbf{k}$分量的向量是平躺的，平行于地面，无论其他分量是什么，它都垂直于竖直的$z$轴。
:::
:::

## 长方体中的问题

许多考试题把长方体的一个顶点放在原点、棱沿坐标轴放置。这样每个顶点都有简单的坐标，盒子内部的长度和角都可以由上面的公式求出。

::: example 盒子的对角线 {#ex-cuboid}
长方体$OABCDEFG$中，$O$在原点，$A = (3, 0, 0)$，$C = (0, 4, 0)$，$D = (0, 0, 12)$，所以它的底面$OABC$在地面上，$D$在$O$的正上方；$F$是$B$正上方的顶点。求$F$的位置向量、体对角线$OF$的长，以及$OF$与地面所成的角。
::: solution
$B$是底面矩形的第四个顶点，$\overrightarrow{OB} = \overrightarrow{OA} + \overrightarrow{OC} = 3\mathbf{i} + 4\mathbf{j}$，$F$在它上方$12$处，所以$\overrightarrow{OF} = 3\mathbf{i} + 4\mathbf{j} + 12\mathbf{k}$。它的长是

$$
OF = \sqrt{9 + 16 + 144} = \sqrt{169} = 13.
$$

$OF$与地面所成的角$\theta$是直角三角形$OBF$中的角$FOB$：$OB = 5$沿地面，$BF = 12$竖直向上。所以$\tan\theta = \dfrac{12}{5}$，$\theta = \tan^{-1}(2.4) = 67.4^\circ$。等价地，它与竖直的$z$轴所成的角是$\gamma = \cos^{-1}\left(\dfrac{12}{13}\right) = 22.6^\circ$，而$90^\circ - 22.6^\circ = 67.4^\circ$。
:::
:::

直线与**平面**所成的角是这条直线与它在平面上的影子（射影）所成的角，这里就是$OF$与$OB$所成的角；它绝不是与平面内另外某条直线所成的角。关于棱锥和棱柱中直线的问题，处理方法与[[trigonometry/exact-values]]中相同。

## 空间中的三角形

空间中的三个点总在同一个平面内，所以用[[#cor-distance]]求出边长之后，[[trigonometry/sine-and-cosine-rules]]中的方法就适用于空间中的三角形。

::: example 空间三角形中的角 {#ex-triangle}
$A(1, 0, 2)$、$B(3, 2, 3)$和$C(-1, 4, 6)$是一个三角形的顶点。求角$BAC$和三角形的面积。
::: solution
各边：

$$
\overrightarrow{AB} = \begin{pmatrix} 2 \\ 2 \\ 1 \end{pmatrix},\ AB = 3; \qquad \overrightarrow{AC} = \begin{pmatrix} -2 \\ 4 \\ 4 \end{pmatrix},\ AC = 6; \qquad \overrightarrow{BC} = \begin{pmatrix} -4 \\ 2 \\ 3 \end{pmatrix},\ BC = \sqrt{29}.
$$

由余弦定理，

$$
\cos A = \frac{AB^2 + AC^2 - BC^2}{2 \cdot AB \cdot AC} = \frac{9 + 36 - 29}{36} = \frac{16}{36} = \frac49,
$$

所以$\angle BAC = \cos^{-1}\left(\dfrac49\right) = 63.6^\circ$。求面积：$\sin A = \sqrt{1 - \dfrac{16}{81}} = \dfrac{\sqrt{65}}{9}$，所以

$$
\text{面积} = \tfrac12 \cdot AB \cdot AC \cdot \sin A = \tfrac12 \cdot 3 \cdot 6 \cdot \frac{\sqrt{65}}{9} = \sqrt{65} \approx 8.06.
$$
:::
:::

::: application 空间中的力
一架质量为$2$ kg的小型无人机受到三个力的作用（单位为牛顿）：旋翼的推力$(\mathbf{i} + 4\mathbf{j} + 23.6\mathbf{k})$、重力$-19.6\mathbf{k}$和一阵风$(-\mathbf{i} + 0\mathbf{j} + 2\mathbf{k})$。合力是$(0\mathbf{i} + 4\mathbf{j} + 6\mathbf{k})$ N，大小为$\sqrt{16 + 36} = \sqrt{52} \approx 7.21$ N。由牛顿第二定律，力 = 质量 × 加速度，无人机的加速度是$\dfrac{1}{2}(4\mathbf{j} + 6\mathbf{k}) = 2\mathbf{j} + 3\mathbf{k}$ m/s²，约为$3.61$ m/s²，方向朝前上方。控制无人机、飞机和卫星的工程师时刻都在做这类向量运算（[[mechanics/forces-and-newtons-laws]]）。
:::

::: history
字母$\mathbf{i}$、$\mathbf{j}$、$\mathbf{k}$来自哈密顿（William Rowan Hamilton）。多年来，他一直试图像复数把数对相乘那样把三元数组相乘。$1843$年$10$月$16$日，他沿着都柏林的皇家运河散步时，忽然看出用四个数就行得通，于是把法则$i^2 = j^2 = k^2 = ijk = -1$刻在了布鲁姆桥（Brougham Bridge）的石头上。在他的**四元数**$a + bi + cj + dk$中，$bi + cj + dk$这一部分就是他所说的**向量**部分。后来，吉布斯（Gibbs）和亥维赛（Heaviside）保留了表示空间方向的三个单位$\mathbf{i}$、$\mathbf{j}$、$\mathbf{k}$，舍弃了其余部分，这就形成了这一课的记号。
:::

## 后续内容

空间向量是力学的语言，在力学中位置、速度和力都存在于空间中（[[mechanics/kinematics]]）。接下来的内容是**数量积**，它能直接求出任意两个向量的夹角；以及**直线的向量方程**$\mathbf{r} = \mathbf{a} + t\mathbf{d}$，你已经在定比分点公式中以另一种面目见过它。到了大学，有任意多个分量的向量是线性代数研究的对象。

::: summary
- 空间中的点有坐标$(x, y, z)$，位置向量为$x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$。
- 加法、减法和数乘都逐个分量进行；二维中的所有法则仍然成立。
- 模：$|x\mathbf{i} + y\mathbf{j} + z\mathbf{k}| = \sqrt{x^2 + y^2 + z^2}$，由两次使用勾股定理得到。
- 距离：$AB = |\mathbf{b} - \mathbf{a}|$。
- 平行意味着互为数乘；共线意味着平行并且有公共点。空间中的直线还可能是**异面直线**。
- 与$x$轴所成的角满足$\cos\alpha = \dfrac{x}{|\mathbf{a}|}$，$y$轴和$z$轴同理。
- 对于空间中的三角形，先用距离公式求出各边，再用余弦定理。
:::

## 习题

::: exercise 求模 {level=1 check="7"}
求$|2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}|$。
::: solution
$\sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$。
:::
:::

::: exercise 向量的运算 {level=1}
$\mathbf{a} = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}$，$\mathbf{b} = \begin{pmatrix} 3 \\ 0 \\ -1 \end{pmatrix}$。求$3\mathbf{a} - 2\mathbf{b}$，分别写成列向量和用$\mathbf{i}$、$\mathbf{j}$、$\mathbf{k}$表示的形式。
::: solution
$3\mathbf{a} - 2\mathbf{b} = \begin{pmatrix} 3 \\ -6 \\ 12 \end{pmatrix} - \begin{pmatrix} 6 \\ 0 \\ -2 \end{pmatrix} = \begin{pmatrix} -3 \\ -6 \\ 14 \end{pmatrix} = -3\mathbf{i} - 6\mathbf{j} + 14\mathbf{k}$。
:::
:::

::: exercise 求距离 {level=1 check="sqrt(61)"}
求点$(2, -1, 5)$与$(-4, 3, 8)$之间距离的准确值。
::: solution
它们之间的向量是$\begin{pmatrix} -6 \\ 4 \\ 3 \end{pmatrix}$，所以距离是$\sqrt{36 + 16 + 9} = \sqrt{61} \approx 7.81$。
:::
:::

::: exercise 求未知分量 {level=2 check="4"}
向量$p\mathbf{i} + 2\mathbf{j} - 4\mathbf{k}$的模是$6$，并且$p > 0$。求$p$。
::: solution
$p^2 + 4 + 16 = 36$，所以$p^2 = 16$，$p = 4$（因为$p > 0$）。
:::
:::

::: exercise 与竖直方向所成的角 {level=2 check="54.7"}
求向量$\mathbf{i} + \mathbf{j} + \mathbf{k}$与$z$轴所成的角，以度为单位，精确到$1$位小数。
::: solution
$|\mathbf{i} + \mathbf{j} + \mathbf{k}| = \sqrt3$，所以$\cos\gamma = \dfrac{1}{\sqrt3}$，$\gamma = \cos^{-1}\left(\dfrac{1}{\sqrt3}\right) = 54.735\ldots^\circ \approx 54.7^\circ$。这是正方体的体对角线与一条棱所成的角。
:::
:::

::: exercise 平行向量 {level=2 check="-10"}
向量$9\mathbf{i} - 6\mathbf{j} + k\mathbf{k}$与$-3\mathbf{i} + 2\mathbf{j} + \tfrac{10}{3}\mathbf{k}$平行。求$k$。
::: solution
由$\mathbf{i}$分量求倍数：$9 = -3\lambda$，所以$\lambda = -3$；检验$-6 = 2 \times (-3)$。✓ 于是$k = -3 \times \tfrac{10}{3} = -10$。
:::
:::

::: exercise 对角线与底面 {level=2 check="59.0"}
一个长方体的棱长为$2$ cm、$3$ cm和$6$ cm，其中$6$ cm的棱是竖直的。求体对角线的长，以及它与底面所成的角（以度为单位，精确到$1$位小数）。
::: hint
把一个顶点放在原点，使相对的顶点是$(2, 3, 6)$。
:::
::: solution
体对角线是$2\mathbf{i} + 3\mathbf{j} + 6\mathbf{k}$，长$\sqrt{4 + 9 + 36} = 7$ cm。它在底面上的影子是底面对角线，长$\sqrt{4 + 9} = \sqrt{13}$ cm，高是$6$ cm。所以它与底面所成的角$\theta$满足$\tan\theta = \dfrac{6}{\sqrt{13}}$，得$\theta = 58.997\ldots^\circ \approx 59.0^\circ$。（或者：$\sin\theta = \dfrac67$，得到同样的角。）
:::
:::

::: exercise 空间中的共线点 {level=2}
点$A(2, 1, -3)$、$B(5, 3, -2)$和$C(11, p, q)$共线。求$p$和$q$。
::: solution
$\overrightarrow{AB} = \begin{pmatrix} 3 \\ 2 \\ 1 \end{pmatrix}$，$\overrightarrow{AC} = \begin{pmatrix} 9 \\ p - 1 \\ q + 3 \end{pmatrix}$。它们有公共点$A$，所以当$\overrightarrow{AC} = \lambda\,\overrightarrow{AB}$时三点共线。由第一个分量得$\lambda = 3$，所以$p - 1 = 6$，$q + 3 = 3$：$p = 7$，$q = 0$。
:::
:::

::: exercise 空间三角形的面积 {level=3 check="4*sqrt(5)"}
$P(2, 1, 1)$、$Q(4, 3, 2)$和$R(6, -3, 3)$是一个三角形的顶点。求三角形面积的准确值。
::: hint
求出三条边长，再用余弦定理求$\cos P$，然后求$\sin P$。
:::
::: solution
$\overrightarrow{PQ} = \begin{pmatrix} 2 \\ 2 \\ 1 \end{pmatrix}$，所以$PQ = 3$；$\overrightarrow{PR} = \begin{pmatrix} 4 \\ -4 \\ 2 \end{pmatrix}$，所以$PR = 6$；$\overrightarrow{QR} = \begin{pmatrix} 2 \\ -6 \\ 1 \end{pmatrix}$，所以$QR = \sqrt{41}$。由余弦定理，

$$
\cos P = \frac{9 + 36 - 41}{2 \times 3 \times 6} = \frac{4}{36} = \frac19, \qquad \sin P = \sqrt{1 - \frac{1}{81}} = \frac{\sqrt{80}}{9} = \frac{4\sqrt5}{9}.
$$

面积是$\tfrac12 \times 3 \times 6 \times \dfrac{4\sqrt5}{9} = 4\sqrt5 \approx 8.94$。
:::
:::

::: exercise 重心 {level=3 check="sqrt(17)"}
一个三角形的顶点是$(1, 2, 3)$、$(3, -1, 4)$和$(5, 5, -1)$。它的重心$G$的位置向量是$\tfrac13(\mathbf{a} + \mathbf{b} + \mathbf{c})$（见[[similarity-circles-vectors/vector-geometry]]）。求$G$到原点距离的准确值。
::: solution
$\mathbf{a} + \mathbf{b} + \mathbf{c} = \begin{pmatrix} 9 \\ 6 \\ 6 \end{pmatrix}$，所以$G = (3, 2, 2)$，$OG = \sqrt{9 + 4 + 4} = \sqrt{17} \approx 4.12$。
:::
:::

::: exercise 三个角 {level=3}
一个非零向量与$x$轴、$y$轴、$z$轴正方向所成的角分别是$\alpha$、$\beta$、$\gamma$。证明$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$。一个向量能与三条坐标轴都成$45^\circ$角吗？
::: hint
利用[[#thm-axis-angle]]和模的公式。
:::
::: solution
设这个向量是$x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$，模为$r = \sqrt{x^2 + y^2 + z^2} > 0$。由[[#thm-axis-angle]]，

$$
\cos^2\alpha + \cos^2\beta + \cos^2\gamma = \frac{x^2}{r^2} + \frac{y^2}{r^2} + \frac{z^2}{r^2} = \frac{x^2 + y^2 + z^2}{r^2} = \frac{r^2}{r^2} = 1.
$$

如果三个角都是$45^\circ$，和就是$3 \times \left(\dfrac{1}{\sqrt2}\right)^2 = \dfrac32 \ne 1$。所以没有向量能与三条坐标轴都成$45^\circ$角。（与三条坐标轴成等角的向量$\mathbf{i} + \mathbf{j} + \mathbf{k}$与每条坐标轴成$54.7^\circ$角。）
:::
:::
