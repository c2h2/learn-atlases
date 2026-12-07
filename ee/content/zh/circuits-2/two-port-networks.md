放大器、滤波器、变压器、一段传输线、一只晶体管：每一个都有一对信号输入的端子，以及另一对信号输出的端子。当我们把这样一个模块接入系统时，很少关心它内部的节点与支路。我们想知道的是它如何把输入端的电压电流与输出端的电压电流联系起来，以便预测它在特定电源驱动、特定负载加载时的行为，以及把若干个这样的模块连接起来时会发生什么。

**二端口网络**就是回答这一问题的抽象。它的外部特性由排成$2\times2$矩阵的四个数（一般是四个频率的函数）刻画。这样的矩阵有好几种，各自适用于不同的目的：**阻抗**（$z$）参数与**导纳**（$y$）参数适用于串联或并联连接的网络，**混合**（$h$）参数用于描述晶体管，**传输**（$ABCD$）参数适用于级联的网络。本课定义这些参数，对标准网络计算它们，在它们之间转换，推导端接二端口的输入阻抗与增益，并说明互连的二端口如何组合。计算使用[[circuits-2/ac-analysis]]中的相量方法与[[circuits-1/network-theorems]]中的戴维南定理。

## 端口与二端口网络

**端口**是一对端子，从其中一个端子流入的电流等于从另一个端子流出的电流。一端口网络用一个数来描述，即其阻抗（若含电源，则为其戴维南等效）。

::: definition 二端口网络 {#def-two-port}
**二端口网络**是具有两个端口——端口1（输入）与端口2（输出）——的网络，在每个端口上，从一个端子流入的电流都从另一个端子流出。我们采用标准参考方向：电压$\mathbf V_1$、$\mathbf V_2$以上端子为正，电流$\mathbf I_1$、$\mathbf I_2$**流入**上端子。我们假定网络是线性的，且不含独立源（允许含受控源），并在单一频率下用相量处理，或在零初始条件下用拉普拉斯变换处理。
:::

在这些假设下，四个端口变量中有两个可以自由选取，就像由外部电源设定一样，另外两个则线性地随之确定。选哪一对作为自变量，就决定了是哪一组参数。

::: warning 两个电流都流入网络
在每一组标准参数中，$\mathbf I_2$都定义为**流入**端口2的电流。当输出端驱动负载$Z_L$时，负载电流从网络流出，所以$\mathbf V_2 = -Z_L\mathbf I_2$，而不是$+Z_L\mathbf I_2$。忘记这个负号是二端口计算中最常见的错误；它会使增益变号，并给出错误的输入阻抗。$ABCD$参数之所以用$-\mathbf I_2$来写，正是为了让输出电流指向外部。
:::

## 阻抗参数与导纳参数

::: definition 阻抗（z）参数 {#def-z}
**阻抗参数**用端口电流表示端口电压：

$$
\begin{bmatrix}\mathbf V_1\\ \mathbf V_2\end{bmatrix} = \begin{bmatrix} z_{11} & z_{12}\\ z_{21} & z_{22}\end{bmatrix}\begin{bmatrix}\mathbf I_1\\ \mathbf I_2\end{bmatrix}.
$$ {#eq-z}

每个参数都在一个端口**开路**的条件下测得：$\mathbf I_2 = 0$时，$z_{11} = \mathbf V_1/\mathbf I_1$，$z_{21} = \mathbf V_2/\mathbf I_1$；$\mathbf I_1 = 0$时，$z_{12} = \mathbf V_1/\mathbf I_2$，$z_{22} = \mathbf V_2/\mathbf I_2$。因此它们也称为**开路阻抗参数**，以欧姆计。
:::

::: definition 导纳（y）参数 {#def-y}
**导纳参数**用电压表示电流：

$$
\begin{bmatrix}\mathbf I_1\\ \mathbf I_2\end{bmatrix} = \begin{bmatrix} y_{11} & y_{12}\\ y_{21} & y_{22}\end{bmatrix}\begin{bmatrix}\mathbf V_1\\ \mathbf V_2\end{bmatrix},
$$ {#eq-y}

每个参数都在一个端口**短路**的条件下测得：$\mathbf V_2 = 0$时，$y_{11} = \mathbf I_1/\mathbf V_1$，$y_{21} = \mathbf I_2/\mathbf V_1$，依此类推。当二者都存在时，$y$矩阵是$z$矩阵的逆。
:::

并非每个二端口都具有每一组参数。连接两个上端子的单个串联阻抗$Z$（下端子相连）没有$z$参数：它的端口电流总满足$\mathbf I_1 = -\mathbf I_2$，所以不能独立选取（端口2开路时，无论$\mathbf V_1$为何，$\mathbf I_1$都必须为零，$z_{11}$将为无穷大）。它的$y$参数存在：$y_{11} = y_{22} = 1/Z$，$y_{12} = y_{21} = -1/Z$。对偶地，单个并联阻抗有$z$参数（四个都等于$Z$），但没有$y$参数。

::: example T形网络的z参数 {#ex-t}
某T形网络有一条从端口1上端子到中心节点的串联臂$Z_a = 4\,\Omega$、一条从中心节点到端口2上端子的串联臂$Z_b = 6\,\Omega$，以及一条从中心节点到公共下端子的并联臂$Z_c = 10\,\Omega$。求其$z$参数。
::: solution
端口2开路时，$\mathbf I_1$流过$Z_a$与$Z_c$，$Z_b$中没有电流，所以$\mathbf V_2$等于$Z_c$两端的电压：

$$
z_{11} = Z_a + Z_c = 14\,\Omega, \qquad z_{21} = Z_c = 10\,\Omega.
$$

端口1开路时，同理得$z_{22} = Z_b + Z_c = 16\,\Omega$，$z_{12} = Z_c = 10\,\Omega$。反过来，任何$z_{12} = z_{21}$的二端口都可以用一个T形网络表示，其中$Z_c = z_{12}$，$Z_a = z_{11} - z_{12}$，$Z_b = z_{22} - z_{12}$：这就是**T形等效电路**，对耦合线圈它给出[[circuits-2/magnetically-coupled-circuits]]中的电路。
:::
:::

::: example Π形网络的y参数 {#ex-pi}
某Π形网络有一个跨接在端口1上的并联导纳$Y_a = 0.1\,\mathrm S$、一个跨接在端口2上的并联导纳$Y_b = 0.2\,\mathrm S$，以及一个连接两个上端子、导纳为$Y_c = j0.05\,\mathrm S$的电容。求其$y$参数。
::: solution
把端口2短路（$\mathbf V_2 = 0$）。此时$Y_b$中没有电流，流入端口1的电流在$Y_a$与$Y_c$之间分配，二者两端电压都是$\mathbf V_1$：$y_{11} = Y_a + Y_c = 0.1 + j0.05\,\mathrm S$。$Y_c$中的电流$Y_c\mathbf V_1$从内部流入被短路的端口2，也就是从其上端子**流出**，所以$\mathbf I_2 = -Y_c\mathbf V_1$，$y_{21} = -Y_c = -j0.05\,\mathrm S$。由论证的对称性，$y_{22} = Y_b + Y_c = 0.2 + j0.05\,\mathrm S$，$y_{12} = -j0.05\,\mathrm S$。反过来，互易二端口具有**Π形等效电路**：$Y_c = -y_{12}$，$Y_a = y_{11} + y_{12}$，$Y_b = y_{22} + y_{12}$。
:::
:::

### 互易性

在两个例题中，非对角参数都相等。这并非巧合。

::: theorem 互易性 {#thm-reciprocity}
仅由电阻、电容、电感、耦合电感与理想变压器构成的二端口是**互易的**：$z_{12} = z_{21}$，$y_{12} = y_{21}$（只要这些参数存在）。从物理上说，端口1处的电流源在端口2处产生的开路电压，等于同一电流源在端口2处时在端口1处产生的开路电压。含受控源的网络（因而包括晶体管与运放电路）一般是**非**互易的。
:::

::: proof
以两个上端口端子为节点$1$与$2$、以公共端子为参考，列出网络的节点方程（下端子分开的一般情形与此类似）。节点$j$与$k$之间每一个导纳为$Y$的二端元件，都在对角元$(j,j)$与$(k,k)$上加$Y$，在非对角元$(j,k)$与$(k,j)$上加$-Y$，所以节点导纳矩阵$\mathbf Y_n$是对称的。耦合电感保持其对称，因为$M_{12} = M_{21}$（[[circuits-2/magnetically-coupled-circuits#thm-energy]]）；理想变压器是耦合电感的极限。消去所有内部节点（其注入电流为零）：化简后的$2\times2$矩阵（内部块的舒尔补）仍然对称，它就是二端口的$y$矩阵。对称矩阵的逆是对称的，所以也有$z_{12} = z_{21}$。受控源，例如在节点$k$注入的电流$g_m\mathbf V_j$，会在$(k,j)$处添加一个元素，而在$(j,k)$处没有对应的元素，从而破坏对称性。
:::

互易二端口由三个独立参数描述。如果它还是**对称的**，即两个端口可以互换而不改变任何东西（$z_{11} = z_{22}$），则两个参数就够了。

## 混合参数与传输参数

::: definition 混合（h）参数 {#def-h}
**混合参数**以$\mathbf I_1$与$\mathbf V_2$为自变量：

$$
\begin{bmatrix}\mathbf V_1\\ \mathbf I_2\end{bmatrix} = \begin{bmatrix} h_{11} & h_{12}\\ h_{21} & h_{22}\end{bmatrix}\begin{bmatrix}\mathbf I_1\\ \mathbf V_2\end{bmatrix}.
$$ {#eq-h}

$h_{11} = \mathbf V_1/\mathbf I_1$（$\mathbf V_2 = 0$）是短路**输入阻抗**，$h_{21} = \mathbf I_2/\mathbf I_1$（$\mathbf V_2 = 0$）是短路**电流增益**，$h_{12} = \mathbf V_1/\mathbf V_2$（$\mathbf I_1 = 0$）是开路**反向电压增益**，$h_{22} = \mathbf I_2/\mathbf V_2$（$\mathbf I_1 = 0$）是开路**输出导纳**。对互易网络，$h_{12} = -h_{21}$。
:::

$h$参数之所以称为“混合”参数，是因为它们的单位混杂：欧姆、无量纲、无量纲、西门子。它们适合描述双极型晶体管，其输入端近似表现为一个串联阻抗（在输出端交流短路时易于测量），输出端近似表现为一个并联大电阻的电流源（在输入端交流开路时易于测量）。晶体管数据手册过去常给出共射接法的$h_{ie}$、$h_{re}$、$h_{fe}$与$h_{oe}$；表示直流电流增益$\beta$的符号$h_{FE}$一直沿用至今。

::: definition 传输（ABCD）参数 {#def-abcd}
**传输参数**用输出变量表示输入变量，输出电流取为**流出**方向：

$$
\begin{bmatrix}\mathbf V_1\\ \mathbf I_1\end{bmatrix} = \begin{bmatrix} A & B\\ C & D\end{bmatrix}\begin{bmatrix}\mathbf V_2\\ -\mathbf I_2\end{bmatrix}.
$$ {#eq-abcd}

$A = \mathbf V_1/\mathbf V_2$与$C = \mathbf I_1/\mathbf V_2$在输出开路时测得；$B = -\mathbf V_1/\mathbf I_2$与$D = -\mathbf I_1/\mathbf I_2$在输出短路时测得。对互易网络，$AD - BC = 1$；对对称网络，还有$A = D$。
:::

有两个简单的基本单元值得记住。串联阻抗$Z$的矩阵为$\begin{bmatrix}1 & Z\\ 0 & 1\end{bmatrix}$；并联导纳$Y$的矩阵为$\begin{bmatrix}1 & 0\\ Y & 1\end{bmatrix}$。匝数比为$n = N_2/N_1$的理想变压器的矩阵为$\begin{bmatrix}1/n & 0\\ 0 & n\end{bmatrix}$；它根本没有$z$参数或$y$参数。

### 参数转换

各组参数描述的是四个变量之间同一个线性关系，所以每一组都可以通过整理两个方程由任何其他一组算出。记$\Delta_z = z_{11}z_{22} - z_{12}z_{21}$：

| 由$z$转换为 | 参数 |
|---|---|
| $y$ | $y_{11} = z_{22}/\Delta_z$, $y_{12} = -z_{12}/\Delta_z$, $y_{21} = -z_{21}/\Delta_z$, $y_{22} = z_{11}/\Delta_z$ |
| $h$ | $h_{11} = \Delta_z/z_{22}$, $h_{12} = z_{12}/z_{22}$, $h_{21} = -z_{21}/z_{22}$, $h_{22} = 1/z_{22}$ |
| $ABCD$ | $A = z_{11}/z_{21}$, $B = \Delta_z/z_{21}$, $C = 1/z_{21}$, $D = z_{22}/z_{21}$ |

你不必记住这张表；需要哪一行就推导哪一行。例如，$ABCD$那一行来自在[[#eq-z]]中先令$\mathbf I_2 = 0$（$\mathbf V_1 = z_{11}\mathbf I_1$，$\mathbf V_2 = z_{21}\mathbf I_1$，故$A = z_{11}/z_{21}$，$C = 1/z_{21}$），再令$\mathbf V_2 = 0$（$\mathbf I_1 = -z_{22}\mathbf I_2/z_{21}$，故$D = z_{22}/z_{21}$，$B = -\mathbf V_1/\mathbf I_2 = \Delta_z/z_{21}$）。$ABCD$那一行还表明$AD - BC = (z_{11}z_{22} - \Delta_z)/z_{21}^2 = z_{12}/z_{21}$，它恰在网络互易时等于$1$。

::: example 转换T形网络的参数 {#ex-convert}
求[[#ex-t]]中T形网络的$y$、$h$与$ABCD$参数，并在每一组中检验互易性。
::: solution
$\Delta_z = 14\times16 - 10\times10 = 124\,\Omega^2$。于是

$$
y = \frac{1}{124}\begin{bmatrix}16 & -10\\ -10 & 14\end{bmatrix} = \begin{bmatrix}0.1290 & -0.0806\\ -0.0806 & 0.1129\end{bmatrix}\mathrm S, \qquad
h = \begin{bmatrix}7.75\,\Omega & 0.625\\ -0.625 & 0.0625\,\mathrm S\end{bmatrix},
$$

$$
\begin{bmatrix}A & B\\ C & D\end{bmatrix} = \begin{bmatrix}1.4 & 12.4\,\Omega\\ 0.1\,\mathrm S & 1.6\end{bmatrix}.
$$

互易性表现为$y_{12} = y_{21}$、$h_{12} = -h_{21}$以及$AD - BC = 2.24 - 1.24 = 1$。直接检验$h_{11}$：端口2短路时，端口1看到$4 + (6\parallel10) = 4 + 3.75 = 7.75\,\Omega$。
:::
:::

::: quiz
理想变压器没有定义哪一组参数？
- [ ] $ABCD$
- [ ] $h$
- [x] $z$
- [ ] 全都有定义
::: solution
端口2开路时，理想变压器（由安匝平衡）对任何$\mathbf V_1$都迫使$\mathbf I_1 = 0$，所以$z_{11} = \mathbf V_1/\mathbf I_1$为无穷大：理想变压器的励磁电感为无穷大。它的$ABCD$矩阵为$\mathrm{diag}(1/n, n)$，$h$参数为$h_{11} = 0$、$h_{12} = 1/n$、$h_{21} = -1/n$、$h_{22} = 0$；它的$y$参数也不存在。
:::
:::

## 端接的二端口

使用时，二端口在端口1由戴维南电压为$\mathbf V_s$、阻抗为$Z_s$的电源驱动，在端口2接负载$Z_L$。有四个量描述其特性：输入阻抗$Z_{\text{in}} = \mathbf V_1/\mathbf I_1$、电压增益$\mathbf V_2/\mathbf V_1$、电流增益$-\mathbf I_2/\mathbf I_1$，以及负载所见的戴维南等效。

::: theorem 端接的二端口 {#thm-terminated}
对用$z$参数描述、接负载$Z_L$的二端口（故$\mathbf V_2 = -Z_L\mathbf I_2$）：

$$
Z_{\text{in}} = z_{11} - \frac{z_{12}z_{21}}{z_{22} + Z_L}, \qquad \frac{\mathbf V_2}{\mathbf V_1} = \frac{z_{21}Z_L}{z_{11}(z_{22} + Z_L) - z_{12}z_{21}}.
$$ {#eq-terminated}

由电源$\mathbf V_s$、$Z_s$驱动时，输出端口的戴维南等效为

$$
\mathbf V_{\text{th}} = \frac{z_{21}}{z_{11} + Z_s}\,\mathbf V_s, \qquad Z_{\text{out}} = z_{22} - \frac{z_{12}z_{21}}{z_{11} + Z_s}.
$$

用$ABCD$形式，$Z_{\text{in}} = (AZ_L + B)/(CZ_L + D)$，$\mathbf V_2/\mathbf V_1 = Z_L/(AZ_L + B)$。
:::

::: proof
把$\mathbf V_2 = -Z_L\mathbf I_2$代入[[#eq-z]]的第二行：$-Z_L\mathbf I_2 = z_{21}\mathbf I_1 + z_{22}\mathbf I_2$，故$\mathbf I_2 = -z_{21}\mathbf I_1/(z_{22} + Z_L)$。于是第一行给出$\mathbf V_1 = [z_{11} - z_{12}z_{21}/(z_{22} + Z_L)]\mathbf I_1$，这就是$Z_{\text{in}}$。电压增益为$\mathbf V_2/\mathbf V_1 = -Z_L\mathbf I_2/(Z_{\text{in}}\mathbf I_1)$，化简即得上述形式。对输出端的戴维南等效，输入侧现在服从$\mathbf V_1 = \mathbf V_s - Z_s\mathbf I_1$；端口2开路（$\mathbf I_2 = 0$）时，$\mathbf I_1 = \mathbf V_s/(z_{11} + Z_s)$，$\mathbf V_{\text{th}} = z_{21}\mathbf I_1$。令$\mathbf V_s = 0$，则$\mathbf I_1 = -z_{12}\mathbf I_2/(z_{11} + Z_s)$，$\mathbf V_2/\mathbf I_2 = z_{22} - z_{12}z_{21}/(z_{11} + Z_s)$。$ABCD$形式由[[#eq-abcd]]并取$-\mathbf I_2 = \mathbf V_2/Z_L$得出。
:::

对耦合线圈，$z_{11} = j\omega L_1$，$z_{22} = j\omega L_2$，$z_{12} = z_{21} = j\omega M$，而$Z_{\text{in}}$恰好就是[[circuits-2/magnetically-coupled-circuits#thm-reflected]]中的反映阻抗公式。二端口的输入阻抗取决于其负载，输出阻抗取决于其电源，除非$z_{12}z_{21} = 0$：**单向**二端口没有从输出到输入的传输，它把两侧完全隔离。

::: example 用h参数分析晶体管放大器 {#ex-h-amp}
某共射接法的双极型晶体管在工作点处有$h_{ie} = 1\,\mathrm{k\Omega}$、$h_{re} = 2.5\times10^{-4}$、$h_{fe} = 50$、$h_{oe} = 25\,\mathrm{\mu S}$。它驱动负载$R_L = 2\,\mathrm{k\Omega}$，由内阻$R_s = 600\,\Omega$的电源驱动。求电压增益$\mathbf V_2/\mathbf V_1$、输入阻抗以及总增益$\mathbf V_2/\mathbf V_s$。
::: solution
由[[#eq-h]]并取$\mathbf V_2 = -R_L\mathbf I_2$：$\mathbf I_2 = h_{21}\mathbf I_1 + h_{22}\mathbf V_2$给出$\mathbf I_2 = h_{21}\mathbf I_1/(1 + h_{22}R_L)$；代入$\mathbf V_1 = h_{11}\mathbf I_1 + h_{12}\mathbf V_2$：

$$
Z_{\text{in}} = h_{11} - \frac{h_{12}h_{21}R_L}{1 + h_{22}R_L} = 1000 - \frac{2.5\times10^{-4}\times50\times2000}{1.05} = 1000 - 23.8 = 976\,\Omega.
$$

记$\Delta_h = h_{11}h_{22} - h_{12}h_{21} = 0.025 - 0.0125 = 0.0125$，电压增益为

$$
\frac{\mathbf V_2}{\mathbf V_1} = \frac{-h_{21}R_L}{h_{11} + \Delta_hR_L} = \frac{-50\times2000}{1000 + 25} = -97.6.
$$

输入端的分压再给出$\mathbf V_2/\mathbf V_s = -97.6\times976/(976 + 600) = -60.4$。若忽略$h_{re}$与$h_{oe}$（通常的一级近似），将得到$-h_{fe}R_L/h_{ie} = -100$与$Z_{\text{in}} = 1\,\mathrm{k\Omega}$，在这里误差只有几个百分点；如图所示，负载较大时，这些小参数就更重要了。
:::
:::

::: widget plot
f: 50*x/(1 + (0.001*g - 0.0125)*x); 50*x
x: 0, 100
y: 0, 3000
sliders: g=25:0:100:0.5
labels: \lvert \mathbf V_2/\mathbf V_1\rvert; -h_{fe}R_L/h_{ie}
caption: 例题中晶体管电压增益的模随负载电阻$R_L$（以千欧计）的变化，输出导纳$h_{oe}$为$g$微西（滑块），$h_{ie} = 1\,\mathrm{k\Omega}$，$h_{fe} = 50$，$h_{re} = 2.5\times10^{-4}$。负载较小时，增益遵循简单估计$h_{fe}R_L/h_{ie}$；负载较大时，增益饱和于$h_{fe}/\Delta_h$。把$g$设为$12.5$，$\Delta_h$的两项相消：在这个模型中增益无限增长，这表明经由$h_{re}$的内部反馈可能是重要的。
:::

## 互连的二端口

复杂网络常由较简单的二端口构成，组合的参数可由各部分的参数得出。

::: theorem 二端口的互连 {#thm-interconnection}
设二端口$N_a$与$N_b$连接后，各自仍满足端口条件。

1. **串联**（输入端口串联，输出端口串联）：$\mathbf z = \mathbf z_a + \mathbf z_b$。
2. **并联**（输入端口并联，输出端口并联）：$\mathbf y = \mathbf y_a + \mathbf y_b$。
3. **级联**（$N_a$的输出接到$N_b$的输入）：$\mathbf T = \mathbf T_a\mathbf T_b$，其中$\mathbf T$是$ABCD$矩阵。
:::

::: proof
串联连接时，两个网络承载相同的端口电流$\mathbf I_1$、$\mathbf I_2$，端口电压相加：$\mathbf V = \mathbf z_a\mathbf I + \mathbf z_b\mathbf I = (\mathbf z_a + \mathbf z_b)\mathbf I$。并联连接时，二者端口电压相同，电流相加：$\mathbf I = (\mathbf y_a + \mathbf y_b)\mathbf V$。级联时，$N_a$的输出电压就是$N_b$的输入电压，而从$N_a$输出端流出的电流$-\mathbf I_2^{(a)}$就是流入$N_b$输入端的电流$\mathbf I_1^{(b)}$。因此$[\mathbf V_2^{(a)}; -\mathbf I_2^{(a)}] = [\mathbf V_1^{(b)}; \mathbf I_1^{(b)}] = \mathbf T_b[\mathbf V_2^{(b)}; -\mathbf I_2^{(b)}]$，代入$[\mathbf V_1^{(a)}; \mathbf I_1^{(a)}] = \mathbf T_a[\mathbf V_2^{(a)}; -\mathbf I_2^{(a)}]$即得乘积。这正是[[#eq-abcd]]的定义中带负号的原因。
:::

级联法则总是成立的。串联与并联法则只有在连接不破坏任一网络的端口条件时才成立，例如连接不应造成一条通路，使电流从一个端口的某个端子流入，却从另一个端口的端子流出。两个都具有公共下端子的网络总可以安全地并联；在有疑问的情况下，在一个端口上加一个理想$1{:}1$变压器即可恢复端口条件。对此进行检查称为**布伦检验**（Brune test）。

::: remark 作为互连二端口的反馈放大器
放大器设计中的四种反馈组态（串联–并联、并联–并联、串联–串联、并联–串联）都是放大器二端口与反馈二端口的互连，分别通过把$h$、$y$、$z$或$g$（逆混合）参数相加来分析。这是[[electronics-2]]中的标准方法。
:::

::: example 用ABCD矩阵处理级联的RC节 {#ex-cascade}
用$ABCD$矩阵求两个相同的$RC$低通节（串联$R$、并联$C$）级联后的开路电压增益。
::: solution
一节是串联阻抗$R$后接并联导纳$sC$：

$$
\mathbf T_1 = \begin{bmatrix}1 & R\\ 0 & 1\end{bmatrix}\begin{bmatrix}1 & 0\\ sC & 1\end{bmatrix} = \begin{bmatrix}1 + sRC & R\\ sC & 1\end{bmatrix}.
$$

两节级联：

$$
\mathbf T = \mathbf T_1^2 = \begin{bmatrix}(1 + sRC)^2 + sRC & R(1 + sRC) + R\\ sC(1 + sRC) + sC & sRC + 1\end{bmatrix}.
$$

输出开路时$\mathbf V_1 = A\mathbf V_2$，所以增益为$1/A = 1/(s^2R^2C^2 + 3sRC + 1)$，这就是[[circuits-2/filters#exr-cascade]]中带负载级联的结果，只是这里通过两个矩阵相乘得到，而不必列节点方程。检验：$AD - BC = (1 + 3sRC + s^2R^2C^2)(1 + sRC) - R\,sC(2 + sRC)(2 + sRC)$；展开后，$s$、$s^2$与$s^3$的项全部相消，剩下$1$，正如互易性所要求的。
:::
:::

::: example 设计匹配衰减器 {#ex-pad}
为$50\,\Omega$系统设计一个衰减量为$6\,\mathrm{dB}$的对称电阻T形衰减器（“衰减垫”）：端接$50\,\Omega$时，它在输入端必须呈现$50\,\Omega$，且$\mathbf V_2/\mathbf V_1$必须为$-6\,\mathrm{dB}$。
::: solution
设串联臂为$R_1$，并联臂为$R_2$，于是由[[#ex-t]]，$z_{11} = z_{22} = R_1 + R_2$，$z_{12} = z_{21} = R_2$。记电压比$\mathbf V_1/\mathbf V_2$为$K = 10^{6/20} = 1.995$，$Z_0 = 50\,\Omega$。由[[#eq-terminated]]，$Z_L = Z_0$时的匹配条件$Z_{\text{in}} = Z_0$为$(R_1 + R_2) - R_2^2/(R_1 + R_2 + Z_0) = Z_0$。由同一定理，增益条件为$\mathbf V_2/\mathbf V_1 = 1/K$。联立求解这两个方程（见[[#exr-pad]]）得

$$
R_1 = Z_0\frac{K - 1}{K + 1} = 50\times\frac{0.995}{2.995} = 16.6\,\Omega, \qquad R_2 = Z_0\frac{2K}{K^2 - 1} = 50\times\frac{3.990}{2.981} = 66.9\,\Omega.
$$

检验：$z_{11} = 83.5\,\Omega$，$Z_{\text{in}} = 83.5 - 66.9^2/(83.5 + 50) = 83.5 - 33.5 = 50.0\,\Omega$。输出电压比为$0.501$，即$-6.0\,\mathrm{dB}$。标准值$16.5\,\Omega$与$66.5\,\Omega$（E96）给出$Z_{\text{in}} = 49.8\,\Omega$与$6.0\,\mathrm{dB}$。这样的衰减垫放在信号发生器和混频器前面，使它们所见的阻抗对负载不敏感，如下图所示。
:::
:::

::: widget plot
f: 50*(10^(a/20) - 1)/(10^(a/20) + 1) + 100*10^(a/20)/(10^(a/10) - 1) - (100*10^(a/20)/(10^(a/10) - 1))^2/(50*(10^(a/20) - 1)/(10^(a/20) + 1) + 100*10^(a/20)/(10^(a/10) - 1) + x)
x: 0, 300
y: 0, 120
sliders: a=6:1:30:0.5
hlines: 50
caption: 衰减量为$a$ dB（滑块）的匹配$50\,\Omega$ T形衰减垫的输入电阻（以欧姆计），横轴为以欧姆计的负载电阻$R_L$。在$R_L = 50\,\Omega$时，输入总是$50\,\Omega$。对$6\,\mathrm{dB}$衰减垫，短路（$R_L = 0$）或严重失配只把输入移到约$30$到$83\,\Omega$之间；把衰减提高到$20\,\mathrm{dB}$，无论负载如何，输入都保持在$50$的几欧以内。人们购买衰减器，图的正是这种隔离作用。
:::

::: quiz
两个二端口级联。哪一组参数矩阵相乘？
- [ ] $z$矩阵
- [ ] $y$矩阵
- [x] $ABCD$矩阵，按信号通过它们的顺序相乘
- [ ] $h$矩阵，顺序任意
::: solution
由[[#thm-interconnection]]，级联时$\mathbf T = \mathbf T_a\mathbf T_b$。矩阵乘法不满足交换律，所以顺序很重要：信号首先进入的网络排在前面。串联连接时$z$矩阵相加，并联连接时$y$矩阵相加。
:::
:::

::: application 高频下的S参数
在微波频率下，测量$z$、$y$或$h$参数所需的开路与短路是不可能实现的（几毫米长的短路线就已经是一个电感，而有源器件在端口开路时可能振荡）。取而代之的做法是，端口端接参考阻抗（通常为$50\,\Omega$），网络用**散射参数**$S_{11}$、$S_{21}$、$S_{12}$、$S_{22}$描述，它们联系入射波与反射波。矢量网络分析仪直接测量它们，它们与本课的各组参数之间可以用与上表同类的公式相互转换。它们在[[rf-microwave]]中展开讨论。
:::

::: history
只用端口特性来描述网络的思想源于电话工程，在那里长线路、加感线圈与中继器必须组合在一起。德国工程师布赖西希（Franz Breisig）约在1921年引入了术语 *Vierpol*（四极，即四端网络），施特雷克（Felix Strecker）与费尔德特克勒（Richard Feldtkeller）于1929年以矩阵形式表述了这一理论。布伦（Otto Brune）1931年在麻省理工学院完成的关于无源网络综合的博士论文，给出了二端口可以有效互连的条件。互易性本身可追溯到亥姆霍兹（Hermann von Helmholtz）与瑞利勋爵（Lord Rayleigh），他们在19世纪对声学与力学提出了互易定理。20世纪50年代，混合参数成为结型晶体管的标准小信号描述。
:::

## 后续内容

二端口参数是放大器与器件建模的语言。[[electronics-1]]中BJT与MOSFET的小信号模型都是二端口，[[electronics-2]]中把反馈放大器作为互连的二端口来分析。均匀传输线是一个二端口，其$ABCD$矩阵含有其传播常数的$\cosh$与$\sinh$（[[electromagnetics]]），电力系统工程师也以同样方式为长线路建模（[[power-systems]]）。在射频下，[[rf-microwave]]中的散射参数接替了它们。用[[circuits-2/laplace-circuit-analysis]]的语言来说，每个参数本身就是$s$的一个传递函数，有其自身的极点与零点。

::: summary
- 二端口由一个联系其端口电压与电流的$2\times2$矩阵描述，两个电流都流入网络；因此负载施加的条件为$\mathbf V_2 = -Z_L\mathbf I_2$。
- $z$参数（开路，欧姆）与$y$参数（短路，西门子）互为逆；$h$参数是二者的混合，用于描述晶体管；$ABCD$参数联系输入与输出，级联时相乘。
- 由$R$、$L$、$C$、耦合线圈与理想变压器构成的网络是互易的：$z_{12} = z_{21}$，$y_{12} = y_{21}$，$h_{12} = -h_{21}$，$AD - BC = 1$。受控源破坏互易性。
- 互易二端口有T形等效电路（由$z$得出）与Π形等效电路（由$y$得出）。
- 端接时：$Z_{\text{in}} = z_{11} - z_{12}z_{21}/(z_{22} + Z_L) = (AZ_L + B)/(CZ_L + D)$；除非网络是单向的，输入取决于负载。
- 串联连接时$z$矩阵相加，并联连接时$y$矩阵相加（若端口条件得以保持），级联时按信号顺序把$ABCD$矩阵相乘。
:::

## 习题

::: exercise T形网络 {level=1 check="7"}
某T形网络的串联臂为$2\,\Omega$与$3\,\Omega$，并联臂为$5\,\Omega$。求$z_{11}$（以欧姆计，端口1在$2\,\Omega$一侧）以及其余$z$参数。
::: solution
$z_{11} = 2 + 5 = 7\,\Omega$，$z_{22} = 3 + 5 = 8\,\Omega$，$z_{12} = z_{21} = 5\,\Omega$。
:::
:::

::: exercise 串联电阻 {level=1 check="-0.05"}
某二端口由单个$20\,\Omega$电阻连接其两个端口的上端子构成，下端子相连。求$y_{12}$（以西门子计）。
::: solution
端口2短路时，流入端口2的电流为$-\mathbf V_1/20$，所以$y_{21} = -0.05\,\mathrm S$，由对称性$y_{12} = -0.05\,\mathrm S$；$y_{11} = y_{22} = 0.05\,\mathrm S$。这个二端口没有$z$参数。
:::
:::

::: exercise 级联的串联电阻 {level=1 check="25"}
把两个串联电阻$10\,\Omega$与$15\,\Omega$看作二端口并级联。把它们的$ABCD$矩阵相乘，给出以欧姆计的$B$。
::: solution
$\begin{bmatrix}1 & 10\\ 0 & 1\end{bmatrix}\begin{bmatrix}1 & 15\\ 0 & 1\end{bmatrix} = \begin{bmatrix}1 & 25\\ 0 & 1\end{bmatrix}$，故$B = 25\,\Omega$：正如所料，相当于单个$25\,\Omega$串联电阻。
:::
:::

::: exercise 由z到y {level=2 check="16/124"}
对[[#ex-t]]中的T形网络（$z_{11} = 14$，$z_{12} = z_{21} = 10$，$z_{22} = 16\,\Omega$），把端口2短路，直接验证$y_{11}$（以西门子计）。
::: solution
端口2短路时，端口1看到$4 + (6\parallel10) = 7.75\,\Omega$，故$y_{11} = 1/7.75 = 0.1290\,\mathrm S$，与$z_{22}/\Delta_z = 16/124$一致。
:::
:::

::: exercise 带负载时的输入阻抗 {level=2 check="14-100/26"}
[[#ex-t]]中的T形网络接$10\,\Omega$负载。分别用[[#thm-terminated]]和直接计算求其输入阻抗（以欧姆计）。
::: solution
$Z_{\text{in}} = 14 - 100/(16 + 10) = 14 - 3.846 = 10.15\,\Omega$。直接计算：$4 + 10\parallel(6 + 10) = 4 + 160/26 = 4 + 6.154 = 10.15\,\Omega$。
:::
:::

::: exercise 由h参数求电流增益 {level=2 check="-10/16"}
求[[#ex-t]]中T形网络的$h_{21}$，并解释其含义。
::: solution
$h_{21} = -z_{21}/z_{22} = -10/16 = -0.625$。端口2短路时，电流$\mathbf I_1$在$10\,\Omega$并联臂与通往短路线的$6\,\Omega$臂之间分配：其中$10/(10 + 6) = 0.625$经短路线流出，即在$\mathbf I_2$定义为流入的情况下$\mathbf I_2 = -0.625\,\mathbf I_1$。
:::
:::

::: exercise 跨导放大器 {level=2}
某放大器的二端口模型在端口1两端有输入电阻$R_i$，在端口2有一个从端口2上端子**流出**的受控电流源$g_m\mathbf V_1$，并联输出电阻$R_o$。(a) 求其$y$参数与$z$参数。(b) 它是互易的吗？(c) 对$R_i = 10\,\mathrm{k\Omega}$、$g_m = 40\,\mathrm{mS}$、$R_o = 50\,\mathrm{k\Omega}$、$R_L = 5\,\mathrm{k\Omega}$，求接负载$R_L$时的电压增益。
::: solution
(a) $\mathbf I_1 = \mathbf V_1/R_i$。在端口2，流入上端子的电流等于流入$R_o$的电流$\mathbf V_2/R_o$减去方向向外的电源电流$g_m\mathbf V_1$。故$\mathbf I_2 = -g_m\mathbf V_1 + \mathbf V_2/R_o$，得$y_{11} = 1/R_i$，$y_{12} = 0$，$y_{21} = -g_m$，$y_{22} = 1/R_o$。求逆，$\Delta_y = 1/(R_iR_o)$，$z_{11} = R_i$，$z_{12} = 0$，$z_{21} = g_mR_iR_o$，$z_{22} = R_o$。

(b) 不是：$y_{12} = 0 \ne y_{21}$。它是单向的，所以对任何负载其输入阻抗都是$R_i$。

(c) 由$\mathbf V_2 = -R_L\mathbf I_2$：$-\mathbf V_2/R_L = -g_m\mathbf V_1 + \mathbf V_2/R_o$，故$\mathbf V_2/\mathbf V_1 = g_m(R_o\parallel R_L) = 0.04\times4545 = 182$。（符号为正，因为电源被定义为把电流推出到负载中。）
:::
:::

::: exercise 匹配T形衰减垫 {#exr-pad level=3}
推导[[#ex-pad]]的设计公式：证明串联臂为$R_1$、并联臂为$R_2$、端接$Z_0$的对称T形衰减垫，当$R_1 = Z_0(K - 1)/(K + 1)$、$R_2 = 2KZ_0/(K^2 - 1)$时，在输入端呈现$Z_0$，且$\mathbf V_1/\mathbf V_2 = K$。
::: hint
负载为$Z_0$、输入为$Z_0$时，流入衰减垫的电流为$\mathbf V_1/Z_0$，流出的电流为$\mathbf V_2/Z_0$。沿每一半列KVL。
:::
::: solution
设中心节点电压为$\mathbf V_m$。输入电流为$\mathbf I_1 = \mathbf V_1/Z_0$（输入匹配），输出电流为$\mathbf V_2/Z_0$。输出臂给出$\mathbf V_m = \mathbf V_2 + R_1\mathbf V_2/Z_0 = \mathbf V_2(1 + R_1/Z_0)$；输入臂给出$\mathbf V_m = \mathbf V_1 - R_1\mathbf V_1/Z_0 = \mathbf V_1(1 - R_1/Z_0)$。相除得$K = \mathbf V_1/\mathbf V_2 = (Z_0 + R_1)/(Z_0 - R_1)$，解得$R_1 = Z_0(K - 1)/(K + 1)$。中间节点的KCL：$\mathbf V_1/Z_0 = \mathbf V_m/R_2 + \mathbf V_2/Z_0$，故$R_2 = \mathbf V_mZ_0/(\mathbf V_1 - \mathbf V_2)$。由$\mathbf V_m = \mathbf V_2(1 + R_1/Z_0) = \mathbf V_2\cdot2K/(K + 1)$与$\mathbf V_1 - \mathbf V_2 = \mathbf V_2(K - 1)$：$R_2 = Z_0\cdot2K/((K + 1)(K - 1)) = 2KZ_0/(K^2 - 1)$。对$K = 10$（$20\,\mathrm{dB}$）与$Z_0 = 50\,\Omega$：$R_1 = 40.9\,\Omega$，$R_2 = 10.1\,\Omega$。
:::
:::

::: exercise 互易性与传输矩阵 {level=3}
(a) 证明对任何具有$z$参数的二端口，$AD - BC = z_{12}/z_{21}$。(b) 证明两个互易二端口的级联是互易的。(c) 利用这一结果验证上一题的跨导放大器没有满足$AD - BC = 1$的$ABCD$矩阵，并说明为什么当$g_m = 0$时它的$ABCD$矩阵根本不存在。
::: solution
(a) 由转换表，$AD - BC = \dfrac{z_{11}}{z_{21}}\cdot\dfrac{z_{22}}{z_{21}} - \dfrac{\Delta_z}{z_{21}}\cdot\dfrac{1}{z_{21}} = \dfrac{z_{11}z_{22} - (z_{11}z_{22} - z_{12}z_{21})}{z_{21}^2} = \dfrac{z_{12}}{z_{21}}$。

(b) $AD - BC$是$ABCD$矩阵的行列式，而乘积的行列式等于各行列式之积：$1\times1 = 1$。

(c) 由$z_{12} = 0$与$z_{21} = g_mR_iR_o$，$AD - BC = 0 \ne 1$：正如所料，不是互易的。当$g_m = 0$时，$z_{21} = 0$，公式$A = z_{11}/z_{21}$等都为无穷大：没有正向传输，输出就不携带关于输入的任何信息，所以输入无法写成输出变量的函数。
:::
:::
