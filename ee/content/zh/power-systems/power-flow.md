每隔几分钟，在每个输电运营机构的调度中心里，都有一台计算机为一个拥有数千条母线的网络求解**潮流**问题：已知每台发电机发出的功率和每个负荷消耗的功率，每条母线的电压是多少，每条线路与每台变压器上的潮流是多少？答案告诉调度运行人员此刻是否有线路过载、是否有电压越限；对数百种假想的停运情况分别计算，则可知道系统能否承受任一元件的失去。规划人员为尚不存在的网络求解同样的问题，以决定哪里需要新建线路、变压器与补偿装置。

潮流问题是非线性的。负荷与发电机由功率而不是由阻抗或电流给定，而功率是电压与电流的乘积，所以联系注入量与电压的方程对未知量是二次的。本章首先把网络组装成**节点导纳矩阵**$Y_{\text{bus}}$，然后写出潮流方程，并按每条母线上的已知量对母线分类。我们用两种迭代方法求解它们：**高斯-赛德尔**法与**牛顿-拉夫逊**法（其背后的数值分析见[Maths Atlas](/a/maths/)），然后介绍利用物理特性的快速解耦近似与直流潮流近似，最后讨论调度运行人员如何用发电机电压、变压器分接头、移相器与无功补偿来控制潮流。全章假定读者已熟悉[[power-systems/line-models]]中的线路模型与[[power-systems/power-system-structure]]中的标幺制。

## 节点导纳矩阵

考虑一个有$n$条母线的网络，所有量均为标幺值并按每相计。每条线路用其等效π形电路表示（串联导纳$y_{ik} = 1/Z'_{ik}$，两端各有并联导纳$y_{ik}^{\text{sh}}/2$）；每台变压器用其串联导纳表示（对非标准分接头，采用下文的模型）；并联电容器与电抗器用对参考点（中性点）的导纳表示。设$\mathbf I_i$为从网络外部**注入**母线$i$的电流（由发电机注入；负荷则取负号），$\mathbf V_i$为母线相对于中性点的电压。

::: definition 节点导纳矩阵 {#def-ybus}
网络的**节点导纳矩阵**$Y_{\text{bus}}$把注入电流向量与母线电压向量联系起来，
$$
\mathbf I = Y_{\text{bus}}\mathbf V,\qquad \mathbf I_i = \sum_{k=1}^n Y_{ik}\mathbf V_k.
$$ {#eq-ybus}
其元素记为$Y_{ik} = G_{ik} + jB_{ik} = \abs{Y_{ik}}\angle\theta_{ik}$。
:::

::: theorem 直接观察法形成节点导纳矩阵 {#thm-ybus-rules}
对于各支路之间没有互耦的网络：
1. 对角元$Y_{ii}$等于与母线$i$相连的所有支路的导纳之和，包括对中性点的并联导纳；
2. 非对角元$Y_{ik}$（$i\ne k$）等于直接连接母线$i$与$k$的各支路导纳之和的相反数；若没有这样的支路，则为零。

因此$Y_{\text{bus}}$是对称的；在每条母线只与少数其他母线相连的实际网络中，它是**稀疏的**。
:::

::: proof
在母线$i$处应用基尔霍夫电流定律。注入电流经各支路流出母线：经过通往母线$k$的每条串联支路的电流为$y_{ik}(\mathbf V_i - \mathbf V_k)$，经过每条并联支路的电流为$y_i^{\text{sh}}\mathbf V_i$。所以
$$
\mathbf I_i = \Bigl(y_i^{\text{sh}} + \sum_{k\ne i}y_{ik}\Bigr)\mathbf V_i - \sum_{k\ne i}y_{ik}\mathbf V_k.
$$
与[[#eq-ybus]]比较即得两条规则。由于对每条互易支路有$y_{ik} = y_{ki}$，所以$Y_{ik} = Y_{ki}$。
:::

一个$10\,000$条母线的网络，其$Y_{\text{bus}}$有$10^8$个元素，但只有约$10^4$个对角元和几倍于$10^4$个非零非对角元；稀疏存储与稀疏因子分解使大规模潮流计算成为可能。

::: example 三母线网络的节点导纳矩阵 {#ex-ybus}
三条母线由三条线路相连，串联阻抗（以$100\,\mathrm{MVA}$为基准的标幺值）为$z_{12} = 0.02 + j0.06$、$z_{13} = 0.08 + j0.24$与$z_{23} = 0.06 + j0.18$；忽略线路充电电容。形成$Y_{\text{bus}}$。
::: solution
串联导纳为$y_{12} = 1/(0.02 + j0.06) = 5 - j15$，$y_{13} = 1.25 - j3.75$，$y_{23} = 1.6667 - j5$。由[[#thm-ybus-rules]]：
$$
Y_{\text{bus}} = \begin{bmatrix} 6.25 - j18.75 & -5 + j15 & -1.25 + j3.75\\ -5 + j15 & 6.6667 - j20 & -1.6667 + j5\\ -1.25 + j3.75 & -1.6667 + j5 & 2.9167 - j8.75\end{bmatrix}.
$$
每一行之和为零，因为没有并联支路：各母线电压相同时不会驱动任何电流。
:::
:::

### 非标准分接头的变压器

若变压器的变比与其两侧基准电压之比不同（因为它不在标称分接头上，或者它是按略有不同的电压设计的），在标幺电路中就会剩下一个标幺变比为$t:1$的理想变压器。设分接头在$i$侧，串联导纳$y$在$k$侧。在理想变压器两侧应用KCL，得
$$
\mathbf I_i = \frac{y}{t^2}\mathbf V_i - \frac{y}{t}\mathbf V_k,\qquad \mathbf I_k = -\frac yt\mathbf V_i + y\mathbf V_k
$$ {#eq-tap}
（$t$为实数时）。因此它对$Y_{\text{bus}}$的贡献是：$i$处对角元加$y/t^2$，$k$处对角元加$y$，非对角元加$-y/t$。等价地，它是一个π形电路，串联导纳为$y/t$，$i$端并联$y(1 - t)/t^2$，$k$端并联$y(t - 1)/t$。**移相变压器**的变比为复数$t = \abs t\angle\varphi$；此时$Y_{ik} = -y/t^*$，$Y_{ki} = -y/t$，$Y_{\text{bus}}$不再对称。

## 潮流方程

每条母线涉及四个量：注入的有功功率与无功功率$P_i$与$Q_i$，以及电压幅值与相角$\abs{\mathbf V_i} = V_i$与$\delta_i$。注入的复功率为$P_i + jQ_i = \mathbf V_i\mathbf I_i^*$。

::: theorem 潮流方程 {#thm-pf-equations}
设$\mathbf V_i = V_i\angle\delta_i$，$Y_{ik} = \abs{Y_{ik}}\angle\theta_{ik}$，则注入母线$i$的有功功率与无功功率为
$$
\begin{aligned}
P_i &= \sum_{k=1}^n V_iV_k\abs{Y_{ik}}\cos(\theta_{ik} - \delta_i + \delta_k),\\
Q_i &= -\sum_{k=1}^n V_iV_k\abs{Y_{ik}}\sin(\theta_{ik} - \delta_i + \delta_k).
\end{aligned}
$$ {#eq-pf}
等价地，用导纳的直角坐标形式表示为$P_i = \sum_k V_iV_k(G_{ik}\cos\delta_{ik} + B_{ik}\sin\delta_{ik})$与$Q_i = \sum_k V_iV_k(G_{ik}\sin\delta_{ik} - B_{ik}\cos\delta_{ik})$，其中$\delta_{ik} = \delta_i - \delta_k$。
:::

::: proof
由[[#eq-ybus]]，$P_i - jQ_i = (\mathbf V_i\mathbf I_i^*)^* = \mathbf V_i^*\mathbf I_i = \mathbf V_i^*\sum_kY_{ik}\mathbf V_k = \sum_k V_iV_k\abs{Y_{ik}}\angle(\theta_{ik} - \delta_i + \delta_k)$。实部给出$P_i$，虚部的相反数给出$Q_i$。把$\abs{Y_{ik}}\angle\theta_{ik} = G_{ik} + jB_{ik}$与$\angle(\delta_k - \delta_i) = \cos\delta_{ik} - j\sin\delta_{ik}$展开，即得直角坐标形式。
:::

这是关于$4n$个实数量的$2n$个实方程。为了求解，必须在每条母线上给定两个量，而选择哪两个取决于在物理上控制该母线的是什么。

::: definition 母线类型 {#def-bus-types}
- **负荷母线**（**PQ母线**）给定$P_i$与$Q_i$（负荷取负值）；$V_i$与$\delta_i$未知。大多数母线属于这一类。
- **发电机母线**（**PV母线**）给定$P_i$（由汽轮机调速器设定）与$V_i$（由励磁系统维持）；$Q_i$与$\delta_i$未知。若所需的$Q_i$超出发电机的无功限值，则把$Q_i$固定在限值上，该母线变为PQ母线。
- **平衡母线**（松弛母线或参考母线）通常是一台大型发电机，给定$V_1$与$\delta_1 = 0$；$P_1$与$Q_1$未知。它提供使系统功率平衡所需的任何功率，包括在求出解之前未知的损耗，它的相角是所有其他母线的参考。
:::

设有$n_{PV}$条发电机母线与$n_{PQ}$条负荷母线（$n = 1 + n_{PV} + n_{PQ}$），则未知量为$n - 1$个相角与$n_{PQ}$个幅值，方程也有同样多个：除平衡母线以外所有母线的$P$方程，以及负荷母线的$Q$方程。解出这些量之后，平衡母线的功率与发电机的$Q$可直接由[[#eq-pf]]求得。

::: quiz
为什么不能在包括平衡母线在内的每条母线上都给定$P$？
- [ ] 因为那样平衡母线的电压将无法确定
- [x] 因为在电压求出之前损耗是未知的，所以不能独立地给定所有注入量
- [ ] 因为$Y_{\text{bus}}$是奇异的
- [ ] 因为平衡母线上没有发电机
::: solution
所有注入有功功率之和等于网络的$I^2R$损耗，而损耗取决于解。如果每个$P_i$都固定，它们的和一般会与实际损耗不一致，方程就无解。平衡母线吸收这一不平衡量。（只有没有并联支路时$Y_{\text{bus}}$才是奇异的；这不是原因。）
:::
:::

## 高斯-赛德尔迭代

从[[#eq-ybus]]的第$i$行解出$\mathbf V_i$，并以$(P_i - jQ_i)/\mathbf V_i^*$代替$\mathbf I_i$，得到不动点形式
$$
\mathbf V_i = \frac1{Y_{ii}}\left(\frac{P_i - jQ_i}{\mathbf V_i^*} - \sum_{k\ne i}Y_{ik}\mathbf V_k\right).
$$ {#eq-gs}

::: algorithm 高斯-赛德尔潮流算法 {#alg-gs}
1. 从**平启动**开始：负荷母线取$\mathbf V_i = 1\angle0$，发电机母线取$V_i^{\text{sp}}\angle0$，平衡母线取给定电压。
2. 依次对每条非平衡母线$i$，利用所有电压的最新值：
   - 在PV母线上，计算$Q_i = -\operatorname{Im}\bigl(\mathbf V_i^*\sum_kY_{ik}\mathbf V_k\bigr)$，检查其是否越限，应用[[#eq-gs]]，并把结果的幅值调整为给定值，保持其相角不变；
   - 在PQ母线上，用给定的$P_i$、$Q_i$应用[[#eq-gs]]。
3. 重复第2步，直到任一电压的最大变化量小于容差（例如$10^{-5}\,\mathrm{pu}$）。**加速因子**$\alpha\approx1.4$–$1.6$，即$\mathbf V_i\leftarrow\mathbf V_i^{\text{old}} + \alpha(\mathbf V_i^{\text{new}} - \mathbf V_i^{\text{old}})$，通常能加快收敛。
4. 计算平衡母线功率、发电机无功功率与线路潮流。
:::

高斯-赛德尔法的每一步计算量很小，只需要$Y_{\text{bus}}$的一行，但收敛是线性的，并且随网络增大而变慢：迭代次数大致与母线数成正比增加；对重载系统、含串联电容器的系统或长辐射状馈线，收敛性很差。

::: example 一次高斯-赛德尔迭代 {#ex-gs}
在[[#ex-ybus]]的网络中，母线1为平衡母线，$\mathbf V_1 = 1.06\angle0^\circ$；母线2为发电机母线，$P_2 = 0.4\,\mathrm{pu}$，$V_2 = 1.04\,\mathrm{pu}$；母线3为负荷$1.2 + j0.5\,\mathrm{pu}$。从平启动出发，完成第一次高斯-赛德尔迭代。
::: solution
**母线2（PV）。** 取$\mathbf V = (1.06, 1.04, 1.0)$，$\mathbf V_2^*\sum_kY_{2k}\mathbf V_k = 1.04\bigl[(-5 + j15)1.06 + (6.6667 - j20)1.04 + (-1.6667 + j5)1.0\bigr] = 1.04(-0.0333 + j0.1) = -0.0347 + j0.104$，所以$Q_2 = -0.104$。于是
$$
\mathbf V_2 = \frac1{6.6667 - j20}\left(\frac{0.4 + j0.104}{1.04} - (-5 + j15)1.06 - (-1.6667 + j5)1.0\right) = 1.0463 + j0.0188.
$$
把幅值调整为$1.04$：$\mathbf V_2 = 1.0398 + j0.0187 = 1.04\angle1.03^\circ$。

**母线3（PQ）**，使用新的$\mathbf V_2$：
$$
\mathbf V_3 = \frac1{2.9167 - j8.75}\left(\frac{-1.2 + j0.5}{1.0} - (-1.25 + j3.75)1.06 - (-1.6667 + j5)\mathbf V_2\right) = 0.9559 - j0.0956 = 0.9607\angle-5.71^\circ.
$$
继续迭代，八轮之后迭代收敛（到$10^{-5}$），得$\mathbf V_2 = 1.04\angle-0.61^\circ$，$\mathbf V_3 = 0.9445\angle-6.50^\circ$。$\delta_2$的第一个估计值甚至符号都错了；高斯-赛德尔法是一步步摸索着接近答案的。
:::
:::

## 牛顿-拉夫逊潮流算法

牛顿法在当前估计值附近把方程线性化，并求解线性方程组得到修正量。把未知量合并为$\mathbf x = (\boldsymbol\delta, \mathbf V)$（所有非平衡母线的相角与PQ母线的幅值），并定义给定注入量与计算注入量之间的**不平衡量**
$$
\Delta P_i = P_i^{\text{sp}} - P_i(\mathbf x),\qquad \Delta Q_i = Q_i^{\text{sp}} - Q_i(\mathbf x).
$$

::: theorem 潮流计算的牛顿-拉夫逊步 {#thm-nr}
牛顿-拉夫逊修正量$(\Delta\boldsymbol\delta, \Delta\mathbf V)$满足
$$
\begin{bmatrix}\Delta\mathbf P\\ \Delta\mathbf Q\end{bmatrix} = \begin{bmatrix} J_{P\delta} & J_{PV}\\ J_{Q\delta} & J_{QV}\end{bmatrix}\begin{bmatrix}\Delta\boldsymbol\delta\\ \Delta\mathbf V\end{bmatrix},
$$ {#eq-nr}
其中雅可比矩阵各块是[[#eq-pf]]的偏导数。对$k\ne i$，记$\phi_{ik} = \theta_{ik} - \delta_i + \delta_k$，
$$
\frac{\partial P_i}{\partial\delta_k} = -V_iV_k\abs{Y_{ik}}\sin\phi_{ik},\quad \frac{\partial P_i}{\partial V_k} = V_i\abs{Y_{ik}}\cos\phi_{ik},\quad \frac{\partial Q_i}{\partial\delta_k} = -V_iV_k\abs{Y_{ik}}\cos\phi_{ik},\quad \frac{\partial Q_i}{\partial V_k} = -V_i\abs{Y_{ik}}\sin\phi_{ik},
$$
对角元为
$$
\frac{\partial P_i}{\partial\delta_i} = -Q_i - V_i^2B_{ii},\quad \frac{\partial P_i}{\partial V_i} = \frac{P_i}{V_i} + V_iG_{ii},\quad \frac{\partial Q_i}{\partial\delta_i} = P_i - V_i^2G_{ii},\quad \frac{\partial Q_i}{\partial V_i} = \frac{Q_i}{V_i} - V_iB_{ii}.
$$ {#eq-jacobian}
在解的附近，迭代**二次收敛**：每一步正确的位数大约翻一番。
:::

::: proof
求解$\mathbf f(\mathbf x) = \mathbf s$的牛顿法把$\mathbf f$替换为它在$\mathbf x$处的一阶泰勒展开$\mathbf f(\mathbf x + \Delta\mathbf x)\approx\mathbf f(\mathbf x) + J\Delta\mathbf x$，并选择$\Delta\mathbf x$使之等于$\mathbf s$，这就是[[#eq-nr]]。雅可比矩阵非奇异且$\mathbf f$二阶可微时的二次收敛性，是牛顿法的标准结论。

非对角导数通过对[[#eq-pf]]中单独的第$k$项求导得到：例如$V_iV_k\abs{Y_{ik}}\cos\phi_{ik}$对$\delta_k$的偏导数为$-V_iV_k\abs{Y_{ik}}\sin\phi_{ik}$，因为$\partial\phi_{ik}/\partial\delta_k = 1$。对于对角元，$\delta_i$出现在每一项$k\ne i$中，且$\partial\phi_{ik}/\partial\delta_i = -1$，而不出现在$k = i$的项中（那里$\phi_{ii} = \theta_{ii}$）。所以$\partial P_i/\partial\delta_i = \sum_{k\ne i}V_iV_k\abs{Y_{ik}}\sin\phi_{ik}$。由[[#eq-pf]]，$\sum_{k\ne i}V_iV_k\abs{Y_{ik}}\sin\phi_{ik} = -Q_i - V_i^2\abs{Y_{ii}}\sin\theta_{ii} = -Q_i - V_i^2B_{ii}$。同理$\partial P_i/\partial V_i = 2V_i\abs{Y_{ii}}\cos\theta_{ii} + \sum_{k\ne i}V_k\abs{Y_{ik}}\cos\phi_{ik} = V_iG_{ii} + P_i/V_i$，两个$Q$的导数可用同样的方法求得。
:::

::: algorithm 牛顿-拉夫逊潮流算法 {#alg-nr}
1. 平启动，与高斯-赛德尔法相同。
2. 由[[#eq-pf]]计算$P_i$、$Q_i$以及不平衡量$\Delta P_i$（非平衡母线）与$\Delta Q_i$（PQ母线）。若其中最大者小于容差（一般为$10^{-4}$至$10^{-8}\,\mathrm{pu}$），则停止。
3. 由[[#eq-jacobian]]形成雅可比矩阵，并用稀疏LU分解求解[[#eq-nr]]。
4. 更新$\delta_i\leftarrow\delta_i + \Delta\delta_i$，$V_i\leftarrow V_i + \Delta V_i$；检查发电机无功限值，必要时把PV母线转为PQ母线；转到第2步。
:::

无论网络规模如何，牛顿-拉夫逊法一般在三到六次迭代内收敛，每次迭代需要一次稀疏因子分解。正是这一组合使它从20世纪60年代末起成为工业标准。

::: example 三母线网络的牛顿-拉夫逊求解 {#ex-nr}
用牛顿-拉夫逊法求解[[#ex-gs]]的潮流，并求平衡母线功率、发电机的无功功率、线路潮流与损耗。
::: solution
未知量为$\delta_2$、$\delta_3$与$V_3$；方程为$\Delta P_2$、$\Delta P_3$与$\Delta Q_3$。在平启动时，由[[#eq-pf]]，$P_2 = -0.0347$，$P_3 = -0.1417$，$Q_3 = -0.425$，所以不平衡量为$\Delta P_2 = 0.4347$，$\Delta P_3 = -1.0583$，$\Delta Q_3 = -0.075$。由[[#eq-jacobian]]得雅可比矩阵
$$
J = \begin{bmatrix} 21.736 & -5.200 & -1.733\\ -5.200 & 9.175 & 2.775\\ 1.733 & -3.058 & 8.325\end{bmatrix},
$$
其行为$(P_2, P_3, Q_3)$，列为$(\delta_2, \delta_3, V_3)$。求解得到第一次修正量，迭代过程如下：

| 迭代次数 | $\delta_2$ | $\delta_3$ | $V_3$ | 最大不平衡量 |
|---|---|---|---|---|
| 0 | $0^\circ$ | $0^\circ$ | $1.0000$ | $1.06$ |
| 1 | $-0.526^\circ$ | $-6.106^\circ$ | $0.9538$ | $6.6\times10^{-2}$ |
| 2 | $-0.606^\circ$ | $-6.500^\circ$ | $0.9446$ | $8.1\times10^{-4}$ |
| 3 | $-0.607^\circ$ | $-6.505^\circ$ | $0.9445$ | $1.4\times10^{-7}$ |

不平衡量从$10^{-2}$降到$10^{-3}$再降到$10^{-7}$：这就是二次收敛。在解处由[[#eq-pf]]，平衡母线提供$\mathbf S_1 = 0.868 + j0.602\,\mathrm{pu}$（$86.8\,\mathrm{MW}$、$60.2\,\mathrm{Mvar}$），发电机2提供$Q_2 = 0.102\,\mathrm{pu}$。线路潮流$\mathbf S_{ik} = \mathbf V_i\bigl((\mathbf V_i - \mathbf V_k)/z_{ik}\bigr)^*$为$\mathbf S_{12} = 0.282 + j0.261$、$\mathbf S_{13} = 0.586 + j0.342$与$\mathbf S_{23} = 0.679 + j0.354\,\mathrm{pu}$。总损耗为$\sum P_i = 0.868 + 0.4 - 1.2 = 0.068\,\mathrm{pu} = 6.8\,\mathrm{MW}$，串联电抗吸收$20.4\,\mathrm{Mvar}$。注意母线2虽然从母线1接受功率，却又把功率送往母线3：潮流按各路径阻抗的反比在路径之间分配。
:::
:::

::: widget newton
f: 4*sin(x) - 3.8
method: newton
x0: 0
steps: 6
x: -0.5, 2.5
caption: 最简单的潮流问题：一条负荷母线经电抗为$0.25\,\mathrm{pu}$的无损线路由电压为$1\,\mathrm{pu}$的母线供电，两端电压都保持在$1\,\mathrm{pu}$，因此$P = 4\sin\delta$，负荷吸收$3.8\,\mathrm{pu}$。从平启动$\delta = 0$出发，对$f(\delta) = 4\sin\delta - 3.8$应用牛顿法。逐步执行迭代并观察切线：一旦接近解，收敛很快；但根靠近正弦曲线的顶部，那里斜率（雅可比矩阵）很小，所以最初几步会冲过头。当$P = 4$时，解处的雅可比矩阵将为零，牛顿法将失去二次收敛性；超过此值则根本无解。
:::

## 解耦潮流与直流潮流

在输电网络中$X\gg R$，线路两端的相角差很小。于是雅可比矩阵的非对角块很小：$\partial P/\partial V$含有$G_{ik}\cos\delta_{ik} + B_{ik}\sin\delta_{ik}$，当$G$与$\delta_{ik}$都很小时它很小；$\partial Q/\partial\delta$也类似。有功功率主要取决于相角，无功功率主要取决于电压幅值，这与[[power-systems/power-system-structure]]中馈线近似式的物理本质相同。

斯托特（Stott）与阿尔萨奇（Alsaç）的**快速解耦**潮流算法略去$J_{PV}$与$J_{Q\delta}$，并进一步用只由电纳构成的常数矩阵近似其余各块：
$$
\frac{\Delta\mathbf P}{\mathbf V} = B'\,\Delta\boldsymbol\delta,\qquad \frac{\Delta\mathbf Q}{\mathbf V} = B''\,\Delta\mathbf V,
$$ {#eq-fdlf}
其中$B'$与$B''$由$-B_{ik}$导出（$B'$中略去串联电阻与并联支路）。这两个矩阵只需因子分解一次，所以每次迭代只需两次三角回代。该方法比完整的牛顿-拉夫逊法需要多几次迭代，但每次迭代便宜得多；而且由于不平衡量是精确计算的，收敛后的答案是精确的。它是预想事故分析的主力工具。

::: theorem 直流潮流 {#thm-dc-pf}
若忽略所有线路电阻，取所有电压幅值为$1\,\mathrm{pu}$，并且相角差很小（$\sin\delta_{ik}\approx\delta_{ik}$），则电抗为$x_{ik}$的线路上的有功潮流为
$$
P_{ik} = \frac{\delta_i - \delta_k}{x_{ik}},
$$ {#eq-dc-flow}
注入量与相角之间满足**线性**方程组$\mathbf P = B'\boldsymbol\delta$，其中$B'$是$B'_{ii} = \sum_k 1/x_{ik}$、$B'_{ik} = -1/x_{ik}$并删去平衡母线所在行与列的矩阵。
:::

::: proof
对于连接电压为$V_i\angle\delta_i$与$V_k\angle\delta_k$的两条母线的无损线路，有功潮流为$V_iV_k\sin(\delta_i - \delta_k)/x_{ik}$（[[power-systems/line-models]]中的传输规律）。取$V_i = V_k = 1$，$\sin\delta_{ik}\approx\delta_{ik}$，即得[[#eq-dc-flow]]。对母线$i$处的各线路求和，$P_i = \sum_k(\delta_i - \delta_k)/x_{ik} = \bigl(\sum_k1/x_{ik}\bigr)\delta_i - \sum_k\delta_k/x_{ik}$，这正是$B'\boldsymbol\delta$的第$i$行。平衡母线相角为零，所以其列可以删去；其行也不需要，因为它的注入量与其他注入量相平衡（模型无损）。
:::

直流潮流是线性的、无需迭代，在输电网络上给出的线路潮流误差在几个百分点以内。电力市场用它来为阻塞定价，规划人员用它来快速筛选数以千计的停运情况。

::: example 三母线网络的直流潮流 {#ex-dc}
对[[#ex-gs]]的网络与注入量采用直流近似，并把线路潮流与精确解作比较。
::: solution
取$x_{12} = 0.06$、$x_{13} = 0.24$、$x_{23} = 0.18$，删去平衡母线1：
$$
B' = \begin{bmatrix}1/0.06 + 1/0.18 & -1/0.18\\ -1/0.18 & 1/0.24 + 1/0.18\end{bmatrix} = \begin{bmatrix}22.222 & -5.556\\ -5.556 & 9.722\end{bmatrix},\qquad \begin{bmatrix}P_2\\P_3\end{bmatrix} = \begin{bmatrix}0.4\\-1.2\end{bmatrix}.
$$
解得$\delta_2 = -0.0150\,\mathrm{rad} = -0.86^\circ$，$\delta_3 = -0.1320\,\mathrm{rad} = -7.56^\circ$。潮流为$P_{12} = 0.0150/0.06 = 0.250$，$P_{13} = 0.1320/0.24 = 0.550$，$P_{23} = (0.1320 - 0.0150)/0.18 = 0.650\,\mathrm{pu}$。精确的送端潮流为$0.282$、$0.586$与$0.679$。这里直流模型低估了$4$至$11\,\%$，主要是因为它忽略了$6.8\,\mathrm{MW}$的损耗（平衡母线也必须提供这部分功率）以及母线3处被压低的电压；不过，潮流的分布格局是正确的。
:::
:::

::: widget iterative
matrix: 22.222, -5.556; -5.556, 9.722
b: 0.4, -1.2
method: gauss-seidel
start: 0, 0
caption: 用高斯-赛德尔法求解[[#ex-dc]]的直流潮流$B'\boldsymbol\delta = \mathbf P$：两条直线是$(\delta_2, \delta_3)$平面上母线2与母线3的方程，它们的交点就是解$(-0.015, -0.132)$。每一轮先水平移动，再竖直移动。切换到雅可比迭代并比较残差的变化过程；再试一试$\omega$约为$1.2$的SOR。由于$B'$是对角占优的，每种方法都收敛。
:::

## 潮流的控制

潮流计算不只是预测；它们被用来选择调度运行人员所掌握的各种控制手段的整定值。

- **发电机电压。** 提高发电机的电压设定值会增加它提供的无功功率，并抬高附近的电压。有功功率由调速器与调度决定（[[power-systems/economic-dispatch-control]]）。
- **有载调压变压器。** 把[[#eq-tap]]中的变比$t$改变几个百分点（有载分接开关的调节范围一般为$\pm10\,\%$，每档约$1.25\,\%$），会在两侧之间转移无功功率，并调节其中一侧的电压。
- **并联电容器、电抗器与静止补偿器**在母线上注入或吸收无功功率，主要改变该处的电压幅值。
- **移相变压器**在线路两端的$\delta_i - \delta_k$上附加一个角度，由[[#eq-dc-flow]]，这直接改变线路的有功潮流；它们用于缓解并联路径的过载。
- **高压直流线路与柔性交流输电（FACTS）装置**（串联补偿、统一潮流控制器）直接设定潮流。

::: example 选择电容器组以支撑负荷母线电压 {#ex-capacitor}
在[[#ex-nr]]的系统中，负荷母线电压$0.9445\,\mathrm{pu}$低于最低限值$0.98\,\mathrm{pu}$。求在母线3装设的、能把电压提高到至少$0.98\,\mathrm{pu}$的最小并联电容器组（在$1\,\mathrm{pu}$电压下的额定值，$100\,\mathrm{MVA}$基准）。然后从以$5\,\mathrm{Mvar}$为级差的标准容量中选择一组电容器，并求相应的电压与损耗。
::: solution
一个巧妙的办法：暂时把母线3当作PV母线，取$V_3 = 0.98$、$P_3 = -1.2$，求解潮流，读出所需的净无功注入量。牛顿-拉夫逊法给出$Q_3 = -0.1883\,\mathrm{pu}$：该母线必须只是一个$18.8\,\mathrm{Mvar}$而不是$50\,\mathrm{Mvar}$的净消耗者，所以电容器必须在$0.98\,\mathrm{pu}$电压下提供$0.5 - 0.1883 = 0.3117\,\mathrm{pu}$。电容器的输出与$V^2$成正比，所以它在$1\,\mathrm{pu}$下的额定值为$0.3117/0.98^2 = 0.3246\,\mathrm{pu} = 32.5\,\mathrm{Mvar}$。

选择$35\,\mathrm{Mvar}$（在$Y_{33}$上加导纳$j0.35\,\mathrm{pu}$），再把母线3作为PQ母线求解：$V_3 = 0.983\angle-6.90^\circ\,\mathrm{pu}$，在限值以内。由于线路中流过的无功电流减少，损耗从$6.79\,\mathrm{MW}$降到$5.50\,\mathrm{MW}$；发电机2现在要吸收$11.5\,\mathrm{Mvar}$才能把自身电压维持在$1.04$。母线3的相角只稍有变化，从$-6.50^\circ$变为$-6.90^\circ$：正如下一节的解耦所预言的，无功补偿主要作用于电压幅值。与母线2处发电机的相互作用——其无功输出从$+10.2\,\mathrm{Mvar}$摆到$-11.5\,\mathrm{Mvar}$——正是促使工程师用完整的潮流计算、而不是用灵敏度估计来校核每个补偿方案的那类效应。
:::
:::

::: warning 收敛不等于正确
收敛的潮流计算只是为给定的数据找到了方程的**一个**解。如果数据有误（阻抗用错了基准、变压器分接头输在了错误的一侧、以MW计的负荷被当作标幺值输入），解就是错的，而电压往往只是看起来稍有异常。反之，不收敛常常预示着真实的问题：给定的负荷水平超出了网络的能力，越过了$P$–$V$曲线的鼻尖。务必检查解：电压在额定值的几个百分点以内，发电机$Q$在限值以内，损耗为几个百分点，且每条母线功率平衡。
:::

::: history
在数字计算机出现之前，潮流问题是在**交流网络分析仪**上求解的，它是用电阻、电感与电容在几百赫兹下搭建的网络缩比实验室模型；第一台商用分析仪于1929年在麻省理工学院建成，到20世纪40年代许多电力公司都拥有一台。沃德（J. B. Ward）与黑尔（H. W. Hale）于1956年发表了基于高斯-赛德尔型迭代的数字解法。20世纪60年代初，范内斯（Van Ness）等人把牛顿法应用于潮流计算；但真正使它能够用于大型系统的，是邦纳维尔电力管理局的威廉·廷尼（William F. Tinney）与克利福德·哈特（Clifford E. Hart）1967年的论文，该论文把牛顿法与保持稀疏性的有序消去法结合起来。布莱恩·斯托特（Brian Stott）与翁贡·阿尔萨奇（Ongun Alsaç）于1974年发表了快速解耦潮流算法。
:::

## 后续内容

节点导纳矩阵及其逆矩阵——节点阻抗矩阵——是[[power-systems/symmetrical-faults]]中故障计算的基础。潮流解给出这些计算所依据的故障前电压，也给出[[power-systems/power-system-stability]]中稳定性研究的初始运行点。[[power-systems/economic-dispatch-control]]中的经济调度决定潮流计算作为已知数据的发电机功率，而最优潮流则把二者结合起来。在现代运行中，潮流方程还是**状态估计**的基础——状态估计把潮流解拟合到数以千计的冗余、含噪声的量测上，这是[[power-systems/protection-smart-grid]]的主题。

::: summary
- $Y_{\text{bus}}$把注入电流与母线电压联系起来；对角元是母线处各导纳之和，非对角元是两条母线之间导纳的相反数。它是对称的（无移相器时）且稀疏的。
- 潮流方程$P_i - jQ_i = \mathbf V_i^*\sum_kY_{ik}\mathbf V_k$是非线性的；母线分为平衡母线（给定$V$、$\delta$）、PV母线（发电机：给定$P$、$V$）与PQ母线（负荷：给定$P$、$Q$）。
- 高斯-赛德尔法按$\mathbf V_i = \bigl((P_i - jQ_i)/\mathbf V_i^* - \sum_{k\ne i}Y_{ik}\mathbf V_k\bigr)/Y_{ii}$逐条母线更新：每步计算量小，线性收敛较慢。
- 牛顿-拉夫逊法用[[#eq-jacobian]]的雅可比矩阵求解$J\,\Delta\mathbf x = \Delta\mathbf s$：几次迭代即二次收敛，与网络规模无关。
- 由于$X\gg R$，$P$与相角耦合，$Q$与幅值耦合：快速解耦法使用常数矩阵$B'$、$B''$，直流潮流$\mathbf P = B'\boldsymbol\delta$是线性的。
- 电压由发电机励磁、分接头与无功补偿控制；有功潮流由调度、移相器与高压直流控制。
:::

## 习题

::: exercise 一个非对角元 {level=1 check="1/hypot(0.01,0.1)"}
两条母线由两条相同的平行线路连接，每条串联阻抗为$0.02 + j0.20\,\mathrm{pu}$。求$Y_{12}$，并给出其标幺幅值。
::: solution
两条线路并联后的阻抗为$0.01 + j0.10$，导纳为$0.990 - j9.901$。由[[#thm-ybus-rules]]，$Y_{12} = -0.990 + j9.901\,\mathrm{pu}$，幅值为$9.950\,\mathrm{pu}$。
:::
:::

::: exercise 方程的个数 {level=1 check="2*(200-1)-30"}
一个网络有$200$条母线，其中一条为平衡母线，$30$条为发电机（PV）母线。牛顿-拉夫逊潮流计算要求解多少个实方程？
::: solution
$199$条非平衡母线上的$P$方程与$169$条负荷母线上的$Q$方程：$199 + 169 = 368$，即$2(n - 1) - n_{PV}$。
:::
:::

::: exercise 直流潮流中的线路潮流 {level=1 check="100*(0.10-(-0.05))/0.15"}
在直流潮流中，母线4与母线7的相角分别为$0.10$与$-0.05\,\mathrm{rad}$，二者由一条电抗为$0.15\,\mathrm{pu}$（$100\,\mathrm{MVA}$基准）的线路连接。求从4流向7的潮流（MW）。
::: solution
$P_{47} = (0.10 + 0.05)/0.15 = 1.0\,\mathrm{pu} = 100\,\mathrm{MW}$。
:::
:::

::: exercise 节点导纳矩阵中的有载调压变压器 {level=2}
一台串联导纳为$y = -j10\,\mathrm{pu}$、在母线$i$侧有非标准变比$t = 1.05$的变压器连接母线$i$与$k$。写出它对$Y_{ii}$、$Y_{kk}$与$Y_{ik}$的贡献，以及等效π形电路。
::: solution
由[[#eq-tap]]：$Y_{ii}\mathrel{+}= y/t^2 = -j9.070$，$Y_{kk}\mathrel{+}= y = -j10$，$Y_{ik} = Y_{ki}\mathrel{+}= -y/t = j9.524$。π形电路的串联导纳为$y/t = -j9.524$，$i$端并联$y(1 - t)/t^2 = j0.454$（容性），$k$端并联$y(t - 1)/t = -j0.476$（感性）。验算：$Y_{ii} = -j9.524 + j0.454 = -j9.070$，$Y_{kk} = -j9.524 - j0.476 = -j10$。
:::
:::

::: exercise 两母线的一个牛顿步 {level=2 check="0.5/(1/0.2)"}
负荷母线2经$x = 0.2\,\mathrm{pu}$的无损线路由平衡母线1（$1\angle0$）供电，其电压幅值由就地补偿维持在$1\,\mathrm{pu}$。负荷为$P = 0.5\,\mathrm{pu}$。从$\delta_2 = 0$出发对$\delta_2$做一次牛顿迭代，并给出$\Delta\delta_2$的大小（弧度）。
::: solution
注入母线2的功率为$P_2 = V_2V_1\sin(\delta_2 - \delta_1)/x = 5\sin\delta_2$，给定的注入量为$-0.5$（负荷）。在$\delta_2 = 0$处，$\Delta P = -0.5$，$\partial P_2/\partial\delta_2 = 5\cos0 = 5$，所以$\Delta\delta_2 = -0.1\,\mathrm{rad}$，大小为$0.1$。精确答案为$\arcsin(-0.1) = -0.1002\,\mathrm{rad}$。
:::
:::

::: exercise 由平衡母线求损耗 {level=2 check="0.868+0.4-1.2"}
在[[#ex-nr]]中，通过对注入量求和验证总有功损耗的标幺值，并与各线路损耗$\mathbf S_{ik} + \mathbf S_{ki}$之和核对，已知$\mathbf S_{21} = -0.2789 - j0.2527$、$\mathbf S_{31} = -0.5536 - j0.2432$、$\mathbf S_{32} = -0.6464 - j0.2568$。
::: solution
$\sum P = 0.868 + 0.4 - 1.2 = 0.068\,\mathrm{pu}$。线路损耗：$0.2815 - 0.2789 = 0.0026$；$0.5864 - 0.5536 = 0.0328$；$0.6789 - 0.6464 = 0.0325$；合计$0.0679\,\mathrm{pu}$，二者一致。线路1–2虽然输送功率，但电阻低，损耗很小；几乎全部损耗都来自两条较长的线路。
:::
:::

::: exercise 平启动时的雅可比矩阵 {level=2 check="-(-0.104)-1.04^2*(-20)"}
由[[#eq-jacobian]]验证[[#ex-nr]]的雅可比矩阵中的元素$\partial P_2/\partial\delta_2 = 21.736$。
::: solution
$\partial P_2/\partial\delta_2 = -Q_2 - V_2^2B_{22}$，其中$Q_2 = -0.104$（在[[#ex-gs]]中算出），$V_2 = 1.04$，$B_{22} = -20$：$0.104 + 1.0816\times20 = 21.736$。
:::
:::

::: exercise 并联路径的移相器 {level=3}
两条并联线路连接母线1与母线2：线路A的$x_A = 0.10\,\mathrm{pu}$，线路B的$x_B = 0.20\,\mathrm{pu}$。从1到2共流过$1.5\,\mathrm{pu}$。线路A的额定值为$0.8\,\mathrm{pu}$。用直流模型求无控制时的潮流，以及与线路A串联的移相变压器必须引入的相移$\varphi$（使其有效相角差减小为$\delta_{12} - \varphi$），以使线路A的潮流降到其额定值。
::: hint
有移相器时，$P_A = (\delta_{12} - \varphi)/x_A$，$P_B = \delta_{12}/x_B$，且$P_A + P_B = 1.5$。
:::
::: solution
无控制时，潮流按电抗的反比分配：$P_A = 1.5\times0.2/0.3 = 1.0$（过载），$P_B = 0.5$，$\delta_{12} = 0.10\,\mathrm{rad}$。要使$P_A = 0.8$，需要$P_B = 0.7$，所以$\delta_{12} = 0.7\times0.2 = 0.14\,\mathrm{rad}$，由$0.8 = (0.14 - \varphi)/0.10$得$\varphi = 0.06\,\mathrm{rad} = 3.4^\circ$。代价是输电通道两端的相角变大，由$5.7^\circ$增至$8.0^\circ$，且总损耗略有增加，因为功率被迫流向阻抗较高的路径。
:::
:::

::: exercise 辐射状馈线的高斯-赛德尔迭代 {level=3}
负荷$\mathbf S = 0.8 + j0.4\,\mathrm{pu}$经$z = 0.05 + j0.15\,\mathrm{pu}$由电压为$1\angle0$的平衡母线供电。写出负荷电压的高斯-赛德尔更新式，从$\mathbf V_2 = 1$出发进行三次迭代，并与[[power-systems/power-system-structure]]中二次方程$V^4 + [2(PR + QX) - 1]V^2 + (P^2 + Q^2)(R^2 + X^2) = 0$的精确解比较。
::: hint
只有一条线路时，$Y_{22} = 1/z$，$Y_{21} = -1/z$，所以对于消耗的负荷$P + jQ$，[[#eq-gs]]化为$\mathbf V_2 = 1 - z(P - jQ)/\mathbf V_2^*$。
:::
::: solution
$\mathbf V_2\leftarrow 1 - (0.05 + j0.15)(0.8 - j0.4)/\mathbf V_2^* = 1 - (0.10 + j0.10)/\mathbf V_2^*$。
第1次迭代：$1 - (0.10 + j0.10) = 0.9 - j0.1$。
第2次迭代：$\mathbf V_2^* = 0.9 + j0.1$，$(0.10 + j0.10)/(0.9 + j0.1) = (0.10 + j0.10)(0.9 - j0.1)/0.82 = (0.10 + j0.08)/0.82 = 0.1220 + j0.0976$，所以$\mathbf V_2 = 0.8780 - j0.0976$。
第3次迭代：$(0.10 + j0.10)/(0.8780 + j0.0976) = 0.1250 + j0.1000$，所以$\mathbf V_2 = 0.8750 - j0.1000$，$V_2 = 0.8807$。
精确解：$PR + QX = 0.04 + 0.06 = 0.10$，$(P^2 + Q^2)(R^2 + X^2) = 0.8\times0.025 = 0.02$，所以$V^4 - 0.8V^2 + 0.02 = 0$，$V^2 = (0.8 + \sqrt{0.64 - 0.08})/2 = 0.7742$，$V = 0.8799$。三次迭代后误差已在$0.1\,\%$以内；这里收敛很快，因为负荷远离$P$–$V$曲线的鼻尖。
:::
:::
