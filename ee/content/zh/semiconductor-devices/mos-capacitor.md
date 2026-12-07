现代处理器中的晶体管根本不是由结来控制的。每一只晶体管都由一个栅电极来开关，栅电极与硅之间隔着一层只有几个原子厚的绝缘层，没有电流流入栅极：栅上的电压透过绝缘层吸引或排斥硅表面的电荷，就像电容器一个极板上的电压在另一个极板上感应出电荷一样。完成这一作用的结构——金属（或重掺杂多晶硅）、氧化物、半导体——就是**MOS电容**，它是MOSFET、CCD和CMOS图像传感器、闪存以及DRAM单元的核心。它也是CMOS工艺最重要的诊断工具：对MOS电容的电容-电压测量能揭示氧化层厚度、衬底掺杂以及陷落在氧化层中和界面处的电荷。

本章建立MOS电容的静电学，这是一个与[[semiconductor-devices/pn-junction]]中的耗尽区很相似的一维问题，但有一个转折。在p型衬底上，随着栅电压升高，表面经历三个区域：空穴的**积累**、空穴的**耗尽**，最后是**反型**——表面形成一薄层电子，即仅靠电场在p型晶体中造出的一个n型层。发生这一转变时的栅电压是**阈值电压**，它是数字设计中最重要的数字。我们推导它，考察功函数和氧化层电荷如何使它移动，并解释低频与高频C–V曲线的特征形状。在此基础上构建的MOS晶体管是[[semiconductor-devices/mosfets]]的主题。$300\,\mathrm K$下硅的常数取自[[semiconductor-devices/carrier-statistics]]；我们把阈值电压写作$V_{th}$，以便把$V_T = kT/q$留给热电压。

## 理想MOS结构

考虑一个栅电极，位于厚度为$t_{ox}$的二氧化硅层之上，二氧化硅生长在受主浓度为$N_A$的p型衬底上；衬底背面通过欧姆接触接地。氧化层是极好的绝缘体，带隙约为$9\,\mathrm{eV}$，相对介电常数为$3.9$，击穿电场高于$10^{7}\,\mathrm{V/cm}$。它的单位面积电容

$$
C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}, \qquad \varepsilon_{ox} = 3.9\varepsilon_0 = 3.45\times10^{-13}\,\mathrm{F/cm},
$$ {#eq-cox}

是此后一切的标度。对$t_{ox} = 10\,\mathrm{nm}$，$C_{ox} = 3.45\times10^{-7}\,\mathrm{F/cm^2} = 345\,\mathrm{nF/cm^2}$，即$3.45\,\mathrm{fF/\mu m^2}$。

::: definition 理想MOS电容 {#def-ideal-mos}
**理想**MOS电容满足：(i)氧化层中以及氧化层-硅界面处没有电荷；(ii)氧化层完全绝缘，所以稳态下没有电流；(iii)栅的功函数等于半导体的功函数，因此不加电压时能带处处是平的。对(i)和(iii)的偏离稍后作为平带电压的移动加入。
:::

由于没有电流，半导体处于平衡态，其费米能级是平的；外加的栅电压$V_G$只是使栅的费米能级与半导体的费米能级相差$qV_G$。$V_G$的一部分降在氧化层上，其余降在半导体表面附近能带弯曲的区域。我们用**表面势**$\psi_s$描述这种弯曲，它是表面处相对于中性体区的静电势（$\psi_s > 0$意味着能带向表面**向下**弯曲）。用**费米势**来度量体掺杂很方便：

$$
\phi_F = \frac{E_i - E_F}{q}\Big|_{\text{体区}} = V_T\ln\frac{N_A}{n_i},
$$ {#eq-phif}

对$N_A = 10^{17}\,\mathrm{cm^{-3}}$，它为$0.417\,\mathrm V$。在表面处，载流子浓度等于体内值乘以玻尔兹曼因子：

$$
p_s = N_Ae^{-\psi_s/V_T}, \qquad n_s = \frac{n_i^2}{N_A}e^{\psi_s/V_T}.
$$ {#eq-surface-conc}

## 积累、耗尽与反型

当$V_G$从负值扫到正值时，表面经历三个区域。

::: definition MOS电容的工作区域 {#def-regimes}
对p型衬底：

- **积累**，$\psi_s < 0$：能带向上弯曲，空穴聚集在表面，$p_s > N_A$。
- **平带**，$\psi_s = 0$：没有能带弯曲；此时的栅电压为**平带电压**$V_{FB}$（对理想结构$V_{FB} = 0$）。
- **耗尽**，$0 < \psi_s < 2\phi_F$：能带向下弯曲，空穴被推开，留下由电离受主构成的耗尽区；在$\psi_s = \phi_F$时表面是本征的。
- **反型**，$\psi_s > \phi_F$：表面处电子多于空穴。按照约定，**强反型**始于$\psi_s = 2\phi_F$，此时由[[#eq-surface-conc]]，$n_s = N_A$：表面的n型程度与体区的p型程度相同。发生这一转变时的栅电压是**阈值电压**$V_{th}$。
:::

为什么$2\phi_F$是一个明确的阈值？在它之下，半导体中的电荷几乎全是耗尽区中的电离受主，它只按$\sqrt{\psi_s}$增长。在它之上，表面的电子浓度按$e^{\psi_s/V_T}$增长：表面势每多$60\,\mathrm{mV}$，它就乘以十。因此$\psi_s$再稍增加一点，就能提供栅电压任何增加所要求的全部额外电荷，所以在强反型中表面势实际上被**钉扎**在$2\phi_F$附近，耗尽区停止增长。

### 精确的表面电荷

带玻尔兹曼浓度的泊松方程$\mathrm d^2\psi/\mathrm dx^2 = -\frac{q}{\varepsilon_s}[p(x) - n(x) - N_A + n_i^2/N_A]$可以精确地积分一次（两边乘以$\mathrm d\psi/\mathrm dx$）。我们引用其结果，它给出半导体中单位面积的总电荷作为表面势的函数：

$$
Q_s = -\,\mathrm{sgn}(\psi_s)\sqrt{2\varepsilon_skTN_A}\;F(\psi_s), \qquad F = \sqrt{e^{-\psi_s/V_T} + \frac{\psi_s}{V_T} - 1 + \frac{n_i^2}{N_A^2}\left(e^{\psi_s/V_T} - \frac{\psi_s}{V_T} - 1\right)}.
$$ {#eq-qs-exact}

$F^2$的四项依次是积累的空穴、耗尽电荷，以及（乘以极小的$n_i^2/N_A^2$的）反型电子。推导见Pierret或Sze的教材。

::: widget plot
f: log10(sqrt(8.581e-33*10^a)*sqrt(exp(-38.68*x) + 38.68*x - 1 + 10^(20 - 2*a)*(exp(38.68*x) - 38.68*x - 1))); log10(sqrt(2*1.602e-19*1.036e-12*10^a*x))
x: -0.3, 1.2
y: -9, -5
sliders: a=17:15:18:0.1
labels: \log_{10}\lvert Q_s\rvert\ \text{（精确）}; \text{仅耗尽电荷}
caption: 由[[#eq-qs-exact]]得到的半导体单位面积电荷的大小$\log_{10}\lvert Q_s\rvert$（以$\mathrm{C/cm^2}$计）随表面势$\psi_s$（伏）的变化，$N_A = 10^{a}\,\mathrm{cm^{-3}}$；第二条曲线仅为耗尽电荷$\sqrt{2q\varepsilon_sN_A\psi_s}$。在负的$\psi_s$处（积累），电荷按指数上升。在$0$与约$2\phi_F$（$a = 17$时为$0.83\,\mathrm V$）之间，两条曲线重合：耗尽。超过此值，反型电子接管，电荷急剧上升；那个拐点就是阈值。增大$a$：$2\phi_F$右移，耗尽电荷增大。
:::

### 耗尽近似

在耗尽区直到阈值，耗尽近似都非常好：半导体电荷为$Q_d = -qN_AW_d$，耗尽层宽度等于电势为$\psi_s$的单边结的宽度，

$$
W_d = \sqrt{\frac{2\varepsilon_s\psi_s}{qN_A}}, \qquad Q_d = -\sqrt{2q\varepsilon_sN_A\psi_s},
$$ {#eq-wd}

硅中的电势是抛物线形的，$\psi(x) = \psi_s(1 - x/W_d)^2$。

::: theorem 栅电压与表面势 {#thm-vg-psi}
对平带电压为$V_{FB}$的MOS电容，栅电压与表面势的关系为

$$
V_G = V_{FB} + \psi_s - \frac{Q_s(\psi_s)}{C_{ox}},
$$ {#eq-vg}

在耗尽区它成为$V_G = V_{FB} + \psi_s + \sqrt{2q\varepsilon_sN_A\psi_s}/C_{ox}$。
:::

::: proof
总电荷为零：栅极携带$Q_G = -Q_s$（这里忽略任何氧化层电荷；它将在下文被吸收进$V_{FB}$）。由高斯定律，氧化层中的电场为$\mathcal E_{ox} = Q_G/\varepsilon_{ox}$，由于氧化层中没有电荷，它是均匀的，所以氧化层两端的电压为$V_{ox} = \mathcal E_{ox}t_{ox} = Q_G/C_{ox} = -Q_s/C_{ox}$。从栅极经过氧化层和半导体绕回路到衬底接触，外加电压减去功函数差等于$V_{ox} + \psi_s$；把这个差记作$V_{FB}$（理想情况下为零），即得[[#eq-vg]]。代入[[#eq-wd]]中的$Q_d$，得到耗尽形式。
:::

这个结构是一个分压器：栅电压由氧化层电容和半导体分担。更薄的氧化层（更大的$C_{ox}$）使更多的栅电压加在半导体上，使栅对表面的控制更紧——这就是每一代CMOS都要减薄氧化层的原因。

::: widget parametric
fx: -(0.56 + 0.02585*(a - 10)*2.302585) + t + sign(t)*sqrt(8.581e-33*10^a)*sqrt(exp(-38.68*t) + 38.68*t - 1 + 10^(20 - 2*a)*(exp(38.68*t) - 38.68*t - 1))/3.453e-7
fy: t
t: -0.2, 1.1
x: -3, 4
y: -0.25, 1.15
sliders: a=17:15:18:0.1
equal: false
caption: 由[[#eq-vg]]和[[#eq-qs-exact]]精确计算的表面势$\psi_s$（纵轴，伏）随栅电压$V_G$（横轴，伏）的变化，氧化层厚$10\,\mathrm{nm}$，p型硅$N_A = 10^{a}\,\mathrm{cm^{-3}}$，$\mathrm{n^+}$多晶硅栅（因此$V_{FB} = -(0.56 + \phi_F)$）。在积累区（左侧），$\psi_s$几乎不低于零；在耗尽区，它稳步上升；在阈值以上，它饱和于略高于$2\phi_F$处，而$V_G$继续增大——这就是表面势的钉扎。增大$a$：平带电压和钉扎电平都发生变化。
:::

## 阈值电压

在阈值处，$\psi_s = 2\phi_F$，耗尽区已达到最大宽度，反型电荷仍可忽略。把$\psi_s = 2\phi_F$代入[[#eq-vg]]的耗尽形式：

::: theorem MOS电容的阈值电压 {#thm-vth}
对p型衬底，

$$
V_{th} = V_{FB} + 2\phi_F + \frac{\sqrt{4q\varepsilon_sN_A\phi_F}}{C_{ox}} = V_{FB} + 2\phi_F + \frac{qN_AW_{d,\max}}{C_{ox}},
$$ {#eq-vth}

其中最大耗尽层宽度为

$$
W_{d,\max} = \sqrt{\frac{4\varepsilon_s\phi_F}{qN_A}}.
$$ {#eq-wdmax}

在阈值以上，耗尽电荷保持为$Q_{d,\max} = -qN_AW_{d,\max}$，额外的栅电荷由电子**反型电荷**平衡

$$
Q_{inv} \approx -C_{ox}(V_G - V_{th}).
$$ {#eq-qinv}

对n型衬底，所有符号相反：$V_{th} = V_{FB} - 2\abs{\phi_F} - \sqrt{4q\varepsilon_sN_D\abs{\phi_F}}/C_{ox}$。
:::

::: proof
第一种形式是$\psi_s = 2\phi_F$、$Q_s = Q_d = -\sqrt{2q\varepsilon_sN_A\cdot2\phi_F}$时的[[#eq-vg]]。第二种形式由[[#eq-wd]]中$\psi_s = 2\phi_F$时的$W_d$得到。在阈值以上，$\psi_s$被钉扎在约$2\phi_F$，所以耗尽电荷固定；由[[#eq-vg]]，$V_G$超过$V_{th}$的增量必须由额外的半导体电荷$-C_{ox}(V_G - V_{th})$来匹配，而这只能是反型电子。（$\psi_s$还会再略微增加几个$V_T$，这使[[#eq-qinv]]稍微高估了$\abs{Q_{inv}}$。）
:::

[[#eq-vth]]的三项含义清楚：栅极必须先把能带带到平带，再使它们弯曲$2\phi_F$，最后跨过氧化层提供足够的电荷来支撑完整耗尽区的耗尽电荷。反型电荷[[#eq-qinv]]是将要携带MOSFET电流的可动电荷；它恰好等于$C_{ox}$乘以**栅极过驱动电压**$V_G - V_{th}$，这是MOSFET方程的关键。

::: example 理想电容的阈值 {#ex-vth-ideal}
一个理想MOS电容（$V_{FB} = 0$）的$t_{ox} = 10\,\mathrm{nm}$，$N_A = 10^{17}\,\mathrm{cm^{-3}}$。求$\phi_F$、$W_{d,\max}$、阈值处的耗尽电荷、$V_{th}$，以及$V_G = V_{th} + 1\,\mathrm V$时反型层中的电子密度。
::: solution
$\phi_F = 0.02585\ln(10^{17}/10^{10}) = 0.417\,\mathrm V$，$C_{ox} = 3.45\times10^{-7}\,\mathrm{F/cm^2}$。于是

$$
W_{d,\max} = \sqrt{\frac{4(1.036\times10^{-12})(0.417)}{(1.602\times10^{-19})(10^{17})}}\,\mathrm{cm} = 1.04\times10^{-5}\,\mathrm{cm} = 0.104\,\mathrm{\mu m},
$$

$\abs{Q_{d,\max}} = qN_AW_{d,\max} = (1.602\times10^{-19})(10^{17})(1.04\times10^{-5}) = 1.66\times10^{-7}\,\mathrm{C/cm^2}$，而

$$
V_{th} = 0 + 2(0.417) + \frac{1.66\times10^{-7}}{3.45\times10^{-7}} = 0.833 + 0.482 = 1.31\,\mathrm V.
$$

在$1\,\mathrm V$的过驱动下，$\abs{Q_{inv}}/q = C_{ox}(1\,\mathrm V)/q = 3.45\times10^{-7}/1.602\times10^{-19} = 2.2\times10^{12}$个电子每平方厘米。如果这一薄层分布在$5\,\mathrm{nm}$的厚度上，它就相当于$4\times10^{18}\,\mathrm{cm^{-3}}$的电子浓度——在p型晶体的表面形成了强n型。
:::
:::

## 实际的MOS电容：功函数与氧化层电荷

实际的栅与衬底的功函数并不相同，实际的氧化层中也含有电荷。二者都只是通过改变平带电压，使C–V曲线沿电压轴平移。

::: theorem 平带电压 {#thm-vfb}
设栅的功函数为$\phi_m$，半导体的功函数为$\phi_s = \chi + (E_c - E_F)/q$，位于氧化层-硅界面处的单位面积有效氧化层电荷为$Q_{ox}$，则

$$
V_{FB} = \phi_{ms} - \frac{Q_{ox}}{C_{ox}}, \qquad \phi_{ms} = \phi_m - \phi_s.
$$ {#eq-vfb}

对p型衬底，$\phi_s = \chi + E_g/2q + \phi_F$（取$E_i$位于带隙中央）。在氧化层中以密度$\rho_{ox}(x)$分布的电荷贡献$-\frac{1}{C_{ox}}\int_0^{t_{ox}}\frac{x}{t_{ox}}\rho_{ox}(x)\,\mathrm dx$，其中$x$从栅极量起。
:::

::: proof
在平带时，半导体中没有电荷，也没有能带弯曲。没有氧化层电荷时，所需的栅电压是使真空能级对齐的电压$V_G = \phi_m - \phi_s$：即两种材料的接触电势差，与[[semiconductor-devices/diodes-photonic-devices]]中一样。界面处的一层正电荷$Q_{ox}$必须由栅上的负电荷$-Q_{ox}$终止，使电场不进入硅；这需要在氧化层上额外加电压$-Q_{ox}/C_{ox}$。距栅极$x$处的一层电荷只在氧化层中$x/t_{ox}$的部分上在栅极一侧感应镜像电荷，从而给出权重$x/t_{ox}$；对分布积分即得所述公式。
:::

具有实际重要性的栅材料是简并多晶硅（一直用到45 nm代）和金属（此后使用）。重掺杂的$\mathrm{n^+}$多晶硅的费米能级基本上就在$E_c$处，所以$\phi_m \approx \chi$，在p型衬底上$\phi_{ms} = -(E_g/2q + \phi_F) = -(0.56 + \phi_F)$。$\mathrm{p^+}$多晶硅有$\phi_m \approx \chi + E_g/q$。现代**金属栅**选自TiN、TiAl和TaN等化合物，其功函数可在约$4.1$到$5.0\,\mathrm{eV}$之间调节，以设定n沟道和p沟道晶体管的阈值。

在氧化层中和氧化层上可以找到四种电荷：

- **固定氧化层电荷**$Q_f$，为正，位于界面约$2\,\mathrm{nm}$之内，源于未完全氧化的硅。典型密度为$10^{10}$–$10^{11}\,\mathrm{cm^{-2}}$，在$(100)$晶片上最低。
- **界面陷阱电荷**$Q_{it}$，来自界面处硅带隙中的状态（悬挂键），其占据随$\psi_s$变化。在氢气中退火可钝化其中大部分，降到约$10^{10}\,\mathrm{cm^{-2}eV^{-1}}$。由于它们的电荷依赖于偏置，它们会使C–V曲线展宽，并使晶体管的亚阈值斜率变差。
- **可动离子电荷**$Q_m$，主要是钠离子和钾离子，在偏置下加热时会在氧化层中漂移，造成阈值漂移。20世纪60年代后期通过洁净工艺控制住它，才使MOS集成电路变得可靠。
- **氧化层陷阱电荷**$Q_{ot}$，是热载流子注入、隧穿或辐射之后被氧化层中缺陷俘获的电子或空穴。它是可靠性和抗辐射方面的问题。

::: example n⁺多晶硅栅的平带电压与阈值电压 {#ex-vfb}
[[#ex-vth-ideal]]中的电容采用$\mathrm{n^+}$多晶硅栅，界面处有固定氧化层电荷$Q_f = q\times5\times10^{10}\,\mathrm{cm^{-2}}$。求$V_{FB}$和$V_{th}$。
::: solution
$\phi_{ms} = -(0.56 + 0.417) = -0.977\,\mathrm V$。氧化层电荷项为

$$
\frac{Q_f}{C_{ox}} = \frac{(1.602\times10^{-19})(5\times10^{10})}{3.45\times10^{-7}}\,\mathrm V = 0.023\,\mathrm V,
$$

所以$V_{FB} = -0.977 - 0.023 = -1.00\,\mathrm V$。加上[[#ex-vth-ideal]]中的理想阈值各项，$V_{th} = -1.00 + 0.833 + 0.482 = 0.315\,\mathrm V$。功函数差使阈值降低了整整一伏。注意，$5\times10^{10}\,\mathrm{cm^{-2}}$的固定电荷大约是每$2\times10^{4}$个表面原子一个正电荷；然而只要有$10^{11}\,\mathrm{cm^{-2}}$的钠污染漂移到界面，就会使阈值再移动$-0.046\,\mathrm V$，足以扰乱电路。
:::
:::

::: example 为目标阈值选择衬底掺杂 {#ex-vth-design}
一个n沟道工艺采用$\mathrm{n^+}$多晶硅栅，$t_{ox} = 5\,\mathrm{nm}$，氧化层电荷可以忽略。多大的均匀衬底掺杂能给出$V_{th} = 0.5\,\mathrm V$？
::: solution
此时$C_{ox} = 3.45\times10^{-13}/5\times10^{-7} = 6.91\times10^{-7}\,\mathrm{F/cm^2}$，而

$$
V_{th}(N_A) = -(0.56 + \phi_F) + 2\phi_F + \frac{\sqrt{4q\varepsilon_sN_A\phi_F}}{C_{ox}} = -0.56 + \phi_F + \frac{\sqrt{4q\varepsilon_sN_A\phi_F}}{C_{ox}},
$$

其中$\phi_F = V_T\ln(N_A/n_i)$。这无法以封闭形式求解，但它随$N_A$单调增加：在$10^{16}$时$V_{th} = -0.13\,\mathrm V$，在$10^{17}$时为$0.10\,\mathrm V$，在$5\times10^{17}$时为$0.46\,\mathrm V$，在$10^{18}\,\mathrm{cm^{-3}}$时为$0.73\,\mathrm V$。对$\log N_A$二分得$N_A = 5.6\times10^{17}\,\mathrm{cm^{-3}}$，此时$\phi_F = 0.461\,\mathrm V$。检验：$\sqrt{4(1.602\times10^{-19})(1.036\times10^{-12})(5.6\times10^{17})(0.461)}/6.91\times10^{-7} = 4.12\times10^{-7}/6.91\times10^{-7} = 0.60\,\mathrm V$，而$-0.56 + 0.461 + 0.60 = 0.50\,\mathrm V$。实际上阈值是由表面附近浅的**阈值调整注入**而不是由体掺杂设定的，这样沟道下方的衬底可以保持较轻的掺杂（减小结电容和体效应）。
:::
:::

::: warning n型衬底与p沟道器件的符号
对n型衬底（p沟道晶体管的体），$\phi_F$为负，反型意味着表面是**空穴**，阈值电压通常为负，耗尽电荷为正（电离施主）。公式在两处变号：$V_{th} = V_{FB} - 2\abs{\phi_F} - \abs{Q_{d,\max}}/C_{ox}$。一个常见错误是把p型公式原封不动地搬过来，从而为p沟道器件得到一个正的阈值。画出能带图——能带在表面**向上**弯曲以使n型材料反型——符号就随之而来。
:::

## 电容-电压特性

MOS结构的小信号电容$C = \mathrm dQ_G/\mathrm dV_G$是通过在直流栅偏置上叠加一个小的交流电压来测量的。由[[#eq-vg]]，$\mathrm dV_G = \mathrm d\psi_s - \mathrm dQ_s/C_{ox}$，所以该结构表现为氧化层电容与半导体电容$C_s = -\mathrm dQ_s/\mathrm d\psi_s$的串联：

$$
\frac1C = \frac{1}{C_{ox}} + \frac{1}{C_s}.
$$ {#eq-c-series}

C–V曲线的形状由$C_s$在各区域的行为决定。

- **积累**：空穴电荷随$\psi_s$指数变化，所以$C_s$极大，$C \approx C_{ox}$。
- **平带**：半导体在一个德拜长度$L_D = \sqrt{\varepsilon_skT/(q^2N_A)}$的范围内响应，给出$C_s = \varepsilon_s/L_D$以及**平带电容**$C_{FB} = 1/(1/C_{ox} + L_D/\varepsilon_s)$，略低于$C_{ox}$。对$N_A = 10^{17}\,\mathrm{cm^{-3}}$，$L_D = 12.9\,\mathrm{nm}$，取$t_{ox} = 10\,\mathrm{nm}$，$C_{FB} = 0.70\,C_{ox}$。
- **耗尽**：$C_s = \varepsilon_s/W_d$，随耗尽区变宽而下降；用[[#thm-vg-psi]]消去$\psi_s$得

$$
\frac{C}{C_{ox}} = \frac{1}{\sqrt{1 + 2C_{ox}^2(V_G - V_{FB})/(q\varepsilon_sN_A)}}.
$$ {#eq-c-depletion}

- **反型**：发生什么取决于频率。反型电子是少数载流子，只能通过耗尽区中的热产生和复合来提供或移除，在优质硅中这需要约$0.1$–$10\,\mathrm s$量级的时间。在**低频**下（缓慢的扫描，或低于约$10\,\mathrm{Hz}$），反型电荷跟随信号；它随$\psi_s$指数变化，$C_s$又变得极大，$C$回到$C_{ox}$。在**高频**下（通常的$100\,\mathrm{kHz}$到$1\,\mathrm{MHz}$测量），反型电荷跟不上；信号由被钉扎在$W_{d,\max}$的耗尽区边缘来响应，电容保持在其最小值

$$
C_{\min} = \frac{1}{1/C_{ox} + W_{d,\max}/\varepsilon_s}.
$$ {#eq-cmin}

::: widget plot
f: if(x < (-(0.56+(0.02585*(a-10)*2.302585))), 1, max(1/(1 + (3.453e-13/(t*1e-7))*sqrt(4*1.036e-12*(0.02585*(a-10)*2.302585)/(1.602e-19*10^a))/1.036e-12), 1/sqrt(1 + 2*(3.453e-13/(t*1e-7))^2*(x - (-(0.56+(0.02585*(a-10)*2.302585))))/(1.602e-19*1.036e-12*10^a)))); if(x < (-(0.56+(0.02585*(a-10)*2.302585))), 1, if(x < ((-(0.56+(0.02585*(a-10)*2.302585))) + 2*(0.02585*(a-10)*2.302585) + sqrt(4*1.602e-19*1.036e-12*10^a*(0.02585*(a-10)*2.302585))/(3.453e-13/(t*1e-7))), 1/sqrt(1 + 2*(3.453e-13/(t*1e-7))^2*(x - (-(0.56+(0.02585*(a-10)*2.302585))))/(1.602e-19*1.036e-12*10^a)), 1))
x: -3, 3
y: 0, 1.1
sliders: t=10:2:30:0.5; a=17:15:18:0.1
labels: C_{HF}/C_{ox}; C_{LF}/C_{ox}
caption: 耗尽近似下（因此没有平带和阈值附近的圆滑）的高频与低频C–V曲线，$C/C_{ox}$随$V_G$（伏）的变化，p型硅上的$\mathrm{n^+}$多晶硅栅，氧化层厚度为$t$（nm），$N_A = 10^{a}\,\mathrm{cm^{-3}}$。积累区在左侧，处于$C_{ox}$；下降标志着耗尽；在阈值处，低频曲线跳回$C_{ox}$，而高频曲线保持在$C_{\min}$。加厚氧化层：$C_{\min}/C_{ox}$升高，阈值右移。提高掺杂：$C_{\min}$升高，因为$W_{d,\max}$缩小。
:::

如果栅电压被迅速扫入反型，快于产生过程提供电子的速度，耗尽区就会扩展到$W_{d,\max}$以外，用更多的受主来提供电荷，电容降到$C_{\min}$**以下**。这就是**深耗尽**。它并不是奇闻：CCD图像传感器把光生电子存储在深耗尽势阱中，而深耗尽电容弛豫回反型所需的时间是产生寿命的灵敏量度。

::: example 由C–V曲线求氧化层厚度与掺杂 {#ex-cv-extract}
对p型硅上面积为$10^{-3}\,\mathrm{cm^2}$的电容进行高频C–V测量，积累区得到$C_{\max} = 345\,\mathrm{pF}$，反型区得到$C_{\min} = 77.4\,\mathrm{pF}$。求$t_{ox}$和$N_A$。
::: solution
在积累区$C = C_{ox}A$，所以$C_{ox} = 345\times10^{-12}/10^{-3} = 3.45\times10^{-7}\,\mathrm{F/cm^2}$，$t_{ox} = \varepsilon_{ox}/C_{ox} = 3.45\times10^{-13}/3.45\times10^{-7} = 10\,\mathrm{nm}$。由[[#eq-cmin]]，最大宽度时的耗尽层电容为

$$
\frac{\varepsilon_s}{W_{d,\max}} = \left(\frac{1}{C_{\min}} - \frac{1}{C_{ox}}\right)^{-1}\frac{1}{A} = \frac{1}{(1/77.4 - 1/345)\,\mathrm{pF^{-1}}}\cdot\frac{1}{10^{-3}\,\mathrm{cm^2}} = 9.98\times10^{-8}\,\mathrm{F/cm^2},
$$

所以$W_{d,\max} = 1.036\times10^{-12}/9.98\times10^{-8} = 0.104\,\mathrm{\mu m}$。由[[#eq-wdmax]]得$N_A = 4\varepsilon_s\phi_F/(qW_{d,\max}^2)$，但$\phi_F$依赖于$N_A$。迭代：从$\phi_F = 0.4\,\mathrm V$开始，得$N_A = 4(1.036\times10^{-12})(0.4)/[(1.602\times10^{-19})(1.04\times10^{-5})^2] = 9.6\times10^{16}$；于是$\phi_F = 0.02585\ln(9.6\times10^{6}) = 0.416\,\mathrm V$，得$N_A = 1.00\times10^{17}\,\mathrm{cm^{-3}}$；再迭代一步不再变化。所以$N_A = 1.0\times10^{17}\,\mathrm{cm^{-3}}$——正是[[#ex-vth-ideal]]中的电容。
:::
:::

::: quiz
对p型硅上的一个MOS电容分别在$1\,\mathrm{MHz}$下以及用非常缓慢的扫描进行测量。两条C–V曲线在哪个区域不同？
- [ ] 积累区，因为空穴在$1\,\mathrm{MHz}$下不能响应。
- [ ] 耗尽区，因为耗尽区边缘在$1\,\mathrm{MHz}$下不能移动。
- [x] 反型区，因为少数载流子构成的反型电荷只能跟随缓慢的信号。
- [ ] 哪里都没有不同；电容与频率无关。
::: solution
在积累区和耗尽区，响应的电荷由多数载流子空穴构成，它们在皮秒内移动（介电弛豫时间）。在反型区，响应的电荷应当是电子，它们必须通过热产生得到，这一过程的时间常数是秒的量级；在$1\,\mathrm{MHz}$下它们跟不上，所以只有耗尽区边缘响应，$C$保持在$C_{\min}$。在MOSFET中，源和漏直接提供电子，反型层响应很快，反型区的栅电容在所有频率下都接近$C_{ox}$。
:::
:::

## 薄氧化层与高k介质

四十年来，每一代CMOS都要减薄氧化层，以使栅保持对越来越短的沟道的控制（[[semiconductor-devices/mosfets]]）。在约$2\,\mathrm{nm}$以下，有两种效应变得严重。

**栅极隧穿。**电子直接隧穿过薄势垒，概率随势垒厚度指数下降，所以氧化层每减薄$0.2\,\mathrm{nm}$，栅漏电大约增大十倍。在$1.2\,\mathrm{nm}$的SiO$_2$（约五个原子层）时，$1\,\mathrm V$下的漏电达到约$100\,\mathrm{A/cm^2}$，这对低功耗芯片是不可接受的。

**多晶硅耗尽与量子限制。**多晶硅栅是半导体，所以即使在$10^{20}\,\mathrm{cm^{-3}}$时，它在与氧化层的界面处也会形成一薄层耗尽层；而反型电子被限制在几纳米宽的势阱中，所以它们的电荷质心位于界面以下约$1\,\mathrm{nm}$处。二者都给氧化层增加了零点几纳米的等效串联厚度。

工业界的回答是2007年在45 nm代引入的**高k金属栅**。介电常数为$\varepsilon_{hk} = k\varepsilon_0$、物理厚度为$t_{hk}$的栅介质，与具有如下**等效氧化层厚度**的SiO$_2$电容相同

$$
\mathrm{EOT} = t_{hk}\,\frac{3.9}{k},
$$ {#eq-eot}

所以几纳米厚的氧化铪层（$k \approx 20$–$25$）的EOT远低于$1\,\mathrm{nm}$，而其物理厚度又足以抑制隧穿。金属栅消除了多晶硅耗尽。在硅与高k薄膜之间保留一层约$0.5\,\mathrm{nm}$的薄SiO$_2$界面层，因为它给出好得多的界面。截至2026年，领先的逻辑工艺使用EOT低于约$1\,\mathrm{nm}$的HfO$_2$基叠层。

::: application 闪存与图像传感器
在MOS结构的氧化层中插入第二个孤立的导体（**浮栅**）或电荷陷阱氮化硅层，通过隧穿放在那里的电荷就会使器件的阈值电压移动$\Delta V_{th} = -Q/C$，其中$C$是陷落电荷与控制栅之间的电容。这一移动通过检测晶体管在给定栅电压下是否导通来读出，就是闪存中的一位；每个单元存储几个不同的阈值电平，就得到多电平单元，截至2026年，商用3D NAND已把超过$200$层这样的单元垂直堆叠起来。在CCD或CMOS图像传感器中，光生电子被收集在栅下的耗尽势阱或钳位光电二极管中，随后电荷被转移并读出；本章的MOS物理，包括深耗尽和界面态产生（暗电流），决定了它们的性能。
:::

::: history
用穿过绝缘体的电场控制半导体表面电导的想法，由利林费尔德（Julius Lilienfeld）于1926年、海尔（Oskar Heil）于1934年申请了专利，但二人都未能使之工作：表面态屏蔽了电场。巴丁（John Bardeen）的表面态理论（1947）解释了这种失败，而对洁净表面的追求直接导致了点接触晶体管。贝尔实验室的弗罗施（Carl Frosch）与德里克（Lincoln Derick）在1955–1957年发现热生长的氧化层能保护并钝化硅表面，阿塔拉（Mohamed Atalla）的小组在1957–1959年证明热氧化层能使表面态减少到足以实现场控制；阿塔拉与姜大元（Dawon Kahng）于1959年制成了第一只MOSFET。MOS电容及其C–V特性的理论在20世纪60年代初由特尔曼（Terman）、格罗夫（Grove）、迪尔（Deal）、斯诺（Snow）等人建立；确认钠是阈值不稳定的原因（斯诺、格罗夫、迪尔与萨支唐（Sah），1965），以及迪尔（Bruce Deal）1980年对氧化层电荷的分类，使MOS技术变得可靠。英特尔于2007年在45 nm节点把铪基高k金属栅投入生产。
:::

## 后续内容

[[semiconductor-devices/mosfets]]中的MOSFET是一个两侧带有提供和排出反型电子的$\mathrm{n^+}$源区和漏区的MOS电容。它的电流是反型电荷[[#eq-qinv]]乘以一个速度，它的阈值电压是经源-体电压修正（体效应）的[[#eq-vth]]，它的亚阈值行为来自阈值以下$n_s$随$\psi_s$的指数增长。单位面积栅电容$C_{ox}$会在[[digital-ic/cmos-inverter]]和[[digital-ic/power-dissipation]]中CMOS逻辑的延迟和功耗中再次出现；栅氧化层和高k叠层的制造见[[digital-ic/cmos-fabrication]]。

::: summary
- MOS电容由栅、单位面积电容为$C_{ox} = \varepsilon_{ox}/t_{ox}$的绝缘体和半导体组成；栅电压在氧化层和表面能带弯曲$\psi_s$之间分配。
- 在p型硅上，$\psi_s < 0$时表面处于积累，$0 < \psi_s < 2\phi_F$时处于耗尽，$\psi_s > 2\phi_F$时处于强反型，其中$\phi_F = V_T\ln(N_A/n_i)$。
- 在耗尽区，$W_d = \sqrt{2\varepsilon_s\psi_s/(qN_A)}$，$V_G = V_{FB} + \psi_s + \sqrt{2q\varepsilon_sN_A\psi_s}/C_{ox}$；在强反型中$\psi_s$被钉扎在$2\phi_F$附近。
- 阈值电压为$V_{th} = V_{FB} + 2\phi_F + \sqrt{4q\varepsilon_sN_A\phi_F}/C_{ox}$，在它之上反型电荷为$-C_{ox}(V_G - V_{th})$。
- 平带电压$V_{FB} = \phi_{ms} - Q_{ox}/C_{ox}$吸收了栅-半导体功函数差和氧化层电荷。
- C–V曲线在积累区为$C_{ox}$，在耗尽区下降，在反型区要么回到$C_{ox}$（低频），要么停在由$W_{d,\max}$决定的最小值$C_{\min}$（高频）；由$C_{\max}$和$C_{\min}$可得$t_{ox}$和$N_A$。
- 极薄的SiO$_2$会因隧穿而漏电；高k介质加金属栅提供了亚纳米的等效氧化层厚度。
:::

## 习题

::: exercise 氧化层电容 {level=1 check="3.9*8.854e-12/3e-9"}
求$3\,\mathrm{nm}$ SiO$_2$栅氧化层的$C_{ox}$（以$\mathrm{F/m^2}$为单位），以及一个$100\,\mathrm{nm}\times1\,\mathrm{\mu m}$的栅的电容。
::: solution
$C_{ox} = 3.9\times8.854\times10^{-12}/(3\times10^{-9}) = 1.151\times10^{-2}\,\mathrm{F/m^2} = 11.5\,\mathrm{fF/\mu m^2}$。栅面积为$0.1\,\mathrm{\mu m^2}$，所以$C = 1.15\,\mathrm{fF}$。
:::
:::

::: exercise 费米势与最大耗尽层宽度 {level=1 check="sqrt(4*11.7*8.854e-12*0.02585*log(1e23/1e16)/(1.602e-19*1e23))"}
求$N_A = 10^{17}\,\mathrm{cm^{-3}}$（$10^{23}\,\mathrm{m^{-3}}$）的p型硅的$\phi_F$和$W_{d,\max}$（以米为单位）。
::: solution
$\phi_F = 0.02585\ln(10^{7}) = 0.417\,\mathrm V$，$W_{d,\max} = \sqrt{4\varepsilon_s\phi_F/(qN_A)} = \sqrt{4(1.036\times10^{-10})(0.417)/(1.602\times10^{-19}\times10^{23})}\,\mathrm m = 1.04\times10^{-7}\,\mathrm m$。
:::
:::

::: exercise 等效氧化层厚度 {level=1 check="0.5e-9 + 2.5e-9*3.9/22"}
一个栅叠层由$0.5\,\mathrm{nm}$的SiO$_2$和其上$2.5\,\mathrm{nm}$的HfO$_2$（$k = 22$）组成。求EOT，以米为单位。
::: solution
各层串联，所以它们的EOT相加：$0.5 + 2.5\times3.9/22 = 0.5 + 0.443 = 0.943\,\mathrm{nm}$。物理厚度为$3\,\mathrm{nm}$，是EOT的三倍多，这就是隧穿比穿过$0.94\,\mathrm{nm}$的SiO$_2$低得多的原因。
:::
:::

::: exercise 氧化层电荷引起的阈值移动 {level=2 check="-1.602e-19*2e11/(3.9*8.854e-14/20e-7)"}
一个氧化层厚$20\,\mathrm{nm}$的电容受到辐照，$2\times10^{11}\,\mathrm{cm^{-2}}$个正电荷被陷落在界面附近。求阈值移动，以伏为单位。如果电荷位于氧化层中间，移动会怎样变化？
::: solution
$C_{ox} = 3.45\times10^{-13}/2\times10^{-6} = 1.73\times10^{-7}\,\mathrm{F/cm^2}$，所以$\Delta V_{th} = -qN/C_{ox} = -(1.602\times10^{-19})(2\times10^{11})/(1.73\times10^{-7}) = -0.186\,\mathrm V$。位于中间的电荷权重为$x/t_{ox} = \tfrac12$，所以移动为$-0.093\,\mathrm V$。薄氧化层天然具有抗辐射性，因为移动量按$t_{ox}$标度（而且极薄的氧化层陷落的电荷很少）。
:::
:::

::: exercise p沟道的阈值 {level=2}
$N_D = 10^{17}\,\mathrm{cm^{-3}}$的n型衬底上有$\mathrm{p^+}$多晶硅栅（$\phi_m = \chi + E_g/q$）和$10\,\mathrm{nm}$的氧化层，没有氧化层电荷。求$V_{FB}$和$V_{th}$。
::: solution
对n型材料，$\phi_s = \chi + E_g/2q - \abs{\phi_F}$，$\abs{\phi_F} = 0.417\,\mathrm V$，所以$\phi_{ms} = (\chi + 1.12) - (\chi + 0.56 - 0.417) = 0.977\,\mathrm V$，$V_{FB} = +0.977\,\mathrm V$。于是$V_{th} = V_{FB} - 2\abs{\phi_F} - \abs{Q_{d,\max}}/C_{ox} = 0.977 - 0.833 - 0.482 = -0.338\,\mathrm V$。$\mathrm{p^+}$栅使p沟道器件的阈值与[[#ex-vfb]]中n沟道器件的阈值大小相近，这就是CMOS中使用双掺杂多晶硅栅的原因。
:::
:::

::: exercise 平带电容 {level=2 check="1/(1+3.9*sqrt(11.7*8.854e-14*0.02585/(1.602e-19*1e16))/(11.7*20e-7))"}
求$N_A = 10^{16}\,\mathrm{cm^{-3}}$、$t_{ox} = 20\,\mathrm{nm}$时的$C_{FB}/C_{ox}$。为什么平带电压通常是从C–V曲线上$C = C_{FB}$处读出，而不是凭目测？
::: solution
$L_D = \sqrt{\varepsilon_sV_T/(qN_A)} = \sqrt{1.036\times10^{-12}\times0.02585/(1.602\times10^{-19}\times10^{16})} = 4.09\times10^{-6}\,\mathrm{cm}$（$40.9\,\mathrm{nm}$）。于是$C_{FB}/C_{ox} = 1/(1 + C_{ox}L_D/\varepsilon_s) = 1/(1 + (\varepsilon_{ox}/\varepsilon_s)(L_D/t_{ox})) = 1/(1 + (3.9/11.7)(40.9/20)) = 1/1.682 = 0.595$。C–V曲线在平带处没有任何特征——它从积累平滑地下降到耗尽——所以$V_{FB}$要取为$C$等于计算出的$C_{FB}$时的电压。
:::
:::

::: exercise 表面势的钉扎 {level=3}
利用[[#eq-vg]]，并只保留[[#eq-qs-exact]]中的耗尽项和反型项，估计当[[#ex-vth-ideal]]中电容的栅电压超过阈值$1\,\mathrm V$时，$\psi_s$比$2\phi_F$高出多少。
::: hint
在强反型中，一旦反型项占主导，$\abs{Q_s} \approx \sqrt{2\varepsilon_skTN_A}\sqrt{(n_i^2/N_A^2)e^{\psi_s/V_T}}$。写$\psi_s = 2\phi_F + \delta$。
:::
::: solution
令$\psi_s = 2\phi_F + \delta$，$(n_i^2/N_A^2)e^{\psi_s/V_T} = e^{\delta/V_T}$，所以$F^2$中的反型项为$e^{\delta/V_T}$（一旦它占主导，$-\psi_s/V_T - 1$的修正可以忽略），耗尽项约为$2\phi_F/V_T = 32.2$。于是$\abs{Q_s} \approx \sqrt{2\varepsilon_skTN_A}\sqrt{32.2 + e^{\delta/V_T}}$，其中$\sqrt{2\varepsilon_skTN_A} = \sqrt{8.58\times10^{-33}\times10^{17}} = 2.93\times10^{-8}\,\mathrm{C/cm^2}$。在阈值处（$\delta = 0$）它为$2.93\times10^{-8}\times5.76 = 1.69\times10^{-7}$，与$Q_{d,\max}$吻合。一伏的过驱动增加$C_{ox}\times1\,\mathrm V = 3.45\times10^{-7}\,\mathrm{C/cm^2}$（减去小量$\delta$的贡献），所以$\abs{Q_s} \approx 5.1\times10^{-7}$，$F \approx 17.5$，$F^2 \approx 306$，$e^{\delta/V_T} \approx 274$，$\delta \approx 0.02585\ln274 = 0.145\,\mathrm V$。用这个$\delta$修正过驱动（用$1 - 0.145$代替$1$）并迭代，得$\delta \approx 0.14\,\mathrm V$。所以一伏的过驱动只使$\psi_s$升高约$0.14\,\mathrm V$，约为$5V_T$：钉扎很强但并不完美，在精确的模型中，阈值条件常取为$\psi_s = 2\phi_F + $几个$V_T$。
:::
:::

::: exercise 深耗尽与CCD势阱 {level=3}
p型硅（$N_A = 10^{15}\,\mathrm{cm^{-3}}$，$t_{ox} = 100\,\mathrm{nm}$，理想$V_{FB} = 0$）上的栅被脉冲加到$V_G = 10\,\mathrm V$，快得来不及产生任何电子。(a) 求脉冲刚结束时的表面势和耗尽层宽度。(b) 求在达到反型之前势阱每平方厘米最多能存储的电子数，以及一个$5\,\mathrm{\mu m}\times5\,\mathrm{\mu m}$像素的电子数。
::: hint
没有反型电荷时，$V_G = \psi_s + \sqrt{2q\varepsilon_sN_A\psi_s}/C_{ox}$对任意$\psi_s$成立；它是关于$\sqrt{\psi_s}$的二次方程。
:::
::: solution
(a) $C_{ox} = 3.45\times10^{-8}\,\mathrm{F/cm^2}$，$\gamma \equiv \sqrt{2q\varepsilon_sN_A}/C_{ox} = \sqrt{2(1.602\times10^{-19})(1.036\times10^{-12})(10^{15})}/3.45\times10^{-8} = 1.822\times10^{-8}/3.45\times10^{-8} = 0.528\,\mathrm{V^{1/2}}$。对$u = \sqrt{\psi_s}$求解$u^2 + 0.528u - 10 = 0$：$u = (-0.528 + \sqrt{0.279 + 40})/2 = 2.909$，所以$\psi_s = 8.46\,\mathrm V$，$W_d = \sqrt{2\varepsilon_s\psi_s/(qN_A)} = \sqrt{2(1.036\times10^{-12})(8.46)/(1.602\times10^{-19}\times10^{15})} = 3.31\times10^{-4}\,\mathrm{cm} = 3.3\,\mathrm{\mu m}$，远大于该掺杂下的$W_{d,\max} = 0.88\,\mathrm{\mu m}$。

(b) 聚集在表面的电子使$\psi_s$向反型值$2\phi_F = 2(0.02585)\ln(10^{5}) = 0.595\,\mathrm V$降低。在$V_G$固定时，在$\psi_s = 0.595\,\mathrm V$处求$Q_n = -C_{ox}[V_G - \psi_s - \gamma\sqrt{\psi_s}]$：$V_G - 0.595 - 0.528\times0.771 = 10 - 0.595 - 0.407 = 9.00\,\mathrm V$，所以$\abs{Q_n} = 3.45\times10^{-8}\times9.00 = 3.10\times10^{-7}\,\mathrm{C/cm^2}$，即每平方厘米$1.94\times10^{12}$个电子。一个$25\,\mathrm{\mu m^2} = 2.5\times10^{-7}\,\mathrm{cm^2}$的像素最多容纳约$4.8\times10^{5}$个电子——CCD像素的"满阱容量"确实是$10^{5}$个电子的量级。
:::
:::
