如果试图按照[[circuits-2/two-port-networks]]的定义去测量一个微波晶体管的$z$参数，你马上就会遇到麻烦。$z_{11}$要求输出端口开路，但在$5\,\mathrm{GHz}$时根本不存在开路这回事：连接器的末端会辐射并带有边缘电容，而它前面一毫米长的传输线就会把它变成另外某个阻抗。更糟的是，输出端接电抗性终端的晶体管常常会振荡，那样就什么也测不了。在波导中，电压和电流本身就没有明确的定义。**能够**干净地、在任何终端下测量的，是在匹配传输线上朝向器件和离开器件传播的波的幅度和相位。**散射参数**正是用这些量来描述网络的。

本章建立微波网络的语言。我们把阻抗矩阵和导纳矩阵推广到$N$端口，用归一化的波幅定义散射矩阵，并推导它的两个重要的结构性质：互易网络的对称性和无损耗网络的幺正性。然后移动参考平面，把$S$与$Z$、$Y$和$ABCD$参数联系起来，并计算端接二端口网络输入端所看到的反射。最后，**信号流图**和梅森公式把网络、信号源和负载的任何互连都变成一种观察即可完成的计算。这些工具贯穿课程的其余部分：耦合器、滤波器、放大器和天线全都用它们的S参数来规定。

## 端口与网络矩阵 {#sec-ports}

微波网络的一个**端口**是传输线或波导上的一个参考平面，再加上对模式的选择。在每个端口$n$上，我们把电压和电流定义为该模式入射波与反射波的幅度：

$$
V_n = V_n^+ + V_n^-, \qquad I_n = \frac{V_n^+ - V_n^-}{Z_{0n}} ,
$$ {#eq-port-vi}

其中$Z_{0n}$是端口$n$处传输线的特性阻抗（对波导，它是一种约定，选取它使功率为$\tfrac12\mathrm{Re}(V_nI_n^*)$）。参考平面确定了$V_n^\pm$的相位；移动它改变的是描述，而不是网络。

::: definition 阻抗矩阵与导纳矩阵 {#def-zy}
$N$端口网络的**阻抗矩阵**$\mathbf Z$和**导纳矩阵**$\mathbf Y = \mathbf Z^{-1}$联系端口电压与电流：

$$
\mathbf V = \mathbf Z\mathbf I, \qquad \mathbf I = \mathbf Y\mathbf V, \qquad Z_{ij} = \left.\frac{V_i}{I_j}\right|_{I_k = 0,\ k\ne j} .
$$

$Z_{ij}$的测量方法是用电流$I_j$驱动端口$j$，并使所有其他端口开路。
:::

这就是把[[circuits-2/two-port-networks]]中的$z$参数和$y$参数推广到$N$端口。由场方程可得两个性质。若网络只含互易媒质（没有铁氧体、等离子体或有源器件），则$Z_{ij} = Z_{ji}$，$Y_{ij} = Y_{ji}$——这就是互易定理。若它还是无损耗的，则对每个$\mathbf I$，吸收的功率$\tfrac12\mathrm{Re}(\mathbf I^H\mathbf Z\mathbf I)$都必须为零，这迫使每个$Z_{ij}$都是纯虚数。这些性质在散射矩阵中都有精确的对应。

## 散射矩阵 {#sec-s}

端口$n$上的波携带功率$\abs{V_n^+}^2/(2Z_{0n})$和$\abs{V_n^-}^2/(2Z_{0n})$。把它们归一化，使模的平方**就是**功率而与端口阻抗无关，可使代数运算统一。

::: definition 波幅与散射参数 {#def-s}
端口$n$处的**入射波幅**和**反射波幅**为

$$
a_n = \frac{V_n^+}{\sqrt{Z_{0n}}}, \qquad b_n = \frac{V_n^-}{\sqrt{Z_{0n}}} ,
$$ {#eq-ab}

于是入射到端口$n$的功率为$\tfrac12\abs{a_n}^2$，离开它的功率为$\tfrac12\abs{b_n}^2$。**散射矩阵**$\mathbf S$把它们联系起来：

$$
\mathbf b = \mathbf S\mathbf a, \qquad S_{ij} = \left.\frac{b_i}{a_j}\right|_{a_k = 0,\ k\ne j} .
$$ {#eq-s-def}

$S_{ij}$的测量方法是驱动端口$j$，并把其他每个端口都端接其自身的参考阻抗$Z_{0k}$，使得没有任何波被反射回网络。
:::

$S_{ii}$是所有其他端口都匹配时端口$i$处的**反射系数**；$S_{ij}$（$i\ne j$）是从端口$j$到端口$i$的**传输系数**。对二端口放大器或滤波器，$\abs{S_{21}}^2$是送入匹配负载的功率增益（或损耗），$-20\log_{10}\abs{S_{21}}$是**插入损耗**，$-20\log_{10}\abs{S_{11}}$是**输入回波损耗**。以参考阻抗作终端，正是使S参数在任何频率下都可测量的条件：$50\,\Omega$负载可以做到在几十吉赫兹内都很准确，而且在大多数情况下它能使有源器件保持稳定。

::: warning S参数属于某个参考阻抗和某些参考平面
**只有当端口2端接其参考阻抗时**，$S_{11}$才是二端口网络的输入反射系数。接任何其他负载时，输入反射都不同（见[[#thm-gamma-in]]）。而且若改变参考阻抗（比如从$50$改为$75\,\Omega$）或移动参考平面，每个S参数都会改变。一份S参数数据手册如果不同时给出这两者就毫无意义，所以制造商都会注明（“$Z_0 = 50\,\Omega$，参考平面位于封装引线处”）。
:::

### Z与S之间的换算

::: theorem 由Z求S {#thm-s-from-z}
对每个端口都具有相同实参考阻抗$Z_0$的$N$端口网络，

$$
\mathbf S = (\mathbf Z - Z_0\mathbf U)(\mathbf Z + Z_0\mathbf U)^{-1}, \qquad \mathbf Z = Z_0(\mathbf U + \mathbf S)(\mathbf U - \mathbf S)^{-1} ,
$$ {#eq-s-z}

其中$\mathbf U$是单位矩阵。对一端口网络，这就是$\Gamma = (Z - Z_0)/(Z + Z_0)$。
:::

::: proof
由[[#eq-port-vi]]和[[#eq-ab]]，$\mathbf V = \sqrt{Z_0}(\mathbf a + \mathbf b)$，$\mathbf I = (\mathbf a - \mathbf b)/\sqrt{Z_0}$。代入$\mathbf V = \mathbf Z\mathbf I$：

$$
Z_0(\mathbf a + \mathbf b) = \mathbf Z(\mathbf a - \mathbf b)\quad\Longrightarrow\quad(\mathbf Z + Z_0\mathbf U)\mathbf b = (\mathbf Z - Z_0\mathbf U)\mathbf a .
$$

因此$\mathbf b = (\mathbf Z + Z_0\mathbf U)^{-1}(\mathbf Z - Z_0\mathbf U)\mathbf a$。两个因子可交换（两者都是$\mathbf Z$的多项式），由此得[[#eq-s-z]]；解出$\mathbf Z$即得逆关系。
:::

对二端口网络，$S$与$Z$、$Y$、$h$和$ABCD$之间的显式换算公式可由[[#eq-s-z]]得出，参考书中有表可查；最常用的是

$$
S_{11} = \frac{A + B/Z_0 - CZ_0 - D}{\Delta}, \quad S_{12} = \frac{2(AD - BC)}{\Delta}, \quad S_{21} = \frac{2}{\Delta}, \quad S_{22} = \frac{-A + B/Z_0 - CZ_0 + D}{\Delta},
$$ {#eq-s-abcd}

其中$\Delta = A + B/Z_0 + CZ_0 + D$。串联阻抗$Z$（$A = D = 1$，$B = Z$，$C = 0$）给出$S_{11} = S_{22} = Z/(Z + 2Z_0)$和$S_{21} = S_{12} = 2Z_0/(Z + 2Z_0)$；并联导纳$Y$给出$S_{11} = S_{22} = -YZ_0/(2 + YZ_0)$和$S_{21} = 2/(2 + YZ_0)$。

::: example T形衰减器的S参数 {#ex-t-pad}
$3\,\mathrm{dB}$、$50\,\Omega$的T形衰减器的串联臂为$R_1 = 8.55\,\Omega$，并联臂为$R_2 = 141.9\,\Omega$（[[circuits-2/two-port-networks]]中的设计）。求它的S矩阵。
::: solution
T形网络的Z矩阵为$Z_{11} = Z_{22} = R_1 + R_2 = 150.45\,\Omega$，$Z_{12} = Z_{21} = R_2 = 141.9\,\Omega$。取$Z_0 = 50\,\Omega$，

$$
\mathbf Z - Z_0\mathbf U = \begin{pmatrix}100.45 & 141.9\\ 141.9 & 100.45\end{pmatrix}, \qquad \mathbf Z + Z_0\mathbf U = \begin{pmatrix}200.45 & 141.9\\ 141.9 & 200.45\end{pmatrix} .
$$

后者的行列式为$200.45^2 - 141.9^2 = 20\,044$，逆矩阵为$\frac{1}{20\,044}\begin{pmatrix}200.45 & -141.9\\ -141.9 & 200.45\end{pmatrix}$。相乘，

$$
S_{11} = \frac{100.45\times200.45 - 141.9^2}{20\,044} = \frac{20\,135 - 20\,136}{20\,044}\approx0, \qquad S_{21} = \frac{141.9\times200.45 - 100.45\times141.9}{20\,044} = \frac{14\,190}{20\,044} = 0.708 .
$$

所以$\mathbf S = \begin{pmatrix}0 & 0.708\\ 0.708 & 0\end{pmatrix}$：两个端口都匹配，传输为$20\log_{10}0.708 = -3.0\,\mathrm{dB}$。矩阵是对称的（互易），但$\abs{S_{11}}^2 + \abs{S_{21}}^2 = 0.5\ne1$：一半的入射功率耗散在电阻中。
:::
:::

### 互易性与无损耗性

::: theorem 互易网络与无损耗网络 {#thm-unitary}
1. 网络是**互易的**，当且仅当其散射矩阵（参考阻抗为相等的实数）是对称的：$\mathbf S = \mathbf S^{\mathsf T}$。
2. 网络是**无损耗的**，当且仅当其散射矩阵是**幺正的**：$\mathbf S^H\mathbf S = \mathbf U$。等价地，对每一列$j$，$\sum_i\abs{S_{ij}}^2 = 1$，并且对每一对不同的列$j\ne k$，$\sum_iS_{ij}S_{ik}^* = 0$。
:::

::: proof
1. 由[[#eq-s-z]]，$\mathbf S^{\mathsf T} = [(\mathbf Z + Z_0\mathbf U)^{-1}]^{\mathsf T}(\mathbf Z - Z_0\mathbf U)^{\mathsf T}$。若$\mathbf Z$对称，这就是$(\mathbf Z + Z_0\mathbf U)^{-1}(\mathbf Z - Z_0\mathbf U)$，由于因子可交换，它等于$\mathbf S$。逆命题由逆关系得出。

2. 输送到网络的净功率为
$$
P = \tfrac12\sum_n\bigl(\abs{a_n}^2 - \abs{b_n}^2\bigr) = \tfrac12\bigl(\mathbf a^H\mathbf a - \mathbf a^H\mathbf S^H\mathbf S\mathbf a\bigr) = \tfrac12\,\mathbf a^H(\mathbf U - \mathbf S^H\mathbf S)\mathbf a .
$$
无损耗网络对任何激励$\mathbf a$都不吸收功率，所以埃尔米特矩阵$\mathbf U - \mathbf S^H\mathbf S$对所有$\mathbf a$都有$\mathbf a^H(\cdot)\mathbf a = 0$，这迫使它为零。把$\mathbf S^H\mathbf S = \mathbf U$逐个元素写出，即得列条件。对无源有损耗网络，同样的论证给出$\mathbf U - \mathbf S^H\mathbf S$半正定。
:::

列条件有朴素的含义。第一个说的是：馈入端口$j$的功率（所有其他端口都匹配时）或者被反射，或者被传输到其他端口，没有损失。第二个说的是：各列相互正交，这是一个不那么显而易见、却非常有力的相位约束。

::: corollary 无损耗互易三端口网络不能在所有端口匹配 {#cor-three-port}
没有任何三端口网络能同时是无损耗的、互易的，并且在三个端口都匹配。
:::

::: proof
假设存在。匹配意味着$S_{11} = S_{22} = S_{33} = 0$，互易意味着$S_{ij} = S_{ji}$，所以

$$
\mathbf S = \begin{pmatrix}0 & S_{12} & S_{13}\\ S_{12} & 0 & S_{23}\\ S_{13} & S_{23} & 0\end{pmatrix} .
$$

幺正性要求$\abs{S_{12}}^2 + \abs{S_{13}}^2 = 1$，$\abs{S_{12}}^2 + \abs{S_{23}}^2 = 1$，$\abs{S_{13}}^2 + \abs{S_{23}}^2 = 1$（各列长度为一），以及$S_{13}^*S_{23} = 0$，$S_{23}^*S_{12} = 0$，$S_{12}^*S_{13} = 0$（正交性）。后三个式子说明$S_{12}, S_{13}, S_{23}$中至少有两个为零，但这样前三个方程中就有一个不成立。
:::

每个假设都可以放弃，而每种放弃都给出一种有用的元件。放弃“在所有端口匹配”，就得到只在输入端匹配的无损耗**T形接头**功率分配器。放弃“无损耗”，就得到**电阻分配器**或**威尔金森功分器**（[[rf-microwave/passive-microwave-components]]）。放弃“互易”，就得到**环行器**，$S_{21} = S_{32} = S_{13} = 1$，其余元素都为零：进入端口1的功率从端口2离开，从端口2进入的到端口3，从端口3进入的到端口1。用磁化铁氧体制成的环行器可把共用一副雷达天线的发射信号和接收信号分开。

::: quiz
一个二端口网络有$\mathbf S = \begin{pmatrix}0.6 & j0.8\\ j0.8 & 0.6\end{pmatrix}$。下列哪项正确？
- [ ] 它是互易的、有损耗的
- [x] 它是互易的、无损耗的
- [ ] 它是无损耗的，但不是互易的
- [ ] 它不可能是无源的，因为$\abs{S_{11}} + \abs{S_{21}} > 1$
::: solution
$S_{12} = S_{21}$，所以它是互易的。第1列有$0.36 + 0.64 = 1$，第2列也是；正交性求和为$S_{11}S_{12}^* + S_{21}S_{22}^* = 0.6(-j0.8) + (j0.8)(0.6) = 0$。所以$\mathbf S$是幺正的：无损耗。相加的不是**幅度**，而是**功率**：$\abs{S_{11}}^2 + \abs{S_{21}}^2 = 1$。
:::
:::

### 移动参考平面

若把端口$n$的参考平面沿其传输线向外移动电长度$\theta_n = \beta_n\ell_n$，则在新平面上入射波早到$\theta_n$，反射波晚离开$\theta_n$。

::: proposition 参考平面的移动 {#prop-plane-shift}
把每个端口$n$的参考平面向外（远离网络）移动$\theta_n$，得

$$
S'_{ij} = S_{ij}\,e^{-j(\theta_i + \theta_j)}, \qquad \mathbf S' = \mathbf P\mathbf S\mathbf P, \quad \mathbf P = \mathrm{diag}\bigl(e^{-j\theta_1}, \dots, e^{-j\theta_N}\bigr).
$$ {#eq-plane-shift}
:::

::: proof
在新平面上$a'_n = a_ne^{j\theta_n}$（入射波经过新平面后再过$\theta_n$才到达旧平面，所以在旧平面上它是$a_n = a'_ne^{-j\theta_n}$），且$b'_n = b_ne^{-j\theta_n}$。于是$\mathbf b' = \mathbf P\mathbf b = \mathbf P\mathbf S\mathbf a = \mathbf P\mathbf S\mathbf P\mathbf a'$。
:::

反射系数旋转传输线电长度的两倍，与在史密斯圆图上一样；传输系数旋转两段长度之和。网络分析仪利用这一点对夹具和连接器“去嵌入”：用两侧已知传输线段的逆来校正测得的矩阵。

## 端接二端口网络 {#sec-terminated}

大多数射频电路是由信号源驱动、并以不等于$Z_0$的负载为终端的二端口网络。这时输入反射系数取决于负载。

::: theorem 输入反射系数与输出反射系数 {#thm-gamma-in}
散射矩阵为$\mathbf S$的二端口网络，在端口2端接反射系数为$\Gamma_L$的负载（于是$a_2 = \Gamma_Lb_2$），其输入反射系数为

$$
\Gamma_{\text{in}} = \frac{b_1}{a_1} = S_{11} + \frac{S_{12}S_{21}\Gamma_L}{1 - S_{22}\Gamma_L} .
$$ {#eq-gamma-in}

类似地，若端口1接反射系数为$\Gamma_S$的信号源，则输出反射系数为$\Gamma_{\text{out}} = S_{22} + S_{12}S_{21}\Gamma_S/(1 - S_{11}\Gamma_S)$。
:::

::: proof
$\mathbf b = \mathbf S\mathbf a$的第二个方程为$b_2 = S_{21}a_1 + S_{22}a_2 = S_{21}a_1 + S_{22}\Gamma_Lb_2$，所以$b_2 = S_{21}a_1/(1 - S_{22}\Gamma_L)$。第一个方程为$b_1 = S_{11}a_1 + S_{12}a_2 = S_{11}a_1 + S_{12}\Gamma_Lb_2$；代入$b_2$并除以$a_1$即得[[#eq-gamma-in]]。输出表达式由对称性得出。
:::

第二项是穿过网络、从负载反射回来的波的贡献。若负载匹配（$\Gamma_L = 0$，于是$\Gamma_{\text{in}} = S_{11}$），或器件是**单向的**（$S_{12} = 0$），它就为零。晶体管放大器的$S_{12}$通常很小，但它很大的$S_{21}$可能使乘积变得显著。映射$\Gamma_L\mapsto\Gamma_{\text{in}}$是一个默比乌斯变换，所以$\Gamma_L$的圆映为$\Gamma_{\text{in}}$的圆——这是[[rf-microwave/rf-amplifiers]]中稳定性圆的基础。

::: widget parametric
fx: p*g*(cos(t) - s*g)/(1 - 2*s*g*cos(t) + s^2*g^2)
fy: p*g*sin(t)/(1 - 2*s*g*cos(t) + s^2*g^2)
t: 0, 2*pi
x: -2, 2
y: -2, 2
sliders: g=1:0:1:0.01; p=0.6:0:2:0.01; s=0.5:-0.95:0.95:0.01
caption: 当负载沿圆$\Gamma_L = g\,e^{jt}$运动时，$S_{11} = 0$、$S_{22} = s$为实数、$S_{12}S_{21} = p$为实数的二端口网络的输入反射系数$\Gamma_{\text{in}}$。圆的像是圆，但圆心并不在你可能预料的地方。取$g = 1$（所有无损耗负载）以及$p = 0.6$、$s = 0.5$时，$\Gamma_{\text{in}}$已达到$1.2$：某些无源负载使输入端反射的功率比它接收的还多，即输入端呈现负电阻。增大$p$（经器件的反馈更强）或使$s$趋近$1$，圆就变大；减小$g$，圆就向$S_{11} = 0$收缩。
:::

::: example 晶体管的单向性如何？ {#ex-transistor}
一个GaAs FET在$2\,\mathrm{GHz}$时有$S_{11} = 0.65\angle{-140^\circ}$，$S_{21} = 4.0\angle80^\circ$，$S_{12} = 0.06\angle35^\circ$，$S_{22} = 0.50\angle{-60^\circ}$（$Z_0 = 50\,\Omega$）。它的输出端共轭匹配，$\Gamma_L = S_{22}^* = 0.5\angle60^\circ$。求$\Gamma_{\text{in}}$并与$S_{11}$比较。
::: solution
$S_{22}\Gamma_L = 0.25$，所以$1 - S_{22}\Gamma_L = 0.75$。反馈项为

$$
\frac{S_{12}S_{21}\Gamma_L}{1 - S_{22}\Gamma_L} = \frac{0.06\times4.0\times0.5\,\angle(35^\circ + 80^\circ + 60^\circ)}{0.75} = 0.160\angle175^\circ = -0.159 + j0.014 .
$$

由$S_{11} = -0.498 - j0.418$，$\Gamma_{\text{in}} = -0.657 - j0.404 = 0.772\angle{-148.4^\circ}$。忽略$S_{12}$会使输入反射为$0.65$而不是$0.77$，相位偏差$8^\circ$，对输入匹配网络而言这是很大的误差，尽管该器件的$\abs{S_{12}}$只有$-24\,\mathrm{dB}$。送入匹配负载的功率增益$\abs{S_{21}}^2$为$12.0\,\mathrm{dB}$。
:::
:::

::: example 设计隔直电容 {#ex-dc-block}
要用一个串联电容器在$50\,\Omega$传输线上隔断直流，同时在$1\,\mathrm{GHz}$以上的所有频率上增加的插入损耗小于$0.1\,\mathrm{dB}$。忽略其寄生参数，求最小电容，以及它在$1\,\mathrm{GHz}$时的回波损耗。
::: solution
对串联电抗$X$，$S_{21} = 2Z_0/(2Z_0 + jX)$，$\abs{S_{21}}^2 = 1/[1 + (X/2Z_0)^2]$。损耗随$\abs X = 1/(\omega C)$减小而减小，所以最坏情形在$1\,\mathrm{GHz}$。要求$-10\log_{10}\abs{S_{21}}^2\le0.1$：

$$
\Bigl(\frac{X}{2Z_0}\Bigr)^2\le10^{0.01} - 1 = 0.0233, \qquad \abs X\le2(50)(0.1526) = 15.3\,\Omega ,
$$

所以$C\ge1/(2\pi\times10^9\times15.3) = 10.4\,\mathrm{pF}$；会选用标准的$12\,\mathrm{pF}$元件。取最小值时，在$1\,\mathrm{GHz}$下$\abs{S_{11}} = \abs X/\abs{2Z_0 + jX} = 15.3/101.2 = 0.151$，回波损耗为$16.4\,\mathrm{dB}$。实际上一个$12\,\mathrm{pF}$的$0402$电容器在$2$–$3\,\mathrm{GHz}$附近自谐振，在其上方呈感性，所以“宽带”隔直电容需要更小封装的元件，或者专门设计的低串联电感电容器。
:::
:::

::: widget plot
f: -10*log10(1 + (1/(2*pi*x*1e9*C*1e-12*100))^2); 10*log10((1/(2*pi*x*1e9*C*1e-12*100))^2/(1 + (1/(2*pi*x*1e9*C*1e-12*100))^2))
x: 0.1, 5
y: -30, 0
sliders: C=10.4:1:50:0.1
hlines: -0.1
labels: \lvert S_{21}\rvert^2\ (\mathrm{dB}); \lvert S_{11}\rvert^2\ (\mathrm{dB})
caption: $50\,\Omega$传输线上理想串联电容器$C$（以皮法计）的传输和反射随频率（吉赫兹）的变化。两条曲线总满足$\lvert S_{11}\rvert^2 + \lvert S_{21}\rvert^2 = 1$（无损耗元件），所以$16\,\mathrm{dB}$的回波损耗只对应$0.1\,\mathrm{dB}$的插入损耗。取$C = 10.4\,\mathrm{pF}$时，插入损耗在$1\,\mathrm{GHz}$处穿过$-0.1\,\mathrm{dB}$线，与[[#ex-dc-block]]中的设计一致。减小$C$，转折点移向更高频率。
:::

### 二端口网络的级联

网络级联时S矩阵并不相乘，因为$\mathbf b = \mathbf S\mathbf a$把两个端口的输入和输出混在一起。对于级联，使用**传输矩阵**（**T矩阵**），它把端口1处的波与端口2处的波联系起来：

$$
\begin{pmatrix}b_1\\ a_1\end{pmatrix} = \mathbf T\begin{pmatrix}a_2\\ b_2\end{pmatrix}, \qquad \mathbf T = \frac{1}{S_{21}}\begin{pmatrix}-\det\mathbf S & S_{11}\\ -S_{22} & 1\end{pmatrix},
$$ {#eq-t-matrix}

于是级联的T矩阵就是各个T矩阵按顺序的乘积，与$ABCD$矩阵完全一样。（不同书中T矩阵的约定不同；使用公式前要核对定义。）另一种办法是用[[#eq-s-abcd]]把每一级换算成$ABCD$，相乘后再换算回来。仿真软件在内部就是这样做的。

## 信号流图 {#sec-sfg}

当若干网络、信号源和负载相互作用时，像[[#eq-gamma-in]]这样的方程就变得繁琐。**信号流图**把波方程展示出来，使答案可以按一条规则读出。

::: definition 信号流图 {#def-sfg}
微波网络的**信号流图**为每个波幅$a_n$和$b_n$设一个节点，只要方程中含有项$y = \dots + gx$，就从节点$x$到节点$y$画一条增益为$g$的有向支路。二端口网络贡献支路$a_1\to b_1$（$S_{11}$）、$a_1\to b_2$（$S_{21}$）、$a_2\to b_2$（$S_{22}$）、$a_2\to b_1$（$S_{12}$）；负载贡献$b_2\to a_2$（$\Gamma_L$）；反射系数为$\Gamma_S$、波幅为$b_s$的信号源贡献$a_1 = b_s + \Gamma_Sb_1$。
:::

**通路**是沿箭头方向、不重复经过任何节点的一串支路；**回路**是闭合的通路；两个回路若有公共节点，则称它们**接触**。通路或回路的增益是其各支路增益之积。

::: theorem 梅森增益公式 {#thm-mason}
因变量节点$y$与自变量（源）节点$x$之比为

$$
T = \frac{y}{x} = \frac{\sum_kP_k\Delta_k}{\Delta}, \qquad \Delta = 1 - \sum L^{(1)} + \sum L^{(2)} - \sum L^{(3)} + \cdots ,
$$ {#eq-mason}

其中$P_k$是从$x$到$y$的各通路的增益，$\sum L^{(1)}$是所有回路增益之和，$\sum L^{(2)}$是每两个互不接触回路增益之积的和，$\sum L^{(3)}$是每三个的，依此类推；$\Delta_k$是去掉与通路$k$接触的回路后算出的$\Delta$。
:::

::: proof
这里只给出概要；该公式是按图的拓扑组织起来的、对图所表示的线性方程组的克拉默法则。每个节点方程为$y_i = \sum_jg_{ji}y_j + (\text{源})$，即$(\mathbf U - \mathbf G)\mathbf y = \mathbf x$。按行列式的置换定义，$\mathbf U - \mathbf G$的行列式展开为若干项，每一项对应于图中一组互不相交的环（一个置换是互不相交的轮换之积），符号为$(-1)^{\text{环的个数}}$：这就是$\Delta$。克拉默法则求$y/x$所需的代数余子式同样展开为从$x$到$y$的通路乘以与该通路不相交的环组：这就是$\sum P_k\Delta_k$。梅森于1953年引入信号流图，并于1956年发表了一般的增益公式；同一公式也用于化简[[control-systems]]中的方框图。
:::

应用于带负载的二端口网络，图中从$a_1$到$b_1$有一条增益为$S_{11}$的通路和一条增益为$S_{21}\Gamma_LS_{12}$的通路，以及一个回路$S_{22}\Gamma_L$。直接通路$S_{11}$不与该回路接触（它只用到$a_1$和$b_1$），所以$\Delta_1 = 1 - S_{22}\Gamma_L$；第二条通路与之接触，$\Delta_2 = 1$。于是$\Gamma_{\text{in}} = [S_{11}(1 - S_{22}\Gamma_L) + S_{21}S_{12}\Gamma_L]/(1 - S_{22}\Gamma_L)$，这就是[[#eq-gamma-in]]。

::: example 给失配信号源加衰减垫 {#ex-pad-source}
一台信号发生器的源反射系数为$\Gamma_S = 0.3$（电压驻波比$1.86$）。在其输出端接一个匹配的$6\,\mathrm{dB}$衰减器（$S_{11} = S_{22} = 0$，$S_{21} = S_{12} = 0.501$）。求接在衰减器后面的器件所看到的等效源反射系数，以及有、无衰减器时$\abs{\Gamma_L} = 0.2$的器件所引起的输送功率不确定度。
::: solution
由[[#thm-gamma-in]]（或由梅森公式：从$a_2$经信号源到$b_2$有一条通路$S_{12}\Gamma_SS_{21}$，由于$S_{11} = 0$没有回路），输入端接$\Gamma_S$的衰减器的输出反射系数为

$$
\Gamma_S' = S_{22} + \frac{S_{12}S_{21}\Gamma_S}{1 - S_{11}\Gamma_S} = (0.501)^2(0.3) = 0.075 .
$$

衰减器把反射除以$12\,\mathrm{dB}$的往返损耗——这与[[rf-microwave/lines-smith-chart#thm-lossy]]中有损耗电缆的效果相同。输送给器件的功率通过[[rf-microwave/lines-smith-chart#eq-mismatch]]中的因子$1/\abs{1 - \Gamma_S\Gamma_L}^2$依赖于$\Gamma_S\Gamma_L$的相位。没有衰减器时，$\abs{\Gamma_S\Gamma_L} = 0.06$，该因子的变化范围为$20\log_{10}(1\pm0.06)$，即$+0.51$到$-0.54\,\mathrm{dB}$；有衰减器时，$\abs{\Gamma_S'\Gamma_L} = 0.015$，范围为$\pm0.13\,\mathrm{dB}$。加衰减垫要损失$6\,\mathrm{dB}$信号，但使测量的重复性提高四倍，这是射频测试中的一个标准技巧。
:::
:::

::: quiz
在由信号源、二端口网络和负载组成的信号流图中，一般有几个一阶回路？哪一对互不接触？
- [ ] 两个回路；它们总是接触
- [x] 三个回路（$\Gamma_SS_{11}$、$S_{22}\Gamma_L$、$\Gamma_SS_{21}\Gamma_LS_{12}$）；前两个互不接触
- [ ] 一个回路，$S_{21}S_{12}$
- [ ] 三个回路；它们都互不接触
::: solution
在输入端，经$S_{11}$和$\Gamma_S$有$a_1\to b_1\to a_1$；在输出端，经$S_{22}$和$\Gamma_L$有$a_2\to b_2\to a_2$；以及经$S_{21}\Gamma_LS_{12}\Gamma_S$的外回路$a_1\to b_2\to a_2\to b_1\to a_1$。输入回路和输出回路没有公共节点，所以$\Delta = 1 - \Gamma_SS_{11} - S_{22}\Gamma_L - \Gamma_SS_{21}\Gamma_LS_{12} + \Gamma_SS_{11}S_{22}\Gamma_L$，这是后续各章中每个增益公式的分母。
:::
:::

::: application 测量S参数
二端口矢量网络分析仪在每个端口都有一个信号源开关和一对对入射波与反射波取样的定向耦合器。信号源接在端口1时，它测量$b_1/a_1$和$b_2/a_1$；切换到端口2时，它测量另外两个参数。由于耦合器、电缆和开关都不理想，要用已知标准件进行校准来求解一个**误差模型**——在常用的十二项模型中，被测器件两侧各有一个二端口误差网络——并通过对它求逆来校正测得的原始数据，所用的正是本节的信号流图代数。**直通-反射-传输线**（TRL）校准使用一个直接连接、一个未知但对称的反射以及一段长度未知的传输线；它不需要精确已知的标准件，是在片测量和夹具测量的基准方法。
:::

::: history
散射矩阵是从物理学进入网络理论的，在物理学中它描述粒子或波如何被靶散射。别列维奇（Vitold Belevitch）在20世纪40年代把它用于电网络，而麻省理工学院辐射实验室由蒙哥马利（Montgomery）、迪克（Dicke）和珀塞尔（Purcell）撰写的《微波电路原理》（*Principles of Microwave Circuits*，1948年）使它成为波导接头的标准描述。梅森（Samuel Mason）于1953年引入信号流图，并于1956年提出其一般增益公式。黑川兼行（Kaneyuki Kurokawa）1965年的论文“功率波与散射矩阵”（Power waves and the scattering matrix）把这些定义推广到复端口阻抗。惠普公司20世纪60年代末的网络分析仪使常规的S参数测量成为可能，晶体管数据手册开始列出S参数；1979年，美国国家标准局的恩根（Glenn Engen）和霍尔（Cletus Hoer）发表了直通-反射-传输线校准方法。
:::

## 后续内容 {#sec-next}

S矩阵是[[rf-microwave/passive-microwave-components]]中每个元件的规格说明：威尔金森功分器、耦合器和混合网络都直接根据[[#thm-unitary]]的性质设计。[[rf-microwave/rf-amplifiers]]用[[#eq-gamma-in]]和信号流图的行列式定义功率增益和稳定性。[[rf-microwave/waveguides]]中的波导接头和[[rf-microwave/antennas]]中的天线馈源也以同样的方式表征。

::: summary
- 波幅$a_n = V_n^+/\sqrt{Z_0}$、$b_n = V_n^-/\sqrt{Z_0}$携带功率$\tfrac12\abs{a_n}^2$、$\tfrac12\abs{b_n}^2$；在所有其他端口匹配时，$\mathbf b = \mathbf S\mathbf a$定义了$S_{ij}$。
- $\mathbf S = (\mathbf Z - Z_0\mathbf U)(\mathbf Z + Z_0\mathbf U)^{-1}$；S参数取决于参考阻抗和参考平面。把平面$n$向外移动$\theta_n$，使$S_{ij}$乘以$e^{-j(\theta_i + \theta_j)}$。
- 互易$\Leftrightarrow\mathbf S = \mathbf S^{\mathsf T}$；无损耗$\Leftrightarrow\mathbf S^H\mathbf S = \mathbf U$（各列长度为一且相互正交）。没有三端口网络能同时匹配、无损耗且互易。
- 端接二端口网络有$\Gamma_{\text{in}} = S_{11} + S_{12}S_{21}\Gamma_L/(1 - S_{22}\Gamma_L)$；若$S_{12} = 0$，器件是单向的。
- 级联时相乘的是T矩阵（或ABCD矩阵），而不是S矩阵。
- 用梅森公式处理信号流图，可把任何波之比表示为$\sum P_k\Delta_k/\Delta$。
:::

## 习题

::: exercise 插入损耗 {level=1 check="-20*log10(0.5)"}
一个滤波器在某频率下有$\abs{S_{21}} = 0.5$。它的插入损耗是多少分贝？入射功率中有多大比例到达匹配负载？
::: solution
$-20\log_{10}0.5 = 6.02\,\mathrm{dB}$；输送的是入射功率的$\abs{S_{21}}^2 = 0.25$。
:::
:::

::: exercise 并联电阻 {level=1 check="0.5"}
一个$25\,\Omega$电阻并联在$50\,\Omega$传输线上。求$S_{11}$和$S_{21}$；给出$S_{21}$。
::: solution
$YZ_0 = 50/25 = 2$，所以$S_{11} = -2/(2 + 2) = -0.5$，$S_{21} = 2/4 = 0.5$。检验：$\abs{S_{11}}^2 + \abs{S_{21}}^2 = 0.5 < 1$，其余部分耗散在电阻中。
:::
:::

::: exercise 回波损耗与|S11| {level=1 check="0.1"}
一个放大器的输入回波损耗规定为$20\,\mathrm{dB}$。$\abs{S_{11}}$是多少？它对应多大的电压驻波比？
::: solution
$\abs{S_{11}} = 10^{-20/20} = 0.1$；电压驻波比$= 1.1/0.9 = 1.22$。
:::
:::

::: exercise 失配负载下的输入反射 {level=2 check="0.2 + 0.1*2*0.5/(1 - 0.3*0.5)"}
一个二端口网络有实数S参数$S_{11} = 0.2$，$S_{21} = 2$，$S_{12} = 0.1$，$S_{22} = 0.3$。求端口2端接$\Gamma_L = 0.5$时的$\Gamma_{\text{in}}$。
::: solution
$\Gamma_{\text{in}} = 0.2 + (0.1)(2)(0.5)/(1 - 0.15) = 0.2 + 0.1/0.85 = 0.318$。
:::
:::

::: exercise 移动参考平面 {level=2 check="-6"}
在某平面上测得$S_{11} = 0.5\angle30^\circ$，然后把该平面沿无损耗传输线向外移动$0.05\lambda$。$S_{11}$的新相位是多少度？
::: solution
$\theta = 360^\circ\times0.05 = 18^\circ$，由[[#eq-plane-shift]]，$S'_{11} = S_{11}e^{-2j\theta}$，所以$S'_{11} = 0.5\angle(30^\circ - 36^\circ) = 0.5\angle{-6^\circ}$。在史密斯圆图上，该点顺时针（向电源方向）旋转了$36^\circ$。
:::
:::

::: exercise 它是无损耗的吗？ {level=2}
检验下列矩阵的互易性和无损耗性：(a) $\begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}$；(b) $\frac{1}{\sqrt2}\begin{pmatrix}0 & 1 & 1\\ 1 & 0 & 0\\ 1 & 0 & 0\end{pmatrix}$；(c) $\begin{pmatrix}0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0\end{pmatrix}$。
::: solution
(a) 长度为零的匹配无损耗传输线：对称且幺正。(b) 对称，所以互易。第1列有$\tfrac12 + \tfrac12 = 1$，但第2列只有$\tfrac12$；不是幺正的，所以有损耗。它在三个端口都匹配，所以由[[#cor-three-port]]它必然有损耗：这（除一个公共相位外）就是[[rf-microwave/passive-microwave-components]]中的威尔金森功分器。进入端口1的功率平均分配到端口2和3；进入端口2的功率一半到达端口1，一半耗散在分配器的隔离电阻中。(c) 不对称，所以非互易；每列长度为一且各列相互正交，所以它是无损耗的：一个理想环行器（$1\to2\to3\to1$）。
:::
:::

::: exercise 设计偏置电感 {level=3 check="50/(2*0.152620419)/(2*pi*1e9)"}
一个并联电感器把直流偏置馈送到$50\,\Omega$射频传输线上。求使其在$1\,\mathrm{GHz}$以上所有频率上插入损耗都低于$0.1\,\mathrm{dB}$的最小电感（亨利）（忽略寄生参数）。然后由[[#eq-s-abcd]]推导并联导纳的$S_{21}$。
::: solution
并联导纳$Y$有$A = D = 1$，$B = 0$，$C = Y$，所以$\Delta = 2 + YZ_0$，$S_{21} = 2/(2 + YZ_0)$，$S_{11} = -YZ_0/(2 + YZ_0)$。对$Y = 1/(j\omega L)$，$\abs{S_{21}}^2 = 1/[1 + (Z_0/2\omega L)^2]$。要求$(Z_0/2\omega L)^2\le10^{0.01} - 1$，得$Z_0/(2\omega L)\le0.1526$，$\omega L\ge163.8\,\Omega$，$L\ge163.8/(2\pi\times10^9) = 26.1\,\mathrm{nH}$。损耗随频率升高而下降（直到电感器的自谐振频率，在其上方它呈容性，设计失效）。
:::
:::

::: exercise 无损耗互易四端口网络 {level=3}
通过验证
$$
\mathbf S = \frac{1}{\sqrt2}\begin{pmatrix}0 & j & 1 & 0\\ j & 0 & 0 & 1\\ 1 & 0 & 0 & j\\ 0 & 1 & j & 0\end{pmatrix}
$$
是对称且幺正的，证明匹配、无损耗、互易的四端口网络可以存在。解释每个元素：进入端口1的功率会怎样？
::: solution
观察可知该矩阵等于其转置。每列含两个模为$1/\sqrt2$的元素，所以$\sum\abs{S_{ij}}^2 = 1$。对于正交性，第1列和第2列的非零元素在不同的行，所以$\sum_iS_{i1}S_{i2}^* = 0$；第1与3列、第2与4列、第3与4列也是如此。第1列和第4列在第2、3行重叠：$\sum_iS_{i1}S_{i4}^* = \tfrac12[j\cdot1 + 1\cdot(-j)] = 0$；第2列和第3列在第1、4行重叠：$\tfrac12[j\cdot1 + 1\cdot(-j)] = 0$。进入端口1的功率在端口2（相位$90^\circ$）和端口3（相位$0^\circ$）之间平均分配，没有功率到达端口4，端口4是**隔离的**。这就是[[rf-microwave/passive-microwave-components]]中的正交混合网络（分支线耦合器）：四端口网络摆脱了三端口网络的不可能性。
:::
:::

::: exercise 有反射时级联的增益 {level=3}
反射系数为$\Gamma_S$的信号源驱动以$\Gamma_L$为终端的二端口网络$\mathbf S$。用梅森公式证明，送到负载的波与源波之比为
$$
\frac{b_2}{b_s} = \frac{S_{21}}{(1 - \Gamma_SS_{11})(1 - S_{22}\Gamma_L) - \Gamma_S\Gamma_LS_{12}S_{21}} ,
$$
并且当信号源和负载都匹配时它化为$S_{21}$。
::: solution
从$b_s$到$b_2$唯一的通路是$b_s\to a_1\to b_2$，增益为$S_{21}$；它与每个回路都接触（它含有位于输入回路和外回路中的$a_1$，以及位于输出回路中的$b_2$），所以$\Delta_1 = 1$。回路为$L_1 = \Gamma_SS_{11}$、$L_2 = S_{22}\Gamma_L$和$L_3 = \Gamma_SS_{21}\Gamma_LS_{12}$，其中只有$L_1$和$L_2$互不接触。所以$\Delta = 1 - L_1 - L_2 - L_3 + L_1L_2 = (1 - \Gamma_SS_{11})(1 - S_{22}\Gamma_L) - \Gamma_S\Gamma_LS_{12}S_{21}$，且$b_2/b_s = S_{21}/\Delta$。当$\Gamma_S = \Gamma_L = 0$时，$\Delta = 1$，比值为$S_{21}$。这个表达式是[[rf-microwave/rf-amplifiers]]中转换功率增益的核心。
:::
:::
