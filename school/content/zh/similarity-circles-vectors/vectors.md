船长接到命令：“航行$30$ km。”这还不足以找到下一个港口——朝哪个方向航行$30$ km？$30^\circ$C的气温不需要方向，但一段旅程、风、力或速度都需要方向。既有大小又有方向的量叫做**向量**，它们是数学和物理中最有用的对象之一。

这一课我们用列向量描述向量，学习向量的加法、减法和数乘，度量它们的大小和方向，并认识把向量与坐标联系起来的位置向量。在[[similarity-circles-vectors/vector-geometry]]中，这些工具将毫不费力地证明几何事实。

## 什么是向量

其实你已经用过向量，只是没有叫这个名字：在[[geometric-reasoning/transformations]]中，平移是用像$\begin{pmatrix} 3 \\ -1 \end{pmatrix}$这样的列向量描述的，即“向右3、向下1”。

::: definition 向量与数量 {#def-vector}
既有**大小**又有**方向**的量叫做**向量**。只有大小的量，例如质量、长度或温度，叫做**数量**（标量）。

向量画成一个箭头（有向线段）：它的长度表示大小，箭头表示方向。从点$A$到点$B$的向量记作$\overrightarrow{AB}$。单个向量在印刷时用粗体字母$\mathbf{a}$表示，手写时在字母下面画线，写作$\underline{a}$（我国教材中手写时一般在字母上方加箭头）。
:::

::: remark 物理中成对的词
有几个常用的词是成对出现的，一个是数量，一个是向量。**路程**是数量（你走了多远）；**位移**是向量（你最终离出发点多远、在哪个方向）。沿$400$ m的跑道跑一圈，你的路程是$400$ m，位移却是$\mathbf{0}$。同样，**速率**是数量，**速度**是向量：一辆汽车以稳定的$30$ km/h绕环岛行驶，速率不变，但它的速度时刻在变，因为它的方向在变。质量是数量，而重力是一种力，是竖直向下的向量。
:::

箭头的位置无关紧要，只有它的长度和方向才重要。长度相等、方向相同的两个箭头表示**同一个向量**，无论画在什么地方。所以平行四边形$ABCD$的对边给出$\overrightarrow{AB} = \overrightarrow{DC}$。

::: definition 列向量与分量 {#def-column}
在坐标平面中，沿$x$方向移动$x$个单位、沿$y$方向移动$y$个单位的向量写成**列向量**

$$
\mathbf{a} = \begin{pmatrix} x \\ y \end{pmatrix}.
$$

数$x$和$y$叫做它的**分量**（坐标）。**零向量**$\mathbf{0} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$的大小是$0$，没有确定的方向。向量$-\mathbf{a} = \begin{pmatrix} -x \\ -y \end{pmatrix}$与$\mathbf{a}$大小相同、方向相反（称为$\mathbf{a}$的相反向量）；例如$\overrightarrow{BA} = -\overrightarrow{AB}$。
:::

::: widget projection
u: 1,0
v: 3,2
caption: 向量$\mathbf{v} = \begin{pmatrix} 3 \\ 2 \end{pmatrix}$和沿$x$轴的单位向量$\mathbf{u}$。图中把$\mathbf{v}$分解为沿$x$轴的部分（长度$3$）和与它垂直的部分（长度$2$）：这就是它的两个分量。拖动$\mathbf{v}$的终点，观察这两部分的变化。
:::

## 向量的加法与减法

如果你先走$\overrightarrow{AB}$，再走$\overrightarrow{BC}$，你到达的地方与直接走一段$\overrightarrow{AC}$相同。向量就是这样相加的。

::: definition 向量的加法 {#def-add}
把$\mathbf{b}$的起点放在$\mathbf{a}$的终点，从$\mathbf{a}$的起点指向$\mathbf{b}$的终点的向量就是和$\mathbf{a} + \mathbf{b}$（**三角形法则**）：

$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.
$$ {#eq-triangle-law}

用分量表示，就是把对应分量相加：$\begin{pmatrix} a_1 \\ a_2 \end{pmatrix} + \begin{pmatrix} b_1 \\ b_2 \end{pmatrix} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}$。减法就是加上相反向量：$\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b})$。
:::

两个或多个向量的和常常叫做**合向量**（在物理中称为合力、合速度等）。

::: intuition 把向量看成旅程
把每个向量都想成一段旅程，把$+$想成“然后”。$\mathbf{a} + \mathbf{b}$就是“走旅程$\mathbf{a}$，然后走旅程$\mathbf{b}$”。$-\mathbf{b}$是把旅程$\mathbf{b}$倒着走，所以$\mathbf{a} - \mathbf{b}$是“走$\mathbf{a}$，然后把$\mathbf{b}$倒着走”。如果$\mathbf{a}$和$\mathbf{b}$从同一点画出，$\mathbf{a} - \mathbf{b}$就是从$\mathbf{b}$的终点指向$\mathbf{a}$的终点的箭头：从$\mathbf{b}$的终点出发，沿$\mathbf{b}$倒退回公共起点，再沿$\mathbf{a}$走出去。这一张图就解释了下面的[[#thm-ab]]，也解释了下一课向量证明中几乎每一步。
:::

::: remark 为什么分量分别相加
先向右移动$3$个单位再向上移动$2$个单位，与先向上$2$再向右$3$到达同一个地方：$x$方向的移动和$y$方向的移动互不干扰。这就是两个向量的$x$分量直接相加、$y$分量直接相加的原因，也是[[#def-add]]中的两条法则——箭头的三角形法则和列向量的分量相加——总是给出同一个答案的原因。
:::

::: theorem 加法与顺序无关 {#thm-commute}
对所有向量$\mathbf{a}$和$\mathbf{b}$，$\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$。如果$\mathbf{a}$和$\mathbf{b}$从同一点画出，它们的和就是以它们为邻边的平行四边形的对角线（**平行四边形法则**）。
:::

::: proof
用分量表示，$\mathbf{a} + \mathbf{b} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}$，$\mathbf{b} + \mathbf{a} = \begin{pmatrix} b_1 + a_1 \\ b_2 + a_2 \end{pmatrix}$，它们相等，因为数的加法与顺序无关。

用图来看，设$\overrightarrow{OA} = \mathbf{a}$，$\overrightarrow{OC} = \mathbf{b}$，作出平行四边形$OABC$。平行四边形的对边平行且相等，所以$\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{b}$，$\overrightarrow{CB} = \overrightarrow{OA} = \mathbf{a}$。由三角形法则，$\overrightarrow{OB} = \mathbf{a} + \mathbf{b}$（经过$A$），并且$\overrightarrow{OB} = \mathbf{b} + \mathbf{a}$（经过$C$）。两者都等于对角线$\overrightarrow{OB}$。
:::

## 向量的数乘

把$\mathbf{a}$走两遍就是$\mathbf{a} + \mathbf{a}$，我们写成$2\mathbf{a}$。一般地：

::: definition 向量的数乘 {#def-scalar-multiple}
对于数$k$，向量$k\mathbf{a}$的分量是$\mathbf{a}$的分量的$k$倍：

$$
k \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} kx \\ ky \end{pmatrix}.
$$

如果两个非零向量中的一个是另一个的数乘：对某个数$k \ne 0$有$\mathbf{b} = k\mathbf{a}$，就说这两个向量**平行**（共线）。
:::

::: example 向量的运算 {#ex-combine}
$\mathbf{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}$，$\mathbf{b} = \begin{pmatrix} -2 \\ 4 \end{pmatrix}$。求$2\mathbf{a} - 3\mathbf{b}$。
::: solution
先数乘，再逐个分量相减：

$$
2\mathbf{a} - 3\mathbf{b} = \begin{pmatrix} 6 \\ -2 \end{pmatrix} - \begin{pmatrix} -6 \\ 12 \end{pmatrix} = \begin{pmatrix} 6 - (-6) \\ -2 - 12 \end{pmatrix} = \begin{pmatrix} 12 \\ -14 \end{pmatrix}.
$$
:::
:::

向量根本不需要坐标。我们常常用字母给图中的两个向量命名，再利用三角形法则以及“相等的箭头是相等的向量”，用它们表示其他所有向量。

::: example 平行四边形中的向量 {#ex-parallelogram}
$ABCD$是平行四边形，$\overrightarrow{AB} = \mathbf{a}$，$\overrightarrow{AD} = \mathbf{b}$。$M$是$CD$的中点。用$\mathbf{a}$和$\mathbf{b}$表示$\overrightarrow{AC}$、$\overrightarrow{BD}$和$\overrightarrow{AM}$。
::: solution
平行四边形的对边平行且相等，所以$\overrightarrow{DC} = \overrightarrow{AB} = \mathbf{a}$，$\overrightarrow{BC} = \overrightarrow{AD} = \mathbf{b}$。

- $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \mathbf{a} + \mathbf{b}$。
- $\overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}$。
- $\overrightarrow{DM} = \tfrac12\overrightarrow{DC} = \tfrac12\mathbf{a}$，所以$\overrightarrow{AM} = \overrightarrow{AD} + \overrightarrow{DM} = \mathbf{b} + \tfrac12\mathbf{a}$。

每个答案都来自沿已知箭头选择一条路线：同样两点之间的任何路线都给出同一个向量。
:::
:::

::: warning 减法中的符号
在[[#ex-combine]]中，第一个分量是$6 - (-6) = 12$，而不是$0$。减去一个分量为负的向量，这个分量反而**增加**。先算出$-3\mathbf{b} = \begin{pmatrix} 6 \\ -12 \end{pmatrix}$再相加，符号错误就不会出现。
:::

::: example 这些向量平行吗？ {#ex-parallel}
$\mathbf{p} = \begin{pmatrix} 6 \\ -9 \end{pmatrix}$、$\mathbf{q} = \begin{pmatrix} -4 \\ 6 \end{pmatrix}$和$\mathbf{r} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$中哪些互相平行？
::: solution
比较分量之比。对于$\mathbf{p}$和$\mathbf{q}$：$\dfrac{6}{-4} = -1.5$，$\dfrac{-9}{6} = -1.5$，所以$\mathbf{p} = -1.5\,\mathbf{q}$。它们平行，并且因为$k$是负数，方向**相反**。

对于$\mathbf{q}$和$\mathbf{r}$：$\dfrac{4}{-4} = -1$，但$\dfrac{6}{6} = 1$，找不到同一个$k$，所以它们不平行。因为$\mathbf{p}$与$\mathbf{q}$平行，所以$\mathbf{p}$与$\mathbf{r}$也不平行。
:::
:::

::: widget transform2d
matrix: 1.5,0; 0,1.5
vector: 2,1
range: 5
caption: 把每个向量都乘以$1.5$：箭头$\begin{pmatrix} 2 \\ 1 \end{pmatrix}$变成$\begin{pmatrix} 3 \\ 1.5 \end{pmatrix}$，方向不变，长度变为$1.5$倍。把矩阵改成$-1, 0; 0, -1$可以看到$-\mathbf{a}$，改成$0.5, 0; 0, 0.5$则把它减半。拖动这个向量：它的每个数乘都留在经过原点的同一条直线上，这就是数乘向量互相平行的原因。
:::

::: quiz
$\mathbf{a} = \begin{pmatrix} 2 \\ 5 \end{pmatrix}$。哪些向量与$\mathbf{a}$平行？
- [ ] $\begin{pmatrix} 5 \\ 2 \end{pmatrix}$
- [x] $\begin{pmatrix} -6 \\ -15 \end{pmatrix}$
- [ ] $\begin{pmatrix} 4 \\ 7 \end{pmatrix}$
- [x] $\begin{pmatrix} 1 \\ 2.5 \end{pmatrix}$
::: solution
$\begin{pmatrix} -6 \\ -15 \end{pmatrix} = -3\mathbf{a}$和$\begin{pmatrix} 1 \\ 2.5 \end{pmatrix} = 0.5\,\mathbf{a}$都是$\mathbf{a}$的数乘。交换两个分量，或者给每个分量加$2$，得到的都不是数乘。
:::
:::

## 向量的模与方向

::: theorem 向量的模 {#thm-magnitude}
$\mathbf{a} = \begin{pmatrix} x \\ y \end{pmatrix}$的**模**（长度）记作$|\mathbf{a}|$，

$$
|\mathbf{a}| = \sqrt{x^2 + y^2}.
$$ {#eq-magnitude}

对任意数$k$，$|k\mathbf{a}| = |k|\,|\mathbf{a}|$。
:::

::: proof
把$\mathbf{a}$从原点画到点$(x, y)$。它与点$(x, 0)$构成一个直角三角形，两条直角边长分别是$|x|$和$|y|$，斜边就是这个箭头。由勾股定理（[[geometric-reasoning/pythagoras]]），斜边长$\sqrt{x^2 + y^2}$。（如果$x$或$y$是$0$，箭头沿坐标轴，公式仍然成立。）

第二部分，

$$
|k\mathbf{a}| = \sqrt{(kx)^2 + (ky)^2} = \sqrt{k^2(x^2 + y^2)} = |k|\sqrt{x^2 + y^2} = |k|\,|\mathbf{a}|.
$$
:::

向量的方向通常用它与$x$轴正方向所成的角（按逆时针方向量）来表示，或者用方位角表示。画出直角三角形并用$\tan$，就像[[trigonometry/right-angled-triangles]]中那样——还要检查箭头指向哪个象限。

::: example 模与方向 {#ex-magnitude}
求$\mathbf{v} = \begin{pmatrix} -3 \\ 4 \end{pmatrix}$的模，以及它与$x$轴正方向所成的角。
::: solution
$|\mathbf{v}| = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$。

这个箭头向左$3$、向上$4$，指向第二象限。它与$x$轴**负**方向所成的角是$\tan^{-1}\left(\dfrac43\right) = 53.13^\circ$，所以它与$x$轴正方向所成的角是

$$
180^\circ - 53.13^\circ = 126.87^\circ \approx 126.9^\circ.
$$
:::
:::

::: definition 单位向量i和j {#def-unit}
模为$1$的向量叫做**单位向量**。与$\mathbf{a}$同方向的单位向量是$\hat{\mathbf{a}} = \dfrac{1}{|\mathbf{a}|}\,\mathbf{a}$。沿坐标轴的单位向量是

$$
\mathbf{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad \mathbf{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix},
$$

每个向量都可以用它们表示：$\begin{pmatrix} x \\ y \end{pmatrix} = x\mathbf{i} + y\mathbf{j}$。
:::

反过来——由模和方向求分量——也同样重要，因为许多问题给出的向量是“某个角度上的若干单位”。把箭头画成直角三角形的斜边，两条直角边沿坐标轴方向。如果箭头长为$r$，与$x$轴正方向所成的角为$\theta$，那么水平边是$r\cos\theta$，竖直边是$r\sin\theta$：

$$
\mathbf{v} = \begin{pmatrix} r\cos\theta \\ r\sin\theta \end{pmatrix}.
$$ {#eq-polar}

对于锐角，这就是锐角三角函数的定义（对边比斜边是正弦，邻边比斜边是余弦）。当[[trigonometry/trig-graphs]]把正弦和余弦推广到任意角之后，这个公式对大于$90^\circ$的角也成立；在此之前，先画出箭头，看它指向哪边，再确定各分量的符号。

::: example 由模和方向求分量 {#ex-polar}
(a) 一个$12$ N的力作用在$x$轴正方向上方$30^\circ$的方向上。用$\mathbf{i}$和$\mathbf{j}$表示它。

(b) 一架飞机沿方位角$060^\circ$飞行$200$ km。以$\mathbf{i}$为正东、$\mathbf{j}$为正北，把它的位移写成列向量，精确到$1$位小数。
::: solution
(a) 水平分量是$12\cos 30^\circ = 12 \times \dfrac{\sqrt3}{2} = 6\sqrt3 \approx 10.39$ N，竖直分量是$12\sin 30^\circ = 6$ N。所以这个力是$(6\sqrt3\,\mathbf{i} + 6\mathbf{j})$ N。

(b) 方位角从正北方向按顺时针方向量，所以航线与**正北**方向（即$\mathbf{j}$的方向）成$60^\circ$角。这个角的邻边是向北的分量，对边是向东的分量：

$$
\text{东: } 200\sin 60^\circ = 173.2 \text{ km}, \qquad \text{北: } 200\cos 60^\circ = 100 \text{ km}.
$$

位移是$\begin{pmatrix} 173.2 \\ 100 \end{pmatrix}$ km。注意：用方位角时，正弦给出向东的分量，余弦给出向北的分量，与公式[[#eq-polar]]正好相反，因为角是从另一条轴量起的。
:::
:::

::: quiz
一个向量的模是$10$，与$x$轴正方向所成的角（按逆时针方向量）是$90^\circ$。它是哪个向量？
- [ ] $10\mathbf{i}$
- [x] $10\mathbf{j}$
- [ ] $-10\mathbf{j}$
- [ ] $5\mathbf{i} + 5\mathbf{j}$
::: solution
从$x$轴正方向逆时针转四分之一圈，就指向正上方，即沿$\mathbf{j}$的方向，所以这个向量是$10\mathbf{j}$。向量$5\mathbf{i} + 5\mathbf{j}$指向$45^\circ$方向，模是$\sqrt{50} \approx 7.07$，不是$10$。
:::
:::

所以$\begin{pmatrix} -3 \\ 4 \end{pmatrix} = -3\mathbf{i} + 4\mathbf{j}$，与它同方向的单位向量是$\dfrac15(-3\mathbf{i} + 4\mathbf{j}) = -0.6\,\mathbf{i} + 0.8\,\mathbf{j}$。检验：$0.36 + 0.64 = 1$。

::: application 力的合成
两根绳子拉着一个箱子在光滑的地面上移动，拉力分别是$\mathbf{F}_1 = (3\mathbf{i} + 2\mathbf{j})$ N和$\mathbf{F}_2 = (-5\mathbf{i} + 4\mathbf{j})$ N。箱子的运动就像只受一个合力的作用

$$
\mathbf{F}_1 + \mathbf{F}_2 = (-2\mathbf{i} + 6\mathbf{j}) \text{ N},
$$

合力的大小是$\sqrt{4 + 36} = \sqrt{40} \approx 6.32$ N，与$\mathbf{i}$方向成$180^\circ - \tan^{-1}3 \approx 108.4^\circ$角。注意$6.32$ N比$|\mathbf{F}_1| + |\mathbf{F}_2| \approx 3.61 + 6.40 = 10.01$ N小得多：部分互相抵消的力，大小不能简单相加。工程师和物理学家时时都在这样合成力、速度和加速度（[[mechanics/forces-and-newtons-laws]]）。
:::

## 位置向量

::: definition 位置向量 {#def-position}
取定原点$O$，点$A$的**位置向量**是$\mathbf{a} = \overrightarrow{OA}$。点$A(x, y)$的位置向量是$\begin{pmatrix} x \\ y \end{pmatrix} = x\mathbf{i} + y\mathbf{j}$。
:::

::: theorem 两点之间的向量 {#thm-ab}
如果$A$和$B$的位置向量分别是$\mathbf{a}$和$\mathbf{b}$，那么

$$
\overrightarrow{AB} = \mathbf{b} - \mathbf{a}.
$$ {#eq-ab}

$A$与$B$之间的距离是$|\mathbf{b} - \mathbf{a}|$。
:::

::: proof
经过原点从$A$走到$B$：$\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}$（三角形法则）。距离$AB$就是这个向量的模。
:::

::: example 由坐标求向量 {#ex-ab}
$A$是点$(2, 5)$，$B$是点$(7, -7)$。求$\overrightarrow{AB}$、距离$AB$以及与$\overrightarrow{AB}$同方向的单位向量。
::: solution
$$
\overrightarrow{AB} = \mathbf{b} - \mathbf{a} = \begin{pmatrix} 7 \\ -7 \end{pmatrix} - \begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 5 \\ -12 \end{pmatrix}.
$$

$AB = \sqrt{5^2 + (-12)^2} = \sqrt{169} = 13$。单位向量是$\dfrac{1}{13}\begin{pmatrix} 5 \\ -12 \end{pmatrix} = \begin{pmatrix} 5/13 \\ -12/13 \end{pmatrix}$。
:::
:::

::: warning 终点减起点
$\overrightarrow{AB}$是“终点减起点”：$\mathbf{b} - \mathbf{a}$，而不是$\mathbf{a} - \mathbf{b}$。顺序弄错就得到$\overrightarrow{BA}$，即同一个箭头反过来指。它的长度对，方向却相反，后面的每一步都会因此出错。
:::

::: example 平行四边形的第四个顶点 {#ex-fourth}
$A(1, 2)$、$B(6, 3)$和$C(8, 7)$是平行四边形$ABCD$的三个顶点。求$D$的坐标。
::: solution
在平行四边形$ABCD$中，$\overrightarrow{AD} = \overrightarrow{BC}$（对边平行且相等，并且绕行方向相同）。而

$$
\overrightarrow{BC} = \begin{pmatrix} 8 - 6 \\ 7 - 3 \end{pmatrix} = \begin{pmatrix} 2 \\ 4 \end{pmatrix},
$$

所以$\mathbf{d} = \mathbf{a} + \overrightarrow{AD} = \begin{pmatrix} 1 \\ 2 \end{pmatrix} + \begin{pmatrix} 2 \\ 4 \end{pmatrix} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$。第四个顶点是$D(3, 6)$。检验：$\overrightarrow{DC} = \begin{pmatrix} 5 \\ 1 \end{pmatrix} = \overrightarrow{AB}$。
:::
:::

::: history
**向量**（vector）一词来自拉丁语，意思是“运载者”，19世纪40年代由哈密顿（William Rowan Hamilton）在研究四元数时引入数学。格拉斯曼（Hermann Grassmann）在$1844$年发展了一套有向量的一般代数。这两种理论都很难读，物理学家觉得它们远远超出了自己的需要。19世纪80年代，美国的吉布斯（Josiah Willard Gibbs）和英国的亥维赛（Oliver Heaviside）各自独立地把它们精简成今天物理中使用的向量代数；威尔逊（Edwin Bidwell Wilson）根据吉布斯的讲义写成的教科书《向量分析》（*Vector Analysis*，$1901$年）使它成为标准。
:::

## 后续内容

向量把几何变成代数。在[[similarity-circles-vectors/vector-geometry]]中，你将用它们证明直线平行和点共线；[[similarity-circles-vectors/vectors-in-3d]]增加第三个分量和单位向量$\mathbf{k}$。在力学中，位移、速度、加速度和力都是向量（[[mechanics/kinematics]]）；到了大学，向量成为线性代数的基础，在那里一个“向量”可以有成百上千个分量——一幅图像的像素，或者一家商店里所有商品的价格。

::: summary
- **向量**既有大小又有方向；**数量**只有大小。相等的向量长度相等、方向相同，无论画在哪里。
- 列向量：加法、减法和数乘都逐个分量进行；$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$。
- 当$\mathbf{b} = k\mathbf{a}$时，$\mathbf{a}$和$\mathbf{b}$**平行**；$k$为负数表示方向相反。
- 模：$\left|\begin{pmatrix} x \\ y \end{pmatrix}\right| = \sqrt{x^2 + y^2}$，并且$|k\mathbf{a}| = |k|\,|\mathbf{a}|$。
- 方向：画草图用$\tan$，并检查象限。
- $\mathbf{i}$和$\mathbf{j}$是沿坐标轴的单位向量：$\begin{pmatrix} x \\ y \end{pmatrix} = x\mathbf{i} + y\mathbf{j}$。
- 位置向量：$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$，终点减起点。
:::

## 习题

::: exercise 合向量 {level=1 check="5"}
$\mathbf{a} = \begin{pmatrix} 4 \\ 1 \end{pmatrix}$，$\mathbf{b} = \begin{pmatrix} -1 \\ 3 \end{pmatrix}$。求$\mathbf{a} + \mathbf{b}$及其模。
::: solution
$\mathbf{a} + \mathbf{b} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$，模是$\sqrt{3^2 + 4^2} = \sqrt{25} = 5$。
:::
:::

::: exercise 线性运算 {level=1}
$\mathbf{a} = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$，$\mathbf{b} = \begin{pmatrix} 5 \\ 2 \end{pmatrix}$。求$3\mathbf{a} - \mathbf{b}$，分别写成列向量和用$\mathbf{i}$、$\mathbf{j}$表示的形式。
::: solution
$3\mathbf{a} - \mathbf{b} = \begin{pmatrix} 6 \\ -3 \end{pmatrix} - \begin{pmatrix} 5 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ -5 \end{pmatrix} = \mathbf{i} - 5\mathbf{j}$。
:::
:::

::: exercise 求模 {level=1 check="25"}
求$-7\mathbf{i} + 24\mathbf{j}$的模。
::: solution
$\sqrt{(-7)^2 + 24^2} = \sqrt{49 + 576} = \sqrt{625} = 25$。
:::
:::

::: exercise 使向量平行 {level=2 check="4"}
向量$\begin{pmatrix} k \\ 6 \end{pmatrix}$与$\begin{pmatrix} 2 \\ 3 \end{pmatrix}$平行。求$k$。
::: solution
第二个分量乘了$\dfrac63 = 2$，所以第一个分量也要乘$2$：$k = 2 \times 2 = 4$。
:::
:::

::: exercise 求方向 {level=2 check="68.2"}
求向量$2\mathbf{i} - 5\mathbf{j}$与$x$轴所成的锐角，以度为单位，精确到$1$位小数。
::: solution
这个箭头向右$2$、向下$5$。它与$x$轴所成的角$\theta$满足$\tan\theta = \dfrac52$，所以$\theta = \tan^{-1}(2.5) = 68.198\ldots^\circ \approx 68.2^\circ$（在$x$轴下方）。
:::
:::

::: exercise 求未知分量 {level=2 check="5"}
点$A(1, 2)$和$B(1 + p, 14)$相距$13$个单位，并且$p > 0$。求$p$。
::: solution
$\overrightarrow{AB} = \begin{pmatrix} p \\ 12 \end{pmatrix}$，所以$p^2 + 12^2 = 13^2$，得$p^2 = 169 - 144 = 25$，$p = 5$（因为$p > 0$）。
:::
:::

::: exercise 船与水流 {level=2 check="2.5"}
一条船相对于水的速度是$(8\mathbf{i} + 6\mathbf{j})$ km/h，水流的速度是$(-2\mathbf{i} + 2\mathbf{j})$ km/h。船的实际速度是这两者之和。船行驶$25$ km需要多少小时？
::: solution
实际速度：$(8 - 2)\mathbf{i} + (6 + 2)\mathbf{j} = 6\mathbf{i} + 8\mathbf{j}$ km/h。它的速率是$\sqrt{36 + 64} = 10$ km/h，所以$25$ km需要$\dfrac{25}{10} = 2.5$小时。
:::
:::

::: exercise 按方向行走 {level=2 check="-38.3"}
一个人沿与$x$轴正方向成$140^\circ$角（按逆时针方向量）的方向走了$50$ m。求她的位移的$x$分量，精确到$1$位小数。
::: solution
这个方向在$x$轴**负**方向上方$40^\circ$（$180^\circ - 140^\circ = 40^\circ$），所以$x$分量是负的：$-50\cos 40^\circ = -38.302\ldots \approx -38.3$ m。（$y$分量是$50\sin 40^\circ \approx 32.1$ m。）用[[#eq-polar]]，它就是$50\cos 140^\circ$，计算器给出的也是$-38.3$。
:::
:::

::: exercise 力的平衡 {level=3 check="sqrt(29)"}
三个力作用在一个质点上：$\mathbf{F}_1 = (3\mathbf{i} - 2\mathbf{j})$ N，$\mathbf{F}_2 = (-5\mathbf{i} + 7\mathbf{j})$ N和$\mathbf{F}_3$。质点处于平衡状态，即三个力的合力是$\mathbf{0}$。求$\mathbf{F}_3$及其大小（单位为牛顿，求准确值）。
::: hint
$\mathbf{F}_1 + \mathbf{F}_2 + \mathbf{F}_3 = \mathbf{0}$，所以$\mathbf{F}_3 = -(\mathbf{F}_1 + \mathbf{F}_2)$。
:::
::: solution
$\mathbf{F}_1 + \mathbf{F}_2 = -2\mathbf{i} + 5\mathbf{j}$，所以$\mathbf{F}_3 = (2\mathbf{i} - 5\mathbf{j})$ N，大小是$\sqrt{4 + 25} = \sqrt{29} \approx 5.39$ N。
:::
:::

::: exercise 三角不等式 {level=3}
解释为什么对所有向量$\mathbf{a}$和$\mathbf{b}$，$|\mathbf{a} + \mathbf{b}| \le |\mathbf{a}| + |\mathbf{b}|$，并说明什么时候两边相等。
::: hint
先画$\mathbf{a}$，再从$\mathbf{a}$的终点画$\mathbf{b}$。三个箭头构成什么图形？
:::
::: solution
画$\overrightarrow{PQ} = \mathbf{a}$和$\overrightarrow{QR} = \mathbf{b}$；则$\overrightarrow{PR} = \mathbf{a} + \mathbf{b}$（三角形法则）。如果$P$、$Q$、$R$不在一条直线上，它们构成一个三角形，而三角形的任意一边都小于另外两边之和（两点之间线段最短），所以$PR < PQ + QR$，即$|\mathbf{a} + \mathbf{b}| < |\mathbf{a}| + |\mathbf{b}|$。

如果它们在一条直线上，或者$Q$在$P$和$R$之间——这时$PR = PQ + QR$，两边相等——或者$Q$不在它们之间，这时$PR$是$PQ$与$QR$之差，小于它们的和。所以这个不等式总成立，当且仅当$\mathbf{a}$和$\mathbf{b}$方向相同（或其中一个是$\mathbf{0}$）时等号成立。
:::
:::
