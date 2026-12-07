光是一种频率恰好非常高的电磁波：对我们眼睛最敏感的绿光约为$5\times10^{14}\,\mathrm{Hz}$，而承载着世界上大部分长途数据的$1550\,\mathrm{nm}$红外光为$193\,\mathrm{THz}$。[[electromagnetics/plane-waves]]中的一切都原样适用——麦克斯韦方程组并不在乎频率——但数值完全改变了工程上的面貌。一微米的波长意味着几毫米宽的透镜就有数千个波长宽，因此光以窄光束传播；它意味着一毫米厚的平板玻璃是一个内部容纳数千个半波长的谐振器；它还意味着没有任何电子电路能跟上场本身的变化，所以每个光探测器测量的都是在许多个周期上平均的**功率**。

本章建立本课程其余部分所用的波动工具。我们用折射率描述物质中的光，并仔细区分相速度与群速度。然后把波叠加起来：双光束干涉、法布里-珀罗谐振器，以及决定究竟能否看到干涉的相干性概念。衍射告诉我们有限宽度的光束如何展宽，而高斯光束是激光束的自然模型。偏振（在[[electromagnetics/plane-waves]]中已经见过）被写成用于分析光学元件的矩阵形式。

## 物质中的光波 {#sec-matter}

**光谱**大致从紫外（$100$–$400\,\mathrm{nm}$）经可见光（$400$–$700\,\mathrm{nm}$）到近红外（$0.7$–$2\,\mathrm{\mu m}$）及更远。光子学工程师交替使用真空波长$\lambda_0$、频率$\nu = c/\lambda_0$和光子能量$h\nu$。一个方便的规则是

$$
h\nu\,[\mathrm{eV}] = \frac{1.240}{\lambda_0\,[\mathrm{\mu m}]} ,
$$ {#eq-ev}

所以$1550\,\mathrm{nm}$光的光子能量为$0.80\,\mathrm{eV}$，$450\,\mathrm{nm}$蓝光的光子能量为$2.76\,\mathrm{eV}$。这些能量与半导体的禁带宽度相当，这就是半导体如此容易发射和吸收光的原因（[[semiconductor-devices/diodes-photonic-devices]]）。

::: definition 折射率、光强与光子通量 {#def-index}
在相对介电常数为$\epsilon_r$的线性、各向同性、非磁性电介质中，单色平面波以相速度$v_p = c/n$传播，其中$n = \sqrt{\epsilon_r}$是**折射率**。它在媒质中的波长为$\lambda = \lambda_0/n$，波数为$k = nk_0 = 2\pi n/\lambda_0$。电场振幅为$E_0$的波的**光强**（单位面积上的时间平均功率，即平均坡印廷矢量的大小）为

$$
I = \frac{E_0^2}{2\eta} = \frac{nE_0^2}{2\eta_0}, \qquad \eta_0 = \sqrt{\mu_0/\epsilon_0} \approx 377\,\Omega ,
$$ {#eq-intensity}

**光子通量密度**为$\phi = I/h\nu$，即每秒通过单位面积的光子数。功率为$P$的光束每秒携带$P/h\nu$个光子。
:::

在光频下$\epsilon_r$并不是静态介电常数：水在直流下$\epsilon_r \approx 80$，但对可见光$n = 1.33$（所以$\epsilon_r = 1.77$），因为它的分子偶极子转动得不够快，跟不上$10^{14}\,\mathrm{Hz}$的场。只有电子能够响应，而电子的共振（对玻璃而言位于紫外）决定了光学折射率。典型值：空气$1.0003$，水$1.33$，熔融石英在$1550\,\mathrm{nm}$处为$1.444$，氮化硅$2.0$，硅$3.48$，砷化镓$3.4$–$3.6$。

::: example 光纤中的一毫瓦 {#ex-milliwatt}
一台$\lambda_0 = 1550\,\mathrm{nm}$的激光器向单模光纤注入$P = 1\,\mathrm{mW}$，光在折射率为$1.444$的玻璃中充满约$80\,\mathrm{\mu m^2}$的有效面积。求频率、光子能量、每秒光子数、光强和电场振幅。
::: solution
$\nu = c/\lambda_0 = 2.998\times10^8/1.55\times10^{-6} = 193.4\,\mathrm{THz}$。光子能量为$h\nu = 6.626\times10^{-34}\times1.934\times10^{14} = 1.28\times10^{-19}\,\mathrm J$，即$0.800\,\mathrm{eV}$，与[[#eq-ev]]一致。光子速率为

$$
\frac{P}{h\nu} = \frac{10^{-3}}{1.28\times10^{-19}} = 7.8\times10^{15}\ \mathrm{photons/s}.
$$

光强为$I = P/A = 10^{-3}/(80\times10^{-12}) = 1.25\times10^7\,\mathrm{W/m^2}$，是太阳光强度的一万多倍。由[[#eq-intensity]]，

$$
E_0 = \sqrt{\frac{2\eta_0I}{n}} = \sqrt{\frac{2\times377\times1.25\times10^7}{1.444}} = 8.1\times10^4\,\mathrm{V/m}.
$$

$81\,\mathrm{kV/m}$的场按无线电的标准是很大的，但远低于使玻璃损伤的$\sim10^{9}\,\mathrm{V/m}$。由于它作用在数百千米的距离上，它仍足以产生限制大功率光纤系统的微弱非线性效应。
:::
:::

### 色散与群速度

折射率随频率变化——即**色度色散**——因为材料的电子共振并不是无限远的。对于光纤的材料熔融石英，在$0.2$到$3.7\,\mathrm{\mu m}$范围内这种依赖关系可由三项**塞尔迈耶尔方程**精确描述：

$$
n^2(\lambda_0) = 1 + \sum_{i=1}^{3}\frac{A_i\lambda_0^2}{\lambda_0^2 - \lambda_i^2},
$$ {#eq-sellmeier}

其中$A_i = 0.6962,\ 0.4079,\ 0.8975$，共振波长$\lambda_i = 0.0684,\ 0.1162,\ 9.896\,\mathrm{\mu m}$（Malitson，1965）。前两项是紫外的电子共振，第三项是红外的晶格振动。在它们之间，折射率随波长缓慢下降。

信号从来不是单一频率：调制把它展宽到一个频带上。一群频率相近的波以不同于单个波峰的速度传播。

::: theorem 群速度 {#thm-group}
一个中心角频率为$\omega_0$的窄带波包，在传播常数为$\beta(\omega) = n(\omega)\omega/c$的媒质中传播，其包络以**群速度**

$$
v_g = \left(\frac{\dd\beta}{\dd\omega}\right)^{-1} = \frac{c}{N}, \qquad N = n - \lambda_0\frac{\dd n}{\dd\lambda_0} = n + \omega\frac{\dd n}{\dd\omega}
$$ {#eq-group}

运动，其中$N$是**群折射率**。脉冲穿过长度$L$所需的时间是**群时延**$\tau = L/v_g = NL/c$。
:::

::: proof
把场写成叠加$E(z, t) = \int A(\omega)e^{j(\omega t - \beta(\omega)z)}\,\dd\omega$，其中$A(\omega)$集中在$\omega_0$附近。展开$\beta(\omega) \approx \beta_0 + \beta_1(\omega - \omega_0)$，其中$\beta_1 = \dd\beta/\dd\omega$在$\omega_0$处取值。于是

$$
E(z, t) = e^{j(\omega_0t - \beta_0z)}\int A(\omega)e^{j(\omega - \omega_0)(t - \beta_1z)}\,\dd\omega = e^{j(\omega_0t - \beta_0z)}\,a(t - \beta_1z) .
$$

载波以$\omega_0/\beta_0 = c/n$运动，而包络$a$只依赖于$t - \beta_1 z$，所以它以$1/\beta_1$运动。对$\beta = n\omega/c$求导得$\beta_1 = (n + \omega\,\dd n/\dd\omega)/c$。由$\omega = 2\pi c/\lambda_0$，$\omega\,\dd n/\dd\omega = -\lambda_0\,\dd n/\dd\lambda_0$。被忽略的项$\tfrac12\beta_2(\omega - \omega_0)^2$使包络在传播中展宽，这就是[[photonics/optical-fibres]]中分析的脉冲展宽。
:::

在近红外，玻璃中$\dd n/\dd\lambda_0 < 0$，所以$N > n$：脉冲比波峰传播得慢。决定光纤链路时延的是群折射率，而不是相折射率。

::: example 石英的相折射率与群折射率 {#ex-silica}
利用[[#eq-sellmeier]]，求熔融石英在$1550\,\mathrm{nm}$处的$n$和$N$，以及脉冲经过$100\,\mathrm{km}$的时延。
::: solution
在$\lambda_0 = 1.55\,\mathrm{\mu m}$处，$\lambda_0^2 = 2.4025\,\mathrm{\mu m^2}$，三项分别为$0.6962\times2.4025/(2.4025 - 0.00468) = 0.6976$、$0.4079\times2.4025/(2.4025 - 0.01351) = 0.4102$和$0.8975\times2.4025/(2.4025 - 97.93) = -0.0226$。所以$n^2 = 2.0852$，$n = 1.4440$。对[[#eq-sellmeier]]作数值微分（在$1.54999$和$1.55001\,\mathrm{\mu m}$处求值）得$\dd n/\dd\lambda_0 = -0.01198\,\mathrm{\mu m^{-1}}$，于是

$$
N = 1.4440 + 1.55\times0.01198 = 1.4626 .
$$

经过$100\,\mathrm{km}$的群时延为$NL/c = 1.4626\times10^5/2.998\times10^8 = 488\,\mathrm{\mu s}$，约$4.9\,\mathrm{\mu s/km}$。这就是光纤路由所用的时延数值：一条$6000\,\mathrm{km}$的跨大西洋海缆单程约需$29\,\mathrm{ms}$，比光在真空中所需的时间多三分之一。
:::
:::

::: warning 真空波长还是媒质中的波长？
在光子学中，“波长”几乎总是指**真空**波长$\lambda_0$：光纤中的“$1550\,\mathrm{nm}$光”在玻璃中的波长是$1550/1.444 = 1073\,\mathrm{nm}$。频率在分界面上从不改变，波长却会改变。计算相位时用$k = 2\pi n/\lambda_0$；计算时延、谐振器的模式间隔以及其他任何涉及信号包络的量时，要用**群**折射率$N$而不是$n$。混淆$n$和$N$在玻璃中会造成$1$–$3\,\%$的误差，在半导体激光器和硅波导中则会造成$20\,\%$或更大的误差。
:::

## 干涉 {#sec-interference}

探测器响应的是光强，即场的平方，而和的平方并不等于平方的和。当两个同频率的波相遇时，结果取决于它们的相对相位。

::: theorem 双光束干涉 {#thm-two-beam}
设两个频率和偏振都相同的波叠加，其复振幅为$U_1 = \sqrt{I_1}e^{j\varphi_1}$和$U_2 = \sqrt{I_2}e^{j\varphi_2}$（归一化使$I = \abs{U}^2$）。总光强为

$$
I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\varphi, \qquad \varphi = \varphi_2 - \varphi_1 .
$$ {#eq-interference}

它在$I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$与$I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$之间变化，条纹的**可见度**为$\mathcal V = (I_{\max} - I_{\min})/(I_{\max} + I_{\min}) = 2\sqrt{I_1I_2}/(I_1 + I_2)$。
:::

::: proof
$I = \abs{U_1 + U_2}^2 = \abs{U_1}^2 + \abs{U_2}^2 + U_1U_2^* + U_1^*U_2 = I_1 + I_2 + 2\operatorname{Re}\{U_1^*U_2\}$，而$\operatorname{Re}\{U_1^*U_2\} = \sqrt{I_1I_2}\cos(\varphi_2 - \varphi_1)$。极值出现在$\cos\varphi = \pm1$处，代入即得$\mathcal V$。
:::

能量既不产生也不消灭：亮条纹得到的恰好等于暗条纹失去的，所以对$\varphi$的平均是$I_1 + I_2$。两束相等的光（$I_1 = I_2$）给出$\mathcal V = 1$，光强从单束光的四倍一直降到零。

**干涉仪**把一束光分开，让两部分沿不同路径传播后再合起来，于是$\varphi = k_0\,\Delta(nL)$测量的是光程差。在**迈克耳孙干涉仪**中，分束器把光送到两面反射镜再返回；把一面反射镜移动$\lambda_0/2$会使光程改变$\lambda_0$，使一个条纹扫过探测器，因此位移以几百纳米为单位来测量——这就是激光位移计和LIGO引力波探测器的原理。在**马赫-曾德尔干涉仪**中，两臂是在第二个分束器处汇合的两条独立路径；把一臂在长度$L$上的折射率改变$\Delta n$，就按$\cos^2(\pi\Delta nL/\lambda_0)$在两个输出端之间切换光。用铌酸锂或硅制成并由电压控制$\Delta n$的马赫-曾德尔干涉仪，是[[photonics/optical-communication]]中标准的高速光调制器。

### 法布里-珀罗谐振器

如果让光在两面平行反射镜之间来回反射，参与干涉的就是许多束光而不是两束，透射对频率变得高度选择。

::: theorem 法布里-珀罗谐振器的透射 {#thm-fp}
两面光强反射率为$R$的无损耗反射镜，相隔长度为$L$、折射率为$n$的媒质，在垂直入射下被照明。光强透射率为

$$
T = \frac{1}{1 + F\sin^2(\delta/2)}, \qquad \delta = 2k_0nL = \frac{4\pi nL\nu}{c}, \qquad F = \frac{4R}{(1 - R)^2} .
$$ {#eq-airy}

只要$\delta$是$2\pi$的整数倍，即在谐振频率$\nu_q = q\,\nu_F$处，就有$T = 1$，其中**自由光谱范围**为$\nu_F = c/2nL$。当$R$接近$1$时，每个谐振峰的半高全宽为$\delta\nu \approx \nu_F/\mathcal F$，其中

$$
\mathcal F = \frac{\pi\sqrt R}{1 - R}
$$ {#eq-finesse}

是**精细度**。
:::

::: proof
设每面反射镜的振幅透射系数为$t$，反射系数为$r$，$\abs r^2 = R$，$\abs t^2 = 1 - R$。直接穿过的波相对于输入以振幅$t^2e^{-j\delta/2}$出射；每多一次往返就乘以$r^2e^{-j\delta}$（两次反射以及相位$2k_0nL = \delta$）。对几何级数求和，

$$
\frac{U_t}{U_i} = t^2e^{-j\delta/2}\sum_{m=0}^{\infty}\left(r^2e^{-j\delta}\right)^m = \frac{t^2e^{-j\delta/2}}{1 - Re^{-j\delta}}
$$

（取$r$为实数，这只使$\delta$平移一个常数）。于是$T = \abs{U_t/U_i}^2 = (1 - R)^2/\abs{1 - Re^{-j\delta}}^2$，而$\abs{1 - Re^{-j\delta}}^2 = 1 - 2R\cos\delta + R^2 = (1 - R)^2 + 4R\sin^2(\delta/2)$，由此得[[#eq-airy]]。在谐振附近，$\sin(\delta/2) \approx (\delta - 2\pi q)/2$；当$F(\delta - 2\pi q)^2/4 = 1$，即$\delta - 2\pi q = \pm2/\sqrt F$时，$T$降到$\tfrac12$。以$\delta$计的全宽为$4/\sqrt F = 2(1 - R)/\sqrt R$，而周期为$2\pi$，所以周期与宽度之比为$\pi\sqrt R/(1 - R) = \mathcal F$。
:::

::: widget plot
f: 1/(1 + 4*R/(1 - R)^2*sin(pi*x)^2); 1 - 1/(1 + 4*R/(1 - R)^2*sin(pi*x)^2)
x: -0.5, 2.5
y: 0, 1.05
sliders: R=0.5:0.04:0.99:0.01
labels: T; 1 - T\ (\text{反射})
caption: 无损耗法布里-珀罗谐振器的透射率（蓝）和反射率（橙）随频率的变化，频率以自由光谱范围$\nu_F = c/2nL$为单位，反射镜反射率为$R$。无论反射镜多好，在每个谐振处透射都是完全的。把$R$提高到$0.99$：峰急剧变尖而位置不变——精细度$\pi\sqrt R/(1 - R)$从$R = 0.5$时的$4.4$增加到$R = 0.99$时的$313$。即使未镀膜的玻璃（$R = 0.04$）也构成一个弱谐振器，这就是杂散反射会在光学系统中造成波纹的原因。
:::

令人惊讶的结果是，即使每面反射镜单独只透射$1\,\%$，在谐振处仍有$T = 1$：腔内的场不断积累，直到从第二面反射镜漏出的那一小部分等于输入。法布里-珀罗谐振器是大多数激光器的谐振腔（[[photonics/light-sources]]），是一种波长滤波器；做成两面镀膜的固定玻璃板时称为**标准具**，可用作频率基准。

::: example 设计标准具滤波器 {#ex-etalon}
一台WDM测试仪需要一个固定滤波器，其透射峰在$1550\,\mathrm{nm}$附近相隔$200\,\mathrm{GHz}$，宽度（FWHM）为$10\,\mathrm{GHz}$。它是一块实心熔融石英标准具。求其厚度和反射镜反射率。
::: solution
所需精细度为$\mathcal F = \nu_F/\delta\nu = 200/10 = 20$。数值求解$\pi\sqrt R/(1 - R) = 20$（或作为$\sqrt R$的二次方程：$20R + \pi\sqrt R - 20 = 0$，所以$\sqrt R = 0.9245$）得$R = 0.855$：反射率约为$85\,\%$的镀膜。

用宽带信号测得的谐振器自由光谱范围涉及群折射率，$\nu_F = c/2NL$；但在$200\,\mathrm{GHz}$的跨度内石英的折射率几乎不变，峰的位置由相折射率决定：$L = c/(2n\nu_F) = 2.998\times10^8/(2\times1.444\times2\times10^{11}) = 0.519\,\mathrm{mm}$。若改用$N = 1.4626$，将得到$0.512\,\mathrm{mm}$；这一差别影响跨越许多级次的精确间隔，可通过调节角度或温度来修正。实际中标准具保持在受控温度下，因为石英的折射率每开尔文约变化$10^{-5}$，再加上热膨胀，每个峰约漂移$1.4\,\mathrm{GHz/K}$。
:::
:::

::: quiz
一个法布里-珀罗谐振器的反射镜反射率为$R = 0.9$。把它的长度加倍。自由光谱范围和谐振宽度会怎样？
- [ ] 两者都不变，因为$R$不变
- [x] 两者都减半；精细度不变
- [ ] 自由光谱范围减半，宽度不变
- [ ] 自由光谱范围加倍，宽度减半
::: solution
$L$加倍时$\nu_F = c/2nL$减半。精细度$\mathcal F$只依赖于$R$，所以宽度$\nu_F/\mathcal F$也减半。较长的谐振器给出较窄的峰，但峰也靠得更近。
:::
:::

## 相干性 {#sec-coherence}

两个不同的灯泡永远不会在墙上产生干涉条纹；而用LED照明的干涉仪，只要一臂比另一臂长出几十微米，条纹就消失了。原因在于真实的光并不是完美的正弦波：它的相位随机漂移。只有当相位差$\varphi$在探测器的平均时间内保持不变时，干涉[[#eq-interference]]才得以保留。

::: definition 相干时间与相干长度 {#def-coherence}
如果光的相位在长至约$\tau_c$的时间间隔内保持可预测，而在更长的间隔上变得随机，则其**相干时间**为$\tau_c$。其**相干长度**为$l_c = c\tau_c$。谱宽（半高全宽）为$\Delta\nu$的光源有

$$
\tau_c \approx \frac{1}{\Delta\nu}, \qquad l_c \approx \frac{c}{\Delta\nu} = \frac{\lambda_0^2}{\Delta\lambda} ,
$$ {#eq-coherence}

确切的数值因子取决于光谱的形状（例如，对于洛伦兹线型，按定义$\tau_c = \int\abs{g(\tau)}^2\,\dd\tau$为$1/\pi\Delta\nu$）。在光程差为$\Delta l$的干涉仪中，当$\Delta l \ll l_c$时可以看到高可见度的条纹，当$\Delta l \gg l_c$时条纹消失。
:::

$\tau_c$与$\Delta\nu$之间的关系是一对傅里叶变换，与[[signals-systems]]中的时宽-带宽关系属于同一类：**维纳-辛钦定理**指出，场的自相关——也就是干涉仪在扫描光程差时所测量的量——是其功率谱的傅里叶逆变换。窄谱线意味着长相关。换算式$\Delta\nu = c\Delta\lambda/\lambda_0^2$由对$\nu = c/\lambda_0$求微分得到。

::: example 三种光源的相干性 {#ex-coherence}
估算下列光源的相干长度：(a) 谱宽$\Delta\lambda = 40\,\mathrm{nm}$的$850\,\mathrm{nm}$ LED；(b) 发射谱宽为$0.1\,\mathrm{nm}$的$1550\,\mathrm{nm}$法布里-珀罗激光二极管；(c) 线宽为$1\,\mathrm{MHz}$的分布反馈激光器；(d) 大致分布在$400$–$800\,\mathrm{nm}$的太阳光。
::: solution
(a) $\Delta\nu = c\Delta\lambda/\lambda_0^2 = 3\times10^8\times40\times10^{-9}/(850\times10^{-9})^2 = 16.6\,\mathrm{THz}$，$l_c = \lambda_0^2/\Delta\lambda = (0.85\,\mathrm{\mu m})^2/0.04\,\mathrm{\mu m} = 18\,\mathrm{\mu m}$。

(b) $l_c = (1.55\,\mathrm{\mu m})^2/(10^{-4}\,\mathrm{\mu m}) = 2.4\times10^4\,\mathrm{\mu m} = 24\,\mathrm{mm}$，对应$\Delta\nu = 12.5\,\mathrm{GHz}$。

(c) $l_c = c/\Delta\nu = 3\times10^8/10^6 = 300\,\mathrm m$。

(d) 中心约为$600\,\mathrm{nm}$，宽度为$400\,\mathrm{nm}$，所以$l_c \approx (0.6)^2/0.4 \approx 0.9\,\mathrm{\mu m}$，约一个波长。这就是为什么厚度不到一微米的肥皂膜和油膜在阳光下呈现彩色，而一毫米厚的窗玻璃不会：其两个表面的反射之间的延迟远大于$l_c$，它们按光强相加，而不是按振幅相加。

LED的短相干长度是有用的：**光学相干层析成像**利用它把视网膜内部的反射定位到约$10\,\mathrm{\mu m}$以内，因为只有来自与参考臂匹配到$l_c$以内的深度的反射才产生条纹。
:::
:::

**空间相干性**是光束横截面上的对应性质：并排两点处的场是否有固定的相位关系。激光束在其整个宽度上都是空间相干的；像太阳或LED芯片这样的扩展光源只在一块面积上相干，这块面积随光源所张角度增大而缩小（**范西特-策尼克定理**），对直射阳光而言其宽度小于$0.1\,\mathrm{mm}$。正是空间相干性使激光能被聚焦成一个波长大小的光斑，或耦合进单模光纤，而LED做不到。

## 衍射 {#sec-diffraction}

穿过孔径的光束不会保持原来的形状：它会展宽，而其远场图样带有孔径的特征。这就是**衍射**，也正是任何透镜都不能把光聚焦成一个点、任何光束都不能永远保持狭窄的原因。

**惠更斯-菲涅耳原理**把孔径上的每一点看作球面波源，并把它们叠加起来。在远离孔径处，计算简化为傅里叶变换。

::: theorem 夫琅禾费衍射 {#thm-fraunhofer}
设波长为$\lambda$的单色波在尺寸为$a$的孔径平面上的场为$U(x, y, 0)$。在距离$d \gg a^2/\lambda$处（**夫琅禾费**条件或远场条件），在傍轴区域内，场为

$$
U(x, y, d) \propto \tilde U\!\left(\frac{x}{\lambda d}, \frac{y}{\lambda d}\right), \qquad \tilde U(f_x, f_y) = \iint U(x', y', 0)\,e^{j2\pi(f_xx' + f_yy')}\,\dd x'\,\dd y' ,
$$ {#eq-fraunhofer}

即孔径场的二维傅里叶变换在空间频率$f_x = \sin\theta_x/\lambda \approx x/\lambda d$处的值。远场中的每个方向$\theta$对应孔径的一个空间频率。
:::

::: proof
这里只给出概要；完整推导见Saleh与Teich的书第4章。惠更斯-菲涅耳积分把从每一点$(x', y')$到$(x, y, d)$的球面波$e^{-jkr}/r$加起来。在傍轴近似下，相位中取$r \approx d + [(x - x')^2 + (y - y')^2]/2d$，振幅中取$r \approx d$。把平方展开，相位包含只依赖于观察点的$k(x^2 + y^2)/2d$、交叉项$-k(xx' + yy')/d$以及$k(x'^2 + y'^2)/2d$。最后一项至多为$ka^2/2d$，当$d \gg a^2/\lambda$时可以忽略。剩下的是$\iint U(x', y')e^{jk(xx' + yy')/d}\,\dd x'\dd y'$，由$k/d = 2\pi/(\lambda d)$，它就是[[#eq-fraunhofer]]。
:::

傅里叶变换的图像立刻解释了那些经典图样。宽度为$a$、均匀照明的**狭缝**，其变换为$a\,\mathrm{sinc}(\pi af_x)$（其中$\mathrm{sinc}\,u = \sin u/u$），所以远场光强$\propto\mathrm{sinc}^2(\pi a\sin\theta/\lambda)$，第一零点在$\sin\theta = \pm\lambda/a$处：狭缝越窄，展宽越大。直径为$D$的**圆孔**给出**艾里图样**$[2J_1(u)/u]^2$，其中$u = \pi D\sin\theta/\lambda$，其第一暗环位于

$$
\sin\theta = 1.22\frac{\lambda}{D} .
$$ {#eq-airy-ring}

焦距为$f$的透镜把远场移到其焦平面上，所以它把直径为$D$的均匀光束聚焦成半径为$1.22\lambda f/D$的艾里斑。当一个点光源的像的中心落在另一个像的第一暗环上时，两个点光源恰好可以分辨，这就是相机、显微镜和望远镜分辨率的**瑞利判据**。

### 光栅

把单缝换成$N$条宽度为$a$、间距为$d$的狭缝。孔径是单缝与一排$N$个冲激的卷积，所以其变换是单缝的变换乘以那排冲激的变换，远场光强为

$$
I(\theta) \propto \mathrm{sinc}^2\!\left(\frac{\pi a\sin\theta}{\lambda}\right)\left[\frac{\sin(N\pi d\sin\theta/\lambda)}{N\sin(\pi d\sin\theta/\lambda)}\right]^2 .
$$ {#eq-grating}

只要相邻狭缝的波的光程差为波长的整数倍，方括号就有尖锐的主极大，这就是**光栅方程**$d\sin\theta_m = m\lambda$，主极大的宽度与$N$成反比。因此光栅把每个波长送往不同方向，被照明的狭缝越多，它能分开的波长就越精细：其**分辨本领**为$\lambda/\Delta\lambda = mN$。

::: widget plot
f: sinc(pi*a*x)^2*(sin(N*pi*(x + 1e-7))/(N*sin(pi*(x + 1e-7))))^2; sinc(pi*a*x)^2
x: -3.2, 3.2
y: 0, 1.05
sliders: N=4:1:12:1; a=0.4:0.1:1:0.05
labels: I(\theta)/I(0); \text{单缝包络}
caption: 由[[#eq-grating]]得到的$N$条狭缝（每条宽度为$a$，以间距$d$的分数计）的远场光强随$d\sin\theta/\lambda$的变化。无论$N$为多少，主极大都位于整数处（衍射级$m$）；它们之间有$N - 2$个弱的次极大。增大$N$：各级按$1/N$变窄，这就是光栅的分辨本领。令$N = 1$可看到单缝。令$a = 0.5$：偶数级消失，因为它们落在单缝包络的零点上（缺级）。
:::

::: example 光栅解复用器 {#ex-grating}
一块在垂直入射下使用的反射光栅要分开$1550\,\mathrm{nm}$处间隔$50\,\mathrm{GHz}$的WDM信道。(a) 为什么不能在一级上使用每毫米$1200$线的光栅？(b) 对每毫米$600$线的光栅，求一级衍射角，以及为分辨相邻信道必须照明的最少线数。
::: solution
(a) $d = 1/1200\,\mathrm{mm} = 0.833\,\mathrm{\mu m}$，所以$\sin\theta_1 = \lambda/d = 1.55/0.833 = 1.86 > 1$：一级不存在。光栅必须有$d > \lambda$才能在零级之外产生衍射。

(b) $d = 1.667\,\mathrm{\mu m}$，$\sin\theta_1 = 0.930$，$\theta_1 = 68.4^\circ$。以波长计的信道间隔为$\Delta\lambda = \lambda_0^2\Delta\nu/c = (1.55\times10^{-6})^2\times5\times10^{10}/3\times10^8 = 0.40\,\mathrm{nm}$。所需分辨本领为$\lambda/\Delta\lambda = c/(\lambda_0\Delta\nu) = 3868$，所以在一级上至少要照明$N = 3868$条线：光束宽度为$3868\times1.667\,\mathrm{\mu m} = 6.4\,\mathrm{mm}$。实际中使用这个宽度的若干倍，使各信道的间隔大于瑞利判据。这种器件的集成形式——阵列波导光栅——将在[[photonics/optical-communication]]中遇到。
:::
:::

## 高斯光束 {#sec-gaussian}

激光束不是平面波；其光强离开光轴后平滑地下降。在衍射过程中保持形状、并且由带球面反射镜的激光器自然发出的光束，就是高斯光束。它是**傍轴亥姆霍兹方程**$\nabla_T^2A - 2jk\,\partial A/\partial z = 0$的解，该方程由沿$z$轴附近传播的波$A(\mathbf r)e^{-jkz}$的慢变包络$A$满足。

::: definition 高斯光束 {#def-gaussian}
波长为$\lambda = \lambda_0/n$、**束腰**位于$z = 0$的**高斯光束**的光强为

$$
I(r, z) = I_0\left[\frac{w_0}{w(z)}\right]^2\exp\!\left(-\frac{2r^2}{w^2(z)}\right), \qquad w(z) = w_0\sqrt{1 + \left(\frac{z}{z_R}\right)^2}, \qquad z_R = \frac{\pi w_0^2}{\lambda} .
$$ {#eq-gaussian}

$w(z)$是**光束半径**（光强降到轴上值的$1/e^2$处），$w_0$是**束腰半径**，$z_R$是**瑞利距离**，即光束面积加倍所经过的距离。波前是球面，曲率半径为$R(z) = z[1 + (z_R/z)^2]$，在束腰处是平面。远离束腰处（$z \gg z_R$），光束以半角

$$
\theta_0 = \frac{\lambda}{\pi w_0}
$$ {#eq-divergence}

展宽。总功率为$P = \tfrac12\pi w_0^2I_0$，其中$86.5\,\%$位于半径$w$之内。
:::

乘积$w_0\theta_0 = \lambda/\pi$是固定的：窄束腰发散得快，宽束腰发散得慢。这又是衍射，而且是其最鲜明的形式——在相同波长和束腰下，没有任何光束比高斯光束展宽得更少。实际光束常用**光束质量因子**$M^2 \ge 1$来描述，它乘在具有相同束腰的理想高斯光束的发散角上。

::: widget plot
f: w*sqrt(1 + (x/(pi*w^2/(1000*l)))^2); -w*sqrt(1 + (x/(pi*w^2/(1000*l)))^2); 1000*l*x/(pi*w); -1000*l*x/(pi*w)
x: -20, 20
y: -300, 300
sliders: w=50:5:100:1; l=1.55:0.4:2:0.01
labels: w(z)\ (\mathrm{\mu m}); -w(z); \theta_0z; -\theta_0z
caption: 高斯光束的半径$w(z)$（以微米计）随离开束腰的距离$z$（以毫米计）的变化，束腰半径为$w_0$（滑块$w$，单位µm），波长为$\lambda$（滑块$l$，单位µm），并画出远场渐近线$\pm\theta_0z$。在束腰附近光束几乎是平行的；超过瑞利距离$z_R = \pi w_0^2/\lambda$后，它沿直线渐近线展宽。把$w_0$减半：$z_R$缩小为四分之一，发散角加倍。波长越短，光束保持准直的距离越长。
:::

::: example 离开单模光纤的光 {#ex-fibre-beam}
从标准单模光纤出射的$1550\,\mathrm{nm}$光接近一个束腰位于端面、束腰半径$w_0 = 5.2\,\mathrm{\mu m}$的高斯光束。求它在空气中的瑞利距离和远场发散角，以及$1\,\mathrm{mm}$外的光束半径。
::: solution
在空气中$\lambda = 1.55\,\mathrm{\mu m}$。$z_R = \pi w_0^2/\lambda = \pi(5.2)^2/1.55\,\mathrm{\mu m} = 54.8\,\mathrm{\mu m}$：光束只在约五十微米内近似准直。发散角为$\theta_0 = \lambda/\pi w_0 = 1.55/(\pi\times5.2) = 0.095\,\mathrm{rad} = 5.4^\circ$。在$z = 1\,\mathrm{mm} \gg z_R$处，$w \approx \theta_0z = 95\,\mathrm{\mu m}$（精确公式给出$\sqrt{1 + (1000/54.8)^2}\times5.2 = 95.0\,\mathrm{\mu m}$）。因此两根端对端放置的光纤必须对准到约一微米以内，间隙至多几微米，这就是连接器采用精密陶瓷插芯并使光纤端面物理接触的原因。
:::
:::

::: example 设计自由空间光链路 {#ex-fso}
一条自由空间光链路把$1550\,\mathrm{nm}$的光束发送到$d = 1\,\mathrm{km}$外的接收机。选择位于发射机处的束腰半径$w_0$，使接收机处的光束尽可能窄，并求出这个光束半径。要收集$90\,\%$的功率需要多大的接收孔径？
::: solution
在离束腰距离$d$处，$w^2(d) = w_0^2 + (\lambda d/\pi w_0)^2$。这是一个随$w_0$增大的项与一个随之减小的项之和，当两者相等时取最小（令对$w_0^2$的导数为零）：$w_0^2 = \lambda d/\pi$，即$z_R = d$。于是

$$
w_0 = \sqrt{\frac{\lambda d}{\pi}} = \sqrt{\frac{1.55\times10^{-6}\times1000}{\pi}} = 22.2\,\mathrm{mm}, \qquad w(d) = \sqrt2\,w_0 = 31.4\,\mathrm{mm}.
$$

高斯光束功率位于半径$\rho$之内的比例为$1 - e^{-2\rho^2/w^2}$。对$90\,\%$：$\rho = w\sqrt{\ln10/2} = 1.073\,w = 33.7\,\mathrm{mm}$，所以接收透镜直径约为$68\,\mathrm{mm}$。发射机需要一个扩束望远镜来产生$44\,\mathrm{mm}$的束腰。实际中接收机处的光束要做得比这个最优值宽几倍，因为大气湍流和建筑物晃动使光束移动的距离超过其半径。
:::
:::

## 偏振与琼斯矩阵法 {#sec-polarisation}

沿$z$传播的平面波的电场位于$xy$平面内，其矢端描出的形状——直线、圆或椭圆——就是它的偏振（[[electromagnetics/plane-waves]]）。作用于偏振的光学元件最容易用二分量矢量来分析。

::: definition 琼斯矢量与琼斯矩阵 {#def-jones}
平面波$\mathbf E = \operatorname{Re}\{(E_x\hat{\mathbf x} + E_y\hat{\mathbf y})e^{j(\omega t - kz)}\}$的**琼斯矢量**为$\mathbf J = (E_x, E_y)^{\T}$，分量为复数。几个例子（归一化到单位光强）：沿$x$的线偏振，$(1, 0)^{\T}$；与$x$轴成角$\theta$的线偏振，$(\cos\theta, \sin\theta)^{\T}$；圆偏振，$\tfrac{1}{\sqrt2}(1, \pm j)^{\T}$。线性光学元件把$\mathbf J$变为$\mathbf T\mathbf J$，其中$\mathbf T$是它的$2\times2$**琼斯矩阵**；级联的元件按相反顺序相乘：$\mathbf T = \mathbf T_N\cdots\mathbf T_2\mathbf T_1$。光强为$\abs{E_x}^2 + \abs{E_y}^2$。
:::

两种基本元件足以应付大多数工作。透光轴沿$x$的理想**线偏振器**有$\mathbf T = \begin{pmatrix}1 & 0\\0 & 0\end{pmatrix}$。**相位延迟器**（波片）是一块双折射晶体，对沿其慢轴偏振的光折射率为$n_s$，沿快轴为$n_f$；厚度$d$使慢分量延迟$\Gamma = 2\pi(n_s - n_f)d/\lambda_0$。快轴沿$x$时，$\mathbf T = \begin{pmatrix}1 & 0\\0 & e^{-j\Gamma}\end{pmatrix}$。**四分之一波片**的$\Gamma = \pi/2$，**半波片**的$\Gamma = \pi$。转过一个角度的元件用$\mathbf R(\theta)\mathbf T\mathbf R(-\theta)$描述，其中旋转矩阵为$\mathbf R(\theta) = \begin{pmatrix}\cos\theta & -\sin\theta\\\sin\theta & \cos\theta\end{pmatrix}$。

::: theorem 马吕斯定律与四分之一波片 {#thm-malus}
(a) 光强为$I_0$的线偏振光入射到一个理想偏振器上，偏振器的轴与偏振方向成角$\theta$，则出射光强为

$$
I = I_0\cos^2\theta .
$$ {#eq-malus}

(b) 与四分之一波片的轴成$45^\circ$的线偏振光出射时成为圆偏振光，而圆偏振光出射时成为$\pm45^\circ$的线偏振光。
:::

::: proof
(a) 旋转坐标使偏振器的轴为$x$；入射场为$\sqrt{I_0}(\cos\theta, \sin\theta)^{\T}$，偏振器只保留第一个分量，光强为$I_0\cos^2\theta$。(b) $\begin{pmatrix}1 & 0\\0 & -j\end{pmatrix}\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = \tfrac{1}{\sqrt2}\begin{pmatrix}1\\-j\end{pmatrix}$，是一个圆偏振态。把同一矩阵作用于$\tfrac{1}{\sqrt2}(1, \pm j)^{\T}$得$\tfrac{1}{\sqrt2}(1, \pm1)^{\T}$，即$\pm45^\circ$的线偏振。
:::

::: example 石英四分之一波片 {#ex-qwp}
晶体石英在$633\,\mathrm{nm}$处$n_s - n_f = 0.0092$。求零级四分之一波片的厚度。为什么商品波片常由两块轴相互正交的较厚波片组成，或做成“多级”厚度？
::: solution
$\Gamma = \pi/2$要求$(n_s - n_f)d = \lambda_0/4$，所以$d = 0.633\,\mathrm{\mu m}/(4\times0.0092) = 17.2\,\mathrm{\mu m}$。这么薄的石英片很易碎。对整数$m$，厚度为$d_m = (m + \tfrac14)\lambda_0/\Delta n$的波片在模$2\pi$意义下给出相同的相位延迟，并且易于操作，但其相位延迟随波长和温度的变化快$(4m + 1)$倍。两块厚度相差$17.2\,\mathrm{\mu m}$的波片以轴相互正交的方式胶合，其相位延迟相减，表现得像零级波片，同时又很坚固。
:::
:::

::: quiz
非偏振光通过一个$0^\circ$的偏振器，再通过一个$90^\circ$的偏振器；没有光出射。在它们**之间**插入第三个$45^\circ$的偏振器。现在出射的光强是原来的多少？
- [ ] $0$，因为第一个和最后一个仍然正交
- [ ] $\tfrac14$
- [x] $\tfrac18$
- [ ] $\tfrac12$
::: solution
第一个偏振器让非偏振光的一半通过。然后马吕斯定律在中间的偏振器处给出因子$\cos^245^\circ = \tfrac12$，在最后一个偏振器处又给出$\tfrac12$：$\tfrac12\cdot\tfrac12\cdot\tfrac12 = \tfrac18$。中间的偏振器不只是一个滤波器；它把场投影到一个新的轴上，而这个轴在最后一个偏振器的轴上有分量。
:::
:::

::: application 隔离器与光纤中的偏振
激光器会受到反射回其中的光的干扰，所以通信系统中的大多数激光器后面都接一个**光隔离器**：一个偏振器、一个在磁场中把偏振旋转$45^\circ$的**法拉第旋转器**，以及第二个处于$45^\circ$的偏振器。与波片不同，法拉第效应是非互易的：经过旋转器返回的光沿同一方向再转$45^\circ$，以$90^\circ$到达第一个偏振器而被阻挡。在标准光纤中，光的偏振随温度和应力随机漂移，所以接收机要么忽略它（直接检测），要么用数字信号处理持续跟踪它（相干检测，[[photonics/optical-communication]]）。
:::

::: history
托马斯·杨（Thomas Young）在1801年至1803年间的讲座和论文中演示了光的干涉，并用它解释了薄膜的颜色。马吕斯（Étienne-Louis Malus）于1808年发现了反射引起的偏振，次年提出了余弦平方定律。菲涅耳（Augustin-Jean Fresnel）关于衍射的论文于1819年获得法国科学院的奖项：评委之一泊松（Siméon Denis Poisson）提出异议，指出菲涅耳的理论预言圆盘阴影的中心会有一个亮斑，而阿拉戈（François Arago）随即观察到了它。艾里（George Airy）于1835年计算了圆孔的衍射图样，瑞利勋爵（Lord Rayleigh）于1879年提出了他的分辨率判据。迈克耳孙（Albert Michelson）于1881年建造了他的干涉仪，并于1887年与莫雷（Edward Morley）一起用它进行了寻找地球相对以太运动的著名实验。法布里（Charles Fabry）和珀罗（Alfred Pérot）在1897年至1899年间描述了他们的多光束干涉仪。琼斯（R. Clark Jones）从1941年开始在一系列论文中引入了偏振的矩阵方法，而科格尼克（Herwig Kogelnik）和厉鼎毅（Tingye Li）1966年的综述《激光束与谐振腔》（Laser beams and resonators）确立了今天所用的高斯光束理论。
:::

## 后续内容

用全内反射约束光，把本章的平面波变成[[photonics/dielectric-waveguides]]中的导模，在那里法布里-珀罗谐振器、马赫-曾德尔干涉仪和定向耦合器成为芯片上的元件。群速度及其频率依赖性以限制[[photonics/optical-fibres]]的色散的形式再次出现，高斯光束则作为光纤的基模再次出现。法布里-珀罗谐振器构成[[photonics/light-sources]]中激光器的谐振腔，而激光器的谱宽决定其相干性。干涉型调制器、光栅和偏振跟踪是[[photonics/optical-communication]]中系统的组成部分。

::: summary
- 电介质中的光具有相速度$c/n$和波长$\lambda_0/n$；其光强为$nE_0^2/2\eta_0$，功率为$P$的光束每秒携带$P/h\nu$个光子，$h\nu\,[\mathrm{eV}] = 1.240/\lambda_0\,[\mathrm{\mu m}]$。
- 由于$n$依赖于频率，信号以群速度$c/N$传播，$N = n - \lambda_0\,\dd n/\dd\lambda_0$；在$1550\,\mathrm{nm}$的石英中，$n = 1.444$，$N = 1.463$。
- 两束光按$I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\varphi$干涉；干涉仪以波长的几分之一为单位测量光程差。
- 法布里-珀罗谐振器在间隔为$c/2nL$的频率上完全透射，峰宽按精细度$\pi\sqrt R/(1 - R)$变窄。
- 干涉需要相干性：$l_c \approx \lambda_0^2/\Delta\lambda$，从LED和太阳光的几微米到窄线宽激光器的数百米。
- 孔径的远场是其傅里叶变换：展宽$\sim\lambda/a$，艾里斑在$1.22\lambda/D$，光栅衍射级在$d\sin\theta = m\lambda$，分辨本领为$mN$。
- 高斯光束具有束腰$w_0$、瑞利距离$\pi w_0^2/\lambda$和发散角$\lambda/\pi w_0$；在距离$d$上传播的光束，当$z_R = d$时在远端最窄。
- 偏振用琼斯矢量和琼斯矩阵处理：偏振器服从马吕斯定律，四分之一波片在线偏振与圆偏振之间转换。
:::

## 习题

::: exercise 数光子 {level=1 check="5e-3*650e-9/(6.62607015e-34*299792458)"}
一支红色激光笔在$650\,\mathrm{nm}$处发射$5\,\mathrm{mW}$。它每秒发射多少个光子？
::: solution
$h\nu = hc/\lambda_0 = 6.626\times10^{-34}\times2.998\times10^8/650\times10^{-9} = 3.06\times10^{-19}\,\mathrm J$（$1.91\,\mathrm{eV}$）。光子速率为$5\times10^{-3}/3.06\times10^{-19} = 1.64\times10^{16}\,\mathrm{s^{-1}}$。
:::
:::

::: exercise 硅中的光 {level=1 check="1550e-9/3.48"}
真空波长为$1550\,\mathrm{nm}$的光在硅（$n = 3.48$）中传播。求其频率以及在硅中的波长（以米计）。
::: solution
频率不变：$\nu = c/\lambda_0 = 193.4\,\mathrm{THz}$。在硅中的波长为$\lambda_0/n = 1550/3.48 = 445\,\mathrm{nm} = 4.45\times10^{-7}\,\mathrm m$。因此硅波导约半微米宽。
:::
:::

::: exercise 激光二极管的相干性 {level=1 check="(1550e-9)^2/0.8e-9"}
一只$1550\,\mathrm{nm}$的多模激光二极管的发射谱宽为$0.8\,\mathrm{nm}$。估算其相干长度（以米计）以及对应的以赫兹计的谱宽。
::: solution
$l_c \approx \lambda_0^2/\Delta\lambda = (1.55\times10^{-6})^2/0.8\times10^{-9} = 3.0\times10^{-3}\,\mathrm m = 3\,\mathrm{mm}$。$\Delta\nu = c\Delta\lambda/\lambda_0^2 = 100\,\mathrm{GHz}$。
:::
:::

::: exercise 玻璃标准具 {level=2 check="299792458/(2*1.5*1e-3)/(pi*sqrt(0.9)/0.1)"}
一块厚$1.00\,\mathrm{mm}$、$n = 1.5$的玻璃板两面都镀膜至$R = 0.9$。求其自由光谱范围、精细度以及透射峰的宽度（FWHM，以赫兹计）。忽略色散。
::: solution
$\nu_F = c/2nL = 2.998\times10^8/(2\times1.5\times10^{-3}) = 99.9\,\mathrm{GHz}$。$\mathcal F = \pi\sqrt{0.9}/0.1 = 29.8$。宽度为$\nu_F/\mathcal F = 3.35\,\mathrm{GHz}$。在$1550\,\mathrm{nm}$附近以波长计为$\lambda_0^2\delta\nu/c = 0.027\,\mathrm{nm}$。
:::
:::

::: exercise 相时延与群时延 {level=2 check="(1.4626-1.4440)*1000/299792458"}
取石英在$1550\,\mathrm{nm}$处$n = 1.4440$、$N = 1.4626$，求经过$1\,\mathrm{km}$玻璃后，脉冲的峰值比与它同时出发的一个波峰落后多少秒。
::: solution
波峰需要$nL/c$，包络需要$NL/c$；差值为$(N - n)L/c = 0.0186\times1000/2.998\times10^8 = 6.2\times10^{-8}\,\mathrm s = 62\,\mathrm{ns}$。在这段时间里包络相对波峰后退了$(N - n)L/N \approx 12.7\,\mathrm m$，约$1.2\times10^7$个波长。
:::
:::

::: exercise 手机相机的分辨率 {level=2 check="1.22*550e-9*4e-3/5e-3"}
一个手机相机镜头的焦距为$4\,\mathrm{mm}$，孔径直径为$5\,\mathrm{mm}$（f/0.8并不常见；把它当作一个理想化的例子）。求绿光（$550\,\mathrm{nm}$）在其焦平面上的艾里斑半径（以米计），并与$0.8\,\mathrm{\mu m}$的像素间距比较。
::: solution
第一暗环位于角度$1.22\lambda/D$处，透镜把它映射为半径$1.22\lambda f/D = 1.22\times550\times10^{-9}\times4\times10^{-3}/5\times10^{-3} = 5.4\times10^{-7}\,\mathrm m$。艾里斑直径约为$1.1\,\mathrm{\mu m}$，大于$0.8\,\mathrm{\mu m}$的像素：这样的传感器受衍射限制；而实际的f/1.8手机镜头的艾里半径为$1.2\,\mathrm{\mu m}$，所以最小的像素在真实分辨率上得益甚少。
:::
:::

::: exercise 用琼斯矩阵分析三个偏振器 {level=2 check="1/8"}
用琼斯矩阵证明，依次通过$0^\circ$、$45^\circ$和$90^\circ$的偏振器的透射光强是非偏振输入的$\tfrac18$。把非偏振光看作$x$偏振光与$y$偏振光的等量混合，它们的光强相加。给出该比例。
::: solution
角度为$\theta$的偏振器有$\mathbf P(\theta) = \mathbf R(\theta)\begin{pmatrix}1 & 0\\0 & 0\end{pmatrix}\mathbf R(-\theta) = \begin{pmatrix}\cos^2\theta & \cos\theta\sin\theta\\\cos\theta\sin\theta & \sin^2\theta\end{pmatrix}$。乘积$\mathbf P(90^\circ)\mathbf P(45^\circ)\mathbf P(0^\circ) = \begin{pmatrix}0 & 0\\0 & 1\end{pmatrix}\tfrac12\begin{pmatrix}1 & 1\\1 & 1\end{pmatrix}\begin{pmatrix}1 & 0\\0 & 0\end{pmatrix} = \tfrac12\begin{pmatrix}0 & 0\\1 & 0\end{pmatrix}$。对振幅为$\sqrt{1/2}$（光强$\tfrac12$）的$x$偏振输入，输出为$\tfrac12\sqrt{1/2}\,(0, 1)^{\T}$，光强为$\tfrac14\cdot\tfrac12 = \tfrac18$；对$y$偏振输入，输出为零。总和为$\tfrac18$。
:::
:::

::: exercise 法布里-珀罗谐振器的反射 {level=3}
(a) 证明[[#thm-fp]]中无损耗法布里-珀罗谐振器的反射光强为$F\sin^2(\delta/2)/[1 + F\sin^2(\delta/2)]$，从而$R_{FP} + T = 1$。(b) 对一块未镀膜的硅片（$n = 3.48$，$L = 500\,\mathrm{\mu m}$），光从空气垂直入射，求最大和最小透射率以及自由光谱范围。这就是硅制红外窗口要镀膜的原因。
::: hint
对(a)，把直接反射的波$r$与经第一面反射镜漏回的波组成的几何级数相加，内侧反射用$r' = -r$（斯托克斯关系），并用$tt' = 1 - R$。
:::
::: solution
(a) 反射振幅为$r + t t' r'e^{-j\delta}\sum_{m\ge0}(r'^2e^{-j\delta})^m$，其中$r' = -r$，$r$为实数，$tt' = 1 - r^2$。求和得$U_r/U_i = r - (1 - R)re^{-j\delta}/(1 - Re^{-j\delta}) = r(1 - e^{-j\delta})/(1 - Re^{-j\delta})$。其模的平方为$R\abs{1 - e^{-j\delta}}^2/\abs{1 - Re^{-j\delta}}^2 = 4R\sin^2(\delta/2)/[(1 - R)^2 + 4R\sin^2(\delta/2)] = F\sin^2(\delta/2)/[1 + F\sin^2(\delta/2)]$。加上[[#eq-airy]]中的$T$得$1$：没有能量损失。

(b) 每个表面有$R = [(3.48 - 1)/(3.48 + 1)]^2 = 0.306$（[[electromagnetics/reflection-refraction]]），所以$F = 4\times0.306/0.694^2 = 2.54$。$T_{\max} = 1$，$T_{\min} = 1/(1 + F) = 0.28$。$\nu_F = c/2nL = 3\times10^8/(2\times3.48\times5\times10^{-4}) = 86\,\mathrm{GHz}$。透过该窗口观察的光谱仪会看到透射率每隔$86\,\mathrm{GHz}$（在$1550\,\mathrm{nm}$处约$0.7\,\mathrm{nm}$）在$28\,\%$与$100\,\%$之间振荡——除非光源比这更宽，那时条纹平均为非相干值$(1 - R)/(1 + R) = 0.53$。
:::
:::

::: exercise 把光束聚焦进光纤 {level=3 check="pi*1e-3*5.2e-6/1.55e-6"}
一束$1550\,\mathrm{nm}$、束腰半径$W = 1\,\mathrm{mm}$的准直高斯光束，要用一个薄透镜聚焦进单模光纤，光纤模式的束腰半径为$5.2\,\mathrm{\mu m}$。求所需焦距（以米计）。然后估算光纤端面沿轴向可以偏离多远，聚焦光束的半径才增大$10\,\%$。
::: hint
焦距$f$远小于输入光束$z_R$的薄透镜把它聚焦成焦平面上的束腰$w_0 = \lambda f/\pi W$：透镜把光束的角谱转换为位置。
:::
::: solution
令$w_0 = \lambda f/(\pi W) = 5.2\,\mathrm{\mu m}$，得$f = \pi Ww_0/\lambda = \pi\times10^{-3}\times5.2\times10^{-6}/1.55\times10^{-6} = 1.05\times10^{-2}\,\mathrm m$，约$10.5\,\mathrm{mm}$。（输入光束的瑞利距离$\pi W^2/\lambda = 2\,\mathrm m$确实远大于$f$。）聚焦光束的$z_R = \pi w_0^2/\lambda = 54.8\,\mathrm{\mu m}$；当$1 + (z/z_R)^2 = 1.21$，即$z = 0.458z_R = 25\,\mathrm{\mu m}$时，$w(z) = 1.1w_0$。轴向容差为几十微米，而横向容差约一微米，这是光纤耦合中的常见情况。
:::
:::

::: exercise 设计光栅光谱仪 {level=3}
你要设计一台一级光栅光谱仪，它能分辨$780\,\mathrm{nm}$附近相距$0.05\,\mathrm{nm}$的谱线，在垂直入射下衍射光束与法线成约$30^\circ$。选择线密度、光栅的照明宽度，以及使相邻谱线在探测器阵列上相距$25\,\mathrm{\mu m}$的透镜焦距。
::: hint
对光栅方程求微分，得角色散$\dd\theta/\dd\lambda = m/(d\cos\theta)$。
:::
::: solution
由$\sin30^\circ = \lambda/d$得$d = 1.56\,\mathrm{\mu m}$，即每毫米$641$线；选择标准的$600\,\mathrm{lines/mm}$光栅，它给出$\sin\theta = 0.468$，$\theta = 27.9^\circ$。一级的分辨本领$\lambda/\Delta\lambda = 780/0.05 = 15\,600 = N$，所以至少要照明$15\,600\times1.667\,\mathrm{\mu m} = 26\,\mathrm{mm}$的光栅；取$30$–$40\,\mathrm{mm}$。角色散：$\dd\theta/\dd\lambda = 1/(d\cos\theta) = 1/(1.667\,\mathrm{\mu m}\times0.884) = 6.79\times10^5\,\mathrm{rad/m}$，所以$0.05\,\mathrm{nm}$对应$3.4\times10^{-5}\,\mathrm{rad}$。要把它展开到$25\,\mathrm{\mu m}$，焦距必须为$25\times10^{-6}/3.4\times10^{-5} = 0.74\,\mathrm m$。检验：$30\,\mathrm{mm}$光束经$0.74\,\mathrm m$聚焦的衍射极限光斑半径$\approx\lambda f/D = 19\,\mathrm{\mu m}$，与分辨相距$25\,\mathrm{\mu m}$的谱线相符。
:::
:::
