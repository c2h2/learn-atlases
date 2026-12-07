每个无线系统都始于天线、也终于天线：天线是把传输线上的导行波变成在空间中辐射的波、再把它变回来的结构。广播塔可能是一根一百米高的钢桅杆，手机的天线是绕着机壳弯折、几厘米长的铜图形，射电望远镜是一个直径一百米的碟形天线，汽车雷达则是电路板上一组以电子方式扫描的微小贴片。它们看起来毫无相似之处，但遵循同样的物理：时变电流会辐射，而电流分布的形状决定了辐射的方向、强度和极化。

本章从麦克斯韦方程组出发发展这一物理。我们通过矢量磁位求出给定电流分布的场，确定远场，然后完整地求解最简单的辐射体——**赫兹偶极子**。它的场引出了规定一切天线所用的参数——方向图、方向性系数、增益、辐射电阻、效率和有效口径——以及发射与接收之间的互易性。**半波偶极子**和**单极子**是最常用的线天线；由相同单元构成的**阵列**则显示了如何通过各单元电流的相对相位来塑造和扫描方向图。平面波、坡印廷矢量和极化即[[electromagnetics/plane-waves]]中的概念；相量约定为$e^{j\omega t}$，$k = 2\pi/\lambda$和$\eta\approx120\pi\,\Omega$指自由空间中的值。

## 电流的辐射 {#sec-radiation}

对时谐源，取$\mathbf B = \nabla\times\mathbf A$并采用洛伦茨规范，麦克斯韦方程组化为非齐次亥姆霍兹方程$\nabla^2\mathbf A + k^2\mathbf A = -\mu\mathbf J$（[[electromagnetics/maxwells-equations]]）。它的解是从每个电流元发出的外行球面波的叠加。

::: theorem 滞后矢量位 {#thm-vector-potential}
局限于有限体积$V'$内的电流密度$\mathbf J(\mathbf r')$产生矢量位

$$
\mathbf A(\mathbf r) = \frac{\mu}{4\pi}\int_{V'}\mathbf J(\mathbf r')\frac{e^{-jkR}}{R}\,\mathrm dV', \qquad R = \abs{\mathbf r - \mathbf r'} ,
$$ {#eq-vector-potential}

场由$\mathbf H = \nabla\times\mathbf A/\mu$以及（在源外）$\mathbf E = \nabla\times\mathbf H/(j\omega\epsilon)$得出。
:::

::: proof
函数$G(R) = e^{-jkR}/(4\pi R)$满足$\nabla^2G + k^2G = -\delta(\mathbf r - \mathbf r')$：在$R = 0$以外它是外行球面波，在$R = 0$附近它表现为$1/(4\pi R)$，即点电荷的电位，其拉普拉斯算子为$-\delta$（[[electromagnetics/electrostatics]]）。$\mathbf A$的每个直角坐标分量都满足源为$-\mu J_i$的标量亥姆霍兹方程，所以由叠加得[[#eq-vector-potential]]。因子$e^{-jkR}$是写成相位形式的时延$R/c$：$\mathbf r$处的位由**滞后时刻**的电流决定。选择$e^{-jkR}$而不是$e^{+jkR}$，就选出了离开源传播的波。
:::

### 远场

在与天线尺寸$D$相比很大的距离$r$处，到每个源点的距离$R$都近似为$r$，被积函数得以简化。写出$\mathbf r = r\hat{\mathbf r}$；于是在相位中$R\approx r - \hat{\mathbf r}\cdot\mathbf r'$，在幅度中$R\approx r$。

::: definition 远场与辐射强度 {#def-far-field}
在**远场**（夫琅禾费区）中，

$$
\mathbf A\approx\frac{\mu e^{-jkr}}{4\pi r}\int_{V'}\mathbf J(\mathbf r')e^{jk\hat{\mathbf r}\cdot\mathbf r'}\,\mathrm dV' ,
$$ {#eq-far-field}

场为$\mathbf E\approx-j\omega\mathbf A_\perp$（$\mathbf A$垂直于$\hat{\mathbf r}$的分量）和$\mathbf H = \hat{\mathbf r}\times\mathbf E/\eta$：局部地看是一个向外传播的平面波，$\abs{\mathbf E}\propto1/r$。**辐射强度**是单位立体角内辐射的功率，

$$
U(\theta, \phi) = r^2\,\frac{\abs{\mathbf E}^2}{2\eta}\quad(\mathrm{W/sr}) ,
$$

在远场中它与$r$无关。当$r > 2D^2/\lambda$（且$r\gg D$，$r\gg\lambda$）时，远场近似是良好的。
:::

判据$2D^2/\lambda$来自要求尺寸为$D$的源被忽略的二次相位项$k(r'^2 - (\hat{\mathbf r}\cdot\mathbf r')^2)/(2r)$小于$\pi/8$。对$10\,\mathrm{GHz}$下的$3\,\mathrm m$碟形天线，它是$600\,\mathrm m$，这就是大型天线要在很长的室外测试场上测量、或者用近场扫描仪加数学变换测量的原因。

## 赫兹偶极子 {#sec-hertzian}

最简单的辐射体是位于原点、沿$z$方向、电流均匀为$I$、长度$\ell\ll\lambda$的短元。在物理上，它可以是一段两端带有电容板（“顶部加载”）以保持电流均匀的短导线。

::: theorem 赫兹偶极子的场 {#thm-hertzian}
位于原点的电流元$I\ell\,\hat{\mathbf z}$在球坐标中产生

$$
\begin{aligned}
H_\phi &= \frac{jkI\ell\sin\theta}{4\pi r}\Bigl(1 + \frac{1}{jkr}\Bigr)e^{-jkr}, \\
E_\theta &= \frac{j\eta kI\ell\sin\theta}{4\pi r}\Bigl(1 + \frac{1}{jkr} - \frac{1}{(kr)^2}\Bigr)e^{-jkr}, \qquad
E_r = \frac{\eta I\ell\cos\theta}{2\pi r^2}\Bigl(1 + \frac{1}{jkr}\Bigr)e^{-jkr} .
\end{aligned}
$$ {#eq-hertzian}

在远场（$kr\gg1$）中，$E_\theta = \eta H_\phi = j\eta kI\ell\sin\theta\,e^{-jkr}/(4\pi r)$。总辐射功率和**辐射电阻**$R_{\text{rad}} = 2P_{\text{rad}}/\abs I^2$为

$$
P_{\text{rad}} = \frac{\eta}{12\pi}\abs{kI\ell}^2, \qquad R_{\text{rad}} = \frac{2\pi\eta}{3}\Bigl(\frac\ell\lambda\Bigr)^2 = 80\pi^2\Bigl(\frac\ell\lambda\Bigr)^2\,\Omega .
$$ {#eq-rrad-hertzian}
:::

::: proof
由[[#eq-vector-potential]]，取原点处$\mathbf J\,\mathrm dV' = I\ell\,\hat{\mathbf z}$，得$\mathbf A = \hat{\mathbf z}\,\mu I\ell e^{-jkr}/(4\pi r)$；其球坐标分量为$A_r = A_z\cos\theta$，$A_\theta = -A_z\sin\theta$。球坐标中的旋度只有$\phi$分量，$H_\phi = \frac{1}{\mu r}\bigl[\frac{\partial}{\partial r}(rA_\theta) - \frac{\partial A_r}{\partial\theta}\bigr]$，计算即得所述的$H_\phi$。然后由$\mathbf E = \nabla\times\mathbf H/(j\omega\epsilon)$得$E_r$和$E_\theta$（利用$k/(\omega\epsilon) = \eta$）。对于功率，在球面上对远场坡印廷矢量积分：

$$
P_{\text{rad}} = \int_0^{2\pi}\!\!\int_0^\pi\frac{\abs{E_\theta}^2}{2\eta}r^2\sin\theta\,\mathrm d\theta\,\mathrm d\phi = \frac{\eta\abs{kI\ell}^2}{32\pi^2}\cdot2\pi\int_0^\pi\sin^3\theta\,\mathrm d\theta = \frac{\eta\abs{kI\ell}^2}{32\pi^2}\cdot2\pi\cdot\frac43 ,
$$

这就是[[#eq-rrad-hertzian]]。由$k = 2\pi/\lambda$和$\eta = 120\pi$，$R_{\text{rad}} = 2P/\abs I^2 = 80\pi^2(\ell/\lambda)^2$。
:::

在偶极子附近，$1/r^2$和$1/r^3$项占主导：它们是振荡电偶极子（$E$场）和电流元（毕奥-萨伐尔$H$场）的准静态场，储存着来回流动的能量，并且平均而言彼此正交（相位差$90^\circ$）。只有$1/r$项把功率输送到无穷远。两者的分界在$kr = 1$处，即$r = \lambda/2\pi$，这是**感应近场**的边界。

::: example 短天线是低效的天线 {#ex-short}
一根$10\,\mathrm{cm}$的顶部加载导线在$30\,\mathrm{MHz}$（$\lambda = 10\,\mathrm m$）下用作天线。它的导体损耗和匹配网络损耗合计相当于串联$1\,\Omega$。求它的辐射电阻、辐射效率，以及辐射$1\,\mathrm W$所需的电流。
::: solution
$\ell/\lambda = 0.01$，所以$R_{\text{rad}} = 80\pi^2\times10^{-4} = 0.079\,\Omega$。效率为$R_{\text{rad}}/(R_{\text{rad}} + R_{\text{loss}}) = 0.079/1.079 = 7.3\,\%$：输入功率的十分之九以上都用来加热导线。要辐射$1\,\mathrm W$，电流峰值必须为$\sqrt{2/0.079} = 5.0\,\mathrm A$，输入功率为$1/0.073 = 13.7\,\mathrm W$。天线的电抗（短导线是一个小电容）有几百欧姆，所以匹配它需要一个大电感，而电感自身的损耗使情况更糟。这就是电小天线低效且窄带的原因——朱兰成（Chu）对能装进半径为$a$的球内的天线的$Q$给出的界限$Q\gtrsim1/(ka)^3$把这一限制精确化了。
:::
:::

## 天线参数 {#sec-parameters}

::: definition 方向性系数、增益与效率 {#def-directivity}
天线在方向$(\theta, \phi)$上的**方向性系数**是其辐射强度与总功率相同的各向同性辐射体的辐射强度之比：

$$
D(\theta, \phi) = \frac{U(\theta, \phi)}{P_{\text{rad}}/(4\pi)} = \frac{4\pi\,U(\theta, \phi)}{\oint U\,\mathrm d\Omega} .
$$ {#eq-directivity}

不加限定地说“方向性系数”，指的是它的最大值$D_0$。**增益**为$G = e_rD$，其中**辐射效率**$e_r = P_{\text{rad}}/P_{\text{in}} = R_{\text{rad}}/(R_{\text{rad}} + R_{\text{loss}})$。增益和方向性系数通常以相对于各向同性辐射体的分贝数dBi给出。
:::

对赫兹偶极子，$U\propto\sin^2\theta$，而$\oint\sin^2\theta\,\mathrm d\Omega = 8\pi/3$，所以$D(\theta) = 1.5\sin^2\theta$，$D_0 = 1.5$（$1.76\,\mathrm{dBi}$）。**方向图**是$U$（功率方向图）或$\abs{\mathbf E}$（场方向图）随角度的变化，并对其最大值归一化。**半功率波束宽度**是功率方向图下降到$\tfrac12$的两个方向之间的夹角；对赫兹偶极子它是$90^\circ$（从$45^\circ$到$135^\circ$，在那里$\sin^2\theta = \tfrac12$）。对于在两个互相垂直平面内半功率波束宽度为$\Theta_1$、$\Theta_2$（弧度）的单个窄波束，$D_0\approx4\pi/(\Theta_1\Theta_2)$，或者用克劳斯的经验常数$D_0\approx41\,000/(\Theta_1^\circ\Theta_2^\circ)$。

::: warning dBi、dBd与EIRP
以**dBd**给出的增益是相对于半波偶极子的，而半波偶极子本身为$2.15\,\mathrm{dBi}$：$G_{\mathrm{dBi}} = G_{\mathrm{dBd}} + 2.15$。在链路预算中混用两者是一种常见的$2\,\mathrm{dB}$错误。监管机构限制的是**等效全向辐射功率**$\mathrm{EIRP} = P_tG_t$（以dBm计为$P_t + G_t$，$G_t$以dBi计），有时是以偶极子为参考的ERP，它比EIRP小$2.15\,\mathrm{dB}$。
:::

### 接收天线与有效口径

用于接收的天线向匹配负载输送的功率正比于入射功率密度$S$（W/m²）。比例常数具有面积的量纲。

::: theorem 有效口径 {#thm-aperture}
无损耗天线从方向性系数为$D$的方向接收极化匹配的波、并输送给共轭匹配负载时，其**有效口径**$A_e = P_{\text{rec}}/S$为

$$
A_e = \frac{\lambda^2}{4\pi}D .
$$ {#eq-aperture}

有损耗时，$A_e = \lambda^2G/(4\pi)$。对物理面积为$A_p$的口径天线（喇叭、碟形天线），$A_e = e_{ap}A_p$，口径效率$e_{ap}$的典型值为$0.5$–$0.8$。
:::

::: proof
对赫兹偶极子，可以直接计算。电场$E$平行于偶极子的波感应出开路电压$V_{oc} = E\ell$（侧向入射）。共轭匹配负载接收$\abs{V_{oc}}^2/(8R_{\text{rad}})$，所以

$$
P_{\text{rec}} = \frac{E^2\ell^2}{8\cdot80\pi^2(\ell/\lambda)^2} = \frac{E^2\lambda^2}{640\pi^2}, \qquad S = \frac{E^2}{2\eta} = \frac{E^2}{240\pi}, \qquad A_e = \frac{P_{\text{rec}}}{S} = \frac{3\lambda^2}{8\pi} = \frac{\lambda^2}{4\pi}\times1.5 ,
$$

这就是$D = 1.5$时的[[#eq-aperture]]。对一般的天线，互易定理表明比值$A_e/D$对每副天线都相同；一个热力学论证——处于温度为$T$的空腔中的天线必须与温度为$T$的匹配电阻交换相等的噪声功率——给出同样的结论。因此普遍地有$A_e/D = \lambda^2/(4\pi)$。
:::

互易性在这个公式之外还有实际意义：天线的方向图、增益和阻抗在发射和接收时都相同，所以天线可以以任何方便的方式进行测量。

::: example 卫星电视碟形天线的增益 {#ex-dish}
一副$1.2\,\mathrm m$的碟形天线在$12\,\mathrm{GHz}$下接收，口径效率为$60\,\%$。求它的增益、有效口径和近似波束宽度。
::: solution
$\lambda = c/f = 25.0\,\mathrm{mm}$。物理面积为$\pi(0.6)^2 = 1.131\,\mathrm m^2$，所以$A_e = 0.6\times1.131 = 0.679\,\mathrm m^2$，且

$$
G = \frac{4\pi A_e}{\lambda^2} = 0.6\Bigl(\frac{\pi D}{\lambda}\Bigr)^2 = 0.6\times\Bigl(\frac{\pi\times1.2}{0.025}\Bigr)^2 = 13\,660 = 41.4\,\mathrm{dBi} .
$$

均匀照射的圆形口径的半功率波束宽度约为$58.4^\circ\lambda/D$；对实际馈源的锥削照射，它更接近$70^\circ\lambda/D = 1.46^\circ$。碟形天线必须以零点几度的精度对准卫星，地球静止轨道上相距$2^\circ$的两颗卫星可以被分开。
:::
:::

## 偶极子与单极子 {#sec-dipoles}

长度$L$与$\lambda$可比的中心馈电导线上的电流非常接近于一个驻波，在开路端为零，就像一条张开的开路传输线上的电流：

$$
I(z') = I_0\sin\bigl[k(L/2 - \abs{z'})\bigr], \qquad \abs{z'}\le L/2 .
$$

::: theorem 中心馈电偶极子的远场 {#thm-dipole}
沿$z$方向、长度为$L$、具有上述正弦电流分布的偶极子的远场为

$$
E_\theta = \frac{j\eta I_0e^{-jkr}}{2\pi r}\,\frac{\cos\bigl(\tfrac{kL}{2}\cos\theta\bigr) - \cos\bigl(\tfrac{kL}{2}\bigr)}{\sin\theta} .
$$ {#eq-dipole-field}

对**半波偶极子**（$L = \lambda/2$），$E_\theta = \frac{j\eta I_0e^{-jkr}}{2\pi r}\frac{\cos(\frac\pi2\cos\theta)}{\sin\theta}$；其辐射电阻为$R_{\text{rad}} = 73.1\,\Omega$，方向性系数为$D_0 = 1.64$（$2.15\,\mathrm{dBi}$），半功率波束宽度为$78^\circ$。
:::

::: proof
把偶极子看作位于高度$z'$处的一串赫兹电流元$I(z')\,\mathrm dz'$。在远场中，每个电流元贡献$\mathrm dE_\theta = \frac{j\eta k\sin\theta}{4\pi r}e^{-jkr}e^{jkz'\cos\theta}I(z')\,\mathrm dz'$，相位因子来自[[#eq-far-field]]，其中$\hat{\mathbf r}\cdot\mathbf r' = z'\cos\theta$。积分得

$$
E_\theta = \frac{j\eta k\sin\theta\,e^{-jkr}}{4\pi r}I_0\int_{-L/2}^{L/2}\sin\bigl[k(L/2 - \abs{z'})\bigr]e^{jkz'\cos\theta}\,\mathrm dz' .
$$

这个积分是初等的（把两半合并成一个余弦变换）；它等于$\frac{2}{k\sin^2\theta}\bigl[\cos(\tfrac{kL}2\cos\theta) - \cos\tfrac{kL}2\bigr]$，由此得[[#eq-dipole-field]]。对半波偶极子，辐射功率为$P = \frac{\eta\abs{I_0}^2}{4\pi}\int_0^\pi\frac{\cos^2(\frac\pi2\cos\theta)}{\sin\theta}\,\mathrm d\theta$；积分值为$1.2188$（它等于$\tfrac12\mathrm{Cin}(2\pi)$，需数值计算），所以$R_{\text{rad}} = 2P/\abs{I_0}^2 = (\eta/2\pi)(1.2188) = 73.1\,\Omega$。最大强度为$\theta = 90^\circ$处的$U_{\max} = \eta\abs{I_0}^2/(8\pi^2)$，所以方向性系数为$D_0 = 4\pi U_{\max}/P = 2/1.2188 = 1.64$。
:::

谐振半波偶极子的输入阻抗约为$73 + j42.5\,\Omega$；把它缩短百分之几（对细导线约缩短到$0.48\lambda$）可消除电抗，剩下约$70\,\Omega$，这与$50$或$75\,\Omega$电缆足够接近，几乎不需要匹配。较长的偶极子主瓣较窄，直到$L$超过$1.25\lambda$以后，旁瓣增大，主瓣分裂。

::: widget parametric
r: abs((cos(pi*L*cos(t)) - cos(pi*L))/sin(t))
t: 0, 2*pi
sliders: L=0.5:0.05:2:0.01
caption: 长度为$L$个波长的中心馈电偶极子在含导线平面内的远场方向图$\lvert E_\theta\rvert$（未归一化），导线沿水平轴放置（$\theta$从该轴量起）。在$L = 0.5$（半波）时，方向图是略微压扁的8字形，比赫兹偶极子的$\sin\theta$方向性稍强。在$L = 1$（全波）时，波瓣变窄、变大。超过$L = 1.25$后出现旁瓣，在$L = 2$时侧向出现零点：电流驻波的两半反相。沿圆周移动该点，可以读出每个角度上的场强。
:::

### 单极子与镜像理论

在大导电地平面上方、底部馈电、长为$h$的竖直导线是一个**单极子**。由镜像理论（[[electromagnetics/boundary-value-problems]]），地平面可以用载有相同电流的单极子镜像代替，两者构成一个长为$2h$的偶极子。地面以上的场就是该偶极子的场，但只存在于上半空间，所以在相同电流下单极子辐射的功率只有一半：它的辐射电阻是偶极子的一半，方向性系数是偶极子的两倍。**四分之一波长单极子**有$R_{\text{rad}} = 36.5\,\Omega$，$D_0 = 3.28$（$5.15\,\mathrm{dBi}$）。中波广播桅杆、汽车鞭状天线以及许多手持电台的天线都是单极子，以车身、辐射状导线地网或电台自身的机壳作为地。

::: example 广播偶极子的场强 {#ex-dipole-field}
一个半波偶极子馈入$100\,\mathrm W$功率。求其馈电点的电流，以及在自由空间中侧向方向上$10\,\mathrm{km}$处的电场峰值。
::: solution
由$P = \tfrac12\abs{I_0}^2R_{\text{rad}}$得$\abs{I_0} = \sqrt{200/73.1} = 1.65\,\mathrm A$（假定天线无损耗）。在侧向，$\theta = 90^\circ$，方向图因子为$1$，所以

$$
\abs{E} = \frac{\eta\abs{I_0}}{2\pi r} = \frac{376.7\times1.65}{2\pi\times10^4} = 9.9\,\mathrm{mV/m}\ \text{（峰值）}.
$$

快速检验可利用峰值场的一般关系$\abs{E} = \sqrt{2\eta\,P\,G/(4\pi r^2)} = \sqrt{60PG}/r$，取$G = 1.64$：$\sqrt{60\times100\times1.64}/10^4 = 9.9\,\mathrm{mV/m}$。调频广播接收机在每米几百微伏时就能良好工作，所以即使是这个不大的发射机，在地形允许的情况下也能覆盖很大的区域。
:::
:::

::: quiz
大地平面上的四分之一波长单极子和自由空间中的半波偶极子馈电点电流相同。它们的辐射功率以及在给定距离处的最大场强如何比较？
- [ ] 功率相等；单极子的场是一半
- [x] 单极子辐射一半的功率，但它在地面以上的场与偶极子的相同
- [ ] 单极子辐射两倍的功率
- [ ] 单极子的场大$\sqrt2$倍
::: solution
在地平面以上，单极子与其镜像产生的恰好就是偶极子的场，所以在给定点的场强相同。但这个场只充满半个球面空间，所以辐射功率减半，给出$R_{\text{rad}} = 36.5\,\Omega$；一半的功率产生相同的峰值强度，方向性系数加倍为$3.28$。
:::
:::

## 天线阵列 {#sec-arrays}

单个偶极子的方向图宽而固定。把若干副相同的天线并排放置，并以选定的幅度和相位驱动它们，就能形成一个可以很窄、可以塑形、并且无需移动任何东西就能扫描的波束。

::: theorem 方向图乘积定理与均匀直线阵 {#thm-array}
由相同且取向相同的单元构成的阵列，其远场方向图等于单元方向图乘以**阵因子**。对$z$轴上间距为$d$、幅度相等、具有递进相位$\beta$（第$n$个单元馈以$I_0e^{jn\beta}$）的$N$个单元，

$$
\mathrm{AF}(\theta) = \sum_{n=0}^{N-1}e^{jn\psi} = e^{j(N-1)\psi/2}\,\frac{\sin(N\psi/2)}{\sin(\psi/2)}, \qquad \psi = kd\cos\theta + \beta .
$$ {#eq-array-factor}

主波束指向$\psi = 0$之处，即$\cos\theta_0 = -\beta/(kd)$。若

$$
\frac{d}{\lambda} < \frac{1}{1 + \abs{\cos\theta_0}} ,
$$ {#eq-grating}

则在扫描角直至$\theta_0$的所有情况下都不出现栅瓣（与主波束一样大的其他最大值，位于$\psi = \pm2\pi$处）。
:::

::: proof
每个单元的远场是其自身方向图乘以$e^{-jkR_n}/R_n$，其中相位中$R_n\approx r - nd\cos\theta$；公共因子从求和中提出，剩下$\sum_nI_ne^{jnkd\cos\theta}$，取$I_n = I_0e^{jn\beta}$时即为$\sum e^{jn\psi}$。对几何级数求和，$(e^{jN\psi} - 1)/(e^{j\psi} - 1) = e^{j(N-1)\psi/2}\sin(N\psi/2)/\sin(\psi/2)$。只要$\psi$是$2\pi$的倍数，模就达到最大值$N$。当$\theta$从$0$变到$\pi$时，$\psi$覆盖**可见区**$[\beta - kd, \beta + kd]$。其中只应有$\psi = 0$；排除$\psi = \pm2\pi$要求$kd + \abs\beta < 2\pi$，而由$\abs\beta = kd\abs{\cos\theta_0}$，这就是[[#eq-grating]]。
:::

有两种经典情形。**侧射**阵（$\beta = 0$）的波束垂直于阵轴（$\theta_0 = 90^\circ$）；**端射**阵（$\beta = -kd$）的波束沿阵轴。归一化阵因子$\abs{\sin(N\psi/2)/(N\sin(\psi/2))}$在$\psi = \pm2\pi m/N$处有零点，对大的$N$其第一旁瓣的最大值比主波束低$13.3\,\mathrm{dB}$，这与矩形窗的傅里叶变换（[[dsp/fir-filter-design]]）相同——阵列是一个空间FIR滤波器，对幅度进行锥削可以降低旁瓣，代价是波束变宽，这与加窗完全一样。对由各向同性单元构成的长侧射阵，$D_0\approx2Nd/\lambda$，半功率波束宽度约为$0.886\lambda/(Nd)$弧度。

::: widget parametric
r: abs(sin(N*(2*pi*d*cos(t) + b)/2)/(N*sin((2*pi*d*cos(t) + b)/2)))
t: 0, 2*pi
x: -1.1, 1.1
y: -1.1, 1.1
sliders: N=8:2:16:1; d=0.5:0.1:1.5:0.01; b=0:-3.1416:3.1416:0.01
caption: 沿水平轴排列的$N$个各向同性单元构成的均匀直线阵的归一化阵因子，间距$d$以波长计，递进相位$b = \beta$以弧度计。取$b = 0$时波束为侧射（图中为竖直方向，及其在下方的镜像）。改变$b$来扫描波束：对$d = 0.5$，$b = -\pi\cos\theta_0$使波束指向与阵轴成$\theta_0$的方向；$b = -2\pi d$给出端射。在扫描的同时把$d$增大到$0.5$以上，观察栅瓣如[[#eq-grating]]所预言的那样从可见区边缘进入。单元越多，波束越窄，旁瓣越多。
:::

::: example 设计扫描阵 {#ex-array}
一个由各向同性辐射体组成的$8$单元直线阵，要从侧射方向扫描到偏离侧射$30^\circ$而不出现栅瓣。选择间距和递进相位，并求侧射时和最大扫描角时的半功率波束宽度。
::: solution
偏离侧射$30^\circ$即与阵轴成$\theta_0 = 60^\circ$，所以$\abs{\cos\theta_0} = 0.5$，[[#eq-grating]]要求$d < \lambda/1.5 = 0.667\lambda$。选择$d = 0.5\lambda$，这是留有余量的常用值（也适合半波偶极子单元）。于是$kd = \pi$，$\theta_0 = 60^\circ$所需的递进相位为$\beta = -kd\cos\theta_0 = -\pi/2 = -90^\circ$：第$n$个单元馈以相位$-90^\circ\times n$，每个单元比相邻单元滞后四分之一周期。

侧射时，$\abs{\sin(4\psi)/(8\sin(\psi/2))}$的半功率点位于$\psi = \pm0.348\,\mathrm{rad}$，由$\psi = \pi\cos\theta$得$\cos\theta = \pm0.111$，波束宽度为$12.8^\circ$（近似式$0.886\lambda/(Nd) = 0.2215\,\mathrm{rad} = 12.7^\circ$与之一致）。扫描到$\theta_0 = 60^\circ$时，同样的$\psi$区间映射到$\cos\theta = 0.5\pm0.111$，即$\theta = 52.4^\circ$到$67.1^\circ$，波束宽度为$14.8^\circ$：波束大约展宽为$1/\sin\theta_0$倍，因为从那个方向看去阵列显得更短。对各向同性单元，侧射时的方向性系数为$2Nd/\lambda = 8$（$9.0\,\mathrm{dBi}$）。
:::
:::

::: quiz
把一个半波长间距的$16$单元侧射阵换成一个波长间距的$16$个单元，仍然同相馈电。会发生什么？
- [ ] 波束变宽一倍
- [ ] 没有变化，因为单元数相同
- [x] 主波束宽度减半，但沿阵轴出现栅瓣
- [ ] 阵列变为端射阵
::: solution
取$\beta = 0$、$d = \lambda$，$\psi = 2\pi\cos\theta$，在$\theta = 0$和$\pi$处达到$\pm2\pi$：沿阵轴出现与主瓣一样大的栅瓣。主瓣宽度约为$0.886\lambda/(Nd)$，由于阵列长了一倍而减半。取$\theta_0 = 90^\circ$时，条件[[#eq-grating]]表明即使是侧射波束也要求$d < \lambda$。
:::
:::

::: application 雷达与5G中的相控阵
**相控阵**用位于每个单元或每组单元后面的移相器或时延线以电子方式设定每个单元的相位，从而在微秒级时间内扫描其波束。具有数千个单元的军用雷达可同时跟踪许多目标；$77\,\mathrm{GHz}$的汽车雷达使用几个收发贴片并采用数字波束形成；$5\mathrm G$毫米波基站和手机使用$4$到$256$个贴片组成的阵列把能量集中到每个用户身上，以弥补随频率增大的路径损耗（[[rf-microwave/wireless-links-radar]]）。单元间距保持在$\lambda/2$左右，以便在宽扫描范围内避免栅瓣，而单元方向图（贴片主要向侧向辐射）与阵因子相乘，所以在大扫描角时增益下降。
:::

## 实用天线 {#sec-practical}

除线天线外，大多数微波天线是**口径天线**，其远场在很好的近似下是口径上场分布的二维傅里叶变换：**喇叭**（张开的波导，[[rf-microwave/waveguides]]）的增益为$10$–$25\,\mathrm{dBi}$，用作标准天线和馈源；**反射面**（碟形天线）把喇叭放在抛物面的焦点上，可达到$30$–$70\,\mathrm{dBi}$。**微带贴片**天线——接地平面上方一块约半波长的矩形铜片——薄、便宜、易于组阵，增益约为$6$–$8\,\mathrm{dBi}$，带宽为百分之几，这受限于薄基板的高$Q$，正如[[rf-microwave/impedance-matching]]中的博德-法诺极限所描述的那样。**八木-宇田**阵使用一个有源偶极子和若干无源单元，它们的感应电流具有恰当的相位，形成端射波束，这就是常见的屋顶电视天线。

::: history
赫兹（Heinrich Hertz）在1887–88年制作了最早的偶极子天线，即中心有火花隙的端部加载导线，并用抛物柱面反射器聚焦波长约$66\,\mathrm{cm}$的电磁波。马可尼（Guglielmo Marconi）从1895年起的远距离实验使用的是对地架高的导线——单极子——而赫兹偶极子的理论在赫兹本人的论文中就已有了。宇田新太郎（Shintaro Uda）和八木秀次（Hidetsugu Yagi）于1926年描述了他们的定向无源阵列，提高端射方向性的汉森-伍德亚德（Hansen–Woodyard）条件发表于1938年。贝尔实验室的谢昆诺夫（Sergei Schelkunoff）于1943年把直线阵当作多项式处理，这是方向图综合的基础；朱兰成（Lan Jen Chu）于1948年推导了小天线的基本极限。克劳斯（John Kraus）于1946年发明了螺旋天线。微带贴片由德尚（Georges Deschamps）于1953年提出，并在20世纪70年代随着低损耗印制电路基板的出现而变得实用。
:::

## 后续内容 {#sec-next}

增益和有效口径是天线对[[rf-microwave/wireless-links-radar]]中链路预算的贡献，在那里弗里斯方程把一副发射天线和一副接收天线结合起来，而雷达方程把同一副天线使用两次。天线噪声温度，即天线从天空和地面拾取的噪声，在那里进入系统噪声温度。阵列和波束形成在无线通信（[[communication-systems/wireless-communication]]）和阵列信号处理课程中有进一步的发展。

::: summary
- 电流通过$\mathbf A = \frac{\mu}{4\pi}\int\mathbf Je^{-jkR}/R\,\mathrm dV'$辐射；在远场（$r > 2D^2/\lambda$）中，场是$\abs{\mathbf E}\propto1/r$、$\mathbf H = \hat{\mathbf r}\times\mathbf E/\eta$的球面波。
- 赫兹偶极子有$E_\theta\propto\sin\theta$，$D_0 = 1.5$，$R_{\text{rad}} = 80\pi^2(\ell/\lambda)^2$：短天线的辐射电阻极小、效率很低。
- 对每副天线，方向性系数$D = 4\pi U/P_{\text{rad}}$，增益$G = e_rD$，有效口径$A_e = \lambda^2G/(4\pi)$（互易性）。
- 半波偶极子有$R_{\text{rad}} = 73\,\Omega$，$D_0 = 1.64$（$2.15\,\mathrm{dBi}$）；地平面上的四分之一波长单极子的电阻是其一半，方向性系数是其两倍。
- 阵列的方向图是单元方向图乘以阵因子$\sin(N\psi/2)/\sin(\psi/2)$，$\psi = kd\cos\theta + \beta$；递进相位使波束扫描，$d/\lambda < 1/(1 + \abs{\cos\theta_0})$可避免栅瓣。
- 对圆形口径，口径天线有$G = e_{ap}(\pi D/\lambda)^2$，波束宽度为$\lambda/D$量级。
:::

## 习题

::: exercise 短偶极子的辐射电阻 {level=1 check="80*pi^2*0.05^2"}
求长度为$\lambda/20$的赫兹偶极子的辐射电阻（欧姆）。
::: solution
$R_{\text{rad}} = 80\pi^2(0.05)^2 = 1.97\,\Omega$。
:::
:::

::: exercise 半波偶极子的有效口径 {level=1 check="(3e8/1e9)^2*1.64/(4*pi)"}
求无损耗半波偶极子在$1\,\mathrm{GHz}$时的有效口径（平方米）（取$c = 3\times10^8\,\mathrm{m/s}$）。
::: solution
$\lambda = 0.3\,\mathrm m$，$A_e = \lambda^2D/(4\pi) = 0.09\times1.64/(4\pi) = 0.0117\,\mathrm m^2$，约为$0.13\lambda\times\lambda$——比导线的物理截面大几个数量级。
:::
:::

::: exercise dBd与dBi {level=1 check="10 + 2.15"}
一副八木天线标称为$10\,\mathrm{dBd}$。它以dBi计的增益是多少？
::: solution
$10 + 2.15 = 12.15\,\mathrm{dBi}$。
:::
:::

::: exercise 远场距离 {level=2 check="2*3^2/(3e8/10e9)"}
要在$10\,\mathrm{GHz}$下在远场中测量一副$3\,\mathrm m$碟形天线，它离探头至少要多远（米）？
::: solution
$r > 2D^2/\lambda = 2\times9/0.03 = 600\,\mathrm m$。
:::
:::

::: exercise 加载单极子的效率 {level=2 check="0.5*80*pi^2*(2*0.05)^2/(0.5*80*pi^2*(2*0.05)^2 + 2)"}
一个高度为$h = 0.05\lambda$的短顶部加载单极子立在理想地平面上，损耗电阻为$2\,\Omega$。用镜像理论求其辐射电阻和辐射效率（以小数给出效率）。
::: solution
连同镜像，它是一个长为$2h = 0.1\lambda$的赫兹偶极子，其辐射电阻为$80\pi^2(0.1)^2 = 7.90\,\Omega$；单极子为其一半，即$3.95\,\Omega$。效率为$3.95/(3.95 + 2) = 0.66$。
:::
:::

::: exercise 扫描极限 {level=2 check="1/(1 + cos(pi/4))"}
一个均匀直线阵必须扫描到与阵轴成$45^\circ$而不出现栅瓣，其单元间距最大是多少波长？
::: solution
$d/\lambda < 1/(1 + \cos45^\circ) = 1/1.707 = 0.586$。
:::
:::

::: exercise 由方向图求方向性系数 {level=3}
一副天线在$0\le\theta\le\pi/2$时辐射强度为$U = U_0\cos^2\theta$，在地平线以下为零。求它的方向性系数和半功率波束宽度。与$41\,000/(\Theta^\circ)^2$比较。
::: solution
$P = \int_0^{2\pi}\!\int_0^{\pi/2}U_0\cos^2\theta\sin\theta\,\mathrm d\theta\,\mathrm d\phi = 2\pi U_0/3$，所以$D_0 = 4\pi U_0/P = 6$（$7.8\,\mathrm{dBi}$）。半功率点位于$\cos^2\theta = \tfrac12$，$\theta = 45^\circ$，所以在每个过轴的平面内波束宽度都是$90^\circ$。估计式给出$41\,000/8100 = 5.1$，误差在$1\,\mathrm{dB}$以内；该经验规则假定方向图在主波束以外的能量可以忽略。
:::
:::

::: exercise 偶极子场的积分 {level=3}
计算$\int_{-L/2}^{L/2}\sin[k(L/2 - \abs{z})]e^{jkz\cos\theta}\,\mathrm dz$，并证明它等于$\frac{2}{k\sin^2\theta}\bigl[\cos(\tfrac{kL}{2}\cos\theta) - \cos\tfrac{kL}{2}\bigr]$。然后证明当$kL\ll1$时，偶极子场[[#eq-dipole-field]]化为长为$L/2$的赫兹偶极子的场——为什么是一半？
::: hint
把两半合并：被积函数的幅度部分是偶函数，所以积分等于$2\int_0^{L/2}\sin[k(L/2 - z)]\cos(kz\cos\theta)\,\mathrm dz$。使用积化和差公式。
:::
::: solution
令$u = \cos\theta$。积分等于$2\int_0^{L/2}\sin[k(L/2 - z)]\cos(kuz)\,\mathrm dz$。利用$\sin A\cos B = \tfrac12[\sin(A + B) + \sin(A - B)]$，$A = k(L/2 - z)$，$B = kuz$，原函数为$\cos[kL/2 - kz(1 - u)]/[k(1 - u)]$和$\cos[kL/2 - kz(1 + u)]/[k(1 + u)]$。从$0$到$L/2$求值，并把两个分式通分到$k(1 - u^2) = k\sin^2\theta$上，得$\frac{2}{k\sin^2\theta}[\cos(\tfrac{kL}2u) - \cos\tfrac{kL}2]$。对小的$kL$，展开两个余弦：令$x = kL/2$，$\cos(xu) - \cos x\approx\tfrac12x^2(1 - u^2) = \tfrac12x^2\sin^2\theta$，所以$E_\theta\approx\frac{j\eta I_0e^{-jkr}}{2\pi r}\frac{(kL)^2\sin\theta}{8}$。电流是三角形的，$I(z)\approx I_0k(L/2 - \abs z)$，馈电点处的峰值为$I_{\text{in}} = I_0kL/2$；用它表示，$E_\theta = \frac{j\eta kI_{\text{in}}(L/2)\sin\theta}{4\pi r}e^{-jkr}$，即长为$L/2$的赫兹偶极子。三角形电流的平均值是其峰值的一半，所以短偶极子的辐射就像一个长度为其一半的均匀电流元，其辐射电阻是$80\pi^2(L/\lambda)^2$的四分之一。
:::
:::

::: exercise 设计二元端射阵 {level=3}
两个相距四分之一波长的各向同性单元以等幅馈电。选择相位差，使其在沿阵轴的一个方向上为零点、另一个方向上为最大（**心形**方向图）。求阵因子和方向性系数。
::: solution
由$d = \lambda/4$，$kd = \pi/2$。要在$\theta = 0$处取最大值，需要$\psi = kd + \beta = 0$，所以$\beta = -\pi/2$；于是在$\theta = \pi$处，$\psi = -\pi/2 - \pi/2 = -\pi$，$\abs{\mathrm{AF}} = \abs{1 + e^{-j\pi}} = 0$：一个零点。一般地，$\abs{\mathrm{AF}} = 2\abs{\cos(\psi/2)} = 2\abs{\cos[\tfrac\pi4(\cos\theta - 1)]}$，这是一个心形线。对于方向性系数，$U\propto\cos^2[\tfrac\pi4(\cos\theta - 1)] = \tfrac12[1 + \cos(\tfrac\pi2(\cos\theta - 1))]$。令$u = \cos\theta$在球面上积分：$\int_{-1}^1\tfrac12[1 + \cos(\tfrac\pi2(u - 1))]\,\mathrm du = 1 + \tfrac12\cdot\tfrac2\pi[\sin0 - \sin(-\pi)] = 1$。于是$D_0 = 4\pi U_{\max}/(2\pi\times1) = 2$（取$U_{\max} = 1$），即$3\,\mathrm{dBi}$。一对调频广播天线，或者手机的两个麦克风，就是这样由全向的部件构成定向方向图的。
:::
:::
