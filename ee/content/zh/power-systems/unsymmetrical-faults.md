架空输电线路上的所有故障中，约四分之三涉及单相与大地：雷电使一串绝缘子闪络，或者一根导线摆到树上。其余大部分涉及两相，接地或不接地。只有几个百分点是[[power-systems/symmetrical-faults]]中的对称三相故障。不对称故障破坏了单相分析所依赖的对称性：三相电流不再相等且相差$120^\circ$，所以我们不能只画一相再推出另外两相。

恢复简单性的工具是查尔斯·福蒂斯丘（Charles Fortescue）于1918年发表的**对称分量**法。任意一组三个不对称相量都可以写成三个对称组之和：按正常相序旋转的**正序**组，按相反相序旋转的**负序**组，以及由三个相等相量构成的**零序**组。对称网络不会使各序相互混合，所以每一序都有自己独立的单相网络。于是，作为唯一不对称元件的不对称故障，就变成三个**序网络**在故障点处的某种特定连接。本章建立这一变换，求出发电机、线路与变压器的序阻抗（包括取决于接地方式与绕组连接的零序通路），并推导单相接地、两相短路与两相接地故障的故障电流。

## 对称分量

关键是使相量旋转$120^\circ$的复数算子。

::: definition 算子a {#def-operator-a}
**算子**$a$是复数
$$
a = 1\angle120^\circ = -\tfrac12 + j\tfrac{\sqrt3}2,
$$
因此$a^2 = 1\angle240^\circ = 1\angle-120^\circ$，$a^3 = 1$，$1 + a + a^2 = 0$。相量乘以$a$即逆时针旋转$120^\circ$。相序为$a, b, c$、$a$相等于$\mathbf V$的对称组为$(\mathbf V, a^2\mathbf V, a\mathbf V)$。
:::

::: widget complexplane
mode: roots
n: 3
caption: 1的三个立方根：$1$、$a = 1\angle120^\circ$与$a^2 = 1\angle240^\circ$。它们是对称三相组的乘数，其和为零，这就是对称的三相电流不需要中性线的原因。改变$n$并拖动其根所显示的那个数：任何$z$的根都构成正多边形，但只有当$n = 3$且$z = 1$时，才得到三相分析中的算子$a$。
:::

::: theorem 福蒂斯丘分解 {#thm-fortescue}
任意三个相量$\mathbf V_a$、$\mathbf V_b$、$\mathbf V_c$都可以唯一地写成零序组$(\mathbf V_0, \mathbf V_0, \mathbf V_0)$、正序组$(\mathbf V_1, a^2\mathbf V_1, a\mathbf V_1)$与负序组$(\mathbf V_2, a\mathbf V_2, a^2\mathbf V_2)$之和：
$$
\begin{bmatrix}\mathbf V_a\\ \mathbf V_b\\ \mathbf V_c\end{bmatrix} = A\begin{bmatrix}\mathbf V_0\\ \mathbf V_1\\ \mathbf V_2\end{bmatrix},\qquad A = \begin{bmatrix}1 & 1 & 1\\ 1 & a^2 & a\\ 1 & a & a^2\end{bmatrix},
$$ {#eq-abc}
其逆变换为
$$
\begin{bmatrix}\mathbf V_0\\ \mathbf V_1\\ \mathbf V_2\end{bmatrix} = \frac13\begin{bmatrix}1 & 1 & 1\\ 1 & a & a^2\\ 1 & a^2 & a\end{bmatrix}\begin{bmatrix}\mathbf V_a\\ \mathbf V_b\\ \mathbf V_c\end{bmatrix}.
$$ {#eq-012}
同样的变换适用于电流。按惯例，**序分量**$\mathbf V_0$、$\mathbf V_1$、$\mathbf V_2$指$a$相的分量。
:::

::: proof
由三个组的定义，分解式就是[[#eq-abc]]。若$A$可逆，则分解唯一。设$A^\star$为[[#eq-012]]中的矩阵（不含$\frac13$）。$A^\star A$的$(i, j)$元是三个形如$a^{m}$的项之和，$m = 0, k, 2k$（模$3$），其中$k$取决于$i - j$：在对角线上$k = 0$，和为$3$；在对角线外$k\ne0$，和为$1 + a + a^2 = 0$或$1 + a^2 + a^4 = 1 + a^2 + a = 0$。因此$A^\star A = 3I$，$A^{-1} = \frac13A^\star$，这就是[[#eq-012]]。
:::

可以立即得到两个推论。零序分量是各相量之和的三分之一：$\mathbf I_0 = (\mathbf I_a + \mathbf I_b + \mathbf I_c)/3$，所以中性线或大地回路中的电流为$\mathbf I_n = 3\mathbf I_0$，并且**在没有回路的地方零序电流不能流通**：在三角形绕组的线端连接中或在不接地的星形连接中都是如此。此外，线电压之和恒为零，所以线电压没有零序分量。

::: theorem 用序分量表示功率 {#thm-sequence-power}
三相电路的总复功率为
$$
\mathbf S = \mathbf V_a\mathbf I_a^* + \mathbf V_b\mathbf I_b^* + \mathbf V_c\mathbf I_c^* = 3\bigl(\mathbf V_0\mathbf I_0^* + \mathbf V_1\mathbf I_1^* + \mathbf V_2\mathbf I_2^*\bigr).
$$ {#eq-sequence-power}
:::

::: proof
$\mathbf S = \mathbf V_{abc}^{\mathsf T}\mathbf I_{abc}^* = (A\mathbf V_{012})^{\mathsf T}(A\mathbf I_{012})^* = \mathbf V_{012}^{\mathsf T}A^{\mathsf T}A^*\mathbf I_{012}^*$。由于$A$是对称矩阵且$A^* = A^\star$（取共轭使$a$与$a^2$互换），由[[#thm-fortescue]]的证明，$A^{\mathsf T}A^* = AA^\star = 3I$。
:::

出现因子$3$是因为序分量是一相的分量。各序之间不交换功率。

::: example 分解不对称电流 {#ex-decompose}
一个三相电路中$\mathbf I_a = 100\angle0^\circ\,\mathrm A$，$\mathbf I_b = 50\angle-120^\circ\,\mathrm A$，$\mathbf I_c = 0$（$c$相断开）。求各序分量与中性线电流。
::: solution
由[[#eq-012]]：
$$
\begin{aligned}
\mathbf I_0 &= \tfrac13(100 + 50\angle-120^\circ) = \tfrac13(75 - j43.30) = 28.87\angle-30^\circ\,\mathrm A,\\
\mathbf I_1 &= \tfrac13(100 + a\cdot50\angle-120^\circ) = \tfrac13(100 + 50\angle0^\circ) = 50.0\angle0^\circ\,\mathrm A,\\
\mathbf I_2 &= \tfrac13(100 + a^2\cdot50\angle-120^\circ) = \tfrac13(100 + 50\angle120^\circ) = \tfrac13(75 + j43.30) = 28.87\angle30^\circ\,\mathrm A.
\end{aligned}
$$
中性线电流为$3\mathbf I_0 = 86.6\angle-30^\circ\,\mathrm A$，直接等于$\mathbf I_a + \mathbf I_b$。校核$c$相：$\mathbf I_0 + a\mathbf I_1 + a^2\mathbf I_2 = 28.87\angle-30^\circ + 50\angle120^\circ + 28.87\angle270^\circ = 0$。不对称负荷产生负序电流，负序电流在旋转电机中产生反向旋转的磁场，使转子发热；因此发电机对持续负序电流有限值，一般为额定电流的$5$至$10\,\%$。
:::
:::

## 序阻抗与序网络

### 各序为何解耦

::: theorem 对称元件的序阻抗 {#thm-sequence-impedances}
一个三相元件，若其阻抗矩阵的各自阻抗都等于$Z_s$、各互阻抗都等于$Z_m$，
$$
\mathbf V_{abc} = \begin{bmatrix}Z_s & Z_m & Z_m\\ Z_m & Z_s & Z_m\\ Z_m & Z_m & Z_s\end{bmatrix}\mathbf I_{abc},
$$
则对称分量变换使之对角化：$\mathbf V_0 = Z_0\mathbf I_0$，$\mathbf V_1 = Z_1\mathbf I_1$，$\mathbf V_2 = Z_2\mathbf I_2$，其中
$$
Z_0 = Z_s + 2Z_m,\qquad Z_1 = Z_2 = Z_s - Z_m.
$$ {#eq-z012}
:::

::: proof
$\mathbf V_{012} = A^{-1}Z_{abc}A\,\mathbf I_{012}$。$A$的各列都是$Z_{abc}$的特征向量：对第一列$(1, 1, 1)^{\mathsf T}$，每一行都给出$Z_s + 2Z_m$；对第二列$(1, a^2, a)^{\mathsf T}$，第一行给出$Z_s + Z_m(a^2 + a) = Z_s - Z_m$，其他各行给出同一倍数乘以$a^2$与$a$；第三列类似。所以$A^{-1}Z_{abc}A = \operatorname{diag}(Z_s + 2Z_m, Z_s - Z_m, Z_s - Z_m)$。
:::

因此，任何在各相之间对称的元件（换位线路、变压器组、对称负荷）都有相互独立的序网络。旋转电机不能用这样的矩阵描述，因为其转子只朝一个方向旋转，所以它们的正序阻抗与负序阻抗不同；但它们的序网络同样是解耦的。**正序网络**就是对称系统通常的单相网络，含有发电机电动势；**负序网络**与**零序网络**不含电源（发电机只产生对称的正序电压），并有各自的阻抗。

### 电力系统元件的序阻抗

- **同步电机。** $Z_1$为$jX_d''$（或按[[power-systems/symmetrical-faults]]取$X_d'$、$X_d$）。$Z_2$：负序电流产生相对于转子以两倍同步转速反向旋转的磁场，它在阻尼绕组中感应出把磁通挡在外面的电流，所以$X_2\approx X_d''$（更准确地为$(X_d'' + X_q'')/2$）。$Z_0$：零序电流几乎不产生气隙磁场，所以$X_0$只是漏抗的一部分，约为$0.02$至$0.1\,\mathrm{pu}$。若中性点经$Z_n$接地，零序网络中含有$3Z_n$，因为中性线流过$3\mathbf I_0$，而网络是按一相画的。
- **输电线路。** $Z_1 = Z_2$就是[[power-systems/line-models]]中的串联阻抗。$Z_0$计及大地回路与避雷线，一般为$Z_1$的$2$至$3.5$倍，电阻也更大。
- **变压器。** $Z_1 = Z_2$为漏阻抗。**如果**存在零序通路，$Z_0$也等于漏阻抗，而是否存在零序通路取决于绕组连接方式。

| 连接方式（P侧 – S侧） | 零序网络 |
|---|---|
| 接地Y – 接地Y | 串联$Z_0$连接P与S |
| 接地Y – Δ | P经$Z_0$接参考点；S开路 |
| 不接地Y – 任意 | P开路（零序无通路） |
| Δ – Δ | 两侧均开路；不连接任何东西 |

三角形绕组是微妙的情形。在其中感应出的零序电流在闭合的三角形内环流，所以接地星形一侧经漏阻抗看到一条到大地的通路，但零序电流不能从三角形的端子流出。这就是星形-三角形变压器能把它所连接的两个系统的零序网络隔离开的原因，也是**接地变压器**（曲折形或星形-三角形变压器）能在原本不接地的系统中形成接地点的原因。

星形-三角形变压器还会产生相移：按美国的标准惯例，高压侧的正序量超前低压侧$30^\circ$，负序量滞后$30^\circ$。在一侧算出的故障电流转到另一侧时，必须相应地移相，不过幅值不受影响。

::: quiz
一台发电机经升压变压器接到输电线路上，变压器的发电机侧为三角形，线路侧为中性点直接接地的星形。线路上发生接地故障。哪些设备向故障提供零序电流？
- [ ] 发电机，经过变压器
- [x] 只有变压器的接地星形绕组（三角形提供环流通路）；发电机不提供
- [ ] 都不提供，因为三角形绕组阻断一切故障电流
- [ ] 两者提供的一样多
::: solution
在零序网络中，变压器的接地星形一侧经其漏阻抗接到参考点，而三角形一侧是开路的。因此零序电流从大地经变压器的星形中性点流入故障点，与之平衡的是在三角形中环流的电流；没有零序电流到达发电机。发电机确实经过变压器提供正序电流与负序电流。
:::
:::

::: warning 中性点阻抗中的因子3
星形中性点与大地之间的接地阻抗$Z_n$在零序网络中表现为$3Z_n$，而在正序与负序网络中根本不出现。忘记因子$3$会把接地电阻或接地电抗的作用低估到三分之一。同样，入地电流是$3\mathbf I_0$，而不是$\mathbf I_0$。
:::

## 不对称故障

我们考虑母线$k$处的故障，其各序网络已化为戴维南等效电路：一个在$Z_1$之后的正序电源$\mathbf V_f$（故障前电压），以及阻抗分别为$Z_2$与$Z_0$的无源负序网络与零序网络（即三个序节点阻抗矩阵的自阻抗$Z_{kk}^{(1)}$、$Z_{kk}^{(2)}$、$Z_{kk}^{(0)}$）。在故障点，
$$
\mathbf V_1 = \mathbf V_f - Z_1\mathbf I_1,\qquad \mathbf V_2 = -Z_2\mathbf I_2,\qquad \mathbf V_0 = -Z_0\mathbf I_0,
$$ {#eq-thevenin-seq}
电流从网络**流出**进入故障点。故障本身再提供三个条件；取故障相为$a$相（对两相之间的故障，则为$b$相与$c$相），使方程尽可能对称。

::: theorem 单相接地故障 {#thm-slg}
对于$a$相经阻抗$Z_f$接地的故障，各序网络**串联**，且
$$
\mathbf I_0 = \mathbf I_1 = \mathbf I_2 = \frac{\mathbf V_f}{Z_0 + Z_1 + Z_2 + 3Z_f},\qquad \mathbf I_a = 3\mathbf I_0.
$$ {#eq-slg}
:::

::: proof
故障条件为$\mathbf I_b = \mathbf I_c = 0$与$\mathbf V_a = Z_f\mathbf I_a$。由[[#eq-012]]及$\mathbf I_b = \mathbf I_c = 0$，$\mathbf I_0 = \mathbf I_1 = \mathbf I_2 = \mathbf I_a/3$。于是由[[#eq-thevenin-seq]]，$\mathbf V_a = \mathbf V_0 + \mathbf V_1 + \mathbf V_2 = \mathbf V_f - (Z_0 + Z_1 + Z_2)\mathbf I_0$，令其等于$Z_f\cdot3\mathbf I_0$即得[[#eq-slg]]。电流相等、电压之和为$3Z_f\mathbf I_0$，这正是三个网络与$3Z_f$串联所产生的结果。
:::

::: theorem 两相短路故障 {#thm-ll}
对于$b$相与$c$相之间经$Z_f$的故障（不接地），正序网络与负序网络**并联**（反向连接），零序网络不参与：
$$
\mathbf I_0 = 0,\qquad \mathbf I_1 = -\mathbf I_2 = \frac{\mathbf V_f}{Z_1 + Z_2 + Z_f},\qquad \mathbf I_b = -\mathbf I_c = -j\sqrt3\,\mathbf I_1.
$$ {#eq-ll}
:::

::: proof
条件为$\mathbf I_a = 0$、$\mathbf I_b = -\mathbf I_c$与$\mathbf V_b - \mathbf V_c = Z_f\mathbf I_b$。由[[#eq-012]]，$\mathbf I_0 = 0$，$\mathbf I_1 = \frac13(a - a^2)\mathbf I_b$，$\mathbf I_2 = \frac13(a^2 - a)\mathbf I_b = -\mathbf I_1$。由于$a - a^2 = j\sqrt3$，$\mathbf I_b = -j\sqrt3\,\mathbf I_1$。对电压，$\mathbf V_b - \mathbf V_c = (a^2 - a)(\mathbf V_1 - \mathbf V_2) = -j\sqrt3(\mathbf V_1 - \mathbf V_2)$。令其等于$Z_f\mathbf I_b = -j\sqrt3Z_f\mathbf I_1$，得$\mathbf V_1 - \mathbf V_2 = Z_f\mathbf I_1$，在[[#eq-thevenin-seq]]中利用$\mathbf I_2 = -\mathbf I_1$，即$\mathbf V_f - Z_1\mathbf I_1 - Z_2\mathbf I_1 = Z_f\mathbf I_1$；解之得[[#eq-ll]]。
:::

::: theorem 两相接地故障 {#thm-dlg}
对于$b$相与$c$相经公共阻抗$Z_f$接地的故障（两相之间金属性短接），三个序网络**并联**，$3Z_f$与零序网络串联：
$$
\mathbf I_1 = \frac{\mathbf V_f}{Z_1 + \dfrac{Z_2(Z_0 + 3Z_f)}{Z_2 + Z_0 + 3Z_f}},\quad \mathbf I_2 = -\mathbf I_1\frac{Z_0 + 3Z_f}{Z_2 + Z_0 + 3Z_f},\quad \mathbf I_0 = -\mathbf I_1\frac{Z_2}{Z_2 + Z_0 + 3Z_f},
$$ {#eq-dlg}
入地电流为$\mathbf I_b + \mathbf I_c = 3\mathbf I_0$。
:::

::: proof
条件为$\mathbf I_a = 0$与$\mathbf V_b = \mathbf V_c = Z_f(\mathbf I_b + \mathbf I_c)$。由$\mathbf I_a = 0$：$\mathbf I_0 + \mathbf I_1 + \mathbf I_2 = 0$。由$\mathbf V_b = \mathbf V_c$与[[#eq-012]]：$\mathbf V_1 = \frac13(\mathbf V_a + (a + a^2)\mathbf V_b) = \frac13(\mathbf V_a - \mathbf V_b)$，同样$\mathbf V_2 = \frac13(\mathbf V_a - \mathbf V_b)$，所以$\mathbf V_1 = \mathbf V_2$。又$\mathbf V_0 = \frac13(\mathbf V_a + 2\mathbf V_b)$，所以$\mathbf V_0 - \mathbf V_1 = \mathbf V_b = Z_f\cdot3\mathbf I_0$。因此$\mathbf V_1 = \mathbf V_2 = \mathbf V_0 - 3Z_f\mathbf I_0$，且各电流之和为零：这恰好是三个网络的并联，零序支路中加上$3Z_f$。把$\mathbf I_1$在$Z_2$与$Z_0 + 3Z_f$之间分流即得[[#eq-dlg]]。
:::

::: example 同一母线上的四种故障 {#ex-four-faults}
在一条$132\,\mathrm{kV}$母线处，以$100\,\mathrm{MVA}$为基准的戴维南序阻抗为$Z_1 = Z_2 = j0.12$与$Z_0 = j0.08\,\mathrm{pu}$（附近有几台中性点直接接地的星形-三角形变压器，使$Z_0$很小）。取$\mathbf V_f = 1\,\mathrm{pu}$，求金属性三相、单相接地、两相短路与两相接地故障的故障电流（kA，$I_b = 437.4\,\mathrm A$）。对单相接地故障，求非故障相的电压。
::: solution
**三相：** $I = 1/0.12 = 8.333\,\mathrm{pu} = 3.64\,\mathrm{kA}$。

**单相接地**（[[#eq-slg]]）：$\mathbf I_0 = 1/(j0.32) = -j3.125$，$\mathbf I_a = -j9.375\,\mathrm{pu}$，即$4.10\,\mathrm{kA}$：比三相故障大$12.5\,\%$，因为$Z_0 < Z_1$。电压：$\mathbf V_0 = -j0.08\times(-j3.125) = -0.25$，$\mathbf V_1 = 1 - 0.375 = 0.625$，$\mathbf V_2 = -0.375$。于是$\mathbf V_b = \mathbf V_0 + a^2\mathbf V_1 + a\mathbf V_2 = 0.944\angle-113.4^\circ$，$\mathbf V_c = 0.944\angle113.4^\circ\,\mathrm{pu}$：非故障相电压略有下降。

**两相短路**（[[#eq-ll]]）：$\mathbf I_1 = 1/(j0.24) = -j4.167$，$\abs{\mathbf I_b} = \sqrt3\times4.167 = 7.217\,\mathrm{pu} = 3.16\,\mathrm{kA}$，由于$Z_2 = Z_1$，它是三相值的$\sqrt3/2 = 0.866$倍。

**两相接地**（[[#eq-dlg]]）：$Z_2\parallel Z_0 = j0.048$，$\mathbf I_1 = 1/(j0.168) = -j5.952$，$\mathbf I_2 = j5.952\times0.08/0.20 = j2.381$，$\mathbf I_0 = j5.952\times0.12/0.20 = j3.571$。相电流：$\mathbf I_b = \mathbf I_0 + a^2\mathbf I_1 + a\mathbf I_2 = 8.99\angle143.4^\circ$，$\mathbf I_c = 8.99\angle36.6^\circ\,\mathrm{pu}$（各为$3.93\,\mathrm{kA}$），入地电流$3\mathbf I_0 = 10.71\,\mathrm{pu} = 4.69\,\mathrm{kA}$。

在这个中性点直接接地的系统中，最大的相电流出现在单相接地故障中；必须针对它以及三相故障校核断路器的开断负担。
:::
:::

::: quiz
对于$X_2 = X_1$的空载发电机，其端子发生金属性故障时，两相短路电流与三相故障电流之比是多少？
- [ ] $1$
- [x] $\sqrt3/2\approx0.87$
- [ ] $1/\sqrt3\approx0.58$
- [ ] $3/2$
::: solution
三相：$V_f/X_1$。两相短路：$\sqrt3V_f/(X_1 + X_2) = \sqrt3V_f/(2X_1)$。比值为$\sqrt3/2$。当$X_2\approx X_1$时，两相短路故障永远不是最大的；它之所以对保护重要，是因为它仍然必须被检测出来。
:::
:::

::: widget plot
f: 3/(2 + k + 3*x); 1; sqrt(3)/(2 + x)
x: 0, 2
y: 0, 1.6
sliders: k=0.5:0.2:5:0.1
labels: I_{\text{SLG}}/I_{3\phi}; I_{3\phi}\ \text{（金属性）}; I_{LL}/I_{3\phi}
caption: 单相接地故障电流（以同一母线三相故障电流的分数表示）随以$x = Z_f/Z_1$表示的故障阻抗的变化，各阻抗均为纯电抗，$Z_2 = Z_1$，$Z_0 = kZ_1$。中性点直接接地（$x = 0$）时，只要$k < 1$，单相接地电流就超过三相电流；增大$k$（长线路、接地中性点少），单相接地电流随之下降。只占$Z_1$一小部分的接地阻抗就能使它大大减小，这正是中性点电抗器与电阻器的用途。第三条曲线是经同一$Z_f$的两相短路故障；它从不涉及$Z_0$。
:::

### 非故障相的过电压与系统的接地方式

单相接地故障期间非故障相的电压取决于$Z_0/Z_1$。当$Z_2 = Z_1$且各阻抗为电抗时，$\mathbf V_b = \mathbf V_f\bigl[a^2 - (Z_0 - Z_1)/(Z_0 + 2Z_1)\bigr]$，其幅值从$Z_0 = Z_1$时的$1\,\mathrm{pu}$升到$Z_0 = 3Z_1$时的$1.25$，并在$Z_0\to\infty$时趋于$\sqrt3$（不接地系统，其中单相接地故障只是使中性点偏移）。输电系统是**有效接地**的（$X_0/X_1\le3$，$R_0/X_1\le1$），使过电压低于约$1.4\,\mathrm{pu}$，从而避雷器与绝缘可以按较低的水平选定。配电系统采用直接接地、电阻接地（把接地故障电流限制在几百安培，减轻损坏并降低接触电压）或谐振接地（消弧线圈接地），后者用一个调谐到线路电容的电抗器几乎抵消接地故障电流，使电弧自行熄灭。

::: example 发电机的单相接地故障与中性点电抗器 {#ex-neutral-reactor}
一台$100\,\mathrm{MVA}$、$13.8\,\mathrm{kV}$的发电机，$X_1 = X_d'' = 0.15$，$X_2 = 0.17$，$X_0 = 0.05\,\mathrm{pu}$。(a) 中性点直接接地、电机在额定电压下空载时，比较机端单相接地、两相短路与三相故障电流。(b) 发电机标准要求绕组所受的故障电流不得大于三相值。设计一个中性点电抗器，使单相接地电流等于三相电流。
::: solution
(a) 三相：$1/0.15 = 6.667\,\mathrm{pu}$。单相接地：$3/(0.15 + 0.17 + 0.05) = 8.108\,\mathrm{pu}$。两相短路：$\sqrt3/(0.15 + 0.17) = 5.413\,\mathrm{pu}$。由$I_b = 4184\,\mathrm A$，它们分别为$27.9$、$33.9$与$22.6\,\mathrm{kA}$。由于发电机的$X_0$很小，单相接地电流比三相电流高$22\,\%$。

(b) 中性点电抗为$X_n$时，零序阻抗为$X_0 + 3X_n$，需要$3/(0.37 + 3X_n) = 6.667$，所以$0.37 + 3X_n = 0.45$，$X_n = 0.0267\,\mathrm{pu}$。由$Z_b = 13.8^2/100 = 1.904\,\Omega$，$X_n = 0.0508\,\Omega$。该电抗器只在接地故障期间流过电流，所以是短时定额的设备。它对非故障相电压的影响不大：直接接地时为$0.935\,\mathrm{pu}$，接电抗器时为$1.003\,\mathrm{pu}$。（经升压变压器接入的大型发电机实际上通常经配电变压器接高电阻接地，把接地故障电流限制在几安培；电抗器方案适用于直接接到配电母线上的发电机。）
:::
:::

### 经星形-三角形变压器看到的故障

星形-三角形变压器一侧的故障，从另一侧看起来大不相同，保护工程师必须清楚其中的变化。两种效应叠加在一起：接地星形一侧的零序电流不能通过三角形；正序与负序电流分别移相$+30^\circ$与$-30^\circ$。下面的例题给出最常见情形的结果，即配电变压器低压侧的接地故障。

::: example Dyn变压器后的接地故障 {#ex-dyn}
一台$1\,\mathrm{MVA}$、$11/0.4\,\mathrm{kV}$的配电变压器，$11\,\mathrm{kV}$侧为三角形，$400\,\mathrm V$侧为中性点直接接地的星形，漏电抗为$0.05\,\mathrm{pu}$。$11\,\mathrm{kV}$电源的短路容量为$250\,\mathrm{MVA}$（$Z_1 = Z_2$）。求$400\,\mathrm V$端子处$a$相金属性接地故障的电流，将其与该处的三相故障比较，并求$11\,\mathrm{kV}$各线中的电流。取高压侧正序量超前低压侧$30^\circ$。
::: solution
在$1\,\mathrm{MVA}$基准下，电源为$j1/250 = j0.004\,\mathrm{pu}$。在$400\,\mathrm V$端子处$Z_1 = Z_2 = j0.054$。低压侧的零序网络只含变压器接到参考点的$j0.05$（三角形把电源隔离开），所以$Z_0 = j0.050$。

单相接地：$\mathbf I_0 = \mathbf I_1 = \mathbf I_2 = 1/(j0.158) = -j6.329$，$\mathbf I_a = -j18.99\,\mathrm{pu}$。由$I_b = 10^6/(\sqrt3\times400) = 1443\,\mathrm A$，即$27.4\,\mathrm{kA}$，略大于三相故障（$1/0.054 = 18.52\,\mathrm{pu} = 26.7\,\mathrm{kA}$）。

高压侧：零序电流留在三角形内；$\mathbf I_1$变为$-j6.329\angle30^\circ$，$\mathbf I_2$变为$-j6.329\angle-30^\circ$。用[[#eq-abc]]重新组合：$\mathbf I_A = 10.96\angle-90^\circ$，$\mathbf I_B = 0$，$\mathbf I_C = 10.96\angle90^\circ\,\mathrm{pu}$。由$I_b = 10^6/(\sqrt3\times11\,000) = 52.5\,\mathrm A$，两根$11\,\mathrm{kV}$线中流过方向相反的$575\,\mathrm A$，第三根线中没有电流：从高压侧看，低压侧接地故障就像一个两相短路故障，其标幺电流是低压侧标幺电流的$1/\sqrt3$。高压侧接地故障继电器什么也看不到，高压侧过电流继电器只看到标幺故障电流的$58\,\%$，在与低压熔断器配合整定时必须考虑这一点。
:::
:::

::: application 实际网络中的不对称故障
对于网络故障研究，要像[[power-systems/symmetrical-faults]]中那样建立三个序节点阻抗矩阵$Z_{\text{bus}}^{(0)}$、$Z_{\text{bus}}^{(1)}$与$Z_{\text{bus}}^{(2)}$，零序拓扑由变压器的连接方式决定。故障母线的自阻抗代入[[#eq-slg]]、[[#eq-ll]]或[[#eq-dlg]]；其他每条母线的序电压由$\mathbf V_i^{(s)} = \mathbf V_i^{(s,0)} - Z_{ik}^{(s)}\mathbf I_s$求得（其中$\mathbf V^{(2,0)} = \mathbf V^{(0,0)} = 0$），相量则由[[#eq-abc]]求得，并计及星形-三角形变压器两侧的$30^\circ$相移。继电保护使用的正是这些量：接地故障继电器测量$3\mathbf I_0$，负序继电器检测不对称，距离继电器对线路的零序阻抗进行补偿。
:::

::: history
西屋公司的工程师查尔斯·勒盖特·福蒂斯丘（Charles LeGeyt Fortescue）于1918年向美国电气工程师学会提交了《应用于多相网络求解的对称坐标法》（Method of symmetrical co-ordinates applied to the solution of polyphase networks）；这篇为分析不对称条件下的感应电动机而写的论文，成为不对称故障分析的基础。西屋公司的瓦格纳（C. F. Wagner）与埃文斯（R. D. Evans）发展了电力系统的序网络方法，并于1933年出版了标准著作《对称分量》（*Symmetrical Components*）。通用电气公司的伊迪丝·克拉克（Edith Clarke）是美国第一位职业电气工程师女性，她推广了这些方法，并在其著作《交流电力系统的电路分析》（*Circuit Analysis of A-C Power Systems*，1943）中提出了$\alpha\beta0$分量（克拉克分量）。
:::

## 后续内容

本章与上一章的故障电流与电压是[[power-systems/protection-smart-grid]]中保护设计的输入：过电流继电器的整定、距离继电器的保护范围，以及接地故障保护方案的灵敏度。不对称故障也影响稳定性，因为单相故障对可传输功率的压低小于三相故障：在[[power-systems/power-system-stability]]中，不对称故障在正序网络中用**故障附加阻抗**$Z_2 + Z_0$（单相接地）或$Z_2$（两相短路）表示，这可由本章推导的序网络连接方式得出。

::: summary
- 任意三个相量都可以唯一地分解为零序、正序与负序组：$\mathbf V_{abc} = A\mathbf V_{012}$，$\mathbf V_{012} = \frac13A^\star\mathbf V_{abc}$，其中$a = 1\angle120^\circ$。
- 对称（各相对称的）元件不会耦合各序；$Z_0 = Z_s + 2Z_m$，$Z_1 = Z_2 = Z_s - Z_m$。电机的$X_2\approx X_d''$，$X_0$很小；线路的$Z_0\approx2$–$3.5Z_1$。
- 零序电流需要回路：星形-三角形变压器只在接地星形一侧通过零序电流；中性点阻抗表现为$3Z_n$。
- 单相接地：各网络串联，$\mathbf I_a = 3\mathbf V_f/(Z_0 + Z_1 + Z_2 + 3Z_f)$。两相短路：正序与负序并联，$\abs{\mathbf I_b} = \sqrt3V_f/\abs{Z_1 + Z_2 + Z_f}$。两相接地：三者全部并联。
- 当$Z_0 < Z_1$时，单相接地故障电流可能超过三相故障电流；随着接地变弱，非故障相电压升向$\sqrt3$。
:::

## 习题

::: exercise 零序电流 {level=1 check="10/3"}
三相电流为$\mathbf I_a = 10\angle0^\circ$、$\mathbf I_b = 10\angle180^\circ$与$\mathbf I_c = 10\angle180^\circ\,\mathrm A$。求$\abs{\mathbf I_0}$（安培）与中性线电流。
::: solution
$\mathbf I_0 = (10 - 10 - 10)/3 = -3.33\,\mathrm A$，所以$\abs{\mathbf I_0} = 3.33\,\mathrm A$，中性线电流为$3\mathbf I_0 = -10\,\mathrm A$，即$10\,\mathrm A$。
:::
:::

::: exercise 单相接地故障电流 {level=1 check="3/(0.1+0.1+0.05)"}
某母线处$Z_1 = Z_2 = j0.10$，$Z_0 = j0.05\,\mathrm{pu}$。取$V_f = 1$，求金属性单相接地故障电流的标幺值。
::: solution
$\mathbf I_a = 3/(j0.25)$，幅值为$12.0\,\mathrm{pu}$（三相故障为$10\,\mathrm{pu}$）。
:::
:::

::: exercise 两相短路故障 {level=1 check="sqrt(3)/(0.2+0.25)"}
一台$X_1 = 0.20$、$X_2 = 0.25\,\mathrm{pu}$的发电机在$1\,\mathrm{pu}$下空载。求其端子处两相短路故障电流的幅值。
::: solution
$\abs{\mathbf I_b} = \sqrt3/(0.20 + 0.25) = 3.85\,\mathrm{pu}$。
:::
:::

::: exercise 线路的序阻抗 {level=2 check="0.4+2*0.15"}
一条换位线路的自电抗为$j0.40\,\Omega/\mathrm{km}$，相间互电抗为$j0.15\,\Omega/\mathrm{km}$（计及大地回路效应）。求其每千米的零序电抗（欧姆）与正序电抗。
::: solution
由[[#eq-z012]]，$X_0 = 0.40 + 2\times0.15 = 0.70\,\Omega/\mathrm{km}$，$X_1 = 0.40 - 0.15 = 0.25\,\Omega/\mathrm{km}$，所以$X_0/X_1 = 2.8$。
:::
:::

::: exercise 电阻接地的配电系统 {level=2 check="11e3/sqrt(3)/400"}
一个$11\,\mathrm{kV}$配电系统在变电站变压器的星形中性点经电阻接地。电源与馈线的序阻抗相比该电阻很小。求把接地故障电流限制在$400\,\mathrm A$所需的电阻（欧姆）。
::: solution
由于$Z_0 + Z_1 + Z_2\ll3R_n$，由[[#eq-slg]]得$I_a = 3V_{\text{ph}}/(3R_n) = V_{\text{ph}}/R_n$，所以$R_n = 6351/400 = 15.9\,\Omega$。（若把网络阻抗按正交关系计入，精确值略小。）
:::
:::

::: exercise 两相接地故障的入地电流 {level=2 check="3*(1/(0.15+0.15*0.1/0.25))*0.15/0.25"}
在$Z_1 = Z_2 = j0.15$、$Z_0 = j0.10\,\mathrm{pu}$的母线处，求金属性两相接地故障的入地电流$3\mathbf I_0$的幅值。
::: solution
$Z_2\parallel Z_0 = j0.06$，$\mathbf I_1 = 1/(j0.21) = -j4.762$，$\mathbf I_0 = -\mathbf I_1\times0.15/0.25 = j2.857$，所以$\abs{3\mathbf I_0} = 8.57\,\mathrm{pu}$。
:::
:::

::: exercise 用序分量表示功率 {level=2}
在[[#ex-decompose]]中，设相电压是对称的，$\mathbf V_a = 230\angle0^\circ\,\mathrm V$。分别用相量与[[#eq-sequence-power]]计算总复功率。
::: solution
相量：$\mathbf V_a\mathbf I_a^* = 23\,000$，$\mathbf V_b\mathbf I_b^* = 230\angle-120^\circ\times50\angle120^\circ = 11\,500$，$\mathbf V_c\mathbf I_c^* = 0$：$\mathbf S = 34\,500\,\mathrm{VA}$（实数）。序分量：对称电压只有$\mathbf V_1 = 230$，所以$\mathbf S = 3\mathbf V_1\mathbf I_1^* = 3\times230\times50 = 34\,500\,\mathrm{VA}$。零序与负序电流不传输功率，因为没有零序与负序电压。
:::
:::

::: exercise 非故障相电压 {level=3}
对于$a$相单相接地故障，设$Z_2 = Z_1$，$Z_f = 0$，$Z_0 = kZ_1$，证明$\mathbf V_b = \mathbf V_f\left(a^2 - \dfrac{k - 1}{k + 2}\right)$，并求$k = 3$时以及$k\to\infty$时的$\abs{\mathbf V_b}$。
::: hint
由[[#eq-thevenin-seq]]及$\mathbf I_0 = \mathbf V_f/((k + 2)Z_1)$计算$\mathbf V_0$、$\mathbf V_1$、$\mathbf V_2$。
:::
::: solution
$\mathbf V_0 = -k\mathbf V_f/(k + 2)$，$\mathbf V_1 = \mathbf V_f(k + 1)/(k + 2)$，$\mathbf V_2 = -\mathbf V_f/(k + 2)$。于是$\mathbf V_b = \mathbf V_0 + a^2\mathbf V_1 + a\mathbf V_2 = \frac{\mathbf V_f}{k + 2}\bigl(-k + (k + 1)a^2 - a\bigr)$。利用$a = -1 - a^2$：$-k + (k + 1)a^2 + 1 + a^2 = (k + 2)a^2 - (k - 1)$，所以$\mathbf V_b = \mathbf V_f\bigl(a^2 - \frac{k - 1}{k + 2}\bigr)$。当$k = 3$时：$a^2 - 0.4 = -0.9 - j0.866$，幅值$1.249\,\mathrm{pu}$。当$k\to\infty$时：$a^2 - 1 = -1.5 - j0.866$，幅值$\sqrt3$：即全部线电压，与不接地系统中一样。
:::
:::

::: exercise 设计消弧线圈 {level=3 check="1/(3*2*pi*50*1.5e-6)"}
一个不接地的$20\,\mathrm{kV}$、$50\,\mathrm{Hz}$电缆网络，每相对地电容为$1.5\,\mu\mathrm F$（全网总计）。证明一相接地故障吸取的电容电流为$3\omega CV_{\text{ph}}$，并求能抵消该电流的中性点电抗器（消弧线圈，彼得森线圈）的电抗（欧姆）。
::: hint
在零序网络中，三相对地电容表现为每相$-j/(\omega C)$，中性点电抗器表现为$3jX_n$，二者并联。
:::
::: solution
网络不接地时，零序网络就只是电容，$Z_0 = -jX_C$，$X_C = 1/(\omega C)$；相比之下$Z_1$与$Z_2$可以忽略。所以$\mathbf I_a = 3\mathbf V_f/Z_0 = j3\omega C\mathbf V_f$，即电容电流$3\omega CV_{\text{ph}} = 3\times314.16\times1.5\times10^{-6}\times11\,547 = 16.3\,\mathrm A$。加上中性点电抗器后，零序网络中$j3X_n$与$-jX_C$并联；当$3X_n = X_C$时并联组合为无穷大（故障电流为零），即$X_n = 1/(3\omega C) = 1/(3\times314.16\times1.5\times10^{-6}) = 707\,\Omega$。实际中把线圈调谐到接近谐振，较小的残余电流使电弧能够自行熄灭；该线圈以瓦尔德马·彼得森（Waldemar Petersen）的名字命名，他在20世纪10年代末引入了它。
:::
:::
