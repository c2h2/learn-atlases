相量法已经带我们走了很远，但它只回答一类问题：正弦量接通很久之后电路在做什么？对于开关动作的瞬间、变压器合闸时的电流冲击、受到阶跃激励的滤波器的振铃，或者初始储能不为零的电路，它都一言不发。在[[circuits-1/first-order-circuits]]与[[circuits-1/second-order-circuits]]中，这些问题是通过逐个情形列写并求解微分方程、再由初始条件确定常数来回答的。这样做可行，但超过二阶就变得繁琐。

**拉普拉斯变换**把整个问题——暂态与稳态、任意形状的输入以及初始条件——统统化为代数。每个元件都有一个**$s$域**模型，其初始储能表现为一个附加的电源；然后用与[[circuits-2/ac-analysis]]中完全相同的节点法与网孔法求解电路，只是以$s$代替$j\omega$；最后用部分分式把答案变回时域。同样的计算还揭示出电路的**极点**与**零点**，它们决定电路的自然响应是否衰减、衰减多快以及是否振荡。它还表明，相量不过是在虚轴$s = j\omega$上取值的拉普拉斯变换，这正是通向[[signals-systems]]与[[control-systems]]的桥梁。

## 拉普拉斯变换

::: definition 拉普拉斯变换 {#def-laplace}
定义在$t \ge 0$上的函数$f(t)$的（单边）**拉普拉斯变换**为

$$
F(s) = \mathcal L\{f(t)\} = \int_{0^-}^{\infty} f(t)\,e^{-st}\,\mathrm dt,
$$ {#eq-laplace}

其中$s = \sigma + j\omega$称为**复频率**。对电路分析中遇到的每一个信号（增长不快于指数函数的信号），当$\mathrm{Re}(s)$大于某个$\sigma_0$时积分收敛。下限$0^-$恰在$t = 0$之前，它把原点处的任何冲激包括在内，并使初始条件成为开关动作**之前**瞬间所成立的条件。
:::

由于电路信号在$t = 0$之前为零或与问题无关，$f(t)$理解为$f(t)u(t)$，其中$u(t)$为单位阶跃。一个函数与其变换构成一个**变换对**，实践中我们查一张简短的表，而不是计算积分。表中每一项都可以由[[#eq-laplace]]用一两行推出；例如当$\mathrm{Re}(s) > -a$时，$\mathcal L\{e^{-at}\} = \int_0^\infty e^{-(s+a)t}\,\mathrm dt = 1/(s + a)$。

| $f(t)$, $t \ge 0$ | $F(s)$ |
|---|---|
| $\delta(t)$ | $1$ |
| $u(t)$ | $1/s$ |
| $t$ | $1/s^2$ |
| $e^{-at}$ | $1/(s + a)$ |
| $t\,e^{-at}$ | $1/(s + a)^2$ |
| $\cos\omega t$ | $s/(s^2 + \omega^2)$ |
| $\sin\omega t$ | $\omega/(s^2 + \omega^2)$ |
| $e^{-at}\cos\omega t$ | $(s + a)/((s + a)^2 + \omega^2)$ |
| $e^{-at}\sin\omega t$ | $\omega/((s + a)^2 + \omega^2)$ |

对电路最重要的性质是**线性**（$\mathcal L\{af + bg\} = aF + bG$）、由[[#eq-laplace]]分部积分得到的**微分**法则

$$
\mathcal L\left\{\frac{\mathrm df}{\mathrm dt}\right\} = sF(s) - f(0^-),
$$ {#eq-diff}

以及**积分**法则$\mathcal L\{\int_{0^-}^t f(\tau)\,\mathrm d\tau\} = F(s)/s$。求导变成乘以$s$，而初始值自动随之出现：变换正是这样把初始条件纳入代数之中的。关于变换背后的数学，包括反演积分与收敛性，见[[signals-systems]]。

## s域中的电路元件

用[[#eq-diff]]对每个元件定律作变换。

::: theorem R、L、C的s域模型 {#thm-s-models}
设$V(s)$与$I(s)$为元件电压与电流的变换（关联参考方向）：

- **电阻：** $V(s) = R\,I(s)$。
- 初始电流为$i_L(0^-) = I_0$的**电感**：
  $$
  V(s) = sL\,I(s) - L I_0 \qquad\text{或}\qquad I(s) = \frac{V(s)}{sL} + \frac{I_0}{s},
  $$
  即阻抗$sL$串联一个电压源$LI_0$（其$+$端位于参考电流流出电感的一端），或$sL$并联一个电流源$I_0/s$（方向与$I_0$相同）。
- 初始电压为$v_C(0^-) = V_0$的**电容**：
  $$
  V(s) = \frac{I(s)}{sC} + \frac{V_0}{s} \qquad\text{或}\qquad I(s) = sC\,V(s) - CV_0,
  $$
  即阻抗$1/(sC)$串联一个电压源$V_0/s$（极性与$V_0$相同），或$1/(sC)$并联一个电流源$CV_0$（方向与参考电流相反，即使电容经外电路放电的方向）。

基尔霍夫定律对变换后的电压与电流成立，每个元件在零初始条件下的**阻抗**$Z(s) = V(s)/I(s)$为$R$、$sL$或$1/(sC)$。
:::

::: proof
由线性，对$v = Ri$作变换得$V = RI$。对电感，$v = L\,\mathrm di/\mathrm dt$由[[#eq-diff]]变换为$V = L(sI - I_0)$，即第一种形式；除以$sL$并整理得第二种形式。对电容，$i = C\,\mathrm dv/\mathrm dt$变换为$I = C(sV - V_0)$，即第二种形式；除以$sC$得第一种形式。基尔霍夫定律是时间函数之和等于零，而变换是线性的，所以变换后的和也为零。
:::

每个模型的两种形式互为电源等效变换（[[circuits-1/network-theorems]]）：$LI_0$串联$sL$，等效于$LI_0/(sL) = I_0/s$并联$sL$。网孔分析用串联形式，节点分析用并联形式。

::: warning 初始条件电源是有方向的
拉普拉斯分析中大多数符号错误都出在初始条件电源上。对串联形式的电感，电源$LI_0$应这样放置：使它在一个闭合的外部回路中**沿$I_0$的方向驱动电流**；对电容，电源$V_0/s$的极性与$V_0$相同。在写方程之前，先画出标明每个电源与每个参考方向的$s$域电路，并在$t = 0^+$检验结果：除非施加冲激，电感电流与电容电压不得跃变。
:::

::: example 有初始电荷的RC电路 {#ex-rc}
充电到$V_0 = 2\,\mathrm{V}$的电容$C = 100\,\mathrm{\mu F}$在$t = 0$时经$R = 1\,\mathrm{k\Omega}$接到一个$10\,\mathrm{V}$直流电源上。求$t \ge 0$时的$v_C(t)$。
::: solution
在$s$域中，电源为$10/s$，电阻为$R$，电容为$1/(sC)$串联$V_0/s = 2/s$。网孔电流为

$$
I(s) = \frac{10/s - 2/s}{R + 1/(sC)} = \frac{8}{s}\cdot\frac{sC}{sRC + 1} = \frac{8/R}{s + 1/RC}.
$$

由$RC = 0.1\,\mathrm s$，$I(s) = 8\times10^{-3}/(s + 10)$，$i(t) = 8e^{-10t}\,\mathrm{mA}$。电容电压为

$$
V_C(s) = \frac{I(s)}{sC} + \frac{2}{s} = \frac{80}{s(s + 10)} + \frac{2}{s} = \frac{8}{s} - \frac{8}{s + 10} + \frac{2}{s},
$$

故$v_C(t) = 10 - 8e^{-10t}\,\mathrm{V}$。它从$2\,\mathrm{V}$开始，终止于$10\,\mathrm{V}$，时间常数为$0.1\,\mathrm s$：这正是[[circuits-1/first-order-circuits]]的结果，而无需求解微分方程或拟定常数。
:::
:::

## 用部分分式求反变换

$RLC$电路的每个$s$域响应都是一个**有理函数**$F(s) = N(s)/D(s)$。若$N$的次数低于$D$的次数（否则先作除法；商给出冲激），就把$D$因式分解并展开。

::: algorithm 部分分式反变换 {#alg-pfe}
1. 求$D(s)$的根$p_k$：即$F$的**极点**。
2. **单极点。** 对每个单极点，系数（**留数**）为$K_k = \bigl[(s - p_k)F(s)\bigr]_{s = p_k}$，项$K_k/(s - p_k)$的反变换为$K_ke^{p_kt}$。
3. **复数极点对**$p = -\alpha \pm j\beta$。求$-\alpha + j\beta$处的留数$K = \abs{K}\angle\theta$；共轭极点处的留数为$K^*$，这一对的反变换为$2\abs{K}e^{-\alpha t}\cos(\beta t + \theta)$。
4. $p$处$r$阶的**重极点**：各项为$K_1/(s - p) + \cdots + K_r/(s - p)^r$，其中$K_r = [(s - p)^rF]_{s=p}$，其余系数由$(s - p)^rF$的导数求出（或比较系数）；$1/(s - p)^m$的反变换为$t^{m-1}e^{pt}/(m-1)!$。
5. 把各项相加并乘以$u(t)$。
:::

::: example 过阻尼放电 {#ex-overdamped}
充电到$5\,\mathrm{V}$的$2\,\mathrm{\mu F}$电容在$t = 0$时经一个$0.1\,\mathrm H$的串联电感（初始无电流）与一个$600\,\Omega$电阻放电。求电流。
::: solution
设$I(s)$为从电容正极板流出、经电感与电阻的电流。在[[#thm-s-models]]的串联形式中，电容为$1/(sC)$串联$5/s$；沿回路绕行，这个电源驱动该电流，故

$$
I(s) = \frac{5/s}{R + sL + 1/(sC)} = \frac{5/L}{s^2 + (R/L)s + 1/(LC)} = \frac{50}{s^2 + 6000s + 5\times10^6} = \frac{50}{(s + 1000)(s + 5000)}.
$$

由[[#alg-pfe]]，$K_1 = 50/(-1000 + 5000) = 0.0125$，$K_2 = 50/(-5000 + 1000) = -0.0125$，故

$$
i(t) = 12.5\bigl(e^{-1000t} - e^{-5000t}\bigr)\,\mathrm{mA}.
$$

电流从零开始（电感不允许跃变），先上升，再以较慢的时间常数$1\,\mathrm{ms}$衰减。阻尼比为$\zeta = 3000/\sqrt{5\times10^6} = 1.34$：过阻尼，两个实极点。
:::
:::

::: example 欠阻尼阶跃响应 {#ex-underdamped}
[[circuits-1/second-order-circuits]]中的串联$RLC$电路有$R = 20\,\Omega$、$L = 10\,\mathrm{mH}$、$C = 10\,\mathrm{\mu F}$，初始条件为零，输入为$10\,\mathrm V$阶跃。用拉普拉斯方法求$v_C(t)$。
::: solution
电容电压是[[circuits-2/filters#prop-rlc-filters]]中的低通输出，输入为$10/s$：

$$
V_C(s) = \frac{10}{s}\cdot\frac{1/(LC)}{s^2 + (R/L)s + 1/(LC)} = \frac{10^8}{s\,(s^2 + 2000s + 10^7)}.
$$

极点为$s = 0$与$s = -1000 \pm j3000$。$0$处的留数为$10^8/10^7 = 10$。在$p = -1000 + j3000$处，$K = 10^8/[p\,(p - p^*)] = 10^8/[(-1000 + j3000)(j6000)]$。这里$(-1000 + j3000)(j6000) = -1.8\times10^7 - j6\times10^6$，故$K = 10^8/(1.897\times10^7\angle -161.57^\circ) = 5.270\angle 161.57^\circ$。由[[#alg-pfe]]的第3步，

$$
v_C(t) = 10 + 10.54\,e^{-1000t}\cos(3000t + 161.57^\circ)\,\mathrm{V}.
$$

展开余弦，$10.54\cos(3000t + 161.57^\circ) = -10\cos3000t - 3.333\sin3000t$，故$v_C = 10[1 - e^{-1000t}(\cos3000t + \tfrac13\sin3000t)]$，与时域那一课的结果完全相同，在$t = \pi/3000$处有$35\,\%$的过冲。
:::
:::

## 传递函数、极点与稳定性

所有初始条件为零时，输出的变换与输入的变换之比称为**传递函数**$H(s) = Y(s)/X(s)$。它就是我们在[[circuits-2/frequency-response]]中写出的那个多项式之比，只是现在$s$可以自由地取任何复数值。

::: definition 极点、零点与冲激响应 {#def-poles}
$H(s)$的**零点**是其分子的根，**极点**是其分母的根。**冲激响应**$h(t) = \mathcal L^{-1}\{H(s)\}$是输入为$\delta(t)$时的输出（因为$\mathcal L\{\delta\} = 1$）。若每个有界输入都产生有界输出，则称电路是**（有界输入有界输出）稳定**的；对有理函数$H(s)$，这恰好在每个极点的实部都为负时成立。
:::

部分分式展开说明了为什么极点控制一切。每个极点$p$都在$h(t)$中、也在对任何输入的响应中贡献一项$Ke^{pt}$。左半平面中的极点$p = -\alpha + j\beta$给出一个以速率$\alpha$衰减、频率为$\beta$的振荡；实极点给出纯指数；虚轴上的极点给出无阻尼振荡（在$s = 0$处则为常数）；右半平面中的极点给出增长的响应。每个回路中都有电阻的无源$RLC$电路，其全部极点都在左半平面。带正反馈的有源电路可以把极点放在任何位置，振荡器就是这样做成的，放大器也是这样变得不稳定的。

::: widget plot
f: exp(a*x)*cos(b*x); exp(a*x); -exp(a*x)
x: 0, 10
y: -3, 3
sliders: a=-0.3:-2:0.3:0.01; b=3:0:10:0.1
labels: e^{\sigma t}\cos\beta t; \text{包络}; \text{包络}
caption: 位于$s = \sigma \pm j\beta$的一对极点对应的自然响应项，$\sigma$由滑块$a$设定，$\beta$由$b$设定。把$a$移向$0$：衰减变慢，在$a = 0$（极点在虚轴上）时振荡永不消失。使$a$为正，响应无界增长：右半平面的极点意味着不稳定。令$b = 0$得到实极点，即纯指数。
:::

::: quiz
某电路的传递函数为$H(s) = \dfrac{10(s + 3)}{(s + 2)(s^2 + 2s + 26)}$。下列哪一项描述了它的自然响应？
- [ ] 一个$5\,\mathrm{rad/s}$的增长振荡
- [x] 一个衰减指数$e^{-2t}$加上一个衰减振荡$e^{-t}\cos(5t + \theta)$
- [ ] 一个衰减指数$e^{-3t}$加上一个$26\,\mathrm{rad/s}$的振荡
- [ ] 一个$\sqrt{26}\,\mathrm{rad/s}$的无阻尼振荡
::: solution
极点为$-2$以及$s^2 + 2s + 26$的根，即$-1 \pm j5$。它们都在左半平面，所以电路稳定。实极点给出$e^{-2t}$，复数极点对给出$e^{-t}\cos(5t + \theta)$。$-3$处的零点影响各项的振幅，而不影响其形式。
:::
:::

### 相量作为特例

::: theorem 由传递函数求正弦稳态 {#thm-ss}
若传递函数为$H(s)$的电路是稳定的，且在$t = 0$时施加输入$x(t) = X_m\cos(\omega t + \phi)$，则其输出为

$$
y(t) = y_{\text{tr}}(t) + \abs{H(j\omega)}\,X_m\cos\bigl(\omega t + \phi + \angle H(j\omega)\bigr),
$$

其中**暂态**$y_{\text{tr}}(t)$由与$H$的极点对应的项组成，并衰减到零。稳态部分恰好就是相量结果[[circuits-2/frequency-response#eq-ss-response]]，其中$H(j\omega)$是在虚轴上取值的传递函数。
:::

::: proof
把输入写成$\mathrm{Re}[\mathbf X e^{j\omega t}]$，$\mathbf X = X_m e^{j\phi}$，并对复输入$\mathbf Xe^{j\omega t}$作变换：$Y_c(s) = H(s)\,\mathbf X/(s - j\omega)$。在其部分分式展开中，$j\omega$处极点的留数为$H(j\omega)\mathbf X$，给出项$H(j\omega)\mathbf Xe^{j\omega t}$；其余各项来自$H$的极点，含有$\mathrm{Re}(p_k) < 0$的$e^{p_kt}$，因而衰减。由于电路系数为实数，对实输入的响应就是对复输入的响应的实部，即$\mathrm{Re}[H(j\omega)\mathbf Xe^{j\omega t}] = \abs{H(j\omega)}X_m\cos(\omega t + \phi + \angle H(j\omega))$，再加上各衰减项的实部。
:::

::: example 接通正弦量 {#ex-complete}
在$t = 0$时，把电压$10\cos(1000t)\,\mathrm{V}$加到一个$RC = 1\,\mathrm{ms}$、电容未充电的$RC$低通电路上。求完全输出，并指出暂态部分与稳态部分。
::: solution
$H(s) = 1/(1 + sRC) = 1000/(s + 1000)$，$X(s) = 10s/(s^2 + 10^6)$，故

$$
V_o(s) = \frac{10^4\,s}{(s + 1000)(s^2 + 10^6)}.
$$

$s = -1000$处的留数为$10^4(-1000)/(10^6 + 10^6) = -5$，给出暂态$-5e^{-1000t}\,\mathrm V$。由[[#thm-ss]]，稳态为$\abs{H(j1000)}\times10\cos(1000t + \angle H(j1000))$，其中$H(j1000) = 1/(1 + j) = 0.7071\angle -45^\circ$：

$$
v_o(t) = -5e^{-1000t} + 7.071\cos(1000t - 45^\circ)\,\mathrm V.
$$

在$t = 0$处：$-5 + 7.071\cos45^\circ = -5 + 5 = 0$，正如未充电电容所要求的。暂态恰好是把初始状态与稳态正弦量衔接起来所需要的，经过五个时间常数即$5\,\mathrm{ms}$后已消失（$< 1\,\%$）。
:::
:::

::: widget plot
f: -5*exp(-x) + 7.071*cos(x - pi/4); 7.071*cos(x - pi/4); -5*exp(-x)
x: 0, 12
y: -8, 8
labels: v_o(t); \text{稳态}; \text{暂态}
caption: 例题的完全响应（时间以毫秒计，所以$\omega = 1\,\mathrm{rad/ms}$）。输出从$0$开始，起初既不单独跟随稳态正弦量，也不单独跟随暂态，几毫秒后随着暂态项衰减而汇入稳态。在$t = 0$附近悬停，可见两部分相互抵消。
:::

## 初值、终值与完全响应

两个定理可以不求反变换，直接由$F(s)$给出$t = 0^+$处以及$t \to \infty$时的行为。

::: theorem 初值定理与终值定理 {#thm-ivt-fvt}
若$f$及其导数都有拉普拉斯变换，则

$$
f(0^+) = \lim_{s\to\infty} sF(s).
$$

若此外$sF(s)$的所有极点都位于开左半平面，则

$$
\lim_{t\to\infty} f(t) = \lim_{s\to0} sF(s).
$$
:::

::: proof
由[[#eq-diff]]，$\int_{0^-}^\infty f'(t)e^{-st}\,\mathrm dt = sF(s) - f(0^-)$。当$s$沿实轴趋于$\infty$时，除了$f$在原点处的跃变（那里$f'$含有$[f(0^+) - f(0^-)]\delta(t)$）以外，被积函数趋于零；所以左边趋于$f(0^+) - f(0^-)$，$sF(s) \to f(0^+)$。当$s \to 0$时，左边趋于$\int_{0^-}^\infty f'\,\mathrm dt = f(\infty) - f(0^-)$，只要极限$f(\infty)$存在，而极点条件保证了这一点；因此$sF(s) \to f(\infty)$。
:::

应用于[[#ex-rc]]，$sV_C(s) = 80/(s + 10) + 2 + \cdots$：当$s \to \infty$时它趋于$2$（初始电压），当$s \to 0$时趋于$8 + 2 = 10$（最终电压）。极点条件是必不可少的：对$F(s) = 1/(s^2 + 1)$，公式会给出$0$，但$\sin t$没有极限。

本课计算的每个响应都有两种分解。按**原因**分，它是**零输入响应**（仅由初始条件引起，电源关闭）加上**零状态响应**（仅由电源引起，初始条件为零）；[[#thm-s-models]]的$s$域模型把二者明显地分开，分别表现为初始条件电源与独立源。按**形式**分，它是**自然响应**（位于电路极点处的项）加上**强迫响应**（位于输入极点处的项）。在[[#ex-complete]]中，自然响应是$-5e^{-1000t}$，强迫响应是那个正弦量。

::: example 为干净的阶跃选择阻尼 {#ex-design}
一个二阶低通滤波器$H(s) = \omega_0^2/(s^2 + 2\zeta\omega_0s + \omega_0^2)$要跟随传感器信号的阶跃变化，过冲不得超过$5\,\%$。允许的最小$\zeta$是多少？[[circuits-2/filters#ex-sk-design]]中的巴特沃斯滤波器是否可以接受？其过冲是多少？
::: solution
阶跃响应为$\mathcal L^{-1}\{H(s)/s\}$。当$\zeta < 1$时其极点为$-\zeta\omega_0 \pm j\omega_0\sqrt{1 - \zeta^2}$，与[[#ex-underdamped]]一样，响应为$1 - e^{-\zeta\omega_0t}[\cos\omega_dt + (\zeta/\sqrt{1 - \zeta^2})\sin\omega_dt]$，其中$\omega_d = \omega_0\sqrt{1 - \zeta^2}$。其第一个峰值在$t_p = \pi/\omega_d$处，过冲为$M_p = e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$。令$M_p = 0.05$：$\pi\zeta/\sqrt{1 - \zeta^2} = \ln20 = 2.996$，故$\zeta^2(\pi^2 + 2.996^2) = 2.996^2$，$\zeta = 2.996/\sqrt{9.870 + 8.974} = 0.690$。

巴特沃斯滤波器的$\zeta = 1/\sqrt2 = 0.707 > 0.690$，所以可以接受；其过冲为$e^{-\pi} = 4.3\,\%$。对于$1\,\mathrm{kHz}$的截止频率，第一个峰值出现在$t_p = \pi/(\omega_0/\sqrt2) = \sqrt2/(2\times1000) = 0.71\,\mathrm{ms}$。必须完全没有过冲的设计要用$\zeta \ge 1$（或贝塞尔响应），代价是频域中较为平缓的截止：时域与频域朝相反的方向拉扯。
:::
:::

::: application 电力系统中的开关暂态
当断路器合闸到感性线路上时，电流是一个稳态正弦量与一个衰减指数之和（见[[#exr-dc-offset]]）。如果合闸时刻不利，指数形式的**直流偏移**会使第一个电流峰值几乎加倍。断路器、继电保护以及母线的机械支撑都必须按这种**非对称**故障电流进行设计，其衰减时间常数$L/R$是断路器标准中的关键参数。对开关问题作拉普拉斯分析，是每一项此类设计的第一步。
:::

::: history
拉普拉斯（Pierre-Simon Laplace）在18世纪80年代关于概率论的工作中使用了形如[[#eq-laplace]]的积分。工程方法则来自另一方向：在19世纪80年代和90年代，亥维赛（Oliver Heaviside）把微分算子$p = \mathrm d/\mathrm dt$当作代数量来求解电报方程与电路方程，成果惊人却没有证明，因而受到数学家的广泛批评。布罗米奇（Thomas Bromwich，1916年）、卡森（John Carson，20世纪20年代）等人证明，亥维赛的规则可以用一个积分变换加以论证；德奇（Gustav Doetsch）关于拉普拉斯变换的系统论著（1937年）以及加德纳（Murray Gardner）与巴恩斯（John Barnes）的教科书《线性系统中的暂态》（*Transients in Linear Systems*，1942年）使拉普拉斯变换成为电气工程师的标准工具。
:::

## 后续内容

拉普拉斯变换是各门变换域课程的共同语言。在[[signals-systems]]中，与它并列的有傅里叶变换（对稳定信号即其在$s = j\omega$上的限制）与卷积$y = h * x \leftrightarrow Y = HX$，后者解释了为什么冲激响应决定对任何输入的响应。在[[control-systems]]中，闭环的极点由反馈移动，稳定性由根轨迹与奈奎斯特判据判断，二者都建立在$H(s)$之上。[[circuits-2/two-port-networks]]的二端口参数可以写成$s$的函数，[[electromagnetics]]中传输线的暂态分析也使用同一变换。SPICE等数值电路仿真器（[[circuits-1/circuit-simulation]]）则通过时间步进来求解同样的方程。

::: summary
- 拉普拉斯变换$F(s) = \int_{0^-}^\infty f(t)e^{-st}\,\mathrm dt$把求导变为乘以$s$，并内含初始值：$\mathcal L\{f'\} = sF - f(0^-)$。
- 在$s$域中，$R \to R$；$L \to sL$，附加电源$LI_0$（串联）或$I_0/s$（并联）；$C \to 1/(sC)$，附加$V_0/s$（串联）或$CV_0$（并联）；KCL、KVL、节点分析与网孔分析原样适用。
- 响应是有理函数，用部分分式求反变换；复数极点对$-\alpha \pm j\beta$给出$2\abs{K}e^{-\alpha t}\cos(\beta t + \angle K)$。
- $H(s)$的极点决定自然响应的形式；电路稳定当且仅当所有极点的实部都为负。
- 对稳定电路，正弦稳态由$\abs{H(j\omega)}$与$\angle H(j\omega)$给出：相量法就是$j\omega$轴上的拉普拉斯方法。
- 初值与终值由$sF(s)$在$s \to \infty$与$s \to 0$时的极限得出（后者仅当$sF$的极点在左半平面时成立）。
- 二阶阶跃响应的过冲为$e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$，巴特沃斯滤波器为$4.3\,\%$。
:::

## 习题

::: exercise 由极点求自然频率 {level=1 check="sqrt(13)"}
某电路$H(s) = 10/(s^2 + 4s + 13)$。求其极点以及以rad/s计的无阻尼自然频率$\omega_0$。
::: solution
$s = -2 \pm \sqrt{4 - 13} = -2 \pm j3$。与$s^2 + 2\zeta\omega_0s + \omega_0^2$比较：$\omega_0 = \sqrt{13} = 3.61\,\mathrm{rad/s}$，$\zeta = 2/\sqrt{13} = 0.555$，阻尼振荡频率为$3\,\mathrm{rad/s}$。
:::
:::

::: exercise 终值 {level=1 check="5"}
对$V(s) = 20/[s(s + 4)]$，在验证终值定理适用之后，求$\lim_{t\to\infty}v(t)$。
::: solution
$sV(s) = 20/(s + 4)$只有一个位于左半平面的极点$-4$，所以定理适用：$v(\infty) = 20/4 = 5$。确实$v(t) = 5(1 - e^{-4t})$。
:::
:::

::: exercise 初值 {level=1 check="3"}
对$I(s) = (3s + 2)/(s^2 + 2s + 5)$，求$i(0^+)$。
::: solution
当$s \to \infty$时$sI(s) = (3s^2 + 2s)/(s^2 + 2s + 5) \to 3$，故$i(0^+) = 3$。
:::
:::

::: exercise 两个实极点 {level=2 check="3*(exp(-1)-exp(-3))"}
对$F(s) = 6/[(s + 1)(s + 3)]$求$f(t)$，并给出$f(1)$。
::: solution
留数：在$-1$处为$6/2 = 3$；在$-3$处为$6/(-2) = -3$。故$f(t) = 3e^{-t} - 3e^{-3t}$，$f(1) = 3(e^{-1} - e^{-3}) = 0.954$。
:::
:::

::: exercise 有初始电流的RL电路 {level=2 check="2-exp(-1)"}
载有$1\,\mathrm A$电流的电感$L = 0.2\,\mathrm H$在$t = 0$时与$R = 10\,\Omega$串联接到一个$20\,\mathrm V$电源上，该电源沿同一方向驱动电流。求$i(t)$，并给出$i(20\,\mathrm{ms})$（以安计）。
::: hint
用串联模型：$sL$附加一个助增电流的电源$LI_0 = 0.2$。
:::
::: solution
$I(s) = (20/s + 0.2)/(10 + 0.2s) = (100/s + 1)/(s + 50) = 100/[s(s + 50)] + 1/(s + 50) = 2/s - 2/(s + 50) + 1/(s + 50)$。故$i(t) = 2 - e^{-50t}\,\mathrm A$：从$1\,\mathrm A$变到终值$20/10 = 2\,\mathrm A$，$\tau = L/R = 20\,\mathrm{ms}$。在$t = 20\,\mathrm{ms}$处，$i = 2 - e^{-1} = 1.632\,\mathrm A$。
:::
:::

::: exercise 由传递函数求过冲 {level=2 check="100*exp(-pi*0.5/sqrt(0.75))"}
求$H(s) = 100/(s^2 + 10s + 100)$的阶跃响应的百分比过冲。
::: solution
$\omega_0 = 10$，$2\zeta\omega_0 = 10$，故$\zeta = 0.5$。过冲为$100e^{-\pi\times0.5/\sqrt{0.75}} = 100e^{-1.814} = 16.3\,\%$，出现在$t_p = \pi/(10\sqrt{0.75}) = 0.363\,\mathrm s$。
:::
:::

::: exercise 在谐振频率上驱动的电路 {level=3}
一个$H(s) = \omega_0^2/(s^2 + \omega_0^2)$的$LC$电路（无损低通节）从静止开始由$x(t) = \sin\omega_0t$驱动。求输出，并解释为什么相量法在这里失效。
::: hint
$\mathcal L^{-1}\{2\omega^3/(s^2 + \omega^2)^2\} = \sin\omega t - \omega t\cos\omega t$。
:::
::: solution
$Y(s) = \omega_0^2\cdot\omega_0/(s^2 + \omega_0^2)^2 = \tfrac12\cdot2\omega_0^3/(s^2 + \omega_0^2)^2$，故$y(t) = \tfrac12(\sin\omega_0t - \omega_0t\cos\omega_0t)$。振幅随时间线性地无限增长。$H$的极点位于虚轴上的$\pm j\omega_0$，恰好在输入频率处，所以电路不稳定，[[#thm-ss]]不适用：$\abs{H(j\omega_0)}$为无穷大，不存在稳态。在实际电路中，线圈的电阻限制了这种增长，振幅稳定在激励的$Q$倍，正如[[circuits-2/frequency-response]]中那样。
:::
:::

::: exercise 开关感性电路的直流偏移 {#exr-dc-offset level=3}
在$t = 0$时，把电压$v(t) = V_m\cos(\omega t + \alpha)$接到初始电流为零的串联$RL$电路上。(a) 证明

$$
i(t) = \frac{V_m}{\abs{Z}}\bigl[\cos(\omega t + \alpha - \theta) - \cos(\alpha - \theta)\,e^{-Rt/L}\bigr],
$$

其中$\abs{Z} = \sqrt{R^2 + \omega^2L^2}$，$\theta = \arctan(\omega L/R)$。(b) 在哪些合闸角下没有暂态？在哪些合闸角下暂态最大？(c) 对$\omega L/R = 10$的$50\,\mathrm{Hz}$电路，估算最坏情况下第一个电流峰值相对于稳态峰值的大小。
::: solution
(a) 由相量法，稳态电流为$(V_m/\abs{Z})\cos(\omega t + \alpha - \theta)$（电路稳定，故[[#thm-ss]]适用）。自然响应为$Ae^{-Rt/L}$（$-R/L$处有一个极点）。电感电流在$t = 0^+$时必须为零，故$A = -(V_m/\abs{Z})\cos(\alpha - \theta)$。

(b) 当$\cos(\alpha - \theta) = 0$，即$\alpha = \theta \pm 90^\circ$时没有暂态：在稳态电流恰好过零的时刻合闸。当$\alpha = \theta$（或$\theta + 180^\circ$）时偏移最大：在稳态电流恰好处于峰值的时刻合闸。

(c) 最坏情况下$i(t) = (V_m/\abs{Z})[\cos\omega t - e^{-Rt/L}]$，其第一个负峰值在$\omega t = \pi$附近，即$t = 10\,\mathrm{ms}$。时间常数为$L/R = 10/\omega = 31.8\,\mathrm{ms}$，故$e^{-0.010/0.0318} = 0.73$，峰值约为稳态峰值的$-(1 + 0.73) = -1.73$倍。对纯感性电路，它趋近于$2$。这就是上面应用框中所说的非对称故障电流。
:::
:::

::: exercise 两种等效的电容模型 {level=3}
(a) 用电源等效变换证明[[#thm-s-models]]中带电电容的两种$s$域模型是等效的。(b) 用并联模型和节点分析重新求解[[#ex-rc]]，并验证结果。
::: solution
(a) 串联模型是$1/(sC)$串联电压源$V_0/s$。电源等效变换把它换成电流源$(V_0/s)/(1/(sC)) = CV_0$并联$1/(sC)$。在模型内部，电源由负端指向正端：端子开路时，其全部电流$CV_0$向下流过$1/(sC)$，产生$CV_0/(sC) = V_0/s$，与串联模型的开路电压相同；端子短路时，电流$CV_0$从正端流出，与串联模型的短路电流相同。等价地说，$I(s) = sCV(s) - CV_0$：流入电容的参考电流减少了$CV_0$。

(b) 取电容的上端节点，电压为$V_C(s)$，电源$10/s$经$R$接到该节点。KCL，以流出节点为正：$(V_C - 10/s)/R + sCV_C - CV_0 = 0$。故$V_C(1/R + sC) = 10/(sR) + CV_0$，代入$R = 1000$、$C = 10^{-4}$、$V_0 = 2$：

$$
V_C(s) = \frac{10/(sR) + CV_0}{1/R + sC} = \frac{100/s + 2}{s + 10} = \frac{100}{s(s + 10)} + \frac{2}{s + 10} = \frac{10}{s} - \frac{10}{s + 10} + \frac{2}{s + 10},
$$

故$v_C(t) = 10 - 8e^{-10t}\,\mathrm V$，与之前相同。
:::
:::
