输电线路是一个分布参数电路：每一米都有一点串联电阻与电感，以及一点并联电容。对于一条$40\,\mathrm{km}$的高压配电线路，电容几乎无关紧要，线路就是一个简单的串联阻抗。对于一条$150\,\mathrm{km}$的线路，充电电流已不可忽略，需要用集中参数的π形电路。对于一条$400\,\mathrm{km}$的超高压线路，即使是采用总阻抗与总导纳的π形电路也有明显误差，因为在$50\,\mathrm{Hz}$下这样的线路已有波长的十五分之一长，波动效应开始显现：空载线路开路端的电压会**升高**到送端电压之上，线路的输送能力取决于一个称为自然功率（波阻抗负荷）的特征功率。

本章取[[power-systems/line-parameters]]中单位长度的参数，建立精度逐步提高的模型，全部用二端口的**ABCD**（传输）参数表示，与[[circuits-2/two-port-networks]]中一样。我们由[[electromagnetics/transmission-lines]]中的电报方程推导分布参数线路的精确解，求出在端口处精确再现该解的等效π形电路，并用无损近似来理解自然功率、费兰梯（Ferranti）效应、功率传输极限，以及串联补偿与并联补偿的作用。

## 作为二端口网络的线路

我们在对称系统中按每相、用相电压进行计算。设$\mathbf V_S$、$\mathbf I_S$为送端电压与电流（电流流入线路），$\mathbf V_R$、$\mathbf I_R$为受端的量（电流流出线路、流向负荷）。

::: definition 线路的ABCD参数 {#def-abcd}
线路的**ABCD参数**把送端的量与受端的量联系起来：
$$
\begin{bmatrix}\mathbf V_S\\ \mathbf I_S\end{bmatrix} = \begin{bmatrix}A & B\\ C & D\end{bmatrix}\begin{bmatrix}\mathbf V_R\\ \mathbf I_R\end{bmatrix}.
$$ {#eq-abcd}
$A$与$D$无量纲，$B$是阻抗，$C$是导纳。对任何线路（互易网络）有$AD - BC = 1$；对于从两端看都相同的线路（对称网络）有$A = D$。
:::

两个性能指标描述线路在给定负荷下的表现。

::: definition 电压调整率与效率 {#def-regulation}
在送端电压保持不变的条件下，线路在给定负荷下的**电压调整率**为
$$
\mathrm{VR} = \frac{V_{R,\text{nl}} - V_{R,\text{fl}}}{V_{R,\text{fl}}},\qquad V_{R,\text{nl}} = \frac{V_S}{\abs{A}},
$$ {#eq-vr}
其中$V_{R,\text{nl}}$是空载时（在[[#eq-abcd]]中令$\mathbf I_R = 0$）的受端电压。**输电效率**为$\eta = P_R/P_S$，即受端有功功率与送端有功功率之比。
:::

级联的二端口网络矩阵相乘：若ABCD矩阵为$T_1$的变压器向矩阵为$T_2$的线路供电，则组合的矩阵为$T_1T_2$。串联阻抗$Z$的矩阵为$\begin{bmatrix}1 & Z\\0 & 1\end{bmatrix}$，并联导纳$Y$的矩阵为$\begin{bmatrix}1 & 0\\ Y & 1\end{bmatrix}$；下面每个集中参数模型都是它们的乘积。

## 短线路

对于$50$或$60\,\mathrm{Hz}$下长约$80\,\mathrm{km}$以内的架空线路，可以忽略并联电容，线路就是一个串联阻抗$Z = z\ell = (r + j\omega l)\ell$：
$$
A = D = 1,\qquad B = Z,\qquad C = 0.
$$ {#eq-short}
相量图是熟悉的：$\mathbf V_S = \mathbf V_R + Z\mathbf I_R$，由于$X\gg R$，压降$Z\mathbf I_R$大部分与电流垂直。滞后负荷使$V_S$明显大于$V_R$；超前负荷则可能使$V_R$超过$V_S$。

::: example 132 kV短线路 {#ex-short}
一条$40\,\mathrm{km}$、$132\,\mathrm{kV}$、$50\,\mathrm{Hz}$线路，每相$z = 0.090 + j0.383\,\Omega/\mathrm{km}$。它在$132\,\mathrm{kV}$下输送$50\,\mathrm{MW}$，功率因数$0.85$（滞后）。求送端线电压、电压调整率与效率。
::: solution
$Z = 40z = 3.60 + j15.32\,\Omega$。每相$\mathbf V_R = 132\,000/\sqrt3 = 76\,210\angle0^\circ\,\mathrm V$，且
$$
\mathbf I_R = \frac{50\times10^6}{3\times76\,210\times0.85}\angle -31.79^\circ = 257.3\angle -31.79^\circ\,\mathrm A.
$$
于是每相$\mathbf V_S = \mathbf V_R + Z\mathbf I_R = 79\,126\angle 2.07^\circ\,\mathrm V$，所以$V_{S,LL} = \sqrt3\times79\,126 = 137.0\,\mathrm{kV}$。由于$A = 1$，空载受端电压等于$V_S$，所以$\mathrm{VR} = (79\,126 - 76\,210)/76\,210 = 3.8\,\%$。损耗为$3\times257.3^2\times3.60 = 0.715\,\mathrm{MW}$，所以$\eta = 50/50.715 = 98.6\,\%$。用[[power-systems/power-system-structure]]中的标幺近似式$\Delta V\approx(PR + QX)/V^2$得$3.76\,\%$，非常接近。
:::
:::

## 中等长度线路：标称π形电路

对于约$80$至$250\,\mathrm{km}$的线路，必须计入总并联导纳$Y = y\ell = j\omega c\ell$。把它的一半分别集中在两端，就得到**标称π形**电路：一个并联$Y/2$、一个串联$Z$，再一个并联$Y/2$。

::: theorem 标称π形电路的ABCD参数 {#thm-nominal-pi}
串联阻抗为$Z$、两端并联导纳各为$Y/2$的标称π形电路满足
$$
A = D = 1 + \frac{YZ}2,\qquad B = Z,\qquad C = Y\left(1 + \frac{YZ}4\right).
$$ {#eq-nominal-pi}
:::

::: proof
串联支路中的电流是负荷电流加上受端并联支路中的电流：$\mathbf I_R + \tfrac Y2\mathbf V_R$。于是
$$
\mathbf V_S = \mathbf V_R + Z\Bigl(\mathbf I_R + \frac Y2\mathbf V_R\Bigr) = \Bigl(1 + \frac{YZ}2\Bigr)\mathbf V_R + Z\mathbf I_R.
$$
送端电流再加上送端并联支路中的电流：
$$
\mathbf I_S = \mathbf I_R + \frac Y2\mathbf V_R + \frac Y2\mathbf V_S = \mathbf I_R + \frac Y2\mathbf V_R + \frac Y2\Bigl(1 + \frac{YZ}2\Bigr)\mathbf V_R + \frac{YZ}2\mathbf I_R,
$$
所以$C = Y + \frac{Y^2Z}4 = Y\bigl(1 + \frac{YZ}4\bigr)$，$D = 1 + \frac{YZ}2$。可以验证$AD - BC = \bigl(1 + \tfrac{YZ}2\bigr)^2 - YZ\bigl(1 + \tfrac{YZ}4\bigr) = 1$。
:::

对于低损耗线路，$YZ\approx-\omega^2lc\,\ell^2$是负实数，所以$\abs A < 1$：空载受端电压$V_S/\abs A$**高于**送端电压。线路自身的充电电流流过其串联电感，使沿线电压升高。

::: example 用标称π形电路计算220 kV线路 {#ex-medium}
一条$150\,\mathrm{km}$、$220\,\mathrm{kV}$、$50\,\mathrm{Hz}$线路，每相$z = 0.050 + j0.313\,\Omega/\mathrm{km}$，$y = j3.60\,\mu\mathrm S/\mathrm{km}$。它在$215\,\mathrm{kV}$下供给$150\,\mathrm{MW}$，功率因数$0.9$（滞后）。求送端电压与电流、电压调整率与效率。
::: solution
$Z = 7.50 + j46.95\,\Omega$，$Y = j5.40\times10^{-4}\,\mathrm S$。由[[#eq-nominal-pi]]，$A = 1 + YZ/2 = 0.98732 + j0.00203$，$C = Y(1 + YZ/4) = -5.5\times10^{-7} + j5.366\times10^{-4}\,\mathrm S$。

$\mathbf V_R = 215\,000/\sqrt3 = 124\,130\angle0^\circ\,\mathrm V$；$\mathbf I_R = 150\times10^6/(3\times124\,130\times0.9)\angle-25.84^\circ = 447.6\angle -25.84^\circ\,\mathrm A$。

$\mathbf V_S = A\mathbf V_R + B\mathbf I_R = 135\,890\angle7.48^\circ\,\mathrm V$，即线电压$235.4\,\mathrm{kV}$。

$\mathbf I_S = C\mathbf V_R + D\mathbf I_R = 417.3\angle-17.46^\circ\,\mathrm A$：比$\mathbf I_R$小，且更接近电压的相位，因为线路电容提供了负荷无功功率的一部分。

送端功率$\mathbf S_S = 3\mathbf V_S\mathbf I_S^* = 154.2 + j71.7\,\mathrm{MVA}$，所以$\eta = 150/154.2 = 97.3\,\%$。

空载时$V_R = 235.4/0.9873 = 238.4\,\mathrm{kV}$，$\mathrm{VR} = (238.4 - 215)/215 = 10.9\,\%$。
:::
:::

::: warning ABCD计算中的相电压与线电压
[[#eq-abcd]]是**相**电压与线电流之间的单相关系。若用线电压代入$\mathbf V_R$，同时又按$P/(3V_{\text{ph}}\cos\theta)$计算$\mathbf I_R$，就混用了两种尺度，所得送端电压中$B\mathbf I_R$一项的误差可达$\sqrt3$倍。要么用标幺值计算（此时这种区别消失），要么始终使用相量值，只在最后乘以$\sqrt3$。
:::

## 长线路：精确解

对于长线路，以及任何需要精度的场合，必须把线路当作分布参数电路处理。设$x$为**从受端**向送端量起的距离，$\mathbf V(x)$、$\mathbf I(x)$为$x$处的电压与电流相量，$\mathbf I$流向受端。

::: theorem 长线路上的电压与电流 {#thm-long-line}
单位长度串联阻抗为$z$、并联导纳为$y$的均匀线路，在距受端$x$处有
$$
\mathbf V(x) = \cosh(\gamma x)\,\mathbf V_R + Z_c\sinh(\gamma x)\,\mathbf I_R,\qquad \mathbf I(x) = \frac{\sinh(\gamma x)}{Z_c}\,\mathbf V_R + \cosh(\gamma x)\,\mathbf I_R,
$$ {#eq-long-line}
其中**传播常数**$\gamma$与**特性阻抗（波阻抗）**$Z_c$为
$$
\gamma = \alpha + j\beta = \sqrt{zy},\qquad Z_c = \sqrt{\frac zy}.
$$ {#eq-gamma-zc}
对长度为$\ell$的线路：$A = D = \cosh\gamma\ell$，$B = Z_c\sinh\gamma\ell$，$C = \sinh(\gamma\ell)/Z_c$。
:::

::: proof
考虑位置$x$处长度为$\Delta x$的一段。串联阻抗$z\Delta x$中流过电流$\mathbf I(x)$，所以向送端移动时电压升高$z\Delta x\,\mathbf I$；并联导纳$y\Delta x$吸取电流$y\Delta x\,\mathbf V$，这个电流必须由送端一侧提供。取极限，
$$
\frac{\mathrm d\mathbf V}{\mathrm dx} = z\mathbf I,\qquad \frac{\mathrm d\mathbf I}{\mathrm dx} = y\mathbf V.
$$
对第一式求导并代入第二式：$\mathrm d^2\mathbf V/\mathrm dx^2 = zy\,\mathbf V = \gamma^2\mathbf V$，其通解为$\mathbf V = A_1\cosh\gamma x + A_2\sinh\gamma x$。于是$\mathbf I = \frac1z\frac{\mathrm d\mathbf V}{\mathrm dx} = \frac\gamma z(A_1\sinh\gamma x + A_2\cosh\gamma x) = \frac1{Z_c}(A_1\sinh\gamma x + A_2\cosh\gamma x)$，因为$\gamma/z = \sqrt{y/z} = 1/Z_c$。在$x = 0$处，$\mathbf V = \mathbf V_R$，$\mathbf I = \mathbf I_R$，由此得$A_1 = \mathbf V_R$，$A_2 = Z_c\mathbf I_R$。这就是[[#eq-long-line]]；令$x = \ell$即得ABCD参数。
:::

双曲函数蕴含着行波：$\cosh\gamma x = (e^{\gamma x} + e^{-\gamma x})/2$，一个是向受端传播的波，一个是返回的波。它们的幂级数展开
$$
\cosh\gamma\ell = 1 + \frac{(\gamma\ell)^2}{2} + \frac{(\gamma\ell)^4}{24} + \cdots,\qquad Z_c\sinh\gamma\ell = Z\Bigl(1 + \frac{(\gamma\ell)^2}6 + \cdots\Bigr),
$$
其中$(\gamma\ell)^2 = YZ$，表明标称π形电路（[[#eq-nominal-pi]]）是一阶截断：当$\abs{\gamma\ell}\ll1$，即线路长度相比波长很短时，它是准确的。

### 等效π形电路

::: theorem 长线路的等效π形电路 {#thm-equivalent-pi}
长线路在其端口处可以精确地用一个串联阻抗为$Z'$、并联导纳为$Y'/2$的π形电路表示，其中
$$
Z' = Z_c\sinh\gamma\ell = Z\,\frac{\sinh\gamma\ell}{\gamma\ell},\qquad \frac{Y'}2 = \frac1{Z_c}\tanh\frac{\gamma\ell}2 = \frac Y2\,\frac{\tanh(\gamma\ell/2)}{\gamma\ell/2}.
$$ {#eq-equivalent-pi}
:::

::: proof
由[[#thm-nominal-pi]]，π形电路有$B = Z'$，$A = 1 + Y'Z'/2$。令$B = Z_c\sinh\gamma\ell$得$Z'$。令$A = \cosh\gamma\ell$得$Y'/2 = (\cosh\gamma\ell - 1)/(Z_c\sinh\gamma\ell)$。利用$\cosh u - 1 = 2\sinh^2(u/2)$与$\sinh u = 2\sinh(u/2)\cosh(u/2)$，它就是$\tanh(\gamma\ell/2)/Z_c$。由于两个网络都是互易且对称的，$A$与$B$相同就迫使$C$与$D$也相同。写出$Z_c = Z/(\gamma\ell)$与$1/Z_c = Y/(\gamma\ell)$即得第二种形式。
:::

修正系数$\sinh(\gamma\ell)/(\gamma\ell)$与$\tanh(\gamma\ell/2)/(\gamma\ell/2)$对短线路趋于$1$。对于长线路，等效串联阻抗比标称值小，等效并联导纳比标称值大。

::: example 300 km、400 kV线路 {#ex-long}
一条采用四分裂导线的$300\,\mathrm{km}$、$400\,\mathrm{kV}$、$50\,\mathrm{Hz}$线路，$z = 0.028 + j0.272\,\Omega/\mathrm{km}$，$y = j4.10\,\mu\mathrm S/\mathrm{km}$（即[[power-systems/line-parameters]]中的线路）。(a) 求$Z_c$、$\gamma$与ABCD参数。(b) 比较等效π形电路与标称π形电路。(c) 线路在$400\,\mathrm{kV}$下输送$600\,\mathrm{MW}$，功率因数$0.95$（滞后）；求送端电压与效率，以及标称π形电路造成的误差。
::: solution
(a) $Z_c = \sqrt{z/y} = 258.3\angle-2.94^\circ\,\Omega$；$\gamma = \sqrt{zy} = 5.43\times10^{-5} + j1.0574\times10^{-3}\,\mathrm{km^{-1}}$，所以$\gamma\ell = 0.0163 + j0.3172$。于是
$$
A = \cosh\gamma\ell = 0.9502\angle0.31^\circ,\quad B = Z_c\sinh\gamma\ell = 80.67\angle84.22^\circ\,\Omega,\quad C = \frac{\sinh\gamma\ell}{Z_c} = 1.2095\times10^{-3}\angle90.1^\circ\,\mathrm S.
$$
(b) 等效π形：$Z' = 8.12 + j80.26\,\Omega$，$Y'/2 = j6.202\times10^{-4}\,\mathrm S$。标称π形：$Z = 8.40 + j81.60\,\Omega$，$Y/2 = j6.150\times10^{-4}\,\mathrm S$。标称串联阻抗偏大$1.7\,\%$，并联导纳偏小$0.8\,\%$。

(c) $\mathbf V_R = 230\,940\angle0^\circ\,\mathrm V$，$\mathbf I_R = 600\times10^6/(3\times230\,940\times0.95)\angle-18.19^\circ = 911.6\angle-18.19^\circ\,\mathrm A$。于是$\mathbf V_S = A\mathbf V_R + B\mathbf I_R = 258\,530\angle15.33^\circ\,\mathrm V$，即$447.8\,\mathrm{kV}$；$\mathbf I_S = C\mathbf V_R + A\mathbf I_R = 824.0\angle0.92^\circ\,\mathrm A$，$\mathbf S_S = 619.0 + j159.1\,\mathrm{MVA}$，所以$\eta = 600/619.0 = 96.9\,\%$。标称π形电路给出$449.2\,\mathrm{kV}$，电压幅值误差为$0.3\,\%$；此处误差很小，但大致随长度的平方增长。

所需的$448\,\mathrm{kV}$高于$400\,\mathrm{kV}$设备通常的最高电压$420\,\mathrm{kV}$：要在$0.95$（滞后）下输送这一负荷，需要在受端提供无功支持（静止补偿器或电容器组），使线路本身输送的无功功率减少。
:::
:::

## 无损线路

在超高压线路上$r\ll\omega l$，令$r = g = 0$得到的模型足够简单，便于推理，精度可达几个百分点。

::: definition 无损线路、波阻抗与自然功率 {#def-sil}
对于无损线路，$\gamma = j\beta$，其中$\beta = \omega\sqrt{lc}$（rad/m），而$Z_c = \sqrt{l/c}$是一个实电阻，称为**波阻抗**。**波长**为$\lambda = 2\pi/\beta$，在$50\,\mathrm{Hz}$下约为$6000\,\mathrm{km}$，在$60\,\mathrm{Hz}$下约为$5000\,\mathrm{km}$。**自然功率**（波阻抗负荷，SIL）是在额定电压下送给等于$Z_c$的电阻负荷的功率：
$$
\mathrm{SIL} = \frac{V_{\text{rated},LL}^2}{Z_c}.
$$ {#eq-sil}
:::

对无损线路，[[#eq-long-line]]变为
$$
\mathbf V(x) = \cos(\beta x)\,\mathbf V_R + jZ_c\sin(\beta x)\,\mathbf I_R,\qquad \mathbf I(x) = j\frac{\sin(\beta x)}{Z_c}\mathbf V_R + \cos(\beta x)\,\mathbf I_R.
$$ {#eq-lossless}

::: theorem 电压分布与费兰梯效应 {#thm-profile}
在末端接电阻负荷、负荷在电压$V_R$下吸收功率$P$的无损线路上，距受端$x$处的电压幅值为
$$
\frac{V(x)}{V_R} = \sqrt{\cos^2\beta x + \Bigl(\frac{P}{P_{\text{SIL}}}\Bigr)^2\sin^2\beta x},
$$ {#eq-profile}
其中$P_{\text{SIL}} = V_R^2/Z_c$（三相，$V_R$为线电压）。在自然功率下，沿线各处电压相同；低于自然功率时，电压向受端升高；高于自然功率时，电压沿线下陷。空载（$P = 0$）时受端电压超过送端电压：$V_R = V_S/\cos\beta\ell$（**费兰梯效应**）。
:::

::: proof
对于电阻负荷，$\mathbf I_R = \mathbf V_R/R_L$与$\mathbf V_R$同相。取$\mathbf V_R$为实数，由[[#eq-lossless]]得$\mathbf V(x) = V_R\bigl(\cos\beta x + j\frac{Z_c}{R_L}\sin\beta x\bigr)$，其幅值为$V_R\sqrt{\cos^2\beta x + (Z_c/R_L)^2\sin^2\beta x}$。负荷功率为$P = V_R^2/R_L$，所以$Z_c/R_L = P/(V_R^2/Z_c) = P/P_{\text{SIL}}$。若$P = P_{\text{SIL}}$，则对所有$x$有$V(x) = V_R$。若$P < P_{\text{SIL}}$，则向送端方向各处的电压都低于$V_R$，即电压向负荷方向升高；若$P > P_{\text{SIL}}$，则都高于$V_R$。当$P = 0$时，$V(\ell) = V_S = V_R\cos\beta\ell$。
:::

在自然功率下，线路电容产生的无功功率（单位长度为$\omega cV^2$）恰好与其电感吸收的无功功率（单位长度为$\omega lI^2$）平衡，因为$V/I = Z_c = \sqrt{l/c}$。此时线路是“平坦的”，既不需要也不提供无功功率。典型的自然功率在$132\,\mathrm{kV}$时约为$50\,\mathrm{MW}$，在$230\,\mathrm{kV}$时为$150$至$190\,\mathrm{MW}$，采用四分裂导线的$400\,\mathrm{kV}$线路为$600\,\mathrm{MW}$，在$765\,\mathrm{kV}$时超过$2000\,\mathrm{MW}$；长线路通常在其自然功率附近运行。

::: widget plot
f: sqrt(cos(b*x)^2 + p^2*sin(b*x)^2); 1
x: 0, 800
y: 0.6, 1.4
sliders: p=0.5:0:2:0.05; b=0.00106:0.0009:0.00131:0.00001
labels: V(x)/V_R; \text{平坦分布}
caption: 无损线路的电压分布（相对于受端电压）随从负荷处向回量起的距离$x$（km）的变化，负荷为自然功率的$p$倍的电阻负荷；$b = \beta$，单位rad/km（$50\,\mathrm{Hz}$架空线路为$0.00106$，$60\,\mathrm{Hz}$时约为$0.00126$）。当$p = 1$时分布是平坦的。当$p = 0$时，在你的线路长度处读出所需的送端电压：一条$600\,\mathrm{km}$的空载线路，受端电压比送端高$25\,\%$。当$p$大于$1$时，送端电压必须随长度急剧升高。
:::

### 功率传输及其极限

::: theorem 无损线路的功率传输 {#thm-power-transfer}
对于长度为$\ell$、端电压为$V_S\angle\delta$与$V_R\angle0$（线电压）的无损线路，传输的有功功率为
$$
P = \frac{V_SV_R}{Z_c\sin\beta\ell}\sin\delta = \frac{V_SV_R}{X'}\sin\delta,
$$ {#eq-power-transfer}
其中$X' = Z_c\sin\beta\ell$是等效π形电路的电抗。**静态稳定极限**为$\delta = 90^\circ$时的$P_{\max} = V_SV_R/X'$；在额定电压下它等于$\mathrm{SIL}/\sin\beta\ell$。
:::

::: proof
由[[#eq-lossless]]在$x = \ell$处，$\mathbf V_S = \cos\beta\ell\,\mathbf V_R + jZ_c\sin\beta\ell\,\mathbf I_R$，所以$\mathbf I_R = (\mathbf V_S - \cos\beta\ell\,\mathbf V_R)/(jX')$。每相受端复功率为$\mathbf V_R\mathbf I_R^*$；取$\mathbf V_R$为实数，$\mathbf V_S = V_S\angle\delta$，则$\mathbf I_R^* = (V_S\angle-\delta - V_R\cos\beta\ell)/(-jX')$，且
$$
\mathbf V_R\mathbf I_R^* = \frac{jV_R}{X'}\bigl(V_S\cos\delta - jV_S\sin\delta - V_R\cos\beta\ell\bigr),
$$
其实部为$V_RV_S\sin\delta/X'$。用线电压表示三相量时，因子$3$与两个因子$1/\sqrt3$相互抵消。线路无损，所以这也是送端功率。当$V_S = V_R = V_{\text{rated}}$时，$P_{\max} = V^2/(Z_c\sin\beta\ell) = \mathrm{SIL}/\sin\beta\ell$。
:::

这与[[electric-machines/synchronous-machines]]中同步电机的$\sin\delta$规律相同，它将作为稳定性分析的核心在[[power-systems/power-system-stability]]中再次出现。对于$300\,\mathrm{km}$、$50\,\mathrm{Hz}$的线路，$\beta\ell = 18.2^\circ$，$P_{\max}$是自然功率的$3.2$倍；实际中要使$\delta$远低于$90^\circ$（长线路两端之间通常为$30$至$45^\circ$），为扰动留出裕度，而且送端与受端系统还会附加它们自身的电抗。短线路受导线发热限制，中等长度线路受电压降限制，长线路受稳定性限制，分界大致在$80$与$300\,\mathrm{km}$。

::: widget plot
f: 1/sin(b*x); 1/(b*x)
x: 50, 1200
y: 0, 8
sliders: b=0.00106:0.0009:0.00131:0.00001
hlines: 1
labels: P_{\max}/\mathrm{SIL}\ \text{（分布参数线路）}; P_{\max}/\mathrm{SIL}\ \text{（仅串联电抗）}
caption: 额定电压下无损线路的静态传输极限（以其自然功率的倍数表示）随长度（km）的变化。第一条曲线是精确的$1/\sin\beta\ell$，第二条是忽略电容得到的短线路估计$1/(\beta\ell)$。对约$300\,\mathrm{km}$以下的线路，两者相差在几个百分点以内，极限是自然功率的数倍；在$1500\,\mathrm{km}$附近（$50\,\mathrm{Hz}$下的四分之一波长），精确极限降到自然功率本身，这是很长的交流线路需要补偿或被高压直流输电取代的原因之一。
:::

### 有损线路的受端功率

无损公式是一种近似。对一般线路，ABCD参数给出精确的受端功率，其结果有一个几何解释，供调度运行人员与规划人员使用。

::: theorem 线路的受端功率 {#thm-receiving-power}
设$A = \abs A\angle\alpha$，$B = \abs B\angle\beta_B$，端电压为$V_S\angle\delta$与$V_R\angle0$（线电压）。受端三相复功率为
$$
\mathbf S_R = P_R + jQ_R = \frac{V_SV_R}{\abs B}\angle(\beta_B - \delta) - \frac{\abs AV_R^2}{\abs B}\angle(\beta_B - \alpha).
$$ {#eq-receiving-power}
在$V_S$与$V_R$固定时，随着$\delta$变化，$\mathbf S_R$在$PQ$平面上描出一个圆（**受端功率圆**），圆心为$-(\abs AV_R^2/\abs B)\angle(\beta_B - \alpha)$，半径为$V_SV_R/\abs B$。当$\delta = \beta_B$时有功功率最大。
:::

::: proof
由[[#eq-abcd]]，$\mathbf I_R = (\mathbf V_S - A\mathbf V_R)/B$。每相$\mathbf S_R/3 = \mathbf V_R\mathbf I_R^*$，取$\mathbf V_R$为实数，
$$
\mathbf V_R\mathbf I_R^* = V_R\,\frac{V_S\angle-\delta - \abs AV_R\angle-\alpha}{\abs B\angle-\beta_B} = \frac{V_SV_R}{\abs B}\angle(\beta_B - \delta) - \frac{\abs AV_R^2}{\abs B}\angle(\beta_B - \alpha),
$$
这里使用的是相电压。乘以$3$并改写为线电压（$3V_{\text{ph}}^2 = V_{LL}^2$）即得[[#eq-receiving-power]]。第一项幅值固定、角度随$\delta$变化，第二项固定：这是一个圆。其实部$\frac{V_SV_R}{\abs B}\cos(\beta_B - \delta) - \frac{\abs AV_R^2}{\abs B}\cos(\beta_B - \alpha)$在$\delta = \beta_B$时最大。对无损线路，$\alpha = 0$，$\beta_B = 90^\circ$，$\abs B = X'$，回到[[#eq-power-transfer]]。
:::

对于[[#ex-long]]中的$300\,\mathrm{km}$线路，$\beta_B = 84.2^\circ$，所以电阻使最大功率对应的角度略低于$90^\circ$，并使最大受端功率比无损值减小$\abs AV_R^2\cos(\beta_B - \alpha)/\abs B$这一项，约为$0.95\times400^2\times0.106/80.7 = 200\,\mathrm{MW}$（相对于$2000\,\mathrm{MW}$）。功率圆图还直接表明，要在给定负荷下把$V_R$维持在给定值，受端必须提供多少无功功率：所需$V_R$对应的圆与负荷线$Q_R = P_R\tan\theta$的交点给出运行点，到圆的竖直距离给出所需的补偿量。

::: quiz
为什么实际线路输送最大功率时的角度$\delta$不等于$90^\circ$？
- [ ] 仅仅由于并联电容
- [x] 由于串联电阻使$B$的角度小于$90^\circ$
- [ ] 由于$A$总是恰好等于$1$
- [ ] 并非如此，它总是$90^\circ$
::: solution
由[[#thm-receiving-power]]，最大值出现在$\delta = \beta_B$，即$B = Z_c\sinh\gamma\ell$的角度。对无损线路，$B$是纯电抗，$\beta_B = 90^\circ$；电阻使它倾斜，例如对$300\,\mathrm{km}$线路为$84^\circ$。在没有损耗的情况下，电容本身不会改变$B$为纯虚数这一点。
:::
:::

::: quiz
一条空载的$50\,\mathrm{Hz}$架空线路由$400\,\mathrm{kV}$母线充电。长度为多少时，其开路端电压开始超过$420\,\mathrm{kV}$（取$\beta = 1.06\times10^{-3}\,\mathrm{rad/km}$）？
- [ ] 约$50\,\mathrm{km}$
- [x] 约$290\,\mathrm{km}$
- [ ] 约$1500\,\mathrm{km}$
- [ ] 永远不会：空载线路不吸取电流，没有电压降
::: solution
由[[#thm-profile]]，$V_R = V_S/\cos\beta\ell$，所以需要$\cos\beta\ell = 400/420 = 0.952$，$\beta\ell = 0.3098\,\mathrm{rad}$，$\ell = 292\,\mathrm{km}$。空载线路确实吸取电流，即它自身的充电电流，而这一电流流过线路电感，使电压向开路端升高。
:::
:::

## 无功补偿

线路很少恰好在自然功率下运行。低于自然功率时，线路产生多余的无功功率并引起过电压；高于自然功率时，线路吸收无功功率，需要电压支持；而长线路受$X'$的限制。有三类补偿可以解决这些问题。

- 装在线路两端（或沿线）的**并联电抗器**在轻载时吸收多余的充电功率，限制费兰梯电压升高。对长于约$200\,\mathrm{km}$的超高压线路以及电缆，它们是必不可少的。
- **并联电容器**与静止无功补偿器（SVC、STATCOM）在重载时提供无功功率，维持电压。
- **串联电容器**抵消一部分串联电抗，提高$P_{\max} = V_SV_R/X'$，并减小输送给定功率所需的角度。串联补偿度$k$把$X'$换成$(1 - k)X'$；实际采用$25$至$70\,\%$。（串联补偿可能与汽轮发电机轴系激发次同步谐振，必须加以校核。）

::: example 为300 km线路选择并联电抗器 {#ex-reactor}
对于[[#ex-long]]中的$300\,\mathrm{km}$、$400\,\mathrm{kV}$线路，按无损线路处理，求：(a) 线路在$400\,\mathrm{kV}$下充电时的开路端电压；(b) 使空载受端电压等于送端电压的受端并联电抗器的电抗与额定容量；(c) 加装$40\,\%$串联补偿后功率传输极限的提高。
::: solution
无损：$Z_c = \sqrt{0.272/4.10\times10^{-6}} = 257.6\,\Omega$，$\beta = \sqrt{0.272\times4.10\times10^{-6}} = 1.0560\times10^{-3}\,\mathrm{rad/km}$，$\beta\ell = 0.3168\,\mathrm{rad} = 18.15^\circ$。

(a) $V_R = 400/\cos18.15^\circ = 420.9\,\mathrm{kV}$（$+5.2\,\%$）。

(b) 受端接每相电抗为$X_L$的电抗器时，受端电流为$\mathbf I_R = \mathbf V_R/(jX_L)$，由[[#eq-lossless]]得
$$
\mathbf V_S = \cos\beta\ell\,\mathbf V_R + jZ_c\sin\beta\ell\,\frac{\mathbf V_R}{jX_L} = \Bigl(\cos\beta\ell + \frac{Z_c\sin\beta\ell}{X_L}\Bigr)\mathbf V_R.
$$
要使$V_R = V_S$，需要$X_L = Z_c\sin\beta\ell/(1 - \cos\beta\ell) = 257.6\times0.3115/0.0498 = 1612\,\Omega$。在$400\,\mathrm{kV}$下其额定容量为$Q = V^2/X_L = (400\times10^3)^2/1612 = 99\,\mathrm{Mvar}$，约为线路总充电功率$V^2\omega c\ell = 197\,\mathrm{Mvar}$的$40\,\%$（实际中电抗器分设在两端，并在重载时切除）。

(c) 未补偿时，$X' = Z_c\sin\beta\ell = 80.2\,\Omega$，$P_{\max} = 400^2/80.2 = 1994\,\mathrm{MW}$。加装$40\,\%$补偿后，$X = 48.1\,\Omega$，$P_{\max} = 3323\,\mathrm{MW}$，提高到$1/(1 - 0.4) = 1.67$倍；等价地说，给定的功率可以在小得多的角度下输送。
:::
:::

::: application 高压直流输电作为替代方案
超过某个盈亏平衡距离之后——架空线路约为$600$至$800\,\mathrm{km}$，电缆为$50$至$100\,\mathrm{km}$（电缆的充电电流是致命的）——高压直流输电比交流输电更便宜。直流线路没有电抗，没有充电电流，没有$\sin\delta$型的稳定极限，只需两根导线而不是三根，但两端都需要换流站（[[power-electronics]]）。海底联络线、异步电网之间的连接，以及从偏远水电或风电基地跨越数千千米的大容量输电，如今通常都采用高压直流。
:::

::: history
19世纪80年代，奥利弗·亥维赛（Oliver Heaviside）把电报方程写成了现代形式；长线路的双曲函数解则在20世纪初针对电力线路发展起来。阿瑟·肯内利（Arthur E. Kennelly）关于双曲函数在电气工程中应用的著作（1912年起）附有修正系数的图表，使长线路的精确计算成为常规。轻载线路上的电压升高是塞巴斯蒂安·齐亚尼·德费兰梯（Sebastian Ziani de Ferranti）约在1890年在其德特福德电站通往伦敦的$10\,\mathrm{kV}$电缆干线上观察到的，至今仍以他的名字命名。输电线路上的串联电容补偿于1928年首次应用于纽约州的一个$33\,\mathrm{kV}$电网，随后出现了大型超高压串联电容器装置，尤其是20世纪50年代瑞典在从北部水电站引出的长线路上的应用。
:::

## 后续内容

等效π形电路是[[power-systems/power-flow]]中使用的线路模型，在那里每条线路把它的串联导纳$1/Z'$与并联导纳$Y'/2$计入节点导纳矩阵。$\sin\delta$传输规律限制了电力能够输送多远，它也是[[power-systems/power-system-stability]]的出发点。无功补偿、分接头与发电机励磁共同构成[[power-systems/power-flow]]与[[power-systems/protection-smart-grid]]中讨论的电压控制系统。

::: summary
- 线路是互易二端口网络，$\mathbf V_S = A\mathbf V_R + B\mathbf I_R$，$\mathbf I_S = C\mathbf V_R + D\mathbf I_R$，且$AD - BC = 1$；电压调整率使用$V_{R,\text{nl}} = V_S/\abs A$。
- 短线路（$\lesssim80\,\mathrm{km}$）：$A = 1$，$B = Z$，$C = 0$。中等长度线路：标称π形，$A = 1 + YZ/2$，$C = Y(1 + YZ/4)$。
- 长线路：$A = \cosh\gamma\ell$，$B = Z_c\sinh\gamma\ell$，$C = \sinh(\gamma\ell)/Z_c$，其中$\gamma = \sqrt{zy}$，$Z_c = \sqrt{z/y}$；等效π形电路有$Z' = Z\sinh(\gamma\ell)/\gamma\ell$与$Y'/2 = (Y/2)\tanh(\gamma\ell/2)/(\gamma\ell/2)$。
- 无损线路：$\beta = \omega\sqrt{lc}$，$Z_c = \sqrt{l/c}$为实数，自然功率$= V^2/Z_c$；在自然功率下电压分布平坦，低于自然功率时电压向负荷方向升高（费兰梯效应：空载时$V_R = V_S/\cos\beta\ell$）。
- 功率传输$P = V_SV_R\sin\delta/(Z_c\sin\beta\ell)$，受$\delta = 90^\circ$限制；长线路受稳定性限制。
- 并联电抗器限制轻载过电压，并联电容器与静止无功补偿器支撑重载电压，串联电容器提高传输极限。
:::

## 习题

::: exercise 自然功率 {level=1 check="230e3^2/380"}
一条$230\,\mathrm{kV}$线路的波阻抗为$380\,\Omega$。求其自然功率（以瓦计）。
::: solution
$\mathrm{SIL} = 230\,000^2/380 = 139.2\,\mathrm{MW}$。
:::
:::

::: exercise 波长 {level=1 check="1/(60*sqrt(1.0e-3*11.2e-9))"}
一条$60\,\mathrm{Hz}$线路的$l = 1.0\,\mathrm{mH/km}$，$c = 11.2\,\mathrm{nF/km}$。求其波长（km）。
::: solution
相速度为$1/\sqrt{lc} = 1/\sqrt{1.0\times10^{-3}\times11.2\times10^{-9}} = 2.988\times10^5\,\mathrm{km/s}$，所以$\lambda = v/f = 4980\,\mathrm{km}$。
:::
:::

::: exercise 短线路的送端电压 {level=1 check="sqrt((1+0.8*0.02+0.6*0.1)^2+(0.8*0.1-0.6*0.02)^2)"}
一条短线路$Z = 0.02 + j0.10\,\mathrm{pu}$，在$V_R = 1\,\mathrm{pu}$下输送功率因数$0.8$（滞后）的$1\,\mathrm{pu}$电流。求$V_S$的标幺值。
::: solution
$\mathbf I = 0.8 - j0.6$；$Z\mathbf I = (0.02 + j0.10)(0.8 - j0.6) = 0.076 + j0.068$；$\mathbf V_S = 1.076 + j0.068$，$V_S = 1.078\,\mathrm{pu}$。
:::
:::

::: exercise 标称π形电路的ABCD参数 {level=2 check="sqrt((1 - 2*pi*50*11e-9*200*80/2)^2 + (2*pi*50*11e-9*200*16/2)^2)"}
对于一条$200\,\mathrm{km}$、$50\,\mathrm{Hz}$线路，$z = 0.08 + j0.40\,\Omega/\mathrm{km}$，$c = 11\,\mathrm{nF/km}$，求标称π形电路的$\abs A$，以及$V_S = 1\,\mathrm{pu}$时的空载受端电压。
::: solution
$Y = j2\pi50\times11\times10^{-9}\times200 = j6.912\times10^{-4}\,\mathrm S$，$Z = 16 + j80\,\Omega$。$YZ/2 = j3.456\times10^{-4}(16 + j80) = -0.02765 + j0.00553$，所以$A = 0.97235 + j0.00553$，$\abs A = 0.9724$。空载：$V_R = 1/0.9724 = 1.028\,\mathrm{pu}$。
:::
:::

::: exercise 60 Hz线路的费兰梯电压升高 {level=2 check="1/cos(2*pi*60/(2.98e5)*400)"}
一条空载的$400\,\mathrm{km}$、$60\,\mathrm{Hz}$无损线路的传播速度为$2.98\times10^5\,\mathrm{km/s}$。其受端电压是送端电压的多少倍？
::: solution
$\beta = \omega/v = 2\pi\times60/2.98\times10^5 = 1.265\times10^{-3}\,\mathrm{rad/km}$，$\beta\ell = 0.506\,\mathrm{rad} = 29.0^\circ$，所以$V_R/V_S = 1/\cos29.0^\circ = 1.143$。
:::
:::

::: exercise 最大功率与功角 {level=2 check="asin(800*sin(0.3168)*257.6/400^2)*180/pi"}
[[#ex-reactor]]中的线路在两端电压均为$400\,\mathrm{kV}$时传输$800\,\mathrm{MW}$。求两端电压之间的角度$\delta$（度）。
::: solution
$\sin\delta = PX'/V^2 = 800\times10^6\times80.22/(400\times10^3)^2 = 0.401$，所以$\delta = 23.6^\circ$。
:::
:::

::: exercise 修正系数 {level=2}
证明对无损线路有$Z' = jX\,\frac{\sin\beta\ell}{\beta\ell}$与$Y'/2 = j\frac{B}{2}\,\frac{\tan(\beta\ell/2)}{\beta\ell/2}$，其中$X = \omega l\ell$，$B = \omega c\ell$。求$\beta\ell = 18.15^\circ$时这两个系数的值。
::: solution
由$\gamma = j\beta$，$\sinh(j\beta\ell) = j\sin\beta\ell$，$\tanh(j\beta\ell/2) = j\tan(\beta\ell/2)$，所以由[[#eq-equivalent-pi]]，$Z' = Z\,j\sin\beta\ell/(j\beta\ell) = jX\sin(\beta\ell)/\beta\ell$，$Y'/2 = (Y/2)\tan(\beta\ell/2)/(\beta\ell/2)$，其中$Y = jB$。在$\beta\ell = 0.3168$处：$\sin(0.3168)/0.3168 = 0.9834$，$\tan(0.1584)/0.1584 = 1.0084$，与[[#ex-long]]中的比较一致。
:::
:::

::: exercise 吸收与产生的无功功率 {level=3}
证明：当无损线路末端接$Z_c$时，在每一点上其串联电感单位长度吸收的无功功率$\omega lI^2$都等于其电容产生的无功功率$\omega cV^2$；并由此推出此时送端功率因数为1。
::: hint
证明当$\mathbf V_R = Z_c\mathbf I_R$时，对每个$x$都有$\mathbf V(x)/\mathbf I(x) = Z_c$。
:::
::: solution
当$\mathbf V_R = Z_c\mathbf I_R$时，由[[#eq-lossless]]得$\mathbf V(x) = (\cos\beta x + j\sin\beta x)\mathbf V_R = e^{j\beta x}\mathbf V_R$，$\mathbf I(x) = (j\sin\beta x + \cos\beta x)\mathbf I_R = e^{j\beta x}\mathbf I_R$，所以处处$\mathbf V(x)/\mathbf I(x) = Z_c$：只存在前行波。因此$V^2 = Z_c^2I^2 = (l/c)I^2$，即在每一点$\omega cV^2 = \omega lI^2$：单位长度的净无功功率为零。积分可知，整条线路不消耗无功功率；又由于负荷是电阻性的，$\mathbf V_S$与$\mathbf I_S$同相（都乘以$e^{j\beta\ell}$）：送端功率因数为1，沿线相移为$\beta\ell$。
:::
:::

::: exercise 设计串联补偿 {level=3 check="1 - 400e3^2*sin(30*pi/180)/(1500e6*80.2)"}
[[#ex-reactor]]中的$400\,\mathrm{kV}$线路（$X' = 80.2\,\Omega$）必须在两端电压均为$400\,\mathrm{kV}$、两端电压之间的角度不超过$30^\circ$的条件下传输$1500\,\mathrm{MW}$。求最小串联补偿度$k$（以小数表示），并评述它对费兰梯电压升高的影响。
::: hint
所需电抗为$X = V^2\sin\delta/P$。
:::
::: solution
$X_{\text{req}} = (400\times10^3)^2\sin30^\circ/(1500\times10^6) = 53.3\,\Omega$，所以$1 - k\ge53.3/80.2$，$k\ge0.335$：至少需要$34\,\%$的串联补偿（为留裕度，可能选择$40\,\%$）。串联电容器流过的是线路电流，所以在空载时作用很小：轻载过电压仍由并联充电决定，必须由[[#ex-reactor]]中的并联电抗器来处理。（装在线路中点的串联电容器确实会略微改变电压分布，但并不能免除并联补偿的需要。）
:::
:::
