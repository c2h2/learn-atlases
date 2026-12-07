在光链路的远端，经过一百千米光纤之后，信号可能已减弱到几微瓦——在$10\,\mathrm{Gb/s}$下每比特只有几万个光子，而在长途系统中还要少得多。接收机必须以全数据速率把这种微弱的光重新变成干净的比特，误码率为十亿分之一或更好。它能做得多好取决于两件事：探测器把光子转换为电子的效率有多高，以及在此过程中加入了多少噪声——来自光子本身的随机性、来自探测器的暗电流，而最主要的是来自其后的放大器。达到所需误码率的最小光功率是接收机的**灵敏度**，它是决定一条链路所能容忍的损耗的两个数字之一（另一个是发射机功率）。

光电二极管已在[[semiconductor-devices/diodes-photonic-devices]]中介绍过，包括其响应度$\mathcal R = \eta q/h\nu$、截止波长$\lambda_c = 1.24/E_g$以及p-i-n结构中效率与速度的折中。本章把光电二极管发展成接收机：p-i-n二极管的带宽限制、雪崩光电二极管的内部增益和过剩噪声、接收机的噪声源及其信噪比、噪声与误码率之间的关系，以及基本的量子极限。噪声概念——散粒噪声、热噪声、噪声带宽——来自[[electronics-2/electronic-noise]]和[[random-signals/gaussian-noise]]。

## 光电检测及其统计 {#sec-statistics}

理想的光电探测器对每个被吸收的光子产生一个电子，而即使是完全稳定的激光束，其光子也是随机到达的。对于相干光，在一段时间间隔内计到的光子数服从**泊松分布**：若平均计数为$\bar n$，恰好计到$n$个的概率为$\bar n^ne^{-\bar n}/n!$，方差等于均值。这种随机性不是光源或探测器的缺陷；它是光的量子本性，它设定了一个任何接收机都无法逾越的下限。

::: definition 光电流与暗电流 {#def-photocurrent}
响应度为$\mathcal R$的光电探测器在光功率$P$照射下输出平均**光电流**$I_p = \mathcal RP$，其中$\mathcal R = \eta q/h\nu = \eta\lambda_0/1.240\,\mathrm{\mu m}$ A/W（[[semiconductor-devices/diodes-photonic-devices#def-responsivity]]）。此外，在没有光时它也输出**暗电流**$I_d$，它来自耗尽区中的热产生和表面漏电。两种电流都由离散的、相互独立的载流子组成。
:::

::: theorem 光电流的散粒噪声 {#thm-shot}
由按泊松过程到达的独立电子组成的电流$I$，经噪声带宽为$B$的滤波器观察时，其起伏的均方值为

$$
\sigma_s^2 = \overline{i_s^2} = 2qIB .
$$ {#eq-shot}

对光电二极管，$I = I_p + I_d$。
:::

::: proof
这里给出一个简短的推导（借助坎贝尔定理的一般推导见[[random-signals/gaussian-noise]]）。在时间$T$上对电流取平均：测得的值为$i = qn/T$，其中$n$是服从泊松分布的电子数，均值为$\bar n = IT/q$，方差为$\bar n$。$i$的方差为$q^2\bar n/T^2 = qI/T$。长度为$T$的平均窗是一个噪声带宽为$B = 1/2T$的滤波器（其频率响应为$\mathrm{sinc}(\pi fT)$，而$\int_0^\infty\mathrm{sinc}^2(\pi fT)\,\dd f = 1/2T$）。代入$T = 1/2B$得$\sigma^2 = 2qIB$。对任何滤波器，以$B$为其噪声带宽，同样的结果都成立。
:::

散粒噪声只随信号电流的平方根增长，所以理想探测器（无暗电流、无放大器噪声）的**信噪比**为

$$
\mathrm{SNR} = \frac{I_p^2}{2qI_pB} = \frac{I_p}{2qB} = \frac{\eta P}{2h\nu B} ,
$$ {#eq-snr-quantum}

即在时间$1/2B$内计到的光电子数。$1550\,\mathrm{nm}$的一微瓦光照射在$\mathcal R = 0.9\,\mathrm{A/W}$的探测器上，在$1\,\mathrm{GHz}$带宽内给出$\mathrm{SNR} = 0.9\times10^{-6}/(2\times1.6\times10^{-19}\times10^9) = 2.8\times10^3$，即$34.5\,\mathrm{dB}$——这是由物理设定的上限。

### 量子极限

对于数字通断键控，量子极限可以不借助任何高斯近似来表述。设接收机只是在每个比特时隙内计光子数，若计到至少一个就判为“1”，否则判为“0”。没有暗计数时，“0”（无光）永远不会出错。平均携带$N_1$个光子的“1”只有在一个光子也没计到时才出错，其泊松概率为$e^{-N_1}$。

::: theorem 直接检测的量子极限 {#thm-quantum-limit}
对于等概的通断键控比特，若“1”平均携带$N_1$个光子而“0”不携带光子，理想光子计数接收机的误比特概率为

$$
P_e = \tfrac12e^{-N_1} .
$$ {#eq-quantum-limit}

$10^{-9}$的误码率要求每个“1”有$N_1 = \ln(1/2\times10^{-9}) = 20$个光子，平均每比特$\bar N = 10$个光子。在比特率$B$下对应的平均功率为$P = \bar Nh\nu B$。
:::

::: proof
错误只发生在“1”上，而“1”出现的概率为一半，每个“1”出错的概率为$\Prob\{n = 0\} = e^{-N_1}$。因此$P_e = \tfrac12e^{-N_1}$。解$\tfrac12e^{-N_1} = 10^{-9}$得$N_1 = 20.0$。对“1”和“0”平均为$10$个光子，$P = 10h\nu B$。
:::

在$10\,\mathrm{Gb/s}$和$1550\,\mathrm{nm}$下，量子极限为$10\times1.28\times10^{-19}\times10^{10}\,\mathrm W = 12.8\,\mathrm{nW}$，即$-48.9\,\mathrm{dBm}$。实际的直接检测接收机需要多出$20$–$30\,\mathrm{dB}$，几乎完全是由于放大器噪声。弥补这一差距正是雪崩光电二极管、光前置放大器和相干接收机的用途。

::: example 每比特多少个光子？ {#ex-photons-per-bit}
一台$1550\,\mathrm{nm}$的$10\,\mathrm{Gb/s}$接收机工作在$-21\,\mathrm{dBm}$的平均功率下。平均每比特到达多少个光子，一个“1”中有多少个？与量子极限比较，并说明在$-30\,\mathrm{dBm}$时这个数是多少。
::: solution
$-21\,\mathrm{dBm}$是$10^{-2.1}\,\mathrm{mW} = 7.94\,\mathrm{\mu W}$。一个比特持续$100\,\mathrm{ps}$，一个光子携带$h\nu = 1.28\times10^{-19}\,\mathrm J$，所以每比特的平均光子数为

$$
\bar N = \frac{P}{h\nu B} = \frac{7.94\times10^{-6}}{1.28\times10^{-19}\times10^{10}} = 6.2\times10^3 ,
$$

而一个“1”携带两倍的光子，即$12\,400$个。这比量子极限的每比特$10$个光子多$620$倍（$28\,\mathrm{dB}$）。在$-30\,\mathrm{dBm}$时计数为每比特$780$个光子，仍然大到使计数的泊松分布接近高斯分布——这就是下面所用高斯噪声模型的依据。
:::
:::

## p-i-n光电二极管 {#sec-pin}

**p-i-n光电二极管**在薄的p$^+$和n$^+$接触层之间有一个厚度为$W$的轻掺杂本征层。在几伏的反向偏置下，i层完全耗尽，所以在那里吸收的光子产生的电子-空穴对被电场以接近饱和速度扫出。对于$1.3$–$1.6\,\mathrm{\mu m}$的光纤通信，i层是In$_{0.53}$Ga$_{0.47}$As（$E_g = 0.75\,\mathrm{eV}$，$\lambda_c = 1.65\,\mathrm{\mu m}$），与在这些波长下透明的InP接触层晶格匹配；在$850\,\mathrm{nm}$处使用硅或GaAs；在硅光子学中，使用在硅上生长的锗。

### 效率

经顶部接触层进入的光在表面上被部分反射，并在i层中以吸收系数$\alpha$按指数被吸收。如果接触层薄而透明，量子效率为

$$
\eta = (1 - R_s)\left(1 - e^{-\alpha W}\right) ,
$$ {#eq-eta}

其中$R_s$是表面反射率（用增透膜可降到$1\,\%$以下）。对于InGaAs，在$1550\,\mathrm{nm}$处$\alpha \approx 0.8\times10^4\,\mathrm{cm^{-1}}$：$1\,\mathrm{\mu m}$的层吸收$55\,\%$的光，$3\,\mathrm{\mu m}$的层吸收$91\,\%$。厚的i层效率高；问题在于它是否足够快。

### 带宽

有两个时间常数限制p-i-n二极管的速度。

- **渡越时间。** 在整个i层中产生的载流子到达接触层需要至多$W/v_{\mathrm{sat}}$的时间，在InGaAs中饱和速度约为$6\times10^6\,\mathrm{cm/s}$（电子与空穴的平均）。对于在整个层中均匀产生的情形，所得冲激响应大致为矩形，其3 dB带宽为

  $$
  f_{tr} \approx \frac{0.45\,v_{\mathrm{sat}}}{W} .
  $$ {#eq-ftr}

- **RC时间常数。** 耗尽层是一个平行板电容器，$C_j = \epsilon A/W$，它与负载电阻$R_L$（以及二极管的串联电阻）构成一个$f_{RC} = 1/2\pi R_LC_j$的低通滤波器。

把$W$做薄会提高$f_{tr}$，但会增大$C_j$并降低$f_{RC}$；减小面积有助于RC极限，但使探测器更难被照准。把组合响应近似为$1/f_{3\mathrm{dB}}^2 = 1/f_{tr}^2 + 1/f_{RC}^2$，当两个极限相等时带宽最大。

::: widget plot
f: 27/x; 1.6466e6*x/(R*D^2); 1/sqrt((x/27)^2 + (R*D^2/(1.6466e6*x))^2)
x: 0.1, 4
y: 0, 80
sliders: D=30:10:80:1; R=50:25:100:5
labels: f_{tr}\ (\mathrm{GHz}); f_{RC}\ (\mathrm{GHz}); f_{3\mathrm{dB}}
caption: InGaAs p-i-n光电二极管的带宽极限随i层厚度$W$（以微米计）的变化，探测器直径为$D$（以微米计），负载电阻为$R$（以欧姆计）（$v_{\mathrm{sat}} = 6\times10^6\,\mathrm{cm/s}$，$\epsilon_r = 13.9$）。渡越时间极限（蓝）按$1/W$下降；RC极限（橙）与$W$成正比上升；组合带宽（绿）在两者交叉处取峰值。在$D = 30\,\mathrm{\mu m}$、$R = 50\,\Omega$时，最优值为$W \approx 0.86\,\mathrm{\mu m}$，约$22\,\mathrm{GHz}$。增大探测器：最优点移向较厚的层和较低的带宽。高速探测器都很小。
:::

::: example 设计10 Gb/s光电二极管 {#ex-pin-design}
为一个直径$30\,\mathrm{\mu m}$、接$50\,\Omega$负载的顶部入射InGaAs p-i-n光电二极管设计i层厚度，使用插图中的参数，以获得最宽的带宽。求带宽、量子效率（假设增透膜理想）以及在$1550\,\mathrm{nm}$处的响应度。它适合用于$10\,\mathrm{Gb/s}$接收机吗？为了提高效率你会作何改动？
::: solution
面积为$A = \pi(15\,\mathrm{\mu m})^2 = 7.07\times10^{-10}\,\mathrm{m^2}$。令$f_{tr} = f_{RC}$：

$$
\frac{0.45v_{\mathrm{sat}}}{W} = \frac{W}{2\pi R_L\epsilon A} \quad\Rightarrow\quad W = \sqrt{0.45v_{\mathrm{sat}}\cdot2\pi R_L\epsilon A} = \sqrt{0.45\times6\times10^4\times2\pi\times50\times1.231\times10^{-10}\times7.07\times10^{-10}} = 0.86\,\mathrm{\mu m}.
$$

于是$f_{tr} = 0.45\times6\times10^4/0.86\times10^{-6} = 31.4\,\mathrm{GHz}$，$C_j = \epsilon A/W = 101\,\mathrm{fF}$，$f_{RC} = 31.5\,\mathrm{GHz}$，组合带宽为$31.4/\sqrt2 = 22\,\mathrm{GHz}$，对$10\,\mathrm{Gb/s}$（约需$7\,\mathrm{GHz}$）绰绰有余。效率只有$\eta = 1 - e^{-0.8\times0.86} = 0.50$，$\mathcal R = 0.50\times1.55/1.240 = 0.62\,\mathrm{A/W}$。

由于$22\,\mathrm{GHz}$是所需的三倍，我们可以加厚这一层：在$W = 2\,\mathrm{\mu m}$时，$f_{tr} = 13.5\,\mathrm{GHz}$，$f_{RC} = 73\,\mathrm{GHz}$，$f_{3\mathrm{dB}} = 13.3\,\mathrm{GHz}$，而$\eta = 0.80$，$\mathcal R = 1.0\,\mathrm{A/W}$。进一步的选择：采用反射式背接触，使光两次穿过该层；采用**波导光电二极管**，从侧面入射，使光沿长度方向被吸收而载流子穿过薄层——从而使效率与渡越时间解耦；或者在光纤耦合允许的情况下减小直径。
:::
:::

## 雪崩光电二极管 {#sec-apd}

当信号弱到光电流淹没在放大器噪声中时，在放大器加入其噪声之前在探测器内部放大电流是有益的。**雪崩光电二极管**（APD）借助碰撞电离做到这一点：在接近击穿的极高电场区域中，载流子在两次碰撞之间获得足够的能量来产生一个新的电子-空穴对，后者又可以继续电离，如此等等。每个初级光电子平均被倍增为$M$个电子，即**雪崩增益**，在InGaAs/InP APD中典型值为$5$–$20$，在硅中可达$100$或更大。

倍增本身是随机的：有些初级载流子产生许多次级载流子，另一些则很少。因此初级电流的散粒噪声被放大了超过$M^2$倍。

::: theorem APD的过剩噪声（麦金太尔） {#thm-excess}
平均增益为$M$的APD把初级散粒噪声倍增为

$$
\sigma_s^2 = 2qM^2F(M)(I_p + I_d)B, \qquad F(M) = kM + (1 - k)\left(2 - \frac1M\right) ,
$$ {#eq-excess}

其中$F$是**过剩噪声因子**，$k$是电离能力较弱的载流子与电离能力较强的载流子的电离系数之比，这里假定注入倍增区的是电离能力较强的载流子。总有$F \ge 1$；当$k \to 0$时$F \approx 2$，当$kM \gg 1$时$F \approx kM$。
:::

::: proof
通过求解均匀电场中雪崩所产生载流子数的均值和均方值来推导，见R. J. McIntyre, *IEEE Trans. Electron Devices* 13, 164 (1966)，以及Saleh与Teich的书第19章。结果的结构可以从定义$F = \overline{m^2}/\bar m^2$（均方增益除以平均增益的平方）看出：倍增后的噪声为$2q\overline{m^2}I_pB = 2qM^2FI_pB$。如果只有一种载流子电离（$k = 0$），雪崩是一个简单的分支过程，在载流子离开该区域时结束，其增益的起伏方差接近$M^2$，给出$F \to 2$。如果两种载流子都电离（$k > 0$），向后运动的次级空穴会开始新的链，过程自我反馈，偶尔出现的大爆发使$F$与$M$成正比增长。
:::

材料很重要。硅对电子有$k \approx 0.02$，可以在可见光和$850\,\mathrm{nm}$波长下制成优良的低噪声APD。用作InGaAs APD倍增层的InP（“吸收区与倍增区分离”结构）的$k \approx 0.4$–$0.5$；InAlAs约为$0.2$；锗接近$1$。雪崩增益还要经过若干个渡越时间才能建立起来，这使APD具有$100$–$300\,\mathrm{GHz}$量级的**增益带宽积**：在$10\,\mathrm{Gb/s}$下有用的增益被限制在约$10$。

::: warning 增益也倍增噪声
APD并不改善光电流本身的信噪比：由于$F > 1$，它反而使信噪比变差。它之所以有帮助，只是因为它把信号提升到**放大器**噪声之上，而它并不倍增放大器噪声。如果接收机已经受散粒噪声限制（例如因为前面有光放大器），APD只会增加过剩噪声。把$M$增大到超过其最优值也会降低SNR，因为过剩噪声比信号增长得更快。
:::

::: example 暗电流何时重要 {#ex-dark}
硅光子接收机中的一个锗光电二极管在其工作偏置下的暗电流为$1\,\mathrm{\mu A}$，远大于InGaAs二极管（$\sim10\,\mathrm{nA}$）。接收机的$B = 7.5\,\mathrm{GHz}$，$\sigma_T = 1.2\,\mathrm{\mu A}$。(a) 对p-i-n接收机，暗电流散粒噪声显著吗？(b) 使用具有相同暗电流（全部被倍增）的锗APD，工作在$M = 10$，$F = 5.95$。现在它显著吗？
::: solution
(a) $\sqrt{2qI_dB} = \sqrt{2\times1.602\times10^{-19}\times10^{-6}\times7.5\times10^9} = 49\,\mathrm{nA}$。其方差是热噪声方差的$(0.049/1.2)^2 = 0.17\,\%$：可以忽略。

(b) 经倍增后，暗噪声变为$\sqrt{2qM^2FI_dB} = 49\,\mathrm{nA}\times10\times\sqrt{5.95} = 1.20\,\mathrm{\mu A}$，与热噪声一样大——APD的好处大部分丧失了。这就是为什么暗电流是APD的一项关键指标，以及为什么暗电流大、$k$接近$1$的锗不适合做APD；实用的硅基锗APD以硅作为倍增层，那里$k$很小，并且只注入在锗中产生的光电流。实际APD的暗电流还有一个不被倍增的表面分量，它只在$M = 1$时增加噪声。
:::
:::

## 接收机噪声与信噪比 {#sec-snr}

光电二极管后面接一个**前端放大器**，几乎总是**跨阻放大器**（TIA）：一个带反馈电阻$R_f$的反相放大器，它以低输入阻抗把光电流转换为电压，使光电二极管的电容不会像简单负载电阻那样严重地限制带宽。其噪声用一个等效输入噪声电流来描述。对温度为$T$的电阻$R$，热噪声电流为$4k_BTB/R$（[[electronics-2/electronic-noise]]）；放大器会增加更多噪声，这用噪声系数$F_n$来概括：

$$
\sigma_T^2 = \frac{4k_BTF_nB}{R_L} ,
$$ {#eq-thermal}

其中$R_L$是负载（或反馈）电阻。接收机数据手册常常不是由元件来计算它，而是给出一个**等效输入噪声电流**，例如一个$10\,\mathrm{Gb/s}$ TIA在其带宽内为$1.2\,\mathrm{\mu A}$均方根值。

::: theorem 光接收机的信噪比 {#thm-snr}
一个采用增益为$M$、过剩噪声因子为$F(M)$的APD（对p-i-n二极管，$M = F = 1$），响应度为$\mathcal R$，暗电流为$I_d$，等效输入热噪声方差为$\sigma_T^2$的接收机，在接收光功率为$P$时有

$$
\mathrm{SNR} = \frac{(M\mathcal RP)^2}{2qM^2F(M)(\mathcal RP + I_d)B + \sigma_T^2} .
$$ {#eq-snr}

当$\sigma_T^2$占主导（**热噪声极限**）时，$\mathrm{SNR} \propto P^2$；当散粒噪声占主导（**散粒噪声极限**）时，$\mathrm{SNR} \propto P$。对$kM \gg 1$，使SNR最大的增益为

$$
M_{\mathrm{opt}} \approx \left(\frac{\sigma_T^2}{kqB(\mathcal RP + I_d)}\right)^{1/3} .
$$ {#eq-mopt}
:::

::: proof
信号是倍增后的光电流$M\mathcal RP$，而各噪声源——倍增的散粒噪声[[#eq-excess]]和热噪声——是相互独立的，所以它们的方差相加。分子分母同除以$M^2$，$\mathrm{SNR} = (\mathcal RP)^2/[2qF(M)(\mathcal RP + I_d)B + \sigma_T^2/M^2]$。取$F \approx kM$，分母为$2qkM(\mathcal RP + I_d)B + \sigma_T^2/M^2$，它在对$M$的导数为零处取极小值：$2qk(\mathcal RP + I_d)B = 2\sigma_T^2/M^3$，由此得[[#eq-mopt]]。
:::

::: widget plot
f: 10*log10((0.9*x*1e-3*10^(P/10))^2/(2*1.602e-19*7.5e9*x^2*(k*x + (1 - k)*(2 - 1/x))*0.9*1e-3*10^(P/10) + (1.2e-6)^2)); 10*log10((0.9*1e-3*10^(P/10))^2/(2*1.602e-19*7.5e9*0.9*1e-3*10^(P/10)))
x: 1, 60
y: 0, 35
sliders: P=-30:-40:-15:0.5; k=0.5:0.02:1:0.01
labels: \mathrm{SNR}\ (\mathrm{dB}),\ \text{APD}; \text{散粒噪声极限}
caption: 由[[#eq-snr]]得到的$10\,\mathrm{Gb/s}$接收机（噪声带宽$7.5\,\mathrm{GHz}$，$\mathcal R = 0.9\,\mathrm{A/W}$，热噪声$1.2\,\mathrm{\mu A}$均方根值）的信噪比随APD增益$M$的变化，接收功率为$P$（以dBm计），电离系数比为$k$。橙线是无放大器噪声的理想p-i-n二极管的散粒噪声极限。在$M = 1$（p-i-n二极管）时热噪声占主导，SNR远低于该极限。提高$M$会改善SNR，直到过剩噪声占上风；最优点很宽。把$k$降到$0.02$（类似硅）：最优增益升高，SNR接近该极限到$3\,\mathrm{dB}$以内（$F \to 2$）。提高$P$：最优增益下降。
:::

::: quiz
在APD接收机前面加一个光放大器，使信号提高到接收机受限于光的放大噪声而不是热噪声。现在最佳的APD增益是多少？
- [x] $M = 1$，或APD所允许的尽可能低的值
- [ ] 与之前相同的最优值
- [ ] 尽可能高，以进一步放大信号
- [ ] $M = 1/k$
::: solution
APD同样地倍增信号和光噪声，并在此之上加入它自己的过剩噪声$F(M)$。它唯一的好处是把信号提升到热噪声之上，而热噪声已不再占主导。当$\sigma_T$可以忽略时，[[#eq-mopt]]给出$M_{\mathrm{opt}} \to 1$。光前置放大接收机使用p-i-n二极管。
:::
:::

## 误码率与灵敏度 {#sec-ber}

对数字接收机而言，性能指标是误码率（BER）。经过前端和滤波器后，接收机在每个比特采样一次信号，并与一个门限比较。如果“1”产生平均电流$I_1$，带有标准差为$\sigma_1$的高斯噪声，而“0”产生$I_0$，标准差为$\sigma_0$，那么当噪声把一个样本推过门限时就发生错误。高斯模型精确地符合热噪声，并在每比特计到许多电子时很好地符合放大后的散粒噪声。（高斯噪声中的最佳检测在[[communication-systems/optimal-detection]]中讨论。）

::: theorem 误码率与Q因子 {#thm-q}
对于等概比特以及使错误最少的门限（近似为$I_{th} = (\sigma_0I_1 + \sigma_1I_0)/(\sigma_0 + \sigma_1)$），误码率为

$$
\mathrm{BER} = \frac12\operatorname{erfc}\!\left(\frac{Q}{\sqrt2}\right) \approx \frac{e^{-Q^2/2}}{Q\sqrt{2\pi}}, \qquad Q = \frac{I_1 - I_0}{\sigma_1 + \sigma_0} .
$$ {#eq-ber}

$\mathrm{BER} = 10^{-9}$要求$Q = 6.0$，$10^{-12}$要求$Q = 7.0$。
:::

::: proof
当“1”的样本落到$I_{th}$以下时出错，概率为$\tfrac12\operatorname{erfc}((I_1 - I_{th})/\sigma_1\sqrt2)$；当“0”的样本超过$I_{th}$时出错，概率为$\tfrac12\operatorname{erfc}((I_{th} - I_0)/\sigma_0\sqrt2)$。BER是两者的平均。在所述门限下，$(I_1 - I_{th})/\sigma_1 = (I_{th} - I_0)/\sigma_0 = (I_1 - I_0)/(\sigma_0 + \sigma_1) = Q$，所以两个概率都等于$\tfrac12\operatorname{erfc}(Q/\sqrt2)$。（这个门限使两个自变量相等；当$\sigma_0 \neq \sigma_1$时精确的极小值略有不同，但差别可以忽略。）渐近形式由$\operatorname{erfc}(x) \approx e^{-x^2}/(x\sqrt\pi)$得出。
:::

::: widget plot
f: log10(0.5*(1 - erf(x/sqrt(2)))); log10(exp(-x^2/2)/(x*sqrt(2*pi)))
x: 1, 8
y: -15, 0
hlines: -9; -12
labels: \log_{10}\mathrm{BER}; \text{渐近形式}
caption: 由[[#eq-ber]]得到的误码率（对数）随$Q$因子的变化，并给出渐近近似$e^{-Q^2/2}/(Q\sqrt{2\pi})$。曲线非常陡：从$Q = 6$到$Q = 7$（对于受热噪声限制的接收机，相当于光功率增加$1.3\,\mathrm{dB}$）使BER降低一千倍，从$10^{-9}$降到$10^{-12}$。采用前向纠错的系统工作在约$10^{-3}$–$10^{-2}$的纠错前BER下，即$Q \approx 2.3$–$3$，其余交给译码器完成。
:::

::: theorem 受热噪声限制的p-i-n接收机的灵敏度 {#thm-sensitivity}
对于$I_0 = 0$（消光比无穷大）且热噪声占主导的通断键控，达到给定$Q$所需的平均接收功率为

$$
\bar P_{\mathrm{rec}} = \frac{Q\sigma_T}{\mathcal R} .
$$ {#eq-sensitivity}
:::

::: proof
平均功率是$P_1$与$P_0 = 0$的平均，所以$I_1 = 2\mathcal R\bar P$。由$\sigma_0 = \sigma_1 = \sigma_T$，$Q = I_1/2\sigma_T = \mathcal R\bar P/\sigma_T$，由此得[[#eq-sensitivity]]。
:::

因此受热噪声限制的接收机的灵敏度按$\sigma_T \propto \sqrt B$变化：比特率加倍使灵敏度损失$1.5\,\mathrm{dB}$（实际中更多，因为更快的放大器噪声更大）。

::: example p-i-n接收机与APD接收机的灵敏度 {#ex-sensitivity}
一台$10\,\mathrm{Gb/s}$接收机的噪声带宽为$7.5\,\mathrm{GHz}$，等效输入热噪声为$\sigma_T = 1.2\,\mathrm{\mu A}$均方根值。求其在$\mathrm{BER} = 10^{-9}$时的灵敏度：(a) 使用$\mathcal R = 0.9\,\mathrm{A/W}$的p-i-n光电二极管；(b) 使用初级响应度相同、$k = 0.5$、工作在$M = 10$的InGaAs/InP APD；(c) 将两者与量子极限比较。
::: solution
(a) 由[[#eq-sensitivity]]，$\bar P = 6\times1.2\times10^{-6}/0.9 = 8.0\,\mathrm{\mu W}$，即$-21.0\,\mathrm{dBm}$。检验假设：在这一功率下“1”的电流为$14.4\,\mathrm{\mu A}$，散粒噪声$\sqrt{2qIB} = 0.19\,\mathrm{\mu A}$，与$1.2\,\mathrm{\mu A}$相比很小。

(b) 使用APD时，$F = 0.5\times10 + 0.5\times(2 - 0.1) = 5.95$。现在$I_1 = 2M\mathcal R\bar P$，$\sigma_0 = \sigma_T$，$\sigma_1 = \sqrt{2qM^2F\cdot2\mathcal R\bar P\,B + \sigma_T^2}$。对$\bar P$数值求解条件$Q = I_1/(\sigma_0 + \sigma_1) = 6$：$\bar P = 1.09\,\mathrm{\mu W}$，即$-29.6\,\mathrm{dBm}$。（检验：$I_1 = 2\times10\times0.9\times1.09\,\mathrm{\mu A} = 19.6\,\mathrm{\mu A}$；“1”的倍增散粒噪声为$\sqrt{2\times1.6\times10^{-19}\times100\times5.95\times1.96\times10^{-6}\times7.5\times10^9} = 1.67\,\mathrm{\mu A}$，所以$\sigma_1 = \sqrt{1.67^2 + 1.2^2} = 2.06\,\mathrm{\mu A}$，$Q = 19.6/(1.2 + 2.06) = 6.0$。）APD使灵敏度改善了$8.6\,\mathrm{dB}$。对$M$作数值优化得$M \approx 18$和$-30.3\,\mathrm{dBm}$，只好$0.7\,\mathrm{dB}$——最优点很平坦，而增益带宽积支持选择较低的增益。

(c) $10\,\mathrm{Gb/s}$下的量子极限为$-48.9\,\mathrm{dBm}$（[[#thm-quantum-limit]]）。p-i-n接收机与之相差$28\,\mathrm{dB}$，APD接收机相差$19\,\mathrm{dB}$；这一差距来自放大器噪声。
:::
:::

::: quiz
一台受热噪声限制的p-i-n接收机的BER为$10^{-9}$。接收光功率降低$1\,\mathrm{dB}$。新的BER大约是多少？
- [ ] $10^{-8}$
- [x] 在$10^{-7}$与$10^{-6}$之间
- [ ] $10^{-3}$
- [ ] 仍为$10^{-9}$，因为$1\,\mathrm{dB}$在噪声范围之内
::: solution
在热噪声极限下$Q \propto P$。$1\,\mathrm{dB}$的下降使$P$从而$Q$乘以$10^{-0.1} = 0.794$：$Q$从$6.0$变为$4.77$，而$\tfrac12\operatorname{erfc}(4.77/\sqrt2) = 9\times10^{-7}$。一分贝的损失使BER变差三个数量级——这就是瀑布曲线的陡峭程度。
:::
:::

### 实际中的代价

有几种效应使实际接收机比[[#eq-sensitivity]]的预言需要更多的功率，链路预算为每种效应分配一个以分贝计的**功率代价**。

- **有限消光比。** 偏置在阈值以上的激光器在发送“0”时也发射一些功率：$P_0 = rP_1$。在相同平均功率下眼图张开度$I_1 - I_0$缩小，在热噪声极限下代价为$\delta_{ex} = 10\log_{10}[(1 + r)/(1 - r)]$——对$10\,\mathrm{dB}$的消光比（$r = 0.1$）为$0.87\,\mathrm{dB}$。
- **码间干扰**由色散或有限带宽引起，使眼图闭合。
- **定时抖动**使采样偏离眼图中心。
- 激光器的**相对强度噪声**和多模激光器的**模分配噪声**加入与功率成正比的噪声，任何功率的增加都无法克服——形成**误码率平台**。

::: application 光前置放大接收机与相干接收机
在光电二极管前放置一个光放大器（[[photonics/optical-communication]]），把信号提升到远高于热噪声，使接收机转而受放大器的自发辐射噪声限制；这样的接收机可以达到距量子极限约$3$–$6\,\mathrm{dB}$以内。**相干接收机**在一对平衡光电二极管上把微弱信号与一个强的本振激光混频；大的本振功率把信号提升到热噪声之上而不带来过剩噪声，并使光的相位和偏振可以被获取，从而能检测调相和QAM格式，并以数字方式消除色散。偏置在击穿电压以上的**单光子雪崩二极管**能对单个光子计数，用于激光雷达和量子通信。
:::

::: history
赫兹（Heinrich Hertz）于1887年观察到紫外光有助于火花跳跃，爱因斯坦（Albert Einstein）于1905年用能量为$h\nu$的光量子解释了光电效应，这项工作是他获得1921年诺贝尔奖时被引用的成果。肖特基（Walter Schottky）于1918年预言了真空管中的散粒噪声；约翰逊（John Johnson）测量了热噪声，奈奎斯特（Harry Nyquist）于1928年对它作出了解释。西泽润一（Jun-ichi Nishizawa）于1950年发明了p-i-n二极管。硅和锗中光电流的雪崩倍增在20世纪60年代初得到研究，麦金太尔（Richard McIntyre）于1966年发表了雪崩过剩噪声理论。珀索尼克（Stewart Personick）1973年发表在《贝尔系统技术杂志》（*Bell System Technical Journal*）上的论文确立了至今仍在使用的光接收机灵敏度计算方法。
:::

## 后续内容

这里求得的灵敏度是[[photonics/optical-communication]]中功率预算的出发点，在那里光放大器把占主导的噪声从热噪声变为放大的自发辐射，信噪比以光学方式测量。这里的噪声与检测理论是普遍的：匹配滤波器和Q函数在[[communication-systems/optimal-detection]]中再次出现，这里所用的高斯近似在[[random-signals/gaussian-noise]]中加以考察。作为无偏置的电源运行时，大面积光电二极管就成为[[photonics/photovoltaics]]中的太阳能电池。

::: summary
- 光电探测器输出$I_p = \mathcal RP$，$\mathcal R = \eta\lambda_0/1.24\,\mathrm{\mu m}$ A/W；光子的到达是随机的，产生散粒噪声$2qIB$。
- 通断键控的量子极限为$P_e = \tfrac12e^{-N_1}$：对$\mathrm{BER} = 10^{-9}$平均每比特$10$个光子，在$10\,\mathrm{Gb/s}$和$1550\,\mathrm{nm}$下为$-48.9\,\mathrm{dBm}$。
- p-i-n二极管在效率$1 - e^{-\alpha W}$与渡越时间带宽$0.45v_{\mathrm{sat}}/W$之间折中；电容$\epsilon A/W$设定了RC极限，最佳带宽在两者相等处。
- APD把光电流倍增$M$倍，但加入过剩噪声$F(M) = kM + (1 - k)(2 - 1/M)$；低$k$（硅）最好，最优增益在过剩噪声与放大器噪声之间取得平衡。
- 接收机SNR为$(M\mathcal RP)^2/[2qM^2F(\mathcal RP + I_d)B + \sigma_T^2]$；大多数直接检测接收机受热噪声限制。
- 在高斯噪声下$\mathrm{BER} = \tfrac12\operatorname{erfc}(Q/\sqrt2)$，$Q = (I_1 - I_0)/(\sigma_1 + \sigma_0)$；$Q = 6$给出$10^{-9}$，在其附近每分贝BER约下降一千倍。
- 受热噪声限制的p-i-n接收机需要$\bar P = Q\sigma_T/\mathcal R$；消光比、码间干扰和抖动会增加功率代价。
:::

## 习题

::: exercise 响应度与光电流 {level=1 check="0.85*1.31/1.23984*20e-6"}
一个InGaAs光电二极管在$1310\,\mathrm{nm}$处的量子效率为$85\,\%$。求其响应度以及$20\,\mathrm{\mu W}$产生的光电流（以安培计）。
::: solution
$\mathcal R = 0.85\times1.31/1.240 = 0.898\,\mathrm{A/W}$；$I_p = 0.898\times20\,\mathrm{\mu A} = 18.0\,\mathrm{\mu A} = 1.80\times10^{-5}\,\mathrm A$。
:::
:::

::: exercise 散粒噪声 {level=1 check="sqrt(2*1.602e-19*50e-6*2e9)"}
在$2\,\mathrm{GHz}$的噪声带宽内观察$50\,\mathrm{\mu A}$的光电流。求散粒噪声电流的均方根值（以安培计）。
::: solution
$\sigma = \sqrt{2qIB} = \sqrt{2\times1.602\times10^{-19}\times5\times10^{-5}\times2\times10^9} = 1.79\times10^{-7}\,\mathrm A$，即$0.18\,\mathrm{\mu A}$。
:::
:::

::: exercise 量子极限灵敏度 {level=1 check="10*log10(10*6.62607015e-34*299792458/1.31e-6*2.5e9/1e-3)"}
求$2.5\,\mathrm{Gb/s}$、$1310\,\mathrm{nm}$的通断键控接收机在$\mathrm{BER} = 10^{-9}$时的量子极限灵敏度（以dBm计）。
::: solution
$h\nu = 1.517\times10^{-19}\,\mathrm J$；$\bar P = 10h\nu B = 10\times1.517\times10^{-19}\times2.5\times10^9 = 3.79\,\mathrm{nW}$，即$10\log_{10}(3.79\times10^{-6}) = -54.2\,\mathrm{dBm}$。
:::
:::

::: exercise 渡越时间极限与RC极限 {level=2 check="1/sqrt((3e-6/(0.45*1e5))^2+(2*pi*50*11.7*8.854e-12*pi*(50e-6)^2/3e-6)^2)"}
一个用于$850\,\mathrm{nm}$的硅p-i-n光电二极管的i层厚$3\,\mathrm{\mu m}$，直径为$100\,\mathrm{\mu m}$，$\epsilon_r = 11.7$，$v_{\mathrm{sat}} = 10^7\,\mathrm{cm/s}$，驱动$50\,\Omega$负载。求$f_{tr}$、$C_j$、$f_{RC}$和组合带宽（以赫兹计）。
::: solution
$f_{tr} = 0.45\times10^5/3\times10^{-6} = 15\,\mathrm{GHz}$。$A = \pi(50\,\mathrm{\mu m})^2 = 7.85\times10^{-9}\,\mathrm{m^2}$，$C_j = 11.7\times8.854\times10^{-12}\times7.85\times10^{-9}/3\times10^{-6} = 0.271\,\mathrm{pF}$，$f_{RC} = 1/(2\pi\times50\times0.271\,\mathrm{pF}) = 11.7\,\mathrm{GHz}$。组合带宽：$1/\sqrt{1/15^2 + 1/11.7^2} = 9.3\,\mathrm{GHz}$（$9.3\times10^9\,\mathrm{Hz}$）。在$850\,\mathrm{nm}$处（$\alpha = 850\,\mathrm{cm^{-1}}$）吸收效率只有$1 - e^{-0.255} = 22\,\%$，这是在间接带隙材料中追求速度的代价。
:::
:::

::: exercise 过剩噪声因子 {level=2 check="0.45*12+(1-0.45)*(2-1/12)"}
计算$k = 0.45$的InP倍增APD在$M = 12$时的$F(M)$，以及$k = 0.02$的硅APD在$M = 100$时的$F(M)$。给出前者。
::: solution
InP：$F = 0.45\times12 + 0.55\times(2 - 1/12) = 5.40 + 1.054 = 6.45$（$8.1\,\mathrm{dB}$）。硅：$F = 0.02\times100 + 0.98\times(2 - 0.01) = 2.0 + 1.95 = 3.95$（$6.0\,\mathrm{dB}$）——尽管增益大八倍，过剩噪声却更小。
:::
:::

::: exercise 消光比代价 {level=2 check="10*log10((1+10^(-0.8))/(1-10^(-0.8)))"}
对$P_0 = rP_1$的发射机，推导受热噪声限制的接收机的功率代价$\delta_{ex} = 10\log_{10}[(1 + r)/(1 - r)]$，并对$8\,\mathrm{dB}$的消光比计算其值（以dB计）。
::: solution
平均功率为$\bar P = (P_1 + P_0)/2 = P_1(1 + r)/2$，眼图张开度为$I_1 - I_0 = \mathcal R P_1(1 - r) = 2\mathcal R\bar P(1 - r)/(1 + r)$。在热噪声极限下$Q = (I_1 - I_0)/2\sigma_T$，所以要得到相同的$Q$，$\bar P$需要比$r = 0$时大$(1 + r)/(1 - r)$倍。对$8\,\mathrm{dB}$，$r = 10^{-0.8} = 0.158$，$\delta_{ex} = 10\log_{10}(1.158/0.842) = 1.38\,\mathrm{dB}$。
:::
:::

::: exercise 由元件构成的2.5 Gb/s接收机 {level=2 check="6*sqrt(4*1.380649e-23*300*2*1.9e9/50)/0.9"}
一台$2.5\,\mathrm{Gb/s}$接收机的噪声带宽为$1.9\,\mathrm{GHz}$，有一个$300\,\mathrm K$下的$50\,\Omega$负载，其后接噪声系数为$3\,\mathrm{dB}$（$F_n = 2$）的放大器，以及一个$\mathcal R = 0.9\,\mathrm{A/W}$的p-i-n二极管。求$\sigma_T$以及$\mathrm{BER} = 10^{-9}$时的灵敏度（以瓦计）。有效$R_f = 1\,\mathrm{k\Omega}$（$F_n$相同）的TIA会好多少（以dB计）？
::: solution
$\sigma_T = \sqrt{4k_BTF_nB/R_L} = \sqrt{4\times1.381\times10^{-23}\times300\times2\times1.9\times10^9/50} = 1.12\,\mathrm{\mu A}$。灵敏度$\bar P = 6\times1.12/0.9\,\mathrm{\mu W} = 7.5\,\mathrm{\mu W}$（$7.5\times10^{-6}\,\mathrm W$，$-21.3\,\mathrm{dBm}$）。取$R_f = 1\,\mathrm{k\Omega}$时，$\sigma_T$下降为$1/\sqrt{20}$，即缩小$4.47$倍，$\bar P$也一样：好$6.5\,\mathrm{dB}$。这正是跨阻放大器的意义：大的反馈电阻给出低噪声，而放大器的增益使输入阻抗——从而RC时间常数——保持很低。
:::
:::

::: exercise 最优雪崩增益 {level=3}
(a) 从[[#eq-snr]]出发，取$F(M) = kM + (1 - k)(2 - 1/M)$且不作近似，把最优增益的条件写成关于$M$的多项式方程。(b) 对$\sigma_T = 1.2\,\mathrm{\mu A}$、$B = 7.5\,\mathrm{GHz}$、$\mathcal RP = 1\,\mathrm{\mu A}$、$I_d = 0$和$k = 0.5$，计算近似式[[#eq-mopt]]，并数值求解精确条件。(c) 由此得到的SNR是多少，它离散粒噪声极限有多远？
::: hint
使$D(M) = 2qI_pB\,F(M) + \sigma_T^2/M^2$最小，其中$F(M) = kM + 2(1 - k) - (1 - k)/M$。
:::
::: solution
(a) $\dd D/\dd M = 2qI_pB[k + (1 - k)/M^2] - 2\sigma_T^2/M^3 = 0$，即$kM^3 + (1 - k)M - \sigma_T^2/(qI_pB) = 0$。

(b) $\sigma_T^2/(qI_pB) = 1.44\times10^{-12}/(1.602\times10^{-19}\times10^{-6}\times7.5\times10^9) = 1199$。近似式给出$M = (1199/0.5)^{1/3} = 13.4$。精确的三次方程$0.5M^3 + 0.5M - 1199 = 0$给出$M = 13.36$——近似非常好，因为$kM \gg 1$。

(c) 在$M = 13.4$处，$F = 6.68 + 0.5(2 - 0.075) = 7.64$。SNR为$I_p^2/[2qI_pBF + \sigma_T^2/M^2] = 10^{-12}/[1.84\times10^{-14} + 8.07\times10^{-15}] = 37.8$（$15.8\,\mathrm{dB}$）。散粒噪声极限为$I_p/2qB = 416$（$26.2\,\mathrm{dB}$），好$10.4\,\mathrm{dB}$；没有APD（$M = 1$）时SNR为$10^{-12}/(1.44\times10^{-12} + 2.4\times10^{-15}) = 0.69$，即$-1.6\,\mathrm{dB}$。
:::
:::

::: exercise 为长距离无放大链路设计接收机 {level=3}
一条$1550\,\mathrm{nm}$的$2.5\,\mathrm{Gb/s}$链路必须跨越$150\,\mathrm{km}$、含熔接点为$0.2\,\mathrm{dB/km}$的光纤，另有$1\,\mathrm{dB}$的连接器损耗和$3\,\mathrm{dB}$的系统余量。DFB发射机以$10\,\mathrm{dB}$的消光比注入$+3\,\mathrm{dBm}$；色散造成$1\,\mathrm{dB}$的代价。(a) 需要多大的接收机灵敏度？(b) 上一题的p-i-n接收机（取$R_f = 1\,\mathrm{k\Omega}$）能满足吗？(c) 如果不能，改善$8\,\mathrm{dB}$的InGaAs/InP APD够吗？
::: solution
(a) 损耗为$150\times0.2 + 1 = 31\,\mathrm{dB}$；加上余量和色散代价为$35\,\mathrm{dB}$。消光比代价为$0.87\,\mathrm{dB}$，我们把它加到对接收机的要求上。接收功率为$3 - 31 = -28\,\mathrm{dBm}$，所以接收机必须对理想消光信号在$-28 - 3 - 1 - 0.87 = -32.9\,\mathrm{dBm}$下达到$\mathrm{BER} = 10^{-9}$。

(b) p-i-n TIA接收机为$-21.3 - 6.5 = -27.8\,\mathrm{dBm}$：差约$5\,\mathrm{dB}$。

(c) 使用APD时为$-27.8 - 8 = -35.8\,\mathrm{dBm}$，满足$-32.9\,\mathrm{dBm}$且还有$2.9\,\mathrm{dB}$的富余。这种长度的无放大链路是海底沿岸链路和乡村线路的典型情况；超过约$200\,\mathrm{km}$，光放大器比进一步改进接收机更便宜。
:::
:::
