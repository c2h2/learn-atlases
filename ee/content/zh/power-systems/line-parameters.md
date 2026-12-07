看一看高压输电铁塔，你会看到三相导线，每相由两根、三根或四根导线组成，由间隔棒隔开，悬挂在长达数米的绝缘子串上，铁塔顶部还有一根或两根较细的避雷线（架空地线）。其中的每一项选择——导线材料、直径、每相分裂导线的根数、相间距离——都决定了从电气上描述线路的四个量：单位长度的**串联电阻**与**电感**，以及**并联电容**与**电导**。这些参数决定了线路能输送多少功率、电压降落多少、产生多少无功功率，以及故障电流如何流过它。

本章从基本原理推导这些参数。电阻取决于材料与截面，并要对温度与频率进行修正。电感来自安培环路定律（[[electromagnetics/magnetostatics]]）：我们先计算导线内部、再计算导线外部交链导线的磁链，然后把结果组合成单相与三相线路的公式，这些公式只依赖于两个几何平均量——相间的**几何均距**与每相的**几何均半径**。电容则以完全平行的推理由高斯定律（[[electromagnetics/electrostatics]]）得出。在此过程中，我们将看到线路为什么要换位，以及超高压线路为什么采用分裂导线。所得结果直接用于[[power-systems/line-models]]中的线路模型。

## 导线与电阻

架空导线是绞合的：许多圆形单线以同心层绞合在一起，这使导线柔软到足以架设。标准类型是**钢芯铝绞线**（ACSR）：中心是提供强度的钢绞线，外面包着几层铝绞线，几乎全部电流都由铝线承载。也使用全铝合金绞线（AAAC）以及采用复合材料芯的耐高温低弧垂导线。铝的电导率约为铜的$61\,\%$，密度却不到铜的三分之一，因此电阻相同时铝导线的重量只有铜导线的一半左右；对于架空线路，这一点起决定作用。地下电缆采用铜或铝导体与固体绝缘（交联聚乙烯，XLPE）。

::: definition 单位长度的线路参数 {#def-line-parameters}
输电线路按每相、每单位长度用四个**分布参数**描述：串联电阻$r$（$\Omega/\mathrm{m}$）、串联电感$l$（$\mathrm{H/m}$）、对中性点的并联电容$c$（$\mathrm{F/m}$），以及对中性点的并联电导$g$（$\mathrm S/\mathrm m$）。在角频率$\omega$下，单位长度的串联阻抗与并联导纳为
$$
z = r + j\omega l,\qquad y = g + j\omega c.
$$ {#eq-zy}
对架空线路，表示绝缘子表面泄漏与电晕损耗的$g$非常小，通常忽略不计。
:::

长度为$\ell$、截面为$A$的导线的直流电阻为$R_{\text{dc}} = \rho\ell/A$，$\rho$为电阻率。经过三项修正，才得到线路计算中使用的值。

- **绞合。** 外层单线绕着线芯螺旋盘绕，所以每根单线比导线长$1$至$2\,\%$。
- **温度。** 在正常范围内，电阻随温度线性变化：$R_2/R_1 = (T + T_2)/(T + T_1)$，其中$T$是外推电阻为零时的温度，硬拉铝约为$228\,^\circ\mathrm C$，退火铜为$234.5\,^\circ\mathrm C$。线路运行温度为$50$至$100\,^\circ\mathrm C$，所以这是一项$20$至$30\,\%$的修正。
- **趋肤效应。** 交流电流向导线表面集中，使有效截面减小。在$50$或$60\,\mathrm{Hz}$下，铝中的趋肤深度约为$12\,\mathrm{mm}$，所以对直径$25$至$40\,\mathrm{mm}$的导线，交流电阻比直流电阻高几个百分点。（钢芯中流过的电流极少，所以其磁损耗很小，单层钢芯铝绞线除外。）

制造商会列出标准温度下的交流电阻，实际中我们从表中查取。

::: example 铝导线的电阻 {#ex-resistance}
一根铝导线的有效铝截面为$400\,\mathrm{mm^2}$。取$20\,^\circ\mathrm C$时$\rho = 2.83\times10^{-8}\,\Omega\,\mathrm m$，绞合裕度$2\,\%$，$T = 228\,^\circ\mathrm C$，求它在$20\,^\circ\mathrm C$与$75\,^\circ\mathrm C$下每千米的直流电阻。一条每相采用一根这种导线、长$150\,\mathrm{km}$的线路，在$75\,^\circ\mathrm C$下、再计入$2\,\%$的趋肤效应时，每相电阻是多少？
::: solution
在$20\,^\circ\mathrm C$下：$R = 1.02\times2.83\times10^{-8}\times1000/(400\times10^{-6}) = 0.0722\,\Omega/\mathrm{km}$。在$75\,^\circ\mathrm C$下：$R = 0.0722\times(228 + 75)/(228 + 20) = 0.0722\times1.222 = 0.0882\,\Omega/\mathrm{km}$。计入趋肤效应后为$0.0899\,\Omega/\mathrm{km}$，所以$150\,\mathrm{km}$的线路每相电阻为$13.5\,\Omega$。温度修正是趋肤效应修正的十倍；线路的额定容量与损耗总是在规定的导线温度下计算的。
:::
:::

## 由磁链求电感

电路的电感是每安培的磁链，$L = \lambda/I$。对于长直导线，磁场是二维的，我们计算单位长度的磁链。假定电流均匀分布（忽略趋肤效应），导线是非磁性的。

::: theorem 单根圆导线的磁链 {#thm-flux-single}
一根半径为$r$的长直圆导线中流过在截面上均匀分布的电流$I$。单位长度上，(a) 导线内部磁场产生的磁链为
$$
\lambda_{\text{int}} = \frac{\mu_0 I}{8\pi},
$$ {#eq-lambda-int}
(b) 导线外部半径$D_1$与$D_2$之间（$r\le D_1 < D_2$）的磁场产生的磁链为
$$
\lambda_{12} = \frac{\mu_0 I}{2\pi}\ln\frac{D_2}{D_1}.
$$ {#eq-lambda-ext}
:::

::: proof
**内部。** 对半径$x < r$的圆应用安培环路定律，所包围的电流为$I x^2/r^2$，所以$H_x = Ix/(2\pi r^2)$，$B_x = \mu_0Ix/(2\pi r^2)$。厚度为$\mathrm dx$、单位长度的管状区域中的磁通为$\mathrm d\Phi = B_x\,\mathrm dx$，但它只交链电流的$x^2/r^2$部分。把磁链计为磁通乘以所交链电流的比例，
$$
\lambda_{\text{int}} = \int_0^r \frac{x^2}{r^2}\,\frac{\mu_0Ix}{2\pi r^2}\,\mathrm dx = \frac{\mu_0I}{2\pi r^4}\cdot\frac{r^4}{4} = \frac{\mu_0I}{8\pi}.
$$
它与半径无关。

**外部。** 当$x\ge r$时，全部电流都被包围，$B_x = \mu_0I/(2\pi x)$，每个管状区域都交链全部电流：
$$
\lambda_{12} = \int_{D_1}^{D_2}\frac{\mu_0I}{2\pi x}\,\mathrm dx = \frac{\mu_0I}{2\pi}\ln\frac{D_2}{D_1}.
$$
:::

从中心到距离$D$处的磁链是二者之和，$\frac{\mu_0I}{2\pi}\bigl(\tfrac14 + \ln\frac Dr\bigr)$。若写成$\tfrac14 = \ln e^{1/4}$，两项便可整齐地合并：
$$
\lambda = \frac{\mu_0I}{2\pi}\ln\frac{D}{r e^{-1/4}} = \frac{\mu_0I}{2\pi}\ln\frac{D}{r'}.
$$

::: definition 几何均半径 {#def-gmr}
导线的**几何均半径**（GMR）$D_s$是一个假想的薄壁圆管的半径，该圆管流过相同的电流，并与该导线具有相同的总磁链。对于半径为$r$的实心圆导线，$D_s = r' = re^{-1/4} = 0.7788\,r$。对于绞线与复合导线，$D_s$由单线的几何结构算出（见[[#thm-composite]]），并由制造商列表给出；对于典型的钢芯铝绞线，它约为外半径的$0.75$至$0.82$倍。
:::

### 单相线路

::: theorem 单相双线线路的电感 {#thm-l-single-phase}
两根几何均半径为$D_s$的平行圆导线相距$D$（中心距，$D\gg r$），分别流过电流$I$与$-I$。回路单位长度的电感为
$$
L = \frac{\mu_0}{\pi}\ln\frac{D}{D_s},
$$ {#eq-l-loop}
每根导线各贡献一半，即$\frac{\mu_0}{2\pi}\ln(D/D_s)$。
:::

::: proof
考虑交链导线1、延伸到远处一点$P$的磁链，$P$到导线1的距离为$D_{1P}$，到导线2的距离为$D_{2P}$。由[[#thm-flux-single]]及$D_s$的定义，导线1自身电流的贡献为$\frac{\mu_0I}{2\pi}\ln(D_{1P}/D_s)$。导线2的磁力线是以导线2为圆心的圆；半径小于$D$的圆不包围导线1，而半径在$D$与$D_{2P}$之间的圆包围导线1（把导线1视为相对于$D$很细）。所以导线2的贡献为$\frac{\mu_0(-I)}{2\pi}\ln(D_{2P}/D)$。相加得
$$
\lambda_1 = \frac{\mu_0I}{2\pi}\left(\ln\frac{D_{1P}}{D_s} - \ln\frac{D_{2P}}{D}\right) = \frac{\mu_0I}{2\pi}\left(\ln\frac{D}{D_s} + \ln\frac{D_{1P}}{D_{2P}}\right).
$$
令$P$趋于无穷远，$D_{1P}/D_{2P}\to1$，所以$\lambda_1 = \frac{\mu_0I}{2\pi}\ln(D/D_s)$。由对称性，对电流$-I$有$\lambda_2 = -\lambda_1$，于是回路每安培的磁链为$L = (\lambda_1 - \lambda_2)/I = \frac{\mu_0}{\pi}\ln(D/D_s)$。
:::

由$\mu_0 = 4\pi\times10^{-7}\,\mathrm{H/m}$，$\mu_0/(2\pi) = 2\times10^{-7}\,\mathrm{H/m} = 0.2\,\mathrm{mH/km}$。对数变化缓慢，所以架空线路的电感彼此惊人地接近：单导线每根约为$1$至$1.3\,\mathrm{mH/km}$，在$50$或$60\,\mathrm{Hz}$下电抗为$0.3$至$0.5\,\Omega/\mathrm{km}$。

::: widget contour
f: ln(((x + 1)^2 + y^2)/((x - 1)^2 + y^2))
x: -3, 3
y: -2, 2
levels: 20
point: 0, 1
caption: 位于$x = \pm1$处的两根导线流过相反的电流（或带相反的线电荷）。该函数的等值线是线电荷的等位线，即阿波罗尼奥斯圆；可移动点处的梯度给出电场的方向。把同一函数理解为磁矢位$A_z$，其等值线就是两电流的磁力线。把该点拖到两导线之间和两导线之外：两线之间磁场最强，而两导线之间的磁通构成了回路电感。
:::

## 三相线路

### 复合导线与几何均值

绞线与分裂导线都是**复合导线**：由若干平行细丝分担电流的组合。单相情形的论证可以用叠加推广。

::: theorem 复合导线的电感 {#thm-composite}
设导线X由$n$根相同的平行细丝组成，每根流过$I/n$；回路导线Y由$m$根相同的细丝组成，每根流过$-I/m$。导线X单位长度的电感为
$$
L_X = \frac{\mu_0}{2\pi}\ln\frac{D_m}{D_s},\qquad D_m = \Bigl(\prod_{i\in X}\prod_{k\in Y} D_{ik}\Bigr)^{1/(nm)},\quad D_s = \Bigl(\prod_{i\in X}\prod_{j\in X} D_{ij}\Bigr)^{1/n^2},
$$ {#eq-composite}
其中$D_{ii} = r_i'$是细丝$i$自身的几何均半径。$D_m$是两导线之间的**几何均距**（GMD），$D_s$是导线X的几何均半径。
:::

::: proof
对X中的细丝$a$应用单根细丝的结果，与[[#thm-l-single-phase]]一样取无穷远处的远点，X中的每根细丝$j$贡献$\frac{\mu_0}{2\pi}\frac In\ln\frac1{D_{aj}}$，Y中的每根细丝$k$贡献$-\frac{\mu_0}{2\pi}\frac Im\ln\frac1{D_{ak}}$（由于总电流为零，当$P\to\infty$时含$\ln D_{\cdot P}$的项相互抵消）。所以
$$
\lambda_a = \frac{\mu_0I}{2\pi}\ln\frac{\bigl(\prod_k D_{ak}\bigr)^{1/m}}{\bigl(\prod_j D_{aj}\bigr)^{1/n}}.
$$
细丝$a$流过$I/n$，所以它的电感为$L_a = \lambda_a/(I/n)$。$n$根细丝是并联的；若它们的电感近似相等，则并联组的电感等于它们的平均值除以$n$：$L_X = \frac1{n^2}\sum_a L_a = \frac1n\sum_a\lambda_a/I$。对$a$取对数的平均，便把乘积化为[[#eq-composite]]中的几何均值。
:::

当细丝之间的距离相比$D_m$很小时（绞线与分裂导线正是这种情况），电流均分的假设是准确的。

### 换位与几何均距

在三相线路中，各相一般并不等距：在水平排列的铁塔上，中间相到两边相的距离比两边相之间的距离近。于是各相的磁链不同，电感也不同，这会使线路不对称。补救办法是**换位**：每一相在三个位置上各占线路长度的三分之一，导线在换位塔处互换位置。

::: theorem 换位三相线路的电感 {#thm-l-three-phase}
一条三相线路，相导线的几何均半径为$D_s$，相互距离为$D_{12}$、$D_{23}$、$D_{31}$，完全换位并流过对称电流，则各相每相电感相同，
$$
L = \frac{\mu_0}{2\pi}\ln\frac{D_{\text{eq}}}{D_s},\qquad D_{\text{eq}} = \sqrt[3]{D_{12}D_{23}D_{31}}.
$$ {#eq-l-3ph}
对于等边三角形排列、间距为$D$的情形，$D_{\text{eq}} = D$，不需要换位。
:::

::: proof
与[[#thm-l-single-phase]]一样，取远点并应用[[#thm-flux-single]]；由于$I_a + I_b + I_c = 0$，远点项相互抵消，于是$a$相在位置1（$b$相在2、$c$相在3）时的磁链为
$$
\lambda_{a1} = \frac{\mu_0}{2\pi}\left(I_a\ln\frac1{D_s} + I_b\ln\frac1{D_{12}} + I_c\ln\frac1{D_{13}}\right).
$$
在第二段与第三段中，$a$相分别处于位置2与3，其他各相相应轮换，得到距离置换后的同样表达式。三段的平均值为
$$
\lambda_a = \frac{\mu_0}{2\pi}\cdot\frac13\left(3I_a\ln\frac1{D_s} + (I_b + I_c)\ln\frac1{D_{12}D_{23}D_{31}}\right).
$$
代入$I_b + I_c = -I_a$，得$\lambda_a = \frac{\mu_0I_a}{2\pi}\ln\bigl(\sqrt[3]{D_{12}D_{23}D_{31}}/D_s\bigr)$，所以$L = \lambda_a/I_a$就是[[#eq-l-3ph]]。对$b$相与$c$相同样成立。
:::

### 分裂导线

在约$220\,\mathrm{kV}$以上，每相通常是由两根、三根或四根子导线组成的**分裂导线**，子导线相距$30$至$50\,\mathrm{cm}$。用[[#eq-composite]]把分裂导线当作复合导线处理，并设$d \ll D_{\text{eq}}$，其几何均半径为
$$
D_s^b = \sqrt{D_s d}\ \ (\text{2 根子导线}),\qquad D_s^b = \sqrt[3]{D_s d^2}\ \ (\text{3 根，三角形}),\qquad D_s^b = 1.09\sqrt[4]{D_s d^3}\ \ (\text{4 根，正方形}),
$$ {#eq-bundle-gmr}
其中$d$为相邻子导线之间的距离。（对于正方形，对角线为$\sqrt2 d$，而$(\sqrt2)^{1/4} = 2^{1/8} = 1.09$。）分裂导线把有效半径从约一厘米增大到$10$至$25\,\mathrm{cm}$，使电感降低约三分之一。更重要的是，在给定电压下它降低了导线表面的电场，从而抑制**电晕**——空气的局部击穿，它会造成功率损耗、可闻噪声与无线电干扰。

::: example 132 kV线路的电抗 {#ex-132kv}
一条$132\,\mathrm{kV}$、$50\,\mathrm{Hz}$的完全换位三相线路，导线水平排成一排，相邻相间距$4\,\mathrm m$。每相为一根钢芯铝绞线，外半径$14.07\,\mathrm{mm}$，表列几何均半径$11.4\,\mathrm{mm}$。求每千米的电感与电抗。
::: solution
各距离为$4$、$4$与$8\,\mathrm m$，所以$D_{\text{eq}} = \sqrt[3]{4\times4\times8} = 5.040\,\mathrm m$。由[[#eq-l-3ph]]，
$$
L = 2\times10^{-7}\ln\frac{5.040}{0.0114} = 2\times10^{-7}\times6.091 = 1.218\times10^{-6}\,\mathrm{H/m} = 1.218\,\mathrm{mH/km},
$$
且$X = 2\pi\times50\times1.218\times10^{-3} = 0.383\,\Omega/\mathrm{km}$。注意表列几何均半径为$0.81r$，而不是实心导线的$0.7788r$，因为绞线中的电流集中在外层的铝线中。
:::
:::

::: warning 电感用几何均半径，电容用外半径
几何均半径$D_s$计及了导线**内部**的磁通。导线内部的电场为零，所以电容计算使用**实际外半径**$r$（对分裂导线，使用以$r$代替$D_s$的[[#eq-bundle-gmr]]）。在电容公式中使用$D_s$，或在电感公式中使用$r$，会造成几个百分点的误差；由于结果看起来仍然合理，这种误差很容易被忽视。
:::

## 由高斯定律求电容

线路导线上的电荷以电源频率交变，在导线之间以及导线对地之间形成并联电容。推导过程与电感的推导相对应。

::: theorem 线电荷产生的电位差 {#thm-line-charge}
空气中一根单位长度带电荷$q$的长直导线，在距其轴线$D_1$与$D_2$的两点之间产生的电位差为
$$
V_{12} = V_1 - V_2 = \frac{q}{2\pi\varepsilon_0}\ln\frac{D_2}{D_1}.
$$ {#eq-v-line-charge}
:::

::: proof
对半径为$x$、单位长度的同轴圆柱面应用高斯定律，$E_x\cdot2\pi x = q/\varepsilon_0$，所以$E_x = q/(2\pi\varepsilon_0x)$，方向沿径向。电位差是$\mathbf E$沿径向路径从点1到点2的线积分（电场是保守场，任何路径都给出相同的结果）：$V_{12} = \int_{D_1}^{D_2}E_x\,\mathrm dx = \frac q{2\pi\varepsilon_0}\ln(D_2/D_1)$。
:::

::: theorem 单相与三相线路的电容 {#thm-capacitance}
对于导线半径为$r$、间距$D\gg r$的双线线路，导线之间单位长度的电容为$C_{ab} = \pi\varepsilon_0/\ln(D/r)$，每根导线对两线中间的中性面的电容是它的两倍。对于完全换位、电荷对称的三相线路，每相对中性点的电容为
$$
C_n = \frac{2\pi\varepsilon_0}{\ln(D_{\text{eq}}/r)}
$$ {#eq-c-3ph}
其中$D_{\text{eq}} = \sqrt[3]{D_{12}D_{23}D_{31}}$；对于分裂导线，$r$换成由[[#eq-bundle-gmr]]（以$r$代替$D_s$）得到的分裂导线等效半径。
:::

::: proof
**双线。** 设电荷为$q$与$-q$，对两电荷在两导线表面之间叠加[[#eq-v-line-charge]]，得$V_{ab} = \frac q{2\pi\varepsilon_0}\ln\frac Dr - \frac{q}{2\pi\varepsilon_0}\ln\frac rD = \frac q{\pi\varepsilon_0}\ln\frac Dr$，所以$C_{ab} = q/V_{ab} = \pi\varepsilon_0/\ln(D/r)$。由对称性，中间平面处于一半电压，所以对中性点有$C_n = 2C_{ab}$。

**三相。** 由$q_a + q_b + q_c = 0$，第一换位段中$a$、$b$两相之间的电压为
$$
V_{ab} = \frac1{2\pi\varepsilon_0}\left(q_a\ln\frac{D_{12}}{r} + q_b\ln\frac r{D_{12}} + q_c\ln\frac{D_{23}}{D_{13}}\right).
$$
对三段取平均（与电感一样，假定各段电荷相同，这一点几乎完全成立），得$V_{ab} = \frac1{2\pi\varepsilon_0}\bigl(q_a\ln\frac{D_{\text{eq}}}{r} + q_b\ln\frac r{D_{\text{eq}}}\bigr)$，$V_{ac}$同理。相加，对称电压下$V_{ab} + V_{ac} = 3V_{an}$，而右端变为$\frac1{2\pi\varepsilon_0}\bigl(2q_a\ln\frac{D_{\text{eq}}}r - (q_b + q_c)\ln\frac{D_{\text{eq}}}r\bigr) = \frac{3q_a}{2\pi\varepsilon_0}\ln\frac{D_{\text{eq}}}r$。因此$C_n = q_a/V_{an}$就是[[#eq-c-3ph]]。
:::

由$2\pi\varepsilon_0 = 55.6\,\mathrm{pF/m}$，架空线路每相电容为$8$至$14\,\mathrm{nF/km}$，电纳约为$3$至$4.5\,\mu\mathrm S/\mathrm{km}$。注意其中优美的对偶性：对空气中的无损线路，若忽略$D_s$与$r$之间的微小差别，
$$
LC_n \approx \frac{\mu_0}{2\pi}\ln\frac{D_{\text{eq}}}r\cdot\frac{2\pi\varepsilon_0}{\ln(D_{\text{eq}}/r)} = \mu_0\varepsilon_0 = \frac1{c^2},
$$
所以波沿架空线路以接近光速的速度传播，与[[electromagnetics/transmission-lines]]中一样。

::: remark 大地的影响
大地是导体，它的存在可以用**镜像电荷**表示，镜像电荷位于地面以下、深度与导线离地高度相同。计入镜像电荷会使电容略有增大，对输电线路通常增大几个百分点，因为此时导线上的电荷离一个异号电荷更近。大地还影响经大地返回的电流所遇到的电感，这对不对称故障很重要：它给出了[[power-systems/unsymmetrical-faults]]中研究的线路的很大的**零序**阻抗（卡森（Carson）方程，1926年）。
:::

::: quiz
一条换位线路的相间距加倍，导线不变。它的串联电抗与并联电容会怎样变化？
- [ ] 两者都加倍
- [ ] 电抗加倍，电容减半
- [x] 电抗适度增大，电容适度减小
- [ ] 两者都不变，因为导线相同
::: solution
两者都取决于$\ln(D_{\text{eq}}/\text{半径})$。对于[[#ex-132kv]]中的$132\,\mathrm{kV}$线路，把$D_{\text{eq}}$加倍会给约为$6$的对数增加$\ln2 = 0.69$，使$L$增大约$11\,\%$，使$C$减小约$12\,\%$。线路参数对几何结构不敏感，这正是它们落在如此狭窄范围内的原因。
:::
:::

::: widget plot
f: 2*pi*50*0.2e-3*ln(x/(Ds/1000)); 2*pi*50*55.63e-12*1e9/ln(x/(r/1000))/10
x: 1, 20
y: 0, 0.6
sliders: Ds=11:3:30:0.5; r=14:4:40:0.5
labels: X\ (\Omega/\mathrm{km}); B\ (10\,\mu\mathrm{S}/\mathrm{km})
caption: 一条换位的$50\,\mathrm{Hz}$线路的串联电抗$X$（$\Omega/\mathrm{km}$，第一条曲线）与并联电纳（以$10\,\mu\mathrm S/\mathrm{km}$为单位，第二条曲线）随等效间距$D_{\text{eq}}$（米）的变化，几何均半径$D_s$与半径$r$以毫米计。间距变化二十倍，电抗的变化还不到两倍。像分裂导线那样同时增大$D_s$与$r$，两条曲线都朝提高线路输送能力的方向移动：$X$降低，$B$升高。
:::

::: example 采用四分裂导线的400 kV线路 {#ex-400kv}
一条$400\,\mathrm{kV}$、$50\,\mathrm{Hz}$的换位线路水平排列，相邻相间距$12\,\mathrm m$。每相为由四根钢芯铝绞线子导线组成的正方形分裂导线，子导线半径$15.9\,\mathrm{mm}$、几何均半径$12.4\,\mathrm{mm}$，间距$0.45\,\mathrm m$。求每千米的电感、电抗、电容与电纳，并与每相单根子导线时的电抗作比较。
::: solution
$D_{\text{eq}} = \sqrt[3]{12\times12\times24} = 15.12\,\mathrm m$。由[[#eq-bundle-gmr]]：
$$
D_s^b = 1.09\sqrt[4]{0.0124\times0.45^3} = 0.1998\,\mathrm m,\qquad r^b = 1.09\sqrt[4]{0.0159\times0.45^3} = 0.2127\,\mathrm m.
$$
电感：$L = 2\times10^{-7}\ln(15.12/0.1998) = 0.865\,\mathrm{mH/km}$，$X = 0.272\,\Omega/\mathrm{km}$。电容：$C_n = 55.63\times10^{-12}/\ln(15.12/0.2127) = 13.05\,\mathrm{nF/km}$，$B = \omega C_n = 4.10\,\mu\mathrm S/\mathrm{km}$。若为单根子导线，$X = 2\pi50\times2\times10^{-7}\ln(15.12/0.0124)\times10^3 = 0.446\,\Omega/\mathrm{km}$，$C_n = 8.11\,\mathrm{nF/km}$。分裂导线使电抗降低$39\,\%$，使电容增大$61\,\%$；量$\sqrt{L/C}$，即[[power-systems/line-models]]中的波阻抗，从$419\,\Omega$降到$258\,\Omega$，从而使线路的自然输送功率按相同的倍数提高。
:::
:::

::: example 线路充电功率 {#ex-charging}
求[[#ex-400kv]]中的线路$100\,\mathrm{km}$长在额定电压下的充电电流与所产生的无功功率。
::: solution
每相$B = 4.10\times10^{-6}\times100 = 4.10\times10^{-4}\,\mathrm S$。充电电流为$I_c = (400\,000/\sqrt3)\times4.10\times10^{-4} = 94.7\,\mathrm A$，三相充电无功功率为$Q_c = V_{LL}^2B = (400\times10^3)^2\times4.10\times10^{-4} = 65.6\,\mathrm{Mvar}$。一条$400\,\mathrm{km}$的线路空载时产生超过$260\,\mathrm{Mvar}$的无功功率，这就是长距离超高压线路需要并联电抗器的原因。地下电缆的导体离接地护套只有几毫米，其电容要大二十到五十倍，这把交流电缆的长度限制在几十千米以内。
:::
:::

::: example 设计双分裂导线 {#ex-design-bundle}
一条$220\,\mathrm{kV}$、$50\,\mathrm{Hz}$线路的$D_{\text{eq}} = 8\,\mathrm m$。其子导线的几何均半径为$10\,\mathrm{mm}$。串联电抗不得超过$0.32\,\Omega/\mathrm{km}$。每相单根导线是否足够？若不够，求双分裂导线的最小间距，并选择一个实用值。
::: solution
单根导线：$X = 2\pi50\times2\times10^{-7}\ln(8/0.010)\times10^3 = 0.420\,\Omega/\mathrm{km}$，太高。对双分裂导线，需要
$$
\ln\frac{8}{\sqrt{D_sd}}\le\frac{0.32\times10^{-3}}{2\pi\times50\times2\times10^{-7}} = 5.093,
$$
所以$\sqrt{D_sd}\ge8e^{-5.093} = 0.0491\,\mathrm m$，$d\ge0.0491^2/0.010 = 0.241\,\mathrm m$。选用$0.30\,\mathrm m$的标准间隔棒，得$X = 0.313\,\Omega/\mathrm{km}$，略有裕度。更大的间距会进一步降低$X$，但只是按对数降低，同时会增大短路电流下间隔棒所受的力以及金具的成本，所以通常取$0.3$至$0.45\,\mathrm m$。
:::
:::

## 设计与实践

**几何结构由什么决定。** 相间距由绝缘决定：操作过电压与雷电过电压所需的间隙，再加上导线在风中摆动的裕度。典型间距在$132\,\mathrm{kV}$时为$3$至$5\,\mathrm m$，在$220\,\mathrm{kV}$时为$6$至$8\,\mathrm m$，在$400\,\mathrm{kV}$时为$10$至$14\,\mathrm m$。由于参数取决于间距的对数，电气工程师在这方面没有多少自由；主要的设计手段是导线截面（电阻与热稳定容量）与分裂方式（电抗、电容与电晕）。

**电晕。** 半径为$r$、电压为$V_{\text{an}}$的导线表面场强约为$V_{\text{an}}/(r\ln(D_{\text{eq}}/r))$。对于表面光滑的大导线，海平面上空气在峰值约$3\,\mathrm{MV/m}$时击穿（对表面粗糙、潮湿或细小的导线更低，在高海拔处也更低）；线路的设计要使晴天时的表面电位梯度充分低于电晕起始值，一般为有效值$1.6$至$1.8\,\mathrm{MV/m}$。对$400\,\mathrm{kV}$线路，这要求的有效半径远大于任何实用的单根导线，因此采用分裂导线。

**双回线路与避雷线。** 同塔的两个回路之间存在互耦；公式可以用回路之间的几何均距加以推广，并选择两回路的相序排列以使电感最小。铁塔顶部的避雷线使各相免受雷击，并为故障电流提供返回通路。

**热稳定容量。** 线路可长期通过的电流由导线的最高允许温度决定（钢芯铝绞线一般为$75$至$100\,^\circ\mathrm C$），该温度限制了弧垂与强度损失；它取决于环境温度、风与日照加热，是现代系统中**动态增容**（动态线路额定值）的基础。

::: history
詹姆斯·克拉克·麦克斯韦（James Clerk Maxwell）在其《电磁通论》（*Treatise on Electricity and Magnetism*，1873）中引入了几何均距，用以计算有限截面平行导线的互感与自感，这一思想是所有线路电感公式的基础。钢芯铝绞线约于1908年在美国问世，并成为架空线路的标准导线。通用电气公司的小弗兰克·皮克（Frank W. Peek Jr.）在20世纪10年代系统地研究了电晕；他关于光滑导线电晕起始场强的经验公式发表于1911年，其著作《高电压工程中的电介质现象》（*Dielectric Phenomena in High Voltage Engineering*）出版于1915年。美国电话电报公司（AT&T）的约翰·卡森（John R. Carson）于1926年推导了以大地为回路的架空导线的阻抗。世界上第一条$380\,\mathrm{kV}$线路——瑞典从哈斯普朗厄特（Harsprånget）到哈尔斯贝里（Hallsberg）的线路——于1952年投入运行，采用了分裂导线，此后分裂导线成为超高压输电的标准。
:::

## 后续内容

每千米的参数$r$、$l$与$c$是[[power-systems/line-models]]的原材料，该章把它们组合成短线路、中等长度线路与长线路的等效电路，并引入波阻抗$\sqrt{l/c}$与自然功率。以大地为回路的零序参数，则是[[power-systems/unsymmetrical-faults]]中不对称故障所需要的。

::: summary
- 线路单位长度有串联的$r$与$l$以及并联的$c$（$g$可忽略）；$z = r + j\omega l$，$y = j\omega c$。
- 电阻按$\rho\ell/A$计算，并对绞合、温度（运行温度下修正$20$–$30\,\%$）与趋肤效应（几个百分点）加以修正。
- 换位线路每相电感：$L = (\mu_0/2\pi)\ln(D_{\text{eq}}/D_s)$，其中$D_{\text{eq}} = \sqrt[3]{D_{12}D_{23}D_{31}}$，$D_s$为几何均半径（实心导线为$0.7788r$）。
- 对中性点的电容：$C_n = 2\pi\varepsilon_0/\ln(D_{\text{eq}}/r)$，使用实际半径$r$。
- 复合导线与分裂导线用几何均值处理；分裂导线增大有效半径，从而降低$L$、增大$C$并抑制电晕。
- 由于参数按对数依赖于几何结构，架空线路的$X\approx0.25$–$0.5\,\Omega/\mathrm{km}$，$C\approx8$–$14\,\mathrm{nF/km}$，且$LC\approx1/c^2$。
:::

## 习题

::: exercise 温度修正 {level=1 check="0.075*(228+90)/(228+20)"}
一根导线在$20\,^\circ\mathrm C$时为$0.075\,\Omega/\mathrm{km}$。取$T = 228\,^\circ\mathrm C$，求它在$90\,^\circ\mathrm C$时的电阻（$\Omega/\mathrm{km}$）。
::: solution
$R_{90} = 0.075\times(228 + 90)/(228 + 20) = 0.075\times1.282 = 0.0962\,\Omega/\mathrm{km}$。
:::
:::

::: exercise 单相线路的电感 {level=1 check="4e-7*log(1.5/(0.005*exp(-0.25)))"}
一条单相线路有两根半径为$5\,\mathrm{mm}$的实心圆铜导线，间距$1.5\,\mathrm m$。求回路电感（$\mathrm{H/m}$）。
::: solution
$D_s = 0.7788\times0.005 = 3.894\,\mathrm{mm}$；$L = (\mu_0/\pi)\ln(1.5/0.003894) = 4\times10^{-7}\times5.954 = 2.38\,\mu\mathrm H/\mathrm m$，即回路电感为$2.38\,\mathrm{mH/km}$。
:::
:::

::: exercise 等效间距 {level=1 check="(5*5*10)^(1/3)"}
一条水平排列的三相线路，相邻相间距$5\,\mathrm m$，求$D_{\text{eq}}$（米）。
::: solution
$D_{\text{eq}} = \sqrt[3]{5\times5\times10} = 6.30\,\mathrm m$，即相邻间距的$1.26$倍（$2^{1/3}$）。
:::
:::

::: exercise 电容与充电功率 {level=2 check="(132e3)^2*2*pi*50*2*pi*8.854e-12/log(5.04/0.01407)*80e3"}
对于[[#ex-132kv]]中的$132\,\mathrm{kV}$线路，求每相每千米的电容，以及$80\,\mathrm{km}$长的线路在额定电压下的三相充电无功功率（以var计）。
::: solution
$C_n = 2\pi\varepsilon_0/\ln(5.040/0.01407) = 55.63\times10^{-12}/5.881 = 9.46\,\mathrm{nF/km}$。$B = 2\pi50\times9.46\times10^{-9}\times80 = 2.378\times10^{-4}\,\mathrm S$，$Q_c = 132\,000^2\times2.378\times10^{-4} = 4.14\,\mathrm{Mvar}$。
:::
:::

::: exercise 三分裂导线 {level=2 check="2*pi*50*2e-7*log(10/(0.011*0.4^2)^(1/3))*1000"}
一条$50\,\mathrm{Hz}$线路的$D_{\text{eq}} = 10\,\mathrm m$，每相由位于边长$0.4\,\mathrm m$的等边三角形顶点上的三根子导线组成，每根的几何均半径为$11\,\mathrm{mm}$。求每相电抗（$\Omega/\mathrm{km}$）。
::: solution
$D_s^b = \sqrt[3]{0.011\times0.4^2} = 0.1208\,\mathrm m$；$X = 2\pi50\times2\times10^{-7}\ln(10/0.1208)\times10^3 = 0.0628\times4.416 = 0.277\,\Omega/\mathrm{km}$。
:::
:::

::: exercise 由基本原理求双分裂导线的几何均半径 {level=2}
用[[#eq-composite]]证明：由两根几何均半径为$D_s$、间距为$d$的子导线组成的分裂导线，其几何均半径为$\sqrt{D_sd}$；并证明两个这样的分裂导线相距$D\gg d$时，它们之间的几何均距近似为$D$。
::: solution
该分裂导线有$n = 2$根细丝；$n^2 = 4$个距离为$D_{11} = D_{22} = D_s$与$D_{12} = D_{21} = d$，所以$D_s^b = (D_s^2d^2)^{1/4} = \sqrt{D_sd}$。两个分裂导线之间的四个距离都是$D + O(d)$；它们的几何均值与$D$只相差$d/D$的二阶小量（对于并排的两个平行水平分裂导线，四个距离为$D$、$D$、$D - d$与$D + d$，几何均值为$D(1 - d^2/D^2)^{1/4}\approx D$）。
:::
:::

::: exercise 传播速度 {level=2 check="1/sqrt(0.865e-6*13.05e-12)"}
利用[[#ex-400kv]]中的$L$与$C_n$，求传播速度$1/\sqrt{LC}$（m/s），并与光速比较。
::: solution
$1/\sqrt{0.865\times10^{-6}\times13.05\times10^{-12}} = 2.973\times10^8\,\mathrm{m/s}$，约为$c$的$99\,\%$。这一微小差别来自$L$使用$D_s^b$而$C$使用$r^b$：导线的内部磁通使电感略有增加。
:::
:::

::: exercise 不换位时各相的不平衡 {level=3}
一条不换位的水平线路，$a$、$b$、$c$三相分别位于位置1、2、3，$D_{12} = D_{23} = D$，$D_{13} = 2D$，导线的几何均半径为$D_s$。写出在对称电流$I_b = a^2I_a$、$I_c = aI_a$（$a = 1\angle120^\circ$）下各相的磁链，并证明两边相的相“电感”$\lambda/I$是复数。这在物理上意味着什么？
::: hint
利用$\lambda_a = \frac{\mu_0}{2\pi}\bigl(I_a\ln\frac1{D_s} + I_b\ln\frac1{D_{12}} + I_c\ln\frac1{D_{13}}\bigr)$与$1 + a + a^2 = 0$。
:::
::: solution
对$a$相：$\lambda_a/I_a = \frac{\mu_0}{2\pi}\bigl(\ln\frac1{D_s} + a^2\ln\frac1D + a\ln\frac1{2D}\bigr)$。代入$a^2 = -1 - a$：$= \frac{\mu_0}{2\pi}\bigl(\ln\frac D{D_s} - a\ln2\bigr) = \frac{\mu_0}{2\pi}\bigl(\ln\frac D{D_s} + \tfrac12\ln2 - j\tfrac{\sqrt3}2\ln2\bigr)$。对$b$相（中间相），$\lambda_b/I_b = \frac{\mu_0}{2\pi}\bigl(\ln\frac1{D_s} + (a + a^2)\ln\frac 1D\bigr) = \frac{\mu_0}{2\pi}\ln\frac D{D_s}$，是实数。对$c$相，由对称性为$\frac{\mu_0}{2\pi}\bigl(\ln\frac D{D_s} + \tfrac12\ln2 + j\tfrac{\sqrt3}2\ln2\bigr)$。虚部意味着两边相的$j\omega L$具有实部：功率通过互感在相间转移，一个边相看起来具有负电阻，另一个边相则具有附加电阻。各相电压降不对称，换位消除了这种不对称；它们的平均值$\frac{\mu_0}{2\pi}\bigl(\ln\frac D{D_s} + \tfrac13\ln2\bigr) = \frac{\mu_0}{2\pi}\ln\frac{2^{1/3}D}{D_s}$恰好就是[[#eq-l-3ph]]。
:::
:::

::: exercise 按电晕要求设计 {level=3}
一条$400\,\mathrm{kV}$线路的$D_{\text{eq}} = 15\,\mathrm m$。利用半径为$r_e$的单根导线表面电位梯度的估算式$E\approx V_{\text{an}}/(r_e\ln(D_{\text{eq}}/r_e))$，求使$E$低于有效值$1.7\,\mathrm{MV/m}$所需的半径。已知$n$分裂导线中半径为$r$的子导线上的电位梯度约为$V_{\text{an}}/(n\,r\ln(D_{\text{eq}}/r^b))$，解释为什么改用由$16\,\mathrm{mm}$子导线组成的四分裂导线。
::: hint
用数值方法解$r_e\ln(15/r_e) = V_{\text{an}}/E$。
:::
::: solution
$V_{\text{an}} = 400/\sqrt3 = 230.9\,\mathrm{kV}$，所以$r_e\ln(15/r_e)\ge0.1358\,\mathrm m$。试算：$r_e = 0.03$给出$0.186$；$r_e = 0.02$给出$0.132$；$r_e = 0.021$给出$0.138$。单根导线需要约$21\,\mathrm{mm}$的半径，即直径$42\,\mathrm{mm}$；再考虑粗糙表面与雨水（它们会大大降低起始场强）的裕度，直径要远超过$50\,\mathrm{mm}$：沉重、昂贵且难以架设。由$16\,\mathrm{mm}$子导线以$0.45\,\mathrm m$间距组成的四分裂导线有$r^b = 0.213\,\mathrm m$（[[#ex-400kv]]），所以子导线上的电位梯度约为$230.9/(4\times0.016\times\ln(15/0.213)) = 230.9/(0.064\times4.25) = 0.85\,\mathrm{MV/m}$，只有限值的一半；而且分裂导线还带来该例中得到的较低电抗与较高自然功率。
:::
:::
