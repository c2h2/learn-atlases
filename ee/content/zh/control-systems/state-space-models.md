传递函数用“输入什么、输出什么”来描述系统。这对设计前面各章的环路已经足够，但它隐藏了工程师常常需要看到的东西：速度环稳定过程中电机绕组中的电流，一个不是输出的电容两端的电压，电感中储存的初始能量，或者某个内部模态根本不受输入影响这一事实。对于多输入多输出的系统——三相逆变器、四旋翼飞行器、多环路电源——它也变得不方便，因为必须保持一个传递函数矩阵的一致性。

**状态空间**描述保留了所有这些信息。它把一个$n$阶系统写成关于$n$个**状态变量**的$n$个一阶微分方程，把状态变量收集成一个向量，写成矩阵形式$\dot x = Ax + Bu$，$y = Cx + Du$。对电路，状态是电容电压和电感电流；对机构，状态是位置和速度。本章说明如何写出本课程贯穿始终的例子的状态模型，如何在状态空间与传递函数之间转换，如何用**矩阵指数**求解状态方程，以及如何检验是否每个状态都能受输入影响（**能控性**）、都能由输出推断（**能观性**）。正是这两个性质使[[control-systems/state-feedback]]中的极点配置和观测器设计成为可能。全章都要用到线性代数；特征值的复习见[数学图谱：特征值](/a/maths/lesson.php?c=linear-algebra&l=eigenvalues)，线性常微分方程组见[数学图谱：线性方程组](/a/maths/lesson.php?c=ode&l=linear-systems)。

## 状态与状态方程

::: definition 状态 {#def-state}
动态系统在时刻$t_0$的**状态**是一组变量$x_1(t_0), \dots, x_n(t_0)$，它们与$t \ge t_0$时的输入$u(t)$一起，决定所有$t \ge t_0$时的输出和状态。这样的$n$的最小值称为系统的**阶数**。
:::

在电路中，自然的状态变量是描述储能且不能跳变的量：电容电压（$\tfrac12Cv^2$）和电感电流（$\tfrac12Li^2$）。知道它们在$t_0$时的值以及$t_0$之后的电源波形，恰好就是求解电路所需的信息，这就是[[circuits-2/laplace-circuit-analysis]]中的初始条件总是电容电压和电感电流的原因。在机构中，状态是位置（弹簧能量）和速度（动能）。

::: definition 线性状态空间模型 {#def-ss}
具有$m$个输入$u$、$p$个输出$y$和$n$个状态$x$的线性时不变系统由

$$
\dot x(t) = Ax(t) + Bu(t), \qquad y(t) = Cx(t) + Du(t)
$$ {#eq-ss}

描述，其中$A$为$n\times n$矩阵（**系统矩阵**），$B$为$n\times m$矩阵，$C$为$p\times n$矩阵，$D$为$p\times m$矩阵。对单输入单输出（SISO）系统，$B$是列向量，$C$是行向量，$D$是标量。
:::

非线性系统$\dot x = f(x, u)$在线性化之后也纳入同一框架：由[[control-systems/modelling-dynamic-systems#thm-linearise]]，$A$和$B$是工作点处的雅可比矩阵$\partial f/\partial x$和$\partial f/\partial u$。

::: example 串联RLC电路 {#ex-rlc-ss}
一个$R = 10\,\Omega$、$L = 1\,\mathrm{mH}$、$C = 10\,\mathrm{\mu F}$的串联RLC电路由电压$u$驱动；输出为电容电压。写出状态空间模型，并求$A$的特征值。
::: solution
取$x_1 = v_C$，$x_2 = i$。电容定律给出$\dot x_1 = i/C$；绕回路的基尔霍夫电压定律给出$L\dot x_2 = u - Ri - v_C$。所以

$$
\dot x = \begin{bmatrix}0 & 1/C\\ -1/L & -R/L\end{bmatrix}x + \begin{bmatrix}0\\ 1/L\end{bmatrix}u = \begin{bmatrix}0 & 10^5\\ -1000 & -10^4\end{bmatrix}x + \begin{bmatrix}0\\ 1000\end{bmatrix}u, \qquad y = \begin{bmatrix}1 & 0\end{bmatrix}x .
$$

特征值是$\det(sI - A) = s^2 + 10^4s + 10^8$的根：$s = -5000 \pm 8660j$，即$\omega_n = 10^4\,\mathrm{rad/s}$，$\zeta = 0.5$，与$1/(LCs^2 + RCs + 1)$的极点相同。该模型还给出了电流$i = x_2$，而从$u$到$v_C$的传递函数并不显示它。
:::
:::

::: example 状态空间中的直流电机 {#ex-motor-ss}
以$v$为输入、$\tau_L$为扰动，以$i$、$\omega$和$\theta$为状态，写出[[control-systems/modelling-dynamic-systems#ex-motor]]中电机的状态模型。
::: solution
由[[control-systems/modelling-dynamic-systems#eq-motor-ode]]，$\dot i = (v - Ri - K\omega)/L$，$\dot\omega = (Ki - b\omega - \tau_L)/J$，$\dot\theta = \omega$：

$$
\frac{\dd}{\dd t}\begin{bmatrix}i\\ \omega\\ \theta\end{bmatrix} = \begin{bmatrix}-R/L & -K/L & 0\\ K/J & -b/J & 0\\ 0 & 1 & 0\end{bmatrix}\begin{bmatrix}i\\ \omega\\ \theta\end{bmatrix} + \begin{bmatrix}1/L & 0\\ 0 & -1/J\\ 0 & 0\end{bmatrix}\begin{bmatrix}v\\ \tau_L\end{bmatrix}.
$$

数值上，左上块为$\begin{bmatrix}-2000 & -50\\ 2500 & -0.5\end{bmatrix}$，$B$的元素为$1/L = 1000$和$-1/J = -5\times10^4$。转速传感器给出$C = [0\ \ 1\ \ 0]$；编码器给出$C = [0\ \ 0\ \ 1]$；同时测量电流则给出第二行$[1\ \ 0\ \ 0]$。两个输入——一个是我们控制的，一个不是——在$B$中并排放置。
:::
:::

[[control-systems/modelling-dynamic-systems#prop-buck]]中的平均化降压变换器已经是状态形式：取$x = [i_L\ \ v_o]\T$，输入为$d$，则$A = \begin{bmatrix}0 & -1/L\\ 1/C & -1/(RC)\end{bmatrix}$，$B = [V_{in}/L\ \ 0]\T$。事实上，状态空间平均法正是为变换器而发明的：每个开关位置下的模型都是线性的，以权重$d$和$1 - d$对两个$A$矩阵取平均就得到平均模型。

::: widget phaseplane
matrix: 0, 1; -1, -1
x: -3, 3
y: -3, 3
caption: 归一化单位下[[#ex-rlc-ss]]中的RLC电路：$x$是电容电压，$y$是乘以$\sqrt{L/C}$的电流，时间以$1/\omega_n$为单位，所以$A = \begin{bmatrix}0 & 1\\ -1 & -2\zeta\end{bmatrix}$。当$-2\zeta = -1$时，每条轨线都螺旋地进入原点：储存的能量在电容与电感之间振荡，同时被电阻耗散。改变右下角的元素：为$0$时（无电阻）轨道闭合；低于$-2$时（$\zeta > 1$）螺线变成结点；为正值时（负电阻，如振荡器中那样）螺线向外增长。
:::

## 从传递函数到状态空间

每个正则有理传递函数都有状态空间模型，而且有无穷多个。有一种标准选择可以直接由系数写出。

::: theorem 能控标准形 {#thm-ccf}
严格正则传递函数

$$
G(s) = \frac{b_{n-1}s^{n-1} + \dots + b_1s + b_0}{s^n + a_{n-1}s^{n-1} + \dots + a_1s + a_0}
$$

由

$$
A = \begin{bmatrix}0 & 1 & 0 & \cdots & 0\\ 0 & 0 & 1 & \cdots & 0\\ \vdots & & & \ddots & \vdots\\ 0 & 0 & 0 & \cdots & 1\\ -a_0 & -a_1 & -a_2 & \cdots & -a_{n-1}\end{bmatrix},\quad B = \begin{bmatrix}0\\ 0\\ \vdots\\ 0\\ 1\end{bmatrix},\quad C = \begin{bmatrix}b_0 & b_1 & \cdots & b_{n-1}\end{bmatrix},\quad D = 0
$$ {#eq-ccf}

实现。
:::

::: proof
引入辅助信号$z$，使$Z(s) = U(s)/\bigl(s^n + a_{n-1}s^{n-1} + \dots + a_0\bigr)$，即$z^{(n)} + a_{n-1}z^{(n-1)} + \dots + a_0z = u$。则$Y(s) = (b_{n-1}s^{n-1} + \dots + b_0)Z(s)$，即$y = b_{n-1}z^{(n-1)} + \dots + b_0z$。选择状态$x_1 = z$，$x_2 = \dot z$，…，$x_n = z^{(n-1)}$，得到$k < n$时$\dot x_k = x_{k+1}$，以及$\dot x_n = z^{(n)} = u - a_0x_1 - \dots - a_{n-1}x_n$，这就是所述的$A$和$B$；输出方程为$y = b_0x_1 + \dots + b_{n-1}x_n$。正则但非严格正则的$G$先被分解为常数$D = G(\infty)$加上一个严格正则的余项。
:::

[[#eq-ccf]]中友矩阵的特征多项式就是$G$的分母，所以它的特征值就是极点。“能控”这个名称将在下面解释：这种形式总是能控的。它的对偶形式，即**能观标准形**，使用$A\T$，交换$B$与$C\T$的角色，并且总是能观的。

::: example 伺服系统的一个实现 {#ex-servo-ccf}
求伺服环路增益$G(s) = 250\,000/[s(s + 63)(s + 200)]$的能控标准形。
::: solution
分母为$s^3 + 263s^2 + 12\,600s + 0$，所以$a_2 = 263$，$a_1 = 12\,600$，$a_0 = 0$，分子为$b_0 = 250\,000$：

$$
A = \begin{bmatrix}0 & 1 & 0\\ 0 & 0 & 1\\ 0 & -12\,600 & -263\end{bmatrix},\quad B = \begin{bmatrix}0\\ 0\\ 1\end{bmatrix},\quad C = \begin{bmatrix}250\,000 & 0 & 0\end{bmatrix}.
$$

状态为$z$、$\dot z$、$\ddot z$，且$y = 250\,000z$：即经过缩放的输出转角及其前两阶导数。这个实现在数学上正确，但在物理上不透明——它的状态不是放大器输出、电流和转速——这就是只要有物理模型（如[[#ex-motor-ss]]）可用，就优先采用物理模型的原因。
:::
:::

### 状态变量的变换

若$x$是状态向量，则对任何可逆矩阵$P$，$z = P^{-1}x$也是状态向量。把$x = Pz$代入[[#eq-ss]]，得到**相似**实现

$$
\dot z = P^{-1}APz + P^{-1}Bu, \qquad y = CPz + Du .
$$ {#eq-similarity}

矩阵改变了，但物理上什么也没有改变：$\det(sI - P^{-1}AP) = \det\bigl(P^{-1}(sI - A)P\bigr) = \det(sI - A)$，所以特征值不变，而且（见下文）传递函数也不变。若$A$有$n$个线性无关的特征向量，$P$是特征向量组成的矩阵，则$P^{-1}AP$是对角矩阵：这就是**模态形式**，其中每个状态是系统的一个自然模态。

::: widget transform2d
matrix: -3, 1; 1, -3
eigen: true
caption: 两个相同的耦合RC节的系统矩阵（见习题“可对角化的矩阵指数”），显示为平面的一个线性映射。特征向量$[1\ \ 1]^{\mathsf T}$和$[1\ \ {-1}]^{\mathsf T}$是$A$只作伸缩的方向：沿着它们，状态方程解耦为两个标量方程，即特征值为$-2$的“和”模态与特征值为$-4$的“差”模态。以这两个向量作为$P$的列就得到模态形式。编辑非对角元素，观察特征方向的转动；使它们不相等，特征向量就不再垂直。
:::

模态坐标使系统的结构一目了然。在耦合RC的例子中，使两个电容电压同等升高的扰动只激发慢的和模态，而使一个升高、另一个降低的扰动只激发快的差模态；任何初始状态都是两者的混合，每一部分以它自己的速率衰减。同样的分解应用于多相变换器的电感电流或三相系统的线电压（在那里它就是[[power-systems/unsymmetrical-faults]]中的对称分量变换），可以把一个耦合的问题变成几个独立的问题。

## 从状态空间到传递函数

::: theorem 状态空间模型的传递函数 {#thm-ss-tf}
[[#eq-ss]]的传递函数（矩阵）为

$$
G(s) = C(sI - A)^{-1}B + D .
$$ {#eq-ss-tf}

每个元素都是有理函数，其分母整除$\det(sI - A)$，所以$G$的每个极点都是$A$的特征值。传递函数在状态变量的变换下不变。
:::

::: proof
在零初始状态下对$\dot x = Ax + Bu$作变换，得$sX(s) = AX(s) + BU(s)$，所以$(sI - A)X = BU$，并在$sI - A$可逆之处，即在特征值之外，有$X = (sI - A)^{-1}BU$。于是$Y = CX + DU = [C(sI - A)^{-1}B + D]U$。由克拉默法则，$(sI - A)^{-1} = \operatorname{adj}(sI - A)/\det(sI - A)$，其元素是多项式除以$\det(sI - A)$；相消可能去掉某些因子，所以极点是特征值的一个子集。对相似实现，$CP(sI - P^{-1}AP)^{-1}P^{-1}B = CP\,P^{-1}(sI - A)^{-1}P\,P^{-1}B = C(sI - A)^{-1}B$。
:::

定理中的“整除”和“子集”这两个词很重要：$A$的某个特征值可能在$G(s)$中缺失。当这种情况发生时，系统的一部分从输入-输出的角度是不可见的，下一节将解释其原因。

::: example 由状态模型求电机的传递函数 {#ex-motor-tf}
利用[[#ex-motor-ss]]中的$(i, \omega)$部分，以$v$为输入、$\omega$为输出，用[[#eq-ss-tf]]计算$G(s)$。
::: solution
取$A = \begin{bmatrix}-2000 & -50\\ 2500 & -0.5\end{bmatrix}$，$B = [1000\ \ 0]\T$，$C = [0\ \ 1]$：

$$
sI - A = \begin{bmatrix}s + 2000 & 50\\ -2500 & s + 0.5\end{bmatrix},\qquad (sI - A)^{-1} = \frac{1}{(s + 2000)(s + 0.5) + 125\,000}\begin{bmatrix}s + 0.5 & -50\\ 2500 & s + 2000\end{bmatrix}.
$$

于是$C(sI - A)^{-1}B$取出左下角元素再乘以$1000$：

$$
G(s) = \frac{2.5\times10^6}{s^2 + 2000.5s + 126\,000},
$$

这就是[[control-systems/modelling-dynamic-systems#eq-motor-tf]]分子分母同除以$LJ = 2\times10^{-8}$的结果。$A$的特征值$-65.1$和$-1935$就是那里求得的极点。
:::
:::

## 求解状态方程

对标量方程$\dot x = ax + bu$，解为$x(t) = e^{at}x(0) + \int_0^te^{a(t - \tau)}bu(\tau)\,\dd\tau$。一旦定义了矩阵的指数，矩阵情形完全相同。

::: definition 矩阵指数 {#def-expm}
对方阵$A$，

$$
e^{At} = I + At + \frac{A^2t^2}{2!} + \frac{A^3t^3}{3!} + \cdots .
$$ {#eq-expm}

该级数对每个$A$和$t$都收敛。它满足$\dfrac{\dd}{\dd t}e^{At} = Ae^{At}$，$e^{A\cdot0} = I$，$e^{A(t + \tau)} = e^{At}e^{A\tau}$以及$(e^{At})^{-1} = e^{-At}$，其拉普拉斯变换为$(sI - A)^{-1}$。
:::

::: theorem 状态方程的解 {#thm-state-solution}
满足$x(0) = x_0$的$\dot x = Ax + Bu$的解为

$$
x(t) = e^{At}x_0 + \int_0^te^{A(t - \tau)}Bu(\tau)\,\dd\tau,
$$ {#eq-state-solution}

即**零输入响应**（第一项）与**零状态响应**（输入与冲激响应$e^{At}B$的卷积）之和。输出为$y = Cx + Du$。
:::

::: proof
在$\dot x - Ax = Bu$两边左乘$e^{-At}$。由于$\frac{\dd}{\dd t}(e^{-At}x) = e^{-At}\dot x - Ae^{-At}x = e^{-At}(\dot x - Ax)$（矩阵$A$与$e^{-At}$可交换），我们有$\frac{\dd}{\dd t}(e^{-At}x) = e^{-At}Bu$。从$0$到$t$积分：$e^{-At}x(t) - x_0 = \int_0^te^{-A\tau}Bu(\tau)\,\dd\tau$。乘以$e^{At}$就得到[[#eq-state-solution]]。唯一性由线性常微分方程的标准理论得出。
:::

若$A = P\Lambda P^{-1}$，$\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$，则$A^k = P\Lambda^kP^{-1}$，从而$e^{At} = P\operatorname{diag}(e^{\lambda_1t}, \dots, e^{\lambda_nt})P^{-1}$：$e^{At}$的每个元素都是**模态**$e^{\lambda_it}$的组合。因此，对每个初始状态都有$x(t) \to 0$，恰当所有特征值都有负实部（有重特征值时，模态包括$t^ke^{\lambda t}$，它们仍然衰减）。这种**内部**稳定性或**渐近稳定性**蕴含系统每个传递函数的BIBO稳定性；当不稳定模态对输入或输出隐藏时，逆命题不成立，正如[[control-systems/stability]]中的警告所说。

::: example 一个矩阵指数 {#ex-expm}
对$A = \begin{bmatrix}0 & 1\\ -2 & -3\end{bmatrix}$计算$e^{At}$，并求从$x_0 = [1\ \ 0]\T$出发的自由响应。
::: solution
利用拉普拉斯变换，

$$
(sI - A)^{-1} = \begin{bmatrix}s & -1\\ 2 & s + 3\end{bmatrix}^{-1} = \frac{1}{(s + 1)(s + 2)}\begin{bmatrix}s + 3 & 1\\ -2 & s\end{bmatrix}.
$$

逐个元素作部分分式，例如$\frac{s + 3}{(s + 1)(s + 2)} = \frac{2}{s + 1} - \frac{1}{s + 2}$，得到

$$
e^{At} = \begin{bmatrix}2e^{-t} - e^{-2t} & e^{-t} - e^{-2t}\\ -2e^{-t} + 2e^{-2t} & -e^{-t} + 2e^{-2t}\end{bmatrix}.
$$

检验：在$t = 0$时它等于$I$；它在$0$处的导数为$\begin{bmatrix}-2 + 2 & -1 + 2\\ 2 - 4 & 1 - 4\end{bmatrix} = A$。从$[1\ \ 0]\T$出发的自由响应是第一列：$x_1 = 2e^{-t} - e^{-2t}$，$x_2 = -2e^{-t} + 2e^{-2t}$。在$t = 1$时，$x = [0.600\ \ -0.465]\T$（已通过对级数数值求和确认）。
:::
:::

::: warning 矩阵指数不是各元素的指数
$e^{At}$不是元素为$e^{a_{ij}t}$的矩阵，而且除非$A$与$B$可交换，否则$e^{(A + B)t} \neq e^{At}e^{Bt}$。对[[#ex-expm]]中的矩阵，$t = 1$时逐元素取指数会在左上角得到$e^{0} = 1$，而不是$0.600$。要由$(sI - A)^{-1}$、由特征分解或用数值方法计算$e^{At}$（级数的缩放与平方法是软件中的标准方法）。
:::

## 能控性与能观性

输入能操纵每个状态吗？每个状态都能由输出推断出来吗？对传递函数，这些问题根本不会出现；在状态空间中，它们有精确的答案。

::: definition 能控性与能观性 {#def-co}
若对每个初始状态$x_0$和每个目标状态$x_1$，都存在一个输入在有限时间内把状态从$x_0$转移到$x_1$，则称系统$(A, B)$是**能控**的。若初始状态$x_0$能由有限区间上的输入和输出唯一确定，则称系统$(A, C)$是**能观**的。
:::

::: theorem 卡尔曼秩判据 {#thm-rank}
对$n$阶系统[[#eq-ss]]：

1. $(A, B)$能控当且仅当**能控性矩阵**$\mathcal C = \begin{bmatrix}B & AB & A^2B & \cdots & A^{n-1}B\end{bmatrix}$的秩为$n$。
2. $(A, C)$能观当且仅当**能观性矩阵**$\mathcal O = \begin{bmatrix}C\\ CA\\ \vdots\\ CA^{n-1}\end{bmatrix}$的秩为$n$。
:::

::: proof
（能控性的**证明概要。**）由[[#eq-state-solution]]，从$x_0 = 0$出发到达的状态为$x(t) = \int_0^te^{A(t - \tau)}Bu(\tau)\,\dd\tau$。由凯莱-哈密顿定理，$A^n$是$I, A, \dots, A^{n-1}$的线性组合，所以$A$的每个幂，从而$e^{A(t - \tau)}$，都是这样的组合。因此每个可达状态都是$B, AB, \dots, A^{n-1}B$各列的组合；若$\mathcal C$的秩小于$n$，则其列空间之外的状态永远不可能到达。反过来，若$\mathcal C$满秩，则**能控性格拉姆矩阵**$W = \int_0^te^{A\tau}BB\T e^{A\T\tau}\,\dd\tau$可逆，而输入$u(\tau) = B\T e^{A\T(t - \tau)}W^{-1}x_1$在时刻$t$到达$x_1$。能观性是对偶的命题：当$u = 0$时，$y(t) = Ce^{At}x_0$，它在$t = 0$处的各阶导数为$Cx_0, CAx_0, \dots$；$x_0$被唯一确定，当且仅当$\mathcal Ox_0 = 0$蕴含$x_0 = 0$。
:::

::: example 无法操纵的电桥 {#ex-bridge}
两条RC支路$R_1C_1$和$R_2C_2$并联在同一个电压源$u$两端；状态为电容电压$x_1$、$x_2$，输出为电桥电压$y = x_1 - x_2$。系统何时能控？它的传递函数是什么？
::: solution
每条支路满足$\dot x_k = (u - x_k)/(R_kC_k) = a_k(u - x_k)$，其中$a_k = 1/(R_kC_k)$，所以

$$
A = \begin{bmatrix}-a_1 & 0\\ 0 & -a_2\end{bmatrix},\quad B = \begin{bmatrix}a_1\\ a_2\end{bmatrix},\quad \mathcal C = \begin{bmatrix}a_1 & -a_1^2\\ a_2 & -a_2^2\end{bmatrix},\quad \det\mathcal C = a_1a_2(a_1 - a_2).
$$

除非两个时间常数相等，系统是能控的。若$R_1C_1 = R_2C_2$，两个电容满足相同的方程，所以无论输入如何，$x_1 - x_2$都满足$\dot{(x_1 - x_2)} = -a(x_1 - x_2)$：差值只能从其初始值开始衰减。传递函数为$Y/U = \frac{a_1}{s + a_1} - \frac{a_2}{s + a_2} = \frac{(a_1 - a_2)s}{(s + a_1)(s + a_2)}$，当$a_1 = a_2$时它恒等于零——平衡电桥虽然有两个状态，却完全没有输入-输出行为。
:::
:::

::: example 编码器能看到什么 {#ex-observability}
一台电感可忽略的电机，状态为$\theta$和$\omega$，$A = \begin{bmatrix}0 & 1\\ 0 & -1/\tau\end{bmatrix}$。该系统(a) 由转速传感器$C = [0\ \ 1]$；(b) 由编码器$C = [1\ \ 0]$是否能观？
::: solution
(a) $\mathcal O = \begin{bmatrix}C\\ CA\end{bmatrix} = \begin{bmatrix}0 & 1\\ 0 & -1/\tau\end{bmatrix}$，秩为$1$：不能观。转速不能告诉我们任何关于绝对转角的信息，绝对转角是转速的积分加上一个未知常数。(b) $\mathcal O = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}$，秩为$2$：能观。知道了一个区间上的转角，就可以对它求导得到转速。这就是位置控制的驱动器使用编码器并由它估计转速，而不是反过来的原因。
:::
:::

::: quiz
一个三阶系统的传递函数$G(s) = C(sI - A)^{-1}B$只有二阶。你能得出什么结论？
- [ ] $A$有重特征值。
- [x] 系统不能控或不能观（或两者皆是）：有一个模态被相消了。
- [ ] 系统不稳定。
- [ ] 状态空间模型一定有错误。
::: solution
$C(sI - A)^{-1}B$中的零极点相消意味着$A$的一个特征值没有出现在$G$中。由卡尔曼分解（见下面的注记），这个模态要么不被输入激发，要么在输出端看不到。它可能稳定，也可能不稳定；传递函数无法分辨。
:::
:::

::: remark 最小实现与卡尔曼分解
若同一传递函数的任何实现都不具有更少的状态，则称该实现是**最小**的。卡尔曼（Kalman，1963）和吉尔伯特（Gilbert，1963）证明了一个实现是最小的，当且仅当它既能控又能观；并且每个系统都可以经过变换使其状态分为四组：能控且能观，能控但不能观，不能控但能观，以及既不能控也不能观。传递函数只能看到第一组。不能控或不能观的模态若是稳定的则无害——平衡电桥的差模态会自行衰减——若不稳定则是致命的，因为那时任何控制器都无法镇定它。
:::

::: application 功率变换器能控吗？
平均化的降压变换器有$\mathcal C = [B\ \ AB] = \begin{bmatrix}V_{in}/L & 0\\ 0 & V_{in}/(LC)\end{bmatrix}$，对任何$V_{in} \neq 0$秩都为$2$：电感电流和输出电压都可以由占空比设定。多相变换器——其中几个电感共用一个电容——则是另一回事：当相同的各相由同一个占空比驱动时，各相电流之间的**差**是不能控的，与平衡电桥完全一样。元件失配会使它们彼此偏离，这就是多相控制器要测量每一相的电流并分别调整每个占空比的原因——均流使隐藏的模态变得能控。
:::

::: history
状态变量方法是在20世纪50年代末为航空航天制导而发展起来的，在那里，多输入多输出系统、数字计算机和最优轨迹使传递函数不再够用。鲁道夫·卡尔曼（Rudolf Kálmán）在1960年的几篇论文中引入了能控性和能观性的概念及其秩判据，其中包括在莫斯科召开的第一届IFAC大会上发表的《论控制系统的一般理论》（On the general theory of control systems）；埃尔默·吉尔伯特（Elmer Gilbert）1963年关于多变量系统能控性与能观性的论文以及卡尔曼1963年关于标准结构的工作给出了四部分分解。列夫·庞特里亚金（Lev Pontryagin）的极大值原理（1956）和理查德·贝尔曼（Richard Bellman）的动态规划（1957）提供了这种新的“现代控制”的优化方面。
:::

## 后续内容

状态空间模型是[[control-systems/state-feedback]]的语言，在那里，能控系统的特征值可以通过$u = -Kx$配置到任何位置，能观系统的状态可以由观测器估计；它也是[[random-signals/estimation-kalman]]中卡尔曼滤波器的语言。在[[control-systems/digital-control]]中，矩阵指数给出经零阶保持器驱动的被控对象的精确离散化，$x[k + 1] = e^{AT}x[k] + \int_0^Te^{A\tau}\,\dd\tau\,Bu[k]$。SPICE之类的电路仿真器实际上就是在对这类状态方程进行积分（[[circuits-1/circuit-simulation]]）。

::: summary
- 状态是与未来输入一起预测未来所需的最少信息；在电路中，它是电容电压和电感电流。
- 线性模型为$\dot x = Ax + Bu$，$y = Cx + Du$；非线性模型给出作为雅可比矩阵的$A$、$B$。
- 任何正则的$G(s)$都可以由其系数以能控标准形实现；各实现之间通过相似变换$A \to P^{-1}AP$相联系，它保持特征值和传递函数不变。
- $G(s) = C(sI - A)^{-1}B + D$；它的极点是$A$的特征值，但某些特征值可能相消。
- $x(t) = e^{At}x_0 + \int_0^te^{A(t - \tau)}Bu\,\dd\tau$；$e^{At}$是模态$e^{\lambda_it}$的组合，系统内部稳定当且仅当所有特征值都有负实部。
- 能控当且仅当$[B\ AB\ \cdots\ A^{n-1}B]$的秩为$n$；能观当且仅当$[C; CA; \dots; CA^{n-1}]$的秩为$n$。
- 最小实现是能控且能观的；丢失的模态只有在稳定时才无害。
:::

## 习题

::: exercise 带电感的并联RC {level=1}
电流源$u$驱动$R$、$L$和$C$的并联组合。取$x_1 = v_C$（公共电压），$x_2 = i_L$，写出状态方程。
::: solution
在顶部节点应用KCL：$C\dot x_1 = u - x_1/R - x_2$。电感：$L\dot x_2 = x_1$。所以$A = \begin{bmatrix}-1/(RC) & -1/C\\ 1/L & 0\end{bmatrix}$，$B = [1/C\ \ 0]\T$。
:::
:::

::: exercise 特征值就是极点 {level=1 check="-2"}
对$A = \begin{bmatrix}-1 & 1\\ 0 & -2\end{bmatrix}$，$B = [0\ \ 1]\T$，$C = [1\ \ 0]$，求$G(s)$，并给出离原点最远的极点。
::: solution
$(sI - A)^{-1} = \frac{1}{(s + 1)(s + 2)}\begin{bmatrix}s + 2 & 1\\ 0 & s + 1\end{bmatrix}$，所以$G(s) = \frac{1}{(s + 1)(s + 2)}$。极点为$-1$和$-2$；离原点最远的是$-2$。
:::
:::

::: exercise 能控标准形 {level=1}
写出$G(s) = (s + 3)/(s^2 + 4s + 5)$的能控标准形。
::: solution
$A = \begin{bmatrix}0 & 1\\ -5 & -4\end{bmatrix}$，$B = [0\ \ 1]\T$，$C = [3\ \ 1]$，$D = 0$。
:::
:::

::: exercise 可对角化的矩阵指数 {level=2}
对$A = \begin{bmatrix}-3 & 1\\ 1 & -3\end{bmatrix}$，求特征值和特征向量，并由此求$e^{At}$。
::: solution
特征值为$-2$（特征向量$[1\ \ 1]\T$）和$-4$（特征向量$[1\ \ {-1}]\T$）。取$P = \begin{bmatrix}1 & 1\\ 1 & -1\end{bmatrix}$，$P^{-1} = \tfrac12P$，

$$
e^{At} = \frac12\begin{bmatrix}e^{-2t} + e^{-4t} & e^{-2t} - e^{-4t}\\ e^{-2t} - e^{-4t} & e^{-2t} + e^{-4t}\end{bmatrix}.
$$

从物理上看：两个相同的耦合RC节；和模态以速率$2$衰减，差模态以速率$4$衰减。
:::
:::

::: exercise 带线圈的磁悬浮装置 {level=2}
计及线圈动态的磁悬浮装置（[[control-systems/modelling-dynamic-systems]]中的习题“计及线圈动态的磁悬浮装置”）有状态$x = [\delta y\ \ \dot{\delta y}\ \ \delta i]\T$、输入$\delta v$，且$\ddot{\delta y} = 1962\,\delta y - 19.62\,\delta i$，$\dot{\delta i} = -20\,\delta i + 2\,\delta v$。写出$A$和$B$，求特征多项式，并检验能控性。
::: solution
$A = \begin{bmatrix}0 & 1 & 0\\ 1962 & 0 & -19.62\\ 0 & 0 & -20\end{bmatrix}$，$B = [0\ \ 0\ \ 2]\T$。$\det(sI - A) = (s + 20)(s^2 - 1962) = s^3 + 20s^2 - 1962s - 39\,240$。$AB = [0\ \ {-39.24}\ \ {-40}]\T$，$A^2B = [-39.24\ \ 784.8\ \ 800]\T$，且$\det[B\ AB\ A^2B] = -3080 \neq 0$：能控。电压通过电流作用于钢球，电流又通过线圈作用——这是一条链，只要每个环节都非零，它总是能控的。
:::
:::

::: exercise RLC电路的能观性 {level=2}
对[[#ex-rlc-ss]]中的RLC电路，若测得的输出为(a) 电容电压；(b) 电流；(c) 电阻电压，系统是否能观？
::: solution
(a) $C = [1\ \ 0]$，$CA = [0\ \ 10^5]$：$\mathcal O$的秩为$2$，能观。(b) $C = [0\ \ 1]$，$CA = [-1000\ \ {-10^4}]$：秩为$2$，能观。(c) $C = [0\ \ R] = [0\ \ 10]$：是(b)的倍数，能观。在两个元件相互耦合的二阶电路中，任何单一的非平凡测量就足够了，因为每个状态都影响另一个状态。
:::
:::

::: exercise 相似变换 {level=2}
证明：把[[#ex-rlc-ss]]中的RLC模型用缩放后的状态$z_1 = x_1$和$z_2 = x_2\sqrt{L/C}$重写，并以$1/\omega_n$为时间单位，它就变成相平面图中所用的形式$\dot z = \begin{bmatrix}0 & 1\\ -1 & -2\zeta\end{bmatrix}z$。
::: solution
由于$\sqrt{L/C} = 10\,\Omega$，对$P = \operatorname{diag}(1, 0.1)$有$x = Pz$，且$P^{-1}AP = \begin{bmatrix}0 & 10^5\times0.1\\ -1000/0.1 & -10^4\end{bmatrix} = \begin{bmatrix}0 & 10^4\\ -10^4 & -10^4\end{bmatrix}$。除以$\omega_n = 10^4\,\mathrm{rad/s}$（把时间重新标度为$t' = \omega_nt$）得到$\begin{bmatrix}0 & 1\\ -1 & -1\end{bmatrix}$，即$2\zeta = 1$，$\zeta = 0.5$。一般地，$P^{-1}AP/\omega_n = \begin{bmatrix}0 & 1\\ -1 & -R\sqrt{C/L}\end{bmatrix}$，且$R\sqrt{C/L} = 2\zeta$。
:::
:::

::: exercise 隐藏的不稳定性 {level=3}
考虑$A = \begin{bmatrix}1 & 0\\ 0 & -2\end{bmatrix}$，$B = [0\ \ 1]\T$，$C = [1\ \ 1]$。(a) 求$G(s)$。(b) 系统能控吗？能观吗？(c) 它是BIBO稳定的吗？内部稳定吗？(d) 若初始状态为$[10^{-6}\ \ 0]\T$，$x_1$会怎样？
::: solution
(a) $(sI - A)^{-1} = \operatorname{diag}\bigl(1/(s - 1), 1/(s + 2)\bigr)$，所以$G(s) = C(sI - A)^{-1}B = 1/(s + 2)$。(b) $\mathcal C = \begin{bmatrix}0 & 0\\ 1 & -2\end{bmatrix}$，秩为$1$：不能控。$\mathcal O = \begin{bmatrix}1 & 1\\ 1 & -2\end{bmatrix}$，秩为$2$：能观。(c) $G$是BIBO稳定的，但$A$有一个位于$+1$的特征值：不是内部稳定的。(d) $x_1 = 10^{-6}e^{t}$，它在$13.8\,\mathrm{s}$后达到$1$并无界增长；输出会显示出这一点（该模态能观），但任何输入都无法阻止它。
:::
:::

::: exercise 能控标准形是能控的 {level=3}
证明对系数$a_k$的每一种选择，[[#eq-ccf]]中的$(A, B)$都是能控的，并写出$n = 3$时的能控性矩阵。
::: hint
对$n = 3$计算$B$、$AB$和$A^2B$，并观察它们的结构。
:::
::: solution
对$n = 3$，$B = [0\ \ 0\ \ 1]\T$，$AB = [0\ \ 1\ \ {-a_2}]\T$，$A^2B = [1\ \ {-a_2}\ \ a_2^2 - a_1]\T$。所以

$$
\mathcal C = \begin{bmatrix}0 & 0 & 1\\ 0 & 1 & -a_2\\ 1 & -a_2 & a_2^2 - a_1\end{bmatrix},
$$

这是一个反对角线上全为1的反三角矩阵，其行列式为$-1$。一般地，$A^kB$的前$n - k - 1$个位置为零，第$n - k$个位置为$1$，因为用友矩阵乘一个向量会把它的元素向上移动一位，并只在最后一个位置产生新元素。所以$\mathcal C$是反对角线为1的反三角矩阵，$\det\mathcal C = \pm1$，无论$a_k$如何，该系统都是能控的。
:::
:::
