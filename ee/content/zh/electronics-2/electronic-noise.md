在什么都不接的情况下把放大器的音量调大，你会听到一种轻柔的嘶嘶声。它不是干扰，也无法用屏蔽消除：它是电阻和晶体管自身中电子的声音——它们被热扰动推挤，并以离散的电荷包到达。这种**电子噪声**设定了一个底限，任何低于它的信号都无法检测。它决定了接收机能收到多微弱的电台、心电图能看到多小的心跳、数据转换器能提供多少有效位（[[electronics-2/data-converters]]），以及深空探测器在多远处还能被听到。1965年，彭齐亚斯（Arno Penzias）和威尔逊（Robert Wilson）在追查一台射电天线噪声中无法解释的$3.5\,\mathrm{K}$额外部分时，发现那是宇宙微波背景辐射。

本章定量地处理噪声。我们用**功率谱密度**描述随机信号，并学习噪声功率如何相加、如何通过滤波器。我们推导两种基本机制——**热噪声**$4kTR$和**散粒噪声**$2qI$——并认识经验性的**闪烁**（$1/f$）噪声。然后建立二极管、BJT和MOSFET的噪声模型，用两个等效输入源$e_n$和$i_n$表示整个放大器，定义**噪声系数**，求出使其最小的信号源电阻，并用**弗里斯公式**处理级联各级。概率概念只是轻度使用；方差和正态分布见[数学图谱：概率](/a/maths/lesson.php?c=probability&l=continuous-random-variables)，随机过程的完整理论见[[random-signals]]。

## 噪声的描述

噪声电压$v_n(t)$是一个均值为零的随机信号。其大小用**均方**值$\overline{v_n^2}$（一个功率，单位$\mathrm{V^2}$）或**有效值**$\sqrt{\overline{v_n^2}}$来衡量。这一功率在频率上如何分布由谱密度描述。

::: definition 噪声谱密度 {#def-psd}
噪声电压的（单边）**功率谱密度**$S_v(f)$（单位$\mathrm{V^2/Hz}$）的定义是：在$f$附近窄带$\Delta f$内的均方噪声为$S_v(f)\,\Delta f$，而总均方噪声为

$$
\overline{v_n^2} = \int_0^\infty S_v(f)\,\mathrm{d}f.
$$ {#eq-psd}

其平方根，即**噪声密度**$e_n = \sqrt{S_v}$，以$\mathrm{nV/\sqrt{Hz}}$表示；电流噪声$i_n$以$\mathrm{pA/\sqrt{Hz}}$表示。密度不随频率变化的噪声称为**白**噪声。
:::

三条规则几乎能完成全部工作。

- **不相关的噪声源按功率相加。**若$v_1$和$v_2$相互独立，则$\overline{(v_1 + v_2)^2} = \overline{v_1^2} + \overline{v_2^2}$，因为交叉项$2\overline{v_1v_2}$的平均值为零。有效值像直角三角形的边那样相加：$3\,\mathrm{nV/\sqrt{Hz}}$和$4\,\mathrm{nV/\sqrt{Hz}}$合成$5$。
- **滤波。**密度为$S_{in}(f)$的噪声通过线性系统$H(j2\pi f)$后，密度变为$S_{out}(f) = \abs{H}^2S_{in}(f)$。
- **高斯幅度。**由许多独立小贡献组成的噪声具有正态的幅度分布（由中心极限定理）。其峰峰值并不固定，但有$99.9\,\%$的时间位于$\pm3.3\sigma$之内（跨度为$6.6$倍有效值）。

::: widget distribution
dist: normal
params: mu=0, sigma=1
a: -3.3
b: 3.3
caption: 有效值为1的高斯噪声的幅度分布。阴影区域$\pm3.3$倍有效值包含$99.9\,\%$的样本；这就是数据手册把有效值噪声乘以约$6.6$换算成“峰峰值”噪声的原因。移动$a$和$b$，看看噪声超过$\pm4$倍有效值是多么罕见，但要注意这永远不是不可能的。
:::

::: theorem 单极点滤波器的噪声带宽 {#thm-enbw}
峰值增益为$H_0$的滤波器的**等效噪声带宽**$B_n$，是通过相同白噪声功率、增益为$H_0$的理想矩形滤波器的宽度：$B_n = \int_0^\infty\abs{H(j2\pi f)}^2\,\mathrm{d}f\,/H_0^2$。对$3\,\mathrm{dB}$频率为$f_c$的单极点低通滤波器，

$$
B_n = \frac{\pi}{2}f_c = 1.57f_c.
$$ {#eq-enbw}
:::

::: proof
对$\abs{H}^2 = 1/(1 + (f/f_c)^2)$，$\int_0^\infty\mathrm{d}f/(1 + f^2/f_c^2) = f_c[\arctan(f/f_c)]_0^\infty = f_c\pi/2$。
:::

二阶巴特沃斯低通滤波器的$B_n = 1.11f_c$；更陡的滤波器趋近于$f_c$。密度为$e_n$的白噪声通过噪声带宽为$B_n$的滤波器，输出有效值为$H_0e_n\sqrt{B_n}$。

::: warning 密度需要配上带宽
以$\mathrm{nV/\sqrt{Hz}}$表示的噪声密度不是电压。要求有效值噪声电压，应把密度乘以噪声带宽——而不是$3\,\mathrm{dB}$带宽——的平方根，并且对独立的噪声源总是把**功率**相加，绝不把有效值电压相加。一个常见的失误是把“$20\,\mathrm{kHz}$内的$10\,\mathrm{nV/\sqrt{Hz}}$”说成$200\,\mathrm{\mu V}$，而正确值是$10\,\mathrm{nV}\times\sqrt{20\,000} = 1.41\,\mu\mathrm{V}$。
:::

## 热噪声

电阻中的自由电子带着热能随机运动。在任一瞬间，朝一个方向运动的电子都比朝另一个方向的略多，电阻的开路电压因而起伏。这种起伏只取决于电阻和温度。

::: theorem 约翰逊–奈奎斯特热噪声 {#thm-thermal}
处于绝对温度$T$的电阻$R$，相当于一个无噪声电阻串联一个单边密度为

$$
\overline{v_n^2} = 4kTR\,\Delta f
$$ {#eq-thermal}

的噪声电压源，或等价地并联一个噪声电流源$\overline{i_n^2} = 4kT\Delta f/R$，其中$k = 1.381\times10^{-23}\,\mathrm{J/K}$是玻尔兹曼常数。在室温下，这一噪声直到$kT/h \approx 6\,\mathrm{THz}$量级的频率都是白的，其幅度服从高斯分布。
:::

::: proof
我们给出基于能量均分的论证。把$R$跨接在电容$C$两端。在热平衡时，电容作为只有一个二次能量项的系统，其平均储能为$\tfrac12C\overline{v_C^2} = \tfrac12kT$（能量均分），所以

$$
\overline{v_C^2} = \frac{kT}{C}.
$$

设电阻的噪声是密度为$S$的白噪声。$RC$电路是一个$f_c = 1/(2\pi RC)$的单极点低通滤波器，所以由[[#thm-enbw]]，

$$
\overline{v_C^2} = S\cdot\frac{\pi}{2}\cdot\frac{1}{2\pi RC} = \frac{S}{4RC}.
$$

令两个表达式相等得$S = 4kTR$。诺顿形式由除以$R^2$得到。（奈奎斯特1928年用两端端接的传输线所作的推导，还给出了使噪声在$kT/h$以上下降的量子修正。）
:::

在$300\,\mathrm{K}$下值得记住的数字：$1\,\mathrm{k\Omega}$电阻的$e_n = 4.07\,\mathrm{nV/\sqrt{Hz}}$，密度按$\sqrt R$缩放：$50\,\Omega$为$0.91\,\mathrm{nV/\sqrt{Hz}}$，$1\,\mathrm{M\Omega}$为$129\,\mathrm{nV/\sqrt{Hz}}$。电阻能向匹配负载输出的资用噪声功率为$\overline{v_n^2}/(4R) = kT\Delta f$，与$R$无关：在$290\,\mathrm{K}$下为$-174\,\mathrm{dBm/Hz}$，即射频工程中著名的本底噪声。

::: corollary kT/C噪声 {#cor-ktc}
经任意电阻性开关充电然后断开的电容$C$，保持一个均方值为$kT/C$的随机电压，与电阻无关。
:::

::: proof
这正是[[#thm-thermal]]证明中的中间结果：更大的$R$给出更大的噪声密度，但带宽按比例减小，二者相互抵消。开关断开时，那一瞬间的电压被冻结。
:::

在$300\,\mathrm{K}$下，$1\,\mathrm{pF}$的采样电容保持$\sqrt{kT/C} = 64\,\mu\mathrm{V}$有效值；$10\,\mathrm{fF}$的电容为$644\,\mu\mathrm{V}$。这就是高分辨率ADC的采样电容（[[electronics-2/data-converters#ex-track-hold]]）和图像传感器的像素不能做得任意小的原因。

::: example 一定带宽内电阻的噪声 {#ex-resistor}
一个处于$300\,\mathrm{K}$的$10\,\mathrm{k\Omega}$电阻后接一个带宽为$20\,\mathrm{kHz}$（矩形）的理想放大器。求有效值噪声电压及其近似峰峰值。若带宽改由$f_c = 20\,\mathrm{kHz}$的单极点滤波器设定，有效值噪声是多少？
::: solution
$e_n = \sqrt{4kTR} = \sqrt{4\times1.381\times10^{-23}\times300\times10^4} = 12.9\,\mathrm{nV/\sqrt{Hz}}$。在$20\,\mathrm{kHz}$内：$12.9\,\mathrm{nV}\times\sqrt{2\times10^4} = 1.82\,\mu\mathrm{V}$有效值，峰峰值约$12\,\mu\mathrm{V}$（$6.6$倍有效值）。采用单极点滤波器时，噪声带宽为$1.57\times20\,\mathrm{kHz} = 31.4\,\mathrm{kHz}$，得$2.28\,\mu\mathrm{V}$有效值。
:::
:::

## 散粒噪声与闪烁噪声

### 散粒噪声

越过势垒——二极管的结或BJT的基极–发射极结——的电流，由在随机、独立的时刻到达的单个电子组成。电流像雨点落在屋顶上一样围绕其均值起伏。

::: theorem 散粒噪声 {#thm-shot}
由电荷为$q$的独立载流子越过势垒形成的直流电流$I$，携带一个单边密度为

$$
\overline{i_n^2} = 2qI\,\Delta f
$$ {#eq-shot}

的白噪声电流，其中$q = 1.602\times10^{-19}\,\mathrm{C}$，直到与载流子渡越时间的倒数相当的频率。
:::

::: proof
**证明概要。**把电流建模为在速率为$\lambda = I/q$的泊松过程的时刻$t_k$处的一串冲激$q\,\delta(t - t_k)$。由坎贝尔（Campbell）定理，这样一串冲激的起伏具有等于$\lambda q^2 = qI$的双边谱密度，只要每个脉冲远短于所关心的周期，它就是平坦的。单边密度是其两倍，即$2qI$。完整的论述见Papoulis的《概率、随机变量与随机过程》（Probability, Random Variables and Stochastic Processes），或[[random-signals]]。
:::

$1\,\mathrm{mA}$的电流携带$17.9\,\mathrm{pA/\sqrt{Hz}}$的散粒噪声，$1\,\mu\mathrm{A}$携带$0.57\,\mathrm{pA/\sqrt{Hz}}$。**相对**噪声随电流增大而下降（每根号赫兹$\sqrt{2q/I}$），所以散粒噪声对小电流最为重要：光电二极管、BJT的基极电流、JFET栅极的漏电流。普通电阻或金属导线中的电流，其载流子并非独立地越过势垒，因而表现出热噪声而没有散粒噪声。

### 闪烁噪声

几乎每种电子器件还表现出一种在低频处密度升高的噪声，大致按$1/f$变化。在MOSFET中，它主要是由栅氧化层界面处的缺陷俘获和释放载流子引起的；在电阻中，它取决于材料（碳膜合成电阻和厚膜电阻比金属膜或线绕电阻噪声大得多）。它称为**闪烁噪声**或**$1/f$噪声**，用经验公式描述：

$$
S_v(f) = e_{nw}^2\left(1 + \frac{f_c}{f}\right),
$$ {#eq-flicker}

其中$e_{nw}$是白噪声密度，$f_c$是**$1/f$转角频率**，在该频率处两种贡献相等。对MOSFET，等效输入闪烁噪声密度约为$K/(C_{ox}WLf)$，$K$为工艺常数：它随栅面积增大而下降。典型的转角频率对双极型运放为几赫到$100\,\mathrm{Hz}$，对小尺寸CMOS器件为$1$–$100\,\mathrm{kHz}$。

::: widget plot
f: log10(e*sqrt(1 + 10^c/10^x)); log10(e) + 0*x
x: -1, 6
y: 0, 4
sliders: e=10:1:30:0.5; c=3:0:5:0.1
labels: \log_{10}(e_n\ /\ \mathrm{nV/\sqrt{Hz}}); \text{白噪声底}
caption: 输入噪声密度（对数刻度）随$x = \log_{10}(f/\mathrm{Hz})$的变化，白噪声密度为$e$（单位$\mathrm{nV/\sqrt{Hz}}$），$1/f$转角频率为$f_c = 10^c\,\mathrm{Hz}$（滑块）。在转角以下，密度以每十倍频程$10\,\mathrm{dB}$上升（在这种幅度取对数的刻度上斜率为$-\tfrac12$）。把转角提高到小尺寸CMOS器件典型的$100\,\mathrm{kHz}$，整个音频频带都被闪烁噪声主导。
:::

闪烁噪声有一个令人不快的性质：$f_1$与$f_2$之间的均方噪声为$e_{nw}^2f_c\ln(f_2/f_1)$，每个十倍频程都相同。它永远不会随着测量时间加长而“平均掉”，这就是精密直流测量使用**斩波**和**自动调零**放大器的原因——它们在放大之前把信号移离直流。

::: example 运放的低频噪声 {#ex-flicker}
某运放的白输入噪声密度为$10\,\mathrm{nV/\sqrt{Hz}}$，$1/f$转角频率为$1\,\mathrm{kHz}$。求其在$0.1$–$10\,\mathrm{Hz}$频带——数据手册用来规定低频噪声的频带——内的有效值和峰峰值输入噪声。
::: solution
把[[#eq-flicker]]从$0.1$积分到$10\,\mathrm{Hz}$：

$$
\overline{v_n^2} = e_{nw}^2\Bigl[f_c\ln\frac{10}{0.1} + (10 - 0.1)\Bigr] = (10^{-8})^2\,[1000\times4.605 + 9.9] = 4.61\times10^{-13}\,\mathrm{V^2},
$$

所以有效值噪声为$0.679\,\mu\mathrm{V}$，几乎全是闪烁噪声，峰峰值约为$6.6\times0.679 = 4.5\,\mu\mathrm{V}$。一个没有$1/f$噪声、白噪声密度相同的零漂移运放，在这一频带内只有$10\,\mathrm{nV}\times\sqrt{9.9} = 31\,\mathrm{nV}$有效值。
:::
:::

## 器件的噪声模型

[[electronics-1/small-signal-amplifiers]]中的每个器件模型都添加了噪声源，每个噪声源都放在相应物理机制起作用的位置。

- **二极管**：与结并联的散粒噪声电流$2qI_D$（小信号电阻$r_d = V_T/I_D$不是热噪声源；其噪声是散粒噪声，恰好等于电阻$r_d$热噪声的一半）。
- **BJT**：从集电极到发射极的集电极散粒噪声$2qI_C$；从基极到发射极的基极散粒噪声$2qI_B$；与基极串联的基区扩展电阻的热噪声$4kTr_b$；以及基极电流中的闪烁分量。
- **MOSFET**：从漏极到源极的沟道热噪声$\overline{i_d^2} = 4kT\gamma g_m\,\Delta f$，对饱和区长沟道器件$\gamma = 2/3$，对短沟道器件约为$1$–$2$；以及闪烁噪声，通常表示为与栅极串联的电压源$K/(C_{ox}WLf)$。在低频，栅极只吸取其漏电流微小的散粒噪声。

折算到输入端，这些模型给出器件的等效输入噪声电压和电流。对MOSFET，把漏极电流噪声除以$g_m^2$：

$$
e_n^2 = \frac{4kT\gamma}{g_m} + \frac{K}{C_{ox}WLf}, \qquad i_n \approx 0 \text{ 在低频}.
$$ {#eq-mos-noise}

对BJT，利用$g_m = qI_C/(kT)$，集电极散粒噪声折算到基极为$2qI_C/g_m^2 = 2kT/g_m$：

$$
e_n^2 = 4kT\Bigl(r_b + \frac{1}{2g_m}\Bigr), \qquad i_n^2 = 2qI_B = \frac{2qI_C}{\beta}.
$$ {#eq-bjt-noise}

设计者可用的手段一目了然：**更大的$g_m$**（更大的偏置电流）降低电压噪声；对BJT它同时提高电流噪声，所以存在一个最佳值。$g_m = 1\,\mathrm{mS}$、$\gamma = 2/3$的MOSFET有$3.3\,\mathrm{nV/\sqrt{Hz}}$的白输入噪声；$I_C = 1\,\mathrm{mA}$的BJT有来自散粒噪声的$0.46\,\mathrm{nV/\sqrt{Hz}}$，加上来自$100\,\Omega$基极电阻的$1.29\,\mathrm{nV/\sqrt{Hz}}$。

::: quiz
一个MOSFET输入级被偏置在原漏极电流的四倍，过驱动电压不变（因此$W$也是四倍）。其白等效输入噪声电压密度如何变化？
- [ ] 不变，因为过驱动电压相同。
- [ ] 加倍，因为有更多电流产生噪声。
- [x] 减半，因为$g_m$是四倍，而$e_n \propto 1/\sqrt{g_m}$。
- [ ] 降为四分之一，因为$e_n \propto 1/g_m$。
::: solution
在过驱动电压固定时，$g_m = 2I_D/V_{ov}$与$I_D$成正比，所以变为四倍。由[[#eq-mos-noise]]，$e_n^2$的白噪声部分为$4kT\gamma/g_m$，降为四分之一，$e_n$降为一半。四倍大的栅面积还使闪烁噪声密度减半。低噪声是要以功耗和面积为代价的。
:::
:::

## 放大器噪声与噪声系数

一个完整的放大器，无论多么复杂，都可以用其输入端的两个噪声源来概括。

::: theorem 等效输入噪声源 {#thm-input-referred}
任何线性有噪声的二端口放大器，都等价于同一放大器变为无噪声后、在其输入端前加一个与输入串联的噪声电压源$e_n$和一个与输入并联的噪声电流源$i_n$。由电阻为$R_s$（自身有热噪声）的信号源驱动时，总等效输入噪声密度为

$$
e_{ni}^2 = e_n^2 + i_n^2R_s^2 + 4kTR_s,
$$ {#eq-total-input}

这里假定$e_n$与$i_n$不相关。
:::

::: proof
放大器的内部噪声源产生一定的输出噪声。输入短路（$R_s = 0$）时的输出噪声除以增益，定义了$e_n$：在输入短路时起作用的等效输入源只有串联电压源。输入开路（$R_s \to \infty$）时的输出噪声除以互阻增益，定义了$i_n$：在输入开路时只有并联电流源起作用。由线性，这两个源一起能对任意信号源阻抗再现输出噪声（若内部噪声源对二者都有部分贡献，则$e_n$与$i_n$相关，必须加上一个相关项）。接上信号源$R_s$时，$e_n$直接出现在输入端，$i_n$流过$R_s$给出$i_nR_s$，信号源贡献$4kTR_s$；三者按功率相加。
:::

### 噪声系数

::: definition 噪声因子与噪声系数 {#def-noise-figure}
在标准温度$T_0 = 290\,\mathrm{K}$下、信号源电阻为$R_s$时，放大器的**噪声因子**$F$是总输出噪声与放大器无噪声时应有的输出噪声之比：

$$
F = \frac{\mathrm{SNR}_{in}}{\mathrm{SNR}_{out}} = 1 + \frac{e_n^2 + i_n^2R_s^2}{4kT_0R_s}.
$$ {#eq-noise-figure}

**噪声系数**为$\mathrm{NF} = 10\log_{10}F\,\mathrm{dB}$。放大器的**噪声温度**为$T_e = (F - 1)T_0$：即信号源电阻必须升高到多高的温度，才能产生放大器所附加的噪声。
:::

噪声系数衡量放大器相对于信号源自身不可消除的噪声使信噪比恶化了多少。它取决于$R_s$：低电阻信号源的热噪声小，所以放大器的电压噪声占主导；高电阻信号源则把电流噪声$i_n$变成一个大电压。

::: theorem 最佳信号源电阻 {#thm-optimum}
对不相关的$e_n$和$i_n$，使噪声因子最小的信号源电阻为

$$
R_{s,\text{opt}} = \frac{e_n}{i_n},
$$ {#eq-ropt}

此时

$$
F_{\min} = 1 + \frac{e_ni_n}{2kT_0}.
$$ {#eq-fmin}
:::

::: proof
写$F - 1 = (e_n^2/R_s + i_n^2R_s)/(4kT_0)$。括号内的量在其导数为零处最小：$-e_n^2/R_s^2 + i_n^2 = 0$，所以$R_s = e_n/i_n$。代入得$e_n^2/R_s + i_n^2R_s = e_ni_n + e_ni_n = 2e_ni_n$，$F_{\min} - 1 = 2e_ni_n/(4kT_0)$。
:::

乘积$e_ni_n$是放大器固有的噪声品质；比值$e_n/i_n$说明它适合什么样的信号源。双极型放大器（$e_n \sim 1\,\mathrm{nV/\sqrt{Hz}}$，$i_n \sim 1\,\mathrm{pA/\sqrt{Hz}}$）适合几百欧到几千欧的信号源；JFET和CMOS放大器（$e_n \sim 5$–$20\,\mathrm{nV/\sqrt{Hz}}$，$i_n \sim 1\,\mathrm{fA/\sqrt{Hz}}$）适合兆欧级的信号源，如压电传感器和光电二极管。

::: widget plot
f: log10(sqrt(e^2 + (i*1e-3*10^x)^2 + 0.01601*10^x)); log10(e) + 0*x; log10(i*1e-3*10^x); log10(sqrt(0.01601*10^x))
x: 1, 7
y: -0.5, 4
sliders: e=4:0.5:20:0.5; i=1:0.01:10:0.01
labels: \text{总 } e_{ni}; e_n; i_nR_s; \sqrt{4kT_0R_s}
caption: 折算到输入端的噪声密度（$\mathrm{nV/\sqrt{Hz}}$的对数）随$x = \log_{10}(R_s/\Omega)$的变化，放大器的电压噪声为$e$（单位$\mathrm{nV/\sqrt{Hz}}$），电流噪声为$i$（单位$\mathrm{pA/\sqrt{Hz}}$）。$R_s$低时放大器的$e_n$占主导；$R_s$高时其$i_nR_s$占主导；在二者之间，信号源自身的热噪声最接近总噪声。把$i$滑到$0.01\,\mathrm{pA/\sqrt{Hz}}$（JFET输入），观察最佳点移到兆欧级。
:::

::: example 噪声系数与最佳信号源 {#ex-noise-figure}
某运放的$e_n = 4\,\mathrm{nV/\sqrt{Hz}}$，$i_n = 1\,\mathrm{pA/\sqrt{Hz}}$（白噪声，不相关）。求信号源电阻为$100\,\Omega$、$1\,\mathrm{k\Omega}$和$100\,\mathrm{k\Omega}$时的噪声系数，以及最佳信号源电阻和最小噪声系数。
::: solution
在$T_0 = 290\,\mathrm{K}$下，$4kT_0 = 1.60\times10^{-20}\,\mathrm{J}$。利用[[#eq-noise-figure]]：

| $R_s$ | $4kT_0R_s$（$\mathrm{nV^2/Hz}$） | $e_n^2 + i_n^2R_s^2$（$\mathrm{nV^2/Hz}$） | $F$ | NF |
|---|---|---|---|---|
| $100\,\Omega$ | $1.60$ | $16 + 0.01$ | $11.0$ | $10.4\,\mathrm{dB}$ |
| $1\,\mathrm{k\Omega}$ | $16.0$ | $16 + 1$ | $2.06$ | $3.1\,\mathrm{dB}$ |
| $100\,\mathrm{k\Omega}$ | $1601$ | $16 + 10^4$ | $7.26$ | $8.6\,\mathrm{dB}$ |

由[[#thm-optimum]]，$R_{s,\text{opt}} = 4\,\mathrm{nV}/1\,\mathrm{pA} = 4\,\mathrm{k\Omega}$，$F_{\min} = 1 + 4\times10^{-21}/(2\times1.381\times10^{-23}\times290) = 1.50$，$\mathrm{NF}_{\min} = 1.76\,\mathrm{dB}$。注意，给$100\,\Omega$信号源串联一个电阻去“匹配”最佳值只会使情况更糟：它增加了噪声。最佳值告诉我们的是对给定信号源应选用哪种放大器，或变压器应有多大的匝比，而不是去降低信号源的品质。
:::
:::

::: example 一个话筒前置放大器 {#ex-microphone}
一个动圈话筒的信号源电阻为$200\,\Omega$，在大声时产生$10\,\mathrm{mV}$有效值。它接到一个$e_n = 1\,\mathrm{nV/\sqrt{Hz}}$、$i_n = 2\,\mathrm{pA/\sqrt{Hz}}$的前置放大器，后接$20\,\mathrm{kHz}$（矩形）带宽。在$300\,\mathrm{K}$下求总输入噪声、信噪比和噪声系数。
::: solution
信号源贡献$\sqrt{4kTR_s} = 1.82\,\mathrm{nV/\sqrt{Hz}}$；$i_nR_s = 0.40\,\mathrm{nV/\sqrt{Hz}}$；$e_n = 1\,\mathrm{nV/\sqrt{Hz}}$。总计$e_{ni} = \sqrt{3.31 + 0.16 + 1}\,\mathrm{nV/\sqrt{Hz}} = 2.12\,\mathrm{nV/\sqrt{Hz}}$，在$20\,\mathrm{kHz}$内的有效值噪声为$2.12\,\mathrm{nV}\times141 = 0.299\,\mu\mathrm{V}$。信噪比为$20\log_{10}(10\,\mathrm{mV}/0.299\,\mu\mathrm{V}) = 90.5\,\mathrm{dB}$。若放大器无噪声，信噪比将为$91.8\,\mathrm{dB}$，所以噪声系数约为$1.3\,\mathrm{dB}$：前置放大器在话筒自身噪声之上增加得很少。$e_n = 10\,\mathrm{nV/\sqrt{Hz}}$的CMOS运放会给出$e_{ni} = 10.2\,\mathrm{nV/\sqrt{Hz}}$和$76.8\,\mathrm{dB}$的信噪比——这就是话筒前置放大器采用双极型输入级的原因。
:::
:::

### 级联各级：弗里斯公式

::: theorem 弗里斯公式 {#thm-friis}
对噪声因子为$F_1, F_2, F_3, \ldots$、资用功率增益为$G_1, G_2, \ldots$的各级级联，每一级都以前一级的输出阻抗作为信号源来测量，

$$
F = F_1 + \frac{F_2 - 1}{G_1} + \frac{F_3 - 1}{G_1G_2} + \cdots.
$$ {#eq-friis}
:::

::: proof
以单位带宽的资用噪声功率进行计算。信号源提供$kT_0$。第一级把它放大为$G_1kT_0$，并附加折算到其输出端的噪声$(F_1 - 1)G_1kT_0$（按$F_1$的定义）。第二级把一切都放大$G_2$倍，并附加自身的$(F_2 - 1)G_2kT_0$。因此两级的总输出噪声为$G_1G_2kT_0[F_1 + (F_2 - 1)/G_1]$，除以无噪声级联应输出的噪声$G_1G_2kT_0$，得$F = F_1 + (F_2 - 1)/G_1$。由归纳法可加入后续各项。
:::

第一级占主导：它的噪声全额计入，而后面每一级的噪声都要除以其前面的增益。因此接收机把一个增益适中、噪声系数尽可能低的**低噪声放大器**（LNA）放在尽可能靠近天线的地方，而在它之前的任何损耗——电缆、滤波器、开关——都直接加到噪声系数上（无源损耗$L$的$F = L$）。

::: example 一条接收链 {#ex-friis}
一台接收机由LNA（$\mathrm{NF} = 1\,\mathrm{dB}$，增益$15\,\mathrm{dB}$）、混频器（$\mathrm{NF} = 10\,\mathrm{dB}$，增益$10\,\mathrm{dB}$）和中频放大器（$\mathrm{NF} = 15\,\mathrm{dB}$）组成。求总噪声系数，并与没有LNA的链路比较。
::: solution
用线性值表示：$F_1 = 1.259$，$G_1 = 31.6$；$F_2 = 10$，$G_2 = 10$；$F_3 = 31.6$。由[[#eq-friis]]，

$$
F = 1.259 + \frac{9}{31.6} + \frac{30.6}{316} = 1.259 + 0.285 + 0.097 = 1.640, \qquad \mathrm{NF} = 2.15\,\mathrm{dB}.
$$

没有LNA时，$F = 10 + 30.6/10 = 13.06$，$\mathrm{NF} = 11.2\,\mathrm{dB}$。LNA使灵敏度提高$9\,\mathrm{dB}$，功率上接近八倍，对于无线电链路，这在自由空间中可意味着接近三倍的通信距离。
:::
:::

::: quiz
在天线与一个噪声系数为$1\,\mathrm{dB}$、增益很高的LNA之间接入一根损耗为$2\,\mathrm{dB}$的同轴电缆。组合的噪声系数是多少？
- [ ] $1\,\mathrm{dB}$
- [ ] $2\,\mathrm{dB}$
- [x] $3\,\mathrm{dB}$
- [ ] $1.26\,\mathrm{dB}$
::: solution
处于$T_0$的无源损耗有$F = L$，增益为$1/L$。由弗里斯公式，$F = L + (F_{\mathrm{LNA}} - 1)L = LF_{\mathrm{LNA}}$，所以以dB表示的噪声系数相加：$2 + 1 = 3\,\mathrm{dB}$。这就是LNA安装在天线处的原因（桅顶放大器、卫星天线的低噪声下变频器）。
:::
:::

## 低噪声设计

上述分析引出一份简短的原则清单。

1. **尽早获得增益。**由弗里斯公式，第一级决定噪声。避免在它之前放置有损元件和电阻衰减器，并给它足够的增益，使后面各级无关紧要。
2. **使放大器与信号源相配。**按$R_{s,\text{opt}} = e_n/i_n$选择器件工艺：低阻抗信号源（话筒、应变片、热电偶、$50\,\Omega$射频）用双极型，高阻抗信号源（压电传感器、光电二极管、电极）用JFET或CMOS。匝比为$n$的变压器向放大器呈现$n^2R_s$，可以在不增加噪声的情况下把信号源移向最佳值。
3. **保持电阻小。**信号通路中的每个电阻，包括运放电路的反馈电阻，都增加$4kTR$。在同相放大器中，并联组合$R_1\parallel R_2$出现在与输入串联的位置；应使它远低于信号源电阻。
4. **舍得花电流和面积。**等效输入白噪声按$1/\sqrt{g_m}$下降，所以低噪声要付出偏置电流；闪烁噪声随栅面积下降。
5. **限制带宽。**有效值噪声按$\sqrt{B_n}$增长：滤波到信号所需的频带，不要更宽。
6. **用调制避开$1/f$噪声**：斩波和自动调零放大器、锁相放大器以及电桥的交流激励，都把信号移到闪烁噪声转角以上的频率。

::: application 极限处的噪声
射电天文接收机把LNA冷却到约$15\,\mathrm{K}$，以达到几开尔文的噪声温度；深空网监听的航天器信号到达时约为$10^{-20}\,\mathrm{W}$。光子计数光接收机和超导量子比特读出链工作在量子极限，在那里噪声温度不能低于$hf/k$。在另一极端，电池供电的心电图前端必须仅用几微瓦就在$0.5$–$150\,\mathrm{Hz}$内达到低于$1\,\mu\mathrm{V}$有效值的噪声，这（截至2026年）是用斩波稳定的CMOS放大器实现的。
:::

::: history
肖特基（Walter Schottky）于1918年在关于电子管放大器的研究中预言了散粒噪声；1925年，贝尔实验室的约翰逊（John B. Johnson）观察到电子管中额外的低频“闪烁效应”。约翰逊随后测量了电阻噪声随电阻和温度的变化，1928年他与奈奎斯特（Harry Nyquist）在《物理评论》（Physical Review）上先后发表了两篇论文：测量结果，以及$4kTR$的热力学推导。弗里斯（Harald Friis）于1944年定义了接收机的噪声系数并推导出他的级联公式。1965年，彭齐亚斯（Arno Penzias）和威尔逊（Robert Wilson）仔细核算了其天线噪声温度的每一项贡献，从而揭示了宇宙微波背景辐射，为他们赢得了1978年诺贝尔物理学奖。
:::

## 后续内容

噪声设定了本课程中每个电路的最终极限：[[electronics-2/operational-amplifier-design]]中运放的精度、[[electronics-2/active-filters]]的动态范围，以及[[electronics-2/data-converters]]的分辨率。随机过程及其频谱在[[random-signals]]中严格展开；噪声对数字通信的影响——误码概率作为信噪比的函数——在[[communication-systems]]和[[information-theory]]中讨论，在那里香农容量公式$C = B\log_2(1 + \mathrm{SNR})$表明，限制信息速率的是噪声，而不仅仅是带宽。低噪声传感器接口在[[instrumentation/bridges-signal-conditioning]]中设计，射频低噪声放大器在[[rf-microwave/rf-amplifiers]]中设计。

::: summary
- 噪声用其功率谱密度描述；独立噪声源按功率相加，滤波器把密度乘以$\abs{H}^2$，单极点滤波器的噪声带宽为$1.57f_c$。
- 电阻的热噪声为每赫兹$4kTR$（$300\,\mathrm{K}$下$1\,\mathrm{k\Omega}$为$4.07\,\mathrm{nV/\sqrt{Hz}}$）；被采样的电容保持$kT/C$，与$R$无关。
- 越过势垒的电流的散粒噪声为每赫兹$2qI$；闪烁噪声在转角频率以下按$1/f$上升，在每个十倍频程中的贡献相同。
- MOSFET的输入噪声为$e_n^2 = 4kT\gamma/g_m$加上$1/f$噪声；BJT的$e_n^2 = 4kT(r_b + 1/(2g_m))$，$i_n^2 = 2qI_B$。
- 任何放大器都可归结为输入源$e_n$和$i_n$：总输入噪声为$e_n^2 + i_n^2R_s^2 + 4kTR_s$。
- 噪声因子$F = 1 + (e_n^2 + i_n^2R_s^2)/(4kT_0R_s)$在$R_s = e_n/i_n$处最小，得$F_{\min} = 1 + e_ni_n/(2kT_0)$。
- 弗里斯公式$F = F_1 + (F_2 - 1)/G_1 + \cdots$：第一级占主导，所以要尽早获得低噪声增益。
:::

## 习题

::: exercise 热噪声密度 {level=1 check="sqrt(4*1.380649e-23*300*50e3)"}
求$300\,\mathrm{K}$下$50\,\mathrm{k\Omega}$电阻的热噪声密度（$\mathrm{V/\sqrt{Hz}}$）。
::: solution
$\sqrt{4kTR} = \sqrt{4\times1.381\times10^{-23}\times300\times5\times10^4} = 28.8\,\mathrm{nV/\sqrt{Hz}}$。
:::
:::

::: exercise 散粒噪声 {level=1 check="sqrt(2*1.602176634e-19*10e-6)"}
一个光电二极管流过$10\,\mu\mathrm{A}$的光电流。其散粒噪声电流密度是多少$\mathrm{A/\sqrt{Hz}}$？
::: solution
$\sqrt{2qI} = \sqrt{2\times1.602\times10^{-19}\times10^{-5}} = 1.79\,\mathrm{pA/\sqrt{Hz}}$。
:::
:::

::: exercise kT/C {level=1 check="sqrt(1.380649e-23*300/0.5e-12)"}
在$300\,\mathrm{K}$下采样到$0.5\,\mathrm{pF}$电容上的有效值噪声电压是多少伏？
::: solution
$\sqrt{kT/C} = \sqrt{1.381\times10^{-23}\times300/5\times10^{-13}} = 91.0\,\mu\mathrm{V}$。
:::
:::

::: exercise 噪声源的相加 {level=2}
一个$e_n = 6\,\mathrm{nV/\sqrt{Hz}}$、$i_n$可忽略的放大器由$300\,\mathrm{K}$下的$2.2\,\mathrm{k\Omega}$信号源驱动，其输出经$f_c = 10\,\mathrm{kHz}$的单极点滤波器滤波。求折算到输入端的总有效值噪声。
::: solution
信号源给出$\sqrt{4kT\times2200} = 6.04\,\mathrm{nV/\sqrt{Hz}}$；加上$e_n$，总计为$\sqrt{36 + 36.5} = 8.51\,\mathrm{nV/\sqrt{Hz}}$。噪声带宽为$1.57\times10\,\mathrm{kHz} = 15.7\,\mathrm{kHz}$，所以有效值噪声为$8.51\,\mathrm{nV}\times\sqrt{15\,700} = 1.07\,\mu\mathrm{V}$。
:::
:::

::: exercise 由噪声温度求噪声系数 {level=2 check="10*log10(1+35/290)"}
一个LNA的噪声温度为$35\,\mathrm{K}$。其噪声系数是多少dB？
::: solution
$F = 1 + T_e/T_0 = 1 + 35/290 = 1.121$，$\mathrm{NF} = 0.50\,\mathrm{dB}$。
:::
:::

::: exercise 选择运放 {level=2}
一个压电传感器在所关心的频率上表现为$10\,\mathrm{M\Omega}$的信号源电阻。比较（在$300\,\mathrm{K}$下）使用下列运放时的总输入噪声密度：(a) $e_n = 3\,\mathrm{nV/\sqrt{Hz}}$、$i_n = 0.4\,\mathrm{pA/\sqrt{Hz}}$的双极型运放；(b) $e_n = 10\,\mathrm{nV/\sqrt{Hz}}$、$i_n = 2\,\mathrm{fA/\sqrt{Hz}}$的JFET运放。
::: solution
信号源本身贡献$\sqrt{4kT\times10^7} = 407\,\mathrm{nV/\sqrt{Hz}}$。(a) $i_nR_s = 0.4\times10^{-12}\times10^7 = 4\,\mu\mathrm{V/\sqrt{Hz}}$，占主导：总计$\approx 4.02\,\mu\mathrm{V/\sqrt{Hz}}$，是信号源噪声的十倍（$\mathrm{NF} \approx 20\,\mathrm{dB}$）。(b) $i_nR_s = 20\,\mathrm{nV/\sqrt{Hz}}$，所以总计为$\sqrt{10^2 + 20^2 + 407^2} = 408\,\mathrm{nV/\sqrt{Hz}}$：基本上只有信号源噪声（$\mathrm{NF} \approx 0.01\,\mathrm{dB}$）。JFET运放是正确的选择，尽管其$e_n$高三倍。
:::
:::

::: exercise BJT输入级 {level=2}
一只$r_b = 50\,\Omega$、$\beta = 200$的BJT偏置在$I_C$。(a) 在$300\,\mathrm{K}$下，求$I_C = 100\,\mu\mathrm{A}$和$1\,\mathrm{mA}$时的$e_n$和$i_n$。(b) 分别求$R_{s,\text{opt}}$。
::: solution
取$g_m = I_C/V_T$，$V_T = 25.85\,\mathrm{mV}$：

(a) $I_C = 100\,\mu\mathrm{A}$：$g_m = 3.87\,\mathrm{mS}$，$1/(2g_m) = 129\,\Omega$，$e_n = \sqrt{4kT(50 + 129)} = 1.72\,\mathrm{nV/\sqrt{Hz}}$；$I_B = 0.5\,\mu\mathrm{A}$，$i_n = \sqrt{2qI_B} = 0.40\,\mathrm{pA/\sqrt{Hz}}$。$I_C = 1\,\mathrm{mA}$：$1/(2g_m) = 12.9\,\Omega$，$e_n = \sqrt{4kT\times62.9} = 1.02\,\mathrm{nV/\sqrt{Hz}}$；$I_B = 5\,\mu\mathrm{A}$，$i_n = 1.27\,\mathrm{pA/\sqrt{Hz}}$。

(b) $R_{s,\text{opt}} = e_n/i_n$在$100\,\mu\mathrm{A}$时为$4.3\,\mathrm{k\Omega}$，在$1\,\mathrm{mA}$时为$0.80\,\mathrm{k\Omega}$。提高集电极电流会把最佳点移向更低的信号源电阻，设计者正是这样使双极型前端与其信号源相配的。
:::
:::

::: exercise BJT的最佳偏置 {level=3}
忽略$r_b$，证明对由信号源电阻$R_s$驱动、电流增益为$\beta$的BJT，当$I_C = V_T\sqrt\beta/R_s$时噪声因子最小，且此时$F_{\min} = 1 + 1/\sqrt\beta$。对$\beta = 100$、$R_s = 1\,\mathrm{k\Omega}$求值。
::: hint
写$e_n^2 = 2kTV_T/I_C$和$i_n^2 = 2qI_C/\beta$，代入[[#eq-noise-figure]]（取$T_0 = T$），并对$I_C$求最小值。
:::
::: solution
由$e_n^2 = 4kT/(2g_m) = 2kTV_T/I_C$和$i_n^2 = 2qI_C/\beta$，

$$
F - 1 = \frac{1}{4kTR_s}\Bigl(\frac{2kTV_T}{I_C} + \frac{2qI_CR_s^2}{\beta}\Bigr) = \frac{V_T}{2I_CR_s} + \frac{I_CR_s}{2V_T\beta},
$$

这里用到$q/(kT) = 1/V_T$。和式$a/I_C + bI_C$在$I_C = \sqrt{a/b}$处最小：$I_C^2 = (V_T/2R_s)(2V_T\beta/R_s) = V_T^2\beta/R_s^2$，所以$I_C = V_T\sqrt\beta/R_s$。在这一电流下两项相等，各为$1/(2\sqrt\beta)$，所以$F_{\min} = 1 + 1/\sqrt\beta$。对$\beta = 100$、$R_s = 1\,\mathrm{k\Omega}$：$I_C = 25.85\,\mathrm{mV}\times10/1\,\mathrm{k\Omega} = 0.26\,\mathrm{mA}$，$F_{\min} = 1.1$，$\mathrm{NF} = 0.41\,\mathrm{dB}$（计入$r_b$后会升高）。高$\beta$晶体管就是低噪声晶体管。
:::
:::

::: exercise 设计一个低噪声接收前端 {level=3}
一台卫星接收机的总噪声系数必须低于$1.0\,\mathrm{dB}$。链路依次为：损耗$0.2\,\mathrm{dB}$的馈源，一个LNA，$3\,\mathrm{dB}$的滤波器损耗，以及$\mathrm{NF} = 8\,\mathrm{dB}$的下变频器。(a) 若LNA的$\mathrm{NF} = 0.5\,\mathrm{dB}$，它至少需要多大增益？(b) 把结果表示为系统噪声温度。
::: hint
$290\,\mathrm{K}$下的损耗有$F = L$，$G = 1/L$。从馈源损耗开始应用弗里斯公式。
:::
::: solution
线性值：馈源$L_1 = 1.047$（$F_1 = 1.047$，$G_1 = 0.955$）；LNA $F_2 = 1.122$，增益$G_2$；滤波器$F_3 = 1.995$，$G_3 = 0.501$；下变频器$F_4 = 6.31$。

$$
F = 1.047 + \frac{0.122}{0.955} + \frac{0.995}{0.955G_2} + \frac{5.31}{0.955G_2\times0.501} = 1.175 + \frac{1.042 + 11.10}{G_2}.
$$

目标$F \le 10^{0.1} = 1.259$要求$12.14/G_2 \le 0.084$，所以$G_2 \ge 144$，约$21.6\,\mathrm{dB}$；实际设计会用$25$–$30\,\mathrm{dB}$（常用两级LNA）。(b) 恰取这一增益时，$T_e = (F - 1)T_0 = 0.259\times290 = 75\,\mathrm{K}$；单是馈源损耗和LNA就贡献$(1.175 - 1)\times290 = 51\,\mathrm{K}$，其余来自后面各级。
:::
:::
