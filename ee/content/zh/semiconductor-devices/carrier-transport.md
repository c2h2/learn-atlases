知道半导体中有多少载流子只是故事的一半；器件之所以能工作，是因为这些载流子在运动。它们运动有两个原因。电场把电子推向一个方向、把空穴推向另一个方向，这就是**漂移**，它是电阻中欧姆定律背后的机制。而只要载流子浓度在空间中有变化，它们无规的热运动就会把更多的载流子从拥挤的区域带到稀疏的区域，这就是**扩散**——它是每一个正向偏置PN结和每一个双极晶体管中电流背后的机制，纯电阻的图像根本无法解释它。除此之外，载流子还在不断产生和消失：电子-空穴对由热和光产生，又以特征寿命复合。

本章把这三个过程变成方程。我们定义迁移率和电导率，考察迁移率如何依赖于掺杂、温度和电场，引入扩散系数并证明把它与迁移率联系起来的爱因斯坦关系，描述复合与少数载流子寿命，最后把一切合并为**连续性方程**和少数载流子扩散方程。这个方程及其特征**扩散长度**，是推导后面各章中二极管和晶体管方程的工具。载流子浓度、费米能级以及$300\,\mathrm K$下硅的常数取自[[semiconductor-devices/carrier-statistics]]。

## 漂移与迁移率

即使没有外加电场，载流子也不是静止的。导带中的电子平均动能为$\tfrac32kT$，因此取电导有效质量$m_n^* = 0.26\,m_0$，其方均根**热速度**为

$$
v_{th} = \sqrt{\frac{3kT}{m_n^*}} = \sqrt{\frac{3(0.02585)(1.602\times10^{-19})}{0.26\times9.109\times10^{-31}}}\,\mathrm{m/s} = 2.3\times10^{5}\,\mathrm{m/s} = 2.3\times10^{7}\,\mathrm{cm/s}.
$$

这种运动是无规的：电子沿直线运动，直到被**散射**——被晶格振动（声子）、电离杂质或缺陷散射——然后朝新的方向出发。对许多电子取平均，速度为零，没有电流。

施加电场$\mathcal E$。在两次碰撞之间，每个电子以$-q\mathcal E/m_n^*$加速。若碰撞之间的平均时间为$\tau_m$，且每次碰撞都使方向随机化，电子就在其无规运动之上获得一个平均**漂移速度**$v_d = -q\tau_m\mathcal E/m_n^*$。（我们用$\mathcal E$表示电场，以便把$E$留给能量。）

::: definition 迁移率与漂移速度 {#def-mobility}
在低电场下，载流子的平均速度与电场成正比：

$$
v_{dn} = -\mu_n\mathcal E, \qquad v_{dp} = +\mu_p\mathcal E,
$$ {#eq-drift-velocity}

其中**迁移率**$\mu_n = q\tau_{mn}/m_n^*$和$\mu_p = q\tau_{mp}/m_p^*$为正，单位为$\mathrm{cm^2/(V\,s)}$。电子逆着电场漂移，空穴顺着电场漂移。
:::

对$300\,\mathrm K$下的轻掺杂硅，$\mu_n \approx 1360$，$\mu_p \approx 490\,\mathrm{cm^2/(V\,s)}$。电子的迁移率约为空穴的三倍，主要是因为其电导质量较小；这就是同样尺寸的n沟道MOSFET比p沟道的快、npn双极晶体管比pnp更受青睐的原因。电子迁移率对应于碰撞间平均时间$\tau_m = \mu m^*/q = (0.136)(0.26)(9.109\times10^{-31})/(1.602\times10^{-19}) = 2.0\times10^{-13}\,\mathrm s$，以及平均自由程$v_{th}\tau_m \approx 46\,\mathrm{nm}$，约$85$个晶格常数。现代晶体管的沟道只比这长几倍，这就是它们的行为偏离漂移图像的原因。

每$\mathrm{V/cm}$对应$1360\,\mathrm{cm/s}$的漂移速度听起来很大，但在$1\,\mathrm{V/cm}$下它只有$14\,\mathrm{m/s}$，比热速度小一万倍：电场只在剧烈的无规运动之上产生一个微小的偏向。这就是线性关系[[#eq-drift-velocity]]能在很宽的电场范围内成立的原因。

### 漂移电流与电导率

浓度为$n$、电荷为$-q$、以$v_{dn}$运动的电子携带的电流密度为$-qnv_{dn} = qn\mu_n\mathcal E$；空穴携带$qp\mu_p\mathcal E$。二者都沿电场方向。

::: theorem 漂移电流与电导率 {#thm-conductivity}
半导体中的漂移电流密度为

$$
J_{\text{drift}} = q(n\mu_n + p\mu_p)\,\mathcal E = \sigma\mathcal E, \qquad \sigma = q(n\mu_n + p\mu_p), \qquad \rho = \frac1\sigma,
$$ {#eq-sigma}

这是点形式的欧姆定律，电导率为$\sigma$（单位$\mathrm{S/cm}$），电阻率为$\rho$（单位$\Omega\,\mathrm{cm}$）。在掺杂材料中只有多数载流子起作用：n型为$\rho \approx 1/(qN_D\mu_n)$，p型为$1/(qN_A\mu_p)$。
:::

::: example 掺杂硅与未掺杂硅的电阻率 {#ex-resistivity}
求$300\,\mathrm K$下以下材料的电阻率：(a)本征硅，(b)$N_D = 10^{16}\,\mathrm{cm^{-3}}$的n型硅，(c)$N_A = 10^{16}\,\mathrm{cm^{-3}}$的p型硅。使用下文拟合式[[#eq-mobility-fit]]给出的迁移率：掺杂可忽略时为$1360$和$495$；$10^{16}\,\mathrm{cm^{-3}}$时为$1248$和$406\,\mathrm{cm^2/(V\,s)}$。
::: solution
(a) $n = p = 10^{10}\,\mathrm{cm^{-3}}$：

$$
\rho_i = \frac{1}{q n_i(\mu_n + \mu_p)} = \frac{1}{(1.602\times10^{-19})(10^{10})(1360 + 495)}\,\Omega\,\mathrm{cm} = 3.4\times10^{5}\,\Omega\,\mathrm{cm}.
$$

(b) $n = 10^{16}$，$p = 10^{4}\,\mathrm{cm^{-3}}$；空穴项可以忽略：

$$
\rho = \frac{1}{(1.602\times10^{-19})(10^{16})(1248)}\,\Omega\,\mathrm{cm} = 0.50\,\Omega\,\mathrm{cm}.
$$

(c) $\rho = 1/[(1.602\times10^{-19})(10^{16})(406)] = 1.54\,\Omega\,\mathrm{cm}$，是(b)的三倍，因为空穴的迁移率较低。$10^{16}\,\mathrm{cm^{-3}}$的掺杂——千万分之二——使电阻率降低到原来的$1/(7\times10^{5})$。（若用较早的值$n_i = 1.5\times10^{10}\,\mathrm{cm^{-3}}$，就得到常被引用的本征硅电阻率$2.3\times10^{5}\,\Omega\,\mathrm{cm}$。）
:::
:::

### 什么限制了迁移率

在硅中有两种散射机制占主导。**晶格（声子）散射**随温度升高、原子振动加剧而增强；在简单理论中它给出大致正比于$T^{-3/2}$的迁移率（对硅中的电子更接近$T^{-2.4}$）。**电离杂质散射**是载流子被施主或受主离子的库仑力偏转；载流子越快，这种散射越弱，所以它给出大致正比于$T^{3/2}/N_I$的迁移率，其中$N_I = N_D^+ + N_A^-$计入了**全部**电离杂质，包括起补偿作用的那些。当几种独立机制同时作用时，它们的散射率相加，又因$\mu \propto \tau_m$：

$$
\frac1\mu = \frac{1}{\mu_{\text{晶格}}} + \frac{1}{\mu_{\text{杂质}}} \qquad\text{（马西森定则）}.
$$

所得的$300\,\mathrm K$下对掺杂的依赖关系可以用Caughey–Thomas形式的经验拟合很好地描述，

$$
\mu(N) = \mu_{\min} + \frac{\mu_{\max} - \mu_{\min}}{1 + (N/N_{\text{ref}})^\alpha},
$$ {#eq-mobility-fit}

对电子，$\mu_{\min} = 92$，$\mu_{\max} = 1360\,\mathrm{cm^2/(V\,s)}$，$N_{\text{ref}} = 1.3\times10^{17}\,\mathrm{cm^{-3}}$，$\alpha = 0.91$；对空穴，$\mu_{\min} = 47.7$，$\mu_{\max} = 495\,\mathrm{cm^2/(V\,s)}$，$N_{\text{ref}} = 6.3\times10^{16}\,\mathrm{cm^{-3}}$，$\alpha = 0.76$。$N$是电离杂质的总浓度。

::: widget plot
f: 92 + (1360 - 92)/(1 + (10^x/1.3e17)^0.91); 47.7 + (495 - 47.7)/(1 + (10^x/6.3e16)^0.76)
x: 13, 21
y: 0, 1500
labels: \mu_n; \mu_p
caption: 由拟合式[[#eq-mobility-fit]]得到的$300\,\mathrm K$下硅中电子与空穴迁移率（单位$\mathrm{cm^2/(V\,s)}$）随电离杂质总浓度（以$\mathrm{cm^{-3}}$计）的$\log_{10}$的变化。在约$10^{15}\,\mathrm{cm^{-3}}$以下，晶格散射占主导，迁移率是平的。把鼠标停在$10^{17}$和$10^{19}$处：电子迁移率先降到约$800$，再降到约$116$。注意重掺杂材料的电阻率下降得比$1/N$慢，因为迁移率随掺杂升高而下降。
:::

### 强电场：速度饱和

线性定律[[#eq-drift-velocity]]假设电场几乎不扰动无规运动。当漂移速度接近热速度时——电场约为$10^4\,\mathrm{V/cm}$，即每微米$1\,\mathrm V$——载流子从电场获得能量的速度超过了它们把能量交给晶格的速度。于是它们一有可能就发射光学声子（在硅中能量约为$63\,\mathrm{meV}$），速度不再增加。在硅中它饱和于

$$
v_{\text{sat}} \approx 1.0\times10^{7}\,\mathrm{cm/s}\ \text{（电子）}, \qquad \approx 8\times10^{6}\,\mathrm{cm/s}\ \text{（空穴）},
$$

与测量相符的一个经验形式为$v = \mu\mathcal E/[1 + (\mu\mathcal E/v_{\text{sat}})^\beta]^{1/\beta}$，对电子$\beta \approx 2$，对空穴$\beta \approx 1$。

::: widget plot
f: (m/1e4)*x/sqrt(1 + ((m/1e4)*x)^2); 0.0495*x/(1 + 0.0495*x/0.84); (m/1e4)*x
x: 0, 100
y: 0, 1.2
sliders: m=1360:200:1500:10
labels: v_n; v_p; \mu_n\mathcal E
caption: 漂移速度（以$10^{7}\,\mathrm{cm/s}$为单位）随电场（以$\mathrm{kV/cm}$计）的变化，分别对应低场迁移率为$m$（滑块，$\mathrm{cm^2/(V\,s)}$）的电子和空穴（$\mu_p = 495$）。直线是低场定律$v = \mu_n\mathcal E$。在约$1\,\mathrm{kV/cm}$以下，两条电子曲线相差不到$1\,\%$；到$30\,\mathrm{kV/cm}$时，电子速度已在饱和值的$3\,\%$以内。减小迁移率（掺杂更重）：拐点移向更高的电场，但饱和速度不变。这就是沟道电场超过$10^{5}\,\mathrm{V/cm}$的短沟道MOSFET从更高迁移率中获益甚微的原因。
:::

::: application 集成电路中的电阻
芯片上的电阻是一条掺杂硅或多晶硅。对厚度为$t$、电阻率均匀为$\rho$的层，长为$L$、宽为$W$的条的电阻为$R = \rho L/(Wt) = R_s\,(L/W)$，其中$R_s = \rho/t$是**方块电阻**，以**欧姆每方**（$\Omega/\square$）为单位：该层中任何一个正方形，无论大小，相对两边之间的电阻都是$R_s$。设计者数的是方数。典型值为：硅化物层$5$–$10\,\Omega/\square$，掺杂多晶硅$100$–$200\,\Omega/\square$，轻掺杂阱$1$–$2\,\mathrm{k\Omega}/\square$。绝对值在不同晶片之间相差$\pm20\,\%$，但同一芯片上两个电阻的**比值**匹配到$0.1\,\%$或更好，所以模拟电路都设计成依赖于比值。
:::

::: example 设计扩散电阻 {#ex-resistor}
用厚$0.5\,\mathrm{\mu m}$、均匀掺杂$N_A = 10^{18}\,\mathrm{cm^{-3}}$的p型层制作一个宽$2\,\mathrm{\mu m}$的$10\,\mathrm{k\Omega}$电阻。求方块电阻和所需长度。若此掺杂下空穴迁移率按$T^{-1}$变化，电阻在$25$与$85\,^\circ\mathrm C$之间如何变化？
::: solution
在$10^{18}\,\mathrm{cm^{-3}}$，拟合式给出$\mu_p = 96.5\,\mathrm{cm^2/(V\,s)}$，所以

$$
\rho = \frac{1}{qN_A\mu_p} = \frac{1}{(1.602\times10^{-19})(10^{18})(96.5)} = 0.0647\,\Omega\,\mathrm{cm}, \qquad R_s = \frac{\rho}{t} = \frac{0.0647}{0.5\times10^{-4}} = 1294\,\Omega/\square.
$$

我们需要$L/W = 10\,000/1294 = 7.73$方，所以$L = 7.73\times2 = 15.5\,\mathrm{\mu m}$。由于$R \propto 1/\mu_p \propto T$，从$298\,\mathrm K$加热到$358\,\mathrm K$使电阻增大到$358/298 = 1.20$倍，温度系数约为$+3300\,\mathrm{ppm/K}$。这就是精密模拟设计使用温度系数低得多的薄膜电阻或多晶硅电阻、或者依赖比值的原因。
:::
:::

## 扩散

在静水中滴一滴墨水，它会散开，尽管没有任何东西推它：分子无规运动，而由于从稠密区出发的分子更多，从稠密一侧穿过任一平面的分子就比从稀疏一侧穿过的多。载流子的行为完全一样。

::: definition 扩散电流 {#def-diffusion}
载流子浓度的梯度产生沿梯度下降方向的粒子流$-D\,\mathrm dn/\mathrm dx$（菲克定律），其中$D$是**扩散系数**，单位$\mathrm{cm^2/s}$。乘以载流子电荷，**扩散电流密度**为

$$
J_{n,\text{diff}} = +qD_n\frac{\mathrm dn}{\mathrm dx}, \qquad J_{p,\text{diff}} = -qD_p\frac{\mathrm dp}{\mathrm dx}.
$$ {#eq-diffusion}
:::

::: warning 扩散电流的符号
电子和空穴都沿各自浓度梯度**下降**的方向扩散。但电子流与电子电流方向相反，因为电子带负电。所以向右减小的电子浓度（$\mathrm dn/\mathrm dx < 0$）把电子送向右方，而把电流送向**左**方：$J_n = qD_n\,\mathrm dn/\mathrm dx < 0$。对空穴，粒子流与电流方向相同，因此$J_p$中有负号。在每次扩散计算旁边画一幅浓度草图，用箭头标出粒子流和电流，就能避免二极管和晶体管问题中的符号错误。
:::

一个简单的论证给出$D$的大小。在一维情形，以热速度$v$运动、平均自由程为$\ell = v\tau_m$的载流子从两侧穿过一个平面，从左侧穿过的那些平均来自距离$\ell$处，那里的浓度为$n(x - \ell)$。净粒子流约为$\tfrac12 v[n(x-\ell) - n(x+\ell)] = -v\ell\,\mathrm dn/\mathrm dx$，所以$D \sim v\ell = v^2\tau_m$。利用每个维度上的$\tfrac12m^*v^2 = \tfrac12kT$，$D \sim kT\tau_m/m^* = (kT/q)\mu$。这一估计的严格版本是精确的。

### 爱因斯坦关系

::: theorem 爱因斯坦关系 {#thm-einstein}
对处于热平衡的非简并载流子，

$$
\frac{D_n}{\mu_n} = \frac{D_p}{\mu_p} = \frac{kT}{q} = V_T.
$$ {#eq-einstein}
:::

::: proof
考虑一块处于平衡态的非均匀掺杂半导体。费米能级$E_F$是常数，但带边以及随之的$E_i$随位置变化。电子的静电势能为$-q\psi$，所有能带能量都随之移动，所以$\mathrm dE_i/\mathrm dx = -q\,\mathrm d\psi/\mathrm dx = q\mathcal E$。由[[semiconductor-devices/carrier-statistics#eq-ni-form]]，$n = n_ie^{(E_F - E_i)/kT}$，因此

$$
\frac{\mathrm dn}{\mathrm dx} = -\frac{n}{kT}\frac{\mathrm dE_i}{\mathrm dx} = -\frac{qn\mathcal E}{kT}.
$$

在平衡态下，净电子电流必须为零（否则就会有一股没有来源的稳定能量流）。把漂移与扩散相加，

$$
J_n = qn\mu_n\mathcal E + qD_n\frac{\mathrm dn}{\mathrm dx} = qn\mathcal E\left(\mu_n - \frac{qD_n}{kT}\right) = 0,
$$

这要求$D_n = (kT/q)\mu_n$。用$p = n_ie^{(E_i - E_F)/kT}$作同样的论证，得到空穴的关系。
:::

虽然证明用到了平衡态，但$D$和$\mu$是散射的性质，而不是分布的性质，所以只要载流子接近与晶格的热平衡，这一关系就成立——这涵盖了几乎所有低场下的器件工作。在$300\,\mathrm K$，$V_T = 25.85\,\mathrm{mV}$：轻掺杂硅的$D_n = 35.2$，$D_p = 12.8\,\mathrm{cm^2/s}$。

::: intuition 能带图显示电场
这个证明包含一条你会经常用到的规则。电场正比于能带的斜率：$\mathcal E = \frac1q\,\mathrm dE_c/\mathrm dx = \frac1q\,\mathrm dE_i/\mathrm dx$。在$E_c$向右**上升**的地方，$\mathcal E$指向右方；在能带图上向下坡滚的电子被推向左方，逆着电场，正如负电荷应有的那样；而空穴沿$E_v$向上坡浮，向右，顺着电场。画出能带，两种载流子所受的力就一目了然。
:::

::: example 缓变基区的内建电场 {#ex-graded}
在一个p型区域中，受主浓度按指数下降，$N_A(x) = N_0e^{-x/\lambda}$，$\lambda = 0.1\,\mathrm{\mu m}$，且处处$N_A \gg n_i$。求平衡态下的电场，以及$0.3\,\mathrm{\mu m}$上的电势差。电场把电子推向哪个方向？
::: solution
在平衡态下，取$p = N_A(x)$，$J_p = 0$：

$$
qp\mu_p\mathcal E - qD_p\frac{\mathrm dp}{\mathrm dx} = 0 \quad\Rightarrow\quad \mathcal E = \frac{D_p}{\mu_p}\frac{1}{p}\frac{\mathrm dp}{\mathrm dx} = V_T\,\frac{\mathrm d\ln N_A}{\mathrm dx} = -\frac{V_T}{\lambda}.
$$

所以$\abs{\mathcal E} = 0.02585\,\mathrm V/(0.1\times10^{-4}\,\mathrm{cm}) = 2585\,\mathrm{V/cm}$，是均匀的，指向$-x$方向（从低掺杂指向高掺杂）。在$0.3\,\mathrm{\mu m}$上电势变化$2585\times0.3\times10^{-4} = 77.6\,\mathrm{mV} = 3V_T$，这是必然的，因为掺杂变化了$e^3$倍。电场把空穴推向$-x$，平衡它们向$+x$的扩散，并把电子推向$+x$。因此在$x = 0$处注入的少数载流子电子既靠扩散、也靠漂移被扫过该区域：这就是**漂移晶体管**，其缓变基区提高了双极晶体管的速度（[[semiconductor-devices/bipolar-transistors]]）。
:::
:::

### 漂移-扩散方程

总的电子和空穴电流密度是其漂移部分与扩散部分之和：

$$
J_n = qn\mu_n\mathcal E + qD_n\frac{\mathrm dn}{\mathrm dx}, \qquad J_p = qp\mu_p\mathcal E - qD_p\frac{\mathrm dp}{\mathrm dx}, \qquad J = J_n + J_p.
$$ {#eq-dd}

这些方程连同泊松方程和下面的连续性方程，构成**漂移-扩散模型**，即每个器件仿真器所求解的方程组。

::: quiz
在一块n型硅区域中，电子浓度均匀，有一个沿$+x$方向、大小为$100\,\mathrm{V/cm}$的电场。空穴浓度沿$+x$方向减小。哪个说法正确？
- [ ] 电子电流为零，因为$n$是均匀的。
- [x] 电子电流是沿$+x$方向的漂移电流；空穴既携带沿$+x$的漂移电流，也携带沿$+x$的扩散电流。
- [ ] 电子沿$+x$漂移，所以电子电流沿$-x$。
- [ ] 空穴扩散电流沿$-x$，因为$\mathrm dp/\mathrm dx < 0$。
::: solution
均匀的$n$不产生电子扩散，但有漂移：电子向$-x$运动，所以它们的电流$qn\mu_n\mathcal E$沿$+x$。空穴顺着电场漂移，电流沿$+x$。它们还沿梯度下降的方向向$+x$扩散，又因为它们带正电，扩散电流$-qD_p\,\mathrm dp/\mathrm dx$为正，也沿$+x$。
:::
:::

## 产生与复合

热平衡是动态的。电子-空穴对不断地被热能产生、又被复合消灭，二者速率相等。当这种平衡被打破——被光，或被结处的注入——系统会弛豫回$np = n_i^2$，而所需的时间是器件最重要的参数之一。

::: definition 过剩载流子、小注入与寿命 {#def-lifetime}
写$n = n_0 + \Delta n$，$p = p_0 + \Delta p$，其中$n_0$、$p_0$是平衡值，$\Delta n$、$\Delta p$是**过剩载流子浓度**；在中性区中$\Delta n \approx \Delta p$。**小注入**是指过剩浓度远小于多数载流子浓度（例如在n型材料中$\Delta p \ll n_0$）。此时净复合率（单位体积每秒的复合数减去热产生数）正比于过剩少数载流子浓度，

$$
U = \frac{\Delta p}{\tau_p}\ \ \text{（n型）}, \qquad U = \frac{\Delta n}{\tau_n}\ \ \text{（p型）},
$$ {#eq-lifetime}

其中$\tau_p$、$\tau_n$是**少数载流子寿命**。
:::

三种复合机制并行作用，其速率相加：

- **辐射（带间）**复合：电子直接落入空穴，发射一个光子。速率为$B(np - n_i^2)$。它在直接带隙材料中很快，在硅中可以忽略，硅的$B \approx 10^{-14}\,\mathrm{cm^3/s}$。
- 通过**陷阱**——位于带隙深处的缺陷或杂质能级（硅中的金、铁和晶格缺陷）——进行的**肖克利-里德-霍尔（SRH）**复合。陷阱先俘获一个电子，再俘获一个空穴，这一对就消失了；每一步只需以声子形式释放部分带隙能量，这使它在间接带隙材料中远比直接复合更可能发生。在正常掺杂的硅中它占主导。
- **俄歇**复合：复合对的能量交给第三个载流子，速率正比于$n^2p$或$np^2$。它在载流子密度极高时占主导，如重掺杂发射区和聚光太阳能电池中。

::: theorem 肖克利-里德-霍尔复合率 {#thm-srh}
对能量为$E_t$、电子与空穴寿命为$\tau_{n0}$和$\tau_{p0}$（陷阱全空或全满时俘获率的倒数）的陷阱，稳态下的净复合率为

$$
U = \frac{np - n_i^2}{\tau_{p0}(n + n_1) + \tau_{n0}(p + p_1)}, \qquad n_1 = n_ie^{(E_t - E_i)/kT},\quad p_1 = n_ie^{(E_i - E_t)/kT}.
$$ {#eq-srh}
:::

推导要平衡陷阱处的四种俘获与发射速率，见Pierret或Sze的教材。这里有三个推论很重要。速率正比于$np - n_i^2$，所以它在平衡态下为零，在$np < n_i^2$时为负（净产生），如在反向偏置的结中。靠近带隙中央的陷阱（$n_1 \approx p_1 \approx n_i$）最有效，因为靠近任一带边的能级会在另一种载流子到达之前把俘获的载流子重新发射出去。而在小注入下的n型材料中，$n \approx n_0 \gg p, n_1, p_1$，所以$U \approx (n_0\Delta p)/(\tau_{p0}n_0) = \Delta p/\tau_{p0}$，这就是[[#eq-lifetime]]：少数载流子空穴的寿命由陷阱俘获空穴的快慢决定。

硅中少数载流子寿命的典型值，从最好的区熔晶体中的$1\,\mathrm{ms}$以上，到器件级材料中的约$1$–$10\,\mathrm{\mu s}$，再到故意掺金或铂的快恢复二极管中的$1\,\mathrm{ns}$。在直接带隙的GaAs中，辐射复合给出几纳秒的寿命。

在表面，断开的键形成密集的陷阱。它们的作用用**表面复合速度**$S$描述，其定义为：单位面积每秒的复合数$= S\,\Delta p(\text{表面})$。裸露的硅表面$S \sim 10^{4}$–$10^{5}\,\mathrm{cm/s}$；良好氧化的表面为$10$–$100\,\mathrm{cm/s}$。

### 准费米能级

在非平衡态下，单一的费米能级再也不能同时描述两种载流子，因为$np \neq n_i^2$。但导带中的电子彼此之间在约$10^{-13}\,\mathrm s$内就达到热化，远快于它们的复合，空穴也类似。因此每种载流子群体各自处于自身的平衡，可以各自赋予一个费米能级。

::: definition 准费米能级 {#def-quasi-fermi}
**准费米能级**$F_n$和$F_p$由下式定义

$$
n = n_ie^{(F_n - E_i)/kT}, \qquad p = n_ie^{(E_i - F_p)/kT},
$$ {#eq-quasi-fermi}

于是$np = n_i^2e^{(F_n - F_p)/kT}$。在平衡态下$F_n = F_p = E_F$；分离量$F_n - F_p$衡量材料偏离平衡的程度。
:::

把[[#eq-quasi-fermi]]代入[[#eq-dd]]并利用爱因斯坦关系，漂移与扩散就合并为单一表达式（你将在一道习题中证明）：

$$
J_n = \mu_n n\,\frac{\mathrm dF_n}{\mathrm dx}, \qquad J_p = \mu_p p\,\frac{\mathrm dF_p}{\mathrm dx}.
$$ {#eq-j-quasi}

只有在准费米能级有斜率的地方才有电流，而在载流子浓度大的地方所需的斜率很小。在正向偏置的二极管中，跨过结区有$F_n - F_p = qV_A$：这就是二极管方程中因子$e^{V_A/V_T}$的来源。

## 连续性方程

数一数$x$与$x + \mathrm dx$之间一个薄层中的电子。它们的数目之所以变化，是因为电流从一面流入、从另一面流出，因为产生了电子-空穴对（例如由光产生，单位体积每秒的速率为$G_L$），以及因为它们以净速率$U$复合。

::: theorem 连续性方程 {#thm-continuity}
在一维情形，

$$
\frac{\partial n}{\partial t} = \frac1q\frac{\partial J_n}{\partial x} + G_L - U, \qquad \frac{\partial p}{\partial t} = -\frac1q\frac{\partial J_p}{\partial x} + G_L - U.
$$ {#eq-continuity}
:::

::: proof
电子的粒子流为$J_n/(-q)$。薄层中单位面积的电子数$n\,\mathrm dx$的增加速率等于（$x$处流入的粒子流）减去（$x + \mathrm dx$处流出的粒子流）再加上$(G_L - U)\,\mathrm dx$：

$$
\frac{\partial n}{\partial t}\mathrm dx = \frac{J_n(x)}{-q} - \frac{J_n(x + \mathrm dx)}{-q} + (G_L - U)\,\mathrm dx = \frac1q\frac{\partial J_n}{\partial x}\mathrm dx + (G_L - U)\,\mathrm dx.
$$

除以$\mathrm dx$即得电子方程。空穴带电荷$+q$，所以其粒子流为$J_p/q$，电流项的符号相反。
:::

这两个方程表达的是粒子守恒；把空穴方程乘以$q$减去电子方程乘以$q$，就得到电荷守恒$\partial\rho/\partial t + \partial J/\partial x = 0$。

### 少数载流子扩散方程

在器件的准中性区——即狭窄耗尽层之外的所有地方——电场很小，多数载流子几乎不变。考虑小注入下n型材料中的少数载流子空穴。如果电场小到使**少数**载流子的漂移可以忽略，则$J_p \approx -qD_p\,\partial\Delta p/\partial x$，再利用$U = \Delta p/\tau_p$：

::: corollary 少数载流子扩散方程 {#cor-mcde}
对小注入下均匀、准中性n型区中的少数载流子空穴，

$$
\frac{\partial\Delta p}{\partial t} = D_p\frac{\partial^2\Delta p}{\partial x^2} - \frac{\Delta p}{\tau_p} + G_L,
$$ {#eq-mcde}

p型材料中的少数载流子电子满足把$p$换成$n$的同样方程。在$G_L = 0$的稳态下，通解为

$$
\Delta p(x) = Ae^{-x/L_p} + Be^{x/L_p}, \qquad L_p = \sqrt{D_p\tau_p},
$$ {#eq-diffusion-length}

其中$L_p$是**扩散长度**：少数载流子在复合之前平均扩散的距离。
:::

为什么当多数载流子显然要靠漂移来携带电流时，我们却可以忽略少数载流子的漂移？因为少数载流子浓度极小，它在小电场中携带的漂移电流$qp\mu_p\mathcal E$与其扩散电流相比可以忽略；而浓度大得多的多数载流子在同样的小电场中携带可观的漂移电流。电场会自行调整到使该区保持中性的数值，这一点将在一道习题中通过**介电弛豫时间**加以精确化。

::: example 从表面注入 {#ex-injection}
在一块厚的n型硅样品（$N_D = 10^{16}\,\mathrm{cm^{-3}}$，$\tau_p = 1\,\mathrm{\mu s}$）的表面$x = 0$处，被一薄层吸收的光使那里的过剩空穴浓度保持为$\Delta p(0) = 10^{12}\,\mathrm{cm^{-3}}$。求$\Delta p(x)$、扩散长度以及表面处的空穴电流密度。小注入条件满足吗？
::: solution
在$N_D = 10^{16}$，$\mu_p = 406\,\mathrm{cm^2/(V\,s)}$，所以$D_p = V_T\mu_p = 0.02585\times406 = 10.5\,\mathrm{cm^2/s}$，而

$$
L_p = \sqrt{D_p\tau_p} = \sqrt{10.5\times10^{-6}}\,\mathrm{cm} = 3.24\times10^{-3}\,\mathrm{cm} = 32.4\,\mathrm{\mu m}.
$$

在厚样品中，$x \to \infty$时$\Delta p$必须保持有限，所以[[#eq-diffusion-length]]中$B = 0$，$\Delta p(x) = 10^{12}e^{-x/L_p}\,\mathrm{cm^{-3}}$。扩散电流为

$$
J_p(0) = -qD_p\frac{\mathrm d\Delta p}{\mathrm dx}\Big|_0 = \frac{qD_p\Delta p(0)}{L_p} = \frac{(1.602\times10^{-19})(10.5)(10^{12})}{3.24\times10^{-3}}\,\mathrm{A/cm^2} = 0.52\,\mathrm{mA/cm^2},
$$

流入样品。小注入成立：$\Delta p = 10^{12} \ll n_0 = 10^{16}\,\mathrm{cm^{-3}}$。注意$J = qD\Delta p/L$这一模式："电荷乘以浓度再乘以有效速度$D/L$"（这里$D_p/L_p = 3240\,\mathrm{cm/s}$）；它会在二极管方程中再次出现。
:::
:::

::: widget plot
f: exp(-x); if(x < w, sinh(w - x)/sinh(w), 0)
x: 0, 6
y: 0, 1.05
sliders: w=2:0.2:10:0.1
labels: \text{厚区}; \text{宽度 } W
caption: 过剩少数载流子分布$\Delta p(x)/\Delta p(0)$随$x/L_p$的变化，分别对应厚区（指数衰减）和宽度为$W = wL_p$、远端为保持$\Delta p = 0$的欧姆接触的区域，后者$\Delta p = \Delta p(0)\sinh[(W - x)/L_p]/\sinh(W/L_p)$。当$w \ge 4$时两条曲线无法区分。把$w$减小到$1$以下：分布变成直线，它在$x = 0$处的斜率——也就是注入电流——按$1/W$增长。这一"短基区"极限正是现代二极管以及每一个双极晶体管基区的工作区域。
:::

::: example 光电导 {#ex-photoconductor}
一根n型硅棒（$N_D = 10^{15}\,\mathrm{cm^{-3}}$，$\tau_p = 10\,\mathrm{\mu s}$）受到均匀光照，每立方厘米每秒产生$G_L = 10^{19}$个电子-空穴对。求稳态过剩浓度以及电导率的相对变化。若在$t = 0$时关闭光源，电导率如何恢复？
::: solution
在均匀光照下没有梯度，所以稳态下的[[#eq-mcde]]给出$0 = -\Delta p/\tau_p + G_L$，因此

$$
\Delta p = \Delta n = G_L\tau_p = 10^{19}\times10^{-5} = 10^{14}\,\mathrm{cm^{-3}},
$$

它是$n_0$的$10\,\%$：小注入近似成立。过剩电子和过剩空穴都导电，所以取此掺杂下的$\mu_n = 1345$和$\mu_p = 477\,\mathrm{cm^2/(V\,s)}$，

$$
\frac{\Delta\sigma}{\sigma_0} = \frac{q\Delta p(\mu_n + \mu_p)}{qn_0\mu_n} = \frac{10^{14}(1345 + 477)}{10^{15}\times1345} = 0.135.
$$

电导率上升$13.5\,\%$。关闭光源后，$\mathrm d\Delta p/\mathrm dt = -\Delta p/\tau_p$，所以$\Delta p = 10^{14}e^{-t/\tau_p}$，过剩电导率以时间常数$10\,\mathrm{\mu s}$指数衰减。测量这种衰减是测量寿命的标准方法（光电导衰减法）。
:::
:::

::: quiz
通过吸除铁污染，一个p型区中的少数载流子寿命延长为原来的四倍。电子扩散长度会怎样？
- [ ] 变为原来的四倍。
- [x] 变为原来的两倍。
- [ ] 不变，因为$L$只依赖于迁移率。
- [ ] 变为原来的一半。
::: solution
$L_n = \sqrt{D_n\tau_n}$，所以$\tau_n$乘以四，$L_n$就乘以$\sqrt4 = 2$。扩散是随机游走：走过的距离随时间的平方根增长。
:::
:::

::: history
德鲁德（Paul Drude）1900年提出的自由电子经受碰撞而导电的模型，是迁移率$q\tau/m$的起源。爱因斯坦（Albert Einstein）1905年在关于布朗运动的论文中推导出扩散与迁移率之间的关系；能斯特（Walther Nernst）早在1888年就对溶液中的离子发现了同样的关系。1949年，贝尔实验室的海恩斯（J. Richard Haynes）与肖克利（William Shockley）直接演示了少数载流子的注入、漂移与扩散：他们把一个空穴脉冲注入锗棒，观察它在通往收集极的途中漂移和展宽，在同一个实验中测出了迁移率和扩散系数。通过陷阱复合的理论于1952年由肖克利与里德（W. T. Read）发表，霍尔（Robert N. Hall）也独立地发表了这一理论。强电场下漂移速度的饱和在20世纪50和60年代在硅中得到研究，尤其是赖德（Ryder，1953），以及后来的卡纳利（Canali）、雅科博尼（Jacoboni）及其合作者，他们1975年的测量是至今仍在使用的经验拟合的基础。
:::

## 后续内容

少数载流子扩散方程及其指数解和双曲函数解，是接下来三章的引擎。在[[semiconductor-devices/pn-junction]]中，它给出理想二极管方程，其饱和电流正比于$qn_i^2D/(NL)$。在[[semiconductor-devices/diodes-photonic-devices]]中，SRH速率给出实际二极管的产生电流与复合电流以及太阳能电池的光电流。在[[semiconductor-devices/bipolar-transistors]]中，最后一幅图中的短基区极限给出晶体管的集电极电流及其电流增益。迁移率与速度饱和决定了[[semiconductor-devices/mosfets]]中MOSFET的电流。

::: summary
- 低场下载流子在电场中以速度$\mu\mathcal E$漂移；漂移电流为$q(n\mu_n + p\mu_p)\mathcal E$，所以$\sigma = q(n\mu_n + p\mu_p)$。轻掺杂硅中$\mu_n \approx 1360$，$\mu_p \approx 490\,\mathrm{cm^2/(V\,s)}$。
- 迁移率随掺杂（电离杂质散射）和温度（声子散射）而下降；在约$10^4\,\mathrm{V/cm}$以上的电场中，速度在$10^{7}\,\mathrm{cm/s}$附近饱和。
- 浓度梯度引起扩散电流$qD_n\,\mathrm dn/\mathrm dx$和$-qD_p\,\mathrm dp/\mathrm dx$；爱因斯坦关系$D/\mu = kT/q$把两个输运系数联系起来。
- 电场等于能带斜率的$\frac1q$倍；在非平衡态下每种载流子都有一个准费米能级，只有在它有斜率的地方才有电流。
- 过剩载流子以寿命$\tau$复合（硅中通过带隙中央陷阱的SRH复合，直接带隙材料中的辐射复合）；净速率正比于$np - n_i^2$。
- 连续性方程表达粒子守恒；在准中性区中它们化为少数载流子扩散方程，扩散长度为$L = \sqrt{D\tau}$。
:::

## 习题

::: exercise 漂移速度与电流 {level=1 check="1.602e-19*1e16*1248*500*1e4"}
$N_D = 10^{16}\,\mathrm{cm^{-3}}$（$\mu_n = 1248\,\mathrm{cm^2/(V\,s)}$）的n型硅中有$500\,\mathrm{V/cm}$的电场。求电子漂移速度和电流密度，后者以$\mathrm{A/m^2}$为单位。
::: solution
$v_d = \mu_n\mathcal E = 1248\times500 = 6.24\times10^{5}\,\mathrm{cm/s}$，仍远低于$v_{\text{sat}}$。$J = qn\mu_n\mathcal E = (1.602\times10^{-19})(10^{16})(6.24\times10^{5}) = 1000\,\mathrm{A/cm^2} = 1.0\times10^{7}\,\mathrm{A/m^2}$。
:::
:::

::: exercise 扩散系数 {level=1 check="0.02585*801.3e-4"}
取$\mu_n = 801.3\,\mathrm{cm^2/(V\,s)}$，求$300\,\mathrm K$下含$10^{17}\,\mathrm{cm^{-3}}$电离杂质的硅中的电子扩散系数。以$\mathrm{m^2/s}$为单位给出答案。
::: solution
$D_n = V_T\mu_n = 0.02585\times801.3 = 20.7\,\mathrm{cm^2/s}$（即$2.07\times10^{-3}\,\mathrm{m^2/s}$）。
:::
:::

::: exercise 方块电阻 {level=1 check="5000/250*1e-6"}
一层多晶硅的$R_s = 250\,\Omega/\square$。宽$1\,\mathrm{\mu m}$的条需要多长才能得到$5\,\mathrm{k\Omega}$？以米为单位给出答案。
::: solution
$L/W = 5000/250 = 20$方，所以$L = 20\,\mathrm{\mu m} = 2\times10^{-5}\,\mathrm m$。（实际上两端的接触各增加大约半方或更多，版图必须考虑这一点。）
:::
:::

::: exercise 补偿材料的电阻率 {level=2}
硅中含$N_D = 1.1\times10^{17}$和$N_A = 1.0\times10^{17}\,\mathrm{cm^{-3}}$。求其电阻率，并与$N_D = 10^{16}\,\mathrm{cm^{-3}}$的未补偿材料比较。
::: solution
净掺杂为$n = 10^{16}\,\mathrm{cm^{-3}}$，但起散射作用的电离杂质浓度为$2.1\times10^{17}\,\mathrm{cm^{-3}}$。拟合式给出$\mu_n(2.1\times10^{17}) = 92 + 1268/(1 + 1.615^{0.91}) = 92 + 1268/2.547 = 590\,\mathrm{cm^2/(V\,s)}$。于是$\rho = 1/(1.602\times10^{-19}\times10^{16}\times590) = 1.06\,\Omega\,\mathrm{cm}$，是具有相同电子浓度的未补偿样品的$0.50\,\Omega\,\mathrm{cm}$的两倍多。
:::
:::

::: exercise 介电弛豫 {level=2 check="11.7*8.854e-14/(1.602e-19*1e16*1248)"}
设在均匀n型硅（$N_D = 10^{16}\,\mathrm{cm^{-3}}$）内部产生了一个小的净电荷密度$\rho_c$。结合高斯定律$\nabla\cdot(\varepsilon\boldsymbol{\mathcal E}) = \rho_c$、欧姆定律$\mathbf J = \sigma\boldsymbol{\mathcal E}$和电荷守恒，证明$\rho_c$按$e^{-t/\tau_d}$衰减，$\tau_d = \varepsilon/\sigma$，并以秒为单位求出$\tau_d$。
::: solution
$\partial\rho_c/\partial t = -\nabla\cdot\mathbf J = -\sigma\nabla\cdot\boldsymbol{\mathcal E} = -(\sigma/\varepsilon)\rho_c$，所以$\rho_c \propto e^{-t/\tau_d}$，$\tau_d = \varepsilon/\sigma$。这里$\sigma = qN_D\mu_n = 2.0\,\mathrm{S/cm}$，$\varepsilon = 11.7\times8.854\times10^{-14} = 1.036\times10^{-12}\,\mathrm{F/cm}$，所以$\tau_d = 5.2\times10^{-13}\,\mathrm s$。任何电荷不平衡都在半个皮秒内被多数载流子中和，比少数载流子复合快一百万倍。这就是耗尽层之外的区域可以当作中性处理的原因，也是器件动态由少数载流子缓慢回到平衡的过程所支配的原因。
:::
:::

::: exercise 由准费米能级求电流 {level=2}
证明：$J_n$的漂移-扩散表达式[[#eq-dd]]，结合$n = n_ie^{(F_n - E_i)/kT}$、爱因斯坦关系和$\mathcal E = \frac1q\,\mathrm dE_i/\mathrm dx$，给出$J_n = \mu_nn\,\mathrm dF_n/\mathrm dx$。
::: solution
$\mathrm dn/\mathrm dx = \frac{n}{kT}\left(\frac{\mathrm dF_n}{\mathrm dx} - \frac{\mathrm dE_i}{\mathrm dx}\right)$。于是$J_n = qn\mu_n\frac1q\frac{\mathrm dE_i}{\mathrm dx} + q\frac{kT}{q}\mu_n\frac{n}{kT}\left(\frac{\mathrm dF_n}{\mathrm dx} - \frac{\mathrm dE_i}{\mathrm dx}\right) = \mu_nn\frac{\mathrm dF_n}{\mathrm dx}$。漂移项抵消了扩散项中由能带弯曲引起的部分，只剩下准费米能级的梯度。
:::
:::

::: exercise 背表面复合的薄样品 {level=3}
[[#ex-injection]]中的样品只有$W = 20\,\mathrm{\mu m}$厚，其背表面$x = W$是$\Delta p = 0$的欧姆接触。(a) 求$\Delta p(x)$。(b) 求在$x = 0$处进入的空穴电流密度，以及注入的空穴中到达背接触而不是在体内复合的比例。
::: hint
使用双曲函数形式$\Delta p = A\sinh[(W - x)/L_p] + B\cosh[(W - x)/L_p]$；背面边界条件确定$B$。
:::
::: solution
(a) $\Delta p(W) = 0$给出$B = 0$，而$\Delta p(0) = A\sinh(W/L_p)$，所以$\Delta p(x) = \Delta p(0)\sinh[(W - x)/L_p]/\sinh(W/L_p)$，其中$W/L_p = 20/32.4 = 0.617$。

(b) $J_p(0) = -qD_p\,\mathrm d\Delta p/\mathrm dx|_0 = \frac{qD_p\Delta p(0)}{L_p}\coth(W/L_p)$。而$\coth 0.617 = 1/\tanh0.617 = 1/0.549 = 1.82$，所以$J_p(0) = 0.52\times1.82 = 0.95\,\mathrm{mA/cm^2}$。在$x = W$处，$J_p(W) = \frac{qD_p\Delta p(0)}{L_p}\frac{1}{\sinh(W/L_p)} = 0.52/0.657 = 0.79\,\mathrm{mA/cm^2}$。到达接触的比例为$J_p(W)/J_p(0) = 1/\cosh(W/L_p) = 1/1.197 = 0.835$：$84\,\%$的空穴穿过该区域，$16\,\%$在途中复合。晶体管基区就工作在这一区域，但$W/L$约为$0.01$，因此超过$99.99\,\%$的载流子能穿过。
:::
:::

::: exercise 短电阻中的速度饱和 {level=3}
一根长$0.2\,\mathrm{\mu m}$的轻掺杂n型硅棒（$\mu_n = 1360\,\mathrm{cm^2/(V\,s)}$，$v_{\text{sat}} = 10^{7}\,\mathrm{cm/s}$，$\beta = 2$）两端加$1\,\mathrm V$。(a) 低场漂移速度会是多少？(b) 经验定律预测的实际速度是多少？(c) 电流比欧姆定律的预测低多少倍？(d) 多大的电压能给出饱和速度的$90\,\%$？
::: solution
(a) $\mathcal E = 1/(0.2\times10^{-4}) = 5\times10^{4}\,\mathrm{V/cm}$，所以$\mu_n\mathcal E = 6.8\times10^{7}\,\mathrm{cm/s}$，比热速度还快——这是不可能的。(b) $v = 6.8\times10^{7}/\sqrt{1 + 6.8^2} = 6.8\times10^{7}/6.873 = 9.89\times10^{6}\,\mathrm{cm/s}$。(c) 电流低$6.87$倍。(d) 令$u = \mu\mathcal E/v_{\text{sat}}$，$v/v_{\text{sat}} = u/\sqrt{1 + u^2} = 0.9$给出$u^2 = 0.81/0.19$，$u = 2.065$，所以$\mathcal E = 2.065\times10^{7}/1360 = 1.52\times10^{4}\,\mathrm{V/cm}$，即$0.2\,\mathrm{\mu m}$上加$0.30\,\mathrm V$。（这个简单模型忽略了速度过冲，在极短的器件中，速度过冲使载流子能短暂地超过$v_{\text{sat}}$。）
:::
:::
