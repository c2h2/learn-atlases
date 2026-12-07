在[[power-electronics/dc-dc-converters]]中设计的变换器，只在一个输入电压、一个负载和一组元件值下产生正确的输出电压。而在运行中，这些量没有一个保持不变：电池放电，市电跌落，处理器的电流在一微秒内跳变一百安培，电容老化。**反馈环路**测量输出，将其与基准比较并调整占空比，通常每秒数十万次。设计这一环路需要一个描述输出如何响应占空比的模型——而每隔几微秒就改变一次电路拓扑的开关变换器，显然根本不是一个线性时不变系统。

解决办法是**平均**。在一个开关周期内纹波很小，开关动作可以用其平均值代替，从而得到一个连续的非线性模型；在工作点附近将其线性化，就得到可以用[[control-systems/frequency-response-methods]]和[[control-systems/compensator-design]]中的方法处理的传递函数。本章推导基本变换器的平均模型和小信号模型，求出它们的特征动态——包括升压变换器中麻烦的右半平面零点——并设计电压模式和电流模式控制器。[[control-systems/pid-control]]中的PI和串级思想将贯穿始终。

## 平均模型

::: definition 开关周期平均 {#def-average}
波形$x(t)$的**开关周期平均**（或滑动平均）为

$$
\langle x\rangle_{T_s}(t) = \frac1{T_s}\int_{t - T_s}^{t}x(\tau)\,\dd\tau .
$$

它消除了开关纹波，同时跟随相对于$f_s$缓慢的变化。占空比$d(t)$允许逐周期变化。
:::

平均运算与元件定律可交换。把$v_L = L\,\dd i_L/\dd t$在窗口上积分，得$\langle v_L\rangle_{T_s}(t) = \frac{L}{T_s}[i_L(t) - i_L(t - T_s)]$，而右边恰好是$L$乘以$\langle i_L\rangle_{T_s}$的导数；所以$L\,\frac{\dd}{\dd t}\langle i_L\rangle_{T_s} = \langle v_L\rangle_{T_s}$，同样有$C\,\frac{\dd}{\dd t}\langle v_C\rangle_{T_s} = \langle i_C\rangle_{T_s}$。因此，平均电感电流和平均电容电压服从把每个元件的电压或电流换成其平均值后的电路方程。

::: theorem 状态空间平均 {#thm-ssa}
设在连续导通下，状态向量为$\mathbf x$（电感电流和电容电压）、输入为$\mathbf u$的变换器，在开关导通时服从$\dot{\mathbf x} = \mathbf A_1\mathbf x + \mathbf B_1\mathbf u$，在开关关断时服从$\dot{\mathbf x} = \mathbf A_2\mathbf x + \mathbf B_2\mathbf u$。若变换器的固有频率以及$d$和$\mathbf u$的变化频率都远低于$f_s$，则平均状态近似服从

$$
\frac{\dd\langle\mathbf x\rangle}{\dd t} = \left[d\mathbf A_1 + d'\mathbf A_2\right]\langle\mathbf x\rangle + \left[d\mathbf B_1 + d'\mathbf B_2\right]\langle\mathbf u\rangle ,
$$ {#eq-ssa}

其中$d' = 1 - d$。在稳态下（$\dd/\dd t = 0$，$d = D$），它化为伏秒平衡和电荷平衡。
:::

::: proof
在从$t_0$开始的一个周期内，状态的变化为$\int\dot{\mathbf x}\,\dd t = \int_{on}(\mathbf A_1\mathbf x + \mathbf B_1\mathbf u)\,\dd t + \int_{off}(\mathbf A_2\mathbf x + \mathbf B_2\mathbf u)\,\dd t$。若$\mathbf x$和$\mathbf u$在一个周期内变化很小（即[[power-electronics/dc-dc-converters#def-small-ripple]]中的小纹波近似，现在应用于缓变量），在每个积分内就可以用它们的平均值代替，得到$T_s\{[d\mathbf A_1 + d'\mathbf A_2]\langle\mathbf x\rangle + [d\mathbf B_1 + d'\mathbf B_2]\langle\mathbf u\rangle\}$。除以$T_s$，并把每周期的变化量除以$T_s$等同于平均值的导数，即得[[#eq-ssa]]。近似误差与纹波同阶，并随所关心的频率接近$f_s/2$而增大，在那里平均不再成立（此时需要采样数据模型）。Middlebrook和Ćuk 1976年的论文给出了完整的推导。
:::

对输入为$v_g$的**降压变换器**，平均方程（省去尖括号）为

$$
L\frac{\dd i}{\dd t} = d\,v_g - v,\qquad C\frac{\dd v}{\dd t} = i - \frac vR ,
$$

对**升压变换器**为

$$
L\frac{\dd i}{\dd t} = v_g - d'v,\qquad C\frac{\dd v}{\dd t} = d'i - \frac vR .
$$ {#eq-boost-avg}

降压变换器的方程对状态是线性的（乘积$dv_g$只涉及输入）。升压变换器的方程含有控制输入与状态的乘积$d'v$和$d'i$：即使经过平均，升压变换器也是一个**非线性**系统。它那些棘手的动态特性正源于这一非线性。

## 小信号传递函数

把每个平均量写成直流工作值加上一个小扰动，$d = D + \hat d$，$v_g = V_g + \hat v_g$，$i = I + \hat i$，$v = V + \hat v$，代入平均方程，消去直流项（它们满足稳态关系），并舍去$\hat d\hat v$之类的二阶乘积项。结果是一个线性模型，其传递函数描述输出如何响应占空比和输入电压的小变化。

::: proposition 降压变换器的小信号模型 {#prop-buck-ss}
降压变换器的**控制-输出**传递函数和**输入-输出**传递函数为

$$
G_{vd}(s) = \frac{\hat v}{\hat d} = \frac{V_g}{1 + s\dfrac LR + s^2LC},\qquad G_{vg}(s) = \frac{\hat v}{\hat v_g} = \frac{D}{1 + s\dfrac LR + s^2LC} .
$$ {#eq-buck-gvd}

两者都在滤波器的谐振频率$\omega_0 = 1/\sqrt{LC}$处有一对极点，品质因数为$Q = R\sqrt{C/L}$。
:::

::: proof
对$L\,\dd i/\dd t = dv_g - v$施加扰动：$L\,\dd\hat i/\dd t = D\hat v_g + V_g\hat d + \hat d\hat v_g - \hat v$，舍去$\hat d\hat v_g$，在拉普拉斯域中得$sL\hat I = D\hat V_g + V_g\hat D - \hat V$。电容方程本身已是线性的：$sC\hat V = \hat I - \hat V/R$，所以$\hat I = \hat V(sC + 1/R)$。代入得$\hat V(s^2LC + sL/R + 1) = D\hat V_g + V_g\hat D$，由此得到两个传递函数。把$1 + sL/R + s^2LC$与$1 + s/(Q\omega_0) + s^2/\omega_0^2$比较，得$\omega_0$以及$1/(Q\omega_0) = L/R$，即$Q = R\sqrt{C/L}$。
:::

因此，降压变换器的动态特性就是带负载$R$的输出LC滤波器的动态特性——一个二阶低通，其谐振峰在轻载时（$R$大，$Q$大）很尖——再乘以$V_g$。实际电容在$\omega_{esr} = 1/(R_{esr}C)$处附加一个**ESR零点**，它抬高了高频响应，在许多使用电解电容的设计中占有重要地位。

::: theorem 升压变换器的控制-输出传递函数及其右半平面零点 {#thm-boost-rhpz}
对CCM下的升压变换器，

$$
G_{vd}(s) = \frac{V}{D'}\cdot\frac{1 - s\dfrac{L}{D'^2R}}{1 + s\dfrac{L}{D'^2R} + s^2\dfrac{LC}{D'^2}},
$$ {#eq-boost-gvd}

其极点在$\omega_0 = D'/\sqrt{LC}$，$Q = D'R\sqrt{C/L}$，并有一个**右半平面零点**位于

$$
\omega_z = \frac{D'^2R}{L} .
$$ {#eq-rhpz}
:::

::: proof
用$d' = D' - \hat d$对[[#eq-boost-avg]]施加扰动，保留一阶项。电感：$sL\hat I = \hat V_g - D'\hat V + V\hat D$。电容：$sC\hat V = D'\hat I - I\hat D - \hat V/R$，其中$I = V/(D'R)$。令$\hat V_g = 0$；由第一式，$\hat I = (V\hat D - D'\hat V)/(sL)$。代入第二式并乘以$sL$：

$$
s^2LC\hat V = D'V\hat D - D'^2\hat V - sLI\hat D - \frac{sL}{R}\hat V .
$$

整理得$\hat V\left(s^2LC + \frac{sL}{R} + D'^2\right) = \hat D\left(D'V - sL\frac{V}{D'R}\right)$，所以

$$
G_{vd} = \frac{D'V\left(1 - \dfrac{sL}{D'^2R}\right)}{D'^2\left(1 + \dfrac{sL}{D'^2R} + \dfrac{s^2LC}{D'^2}\right)} ,
$$

这就是[[#eq-boost-gvd]]。分子的零点在$s = +D'^2R/L$，位于右半平面。
:::

右半平面零点有清楚的物理来源。升压变换器只在关断时间$d'T_s$内向输出输送能量。如果控制器增大$d$以提高输出，其**直接**效果是缩短关断时间，于是到达输出的电流减少，电压先是**下降**；只有当电感电流在许多个周期中逐渐增大之后，输出才会上升。右半平面零点使阶跃响应一开始朝错误的方向走，并在其幅值上升的同时贡献相位**滞后**（最多$-90^\circ$），这对反馈环路来说是最糟糕的组合。由于零点随$D'$减小和$R$减小而移向更低的频率，它在低输入电压和满载时最为严重。实际后果是一个硬性限制：围绕升压（或升降压、反激）变换器的电压环的穿越频率必须远低于$\omega_z$，通常低于其五分之一。

::: widget plot
f: 20*log10(12/(1 - d)^2*sqrt(1 + (10^x/((1 - d)^2*76394))^2)/sqrt((1 - (10^x/((1 - d)*2250.8))^2)^2 + (10^x/((1 - d)^2*33.94*2250.8))^2)); -atan(10^x/((1 - d)^2*76394))*180/pi - atan2(10^x/((1 - d)^2*33.94*2250.8), 1 - (10^x/((1 - d)*2250.8))^2)*180/pi
x: 1, 5.5
y: -280, 80
sliders: d=0.5:0:0.75:0.01
hlines: 0; -180
labels: 20\log_{10}\lvert G_{vd}\rvert\ (\mathrm{dB}); \angle G_{vd}\ (\text{度})
caption: 由$12\,\mathrm{V}$供电、$L = 50\,\mathrm{\mu H}$、$C = 100\,\mathrm{\mu F}$、$R = 24\,\Omega$的升压变换器的控制-输出传递函数伯德图，横轴为$\log_{10}f$（Hz），滑块为占空比$d$。$d = 0.5$时，LC谐振位于$1.1\,\mathrm{kHz}$（由于这一理想模型没有损耗，谐振峰很高），右半平面零点位于$19\,\mathrm{kHz}$；越过谐振后相位降到$-180^\circ$，然后右半平面零点把它继续拖向$-270^\circ$，而幅值不再下降而是趋于平坦。提高$d$——相当于在相同输出下降低输入电压——可以看到直流增益$V/D'$升高，而谐振和右半平面零点都下移，零点下移得最快（按$D'^2$）。
:::

::: example 右半平面零点在哪里？ {#ex-rhpz}
图中的升压变换器运行于$D = 0.5$（$12\,\mathrm{V}$到$24\,\mathrm{V}$，$1\,\mathrm{A}$）。求$f_0$、$Q$和$f_z$，以及合理的最大电压环穿越频率。若输入跌落到$8\,\mathrm{V}$而输出和负载不变，$f_z$会怎样？
::: solution
$D' = 0.5$。$f_0 = D'/(2\pi\sqrt{LC}) = 0.5/(2\pi\sqrt{5\times10^{-9}}) = 1.13\,\mathrm{kHz}$；$Q = D'R\sqrt{C/L} = 0.5\times24\times\sqrt2 = 17$（非常高，因为这一模型没有电阻；实际变换器的$Q$为$2$–$5$）；$f_z = D'^2R/(2\pi L) = 0.25\times24/(2\pi\times5\times10^{-5}) = 19.1\,\mathrm{kHz}$。穿越频率要低于约$f_z/5$，所以环路带宽被限制在约$4\,\mathrm{kHz}$——尽管变换器的开关频率是比如$200\,\mathrm{kHz}$。

输入为$8\,\mathrm{V}$时，$D' = 1/3$，$f_z = (1/9)\times24/(2\pi\times5\times10^{-5}) = 8.5\,\mathrm{kHz}$：零点下降了一半以上，所以环路必须按最低输入电压和最大负载来设计。这就是升压PFC级——其有效占空比在整个市电周期内扫过很大范围——只使用$10$–$20\,\mathrm{Hz}$带宽的电压环、而由内部的快速电流环承担实际工作的原因。
:::
:::

## 电压模式控制

在**电压模式控制**中，输出电压经增益为$H$的分压器检测，与基准比较，误差由补偿器$G_c(s)$处理，补偿器的输出$v_c$与幅值为$V_M$的锯齿波斜坡比较，以确定占空比。

::: definition PWM调制器增益与环路增益 {#def-loop-gain}
把控制电压$v_c$与峰峰值为$V_M$的锯齿波斜坡相比较的脉宽调制器产生$d = v_c/V_M$，即**调制器增益**$\hat d/\hat v_c = 1/V_M$。电压模式变换器的**环路增益**为

$$
T(s) = G_c(s)\,\frac1{V_M}\,G_{vd}(s)\,H ,
$$ {#eq-loop-gain}

闭环使输入和负载扰动衰减为$1/(1 + T)$：闭环输入-输出传递函数为$G_{vg}/(1 + T)$，闭环输出阻抗为$Z_{out}/(1 + T)$，其中$Z_{out}$为开环输出阻抗。
:::

设计目标与任何反馈环路相同：低频处有大的环路增益（一个积分器，以实现零稳态误差），穿越频率$f_c$尽可能高（降压变换器通常为$f_s/10$到$f_s/5$，升压变换器则要低于右半平面零点），相位裕度为$45^\circ$–$60^\circ$（[[control-systems/frequency-response-methods#def-margins]]）。对降压变换器而言，难点是双极点：在$f_0$以上被控对象的相位趋近$-180^\circ$，所以在$f_0$以上穿越的补偿器必须提供超前相位。标准的答案是**PID型**（常称为三型）补偿器：

$$
G_c(s) = G_{cm}\left(1 + \frac{\omega_L}{s}\right)\frac{1 + s/\omega_z}{1 + s/\omega_p} ,
$$ {#eq-pid-comp}

即一个转折频率$\omega_L$远低于穿越频率的积分项，以及一个零点在穿越频率以下、极点在其以上的超前项，零点和极点位于使$f_c$处超前相位最大的几何平均位置上（[[control-systems/compensator-design#thm-max-lead]]）。

::: algorithm 电压模式补偿器设计 {#alg-vm-design}
1. 计算未补偿的环路增益$T_u = G_{vd}H/V_M$，并选择穿越频率$f_c$。
2. 计算$\angle T_u(j2\pi f_c)$；所需的超前相位为$\theta = \mathrm{PM} - 180^\circ - \angle T_u$，再加上积分项将要消耗的几度（$\arctan(f_L/f_c)$）。
3. 把超前零点和极点放在$f_z = f_c\sqrt{(1 - \sin\theta)/(1 + \sin\theta)}$和$f_p = f_c\sqrt{(1 + \sin\theta)/(1 - \sin\theta)}$处。
4. 把积分转折频率$f_L$放在$f_c$以下约十倍频处。
5. 选择$G_{cm}$使$\lvert T(j2\pi f_c)\rvert = 1$。
6. 在所有工作点上检查环路增益（轻载使$Q$升高；输入电压改变增益），并仿真负载阶跃。
:::

::: example 3.3 V降压变换器的电压模式环路 {#ex-vm-buck}
为[[power-electronics/dc-dc-converters#ex-buck-design]]中的降压变换器设计电压模式补偿器：$V_g = 12\,\mathrm{V}$，$V = 3.3\,\mathrm{V}$，$L = 3.3\,\mathrm{\mu H}$，$C = 66\,\mathrm{\mu F}$（陶瓷电容，ESR可忽略），满载$R = 0.66\,\Omega$，$f_s = 500\,\mathrm{kHz}$。基准为$0.8\,\mathrm{V}$（$H = 0.8/3.3$），斜坡$V_M = 1\,\mathrm{V}$。目标是$f_c = 50\,\mathrm{kHz}$，相位裕度$52^\circ$。
::: solution
被控对象：$f_0 = 1/(2\pi\sqrt{LC}) = 10.8\,\mathrm{kHz}$，$Q = R\sqrt{C/L} = 2.95$。在$50\,\mathrm{kHz}$处，[[#eq-buck-gvd]]给出$\lvert G_{vd}\rvert = 0.584$，所以$\lvert T_u\rvert = 0.584\times0.2424 = 0.142$（$-17\,\mathrm{dB}$），$\angle T_u = -175.6^\circ$。

第2步：所需超前相位为$52 - 180 + 175.6 = 47.6^\circ$；加上积分转折频率在$f_c/10$处所需的$\arctan(0.1) = 5.7^\circ$，得$\theta = 53.3^\circ$。第3步：$\sqrt{(1 - \sin\theta)/(1 + \sin\theta)} = 0.331$，所以$f_z = 16.6\,\mathrm{kHz}$，$f_p = 151\,\mathrm{kHz}$。第4步：$f_L = 5\,\mathrm{kHz}$。第5步：在$f_c$处积分因子的幅值为$1.005$，超前因子为$\sqrt{f_p/f_z} = 3.02$，所以$G_{cm} = 1/(0.142\times1.005\times3.02) = 2.33$（$7.3\,\mathrm{dB}$）。

对完整环路增益的数值检验证实：在$50.0\,\mathrm{kHz}$处有唯一的穿越，相位裕度为$52.0^\circ$。闭环输出阻抗在$38\,\mathrm{kHz}$附近达到峰值$61\,\mathrm{m\Omega}$，而开环为$0.66\,\Omega$；在平均模型上仿真$2.5\,\mathrm{A}$的负载阶跃，输出下跌$94\,\mathrm{mV}$（$2.8\,\%$），约$47\,\mathrm{\mu s}$后恢复到该偏差的$10\,\%$以内。补偿器用一个运放（误差放大器）、三个电容和三个电阻实现。
:::
:::

::: warning 平均模型止步于开关频率的一半
由平均模型计算的环路增益在纸面上可以使穿越发生在任何频率。实际变换器做不到：调制器每个周期对控制电压采样一次，这增加了延迟，并使模型在$f_s/2$附近失去意义；而且经补偿器反馈回来的任何开关纹波都会调制占空比。要把$f_c$保持在约$f_s/5$以下，确保补偿器的高频极点在$f_s$处衰减纹波，并记住数字控制器还会增加一到两个采样周期的延迟（[[control-systems/digital-control]]）。
:::

## 电流模式控制

电压模式控制把电感电流当作一个它看不到的内部状态。**电流模式控制**围绕电感电流增加一个内环。在最常见的**峰值电流模式控制**中，开关在每个周期开始时由时钟开通，当检测到的电感（开关）电流达到由外部电压补偿器设定的控制电平$i_c$时关断。内环在单个开关周期内起作用——这已是环路所能达到的最快速度——它使电感从外环的角度看几乎就像一个电流源。

好处是可观的：LC滤波器的双极点分裂为一个由输出电容和负载决定的低频极点和一个外环通常可以忽略的高频极点，所以一个简单的PI（二型）补偿器就足够了；输入电压前馈是固有的，因为$v_g$的变化改变了电流斜率，并在同一周期内得到校正；每个周期的峰值电流都受到限制，从而免费提供了过流保护；并联的变换器自然地均流。代价是内环本身的稳定性问题。

::: theorem 峰值电流控制的次谐波不稳定 {#thm-subharmonic}
在峰值电流模式控制下，设电感电流斜率为$m_1$（上升，开关导通）和$-m_2$（下降，开关关断），并从控制电平中减去一个斜率为$-m_a$的人工补偿斜坡，则第$n$个周期开始时电感电流的小扰动$\hat i_n$按

$$
\hat i_{n+1} = \alpha\,\hat i_n,\qquad \alpha = -\frac{m_2 - m_a}{m_1 + m_a}
$$ {#eq-alpha}

传播。电流环稳定当且仅当$\lvert\alpha\rvert < 1$。没有补偿时（$m_a = 0$），这要求$m_2 < m_1$，对降压、升压和升降压变换器而言即$D < 0.5$。选择$m_a \ge m_2/2$可保证在任何占空比下都稳定，而$m_a = m_2$给出$\alpha = 0$，即**无差拍**响应。
:::

::: proof
在稳态下，电流从$I_0$以$m_1$上升，直到在$t = DT_s$处与下降的控制电平$i_c - m_at$相遇，所以$I_0 + m_1DT_s = i_c - m_aDT_s$，然后以$m_2$下降直到周期结束。使起始电流扰动$\hat i_n$，并设关断时刻变为$DT_s - \delta$。扰动后的电流在$I_0 + \hat i_n + m_1(DT_s - \delta) = i_c - m_a(DT_s - \delta)$时与控制电平相遇；减去标称方程得$\hat i_n - m_1\delta = m_a\delta$，所以$\delta = \hat i_n/(m_1 + m_a)$。由于控制电平在下降，提前$\delta$关断意味着在比标称值高$m_a\delta$的电流处关断。此后电流以$m_2$下降的时间比标称值长$\delta$，所以在周期结束时它与标称值相差$m_a\delta - m_2\delta = -\dfrac{m_2 - m_a}{m_1 + m_a}\hat i_n$，这就是[[#eq-alpha]]。等比数列$\alpha^n$衰减当且仅当$\lvert\alpha\rvert < 1$。当$m_a = 0$时：$m_2/m_1 < 1$。对降压变换器，$m_1 = (V_g - V)/L$，$m_2 = V/L$，所以$m_2/m_1 = D/D'$，它小于$1$当且仅当$D < 0.5$；升压和升降压变换器由伏秒平衡给出同样的比值$D/D'$（对CCM下的每种变换器都有$m_1D = m_2D'$）。当$m_a = m_2/2$时：对所有正的$m_1$，$\lvert\alpha\rvert = (m_2/2)/(m_1 + m_2/2) < 1$。当$m_a = m_2$时，$\alpha = 0$。
:::

::: widget plot
f: (-(v/(1 - v) - c)/(1 + c))^floor(x); 0
x: 0, 12
y: -3, 3
sliders: v=0.4:0.05:0.8:0.01; c=0:0:1.5:0.05
labels: \hat i_n/\hat i_0; \text{零}
caption: 峰值电流控制变换器在每个开关周期$n$（横轴，以周期计）开始时的电感电流扰动，相对于其初始值。占空比$D$为滑块$v$，$c = m_a/m_1$为补偿斜坡相对于上升斜率的大小。$c = 0$且$D < 0.5$时，扰动符号交替并衰减；在$D = 0.5$以上，它符号交替并**增长**——电流进入每两个周期重复一次的模式，这就是经典的次谐波振荡。加入斜坡：当$c$等于$m_2/m_1 = D/(1 - D)$的一半时，在任何$D$下都保证衰减；当$c = D/(1 - D)$时，扰动在一个周期内消失。
:::

即使在$D = 0.5$以下，斜坡很小的电流环在开关频率的一半处也有一对阻尼很小的极点，表现为控制-输出响应中的谐振峰。里德利（Ridley）的模型把它表示为$f_s/2$处的双极点，$Q = 1/[\pi(m_c D' - 0.5)]$，其中$m_c = 1 + m_a/m_1$；取$m_a \approx m_2$附近的斜坡可得$Q \approx 0.6$，这是阻尼与斜坡过大时电流模式特性丧失之间的良好折中（斜坡极大时，变换器退化为电压模式）。

::: example 升压变换器的斜坡补偿 {#ex-slope-comp}
一个峰值电流模式升压变换器以$200\,\mathrm{kHz}$、$L = 22\,\mathrm{\mu H}$把$12\,\mathrm{V}$升到$36\,\mathrm{V}$；开关电流用$50\,\mathrm{m\Omega}$电阻检测。是否需要补偿？按$m_a = m_2/2$选择斜坡，并给出电流检测比较器处每个开关周期的斜坡电压。$\alpha$是多少？
::: solution
$D = 1 - 12/36 = 0.667 > 0.5$：没有补偿时电流环不稳定。斜率：$m_1 = V_g/L = 12/22\,\mathrm{\mu H} = 0.545\,\mathrm{A/\mu s}$，$m_2 = (V - V_g)/L = 24/22\,\mathrm{\mu H} = 1.09\,\mathrm{A/\mu s}$（比值为$2 = D/D'$，与预期一致）。选$m_a = m_2/2 = 0.545\,\mathrm{A/\mu s}$。经检测电阻，这相当于$0.545\times0.05 = 27.3\,\mathrm{mV/\mu s}$，即在每个$5\,\mathrm{\mu s}$周期内斜坡为$27.3\times5 = 136\,\mathrm{mV}$。于是$\alpha = -(1.09 - 0.545)/(0.545 + 0.545) = -0.5$：每个扰动每周期减半并反号。若要在这一工作点上得到无差拍特性，$m_a = m_2$给出$\alpha = 0$，但在较低占空比下斜坡会多于所需。
:::
:::

内环闭合且得到充分补偿后，外部电压环在一阶近似下看到的是一个电流源$\hat i_c$向输出电容和负载供电。对降压变换器，控制-输出传递函数变为

$$
\frac{\hat v}{\hat i_c} \approx \frac{R}{1 + sRC} ,
$$

即$1/(2\pi RC)$处的单极点（加上ESR零点），一个带高频极点的PI补偿器——**二型**网络——就能给出性能良好、穿越频率约为$f_s$十分之一的环路。对升压变换器，同样的简化给出$\frac{\hat v}{\hat i_c} \approx \frac{RD'}{2}\cdot\frac{1 - s/\omega_z}{1 + sRC/2}$：电流模式控制消除了双极点，但右半平面零点依然存在，因为它是功率级能量流动的固有性质，任何控制律都无法消除它。

::: example 电流模式降压变换器的外环 {#ex-cm-buck}
把[[#ex-vm-buck]]中的$3.3\,\mathrm{V}$降压变换器改为带充分斜坡补偿的峰值电流模式控制，使外环看到$\hat v/\hat i_c \approx R/(1 + sRC)$。电压补偿器直接产生电流指令（单位为每伏误差的安培数），$G_c(s) = K(1 + \omega_z/s)/(1 + s/\omega_p)$。把$\omega_z$放在抵消负载极点的位置，$\omega_p$放在$250\,\mathrm{kHz}$，求满载下穿越频率为$50\,\mathrm{kHz}$时的$K$。相位裕度是多少？轻载时有什么变化？
::: solution
负载极点位于$1/(2\pi RC) = 1/(2\pi\times0.66\times66\times10^{-6}) = 3.65\,\mathrm{kHz}$；把补偿器零点放在这里。于是$(1 + \omega_z/s)\cdot R/(1 + sRC) = R\omega_z/s = 1/(sC)$，环路增益为

$$
T(s) = \frac{KH}{sC}\cdot\frac1{1 + s/\omega_p} .
$$

在$50\,\mathrm{kHz}$处：$\lvert T\rvert = 1$要求$K = 2\pi f_cC\sqrt{1 + (f_c/f_p)^2}/H = 2\pi\times5\times10^4\times66\times10^{-6}\times1.020/0.2424 = 87.2\,\mathrm{A/V}$。相位为$-90^\circ - \arctan(50/250) = -101.3^\circ$，在电流环位于开关频率一半处的极点（里德利模型）再消耗几度之前，相位裕度为$78.7^\circ$。

轻载时$R$增大，负载极点下移，抵消不再精确；但极点以上的环路增益与$R$无关，始终为$KH/(sC)$，所以穿越频率和裕度几乎不变。与之相比，电压模式设计需要一个针对LC谐振调整的超前网络，而谐振的$Q$随负载变化：内部电流环把二阶被控对象变成了一阶的。
:::
:::

::: quiz
一位设计者把升压变换器从电压模式改为峰值电流模式控制，希望把电压环的穿越频率推到右半平面零点之上。能成功吗？
- [ ] 能：内部电流环消除了右半平面零点。
- [ ] 能，只要使用$m_a = m_2$的斜坡补偿。
- [x] 不能：电流模式控制把双极点简化为单极点，但右半平面零点仍在控制-输出传递函数中，仍然限制着穿越频率。
- [ ] 不能，因为电流模式控制不能用于$D = 0.5$以上。
::: solution
右半平面零点来源于这样一个事实：能量只在关断时间内到达升压变换器的输出；提高电流指令会在更大的电流到来之前先缩短这一区间。无论用什么来控制开关，这一点都成立，所以零点也出现在$\hat v/\hat i_c$中。借助斜坡补偿，电流模式可以在$D = 0.5$以上工作，并且因其其他优点而在升压变换器中被广泛使用。
:::
:::

::: application 功率因数校正中的平均电流控制
升压PFC级必须取用与整流市电电压成正比的电流。它使用**平均电流模式控制**：一个带PI补偿器的内环把电感电流的**平均值**（而不是峰值）调节到基准$i^\ast = k\,v_g(t)\,v_{c}$，即整流输入电压波形与慢速外部电压环输出的乘积。电流环的穿越频率为$5$–$20\,\mathrm{kHz}$，足以跟随$100\,\mathrm{Hz}$的整流正弦波。电压环被有意放慢到$10$–$20\,\mathrm{Hz}$，使它忽略大容量电容上的$100\,\mathrm{Hz}$纹波；否则这一纹波会调制电流基准，使输入电流畸变。这一结构就是[[control-systems/pid-control#def-cascade]]中的串级控制。
:::

::: history
开关变换器的平均模型和小信号模型是在加州理工学院系统化的，米德尔布鲁克（R. D. Middlebrook）和丘克（Slobodan Ćuk）在1976年的电力电子专家会议上提出了状态空间平均法；他们的团队还发展了附加元件定理和输入滤波器设计准则。戴施（Cecil Deisch）于1978年描述了电流编程（峰值电流模式）控制，集成电流模式控制器使它在20世纪80年代变得无处不在。维纳布尔（Dean Venable）的K因子法（1983年）为设计者提供了简单的补偿器设计方法，里德利（Raymond Ridley）的电流模式控制采样数据模型（1991年）解释了开关频率一半处的极点和补偿斜坡的作用。自21世纪初以来，变换器的数字控制已变得普遍。
:::

## 后续内容

同样的平均模型描述了[[power-electronics/inverters]]中的逆变器桥臂，其电流环的设计与这里的内环完全相同，而电动机传动和并网变换器中的PI控制器和同步坐标变换将在[[power-electronics/power-electronics-applications]]中展开。数字实现——采样、计算延迟、离散化补偿器——按照[[control-systems/digital-control]]进行。电磁兼容所要求的输入滤波器，会通过变换器的负增量输入电阻与变换器控制相互作用，这一主题见Erickson和Maksimović的著作。

::: summary
- 在开关周期上取平均，可以用一个连续模型代替开关电路（[[#thm-ssa]]），它在远低于$f_s/2$的频率范围内有效；升压和升降压变换器的平均模型是非线性的。
- 在工作点附近线性化，得到降压变换器的$G_{vd} = V_g/(1 + sL/R + s^2LC)$：$1/\sqrt{LC}$处的双极点，$Q = R\sqrt{C/L}$。
- 升压变换器的$G_{vd}$的极点位于$D'/\sqrt{LC}$，右半平面零点位于$D'^2R/L$，在低输入和满载时最严重，它限制了环路的穿越频率。
- 电压模式的环路增益为$T = G_cG_{vd}H/V_M$；带积分作用、并在穿越频率处提供超前的PID型补偿器是降压变换器的标准方案。
- 峰值电流模式控制增加了一个快速内环，它把LC双极点变成单极点并限制电流，但在$D > 0.5$时若无斜坡补偿则不稳定；$m_a \ge m_2/2$可保证稳定。
- 闭环把输入和负载扰动除以$1 + T$；穿越频率保持在约$f_s/5$以下，若存在右半平面零点，还要低于其五分之一。
:::

## 习题

::: exercise 控制-输出响应的直流增益 {level=1 check="24/2"}
一个降压变换器由$24\,\mathrm{V}$供电，PWM斜坡$V_M = 2\,\mathrm{V}$。从控制电压$v_c$到输出电压的直流增益是多少（单位为伏每伏）？
::: solution
$\hat v/\hat v_c = G_{vd}(0)/V_M = V_g/V_M = 24/2 = 12$。
:::
:::

::: exercise 降压变换器的谐振 {level=1 check="1/(2*pi*sqrt(10e-6*100e-6))"}
一个降压变换器$L = 10\,\mathrm{\mu H}$，$C = 100\,\mathrm{\mu F}$，负载为$1\,\Omega$。求其控制-输出双极点的频率（单位为赫兹）及其$Q$。
::: solution
$f_0 = 1/(2\pi\sqrt{LC}) = 1/(2\pi\times3.162\times10^{-5}) = 5.03\,\mathrm{kHz}$；$Q = R\sqrt{C/L} = 1\times\sqrt{10} = 3.16$，谐振峰为$10\,\mathrm{dB}$。
:::
:::

::: exercise 升压变换器的右半平面零点 {level=1 check="0.16*10/(2*pi*20e-6)"}
一个升压变换器运行于$D = 0.6$，$L = 20\,\mathrm{\mu H}$，负载为$10\,\Omega$。求其右半平面零点的频率（单位为赫兹）。
::: solution
$f_z = D'^2R/(2\pi L) = 0.16\times10/(2\pi\times2\times10^{-5}) = 12.7\,\mathrm{kHz}$。
:::
:::

::: exercise 最小斜坡补偿 {level=2 check="(7-3)/(2*4.7e-6)"}
一个从$10\,\mathrm{V}$到$7\,\mathrm{V}$的峰值电流模式降压变换器使用$L = 4.7\,\mathrm{\mu H}$。求使电流环在这一工作点上稳定的最小补偿斜坡斜率$m_a$（单位为安培每秒，折算到电感电流）。
::: solution
$m_1 = (10 - 7)/L = 0.638\,\mathrm{A/\mu s}$，$m_2 = 7/L = 1.489\,\mathrm{A/\mu s}$。稳定要求$(m_2 - m_a)/(m_1 + m_a) < 1$，即$m_a > (m_2 - m_1)/2 = (7 - 3)/(2\times4.7\times10^{-6}) = 4.26\times10^5\,\mathrm{A/s}$（$0.426\,\mathrm{A/\mu s}$）。通用的选择$m_a = m_2/2 = 0.745\,\mathrm{A/\mu s}$留有裕量。
:::
:::

::: exercise 超前环节的配置 {level=2 check="20e3*sqrt((1-sin(50*pi/180))/(1+sin(50*pi/180)))"}
一个补偿器必须在$20\,\mathrm{kHz}$的穿越频率处提供$50^\circ$的超前相位。超前零点和极点应放在哪里（单位为赫兹）？
::: solution
$f_z = f_c\sqrt{(1 - \sin50^\circ)/(1 + \sin50^\circ)} = 20\times0.364 = 7.28\,\mathrm{kHz}$，$f_p = 20/0.364 = 55.0\,\mathrm{kHz}$；比值$f_p/f_z = 7.55$。
:::
:::

::: exercise 音频敏感度 {level=2}
对[[#ex-vm-buck]]中的降压变换器，在$10\,\mathrm{kHz}$处——接近其谐振——比较输入纹波从$v_g$到$v$的开环与闭环传输，已知该处的环路增益为$\lvert T\rvert = 25.7$（$28\,\mathrm{dB}$）。用dB表示结果。
::: solution
$G_{vg} = D/(1 + sL/R + s^2LC)$。在$10\,\mathrm{kHz}$处，$s^2LC = -(10/10.78)^2 = -0.860$，$sL/R = j2\pi\times10^4\times3.3\times10^{-6}/0.66 = j0.314$，所以$\lvert1 + sL/R + s^2LC\rvert = \lvert0.140 + j0.314\rvert = 0.344$，$\lvert G_{vg}\rvert = 0.275/0.344 = 0.80$（$-1.9\,\mathrm{dB}$）：开环时，在谐振附近输入纹波几乎不衰减地通过。闭环时它被除以$\lvert1 + T\rvert$；用该设计的复数环路增益计算，$\lvert1 + T\rvert = 26.1$，传输降到$0.031$（$-30\,\mathrm{dB}$），改善了$28\,\mathrm{dB}$——基本上就是环路增益本身，这正是$\lvert T\rvert \gg 1$时所预期的。
:::
:::

::: exercise 升压变换器的平均模型 {level=2}
从[[#eq-boost-avg]]出发，求稳态，并推导从占空比到电感电流的小信号传递函数$G_{id}(s) = \hat i/\hat d$。证明它在$\omega = 2/(RC)$处有一个左半平面零点。
::: solution
稳态：$V = V_g/D'$，$I = V/(D'R)$。线性化：$sL\hat I = -D'\hat V + V\hat D$，$sC\hat V = D'\hat I - I\hat D - \hat V/R$。由第二式，$\hat V = (D'\hat I - I\hat D)/(sC + 1/R)$。代入得$\hat I\left[sL + \frac{D'^2}{sC + 1/R}\right] = \hat D\left[V + \frac{D'I}{sC + 1/R}\right]$。乘以$(sC + 1/R)$：$\hat I[s^2LC + sL/R + D'^2] = \hat D[V(sC + 1/R) + D'I]$。由$D'I = V/R$：分子为$V(sC + 2/R)$。所以$G_{id} = \dfrac{2V}{D'^2R}\cdot\dfrac{1 + sRC/2}{1 + sL/(D'^2R) + s^2LC/D'^2}$，在$\omega = 2/(RC)$处有一个左半平面零点。由于电流的响应没有右半平面零点，内部电流环很容易设计——这正是升压变换器采用电流模式控制的动机。
:::
:::

::: exercise 升降压变换器的小信号模型 {level=3}
推导反相升降压变换器的控制-输出传递函数，其平均方程（$i$为电感电流，$v < 0$为输出）为$L\,\dd i/\dd t = dv_g + d'v$和$C\,\dd v/\dd t = -d'i - v/R$。证明

$$
G_{vd}(s) = -\frac{V_g}{D'^2}\cdot\frac{1 - s\dfrac{DL}{D'^2R}}{1 + s\dfrac{L}{D'^2R} + s^2\dfrac{LC}{D'^2}} ,
$$

并确定其右半平面零点的位置。
::: hint
稳态为$V = -DV_g/D'$和$I = -V/(D'R)$。用$d' = D' - \hat d$施加扰动。
:::
::: solution
令$\hat v_g = 0$线性化：$sL\hat I = V_g\hat D + D'\hat V - V\hat D = (V_g - V)\hat D + D'\hat V$，$sC\hat V = -D'\hat I + I\hat D - \hat V/R$。由第一式，$\hat I = [(V_g - V)\hat D + D'\hat V]/(sL)$。代入并乘以$sL$：$\hat V(s^2LC + sL/R + D'^2) = \hat D[sLI - D'(V_g - V)]$。而$V_g - V = V_g(1 + D/D') = V_g/D'$，$I = DV_g/(D'^2R)$，所以分子为$-V_g + sLDV_g/(D'^2R) = -V_g(1 - sDL/(D'^2R))$。分子分母同除以$D'^2$即得结果。右半平面零点位于$\omega_z = D'^2R/(DL)$——出于同样的物理原因，它比升压变换器的低一个因子$D$。
:::
:::

::: exercise 数字环路中的延迟 {level=3 check="360*1.5*10/100"}
一个开关频率为$100\,\mathrm{kHz}$的数字控制变换器每周期采样一次；计算和PWM更新合起来使占空比延迟$1.5$个开关周期。在$10\,\mathrm{kHz}$的穿越频率处，这一延迟减去多少相位（单位为度）？若模拟设计有$55^\circ$的相位裕度，还剩多少？什么样的穿越频率能把延迟的代价限制在$20^\circ$？
::: solution
延迟$t_d$减去$360^\circ f t_d$：$t_d = 15\,\mathrm{\mu s}$，所以在$10\,\mathrm{kHz}$处代价为$360\times10^4\times1.5\times10^{-5} = 54^\circ$，相位裕度只剩$1^\circ$——一个处于不稳定边缘的环路。要把代价限制在$20^\circ$：$f_c = 20/(360\times1.5\times10^{-5}) = 3.7\,\mathrm{kHz}$。另一种办法是减小延迟（在导通时间的中点采样，在同一周期内更新PWM，或每周期采样两次），高性能数字控制器正是这样达到$f_s/10$的。
:::
:::
