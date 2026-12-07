在远离发射天线之处，到达你手机的无线电波在手机那几厘米的范围内，看起来就像这样一种波：在垂直于传播方向的平面上，其场处处相同。这种理想化——**均匀平面波**——是麦克斯韦方程组最简单的解，而它已经包含了电磁传播的大部分物理：光速，电场与磁场之间被我们称为本征阻抗的固定比值，波在有损耗媒质中的衰减，把高频电流限制在导体表面的趋肤效应，场的极化，以及由坡印廷矢量描述的功率流。

本章从[[electromagnetics/maxwells-equations]]推导波动方程，先求解无损耗媒质中的平面波，再求解有损耗媒质中的平面波，并讨论低损耗电介质和良导体这两个重要极限。最后讨论功率流与极化。我们通篇使用相量形式，场按$e^{j\omega t}$变化。物理方面的内容见物理图谱的[媒质中的波](/a/physics/lesson.php?c=electrodynamics&l=waves-in-media)。

## 波动方程

在无源（$\rho_v = 0$，$\mathbf J = \mathbf 0$）、无损耗的均匀媒质中，对法拉第定律取旋度并代入安培-麦克斯韦定律：

$$
\nabla\times\nabla\times\mathbf E = -\mu\frac{\partial}{\partial t}\nabla\times\mathbf H = -\mu\epsilon\frac{\partial^2\mathbf E}{\partial t^2} .
$$

利用恒等式$\nabla\times\nabla\times\mathbf E = \nabla(\nabla\cdot\mathbf E) - \nabla^2\mathbf E$以及$\nabla\cdot\mathbf E = 0$（无电荷，$\epsilon$均匀），它成为**波动方程**

$$
\nabla^2\mathbf E = \mu\epsilon\frac{\partial^2\mathbf E}{\partial t^2},
$$ {#eq-wave}

$\mathbf H$服从同样的方程。每个直角坐标分量都满足数学图谱[波动方程](/a/maths/lesson.php?c=pde&l=wave-equation)一章中的标量波动方程，波速为$u = 1/\sqrt{\mu\epsilon}$。若场只依赖于$z$和$t$，通解就是达朗贝尔解

$$
E_x(z,t) = f^+(t - z/u) + f^-(t + z/u) ,
$$

即一个沿$+z$传播的任意形状扰动加上一个沿$-z$传播的扰动，两者都不改变形状。在真空中$u = 1/\sqrt{\mu_0\epsilon_0} = c = 299\,792\,458\,\mathrm{m/s}$精确成立（米就是这样定义的）。

::: widget heat
equation: wave
f: exp(-40*(x - 1.5)^2)
L: 6
k: 1
boundary: dirichlet
caption: 在一段有限长媒质上激发的一个脉冲（这里是一个场分量的类似弦的模型，速度$k = 1$）。初始的凸起分裂成两个高度减半、以相同速度反向传播的脉冲，形状不变，正如达朗贝尔解所说；在两端（它们相当于短路，场保持为零），每个脉冲倒相返回。同样的行为——包括在不匹配端点处的反射——也支配着传输线上的脉冲。
:::

## 无损耗媒质中的平面波

对正弦场，波动方程成为**亥姆霍兹方程**$\nabla^2\mathbf E_s + k^2\mathbf E_s = \mathbf 0$，其中$k = \omega\sqrt{\mu\epsilon}$（见[[electromagnetics/maxwells-equations]]的最后一道习题）。场$\mathbf E_s = E_{xs}(z)\,\mathbf a_x$满足$\mathrm d^2E_{xs}/\mathrm dz^2 = -k^2E_{xs}$，所以$E_{xs} = E_0^+e^{-jkz} + E_0^-e^{+jkz}$。

::: definition 均匀平面波 {#def-plane-wave}
在无损耗媒质中沿$+z$方向传播的**均匀平面波**为

$$
\mathbf E_s = E_0e^{-j\beta z}\,\mathbf a_x, \qquad \mathbf H_s = \frac{E_0}{\eta}e^{-j\beta z}\,\mathbf a_y ,
$$ {#eq-plane-wave}

在时域中即$\mathbf E = E_0\cos(\omega t - \beta z)\,\mathbf a_x$。**相位常数**为$\beta = \omega\sqrt{\mu\epsilon}$（以$\mathrm{rad/m}$为单位），**波长**为$\lambda = 2\pi/\beta$，**相速**为$u_p = \omega/\beta = 1/\sqrt{\mu\epsilon}$，媒质的**本征阻抗**为

$$
\eta = \frac{E_x}{H_y} = \sqrt{\frac\mu\epsilon}, \qquad \eta_0 = \sqrt{\frac{\mu_0}{\epsilon_0}} = 376.73\,\Omega\approx120\pi\,\Omega .
$$ {#eq-eta}
:::

$\mathbf E$与$\mathbf H$之间的关系由法拉第定律得出：$\nabla\times\mathbf E_s = (\partial E_{xs}/\partial z)\,\mathbf a_y = -j\beta E_{xs}\,\mathbf a_y = -j\omega\mu\mathbf H_s$，所以$H_{ys} = (\beta/\omega\mu)E_{xs} = E_{xs}/\eta$。[[#eq-plane-wave]]的三个特点对各向同性媒质中的每一个均匀平面波都成立：

- $\mathbf E$和$\mathbf H$垂直于传播方向：波是**横电磁波**（TEM）。
- $\mathbf E$和$\mathbf H$相互垂直，（在无损耗媒质中）同相，且$\mathbf E\times\mathbf H$指向传播方向。
- 它们的大小之比固定为$\eta$。

沿$-z$方向的波有$\mathbf H_s = -(E_0^-/\eta)e^{+j\beta z}\,\mathbf a_y$：$\mathbf H$的符号翻转，使$\mathbf E\times\mathbf H$仍然指向传播方向。

在相对介电常数为$\epsilon_r$的非磁性电介质中，一切都按**折射率**$n = \sqrt{\epsilon_r}$缩放：$u_p = c/n$，$\lambda = \lambda_0/n$，$\eta = \eta_0/n$。

### 沿任意方向传播的平面波

$z$轴并没有什么特殊之处。沿单位矢量$\mathbf a_k$方向传播的均匀平面波用**波矢量**$\mathbf k = \beta\,\mathbf a_k = k_x\mathbf a_x + k_y\mathbf a_y + k_z\mathbf a_z$写出：

$$
\mathbf E_s = \mathbf E_0e^{-j\mathbf k\cdot\mathbf r}, \qquad \mathbf H_s = \frac{1}{\eta}\,\mathbf a_k\times\mathbf E_s, \qquad \mathbf a_k\cdot\mathbf E_0 = 0 ,
$$ {#eq-k-vector}

其中$k_x^2 + k_y^2 + k_z^2 = \beta^2 = \omega^2\mu\epsilon$。等相位面是垂直于$\mathbf a_k$的平面$\mathbf k\cdot\mathbf r = $常数；沿任何其他方向，相位推进得较慢，所以例如沿$x$轴测得的**视在**波长为$2\pi/k_x$，比$\lambda$长。条件$\mathbf a_k\cdot\mathbf E_0 = 0$就是高斯定律（$\nabla\cdot\mathbf E_s = -j\mathbf k\cdot\mathbf E_s = 0$），而$\mathbf H_s$的表达式就是法拉第定律，因为$\nabla\times$作用于$e^{-j\mathbf k\cdot\mathbf r}$相当于乘以$-j\mathbf k\times$。在[[electromagnetics/reflection-refraction]]中我们需要的正是这种形式，那里入射波、反射波和透射波沿不同方向传播，它们沿边界的波矢量分量必须匹配。

::: quiz
自由空间中的一个平面波为$\mathbf E_s = \mathbf E_0e^{-j(3x + 4z)}$，$x$和$z$以米计。它的频率是多少？
- [ ] $7c/(2\pi)\approx334\,\mathrm{MHz}$
- [x] $5c/(2\pi)\approx239\,\mathrm{MHz}$
- [ ] $4c/(2\pi)\approx191\,\mathrm{MHz}$
- [ ] 不知道$\mathbf E_0$就无法求出。
::: solution
波矢量为$\mathbf k = 3\,\mathbf a_x + 4\,\mathbf a_z\,\mathrm{rad/m}$，所以$\beta = \abs{\mathbf k} = 5\,\mathrm{rad/m}$，$f = \beta c/(2\pi) = 5(2.998\times10^8)/(2\pi) = 239\,\mathrm{MHz}$。波的传播方向与$z$轴成$\arctan(3/4) = 36.9^\circ$，$\mathbf E_0$必须垂直于$3\,\mathbf a_x + 4\,\mathbf a_z$；把$\mathbf k$的分量直接相加而不是把它们的平方相加，就得到第一个错误选项。
:::
:::

::: example 电介质中的波 {#ex-dielectric-wave}
一个峰值场强$E_0 = 10\,\mathrm{V/m}$的$1\,\mathrm{GHz}$平面波在$\epsilon_r = 4$的无损耗非磁性媒质中传播。求$\beta$、$\lambda$、$u_p$、$\eta$以及峰值磁场。
::: solution
$n = 2$，所以$u_p = c/2 = 1.499\times10^8\,\mathrm{m/s}$，$\lambda = u_p/f = 0.150\,\mathrm m$（自由空间$30\,\mathrm{cm}$的一半），$\beta = 2\pi/\lambda = 41.9\,\mathrm{rad/m}$，$\eta = 376.7/2 = 188.4\,\Omega$。峰值磁场为$H_0 = E_0/\eta = 10/188.4 = 53.1\,\mathrm{mA/m}$。在时域中，$\mathbf E = 10\cos(2\pi\times10^9t - 41.9z)\,\mathbf a_x\,\mathrm{V/m}$，$\mathbf H = 0.0531\cos(2\pi\times10^9t - 41.9z)\,\mathbf a_y\,\mathrm{A/m}$。
:::
:::

::: warning 一般而言，相速不是信号速度
在无损耗、无色散的媒质中，所有频率都以$u_p = 1/\sqrt{\mu\epsilon}$传播，脉冲保持形状。在色散媒质（有损耗媒质、等离子体、波导）中，$u_p$依赖于频率，甚至可以超过$c$；这时信息以**群速**$u_g = \mathrm d\omega/\mathrm d\beta$传播，而群速不会超过$c$。不要因为波导中信号的相速超过光速，就断定信号跑得比光快（[[rf-microwave/waveguides]]）。
:::

## 有损耗媒质中的平面波

在电导率为$\sigma$的媒质中，相量形式的安培-麦克斯韦定律为$\nabla\times\mathbf H_s = (\sigma + j\omega\epsilon)\mathbf E_s = j\omega\epsilon_c\mathbf E_s$（[[electromagnetics/maxwells-equations#def-complex-eps]]）。把$\epsilon$换成$\epsilon_c$重复推导，得

$$
\frac{\mathrm d^2E_{xs}}{\mathrm dz^2} = \gamma^2E_{xs}, \qquad \gamma^2 = j\omega\mu(\sigma + j\omega\epsilon) .
$$

::: theorem 有损耗媒质中的传播 {#thm-lossy}
参数为$\sigma$、$\epsilon$、$\mu$的媒质中的均匀平面波为

$$
\mathbf E_s = E_0e^{-\gamma z}\,\mathbf a_x = E_0e^{-\alpha z}e^{-j\beta z}\,\mathbf a_x, \qquad \mathbf H_s = \frac{E_0}{\eta}e^{-\alpha z}e^{-j\beta z}\,\mathbf a_y ,
$$

其中**传播常数**为$\gamma = \alpha + j\beta = \sqrt{j\omega\mu(\sigma + j\omega\epsilon)}$，复**本征阻抗**为$\eta = \sqrt{j\omega\mu/(\sigma + j\omega\epsilon)}$。具体地，

$$
\alpha = \omega\sqrt{\frac{\mu\epsilon}{2}}\left[\sqrt{1 + \left(\frac{\sigma}{\omega\epsilon}\right)^2} - 1\right]^{1/2}, \qquad
\beta = \omega\sqrt{\frac{\mu\epsilon}{2}}\left[\sqrt{1 + \left(\frac{\sigma}{\omega\epsilon}\right)^2} + 1\right]^{1/2} .
$$ {#eq-alpha-beta}
:::

::: proof
写出$\gamma^2 = (\alpha + j\beta)^2 = \alpha^2 - \beta^2 + 2j\alpha\beta$，并与$\gamma^2 = -\omega^2\mu\epsilon + j\omega\mu\sigma$比较：$\beta^2 - \alpha^2 = \omega^2\mu\epsilon$，$2\alpha\beta = \omega\mu\sigma$。又有$\abs{\gamma^2} = \alpha^2 + \beta^2 = \omega^2\mu\epsilon\sqrt{1 + (\sigma/\omega\epsilon)^2}$。把第一个和第三个关系相加、相减，得到$2\beta^2$和$2\alpha^2$，取正平方根（无源媒质沿传播方向衰减）就得到[[#eq-alpha-beta]]。阻抗与前面一样由法拉第定律得出：$\gamma E_{xs} = j\omega\mu H_{ys}$，所以$\eta = j\omega\mu/\gamma = \sqrt{j\omega\mu/(\sigma + j\omega\epsilon)}$。
:::

**衰减常数**$\alpha$以奈培每米为单位：幅值按因子$e^{-\alpha z}$下降，所以功率按$e^{-2\alpha z}$下降，以分贝计的损耗为$20\log_{10}e^{\alpha z} = 8.686\,\alpha z\,\mathrm{dB}$。由于$\eta$是复数，$\mathbf H$滞后于$\mathbf E$，滞后角等于$\eta$的辐角，介于$0^\circ$（无损耗）与$45^\circ$（良导体）之间。

::: widget plot
f: exp(-a*x)*cos(2*pi*(t - x)); exp(-a*x); -exp(-a*x)
x: 0, 5
y: -1.1, 1.1
sliders: t=0:0:2:0.01; a=0.3:0:2:0.05
labels: E_x(z,t); e^{-\alpha z}; -e^{-\alpha z}
caption: 有损耗媒质中平面波$E_x = e^{-\alpha z}\cos(\omega t - \beta z)$的快照，横轴为以波长计的距离，包络为$\pm e^{-\alpha z}$。移动时间滑块$t$（以周期计），观察波峰在固定的包络内向右传播。增大$\alpha$（以每波长奈培计）：在每波长$\alpha = 2\pi$时（大致相当于良导体），波在一个波长内就消失了，这就是趋肤效应。
:::

### 低损耗电介质

当$\sigma/\omega\epsilon\ll1$时，把[[#eq-alpha-beta]]按损耗角正切展开到一阶，得

$$
\alpha\approx\frac\sigma2\sqrt{\frac\mu\epsilon} = \frac{\beta\tan\delta}{2}, \qquad \beta\approx\omega\sqrt{\mu\epsilon}, \qquad \eta\approx\sqrt{\frac\mu\epsilon} .
$$ {#eq-low-loss}

波的传播几乎与在无损耗媒质中一样，只是缓慢地衰减。对[[electromagnetics/maxwells-equations#ex-loss-tangent]]中的层压材料（$1\,\mathrm{GHz}$时$\epsilon_r = 4$，$\tan\delta = 0.02$），$\beta = 41.9\,\mathrm{rad/m}$，$\alpha\approx0.419\,\mathrm{Np/m}$，即$3.64\,\mathrm{dB/m}$；精确公式在四位有效数字内与之一致。

### 良导体与趋肤效应

当$\sigma/\omega\epsilon\gg1$时，[[#eq-alpha-beta]]中方括号内的两项都接近$\sqrt{\sigma/\omega\epsilon}$，于是

$$
\alpha = \beta = \sqrt{\pi f\mu\sigma}, \qquad \eta = \sqrt{\frac{j\omega\mu}{\sigma}} = (1 + j)\sqrt{\frac{\pi f\mu}{\sigma}} = \frac{1+j}{\sigma\delta} .
$$ {#eq-good-conductor}

::: definition 趋肤深度与表面电阻 {#def-skin-depth}
良导体的**趋肤深度**是场幅值衰减到$1/e$所经过的距离：

$$
\delta = \frac1\alpha = \frac{1}{\sqrt{\pi f\mu\sigma}} .
$$ {#eq-skin-depth}

**表面电阻**$R_s = \mathrm{Re}(\eta) = 1/(\sigma\delta)$是厚度为一个趋肤深度的一个正方形导体的电阻：被限制在厚导体表层中的电流，每个正方形表面所呈现的电阻为$R_s$。
:::

在良导体内部，波长$2\pi\delta$非常小，波在一个波长内衰减$e^{-2\pi}$，即$55\,\mathrm{dB}$。对铜（$\sigma = 5.8\times10^7\,\mathrm{S/m}$）：

| $f$ | $50\,\mathrm{Hz}$ | $1\,\mathrm{kHz}$ | $1\,\mathrm{MHz}$ | $1\,\mathrm{GHz}$ | $10\,\mathrm{GHz}$ |
|---|---|---|---|---|---|
| $\delta$ | $9.35\,\mathrm{mm}$ | $2.09\,\mathrm{mm}$ | $66.1\,\mathrm{\mu m}$ | $2.09\,\mathrm{\mu m}$ | $0.66\,\mathrm{\mu m}$ |
| $R_s$ | $1.84\,\mathrm{\mu\Omega}$ | $8.25\,\mathrm{\mu\Omega}$ | $0.261\,\mathrm{m\Omega}$ | $8.25\,\mathrm{m\Omega}$ | $26.1\,\mathrm{m\Omega}$ |

载有交流电流的导线或走线表现相同：电流挤到表面约$\delta$厚的一层中，因为导体自身变化的磁场感应出涡流，抵消了内部的电流。对半径$a\gg\delta$的圆导线，电流实际上在周长为$2\pi a$、厚度为$\delta$的壳层中流动，所以单位长度的电阻为

$$
R'_{\text{ac}}\approx\frac{1}{\sigma2\pi a\delta} = \frac{R_s}{2\pi a} .
$$ {#eq-rac}

::: example 导线的交流电阻 {#ex-rac}
求直径$1\,\mathrm{mm}$的铜导线每米的直流电阻和$10\,\mathrm{MHz}$电阻。
::: solution
直流：$R' = 1/(\sigma\pi a^2) = 1/(5.8\times10^7\times\pi\times(5\times10^{-4})^2) = 0.0220\,\Omega/\mathrm m$。

在$10\,\mathrm{MHz}$时：$\delta = 1/\sqrt{\pi(10^7)(4\pi\times10^{-7})(5.8\times10^7)} = 20.9\,\mathrm{\mu m}$，远小于$a = 500\,\mathrm{\mu m}$，所以[[#eq-rac]]适用：

$$
R'_{\text{ac}} = \frac{1}{(5.8\times10^7)(2\pi\times5\times10^{-4})(2.09\times10^{-5})} = 0.263\,\Omega/\mathrm m,
$$

是直流值的十二倍。比值$a/(2\delta)$按$\sqrt f$增长。高频电感器使用**利兹线**——许多根细的绝缘股线编织在一起，使每根股线轮流占据线束中的每个位置——以均匀分担电流；微波导体镀银或镀金，因为只有最外面几微米承载电流。
:::
:::

::: example 与潜艇通信 {#ex-submarine}
海水的$\sigma = 4\,\mathrm{S/m}$，$\epsilon_r = 81$。求$10\,\mathrm{kHz}$时的趋肤深度和以分贝每米计的衰减，并与$1\,\mathrm{GHz}$比较。
::: solution
在$10\,\mathrm{kHz}$时，$\sigma/\omega\epsilon = 8.9\times10^4$（[[electromagnetics/maxwells-equations]]中的一道习题），所以良导体公式适用：$\delta = 1/\sqrt{\pi(10^4)(4\pi\times10^{-7})(4)} = 2.52\,\mathrm m$，衰减为$8.686/\delta = 3.45\,\mathrm{dB/m}$。位于$20\,\mathrm m$深处的潜艇接收到的信号比海面处低$69\,\mathrm{dB}$：困难，但用非常大的发射功率是可能的，这就是海军运营数百千瓦甚低频电台的原因。在$1\,\mathrm{GHz}$时，$\sigma/\omega\epsilon\approx0.89$，两个极限都不适用；精确公式[[#eq-alpha-beta]]给出$\alpha = 77\,\mathrm{Np/m}$，即$670\,\mathrm{dB/m}$。微波信号根本无法穿透海水。
:::
:::

::: application 微波加热
微波炉工作在$2.45\,\mathrm{GHz}$，在这个频率下室温液态水的复相对介电常数约为$78 - j10$。单位体积吸收的功率为$\tfrac12\omega\epsilon''\abs{E}^2$，即[[electromagnetics/maxwells-equations#def-complex-eps]]中的介质损耗；用这些数值，[[#thm-lossy]]给出$\alpha\approx29\,\mathrm{Np/m}$。因此进入湿润食物的波的功率在$1/(2\alpha)\approx1.7\,\mathrm{cm}$内降到$1/e$。这就是为什么大块食物像在普通烤箱中一样由外向内熟（只是更快），也是为什么冰——它在这个频率下的$\epsilon''$要小数百倍——解冻不均匀：液态部分吸收能量并升温，冻结部分则不然。这个频率并不是水分子的共振频率（室温下那个弛豫峰在$20\,\mathrm{GHz}$附近）；它是一个分配给工业用途的频段，而较低的损耗意味着更深、更均匀的加热。
:::

::: example 屏蔽层的设计 {#ex-shield}
一个机箱必须仅靠吸收就使穿透其壁的场衰减$60\,\mathrm{dB}$。求所需的壁厚：(a) $1\,\mathrm{MHz}$下的铜；(b) $50\,\mathrm{Hz}$下的铜；(c) $50\,\mathrm{Hz}$下$\sigma = 10^7\,\mathrm{S/m}$、$\mu_r = 1000$的钢。
::: solution
厚度为$t$时的吸收为$8.686\,t/\delta$分贝，所以$t = (60/8.686)\,\delta = 6.91\,\delta$。

(a) $\delta = 66.1\,\mathrm{\mu m}$，所以$t = 0.46\,\mathrm{mm}$：一块普通的铜板就绰绰有余。

(b) $\delta = 9.35\,\mathrm{mm}$，所以$t = 65\,\mathrm{mm}$：不切实际。

(c) $\delta = 1/\sqrt{\pi(50)(1000\times4\pi\times10^{-7})(10^7)} = 0.71\,\mathrm{mm}$，所以$t = 4.9\,\mathrm{mm}$。磁导率做到了单靠电导率做不到的事。因此低频磁屏蔽（变压器周围、MRI室、灵敏仪器）用钢或高磁导率镍铁合金制成，它们还能把磁通引导到被保护空间之外。（完整的屏蔽分析还要加上每个表面上的反射损耗，它对电场很大，对低频磁场很小；见[[electromagnetics/reflection-refraction]]。）
:::
:::

::: quiz
铜在$1\,\mathrm{MHz}$时的趋肤深度为$66\,\mathrm{\mu m}$。在$4\,\mathrm{MHz}$时是多少？
- [ ] $264\,\mathrm{\mu m}$
- [ ] $16.5\,\mathrm{\mu m}$
- [x] $33\,\mathrm{\mu m}$
- [ ] $66\,\mathrm{\mu m}$，因为它只取决于材料
::: solution
$\delta = 1/\sqrt{\pi f\mu\sigma}\propto f^{-1/2}$，所以频率变为四倍时趋肤深度减半：$33\,\mathrm{\mu m}$。
:::
:::

## 功率流：坡印廷矢量

波携带能量。要知道携带多少、沿什么方向，就把麦克斯韦的两个旋度方程合成一个能量平衡式。

::: theorem 坡印廷定理 {#thm-poynting}
对线性时不变媒质中的场，**坡印廷矢量**$\mathbf S = \mathbf E\times\mathbf H$（以$\mathrm{W/m^2}$为单位）对以闭合曲面$S$为边界的任何体积$V$满足

$$
-\oint_S(\mathbf E\times\mathbf H)\cdot\mathrm d\mathbf S = \frac{\mathrm d}{\mathrm dt}\int_V\left(\frac12\epsilon E^2 + \frac12\mu H^2\right)\mathrm dv + \int_V\sigma E^2\,\mathrm dv .
$$ {#eq-poynting}

穿过曲面流入的功率，等于储存的电能和磁能的增加率加上内部消耗的欧姆功率。
:::

::: proof
利用恒等式$\nabla\cdot(\mathbf E\times\mathbf H) = \mathbf H\cdot(\nabla\times\mathbf E) - \mathbf E\cdot(\nabla\times\mathbf H)$并代入旋度方程：

$$
\nabla\cdot(\mathbf E\times\mathbf H) = -\mathbf H\cdot\mu\frac{\partial\mathbf H}{\partial t} - \mathbf E\cdot\left(\sigma\mathbf E + \epsilon\frac{\partial\mathbf E}{\partial t}\right) = -\frac{\partial}{\partial t}\left(\frac12\mu H^2 + \frac12\epsilon E^2\right) - \sigma E^2 .
$$

在$V$上积分，并对左边应用散度定理。
:::

对时谐场，有用的量是一个周期内的时间平均。用相量（峰值），与电路中复功率（[[circuits-2/ac-power]]）相同的代数给出

$$
\mathbf S_{\text{av}} = \frac12\,\mathrm{Re}\bigl[\mathbf E_s\times\mathbf H_s^*\bigr] .
$$ {#eq-s-avg}

对无损耗媒质中的平面波，$\mathbf E_s\times\mathbf H_s^* = (\abs{E_0}^2/\eta)\,\mathbf a_z$，所以平均功率密度为

$$
S_{\text{av}} = \frac{\abs{E_0}^2}{2\eta} = \frac12\eta\abs{H_0}^2 ,
$$ {#eq-plane-power}

它是$V^2/(2R)$在场中的对应，$\eta$扮演电阻的角色。在有损耗媒质中，它按$e^{-2\alpha z}$衰减，并且在第一种形式中$\eta$要换成$\abs{\eta}^2/\mathrm{Re}(\eta)$。

::: example 由功率密度求场强 {#ex-power-density}
对[[#ex-dielectric-wave]]中的波（$E_0 = 10\,\mathrm{V/m}$，$\eta = 188.4\,\Omega$），求平均功率密度。大气层顶部$1361\,\mathrm{W/m^2}$的太阳辐照度对应于自由空间中多大的峰值场强？
::: solution
$S_{\text{av}} = 10^2/(2\times188.4) = 0.265\,\mathrm{W/m^2}$。对阳光，（粗略地）把它当作单个平面波，$E_0 = \sqrt{2\eta_0S} = \sqrt{2(376.7)(1361)} = 1.01\times10^3\,\mathrm{V/m}$，即有效值约$716\,\mathrm{V/m}$。阳光是许多频率和极化的叠加，所以这是一个等效有效值，而不是单次测量所能显示的场。
:::
:::

::: application 电路中的坡印廷矢量
坡印廷定理对普通电路说出了一件令人吃惊的事。在用两根导线连接到电阻的电池周围，$\mathbf E$穿过两导体之间的空间从正导体指向负导体，$\mathbf H$环绕每根导线；它们的叉积沿导线方向、背离电池，并从周围空间**进入**电阻。电阻中消耗的能量是由场携带、穿过其表面进入的，而不是沿铜导体内部输送的。这与传输线（[[electromagnetics/transmission-lines]]）的图景相同，在那里功率由两导体之间的电介质承载，导体只是引导它。
:::

## 极化

平面波中$\mathbf E$的方向不一定是固定的。把两个沿$+z$传播、场相互正交的波叠加起来，

$$
\mathbf E_s = \left(E_1\,\mathbf a_x + E_2e^{j\psi}\,\mathbf a_y\right)e^{-j\beta z}, \qquad \mathbf E(0,t) = E_1\cos\omega t\,\mathbf a_x + E_2\cos(\omega t + \psi)\,\mathbf a_y ,
$$

其中$E_1, E_2\ge0$，在一个固定平面内$\mathbf E$的矢端描出一个椭圆。

::: definition 极化 {#def-polarisation}
波的**极化**是在固定点处、沿传播方向观察时$\mathbf E$的矢端所描出的图形。

- **线极化**：$\psi = 0$或$\pi$（两分量同相或反相）；矢端在一条直线上运动。
- **圆极化**：$E_1 = E_2$且$\psi = \pm\pi/2$；矢端以角速度$\omega$在一个圆上运动。
- **椭圆极化**：其他所有情形。

按照IEEE约定，若右手拇指沿传播方向时四指弯曲的方向与$\mathbf E$的旋转方向一致，则极化是**右旋**的；对沿$+z$的波，这就是$\psi = -\pi/2$（$\mathbf E_s\propto\mathbf a_x - j\mathbf a_y$）。**轴比**是椭圆长轴与短轴之比。
:::

::: widget parametric
fx: cos(t)
fy: r*cos(t + p)
t: 0, 2pi
x: -1.5, 1.5
y: -1.5, 1.5
sliders: r=1:0:1.5:0.05; p=-1.5708:-3.1416:3.1416:0.01
caption: 固定点处$\mathbf E = \cos\omega t\,\mathbf a_x + r\cos(\omega t + \psi)\,\mathbf a_y$的矢端，$t$代表$\omega t$，$p$代表以弧度计的$\psi$。当$r = 1$且$\psi = -\pi/2$（初始值）时，矢端按图示逆时针描出一个圆，对于从屏幕中朝你传播出来的波，这是右旋的；把$\psi$改为$+\pi/2$，它就顺时针旋转，是左旋的。令$\psi = 0$得到$45^\circ$方向的线极化，令$r = 0$得到沿$x$的线极化，其他取值都得到椭圆。移动的点显示旋转方向。
:::

只要天线与波相遇，极化就很重要。线极化天线完全接收不到与之垂直极化的波（原则上为无穷多分贝的**极化失配**），从圆极化波中只接收到一半功率。卫星链路使用圆极化，这样接收天线的取向以及电离层中极化面的法拉第旋转都无关紧要；GPS信号是右旋圆极化的。

::: example 识别极化方式 {#ex-polarisation}
判断下列波的极化方式：(a) $\mathbf E = 3\cos(\omega t - \beta z)\,\mathbf a_x - 4\cos(\omega t - \beta z)\,\mathbf a_y$；(b) $\mathbf E = 5\cos(\omega t - \beta z)\,\mathbf a_x + 5\sin(\omega t - \beta z)\,\mathbf a_y$；(c) $\mathbf E_s = (2\,\mathbf a_x + j\,\mathbf a_y)e^{-j\beta z}$。
::: solution
(a) 两分量反相（$\psi = \pi$）：**线极化**，沿直线$3\,\mathbf a_x - 4\,\mathbf a_y$，与$x$轴成$-53.1^\circ$，幅值为$5$。

(b) $\sin\theta = \cos(\theta - \pi/2)$，所以$E_1 = E_2 = 5$，$\psi = -\pi/2$：**圆极化**。在$z = 0$处，$\omega t = 0$时$\mathbf E$沿$+x$，四分之一周期后沿$+y$，所以它从$x$转向$y$，从$+z$回头朝波源方向看去是逆时针的。拇指沿$+z$时，右手四指从$x$弯向$y$，所以该波是**右旋圆极化**的，与$\psi = -\pi/2$一致。

(c) $j = e^{j\pi/2}$，所以$E_1 = 2$，$E_2 = 1$，$\psi = +\pi/2$：**椭圆极化**，左旋，轴比为$2$。
:::
:::

::: history
麦克斯韦对电磁波的预言（1865）由赫兹（Heinrich Hertz）于1887—1888年证实。坡印廷（John Henry Poynting）于1884年推导出能流定理，亥维赛（Oliver Heaviside）在同一年独立地得到了它。兰姆（Horace Lamb）于1883年、亥维赛于1885—1886年分析了圆导线中的趋肤效应，瑞利勋爵（Lord Rayleigh）于1886年讨论了它对导体交流电阻的影响；19世纪80年代末和90年代最早的大型交流电力系统在选定导线截面时必须考虑它。光的极化由马吕斯（Étienne-Louis Malus）于1808年发现，并由菲涅耳（Augustin Fresnel）在19世纪20年代解释为横波，这使它成为“光是电磁波”最有力的早期论据之一。
:::

## 后续内容

平面波是此后一切内容的基本构件。在[[electromagnetics/reflection-refraction]]中，平面波遇到边界，两种媒质的本征阻抗决定了反射多少，正如传输线上负载阻抗与线路阻抗所起的作用。本章的趋肤深度和表面电阻决定了[[electromagnetics/transmission-lines]]中以及[[rf-microwave/waveguides]]中波导的导体损耗。光纤通过全内反射引导平面波（[[photonics/optical-fibres]]），而每副天线的远场在局部都是一个平面波，其功率密度由[[#eq-plane-power]]给出（[[rf-microwave/antennas]]）。

::: summary
- 无源媒质中的麦克斯韦方程组给出波动方程；在真空中波以$c = 1/\sqrt{\mu_0\epsilon_0} = 299\,792\,458\,\mathrm{m/s}$传播。
- 均匀平面波是TEM波：$\mathbf E\perp\mathbf H\perp$传播方向，$E/H = \eta = \sqrt{\mu/\epsilon}$，$\eta_0\approx377\,\Omega$；在电介质中，$u = c/n$，$\lambda = \lambda_0/n$，$\eta = \eta_0/n$。
- 在有损耗媒质中$\gamma = \alpha + j\beta = \sqrt{j\omega\mu(\sigma + j\omega\epsilon)}$；幅值按$e^{-\alpha z}$衰减，即每米$8.686\alpha$ dB。
- 低损耗电介质：$\alpha\approx\beta\tan\delta/2$。良导体：$\alpha = \beta = 1/\delta$，$\delta = 1/\sqrt{\pi f\mu\sigma}$，$\eta = (1+j)/(\sigma\delta)$。
- 交流电流挤到厚度为$\delta$的表层中；圆导线的$R'_{\text{ac}}\approx1/(2\pi a\sigma\delta)$。靠吸收实现屏蔽需要几个趋肤深度的厚度。
- 功率沿$\mathbf E\times\mathbf H$流动；时间平均密度为$\tfrac12\mathrm{Re}(\mathbf E_s\times\mathbf H_s^*)$，对平面波为$\abs{E_0}^2/(2\eta)$。
- 根据两个正交分量的幅值和相对相位，极化分为线极化、圆极化或椭圆极化；旋向以拇指沿传播方向来定义。
:::

## 习题

::: exercise 电介质中的波长 {level=1 check="1/3"}
一个$300\,\mathrm{MHz}$的波在$\epsilon_r = 9$的无损耗非磁性媒质中传播。求其波长，以米为单位。
::: solution
$\lambda_0 = c/f = 1.0\,\mathrm m$，$n = 3$，所以$\lambda = 0.333\,\mathrm m$。
:::
:::

::: exercise 聚乙烯的本征阻抗 {level=1 check="sqrt(4*pi*1e-7/(2.25*8.854187817e-12))"}
求聚乙烯（$\epsilon_r = 2.25$，非磁性，低损耗）的本征阻抗，以欧姆为单位。
::: solution
$\eta = \eta_0/\sqrt{2.25} = 376.7/1.5 = 251\,\Omega$。
:::
:::

::: exercise 铝中的趋肤深度 {level=1 check="1/sqrt(pi*60*4*pi*1e-7*3.8e7)"}
求铝（$\sigma = 3.8\times10^7\,\mathrm{S/m}$）在$60\,\mathrm{Hz}$时的趋肤深度，以米为单位。为什么高压架空线的导线常常是绕在钢芯外的多股铝绞线，而不是实心的？
::: solution
$\delta = 1/\sqrt{\pi(60)(4\pi\times10^{-7})(3.8\times10^7)} = 10.5\,\mathrm{mm}$。比约$2\delta$厚得多的实心导体，其中心部分几乎不承载电流，所以大截面导线由多股绞合而成（中心用钢芯提供强度，反正那里也几乎没有电流）；承载非常大电流的导体则采用空心管或若干根分裂导线。
:::
:::

::: exercise 由功率密度求场强 {level=2 check="sqrt(2*376.7303*1e-3)"}
自由空间中一个平面波的平均功率密度为$1\,\mathrm{mW/m^2}$。求峰值电场（以$\mathrm{V/m}$为单位）和峰值磁场。
::: solution
$E_0 = \sqrt{2\eta_0S} = \sqrt{2(376.7)(10^{-3})} = 0.868\,\mathrm{V/m}$，$H_0 = E_0/\eta_0 = 2.30\,\mathrm{mA/m}$。
:::
:::

::: exercise 低损耗电介质中的衰减 {level=2 check="8.686*0.5*2*pi*10e9*sqrt(2.1)/299792458*0.0002"}
PTFE在$10\,\mathrm{GHz}$时$\epsilon_r = 2.1$，$\tan\delta = 0.0002$。求平面波在其中的衰减，以$\mathrm{dB/m}$为单位。
::: solution
$\beta = 2\pi f\sqrt{\epsilon_r}/c = 2\pi(10^{10})(1.449)/(2.998\times10^8) = 303.6\,\mathrm{rad/m}$，所以$\alpha = \beta\tan\delta/2 = 0.0304\,\mathrm{Np/m}$，即$0.264\,\mathrm{dB/m}$。这就是PTFE成为低损耗微波电缆首选电介质的原因。
:::
:::

::: exercise 交流与直流电阻之比 {level=2 check="5e-4/(2/sqrt(pi*1e8*4*pi*1e-7*5.8e7))"}
对[[#ex-rac]]中$1\,\mathrm{mm}$的铜导线，用[[#eq-rac]]求$100\,\mathrm{MHz}$时的比值$R_{\text{ac}}/R_{\text{dc}}$。
::: solution
比值为$\dfrac{\sigma\pi a^2}{\sigma2\pi a\delta} = \dfrac{a}{2\delta}$。在$100\,\mathrm{MHz}$时$\delta = 6.61\,\mathrm{\mu m}$，所以比值为$500/(2\times6.61) = 37.8$；它按$\sqrt f$增长（在$10\,\mathrm{MHz}$时为十二，在$100\,\mathrm{MHz}$时是它的$\sqrt{10}$倍）。
:::
:::

::: exercise 极化 {level=2}
判断$\mathbf E = 2\cos(\omega t + \beta z)\,\mathbf a_x + 2\sin(\omega t + \beta z)\,\mathbf a_y$的极化方式和旋向。
::: solution
该波沿$-z$传播。在$z = 0$处，$\omega t = 0$时$\mathbf E$沿$+x$，四分之一周期后沿$+y$：它从$x$转向$y$，从$+z$看去是逆时针的。拇指沿传播方向（$-z$）时，右手四指从$y$弯向$x$（从$+z$看去是顺时针），与旋转方向相反，所以该波是**左旋圆极化**的。（沿$+z$传播的同样场图将是右旋的：旋向取决于传播方向。）
:::
:::

::: exercise 1 GHz下的海水 {level=3 check="77.44"}
用[[#eq-alpha-beta]]计算海水（$\sigma = 4\,\mathrm{S/m}$，$\epsilon_r = 81$）在$1\,\mathrm{GHz}$时的$\alpha$（以$\mathrm{Np/m}$为单位）和$\beta$。与良导体近似和低损耗近似的预测进行比较，并解释为什么两者都不适用。
::: hint
先计算$\sigma/\omega\epsilon$和$\omega\sqrt{\mu\epsilon/2}$。
:::
::: solution
$\sigma/\omega\epsilon = 0.888$，$\sqrt{1 + 0.888^2} = 1.337$。又$\omega\sqrt{\mu\epsilon/2} = (2\pi\times10^9)\sqrt{81}/(c\sqrt2) = 133.4\,\mathrm{m^{-1}}$。于是$\alpha = 133.4\sqrt{0.337} = 77.4\,\mathrm{Np/m}$，$\beta = 133.4\sqrt{2.337} = 203.9\,\mathrm{rad/m}$。良导体公式给出$\alpha = \beta = \sqrt{\pi f\mu\sigma} = 125.7\,\mathrm{m^{-1}}$，低损耗公式给出$\alpha = (\sigma/2)\sqrt{\mu/\epsilon} = 83.8\,\mathrm{Np/m}$，$\beta = 188.6\,\mathrm{rad/m}$。两者都不准确，因为损耗角正切接近$1$：传导电流与位移电流相当，需要使用完整的公式。
:::
:::

::: exercise 导体吸收的功率 {level=3}
良导体中的平面波在$z > 0$时为$\mathbf H_s = H_0e^{-z/\delta}e^{-jz/\delta}\,\mathbf a_y$。证明在$z = 0$处进入导体的单位面积时间平均功率为$\tfrac12R_s\abs{H_0}^2$，并证明把欧姆损耗密度$\tfrac12\abs{\mathbf J_s}^2/\sigma$对深度积分也得到同样的结果。
::: hint
利用$\mathbf E_s = \eta H_{ys}\,\mathbf a_x$，其中$\eta = (1+j)/(\sigma\delta)$，以及$\mathbf J_s = \sigma\mathbf E_s$。
:::
::: solution
在$z = 0$处，$\mathbf E_s = \eta H_0\,\mathbf a_x$，$S_{\text{av}} = \tfrac12\mathrm{Re}(\eta)\abs{H_0}^2 = \tfrac12R_s\abs{H_0}^2$。在内部，$\abs{\mathbf J_s} = \sigma\abs{\eta}\abs{H_0}e^{-z/\delta} = \sqrt2\abs{H_0}e^{-z/\delta}/\delta$，所以单位面积的损耗为

$$
\int_0^\infty\frac{\abs{\mathbf J_s}^2}{2\sigma}\,\mathrm dz = \frac{2\abs{H_0}^2}{2\sigma\delta^2}\int_0^\infty e^{-2z/\delta}\,\mathrm dz = \frac{\abs{H_0}^2}{\sigma\delta^2}\cdot\frac\delta2 = \frac12\frac{\abs{H_0}^2}{\sigma\delta},
$$

它等于$\tfrac12R_s\abs{H_0}^2$。这就是用来计算传输线和波导壁上导体损耗的公式：先把导体当作理想导体求出壁上的切向$\mathbf H$，再用$R_s$乘以$\tfrac12\abs{H_t}^2$。
:::
:::
