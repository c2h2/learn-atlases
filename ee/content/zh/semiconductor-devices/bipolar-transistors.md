晶体管最初是作为双极器件发明的。1947年12月的点接触晶体管，以及几周后肖克利构想的结型晶体管，都是通过把少数载流子注入越过一个结、再在另一个结处收集它们来工作的；在此后的二十五年里，几乎每一台放大器、收音机和计算机都由双极结型晶体管（BJT）构成。此后MOSFET接管了数字逻辑，但凡是需要高跨导、低噪声、精确匹配或中等电压下高速度的地方，BJT仍然是首选器件：射频前端、高速光链路驱动器、精密模拟电路和电压基准，以及——以硅锗异质结形式——汽车和基站中的毫米波雷达与通信芯片。

BJT是两个背靠背、共用一个极薄中间区域的PN结。它的工作原理就是把[[semiconductor-devices/pn-junction]]中的PN结理论应用两次，只有一个关键的改变：中间区域，即**基区**，远薄于一个扩散长度，所以从一个结注入其中的载流子在来得及复合之前就扩散穿过并被另一个结收集。一个小的基极电流控制一个大的集电极电流，这就是放大。本章由基区中的少数载流子分布推导端电流，找出决定电流增益的因素，建立描述所有工作区的**埃伯斯-莫尔模型**，并考察限制实际晶体管的效应——基区宽度调制（**厄利效应**）、大注入和渡越时间。电路应用见[[electronics-1/bjt-circuits]]。

## 结构与工作模式

**npn**晶体管有一个重掺杂的n型**发射区**（$\mathrm{n^+}$，通常为$10^{19}$–$10^{20}\,\mathrm{cm^{-3}}$），一个薄的p型**基区**（$10^{17}$–$10^{18}\,\mathrm{cm^{-3}}$，中性宽度$W_B$为$0.02$–$0.3\,\mathrm{\mu m}$），以及一个掺杂较轻的n型**集电区**（$10^{16}$–$10^{17}\,\mathrm{cm^{-3}}$），集电区位于把电流引到集电极接触的重掺杂埋层之上。**pnp**晶体管的所有掺杂都相反；下面的一切对它都成立，只需交换电子与空穴，并把所有电压和电流的符号反过来。我们讨论npn，它更快，因为其基区中的少数载流子是迁移率更高的电子。

我们使用端电压$V_{BE}$和$V_{BC}$，规定三个端电流都以**流入**器件为正，但按惯例，对npn把发射极电流$I_E$写成流出：$I_E = I_C + I_B$。

| 模式 | 发射结 | 集电结 | 用途 |
|---|---|---|---|
| 正向放大 | 正偏（$V_{BE} > 0$） | 反偏（$V_{BC} < 0$） | 放大 |
| 饱和 | 正偏 | 正偏 | 闭合的开关 |
| 截止 | 反偏 | 反偏 | 断开的开关 |
| 反向放大 | 反偏 | 正偏 | 很少使用（增益差） |

## 正向放大的晶体管

使发射结正向偏置、集电结反向偏置。来自发射区的电子被注入基区，在那里它们是少数载流子。结定律（[[semiconductor-devices/pn-junction#thm-law-junction]]）确定了它们在中性基区两个边缘处的浓度：

$$
n_p(0) = n_{p0}\,e^{V_{BE}/V_T}, \qquad n_p(W_B) = n_{p0}\,e^{V_{BC}/V_T} \approx 0,
$$

其中$n_{p0} = n_i^2/N_B$，$x$从中性基区的发射区一侧边缘量起。由于$W_B \ll L_B$（基区中的电子扩散长度），几乎没有电子在穿越途中复合，少数载流子扩散方程的解是一条直线——即[[semiconductor-devices/carrier-transport]]中遇到的短基区极限：

$$
\Delta n(x) \approx n_{p0}\left(e^{V_{BE}/V_T} - 1\right)\left(1 - \frac{x}{W_B}\right).
$$ {#eq-base-profile}

电子沿这个梯度扩散到集电结，反向偏置结的电场把它们扫入集电区。与此同时还有两个较小的电流流动：空穴从基区回注到发射区（毕竟发射结是一个正向偏置的二极管），以及少数电子在基区中与空穴复合。二者都由基极接触提供，构成基极电流。

::: theorem 正向放大模式下的端电流 {#thm-active-currents}
对各区均匀掺杂、发射区面积为$A$、中性基区宽度$W_B \ll L_B$、中性发射区宽度$W_E \ll L_E$（二者都是"短"的）的npn晶体管，在小注入和正向放大模式下，

$$
I_C = I_S\,e^{V_{BE}/V_T}, \qquad I_S = \frac{qAn_i^2D_B}{N_BW_B},
$$ {#eq-ic}

$$
I_B = \underbrace{\frac{qAn_i^2D_E}{N_EW_E}e^{V_{BE}/V_T}}_{\text{注入发射区的空穴}} + \underbrace{\frac{qAn_i^2W_B}{2N_B\tau_B}e^{V_{BE}/V_T}}_{\text{基区中的复合}},
$$ {#eq-ib}

其中$D_B$和$\tau_B$是基区中电子的扩散系数和寿命，$D_E$是发射区中空穴的扩散系数。（由于在放大区$e^{V_{BE}/V_T}$极大，略去了$-1$项。）
:::

::: proof
集电极电流是基区集电区一侧边缘处的电子扩散电流，其大小为$-qAD_B\,\mathrm d\Delta n/\mathrm dx$；由直线分布[[#eq-base-profile]]，斜率为$-n_{p0}e^{V_{BE}/V_T}/W_B$，所以$I_C = qAD_Bn_{p0}e^{V_{BE}/V_T}/W_B$，代入$n_{p0} = n_i^2/N_B$即为[[#eq-ic]]。注入到在距离$W_E$处终止于欧姆接触的短发射区中的空穴电流，就是[[semiconductor-devices/pn-junction]]中的短二极管电流，其中$p_{n0} = n_i^2/N_E$：$qAD_En_i^2e^{V_{BE}/V_T}/(N_EW_E)$。复合电流等于基区中存储的电子电荷除以寿命：三角形分布存储$Q_B = qA\cdot\tfrac12n_{p0}e^{V_{BE}/V_T}W_B$，所以$Q_B/\tau_B = qAn_i^2W_Be^{V_{BE}/V_T}/(2N_B\tau_B)$。每个复合掉的电子都需要基极接触提供一个空穴，每个注入发射区的空穴也来自基极接触，所以二者相加得到$I_B$。
:::

由于两个基极电流项都与$I_C$一样正比于$e^{V_{BE}/V_T}$，它们的比值是常数：**共射电流增益**。

::: definition 电流增益 {#def-gains}
**共射电流增益**为$\beta_F = I_C/I_B$，**共基电流增益**为$\alpha_F = I_C/I_E = \beta_F/(1 + \beta_F)$。后者可分解为$\alpha_F = \gamma\,\alpha_T$，即**发射效率**$\gamma$（发射极电流中注入基区的电子所占比例）与**基区输运系数**$\alpha_T$（这些电子中到达集电区的比例）之积。
:::

由[[#eq-ic]]和[[#eq-ib]]，

$$
\frac{1}{\beta_F} = \frac{I_B}{I_C} = \frac{D_EN_BW_B}{D_BN_EW_E} + \frac{W_B^2}{2D_B\tau_B} = \frac{D_EN_BW_B}{D_BN_EW_E} + \frac{W_B^2}{2L_B^2}.
$$ {#eq-beta}

两项分别是回注和基区复合对$1/\beta$的贡献，它们告诉设计者该怎么做：发射区的掺杂要远重于基区（$N_E \gg N_B$），基区要远薄于一个扩散长度。**冈默尔数**，即积分基区掺杂$N_BW_B$（更一般地为$\int N_B\,\mathrm dx$），出现在$I_S$和第一项中：基区电荷减半的晶体管，饱和电流加倍。

::: example 硅npn管的电流增益 {#ex-beta}
一只npn晶体管的发射区面积为$10\,\mathrm{\mu m}\times10\,\mathrm{\mu m}$，$N_E = 10^{19}\,\mathrm{cm^{-3}}$，$W_E = 0.2\,\mathrm{\mu m}$，$N_B = 10^{17}\,\mathrm{cm^{-3}}$，$W_B = 0.2\,\mathrm{\mu m}$，基区中电子寿命为$1\,\mathrm{\mu s}$。(a) 忽略重掺杂效应，求$I_S$、$\gamma$、$\alpha_T$和$\beta_F$。(b) 发射区中的禁带变窄使其带隙减小约$\Delta E_g = 70\,\mathrm{meV}$，这使那里有效的$n_i^2$乘以$e^{\Delta E_g/kT}$。重新计算$\beta_F$。(c) 求$I_C = 1\,\mathrm{mA}$时的$V_{BE}$。
::: solution
(a) 迁移率取自[[semiconductor-devices/carrier-transport#eq-mobility-fit]]：基区中的电子，$\mu_n(10^{17}) = 801$，所以$D_B = 20.7\,\mathrm{cm^2/s}$，$L_B = \sqrt{20.7\times10^{-6}} = 45.5\,\mathrm{\mu m}$；发射区中的空穴，$\mu_p(10^{19}) = 57.0$，所以$D_E = 1.47\,\mathrm{cm^2/s}$。由$A = 10^{-6}\,\mathrm{cm^2}$：

$$
I_S = \frac{(1.602\times10^{-19})(10^{-6})(10^{20})(20.7)}{(10^{17})(0.2\times10^{-4})} = 1.66\times10^{-16}\,\mathrm A.
$$

[[#eq-beta]]的两项为

$$
\frac{D_EN_BW_B}{D_BN_EW_E} = \frac{1.47\times10^{17}}{20.7\times10^{19}} = 7.11\times10^{-4}, \qquad \frac{W_B^2}{2L_B^2} = \frac{(0.2)^2}{2(45.5)^2} = 9.7\times10^{-6},
$$

所以$\gamma = 1/(1 + 7.11\times10^{-4}) = 0.99929$，$\alpha_T = 1 - 9.7\times10^{-6} = 0.99999$，$\beta_F = 1/(7.21\times10^{-4}) = 1390$。向发射区的回注占主导；在现代薄基区中，基区复合几乎可以忽略。

(b) 禁带变窄使发射区项乘以$e^{0.070/0.02585} = e^{2.708} = 15.0$，所以$1/\beta_F = 15.0\times7.11\times10^{-4} + 9.7\times10^{-6} = 1.067\times10^{-2}$，$\beta_F = 94$。这是一个现实的数值：发射区中的重掺杂是硅同质结晶体管增益的主要限制，这也是理想公式把$\beta$高估一个数量级的原因。

(c) $V_{BE} = V_T\ln(I_C/I_S) = 0.02585\ln(10^{-3}/1.66\times10^{-16}) = 0.02585\times29.43 = 0.761\,\mathrm V$。更大的晶体管需要的电压更低：面积为十倍的器件在相同电流下需要的电压低$60\,\mathrm{mV}$。
:::
:::

::: warning β不是一个受控良好的参数
增益$\beta_F$依赖于发射区掺杂、禁带变窄、基区宽度和寿命，所有这些在不同晶片之间都有变化，而且它随电流和温度变化（每开尔文约增大$0.5$–$1\,\%$）。数据手册给出的是诸如$100$–$300$这样的范围。另一方面，集电极电流作为$V_{BE}$的函数由$I_S$和指数决定，是非常可预测的，同一芯片上的晶体管匹配到百分之一以内。因此好的电路设计从不依赖于$\beta$的某个特定值；它使用反馈，或者依赖于相邻晶体管之间$V_{BE}$的匹配。
:::

### 实际增益：冈默尔图

把$\log I_C$和$\log I_B$对$V_{BE}$作图（固定$V_{BC} = 0$），就得到**冈默尔图**，这是表征双极工艺的标准方法。在理想模型中，二者都是斜率为每$60\,\mathrm{mV}$一个数量级的直线，相隔一个常数$\log\beta_F$。实际晶体管在两端都会偏离。在**小电流**下，基极电流增加了一个来自发射结耗尽区复合的分量，按$e^{V_{BE}/2V_T}$变化（[[semiconductor-devices/diodes-photonic-devices]]）；它在小$V_{BE}$时占主导，所以$\beta$在小电流下下降。在**大电流**下，注入基区的电子浓度接近基区掺杂；基区中的空穴增加以保持电中性，这实际上提高了冈默尔数，$I_C$只按$e^{V_{BE}/2V_T}$增长（**大注入**，或称韦伯斯特效应）。随后串联电阻使两条曲线进一步变平。

::: widget plot
f: log10(1e-16*exp(x/0.02585)/(0.5*(1 + sqrt(1 + 4*1e-16*exp(x/0.02585)/0.01)))); log10(1e-16*exp(x/0.02585)/150 + 10^s*exp(x/(2*0.02585)))
x: 0.3, 0.95
y: -12, 0
sliders: s=-14.5:-16:-12:0.1
labels: \log_{10} I_C; \log_{10} I_B
caption: 一只晶体管的冈默尔图（电流以安计的$\log_{10}$随$V_{BE}$（伏）的变化），$I_S = 10^{-16}\,\mathrm A$，理想增益$150$，大注入拐点电流$10\,\mathrm{mA}$，以及来自耗尽区复合的非理想基极电流分量$10^{s}e^{V_{BE}/2V_T}$。两条曲线之间的竖直间距是$\log_{10}\beta$。把鼠标停在$0.6$与$0.7\,\mathrm V$之间：曲线几乎平行，$\beta \approx 145$–$148$。在小$V_{BE}$时基极电流弯向斜率$1/2$，$\beta$急剧下降；在大$V_{BE}$时集电极电流向下弯折。增大$s$（较差的发射结）：增益良好的区域缩小。
:::

::: widget parametric
fx: log10(1e-16*exp(t/0.02585)/(0.5*(1 + sqrt(1 + 4*1e-16*exp(t/0.02585)/0.01))))
fy: (1e-16*exp(t/0.02585)/(0.5*(1 + sqrt(1 + 4*1e-16*exp(t/0.02585)/0.01))))/(1e-16*exp(t/0.02585)/150 + 10^s*exp(t/(2*0.02585)))
t: 0.3, 0.95
x: -11, -1
y: 0, 170
sliders: s=-14.5:-16:-12:0.1
equal: false
caption: 同一晶体管的电流增益$\beta = I_C/I_B$（纵轴）随$\log_{10} I_C$（横轴）的变化，$V_{BE} = t$从$0.3$变到$0.95\,\mathrm V$。增益在几个数量级的电流范围内有一个约为$150$的宽阔极大，在两端下降：小电流下是耗尽区中的复合，大电流下是大注入。设计者把晶体管偏置在平坦的中部；移动$s$，看看小电流增益受损有多快。
:::

## 埃伯斯-莫尔模型

为了描述晶体管在每种模式下的行为，包括饱和，我们必须允许两个结都正向偏置。由于少数载流子扩散方程是线性的，基区分布是从发射结注入的分布与从集电结注入的分布的**叠加**。

::: theorem 埃伯斯-莫尔方程（传输形式） {#thm-ebers-moll}
对任意的结电压组合，理想npn晶体管的端电流为

$$
I_C = I_S\left(e^{V_{BE}/V_T} - e^{V_{BC}/V_T}\right) - \frac{I_S}{\beta_R}\left(e^{V_{BC}/V_T} - 1\right),
$$ {#eq-em-ic}

$$
I_B = \frac{I_S}{\beta_F}\left(e^{V_{BE}/V_T} - 1\right) + \frac{I_S}{\beta_R}\left(e^{V_{BC}/V_T} - 1\right),
$$ {#eq-em-ib}

且$I_E = I_C + I_B$。这里$\beta_F$是正向共射增益，$\beta_R$是反向共射增益。等价地，用共基增益$\alpha_F$、$\alpha_R$和结饱和电流$I_{ES} = I_S/\alpha_F$、$I_{CS} = I_S/\alpha_R$表示，

$$
I_E = I_{ES}\left(e^{V_{BE}/V_T} - 1\right) - \alpha_RI_{CS}\left(e^{V_{BC}/V_T} - 1\right), \qquad I_C = \alpha_FI_{ES}\left(e^{V_{BE}/V_T} - 1\right) - I_{CS}\left(e^{V_{BC}/V_T} - 1\right),
$$

并满足**互易**关系$\alpha_FI_{ES} = \alpha_RI_{CS} = I_S$。
:::

::: proof
在短基区中，边界值为$\Delta n(0) = n_{p0}(e^{V_{BE}/V_T} - 1)$和$\Delta n(W_B) = n_{p0}(e^{V_{BC}/V_T} - 1)$，分布是二者之间的直线，穿过基区流向集电区的电子电流为$qAD_B[\Delta n(0) - \Delta n(W_B)]/W_B = I_S[(e^{V_{BE}/V_T} - 1) - (e^{V_{BC}/V_T} - 1)] = I_S(e^{V_{BE}/V_T} - e^{V_{BC}/V_T})$。这个传输电流进入集电极端。此外，每个正向偏置的结都吸取一个基极电流：发射结通过向发射区的回注和基区复合吸取$(I_S/\beta_F)(e^{V_{BE}/V_T} - 1)$，如[[#thm-active-currents]]所述；集电结通过类似的过程吸取$(I_S/\beta_R)(e^{V_{BC}/V_T} - 1)$，此时由集电区扮演发射区的角色。后者从集电极端流出、流入基区，所以从$I_C$中减去。这就给出[[#eq-em-ic]]和[[#eq-em-ib]]。传输项的系数在两个方向上相同，都是$I_S$，因为无论哪个方向都由同一个基区分布携带电流；这就是互易性，它是扩散问题线性性和对称性的推论。用$\alpha = \beta/(1 + \beta)$改写即得第二种形式。
:::

这个模型有一个简单的电路形式：两个二极管（基-射结和基-集结）以及一个从集电极到发射极的电流源$I_S(e^{V_{BE}/V_T} - e^{V_{BC}/V_T})$。它的反向增益$\beta_R$很小，通常为$0.1$–$5$，因为集电区掺杂轻、面积大，集电结很容易向其中注入空穴——器件是非常不对称的。SPICE中使用的冈默尔-潘模型在这个骨架上加入了厄利效应、大注入和非理想基极电流。

### 饱和

当两个结都正向偏置时，基-集结把电子回注到基区，基区分布变平，集电极电流降到$\beta_FI_B$以下。晶体管处于**饱和**：集电极-发射极电压很小，且几乎与电流无关，这使BJT成为一个好的闭合开关。

::: example 集电极-发射极饱和电压 {#ex-vcesat}
由[[#thm-ebers-moll]]证明，以基极电流$I_B$驱动、集电极电流为$I_C < \beta_FI_B$的晶体管有

$$
V_{CE,\text{sat}} = V_T\ln\frac{1 + (1 + I_C/I_B)/\beta_R}{1 - I_C/(\beta_FI_B)},
$$

并对$\beta_F = 100$、$\beta_R = 1$、$I_C = 10\,\mathrm{mA}$，分别在$I_B = 1\,\mathrm{mA}$和$I_B = 0.2\,\mathrm{mA}$时求值。
::: solution
在饱和区两个指数都很大，可以略去$-1$项。记$a = e^{V_{BE}/V_T}$，$b = e^{V_{BC}/V_T}$。于是

$$
I_C = I_S\left[a - b\left(1 + \frac{1}{\beta_R}\right)\right], \qquad I_B = I_S\left[\frac{a}{\beta_F} + \frac{b}{\beta_R}\right].
$$

消去$I_S a$：由第二式，$I_Sa = \beta_F(I_B - I_Sb/\beta_R)$；代入第一式，$I_C = \beta_FI_B - I_Sb(\beta_F/\beta_R + 1 + 1/\beta_R)$，所以$I_Sb = (\beta_FI_B - I_C)/[(1 + \beta_F)/\beta_R + 1]$。于是$I_Sa = I_C + I_Sb(1 + 1/\beta_R)$。由于$V_{CE} = V_{BE} - V_{BC} = V_T\ln(a/b)$，经过简单的代数运算（分子分母同除以$\beta_FI_B$）

$$
\frac{a}{b} = \frac{1 + (1 + I_C/I_B)/\beta_R}{1 - I_C/(\beta_FI_B)},
$$

这就是所述结果。当$I_C/I_B = 10$时：$V_{CE,\text{sat}} = 0.02585\ln\frac{1 + 11}{1 - 0.1} = 0.02585\ln13.33 = 67\,\mathrm{mV}$。当$I_C/I_B = 50$时：$0.02585\ln\frac{52}{0.5} = 0.02585\ln104 = 120\,\mathrm{mV}$。晶体管被过驱动得越厉害（**强制β**$I_C/I_B$相对于$\beta_F$越小），$V_{CE,\text{sat}}$越低。由于集电极串联电阻，实测值通常为$0.1$–$0.3\,\mathrm V$，更高一些。
:::
:::

进入饱和很快，退出饱和很慢：正向偏置的集电结使基区和集电区充满过剩少数载流子电荷，在晶体管能够关断之前必须把它们移走，这与二极管的反向恢复完全一样。双极逻辑系列通过用肖特基二极管箝位基-集结（肖特基TTL），或者根本不进入饱和（射极耦合逻辑）来避免这一点。

::: quiz
一只处于正向放大模式的晶体管的$\alpha_F = 0.995$。$\beta_F$是多少？发射极电流中有多大比例是基极电流？
- [ ] $\beta_F = 0.995$；基极电流是$I_C$的$0.5\,\%$。
- [x] $\beta_F = 199$；基极电流是$I_E$的$0.5\,\%$。
- [ ] $\beta_F = 995$；基极电流是$I_E$的$0.1\,\%$。
- [ ] $\beta_F = 200$；基极电流是$I_E$的$5\,\%$。
::: solution
$\beta_F = \alpha_F/(1 - \alpha_F) = 0.995/0.005 = 199$。由于$I_C = \alpha_FI_E$，基极电流为$I_E - I_C = (1 - \alpha_F)I_E = 0.005I_E$。$\alpha$在接近一处的微小变化会引起$\beta$的巨大变化：$\alpha = 0.99$给出$\beta = 99$，$\alpha = 0.999$给出$999$。
:::
:::

## 厄利效应

在理想模型中，正向放大模式下的$I_C$完全不依赖于$V_{CE}$。实际上输出特性是向上倾斜的。原因是集电结耗尽区有一部分延伸进基区，当$V_{CB}$增大时，它变宽并侵蚀中性基区。中性基区宽度$W_B$缩小，基区分布的梯度变陡，$I_C \propto 1/W_B$增大。厄利（James Early）于1952年描述了这种**基区宽度调制**。

::: proposition 厄利电压 {#prop-early}
对$V_{CB}$的小变化，正向放大模式下的集电极电流为

$$
I_C \approx I_S\,e^{V_{BE}/V_T}\left(1 + \frac{V_{CE}}{V_A}\right),
$$ {#eq-early}

其中**厄利电压**为

$$
V_A = \frac{Q_B}{C_{jc}} = \frac{qAN_BW_B}{C_{jc}},
$$ {#eq-va}

即中性基区中的多数载流子电荷与集电结耗尽层电容之比（二者对同一面积而言）。
:::

::: proof
由[[#eq-ic]]，$I_C \propto 1/(N_BW_B) = qA/Q_B$，其中$Q_B = qAN_BW_B$是中性基区中的空穴电荷。使$V_{CB}$增加$\mathrm dV_{CB}$，在集电结耗尽区的基区一侧边缘暴露出额外的受主电荷$\mathrm dQ = C_{jc}\,\mathrm dV_{CB}$，这些电荷全部从中性基区中移走：$\mathrm dQ_B = -C_{jc}\,\mathrm dV_{CB}$。因此

$$
\frac{1}{I_C}\frac{\mathrm dI_C}{\mathrm dV_{CB}} = -\frac{1}{Q_B}\frac{\mathrm dQ_B}{\mathrm dV_{CB}} = \frac{C_{jc}}{Q_B} = \frac{1}{V_A}.
$$

在$V_{BE}$固定时，$\mathrm dV_{CE} = \mathrm dV_{CB}$，所以在一阶近似下$I_C$随$V_{CE}$线性增长，斜率为$I_C/V_A$。向后外推，所有输出曲线都在$V_{CE} = -V_A$附近与电压轴相交，厄利电压就是这样测量的。
:::

厄利电压决定了小信号输出电阻$r_o = V_A/I_C$，它把单管放大器的电压增益限制在$g_mr_o = V_A/V_T$——即**本征增益**——你将在[[electronics-1/small-signal-amplifiers]]中看到这一点。为了提高$V_A$，基区必须容纳大量电荷（大的冈默尔数），而集电区的掺杂必须比基区轻，使耗尽区主要扩展到集电区中。这些选择同样会提高$V_{BE}$、降低速度：与器件设计中通常的情形一样，一切都是折中。

::: example 晶体管的厄利电压 {#ex-early}
对[[#ex-beta]]中的晶体管（$N_B = 10^{17}\,\mathrm{cm^{-3}}$，工作点处中性基区宽度$0.2\,\mathrm{\mu m}$），集电区掺杂$N_C = 10^{16}\,\mathrm{cm^{-3}}$，$V_{CB} = 5\,\mathrm V$，求单位面积的$C_{jc}$、$V_A$以及$I_C = 1\,\mathrm{mA}$时的输出电阻。集电结耗尽区伸入基区多远？
::: solution
集电结的$V_{bi} = 0.02585\ln(10^{17}\times10^{16}/10^{20}) = 0.774\,\mathrm V$。在$V_{CB} = 5\,\mathrm V$时，它就是[[semiconductor-devices/pn-junction#ex-junction]]中$-5\,\mathrm V$下的结：$W = 0.906\,\mathrm{\mu m}$，其中$x_p = 0.082\,\mathrm{\mu m}$位于基区。所以$C_{jc}/A = \varepsilon_s/W = 1.036\times10^{-12}/0.906\times10^{-4} = 1.14\times10^{-8}\,\mathrm{F/cm^2}$，而

$$
V_A = \frac{qN_BW_B}{C_{jc}/A} = \frac{(1.602\times10^{-19})(10^{17})(0.2\times10^{-4})}{1.14\times10^{-8}} = 28\,\mathrm V.
$$

在$1\,\mathrm{mA}$时，$r_o = V_A/I_C = 28\,\mathrm{k\Omega}$，本征增益为$V_A/V_T = 28/0.02585 = 1080$。如果集电区掺杂与基区一样重，耗尽区会平均分配，$C_{jc}$会增大，从而降低$V_A$；若$N_C = 10^{15}\,\mathrm{cm^{-3}}$，$V_A$会高好几倍。
:::
:::

::: widget plot
f: 1e3*1e-14*exp(0.62/0.02585)*(1 - 2*exp(-x/0.02585))*(1 + x/a); 1e3*1e-14*exp(0.64/0.02585)*(1 - 2*exp(-x/0.02585))*(1 + x/a); 1e3*1e-14*exp(0.66/0.02585)*(1 - 2*exp(-x/0.02585))*(1 + x/a); 1e3*1e-14*exp(0.68/0.02585)*(1 - 2*exp(-x/0.02585))*(1 + x/a)
x: 0, 10
y: 0, 4
sliders: a=50:10:200:1
labels: V_{BE}=0.62; 0.64; 0.66; 0.68\,\mathrm V
caption: 由埃伯斯-莫尔模型得到的输出特性，四个$V_{BE}$值下$I_C$（毫安）随$V_{CE}$（伏）的变化，$I_S = 10^{-14}\,\mathrm A$，$\beta_R = 1$，厄利电压$V_A = a$伏。在约$0.1\,\mathrm V$以下晶体管饱和，电流急剧下降；在此之上曲线几乎是平的，但以$I_C/V_A$向上倾斜。$V_{BE}$每增加$20\,\mathrm{mV}$，电流乘以$2.17$。减小$a$：斜率按电流的比例增大，所以所有曲线向左延长后都交于$V_{CE} = -V_A$。
:::

## 速度极限

BJT能响应多快？集电极电流的变化需要器件中存储电荷的变化——主要是基区中的电子，加上结电容上的电荷——而这些电荷必须由基极电流提供。核心的品质因数是**单位增益频率**$f_T$，即小信号共射电流增益$\abs{h_{fe}}$降到一时的频率。它与发射极到集电极的总延迟$\tau_{EC}$的关系为$f_T = 1/(2\pi\tau_{EC})$，其中

$$
\tau_{EC} = \tau_B + \tau_C + \frac{V_T}{I_C}(C_{je} + C_{jc}) + r_cC_{jc}.
$$ {#eq-tau-ec}

第一项是**基区渡越时间**，即单位电流的基区存储电荷。由三角形分布，$Q_B = qA\tfrac12n(0)W_B$，$I_C = qAD_Bn(0)/W_B$，所以

$$
\tau_B = \frac{Q_B}{I_C} = \frac{W_B^2}{2D_B}.
$$ {#eq-tau-b}

第二项$\tau_C \approx W_{C}/(2v_{\text{sat}})$是穿过宽度为$W_C$的集电结耗尽区的渡越时间。第三项是通过发射极小信号电阻$V_T/I_C$给结电容充电的时间；它在小电流下占主导，所以$f_T$随$I_C$上升。在大电流下，由于**柯克效应**，$f_T$又会下降：当集电结耗尽区中的电子密度$J_C/(qv_{\text{sat}})$与集电区掺杂$N_C$相当时，电子抵消了施主电荷，高场区移到集电区的远侧，基区实际上被展宽。其起始点约为$J_K = qN_Cv_{\text{sat}}$，对$N_C = 10^{16}\,\mathrm{cm^{-3}}$为$1.6\times10^{4}\,\mathrm{A/cm^2}$，即对[[#ex-beta]]中的晶体管为$16\,\mathrm{mA}$。因此高速晶体管使用掺杂更重的集电区，代价是击穿电压：对给定材料，乘积$f_T\times BV_{CEO}$大致为常数（**约翰逊极限**，对硅约为$200$–$500\,\mathrm{GHz\,V}$）。

::: example 为速度设计基区 {#ex-ft}
[[#ex-beta]]中晶体管的基区$D_B = 20.7\,\mathrm{cm^2/s}$。(a) $W_B = 0.2\,\mathrm{\mu m}$给出多大的基区渡越时间和$f_T$上限？(b) 若基区渡越时间最多可以占用全部延迟预算，允许$f_T = 20\,\mathrm{GHz}$的最大基区宽度是多少？(c) 减薄基区对$\beta$、$V_A$和基区电阻有什么影响？
::: solution
(a) $\tau_B = W_B^2/2D_B = (0.2\times10^{-4})^2/(2\times20.7) = 9.66\times10^{-12}\,\mathrm s$，所以$f_T \le 1/(2\pi\tau_B) = 16.5\,\mathrm{GHz}$。

(b) $\tau_B \le 1/(2\pi\times20\times10^{9}) = 7.96\,\mathrm{ps}$要求$W_B \le \sqrt{2D_B\tau_B} = \sqrt{2\times20.7\times7.96\times10^{-12}}\,\mathrm{cm} = 1.82\times10^{-5}\,\mathrm{cm} = 0.18\,\mathrm{\mu m}$。实际上其他延迟占去预算的很大一部分，所以$20\,\mathrm{GHz}$的晶体管需要$0.1\,\mathrm{\mu m}$以下的基区和小而重掺杂的集电区。

(c) 较薄的基区使$\beta$提高（[[#eq-beta]]的两项都下降），但减小了冈默尔数，从而降低$V_A$（[[#eq-va]]），提高基区方块电阻（通过$r_bC_{jc}$使器件变慢），并使穿通——集电结耗尽区一直穿过基区到达发射区——容易在低电压下发生。补救办法是加重基区掺杂，而在同质结中这会降低$\beta$。异质结晶体管所解决的正是这一僵局。
:::
:::

::: application 硅锗异质结晶体管
在**异质结双极晶体管**（HBT）中，基区由带隙比发射区小的材料制成。在SiGe HBT中，基区是$x$最高约为$0.3$的应变$\mathrm{Si_{1-x}Ge_x}$层，其带隙约小$0.1$–$0.2\,\mathrm{eV}$。基区中较大的$n_i^2$使电子注入、从而使$\beta$乘以$e^{\Delta E_g/kT}$，所以基区可以掺杂得非常重（$10^{19}\,\mathrm{cm^{-3}}$以上）、做得非常薄（约$10$–$20\,\mathrm{nm}$），同时保持良好的增益、低的基区电阻和高的厄利电压。使锗含量在基区中缓变，还会加入一个内建电场，使电子更快地扫过基区。截至2026年，最快的量产SiGe工艺的$f_T$约为$300$–$500\,\mathrm{GHz}$，最高振荡频率$f_{\max}$可达约$700\,\mathrm{GHz}$；它们用于$77\,\mathrm{GHz}$汽车雷达、光收发器和测试设备。III–V族HBT（InGaP/GaAs、InP）主导着手机功率放大器。
:::

::: remark 共射连接中的击穿
基极开路的晶体管在比其集电结单独击穿时更低的集电极-发射极电压下就会击穿。集电结中雪崩倍增产生的空穴流入基区，起到基极电流的作用并被乘以$\beta$；当$\beta(M - 1) = 1$时环路失控，其中$M$是倍增因子。用经验形式$M = 1/[1 - (V/BV_{CBO})^m]$（$m \approx 3$–$6$），得到$BV_{CEO} \approx BV_{CBO}/\beta^{1/m}$。一只$BV_{CBO} = 60\,\mathrm V$、$\beta = 94$、$m = 4$的晶体管有$BV_{CEO} \approx 60/3.1 = 19\,\mathrm V$。
:::

::: history
1947年12月16日，巴丁（John Bardeen）与布拉顿（Walter Brattain）在贝尔实验室演示了点接触晶体管（12月23日向管理层展示）。肖克利（William Shockley）于1948年1月构想了结型晶体管，1949年发表其理论，第一批生长结晶体管由斯帕克斯（Morgan Sparks）与蒂尔（Gordon Teal）于1950–1951年制成。三人分享了1956年诺贝尔物理学奖。蒂尔（Gordon Teal）在德州仪器公司的小组于1954年生产出第一批商用硅晶体管。埃伯斯（J. J. Ebers）与莫尔（J. L. Moll）于1954年发表了他们的大信号模型，厄利（James Early）于1952年描述了基区宽度调制。克勒默（Herbert Kroemer）于1957年提出宽带隙发射区（因异质结构分享了2000年诺贝尔奖），冈默尔（Hermann Gummel）与潘（H. C. Poon）于1970年发表了他们的积分电荷控制模型，第一批SiGe HBT于1987年在IBM演示，商用SiGe BiCMOS于20世纪90年代后期随之出现。
:::

## 后续内容

BJT的指数$I_C$–$V_{BE}$定律使它具有所有晶体管中最大的单位电流跨导$g_m = I_C/V_T$；由本章结果建立的小信号模型（$g_m$、$r_\pi = \beta/g_m$、$r_o = V_A/I_C$、$C_\pi$、$C_\mu$）在[[electronics-1/bjt-circuits]]和[[electronics-1/small-signal-amplifiers]]中展开，频率极限在[[electronics-1/amplifier-frequency-response]]中讨论。精确的$V_{BE}$匹配及其温度系数是电流镜（[[electronics-1/current-mirrors]]）、差分对和带隙基准的基础。许多同样的思想——越过势垒的注入、电荷控制、渡越时间——会在[[semiconductor-devices/mosfets]]中工作于阈值以下的MOSFET中再次出现。

::: summary
- BJT是共用一个远薄于扩散长度的基区的两个结；在正向放大模式下，从发射区注入的电子沿线性分布扩散穿过基区并被收集。
- $I_C = I_Se^{V_{BE}/V_T}$，$I_S = qAn_i^2D_B/(N_BW_B)$，与冈默尔数成反比；基极电流是向发射区的回注加上基区复合。
- $1/\beta_F = D_EN_BW_B/(D_BN_EW_E) + W_B^2/(2L_B^2)$：重掺杂发射区和薄基区给出高增益；发射区中的禁带变窄把硅同质结的增益限制在$100$左右。
- 埃伯斯-莫尔模型把正向注入与反向注入叠加，描述所有模式，包括$V_{CE,\text{sat}}$约为$0.1\,\mathrm V$的饱和。
- 基区宽度调制给出厄利效应，$I_C \propto 1 + V_{CE}/V_A$，$V_A = Q_B/C_{jc}$，输出电阻为$V_A/I_C$。
- $\beta$在小电流下（耗尽区复合）和大电流下（大注入、柯克效应）下降。
- 速度受基区渡越时间$W_B^2/2D_B$、集电区渡越时间和电容充电的限制，给出$f_T = 1/(2\pi\tau_{EC})$；SiGe异质结晶体管打破了同质结的增益-速度折中。
:::

## 习题

::: exercise 增益 {level=1 check="250/251"}
一只晶体管的$\beta_F = 250$。求$\alpha_F$。若$I_E = 5\,\mathrm{mA}$，求$I_C$和$I_B$。
::: solution
$\alpha_F = \beta_F/(1 + \beta_F) = 250/251 = 0.99602$。$I_C = \alpha_FI_E = 4.980\,\mathrm{mA}$，$I_B = I_E/(1 + \beta_F) = 19.9\,\mathrm{\mu A}$。
:::
:::

::: exercise 基极-发射极电压 {level=1 check="0.02585*log(2e-3/1e-15)"}
一只晶体管的$I_S = 10^{-15}\,\mathrm A$。求$300\,\mathrm K$下使$I_C = 2\,\mathrm{mA}$的$V_{BE}$，以伏为单位。
::: solution
$V_{BE} = V_T\ln(I_C/I_S) = 0.02585\ln(2\times10^{12}) = 0.02585\times28.32 = 0.732\,\mathrm V$。
:::
:::

::: exercise 基区渡越时间 {level=1 check="(0.05e-6)^2/(2*25e-4)"}
求$W_B = 50\,\mathrm{nm}$、$D_B = 25\,\mathrm{cm^2/s}$时的基区渡越时间（以秒为单位），以及相应的$f_T$上限。
::: solution
$\tau_B = (5\times10^{-6}\,\mathrm{cm})^2/(2\times25) = 5\times10^{-13}\,\mathrm s = 0.5\,\mathrm{ps}$；$1/(2\pi\tau_B) = 318\,\mathrm{GHz}$。现代SiGe基区就是这么薄或更薄，此时其他延迟占主导。
:::
:::

::: exercise 发射效率设计 {level=2 check="200/201"}
在发射区与基区宽度相等的晶体管中，$D_B/D_E = 10$。要使发射效率为$0.999$，需要多大的比值$N_E/N_B$？若基区复合可以忽略，$\beta$是多少？给出$N_E/N_B = 20$时的$\gamma$（输入此值）。
::: solution
$1/\gamma - 1 = D_EN_BW_B/(D_BN_EW_E) = (1/10)(N_B/N_E)$。对$\gamma = 0.999$，$1/\gamma - 1 = 1.001\times10^{-3}$，所以$N_E/N_B = 100/1.001 \approx 100$，$\beta = 1/(10^{-3}) \approx 1000$（忽略禁带变窄）。对$N_E/N_B = 20$：$1/\gamma - 1 = 1/200$，$\gamma = 200/201 = 0.995$，$\beta = 200$。
:::
:::

::: exercise 由测量求厄利电压 {level=2 check="1.00/(0.05/8) - 2"}
在固定的$V_{BE}$下，一只晶体管在$V_{CE} = 2\,\mathrm V$时通过$1.00\,\mathrm{mA}$，在$V_{CE} = 10\,\mathrm V$时通过$1.05\,\mathrm{mA}$。求厄利电压（以伏为单位）以及$1\,\mathrm{mA}$时的输出电阻。
::: solution
外推通过这两点的直线$I_C = I_0(1 + V_{CE}/V_A)$：斜率为$0.05\,\mathrm{mA}/8\,\mathrm V = 6.25\,\mathrm{\mu A/V}$，直线在$V_{CE} = 2 - 1.00/0.00625 = 2 - 160 = -158\,\mathrm V$处到达零。所以$V_A = 158\,\mathrm V$，在约$1\,\mathrm{mA}$时$r_o = 1/(6.25\times10^{-6}) = 160\,\mathrm{k\Omega}$。
:::
:::

::: exercise 柯克效应电流 {level=2 check="1.602e-19*5e16*1e6*1e7*1e-2*(2e-6*20e-6)"}
一只晶体管的发射区为$2\,\mathrm{\mu m}\times20\,\mathrm{\mu m}$，集电区掺杂为$5\times10^{16}\,\mathrm{cm^{-3}}$。估计柯克效应开始出现时的集电极电流，以安为单位（$v_{\text{sat}} = 10^{7}\,\mathrm{cm/s}$）。
::: solution
$J_K = qN_Cv_{\text{sat}} = (1.602\times10^{-19})(5\times10^{16})(10^{7}) = 8.0\times10^{4}\,\mathrm{A/cm^2}$。面积为$4\times10^{-7}\,\mathrm{cm^2}$，所以$I_K = 32\,\mathrm{mA}$。超过此值，基区向集电区展宽，$f_T$和$\beta$下降。
:::
:::

::: exercise 复合限制的增益 {level=2}
一只老式合金结晶体管的基区宽$W_B = 10\,\mathrm{\mu m}$，$L_B = 50\,\mathrm{\mu m}$，发射区是完美的（$\gamma = 1$）。求$\alpha_T$和$\beta$。多大的基区宽度能给出$\beta = 1000$？
::: solution
$1 - \alpha_T \approx W_B^2/(2L_B^2) = 100/5000 = 0.02$，所以$\alpha_T = 0.98$，$\beta = 0.98/0.02 = 49$。要使$\beta = 1000$，需要$W_B^2/(2L_B^2) = 10^{-3}$，即$W_B = L_B\sqrt{2\times10^{-3}} = 50\times0.0447 = 2.2\,\mathrm{\mu m}$。通过扩散、继而通过注入和外延，把基区宽度从几十微米减小到零点几微米，这就是BJT改进的历史。
:::
:::

::: exercise 互易性与埃伯斯-莫尔参数 {level=3}
一只晶体管的$\alpha_F = 0.99$，$\alpha_R = 0.5$，$I_{ES} = 10^{-15}\,\mathrm A$。(a) 求$I_S$、$I_{CS}$、$\beta_F$和$\beta_R$。(b) 在发射极开路（$I_E = 0$）且集电结反向偏置时，证明集电极电流为$I_{CBO} = I_{CS}(1 - \alpha_F\alpha_R)$，并求其值。
::: solution
(a) $I_S = \alpha_FI_{ES} = 0.99\times10^{-15}\,\mathrm A$，$I_{CS} = I_S/\alpha_R = 1.98\times10^{-15}\,\mathrm A$，$\beta_F = 0.99/0.01 = 99$，$\beta_R = 0.5/0.5 = 1$。

(b) 当$I_E = 0$时，发射极方程给出$I_{ES}(e^{V_{BE}/V_T} - 1) = \alpha_RI_{CS}(e^{V_{BC}/V_T} - 1)$，而$V_{BC} \ll 0$时右边的括号为$-1$，所以$I_{ES}(e^{V_{BE}/V_T} - 1) = -\alpha_RI_{CS}$（发射极浮置在轻微的反向偏置）。集电极方程于是给出$I_C = \alpha_F(-\alpha_RI_{CS}) + I_{CS} = I_{CS}(1 - \alpha_F\alpha_R) = 1.98\times10^{-15}\times0.505 = 1.0\times10^{-15}\,\mathrm A$，流入集电极。（实际漏电由耗尽区中的产生主导，要大得多。）
:::
:::

::: exercise V_BE的温度依赖性 {level=3 check="-(1.12+3*0.02585-0.70)/300"}
取$I_S \propto T^3e^{-E_g/kT}$（忽略$D_B$的温度依赖性），证明在固定集电极电流下$\mathrm dV_{BE}/\mathrm dT = -(E_g/q + 3V_T - V_{BE})/T$，并对$300\,\mathrm K$下$V_{BE} = 0.70\,\mathrm V$求其值，以伏每开尔文为单位。解释为什么偏置在固定$V_{BE}$下的晶体管有热失控的风险，以及发射极电阻如何起作用。
::: hint
写$V_{BE} = V_T\ln(I_C/I_S)$并求导，利用$\mathrm d\ln I_S/\mathrm dT = 3/T + E_g/(kT^2)$。
:::
::: solution
$\mathrm dV_{BE}/\mathrm dT = V_{BE}/T - V_T\,\mathrm d\ln I_S/\mathrm dT = V_{BE}/T - V_T(3/T + E_g/kT^2) = -(E_g/q + 3V_T - V_{BE})/T$。数值上为$-(1.12 + 0.0776 - 0.70)/300 = -1.66\,\mathrm{mV/K}$。在固定$V_{BE}$下，集电极电流每开尔文增大到$e^{1.66/25.85} \approx 1.066$倍，所以耗散引起的发热使电流增大，电流增大又使耗散增大——这种正反馈可能毁坏器件。发射极电阻$R_E$把电流的增加转化为电压$\Delta I_CR_E$，使结电压降低，提供负反馈；这就是[[electronics-1/bjt-circuits]]中的偏置电路使用它的原因。
:::
:::
