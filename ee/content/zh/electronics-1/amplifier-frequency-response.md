前面各章中放大器的增益都与频率无关。实际的放大器则不然。用$10\,\mathrm{Hz}$的信号驱动[[electronics-1/small-signal-amplifiers#ex-ce-complete]]中的共射放大器，它的增益会下降，因为耦合电容和旁路电容不再像短路；用$50\,\mathrm{MHz}$驱动它，增益又会下降，因为晶体管内部那些被我们忽略的微小电容此时承载着可观的电流。两者之间是**中频段**，我们的电阻性分析在这里成立。中频段的宽度——放大器的**带宽**——是电子学中最重要的指标之一：它决定音频放大器能否重现镲片的声音，相机的读出电路能否跟上它的像素，以及无线电接收机究竟能否放大它的载波。

本章把小信号方法推广到含电容的情形。数学工具就是[[circuits-2/frequency-response]]中的那些——传递函数、零极点、伯德图——以及[[circuits-2/laplace-circuit-analysis]]中的拉普拉斯方法。电子学所增加的，是一套晶体管电容的物理模型，以及最重要的，一套**近似方法**，使设计者无需精确求解就能求出含许多电容的实际电路的带宽：主极点、密勒效应，以及短路时间常数法和开路时间常数法。我们把它们应用于[[electronics-1/single-stage-amplifiers]]和[[electronics-1/multistage-amplifiers]]中的单级与多级放大器。

## 三个频段

对电容耦合放大器，作为复频率$s$的函数的增益通常可以分解为

$$
A(s) = A_M\,F_L(s)\,F_H(s),
$$ {#eq-three-bands}

其中$A_M$是中频增益，$F_L(s)$描述由耦合电容和旁路电容引起的低频滚降（$s \to \infty$时它趋于$1$），$F_H(s)$描述由晶体管电容和布线电容引起的高频滚降（$s \to 0$时它趋于$1$）。这一分解之所以成立，是因为两组电容的数值通常相差许多个数量级——微法对皮法或飞法——于是在低频下小电容是开路，在高频下大电容是短路。

::: definition 下限截止频率与上限截止频率 {#def-cutoffs}
**下限**和**上限$3\,\mathrm{dB}$频率**$f_L$和$f_H$是$\abs{A(j\omega)}$降到$A_M/\sqrt2$时的频率。当$f_L \ll f_H$时，**带宽**为$f_H - f_L \approx f_H$，**增益带宽积**为$A_M f_H$。直接耦合放大器的$f_L = 0$。
:::

若$F_H(s)$的某个极点远低于所有其他零极点（相差四倍或更多），它就是一个**主极点**$\omega_P$，$F_H(s) \approx 1/(1 + s/\omega_P)$，$\omega_H \approx \omega_P$。在低频段，对远高于其他极点的极点同样成立。放大器设计的很大一部分工作就是安排或估算一个主极点。

## 低频响应

在低频下，晶体管的内部电容是开路，小信号电路只包含电阻、受控源和外部大电容。

### 耦合电容

接在戴维南电阻为$R_1$的信号源与负载$R_2$之间的耦合电容$C_C$构成一个高通网络，传递函数为$sC_C R_2/(1 + sC_C(R_1 + R_2))$（[[circuits-2/frequency-response]]）：在原点有一个零点，极点位于

$$
\omega_C = \frac{1}{C_C(R_1 + R_2)}.
$$

起作用的电阻是信号源置零时**电容所看到的**总电阻。

### 旁路电容

跨接在CS级源极电阻$R_S$上的电容$C_S$是旁路电容。在中频段它使源极接地；在低频下则不然，该级变成带负反馈的级。源极节点的阻抗为$R_S\parallel(1/sC_S)$，由[[electronics-1/single-stage-amplifiers#thm-cs-degen]]，增益为$-g_mR_D/(1 + g_mZ_S)$。算出来，零点位于$\omega_Z = 1/(C_SR_S)$，极点位于

$$
\omega_P = \frac{1 + g_mR_S}{C_SR_S} = \frac{1}{C_S\,(R_S\parallel 1/g_m)}.
$$

极点仍然是$1/(CR)$，其中$R$是电容所看到的电阻——这里是$R_S$与从源极看进去的电阻$1/g_m$的并联。由于$1/g_m$很小，旁路电容看到的电阻很小，需要很大的电容。对BJT，发射极旁路电容看到的电阻为$R_E\parallel\bigl(r_e + R_{\text{sig}}'/(\beta + 1)\bigr)$，其中$R_{\text{sig}}'$是基极电路中的电阻：为几十欧。

### 短路时间常数法

有多个电容时，各低频极点相互作用，精确的传递函数很繁琐。但有一个好的估计可用。

::: theorem 短路时间常数 {#thm-sctc}
对低频响应由电容$C_1, \dots, C_n$决定的放大器（其他电容都不存在），设$R_i^{s}$为信号源置零且**所有其他**低频电容都替换为**短路**时$C_i$所看到的电阻。则

$$
\omega_L \approx \sum_{i=1}^{n}\frac{1}{C_iR_i^{s}}.
$$ {#eq-sctc}

当零点都在原点时，这一估计精确等于$F_L(s)$各极点之和；当有一个极点占主导时它接近$\omega_L$；否则它是一个高估，所以基于它的设计是保守的。
:::

::: proof {collapsed}
写$F_L(s) = N(s)/D(s)$，$D(s) = s^n + a_{n-1}s^{n-1} + \cdots + a_0$。对于每个电容只出现在导纳$sC_i$中的网络，用行列式论证可以证明，系数$a_{n-1}$——它等于各极点幅值之和$\sum\omega_{p,k}$——等于$\sum_i 1/(C_iR_i^{s})$：把除一个之外的所有电容都设为无穷大（短路）并令$s \to \infty$，就分离出每个电容的贡献。若某个极点$\omega_{p1}$远大于其他极点，且零点远在它之下，则$\omega_L \approx \omega_{p1} \approx \sum\omega_{p,k}$。完整推导见Gray、Hurst、Lewis与Meyer，第7章。
:::

::: example 选择CE放大器的电容 {#ex-lf-design}
对[[electronics-1/small-signal-amplifiers#ex-ce-complete]]的CE放大器（$R_{\text{sig}} = 2\,\mathrm{k\Omega}$，$R_B = 28.9\,\mathrm{k\Omega}$，$r_\pi = 5.39\,\mathrm{k\Omega}$，$I_E = 0.970\,\mathrm{mA}$，$\beta = 200$，$R_E = 3.9\,\mathrm{k\Omega}$被旁路，$R_C = 3.9\,\mathrm{k\Omega}$，$R_L = 10\,\mathrm{k\Omega}$），选择输入耦合电容$C_{C1}$、发射极旁路电容$C_E$和输出耦合电容$C_{C2}$，使$f_L \approx 50\,\mathrm{Hz}$。忽略$r_o$。
::: solution
**各电容看到的电阻（其他短路）。**
- $C_{C1}$：$R_{\text{sig}} + R_B\parallel r_\pi = 2 + 4.54 = 6.54\,\mathrm{k\Omega}$。
- $C_E$：$r_e = 26.8\,\Omega$，$(R_{\text{sig}}\parallel R_B)/(\beta + 1) = 1871/201 = 9.3\,\Omega$，所以$R_E\parallel(26.8 + 9.3) = 3900\parallel36.1 = 35.8\,\Omega$。
- $C_{C2}$：$R_C + R_L = 13.9\,\mathrm{k\Omega}$。

**分配。**$C_E$看到的电阻远远最小，对给定极点需要最大的电容，所以让它决定主极点，比如$40\,\mathrm{Hz}$，而把耦合电容的极点各放在约$5\,\mathrm{Hz}$：

$$
C_E = \frac{1}{2\pi\times40\times35.8} = 111\,\mathrm{\mu F}, \quad C_{C1} = \frac{1}{2\pi\times5\times6540} = 4.87\,\mathrm{\mu F}, \quad C_{C2} = \frac{1}{2\pi\times5\times13\,900} = 2.29\,\mathrm{\mu F}.
$$

取标准值$C_E = 120\,\mathrm{\mu F}$，$C_{C1} = 4.7\,\mathrm{\mu F}$，$C_{C2} = 2.2\,\mathrm{\mu F}$，[[#eq-sctc]]的三项为$37.1$、$5.2$和$5.2\,\mathrm{Hz}$，所以$f_L \approx 47\,\mathrm{Hz}$。若改让$C_{C1}$决定主极点，那里只需$0.61\,\mathrm{\mu F}$，但$C_E$为使自己的极点保持在$5\,\mathrm{Hz}$就需要$890\,\mathrm{\mu F}$；让看到最小电阻的电容决定主极点，可使总电容最小。
:::
:::

::: widget plot
f: 20*log10(abs(x/sqrt(x^2 + fE^2))*abs(x/sqrt(x^2 + fc^2))^2)
x: 1, 500
y: -40, 3
sliders: fE=37:5:100:1; fc=5.2:1:20:0.1
labels: \lvert F_L\rvert\ (\mathrm{dB})
caption: 低频响应（dB）随频率（Hz）的变化，建模为$f_E$处的一个极点（旁路电容）和$f_c$处两个相等的耦合极点，每个极点的零点都在原点——即[[#ex-lf-design]]的设计。$-3\,\mathrm{dB}$点略高于$f_E$，因为耦合极点叠加到它上面。把$f_c$向$f_E$移近，观察截止频率朝[[#eq-sctc]]所估计的和$f_E + 2f_c$上升。
:::

## 晶体管的高频模型

在高频下，晶体管中存储的电荷不能立即跟随信号，于是在小信号模型中加入电容来为器件建模。

::: definition 高频小信号模型 {#def-hf-models}
- **MOSFET**：在[[electronics-1/small-signal-amplifiers#def-mos-params]]的模型上加入栅源电容$C_{gs}$（饱和区中约为$\tfrac23WLC_{ox}$加上交叠电容）、栅漏电容$C_{gd}$（只有交叠电容，小得多），以及从漏极和源极到体的结电容$C_{db}$和$C_{sb}$。
- **BJT**：**混合π模型**，含从基极到发射极的$C_\pi$（扩散电容$g_m\tau_F$加上发射结耗尽电容）、从基极到集电极的$C_\mu$（集电结耗尽电容）、串联基极电阻$r_x$（几十到几百欧），以及集成晶体管中的集电极–衬底电容$C_{cs}$。
:::

一个品质因数就概括了晶体管的速度。

::: theorem 特征频率 {#thm-ft}
BJT的短路电流增益$h_{fe}(j\omega) = i_c/i_b$（集电极处于信号地）为

$$
h_{fe}(s) = \frac{g_m - sC_\mu}{1/r_\pi + s(C_\pi + C_\mu)} \approx \frac{\beta}{1 + s\,r_\pi(C_\pi + C_\mu)},
$$

其幅值在**特征频率**处降到$1$：

$$
f_T = \frac{g_m}{2\pi(C_\pi + C_\mu)} \quad\text{（BJT）}, \qquad f_T = \frac{g_m}{2\pi(C_{gs} + C_{gd})} \quad\text{（MOSFET）}.
$$ {#eq-ft}
:::

::: proof
集电极与发射极短路时，就基极节点而言$C_\mu$与$C_\pi$并联。基极电流$i_b$产生$v_\pi = i_b/\bigl(1/r_\pi + s(C_\pi + C_\mu)\bigr)$，集电极电流为$g_mv_\pi$减去$C_\mu$从基极送到集电极的电流$sC_\mu v_\pi$，由此得$h_{fe}(s)$。位于$g_m/C_\mu$的零点远高于$f_T$，可以忽略。极点位于$\omega_\beta = 1/[r_\pi(C_\pi + C_\mu)]$，在其之上$\abs{h_{fe}} \approx \beta\omega_\beta/\omega = g_m/[\omega(C_\pi + C_\mu)]$，它在$\omega_T = g_m/(C_\pi + C_\mu)$处等于$1$。对MOSFET，同样的论证在$r_\pi \to \infty$时适用（栅极不取直流电流，所以$\abs{h_{fe}}$在所有频率都按$1/\omega$下降）。
:::

对长沟道MOSFET，$g_m = \mu_nC_{ox}(W/L)V_{OV}$，$C_{gs} \approx \tfrac23WLC_{ox}$，所以$f_T \approx \frac{3\mu_nV_{OV}}{4\pi L^2}$：速度随沟道长度缩小按平方提高，并与过驱动电压成正比——这又是与$g_m/I_D$之间的一个折中。截至2026年，量产中最快的硅锗异质结双极型晶体管的$f_T$约为$400$–$500\,\mathrm{GHz}$，纳米CMOS晶体管达到几百吉赫；而2N3904这样的分立小信号BJT的$f_T \approx 300\,\mathrm{MHz}$。

::: warning $f_T$不是你的放大器的带宽
$f_T$是在输出短路时测得的，所以既没有建立电压增益，也没有给负载电容充电。用$f_T = 10\,\mathrm{GHz}$的晶体管搭成、向实际负载给出$20$倍电压增益的放大器，其带宽只是$f_T/20$的一小部分，由于密勒效应以及负载和布线电容，常常还要再小好几倍。用$f_T$来比较工艺，而不是用来预测电路的带宽。
:::

::: quiz
在沟道长度不变时，把晶体管的过驱动电压加倍，其$f_T$也加倍。为什么设计者不干脆让每只晶体管都工作在高过驱动电压下？
- [ ] 因为$f_T$不影响带宽。
- [x] 因为在固定电流下，更高的过驱动电压会降低$g_m = 2I_D/V_{OV}$，随之降低增益以及在固定负载电容下的增益带宽积。
- [ ] 因为高过驱动电压会把晶体管推入三极管区。
- [ ] 因为$C_{gs}$随过驱动电压增大。
::: solution
$f_T \approx 3\mu_nV_{OV}/(4\pi L^2)$随过驱动电压升高，但这只是因为在相同电流下晶体管变小了（$W/L$更小，$C_{gs}$更小）。它的跨导$2I_D/V_{OV}$下降，所以带宽由外部负载电容决定的级会变慢（$\mathrm{GBW} = g_m/2\pi C_L$），增益也更小。过驱动电压是在本征速度与跨导效率之间折中；哪一个更重要，取决于是器件自身的电容还是负载占主导。
:::
:::

## 密勒效应

在CS或CE级中，电容$C_{gd}$（或$C_\mu$）把输入与反相输出连在一起。它对输入的影响远大于其大小所暗示的。

::: theorem 密勒定理 {#thm-miller}
设阻抗$Z$连接电路中两个电压满足$V_2 = KV_1$的节点。就流入两个节点的电流而言，$Z$可以替换为一个从节点1接地的阻抗$Z_1 = Z/(1 - K)$和一个从节点2接地的阻抗$Z_2 = Z/(1 - 1/K)$。对电容$C$和反相增益$K = -A$，

$$
C_1 = C(1 + A), \qquad C_2 = C\left(1 + \frac1A\right) \approx C.
$$ {#eq-miller}
:::

::: proof
从节点1经$Z$流向节点2的电流为$(V_1 - V_2)/Z = V_1(1 - K)/Z$，这正是$Z_1 = Z/(1 - K)$从节点1到地会吸取的电流。从节点2看，经$Z$流出的电流为$(V_2 - V_1)/Z = V_2(1 - 1/K)/Z$，这就是流入$Z_2$的电流。**若**$K$已知，这一替换是精确的；近似之处在于用中频增益作为$K$，而忽略了$K$本身依赖于频率和$Z$这一事实。
:::

对负载为$R_L'$的CS级，中频时栅极到漏极的增益为$K = -g_mR_L'$，所以输入看到

$$
C_{\text{in}} = C_{gs} + C_{gd}(1 + g_mR_L').
$$ {#eq-miller-cin}

在增益为$20$的级中，$10\,\mathrm{fF}$的交叠电容看起来像$210\,\mathrm{fF}$——通常远大于$C_{gs}$本身。物理原因是：输入上升$1\,\mathrm{mV}$时，输出下降$20\,\mathrm{mV}$，所以$C_{gd}$两端的电压变化$21\,\mathrm{mV}$，输入必须提供$21$倍的电荷。这种**密勒倍增**通常是高增益反相级带宽的主要限制。

::: example 高频下的CS级 {#ex-cs-hf}
一个CS级$g_m = 2\,\mathrm{mS}$，总负载$R_L' = 10\,\mathrm{k\Omega}$（增益$-20$），由$R_{\text{sig}} = 10\,\mathrm{k\Omega}$驱动。晶体管$C_{gs} = 50\,\mathrm{fF}$，$C_{gd} = 10\,\mathrm{fF}$，输出节点有负载电容$C_L = 50\,\mathrm{fF}$。用密勒近似估算输入极点和输出极点，以及晶体管的$f_T$。
::: solution
**输入极点。**由[[#eq-miller-cin]]，$C_{\text{in}} = 50 + 10\times21 = 260\,\mathrm{fF}$，与$R_{\text{sig}}$一起：$f_{p,\text{in}} = 1/(2\pi\times10^4\times260\times10^{-15}) = 61.2\,\mathrm{MHz}$。

**输出极点。**输出节点看到$C_L + C_{gd}(1 + 1/20) = 60.5\,\mathrm{fF}$和$R_L'$：$f_{p,\text{out}} = 1/(2\pi\times10^4\times60.5\times10^{-15}) = 263\,\mathrm{MHz}$。

输入极点占主导，所以密勒估计为$f_H \approx 61\,\mathrm{MHz}$。晶体管的特征频率为$f_T = 2\times10^{-3}/(2\pi\times60\times10^{-15}) = 5.3\,\mathrm{GHz}$：放大器的带宽约为$f_T$的$1\,\%$。接下来我们将把这一估计与精确答案对照。
:::
:::

## CS级的精确分析

对含$C_{gs}$、$C_{gd}$和$C_L$的CS级，在栅极和漏极列节点方程，得到一个二阶传递函数。它既显示出密勒近似的长处，也显示出它的局限。

::: proposition CS级的高频传递函数 {#prop-cs-hf}
设信号源内阻为$R_{\text{sig}}$，负载为$R_L'$，电容为$C_{gs}$、$C_{gd}$、$C_L$，

$$
\frac{V_o}{V_{\text{sig}}} = -g_mR_L'\,\frac{1 - sC_{gd}/g_m}{1 + b_1s + b_2s^2},
$$ {#eq-cs-hf}

其中

$$
b_1 = R_{\text{sig}}\bigl[C_{gs} + C_{gd}(1 + g_mR_L')\bigr] + R_L'(C_{gd} + C_L), \qquad b_2 = R_{\text{sig}}R_L'(C_{gs}C_{gd} + C_{gs}C_L + C_{gd}C_L).
$$
:::

::: proof {collapsed}
在栅极（$V_g$）和漏极（$V_o$）列KCL：

$$
\frac{V_g - V_{\text{sig}}}{R_{\text{sig}}} + sC_{gs}V_g + sC_{gd}(V_g - V_o) = 0, \qquad g_mV_g + \frac{V_o}{R_L'} + sC_LV_o + sC_{gd}(V_o - V_g) = 0.
$$

由第二式，$V_g(g_m - sC_{gd}) = -V_o(1/R_L' + sC_L + sC_{gd})$。代入第一式并去分母，乘开后得到分子$-(g_m - sC_{gd})R_L'$和分母$1 + b_1s + b_2s^2$；细节是常规的代数运算（可用计算机代数系统验证）。
:::

位于$s = +g_m/C_{gd}$的**零点**在右半平面：在非常高的频率下，经$C_{gd}$前馈的信号超过晶体管自身的电流，反相消失。在我们的例子中，它位于$g_m/(2\pi C_{gd}) = 32\,\mathrm{GHz}$，远不碍事。若两个极点相距很远，$b_1 \approx 1/\omega_{p1}$；而$b_1$恰好是密勒输入时间常数$R_{\text{sig}}C_{\text{in}}$**加上**一项$R_L'(C_{gd} + C_L)$，后者是只看输入的密勒估计所遗漏的。

::: example 精确解与密勒近似 {#ex-cs-exact}
对[[#ex-cs-hf]]，计算$b_1$、$b_2$、两个极点以及精确的$3\,\mathrm{dB}$频率。
::: solution
$b_1 = 10^4(50 + 210)\times10^{-15} + 10^4(10 + 50)\times10^{-15} = 2.6\,\mathrm{ns} + 0.6\,\mathrm{ns} = 3.2\,\mathrm{ns}$，$b_2 = 10^8\times(500 + 2500 + 500)\times10^{-30} = 3.5\times10^{-19}\,\mathrm{s^2}$。$1 + b_1s + b_2s^2$的根位于$f_{p1} = 51.6\,\mathrm{MHz}$和$f_{p2} = 1.40\,\mathrm{GHz}$，数值求解$\abs{A(j\omega)} = A_M/\sqrt2$得$f_H = 51.5\,\mathrm{MHz}$。

$61\,\mathrm{MHz}$的密勒估计乐观了$19\,\%$。原因在于输出节点：在输入极点附近，栅极到漏极的增益已经被输出时间常数降低了；而计入了这一点的主极点估计$1/(2\pi b_1) = 49.7\,\mathrm{MHz}$误差在$4\,\%$以内。位于$1.4\,\mathrm{GHz}$的精确第二极点并不是$263\,\mathrm{MHz}$的密勒“输出极点”：两个极点**分裂**了，这一现象在运算放大器的补偿中被有意利用（[[electronics-2/stability-compensation]]）。
:::
:::

::: widget plot
f: 20*log10(20*sqrt(1 + (2*pi*10^x*Cgd*1e-15/2e-3)^2)/sqrt((1 - (2*pi*10^x)^2*Rs*1e3*1e4*(50*Cgd + 50*50 + Cgd*50)*1e-30)^2 + (2*pi*10^x*(Rs*1e3*(50 + Cgd*21) + 1e4*(Cgd + 50))*1e-15)^2))
x: 5, 10
y: -20, 30
sliders: Rs=10:1:50:0.5; Cgd=10:1:30:0.5
labels: \lvert A(j\omega)\rvert\ (\mathrm{dB})
caption: [[#ex-cs-hf]]中CS级（$g_m = 2\,\mathrm{mS}$，$R_L' = 10\,\mathrm{k\Omega}$，$C_{gs} = C_L = 50\,\mathrm{fF}$）的精确频率响应，以dB对$\log_{10}(f/\mathrm{Hz})$表示，信号源内阻$R_{\text{sig}}$（kΩ）和$C_{gd}$（fF）可调。中频增益为$26\,\mathrm{dB}$，$3\,\mathrm{dB}$点在$\log_{10}f \approx 7.7$（$51\,\mathrm{MHz}$）。把$C_{gd}$加倍，带宽几乎减半：密勒项占主导。增大$R_{\text{sig}}$，带宽成比例下降。
:::

## 开路时间常数法

对含更多电容的电路没有封闭形式的答案，但主极点估计$\omega_H \approx 1/b_1$可以推广。

::: theorem 开路时间常数 {#thm-octc}
对高频响应由电容$C_1, \dots, C_n$决定的放大器，设$R_i^{o}$为信号源置零且**所有其他**高频电容都**开路**时$C_i$所看到的电阻。则$F_H(s)$分母中$s$的系数为$b_1 = \sum_i C_iR_i^{o}$，若存在主极点且没有显著的低频零点，则

$$
\omega_H \approx \frac{1}{\sum_{i=1}^{n} C_iR_i^{o}}.
$$ {#eq-octc}

这一估计是保守的（它低估$\omega_H$）。
:::

::: proof {collapsed}
把分母写成$\prod(1 + s/\omega_{p,k}) = 1 + s\sum 1/\omega_{p,k} + \cdots$，系数$b_1 = \sum 1/\omega_{p,k}$。对含电容$C_i$、其余为电阻性元件和受控源的网络，可以证明（把网络行列式按电容展开到一阶）$b_1$等于$\sum_i C_iR_i^{o}$——每个电容的贡献都像它是唯一的电容那样来计算。若有一个极点占主导，则$1/\omega_{p1} \approx b_1$。这一结果由麻省理工学院的桑顿、瑟尔及其同事在1960年代中期得到，推导见Gray、Hurst、Lewis与Meyer，第7章。
:::

这一方法有两大优点：每个$R_i^o$都是电阻性计算；而且这个和式显示出**是哪个电容限制了带宽**，于是设计者知道该修正什么。对于两端都不接地的电容——麻烦的$C_{gd}$——用测试电流计算可得到下面这个有用的结果。

::: proposition 栅漏电容所看到的电阻 {#prop-rgd}
在栅极电阻为$R_G$、漏极电阻为$R_L'$的CS级中（其他电容开路），$C_{gd}$所看到的电阻为

$$
R_{gd}^{o} = R_G + R_L' + g_mR_GR_L'.
$$ {#eq-rgd}
:::

::: proof
在$C_{gd}$的端子处加一个测试电流$i_x$，从漏极端流入、从栅极端流出——也就是流入漏极节点、从栅极节点流出。于是栅极节点向$R_G$送入$-i_x$，所以$v_g = -i_xR_G$。在漏极列KCL：$i_x = g_mv_g + v_d/R_L'$，所以$v_d = R_L'(i_x - g_mv_g) = R_L'i_x(1 + g_mR_G)$。测试源两端的电压为$v_d - v_g = i_x\bigl[R_L'(1 + g_mR_G) + R_G\bigr]$，由此得[[#eq-rgd]]。
:::

对[[#ex-cs-hf]]：$R_{gs}^o = 10\,\mathrm{k\Omega}$，$R_{gd}^o = 10 + 10 + 2\times10\times10 = 220\,\mathrm{k\Omega}$，$R_L^o = 10\,\mathrm{k\Omega}$，所以三个时间常数为$0.5$、$2.2$和$0.5\,\mathrm{ns}$。它们之和为$b_1 = 3.2\,\mathrm{ns}$（$f_H \approx 49.7\,\mathrm{MHz}$），其中$C_{gd}$一项就占了$69\,\%$。

::: quiz
在[[#ex-cs-hf]]的级中，哪一个单项改变能使带宽提高得最多？
- [ ] 把$C_L$减半。
- [ ] 把$C_{gs}$减半。
- [x] 把$R_{\text{sig}}$减半。
- [ ] 在$R_L'$不变的情况下把$g_m$加倍。
::: solution
各时间常数为$\tau_{gs} = R_{\text{sig}}C_{gs} = 0.5\,\mathrm{ns}$，$\tau_{gd} = C_{gd}(R_{\text{sig}} + R_L' + g_mR_{\text{sig}}R_L') = 2.2\,\mathrm{ns}$，$\tau_L = 0.5\,\mathrm{ns}$。把$R_{\text{sig}}$减半使$\tau_{gs}$降到$0.25$，$\tau_{gd}$降到$C_{gd}(5 + 10 + 100)\,\mathrm{k\Omega} = 1.15\,\mathrm{ns}$：总计$1.9\,\mathrm{ns}$，$f_H \approx 84\,\mathrm{MHz}$。把$C_L$或$C_{gs}$减半只节省$0.25\,\mathrm{ns}$。把$g_m$加倍会使增益加倍，并使$\tau_{gd}$变差（$4.2\,\mathrm{ns}$）。在高增益级的输入端提供低的信号源电阻——例如在它前面加一个跟随器——是经典的补救办法。
:::
:::

## 其他组态的带宽

限制反相高增益级的是密勒效应；其他组态避开了它。

- **共栅/共基。**栅极接地，所以$C_{gd}$从输出接地，不被倍增；$C_{gs}$处于低电阻的源极节点（$\approx 1/g_m$）。输入极点约在$g_m/C_{gs} \approx \omega_T$，带宽通常由输出节点决定，为$1/[R_D(C_{gd} + C_L)]$。CG级是宽带的。
- **源极跟随器与射极跟随器。**$C_{gd}$从输入接到接地的漏极，不被倍增；而$C_{gs}$被**自举**：它的两端几乎一起移动，所以取$K \approx 1$的密勒定理给出输入电容$C_{gs}(1 - K)$，远小于$C_{gs}$。跟随器很快，不过在带电容负载且信号源电阻高时，其输出阻抗可能变为感性，从而产生振铃。
- **共源共栅。**CS晶体管$M_1$驱动$M_2$的源极，这一节点的电阻约为$1/g_{m2}$，所以从$M_1$的栅极到漏极的增益只有约$-g_{m1}/g_{m2} \approx -1$，$C_{gd1}$的密勒倍增因子约为$2$，而不是$1 + g_mR_L'$。高增益是在输出节点建立的，那里$C_{gd2}$接地。

::: example 用共源共栅结构取代CS级 {#ex-cascode-hf}
把[[#ex-cs-hf]]的CS级换成共源共栅结构，共栅晶体管与之相同（$g_{m2} = 2\,\mathrm{mS}$，$C_{gs2} = 50\,\mathrm{fF}$，$C_{gd2} = 10\,\mathrm{fF}$），$R_L' = 10\,\mathrm{k\Omega}$和$C_L = 50\,\mathrm{fF}$不变；忽略$r_o$和结电容。用开路时间常数法估算$f_H$。
::: solution
中频增益仍约为$-g_{m1}R_L' = -20$。内部节点$X$（$M_1$的漏极、$M_2$的源极）处的电阻为$R_X = 1/g_{m2} = 500\,\Omega$。

- $C_{gs1}$：$R_{\text{sig}} = 10\,\mathrm{k\Omega}$，$\tau = 0.5\,\mathrm{ns}$。
- $C_{gd1}$：由[[#eq-rgd]]，以$R_X$代替$R_L'$：$10\,\mathrm{k} + 0.5\,\mathrm{k} + 2\times10^{-3}\times10^4\times500 = 20.5\,\mathrm{k\Omega}$，$\tau = 0.205\,\mathrm{ns}$。
- $C_{gs2}$（从$X$到$M_2$接地的栅极）：$R_X = 500\,\Omega$，$\tau = 0.025\,\mathrm{ns}$。
- $C_{gd2} + C_L$（从输出到地）：$60\,\mathrm{fF}\times10\,\mathrm{k\Omega} = 0.6\,\mathrm{ns}$。

总和为$1.33\,\mathrm{ns}$，所以$f_H \approx 1/(2\pi\times1.33\,\mathrm{ns}) = 120\,\mathrm{MHz}$，在相同增益下是CS级$50\,\mathrm{MHz}$的$2.4$倍。$C_{gd}$的时间常数从$2.2$降到$0.2\,\mathrm{ns}$；带宽现在受输出节点和输入的限制，这正是设计者希望的位置。
:::
:::

## 增益与带宽的折中

当主极点位于跨导为$g_m$、输出电阻为$R$、电容为$C$的级的输出端时，增益为$g_mR$，带宽为$1/(2\pi RC)$，所以两者之积

$$
\mathrm{GBW} = A_Mf_H = \frac{g_m}{2\pi C}
$$ {#eq-gbw}

与$R$无关：增大负载电阻使增益升高、带宽降低，二者恰好成比例。要改善这一乘积，必须增大$g_m$（更多电流，或更低的过驱动电压）或减小电容。同样恒定的增益带宽积也描述了采用主极点补偿的运算放大器，并且借助负反馈，设计者可以用其中一个换取另一个（[[electronics-2/feedback]]）。

级联相同的级会使带宽变窄。对$n$个相同、互不影响、各在$f_1$处有单个极点的级，总响应为$1/(1 + jf/f_1)^n$，其$3\,\mathrm{dB}$频率为

$$
f_{H,n} = f_1\sqrt{2^{1/n} - 1},
$$ {#eq-shrinkage}

两级为$0.64f_1$，三级为$0.51f_1$，$n$很大时约为$0.83f_1/\sqrt n$。

::: widget plot
f: sqrt(2^(1/x) - 1); 0.833/sqrt(x)
x: 1, 10
y: 0, 1.05
labels: f_{H,n}/f_1; 0.833/\sqrt{n}
caption: $n$个相同的单极点级级联后的带宽相对于单级带宽之比，及其大$n$近似。三级损失一半带宽；十级损失四分之三。对给定的总增益，用几个中等增益的级比用一个极高增益的级更好，因为每级的带宽随其增益下降而增大——但这种改善会饱和，这就是实际放大器在一个反馈环内很少超过三四级的原因。
:::

::: application 以$f_T$来思考：为什么无线电接收机使用共源共栅结构
$5\,\mathrm{GHz}$的低噪声放大器需要在仅比典型CMOS晶体管$f_T$低几倍的频率上获得电压增益。普通CS级会把大部分增益损失在被密勒倍增的$C_{gd}$上，还会把输出反馈到输入，使输入匹配依赖于负载。因此，截至2026年，几乎每一个集成LNA都是电感负反馈的共源共栅结构：共源共栅消除了密勒效应并隔离了输入与输出，电感则在工作频率上把剩余的电容谐振掉（[[rf-microwave]]）。
:::

::: history
密勒（John Milton Miller）在1920年美国标准局的一篇论文中描述了三极管栅极–屏极电容的倍增，解释了为什么三极管放大器的输入阻抗远低于其微小的电极电容所暗示的值；帘栅四极管（肖特基（Walter Schottky），1916年；由赫尔（Albert Hull）于1926年发展）和五极管的发明，部分就是为了消除这一效应。贾科莱托（Lawrence Giacoletto）的混合π模型（1954年）为晶体管提供了元件具有物理意义、随频率变化的小信号模型。开路时间常数法由麻省理工学院的桑顿（Richard Thornton）、瑟尔（Campbell Searle）及其同事在1960年代发表，并通过Gray与Searle 1969年的教科书《电子学原理》（Electronic Principles）得到普及；短路时间常数法是它的低频对偶。
:::

## 后续内容

频率响应是通往反馈的桥梁。引入负反馈后，放大器的带宽乘以与其增益被除以的相同因子，但开环放大器的极点此时决定环路是否稳定（[[electronics-2/feedback]]，[[electronics-2/stability-compensation]]）。[[#ex-cs-exact]]中看到的极点分裂是两级运算放大器中密勒补偿的基础（[[electronics-2/operational-amplifier-design]]）。在射频下，本章的晶体管模型与传输线和匹配网络结合（[[rf-microwave]]）；在数字电路中，同样的电容和电阻决定门延迟（[[digital-ic]]）。

::: summary
- 放大器的增益为$A_MF_L(s)F_H(s)$：耦合电容和旁路电容决定$f_L$，器件电容和负载电容决定$f_H$；主极点使两者都得以简化。
- 短路时间常数：$\omega_L \approx \sum 1/(C_iR_i^s)$，其他电容短路。发射极和源极旁路电容看到的电阻很小（$\approx 1/g_m$），通常占主导。
- 高频模型加入$C_{gs}, C_{gd}$（MOSFET）或$C_\pi, C_\mu, r_x$（BJT）；特征频率$f_T = g_m/[2\pi(C_{gs} + C_{gd})]$度量本征速度，而不是电路带宽。
- 密勒定理：跨接在反相增益$-A$两端的电容在输入端表现为$C(1 + A)$。它通常决定CS级和CE级的带宽。
- 开路时间常数：$\omega_H \approx 1/\sum C_iR_i^o$，其他电容开路；$C_{gd}$看到$R_G + R_L' + g_mR_GR_L'$。这一方法还显示出应当修正哪个电容。
- CG级、跟随器和共源共栅结构避开了密勒倍增，在相同增益下比CS级快得多。
- 在一级的输出端，$\mathrm{GBW} = g_m/(2\pi C)$；$n$个相同的级级联后带宽为$f_1\sqrt{2^{1/n} - 1}$。
:::

## 习题

::: exercise 特征频率 {level=1 check="10e-3/(2*pi*50e-15)"}
一只MOSFET$g_m = 10\,\mathrm{mS}$，$C_{gs} + C_{gd} = 50\,\mathrm{fF}$。求$f_T$（以赫兹计）。
::: solution
$f_T = g_m/[2\pi(C_{gs} + C_{gd})] = 10^{-2}/(2\pi\times5\times10^{-14}) = 31.8\,\mathrm{GHz}$。
:::
:::

::: exercise 密勒电容 {level=1 check="102e-12"}
一只$2\,\mathrm{pF}$电容连接增益为$-50$的反相放大器的输入与输出。求等效输入电容（以法计）。
::: solution
$C(1 + A) = 2\times51 = 102\,\mathrm{pF}$。
:::
:::

::: exercise 耦合电容的极点 {level=1 check="1/(2*pi*1e-6*10e3)"}
一只$1\,\mathrm{\mu F}$耦合电容把$1\,\mathrm{k\Omega}$的信号源接到$9\,\mathrm{k\Omega}$的放大器输入端。求极点频率（以赫兹计）。
::: solution
$f = 1/[2\pi C(R_1 + R_2)] = 1/(2\pi\times10^{-6}\times10^4) = 15.9\,\mathrm{Hz}$。
:::
:::

::: exercise BJT的特征频率 {level=2 check="(1e-3/0.026)/(2*pi*11e-12)"}
一只偏置在$I_C = 1\,\mathrm{mA}$的BJT，$C_\pi = 10\,\mathrm{pF}$，$C_\mu = 1\,\mathrm{pF}$。求$f_T$（以赫兹计），以及$\beta = 100$时的β截止频率$f_\beta$。
::: solution
$g_m = 38.5\,\mathrm{mS}$，所以$f_T = 0.0385/(2\pi\times11\times10^{-12}) = 557\,\mathrm{MHz}$，$f_\beta = f_T/\beta = 5.6\,\mathrm{MHz}$。在$f_\beta$以上，电流增益以$20\,\mathrm{dB/decade}$下降。
:::
:::

::: exercise CS级的开路时间常数 {level=2 check="1/(2*pi*(100e-15*50e3+20e-15*(50e3*21+20e3)+100e-15*20e3))"}
一个CS级$R_{\text{sig}} = 50\,\mathrm{k\Omega}$，$g_m = 1\,\mathrm{mS}$，$R_L' = 20\,\mathrm{k\Omega}$，$C_{gs} = 100\,\mathrm{fF}$，$C_{gd} = 20\,\mathrm{fF}$，$C_L = 100\,\mathrm{fF}$。估算$f_H$（以赫兹计）。
::: solution
$\tau_{gs} = 100\,\mathrm{fF}\times50\,\mathrm{k\Omega} = 5\,\mathrm{ns}$；$R_{gd}^o = 50 + 20 + 10^{-3}\times50\times20\times10^{3}\,\mathrm{k\Omega} = 1070\,\mathrm{k\Omega}$，$\tau_{gd} = 21.4\,\mathrm{ns}$；$\tau_L = 2\,\mathrm{ns}$。总计$28.4\,\mathrm{ns}$，所以$f_H \approx 5.6\,\mathrm{MHz}$。$C_{gd}$一项占总和的四分之三。
:::
:::

::: exercise 三个相同的级 {level=2 check="10e6*sqrt(2^(1/3)-1)"}
三个相同、互不影响的级各在$10\,\mathrm{MHz}$处有单个极点。求级联的带宽（以赫兹计）。
::: solution
由[[#eq-shrinkage]]，$f_H = 10\,\mathrm{MHz}\times\sqrt{2^{1/3} - 1} = 10\times0.510 = 5.10\,\mathrm{MHz}$。
:::
:::

::: exercise 确定源极旁路电容 {level=2 check="1/(2*pi*100*(1000/6))"}
一个$g_m = 5\,\mathrm{mS}$的CS级，源极电阻$R_S = 1\,\mathrm{k\Omega}$由$C_S$旁路。求使极点位于$100\,\mathrm{Hz}$的$C_S$（以法计）。
::: solution
$C_S$看到的电阻为$R_S\parallel(1/g_m) = 1000\parallel200 = 166.7\,\Omega$，所以$C_S = 1/(2\pi\times100\times166.7) = 9.55\,\mathrm{\mu F}$。零点位于$1/(2\pi R_SC_S) = 16.7\,\mathrm{Hz}$，在极点之下，理应如此：在两者之间，增益从其负反馈值$g_mR_D/(1 + g_mR_S)$上升到$g_mR_D$，即增大$1 + g_mR_S = 6$倍。
:::
:::

::: exercise 高频传递函数 {level=3}
由[[#prop-cs-hf]]证明中给出的两个节点方程推导[[#eq-cs-hf]]，并证明若$b_1^2 \gg 4b_2$，两个极点近似为$\omega_{p1} = 1/b_1$和$\omega_{p2} = b_1/b_2$。
::: hint
第二部分，写$1 + b_1s + b_2s^2 = (1 + s/\omega_{p1})(1 + s/\omega_{p2})$并比较系数。
:::
::: solution
由漏极方程，$V_g = -V_o\,\frac{1/R_L' + s(C_L + C_{gd})}{g_m - sC_{gd}}$。代入乘以$R_{\text{sig}}$后的栅极方程：$V_g\bigl[1 + sR_{\text{sig}}(C_{gs} + C_{gd})\bigr] - sR_{\text{sig}}C_{gd}V_o = V_{\text{sig}}$。于是

$$
-V_o\left\{\frac{\bigl[1/R_L' + s(C_L + C_{gd})\bigr]\bigl[1 + sR_{\text{sig}}(C_{gs} + C_{gd})\bigr]}{g_m - sC_{gd}} + sR_{\text{sig}}C_{gd}\right\} = V_{\text{sig}}.
$$

两边乘以$R_L'(g_m - sC_{gd})$，花括号变为$[1 + sR_L'(C_L + C_{gd})][1 + sR_{\text{sig}}(C_{gs} + C_{gd})] + sR_{\text{sig}}R_L'C_{gd}(g_m - sC_{gd})$。展开后，$s$的系数为$R_L'(C_L + C_{gd}) + R_{\text{sig}}(C_{gs} + C_{gd}) + g_mR_{\text{sig}}R_L'C_{gd} = b_1$，$s^2$的系数为$R_L'R_{\text{sig}}[(C_L + C_{gd})(C_{gs} + C_{gd}) - C_{gd}^2] = b_2$。所以$V_o/V_{\text{sig}} = -R_L'(g_m - sC_{gd})/(1 + b_1s + b_2s^2)$，即[[#eq-cs-hf]]。比较系数，$b_1 = 1/\omega_{p1} + 1/\omega_{p2}$，$b_2 = 1/(\omega_{p1}\omega_{p2})$。若$\omega_{p2} \gg \omega_{p1}$，则$b_1 \approx 1/\omega_{p1}$，$\omega_{p2} = 1/(b_2\omega_{p1}) \approx b_1/b_2$。对[[#ex-cs-exact]]：$b_1/b_2 = 3.2\times10^{-9}/3.5\times10^{-19} = 9.1\times10^9\,\mathrm{rad/s}$，即$1.46\,\mathrm{GHz}$，接近精确值$1.40\,\mathrm{GHz}$。
:::
:::

::: exercise 按增益带宽积确定偏置 {level=3 check="2*pi*100e6*1e-12*0.2/2"}
一个带有源负载的CS级驱动$1\,\mathrm{pF}$负载电容，该电容决定其主极点。在$V_{OV} = 0.2\,\mathrm{V}$下，多大的漏极电流（以安计）能给出$100\,\mathrm{MHz}$的增益带宽积？若把过驱动电压提高到$0.4\,\mathrm{V}$，所需电流会怎样？
::: solution
由[[#eq-gbw]]，$g_m = 2\pi\times10^8\times10^{-12} = 0.628\,\mathrm{mS}$。由$g_m = 2I_D/V_{OV}$，$I_D = g_mV_{OV}/2 = 0.628\times10^{-3}\times0.1 = 62.8\,\mathrm{\mu A}$。在$V_{OV} = 0.4\,\mathrm{V}$时，同样的$g_m$需要$126\,\mathrm{\mu A}$，功耗加倍：只要晶体管自身的电容与$C_L$相比仍很小，单位功耗的速度在低过驱动电压下最好。
:::
:::

::: exercise 含基极电阻的CE级中的密勒效应 {level=3}
一个CE级$g_m = 40\,\mathrm{mS}$，$r_\pi = 2.5\,\mathrm{k\Omega}$，$r_x = 100\,\Omega$，$C_\pi = 10\,\mathrm{pF}$，$C_\mu = 1\,\mathrm{pF}$，由$R_{\text{sig}} = 1\,\mathrm{k\Omega}$驱动，$R_L' = 2.5\,\mathrm{k\Omega}$（无负载电容）。用开路时间常数法估算$f_H$，并与密勒输入极点估计相比较。
::: hint
两个电容在基极一侧看到的都是电阻$R_\pi' = r_\pi\parallel(R_{\text{sig}} + r_x)$。
:::
::: solution
$R_\pi' = 2500\parallel1100 = 764\,\Omega$。对$C_\pi$：$\tau_\pi = 10\,\mathrm{pF}\times764\,\Omega = 7.64\,\mathrm{ns}$。对$C_\mu$，用[[#eq-rgd]]并取$R_G = R_\pi'$：$R_\mu^o = 764 + 2500 + 0.04\times764\times2500 = 79.7\,\mathrm{k\Omega}$，$\tau_\mu = 79.7\,\mathrm{ns}$。总和$87.3\,\mathrm{ns}$，$f_H \approx 1.82\,\mathrm{MHz}$。密勒：$C_{\text{in}} = 10 + 1\times(1 + 100) = 111\,\mathrm{pF}$，$f_{p,\text{in}} = 1/(2\pi\times764\times111\times10^{-12}) = 1.88\,\mathrm{MHz}$，两者接近，因为没有负载电容。中频增益为$-g_mR_L'\,r_\pi/(r_\pi + r_x + R_{\text{sig}}) = -100\times0.694 = -69$，所以增益带宽积约为$125\,\mathrm{MHz}$，是这只晶体管$f_T = 579\,\mathrm{MHz}$的四分之一。
:::
:::
