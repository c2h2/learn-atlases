打开几乎任何一种电气设备——变压器、电动机、继电器、电源中的扼流圈——你都会看到绕在铁上的铜。铜承载电流；铁承载**磁通**。铁的磁导率是空气的几千倍，因此它把绕组产生的磁场聚集起来，并沿选定的路径引导它：穿过变压器的次级绕组，或者跨过电动机狭窄的气隙，在那里产生有用的力。由于磁场被约束住了，设计这些装置时我们无须在三维空间中求解麦克斯韦方程组。寥寥几行安培环路定律与高斯定律就把问题化为一个**磁路**：磁动势扮演电压的角色，磁通扮演电流的角色，磁阻扮演电阻的角色。

本章建立这一模型，然后面对它的局限。我们定义磁动势与磁阻，并由场方程推导出磁路定律；我们加入气隙与边缘效应；我们通过磁链、电感以及以后各章都要用到的电动势方程$E = 4.44fN\Phi_{\max}$，把磁通与绕组联系起来。然后我们转向铁本身：非线性的磁化曲线与饱和、使铁心发热的磁滞与涡流，最后是完全不需要绕组就能提供磁通的永磁体。场论来自[[electromagnetics/magnetostatics]]与[[electromagnetics/induction-inductance]]；这里我们像工程师那样使用它。

## 磁动势、磁通与磁阻

回顾静磁学的两条场定律。**安培环路定律**指出，磁场强度$\mathbf H$沿任一闭合路径的线积分，等于穿过以该路径为边界的任一曲面的总电流，$\oint_C\mathbf H\cdot\mathrm d\mathbf l = I_{\text{enc}}$。**磁场的高斯定律**指出，磁通密度$\mathbf B$没有源：穿出任一闭合曲面的净磁通为零，$\oint_S\mathbf B\cdot\mathrm d\mathbf A = 0$。在线性各向同性材料中，两个场的关系为$\mathbf B = \mu\mathbf H = \mu_r\mu_0\mathbf H$，其中$\mu_0 = 4\pi\times10^{-7}\,\mathrm{H/m}$。对电工钢，在中等磁通密度下相对磁导率$\mu_r$约在$2000$到$8000$之间；对铁氧体，在$1000$到$10\,000$之间；对空气、铜和绝缘材料则为$1$。

考虑一个环形或矩形铁心，截面积为$A_c$，平均磁路长度为$l_c$，绕有$N$匝线圈，通以电流$i$。沿铁心中心线的闭合路径恰好环绕电流$i$共$N$次。

::: definition 磁动势、磁通与磁阻 {#def-reluctance}
通以电流$i$的$N$匝绕组的**磁动势**为$\mathcal F = Ni$，单位为安匝（A或At）。穿过截面$S$的**磁通**为$\phi = \int_S\mathbf B\cdot\mathrm d\mathbf A$，单位为韦伯（$1\,\mathrm{Wb} = 1\,\mathrm{V\,s}$）。长为$l$、面积为$A$、磁导率为$\mu$的一段均匀磁性材料具有**磁阻**

$$
\mathcal R = \frac{l}{\mu A}\qquad(\mathrm{A/Wb} = \mathrm{H^{-1}}),
$$ {#eq-reluctance}

其上的**磁压降**为$\mathcal F_k = H_kl = \mathcal R\phi$。倒数$\mathcal P = 1/\mathcal R$称为**磁导**。
:::

与电阻$R = l/(\sigma A)$的类比在形式上是精确的：磁导率代替了电导率。但在实质上并不精确。磁通并不"流动"，在磁阻中也不消耗功率；而且磁路的"绝缘体"（空气，$\mu_r = 1$）只比"导体"差几千倍，而铜的导电性比塑料好约$10^{20}$倍。因此磁路总是有泄漏的，磁路模型是一种近似，其好坏取决于铁对场的约束程度。

::: theorem 磁路定律 {#thm-magnetic-circuit}
设磁通被约束在由若干磁路段组成的网络中，每段截面均匀，$\mathbf B$在每个截面上均匀且平行于路径。则

1. （**磁通定律**）在任一磁路节点处，流出的磁通之和为零：$\sum_k\phi_k = 0$；
2. （**磁动势定律**）沿任一闭合磁回路，各段磁压降之和等于所包围绕组的磁动势之和：$\sum_k\mathcal R_k\phi_k = \sum_j N_ji_j$。

对于由若干段串联而成的单一回路，$\phi = Ni/\sum_k\mathcal R_k$，因此串联磁阻相加，并联磁阻则像并联电阻那样合成。
:::

::: proof
(1) 用一个与每条路径各相交一次的闭合曲面包围该节点。由高斯定律，$\oint\mathbf B\cdot\mathrm d\mathbf A = 0$。由于磁通被约束在路径中，只有各路径的截面有贡献，于是得到$\sum_k\phi_k = 0$，其中$\phi_k$以流出为正。

(2) 沿各路径的中心线取闭合回路，应用安培环路定律。在第$k$段上，$\mathbf H$平行于路径且大小恒为$H_k = B_k/\mu_k = \phi_k/(\mu_kA_k)$，所以该段贡献$H_kl_k = \phi_kl_k/(\mu_kA_k) = \mathcal R_k\phi_k$。回路环绕每个绕组的导体$N_j$次，所以包围的电流为$\sum_jN_ji_j$（符号由右手定则确定）。对单一回路，所有$\phi_k$都等于$\phi$，因此$\phi\sum_k\mathcal R_k = Ni$。
:::

这些假设很重要。该定理忽略了**漏磁通**——它经绕组周围的空气闭合，而不沿铁心走——也忽略了**边缘效应**，即磁通在气隙处的向外扩散。它还假设$\mu$为常数，这只在饱和以下才成立。在这些前提下，本课程中的每个磁路都用这两条定律求解。

### 气隙与边缘效应

电动机需要气隙，转子才能转动；电感器则有意开一个气隙。由于铁的$\mu_r$高达几千，零点几毫米的气隙通常就比几十厘米长的铁具有更大的磁阻，并在磁路中起主导作用。

在短气隙处，磁力线向外鼓出，因此气隙的有效面积大于铁心端面的面积。对于矩形端面$a\times b$之间长为$g$的气隙，一种简单而广泛使用的修正是在每个尺寸上加上气隙长度：$A_g \approx (a + g)(b + g)$。当$g$比$a$和$b$小得多时它是准确的；对于较大的气隙，则使用有限元场计算。

::: example 带气隙的铁心 {#ex-gap}
一个截面为$3\,\mathrm{cm}\times3\,\mathrm{cm}$正方形的铁心，平均铁心磁路长度$l_c = 30\,\mathrm{cm}$，相对磁导率$\mu_r = 4000$。它有一个气隙$g = 0.5\,\mathrm{mm}$，绕组为$N = 500$匝，$i = 1\,\mathrm A$。求铁心中的磁通与磁通密度：(a) 忽略边缘效应；(b) 计入边缘效应修正。
::: solution
铁心面积为$A_c = 9\times10^{-4}\,\mathrm{m^2}$。两个磁阻为

$$
\mathcal R_c = \frac{l_c}{\mu_r\mu_0A_c} = \frac{0.3}{4000\times4\pi\times10^{-7}\times9\times10^{-4}} = 6.63\times10^4\,\mathrm{A/Wb},
$$

$$
\mathcal R_g = \frac{g}{\mu_0A_c} = \frac{5\times10^{-4}}{4\pi\times10^{-7}\times9\times10^{-4}} = 4.42\times10^5\,\mathrm{A/Wb}.
$$

(a) 磁动势为$Ni = 500\,\mathrm A$，所以$\phi = 500/(6.63\times10^4 + 4.42\times10^5) = 9.83\times10^{-4}\,\mathrm{Wb}$，$B_c = \phi/A_c = 1.09\,\mathrm T$。半毫米的气隙具有$30\,\mathrm{cm}$铁心近七倍的磁阻。在$500\,\mathrm{A}$的磁动势中，有$435\,\mathrm A$用在了气隙上。

(b) 计入边缘效应，$A_g = (0.0305)^2 = 9.30\times10^{-4}\,\mathrm{m^2}$，所以$\mathcal R_g = 4.28\times10^5\,\mathrm{A/Wb}$，$\phi = 1.012\times10^{-3}\,\mathrm{Wb}$。铁心中的磁通密度为$1.12\,\mathrm T$，气隙中为$1.09\,\mathrm T$。这里边缘效应使磁通增加了约$3\,\%$；气隙越宽，这一影响增长得越快。
:::
:::

::: warning H在气隙两侧不连续
在与磁通垂直的铁—空气界面上，$\mathbf B$的法向分量连续（高斯定律），所以面积相等时$B_g \approx B_c$。而磁场**强度**跳变$\mu_r$倍：在[[#ex-gap]]中，铁中$H_c = 217\,\mathrm{A/m}$，而气隙中$H_g = 8.7\times10^5\,\mathrm{A/m}$。绝不要把$H$原封不动地带过气隙，也绝不要用铁的$\mu_r$计算气隙的磁压降。
:::

当磁路分支时，磁路就成为一个网络。

::: example 三柱铁心 {#ex-three-limb}
一个壳式铁心，中柱面积为$8\,\mathrm{cm^2}$，有$0.2\,\mathrm{mm}$的气隙，绕组为$400$匝、通以$1.5\,\mathrm A$。两个边柱的面积各为$4\,\mathrm{cm^2}$；左柱气隙为$0.5\,\mathrm{mm}$，右柱气隙为$1.0\,\mathrm{mm}$。把铁视为磁导率无穷大，并忽略边缘效应。求各柱中的磁通密度以及绕组的电感。
::: solution
铁是理想的，只有气隙有磁阻：

$$
\mathcal R_{\text{cen}} = \frac{2\times10^{-4}}{\mu_0(8\times10^{-4})} = 1.99\times10^5, \quad \mathcal R_{\text{L}} = \frac{5\times10^{-4}}{\mu_0(4\times10^{-4})} = 9.95\times10^5, \quad \mathcal R_{\text{R}} = 1.99\times10^6\,\mathrm{A/Wb}.
$$

中柱的磁通在两个并联的边柱之间分配：$\mathcal R_{\text L}\parallel\mathcal R_{\text R} = 6.63\times10^5\,\mathrm{A/Wb}$。绕组看到的总磁阻为$8.62\times10^5\,\mathrm{A/Wb}$，所以

$$
\phi_{\text{cen}} = \frac{400\times1.5}{8.62\times10^5} = 6.96\times10^{-4}\,\mathrm{Wb}.
$$

由分磁通公式，$\phi_{\text L} = \phi_{\text{cen}}\mathcal R_{\text R}/(\mathcal R_{\text L} + \mathcal R_{\text R}) = 4.64\times10^{-4}\,\mathrm{Wb}$，$\phi_{\text R} = 2.32\times10^{-4}\,\mathrm{Wb}$。磁通密度为$B_{\text{cen}} = 0.87\,\mathrm T$、$B_{\text L} = 1.16\,\mathrm T$、$B_{\text R} = 0.58\,\mathrm T$。提前用到[[#eq-inductance]]，电感为$L = N^2/\mathcal R_{\text{tot}} = 400^2/8.62\times10^5 = 0.186\,\mathrm H$。

注意窄的左柱磁通密度最高：在实际铁心中它会最先饱和。
:::
:::

## 磁链、电感与感应电压

绕组通过其**磁链**"看到"铁心。若$N$匝中的每一匝都包围同一铁心磁通$\phi$，则交链的总磁通为$N\phi$。

::: definition 磁链与电感 {#def-inductance}
绕组的**磁链**为$\lambda = \sum_{\text{turns}}\phi_{\text{turn}}$；当所有匝交链同一磁通时它等于$N\phi$。若$\lambda$与绕组电流成正比，则**电感**为$L = \lambda/i$。对于绕在总磁阻为$\mathcal R$的磁路上的$N$匝绕组，

$$
L = \frac{N\phi}{i} = \frac{N^2}{\mathcal R} = N^2\mathcal P.
$$ {#eq-inductance}
:::

由此得到两条实用的结论。电感随匝数的**平方**增长，因为$N$加倍时，磁动势与交链所产生磁通的匝数都加倍。并且由于气隙通常在$\mathcal R$中起主导作用，带气隙铁心的电感由气隙决定，几乎不依赖于铁的磁导率——而后者随温度、磁通密度以及批次的不同而变化。气隙使电感器变得可预测。

由法拉第电磁感应定律，无损绕组两端的电压为$e = \mathrm d\lambda/\mathrm dt$。在电机与变压器中磁通非常接近正弦，下面的关系会不断用到。

::: theorem 电动势方程 {#thm-emf}
若$N$匝绕组交链正弦磁通$\phi(t) = \Phi_{\max}\sin\omega t$，$\omega = 2\pi f$，则感应电压为$e(t) = \omega N\Phi_{\max}\cos\omega t$，其有效值为

$$
E_{\text{rms}} = \frac{2\pi}{\sqrt2}fN\Phi_{\max} = 4.44\,fN\Phi_{\max}.
$$ {#eq-emf}

反之，把有效值为$V$的正弦电压加在电阻可忽略的绕组上，会强制产生峰值磁通$\Phi_{\max} = V/(4.44fN)$，而与铁心的磁阻无关。
:::

::: proof
$e = N\,\mathrm d\phi/\mathrm dt = N\omega\Phi_{\max}\cos\omega t$的幅值为$\omega N\Phi_{\max}$，而正弦量的有效值等于幅值除以$\sqrt2$：$E_{\text{rms}} = 2\pi fN\Phi_{\max}/\sqrt2 = 4.443fN\Phi_{\max}$。对于逆命题，无电阻时KVL给出$v = e$，所以$\Phi_{\max} = \sqrt2V/(\omega N)$。
:::

这个逆命题是理解变压器与交流电机的关键：**外加电压决定磁通，铁心吸取产生该磁通所需的任何电流。**较差的铁心只是吸取更大的励磁电流。若电压升高或频率降低，$\Phi_{\max}$按$V/f$成比例上升，铁可能被驱入饱和。

::: example 电网绕组的匝数 {#ex-turns}
一个变压器铁心的净铁截面为$10\,\mathrm{cm^2}$，峰值磁通密度要求为$1.4\,\mathrm T$。$230\,\mathrm V$、$50\,\mathrm{Hz}$的绕组需要多少匝？若同一绕组接到$60\,\mathrm{Hz}$的$230\,\mathrm V$电源，或接到$230\,\mathrm{V}$直流电源，会怎样？
::: solution
$\Phi_{\max} = B_{\max}A = 1.4\times10^{-3}\,\mathrm{Wb}$，所以由[[#eq-emf]]，

$$
N = \frac{V}{4.44f\Phi_{\max}} = \frac{230}{4.44\times50\times1.4\times10^{-3}} = 740\ \text{匝},
$$

即每伏约$3.2$匝。在$60\,\mathrm{Hz}$下磁通降到$1.4\times50/60 = 1.17\,\mathrm T$：铁心未被充分利用，但是安全的。接直流时，稳态下根本没有感应电动势；只有绕组电阻（几欧）限制电流，电流变得非常大，会烧毁绕组。变压器只能在变化的磁通下工作。
:::
:::

::: quiz
一个电感器绕在带气隙的铁心上，气隙磁阻是铁磁阻的十倍。随着铁心升温，铁的磁导率下降一半。电感大约变化多少？
- [ ] 减半
- [ ] 下降约为铁所占份额的$50\,\%$，即约$25\,\%$
- [x] 下降约$8\,\%$
- [ ] 完全不变
::: solution
把磁阻写成$\mathcal R_g = 10\mathcal R_c$。开始时$\mathcal R = 11\mathcal R_c$；变化后铁的磁阻加倍，$\mathcal R = 12\mathcal R_c$。电感$N^2/\mathcal R$下降为原来的$11/12$，约下降$8\,\%$。气隙使电感对铁不敏感。
:::
:::

### 设计带气隙的电感器

磁路模型已经足以完成一个实际设计。电感器受两个限制：铁心在峰值电流下不能饱和，绕组必须放得下。储存的能量$\tfrac12LI^2$几乎全部位于气隙中，那里的能量密度$B^2/(2\mu_0)$最高（[[electromagnetics/induction-inductance]]），因此所需的气隙体积大致为$A_cg \approx \mu_0LI_{\text{pk}}^2/B_{\max}^2$。

::: algorithm 带气隙电感器的设计 {#alg-inductor}
给定电感$L$、峰值电流$I_{\text{pk}}$、最大磁通密度$B_{\max}$，以及面积为$A_c$且铁磁阻可忽略的铁心：

1. 选择匝数，使铁心在$I_{\text{pk}}$时达到$B_{\max}$：$\lambda_{\text{pk}} = LI_{\text{pk}} = NB_{\max}A_c$，所以$N = LI_{\text{pk}}/(B_{\max}A_c)$。向上取整。
2. 选择气隙以得到所需电感：$L = N^2\mu_0A_c/g$，所以$g = \mu_0N^2A_c/L$。
3. 校核：$B = \mu_0NI_{\text{pk}}/g \le B_{\max}$；铁磁阻$l_c/(\mu_rA_c\mu_0)$比气隙磁阻小；铜线放得进窗口且铜耗可以接受；边缘效应（它使$L$增大）通过略微加大气隙来考虑。
:::

::: example 降压变换器的滤波电感 {#ex-inductor-design}
设计一个$200\,\mathrm{\mu H}$的电感器，其峰值电流为$8\,\mathrm A$，用中柱面积$A_c = 1.25\,\mathrm{cm^2}$的铁氧体铁心。铁氧体在工作温度下约在$0.4\,\mathrm T$饱和，所以取$B_{\max} = 0.3\,\mathrm T$。
::: solution
第1步：$N = LI_{\text{pk}}/(B_{\max}A_c) = (200\times10^{-6}\times8)/(0.3\times1.25\times10^{-4}) = 42.7$，所以$N = 43$匝。

第2步：$g = \mu_0N^2A_c/L = 4\pi\times10^{-7}\times43^2\times1.25\times10^{-4}/(2\times10^{-4}) = 1.45\,\mathrm{mm}$。

第3步：在$8\,\mathrm A$时，$B = \mu_0\times43\times8/(1.45\times10^{-3}) = 0.298\,\mathrm T$，在限值以内。典型的$8\,\mathrm{cm}$、$\mu_r = 2000$铁氧体磁路，其磁阻相当于$0.04\,\mathrm{mm}$的气隙，不到实际气隙的$3\,\%$，所以忽略它是合理的。

边缘效应不可忽略：中柱为边长$11.2\,\mathrm{mm}$的正方形，修正因子$(a + g)^2/a^2$给出的有效面积比$A_c$大$28\,\%$，因此实际电感将接近$255\,\mathrm{\mu H}$。设计者要么（大致成比例地）加大气隙，要么去掉一两匝并重新校核磁通密度。储存的能量为$\tfrac12LI^2 = 6.4\,\mathrm{mJ}$，装在只有$0.18\,\mathrm{cm^3}$的气隙体积中。
:::
:::

## 铁磁材料与饱和

铁、镍、钴及其合金是**铁磁性**的：相邻原子的磁矩在称为**磁畴**的区域内自发地排列一致，每个磁畴都沿某个方向磁化到饱和。在未磁化的铁中，磁畴指向四面八方而相互抵消。外加磁场首先推动磁畴之间的畴壁移动，使取向有利的磁畴长大（这是一个很大且部分不可逆的效应，是高磁导率的来源）；在更强的磁场下，再使其余磁畴转向一致。当全部磁畴都排列一致时，材料就**饱和**了：$H$的进一步增加只给$B$增加$\mu_0\,\Delta H$，与真空中一样。

$B$与$H$之间的关系由**磁化曲线**（基本$B$–$H$曲线）概括。对晶粒取向硅钢，膝点约在$1.5$到$1.7\,\mathrm{T}$，饱和约在$2\,\mathrm{T}$；对无取向电动机叠片，膝点较低且较平缓；对铁氧体，饱和值为$0.3$到$0.5\,\mathrm T$。因此磁导率$\mu = B/H$不是常数：它在弱磁场时上升，在膝点之下达到峰值，过了膝点则急剧下降。

电机被设计成在膝点附近运行。低于膝点时铁未被充分利用，电机比必要的更重；高于膝点时，为了得到少量额外磁通，励磁电流会迅速上升。对变压器而言，$10\,\%$的过电压就可能使空载电流加倍。

### 求解非线性磁路

当铁的磁导率依赖于$B$时，磁阻就不再是一个固定的数。这会产生两类问题。

- **已知磁通，求电流。**这可以直接求：求出各段的$B$，从曲线上读出$H$，把磁压降$H_kl_k$相加。
- **已知电流，求磁通。**此时$H_c$与$B_c$都是未知的。对带气隙的铁心，安培环路定律$Ni = H_cl_c + B_cg/\mu_0$是$B$–$H$平面上的一条直线，即**负载线**，工作点就是它与磁化曲线的交点。等价地说，我们用迭代法求解一个非线性方程。

::: example 饱和铁心 {#ex-nonlinear}
一个钢铁心，$l_c = 0.5\,\mathrm m$，气隙$g = 1\,\mathrm{mm}$，绕组为$500$匝。钢的磁化曲线可很好地近似为$B = 1.8\tanh(H/300)$，其中$B$以特斯拉计，$H$以A/m计。忽略边缘效应。(a) 求使$B = 1.5\,\mathrm T$的电流。(b) 求$i = 2\,\mathrm A$时的$B$，并与忽略铁的计算结果比较。
::: solution
(a) 铁中$H_c = 300\,\operatorname{artanh}(1.5/1.8) = 300\times1.199 = 360\,\mathrm{A/m}$，所以铁需要$H_cl_c = 180\,\mathrm{A}$。气隙需要$B g/\mu_0 = 1.5\times10^{-3}/(4\pi\times10^{-7}) = 1194\,\mathrm A$。总磁动势为$1374\,\mathrm A$，所以$i = 1374/500 = 2.75\,\mathrm A$。

(b) 此时$Ni = 1000\,\mathrm A$，负载线为

$$
B = \frac{\mu_0}{g}\left(1000 - 0.5H\right) = 1.257 - 6.28\times10^{-4}H\quad(\mathrm T).
$$

令它等于$1.8\tanh(H/300)$，用二分法求解得$H_c = 218\,\mathrm{A/m}$、$B = 1.12\,\mathrm T$。完全忽略铁会得到$B = \mu_0Ni/g = 1.26\,\mathrm T$，高估了$12\,\%$。在这一磁通密度下，铁的等效相对磁导率$B/(\mu_0H)$约为$4100$，但$0.5\,\mathrm m$长的铁仍然消耗了$109\,\mathrm A$的磁动势，占总量的十分之一。
:::
:::

::: widget plot
f: 1.8*tanh(x/300); 4*pi*1e-7*(F - 0.5*x)/0.001
x: 0, 2500
y: 0, 2
sliders: F=1000:100:3000:10
labels: B_c(H_c); \text{负载线}
caption: 饱和铁心例题中的铁心：磁化曲线$B = 1.8\tanh(H/300)$与磁动势$F = Ni$（以安匝计）下的负载线$Ni = H_cl_c + Bg/\mu_0$。工作点就是交点。把$F$从$1000$增加到$3000\,\mathrm A$：起初$B$几乎成比例上升，但超过约$2000\,\mathrm A$后，交点沿曲线的平坦部分滑动，增加磁动势几乎换不来磁通。负载线的斜率由气隙决定；加宽气隙会使它更平，并把膝点移向更大的电流。
:::

## 铁心损耗：磁滞与涡流

若$H$在$+H_{\max}$与$-H_{\max}$之间循环，磁化过程并不沿原曲线返回。畴壁的移动受到杂质与晶界的阻碍，因此$B$滞后于$H$，轨迹是一条闭合的**磁滞回线**。当$H$回到零时，仍保留**剩余**磁通密度$B_r$；需要一个等于**矫顽力**$H_c$的反向磁场才能使$B$回到零。回线窄（$H_c$小）的材料是**软磁**材料，用于铁心；回线宽的材料是**硬磁**材料，用于永磁体。

::: theorem 磁滞损耗 {#thm-hysteresis}
当体积为$V = A_cl_c$的铁心中的磁通密度沿磁滞回线走一圈时，绕组输入铁心并以热的形式耗散的能量为

$$
W_h = V\oint H\,\mathrm dB,
$$ {#eq-hysteresis}

即体积乘以回线面积。在频率$f$下，磁滞功率为$P_h = fV\oint H\,\mathrm dB$。按经验（施泰因梅茨，Steinmetz），回线面积随峰值磁通密度的某个幂次增长，从而$P_h = k_hfB_{\max}^{\,n}V$，对电工钢$n$约在$1.5$到$2.5$之间。
:::

::: proof
绕组电压为$e = N\,\mathrm d\phi/\mathrm dt = NA_c\,\mathrm dB/\mathrm dt$，由安培环路定律其电流为$i = Hl_c/N$。在时间$\mathrm dt$内输入的能量为$ei\,\mathrm dt = (NA_c\,\mathrm dB)(Hl_c/N) = A_cl_cH\,\mathrm dB$。一个周期后状态回到起点，所以不可能有能量留存；净输入$V\oint H\,\mathrm dB$被耗散掉。在回线上，上升支路的$H$大于下降支路的$H$，所以积分为正。
:::

::: widget parametric
fx: Hm*cos(t)
fy: 1.5*tanh((Hm*cos(t) + Hc*sign(sin(t)))/60)
t: 0, 2pi
x: -400, 400
y: -2, 2
equal: false
sliders: Hm=200:40:400:5; Hc=40:0:120:5
caption: 一条模型磁滞回线，$B$（以特斯拉计）对$H$（以A/m计），随$H = H_m\cos t$循环而描出。拖动点绕行：$H$下降时沿上支路，上升时沿下支路。增大矫顽力$H_c$，观察回线变宽；其面积——单位体积每周期损失的能量——随之增大。令$H_c = 0$，回线收缩成一条无损耗的单一曲线。减小$H_m$，材料不再被驱入饱和，回线随之缩小。
:::

第二种损耗机理是电的。变化的磁通在铁**内部**的每一条闭合路径上感应出电动势，由于铁是导电的，**涡流**便在与磁通垂直的平面内环流。它们使铁心发热，并且按楞次定律阻碍磁通的变化。解决办法是用薄的、相互绝缘的**叠片**沿磁通方向叠成铁心，使涡流路径又长又窄。

::: theorem 叠片中的涡流损耗 {#thm-eddy}
在厚度为$t$、电阻率为$\rho$的叠片中，若有平行于片面、峰值为$B_{\max}$、频率为$f$的均匀正弦磁通密度，则单位体积的平均涡流损耗为

$$
p_e = \frac{\pi^2f^2B_{\max}^2t^2}{6\rho}\qquad(\mathrm{W/m^3}),
$$ {#eq-eddy}

前提是$t$比趋肤深度小，使涡流不会明显改变磁通分布。
:::

::: proof
沿厚度方向取$x$轴，$-t/2 \le x \le t/2$，设磁通密度$B(t')$沿$z$方向，在整个片中均匀。叠片的宽度远大于厚度，所以涡流沿$\pm y$方向流动，在远端边缘处返回。取一个宽为$2x$（从$-x$到$+x$）、沿$y$长为$\ell$的矩形回路。法拉第电磁感应定律给出电动势$2x\ell\,\mathrm dB/\mathrm dt'$；由对称性，两条长边上的电场为$\pm E(x)$，所以$2\ell E(x) = 2x\ell\,\mathrm dB/\mathrm dt'$，$E(x) = x\,\mathrm dB/\mathrm dt'$。$x$处的功率密度为$E^2/\rho$，其在厚度上的平均值为

$$
\frac1t\int_{-t/2}^{t/2}\frac{x^2}{\rho}\left(\frac{\mathrm dB}{\mathrm dt'}\right)^2\mathrm dx = \frac{t^2}{12\rho}\left(\frac{\mathrm dB}{\mathrm dt'}\right)^2.
$$

取$B = B_{\max}\sin\omega t'$，$(\mathrm dB/\mathrm dt')^2$的时间平均值为$\omega^2B_{\max}^2/2$，所以$p_e = \omega^2B_{\max}^2t^2/(24\rho) = \pi^2f^2B_{\max}^2t^2/(6\rho)$。
:::

这个公式解释了铁心结构的每一个特点。损耗与$t^2$成正比，所以$50/60\,\mathrm{Hz}$电机的叠片厚$0.23$到$0.5\,\mathrm{mm}$；与$f^2$成正比，所以高频铁心使用铁氧体（电阻率约$1\,\mathrm{\Omega\,m}$，是钢的一百万倍）或铁粉芯；与$1/\rho$成正比，这就是电工钢中掺入约$3\,\%$硅的原因——这使其电阻率大约提高到四倍。

::: example 硅钢中的涡流损耗 {#ex-eddy}
厚$0.35\,\mathrm{mm}$的无取向硅钢叠片，电阻率$\rho = 0.50\,\mathrm{\mu\Omega\,m}$，密度$7650\,\mathrm{kg/m^3}$。估算在$1.5\,\mathrm T$、$50\,\mathrm{Hz}$下以W/kg计的涡流损耗。对$\mu_r = 4000$检验薄片假设，并求$0.5\,\mathrm{mm}$片的损耗。
::: solution
由[[#eq-eddy]]，

$$
p_e = \frac{\pi^2(50)^2(1.5)^2(0.35\times10^{-3})^2}{6\times0.5\times10^{-6}} = 2.27\times10^3\,\mathrm{W/m^3},
$$

即$2267/7650 = 0.30\,\mathrm{W/kg}$。趋肤深度为$\delta = \sqrt{2\rho/(\omega\mu)} = \sqrt{2\times0.5\times10^{-6}/(2\pi\times50\times4000\times4\pi\times10^{-7})} = 0.80\,\mathrm{mm}$，超过厚度的两倍，所以公式成立。对$0.5\,\mathrm{mm}$的片，损耗增大为$(0.5/0.35)^2 = 2.04$倍，达到$0.60\,\mathrm{W/kg}$。这类钢在$1.5\,\mathrm T$下实测的总损耗为$2$到$3\,\mathrm{W/kg}$：其余部分由磁滞损耗以及经典公式未包含的、由畴壁运动引起的"附加"损耗构成。
:::
:::

实践中，这两种损耗合并为**铁心损耗**（铁耗）$P_c = P_h + P_e$，并从制造商给出的、在工作磁通密度和频率下以W/kg计的曲线上查得。由于磁滞损耗与$f$成正比，涡流损耗与$f^2$成正比，在同一$B_{\max}$下用两个频率测量就能把它们分开（见习题）。在等效电路中，铁心损耗表现为与励磁电感并联的一个电阻，因为在固定频率下它取决于电压（即磁通），而不取决于负载电流：这就是[[electric-machines/transformers]]中变压器的并联支路。

::: quiz
一台为$60\,\mathrm{Hz}$设计的变压器在同样电压下接到$50\,\mathrm{Hz}$电源上运行。它的峰值磁通密度会怎样？
- [ ] 下降为原来的$50/60$
- [ ] 不变，因为电压不变
- [x] 升高为原来的$60/50$倍，铁心可能饱和
- [ ] 升高为原来的$(60/50)^2$倍
::: solution
由[[#eq-emf]]，$\Phi_{\max} = V/(4.44fN)$。在$V$固定时，$f$降为$50/60$使$\Phi_{\max}$升高为$1.2$倍。设计在膝点附近的铁心随之饱和，励磁电流急剧上升；这类变压器在$50\,\mathrm{Hz}$下必须降低电压使用。
:::
:::

## 永磁体

永磁体是一种被磁化到饱和后再撤去磁场的硬磁材料。它的工作点位于其磁滞回线的**第二象限**，那里$B > 0$而$H < 0$：磁体提供驱动磁通穿过外部磁路的磁动势，而它自身的内部磁场与其磁化方向相反。回线中相关的部分是**去磁曲线**，它从$H = 0$处的剩磁$B_r$延伸到$B = 0$处的矫顽力$-H_c$。

对现代稀土磁体（NdFeB、SmCo）以及在大部分范围内的铁氧体磁体，去磁曲线几乎是一条直线$B = B_r + \mu_0\mu_{\text{rec}}H$，其**回复磁导率**$\mu_{\text{rec}}$接近$1$。NdFeB的$B_r \approx 1.1$到$1.4\,\mathrm{T}$；铁氧体约为$0.4\,\mathrm{T}$；较老的铝镍钴$B_r$高但矫顽力小，容易退磁。

::: definition 磁能积 {#def-energy-product}
在去磁曲线上的工作点$(H_m, B_m)$处，**磁能积**为$\abs{B_mH_m}$，单位为$\mathrm{J/m^3}$。它在整条曲线上的最大值$(BH)_{\max}$是磁体材料的标准品质因数。对直线形曲线$B = B_r + \mu_0\mu_{\text{rec}}H$，最大值出现在$B_m = B_r/2$处，等于$B_r^2/(4\mu_0\mu_{\text{rec}})$。
:::

::: theorem 给定气隙磁场所需的磁体体积 {#thm-magnet-volume}
一块长为$l_m$、面积为$A_m$的磁体驱动磁通穿过长为$g$、面积为$A_g$的气隙，磁路的其余部分为理想铁，无漏磁也无边缘效应。为产生气隙磁通密度$B_g$，工作点$(H_m, B_m)$必须位于**负载线**

$$
\frac{B_m}{H_m} = -\mu_0\frac{A_gl_m}{A_mg},
$$ {#eq-magnet-loadline}

上，所需的磁体体积为

$$
V_m = A_ml_m = \frac{B_g^2V_g}{\mu_0\abs{B_mH_m}},\qquad V_g = A_gg.
$$ {#eq-magnet-volume}

当磁体工作在最大磁能积处时，体积最小。
:::

::: proof
没有绕组，所以沿磁路应用安培环路定律得$H_ml_m + H_gg = 0$，即$H_m = -H_gg/l_m$：磁体的内部磁场为负。磁通连续性给出$B_mA_m = B_gA_g$。利用$B_g = \mu_0H_g$，把两式相除消去$H_g$，就得到[[#eq-magnet-loadline]]。若改为相乘：$(B_mA_m)(H_ml_m) = -(B_gA_g)(H_gg) = -B_g^2V_g/\mu_0$，所以$A_ml_m\abs{B_mH_m} = B_g^2V_g/\mu_0$，这就是[[#eq-magnet-volume]]。对给定的$B_g$与$V_g$，$V_m$与$\abs{B_mH_m}$成反比。
:::

这一结果有清楚的物理意义：$B_g^2V_g/(2\mu_0)$是气隙中储存的能量，磁体必须从一个每单位体积至多能提供$(BH)_{\max}/2$的体积中供给它。最好的磁体就是用最少的材料储存最多能量的磁体。

::: example 确定NdFeB磁体的尺寸 {#ex-magnet}
某牌号NdFeB的$B_r = 1.2\,\mathrm T$、$\mu_{\text{rec}} = 1.05$。一个铁为理想的磁路必须在长$2\,\mathrm{mm}$、面积$4\,\mathrm{cm^2}$的气隙中产生$B_g = 0.8\,\mathrm T$。求$(BH)_{\max}$以及最小磁体的尺寸。
::: solution
$(BH)_{\max} = B_r^2/(4\mu_0\mu_{\text{rec}}) = 1.44/(4\times4\pi\times10^{-7}\times1.05) = 273\,\mathrm{kJ/m^3}$（用旧单位约为$34\,\mathrm{MGOe}$）。它出现在$B_m = 0.6\,\mathrm T$处，此时

$$
H_m = \frac{B_m - B_r}{\mu_0\mu_{\text{rec}}} = \frac{-0.6}{4\pi\times10^{-7}\times1.05} = -4.55\times10^5\,\mathrm{A/m}.
$$

磁通连续性给出$A_m = B_gA_g/B_m = 0.8\times4/0.6 = 5.33\,\mathrm{cm^2}$，安培环路定律给出$l_m = H_gg/\abs{H_m} = (0.8/\mu_0)(2\times10^{-3})/(4.55\times10^5) = 2.80\,\mathrm{mm}$。磁体体积为$1.49\,\mathrm{cm^3}$，[[#eq-magnet-volume]]给出同样结果：$0.64\times0.8\times10^{-6}/(\mu_0\times0.6\times4.55\times10^5) = 1.49\,\mathrm{cm^3}$。在实际设计中，磁体周围的漏磁通可能需要多出$20$到$50\,\%$。
:::
:::

::: remark 退磁
每当有外部磁动势与磁体相对抗时——例如故障期间电动机的电枢电流，或者磁体被从其磁路中取出时——磁体的工作点就沿负载线向下移动。如果它被推过去磁曲线的**膝点**，磁体就会沿一条较低的直线回复，永久地失去磁通。NdFeB在高温下尤其脆弱，因为那时其矫顽力下降，这使永磁电动机的温度视牌号限制在大约$120$到$180\,^\circ\mathrm{C}$。参见[[electric-machines/special-machines]]。
:::

::: history
亨利·罗兰（Henry Rowland）在1873年提出，铁中的磁通服从一条类似于欧姆定律的定律；约翰·霍普金森（John Hopkinson）与爱德华·霍普金森（Edward Hopkinson）在1886年用这一思想通过计算磁路各部分的磁通来设计发电机；奥利弗·亥维赛（Oliver Heaviside）在1888年创造了"磁阻"（reluctance）一词。詹姆斯·阿尔弗雷德·尤因（James Alfred Ewing）研究了磁化滞后于磁场的现象，并在19世纪80年代初引入了"磁滞"（hysteresis）一词。查尔斯·普罗透斯·施泰因梅茨（Charles Proteus Steinmetz）于1892年发表了他关于磁滞损耗的经验定律，指数为$1.6$。罗伯特·哈德菲尔德（Robert Hadfield）在1900年前后研制出硅钢，诺曼·高斯（Norman Goss）在1934年研制出晶粒取向钢。永磁体从碳钢发展到铝镍钴（20世纪30年代）、铁氧体（20世纪50年代）、钐钴（20世纪60—70年代），再到1983年由住友公司与通用汽车公司各自独立宣布的钕铁硼。
:::

## 后续内容

磁路是本课程其余部分的共同基础。在[[electric-machines/transformers]]中，等效电路的励磁电感与铁耗电阻直接来自本章的磁阻与损耗，电动势方程决定匝数。在[[electric-machines/energy-conversion]]中，我们用带气隙磁路的储能计算力与转矩；在这里是麻烦的气隙，在那里成为做机械功的地方。[[electric-machines/dc-machines]]与[[electric-machines/rotating-magnetic-fields]]中每极磁通与感应电压的计算，就是具有旋转几何结构的磁路计算；永磁体将在[[electric-machines/special-machines]]中再次出现。变换器所用的高频电感器与变压器，在[[power-electronics]]中按同样的步骤设计。

::: summary
- 磁动势$Ni$驱动磁通穿过磁阻$\mathcal R = l/(\mu A)$；在节点处磁通之和为零，沿回路磁压降之和等于所包围的安匝数。漏磁、边缘效应与饱和限制了这一模型。
- 零点几毫米的气隙通常在磁阻中起主导作用，因此带气隙电感器的电感由气隙决定，对铁不敏感。$B$在气隙两侧连续；$H$跳变$\mu_r$倍。
- 电感为$L = N^2/\mathcal R$，正弦磁通感应出$E_{\text{rms}} = 4.44fN\Phi_{\max}$：外加电压与频率决定磁通。
- 铁在$1.5$–$2\,\mathrm T$附近饱和；对非线性曲线，工作点是磁化曲线与负载线的交点。
- 磁滞损耗等于单位体积每周期的回线面积（$\propto f$）；叠片中的涡流损耗为$\pi^2f^2B_{\max}^2t^2/(6\rho)$（$\propto f^2t^2$），这就是铁心要用叠片或铁氧体制造的原因。
- 永磁体工作在第二象限中由磁路几何决定的负载线上；最小磁体体积为$B_g^2V_g/(\mu_0(BH)_{\max})$。
:::

## 习题

::: exercise 气隙的磁阻 {level=1 check="1e-3/(4*pi*1e-7*5e-4)"}
求长$1\,\mathrm{mm}$、截面$5\,\mathrm{cm^2}$的气隙的磁阻（以A/Wb计，不计边缘效应）。
::: solution
$\mathcal R_g = g/(\mu_0A) = 10^{-3}/(4\pi\times10^{-7}\times5\times10^{-4}) = 1.59\times10^6\,\mathrm{A/Wb}$。
:::
:::

::: exercise 由匝数求电感 {level=1 check="0.2*(300/200)^2"}
带气隙铁心上一个$200$匝的绕组电感为$0.2\,\mathrm H$。若在同一铁心上改绕$300$匝，电感是多少亨？
::: solution
$L = N^2/\mathcal R$，$\mathcal R$不变，所以$L = 0.2\times(300/200)^2 = 0.45\,\mathrm H$。
:::
:::

::: exercise 由电压求峰值磁通 {level=1 check="120/(4.44*60*200*0.002)"}
一个$120\,\mathrm V$、$60\,\mathrm{Hz}$、$200$匝的绕组绕在净面积为$20\,\mathrm{cm^2}$的铁心上。用$E = 4.44fN\Phi_{\max}$求铁心中的峰值磁通密度（以特斯拉计）。
::: solution
$\Phi_{\max} = 120/(4.44\times60\times200) = 2.25\times10^{-3}\,\mathrm{Wb}$，$B_{\max} = \Phi_{\max}/A = 2.25\times10^{-3}/(2\times10^{-3}) = 1.13\,\mathrm T$。
:::
:::

::: exercise 给定磁通所需的电流 {level=2 check="(1.2*0.4/(3000*4*pi*1e-7) + 1.2*0.6e-3/(4*pi*1e-7))/250"}
一个铁心$l_c = 40\,\mathrm{cm}$、$\mu_r = 3000$，有$0.6\,\mathrm{mm}$的气隙，绕组为$250$匝。忽略边缘效应，多大的电流（以安计）能产生$1.2\,\mathrm T$的磁通密度？
::: solution
铁：$H_c = 1.2/(3000\mu_0) = 318\,\mathrm{A/m}$，磁动势$318\times0.4 = 127\,\mathrm A$。气隙：$H_g = 1.2/\mu_0 = 9.55\times10^5\,\mathrm{A/m}$，磁动势$9.55\times10^5\times0.6\times10^{-3} = 573\,\mathrm A$。总计$700\,\mathrm A$，所以$i = 700/250 = 2.80\,\mathrm A$。注意不需要面积：$B$均匀时，磁动势只取决于$B$和各段长度。
:::
:::

::: exercise 分离磁滞损耗与涡流损耗 {level=2 check="60"}
一个铁心在固定峰值磁通密度下，$25\,\mathrm{Hz}$时损耗$40\,\mathrm W$，$50\,\mathrm{Hz}$时损耗$100\,\mathrm W$。设$P = af + bf^2$，求$50\,\mathrm{Hz}$时的磁滞损耗（以瓦计）。
::: solution
$25a + 625b = 40$，$50a + 2500b = 100$。把第一式乘以2再相减：$1250b = 20$，所以$b = 0.016$，$a = (40 - 10)/25 = 1.2$。在$50\,\mathrm{Hz}$时，磁滞损耗为$50a = 60\,\mathrm W$，涡流损耗为$2500b = 40\,\mathrm W$。
:::
:::

::: exercise 两个绕组与分支铁心 {level=2}
一个铁心有三个柱，每柱磁阻为$2\times10^5\,\mathrm{A/Wb}$（轭部是理想的）。左柱上绕组$100$匝、通$2\,\mathrm A$，右柱上绕组$100$匝、通$1\,\mathrm A$，两者都在各自柱中产生向上的磁通。求中柱中的磁通。
::: hint
在上轭处应用磁通定律：所有磁通都以向上为正，$\phi_{\text L} + \phi_{\text C} + \phi_{\text R} = 0$。三个柱在两个轭之间承受同一磁动势差。
:::
::: solution
设$\mathcal F_{\text{top}}$为上轭相对于下轭的磁位。每柱向上的磁通为（绕组磁动势$-\mathcal F_{\text{top}}$）$/\mathcal R$：$\phi_{\text L} = (200 - \mathcal F)/\mathcal R$，$\phi_{\text C} = -\mathcal F/\mathcal R$，$\phi_{\text R} = (100 - \mathcal F)/\mathcal R$。三者之和为零，所以$300 - 3\mathcal F = 0$，$\mathcal F = 100\,\mathrm A$。于是$\phi_{\text C} = -100/(2\times10^5) = -0.5\,\mathrm{mWb}$：中柱中有$0.5\,\mathrm{mWb}$向下的磁通，而向上的$\phi_{\text L} = 0.5\,\mathrm{mWb}$、$\phi_{\text R} = 0$。右柱自身的绕组恰好抵消了两轭之间的磁动势。
:::
:::

::: exercise 更薄的叠片 {level=2 check="(0.27/0.35)^2*(400/50)^2"}
若铁心改用$0.27\,\mathrm{mm}$叠片代替$0.35\,\mathrm{mm}$叠片重建，并在$400\,\mathrm{Hz}$而不是$50\,\mathrm{Hz}$下运行，峰值磁通密度相同，经典涡流损耗变为原来的多少倍？（假设薄片公式仍然成立。）
::: solution
$p_e\propto f^2t^2$，所以倍数为$(0.27/0.35)^2(400/50)^2 = 0.595\times64 = 38.1$。飞机电气系统在$400\,\mathrm{Hz}$下运行，使用$0.1\,\mathrm{mm}$或更薄的叠片。检验假设：在$400\,\mathrm{Hz}$下，[[#ex-eddy]]中钢的趋肤深度为$0.80/\sqrt8 = 0.28\,\mathrm{mm}$，与厚度相当，所以此时公式高估了损耗，磁通也不再均匀。
:::
:::

::: exercise 设计带气隙的电感器 {level=3}
在中柱为正方形、面积$4\,\mathrm{cm^2}$的硅钢铁心上，设计一个峰值电流为$5\,\mathrm A$的$1\,\mathrm{mH}$电感器，取$B_{\max} = 1.2\,\mathrm{T}$。给出$N$和$g$，然后针对边缘效应修正气隙，使电感仍约为$1\,\mathrm{mH}$。
::: hint
按[[#alg-inductor]]进行。边缘效应修正时，有效面积为$(a + g)^2$；通过试值求解$L = \mu_0N^2(a + g)^2/g$中的$g$。
:::
::: solution
$N = LI/(BA) = 10^{-3}\times5/(1.2\times4\times10^{-4}) = 10.4$，所以$N = 11$匝。不计边缘效应，$g = \mu_0N^2A/L = 4\pi\times10^{-7}\times121\times4\times10^{-4}/10^{-3} = 60.8\,\mathrm{\mu m}$。于是$B = \mu_0\times11\times5/(60.8\times10^{-6}) = 1.14\,\mathrm{T}$。中柱边长$a = 20\,\mathrm{mm}$，边缘效应因子$(1 + g/a)^2 = 1.006$可以忽略，因此不需要修正。但是$0.06\,\mathrm{mm}$的气隙太小，以至于铁磁阻不再可以忽略：$\mu_r = 4000$的$15\,\mathrm{cm}$铁磁路相当于$37.5\,\mathrm{\mu m}$的气隙，超过气隙本身的一半。更好的设计是在较低的磁通密度下用更多匝数和更大的气隙，或者计入铁：令$g + l_c/\mu_r = 60.8\,\mathrm{\mu m}$，于是$g = 23\,\mathrm{\mu m}$，这小到不切实际，而且对$\mu_r$敏感。若改选$B_{\max} = 0.6\,\mathrm T$，则得$N = 21$，总气隙为$0.22\,\mathrm{mm}$，其中铁占$17\,\%$：这是一个可预测的电感器。因此千赫兹范围的钢心电感器采用多匝数与中等磁通密度来制造。
:::
:::

::: exercise 磁体的负载线 {level=3}
一块铁氧体磁体，去磁曲线为直线，$B_r = 0.4\,\mathrm T$、$\mu_{\text{rec}} = 1.1$，长$l_m = 10\,\mathrm{mm}$，面积与气隙相同，气隙长$1\,\mathrm{mm}$。铁是理想的，忽略漏磁。(a) 求气隙磁通密度。(b) 证明在面积相等时一般有$B_g = B_r/(1 + \mu_{\text{rec}}g/l_m)$，并解释为什么电动机中的稀土磁体做得薄，而铁氧体磁体做得厚。
::: solution
先做 (b)。由$A_m = A_g$得$B_m = B_g$。安培环路定律给出$H_m = -B_gg/(\mu_0l_m)$。磁体的曲线给出$B_m = B_r + \mu_0\mu_{\text{rec}}H_m = B_r - \mu_{\text{rec}}B_gg/l_m$。令$B_m = B_g$并求解，得$B_g = B_r/(1 + \mu_{\text{rec}}g/l_m)$。

(a) $B_g = 0.4/(1 + 1.1\times0.1) = 0.360\,\mathrm T$。

只有当$l_m$是$\mu_{\text{rec}}g$的好几倍时，气隙磁通密度才接近$B_r$。铁氧体磁体的$B_r$只有$0.4\,\mathrm T$，所以要得到有用的气隙磁场，它必须做得厚，而且面积要比气隙大（聚磁）。NdFeB的$B_r = 1.2\,\mathrm T$，所以即使厚度只有几个气隙长度的磁体也能给出$0.8$到$1\,\mathrm T$；把它做得更厚只会浪费昂贵的材料而收效甚微。
:::
:::

::: exercise 饱和铁心的电感 {level=3}
对[[#ex-nonlinear]]中的铁心，取面积为$10\,\mathrm{cm^2}$，求$i = 1\,\mathrm A$与$i = 2\,\mathrm A$时的磁链。定义这两点之间的割线电感$\lambda/i$与增量电感$\Delta\lambda/\Delta i$，并解释它们为何不同。
::: hint
在$i = 1\,\mathrm A$时，负载线为$B = 0.628 - 6.28\times10^{-4}H$；通过试值与曲线联立求解。
:::
::: solution
在$1\,\mathrm A$（$Ni = 500\,\mathrm A$）时交点为$H = 97.8\,\mathrm{A/m}$、$B = 0.567\,\mathrm T$；在$2\,\mathrm A$时为$B = 1.119\,\mathrm T$（来自例题）。取$A = 10^{-3}\,\mathrm{m^2}$、$N = 500$：$\lambda_1 = 500\times0.567\times10^{-3} = 0.283\,\mathrm{Wb}$，$\lambda_2 = 0.560\,\mathrm{Wb}$。割线电感：$1\,\mathrm A$时$0.283\,\mathrm H$，$2\,\mathrm A$时$0.280\,\mathrm H$。增量电感：$(0.560 - 0.283)/1 = 0.276\,\mathrm H$。它们不同是因为$\lambda(i)$不是直线；曲线开始弯曲，所以斜率降到割线值以下。接近饱和时，增量电感向空心值骤降，而割线值下降得较慢。增量值决定纹波与小信号特性；割线值决定储存的磁通。
:::
:::
