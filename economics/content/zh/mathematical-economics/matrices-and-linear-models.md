一个经济有两个部门：钢铁与电力。每单位钢铁使用0.2单位钢铁和0.4单位电力作为中间投入；每单位电力使用0.3单位钢铁和0.1单位电力。最终需求为60单位钢铁和80单位电力。为了使这些最终需求可行，每个部门总共——中间品加最终需求——必须生产多少？

这个问题是一个含两个未知数的二元线性方程组。**瓦西里·里昂惕夫（Wassily Leontief）**用这种方式，在一张**投入–产出表**中组织了整个经济，而同样的线性代数——矩阵、逆矩阵、行列式、克莱姆法则——可以求解经济学中的每一个线性模型：多市场均衡、多部门的凯恩斯乘数、对非线性系统的一阶近似。本章按经济学家使用它们的方式发展这些工具。完整证明在[数学图谱线性代数课程](/a/maths/course.php?c=linear-algebra&lang=zh)中；我们引用它们并进行计算。

## 线性方程组

含$n$个未知数的**线性方程**为$a_1 x_1 + \cdots + a_n x_n = b$。由$m$个这样的方程组成的**方程组**可以写成

$$
A \mathbf{x} = \mathbf{b},
$$ {#eq-system}

其中$A$是$m \times n$的系数矩阵，$\mathbf{x} \in \R^n$是未知数列向量，$\mathbf{b} \in \R^m$是常数列向量。两个出清的市场、两个满足最终需求的部门、两条国民核算恒等式——每一个都是[[#eq-system]]的一个特例。

::: definition 矩阵运算 {#def-matrix}
$m \times n$**矩阵**是一个有$m$行、$n$列的实数矩形阵列。形状相同的矩阵按元素相加；数乘把每个元素都乘以该数。当$A$的列数等于$B$的行数时，**乘积**$AB$有定义，且$(AB)_{ik} = \sum_j A_{ij} B_{jk}$。**转置**$A\T$交换行与列。$n \times n$**单位矩阵**$I$在对角线上为1、其余为0，只要乘积有意义，就有$AI = IA = A$。
:::

矩阵乘法满足结合律但不满足交换律：$AB$与$BA$甚至不一定都有定义，即使都有定义也不一定相等。在投入–产出模型中，这一事实有实际内容：投入需求矩阵$A$与价格对角矩阵不可交换，因为一个部门的价格变化就是另一个部门的投入成本变化。

求解[[#eq-system]]的初等方法是**行化简**（高斯消元法）：用各行的线性组合替换各行，直到方程组成为三角形，然后回代。使用精确分数的算法见[数学图谱](/a/maths/lesson.php?c=linear-algebra&l=linear-systems&lang=zh)。方程组有唯一解、无穷多解或无解，取决于行化简后的形式是在每个变量列都有主元且右端相容，还是有自由变量，抑或有不相容的行$(0\ \cdots\ 0 \mid c)$（$c \neq 0$）。

::: example 两个市场 {#ex-two-markets}
商品1的需求为$q_1 = 12 - 2 p_1 + p_2$，商品2的需求为$q_2 = 8 + p_1 - p_2$；两种商品是替代品。供给为$q_1 = p_1$与$q_2 = 2 p_2$。求均衡价格。
::: solution
市场出清给出
$$
12 - 2p_1 + p_2 = p_1, \qquad 8 + p_1 - p_2 = 2p_2,
$$
整理为
$$
3p_1 - p_2 = 12, \qquad -p_1 + 3p_2 = 8.
$$
写成矩阵形式，
$$
\begin{pmatrix} 3 & -1 \\ -1 & 3 \end{pmatrix} \begin{pmatrix} p_1 \\ p_2 \end{pmatrix} = \begin{pmatrix} 12 \\ 8 \end{pmatrix}.
$$
行化简：把第1行的三分之一加到第2行，得到$\bigl(3,\ -1 \mid 12\bigr)$与$\bigl(0,\ 8/3 \mid 12\bigr)$，故$p_2 = 12 \cdot 3/8 = 4.5$，$p_1 = (12 + 4.5)/3 = 5.5$。于是$q_1 = 5.5$，$q_2 = 9$。需求中非对角线上的$+1$与$+1$是交叉价格效应：$p_2$上升会提高对商品1的需求，所以两个市场必须一起求解。
:::
:::

::: widget rowreduce
matrix: 3,-1,12; -1,3,8
augmented: true
caption: [[#ex-two-markets]]中两市场方程组的行化简。逐步执行初等运算，直到出现简化行阶梯形$\bigl(I \mid \mathbf{p}^*\bigr)$；最后一列就是均衡，$p_1 = 11/2$，$p_2 = 9/2$。
:::

## 逆矩阵、行列式与克莱姆法则

当$A$为方阵时，[[#eq-system]]对每个$\mathbf{b}$都有唯一解，当且仅当$A$**可逆**：存在$A^{-1}$使$A A^{-1} = A^{-1} A = I$，此时$\mathbf{x} = A^{-1} \mathbf{b}$。可逆等价于$\det A \neq 0$，等价于满秩，也等价于齐次方程组$A\mathbf{x} = \mathbf{0}$只有平凡解。这些等价关系的证明见[数学图谱](/a/maths/lesson.php?c=linear-algebra&l=determinants&lang=zh)。

对于$2 \times 2$矩阵，公式短到可以手算：

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad-bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}, \qquad \det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad-bc.
$$ {#eq-inv2}

::: definition 行列式（$2\times 2$与$3\times 3$） {#def-det}
$2 \times 2$矩阵的**行列式**是[[#eq-inv2]]中的$ad-bc$。对于$3 \times 3$矩阵，它是代数余子式展开

$$
\det A = a_{11}(a_{22}a_{33}-a_{23}a_{32}) - a_{12}(a_{21}a_{33}-a_{23}a_{31}) + a_{13}(a_{21}a_{32}-a_{22}a_{31}).
$$

一般而言，$\det A$是关于各列的唯一的交错多重线性函数，满足$\det I = 1$；交换两列时它变号，并且$\det(AB) = \det A \cdot \det B$。
:::

**克莱姆法则**把每个未知数表示为行列式之比：$x_j = \det A_j / \det A$，其中$A_j$是把$A$的第$j$列换成$\mathbf{b}$后得到的矩阵。对于大型方程组它是一个糟糕的算法（行化简更省事），但它是看清一个外生变量如何传导到一个内生变量的好工具：这种依赖关系是参数的两个多项式之比。

::: example 两个市场中的克莱姆法则 {#ex-cramer}
把克莱姆法则用于[[#ex-two-markets]]。
::: solution
$\det A = 9 - 1 = 8$。把第一列换成$(12,8)\T$得到$\det A_1 = 12\cdot 3 - (-1)\cdot 8 = 36+8 = 44$，故$p_1 = 44/8 = 5.5$。把第二列换掉得到$\det A_2 = 3\cdot 8 - 12\cdot(-1) = 24+12 = 36$，故$p_2 = 36/8 = 4.5$。数字与之前相同；克莱姆法则的意义在于公式$p_1 = \det A_1 / \det A$是需求截距的函数，可以直接求导。
:::
:::

::: warning 在经济学意义上，可逆性并非一般情形
随机选取的方阵几乎必然可逆，但经济学中出现的矩阵常常因构造而奇异：瓦尔拉斯超额需求方程组满足瓦尔拉斯法则，所以$n$个市场出清方程是线性相关的，必须去掉一个市场并把一个价格标准化。永远不要先求逆、后提问；检查秩，并检查模型是缺了一个方程还是缺了一个标准化。
:::

## 里昂惕夫投入–产出模型

把一个经济分为$n$个部门。设$a_{ij}$是生产一单位商品$j$所需作为中间投入的商品$i$的数量，记$A = (a_{ij})$为**技术矩阵**。设$\mathbf{x}$是总产出向量，$\mathbf{d}$是**最终需求**（消费、投资、政府购买、净出口）向量。于是会计核算表明，总产出等于中间品加最终需求：

$$
\mathbf{x} = A \mathbf{x} + \mathbf{d},
$$ {#eq-leontief}

即$(I - A)\mathbf{x} = \mathbf{d}$。如果$I - A$可逆，则$\mathbf{x} = (I-A)^{-1} \mathbf{d}$。矩阵$(I-A)^{-1}$是**里昂惕夫逆矩阵**。它的$(i,j)$元素是为了多提供一单位部门$j$的最终需求，部门$i$直接与间接所需增加的总产出。

::: proposition 霍金斯-西蒙条件（$2 \times 2$） {#prop-hawkins-simon}
设$A$是$2 \times 2$非负矩阵。那么$I-A$有非负逆矩阵，当且仅当$1 - a_{11} > 0$且$\det(I-A) > 0$。在此情形下，对每个$\mathbf{d} \ge \mathbf{0}$，存在唯一满足[[#eq-leontief]]的$\mathbf{x} \ge \mathbf{0}$。
:::
::: proof
写出$I-A = \begin{pmatrix} 1-a_{11} & -a_{12} \\ -a_{21} & 1-a_{22} \end{pmatrix}$。由[[#eq-inv2]]，逆矩阵为$1/\Delta$乘以$\begin{pmatrix} 1-a_{22} & a_{12} \\ a_{21} & 1-a_{11} \end{pmatrix}$，其中$\Delta = \det(I-A)$。逆矩阵非负要求$\Delta > 0$以及$1-a_{11} > 0$、$1-a_{22} > 0$；但$1-a_{22} = \bigl(\Delta + a_{12}a_{21}\bigr)/(1-a_{11})$，所以$1-a_{22} > 0$由所述的两个不等式推出。于是只要$\mathbf{d} \ge \mathbf{0}$，就有$\mathbf{x} = (I-A)^{-1}\mathbf{d} \ge \mathbf{0}$。反之，如果$(I-A)^{-1} \ge 0$，取$\mathbf{d} = \mathbf{e}_1$与$\mathbf{e}_2$可知逆矩阵的两列都非负，这迫使同样的符号条件成立。
:::

经济含义是：每个部门生产的自身产品必须多于它所使用的（$a_{ii} < 1$），而且两个部门合在一起不能在中间需求的循环中吞没整个经济（$\det(I-A) > 0$）。对于$n > 2$，霍金斯-西蒙条件是$I-A$的所有顺序主子式都为正；见Takayama，*Mathematical Economics*（1985），或[数学图谱](/a/maths/lesson.php?c=linear-algebra&l=eigenvalues&lang=zh)中关于佩龙-弗罗贝尼乌斯的讨论。

::: example 一个两部门经济 {#ex-leontief}
设$A = \begin{pmatrix} 0.2 & 0.3 \\ 0.4 & 0.1 \end{pmatrix}$，$\mathbf{d} = \begin{pmatrix} 60 \\ 80 \end{pmatrix}$。计算里昂惕夫逆矩阵与总产出向量。
::: solution
$I-A = \begin{pmatrix} 0.8 & -0.3 \\ -0.4 & 0.9 \end{pmatrix}$，行列式为$0.72 - 0.12 = 0.6$。霍金斯-西蒙条件成立：$0.8 > 0$且$0.6 > 0$。于是

$$
(I-A)^{-1} = \frac{1}{0.6} \begin{pmatrix} 0.9 & 0.3 \\ 0.4 & 0.8 \end{pmatrix} = \begin{pmatrix} 1.5 & 0.5 \\ 2/3 & 4/3 \end{pmatrix}.
$$

总产出为$\mathbf{x} = (I-A)^{-1}\mathbf{d} = \begin{pmatrix} 1.5\cdot 60 + 0.5\cdot 80 \\ (2/3)\cdot 60 + (4/3)\cdot 80 \end{pmatrix} = \begin{pmatrix} 130 \\ 440/3 \end{pmatrix} \approx \begin{pmatrix} 130 \\ 146.67 \end{pmatrix}$。为了向最终需求提供60单位钢铁，经济必须生产130单位，因为钢铁与电力都要消耗钢铁；多出的70是中间品。$(1,2)$元素$0.5$表明，电力最终需求每增加一单位，直接与间接地需要半单位钢铁。
:::
:::

::: widget rowreduce
matrix: 0.8,-0.3,1,0; -0.4,0.9,0,1
augmented: 2
caption: 通过对$\bigl(I-A \mid I\bigr)$作行化简，求[[#ex-leontief]]中$I-A$的逆。右侧的$2\times 2$块变为$(I-A)^{-1} = \bigl(\begin{smallmatrix} 3/2 & 1/2 \\ 2/3 & 4/3 \end{smallmatrix}\bigr)$。分隔线位于第2列之后。
:::

里昂惕夫最初的表格（关于1919年、1929年和1939年的美国，1941年以《美国经济结构》（*The Structure of American Economy*）为题出版）规模约为$40 \times 40$。现代国家投入产出表多达数十乃至数百个部门；世界投入产出数据库覆盖40多个国家。算术是一样的。模型遗漏的是替代：$A$是固定的，所以对一个部门的冲击无法通过改变投入组合来吸收。要处理替代，需要[[mathematical-economics/functions-of-several-variables]]中的生产函数和[[mathematical-economics/constrained-optimisation]]中的成本最小化。

::: quiz
在一个有生产能力的两部门里昂惕夫经济中，部门2最终需求的增加
- [ ] 只提高部门2的总产出
- [x] 一般会提高两个部门的总产出
- [ ] 降低部门1的总产出，因为资源发生转移
- [ ] 如果$a_{12} = 0$且$a_{21} = 0$，则对部门1的总产出没有影响
::: solution
$(I-A)^{-1}$是非负的，只要$A$在部门之间有任何间接联系，它的两个非对角元素就都为正。即使$a_{12} = 0$，经由其他系数的链条也可能使逆矩阵的$(1,2)$元素为正。只有当部门之间完全不相连时（$A$为分块对角矩阵，部门1为一个$1\times 1$块），对2的额外需求才会使$x_1$不变。因此最后一个选项在特殊情形下是正确的，但一般的答案是两个产出都上升。
:::
:::

## 二次型

$\R^n$上的**二次型**是函数$Q(\mathbf{x}) = \mathbf{x}\T H \mathbf{x}$，其中$H$为对称矩阵。多元函数$f$的二阶泰勒展开为$f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \nabla f(\mathbf{a})\cdot\mathbf{h} + \tfrac12 \mathbf{h}\T Hf(\mathbf{a})\, \mathbf{h}$，因此黑塞二次型决定一个临界点是极大值点、极小值点还是鞍点。这一分类是接下来两章的内容；它所需要的线性代数在这里。

::: definition 定矩阵 {#def-definite}
如果对每个$\mathbf{x} \neq \mathbf{0}$都有$\mathbf{x}\T H \mathbf{x} > 0$，则称对称$n \times n$矩阵$H$为**正定**；如果对每个$\mathbf{x}$都有$\mathbf{x}\T H \mathbf{x} \ge 0$，则称其为**半正定**；把不等号反过来，则分别为**负定**或**半负定**。如果$Q$既取正值又取负值，则称$H$为**不定**。
:::

::: proposition 顺序主子式检验（$2 \times 2$） {#prop-leading-minors}
设$H = \begin{pmatrix} h_{11} & h_{12} \\ h_{12} & h_{22} \end{pmatrix}$对称。那么$H$正定当且仅当$h_{11} > 0$且$\det H > 0$；负定当且仅当$h_{11} < 0$且$\det H > 0$。如果$\det H < 0$，则$H$不定。
:::
::: proof
$Q(x,y) = h_{11} x^2 + 2 h_{12} xy + h_{22} y^2$。如果$h_{11} \neq 0$，配方得：$Q = h_{11} \bigl(x + (h_{12}/h_{11}) y\bigr)^2 + \bigl((\det H)/h_{11}\bigr) y^2$。两个系数对所有$(x,y) \neq \mathbf{0}$都为正，恰好当$h_{11} > 0$且$\det H > 0$；两者都为负，当$h_{11} < 0$且$\det H > 0$。如果$\det H < 0$，两个系数符号相反，所以$Q$取两种符号。（如果$h_{11} = 0$且$\det H > 0$，则$-h_{12}^2 > 0$，这不可能，所以这种情形不会出现。）
:::

这一检验是**西尔维斯特判据**在$n = 2$时的情形：$H$正定当且仅当每个顺序主子式都为正；负定当且仅当顺序主子式从$h_{11} < 0$开始正负交替。等价地，$H$正定当且仅当每个特征值都为正（[谱定理](/a/maths/lesson.php?c=linear-algebra&l=spectral-theorem&lang=zh)）。对于利润函数的黑塞矩阵，我们要的是**负**定——一座山丘，而不是一只碗。

::: example 利润函数的黑塞矩阵 {#ex-hessian-sign}
设$\pi(q_1, q_2) = 12 q_1 + 8 q_2 - q_1^2 - q_1 q_2 - q_2^2$。$\pi$的黑塞矩阵是常数矩阵。临界点是极大值点吗？
::: solution
$\pi_{q_1} = 12 - 2q_1 - q_2$，$\pi_{q_2} = 8 - q_1 - 2q_2$。黑塞矩阵为$H = \begin{pmatrix} -2 & -1 \\ -1 & -2 \end{pmatrix}$。于是$h_{11} = -2 < 0$且$\det H = 4-1 = 3 > 0$，所以$H$负定，临界点是严格局部极大值点。求解一阶条件$2q_1 + q_2 = 12$与$q_1 + 2q_2 = 8$，用与[[#ex-two-markets]]相同的代数（只是右端不同）得$q_1 = 16/3$，$q_2 = 4/3$。
:::
:::

国民核算恒等式也是一个线性方程组，只不过非常简单。在封闭经济中，$Y = C + I + G$与$C = c Y$整理为$(1-c)Y - I = G$，如果$I$和$G$给定，这就是一个含一个未知数的方程。增加第二个部门、或政府预算$T = \tau Y$、或进口方程$M = m Y$，会扩大$A$但不改变方法：把各恒等式叠放起来，求逆，然后把乘数读作$A^{-1}$的元素。凯恩斯乘数$1/(1-c)$是里昂惕夫逆矩阵的$1 \times 1$情形。

## 由此通向何处

线性方程组是二次优化问题的一阶条件，也是非线性问题的一阶近似。里昂惕夫逆矩阵是一个乘数：它逐个部门地把最终需求冲击转换为总产出冲击，同样的逆矩阵也出现在含中间品的凯恩斯交叉图中。二次型对[[mathematical-economics/unconstrained-optimisation]]中的临界点以及[[mathematical-economics/constrained-optimisation]]中的加边黑塞矩阵进行分类。特征值在这里我们只当作一种检验来使用，它们将在[[mathematical-economics/difference-and-differential-equations]]中作为增长率与稳定性条件再次出现。

::: history
**1750年，加布里埃尔·克莱姆（Gabriel Cramer）。**《代数曲线分析引论》（*Introduction à l'analyse des lignes courbes*）陈述了求解$n$个线性方程、如今以他命名的行列式法则；莱布尼茨（Leibniz）早在1693年与洛必达（l'Hôpital）的通信中就已得到$3 \times 3$情形。

**1936–1941年，瓦西里·里昂惕夫（Wassily Leontief）。**里昂惕夫关于美国经济的投入–产出表汇集于《美国经济结构，1919–1929》（*The Structure of American Economy, 1919–1929*，1941），把一个线性方程组变成了对生产的经验描述。他因这项工作获得1973年诺贝尔经济学奖。

**1949年，戴维·霍金斯（David Hawkins）与赫伯特·西蒙（Herbert Simon）。**他们发表在《计量经济学》（*Econometrica*）上的论文给出了$I-A$具有非负里昂惕夫逆矩阵的充分必要条件——即[[#prop-hawkins-simon]]中的生产性经济检验。
:::

::: summary
- 线性模型是$A\mathbf{x} = \mathbf{b}$。它用行化简求解；当$A$为可逆方阵时，用$\mathbf{x} = A^{-1}\mathbf{b}$或克莱姆法则求解。
- $2 \times 2$矩阵的逆与行列式就是[[#eq-inv2]]中的公式。当$\det A = 0$时可逆性不成立，在经济模型中这常常表明缺少一个标准化。
- **里昂惕夫**方程组为$(I-A)\mathbf{x} = \mathbf{d}$。如果霍金斯-西蒙条件成立，$(I-A)^{-1} \ge 0$把最终需求转换为直接与间接所需的总产出。
- 当所有顺序主子式都为正（西尔维斯特）或所有特征值都为正时，对称矩阵是**正定**的。负定的黑塞矩阵刻画局部极大值。
:::

## 习题

::: exercise 一个$2 \times 2$逆矩阵 {level=1}
求$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$的逆矩阵，并用它求解$A\mathbf{x} = \begin{pmatrix} 2 \\ 8 \end{pmatrix}$。
::: solution
$\det A = 12-2 = 10$，故$A^{-1} = \tfrac{1}{10}\begin{pmatrix} 3 & -1 \\ -2 & 4 \end{pmatrix}$。于是$\mathbf{x} = A^{-1}\begin{pmatrix} 2 \\ 8 \end{pmatrix} = \tfrac{1}{10}\begin{pmatrix} 6-8 \\ -4+32 \end{pmatrix} = \begin{pmatrix} -0.2 \\ 2.8 \end{pmatrix}$。
:::
:::

::: exercise 行化简 {level=1}
用行化简求解$2x + y = 5$，$x - 3y = -1$。
::: solution
增广矩阵为$\bigl(\begin{smallmatrix} 2 & 1 & 5 \\ 1 & -3 & -1 \end{smallmatrix}\bigr)$。交换两行，然后从第2行减去新第1行的两倍：$\bigl(\begin{smallmatrix} 1 & -3 & -1 \\ 0 & 7 & 7 \end{smallmatrix}\bigr)$。所以$y = 1$，$x - 3 = -1$，$x = 2$。
:::
:::

::: exercise 克莱姆法则 {level=1 check="3"}
用克莱姆法则求$2x + y = 8$，$x + 2y = 7$中的$x$。（输入$x$的值。）
::: solution
$\det A = 4 - 1 = 3$。把第一列换成$(8,7)\T$得到$\det A_1 = 8\cdot 2 - 1\cdot 7 = 16 - 7 = 9$，故$x = 9/3 = 3$。于是$y = 2$。
:::
:::

::: exercise 一个里昂惕夫计算 {level=2}
设$A = \begin{pmatrix} 0.1 & 0.5 \\ 0.3 & 0.2 \end{pmatrix}$，$\mathbf{d} = \begin{pmatrix} 40 \\ 50 \end{pmatrix}$。验证霍金斯-西蒙条件，计算$(I-A)^{-1}$，并求$\mathbf{x}$。
::: solution
$I-A = \begin{pmatrix} 0.9 & -0.5 \\ -0.3 & 0.8 \end{pmatrix}$。于是$1-a_{11} = 0.9 > 0$且$\det(I-A) = 0.72 - 0.15 = 0.57 > 0$，所以霍金斯-西蒙条件成立。逆矩阵为$\tfrac{1}{0.57}\begin{pmatrix} 0.8 & 0.5 \\ 0.3 & 0.9 \end{pmatrix} = \begin{pmatrix} 80/57 & 50/57 \\ 10/19 & 30/19 \end{pmatrix} \approx \begin{pmatrix} 1.404 & 0.877 \\ 0.526 & 1.579 \end{pmatrix}$。于是$x_1 = (80\cdot 40 + 50\cdot 50)/57 = (3200+2500)/57 = 5700/57 = 100$，$x_2 = (0.3\cdot 40 + 0.9\cdot 50)/0.57 = (12+45)/0.57 = 57/0.57 = 100$。总产出为$(100, 100)$。
:::
:::

::: exercise 一个乘数 {level=2}
在[[#ex-leontief]]中，电力最终需求增加6单位，钢铁需求不变。两个总产出各增加多少？你用到了里昂惕夫逆矩阵的哪个元素？
::: solution
$\Delta \mathbf{x} = (I-A)^{-1} \begin{pmatrix} 0 \\ 6 \end{pmatrix} = 6 \times$（逆矩阵的第二列）$= 6 \begin{pmatrix} 0.5 \\ 4/3 \end{pmatrix} = \begin{pmatrix} 3 \\ 8 \end{pmatrix}$。即使钢铁最终需求没有变化，钢铁产出也增加3：额外的电力使用钢铁，额外的钢铁又使用电力，如此循环。相关元素是$L_{12} = 1/2$与$L_{22} = 4/3$。
:::
:::

::: exercise 对二次型分类 {level=2}
利用[[#prop-leading-minors]]，判断$Q(x,y) = 2x^2 - 4xy + 3y^2$是正定、负定还是不定。
::: solution
$H = \begin{pmatrix} 2 & -2 \\ -2 & 3 \end{pmatrix}$。于是$h_{11} = 2 > 0$且$\det H = 6-4 = 2 > 0$，所以$Q$正定。配方：$Q = 2\bigl(x-y\bigr)^2 + y^2$，它显然非负，且只在原点处为零。
:::
:::

::: exercise 一个不定的黑塞矩阵 {level=3}
一家生产两种产品的企业有$\pi(q_1,q_2) = 10q_1 + 10q_2 - q_1^2 + 4 q_1 q_2 - q_2^2$。计算黑塞矩阵，对其分类，并求临界点。这一分类关于该点说明了什么？
::: hint
计算四个二阶偏导数；检验方法是[[#prop-leading-minors]]。
:::
::: solution
$\pi_{q_1} = 10 - 2q_1 + 4q_2$，$\pi_{q_2} = 10 + 4q_1 - 2q_2$。黑塞矩阵为$H = \begin{pmatrix} -2 & 4 \\ 4 & -2 \end{pmatrix}$。于是$h_{11} = -2 < 0$，但$\det H = 4 - 16 = -12 < 0$，所以$H$不定：临界点是鞍点。求解一阶条件$-2q_1 + 4q_2 = -10$与$4q_1 - 2q_2 = -10$，即$q_1 - 2q_2 = 5$与$2q_1 - q_2 = -5$。由第一式，$q_1 = 5 + 2q_2$；代入：$10 + 4q_2 - q_2 = -5$，$10 + 3q_2 = -5$，$q_2 = -5$，$q_1 = -5$。两个产出都为负：即使作为形式上的驻点，这个候选点在经济上也是不可接受的，而且由于$H$不定，它无论如何都不会是极大值点。交叉项$+4q_1 q_2$太强了：这两种产品在需求上是如此互补（或在成本上是如此相互竞争），以至于二次型沿$q_1 = q_2$向上弯曲，沿$q_1 = -q_2$向下弯曲。
:::
:::

::: exercise 含劳动的开放里昂惕夫模型 {level=3}
假设除了[[#ex-leontief]]中的中间需求之外，每单位钢铁需要2单位劳动，每单位电力需要1单位劳动。最终需求不变。总共需要多少劳动？把劳动需求写成一个行向量乘以$(I-A)^{-1}\mathbf{d}$。
::: hint
如果$\boldsymbol\ell\T$是直接劳动系数行向量，总劳动为$\boldsymbol\ell\T \mathbf{x} = \boldsymbol\ell\T (I-A)^{-1}\mathbf{d}$。
:::
::: solution
直接劳动为$\boldsymbol\ell\T = (2,\ 1)$，而$\mathbf{x} = \begin{pmatrix} 130 \\ 440/3 \end{pmatrix}$，所以总劳动为$2\cdot 130 + 440/3 = 260 + 146.\overline{6} = 406.\overline{6}$。等价地，**完全劳动需求向量**为$\boldsymbol\ell\T (I-A)^{-1} = (2,\ 1)\begin{pmatrix} 1.5 & 0.5 \\ 2/3 & 4/3 \end{pmatrix} = \bigl(3 + 2/3,\ 1 + 4/3\bigr) = \bigl(11/3,\ 7/3\bigr)$。于是$(11/3)\cdot 60 + (7/3)\cdot 80 = 220 + 560/3 = (660+560)/3 = 1220/3 = 406.\overline{6}$。钢铁最终需求每增加一单位，直接与间接地需要$11/3$单位劳动；电力最终需求每增加一单位，需要$7/3$单位劳动。
:::
:::
