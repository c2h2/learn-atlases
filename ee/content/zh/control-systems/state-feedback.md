在[[control-systems/stability#ex-maglev-pd]]中，我们用PD控制器镇定了磁悬浮装置：一个与气隙误差成正比的电流加上一个与其变化率成正比的电流。通过[[control-systems/state-space-models]]的状态空间视角来看，这个控制器是被控对象两个**状态变量**$\delta y$和$\dot{\delta y}$的加权和，而它的两个增益恰好足以把两个闭环极点放到我们想要的任何位置。这一观察可以作强有力的推广：如果$n$阶能控被控对象的每个状态都以各自的增益反馈，那么所有$n$个闭环极点都可以随意配置——不需要画根轨迹草图，也不需要反复试凑的超前设计。

有两个障碍挡在路上，本章将克服它们。第一，我们很少测量每一个状态：编码器给出电机的转角，但不给出转速或电流；磁悬浮装置的传感器给出气隙，但不给出其速度。**观测器**——一个用测得的输出加以校正的被控对象实时仿真——估计缺失的状态，而**分离原理**保证估计器和状态反馈可以独立设计。第二，极点配置对极点**应该**放在哪里什么也没说；**线性二次型调节器**通过最小化一个在状态误差与控制作用之间权衡的代价函数来回答这个问题。在此过程中，我们把积分作用作为一个附加状态加进来，使状态反馈环路能像PI环路一样抑制恒定扰动。

## 状态反馈与极点配置

对于单输入的被控对象$\dot x = Ax + Bu$，$y = Cx$，**状态反馈**是控制律

$$
u = -Kx + Nr,
$$ {#eq-state-feedback}

其中$K = [k_1\ \ k_2\ \cdots\ k_n]$是一行增益，$N$是标量的参考增益。代入得

$$
\dot x = (A - BK)x + BNr,
$$

所以闭环极点是$A - BK$的特征值，即$\det(sI - A + BK)$的根。每个增益都进入这个多项式的系数，问题在于这$n$个增益能否产生任何期望的多项式。

::: theorem 极点配置 {#thm-pole-placement}
若$(A, B)$能控，则对每个实系数首一多项式$\alpha_c(s) = s^n + \alpha_{n-1}s^{n-1} + \dots + \alpha_0$，都存在唯一的增益$K$使$\det(sI - A + BK) = \alpha_c(s)$。若$(A, B)$不能控，则对每个$K$，$A$的不能控部分的特征值都是$A - BK$的特征值。
:::

::: proof
先设$(A, B)$为能控标准形（[[control-systems/state-space-models#thm-ccf]]），其最后一行为$[-a_0\ \ -a_1\ \cdots\ -a_{n-1}]$，$B = [0\ \cdots\ 0\ \ 1]^{\mathsf T}$。则$BK$除最后一行（等于$K$）外全为零，所以$A - BK$仍是友矩阵，其最后一行为$[-(a_0 + k_1)\ \cdots\ -(a_{n-1} + k_n)]$。它的特征多项式为$s^n + (a_{n-1} + k_n)s^{n-1} + \dots + (a_0 + k_1)$，选择$k_{i+1} = \alpha_i - a_i$就得到$\alpha_c$；这种选择是唯一的。对于一般的能控$(A, B)$，存在可逆矩阵$P$把它变换为这种形式——该变换可以由能控性矩阵构造，而能控性矩阵恰因系统能控而可逆——又由于$\det(sI - A + BK)$在相似变换下不变，在标准坐标中求得的增益$\bar K$在原坐标中给出$K = \bar KP^{-1}$。若系统不能控，卡尔曼分解把$A$化为分块三角形式，其中不能控的块不受$BK$影响，所以它的特征值保持不动。
:::

对于低阶系统，最简单的方法是写出$\det(sI - A + BK)$并比较系数。对于更大的系统，一个封闭公式很方便。

::: algorithm 阿克曼公式 {#alg-ackermann}
对于能控的单输入$(A, B)$和期望特征多项式$\alpha_c(s)$：

$$
K = \begin{bmatrix}0 & \cdots & 0 & 1\end{bmatrix}\mathcal C^{-1}\,\alpha_c(A),\qquad \alpha_c(A) = A^n + \alpha_{n-1}A^{n-1} + \dots + \alpha_0I,
$$ {#eq-ackermann}

其中$\mathcal C = [B\ \ AB\ \cdots\ A^{n-1}B]$是能控性矩阵。（对于高阶系统，软件中使用数值上更稳健的算法。）
:::

::: example 配置磁悬浮装置的极点 {#ex-maglev-sf}
对于带线圈的磁悬浮装置（[[control-systems/state-space-models]]中的习题“带线圈的磁悬浮装置”），$A = \begin{bmatrix}0 & 1 & 0\\ 1962 & 0 & -19.62\\ 0 & 0 & -20\end{bmatrix}$，$B = [0\ \ 0\ \ 2]^{\mathsf T}$，状态为$\delta y$（m）、$\dot{\delta y}$（m/s）、$\delta i$（A），输入为$\delta v$（V）。求把闭环极点置于$-60 \pm 60j$和$-200$的状态反馈增益。
::: solution
期望多项式为$(s^2 + 120s + 7200)(s + 200) = s^3 + 320s^2 + 31\,200s + 1\,440\,000$。取$K = [k_1\ \ k_2\ \ k_3]$，只有$A$的最后一行改变：

$$
A - BK = \begin{bmatrix}0 & 1 & 0\\ 1962 & 0 & -19.62\\ -2k_1 & -2k_2 & -20 - 2k_3\end{bmatrix}.
$$

沿第一行展开$\det(sI - A + BK)$，

$$
s^3 + (20 + 2k_3)s^2 - (1962 + 39.24k_2)s - (39\,240 + 3924k_3 + 39.24k_1).
$$

比较系数：$20 + 2k_3 = 320$给出$k_3 = 150\,\mathrm{V/A}$；$-(1962 + 39.24k_2) = 31\,200$给出$k_2 = -845\,\mathrm{V\,s/m}$；$-(39\,240 + 588\,600 + 39.24k_1) = 1\,440\,000$给出$k_1 = -52\,700\,\mathrm{V/m}$。所以

$$
\delta v = -Kx = 52\,700\,\delta y + 845\,\dot{\delta y} - 150\,\delta i .
$$

这些符号具有物理意义：如果钢球下降（$\delta y > 0$）或正在下落（$\dot{\delta y} > 0$），电压就升高以增大电流；负的电流反馈加快了线圈的响应，线圈自身的时间常数（$50\,\mathrm{ms}$）对于位于$-200$的闭环极点来说太慢了。阿克曼公式给出同样的$K$。
:::
:::

### 参考增益

状态反馈确定极点；参考增益$N$确定直流增益。在$u = -Kx + Nr$下，从$r$到$y$的闭环传递函数为$T(s) = C(sI - A + BK)^{-1}BN$，而$T(0) = 1$要求

$$
N = \frac{-1}{C(A - BK)^{-1}B}.
$$ {#eq-reference-gain}

对于输出为$y = \delta y$的磁悬浮装置，这给出$N = -3.67\times10^4\,\mathrm{V/m}$：$1\,\mathrm{mm}$的参考阶跃稳定后，线圈电流增加$0.1\,\mathrm{A}$，电压增加$1\,\mathrm{V}$。困难在于$N$依赖于模型。如果钢球的质量或磁铁常数与其标称值不同，气隙就会稳定在错误的位置；恒定的扰动力会产生偏差，与比例控制器完全一样。

::: warning 快极点需要大增益
极点配置会把极点放到任何地方，包括硬件无法达到的地方。把极点从其开环位置移动很远需要大增益，这会使执行器在任何较大误差下饱和，并放大传感器噪声。在[[#ex-maglev-sf]]中，单是$1\,\mathrm{mm}$的气隙误差就要求$53\,\mathrm{V}$。一条有用的规则是：只把极点移动到指标所要求的程度，并让阻尼良好的开环极点大致留在原处。
:::

### 积分作用

为了抑制恒定扰动并使稳态与模型无关，把跟踪误差的积分作为附加状态$\dot x_I = r - y$加进来并反馈它：

$$
\frac{\dd}{\dd t}\begin{bmatrix}x\\ x_I\end{bmatrix} = \begin{bmatrix}A & 0\\ -C & 0\end{bmatrix}\begin{bmatrix}x\\ x_I\end{bmatrix} + \begin{bmatrix}B\\ 0\end{bmatrix}u + \begin{bmatrix}0\\ 1\end{bmatrix}r,\qquad u = -Kx - k_Ix_I .
$$ {#eq-integral-sf}

若增广系统能控——当$(A, B)$能控且被控对象在$s = 0$处没有零点时就是如此——则所有$n + 1$个极点都可以配置，并且由与[[control-systems/pid-control#thm-integral]]相同的论证，稳态下$\dot x_I = 0$迫使$y = r$精确成立。

::: example 带积分作用的速度控制器 {#ex-speed-sf}
为[[control-systems/state-space-models#ex-motor-ss]]中的电机（状态$i$、$\omega$；$A = \begin{bmatrix}-2000 & -50\\ 2500 & -0.5\end{bmatrix}$，$B = [1000\ \ 0]^{\mathsf T}$，$y = \omega$）设计一个带积分作用的状态反馈速度控制器，把闭环极点置于$-300 \pm 300j$和$-2000$。
::: solution
增广系统的状态为$i$、$\omega$、$x_I$，且$u = -k_1i - k_2\omega - k_3x_I$。其闭环矩阵为

$$
\begin{bmatrix}-2000 - 1000k_1 & -50 - 1000k_2 & -1000k_3\\ 2500 & -0.5 & 0\\ 0 & -1 & 0\end{bmatrix}.
$$

记$a = 2000 + 1000k_1$，$c = 50 + 1000k_2$，$d = 1000k_3$，其特征多项式为$s^3 + (a + 0.5)s^2 + (0.5a + 2500c)s - 2500d$。目标为$(s + 2000)(s^2 + 600s + 180\,000) = s^3 + 2600s^2 + 1.38\times10^6s + 3.6\times10^8$。比较：

$$
a = 2599.5,\quad c = \frac{1.38\times10^6 - 1299.75}{2500} = 551.5,\quad d = -\frac{3.6\times10^8}{2500} = -144\,000,
$$

所以$k_1 = 0.600\,\mathrm{V/A}$，$k_2 = 0.501\,\mathrm{V\,s/rad}$，$k_3 = -144\,\mathrm{V/rad}$。控制器为

$$
v = -0.600\,i - 0.501\,\omega + 144\int(r - \omega)\,\dd t .
$$

对$r$的阶跃进行仿真，超调$4.2\,\%$，峰值出现在$11\,\mathrm{ms}$，在$15\,\mathrm{ms}$内稳定；恒定的负载转矩以零稳态误差被抑制。电流反馈$k_1$是一个小的“虚拟电阻”，为电气模态增加阻尼；该结构是一个带比例电流内环的PI速度控制器，这正是[[control-systems/pid-control]]以不同途径得到的结果。
:::
:::

::: quiz
一个被控对象有$A = \begin{bmatrix}1 & 0\\ 0 & -2\end{bmatrix}$和$B = [1\ \ 0]^{\mathsf T}$。状态反馈能实现哪些闭环极点组合？
- [ ] 任意一对极点，因为有两个增益。
- [x] 可以用任意极点代替$+1$，但$-2$总是保留。
- [ ] 一个也不能，因为被控对象不稳定。
- [ ] 只能是左半平面中的极点。
::: solution
$\mathcal C = [B\ \ AB] = \begin{bmatrix}1 & 1\\ 0 & 0\end{bmatrix}$的秩为$1$：第二个状态不能控。$A - BK = \begin{bmatrix}1 - k_1 & -k_2\\ 0 & -2\end{bmatrix}$的特征值为$1 - k_1$和$-2$。不稳定模态是能控的，所以系统可以被镇定（它是**可镇定**的），但位于$-2$的极点无法移动。
:::
:::

## 观测器

状态反馈需要每一个状态；传感器只提供$y = Cx$。**龙伯格观测器**的思想是让一个被控对象的模型与它并行运行，用同样的输入驱动该模型，并用测得的输出与预测的输出之差持续地校正它。

::: definition 全阶观测器 {#def-observer}
$\dot x = Ax + Bu$，$y = Cx$的**全阶观测器**是系统

$$
\dot{\hat x} = A\hat x + Bu + L\,(y - C\hat x),
$$ {#eq-observer}

其中$\hat x$是状态估计，$L$是一列**观测器增益**。**估计误差**$\tilde x = x - \hat x$满足

$$
\dot{\tilde x} = (A - LC)\,\tilde x .
$$ {#eq-observer-error}
:::

从被控对象方程中减去[[#eq-observer]]就得到[[#eq-observer-error]]：输入相消了，而且无论被控对象如何被驱动，只要$A - LC$稳定，误差就会自行衰减。选择$L$是矩阵$A - LC$的极点配置问题，而它的特征值等于其转置$A^{\mathsf T} - C^{\mathsf T}L^{\mathsf T}$的特征值——这就是“对偶”对$(A^{\mathsf T}, C^{\mathsf T})$的状态反馈问题。

::: theorem 观测器极点配置 {#thm-observer-placement}
若$(A, C)$能观，则通过唯一选择的$L$，可以把$A - LC$的特征值配置在任何首一实系数多项式$\alpha_o(s)$的根上，$L$由阿克曼公式的对偶形式给出：

$$
L = \alpha_o(A)\,\mathcal O^{-1}\begin{bmatrix}0\\ \vdots\\ 0\\ 1\end{bmatrix}.
$$ {#eq-observer-ackermann}
:::

::: proof
$(A, C)$能观恰当$(A^{\mathsf T}, C^{\mathsf T})$能控，因为前者的能观性矩阵是后者能控性矩阵的转置。由[[#thm-pole-placement]]，存在唯一的行向量$K_o$使$\det(sI - A^{\mathsf T} + C^{\mathsf T}K_o) = \alpha_o(s)$；取转置，$L = K_o^{\mathsf T}$给出$\det(sI - A + LC) = \alpha_o(s)$。对对偶对应用[[#eq-ackermann]]并取转置，就得到[[#eq-observer-ackermann]]。
:::

观测器应该多快？它的误差必须比受控动态消失得更快，这样控制器才能根据一个好的估计采取动作——常见的选择是使观测器极点比控制器极点快二到六倍。更快并不总是更好：快速的观测器有大的增益$L$，会把传感器噪声直接送入估计中。在给定噪声统计特性时，两者之间的最优平衡就是**卡尔曼滤波器**（[[random-signals/estimation-kalman]]）。

::: example 由编码器估计转速 {#ex-observer}
一台电感可忽略的电机的模型为$\dot\theta = \omega$，$\dot\omega = -63\omega + 1250v$（来自[[control-systems/time-response#ex-servo]]：$1/\tau = 63\,\mathrm{s^{-1}}$，$K_m/\tau = 1250$），编码器测量$\theta$。设计一个两个极点都位于$-500\,\mathrm{s^{-1}}$、用于估计$\omega$的观测器，并描述转速估计的初始误差如何衰减。
::: solution
这里$A = \begin{bmatrix}0 & 1\\ 0 & -63\end{bmatrix}$，$B = [0\ \ 1250]^{\mathsf T}$，$C = [1\ \ 0]$，该对是能观的（[[control-systems/state-space-models#ex-observability]]）。取$L = [l_1\ \ l_2]^{\mathsf T}$，

$$
A - LC = \begin{bmatrix}-l_1 & 1\\ -l_2 & -63\end{bmatrix},\qquad \det(sI - A + LC) = s^2 + (l_1 + 63)s + 63l_1 + l_2 .
$$

目标为$(s + 500)^2 = s^2 + 1000s + 250\,000$，所以$l_1 = 937\,\mathrm{s^{-1}}$，$l_2 = 250\,000 - 63\times937 = 190\,969\,\mathrm{s^{-2}}$。观测器为

$$
\dot{\hat\theta} = \hat\omega + 937(\theta - \hat\theta),\qquad \dot{\hat\omega} = -63\hat\omega + 1250v + 190\,969(\theta - \hat\theta).
$$

如果转速估计一开始就偏差$\tilde\omega_0$（而转角估计是正确的），误差动态给出$\tilde\omega(t) = \tilde\omega_0e^{-500t}(1 + 437t)$：误差起初只以电机自身的速率衰减（其初始斜率为每秒$-63\tilde\omega_0$，与未经校正的模型一样），然后随着转角误差的累积和校正作用的生效而迅速消失，约$11\,\mathrm{ms}$后降到其初始值的$2\,\%$以下。与对编码器信号求导不同，观测器利用了模型和已知的输入，所以即使由粗量化的转角也能给出平滑的转速估计。
:::
:::

::: widget plot
f: exp(-p*x/1000)*(1 + (p - 63)*x/1000); exp(-63*x/1000)
x: 0, 30
y: -0.2, 1.6
sliders: p=500:100:2000:10
hlines: 0
labels: \tilde\omega(t)/\tilde\omega_0\ \text{观测器}; \text{开环模型}
caption: [[#ex-observer]]中观测器的转速估计误差随时间（毫秒）的衰减（蓝色），两个观测器极点都位于$-p$（滑块），并与一个与被控对象并行运行的未经校正的模型（橙色）相比较，后者的误差只以电机自身的速率$63\,\mathrm{s^{-1}}$衰减。更快的观测器更早消灭误差，但要付出代价：它的增益$l_1 = 2p - 63$和$l_2 = p^2 - 63l_1$也随之增大，送入估计中的编码器噪声也随之增多。
:::

## 分离原理

现在把两者连接起来：反馈估计值，$u = -K\hat x + Nr$。观测器误差会使环路失稳吗？

::: theorem 分离原理 {#thm-separation}
对于带观测器[[#eq-observer]]和控制律$u = -K\hat x + Nr$的被控对象$\dot x = Ax + Bu$，$y = Cx$，闭环特征值是$A - BK$的特征值（状态反馈极点）连同$A - LC$的特征值（观测器极点）。因此状态反馈增益和观测器增益可以独立设计。
:::

::: proof
用$x$和误差$\tilde x = x - \hat x$作为组合系统的状态。由$\hat x = x - \tilde x$，被控对象满足$\dot x = Ax - BK(x - \tilde x) + BNr = (A - BK)x + BK\tilde x + BNr$，而误差满足[[#eq-observer-error]]，它不涉及$x$或$r$。所以

$$
\frac{\dd}{\dd t}\begin{bmatrix}x\\ \tilde x\end{bmatrix} = \begin{bmatrix}A - BK & BK\\ 0 & A - LC\end{bmatrix}\begin{bmatrix}x\\ \tilde x\end{bmatrix} + \begin{bmatrix}BN\\ 0\end{bmatrix}r .
$$

该矩阵是分块上三角的，所以它的特征多项式是乘积$\det(sI - A + BK)\det(sI - A + LC)$。
:::

分块结构还说明了更多：参考输入$r$根本不激发观测器误差，所以从$r$到$y$的传递函数与全状态反馈的完全相同——观测器极点被抵消了。它们只出现在对扰动、初始误差和噪声的响应中。基于观测器的控制器归根结底是一个$n$阶的动态校正器，从$y$到$u$的传递函数为

$$
C(s) = K\,(sI - A + BK + LC)^{-1}L,
$$ {#eq-observer-compensator}

对于低阶被控对象，可以把它直接与[[control-systems/compensator-design]]中的超前校正器相比较。对于两状态的磁悬浮装置，全阶观测器给出一个二阶校正器；只估计未测量的速度的降阶观测器把它降为一阶——一个超前网络，与经典设计所得的结果相同。

::: remark 鲁棒性并不分离
分离原理涉及的是标称模型下的极点位置。鲁棒性——被控对象输入处的增益裕度和相位裕度——**并不**分离：基于观测器的设计的裕度可能比它所模仿的全状态反馈设计小得多，因为环路现在要经过观测器的模型。像对任何校正器一样，用传递函数[[#eq-observer-compensator]]检查在被控对象输入处断开的环路的裕度。
:::

## 最优控制简介

极点配置回答了“如何做”，但没有回答“放在哪里”。一个系统的答案是寻求使一个代价函数最小的控制，该代价函数在状态偏离多远与执行器工作多辛苦之间取得平衡。

::: definition 线性二次型调节器 {#def-lqr}
对$\dot x = Ax + Bu$，**线性二次型调节器（LQR）**问题是在所有输入中使

$$
J = \int_0^\infty\bigl(x^{\mathsf T}Qx + u^{\mathsf T}Ru\bigr)\,\dd t
$$ {#eq-lqr-cost}

最小，其中权重$Q$（对称，半正定）和$R$（对称，正定）表示每个状态偏差和每单位控制作用的代价有多大。
:::

::: theorem LQR的解 {#thm-lqr}
若$(A, B)$能控且$(A, Q^{1/2})$能观，则使代价最小的控制是状态反馈$u = -Kx$，其中

$$
K = R^{-1}B^{\mathsf T}P,
$$ {#eq-lqr-gain}

$P$是**代数里卡蒂方程**

$$
A^{\mathsf T}P + PA - PBR^{-1}B^{\mathsf T}P + Q = 0
$$ {#eq-riccati}

唯一的对称正定解。闭环$A - BK$稳定，从$x(0) = x_0$出发的最小代价为$x_0^{\mathsf T}Px_0$。
:::

::: proof
（**证明概要。**）设$V(x) = x^{\mathsf T}Px$，其中$P$满足[[#eq-riccati]]。沿任何轨线，$\frac{\dd V}{\dd t} = x^{\mathsf T}(A^{\mathsf T}P + PA)x + 2u^{\mathsf T}B^{\mathsf T}Px$。加上$x^{\mathsf T}Qx + u^{\mathsf T}Ru$并利用里卡蒂方程，配方得到

$$
x^{\mathsf T}Qx + u^{\mathsf T}Ru + \frac{\dd V}{\dd t} = (u + R^{-1}B^{\mathsf T}Px)^{\mathsf T}R\,(u + R^{-1}B^{\mathsf T}Px) \ge 0 .
$$

对一个镇定的输入（$V \to 0$）从$0$积分到$\infty$：$J = x_0^{\mathsf T}Px_0 + \int_0^\infty(\cdots)^{\mathsf T}R(\cdots)\,\dd t \ge x_0^{\mathsf T}Px_0$，等号恰在$u = -R^{-1}B^{\mathsf T}Px$时成立。在所述条件下镇定解$P$的存在唯一性，在最优控制的教材中有证明，例如安德森（Anderson）与穆尔（Moore）的《最优控制：线性二次型方法》（*Optimal Control: Linear Quadratic Methods*）。
:::

对标量被控对象，里卡蒂方程可以手工求解，其结果展示了整个思想。

::: example 电机的标量LQR {#ex-lqr}
电机的转速满足$\dot x = -63x + 1250u$（$x$为以rad/s计的转速偏差，$u$为以V计的电压）。对代价函数$\int(qx^2 + ru^2)\,\dd t$，求作为$q/r$的函数的LQR增益和闭环极点，并对$q/r = 0.01$计算它们。
::: solution
取$a = -63$，$b = 1250$，里卡蒂方程[[#eq-riccati]]就是标量二次方程$2aP - b^2P^2/r + q = 0$，其正根为

$$
P = \frac{r}{b^2}\Bigl(a + \sqrt{a^2 + b^2q/r}\Bigr).
$$

增益为$K = bP/r = \bigl(a + \sqrt{a^2 + b^2q/r}\bigr)/b$，闭环极点为

$$
a - bK = -\sqrt{a^2 + b^2\,q/r}.
$$

对$q/r = 0.01$：极点位于$-\sqrt{3969 + 15\,625} = -140\,\mathrm{s^{-1}}$，$K = (-63 + 140)/1250 = 0.0616\,\mathrm{V\,s/rad}$。无论权重如何，闭环都是稳定的。当控制代价高昂（$q/r \to 0$）时，极点停留在开环位置$-63$——LQR不会在一个已经稳定的被控对象上花费控制作用；当控制代价低廉（$q/r$大）时，极点按$\sqrt{q/r}$向外移动，增益也成比例增长。对于不稳定的被控对象（$a > 0$），高代价控制的极限是其镜像$-a$：镇定的最省力方式是把不稳定极点镜像过来。
:::
:::

::: widget plot
f: -sqrt(63^2 + 1250^2*10^x); -63
x: -5, 0
y: -1300, 0
labels: \text{闭环极点 }(\mathrm{s^{-1}}); \text{开环极点}
caption: [[#ex-lqr]]中电机速度环的LQR闭环极点对$\log_{10}(q/r)$的曲线。当$q/r$小（控制代价高）时，极点停留在开环极点$-63\,\mathrm{s^{-1}}$附近；随着控制代价变低，极点向左移动，最终与$\sqrt{q/r}$成正比，增益和执行器作用也随之增大。选择$q/r$就是在这条曲线上选择一个点。
:::

LQR设计还附带一个极点配置所不提供的鲁棒性保证：对于全状态反馈的单输入被控对象，无论权重如何，LQR环路都具有至少$60^\circ$的相位裕度、无限大的向上增益裕度和至少$1/2$（$-6\,\mathrm{dB}$）的向下增益裕度（卡尔曼，1964）。插入观测器后这一保证就失去了——见上面的注记——这推动了20世纪80年代的鲁棒控制方法。

::: application 电力电子与驱动中的状态反馈
带$LCL$输出滤波器的并网逆变器有一个带轻阻尼谐振的三阶被控对象；测量逆变器电流、电容电压和电网电流，并以极点配置增益把三者全部反馈，就能“主动地”阻尼谐振，而没有阻尼电阻的损耗。磁场定向的电机驱动器用一个由测得的电流和外加电压驱动的观测器来估计无法测量的转子磁链；“无传感器”驱动器更进一步，由反电动势估计转子转速和转角，从而完全去掉编码器（[[electric-machines/special-machines]]）。
:::

::: history
在里萨宁（Rissanen）等人早先给出的特殊情形之后，W. M. 沃纳姆（W. M. Wonham）于1967年证明了对每个能控系统都可以用状态反馈任意配置极点；J. 阿克曼（J. Ackermann）于1972年发表了他的公式。戴维·龙伯格（David Luenberger）在他的斯坦福学位论文以及1964年的论文《观测线性系统的状态》（Observing the state of a linear system）中引入了观测器。鲁道夫·卡尔曼（Rudolf Kálmán）于1960年解决了线性二次型调节器问题，并于1961年与理查德·布西（Richard Bucy）一起解决了连续时间最优估计器问题，即卡尔曼-布西滤波器；卡尔曼滤波器很快就在阿波罗飞船的导航计算机中投入使用，而两者的结合——线性二次型高斯（LQG）控制器——成为20世纪60年代最优控制的核心。约翰·多伊尔（John Doyle）1978年的论文《LQG调节器的保证裕度》（Guaranteed margins for LQG regulators）——其摘要全文为“根本没有。”（There are none.）——表明LQR的鲁棒性经不起观测器的加入，并帮助开创了鲁棒控制理论。
:::

## 后续内容

状态反馈和观测器以离散时间形式在微控制器上实现；[[control-systems/digital-control]]用矩阵指数对被控对象进行精确离散化，于是同样的极点配置和观测器公式在$z$平面中适用，包括在连续时间中没有对应物的“最少拍”（deadbeat）设计。[[random-signals/estimation-kalman]]中的卡尔曼滤波器对给定的噪声水平最优地选择观测器增益。多输入LQR、模型预测控制（它把执行器限幅之类的约束加入优化中）和鲁棒控制是研究生课程的内容；奥斯特伦与默里的《反馈系统》（*Feedback Systems*）以及富兰克林、鲍威尔和埃马米-纳伊尼的著作给出了很好的入门介绍。

::: summary
- 状态反馈$u = -Kx + Nr$给出闭环矩阵$A - BK$；若$(A, B)$能控，它的特征值可以配置到任何位置（通过比较系数或阿克曼公式）。
- 参考增益$N = -1/[C(A - BK)^{-1}B]$设定直流增益，但依赖于模型；积分作用通过用$\int(r - y)$增广状态，鲁棒地消除稳态误差。
- 快速的闭环极点需要大增益，这会使执行器饱和并放大噪声。
- 观测器$\dot{\hat x} = A\hat x + Bu + L(y - C\hat x)$的误差动态为$A - LC$；若$(A, C)$能观，它的极点可以配置到任何位置，通常比控制器快二到六倍。
- 分离原理：在$u = -K\hat x$下，闭环极点就是$A - BK$和$A - LC$的极点；但鲁棒性并不分离。
- LQR以由里卡蒂方程得到的$K = R^{-1}B^{\mathsf T}P$使$\int(x^{\mathsf T}Qx + u^{\mathsf T}Ru)\,\dd t$最小；它总能镇定系统，并且在全状态反馈下保证$60^\circ$的相位裕度。
:::

## 习题

::: exercise 双积分器的增益 {level=1}
对$\dot x_1 = x_2$，$\dot x_2 = u$，求把闭环极点置于$-2 \pm 2j$的状态反馈增益。
::: solution
$A - BK = \begin{bmatrix}0 & 1\\ -k_1 & -k_2\end{bmatrix}$的特征多项式为$s^2 + k_2s + k_1$。目标$(s + 2)^2 + 4 = s^2 + 4s + 8$给出$K = [8\ \ 4]$：位置增益$8$，速度增益$4$——一个PD控制器。
:::
:::

::: exercise 参考增益 {level=1 check="8"}
对上一习题中输出为$y = x_1$、$K = [8\ \ 4]$的双积分器，求使直流增益为1的$N$。
::: solution
$C(A - BK)^{-1}B$：$(A - BK)^{-1} = \frac{1}{8}\begin{bmatrix}-4 & -1\\ 8 & 0\end{bmatrix}$，所以$C(A - BK)^{-1}B = -1/8$，$N = 8$。直接地：稳态时$x_2 = 0$且$0 = -8x_1 + Nr$，所以$x_1 = r$需要$N = 8 = k_1$。
:::
:::

::: exercise 观测器增益 {level=1}
对$A = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$，$C = [1\ \ 0]$，求把两个观测器极点都置于$-10$的观测器增益$L$。
::: solution
$A - LC = \begin{bmatrix}-l_1 & 1\\ -l_2 & 0\end{bmatrix}$，特征多项式为$s^2 + l_1s + l_2$。目标$(s + 10)^2 = s^2 + 20s + 100$给出$L = [20\ \ 100]^{\mathsf T}$。
:::
:::

::: exercise 不计线圈的磁悬浮装置 {level=2}
对两状态的磁悬浮装置$A = \begin{bmatrix}0 & 1\\ 1962 & 0\end{bmatrix}$，$B = [0\ \ {-19.62}]^{\mathsf T}$，求使极点位于$-60 \pm 60j$的状态反馈增益，并与[[control-systems/stability#ex-maglev-pd]]中的PD增益进行比较。
::: solution
$A - BK = \begin{bmatrix}0 & 1\\ 1962 + 19.62k_1 & 19.62k_2\end{bmatrix}$，其特征多项式为$s^2 - 19.62k_2s - (1962 + 19.62k_1)$。与$s^2 + 120s + 7200$比较：$k_2 = -6.12\,\mathrm{A\,s/m}$，$k_1 = -467\,\mathrm{A/m}$。所以$\delta i = 467\,\delta y + 6.12\,\dot{\delta y}$——一个PD控制器，其增益比先前设计的$610$和$7.14$小，因为极点被配置在$\omega_n = 84.9\,\mathrm{rad/s}$而不是$100$。
:::
:::

::: exercise 分离原理的数值 {level=2}
一个为$A - BK$设计、极点位于$-60 \pm 60j$的控制器，与一个极点位于$-300$和$-300$的观测器组合。列出闭环极点。其中哪些出现在从参考输入到输出的传递函数中？
::: solution
由[[#thm-separation]]，闭环极点为$-60 \pm 60j$、$-300$、$-300$。只有$-60 \pm 60j$出现在$Y(s)/R(s)$中；观测器极点被抵消，因为$r$不激发估计误差。它们确实出现在对初始估计误差和扰动的响应中。
:::
:::

::: exercise 不稳定被控对象的LQR {level=2}
对标量被控对象$\dot x = 5x + u$，求$q = r = 1$时的LQR增益和闭环极点，以及$q/r \to 0$时极点的极限。
::: solution
$a = 5$，$b = 1$：极点为$-\sqrt{25 + 1} = -5.10$，$K = 5 + \sqrt{26} = 10.10$。当$q/r \to 0$时，极点趋于$-5$，即不稳定开环极点的镜像，且$K \to 2a = 10$：无论我们给状态的权重多么小，镇定不稳定的被控对象总要付出控制作用。
:::
:::

::: exercise 磁悬浮装置的观测器 {level=2}
对只测量$\delta y$（$C = [1\ \ 0]$）的两状态磁悬浮装置，设计一个极点位于$-200 \pm 200j$的观测器。
::: solution
$A - LC = \begin{bmatrix}-l_1 & 1\\ 1962 - l_2 & 0\end{bmatrix}$，特征多项式为$s^2 + l_1s + (l_2 - 1962)$。目标$s^2 + 400s + 80\,000$给出$l_1 = 400\,\mathrm{s^{-1}}$，$l_2 = 81\,962\,\mathrm{s^{-2}}$。注意$l_2$必须先抵消“负弹簧”$1962$，然后才能增加刚度——观测器中不稳定被控对象的模型本身必须由校正作用来镇定。
:::
:::

::: exercise 双积分器的里卡蒂方程 {level=3}
对$\dot x_1 = x_2$，$\dot x_2 = u$，取$Q = \operatorname{diag}(q, 0)$，$R = 1$，求解里卡蒂方程，并证明$K = [\sqrt q\ \ \sqrt{2}\,q^{1/4}]$。无论$q$如何，闭环具有什么阻尼比？
::: hint
写出$P = \begin{bmatrix}p_1 & p_2\\ p_2 & p_3\end{bmatrix}$，并写出[[#eq-riccati]]中三个不同的元素。
:::
::: solution
取$A = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$，$B = [0\ \ 1]^{\mathsf T}$：$PB = [p_2\ \ p_3]^{\mathsf T}$，里卡蒂方程给出三个标量方程：$(1,1)$：$-p_2^2 + q = 0$；$(1,2)$：$p_1 - p_2p_3 = 0$；$(2,2)$：$2p_2 - p_3^2 = 0$。取正根，$p_2 = \sqrt q$，$p_3 = \sqrt{2p_2} = \sqrt2\,q^{1/4}$，$p_1 = p_2p_3$。于是$K = B^{\mathsf T}P = [p_2\ \ p_3] = [\sqrt q\ \ \sqrt2\,q^{1/4}]$。闭环多项式为$s^2 + \sqrt2\,q^{1/4}s + \sqrt q$，即$\omega_n = q^{1/4}$，$2\zeta\omega_n = \sqrt2\,\omega_n$：对每个$q$都有$\zeta = 1/\sqrt2 = 0.707$。权重设定速度；$0.707$的阻尼是白送的。
:::
:::

::: exercise 基于观测器的校正器 {level=3}
对$K = [8\ \ 4]$、$L = [20\ \ 100]^{\mathsf T}$的双积分器（来自第一和第三道习题），计算从$y$到$u$的校正器传递函数[[#eq-observer-compensator]]，并判断它的类型。
::: solution
$A - BK - LC = \begin{bmatrix}-20 & 1\\ -108 & -4\end{bmatrix}$，所以$sI - (A - BK - LC) = \begin{bmatrix}s + 20 & -1\\ 108 & s + 4\end{bmatrix}$，其行列式为$s^2 + 24s + 188$。它的逆乘以$L$为$\frac{1}{s^2 + 24s + 188}\begin{bmatrix}s + 4 & 1\\ -108 & s + 20\end{bmatrix}\begin{bmatrix}20\\ 100\end{bmatrix} = \frac{1}{s^2 + 24s + 188}\begin{bmatrix}20s + 180\\ 100s - 160\end{bmatrix}$。乘以$K$：$C(s) = \dfrac{8(20s + 180) + 4(100s - 160)}{s^2 + 24s + 188} = \dfrac{560s + 800}{s^2 + 24s + 188}$。它在$-1.43$处有一个零点，在$-12 \pm 6.6j$处有极点：一个带二阶滚降的超前型校正器，这正是人们为双积分器手工设计的结果。（采用符号约定$u = -C(s)y$。）
:::
:::
