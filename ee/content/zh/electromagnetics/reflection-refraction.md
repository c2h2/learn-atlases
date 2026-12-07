窗户会微弱地映出你身后房间的影像，金属板几乎完全反射雷达脉冲，带紫色镀膜的相机镜头比裸玻璃反射得少得多，而被困在光纤中的光可以传播数公里而不从光纤壁逸出。这四者是同一现象：平面波遇到两种媒质的分界面，[[electromagnetics/maxwells-equations]]中的边界条件迫使波的一部分返回，让其余部分通过。这两部分的比例取决于两种媒质的本征阻抗、入射角以及波的极化。

本章讨论平面分界面。我们从**垂直入射**开始，那里的分析很简短，而所得结果（反射系数和透射系数、驻波、驻波比）可以逐字搬到传输线上。多层结构引出用于增透膜和天线罩的四分之一波长匹配层。然后，**斜入射**带来斯涅耳定律、两种极化的菲涅耳系数、使一种极化完全不反射的布儒斯特角，以及全内反射及其倏逝波。均匀平面波、本征阻抗和波矢量来自[[electromagnetics/plane-waves]]。

## 垂直入射

设媒质1（$z < 0$，本征阻抗$\eta_1$）与媒质2（$z > 0$，$\eta_2$）在平面$z = 0$处相接。一个沿$x$方向极化的平面波从媒质1沿$+z$方向入射。一般地，它一部分被反射，一部分被透射，所以我们写出三个波：

$$
\begin{aligned}
\text{入射波：}\quad &\mathbf E_s^i = E_0^ie^{-j\beta_1z}\,\mathbf a_x, & \mathbf H_s^i &= \frac{E_0^i}{\eta_1}e^{-j\beta_1z}\,\mathbf a_y,\\
\text{反射波：}\quad &\mathbf E_s^r = E_0^re^{+j\beta_1z}\,\mathbf a_x, & \mathbf H_s^r &= -\frac{E_0^r}{\eta_1}e^{+j\beta_1z}\,\mathbf a_y,\\
\text{透射波：}\quad &\mathbf E_s^t = E_0^te^{-j\beta_2z}\,\mathbf a_x, & \mathbf H_s^t &= \frac{E_0^t}{\eta_2}e^{-j\beta_2z}\,\mathbf a_y .
\end{aligned}
$$

$\mathbf H_s^r$中的负号使$\mathbf E\times\mathbf H$指向反射波的传播方向$-z$。

::: theorem 垂直入射时的反射与透射 {#thm-normal}
在没有面电流的平面分界面上，电场的**反射系数**$\Gamma$和**透射系数**$\tau$为

$$
\Gamma = \frac{E_0^r}{E_0^i} = \frac{\eta_2 - \eta_1}{\eta_2 + \eta_1}, \qquad \tau = \frac{E_0^t}{E_0^i} = \frac{2\eta_2}{\eta_2 + \eta_1} = 1 + \Gamma .
$$ {#eq-gamma}

入射功率中被反射和被透射的比例分别为$\abs{\Gamma}^2$和$1 - \abs{\Gamma}^2$；对无损耗媒质，后者等于$\abs{\tau}^2\eta_1/\eta_2$。
:::

::: proof
$\mathbf E$和$\mathbf H$都与分界面相切，在没有面电流时两者在$z = 0$处都连续（[[electromagnetics/maxwells-equations#thm-bc-general]]）：

$$
E_0^i + E_0^r = E_0^t, \qquad \frac{E_0^i - E_0^r}{\eta_1} = \frac{E_0^t}{\eta_2} .
$$

把第一式代入第二式，得$\eta_2(E_0^i - E_0^r) = \eta_1(E_0^i + E_0^r)$，由此得到$\Gamma$；再由第一式得$\tau = 1 + \Gamma$。至于功率，三个波的时间平均功率密度分别为$\abs{E_0^{i,r}}^2/(2\eta_1)$和$\abs{E_0^t}^2/(2\eta_2)$（无损耗媒质）；除以入射波的功率密度，得$\abs\Gamma^2$和$\abs\tau^2\eta_1/\eta_2$，一行代数运算表明$\abs\tau^2\eta_1/\eta_2 = 4\eta_1\eta_2/(\eta_1 + \eta_2)^2 = 1 - \Gamma^2$，所以能量守恒。
:::

对非磁性媒质$\eta = \eta_0/n$，反射系数成为$\Gamma = (n_1 - n_2)/(n_1 + n_2)$。从低折射率进入高折射率时$\Gamma < 0$：反射电场反相。注意$\tau$可以超过$1$（当$\eta_2 > \eta_1$时）；透射**场**可以比入射场大，而透射**功率**仍然较小。

::: example 玻璃表面的光 {#ex-glass}
空气中的光垂直入射到玻璃表面（$n = 1.5$）。求$\Gamma$、$\tau$以及被反射和被透射的功率比例。
::: solution
$\Gamma = (1 - 1.5)/(1 + 1.5) = -0.2$，$\tau = 1 + \Gamma = 0.8$。反射功率比例为$\Gamma^2 = 0.04$，所以在每个空气-玻璃表面上有$4\,\%$的光被反射，$96\,\%$被透射；作为检验，$\tau^2\eta_1/\eta_2 = 0.64\times1.5 = 0.96$。有两个表面的窗户反射约$8\,\%$，这就是为什么夜里外面的光很弱时你会看到自己的倒影；而一个由十片未镀膜镜片组成的相机镜头会因反射损失一半以上的光，并使图像充满眩光。
:::
:::

### 驻波

在媒质1中，入射波与反射波相加。设$\Gamma = \abs\Gamma e^{j\theta_\Gamma}$，总场为

$$
E_{xs}(z) = E_0^i\left(e^{-j\beta_1z} + \Gamma e^{j\beta_1z}\right), \qquad \abs{E_{xs}(z)} = \abs{E_0^i}\sqrt{1 + \abs\Gamma^2 + 2\abs\Gamma\cos(2\beta_1z + \theta_\Gamma)} .
$$ {#eq-standing}

幅值不再均匀：它在空间中于$\abs{E_0^i}(1 + \abs\Gamma)$与$\abs{E_0^i}(1 - \abs\Gamma)$之间振荡，最大值与最小值相距四分之一波长，图样每半个波长重复一次。这是**部分驻波**（行驻波）。

::: definition 驻波比 {#def-swr}
**驻波比**是驻波图样中场幅值的最大值与最小值之比：

$$
s = \frac{\abs E_{\max}}{\abs E_{\min}} = \frac{1 + \abs\Gamma}{1 - \abs\Gamma}, \qquad \abs\Gamma = \frac{s-1}{s+1} .
$$ {#eq-swr}

它的范围从$1$（无反射）到$\infty$（全反射）。最大值出现在$2\beta_1z + \theta_\Gamma = 2m\pi$处，最小值出现在它等于$(2m+1)\pi$处。
:::

用可移动探针测量$s$和一个最小值的位置，就能同时得到$\abs\Gamma$及其相位，从而得到未知阻抗$\eta_2$：在网络分析仪出现之前，微波阻抗就是这样用开槽线测量的。

::: widget plot
f: sqrt(1 + G^2 + 2*G*cos(4*pi*x)); cos(2*pi*(t - x)) + G*cos(2*pi*(t + x))
x: -2, 0
y: -2.1, 2.1
sliders: G=-0.2:-1:1:0.01; t=0:0:1:0.01
labels: \lvert E\rvert; E(z,t)
caption: 对实反射系数$\Gamma$，媒质1中的场（距离$z$以波长计，分界面在$z = 0$），这里$\Gamma$的初始值为$-0.2$，对应空气-玻璃。光滑曲线是驻波包络[[#eq-standing]]；另一条是瞬时场的快照，可以用时间滑块$t$（以周期计）使它动起来：它总是保持在包络之内。令$\Gamma = 0$得到纯行波，$\Gamma = -1$对应理想导体（从壁开始，每半个波长一个波节），$\Gamma = +1$则在壁处出现场的最大值。
:::

### 导体上的反射

理想导体的$\eta_2 = 0$，所以$\Gamma = -1$，$\tau = 0$。导体前方的总场为

$$
E_{xs} = E_0^i\left(e^{-j\beta_1z} - e^{j\beta_1z}\right) = -2jE_0^i\sin\beta_1z, \qquad E_x(z,t) = 2E_0^i\sin\beta_1z\,\sin\omega t ,
$$

这是一个**纯驻波**，$\mathbf E$的零点在壁上以及离壁每半个波长处，在离壁四分之一波长处出现两倍入射幅值的最大值。磁场的图样正好相反：$H_{ys} = (2E_0^i/\eta_1)\cos\beta_1z$，在壁上最大，并在那里等于面电流密度。没有功率穿过任何平面：时间平均坡印廷矢量处处为零，能量在电场与磁场之间来回交换。

真实金属的$\eta_2 = (1+j)R_s$很小但不为零，其中$R_s$见[[electromagnetics/plane-waves#def-skin-depth]]。对$1\,\mathrm{GHz}$下的铜，$R_s = 8.25\,\mathrm{m\Omega}$，$\abs\Gamma = 0.999956$：导体吸收入射功率的$1 - \abs\Gamma^2\approx4R_s/\eta_0 = 8.8\times10^{-5}$，其余全部反射。

::: example 金属板前方的驻波 {#ex-pec-standing}
空气中一个峰值场强为$100\,\mathrm{V/m}$的$2.45\,\mathrm{GHz}$平面波垂直入射到一面平坦的金属壁上。电场的最大值和零点在哪里？它们有多大？
::: solution
$\lambda = c/f = 2.998\times10^8/2.45\times10^9 = 12.24\,\mathrm{cm}$。电场在壁上以及壁前$\lambda/2 = 6.12\,\mathrm{cm}$、$12.24\,\mathrm{cm}$……处为零，并在$\lambda/4 = 3.06\,\mathrm{cm}$、$9.18\,\mathrm{cm}$……处达到峰值$2\times100 = 200\,\mathrm{V/m}$。微波炉是一个充满驻波的金属盒，其中有类似的、相距几厘米的热点和冷点；转盘带着食物穿过它们。在家里估算光速的一个经典方法是：让转盘停转，加热一盘巧克力，测量融化点之间的距离（约$6\,\mathrm{cm}$），再乘以炉上标注频率的两倍。
:::
:::

::: quiz
空气中的一个波（$\eta_1 = 377\,\Omega$）垂直入射到某媒质上，测得驻波图样的$s = 3$，且分界面处是电场**最小值**。若第二种媒质无损耗，$\eta_2$是多少？
- [ ] $1131\,\Omega$
- [x] $126\,\Omega$
- [ ] $188\,\Omega$
- [ ] $377\,\Omega$
::: solution
$\abs\Gamma = (s-1)/(s+1) = 0.5$。分界面处为最小值，意味着入射场和反射场在那里反相，所以$\Gamma = -0.5$。于是$\eta_2 = \eta_1(1+\Gamma)/(1-\Gamma) = 377\times0.5/1.5 = 126\,\Omega$，即$\eta_1/s$。（若分界面处为最大值，则$\Gamma = +0.5$，$\eta_2 = s\eta_1 = 1131\,\Omega$。）
:::
:::

## 多层结构与阻抗匹配

当波穿过一块平板从另一侧出来时，来自两个面的反射会发生干涉。处理任意多层最简洁的方法，是使用总场的**波阻抗**$Z(z) = E_{xs}(z)/H_{ys}(z)$。在阻抗为$\eta$的媒质中，在波阻抗为$Z_L$的平面前方距离$\ell$处，波阻抗为

$$
Z_{\text{in}} = \eta\,\frac{Z_L + j\eta\tan\beta\ell}{\eta + jZ_L\tan\beta\ell} ,
$$ {#eq-zin-layer}

因为在每个分界面上切向$\mathbf E$和$\mathbf H$连续，从而它们之比也连续。这正是传输线（[[electromagnetics/transmission-lines]]）的输入阻抗公式，只是用$\eta$代替了特性阻抗；推导在那里给出。于是入射波所看到的反射系数为$\Gamma = (Z_{\text{in}} - \eta_1)/(Z_{\text{in}} + \eta_1)$。有两种特殊厚度很突出：

- **半波长层**，$\beta\ell = \pi$：$\tan\beta\ell = 0$，$Z_{\text{in}} = Z_L$。在该频率下，无论材料如何，这一层都是“隐形”的。由于这个原因，天线罩（保护雷达天线的外罩）常常做成半个波长厚（在天线罩材料中的波长）。
- **四分之一波长层**，$\beta\ell = \pi/2$：$\tan\beta\ell\to\infty$，$Z_{\text{in}} = \eta^2/Z_L$。阻抗为$\eta = \sqrt{\eta_1Z_L}$的一层使$Z_{\text{in}} = \eta_1$，完全消除反射。

::: example 增透膜的设计 {#ex-ar-coating}
设计一层单层膜，在可见光谱的中心$\lambda_0 = 550\,\mathrm{nm}$处抑制空气中玻璃（$n_3 = 1.5$）的反射。理想的折射率应是多少？用氟化镁（$n_2 = 1.38$，通常的实际选择）能达到多大的反射率？
::: solution
对非磁性媒质$\eta = \eta_0/n$，所以匹配条件$\eta_2 = \sqrt{\eta_1\eta_3}$成为$n_2 = \sqrt{n_1n_3} = \sqrt{1.5} = 1.225$。很少有耐用材料的折射率这么低；于是改用$n_2 = 1.38$的MgF$_2$。它的厚度是其内部波长的四分之一：

$$
\ell = \frac{\lambda_0}{4n_2} = \frac{550}{4\times1.38} = 99.6\,\mathrm{nm} .
$$

有了四分之一波长层，$Z_{\text{in}} = \eta_2^2/\eta_3$，用折射率表示为

$$
\Gamma = \frac{n_1n_3 - n_2^2}{n_1n_3 + n_2^2} = \frac{1.5 - 1.904}{1.5 + 1.904} = -0.119, \qquad \abs\Gamma^2 = 1.4\,\% ,
$$

而裸玻璃为$4\,\%$。在可见光谱的两端，这一层不再恰好是四分之一波长，反射率上升；残余反射在绿光处最弱，在红光和蓝光处较强，这就是镀膜镜头看起来呈紫色的原因。使用几种材料的多层膜能使整个波段内的反射率低于$0.5\,\%$。
:::
:::

## 斜入射

现在让波以与法线成$\theta_i$的角度入射。选取分界面为平面$z = 0$，**入射面**（包含入射方向和法线）为$xz$平面。入射波、反射波和透射波的波矢量分别为$\mathbf k_i$、$\mathbf k_r$、$\mathbf k_t$（[[electromagnetics/plane-waves#eq-k-vector]]），其大小分别为$\beta_1$、$\beta_1$和$\beta_2$。

::: theorem 反射定律与折射定律 {#thm-snell}
只有当三个波沿分界面的变化相同，即$k_{ix} = k_{rx} = k_{tx}$时，边界条件才能在分界面的每一点上都得到满足。因此反射角等于入射角$\theta_r = \theta_i$，而透射角服从**斯涅耳定律**

$$
\beta_1\sin\theta_i = \beta_2\sin\theta_t, \qquad n_1\sin\theta_i = n_2\sin\theta_t .
$$ {#eq-snell}
:::

::: proof
在$z = 0$处，每个波沿分界面按$e^{-jk_xx}$变化。边界条件在每个$x$处把这些项之和联系起来；要使恒等式$Ae^{-jk_{ix}x} + Be^{-jk_{rx}x} = Ce^{-jk_{tx}x}$对所有$x$成立，指数必须相等（这就是**相位匹配**）。由$k_{ix} = \beta_1\sin\theta_i$、$k_{rx} = \beta_1\sin\theta_r$和$k_{tx} = \beta_2\sin\theta_t$，两条定律随之得出。用折射率$n = c\sqrt{\mu\epsilon}$表示，$\beta = n\omega/c$。
:::

幅值依赖于极化。任何入射波都可以分为两部分：

- **垂直**（TE，或$s$）极化：$\mathbf E$垂直于入射面，即平行于分界面。
- **平行**（TM，或$p$）极化：$\mathbf E$在入射面内，$\mathbf H$平行于分界面。

::: theorem 菲涅耳公式 {#thm-fresnel}
对本征阻抗为$\eta_1$和$\eta_2$的无损耗媒质，电场的反射系数为

$$
\Gamma_\perp = \frac{\eta_2\cos\theta_i - \eta_1\cos\theta_t}{\eta_2\cos\theta_i + \eta_1\cos\theta_t}, \qquad
\Gamma_\parallel = \frac{\eta_2\cos\theta_t - \eta_1\cos\theta_i}{\eta_2\cos\theta_t + \eta_1\cos\theta_i},
$$ {#eq-fresnel}

且$\tau_\perp = 1 + \Gamma_\perp$，$\tau_\parallel = (1 + \Gamma_\parallel)\cos\theta_i/\cos\theta_t$。对非磁性媒质，它们成为$\Gamma_\perp = \dfrac{n_1\cos\theta_i - n_2\cos\theta_t}{n_1\cos\theta_i + n_2\cos\theta_t}$和$\Gamma_\parallel = \dfrac{n_1\cos\theta_t - n_2\cos\theta_i}{n_1\cos\theta_t + n_2\cos\theta_i}$。（不同书中$\Gamma_\parallel$的符号约定不同；这里采用 Ulaby 的约定，它在垂直入射时给出$\Gamma_\parallel = \Gamma_\perp$。）
:::

::: proof
对垂直极化，$\mathbf E = E\,\mathbf a_y$是切向的，$\mathbf H$的切向部分是它的$x$分量，对每个波为$\mp(E/\eta)\cos\theta$。$E_y$和$H_x$在$z = 0$处连续（约去公因子$e^{-jk_xx}$之后）给出

$$
E^i + E^r = E^t, \qquad \frac{\cos\theta_i}{\eta_1}(E^i - E^r) = \frac{\cos\theta_t}{\eta_2}E^t ,
$$

这就是把$\eta_1$和$\eta_2$分别换成$\eta_1/\cos\theta_i$和$\eta_2/\cos\theta_t$的垂直入射问题；由此得到$\Gamma_\perp$。对平行极化，$\mathbf H$沿$\mathbf a_y$，切向$\mathbf E$为$E\cos\theta$；用等效阻抗$\eta_1\cos\theta_i$和$\eta_2\cos\theta_t$重复同样的步骤，得到$\Gamma_\parallel$。
:::

等效阻抗$\eta/\cos\theta$（TE）和$\eta\cos\theta$（TM）是垂直于分界面方向的**波阻抗**；分层媒质的传输线模型在斜入射时使用的正是它们。

::: widget plot
f: ((cos(x) - sqrt(n^2 - sin(x)^2))/(cos(x) + sqrt(n^2 - sin(x)^2)))^2; ((n^2*cos(x) - sqrt(n^2 - sin(x)^2))/(n^2*cos(x) + sqrt(n^2 - sin(x)^2)))^2
x: 0, 1.5708
y: 0, 1
sliders: n=1.5:1.05:4:0.01
labels: \lvert\Gamma_\perp\rvert^2; \lvert\Gamma_\parallel\rvert^2
caption: 从空气入射到折射率为$n$的媒质时，功率反射率随入射角（弧度，直至$90^\circ$）的变化。垂直极化的反射率稳定上升，在掠入射时达到$1$；平行极化的反射率先在布儒斯特角$\arctan n$（对玻璃为$0.983\,\mathrm{rad} = 56.3^\circ$）处降到**零**，然后上升。把$n$增大到接近$4$（大致相当于红外波段的锗，或射频下的湿地面），观察布儒斯特角向掠入射方向移动。
:::

### 布儒斯特角

对平行极化，当$\eta_2\cos\theta_t = \eta_1\cos\theta_i$时反射消失。对非磁性媒质，把它与斯涅耳定律结合，得

$$
\tan\theta_B = \frac{n_2}{n_1} ,
$$ {#eq-brewster}

并且在这个角度下反射方向与透射方向相互垂直，$\theta_B + \theta_t = 90^\circ$。对垂直极化，除非两种媒质的磁导率不同，否则不存在这样的角度。因此以布儒斯特角反射的非偏振光是纯垂直极化的：水面和路面的眩光是水平极化的，透振方向竖直的偏光太阳镜能挡住它。气体激光器使用**布儒斯特窗**，它倾斜成$\theta_B$，使一种极化无反射损耗地通过，从而使激光输出成为偏振光。

::: example 玻璃在斜入射时的反射 {#ex-oblique-glass}
空气中的光以$45^\circ$入射到玻璃（$n = 1.5$）上。求透射角、两个反射系数以及非偏振光的反射率。在什么角度下反射光是完全偏振的？
::: solution
由斯涅耳定律$\sin\theta_t = \sin45^\circ/1.5 = 0.4714$，所以$\theta_t = 28.1^\circ$，$\cos\theta_t = 0.8819$，而$\cos\theta_i = 0.7071$。于是

$$
\Gamma_\perp = \frac{0.7071 - 1.5(0.8819)}{0.7071 + 1.5(0.8819)} = -0.303, \qquad \Gamma_\parallel = \frac{0.8819 - 1.5(0.7071)}{0.8819 + 1.5(0.7071)} = -0.092 .
$$

两个反射率分别为$9.2\,\%$和$0.85\,\%$；非偏振光是两者的等量混合，其反射率为两者的平均值$5.0\,\%$。（恰好在$45^\circ$时，对任何一对无损耗媒质，恒等式$\abs{\Gamma_\parallel} = \Gamma_\perp^2$都成立，这是一个有用的检验。）反射光在布儒斯特角$\theta_B = \arctan1.5 = 56.3^\circ$下完全偏振，此时$\theta_t = 33.7^\circ$，两个方向确实成直角。
:::
:::

### 全内反射

当波从光密媒质进入光疏媒质（$n_1 > n_2$）时，斯涅耳定律给出$\sin\theta_t = (n_1/n_2)\sin\theta_i$，它在**临界角**

$$
\theta_c = \arcsin\frac{n_2}{n_1}
$$ {#eq-critical}

处达到$1$。当$\theta_i > \theta_c$时，不存在实的透射角。相位匹配仍然要求$k_{tx} = \beta_1\sin\theta_i > \beta_2$，而由于$k_{tx}^2 + k_{tz}^2 = \beta_2^2$，法向分量$k_{tz}$必须是虚数：$k_{tz} = -j\alpha$，其中

$$
\alpha = \sqrt{\beta_1^2\sin^2\theta_i - \beta_2^2} = \frac{2\pi}{\lambda_0}\sqrt{n_1^2\sin^2\theta_i - n_2^2} .
$$ {#eq-evanescent}

透射场成为$e^{-\alpha z}e^{-jk_{tx}x}$：一个沿分界面传播、离开分界面按指数衰减的**倏逝波**，它不携带穿过分界面的平均功率。$\abs{\Gamma_\perp}$和$\abs{\Gamma_\parallel}$都等于$1$，相位则依赖于极化：全部功率被反射。若把第二个光密媒质移到几个衰减长度之内，倏逝场就会耦合进去，功率隧穿过间隙（**受抑全内反射**），这是某些分束器以及集成光学中所用的倏逝场耦合器的原理。

::: warning 全内反射要求波从光密媒质出发
只有当$n_1 > n_2$时才存在临界角。从空气进入玻璃的光，无论入射多么倾斜，都不会发生全反射，因为总有$\sin\theta_t = \sin\theta_i/n < 1$。角度是从法线而不是从表面量起的：掠入射是$\theta_i\to90^\circ$。
:::

::: example 光纤 {#ex-fibre}
一根阶跃折射率光纤的纤芯折射率为$n_1 = 1.48$，包层折射率为$n_2 = 1.46$。求纤芯-包层分界面上的临界角，以及从空气入射的光能被导引的、与光纤轴线所成的最大角度（接收角）。作为比较，当折射率为$1.5$的玻璃中$633\,\mathrm{nm}$的光以$60^\circ$入射到空气分界面上时，倏逝场穿透多深？
::: solution
$\theta_c = \arcsin(1.46/1.48) = 80.6^\circ$（从纤芯-包层分界面的法线量起），所以只要光线在纤芯内与轴线的夹角在$90^\circ - 80.6^\circ = 9.4^\circ$以内，它就会被导引。在空气-纤芯端面上，斯涅耳定律给出最大的外部角度：$\sin\theta_a = n_1\sin(9.43^\circ) = \sqrt{n_1^2 - n_2^2} = \sqrt{2.1904 - 2.1316} = 0.2425$。这就是**数值孔径**，接收半角为$\arcsin0.2425 = 14.0^\circ$。

对以$60^\circ$入射（大于临界角$41.8^\circ$）的玻璃-空气分界面，[[#eq-evanescent]]给出$\alpha = (2\pi/633\,\mathrm{nm})\sqrt{2.25\times0.75 - 1} = 8.23\times10^6\,\mathrm{m^{-1}}$，$1/e$穿透深度为$1/\alpha = 122\,\mathrm{nm}$，即五分之一波长。在折射率台阶很小的光纤中，倏逝场进入包层的深度要大得多，约为一微米量级，这就是包层必须厚而洁净的原因。对纤芯只有几个波长宽的光纤，光线图像只是一阶近似；完整的模式分析见[[photonics/dielectric-waveguides]]和[[photonics/optical-fibres]]。
:::
:::

::: application 无线电链路中的地面反射
平坦地面或海面上空的无线电链路既接收直射波，又接收在近掠入射条件下从地表反射的波。在掠射角下，对任何地面，$\Gamma_\perp$和$\Gamma_\parallel$都趋近$-1$，所以当路径差很小时，反射波几乎抵消直射波，在某个“断点”距离之外，接收功率按$1/d^4$下降，而不是按自由空间的$1/d^2$：这就是[[rf-microwave/wireless-links-radar]]中的**双射线**模型。垂直极化天线会遇到一个准布儒斯特角（对有损耗地面，$\abs{\Gamma_\parallel}$在那里取极小值而不是零），这使垂直极化在某些中波广播和地波系统中更为可取。
:::

::: history
折射定律由巴格达的伊本·萨赫勒（Ibn Sahl）在约984年发现，斯涅耳（Willebrord Snellius）于1621年重新发现（未发表），笛卡儿（René Descartes）于1637年发表了它。菲涅耳（Augustin-Jean Fresnel）在1821—1823年从把光看作横向弹性波的模型推导出他的反射公式；洛伦兹（Hendrik Lorentz）于1875年从麦克斯韦方程组重新推导出它们，结果相同。布儒斯特（David Brewster）于1815年通过实验发现，以现在以他的名字命名的角度反射的光是完全偏振的。增透膜的发现源于瑞利勋爵（Lord Rayleigh）在1886年注意到，表面失去光泽的旧玻璃比新玻璃透过更多的光；蔡司公司的斯马库拉（Alexander Smakula）于1935年为真空沉积镀膜申请了专利，第二次世界大战后镀膜镜头成为标准。
:::

## 后续内容

本章的一切几乎原封不动地在导行波中重现。在[[electromagnetics/transmission-lines]]中，本征阻抗变成特性阻抗和负载阻抗，反射系数和驻波比保持其定义，分层媒质公式[[#eq-zin-layer]]成为传输线的输入阻抗，并用四分之一波长变换器进行匹配。该公式的图解法就是[[rf-microwave/lines-smith-chart]]中的史密斯圆图。两块平行导体上的斜入射给出[[rf-microwave/waveguides]]中模式的“之”字形图像，而全内反射在[[photonics/dielectric-waveguides]]中引导光。

::: summary
- 垂直入射时$\Gamma = (\eta_2 - \eta_1)/(\eta_2 + \eta_1)$，$\tau = 1 + \Gamma$；反射功率比例为$\abs\Gamma^2$。对非磁性媒质$\Gamma = (n_1 - n_2)/(n_1 + n_2)$，空气-玻璃为$4\,\%$。
- 入射波与反射波形成驻波，驻波比$s = (1 + \abs\Gamma)/(1 - \abs\Gamma)$；理想导体给出$\Gamma = -1$，从壁开始每隔$\lambda/2$出现$\mathbf E$的零点。
- 分层介质像传输线一样变换阻抗：半波长层是透明的，阻抗为$\sqrt{\eta_1\eta_3}$的四分之一波长层能消除反射（增透膜）。
- 沿分界面的相位匹配给出$\theta_r = \theta_i$和斯涅耳定律$n_1\sin\theta_i = n_2\sin\theta_t$。
- 菲涅耳公式分别给出垂直（TE）极化和平行（TM）极化的反射系数；在布儒斯特角$\tan\theta_B = n_2/n_1$处$\Gamma_\parallel = 0$。
- 从光密媒质入射时，超过$\theta_c = \arcsin(n_2/n_1)$后全部功率被反射，透射场是倏逝的，在不到一个波长的距离内衰减。
:::

## 习题

::: exercise 水面上的无线电波 {level=1 check="-0.8"}
空气中的低频无线电波垂直入射到淡水上，淡水视为$\epsilon_r = 81$的无损耗媒质。求反射系数$\Gamma$。
::: solution
$n = 9$，所以$\Gamma = (1 - 9)/(1 + 9) = -0.8$，$64\,\%$的功率被反射。（真实的水在射频下是有损耗的，这改变了细节，但不改变“水是强反射体”这一结论。）
:::
:::

::: exercise 驻波比 {level=1 check="1.5"}
求垂直入射时空气-玻璃（$n = 1.5$）分界面前方的驻波比。
::: solution
$\abs\Gamma = 0.2$，所以$s = 1.2/0.8 = 1.5$。
:::
:::

::: exercise 临界角 {level=1 check="asin(1/1.5)*180/pi"}
求光从玻璃（$n = 1.5$）进入空气时的临界角，以度为单位。
::: solution
$\theta_c = \arcsin(1/1.5) = 41.8^\circ$。因此一个$45^\circ$棱镜能把垂直射入一个面的光全反射，棱镜双筒望远镜和潜望镜就是这样不用反射镜而折转光路的。
:::
:::

::: exercise 水的布儒斯特角 {level=2 check="atan(1.33)*180/pi"}
求空气中的光从水面（$n = 1.33$）反射时的布儒斯特角（以度为单位），以及在该入射角下的透射角。
::: solution
$\theta_B = \arctan1.33 = 53.1^\circ$，$\theta_t = 90^\circ - 53.1^\circ = 36.9^\circ$（检验：$\sin53.1^\circ/1.33 = 0.600 = \sin36.9^\circ$）。
:::
:::

::: exercise 天线罩 {level=2 check="299792458/10e9/(2*2)"}
一部工作在$10\,\mathrm{GHz}$的雷达被一块$\epsilon_r = 4$（非磁性，低损耗）的平板电介质罩住。在垂直入射时透明的最薄平板厚度是多少（以米为单位）？为什么这样设计的天线罩只适用于窄频带？
::: solution
在平板中$\lambda = \lambda_0/\sqrt{\epsilon_r} = 3\,\mathrm{cm}/2 = 1.5\,\mathrm{cm}$，所以半波长平板厚$7.5\,\mathrm{mm}$。条件$\beta\ell = \pi$只在一个频率上（并近似地只在一个角度上）精确成立；偏离之后，两个面的反射不再相互抵消。宽带天线罩使用很薄的壁（远小于一个波长）或夹层结构。
:::
:::

::: exercise 穿过薄层的透射功率 {level=2 check="1 - ((1.5 - 4)/(1.5 + 4))^2"}
在空气中的玻璃（$n = 1.5$）上覆一层折射率为$2$的四分之一波长层。求在设计波长下垂直入射时透射进入玻璃的功率比例。这层膜比裸玻璃好还是差？
::: solution
$\Gamma = (n_1n_3 - n_2^2)/(n_1n_3 + n_2^2) = (1.5 - 4)/(1.5 + 4) = -0.4545$，所以$\abs\Gamma^2 = 20.7\,\%$，$79.3\,\%$被透射。折射率**高于**基底的四分之一波长层会增大反射；人们有意使用高、低折射率交替的四分之一波长层叠，制成反射率超过$99.9\,\%$的介质反射镜。
:::
:::

::: exercise 倏逝波的穿透 {level=2 check="633e-9/(2*pi*sqrt(1.5^2*sin(pi/4)^2 - 1))"}
玻璃（$n = 1.5$）中自由空间波长为$633\,\mathrm{nm}$的光以$45^\circ$入射到空气分界面上。求倏逝场进入空气的$1/e$穿透深度，以米为单位。
::: solution
$\alpha = (2\pi/\lambda_0)\sqrt{n^2\sin^2\theta - 1} = (2\pi/633\times10^{-9})\sqrt{1.125 - 1} = 9.93\times10^6\times0.354 = 3.51\times10^6\,\mathrm{m^{-1}}$，所以$1/\alpha = 285\,\mathrm{nm}$：比$60^\circ$时更深，因为$45^\circ$更接近临界角。
:::
:::

::: exercise 良导体的吸收 {level=3}
空气中的平面波垂直入射到本征阻抗为$\eta_2 = (1+j)R_s$、$R_s\ll\eta_0$的良导体上。证明入射功率中被吸收的比例近似为$4R_s/\eta_0$，并对$1\,\mathrm{GHz}$下的铜（$R_s = 8.25\,\mathrm{m\Omega}$）计算其值。
::: hint
写出$\Gamma = (\eta_2 - \eta_0)/(\eta_2 + \eta_0)$，并把$1 - \abs\Gamma^2$按$R_s/\eta_0$展开到一阶。
:::
::: solution
$1 - \abs\Gamma^2 = \dfrac{\abs{\eta_2 + \eta_0}^2 - \abs{\eta_2 - \eta_0}^2}{\abs{\eta_2 + \eta_0}^2} = \dfrac{4\eta_0\,\mathrm{Re}(\eta_2)}{\abs{\eta_2 + \eta_0}^2}\approx\dfrac{4\eta_0R_s}{\eta_0^2} = \dfrac{4R_s}{\eta_0}$。对$1\,\mathrm{GHz}$下的铜，$4(8.25\times10^{-3})/376.7 = 8.8\times10^{-5}$：金属吸收的不到万分之一。由[[electromagnetics/plane-waves]]可得到同样的结果：表面处的切向$H$为$2H^i$，吸收功率$\tfrac12R_s\abs{2H^i}^2$除以入射功率$\tfrac12\eta_0\abs{H^i}^2$等于$4R_s/\eta_0$。
:::
:::

::: exercise 布儒斯特条件 {level=3}
从非磁性媒质的[[#eq-fresnel]]出发，证明$\Gamma_\parallel = 0$要求$\tan\theta_i = n_2/n_1$，并且此时反射光线与透射光线相互垂直。再证明对$n_1\neq n_2$的非磁性媒质，$\Gamma_\perp$不可能为零。
::: solution
$\Gamma_\parallel = 0$要求$n_1\cos\theta_t = n_2\cos\theta_i$。与斯涅耳定律$n_1\sin\theta_i = n_2\sin\theta_t$相除，得$\sin\theta_i\cos\theta_i = \sin\theta_t\cos\theta_t$，即$\sin2\theta_i = \sin2\theta_t$。由于$n_1\neq n_2$时$\theta_i\neq\theta_t$，解为$2\theta_i = \pi - 2\theta_t$，所以$\theta_i + \theta_t = 90^\circ$；于是$\sin\theta_t = \cos\theta_i$，斯涅耳定律给出$\tan\theta_i = n_2/n_1$。若要$\Gamma_\perp = 0$，则需要$n_1\cos\theta_i = n_2\cos\theta_t$与$n_1\sin\theta_i = n_2\sin\theta_t$同时成立；两式平方相加得$n_1^2 = n_2^2$，矛盾。
:::
:::
