从外面看，运算放大器是一个三角形，有两个输入、一个输出，增益大到我们把它当作无穷大（[[circuits-1/operational-amplifiers]]）。在里面，它是一个小而精心平衡的模拟系统：一个抑制共模信号的差分输入级，一个高增益级，一个使整体保持稳定的补偿电容，设定每一路电流的偏置电路，往往还有一个能驱动负载的输出级。经典的μA741使用约二十只晶体管；传感器接口或数据转换器内部的现代CMOS运放可能只用十几只。它们的设计者面对同样的问题：多大的增益，多快，多大的功耗，多高的精度，在多大的电压范围内。

本章打开这个三角形。我们从描述实际运放的指标开始，然后分析**两级CMOS运放**——讲授最多、使用最广的集成拓扑：它的增益、频率响应（使用[[electronics-2/stability-compensation]]中的密勒补偿）、**压摆率**、**失调**，以及输入和输出电压范围。我们按指标完成一个完整的设计，最后用同样的眼光解读双极型的μA741。各个构件——带电流镜负载的差分对、电流镜和增益级——来自[[electronics-1/differential-amplifiers]]、[[electronics-1/current-mirrors]]和[[electronics-1/single-stage-amplifiers]]。

## 运放的指标

数据手册用几十个数字描述一个运放。它们分为三组：小信号指标（增益和带宽）、大信号指标（输出能摆动多快、多远），以及直流精度指标（输入为零时输出偏离理想值多远）。

::: definition 运放的主要指标 {#def-specs}
- **开环增益**$A_0$（直流差模电压增益），通常以dB或V/mV表示。
- **单位增益频率**$f_t$或**增益带宽积**GBW：$\abs{A} = 1$时的频率，对主极点放大器等于$A_0f_{p1}$；以及作跟随器时的**相位裕度**。
- **压摆率**SR：输出电压的最大变化速率，单位为$\mathrm{V/\mu s}$。
- **输入失调电压**$V_{OS}$：使输出为零（或位于电源中点）所需的差模输入电压；及其温度漂移，单位为$\mathrm{\mu V/^\circ C}$。
- **输入偏置电流**$I_B$和**输入失调电流**$I_{OS}$：流入两个输入端的直流电流的平均值与差值。
- **共模抑制比**CMRR $= \abs{A_d/A_{cm}}$和**电源抑制比**PSRR $= \abs{A_d/A_{\text{supply}}}$，均以dB表示。
- **共模输入范围**（ICMR）：使所有晶体管都保持在预定工作区的共模输入电压范围；**输出摆幅**：保持增益的输出电压范围。
- **输入噪声**（电压噪声密度和电流噪声密度）、**电源电流**和**输出电流**。
:::

为了给出数量级的概念（截至2026年的典型数据手册值）：通用CMOS运放的$A_0 \approx 100$–$120\,\mathrm{dB}$，$f_t$为$1$–$10\,\mathrm{MHz}$，压摆率为几$\mathrm{V/\mu s}$，$V_{OS}$为$0.1$–$5\,\mathrm{mV}$，$I_B$为几皮安。高速器件的$f_t$可达数吉赫，压摆率达数千$\mathrm{V/\mu s}$；精密的**零漂移**（斩波或自动调零）器件的$V_{OS}$低于$10\,\mathrm{\mu V}$，漂移为几$\mathrm{nV/^\circ C}$。集成电路内部的运放增益往往低得多——$60$–$80\,\mathrm{dB}$——因为短沟道晶体管的本征增益低，而其周围的电路可以容忍这一点。

## 两级CMOS运放

这个电路有七只晶体管和一个电容。取单电源$V_{DD}$，$V_{SS} = 0$。

- **第一级**：n沟道差分对$M_1$和$M_2$，源极相连，由承载$I_{SS}$的尾电流源$M_5$偏置；p沟道电流镜负载$M_3$（二极管连接，在$M_1$一侧）和$M_4$（在$M_2$一侧）。第一级的输出是$M_2$与$M_4$的漏极，即节点1。
- **第二级**：p沟道共源放大器$M_6$，栅极接节点1，源极接$V_{DD}$，以承载$I_6$的n沟道电流源$M_7$为负载。输出是$M_6$与$M_7$的漏极。
- **补偿**：一个从输出接回节点1的电容$C_c$（常串联一个电阻$R_z$）。
- **偏置**：一个参考电流被镜像到$M_5$和$M_7$，二者的栅极共用一条偏置线。

第二级是反相的。$M_1$栅极电压升高，使流过$M_1$和$M_3$的电流增大，电流镜把它复制到$M_4$，使节点1升高；节点1升高使$M_6$趋于截止，输出降低。所以$M_1$的栅极是**反相**输入端，$M_2$的栅极是**同相**输入端。

我们采用[[electronics-1/mosfet-circuits]]中计入沟道长度调制的平方律模型：在饱和区$I_D = \tfrac12\mu C_{ox}(W/L)V_{ov}^2(1 + \lambda V_{DS})$，其中$V_{ov} = V_{GS} - V_{th}$是**过驱动电压**，小信号参数为

$$
g_m = \frac{2I_D}{V_{ov}} = \sqrt{2\mu C_{ox}(W/L)I_D}, \qquad r_o = \frac{1}{\lambda I_D}.
$$ {#eq-gm-ro}

### 增益

::: theorem 两级运放的增益 {#thm-two-stage-gain}
两级运放的低频差模增益是各级增益之积，

$$
A_0 = A_1A_2 = g_{m1}\,(r_{o2}\parallel r_{o4}) \cdot g_{m6}\,(r_{o6}\parallel r_{o7}).
$$ {#eq-two-stage-gain}

若两种器件的$\lambda$相等，每级增益为$2/\bigl(\lambda V_{ov}\bigr)\cdot\tfrac12 = 1/(\lambda V_{ov})$，其中$V_{ov}$是该级输入晶体管的过驱动电压，所以

$$
A_0 = \frac{1}{\lambda^2\,V_{ov1}V_{ov6}}.
$$ {#eq-gain-vov}
:::

::: proof
第一级是带电流镜负载的差分对。差模输入$v_{id}$在$M_1$和$M_2$中产生漏极电流$\pm g_{m1}v_{id}/2$；电流镜把$M_1$的变化复制到$M_4$，于是两个变化在节点1相加，短路输出电流为$g_{m1}v_{id}$（[[electronics-1/differential-amplifiers]]）。节点1处的输出电阻为$r_{o2}\parallel r_{o4}$，得$A_1 = g_{m1}(r_{o2}\parallel r_{o4})$。第二级是带电流源负载的共源放大器，增益为$-g_{m6}(r_{o6}\parallel r_{o7})$；符号通过对输入端的标注来计入。代入[[#eq-gm-ro]]，并取$I_{D1} = I_{D2} = I_{D4} = I_{SS}/2$：$g_{m1} = I_{SS}/V_{ov1}$，$r_{o2}\parallel r_{o4} = 1/(\lambda I_{SS})$，所以$A_1 = 1/(\lambda V_{ov1})$。同理$A_2 = (2I_6/V_{ov6})\cdot1/(2\lambda I_6) = 1/(\lambda V_{ov6})$。
:::

式[[#eq-gain-vov]]显示了可调节的手段。低过驱动电压（晶体管工作在接近弱反型区）使每级增益高；用长沟道获得小的$\lambda$也是如此。值得注意的是，增益与偏置电流无关——但速度通过$g_m$与之有关，所以设计者按增益选择$V_{ov}$，按带宽选择电流。

::: example 两级运放的增益 {#ex-gain}
一个两级运放的$I_{SS} = 20\,\mu\mathrm{A}$，$I_6 = 100\,\mu\mathrm{A}$，$V_{ov1} = 0.21\,\mathrm{V}$，$V_{ov6} = 0.2\,\mathrm{V}$，所有器件的$\lambda = 0.05\,\mathrm{V^{-1}}$。求$g_{m1}$、$g_{m6}$、各级增益以及以dB表示的$A_0$。
::: solution
$g_{m1} = 2(10\,\mu\mathrm{A})/0.21\,\mathrm{V} = 94\,\mu\mathrm{S}$（我们将使用$94.2\,\mu\mathrm{S}$，即下面的设计所要求的值），$g_{m6} = 2(100\,\mu\mathrm{A})/0.2\,\mathrm{V} = 1.0\,\mathrm{mS}$。输出电阻为

$$
r_{o2} = r_{o4} = \frac{1}{0.05\times10\,\mu\mathrm{A}} = 2\,\mathrm{M\Omega}, \qquad r_{o6} = r_{o7} = \frac{1}{0.05\times100\,\mu\mathrm{A}} = 200\,\mathrm{k\Omega},
$$

所以$R_1 = 1\,\mathrm{M\Omega}$，$R_2 = 100\,\mathrm{k\Omega}$。于是$A_1 = 94.2\,\mu\mathrm{S}\times1\,\mathrm{M\Omega} = 94.2$，$A_2 = 1\,\mathrm{mS}\times100\,\mathrm{k\Omega} = 100$，$A_0 = 9420$，即$79.5\,\mathrm{dB}$。作为验算，[[#eq-gain-vov]]给出$1/(0.05^2\times0.212\times0.2) = 9430$。
:::
:::

### 频率响应与补偿

运放有两个高阻抗节点——节点1和输出端——因而有两个极点；其他节点（$M_1$和$M_2$的源极、$M_3$和$M_4$的栅极）的电阻接近$1/g_m$，给出的极点和零点远高于单位增益频率。两级放大器正是[[electronics-2/stability-compensation#thm-pole-splitting]]中的电路，其中$g_{m2} \to g_{m6}$，$R_1 = r_{o2}\parallel r_{o4}$，$R_2 = r_{o6}\parallel r_{o7}$，$C_1$是节点1处的电容（主要是$M_6$的栅电容），$C_2$是负载。所以

$$
\omega_t \approx \frac{g_{m1}}{C_c}, \qquad \omega_{p2} \approx \frac{g_{m6}}{C_2}, \qquad \omega_z = \frac{g_{m6}}{C_c},
$$

并且[[electronics-2/stability-compensation#alg-miller]]的设计规则适用：要得到约$60^\circ$的相位裕度，需$g_{m6} \ge 10\,g_{m1}$且$C_c \ge 0.22\,C_2$。

::: widget plot
f: 20*log10(9425) + 10*log10(1 + (2*pi*10^x*c*1e-9)^2) - 10*log10((1 - (5e-14 + c*5.1e-13)*(2*pi*10^x)^2)^2 + ((6e-7 + c*1.011e-4)*2*pi*10^x)^2); (-atan(2*pi*10^x*c*1e-9) - atan2((6e-7 + c*1.011e-4)*2*pi*10^x, 1 - (5e-14 + c*5.1e-13)*(2*pi*10^x)^2))*180/pi
x: 2, 9.5
y: -200, 100
sliders: c=1.5:0.1:5:0.05
hlines: 0; -180
labels: \lvert A\rvert\ (\mathrm{dB}); \angle A\ (\text{度})
caption: [[#ex-design]]中两级运放的开环增益（dB）和相位（度），横轴为$x = \log_{10}(f/\mathrm{Hz})$，补偿电容$C_c = c\,\mathrm{pF}$（滑块），$C_2 = 5\,\mathrm{pF}$。在幅值穿过$0\,\mathrm{dB}$处读取相位并加上$180^\circ$：$c = 1.5$时约为$67^\circ$。减小$C_c$：交越频率升高，相位裕度骤降；在$c = 0.2$附近它低于$20^\circ$。注意右半平面零点使幅值在高频趋于平坦，而相位继续下降。
:::

## 压摆率

小信号分析假定输入级保持线性。大而快的输入阶跃会破坏这一点：差模输入超出了差分对分享尾电流的范围，全部$I_{SS}$被切换到一侧。于是可用于给补偿电容充电的电流被限制为$I_{SS}$，输出的变化不能快于某个固定速率。

::: theorem 密勒补偿运放的压摆率 {#thm-slew}
若由第一级限制，两级运放的压摆率为

$$
\mathrm{SR} = \frac{I_{SS}}{C_c}.
$$ {#eq-slew}

用单位增益频率表示，$\mathrm{SR} = \omega_t\,I_{SS}/g_{m1}$；对MOSFET输入对，这就是$\mathrm{SR} = \omega_tV_{ov1}$，对无负反馈的双极型差分对，$\mathrm{SR} = 2V_T\,\omega_t$。第二级还必须能向输出节点提供电流$\mathrm{SR}\,(C_c + C_2)$，这要求$I_6 \gtrsim \mathrm{SR}\,(C_c + C_2)$。
:::

::: proof
输出变化时节点1的电压几乎固定，因为第二级连同跨接其两端的$C_c$起着积分器（密勒）的作用，其输入端为虚地。因此电容电流为$C_c\,\mathrm{d}v_o/\mathrm{d}t$，它必须由第一级提供，而第一级的输出电流不能超过$\pm I_{SS}$（全部尾电流经$M_1$并被镜像，或全部经$M_2$）。故$\abs{\mathrm{d}v_o/\mathrm{d}t} \le I_{SS}/C_c$。代入$C_c = g_{m1}/\omega_t$得$\mathrm{SR} = \omega_tI_{SS}/g_{m1}$。对MOSFET差分对，$g_{m1} = 2(I_{SS}/2)/V_{ov1} = I_{SS}/V_{ov1}$，所以$I_{SS}/g_{m1} = V_{ov1}$；对双极型差分对，$g_{m1} = (I_{SS}/2)/V_T$，所以$I_{SS}/g_{m1} = 2V_T$。在输出节点，第二级必须同时提供负载电流$C_2\,\mathrm{d}v_o/\mathrm{d}t$和电容电流$C_c\,\mathrm{d}v_o/\mathrm{d}t$。当输出下降时，$M_6$截止，只有$M_7$的固定电流$I_6$可用，由此得到第二个条件。
:::

压摆率是**大信号**限制；带宽是小信号限制。跟随器输入端幅度为$\Delta V$的阶跃，只有当其初始斜率$\Delta V\,\omega_t$低于SR时，即对MOSFET输入只有当$\Delta V < I_{SS}/g_{m1} = V_{ov1}$时，才产生时间常数为$1/\omega_t$的指数响应。更大的阶跃先以SR线性上升，然后按指数规律建立。这就是高速运放采用大过驱动（或带负反馈）输入级的原因：对给定的$\omega_t$，SR随$I_{SS}/g_{m1}$增大。

对正弦输出$V_p\sin\omega t$，最大斜率为$\omega V_p$。**全功率带宽**是运放能在没有压摆率失真的情况下输出全摆幅$V_{p,\max}$的最高频率：

$$
f_{FP} = \frac{\mathrm{SR}}{2\pi V_{p,\max}}.
$$ {#eq-full-power}

::: widget plot
f: min(10, s*1e6/(2*pi*10^x)); min(10, 0.5e6/(2*pi*10^x))
x: 2, 7
y: 0, 11
sliders: s=13:0.5:100:0.5
labels: \text{运放，SR} = s\ \mathrm{V/\mu s}; \text{SR} = 0.5\ \mathrm{V/\mu s}\ (\mu\text{A741})
caption: 输出在$10\,\mathrm{V}$峰值处饱和时，最大不失真输出幅度（峰值，伏）随$x = \log_{10}(f/\mathrm{Hz})$的变化。在全功率带宽以上，幅度必须按$\mathrm{SR}/(2\pi f)$下降。741在约$8\,\mathrm{kHz}$处就耗尽了压摆率——仍在音频范围之内。移动滑块，看看在$1\,\mathrm{MHz}$处输出全摆幅需要多大的压摆率。
:::

::: warning 压摆率不是带宽
一个$f_t = 10\,\mathrm{MHz}$的运放接成跟随器，可以毫无困难地放大$1\,\mathrm{MHz}$、$100\,\mathrm{mV}$的正弦波，但可能把仅$100\,\mathrm{kHz}$、$10\,\mathrm{V}$的正弦波变成三角波。两个限制都要检查：小信号闭环带宽$\approx f_t\beta$和全功率带宽$\mathrm{SR}/(2\pi V_p)$。压摆还会使阶跃响应失真，是采样保持电路和DAC输出缓冲器中建立缓慢的常见原因（[[electronics-2/data-converters]]）。
:::

::: quiz
一个密勒补偿的MOSFET运放的$f_t = 20\,\mathrm{MHz}$，输入对的过驱动电压为$0.15\,\mathrm{V}$。其压摆率（由第一级限制）是多少？
- [ ] $3\,\mathrm{V/\mu s}$
- [x] $18.8\,\mathrm{V/\mu s}$
- [ ] $0.15\,\mathrm{V/\mu s}$
- [ ] 不知道$I_{SS}$和$C_c$就无法求出。
::: solution
由[[#thm-slew]]，$\mathrm{SR} = \omega_tV_{ov1} = 2\pi\times2\times10^7\times0.15 = 1.88\times10^7\,\mathrm{V/s} = 18.8\,\mathrm{V/\mu s}$。$I_{SS}$和$C_c$各自的值无关紧要，只有它们的比值才重要，而这个比值由$\omega_t$和$V_{ov1}$共同确定。
:::
:::

## 失调

两个输入端都接地时，理想运放的输出会恰好位于其范围的正中。实际运放则不然。纠正它所需的输入电压就是**输入失调电压**$V_{OS}$，它有两个来源。

### 系统失调

即使晶体管完全匹配，若偏置电流不协调，运放也会有失调。差模输入为零时，二极管连接的$M_3$和镜像器件$M_4$流过相同的电流$I_{SS}/2$，若电流镜是理想的，二者的$V_{SG}$也相同，所以节点1位于$V_{DD} - V_{SG3}$。这个电压就是$M_6$的栅源电压。若$M_6$在此$V_{SG}$下要流过的电流与$M_7$强制的$I_6$不同，输出就会移向某一电源轨，需要一个输入失调来纠正。

::: proposition 零系统失调的条件 {#prop-systematic}
当$M_6$和$M_4$的电流密度相等时，两级运放没有系统失调；在$I_6$由$M_7$从$M_5$镜像而得的情况下，该条件为

$$
\frac{(W/L)_6}{(W/L)_4} = 2\,\frac{(W/L)_7}{(W/L)_5}.
$$ {#eq-systematic}
:::

::: proof
对于同类型晶体管，$V_{SG6} = V_{SG4}$恰好在$I_{D6}/(W/L)_6 = I_{D4}/(W/L)_4$（过驱动电压相同）时成立。这里$I_{D4} = I_{SS}/2 = I_{D5}/2$，又因为$M_7$和$M_5$的栅源电压相同，$I_{D6} = I_{D7} = I_{D5}(W/L)_7/(W/L)_5$。代入得$(W/L)_7/[(W/L)_5(W/L)_6] = 1/[2(W/L)_4]$，整理即为[[#eq-systematic]]。
:::

### 随机失调与失配

在同一芯片上画得完全相同的两只晶体管从来不会完全相同。沟道中掺杂原子数目、氧化层厚度和边缘粗糙度的随机起伏使每个器件的阈值电压和电流因子略有不同。由Pelgrom（Marcel Pelgrom，1989年）提出的标准经验定律指出，两个相邻器件阈值差的标准差随其栅面积的平方根下降：

$$
\sigma(\Delta V_{th}) = \frac{A_{VT}}{\sqrt{WL}},
$$ {#eq-pelgrom}

其中**匹配系数**$A_{VT}$为几$\mathrm{mV\cdot\mu m}$——截至2026年，在典型的体硅CMOS工艺中约为$3$–$5\,\mathrm{mV\cdot\mu m}$，在薄氧化层、无掺杂沟道的工艺中更小。电流因子$\mu C_{ox}W/L$的相对失配也遵循类似的定律。

折算到运放输入端，输入对的阈值失配$\Delta V_{th12}$直接出现，而镜像器件的失配$\Delta V_{th34}$产生电流误差$g_{m3}\Delta V_{th34}$，必须由输入电压$g_{m3}\Delta V_{th34}/g_{m1}$来抵消。由于各误差相互独立，它们的方差相加：

$$
\sigma^2(V_{OS}) \approx \sigma^2(\Delta V_{th12}) + \left(\frac{g_{m3}}{g_{m1}}\right)^2\sigma^2(\Delta V_{th34}).
$$ {#eq-offset-variance}

由于在电流相等时$g_{m3}/g_{m1} = V_{ov1}/V_{ov3}$，给负载器件比输入对**更大**的过驱动电压，就能减小电流镜的贡献。

::: example 随机失调 {#ex-offset}
一个两级运放的输入对和镜像负载的每个器件都有$WL = 10\,\mathrm{\mu m^2}$，两种器件的$A_{VT} = 4\,\mathrm{mV\cdot\mu m}$。过驱动电压为$V_{ov1} = 0.212\,\mathrm{V}$和$V_{ov3} = 0.2\,\mathrm{V}$。估算$\sigma(V_{OS})$、$99.7\,\%$的器件能满足的失调，以及把$\sigma$降到$0.5\,\mathrm{mV}$所需的面积。
::: solution
每一对的$\sigma(\Delta V_{th}) = 4/\sqrt{10} = 1.26\,\mathrm{mV}$。由于$g_{m3}/g_{m1} = 0.212/0.2 = 1.06$，[[#eq-offset-variance]]给出

$$
\sigma(V_{OS}) = \sqrt{1.26^2 + (1.06\times1.26)^2}\,\mathrm{mV} = 1.84\,\mathrm{mV}.
$$

包含正态分布$99.7\,\%$的$\pm3\sigma$范围为$\pm5.5\,\mathrm{mV}$。由于$\sigma \propto 1/\sqrt{WL}$，要把它减小$1.84/0.5 = 3.7$倍，需要$3.7^2 = 13.6$倍的面积，每个器件约$136\,\mathrm{\mu m^2}$。更大的器件带来更大的电容，使非主极点下降：匹配是以速度为代价的。对于约$0.1\,\mathrm{mV}$以下的失调，设计者采用修调，或零漂移运放中的斩波和自动调零技术。
:::
:::

在双极型运放中，主要的失配在于饱和电流$I_S$，失调为$V_T\,\Delta I_S/I_S$，通常远低于一毫伏：同样面积下，双极型差分对比MOSFET差分对匹配得更好。然而双极型输入要吸取基极电流，输入偏置电流为纳安量级，而CMOS输入只有皮安量级。

## 输入与输出电压范围

上述增益要成立，每只晶体管都必须保持在饱和区。这既限制了共模输入电压，也限制了输出。

::: proposition 两级运放的电压范围 {#prop-ranges}
取$V_{SS} = 0$，阈值为$V_{thn}$和$\abs{V_{thp}}$，过驱动电压$V_{ov}$同前：

$$
V_{thn} + V_{ov1} + V_{ov5} \;\le\; V_{IC} \;\le\; V_{DD} - \abs{V_{thp}} - V_{ov3} + V_{thn},
$$ {#eq-icmr}

$$
V_{ov7} \;\le\; v_O \;\le\; V_{DD} - V_{ov6}.
$$ {#eq-swing}
:::

::: proof
共模输入的下限：尾晶体管$M_5$需要$V_{DS5} \ge V_{ov5}$，而其漏极位于$V_{IC} - V_{GS1} = V_{IC} - V_{thn} - V_{ov1}$。上限：$M_1$必须保持饱和，$V_{DS1} \ge V_{GS1} - V_{thn}$，即其漏极电压$V_{DD} - V_{SG3}$至少为$V_{IC} - V_{thn}$，得$V_{IC} \le V_{DD} - \abs{V_{thp}} - V_{ov3} + V_{thn}$。输出摆幅受$M_7$的饱和（$v_O \ge V_{ov7}$）和$M_6$的饱和（$V_{DD} - v_O \ge V_{ov6}$）限制。
:::

输出可以摆到距每条电源轨一个过驱动电压以内——即数据手册中宽泛意义上的“轨到轨输出”——但输入无法达到任何一条电源轨。**轨到轨输入**运放把一个n沟道对和一个p沟道对并联，使得在每个共模电压下总有其中之一在工作；当输入从一对过渡到另一对时，其增益和失调会发生变化。

::: quiz
在两级运放中，为什么共模输入范围不能延伸到负电源轨？
- [ ] 因为第二级饱和了。
- [x] 因为输入对的源极比输入低一个$V_{GS1}$，而尾电流源两端至少需要$V_{ov5}$。
- [ ] 因为电流镜$M_3$–$M_4$离开了饱和区。
- [ ] 因为补偿电容。
::: solution
尾节点以$V_{IC} - V_{GS1}$跟随输入。一旦它降到$V_{ov5}$以下，$M_5$进入三极管区，尾电流下降，这一级就失去增益和共模抑制能力。对[[#ex-design]]，下限为对地$0.45 + 0.21 + 0.2 = 0.86\,\mathrm{V}$。
:::
:::

## 按指标进行设计

::: example 设计一个两级CMOS运放 {#ex-design}
为一个$1.8\,\mathrm{V}$工艺设计两级运放，工艺参数为$\mu_nC_{ox} = 300\,\mu\mathrm{A/V^2}$，$\mu_pC_{ox} = 100\,\mu\mathrm{A/V^2}$，$V_{thn} = \abs{V_{thp}} = 0.45\,\mathrm{V}$，$\lambda = 0.05\,\mathrm{V^{-1}}$（对所选的沟道长度）。指标：$A_0 \ge 74\,\mathrm{dB}$；$C_2 = 5\,\mathrm{pF}$时$f_t = 10\,\mathrm{MHz}$；相位裕度约$60^\circ$；$\mathrm{SR} \ge 10\,\mathrm{V/\mu s}$。
::: solution
**补偿电容。**$C_c \ge 0.22\,C_2 = 1.1\,\mathrm{pF}$；考虑到节点1处的电容，取$C_c = 1.5\,\mathrm{pF}$。

**尾电流。**$I_{SS} \ge \mathrm{SR}\cdot C_c = 10\,\mathrm{V/\mu s}\times1.5\,\mathrm{pF} = 15\,\mu\mathrm{A}$；取$I_{SS} = 20\,\mu\mathrm{A}$，得$\mathrm{SR} = 13.3\,\mathrm{V/\mu s}$。

**输入对。**$g_{m1} = \omega_tC_c = 2\pi\times10^7\times1.5\times10^{-12} = 94.2\,\mu\mathrm{S}$。由于$I_{D1} = 10\,\mu\mathrm{A}$，$V_{ov1} = 2I_D/g_m = 0.212\,\mathrm{V}$，$(W/L)_1 = 2I_D/(\mu_nC_{ox}V_{ov}^2) = 2\times10^{-5}/(3\times10^{-4}\times0.045) = 1.48$。

**第二级。**$g_{m6} \ge 10\,g_{m1} = 0.94\,\mathrm{mS}$。取$V_{ov6} = 0.2\,\mathrm{V}$，$I_6 = g_{m6}V_{ov6}/2 = 94\,\mu\mathrm{A}$；取$I_6 = 100\,\mu\mathrm{A}$，$g_{m6} = 1\,\mathrm{mS}$，$(W/L)_6 = 2\times10^{-4}/(10^{-4}\times0.04) = 50$。输出压摆需要$I_6 \ge 13.3\,\mathrm{V/\mu s}\times6.5\,\mathrm{pF} = 87\,\mu\mathrm{A}$：满足。

**电流镜与电流源。**取$V_{ov3} = 0.2\,\mathrm{V}$：$(W/L)_3 = (W/L)_4 = 2\times10^{-5}/(10^{-4}\times0.04) = 5$。取$V_{ov5} = V_{ov7} = 0.2\,\mathrm{V}$：$(W/L)_5 = 4\times10^{-5}/(3\times10^{-4}\times0.04) = 3.33$，$(W/L)_7 = 2\times10^{-4}/(1.2\times10^{-5}) = 16.7$。检验[[#eq-systematic]]：$(W/L)_6/(W/L)_4 = 10$，$2(W/L)_7/(W/L)_5 = 10$。没有系统失调。

**增益。**与[[#ex-gain]]相同，$A_0 = 94.2\times100 = 9420$，即$79.5\,\mathrm{dB}$：满足指标。

**范围与功耗。**由[[#prop-ranges]]，共模输入范围为$0.86$到$1.60\,\mathrm{V}$，输出摆幅为$0.2$到$1.6\,\mathrm{V}$。电源电流为$120\,\mu\mathrm{A}$（另加偏置基准），在$1.8\,\mathrm{V}$下为$216\,\mu\mathrm{W}$。

**验证。**取节点1电容为$0.1\,\mathrm{pF}$，精确传递函数[[electronics-2/stability-compensation#eq-miller-tf]]给出跟随器的交越频率为$9.4\,\mathrm{MHz}$，相位裕度为$67^\circ$，如上图所示。接下来用完整器件模型进行仿真可以细化尺寸；手工设计已经把每只晶体管都放在了合适的范围内。
:::
:::

::: remark 为什么不用更多级？
三个增益级能提供大得多的增益，但每级都增加一个高阻抗节点和一个极点，而保持三级环路稳定所需的嵌套补偿要耗费带宽和功率。集成电路设计者更常通过**共源共栅**（[[electronics-1/multistage-amplifiers]]）来提高每级的增益：**套筒式**或**折叠式共源共栅**单级运放在一级中就有$(g_mr_o)^2$的增益，只有一个高阻抗节点，不需要密勒电容（负载电容本身就是主极点）。其缺点是输出摆幅减小，因为每个共源共栅器件都需要一个过驱动电压的余量。
:::

## 双极型μA741

741具有同样的两级结构，并作了一些改进，以适应横向pnp晶体管性能较差、电源为$\pm15\,\mathrm{V}$的双极型工艺。

- **输入级。**每个输入驱动一个npn射极跟随器（$Q_1$、$Q_2$），后接横向pnp共基晶体管（$Q_3$、$Q_4$）。pnp器件能承受较大的反向差模电压，并把信号电平下移；一个带发射极电阻的电流镜（$Q_5$–$Q_7$）把差模电流转换为单端电流。每一侧流过约$9.5\,\mu\mathrm{A}$。
- **第二级。**一个带电流源负载的达林顿共射级（$Q_{16}$、$Q_{17}$）提供大部分增益，$30\,\mathrm{pF}$的密勒电容跨接在它两端。
- **输出级。**由$V_{BE}$倍增器偏置的AB类互补射极跟随器（$Q_{14}$、$Q_{20}$），带短路保护（[[electronics-2/output-stages]]）。

::: example 741的带宽与压摆率 {#ex-741}
在741的输入级中，每一侧流过$I = 9.5\,\mu\mathrm{A}$，每一侧的npn–pnp级联呈现的总发射极电阻为$2r_e$，因此该级的跨导为$G_{m1} = 1/(2r_e)$。取$C_c = 30\,\mathrm{pF}$，$V_T = 25\,\mathrm{mV}$，估算单位增益频率和压摆率。
::: solution
$r_e = V_T/I = 25\,\mathrm{mV}/9.5\,\mu\mathrm{A} = 2.63\,\mathrm{k\Omega}$，所以$G_{m1} = 1/5.26\,\mathrm{k\Omega} = 0.19\,\mathrm{mA/V}$。于是

$$
f_t = \frac{G_{m1}}{2\pi C_c} = \frac{1.9\times10^{-4}}{2\pi\times3\times10^{-11}} = 1.0\,\mathrm{MHz}.
$$

压摆期间，第一级最多能向$C_c$提供$2I = 19\,\mu\mathrm{A}$，所以$\mathrm{SR} = 19\,\mu\mathrm{A}/30\,\mathrm{pF} = 0.63\,\mathrm{V/\mu s}$，接近数据手册的$0.5\,\mathrm{V/\mu s}$。按[[#thm-slew]]的形式，$I_{SS}/G_{m1} = 4V_T$，是普通双极型差分对的两倍，因为级联使单位电流的跨导减半。按现代标准这两个数字都很小，但741无需任何外接元件就是单位增益稳定的——这正是它能卖出数亿只的原因。
:::
:::

::: application 其他电路内部的运放
大多数运放从不以单独的封装出现。在开关电容滤波器或流水线ADC内部，运放必须在几纳秒内建立到最低有效位的几分之一，所以设计者要在功耗约束下优化$f_t$、相位裕度和压摆率；在带隙基准或稳压器内部，优先考虑的是失调和PSRR；在传感器前端，则是噪声和$1/f$噪声（[[electronics-2/electronic-noise]]）。同一个七管电路，换一套尺寸，就能服务于所有这些场合。
:::

::: history
“运算放大器”一词由拉加齐尼（John Ragazzini）、兰德尔（Robert Randall）和罗素（Frederick Russell）于1947年在一篇关于模拟计算机的论文中提出，在那里放大器执行数学运算。菲尔布里克（George A. Philbrick）的公司从1952年起出售K2-W，一种插入式双电子管运放。集成运放随着威德拉（Robert Widlar）在仙童公司设计的μA702（1963年）和μA709（1965年）而问世；709需要外接补偿，并可能发生闩锁。富拉格（David Fullagar）的μA741（1968年）加入了内部补偿和短路保护，成为典范。第一批CMOS运放于1970年代出现，用于开关电容滤波器，而本章分析的两级密勒拓扑由格雷（Paul Gray）和迈耶（Robert Meyer）在1980年代初的教程性论文中推广开来。Pelgrom失配定律由Marcel Pelgrom、Aad Duinmaijer和Anton Welbers于1989年发表。
:::

## 后续内容

使运放能驱动重负载的输出级在[[electronics-2/output-stages]]中设计。运放有限的$f_t$限制了有源滤波器（[[electronics-2/active-filters]]），其压摆率和建立时间限制了[[electronics-2/data-converters]]中的采样保持电路和DAC。其等效输入噪声在[[electronics-2/electronic-noise]]中分析。在[[instrumentation/instrumentation-amplifiers]]中，运放被组合成精密差分放大器，而CMOS模拟与数字电路的晶体管级设计在[[digital-ic]]中继续。

::: summary
- 运放指标分为小信号（增益、$f_t$、相位裕度）、大信号（压摆率、摆幅）和精度（失调、偏置电流、CMRR、PSRR）三组。
- 两级CMOS运放——电流镜负载差分对、共源第二级、密勒电容——的增益为$A_0 = g_{m1}(r_{o2}\parallel r_{o4})\,g_{m6}(r_{o6}\parallel r_{o7}) \approx 1/(\lambda^2V_{ov1}V_{ov6})$。
- 其频率响应就是极点分裂的结果：$\omega_t \approx g_{m1}/C_c$，$\omega_{p2} \approx g_{m6}/C_2$，右半平面零点位于$g_{m6}/C_c$。
- 对MOSFET输入，压摆率为$I_{SS}/C_c = \omega_tV_{ov1}$；全功率带宽为$\mathrm{SR}/(2\pi V_p)$。压摆率与带宽是不同的限制。
- 当$(W/L)_6/(W/L)_4 = 2(W/L)_7/(W/L)_5$时系统失调消失；随机失调遵循Pelgrom定律$\sigma = A_{VT}/\sqrt{WL}$。
- 共模输入范围受尾电流源和输入对饱和条件的限制；输出可摆到距每条电源轨一个过驱动电压以内。
- 741是同一架构的双极型版本，$f_t \approx 1\,\mathrm{MHz}$，$\mathrm{SR} \approx 0.5\,\mathrm{V/\mu s}$。
:::

## 习题

::: exercise 级增益 {level=1 check="1/(0.1*0.15)"}
一个带电流镜负载的差分对所用晶体管的$\lambda = 0.1\,\mathrm{V^{-1}}$，输入过驱动电压为$0.15\,\mathrm{V}$。其电压增益是多少？
::: solution
由[[#thm-two-stage-gain]]，$A_1 = 1/(\lambda V_{ov1}) = 1/(0.1\times0.15) = 66.7$，即$36.5\,\mathrm{dB}$。
:::
:::

::: exercise 压摆率 {level=1 check="50e-6/2e-12"}
一个两级运放的$I_{SS} = 50\,\mu\mathrm{A}$，$C_c = 2\,\mathrm{pF}$。求其压摆率（V/s）。
::: solution
$\mathrm{SR} = I_{SS}/C_c = 5\times10^{-5}/2\times10^{-12} = 2.5\times10^7\,\mathrm{V/s} = 25\,\mathrm{V/\mu s}$。
:::
:::

::: exercise 全功率带宽 {level=1 check="20e6/(2*pi*5)"}
一个压摆率为$20\,\mathrm{V/\mu s}$的运放必须输出峰值为$5\,\mathrm{V}$的正弦波。在没有压摆率失真的情况下，它能做到的最高频率是多少赫兹？
::: solution
$f_{FP} = \mathrm{SR}/(2\pi V_p) = 2\times10^7/(2\pi\times5) = 637\,\mathrm{kHz}$。
:::
:::

::: exercise 共模输入范围 {level=2}
对[[#ex-design]]中的运放，把电源降到$1.2\,\mathrm{V}$，所有过驱动电压不变。求新的共模输入范围和输出摆幅。你能得出什么结论？
::: solution
由[[#prop-ranges]]，下限不变，为$0.45 + 0.212 + 0.2 = 0.862\,\mathrm{V}$；上限变为$1.2 - 0.45 - 0.2 + 0.45 = 1.0\,\mathrm{V}$。输入范围缩小到$0.14\,\mathrm{V}$，几乎不可用。输出摆幅为$0.2$到$1.0\,\mathrm{V}$。因此低电压设计会降低过驱动电压（工作在接近弱反型区）、使用低阈值器件，或改用p沟道输入对或轨到轨输入级。
:::
:::

::: exercise 系统失调 {level=2}
在一个两级运放中，$(W/L)_3 = (W/L)_4 = 10$，$(W/L)_5 = 5$，$(W/L)_7 = 20$。要使系统失调为零，$(W/L)_6$必须是多少？若$I_{SS} = 40\,\mu\mathrm{A}$，$I_6$是多少？
::: solution
由[[#eq-systematic]]，$(W/L)_6 = 2\times10\times20/5 = 80$。$I_6 = I_{SS}(W/L)_7/(W/L)_5 = 40\times4 = 160\,\mu\mathrm{A}$。验算：$M_6$以$W/L = 80$流过$160\,\mu\mathrm{A}$，每方$2\,\mu\mathrm{A}$；$M_4$以$W/L = 10$流过$20\,\mu\mathrm{A}$，也是每方$2\,\mu\mathrm{A}$。
:::
:::

::: exercise 失调成品率 {level=2 check="(4/0.5)^2"}
某运放的失调由输入对主导，$A_{VT} = 4\,\mathrm{mV\cdot\mu m}$。要使$3\sigma(V_{OS}) = 1.5\,\mathrm{mV}$，每个器件需要多大的栅面积$WL$（$\mathrm{\mu m^2}$）？
::: solution
$\sigma = 0.5\,\mathrm{mV} = A_{VT}/\sqrt{WL}$，所以$WL = (4/0.5)^2 = 64\,\mathrm{\mu m^2}$，例如$W = 16\,\mathrm{\mu m}$，$L = 4\,\mathrm{\mu m}$。
:::
:::

::: exercise 受压摆限制的建立 {level=2}
一个单位增益跟随器所用运放的$f_t = 10\,\mathrm{MHz}$，$\mathrm{SR} = 13.3\,\mathrm{V/\mu s}$（[[#ex-design]]的设计）。(a) 输入阶跃在多大以内时响应是纯指数的？(b) 把闭环视为单极点，估算$1\,\mathrm{V}$阶跃建立到$1\,\mathrm{mV}$以内所需的时间。
::: solution
(a) 线性建立要求初始斜率$\Delta V\omega_t \le \mathrm{SR}$：$\Delta V \le 1.33\times10^7/(6.28\times10^7) = 0.212\,\mathrm{V}$，正是$V_{ov1}$，与[[#thm-slew]]的预言一致。

(b) 输出先压摆，直到剩余误差为$0.212\,\mathrm{V}$、线性斜率等于SR为止：这需要$(1 - 0.212)/13.3\,\mathrm{V/\mu s} = 59\,\mathrm{ns}$。然后以$\tau = 1/\omega_t = 15.9\,\mathrm{ns}$从$0.212\,\mathrm{V}$按指数建立到$1\,\mathrm{mV}$：$\tau\ln(212) = 15.9\times5.36 = 85\,\mathrm{ns}$。总共约$145\,\mathrm{ns}$。（$67^\circ$的相位裕度会带来少许振铃；仿真可以细化这一结果。）
:::
:::

::: exercise 双极型输入级 {level=3}
某运放使用普通的双极型差分对（无负反馈），$I_{SS} = 20\,\mu\mathrm{A}$，采用密勒补偿使$f_t = 1\,\mathrm{MHz}$。(a) 求$C_c$和压摆率。(b) 在每一侧加入发射极电阻$R_E$；证明有效跨导变为$g_m/(1 + g_mR_E)$，并选择$R_E$，使在相同$f_t$下压摆率提高到$2\,\mathrm{V/\mu s}$。(c) 负反馈的代价是什么？
::: solution
(a) $g_{m1} = (10\,\mu\mathrm{A})/25\,\mathrm{mV} = 0.4\,\mathrm{mS}$，$C_c = g_{m1}/\omega_t = 4\times10^{-4}/6.28\times10^6 = 63.7\,\mathrm{pF}$，$\mathrm{SR} = 20\,\mu\mathrm{A}/63.7\,\mathrm{pF} = 0.31\,\mathrm{V/\mu s}$（$= 2V_T\omega_t$）。

(b) 每个发射极都接有$R_E$时，差模输入$v_{id}$分配在$2(r_e + R_E)$上，所以每个集电极电流变化$\pm v_{id}/[2(r_e + R_E)]$；电流镜在输出端把两个变化相加，得$G_{m1} = 1/(r_e + R_E) = g_m/(1 + g_mR_E)$，其中$g_m = 1/r_e$。这就是[[electronics-2/feedback#ex-degeneration]]中串联–串联反馈的结果。于是$\mathrm{SR} = \omega_tI_{SS}/G_{m1} = \omega_tI_{SS}(1 + g_mR_E)/g_m$。要得到$2\,\mathrm{V/\mu s}$：$1 + g_mR_E = 2\times10^6/(0.31\times10^6) = 6.4$，所以$g_mR_E = 5.4$，$R_E = 5.4/0.4\,\mathrm{mS} = 13.5\,\mathrm{k\Omega}$。$C_c$与$G_{m1}$成比例地减小到$10\,\mathrm{pF}$。

(c) 这些电阻增加了热噪声和失调（它们的失配乘以尾电流），并使第一级增益降低$1 + g_mR_E$倍，所以开环增益下降约$16\,\mathrm{dB}$。
:::
:::

::: exercise 为更大的负载设计 {level=3}
为负载$C_2 = 20\,\mathrm{pF}$重新设计[[#ex-design]]中的运放，保持$f_t = 10\,\mathrm{MHz}$、相位裕度约$60^\circ$、$\mathrm{SR} \ge 10\,\mathrm{V/\mu s}$以及所有过驱动电压不变。求$C_c$、$I_{SS}$、$g_{m1}$、$I_6$和总电源电流，并评论功耗如何随负载电容变化。
::: hint
按例题的步骤进行：先求$C_c$，然后由压摆率求$I_{SS}$、由$f_t$求$g_{m1}$，再由零点和极点条件求$g_{m6}$；检查输出压摆电流。
:::
::: solution
$C_c \ge 0.22\times20 = 4.4\,\mathrm{pF}$；取$C_c = 5\,\mathrm{pF}$。$g_{m1} = 2\pi\times10^7\times5\times10^{-12} = 0.314\,\mathrm{mS}$；由于$V_{ov1} = 0.212\,\mathrm{V}$，$I_{SS} = g_{m1}V_{ov1} = 66.7\,\mu\mathrm{A}$，由此$\mathrm{SR} = 66.7\,\mu\mathrm{A}/5\,\mathrm{pF} = 13.3\,\mathrm{V/\mu s}$（压摆率由$\omega_tV_{ov1}$确定）。第二级需要$g_{m6} \ge 10\,g_{m1} = 3.14\,\mathrm{mS}$，还需要$g_{m6}/C_2 \ge 2.2\,\omega_t$，即$g_{m6} \ge 2.2\times6.28\times10^7\times2\times10^{-11} = 2.76\,\mathrm{mS}$；所以$g_{m6} = 3.14\,\mathrm{mS}$，$I_6 = g_{m6}V_{ov6}/2 = 314\,\mu\mathrm{A}$。输出压摆需要$13.3\,\mathrm{V/\mu s}\times25\,\mathrm{pF} = 333\,\mu\mathrm{A}$，略多一些，所以取$I_6 = 340\,\mu\mathrm{A}$。总电流约为$410\,\mu\mathrm{A}$，负载为原来的四倍时电流为原来的$3.4$倍：在速度和相位裕度固定时，功耗大致与负载电容成正比增长。
:::
:::
