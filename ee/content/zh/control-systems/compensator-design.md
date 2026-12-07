前面各章中的位置伺服有一个顽固的问题。使用比例放大器时，给出良好阻尼响应的增益只留下约$40\,\mathrm{s^{-1}}$的速度误差系数，所以轴对斜坡指令的滞后量为斜坡速率（每秒）的$2.5\,\%$；把增益提高到$K_v = 100\,\mathrm{s^{-1}}$，相位裕度降到$26^\circ$，响应超调几乎$50\,\%$。一个增益无法同时设定低频精度和穿越频率附近的阻尼，因为两者都由同一个环路增益决定。**校正器**——插入环路中的一个由极点和零点组成的小网络——打破了这种联系：它在不同的频率上以不同的方式塑造环路增益。

两种形状能满足大多数需要。**超前校正器**在穿越频率附近增加相位，从而改善阻尼并允许更快的环路；它是微分作用的可实现形式。**滞后校正器**提高低频增益而不扰动穿越频率，从而改善稳态精度；它是积分作用的近亲。本章推导它们的性质，用伯德图和根轨迹设计它们，把它们组合起来，并用运放构造它们。实践中占主导的电气工程应用——用“II型”和“III型”网络补偿的开关变换器电压环——是本章的最后一部分。所用工具来自[[control-systems/root-locus]]和[[control-systems/frequency-response-methods]]，贯穿始终的被控对象是[[control-systems/stability#ex-servo-range]]中的伺服系统$G(s) = 250\,000/[s(s + 63)(s + 200)]$。

## 超前校正器

::: definition 超前校正器与滞后校正器 {#def-lead-lag}
一阶校正器

$$
C(s) = K_c\,\frac{Ts + 1}{\alpha Ts + 1}
$$ {#eq-compensator}

在$-1/T$处有一个零点，在$-1/(\alpha T)$处有一个极点，直流增益为$K_c$。若$0 < \alpha < 1$（零点比极点更靠近原点），它是**超前校正器**；若$\alpha > 1$（极点更靠近原点），它是**滞后校正器**。在滞后的情形中，通常记$\alpha = \beta$。
:::

超前校正器的相位$\arctan\omega T - \arctan\alpha\omega T$在每个频率上都为正，从零开始上升，在零点与极点之间达到峰值，然后回落到零。它的幅值从低频时的$K_c$上升到高频时的$K_c/\alpha$——一个高通的台阶。

::: theorem 最大相位超前 {#thm-max-lead}
$0 < \alpha < 1$的超前校正器[[#eq-compensator]]在零点频率与极点频率的几何平均处有最大相位超前$\phi_m$：

$$
\omega_m = \frac{1}{T\sqrt\alpha},\qquad \sin\phi_m = \frac{1 - \alpha}{1 + \alpha},\qquad \alpha = \frac{1 - \sin\phi_m}{1 + \sin\phi_m},
$$ {#eq-max-lead}

并且在该频率处其幅值为$K_c/\sqrt\alpha$，即比直流增益高$10\log_{10}(1/\alpha)\,\mathrm{dB}$。
:::

::: proof
设$\phi(\omega) = \arctan\omega T - \arctan\alpha\omega T$。则$\tan\phi = \dfrac{\omega T - \alpha\omega T}{1 + \alpha\omega^2T^2} = \dfrac{(1 - \alpha)x}{1 + \alpha x^2}$，其中$x = \omega T$。对$x$求导并令结果为零，得$1 + \alpha x^2 - 2\alpha x^2 = 0$，所以$x = 1/\sqrt\alpha$，这就是$\omega_m$。代入，$\tan\phi_m = (1 - \alpha)/(2\sqrt\alpha)$；两直角边为$1 - \alpha$和$2\sqrt\alpha$的直角三角形的斜边为$\sqrt{(1 - \alpha)^2 + 4\alpha} = 1 + \alpha$，所以$\sin\phi_m = (1 - \alpha)/(1 + \alpha)$。解出$\alpha$即得反关系。最后，$\abs{C(j\omega_m)}^2 = K_c^2\dfrac{1 + 1/\alpha}{1 + \alpha} = K_c^2/\alpha$。
:::

| $\phi_m$ | $30^\circ$ | $40^\circ$ | $50^\circ$ | $60^\circ$ | $70^\circ$ |
|---|---|---|---|---|---|
| $\alpha$ | $0.333$ | $0.217$ | $0.132$ | $0.072$ | $0.031$ |
| 极点/零点之比$1/\alpha$ | $3.0$ | $4.6$ | $7.5$ | $13.9$ | $32.2$ |
| $\omega_m$处的增益 | $4.8\,\mathrm{dB}$ | $6.6\,\mathrm{dB}$ | $8.8\,\mathrm{dB}$ | $11.4\,\mathrm{dB}$ | $15.1\,\mathrm{dB}$ |

该表显示了大超前量的代价：超过约$60^\circ$时，极点必须远高于零点，而高频增益$1/\alpha$会放大传感器噪声并激发未建模的谐振。当需要更多超前时，两个级联的超前环节优于一个极端的超前环节。

::: widget plot
f: atan(10^x/sqrt(a))*180/pi - atan(10^x*sqrt(a))*180/pi; 10*log10((1 + 10^(2*x)/a)/(1 + 10^(2*x)*a))
x: -2, 2
y: -5, 90
sliders: a=0.1:0.02:0.5:0.01
hlines: 0
labels: \text{相位超前（度）}; \text{高于 }K_c\text{ 的增益}\ (\mathrm{dB})
caption: 超前校正器的相位（蓝色）和幅值（橙色）对$\log_{10}(\omega/\omega_m)$的曲线，滑块为$\alpha = a$。相位在$\omega_m$（坐标轴的中心）处达到峰值$\arcsin\frac{1 - \alpha}{1 + \alpha}$；该处的幅值（以dB计）恰好位于其低频电平与高频电平的正中。把$a$调小，可以看到额外的超前增量越来越小，而高频增益却持续攀升。
:::

### 超前校正器的频率响应设计

目标是把校正器的峰值相位放在**新的**穿越频率处。由于超前环节还使该处的增益提高$1/\sqrt\alpha$，穿越频率会上移到被控对象滞后更多的地方；这就是要在所需超前量上额外加几度的原因。

::: algorithm 用伯德图设计超前校正 {#alg-lead-bode}
1. 选择直流增益$K_c$以满足稳态误差指标（例如$K_v$）。
2. 在此增益下，求出未校正的相位裕度$\mathrm{PM}_0$。
3. 所需超前量：$\phi_m = \mathrm{PM}_{req} - \mathrm{PM}_0 + (5^\circ\text{ 到 }15^\circ)$。由[[#eq-max-lead]]计算$\alpha$。
4. 求出使$\abs{K_cG(j\omega)} = \sqrt\alpha$（即$-10\log_{10}(1/\alpha)\,\mathrm{dB}$）的频率；使它既是$\omega_m$又是新的穿越频率。于是$T = 1/(\omega_m\sqrt\alpha)$。
5. 检查相位裕度、增益裕度和阶跃响应；如果裕度不足，就加大第3步中的余量并重复。
:::

::: example 伺服系统的超前校正器 {#ex-lead-bode}
为伺服系统$G(s) = 250\,000/[s(s + 63)(s + 200)]$设计一个超前校正器，使$K_v = 100\,\mathrm{s^{-1}}$，相位裕度约为$50^\circ$。
::: solution
**第1步。**$K_v = \lim sK_cG(s) = K_c\times250\,000/12\,600$，所以$K_c = 5.04$。

**第2步。**仅用$K_c = 5.04$时，穿越频率为$65.7\,\mathrm{rad/s}$，$\mathrm{PM}_0 = 180^\circ - 90^\circ - \arctan(65.7/63) - \arctan(65.7/200) = 25.6^\circ$。（闭环将超调$48\,\%$。）

**第3步。**取$5^\circ$的余量，我们需要$29.4^\circ$的超前。以逐渐增大的余量试用该算法，可以看到$200\,\mathrm{rad/s}$极点的影响：每增加一度超前都会把穿越频率推高，而那个极点在那里会窃取相位。

| 设计超前量$\phi_m$ | $30^\circ$ | $45^\circ$ | $55^\circ$ | $65^\circ$ |
|---|---|---|---|---|
| 实际得到的PM | $40^\circ$ | $47^\circ$ | $50.5^\circ$ | $52.5^\circ$ |

我们取$\phi_m = 55^\circ$，$\alpha = 0.10$。

**第4步。**在$\omega = 123\,\mathrm{rad/s}$处$\abs{K_cG(j\omega)} = \sqrt{0.1} = 0.316$，所以$\omega_m = 123\,\mathrm{rad/s}$，$T = 1/(123\sqrt{0.1}) = 25.7\,\mathrm{ms}$：零点位于$39\,\mathrm{rad/s}$，极点位于$390\,\mathrm{rad/s}$。取整后，

$$
C(s) = 5.04\,\frac{s/39 + 1}{s/390 + 1}.
$$

**第5步。**校正后的环路在$122.6\,\mathrm{rad/s}$处穿越，$\mathrm{PM} = 50.6^\circ$，增益裕度为$12.8\,\mathrm{dB}$（相位穿越频率为$303\,\mathrm{rad/s}$）。阶跃响应超调$15.0\,\%$，$t_p = 23\,\mathrm{ms}$，$t_r = 10\,\mathrm{ms}$，$t_s = 55\,\mathrm{ms}$。与[[control-systems/frequency-response-methods#ex-margins]]中的比例设计相比，该环路快三倍半，对斜坡的精度高$2.5$倍。超调比$50^\circ$裕度所提示的要大，因为一个位于$-34$的闭环极点靠近位于$-39$的校正器零点，贡献了一个小而慢的拖尾——这是超前设计典型的副作用。
:::
:::

::: widget plot
f: 20*log10(1260000/(10^x*sqrt(10^(2*x) + 3969)*sqrt(10^(2*x) + 40000))); 20*log10(1260000/(10^x*sqrt(10^(2*x) + 3969)*sqrt(10^(2*x) + 40000))) + 20*log10(sqrt(1 + (10^x/39)^2)/sqrt(1 + (10^x/390)^2)); 90 - atan(10^x/63)*180/pi - atan(10^x/200)*180/pi; 90 - atan(10^x/63)*180/pi - atan(10^x/200)*180/pi + atan(10^x/39)*180/pi - atan(10^x/390)*180/pi
x: 0.5, 3
y: -40, 100
hlines: 0
labels: \lvert K_cG\rvert\ (\mathrm{dB}); \lvert CG\rvert\ (\mathrm{dB}); 180^\circ + \angle K_cG; 180^\circ + \angle CG
caption: [[#ex-lead-bode]]中伺服环路对$\log_{10}\omega$的伯德图，加入超前校正器之前（蓝色幅值、绿色相位）和之后（橙色幅值、紫色相位）；相位曲线上移了$180^\circ$，所以它们在对应的幅值曲线穿过$0\,\mathrm{dB}$处的高度就是相位裕度。超前环节抬高了$39\,\mathrm{rad/s}$以上的幅值，使穿越频率从$66$移到$123\,\mathrm{rad/s}$（$\log_{10}$从$1.82$到$2.09$），而它的相位凸起恰好及时到达，把该处的裕度从$26^\circ$提高到$51^\circ$。将鼠标悬停可读取数值。
:::

### 超前校正器的根轨迹设计

在根轨迹上，超前校正器是负实轴上的一个零点和一个极点，零点更靠近原点。它在实轴上方某点处的净相角为正——它提供使根轨迹弯曲通过选定点所需的相角。

::: algorithm 用根轨迹设计超前校正 {#alg-lead-rl}
1. 由暂态指标选择期望的主导闭环极点$s_d$（[[control-systems/time-response]]）。
2. 计算**相角亏量**$\phi = -180^\circ - \angle G(s_d)$（化到$0$–$90^\circ$的范围内；如果它超过约$60^\circ$，就使用两个超前环节）。
3. 配置校正器零点，通常放在$s_d$的正下方，或放在一个稳定的被控对象极点上以抵消它，然后配置极点，使$\angle(s_d + z_c) - \angle(s_d + p_c) = \phi$。
4. 由幅值条件$\abs{C(s_d)G(s_d)} = 1$选择增益。
5. 检查其他闭环极点、误差系数和阶跃响应。
:::

::: example 把伺服系统的极点置于−60 ± 60j {#ex-lead-rl}
为伺服系统设计一个超前校正器$C(s) = K\,(s + z_c)/(s + p_c)$，使其主导闭环极点位于$s_d = -60 \pm 60j$（$\zeta = 0.707$，$t_s \approx 67\,\mathrm{ms}$）。
::: solution
**相角亏量。**在$s_d = -60 + 60j$处，从被控对象极点出发的向量的相角为$135.0^\circ$（来自$0$）、$87.1^\circ$（来自$-63$：向量$3 + 60j$，相角$\arctan(60/3)$）和$23.2^\circ$（来自$-200$）。所以$\angle G(s_d) = -245.3^\circ$，校正器必须提供$\phi = 65.3^\circ$。

**零点与极点。**用零点抵消被控对象极点，$z_c = 63$，使零点的相角为$87.1^\circ$，所以极点的相角必须为$87.1^\circ - 65.3^\circ = 21.8^\circ$。极点位于实轴上$s_d$左侧水平距离$60/\tan21.8^\circ = 150$处：$p_c = 210$。

**增益。**抵消之后环路为$250\,000K/[s(s + 200)(s + 210)]$，幅值条件给出

$$
250\,000K = \abs{s_d}\,\abs{s_d + 200}\,\abs{s_d + 210} = 84.85\times152.3\times161.6 = 2.088\times10^6,\qquad K = 8.35 .
$$

**检验。**闭环极点为$-60 \pm 60j$、$-290$（闭环极点之和等于开环极点之和$-473$）以及被零点抵消的$-63$。阶跃响应超调$4.1\,\%$，在$74\,\mathrm{ms}$内稳定；伯德裕度为$\mathrm{PM} = 64^\circ$，$\mathrm{GM} = 18\,\mathrm{dB}$。但$K_v = 2.088\times10^6/(200\times210) = 49.7\,\mathrm{s^{-1}}$，只有[[#ex-lead-bode]]目标的一半：配置极点确定了暂态，而误差系数是多少就是多少。之后可以用一个滞后环节来提高它。
:::
:::

::: warning 抵消被控对象极点
像上面那样用校正器零点抵消一个**稳定且已知**的被控对象极点是正当而常见的做法（[[control-systems/pid-control#prop-current-loop]]中的PI电流环也是这样做的）。被抵消的模态仍然存在：它会被在被控对象输入处进入的扰动所激发，这里负载转矩会激发一个以电机自身$16\,\mathrm{ms}$时间常数变化的响应。永远不要抵消右半平面中或靠近虚轴的极点，并且记住，抵消的精确程度只能与被控对象模型的精确程度相当。
:::

## 滞后校正器

滞后校正器（$\alpha = \beta > 1$）的极点比零点更靠近原点。对于滞后设计，把它写成高频增益为$1$的零极点形式更为方便：

$$
C_{lag}(s) = \frac{s + z}{s + p},\qquad z = \beta p,
$$

其直流增益为$z/p = \beta$，高频增益为$1$。它把低频环路增益，从而把$K_p$、$K_v$或$K_a$，乘以$\beta$，而在高于$z$几倍的频率上几乎不触动环路。

::: proposition 滞后校正器的相位代价 {#prop-lag-cost}
$z = \beta p$的滞后校正器$(s + z)/(s + p)$的相位为$-\bigl[\arctan(\omega/p) - \arctan(\omega/z)\bigr]$。在频率$\omega \ge 10z$处，滞后量小于

$$
\arctan\frac{\omega}{p} - \arctan\frac{\omega}{z} < \frac{z - p}{\omega} \le \frac{1}{10}\left(1 - \frac{1}{\beta}\right)\ \mathrm{rad} < 5.7^\circ .
$$
:::

::: proof
利用$u > 0$时的$\arctan u = 90^\circ - \arctan(1/u)$，滞后量为$\arctan(\omega/p) - \arctan(\omega/z) = \arctan(z/\omega) - \arctan(p/\omega)$。由于$\arctan$的斜率至多为$1$，它至多为$(z - p)/\omega$（以弧度计）。当$\omega \ge 10z$时，$(z - p)/\omega \le (z - p)/(10z) = (1 - 1/\beta)/10$。
:::

所以规则是：把滞后零点放在穿越频率以下十倍频程处，并为其残余滞后预留约$5^\circ$的相位裕度。

::: algorithm 用伯德图设计滞后校正 {#alg-lag}
1. 选择一个增益（或一个超前校正器），使其满足暂态指标，且相位裕度比要求高约$5^\circ$。记下所得的穿越频率$\omega_c$和误差系数$K_0$。
2. 所需的低频提升：$\beta = K_{req}/K_0$。
3. 把零点放在$z = \omega_c/10$，极点放在$p = z/\beta$。
4. 检查裕度并进行仿真：滞后零点附近的慢闭环极点会增加一个缓慢衰减的拖尾。
:::

::: example 提高伺服系统的速度误差系数 {#ex-lag}
从一个$\mathrm{PM} = 55^\circ$的比例设计出发，给伺服系统加一个滞后校正器，以获得$K_v = 100\,\mathrm{s^{-1}}$。把阶跃响应与比例环路的阶跃响应进行比较。
::: solution
**第1步。**要使$\mathrm{PM} = 55^\circ$，需要$\arctan(\omega_c/63) + \arctan(\omega_c/200) = 35^\circ$，得到$\omega_c = 31.0\,\mathrm{rad/s}$，并由$\abs{L} = 1$得$K_a = 1.76$。于是$K_0 = K_v = 1.76\times250\,000/12\,600 = 34.9\,\mathrm{s^{-1}}$。

**第2步。**$\beta = 100/34.9 = 2.86$。

**第3步。**$z = 3.10\,\mathrm{rad/s}$，$p = 3.10/2.86 = 1.08\,\mathrm{rad/s}$，所以

$$
C(s) = 1.76\,\frac{s + 3.10}{s + 1.08}.
$$

**第4步。**校正后的环路在$31.1\,\mathrm{rad/s}$处穿越，$\mathrm{PM} = 51.2^\circ$，$\mathrm{GM} = 17.2\,\mathrm{dB}$，且$K_v$恰为$100\,\mathrm{s^{-1}}$。闭环极点为$-214$、$-23.6 \pm 37.2j$（几乎与比例环路的相同）以及一个位于$-3.29$的慢实极点，恰在滞后零点的左侧。阶跃响应像以前一样上升，但超调$19.3\,\%$而不是$12.8\,\%$，并以时间常数$1/3.29 = 0.30\,\mathrm{s}$缓慢爬完最后的百分之几，所以$2\,\%$调节时间从$0.13\,\mathrm{s}$增加到$0.37\,\mathrm{s}$。斜坡误差减小为原来的$1/2.86$。滞后校正以一个慢拖尾换取精度；把零点移到穿越频率以下更远处，会减小拖尾的幅度，但会使它拖得更长。
:::
:::

::: quiz
一个环路在$\omega_c = 100\,\mathrm{rad/s}$处有$\mathrm{PM} = 50^\circ$，$K_v = 20\,\mathrm{s^{-1}}$。你想在不大改变暂态的情况下得到$K_v = 200\,\mathrm{s^{-1}}$。应该用哪种校正器？
- [ ] 以$100\,\mathrm{rad/s}$为中心、$\alpha = 0.1$的超前校正器
- [x] 零点在$10\,\mathrm{rad/s}$附近、极点在$1\,\mathrm{rad/s}$附近的滞后校正器
- [ ] 零点在$100\,\mathrm{rad/s}$、极点在$10\,\mathrm{rad/s}$的滞后校正器
- [ ] 把比例增益提高十倍
::: solution
低频增益必须提高$\beta = 10$倍，而$100\,\mathrm{rad/s}$附近的环路保持不变：滞后环节的零点应在穿越频率以下十倍频程处，极点再低十倍频程。把滞后环节放在穿越频率处会损失几十度相位；把增益提高十倍会使穿越频率上移约$3$倍（在$-20$到$-40\,\mathrm{dB/dec}$的斜率上）并破坏裕度；超前环节提高的是高频增益，而不是低频增益。
:::
:::

### 超前-滞后校正

两种校正器作用于不同的频率范围，所以可以先后设计并级联起来：先用超前环节设定穿越频率和相位裕度，再在新穿越频率以下十倍频程或更远处加滞后环节以提高低频增益。所得的**超前-滞后校正器**有两个零点和两个极点。带滤波微分的PID控制器就是滞后极点位于原点的超前-滞后校正器。

## 运放实现

所有这些校正器都是一阶环节，用带RC网络的反相运放级（[[control-systems/modelling-dynamic-systems#prop-opamp]]）实现。取$Z_1 = R_1\parallel C_1$，$Z_2 = R_2\parallel C_2$，

$$
\frac{V_o}{V_i} = -\frac{Z_2}{Z_1} = -\frac{R_2}{R_1}\cdot\frac{R_1C_1s + 1}{R_2C_2s + 1},
$$ {#eq-opamp-lead}

这就是$K_c = R_2/R_1$、$T = R_1C_1$、$\alpha = R_2C_2/(R_1C_1)$的[[#eq-compensator]]：若$R_1C_1 > R_2C_2$则为超前，若$R_1C_1 < R_2C_2$则为滞后。再加一级反相级可恢复符号，或者把误差送入该级的反相输入端来吸收这一反相。无源RC网络也能实现超前和滞后环节，但它们的衰减必须用增益来补偿，而且会受到后级的负载影响。

::: example 构造伺服系统的超前校正器 {#ex-lead-circuit}
用[[#eq-opamp-lead]]的电路，取$R_1 = 100\,\mathrm{k\Omega}$并采用标准元件值，实现[[#ex-lead-bode]]中的$C(s) = 5.04\,(s/39 + 1)/(s/390 + 1)$。
::: solution
$R_2 = 5.04R_1 = 504\,\mathrm{k\Omega}$：采用$510\,\mathrm{k\Omega}$（E24），得$K_c = 5.1$。$R_1C_1 = 1/39\,\mathrm{s} = 25.6\,\mathrm{ms}$给出$C_1 = 256\,\mathrm{nF}$：采用$270\,\mathrm{nF}$（E12），使零点位于$37\,\mathrm{rad/s}$。$R_2C_2 = 1/390\,\mathrm{s} = 2.56\,\mathrm{ms}$给出$C_2 = 2.56\times10^{-3}/5.1\times10^5 = 5.0\,\mathrm{nF}$：采用$5.1\,\mathrm{nF}$（E24），使极点位于$384\,\mathrm{rad/s}$。这些百分之几的变化使相位裕度改变不到一度。应使用薄膜电容（C0G或聚丙烯）——高介电常数的陶瓷电容在外加电压和温度变化时会损失大部分电容量——并检查运放自身的带宽远高于校正器的极点。
:::
:::

## 开关变换器的补偿

降压变换器的电压环面对的是[[control-systems/modelling-dynamic-systems#ex-buck]]中的被控对象：直流增益$V_{in}$，位于$f_0 = 1/(2\pi\sqrt{LC})$的轻阻尼二重极点，以及在其上以$40\,\mathrm{dB/decade}$下降、相位趋于$-180^\circ$的幅值。为了得到精确的直流输出需要积分作用，但积分器又增加$-90^\circ$，而且[[control-systems/root-locus#ex-buck-locus]]表明，单靠积分控制只能得到非常慢的环路。变换器设计者使用三种标准的误差放大器网络：

- **I型**：纯积分器$\omega_I/s$。只用于非常慢的环路。
- **II型**：带一个零点和一个极点的积分器，$\dfrac{\omega_I}{s}\cdot\dfrac{1 + s/\omega_z}{1 + s/\omega_p}$——带滤波的PI控制器，相对于积分器可提供将近$90^\circ$的提升。对于被控对象实际上是一阶的电流型控制，或者当较大的电容ESR零点提供相位时，这就足够了。
- **III型**：带两个零点和两个极点的积分器，$\dfrac{\omega_I}{s}\cdot\dfrac{(1 + s/\omega_{z1})(1 + s/\omega_{z2})}{(1 + s/\omega_{p1})(1 + s/\omega_{p2})}$——带滤波微分的PID控制器，或带两个超前环节的积分器，可提供将近$180^\circ$的提升。对使用低ESR陶瓷电容的变换器进行电压型控制时需要它。

::: example 降压变换器的III型补偿器 {#ex-type3}
为[[control-systems/modelling-dynamic-systems#ex-buck]]中的降压变换器（$V_{in} = 12\,\mathrm{V}$，$f_0 = 5.03\,\mathrm{kHz}$，$Q = 3.16$，开关频率$500\,\mathrm{kHz}$）设计一个III型补偿器，穿越频率为$f_c = 50\,\mathrm{kHz}$，两个零点位于$5\,\mathrm{kHz}$（在谐振处），两个极点位于开关频率的一半处。求$\omega_I$以及相位裕度和增益裕度。
::: solution
在$f_c = 50\,\mathrm{kHz}$处，$f_c/f_0 = 9.935$，被控对象的幅值为$12/\abs{1 - 98.70 + j\,9.935/3.162} = 12/97.75 = 0.1228$，相位为$-178.2^\circ$。补偿器在该处的相位为

$$
-90^\circ + 2\arctan\frac{50}{5} - 2\arctan\frac{50}{250} = -90^\circ + 168.6^\circ - 22.6^\circ = 56.0^\circ,
$$

所以$\angle L = -122.2^\circ$，$\mathrm{PM} = 57.8^\circ$。补偿器在$f_c$处的幅值必须为$1/0.1228 = 8.15$；它的零点贡献$\abs{1 + j10}^2 = 101$，极点贡献$1/\abs{1 + j0.2}^2 = 0.962$，积分器贡献$\omega_I/\omega_c$，其中$\omega_c = 3.142\times10^5\,\mathrm{rad/s}$，所以

$$
\omega_I = \frac{8.15\,\omega_c}{101\times0.962} = \frac{8.15\times3.142\times10^5}{97.1} = 2.64\times10^4\,\mathrm{s^{-1}}.
$$

环路相位只在约$242\,\mathrm{kHz}$处才降到$-180^\circ$，此处$\abs{L}$比$1$低$19\,\mathrm{dB}$：$\mathrm{GM} \approx 19\,\mathrm{dB}$。在实际设计中，还要考虑调制器延迟（约半个开关周期，在$50\,\mathrm{kHz}$处损失$9^\circ$）、ESR零点以及$Q$随负载的变化；考虑这些之后，典型的穿越频率为$f_s/10$到$f_s/5$。
:::
:::

::: application 为什么741也是一个校正器
每个经过频率补偿的运放都是一个变相的超前-滞后设计。[[electronics-2/stability-compensation]]中的密勒电容产生一个主极点——一个极点位于几赫兹、没有零点的滞后校正器——使环路增益在第二个极点之前以$-20\,\mathrm{dB/dec}$的斜率穿越。而为了抵消光电二极管电容而跨接在跨阻放大器反馈电阻两端的小电容，则是反馈通路中的超前校正器。
:::

::: history
超前和滞后网络是20世纪40年代伺服机构工程师的看家本领。战时的《伺服机构理论》（*Theory of Servomechanisms*，詹姆斯（James）、尼科尔斯（Nichols）和菲利普斯（Phillips），1947）以及戈登·布朗（Gordon Brown）与唐纳德·坎贝尔（Donald Campbell）的《伺服机构原理》（*Principles of Servomechanisms*，1948）在伯德关于反馈放大器的工作的基础上，阐述了使用超前和滞后校正器的频率响应设计。埃文斯1948–1950年的根轨迹论文给出了$s$平面设计方法。变换器补偿器的II型和III型术语，在20世纪80年代经由H. 迪恩·维纳布尔（H. Dean Venable）针对开关电源的“K因子”设计法而得到普及。
:::

## 后续内容

超前和滞后设计用手工选定的少数几个极点和零点来塑造环路。[[control-systems/state-space-models]]和[[control-systems/state-feedback]]中的状态空间方法一次配置**所有**闭环极点；基于观测器的状态反馈控制器原来就是一个阶数等于被控对象阶数的校正器。要在微控制器上运行这些校正器，必须把它们离散化，这是[[control-systems/digital-control]]的主题；变换器环路在[[power-electronics/converter-control]]中进一步展开。

::: summary
- 校正器$K_c(Ts + 1)/(\alpha Ts + 1)$在$\alpha < 1$时为超前，在$\alpha > 1$时为滞后。
- 超前环节在$\omega_m = 1/(T\sqrt\alpha)$处最多给出$\phi_m = \arcsin\frac{1 - \alpha}{1 + \alpha}$，该处增益为$1/\sqrt\alpha$；超过约$60^\circ$时使用两个环节。
- 伯德超前设计按误差系数设定$K_c$，然后把超前环节的中心放在$\abs{K_cG} = \sqrt\alpha$的新穿越频率处；穿越频率附近的被控对象极点使收益递减。
- 根轨迹超前设计在期望极点处补足相角亏量；增益由幅值条件得出，误差系数必须加以检查。
- 滞后环节把低频增益提高$\beta$倍；其零点位于穿越频率以下十倍频程处时，代价约为$5^\circ$，但会增加一个慢闭环极点和一个调节拖尾。
- $Z_1 = R_1\parallel C_1$、$Z_2 = R_2\parallel C_2$的运放级实现超前或滞后环节；PI、PID以及II型/III型网络都是其特例。
- 电压型降压变换器需要III型补偿器：一个积分器，加上LC谐振附近的两个零点和开关频率一半附近的两个极点。
:::

## 习题

::: exercise 最大超前 {level=1 check="asin((1 - 0.2)/(1 + 0.2))*180/pi"}
一个超前校正器的零点位于$100\,\mathrm{rad/s}$，极点位于$500\,\mathrm{rad/s}$。求它的最大相位超前（以度计）以及出现最大超前的频率。
::: solution
$\alpha = 100/500 = 0.2$，所以$\sin\phi_m = 0.8/1.2 = 0.667$，$\phi_m = 41.8^\circ$，出现在$\omega_m = \sqrt{100\times500} = 224\,\mathrm{rad/s}$处，该处增益比直流电平高$7.0\,\mathrm{dB}$。
:::
:::

::: exercise 选择α {level=1 check="(1 - sin(45*pi/180))/(1 + sin(45*pi/180))"}
什么$\alpha$值给出$45^\circ$的最大相位超前？
::: solution
$\alpha = (1 - \sin45^\circ)/(1 + \sin45^\circ) = 0.2929/1.7071 = 0.172$；极点频率是零点频率的$5.83$倍。
:::
:::

::: exercise 滞后提升 {level=1 check="4"}
在$K_v = 25\,\mathrm{s^{-1}}$的1型环路中加入滞后校正器$(s + 0.8)/(s + 0.2)$。它把$K_v$乘以多少倍？对单位斜坡的新斜坡误差是多少？
::: solution
滞后环节的直流增益为$0.8/0.2 = 4$，所以$K_v$变为$100\,\mathrm{s^{-1}}$，斜坡误差从$0.04$降到$0.01$。
:::
:::

::: exercise 由根轨迹设计超前 {level=2}
对$G(s) = 1/[s(s + 2)]$，设计一个$z = 2$（抵消被控对象极点）的超前校正器$K(s + z)/(s + p)$，把主导极点置于$-4 \pm 4j$。求$p$和$K$。
::: solution
抵消之后环路为$K/[s(s + p)]$，其闭环极点满足$s^2 + ps + K = 0$。对$-4 \pm 4j$：$p = 8$，$K = 32$。用相角条件检验：在$-4 + 4j$处，从$0$和$-8$出发的向量相角为$135^\circ$和$45^\circ$，总计$180^\circ$。
:::
:::

::: exercise 一阶环路上的滞后设计 {level=2}
0型环路$L(s) = 9/(0.1s + 1)$的稳态阶跃误差为$10\,\%$。设计一个滞后校正器，在不明显改变穿越频率的情况下把它减小到$1\,\%$。
::: solution
$K_p = 9$给出$1/(1 + 9) = 0.1$。要得到$1\,\%$，需要$K_p = 99$，所以$\beta = 11$。穿越频率由$9/\sqrt{1 + 0.01\omega^2} = 1$得出：$\omega_c = 89.4\,\mathrm{rad/s}$。把零点放在其下十倍频程处，$z = 8.9\,\mathrm{rad/s}$，极点放在$p = z/11 = 0.81\,\mathrm{rad/s}$：$C(s) = (s + 8.9)/(s + 0.81)$，直流增益为$11$。相位裕度从$96^\circ$降到约$90^\circ$；响应中出现一个位于$-8.9\,\mathrm{s^{-1}}$附近、幅度很小的慢分量。
:::
:::

::: exercise 运放滞后环节的取值 {level=2}
用[[#eq-opamp-lead]]的电路并取$R_1 = 10\,\mathrm{k\Omega}$，实现上一习题中的滞后环节$C(s) = 11(s/8.9 + 1)/(s/0.81 + 1)$。
::: solution
$R_2 = 11R_1 = 110\,\mathrm{k\Omega}$。$R_1C_1 = 1/8.9 = 0.112\,\mathrm{s}$给出$C_1 = 11.2\,\mathrm{\mu F}$，$R_2C_2 = 1/0.81 = 1.23\,\mathrm{s}$给出$C_2 = 11.2\,\mathrm{\mu F}$——两个电容相等，因为$\alpha = R_2C_2/(R_1C_1) = 11 = R_2/R_1$。这么大的电容不方便；把电阻放大$10$倍（$100\,\mathrm{k\Omega}$和$1.1\,\mathrm{M\Omega}$）可使电容降到$1.12\,\mathrm{\mu F}$，代价是更大的电阻噪声以及对运放偏置电流的敏感性。
:::
:::

::: exercise 两个超前环节 {level=2}
一个环路在其穿越频率处需要$80^\circ$的相位超前。从高频增益与低频增益之比的角度，比较单个超前环节与两个各$40^\circ$的相同环节。
::: solution
单个环节：$\alpha = (1 - \sin80^\circ)/(1 + \sin80^\circ) = 0.0077$，增益比为$1/\alpha = 130$（$42\,\mathrm{dB}$）。两个环节：每个需要$\alpha = 0.217$，比值为$4.6$，所以总计$4.6^2 = 21.2$（$26.5\,\mathrm{dB}$）。级联以六分之一的高频增益给出同样的超前，因而噪声放大小得多。
:::
:::

::: exercise II型补偿器 {level=3}
一个电流型控制的降压变换器的控制-输出传递函数近似为$G(s) = 2/(1 + sRC)$，$R = 1\,\Omega$，$C = 100\,\mathrm{\mu F}$，另外还有一个来自电流环、位于$250\,\mathrm{kHz}$的高频极点。(a) 设计一个II型补偿器$\frac{\omega_I}{s}\cdot\frac{1 + s/\omega_z}{1 + s/\omega_p}$，使穿越频率为$f_c = 30\,\mathrm{kHz}$，$\omega_z$抵消输出极点，$\omega_p$位于$250\,\mathrm{kHz}$。(b) 求相位裕度。
::: solution
(a) 输出极点位于$1/(RC) = 10^4\,\mathrm{rad/s}$（$1.59\,\mathrm{kHz}$）；令$\omega_z = 10^4\,\mathrm{rad/s}$。于是环路为$L(s) = 2\omega_I/[s(1 + s/\omega_p)^2]$——补偿器极点和电流环极点都位于$\omega_p = 2\pi\times250\,\mathrm{kHz} = 1.57\times10^6\,\mathrm{rad/s}$。在$\omega_c = 2\pi\times30\,\mathrm{kHz} = 1.885\times10^5\,\mathrm{rad/s}$处：$\abs{L} = 2\omega_I/[\omega_c(1 + 0.12^2)] = 1$给出$\omega_I = 1.885\times10^5\times1.0144/2 = 9.56\times10^4\,\mathrm{s^{-1}}$。

(b) $\mathrm{PM} = 180^\circ - 90^\circ - 2\arctan(0.12) = 90^\circ - 13.7^\circ = 76.3^\circ$。电流型控制已使被控对象成为一阶的，所以II型网络就足够了。
:::
:::

::: exercise 超前极点的几何 {level=3}
(a) 证明：若在根轨迹设计中把超前零点放在期望极点$s_d = -\sigma + j\omega_d$的正下方，即$-\sigma$处，则超前极点必须位于$-p_c$，其中$p_c = \sigma + \omega_d\tan\phi$，$\phi$为相角亏量。(b) 把这一结果应用于[[#ex-lead-rl]]中的伺服系统，求$K$和$K_v$。与抵消被控对象极点的设计进行比较。
::: solution
(a) 位于$-\sigma$的零点在$s_d$处恰好贡献$90^\circ$。于是极点必须贡献$90^\circ - \phi$，所以从极点到$s_d$的向量与实轴成$90^\circ - \phi$角：极点位于$s_d$左侧水平距离$\omega_d/\tan(90^\circ - \phi) = \omega_d\tan\phi$处，即$p_c = \sigma + \omega_d\tan\phi$。

(b) 取$\sigma = \omega_d = 60$，$\phi = 65.3^\circ$：$p_c = 60 + 60\tan65.3^\circ = 60 + 130.7 = 190.7$，零点位于$z_c = 60$。增益为$250\,000K = \abs{s_d}\abs{s_d + 63}\abs{s_d + 200}\abs{s_d + 190.7}/\abs{s_d + 60} = 84.85\times60.07\times152.3\times143.8/60 = 1.86\times10^6$，所以$K = 7.44$，$K_v = 1.86\times10^6\times60/(12\,600\times190.7) = 46.5\,\mathrm{s^{-1}}$——略低于抵消设计。位于$-63$的被控对象极点不再被抵消：闭环极点为$-60 \pm 60j$、$-278$和$-55.8$，最后一个靠近位于$-60$的零点，所以它的留数很小，只增加一个小而慢的拖尾。
:::
:::
