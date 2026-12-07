在大教堂里拍一下手，然后倾听：你听到的不是拍手声本身，而是建筑对它的回答——一串早期反射，接着是持续数秒的混响尾音。声学家录下这个回答，即大厅的**冲激响应**，仅凭它就能预测在那个位置演奏的任何乐曲在任何座位上听起来如何。录音棚正是这样让干声获得著名音乐厅的声学效果。把音乐与冲激响应结合起来的数学运算是**卷积**，而一次录音之所以足够，是因为大厅在极好的近似下是一个线性时不变系统。

本课一般性地证明这一论断。利用[[signals-systems/signals]]中把信号分解为冲激的方法以及[[signals-systems/systems]]中的两个性质，我们证明每个LTI系统完全由其冲激响应所刻画，其输出是输入与冲激响应的卷积——在离散时间中是和，在连续时间中是积分。我们学习用翻转平移法计算卷积，推导卷积的代数性质，把因果性与稳定性转化为对冲激响应的条件，并把卷积与实际上用来描述大多数系统的微分方程和差分方程联系起来。

## 离散时间：卷积和 {#sec-sum}

::: definition 冲激响应 {#def-impulse-response}
离散时间系统的**冲激响应**是在输入为单位冲激$\delta[n]$且系统初始松弛时的输出$h[n]$。对连续时间系统，$h(t)$是对$\delta(t)$的响应。
:::

从任一输入$x[n]$出发，像[[signals-systems/signals]]中那样把它写成移位、加权冲激之和：

$$
x[n] = \sum_{k=-\infty}^{\infty} x[k]\,\delta[n - k].
$$

每一项是位于$n = k$、权重为$x[k]$的冲激。现在施加系统。由时不变性，输入$\delta[n - k]$产生$h[n - k]$。由齐次性，$x[k]\,\delta[n - k]$产生$x[k]\,h[n - k]$（就系统而言，权重$x[k]$是一个常数，即一个数）。由可加性，输入之和产生输出之和。这就证明了本课程的核心结论。

::: theorem 卷积和 {#thm-conv-sum}
冲激响应为$h[n]$的离散时间LTI系统对输入$x[n]$的输出为

$$
y[n] = \sum_{k=-\infty}^{\infty} x[k]\,h[n - k] \;=\; (x * h)[n].
$$ {#eq-conv-sum}

运算$*$称为**卷积**。因此，LTI系统完全由其冲激响应所确定。
:::

::: proof
把上面的论证写出来：$y = T\{\sum_k x[k]\delta[\cdot - k]\} = \sum_k x[k]\,T\{\delta[\cdot - k]\} = \sum_k x[k]\,h[\cdot - k]$，第二个等号用到线性，第三个等号用到时不变性。（对无穷和，我们还需要系统在适当意义下连续，这对一切有实际意义的系统都成立。）
:::

[[#eq-conv-sum]]有两种读法。**从输入端看：**输出是冲激响应的若干副本的叠加，每个时刻$k$发出一个副本，并按该处的输入样本加权。大厅正是这样把音乐的每个瞬间变成一个混响的副本。**从输出端看：**对固定的$n$，输出样本$y[n]$是输入样本的加权和，$x[k]$的权重为$h[n - k]$。代换$m = n - k$得到等价形式$y[n] = \sum_m h[m]\,x[n - m]$：$h[m]$是赋予$m$个样本之前的输入的权重。

### 翻转与平移

要由[[#eq-conv-sum]]计算某个特定$n$处的$y[n]$：

1. 以哑变量$k$为横轴画出$x[k]$与$h[k]$。
2. 把$h$**翻转**得到$h[-k]$，再**平移**$n$得到$h[n - k]$；当$n > 0$时，这把翻转后的序列向右移动。
3. 把$x[k]$与$h[n - k]$逐样本相乘，并对$k$求和。
4. 对每个$n$重复，并注意重叠部分改变形式的那些$n$的范围。

::: example 两个短序列的卷积 {#ex-finite}
设$x[n] = \{\underline{1}, 2, 3\}$，$h[n] = \{\underline{2}, 1, -1\}$，下划线标出$n = 0$（二者在$0 \le n \le 2$之外均为零）。求$y = x * h$。
::: solution
用$y[n] = \sum_k x[k]h[n - k]$，$k$取遍$0, 1, 2$：

- $y[0] = x[0]h[0] = 1\cdot2 = 2$。
- $y[1] = x[0]h[1] + x[1]h[0] = 1\cdot1 + 2\cdot2 = 5$。
- $y[2] = x[0]h[2] + x[1]h[1] + x[2]h[0] = -1 + 2 + 6 = 7$。
- $y[3] = x[1]h[2] + x[2]h[1] = -2 + 3 = 1$。
- $y[4] = x[2]h[2] = -3$。

所以$y[n] = \{\underline{2}, 5, 7, 1, -3\}$。两项检验能发现大多数错误。**长度**为$3 + 3 - 1 = 5$。$y$的**和**等于两个和的乘积：$\sum y = 12$，$(\sum x)(\sum h) = 6\cdot2 = 12$。（这是因为$\sum_n y[n] = \sum_k x[k]\sum_n h[n - k]$。）这一计算与多项式$1 + 2z + 3z^2$和$2 + z - z^2$相乘相同，这一事实发展起来就是$z$变换。
:::
:::

::: example 一阶递归系统的阶跃响应 {#ex-step-dt}
某离散时间LTI系统的冲激响应为$h[n] = a^n u[n]$，$\lvert a\rvert < 1$（即[[signals-systems/systems]]中的反馈回路$y[n] = x[n] + a\,y[n-1]$）。求它对单位阶跃$x[n] = u[n]$的响应。
::: solution
$y[n] = \sum_k u[k]\,a^{n-k}u[n - k]$。因子$u[k]$在$k < 0$时为零，$u[n - k]$在$k > n$时为零。若$n < 0$，两个条件不能同时满足，$y[n] = 0$。若$n \ge 0$，求和范围为$0 \le k \le n$：

$$
y[n] = \sum_{k=0}^{n}a^{n-k} = \sum_{m=0}^{n}a^m = \frac{1 - a^{n+1}}{1 - a},\qquad n \ge 0.
$$

当$n \to \infty$时响应趋于$1/(1 - a)$。对$a = 0.8$，$y[5] = (1 - 0.8^6)/0.2 \approx 3.69$，终值为$5$。翻转平移的图景是：$h[n - k]$是一个反转了的衰减指数，其最大样本位于$k = n$；它与阶跃在$0 \le k \le n$上重叠，重叠部分随$n$增大。
:::
:::

## 连续时间：卷积积分 {#sec-integral}

连续时间的论证与此相同，只是以积分代替求和。用宽度为$\Delta$的窄脉冲组成的阶梯逼近$x(t)$：位于$t = k\Delta$的脉冲高度为$x(k\Delta)$，所以它等于$x(k\Delta)\,\delta_\Delta(t - k\Delta)\,\Delta$，其中$\delta_\Delta$是[[signals-systems/signals]]中的单位面积脉冲。若$h_\Delta(t)$是对$\delta_\Delta(t)$的响应，由线性与时不变性，对阶梯的响应为$\sum_k x(k\Delta)\,h_\Delta(t - k\Delta)\,\Delta$。当$\Delta \to 0$时，阶梯趋于$x$，$h_\Delta$趋于冲激响应$h$，和变为积分。

::: theorem 卷积积分 {#thm-conv-int}
冲激响应为$h(t)$的连续时间LTI系统对输入$x(t)$的输出为

$$
y(t) = \int_{-\infty}^{\infty} x(\tau)\,h(t - \tau)\,\dd\tau \;=\; \int_{-\infty}^{\infty} h(\tau)\,x(t - \tau)\,\dd\tau \;=\; (x * h)(t).
$$ {#eq-conv-int}
:::

::: proof {collapsed}
上面的极限论证是工程师的证明。更简洁的证明直接利用筛选性质：$x(t) = \int x(\tau)\delta(t - \tau)\,\dd\tau$是以$x(\tau)$为权重的冲激$\delta(t - \tau)$的叠加。时不变性把每个$\delta(t - \tau)$映射为$h(t - \tau)$，而线性（从和推广到积分）把这一叠加映射为$\int x(\tau)h(t - \tau)\,\dd\tau$。第二种形式由代换$\sigma = t - \tau$得到。
:::

在积分中，$\tau$是哑变量，$t$是固定参数。用图形来说：画出$x(\tau)$；把$h(\tau)$翻转为$h(-\tau)$，再平移为$h(t - \tau)$，这把因果的$h$的“前沿”放在$\tau = t$处；相乘并对$\tau$积分。积分值就是该时刻$t$的输出；移动$t$，重复。

::: warning 积分限来自重叠，而不是来自公式
计算卷积积分时最常见的错误是在错误的区间上积分。对因果信号，被积函数只在**两个**因子都非零之处非零。把每个因子的支撑写成关于$\tau$的不等式（对$x(\tau)u(\tau)$：$\tau > 0$；对因果的$h$，$h(t - \tau)$：$\tau < t$），求它们的交，并预料答案在$t$的不同范围上有不同的公式。在写积分之前，先对每个范围画出翻转后的信号。
:::

::: example 矩形脉冲输入RC电路 {#ex-rc-pulse}
某RC低通滤波器的冲激响应为$h(t) = \frac{1}{\tau_c}e^{-t/\tau_c}u(t)$，时间常数$\tau_c = RC$。求它对持续时间为$T$的矩形脉冲$x(t) = u(t) - u(t - T)$的响应。
::: solution
用$y(t) = \int x(\tau)h(t - \tau)\,\dd\tau$。因子$x(\tau)$在$0 < \tau < T$时为$1$；因子$h(t - \tau)$在$\tau < t$时非零。$t$分三个范围：

**$t < 0$。**翻转后的冲激响应完全位于脉冲左侧：没有重叠，$y(t) = 0$。

**$0 < t < T$。**在$0 < \tau < t$上重叠：

$$
y(t) = \int_0^t \frac{1}{\tau_c}e^{-(t - \tau)/\tau_c}\,\dd\tau = e^{-t/\tau_c}\big[e^{\tau/\tau_c}\big]_0^t = 1 - e^{-t/\tau_c}.
$$

**$t > T$。**在$0 < \tau < T$上重叠：

$$
y(t) = \int_0^T \frac{1}{\tau_c}e^{-(t - \tau)/\tau_c}\,\dd\tau = e^{-t/\tau_c}\big(e^{T/\tau_c} - 1\big) = \big(1 - e^{-T/\tau_c}\big)e^{-(t - T)/\tau_c}.
$$

输出就是[[circuits-1]]中熟悉的充放电曲线：脉冲持续期间电容向$1$充电，在$t = T$时达到$1 - e^{-T/\tau_c}$，然后以同样的时间常数放电。两个公式在$t = T$处一致，所以$y$连续，电容电压理应如此。对$T = 1\,\mathrm{ms}$与$\tau_c = 0.5\,\mathrm{ms}$，峰值为$1 - e^{-2} \approx 0.865$，在$t = 2\,\mathrm{ms}$时输出已衰减到$0.865\,e^{-2} \approx 0.117$。
:::
:::

::: widget plot
f: if(x < 0, 0, if(x < 1, 1 - exp(-x/k), (1 - exp(-1/k))*exp(-(x - 1)/k))); heaviside(x) - heaviside(x - 1)
x: -0.5, 4
y: -0.1, 1.2
sliders: k=0.5:0.05:2:0.05
labels: y(t); x(t)
caption: 时间常数为$\tau_c$（滑块$k$，以脉冲宽度$T$为单位）的RC低通对矩形脉冲的响应。$\tau_c$小：输出跟随脉冲，边沿变圆。$\tau_c$大：输出始终达不到$1$附近，并扩展到远超脉冲的范围。冲激响应是“涂抹核”，它相对于信号的宽度决定了有多少细节得以保留。
:::

翻转平移的图景本身值得一看。在下图中，滑块是输出时刻$t$；蓝色曲线是乘积$x(\tau)h(t - \tau)$，其面积为$y(t)$。

::: widget plot
f: (heaviside(x) - heaviside(x - 1))*exp(-(t - x))*heaviside(t - x); heaviside(x) - heaviside(x - 1); exp(-(t - x))*heaviside(t - x)
x: -2, 4
y: -0.1, 1.2
sliders: t=0.5:-1:3.5:0.05
labels: x(\tau)h(t-\tau); x(\tau); h(t-\tau)
caption: $x(\tau)$为$[0, 1]$上的单位脉冲、$h(\tau) = e^{-\tau}u(\tau)$时的翻转与平移，以哑变量$\tau$为横轴画出。把$t$从$-1$移到$3.5$。$t < 0$时，翻转后的指数（绿色）与脉冲错开，乘积为零；$0 < t < 1$时，重叠部分增大；$t > 1$时，整个脉冲位于翻转后的指数之下，而后者在那里的高度随$t$增大而下降。蓝色曲线下的面积就是上一图中$\tau_c = T$时的输出$y(t)$。
:::

::: example 两个矩形脉冲生成三角形 {#ex-triangle}
求$x(t) = u(t) - u(t - 1)$与自身的卷积。
::: solution
$y(t) = \int x(\tau)x(t - \tau)\,\dd\tau$是区间$[0, 1]$与区间$[t - 1, t]$（在那里$x(t - \tau) = 1$）的重叠长度。当$t < 0$或$t > 2$时没有重叠。当$0 \le t \le 1$时重叠为$[0, t]$，长度为$t$。当$1 \le t \le 2$时重叠为$[t - 1, 1]$，长度为$2 - t$。所以$y(t)$是一个三角形，在$t = 1$处高度为$1$，底边为$[0, 2]$。一般地，宽度为$T_1$与$T_2$的两个脉冲的卷积宽度为$T_1 + T_2$，这是长度法则$N + M - 1$在连续时间中的类比；而且卷积是一种平滑运算：两个不连续的信号给出一个连续的信号。
:::
:::

## 卷积的性质 {#sec-properties}

::: theorem 卷积的代数性质 {#thm-conv-props}
对卷积存在的信号（连续时间或离散时间）：

1. **交换律：**$x * h = h * x$。
2. **结合律：**$(x * h_1) * h_2 = x * (h_1 * h_2)$。
3. **分配律：**$x * (h_1 + h_2) = x * h_1 + x * h_2$。
4. **单位元：**$x * \delta = x$；更一般地，$x * \delta(\cdot - t_0) = x(\cdot - t_0)$。
5. **平移：**若$y = x * h$，则$x(t - t_1) * h(t - t_2) = y(t - t_1 - t_2)$。
:::

::: proof
(1) 在$\int x(\tau)h(t - \tau)\,\dd\tau$中代换$\sigma = t - \tau$，得$\int h(\sigma)x(t - \sigma)\,\dd\sigma$。

(2) 两边都等于二重积分$\iint x(\sigma)\,h_1(\rho)\,h_2(t - \sigma - \rho)\,\dd\sigma\,\dd\rho$，只要写出每一边并交换积分次序即可看出（当二重积分绝对收敛时允许交换）。

(3) 积分的线性。

(4) 筛选性质：$\int x(\tau)\delta(t - t_0 - \tau)\,\dd\tau = x(t - t_0)$。

(5) 结合(2)与(4)：$x(t - t_1) = x * \delta(\cdot - t_1)$，$h$同理，两个冲激合并为$\delta(\cdot - t_1 - t_2)$。离散时间的证明完全相同，只是用求和。
:::

每条性质都是关于系统的陈述。交换律说明输入与冲激响应的角色可以互换。结合律与交换律一起说明**级联的LTI系统可以重新排序**，并且级联本身是冲激响应为$h_1 * h_2$的LTI系统。分配律说明**并联的LTI系统**合并为一个冲激响应为$h_1 + h_2$的系统。性质4说明恒等系统的冲激响应为$\delta$，而延迟$t_0$的理想延迟器的冲激响应为$\delta(t - t_0)$。

**阶跃响应**$s(t)$，即$x = u$时的输出，往往比冲激响应更容易测量（接通一个电压比施加一个冲激更容易）。由于$u * h = h * u = \int_{-\infty}^{t}h(\tau)\,\dd\tau$，

$$
s(t) = \int_{-\infty}^{t}h(\tau)\,\dd\tau,\qquad h(t) = \frac{\dd s}{\dd t};\qquad s[n] = \sum_{k=-\infty}^{n}h[k],\qquad h[n] = s[n] - s[n-1].
$$ {#eq-step-response}

::: quiz
某离散时间LTI系统的冲激响应长度为$40$个样本（一个$40$抽头的FIR滤波器），其输入是一段$100$个样本的突发信号。最多有多少个输出样本可能非零？
- [ ] $100$
- [ ] $140$
- [x] $139$
- [ ] $4000$
::: solution
若$x$在$0 \le n \le 99$上非零，$h$在$0 \le n \le 39$上非零，则$y[n] = \sum_k x[k]h[n - k]$在$0 \le n \le 99 + 39 = 138$上可能非零，共$139 = 100 + 40 - 1$个样本。多出的$39$个样本是滤波器的“拖尾”，在[[dsp]]中分块滤波长信号时这一点很重要。
:::
:::

## 由冲激响应得到系统性质 {#sec-system-properties}

由于$h$完全确定了LTI系统，[[signals-systems/systems]]中的每个性质都必定能在$h$中看出来。

::: theorem 用h表示的LTI系统性质 {#thm-lti-props}
对冲激响应为$h$的LTI系统：

1. 它是**无记忆的**，当且仅当对某个常数$K$有$h(t) = K\delta(t)$（$h[n] = K\delta[n]$），即它是一个纯增益。
2. 它是**因果的**，当且仅当$t < 0$时$h(t) = 0$（$n < 0$时$h[n] = 0$）。
3. 它是**BIBO稳定的**，当且仅当$h$绝对可积（绝对可和）：

$$
\int_{-\infty}^{\infty}\lvert h(t)\rvert\,\dd t < \infty \qquad\text{或}\qquad \sum_{n=-\infty}^{\infty}\lvert h[n]\rvert < \infty.
$$ {#eq-stability}

4. 它是**可逆的**，当且仅当存在$h_i$使得$h * h_i = \delta$；此时$h_i$就是逆系统的冲激响应。
:::

::: proof
我们给出离散时间的证明；连续时间的证明相同，只是用积分。

(1) 对一切输入，$y[n] = \sum_m h[m]x[n - m]$只依赖于$x[n]$，恰当对一切$m \ne 0$有$h[m] = 0$。

(2) 在$y[n] = \sum_m h[m]x[n - m]$中，$m < 0$的项涉及未来的输入$x[n - m]$，$n - m > n$。这些项对每个输入都不出现，恰当$m < 0$时$h[m] = 0$。

(3) **充分性。**若对一切$n$有$\lvert x[n]\rvert \le B$，则$\lvert y[n]\rvert \le \sum_m\lvert h[m]\rvert\,\lvert x[n - m]\rvert \le B\sum_m\lvert h[m]\rvert$，它是有限的。**必要性。**设$\sum\lvert h[m]\rvert = \infty$。取有界输入$x[n] = \operatorname{sgn}(h[-n])$（约定$\operatorname{sgn}0 = 0$；对复数$h$用$h^*[-n]/\lvert h[-n]\rvert$）。则$y[0] = \sum_m h[m]x[-m] = \sum_m\lvert h[m]\rvert = \infty$，所以输出无界。

(4) 逆系统$T^{-1}$抵消$T$的作用，所以二者的级联是恒等系统，其冲激响应为$\delta$；由结合律，级联的冲激响应为$h * h_i$。
:::

把这些检验用于熟悉的系统。RC滤波器$h(t) = \frac{1}{\tau_c}e^{-t/\tau_c}u(t)$是因果且稳定的（$\int\lvert h\rvert = 1$）。积分器$h = u(t)$是因果的但不稳定（$\int_0^\infty 1\,\dd t = \infty$），这印证了[[signals-systems/systems]]中的结论。离散时间系统$h[n] = a^nu[n]$稳定，当且仅当$\sum\lvert a\rvert^n < \infty$，即$\lvert a\rvert < 1$。在[[signals-systems/fourier-transform]]中遇到的理想低通滤波器，其冲激响应呈sinc形，它不是因果的，而且更令人意外的是，它不是绝对可积的。

::: quiz
某LTI系统的冲激响应为$h(t) = e^{-t}u(t + 1)$。哪个陈述是正确的？
- [ ] 它是因果且稳定的。
- [x] 它是稳定的但不是因果的。
- [ ] 它是因果的但不稳定。
- [ ] 它既不因果也不稳定。
::: solution
$h(t)$在$-1 < t < 0$上非零，所以系统在冲激到达之前最多$1\,\mathrm{s}$就有响应：非因果。$\int\lvert h\rvert = \int_{-1}^{\infty}e^{-t}\,\dd t = e \approx 2.72$，有限：稳定。把输出延迟$1\,\mathrm{s}$就能使它成为因果的，其冲激响应为$e^{-(t-1)}u(t) = e\cdot e^{-t}u(t)$。
:::
:::

::: example 消除回声 {#ex-echo}
某传输信道产生一个延迟并衰减的回声：$y[n] = x[n] + \alpha x[n - N]$，$0 < \alpha < 1$，延迟为$N$个样本。求信道的冲激响应以及一个因果、稳定的逆系统（回声消除器）的冲激响应。
::: solution
信道的冲激响应为$h[n] = \delta[n] + \alpha\,\delta[n - N]$。试用由反馈方程$w[n] = y[n] - \alpha\,w[n - N]$定义的逆系统：若$y = x + \alpha x[\cdot - N]$，则$w = x$满足$x[n] = x[n] + \alpha x[n - N] - \alpha x[n - N]$，这是成立的，所以（在初始松弛条件下）$w = x$。逆系统的冲激响应可由以$y = \delta$运行递推式得到：

$$
h_i[n] = \delta[n] - \alpha\,\delta[n - N] + \alpha^2\delta[n - 2N] - \cdots = \sum_{k=0}^{\infty}(-\alpha)^k\,\delta[n - kN].
$$

它是因果的，并且由于$\sum\lvert h_i\rvert = \sum\alpha^k = 1/(1 - \alpha)$，当$\alpha < 1$时是稳定的。用卷积检验：$h * h_i = \sum_k(-\alpha)^k\delta[n - kN] + \alpha\sum_k(-\alpha)^k\delta[n - (k+1)N]$；第二个和重新编号后为$-\sum_{k\ge1}(-\alpha)^{k}\delta[n - kN]$，它抵消了第一个和中除$k = 0$外的每一项，剩下$\delta[n]$。倘若回声比直达信号更强（$\alpha > 1$），同样的因果逆系统就是不稳定的。
:::
:::

## 指数信号是特征函数 {#sec-eigen}

把复指数信号$x(t) = e^{st}$送入LTI系统。由[[#eq-conv-int]]，

$$
y(t) = \int_{-\infty}^{\infty}h(\tau)e^{s(t - \tau)}\,\dd\tau = e^{st}\int_{-\infty}^{\infty}h(\tau)e^{-s\tau}\,\dd\tau = H(s)\,e^{st}.
$$

::: theorem 复指数信号是LTI系统的特征函数 {#thm-eigen}
若积分（和）收敛，则连续时间LTI系统对$e^{st}$的响应为$H(s)e^{st}$，离散时间LTI系统对$z^n$的响应为$H(z)z^n$，其中

$$
H(s) = \int_{-\infty}^{\infty}h(t)e^{-st}\,\dd t,\qquad H(z) = \sum_{n=-\infty}^{\infty}h[n]z^{-n}.
$$ {#eq-system-function}

$H$称为**系统函数**（或传递函数）。当$s = j\omega$与$z = e^{j\omega}$时，它就是**频率响应**。
:::

证明就是上面的计算（及其离散时间的孪生版本）。它解释了用相量做正弦稳态分析为什么行得通：正弦信号是两个指数信号之和，每一个都乘以一个复数，输出是同频率的正弦信号，增益为$\lvert H(j\omega)\rvert$，相移为$\angle H(j\omega)$。它也是通向本课程其余部分的桥梁：只要能把任一输入写成指数信号的组合，输出就是同样的组合，其中每一项乘以$H$。傅里叶级数与傅里叶变换用$s = j\omega$；[[#eq-system-function]]的拉普拉斯变换与$z$变换用一般的$s$与$z$。

## 微分方程与差分方程 {#sec-equations}

系统很少用其冲激响应来给定。电路产生微分方程；数字滤波器以差分方程的形式编程。**线性常系数微分方程**

$$
\sum_{k=0}^{N}a_k\frac{\dd^k y}{\dd t^k} = \sum_{k=0}^{M}b_k\frac{\dd^k x}{\dd t^k}
$$ {#eq-lccde}

本身并不定义一个系统：它的解含有来自齐次解的任意常数。我们需要一个附加条件，而使系统成为LTI且因果的条件是**初始松弛**：若$t < t_0$时$x(t) = 0$，则$t < t_0$时$y(t) = 0$。离散时间中的对应物是**线性常系数差分方程**

$$
\sum_{k=0}^{N}a_k\,y[n - k] = \sum_{k=0}^{M}b_k\,x[n - k],
$$ {#eq-lccde-dt}

当$a_0 \ne 0$时它可以**递推地**求解：$y[n] = \frac{1}{a_0}\big(\sum_k b_kx[n - k] - \sum_{k\ge1}a_ky[n - k]\big)$，每个新输出由过去的输出以及当前和过去的输入算出。数字滤波器正是这样实现的。

若$N = 0$，输出是最近$M + 1$个输入的加权和，且当$0 \le n \le M$时$h[n] = b_n/a_0$：这是**有限冲激响应（FIR）**系统。若$N \ge 1$，过去输出的反馈通常使冲激响应无限长：这是**无限冲激响应（IIR）**系统。

::: example 由差分方程求冲激响应 {#ex-difference}
求因果系统$y[n] - 0.5\,y[n-1] = x[n] + x[n-1]$的冲激响应。
::: solution
在$n < 0$时$h[n] = 0$的条件下运行递推式$h[n] = 0.5\,h[n-1] + \delta[n] + \delta[n-1]$：

$h[0] = 0 + 1 + 0 = 1$，$h[1] = 0.5 + 0 + 1 = 1.5$，$h[2] = 0.75$，$h[3] = 0.375$，此后每个样本都是前一个的一半。

封闭形式：由线性，仅对右端$\delta[n]$的响应为$g[n] = 0.5^nu[n]$，而$x[n-1]$项加上它的延迟副本，所以$h[n] = 0.5^nu[n] + 0.5^{n-1}u[n-1]$。当$n \ge 1$时这是$0.5^n + 2\cdot0.5^n = 3\cdot0.5^n$，与前面一样给出$h[1] = 1.5$。因此$h[n] = \delta[n] + 3(0.5)^nu[n-1]$，是一个IIR系统。它是稳定的：$\sum\lvert h\rvert = 1 + 3\cdot\sum_{n\ge1}0.5^n = 1 + 3 = 4$。
:::
:::

对连续时间系统，冲激响应可以由阶跃响应求出，而阶跃响应是一个普通的初值问题。对RC电路$\tau_c y' + y = x$，从松弛状态出发的阶跃响应为$s(t) = (1 - e^{-t/\tau_c})u(t)$，由[[#eq-step-response]]，$h(t) = s'(t) = \frac{1}{\tau_c}e^{-t/\tau_c}u(t)$，正如上面所用。对高阶方程，[[signals-systems/laplace-transform]]（以及[[circuits-2/laplace-circuit-analysis]]）中的拉普拉斯变换是高效的途径。

::: example 设计RC平滑滤波器 {#ex-rc-design}
要用$C = 100\,\mathrm{nF}$的RC低通滤波器平滑一个传感器输出，技术要求是阶跃响应在$1.0\,\mathrm{ms}$内达到终值的$90\%$（但滤波器应在允许范围内尽量慢，以尽可能多地平滑）。从E24系列（$\dots, 3.9, 4.3, 4.7, \dots\,\mathrm{k\Omega}$）中选择$R$，并给出所得的$90\%$时间。
::: solution
阶跃响应$1 - e^{-t/RC}$在$e^{-t/RC} = 0.1$时达到$0.9$，即在$t_{90} = RC\ln10 \approx 2.303\,RC$处。要求$t_{90} \le 1.0\,\mathrm{ms}$给出

$$
RC \le \frac{1.0\,\mathrm{ms}}{2.303} = 0.434\,\mathrm{ms},\qquad R \le \frac{0.434\times10^{-3}\,\mathrm{s}}{100\times10^{-9}\,\mathrm{F}} = 4.34\,\mathrm{k\Omega}.
$$

不超过$4.34\,\mathrm{k\Omega}$的最大E24值为$4.3\,\mathrm{k\Omega}$，得$\tau_c = 0.43\,\mathrm{ms}$，$t_{90} = 2.303\times0.43\,\mathrm{ms} = 0.990\,\mathrm{ms}$。考虑电容$5\%$的容差与电阻$1\%$的容差，最坏情况为$0.990\times1.05\times1.01 \approx 1.05\,\mathrm{ms}$，恰好不满足要求：谨慎的设计者会降到$3.9\,\mathrm{k\Omega}$（标称$t_{90} = 0.898\,\mathrm{ms}$，最坏情况$0.952\,\mathrm{ms}$）。
:::
:::

::: application 卷积混响与FIR滤波器
卷积混响插件存储一段实测的房间冲激响应，通常长$2$到$5\,\mathrm{s}$，在$48\,\mathrm{kHz}$下约为$10^5$到$2.4\times10^5$个样本，并把干声音频与它做卷积。直接计算时，每个输出样本需要$10^5$次乘加，每个声道每秒约$5\times10^9$次，这就是实际实现采用[[dsp]]中基于FFT的快速卷积的原因。同样的卷积和，配上几十到几百个抽头，就是每个音频编解码器、调制解调器和软件无线电核心中的FIR滤波器。
:::

## 后续内容

卷积是LTI系统发挥作用的方式，但直接计算它很费力，而且它掩盖了对滤波器最有用的描述，即滤波器对每个频率的作用。[[signals-systems/fourier-series]]与[[signals-systems/fourier-transform]]利用[[#thm-eigen]]以乘法代替卷积，[[signals-systems/laplace-transform]]与[[signals-systems/z-transform]]则对微分方程与差分方程做同样的事，把它们化为代数。稳定性条件[[#eq-stability]]将以对极点位置的条件的形式再次出现。

::: history
卷积形式的积分在18世纪欧拉（Euler）与拉普拉斯（Laplace）的工作中以及傅里叶（Fourier）对热的分析（1822）中就已出现。让-马里·杜阿梅尔（Jean-Marie Duhamel）1833年关于边界条件随时间变化的热传导的论文给出了叠加原理，工程师至今仍称之为**杜阿梅尔积分**：对变化输入的响应是阶跃响应的积分。在电气工程中，约翰·R·卡森（John R. Carson）的《电路理论与运算微积分》（*Electric Circuit Theory and the Operational Calculus*，1926）系统地使用叠加积分，为亥维赛（Heaviside）的方法奠定了坚实的基础。德文名称*Faltung*（“折叠”）令人想起翻转平移中的翻转；英文术语“convolution”在20世纪中叶成为标准用语。
:::

::: summary
- LTI系统的冲激响应$h$完全确定了它：$y = x * h$，其中$y[n] = \sum_k x[k]h[n - k]$或$y(t) = \int x(\tau)h(t - \tau)\,\dd\tau$。
- 用翻转平移法计算卷积；积分限取自支撑的重叠部分，它随$t$变化。
- 卷积满足交换律、结合律与分配律，单位元为$\delta$：LTI系统的级联可交换，合并为$h_1 * h_2$；并联系统合并为$h_1 + h_2$。
- 阶跃响应是冲激响应的累积积分（累加和）。
- LTI系统是因果的，当且仅当$h$在负时间为零；是BIBO稳定的，当且仅当$h$绝对可积（绝对可和）。
- $e^{st}$与$z^n$是特征函数：输出为$H(s)e^{st}$或$H(z)z^n$，这是一切变换方法的基础。
- 初始松弛的微分方程与差分方程定义因果LTI系统；没有输出反馈的差分方程是FIR的，有反馈的通常是IIR的。
:::

## 习题

::: exercise 手算卷积 {level=1}
计算$\{\underline{1}, 1, 1, 1\} * \{\underline{1}, 1, 1\}$，并检验其长度与和。
::: solution
$y = \{\underline{1}, 2, 3, 3, 2, 1\}$。长度$4 + 3 - 1 = 6$；和$12 = 4\cdot3$。两个矩形的卷积给出梯形（长度相等时为三角形）。
:::
:::

::: exercise 由冲激响应判断稳定性 {level=1}
下列冲激响应中哪些描述BIBO稳定的系统？哪些是因果的？(a) $h[n] = 0.9^n u[n]$；(b) $h[n] = 1.1^{n}u[-n]$；(c) $h(t) = e^{-2t}\cos(5t)u(t)$；(d) $h(t) = u(t) - u(t - 3)$；(e) $h(t) = \frac{1}{1+t}u(t)$。
::: solution
(a) 因果；稳定（$\sum 0.9^n = 10$）。(b) 当$n \le 0$时$h[n] = 1.1^{n}$，它在$n \to -\infty$时衰减：非因果；稳定（$\sum_{n\le0}1.1^{n} = 1/(1 - 1/1.1) = 11$）。(c) 因果；稳定（$\int\lvert h\rvert \le \int_0^\infty e^{-2t}\,\dd t = 0.5$）。(d) 因果；稳定（$\int\lvert h\rvert = 3$）。(e) 因果；不稳定，因为$\int_0^\infty\frac{\dd t}{1+t}$以对数方式发散，尽管$h(t) \to 0$。
:::
:::

::: exercise RC电路在某一时刻的阶跃响应 {level=1 check="1 - exp(-2)"}
$\tau_c = 1\,\mathrm{ms}$的RC电路由单位阶跃驱动。在$t = 2\,\mathrm{ms}$时输出是多少（以伏计，阶跃为$1\,\mathrm{V}$）？
::: solution
$s(t) = 1 - e^{-t/\tau_c}$，所以$s(2\,\mathrm{ms}) = 1 - e^{-2} \approx 0.865\,\mathrm{V}$。
:::
:::

::: exercise 两个指数信号的卷积 {level=2 check="exp(-1) - exp(-2)"}
对$a \ne b$求$y(t) = e^{-at}u(t) * e^{-bt}u(t)$，并对$a = 1\,\mathrm{s^{-1}}$、$b = 2\,\mathrm{s^{-1}}$在$t = 1\,\mathrm{s}$处求值。
::: solution
当$t > 0$时：$y(t) = \int_0^t e^{-a\tau}e^{-b(t - \tau)}\,\dd\tau = e^{-bt}\int_0^t e^{(b - a)\tau}\,\dd\tau = e^{-bt}\frac{e^{(b-a)t} - 1}{b - a} = \frac{e^{-at} - e^{-bt}}{b - a}$，当$t < 0$时$y = 0$。取$a = 1$，$b = 2$，$t = 1$：$y = e^{-1} - e^{-2} \approx 0.2325$。这是两级RC电路经缓冲器隔开后级联的冲激响应。
:::
:::

::: exercise 级联与并联 {level=2}
冲激响应为$h_1[n] = \delta[n] - \delta[n-1]$与$h_2[n] = u[n]$的两个系统级联。求总的冲激响应并解释结果。再求它们并联时的冲激响应。
::: solution
级联：$h_1 * h_2 = u[n] - u[n-1] = \delta[n]$。一阶差分与累加器互为逆系统（见[[signals-systems/systems]]）。并联：$h_1 + h_2 = \delta[n] - \delta[n-1] + u[n]$。逐样本看：在$n = 0$处为$1 + 1 = 2$；在$n = 1$处为$-1 + 1 = 0$；当$n \ge 2$时为$1$。所以并联响应为$\{\underline{2}, 0, 1, 1, 1, \dots\} = 2\delta[n] + u[n-2]$。
:::
:::

::: exercise 滑动平均哼声滤波器 {level=2 check="20"}
以$f_s = 1\,\mathrm{kHz}$采样的传感器信号受到$50\,\mathrm{Hz}$哼声的污染。滑动平均$y[n] = \frac1M\sum_{k=0}^{M-1}x[n-k]$能去除任何以$M$为周期且均值为零的信号。能去除哼声的最小$M$是多少？滤波器的阶跃响应达到终值的延迟是多少？
::: solution
采样后的哼声周期为$f_s/50 = 20$个样本，而周期为$20$、均值为零的信号任意$20$个相邻样本之和为零。所以$M = 20$。阶跃响应$s[n] = \sum_{k=0}^{n}h[k]$在$n = 0, \dots, 19$上从$1/20$线性上升到$1$，经过$19$个样本即$19\,\mathrm{ms}$达到终值（$40$、$60$、……也能去除哼声，但延迟更长）。
:::
:::

::: exercise 二阶递推的冲激响应 {level=2}
求$y[n] = y[n-1] - 0.5\,y[n-2] + x[n]$（假设为因果的）的冲激响应的前五个样本。该系统是FIR还是IIR？（其稳定性在[[signals-systems/z-transform]]中解决。）
::: solution
$h[0] = 1$，$h[1] = 1$，$h[2] = 1 - 0.5 = 0.5$，$h[3] = 0.5 - 0.5 = 0$，$h[4] = 0 - 0.25 = -0.25$，然后$h[5] = -0.25$，$h[6] = -0.125$，……IIR：反馈使它以衰减振荡的形式永远持续下去（样本为$(1/\sqrt2)^n$乘以一个周期为$8$的正弦）。
:::
:::

::: exercise 绝对可积的必要性 {level=3}
通过构造一个在$t = 0$处使输出无界的有界输入，直接证明$h(t) = \frac{\sin t}{t}$的连续时间系统不是BIBO稳定的。可以利用$\int_0^\infty\lvert\sin t\rvert/t\,\dd t$发散这一事实。
::: hint
仿照[[#thm-lti-props]]中必要性部分：取$x(t) = \operatorname{sgn}(h(-t))$。
:::
::: solution
取$x(t) = \operatorname{sgn}\big(\sin(-t)/(-t)\big) = \operatorname{sgn}(\sin t/t)$，它以$1$为界。则$y(0) = \int h(\tau)x(-\tau)\,\dd\tau = \int\frac{\sin\tau}{\tau}\operatorname{sgn}\frac{\sin\tau}{\tau}\,\dd\tau = \int_{-\infty}^\infty\frac{\lvert\sin\tau\rvert}{\lvert\tau\rvert}\,\dd\tau = \infty$。积分发散，因为在每个区间$[k\pi, (k+1)\pi]$上被积函数至少为$\lvert\sin\tau\rvert/((k+1)\pi)$，其积分为$2/((k+1)\pi)$，而$\sum 1/(k+1)$发散。这个$h$（相差一个比例因子）就是理想低通滤波器的冲激响应：它的能量有限，但不绝对可积，所以理想低通滤波器不是BIBO稳定的。
:::
:::

::: exercise 设计两抽头均衡器 {level=3}
某信道的冲激响应为$h[n] = \delta[n] + 0.5\,\delta[n-1]$。(a) 求精确的因果逆系统$h_i[n]$，并证明它是稳定的。(b) 设计者把它截断为FIR滤波器$g[n] = \delta[n] - 0.5\,\delta[n-1] + 0.25\,\delta[n-2]$。计算$h * g$以及残余码间干扰的大小（$n = 0$以外最大的非零样本）。
::: hint
用[[#ex-echo]]，取$N = 1$。
:::
::: solution
(a) 由[[#ex-echo]]，取$\alpha = 0.5$，$N = 1$：$h_i[n] = (-0.5)^nu[n]$，$\sum\lvert h_i\rvert = 2$，稳定。

(b) $h * g = \{1, -0.5 + 0.5, 0.25 - 0.25, 0.125\} = \{\underline{1}, 0, 0, 0.125\}$。残余干扰是三步之后的一个大小为$0.125$的样本，而均衡前为$0.5$，减小为四分之一（振幅上减小12 dB）。截断逆系统每多一个抽头，它就再减半。
:::
:::
