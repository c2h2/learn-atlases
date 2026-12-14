把一颗玻璃球放进碗里。它不会直接滑到碗底停下，而是冲过碗底，爬上另一侧，再滑回来，摆动几次才静止。如果碗里装满蜂蜜，球就慢慢往下滑，绝不会冲过头。电路也能有这两种表现。把$10\,\mathrm V$的阶跃电压接到线圈和电容上，电容电压可能冲到$13.5\,\mathrm V$，像钟一样振响一阵才稳定下来；若电路中的电阻大一些，电压就平稳地上升到$10\,\mathrm V$。

上一课的电路做不到这一点。只有一个储能元件时，响应总是直接朝终值变化。振铃需要**两个**不同类型的储能元件，能量才能在它们之间来回振荡：一个是电容的电场，一个是电感的磁场。有时振铃正是我们想要的，例如收音机的调谐电路。但更多时候它是个麻烦：它以过电压损坏晶体管，使数字信号两次越过阈值，使电源输出超调。

本课推导串联和并联$RLC$电路的微分方程，完整地求解它，并学会用两个数判断电路的表现。一个数说明电路**倾向于**以多快的频率振荡，另一个数说明它受到多强的阻尼。

## 微分方程

### 串联电路

```text
            R            L
   +------[===]-------[uuuu]-----+
   |       i -->                 |  +
  (+) Vs                        ===   v
  (-)                            |  C -
   |                             |
   +-----------------------------+
```

$t > 0$时电源$V_s$恒定。沿回路的KVL为

$$
Ri + L\,\frac{\mathrm di}{\mathrm dt} + v = V_s.
$$

电流给电容充电，$i = C\,\mathrm dv/\mathrm dt$。代入此式以及$\mathrm di/\mathrm dt = C\,\mathrm d^2v/\mathrm dt^2$：

$$
LC\,\frac{\mathrm d^2v}{\mathrm dt^2} + RC\,\frac{\mathrm dv}{\mathrm dt} + v = V_s.
$$ {#eq-seriesode}

::: definition 二阶电路 {#def-soc}
**二阶电路**是含有两个独立储能元件的线性电路。若电源恒定，它的每个电压和电流$x$都满足如下形式的微分方程：

$$
\frac{\mathrm d^2x}{\mathrm dt^2} + 2\alpha\,\frac{\mathrm dx}{\mathrm dt} + \omega_0^2\,x = \omega_0^2\,x(\infty)
$$ {#eq-standard}

常数$\alpha$称为**阻尼系数**（又称奈培频率），$\omega_0$称为**无阻尼自然频率**，又称谐振频率。两者的单位都是$\mathrm s^{-1}$。
:::

“独立”是指两个元件不能合并为一个。两个并联的电容只算一个储能元件。

把[[#eq-seriesode]]除以$LC$并作比较，得到**串联**电路的参数

$$
\alpha = \frac{R}{2L}, \qquad \omega_0 = \frac{1}{\sqrt{LC}}.
$$ {#eq-seriesparams}

两个储能元件需要两个初始值。由$v$和$i$的连续性，

$$
v(0^+) = v(0^-), \qquad \frac{\mathrm dv}{\mathrm dt}(0^+) = \frac{i(0^+)}{C} = \frac{i(0^-)}{C}.
$$ {#eq-initial}

### 没有电阻时的振荡

先令$R = 0$，并去掉电源。这时$\ddot v = -\omega_0^2v$：二阶导数与函数本身的负值成正比，这正是正弦和余弦函数的性质。把充电到$V_0$的电容接到线圈上，得

$$
v(t) = V_0\cos\omega_0t, \qquad i(t) = C\dot v = -V_0\sqrt{\frac CL}\,\sin\omega_0t.
$$ {#eq-lossless}

公式背后的过程是这样的：电容开始向线圈放电。电容放完电时，电流达到最大，能量全部在磁场中。但电流不能突然停止，所以它继续流动，把电容反向充电，直到线圈释放出全部能量。然后过程反向进行。这是一个电的摆，总能量$\tfrac12Cv^2 + \tfrac12Li^2 = \tfrac12CV_0^2$保持不变。

::: example 无损LC电路 {#ex-lc}
充电到$10\,\mathrm V$的$10\,\mathrm{\mu F}$电容接到$10\,\mathrm{mH}$线圈上。忽略损耗，求振荡频率和最大电流。
::: solution
$\omega_0 = 1/\sqrt{10^{-2}\times10^{-5}} = 1/\sqrt{10^{-7}} = 3162\,\mathrm{rad/s}$，$f_0 = \omega_0/2\pi = 503\,\mathrm{Hz}$。

由能量求最大电流：$\tfrac12LI^2 = \tfrac12CV_0^2$，故$I = V_0\sqrt{C/L} = 10\times\sqrt{10^{-3}} = 0.316\,\mathrm A$。$\sqrt{L/C} = 31.6\,\Omega$这个量起着电阻的作用，等于电压峰值与电流峰值之比。它称为$LC$电路的**特性阻抗**，后面会看到，电路中的电阻是大是小，都以它为尺度来衡量。
:::
:::

## 特征方程

现在考虑一般情形。设$y = x - x(\infty)$为与终值的偏差，它满足

$$
\ddot y + 2\alpha\,\dot y + \omega_0^2\,y = 0.
$$ {#eq-homogeneous}

一阶情形的解是指数函数，所以试取$y = Ae^{st}$。每求一次导数就出现一个因子$s$，于是$Ae^{st}(s^2 + 2\alpha s + \omega_0^2) = 0$。

::: theorem 特征方程 {#thm-char}
函数$e^{st}$是[[#eq-homogeneous]]的解，当且仅当$s$满足**特征方程**

$$
s^2 + 2\alpha s + \omega_0^2 = 0, \qquad s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}.
$$ {#eq-char}

它的根称为电路的**固有频率**。响应的性质只取决于**阻尼比**

$$
\zeta = \frac{\alpha}{\omega_0}.
$$ {#eq-zeta}

$\zeta > 1$时两根为不同的实数，$\zeta = 1$时两根相等，$0 \le \zeta < 1$时两根为共轭复数。对串联$RLC$电路，$\zeta = \dfrac R2\sqrt{\dfrac CL}$。
:::

::: proof
因子$e^{st}$永不为零，所以括号内必须为零。由求根公式得到两个根，$\alpha^2 - \omega_0^2$的符号区分三种情形。对串联电路，$\zeta = \dfrac{R}{2L}\sqrt{LC} = \dfrac R2\sqrt{\dfrac CL}$。
:::

方程是线性的，所以如果$e^{s_1t}$和$e^{s_2t}$是解，它们的任意组合$A_1e^{s_1t} + A_2e^{s_2t}$也是解。其中有两个自由常数，由两个初始条件确定。[数学图谱的常微分方程课程](/a/maths/course.php?c=ode)证明了没有其他解。

::: proposition 三种阻尼情形 {#prop-damp}
[[#eq-homogeneous]]的解为：

- **过阻尼**，$\zeta > 1$：$y = A_1e^{s_1t} + A_2e^{s_2t}$，两个根都是负实数。它是两个衰减指数之和，不振荡。
- **临界阻尼**，$\zeta = 1$：$y = (A_1 + A_2t)\,e^{-\alpha t}$。
- **欠阻尼**，$\zeta < 1$：$y = e^{-\alpha t}(B_1\cos\omega_dt + B_2\sin\omega_dt)$，这是在按$e^{-\alpha t}$衰减的包络内的振荡，频率为**阻尼振荡频率**$\omega_d = \sqrt{\omega_0^2 - \alpha^2} = \omega_0\sqrt{1 - \zeta^2}$。
:::

::: proof
**过阻尼**：上面已经证明。因为$\sqrt{\alpha^2 - \omega_0^2} < \alpha$，两根都是负的。

**临界阻尼**：两根重合，只得到一个指数函数。试取$y = te^{-\alpha t}$：$\dot y = (1 - \alpha t)e^{-\alpha t}$，$\ddot y = (\alpha^2t - 2\alpha)e^{-\alpha t}$。于是$\ddot y + 2\alpha\dot y + \alpha^2y = \left[\alpha^2t - 2\alpha + 2\alpha - 2\alpha^2t + \alpha^2t\right]e^{-\alpha t} = 0$，所以它就是第二个解。

**欠阻尼**：两根为$s = -\alpha \pm j\omega_d$，由欧拉公式，$e^{(-\alpha \pm j\omega_d)t} = e^{-\alpha t}(\cos\omega_dt \pm j\sin\omega_dt)$。两者之和与之差乘以适当的常数，就是实数解$e^{-\alpha t}\cos\omega_dt$和$e^{-\alpha t}\sin\omega_dt$。
:::

::: widget plot
f: 1 - if(z < 1, exp(-z*x)*(cos(sqrt(abs(1 - z^2) + 1e-9)*x) + z*sin(sqrt(abs(1 - z^2) + 1e-9)*x)/sqrt(abs(1 - z^2) + 1e-9)), exp(-z*x)*(cosh(sqrt(abs(1 - z^2) + 1e-9)*x) + z*sinh(sqrt(abs(1 - z^2) + 1e-9)*x)/sqrt(abs(1 - z^2) + 1e-9))); 1
x: 0, 20
y: 0, 2
sliders: z=0.3:0.02:3:0.02
labels: v_C/V_s; \text{终值}
caption: 阻尼比$\zeta = z$时电容电压的阶跃响应，横轴为无量纲时间$\omega_0t$。先让$z$接近零，这时电压几乎摆到电源电压的两倍，然后逐渐增大$z$。超调越来越小，到$z = 1$时消失。继续增大到$z = 3$，响应又变慢。阻尼太小或太大，都会推迟到达终值的时间。
:::

::: quiz
某串联$RLC$电路处于临界阻尼。哪种改变会使它振铃？
- [x] 减小$R$
- [ ] 减小$L$
- [ ] 增大$C$
- [ ] 提高电源电压
::: solution
$\zeta = \frac R2\sqrt{C/L}$，所以要使$\zeta < 1$，应减小$R$、增大$L$或减小$C$。中间两个选项的改变方向相反。电路是线性的，所以电源电压使整个响应按比例缩放，而不影响它的形状。
:::
:::

## 欠阻尼响应

::: theorem 欠阻尼串联电路的阶跃响应 {#thm-udamp}
设串联$RLC$电路原来处于零状态，$v = 0$，$i = 0$，在$t = 0$时接通电压$V_s$。若$\zeta < 1$，则

$$
v(t) = V_s\left[1 - e^{-\alpha t}\left(\cos\omega_dt + \frac{\alpha}{\omega_d}\sin\omega_dt\right)\right], \qquad i(t) = \frac{V_s}{\omega_dL}\,e^{-\alpha t}\sin\omega_dt.
$$ {#eq-udamp}

$v$的第一个极大值也是最高的一个，出现在$t_p = \pi/\omega_d$，它超出终值的相对量称为**超调量**：

$$
\frac{v(t_p) - V_s}{V_s} = e^{-\alpha\pi/\omega_d} = e^{-\pi\zeta/\sqrt{1 - \zeta^2}}.
$$ {#eq-overshoot}
:::

::: proof
直流时没有电流，所以终值为$v(\infty) = V_s$。因此$v = V_s + e^{-\alpha t}(B_1\cos\omega_dt + B_2\sin\omega_dt)$。由$v(0) = 0$得$B_1 = -V_s$。$t = 0$时的导数为$-\alpha B_1 + \omega_dB_2$，它必须等于$i(0)/C = 0$，故$B_2 = \alpha B_1/\omega_d = -\alpha V_s/\omega_d$。由此得到$v(t)$。

对$v$求导以求电流。余弦项相消，剩下$\dot v = V_se^{-\alpha t}\left(\omega_d + \dfrac{\alpha^2}{\omega_d}\right)\sin\omega_dt = V_s\,\dfrac{\omega_0^2}{\omega_d}\,e^{-\alpha t}\sin\omega_dt$。乘以$C$，并利用$\omega_0^2C = 1/L$即可。

电压的极值出现在$\dot v = 0$处，即$\omega_dt = \pi, 2\pi, 3\pi, \dots$。在第一个极值处，$\cos\pi = -1$，$\sin\pi = 0$，故$v(t_p) = V_s(1 + e^{-\alpha\pi/\omega_d})$。
:::

超调量只取决于$\zeta$。例如，$\zeta = 0.2$时为$53\%$，$0.4$时为$25\%$，$0.6$时为$9.5\%$，$0.7$时为$4.6\%$。

::: example 阶跃之后的振铃 {#ex-udamp}
某串联电路$R = 20\,\Omega$，$L = 10\,\mathrm{mH}$，$C = 10\,\mathrm{\mu F}$。$t = 0$时接通$10\,\mathrm V$电源，此前一切为零。求响应、最大电压及其出现的时刻。
::: solution
$$
\alpha = \frac{20}{2\times0.01} = 1000\,\mathrm{s^{-1}}, \qquad \omega_0 = 3162\,\mathrm{rad/s}, \qquad \zeta = 0.316, \qquad \omega_d = \sqrt{10^7 - 10^6} = 3000\,\mathrm{rad/s}.
$$

电路是欠阻尼的。由$\alpha/\omega_d = \tfrac13$，

$$
v(t) = 10\left[1 - e^{-1000t}\left(\cos3000t + \tfrac13\sin3000t\right)\right]\mathrm V, \qquad i(t) = 0.333\,e^{-1000t}\sin3000t\ \mathrm A.
$$

最大值出现在$t_p = \pi/3000 = 1.047\,\mathrm{ms}$。超调量为$e^{-\pi/3} = 0.351$，故$v_{\max} = 13.5\,\mathrm V$。在这个$10\,\mathrm V$电路中，额定电压为$12\,\mathrm V$的电容并不安全。

下一个极值是$2t_p$处的极小值，比终值**低**$12.3\%$（$0.351^2 = 0.123$），此后每一个都按同样的倍数减小。包络$e^{-1000t}$在$4.6\,\mathrm{ms}$内降到$1\%$，在这段时间里大约能看到两个完整的周期，每个周期为$2.09\,\mathrm{ms}$。
:::
:::

::: widget plot
f: 10*(1 - exp(-x)*(cos(3*x) + sin(3*x)/3)); 10*(1 + 1.0541*exp(-x)); 10*(1 - 1.0541*exp(-x)); 33.33*exp(-x)*sin(3*x)
x: 0, 6
y: -9, 22
labels: v\ \text{(V)}; \text{上包络}; \text{下包络}; i\ \text{(10 mA)}
caption: 例题的细节，时间以毫秒为单位。电压在两条包络线之间摆动，包络线以时间常数$1/\alpha = 1\,\mathrm{ms}$向终值$10\,\mathrm V$收拢。电流以$10\,\mathrm{mA}$为单位画出。比较两者：因为$i = C\,\mathrm dv/\mathrm dt$，每当电流过零，电压就处于极大值或极小值。在这些时刻，电感中没有能量。
:::

::: warning 阻尼小则振铃次数多 {#warn-rings}
包络按$e^{-\zeta\omega_0t}$衰减，一个周期为$2\pi/\omega_d$，所以$\zeta$较小时，振铃衰减到$1\%$之前经历的周期数约为$\dfrac{\ln100}{2\pi}\cdot\dfrac{\sqrt{1 - \zeta^2}}{\zeta} \approx \dfrac{0.73}{\zeta}$。$\zeta = 0.3$时为两个周期，$\zeta = 0.01$时超过七十个。即使你**无意**在电路中放入电感，它仍可能振铃：十厘米长的导线约有$100\,\mathrm{nH}$，它与晶体管的输入电容一起，构成电阻极小的$RLC$电路。
:::

在实验室里，问题往往反过来：在屏幕上看到了振铃，想知道电路的参数。

::: example 读取示波器波形 {#ex-scope}
某未知电路的阶跃响应最终稳定在$5\,\mathrm V$。它的前两个极大值相隔$50\,\mathrm{\mu s}$，分别为$9\,\mathrm V$和$6\,\mathrm V$。求$\omega_d$、$\alpha$、$\zeta$和$\omega_0$。
::: solution
相邻两个极大值相隔一个周期：$\omega_d = 2\pi/50\,\mathrm{\mu s} = 1.257\times10^5\,\mathrm{rad/s}$。衰减的是**与终值的偏差**，它先后为$4\,\mathrm V$和$1\,\mathrm V$。因此$e^{-\alpha T_d} = 1/4$，$\alpha = \ln4/(50\,\mathrm{\mu s}) = 2.77\times10^4\,\mathrm{s^{-1}}$。

于是$\omega_0 = \sqrt{\omega_d^2 + \alpha^2} = 1.287\times10^5\,\mathrm{rad/s}$，$\zeta = \alpha/\omega_0 = 0.215$。$\ln4$称为**对数衰减率**。如果再接入一个已知电容并重新测量，由频率的变化就能分别求出$L$和$C$。
:::
:::

## 临界阻尼与过阻尼

::: proposition 没有超调的阶跃响应 {#prop-crit}
设串联$RLC$电路原来处于零状态，在$t = 0$时加上$V_s$，则

$$
\zeta = 1:\quad v = V_s\left[1 - (1 + \omega_0t)\,e^{-\omega_0t}\right], \qquad
\zeta > 1:\quad v = V_s\left[1 - \frac{s_2e^{s_1t} - s_1e^{s_2t}}{s_2 - s_1}\right].
$$ {#eq-crit}

两种响应都不超过$V_s$。当$\omega_0$固定时，在所有$\zeta \ge 1$的响应中，临界阻尼的响应上升最快。
:::

::: proof
**临界阻尼**：$v = V_s + (A_1 + A_2t)e^{-\omega_0t}$，由$v(0) = 0$得$A_1 = -V_s$，由$\dot v(0) = A_2 - \omega_0A_1 = 0$得$A_2 = -\omega_0V_s$。

**过阻尼**：$A_1 + A_2 = -V_s$和$s_1A_1 + s_2A_2 = 0$的解为$A_1 = -V_ss_2/(s_2 - s_1)$，$A_2 = V_ss_1/(s_2 - s_1)$。

第一种情形的导数为$\dot v = V_s\omega_0^2\,te^{-\omega_0t} > 0$，第二种情形为$\dot v = V_s\dfrac{s_1s_2}{s_1 - s_2}\left(e^{s_1t} - e^{s_2t}\right) > 0$，其中$s_1$是较接近零的根。所以$v$单调上升到$V_s$，不可能超过它。为证明最后一个论断，固定$\omega_0$，把微分方程对$\zeta$求导。函数$u = \partial v/\partial\zeta$从零状态开始，并满足$\ddot u + 2\zeta\omega_0\dot u + \omega_0^2u = -2\omega_0\dot v$，其右边为负。$\zeta \ge 1$的电路对短脉冲的响应从不变号，所以对负的激励产生负的响应。于是$u < 0$：在每一时刻，阻尼越大，电压越低。当$t$很大时，从根就能看出原因：含$s_1$的项起主要作用，而$\abs{s_1} = \omega_0(\zeta - \sqrt{\zeta^2 - 1})$随$\zeta$增大而减小，所以拖尾变长。
:::

::: example 三种情形的比较 {#ex-compare}
仍取$L = 10\,\mathrm{mH}$，$C = 10\,\mathrm{\mu F}$，$V_s = 10\,\mathrm V$。(a) $R$为多少时达到临界阻尼？(b) 求$R = 120\,\Omega$时的响应。(c) 比较各种情形下，经过多长时间电压才一直保持在终值的$1\%$范围内。
::: solution
(a) $\zeta = 1$要求$R = 2\sqrt{L/C} = 2\times31.62 = 63.2\,\Omega$。

(b) $\alpha = 120/0.02 = 6000\,\mathrm{s^{-1}}$，$\sqrt{\alpha^2 - \omega_0^2} = \sqrt{3.6\times10^7 - 10^7} = 5099\,\mathrm{s^{-1}}$，故$s_1 = -901$，$s_2 = -11\,099\,\mathrm{s^{-1}}$。由[[#eq-crit]]，

$$
v(t) = 10 - 10.88\,e^{-901t} + 0.88\,e^{-11\,099t}\ \mathrm V.
$$

检验：$v(0) = 10 - 10.88 + 0.88 = 0$，$\dot v(0) = 10.88\times901 - 0.88\times11\,099 \approx 0$。快速项在$0.4\,\mathrm{ms}$后消失，此后电路如同时间常数为$1/901 = 1.11\,\mathrm{ms}$的一阶电路。这接近$RC = 1.2\,\mathrm{ms}$：电阻很大时，电感几乎不起作用。

(c) 数值计算给出：$R = 20\,\Omega$时为$4.5\,\mathrm{ms}$，临界阻尼时为$2.1\,\mathrm{ms}$，$120\,\Omega$时为$5.2\,\mathrm{ms}$。
:::
:::

那么临界阻尼是最好的吗？它是**没有超调**的最快响应。如果允许少量超调，轻微欠阻尼的电路还要更快：$\zeta = 0.83$时超调量低于$1\%$，进入$1\%$范围只需$1.3\,\mathrm{ms}$，而不是$2.1\,\mathrm{ms}$。控制工程师通常把$\zeta$取在$0.6$到$0.8$之间。

::: example 设计：限制超调量 {#ex-overshoot}
$L$和$C$不变，选择串联电阻，使超调量(a)约为$35\%$；(b)不超过$10\%$。
::: solution
由[[#eq-overshoot]]解出$\zeta$。记$\delta = \ln(1/\text{超调量})$，则$\pi\zeta/\sqrt{1 - \zeta^2} = \delta$，故

$$
\zeta = \frac{\delta}{\sqrt{\pi^2 + \delta^2}}, \qquad R = 2\zeta\sqrt{\frac LC}.
$$ {#eq-zetafromos}

(a) $\delta = \ln(1/0.35) = 1.050$，$\zeta = 0.317$，$R = 2\times0.317\times31.62 = 20.0\,\Omega$，这就是[[#ex-udamp]]中的电路。

(b) $\delta = \ln10 = 2.303$，$\zeta = 0.591$，$R = 37.4\,\Omega$。往上最接近的标准值$39\,\Omega$给出$\zeta = 0.617$，超调量为$8.5\%$。线圈自身的电阻也计入这$39\,\Omega$。几乎在每块数字电路板上，高速逻辑门的输出端都串联一个小电阻，起的就是这个作用。
:::
:::

## 并联电路

把$R$、$L$和$C$并联后接到电流源$I_s$上。KCL给出$\dfrac vR + i_L + C\,\dfrac{\mathrm dv}{\mathrm dt} = I_s$，其中$v = L\,\mathrm di_L/\mathrm dt$，故

$$
LC\,\frac{\mathrm d^2i_L}{\mathrm dt^2} + \frac LR\,\frac{\mathrm di_L}{\mathrm dt} + i_L = I_s.
$$ {#eq-parallelode}

它是[[#eq-seriesode]]的对偶，代换为$v \to i_L$、$R \to 1/R$和$L \leftrightarrow C$。

::: definition 并联RLC电路的参数 {#def-parallel}
对**并联**的$R$、$L$和$C$，

$$
\alpha = \frac{1}{2RC}, \qquad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad \zeta = \frac{1}{2R}\sqrt{\frac LC}.
$$ {#eq-parallelparams}

把$C$两端的电压换成$L$中的电流，把回路电流换成公共电压，为串联电路推导的每个公式就都成立。
:::

自然频率相同，但电阻的作用正好相反。在**串联**电路中，公共电流必须流过$R$，所以$R$**大**则阻尼强。在**并联**电路中，小电阻从公共电压取用很大的电流，所以$R$**小**则阻尼强。没有损耗的情形，在串联电路中是$R = 0$，在并联电路中则是$R = \infty$。

::: example 并联电路 {#ex-parallel}
$R = 20\,\Omega$、$L = 10\,\mathrm{mH}$和$C = 10\,\mathrm{\mu F}$并联，电流源从$t = 0$起提供$0.5\,\mathrm A$。判断响应的类型，求电感电流的超调量，以及达到临界阻尼所需的电阻。
::: solution
$\alpha = 1/(2\times20\times10^{-5}) = 2500\,\mathrm{s^{-1}}$，$\omega_0 = 3162\,\mathrm{rad/s}$，故$\zeta = 0.791$：欠阻尼，$\omega_d = \sqrt{10^7 - 6.25\times10^6} = 1936\,\mathrm{rad/s}$。

超调量为$e^{-\pi\times2500/1936} = 1.7\%$。电感电流上升到约$0.509\,\mathrm A$，最后稳定在$0.5\,\mathrm A$；这时电感对直流相当于短路，承担电源的全部电流，$v = 0$。

临界阻尼要求$R = \tfrac12\sqrt{L/C} = 15.8\,\Omega$。同样三个元件串联时，$\zeta = 0.316$。使用$\alpha$的公式之前，一定要先弄清电路的连接方式。
:::
:::

::: quiz
把某**并联**$RLC$电路的电阻加倍。振铃会怎样变化？
- [x] 持续更久，因为$\alpha$减半
- [ ] 消失得更快，因为电阻越大阻尼越强
- [ ] 频率$\omega_0$减半
- [ ] 没有变化
::: solution
$\alpha = 1/(2RC)$减半，所以包络的衰减速度减半。电压一定时，并联电阻越大，取用的电流越小，带走的能量也越少。$\omega_0$与$R$无关。第二个答案对串联电路才正确。
:::
:::

## 阻尼、品质因数与能量

无线电工程师不用阻尼比，而用**品质因数**：

$$
Q = \frac{\omega_0}{2\alpha} = \frac{1}{2\zeta}.
$$ {#eq-q}

在串联电路中，$Q = \frac1R\sqrt{L/C}$，即特性阻抗除以电阻；在并联电路中正好倒过来，$Q = R\sqrt{C/L}$。临界阻尼对应$Q = \tfrac12$。$Q$有能量上的意义：阻尼很小时，能量按$e^{-2\alpha t}$下降，所以振荡每经过一弧度，损失的能量占$2\alpha/\omega_0 = 1/Q$。石英晶体的$Q$为$10^5$，振铃持续很久；优质的线圈和电容约能达到$100$。$Q$怎样决定滤波器的选择性，见[[circuits-2/frequency-response]]。

这些方程与有摩擦的弹簧振子的方程相同。电感对应质量，电阻对应摩擦，$1/C$对应弹簧的劲度系数，电荷对应位移，电流对应速度。这种类比是完全的，模拟计算机曾利用它以电路来设计汽车的悬架。

::: widget oscillator
m: 1
c: 2
k: 10
F: 0
x0: 1
v0: 0
caption: 例题的力学对应物。时间以毫秒为单位时，电容电压与终值的偏差服从$\ddot y + 2\dot y + 10y = 0$，这正是质量$m = 1$、摩擦系数$c = 2$、劲度系数$k = 10$的振子的方程。把$c$增大到$2\sqrt{10} = 6.32$（对应$63.2\,\Omega$），运动恰好不再振荡。
:::

## 任意二阶电路的求解

::: algorithm 求解步骤 {#alg-second}
1. **开关动作之前**：求$v_C(0^-)$和$i_L(0^-)$。两者都是连续的。
2. **终值**：在新电路中令电容开路、电感短路，求终值。
3. **参数**：把独立源置零。如果电路化为串联或并联$RLC$电路，就用[[#eq-seriesparams]]或[[#eq-parallelparams]]；否则由KCL和KVL推导微分方程。
4. **阻尼情形**：比较$\alpha$与$\omega_0$，写出[[#prop-damp]]中的通解，再加上终值。
5. **常数**：利用$0^+$时的值**和导数**。导数由$\mathrm dv_C/\mathrm dt = i_C/C$或$\mathrm di_L/\mathrm dt = v_L/L$得出，其中$i_C(0^+)$和$v_L(0^+)$由$t = 0^+$时的电路求出。
6. **检验**初始值、终值和阻尼情形。
:::

::: example 经线圈放电 {#ex-natural}
[[#ex-udamp]]中的电容已充电到$10\,\mathrm V$。$t = 0$时电源换成短路。求$v(t)$和$i(t)$，以及电流的最大值。
::: solution
初始值：$v(0) = 10\,\mathrm V$，$i(0) = 0$，故$\dot v(0) = 0$。终值为$0$。参数不变：$\alpha = 1000$，$\omega_d = 3000$。由$v = e^{-\alpha t}(B_1\cos\omega_dt + B_2\sin\omega_dt)$得$B_1 = 10$，再由$-\alpha B_1 + \omega_dB_2 = 0$得$B_2 = 10/3$。故

$$
v(t) = 10\,e^{-1000t}\left(\cos3000t + \tfrac13\sin3000t\right)\,\mathrm V, \qquad i(t) = -0.333\,e^{-1000t}\sin3000t\ \mathrm A.
$$

电压等于$10\,\mathrm V$减去阶跃响应，符合叠加定理。电流的导数为零时电流最大，即$\tan\omega_dt = \omega_d/\alpha = 3$，$t = 0.416\,\mathrm{ms}$，这时电流的大小为$0.209\,\mathrm A$。[[#ex-lc]]中按无损估计的值为$0.316\,\mathrm A$。若是含同样电容和$20\,\Omega$的一阶电路，电流会立即跃变到$0.5\,\mathrm A$，而线圈不允许这样。
:::
:::

::: application 电力电子中的振铃 {#app-snubber}
开关变换器中的晶体管关断时，布线杂散电感（例如$50\,\mathrm{nH}$）中的电流流入晶体管的电容（例如$200\,\mathrm{pF}$）。这是一个$LC$电路，$\omega_0 = 3.2\times10^8\,\mathrm{rad/s}$，约合$50\,\mathrm{MHz}$，特性阻抗为$16\,\Omega$。电压振铃远高于电源电压，使晶体管承受应力，而且振铃会辐射出去，成为无线电干扰。解决办法是**缓冲电路**：把阻值约等于特性阻抗的电阻与一个小电容串联，跨接在晶体管两端。它是[[#eq-zetafromos]]的一个应用，几乎每台电源中都有。
:::

## 后续内容

两个储能元件带来了振荡。有三个或更多储能元件时，并没有本质上的新现象：响应仍是若干指数函数与衰减振荡之和，只是特征方程必须用数值方法求解，[[circuits-1/circuit-simulation]]将说明计算机怎样直接在时域中求解。如果电源本身以接近$\omega_0$的频率振荡，响应就会变得非常大：这就是**谐振**，将在[[circuits-2/frequency-response]]中研究。特征根将作为**极点**出现在[[circuits-2/laplace-circuit-analysis]]中，阻尼比则是[[control-systems]]的核心设计参数。

::: history
1842年，亨利（Joseph Henry）根据莱顿瓶放电使钢针磁化的不规则方式，断定放电是来回振荡的。汤姆孙（William Thomson），即后来的开尔文勋爵，于1853年在论文《论瞬变电流》（On transient electric currents）中给出了理论，并指出区分振荡放电与非振荡放电的条件。几年后，费德森（Berend Feddersen）用旋转镜拍摄火花的光，看到了一次次分开的闪光。从1886年起，赫兹（Heinrich Hertz）利用振荡电路中的火花，产生了麦克斯韦所预言的电磁波；洛奇（Oliver Lodge）等人则把发射机与接收机调谐到同一个$\omega_0$。无线电技术就建立在这个方程之上。
:::

::: summary
- 两个独立储能元件给出$\ddot x + 2\alpha\dot x + \omega_0^2x = \omega_0^2x(\infty)$，其中$\omega_0 = 1/\sqrt{LC}$。
- 串联电路：$\alpha = R/(2L)$。并联电路：$\alpha = 1/(2RC)$。串联时大电阻阻尼强，并联时小电阻阻尼强。
- 阻尼比$\zeta = \alpha/\omega_0$决定响应的类型：$\zeta > 1$为两个衰减指数，$\zeta = 1$为临界阻尼，$\zeta < 1$为衰减振荡，$\omega_d = \omega_0\sqrt{1 - \zeta^2}$。
- 需要两个初始条件$x(0^+)$和$\dot x(0^+)$，它们由连续的量$v_C$和$i_L$得出。
- 阶跃响应的超调量为$e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$，出现在$t_p = \pi/\omega_d$。它只取决于$\zeta$。
- 临界阻尼是没有超调的最快响应。如果可以接受少量超调，$\zeta \approx 0.6$–$0.8$往往更快。
- $Q = 1/(2\zeta)$衡量电路振铃持续多久。$\sqrt{L/C}$是衡量电阻大小的尺度。
:::

## 习题

::: exercise 阻尼比 {level=1 check="10*sqrt(1e-3)"}
某串联$RLC$电路$R = 20\,\Omega$，$L = 10\,\mathrm{mH}$，$C = 10\,\mathrm{\mu F}$。它的阻尼比是多少？属于哪种阻尼情形？
::: solution
$\zeta = \frac R2\sqrt{C/L} = 10\times\sqrt{10^{-3}} = 0.316 < 1$：欠阻尼。
:::
:::

::: exercise 自然频率 {level=1 check="1/sqrt(1e-7)"}
求$L = 10\,\mathrm{mH}$、$C = 10\,\mathrm{\mu F}$时的$\omega_0$，以弧度每秒为单位。要使它加倍，$C$应改变多少倍？
::: solution
$\omega_0 = 1/\sqrt{10^{-7}} = 3162\,\mathrm{rad/s}$。由于有平方根，$C$必须减小到四分之一。
:::
:::

::: exercise 临界电阻 {level=1 check="2*sqrt(1000)"}
$L = 10\,\mathrm{mH}$、$C = 10\,\mathrm{\mu F}$的电路，串联电阻为多少欧姆时处于临界阻尼？
::: solution
$R = 2\sqrt{L/C} = 2\sqrt{1000} = 63.2\,\Omega$。
:::
:::

::: exercise 第一个峰值的时刻 {level=2 check="pi/3000"}
在[[#ex-udamp]]中，电容电压在何时达到最大值（以秒为单位）？它何时第一次越过终值$10\,\mathrm V$？
::: solution
$t_p = \pi/\omega_d = \pi/3000 = 1.05\times10^{-3}\,\mathrm s$。当$\cos3000t + \tfrac13\sin3000t = 0$，即$\tan3000t = -3$时，它越过$10\,\mathrm V$，故$3000t = \pi - 1.249 = 1.893$，$t = 0.631\,\mathrm{ms}$。
:::
:::

::: exercise 过阻尼电路的根 {level=2}
$R = 120\,\Omega$、$L = 10\,\mathrm{mH}$和$C = 10\,\mathrm{\mu F}$串联，求固有频率。验证它们的乘积为$\omega_0^2$，和为$-2\alpha$。为什么总是如此？
::: solution
$s_1 = -6000 + 5099 = -901\,\mathrm{s^{-1}}$，$s_2 = -11\,099\,\mathrm{s^{-1}}$。乘积为$(901.0)(11\,099) = 1.00\times10^7 = \omega_0^2$，和为$-12\,000 = -2\alpha$。特征多项式为$(s - s_1)(s - s_2) = s^2 - (s_1 + s_2)s + s_1s_2$，比较系数就得到这两个结论。任何一对根都可以这样快速检验。
:::
:::

::: exercise 并联电路 {level=2 check="0.25"}
$R = 40\,\Omega$、$L = 10\,\mathrm{mH}$和$C = 25\,\mathrm{\mu F}$并联。求$\omega_0$、$\alpha$和$\omega_d$。请输入阻尼比。
::: solution
$\omega_0 = 1/\sqrt{2.5\times10^{-7}} = 2000\,\mathrm{rad/s}$，$\alpha = 1/(2\times40\times25\times10^{-6}) = 500\,\mathrm{s^{-1}}$，$\omega_d = \sqrt{2000^2 - 500^2} = 1936\,\mathrm{rad/s}$。$\zeta = 500/2000 = 0.25$。
:::
:::

::: exercise 由超调量求阻尼 {level=2 check="ln(5)/sqrt(pi^2+ln(5)^2)"}
某阶跃响应的超调量为$20\%$。阻尼比是多少？$Q$是多少？
::: solution
$\delta = \ln5 = 1.609$，$\zeta = 1.609/\sqrt{9.870 + 2.590} = 0.456$。$Q = 1/(2\zeta) = 1.10$。
:::
:::

::: exercise 第一个峰值处的能量 {level=2 check="0"}
在[[#ex-udamp]]中，求$t = t_p$时电感和电容中的能量，并把后者与其终值比较。请输入电感中的能量，以焦耳为单位。
::: solution
$v$达到最大值时，电流为$C\dot v = 0$，所以电感能量为$0$。电容能量为$\tfrac12(10^{-5})(13.51)^2 = 0.912\,\mathrm{mJ}$，而最终为$0.5\,\mathrm{mJ}$。多余的能量经线圈流回，一部分进入电源，一部分进入电阻。
:::
:::

::: exercise 开关动作后的初始条件 {level=3 check="5000"}
$R = 30\,\Omega$、$L = 20\,\mathrm{mH}$、$C = 50\,\mathrm{\mu F}$的串联电路，电流为$i(0) = 0.25\,\mathrm A$，电容电压为$v(0) = 4\,\mathrm V$，在$t = 0$时回路中的电源变为$V_s = 12\,\mathrm V$。求$t = 0^+$时的$\mathrm dv/\mathrm dt$（以伏每秒为单位）和$\mathrm di/\mathrm dt$。电路是欠阻尼的吗？
::: hint
串联电路中$i_C = i$。由KVL求电感电压。
:::
::: solution
$\mathrm dv/\mathrm dt = i/C = 0.25/(50\times10^{-6}) = 5000\,\mathrm{V/s}$。$0^+$时的KVL：$v_L = 12 - 30\times0.25 - 4 = 0.5\,\mathrm V$，故$\mathrm di/\mathrm dt = 0.5/0.020 = 25\,\mathrm{A/s}$。

$\alpha = 30/0.04 = 750\,\mathrm{s^{-1}}$，$\omega_0 = 1/\sqrt{10^{-6}} = 1000\,\mathrm{rad/s}$，故$\zeta = 0.75$，电路是欠阻尼的。
:::
:::

::: exercise 为什么两节RC电路不会振铃 {level=3 check="(3+sqrt(5))/2"}
电压源经$R$向第一个电容$C$供电，再从那里经另一个$R$向第二个电容$C$供电。(a) 用$\tau = RC$推导特征方程。(b) 证明两个根都是实数。(c) 从能量的角度解释，为什么由电阻和电容组成的电路自身永远不会振铃。请输入较快的衰减率与$1/\tau$之比。
::: hint
令电源为零，在两个电容处列KCL，并代入$v_1 = A e^{st}$，$v_2 = B e^{st}$。
:::
::: solution
(a) 电源为零时：$\tau\dot v_1 = -v_1 - (v_1 - v_2) = -2v_1 + v_2$，$\tau\dot v_2 = v_1 - v_2$。代入指数函数，得$(s\tau + 2)A = B$，$(s\tau + 1)B = A$，故$(s\tau + 2)(s\tau + 1) = 1$，即

$$
(s\tau)^2 + 3(s\tau) + 1 = 0.
$$

(b) $s\tau = \dfrac{-3 \pm \sqrt5}{2} = -0.382$和$-2.618$，都是负实数。所求的比值为$2.618$。（阻尼比为$\zeta = 1.5$。）

(c) 振铃要求能量在两种形式之间来回传递，就像势能与动能那样。电容只能通过电阻把电荷由高电压传到低电压，电压相等时流动就停止。没有什么能使它越过这一点，那需要电感的惯性，或者有源元件。
:::
:::

::: exercise 作为极限的临界阻尼 {level=3}
证明当$\zeta \to 1$时，[[#eq-crit]]中的过阻尼阶跃响应变为临界阻尼的阶跃响应。
::: hint
写出$s_{1,2} = -\alpha \pm \varepsilon$，令$\varepsilon \to 0$。
:::
::: solution
由$s_1 = -\alpha + \varepsilon$，$s_2 = -\alpha - \varepsilon$，得$s_2 - s_1 = -2\varepsilon$，且

$$
\frac{s_2e^{s_1t} - s_1e^{s_2t}}{s_2 - s_1} = e^{-\alpha t}\,\frac{(\alpha + \varepsilon)e^{\varepsilon t} - (\alpha - \varepsilon)e^{-\varepsilon t}}{2\varepsilon} = e^{-\alpha t}\left[\alpha\,\frac{e^{\varepsilon t} - e^{-\varepsilon t}}{2\varepsilon} + \frac{e^{\varepsilon t} + e^{-\varepsilon t}}{2}\right].
$$

当$\varepsilon \to 0$时，第一个分式趋于$t$，第二个趋于$1$，所以整个式子趋于$(1 + \alpha t)e^{-\alpha t}$，其中$\alpha = \omega_0$，与[[#eq-crit]]一致。在[[#prop-damp]]的证明中，临界阻尼的因子$t$看上去像是一个技巧，在这里却自然出现：它是两个几乎相等的指数函数之差，除以二者之间的微小间隔。
:::
:::

::: exercise 缓冲电阻的设计 {level=3 check="sqrt(250)"}
杂散电感$L = 50\,\mathrm{nH}$中的电流流入电容$C = 200\,\mathrm{pF}$。(a) 求振铃频率（以赫兹为单位）和特性阻抗。(b) 把电阻$R$与电容**并联**。$R$为多少时$\zeta = 0.5$？(c) 实际中为什么还要给电阻串联一个几倍于$200\,\mathrm{pF}$的电容？请输入$R$，以欧姆为单位。
::: solution
(a) $\omega_0 = 1/\sqrt{10^{-17}} = 3.16\times10^8\,\mathrm{rad/s}$，$f_0 = 50.3\,\mathrm{MHz}$。$\sqrt{L/C} = \sqrt{250} = 15.8\,\Omega$。

(b) 电源置零后，这是并联电路，$\zeta = \frac{1}{2R}\sqrt{L/C}$，所以$\zeta = \tfrac12$要求$R = \sqrt{L/C} = 15.8\,\Omega$。

(c) 如果只用电阻，每当晶体管关断，它就承受全部电源电压，耗散很大的功率：$100\,\mathrm V$时超过$600\,\mathrm W$。串联的电容隔断直流，使电阻只在快速暂态期间起作用。这个电容必须明显大于$C$，这样它在振铃频率下才近似为短路。
:::
:::
