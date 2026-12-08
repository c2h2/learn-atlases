计算器显示$\sin 60^\circ = 0.8660254\ldots$，小数位无限不循环。然而这个数有一个简洁的准确形式$\dfrac{\sqrt3}{2}$，$30^\circ$和$45^\circ$的正弦、余弦和正切也是如此。这些特殊角的三角函数值来自两个非常熟悉的图形——正方形和等边三角形，考试要求你记住它们，并能不用计算器使用它们。

这一课的后半部分把三角学带入空间。长方体、棱锥或楔形体里到处都是直角三角形；技巧在于找到合适的那一个，把它画在平面上，然后用[[trigonometry/right-angled-triangles]]的方法。

## 两个特殊三角形

::: definition 两个特殊三角形 {#def-special}
**半正方形**是把边长为$1$的正方形沿一条对角线剪开得到的直角三角形。它的角是$45^\circ$、$45^\circ$和$90^\circ$。

**半等边三角形**是把边长为$2$的等边三角形沿一条对称轴剪开得到的直角三角形。它的角是$30^\circ$、$60^\circ$和$90^\circ$。
:::

两个三角形的边都可以由勾股定理得出。半正方形的两条直角边都是$1$，所以斜边是$\sqrt{1^2 + 1^2} = \sqrt2$。半等边三角形的斜边是$2$（等边三角形的一条边），最短边是$1$（底边的一半）；第三条边是等边三角形的高，为$\sqrt{2^2 - 1^2} = \sqrt3$。

::: widget polygon
sides: 3
size: 2
symmetry: true
angles: true
lengths: true
caption: 边长为$2$的等边三角形。打开对称轴：每条对称轴把三角形分成两个直角三角形，角为$30^\circ$、$60^\circ$和$90^\circ$，边为$1$、$\sqrt3$和$2$。
:::

::: theorem 45°角的三角函数值 {#thm-45}
$$
\sin 45^\circ = \cos 45^\circ = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}, \qquad \tan 45^\circ = 1.
$$
:::

::: proof
在半正方形中，从任一个$45^\circ$角来看，对边和邻边都是$1$，斜边是$\sqrt2$。所以$\sin 45^\circ = \dfrac{1}{\sqrt2}$，$\cos 45^\circ = \dfrac{1}{\sqrt2}$，$\tan 45^\circ = \dfrac11 = 1$。像[[quadratics/surds]]中那样分母有理化，得$\dfrac{1}{\sqrt2} = \dfrac{\sqrt2}{2}$。
:::

::: theorem 30°角和60°角的三角函数值 {#thm-30-60}
$$
\sin 30^\circ = \frac12, \quad \cos 30^\circ = \frac{\sqrt3}{2}, \quad \tan 30^\circ = \frac{1}{\sqrt3} = \frac{\sqrt3}{3},
$$

$$
\sin 60^\circ = \frac{\sqrt3}{2}, \quad \cos 60^\circ = \frac12, \quad \tan 60^\circ = \sqrt3.
$$
:::

::: proof
在半等边三角形中，斜边是$2$。长为$1$的边是$30^\circ$角的对边（它是底边的一半，而$30^\circ$角在顶上），长为$\sqrt3$的边是$60^\circ$角的对边。从$30^\circ$角来看：对边$1$，邻边$\sqrt3$，斜边$2$，得到第一行。从$60^\circ$角来看，对边和邻边互换，得到第二行。
:::

再加上两端的值。设想一个斜边为$1$的直角三角形：角缩小趋向$0^\circ$时，对边缩短到$0$，邻边增长到$1$；角增大趋向$90^\circ$时，情况正好相反。所以我们取$\sin 0^\circ = 0$，$\cos 0^\circ = 1$，$\sin 90^\circ = 1$，$\cos 90^\circ = 0$，$\tan 0^\circ = 0$；$\tan 90^\circ$不存在，因为邻边变成了$0$。在[[trigonometry/trig-graphs]]中，这些值将成为一个对所有角都适用的定义的一部分。

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | 不存在 |

::: intuition 一个便于记忆的规律
把正弦值写成$\dfrac{\sqrt0}{2}, \dfrac{\sqrt1}{2}, \dfrac{\sqrt2}{2}, \dfrac{\sqrt3}{2}, \dfrac{\sqrt4}{2}$：根号下的数依次是$0, 1, 2, 3, 4$。余弦值是同一列数倒过来，正如[[trigonometry/right-angled-triangles#thm-complement]]所要求的，因为$\cos\theta = \sin(90^\circ - \theta)$。每个正切值都是正弦除以余弦，例如$\tan 60^\circ = \dfrac{\sqrt3/2}{1/2} = \sqrt3$。更好的办法是学会在几秒钟内画出这两个三角形：这样什么都不用死记，即使考试时记忆出了差错，你也能把整张表重新推出来。
:::

::: example 准确的长度 {#ex-exact-sides}
(a) 一个直角三角形的斜边是$10$ cm，有一个$60^\circ$的角。求$60^\circ$角对边的准确长度。

(b) 在一个直角三角形中，$30^\circ$角的邻边是$6$ cm。求对边的准确长度。
::: solution
(a) $x = 10\sin 60^\circ = 10 \times \dfrac{\sqrt3}{2} = 5\sqrt3$ cm。

(b) $\tan 30^\circ = \dfrac{x}{6}$，所以$x = 6\tan 30^\circ = 6 \times \dfrac{\sqrt3}{3} = 2\sqrt3$ cm。
:::
:::

::: example 等边三角形的面积 {#ex-equilateral}
证明边长为$a$的等边三角形的面积是$\dfrac{\sqrt3}{4}a^2$，并求$a = 6$ cm时面积的准确值。
::: solution
以一条边为底，长为$a$。高从顶点到底边的中点，与一条边组成一个直角三角形，斜边为$a$，底角为$60^\circ$。高是这个角的对边，所以

$$
\text{高} = a\sin 60^\circ = \frac{\sqrt3}{2}a, \qquad \text{面积} = \frac12 \times a \times \frac{\sqrt3}{2}a = \frac{\sqrt3}{4}a^2.
$$

当$a = 6$时：面积$= \dfrac{\sqrt3}{4} \times 36 = 9\sqrt3$ cm²，约为$15.6$ cm²。
:::
:::

::: warning 根式不是小数
“准确值”是指把答案保留为根式或分数，例如$5\sqrt3$。要求准确值时写$8.66$会被扣分。还要注意运算顺序：$\sin 30^\circ \times 4 = 2$，而$\sin(30^\circ \times 4) = \sin 120^\circ$，是另一个数。
:::

::: quiz
$\tan 30^\circ \times \tan 60^\circ$的准确值是多少？
- [ ] $\sqrt3$
- [x] $1$
- [ ] $\dfrac{1}{3}$
- [ ] $3$
::: solution
$\tan 30^\circ = \dfrac{1}{\sqrt3}$，$\tan 60^\circ = \sqrt3$，所以积是$1$。这不是巧合：在半等边三角形中，两个角的对边和邻边互换，所以两个正切互为倒数。
:::
:::

## 空间中的长度

在空间问题中，第一步总是找到一个包含所求长度或角的直角三角形，并把它画在纸面上。许多这样的三角形竖立在立体内部，一条边在底面上，一条边竖直。

::: theorem 空间中的勾股定理 {#thm-3d-pythagoras}
长、宽、高分别为$a$、$b$、$c$的长方体，其**体对角线**（从底面一个顶点到顶面相对的顶点）的长为

$$
d = \sqrt{a^2 + b^2 + c^2}.
$$ {#eq-space-diagonal}
:::

::: proof
设底面是矩形$ABCD$，$AB = a$，$BC = b$，$G$是$C$正上方的顶面顶点，所以$CG = c$。在底面中，三角形$ABC$在$B$处是直角，所以$AC^2 = a^2 + b^2$。棱$CG$竖直，所以它垂直于底面内的每一条直线，特别是垂直于$AC$：三角形$ACG$在$C$处是直角。因此

$$
AG^2 = AC^2 + CG^2 = a^2 + b^2 + c^2,
$$

取正的平方根，就得到[[#eq-space-diagonal]]。
:::

棱长为$a$的正方体的体对角线是$\sqrt{3a^2} = a\sqrt3$。

体对角线是长方体内能放下的最长线段。例如，一个$50$ cm×$40$ cm×$30$ cm的箱子能放下长达$\sqrt{2500 + 1600 + 900} = \sqrt{5000} \approx 70.7$ cm的细杆，尽管它最长的棱只有$50$ cm。面对角线$\sqrt{50^2 + 40^2} \approx 64.0$ cm还不够：让杆既斜穿箱子又向上倾斜，才能得到额外的长度。注意证明中用到了**两个**直角三角形，一个平躺在底面上，一个竖立着。这个模式——先平放的三角形，再竖立的三角形——几乎是所有空间问题的解题思路。同一个定理给出空间中两点间的距离：从$(x_1, y_1, z_1)$到$(x_2, y_2, z_2)$的距离是$\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$。

## 空间中的角

一条倾斜的直线与平坦的地面所成的角是多少？一条直线与一个平面相交时，沿不同方向量会得到许多不同的角，所以我们需要一个定义。

::: definition 直线与平面所成的角 {#def-line-plane}
设一条直线与一个平面交于点$P$，$Q$是这条直线上的另一点。从$Q$向平面作垂线，垂足为$R$。直线$PR$是这条直线在平面上的**射影**（光线从正上方照下时它的“影子”）。**直线与平面所成的角**是直线与它的射影所成的角$QPR$。
:::

三角形$PQR$在$R$处是直角，所以直线与平面所成的角总可以在一个直角三角形中求出：竖直边$QR$是它的对边，射影$PR$是它的邻边。

::: widget polygon
sides: 4
size: 4
diagonals: true
angles: true
caption: 从上方看正四棱锥的底面。顶点位于两条对角线交点的正上方。每条侧棱的射影是半条对角线，每个侧面的射影是从中心到一边中点的线段，长为边长的一半。
:::

::: example 长方体的对角线 {#ex-cuboid}
一个长方体长$3$ cm、宽$4$ cm、高$12$ cm。求它的体对角线的长，以及体对角线与底面所成的角。
::: solution
由[[#thm-3d-pythagoras]]，$d = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{169} = 13$ cm。

体对角线在底面上的射影是底面的对角线，长$\sqrt{3^2 + 4^2} = 5$ cm。在由底面对角线、竖直的棱（$12$ cm）和体对角线组成的竖立三角形中，与底面所成的角$\theta$的对边是$12$，邻边是$5$：

$$
\tan\theta = \frac{12}{5} \quad\Longrightarrow\quad \theta = \tan^{-1}(2.4) = 67.4^\circ \text{（精确到0.1°）}.
$$
:::
:::

::: example 正四棱锥 {#ex-pyramid}
一个棱锥的底面是边长为$6$ cm的正方形$ABCD$，顶点$V$在底面中心$M$的正上方，$VM = 4$ cm。求：(a) 棱$VA$的长；(b) $VA$与底面所成的角；(c) 侧面$VAB$与底面所成的角。
::: solution
(a) $M$是对角线$AC$的中点，$AC$长$\sqrt{6^2 + 6^2} = 6\sqrt2$，所以$AM = 3\sqrt2$。三角形$VMA$在$M$处是直角：

$$
VA = \sqrt{(3\sqrt2)^2 + 4^2} = \sqrt{18 + 16} = \sqrt{34} \approx 5.83 \text{ cm}.
$$

(b) $VA$在底面上的射影是$MA$。所以$\tan\angle VAM = \dfrac{4}{3\sqrt2}$，这个角是$43.3^\circ$（精确到$0.1^\circ$）。

(c) 侧面$VAB$与底面交于$AB$。设$N$是$AB$的中点。那么$MN = 3$ cm，并且$VN$和$MN$都垂直于$AB$（由对称性），所以侧面与底面所成的角是角$VNM$。在直角三角形$VMN$中，$\tan\angle VNM = \dfrac43$，所以这个角是$53.1^\circ$（精确到$0.1^\circ$）。侧面比侧棱陡，因为$N$比$A$离中心近。
:::
:::

::: example 楔形体 {#ex-wedge}
一个楔形体的底面是水平的矩形$ABCD$，$AB = 8$ cm，$BC = 6$ cm。棱$CE$和$DF$竖直，长都是$3$ cm，倾斜的面是矩形$ABEF$。求：(a) $AE$的长；(b) $AE$与底面所成的角；(c) 斜面与底面所成的角。
::: solution
(a) $E$在$C$的正上方，所以$AE$在底面上的射影是对角线$AC = \sqrt{8^2 + 6^2} = 10$ cm。三角形$ACE$在$C$处是直角，所以$AE = \sqrt{10^2 + 3^2} = \sqrt{109} \approx 10.4$ cm。

(b) 在三角形$ACE$中，$A$处的角的对边是$CE = 3$，邻边是$AC = 10$，所以$\tan\theta = \dfrac{3}{10}$，$\theta = 16.7^\circ$（精确到$0.1^\circ$）。

(c) 斜面与底面交于$AB$。棱$BC$在底面内，$BE$在斜面内，它们都垂直于$AB$。所以斜面与底面所成的角是角$EBC$，$\tan\angle EBC = \dfrac{3}{6}$，得$26.6^\circ$（精确到$0.1^\circ$）。

直线$AE$上升得没有斜面本身陡。在斜面内的所有直线中，最陡的是垂直于斜面与底面交线的那些直线；其他任何直线，比如$AE$，都有一部分是横着走的。
:::
:::

::: remark 两个平面所成的角
[[#ex-pyramid]]和[[#ex-wedge]]的 (c) 问，用的都是度量两个相交平面所成的角（二面角的平面角）的标准方法：在交线上取一点，在**每个**平面内过这点作交线的垂线，量这两条垂线所成的角。对于顶点在底面中心正上方的棱锥，这两条线是侧面的斜高和从中心到一边中点的线段。
:::

::: warning 用对三角形
在 (b) 问中，很容易想用图中显眼的三角形$VAB$。但这个三角形是倾斜的，不是竖立的，也没有直角，所以不能对它用锐角三角函数的定义（SOHCAHTOA）。与底面所成的角总在一个竖直的三角形中，这个三角形的底边在底面内。
:::

::: application 屋顶、坡道和楼梯
建筑工人说的屋顶**坡度角**，是屋面与水平面所成的角，恰好就是上面意义下平面与水平面所成的角。同样的计算——用竖直高度和水平距离——可以检查轮椅坡道或楼梯是否太陡，也可以算出框架中斜撑的长度。
:::

::: quiz
一个正方体的棱长是$2$ cm。它的体对角线有多长？
- [ ] $2\sqrt2$ cm
- [x] $2\sqrt3$ cm
- [ ] $6$ cm
- [ ] $4$ cm
::: solution
$\sqrt{2^2 + 2^2 + 2^2} = \sqrt{12} = 2\sqrt3 \approx 3.46$ cm。（$2\sqrt2$只是面对角线，$6$是把三条棱相加，而不是用勾股定理。）
:::
:::

::: history
托勒密（Ptolemy）在公元150年前后写成的《天文学大成》（*Almagest*）中，有一张每隔半度的弦表。这些弦长不是量出来的：他从圆内接正多边形得到的准确值出发——正六边形给出$60^\circ$的弦，正方形给出$90^\circ$的弦，欧几里得（Euclid）《几何原本》中的正五边形和正十边形给出$72^\circ$和$36^\circ$的弦——再用几何定理把角组合、平分。我们$30^\circ$、$45^\circ$和$60^\circ$的准确值，就是这个思想的现代形式。
:::

## 后续内容

特殊角的三角函数值在本课程余下的部分中处处要用：在[[trigonometry/trig-graphs]]中，它们给出$150^\circ$、$225^\circ$等角的正弦和余弦的准确值；在[[trigonometry/radians]]中，同样的角以$\dfrac{\pi}{6}$、$\dfrac{\pi}{4}$和$\dfrac{\pi}{3}$的形式再次出现；在[[trigonometry/addition-formulae]]中，它们组合起来给出$\sin 15^\circ$和$\cos 75^\circ$等准确值。

::: summary
- 半正方形的边是$1$、$1$、$\sqrt2$；半等边三角形的边是$1$、$\sqrt3$、$2$。
- $\sin 30^\circ = \cos 60^\circ = \dfrac12$，$\sin 45^\circ = \cos 45^\circ = \dfrac{\sqrt2}{2}$，$\sin 60^\circ = \cos 30^\circ = \dfrac{\sqrt3}{2}$。
- $\tan 30^\circ = \dfrac{\sqrt3}{3}$，$\tan 45^\circ = 1$，$\tan 60^\circ = \sqrt3$；$\tan 90^\circ$不存在。
- $a \times b \times c$的长方体的体对角线是$\sqrt{a^2 + b^2 + c^2}$。
- 直线与平面所成的角，是直线与它在平面上的射影所成的角。
- 在空间问题中，找一个竖立的直角三角形，把它画在平面上，再用锐角三角函数或勾股定理。
:::

## 习题

::: exercise 准确值相加 {level=1 check="1"}
不用计算器，求$\sin 30^\circ + \cos 60^\circ$的准确值。
::: solution
$\sin 30^\circ = \dfrac12$，$\cos 60^\circ = \dfrac12$，所以和是$1$。
:::
:::

::: exercise 半正方形 {level=1 check="4*sqrt(2)"}
一个直角三角形的斜边是$8$ cm，有一个$45^\circ$的角。求$45^\circ$角对边的准确长度。
::: solution
$x = 8\sin 45^\circ = 8 \times \dfrac{\sqrt2}{2} = 4\sqrt2$ cm。
:::
:::

::: exercise 用tan 60° {level=1 check="5*sqrt(3)"}
在一个直角三角形中，$60^\circ$角的邻边是$5$ cm。求对边的准确长度。
::: solution
$\tan 60^\circ = \dfrac{x}{5}$，所以$x = 5\tan 60^\circ = 5\sqrt3$ cm。
:::
:::

::: exercise 长方体 {level=2 check="7"}
求长$2$ cm、宽$3$ cm、高$6$ cm的长方体的体对角线的长。
::: solution
$\sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$ cm。
:::
:::

::: exercise 组合计算 {level=2 check="2"}
求$\sin^2 45^\circ + \tan 60^\circ\cos 30^\circ$的准确值。（这里$\sin^2 45^\circ$表示$(\sin 45^\circ)^2$。）
::: solution
$\sin^2 45^\circ = \left(\dfrac{\sqrt2}{2}\right)^2 = \dfrac24 = \dfrac12$，$\tan 60^\circ\cos 30^\circ = \sqrt3 \times \dfrac{\sqrt3}{2} = \dfrac32$。总和是$\dfrac12 + \dfrac32 = 2$。
:::
:::

::: exercise 正方体的对角线 {level=2 check="35.3"}
求正方体的体对角线与底面所成的角，精确到$0.1^\circ$。
::: solution
设棱长为$a$。体对角线在底面上的射影是面对角线，长$a\sqrt2$，竖直的棱长$a$。所以$\tan\theta = \dfrac{a}{a\sqrt2} = \dfrac{1}{\sqrt2}$，$\theta = 35.26\ldots^\circ \approx 35.3^\circ$。答案与正方体的大小无关。
:::
:::

::: exercise 正六边形 {level=3 check="24*sqrt(3)"}
求边长为$4$ cm的正六边形面积的准确值。
::: hint
连接中心和六个顶点。
:::
::: solution
连接中心和各顶点，把正六边形分成六个三角形。每个三角形在中心处的角为$\dfrac{360^\circ}{6} = 60^\circ$，并有两条相等的边，所以另两个角也是$60^\circ$：每个三角形都是边长为$4$的等边三角形。由[[#ex-equilateral]]，每个的面积是$\dfrac{\sqrt3}{4} \times 16 = 4\sqrt3$，所以正六边形的面积是$6 \times 4\sqrt3 = 24\sqrt3$ cm²，约为$41.6$ cm²。
:::
:::

::: exercise 正四面体 {level=3 check="54.7"}
正四面体的四个面都是边长为$2$的等边三角形。它的顶点在底面三角形的中心$G$的正上方，$G$在底面每条对称轴上、从顶点起的$\dfrac23$处。求从顶点出发的一条棱与底面所成的角，精确到$0.1^\circ$。
::: hint
底面的一条对称轴有多长？$G$离底面的一个顶点有多远？
:::
::: solution
边长为$2$的等边三角形的对称轴就是它的高，长$\sqrt3$。所以底面顶点$A$到$G$的距离是$\dfrac23\sqrt3 = \dfrac{2}{\sqrt3}$。从顶点出发的棱$VA$长$2$，它在底面上的射影是$AG$，所以在直角三角形$VGA$中，

$$
\cos\theta = \frac{AG}{VA} = \frac{2/\sqrt3}{2} = \frac{1}{\sqrt3}, \qquad \theta = \cos^{-1}\left(\frac{1}{\sqrt3}\right) = 54.73\ldots^\circ \approx 54.7^\circ.
$$
:::
:::

::: exercise 两条体对角线 {level=3 check="70.5"}
正方体的两条体对角线相交于它的中心。求它们所成的锐角，精确到$0.1^\circ$。
::: hint
正方体的两条相对的棱和这两条对角线在同一个矩形内。这个矩形的边是多少？
:::
::: solution
设正方体棱长为$a$，取两条相对的平行棱，例如前面的一条底棱和后面的一条顶棱。它们是一个$a$×$a\sqrt2$矩形的两条短边（长边是面对角线），这个矩形的对角线就是正方体的两条体对角线。矩形的对角线互相平分，所以从中心出发，短边的一半和长边的一半组成一个直角三角形。设$\varphi$是两条对角线所成的、对着短边的那个角，则

$$
\tan\frac{\varphi}{2} = \frac{a/2}{a\sqrt2/2} = \frac{1}{\sqrt2}, \qquad \frac{\varphi}{2} = 35.26\ldots^\circ, \qquad \varphi = 70.52\ldots^\circ.
$$

这个角是锐角，所以答案是$70.5^\circ$（两条直线所成的另一个角是$109.5^\circ$）。
:::
:::
