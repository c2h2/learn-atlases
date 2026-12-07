打开几乎任何电机驱动器、温度控制器、电池充电器或四旋翼飞行器的固件，你都会发现同样的几行代码：计算出误差，乘以一个增益，加上乘以第二个增益的累加和，再加上乘以第三个增益的差分。**比例-积分-微分**（PID）控制器是工业中迄今最常见的控制器——对过程工厂的调查通常发现，远超过十分之九的环路是PI或PID——因为三个意义明确的项对大多数被控对象就足够了，而且这些项可以由没有模型的人在现场整定。

本章解释每一项在时域中、在根轨迹上和在伯德图上起什么作用，然后像驱动工程师那样设计PI控制器：一个快速的内部**电流环**，其PI零点抵消电枢的电气极点；以及围绕它构建的外部**速度环**，这种结构称为**串级控制**。接着我们介绍经典的齐格勒-尼科尔斯整定规则和一种更现代的替代方法，最后讨论教科书上的PID与真正好用的PID之间的区别：微分滤波、设定值加权、防止**积分饱和**，以及运放实现。模型来自[[control-systems/modelling-dynamic-systems]]，设计工具来自[[control-systems/root-locus]]和[[control-systems/frequency-response-methods]]。

## 三个项

::: definition PID控制器 {#def-pid}
**PID控制器**由误差$e = r - y$计算其输出：

$$
u(t) = K_p\,e(t) + K_i\int_0^te(\tau)\,\dd\tau + K_d\,\frac{\dd e}{\dd t},\qquad C(s) = K_p + \frac{K_i}{s} + K_ds,
$$ {#eq-pid-parallel}

这称为**并联形式**。等价的**标准（ISA）形式**使用一个增益、一个**积分时间**$T_i$和一个**微分时间**$T_d$：

$$
C(s) = K_p\left(1 + \frac{1}{T_is} + T_ds\right),\qquad K_i = \frac{K_p}{T_i},\quad K_d = K_pT_d .
$$ {#eq-pid-standard}

省略某些项就得到P、PI和PD控制器。
:::

这三个项以三种不同的方式看待误差：比例作用响应误差的现在值，积分作用响应其累积的过去，微分作用响应其预测的未来——导数乘以$T_d$就是误差在$T_d$秒之后的线性外推。

只要被控对象需要一个非零输入才能把输出保持在设定值，单独的**比例作用**就会留下稳态误差：必须保留一定的误差来产生那个输入。我们在[[control-systems/modelling-dynamic-systems#ex-speed-loop]]中看到过这一点，那里比例速度环在负载下转速下降；在[[control-systems/time-response#ex-disturbance]]中也看到过，那里位置伺服只能以$10^\circ$的转角误差承受负载转矩。增大$K_p$可以减小误差，但也会减小阻尼。

**积分作用**能完全消除误差。

::: theorem 积分作用抑制恒定扰动 {#thm-integral}
若控制器含有积分器且闭环稳定，则无论被控对象是什么，对每个恒定的参考输入以及对每个在积分器之后任何位置进入环路的恒定扰动，稳态误差都为零。
:::

::: proof
在稳态下，由恒定输入驱动的稳定环路中的每个信号都是常数。积分器的输出$K_i\int e$只有在其输入$e$为零时才能保持恒定。更形式化地说：设积分器为环路$L(s) = L_0(s)/s$中的$1/s$，并设恒定扰动$d/s$在积分器之后的某点进入，使它到误差的通路为$-P_d(s)/(1 + L(s))$，其中$P_d$稳定。由终值定理，误差为$\lim_{s\to0}s\cdot\frac{-P_d(s)}{1 + L_0(s)/s}\cdot\frac{d}{s} = \lim_{s\to0}\frac{-sP_d(s)d}{s + L_0(s)} = 0$，只要$L_0(0) \neq 0$；这是成立的，因为被控对象有非零的直流增益（否则没有恒定输入能维持恒定的非零输出）。取$P_d = 1$作同样的计算就涵盖了参考输入。
:::

积分作用的代价是相位：$1/s$在每个频率上贡献$-90^\circ$。PI控制器$K_p(1 + 1/(T_is)) = K_p(T_is + 1)/(T_is)$是一个位于原点的极点加上一个位于$-1/T_i$的零点；在伯德图上，它在$1/T_i$以下是积分器，在其上是恒定增益$K_p$，所以它的相位滞后只在低于$1/T_i$的几倍时才显著。把$1/T_i$放在远低于穿越频率之处，PI控制器就能解决稳态问题，而只损失很少的相位裕度。

**微分作用**增加一个零点：PD控制器$K_p(1 + T_ds)$在$-1/T_d$处有一个零点，在高于$1/T_d$的频率上贡献最多$+90^\circ$的相位**超前**。这正是在[[control-systems/root-locus#ex-pd-locus]]中看到的镇定效果，在那里一个零点把伺服系统的根轨迹拉向左方。它的弱点是其增益随频率无界增长，所以会放大测量噪声；在实践中它总是要经过滤波（见下文）。

::: widget plot
f: 20*log10(k*sqrt(1 + (10^x*d - 1/(10^x*i))^2)); atan(10^x*d - 1/(10^x*i))*180/pi
x: -1, 3
y: -90, 90
sliders: k=1:0.1:10:0.1; i=0.1:0.01:2:0.01; d=0.01:0:0.2:0.002
hlines: 0
labels: 20\log_{10}\lvert C\rvert\ (\mathrm{dB}); \angle C\ (\text{度})
caption: 理想PID控制器$K_p(1 + 1/(T_is) + T_ds)$对$\log_{10}\omega$的频率响应，滑块为$k = K_p$、$i = T_i$和$d = T_d$（以秒计）。在低频处积分项占主导（斜率$-20\,\mathrm{dB/dec}$，相位$-90^\circ$）；在高频处微分项占主导（斜率$+20\,\mathrm{dB/dec}$，相位$+90^\circ$）；两者之间增益在$K_p$附近触底。令$d = 0$可看到PI控制器：它的相位滞后在$1/T_i$以上逐渐消失。微分项有用的相位超前是以高频增益为代价换来的。
:::

::: quiz
一个PI控制器的$T_i = 10\,\mathrm{ms}$。它在$\omega = 1000\,\mathrm{rad/s}$处增加多少相位滞后？
- [ ] $90^\circ$
- [ ] $45^\circ$
- [x] $5.7^\circ$
- [ ] 没有——PI控制器在其零点以上不增加相位。
::: solution
$C(j\omega) = K_p(1 - j/(\omega T_i))$，所以相位为$-\arctan(1/(\omega T_i)) = -\arctan(0.1) = -5.7^\circ$。滞后在$\omega = 1/T_i = 100\,\mathrm{rad/s}$处为$45^\circ$，在其上逐渐减小；这就是PI零点要放在比穿越频率低$4$–$10$倍之处的原因。
:::
:::

## 电流环的PI控制

电机驱动器最内层的环路控制电枢电流，因为电流就是转矩：一旦电流快速而准确地跟随其指令，速度环和位置环就可以把电机当作理想的转矩源。电流环的被控对象是电枢电路，

$$
\frac{I(s)}{V(s)} = \frac{1}{Ls + R} = \frac{1/R}{\tau_es + 1},\qquad \tau_e = \frac{L}{R},
$$

反电动势$K\omega$被当作缓慢变化的扰动——机械时间常数比电流环的响应时间长得多，所以从电流环的角度看，转速几乎是恒定的。

::: proposition PI电流环的零极点对消设计 {#prop-current-loop}
对于被控对象$1/(Ls + R)$和PI控制器$K_p(1 + 1/(T_is))$，选择$T_i = \tau_e = L/R$可用控制器零点抵消被控对象极点，并给出环路增益

$$
L_i(s) = \frac{K_p}{Ls},
$$

这是一个在$\omega_{ci} = K_p/L$处穿越、相位裕度为$90^\circ$的积分器。闭环是一阶的，时间常数为$\tau_i = L/K_p = 1/\omega_{ci}$。对期望带宽$\omega_{ci}$：$K_p = \omega_{ci}L$，$K_i = K_p/T_i = \omega_{ci}R$。
:::

::: proof
$C(s)G(s) = K_p\,\dfrac{T_is + 1}{T_is}\cdot\dfrac{1/R}{\tau_es + 1}$。当$T_i = \tau_e$时，因子$T_is + 1$与$\tau_es + 1$相消，剩下$K_p/(RT_is) = K_p/(Ls)$。于是$T(s) = L_i/(1 + L_i) = 1/(Ls/K_p + 1)$。这种对消是可以接受的，因为被抵消的极点稳定且阻尼良好；如果$L$或$R$与其标称值不同，对消就不完全，会在$-R/L$附近留下一个留数很小的慢速零极点对，它在响应中造成一个小而慢的拖尾，但不会造成不稳定。
:::

::: example 设计1 kHz的电流环 {#ex-current-loop}
为[[control-systems/modelling-dynamic-systems#ex-motor]]中的电机（$R = 2\,\Omega$，$L = 1\,\mathrm{mH}$）设计一个闭环带宽为$1\,\mathrm{kHz}$的PI电流控制器。驱动器是以$20\,\mathrm{kHz}$开关的PWM桥，可视为从指令电压到外加电压增益为$1$的环节。对反电动势的响应如何？
::: solution
取$\omega_{ci} = 2\pi\times1000 = 6283\,\mathrm{rad/s}$，由[[#prop-current-loop]]得

$$
K_p = \omega_{ci}L = 6283\times10^{-3} = 6.28\,\mathrm{V/A},\qquad T_i = \frac{L}{R} = 0.5\,\mathrm{ms},\qquad K_i = \omega_{ci}R = 1.26\times10^4\,\mathrm{V/(A\,s)}.
$$

闭环为$I/I^* = 1/(1.59\times10^{-4}s + 1)$：时间常数为$0.16\,\mathrm{ms}$，所以电流在阶跃指令后约$0.6\,\mathrm{ms}$内稳定。穿越频率是开关频率的二十分之一，所以“PWM增益$= 1$”背后的平均化假设成立，而PWM约为半个开关周期（$25\,\mathrm{\mu s}$）的等效延迟所造成的相位滞后为$6283\times25\times10^{-6} = 0.16\,\mathrm{rad} = 9^\circ$——使相位裕度从$90^\circ$降到$81^\circ$。

反电动势$K\omega$作为扰动在被控对象输入处进入。由于控制器中有积分器，[[#thm-integral]]保证在恒定转速下电流稳态误差为零；当转速按斜坡上升时，积分器以很小的滞后跟踪上升的反电动势。许多驱动器把测得的$K\omega$作为**前馈**项加到控制器输出上，这样积分器就不必做这项工作。
:::
:::

## 串级控制

有了快速的电流环，速度环看到的是一个简单得多的被控对象：从电流指令$i^*$到转速，

$$
\frac{\Omega(s)}{I^*(s)} = \frac{1}{\tau_is + 1}\cdot\frac{K}{Js + b} \approx \frac{K}{Js}\cdot\frac{1}{\tau_is + 1},
$$

因为摩擦$b$在所关心的频率上可以忽略。内环已经把电气极点、反电动势和电枢电阻从外环设计中去掉了，而且只需限制$i^*$就能限制电机电流。

::: definition 串级控制 {#def-cascade}
在**串级控制**中，外部（主）控制器的输出是内部（副）环路的设定值，内环控制被控对象的一个中间变量。先设计内环，并使它明显快于外环——典型的带宽比为$5$到$10$——这样外环就可以把它当作一阶滞后，甚至当作$1$。
:::

串级控制在电力电子和驱动中无处不在：伺服驱动器中位置环套速度环再套电流环；电流型DC-DC变换器中输出电压环套电感电流环；逆变器中直流母线电压环套电网电流环。每个内环都在进入它的扰动——电源波动、反电动势——到达外环变量之前把它们抑制掉，并且每个内环都提供了一个施加限幅的自然位置。

::: example PI速度环 {#ex-speed-pi}
围绕$1\,\mathrm{kHz}$电流环，为[[#ex-current-loop]]中的电机（$K = 0.05\,\mathrm{N\,m/A}$，$J = 2\times10^{-5}\,\mathrm{kg\,m^2}$）设计一个PI速度控制器，穿越频率为$\omega_c = 628\,\mathrm{rad/s}$（电流环的十分之一），PI零点比穿越频率低$4$倍。求$K_p$、$T_i$、相位裕度、阶跃响应，以及突加$10\,\mathrm{mN\,m}$负载所引起的转速下跌。
::: solution
PI零点位于$1/T_i = \omega_c/4 = 157\,\mathrm{rad/s}$，所以$T_i = 6.37\,\mathrm{ms}$。环路增益为

$$
L(s) = K_p\left(1 + \frac{1}{T_is}\right)\frac{K}{Js}\cdot\frac{1}{\tau_is + 1}.
$$

在$\omega_c$处：$\abs{1 + 1/(j\omega_cT_i)} = \sqrt{1 + 1/16} = 1.031$，$K/(J\omega_c) = 0.05/(2\times10^{-5}\times628) = 3.98$，$\abs{1/(1 + j\omega_c\tau_i)} = 1/\sqrt{1 + 0.1^2} = 0.995$。令$\abs{L} = 1$得$K_p = 1/(1.031\times3.98\times0.995) = 0.245\,\mathrm{A\,s/rad}$，以及$K_i = K_p/T_i = 38.5\,\mathrm{A/rad}$。

在穿越频率处，PI项贡献$-\arctan(1/4) = -14.0^\circ$，被控对象的积分器贡献$-90^\circ$，电流环贡献$-\arctan0.1 = -5.7^\circ$，总计$-109.7^\circ$，相位裕度为$70.3^\circ$。

三个闭环极点结果都是实数（$-275$、$-392$和$-5617\,\mathrm{s^{-1}}$），然而对速度指令的小阶跃进行仿真，显示超调量为$14.8\,\%$，峰值出现在$6.1\,\mathrm{ms}$，在$17\,\mathrm{ms}$内稳定。超调来自位于PI零点$-157\,\mathrm{s^{-1}}$处的闭环**零点**，它位于所有极点的右侧（比较[[control-systems/time-response#prop-zero]]）。$10\,\mathrm{mN\,m}$的负载阶跃使转速最多下跌$0.62\,\mathrm{rad/s}$，此后积分器把它精确地恢复——而没有反馈时转速会永久下降$7.9\,\mathrm{rad/s}$。
:::
:::

由PI零点引起的超调只影响对**参考输入**的响应。零点不在扰动通路中，而且可以在不改变环路的情况下把它从参考通路中去掉，下面我们就会看到。

## 整定规则

在没有模型可用时，可以通过对被控对象做一个简单的实验来整定PID控制器。最著名的规则是齐格勒（Ziegler）与尼科尔斯（Nichols）的规则（1942）。

::: algorithm 齐格勒-尼科尔斯临界增益法 {#alg-zn}
1. 关闭积分作用和微分作用，增大比例增益直到环路持续振荡。记下这个**临界增益**$K_u$和振荡周期$T_u$。
2. 按下表设定控制器：

| 控制器 | $K_p$ | $T_i$ | $T_d$ |
|---|---|---|---|
| P | $0.5K_u$ | — | — |
| PI | $0.45K_u$ | $T_u/1.2$ | — |
| PID | $0.6K_u$ | $T_u/2$ | $T_u/8$ |
:::

$K_u$是被控对象在比例控制下的增益裕度，$T_u = 2\pi/\omega_{180}$，所以这个实验测量的是奈奎斯特图上的一个点：相位穿越点。齐格勒和尼科尔斯选择这些常数是为了使扰动响应呈**四分之一衰减**，按现代标准这是激进的。与之配套的**阶跃响应法**用一个延迟$\theta$和一个斜率来拟合被控对象的开环阶跃响应，并给出类似的设定值。

::: example 整定烘箱 {#ex-zn}
[[control-systems/frequency-response-methods#ex-delay-loop]]中的烘箱$G(s) = e^{-2s}/(20s + 1)$有$K_u = 16.35$，$T_u = 7.70\,\mathrm{s}$。求齐格勒-尼科尔斯PI和PID设定值及其阶跃响应。与针对带延迟一阶被控对象的SIMC规则$K_p = \tau/(K(\tau_c + \theta))$，$T_i = \min(\tau, 4(\tau_c + \theta))$进行比较，其中闭环时间常数$\tau_c$取为等于延迟$\theta$。
::: solution
由表：PI为$K_p = 0.45\times16.35 = 7.36$，$T_i = 7.70/1.2 = 6.42\,\mathrm{s}$；PID为$K_p = 0.6\times16.35 = 9.81$，$T_i = 3.85\,\mathrm{s}$，$T_d = 0.96\,\mathrm{s}$。对设定值阶跃进行仿真（微分作用于测量值，以$N = 10$滤波），齐格勒-尼科尔斯PI环路超调$56\,\%$，PID环路超调$63\,\%$，两者都在约$20$–$23\,\mathrm{s}$内稳定（到$2\,\%$）：速度快，但对烘箱来说振荡太厉害了。

SIMC规则（Skogestad，2003）在$K = 1$，$\tau = 20\,\mathrm{s}$，$\theta = 2\,\mathrm{s}$和$\tau_c = 2\,\mathrm{s}$时给出$K_p = 20/4 = 5$和$T_i = \min(20, 16) = 16\,\mathrm{s}$。阶跃响应超调$8\,\%$，在$20\,\mathrm{s}$内稳定——并不更慢，阻尼好得多，而且前面对$K = 5$求得的$73.5^\circ$相位裕度只因积分作用而略有减小。像SIMC这样基于模型的规则只需要阶跃试验得到的三个数$K$、$\tau$、$\theta$，在实践中已在很大程度上取代了齐格勒-尼科尔斯表。
:::
:::

::: warning 不要草率地让实际被控对象振荡来整定
临界增益实验把环路推到不稳定的边缘。对电机或功率变换器，这可能意味着破坏性的电流或电压；对化工过程，则意味着一批不合格的产品。要小步地增大增益，限制振幅，并在有任何风险时优先采用阶跃试验或继电器实验（奥斯特伦-黑格隆德（Åström–Hägglund）自整定，其中环路中的开关继电器在$\omega_{180}$处产生一个小的、受控的极限环）。
:::

## 实用的PID

逐字照搬[[#eq-pid-standard]]实现的PID控制器会令人失望。每个严肃的实现都采用以下四项修改。

**微分滤波。**理想微分在高频处增益无界。它被替换为

$$
K_pT_ds \;\longrightarrow\; \frac{K_pT_ds}{1 + T_ds/N},
$$ {#eq-derivative-filter}

它在$N/T_d$以下表现为微分，在其上表现为恒定增益$K_pN$。典型取值为$N = 5$–$20$；附加的极点在穿越频率附近损失少许相位。

**对测量值微分。**设定值的阶跃变化使$\dd e/\dd t$成为一个冲激，微分项会把执行器“踢”到其极限。把微分作用于$-y$而不是$e$，可以得到同样的扰动响应而没有冲击，因为除了设定值变化时之外$\dd r/\dd t = 0$。

**设定值加权。**更一般地，控制器

$$
u = K_p\bigl(br - y\bigr) + \frac{K_p}{T_i}\int(r - y)\,\dd t - K_pT_d\frac{\dd y}{\dd t},\qquad 0 \le b \le 1,
$$ {#eq-setpoint-weight}

与标准PID具有相同的环路增益，因而具有相同的稳定性、扰动抑制能力和鲁棒性，但在参考通路中有不同的零点。当$b = 1$时，它就是通常的PID；当$b = 0$时（“I-P”控制器），参考输入只通过积分项进入，从而把PI零点从参考通路中去掉。对于[[#ex-speed-pi]]中的速度环，$b = 0$完全消除了$14.8\,\%$的超调（响应变为单调的，在$10.5\,\mathrm{ms}$内上升，在$18.5\,\mathrm{ms}$内稳定），而负载阶跃引起的下跌不变。设定值加权是**二自由度**控制器的一个简单情形，在二自由度控制器中，跟踪和调节是分别设计的。

**抗积分饱和。**每个执行器都会饱和：PWM桥施加的电压不能超过其电源电压，电流环为保护电机而被有意限幅。在执行器饱和期间，环路实际上是断开的，误差保持很大，积分器持续积分——**饱和累积**到远超所需的值。当输出最终到达设定值时，积分器必须经过一段长时间的负误差才能退出饱和，从而产生很大的超调。

::: algorithm 用钳位和反算法实现抗积分饱和 {#alg-antiwindup}
设$v$为控制器未饱和的输出，$u = \operatorname{sat}(v)$为执行器指令。

1. **钳位（条件积分）：**只要$u \neq v$且误差会使积分器朝饱和方向进一步变化，就停止积分。
2. **反算法：**把饱和超出量反馈到积分器中，
$$
\frac{\dd I}{\dd t} = \frac{K_p}{T_i}e + \frac{1}{T_t}(u - v),
$$
其中**跟踪时间常数**$T_t$通常介于$T_d$与$T_i$之间（对PI控制器约为$T_i/2$）。在饱和期间，积分器被拉向恰好使$v$保持在极限上的值。
:::

::: example 速度环中的积分饱和 {#ex-windup}
[[#ex-speed-pi]]中的速度环的电流指令被限制在$\pm6\,\mathrm{A}$（$12\,\mathrm{V}$时的堵转电流）。命令它从静止阶跃到$200\,\mathrm{rad/s}$。比较无抗饱和、采用钳位和采用反算法（$T_t = T_i/2$）三种情况下的响应。
::: solution
在$6\,\mathrm{A}$时电机以$K\times6/J = 0.3/(2\times10^{-5}) = 15\,000\,\mathrm{rad/s^2}$加速，所以即使最好的响应也需要$200/15\,000 = 13.3\,\mathrm{ms}$才能到达设定值。单是比例项$0.245\times200 = 49\,\mathrm{A}$就立即使指令饱和。仿真结果：

| 抗积分饱和 | 超调量 | $2\,\%$调节时间 |
|---|---|---|
| 无 | $63\,\%$ | $39\,\mathrm{ms}$ |
| 钳位 | $1.6\,\%$ | $14.0\,\mathrm{ms}$ |
| 反算法，$T_t = T_i/2$ | 无 | $16.8\,\mathrm{ms}$ |

没有保护时，在$13\,\mathrm{ms}$的加速过程中积分器累积了$K_i\int e\,\dd t \approx 38.5\times1.3 = 50\,\mathrm{A}$的指令，这必须通过长时间的超调来释放：电机冲过$200$达到$326\,\mathrm{rad/s}$。两种抗饱和方式都给出接近物理极限的响应。注意，该环路的**小信号**响应超调$14.8\,\%$；大阶跃下的行为由饱和支配，而不是由线性设计支配。
:::
:::

::: widget phaseplane
f: -x + clamp(2*(0.8 - x) + y, -1, 1)
g: 4*(0.8 - x) - w*(2*(0.8 - x) + y - clamp(2*(0.8 - x) + y, -1, 1))
x: -0.2, 1.2
y: -1, 2
points: 0, 0
nullclines: false
sliders: w=0:0:10:0.5
caption: 相平面中的积分饱和。一阶被控对象$\dot x = -x + u$由$K_p = 2$、$K_i = 4$的PI控制器控制，目标设定值为$0.8$；$y$是积分器状态，执行器在$u = \pm1$处饱和。滑块$w = 1/T_t$是反算增益。当$w = 0$时，从静止出发的轨线在执行器饱和期间沿$y$方向爬得很高，输出超调到$0.96$（$20\,\%$）；把$w$增大到$5$，积分器被保持在其有用值附近，超调减小到约$2\,\%$。点击以生成其他轨线。
:::

### 运放PID控制器

模拟PID控制器仍被用于快速环路——电源误差放大器、激光二极管驱动器、压电平台——而且电路很简单。输入阻抗为$Z_1 = R_1\parallel C_1$、反馈阻抗为$Z_2 = R_2 + 1/(sC_2)$的反相级（[[control-systems/modelling-dynamic-systems#prop-opamp]]）给出

$$
\frac{V_o}{V_i} = -\frac{Z_2}{Z_1} = -\left(R_2 + \frac{1}{sC_2}\right)\left(\frac{1}{R_1} + sC_1\right) = -\left[\left(\frac{R_2}{R_1} + \frac{C_1}{C_2}\right) + \frac{1}{sR_1C_2} + sR_2C_1\right],
$$ {#eq-opamp-pid}

这是一个并联形式的PID控制器，$K_p = R_2/R_1 + C_1/C_2$，$K_i = 1/(R_1C_2)$，$K_d = R_2C_1$。作因式分解，它是**串联（相互作用）形式**$\frac{R_2}{R_1}(1 + 1/(sR_2C_2))(1 + sR_1C_1)$：一个积分时间为$R_2C_2$的PI环节乘以一个微分时间为$R_1C_1$的PD环节。与$C_1$串联的小电阻提供微分滤波，跨接在$C_2$两端的背靠背齐纳二极管（或运放自身的输出限幅加一个钳位电路）提供粗略的抗积分饱和。

::: example 模拟PID的元件取值 {#ex-opamp-pid}
用上面的电路并取$R_1 = 10\,\mathrm{k\Omega}$实现串联形式控制器$2\,(1 + 1/(0.01s))(1 + 0.001s)$，并求其并联形式的增益。
::: solution
$R_2/R_1 = 2$给出$R_2 = 20\,\mathrm{k\Omega}$；$R_2C_2 = 10\,\mathrm{ms}$给出$C_2 = 0.5\,\mathrm{\mu F}$（用$470\,\mathrm{nF}$并联$33\,\mathrm{nF}$，或接受用$470\,\mathrm{nF}$带来的$6\,\%$误差）；$R_1C_1 = 1\,\mathrm{ms}$给出$C_1 = 100\,\mathrm{nF}$。由[[#eq-opamp-pid]]，$K_p = 2 + 0.1/0.5 = 2.2$，$K_i = 1/(10^4\times5\times10^{-7}) = 200\,\mathrm{s^{-1}}$，$K_d = 2\times10^4\times10^{-7} = 2\,\mathrm{ms}$；等价地，标准形式中$T_i = K_p/K_i = 11\,\mathrm{ms}$，$T_d = K_d/K_p = 0.91\,\mathrm{ms}$。各项之间的相互作用就是串联与并联设定值不能混淆的原因。与$C_1$串联的$1\,\mathrm{k\Omega}$电阻在$1/(1\,\mathrm{k\Omega}\times C_1) = 10^4\,\mathrm{rad/s}$以上把微分增益限制在约$R_2/1\,\mathrm{k\Omega} = 20$，这就是$N \approx 9$的[[#eq-derivative-filter]]滤波器。
:::
:::

::: application 硅片中与软件中的PID
开关稳压器的误差放大器及其周围的RC网络就是一个模拟PI或PID控制器（[[control-systems/compensator-design]]中的“II型”和“III型”补偿器）。在基于微控制器的驱动器中，PID是每$50\,\mathrm{\mu s}$在定时器中断中执行的十几行代码，带有定点运算、饱和、抗积分饱和和微分滤波；如何对它进行离散化以及采样在相位裕度上要付出什么代价，是[[control-systems/digital-control]]的主题。工业过程控制器还增加了自整定、手动与自动模式之间的无扰切换以及增益调度。
:::

::: history
埃尔默·斯佩里（Elmer Sperry）在20世纪20年代初的陀螺式船舶自动驾驶仪已经结合了比例作用和速率作用。尼古拉斯·米诺尔斯基（Nicolas Minorsky）研究船舶的操舵，后来在“新墨西哥”号战列舰（USS *New Mexico*）上检验了他的想法，他于1922年发表了《自动操舵物体的方向稳定性》（Directional stability of automatically steered bodies），这是对三项控制器的第一个理论分析。气动PID控制器在20世纪30年代传遍了过程工业，1942年泰勒仪器公司（Taylor Instrument Companies）的约翰·齐格勒（John Ziegler）与纳撒尼尔·尼科尔斯（Nathaniel Nichols）在《自动控制器的最优设定》（Optimum settings for automatic controllers）中发表了他们的整定规则。卡尔·奥斯特伦（Karl Åström）与托雷·黑格隆德（Tore Hägglund）的继电器自整定器（1984）使自动整定成为常规，而西古德·斯科格斯塔德（Sigurd Skogestad）的SIMC规则（2003）是讲授最广泛的基于模型的替代方法之一。
:::

## 后续内容

PID控制就是极点和零点位于特定位置的超前-滞后校正：PI是极点位于原点的滞后校正器，带滤波的PD是超前校正器。[[control-systems/compensator-design]]更自由地设计这些校正器以满足裕度和误差指标。[[control-systems/state-feedback]]中的状态反馈控制器把PD控制推广为对每个状态的反馈，积分作用在那里作为增广状态再次出现。数字实现，包括离散化的PID及其抗积分饱和，见[[control-systems/digital-control]]；变换器的电流环和电压环在[[power-electronics/converter-control]]中设计。

::: summary
- PID：$C(s) = K_p(1 + 1/(T_is) + T_ds)$；P对现在的误差作出反应，I对其过去，D对其预测的未来。
- 积分作用对恒定参考输入以及在积分器之后进入的恒定扰动给出零稳态误差；它在约$1/T_i$以下损失相位，所以PI零点放在比穿越频率低$4$–$10$倍之处。
- 微分作用增加相位超前（一个零点）和阻尼，但必须经过滤波，并且最好作用于测量值。
- 取$T_i = L/R$的PI电流环抵消电气极点，给出带宽为$K_p/L$的一阶环路。
- 串级控制把快速的内环（电流）嵌套在较慢的外环（转速、电压）之内，带宽比为$5$–$10$。
- 齐格勒-尼科尔斯规则使用临界增益和周期，但给出的环路阻尼很差；SIMC等基于模型的规则更好。
- 设定值加权在不改变环路的情况下消除由PI零点引起的参考超调；只要执行器可能饱和，抗积分饱和（钳位或反算法）就必不可少。
:::

## 习题

::: exercise 并联形式与标准形式 {level=1 check="0.05"}
一个PID控制器有$K_p = 4$，$K_i = 80\,\mathrm{s^{-1}}$，$K_d = 0.2\,\mathrm{s}$。求$T_i$（以秒计）和$T_d$。
::: solution
$T_i = K_p/K_i = 4/80 = 0.05\,\mathrm{s}$，$T_d = K_d/K_p = 0.05\,\mathrm{s}$。
:::
:::

::: exercise 电流环增益 {level=1 check="2*pi*500*2.5e-3"}
一个螺线管有$R = 5\,\Omega$，$L = 2.5\,\mathrm{mH}$。采用零极点对消，求电流环带宽为$500\,\mathrm{Hz}$时的PI增益$K_p$（单位V/A）以及积分时间。
::: solution
$K_p = \omega_{ci}L = 2\pi\times500\times2.5\times10^{-3} = 7.85\,\mathrm{V/A}$，$T_i = L/R = 0.5\,\mathrm{ms}$（$K_i = \omega_{ci}R = 1.57\times10^4\,\mathrm{V/(A\,s)}$）。
:::
:::

::: exercise 齐格勒-尼科尔斯设定值 {level=1}
一个比例环路在$K_u = 8$时持续振荡，周期为$T_u = 0.4\,\mathrm{s}$。给出标准形式的齐格勒-尼科尔斯PI和PID设定值。
::: solution
PI：$K_p = 3.6$，$T_i = 0.333\,\mathrm{s}$。PID：$K_p = 4.8$，$T_i = 0.2\,\mathrm{s}$，$T_d = 0.05\,\mathrm{s}$。
:::
:::

::: exercise 一阶被控对象上的P与PI {level=2}
一个加热器有$G(s) = 2/(50s + 1)$（开尔文每瓦，秒）。(a) 取$C = K_p = 10$，求$10\,\mathrm{K}$设定值阶跃的稳态误差以及闭环时间常数。(b) 取PI控制器$10(1 + 1/(50s))$，求闭环传递函数，并证明稳态误差为零。
::: solution
(a) $L = 20/(50s + 1)$，$T = 20/(50s + 21)$，直流增益$20/21$：误差为$10/21 = 0.48\,\mathrm{K}$，时间常数为$50/21 = 2.4\,\mathrm{s}$。(b) $T_i = 50\,\mathrm{s}$抵消被控对象极点：$L = 10\times2/(50s) = 0.4/s$，所以$T = 1/(2.5s + 1)$，直流增益恰为$1$，时间常数为$2.5\,\mathrm{s}$。PI控制器几乎不以速度为代价就消除了误差。
:::
:::

::: exercise 设定值加权 {level=2}
对被控对象为$G(s)$、采用[[#eq-setpoint-weight]]中PI控制器（无微分）的单位反馈环路，证明从$r$到$y$的传递函数为$\dfrac{K_p(bT_is + 1)G}{T_is + K_p(T_is + 1)G}$，且从被控对象输入处的扰动到$y$的传递函数不依赖于$b$。
::: solution
$U = K_p(bR - Y) + \frac{K_p}{T_is}(R - Y) = \frac{K_p(bT_is + 1)}{T_is}R - \frac{K_p(T_is + 1)}{T_is}Y$。由$Y = G(U + D)$，乘以$T_is$：$T_isY = K_pG(bT_is + 1)R - K_pG(T_is + 1)Y + T_isGD$。因此$Y[T_is + K_p(T_is + 1)G] = K_p(bT_is + 1)GR + T_isGD$。分母，从而闭环极点以及扰动响应$T_isG/[T_is + K_p(T_is + 1)G]$，都与$b$无关；只有位于$-1/(bT_i)$的参考零点会移动。
:::
:::

::: exercise 运放PI的取值 {level=2}
用不含$C_1$的[[#eq-opamp-pid]]电路，取$R_1 = 4.7\,\mathrm{k\Omega}$，设计一个$K_p = 10$、$T_i = 2\,\mathrm{ms}$的模拟PI控制器。在实际运放中，什么限制了直流增益？
::: solution
不含$C_1$时，$V_o/V_i = -(R_2/R_1)(1 + 1/(sR_2C_2))$。$R_2 = 10\times4.7\,\mathrm{k\Omega} = 47\,\mathrm{k\Omega}$，$C_2 = 2\,\mathrm{ms}/47\,\mathrm{k\Omega} = 42.6\,\mathrm{nF}$（采用E24系列的$43\,\mathrm{nF}$，或$39\,\mathrm{nF} + 3.3\,\mathrm{nF}$）。在直流时电容开路，增益就是运放的开环增益，大约$10^5$，而不是无穷大；因此积分器是“有泄漏”的，有一个位于约$1/(A_0R_2C_2) \approx 0.005\,\mathrm{rad/s}$的极点，它留下的稳态误差可以忽略。
:::
:::

::: exercise 退饱和的速度 {level=2}
在没有抗积分饱和的[[#ex-windup]]中，已知转速大致以$15\,000\,\mathrm{rad/s^2}$线性上升，估计转速首次到达$200\,\mathrm{rad/s}$时积分器的状态。把它与稳态所需的积分器值进行比较。
::: solution
误差在$13.3\,\mathrm{ms}$内从$200$线性降到$0$，所以$\int e\,\dd t \approx \tfrac12\times200\times0.0133 = 1.33\,\mathrm{rad}$，积分器保存了$K_i\times1.33 = 38.5\times1.33 = 51\,\mathrm{A}$的电流指令。在稳态时它只需提供摩擦电流$b\omega/K = 10^{-5}\times200/0.05 = 0.04\,\mathrm{A}$。多余的部分必须由负误差，即超调，来消除，这就是转速峰值远高于设定值的原因。
:::
:::

::: exercise 串级中的对称配置 {level=3}
对速度环$L(s) = K_p\dfrac{T_is + 1}{T_is}\cdot\dfrac{K}{Js}\cdot\dfrac{1}{\tau_is + 1}$，(a) 证明当穿越频率为$1/T_i$与$1/\tau_i$的几何平均时相位裕度最大，并用$a = \sqrt{T_i/\tau_i}$表示最大相位裕度。(b) 对$a = 4$，取$\tau_i = 0.159\,\mathrm{ms}$，求$T_i$、穿越频率和相位裕度。
::: hint
相位为$-180^\circ + \arctan(\omega T_i) - \arctan(\omega\tau_i)$；对$\omega$求导。
:::
::: solution
(a) $\mathrm{PM}(\omega) = \arctan(\omega T_i) - \arctan(\omega\tau_i)$。当$T_i/(1 + \omega^2T_i^2) = \tau_i/(1 + \omega^2\tau_i^2)$，即$\omega^2T_i\tau_i = 1$，$\omega_c = 1/\sqrt{T_i\tau_i}$时，它的导数为零。在那里$\omega_cT_i = a$，$\omega_c\tau_i = 1/a$，所以$\mathrm{PM}_{max} = \arctan a - \arctan(1/a)$，等价地$\sin\mathrm{PM}_{max} = (a^2 - 1)/(a^2 + 1)$。这就是驱动工程中的**对称最优**。(b) $a = 4$：$T_i = 16\tau_i = 2.55\,\mathrm{ms}$，$\omega_c = 1/(4\tau_i) = 1571\,\mathrm{rad/s}$，$\mathrm{PM} = \arctan4 - \arctan0.25 = 75.96^\circ - 14.04^\circ = 61.9^\circ$。$K_p$由$\abs{L(j\omega_c)} = 1$得出。在$\omega_c$处，PI因子的幅值为$\sqrt{1 + a^2}/a$，电流环滞后的幅值为$a/\sqrt{1 + a^2}$，两者相消，所以$K_p = J\omega_c/K = 2\times10^{-5}\times1571/0.05 = 0.628\,\mathrm{A\,s/rad}$。
:::
:::

::: exercise 微分冲击 {level=3}
带微分滤波$N$的PD控制器$u = K_p(e + T_d\dot e)$，即$C(s) = K_p\bigl(1 + T_ds/(1 + T_ds/N)\bigr)$，在$y$初始恒定时接收到参考输入的单位阶跃。(a) 求$u(0^+)$以及微分贡献衰减的时间常数。(b) 取$K_p = 2$，$T_d = 10\,\mathrm{ms}$，$N = 10$，计算它们，并解释为什么把微分作用于$-y$可以避免冲击。
::: solution
(a) 微分部分$K_pT_ds/(1 + T_ds/N)$对单位阶跃的响应为$K_pN\,e^{-tN/T_d}$（其变换为$K_pT_d/(1 + T_ds/N)$）。所以$u(0^+) = K_p + K_pN = K_p(1 + N)$，以时间常数$T_d/N$衰减。(b) $u(0^+) = 2\times11 = 22$，以$1\,\mathrm{ms}$的时间常数衰减：一个十一倍于比例响应的尖峰，会使大多数执行器饱和。若微分作用于$-y$，参考阶跃就根本不经过它；$y$是连续的（被控对象严格正则），所以其导数中没有冲激，而确实会改变$y$的扰动仍然受到完整的微分作用。
:::
:::
