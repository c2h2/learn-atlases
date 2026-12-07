每年制造的晶体管比历史上任何其他人造物品都多——一块手机处理器就含有远超一百亿只——而它们基本上全是**金属-氧化物-半导体场效应晶体管**（MOSFET）。MOSFET之所以胜出，是因为它几乎是数字逻辑的完美开关：它的栅极不吸取直流电流；一只n沟道器件和一只p沟道器件可以配对，使逻辑门只在开关时才消耗功率（CMOS）；最重要的是，它可以缩小。四十年来，它的尺寸每缩小一次，都同时使它更快、更便宜、更省电。

MOSFET是一个MOS电容（[[semiconductor-devices/mos-capacitor]]），在栅的两侧各有一个重掺杂区，即**源**和**漏**。当栅电压超过阈值时，表面的反型层在二者之间形成一条导电的**沟道**；漏电压随即驱动电流流过它。本章用**缓变沟道近似**推导长沟道的电流-电压特性，加入**体效应**和**沟道长度调制**，考察决定每块芯片漏电的**阈值以下**导电，然后转向沟道变短时会发生什么：**速度饱和**、**短沟道效应**以及**按比例缩小**的物理与历史，一直讲到截至2026年已投入生产的FinFET和全环绕栅晶体管。MOSFET电路是[[electronics-1/mosfet-circuits]]和[[digital-ic]]的主题。

## 结构与工作原理

**n沟道MOSFET**（nMOS）制作在受主浓度为$N_A$的p型体（衬底或阱）中。长度为$L$（从源到漏）、宽度为$W$的栅位于单位面积电容为$C_{ox}$的氧化层之上。$\mathrm{n^+}$源和漏与体形成PN结，这些结保持零偏或反偏。我们以源为参考测量所有电压：栅源电压$V_{GS}$、漏源电压$V_{DS}$，以及源体电压$V_{SB} \ge 0$。**p沟道MOSFET**（pMOS）是其镜像，制作在n型阱中，所有电压和电流都相反；其空穴迁移率低二到三倍，所以必须更宽才能承载同样的电流。

当$V_{GS}$低于阈值电压$V_{th}$时，源和漏是两个背靠背的PN结，几乎没有电流：晶体管**关断**。当$V_{GS} > V_{th}$时，一层电子反型层把二者连接起来。$\mathrm{n^+}$源直接向其提供电子，所以与孤立的MOS电容不同，反型层在皮秒内形成。正的$V_{DS}$随后把电子从源拉向漏：晶体管**导通**，栅电压控制有多少电荷可以用来携带电流。

## 长沟道的电流-电压特性

### 缓变沟道近似

令$y$沿沟道从源（$y = 0$）延伸到漏（$y = L$），令$V(y)$为沟道相对于源的电势（严格地说，是电子准费米能级的电势），从$0$升到$V_{DS}$。位置$y$处的反型层是一个MOS电容，其"衬底"处于电势$V(y)$而不是$0$。如果沟道电势沿$y$的变化与由栅决定的竖直方向变化相比很缓慢——也就是说，如果沿沟道的电场远小于横跨氧化层的电场——沟道的每一薄片都可以当作一维MOS电容来处理。这就是**缓变沟道近似**，当$L$远大于氧化层厚度和耗尽层宽度时成立。

::: theorem 长沟道MOSFET电流（平方律） {#thm-square-law}
在缓变沟道近似下，取迁移率$\mu_n$为常数，并忽略耗尽电荷沿沟道的变化，n沟道MOSFET的漏极电流为

$$
I_D = \mu_nC_{ox}\frac{W}{L}\left[(V_{GS} - V_{th})V_{DS} - \frac{V_{DS}^2}{2}\right] \qquad (0 \le V_{DS} \le V_{GS} - V_{th}),
$$ {#eq-triode}

$$
I_D = \frac{\mu_nC_{ox}}{2}\frac{W}{L}(V_{GS} - V_{th})^2 \qquad (V_{DS} \ge V_{GS} - V_{th}),
$$ {#eq-saturation}

当$V_{GS} \le V_{th}$时$I_D = 0$。第一个区域是**三极管区**（或线性区）；第二个是**饱和区**，始于$V_{DS,\text{sat}} = V_{GS} - V_{th}$。
:::

::: proof
在位置$y$处，栅到沟道的电压为$V_{GS} - V(y)$，所以由[[semiconductor-devices/mos-capacitor#eq-qinv]]，单位面积的反型电荷为

$$
Q_{inv}(y) = -C_{ox}\left[V_{GS} - V(y) - V_{th}\right].
$$

电子在电场$-\mathrm dV/\mathrm dy$中沿$y$以速度$\mu_n\,\mathrm dV/\mathrm dy$向漏漂移；由于反型层很薄，穿过沟道一个截面的电流等于单位长度的电荷乘以速度。取流入漏极的$I_D$为正，

$$
I_D = -WQ_{inv}(y)\,\mu_n\frac{\mathrm dV}{\mathrm dy} = W\mu_nC_{ox}\left[V_{GS} - V_{th} - V(y)\right]\frac{\mathrm dV}{\mathrm dy}.
$$

在稳态下$I_D$在每个$y$处都相同（电流连续，且没有电流流入栅极），所以可以把两边从源积分到漏：

$$
I_DL = W\mu_nC_{ox}\int_0^{V_{DS}}\left[V_{GS} - V_{th} - V\right]\mathrm dV = W\mu_nC_{ox}\left[(V_{GS} - V_{th})V_{DS} - \tfrac12V_{DS}^2\right],
$$

这就是[[#eq-triode]]。该表达式在$V_{DS} = V_{GS} - V_{th}$处达到最大值，此时$Q_{inv}(L) = 0$：沟道在漏端被**夹断**。在这个模型中，进一步增大$V_{DS}$不会增大电流：额外的电压降在夹断点与漏之间一段短的耗尽区上，从沟道到达的电子被那里的强电场扫过，正如载流子被扫过双极晶体管的集电结一样。把$V_{DS} = V_{GS} - V_{th}$代入[[#eq-triode]]即得[[#eq-saturation]]。
:::

对小的$V_{DS}$，二次项可以忽略，沟道表现为一个由栅控制的电阻$R_{on} = 1/[\mu_nC_{ox}(W/L)(V_{GS} - V_{th})]$：这就是MOSFET用作模拟开关或功率开关的方式。在饱和区，电流只依赖于$V_{GS}$，器件是一个压控电流源：这就是它用作放大器的方式。量$V_{ov} = V_{GS} - V_{th}$是**过驱动**电压，$k_n' = \mu_nC_{ox}$是**工艺跨导参数**。

::: warning 沟道迁移率不是体迁移率
反型层中的电子在距氧化层界面一两纳米之内运动，除了受到声子散射和库仑散射外，还受到表面粗糙度和强竖直电场的散射。硅nMOS沟道中的**有效迁移率**通常为$200$–$500\,\mathrm{cm^2/(V\,s)}$，远低于[[semiconductor-devices/carrier-transport]]中的体迁移率$1360$，并且随栅电压（从而竖直电场）的增大而下降。在[[#thm-square-law]]中使用体迁移率会把电流高估三倍或更多。90 nm代引入的应变硅通过使能带弯曲来提高沟道迁移率。
:::

::: example 长沟道nMOS的电流 {#ex-square-law}
一只nMOS晶体管的$W = 10\,\mathrm{\mu m}$，$L = 1\,\mathrm{\mu m}$，$t_{ox} = 10\,\mathrm{nm}$，$\mu_n = 400\,\mathrm{cm^2/(V\,s)}$，$V_{th} = 0.5\,\mathrm V$。在$V_{GS} = 1.5\,\mathrm V$时，求(a)$V_{DS} = 0.1\,\mathrm V$时的电流和导通电阻，(b)$V_{DS,\text{sat}}$和饱和电流，(c)饱和区的跨导$g_m = \partial I_D/\partial V_{GS}$。
::: solution
$C_{ox} = 3.45\times10^{-7}\,\mathrm{F/cm^2}$，所以$\mu_nC_{ox}W/L = 400\times3.45\times10^{-7}\times10 = 1.38\times10^{-3}\,\mathrm{A/V^2}$，$V_{ov} = 1.0\,\mathrm V$。

(a) $I_D = 1.38\times10^{-3}[1.0\times0.1 - 0.005] = 1.31\times10^{-4}\,\mathrm A = 131\,\mathrm{\mu A}$。对小的$V_{DS}$，$R_{on} = 1/(1.38\times10^{-3}\times1.0) = 724\,\Omega$。

(b) $V_{DS,\text{sat}} = 1.0\,\mathrm V$，$I_{D,\text{sat}} = \tfrac12(1.38\times10^{-3})(1.0)^2 = 0.69\,\mathrm{mA}$。

(c) $g_m = \mu_nC_{ox}(W/L)V_{ov} = 1.38\,\mathrm{mS}$，等价地$2I_D/V_{ov} = 2(0.69)/1.0 = 1.38\,\mathrm{mS}$。同样电流下的双极晶体管有$g_m = I_C/V_T = 0.69/0.02585 = 26.7\,\mathrm{mS}$，是它的十九倍：除非MOSFET工作在阈值附近，它的平方律是比BJT的指数律弱得多的依赖关系。
:::
:::

::: widget plot
f: 1.381*if(x < 0.5, 0.5*x - x^2/2, 0.125)*(1 + l*x); 1.381*if(x < 1, x - x^2/2, 0.5)*(1 + l*x); 1.381*if(x < 1.5, 1.5*x - x^2/2, 1.125)*(1 + l*x); 1.381*x^2/2
x: 0, 3
y: 0, 2.2
sliders: l=0.05:0:0.2:0.005
labels: V_{GS} = 1.0\,\mathrm V; 1.5\,\mathrm V; 2.0\,\mathrm V; V_{DS} = V_{ov}
caption: 例题中晶体管（$\mu_nC_{ox}W/L = 1.38\,\mathrm{mA/V^2}$，$V_{th} = 0.5\,\mathrm V$）在三个栅电压下的输出特性，$I_D$（毫安）随$V_{DS}$（伏）的变化，沟道长度调制为$\lambda = l$（单位$\mathrm{V^{-1}}$）。穿过各拐点的抛物线$I_D = \tfrac12k(V_{DS})^2$把三极管区（左）与饱和区（右）分开。注意饱和电流随过驱动的平方上升：过驱动为$0.5$、$1$和$1.5\,\mathrm V$时分别为$0.17$、$0.69$和$1.55\,\mathrm{mA}$。令$l = 0$：得到饱和区完全平坦的理想平方律。
:::

### 体效应

如果源被抬高到体之上（$V_{SB} > 0$），沟道必须使一个相对于体的电势现在为$2\phi_F + V_{SB}$的表面反型，沟道下方的耗尽区更宽。栅必须支撑更多的耗尽电荷，所以阈值升高。

::: proposition 体效应 {#prop-body}
当源体电压为$V_{SB} \ge 0$时，

$$
V_{th} = V_{th0} + \gamma\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right), \qquad \gamma = \frac{\sqrt{2q\varepsilon_sN_A}}{C_{ox}},
$$ {#eq-body}

其中$V_{th0}$是由[[semiconductor-devices/mos-capacitor#thm-vth]]给出的$V_{SB} = 0$时的阈值，$\gamma$是**体效应系数**（单位$\mathrm{V^{1/2}}$）。
:::

::: proof
在阈值处，表面相对于体的电势为$2\phi_F + V_{SB}$，因为反型层与源相连，必须相对于源的电子准费米能级反型。于是耗尽电荷为$-\sqrt{2q\varepsilon_sN_A(2\phi_F + V_{SB})}$。以源为参考，所需的栅电压为$V_{FB} + 2\phi_F + \sqrt{2q\varepsilon_sN_A(2\phi_F + V_{SB})}/C_{ox}$（表面势中的$V_{SB}$因$V_G$是从源而不是从体量起而被抵消）。减去$V_{SB} = 0$时的值即得[[#eq-body]]。
:::

::: example 堆叠晶体管中的阈值移动 {#ex-body}
在与非门中，两管堆叠中上面那只nMOS晶体管在开关过程中源比接地的体高约$1\,\mathrm V$。对$N_A = 10^{17}\,\mathrm{cm^{-3}}$和$t_{ox} = 10\,\mathrm{nm}$，求$\gamma$以及$V_{SB} = 1$和$2\,\mathrm V$时的阈值增量。
::: solution
$\gamma = \sqrt{2(1.602\times10^{-19})(1.036\times10^{-12})(10^{17})}/3.45\times10^{-7} = 1.822\times10^{-7}/3.45\times10^{-7} = 0.528\,\mathrm{V^{1/2}}$，$2\phi_F = 0.833\,\mathrm V$。对$V_{SB} = 1\,\mathrm V$：$\Delta V_{th} = 0.528(\sqrt{1.833} - \sqrt{0.833}) = 0.528(1.354 - 0.913) = 0.233\,\mathrm V$。对$2\,\mathrm V$：$0.528(\sqrt{2.833} - 0.913) = 0.528(1.683 - 0.913) = 0.407\,\mathrm V$。增量随$V_{SB}$次线性增长。它使堆叠的门变慢，在模拟电路中使源极跟随器的增益小于一。较轻的体掺杂或较薄的氧化层可以减小$\gamma$；薄的绝缘体上硅薄膜上的晶体管几乎消除了它。
:::
:::

### 沟道长度调制

在饱和区，增大$V_{DS}$使夹断点向源移动：漏附近的耗尽区伸长$\Delta L$，有效沟道长度变为$L - \Delta L$。由于$I_D \propto 1/L$，电流随$V_{DS}$略有上升。这是厄利效应（[[semiconductor-devices/bipolar-transistors#prop-early]]）在MOSFET中的类比，经验上建模为

$$
I_D = \frac{\mu_nC_{ox}}{2}\frac{W}{L}(V_{GS} - V_{th})^2(1 + \lambda V_{DS}),
$$ {#eq-clm}

其中$\lambda$大致与$L$成反比。小信号输出电阻为$r_o \approx 1/(\lambda I_D)$；对[[#ex-square-law]]中$\lambda = 0.05\,\mathrm{V^{-1}}$的晶体管，$r_o = 1/(0.05\times0.69\times10^{-3}) = 29\,\mathrm{k\Omega}$。这里的本征增益$g_mr_o = 2/(\lambda V_{ov})$为$40$——远小于BJT的$V_A/V_T$，这就是模拟MOS设计依赖共源共栅结构和长沟道的原因。

::: quiz
一只处于饱和区的nMOS晶体管通过$200\,\mathrm{\mu A}$。增大其栅电压使过驱动加倍，$V_{DS}$足够大以保持饱和。在平方律模型中，新的电流是多少？
- [ ] $400\,\mathrm{\mu A}$
- [x] $800\,\mathrm{\mu A}$
- [ ] $283\,\mathrm{\mu A}$
- [ ] $200\,\mathrm{\mu A}$，因为电流已饱和
::: solution
在饱和区$I_D \propto V_{ov}^2$，所以$V_{ov}$加倍使电流乘以四：$800\,\mathrm{\mu A}$。"饱和"指的是电流（几乎）与$V_{DS}$无关，而不是与$V_{GS}$无关。
:::
:::

## 阈值以下

平方律预测$V_{GS} < V_{th}$时电流为零，但实际晶体管在阈值以下也导电，这种**亚阈值**电流就是每块CMOS芯片的关态漏电。在阈值以下，表面处于弱反型：表面的电子浓度$n_s \propto e^{\psi_s/V_T}$很小但不为零。沿沟道几乎没有电场，因为表面势由栅决定，在两端几乎相同；但$n_s$在源端比在漏端高（漏的反向偏置把准费米能级拉低了$V_{DS}$）。因此电流是**扩散**电流，就像双极晶体管的集电极电流一样，它以指数形式依赖于表面势。

栅并不能完美地控制$\psi_s$。变化$\mathrm dV_{GS}$在氧化层电容与耗尽层电容$C_d = \varepsilon_s/W_d$之间分配（电容分压器），所以$\mathrm d\psi_s/\mathrm dV_{GS} = C_{ox}/(C_{ox} + C_d) = 1/n$。

::: theorem 亚阈值电流 {#thm-subthreshold}
在长沟道MOSFET中，阈值以下，

$$
I_D = I_0\,e^{(V_{GS} - V_{th})/nV_T}\left(1 - e^{-V_{DS}/V_T}\right), \qquad n = 1 + \frac{C_d}{C_{ox}},
$$ {#eq-subthreshold}

其中$I_0$的量级为$\mu_nC_{ox}(W/L)V_T^2$（阈值处的电流）。**亚阈值摆幅**，即电流变化一个数量级所需的栅电压变化，为

$$
S = \left(\frac{\mathrm d\log_{10}I_D}{\mathrm dV_{GS}}\right)^{-1} = nV_T\ln10 = 59.5\,\mathrm{mV/decade}\times n \quad\text{在 } 300\,\mathrm K.
$$ {#eq-swing}
:::

推导概要：沿沟道的扩散电流为$qWD_n\,[n_s(0) - n_s(L)]\,x_{inv}/L$，其中$x_{inv}$是弱反型层的有效厚度；源处的表面浓度为$n_s(0) \propto e^{\psi_s/V_T}$，漏处为$n_s(L) = n_s(0)e^{-V_{DS}/V_T}$，而$\psi_s$随$V_{GS}$以$1/n$的速率变化。完整的推导（Taur与Ning，第3章）给出前置因子。因子$(1 - e^{-V_{DS}/V_T})$使得一旦$V_{DS}$超过几个$V_T$，电流就与$V_{DS}$无关。

极限$n = 1$，即室温下$S = 60\,\mathrm{mV/dec}$，只有在栅完美地控制表面时（$C_d \ll C_{ox}$）才能达到。它是**任何依靠越过势垒的热电子注入工作的晶体管的基本极限**，因为载流子分布的玻尔兹曼尾部在势垒高度每增加$V_T\ln10$时就下降十倍。这就是电源电压不能持续降低的原因：要以$I_{on}/I_{off} = 10^{5}$的比值从关断切换到导通，在阈值以下至少需要$5\times60 = 300\,\mathrm{mV}$的栅电压摆幅，再加上阈值以上的过驱动。

::: example 亚阈值摆幅与漏电 {#ex-subthreshold}
对[[semiconductor-devices/mos-capacitor#ex-vth-ideal]]中的MOS结构（$N_A = 10^{17}\,\mathrm{cm^{-3}}$，$t_{ox} = 10\,\mathrm{nm}$），用阈值处的耗尽层电容求$n$和$S$。若阈值设为$0.3\,\mathrm V$，$V_{GS} = 0$时的电流比$V_{GS} = V_{th}$时小多少倍？对$S = 70\,\mathrm{mV/dec}$的设计，若要求关态电流比阈值电流低六个数量级，需要多大的阈值？
::: solution
在阈值处$W_d = W_{d,\max} = 0.104\,\mathrm{\mu m}$，所以$C_d = \varepsilon_s/W_{d,\max} = 9.98\times10^{-8}\,\mathrm{F/cm^2}$，而

$$
n = 1 + \frac{9.98\times10^{-8}}{3.45\times10^{-7}} = 1.289, \qquad S = 1.289\times59.5 = 76.7\,\mathrm{mV/dec}.
$$

当$V_{th} = 0.3\,\mathrm V$时，在$V_{GS} = 0$处栅低于阈值$0.3\,\mathrm V$：$0.3/0.0767 = 3.9$个数量级，即为$1/8100$。对$S = 70\,\mathrm{mV/dec}$要求六个数量级，$V_{th} \ge 6\times0.070 = 0.42\,\mathrm V$。这些数字显示了低电压设计的困境：$0.7\,\mathrm V$电源加上$V_{th} = 0.42\,\mathrm V$，只留下$0.28\,\mathrm V$的过驱动。更薄的氧化层（更大的$C_{ox}$，更小的$n$），或者包围薄沟道、抑制$C_d$的栅，都能使$S$趋向$60\,\mathrm{mV/dec}$。
:::
:::

::: widget plot
f: log10(2*n*1.381e-3*0.02585^2*ln(1 + exp((x - h)/(2*n*0.02585)))^2); log10(1.381e-3/(2*n)*max(x - h, 0)^2)
x: 0, 1.5
y: -13, -2
sliders: n=1.3:1:2:0.01; h=0.5:0.2:0.8:0.01
labels: \text{平滑模型}; \text{平方律}
caption: 饱和区的转移特性$\log_{10}I_D$（安）随$V_{GS}$（伏）的变化，$\mu_nC_{ox}W/L = 1.38\,\mathrm{mA/V^2}$，阈值$V_{th} = h$，斜率因子$n$，采用插值式$I_D = 2n\mu_nC_{ox}(W/L)V_T^2\ln^2[1 + e^{(V_{GS} - V_{th})/2nV_T}]$，它在阈值以下是指数的，在阈值以上是二次的（计入了斜率因子）。在阈值以下曲线是斜率为$1/S$的直线；在$n = 1.3$时，每$77\,\mathrm{mV}$下降一个数量级。把$n$降向$1$（更好的栅控制）：$V_{GS} = 0$处的关态电流下降几个数量级。增大$h$：漏电更少，但在给定电源下导通电流也更小。
:::

## 短沟道

平方律假设沟道很长。随着$L$缩小，有两件事发生变化：沿沟道的电场强到足以使载流子速度饱和，而漏的电场深入沟道，足以与栅争夺对表面的控制。

### 速度饱和

在约$10^4\,\mathrm{V/cm}$以上的电场中，电子速度在$v_{\text{sat}} \approx 10^{7}\,\mathrm{cm/s}$附近饱和（[[semiconductor-devices/carrier-transport]]）。在只有$30\,\mathrm{nm}$长的沟道中，$1\,\mathrm V$对应于$3\times10^{5}\,\mathrm{V/cm}$的平均电场，速度饱和占主导。在[[#thm-square-law]]的推导中使用速度定律$v = \mu\mathcal E/(1 + \mathcal E/\mathcal E_{\text{sat}})$（选取$\mathcal E_{\text{sat}} = 2v_{\text{sat}}/\mu$，使模型在正确的速度处饱和），就得到**速度饱和下的饱和电流**

$$
I_{D,\text{sat}} = WC_{ox}v_{\text{sat}}\frac{(V_{GS} - V_{th})^2}{(V_{GS} - V_{th}) + \mathcal E_{\text{sat}}L}.
$$ {#eq-vsat}

当$\mathcal E_{\text{sat}}L \gg V_{ov}$（长沟道）时，它化为平方律；当$\mathcal E_{\text{sat}}L \ll V_{ov}$（极短沟道）时，它变为

$$
I_{D,\text{sat}} \to WC_{ox}v_{\text{sat}}(V_{GS} - V_{th}),
$$ {#eq-vsat-limit}

即源处单位面积为$C_{ox}V_{ov}$的反型电荷以饱和速度运动。此时电流与过驱动成**线性**关系，并与$L$无关：缩短沟道不再增大电流。跨导饱和于$WC_{ox}v_{\text{sat}}$。

::: example 短沟道nMOS的导通电流 {#ex-vsat}
一只短沟道nMOS的$L = 30\,\mathrm{nm}$，等效氧化层厚度为$1\,\mathrm{nm}$（$C_{ox} = 3.45\times10^{-6}\,\mathrm{F/cm^2}$），有效迁移率为$250\,\mathrm{cm^2/(V\,s)}$，$v_{\text{sat}} = 10^{7}\,\mathrm{cm/s}$。求过驱动为$0.5\,\mathrm V$时每微米宽度的饱和电流，并与平方律和速度饱和极限比较。
::: solution
$\mathcal E_{\text{sat}} = 2v_{\text{sat}}/\mu = 2\times10^{7}/250 = 8\times10^{4}\,\mathrm{V/cm}$，所以$\mathcal E_{\text{sat}}L = 8\times10^{4}\times30\times10^{-7} = 0.24\,\mathrm V$。取$W = 1\,\mathrm{\mu m} = 10^{-4}\,\mathrm{cm}$，由[[#eq-vsat]]，

$$
I_{D,\text{sat}} = (10^{-4})(3.45\times10^{-6})(10^{7})\frac{0.25}{0.5 + 0.24}\,\mathrm A = 3.45\times10^{-3}\times0.338 = 1.17\,\mathrm{mA}.
$$

平方律会给出$\tfrac12(250)(3.45\times10^{-6})(10^{-4}/3\times10^{-6})(0.25) = 3.6\,\mathrm{mA}$，高了三倍；极限[[#eq-vsat-limit]]为$3.45\times10^{-3}\times0.5 = 1.73\,\mathrm{mA}$。这类晶体管的实际数值接近$1\,\mathrm{mA/\mu m}$，由于源漏串联电阻而更低——又由于**速度过冲**而有所提高，因为穿过极短沟道的电子来不及达到稳态饱和速度，会短暂地运动得更快。
:::
:::

::: widget plot
f: 1e3*1e-4*3.453e-6*1e7*x^2/(x + 8e4*L*1e-7); 1e3*250*3.453e-6*1e-4/(L*1e-7)*x^2/2; 1e3*1e-4*3.453e-6*1e7*x
x: 0, 1
y: 0, 3
sliders: L=30:10:500:5
labels: \text{速度饱和}; \text{平方律}; WC_{ox}v_{sat}V_{ov}
caption: 例题中沟道长度为$L$（滑块，nm）的晶体管每微米宽度的饱和电流（mA/µm）随过驱动$V_{ov}$（伏）的变化：速度饱和模型[[#eq-vsat]]、长沟道平方律以及短沟道极限。在$L = 500\,\mathrm{nm}$时，平方律在低过驱动下仍是相当好的描述。把沟道缩短到$30\,\mathrm{nm}$：平方律严重高估，真实电流趋近直线——与$V_{ov}$成线性，并且不再随$L$缩短而改善。
:::

### 短沟道效应

在长晶体管中，只有栅控制着电子在沟道源端必须越过的势垒。在短晶体管中，源结和漏结的耗尽区延伸到栅下相当大的一部分，漏的电场一直渗透到源端。由此产生若干**短沟道效应**。

- **阈值滚降。**栅下的部分耗尽电荷由源结和漏结而不是由栅来支撑，所以所需的栅电压更少：$V_{th}$随$L$减小而降低。
- **漏致势垒降低（DIBL）。**漏电压降低了源端势垒，所以$V_{th}$随$V_{DS}$升高而降低。它以$\mathrm{mV/V}$为单位给出；设计良好的短器件的DIBL低于约$50$–$100\,\mathrm{mV/V}$。在亚阈值区，DIBL使全$V_{DS}$下的关态电流乘以$10^{\text{DIBL}\times V_{DS}/S}$。
- **穿通。**在极端情况下，源和漏的耗尽区在表面以下合并，电流在体的深处流动，脱离栅的控制。
- **亚阈值摆幅变差**，因为漏电容和体电容与栅电容相互竞争。
- **热载流子退化。**在漏附近强电场中被加速的电子获得足够的能量，被注入氧化层或产生界面陷阱，使阈值在晶体管寿命期内漂移；20世纪80年代引入了**轻掺杂漏**扩展区来降低峰值电场。

这些效应的严重程度取决于沟道长度与**自然长度**（或特征长度）$\lambda$的比较，$\lambda$是栅的控制向漏的控制衰减的距离。对平面晶体管，$\lambda \approx \sqrt{(\varepsilon_s/\varepsilon_{ox})t_{ox}W_d}$（相差一个量级为一的因子）；对薄体晶体管，$W_d$换成硅的厚度；对包围沟道的栅，$\lambda$还要更小。当$L$超过$\lambda$约五到十倍时，短沟道效应是可以容忍的。薄氧化层、浅结、重沟道掺杂以及——自2011年以来——三维栅，都是使$\lambda$保持很小的方法。

## 按比例缩小

1974年，IBM的登纳德（Robert Dennard）及其同事说明了如何在保持MOSFET行为的同时缩小它：把所有尺寸（$L$、$W$、$t_{ox}$、结深）**以及**所有电压都缩小同一因子$\kappa > 1$，并把掺杂提高$\kappa$倍。这样器件中的每个电场都保持不变，耗尽区的形状也保持不变。

::: proposition 恒定电场（登纳德）按比例缩小 {#prop-dennard}
把尺寸和电压按$1/\kappa$缩小、掺杂按$\kappa$增大，对长沟道器件和速度饱和器件同样给出

| 物理量 | 标度 |
|---|---|
| 尺寸$L, W, t_{ox}$；电压$V_{DD}, V_{th}$ | $1/\kappa$ |
| 掺杂$N_A$，$C_{ox}$ | $\kappa$ |
| 电流$I_D$，电容$C = C_{ox}WL$ | $1/\kappa$ |
| 门延迟$CV/I$ | $1/\kappa$ |
| 每个晶体管的功率$VI$ | $1/\kappa^2$ |
| 晶体管密度 | $\kappa^2$ |
| 功率密度 | $1$ |
| 开关能量$CV^2$ | $1/\kappa^3$ |
:::

::: proof
$C_{ox} = \varepsilon_{ox}/t_{ox}$按$\kappa$标度。在平方律中，$I_D \propto \mu C_{ox}(W/L)V^2 \propto \kappa\cdot1\cdot\kappa^{-2} = \kappa^{-1}$；在速度饱和下，$I_D \propto WC_{ox}v_{\text{sat}}V \propto \kappa^{-1}\kappa\kappa^{-1} = \kappa^{-1}$，也一样。栅电容$C_{ox}WL \propto \kappa\kappa^{-2} = \kappa^{-1}$。延迟$CV/I \propto \kappa^{-1}\kappa^{-1}/\kappa^{-1} = \kappa^{-1}$。功率$VI \propto \kappa^{-2}$，又由于每个晶体管的面积按$\kappa^{-2}$标度，单位面积的功率不变。耗尽层宽度$\sqrt{\varepsilon V/(qN)} \propto \sqrt{\kappa^{-1}/\kappa} = \kappa^{-1}$与其他尺寸一样标度，所以器件几何是一个忠实的缩微版本。
:::

每一代取$\kappa = \sqrt2 \approx 1.4$，每一代使密度加倍，使电路快约$30\,\%$，使每次开关事件的能量减少约$65\,\%$，而功率密度不变。这就是**摩尔定律**——每块芯片上的晶体管数大约每两年翻一番——背后的引擎。

登纳德缩放在21世纪头十年中期终结，其原因就内含于[[#thm-subthreshold]]之中：阈值电压不能无限缩小，因为亚阈值摆幅不能缩小（它由$kT/q$固定），而把$V_{th}$降低$60$–$80\,\mathrm{mV}$就使漏电乘以十。因此电源电压停滞在$0.7$–$1\,\mathrm V$左右，功率密度上升，时钟频率在$3$–$4\,\mathrm{GHz}$左右停止增长。栅氧化层隧穿使SiO$_2$的减薄止步于约$1.2\,\mathrm{nm}$，这一问题由高k金属栅解决（[[semiconductor-devices/mos-capacitor]]）。此后的改进来自新材料和新结构，而不是均匀的缩小：

- **应变硅**（2003年，90 nm代）：来自SiGe源/漏区或氮化物层的应力提高了沟道迁移率。
- **高k金属栅**（2007年，45 nm）。
- **FinFET**（英特尔22 nm，2011年；其他厂商16/14 nm，2014–2015年）：沟道是一个薄的竖直硅鳍，栅从三面包住它。薄鳍缩短了自然长度，使亚阈值摆幅恢复到约$65$–$70\,\mathrm{mV/dec}$，并允许轻掺杂沟道。
- **全环绕栅（GAA）纳米片**（三星3 nm，2022年；台积电N2和英特尔18A，2025年末进入量产）：沟道是一叠薄的水平片，每一片都被栅完全包围，给出更好的静电控制，宽度可通过片宽调节。

截至2026年，领先工艺的"节点名称"（3 nm、2 nm、18A）已不对应任何物理尺寸：栅长约为$12$–$20\,\mathrm{nm}$，接触栅间距约为$45$–$50\,\mathrm{nm}$。密度仍在增加，靠的是更紧的间距、每个器件更少的鳍以及设计-工艺协同优化；把n型和p型晶体管上下堆叠（**互补场效应晶体管**，CFET）以及从晶片背面供电，是正在开发的下一步。

::: application MOSFET作为功率开关
在尺寸的另一极端，功率MOSFET在电机驱动、充电器和变换器中以几百伏电压开关几十安培的电流。它们是纵向器件：电流从顶部的源经过一段短沟道，然后向下穿过轻掺杂的**漂移区**到达芯片背面的漏，这样阻断电压由漂移区承担（如[[semiconductor-devices/pn-junction]]中设计的$100\,\mathrm V$结），而沟道保持很短。它们的关键品质因数是比导通电阻$R_{on}A$，对硅它大致按$BV^{2.5}$增长，因为更高的击穿电压需要更厚、掺杂更轻的漂移层。临界电场高十倍的宽带隙材料打破了这一折中：SiC MOSFET主导着$650$–$1200\,\mathrm V$的电动汽车逆变器，GaN高电子迁移率晶体管用于紧凑型充电器和数据中心电源。这些在[[power-electronics]]中讨论。
:::

::: example 为放大器确定晶体管尺寸 {#ex-design}
在[[#ex-square-law]]的长沟道工艺（$\mu_nC_{ox} = 138\,\mathrm{\mu A/V^2}$）中，一个放大级必须在$100\,\mathrm{\mu A}$的漏极电流下提供$g_m = 1\,\mathrm{mS}$。求所需的过驱动和$W/L$。若$L = 1\,\mathrm{\mu m}$，$\lambda = 0.05\,\mathrm{V^{-1}}$，本征增益是多少？
::: solution
在饱和区$g_m = 2I_D/V_{ov}$，所以$V_{ov} = 2I_D/g_m = 2(100\times10^{-6})/10^{-3} = 0.2\,\mathrm V$。由[[#eq-saturation]]，

$$
\frac{W}{L} = \frac{2I_D}{\mu_nC_{ox}V_{ov}^2} = \frac{2(100\times10^{-6})}{(138\times10^{-6})(0.04)} = 36.2,
$$

所以对$L = 1\,\mathrm{\mu m}$，$W = 36\,\mathrm{\mu m}$。本征增益为$g_mr_o = g_m/(\lambda I_D) = 10^{-3}/(0.05\times10^{-4}) = 200$。低过驱动给出高的$g_m/I_D$（这里为$10\,\mathrm{V^{-1}}$，而BJT为$38.7\,\mathrm{V^{-1}}$），但在$0.2\,\mathrm V$时晶体管已接近亚阈值工作的边界，平方律在那里变得不准确（当$n = 1.3$时，指数律把$g_m/I_D$限制在$1/(nV_T) \approx 30\,\mathrm{V^{-1}}$）；因此模拟设计者用仿真得到的$g_m/I_D$图表而不是仅凭平方律来确定晶体管尺寸。
:::
:::

::: history
利林费尔德（Julius Lilienfeld）于1926年为场效应原理申请了专利，但能工作的器件必须等到洁净的硅-氧化物界面出现。阿塔拉（Mohamed Atalla）与姜大元（Dawon Kahng）于1959年在贝尔实验室制成第一只硅MOSFET，并于1960年发表。仙童公司的万拉斯（Frank Wanlass）于1963年发明了CMOS（与萨支唐（C. T. Sah）合作），RCA在20世纪60年代后期生产出第一批CMOS集成电路。摩尔（Gordon Moore）在1965年观察到每块芯片上的元件数每年翻一番，并于1975年把速率修订为每两年一番。登纳德（Robert Dennard）于1967年发明了单晶体管DRAM单元，并于1974年与根斯伦（Fritz Gaensslen）、余华年（Hwa-Nien Yu）、赖德奥特（Leo Rideout）、巴索斯（Ernest Bassous）和勒布朗（Andre LeBlanc）一起发表了恒定电场按比例缩小规则。FinFET由胡正明（Chenming Hu）、刘金智（Tsu-Jae King Liu）和博科尔（Jeffrey Bokor）于20世纪90年代后期在伯克利开发，2011年在英特尔22 nm代投入生产；全环绕栅纳米片晶体管于2022–2025年进入量产。
:::

## 后续内容

长沟道方程及其小信号形式（$g_m$、$r_o$、栅电容和结电容）是[[electronics-1/mosfet-circuits]]、[[electronics-1/small-signal-amplifiers]]、[[electronics-1/current-mirrors]]和[[electronics-1/differential-amplifiers]]的基础。在数字设计中，本章的导通电流、栅电容和亚阈值漏电决定了CMOS反相器（[[digital-ic/cmos-inverter]]）以及所有静态逻辑（[[digital-ic/static-cmos-logic]]）的延迟和功耗，漏电和缩放极限会在[[digital-ic/power-dissipation]]中再次出现。制造——注入、氧化、高k淀积以及FinFET和纳米片工艺流程——是[[digital-ic/cmos-fabrication]]的主题。功率MOSFET和宽带隙器件在[[power-electronics]]中展开。

::: summary
- MOSFET的电流是沿沟道运动的反型电荷$-C_{ox}(V_{GS} - V_{th} - V(y))$；缓变沟道近似在三极管区给出$I_D = \mu_nC_{ox}(W/L)[(V_{GS} - V_{th})V_{DS} - V_{DS}^2/2]$，在$V_{DS} = V_{GS} - V_{th}$处夹断之后的饱和区给出$\tfrac12\mu_nC_{ox}(W/L)(V_{GS} - V_{th})^2$。
- 有效沟道迁移率远低于体迁移率，并随竖直电场下降。
- 源体电压使阈值升高$\gamma(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F})$，$\gamma = \sqrt{2q\varepsilon_sN_A}/C_{ox}$；沟道长度调制给出$r_o \approx 1/(\lambda I_D)$。
- 在阈值以下，电流是扩散电流，按$e^{(V_{GS} - V_{th})/nV_T}$变化；室温下亚阈值摆幅$S = nV_T\ln10 \ge 60\,\mathrm{mV/decade}$，它决定了给定漏电下的最小阈值。
- 在短沟道中，速度饱和使$I_{D,\text{sat}} \to WC_{ox}v_{\text{sat}}(V_{GS} - V_{th})$，与过驱动成线性关系且与$L$无关。
- 当$L$不远大于由氧化层厚度和耗尽层或体厚度决定的自然长度时，就会出现短沟道效应——阈值滚降、DIBL、穿通、摆幅变差。
- 登纳德缩放在保持电场不变的同时提高了速度、密度和能效；它因$V_{th}$和摆幅不能缩放而终结；FinFET和全环绕栅纳米片恢复了栅的控制。
:::

## 习题

::: exercise 饱和电流 {level=1 check="0.5*200e-4*(3.9*8.854e-12/5e-9)*20*0.4^2"}
一只nMOS晶体管的$\mu_n = 200\,\mathrm{cm^2/(V\,s)}$，$t_{ox} = 5\,\mathrm{nm}$，$W/L = 20$，$V_{th} = 0.4\,\mathrm V$。在平方律模型中，求$V_{GS} = 0.8\,\mathrm V$时的饱和电流，以安为单位。
::: solution
$C_{ox} = 6.91\times10^{-7}\,\mathrm{F/cm^2}$，$\mu_nC_{ox} = 1.38\times10^{-4}\,\mathrm{A/V^2}$，所以$I_D = \tfrac12(1.38\times10^{-4})(20)(0.4)^2 = 2.21\times10^{-4}\,\mathrm A = 221\,\mathrm{\mu A}$。
:::
:::

::: exercise 导通电阻 {level=1 check="1/(400e-4*3.453e-3*50*1.0)"}
一只用作开关的晶体管的$\mu_nC_{ox} = 138\,\mathrm{\mu A/V^2}$（$\mu_n = 400\,\mathrm{cm^2/(V\,s)}$，$t_{ox} = 10\,\mathrm{nm}$），$W/L = 50$，$V_{GS} - V_{th} = 1.0\,\mathrm V$。求其小$V_{DS}$下的导通电阻，以欧姆为单位。
::: solution
$R_{on} = 1/[\mu_nC_{ox}(W/L)V_{ov}] = 1/(1.38\times10^{-4}\times50\times1.0) = 145\,\Omega$。
:::
:::

::: exercise 亚阈值摆幅 {level=1 check="(1+0.25)*0.02585*log(10)"}
一只晶体管在阈值以下的$C_d/C_{ox} = 0.25$。求其在$300\,\mathrm K$下的亚阈值摆幅（以伏每数量级为单位），以及假设比值不变时在$77\,\mathrm K$（液氮温度）下的摆幅。
::: solution
$S = 1.25\times0.02585\times2.3026 = 0.0744\,\mathrm{V/dec} = 74\,\mathrm{mV/dec}$。在$77\,\mathrm K$，$V_T = 6.64\,\mathrm{mV}$，$S = 1.25\times6.64\times2.3026 = 19\,\mathrm{mV/dec}$。冷却使开关更陡，这是低温CMOS用于量子计算机控制电子学的吸引力之一。
:::
:::

::: exercise 体效应 {level=2 check="0.4*(sqrt(0.8+1.2)-sqrt(0.8))"}
某工艺的$\gamma = 0.4\,\mathrm{V^{1/2}}$，$2\phi_F = 0.8\,\mathrm V$。求$V_{SB} = 1.2\,\mathrm V$时的阈值增量，以伏为单位。
::: solution
$\Delta V_{th} = 0.4(\sqrt{2.0} - \sqrt{0.8}) = 0.4(1.414 - 0.894) = 0.208\,\mathrm V$。
:::
:::

::: exercise 三极管区还是饱和区？ {level=2}
对[[#ex-square-law]]中的晶体管，$V_{GS} = 1.2\,\mathrm V$，忽略沟道长度调制，求$V_{DS} = 0.3\,\mathrm V$和$V_{DS} = 1.0\,\mathrm V$时的$I_D$。
::: solution
$V_{ov} = 0.7\,\mathrm V$。在$V_{DS} = 0.3\,\mathrm V < V_{ov}$时器件处于三极管区：$I_D = 1.38\times10^{-3}[0.7\times0.3 - 0.045] = 1.38\times10^{-3}\times0.165 = 228\,\mathrm{\mu A}$。在$V_{DS} = 1.0\,\mathrm V > V_{ov}$时处于饱和区：$I_D = \tfrac12(1.38\times10^{-3})(0.49) = 338\,\mathrm{\mu A}$。
:::
:::

::: exercise 十亿只晶体管的漏电 {level=2 check="1e9*1e-7*10^(-0.35/0.075)*0.7"}
一块芯片含有$10^{9}$只处于关断状态的晶体管，每只宽$0.1\,\mathrm{\mu m}$，阈值处的电流为$1\,\mathrm{\mu A/\mu m}$（所以每只$10^{-7}\,\mathrm A$），$V_{th} = 0.35\,\mathrm V$，$S = 75\,\mathrm{mV/dec}$。估计$V_{DD} = 0.7\,\mathrm V$时的静态漏电功率，以瓦为单位。若$V_{th}$降到$0.25\,\mathrm V$，它是多少？
::: solution
每只关断的晶体管漏电$10^{-7}\times10^{-0.35/0.075} = 10^{-7}\times10^{-4.67} = 2.15\times10^{-12}\,\mathrm A$。总漏电为$2.15\times10^{-3}\,\mathrm A$，功率为$0.7\times2.15\times10^{-3} = 1.5\,\mathrm{mW}$。当$V_{th} = 0.25\,\mathrm V$时，漏电增大$10^{0.1/0.075} = 21.5$倍，达到$32\,\mathrm{mW}$。（实际芯片还通过栅、结和DIBL漏电，而且晶体管会发热，所以实际数值更高；漏电占移动处理器功耗的很大一部分。）
:::
:::

::: exercise 速度饱和下的跨导 {level=2}
由[[#eq-vsat]]证明饱和跨导为$g_m = WC_{ox}v_{\text{sat}}\frac{V_{ov}(V_{ov} + 2\mathcal E_{\text{sat}}L)}{(V_{ov} + \mathcal E_{\text{sat}}L)^2}$，并证明对极短沟道它趋近$WC_{ox}v_{\text{sat}}$。对[[#ex-vsat]]中的晶体管求每微米宽度的值。
::: solution
记$a = \mathcal E_{\text{sat}}L$，对$V_{ov}^2/(V_{ov} + a)$求导：$[2V_{ov}(V_{ov} + a) - V_{ov}^2]/(V_{ov} + a)^2 = V_{ov}(V_{ov} + 2a)/(V_{ov} + a)^2$。当$a \to 0$时它趋于$1$，给出$g_m \to WC_{ox}v_{\text{sat}}$。数值上，每微米$WC_{ox}v_{\text{sat}} = 3.45\,\mathrm{mS}$，因子为$0.5(0.98)/(0.74)^2 = 0.895$，所以$g_m = 3.09\,\mathrm{mS/\mu m}$。
:::
:::

::: exercise 夹断与沟道电势 {level=3}
对处于三极管区的长沟道晶体管，证明沟道电势满足$V(y) = V_{ov} - \sqrt{V_{ov}^2 - (y/L)(2V_{ov}V_{DS} - V_{DS}^2)}$，并证明在饱和开始时（$V_{DS} = V_{ov}$），横向电场$\mathrm dV/\mathrm dy$在漏处变为无穷大。这说明了缓变沟道近似在夹断附近的有效性如何？
::: hint
把电流方程从$0$积分到$y$而不是从$0$到$L$，并利用已知的$I_D$。
:::
::: solution
把$I_D\,\mathrm dy = W\mu_nC_{ox}(V_{ov} - V)\,\mathrm dV$从源积分到$y$，得$I_Dy = W\mu_nC_{ox}(V_{ov}V - V^2/2)$。除以整个沟道上的同一关系，$y/L = (2V_{ov}V - V^2)/(2V_{ov}V_{DS} - V_{DS}^2)$，这是关于$V$的二次方程，其满足$V \le V_{ov}$的根就是所述表达式。求导得$\mathrm dV/\mathrm dy = I_D/[W\mu_nC_{ox}(V_{ov} - V)]$，它在$V \to V_{ov}$处发散，即当$V_{DS} = V_{ov}$时在漏处发散。反型电荷在那里消失，所以有限的电流需要无穷大的速度。实际上横向电场变得与竖直电场相当，缓变沟道近似失效，载流子以$v_{\text{sat}}$穿过一段短的高场区，电流由一个小而有限的电荷携带——正是这一区域长度的变化造成了沟道长度调制。
:::
:::

::: exercise 一步恒定电场缩放 {level=3}
一只$L = 1\,\mathrm{\mu m}$、$t_{ox} = 20\,\mathrm{nm}$、$N_A = 2\times10^{16}\,\mathrm{cm^{-3}}$、$V_{DD} = 5\,\mathrm V$、$V_{th} = 0.8\,\mathrm V$的晶体管按$\kappa = 5$缩放。(a) 给出新的$L$、$t_{ox}$、$N_A$、$V_{DD}$和$V_{th}$。(b) 门延迟、每个晶体管的功率和每次开关事件的能量各变化多少倍？(c) 两种器件都取$S = 80\,\mathrm{mV/dec}$，利用[[#eq-swing]]定量地解释为什么新的阈值电压在实际中不能使用，否则漏电会大大增加。
::: solution
(a) $L = 0.2\,\mathrm{\mu m}$，$t_{ox} = 4\,\mathrm{nm}$，$N_A = 10^{17}\,\mathrm{cm^{-3}}$，$V_{DD} = 1\,\mathrm V$，$V_{th} = 0.16\,\mathrm V$。

(b) 延迟$\times1/5$；每个晶体管的功率$\times1/25$；开关能量$CV^2$ $\times1/125$；功率密度不变。

(c) 原器件的阈值比$V_{GS} = 0$高$0.8\,\mathrm V$，即有$0.8/0.08 = 10$个数量级的亚阈值抑制。缩放后的器件只有$0.16/0.08 = 2$个数量级：其关态电流相对于阈值电流大了$10^{8}$倍。由于摆幅由$kT/q$固定、不能按$\kappa$缩放，实际中阈值停留在$0.2$–$0.4\,\mathrm V$附近，所以电源电压也不能按比例下降；这正是正文所描述的登纳德缩放的失效。（其他参数，如内建电势，也不能缩放，因为它们由$E_g$和$kT$决定。）
:::
:::
