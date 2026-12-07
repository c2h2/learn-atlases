手机的导航芯片每秒接收一次GPS定位，每次精确到几米；加速度计每秒读数一百次，在零点几秒内很精确，但在一分钟内漂移得很厉害。单独哪一个都给不出平滑而准确的轨迹。以正确的方式结合起来，它们给出的位置比任一个都好：加速度计填补定位之间的空隙，而定位制止漂移。航天器、飞机自动驾驶仪、扫地机器人、电池电量计以及每台接收机中的锁相环都在做同样的事——把一个量如何演变的模型与对它的一串含噪测量融合起来。对具有高斯噪声的线性系统最优地完成这一任务的算法就是**卡尔曼滤波器**。

本章分三步达到它。首先我们问“最佳估计”是什么意思，证明条件均值使均方误差最小，并且对高斯变量它是数据的线性函数——因此[[random-signals/optimal-filtering]]中的线性估计器此时在**所有**估计器中都是最优的。接着讨论**最小二乘**，它是由超定测量估计固定参数的主力工具，并给出它的统计依据。最后推导**离散卡尔曼滤波器**——一种对随时间变化的状态的递推估计器，并把它的稳态与维纳滤波器联系起来。所用的概率知识来自[[random-signals/probability-for-engineers]]，尤其是联合高斯向量；状态空间模型在[[control-systems/state-space-models]]中介绍，矩阵代数见数学图谱的[线性代数](/a/maths/lesson.php?c=linear-algebra&l=least-squares)课程。

## 最小均方误差估计

我们观测一个随机向量$\mathbf X$，想用某个函数$\hat{\mathbf S} = g(\mathbf X)$估计一个相关的随机向量$\mathbf S$（电压、位置、发送的符号）。通常的准则是**均方误差**$\E\bigl[\norm{\mathbf S - g(\mathbf X)}^2\bigr]$，它对大误差惩罚很重，并导致易于处理的数学。

::: theorem 条件均值是MMSE估计器 {#thm-conditional-mean}
在所有函数$g$中，使均方误差$\E\bigl[\norm{\mathbf S - g(\mathbf X)}^2\bigr]$最小的是**条件均值**

$$
\hat{\mathbf S}(\mathbf x) = \E[\mathbf S\mid\mathbf X = \mathbf x] = \int\mathbf s\,f_{\mathbf S\mid\mathbf X}(\mathbf s\mid\mathbf x)\,\dd\mathbf s .
$$ {#eq-cond-mean}

它的误差$\mathbf S - \hat{\mathbf S}$均值为零，且与$\mathbf X$的每个函数都不相关。
:::

::: proof
固定观测值$\mathbf x$。在$\mathbf X = \mathbf x$的条件下，估计$g(\mathbf x)$是一个常向量$\mathbf c$，且$\E[\norm{\mathbf S - \mathbf c}^2\mid\mathbf x] = \E[\norm{\mathbf S - \mathbf m}^2\mid\mathbf x] + \norm{\mathbf m - \mathbf c}^2$，其中$\mathbf m = \E[\mathbf S\mid\mathbf x]$（在$\mathbf m$附近展开平方；交叉项为零，因为$\E[\mathbf S - \mathbf m\mid\mathbf x] = \mathbf 0$）。当$\mathbf c = \mathbf m$时它最小。由于这一选择对每个$\mathbf x$都是最优的，它在对$\mathbf X$取平均的意义下也是最优的。对任意函数$\phi$，$\E[(\mathbf S - \hat{\mathbf S})\phi(\mathbf X)\T] = \E\bigl[\E[\mathbf S - \hat{\mathbf S}\mid\mathbf X]\phi(\mathbf X)\T\bigr] = \mathbf 0$。
:::

条件均值一般是数据的非线性函数，计算它需要完整的联合分布。[[random-signals/optimal-filtering#thm-orthogonality]]中的**线性MMSE**（LMMSE）估计器只需要均值和协方差，但它只在线性函数中是最优的。对一族分布，二者没有区别。

::: theorem 高斯条件分布 {#thm-gauss-cond}
若$\mathbf S$与$\mathbf X$联合高斯，均值为$\boldsymbol\mu_S$、$\boldsymbol\mu_X$，协方差为$\mathbf C_{SS}$、$\mathbf C_{XX}$（非奇异），$\mathbf C_{SX} = \E[(\mathbf S - \boldsymbol\mu_S)(\mathbf X - \boldsymbol\mu_X)\T]$，则给定$\mathbf X = \mathbf x$时$\mathbf S$的条件分布是高斯的，且

$$
\E[\mathbf S\mid\mathbf x] = \boldsymbol\mu_S + \mathbf C_{SX}\mathbf C_{XX}^{-1}(\mathbf x - \boldsymbol\mu_X), \qquad \operatorname{Cov}[\mathbf S\mid\mathbf x] = \mathbf C_{SS} - \mathbf C_{SX}\mathbf C_{XX}^{-1}\mathbf C_{XS}.
$$ {#eq-gauss-cond}

因此MMSE估计器是$\mathbf x$的线性（仿射）函数，与LMMSE估计器一致，而且它的误差协方差不依赖于观测值。
:::

::: proof
令$\mathbf A = \mathbf C_{SX}\mathbf C_{XX}^{-1}$，$\mathbf E = (\mathbf S - \boldsymbol\mu_S) - \mathbf A(\mathbf X - \boldsymbol\mu_X)$。则$\E[\mathbf E(\mathbf X - \boldsymbol\mu_X)\T] = \mathbf C_{SX} - \mathbf A\mathbf C_{XX} = \mathbf 0$。$(\mathbf E, \mathbf X)$是$(\mathbf S, \mathbf X)$的线性变换，因而是联合高斯的（[[random-signals/probability-for-engineers#thm-linear-gauss]]），又不相关，因而相互独立。所以给定$\mathbf X = \mathbf x$时，$\mathbf S = \boldsymbol\mu_S + \mathbf A(\mathbf x - \boldsymbol\mu_X) + \mathbf E$，其中$\mathbf E$仍为$\Normal(\mathbf 0, \operatorname{Cov}\mathbf E)$，且$\operatorname{Cov}\mathbf E = \mathbf C_{SS} - \mathbf A\mathbf C_{XS} - \mathbf C_{SX}\mathbf A\T + \mathbf A\mathbf C_{XX}\mathbf A\T = \mathbf C_{SS} - \mathbf C_{SX}\mathbf C_{XX}^{-1}\mathbf C_{XS}$。
:::

[[#eq-gauss-cond]]有两个特点值得体会。估计从先验均值$\boldsymbol\mu_S$出发，并按**意外量**$\mathbf x - \boldsymbol\mu_X$——观测到的与预期的之差——成比例地修正它。而协方差总是**减小**——信息永远不会有害——减小量$\mathbf C_{SX}\mathbf C_{XX}^{-1}\mathbf C_{XS}$取决于数据与未知量相关的强弱。卡尔曼滤波器不过是在每个时间步应用一次这个公式。

::: example 由含噪传感器估计温度 {#ex-temperature}
根据经验，室温$S$约为$21\,^\circ\mathrm{C}$，标准差为$2\,^\circ\mathrm{C}$（高斯先验）。一个热敏电阻的读数为$X = S + N$，其中高斯误差$N$的标准差为$1\,^\circ\mathrm{C}$，与$S$独立，读数显示$23.5\,^\circ\mathrm{C}$。求MMSE估计及其标准差。
::: solution
这里$\mu_S = \mu_X = 21$，$C_{SS} = 4$，$C_{SX} = \Cov(S, S + N) = 4$，$C_{XX} = 4 + 1 = 5$。由[[#eq-gauss-cond]]，

$$
\hat S = 21 + \frac45(23.5 - 21) = 23.0\,^\circ\mathrm{C}, \qquad \Var(S\mid x) = 4 - \frac{4\times4}{5} = 0.8\,(^\circ\mathrm{C})^2,
$$

标准差为$0.89\,^\circ\mathrm{C}$。估计从先验向读数移动了$80\,\%$的距离，因为读数（按方差计）比先验精确四倍，而结果比二者都更精确。写成方差倒数的形式，$1/0.8 = 1/4 + 1/1$：独立来源的**信息量**（方差的倒数）相加。
:::
:::

::: quiz
在[[#ex-temperature]]中，第二个同样质量的独立热敏电阻也读得$23.5\,^\circ\mathrm{C}$。新估计的方差是多少？
- [ ] $0.8$，因为第二个读数没有提供新信息
- [ ] $0.5$，传感器方差的一半
- [x] $0.444$，由$1/(1/4 + 1/1 + 1/1)$得到
- [ ] $0.4$，$0.8$的一半
::: solution
信息量相加：$1/4 + 1 + 1 = 2.25$，所以方差为$1/2.25 = 0.444\,(^\circ\mathrm{C})^2$。第二个传感器的帮助几乎与第一个一样大，但改善并不完全是减半，因为先验的贡献是固定的。（估计变为$21 + 2.5\times(2/2.25) = 23.22\,^\circ\mathrm{C}$。）
:::
:::

::: remark 条件均值为非线性时
对非高斯问题，条件均值可能比最佳线性估计好得多。若比特$S = \pm1$（等可能）被接收为$X = S + N$，$N\sim\Normal(0, \sigma^2)$，则条件均值为$\E[S\mid x] = \tanh(x/\sigma^2)$，一个软限幅器，而LMMSE估计为$x/(1 + \sigma^2)$；[[#exr-tanh]]比较了它们的误差。软限幅器形式正是[[information-theory/modern-codes]]中的“软判决”译码器在各级之间传递的量。
:::

## 最小二乘

未知量常常不是随机的，而是一个固定的未知参数向量$\boldsymbol\theta$——传感器的增益和偏移、信道的系数——并且我们有比未知量更多的测量，它们之间是线性关系：

$$
\mathbf z = \mathbf H\boldsymbol\theta + \mathbf v,
$$ {#eq-linear-model}

其中$\mathbf z\in\R^m$，$\mathbf H$是已知的列满秩$m\times n$矩阵（$m > n$），$\mathbf v$是协方差为$\mathbf R$的零均值噪声向量。没有关于$\boldsymbol\theta$的先验，我们无法构造条件均值，但可以选择$\hat{\boldsymbol\theta}$，使预测的测量值$\mathbf H\hat{\boldsymbol\theta}$尽可能接近实际测量值。

::: theorem 最小二乘与高斯–马尔可夫定理 {#thm-ls}
使$(\mathbf z - \mathbf H\boldsymbol\theta)\T\mathbf R^{-1}(\mathbf z - \mathbf H\boldsymbol\theta)$最小的**加权最小二乘**估计为

$$
\hat{\boldsymbol\theta} = \bigl(\mathbf H\T\mathbf R^{-1}\mathbf H\bigr)^{-1}\mathbf H\T\mathbf R^{-1}\mathbf z, \qquad \operatorname{Cov}\hat{\boldsymbol\theta} = \bigl(\mathbf H\T\mathbf R^{-1}\mathbf H\bigr)^{-1}.
$$ {#eq-wls}

它是无偏的，并且在所有线性无偏估计量中协方差最小（它是**最佳线性无偏估计量**，BLUE）。当$\mathbf R = \sigma^2\mathbf I$时它化为普通最小二乘$\hat{\boldsymbol\theta} = (\mathbf H\T\mathbf H)^{-1}\mathbf H\T\mathbf z$，协方差为$\sigma^2(\mathbf H\T\mathbf H)^{-1}$。若$\mathbf v$是高斯的，$\hat{\boldsymbol\theta}$也是最大似然估计。
:::

::: proof
令加权代价的梯度为零，得**正规方程**$\mathbf H\T\mathbf R^{-1}\mathbf H\boldsymbol\theta = \mathbf H\T\mathbf R^{-1}\mathbf z$，其解为[[#eq-wls]]（$\mathbf H\T\mathbf R^{-1}\mathbf H$正定，因为$\mathbf H$列满秩）。写$\hat{\boldsymbol\theta} = \mathbf L\mathbf z$，其中$\mathbf L = (\mathbf H\T\mathbf R^{-1}\mathbf H)^{-1}\mathbf H\T\mathbf R^{-1}$；则$\mathbf L\mathbf H = \mathbf I$，所以$\E\hat{\boldsymbol\theta} = \boldsymbol\theta$，且$\operatorname{Cov}\hat{\boldsymbol\theta} = \mathbf L\mathbf R\mathbf L\T = (\mathbf H\T\mathbf R^{-1}\mathbf H)^{-1}$。任何其他线性无偏估计量都是$(\mathbf L + \mathbf D)\mathbf z$，其中$\mathbf D\mathbf H = \mathbf 0$；它的协方差为$(\mathbf L + \mathbf D)\mathbf R(\mathbf L + \mathbf D)\T = \mathbf L\mathbf R\mathbf L\T + \mathbf D\mathbf R\mathbf D\T$，因为$\mathbf L\mathbf R\mathbf D\T = (\mathbf H\T\mathbf R^{-1}\mathbf H)^{-1}(\mathbf D\mathbf H)\T = \mathbf 0$。多出的项是半正定的。对高斯$\mathbf v$，对数似然函数在相差常数的意义下等于负的一半加权代价。
:::

最简单的情形是对一个常数测量$m$次：$\mathbf H = [1, \ldots, 1]\T$，$\mathbf R = \sigma^2\mathbf I$，[[#eq-wls]]给出样本均值，方差为$\sigma^2/m$。方差$\sigma_i^2$各不相同时，它给出按方差倒数加权的均值$\hat\theta = \sum(z_i/\sigma_i^2)/\sum(1/\sigma_i^2)$，方差为$1/\sum(1/\sigma_i^2)$，这就是去掉先验后[[#ex-temperature]]中信息量相加的规则。

::: example 校准传感器 {#ex-calibration}
对一个压力变送器施加五个已知压力$p = 0, 1, 2, 3, 4$（单位为$\mathrm{bar}$），得到输出$z = 0.12, 1.05, 1.98, 3.10, 3.95$（单位为$\mathrm{V}$）。用最小二乘拟合$z = \theta_0 + \theta_1p$，并在读数有标准差为$0.05\,\mathrm{V}$的独立误差时估计增益的不确定度。
::: solution
$\mathbf H$的各行为$[1, p_i]$。求解正规方程就是熟悉的回归公式：由$\bar p = 2$，$\bar z = 2.04$，$\sum(p_i - \bar p)^2 = 10$和$\sum(p_i - \bar p)(z_i - \bar z) = 9.71$，

$$
\hat\theta_1 = \frac{9.71}{10} = 0.971\,\mathrm{V/bar}, \qquad \hat\theta_0 = \bar z - \hat\theta_1\bar p = 0.098\,\mathrm{V}.
$$

残差为$0.022, -0.019, -0.060, 0.089, -0.032\,\mathrm{V}$。由[[#eq-wls]]，取$\mathbf R = \sigma^2\mathbf I$，斜率的方差为$\sigma^2/\sum(p_i - \bar p)^2$，所以其标准差为$0.05/\sqrt{10} = 0.016\,\mathrm{V/bar}$，偏移的标准差为$0.05\sqrt{1/5 + \bar p^2/10} = 0.039\,\mathrm{V}$。（若改由残差估计$\sigma$，$s = \sqrt{\sum e_i^2/(5 - 2)} = 0.067\,\mathrm{V}$，则斜率的不确定度为$0.021\,\mathrm{V/bar}$。）把校准点分布得更开，可以增大$\sum(p_i - \bar p)^2$，从而改善增益估计。
:::
:::

::: widget regression
points: 0,0.12; 1,1.05; 2,1.98; 3,3.10; 4,3.95
degree: 1
residuals: true
caption: [[#ex-calibration]]的校准数据及其最小二乘直线和残差。拖动一个点，看看单个坏读数如何拉动直线——最小二乘对大误差的权重很重，对离群值敏感。把次数提高到$4$，多项式就会穿过每一个点：对噪声的完美拟合，却是传感器的拙劣模型。
:::

::: warning 最小二乘不稳健
最小二乘假定每个测量误差都来自同一个性质良好（理想情况下是高斯）的分布。单个粗大误差——一个毛刺、一个错误的单位、一个饱和的读数——就能把估计推到任意远处，因为它的残差平方在代价中占主导。在相信一个拟合之前先看看残差；用明确且有记录的规则剔除离群值或降低其权重；并且要记住，协方差公式$(\mathbf H\T\mathbf R^{-1}\mathbf H)^{-1}$的好坏取决于所假定的$\mathbf R$。
:::

## 离散卡尔曼滤波器

### 状态空间模型

现在让未知量随时间变化。线性**状态空间模型**描述一个状态向量$\mathbf x_k$（位置和速度、电池的电量、振荡器的相位和频率），它的演变和测量为

$$
\mathbf x_{k+1} = \mathbf F\mathbf x_k + \mathbf w_k, \qquad \mathbf z_k = \mathbf H\mathbf x_k + \mathbf v_k,
$$ {#eq-state-space}

其中$\mathbf F$是状态转移矩阵，$\mathbf H$是测量矩阵，**过程噪声**$\mathbf w_k$和**测量噪声**$\mathbf v_k$均值为零、是白的（各步之间独立）、相互独立且是高斯的，协方差分别为$\mathbf Q$和$\mathbf R$。初始状态是高斯的，均值为$\hat{\mathbf x}_0$，协方差为$\mathbf P_0$，与噪声独立。（状态方程中可以加上已知输入$\mathbf G\mathbf u_k$；它们使预测平移，此外不改变任何东西。）这个模型是[[random-signals/random-signals-lti#thm-factorisation]]中成形滤波器的向量版本：白噪声驱动一个线性系统。

在每一步$k$，我们想要在给定迄今所有测量$\mathbf z_1, \ldots, \mathbf z_k$的条件下$\mathbf x_k$的MMSE估计。由于一切都是联合高斯的，由[[#thm-gauss-cond]]，这个估计是数据的线性函数，其误差协方差可以预先算出。卡尔曼滤波器递推地计算这两者，使每个新测量的计算量都是固定的，无论记录有多长。

::: algorithm 卡尔曼滤波器 {#alg-kalman}
从$\hat{\mathbf x}_{0\mid0} = \hat{\mathbf x}_0$和$\mathbf P_{0\mid0} = \mathbf P_0$出发。对$k = 1, 2, \ldots$：

1. **预测**状态及其误差协方差：

$$
\hat{\mathbf x}_{k\mid k-1} = \mathbf F\hat{\mathbf x}_{k-1\mid k-1}, \qquad \mathbf P_{k\mid k-1} = \mathbf F\mathbf P_{k-1\mid k-1}\mathbf F\T + \mathbf Q .
$$ {#eq-kf-predict}

2. 由新息协方差$\mathbf S_k$**计算增益**：

$$
\mathbf S_k = \mathbf H\mathbf P_{k\mid k-1}\mathbf H\T + \mathbf R, \qquad \mathbf K_k = \mathbf P_{k\mid k-1}\mathbf H\T\mathbf S_k^{-1}.
$$ {#eq-kf-gain}

3. 用测量$\mathbf z_k$**更新**：

$$
\hat{\mathbf x}_{k\mid k} = \hat{\mathbf x}_{k\mid k-1} + \mathbf K_k\bigl(\mathbf z_k - \mathbf H\hat{\mathbf x}_{k\mid k-1}\bigr), \qquad \mathbf P_{k\mid k} = (\mathbf I - \mathbf K_k\mathbf H)\mathbf P_{k\mid k-1}.
$$ {#eq-kf-update}

向量$\boldsymbol\nu_k = \mathbf z_k - \mathbf H\hat{\mathbf x}_{k\mid k-1}$是**新息**：新测量中无法被预测的部分。
:::

::: theorem 卡尔曼滤波器的最优性 {#thm-kalman}
对高斯模型[[#eq-state-space]]，由[[#alg-kalman]]得到的$\hat{\mathbf x}_{k\mid k}$是条件均值$\E[\mathbf x_k\mid\mathbf z_1, \ldots, \mathbf z_k]$，因而是MMSE估计，而$\mathbf P_{k\mid k}$是它的误差协方差。新息$\boldsymbol\nu_k$是白的，协方差为$\mathbf S_k$。没有高斯假设时，该滤波器仍是最佳**线性**估计器。
:::

::: proof
用归纳法。设在给定$\mathcal Z_{k-1} = \{\mathbf z_1, \ldots, \mathbf z_{k-1}\}$的条件下，$\mathbf x_{k-1}$是均值为$\hat{\mathbf x}_{k-1\mid k-1}$、协方差为$\mathbf P_{k-1\mid k-1}$的高斯向量（按假设，$k = 1$时成立）。

**预测。** $\mathbf x_k = \mathbf F\mathbf x_{k-1} + \mathbf w_{k-1}$，其中$\mathbf w_{k-1}$与$\mathbf x_{k-1}$以及$\mathcal Z_{k-1}$独立。因此给定$\mathcal Z_{k-1}$时，$\mathbf x_k$是均值为$\mathbf F\hat{\mathbf x}_{k-1\mid k-1}$、协方差为$\mathbf F\mathbf P_{k-1\mid k-1}\mathbf F\T + \mathbf Q$的高斯向量（[[random-signals/probability-for-engineers#thm-linear-gauss]]）：这就是[[#eq-kf-predict]]。

**更新。** 仍在$\mathcal Z_{k-1}$的条件下，$(\mathbf x_k, \mathbf z_k)$是联合高斯的，其中$\mathbf z_k = \mathbf H\mathbf x_k + \mathbf v_k$，$\mathbf v_k$与其他一切独立。它的矩为：$\mathbf z_k$的均值$\mathbf H\hat{\mathbf x}_{k\mid k-1}$；$\mathbf z_k$的协方差$\mathbf H\mathbf P_{k\mid k-1}\mathbf H\T + \mathbf R = \mathbf S_k$；互协方差$\Cov(\mathbf x_k, \mathbf z_k) = \mathbf P_{k\mid k-1}\mathbf H\T$。再以$\mathbf z_k$的值为条件，[[#thm-gauss-cond]]给出

$$
\hat{\mathbf x}_{k\mid k} = \hat{\mathbf x}_{k\mid k-1} + \mathbf P_{k\mid k-1}\mathbf H\T\mathbf S_k^{-1}(\mathbf z_k - \mathbf H\hat{\mathbf x}_{k\mid k-1}), \qquad \mathbf P_{k\mid k} = \mathbf P_{k\mid k-1} - \mathbf P_{k\mid k-1}\mathbf H\T\mathbf S_k^{-1}\mathbf H\mathbf P_{k\mid k-1},
$$

这就是[[#eq-kf-gain]]–[[#eq-kf-update]]，而条件分布仍是高斯的，归纳完成。新息$\boldsymbol\nu_k$是由$\mathcal Z_{k-1}$对$\mathbf z_k$作MMSE预测的误差，所以由[[#thm-conditional-mean]]，它与$\mathcal Z_{k-1}$的所有函数（包括先前的新息）都不相关：新息是白的。关于线性最优性的论断，只需用正交性原理代替高斯条件分布重复上述论证即可。
:::

其结构就是[[#ex-temperature]]中已经见过的：预测、比较、修正。增益$\mathbf K_k$平衡两种信息来源。若预测不确定（$\mathbf P_{k\mid k-1}$大）或传感器精确（$\mathbf R$小），$\mathbf K_k$就大，滤波器跟随测量；若模型可信而传感器含噪，$\mathbf K_k$就小，滤波器靠自己的预测滑行。还要注意，$\mathbf P$和$\mathbf K$不依赖于测量值，只依赖于模型：它们可以离线计算，而$\mathbf P$预先告诉设计者滤波器会有多精确。

### 标量滤波器

对单个状态，这些方程一目了然。取一个按随机游走漂移的量$x_{k+1} = x_k + w_k$，直接测量$z_k = x_k + v_k$，$\Var w = q$，$\Var v = r$。于是$F = H = 1$，且

$$
P^-_k = P_{k-1} + q, \qquad K_k = \frac{P^-_k}{P^-_k + r}, \qquad \hat x_k = \hat x_{k-1} + K_k(z_k - \hat x_{k-1}), \qquad P_k = (1 - K_k)P^-_k .
$$

两种极限情形很有启发性。

- 被反复测量的**常数**（$q = 0$）。取$P_0\to\infty$（没有先验知识），则$P_1 = r$，此后$P_k = r/k$，$K_k = 1/k$：更新$\hat x_k = \hat x_{k-1} + \frac1k(z_k - \hat x_{k-1})$恰好就是$k$个测量的滑动平均。增益趋于零——滤波器最终不再听取测量——这对真正的常数是对的，但若这个“常数”实际上在漂移，就是灾难性的。
- **漂移的量**（$q > 0$）。协方差收敛到一个稳态，在该稳态中，预测所增加的不确定性$q$与每次测量获得的信息相平衡。

::: theorem 稳态标量卡尔曼滤波器 {#thm-steady}
对随机游走$x_{k+1} = x_k + w_k$，$z_k = x_k + v_k$，$q > 0$，预测方差收敛到$P^2 - qP - qr = 0$的正根，

$$
P^- = \frac{q + \sqrt{q^2 + 4qr}}{2}, \qquad K = \frac{P^-}{P^- + r}, \qquad P = (1 - K)P^- = Kr,
$$ {#eq-steady}

而滤波器变为一阶递归$\hat x_k = (1 - K)\hat x_{k-1} + Kz_k$，即一个指数平滑器。
:::

::: proof
在稳态中$P^- = P + q$，$P = P^-r/(P^- + r)$。消去$P$：$P^- - q = P^-r/(P^- + r)$，即$(P^- - q)(P^- + r) = P^-r$，化简为$(P^-)^2 - qP^- - qr = 0$。它的正根就是[[#eq-steady}]。从任何$P_0 \ge 0$出发都收敛，因为映射$P^-\mapsto\frac{P^-r}{P^- + r} + q$是递增的上凸函数，且只有一个正不动点，所以迭代单调地趋近它。最后$P = (1 - K)P^- = \frac{r}{P^- + r}P^- = Kr$。
:::

::: example 跟踪漂移的偏移 {#ex-drift}
某放大器的偏移按随机游走漂移，每个样本的增量方差为$q = 1\,\mathrm{\mu V^2}$，每个样本都以方差为$r = 4\,\mathrm{\mu V^2}$的噪声进行测量。求稳态增益和卡尔曼估计误差的有效值，并与原始测量比较。
::: solution
由[[#eq-steady]]，$P^- = (1 + \sqrt{1 + 16})/2 = 2.562\,\mathrm{\mu V^2}$，$K = 2.562/6.562 = 0.390$，$P = 0.390\times4 = 1.562\,\mathrm{\mu V^2}$。估计误差的有效值为$\sqrt{1.562} = 1.25\,\mu\mathrm{V}$，而单次原始测量为$2\,\mu\mathrm{V}$。滤波器$\hat x_k = 0.610\hat x_{k-1} + 0.390z_k$大约在$1/K\approx2.6$个样本上平均：足以降低噪声，又不至于多到跟不上漂移。若漂移更慢（比如$q = 0.01$），增益将降到$0.048$，滤波器将在约$20$个样本上平均。
:::
:::

::: widget plot
f: (r*(q + sqrt(q^2 + 4*q*r))/2)/((q + sqrt(q^2 + 4*q*r))/2 + r)/r; ((q + sqrt(q^2 + 4*q*r))/2)/((q + sqrt(q^2 + 4*q*r))/2 + r)
x: 0, 1
y: 0, 1.05
sliders: q=1:0.01:10:0.01; r=4:0.1:20:0.1
labels: P/r\ \text{（相对于原始测量的误差）}; K\ \text{（增益）}
caption: 在噪声中观测的随机游走的稳态卡尔曼增益$K$和误差方差$P/r$，作为过程噪声方差$q$和测量噪声方差$r$的函数（曲线在$x$方向上是常数；读它们的高度）。由于$P = Kr$，两条线重合：增益也就是测量噪声中残存下来的比例。使$q$相对于$r$很小，二者都下降——缓慢漂移的量可以大量平均；使$q$很大，则$K\to1$，滤波器只是让测量直接通过。
:::

### 跟踪滤波器

::: example 跟踪位置与速度 {#ex-cv-tracker}
一辆车沿直线以近似恒定的速度运动：每秒钟它的速度都因一个标准差为$\sigma_a = 0.2\,\mathrm{m/s^2}$、在该秒内保持不变的随机加速度而改变。雷达每秒测量一次它的位置，误差为$\sigma_r = 5\,\mathrm{m}$。建立卡尔曼滤波器，并由仿真报告其稳态精度。
::: solution
取状态$\mathbf x = [\text{位置}, \text{速度}]\T$，$\Delta t = 1\,\mathrm{s}$，一步内的恒定加速度$a$使位置增加$\frac12a\Delta t^2$，使速度增加$a\Delta t$：

$$
\mathbf F = \begin{bmatrix}1 & \Delta t\\ 0 & 1\end{bmatrix}, \quad \mathbf Q = \sigma_a^2\begin{bmatrix}\Delta t^4/4 & \Delta t^3/2\\ \Delta t^3/2 & \Delta t^2\end{bmatrix} = \begin{bmatrix}0.01 & 0.02\\0.02 & 0.04\end{bmatrix}, \quad \mathbf H = \begin{bmatrix}1 & 0\end{bmatrix}, \quad R = 25\,\mathrm{m^2}.
$$

从一个模糊的初始协方差出发运行[[#alg-kalman]]，$\mathbf P$在几十步内收敛到

$$
\mathbf P_{k\mid k} \to \begin{bmatrix}6.15 & 0.868\\0.868 & 0.264\end{bmatrix}, \qquad \mathbf K \to \begin{bmatrix}0.246\\0.0347\end{bmatrix},
$$

所以预测精度为位置$\sqrt{6.15} = 2.48\,\mathrm{m}$，速度$\sqrt{0.264} = 0.51\,\mathrm{m/s}$——而雷达根本不测量速度。一个Python仿真（`random.seed(17)`，$500$步，初速度$10\,\mathrm{m/s}$，误差在前$50$步之后取平均）输出的原始测量误差有效值为$4.97\,\mathrm{m}$，滤波后位置误差有效值为$2.32\,\mathrm{m}$，速度误差有效值为$0.46\,\mathrm{m/s}$，与协方差相符（一个相关误差的$450$步样本并不大，所以吻合到约$10\,\%$正是应有的预期）。
:::
:::

### 稳态与维纳滤波器

对于状态能观且受噪声驱动的时不变模型，$\mathbf P_{k\mid k-1}$收敛到**离散代数里卡蒂方程**的解

$$
\mathbf P = \mathbf F\mathbf P\mathbf F\T + \mathbf Q - \mathbf F\mathbf P\mathbf H\T(\mathbf H\mathbf P\mathbf H\T + \mathbf R)^{-1}\mathbf H\mathbf P\mathbf F\T,
$$ {#eq-dare}

而增益收敛到一个常数$\mathbf K$。此时滤波器是从$\mathbf z$到$\hat{\mathbf x}$的固定LTI系统，并且由于它在所有因果估计器中使均方误差最小，它**就是**[[random-signals/optimal-filtering]]中的因果维纳滤波器。卡尔曼形式有三个优点：它不需要谱分解，它精确地处理启动暂态和时变模型，并且无需任何改变就能推广到多输入多输出。

一个直接的检验：在单位白噪声中观测的一阶过程$S[n] = 0.9S[n - 1] + W[n]$，即[[random-signals/optimal-filtering#ex-fir-wiener]]中的例子，是一个$F = 0.9$、$H = 1$、$q = 1$、$r = 1$的标量状态空间模型。迭代里卡蒂递推得$P^- = 1.484$，$K = 0.5974$，误差方差$P = 0.5974$——恰好就是那里越来越长的FIR维纳滤波器所逼近的极限$0.5974$。类似地，该章中洛伦兹例子的连续时间版本的稳态误差为$\frac{N_0}{2}(b - a)$，滤波器为$(b - a)/(s + b)$，正是那里引用的因果维纳解。

::: application 实践中的卡尔曼滤波器
卡尔曼滤波器的第一个重大应用是20世纪60年代阿波罗飞船的导航系统，它把惯性测量与恒星观测和地面雷达融合起来。如今它运行于每一台GPS接收机中（由伪距估计位置、速度和时钟误差），运行于把陀螺仪和加速度计与GPS或磁力计融合的惯性导航单元中，运行于由电流和电压估计荷电状态的电池管理系统中，也运行于雷达和通信接收机的跟踪环路中。大多数实际系统是非线性的，使用在当前估计附近对$\mathbf F$和$\mathbf H$线性化的**扩展卡尔曼滤波器**，或使用让一小组样本点通过非线性的**无迹卡尔曼滤波器**。实践中一个标准的合理性检查是检验新息是否为白的、是否符合预测协方差$\mathbf S_k$：新息相关或过大的滤波器，其模型是错的。
:::

::: history
卡尔·弗里德里希·高斯（Carl Friedrich Gauss）从1795年起使用最小二乘法，由几周的观测预测小行星谷神星的轨道，并于1809年发表了该方法；阿德里安-马里·勒让德（Adrien-Marie Legendre）已于1805年独立发表了它。安德烈·马尔可夫（Andrey Markov）的工作以及后来亚历山大·艾特肯（Alexander Aitken）1935年的工作，确立了广义最小二乘估计量的最小方差性质，即现在所称的高斯–马尔可夫定理。鲁道夫·E·卡尔曼（Rudolf E. Kálmán）于1960年发表了离散时间递推滤波器，1961年与理查德·布西（Richard Bucy）发表了连续时间版本；彼得·斯韦林（Peter Swerling）和鲁斯兰·斯特拉托诺维奇（Ruslan Stratonovich）也得到了密切相关的结果。NASA艾姆斯研究中心的斯坦利·施密特（Stanley Schmidt）在20世纪60年代初为阿波罗导航计算机开发了扩展卡尔曼滤波器。
:::

## 后续内容

估计与控制在状态空间框架中相遇：卡尔曼滤波器是[[control-systems/state-feedback]]中最优状态反馈控制器的对偶，二者一起构成线性二次高斯（LQG）控制器；[[control-systems/state-space-models]]中的观测器就是增益由人工选择的卡尔曼滤波器。[[dsp/spectral-analysis]]中的自适应滤波器和谱估计使用递推最小二乘，即针对常参数向量的卡尔曼滤波器。在通信中，[[communication-systems/digital-modulation]]和[[communication-systems/wireless-communication]]中的信道估计以及载波与定时恢复正是这类估计问题，而[[#exr-tanh]]中的软估计则输入到[[information-theory/modern-codes]]的迭代译码器中。

::: summary
- MMSE估计器是条件均值$\E[\mathbf S\mid\mathbf X]$；它的误差与数据的每个函数都不相关。
- 对联合高斯变量，$\E[\mathbf S\mid\mathbf x] = \boldsymbol\mu_S + \mathbf C_{SX}\mathbf C_{XX}^{-1}(\mathbf x - \boldsymbol\mu_X)$，协方差为$\mathbf C_{SS} - \mathbf C_{SX}\mathbf C_{XX}^{-1}\mathbf C_{XS}$：线性的，且与LMMSE估计相同。独立来源的信息量（方差的倒数）相加。
- 最小二乘$\hat{\boldsymbol\theta} = (\mathbf H\T\mathbf R^{-1}\mathbf H)^{-1}\mathbf H\T\mathbf R^{-1}\mathbf z$是最佳线性无偏估计量，协方差为$(\mathbf H\T\mathbf R^{-1}\mathbf H)^{-1}$；它对离群值敏感。
- 卡尔曼滤波器交替进行预测（$\mathbf F\hat{\mathbf x}$，$\mathbf F\mathbf P\mathbf F\T + \mathbf Q$）和以增益$\mathbf K = \mathbf P\mathbf H\T(\mathbf H\mathbf P\mathbf H\T + \mathbf R)^{-1}$进行的更新；它是线性高斯模型的MMSE估计器，其新息是白的。
- 对常数，卡尔曼滤波器就是滑动平均（$K_k = 1/k$）；对随机游走，它收敛到一个指数平滑器，$P^- = \frac12(q + \sqrt{q^2 + 4qr})$。
- 在稳态下卡尔曼滤波器就是因果维纳滤波器，它由里卡蒂方程而不是谱分解得到。
:::

## 习题

::: exercise 对测量求平均 {level=1 check="0.002"}
对一个电压测量$25$次，各次误差独立，标准差为$10\,\mathrm{mV}$。读数平均值的标准差是多少伏？
::: solution
由[[#thm-ls]]，取$\mathbf H = [1, \ldots, 1]\T$，$\sigma/\sqrt m = 10\,\mathrm{mV}/5 = 2\,\mathrm{mV}$。
:::
:::

::: exercise 高斯条件均值 {level=1 check="2"}
$X$与$Y$联合高斯，均值为零，$\sigma_X = 2$，$\sigma_Y = 3$，相关系数$\rho = 0.5$。求$\E[X\mid Y = 6]$和$\Var(X\mid Y = 6)$。
::: solution
$C_{XY} = \rho\sigma_X\sigma_Y = 3$，$C_{YY} = 9$，所以$\E[X\mid y] = \frac{3}{9}\times6 = 2$，$\Var(X\mid y) = 4 - 3^2/9 = 3$，即$\sigma_X^2(1 - \rho^2)$。
:::
:::

::: exercise 稳态增益 {level=1 check="0.0951249"}
一个$q = 0.01$的随机游走以噪声方差$r = 1$被测量。求稳态卡尔曼增益。
::: solution
$P^- = (0.01 + \sqrt{0.0001 + 0.04})/2 = (0.01 + 0.20025)/2 = 0.10512$，所以$K = 0.10512/1.10512 = 0.0951$。
:::
:::

::: exercise 融合两个传感器 {level=2 check="0.8"}
两个独立的传感器测量同一个量，误差标准差分别为$1$和$2$（单位相同），没有先验信息。求最佳线性无偏组合的权重以及结果的方差。
::: solution
方差倒数权重为$1$和$\tfrac14$，归一化后：$\hat\theta = (z_1 + z_2/4)/(1.25) = 0.8z_1 + 0.2z_2$，方差为$1/(1 + 0.25) = 0.8$。较差的传感器仍有帮助，把方差从$1$降到$0.8$。
:::
:::

::: exercise 作为卡尔曼滤波器的滑动平均 {level=2}
对以噪声方差$r$测量的常数$x$（$q = 0$），先验方差为$P_0$，证明$P_k = \dfrac{P_0r}{r + kP_0}$，$K_k = \dfrac{P_0}{r + kP_0}$。当$P_0\to\infty$和$P_0\to0$时会怎样？
::: solution
由$q = 0$，$P^-_k = P_{k-1}$，$P_k = P_{k-1}r/(P_{k-1} + r)$，即$1/P_k = 1/P_{k-1} + 1/r$。所以$1/P_k = 1/P_0 + k/r$，得$P_k = P_0r/(r + kP_0)$，且$K_k = P_{k-1}/(P_{k-1} + r) = P_k/r = P_0/(r + kP_0)$。当$P_0\to\infty$时，$K_k\to1/k$，$P_k\to r/k$：滑动平均。当$P_0\to0$时，$K_k\to0$：先验是确定的，测量被忽略。
:::
:::

::: exercise 正弦波的最小二乘 {level=2}
频率$f_0$已知、幅度和相位未知的正弦波写成$z(t) = a\cos2\pi f_0t + b\sin2\pi f_0t$，在$t_n = n/(4f_0)$，$n = 0, \ldots, 7$（两个周期，每周期四个样本）处采样，测量噪声是方差为$\sigma^2$的白噪声。建立$\mathbf H$，并证明$\hat a = \frac14(z_0 - z_2 + z_4 - z_6)$，$\hat b = \frac14(z_1 - z_3 + z_5 - z_7)$，各自方差为$\sigma^2/4$。
::: solution
$\mathbf H$的各行为$[\cos(\pi n/2), \sin(\pi n/2)]$：$[1, 0], [0, 1], [-1, 0], [0, -1]$，重复两次。于是$\mathbf H\T\mathbf H = \diag(4, 4)$（各列正交），且$\mathbf H\T\mathbf z = [z_0 - z_2 + z_4 - z_6,\ z_1 - z_3 + z_5 - z_7]\T$。因此$\hat{\boldsymbol\theta} = \frac14\mathbf H\T\mathbf z$，如所述，协方差为$\sigma^2(\mathbf H\T\mathbf H)^{-1} = \frac{\sigma^2}{4}\mathbf I$。这是一个两频率仓的DFT：在正交正弦波上作最小二乘就是傅里叶分析，锁相放大器和数字功率计正是这样提取已知频率分量的。
:::
:::

::: exercise 比特的软估计 {#exr-tanh level=3}
比特$S = \pm1$（等可能）被接收为$X = S + N$，$N\sim\Normal(0, \sigma^2)$。(a) 证明$\E[S\mid X = x] = \tanh(x/\sigma^2)$。(b) 求LMMSE估计及其MSE。(c) 对$\sigma = 1$，数值积分给出条件均值的MSE为$0.450$；加以比较。
::: solution
(a) 由贝叶斯公式，$\Prob(S = \pm1\mid x)\propto e^{-(x\mp1)^2/2\sigma^2}$，所以

$$
\E[S\mid x] = \frac{e^{-(x-1)^2/2\sigma^2} - e^{-(x+1)^2/2\sigma^2}}{e^{-(x-1)^2/2\sigma^2} + e^{-(x+1)^2/2\sigma^2}} = \frac{e^{x/\sigma^2} - e^{-x/\sigma^2}}{e^{x/\sigma^2} + e^{-x/\sigma^2}} = \tanh\frac{x}{\sigma^2}.
$$

(b) 由$\E[S^2] = 1$，$\E[SX] = 1$，$\E[X^2] = 1 + \sigma^2$：$\hat S = x/(1 + \sigma^2)$，$\mathrm{MSE} = 1 - 1/(1 + \sigma^2) = \sigma^2/(1 + \sigma^2)$。(c) 对$\sigma = 1$，LMMSE误差为$0.5$，条件均值的误差为$0.450$：约低$10\,\%$，因为非线性估计利用了$S$只能是$\pm1$这一知识。在高信噪比下差距扩大，此时$\tanh$饱和到正确值，而线性估计始终保留一个残余的比例误差。
:::
:::

::: exercise 作为维纳滤波器的卡尔曼滤波器 {level=3}
对标量模型$x_{k+1} = ax_k + w_k$，$z_k = x_k + v_k$，$\Var w = q$，$\Var v = r$，证明稳态预测方差满足$P^- = a^2\dfrac{P^-r}{P^- + r} + q$。对$a = 0.9$、$q = r = 1$求解，并确认$P = 0.5974$。把稳态滤波器写成从$z$到$\hat x$的传递函数。
::: solution
稳态要求$P = P^-r/(P^- + r)$和$P^- = a^2P + q$；代入即得所述方程，它是一个二次方程$(P^-)^2 + (r - a^2r - q)P^- - qr = 0$。取$a = 0.9$，$q = r = 1$，一次项系数为$r - a^2r - q = 1 - 0.81 - 1 = -0.81$，所以$P^- = (0.81 + \sqrt{0.6561 + 4})/2 = (0.81 + 2.1578)/2 = 1.4839$。于是$K = P^-/(P^- + r) = 0.5974$，$P = Kr = 0.5974$。滤波器为$\hat x_k = a\hat x_{k-1} + K(z_k - a\hat x_{k-1}) = a(1 - K)\hat x_{k-1} + Kz_k$，所以

$$
\frac{\hat X(z)}{Z(z)} = \frac{K}{1 - a(1 - K)z^{-1}} = \frac{0.5974}{1 - 0.3623z^{-1}},
$$

这是一个因果单极点IIR滤波器，其冲激响应$0.5974\times0.3623^n$是[[random-signals/optimal-filtering#ex-fir-wiener]]中FIR维纳系数$0.6013, 0.2250, 0.1013, \ldots$在长度增加时的极限（$0.5974$，$0.2164$，$0.0784$，…）。
:::
:::

::: exercise 设计测量方案 {level=3}
要通过对$m$个读数拟合$z = \theta_0 + \theta_1p$来校准传感器的增益$\theta_1$，读数误差独立，标准差为$\sigma = 0.05\,\mathrm{V}$。校准压力可以在$[0, 4]\,\mathrm{bar}$中任意选取。(a) 证明把一半的点放在范围的每一端可使$\hat\theta_1$的方差最小，并对$m = 10$求出它。(b) 多少个均匀分布的点$0, \frac{4}{m-1}, \ldots, 4$能给出同样的精度？(c) 端点设计的缺点是什么？
::: solution
(a) $\Var\hat\theta_1 = \sigma^2/\sum(p_i - \bar p)^2$，而在$[0, 4]$上，把点放在两端、每端一半，可使$\sum(p_i - \bar p)^2$最大：此时每个$\abs{p_i - \bar p} = 2$，对$m = 10$有$\sum = 4m = 40$。所以$\Var\hat\theta_1 = 0.0025/40$，标准差为$7.9\,\mathrm{mV/bar}$。(b) 对均匀分布的点，$\sum(p_i - \bar p)^2 = \frac{16}{(m-1)^2}\cdot\frac{(m-1)m(m+1)}{12} = \frac{4m(m+1)}{3(m-1)}$。令其等于$40$：$4m(m + 1) = 120(m - 1)$，即$m^2 - 29m + 30 = 0$，所以$m = 27.9$：需要约$28$个均匀分布的点。(c) 两个压力值无法揭示非线性：若传感器不是线性的，端点设计会把曲率完全掩盖。实际的校准采取折中，大多数点在两端，中间放几个点以检验模型。
:::
:::
