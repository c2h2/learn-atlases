取一份由遗传上完全相同的*Escherichia coli*（大肠杆菌）细胞组成、在同一个烧瓶中培养的培养物，在一个组成型启动子的控制下放入一个荧光报告基因。在显微镜下，这些细胞并不是一样亮的：有些比另一些亮两三倍，而这些差异并不是测量误差。前几章的确定性模型为每个细胞预测一个单一的浓度。它们描述的是平均值。但控制细胞的分子是很少的——一个基因有一两个拷贝，mRNA 寥寥几个，转录因子几十个拷贝（[[systems-biology/modelling-principles#ex-one-molecule]]）——当数目很小时，单个反应的随机时机使每个细胞的历史各不相同。这种随机性就是基因表达中的**噪声**。

噪声之所以重要，有三个原因。它限制了细胞控制自身组成和读取环境的精确程度。它可以把细胞推过阈值，从而使遗传上相同的细胞采取不同的命运（[[systems-biology/switches-oscillators]]）。它也可以是有用的：一个成员各不相同的群体，对不可预测的未来准备得更充分。本章介绍如何把化学反应建模为随机事件——**化学主方程**——以及如何用 **Gillespie 算法**对其进行精确模拟；推导最简单的基因表达模型的噪声，说明为什么蛋白质是以**爆发**方式合成的；解释实验如何区分**内在**噪声和**外在**噪声；并概述噪声对细胞起什么作用。所需的概率论——泊松分布、几何分布和伽马分布，均值、方差和指数等待时间——见[[biostatistics/probability-distributions]]，更形式化的处理见数学图谱的[连续型随机变量](/a/maths/lesson.php?c=probability&l=continuous-random-variables)。

## 作为随机事件的反应

在确定性模型中，一级降解反应在每个短区间$dt$内移除分子的$\gamma\,dt$部分。如果有$10^6$个分子，这是很好的描述。如果只有五个，就不是了：在下一秒内某个分子要么被降解，要么不被降解，而这何时发生是偶然的事情。自然的描述是概率性的。

::: definition 倾向函数与化学主方程 {#def-cme}
在一个充分混合的体积中，各分子种类各有$n$个分子（构成向量$\mathbf{n}$），每个反应$j$有一个**倾向函数**$a_j(\mathbf{n})$，其定义使得$a_j(\mathbf{n})\,dt$是在下一个无穷小区间$dt$内发生一次$j$型反应事件的概率。当它发生时，分子数按**化学计量向量**$\boldsymbol{\nu}_j$改变。在时刻$t$发现系统处于状态$\mathbf{n}$的概率$P(\mathbf{n}, t)$服从**化学主方程**

$$
\frac{dP(\mathbf{n}, t)}{dt} = \sum_j \Bigl[a_j(\mathbf{n} - \boldsymbol{\nu}_j)P(\mathbf{n} - \boldsymbol{\nu}_j, t) - a_j(\mathbf{n})P(\mathbf{n}, t)\Bigr].
$$ {#eq-cme}

第一项是从相距一个反应的状态流入状态$\mathbf{n}$的概率；第二项是流出的概率。
:::

倾向函数是质量作用速率的随机对应物，用分子数而不是浓度写出。对于恒定速率的合成$\emptyset \to X$，倾向函数是一个常数$k$（单位时间的分子数）。对于一级降解$X \to \emptyset$，它是$\gamma n$：$n$个分子中的每一个都独立地以概率$\gamma\,dt$被降解。对于体积$V$中的双分子反应$A + B \to C$，它是$(k/(N_AV))\,n_An_B$，其中$k$是通常的速率常数，单位为 M⁻¹ s⁻¹。主方程关于$P$是线性的，但每个可能的状态都有一个方程，所以只有简单系统才能精确求解。

### 生灭过程

最简单的基因表达模型是单一分子种类，以恒定速率$k$合成，并以每个分子速率常数$\gamma$降解：

$$
\emptyset \xrightarrow{\;k\;} X \xrightarrow{\;\gamma\;} \emptyset .
$$

它相当好地描述了来自组成型启动子的 mRNA。其主方程为

$$
\frac{dP_n}{dt} = kP_{n-1} + \gamma(n + 1)P_{n+1} - (k + \gamma n)P_n .
$$ {#eq-birth-death}

::: proposition 生灭过程服从泊松分布 {#prop-poisson}
[[#eq-birth-death]]的平稳分布是均值为$\mu = k/\gamma$的**泊松分布**，

$$
P_n = \frac{\mu^n e^{-\mu}}{n!}, \qquad \langle n\rangle = \sigma^2 = \frac{k}{\gamma}.
$$ {#eq-poisson}

因此 **Fano 因子**$\sigma^2/\langle n\rangle$等于 1，**变异系数**满足$\eta^2 = \sigma^2/\langle n\rangle^2 = 1/\langle n\rangle$。均值精确地服从确定性方程$d\langle n\rangle/dt = k - \gamma\langle n\rangle$。**假设：**充分混合的体积，恒定的$k$（没有启动子切换，没有细胞生长和分裂），独立的一级降解。
:::

::: proof
在平稳状态下，对每个$n$，从$n - 1$到$n$的概率通量必须与从$n$到$n - 1$的通量相平衡（在步长为$\pm1$的一维链中，任何净通量都必须流向无穷远）：$kP_{n-1} = \gamma nP_n$。因此$P_n = (\mu/n)P_{n-1}$，$\mu = k/\gamma$，于是$P_n = P_0\mu^n/n!$，由归一化$\sum P_n = 1$得$P_0 = e^{-\mu}$。泊松分布的均值和方差都是$\mu$。对于均值，把[[#eq-birth-death]]乘以$n$并对$n$求和：平移下标后得$d\langle n\rangle/dt = k - \gamma\langle n\rangle$。这之所以成立，是因为倾向函数关于$n$是线性的；对于非线性倾向函数，$\langle a(n)\rangle \ne a(\langle n\rangle)$，均值就不再精确地服从确定性方程。
:::

结果$\eta = 1/\sqrt{\langle n\rangle}$是小数目的基本定律：平均有 100 个分子的分子种类波动约 10 %，平均有 10,000 个的波动约 1 %。来自反应随机时机的噪声——**内在**噪声——只对低拷贝数的分子种类才显著。

::: example 有多少细胞没有 mRNA？ {#ex-zero}
一个组成型基因产生的 mRNA 平均每个细胞 2 个拷贝（[[systems-biology/gene-expression-dynamics#ex-two-stage]]）。假设服从泊松分布，在某一时刻有多大比例的细胞一个拷贝都没有？标准差和变异系数是多少？与平均有 9 个拷贝的基因相比较。
::: solution
$P_0 = e^{-2} = 0.135$：在任一时刻约 13.5 % 的细胞根本没有转录本。标准差为$\sqrt2 = 1.41$，变异系数为$1/\sqrt2 = 0.71$。对于均值 9，$P_0 = e^{-9} = 1.2\times10^{-4}$，$\sigma = 3$，$\eta = 0.33$。单分子荧光原位杂交（smFISH）可以在固定的细胞中计数单个 mRNA 分子，它发现细菌、酵母和哺乳动物细胞中的许多基因以每个细胞几个 mRNA 的水平表达，而且其中许多的分布比泊松分布更宽——这是爆发的迹象，见下文。
:::
:::

::: widget distribution
dist: poisson
params: lambda=2
a: 0
b: 0
caption: 组成型基因每个细胞 mRNA 拷贝数的泊松分布，均值$\mu = k/\gamma$由滑块设定；阴影条是找不到 mRNA 的概率。在$\mu = 2$时，约 14 % 的细胞一个也没有。增大$\mu$，观察分布相对变窄：其标准差只按$\sqrt\mu$增长，所以变异系数按$1/\sqrt\mu$下降。
:::

## 精确随机模拟

除了最简单的模型之外，主方程都无法求解，但可以对它进行抽样：我们可以生成单条随机轨迹，其统计性质恰好就是主方程所描述的。这一方法基于关于一个系统的两个事实，该系统在当前状态下的倾向函数为$a_1, \dots, a_M$。记总倾向为$a_0 = \sum_j a_j$，则到下一个（任何类型的）反应的等待时间服从速率为$a_0$的指数分布，因为每个反应通道都独立地以泊松过程“激发”；而下一个反应是$j$型的概率为$a_j/a_0$。

::: algorithm Gillespie 随机模拟算法 {#alg-gillespie}
给定具有倾向函数$a_j(\mathbf{n})$和化学计量向量$\boldsymbol{\nu}_j$的各反应、初始状态$\mathbf{n}$以及$t = 0$：

1. 计算所有倾向函数$a_j(\mathbf{n})$及其和$a_0$。若$a_0 = 0$，停止。
2. 抽取两个独立的均匀随机数$r_1, r_2 \in (0, 1)$。
3. 令等待时间$\tau = \dfrac{1}{a_0}\ln\dfrac{1}{r_1}$（一个均值为$1/a_0$的指数随机变量）。
4. 选择反应$j$为满足$\sum_{i\le j} a_i > r_2a_0$的最小下标。
5. 更新$t \leftarrow t + \tau$和$\mathbf{n} \leftarrow \mathbf{n} + \boldsymbol{\nu}_j$。
6. 如有需要，记录状态，然后返回第 1 步，直到$t$达到结束时间。
:::

这个算法是精确的——不是像欧拉法那样的近似——因为它在正确的随机时刻模拟每一个反应事件。其计算量正比于事件数，当某些分子种类丰度很高、反应很频繁时，计算量就变得难以承受；这时会使用近似方法（τ 跳跃法、化学朗之万方程、把丰富分子种类按确定性处理的混合方法）。下面是生灭过程的算法。

```python
import math, random

def gillespie(k, gamma, n0, t_end, rng):
    """Birth-death process: 0 -> X at rate k, X -> 0 at rate gamma*n.
    Returns time-weighted mean and variance of n over [0, t_end]."""
    t, n = 0.0, n0
    s0 = s1 = s2 = 0.0                    # 1、n、n^2 对 dt 的积分
    while t < t_end:
        a1, a2 = k, gamma * n             # 倾向函数（单位时间）
        a0 = a1 + a2
        tau = -math.log(1.0 - rng.random()) / a0     # 指数等待时间
        tau = min(tau, t_end - t)
        s0 += tau; s1 += n * tau; s2 += n * n * tau  # 在事件发生前 n 不变
        t += tau
        if t >= t_end:
            break
        if rng.random() * a0 < a1:        # 选择哪个反应发生
            n += 1
        else:
            n -= 1
    mean = s1 / s0
    return mean, s2 / s0 - mean**2

rng = random.Random(42)
mean, var = gillespie(k=10.0, gamma=1.0, n0=0, t_end=10000.0, rng=rng)
print(f"mean = {mean:.2f}, variance = {var:.2f}, Fano = {var/mean:.2f}")
# mean = 9.96, variance = 10.18, Fano = 1.02
```

模拟得到的均值和方差在有限长运行的抽样误差范围内与泊松预测（$\mu = \sigma^2 = 10$）一致。注意，这些平均是按在每个状态中停留的时间加权的，因为状态在事件之间保持不变。（使用`1.0 - rng.random()`可以避免对零取对数。）

::: example 算法的一步 {#ex-gillespie-step}
在一个$k = 10$ min⁻¹、$\gamma = 0.5$ min⁻¹的生灭过程中，细胞当前有 30 个分子。(a) 到下一个事件的平均等待时间是多少？(b) 下一个事件是合成的概率是多少？(c) 稳态均值是多少？当前状态高于还是低于它？
::: solution
(a) 倾向函数为$a_1 = 10$和$a_2 = 0.5\times30 = 15$ min⁻¹，所以$a_0 = 25$ min⁻¹，平均等待时间为$1/25$ min $= 2.4$ s。(b) $a_1/a_0 = 10/25 = 0.4$。(c) $\mu = k/\gamma = 20$。当前状态高于均值，所以降解比合成更可能发生（概率 0.6），这平均而言把数目拉回——这是稳定稳态的随机版本。
:::
:::

## 爆发：蛋白质生成的噪声

蛋白质由 mRNA 合成，每个 mRNA 在被降解之前要被翻译若干次。如果 mRNA 的寿命相对于蛋白质很短，来自同一个转录本的蛋白质就会以一次**爆发**的形式一起出现，蛋白质水平以大小随机的台阶跳升。

::: proposition 两阶段模型中的噪声 {#prop-two-stage-noise}
对于[[systems-biology/gene-expression-dynamics]]中的两阶段模型——mRNA 以速率$k_m$合成、以每个分子速率$\gamma_m$移除，蛋白质以每个 mRNA 速率$k_p$合成、以每个分子速率$\gamma_p$移除，所有反应均为一级或零级——蛋白质的平稳分布具有均值$\langle p\rangle = k_mk_p/(\gamma_m\gamma_p)$和 Fano 因子

$$
\frac{\sigma_p^2}{\langle p\rangle} = 1 + \frac{k_p}{\gamma_m + \gamma_p} \approx 1 + b, \qquad b = \frac{k_p}{\gamma_m},
$$ {#eq-fano}

当 mRNA 远不如蛋白质稳定（$\gamma_m \gg \gamma_p$）时近似成立。因此$\eta_p^2 \approx (1 + b)/\langle p\rangle$。在同一极限下，蛋白质分布可以很好地用**伽马分布**近似，其形状参数为$a = k_m/\gamma_p$（每个蛋白质寿命内的爆发次数），尺度参数为$b$（平均爆发大小）。**假设：**恒定的转录速率，线性动力学，细胞生长和分裂的效应平均后并入$\gamma_p$。
:::

::: proof
对于线性网络，由主方程取矩所得的均值和（协）方差服从封闭的线性方程。均值满足确定性方程，给出$\langle m\rangle = k_m/\gamma_m$和$\langle p\rangle = k_p\langle m\rangle/\gamma_p$。对于二阶矩，定义$\Sigma_{mm}$、$\Sigma_{mp}$和$\Sigma_{pp}$为方差和协方差。在平稳状态下它们满足
$$
\begin{aligned}
0 &= -2\gamma_m\Sigma_{mm} + k_m + \gamma_m\langle m\rangle, \\
0 &= k_p\Sigma_{mm} - (\gamma_m + \gamma_p)\Sigma_{mp}, \\
0 &= 2k_p\Sigma_{mp} - 2\gamma_p\Sigma_{pp} + k_p\langle m\rangle + \gamma_p\langle p\rangle,
\end{aligned}
$$
其中每个含均值的项都来自某个反应的内在随机性（合成和降解各贡献其平均速率）。第一式给出$\Sigma_{mm} = \langle m\rangle$（mRNA 服从泊松分布）；第二式给出$\Sigma_{mp} = k_p\langle m\rangle/(\gamma_m + \gamma_p)$；第三式利用$k_p\langle m\rangle = \gamma_p\langle p\rangle$，给出$\Sigma_{pp} = \langle p\rangle + k_p\Sigma_{mp}/\gamma_p = \langle p\rangle\bigl(1 + k_p/(\gamma_m + \gamma_p)\bigr)$，这就是[[#eq-fano]]。伽马近似源于 Nir Friedman、Long Cai 与 Sunney Xie（2006），它来自把爆发视为瞬时的、其大小服从几何分布。
:::

关键的推论是：**平均蛋白质水平相同的两个基因，噪声可以截然不同**，这取决于该水平是如何实现的。高转录、低翻译（小爆发，$b \approx 0$）给出近乎泊松的蛋白质噪声；低转录、高翻译（大爆发）给出大许多倍的噪声。Ertugrul Ozbudak、Alexander van Oudenaarden 及其同事于 2002 年在*Bacillus subtilis*（枯草芽孢杆菌）中检验了这一点，他们分别独立地突变一个报告基因的核糖体结合位点和启动子：噪声随翻译效率强烈增加，而随转录速率只是微弱增加，正如[[#eq-fano]]所预测的。2006 年，Long Cai、Ji Yu、Sunney Xie 及其同事在单个*E. coli*细胞中观察到了蛋白质生成的单次爆发，并发现爆发大小服从几何分布，这同样与理论的假设一致。

::: example 爆发型蛋白质的噪声 {#ex-burst}
对于[[systems-biology/gene-expression-dynamics#ex-two-stage]]中的基因（$k_m = 0.5$ min⁻¹，mRNA 半衰期 3 min，每个 mRNA $k_p = 10$ min⁻¹，蛋白质稳定，细胞每 60 min 分裂一次），计算蛋白质的 Fano 因子和变异系数。如果以十倍的转录和十分之一的翻译实现同样的均值，它们会是多少？
::: solution
$\gamma_m = 0.231$，$\gamma_p = 0.0116$ min⁻¹。Fano 因子为$1 + 10/(0.231 + 0.0116) = 1 + 41.2 = 42.2$，$\langle p\rangle = 1{,}870$，所以$\eta_p^2 = 42.2/1870 = 0.0226$，$\eta_p = 0.15$。均值相同的泊松分布的$\eta = 1/\sqrt{1870} = 0.023$：爆发使噪声增大约六倍。当$k_m = 5$、$k_p = 1$时，均值不变，但 Fano 因子为$1 + 1/0.243 = 5.1$，得$\eta_p^2 = 5.1/1870 = 0.0027$，$\eta_p = 0.052$，安静了三倍。更安静的策略代价更高：每个蛋白质需要十倍的转录事件和 mRNA。
:::
:::

::: widget distribution
dist: gamma
params: alpha=4, theta=5
caption: 在爆发区间内，用伽马分布近似每个细胞的蛋白质拷贝数。形状参数$\alpha$是每个蛋白质寿命内的爆发次数（$k_m/\gamma_p$），尺度参数$\theta$是平均爆发大小$b$，所以均值为$\alpha\theta$（这里为 20），方差为$\alpha\theta^2$，Fano 因子等于$\theta$。保持均值不变，比较少数大爆发（小$\alpha$、大$\theta$：偏斜的分布，许多细胞接近零）与许多小爆发（大$\alpha$：窄而近乎对称的分布）。
:::

### 启动子切换与转录爆发

转录也常常是爆发式的。启动子在非活性状态和活性状态之间切换——随着染色质被重塑、转录因子结合与解离，或 DNA 超螺旋的积累——在每个活性期内合成许多 mRNA。最简单的模型是**电报模型**：启动子以速率$k_\mathrm{on}$开启、以速率$k_\mathrm{off}$关闭，只在开启时以速率$k_m$转录。当关闭期很长而开启期很短时，mRNA 以爆发的方式合成，每次平均$k_m/k_\mathrm{off}$个转录本，mRNA 的分布比泊松分布更宽。Ido Golding、Johan Paulsson、Scott Zawilski 与 Edward Cox 于 2005 年用一种荧光 RNA 结合蛋白标记 mRNA，在活的*E. coli*中直接观察到了这样的爆发；Arjun Raj、Sanjay Tyagi 及其同事用 smFISH 在哺乳动物细胞中发现了显著的转录爆发（2006）。在真核生物中，大多数基因的转录都是爆发式的，调控因子常常通过改变爆发频率而不是爆发大小来改变表达。

## 内在噪声与外在噪声

细胞之间的差异并不都来自该基因本身反应的随机时机。细胞在大小、细胞周期所处阶段、RNA 聚合酶和核糖体的数目、转录因子的浓度上各不相同——这些差异以相同的方向影响一个细胞中的每个基因。对于所讨论的基因而言，它们是**外在的**。

::: definition 内在噪声与外在噪声 {#def-int-ext}
**内在噪声**是一个基因的表达中源于其自身表达的随机事件（启动子切换、转录、翻译、降解）的变异性，它会使同一细胞中该基因的两个相同拷贝出现差异。**外在噪声**是源于细胞之间在共同因子上的差异的变异性，这些因子对两个拷贝的影响相同。如果一个细胞含有两个相同的、独立表达的报告基因，其表达水平分别为$c$和$y$（均值相等），则两个成分估计为（Peter Swain、Michael Elowitz 与 Eric Siggia，2002）

$$
\eta_\mathrm{int}^2 = \frac{\langle(c - y)^2\rangle}{2\langle c\rangle\langle y\rangle}, \qquad \eta_\mathrm{ext}^2 = \frac{\langle cy\rangle - \langle c\rangle\langle y\rangle}{\langle c\rangle\langle y\rangle},
$$ {#eq-int-ext}

其中平均是对细胞取的，总噪声为$\eta_\mathrm{tot}^2 = \eta_\mathrm{int}^2 + \eta_\mathrm{ext}^2$。
:::

其逻辑是：外在因子使两个报告基因一起变动，因而表现为两者之间的**协方差**；而内在噪声使两者不同，因而表现在**差值**上。把两者相互作图，细胞沿对角线散布（外在）并横跨对角线散布（内在）。

::: example 分解噪声 {#ex-decompose}
在一个双报告基因实验中，青色和黄色报告基因的均值都是 100（任意荧光单位）。对许多细胞，$\langle(c - y)^2\rangle = 200$，协方差$\langle cy\rangle - \langle c\rangle\langle y\rangle = 300$。求内在噪声、外在噪声和总噪声。
::: solution
$\eta_\mathrm{int}^2 = 200/(2\times100\times100) = 0.01$，所以$\eta_\mathrm{int} = 0.10$。$\eta_\mathrm{ext}^2 = 300/10^4 = 0.03$，所以$\eta_\mathrm{ext} = 0.17$。总噪声为$\eta_\mathrm{tot}^2 = 0.04$，$\eta_\mathrm{tot} = 0.20$：细胞间 20 % 的变异，其方差的四分之三是外在的。要降低这个基因的噪声，需要降低共同细胞环境的变异性，而不是改变该基因自身的启动子或核糖体结合位点。
:::
:::

Michael Elowitz、Arnold Levine、Eric Siggia 与 Peter Swain 于 2002 年在*E. coli*中恰好做了这个实验，他们把青色和黄色荧光蛋白基因置于相同的启动子之下，并放在染色体上的等效位置。两种噪声都很可观；内在噪声随表达增加而下降，正如[[#prop-poisson]]所提示的，而外在噪声在中等表达时最大。在出芽酵母中（Bar-Even 及其同事，以及 Newman 及其同事，均为 2006 年）和在*E. coli*中（Yuichi Taniguchi、Paul Choi、Sunney Xie 及其同事，2010，他们以单分子灵敏度在单细胞中定量了约一千种蛋白质——对其中许多还定量了 mRNA）的全基因组调查发现，对于低表达的蛋白质，噪声按$1/\langle p\rangle$下降，但对于丰富的蛋白质，噪声趋于一个**噪声下限**，在*E. coli*中$\eta^2$约为 0.1——这是外在贡献，无论表达多少都无法将其平均掉。

::: warning "平均值描述的是一个典型细胞"
群体平均值可能不描述任何一个细胞。如果一个基因是双稳态的，可能一半细胞完全开启、一半完全关闭，而平均值——“一半开启”——谁也描述不了。即使没有双稳态，偏斜的爆发型分布的均值也远高于其最常见的值。对混合细胞的测量（蛋白质印迹、整体 RNA 测序）无法区分处于中间水平的均匀群体和由高、低细胞组成的混合群体，这就是为什么单细胞测量——流式细胞术、延时显微术、smFISH 和单细胞测序——彻底改变了这个领域。
:::

::: quiz
两个基因的平均蛋白质水平相同。基因 A 有强启动子和弱核糖体结合位点；基因 B 有弱启动子和强核糖体结合位点。它们的 mRNA 和蛋白质寿命相同。哪个基因的蛋白质水平噪声更大，为什么？
- [ ] 基因 A，因为它的启动子更活跃
- [x] 基因 B，因为它的蛋白质由较少的 mRNA 以较大的爆发合成
- [ ] 两者噪声相同，因为它们的均值相同
- [ ] 基因 A，因为更多的 mRNA 分子意味着更多的随机事件
::: solution
由[[#eq-fano]]，Fano 因子约为$1 + b$，其中$b$是爆发大小（每个 mRNA 产生的蛋白质数）。基因 B 由其为数不多的每个 mRNA 合成许多蛋白质，所以其蛋白质水平以大而稀少的台阶跳跃；基因 A 由许多 mRNA 合成同样数目的蛋白质，每个只贡献几个，因而被平均掉。效应较小的更多随机事件意味着更小的相对噪声。
:::
:::

## 噪声的后果

### 噪声作为问题：精度及其代价

噪声限制了细胞设定蛋白质水平的精确程度，而精度是有代价的：[[#ex-burst]]表明，在均值不变的情况下把蛋白质噪声降低到三分之一，需要十倍的 mRNA。细胞在要紧之处降低噪声。必需基因和编码复合物亚基的基因往往比参与胁迫响应的基因噪声更低（Hunter Fraser 及其同事，2004，以及 2006 年的酵母调查），而**负自调控**会抑制波动，正如 Attila Becskei 与 Luis Serrano 于 2000 年用*E. coli*中的一个合成线路所表明的：加快响应的反馈（[[systems-biology/gene-expression-dynamics#prop-nar-speed]]）也会把波动的水平拉回其设定点。然而存在根本性的极限。Ioannis Lestas、Glenn Vinnicombe 与 Johan Paulsson 于 2010 年证明，无论反馈多么巧妙，一个分子的噪声都不能降到由报告其状态的信号事件数所设定的界限以下：抑制噪声需要合成和破坏分子。

### 噪声作为资源：两头下注与命运决定

在不可预测的环境中，一个所有细胞行为都相同的群体有被单次灾难彻底消灭的风险。由噪声产生的、遗传上相同的细胞之间的多样性，是一种**两头下注**（风险对冲）策略。研究得最透彻的例子是**细菌持留性**：在任何*E. coli*培养物中，都有一小部分细胞处于休眠或缓慢生长状态，这些持留菌能在杀死其正在生长的同胞的抗生素处理中存活下来，然后在抗生素消失后恢复生长。Nathalie Balaban、Stanislas Leibler 及其同事于 2004 年在微流控装置中追踪单个细胞，表明持留菌在施加抗生素之前就已存在，它们随机地进入和离开缓慢生长状态。持留性是一种表型的而非遗传的耐受形式，它是慢性感染治疗中的一个隐患（见[[microbiology/antimicrobials]]）。

噪声也驱动细胞命运决定。在*Bacillus subtilis*中，静止期群体里一小部分且比例可变的细胞会进入**感受态**，在此状态下它能从环境中摄取 DNA；Gürol Süel、Michael Elowitz 及其同事（2006）以及 Hédia Maamar、Arjun Raj 与 David Dubnau（2007）表明，这一决定由主调控因子 ComK 表达的波动所触发，并经正自调控放大为一次进入感受态的短暂偏移。在发育中的动物中，有噪声的表达与双稳态开关相结合，可以产生随机但比例恰当的细胞类型混合——例如*Drosophila*（果蝇）眼中感受颜色的光感受器亚型的随机选择，它由转录因子 Spineless 的随机表达所控制。

::: intuition 噪声加开关等于抽签
双稳态开关（[[systems-biology/switches-oscillators]]）本身作出的是确定性的决定：其命运取决于它从何处出发。加上噪声，它就变成了一次抽签：一个靠近阈值的细胞可能被踢向任一方向，每种结果的概率取决于细胞离阈值有多近，以及波动有多大。通过调节这两个量——例如，改变正反馈的强度或调控因子的爆发大小——进化可以设定一个决定的**几率**，从而产生固定比例的各种细胞类型，而无需任何细胞知道其他细胞在做什么。
:::

::: application 噪声与治疗
细胞间的变异性如今已被认为是治疗响应不完全的原因之一。持留菌能在抗生素疗程中存活；在癌细胞系中，有一部分细胞通过基因表达的波动而非突变进入一种暂时的药物耐受状态（Sydney Shaffer、Arjun Raj 及其同事于 2017 年在黑色素瘤细胞系中描述了高表达耐药标志物的稀有细胞）。在 HIV 中，病毒 Tat 正反馈回路的随机波动有助于决定一个被感染的细胞是否进入潜伏状态，这是病毒储存库难以清除的原因之一（Leor Weinberger、David Schaffer 及其同事，2005）。这些是关于机制的研究发现；其临床意义是医学图谱的主题。
:::

::: history
化学反应在小数目下的随机性，早在 1940 年就由德尔布吕克（Max Delbrück）讨论过，他分析了只有少数分子的自催化反应。Donald McQuarrie 于 1967 年综述了化学动力学的随机理论，Daniel Gillespie 于 1976–1977 年发表了他的精确模拟算法，最初是针对化学的。在生物学中，Harley McAdams 与 Adam Arkin 于 1997 年论证，随机基因表达可以解释 λ 噬菌体在裂解与溶原之间作出决定时结果的可变性——Arkin、John Ross 与 McAdams 于 1998 年对这一决定进行了随机模拟。实验领域在 2000 至 2006 年间借助单细胞中的荧光报告基因而建立：Becskei 与 Serrano（2000）关于负反馈降低噪声的工作，Ozbudak 及其同事（2002）关于翻译爆发的工作，Elowitz 及其同事（2002）关于内在噪声和外在噪声的工作，Golding 及其同事（2005）关于转录爆发的工作，以及 Xie 研究组（2006）对单个蛋白质分子合成的实时观察。
:::

::: summary
- 在低拷贝数下，反应是随机事件；化学主方程（[[#def-cme]]）描述每个分子状态的概率，倾向函数取代了质量作用速率。
- 生灭过程具有泊松平稳分布：Fano 因子为 1，$\eta^2 = 1/\langle n\rangle$。
- Gillespie 算法抽取精确的轨迹：以速率$a_0 = \sum a_j$的指数等待时间，然后以概率$a_j/a_0$选择反应$j$。
- 短寿命 mRNA 的翻译使蛋白质以爆发方式合成；蛋白质 Fano 因子为$1 + k_p/(\gamma_m + \gamma_p) \approx 1 + b$，分布近似为伽马分布。启动子切换增添了转录爆发。
- 双报告基因实验把内在噪声（相同报告基因之间的差值）与外在噪声（它们的协方差）分开；丰富的蛋白质会达到外在噪声下限。
- 噪声可以通过负反馈以一定代价降低，可以被用于两头下注（持留菌）和命运决定（感受态），而平均值可能不描述任何真实的细胞。
:::

## 习题

::: exercise 泊松噪声 {level=1 check="0.05"}
某蛋白质的拷贝数服从均值为 400 的泊松分布。它的变异系数是多少？
::: solution
$\eta = 1/\sqrt{400} = 0.05$。
:::
:::

::: exercise 等待时间 {level=1 check="0.2"}
在一次 Gillespie 模拟中，当前状态下的总倾向为 5 s⁻¹。到下一个事件的平均等待时间是多少秒？
::: solution
$1/a_0 = 1/5 = 0.2$ s。
:::
:::

::: exercise 爆发型蛋白质的 Fano 因子 {level=1 check="21"}
某基因的每个 mRNA 在被降解前平均被翻译 20 次，且 mRNA 远不如蛋白质稳定。蛋白质的 Fano 因子是多少？
::: solution
$1 + b = 1 + 20 = 21$。
:::
:::

::: exercise 一个也没有的概率 {level=2}
某 mRNA 服从泊松分布。若均值为 0.5，有多大比例的细胞中没有它？如果 smFISH 显示在均值为 1.5 时有 40 % 的细胞中没有它，这提示了什么？
::: solution
$P_0 = e^{-0.5} = 0.61$。对于均值 1.5，泊松分布给出$P_0 = e^{-1.5} = 0.22$。观察到 40 % 的细胞没有 mRNA，意味着处于零的细胞比泊松分布所允许的更多，因而处于高数目的细胞也更多：分布是过度离散的（Fano 因子 > 1），如果该基因由一个大部分时间处于关闭状态的启动子以爆发方式转录，就会出现这种情况。
:::
:::

::: exercise 内在噪声与外在噪声 {level=2}
在一个两个报告基因均值都为 500 的双报告基因实验中，$\eta_\mathrm{tot} = 0.3$，$\eta_\mathrm{int} = 0.1$。求$\eta_\mathrm{ext}$、两个报告基因的协方差以及$\langle(c - y)^2\rangle$。
::: solution
$\eta_\mathrm{ext}^2 = 0.09 - 0.01 = 0.08$，所以$\eta_\mathrm{ext} = 0.28$。协方差为$\eta_\mathrm{ext}^2\langle c\rangle\langle y\rangle = 0.08\times250{,}000 = 20{,}000$，而$\langle(c - y)^2\rangle = 2\eta_\mathrm{int}^2\langle c\rangle\langle y\rangle = 2\times0.01\times250{,}000 = 5{,}000$。
:::
:::

::: exercise 手算 Gillespie 的一步 {level=2}
某系统有两个反应：倾向为 4 s⁻¹的$\emptyset \to X$和倾向为$2n$ s⁻¹的$X \to \emptyset$，当前$n = 3$。抽到的随机数为$r_1 = 0.5$和$r_2 = 0.3$。用[[#alg-gillespie]]求到下一个事件的时间以及发生的是哪个反应。新状态是什么？
::: solution
$a_1 = 4$，$a_2 = 6$，$a_0 = 10$ s⁻¹。$\tau = \ln(1/0.5)/10 = 0.0693$ s。$r_2a_0 = 3$；第一个累积和$a_1 = 4$就已超过 3，所以反应 1（合成）发生，$n$变为 4。
:::
:::

::: exercise 细胞分裂带来的噪声 {level=2}
分裂时，$n$个蛋白质分子中的每一个都以概率 1/2 独立地分配给某个子细胞。一个子细胞继承的分子数的均值和方差是多少？解释为什么即使合成完全规则，分裂时的分配也是噪声的来源。
::: solution
继承的数目服从参数为$n$和$1/2$的二项分布：均值$n/2$，方差$n/4$。即使母细胞恰好有$n$个分子，子细胞之间也会不同，变异系数为$\sqrt{n/4}/(n/2) = 1/\sqrt n$——与泊松噪声同一量级。因此分配误差会造成细胞间的变异性，并能模仿有噪声表达的效应（Dennis Huh 与 Johan Paulsson 于 2011 年强调了这一点）。主动的分配机制，如质粒和染色体的分配，会降低这种噪声。
:::
:::

::: exercise 均值与确定性预测 {level=3}
对于倾向为$c\,n(n - 1)/2$的二聚化反应$2X \to X_2$，解释为什么随机模拟的平均值并不精确地服从确定性的质量作用方程，以及差异朝哪个方向。
::: solution
反应的平均速率为$\langle c\,n(n-1)/2\rangle = (c/2)(\langle n^2\rangle - \langle n\rangle) = (c/2)(\langle n\rangle^2 + \sigma^2 - \langle n\rangle)$，它既取决于均值，也取决于方差。确定性方程（对大数目）使用$(c/2)\langle n\rangle^2$。如果分布接近泊松分布，$\sigma^2 \approx \langle n\rangle$，修正项几乎抵消，但一般而言均值方程不封闭：它与方差耦合，而方差又与更高阶的矩耦合。当波动是超泊松的（$\sigma^2 > \langle n\rangle$）时，在相同均值下平均反应速率高于确定性预测，反之亦然。对于线性倾向函数不会出现这个问题，这就是[[#prop-poisson]]和[[#prop-two-stage-noise]]是精确的原因。
:::
:::

::: exercise 解读一项噪声调查 {level=3}
一项全基因组研究在双对数坐标上对 1,000 种蛋白质绘制$\eta^2$对平均蛋白质丰度$\langle p\rangle$的图。在低丰度时，各点落在一条斜率为$-1$的直线上，该直线比直线$\eta^2 = 1/\langle p\rangle$高出 10 倍；在高丰度时，$\eta^2$趋平于 0.1。(a) 斜率$-1$说明了什么？(b) 10 倍说明了什么？(c) 平台说明了什么？转变发生在什么丰度？
::: solution
(a) $\eta^2 \propto 1/\langle p\rangle$是来自生灭过程或爆发过程的内在噪声的标度关系：各基因的 Fano 因子大致恒定。(b) $\eta^2 = 10/\langle p\rangle$意味着 Fano 因子约为 10，这正是典型爆发大小$b \approx 9$的爆发式翻译（或转录爆发）所预期的。(c) 平台是外在噪声，为所有基因所共有，且与其丰度无关。转变发生在$10/\langle p\rangle = 0.1$处，即$\langle p\rangle = 100$个分子每细胞；在此之上，基因自身的随机性与细胞间的差异相比可以忽略。这正是 Taniguchi 及其同事于 2010 年对*E. coli*所报告的模式。
:::
:::
