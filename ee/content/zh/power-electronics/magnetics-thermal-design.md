打开一个电源，体积上占主导的是两类元件：**磁性元件**——绕在铁氧体或铁粉芯上的电感和变压器——以及带走损耗的**散热器**和风扇。相比之下，执行开关动作的半导体很小。这些元件也不像电阻那样可以现成买到：变换器的电感和变压器通常是一匝一匝地专门为它设计的，而它的热通路也与电路一起设计，因为开关的温度同时决定了它们的损耗和寿命。原理图完美无缺的变换器仍可能失效：电感在负载暂态中饱和，变压器因绕组中的涡流而过热，或者MOSFET的结温在某个夏日超过了额定值。

本章讨论这两门学问。我们用磁路为电感和变压器建模，推导气隙的作用，并发展用于确定铁心尺寸的**面积乘积**法；我们考察铜损（包括趋肤效应和邻近效应）和铁心损耗（用斯坦梅茨方程），并求出使变压器总损耗最小的磁通密度。然后我们用**热阻**网络把损耗转化为温度，确定散热器的尺寸，并看看随温度变化的损耗如何发生失控。磁路的思想来自[[electric-machines/magnetic-circuits]]和[[electromagnetics/induction-inductance]]；需要排出的损耗已在[[power-electronics/power-switches]]中计算过。

## 磁路与气隙

在铁心上绕$N$匝、流过电流$i$的绕组产生**磁动势**（MMF）$Ni$，它驱动磁通$\phi$沿铁心的闭合路径流动，而路径的**磁阻**阻碍它。

::: definition 带气隙铁心的磁阻与电感 {#def-reluctance}
长度为$\ell$、截面积为$A$、磁导率为$\mu$的磁路，其**磁阻**为$\mathcal R = \ell/(\mu A)$。磁路长度为$\ell_c$、相对磁导率为$\mu_r$、带有长度为$g$的气隙的铁心（两者截面积均为$A_c$），总磁阻为

$$
\mathcal R = \frac{\ell_c}{\mu_r\mu_0A_c} + \frac{g}{\mu_0A_c},
$$

绕在其上的$N$匝绕组的**电感**为$L = N^2/\mathcal R$。磁通为$\phi = Ni/\mathcal R$，磁通密度为$B = \phi/A_c$。
:::

铁氧体的$\mu_r$为$2000$–$3000$，所以铁心自身的磁阻相当于一段长$\ell_c/\mu_r$的空气路径：对典型铁心而言只有百分之几毫米。因此即使只有半毫米的气隙也会在磁阻中占主导，电感变为

$$
L \approx \frac{\mu_0N^2A_c}{g} ,
$$ {#eq-gap-inductance}

它几乎与铁心材料的磁导率无关——而磁导率随温度和批次的不同会变化$\pm25\,\%$。这是给电感开气隙的第一个理由：气隙使电感可以预测。第二个理由是能量。

::: theorem 气隙中的储能 {#thm-gap-energy}
在带气隙的电感中，储存的能量$W = \frac12Li^2$几乎全部位于气隙中，那里的能量密度为$B^2/(2\mu_0)$。铁心在饱和之前所能储存的最大能量为

$$
W_{max} = \frac{B_{max}^2}{2\mu_0}A_cg\left(1 + \frac{\ell_c}{\mu_rg}\right) \approx \frac{B_{max}^2}{2\mu_0}A_cg ,
$$

所以储存能量的是气隙的体积，而不是铁心：没有气隙时，高磁导率铁心在很小的电流下就会饱和。
:::

::: proof
线性介质中的磁能密度为$B^2/(2\mu)$。铁心和气隙中的磁通密度相同，都是$B$（截面积相同，忽略边缘效应），所以气隙中的能量为$\frac{B^2}{2\mu_0}A_cg$，铁心中为$\frac{B^2}{2\mu_r\mu_0}A_c\ell_c$；两者之比为$\ell_c/(\mu_rg)$，只有百分之几。作为验算，$W = \frac12Li^2 = \frac12\frac{N^2}{\mathcal R}i^2 = \frac12\mathcal R\phi^2$，代入$\mathcal R \approx g/(\mu_0A_c)$和$\phi = BA_c$，得$\frac{B^2}{2\mu_0}A_cg$。磁通密度受饱和限制，$B \le B_{max}$；由此得$W_{max}$。
:::

与之相反，**变压器**在理想情况下不储存能量：除了很小的励磁磁动势外，其各绕组的磁动势相互抵消，而且为了保持高的励磁电感，它不开气隙。反激变换器的耦合电感（[[power-electronics/isolated-converters]]）是一个有两个绕组的电感，它是开气隙的。

::: quiz
一个电感的气隙加倍而匝数不变。忽略铁心的磁阻，电感和铁心饱和时的电流会怎样？
- [ ] 两者都减半。
- [x] 电感减半，饱和电流加倍，所以最大储能加倍。
- [ ] 电感加倍，饱和电流减半。
- [ ] 什么也不变，因为铁心材料相同。
::: solution
$L = \mu_0N^2A_c/g$减半。饱和发生在$B_{max} = \mu_0NI/g$，即$I_{sat} = B_{max}g/(\mu_0N)$，它加倍。因此最大能量$\frac12LI_{sat}^2$加倍，与[[#thm-gap-energy]]一致：它正比于气隙体积。为恢复电感量，设计者增加匝数（变为$\sqrt2$倍），以更多的铜为代价保持加倍了的储能能力。
:::
:::

## 电感设计

电感设计必须同时满足四个约束：

1. **电感量**：$L = \mu_0N^2A_c/g$。
2. **不饱和**：峰值磁通密度$B_{pk} = LI_{pk}/(NA_c)$必须低于$B_{max}$（铁氧体在工作温度下为$0.25$–$0.35\,\mathrm{T}$；铁粉芯和非晶合金为$1$–$1.5\,\mathrm{T}$）。这由$N\phi = Li$得出。
3. **绕组放得下**：截面积为$A_w$的导线绕$N$匝，必须能放进铁心的窗口面积$W_a$中，**填充系数**为$K_u$（通常为$0.3$–$0.5$，考虑了绝缘、骨架和间隙）：$NA_w \le K_uW_a$。
4. **铜不过载**：电流密度$J = I_{rms}/A_w$必须低于由允许温升决定的值，自然冷却时通常为$3$–$6\,\mathrm{A/mm^2}$。

::: theorem 面积乘积法 {#thm-area-product}
一个铁心能在磁通密度$B_{max}$、电流密度$J$和填充系数$K_u$下承载电感量为$L$、峰值电流为$I_{pk}$、有效值电流为$I_{rms}$的电感，当且仅当其**面积乘积**满足

$$
A_p = W_aA_c \ge \frac{LI_{pk}I_{rms}}{B_{max}JK_u} .
$$ {#eq-area-product}

选定铁心后，匝数和气隙随之确定：

$$
N = \frac{LI_{pk}}{B_{max}A_c},\qquad g = \frac{\mu_0N^2A_c}{L} .
$$ {#eq-turns-gap}
:::

::: proof
由约束2取等号，$N = LI_{pk}/(B_{max}A_c)$。由约束4，导线截面积为$A_w = I_{rms}/J$。于是约束3成为$\frac{LI_{pk}}{B_{max}A_c}\cdot\frac{I_{rms}}{J} \le K_uW_a$；两边乘以$A_c$即得[[#eq-area-product]]。气隙由约束1得出。当纹波很小时（$I_{rms} \approx I_{pk}$），分子$LI_{pk}I_{rms}$接近峰值储能的两倍，这就是铁心尺寸与储能成比例的原因。（一种改进方法，即Erickson和Maksimović的**铁心几何常数**法$K_g$，规定的是铜损而不是电流密度，并计入了每匝平均长度。）
:::

::: example 一个100 µH、10 A的电感 {#ex-inductor}
为一个直流电流为$10\,\mathrm{A}$、纹波峰峰值为$2\,\mathrm{A}$的变换器设计一个$100\,\mathrm{\mu H}$的铁氧体电感，取$B_{max} = 0.3\,\mathrm{T}$，$J = 5\,\mathrm{A/mm^2}$，$K_u = 0.4$。备选铁心的$A_c = 1.6\,\mathrm{cm^2}$，$W_a = 1.5\,\mathrm{cm^2}$，每匝平均长度为$6.6\,\mathrm{cm}$，有效体积为$10\,\mathrm{cm^3}$。求匝数、气隙、导线规格和铜损，并在已知该铁氧体在$100\,\mathrm{kHz}$、峰值$0.1\,\mathrm{T}$时损耗为$100\,\mathrm{mW/cm^3}$、且按$B^{2.5}$变化的条件下估算铁心损耗。
::: solution
$I_{pk} = 11\,\mathrm{A}$，对于叠加在直流电平上的三角波，$I_{rms} = \sqrt{10^2 + 2^2/12} = 10.02\,\mathrm{A}$。由[[#eq-area-product]]，$A_p \ge 10^{-4}\times11\times10.02/(0.3\times5\times10^6\times0.4) = 1.84\times10^{-8}\,\mathrm{m^4} = 1.84\,\mathrm{cm^4}$。该铁心提供$1.6\times1.5 = 2.4\,\mathrm{cm^4}$：足够大。

匝数：$N = 10^{-4}\times11/(0.3\times1.6\times10^{-4}) = 22.9$，所以$N = 23$。气隙：$g = 4\pi\times10^{-7}\times23^2\times1.6\times10^{-4}/10^{-4} = 1.06\,\mathrm{mm}$（实际上要稍大一些，因为气隙周围的边缘磁通增大了有效面积；对于各个磁柱都有气隙的E型铁心，两条磁路中各分一半，或者把整个气隙都开在中柱上）。

导线：$A_w = 10.02/5 = 2.0\,\mathrm{mm^2}$；绕组占用$23\times2.0 = 46\,\mathrm{mm^2}$，可用面积为$0.4\times150 = 60\,\mathrm{mm^2}$。铜：长度$23\times0.066 = 1.52\,\mathrm{m}$，$100^\circ\mathrm{C}$下（$\rho = 2.25\times10^{-8}\,\Omega\,\mathrm m$）电阻为$2.25\times10^{-8}\times1.52/(2.0\times10^{-6}) = 17\,\mathrm{m\Omega}$，损耗为$10.02^2\times0.017 = 1.71\,\mathrm{W}$。

铁心：只有纹波改变磁通。$\Delta B = L\Delta i/(NA_c) = 10^{-4}\times2/(23\times1.6\times10^{-4}) = 0.054\,\mathrm{T}$（峰峰值），即峰值$0.027\,\mathrm{T}$。损耗密度为$100\times(0.27)^{2.5} = 3.8\,\mathrm{mW/cm^3}$，铁心中共$38\,\mathrm{mW}$。这个电感是**铜损限制**的：直流电流决定磁通峰值，而只有小的纹波引起铁心损耗。（有效值为$0.58\,\mathrm{A}$的纹波造成的交流铜损也很小，尽管导线直径$1.6\,\mathrm{mm}$超过了$100\,\mathrm{kHz}$下趋肤深度的两倍。）
:::
:::

## 磁性元件中的损耗

### 铜损、趋肤效应与邻近效应

在直流下，绕组损耗为$I_{rms}^2R_{dc}$。在高频下，电流向每根导体的表面集中。

::: definition 趋肤深度 {#def-skin-depth}
在电阻率为$\rho$、磁导率为$\mu_0$的导体中，频率为$f$的正弦电流近似地局限在厚度为

$$
\delta = \sqrt{\frac{\rho}{\pi f\mu_0}}
$$

的表面层内，这一厚度称为**趋肤深度**。对$100^\circ\mathrm{C}$的铜（$\rho = 2.3\times10^{-8}\,\Omega\,\mathrm m$），在$100\,\mathrm{kHz}$下$\delta = 0.24\,\mathrm{mm}$，在$500\,\mathrm{kHz}$下为$0.11\,\mathrm{mm}$。
:::

趋肤深度由导体内部场的扩散方程得出（[[electromagnetics/plane-waves]]）。比$2\delta$粗得多的圆导线，其交流电流在厚约$\delta$的环形区域内流动，所以其交流电阻远高于直流电阻。更糟的是**邻近效应**：在多层绕组中，下面各层的磁场在每一层中感应出涡流，由厚度远大于$\delta$的$m$层构成的绕组，其交流电阻大致按$m^2$增长（道威尔的分析）。补救办法是使用比约一个趋肤深度更细的导体——**利兹线**，它由许多根相互绝缘的细股绞合而成，使每股均等地占据每个位置；厚度接近$\delta$的铜箔——以及在变压器中**交错绕制**一次和二次绕组的各层，这降低了它们之间的磁场，从而减小了$m$。

### 铁心损耗

受交变磁通驱动的铁氧体铁心因磁滞和材料中的涡流而损失能量。制造商用正弦激励来表征损耗，设计者则用一个经验公式拟合数据。

::: definition 斯坦梅茨方程 {#def-steinmetz}
在峰值为$\hat B$、频率为$f$的正弦磁通下，磁性材料的铁心损耗密度近似为

$$
P_v = kf^{\alpha}\hat B^{\beta},
$$ {#eq-steinmetz}

其中$k$、$\alpha$和$\beta$是在有限的频率和磁通密度范围内对测量结果拟合得到的；对功率铁氧体，通常$\alpha \approx 1.2$–$1.6$，$\beta \approx 2.3$–$2.8$。损耗还与温度有关，功率铁氧体的损耗通常在$80$–$100^\circ\mathrm{C}$附近最小。
:::

变换器中的非正弦波形（矩形电压、三角形磁通）的损耗，与同峰值的正弦波相比会略多或略少，这取决于磁通的变化率；**改进的广义斯坦梅茨方程**（iGSE）考虑了这一点。作初步设计时，用峰值磁通密度代入[[#eq-steinmetz]]就足够了。

::: theorem 使变压器损耗最小的磁通密度 {#thm-optimum-flux}
对铁心、窗口和频率固定的变压器，设铁心损耗为$P_{fe} = k_{fe}\hat B^\beta$，并假设无论匝数多少绕组都填满窗口。则铜损按$P_{cu} = k_{cu}/\hat B^2$变化，总损耗在

$$
P_{fe} = \frac{2}{\beta}P_{cu}
$$ {#eq-optimum-flux}

时最小。
:::

::: proof
由法拉第电磁感应定律，峰值磁通密度与匝数成反比：对每半周施加的伏秒$\lambda$，$\hat B = \lambda/(2NA_c)$。窗口填满时，每匝的导线截面积为$K_uW_a/N$（按固定比例在各绕组之间分配），所以绕组电阻正比于$N\cdot N = N^2$（长度乘以面积的倒数），给定电流下的铜损正比于$N^2 \propto 1/\hat B^2$。于是$P = k_{fe}\hat B^\beta + k_{cu}\hat B^{-2}$，$\dd P/\dd\hat B = \beta k_{fe}\hat B^{\beta - 1} - 2k_{cu}\hat B^{-3} = 0$给出$\beta P_{fe} = 2P_{cu}$。二阶导数为正，所以这是极小值。取$\beta \approx 2.5$，最优点处的铁心损耗约为铜损的$80\,\%$：两者近乎相等。
:::

::: widget plot
f: x^b; 1/x^2; x^b + 1/x^2
x: 0.4, 1.8
y: 0, 6
sliders: b=2.6:0:3:0.05
labels: P_{fe}; P_{cu}; P_{total}
caption: 变压器的铁心损耗、铜损和总损耗随峰值磁通密度的变化（归一化使两种损耗在$1$处相等），滑块为斯坦梅茨指数$\beta$。匝数减少会提高磁通密度——于是铁心损耗按$\hat B^\beta$急剧上升——但铜损按$1/\hat B^2$下降。最小值位于交点稍偏左处，在那里$P_{fe} = (2/\beta)P_{cu}$，而且很平坦：磁通在最优值$\pm20\,\%$以内的设计只多损耗百分之几。在高频下，最优磁通远低于饱和值，这就是高频变压器受损耗限制而不是受饱和限制的原因。
:::

::: example 全桥变压器的损耗 {#ex-xfmr-loss}
[[power-electronics/isolated-converters#ex-full-bridge]]中的变压器在$A_c = 2.4\,\mathrm{cm^2}$、有效体积$20\,\mathrm{cm^3}$的铁心上绕有$N_p = 24$匝，以$100\,\mathrm{kHz}$从$400\,\mathrm{V}$在$D = 0.735$下运行。该铁氧体在$100\,\mathrm{kHz}$、$0.1\,\mathrm{T}$时损耗为$80\,\mathrm{mW/cm^3}$，$\beta = 2.6$。估算铁心损耗，以及使这一设计达到最优的铜损。若实测铜损为$1.5\,\mathrm{W}$，设计者应该增加还是减少匝数？
::: solution
由[[power-electronics/isolated-converters#prop-full-bridge]]，$\hat B = V_gDT_s/(4N_pA_c) = 400\times0.735\times10^{-5}/(4\times24\times2.4\times10^{-4}) = 0.128\,\mathrm{T}$。损耗密度为$80\times(1.276)^{2.6} = 151\,\mathrm{mW/cm^3}$，所以$P_{fe} = 0.151\times20 = 3.0\,\mathrm{W}$。

由[[#eq-optimum-flux]]，若$P_{cu} = (\beta/2)P_{fe} = 1.3\times3.0 = 3.9\,\mathrm{W}$，设计就是最优的。实测$1.5\,\mathrm{W}$意味着铜没有被充分利用，而铁心被过度驱动：增加匝数会使$\hat B$和铁心损耗急剧下降，同时使铜损按$N^2$上升。取$N_p = 28$（保持匝比，所以$N_s$也增加），磁通降到$0.109\,\mathrm{T}$，铁心损耗降到$3.0\times(24/28)^{2.6} = 2.0\,\mathrm{W}$，铜损升到$1.5\times(28/24)^2 = 2.0\,\mathrm{W}$：总损耗从$4.5\,\mathrm{W}$降到$4.0\,\mathrm{W}$。（磁通仍远低于饱和值；收益在于损耗，而不在于安全裕量。）
:::
:::

::: warning 饱和由最坏的暂态决定，而不是由稳态决定
稳态峰值电流并不是电感会遇到的最大电流。在启动时、负载阶跃期间或限流动作时，电感电流可能远远超过$I_{pk}$，而铁氧体的饱和磁通密度从$25^\circ\mathrm{C}$到$100^\circ\mathrm{C}$会下降约五分之一。饱和的铁氧体电感会突然失去几乎全部电感量，电流随即以$V/L_{sat}$上升——除非逐周期限流及时将其截住，否则开关会在几微秒内损坏。应按最高温度下的限流设定值来确定$B_{max}$，或者使用铁粉芯，其分布式气隙使它逐渐饱和。
:::

## 热设计

每一瓦损耗都必须以热的形式离开器件。在稳态下，热通路上每一段的温升与流过它的热流成正比，正如电压降与电流成正比一样——因此热通路被建模为电阻网络。

::: definition 热阻 {#def-thermal-resistance}
热通路上两点之间的**热阻**为$R_\theta = \Delta T/P$，即两点之间每瓦热流对应的温差，单位为$\mathrm{K/W}$。对于装在散热器上的功率器件，通路为结 → 壳（$R_{\theta jc}$，取自数据手册）→ 散热器（$R_{\theta cs}$，由导热界面材料决定）→ 环境（$R_{\theta sa}$，由散热器和气流决定）。在稳态下

$$
T_j = T_a + P\left(R_{\theta jc} + R_{\theta cs} + R_{\theta sa}\right).
$$ {#eq-thermal-chain}
:::

这一类比是精确的：温度 ↔ 电压，热流 ↔ 电流，热阻 ↔ 电阻，热容 ↔ 接到环境参考点的电容。同一散热器上的多个器件把各自的损耗注入一个公共节点；散热器的温度为$T_s = T_a + R_{\theta sa}\sum P_k$，每个结比它高$P_k(R_{\theta jc} + R_{\theta cs})$。传导冷却的设计还要加上印制电路板及其铜层的热阻，对于表面贴装器件，这部分热阻占主导。

::: example 选择散热器 {#ex-heat-sink}
一只TO-220封装的MOSFET耗散$6\,\mathrm{W}$。其数据手册给出$R_{\theta jc} = 1.0\,\mathrm{K/W}$，$T_{j,max} = 150^\circ\mathrm{C}$；设计规则是在机箱内最高环境温度$45^\circ\mathrm{C}$下保持$T_j \le 110^\circ\mathrm{C}$。硅胶绝缘垫给出$R_{\theta cs} = 0.5\,\mathrm{K/W}$。需要多大热阻的散热器？若不加散热器，已知裸封装的$R_{\theta ja} = 62\,\mathrm{K/W}$，结温会达到多少？
::: solution
允许的总热阻为$(110 - 45)/6 = 10.8\,\mathrm{K/W}$，所以$R_{\theta sa} \le 10.8 - 1.0 - 0.5 = 9.3\,\mathrm{K/W}$——一个自然对流下的中等尺寸铝型材散热器即可。散热器温度为$45 + 6\times9.3 = 101^\circ\mathrm{C}$，管壳为$104^\circ\mathrm{C}$，结为$110^\circ\mathrm{C}$。

不加散热器时，结温将升高$6\times62 = 372\,\mathrm{K}$——这是不可能的；器件早就损坏了。裸露的TO-220只能耗散约$(110 - 45)/62 \approx 1\,\mathrm{W}$。还要注意，$110^\circ\mathrm{C}$下的$R_{DS(on)}$约为其$25^\circ\mathrm{C}$值的$1.6$倍，所以那$6\,\mathrm{W}$必须是用高温电阻计算出来的（[[power-electronics/power-switches]]）。
:::
:::

::: quiz
两只MOSFET，各耗散$5\,\mathrm{W}$，$R_{\theta jc} + R_{\theta cs} = 1.5\,\mathrm{K/W}$，共用一个$R_{\theta sa} = 4\,\mathrm{K/W}$的散热器，环境温度为$40^\circ\mathrm C$。每个结的温度是多少？
- [ ] $67.5^\circ\mathrm C$
- [x] $87.5^\circ\mathrm C$
- [ ] $95^\circ\mathrm C$
- [ ] $107.5^\circ\mathrm C$
::: solution
两份损耗都流过散热器：$T_s = 40 + 4\times(5 + 5) = 80^\circ\mathrm C$。每个结比它高$5\times1.5 = 7.5\,\mathrm K$：$87.5^\circ\mathrm C$。把每个器件当作独占散热器来计算（$40 + 5\times5.5 = 67.5^\circ\mathrm C$），是一个常见而危险的错误。
:::
:::

### 电热反馈与热失控

器件的损耗取决于其温度，而其温度又取决于其损耗。对MOSFET，$R_{DS(on)}(T) \approx R_{25}[1 + a(T - 25^\circ\mathrm{C})]$，其中$a \approx 0.005$–$0.008\,\mathrm{K^{-1}}$。

::: proposition 热失控 {#prop-runaway}
设器件的损耗为$P(T_j)$，到温度为$T_a$的环境的热阻为$R_\theta$。稳定工作点是$T_j = T_a + R_\theta P(T_j)$的解，若

$$
R_\theta\,\frac{\dd P}{\dd T_j} < 1 ,
$$

则它是稳定的。对$P = I_{rms}^2R_{25}[1 + a(T_j - 25)]$的MOSFET，工作点为

$$
T_j = \frac{T_a + R_\theta I_{rms}^2R_{25}(1 - 25a)}{1 - R_\theta I_{rms}^2R_{25}a} ,
$$

它仅在$R_\theta I_{rms}^2R_{25}a < 1$时存在；否则温度失控。
:::

::: proof
设热容为$C_\theta$，结温服从$C_\theta\,\dd T_j/\dd t = P(T_j) - (T_j - T_a)/R_\theta$。在平衡点$T^\ast$附近线性化，扰动$\tilde T$服从$C_\theta\,\dd\tilde T/\dd t = [P'(T^\ast) - 1/R_\theta]\tilde T$，它衰减当且仅当$P'(T^\ast) < 1/R_\theta$。对线性损耗模型，把$P$代入$T_j = T_a + R_\theta P$并解这个线性方程即得公式；由于$P$对$T_j$是线性的，斜率条件$R_\theta I_{rms}^2R_{25}a < 1$对每个温度都相同，当它不成立时，发热线比散热线更陡，在物理上有意义的温度处没有交点。
:::

::: widget plot
f: u^2*0.01*(1 + 0.007*(x - 25)); (x - 40)/r
x: 25, 200
y: 0, 12
sliders: u=20:1:35:0.5; r=5:1:40:0.5
labels: P(T_j)\ \text{产生（W）}; (T_j - T_a)/R_\theta\ \text{排出（W）}
caption: $R_{25} = 10\,\mathrm{m\Omega}$、温度系数为$0.7\,\%/\mathrm K$、流过有效值电流$u$（安培）的MOSFET所产生的热量，以及经热阻$r$（K/W）向$40^\circ\mathrm C$环境排出的热量，随结温的变化。工作点位于两条线的交点。增大$r$（更小的散热器）或$u$：交点越来越快地右移，一旦发热线比散热线更陡，交点就消失了——热失控。实际器件在两线不再相交之前就会损坏，因为交点会先越过$150^\circ\mathrm C$。
:::

::: example 电热工作点 {#ex-runaway}
一只$R_{25} = 10\,\mathrm{m\Omega}$、$a = 0.007\,\mathrm{K^{-1}}$的MOSFET流过有效值$20\,\mathrm{A}$的电流，经$R_\theta = 5\,\mathrm{K/W}$散热到$40^\circ\mathrm C$的环境。求结温和损耗，以及发生热失控的热阻。
::: solution
在$25^\circ\mathrm{C}$下$I_{rms}^2R_{25} = 400\times0.01 = 4\,\mathrm{W}$，$R_\theta I_{rms}^2R_{25}a = 5\times4\times0.007 = 0.14$。由[[#prop-runaway]]，$T_j = [40 + 5\times4\times(1 - 0.175)]/(1 - 0.14) = (40 + 16.5)/0.86 = 65.7^\circ\mathrm{C}$，$P = 4[1 + 0.007\times40.7] = 5.14\,\mathrm{W}$。（忽略温度依赖性会预测出$60^\circ\mathrm{C}$。）热失控要求$R_\theta \ge 1/(4\times0.007) = 35.7\,\mathrm{K/W}$；但远在此之前，在$R_\theta \approx 15\,\mathrm{K/W}$时，结温就已经越过$150^\circ\mathrm{C}$了。
:::
:::

### 暂态与可靠性

对于短脉冲，结的热容很重要，数据手册给出**瞬态热阻抗**$Z_{\theta jc}(t)$，即持续时间为$t$的功率阶跃之后每瓦的温升；它从微秒级脉冲时的几乎为零上升到长脉冲时的$R_{\theta jc}$，常用RC节组成的梯形网络（Foster或Cauer网络）表示。变换器的开关损耗以$f_s$的频率成脉冲到来，远快于任何热时间常数，所以只有其平均值才重要；但低输出频率下的电动机传动和脉冲负载，会在每个基波周期中使结加热和冷却。**热循环**——反复的温度摆动$\Delta T_j$——使键合线和焊料层疲劳，失效前的循环次数随$\Delta T_j$急剧下降（在用于IGBT模块的经验性科芬-曼森（Coffin–Manson）拟合中，大致按$\Delta T_j^{-5}$）。因此热设计的目标不仅是安全的最高温度，还有小的温度摆动。

::: application 电动汽车牵引逆变器的冷却
一台效率为$98.5\,\%$的$800\,\mathrm{V}$、$250\,\mathrm{kW}$碳化硅牵引逆变器，仍必须从总面积只有几平方厘米的半导体芯片中排出将近$4\,\mathrm{kW}$的热量。它使用液冷针翅基板，直接焊接或烧结在功率模块的衬底上，水-乙二醇回路的温度最高$65^\circ\mathrm{C}$，与电动机和电池共用；每个开关位置的结到冷却液热阻约为$0.1$–$0.2\,\mathrm{K/W}$。烧结银芯片粘接和铜键合夹片取代了焊料和铝线，以经受城市驾驶中的热循环。决定逆变器质量和体积的，更多是它的冷却系统和直流母线电容，而不是它的半导体。
:::

::: history
斯坦梅茨（Charles Proteus Steinmetz）于1892年根据在工频下对铁的测量，发表了他关于磁滞损耗的经验公式$\propto\hat B^{1.6}$；带频率指数的广义形式是它的现代后裔。适用于高频功率磁性元件的铁氧体，是20世纪40年代由荷兰飞利浦公司的斯诺克（J. L. Snoek）及其同事开发的，它们使高频开关模式变压器成为现实。道威尔（P. L. Dowell）1966年关于变压器绕组中涡流的论文给出了逐层分析邻近损耗的方法，至今仍在使用。利兹线的名称来自德语**Litzendraht**，意为“绞合线”。
:::

## 后续内容

[[power-electronics/dc-dc-converters]]、[[power-electronics/isolated-converters]]和[[power-electronics/inverters]]中的每个变换器，都需要本章的磁性元件设计和热设计才能制造出来；[[power-electronics/power-electronics-applications]]中的应用常常由功率密度决定，而功率密度更多取决于磁性元件和冷却，而不是半导体。变压器和电感模型与[[electric-machines/transformers]]中的电机理论相联系，热网络类比则与[[circuits-1]]中的电路分析相联系。

::: summary
- 带气隙的铁心有$L \approx \mu_0N^2A_c/g$：气隙确定了电感量，并储存几乎全部能量$\frac{B^2}{2\mu_0}A_cg$。
- 电感必须满足电感量、饱和（$B_{pk} = LI_{pk}/(NA_c) < B_{max}$）、窗口填充和电流密度约束；它们合起来要求$A_p = W_aA_c \ge LI_{pk}I_{rms}/(B_{max}JK_u)$。
- 在高频下，铜损因趋肤效应（$\delta = \sqrt{\rho/(\pi f\mu_0)}$，$100\,\mathrm{kHz}$下为$0.24\,\mathrm{mm}$）和邻近效应而上升；利兹线、铜箔和交错绕制可以减小它。
- 铁心损耗服从斯坦梅茨方程$P_v = kf^\alpha\hat B^\beta$；当$P_{fe} = (2/\beta)P_{cu}$即两种损耗大致相等时，变压器的总损耗最小。
- 直流电感通常受铜损和饱和限制；高频变压器受铁心损耗限制。
- 热阻串联相加：$T_j = T_a + P(R_{\theta jc} + R_{\theta cs} + R_{\theta sa})$；随温度变化的损耗会使工作点移动，并在$R_\theta\,\dd P/\dd T \ge 1$时发生失控。
:::

## 习题

::: exercise 带气隙铁心的电感 {level=1 check="4*pi*1e-7*900*1e-4/5e-4"}
一个$30$匝的绕组绕在$A_c = 1\,\mathrm{cm^2}$、气隙为$0.5\,\mathrm{mm}$的铁氧体铁心上。忽略铁心磁阻和边缘效应，求以亨为单位的电感。
::: solution
$L = \mu_0N^2A_c/g = 4\pi\times10^{-7}\times900\times10^{-4}/(5\times10^{-4}) = 226\,\mathrm{\mu H}$。
:::
:::

::: exercise 500 kHz下的趋肤深度 {level=1 check="sqrt(1.72e-8/(pi*5e5*4*pi*1e-7))"}
求$20^\circ\mathrm{C}$的铜（$\rho = 1.72\times10^{-8}\,\Omega\,\mathrm m$）在$500\,\mathrm{kHz}$下的趋肤深度（单位为米）。在这一频率下，你会为利兹线选择多大的单股直径？
::: solution
$\delta = \sqrt{1.72\times10^{-8}/(\pi\times5\times10^5\times4\pi\times10^{-7})} = 93\,\mathrm{\mu m}$。通常选用直径约$0.05$–$0.1\,\mathrm{mm}$（约AWG 40–44）的单股，远小于$2\delta$，使多股线束中的邻近效应保持很小。
:::
:::

::: exercise 对散热器的要求 {level=1 check="(125-40)/20 - 0.8 - 0.2"}
一只IGBT耗散$20\,\mathrm{W}$，$R_{\theta jc} = 0.8\,\mathrm{K/W}$，$R_{\theta cs} = 0.2\,\mathrm{K/W}$。求在$40^\circ\mathrm{C}$环境中使结温保持在$125^\circ\mathrm{C}$的最大散热器热阻（单位为K/W）。
::: solution
$R_{\theta sa} \le (125 - 40)/20 - 0.8 - 0.2 = 4.25 - 1.0 = 3.25\,\mathrm{K/W}$。
:::
:::

::: exercise 正激变换器的匝数 {level=2 check="48*0.45*5e-6/(0.2*0.5e-4)"}
一个$48\,\mathrm{V}$的正激变换器在$200\,\mathrm{kHz}$下运行，占空比最大为$D = 0.45$，铁心$A_c = 0.5\,\mathrm{cm^2}$。要使磁通摆幅$\Delta B \le 0.2\,\mathrm{T}$，一次绕组最少需要多少匝（取整之前的实数）？
::: solution
$N_p \ge V_gDT_s/(\Delta BA_c) = 48\times0.45\times5\times10^{-6}/(0.2\times0.5\times10^{-4}) = 10.8$；用$11$匝。这里磁通从零摆到$\Delta B$（单极性），所以峰值为$0.2\,\mathrm{T}$。
:::
:::

::: exercise 磁通减半 {level=2 check="2^2.6"}
一个变压器的铁心损耗服从$P_v \propto\hat B^{2.6}$。若匝数加倍（使$\hat B$减半），铁心损耗下降为几分之一？若窗口保持填满，铜损上升多少倍？
::: solution
铁心损耗下降为原来的$1/2^{2.6} = 1/6.06$；铜损上升为$2^2 = 4$倍（每匝长度为两倍，面积为一半）。这样做是否有利，取决于设计相对于[[#eq-optimum-flux]]所处的位置。
:::
:::

::: exercise 气隙中的能量 {level=2 check="0.5*100e-6*11^2"}
对[[#ex-inductor]]中的电感，分别由$\frac12LI_{pk}^2$和$\frac{B_{pk}^2}{2\mu_0}A_cg$计算以焦耳为单位的峰值储能，并解释它们为什么一致。
::: solution
$\frac12LI_{pk}^2 = 0.5\times10^{-4}\times121 = 6.05\,\mathrm{mJ}$。由$B_{pk} = LI_{pk}/(NA_c) = 0.299\,\mathrm{T}$和$A_cg = 1.6\times10^{-4}\times1.064\times10^{-3} = 1.70\times10^{-7}\,\mathrm{m^3}$：$\frac{0.299^2}{2\times4\pi\times10^{-7}}\times1.70\times10^{-7} = 6.05\,\mathrm{mJ}$。它们一致，因为气隙是由忽略铁心磁阻的$L = \mu_0N^2A_c/g$计算出来的，而这恰好就是全部能量都在气隙中的假设（[[#thm-gap-energy]]）。
:::
:::

::: exercise 一个功率脉冲 {level=2 check="100*0.5*(1 - exp(-0.2))"}
一个器件的结到壳热阻抗被建模为单个RC节，$R = 0.5\,\mathrm{K/W}$，$\tau = 50\,\mathrm{ms}$，它耗散一个持续$10\,\mathrm{ms}$的$100\,\mathrm{W}$脉冲。求脉冲结束时以开尔文为单位的结温升，并与稳态温升相比较。
::: solution
$\Delta T = PR(1 - e^{-t/\tau}) = 100\times0.5\times(1 - e^{-0.2}) = 9.06\,\mathrm{K}$，而稳态为$50\,\mathrm{K}$：结的热容吸收了短脉冲的大部分能量。这就是器件能承受远高于其连续额定值的浪涌电流的原因。
:::
:::

::: exercise 最优磁通密度 {level=3}
对$P_{fe} = k_{fe}\hat B^\beta$、$P_{cu} = k_{cu}\hat B^{-2}$的变压器，(a) 用$k_{fe}$、$k_{cu}$和$\beta$表示最优的$\hat B$；(b) 把最小总损耗表示为最优点处$P_{cu}$的倍数；(c) 设$\beta = 2.6$，两种损耗在$\hat B_1$处相等，求最优值是$\hat B_1$的几分之几。
::: solution
(a) $\beta k_{fe}\hat B^{\beta - 1} = 2k_{cu}\hat B^{-3}$，所以$\hat B_{opt} = (2k_{cu}/(\beta k_{fe}))^{1/(\beta + 2)}$。(b) 在最优点$P_{fe} = (2/\beta)P_{cu}$，所以$P_{tot} = P_{cu}(1 + 2/\beta)$。(c) 在$\hat B_1$处损耗相等意味着$k_{fe}\hat B_1^\beta = k_{cu}\hat B_1^{-2}$，所以$k_{cu}/k_{fe} = \hat B_1^{\beta + 2}$，$\hat B_{opt}/\hat B_1 = (2/\beta)^{1/(\beta + 2)} = (0.769)^{0.217} = 0.945$：最优点位于交点以下约$5\,\%$处，正如图中所示。
:::
:::

::: exercise 设计降压变换器的电感 {level=3}
为[[power-electronics/dc-dc-converters#ex-buck-design]]中的降压变换器（$3.3\,\mathrm{\mu H}$，$I_{out} = 5\,\mathrm{A}$，$\Delta i_L = 1.45\,\mathrm{A}$，$500\,\mathrm{kHz}$）设计一个电感，并考虑铁心在$8\,\mathrm{A}$的限流值下不得饱和。取$B_{max} = 0.3\,\mathrm{T}$，$J = 6\,\mathrm{A/mm^2}$，$K_u = 0.35$。(a) 求所需的面积乘积。(b) 对$A_c = 0.2\,\mathrm{cm^2}$、$W_a = 0.15\,\mathrm{cm^2}$的小铁心，求匝数、气隙和导线截面积，并检查窗口。(c) 评论$500\,\mathrm{kHz}$下的绕组。
::: solution
(a) 按限流值确定饱和：$A_p \ge LI_{lim}I_{rms}/(B_{max}JK_u)$，其中$I_{rms} = \sqrt{25 + 1.45^2/12} = 5.02\,\mathrm{A}$：$3.3\times10^{-6}\times8\times5.02/(0.3\times6\times10^6\times0.35) = 2.1\times10^{-10}\,\mathrm{m^4} = 0.021\,\mathrm{cm^4}$。(b) 该铁心提供$0.03\,\mathrm{cm^4}$。$N = LI_{lim}/(B_{max}A_c) = 3.3\times10^{-6}\times8/(0.3\times2\times10^{-5}) = 4.4$，所以取$5$匝；$g = \mu_0\times25\times2\times10^{-5}/(3.3\times10^{-6}) = 0.19\,\mathrm{mm}$；$A_w = 5.02/6 = 0.84\,\mathrm{mm^2}$；绕组需要$4.2\,\mathrm{mm^2}$，可用面积为$0.35\times15 = 5.25\,\mathrm{mm^2}$——放得下。(c) $500\,\mathrm{kHz}$下的趋肤深度约为$0.1\,\mathrm{mm}$，所以一根$0.84\,\mathrm{mm^2}$（直径$1.03\,\mathrm{mm}$）的圆导线对纹波而言交流电阻会很高；但只有$5$匝，用单层铜箔或扁线绕制，且纹波有效值只有$0.42\,\mathrm{A}$，交流损耗并不大。这类商用电感采用扁线单层绕组或模压铁粉芯结构。
:::
:::
