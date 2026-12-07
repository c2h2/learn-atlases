音频放大器的各级之间有一个耦合电容，它让音乐通过而隔断直流偏置。在一根长电源电缆的末端，电动机所得到的电压比变电站送出的略低，因为电缆除了电阻还有电感。传感器的输出网络在信号到达转换器之前会使其相位偏移。要设计其中任何一个，你都需要求出含多个电源、多个网孔、电阻电容电感混杂的电路在正弦稳态下的节点电压与支路电流。

好消息是你已经会了。在[[circuits-2/sinusoids-phasors]]中我们发现，在单一频率下，每个元件都服从$\mathbf V = Z\mathbf I$，并且基尔霍夫定律对相量成立。[[circuits-1/nodal-mesh]]与[[circuits-1/network-theorems]]中的直流方法所依赖的事实仅此而已。因此节点分析与网孔分析、叠加定理、电源等效变换以及戴维南定理和诺顿定理全都可以照搬过来，只是用复数代替实数。本课在相量域中逐一演示这些方法，指出复数版本需要格外小心的少数几处（多个频率、受控源、相位的含义），并练习一个让复数运算保持可靠的习惯：用元件定律或基尔霍夫定律检验每一个答案。

## 从直流方法到相量方法

::: theorem 直流方法在相量域中成立 {#thm-ac}
考虑单一角频率$\omega$下处于正弦稳态的线性电路，把每个元件替换为它在$\omega$下的阻抗，把每个独立源替换为它的相量。则节点分析、网孔分析、分压与分流公式、串并联化简与星形–三角形化简、电源等效变换、叠加定理以及戴维南定理和诺顿定理，都与在电阻电路中完全一样成立，只需把电阻换成阻抗、电导换成导纳、实数电源值换成相量。
:::

::: proof
每一个直流结果都只由三样东西推出：KCL、KVL，以及线性的元件定律——电阻的$v = Ri$，受控源的$v = r\,i_x$、$i = g\,v_x$等。在相量域中，KCL与KVL由[[circuits-2/sinusoids-phasors#thm-kirchhoff]]成立，而每个元件定律都具有同样的线性形式$\mathbf V = Z\mathbf I$，只是$Z$为复数。推导只用到系数的加、乘、除，而这是任何域中都有的运算。由于复数构成一个域，每一步在复系数下仍然有效，每一个结论也同样有效。
:::

这个定理有一个始终存在的条件：**一次只处理一个频率**。阻抗依赖于$\omega$，所以含不同频率电源的电路在每个频率下是不同的相量域电路。我们将在叠加定理部分回到这种情形。

还有一点关于记号。在相量域中，节点电压与网孔电流是复数未知量，$n$个复数方程构成的方程组等价于$2n$个实数方程。手算时，两个复数未知量还算轻松；再多就要用计算器或写几行支持复数运算的代码。不过其结构正是你所熟悉的。

### 分压与分流

::: proposition 交流分压与分流公式 {#prop-acdiv}
对跨接在电压$\mathbf V$上的两个串联阻抗$Z_1$与$Z_2$，$Z_2$两端的电压为

$$
\mathbf V_2 = \frac{Z_2}{Z_1 + Z_2}\,\mathbf V.
$$

对承载总电流$\mathbf I$的两个并联导纳$Y_1$与$Y_2$，$Y_1$中的电流为

$$
\mathbf I_1 = \frac{Y_1}{Y_1 + Y_2}\,\mathbf I = \frac{Z_2}{Z_1 + Z_2}\,\mathbf I.
$$
:::

::: proof
串联时，$\mathbf I = \mathbf V/(Z_1 + Z_2)$，$\mathbf V_2 = Z_2\mathbf I$。并联时，$\mathbf V = \mathbf I/(Y_1 + Y_2)$，$\mathbf I_1 = Y_1\mathbf V$；分子分母同乘$Z_1Z_2$即得阻抗形式。
:::

分压比与分流比是复数，所以分压器既能缩放幅值，也能**移动相位**；而当电抗符号相反时，这个“分数”的模可以大于1。

::: example 分流 {#ex-divider}
电流$\mathbf I = 1\angle0^\circ\,\mathrm A$流入一个$10\,\Omega$电阻与一个阻抗为$-j10\,\Omega$的电容的并联组合。求各支路电流。
::: solution
导纳为$Y_R = 0.1\,\mathrm S$与$Y_C = 1/(-j10) = j0.1\,\mathrm S$。由[[#prop-acdiv]]，

$$
\mathbf I_C = \frac{j0.1}{0.1 + j0.1}\,(1\angle0^\circ) = \frac{0.1\angle90^\circ}{0.1414\angle45^\circ} = 0.707\angle45^\circ = 0.5 + j0.5\,\mathrm A,
$$

而$\mathbf I_R = \mathbf I - \mathbf I_C = 0.5 - j0.5 = 0.707\angle-45^\circ\,\mathrm A$。每条支路都流过$0.707\,\mathrm A$，而$0.707 + 0.707 = 1.414 \ne 1$：两支路电流相差$90^\circ$（电阻电流与公共电压同相，电容电流超前它$90^\circ$），它们按相量相加。由于两个导纳的模相等，电流在模上平分；两个相等电阻构成的直流分流器同样平分，但各为$0.5\,\mathrm A$。
:::
:::

## 节点分析法

::: algorithm 相量域中的节点分析法 {#alg-nodal}
1. 在电源频率下把电路转换到相量域。
2. 选定参考节点，把其余节点电压相量记为$\mathbf V_1, \dots, \mathbf V_n$。
3. 对每个非参考节点列KCL：经阻抗流出的电流$(\mathbf V_k - \mathbf V_m)/Z_{km}$之和等于流入的电源电流。两个非参考节点之间的电压源按**超节点**处理，与[[circuits-1/nodal-mesh]]中完全相同。
4. 求解复线性方程组$\mathbf Y\,\mathbf v = \mathbf i_s$，并把答案转换回时间函数。
:::

没有受控源时，**导纳矩阵**$\mathbf Y$与电阻电路的电导矩阵具有相同的模式：第$k$个对角元是连接到节点$k$的所有导纳之和，非对角元$(k, m)$是节点$k$与$m$之间导纳的负值。它是对称的，但其元素是复数。

::: example 一个未知节点 {#ex-acnode}
某节点经阻抗为$-j20\,\Omega$的电容接到电源$\mathbf V_s = 10\angle0^\circ\,\mathrm V$，并经$10\,\Omega$电阻接到参考节点。求节点电压$\mathbf V$。
::: solution
节点处的KCL，以流出为正：

$$
\frac{\mathbf V - 10}{-j20} + \frac{\mathbf V}{10} = 0.
$$

由$1/(-j20) = j0.05\,\mathrm S$，这就是$\mathbf V(0.1 + j0.05) = j0.5$，故

$$
\mathbf V = \frac{j0.5}{0.1 + j0.05} = \frac{j0.5\,(0.1 - j0.05)}{0.1^2 + 0.05^2} = \frac{0.025 + j0.05}{0.0125} = 2 + j4 = 4.47\angle63.43^\circ\,\mathrm V.
$$

用元件定律检验：电容电流为$(10 - 2 - j4)\times j0.05 = 0.2 + j0.4\,\mathrm A$，电阻电流为$(2 + j4)/10 = 0.2 + j0.4\,\mathrm A$，二者相等，符合KCL。节点电压超前电源$63.4^\circ$：这是输出取自电阻两端的$RC$高通电路，输出超前。
:::
:::

::: example 由时域描述求两个节点 {#ex-nodal2}
电流源$i_s(t) = 2\cos(1000t)\,\mathrm A$向节点1注入电流。节点1经$R_1 = 10\,\Omega$接参考节点，并经电感$L = 10\,\mathrm{mH}$接节点2。节点2经电容$C = 50\,\mathrm{\mu F}$与$R_2 = 20\,\Omega$的并联接参考节点。求$v_1(t)$与$v_2(t)$。
::: solution
在$\omega = 1000\,\mathrm{rad/s}$下：$Z_L = j10\,\Omega$，故$Y_L = -j0.1\,\mathrm S$；$Z_C = -j20\,\Omega$，故$Y_C = j0.05\,\mathrm S$；且$\mathbf I_s = 2\angle0^\circ\,\mathrm A$。两个节点处的KCL：

$$
\begin{aligned}
\text{节点 1：}\quad & \frac{\mathbf V_1}{10} + \frac{\mathbf V_1 - \mathbf V_2}{j10} = 2,\\
\text{节点 2：}\quad & \frac{\mathbf V_2 - \mathbf V_1}{j10} + \frac{\mathbf V_2}{-j20} + \frac{\mathbf V_2}{20} = 0.
\end{aligned}
$$

写成矩阵形式，

$$
\begin{bmatrix} 0.1 - j0.1 & j0.1\\ j0.1 & 0.05 - j0.05 \end{bmatrix}\begin{bmatrix}\mathbf V_1\\ \mathbf V_2\end{bmatrix} = \begin{bmatrix}2\\ 0\end{bmatrix}.
$$

（节点2的对角元为$-j0.1 + j0.05 + 0.05 = 0.05 - j0.05$。）行列式为$(0.1 - j0.1)(0.05 - j0.05) - (j0.1)^2 = -j0.01 + 0.01 = 0.01 - j0.01$。由克拉默法则，

$$
\mathbf V_1 = \frac{2(0.05 - j0.05)}{0.01 - j0.01} = 10\angle0^\circ\,\mathrm V, \qquad \mathbf V_2 = \frac{-j0.2}{0.01 - j0.01} = 10 - j10 = 14.14\angle-45^\circ\,\mathrm V.
$$

故$v_1(t) = 10\cos(1000t)\,\mathrm V$，$v_2(t) = 14.14\cos(1000t - 45^\circ)\,\mathrm V$。

检验节点1处的KCL：电阻取$\mathbf V_1/10 = 1\,\mathrm A$，电感取$(\mathbf V_1 - \mathbf V_2)/(j10) = j10/(j10) = 1\,\mathrm A$，合计$2\,\mathrm A$。远端节点的电压振幅比被驱动的节点更大：节点2处的电感与电容发生了部分谐振，这在纯电阻网络中是不可能的。
:::
:::

## 网孔分析法

::: algorithm 相量域中的网孔分析法 {#alg-mesh}
1. 把电路转换到相量域。检查它是否为平面电路。
2. 为每个网孔指定一个顺时针的网孔电流相量$\mathbf I_1, \dots, \mathbf I_m$。
3. 沿每个网孔列KVL：电压降$Z(\mathbf I_k - \mathbf I_{\text{相邻}})$之和等于沿$\mathbf I_k$方向驱动电流的电源电压之和。两个网孔共用的电流源构成**超网孔**。
4. 求解$\mathbf Z\,\mathbf i = \mathbf v_s$，并以网孔电流之差得到支路电流。
:::

::: example 一个网孔以及KVL检验 {#ex-acmesh}
电源$\mathbf V_s = 12\angle0^\circ\,\mathrm V$驱动一个$10\,\Omega$电阻与一个阻抗为$j8\,\Omega$的电感的串联。求电流以及每个元件两端的电压，并验证KVL。
::: solution
$Z = 10 + j8 = 12.81\angle38.66^\circ\,\Omega$，故

$$
\mathbf I = \frac{12\angle0^\circ}{12.81\angle38.66^\circ} = 0.937\angle-38.66^\circ\,\mathrm A.
$$

于是$\mathbf V_R = 10\,\mathbf I = 9.37\angle-38.66^\circ = 7.32 - j5.85\,\mathrm V$，$\mathbf V_L = j8\,\mathbf I = 7.50\angle51.34^\circ = 4.68 + j5.85\,\mathrm V$。二者之和为$12.00 + j0.00\,\mathrm V$，即电源电压，正如KVL所要求的。两个元件电压恰好相差$90^\circ$，所以它们的模按平方相加：$9.37^2 + 7.50^2 = 144 = 12^2$。
:::
:::

::: widget complexplane
mode: sum
z: 1.829, -1.463
w: 1.171, 1.463
caption: 网孔例题的相量图，以$4\,\mathrm V$为单位：$z$是$\mathbf V_R$，$w$是$\mathbf V_L$，二者之和是电源$\mathbf V_s = 3$个单位$= 12\angle0^\circ\,\mathrm V$。两个元件电压相互垂直，因为电阻电压与电流同相，而电感电压超前电流$90^\circ$。拖动$w$并使其保持与$z$垂直，观察和的变化：这正是随着频率（以及随之变化的电抗）改变时电压的重新分配方式。
:::

::: example 两个网孔 {#ex-mesh2}
电源$v_s(t) = 20\cos(500t)\,\mathrm V$驱动网孔1，网孔1由电源、$R_1 = 4\,\Omega$和电容$C = 500\,\mathrm{\mu F}$组成。电容与网孔2共用，网孔2中还有电感$L = 16\,\mathrm{mH}$与$R_2 = 4\,\Omega$。求网孔电流以及电容电流随时间的表达式。
::: solution
在$\omega = 500\,\mathrm{rad/s}$下：$Z_C = 1/(j\times500\times5\times10^{-4}) = -j4\,\Omega$，$Z_L = j(500)(0.016) = j8\,\Omega$。取顺时针网孔电流，

$$
\begin{aligned}
\text{网孔 1：}\quad & (4 - j4)\mathbf I_1 - (-j4)\mathbf I_2 = 20,\\
\text{网孔 2：}\quad & -(-j4)\mathbf I_1 + (-j4 + j8 + 4)\mathbf I_2 = 0,
\end{aligned}
\qquad\text{即}\qquad
\begin{bmatrix} 4 - j4 & j4\\ j4 & 4 + j4\end{bmatrix}\begin{bmatrix}\mathbf I_1\\ \mathbf I_2\end{bmatrix} = \begin{bmatrix}20\\ 0\end{bmatrix}.
$$

行列式为$(4 - j4)(4 + j4) - (j4)^2 = 32 + 16 = 48$。因此

$$
\mathbf I_1 = \frac{20(4 + j4)}{48} = 1.667 + j1.667 = 2.357\angle45^\circ\,\mathrm A, \qquad \mathbf I_2 = \frac{-j4\times20}{48} = -j1.667 = 1.667\angle-90^\circ\,\mathrm A.
$$

电容电流（向下，即$\mathbf I_1$的方向）为$\mathbf I_1 - \mathbf I_2 = 1.667 + j3.333 = 3.727\angle63.43^\circ\,\mathrm A$。在时域中：

$$
i_1(t) = 2.357\cos(500t + 45^\circ)\,\mathrm A, \quad i_2(t) = 1.667\cos(500t - 90^\circ)\,\mathrm A, \quad i_C(t) = 3.727\cos(500t + 63.43^\circ)\,\mathrm A.
$$

检验网孔2的KVL：$-j4(\mathbf I_2 - \mathbf I_1) + (4 + j8)\mathbf I_2 = (-j4)(-1.667 - j3.333) + (4 + j8)(-j1.667) = (-13.33 + j6.667) + (13.33 - j6.667) = 0$。电容中的电流比电源提供的还大，原因同样是符号相反的电抗。
:::
:::

::: remark 节点法还是网孔法？
选择方式与直流电路相同：数一数未知量。节点分析每个非参考节点需要一个方程，每个电压源减少一个；网孔分析每个网孔需要一个方程，每个电流源减少一个。在相量域中还多了一层考虑：串联阻抗相加，并联导纳相加，所以元件多为并联时宜用节点分析，多为串联时宜用网孔分析。电路仿真器总是使用（修正）节点分析，因为它对非平面电路也适用。
:::

## 叠加定理与电源等效变换

相量域中的叠加与直流中相同：每次只接通一个独立源（电压源换成短路，电流源换成开路），求解，再把各响应相加。当所有电源频率相同时，可以把**相量**相加。

::: example 单一频率下的叠加 {#ex-acsupp}
某节点经$10\,\Omega$电阻接到电源$\mathbf V_1 = 10\angle0^\circ\,\mathrm V$，经阻抗为$-j20\,\Omega$的电容接到电源$\mathbf V_2 = 6\angle90^\circ\,\mathrm V$，并经另一个$10\,\Omega$电阻接到参考节点。分别直接求解和用叠加定理求节点电压$\mathbf V$。
::: solution
直接求解，节点处的KCL：

$$
\frac{\mathbf V - 10}{10} + \frac{\mathbf V - j6}{-j20} + \frac{\mathbf V}{10} = 0.
$$

由$1/(-j20) = j0.05$，这就是$\mathbf V(0.2 + j0.05) = 1 + j6\times j0.05 = 1 - 0.3 = 0.7$，故

$$
\mathbf V = \frac{0.7}{0.2 + j0.05} = 3.294 - j0.824 = 3.40\angle-14.04^\circ\,\mathrm V.
$$

用叠加定理：两个电源都短路时，从节点到参考节点的总导纳为$Y = 0.1 + j0.05 + 0.1 = 0.2 + j0.05\,\mathrm S$。只接通$\mathbf V_1$时，注入的短路电流为$10\times0.1 = 1\,\mathrm A$，$\mathbf V' = 1/Y = 4.706 - j1.176\,\mathrm V$。只接通$\mathbf V_2$时，注入电流为$j6\times j0.05 = -0.3\,\mathrm A$，$\mathbf V'' = -0.3/Y = -1.412 + j0.353\,\mathrm V$。二者之和为$3.294 - j0.824\,\mathrm V$，与直接求解的结果相同。
:::
:::

当电源具有**不同频率**时，叠加就不是可有可无的了：它是能够使用相量的唯一途径。

::: example 直流源与交流源同时作用 {#ex-multifreq}
电源$v_s(t) = 12 + 6\cos(2000t)\,\mathrm V$驱动一个$30\,\Omega$电阻与一个$20\,\mathrm{mH}$电感的串联。求电流$i(t)$。
::: solution
把电源看作两个串联的电源，一个在$\omega = 0$，一个在$\omega = 2000\,\mathrm{rad/s}$，对每一个分别求解一次电路。

在直流下电感是短路（$Z_L = j\omega L = 0$）：$I_0 = 12/30 = 0.4\,\mathrm A$。

在$2000\,\mathrm{rad/s}$下，$Z_L = j(2000)(0.02) = j40\,\Omega$，$Z = 30 + j40 = 50\angle53.13^\circ\,\Omega$：$\mathbf I_1 = 6\angle0^\circ/50\angle53.13^\circ = 0.12\angle-53.13^\circ\,\mathrm A$。

把**时间函数**相加：

$$
i(t) = 0.4 + 0.12\cos(2000t - 53.13^\circ)\,\mathrm A.
$$

把“相量”$0.4$与$0.12\angle-53.13^\circ$加成一个复数是没有意义的，因为它们以不同的速度旋转。
:::
:::

::: quiz
某电路含电源$5\cos(100t)\,\mathrm V$与电源$5\cos(300t)\,\mathrm V$。下列哪种做法能得到某支路正确的稳态电流？
- [ ] 把电源相量加成$10\angle0^\circ\,\mathrm V$，在$\omega = 200\,\mathrm{rad/s}$下求解一次。
- [ ] 在两个电源都接通的情况下，于$\omega = 100\,\mathrm{rad/s}$求解一次，然后把相量相加。
- [x] 只接通第一个电源，在$100\,\mathrm{rad/s}$下求解；只接通第二个电源，在$300\,\mathrm{rad/s}$下求解；然后把两个时间函数相加。
- [ ] 在两个频率下分别求解，然后把两个电流相量相加。
::: solution
每个阻抗都依赖于$\omega$，所以每个电源都必须在它自己的相量域电路中处理，同时关闭另一个电源。两个答案是不同频率的正弦量，只能作为时间函数相加；它们的和不是正弦量，没有单一的相量。
:::
:::

::: warning 电源等效变换保持方向与阻抗不变 {#warn-acst}
电压源$\mathbf V_s$串联$Z$，在其端子上等效于电流源$\mathbf I_s = \mathbf V_s/Z$并联**同一个**$Z$，电流箭头指向电压源$+$端所在的端子。常见的错误有两个。一是除以$\abs Z$而不是$Z$，这样模是对的，相位却错了。二是忘记阻抗在两种形式中是同一个复数：把它改画成并联时，不要把$-j20\,\Omega$变成$+j20\,\Omega$，也不要变成$1/(-j20)$。要检验一次变换，就计算两种形式的开路电压与短路电流；它们必须一致。
:::

## 戴维南等效与诺顿等效

::: theorem 相量域中的戴维南定理与诺顿定理 {#thm-thevenin-ac}
在单一频率下，任何线性二端网络在其端子上都等效于电压源$\mathbf V_{\text{th}}$串联阻抗$Z_{\text{th}}$，也等效于电流源$\mathbf I_{\text{N}}$并联$Z_{\text{th}}$，其中

- $\mathbf V_{\text{th}}$是端子处的开路电压相量，
- $\mathbf I_{\text{N}}$是短路电流相量，
- $Z_{\text{th}} = \mathbf V_{\text{th}}/\mathbf I_{\text{N}}$；若网络中没有受控源，它也等于关闭所有独立源后从端子看进去的阻抗。
:::

由[[#thm-ac]]，证明就是[[circuits-1/network-theorems]]中的证明，只是换成复数量：用测试电流驱动端子，用叠加定理把端电压分成由内部电源引起的部分（开路电压）与由测试电流引起的部分（与测试电流成正比，比例常数为$Z_{\text{th}}$）。等效电路只在计算它的那个频率下有效，在其他频率下都不成立。

::: example RC分压器的戴维南等效 {#ex-acthev}
电源$\mathbf V_s = 12\angle0^\circ\,\mathrm V$（峰值）与一个$10\,\Omega$电阻和一个阻抗为$-j20\,\Omega$的电容串联。求电容两端端子处的戴维南等效与诺顿等效。
::: solution
开路电压由分压公式得出：

$$
\mathbf V_{\text{th}} = 12\times\frac{-j20}{10 - j20} = 12\times\frac{-j20\,(10 + j20)}{10^2 + 20^2} = 12\times\frac{400 - j200}{500} = 9.6 - j4.8 = 10.73\angle-26.57^\circ\,\mathrm V.
$$

把电源短路后，电阻与电容在端子间并联：

$$
Z_{\text{th}} = \frac{1}{0.1 + j0.05} = \frac{0.1 - j0.05}{0.0125} = 8 - j4\,\Omega = 8.94\angle-26.57^\circ\,\Omega.
$$

短路电流是电容被短路时的电源电流，$\mathbf I_{\text{N}} = 12/10 = 1.2\angle0^\circ\,\mathrm A$，而确实有$\mathbf V_{\text{th}}/Z_{\text{th}} = 10.73\angle-26.57^\circ/8.94\angle-26.57^\circ = 1.2\angle0^\circ\,\mathrm A$。该网络等效于$9.6 - j4.8\,\mathrm V$串联$8 - j4\,\Omega$；[[circuits-2/ac-power]]将求出能从中取得最大功率的负载。
:::
:::

::: example 含受控源的戴维南阻抗 {#ex-thev-dep}
电源$\mathbf V_s = 10\angle0^\circ\,\mathrm V$驱动电流$\mathbf I_x$经$R_1 = 4\,\Omega$流入节点$a$。阻抗为$-j4\,\Omega$的电容连接节点$a$与参考节点$b$，一个值为$2\mathbf I_x$的电流控制电流源从$b$向$a$注入电流。求端子$a$–$b$处的戴维南等效。
::: solution
**开路。** 节点$a$处的KCL：到达的电流$\mathbf I_x + 2\mathbf I_x$经电容流出，故$3\mathbf I_x = \mathbf V/(-j4) = j\mathbf V/4$，其中$\mathbf I_x = (10 - \mathbf V)/4$。因此$3(10 - \mathbf V) = j\mathbf V$，且

$$
\mathbf V_{\text{th}} = \frac{30}{3 + j} = 9 - j3 = 9.49\angle-18.43^\circ\,\mathrm V.
$$

**短路。** 把$a$与$b$短接后，电容上没有电压，$\mathbf I_x = 10/4 = 2.5\,\mathrm A$，短路线中流过$\mathbf I_{\text{N}} = 3\mathbf I_x = 7.5\,\mathrm A$。因此

$$
Z_{\text{th}} = \frac{\mathbf V_{\text{th}}}{\mathbf I_{\text{N}}} = \frac{9 - j3}{7.5} = 1.2 - j0.4\,\Omega.
$$

**用测试源检验。** 关闭$\mathbf V_s$（只关闭独立源），在$a$处施加电压$\mathbf V$。则$\mathbf I_x = -\mathbf V/4$，测试电流为$\mathbf I_t = j\mathbf V/4 - 3\mathbf I_x = \mathbf V(3 + j)/4$，故$Z_{\text{th}} = 4/(3 + j) = 1.2 - j0.4\,\Omega$，与前面相同。若只是把无源元件组合起来，$4\,\Omega \parallel -j4\,\Omega = 2 - j2\,\Omega$，那就错了：受控源必须保持接通。
:::
:::

::: quiz
有效值$230\,\mathrm V$、$50\,\mathrm{Hz}$的电源驱动一个$10\,\Omega$电阻与一个$100\,\mathrm{\mu F}$电容的串联。电流有效值是多少？
- [x] 约$6.9\,\mathrm A$
- [ ] 约$23\,\mathrm A$
- [ ] 约$7.2\,\mathrm A$
- [ ] 约$5.6\,\mathrm A$
::: solution
$\abs{Z_C} = 1/(\omega C) = 1/(2\pi\times50\times10^{-4}) = 31.83\,\Omega$，故$\abs Z = \sqrt{10^2 + 31.83^2} = 33.36\,\Omega$，$I = 230/33.36 = 6.89\,\mathrm A$（有效值）。$23\,\mathrm A$忽略了电容；$7.2\,\mathrm A$忽略了电阻（$230/31.83$）；$5.6\,\mathrm A$把模$10 + 31.83$直接相加，而没有按复数合成。
:::
:::

::: example 设计：相位滞后网络及其负载 {#ex-lag-design}
某传感器接口需要一个$400\,\mathrm{Hz}$、相位延迟$60^\circ$的信号。使用一个串联$10\,\mathrm{k\Omega}$电阻与一个并联电容，输出取自电容两端。(a) 从E12系列中选择$C$。(b) 输出接到一个$47\,\mathrm{k\Omega}$的输入端。此时得到多大的相移？应如何改变$C$以恢复$60^\circ$？
::: solution
(a) 空载时，输出为$\mathbf V_{\text{in}}/(1 + j\omega RC)$，相位为$-\tan^{-1}(\omega RC)$。要得到$60^\circ$，$\omega RC = \tan60^\circ = 1.732$，故

$$
C = \frac{1.732}{(2\pi\times400)(10^4)} = 68.9\,\mathrm{nF}.
$$

E12值$68\,\mathrm{nF}$给出$\omega RC = 1.709$，相位为$-59.7^\circ$，振幅比为$1/\sqrt{1 + 1.709^2} = 0.505$。

(b) 由[[#thm-thevenin-ac]]，负载所见的网络是$\mathbf V_{\text{th}} = \mathbf V_{\text{in}}/(1 + j\omega RC) = 0.505\angle-59.67^\circ\,\mathbf V_{\text{in}}$串联$Z_{\text{th}} = R\parallel Z_C = R/(1 + j\omega RC) = 2550 - j4359\,\Omega$。取$R_L = 47\,\mathrm{k\Omega}$，

$$
\mathbf V_L = \mathbf V_{\text{th}}\,\frac{R_L}{R_L + Z_{\text{th}}} = \frac{\mathbf V_{\text{in}}}{1 + R/R_L + j\omega RC} = 0.477\angle-54.64^\circ\,\mathbf V_{\text{in}}.
$$

负载使相移减少了$5^\circ$。要恢复$60^\circ$，需要$\omega RC/(1 + R/R_L) = \tan60^\circ$，故$C = 1.732\times1.213/(2\pi\times400\times10^4) = 83.6\,\mathrm{nF}$；E12值$82\,\mathrm{nF}$给出$-59.5^\circ$，振幅为$0.418$。另一种办法是用电压跟随器（[[circuits-1/operational-amplifiers]]）缓冲输出，它极高的输入阻抗使空载设计保持不变。
:::
:::

::: widget plot
f: 1/sqrt((1 + 10/RL)^2 + (2*pi*x*1e4*68e-9)^2); -atan(2*pi*x*1e4*68e-9/(1 + 10/RL))/(pi/2)
x: 0, 2000
y: -1.1, 1.1
sliders: RL=47:5:500:1
hlines: -0.6667
labels: \lvert\mathbf V_L/\mathbf V_{\text{in}}\rvert; \text{相位}/90^\circ
caption: 设计例题中的滞后网络（$R = 10\,\mathrm{k\Omega}$，$C = 68\,\mathrm{nF}$）接负载$R_L$（滑块，以kΩ计），横轴为以赫兹计的频率。下方曲线是相位除以$90^\circ$，所以$-0.667$处的虚线标出$-60^\circ$。在$R_L = 500\,\mathrm{k\Omega}$时，相位曲线在$400\,\mathrm{Hz}$附近穿过$-60^\circ$；把$R_L$朝$5\,\mathrm{k\Omega}$减小，可见随着负载从戴维南阻抗中取用电流，增益与相移都在下降。
:::

## 检验相量答案

复数运算有许多出小错的机会：$j$的符号、反正切的象限、对错误的部分取倒数。下面四种检验几乎能发现所有这类错误。

1. **元件定律。** 选一个元件，由其电流用$\mathbf V = Z\mathbf I$算出电压，并与节点电压之差比较。
2. **求解中未用到的基尔霍夫定律：** 节点法求解后检验某网孔的KVL，网孔法求解后检验某节点的KCL，都用直角坐标形式进行。
3. **极限。** 令$\omega \to 0$（电感短路、电容开路）或$\omega \to \infty$（相反），检查答案是否趋于显而易见的直流值或高频值。
4. **相位方向。** 容性支路使电流超前；感性支路使电流滞后。若$RC$低通的输出超前于输入，那就一定有错。

::: application 交流馈线上的线路压降
配电馈线既有电阻也有感抗，二者通常大小相当。对阻抗为$Z_\ell = 0.2 + j0.3\,\Omega$的馈线，它向电压为$\mathbf V_L = 230\angle0^\circ\,\mathrm V$（有效值）的负载输送$\mathbf I = 100\angle-30^\circ\,\mathrm A$（有效值），KVL给出送端电压$\mathbf V_S = \mathbf V_L + Z_\ell\mathbf I = 230 + (0.3606\angle56.31^\circ)(100\angle-30^\circ) = 262.3 + j16.0 = 262.8\angle3.49^\circ\,\mathrm V$。电压在模上的降落为$32.8\,\mathrm V$，远大于相同大小但与电压同相的电流所造成的降落（$\mathbf V_S = 250.0 + j30.0$，$\abs{\mathbf V_S} = 251.8\,\mathrm V$）：滞后电流流过感性线路要付出电压代价。这一相量计算是[[power-systems]]中电压调整的基础，也是[[circuits-2/ac-power]]中主张进行功率因数校正的依据。
:::

::: history
网络定理是为直流电路发现的，一旦阻抗成为复数，它们就被搬到了交流电路中。亥姆霍兹（Hermann von Helmholtz）于1853年提出了等效电源的思想，法国电报工程师戴维南（Léon Charles Thévenin）于1883年将其作为导体网络的一般定理发表。电流源形式的对偶在1926年被两人独立描述：贝尔实验室的诺顿（Edward Lawry Norton）在一份内部备忘录中，西门子公司的迈尔（Hans Ferdinand Mayer）也提出了它。肯内利（Arthur Kennelly）——他1893年的论文把阻抗作为复数量处理——于1899年发表了星形–三角形变换。随着斯坦梅茨的符号法普遍使用，这些都成了正弦稳态的工具；而写成复导纳矩阵的节点法表述，自SPICE（1973年）以来一直是每个电路仿真器中交流分析的核心。
:::

## 后续内容

本课的方法是本课程其余部分的工作工具。[[circuits-2/ac-power]]用戴维南等效求出吸收最大平均功率的负载，并用上面馈线的KVL来论证功率因数校正。[[circuits-2/three-phase-circuits]]把对称三相系统化为一个用这些方法求解的单相电路。[[circuits-2/magnetically-coupled-circuits]]在网孔方程中加入互感。在[[circuits-2/frequency-response]]中，分压比成为$\omega$的传递函数；在[[circuits-2/two-port-networks]]中，戴维南的思想被推广到具有两对端子的网络。

::: summary
- 在单一频率下，节点分析与网孔分析、分压与分流、电源等效变换、叠加定理以及戴维南定理和诺顿定理，都在相量域中借助阻抗、导纳与复数电源相量成立。
- 不含受控源的电路，其导纳（节点）矩阵是对称的复矩阵；两个未知量手算，更多则用计算机求解。
- 复数分压比既缩放又移相；电抗符号相反时，支路量可以超过电源。
- 不同频率的电源必须用叠加定理处理：每个频率用该频率下的阻抗求解一次，然后把时间函数相加，绝不能把相量相加。
- 总有$Z_{\text{th}} = \mathbf V_{\text{oc}}/\mathbf I_{\text{sc}}$；含受控源时，要让受控源保持接通，并使用测试源或开路–短路这一对量。
- 给网络加负载会改变其输出的相位与幅值；戴维南等效可以预测改变多少。
- 用元件定律、未用过的基尔霍夫定律、直流与高频极限以及预期的相位方向检验每个结果。
:::

## 习题

::: exercise 电容的导纳 {level=1 check="2*pi*159*1e-6"}
求$1\,\mathrm{\mu F}$电容在$159\,\mathrm{Hz}$下的导纳。填入其模（以西门子计）。
::: solution
$Y_C = j\omega C = j(2\pi\times159)(10^{-6}) = j0.999\times10^{-3}\,\mathrm S$，模约为$1\,\mathrm{mS}$。（在$159\,\mathrm{Hz}$下，$\omega \approx 1000\,\mathrm{rad/s}$。）
:::
:::

::: exercise 并联导纳 {level=1 check="sqrt(0.2^2+0.1^2)"}
一个$5\,\Omega$电阻与一个电纳为$0.1\,\mathrm S$的电容并联。求总导纳的模（以西门子计），以及该组合的阻抗。
::: solution
$Y = 0.2 + j0.1\,\mathrm S$，$\abs Y = \sqrt{0.2^2 + 0.1^2} = 0.224\,\mathrm S$。阻抗为$Z = 1/Y = (0.2 - j0.1)/0.05 = 4 - j2\,\Omega$。
:::
:::

::: exercise 串联阻抗 {level=1 check="sqrt(164)"}
一个$10\,\Omega$电阻与一个电抗为$8\,\Omega$的电感串联，由$12\angle0^\circ\,\mathrm V$驱动。求总阻抗的模（以欧姆计）。
::: solution
$\abs Z = \sqrt{10^2 + 8^2} = \sqrt{164} = 12.81\,\Omega$，电流振幅为$12/12.81 = 0.937\,\mathrm A$。
:::
:::

::: exercise 分压器的戴维南等效 {level=2 check="3*sqrt(2)"}
电源$6\angle0^\circ\,\mathrm V$与一个$4\,\Omega$电阻和一个阻抗为$-j4\,\Omega$的电容串联。求电容两端的戴维南等效。填入$\abs{\mathbf V_{\text{th}}}$（以伏计）。
::: hint
$\mathbf V_{\text{th}}$是分压器的输出；$Z_{\text{th}}$是电阻与电容的并联。
:::
::: solution
$\mathbf V_{\text{th}} = 6\times\dfrac{-j4}{4 - j4} = 6\times\dfrac{-j4(4 + j4)}{32} = 6(0.5 - j0.5) = 3 - j3 = 4.24\angle-45^\circ\,\mathrm V$，$Z_{\text{th}} = 1/(0.25 + j0.25) = 2 - j2\,\Omega$。检验：$\mathbf I_{\text{N}} = 6/4 = 1.5\,\mathrm A$，且$(3 - j3)/(2 - j2) = 1.5$。
:::
:::

::: exercise 分流 {level=2 check="1/sqrt(2)"}
$1\angle0^\circ\,\mathrm A$的电流在并联的$10\,\Omega$电阻与阻抗为$-j10\,\Omega$的电容之间分配。求电容电流的振幅（以安计）及其相位。
::: solution
$\mathbf I_C = \dfrac{j0.1}{0.1 + j0.1} = 0.5 + j0.5 = 0.707\angle45^\circ\,\mathrm A$。振幅为$1/\sqrt2 = 0.707\,\mathrm A$，超前总电流$45^\circ$。
:::
:::

::: exercise 带槽路的节点 {level=2 check="40"}
某节点经阻抗为$-j10\,\Omega$的电容由电源$20\angle0^\circ\,\mathrm V$供电，并经并联的$20\,\Omega$电阻与阻抗为$j10\,\Omega$的电感接到参考节点。求节点电压。填入其模（以伏计）。
::: hint
用导纳列KCL，并合并含$\mathbf V$的项。
:::
::: solution
KCL：$(\mathbf V - 20)\,j0.1 + \mathbf V(0.05 - j0.1) = 0$。$j0.1$项相消，剩下$0.05\,\mathbf V = j2$，故$\mathbf V = j40 = 40\angle90^\circ\,\mathrm V$。节点电压是电源振幅的两倍：电容与电感的电抗大小相等、符号相反，所以从电阻看去，电源就像一个理想电流源$20/(-j10) = j2\,\mathrm A$，并且它全部流过$20\,\Omega$电阻。检验：电阻中流过$j40/20 = j2\,\mathrm A$，电感中$j40/(j10) = 4\,\mathrm A$，电容中$(20 - j40)\,j0.1 = 4 + j2\,\mathrm A$，而$4 + j2 = j2 + 4$。
:::
:::

::: exercise 两个频率 {level=2 check="4/sqrt(2)"}
电源$v_s(t) = 5 + 4\cos(1000t)\,\mathrm V$驱动一个$1\,\mathrm{k\Omega}$电阻与一个$1\,\mathrm{\mu F}$电容的串联。求电容电压$v_C(t)$。填入其交流分量的振幅（以伏计）。
::: solution
在直流下电容开路，所以其直流电压为$5\,\mathrm V$。在$1000\,\mathrm{rad/s}$下，$\omega RC = 1$，分压公式给出$4/(1 + j) = 2.83\angle-45^\circ\,\mathrm V$。故$v_C(t) = 5 + 2.83\cos(1000t - 45^\circ)\,\mathrm V$；交流振幅为$4/\sqrt2 = 2.83\,\mathrm V$。
:::
:::

::: exercise 诺顿电流 {level=2 check="1.2"}
把[[#ex-acthev]]中网络的端子短路，求其诺顿电流（以安计），并验证$\mathbf V_{\text{th}} = Z_{\text{th}}\mathbf I_{\text{N}}$。
::: solution
电容被短路后，电源驱动$12/10 = 1.2\angle0^\circ\,\mathrm A$流过电阻与短路线。于是$Z_{\text{th}}\mathbf I_{\text{N}} = (8 - j4)(1.2) = 9.6 - j4.8\,\mathrm V = \mathbf V_{\text{th}}$。
:::
:::

::: exercise 含受控源的网孔分析 {level=3 check="sqrt(8000/2368)"}
在[[#ex-mesh2]]的两网孔电路中，于网孔2插入一个值为$2\mathbf I_1$（伏，$\mathbf I_1$以安计）的电流控制电压源，其方向使它沿$\mathbf I_2$的方向驱动电流。求$\mathbf I_2$。填入$\abs{\mathbf I_2}$（以安计）。
::: hint
只有网孔2的方程改变：把$2\mathbf I_1$移到左边。矩阵不再对称。
:::
::: solution
网孔1不变：$(4 - j4)\mathbf I_1 + j4\,\mathbf I_2 = 20$。网孔2：$j4\,\mathbf I_1 + (4 + j4)\mathbf I_2 = 2\mathbf I_1$，即$(-2 + j4)\mathbf I_1 + (4 + j4)\mathbf I_2 = 0$。行列式为$(4 - j4)(4 + j4) - (j4)(-2 + j4) = 32 + 16 + j8 = 48 + j8$，且

$$
\mathbf I_2 = \frac{-(-2 + j4)(20)}{48 + j8} = \frac{40 - j80}{48 + j8} = 0.541 - j1.757 = 1.838\angle-72.90^\circ\,\mathrm A.
$$

$\abs{\mathbf I_2} = \sqrt{8000/2368} = 1.838\,\mathrm A$。另有$\mathbf I_1 = 20(4 + j4)/(48 + j8) = 1.892 + j1.351 = 2.325\angle35.54^\circ\,\mathrm A$。
:::
:::

::: exercise 麦克斯韦电桥 {level=3 check="0.1"}
某交流电桥的电源接在节点$A$与$C$之间。从$A$到$C$的一条支路由$Z_1$（从$A$到$B$）与$Z_3$（从$B$到$C$）组成；另一条由$Z_2$（从$A$到$D$）与$Z_x$（从$D$到$C$）组成。检测器接在$B$与$D$之间。(a) 证明当$Z_1Z_x = Z_2Z_3$时检测器读数为零。(b) 在**麦克斯韦电桥**中，$Z_1$是电阻$R_1$与电容$C_1$的并联，$Z_2 = R_2$，$Z_3 = R_3$，$Z_x = R_x + j\omega L_x$是待测电感。求平衡时的$R_x$与$L_x$，并证明结果与$\omega$无关。(c) 对$R_2 = R_3 = 1\,\mathrm{k\Omega}$、$C_1 = 0.1\,\mathrm{\mu F}$、$R_1 = 50\,\mathrm{k\Omega}$求值；填入$L_x$（以亨计）。
::: hint
平衡时$\mathbf V_B = \mathbf V_D$，检测器中没有电流，所以每一侧都是普通的分压器。
:::
::: solution
(a) 检测器中无电流时，$\mathbf V_B = \mathbf V_{AC}\,Z_3/(Z_1 + Z_3)$，$\mathbf V_D = \mathbf V_{AC}\,Z_x/(Z_2 + Z_x)$。令二者相等：$Z_3(Z_2 + Z_x) = Z_x(Z_1 + Z_3)$，故$Z_2Z_3 = Z_1Z_x$。

(b) $Z_x = Z_2Z_3/Z_1 = R_2R_3\,Y_1 = R_2R_3(1/R_1 + j\omega C_1)$。令实部与虚部分别相等，得$R_x = R_2R_3/R_1$，$L_x = R_2R_3C_1$。频率被消去，所以电桥在所有频率下同时平衡，这使它对电源中的谐波不敏感。平衡需要一个实部条件和一个虚部条件，所以必须有两个元件（比如$R_1$与$C_1$）可调。

(c) $L_x = (10^3)(10^3)(10^{-7}) = 0.1\,\mathrm H$，$R_x = 10^6/(5\times10^4) = 20\,\Omega$。
:::
:::

::: exercise 含受控源的戴维南等效 {level=3}
电源$\mathbf V_s = 12\angle0^\circ\,\mathrm V$与$R = 6\,\Omega$串联后接到节点$a$。从$a$到参考节点$b$是一个阻抗为$j6\,\Omega$的电感。一个电压控制电流源$g\mathbf V_{ab}$（$g = 0.1\,\mathrm S$）从节点$a$向$b$抽取电流。求$a$–$b$处的$\mathbf V_{\text{th}}$与$Z_{\text{th}}$，并解释为什么$Z_{\text{th}}$不是$6\parallel j6\,\Omega$。
::: solution
**开路。** 节点$a$处的KCL：$(\mathbf V - 12)/6 + \mathbf V/(j6) + 0.1\mathbf V = 0$，故$\mathbf V(1/6 - j/6 + 0.1) = 2$，即$\mathbf V(0.2667 - j0.1667) = 2$，且

$$
\mathbf V_{\text{th}} = \frac{2}{0.2667 - j0.1667} = 5.393 + j3.371 = 6.36\angle32.0^\circ\,\mathrm V.
$$

**短路。** $\mathbf V_{ab} = 0$，所以受控源与电感中都没有电流，$\mathbf I_{\text{N}} = 12/6 = 2\,\mathrm A$。

$Z_{\text{th}} = \mathbf V_{\text{th}}/\mathbf I_{\text{N}} = 2.697 + j1.685\,\Omega = 3.18\angle32.0^\circ\,\Omega$。受控源在端子上的表现就像一个并联的$0.1\,\mathrm S$（$10\,\Omega$）电导，因为它的电流与端电压成正比；所以$Z_{\text{th}} = 1/(1/6 + 1/(j6) + 0.1)$，而$6\parallel j6 = 3 + j3\,\Omega$把它漏掉了。
:::
:::
