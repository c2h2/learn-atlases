看一看几乎任何模拟集成电路——运算放大器、比较器、稳压器、传感器芯片的模拟前端——的原理图，你会发现电阻少得出奇，而晶体管多得惊人，它们的栅极（或基极）成排地连在一起。这些排就是**电流镜**：它们取一个参考电流，按晶体管尺寸之比缩放后，在需要它的地方复制出来。它们设定芯片上每一级的偏置，充当使集成放大器获得增益的高电阻负载，并把电流从一条信号通路转到另一条。

这种风格有充分的理由。在芯片上，一只$100\,\mathrm{k\Omega}$的电阻所占面积远大于一只晶体管，其绝对容差大概有$\pm20\,\%$，而两只并排放置的晶体管可以匹配到百分之一以内。处于饱和区的晶体管是一个增量电阻$r_o$很高的电流源，两端却只需几百毫伏；而具有同样增量电阻的电阻器则需要很大的压降。本章由[[electronics-1/mosfet-circuits]]和[[electronics-1/bjt-circuits]]中的模型出发，建立基本的MOSFET和BJT电流镜，分析它们的误差，用[[electronics-1/multistage-amplifiers]]中的共源共栅思想加以改进，并把它们用作[[electronics-1/single-stage-amplifiers]]中各放大器的有源负载。

## 什么是好的电流源

理想电流源无论两端电压如何都输出固定的电流。实际电流源由三个数来表征。

::: definition 电流源的特性 {#def-current-source}
实际的**电流源**（或电流沉）由以下几项描述：
- 它的**输出电流**$I_O$，以及相对于期望值的精度；
- 它的**输出电阻**$R_O = (\partial i_O/\partial v_O)^{-1}$，对小信号而言，它把电流源建模为一个理想电流源与$R_O$并联；
- 它的**顺从电压范围**或**电压余量**：电流源表现为电流源时输出电压$v_O$的范围（对晶体管而言，就是它保持在饱和区或放大区的范围）。
:::

一只$V_{GS}$固定的MOSFET本身已经是一个电流源：在饱和区它输出$\tfrac12k_nV_{OV}^2(1 + \lambda v_{DS})$，输出电阻为$r_o$，顺从范围为$v_{DS} \ge V_{OV}$。与[[electronics-1/mosfet-circuits]]中一样，困难在于当$V_{th}$和$k_n$不准确已知时如何产生正确的$V_{GS}$。电流镜用第二只晶体管来**测量**出正确的$V_{GS}$，从而解决了这一问题。

## 基本电流镜

把参考电流$I_{\text{REF}}$强制注入一只栅极与漏极相连的晶体管$M_1$的漏极——即**二极管连接**的晶体管。由于$V_{GD} = 0$，$M_1$总处于饱和区，其栅源电压自动稳定在使漏极电流等于$I_{\text{REF}}$的值上。把源极同样接地的第二只晶体管$M_2$的栅极接到同一节点。$M_2$具有相同的$V_{GS}$，若它处于饱和区且与$M_1$匹配，就有相同的电流。

::: theorem MOSFET电流镜 {#thm-mos-mirror}
设$M_1$（二极管连接，承载$I_{\text{REF}}$）与$M_2$共用$V_{GS}$，具有相同的$V_{th}$、$k_n'$和$\lambda$，宽长比分别为$(W/L)_1$、$(W/L)_2$。若$M_2$处于饱和区，其漏极电流为

$$
I_O = I_{\text{REF}}\,\frac{(W/L)_2}{(W/L)_1}\,\frac{1 + \lambda V_{DS2}}{1 + \lambda V_{GS}},
$$ {#eq-mos-mirror}

输出电阻为$R_O = r_{o2} = 1/(\lambda I_O)$，顺从范围为$V_O \ge V_{OV} = V_{GS} - V_{th}$。
:::

::: proof
两只晶体管都处于饱和区且$V_{GS}$相同，所以由[[electronics-1/mosfet-circuits#thm-square-law]]，

$$
\frac{I_O}{I_{\text{REF}}} = \frac{\tfrac12k_n'(W/L)_2V_{OV}^2(1 + \lambda V_{DS2})}{\tfrac12k_n'(W/L)_1V_{OV}^2(1 + \lambda V_{DS1})},
$$

而由于$M_1$是二极管连接的，$V_{DS1} = V_{GS}$。公因子$k_n'$与$V_{OV}^2$相消——这正是要点所在：输出电流不取决于$V_{th}$或$k_n'$，只取决于几何尺寸。对$I_O$关于$V_{DS2}$求导即得输出电阻，顺从范围就是$M_2$的饱和条件。
:::

只有当$V_{DS2} = V_{GS}$时，电流镜才**精确**地复制电流。否则会有约为$\lambda(V_{DS2} - V_{GS})$的**系统误差**，可达百分之几。在集成电路中，比值是通过把若干相同的**单位晶体管**并联来设定的——$M_1$用两个单位器件、$M_2$用六个，就得到恰好为$3$的比值——而不是改变$W$，因为单位器件的边缘和应力完全相同，匹配得更好。

::: example 产生并镜像一个偏置电流 {#ex-mirror}
在$V_{th} = 0.5\,\mathrm{V}$、$\lambda = 0.1\,\mathrm{V^{-1}}$的工艺中，一只$k_n = 2\,\mathrm{mA/V^2}$的二极管连接晶体管$M_1$由$V_{DD} = 3.3\,\mathrm{V}$经电阻$R$供电。(a) 求使$I_{\text{REF}} = 100\,\mathrm{\mu A}$的$R$（此处忽略$\lambda$）。(b) $M_2$的宽长比是$M_1$的五倍。求$V_{DS2} = 1.5\,\mathrm{V}$时它的电流、输出电阻和顺从范围。
::: solution
(a) $V_{OV} = \sqrt{2I_{\text{REF}}/k_n} = \sqrt{2\times10^{-4}/(2\times10^{-3})} = 0.316\,\mathrm{V}$，所以$V_{GS} = 0.816\,\mathrm{V}$，$R = (3.3 - 0.816)/10^{-4} = 24.8\,\mathrm{k\Omega}$。

(b) 由[[#eq-mos-mirror]]，

$$
I_O = 100\,\mathrm{\mu A}\times5\times\frac{1 + 0.1\times1.5}{1 + 0.1\times0.816} = 500\times\frac{1.150}{1.0816} = 532\,\mathrm{\mu A},
$$

比标称的$500\,\mathrm{\mu A}$高$6.3\,\%$。输出电阻为$r_{o2} = 1/(0.1\times0.53\,\mathrm{mA}) \approx 19\,\mathrm{k\Omega}$（常按标称电流写作$1/(\lambda I_O) = 20\,\mathrm{k\Omega}$），输出必须保持在$V_{OV} = 0.32\,\mathrm{V}$以上。注意$R$取决于$V_{th}$、$k_n$和电源，所以$I_{\text{REF}}$本身的精度只和电阻与电源一样；电流镜能精确地复制电流，却不能创造一个精确的电流。
:::
:::

::: widget plot
f: if(x < Vov, (2x/Vov - (x/Vov)^2), 1)*(1 + lam*x)/(1 + lam*(Vov + 0.5)); 1
x: 0, 3
y: 0, 1.4
sliders: Vov=0.3:0.1:0.8:0.01; lam=0.1:0:0.3:0.01
labels: I_O/I_{\text{REF}}; \text{理想}
caption: 1:1 MOSFET电流镜的输出特性，$I_O/I_{\text{REF}}$对输出电压$V_O$（伏），$V_{th} = 0.5\,\mathrm{V}$，过驱动电压为$V_{OV}$，沟道长度调制为$\lambda$（V⁻¹）。在$V_O = V_{OV}$以下，输出晶体管处于三极管区，电流崩塌；在其以上，电流以斜率$1/r_o$上升，只在$V_O = V_{GS}$处等于$I_{\text{REF}}$。增大$V_{OV}$：顺从范围变差。增大$\lambda$（沟道更短）：输出电阻下降。
:::

### BJT电流镜

双极型版本在结构上完全相同：$Q_1$是二极管连接的（基极接集电极），$Q_2$与它共用$V_{BE}$。由于$I_C = I_Se^{V_{BE}/V_T}$，而$I_S$与发射极面积成正比，电流之比就是面积之比。但现在两只晶体管的基极电流都必须由参考电流提供，这就引入了与$1/\beta$成正比的误差。

::: proposition BJT电流镜 {#prop-bjt-mirror}
对发射极面积比为$m = A_{E2}/A_{E1}$、电流增益为$\beta$的BJT电流镜，忽略厄利效应，

$$
I_O = \frac{m\,I_{\text{REF}}}{1 + (1 + m)/\beta}.
$$ {#eq-bjt-mirror}

当$m = 1$时误差为$2/\beta$。输出电阻为$r_{o2} = V_A/I_O$，顺从范围为$V_O \ge V_{CE,\text{sat}} \approx 0.2$–$0.3\,\mathrm{V}$。
:::

::: proof
设$I_{C1} = I_C$；由于$Q_2$在相同$V_{BE}$下面积为$m$倍，$I_{C2} = mI_C$。在$Q_1$集电极列KCL：参考电流提供$I_{C1}$和两个基极电流，$I_{\text{REF}} = I_C + I_C/\beta + mI_C/\beta = I_C(1 + (1 + m)/\beta)$。因此$I_O = mI_C = mI_{\text{REF}}/(1 + (1 + m)/\beta)$。
:::

基极电流误差可以用**β辅助管**减小：插入一个射极跟随器$Q_3$，其基极接$Q_1$的集电极，其发射极驱动连在一起的两个基极。此时参考电流只需提供$Q_3$的基极电流$(1 + m)I_C/[\beta(\beta + 1)]$，$m = 1$时误差降到约$2/\beta^2$——对$\beta = 100$，从$2\,\%$降到$0.02\,\%$。代价是输入电压多了一个$V_{BE}$。

::: quiz
一个$\beta = 50$的1:1 BJT电流镜，由同一只参考晶体管驱动四只相同的输出晶体管。每个输出电流是$I_{\text{REF}}$的几分之几？
- [ ] $0.96$
- [x] $0.909$
- [ ] $0.98$
- [ ] $1$，因为所有晶体管都相同
::: solution
五只晶体管共用基极节点，所以参考电流要提供$I_C$加上五个基极电流：$I_{\text{REF}} = I_C(1 + 5/50) = 1.1I_C$，每个输出为$I_C = I_{\text{REF}}/1.1 = 0.909I_{\text{REF}}$。把BJT电流镜扇出到许多输出会使基极电流误差变得更糟，这就是β辅助管在多输出偏置网络中很常见的原因。
:::
:::

### 随机失配

即使$V_{DS2} = V_{GS}$，两只名义上相同的晶体管也从不完全相等。它们的阈值相差一个随机的$\Delta V_{th}$，$k_n$相差一个随机的比例$\Delta k/k$，两者都与栅面积的平方根成反比（佩尔格罗姆定律，Pelgrom's law）。对MOSFET电流镜，在固定$V_{GS}$下对$I = \tfrac12kV_{OV}^2$微分，得

$$
\frac{\Delta I_O}{I_O} = \frac{\Delta k}{k} - \frac{2\,\Delta V_{th}}{V_{OV}}.
$$ {#eq-mismatch}

阈值项通常占主导，而且它与过驱动电压成反比。$5\,\mathrm{mV}$的阈值失配在$V_{OV} = 0.2\,\mathrm{V}$时给出$5\,\%$的电流误差，在$V_{OV} = 0.5\,\mathrm{V}$时却只有$2\,\%$。因此，电流镜晶体管偏置在比放大晶体管**更大**的过驱动电压下——恰好与单位电流获得最大$g_m$的做法相反——并且做得面积很大。对BJT，$V_{BE}$的失配通常远低于一毫伏，产生$\Delta I/I = \Delta V_{BE}/V_T$；双极型电流镜匹配得更好，这是精密模拟电路仍然使用它们的原因之一。

## 改进型电流镜

在短沟道工艺中，基本电流镜的输出电阻$r_o$可能只有几十千欧，而且它的系统误差取决于$V_{DS2}$。把$M_2$的漏极保持在固定电压——也就是给它加共源共栅——就能同时解决这两个问题。

### 共源共栅电流镜

在$M_2$上叠一只共源共栅晶体管$M_4$，并在参考支路中用叠在$M_1$上的第二只二极管连接晶体管$M_3$产生它的栅极电压。于是$M_2$的漏极处于$V_{GS1} + V_{GS3} - V_{GS4} = V_{GS1}$（若$M_3$与$M_4$匹配），恰好等于$V_{DS1}$，所以系统的$\lambda$误差消失，而输出电阻就是共源共栅结构的输出电阻（[[electronics-1/multistage-amplifiers#thm-cascode]]）：

$$
R_O \approx g_{m4}r_{o4}\,r_{o2}.
$$ {#eq-cascode-mirror}

代价是顺从范围。输出晶体管$M_4$的栅极处于$2V_{GS} = 2V_{th} + 2V_{OV}$，只有在$V_O \ge V_{G4} - V_{th} = V_{th} + 2V_{OV}$时才保持饱和。取$V_{th} = 0.5\,\mathrm{V}$、$V_{OV} = 0.2\,\mathrm{V}$，这是$0.9\,\mathrm{V}$，而基本电流镜只要$0.2\,\mathrm{V}$——在$1.2\,\mathrm{V}$电源下这是严重的损失。单独产生共源共栅栅极电压，使其为$V_{th} + 2V_{OV}$而不是$2V_{th} + 2V_{OV}$，就能收回$V_{th}$的电压余量；这种**低压**或**宽摆幅**共源共栅电流镜的最低输出电压为$2V_{OV}$，是现代CMOS中的标准做法。

### 威尔逊电流镜

**威尔逊电流镜**改用反馈。在BJT版本中，参考电流流入一个节点，该节点把$Q_1$的集电极与输出晶体管$Q_3$的基极连在一起。$Q_3$的发射极接到二极管连接的$Q_2$，$Q_2$与$Q_1$共用基极，输出为$Q_3$的集电极。若输出电流试图增大，$Q_2$中的电流随之增大，$Q_1$中被镜像的电流也增大，$Q_1$于是把$Q_3$的基极拉低，抵抗这一变化。其结果（在[[#exr-wilson]]中推导）是基极电流误差只有约$2/\beta^2$，输出电阻约为$\beta r_o/2$。MOSFET威尔逊电流镜也有使用，通常加第四只晶体管以使各漏极电压相等。

### 威德拉电流源

有时我们需要一个**小**电流——几微安——而基本电流镜需要一只大电阻才能产生它。威德拉（Bob Widlar）的解决办法是在BJT电流镜输出晶体管的发射极中加一只电阻$R_E$。

::: theorem 威德拉电流源 {#thm-widlar}
在威德拉电流源（BJT匹配，$\beta \gg 1$）中，二极管连接的$Q_1$中的参考电流为$I_{\text{REF}}$，$Q_2$的发射极中有电阻$R_E$，输出电流$I_O$满足

$$
I_OR_E = V_T\ln\frac{I_{\text{REF}}}{I_O}.
$$ {#eq-widlar}

其输出电阻近似为$r_{o2}\bigl[1 + g_{m2}(R_E\parallel r_{\pi2})\bigr]$。
:::

::: proof
两个基极相连，$Q_1$的发射极接地，所以沿基极–发射极回路列KVL得$V_{BE1} = V_{BE2} + I_OR_E$（取$I_{E2} \approx I_O$）。对每只晶体管有$V_{BE} = V_T\ln(I_C/I_S)$，故$V_{BE1} - V_{BE2} = V_T\ln(I_{\text{REF}}/I_O)$。输出电阻就是带发射极负反馈的BJT的输出电阻，与[[electronics-1/multistage-amplifiers]]中的BJT共射共基结构相同。
:::

这个方程对$I_O$是超越方程，但设计问题——给定$I_{\text{REF}}$和$I_O$，求$R_E$——是显式的。

::: example 设计威德拉电流源 {#ex-widlar}
由$5\,\mathrm{V}$电源，用$I_{\text{REF}} = 1\,\mathrm{mA}$的威德拉电流源产生$I_O = 10\,\mathrm{\mu A}$。把总电阻与基本电流镜相比较。求$\beta = 100$、$V_A = 100\,\mathrm{V}$时的输出电阻。
::: solution
由[[#eq-widlar]]，$R_E = (V_T/I_O)\ln(I_{\text{REF}}/I_O) = (0.026/10^{-5})\ln100 = 2600\times4.605 = 11.97\,\mathrm{k\Omega}$。参考电阻为$(5 - 0.7)/1\,\mathrm{mA} = 4.3\,\mathrm{k\Omega}$，总计约$16.3\,\mathrm{k\Omega}$。基本电流镜在$10\,\mathrm{\mu A}$下需要$(5 - 0.7)/10\,\mathrm{\mu A} = 430\,\mathrm{k\Omega}$——电阻面积超过二十五倍。

在$10\,\mathrm{\mu A}$下：$g_{m2} = 0.385\,\mathrm{mS}$，$r_{\pi2} = 260\,\mathrm{k\Omega}$，$r_{o2} = 10\,\mathrm{M\Omega}$。于是$R_E\parallel r_{\pi2} = 11.4\,\mathrm{k\Omega}$，$R_O = 10\,\mathrm{M\Omega}\times(1 + 0.385\times11.4) = 54\,\mathrm{M\Omega}$。发射极电阻还使输出电阻提高了五倍。
:::
:::

::: widget plot
f: 1000*0.026*ln(Iref/x)/x
x: 1, 100
y: 0, 60
sliders: Iref=1000:200:5000:10
labels: R_E\ (\mathrm{k\Omega})
caption: 威德拉电流源：由参考电流$I_{\text{REF}}$（μA，滑块）得到输出电流$I_O$（μA，横轴）所需的发射极电阻$R_E$（kΩ）。反过来读图，可求出给定$R_E$下的$I_O$。所需电阻大致按$1/I_O$增长，但比普通电阻所需的$V_{CC}/I_O$慢得多；而且$I_O$只对数地依赖于$I_{\text{REF}}$，所以这种电流源也能很好地抑制电源变化。
:::

::: warning 电流镜需要电压余量和启动
只有当输出晶体管处于饱和区（MOSFET）或放大区（BJT）时，电流镜才是电流源。若接到一个升得太靠近电源轨、或降到顺从电压以下的节点上，它就悄无声息地变成一只电阻，电路的偏置随之崩溃。要在整个信号摆幅内仿真或计算每个电流镜输出端的电压。第二个陷阱是，某些自偏置基准电路（例如两个电流镜相互供电的与电源无关的基准）有两个稳定状态，其中一个电流为零；它们需要一个**启动电路**来离开这一状态。
:::

## 电流源用作有源负载

带电阻负载的CS级的增益为$-g_mR_D = -2V_{R_D}/V_{OV}$（[[electronics-1/mosfet-circuits#eq-cs-gain]]）：高增益需要$R_D$上有大的直流压降。把$R_D$换成一个PMOS电流源——一个PMOS电流镜的输出——所需的直流压降就只是电流源的顺从电压，而它的增量电阻$r_{op}$很大。**有源负载**使增益为

$$
A_v = -g_{m1}(r_{o1}\parallel r_{o2}),
$$ {#eq-active-load}

若两个输出电阻相等，它就是本征增益的一半。

::: example 带有源负载的CS级 {#ex-active-load}
一个NMOS CS级偏置在$I_D = 100\,\mathrm{\mu A}$、$V_{OV} = 0.2\,\mathrm{V}$，以PMOS电流镜为负载；两只晶体管都有$\lambda = 0.1\,\mathrm{V^{-1}}$。求增益，以及用电阻负载得到相同增益所需的电阻和直流压降。
::: solution
$g_{m1} = 2\times0.1/0.2 = 1\,\mathrm{mS}$，$r_{o1} = r_{o2} = 1/(0.1\times10^{-4}) = 100\,\mathrm{k\Omega}$。由[[#eq-active-load]]，$A_v = -10^{-3}\times50\,\mathrm{k\Omega} = -50$。电阻负载需要$R_D\parallel r_{o1} = 50\,\mathrm{k\Omega}$，即$R_D = 100\,\mathrm{k\Omega}$，直流压降为$100\,\mathrm{\mu A}\times100\,\mathrm{k\Omega} = 10\,\mathrm{V}$——在$1.8\,\mathrm{V}$电源下不可能。有源负载以大约$0.3\,\mathrm{V}$的压降给出相同的增益。
:::
:::

问题在于，在我们简单模型的层面上，带有源负载的级的输出直流电压是不确定的：它是NMOS电流（由$V_{GS1}$设定）恰好等于PMOS电流（由其电流镜设定）时的电压，而由于两者都几乎是平的，一点微小的失配就会使输出从一个电源轨跑到另一个电源轨。实践中，带有源负载的级总是放在反馈环路之内，或以差分方式使用并配以共模反馈，由此设定其直流电平（[[electronics-1/differential-amplifiers]]，[[electronics-2/operational-amplifier-design]]）。

::: quiz
在[[#ex-active-load]]中，把PMOS电流镜换成输出电阻为$5\,\mathrm{M\Omega}$的PMOS共源共栅电流源。新的增益大约是多少？
- [ ] $-5000$
- [x] $-98$
- [ ] $-50$
- [ ] $-2500$
::: solution
输出节点现在看到$r_{o1}\parallel5\,\mathrm{M\Omega} = 100\parallel5000\,\mathrm{k\Omega} = 98\,\mathrm{k\Omega}$，所以$A_v = -1\,\mathrm{mS}\times98\,\mathrm{k\Omega} = -98$。增益受输出端两个电阻中较小者的限制，现在是$r_{o1}$。要接近$-2500$，放大晶体管和负载都必须加共源共栅，就像[[electronics-1/multistage-amplifiers#ex-cascode]]中那样。
:::
:::

## 集成电路的偏置

一块芯片通常有一个**主基准**，即一个由电阻（为了精度常在片外）、由加在电阻上的带隙电压、或由与电源无关的自偏置环路设定的电流。由它出发，一个由NMOS和PMOS电流镜构成的网络把按比例缩放的副本分配给每一级：NMOS电流镜从节点**吸入**电流，PMOS电流镜向节点**输出**电流，而由NMOS电流镜输出驱动的PMOS电流镜把电流沉转换为电流源。由于每个电流镜的比值都是单位晶体管个数之比，整个偏置网络随主电流按比例变化。许多设计有意使主电流与绝对温度成正比（PTAT），使双极型晶体管的$g_m = I_C/V_T$不随温度变化；或在CMOS中使用**恒定$g_m$**偏置电路，使$g_m$与一只电阻的电导成正比。

::: example 规划偏置网络 {#ex-bias-network}
一块芯片的主基准电流$10\,\mathrm{\mu A}$流入一只二极管连接的NMOS单位晶体管$M_R$。只用由单位晶体管构成的NMOS和PMOS电流镜，提供：(a) 差分对尾部所需的$40\,\mathrm{\mu A}$电流沉；(b) 电平移位器所需的$20\,\mathrm{\mu A}$电流源；(c) 输出级所需的$100\,\mathrm{\mu A}$电流源。给出每只晶体管的单位个数，以及偏置网络从电源取用的总电流。
::: solution
(a) 一只与$M_R$共用栅极、由**4个单位**构成的NMOS输出晶体管吸入$40\,\mathrm{\mu A}$。

(b)、(c) 电流源必须是PMOS。做一只**2个单位**的NMOS输出，从一只**1个单位**的二极管连接PMOS $M_P$吸入$20\,\mathrm{\mu A}$（PMOS单位单独确定尺寸，例如做得更宽以得到相近的过驱动电压）。与$M_P$共用栅极的PMOS输出，**1个单位**的输出$20\,\mathrm{\mu A}$，**5个单位**的输出$100\,\mathrm{\mu A}$。

**电源电流。**有用电流总计$40 + 20 + 100 = 160\,\mathrm{\mu A}$；开销是基准本身（$10\,\mathrm{\mu A}$）和NMOS–PMOS连接中的$20\,\mathrm{\mu A}$，共$30\,\mathrm{\mu A}$，所以从电源流出$190\,\mathrm{\mu A}$。更小的连接电流（一个NMOS单位和一个1单位的PMOS二极管，给出$10\,\mathrm{\mu A}$，PMOS输出用2个和10个单位）可以节省$10\,\mathrm{\mu A}$，代价是更大的电流镜比值，它会放大二极管晶体管的失配和噪声。每个输出的精度只在其$V_{DS}$接近其二极管晶体管的$V_{DS}$的程度上成立；不接近的地方就使用共源共栅输出。
:::
:::

::: application 电流舵DAC
一个具有许多二进制加权输出——$1$、$2$、$4$、…、$2^{N-1}$个单位晶体管——的电流镜，每个输出上有一个开关，把它的电流引向输出端或一个虚设节点，这就是**电流舵数模转换器**。它的线性度由[[#eq-mismatch]]的失配决定，这就是单位晶体管做得很大、偏置在高过驱动电压下、并按共质心阵列布局的原因。截至2026年，这类DAC在每秒数吉采样的采样率下可达14–16位，是无线基站中标准的发射DAC（[[electronics-2/data-converters]]）。
:::

::: history
电流镜随最早的单片模拟电路一同出现。威德拉（Bob Widlar）在仙童公司1964–1965年的μA702和μA709运算放大器中使用了二极管连接晶体管和以他命名的发射极负反馈电流源，并在1965年一篇关于单片运算放大器设计方法的论文中描述了这一技术。泰克公司的威尔逊（George Wilson）于1968年发表了他的三晶体管电流镜。飞利浦的佩尔格罗姆（Marcel Pelgrom）及其同事在1989年的论文中量化了失配对模拟CMOS的重要性，该文表明两只晶体管阈值之差的标准差与栅面积的平方根成反比。
:::

## 后续内容

电流镜在电子学的其余部分无处不在。[[electronics-1/differential-amplifiers]]中的差分对由电流镜提供尾电流偏置，并用电流镜作为有源负载，把其差分输出转换为单端输出。[[electronics-2/operational-amplifier-design]]中的折叠式共源共栅和两级运算放大器几乎只由电流镜、共源共栅结构和差分对构成。电流舵DAC、带隙基准以及每一块模拟芯片的偏置网络（[[electronics-2/data-converters]]）都是电流镜电路；而电流镜晶体管的噪声常常是放大器噪声的一大部分（[[electronics-2/electronic-noise]]）。

::: summary
- 电流源由它的电流、输出电阻和顺从范围（它能工作的电压范围）来表征。
- 基本MOSFET电流镜按$(W/L)_2/(W/L)_1$缩放并复制参考电流，与$V_{th}$和$k_n'$无关；它的输出电阻为$r_o$，顺从电压为$V_{OV}$，系统误差$\approx\lambda(V_{DS2} - V_{GS})$。
- BJT电流镜按发射极面积比$m$缩放，基极电流误差为$(1 + m)/\beta$，用β辅助管或威尔逊电流镜可减小到约$2/\beta^2$。
- 随机失配给出$\Delta I/I \approx \Delta k/k - 2\Delta V_{th}/V_{OV}$，所以电流镜使用大器件和大过驱动电压。
- 共源共栅电流镜把输出电阻提高到$\approx g_mr_o^2$，代价是顺从范围（$V_{th} + 2V_{OV}$，宽摆幅版本为$2V_{OV}$）。
- 威德拉电流源$I_OR_E = V_T\ln(I_{\text{REF}}/I_O)$用小电阻产生小电流。
- 电流源（有源）负载使CS级无需大的直流压降就获得增益$-g_m(r_{o1}\parallel r_{o2})$，但其输出直流电平必须由反馈来设定。
:::

## 习题

::: exercise 按比例缩放的电流镜 {level=1 check="8e-5"}
一个NMOS电流镜$(W/L)_2 = 4(W/L)_1$，$I_{\text{REF}} = 20\,\mathrm{\mu A}$。忽略沟道长度调制，求$I_O$（以安计）。
::: solution
$I_O = 4\times20 = 80\,\mathrm{\mu A}$。
:::
:::

::: exercise 基极电流误差 {level=1 check="1/(1+2/50)"}
一个1:1 BJT电流镜$\beta = 50$。求$I_O/I_{\text{REF}}$。
::: solution
由[[#eq-bjt-mirror]]，取$m = 1$，$I_O/I_{\text{REF}} = 1/(1 + 2/50) = 0.962$。
:::
:::

::: exercise 输出电阻 {level=1 check="250e3"}
一只$V_A = 50\,\mathrm{V}$的BJT电流镜输出晶体管承载$0.2\,\mathrm{mA}$。求它的输出电阻（以欧计）。
::: solution
$R_O = r_o = V_A/I_O = 50/0.2\times10^{-3} = 250\,\mathrm{k\Omega}$。
:::
:::

::: exercise 确定参考电阻 {level=2 check="(1.8-0.6-sqrt(0.1))/50e-6"}
一只$k_n = 1\,\mathrm{mA/V^2}$、$V_{th} = 0.6\,\mathrm{V}$的二极管连接NMOS由$V_{DD} = 1.8\,\mathrm{V}$经$R$供电。求使$I_{\text{REF}} = 50\,\mathrm{\mu A}$的$R$（以欧计）。
::: solution
$V_{OV} = \sqrt{2\times50\times10^{-6}/10^{-3}} = 0.316\,\mathrm{V}$，$V_{GS} = 0.916\,\mathrm{V}$，$R = (1.8 - 0.916)/50\,\mathrm{\mu A} = 17.7\,\mathrm{k\Omega}$。
:::
:::

::: exercise 分析威德拉电流源 {level=2 check="1.7448e-5"}
一个威德拉电流源$I_{\text{REF}} = 0.5\,\mathrm{mA}$，$R_E = 5\,\mathrm{k\Omega}$。用迭代法求$I_O$（以安计，$V_T = 26\,\mathrm{mV}$）。
::: hint
从$10\,\mathrm{\mu A}$出发，迭代$I_O \leftarrow (V_T/R_E)\ln(I_{\text{REF}}/I_O)$。
:::
::: solution
从$10\,\mathrm{\mu A}$出发：$I_O = (0.026/5000)\ln50 = 20.3\,\mathrm{\mu A}$；然后$(5.2\,\mathrm{\mu A})\ln(24.6) = 16.7\,\mathrm{\mu A}$；然后$17.7$、$17.4$、$17.45\,\mathrm{\mu A}$，收敛于$I_O = 17.4\,\mathrm{\mu A}$（检验：$17.45\,\mathrm{\mu A}\times5\,\mathrm{k\Omega} = 87.2\,\mathrm{mV} = 0.026\ln(500/17.45)$）。由于对数变化缓慢，迭代收敛；牛顿法会收敛得更快。
:::
:::

::: exercise 有源负载下的增益 {level=2 check="-2e-3*(50e3*40e3/90e3)"}
一个$g_m = 2\,\mathrm{mS}$、$r_{on} = 50\,\mathrm{k\Omega}$的CS级以$r_{op} = 40\,\mathrm{k\Omega}$的PMOS电流源为负载。求电压增益。
::: solution
$A_v = -g_m(r_{on}\parallel r_{op}) = -2\times10^{-3}\times22.2\,\mathrm{k\Omega} = -44.4$。
:::
:::

::: exercise 多输出BJT电流镜 {level=2 check="1e-3/1.05"}
一只BJT参考晶体管（$I_{\text{REF}} = 1\,\mathrm{mA}$，$\beta = 100$）驱动四只相同的输出晶体管，均为1:1，不带β辅助管。求每个输出电流（以安计）。若有β辅助管，结果又如何？
::: solution
五个基极电流：$I_{\text{REF}} = I_C(1 + 5/100)$，所以$I_O = 1/1.05 = 0.952\,\mathrm{mA}$。有β辅助管时，参考电流只需提供$5I_C/(\beta(\beta + 1))$：$I_O = 1/(1 + 5/10\,100) = 0.9995\,\mathrm{mA}$。
:::
:::

::: exercise 共源共栅电流镜的输出电阻与顺从范围 {level=3}
对共源共栅电流镜，证明当$M_3$、$M_4$与$M_1$、$M_2$匹配时，输出电阻为$r_{o2} + r_{o4} + g_{m4}r_{o4}r_{o2}$，最低输出电压为$V_{th} + 2V_{OV}$。对$g_m = 1\,\mathrm{mS}$、$r_o = 100\,\mathrm{k\Omega}$、$V_{th} = 0.5\,\mathrm{V}$、$V_{OV} = 0.2\,\mathrm{V}$计算两者。
::: solution
对小信号而言，$M_2$和$M_4$的栅极处于固定电压（它们只由参考支路驱动），所以从输出端看进去的是源极中接有$r_{o2}$的$M_4$的漏极：由[[electronics-1/small-signal-amplifiers#exr-rout-degen]]中的负反馈结果，$R_O = r_{o2} + r_{o4} + g_{m4}r_{o4}r_{o2}$。数值上$R_O = 100 + 100 + 10^{-3}\times10^{5}\times10^{5}\,\Omega = 10.2\,\mathrm{M\Omega}$。对顺从范围，$M_4$的栅极处于$V_{GS1} + V_{GS3} = 2(V_{th} + V_{OV})$；当$V_O \ge V_{G4} - V_{th} = V_{th} + 2V_{OV} = 0.9\,\mathrm{V}$时$M_4$饱和。（它的源极处于$V_{G4} - V_{GS4} = V_{th} + V_{OV}$，这也使$M_2$以$V_{th}$的余量保持饱和，这正是这一简单版本所浪费的电压余量。）
:::
:::

::: exercise 失配 {level=3 check="0.02 + 2*0.003/0.25"}
两只偏置在$V_{OV} = 0.25\,\mathrm{V}$的电流镜晶体管，$k_n$失配$2\,\%$，$V_{th}$失配$3\,\mathrm{mV}$，两者方向相加。推导[[#eq-mismatch]]，并求最坏情况下的电流相对误差。
::: solution
由$I = \tfrac12k(V_{GS} - V_{th})^2$且$V_{GS}$固定，$\mathrm{d}I = \tfrac12V_{OV}^2\,\mathrm{d}k - kV_{OV}\,\mathrm{d}V_{th}$，所以$\mathrm{d}I/I = \mathrm{d}k/k - 2\,\mathrm{d}V_{th}/V_{OV}$。最坏情况：$0.02 + 2\times0.003/0.25 = 0.02 + 0.024 = 0.044$，即$4.4\,\%$的误差。把过驱动电压加倍到$0.5\,\mathrm{V}$会使阈值项降到$1.2\,\%$；把栅面积变为四倍会使两项都减半。
:::
:::

::: exercise 威尔逊电流镜 {#exr-wilson level=3}
在BJT威尔逊电流镜中，$I_{\text{REF}}$流入连接$Q_1$集电极与$Q_3$基极的节点；$Q_3$的发射极接$Q_2$的集电极，$Q_2$是二极管连接的，与$Q_1$共用基极；$Q_1$和$Q_2$的发射极都接地，输出为$Q_3$的集电极。所有晶体管匹配，电流增益为$\beta$。证明

$$
\frac{I_O}{I_{\text{REF}}} = 1 - \frac{2}{\beta^2 + 2\beta + 2}.
$$
::: hint
设$I_{C1} = I_{C2} = I$。$Q_3$的发射极电流提供$I$加上$Q_1$和$Q_2$的两个基极电流。
:::
::: solution
$Q_1$与$Q_2$共用$V_{BE}$，所以$I_{C1} = I_{C2} = I$。$Q_3$的发射极电流为$I_{E3} = I + 2I/\beta = I(\beta + 2)/\beta$，所以$I_O = I_{C3} = \frac{\beta}{\beta + 1}I_{E3} = I\frac{\beta + 2}{\beta + 1}$，$I_{B3} = I_{E3}/(\beta + 1) = I\frac{\beta + 2}{\beta(\beta + 1)}$。在输入节点列KCL：$I_{\text{REF}} = I_{C1} + I_{B3} = I\left(1 + \frac{\beta + 2}{\beta(\beta + 1)}\right) = I\frac{\beta^2 + 2\beta + 2}{\beta(\beta + 1)}$。两式相除，

$$
\frac{I_O}{I_{\text{REF}}} = \frac{\beta(\beta + 2)}{\beta^2 + 2\beta + 2} = 1 - \frac{2}{\beta^2 + 2\beta + 2}.
$$

对$\beta = 100$，误差为$2/10\,202 = 0.02\,\%$，比基本电流镜的$2\,\%$小一百倍。
:::
:::
