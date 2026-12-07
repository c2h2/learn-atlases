用$20\,\mathrm m$长的同轴电缆把信号发生器连接到示波器，并沿电缆送出一个快速阶跃。若远端开路，近端的示波器先显示该阶跃，接着$200\,\mathrm{ns}$内什么也没有，然后一个同样大小的第二个阶跃返回：信号传到开路端并被反射了回来。在远端接一个$50\,\Omega$电阻，回波就消失了。把电阻换成短路，回波又出现，但被倒相，抵消了原来的阶跃。没有任何由电阻、电容和电感组成的集总电路会这样表现。这根电缆是一条**传输线**：一种引导电磁波的结构，沿着它，电压和电流也都是波。

每一条高速数字互连、每一个射频和微波电路、每一个天线馈线、每一根有线电视电缆和以太网电缆，以及每一条长距离输电线路，都是传输线。本章从一个分布参数电路模型出发发展传输线理论，模型的参数是前面各章计算过的单位长度电容、电感、电阻和电导。电报方程引出波动解、特性阻抗和传播常数。给传输线接上终端，就得到反射系数、驻波以及输入阻抗公式，该公式的图解形式就是**史密斯圆图**。最后，我们用反射图（bounce diagram）在时域中追踪脉冲，这正是信号完整性工程师思考电路板上反射的方式。[[electromagnetics/plane-waves]]和[[electromagnetics/reflection-refraction]]中的平面波概念在这里几乎逐字重现，相量则是[[circuits-2/sinusoids-phasors]]中的相量。

## 分布参数模型

**TEM传输线**由两根（或更多）平行导体及隔开它们的电介质组成：同轴电缆、平行双线或双绞线、接地平面上方的微带线、埋在两个平面之间的带状线。它的场垂直于传播方向，并且在每个横截面上都具有[[electromagnetics/conductors-dielectrics]]和[[electromagnetics/magnetostatics]]中静态场的形状：处于不同电位的两导体之间的电场，以及等值反向电流的磁场。这使得可以用四个单位长度参数来描述传输线。

::: definition 传输线参数 {#def-line-params}
均匀双导体传输线由以下参数表征：

- $R'$（$\Omega/\mathrm m$）：两根导体单位长度的串联电阻；
- $L'$（$\mathrm{H/m}$）：单位长度的串联电感，来自导体之间的磁通；
- $G'$（$\mathrm{S/m}$）：单位长度的并联电导，来自电介质中的损耗；
- $C'$（$\mathrm{F/m}$）：导体之间单位长度的并联电容。

长度为$\Delta z$的一小段被模拟为串联电阻$R'\Delta z$和电感$L'\Delta z$，后接并联电导$G'\Delta z$和电容$C'\Delta z$。
:::

对于常见的几何结构（导体半径$a$、$b$，或导线半径$a$与间距$D$，电介质$\epsilon$、$\mu$，导体表面电阻$R_s$见[[electromagnetics/plane-waves#def-skin-depth]]）：

| 参数 | 同轴线 | 平行双线（$D\gg a$） | 平行板（宽$w$，间距$d$） |
|---|---|---|---|
| $L'$ | $\dfrac{\mu}{2\pi}\ln\dfrac ba$ | $\dfrac\mu\pi\ln\dfrac Da$ | $\dfrac{\mu d}{w}$ |
| $C'$ | $\dfrac{2\pi\epsilon}{\ln(b/a)}$ | $\dfrac{\pi\epsilon}{\ln(D/a)}$ | $\dfrac{\epsilon w}{d}$ |
| $R'$（高频） | $\dfrac{R_s}{2\pi}\left(\dfrac1a + \dfrac1b\right)$ | $\dfrac{R_s}{\pi a}$ | $\dfrac{2R_s}{w}$ |
| $G'$ | $\dfrac{\sigma}{\epsilon}C'$或$\omega C'\tan\delta$ | 同左 | 同左 |

电感和电容已在[[electromagnetics/induction-inductance]]和[[electromagnetics/conductors-dielectrics]]中推导；$R'$来自在相对表面上一个趋肤深度内流动的电流，$G'$来自[[electromagnetics/conductors-dielectrics#eq-rc]]。在所有情形下都有$L'C' = \mu\epsilon$，这是均匀电介质中TEM传输线的普遍性质。

### 电报方程

对$z$与$z + \Delta z$之间长度为$\Delta z$的一段应用基尔霍夫定律，两导体之间的电压为$v(z,t)$，上导体中的电流为$i(z,t)$（经下导体返回）。绕该段的KVL和其输出节点处的KCL给出

$$
v(z,t) - v(z+\Delta z,t) = R'\Delta z\,i + L'\Delta z\,\frac{\partial i}{\partial t}, \qquad i(z,t) - i(z+\Delta z,t) = G'\Delta z\,v + C'\Delta z\,\frac{\partial v}{\partial t} .
$$

除以$\Delta z$并令$\Delta z\to0$：

::: theorem 电报方程 {#thm-telegrapher}
$$
-\frac{\partial v}{\partial z} = R'i + L'\frac{\partial i}{\partial t}, \qquad -\frac{\partial i}{\partial z} = G'v + C'\frac{\partial v}{\partial t} .
$$ {#eq-telegrapher}

在相量形式下，令$v = \mathrm{Re}[V(z)e^{j\omega t}]$，$i = \mathrm{Re}[I(z)e^{j\omega t}]$，

$$
-\frac{\mathrm dV}{\mathrm dz} = (R' + j\omega L')I, \qquad -\frac{\mathrm dI}{\mathrm dz} = (G' + j\omega C')V .
$$ {#eq-telegrapher-phasor}
:::

推导对只有$\Delta z$长的一段使用了KVL，这是合理的，因为无论频率多高，这一段在电气上都很小。同样的方程也可以从传输线TEM模的麦克斯韦方程组严格推出。

## 传输线上的波

对第一个相量方程求导并代入第二个，得

$$
\frac{\mathrm d^2V}{\mathrm dz^2} = \gamma^2V, \qquad \gamma = \alpha + j\beta = \sqrt{(R' + j\omega L')(G' + j\omega C')} ,
$$ {#eq-gamma-line}

其解为$V(z) = V_0^+e^{-\gamma z} + V_0^-e^{+\gamma z}$：一个正向波和一个反向波。电流由第一个电报方程得出，$I = -\frac{1}{R'+j\omega L'}\frac{\mathrm dV}{\mathrm dz}$。

::: definition 特性阻抗与传播常数 {#def-z0}
均匀传输线上的通解为

$$
V(z) = V_0^+e^{-\gamma z} + V_0^-e^{\gamma z}, \qquad I(z) = \frac{V_0^+}{Z_0}e^{-\gamma z} - \frac{V_0^-}{Z_0}e^{\gamma z} ,
$$ {#eq-line-solution}

其中**特性阻抗**为

$$
Z_0 = \sqrt{\frac{R' + j\omega L'}{G' + j\omega C'}} ,
$$

即任一单独行波中电压与电流之比。对**无损耗**传输线（$R' = G' = 0$），$\gamma = j\beta$，其中$\beta = \omega\sqrt{L'C'}$，相速为$u_p = 1/\sqrt{L'C'}$，而$Z_0 = \sqrt{L'/C'}$为实数。
:::

反向电流中的负号表明，对正电压，反向波携带沿$-z$方向的电流：这与反射平面波中$\mathbf H$的符号翻转相同。$Z_0$不是消耗功率的电阻；它是波在传播时所“看到”的阻抗，以$Z_0$端接的任意长度的传输线，在其输入端看起来就像一个电阻$Z_0$。与平面波的类比是精确的：$V\leftrightarrow E$，$I\leftrightarrow H$，$Z_0\leftrightarrow\eta$，并且对无损耗TEM传输线$u_p = 1/\sqrt{\mu\epsilon}$，即平面波在该电介质中的速度。

在时域中，无损耗电报方程合并为波动方程$\partial^2v/\partial z^2 = L'C'\,\partial^2v/\partial t^2$，其达朗贝尔解为$v = v^+(t - z/u_p) + v^-(t + z/u_p)$，$i = [v^+ - v^-]/Z_0$：任意形状的脉冲都无失真地传播。

::: example 同轴电缆 {#ex-rg58-line}
[[electromagnetics/induction-inductance#ex-coax-l]]中的RG-58电缆有$L' = 0.237\,\mathrm{\mu H/m}$，$C' = 105\,\mathrm{pF/m}$，内半径$0.45\,\mathrm{mm}$，外半径$1.475\,\mathrm{mm}$，铜导体，聚乙烯电介质的$\tan\delta = 2\times10^{-4}$。求$Z_0$、$u_p$、每米时延，以及$100\,\mathrm{MHz}$时由导体损耗和介质损耗引起的衰减。
::: solution
$Z_0 = \sqrt{L'/C'} = 47.5\,\Omega$，$u_p = 1/\sqrt{L'C'} = 2.00\times10^8\,\mathrm{m/s}$（$0.67c$，即聚乙烯电缆的**速度因子**），时延为$5.0\,\mathrm{ns/m}$，所以引言中$20\,\mathrm m$电缆的往返时间为$200\,\mathrm{ns}$。

对低损耗传输线（$R'\ll\omega L'$，$G'\ll\omega C'$），把[[#eq-gamma-line]]作二项式展开，得

$$
\alpha\approx\frac{R'}{2Z_0} + \frac{G'Z_0}{2} .
$$ {#eq-alpha-line}

在$100\,\mathrm{MHz}$时，$R_s = \sqrt{\pi f\mu_0/\sigma} = 2.61\,\mathrm{m\Omega}$，且

$$
R' = \frac{R_s}{2\pi}\left(\frac{1}{0.45\times10^{-3}} + \frac{1}{1.475\times10^{-3}}\right) = 1.20\,\Omega/\mathrm m, \qquad \alpha_c = \frac{1.20}{2(47.5)} = 0.0127\,\mathrm{Np/m}.
$$

对电介质，$G' = \omega C'\tan\delta = 1.32\times10^{-5}\,\mathrm{S/m}$，$\alpha_d = G'Z_0/2 = 3.1\times10^{-4}\,\mathrm{Np/m}$。总衰减为$0.0130\,\mathrm{Np/m}$，即$0.113\,\mathrm{dB/m}$或每$100\,\mathrm m$为$11\,\mathrm{dB}$，几乎全是导体损耗。RG-58的数据手册在这个频率下给出约$15$–$17\,\mathrm{dB/100\,m}$：编织外导体和绞合内导体的损耗比光滑的实心铜大。导体损耗按$\sqrt f$增长，介质损耗按$f$增长，所以在微波频率下介质损耗最终占主导。
:::
:::

::: remark 无失真传输线
对有损耗传输线，$\alpha$和相速$\omega/\beta$一般都依赖于频率，所以脉冲会展宽并改变形状。亥维赛（Oliver Heaviside）在1887年注意到，若$R'/L' = G'/C'$，则$\gamma = \sqrt{R'G'} + j\omega\sqrt{L'C'}$精确成立：衰减与频率无关，速度为常数。这样的**无失真**传输线使信号衰减而不使其失真。真实的电话电缆有$R'/L'\gg G'/C'$，补救办法是每隔一两公里插入**加感线圈**以增加串联电感，这使长途电话从大约1900年起成为可能，直到数字传输取而代之。
:::

### 微带线

在电路板上，常用的传输线是**微带线**：在厚度为$h$、介电常数为$\epsilon_r$的介质基板上的一条宽为$w$的铜走线，基板下方是接地平面。一部分场在基板中，一部分在上方的空气中，所以这种模式只是准TEM的，它表现得好像传输线中填充了**有效介电常数**$\epsilon_{\text{eff}}$介于$1$与$\epsilon_r$之间的均匀媒质。对场求解器结果的闭式拟合是标准做法；对$w/h\ge1$（Hammerstad 和 Jensen 公式的简化形式），

$$
\epsilon_{\text{eff}} = \frac{\epsilon_r + 1}{2} + \frac{\epsilon_r - 1}{2}\left(1 + \frac{12h}{w}\right)^{-1/2}, \qquad
Z_0 = \frac{120\pi}{\sqrt{\epsilon_{\text{eff}}}\left[w/h + 1.393 + 0.667\ln(w/h + 1.444)\right]}\ \Omega ,
$$ {#eq-microstrip}

对薄铜层其精度约为$1\,\%$。走线越宽，$Z_0$越低，因为$C'$增大而$L'$减小。

::: example 设计50 Ω微带线 {#ex-microstrip-design}
求在$\epsilon_r = 4.4$、$h = 1.6\,\mathrm{mm}$的FR-4上$50\,\Omega$微带线的走线宽度，以及$2\,\mathrm{GHz}$时四分之一波长段的长度。
::: solution
用迭代法从[[#eq-microstrip]]解出$w/h$。在$w/h = 1.9$时：$\epsilon_{\text{eff}} = 2.7 + 1.7(1 + 6.316)^{-1/2} = 3.329$，$Z_0 = 376.7/(1.8245\times[1.9 + 1.393 + 0.667\ln3.344]) = 50.4\,\Omega$。在$w/h = 2.0$时，$Z_0 = 48.9\,\Omega$。插值（或二分）得$w/h = 1.93$，$\epsilon_{\text{eff}} = 3.33$，所以$w = 1.93\times1.6 = 3.08\,\mathrm{mm}$。

$2\,\mathrm{GHz}$时的导波波长为$\lambda = c/(f\sqrt{\epsilon_{\text{eff}}}) = 0.15/1.826 = 82.1\,\mathrm{mm}$，所以四分之一波长段长$20.5\,\mathrm{mm}$。实际上，层压板的$\epsilon_r$在不同批次之间、随频率都会有百分之几的变化，所以设计者采用制造商在工作频率下给出的数值，并用场求解器核对；在薄的多层板上（$h\approx0.1$–$0.2\,\mathrm{mm}$），同样的$50\,\Omega$只需要零点几毫米宽的走线。
:::
:::

## 端接传输线

现在在传输线末端接上负载阻抗$Z_L$。方便的做法是把负载放在$z = 0$处，传输线位于$z < 0$，并用$\ell = -z$表示从负载往回量的距离。我们讨论无损耗传输线；对有损耗传输线，把$j\beta$换成$\gamma$即可。

::: theorem 负载处的反射 {#thm-load-reflection}
在端接特性阻抗为$Z_0$的传输线的负载$Z_L$处，反射电压波与入射电压波之比为

$$
\Gamma_L = \frac{V_0^-}{V_0^+} = \frac{Z_L - Z_0}{Z_L + Z_0} .
$$ {#eq-gamma-load}

在离负载距离$\ell$处，反射系数为$\Gamma(\ell) = \Gamma_Le^{-2j\beta\ell}$，电压和电流为

$$
V = V_0^+e^{j\beta\ell}\left(1 + \Gamma_Le^{-2j\beta\ell}\right), \qquad I = \frac{V_0^+}{Z_0}e^{j\beta\ell}\left(1 - \Gamma_Le^{-2j\beta\ell}\right).
$$
:::

::: proof
在$z = 0$处，线上电压和电流必须满足负载的伏安关系$V(0) = Z_LI(0)$。由[[#eq-line-solution]]在$z = 0$处：$V_0^+ + V_0^- = (Z_L/Z_0)(V_0^+ - V_0^-)$。解出$V_0^-/V_0^+$，得到[[#eq-gamma-load]]。在[[#eq-line-solution]]中代入$z = -\ell$并提出因子$V_0^+e^{j\beta\ell}$，就得到$V$和$I$的表达式；该点处反向项与正向项之比为$\Gamma_Le^{-2j\beta\ell}$。
:::

这个公式与平面波垂直入射时的公式（[[electromagnetics/reflection-refraction#thm-normal]]）相同，只需令$\eta_2\to Z_L$，$\eta_1\to Z_0$。它的几个关键情形：

- **匹配负载**，$Z_L = Z_0$：$\Gamma_L = 0$，无反射，纯行波。
- **短路**，$Z_L = 0$：$\Gamma_L = -1$。
- **开路**，$Z_L\to\infty$：$\Gamma_L = +1$。
- **纯电抗负载**：$\abs{\Gamma_L} = 1$；全部功率被反射，带有相移。
- 任何无源负载都有$\abs{\Gamma_L}\le1$。

驻波图样$\abs{V(\ell)} = \abs{V_0^+}\abs{1 + \Gamma_Le^{-2j\beta\ell}}$的最大值为$\abs{V_0^+}(1 + \abs{\Gamma_L})$，最小值为$\abs{V_0^+}(1 - \abs{\Gamma_L})$，两者相距四分之一波长，**电压驻波比**（VSWR）为$s = (1 + \abs{\Gamma_L})/(1 - \abs{\Gamma_L})$，与[[electromagnetics/reflection-refraction#def-swr]]完全相同。

::: widget plot
f: sqrt(1 + g^2 + 2*g*cos(4*pi*x + p)); 1 + g; 1 - g
x: -1, 0
y: 0, 2.1
sliders: g=0.447:0:1:0.001; p=0.4636:-3.1416:3.1416:0.01
labels: \lvert V\rvert/\lvert V_0^+\rvert; 1+\lvert\Gamma_L\rvert; 1-\lvert\Gamma_L\rvert
caption: 无损耗传输线上的电压驻波图样，位置以波长计，负载在$0$处，负载反射系数为$\Gamma_L = g\,e^{jp}$。初始值（$g = 0.447$，$p = 0.464\,\mathrm{rad} = 26.6^\circ$）对应[[#ex-zin]]中的$100 + j50\,\Omega$负载。图样每半个波长重复一次。改变$p$：图样沿传输线滑动，所以最小值的位置测出$\Gamma_L$的相位，最大值与最小值之比测出它的模。令$g = 0$得到匹配线，令$g = 1$得到短路（$p = \pi$）或开路（$p = 0$）。
:::

### 功率与失配

传向负载的时间平均功率等于入射功率减去反射功率：

$$
P_L = \frac{\abs{V_0^+}^2}{2Z_0}\left(1 - \abs{\Gamma_L}^2\right) .
$$ {#eq-power-line}

工程师用对数刻度描述失配：**回波损耗**$\mathrm{RL} = -20\log_{10}\abs{\Gamma_L}$（以分贝计；越大越好）和**失配损耗**$-10\log_{10}(1 - \abs{\Gamma_L}^2)$。$20\,\mathrm{dB}$的回波损耗（$\abs\Gamma = 0.1$，VSWR $1.22$）是射频端口的典型指标；它只使传输功率损失$0.04\,\mathrm{dB}$。

### 输入阻抗

离负载距离$\ell$处的比值$V/I$，就是在该处向传输线看进去的阻抗，即接在该点的信号源所看到的阻抗。

::: theorem 端接传输线的输入阻抗 {#thm-zin}
特性阻抗为$Z_0$、长度为$\ell$、端接$Z_L$的无损耗传输线的输入阻抗为

$$
Z_{\text{in}} = Z_0\,\frac{Z_L + jZ_0\tan\beta\ell}{Z_0 + jZ_L\tan\beta\ell} = Z_0\,\frac{1 + \Gamma_Le^{-2j\beta\ell}}{1 - \Gamma_Le^{-2j\beta\ell}} .
$$ {#eq-zin}

对有损耗传输线，把$\tan\beta\ell$换成$\tanh\gamma\ell$并吸收掉$j$：$Z_{\text{in}} = Z_0\,(Z_L + Z_0\tanh\gamma\ell)/(Z_0 + Z_L\tanh\gamma\ell)$。
:::

::: proof
第二种形式就是[[#thm-load-reflection]]中$V$与$I$之比。对第一种形式，在$V = V_0^+e^{j\beta\ell} + V_0^-e^{-j\beta\ell}$和$Z_0I = V_0^+e^{j\beta\ell} - V_0^-e^{-j\beta\ell}$中写出$e^{\pm j\beta\ell} = \cos\beta\ell \pm j\sin\beta\ell$，代入$V_0^- = \Gamma_LV_0^+$（其中$\Gamma_L = (Z_L - Z_0)/(Z_L + Z_0)$），分子分母同乘以$(Z_L + Z_0)$，再同除以$\cos\beta\ell$：

$$
\frac{V}{I} = Z_0\frac{(Z_L + Z_0)e^{j\beta\ell} + (Z_L - Z_0)e^{-j\beta\ell}}{(Z_L + Z_0)e^{j\beta\ell} - (Z_L - Z_0)e^{-j\beta\ell}} = Z_0\frac{2Z_L\cos\beta\ell + 2jZ_0\sin\beta\ell}{2Z_0\cos\beta\ell + 2jZ_L\sin\beta\ell},
$$

这就是[[#eq-zin]]。
:::

输入阻抗每半个波长（$\beta\ell = \pi$）重复一次，若干长度给出简单而重要的结果：

- **半波长线**，$\ell = \lambda/2$：$Z_{\text{in}} = Z_L$。在该频率下传输线是透明的。
- **四分之一波长线**，$\ell = \lambda/4$：$Z_{\text{in}} = Z_0^2/Z_L$。它把负载阻抗倒置：短路变成开路，反之亦然。
- **短路线**（$Z_L = 0$）：$Z_{\text{in}} = jZ_0\tan\beta\ell$，是纯电抗，$\ell < \lambda/4$时为感性。
- **开路线**（$Z_L\to\infty$）：$Z_{\text{in}} = -jZ_0\cot\beta\ell$，$\ell < \lambda/4$时为容性。

因此，短路或开路传输线的短段，称为**短截线**（枝节），在微波频率下被用作电感和电容，那里集总元件损耗太大或寄生效应太严重；而四分之一波长短路短截线在其设计频率下呈现开路，被用作不扰动传输线的支撑。

::: widget plot
f: tan(2*pi*x); -1/tan(2*pi*x)
x: 0, 1
y: -5, 5
labels: X_{\text{in}}/Z_0\ \text{(短路)}; X_{\text{in}}/Z_0\ \text{(开路)}
vlines: 0.25; 0.5; 0.75
caption: 短路和开路无损耗传输线的归一化输入电抗随长度（以波长计）的变化。短于$\lambda/4$的短路短截线是感性的，开路短截线是容性的；在$\lambda/4$处两者互换，短路线看起来像开路（并联谐振），开路线像短路（串联谐振）。一切每隔$\lambda/2$重复。真实的短截线有损耗，这使无穷大的峰值变成很大但有限的电阻。
:::

::: example 失配负载的输入阻抗 {#ex-zin}
一条$50\,\Omega$无损耗传输线端接$Z_L = 100 + j50\,\Omega$。求$\Gamma_L$、VSWR、回波损耗、$0.1\lambda$长传输线的输入阻抗，以及入射波峰值为$V_0^+ = 10\,\mathrm V$时送到负载的功率。
::: solution
$$
\Gamma_L = \frac{100 + j50 - 50}{100 + j50 + 50} = \frac{50 + j50}{150 + j50} = 0.4 + j0.2 = 0.447\angle26.6^\circ .
$$

VSWR为$s = 1.447/0.553 = 2.62$，回波损耗为$-20\log_{10}0.447 = 7.0\,\mathrm{dB}$，匹配很差。$\beta\ell = 2\pi(0.1) = 36^\circ$，$\tan\beta\ell = 0.7265$，于是

$$
Z_{\text{in}} = 50\,\frac{100 + j50 + j50(0.7265)}{50 + j(100 + j50)(0.7265)} = 50\,\frac{100 + j86.3}{13.68 + j72.65} = 69.9 - j55.7\,\Omega .
$$

一个感性负载在十分之一波长之外看起来是容性的：传输线变换阻抗，在电缆输入端读出的阻抗若不考虑电缆就毫无意义（正因为如此，网络分析仪要在测试电缆末端进行校准）。送到负载的功率为$P_L = (10^2/(2\times50))(1 - 0.2) = 0.80\,\mathrm W$，入射功率为$1.0\,\mathrm W$。
:::
:::

### 四分之一波长匹配

在传输线$Z_0$与电阻性负载$R_L$之间接入一段特性阻抗为$Z_1$的四分之一波长线，其输入端呈现$Z_1^2/R_L$。选取

$$
Z_1 = \sqrt{Z_0R_L}
$$ {#eq-qw}

使它等于$Z_0$：这就是**四分之一波长变换器**，它是[[electromagnetics/reflection-refraction#ex-ar-coating]]中增透膜在传输线上的对应物。它在一个频率上精确匹配，并在一个频带内近似匹配，$R_L/Z_0$越接近$1$，这个频带越宽；级联几段可以进一步展宽频带。复数负载先沿传输线移到一个电阻性的点（电压最大点或最小点，那里$Z_{\text{in}}$为$sZ_0$或$Z_0/s$）并在那里匹配，或者用[[rf-microwave/impedance-matching]]中的方法以短截线和集总元件进行匹配。

::: example 匹配电阻性负载 {#ex-qw-design}
一副$100\,\Omega$天线必须在$2\,\mathrm{GHz}$下由[[#ex-microstrip-design]]中FR-4板上的$50\,\Omega$微带线馈电。设计一个四分之一波长变换器，并求没有它时$50\,\Omega$线上的VSWR。
::: solution
$Z_1 = \sqrt{50\times100} = 70.7\,\Omega$。在这种基板上对$70.7\,\Omega$求解[[#eq-microstrip]]，得到较窄的走线，$w/h\approx1.0$（$w\approx1.6\,\mathrm{mm}$），$\epsilon_{\text{eff}}\approx3.2$，所以四分之一波长约为$c/(4f\sqrt{3.2}) = 21\,\mathrm{mm}$（比在$50\,\Omega$线上略长，因为在基板中的场较少）。没有变换器时，$\Gamma_L = 50/150 = 1/3$，VSWR为$(4/3)/(2/3) = 2.0$，$11\,\%$的功率被反射；有了它，$2\,\mathrm{GHz}$处的反射为零，并在中心频率约$\pm18\,\%$的范围内保持$\abs\Gamma = 0.1$以下。
:::
:::

::: quiz
一条恰好四分之一波长长的$50\,\Omega$传输线终端短路。它在输入端呈现什么阻抗？
- [ ] $0\,\Omega$
- [ ] $50\,\Omega$
- [x] 开路
- [ ] $j50\,\Omega$
::: solution
四分之一波长线给出$Z_{\text{in}} = Z_0^2/Z_L$，当$Z_L\to0$时它趋于无穷大。等价地，$jZ_0\tan(\pi/2)\to\infty$。负载处的短路是电压波节，往回四分之一波长处电压最大、电流为零。
:::
:::

## 史密斯圆图

输入阻抗公式手算起来很繁琐，其结构也隐藏在正切函数之中。[[#eq-zin]]的第二种形式揭示了这个结构：沿无损耗传输线移动只是旋转反射系数，$\Gamma(\ell) = \Gamma_Le^{-2j\beta\ell}$，而阻抗是$\Gamma$的一个固定函数。把所有阻抗对传输线归一化，$z = Z/Z_0 = r + jx$；于是

$$
\Gamma = \frac{z - 1}{z + 1}, \qquad z = \frac{1 + \Gamma}{1 - \Gamma} .
$$ {#eq-z-gamma}

::: definition 史密斯圆图 {#def-smith}
**史密斯圆图**是单位圆$\abs\Gamma\le1$内的复$\Gamma$平面，上面叠加了等归一化电阻$r$线和等归一化电抗$x$线在[[#eq-z-gamma]]下的像。等$r$线变成圆心在$\bigl(r/(1+r), 0\bigr)$、半径为$1/(1+r)$的圆；等$x$线变成圆心在$(1, 1/x)$、半径为$1/\abs x$的圆弧。
:::

每个无源阻抗都是单位圆内的一个点。圆心是匹配点$z = 1$；水平轴的左端是短路点（$\Gamma = -1$），右端是开路点（$\Gamma = +1$）；上半平面是感性的，下半平面是容性的。**向信号源方向**移动距离$\ell$，会使该点绕圆心顺时针旋转$2\beta\ell$，每半个波长转一整圈；以圆心为中心的圆是等$\abs\Gamma$圆，因而也是等VSWR圆，VSWR可以在该圆与右侧水平轴的交点处读出（那里$r = s$）。导纳通过旋转半圈求得，因为$\Gamma\to-\Gamma$把$z$变成$1/z$，这就是为什么该圆图对并联元件同样有用。

::: widget complexmap
f: (z - 1)/(z + 1)
mode: grid
x: 0, 5
y: -5, 5
caption: 作为保角映射的史密斯圆图。左图是归一化阻抗平面的右半平面，$z = r + jx$，$r\ge0$；右图是它的像$\Gamma = (z-1)/(z+1)$。竖直网格线（$r$ = 常数）变成全都在$\Gamma = 1$处相切的圆；水平线（$x$ = 常数）变成过同一点的圆弧。拖动左图中的十字：点$z = 2 + j1$（[[#ex-zin]]中的负载）映射到$\Gamma = 0.4 + j0.2$。由于映射是保角的，网格的直角得以保持。
:::

::: example 读史密斯圆图 {#ex-smith}
用圆图的构造重做[[#ex-zin]]：$50\,\Omega$传输线上$z_L = 2 + j1$，$\ell = 0.1\lambda$。
::: solution
负载点是$r = 2$圆与$x = 1$圆弧的交点，位于$\Gamma_L = 0.4 + j0.2$，离圆心的半径为$0.447$。向信号源方向移动$0.1\lambda$，使它顺时针旋转$2\beta\ell = 72^\circ$，从$26.6^\circ$转到$-45.4^\circ$：$\Gamma = 0.447\angle-45.4^\circ = 0.314 - j0.318$。圆图上该处的网格读数为$z\approx1.40 - j1.11$，即$Z_{\text{in}} = 70 - j56\,\Omega$，与计算一致。过负载点的圆与正实轴相交于$r = 2.62$，这就是VSWR。电压最大点在该圆与右侧轴相交处，从负载向信号源方向$26.6^\circ/720^\circ\times\lambda = 0.037\lambda$。
:::
:::

史密斯圆图是每台矢量网络分析仪的标准显示方式，也是匹配网络设计的工作平台；[[rf-microwave/lines-smith-chart]]和[[rf-microwave/impedance-matching]]将完整地发展它，包括短截线匹配和集总元件匹配。

## 传输线上的瞬态

数字信号是阶跃而不是正弦波，对它们来说时域观点更自然。考虑一条特性阻抗为$Z_0$、单程时延为$T = \ell/u_p$的无损耗传输线，在$t = 0$时由电压为$V_S$、内阻为$R_S$的阶跃源驱动，并端接电阻$R_L$。

::: algorithm 电阻端接传输线的反射图 {#alg-bounce}
1. 在$t = 0$时，传输线看起来像一个电阻$Z_0$（还没有反射返回），所以发出的第一个波为$V_1 = V_S\,Z_0/(R_S + Z_0)$。
2. 计算负载和信号源处的反射系数，$\Gamma_L = (R_L - Z_0)/(R_L + Z_0)$和$\Gamma_S = (R_S - Z_0)/(R_S + Z_0)$。
3. 在距离-时间图上画出波的“之”字形路径：$V_1$在$T$时刻到达负载并向后发出$\Gamma_LV_1$；它在$2T$时刻到达信号源并向前发出$\Gamma_S\Gamma_LV_1$；依此类推。
4. 任一点在任一时刻的电压，是所有已经经过该点的波之和。电流随之得出：正向波为$i = v^+/Z_0$，反向波为$-v^-/Z_0$。
5. 当$t\to\infty$时，这个和收敛于直流值$V_SR_L/(R_S + R_L)$，这可以作为检验。
:::

::: example 电路板走线上的振铃 {#ex-bounce}
一个CMOS驱动器被模拟为输出电阻$R_S = 10\,\Omega$的$5\,\mathrm V$阶跃源，它驱动一条单程时延$T = 2\,\mathrm{ns}$的$50\,\Omega$走线，走线连到一个CMOS输入端（开路）。求接收端在前$12\,\mathrm{ns}$内的电压。然后设计一个消除振铃的串联端接。
::: solution
第一个波为$V_1 = 5\times50/60 = 4.167\,\mathrm V$。由于$\Gamma_L = +1$，$\Gamma_S = (10 - 50)/60 = -0.667$，到达负载的各个波为$V_1$、$\Gamma_S\Gamma_LV_1 = -2.778\,\mathrm V$、$(\Gamma_S\Gamma_L)^2V_1 = 1.852\,\mathrm V$……，每个波到达时都加倍（入射波加上其反射波，因为$1 + \Gamma_L = 2$）。因此接收端电压在$t = 2, 6, 10, \dots\,\mathrm{ns}$时阶跃变化：

| $t$（$\mathrm{ns}$） | $0$–$2$ | $2$–$6$ | $6$–$10$ | $10$–$14$ | $14$–$18$ | $\to\infty$ |
|---|---|---|---|---|---|---|
| $v_L$（$\mathrm V$） | $0$ | $8.33$ | $2.78$ | $6.48$ | $4.01$ | $5.00$ |

输入端先看到$8.33\,\mathrm V$，远高于其电源轨，然后跌到$2.78\,\mathrm V$，这可能被读作逻辑零：振铃可能导致误翻转，并给输入保护二极管带来应力（实际上它们会把过冲钳位在$5.5\,\mathrm V$附近）。

**串联端接。** 在驱动器上串联一个电阻$R$，使$R_S + R = Z_0$，即$R = 40\,\Omega$。于是$\Gamma_S = 0$，$V_1 = 5\times50/100 = 2.5\,\mathrm V$。这个半幅值的波在开路负载处加倍，在$t = 2\,\mathrm{ns}$时恰好为$5\,\mathrm V$，而反射回来的$2.5\,\mathrm V$波在信号源处被吸收。接收端看到一个干净的阶跃；传输线近端在$2T = 4\,\mathrm{ns}$内处于半电压，这就是为什么串联端接适用于接收端在远端的点对点链路。在接收端并联一个$50\,\Omega$端接也可以，但会消耗直流电流。
:::
:::

::: widget plot
f: sum(5*50/(Rs + 50)*(1 + g)*(g*(Rs - 50)/(Rs + 50))^k*heaviside(x - (2k + 1)*2), k, 0, 30); 5*(1 + g)/((1 + g) + (Rs/50)*(1 - g))
x: 0, 40
y: -1, 10
sliders: Rs=10:0:200:1; g=1:-1:1:0.01
labels: v_L(t)\ (\mathrm V); \text{直流值}
caption: $5\,\mathrm V$阶跃经内阻$R_S$驱动时延为$2\,\mathrm{ns}$的$50\,\Omega$传输线、负载反射系数为$g = \Gamma_L$时，接收端电压随时间（ns）的变化（初始值$g = 1$为开路，如[[#ex-bounce]]；$g = 0$为匹配的$50\,\Omega$负载，$g = -1$为短路）。当$R_S < 50\,\Omega$时，电压围绕其终值振荡；当$R_S > 50\,\Omega$时，它阶梯式上升（两个反射系数都为正）。令$R_S = 50$得到单个干净的阶跃，或令$g = 0$得到匹配负载：两种端接都能消除振铃。
:::

::: warning 特性阻抗不是能用欧姆表测出的电阻
一根远端开路的$50\,\Omega$电缆，在欧姆表（直流）上读作开路，在低频仪表上读作一个电容。$Z_0$只决定行波中电压与电流之比，所以它只在短于往返时延的时间尺度上，或在传输线长度占波长相当比例的频率下才显现出来。反过来，时延远短于信号上升时间的传输线（[[electromagnetics/maxwells-equations#ex-lumped]]）表现为集总的电容和电感，没有必要用$Z_0$端接。
:::

::: application 时域反射计
时域反射计（TDR）向电缆或电路板走线送入一个快速阶跃，并记录反射电压随时间的变化。每次反射的符号和大小通过$\Gamma = (Z - Z_0)/(Z + Z_0)$给出局部阻抗，其时延给出距离，每单位往返时间对应$u_p/2$。电缆公司用TDR在数公里长的地下电缆中查找断点和进水处；信号完整性工程师则用上升时间为数十皮秒的TDR，逐毫米地观察高速电路板上每个过孔、连接器和走线段的阻抗。
:::

::: history
传输线理论起源于最早的海底电报电缆。汤姆孙（William Thomson，后来的开尔文勋爵）在1854—1855年把大西洋电缆作为分布电阻和电容来分析，预言脉冲会扩散式展宽并限制信号传输速率；1858年第一条大西洋电缆的失败和1866年电缆的成功，是传输线工程的早期教训。亥维赛（Oliver Heaviside）在19世纪70和80年代加入了电感和漏电导，写出了现代形式的电报方程，并在1887年证明$R'/L' = G'/C'$的传输线是无失真的。普平（Michael Pupin）和坎贝尔（George Campbell）在1900年前后将加感线圈付诸实用。贝尔电话实验室的史密斯（Phillip Smith）于1939年1月在*Electronics*杂志上发表了他的圆图（在此之前，日本的水桥（Mizuhashi）于1937年发表了一个类似的圆图）。微带线由ITT联邦电信实验室的格里格（D. D. Grieg）和恩格尔曼（H. F. Engelmann）于1952年提出。
:::

## 后续内容

传输线理论是通向射频与微波工程的大门。[[rf-microwave/lines-smith-chart]]和[[rf-microwave/impedance-matching]]发展史密斯圆图、短截线匹配和宽带匹配网络；[[rf-microwave/scattering-parameters]]用入射波和反射波描述多端口网络，推广了$\Gamma$；[[rf-microwave/waveguides]]讨论空心金属管，它们没有中心导体也能导波，并且没有TEM模。在电路板之外，[[digital-ic/interconnect]]把同样的反射和端接应用于片上导线，而长距离输电线路在[[power-systems/line-models]]中用同样的分布参数建模。

::: summary
- 传输线由单位长度的$R'$、$L'$、$G'$、$C'$描述；电报方程$-\partial v/\partial z = R'i + L'\partial i/\partial t$，$-\partial i/\partial z = G'v + C'\partial v/\partial t$由对一小段应用KVL和KCL得出。
- 电压和电流是正向波和反向波，传播常数为$\gamma = \sqrt{(R'+j\omega L')(G'+j\omega C')}$，特性阻抗为$Z_0 = \sqrt{(R'+j\omega L')/(G'+j\omega C')}$；无损耗时：$Z_0 = \sqrt{L'/C'}$，$u_p = 1/\sqrt{L'C'} = 1/\sqrt{\mu\epsilon}$。低损耗时：$\alpha\approx R'/(2Z_0) + G'Z_0/2$。
- 负载的反射系数为$\Gamma_L = (Z_L - Z_0)/(Z_L + Z_0)$；VSWR为$(1 + \abs{\Gamma_L})/(1 - \abs{\Gamma_L})$，送到负载的功率为$\abs{V_0^+}^2(1 - \abs{\Gamma_L}^2)/(2Z_0)$，回波损耗为$-20\log_{10}\abs{\Gamma_L}$。
- 输入阻抗：$Z_{\text{in}} = Z_0(Z_L + jZ_0\tan\beta\ell)/(Z_0 + jZ_L\tan\beta\ell)$。半波长线重复负载，四分之一波长线把它倒置（$Z_0^2/Z_L$），短路或开路短截线是电抗。
- 四分之一波长变换器$Z_1 = \sqrt{Z_0R_L}$在一个频率上匹配电阻性负载。
- 史密斯圆图以$z = (1 + \Gamma)/(1 - \Gamma)$的网格绘出$\Gamma$；向信号源方向移动使点顺时针旋转，每$\lambda/2$转一圈。
- 阶跃瞬态以系数$\Gamma_S$和$\Gamma_L$在信号源与负载之间来回反射；匹配任一端（$R_S = Z_0$的串联端接，或$R_L = Z_0$）都能消除振铃。
:::

## 习题

::: exercise 特性阻抗 {level=1 check="50"}
一条无损耗传输线有$L' = 0.25\,\mathrm{\mu H/m}$，$C' = 100\,\mathrm{pF/m}$。求$Z_0$（以欧姆为单位）和相速。
::: solution
$Z_0 = \sqrt{0.25\times10^{-6}/10^{-10}} = \sqrt{2500} = 50\,\Omega$，$u_p = 1/\sqrt{2.5\times10^{-17}} = 2.0\times10^8\,\mathrm{m/s}$。
:::
:::

::: exercise 75 Ω负载 {level=1 check="0.2"}
一条$50\,\Omega$传输线端接$75\,\Omega$。求反射系数和VSWR。
::: solution
$\Gamma_L = (75 - 50)/(75 + 50) = 0.2$，$s = 1.2/0.8 = 1.5$。
:::
:::

::: exercise 四分之一波长变换器 {level=1 check="100"}
要把$200\,\Omega$负载匹配到$50\,\Omega$传输线，四分之一波长段的特性阻抗必须是多少欧姆？
::: solution
$Z_1 = \sqrt{50\times200} = 100\,\Omega$。
:::
:::

::: exercise 八分之一波长短路线 {level=2 check="50"}
一条长为$\lambda/8$的$50\,\Omega$传输线远端短路。求其输入电抗（以欧姆为单位）。它在$1\,\mathrm{GHz}$时可替代多大的集总电感？
::: solution
$Z_{\text{in}} = jZ_0\tan(\pi/4) = j50\,\Omega$，即$50\,\Omega$的感抗，在$1\,\mathrm{GHz}$时等效于$L = 50/(2\pi\times10^9) = 7.96\,\mathrm{nH}$（但只在该频率附近成立，因为短截线的电抗并不随$\omega$线性增长）。
:::
:::

::: exercise 送到负载的功率 {level=2 check="100/(2*50)*(1 - 0.2^2)"}
$50\,\Omega$传输线上峰值为$10\,\mathrm V$的入射波遇到$\Gamma_L = 0.2$的负载。求送到负载的功率，以瓦为单位。
::: solution
$P_L = (100/100)(1 - 0.04) = 0.96\,\mathrm W$；入射的$1\,\mathrm W$中有$4\,\%$被反射。
:::
:::

::: exercise 回波损耗 {level=2 check="-20*log10(0.2)"}
把上一题的失配表示为回波损耗和失配损耗，以分贝为单位。
::: solution
$\mathrm{RL} = -20\log_{10}0.2 = 14.0\,\mathrm{dB}$；失配损耗$= -10\log_{10}0.96 = 0.18\,\mathrm{dB}$。
:::
:::

::: exercise 用TDR查找故障 {level=3 check="100"}
一台TDR由内阻为$50\,\Omega$的$1\,\mathrm V$阶跃源驱动一根$50\,\Omega$电缆（$u_p = 2\times10^8\,\mathrm{m/s}$）。仪器端口的电压在$t = 0$时跳到$0.500\,\mathrm V$，然后在$t = 10\,\mathrm{ns}$时升到$0.667\,\mathrm V$并保持不变。不连续处是电缆末端的一个电阻性负载。求负载电阻（以欧姆为单位）及其离仪器的距离。如果电压降到$0.333\,\mathrm V$，又意味着什么？
::: hint
发出的波是$0.5\,\mathrm V$；反射波就是它返回时端口电压的变化量（信号源是匹配的，所以它不会被再次反射）。
:::
::: solution
发出的波为$V_1 = 1\times50/(50 + 50) = 0.5\,\mathrm V$。返回的波为$0.667 - 0.5 = 0.167\,\mathrm V$，所以$\Gamma_L = 0.167/0.5 = 1/3$，$R_L = Z_0(1 + \Gamma_L)/(1 - \Gamma_L) = 50\times(4/3)/(2/3) = 100\,\Omega$。作为检验，终值应为直流分压值$1\times100/150 = 0.667\,\mathrm V$，与观测一致。$10\,\mathrm{ns}$的往返时间意味着距离为$u_pt/2 = (2\times10^8)(5\times10^{-9}) = 1.0\,\mathrm m$。降到$0.333\,\mathrm V$则意味着返回波为$-0.167\,\mathrm V$，$\Gamma_L = -1/3$，$R_L = 25\,\Omega$，即部分短路。
:::
:::

::: exercise 推导四分之一波长和半波长规则 {level=3}
从[[#eq-zin]]出发，证明$\ell = \lambda/4$时$Z_{\text{in}} = Z_0^2/Z_L$，$\ell = \lambda/2$时$Z_{\text{in}} = Z_L$。再证明对于$R_L > Z_0$的负载$Z_L = R_L$，第一个电压最大点处的输入阻抗为$sZ_0$，第一个最小点处为$Z_0/s$。
::: solution
对$\ell = \lambda/4$，$\beta\ell = \pi/2$，$\tan\beta\ell\to\infty$；把[[#eq-zin]]的分子分母同除以$\tan\beta\ell$，得$Z_0(jZ_0)/(jZ_L) = Z_0^2/Z_L$。对$\ell = \lambda/2$，$\tan\beta\ell = 0$，$Z_{\text{in}} = Z_0Z_L/Z_0 = Z_L$。对实数$R_L > Z_0$，$\Gamma_L = (R_L - Z_0)/(R_L + Z_0)$为正实数，所以电压在负载处本身最大，那里$Z_{\text{in}} = R_L$；由$s = (1 + \Gamma_L)/(1 - \Gamma_L) = R_L/Z_0$，这就是$sZ_0$。往回四分之一波长处是第一个最小点，由四分之一波长规则，那里$Z_{\text{in}} = Z_0^2/R_L = Z_0/s$。一般地，在任何电压最大点$\Gamma(\ell)$为正实数，$z = (1 + \abs\Gamma)/(1 - \abs\Gamma) = s$；在最小点它为负实数，$z = 1/s$。
:::
:::

::: exercise 两端都失配的反射图 {level=3}
一个$R_S = 150\,\Omega$的$10\,\mathrm V$阶跃源驱动一条时延为$T$、端接$R_L = 25\,\Omega$的$50\,\Omega$传输线。求前三次到达后的负载电压及其终值。响应是单调的吗？
::: solution
$V_1 = 10\times50/200 = 2.5\,\mathrm V$，$\Gamma_L = (25 - 50)/75 = -1/3$，$\Gamma_S = (150 - 50)/200 = 1/2$，所以$\Gamma_S\Gamma_L = -1/6$。每次到达时，入射波的$(1 + \Gamma_L) = 2/3$计入负载电压：在$T$时，$v_L = 2.5\times2/3 = 1.667\,\mathrm V$；在$3T$时，加上$(-1/6)(1.667) = -0.278$，得$1.389\,\mathrm V$；在$5T$时，加上$(1/36)(1.667) = 0.046$，得$1.435\,\mathrm V$。终值为$10\times25/(150 + 25) = 1.429\,\mathrm V$。由于$\Gamma_S\Gamma_L < 0$，响应围绕终值交替变化（先有小的过冲，再有小的下冲），但这不是振铃问题：每次往返，阶跃缩小为六分之一。
:::
:::
