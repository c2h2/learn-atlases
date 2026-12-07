看看船用雷达、卫星地面站或气象雷达的天线背后，你会发现那里用的不是同轴电缆，而是用法兰盘连接起来、弯成精心设计的弧形段的矩形铜管或铝管。这些就是**波导**。空心导电管没有中心导体，所以它不能传送直流，也不能传送TEM波；然而在某个**截止频率**以上，它引导电磁波的损耗比任何尺寸相当的同轴电缆都低，功率容量也高得多。一根内尺寸为$22.9\times10.2\,\mathrm{mm}$的标准X波段波导在$10\,\mathrm{GHz}$时每米损耗约$0.11\,\mathrm{dB}$，能承载约一兆瓦的峰值功率；尺寸相近的同轴电缆的损耗要高好几倍，并且在这一功率的很小一部分时就会击穿。

其中的物理就是[[electromagnetics/reflection-refraction]]中的物理：一个在导电壁之间来回反射的平面波，它的之字形路径叠加成一个沿波导传播的图样。本章把这幅图像精确化。我们首先从麦克斯韦方程组推导出任何导行场都由其纵向分量$E_z$和$H_z$决定，并证明空心管没有TEM模。在矩形横截面中求解波动方程，得到TE模和TM模、它们的截止频率、波导波长、波阻抗和色散；然后较简略地讨论圆波导，计算功率流与导体损耗，最后讨论如何选择波导，以及把截止以下的波导用作衰减器和屏蔽这些实际问题。场是时间因子为$e^{j\omega t}$的相量，波导内填充介电常数为$\epsilon$、磁导率为$\mu$的无损耗媒质，$k = \omega\sqrt{\mu\epsilon}$和$\eta = \sqrt{\mu/\epsilon}$分别是其波数和波阻抗。

## 一般导行波 {#sec-general}

取一个沿$z$方向的均匀波导，寻找沿它按$e^{-j\beta z}$变化的场（一个沿$+z$传播的波；以后$\beta$可能变为虚数）。于是场为

$$
\mathbf E(x, y, z) = \bigl[\mathbf e(x, y) + \hat{\mathbf z}e_z(x, y)\bigr]e^{-j\beta z}, \qquad \mathbf H(x, y, z) = \bigl[\mathbf h(x, y) + \hat{\mathbf z}h_z(x, y)\bigr]e^{-j\beta z},
$$

其横向部分为$\mathbf e$、$\mathbf h$，纵向部分为$e_z$、$h_z$。每个分量都满足亥姆霍兹方程$\nabla^2\psi + k^2\psi = 0$（[[electromagnetics/maxwells-equations]]），在$\partial^2/\partial z^2\to-\beta^2$之下它变为

$$
\Bigl(\frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + k_c^2\Bigr)\psi = 0, \qquad k_c^2 = k^2 - \beta^2 .
$$ {#eq-helmholtz-t}

常数$k_c$称为**截止波数**。它由横截面和边界条件确定，而与频率无关。

::: theorem 由纵向场求横向场 {#thm-transverse}
当$k_c\ne0$时，均匀波导中波$e^{-j\beta z}$的横向场分量由$E_z$和$H_z$决定：

$$
\begin{aligned}
E_x &= \frac{-j}{k_c^2}\Bigl(\beta\frac{\partial E_z}{\partial x} + \omega\mu\frac{\partial H_z}{\partial y}\Bigr), &
E_y &= \frac{j}{k_c^2}\Bigl(-\beta\frac{\partial E_z}{\partial y} + \omega\mu\frac{\partial H_z}{\partial x}\Bigr),\\
H_x &= \frac{j}{k_c^2}\Bigl(\omega\epsilon\frac{\partial E_z}{\partial y} - \beta\frac{\partial H_z}{\partial x}\Bigr), &
H_y &= \frac{-j}{k_c^2}\Bigl(\omega\epsilon\frac{\partial E_z}{\partial x} + \beta\frac{\partial H_z}{\partial y}\Bigr).
\end{aligned}
$$ {#eq-transverse}
:::

::: proof
以$\partial/\partial z\to-j\beta$写出旋度方程$\nabla\times\mathbf E = -j\omega\mu\mathbf H$和$\nabla\times\mathbf H = j\omega\epsilon\mathbf E$。六个分量中的四个为

$$
\frac{\partial E_z}{\partial y} + j\beta E_y = -j\omega\mu H_x, \quad -j\beta E_x - \frac{\partial E_z}{\partial x} = -j\omega\mu H_y, \quad \frac{\partial H_z}{\partial y} + j\beta H_y = j\omega\epsilon E_x, \quad -j\beta H_x - \frac{\partial H_z}{\partial x} = j\omega\epsilon E_y .
$$

这是关于$E_x, E_y, H_x, H_y$的四个线性方程。例如，由第二式解出$H_y = \frac{1}{\omega\mu}\bigl(\beta E_x - j\frac{\partial E_z}{\partial x}\bigr)$并代入第三式：$\frac{\partial H_z}{\partial y} + \frac{j\beta}{\omega\mu}\bigl(\beta E_x - j\frac{\partial E_z}{\partial x}\bigr) = j\omega\epsilon E_x$。合并$E_x$项，$E_x\,j(\omega^2\mu\epsilon - \beta^2)/(\omega\mu) = \frac{\partial H_z}{\partial y} + \frac{\beta}{\omega\mu}\frac{\partial E_z}{\partial x}$，乘以$\omega\mu/(jk_c^2)$即得[[#eq-transverse]]的第一行。其余三式同理可得。
:::

该定理按照存在哪些纵向分量把导行波分成几族。

::: definition TEM模、TE模与TM模 {#def-modes}
一个导行波称为

- **横电磁波（TEM）**，若$E_z = H_z = 0$；此时[[#eq-transverse]]不适用，该波要求$k_c = 0$，即$\beta = k$；
- **横电波（TE，或H波）**，若$E_z = 0$而$H_z\ne0$；其场由$H_z$得出，$H_z$满足[[#eq-helmholtz-t]]，并在壁上满足$\partial H_z/\partial n = 0$；
- **横磁波（TM，或E波）**，若$H_z = 0$而$E_z\ne0$；其场由$E_z$得出，$E_z$满足[[#eq-helmholtz-t]]，并在壁上满足$E_z = 0$。

边界条件来自理想导体上切向$\mathbf E$为零。**模式**是具有特定$k_c$的解；截止频率最低的模式称为**主模**。
:::

::: theorem 空心波导没有TEM模 {#thm-no-tem}
横截面由单个闭合导体围成的波导不能传输TEM波。
:::

::: proof
对TEM波，$k_c = 0$，横向场满足$\nabla_t\times\mathbf e = 0$（法拉第定律的$z$分量，没有$H_z$）和$\nabla_t\cdot\mathbf e = 0$（高斯定律，没有$E_z$来贡献$\partial E_z/\partial z$）。由第一式可写出$\mathbf e = -\nabla_t\Phi$，第二式使$\nabla_t^2\Phi = 0$：$\Phi$是一个二维静电位。在单个闭合导体上$\Phi$为常数，而在边界值为常数时，内部拉普拉斯方程的唯一解就是该常数（[[electromagnetics/boundary-value-problems]]）。于是$\mathbf e = 0$。若有两个或更多处于不同电位的分离导体，$\Phi$就可以变化，这就是同轴电缆和微带线能传输TEM（或准TEM）波而空心管不能的原因。
:::

### 截止与传播

由$k_c^2 = k^2 - \beta^2$，

$$
\beta = \sqrt{k^2 - k_c^2} = k\sqrt{1 - (f_c/f)^2}, \qquad f_c = \frac{k_c}{2\pi\sqrt{\mu\epsilon}} .
$$ {#eq-beta-guide}

在**截止频率**$f_c$以上，$\beta$为实数，模式传播。在其以下，$\beta = -j\alpha$，其中$\alpha = \sqrt{k_c^2 - k^2}$，场按$e^{-\alpha z}$衰减而不携带功率：该模式是**消逝的**（凋落的）。每个模式都有自己的截止频率，所以对每个模式而言，波导分别是一个高通器件。

::: definition 波导波长、相速与群速、波阻抗 {#def-guide-quantities}
对一个传播模式，设$u = 1/\sqrt{\mu\epsilon}$，$\lambda = u/f$为填充媒质中平面波的波长：

$$
\lambda_g = \frac{2\pi}{\beta} = \frac{\lambda}{\sqrt{1 - (f_c/f)^2}}, \qquad v_p = \frac\omega\beta = \frac{u}{\sqrt{1 - (f_c/f)^2}}, \qquad v_g = \frac{\mathrm d\omega}{\mathrm d\beta} = u\sqrt{1 - (f_c/f)^2} .
$$ {#eq-vp-vg}

**波阻抗**是横向电场与横向磁场之比，$Z = E_x/H_y = -E_y/H_x$：

$$
Z_{\text{TE}} = \frac{\omega\mu}{\beta} = \frac{\eta}{\sqrt{1 - (f_c/f)^2}}, \qquad Z_{\text{TM}} = \frac{\beta}{\omega\epsilon} = \eta\sqrt{1 - (f_c/f)^2} .
$$ {#eq-wave-impedance}
:::

群速可通过对$\beta^2 = \omega^2\mu\epsilon - k_c^2$求微分得到：$2\beta\,\mathrm d\beta = 2\omega\mu\epsilon\,\mathrm d\omega$，所以$v_g = \beta/(\omega\mu\epsilon) = u^2/v_p$。波阻抗由[[#eq-transverse]]得出：对TE模，$E_x/H_y = \omega\mu/\beta$。

::: warning 相速超过光速——这没有问题
在波导中$v_p > u$（在空气填充的波导中$v_p > c$），而$v_pv_g = u^2$。相速是无限长正弦波波峰的速度，它不携带信息。能量和调制以群速传播，群速总小于$u$，并在截止时趋于零。不要用$v_p$计算时延，也不要用自由空间波长计算波导中四分之一波长段的长度：要用$\lambda_g$。
:::

::: intuition 来回反射的平面波
下一节的TE$_{10}$模恰好是两个与轴成$\pm\theta$角传播、在两侧壁之间来回反射的平面波之和。每个平面波沿自身方向以速度$u$运动；它的波峰以$u/\cos\theta$（相速）掠过轴线，它的能量以$u\cos\theta$（群速）沿轴前进。当频率降向截止频率时，波长增大，角度变陡直至$90^\circ$，波来回反射而不前进：$v_g\to0$，$v_p\to\infty$。
:::

## 矩形波导 {#sec-rectangular}

取一个理想导体壁位于$x = 0, a$和$y = 0, b$的波导，按惯例$a > b$。用分离变量法求解[[#eq-helmholtz-t]]：$\psi = X(x)Y(y)$给出$X''/X + Y''/Y = -k_c^2$，所以$X'' = -k_x^2X$，$Y'' = -k_y^2Y$，其中$k_x^2 + k_y^2 = k_c^2$，而$X$、$Y$是正弦和余弦函数。

::: theorem 矩形波导的模式 {#thm-rect-modes}
TE$_{mn}$模有

$$
H_z = A_{mn}\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}\,e^{-j\beta z}, \qquad m, n = 0, 1, 2, \dots,\ (m, n)\ne(0, 0),
$$ {#eq-te-mn}

TM$_{mn}$模有

$$
E_z = B_{mn}\sin\frac{m\pi x}{a}\sin\frac{n\pi y}{b}\,e^{-j\beta z}, \qquad m, n = 1, 2, 3, \dots .
$$ {#eq-tm-mn}

两族模式的截止波数和截止频率都为

$$
k_c = \sqrt{\Bigl(\frac{m\pi}{a}\Bigr)^2 + \Bigl(\frac{n\pi}{b}\Bigr)^2}, \qquad f_{c,mn} = \frac{u}{2}\sqrt{\Bigl(\frac ma\Bigr)^2 + \Bigl(\frac nb\Bigr)^2} .
$$ {#eq-fc-rect}
:::

::: proof
对TE模，$E_z = 0$，[[#eq-transverse]]给出$E_x\propto\partial H_z/\partial y$和$E_y\propto\partial H_z/\partial x$。切向$\mathbf E$在壁上必须为零：在$y = 0, b$处$E_x = 0$，在$x = 0, a$处$E_y = 0$，所以在$y = 0, b$处$\partial H_z/\partial y = 0$，在$x = 0, a$处$\partial H_z/\partial x = 0$。令$X = C_1\cos k_xx + C_2\sin k_xx$，$x = 0$处的条件去掉正弦项，$x = a$处的条件要求$\sin k_xa = 0$，即$k_x = m\pi/a$；同理$k_y = n\pi/b$。若$m = n = 0$，则$H_z$为常数，所有横向场为零，所以排除这种情形。对TM模，$E_z$本身必须在四个壁上都为零，这就选出了$m, n\ge1$的$\sin(m\pi x/a)\sin(n\pi y/b)$。两种情形下都有$k_c^2 = k_x^2 + k_y^2$，且$f_c = k_cu/(2\pi)$。
:::

由于$a > b$，最低的截止频率是**TE$_{10}$**模的$f_{c10} = u/(2a)$：当波导宽度为半个波长时主模截止。其次的模式是截止频率为$u/a$的TE$_{20}$和截止频率为$u/(2b)$的TE$_{01}$；在通常的$b\approx a/2$下两者重合，都在$f_{c10}$的两倍处，给出一个倍频程的单模频带。最低的TM模是TM$_{11}$，它的截止频率总与TE$_{11}$相同（**简并**）。

### TE$_{10}$模

取$m = 1$，$n = 0$，$k_c = \pi/a$，[[#eq-transverse]]给出仅有的非零分量：

$$
E_y = E_0\sin\frac{\pi x}{a}e^{-j\beta z}, \qquad H_x = -\frac{E_0}{Z_{\text{TE}}}\sin\frac{\pi x}{a}e^{-j\beta z}, \qquad H_z = \frac{j\pi E_0}{\omega\mu a}\cos\frac{\pi x}{a}e^{-j\beta z} .
$$ {#eq-te10}

电场是竖直的，沿$y$均匀，在宽壁中央达到峰值；磁场在平行于宽壁的平面内形成闭合回路。壁电流$\mathbf J_s = \hat{\mathbf n}\times\mathbf H$横跨宽壁流动，并沿窄壁流动；沿宽壁中心线开的窄槽不切断任何电流（那里横向电流为零，因为$H_z\propto\cos(\pi x/a)$在$x = a/2$处为零），开槽线的探针正是这样插入而不扰动场的。

::: widget contour
f: cos(m*pi*x/2.286)*cos(n*pi*y/1.016)
x: 0, 2.286
y: 0, 1.016
levels: 12
gradient: true
point: 0.6,0.5
sliders: m=1:0:3:1; n=0:0:2:1
caption: WR-90波导（$a = 2.286\,\mathrm{cm}$，$b = 1.016\,\mathrm{cm}$）中TE$_{mn}$模的横截面：等值线表示$H_z = \cos(m\pi x/a)\cos(n\pi y/b)$。对TE模，$\mathbf e = (j\omega\mu/k_c^2)\,\hat{\mathbf z}\times\nabla_tH_z$，所以$H_z$的等值线**就是**电场线，可拖动点处的梯度箭头是横向磁场的方向。取$m = 1$，$n = 0$（TE$_{10}$）时等值线是竖直线：$\mathbf E$笔直地横跨波导，中央最强。试试$m = 2$，$n = 0$（横向两个半周期）以及$m = 1$，$n = 1$。每条等值线都与壁成直角相交，这正是$\partial H_z/\partial n = 0$所要求的。
:::

::: example 10 GHz下的WR-90波导 {#ex-wr90}
WR-90 X波段波导有$a = 22.86\,\mathrm{mm}$，$b = 10.16\,\mathrm{mm}$，空气填充。求其前五个模式的截止频率、单模频带，以及$10\,\mathrm{GHz}$时的波导波长、相速和群速以及TE$_{10}$波阻抗。
::: solution
取$u = c = 2.998\times10^8\,\mathrm{m/s}$，[[#eq-fc-rect]]给出

| 模式 | TE$_{10}$ | TE$_{20}$ | TE$_{01}$ | TE$_{11}$, TM$_{11}$ | TE$_{30}$ |
|---|---|---|---|---|---|
| $f_c$（$\mathrm{GHz}$） | $6.56$ | $13.11$ | $14.75$ | $16.15$ | $19.67$ |

在$6.56$与$13.11\,\mathrm{GHz}$之间只有TE$_{10}$传播。在$10\,\mathrm{GHz}$时，$k = 2\pi f/c = 209.6\,\mathrm{rad/m}$，$f_c/f = 0.656$，$\sqrt{1 - 0.656^2} = 0.755$，所以

$$
\beta = 158.2\,\mathrm{rad/m}, \quad \lambda_g = 39.7\,\mathrm{mm}\ (\text{而 } \lambda_0 = 30.0\,\mathrm{mm}), \quad v_p = 1.32c, \quad v_g = 0.755c, \quad Z_{\text{TE}} = \frac{376.7}{0.755} = 499\,\Omega .
$$

波阻抗并不是电路意义上的特性阻抗——波导没有唯一的电压——但在填充不同媒质的波导之间的反射计算中，它起着同样的作用。
:::
:::

### 功率与衰减

::: theorem TE$_{10}$模的功率与导体损耗 {#thm-te10-power}
TE$_{10}$模[[#eq-te10]]携带的时间平均功率为

$$
P = \frac{\abs{E_0}^2ab}{4Z_{\text{TE}}} .
$$ {#eq-te10-power}

若壁的表面电阻为$R_s = \sqrt{\omega\mu_0/(2\sigma)}$，则场按$e^{-\alpha_cz}$衰减，

$$
\alpha_c = \frac{P_\ell}{2P} = \frac{R_s}{a^3b\beta k\eta}\bigl(2b\pi^2 + a^3k^2\bigr)\ \mathrm{Np/m},
$$ {#eq-alpha-te10}

其中$P_\ell$是壁上单位长度损耗的功率。
:::

::: proof
功率是轴向坡印廷矢量在横截面上的积分：$P = \tfrac12\mathrm{Re}\int_0^a\!\!\int_0^b(\mathbf E\times\mathbf H^*)\cdot\hat{\mathbf z}\,\mathrm dy\,\mathrm dx = -\tfrac12\int\!\!\int E_yH_x^*\,\mathrm dy\,\mathrm dx = \frac{\abs{E_0}^2}{2Z_{\text{TE}}}\,b\int_0^a\sin^2\frac{\pi x}{a}\mathrm dx = \frac{\abs{E_0}^2ab}{4Z_{\text{TE}}}$。

对于损耗，使用**微扰法**：假定场就是无损耗波导的场，计算每个壁上的面电流$\mathbf J_s = \hat{\mathbf n}\times\mathbf H$以及单位长度耗散的功率$P_\ell = \frac{R_s}{2}\oint\abs{\mathbf J_s}^2\mathrm dl$。由于$P(z) = P_0e^{-2\alpha z}$，有$-\mathrm dP/\mathrm dz = 2\alpha P = P_\ell$。在窄壁（$x = 0, a$）上只有$H_z$是切向的，$\abs{H_z} = \pi\abs{E_0}/(\omega\mu a)$；在宽壁上$H_x$和$H_z$都有贡献。在各壁上对$\sin^2$和$\cos^2$积分并利用$\omega\mu = k\eta$化简，即得[[#eq-alpha-te10]]——代数运算见Pozar的《微波工程》（*Microwave Engineering*）第3.3节。
:::

衰减在截止附近很大（那里$\beta\to0$，波每米要反射许多次），对$b = a/2$的波导在约$2.4f_c$处降到最小，然后随$R_s\propto\sqrt f$缓慢上升。不过在那个最小点以上，高次模已经在传播，所以在单模频带内损耗总是随频率降低。

::: widget plot
f: 8.686*0.00825*sqrt(x)*(2*(b/1000)*pi^2 + (a/1000)^3*(20.958*x)^2)/((a/1000)^3*(b/1000)*sqrt((20.958*x)^2 - (pi*1000/a)^2)*20.958*x*376.73)
x: 5, 30
y: 0, 0.4
sliders: a=22.86:10:50:0.01; b=10.16:5:25:0.01
labels: \alpha_c\ (\mathrm{dB/m})\ \text{TE}_{10}\ \text{模}
vlines: 6.557; 13.114
caption: 铜矩形波导（$\sigma = 5.8\times10^7\,\mathrm{S/m}$）中TE$_{10}$模的导体衰减随频率（吉赫兹）的变化，内尺寸$a$和$b$以毫米计；竖直线标出WR-90的TE$_{10}$和TE$_{20}$截止频率。损耗在截止处为无穷大，在其上方急剧下降；在$10\,\mathrm{GHz}$时为$0.108\,\mathrm{dB/m}$。增大$b$，损耗下降（宽壁上的电流密度减小），但TE$_{01}$的截止频率$c/(2b)$也随之下降。增大$a$，整条曲线移向低频：波长越长，波导越大。
:::

::: example WR-90的损耗与功率容量 {#ex-wr90-loss}
对于$10\,\mathrm{GHz}$时铜制的WR-90波导，求其衰减；若空气在$3\,\mathrm{MV/m}$时击穿，求该波导以TE$_{10}$模能承载的最大功率。
::: solution
$R_s = \sqrt{\pi f\mu_0/\sigma} = \sqrt{\pi\times10^{10}\times4\pi\times10^{-7}/5.8\times10^7} = 0.0261\,\Omega$。由$\beta = 158.2$，$k = 209.6$，$\eta = 376.7$：

$$
\alpha_c = \frac{0.0261\,\bigl(2(0.01016)\pi^2 + (0.02286)^3(209.6)^2\bigr)}{(0.02286)^3(0.01016)(158.2)(209.6)(376.7)} = 0.0125\,\mathrm{Np/m} = 0.108\,\mathrm{dB/m}.
$$

由于表面粗糙度，实际波导的测量值约高$10$–$20\,\%$。峰值场是波导中央的$E_0$，所以[[#eq-te10-power]]给出

$$
P_{\max} = \frac{(3\times10^6)^2(0.02286)(0.01016)}{4\times499} = 1.05\,\mathrm{MW} .
$$

实际中要采用两倍或更大的安全系数，而在波导中充入干燥空气或六氟化硫加压可提高击穿场强。外尺寸相近的$50\,\Omega$同轴电缆在$10\,\mathrm{GHz}$时的损耗要高好几倍，而它细小的内导体把峰值功率限制在一兆瓦的很小一部分。
:::
:::

::: quiz
一个空气填充的矩形波导有$a = 2b$。TE$_{01}$截止频率与TE$_{10}$截止频率之比是多少？若把$b$增大到$0.8a$，单模带宽会怎样？
- [ ] $0.5$；带宽增大
- [x] $2$；带宽缩小，因为TE$_{01}$现在在$1.25f_{c10}$处截止
- [ ] $2$；带宽不变，因为TE$_{20}$决定上限
- [ ] $\sqrt2$；带宽缩小
::: solution
$f_{c01}/f_{c10} = (u/2b)/(u/2a) = a/b = 2$，与$f_{c20}/f_{c10}$相等，所以频带为一个倍频程。当$b = 0.8a$时，$f_{c01} = 1.25f_{c10}$降到$f_{c20}$以下而成为上限；单模频带从$2{:}1$缩小到$1.25{:}1$。较高的波导损耗较低，但$b\approx a/2$是标准的折中。
:::
:::

## 圆波导 {#sec-circular}

在半径为$a$的圆波导中，柱坐标系下的亥姆霍兹方程[[#eq-helmholtz-t]]分离为$\psi = R(\rho)\,\Phi(\phi)$，其中$\Phi = \cos n\phi$或$\sin n\phi$（单值，所以$n$为整数），$R$满足$n$阶贝塞尔方程。在轴上有限的解是贝塞尔函数$J_n(k_c\rho)$。

::: theorem 圆波导的模式 {#thm-circular}
TE$_{nm}$模有$H_z = A\,J_n(k_c\rho)\cos n\phi\,e^{-j\beta z}$，其中$k_c = p'_{nm}/a$，$p'_{nm}$是$J_n'$的第$m$个零点；TM$_{nm}$模有$E_z = B\,J_n(k_c\rho)\cos n\phi\,e^{-j\beta z}$，其中$k_c = p_{nm}/a$，$p_{nm}$是$J_n$的第$m$个零点。截止频率为$f_c = k_cu/(2\pi)$。最低的几个值为

| 模式 | TE$_{11}$ | TM$_{01}$ | TE$_{21}$ | TE$_{01}$, TM$_{11}$ |
|---|---|---|---|---|
| $k_ca$ | $1.841$ | $2.405$ | $3.054$ | $3.832$ |

所以主模是TE$_{11}$，$f_c = 1.841u/(2\pi a)$。
:::

::: proof
边界条件与矩形波导相同：在$\rho = a$处$E_\phi = 0$。对TM模，$E_z$在壁上为零，所以$J_n(k_ca) = 0$。对TE模，由[[#eq-transverse]]的柱坐标形式，$E_\phi\propto\partial H_z/\partial\rho$，所以$J_n'(k_ca) = 0$。贝塞尔方程的第二个解$Y_n$在轴上奇异，被排除。零点的数值有表可查（或者计算，例如用`scipy.special.jn_zeros`）。
:::

TE$_{11}$模的场与矩形波导中TE$_{10}$模的场相似，这使得矩形到圆形的平滑过渡很容易实现。它的单模频带很窄，以$k_ca$计从$1.841$到$2.405$，比值只有$1.31$。圆波导用于需要旋转的场合——雷达天线的**旋转关节**使用旋转对称的TM$_{01}$模——以及用于引人注目的TE$_{01}$模，它的导体损耗随频率升高而无限地**减小**，因为它的壁电流纯粹沿圆周方向，并随着场向轴线集中而减小。在20世纪50至70年代，贝尔实验室为长途干线通信开发了毫米波TE$_{01}$波导；一个系统在70年代中期进行了现场试验，但在投入商业运营之前就被光纤淘汰了。

::: example 5 GHz用圆波导 {#ex-circular}
求TE$_{11}$截止频率为$5.0\,\mathrm{GHz}$的空气填充圆波导的半径，以及只有TE$_{11}$传播的频带。
::: solution
$a = 1.841c/(2\pi f_c) = 1.841\times3\times10^8/(2\pi\times5\times10^9) = 17.6\,\mathrm{mm}$。下一个模式TM$_{01}$在$5.0\times2.405/1.841 = 6.53\,\mathrm{GHz}$截止，所以单模工作限于$5.0$–$6.5\,\mathrm{GHz}$，实际中为远离两个截止频率，约限于$5.5$–$6.3\,\mathrm{GHz}$。还有一个微妙之处：TE$_{11}$是二重简并的（$\cos\phi$和$\sin\phi$两种变化），所以波导中的任何不对称都可能使极化旋转，这就是除需要极化分集的场合外避免长距离使用圆波导的原因。
:::
:::

## 色散 {#sec-dispersion}

由于$v_g$依赖于频率，信号频谱的不同部分以不同的速度传播，短脉冲就会展宽。这就是**波导色散**，它不同于材料色散：即使在真空填充的波导中它也存在。

::: proposition 波导的群时延 {#prop-group-delay}
长度为$L$的波导使中心频率为$f$的窄带信号的包络延迟

$$
\tau_g = \frac{L}{v_g} = \frac{L}{u\sqrt{1 - (f_c/f)^2}} ,
$$ {#eq-group-delay}

在频带$f_1 < f < f_2$上的时延差为$\tau_g(f_1) - \tau_g(f_2)$，较低的频率较晚到达。
:::

::: proof
对窄带信号$s(t) = m(t)\cos(\omega_0t)$，在信号频带上展开$\beta(\omega)\approx\beta_0 + \beta'(\omega - \omega_0)$，可知经过长度$L$后包络为$m(t - \beta'L)$，延迟$\beta'L = L/v_g$（[[communication-systems/signals-spectra-channels]]对信道讨论了同样的群时延论证）。代入[[#eq-vp-vg]]即得[[#eq-group-delay]]。由于$v_g$随$f$增大，较低的频率较慢。
:::

::: example 雷达馈线中的脉冲展宽 {#ex-dispersion}
一部雷达通过$10\,\mathrm m$长的WR-90发送占据$9$–$11\,\mathrm{GHz}$的脉冲。求频带边缘的群时延以及时延差。
::: solution
由$f_c = 6.557\,\mathrm{GHz}$：在$9\,\mathrm{GHz}$时，$\sqrt{1 - (6.557/9)^2} = 0.685$，所以$\tau_g = 10/(0.685\times2.998\times10^8) = 48.7\,\mathrm{ns}$；在$11\,\mathrm{GHz}$时为$0.803$，$\tau_g = 41.5\,\mathrm{ns}$。时延差为$7.2\,\mathrm{ns}$，是一个$2\,\mathrm{GHz}$带宽脉冲长度（约$0.5\,\mathrm{ns}$）的许多倍：不加补偿，脉冲会被拖散到约$7\,\mathrm{ns}$。宽带雷达或者使波导保持很短，或者在远高于截止频率处工作，或者用数字方法均衡色散；窄带雷达（几兆赫兹）则不受影响。
:::
:::

::: quiz
一个$10\,\mathrm{GHz}$信号沿一段长的WR-90传送。哪个量**小于**其自由空间值？
- [ ] 波导波长
- [ ] 相速
- [x] 群速
- [ ] TE波阻抗
::: solution
由[[#eq-vp-vg]]和[[#eq-wave-impedance]]，$\lambda_g$、$v_p$和$Z_{\text{TE}}$都被除以$\sqrt{1 - (f_c/f)^2} < 1$，因而都超过其自由空间值；只有$v_g = c\sqrt{1 - (f_c/f)^2}$较小（这里为$0.755c$）。信号比经过自由空间时到达得晚。
:::
:::

## 设计与实践 {#sec-practice}

::: algorithm 选择矩形波导 {#alg-choose-guide}
1. 使工作频带大致保持在$1.25f_{c10}$到$0.95f_{c20}$之内：低于$1.25f_{c10}$时损耗和色散急剧上升，而在$f_{c20}$附近任何不连续性都可能激励起下一个模式。
2. 由频带下边缘$f_1$，要求$a\ge1.25u/(2f_1)$；由上边缘$f_2$，要求$a\le0.95u/f_2$。若两者不能同时满足，则该频带对单个波导而言太宽。
3. 为获得最宽的单模频带，选择$b\approx a/2$（标准波导）；或为紧凑起见选择较小的$b$，代价是损耗更大、功率容量更低。
4. 检查功率：$P_{\max} = E_{\text{bd}}^2ab/(4Z_{\text{TE}})$，并留出安全系数；损耗由[[#eq-alpha-te10]]计算。
5. 选取最接近的标准型号（EIA“WR”编号 = 以百分之一英寸计的$a$）。
:::

::: example 为5.0–6.5 GHz设计波导 {#ex-design}
为频带$5.0$–$6.5\,\mathrm{GHz}$选择一个矩形波导。
::: solution
由下边缘，$a\ge1.25c/(2\times5.0\times10^9) = 37.5\,\mathrm{mm}$；由上边缘，$a\le0.95c/(6.5\times10^9) = 43.8\,\mathrm{mm}$。介于两者之间的任何$a$都可以；标准的WR-159有$a = 40.39\,\mathrm{mm}$，$b = 20.19\,\mathrm{mm}$。它的TE$_{10}$截止频率为$c/(2a) = 3.71\,\mathrm{GHz}$，所以频带从$1.35f_c$开始；TE$_{20}$和TE$_{01}$都在$7.43\,\mathrm{GHz}$截止，所以上边缘位于该值的$0.875$倍处。WR-159的官方频带为$4.90$–$7.05\,\mathrm{GHz}$，与这些规则一致。
:::
:::

### 截止以下的波导

消逝模按$e^{-\alpha z}$衰减，$\alpha = k_c\sqrt{1 - (f/f_c)^2}$；在远低于截止频率时$\alpha\approx k_c$，与频率无关。因此，一小段截止以下的波导就是一个损耗只由几何形状决定（每单位长度$8.686k_c$分贝）的精密**衰减器**，曾被用作衰减的基准。同样的物理使金属格栅和蜂窝板对空气和光透明、对射频却不透明：每个孔都是一个截止以下的波导。微波炉的屏蔽门就是一张孔径为几毫米的孔板，在$2.45\,\mathrm{GHz}$时远低于截止。

::: example 用作屏蔽的通风孔 {#ex-vent}
一个仪器机箱在$10\,\mathrm{mm}$厚的面板上开有直径$5\,\mathrm{mm}$的圆形通风孔。估计面板对通过每个孔的$1\,\mathrm{GHz}$场的衰减。
::: solution
半径$a = 2.5\,\mathrm{mm}$的圆波导的最低模式是TE$_{11}$，$f_c = 1.841c/(2\pi a) = 35.1\,\mathrm{GHz}$。在$1\,\mathrm{GHz}$时，$k = 20.9\,\mathrm{rad/m}$，$k_c = 1.841/a = 736\,\mathrm{rad/m}$，所以$\alpha = \sqrt{736^2 - 20.9^2} = 736\,\mathrm{Np/m}$。在$10\,\mathrm{mm}$上就是$7.36\,\mathrm{Np}$，即$64\,\mathrm{dB}$。（开有同样孔的薄板的泄漏要大得多；正是面板的厚度使它成为波导。许多孔组成的阵列比单个孔泄漏得略多。）
:::
:::

::: application 同轴电缆中的高次模
同轴线在所有频率上都有TEM模，但在某个截止频率以上它还支持波导模式，其中第一个是TE$_{11}$，对内、外半径$a$、$b$有$\lambda_c\approx\pi(a + b)\sqrt{\epsilon_r}$。连接器或电缆只能在该频率以下使用，因为在不连续处功率会转换到高次模，响应变得紊乱。这就是连接器随频率升高而变小的原因：SMA（外导体$4.2\,\mathrm{mm}$）的额定频率约为$18$–$26\,\mathrm{GHz}$，$2.4\,\mathrm{mm}$连接器为$50\,\mathrm{GHz}$，$1.0\,\mathrm{mm}$连接器为$110\,\mathrm{GHz}$。在此以上，测量在矩形波导中进行。
:::

::: history
瑞利勋爵（Lord Rayleigh）1897年在一篇关于电波通过管道的论文中证明，空心导体只能以离散的模式引导电磁波，每个模式都有一个最低频率，并且不存在没有纵向场分量的模式。由于当时没有短波长无线电功率源，这一结果被遗忘了近四十年。贝尔实验室的索思沃思（George Southworth）在20世纪30年代初开始用充水的、后来是充空气的管道做实验，麻省理工学院的巴罗（Wilmer Barrow）独立地研究了同一思想；两人都在1936年报告了结果。1940年的空腔磁控管造成了需求：厘米波雷达需要低损耗、大功率的传输线，麻省理工学院辐射实验室在战时对波导元件的研究成果于战后发表在《辐射实验室丛书》（*Radiation Laboratory Series*）中，其中包括马库维茨（N. Marcuvitz）的《波导手册》（*Waveguide Handbook*，1951年）。
:::

## 后续内容 {#sec-next}

波导接头、膜片和空腔在[[rf-microwave/scattering-parameters]]中作为多端口网络进行分析，而谐振腔——两端封闭的波导段——是[[rf-microwave/passive-microwave-components]]中的元件之一。喇叭天线，即波导的张开末端，出现在[[rf-microwave/antennas]]中。同样的模式理论，以介质边界代替金属边界，描述了[[photonics]]中的光纤。

::: summary
- 导行波$e^{-j\beta z}$由$E_z$和$H_z$确定；$k_c^2 = k^2 - \beta^2$由横截面决定。模式分为TEM（$k_c = 0$）、TE（$E_z = 0$）和TM（$H_z = 0$）；单个空心导体没有TEM模。
- 每个模式只在$f_c = k_cu/(2\pi)$以上传播：$\beta = k\sqrt{1 - (f_c/f)^2}$；在截止以下它是消逝的，$\alpha = \sqrt{k_c^2 - k^2}$。
- $\lambda_g = \lambda/\sqrt{1 - (f_c/f)^2}$，$v_pv_g = u^2$，$Z_{\text{TE}} = \eta/\sqrt{1 - (f_c/f)^2}$，$Z_{\text{TM}} = \eta\sqrt{1 - (f_c/f)^2}$。
- 矩形波导：$f_{c,mn} = \tfrac u2\sqrt{(m/a)^2 + (n/b)^2}$；TE$_{10}$为主模，$f_c = u/(2a)$，单模频带上限为$\min(u/a, u/2b)$。
- TE$_{10}$的功率为$\abs{E_0}^2ab/(4Z_{\text{TE}})$；导体损耗由微扰法求得，在截止附近很大。
- 圆波导：TE$_{11}$为主模（$k_ca = 1.841$），其次是TM$_{01}$（$2.405$）；TE$_{01}$的损耗随频率降低。
- 波导是色散的：群时延$L/v_g$随频率变化。在截止以下它们是衰减器和屏蔽。
:::

## 习题

::: exercise WR-62的截止频率 {level=1 check="3e8/(2*0.0158)"}
WR-62波导有$a = 15.80\,\mathrm{mm}$。求其TE$_{10}$截止频率（赫兹）（取$c = 3\times10^8\,\mathrm{m/s}$）。
::: solution
$f_c = c/(2a) = 3\times10^8/0.0316 = 9.49\,\mathrm{GHz}$。其推荐频带为$12.4$–$18\,\mathrm{GHz}$（Ku波段）。
:::
:::

::: exercise 波导波长 {level=1 check="0.03/sqrt(1 - (6.56/10)^2)"}
在$f_c = 6.56\,\mathrm{GHz}$的波导中，求$10\,\mathrm{GHz}$（$\lambda_0 = 30\,\mathrm{mm}$）时的波导波长（米）。
::: solution
$\lambda_g = 0.030/\sqrt{1 - 0.656^2} = 0.030/0.755 = 39.7\,\mathrm{mm}$。
:::
:::

::: exercise 相速与群速 {level=1 check="3e8*sqrt(1 - 1/1.5^2)"}
一个空气填充的波导工作在$1.5f_c$。求群速（米每秒）、相速以及两者之积。
::: solution
$\sqrt{1 - 1/2.25} = 0.745$，所以$v_g = 0.745c = 2.24\times10^8\,\mathrm{m/s}$，$v_p = c/0.745 = 4.02\times10^8\,\mathrm{m/s}$。两者之积为$c^2 = 9\times10^{16}\,\mathrm{m^2/s^2}$。
:::
:::

::: exercise TE波阻抗 {level=2 check="376.73/sqrt(1 - 1/2.25)"}
求空气填充波导在$1.5f_c$时的TE波阻抗（欧姆），以及同一归一化频率下的TM波阻抗。
::: solution
$Z_{\text{TE}} = 376.7/0.745 = 505\,\Omega$，$Z_{\text{TM}} = 376.7\times0.745 = 281\,\Omega$。两者之积为$\eta^2$。
:::
:::

::: exercise 一个圆波导 {level=2 check="1.841*3e8/(2*pi*5e9)"}
求主模截止频率为$5\,\mathrm{GHz}$的空气填充圆波导的半径（米）（$c = 3\times10^8\,\mathrm{m/s}$）。TE$_{01}$模的截止频率是多少？
::: solution
$a = 1.841c/(2\pi f_c) = 17.6\,\mathrm{mm}$。TE$_{01}$有$k_ca = 3.832$，所以$f_c = 5\times3.832/1.841 = 10.4\,\mathrm{GHz}$。
:::
:::

::: exercise 消逝段 {level=2 check="8.686*pi/0.02286*sqrt(0.75)/100"}
WR-90（$a = 22.86\,\mathrm{mm}$）在其TE$_{10}$截止频率的一半处被激励。TE$_{10}$场每厘米衰减多少分贝？
::: solution
$\alpha = k_c\sqrt{1 - (f/f_c)^2} = (\pi/0.02286)\sqrt{0.75} = 119\,\mathrm{Np/m}$，即$8.686\times119/100 = 10.3\,\mathrm{dB/cm}$。
:::
:::

::: exercise 电场线是H_z的等值线 {level=3}
对TE模利用[[#eq-transverse]]，证明$\mathbf e = \frac{j\omega\mu}{k_c^2}\hat{\mathbf z}\times\nabla_tH_z$和$\mathbf h = \frac{-j\beta}{k_c^2}\nabla_tH_z$。由此推出横向电场与$H_z$的等值线相切，横向磁场与等值线垂直，并且在每一点都有$\mathbf e\perp\mathbf h$。用[[#eq-te10]]加以验证。
::: solution
由于$E_z = 0$，[[#eq-transverse]]给出$E_x = (-j\omega\mu/k_c^2)\partial H_z/\partial y$和$E_y = (j\omega\mu/k_c^2)\partial H_z/\partial x$。由于$\hat{\mathbf z}\times\nabla_tH_z = (-\partial H_z/\partial y, \partial H_z/\partial x)$，这就是$\mathbf e = (j\omega\mu/k_c^2)\hat{\mathbf z}\times\nabla_tH_z$。同理$H_x = (-j\beta/k_c^2)\partial H_z/\partial x$，$H_y = (-j\beta/k_c^2)\partial H_z/\partial y$，即$\mathbf h = (-j\beta/k_c^2)\nabla_tH_z$。梯度垂直于等值线，所以$\mathbf h$垂直于等值线，而$\hat{\mathbf z}\times\nabla_tH_z$（梯度旋转$90^\circ$）与等值线相切；因此$\mathbf e\perp\mathbf h$。对TE$_{10}$，$H_z\propto\cos(\pi x/a)$的等值线是竖直的，所以$\mathbf e$是竖直的（只有$E_y$），$\mathbf h$是水平的（只有$H_x$），与[[#eq-te10]]一致；比值$\abs{\mathbf e}/\abs{\mathbf h} = \omega\mu/\beta = Z_{\text{TE}}$。
:::
:::

::: exercise 介质填充波导 {level=3}
要用填充PTFE（$\epsilon_r = 2.2$）的矩形波导制作一个紧凑的$5.8\,\mathrm{GHz}$馈源，工作在TE$_{10}$截止频率的$1.4$倍处。求宽度$a$，并与按同一规则设计的空气填充波导比较，求波导波长。尺寸缩小付出了什么代价？
::: hint
在填充波导中，每个公式里都取$u = c/\sqrt{\epsilon_r}$。
:::
::: solution
$f_c = 5.8/1.4 = 4.143\,\mathrm{GHz}$，$a = c/(2f_c\sqrt{\epsilon_r}) = 3\times10^8/(2\times4.143\times10^9\times1.483) = 24.4\,\mathrm{mm}$，而空气填充时为$36.2\,\mathrm{mm}$。TE$_{20}$截止频率为$2f_c = 8.29\,\mathrm{GHz}$，仍然远在其上。波导波长为$\lambda_g = (c/\sqrt{\epsilon_r})/[f\sqrt{1 - (1/1.4)^2}] = 34.9/0.700 = 49.8\,\mathrm{mm}$。代价是：介质损耗（$\alpha_d = k^2\tan\delta/(2\beta)$，对$\tan\delta\approx2\times10^{-4}$的PTFE很小，但在长距离上不可忽略）；壁较小导致导体损耗较高；波阻抗改变为$1/\sqrt{\epsilon_r}$倍（在空气-介质界面上产生反射，必须用渐变段或四分之一波长阶梯匹配）；以及功率容量较低。
:::
:::

::: exercise TE10模的功率 {level=3}
通过对坡印廷矢量积分推导[[#eq-te10-power]]，并用它求WR-90在$10\,\mathrm{GHz}$下传输$10\,\mathrm{kW}$时的峰值电场。然后证明时间平均功率也可写成$P = \tfrac12\abs{V}^2/Z_{\text{pv}}$，其中$V = E_0b$是波导中央两壁之间的电压，并求“功率-电压”阻抗$Z_{\text{pv}}$。
::: solution
推导见[[#thm-te10-power]]的证明：$P = \abs{E_0}^2ab/(4Z_{\text{TE}})$。解出$\abs{E_0} = \sqrt{4PZ_{\text{TE}}/(ab)} = \sqrt{4\times10^4\times499/(0.02286\times0.01016)} = 293\,\mathrm{kV/m}$，约为击穿场强的十分之一。由$V = E_0b$，$P = \abs V^2a/(4bZ_{\text{TE}}) = \tfrac12\abs V^2/Z_{\text{pv}}$给出$Z_{\text{pv}} = 2(b/a)Z_{\text{TE}} = 2(0.4444)(499) = 444\,\Omega$。其他自然的定义（功率-电流、电压-电流）给出不同的值：波导的“特性阻抗”是一种约定，这就是为什么波导电路要用对波归一化、而不是对电压归一化的S参数来描述。
:::
:::
