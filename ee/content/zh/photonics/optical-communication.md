现代海底光缆中的一根光纤以每秒数十太比特的速率横跨大洋：一百多个波长信道，每个都在幅度、相位和偏振上被调制，每隔$50$–$80\,\mathrm{km}$由几米掺铒光纤放大一次，并在远端由接收机解码，而接收机的数字信号处理器实时地消除数千千米的色散。相比之下，数据中心内的一条链路可能只是两个可插拔模块之间几百米的光纤，采用四电平强度调制，根本没有放大器。两者都是光通信系统，并且都用同一小套工具来设计：功率预算、色散预算与上升时间预算，以及——一旦涉及放大器——光信噪比。

本章把前几章的元件组装成系统。我们从发射机及其调制格式开始，然后用功率预算和上升时间预算设计点对点链路，用波分复用成倍增加容量，用光放大器消除衰减限制并分析它们引入的噪声，最后讨论相干检测、数字信号处理和光纤的容量。光纤的性质来自[[photonics/optical-fibres]]，光源来自[[photonics/light-sources]]，接收机来自[[photonics/photodetectors]]；调制与检测理论则是[[communication-systems/digital-modulation]]和[[communication-systems/optimal-detection]]中的理论。

## 发射机与调制 {#sec-modulation}

最简单的光信号是**强度调制直接检测**（IM/DD）：发射机在高、低两个电平之间切换光功率（**通断键控**，OOK，通常采用NRZ脉冲），接收机的光电二极管把功率转换为电流。数据中心链路越来越多地采用**PAM4**，即用四个功率电平每个符号携带两比特，它使所需带宽减半，代价是约$4.8\,\mathrm{dB}$的额外信噪比（眼图被分为三个，每个只有三分之一的高度）。

激光器可以通过其电流直接调制，最高可达几十吉赫兹（[[photonics/light-sources#thm-modulation]]），但实现调制的载流子浓度变化也会使其频率移动（啁啾）。对于长链路和相位调制，激光器连续工作，由**外调制器**加载数据。

::: definition 马赫-曾德尔调制器与半波电压 {#def-mzm}
**马赫-曾德尔调制器**（MZM）是一种集成马赫-曾德尔干涉仪（[[photonics/dielectric-waveguides]]），其两臂的相位由电压改变，材料为铌酸锂（泡克耳斯效应）、磷化铟或硅。**半波电压**$V_\pi$是使两臂之间的相位差改变$\pi$的电压。在**推挽**结构中，两臂以相反的相移$\pm\varphi/2$驱动，$\varphi = \pi V/V_\pi$。
:::

::: theorem 推挽MZM的传递函数 {#thm-mzm}
一个带理想3 dB分束器的无损耗推挽MZM，由电压$V$驱动，并偏置使$V = 0$时完全透射，其输出场和功率为

$$
E_{\mathrm{out}} = E_{\mathrm{in}}\cos\!\left(\frac{\pi V}{2V_\pi}\right), \qquad P_{\mathrm{out}} = P_{\mathrm{in}}\cos^2\!\left(\frac{\pi V}{2V_\pi}\right) .
$$ {#eq-mzm}

对每个$V$，输出场都是实数：推挽MZM调制幅度而不产生啁啾，并且在$V = -V_\pi$与$V = +V_\pi$之间场经过零点并改变符号。
:::

::: proof
输入被分成两个相等的场$E_{\mathrm{in}}/\sqrt2$。两臂分别加上相位$+\varphi/2$和$-\varphi/2$，第二个分束器以各$1/\sqrt2$的权重把它们合成到输出端口：$E_{\mathrm{out}} = \tfrac12E_{\mathrm{in}}(e^{j\varphi/2} + e^{-j\varphi/2}) = E_{\mathrm{in}}\cos(\varphi/2)$。以$\varphi = \pi V/V_\pi$代入就是[[#eq-mzm]]。由于两个相移等大反号，和没有虚部：光的相位不随$V$变化。
:::

::: widget plot
f: cos(pi*x/2)^2; cos(pi*x/2)
x: -2.2, 2.2
y: -1.1, 1.1
vlines: -0.5; 0.5
labels: P_{\mathrm{out}}/P_{\mathrm{in}}; E_{\mathrm{out}}/E_{\mathrm{in}}
caption: 推挽马赫-曾德尔调制器的功率（蓝）和场（橙）透射随驱动电压（以$V_\pi$为单位）的变化。对强度调制，调制器偏置在**正交点**，即半功率点（$V = \pm V_\pi/2$，虚线），那里功率曲线最陡且最线性；围绕它摆动$V_\pi$峰峰值就能在完全透射与零透射之间切换。对相位调制和QAM调制，则偏置在零点（$V = V_\pi$）并跨越它驱动：此时场在正负值之间摆动，即光的相位跳变$\pi$，而功率经过零。
:::

::: example 驱动摆幅与消光比 {#ex-mzm}
一个$V_\pi = 3.5\,\mathrm V$的铌酸锂MZM偏置在正交点。如果驱动器提供(a) $3.5\,\mathrm V$、(b) $2.8\,\mathrm V$、(c) $1.75\,\mathrm V$峰峰值的摆幅，求输出的消光比，以及平均输出功率相对于输入的比例。
::: solution
在正交点，$V = V_\pi/2 \pm\Delta V/2$，$\Delta V$为摆幅。两个电平为$\cos^2[\pi/4 \mp \pi\Delta V/4V_\pi]$。

(a) $\Delta V = V_\pi$：电平为$\cos^2(0) = 1$和$\cos^2(\pi/2) = 0$，消光比无穷大（实际中受分束器不平衡限制在$25$–$30\,\mathrm{dB}$）。

(b) $\Delta V/V_\pi = 0.8$：$\cos^2(\pi/4 - 0.2\pi) = \cos^2(0.05\pi) = 0.976$和$\cos^2(0.45\pi) = 0.0245$，比值为$39.9$即$16.0\,\mathrm{dB}$。

(c) $\Delta V/V_\pi = 0.5$：$\cos^2(\pi/8) = 0.854$和$\cos^2(3\pi/8) = 0.146$，为$5.84$即$7.7\,\mathrm{dB}$——消光比代价很大（[[photonics/photodetectors]]）。

在每种情况下平均输出都是输入的一半，因为两个电平关于正交点对称：用于OOK的MZM有固有的$3\,\mathrm{dB}$调制损耗，另外还有几dB的插入损耗。在几十吉赫兹下摆动几伏的驱动放大器要消耗数瓦功率，这就是低$V_\pi$的薄膜铌酸锂调制器和硅调制器有吸引力的原因。
:::
:::

**电吸收调制器**（EAM）利用半导体吸收边在电场下的移动（量子阱中的量子限制斯塔克效应）。它们体积小，只需约$2\,\mathrm V$，并可以与DFB激光器集成在同一芯片上（“电吸收调制激光器”，EML），代价是少量啁啾；它们是数十千米以内$10$–$100\,\mathrm{Gb/s}$链路的标准发射机。对于相干系统，**IQ调制器**嵌套两个偏置在零点的MZM，一个用于同相分量，另一个（经$90^\circ$相移后）用于正交分量，从而可以产生QAM星座图上的任意点；两个IQ调制器（每个偏振一个）构成**双偏振**发射机。

## 链路设计 {#sec-budgets}

点对点链路必须向接收机送去足够的功率，并且脉冲仍可区分。第一个条件是功率预算，已在[[photonics/optical-fibres#ex-budget]]中遇到。第二个是时间预算。

::: algorithm 上升时间预算 {#alg-rise}
对于比特率为$B$的NRZ链路：
1. 列出各元件的10–90 %上升时间：发射机$t_{tx}$，色度色散展宽$t_{cd} = \lvert D\rvert L\Delta\lambda$，模间展宽$t_{mod}$（多模光纤），以及接收机$t_{rx} = 0.35/B_{rx}$，其中$B_{rx}$是接收机的3 dB带宽。
2. 把它们当作高斯响应来合成：$t_{\mathrm{sys}} = \sqrt{t_{tx}^2 + t_{cd}^2 + t_{mod}^2 + t_{rx}^2}$。
3. 要求对NRZ有$t_{\mathrm{sys}} \le 0.7/B$（对RZ为$0.35/B$）。如果预算不满足，就选择更快的元件、更窄的光源或色散更低的波长。
:::

方和根规则对级联的高斯滤波器是精确的（它们的上升时间按平方和相加），对大多数实际元件是一个良好的近似。$0.7/B$判据允许上升时间占到比特周期的$70\,\%$。上升时间预算是一个初步估计；完整的设计要由眼图闭合计算功率代价。

::: example 设计2.5 Gb/s城域链路 {#ex-link-design}
在$60\,\mathrm{km}$标准光纤（含熔接点$0.25\,\mathrm{dB/km}$，在$1550\,\mathrm{nm}$处$D = 17\,\mathrm{ps/(nm\cdot km)}$）上设计一条$2.5\,\mathrm{Gb/s}$ NRZ链路，有两个$0.5\,\mathrm{dB}$的连接器，余量为$3\,\mathrm{dB}$。候选元件：一个注入$0\,\mathrm{dBm}$、上升时间为$80\,\mathrm{ps}$、含啁啾的有效谱宽为$0.1\,\mathrm{nm}$的直接调制DFB激光器；一个灵敏度为$-26\,\mathrm{dBm}$的p-i-n接收机和一个灵敏度为$-34\,\mathrm{dBm}$的APD接收机，两者带宽都是$2\,\mathrm{GHz}$。
::: solution
**功率预算。** 损耗：$60\times0.25 + 2\times0.5 = 16\,\mathrm{dB}$；接收功率为$-16\,\mathrm{dBm}$。加上余量，我们需要$-19\,\mathrm{dBm}$或更好的灵敏度。p-i-n接收机（$-26\,\mathrm{dBm}$）足够，还有$7\,\mathrm{dB}$富余；APD是不必要的。

**上升时间预算。** $t_{tx} = 80\,\mathrm{ps}$；$t_{cd} = 17\times60\times0.1 = 102\,\mathrm{ps}$；$t_{rx} = 0.35/2\,\mathrm{GHz} = 175\,\mathrm{ps}$。于是

$$
t_{\mathrm{sys}} = \sqrt{80^2 + 102^2 + 175^2}\,\mathrm{ps} = 218\,\mathrm{ps} \le \frac{0.7}{2.5\,\mathrm{Gb/s}} = 280\,\mathrm{ps} .
$$

两个预算用较便宜的元件都能满足。富余的$7\,\mathrm{dB}$意味着同一设计在功率上可达约$60 + 7/0.25 = 88\,\mathrm{km}$，而在这一长度上$t_{cd} = 150\,\mathrm{ps}$，$t_{\mathrm{sys}} = 245\,\mathrm{ps}$，仍在限度之内。在$10\,\mathrm{Gb/s}$下限度将是$70\,\mathrm{ps}$，这个设计的任何部分都达不到。
:::
:::

## 波分复用 {#sec-wdm}

光纤从$1260$到$1625\,\mathrm{nm}$的低损耗窗口跨越约$50\,\mathrm{THz}$，即使单是C波段也有$4.4\,\mathrm{THz}$宽——远远超过任何单个发射机所能调制的带宽。**波分复用**（WDM）在同一根光纤中用不同的波长传送许多独立的信道，每个信道都有自己的发射机和接收机，由无源光滤波器进行合波和分波。

::: definition WDM频率栅格 {#def-grid}
密集WDM信道位于ITU-T G.694.1的频率栅格上

$$
\nu_n = 193.1\,\mathrm{THz} + n\times\Delta\nu ,
$$ {#eq-grid}

间隔为$\Delta\nu = 100$、$50$或$25\,\mathrm{GHz}$（在**灵活栅格**中，信道时隙可以是$12.5\,\mathrm{GHz}$的任意整数倍）。在$1550\,\mathrm{nm}$附近，$100\,\mathrm{GHz}$对应于$\Delta\lambda = \lambda_0^2\Delta\nu/c \approx 0.8\,\mathrm{nm}$。**粗波分复用**（G.694.2）使用从$1271$到$1611\,\mathrm{nm}$、间隔$20\,\mathrm{nm}$的$18$个信道，宽到足以使用无制冷激光器。
:::

复用器是滤波器：薄膜干涉滤波器（由四分之一波长层堆叠而成、构成耦合法布里-珀罗腔）、光纤布拉格光栅，以及最主要的**阵列波导光栅**（AWG）。AWG是一种集成光栅：光从输入波导在一个平板区域中展开，进入一组长度以相等步长$\Delta L$递增的波导阵列，并在第二个平板中重新聚焦。恒定的长度步长使波前倾斜一个与频率成正比的量，与衍射光栅完全一样（[[photonics/optical-waves]]），所以每个波长被聚焦到不同的输出波导上。一块石英或硅芯片可以分开$40$–$96$个信道。

在毫瓦级功率下传输数千千米的众多WDM信道，也使光纤微弱的**克尔非线性**——与光强成正比的折射率变化——变得显著。它引起**自相位调制**（信道调制其自身的相位）、**交叉相位调制**（信道相互调制对方的相位）以及**四波混频**（在$\nu_i + \nu_j - \nu_k$处产生落在其他信道上的新频率，在色散为零处最强）。非线性给每信道的注入功率设定了一个上限，典型值为$0$–$3\,\mathrm{dBm}$，它与放大器噪声一起决定了可达到的最佳信噪比。

::: quiz
C波段（$1530$–$1565\,\mathrm{nm}$）中能放下多少个$50\,\mathrm{GHz}$信道？
- [ ] 约$35$个
- [x] 约$88$个
- [ ] 约$700$个
- [ ] 约$4400$个
::: solution
该波段宽$35\,\mathrm{nm}$。在$1547\,\mathrm{nm}$处换算：$\Delta\nu = c\Delta\lambda/\lambda_0^2 = 3\times10^8\times35\times10^{-9}/(1.547\times10^{-6})^2 = 4.4\,\mathrm{THz}$，可容纳$4400/50 = 88$个信道。商用系统使用$80$–$96$个$50\,\mathrm{GHz}$信道，或约$64$个更宽的$75\,\mathrm{GHz}$灵活栅格信道。
:::
:::

## 光放大器 {#sec-amplifiers}

直到20世纪80年代末，每条长途链路都是一串**再生器**：每隔$40$–$80\,\mathrm{km}$有一台接收机、电子重定时和一台新的发射机，每个信道一套，并绑定于一种比特率。光放大器一次放大所有WDM信道，无论其比特率或格式如何，它使密集WDM变得经济。

**掺铒光纤放大器**（EDFA）是几米到几十米长、纤芯掺有铒离子的光纤。由$980\,\mathrm{nm}$（或$1480\,\mathrm{nm}$）的半导体激光器泵浦，离子被激发到一个上能级，然后弛豫到比基态高约$0.8\,\mathrm{eV}$的亚稳能级，其寿命约为$10\,\mathrm{ms}$。长寿命使强粒子数反转成为可能，受激辐射（[[photonics/light-sources#def-einstein]]）以$20$–$35\,\mathrm{dB}$的增益放大约$1530$到$1565\,\mathrm{nm}$的信号（在更长、反转程度较轻的光纤中还可放大到$1610\,\mathrm{nm}$的L波段）。由于寿命与比特周期相比非常长，增益无法跟随数据变化，因而不会使数据失真，也不会使各信道相互耦合。**拉曼放大器**利用传输光纤本身中的受激拉曼散射，在比信号高约$13\,\mathrm{THz}$处泵浦，在任何波长上提供分布式增益；**半导体光放大器**是端面镀增透膜的激光器，体积紧凑，但增益动态很快。

每个放大器也会自发辐射，这些光与信号一起被放大：这就是**放大的自发辐射**（ASE），光学系统的噪声。

::: theorem ASE噪声与噪声系数 {#thm-ase}
增益为$G$的光放大器加入ASE，其在每个偏振上的功率谱密度为

$$
S_{\mathrm{ASE}} = n_{sp}h\nu(G - 1) ,
$$ {#eq-ase}

其中**自发辐射因子**$n_{sp} = N_2/(N_2 - N_1) \ge 1$度量反转程度。对大增益，其**噪声系数**（理想散粒噪声受限检测器的输入信噪比与输出信噪比之比）为

$$
F_{o} \approx 2n_{sp} \ge 2 ,
$$ {#eq-nf}

所以完全反转的高增益光放大器的噪声系数为$3\,\mathrm{dB}$，实际EDFA为$4$–$6\,\mathrm{dB}$。
:::

::: proof
这里只给出概要；完整推导见Agrawal的书第7章，或Saleh与Teich的书第15章。把放大器看作一系列短的区段，信号在其中按$\dd P/\dd z = g P$增长，$g \propto N_2 - N_1$。每个区段还在每个偏振上、每单位带宽地向导模中自发辐射一个正比于$N_2$的功率——由爱因斯坦关系，每单位带宽恰为$h\nu\,gN_2/(N_2 - N_1)\,\dd z = n_{sp}h\nu g\,\dd z$（每个模式每单位受激辐射速率一个光子）。这些噪声被放大器的其余部分放大。对各区段求和，$S = n_{sp}h\nu\int_0^Lg(z)\exp(\int_z^Lg)\,\dd z = n_{sp}h\nu(G - 1)$。光电二极管处占主导的噪声是信号与ASE的拍频，在电带宽$B_e$中其方差为$4\mathcal R^2GP_{\mathrm{in}}S_{\mathrm{ASE}}B_e$；在$\mathcal R = q/h\nu$下，输入的散粒噪声受限SNR为$P_{\mathrm{in}}/(2h\nu B_e)$。两者之比给出$F_o = 2n_{sp}(G - 1)/G + 1/G \approx 2n_{sp}$。
:::

### 放大链路的光信噪比

长途链路是由$N$个相同跨段组成的链，每个跨段的损耗为$L_{\mathrm{span}}$（倍数$\mathcal L = 10^{L_{\mathrm{span}}/10}$），后面各接一个增益为$G = \mathcal L$的放大器以恢复信号功率。每个放大器加入相同的ASE，而由于每个放大器输出端的信号功率相同，噪声只是简单地累积。

::: theorem 放大链路的OSNR {#thm-osnr}
**光信噪比**是在参考带宽$B_{\mathrm{ref}}$中信道功率与ASE功率（两个偏振）之比。经过$N$个跨段，放大器的噪声系数为$F_o$、增益等于跨段损耗时，

$$
\mathrm{OSNR} = \frac{P_{\mathrm{ch}}}{NF_oh\nu G B_{\mathrm{ref}}} .
$$ {#eq-osnr}

取$B_{\mathrm{ref}} = 12.5\,\mathrm{GHz}$（在$1550\,\mathrm{nm}$处为0.1 nm），并把所有量以分贝表示，

$$
\mathrm{OSNR}\,[\mathrm{dB}] = 58 + P_{\mathrm{ch}}\,[\mathrm{dBm}] - L_{\mathrm{span}}\,[\mathrm{dB}] - \mathrm{NF}\,[\mathrm{dB}] - 10\log_{10}N .
$$ {#eq-osnr-db}
:::

::: proof
利用[[#eq-nf]]和$G \gg 1$，每个放大器在两个偏振上加入ASE功率$2S_{\mathrm{ASE}}B_{\mathrm{ref}} = 2n_{sp}h\nu(G - 1)B_{\mathrm{ref}} \approx F_oh\nu GB_{\mathrm{ref}}$。一个放大器的ASE被下一个跨段衰减、又被下一个放大器恢复，所以它以不变的功率到达终端；$N$份贡献相互独立并相加。信号在每个跨段之后被恢复到$P_{\mathrm{ch}}$。两者相除得[[#eq-osnr]]。以分贝计，$10\log_{10}[1\,\mathrm{mW}/(h\nu B_{\mathrm{ref}})] = 10\log_{10}[10^{-3}/(1.28\times10^{-19}\times1.25\times10^{10})] = 58.0$。
:::

::: widget plot
f: 58 + P - L - F - 10*log10(x)
x: 1, 150
y: 5, 40
sliders: P=0:-3:5:0.5; L=16:8:30:0.5; F=5:3:8:0.1
hlines: 13.9
labels: \mathrm{OSNR}\ (\mathrm{dB}/0.1\,\mathrm{nm})
caption: 由[[#eq-osnr-db]]得到的$0.1\,\mathrm{nm}$参考带宽中的OSNR随放大跨段数$N$的变化，信道功率为$P$（dBm），跨段损耗为$L$（dB），放大器噪声系数为$F$（dB）。$13.9\,\mathrm{dB}$处的水平线是$32\,\mathrm{GBd}$双偏振QPSK信道在纠错前BER为$10^{-3}$时的要求。$N$每加倍损失$3\,\mathrm{dB}$；跨段损耗每多一dB，OSNR就损失一dB。提高$P$可以获得OSNR——直到这里没有画出的光纤非线性把它夺走。把$L$从$16$降到$12\,\mathrm{dB}$（更短的跨段），可以看到传输距离增长。
:::

::: example 为跨洋系统选择跨段长度 {#ex-span}
一个$6000\,\mathrm{km}$的海底系统使用$0.20\,\mathrm{dB/km}$（含熔接和中继器损耗）的光纤、噪声系数为$5\,\mathrm{dB}$的放大器，每信道$0\,\mathrm{dBm}$（非线性最优值）。计算跨段为$40$、$60$和$80\,\mathrm{km}$时的OSNR，并在计入余量后需要$18\,\mathrm{dB}$时选择跨段长度。需要多少个中继器？
::: solution
$N = 6000/L_s$，$L_{\mathrm{span}} = 0.2L_s$ dB。由[[#eq-osnr-db]]：

| 跨段 | $N$ | $L_{\mathrm{span}}$ | OSNR |
|---|---|---|---|
| $40\,\mathrm{km}$ | $150$ | $8\,\mathrm{dB}$ | $58 + 0 - 8 - 5 - 21.8 = 23.2\,\mathrm{dB}$ |
| $60\,\mathrm{km}$ | $100$ | $12\,\mathrm{dB}$ | $58 - 12 - 5 - 20 = 21.0\,\mathrm{dB}$ |
| $80\,\mathrm{km}$ | $75$ | $16\,\mathrm{dB}$ | $58 - 16 - 5 - 18.8 = 18.2\,\mathrm{dB}$ |

较短的跨段胜出，因为跨段损耗以分贝计（随长度按指数增长），而放大器数目只以对数形式进入。$80\,\mathrm{km}$跨段恰好满足$18\,\mathrm{dB}$而没有余量；$60\,\mathrm{km}$跨段有$3\,\mathrm{dB}$富余，需要$100$个中继器（每对光纤99个水下放大器加上终端）。海底系统确实使用$50$–$70\,\mathrm{km}$的跨段；陆地系统中每个放大器站都要占用场地和电力，因而使用$80$–$100\,\mathrm{km}$的跨段，并接受较短的传输距离或进行再生。
:::
:::

::: warning OSNR不是电信噪比
OSNR定义在固定的$0.1\,\mathrm{nm}$（$12.5\,\mathrm{GHz}$）光带宽中，并计入两个偏振的噪声，以便能从光谱分析仪上直接读出。决定误码率的SNR是在信号自身的带宽中测量的。对于符号率为$R_s$的双偏振相干信号，两者的关系为$\mathrm{SNR} = \mathrm{OSNR}\cdot B_{\mathrm{ref}}/R_s$：在$32\,\mathrm{GBd}$下SNR比OSNR**低**$4.1\,\mathrm{dB}$，在$8\,\mathrm{GBd}$下则高$1.9\,\mathrm{dB}$。给出OSNR时务必说明参考带宽。
:::

## 相干检测与数字信号处理 {#sec-coherent}

直接检测只测量功率。**相干接收机**在光学$90^\circ$混频器中把接收到的场与一个频率几乎相同的强**本振**（LO）激光器混合，并用平衡光电二极管对检测输出。每对平衡光电二极管产生正比于$\operatorname{Re}\{E_sE_{LO}^*\}$或$\operatorname{Im}\{E_sE_{LO}^*\}$的电流：即信号复包络的同相分量和正交分量，与[[communication-systems/signals-spectra-channels]]中的无线电正交解调器完全一样。前面加一个偏振分束器，就能捕获两个偏振。四路光电流——$x$和$y$偏振的$I$和$Q$——由运行速率高达约$200\,\mathrm{GS/s}$的模数转换器以每符号$1$–$2$个样本进行数字化，其余一切都是数字的。

相干检测同时带来三样东西。其灵敏度高，因为本振功率把信号倍增到热噪声之上。它恢复了相位，所以可以使用QPSK和16-QAM这样在两个偏振上每符号分别携带$4$和$8$比特的格式。并且由于接收机掌握了完整的复数场，光纤的线性损伤可以用数字方式消除：色度色散是全通滤波器$H(\omega) = e^{j\beta_2\omega^2L/2}$，可以由数字滤波器精确求逆；偏振旋转和偏振模色散由自适应$2\times2$多输入多输出均衡器消除；信号与本振之间的频偏和相位噪声由载波恢复跟踪；软判决前向纠错译码器把$10^{-2}$的误码率纠正到$10^{-15}$以下。曾经在每个跨段都要安装的色散补偿光纤已不再需要。

::: example 100 Gb/s相干信道的OSNR要求 {#ex-coherent}
一个$100\,\mathrm{Gb/s}$双偏振QPSK信道以$R_s = 32\,\mathrm{GBd}$（含FEC开销）运行。其FEC可纠正$10^{-3}$的纠错前BER。对加性高斯噪声中格雷编码的QPSK，$\mathrm{BER} = Q(\sqrt{\mathrm{SNR}})$，其中$\mathrm{SNR} = E_s/N_0$，$Q(x) = \tfrac12\operatorname{erfc}(x/\sqrt2)$。求所需的SNR和OSNR，以及一条陆地链路的传输距离，该链路采用[[#ex-span]]的参数，但跨段为$80\,\mathrm{km}$、$0.22\,\mathrm{dB/km}$，$\mathrm{NF} = 5.5\,\mathrm{dB}$，每信道$+1\,\mathrm{dBm}$，并为实现代价和非线性留出$4\,\mathrm{dB}$。
::: solution
$Q(\sqrt{\mathrm{SNR}}) = 10^{-3}$需要$\sqrt{\mathrm{SNR}} = 3.09$，所以$\mathrm{SNR} = 9.55$（$9.8\,\mathrm{dB}$）。于是$\mathrm{OSNR} = \mathrm{SNR}\cdot R_s/B_{\mathrm{ref}} = 9.55\times32/12.5 = 24.4$，即$13.9\,\mathrm{dB}$。加上$4\,\mathrm{dB}$的代价，系统必须提供$17.9\,\mathrm{dB}$。

每个跨段损耗$80\times0.22 = 17.6\,\mathrm{dB}$。由[[#eq-osnr-db]]，$58 + 1 - 17.6 - 5.5 - 10\log_{10}N \ge 17.9$要求$10\log_{10}N \le 18.0$，即$N \le 63$个跨段：约$5000\,\mathrm{km}$。实际中非线性以及经过许多上下路节点的滤波把它缩短到$2000$–$4000\,\mathrm{km}$，这是商用$100\,\mathrm{G}$转发器的典型值。采用$64\,\mathrm{GBd}$ 16-QAM的$400\,\mathrm{Gb/s}$信道需要多约$7\,\mathrm{dB}$的OSNR，传输距离为几百到一千千米。
:::
:::

### 容量

把香农公式（[[information-theory/channel-capacity]]）应用于带宽为$B$的双偏振信道，得$C = 2B\log_2(1 + \mathrm{SNR})$。一个$50\,\mathrm{GHz}$时隙在$15\,\mathrm{dB}$的SNR下可以承载$500\,\mathrm{Gb/s}$，而$4.4\,\mathrm{THz}$的C波段约为$44\,\mathrm{Tb/s}$；加上L波段大约加倍。然而，与线性信道不同，光纤的SNR不能靠注入更多功率无限地提高，因为克尔非线性把信号功率变成类似噪声的失真；因此单模光纤的容量在某个最优注入功率处有一个最大值，对于区域距离、在整个低损耗窗口上约为$100\,\mathrm{Tb/s}$。要超越它，研究转向更多波段、多芯光纤和少模光纤（**空分复用**）以及非线性补偿。

::: quiz
在相干接收机中，色度色散由数字滤波器补偿。为什么这在相干接收机中可行，而在直接检测之后却不能以同样的方式实现？
- [ ] 直接检测接收机太慢，无法运行数字滤波器
- [x] 色散是作用于光场的线性相位滤波器；直接检测只测量$\lvert E\rvert^2$，丢弃了求逆所需的相位
- [ ] 色散只影响调相信号
- [ ] 本振在检测之前以光学方式消除了色散
::: solution
色散把场的频谱乘以$e^{j\beta_2\omega^2L/2}$。相干接收机测量复数场，可以乘以其逆。光电二极管对幅度取平方；取平方之后，色散对测得的信号不再是线性运算，能够消除它的相位信息也已丢失。直接检测系统要么用光学方法补偿，要么在发射端预失真，要么接受这一限制。
:::
:::

::: application 光纤到户与数据中心光学
**无源光网络**（PON）用一根光纤为多达$64$户家庭服务：街边的一个无源分光器分配下行光（$1490$或$1577\,\mathrm{nm}$），各户在中心局分配的时隙中轮流发送上行光（$1270$或$1310\,\mathrm{nm}$）。$1{:}64$的分光损耗为$18\,\mathrm{dB}$，决定约$20\,\mathrm{km}$传输距离的是功率预算而不是色散；现有系统承载共享的$10$–$50\,\mathrm{Gb/s}$。在数据中心内部，$400$–$1600\,\mathrm{Gb/s}$的可插拔模块采用每通道$50$–$200\,\mathrm{Gb/s}$的PAM4，在并行光纤或O波段的四到八个CWDM波长上传输，那里色散足够小，除了一个适度的均衡器之外不需要基于DSP的补偿。
:::

::: history
第一批商用光纤系统于1977年由AT&T在芝加哥、由GTE在长滩安装，它们在$850\,\mathrm{nm}$多模光纤上以$45\,\mathrm{Mb/s}$承载电话业务。20世纪80年代初，系统转向$1310\,\mathrm{nm}$的单模光纤，第一条跨大西洋光缆TAT-8（1988）使用$1310\,\mathrm{nm}$的再生器。1987年由南安普顿佩恩（David Payne）的小组和贝尔实验室德苏维尔（Emmanuel Desurvire）的小组报道的掺铒光纤放大器，于1996年随TAT-12/13投入跨洋使用，密集WDM系统在20世纪90年代末随之出现。斯密特（Meint Smit）于1988年提出阵列波导光栅，德拉戈内（Corrado Dragone）于1991年前后在贝尔实验室发展了它。相干检测在20世纪80年代曾被深入研究，但被放大的直接检测所超越；当菊池和朗（Kazuro Kikuchi）等人在21世纪00年代中期证明数字信号处理可以取代光学锁相时，它重新回归，北电网络于2008年推出了商用$40\,\mathrm{Gb/s}$相干转发器。
:::

## 后续内容

本课程剩下的一章[[photonics/photovoltaics]]把同样的半导体物理用于能量而不是信息。这里所用的调制格式、检测理论和编码在[[communication-systems/digital-modulation]]、[[communication-systems/optimal-detection]]和[[information-theory/modern-codes]]中有一般性的论述，WDM和相干MIMO处理在无线领域的对应物见[[communication-systems/wireless-communication]]。放大器链中的噪声累积是[[electronics-2/electronic-noise]]中弗里斯公式的光学类比。

::: summary
- IM/DD系统切换光功率（NRZ OOK、PAM4）；长链路和相干链路使用外调制器，推挽MZM给出无啁啾的$P_{\mathrm{out}} = P_{\mathrm{in}}\cos^2(\pi V/2V_\pi)$。
- 链路必须满足功率预算（注入功率减去损耗和余量后高于灵敏度）和上升时间预算（对NRZ，$\sqrt{\sum t_i^2} \le 0.7/B$）。
- WDM把许多信道放在ITU栅格$193.1\,\mathrm{THz} + n\Delta\nu$上；$100\,\mathrm{GHz} \approx 0.8\,\mathrm{nm}$，C波段可容纳约$88$个$50\,\mathrm{GHz}$信道。
- EDFA以$20$–$35\,\mathrm{dB}$的增益放大整个C（和L）波段；其ASE噪声在每个偏振上的密度为$n_{sp}h\nu(G - 1)$，噪声系数至少为$3\,\mathrm{dB}$。
- 经过$N$个跨段后，$\mathrm{OSNR} = 58 + P_{\mathrm{ch}} - L_{\mathrm{span}} - \mathrm{NF} - 10\log_{10}N$（dB，$0.1\,\mathrm{nm}$）；较短的跨段给出较高的OSNR，非线性限制注入功率。
- 相干接收机恢复两个偏振上的复数场，以数字方式补偿色散和PMD，并允许使用QAM格式；$\mathrm{SNR} = \mathrm{OSNR}\,B_{\mathrm{ref}}/R_s$把光学指标与电指标联系起来。
:::

## 习题

::: exercise ITU栅格 {level=1 check="299792458/(193.1e12+12*100e9)"}
求$100\,\mathrm{GHz}$栅格上ITU信道$n = 12$的真空波长（以米计），以及它与$n = 11$的波长间隔。
::: solution
$\nu = 193.1 + 1.2 = 194.3\,\mathrm{THz}$，所以$\lambda_0 = c/\nu = 1.5429\times10^{-6}\,\mathrm m$（$1542.9\,\mathrm{nm}$）。间隔为$\lambda_0^2\Delta\nu/c = (1.5429\times10^{-6})^2\times10^{11}/3\times10^8 = 0.79\,\mathrm{nm}$。
:::
:::

::: exercise 调制器驱动 {level=1 check="10*log10(cos(pi/4-pi*0.6/4)^2/cos(pi/4+pi*0.6/4)^2)"}
一个偏置在正交点的推挽MZM以$0.6V_\pi$峰峰值的摆幅驱动。求消光比（以dB计）。
::: solution
两个电平为$\cos^2(\pi/4 - 0.15\pi) = \cos^2(0.1\pi) = 0.905$和$\cos^2(0.4\pi) = 0.0955$；比值为$9.47$，即$9.8\,\mathrm{dB}$。
:::
:::

::: exercise ASE功率 {level=1 check="10*log10(2*(10^0.5/2)*6.62607015e-34*193.1e12*99*12.5e9/1e-3)"}
一个增益为$20\,\mathrm{dB}$、噪声系数为$5\,\mathrm{dB}$的EDFA工作在$193.1\,\mathrm{THz}$。求$n_{sp}$以及其输出端在$12.5\,\mathrm{GHz}$带宽内两个偏振的ASE功率（以dBm计）。
::: solution
$F_o = 10^{0.5} = 3.16 = 2n_{sp}$，所以$n_{sp} = 1.58$。$P_{\mathrm{ASE}} = 2n_{sp}h\nu(G - 1)B = 3.16\times1.28\times10^{-19}\times99\times1.25\times10^{10} = 5.0\times10^{-7}\,\mathrm W$，即$-33.0\,\mathrm{dBm}$。一个$0\,\mathrm{dBm}$的信道离开这一个放大器时的OSNR为$33\,\mathrm{dB}$。
:::
:::

::: exercise 上升时间预算 {level=2 check="sqrt(30^2+(3.5*20*1)^2+(0.35/10)^2*1e6)"}
一条$10\,\mathrm{Gb/s}$的O波段链路使用上升时间为$30\,\mathrm{ps}$、谱宽为$1\,\mathrm{nm}$的激光器，$20\,\mathrm{km}$、$\lvert D\rvert \le 3.5\,\mathrm{ps/(nm\cdot km)}$的光纤，以及带宽为$10\,\mathrm{GHz}$的接收机。求系统上升时间（以皮秒计），并判断链路是否满足NRZ预算。
::: solution
$t_{cd} = 3.5\times20\times1 = 70\,\mathrm{ps}$；$t_{rx} = 0.35/10\,\mathrm{GHz} = 35\,\mathrm{ps}$。$t_{\mathrm{sys}} = \sqrt{30^2 + 70^2 + 35^2} = 83.8\,\mathrm{ps}$。限度为$0.7/10\,\mathrm{Gb/s} = 70\,\mathrm{ps}$：由于光源谱宽，预算不满足。DFB激光器（有效$\Delta\lambda \approx 0.1\,\mathrm{nm}$）给出$t_{cd} = 7\,\mathrm{ps}$和$t_{\mathrm{sys}} = 47\,\mathrm{ps}$，可以通过。
:::
:::

::: exercise 链路之后的OSNR {level=2 check="58+2-22-6-10*log10(10)"}
十个$100\,\mathrm{km}$、$0.22\,\mathrm{dB/km}$的跨段由噪声系数为$6\,\mathrm{dB}$的EDFA放大；注入功率为每信道$+2\,\mathrm{dBm}$。求OSNR（以dB计，$0.1\,\mathrm{nm}$）。
::: solution
$L_{\mathrm{span}} = 22\,\mathrm{dB}$。$\mathrm{OSNR} = 58 + 2 - 22 - 6 - 10 = 22\,\mathrm{dB}$。
:::
:::

::: exercise 由OSNR求SNR {level=2 check="16-10*log10(64/12.5)"}
一个$64\,\mathrm{GBd}$双偏振信号以$0.1\,\mathrm{nm}$中$16\,\mathrm{dB}$的OSNR被接收。求其SNR（以dB计），推导换算公式，并判断16-QAM（在FEC门限处约需$16.5\,\mathrm{dB}$ SNR）或QPSK（约$9.8\,\mathrm{dB}$）是否可行。
::: solution
设$P$为信号总功率，$N_0$为每个偏振的ASE密度。$\mathrm{OSNR} = P/(2N_0B_{\mathrm{ref}})$。在接收机中，每个偏振携带$P/2$，其匹配滤波器带宽中的噪声为$N_0R_s$，所以$\mathrm{SNR} = P/(2N_0R_s) = \mathrm{OSNR}\,B_{\mathrm{ref}}/R_s$。这里$\mathrm{SNR} = 16 - 10\log_{10}(64/12.5) = 16 - 7.1 = 8.9\,\mathrm{dB}$。在这一OSNR下，两种格式在$64\,\mathrm{GBd}$下都不可行；QPSK还需要$0.9\,\mathrm{dB}$，16-QAM还需要$7.6\,\mathrm{dB}$。把符号率减半到$32\,\mathrm{GBd}$使SNR升高到$11.9\,\mathrm{dB}$，对QPSK足够了。
:::
:::

::: exercise 需要数字补偿的色散 {level=2}
一个$1550\,\mathrm{nm}$的$32\,\mathrm{GBd}$相干信号经过$1000\,\mathrm{km}$、$D = 17\,\mathrm{ps/(nm\cdot km)}$的光纤。估算信号带宽内到达时间的展宽、每个符号被抹开到的符号数，以及在每符号两个样本下数字补偿滤波器的长度。
::: solution
信号约占$R_s = 32\,\mathrm{GHz}$，即$\Delta\lambda = \lambda_0^2R_s/c = 0.256\,\mathrm{nm}$。时延展宽为$\lvert D\rvert L\Delta\lambda = 17\times1000\times0.256 = 4360\,\mathrm{ps}$，即$4.36\,\mathrm{ns}\times32\,\mathrm{GBd} = 140$个符号。滤波器必须覆盖这一范围：在每符号两个样本下约为$280$个抽头，用频域中的FFT高效实现。对一条$10\,000\,\mathrm{km}$的跨太平洋链路，要多十倍——几千个抽头，对现代DSP芯片仍是常规工作。
:::
:::

::: exercise 放大器链的增益与噪声系数 {level=3}
两个放大器级联，中间有损耗$\mathcal L$（一个小于一的倍数）：增益为$G_1$、$G_2$，噪声系数为$F_1$、$F_2$。(a) 利用[[#eq-ase]]以及ASE作为独立噪声相加这一事实，证明对大增益，级联有$F \approx F_1 + F_2/(G_1\mathcal L)$——这是弗里斯公式的光学版本。(b) 一个两级EDFA的第一级增益为$15\,\mathrm{dB}$、NF为$4\,\mathrm{dB}$，中间有损耗为$3\,\mathrm{dB}$的隔离器和增益平坦滤波器，第二级增益为$15\,\mathrm{dB}$、NF为$7\,\mathrm{dB}$。求总增益和噪声系数（以dB计）。
::: hint
把第二个放大器的ASE除以$G_1\mathcal L$，折算到第一个放大器的输入端。
:::
::: solution
(a) 输出端的ASE密度为$S = \tfrac12F_1h\nu G_1\cdot\mathcal LG_2 + \tfrac12F_2h\nu G_2$（利用$n_{sp}(G - 1) \approx \tfrac12FG$）。除以总增益$G_1\mathcal LG_2$把它折算到输入端，得$\tfrac12h\nu[F_1 + F_2/(G_1\mathcal L)]$，这就是噪声系数为$F = F_1 + F_2/(G_1\mathcal L)$的单个放大器的ASE。

(b) 增益：$15 - 3 + 15 = 27\,\mathrm{dB}$。$F_1 = 2.51$，$F_2 = 5.01$，$G_1\mathcal L = 10^{1.2} = 15.85$。$F = 2.51 + 5.01/15.85 = 2.83$，即$4.5\,\mathrm{dB}$。噪声大的第二级只多花$0.5\,\mathrm{dB}$，因为第一级的增益使其噪声占主导。这就是为什么有损耗的滤波器放在两级之间而不是输入端——放在输入端时，它的$3\,\mathrm{dB}$会直接加到噪声系数上。
:::
:::

::: exercise 设计WDM城域环网 {level=3}
一个城域WDM网络必须在最坏情况下$600\,\mathrm{km}$的路径上承载$40$个$100\,\mathrm{Gb/s}$ DP-QPSK信道（所需OSNR为$13.9\,\mathrm{dB}$，另加$5\,\mathrm{dB}$代价），途经$6$个可重构上下路节点，每个节点有$12\,\mathrm{dB}$损耗，必须由一个额外的放大器补偿。光纤损耗为$0.25\,\mathrm{dB/km}$，NF $= 5.5\,\mathrm{dB}$。(a) 选择每信道$+1\,\mathrm{dBm}$的注入功率，把节点放大器当作损耗为$12\,\mathrm{dB}$的额外跨段，求满足OSNR目标的最长跨段长度。(b) 每个EDFA必须提供多大的总输出功率？
::: hint
来自不同损耗跨段的噪声以线性单位相加：$1/\mathrm{OSNR} = \sum_i F_oh\nu G_iB_{\mathrm{ref}}/P_{\mathrm{ch}}$。
:::
::: solution
(a) 目标为$18.9\,\mathrm{dB}$，即$1/\mathrm{OSNR} \le 10^{-1.89} = 0.0129$。补偿损耗$G$的一个放大器贡献$F_oh\nu GB_{\mathrm{ref}}/P_{\mathrm{ch}} = 10^{(-58 - 1 + 5.5)/10}G = 4.47\times10^{-6}G$。六个节点放大器（$G = 10^{1.2} = 15.85$）贡献$6\times7.08\times10^{-5} = 4.25\times10^{-4}$。剩余的预算$0.0129 - 0.0004 = 0.0125$留给$N = 600/L_s$个光纤跨段：$(600/L_s)\times4.47\times10^{-6}\times10^{0.025L_s} \le 0.0125$。试算：$L_s = 80\,\mathrm{km}$给出$7.5\times4.47\times10^{-6}\times10^{2.0} = 3.35\times10^{-3}$，可以；$L_s = 100\,\mathrm{km}$：$6\times4.47\times10^{-6}\times316 = 8.5\times10^{-3}$，可以；$L_s = 110\,\mathrm{km}$：$5.45\times4.47\times10^{-6}\times562 = 0.0137$，太大。所以跨段可达约$105\,\mathrm{km}$；稳妥的设计采用$80\,\mathrm{km}$，此时$1/\mathrm{OSNR} = 3.78\times10^{-3}$（$24.2\,\mathrm{dB}$），为老化和非线性保留了超过$5\,\mathrm{dB}$的余量。

(b) $40$个$+1\,\mathrm{dBm}$的信道，每个放大器为$1 + 10\log_{10}40 = 17\,\mathrm{dBm}$（$50\,\mathrm{mW}$），这是标准的EDFA输出；$980\,\mathrm{nm}$泵浦必须提供大约两倍于此的功率。
:::
:::
