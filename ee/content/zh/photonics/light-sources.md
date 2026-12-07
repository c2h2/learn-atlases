光纤链路的发射机必须把电比特流变成光：几毫瓦的功率，波长受到精确控制，每秒开关数十亿次，而器件只值几美元并能运行几十年。有两种半导体器件能做到这一点。**发光二极管**通过电子和空穴的自发复合产生非相干光；它便宜、耐用、速度慢，光谱很宽。**半导体激光器**在光学谐振腔中利用受激辐射；它产生窄而强的相干光束，可以在数十吉赫兹下调制。用同样材料制成的激光器还用于读取光盘、打印文件、泵浦光纤放大器、切割金属，以及在激光雷达中测距。

[[semiconductor-devices/diodes-photonic-devices]]介绍了直接带隙半导体中的辐射复合、LED的效率链$\eta_{\text{ext}} = \eta_{\text{inj}}\eta_{\text{rad}}\eta_{\text{extr}}$以及限制光提取的逃逸锥。本章从更深一层开始，即光与物质交换能量的三种基本过程，并由它们推导出LED的光谱和速度、光增益的条件、激光器的阈值和输出，以及由速率方程得到的调制响应。

## 吸收、自发辐射与受激辐射 {#sec-einstein}

考虑具有下能级1和上能级2的原子（或固体中的电子态），能级间隔为$h\nu_0 = E_2 - E_1$，单位体积中的粒子数分别为$N_1$和$N_2$，它们沐浴在辐射之中，该辐射在$\nu_0$附近单位频率的能量密度为$\rho(\nu)$。有三种过程改变粒子数。

::: definition 爱因斯坦系数 {#def-einstein}
- **吸收**：一个光子被吸收，一个原子从1跃迁到2，单位体积中的速率为$B_{12}\rho(\nu_0)N_1$。
- **自发辐射**：处于2的原子跃迁到1，并以随机的方向和随机的相位发射一个光子，速率为$A_{21}N_2$。**自发辐射寿命**为$\tau_{sp} = 1/A_{21}$。
- **受激辐射**：一个光子经过处于2的原子，使它跃迁到1并发射第二个与第一个**完全相同**的光子——频率、方向、相位和偏振都相同——速率为$B_{21}\rho(\nu_0)N_2$。

$A_{21}$、$B_{12}$和$B_{21}$是**爱因斯坦系数**；它们是跃迁的性质，而不是辐射的性质。
:::

受激辐射是激光器的关键：它复制光子，所以穿过一群受激原子的波会相干地增长。爱因斯坦是通过追问热平衡需要什么而发现它的。

::: theorem 爱因斯坦关系 {#thm-einstein}
对于折射率为$n$的媒质中的非简并能级，

$$
B_{12} = B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi hn^3\nu^3}{c^3} .
$$ {#eq-einstein}

在温度为$T$的热平衡中，受激辐射速率与自发辐射速率之比为$B_{21}\rho/A_{21} = 1/(e^{h\nu/k_BT} - 1)$。
:::

::: proof
在平衡时向上和向下的跃迁相互平衡：$B_{12}\rho N_1 = A_{21}N_2 + B_{21}\rho N_2$，而粒子数服从玻尔兹曼分布，$N_2/N_1 = e^{-h\nu/k_BT}$。解出$\rho$，

$$
\rho(\nu) = \frac{A_{21}/B_{21}}{(B_{12}/B_{21})e^{h\nu/k_BT} - 1} .
$$

这必须在每个温度下都与折射率为$n$的媒质中黑体辐射的普朗克定律$\rho(\nu) = (8\pi hn^3\nu^3/c^3)/(e^{h\nu/k_BT} - 1)$一致。分母相符要求$B_{12} = B_{21}$，分子相符给出第二个关系。于是$B_{21}\rho/A_{21} = 1/(e^{h\nu/k_BT} - 1)$。
:::

在室温和$1550\,\mathrm{nm}$（$h\nu = 0.80\,\mathrm{eV}$，$k_BT = 0.0259\,\mathrm{eV}$）下，该比值为$e^{-31} = 3.6\times10^{-14}$：在热光中，受激辐射完全可以忽略；在处于平衡的媒质中，由于$N_1 > N_2$，吸收总是胜过受激辐射。只有当粒子数**反转**，即$N_2 > N_1$时，光束才会增长，这需要注入能量进行泵浦。受激辐射减去吸收的净速率为$B_{21}\rho(N_2 - N_1)$，由于它由光束本身驱动，光束强度按$e^{gz}$增长，**增益系数**$g \propto N_2 - N_1$。

关系$A_{21} \propto \nu^3B_{21}$也解释了为什么在较短波长下激光器更难制造：浪费反转粒子数的自发辐射随频率的立方增长。

## 半导体中的增益 {#sec-gain}

在半导体中，“能级”是能带。能量为$h\nu$的光子把导带中的一个态与价带中具有相同波矢的一个态联系起来（在直接带隙材料中），这些态的占据由费米-狄拉克函数描述。在正向偏置下，电子和空穴彼此不处于平衡，每个能带有自己的**准费米能级**，电子为$F_n$，空穴为$F_p$（[[semiconductor-devices/carrier-statistics]]）。

::: theorem 光增益的条件（伯纳德-杜拉福格条件） {#thm-bd}
半导体放大光子能量为$h\nu$的光，当且仅当

$$
E_g < h\nu < F_n - F_p .
$$ {#eq-bd}

因此增益要求准费米能级之差超过禁带宽度。
:::

::: proof
设一个光子把能量为$E_2$的导带态与价带态$E_1 = E_2 - h\nu$联系起来。受激辐射需要上态被占据、下态为空；吸收需要相反的情况。占据概率为$f_c(E_2) = 1/(1 + e^{(E_2 - F_n)/k_BT})$和$f_v(E_1) = 1/(1 + e^{(E_1 - F_p)/k_BT})$，净发射速率正比于

$$
f_c(1 - f_v) - f_v(1 - f_c) = f_c - f_v ,
$$

而$f_c > f_v$当且仅当$E_2 - F_n < E_1 - F_p$，即$h\nu = E_2 - E_1 < F_n - F_p$。$h\nu < E_g$的光子找不到成对的态，既不被吸收也不被放大。
:::

在低注入下$F_n - F_p < E_g$，材料在高于带隙的所有光子能量处都吸收。随着载流子浓度$N$增大，准费米能级之差增大；在**透明载流子浓度**$N_{tr}$处，材料在带边既不吸收也不放大，超过它就有一个光子能量带具有正增益。在增益峰附近，增益大致随载流子浓度线性增长，

$$
g(N) \approx a(N - N_{tr}) ,
$$ {#eq-gain-linear}

对体InGaAsP，**微分增益**$a$的量级为$2$–$5\times10^{-16}\,\mathrm{cm^2}$，$N_{tr} \approx 1$–$2\times10^{18}\,\mathrm{cm^{-3}}$。几纳米厚的量子阱有源层具有台阶状的态密度，它给出更大的微分增益和更低的透明电流；应变量子阱使它们进一步改善。几乎所有现代激光器都使用量子阱。

::: quiz
一个GaAs层（$E_g = 1.42\,\mathrm{eV}$）被泵浦到$F_n - F_p = 1.45\,\mathrm{eV}$。它放大哪些光？
- [ ] 所有短于$873\,\mathrm{nm}$的波长
- [x] 只有约在$855$与$873\,\mathrm{nm}$之间的波长
- [ ] 只有恰好$873\,\mathrm{nm}$的光
- [ ] 长于$873\,\mathrm{nm}$的不被吸收的波长
::: solution
由[[#eq-bd]]，增益需要$1.42 < h\nu < 1.45\,\mathrm{eV}$，即$1.240/1.45 = 0.855\,\mathrm{\mu m} < \lambda_0 < 1.240/1.42 = 0.873\,\mathrm{\mu m}$。能量更高的光子仍被吸收；能量低于带隙的光子不受影响地通过。泵浦得更强会使增益带向较短波长展宽。
:::
:::

## 发光二极管 {#sec-led}

LED工作在透明点以下：注入的载流子自发复合，光子（如果能够的话）不经放大地逃逸出去。

### 光谱

::: theorem 自发辐射谱 {#thm-led-spectrum}
对于具有抛物线能带和非简并载流子的直接带隙半导体，自发辐射谱为

$$
R_{sp}(h\nu) \propto \sqrt{h\nu - E_g}\;e^{-(h\nu - E_g)/k_BT}, \quad h\nu > E_g .
$$ {#eq-led-spectrum}

它在$h\nu = E_g + \tfrac12k_BT$处取峰值，半高全宽为$1.8\,k_BT$，与材料无关。以波长计，$\Delta\lambda \approx 1.8\,k_BT\lambda_0^2/hc$。
:::

::: proof
能量为$h\nu$的光子来自一个具有相同波矢的电子-空穴对，其总动能为$h\nu - E_g$。单位光子能量中这种对的数目是**联合态密度**，对抛物线能带正比于$\sqrt{h\nu - E_g}$。对非简并载流子，上态被占据而下态为空的概率正比于玻尔兹曼因子$e^{-(h\nu - E_g)/k_BT}$。两者的乘积就是[[#eq-led-spectrum]]。令$x = (h\nu - E_g)/k_BT$，$\sqrt xe^{-x}$在$\tfrac{1}{2x} = 1$即$x = \tfrac12$处取最大值；数值求解$\sqrt xe^{-x} = \tfrac12\sqrt{1/2}\,e^{-1/2}$得$x = 0.0927$和$1.888$，宽度为$1.795$。对$\lambda_0 = hc/E$求微分，把能量上的宽度换算为$\Delta\lambda = \lambda_0^2\Delta E/hc$。
:::

::: widget plot
f: sqrt(max(x - g, 0)/(4.3085e-5*T))*exp(-(x - g)/(8.617e-5*T) + 0.5)
x: 1.35, 1.65
y: 0, 1.05
sliders: T=300:200:400:5; g=1.42:1.35:1.5:0.005
labels: R_{sp}(h\nu)/R_{\max}
caption: 直接带隙LED的自发辐射谱[[#eq-led-spectrum]]随光子能量（以电子伏特计）的变化，已按其峰值归一化，温度为$T$（以开尔文计），禁带宽度为$E_g$（滑块$g$；$1.42\,\mathrm{eV}$为GaAs）。光谱在带隙处陡然开始，并有一条很长的高能尾巴。提高$T$：光谱按比例展宽（$1.8\,k_BT$在$300\,\mathrm K$时为$47\,\mathrm{meV}$），其峰值离开带隙。在实际LED中，带隙本身也随温度收缩，在GaAs中约为$0.4\,\mathrm{meV/K}$，这使整个光谱移向较长的波长。
:::

室温下$1.8\,k_BT = 47\,\mathrm{meV}$的宽度在$850\,\mathrm{nm}$处对应$27\,\mathrm{nm}$，在$1550\,\mathrm{nm}$处对应$90\,\mathrm{nm}$；由于合金展宽和重掺杂，实际LED要宽一些。由此得到几十微米的相干长度（[[photonics/optical-waves#def-coherence]]），而[[photonics/optical-fibres]]中的色度色散把LED链路限制在几千米上几百Mb/s。

### 速度

LED的光输出跟随有源层中的载流子浓度，而载流子浓度以载流子寿命$\tau$响应电流：对厚度为$d$的有源层，$\dd N/\dd t = J/qd - N/\tau$。对角频率为$\omega$的电流小正弦调制，光调制为

$$
\frac{P(\omega)}{P(0)} = \frac{1}{1 + j\omega\tau} .
$$ {#eq-led-response}

光功率在$\omega\tau = \sqrt3$处降到其低频值的一半；但由于光电二极管的电输出功率正比于光调制的平方，更常用的**电3 dB带宽**位于$\omega\tau = 1$处，$f_{3\mathrm{dB}} = 1/2\pi\tau$。对于轻掺杂有源层典型的$\tau = 5\,\mathrm{ns}$，$f_{3\mathrm{dB}} = 32\,\mathrm{MHz}$。重掺杂或大注入以牺牲效率为代价把$\tau$缩短到约$1\,\mathrm{ns}$。激光器摆脱了这一限制，因为受激辐射比自发辐射快得多。

::: example LED发射机 {#ex-led}
一个用于光学传感链路的$850\,\mathrm{nm}$ GaAs LED以$50\,\mathrm{mA}$驱动，进入光纤的外量子效率为$2\,\%$。其载流子寿命为$4\,\mathrm{ns}$。求耦合进光纤的光功率、电3 dB带宽和谱宽。
::: solution
每个电子向光纤中产生$\eta_{\text{ext}}$个光子，所以$P = \eta_{\text{ext}}(h\nu/q)I$。由于$h\nu = 1.240/0.85 = 1.459\,\mathrm{eV}$，理想器件将发射$(h\nu/q)I = 1.459\,\mathrm V\times0.050\,\mathrm A = 72.9\,\mathrm{mW}$，所以

$$
P = 0.02\times72.9\,\mathrm{mW} = 1.46\,\mathrm{mW} \quad (1.6\,\mathrm{dBm}).
$$

带宽为$f_{3\mathrm{dB}} = 1/(2\pi\times4\,\mathrm{ns}) = 40\,\mathrm{MHz}$。谱宽为$\Delta\lambda \approx 1.8k_BT\lambda_0^2/hc = 0.0465\times0.85^2/1.240\,\mathrm{\mu m} = 27\,\mathrm{nm}$。耦合效率低是逃逸锥问题，光纤较小的接收角又使它更加严重。
:::
:::

## 激光振荡器 {#sec-laser}

激光器是带反馈的放大器：谐振腔中的增益介质。在半导体**法布里-珀罗激光器**中，谐振腔就是芯片本身，即一个几百微米长的波导，其解理端面反射$R = [(n - 1)/(n + 1)]^2 \approx 0.3$的光。有源层是平板波导或条形波导的芯层（[[photonics/dielectric-waveguides]]）；只有模式的一部分$\Gamma$——即**限制因子**——与增益区重叠。

### 阈值

在腔内往返一周的光被模式增益$\Gamma g$放大，被内部损耗$\alpha_i$（自由载流子吸收和散射）衰减，并有一部分经反射镜损失掉。当往返一周恰好重现原来的场时，振荡开始。

::: theorem 激光阈值与纵模 {#thm-threshold}
长度为$L$、反射镜反射率为$R_1$、$R_2$的法布里-珀罗激光器，当模式增益达到**阈值增益**

$$
\Gamma g_{th} = \alpha_i + \alpha_m, \qquad \alpha_m = \frac{1}{2L}\ln\frac{1}{R_1R_2}
$$ {#eq-threshold}

时，在满足相位条件$2\beta L = 2\pi q$的频率上振荡，其中$\alpha_m$是**镜面损耗**。这些**纵模**的间隔为

$$
\Delta\nu = \frac{c}{2N_gL}, \qquad \Delta\lambda = \frac{\lambda_0^2}{2N_gL} ,
$$ {#eq-mode-spacing}

其中$N_g$是波导模式的群折射率。
:::

::: proof
往返一周后，场振幅乘以$\sqrt{R_1R_2}\,e^{(\Gamma g - \alpha_i)L}e^{-j2\beta L}$（光强的指数为$(\Gamma g - \alpha_i)2L$，振幅取其一半）。稳定振荡要求这个因子等于$1$。其模给出$\sqrt{R_1R_2}e^{(\Gamma g - \alpha_i)L} = 1$，即$\Gamma g = \alpha_i + (1/2L)\ln(1/R_1R_2)$。其相位给出$2\beta L = 2\pi q$。相邻模式相差$\Delta\beta\,2L = 2\pi$；由$\Delta\beta = (\dd\beta/\dd\omega)\Delta\omega = (N_g/c)2\pi\Delta\nu$，得$\Delta\nu = c/2N_gL$，与[[photonics/optical-waves#thm-fp]]中的法布里-珀罗谐振器相同。
:::

在阈值以下，增益小于损耗，器件是一个（效率相当低的）LED。随着电流增大，增益上升，直到在最接近增益峰的模式上达到$g_{th}$。增益就停在那里：如果增益继续上升，光将无限增长，而它引起的受激辐射会消耗掉多余的载流子。在阈值以上，载流子浓度——从而增益——被**钳制**在其阈值，每个额外注入的电子都变成激射模式中的一个光子（内部损耗除外）。

::: example 1550 nm法布里-珀罗激光器 {#ex-fp-laser}
一个InGaAsP激光器的腔长为$L = 300\,\mathrm{\mu m}$，在有效折射率为$3.5$的波导上具有解理端面，内部损耗为$\alpha_i = 20\,\mathrm{cm^{-1}}$，限制因子为$\Gamma = 0.3$，群折射率为$3.7$。求在$1550\,\mathrm{nm}$处的镜面损耗、阈值材料增益和纵模间隔。
::: solution
$R = (2.5/4.5)^2 = 0.309$。于是

$$
\alpha_m = \frac{1}{2\times0.03\,\mathrm{cm}}\ln\frac{1}{0.309^2} = \frac{2.349}{0.06\,\mathrm{cm}} = 39.2\,\mathrm{cm^{-1}} .
$$

阈值材料增益为$g_{th} = (\alpha_i + \alpha_m)/\Gamma = 59.2/0.3 = 197\,\mathrm{cm^{-1}}$。模式间隔为$\Delta\lambda = (1.55\,\mathrm{\mu m})^2/(2\times3.7\times300\,\mathrm{\mu m}) = 1.08\,\mathrm{nm}$（$135\,\mathrm{GHz}$）。材料的增益谱有几十纳米宽，所以其峰值附近的若干模式具有几乎相同的增益，法布里-珀罗激光器通常同时在其中几个模式上振荡，光谱宽$1$–$3\,\mathrm{nm}$。这就是把这种激光器限制在短链路中的原因（[[photonics/optical-fibres#ex-disp-limit]]）。
:::
:::

### 速率方程

半导体激光器的动态特性由两个耦合方程描述，分别针对有源体积$V$中的载流子浓度$N$和激射模式中的光子密度$S$。

::: definition 激光速率方程 {#def-rate}

$$
\begin{aligned}
\frac{\dd N}{\dd t} &= \frac{\eta_iI}{qV} - \frac{N}{\tau_n} - v_gg(N)S, \\
\frac{\dd S}{\dd t} &= \Gamma v_gg(N)S - \frac{S}{\tau_p} + \Gamma\beta_{sp}\frac{N}{\tau_n} .
\end{aligned}
$$ {#eq-rate}

这里$\eta_i$是**内（注入）效率**，$\tau_n$是载流子寿命（受激复合以外的所有复合），$v_g = c/N_g$，$\tau_p = 1/[v_g(\alpha_i + \alpha_m)]$是腔内的**光子寿命**。小的**自发辐射因子**$\beta_{sp}$（约$10^{-5}$–$10^{-4}$）是进入激射模式的自发辐射所占的比例。经两个端面的输出功率为$P = h\nu\,v_g\alpha_m\,SV/\Gamma$。
:::

每一项都有直接的含义：载流子由电流注入，因自发复合和非辐射复合而损失，并被受激辐射消耗；光子由受激辐射产生（以$\Gamma$加权，因为$S$是在模式体积$V/\Gamma$上平均的），并因内部吸收和反射镜而损失。

::: theorem 阈值电流与输出功率 {#thm-li}
在稳态下，忽略$\beta_{sp}$，激光器的**阈值电流**为

$$
I_{th} = \frac{qVN_{th}}{\eta_i\tau_n}, \qquad N_{th} = N_{tr} + \frac{\alpha_i + \alpha_m}{\Gamma a} ,
$$ {#eq-ith}

在阈值以上，经两个端面的输出功率为

$$
P = \eta_d\frac{h\nu}{q}(I - I_{th}), \qquad \eta_d = \eta_i\frac{\alpha_m}{\alpha_i + \alpha_m} ,
$$ {#eq-li}

其中$\eta_d$是**微分量子效率**：阈值以上每增加一个电子所得到的输出光子数。
:::

::: proof
在$S \ne 0$和$\beta_{sp} = 0$时令$\dd S/\dd t = 0$，得$\Gamma v_gg(N) = 1/\tau_p$，即$\Gamma g(N) = \alpha_i + \alpha_m$：增益被钳制在阈值，由[[#eq-gain-linear]]，$N = N_{th}$。令$\dd N/\dd t = 0$，得$v_gg_{th}S = \eta_iI/qV - N_{th}/\tau_n$。在阈值处$S = 0$，所以$I_{th} = qVN_{th}/\eta_i\tau_n$。在阈值以上，

$$
S = \frac{\eta_i(I - I_{th})}{qVv_gg_{th}} = \frac{\Gamma\eta_i(I - I_{th})}{qVv_g(\alpha_i + \alpha_m)} .
$$

代入$P = h\nu v_g\alpha_mSV/\Gamma$得[[#eq-li]]：每个额外电子中有比例$\eta_i$到达有源层并变成一个光子（因为$N$被钳制），而这些光子中有比例$\alpha_m/(\alpha_i + \alpha_m)$经反射镜离开而不是被吸收。
:::

::: widget plot
f: if(x < 10*exp((T - 25)/50), 0.002*x, 0.002*10*exp((T - 25)/50) + 0.21*(1 - 0.004*(T - 25))*(x - 10*exp((T - 25)/50))); max(0.21*(x - 10), 0)
x: 0, 60
y: 0, 10
sliders: T=25:0:85:1
labels: P\ (\mathrm{mW}); \text{在 } 25\,^\circ\mathrm C
caption: 激光二极管在热沉温度$T$（以摄氏度计）下的光-电流特性（每个端面的输出功率，以毫瓦计，随电流（以毫安计）的变化），模型中阈值为$I_{th} = 10\,\mathrm{mA}\times e^{(T - 25)/T_0}$，$T_0 = 50\,\mathrm K$，斜率效率为$0.21\,\mathrm{W/A}$并随温度缓慢下降，阈值以下有微弱的自发辐射。橙线是$25\,^\circ\mathrm C$时的特性。把$T$升到$70\,^\circ\mathrm C$：阈值增加一倍以上，在固定偏置电流下功率急剧下降——这就是为什么发射机要用监视光电二极管和反馈来稳定功率。
:::

::: example 阈值电流与斜率效率 {#ex-ith}
对[[#ex-fp-laser]]的激光器，有源层厚$0.15\,\mathrm{\mu m}$、宽$2\,\mathrm{\mu m}$，$a = 2.5\times10^{-16}\,\mathrm{cm^2}$，$N_{tr} = 1.0\times10^{18}\,\mathrm{cm^{-3}}$，$\tau_n = 2\,\mathrm{ns}$，$\eta_i = 0.8$。求阈值载流子浓度、阈值电流以及每个端面的斜率效率（以W/A计）。多大的电流使前端面输出$5\,\mathrm{mW}$？
::: solution
$N_{th} = N_{tr} + g_{th}/a = 10^{18} + 197/2.5\times10^{-16} = 1.79\times10^{18}\,\mathrm{cm^{-3}}$。有源体积为$V = 0.15\times2\times300\,\mathrm{\mu m^3} = 9.0\times10^{-11}\,\mathrm{cm^3}$，所以

$$
I_{th} = \frac{qVN_{th}}{\eta_i\tau_n} = \frac{1.602\times10^{-19}\times9.0\times10^{-11}\times1.79\times10^{18}}{0.8\times2\times10^{-9}} = 16\,\mathrm{mA}.
$$

$\eta_d = 0.8\times39.2/59.2 = 0.53$，在两个相同的端面之间平分。每个端面的斜率效率为$\tfrac12\eta_dh\nu/q = 0.5\times0.53\times0.80\,\mathrm V = 0.21\,\mathrm{W/A}$。每个端面$5\,\mathrm{mW}$所需的电流为$I_{th} + 5/0.21\,\mathrm{mA} = 16 + 24 = 40\,\mathrm{mA}$。实际器件在后端面镀高反射膜、在前端面镀低反射膜，把大部分光送向前方。
:::
:::

### 调制响应

由于增益被钳制，激光器通过载流子与光子之间的能量交换来响应电流的快速变化。电流的阶跃首先使$N$升到阈值以上，然后光子密度迅速增长、过冲并耗尽载流子，两者绕新的稳态振荡：这就是**弛豫振荡**。

::: theorem 小信号调制响应 {#thm-modulation}
在光子密度为$S_0$的阈值以上稳态附近将[[#eq-rate]]线性化，输出功率对频率为$f$的小正弦电流调制的响应是一个二阶系统的响应，

$$
H(f) = \frac{f_R^2}{f_R^2 - f^2 + jf\gamma/2\pi}, \qquad f_R \approx \frac{1}{2\pi}\sqrt{\frac{v_gaS_0}{\tau_p}} ,
$$ {#eq-modulation}

其中$f_R$是**弛豫振荡频率**，$\gamma$是一个随$S_0$增大的阻尼速率。由于$S_0 \propto I - I_{th}$，$f_R \propto \sqrt{P} \propto \sqrt{I - I_{th}}$。
:::

::: proof
写出$N = N_0 + n(t)$、$S = S_0 + s(t)$、$I = I_0 + i(t)$，并保留一阶项，其中$g = g_{th} + an$。利用$\Gamma v_gg_{th} = 1/\tau_p$，

$$
\frac{\dd n}{\dd t} = \frac{\eta_ii}{qV} - \left(\frac{1}{\tau_n} + v_gaS_0\right)n - \frac{s}{\Gamma\tau_p}, \qquad \frac{\dd s}{\dd t} = \Gamma v_gaS_0\,n .
$$

（项$\Gamma v_gg_{th}s - s/\tau_p$恰好抵消。）对第二式求导并代入第一式，得$\ddot s + \gamma\dot s + \omega_R^2s = \Gamma v_gaS_0\eta_ii/qV$，其中$\gamma = 1/\tau_n + v_gaS_0$，$\omega_R^2 = v_gaS_0/\tau_p$。从$i$到$s$的传递函数按其直流值归一化后为$\omega_R^2/(\omega_R^2 - \omega^2 + j\omega\gamma)$，以$\omega = 2\pi f$代入就是[[#eq-modulation]]。（这里忽略的增益压缩会在$\gamma$中增加一个正比于$S_0$的项，并在大功率下限制带宽。）
:::

::: widget plot
f: 10*log10(1/((1 - x^2)^2 + (z*x)^2)); 10*log10(1/(1 + x^2))
x: 0.05, 3
y: -20, 15
sliders: z=0.3:0.1:2:0.05
hlines: -3
labels: \lvert H\rvert^2\ \text{（激光器）}\ \mathrm{dB}; \text{LED},\ f\tau\ \text{已缩放}
caption: 激光二极管的电调制响应$10\log_{10}\lvert H\rvert^2$随频率（以弛豫振荡频率$f_R$为单位）的变化，归一化阻尼为$\gamma/\omega_R$（滑块$z$），并与单极点LED响应比较。在轻阻尼下，响应在$f_R$附近出现峰值，在约$1.55f_R$处穿过$-3\,\mathrm{dB}$（当$z \to 0$时恰为$\sqrt{1 + \sqrt2}\,f_R$），然后以每十倍频程$40\,\mathrm{dB}$下降。增大阻尼（大输出功率时就是如此）：峰值变平，带宽缩小，在$z = \sqrt2$的最平响应时恰为$f_R$。把激光器驱动得更强会使$f_R$按$\sqrt{P}$升高，直接调制激光器正是这样达到$25\,\mathrm{GHz}$的。
:::

::: example 弛豫振荡频率 {#ex-fr}
对[[#ex-ith]]的激光器，求光子寿命、光子密度为$S_0 = 1.5\times10^{15}\,\mathrm{cm^{-3}}$时的弛豫振荡频率，以及对应的每个端面的输出功率。如果功率增加到四倍，$f_R$会怎样？
::: solution
$v_g = c/3.7 = 8.10\times10^9\,\mathrm{cm/s}$，所以$\tau_p = 1/[v_g(\alpha_i + \alpha_m)] = 1/(8.10\times10^9\times59.2) = 2.09\,\mathrm{ps}$。于是

$$
f_R = \frac{1}{2\pi}\sqrt{\frac{8.10\times10^9\times2.5\times10^{-16}\times1.5\times10^{15}}{2.09\times10^{-12}}} = \frac{3.82\times10^{10}}{2\pi} = 6.1\,\mathrm{GHz}.
$$

输出功率为$P = h\nu v_g\alpha_mSV/\Gamma$，取$h\nu = 1.28\times10^{-19}\,\mathrm J$以及模式中的光子数$SV/\Gamma = 1.5\times10^{15}\times9\times10^{-11}/0.3 = 4.5\times10^5$，得总功率$P = 1.28\times10^{-19}\times8.10\times10^9\times39.2\times4.5\times10^5 = 18.3\,\mathrm{mW}$，每个端面$9.2\,\mathrm{mW}$。功率增加到四倍使$f_R$加倍到$12\,\mathrm{GHz}$。更短的腔以及具有更大微分增益的量子阱会使$f_R$进一步提高。
:::
:::

::: quiz
一个激光器工作在阈值以上。电流增加$10\,\%$。哪个量（几乎）保持不变？
- [ ] 输出功率
- [ ] 腔内的光子密度
- [x] 有源层中的载流子浓度
- [ ] 弛豫振荡频率
::: solution
在阈值以上，增益从而载流子浓度被钳制在其阈值：额外的载流子立即被受激辐射转换为光子。输出功率、光子密度和$f_R \propto \sqrt{S_0}$都增大。
:::
:::

::: warning 直接调制下的频率啁啾
改变激光器的电流会在暂态期间改变其载流子浓度，而半导体的折射率依赖于载流子浓度。所以直接调制的激光器在每个比特上都会改变频率——对$10\,\mathrm{Gb/s}$信号可达数吉赫兹——其有效谱宽比静态线宽宽得多。折射率变化与增益变化之比是**线宽增强因子**（亨利$\alpha$因子，约$3$–$6$），它还使线宽展宽$1 + \alpha^2$倍。啁啾与光纤色散相互作用，这是$10\,\mathrm{Gb/s}$及以上的长链路使用连续工作的激光器加外调制器的主要原因。
:::

## 单频激光器与面发射激光器 {#sec-dfb}

法布里-珀罗激光器在若干纵模上振荡；长途和WDM系统只需要一个。解决办法是使反馈具有波长选择性。

在**分布反馈（DFB）激光器**中，沿着有源层旁边的波导刻蚀出周期为$\Lambda$的周期性波纹。每个周期反射少量的光，而这些反射只在**布拉格波长**

$$
\lambda_B = 2n_{\mathrm{eff}}\Lambda
$$ {#eq-bragg}

附近同相相加，所以只有最接近$\lambda_B$的模式达到阈值。光栅中央的**四分之一波长相移**把激射模式精确地放在$\lambda_B$处，而端面上的增透膜抑制法布里-珀罗模式。DFB激光器的边模抑制比高于$40\,\mathrm{dB}$，线宽为$0.1$–$10\,\mathrm{MHz}$。在$n_{\mathrm{eff}} = 3.2$下，$1550\,\mathrm{nm}$的光栅周期为$242\,\mathrm{nm}$。**分布布拉格反射（DBR）**激光器把光栅放在两端的无源区段中；通过对它们加热或注入电流，可以调谐波长。宽调谐激光器组合两个梳状周期不同的光栅（游标效应）以覆盖整个C波段。

**垂直腔面发射激光器（VCSEL）**把谐振腔转了九十度：光垂直于晶圆振荡，在两个由交替的四分之一波长层（例如GaAs和AlAs）构成的**分布布拉格反射镜**之间，中间夹着几个量子阱。腔长约为一个波长，所以其纵模相距数百纳米，只有一个落在增益谱内。由于增益区只有几十纳米厚，单程增益极小，反射镜的反射率必须超过$99\,\%$——二十到三十个层对。VCSEL的阈值低于$1\,\mathrm{mA}$，发出容易耦合进光纤的圆形光束，可以在切割之前在晶圆上测试，并以百万计地生产，用于$850\,\mathrm{nm}$数据中心链路、计算机鼠标以及手机的人脸识别传感器。

::: example 为工业温度范围设计发射机 {#ex-temperature}
一个DFB激光器在$25\,^\circ\mathrm C$时$I_{th} = 10\,\mathrm{mA}$，特征温度为$T_0 = 60\,\mathrm K$（所以$I_{th} \propto e^{T/T_0}$），在$25\,^\circ\mathrm C$时斜率效率为$0.20\,\mathrm{W/A}$，每开尔文下降$0.5\,\%$。发射机必须在$-5$到$70\,^\circ\mathrm C$范围内不用制冷器而输出$4\,\mathrm{mW}$的恒定平均功率。求两个极端温度下所需的偏置电流，以及若DFB波长以$0.09\,\mathrm{nm/K}$移动时在该范围内的波长漂移。这一漂移在$100\,\mathrm{GHz}$ WDM栅格上可以接受吗？
::: solution
在$70\,^\circ\mathrm C$：$I_{th} = 10e^{45/60} = 21.2\,\mathrm{mA}$；斜率$0.20(1 - 0.005\times45) = 0.155\,\mathrm{W/A}$；偏置$I = 21.2 + 4/0.155 = 21.2 + 25.8 = 47\,\mathrm{mA}$。在$-5\,^\circ\mathrm C$：$I_{th} = 10e^{-30/60} = 6.1\,\mathrm{mA}$；斜率$0.20(1 + 0.005\times30) = 0.23\,\mathrm{W/A}$；偏置$6.1 + 17.4 = 23.5\,\mathrm{mA}$。因此自动功率控制环路必须覆盖两倍的电流范围；由于斜率下降，驱动器的调制电流也必须随温度调整。

波长漂移$0.09\times75 = 6.8\,\mathrm{nm}$，即在$1550\,\mathrm{nm}$处约$840\,\mathrm{GHz}$——在$100\,\mathrm{GHz}$栅格上超过八个信道间隔。无制冷DFB激光器适用于单波长链路以及间隔为$20\,\mathrm{nm}$的**粗波分复用**，但密集WDM发射机需要一个把芯片温度保持在零点几开尔文以内的热电制冷器，外加一个波长锁定器。
:::
:::

::: application 通信以外的激光器
大功率二极管激光器巴条是宽条发射器的阵列，每个巴条在$808$–$980\,\mathrm{nm}$输出数十瓦，用于泵浦固体激光器和光纤激光器，而后者又以千瓦级功率切割和焊接金属。$405\,\mathrm{nm}$的氮化镓激光器读取蓝光光盘；红色AlGaInP激光器读取DVD并用来指点幻灯片。车载激光雷达使用脉冲式$905\,\mathrm{nm}$边发射激光器或VCSEL阵列，或使用允许更高人眼安全功率的$1550\,\mathrm{nm}$光纤激光器。在量子级联激光器中，电子不是跨越带隙复合，而是沿一串量子阶梯级联而下，它在中红外（$3$–$20\,\mathrm{\mu m}$）发光，用于气体传感。
:::

::: history
爱因斯坦（Albert Einstein）在1916–1917年引入受激辐射以推导普朗克定律。汤斯（Charles Townes）、戈登（James Gordon）和蔡格（Herbert Zeiger）于1954年建成了氨分子微波激射器，巴索夫（Nikolay Basov）和普罗霍罗夫（Alexander Prokhorov）也独立地做到了这一点；肖洛（Arthur Schawlow）和汤斯于1958年提出了光学微波激射器，梅曼（Theodore Maiman）于1960年运行了第一台激光器——红宝石激光器。1962年，四个小组——通用电气公司霍尔（Robert Hall）的小组、IBM内森（Marshall Nathan）的小组、麻省理工学院林肯实验室雷迪克（Robert Rediker）的小组以及位于锡拉丘兹的通用电气公司的霍洛尼亚克（Nick Holonyak）——在低温下演示了GaAs和GaAsP结中的脉冲激射。克勒默（Herbert Kroemer）和阿尔费罗夫（Zhores Alferov）于1963年独立地提出了同时约束载流子和光的双异质结；1970年实现了室温连续工作（阿尔费罗夫的小组；林严雄（Izuo Hayashi）和潘尼什（Morton Panish））。阿尔费罗夫和克勒默分享了2000年诺贝尔物理学奖。科格尼克（Herwig Kogelnik）和尚克（Charles Shank）于1971年提出了分布反馈。伊贺健一（Kenichi Iga）于1977年提出了面发射激光器，他的小组于1989年实现了室温连续工作。
:::

## 后续内容

这些光源发出的光由[[photonics/photodetectors]]中的光电二极管检测，其噪声和灵敏度是每个链路预算的另一半。调制带宽、啁啾和线宽决定了在[[photonics/optical-communication]]中哪种发射机适合哪种链路，在那里同样的受激辐射原理在掺铒光纤放大器中再次出现。这里作为发射机讨论的LED，在大得多的尺度上是显示器和固态照明的光源；反过来运行，PN结在[[photonics/photovoltaics]]中把光转换为电能。

::: summary
- 光与物质通过吸收、自发辐射和受激辐射交换能量；爱因斯坦关系给出$B_{12} = B_{21}$和$A_{21}/B_{21} = 8\pi hn^3\nu^3/c^3$，放大需要粒子数反转。
- 半导体在$E_g$与$F_n - F_p$之间的光子能量上有增益；超过透明点后，$g \approx a(N - N_{tr})$。
- LED的光谱在$E_g + k_BT/2$处取峰值，宽度为$1.8k_BT$；其调制带宽为$1/2\pi\tau$，为几十MHz。
- 当$\Gamma g = \alpha_i + (1/2L)\ln(1/R_1R_2)$时激光器达到阈值；法布里-珀罗模式的间隔为$\lambda_0^2/2N_gL$。
- 在阈值以上载流子浓度被钳制，$P = \eta_d(h\nu/q)(I - I_{th})$，$\eta_d = \eta_i\alpha_m/(\alpha_i + \alpha_m)$；阈值随温度按$e^{T/T_0}$上升。
- 速率方程给出二阶调制响应，弛豫振荡频率$f_R \propto \sqrt{P}$，为几到几十吉赫兹。
- DFB和DBR激光器在$\lambda_B = 2n_{\mathrm{eff}}\Lambda$处选出单一模式；VCSEL使用一个波长长的谐振腔和反射率$>99\,\%$的布拉格反射镜，以获得低阈值和低成本测试。
:::

## 习题

::: exercise 受激辐射与自发辐射 {level=1 check="1/(exp(1.24/0.633/0.025852)-1)"}
求$300\,\mathrm K$（$k_BT = 0.025852\,\mathrm{eV}$）热平衡下$633\,\mathrm{nm}$跃迁的受激辐射与自发辐射之比。
::: solution
$h\nu = 1.240/0.633 = 1.959\,\mathrm{eV}$，所以$h\nu/k_BT = 75.8$，比值为$1/(e^{75.8} - 1) = 1.2\times10^{-33}$。氦氖激光器需要由放电维持的强粒子数反转。
:::
:::

::: exercise 镜面损耗 {level=1 check="1/(2*0.025)*log(1/(0.3*0.9))"}
一个$250\,\mathrm{\mu m}$长的激光器，前端面$R_1 = 0.3$，后端面镀高反射膜$R_2 = 0.9$。求镜面损耗（以$\mathrm{cm^{-1}}$计）。
::: solution
$\alpha_m = (1/2L)\ln(1/R_1R_2) = (1/0.05\,\mathrm{cm})\ln(1/0.27) = 20\times1.309 = 26.2\,\mathrm{cm^{-1}}$。
:::
:::

::: exercise 模式间隔 {level=1 check="(1.31e-6)^2/(2*3.6*400e-6)"}
求一个长$400\,\mathrm{\mu m}$、群折射率为$3.6$的$1310\,\mathrm{nm}$法布里-珀罗激光器的纵模间隔（以波长的米数计）。
::: solution
$\Delta\lambda = \lambda_0^2/(2N_gL) = (1.31\times10^{-6})^2/(2\times3.6\times4\times10^{-4}) = 5.96\times10^{-10}\,\mathrm m = 0.60\,\mathrm{nm}$。
:::
:::

::: exercise LED的谱宽 {level=2 check="1.795*0.025852*(1.3e-6)^2/1.23984e-6"}
由[[#thm-led-spectrum]]估算$300\,\mathrm K$下$1300\,\mathrm{nm}$ InGaAsP LED的谱宽（FWHM，以米计），以及它在$\lvert D\rvert = 3\,\mathrm{ps/(nm\cdot km)}$的$10\,\mathrm{km}$光纤中产生的色度时延差。
::: solution
$\Delta E = 1.795\times0.02585 = 0.0464\,\mathrm{eV}$；$\Delta\lambda = \lambda_0^2\Delta E/hc = (1.3)^2\times0.0464/1.240\,\mathrm{\mu m} = 0.0633\,\mathrm{\mu m} = 6.3\times10^{-8}\,\mathrm m$（$63\,\mathrm{nm}$）。时延差为$3\times10\times63 = 1.9\,\mathrm{ns}$：即使在色散零点，也足以把链路限制在几百Mb/s，因为$D$在如此宽的光谱上是变化的。
:::
:::

::: exercise 斜率效率 {level=2 check="0.5*0.9*30/(30+15)*1.24/1.55"}
一个$1550\,\mathrm{nm}$激光器的$\alpha_i = 15\,\mathrm{cm^{-1}}$，$\alpha_m = 30\,\mathrm{cm^{-1}}$，$\eta_i = 0.9$，两个端面相同。求每个端面的斜率效率（以W/A计）。
::: solution
$\eta_d = 0.9\times30/45 = 0.60$。每个端面为$\tfrac12\eta_dh\nu/q = 0.30\times0.800\,\mathrm V = 0.24\,\mathrm{W/A}$。
:::
:::

::: exercise DFB光栅 {level=2 check="1310e-9/(2*3.22)"}
求$n_{\mathrm{eff}} = 3.22$的$1310\,\mathrm{nm}$ DFB激光器的一级光栅周期（以米计）。如果仅靠改变光栅周期使激光器在长$2\,\mathrm{nm}$的波长上激射，$\Lambda$必须改变多少？
::: solution
$\Lambda = \lambda_B/2n_{\mathrm{eff}} = 1310/6.44 = 203.4\,\mathrm{nm} = 2.03\times10^{-7}\,\mathrm m$。由于$\lambda_B \propto \Lambda$，$2\,\mathrm{nm}$的移动需要$\Delta\Lambda = 203.4\times2/1310 = 0.31\,\mathrm{nm}$：用于WDM的DFB激光器阵列以电子束光刻写入相差不到一纳米的周期来制造。
:::
:::

::: exercise 特征温度 {level=2 check="20/log(15/8)"}
一个激光器的阈值在$20\,^\circ\mathrm C$时为$8\,\mathrm{mA}$，在$40\,^\circ\mathrm C$时为$15\,\mathrm{mA}$。求其特征温度$T_0$（以开尔文计），并预测$80\,^\circ\mathrm C$时的阈值。
::: solution
由$I_2/I_1 = e^{\Delta T/T_0}$得$T_0 = \Delta T/\ln(I_2/I_1) = 20/\ln1.875 = 31.8\,\mathrm K$。在$80\,^\circ\mathrm C$时，$I_{th} = 8e^{60/31.8} = 8\times6.6 = 53\,\mathrm{mA}$。这么低的$T_0$由俄歇复合和载流子泄漏引起，是较老的长波长激光器的典型值；AlGaInAs量子阱可达$T_0 \approx 70$–$90\,\mathrm K$。
:::
:::

::: exercise VCSEL反射镜的反射率 {level=3}
一个VCSEL有三个$8\,\mathrm{nm}$的量子阱，阈值处的材料增益为$2000\,\mathrm{cm^{-1}}$，内部损耗可以忽略。光每次通过时穿过量子阱一次。(a) 求达到阈值所需的反射镜反射率（两面反射镜相同）。(b) 一个由$N$对GaAs（$n_H = 3.52$）和AlAs（$n_L = 2.95$）组成、位于GaAs衬底上、从GaAs一侧照明的布拉格反射镜，其峰值反射率为$R = [(1 - b)/(1 + b)]^2$，其中$b = (n_L/n_H)^{2N}$。需要多少对？
::: hint
对(a)，往返条件为$R^2e^{2gL_g} = 1$，其中$L_g$是量子阱的总厚度。
:::
::: solution
(a) $L_g = 24\,\mathrm{nm} = 2.4\times10^{-6}\,\mathrm{cm}$，所以单程增益为$e^{gL_g} = e^{0.0048} = 1.0048$。阈值需要$R = e^{-gL_g} = 0.9952$：每面反射镜每次反射的损失必须小于百分之零点五。（实际中把量子阱放在驻波极大处以增强增益，而反射镜中的吸收迫使$R > 99.5\,\%$。）

(b) 我们需要$(1 - b)/(1 + b) = \sqrt{0.9952} = 0.99760$，所以$b = (1 - 0.99760)/(1 + 0.99760) = 1.20\times10^{-3}$。由$(n_L/n_H)^2 = (2.95/3.52)^2 = 0.7024$，$N = \ln b/\ln0.7024 = 6.73/0.353 = 19.1$：二十对，每层厚$\lambda/4n$（在$850\,\mathrm{nm}$处为$60$和$72\,\mathrm{nm}$）。商用VCSEL使用$20$–$35$对。
:::
:::

::: exercise 由速率方程求开启延迟 {level=3}
一个偏置在零电流的激光器在$t = 0$时被切换到电流$I > I_{th}$。在阈值以下，受激辐射可以忽略。(a) 由[[#eq-rate]]证明载流子浓度按$N(t) = (\eta_iI\tau_n/qV)(1 - e^{-t/\tau_n})$上升，并且激射在**开启延迟**$t_d = \tau_n\ln[I/(I - I_{th})]$之后开始。(b) 对$\tau_n = 2\,\mathrm{ns}$、$I_{th} = 16\,\mathrm{mA}$和$I = 40\,\mathrm{mA}$计算$t_d$，并解释为什么数字发射机中的激光器偏置在略高于阈值处，而不是在发送零时关断。
::: solution
(a) 在$S \approx 0$时，$\dd N/\dd t = \eta_iI/qV - N/\tau_n$，其从$N(0) = 0$出发的解就是所给出的、按指数趋于$\eta_iI\tau_n/qV$的形式。当$N = N_{th} = \eta_iI_{th}\tau_n/qV$，即$1 - e^{-t/\tau_n} = I_{th}/I$时，激射开始，由此得$t_d = \tau_n\ln[I/(I - I_{th})]$。

(b) $t_d = 2\ln(40/24) = 2\times0.511 = 1.02\,\mathrm{ns}$——在$10\,\mathrm{Gb/s}$下相当于十个比特周期，而且延迟会依赖于前面的比特，造成与码型相关的抖动。偏置在阈值或阈值以上使发送零时$N \approx N_{th}$，从而消除了延迟；代价是非零的“关断”功率和有限的**消光比**$P_1/P_0$，典型值为$10$–$15$（$10$–$12\,\mathrm{dB}$）。
:::
:::
