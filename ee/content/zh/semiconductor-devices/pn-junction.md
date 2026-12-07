把一块p型硅与一块n型硅连接起来——实际上是在同一块单晶中，在一个区域掺入受主、在相邻区域掺入施主——就会发生一件了不起的事：这个结构在一个方向上能自由导电，在另一个方向上几乎不导电。朝一个方向加$0.6\,\mathrm V$，就流过一毫安的电流；朝另一个方向加$10\,\mathrm V$，电流只有几皮安。这就是整流器，即每个电源中把交流变为直流的器件。但PN结远不止是整流器。它是LED中的发光元件，是相机像素和太阳能电池中的感光元件，是收音机调谐器中的压控电容，击穿时是电压基准，也是双极晶体管以及每一只MOSFET的源和漏的基本构件。

本章用前三章的工具建立**突变PN结**的理论。我们先研究平衡态的PN结：为什么在交界处会形成一个没有可动载流子的**耗尽区**，以及为什么它两端会出现**内建电势**。然后，**耗尽近似**通过对泊松方程直接积分，给出这个区域的电场、电势和宽度。在偏置下，我们推导**结定律**，并在两侧求解少数载流子扩散方程，得到肖克利的**理想二极管方程**。最后讨论结的电容以及大反向电压下的**击穿**。实际二极管对理想方程的偏离是[[semiconductor-devices/diodes-photonic-devices]]的主题；作为电路元件的二极管在[[electronics-1/diode-circuits]]中使用。

## 平衡态的PN结

暂且设想两半可以突然合在一起。p侧充满空穴（$p \approx N_A$），n侧充满电子（$n \approx N_D$）。空穴从p区扩散到n区，电子从n区扩散到p区，在交界附近它们发生复合。每个离开p侧的空穴都暴露出一个固定的、带负电的受主离子；每个离开n侧的电子都暴露出一个带正电的施主离子。p侧形成一层负电荷，n侧形成一层正电荷，二者之间的电场从n指向p——恰好是把空穴推回p侧、把电子推回n侧的方向。扩散一直持续，直到对每一种载流子分别而言，由这个电场引起的漂移恰好与之平衡。结果就是一个几乎没有可动载流子、两端有电势台阶的**空间电荷区**或**耗尽区**。

平衡能带图来自[[semiconductor-devices/carrier-statistics]]中的一条规则：**平衡态下费米能级是平的**。在远离结的p侧，$E_F$位于$E_i$之下$kT\ln(N_A/n_i)$；在远离结的n侧，位于其上$kT\ln(N_D/n_i)$。为了使$E_F$保持水平，能带必须从p侧到n侧向下弯曲，弯曲量为这两者之和。

::: theorem 内建电势 {#thm-vbi}
平衡态下非简并PN结的中性n区与中性p区之间的静电势差为

$$
V_{bi} = \frac{kT}{q}\ln\frac{N_AN_D}{n_i^2}.
$$ {#eq-vbi}

n侧处于较高的电势，n侧的能带低$qV_{bi}$。
:::

::: proof
在中性p区，$p = N_A = n_ie^{(E_i - E_F)/kT}$，所以$E_i^{(p)} - E_F = kT\ln(N_A/n_i)$。在中性n区，$E_F - E_i^{(n)} = kT\ln(N_D/n_i)$。两侧的费米能级相同，所以

$$
qV_{bi} = E_i^{(p)} - E_i^{(n)} = kT\ln\frac{N_A}{n_i} + kT\ln\frac{N_D}{n_i} = kT\ln\frac{N_AN_D}{n_i^2}.
$$

电子势能在n侧较低，所以那里的静电势较高。
:::

由于$N_AN_D/n_i^2$是一个巨大的数，其对数变化缓慢，对所有实用的掺杂，硅的$V_{bi}$都在约$0.6$到$1.0\,\mathrm V$之间，总是小于$E_g/q = 1.12\,\mathrm V$（当两侧都非简并时）。

::: warning 内建电压不能用电压表测量
接在无偏置二极管两端的电压表读数为零。内建电势是真实存在的——它是晶体内部静电势的台阶——但两端的金属接触各有其接触电势，它们沿回路恰好把它抵消。如果不抵消，一个无偏置的二极管就能无限期地输出功率，违反热力学第二定律。内建电势只能间接地在测量中显现，例如通过结电容或受光照的结的开路电压。
:::

## 耗尽近似

为了求出耗尽区的宽度及其中的电场，我们必须求解泊松方程，

$$
\frac{\mathrm d^2\psi}{\mathrm dx^2} = -\frac{\mathrm d\mathcal E}{\mathrm dx} = -\frac{\rho}{\varepsilon_s}, \qquad \rho = q(p - n + N_D - N_A),
$$ {#eq-poisson}

其中$\varepsilon_s = 11.7\varepsilon_0 = 1.036\times10^{-12}\,\mathrm{F/cm}$是硅的介电常数。困难在于$n$和$p$本身以指数形式依赖于$\psi$。耗尽近似绕开了这一困难。

::: definition 耗尽近似 {#def-depletion}
对位于$x = 0$的突变结，p侧（$x < 0$）掺杂为$N_A$，n侧（$x > 0$）掺杂为$N_D$，假设：(i)在区域$-x_p < x < x_n$中，可动载流子与掺杂离子相比可以忽略，所以在$-x_p < x < 0$中$\rho = -qN_A$，在$0 < x < x_n$中$\rho = +qN_D$；(ii)在该区域之外材料是中性的，$\rho = 0$，$\mathcal E = 0$。总宽度为$W = x_n + x_p$。
:::

这个近似之所以好，是因为载流子浓度随电势指数下降：电势仅变化$0.1\,\mathrm V$（约$4kT/q$），多数载流子浓度就减小为原来的$1/50$。因此从完全耗尽到中性的过渡发生在几个**德拜长度**$L_D = \sqrt{\varepsilon_skT/(q^2N)}$之内，在$N = 10^{16}\,\mathrm{cm^{-3}}$时为$41\,\mathrm{nm}$，而耗尽层宽度是几百纳米。

::: theorem 突变结的静电学 {#thm-depletion}
在耗尽近似下，若外加电压为$V_A$（**正向偏置**为正，即p侧为正），耗尽区两端的总电势为$V_{bi} - V_A$，且

$$
N_Ax_p = N_Dx_n,
$$ {#eq-charge-balance}

$$
W = x_n + x_p = \sqrt{\frac{2\varepsilon_s(V_{bi} - V_A)}{q}\left(\frac{1}{N_A} + \frac{1}{N_D}\right)},
$$ {#eq-w}

$$
x_n = W\frac{N_A}{N_A + N_D}, \qquad x_p = W\frac{N_D}{N_A + N_D}, \qquad \abs{\mathcal E_{\max}} = \frac{qN_Dx_n}{\varepsilon_s} = \frac{2(V_{bi} - V_A)}{W}.
$$ {#eq-emax}

电场呈三角形，在冶金结处达到峰值；电势由两段抛物线弧组成。
:::

::: proof
在耗尽区的p侧，$\mathrm d\mathcal E/\mathrm dx = -qN_A/\varepsilon_s$，$\mathcal E(-x_p) = 0$，所以$\mathcal E = -\frac{qN_A}{\varepsilon_s}(x + x_p)$。在n侧，$\mathrm d\mathcal E/\mathrm dx = qN_D/\varepsilon_s$，$\mathcal E(x_n) = 0$，所以$\mathcal E = -\frac{qN_D}{\varepsilon_s}(x_n - x)$。（电场为负，即从n指向p。）$x = 0$处没有面电荷，所以$\mathcal E$在那里连续：$N_Ax_p = N_Dx_n$，这就是整个耗尽区的电中性。电势差是电场积分的负值，即三角形的面积：

$$
V_{bi} - V_A = \tfrac12\abs{\mathcal E_{\max}}W = \frac{q}{2\varepsilon_s}\left(N_Ax_p^2 + N_Dx_n^2\right).
$$

代入由[[#eq-charge-balance]]得到的$x_n = WN_A/(N_A + N_D)$和$x_p = WN_D/(N_A + N_D)$，得$N_Ax_p^2 + N_Dx_n^2 = W^2N_AN_D/(N_A + N_D)$，解出$W$即得[[#eq-w]]。为什么耗尽区两端的电压是$V_{bi} - V_A$？中性区只携带很小的电流，所以其上几乎没有压降，外加电压出现在耗尽区两端，当p侧加正电压时使台阶降低。
:::

由此立即得到三个应当记住的事实。**耗尽区主要延伸到轻掺杂一侧**：由[[#eq-charge-balance]]，两侧宽度与掺杂成反比。在**单边**结中，如$\mathrm{p^+n}$结（$N_A \gg N_D$），$W \approx x_n \approx \sqrt{2\varepsilon_s(V_{bi} - V_A)/(qN_D)}$，完全由轻掺杂一侧决定。**反向偏置使耗尽区变宽**，按$\sqrt{V_{bi} - V_A}$变化，正向偏置使它变窄。**峰值电场**也按$\sqrt{V_{bi} - V_A}$**增大**，最终导致击穿。

::: example 平衡态与反向偏置下的突变结 {#ex-junction}
一个硅结的$N_A = 10^{17}\,\mathrm{cm^{-3}}$，$N_D = 10^{16}\,\mathrm{cm^{-3}}$。在$300\,\mathrm K$下，求$V_{bi}$，以及零偏置和$V_A = -5\,\mathrm V$时的$W$、$x_n$、$x_p$、$\abs{\mathcal E_{\max}}$。
::: solution
由[[#eq-vbi]]，

$$
V_{bi} = 0.02585\ln\frac{10^{17}\times10^{16}}{10^{20}} = 0.02585\ln(10^{13}) = 0.774\,\mathrm V.
$$

由$2\varepsilon_s/q = 2(1.036\times10^{-12})/(1.602\times10^{-19}) = 1.293\times10^{7}\,\mathrm{V^{-1}cm^{-1}}$和$1/N_A + 1/N_D = 1.1\times10^{-16}\,\mathrm{cm^3}$，

$$
W(0) = \sqrt{1.293\times10^{7}\times0.774\times1.1\times10^{-16}}\,\mathrm{cm} = 3.32\times10^{-5}\,\mathrm{cm} = 0.332\,\mathrm{\mu m}.
$$

于是$x_n = W\times\frac{10}{11} = 0.302\,\mathrm{\mu m}$，$x_p = W/11 = 0.030\,\mathrm{\mu m}$，$\abs{\mathcal E_{\max}} = 2V_{bi}/W = 2(0.774)/(3.32\times10^{-5}) = 4.66\times10^{4}\,\mathrm{V/cm}$。

在$V_A = -5\,\mathrm V$时，区域两端的电势为$5.774\,\mathrm V$，所以每个长度都乘以$\sqrt{5.774/0.774} = 2.73$：$W = 0.906\,\mathrm{\mu m}$，$x_n = 0.824\,\mathrm{\mu m}$，$x_p = 0.082\,\mathrm{\mu m}$，$\abs{\mathcal E_{\max}} = 2(5.774)/(0.906\times10^{-4}) = 1.27\times10^{5}\,\mathrm{V/cm}$。耗尽区的十分之九位于轻掺杂的n侧。
:::
:::

::: widget plot
f: if(x < 0, max(0, (10^A/6.466e6)*(x*1e-4 + sqrt(1.293e7*(0.02585*ln(10^(A+D)/1e20) - V)*(10^(-A) + 10^(-D)))/(1 + 10^(A-D)))), max(0, (10^D/6.466e6)*(sqrt(1.293e7*(0.02585*ln(10^(A+D)/1e20) - V)*(10^(-A) + 10^(-D)))/(1 + 10^(D-A)) - x*1e-4)))/1e5; (10^A/1.293e7)*max(0, x*1e-4 + sqrt(1.293e7*(0.02585*ln(10^(A+D)/1e20) - V)*(10^(-A) + 10^(-D)))/(1 + 10^(A-D)))^2*if(x < 0, 1, 0) + if(x < 0, 0, 0.02585*ln(10^(A+D)/1e20) - V - (10^D/1.293e7)*max(0, sqrt(1.293e7*(0.02585*ln(10^(A+D)/1e20) - V)*(10^(-A) + 10^(-D)))/(1 + 10^(D-A)) - x*1e-4)^2)
x: -1.5, 1.5
y: 0, 6
sliders: A=17:15:19:0.1; D=16:15:19:0.1; V=0:-5:0.6:0.05
labels: \lvert\mathcal E\rvert\ (10^5\,\mathrm{V/cm}); \psi\ (\mathrm V)
caption: 耗尽近似下的电场大小（以$10^5\,\mathrm{V/cm}$为单位）和静电势（以伏为单位，中性p区取为零）随位置（微米）的变化，$N_A = 10^{A}$，$N_D = 10^{D}\,\mathrm{cm^{-3}}$，外加电压为$V$。结位于$x = 0$，p侧在左。从$A = 17$、$D = 16$开始：耗尽区伸入n侧的距离是伸入p侧的十倍。使$V$为负：区域变宽，峰值电场升高，二者都按$\sqrt{V_{bi} - V}$变化。令$A = D$：图像变得对称。
:::

## 偏置下的电流

在偏置下，结不再处于平衡，漂移与扩散之间的平衡被打破。正向偏置使势垒从$V_{bi}$降低到$V_{bi} - V_A$：多数载流子越过结的扩散以指数形式依赖于势垒高度，因而大大增加，而漂移几乎不变，于是流过很大的电流。反向偏置使势垒升高：多数载流子扩散被切断，只剩下游荡进耗尽区的少数载流子形成的微小漂移电流。这种不对称性就是整流器。为了把它定量化，我们需要耗尽区边缘处少数载流子的边界条件。

::: theorem 结定律 {#thm-law-junction}
在小注入下，若准费米能级在耗尽区中是平的，则耗尽区边缘处的少数载流子浓度为

$$
p_n(x_n) = p_{n0}\,e^{V_A/V_T}, \qquad n_p(-x_p) = n_{p0}\,e^{V_A/V_T},
$$ {#eq-law-junction}

其中$p_{n0} = n_i^2/N_D$和$n_{p0} = n_i^2/N_A$是平衡少数载流子浓度，$V_T = kT/q$。等价地，在整个耗尽区中$np = n_i^2e^{V_A/V_T}$。
:::

::: proof
在耗尽区内，每种电流的漂移分量和扩散分量各自都非常大——量级为$qD n_i\cdot$（某个巨大的数）$/W$——并且几乎相互抵消；净电流是二者之间的微小差值。由[[semiconductor-devices/carrier-transport#eq-j-quasi]]，$J_p = \mu_pp\,\mathrm dF_p/\mathrm dx$，所以有限的电流流过$p$很大的区域只需要$F_p$有可以忽略的斜率；$F_n$同样如此。因此我们认为两个准费米能级在耗尽区中都是常数。在远端的中性区中，$F_p$与p侧的费米能级重合，$F_n$与n侧的重合，外加电压把它们分开：$F_n - F_p = qV_A$。于是由[[semiconductor-devices/carrier-transport#eq-quasi-fermi]]，在耗尽区中处处有$np = n_i^2e^{(F_n - F_p)/kT} = n_i^2e^{V_A/V_T}$。在$x = x_n$处，小注入下$n = N_D$，所以$p_n(x_n) = (n_i^2/N_D)e^{V_A/V_T}$；在$-x_p$处类似。
:::

$0.6\,\mathrm V$的正向偏置使边缘处的少数载流子浓度乘以$e^{0.6/0.02585} = 1.2\times10^{10}$。超过几个$V_T$的反向偏置则基本上把它压到零。

### 理想二极管方程

::: theorem 理想二极管方程（肖克利） {#thm-diode}
假设：(i)突变结，其均匀掺杂的中性区远长于扩散长度；(ii)耗尽近似；(iii)小注入；(iv)耗尽区内没有产生或复合。则流过面积为$A$的结的电流为

$$
I = I_0\left(e^{V_A/V_T} - 1\right), \qquad I_0 = qAn_i^2\left(\frac{D_p}{N_DL_p} + \frac{D_n}{N_AL_n}\right),
$$ {#eq-diode}

其中$L_p = \sqrt{D_p\tau_p}$和$L_n = \sqrt{D_n\tau_n}$分别是n区和p区中的少数载流子扩散长度。$I_0$是**饱和电流**。
:::

::: proof
在中性n区（$x > x_n$）中，过剩空穴服从$G_L = 0$的稳态少数载流子扩散方程[[semiconductor-devices/carrier-transport#cor-mcde]]。令$x' = x - x_n$，并且在长区域深处$\Delta p \to 0$，得$\Delta p(x') = \Delta p(0)e^{-x'/L_p}$，而由[[#eq-law-junction]]，$\Delta p(0) = p_{n0}(e^{V_A/V_T} - 1)$。边缘处的空穴电流是纯扩散电流：

$$
J_p(x_n) = -qD_p\frac{\mathrm d\Delta p}{\mathrm dx'}\Big|_0 = \frac{qD_p}{L_p}p_{n0}\left(e^{V_A/V_T} - 1\right).
$$

对p侧作同样的论证，$-x_p$处的电子电流为$J_n(-x_p) = \frac{qD_n}{L_n}n_{p0}(e^{V_A/V_T} - 1)$，同样沿$+x$方向。由于耗尽区中没有复合，$J_n$和$J_p$在其中各自为常数，所以在耗尽区中任一平面上总电流密度为$J = J_n(-x_p) + J_p(x_n)$。稳态下每个平面上的总电流都相同，所以这就是二极管电流。乘以$A$并代入$p_{n0} = n_i^2/N_D$和$n_{p0} = n_i^2/N_A$，即得[[#eq-diode]]。
:::

$I_0$中的每个因子都有含义。$n_i^2$使它对带隙和温度极为敏感。分母中的掺杂浓度表明电流主要由**向轻掺杂一侧**的注入携带：在$\mathrm{p^+n}$二极管中，注入n区的空穴携带了几乎全部电流。在中性区深处，电流由在小电场中漂移的多数载流子携带；在两者之间，随着少数载流子的复合，少数载流子扩散电流逐渐转化为多数载流子电流。

::: remark 短二极管
在许多现代二极管中，中性区远短于扩散长度，在距耗尽区边缘$W_n$处终止于一个$\Delta p = 0$的欧姆接触。这时解是线性的而不是指数的（如[[semiconductor-devices/carrier-transport]]最后一幅图所示），[[#eq-diode]]中的$L_p$换成$W_n$。电流更大，而存储电荷小得多，这使短二极管更快。
:::

::: example 饱和电流与正向电压 {#ex-diode}
[[#ex-junction]]中的结（$N_A = 10^{17}$，$N_D = 10^{16}\,\mathrm{cm^{-3}}$）面积为$1\,\mathrm{mm^2}$，少数载流子寿命$\tau_n = \tau_p = 1\,\mathrm{\mu s}$；两个中性区都是长的。求$I_0$、空穴所携带电流的比例、$I = 1\,\mathrm{mA}$时的电压，并检验该处的小注入条件。
::: solution
少数载流子是p区中的电子（$10^{17}$，$\mu_n = 801\,\mathrm{cm^2/(V\,s)}$）和n区中的空穴（$10^{16}$，$\mu_p = 406$）。所以$D_n = 0.02585\times801.3 = 20.7\,\mathrm{cm^2/s}$，$D_p = 10.5\,\mathrm{cm^2/s}$，$L_n = \sqrt{20.7\times10^{-6}} = 45.5\,\mathrm{\mu m}$，$L_p = 32.4\,\mathrm{\mu m}$。两项分别为：

$$
\frac{qn_i^2D_p}{N_DL_p} = \frac{(1.602\times10^{-19})(10^{20})(10.5)}{(10^{16})(3.24\times10^{-3})} = 5.19\times10^{-12}\,\mathrm{A/cm^2}, \qquad \frac{qn_i^2D_n}{N_AL_n} = 0.73\times10^{-12}\,\mathrm{A/cm^2}.
$$

由$A = 10^{-2}\,\mathrm{cm^2}$，$I_0 = 10^{-2}(5.92\times10^{-12}) = 5.9\times10^{-14}\,\mathrm A$，空穴携带$5.19/5.92 = 88\,\%$的电流。对$I = 1\,\mathrm{mA}$，

$$
V_A = V_T\ln\left(\frac{I}{I_0} + 1\right) = 0.02585\ln(1.69\times10^{10}) = 0.609\,\mathrm V.
$$

在此偏置下$p_n(x_n) = 10^{4}e^{0.609/0.02585} = 1.7\times10^{14}\,\mathrm{cm^{-3}}$，不到$N_D$的$2\,\%$：小注入成立。（面积为$0.01\,\mathrm{mm^2}$的二极管需要$0.73\,\mathrm V$才能得到同样的电流，那时$p_n(x_n)$约为$N_D$的$60\,\%$——属于大注入，超出了理想模型的范围。）
:::
:::

::: widget plot
f: log10(abs(1e-14*(T/300)^3*exp(-12996*(1/T - 1/300))*(exp(x/(8.617e-5*T)) - 1))); log10(1e-3)
x: -0.3, 0.8
y: -18, 0
sliders: T=300:250:400:5
labels: \log_{10}\lvert I\rvert\ (\mathrm A); 1\,\mathrm{mA}
caption: 对数刻度下的理想二极管特性，$\log_{10}\lvert I\rvert$随$V_A$（伏）的变化，$300\,\mathrm K$下$I_0 = 10^{-14}\,\mathrm A$，并按$n_i^2 \propto T^3e^{-E_g/kT}$随温度标度。正向偏置下，直线每$59.5\,\mathrm{mV}$上升一个数量级；反向偏置下，电流饱和于$I_0$。找到曲线穿过$1\,\mathrm{mA}$的位置，然后把$T$升高$25\,\mathrm K$：$I_0$增大约$36$倍，交点向左移动约$45\,\mathrm{mV}$，接近$-2\,\mathrm{mV/K}$。
:::

::: quiz
一个$\mathrm{p^+n}$二极管重新设计，n侧掺杂提高到十倍，其余一切（包括寿命和迁移率）不变。饱和电流会怎样？
- [ ] 增大到十倍。
- [x] 大约减小到十分之一，因为它由注入n侧的空穴主导，而$p_{n0} = n_i^2/N_D$。
- [ ] 不变，因为$N_A$大得多。
- [ ] 减小$\sqrt{10}$倍，因为耗尽层宽度减小$\sqrt{10}$倍。
::: solution
在$\mathrm{p^+n}$二极管中，$D_p/(N_DL_p)$项主导$I_0$。把$N_D$提高到十倍，使平衡少数载流子空穴浓度、从而注入的空穴电流减小到十分之一。（实际上$\mu_p$以及$D_p$也会有所下降。）耗尽层宽度根本不出现在理想方程中。
:::
:::

### 温度依赖性

在固定电流下，$V_A = V_T\ln(I/I_0)$，而$I_0 \propto n_i^2 \propto T^3e^{-E_g/kT}$（忽略$D/L$较弱的温度依赖性）。求导得

$$
\frac{\mathrm dV_A}{\mathrm dT}\Big|_I = -\frac{E_g/q + 3V_T - V_A}{T}.
$$ {#eq-dvdt}

对[[#ex-diode]]中的二极管，在$1\,\mathrm{mA}$时它为$-(1.12 + 0.078 - 0.609)/300 = -1.96\,\mathrm{mV/K}$。硅二极管的正向电压每开尔文约下降$2\,\mathrm{mV}$——这是一个方便的温度计，几乎用于所有片上温度传感器，也是双极晶体管可能发生热失控的原因。

## 结电容

反向偏置的结存储电荷：n侧为$+qN_Dx_nA$，p侧为等量的负电荷，二者被耗尽区隔开。电压变化时，耗尽区边缘移动，存储电荷随之变化，所以结表现为一个电容。

::: theorem 耗尽层电容 {#thm-cj}
突变结的小信号**耗尽层（结）电容**为

$$
C_j = \frac{\mathrm dQ}{\mathrm d(-V_A)} = \frac{\varepsilon_sA}{W} = \frac{C_{j0}}{\sqrt{1 - V_A/V_{bi}}}, \qquad C_{j0} = A\sqrt{\frac{q\varepsilon_s}{2V_{bi}}\frac{N_AN_D}{N_A + N_D}}.
$$ {#eq-cj}
:::

::: proof
n侧单位面积的电荷为$Q/A = qN_Dx_n = q\frac{N_AN_D}{N_A + N_D}W$。令$N_{\text{eff}} = N_AN_D/(N_A + N_D)$，[[#eq-w]]成为$W = \sqrt{2\varepsilon_s(V_{bi} - V_A)/(qN_{\text{eff}})}$，所以$Q = A\sqrt{2q\varepsilon_sN_{\text{eff}}(V_{bi} - V_A)}$。对$-V_A$求导得$C_j = A\sqrt{q\varepsilon_sN_{\text{eff}}/(2(V_{bi} - V_A))}$，它等于$\varepsilon_sA/W$，也等于所述的形式。
:::

结果$\varepsilon_sA/W$就是极板间距等于耗尽层宽度的平行板电容器的电容——这很自然，因为电压的小变化只在两个边缘处增减电荷。对[[#ex-junction]]中的结，零偏置时$C_j/A = \varepsilon_s/W = 1.036\times10^{-12}/3.32\times10^{-5} = 31\,\mathrm{nF/cm^2}$，在$-5\,\mathrm V$时降到$11.4\,\mathrm{nF/cm^2}$。专门利用这种随电压变化的电容而设计的二极管是**变容二极管**，用于压控振荡器和电子调谐器。

对单边结，$C_j = A\sqrt{q\varepsilon_sN/(2(V_{bi} - V_A))}$，所以

$$
\frac{1}{C_j^2} = \frac{2(V_{bi} - V_A)}{q\varepsilon_sNA^2}:
$$ {#eq-cv}

$1/C_j^2$对$V_A$的图是一条直线，其斜率给出轻掺杂一侧的掺杂$N$，其在电压轴上的截距给出$V_{bi}$。这种**C–V剖析**是测量掺杂的标准方法。

::: example 由C–V测量求掺杂 {#ex-cv}
一个面积为$10^{-3}\,\mathrm{cm^2}$的$\mathrm{p^+n}$二极管在零偏置时$C = 21.8\,\mathrm{pF}$，在$V_A = -4\,\mathrm V$时为$9.23\,\mathrm{pF}$。求$N_D$和$V_{bi}$。
::: solution
$0\,\mathrm V$时$1/C^2 = 2.104\times10^{21}\,\mathrm{F^{-2}}$，$-4\,\mathrm V$时为$1.174\times10^{22}\,\mathrm{F^{-2}}$——由测量值计算到四位有效数字。斜率为

$$
\frac{\mathrm d(1/C^2)}{\mathrm dV_A} = \frac{1.174\times10^{22} - 2.104\times10^{21}}{-4 - 0} = -2.41\times10^{21}\,\mathrm{F^{-2}V^{-1}}.
$$

由[[#eq-cv]]，斜率为$-2/(q\varepsilon_sN_DA^2)$，所以

$$
N_D = \frac{2}{q\varepsilon_sA^2\times2.41\times10^{21}} = \frac{2}{(1.602\times10^{-19})(1.036\times10^{-12})(10^{-6})(2.41\times10^{21})} = 5.0\times10^{15}\,\mathrm{cm^{-3}}.
$$

直线在$V_A = 2.104\times10^{21}/2.41\times10^{21} = 0.87\,\mathrm V = V_{bi}$处达到$1/C^2 = 0$，这与$N_A \approx 10^{19}\,\mathrm{cm^{-3}}$时的$0.02585\ln(N_AN_D/n_i^2)$一致。
:::
:::

### 扩散电容

在正向偏置下，会出现第二个通常更大的电容。注入的少数载流子在中性区中形成存储电荷——对长二极管的n侧，$Q_p = qA\int_0^\infty\Delta p\,\mathrm dx' = qA\Delta p(0)L_p$。与$I_p = qAD_p\Delta p(0)/L_p$比较，得到**电荷控制关系**$Q_p = \tau_pI_p$：存储电荷等于电流乘以寿命，因为在稳态下每个注入的空穴最终都必须复合。由于$I_p \propto e^{V_A/V_T}$，改变电压就改变存储电荷，从而给出**扩散电容**

$$
C_d = \frac{\mathrm dQ_p}{\mathrm dV_A} = \frac{\tau_pI_p}{V_T}.
$$ {#eq-cd}

对[[#ex-diode]]中的二极管，在$1\,\mathrm{mA}$时$C_d = (10^{-6})(0.88\times10^{-3})/0.02585 = 34\,\mathrm{nF}$，与同一偏置下的耗尽层电容（约$0.7\,\mathrm{nF}$，因为$W$已缩小到$0.15\,\mathrm{\mu m}$）相比极大。对长二极管作完整的小信号分析，低频下得到这个值的一半，因为并非所有存储电荷都能跟上电压的变化；对短二极管，$\tau_p$换成小得多的渡越时间$W_n^2/2D_p$。在二极管能够阻断反向电压之前，存储电荷必须被移走，这就造成了开关二极管的**反向恢复**瞬态，见[[semiconductor-devices/diodes-photonic-devices]]。

## 击穿

无论反向电压多大，理想二极管的反向电流都饱和于$-I_0$。实际上，在某个**击穿电压**$V_{BR}$处反向电流会突然上升。击穿本身并不具有破坏性——**齐纳二极管**就是设计成在那里工作、用作电压基准的——只要耗散的功率受到限制。

有两种机制。

- **雪崩倍增。**在强电场中，穿过耗尽区的电子或空穴在两次碰撞之间获得足够的能量来打断一个共价键，产生一个新的电子-空穴对（**碰撞电离**）。新的载流子也被加速，又产生更多的电子-空穴对。当每个进入该区域的载流子在离开之前平均再产生一对时，倍增因子发散，电流失控。在硅中，当峰值电场达到约$3\times10^{5}$到$6\times10^{5}\,\mathrm{V/cm}$的**临界电场**$\mathcal E_{\text{crit}}$时就会发生这种情况，临界电场随掺杂缓慢增大。
- **齐纳（隧穿）击穿。**在重掺杂结中，耗尽区非常薄（约$10\,\mathrm{nm}$以下），p侧价带中的电子可以直接隧穿过带隙，进入n侧导带的空状态。对于约$4.5\,\mathrm V$（约$4E_g/q$）以下的击穿电压，这种机制占主导。

对单边突变结，在[[#eq-emax]]中令$\abs{\mathcal E_{\max}} = \mathcal E_{\text{crit}}$，并取$V_{bi} \ll \abs{V_A}$，得到

$$
V_{BR} \approx \frac{\varepsilon_s\mathcal E_{\text{crit}}^2}{2qN},
$$ {#eq-vbr}

其中$N$是轻掺杂一侧的掺杂浓度。击穿电压与掺杂成反比：高压器件需要轻掺杂、宽的区域。

两种机制可以通过温度依赖性来区分。雪崩击穿电压随温度**升高**，因为更强的晶格振动更频繁地散射载流子，它们需要更强的电场才能获得电离能。齐纳击穿电压随温度**降低**，因为带隙缩小。$5$–$6\,\mathrm V$附近的商用"齐纳"二极管兼有两种机制，温度系数几乎为零，这就是$5.6\,\mathrm V$二极管被优选作为基准的原因。

::: example 设计一个100 V的结 {#ex-breakdown}
一个$\mathrm{p^+n}$二极管必须阻断$100\,\mathrm V$。在预期的掺杂范围内取$\mathcal E_{\text{crit}} = 3.5\times10^{5}\,\mathrm{V/cm}$，求n侧的最大掺杂，以及若要求击穿前耗尽区不触及$\mathrm{n^+}$衬底，n区的最小厚度。
::: solution
由[[#eq-vbr]]

$$
N_D \le \frac{\varepsilon_s\mathcal E_{\text{crit}}^2}{2qV_{BR}} = \frac{(1.036\times10^{-12})(3.5\times10^{5})^2}{2(1.602\times10^{-19})(100)} = 3.96\times10^{15}\,\mathrm{cm^{-3}}.
$$

击穿时耗尽层宽度为$W = 2V_{BR}/\mathcal E_{\text{crit}} = 200/(3.5\times10^{5})\,\mathrm{cm} = 5.7\,\mathrm{\mu m}$（高为$\mathcal E_{\text{crit}}$、面积为$V_{BR}$的电场三角形）。因此我们可以选择例如$N_D = 3\times10^{15}\,\mathrm{cm^{-3}}$以留出余量，n层厚度至少约$8\,\mathrm{\mu m}$（较低的掺杂使$100\,\mathrm V$时的耗尽区宽度增大到$\sqrt{2\varepsilon_s\times100/(qN_D)} = 6.6\,\mathrm{\mu m}$）。代价是串联电阻：正是这一轻掺杂层使高压二极管和功率MOSFET在导通时呈现电阻性，这一折中在[[power-electronics]]中讨论。
:::
:::

::: application 结最先在哪里击穿
实际的结是通过掩模窗口扩散或注入制成的，所以结在窗口边缘处是弯曲的。电场集中在弯曲的边缘，就像电荷集中在导体的尖端一样，击穿在那里以远低于平面值[[#eq-vbr]]的电压发生。因此功率器件使用**保护环**、**场板**和**结终端扩展**来分散边缘处的电场；良好的终端结构能恢复理想平面击穿电压的$80$–$95\,\%$。
:::

::: history
1940年2月，贝尔实验室的奥尔（Russell Ohl）在一根杂质于凝固过程中发生偏析的硅棒中发现了PN结；这根硅棒在光照下产生半伏电压，奥尔和他的同事把两个区域命名为p型和n型。肖克利（William Shockley）的PN结理论于1949年7月以"半导体中的p-n结与p-n结型晶体管理论"（The theory of p-n junctions in semiconductors and p-n junction transistors）为题发表于《贝尔系统技术杂志》（Bell System Technical Journal），引入了少数载流子注入的图像并推导出理想二极管方程。齐纳（Clarence Zener）于1934年提出带间隧穿作为介质击穿的一种机制；贝尔实验室的麦凯（Kenneth McKay）与麦卡菲（Kenneth McAfee）于1953年证明大多数硅结的击穿实际上是雪崩倍增；但"齐纳二极管"这个名字还是保留了下来。测量掺杂分布的C–V方法是在20世纪50年代末和60年代初发展起来的。
:::

## 后续内容

理想二极管方程是研究实际二极管的出发点。在[[semiconductor-devices/diodes-photonic-devices]]中，我们加入耗尽区中的复合与产生、大注入和串联电阻；认识仅靠多数载流子整流的金属-半导体结；并把PN结变成LED、光电二极管和太阳能电池。两个背靠背的结，中间夹一个薄区，就构成[[semiconductor-devices/bipolar-transistors]]中的双极晶体管，在那里结定律和短二极管解给出集电极电流。本章的耗尽区静电学几乎原封不动地出现在MOS电容中（[[semiconductor-devices/mos-capacitor]]），而MOSFET的源结和漏结在[[semiconductor-devices/mosfets]]中贡献电容和漏电。作为电路元件，二极管在[[electronics-1/diode-circuits]]中分析。

::: summary
- 平衡态下PN结处形成耗尽区，内建电势为$V_{bi} = V_T\ln(N_AN_D/n_i^2)$，在硅中通常为$0.6$–$1.0\,\mathrm V$。
- 在耗尽近似下电场呈三角形、电势呈抛物线形；$W = \sqrt{2\varepsilon_s(V_{bi} - V_A)(1/N_A + 1/N_D)/q}$，耗尽区主要位于轻掺杂一侧。
- 结定律——耗尽区边缘处$np = n_i^2e^{V_A/V_T}$——决定了注入的少数载流子浓度。
- 在两侧求解少数载流子扩散方程，得到$I = I_0(e^{V_A/V_T} - 1)$，其中$I_0 = qAn_i^2[D_p/(N_DL_p) + D_n/(N_AL_n)]$；电流主要注入轻掺杂一侧。
- 在固定电流下，正向电压约以$2\,\mathrm{mV/K}$下降；电压每增加$60\,\mathrm{mV}$，电流上升一个数量级。
- 耗尽层电容为$\varepsilon_sA/W \propto (V_{bi} - V_A)^{-1/2}$，$1/C^2$对$V$的关系给出掺杂；正向偏置还增加扩散电容$\tau I/V_T$。
- 反向击穿通过雪崩（电场约$3$–$6\times10^5\,\mathrm{V/cm}$，$V_{BR} \propto 1/N$，正温度系数）或重掺杂结中的隧穿（约$5\,\mathrm V$以下，负温度系数）发生。
:::

## 习题

::: exercise 内建电势 {level=1 check="0.02585*log(1e18*1e15/1e20)"}
求$300\,\mathrm K$下$N_A = 10^{18}$、$N_D = 10^{15}\,\mathrm{cm^{-3}}$的硅结的$V_{bi}$，以伏为单位。
::: solution
$V_{bi} = 0.02585\ln(10^{33}/10^{20}) = 0.02585\times29.93 = 0.774\,\mathrm V$。与[[#ex-junction]]相同，因为乘积$N_AN_D$相同。
:::
:::

::: exercise 单边结的耗尽层宽度 {level=1 check="sqrt(2*11.7*8.854e-12*(0.774+10)/(1.602e-19*1e21))"}
对上题中的结，在$V_A = -10\,\mathrm V$时，把它当作单边结（$V_{bi} = 0.774\,\mathrm V$），求以米为单位的耗尽层宽度。
::: solution
$W \approx \sqrt{2\varepsilon_s(V_{bi} - V_A)/(qN_D)} = \sqrt{2(1.036\times10^{-12})(10.774)/(1.602\times10^{-19}\times10^{15})}\,\mathrm{cm} = 3.73\times10^{-4}\,\mathrm{cm} = 3.73\times10^{-6}\,\mathrm m$。（用国际单位制：$\varepsilon_s = 1.036\times10^{-10}\,\mathrm{F/m}$，$N_D = 10^{21}\,\mathrm{m^{-3}}$，结果相同。）p侧只占$W\times10^{-3}$，即$3.7\,\mathrm{nm}$。
:::
:::

::: exercise 给定电压下的电流 {level=1 check="1e-14*(exp(0.65/0.02585)-1)"}
一个二极管的$I_0 = 10^{-14}\,\mathrm A$。求$300\,\mathrm K$下$V_A = 0.65\,\mathrm V$时的电流，以安为单位。$V_A$必须升高多少才能使电流乘以$10$？
::: solution
$I = 10^{-14}(e^{25.14} - 1) = 10^{-14}\times8.3\times10^{10} = 0.83\,\mathrm{mA}$。增大到十倍需要$\Delta V = V_T\ln10 = 59.5\,\mathrm{mV}$。
:::
:::

::: exercise 峰值电场与击穿 {level=2}
对$N_D = 10^{16}\,\mathrm{cm^{-3}}$的$\mathrm{p^+n}$结，取$\mathcal E_{\text{crit}} = 4\times10^{5}\,\mathrm{V/cm}$，估计其雪崩击穿电压。对$N_D = 10^{15}\,\mathrm{cm^{-3}}$、$\mathcal E_{\text{crit}} = 3\times10^{5}\,\mathrm{V/cm}$重复计算。
::: solution
$V_{BR} = \varepsilon_s\mathcal E_{\text{crit}}^2/(2qN_D)$：对$10^{16}$，$(1.036\times10^{-12})(1.6\times10^{11})/(2\times1.602\times10^{-19}\times10^{16}) = 52\,\mathrm V$；对$10^{15}$，$(1.036\times10^{-12})(9\times10^{10})/(3.204\times10^{-4}) = 291\,\mathrm V$。平面硅结的实测值约为$55$和$300\,\mathrm V$。掺杂降低到十分之一，击穿电压升高到十倍以上，因为在较低掺杂下临界电场也略有下降。
:::
:::

::: exercise 变容二极管的调谐范围 {level=2 check="sqrt((0.8+8)/(0.8+1))"}
一个$V_{bi} = 0.8\,\mathrm V$的单边突变结变容二极管偏置在$-1\,\mathrm V$与$-8\,\mathrm V$之间。它与一个固定电感谐振。求比值$C_{\max}/C_{\min}$（输入此值）以及最高与最低谐振频率之比。
::: solution
$C \propto (V_{bi} - V_A)^{-1/2}$，所以$C_{\max}/C_{\min} = \sqrt{8.8/1.8} = 2.21$。由于$f \propto 1/\sqrt{LC}$，$f_{\max}/f_{\min} = \sqrt{2.21} = 1.49$。超突变掺杂分布（掺杂离开结后下降）给出$C \propto (V_{bi} - V_A)^{-n}$，$n$可达约$2$，调谐范围宽得多。
:::
:::

::: exercise 对称结中的空穴电流与电子电流 {level=2}
在一个$N_A = N_D$的结中，n侧$D_p = 12\,\mathrm{cm^2/s}$，$\tau_p = 1\,\mathrm{\mu s}$；p侧$D_n = 30\,\mathrm{cm^2/s}$，$\tau_n = 1\,\mathrm{\mu s}$。电流中有多大比例由注入p侧的电子携带？这对npn晶体管发射区的设计有什么启示？
::: solution
掺杂相等时，两项之比为$\frac{D_n/L_n}{D_p/L_p} = \sqrt{\frac{D_n\tau_p}{D_p\tau_n}} = \sqrt{30/12} = 1.58$，所以电子携带$1.58/2.58 = 61\,\%$。为了使注入成为单边的——晶体管发射区必须如此，把电子注入基区而只有很少的空穴回注到发射区——发射区的掺杂必须远重于基区。掺杂之比主导$D/L$之比，这就是[[semiconductor-devices/bipolar-transistors]]中发射效率的主题。
:::
:::

::: exercise 饱和电流的温度系数 {level=2 check="(350/300)^3*exp(-1.12/8.617e-5*(1/350-1/300))"}
假设$I_0 \propto T^3e^{-E_g/kT}$，$E_g = 1.12\,\mathrm{eV}$，从$300$到$350\,\mathrm K$，$I_0$增大多少倍？
::: solution
$(350/300)^3\exp[-12\,997(1/350 - 1/300)] = 1.588\times e^{6.189} = 1.588\times487.6 = 774$。在$50\,\mathrm K$的范围内，理想二极管的反向漏电几乎增大一千倍。
:::
:::

::: exercise 短二极管 {level=3}
一个$\mathrm{p^+n}$二极管在耗尽区边缘与欧姆接触之间有宽度为$W_n = 2\,\mathrm{\mu m}$的n区，$N_D = 10^{16}\,\mathrm{cm^{-3}}$，$D_p = 10.5\,\mathrm{cm^2/s}$，$L_p = 32.4\,\mathrm{\mu m}$。(a) 推导空穴电流，证明当$W_n \ll L_p$时$L_p$被$W_n$取代。(b) 求其饱和电流密度与长二极管的饱和电流密度之比。(c) 求存储的空穴电荷与电流的函数关系，以及相应的有效时间常数。
::: hint
由$\Delta p(W_n) = 0$，解为$\Delta p(0)\sinh[(W_n - x')/L_p]/\sinh(W_n/L_p)$。当$W_n \ll L_p$时它是一条直线。
:::
::: solution
(a) $J_p = -qD_p\,\mathrm d\Delta p/\mathrm dx'|_0 = \frac{qD_p\Delta p(0)}{L_p}\coth\frac{W_n}{L_p}$，其中$\Delta p(0) = p_{n0}(e^{V_A/V_T} - 1)$。当$W_n \ll L_p$时，$\coth(W_n/L_p) \approx L_p/W_n$，给出$J_p = \frac{qD_pn_i^2}{N_DW_n}(e^{V_A/V_T} - 1)$。

(b) 比值为$\coth(2/32.4) = \coth(0.0617) = 16.2 \approx L_p/W_n$。短二极管在相同电压下通过的电流是长二极管的$16$倍，即达到相同电流所需的正向电压低$V_T\ln16.2 = 72\,\mathrm{mV}$。

(c) 分布是线性的：$Q_p = qA\cdot\tfrac12\Delta p(0)W_n$，而$I_p = qAD_p\Delta p(0)/W_n$，所以$Q_p = \frac{W_n^2}{2D_p}I_p$。**渡越时间**$W_n^2/2D_p = (2\times10^{-4})^2/21 = 1.9\,\mathrm{ns}$取代了寿命$\tau_p = L_p^2/D_p = 1\,\mathrm{\mu s}$：存储电荷，以及随之而来的扩散电容和反向恢复时间，都小约$500$倍。短二极管就是快二极管。
:::
:::

::: exercise 线性缓变结 {level=3}
在扩散制成的结中，冶金结附近的净掺杂近似为线性，$N_D - N_A = ax$。(a) 在耗尽近似下取对称区域$-W/2 < x < W/2$，证明$W = \left[\frac{12\varepsilon_s(V_{bi} - V_A)}{qa}\right]^{1/3}$。(b) 证明$C_j \propto (V_{bi} - V_A)^{-1/3}$。(c) 对$a = 10^{20}\,\mathrm{cm^{-4}}$和$V_{bi} - V_A = 5\,\mathrm V$求$W$。
::: solution
(a) $\mathrm d\mathcal E/\mathrm dx = qax/\varepsilon_s$，由$\mathcal E(\pm W/2) = 0$得$\mathcal E = \frac{qa}{2\varepsilon_s}(x^2 - W^2/4)$，它在区域内为负，在$x = 0$处有峰值大小$qaW^2/(8\varepsilon_s)$。电势降为$-\int\mathcal E\,\mathrm dx = \frac{qa}{2\varepsilon_s}\left[\frac{W^2}{4}W - \frac{2}{3}\frac{W^3}{8}\right] = \frac{qaW^3}{12\varepsilon_s}$。令它等于$V_{bi} - V_A$即得结果。

(b) $C_j = \varepsilon_sA/W$（同样的平行板论证成立），所以$C_j \propto (V_{bi} - V_A)^{-1/3}$。对缓变结，$1/C^3$对$V$的图是线性的，这在C–V数据中把它们与突变结区分开来。

(c) $W = [12(1.036\times10^{-12})(5)/(1.602\times10^{-19}\times10^{20})]^{1/3} = (3.88\times10^{-12})^{1/3}\,\mathrm{cm} = 1.57\times10^{-4}\,\mathrm{cm} = 1.57\,\mathrm{\mu m}$。
:::
:::
