以相同的音高——比如$440\,\mathrm{Hz}$——敲响音叉、拉响小提琴弦，你听到的是同一个音符，却是两种截然不同的声音。示波器揭示了原因：音叉产生近乎完美的正弦波，而小提琴的波形是一种参差的、类似锯齿波的形状，每秒重复$440$次。二者周期相同，但小提琴的波形还含有$880$、$1320$、$1760\,\mathrm{Hz}$等处的分量，即**谐波**，它们的相对强度就是乐器的音色。同样的分解告诉电力工程师整流器电流会使电网畸变多少，告诉无线电工程师时钟信号会辐射哪些频率，告诉滤波器设计者方波经过低通滤波器后会变成什么样子。

**傅里叶级数**把周期信号写成成谐波关系的复指数信号之和。其数学内容——正交性、收敛性与吉布斯现象——在数学图谱的[傅里叶级数](/a/maths/lesson.php?c=pde&l=fourier-series)一课中展开；这里我们采取工程的视角。我们以信号与系统中通用的指数形式建立级数，计算标准波形的频谱，推导能节省工作量的性质，而最重要的是，利用[[signals-systems/convolution]]中的特征函数性质，求出任何LTI系统对任何周期输入的响应：逐个谐波地求。最后讨论离散时间傅里叶级数，它是一个有限和，也是DFT的出发点。

## 指数形式的傅里叶级数 {#sec-ctfs}

设$x(t)$是周期信号，基波周期为$T_0$，基波频率为$\omega_0 = 2\pi/T_0$。成谐波关系的指数信号$e^{jk\omega_0 t}$，$k = 0, \pm1, \pm2, \dots$，周期都是$T_0$，它们的任何组合也是如此。傅里叶分析的论断是，反过来，基本上每个周期信号都是这样的组合。

::: definition 连续时间傅里叶级数 {#def-ctfs}
周期为$T_0 = 2\pi/\omega_0$的周期信号$x(t)$的**傅里叶级数**为

$$
x(t) = \sum_{k=-\infty}^{\infty} a_k\,e^{jk\omega_0 t}\qquad\text{（综合式）},
$$ {#eq-synthesis}

其**傅里叶系数**为

$$
a_k = \frac{1}{T_0}\int_{T_0} x(t)\,e^{-jk\omega_0 t}\,\dd t\qquad\text{（分析式）},
$$ {#eq-analysis}

其中$\int_{T_0}$表示在任一长度为$T_0$的区间上积分。$k = 0$的项是**直流分量**$a_0$，即$x$的平均值；$k = \pm1$的项构成**基波**；$k = \pm N$的项构成**$N$次谐波**。以$k\omega_0$为横轴画出的集合$\{a_k\}$就是$x$的**频谱**。
:::

::: theorem 正交性与系数公式 {#thm-coefficients}
各谐波在一个周期上正交：

$$
\frac{1}{T_0}\int_{T_0}e^{jk\omega_0 t}\,e^{-jm\omega_0 t}\,\dd t = \begin{cases}1, & k = m,\\ 0, & k \ne m.\end{cases}
$$ {#eq-orthogonality}

因此，若$x(t)$由[[#eq-synthesis]]给出（且级数可以逐项积分），则其系数由[[#eq-analysis]]给出。
:::

::: proof
当$k = m$时被积函数为$1$。当$k \ne m$时它是$e^{j(k-m)\omega_0 t}$，而$\int_0^{T_0}e^{j(k-m)\omega_0t}\,\dd t = \big[e^{j(k-m)\omega_0t}/(j(k-m)\omega_0)\big]_0^{T_0} = 0$，因为$(k - m)\omega_0T_0 = 2\pi(k - m)$，且$e^{j2\pi(k-m)} = 1$。现在把[[#eq-synthesis]]乘以$e^{-jm\omega_0t}$，在一个周期上积分并除以$T_0$：每个$k \ne m$的项都消失，$k = m$的项留下$a_m$。
:::

从几何上看，[[#eq-analysis]]度量的是$x$中含有多少“方向”$e^{jk\omega_0t}$，正如与单位向量做点积能提取一个分量。可以把这个积分看作一个相关器：把信号乘以一个以$-k\omega_0$旋转的参考信号，再求平均。只有以$+k\omega_0$旋转的分量能在平均中幸存。锁相放大器与[[communication-systems]]中的接收机正是在硬件中这样做的。

### 实信号与三角形式

若$x(t)$是实的，对[[#eq-analysis]]取共轭可知$a_{-k} = a_k^*$：系数具有**共轭对称性**，所以$\lvert a_k\rvert$是$k$的偶函数，$\angle a_k$是奇函数。把$\pm k$两项配对，并写$a_k = \lvert a_k\rvert e^{j\theta_k}$，得到**幅度–相位形式**

$$
x(t) = a_0 + \sum_{k=1}^{\infty}2\lvert a_k\rvert\cos(k\omega_0t + \theta_k),
$$ {#eq-amp-phase}

所以$k$次谐波是振幅为$2\lvert a_k\rvert$、相位为$\theta_k$的正弦信号：$k$次谐波的相量是$2a_k$。若写$a_k = \tfrac12(B_k - jC_k)$，则得到许多数学教材所用的**三角形式**$x(t) = a_0 + \sum_{k\ge1}\big(B_k\cos k\omega_0t + C_k\sin k\omega_0t\big)$，其中$B_k = \frac{2}{T_0}\int x\cos k\omega_0t\,\dd t$，$C_k = \frac{2}{T_0}\int x\sin k\omega_0t\,\dd t$。偶信号有$C_k = 0$（$a_k$为实数），奇信号有$B_k = 0$且$a_0 = 0$（$a_k$为纯虚数）。

::: warning 双边振幅与单边振幅
在指数形式中，每个实谐波被分在$k$与$-k$两处，所以$\lvert a_k\rvert$是$k$次谐波振幅的**一半**：$A\cos(\omega_0t)$的$a_{\pm1} = A/2$。频谱分析仪显示的是单边振幅（$2\lvert a_k\rvert$），或者更常见的是以$\mathrm{dBV}$或$\mathrm{dBm}$表示的有效值（$\sqrt2\lvert a_k\rvert$）。在把计算出的频谱与测得的频谱相比较之前，先核对各自采用的是哪种约定。
:::

## 标准波形的频谱 {#sec-standard}

::: example 方波 {#ex-square}
求周期为$T_0$的方波的傅里叶级数，该方波在$0 < t < T_0/2$上等于$+A$，在$-T_0/2 < t < 0$上等于$-A$。
::: solution
平均值为零，所以$a_0 = 0$。对$k \ne 0$，利用$\omega_0T_0 = 2\pi$，

$$
a_k = \frac{A}{T_0}\left[\int_0^{T_0/2}e^{-jk\omega_0t}\,\dd t - \int_{-T_0/2}^{0}e^{-jk\omega_0t}\,\dd t\right] = \frac{A}{T_0}\cdot\frac{(1 - e^{-jk\pi}) - (e^{jk\pi} - 1)}{jk\omega_0} = \frac{A\,(1 - (-1)^k)}{jk\pi}.
$$

所以偶数$k$时$a_k = 0$，奇数$k$时$a_k = \dfrac{2A}{jk\pi}$。通过[[#eq-amp-phase]]把$\pm k$配对（或直接由$a_ke^{jk\omega_0t} + a_{-k}e^{-jk\omega_0t} = \frac{4A}{k\pi}\sin k\omega_0t$）：

$$
x(t) = \frac{4A}{\pi}\left(\sin\omega_0t + \frac13\sin3\omega_0t + \frac15\sin5\omega_0t + \cdots\right).
$$

基波振幅为$4A/\pi \approx 1.27A$，比方波本身还大；只出现奇次谐波（这是半波对称性$x(t + T_0/2) = -x(t)$的结果）；谐波振幅按$1/k$下降，下降得很慢，因为波形有跳变。
:::
:::

下图用谐波合成方波。注意每个跳变附近的过冲。

::: widget fourier
wave: square
terms: 5
caption: 方波级数的部分和。增加项数：逼近在各处都变好，只有跳变附近例外，那里约为跳变高度$9\%$的过冲向跳变处靠近，但从不缩小。这就是吉布斯现象。系数图显示了奇次谐波按$1/k$的衰减。
:::

::: theorem 傅里叶级数的收敛性（狄利克雷条件） {#thm-dirichlet}
设$x(t)$在一个周期上绝对可积，只有有限个极大值与极小值，只有有限个间断点且每个都是有限跳变。则傅里叶级数在$x$的每个连续点处收敛于$x(t)$，在每个跳变处收敛于中点$\tfrac12[x(t^-) + x(t^+)]$。若$x$只是在一个周期上能量有限，则级数在均方意义下收敛：误差在一个周期上的能量趋于零。
:::

证明是分析学中的标准内容；见上面引用的数学图谱课程。由物理信号发生器产生的每个信号都满足这些条件。在跳变附近，无论$N$多大，部分和$\sum_{\lvert k\rvert\le N}$都会过冲约为跳变的$8.95\%$；过冲区域只是变得更窄。对振幅为$1$（跳变为$2$）的方波，部分和的峰值约为$1.179$。用工程的话来说，截断的频谱——任何带限信道交付的正是这样的频谱——会在每个边沿产生**振铃**。

::: example 矩形脉冲串 {#ex-pulse-train}
时钟或雷达发射机产生高度为$1$、脉冲宽度为$2T_1$、周期为$T_0$的脉冲串：当$\lvert t\rvert < T_1$时$x(t) = 1$，当$T_1 < \lvert t\rvert < T_0/2$时为$0$，周期重复。求其傅里叶系数，并描述**占空比**$d = 2T_1/T_0 = 25\%$时的频谱。
::: solution
$a_0 = \frac{1}{T_0}\int_{-T_1}^{T_1}\dd t = \frac{2T_1}{T_0} = d$。对$k \ne 0$，

$$
a_k = \frac{1}{T_0}\int_{-T_1}^{T_1}e^{-jk\omega_0t}\,\dd t = \frac{1}{T_0}\cdot\frac{e^{jk\omega_0T_1} - e^{-jk\omega_0T_1}}{jk\omega_0} = \frac{2\sin(k\omega_0T_1)}{k\omega_0T_0} = \frac{\sin(k\omega_0T_1)}{k\pi}.
$$

由于$\omega_0T_1 = \pi d$，这就是$a_k = d\,\dfrac{\sin(\pi kd)}{\pi kd}$：**sinc包络**$d\,\sin(\pi fd T_0)/(\pi fdT_0)$在谐波频率处的采样值。系数是实数，因为脉冲串是偶信号。

对$d = 0.25$：$a_0 = 0.25$，$a_{\pm1} = 0.225$，$a_{\pm2} = 0.159$，$a_{\pm3} = 0.075$，$a_{\pm4} = 0$，$a_{\pm5} = -0.045$，$a_{\pm6} = -0.053$，$a_{\pm7} = -0.032$，$a_{\pm8} = 0$。每逢第四次谐波就缺失，在那里包络在$f = 1/(2T_1)$处过零，包络的第一瓣覆盖$\lvert f\rvert < 1/(2T_1)$。更窄的脉冲把第一个零点向外推：脉冲越短，频谱越宽。持续时间与带宽之间的这种反比关系在[[signals-systems/fourier-transform]]中反复出现。
:::
:::

::: widget plot
f: if(abs(x) < 0.001, d, sin(pi*x*d)/(pi*x))
x: -20, 20
y: -0.15, 0.55
sliders: d=0.25:0.05:0.5:0.01
labels: a(k)
hlines: 0
caption: 脉冲串系数的sinc包络$a(k) = \sin(\pi kd)/(\pi k)$，以谐波次数$k$为横轴画出；实际的系数是它在整数处的值。减小占空比$d$：包络变平变宽，于是能量分散到更多谐波上，零点落在$k = 1/d$的倍数处。
:::

## 性质 {#sec-properties}

实际中遇到的大多数周期信号的系数，都可以由少数几个已知级数和下面的性质求得，无需积分。对周期同为$T_0$的两个信号，我们记$x(t) \leftrightarrow a_k$与$y(t) \leftrightarrow b_k$。

::: theorem 连续时间傅里叶级数的性质 {#thm-fs-props}
1. **线性：**$Ax(t) + By(t) \leftrightarrow Aa_k + Bb_k$。
2. **时移：**$x(t - t_0) \leftrightarrow e^{-jk\omega_0t_0}a_k$；模不变，$k$次谐波的相位移动$-k\omega_0t_0$。
3. **时间反转：**$x(-t) \leftrightarrow a_{-k}$。
4. **微分：**$\dfrac{\dd x}{\dd t} \leftrightarrow jk\omega_0\,a_k$。
5. **积分**（若$a_0 = 0$）：对$k \ne 0$，$\displaystyle\int_{-\infty}^{t}x(\tau)\,\dd\tau \leftrightarrow \frac{a_k}{jk\omega_0}$。
6. **帕塞瓦尔关系：**$\displaystyle\frac{1}{T_0}\int_{T_0}\lvert x(t)\rvert^2\,\dd t = \sum_{k=-\infty}^{\infty}\lvert a_k\rvert^2$。
:::

::: proof
(2) $\frac{1}{T_0}\int x(t - t_0)e^{-jk\omega_0t}\,\dd t$；代换$\tau = t - t_0$得$e^{-jk\omega_0t_0}\frac{1}{T_0}\int x(\tau)e^{-jk\omega_0\tau}\,\dd\tau$。(3) 类似地用$\tau = -t$。(4) 对[[#eq-synthesis]]逐项求导。(5) 是把(4)反过来读；条件$a_0 = 0$保证积分是周期的。(6) 写出$\lvert x\rvert^2 = x\,x^* = \sum_k\sum_m a_ka_m^*e^{j(k-m)\omega_0t}$，在一个周期上求平均：由[[#eq-orthogonality]]，只有$k = m$的项幸存。
:::

帕塞瓦尔关系是说，**平均功率等于各谐波功率之和**：各谐波正交，所以它们的功率相加而没有交叉项。微分性质解释了频谱衰减的速率：有跳变的信号$a_k \sim 1/k$；连续但斜率有跳变的信号，例如三角波，$a_k \sim 1/k^2$；光滑性每提高一阶，就再多一个因子$k$。

::: example 由方波得到三角波 {#ex-triangle}
用积分性质求三角波的傅里叶级数，该三角波由对[[#ex-square]]中的方波（取$A = 1$）积分并去掉平均值得到。
::: solution
方波在奇数$k$时$a_k = 2/(jk\pi)$，$a_0 = 0$。其积分的系数在奇数$k$时为$a_k/(jk\omega_0) = 2/(jk\pi\cdot jk\omega_0) = -2/(\pi\omega_0k^2)$，在偶数$k \ne 0$时为$0$；直流项单独确定，我们把它去掉。所以零均值三角波为

$$
x_{\triangle}(t) = -\frac{4}{\pi\omega_0}\left(\cos\omega_0t + \frac{1}{9}\cos3\omega_0t + \frac{1}{25}\cos5\omega_0t + \cdots\right).
$$

它是偶信号，所以只出现余弦；它是连续的，所以系数按$1/k^2$下降。它在$t = 0$处的峰值为$-\frac{4}{\pi\omega_0}\cdot\frac{\pi^2}{8} = -\frac{\pi}{2\omega_0} = -T_0/4$，这与从一段上升斜坡的中点出发对$-1$积分四分之一周期的结果一致。（著名的和式$\sum_{k\text{ 为奇数}}1/k^2 = \pi^2/8$由对方波应用帕塞瓦尔关系得到。）
:::
:::

::: example 方波的总谐波失真 {#ex-thd}
某逆变器产生方波输出电压。其**总谐波失真**定义为$\mathrm{THD} = \sqrt{\sum_{k\ge2}V_k^2}\,/\,V_1$，即全部谐波的有效值相对于基波有效值之比。求它。
::: solution
由帕塞瓦尔关系，振幅为$A$的方波功率为$A^2$，而基波（振幅$4A/\pi$）携带$\frac12(4A/\pi)^2 = 8A^2/\pi^2$。因此谐波携带$A^2 - 8A^2/\pi^2$，于是

$$
\mathrm{THD} = \sqrt{\frac{A^2 - 8A^2/\pi^2}{8A^2/\pi^2}} = \sqrt{\frac{\pi^2}{8} - 1} \approx 0.483 = 48.3\%.
$$

不需要任何无穷求和。这样的波形不能用来驱动大多数电网设备，这就是逆变器采用脉宽调制和输出滤波器把THD压到百分之几以下的原因（[[power-electronics]]）。
:::
:::

::: quiz
某周期信号的傅里叶系数为$a_0 = 2$，$a_{\pm1} = 1$，$a_{\pm3} = \pm j/2$（即$a_3 = j/2$，$a_{-3} = -j/2$），其余均为零。它的平均功率是多少？
- [ ] $3.5$
- [x] $6.5$
- [ ] $4.25$
- [ ] $9$
::: solution
由帕塞瓦尔关系，$P = \sum\lvert a_k\rvert^2 = 4 + 1 + 1 + \tfrac14 + \tfrac14 = 6.5$。写成实形式，该信号为$2 + 2\cos\omega_0t - \sin3\omega_0t$，功率为$4 + \frac{2^2}{2} + \frac{1^2}{2} = 6.5$，理应如此。
:::
:::

## 周期输入下的LTI系统 {#sec-lti}

回报在这里。由[[signals-systems/convolution#thm-eigen]]，冲激响应为$h(t)$的LTI系统对$e^{jk\omega_0t}$的响应为$H(jk\omega_0)\,e^{jk\omega_0t}$，其中$H(j\omega) = \int h(t)e^{-j\omega t}\,\dd t$是它的**频率响应**。其余的事由线性完成。

::: theorem LTI系统对周期输入的响应 {#thm-lti-periodic}
若把$x(t) = \sum_k a_ke^{jk\omega_0t}$施加于频率响应为$H(j\omega)$的稳定LTI系统，则输出是同周期的周期信号，并且

$$
y(t) = \sum_{k=-\infty}^{\infty}a_k\,H(jk\omega_0)\,e^{jk\omega_0t},\qquad\text{即}\qquad b_k = H(jk\omega_0)\,a_k.
$$ {#eq-lti-periodic}
:::

每个谐波都乘以频率响应在其自身频率处的值：振幅按$\lvert H(jk\omega_0)\rvert$缩放，相位移动$\angle H(jk\omega_0)$。没有谐波被创造或搬移；LTI系统只能重塑给它的频谱。（与之相反，非线性系统会产生新的谐波，例如[[signals-systems/systems]]中的限幅器。）这是稳态响应；输入接通后逐渐消失的暂态是[[signals-systems/laplace-transform]]的任务。对电路而言，$H(j\omega)$就是[[circuits-2/frequency-response]]中的相量传递函数。

::: example 方波通过RC低通滤波器 {#ex-rc-square}
振幅为$1\,\mathrm{V}$的$1\,\mathrm{kHz}$方波驱动一个$\tau_c = RC = 1\,\mathrm{ms}$的RC低通滤波器，$H(j\omega) = 1/(1 + j\omega\tau_c)$。求输出中基波与三次谐波的振幅和相位。
::: solution
$\omega_0 = 2\pi\times10^3\,\mathrm{rad/s}$，所以$\omega_0\tau_c = 2\pi \approx 6.283$。输入谐波的振幅为$4/(k\pi)\,\mathrm{V}$。

基波：$\lvert H(j\omega_0)\rvert = 1/\sqrt{1 + (2\pi)^2} = 1/6.362 = 0.157$，$\angle H = -\arctan(2\pi) = -81.0^\circ$。输出振幅为$1.273 \times 0.157 = 0.200\,\mathrm{V}$。

三次谐波：$3\omega_0\tau_c = 6\pi = 18.85$，$\lvert H\rvert = 1/\sqrt{1 + 18.85^2} = 0.0530$，$\angle H = -87.0^\circ$。输入振幅为$4/(3\pi) = 0.424\,\mathrm{V}$，输出为$0.0225\,\mathrm{V}$。

相对于基波，三次谐波在输入端为$1/3 = 33\%$，在输出端为$0.0225/0.200 = 11.2\%$。截止频率$1/(2\pi\tau_c) = 159\,\mathrm{Hz}$远低于$1\,\mathrm{kHz}$，所以滤波器近似为积分器（$H \approx 1/(j\omega\tau_c)$），输出是峰值为$T_0/(4\tau_c) = 0.25\,\mathrm{V}$（在此近似下）的小三角波，与[[#ex-triangle]]一致。
:::
:::

::: widget plot
f: sum((4/(pi*(2*k + 1)))*(sin((2*k + 1)*x) - (2*k + 1)*w*cos((2*k + 1)*x))/(1 + ((2*k + 1)*w)^2), k, 0, 60); sum((4/(pi*(2*k + 1)))*sin((2*k + 1)*x), k, 0, 60)
x: 0, 4pi
y: -1.4, 1.4
sliders: w=0.3:0:5:0.02
piticks: true
labels: y(t); x(t)
caption: 方波（橙色，周期为$2\pi$）通过RC低通滤波器，由$b_k = a_k/(1 + jk\omega_0\tau_c)$用$61$个奇次谐波逐个谐波地算出。滑块是$\omega_0\tau_c$。在$0$附近滤波器让一切通过，输出就是方波（带有截断引起的吉布斯波纹）；在$1$附近出现熟悉的指数充放电；取较大值时输出是小三角波，因为每个谐波都被积分了。
:::

::: quiz
一个含有$1$、$3$和$5\,\mathrm{kHz}$谐波的周期信号施加于稳定的LTI系统。稳态输出中可能出现哪些频率？
- [ ] 任何频率，取决于系统
- [x] 只有$1$、$3$和$5\,\mathrm{kHz}$（有些可能被衰减为零）
- [ ] $1$、$3$、$5\,\mathrm{kHz}$及其和频与差频
- [ ] 只有基波$1\,\mathrm{kHz}$
::: solution
由[[#thm-lti-periodic]]，每个输出系数为$b_k = H(jk\omega_0)a_k$，所以输出谐波只能在输入有谐波之处非零。和频与差频（互调产物）是**非线性**系统的标志；在测得的输出中发现它们，是检验非线性的标准方法。
:::
:::

[[#eq-lti-periodic]]中隐藏着一条设计经验：要相对于基波抑制某个谐波，滤波器的增益必须在两个频率之间下降，而能下降多快由它的阶数决定。

::: example 设计滤波器净化方波 {#ex-design-square}
要用单节RC低通把微控制器输出的$1\,\mathrm{kHz}$、$\pm5\,\mathrm{V}$方波变成测试单音。技术要求是：在输出端，三次谐波振幅至多为基波的$15\%$。取$C = 10\,\mathrm{nF}$，从E24系列中选择$R$，并求输出基波。任何单节RC所能达到的最佳比值是多少？
::: solution
令$r = \omega_0\tau_c$。输入中三次谐波与基波之比为$1/3$，所以输出之比为

$$
\rho(r) = \frac13\cdot\frac{\lvert H(j3\omega_0)\rvert}{\lvert H(j\omega_0)\rvert} = \frac13\sqrt{\frac{1 + r^2}{1 + 9r^2}}.
$$

它从$r = 0$时的$1/3$下降，当$r \to \infty$时趋于$1/9 \approx 11.1\%$，所以$15\%$的要求可以达到，但余量不大。令$\rho = 0.15$：$(1 + r^2) = 9(0.0225)(1 + 9r^2) = 0.2025 + 1.8225r^2$，所以$r^2 = 0.7975/0.8225$，$r = 0.985$。我们需要$r \ge 0.985$，即$\tau_c \ge 0.985/(2\pi\times10^3) = 0.157\,\mathrm{ms}$，$R \ge 0.157\,\mathrm{ms}/10\,\mathrm{nF} = 15.7\,\mathrm{k\Omega}$。选$R = 16\,\mathrm{k\Omega}$。

于是$\tau_c = 0.16\,\mathrm{ms}$，$r = 1.005$，$\rho = 14.9\%$，截止频率为$f_c = 1/(2\pi\tau_c) = 995\,\mathrm{Hz}$。输出基波振幅为$\frac{4\times5}{\pi}\cdot\frac{1}{\sqrt{1 + r^2}} = 6.366/1.418 = 4.49\,\mathrm{V}$，滞后$45.2^\circ$。

极限$1/9$是根本性的：一阶滤波器的幅度至多按$1/\omega$下降（$-20\,\mathrm{dB/decade}$），所以它只能把方波的$1/k$衰减改善到$1/k^2$。要得到更纯净的单音，需用二阶或更高阶的滤波器（[[circuits-2/filters]]），或者更好的办法是从谐波较弱的波形出发。
:::
:::

## 离散时间傅里叶级数 {#sec-dtfs}

周期为$N$的周期序列由$N$个数确定，所以它应当只需要$N$个谐波。的确，由[[signals-systems/signals#thm-dt-sinusoid]]，离散时间指数信号$e^{jk(2\pi/N)n}$关于$k$以$N$为周期重复：$e^{j(k+N)(2\pi/N)n} = e^{jk(2\pi/N)n}$。互不相同的谐波只有$N$个。

::: definition 离散时间傅里叶级数 {#def-dtfs}
周期为$N$、$\omega_0 = 2\pi/N$的序列$x[n]$具有**离散时间傅里叶级数**

$$
x[n] = \sum_{k=\langle N\rangle}a_k\,e^{jk\omega_0n},\qquad a_k = \frac{1}{N}\sum_{n=\langle N\rangle}x[n]\,e^{-jk\omega_0n},
$$ {#eq-dtfs}

其中$\sum_{k=\langle N\rangle}$表示对任意$N$个相继整数求和。系数本身也是周期的，$a_{k+N} = a_k$。
:::

与连续时间级数不同，这里不存在收敛性问题：两个和都是有限的，[[#eq-dtfs]]这一对公式是$N$个样本与$N$个系数之间精确、可逆的线性映射。证明依据离散正交性：当$k \equiv m \pmod N$时$\frac1N\sum_{n=0}^{N-1}e^{j(k-m)\omega_0n} = 1$，否则为$0$，这是一个有限几何级数。相差因子$1/N$，$a_k$就是FFT所计算的**离散傅里叶变换**（[[dsp]]）。帕塞瓦尔关系写作$\frac1N\sum_{n=\langle N\rangle}\lvert x[n]\rvert^2 = \sum_{k=\langle N\rangle}\lvert a_k\rvert^2$，离散时间LTI系统对周期输入的响应与[[#thm-lti-periodic]]一样，为$b_k = H(e^{jk\omega_0})\,a_k$，其中离散时间频率响应$H(e^{j\omega}) = \sum_nh[n]e^{-j\omega n}$见[[signals-systems/discrete-time-fourier]]。

::: example 短周期脉冲的DTFS {#ex-dtfs}
求周期$N = 4$、一个周期内取值为$x[0] = 1$、$x[1] = 1$、$x[2] = 0$、$x[3] = 0$的序列的DTFS系数，并验证帕塞瓦尔关系。
::: solution
$\omega_0 = \pi/2$时$e^{-jk\omega_0n} = (-j)^{kn}$，且只有$n = 0, 1$有贡献：$a_k = \frac14\big(1 + (-j)^k\big)$。

- $a_0 = \frac14(1 + 1) = 0.5$（平均值）。
- $a_1 = \frac14(1 - j) = 0.25 - 0.25j$。
- $a_2 = \frac14(1 - 1) = 0$。
- $a_3 = \frac14(1 + j) = 0.25 + 0.25j = a_1^*$，这正是实信号的共轭对称性（$a_{-1} = a_3$）所要求的。

帕塞瓦尔关系：$\sum\lvert a_k\rvert^2 = 0.25 + 0.125 + 0 + 0.125 = 0.5$，而$\frac14\sum\lvert x[n]\rvert^2 = \frac24 = 0.5$。在$n = 1$处检验综合式：$0.5 + (0.25 - 0.25j)j + 0 + (0.25 + 0.25j)(-j) = 0.5 + (0.25j + 0.25) + (-0.25j + 0.25) = 1$。正确。
:::
:::

::: application 电力系统中的谐波
整流器、开关电源和LED驱动器汲取的电流以电网频率为周期，却远非正弦。带电容滤波的单相二极管桥在每个电压峰值附近汲取窄电流脉冲，富含3次、5次、7次……谐波（在$50\,\mathrm{Hz}$系统中为$150$、$250$、$350\,\mathrm{Hz}$）。由帕塞瓦尔关系，这些谐波增大了电流有效值，从而增加导线发热，却不输送任何平均功率——在正弦电压下，只有基波电流才输送平均功率。IEC 61000-3-2等标准限制接入公共电网的设备各次谐波电流的大小，功率分析仪则报告电流直到约40次谐波的傅里叶系数。
:::

## 后续内容

傅里叶级数处理周期信号。让周期无限增大，线状频谱就变成连续频谱，级数就变成[[signals-systems/fourier-transform]]中的傅里叶积分；离散时间级数同样变成[[signals-systems/discrete-time-fourier]]中的DTFT，其有限形式就是[[dsp]]中的DFT。[[#thm-lti-periodic]]是滤波器在频域中设计的原因（[[circuits-2/filters]]），而帕塞瓦尔关系将以[[random-signals]]中的能量谱密度与功率谱密度的形式再次出现。

::: history
约瑟夫·傅里叶（Joseph Fourier）于1807年向巴黎科学院提交了关于热传导的论文，其中断言任意函数都可以展开为三角级数；这一论断遭到拉格朗日（Lagrange）等人的抵制，该工作的全文直到1822年才以《热的解析理论》（*Théorie analytique de la chaleur*）出版。彼得·古斯塔夫·勒热纳·狄利克雷（Peter Gustav Lejeune Dirichlet）于1829年在现以他命名的条件下给出了第一个严格的收敛性证明。1898年，阿尔伯特·迈克耳孙（Albert Michelson）与塞缪尔·斯特拉顿（Samuel Stratton）制造了一台能对80个谐波求和的机械谐波分析仪，并注意到间断点处持续存在的过冲；J·威拉德·吉布斯（J. Willard Gibbs）在1898—1899年致《自然》（*Nature*）的信中解释了它，尽管亨利·威尔布拉厄姆（Henry Wilbraham）早在1848年就描述过这一效应。
:::

::: summary
- 周期信号为$x(t) = \sum a_ke^{jk\omega_0t}$，其中$a_k = \frac{1}{T_0}\int_{T_0}x(t)e^{-jk\omega_0t}\,\dd t$；谐波的正交性给出系数公式。
- 对实信号$a_{-k} = a_k^*$；$k$次谐波的振幅为$2\lvert a_k\rvert$，相位为$\angle a_k$。
- 方波：奇次谐波$4A/(k\pi)$；脉冲串：采样后的sinc包络，其宽度与脉冲宽度成反比。跳变导致$1/k$衰减与吉布斯过冲（$\approx9\%$）；斜率有跳变的连续信号按$1/k^2$衰减。
- 时移、微分、积分与帕塞瓦尔关系（功率是$\lvert a_k\rvert^2$之和）省去了大多数积分；THD由帕塞瓦尔关系得出。
- LTI系统把每个谐波乘以$H(jk\omega_0)$：$b_k = H(jk\omega_0)a_k$。它不能产生新的频率。
- 单节一阶电路只能使频谱的下降加快一个因子$1/k$；超出此限度的谐波抑制需要更高阶的滤波器。
- 离散时间傅里叶级数恰有$N$个周期性系数，是一对有限的精确变换；相差因子$1/N$，它就是DFT。
:::

## 习题

::: exercise 观察法求系数 {level=1}
写出$x(t) = 3 + 4\cos(100\pi t) - 2\sin(300\pi t + \pi/4)$的傅里叶系数，并给出$T_0$。
::: hint
对每一项使用欧拉公式；$\omega_0 = 100\pi\,\mathrm{rad/s}$。
:::
::: solution
$T_0 = 20\,\mathrm{ms}$，$\omega_0 = 100\pi$。$a_0 = 3$；$a_{\pm1} = 2$；对三次谐波，$-2\sin(3\omega_0t + \pi/4) = -\frac{2}{2j}\big(e^{j\pi/4}e^{j3\omega_0t} - e^{-j\pi/4}e^{-j3\omega_0t}\big)$，所以$a_3 = je^{j\pi/4} = e^{j3\pi/4}$，$a_{-3} = -je^{-j\pi/4} = e^{-j3\pi/4}$；其余均为零。检验：$2\lvert a_3\rvert = 2$，即正弦项的振幅。
:::
:::

::: exercise 由系数求有效值 {level=1 check="sqrt(9 + 8 + 2)"}
求上一题的信号（视为电压）的有效值，以伏计。
::: solution
由帕塞瓦尔关系，$P = 3^2 + 2\cdot2^2 + 2\cdot1^2 = 9 + 8 + 2 = 19\,\mathrm{V^2}$，所以$V_{\text{rms}} = \sqrt{19} \approx 4.36\,\mathrm{V}$。
:::
:::

::: exercise 缺失的谐波 {level=1 check="3"}
某脉冲串的占空比为$d = 1/3$。其频谱中缺失的最低谐波次数$k > 0$是多少？
::: solution
$a_k = \sin(\pi kd)/(\pi k)$在$kd$为非零整数时为零，首次出现在$k = 1/d = 3$。（每逢第三次谐波就缺失。）
:::
:::

::: exercise 平移后的方波 {level=2}
把[[#ex-square]]中的方波延迟四分之一周期，$y(t) = x(t - T_0/4)$。求其系数，并说明$y$是偶信号，其级数只含余弦。
::: solution
由时移性质，对奇数$k$，$b_k = e^{-jk\omega_0T_0/4}a_k = e^{-jk\pi/2}\cdot\frac{2A}{jk\pi}$。利用$e^{-jk\pi/2} = (-j)^k$，对$k = 1$：$b_1 = -j\cdot\frac{2A}{j\pi} = -\frac{2A}{\pi}$；对$k = 3$：$b_3 = j\cdot\frac{2A}{3j\pi} = \frac{2A}{3\pi}$。所有$b_k$都是实数，符号交替，所以$y(t) = -\frac{4A}{\pi}\big(\cos\omega_0t - \frac13\cos3\omega_0t + \frac15\cos5\omega_0t - \cdots\big)$。在$t = 0$处检验：$y(0) = x(-T_0/4) = -A$，而$-\frac{4A}{\pi}(1 - \frac13 + \frac15 - \cdots) = -\frac{4A}{\pi}\cdot\frac{\pi}{4} = -A$。
:::
:::

::: exercise 全波整流正弦 {level=2 check="2/pi"}
求$x(t) = \lvert\sin t\rvert$（周期为$\pi$，$\omega_0 = 2$）的直流值$a_0$与一般系数$a_k$。以$a_0$作为答案。
::: hint
在$0 < t < \pi$上积分，那里$x = \sin t$，并写$\sin t = (e^{jt} - e^{-jt})/(2j)$。
:::
::: solution
$a_0 = \frac1\pi\int_0^\pi\sin t\,\dd t = 2/\pi \approx 0.637$。一般地，$a_k = \frac1\pi\int_0^\pi\sin t\,e^{-j2kt}\,\dd t = \frac{2}{\pi(1 - 4k^2)}$：是实数（信号为偶信号），且当$k \ne 0$时为负，$a_{\pm1} = -2/(3\pi)$。所以$\lvert\sin t\rvert = \frac2\pi - \frac{4}{3\pi}\cos2t - \frac{4}{15\pi}\cos4t - \cdots$。系数按$1/k^2$下降，因为波形连续但有尖角。这是全波整流器的输出，直流分量为峰值的$2/\pi$，主要纹波频率为电网频率的两倍。
:::
:::

::: exercise RC滤波后的纹波 {level=2 check="(4/(3*pi))/sqrt(1 + (2*2*pi*50*0.1)^2)"}
上一题中的全波整流$50\,\mathrm{Hz}$正弦，峰值为$1\,\mathrm{V}$，通过$\tau_c = 0.1\,\mathrm{s}$的RC低通（忽略负载效应）。其基波位于$100\,\mathrm{Hz}$。求输出端$100\,\mathrm{Hz}$纹波的振幅，以伏计。
::: solution
$100\,\mathrm{Hz}$项在输入端的振幅为$4/(3\pi) = 0.424\,\mathrm{V}$。在$\omega = 2\pi\cdot100\,\mathrm{rad/s}$处，$\omega\tau_c = 62.8$，$\lvert H\rvert = 1/\sqrt{1 + 62.8^2} = 0.0159$。纹波振幅为$0.424\times0.0159 = 6.75\,\mathrm{mV}$，叠加在$0.637\,\mathrm{V}$的直流电平上（直流以增益$1$通过）。
:::
:::

::: exercise 离散时间周期信号 {level=2}
求$x[n] = 1 + \cos(\pi n/2) + \sin(\pi n)$的DTFS系数及其周期。
::: solution
对每个整数$n$都有$\sin(\pi n) = 0$，所以它没有贡献。$\cos(\pi n/2)$的周期为$4$，所以$N = 4$，$\omega_0 = \pi/2$。于是$a_0 = 1$，$a_1 = a_{-1} = a_3 = \tfrac12$，$a_2 = 0$。检验：$n = 0, 1, 2, 3$时样本为$x = \{3, 1, -1, 1\}$，且$a_0 = (3 + 1 - 1 + 1)/4 = 1$。
:::
:::

::: exercise 方波的理想低通滤波 {level=3}
振幅为$1$、基波频率为$1\,\mathrm{kHz}$的方波通过一个理想低通滤波器，该滤波器在$\lvert f\rvert < 4\,\mathrm{kHz}$时增益为$1$，在此以上为$0$。写出输出，求通过的功率占输入功率的比例，并估计输出的峰值。
::: hint
哪些谐波位于$4\,\mathrm{kHz}$以下？功率用帕塞瓦尔关系；峰值则在$t = T_0/6$附近计算部分和。
:::
::: solution
只有1次和3次谐波通过：$y(t) = \frac4\pi\big(\sin\omega_0t + \frac13\sin3\omega_0t\big)$。通过的功率：$\frac12\big(\frac4\pi\big)^2(1 + \frac19) = \frac{8}{\pi^2}\cdot\frac{10}{9} = 0.901$，占输入功率$1$的这一比例。导数$\frac{4}{\pi}\omega_0(\cos\omega_0t + \cos3\omega_0t)$在$\cos3\theta = -\cos\theta$处为零，首次出现在$\theta = \pi/4$（$t = T_0/8$）：在那里$y = \frac4\pi\big(\frac{\sqrt2}{2} + \frac13\cdot\frac{\sqrt2}{2}\big) = \frac4\pi\cdot\frac{2\sqrt2}{3} = 1.200$。（在$\theta = \pi/2$处值为$\frac4\pi\cdot\frac23 = 0.849$，是一个凹陷。）只有两个谐波时，输出就比方波过冲$20\%$；随着通过的谐波增多，过冲稳定到吉布斯值，约为振幅的$18\%$（跳变的$9\%$）。
:::
:::

::: exercise 推导RC滤波器对方波的响应 {level=3}
对由$\pm1$方波驱动的RC滤波器，时域稳态解是一列周期性的指数段。证明在$0 < t < T_0/2$期间它为$y(t) = 1 - (1 + Y)e^{-t/\tau_c}$，其中$Y = \tanh(T_0/(4\tau_c))$是$y$的峰值，并对照[[#ex-rc-square]]检验$\tau_c \gg T_0$时的值$Y \approx 0.25\cdot T_0/\tau_c$。为什么人们可能偏好时域答案或傅里叶答案？
::: hint
由对称性，$y(0) = -Y$，$y(T_0/2) = +Y$。在前半个周期上求解$\tau_cy' + y = 1$。
:::
::: solution
在$0 < t < T_0/2$上输入为$+1$，$y(t) = 1 + (y(0) - 1)e^{-t/\tau_c}$。稳态的半波对称性给出$y(T_0/2) = -y(0) = Y$。所以$Y = 1 - (1 + Y)e^{-T_0/(2\tau_c)}$；令$q = e^{-T_0/(2\tau_c)}$，则$Y(1 + q) = 1 - q$，$Y = (1 - q)/(1 + q) = \tanh(T_0/(4\tau_c))$。当$\tau_c \gg T_0$时，$\tanh u \approx u$给出$Y \approx T_0/(4\tau_c)$；取$T_0 = \tau_c = 1\,\mathrm{ms}$，精确值为$\tanh(0.25) = 0.245$，与[[#ex-rc-square]]中所用的近似值$0.25$接近。这里时域答案是精确的封闭形式，因为输入是分段常数；傅里叶答案则可推广到任何周期输入和任何滤波器，并直接给出谐波含量，而这正是失真指标所要求的。
:::
:::
