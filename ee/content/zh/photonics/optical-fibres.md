光纤是一根直径$125\,\mathrm{\mu m}$的玻璃丝，大约与人的头发一样粗，其中央的**纤芯**的折射率比周围**包层**的折射率高出不到百分之一。标准单模光纤在$1550\,\mathrm{nm}$处每千米只损耗约$0.18\,\mathrm{dB}$：经过$100\,\mathrm{km}$的玻璃后，仍有$1.5\,\%$的光留存；用这种玻璃做成的窗玻璃，会像几厘米厚的空气一样透明。已经铺设的光纤长达数十亿千米，它们承载着几乎全部的洲际和城际流量、移动网络回传以及数据中心互连。

有两个数字决定了一根光纤用于通信的好坏：它损耗多少功率（**衰减**），以及它把脉冲抹开多少（**色散**）。衰减限制了信号在淹没于接收机噪声之前能传多远；色散限制了脉冲之间能靠多近，即比特率。本章把光纤当作[[photonics/dielectric-waveguides]]中平板波导的圆柱形版本，推导其模式和单模工作条件，然后分析衰减以及模间色散和色度色散的物理来源，以及它们所施加的比特率-距离极限。

## 阶跃折射率光纤 {#sec-step}

最简单的光纤有一个折射率为$n_1$、半径为$a$的均匀纤芯，周围是折射率为$n_2$的包层。

::: definition 阶跃折射率光纤的参数 {#def-fibre}
阶跃折射率光纤的**相对折射率差**为

$$
\Delta = \frac{n_1^2 - n_2^2}{2n_1^2} \approx \frac{n_1 - n_2}{n_1} ,
$$ {#eq-delta}

其**数值孔径**为$\mathrm{NA} = \sqrt{n_1^2 - n_2^2} = n_1\sqrt{2\Delta}$，在真空波长$\lambda_0$下的**V参数**（归一化频率）为

$$
V = \frac{2\pi a}{\lambda_0}\,\mathrm{NA} .
$$ {#eq-v}

来自空气的光在半角为$\theta_a = \arcsin(\mathrm{NA})$的锥体内被光纤接收。
:::

接收角已在[[electromagnetics/reflection-refraction]]中用光线推导过：以$\theta_a$射入端面的光线被折射到恰好以临界角射到纤芯-包层边界上的角度。通信光纤的$\Delta$在$0.3\,\%$到$2\,\%$之间；这样的光纤是**弱导**的，$n_1 \approx n_2$，这极大地简化了其分析。

光纤中的光线分为两族：**子午光线**，它穿过轴线并保持在一个平面内；以及**斜光线**，它绕轴螺旋前进而不穿过轴线。光线图像对于纤芯直径为数十微米的多模光纤是足够的，但单模光纤的纤芯约为$8\,\mathrm{\mu m}$，只有五个波长，必须用波动理论处理。

### 弱导光纤的模式

在弱导光纤中，场几乎是横向的，并且几乎是线偏振的，电场的每个直角坐标分量$\psi$满足标量亥姆霍兹方程$\nabla^2\psi + n^2(r)k_0^2\psi = 0$。在圆柱坐标中，我们寻找形如$\psi = F(r)\cos(l\phi)e^{-j\beta z}$（$l$为整数）的模式：

$$
\frac{\dd^2F}{\dd r^2} + \frac1r\frac{\dd F}{\dd r} + \left(n^2k_0^2 - \beta^2 - \frac{l^2}{r^2}\right)F = 0 .
$$ {#eq-bessel-eq}

这是贝塞尔方程。与平板一样，定义$u = a\sqrt{n_1^2k_0^2 - \beta^2}$和$w = a\sqrt{\beta^2 - n_2^2k_0^2}$，使$u^2 + w^2 = V^2$。在纤芯中，在轴上有限的解是贝塞尔函数$J_l(ur/a)$；在包层中，衰减的解是修正贝塞尔函数$K_l(wr/a)$，它大致按$e^{-wr/a}/\sqrt r$下降。

::: theorem 阶跃折射率光纤的LP模 {#thm-lp}
在弱导近似下，阶跃折射率光纤的导模是**线偏振**模LP$_{lm}$，

$$
F(r) = \begin{cases} J_l(ur/a)/J_l(u), & r < a,\\ K_l(wr/a)/K_l(w), & r > a, \end{cases}
$$

其中$u$和$w = \sqrt{V^2 - u^2}$满足特征方程

$$
u\frac{J_{l-1}(u)}{J_l(u)} = -w\frac{K_{l-1}(w)}{K_l(w)} .
$$ {#eq-lp-char}

对每个$l$，根按$m = 1, 2, \dots$编号。LP$_{lm}$模在$w \to 0$处截止，即在使$J_{l-1}(V) = 0$的$V$值处截止。基模LP$_{01}$没有截止；下一个模式LP$_{11}$在$J_0$的第一个零点处截止，所以当

$$
V < 2.405
$$ {#eq-single-mode}

时光纤是**单模**的。
:::

::: proof
$F$的形式使它在$r = a$处连续。$\dd F/\dd r$连续要求$(u/a)J_l'(u)/J_l(u) = (w/a)K_l'(w)/K_l(w)$。递推关系$uJ_l'(u) = uJ_{l-1}(u) - lJ_l(u)$和$wK_l'(w) = -wK_{l-1}(w) - lK_l(w)$把它变为$uJ_{l-1}/J_l - l = -wK_{l-1}/K_l - l$，这就是[[#eq-lp-char]]。对$l = 0$，利用$J_{-1} = -J_1$和$K_{-1} = K_1$：$uJ_1(u)/J_0(u) = wK_1(w)/K_0(w)$。

在截止处$w \to 0$，$u \to V$。对$l \ge 1$，$K_{l-1}(w)/K_l(w)$像$w$（对$l = 1$则像$w\ln(1/w)$）那样趋于$0$，所以右端趋于零，$J_{l-1}(V) = 0$。对$l = 0$，$wK_1(w)/K_0(w) \to 1/\ln(1/w) \to 0$，这要求$J_1(V) = 0$；第一个根是$V = 0$，所以LP$_{01}$在任何$V$下都存在。其他任何模式中最低的截止是LP$_{11}$的截止，位于$J_0$的第一个零点$2.405$处。
:::

每个LP模是一组近似简并的精确模式（完整矢量理论中的HE、EH、TE和TM模）。LP$_{01}$是二重简并的——两个正交偏振——而$l \ge 1$的LP$_{lm}$是四重简并的（$\cos l\phi$和$\sin l\phi$，各有两个偏振）。在完全圆形的光纤中，LP$_{01}$的两个偏振以完全相同的速度传播；在实际光纤中，微小的不对称使它们略有分裂，这引起偏振模色散。

对于$V \gg 1$的**多模**光纤，计算[[#eq-lp-char]]的根并计入其简并度，得模式总数

$$
M \approx \frac{V^2}{2} .
$$ {#eq-mode-number}

（光线论证给出同样的答案：模式数等于导引光线的相空间体积——纤芯面积乘以接收立体角，$\pi a^2\cdot\pi\,\mathrm{NA}^2$——除以$\lambda_0^2$，再乘以两个偏振，即$2\pi^2a^2\mathrm{NA}^2/\lambda_0^2 = V^2/2$。）

### 基模

LP$_{01}$模看起来非常像高斯光束：钟形分布加上指数尾部。其归一化传播常数$b = w^2/V^2$（与[[photonics/dielectric-waveguides#eq-b]]中相同）在$1.5 < V < 2.5$范围内可以在约$0.2\,\%$的误差内近似为

$$
b(V) \approx \left(1.1428 - \frac{0.996}{V}\right)^2 ,
$$ {#eq-b-approx}

而场可以近似为高斯函数$e^{-r^2/w^2}$，其**模场半径**由马库塞（Marcuse）公式给出：

$$
\frac{w}{a} \approx 0.65 + \frac{1.619}{V^{3/2}} + \frac{2.879}{V^6} .
$$ {#eq-marcuse}

光纤数据手册中规定的是**模场直径**$\mathrm{MFD} = 2w$而不是纤芯直径，因为它决定了熔接损耗、连接器损耗以及与激光器的耦合。

::: widget plot
f: 0.65 + 1.619*x^(-1.5) + 2.879*x^(-6); 1
x: 1.2, 4
y: 0, 3
vlines: 2.405
labels: w/a\ \text{（马库塞）}; \text{纤芯半径}
caption: 由马库塞近似[[#eq-marcuse]]得到的LP$_{01}$模的模场半径（以纤芯半径为单位）随V参数的变化；竖线标出单模极限$V = 2.405$。在$V \approx 2.4$处，模式只比纤芯略大。向左移到较小的$V$（较长的波长或较小的纤芯）：模式迅速扩展到包层中，变得容易耦合，但对弯曲敏感。标准光纤在$1550\,\mathrm{nm}$处工作于$V \approx 2$，此时模式半径约为$1.25a$。
:::

::: example 标准单模光纤 {#ex-smf}
一根阶跃折射率光纤的纤芯半径为$a = 4.1\,\mathrm{\mu m}$，包层折射率为$n_2 = 1.444$，$\Delta = 0.36\,\%$。求$n_1$、NA、接收角、$1550\,\mathrm{nm}$处的V参数、LP$_{11}$的截止波长、LP$_{01}$的有效折射率以及模场直径。
::: solution
$n_1 = n_2/(1 - \Delta) = 1.4492$。$\mathrm{NA} = \sqrt{1.4492^2 - 1.444^2} = 0.123$，接收角为$\arcsin0.123 = 7.1^\circ$——很小，这就是为什么必须小心地把光聚焦进纤芯。在$1550\,\mathrm{nm}$处，

$$
V = \frac{2\pi\times4.1}{1.55}\times0.123 = 2.04 .
$$

当$V < 2.405$时，即对于高于**截止波长**$\lambda_c = 2\pi a\,\mathrm{NA}/2.405 = 1.32\,\mathrm{\mu m}$的波长，光纤是单模的。（数据手册给出的是较低的“光缆截止波长”，低于$1260\,\mathrm{nm}$，因为刚好高于其理论截止的LP$_{11}$束缚得非常弱，光缆中的弯曲在几米内就把它剥离掉了。）

由[[#eq-b-approx]]，$b = (1.1428 - 0.996/2.042)^2 = 0.429$（数值求解[[#eq-lp-char]]得$0.4296$），$n_{\mathrm{eff}} = \sqrt{n_2^2 + b(n_1^2 - n_2^2)} = 1.4462$。马库塞公式给出$w/a = 0.65 + 1.619/2.042^{1.5} + 2.879/2.042^6 = 0.65 + 0.555 + 0.040 = 1.245$，所以$w = 5.10\,\mathrm{\mu m}$，$\mathrm{MFD} = 10.2\,\mathrm{\mu m}$——这正是世界上最常用的光纤ITU-T G.652数据手册上的值。
:::
:::

::: example 多模光纤 {#ex-mmf}
一种用于局域网的多模光纤纤芯直径为$50\,\mathrm{\mu m}$，$\mathrm{NA} = 0.20$。它在$850\,\mathrm{nm}$处承载多少个模式？多大的纤芯半径才能使它在该波长下成为单模的？
::: solution
$V = (2\pi\times25/0.85)\times0.20 = 37.0$，$M \approx V^2/2 = 683$个模式。要单模工作，$a < 2.405\lambda_0/(2\pi\,\mathrm{NA}) = 2.405\times0.85/(2\pi\times0.2) = 1.63\,\mathrm{\mu m}$：纤芯直径为$3.3\,\mathrm{\mu m}$，很难把廉价光源的光耦合进去。多模光纤的大纤芯正是它的吸引力所在：廉价的LED和垂直腔激光器可以用塑料光学元件与之对准。
:::
:::

## 衰减 {#sec-attenuation}

::: definition 衰减系数 {#def-attenuation}
光纤中的功率按指数衰减，$P(z) = P(0)e^{-\alpha_pz}$。工程师以分贝每千米给出**衰减系数**，

$$
\alpha = \frac{10}{L}\log_{10}\frac{P(0)}{P(L)} = 4.343\,\alpha_p ,
$$ {#eq-attenuation}

于是长度为$L$的光纤的损耗为$\alpha L$分贝。功率通常以**dBm**表示，$P_{\mathrm{dBm}} = 10\log_{10}(P/1\,\mathrm{mW})$，于是链路就是一个减法：$P_{\mathrm{out}}[\mathrm{dBm}] = P_{\mathrm{in}}[\mathrm{dBm}] - \alpha L - (\text{其他以 dB 计的损耗})$。
:::

三种本征机理决定了纯石英的损耗，它们之和在$1550\,\mathrm{nm}$附近有一个极小值。

- **瑞利散射**，由尺度远小于波长的、冻结下来的密度和成分起伏引起。与使天空呈蓝色的散射一样，它按$\lambda^{-4}$变化：近似为$\alpha_R \approx A/\lambda^4$，对掺锗纤芯$A \approx 0.7$–$0.9\,\mathrm{dB\,km^{-1}\,\mu m^4}$。它在$1.6\,\mathrm{\mu m}$以下占主导地位。
- **红外吸收**，由Si–O键的振动引起，其位于$9\,\mathrm{\mu m}$附近的基本共振有一条延伸到近红外的尾巴，大致为$\alpha_{IR} \approx 7.8\times10^{11}\exp(-48.48/\lambda)\,\mathrm{dB/km}$，$\lambda$以微米计。它在$1.6\,\mathrm{\mu m}$以上急剧上升。
- **紫外吸收**，由电子跃迁引起，其尾巴在近红外很小。

在这些之外还有非本征损耗：杂质吸收——首先是**羟基（OH）离子**，其在$1383\,\mathrm{nm}$处的振动泛频在早期光纤中产生了一个很大的“水峰”，如今在**低水峰**光纤中几乎已被消除——以及**弯曲损耗**。弯曲使模式的外侧部分必须比包层中光所允许的速度更快地传播，于是它会辐射；**宏弯**损耗在弯曲半径缩小到几厘米以下时按指数上升，而光缆中微小随机形变引起的**微弯**则增加一个背景损耗。模场较大的较长波长对两者都更敏感。

::: widget plot
f: 0.8/x^4 + 7.8e11*exp(-48.48/x) + h*exp(-((x - 1.383)/0.012)^2); 0.8/x^4; 7.8e11*exp(-48.48/x)
x: 0.8, 1.75
y: 0, 2
sliders: h=0.5:0:2:0.05
labels: \text{总和}; \text{瑞利}; \text{红外吸收}
caption: 石英光纤衰减（以dB/km计）随波长（以微米计）变化的一个模型：瑞利散射$0.8/\lambda^4$（橙）、红外吸收（绿）以及$1383\,\mathrm{nm}$处高度为$h$的OH吸收峰。它们之和（蓝）在$1.55\,\mathrm{\mu m}$附近有极小值，约为$0.16\,\mathrm{dB/km}$；实际光纤因缺陷还要多出百分之几dB/km。令$h = 2$，这是20世纪80年代光纤的典型值：O波段和C波段被一个不可用的区域隔开。令$h = 0$，与现代低水峰光纤一样：从$1260$到$1625\,\mathrm{nm}$的整个范围都可以使用。
:::

用于通信的波长范围划分为若干**波段**：O（$1260$–$1360\,\mathrm{nm}$，“原始”）、E（$1360$–$1460$，“扩展”）、S（$1460$–$1530$，“短”）、C（$1530$–$1565$，“常规”）、L（$1565$–$1625$，“长”）和U（$1625$–$1675$）。大多数长途系统使用C和L波段，那里损耗最低，而且掺铒放大器可以工作；数据中心中的短链路使用O波段，那里色散最低。多模链路使用$850\,\mathrm{nm}$，那里硅探测器和廉价的GaAs激光器可以工作，而较高的损耗（约$2.5\,\mathrm{dB/km}$）在几百米上无关紧要。

::: quiz
一根标准单模光纤（截止波长$1260\,\mathrm{nm}$）与一个$850\,\mathrm{nm}$光源配合使用。会发生什么？
- [ ] 没有变化：单模光纤在每个波长下都是单模的
- [x] $V$升到$2.405$以上，于是有几个模式传播，出现模间色散
- [ ] 没有光被导引，因为$850\,\mathrm{nm}$低于截止波长
- [ ] 光纤像$50\,\mathrm{\mu m}$多模光纤那样承载数百个模式
::: solution
$V \propto 1/\lambda_0$，所以在$850\,\mathrm{nm}$处它是截止时的$1260/850 = 1.48$倍，约为$3.6$。于是LP$_{01}$、LP$_{11}$以及（在$V = 3.83$以上的）更多模式开始传播——这里是两个模式群，计入偏振和取向共六个模式。基模总是被导引的；“截止”指的是第二个模式。少模光纤会受到模间色散和模式噪声的影响，所以要避免这种组合。
:::
:::

::: example 功率预算 {#ex-budget}
一台发射机向$80\,\mathrm{km}$、$\alpha = 0.20\,\mathrm{dB/km}$（含熔接点）的光纤注入$0\,\mathrm{dBm}$（$1\,\mathrm{mW}$），两端各有一个损耗为$0.5\,\mathrm{dB}$的连接器。为达到所需的误码率，接收机需要$-28\,\mathrm{dBm}$。求接收功率、余量，以及在必须为老化和维修保留$3\,\mathrm{dB}$余量时可能的最长跨距。
::: solution
接收功率为$0 - 0.20\times80 - 2\times0.5 = -17\,\mathrm{dBm}$（$20\,\mathrm{\mu W}$）。余量为$-17 - (-28) = 11\,\mathrm{dB}$。保留$3\,\mathrm{dB}$后，光纤可以损耗$28 - 1 - 3 = 24\,\mathrm{dB}$，所以$L_{\max} = 24/0.20 = 120\,\mathrm{km}$——前提是接下来要考察的色散不会先限制链路。
:::
:::

::: warning 光功率的分贝
光功率作为**功率**来度量，所以$3\,\mathrm{dB}$是$2$倍，$10\,\mathrm{dB}$是$10$倍；光功率没有“$20\log$”。但光电二极管的电流正比于光功率，所以检测信号的**电**功率正比于光功率的平方：在受热噪声限制的接收机中，$1\,\mathrm{dB}$的光损耗会使电信噪比损失$2\,\mathrm{dB}$。务必说明一个分贝数是光的还是电的。
:::

## 模间色散 {#sec-modal}

注入多模光纤的短脉冲激发许多模式，每个模式以各自的群速度传播。在光线图像中，沿轴线的光线经过最短的路径，而以临界角传播的光线走之字形，路程更长。出射脉冲按到达时间的分散而展宽。

::: theorem 阶跃折射率光纤的模间时延差 {#thm-modal}
在长度为$L$的阶跃折射率多模光纤中，最慢与最快光线的到达时间之差为

$$
\Delta\tau = \frac{Ln_1}{c}\cdot\frac{n_1 - n_2}{n_2} \approx \frac{Ln_1\Delta}{c} .
$$ {#eq-modal}
:::

::: proof
与轴成角$\theta$的子午光线以速度$c/n_1$（忽略材料色散）走过路程$L/\cos\theta$，用时$t(\theta) = Ln_1/(c\cos\theta)$。轴向光线用时$Ln_1/c$。最陡的导引光线以临界角射到边界上，所以$\cos\theta_{\max} = \sin\theta_c = n_2/n_1$，用时$Ln_1^2/(cn_2)$。差值为$(Ln_1/c)(n_1/n_2 - 1) = (Ln_1/c)(n_1 - n_2)/n_2 \approx Ln_1\Delta/c$。
:::

对$n_1 = 1.48$和$\Delta = 1\,\%$，这是$49\,\mathrm{ns/km}$。如果要求时延差小于一个比特周期，$B\Delta\tau < 1$，则$BL < c/(n_1\Delta) = 20\,\mathrm{Mb/s\cdot km}$：阶跃折射率多模光纤可以在一千米上承载$20\,\mathrm{Mb/s}$，这对现代网络毫无用处。

### 渐变折射率光纤

解决办法是让纤芯折射率在轴上最高并向包层逐渐降低，使走得更远的光线也走得更快——因为它们穿过的是折射率较低的玻璃。**幂律分布**

$$
n^2(r) = n_1^2\left[1 - 2\Delta\left(\frac{r}{a}\right)^{g}\right], \quad r < a ,
$$ {#eq-graded}

取$g = 2$（抛物线型）时几乎是最优的：光线沿正弦路径传播并周期性地重新聚焦，就像一串透镜。

::: theorem 渐变折射率光纤的模间色散 {#thm-graded}
对于最优的分布指数$g \approx 2(1 - \Delta)$，渐变折射率光纤的模间时延差为

$$
\Delta\tau \approx \frac{Ln_1\Delta^2}{8c} ,
$$ {#eq-graded-spread}

比具有相同$\Delta$的阶跃折射率光纤小$\Delta/8$倍。
:::

::: proof
这里只给出概要；见Okamoto的书第3章，或Agrawal的书第2章。在WKB近似下，幂律分布中传播常数为$\beta$的模式群的群时延为$\tau(\beta) = (LN_1/c)[1 + \tfrac{g - 2}{g + 2}\delta + \tfrac{3g - 2}{2(g + 2)}\delta^2 + \dots]$，其中$\delta = (n_1^2k_0^2 - \beta^2)/(2n_1^2k_0^2)$从最低模式的$0$变化到最高模式的$\Delta$。对阶跃分布（$g \to \infty$），线性项给出$\Delta\tau \approx LN_1\Delta/c$，与[[#thm-modal]]相同。对$g = 2$，线性项消失，二次项给出$\Delta\tau = LN_1\Delta^2/(2c)$；把$g$选得略低于$2$，使线性项在$0 \le \delta \le \Delta$范围内部分抵消二次项，时延差进一步减小到$LN_1\Delta^2/(8c)$。掺杂剂的材料色散使最优值略有改变，并使其依赖于波长。
:::

取$n_1 = 1.48$和$\Delta = 1\,\%$，[[#eq-graded-spread]]给出$62\,\mathrm{ps/km}$，比阶跃分布好近一千倍。实际中折射率分布不可能做得完全最优，多模光纤用其**有效模式带宽**来规定：较老的OM2光纤在$850\,\mathrm{nm}$处为$500\,\mathrm{MHz\cdot km}$，OM4为$4700\,\mathrm{MHz\cdot km}$。这足以在建筑物内几百米的距离上传输$10$–$100\,\mathrm{Gb/s}$。

::: quiz
一根渐变折射率光纤与一根阶跃折射率光纤有相同的$n_1 = 1.47$和$\Delta = 1.5\,\%$。（最优）渐变光纤的模间时延差大约小多少倍？
- [ ] $8$
- [ ] $67$
- [x] $530$
- [ ] $1.5\times10^{4}$
::: solution
[[#eq-modal]]与[[#eq-graded-spread]]之比为$8/\Delta = 8/0.015 = 533$。$\Delta$越小改善越大——但小的$\Delta$也意味着小的NA，光纤接收的光较少。
:::
:::

## 色度色散 {#sec-chromatic}

单模光纤没有模间色散，但它唯一的模式仍有依赖于波长的群速度，而任何实际信号都占据一个波长范围：光源的谱宽和调制的带宽。不同的频谱分量在不同的时刻到达。

::: definition 色散参数 {#def-dispersion}
模式单位长度的群时延为$\tau_g/L = 1/v_g = \beta_1 = \dd\beta/\dd\omega$。**色散参数**是这一时延随波长的变化率，

$$
D = \frac{\dd}{\dd\lambda_0}\left(\frac{1}{v_g}\right) = -\frac{2\pi c}{\lambda_0^2}\beta_2, \qquad \beta_2 = \frac{\dd^2\beta}{\dd\omega^2} ,
$$ {#eq-D}

通常以$\mathrm{ps/(nm\cdot km)}$为单位给出。谱宽为$\Delta\lambda$的信号在时间上被展宽

$$
\Delta\tau = \lvert D\rvert L\,\Delta\lambda .
$$ {#eq-chromatic-spread}

$D > 0$（**反常色散**，$\beta_2 < 0$）意味着较长的波长较慢；$D < 0$（**正常色散**）意味着它们较快。
:::

有两种效应起作用，在良好的近似下$D = D_M + D_W$。

**材料色散**来自玻璃折射率对波长的依赖。由于$1/v_g = N/c$，$N = n - \lambda_0\,\dd n/\dd\lambda_0$（[[photonics/optical-waves#thm-group]]），

$$
D_M = \frac{1}{c}\frac{\dd N}{\dd\lambda_0} = -\frac{\lambda_0}{c}\frac{\dd^2n}{\dd\lambda_0^2} .
$$ {#eq-DM}

对熔融石英，计算塞尔迈耶尔方程[[photonics/optical-waves#eq-sellmeier]]得：在$850\,\mathrm{nm}$处$D_M = -84\,\mathrm{ps/(nm\cdot km)}$，在$1.27\,\mathrm{\mu m}$处为零，在$1550\,\mathrm{nm}$处为$+22\,\mathrm{ps/(nm\cdot km)}$。零点就是群折射率取极小值的地方。

**波导色散**来自导引本身：随着波长增加，$V$下降，模式扩展到折射率较低的包层中，$n_{\mathrm{eff}}$下降，即使没有材料色散也是如此。对标准阶跃折射率光纤，$D_W$为负，为几$\mathrm{ps/(nm\cdot km)}$，它把总色散的零点移到约$1310\,\mathrm{nm}$，并在$1550\,\mathrm{nm}$处留下$D \approx 17\,\mathrm{ps/(nm\cdot km)}$。通过设计更精巧的折射率分布（更小、折射率更高的纤芯，或者环和沟槽），可以使$D_W$更大：**色散位移光纤**（G.653）的零点位于$1550\,\mathrm{nm}$，而**非零色散位移光纤**（G.655）在C波段保留$2$–$6\,\mathrm{ps/(nm\cdot km)}$的小$D$，它小到足以减小脉冲展宽，又大到足以抑制零色散时WDM信道之间会出现的四波混频。

### 脉冲展宽

当光源非常窄（单频激光器）时，谱宽由调制本身决定，脉冲的展宽可以精确计算。

::: theorem 高斯脉冲的展宽 {#thm-gaussian-pulse}
一个包络为$A(0, t) = e^{-t^2/2T_0^2}$（使其光强的$1/e$半宽度为$T_0$）的无啁啾高斯脉冲，在群速度色散为$\beta_2$的光纤中传播距离$z$。其包络保持为高斯形，半宽度为

$$
T(z) = T_0\sqrt{1 + \left(\frac{z}{L_D}\right)^2}, \qquad L_D = \frac{T_0^2}{\lvert\beta_2\rvert} ,
$$ {#eq-pulse-width}

其中$L_D$是**色散长度**。峰值光强按同一因子下降，并且脉冲获得线性的频率扫描（啁啾）。
:::

::: proof
在以群速度运动的参考系中，包络的每个频率分量$\omega$（从载波量起）从$\beta(\omega)$的二阶项获得相位$\tfrac12\beta_2\omega^2z$（一阶项是群时延，已被运动参考系去掉）。输入的频谱为$\tilde A(0, \omega) = \sqrt{2\pi}T_0e^{-\omega^2T_0^2/2}$，所以

$$
A(z, t) = \frac{1}{2\pi}\int\tilde A(0, \omega)e^{j\beta_2\omega^2z/2}e^{j\omega t}\,\dd\omega = \frac{T_0}{\sqrt{T_0^2 - j\beta_2z}}\exp\!\left(-\frac{t^2}{2(T_0^2 - j\beta_2z)}\right),
$$

这里用了高斯积分$\int e^{-p\omega^2 + j\omega t}\dd\omega = \sqrt{\pi/p}\,e^{-t^2/4p}$，$p = (T_0^2 - j\beta_2z)/2$。光强为$\abs A^2 = (T_0/T)\exp(-t^2/T^2)$，其中$T^2 = (T_0^4 + \beta_2^2z^2)/T_0^2$，这就是[[#eq-pulse-width]]。指数的虚部是一个关于$t$的二次相位，即频率在脉冲上线性变化。
:::

::: widget plot
f: exp(-x^2); exp(-x^2/(1 + z^2))/sqrt(1 + z^2)
x: -6, 6
y: 0, 1.05
sliders: z=1:0:5:0.05
labels: \text{输入}; \text{经过 } z = \xi L_D \text{ 后}
caption: 高斯脉冲的光强随时间（以其初始半宽度$T_0$为单位）的变化，分别为输入处（蓝）和经过$\xi$个色散长度之后（橙；滑块$z$）。在$\xi = 1$处脉冲宽度为$\sqrt2$倍；超过几个色散长度后，宽度随距离线性增长，峰值下降，而能量守恒。短一半的脉冲的色散长度小四倍：短脉冲展宽得最快，这就是为什么色散对高比特率的限制如此严重。
:::

::: example 10 Gb/s下的色散极限 {#ex-disp-limit}
一个来自窄线宽激光器加外调制器的$1550\,\mathrm{nm}$、$10\,\mathrm{Gb/s}$信号在$D = 17\,\mathrm{ps/(nm\cdot km)}$的标准光纤上传输。以接收脉冲的均方根宽度$\sigma$不得超过比特周期的四分之一为判据，估算不加色散补偿时最长的链路。与$\Delta\lambda = 2\,\mathrm{nm}$的直接调制多模激光器相比较。
::: solution
先换算$D$：$\beta_2 = -D\lambda_0^2/(2\pi c) = -17\times10^{-6}\,\mathrm{s/m^2}\times(1.55\times10^{-6})^2/(2\pi\times3\times10^8) = -2.17\times10^{-26}\,\mathrm{s^2/m} = -21.7\,\mathrm{ps^2/km}$。

对高斯脉冲，均方根宽度为$\sigma = T/\sqrt2$，[[#eq-pulse-width]]给出$\sigma^2 = \sigma_0^2 + (\beta_2L/2\sigma_0)^2$。对给定的$L$，当输入宽度为$\sigma_0 = \sqrt{\lvert\beta_2\rvert L/2}$时它最小，得$\sigma = \sqrt{\lvert\beta_2\rvert L}$。判据$4B\sigma \le 1$变为

$$
B^2\lvert\beta_2\rvert L \le \frac{1}{16}, \qquad L \le \frac{1}{16\times10^{20}\times2.17\times10^{-26}} = 28.8\,\mathrm{km}.
$$

实际的10 Gb/s系统通过接受$1$–$2\,\mathrm{dB}$的代价达到$40$–$80\,\mathrm{km}$；超过这个距离就必须补偿色散。注意$1/B^2$的标度关系：在$2.5\,\mathrm{Gb/s}$下极限长十六倍，为$460\,\mathrm{km}$；在$40\,\mathrm{Gb/s}$下短十六倍，不到$2\,\mathrm{km}$。

对于$2\,\mathrm{nm}$宽的光源，光源谱宽占主导：[[#eq-chromatic-spread]]给出每千米$\lvert D\rvert L\Delta\lambda = 34\,\mathrm{ps}$的展宽。把它当作均方根宽度并要求$4B\sigma \le 1$，得$BL \le 1/(4\times34\,\mathrm{ps/km}) = 7.4\,\mathrm{Gb/s\cdot km}$：在$10\,\mathrm{Gb/s}$下不到一千米。这就是长途链路需要单频激光器的原因。
:::
:::

::: warning “色散过大”的判据
不同的书要求$B\Delta\tau < 1$、$B\Delta\tau < \tfrac12$或$4B\sigma < 1$，并使用全宽度、半宽度或均方根宽度。由此得到的比特率-距离积相差两倍或更多。标度律是可靠的——宽光源时$BL$固定，窄光源时$B^2L$固定——但一个具体的数字只有连同其判据一起才有意义。在设计中，应使用相关标准的判据，或者更好地，计算功率代价。
:::

### 偏振模色散

实际光纤并不是完全圆形的，成缆产生的应力使它略有双折射。于是LP$_{01}$的两个偏振以略微不同的速度传播；由于双折射沿光纤随机变化，差分群时延像随机游走那样随长度的平方根增长：$\langle\Delta\tau\rangle = D_{\mathrm{PMD}}\sqrt L$。现代光纤的$D_{\mathrm{PMD}} \le 0.1\,\mathrm{ps/\sqrt{km}}$，在$1000\,\mathrm{km}$上约为$3\,\mathrm{ps}$——在$10\,\mathrm{Gb/s}$下可以忽略，但在采用直接检测的$40\,\mathrm{Gb/s}$下就很显著。20世纪80年代铺设的光纤可能差十倍。相干接收机（[[photonics/optical-communication]]）用数字滤波器同时消除色度色散和偏振模色散。

::: example 为园区链路选择光纤 {#ex-campus}
一条$1\,\mathrm{Gb/s}$的链路必须连接相距$2\,\mathrm{km}$的建筑物。比较：(a) $n_1 = 1.48$、$\Delta = 1\,\%$的阶跃折射率多模光纤；(b) 具有相同$n_1$和$\Delta$的理想渐变折射率光纤；(c) 有效模式带宽为$500\,\mathrm{MHz\cdot km}$的渐变折射率OM2光纤；(d) 在$1310\,\mathrm{nm}$处使用$1\,\mathrm{nm}$宽法布里-珀罗激光器的标准单模光纤，在激光器可能的波长范围内$\lvert D\rvert \le 3.5\,\mathrm{ps/(nm\cdot km)}$。对模间色散的情形使用$B\Delta\tau < 1$。
::: solution
(a) $\Delta\tau = Ln_1\Delta/c = 2000\times1.48\times0.01/3\times10^8 = 98.7\,\mathrm{ns}$。$B\Delta\tau = 99$：不可能。

(b) $\Delta\tau = Ln_1\Delta^2/8c = 123\,\mathrm{ps}$，$B\Delta\tau = 0.12$：理论上绰绰有余。

(c) $500\,\mathrm{MHz\cdot km}$的模式带宽在$2\,\mathrm{km}$上给出$250\,\mathrm{MHz}$；$1\,\mathrm{Gb/s}$的NRZ信号大约需要$0.7B = 700\,\mathrm{MHz}$。实际的多模光纤不合格：其分布并不理想。（千兆以太网标准把这种光纤限制在约$550\,\mathrm m$。）

(d) $\Delta\tau = \lvert D\rvert L\Delta\lambda = 3.5\times2\times1 = 7\,\mathrm{ps}$，与$1\,\mathrm{ns}$的比特周期相比微不足道，而损耗不到$1\,\mathrm{dB}$。单模光纤是正确的选择；对于超过几百米的链路，除了数据中心机房之外，它几乎在所有地方都取代了多模光纤。
:::
:::

::: application 电信以外的光纤
**空芯光纤**借助光子带隙或反谐振玻璃薄膜在空气中导光，在21世纪20年代损耗已接近$0.1\,\mathrm{dB/km}$，而且光在其中传播比在实心玻璃中快$50\,\%$——这对金融交易所与数据中心之间的低时延链路很有吸引力。**多芯光纤**在一个包层中放置若干纤芯，以成倍增加容量。**光纤布拉格光栅**是用紫外光写入纤芯的周期性折射率变化，它反射以$\lambda_B = 2n_{\mathrm{eff}}\Lambda$为中心的一个窄带，用作滤波器、激光器反射镜，以及桥梁、飞机机翼和油井中的应变与温度传感器。**分布式声波传感**向一根普通的通信光纤发送脉冲，分析瑞利背向散射，以“听到”沿数十千米分布的振动。
:::

::: history
科拉东（Daniel Colladon）在1842年、丁达尔（John Tyndall）在1854年演示了在水流中被导引的光。用于传输图像的玻璃纤维束在20世纪20年代由汉塞尔（Clarence Hansell）和贝尔德（John Logie Baird）申请了专利；1954年，伦敦的霍普金斯（Harold Hopkins）和卡帕尼（Narinder Kapany）报道了一种成像光纤束，而代尔夫特的范黑尔（Abraham van Heel）证明，在每根纤维外包覆一层折射率较低的包层可以防止光在纤维之间泄漏。带包层的玻璃纤维使第一台光纤胃镜成为可能（Basil Hirschowitz、Lawrence Curtiss与Wilbur Peters，1957）。1966年，高锟（Charles Kao）和霍克汉姆（George Hockham）论证了造成当时巨大损耗的是杂质而不是玻璃本身，损耗可以低于$20\,\mathrm{dB/km}$；1970年，康宁公司的毛雷尔（Robert Maurer）、凯克（Donald Keck）和舒尔茨（Peter Schultz）用气相沉积超纯石英的方法制成了这样的光纤。到1979年，NTT在$1550\,\mathrm{nm}$处达到了$0.2\,\mathrm{dB/km}$，接近瑞利极限。第一批商用光纤系统于1977年开始承载电话业务，第一条跨大西洋光缆TAT-8于1988年投入使用。
:::

## 后续内容

本章的功率预算和色散预算是[[photonics/optical-communication]]中链路设计的核心，在那里它们与来自[[photonics/photodetectors]]的接收机灵敏度、使衰减成为一个重复而非累积问题的光放大器，以及用数字方式消除色散的相干接收机结合在一起。色散所要求的窄线宽激光器是[[photonics/light-sources]]的主题。这里用于圆形纤芯的贝塞尔函数在数学图谱中讨论；类似的金属波导问题见[[rf-microwave/waveguides]]。

::: summary
- 阶跃折射率光纤由$\Delta \approx (n_1 - n_2)/n_1$、$\mathrm{NA} = n_1\sqrt{2\Delta}$和$V = 2\pi a\,\mathrm{NA}/\lambda_0$描述。
- 在弱导近似下，模式是LP$_{lm}$，场由贝塞尔函数给出；当$V < 2.405$时光纤是单模的，多模光纤承载约$V^2/2$个模式。
- 基模近似为高斯形；其模场直径（标准光纤在$1550\,\mathrm{nm}$处约为$10\,\mathrm{\mu m}$）决定耦合损耗和熔接损耗。
- 衰减$\alpha$（以dB/km计）来自瑞利散射（$\propto\lambda^{-4}$）、红外吸收和杂质，在$1550\,\mathrm{nm}$附近有约$0.16$–$0.2\,\mathrm{dB/km}$的极小值。
- 模间色散在阶跃折射率光纤中使脉冲展宽$Ln_1\Delta/c$，在最优渐变分布下约为$Ln_1\Delta^2/8c$。
- 标准光纤中的色度色散$D = D_M + D_W$在$1310\,\mathrm{nm}$附近为零，在$1550\,\mathrm{nm}$处约为$17\,\mathrm{ps/(nm\cdot km)}$；它使脉冲展宽$\lvert D\rvert L\Delta\lambda$。
- 对窄光源，色散限制$B^2L$（$B^2\lvert\beta_2\rvert L \le 1/16$，在$10\,\mathrm{Gb/s}$下约为$29\,\mathrm{km}$）；对宽光源，它限制$BL$。
:::

## 习题

::: exercise 数值孔径 {level=1 check="sqrt(1.465^2-1.46^2)"}
一根光纤的$n_1 = 1.465$，$n_2 = 1.460$。求其NA、相对折射率差以及在空气中的接收半角。给出NA。
::: solution
$\mathrm{NA} = \sqrt{1.465^2 - 1.460^2} = \sqrt{0.014625} = 0.121$。$\Delta = (n_1^2 - n_2^2)/2n_1^2 = 0.014625/4.292 = 0.34\,\%$。$\theta_a = \arcsin0.121 = 6.9^\circ$。
:::
:::

::: exercise 截止波长 {level=1 check="2*pi*4.5e-6*0.11/2.405"}
一根阶跃折射率光纤的纤芯半径为$4.5\,\mathrm{\mu m}$，NA为$0.11$。求其LP$_{11}$模的截止波长（以米计）。
::: solution
$\lambda_c = 2\pi a\,\mathrm{NA}/2.405 = 2\pi\times4.5\times0.11/2.405\,\mathrm{\mu m} = 1.293\,\mathrm{\mu m} = 1.29\times10^{-6}\,\mathrm m$。光纤在高于此波长时是单模的。
:::
:::

::: exercise 接收功率 {level=1 check="10*log10(2)-0.22*60-3*0.3"}
一台激光器向$60\,\mathrm{km}$、$0.22\,\mathrm{dB/km}$的光纤注入$2\,\mathrm{mW}$；有三个各为$0.3\,\mathrm{dB}$的连接器。求接收功率（以dBm计）。
::: solution
$2\,\mathrm{mW} = 3.01\,\mathrm{dBm}$。损耗为$0.22\times60 = 13.2\,\mathrm{dB}$再加$0.9\,\mathrm{dB}$。接收功率为$3.01 - 14.1 = -11.1\,\mathrm{dBm}$，约$78\,\mathrm{\mu W}$。
:::
:::

::: exercise 模间色散 {level=2 check="1/(1000*1.5*0.005/299792458)"}
一根阶跃折射率多模光纤的$n_1 = 1.50$，$\Delta = 0.5\,\%$。求每千米的模间时延差，并按判据$B\Delta\tau < 1$求$1\,\mathrm{km}$上的最大比特率（以bit/s计）。
::: solution
$\Delta\tau = Ln_1\Delta/c = 1000\times1.5\times0.005/2.998\times10^8 = 25\,\mathrm{ns}$。$B < 1/\Delta\tau = 4.0\times10^7\,\mathrm{bit/s}$，即$40\,\mathrm{Mb/s}$。
:::
:::

::: exercise LED引起的色度展宽 {level=2 check="84e-12*40*1"}
一个谱宽为$40\,\mathrm{nm}$的$850\,\mathrm{nm}$ LED驱动一根$1\,\mathrm{km}$的渐变折射率光纤。取$\lvert D\rvert = 84\,\mathrm{ps/(nm\cdot km)}$（石英的材料色散），求色度时延差（以秒计），并与$n_1 = 1.48$、$\Delta = 1\,\%$的理想渐变光纤的模间时延差比较。
::: solution
$\Delta\tau = \lvert D\rvert L\Delta\lambda = 84\times1\times40 = 3360\,\mathrm{ps} = 3.36\times10^{-9}\,\mathrm s$。理想的模间时延差为$62\,\mathrm{ps}$，小五十倍：使用LED光源时，色度色散占主导，把链路限制在几百Mb/s·km。这就是多模链路从LED转向谱宽低于$1\,\mathrm{nm}$的垂直腔激光器的原因。
:::
:::

::: exercise 色散长度 {level=2 check="(20e-12)^2/(21.7e-27)"}
一个$T_0 = 20\,\mathrm{ps}$的高斯脉冲在$\beta_2 = -21.7\,\mathrm{ps^2/km}$的标准光纤中传播。求色散长度（以米计）以及经过$50\,\mathrm{km}$后的脉冲宽度。
::: solution
$L_D = T_0^2/\lvert\beta_2\rvert = 400/21.7\,\mathrm{km} = 18.4\,\mathrm{km} = 1.84\times10^4\,\mathrm m$。经过$50\,\mathrm{km}$后，$T = 20\sqrt{1 + (50/18.4)^2} = 20\times2.90 = 58\,\mathrm{ps}$。
:::
:::

::: exercise 模式数与阶跃折射率时延 {level=2}
(a) 一根纤芯为$62.5\,\mathrm{\mu m}$、NA为$0.275$的阶跃折射率光纤在$1300\,\mathrm{nm}$处使用。估算模式数。(b) 证明[[#eq-modal]]的模间时延差可以写成$\Delta\tau \approx L\,\mathrm{NA}^2/(2n_1c)$，并对这根光纤取$n_1 = 1.47$计算每千米的值。
::: solution
(a) $V = (2\pi\times31.25/1.3)\times0.275 = 41.5$，所以$M \approx V^2/2 = 862$。(b) $\mathrm{NA}^2 = n_1^2 - n_2^2 = 2n_1^2\Delta$，所以$n_1\Delta = \mathrm{NA}^2/2n_1$，$\Delta\tau = Ln_1\Delta/c = L\,\mathrm{NA}^2/(2n_1c)$。数值上为每千米$1000\times0.0756/(2\times1.47\times3\times10^8) = 86\,\mathrm{ns}$——这就是这种光纤总是做成渐变折射率的原因。
:::
:::

::: exercise 设计单模光纤 {level=3}
设计一根阶跃折射率光纤（选择$a$和$\Delta$，$n_2 = 1.444$），使它在$1260\,\mathrm{nm}$以上的所有波长都是单模的，并在$1550\,\mathrm{nm}$处的V参数尽可能大，约束条件是在$1550\,\mathrm{nm}$处模场直径至少为$9.5\,\mathrm{\mu m}$。为什么我们希望在工作波长下$V$较大？
::: hint
截止条件固定了乘积$a\,\mathrm{NA}$；于是$V(1550) = 2.405\times1260/1550$。用马库塞公式求出$w/a$，进而求出$a$。
:::
::: solution
在$1260\,\mathrm{nm}$以上单模意味着$V(1260\,\mathrm{nm}) \le 2.405$；为使$V$尽可能大，取等号：$a\,\mathrm{NA} = 2.405\times1.26/2\pi = 0.482\,\mathrm{\mu m}$。在$1550\,\mathrm{nm}$处，$V = 2.405\times1260/1550 = 1.955$。马库塞：$w/a = 0.65 + 1.619/1.955^{1.5} + 2.879/1.955^6 = 0.65 + 0.592 + 0.051 = 1.293$。要$\mathrm{MFD} = 2w \ge 9.5\,\mathrm{\mu m}$，需$a \ge 4.75/1.293 = 3.67\,\mathrm{\mu m}$。选择$a = 4.1\,\mathrm{\mu m}$（MFD为$10.6\,\mathrm{\mu m}$），得$\mathrm{NA} = 0.482/4.1 = 0.1176$，$\Delta = \mathrm{NA}^2/2n_1^2 \approx 0.33\,\%$，$n_1 = 1.4488$——基本上就是标准的G.652光纤。在工作波长下较大的$V$使模式被很好地约束，从而使弯曲损耗和微弯损耗最小；截止条件的约束使我们不能再进一步增大它。
:::
:::

::: exercise 最优输入宽度的高斯脉冲 {level=3 check="sqrt(2*21.7e-27*100e3)"}
(a) 证明对固定长度$L$，[[#eq-pulse-width]]的输出半宽度$T(L)$在输入半宽度$T_0 = \sqrt{\lvert\beta_2\rvert L}$时取最小值，此时最小输出宽度为$\sqrt2\,T_0$。(b) 对$100\,\mathrm{km}$的标准光纤（$\beta_2 = -21.7\,\mathrm{ps^2/km}$），求该最小输出半宽度（以秒计）。(c) 如果$T$不得超过比特周期的四分之一，它允许多大的比特率？
::: solution
(a) $T^2 = T_0^2 + (\beta_2L)^2/T_0^2$；令$x = T_0^2$，$\dd T^2/\dd x = 1 - (\beta_2L)^2/x^2 = 0$给出$x = \lvert\beta_2\rvert L$，于是$T^2 = 2\lvert\beta_2\rvert L$，即$T = \sqrt2\,T_0$。(b) $T_{\min} = \sqrt{2\times21.7\times100}\,\mathrm{ps} = 65.9\,\mathrm{ps} = 6.6\times10^{-11}\,\mathrm s$。(c) $T \le 1/4B$给出$B \le 1/(4\times65.9\,\mathrm{ps}) = 3.8\,\mathrm{Gb/s}$。（[[#ex-disp-limit]]的均方根判据在$100\,\mathrm{km}$处给出$5.4\,\mathrm{Gb/s}$：高斯脉冲的均方根宽度为$T/\sqrt2$，所以对它的限制宽松$\sqrt2$倍——这再次提醒我们必须说明判据。）
:::
:::

::: exercise 用光线计数推导模式数 {level=3}
通过计数状态推导$M \approx V^2/2$：模式数等于可区分的光线方向和位置的数目，即纤芯面积乘以接收立体角，再除以$\lambda_0^2$（每$\lambda_0^2$的面积-立体角积对应一个模式，即衍射极限光束的光学扩展量），再乘以两个偏振。然后把它应用于一根纤芯为$200\,\mathrm{\mu m}$、NA为$0.22$、在$808\,\mathrm{nm}$处用于传输二极管激光器泵浦光的光纤。
::: solution
导引光线是那些在空气中位于接收半角$\theta_a$之内的光线，对小NA其立体角为$2\pi(1 - \cos\theta_a) \approx \pi\theta_a^2 \approx \pi\,\mathrm{NA}^2$。纤芯面积为$\pi a^2$。计数为$2\times\pi a^2\times\pi\mathrm{NA}^2/\lambda_0^2 = 2\pi^2a^2\mathrm{NA}^2/\lambda_0^2 = \tfrac12(2\pi a\,\mathrm{NA}/\lambda_0)^2 = V^2/2$。对这根泵浦光纤，$V = 2\pi\times100\times0.22/0.808 = 171$，$M \approx 1.5\times10^4$个模式。这样的光纤可以接收大功率二极管激光器巴条质量很差的光束，其光学扩展量对单模光纤而言太大了。
:::
:::
