一位检查新设计稳定性的电源工程师，通常并不从传递函数出发。她用一个小电阻断开反馈环路，通过隔离变压器注入扫频正弦信号，让网络分析仪测量注入点两侧信号之比：即**环路增益**$L(j\omega)$，逐个频率测得，其中包括任何模型都未包含的每一个寄生极点、电容ESR和传播延迟。从这一次测量中，她读出穿越频率、相位裕度和增益裕度，从而知道环路是否稳定、会振铃多少，以及还剩多少裕量来应对元件容差。

本章的方法正是处理这样的数据。我们复习环路增益的伯德图，并加入两个在$s$平面中不好处理的环节——积分器和纯时间延迟——然后推导**奈奎斯特判据**，它由开环频率响应判定闭环稳定性，即使对不稳定的被控对象以及特征方程不是多项式的含延迟环路也适用。由奈奎斯特图得到**增益裕度、相位裕度和延迟裕度**，我们把它们与闭环的阻尼联系起来；还得到**灵敏度函数**，它度量环路对被控对象不确定性的鲁棒性。各个因子的伯德图已在[[circuits-2/frequency-response]]中画过；同样的环路已在[[control-systems/root-locus]]中用根轨迹分析过，而从电子学角度对裕度的讨论见[[electronics-2/stability-compensation]]。

## 频率轴上的环路增益

对于环路增益为$L(s) = C(s)G(s)H(s)$的环路，**开环频率响应**是$\omega \ge 0$时的$L(j\omega)$。它的伯德图——$20\log_{10}\abs{L}$和$\angle L$对$\log\omega$的曲线——是其各因子的图之和，用[[circuits-2/frequency-response#alg-bode]]中的直线渐近线画出。有两个在控制环路中不断出现的因子值得仔细看一看。

**积分器**$1/s$满足$\abs{1/(j\omega)} = 1/\omega$：这是一条以$20\,\mathrm{dB/decade}$下降、在$\omega = 1$处通过$0\,\mathrm{dB}$的直线，相位恒为$-90^\circ$。因此1型环路的幅值在$\omega \to 0$时无界增大——正是这一无穷大的直流增益给出零稳态误差。

::: definition 时间延迟 {#def-delay}
$T$秒的**纯时间延迟**$y(t) = u(t - T)$的传递函数为$e^{-sT}$，频率响应为

$$
\abs{e^{-j\omega T}} = 1, \qquad \angle e^{-j\omega T} = -\omega T\ \mathrm{rad} = -\frac{180^\circ}{\pi}\,\omega T .
$$ {#eq-delay}
:::

延迟不改变幅值，但增加与频率成正比的相位滞后，而且没有上限。延迟来源于传输（传感器位于管道下游的加热器）、计算（采样、计算并在一个周期后更新输出的数字控制器）、脉宽调制器，以及长电缆的传播时间。由于$e^{-sT}$不是有理函数，含延迟环路的特征方程有无穷多个根，劳斯表无法使用。奈奎斯特判据没有这样的限制。

有理传递函数的相位并不独立于其幅值。

::: theorem 伯德增益-相位关系 {#thm-gain-phase}
若传递函数稳定、在右半平面没有零点且没有时间延迟，则称它是**最小相位**的。对于最小相位传递函数，相位由幅值决定。特别地，若幅值在$\omega_0$两侧各延伸约十倍频程的频率范围内具有恒定斜率$-20n\,\mathrm{dB/decade}$，则$\angle L(j\omega_0) \approx -90^\circ n$。
:::

::: proof
（**证明概要。**）对于最小相位的$L$，函数$\ln L(s) = \ln\abs{L} + j\angle L$在右半平面内解析，所以它在虚轴上的实部与虚部通过希尔伯特变换相联系。伯德给出的关系形式为

$$
\angle L(j\omega_0) = \frac{1}{\pi}\int_{-\infty}^{\infty}\frac{\dd\ln\abs{L}}{\dd u}\,\ln\coth\frac{\abs{u}}{2}\,\dd u, \qquad u = \ln(\omega/\omega_0),
$$

其中权函数$\ln\coth(\abs{u}/2)$的总积分为$\pi^2/2$，并集中在$u = 0$附近约十倍频程之内。恒定斜率$\dd\ln\abs{L}/\dd u = -n$给出$\angle L = -n\pi/2$。完整的推导见伯德的《网络分析与反馈放大器设计》（*Network Analysis and Feedback Amplifier Design*，1945）。
:::

这对设计的推论是直接的。以$-20\,\mathrm{dB/decade}$的斜率穿过$0\,\mathrm{dB}$的环路增益在该处的相位约为$-90^\circ$，裕量充足；以$-40\,\mathrm{dB/decade}$穿过的环路增益相位约为$-180^\circ$，处于不稳定的边缘。右半平面零点和延迟增加相位滞后，却**没有**相应的幅值下降，这就是它们限制穿越频率所能设置的高度的原因。

## 奈奎斯特稳定判据

奈奎斯特判据建立在复分析的一个定理——辐角原理——之上（见[数学图谱：留数](/a/maths/lesson.php?c=complex-analysis&l=residues)）。

::: theorem 辐角原理 {#thm-argument}
设$F(s)$是有理函数，$\Gamma$是$s$平面中按顺时针方向绕行的简单闭围道，它不经过$F$的任何极点或零点。若$\Gamma$包围$F$的$Z$个零点和$P$个极点（按重数计），则当$s$沿$\Gamma$绕行一周时，像曲线$F(s)$顺时针包围原点$Z - P$次。
:::

::: proof
写出$F(s) = K\prod(s - z_i)/\prod(s - p_j)$，于是$\angle F(s) = \angle K + \sum\angle(s - z_i) - \sum\angle(s - p_j)$。当$s$沿$\Gamma$顺时针绕行一周时，从被包围的零点出发的向量$s - z_i$转过$-360^\circ$，而从$\Gamma$外的零点出发的向量来回摆动，回到其初始相角，净变化为$0$。极点的情况相同，只是在$\angle F$中符号相反。因此$\angle F$的净变化为$-360^\circ(Z - P)$：即顺时针包围原点$Z - P$次。
:::

为了数右半平面中的闭环极点，我们取$F(s) = 1 + L(s)$，它的零点是闭环极点，它的极点是开环极点，并选取$\Gamma$包围整个右半平面。

::: definition 奈奎斯特围道与奈奎斯特图 {#def-nyquist}
**奈奎斯特围道**沿虚轴从$-jR$向上到$+jR$，再沿右半平面中的半圆$\abs{s} = R$返回，其中$R \to \infty$；它按顺时针方向绕行。在$L(s)$于虚轴上有极点之处（积分器、无阻尼谐振），围道以半径$\epsilon \to 0$的小半圆向右半平面绕过它们。**奈奎斯特图**是该围道在$L(s)$下的像。
:::

对于严格正则的环路增益，整个大半圆映射到原点，所以奈奎斯特图由$0 < \omega < \infty$时的曲线$L(j\omega)$、它关于实轴的镜像（对应$\omega < 0$，因为$L(-j\omega) = \overline{L(j\omega)}$）以及各个小绕道的像组成。$1 + L$对原点的包围就是$L$对点$-1$的包围。

::: theorem 奈奎斯特稳定判据 {#thm-nyquist}
设$P$是$L(s)$在开右半平面中的极点数，$N$是$L$的奈奎斯特图顺时针包围点$-1$的次数（逆时针包围计为负）。则右半平面中闭环极点的个数为

$$
Z = N + P .
$$ {#eq-nyquist}

闭环稳定当且仅当$Z = 0$：奈奎斯特图必须恰好逆时针包围$-1$点$P$次。特别地，若环路增益是稳定的（$P = 0$），则闭环稳定当且仅当奈奎斯特图不包围$-1$。
:::

::: proof
对$F = 1 + L$在奈奎斯特围道上应用[[#thm-argument]]。$F$的极点就是$L$的极点，所以$F$在围道内有$P$个极点；它在围道内的零点就是右半平面中的$Z$个闭环极点。所以$F$顺时针包围原点$Z - P$次。由于$F = 1 + L$，这就是$L$顺时针包围$-1$的次数$N$，于是$N = Z - P$。绕道把虚轴上的极点排除在计数之外，这是正确的，因为它们是$L$的极点，而不是闭环极点；并且当$R \to \infty$时，每个右半平面的根都被包围在内。
:::

$L$中的积分器需要小心处理。在$s = 0$附近，$L(s) \approx K_v/s$；在小绕道$s = \epsilon e^{j\phi}$上，$\phi$从$-90^\circ$经$0$变到$+90^\circ$，$L \approx (K_v/\epsilon)e^{-j\phi}$，这是一个半径无穷大、从$+90^\circ$到$-90^\circ$顺时针绕行的半圆。对$N$型环路，绕道映射为无穷远处$N$个顺时针的半圈，它们经由平面的右侧把图形封闭起来。

::: example 电机伺服的奈奎斯特图 {#ex-nyquist-servo}
画出$L(s) = K/[s(s + 63)(s + 200)]$（[[control-systems/root-locus#ex-servo-locus]]中的伺服系统）的奈奎斯特图，并求使系统稳定的$K$范围。
::: solution
在虚轴上展开分母，$j\omega(j\omega + 63)(j\omega + 200) = -263\omega^2 + j\omega(12\,600 - \omega^2)$，所以

$$
L(j\omega) = \frac{K\bigl[-263\omega^2 - j\omega(12\,600 - \omega^2)\bigr]}{(263\omega^2)^2 + \omega^2(12\,600 - \omega^2)^2}.
$$

当$\omega \to 0^+$时，实部趋于$-263K/12\,600^2$，虚部趋于$-\infty$：图形沿一条竖直渐近线从远处下方进入，相位为$-90^\circ$。随着$\omega$增大，相位下降；当$\omega^2 = 12\,600$，即$\omega_{180} = 112\,\mathrm{rad/s}$时，虚部为零，此处

$$
L(j\omega_{180}) = \frac{-263K\times12\,600}{(263\times12\,600)^2} = -\frac{K}{3.314\times10^6}.
$$

对更大的$\omega$，虚部为正，图形从上方趋近原点，相位趋于$-270^\circ$。镜像以及绕积分器的顺时针绕道经由平面的右半部把曲线封闭起来。$L$没有右半平面极点（$P = 0$），所以当$-1$不被包围时环路稳定，即当交点$-K/3.314\times10^6$位于$-1$右侧时：$K < 3.314\times10^6$，这恰好是[[control-systems/stability#ex-servo-range]]中的劳斯极限$K_a < 13.3$。对更大的$K$，$-1$被顺时针包围两次，$Z = 2$：复极点对位于右半平面。
:::
:::

::: widget parametric
fx: -263*250000*a*t^2/((263*t^2)^2 + t^2*(12600 - t^2)^2)
fy: -250000*a*t*(12600 - t^2)/((263*t^2)^2 + t^2*(12600 - t^2)^2)
t: 6, 3000
x: -2.5, 0.5
y: -2.5, 1
sliders: a=1.97:0.5:16:0.01
trace: true
equal: true
caption: 伺服环路增益$L(j\omega) = 250\,000\,a/[j\omega(j\omega + 63)(j\omega + 200)]$在$\omega$从$6$到$3000\,\mathrm{rad/s}$（正频率半部分）的奈奎斯特图，滑块为放大器增益$a = K_a$。用滑块移动追踪点，可以看到每个频率位于何处。曲线在$-a/13.3$处穿过负实轴；当$a = 1.97$时交点位于$-0.15$，离$-1$很远。把$a$增大到超过$13.3$，交点越过$-1$：此时图形包围临界点，环路不稳定。
:::

::: example 不稳定的被控对象 {#ex-nyquist-unstable}
带PD控制器的磁悬浮装置有$L(s) = K(s + 50)/(s^2 - 1962)$，在右半平面中有一个极点。用奈奎斯特判据求使环路稳定的增益。
::: solution
这里$P = 1$，所以稳定要求**逆时针**包围$-1$一次（$N = -1$）。在虚轴上，

$$
L(j\omega) = \frac{K(50 + j\omega)}{-\omega^2 - 1962} = -\frac{K(50 + j\omega)}{\omega^2 + 1962}.
$$

在$\omega = 0$处，$L = -50K/1962 = -0.0255K$，位于负实轴上。对$\omega > 0$，实部和虚部都为负，当$\omega \to \infty$时，$L \approx -jK/\omega \to 0$，从下方趋于零。负频率给出实轴上方的镜像。让$\omega$从$-\infty$变到$+\infty$，图形从原点进入上半平面，到达$-0.0255K$，再经下半平面返回：这是一个逆时针绕行的闭合回路，包围了负实轴上$-0.0255K$与$0$之间的线段。

若$0.0255K > 1$，点$-1$位于回路内部，被逆时针包围一次：$N = -1$，$Z = 0$，稳定。若$0.0255K < 1$，则$N = 0$，$Z = 1$：有一个不稳定的闭环极点。所以环路在$K > 1962/50 = 39.2$时稳定，与根轨迹的结论一致。对于不稳定的被控对象，“增益太小”与增益太大同样危险，而“不包围就意味着稳定”这条简单规则会给出恰好相反的答案。
:::
:::

## 稳定裕度

奈奎斯特图告诉我们的不只是“是”或“否”：它到$-1$的距离度量了环路离不稳定有多近。

::: definition 增益裕度、相位裕度与延迟裕度 {#def-margins}
对于$P = 0$、且奈奎斯特图穿过单位圆一次并穿过负实轴一次的环路增益：

- **增益穿越频率**$\omega_c$是使$\abs{L(j\omega_c)} = 1$的频率，**相位裕度**为$\mathrm{PM} = 180^\circ + \angle L(j\omega_c)$；
- **相位穿越频率**$\omega_{180}$是使$\angle L(j\omega_{180}) = -180^\circ$的频率，**增益裕度**为$\mathrm{GM} = 1/\abs{L(j\omega_{180})}$，以分贝计则为$-20\log_{10}\abs{L(j\omega_{180})}$；
- **延迟裕度**为$T_{dm} = \mathrm{PM}/\omega_c$（PM以弧度计），即使环路不稳定的最小附加时间延迟。

环路稳定，恰当两个裕度都为正（GM $> 1$，PM $> 0^\circ$）。
:::

增益裕度是奈奎斯特图到达$-1$之前增益还能增大多少；相位裕度是在穿越频率处还能增加多少滞后而产生同样的结果。延迟裕度由[[#eq-delay]]得出：延迟$T$在穿越频率处增加$\omega_cT$的滞后，而不改变$\omega_c$。典型的目标值是$\mathrm{GM} \ge 6$–$10\,\mathrm{dB}$和$\mathrm{PM} \ge 45$–$60^\circ$。

::: example 伺服系统的裕度 {#ex-margins}
求$K_a = 1.97$（[[control-systems/root-locus#ex-zeta-half]]中$\zeta = 0.5$的设计）时伺服系统$L(s) = 250\,000K_a/[s(s + 63)(s + 200)]$的增益裕度、相位裕度和延迟裕度。$1.5\,\mathrm{ms}$的计算延迟使相位裕度减小多少？
::: solution
**增益裕度。**由[[#ex-nyquist-servo]]，$\omega_{180} = 112\,\mathrm{rad/s}$，$\abs{L(j\omega_{180})} = K/3.314\times10^6 = 4.94\times10^5/3.314\times10^6 = 0.149$。所以$\mathrm{GM} = 6.7$，即$16.5\,\mathrm{dB}$。

**相位裕度。**穿越频率满足$\abs{L} = 4.94\times10^5/\bigl(\omega\sqrt{\omega^2 + 63^2}\sqrt{\omega^2 + 200^2}\bigr) = 1$。数值求解得$\omega_c = 34.0\,\mathrm{rad/s}$（验证：$34.0\times71.6\times202.9 = 4.94\times10^5$）。该处的相位为

$$
\angle L = -90^\circ - \arctan\frac{34.0}{63} - \arctan\frac{34.0}{200} = -90^\circ - 28.4^\circ - 9.6^\circ = -128.0^\circ,
$$

所以$\mathrm{PM} = 52.0^\circ$。

**延迟裕度。**$T_{dm} = 52.0^\circ\times(\pi/180^\circ)/34.0 = 26.7\,\mathrm{ms}$。$1.5\,\mathrm{ms}$的延迟使相位裕度损失$\omega_cT = 34.0\times0.0015 = 0.051\,\mathrm{rad} = 2.9^\circ$，剩下$49.1^\circ$：在这个穿越频率下无害，但同样的延迟对于穿越频率为$2000\,\mathrm{rad/s}$的电流环将损失$172^\circ$。
:::
:::

::: widget plot
f: 20*log10(250000*a/(10^x*sqrt(10^(2*x) + 63^2)*sqrt(10^(2*x) + 200^2))); 90 - atan(10^x/63)*180/pi - atan(10^x/200)*180/pi
x: 0, 3
y: -60, 100
sliders: a=1.97:0.5:16:0.01
hlines: 0
labels: 20\log_{10}\lvert L\rvert\ (\mathrm{dB}); 180^\circ + \angle L\ (\text{度})
caption: 伺服环路增益对$\log_{10}\omega$的伯德图（$\omega$从$1$到$1000\,\mathrm{rad/s}$），滑块为放大器增益$a = K_a$。蓝色：以dB计的幅值。橙色：相位加$180^\circ$，因此它在蓝色曲线穿过$0\,\mathrm{dB}$处的值就是相位裕度，而增益裕度是橙色曲线到达$0$处（$\log_{10}112 = 2.05$）蓝色曲线低于$0\,\mathrm{dB}$的深度。增大$a$会抬高幅值曲线而不改变相位：穿越频率右移，相位裕度缩小，在$a = 13.3$时降为零。
:::

### 相位裕度与阻尼

对于标准1型环路$L(s) = \omega_n^2/[s(s + 2\zeta\omega_n)]$，其闭环就是标准二阶系统，相位裕度可以精确计算。

::: proposition 二阶环路的相位裕度 {#prop-pm-zeta}
环路$L(s) = \omega_n^2/[s(s + 2\zeta\omega_n)]$的穿越频率和相位裕度为

$$
\frac{\omega_c}{\omega_n} = \sqrt{\sqrt{1 + 4\zeta^4} - 2\zeta^2},\qquad \mathrm{PM} = \arctan\frac{2\zeta\omega_n}{\omega_c},
$$ {#eq-pm-zeta}

所以$\zeta = 0.3, 0.5, 0.6, 0.7$给出$\mathrm{PM} = 33^\circ, 52^\circ, 59^\circ, 65^\circ$。当$\mathrm{PM} \lesssim 65^\circ$时，$\zeta \approx \mathrm{PM}/100^\circ$。
:::

::: proof
$\abs{L(j\omega_c)} = 1$意味着$\omega_n^4 = \omega_c^2(\omega_c^2 + 4\zeta^2\omega_n^2)$，这是关于$\omega_c^2$的二次方程，其正根为$\omega_c^2 = \omega_n^2(\sqrt{1 + 4\zeta^4} - 2\zeta^2)$。相位为$-90^\circ - \arctan(\omega_c/2\zeta\omega_n)$，所以$\mathrm{PM} = 90^\circ - \arctan(\omega_c/2\zeta\omega_n) = \arctan(2\zeta\omega_n/\omega_c)$。
:::

[[#ex-margins]]中的伺服系统证实了这条法则：它的主导极点有$\zeta = 0.5$，相位裕度为$52^\circ$。穿越频率也预示着快速性：闭环带宽通常介于$\omega_c$与$2\omega_c$之间（对该伺服系统，$\omega_{BW} = 59.7\,\mathrm{rad/s} = 1.76\,\omega_c$），上升时间大致为$t_r \approx 1.5$–$2/\omega_c$。因此频域设计把“超调量”变成了“相位裕度”，把“快速性”变成了“穿越频率”。

::: example 带传输延迟的环路 {#ex-delay-loop}
一个烘箱用电加热；由于传感器位于加热器下游，其温度响应为$G(s) = e^{-2s}/(20s + 1)$（以每单位加热器指令的开尔文计，时间以秒计）。采用比例控制器$K$，求最大的稳定$K$和该极限处的振荡周期，以及$K = 5$时的裕度。
::: solution
环路增益$L = Ke^{-2s}/(20s + 1)$满足$\angle L(j\omega) = -\arctan20\omega - 2\omega$（以弧度计）。它的相位在$\arctan20\omega + 2\omega = \pi$处达到$-\pi$；数值求解得$\omega_{180} = 0.816\,\mathrm{rad/s}$。在那里$\abs{L} = K/\sqrt{1 + 400\times0.816^2} = K/16.35$。奈奎斯特图螺旋地进入原点，第一次穿过负实轴是在$-K/16.35$处，所以环路在$K < 16.35$时稳定，在极限处以$2\pi/0.816 = 7.7\,\mathrm{s}$的周期振荡。如果没有延迟，环路对每个$K$都稳定。

对$K = 5$：$\mathrm{GM} = 16.35/5 = 3.27$（$10.3\,\mathrm{dB}$）。穿越频率由$5/\sqrt{1 + 400\omega^2} = 1$得出：$\omega_c = \sqrt{24}/20 = 0.245\,\mathrm{rad/s}$，相位为$-\arctan4.90 - 0.49\,\mathrm{rad} = -78.5^\circ - 28.1^\circ$，所以$\mathrm{PM} = 73.5^\circ$。劳斯表无法回答这个问题，因为$1 + L(s) = 0$不是多项式方程。
:::
:::

::: quiz
一个环路在$200\,\mathrm{rad/s}$的穿越频率处有$40^\circ$的相位裕度。它能容忍的最大附加时间延迟是多少？
- [ ] $0.2\,\mathrm{s}$
- [x] $3.5\,\mathrm{ms}$
- [ ] $40\,\mathrm{ms}$
- [ ] 它取决于增益裕度，所以无法求出。
::: solution
$T_{dm} = \mathrm{PM}/\omega_c = (40\pi/180)/200 = 0.698/200 = 3.5\,\mathrm{ms}$。延迟不改变$\abs{L}$，所以穿越频率保持在$200\,\mathrm{rad/s}$，而延迟以每秒延迟$\omega_c$弧度的速率蚕食相位裕度。
:::
:::

::: warning 裕度可能误导人
增益裕度和相位裕度检验的是沿两个特定方向到$-1$的距离。奈奎斯特图可以有良好的增益裕度和良好的相位裕度，却仍在两者之间靠近$-1$经过；有多个穿越点的环路（条件稳定环路，其中**减小**增益会导致不稳定）有多个裕度，它们都很重要。而对于不稳定的开环（$P > 0$），上面的定义不适用：[[#ex-nyquist-unstable]]中的磁悬浮装置的“增益裕度”小于$1$——如果增益**减小**超过$0.0255K$倍，它就会失稳。拿不准时，就画出完整的奈奎斯特图。
:::

## 灵敏度与鲁棒性

从$-1$到奈奎斯特图上最近点的距离是鲁棒性唯一最佳的度量，而且它本身有其含义。对单位反馈环路定义

$$
S(s) = \frac{1}{1 + L(s)}, \qquad T(s) = \frac{L(s)}{1 + L(s)}, \qquad S + T = 1 .
$$ {#eq-sensitivity}

**灵敏度函数**$S$是从参考输入到误差、以及从输出扰动到输出的传递函数；**补灵敏度函数**$T$是从参考输入到输出的闭环传递函数，也是从测量噪声到输出的传递函数（带负号）。

::: theorem 灵敏度与鲁棒性 {#thm-sensitivity}
1. 若被控对象发生小的相对变化$\dd G/G$，则闭环传递函数的变化为$\dd T/T = S\,\dd G/G$。
2. $1/\abs{S(j\omega)} = \abs{1 + L(j\omega)}$是频率$\omega$处从$-1$到奈奎斯特图的距离。因此**峰值灵敏度**$M_s = \max_\omega\abs{S(j\omega)}$是从$-1$到图形的最短距离的倒数，并且它保证

$$
\mathrm{GM} \ge \frac{M_s}{M_s - 1}, \qquad \mathrm{PM} \ge 2\arcsin\frac{1}{2M_s}.
$$ {#eq-ms-bounds}
:::

::: proof
1. $T = CG/(1 + CG)$，所以$\dd T/\dd G = C/(1 + CG)^2$，且$\dfrac{\dd T/T}{\dd G/G} = \dfrac{G}{T}\cdot\dfrac{C}{(1 + CG)^2} = \dfrac{1}{1 + CG} = S$。

2. 图形位于以$-1$为圆心、半径为$1/M_s$的圆之外。它在$-1/\mathrm{GM}$处穿过负实轴，该点到$-1$的距离为$1 - 1/\mathrm{GM} \ge 1/M_s$，由此得到第一个界。它在相角$-180^\circ + \mathrm{PM}$处穿过单位圆；从$-1$到该点的弦长为$2\sin(\mathrm{PM}/2) \ge 1/M_s$，由此得到第二个界。
:::

在环路增益大的地方，$S$很小：跟踪准确，扰动被抑制，被控对象的变化几乎无关紧要。这正是反馈的用途。但$S + T = 1$意味着$S$和$T$不能在同一频率上都很小，而在高频处——传感器噪声所在、被控对象模型最不可靠的地方——我们需要$T$小，即$\abs{L}$小。两者之间$\abs{L} \approx 1$的穿越区域就是$\abs{S}$出现峰值的地方。典型的设计以$M_s$介于$1.3$与$2$之间为目标；[[#ex-margins]]中的伺服系统有$M_s = 1.57$，由[[#eq-ms-bounds]]它保证至少$8.8\,\mathrm{dB}$的增益裕度和$37^\circ$的相位裕度（其实际裕度更大）。

::: remark 水床效应
伯德还证明了：对于在高频处至少以$1/\omega^2$的速度下降的稳定环路增益，$\int_0^\infty\ln\abs{S(j\omega)}\,\dd\omega = \pi\sum\operatorname{Re}p_k$，其中求和遍及$L$的右半平面极点$p_k$（若没有则为零）。在某些频率上降低的灵敏度必须以在另一些频率上升高的灵敏度来偿付——在一处把水床压下去，它就在别处鼓起来——而被控对象的不稳定极点使这笔账更大。这是一个根本性的限制，而不是某个特定设计的缺陷。
:::

::: application 测量电源的环路增益
R. D. 米德尔布鲁克（R. D. Middlebrook）的注入技术（1975）在不断开直流环路的情况下测量工作中的变换器的$L(j\omega)$。在反馈通路中一个由低阻抗驱动并馈入高阻抗的位置——例如输出端与反馈分压器顶端之间——插入一个小电阻（比如$10$–$50\,\Omega$）；用变压器在它两端注入小的扫频正弦信号，由网络分析仪测量两侧电压之比$-v_{after}/v_{before}$。商用仪器直接画出增益裕度和相位裕度。负载点变换器的典型指标是：穿越频率为开关频率的$1/10$到$1/5$，$\mathrm{PM} \ge 45^\circ$，$\mathrm{GM} \ge 10\,\mathrm{dB}$，并在最小和最大负载与输入电压下以及整个温度范围内加以检验。
:::

::: history
贝尔电话实验室的哈里·奈奎斯特（Harry Nyquist）受哈罗德·布莱克（Harold Black）的负反馈中继放大器“鸣叫”问题的启发，于1932年在《贝尔系统技术期刊》（*Bell System Technical Journal*）上发表了《再生理论》（Regeneration theory）；他的判据是第一个基于可测量的开环数据的稳定性检验。同在贝尔实验室的亨德里克·伯德（Hendrik Bode）在《反馈放大器设计中衰减与相位的关系》（Relations between attenuation and phase in feedback amplifier design，1940）和《网络分析与反馈放大器设计》（*Network Analysis and Feedback Amplifier Design*，1945）中证明了增益-相位关系和灵敏度积分，并引入了增益裕度和相位裕度。纳撒尼尔·尼科尔斯（Nathaniel Nichols）的闭环图线（1947）以及麻省理工学院辐射实验室战时的伺服机构研究，把这些放大器方法带入了一般的控制工程。
:::

## 后续内容

频率响应设计塑造$L(j\omega)$：在低频处增益高以保证精度，在所需速度处穿越且斜率约为$-20\,\mathrm{dB/decade}$以保证相位裕度，而在更高频率处快速滚降以抑制噪声。[[control-systems/pid-control]]和[[control-systems/compensator-design]]正是用PID、超前和滞后环节来做到这一点；延迟裕度在[[control-systems/digital-control]]中再次出现，在那里采样和计算给每个环路都增加了延迟。灵敏度函数是鲁棒控制的出发点，见奥斯特伦（Åström）与默里（Murray）的《反馈系统》（*Feedback Systems*）；关于电子学中的环路，见[[electronics-2/stability-compensation]]和[[power-electronics/converter-control]]。

::: summary
- 延迟增加相位滞后$\omega T$而不改变幅值；最小相位系统的相位与幅值斜率相联系（$-20n\,\mathrm{dB/dec} \leftrightarrow -90n^\circ$）。
- 奈奎斯特：$Z = N + P$。对于稳定的环路增益，闭环稳定当且仅当$L(j\omega)$不包围$-1$；不稳定的环路增益需要$P$次逆时针包围。
- 积分器通过绕道处理，这会在无穷远处用顺时针圆弧把图形封闭起来。
- 相位裕度$= 180^\circ + \angle L(j\omega_c)$；增益裕度$= 1/\abs{L(j\omega_{180})}$；延迟裕度$= \mathrm{PM}/\omega_c$。
- 对二阶环路$\zeta \approx \mathrm{PM}/100^\circ$；闭环带宽介于$\omega_c$与$2\omega_c$之间。
- 含延迟的环路可直接用奈奎斯特判据处理；即使对一阶被控对象，其稳定增益也是有限的。
- $S = 1/(1 + L)$度量扰动抑制能力和对被控对象的灵敏度；$M_s = \max\abs{S}$是到$-1$的距离的倒数，并给出两个裕度的界；$S + T = 1$迫使人们进行权衡。
:::

## 习题

::: exercise 延迟的相位 {level=1 check="-0.5e-3*1000*180/pi"}
一个脉宽调制器及其采样给环路增加了$0.5\,\mathrm{ms}$的等效延迟。它在$1000\,\mathrm{rad/s}$处增加多少相位（以度计）？
::: solution
$-\omega T = -1000\times0.5\times10^{-3} = -0.5\,\mathrm{rad} = -28.6^\circ$。
:::
:::

::: exercise 由交点求增益裕度 {level=1 check="20*log10(1/0.25)"}
一个稳定环路增益的奈奎斯特图只穿过负实轴一次，交点位于$-0.25$。求以dB计的增益裕度。
::: solution
$\mathrm{GM} = 1/0.25 = 4$，即$20\log_{10}4 = 12.0\,\mathrm{dB}$：增益可以增大到四倍，环路才会失稳。
:::
:::

::: exercise 简单环路的相位裕度 {level=1}
求$L(s) = 10/[s(s + 1)]$的穿越频率和相位裕度，并估计闭环的阻尼比。
::: solution
$\abs{L(j\omega)} = 10/(\omega\sqrt{\omega^2 + 1}) = 1$给出$\omega^4 + \omega^2 - 100 = 0$，$\omega_c^2 = 9.51$，$\omega_c = 3.08\,\mathrm{rad/s}$。$\mathrm{PM} = 180^\circ - 90^\circ - \arctan3.08 = 18.0^\circ$，所以$\zeta \approx 0.18$。精确地，由$\omega_n = \sqrt{10}$和$2\zeta\omega_n = 1$得$\zeta = 0.158$；在低阻尼时，$\mathrm{PM}/100$法则略显乐观。
:::
:::

::: exercise 按相位裕度选择增益 {level=2}
对[[#ex-margins]]中的伺服系统，求给出$50^\circ$相位裕度的放大器增益$K_a$，以及所得的穿越频率和增益裕度。
::: hint
先求出$\angle L = -130^\circ$的频率，再选择$K_a$使该处$\abs{L} = 1$。
:::
::: solution
我们需要$\arctan(\omega/63) + \arctan(\omega/200) = 40^\circ$；数值求解得$\omega_c = 36.1\,\mathrm{rad/s}$。于是$250\,000K_a = 36.1\times\sqrt{36.1^2 + 63^2}\times\sqrt{36.1^2 + 200^2} = 36.1\times72.6\times203.2 = 5.32\times10^5$，所以$K_a = 2.13\,\mathrm{V/rad}$。增益裕度为$13.3/2.13 = 6.2$，即$15.9\,\mathrm{dB}$。
:::
:::

::: exercise 数包围次数 {level=2}
一个环路增益在右半平面中有两个极点。它的奈奎斯特图逆时针包围$-1$一次。右半平面中有多少个闭环极点？稳定需要什么条件？
::: solution
$P = 2$，$N = -1$，所以$Z = N + P = 1$：右半平面中有一个闭环极点。稳定要求$N = -2$，即逆时针包围两次。
:::
:::

::: exercise 由峰值灵敏度得出的界 {level=2}
规定一个环路满足$M_s \le 1.4$。这保证了多大的最小增益裕度和相位裕度？
::: solution
由[[#eq-ms-bounds]]：$\mathrm{GM} \ge 1.4/0.4 = 3.5$（$10.9\,\mathrm{dB}$），$\mathrm{PM} \ge 2\arcsin(1/2.8) = 2\times20.9^\circ = 41.8^\circ$。单一的$M_s$指标是同时要求两个裕度的简洁方式，它还排除了在两个穿越点之间偷偷靠近$-1$的奈奎斯特图。
:::
:::

::: exercise 磁悬浮装置的奈奎斯特图 {level=2}
对磁悬浮环路$L(s) = 80(s + 50)/(s^2 - 1962)$，求奈奎斯特图与实轴的交点、对$-1$的包围次数，并判断稳定性。然后求在环路失稳之前增益可以减小的倍数。
::: solution
由[[#ex-nyquist-unstable]]，图形只在$\omega = 0$处于$-0.0255\times80 = -2.04$穿过实轴，以及在原点处。点$-1$位于逆时针回路之内，所以$N = -1$，$P = 1$，$Z = 0$：稳定。把增益减小超过$2.04$倍（使$K < 39.2$）会使交点移到$-1$以内，环路变得不稳定。这里的“增益裕度”是一个$6.2\,\mathrm{dB}$的**下限**增益裕度。
:::
:::

::: exercise 伯德斜率法则 {level=3}
一个最小相位环路增益的渐近伯德幅值为：在$100\,\mathrm{rad/s}$以下斜率为$-20\,\mathrm{dB/dec}$，在$100$与$1000\,\mathrm{rad/s}$之间为$-40\,\mathrm{dB/dec}$，在其上为$-60\,\mathrm{dB/dec}$，穿越频率为$\omega_c$。(a) 写出具有这些渐近线的传递函数。(b) 计算$\omega_c = 30$、$100$和$300\,\mathrm{rad/s}$时的相位裕度，并用[[#thm-gain-phase]]解释结果。
::: solution
(a) $L(s) = K/[s(1 + s/100)(1 + s/1000)]$。(b) $\mathrm{PM} = 90^\circ - \arctan(\omega_c/100) - \arctan(\omega_c/1000)$：对$\omega_c = 30$：$90 - 16.7 - 1.7 = 71.6^\circ$；对$100$：$90 - 45 - 5.7 = 39.3^\circ$；对$300$：$90 - 71.6 - 16.7 = 1.7^\circ$。（相应的增益为$K \approx 31.3$、$142$和$990$，由$\abs{L(j\omega_c)} = 1$求得。）在$-20\,\mathrm{dB/dec}$区域穿越时相位接近$-90^\circ$；在$-40\,\mathrm{dB/dec}$区域穿越时相位趋近$-180^\circ$，正如斜率法则所预言。好的环路在至少几个倍频程宽的$-20\,\mathrm{dB/dec}$段上穿越。
:::
:::

::: exercise 一阶环路的延迟极限 {level=3}
(a) 对$L(s) = Ke^{-sT}/(\tau s + 1)$，证明最大稳定增益满足$K_{max} = \sqrt{1 + (\omega_{180}\tau)^2}$，其中$\omega_{180}$是$\arctan(\omega\tau) + \omega T = \pi$的解。(b) 对$T \ll \tau$，证明$\omega_{180} \approx \pi/(2T)$，$K_{max} \approx \pi\tau/(2T)$。(c) 对[[#ex-delay-loop]]中的烘箱，计算精确的和近似的$K_{max}$。
::: solution
(a) $\abs{L} = K/\sqrt{1 + \omega^2\tau^2}$，$\angle L = -\arctan\omega\tau - \omega T$。当$L(j\omega_{180}) = -1$，即相位为$-\pi$且幅值为$1$时，环路处于极限，由此得到所述公式；对更小的$K$，交点位于$-1$以内，环路稳定。

(b) 若$T \ll \tau$，则$\omega_{180}\tau$很大，所以$\arctan\omega\tau \approx \pi/2$且$\omega T \approx \pi/2$：$\omega_{180} \approx \pi/(2T)$，$K_{max} \approx \omega_{180}\tau = \pi\tau/(2T)$。

(c) 取$\tau = 20\,\mathrm{s}$，$T = 2\,\mathrm{s}$：精确值$K_{max} = 16.35$（$\omega_{180} = 0.816$）；近似值$\pi\times20/4 = 15.7$，$\omega_{180} \approx 0.785$。比值$\tau/T$是含延迟环路的关键品质因数：延迟为其时间常数十分之一的过程，无法以远高于$15$的环路增益运行。
:::
:::
