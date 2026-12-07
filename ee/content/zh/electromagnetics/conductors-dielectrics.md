上一章把电荷放在空无一物的空间里。真实的场存在于物质之中：在电缆的铜导体中，电荷可以自由移动；在导体之间的聚乙烯中，电荷只能稍稍偏移；还有芯片中的硅、栅极的氧化层、电容器的陶瓷。物质对场作出响应，而这种响应又改变了场。导体重新分布其电荷，直到内部的场为零；电介质发生极化，在给定电荷下削弱电场，这就是为什么用陶瓷填充电容器能使其电容增大十倍乃至数千倍。

本章建立描述这种响应的工程模型。我们从运动的电荷、电流密度和点形式的欧姆定律开始，它们由几何结构给出电阻。然后讨论静电平衡中的导体、极化与介电常数，以及场在不同材料分界面上所服从的边界条件。这些要素给出了本章的核心物理量——电容，包括平行板、同轴电缆和球体的电容——以及储存在电场中的能量。场和高斯定律来自[[electromagnetics/electrostatics]]；同样主题的物理学处理见物理图谱中的[电容](/a/physics/lesson.php?c=electrostatics&l=capacitance)和[电流](/a/physics/lesson.php?c=electrostatics&l=current)。

## 电流、电流密度与电导率

**电流**是电荷穿过一个曲面的速率$I = \mathrm dQ/\mathrm dt$，以安培为单位。要描述电流在导体内部如何分布，我们需要一个场。

::: definition 电流密度 {#def-j}
**电流密度**$\mathbf J$（以$\mathrm{A/m^2}$为单位）是这样一个矢量：它穿过一个曲面的通量就是穿过该曲面的电流：

$$
I = \int_S\mathbf J\cdot\mathrm d\mathbf S .
$$

若体密度为$\rho_v$的电荷以速度$\mathbf v$运动，则$\mathbf J = \rho_v\mathbf v$（**运流电流密度**）。
:::

电荷是守恒的：若有净电流流出一个闭合曲面，其内部的电荷必以相同的速率减少。

::: theorem 电流连续性方程 {#thm-continuity}
对包围体积$V$的任何闭合曲面$S$，

$$
\oint_S\mathbf J\cdot\mathrm d\mathbf S = -\frac{\mathrm d}{\mathrm dt}\int_V\rho_v\,\mathrm dv, \qquad\text{等价地}\qquad \nabla\cdot\mathbf J = -\frac{\partial\rho_v}{\partial t} .
$$ {#eq-continuity}
:::

::: proof
左边的积分是电荷离开$V$的速率，右边是内部电荷减少的速率；电荷守恒说明两者相等。对固定的体积，时间导数可以移入积分号内，而散度定理把曲面积分变为$\int_V\nabla\cdot\mathbf J\,\mathrm dv$。由于对每个体积都有$\int_V(\nabla\cdot\mathbf J + \partial\rho_v/\partial t)\,\mathrm dv = 0$，被积函数为零。
:::

对恒定电流，$\partial\rho_v/\partial t = 0$，$\nabla\cdot\mathbf J = 0$：流入任何区域的都会流出。把它用于包围电路节点的一个小曲面，就是**基尔霍夫电流定律**。

在金属中，载流子是自由电子。外加电场使它们加速，与晶格的碰撞使它们散射，净效果是一个与电场成正比的平均**漂移速度**$\mathbf v_d = -\mu_e\mathbf E$，其中$\mu_e$是电子**迁移率**。电子密度为$n$时，电流密度为$\mathbf J = -ne\mathbf v_d = ne\mu_e\mathbf E$。

::: theorem 点形式的欧姆定律 {#thm-ohm}
在线性、各向同性的导体中

$$
\mathbf J = \sigma\mathbf E ,
$$ {#eq-ohm-point}

其中$\sigma$是以西门子每米（$\mathrm{S/m}$）为单位的**电导率**；其倒数$1/\sigma$是以$\Omega\,\mathrm m$为单位的电阻率。对金属，$\sigma = ne\mu_e$；对同时有电子和空穴的半导体，$\sigma = e(n\mu_n + p\mu_p)$。
:::

工程材料的电导率跨越二十多个数量级：

| 材料 | $\sigma$（$\mathrm{S/m}$，约$20\,^\circ\mathrm C$） |
|---|---|
| 银 | $6.3\times10^{7}$ |
| 铜（退火） | $5.8\times10^{7}$ |
| 铝 | $3.8\times10^{7}$ |
| 不锈钢 | 约$1.4\times10^{6}$ |
| 海水 | 约$4$ |
| 本征硅 | 约$4\times10^{-4}$ |
| 玻璃、聚乙烯、PTFE | $10^{-12}$至$10^{-16}$ |

对长为$L$、截面积为$A$、载有电流$I$的均匀导体，电场是均匀的，$V = EL$，$I = JA = \sigma EA$，所以

$$
R = \frac VI = \frac{L}{\sigma A} .
$$ {#eq-resistance}

对非均匀的几何结构，我们先假设一个电压，求出$\mathbf E$，在一个截面上积分$\mathbf J = \sigma\mathbf E$得到$I$，再相除。

::: example 家用导线中的电流 {#ex-drift}
截面积为$1.5\,\mathrm{mm^2}$的铜导体载有$10\,\mathrm A$电流。铜每立方米约有$8.5\times10^{28}$个自由电子。求电流密度、铜中的电场、电子的漂移速率，以及$1\,\mathrm{km}$这种导体的电阻。
::: solution
$J = I/A = 10/(1.5\times10^{-6}) = 6.67\times10^6\,\mathrm{A/m^2}$。电场为$E = J/\sigma = 6.67\times10^6/5.8\times10^7 = 0.115\,\mathrm{V/m}$，所以$10\,\mathrm m$长的线路压降为$1.15\,\mathrm V$。漂移速率为

$$
v_d = \frac{J}{ne} = \frac{6.67\times10^6}{(8.5\times10^{28})(1.602\times10^{-19})} = 4.9\times10^{-4}\,\mathrm{m/s},
$$

约为每秒半毫米。$1\,\mathrm{km}$的电阻为$R = 1000/(5.8\times10^7\times1.5\times10^{-6}) = 11.5\,\Omega$。电子在缓慢爬行，然而开关一闭合灯就立刻亮了：信号是以由导线引导的电磁波（[[electromagnetics/transmission-lines]]）的形式、以接近光速的相当大比例的速度传播的，而不是随电子一起移动。
:::
:::

## 静电平衡中的导体

把导体放进外电场中。它的自由电荷会移动，直到它们产生的场在金属内部抵消外加场；一旦它们停止移动，整个导体中就有$\mathbf J = \mathbf 0$，从而$\mathbf E = \mathbf 0$。这一过程有多快？在介电常数为$\epsilon$的均匀导体中，把连续性方程、欧姆定律和高斯定律结合起来，

$$
\frac{\partial\rho_v}{\partial t} = -\nabla\cdot(\sigma\mathbf E) = -\frac{\sigma}{\epsilon}\rho_v \quad\Longrightarrow\quad \rho_v(t) = \rho_v(0)\,e^{-t/\tau}, \qquad \tau = \frac{\epsilon}{\sigma} .
$$ {#eq-relaxation}

铜的**弛豫时间**$\tau$约为$1.5\times10^{-19}\,\mathrm s$（这个简单模型在如此短的时间尺度上并不准确，但“金属几乎瞬间使其内部恢复电中性”的结论是对的）。对于熔融石英这样的良绝缘体，弛豫时间可达数日。

::: proposition 静电平衡中导体的性质 {#prop-conductor}
1. 导体内部$\mathbf E = \mathbf 0$且$\rho_v = 0$；任何净电荷都分布在其表面上。
2. 整个导体，包括其表面，是一个等位体。
3. 紧靠表面外侧，$\mathbf E$垂直于表面，且$D_n = \rho_s$，其中$\rho_s$是当地的面电荷密度。
:::

::: proof
(1) 由于$\mathbf E = \mathbf 0$，点形式的高斯定律给出$\rho_v = \epsilon\nabla\cdot\mathbf E = 0$。(2) 任意两点之间的电位差是$\mathbf E$沿导体内一条路径的曲线积分，它为零。(3) 表面处$\mathbf E$的切向分量会驱动表面电流，所以在平衡时它为零；跨在表面上的一个高斯“扁盒”，其面积为$\Delta S$的两个底面分别紧贴表面内侧和外侧，它包围电荷$\rho_s\Delta S$，而通量$D_n\Delta S$只穿过外侧底面，所以$D_n = \rho_s$。
:::

表面曲率最大之处电荷最密集。对于用一根长导线连接（因而处于同一电位$V$）的半径分别为$a$和$b$的两个球，电荷分别为$Q_a = 4\pi\epsilon_0aV$和$Q_b = 4\pi\epsilon_0bV$，其表面电场分别为$V/a$和$V/b$：较小的球电场更强。这就是为什么避雷针是尖的，为什么高压设备装有圆滑的**均压环**（防晕环），也是为什么击穿从尖锐的棱边开始。

::: quiz
一个不带电的中空金属盒，其空腔内没有电荷。把它放进一个强外电场中。空腔内的电场是多少？
- [ ] 与外部相同，因为金属很薄。
- [ ] 在面向外电场的壁附近减弱，但不为零。
- [x] 在空腔内处处为零。
- [ ] 只在盒子中心为零。
::: solution
空腔被一个等位体（金属）包围。在由单一等位面包围的无电荷区域内，电位为常数（这由[[electromagnetics/boundary-value-problems]]中的唯一性定理得出），所以$\mathbf E = \mathbf 0$。盒子外表面上的感应面电荷重新分布，使外电场在内部处处被抵消。这就是**法拉第笼**；对静电场，无论盒子形状如何，它都能完美地起作用。
:::
:::

## 电介质与极化

在绝缘体中，电荷是束缚的。外加电场不能把它们移得很远，但能使每个原子的电子云相对原子核稍稍位移（**电子极化**），拉伸离子键（**离子极化**），并使本身已有偶极矩的分子（例如水分子）部分地取向一致（**取向极化**）。每个原子或分子都变成一个小偶极子。

::: definition 极化强度、极化率与介电常数 {#def-polarisation}
材料的**极化强度**$\mathbf P$是其单位体积的偶极矩，以$\mathrm{C/m^2}$为单位。物质中的电通密度定义为

$$
\mathbf D = \epsilon_0\mathbf E + \mathbf P .
$$ {#eq-d-def}

在**线性、各向同性**的电介质中，$\mathbf P = \chi_e\epsilon_0\mathbf E$，其中$\chi_e$为**电极化率**，于是

$$
\mathbf D = \epsilon_0(1 + \chi_e)\mathbf E = \epsilon_r\epsilon_0\mathbf E = \epsilon\mathbf E ,
$$ {#eq-d-eps}

其中$\epsilon_r = 1 + \chi_e$是**相对介电常数**，$\epsilon = \epsilon_r\epsilon_0$是**介电常数**（电容率）。
:::

为什么这是有用的定义？非均匀的极化会留下未被补偿的**束缚电荷**，其体密度为$\rho_b = -\nabla\cdot\mathbf P$，而在极化体的表面有束缚面电荷$\rho_{sb} = \mathbf P\cdot\mathbf a_n$。对**总**电荷的高斯定律为$\nabla\cdot(\epsilon_0\mathbf E) = \rho_v + \rho_b = \rho_v - \nabla\cdot\mathbf P$，整理后得

$$
\nabla\cdot\mathbf D = \rho_v ,
$$

其中$\rho_v$现在只是**自由**电荷：即我们放在电极上、可以控制的电荷。束缚电荷已被吸收进$\mathbf D$。因此，只要$Q_{\text{enc}}$表示自由电荷，[[electromagnetics/electrostatics#thm-gauss]]中的高斯定律在物质中依然原样成立。

| 材料 | $\epsilon_r$（低频） | 介电强度（$\mathrm{MV/m}$，典型值） |
|---|---|---|
| 空气（海平面） | $1.0006$ | $3$ |
| PTFE（特氟龙） | $2.1$ | $60$ |
| 聚乙烯 | $2.25$ | $20$–$50$ |
| FR-4电路板 | 约$4.3$–$4.7$ | 约$20$ |
| 二氧化硅 | $3.9$ | 约$1000$（薄膜） |
| 硅 | $11.7$ | 约$30$ |
| 蒸馏水 | $80$ | — |
| 钛酸钡陶瓷 | $10^3$至$10^4$ | 约$3$–$10$ |

**介电强度**是材料击穿而导电时的场强。两列都是典型值：介电常数依赖于频率、温度和成分（FR-4是玻璃纤维-环氧树脂层压板，其$\epsilon_r$由制造商针对每个牌号和频率给出），而击穿强度强烈依赖于厚度、纯度和电应力的持续时间。

::: warning 自由电荷与束缚电荷
在$\nabla\cdot\mathbf D = \rho_v$中，电荷只是自由电荷；在$\nabla\cdot(\epsilon_0\mathbf E) = \rho_{\text{total}}$中，它是自由电荷加束缚电荷。把两者混淆——例如在电介质内部用$\mathbf E = Q/(4\pi\epsilon_0r^2)$而$Q$取自由电荷——会把电场高估$\epsilon_r$倍。应该用$\mathbf D$和自由电荷来计算，再除以当地的$\epsilon$。
:::

## 边界条件

在材料交界处，场会突然变化。两条积分定律决定了它如何变化：静电场是保守场，$\mathbf D$服从含自由电荷的高斯定律。

::: theorem 静电场的边界条件 {#thm-bc}
在媒质1与媒质2的分界面上，设单位法向$\mathbf a_n$从2指向1，分界面上的自由面电荷密度为$\rho_s$，则

$$
E_{t1} = E_{t2}, \qquad D_{n1} - D_{n2} = \rho_s .
$$ {#eq-bc}

特别地，在两种电介质之间无电荷的分界面上，$\epsilon_1E_{n1} = \epsilon_2E_{n2}$。
:::

::: proof
**切向。**取一个小矩形回路，其中两条长为$\Delta w$的边平行于分界面，各在一种媒质中，另两条长为$\Delta h\to0$的边穿过分界面。由[[electromagnetics/electrostatics#thm-conservative]]，$\mathbf E$的环量为零；当$\Delta h\to0$时只有长边有贡献，给出$E_{t1}\Delta w - E_{t2}\Delta w = 0$。

**法向。**取一个扁盒，其面积为$\Delta S$的两个底面各在一种媒质中，高度$\Delta h\to0$。在极限下穿过侧面的通量为零；穿出两个底面的通量为$(D_{n1} - D_{n2})\Delta S$，所包围的自由电荷为$\rho_s\Delta S$。
:::

若媒质2是导体，则$\mathbf E_2 = \mathbf D_2 = \mathbf 0$，边界条件化为[[#prop-conductor]]：紧靠外侧$E_t = 0$且$D_n = \rho_s$。

在电介质分界面上，场线会发生弯折。若$\theta_1$和$\theta_2$是两种媒质中$\mathbf E$与法线的夹角，则$E_1\sin\theta_1 = E_2\sin\theta_2$且$\epsilon_1E_1\cos\theta_1 = \epsilon_2E_2\cos\theta_2$；两式相除，

$$
\frac{\tan\theta_1}{\tan\theta_2} = \frac{\epsilon_1}{\epsilon_2} .
$$ {#eq-refraction}

进入介电常数较高的材料时，场线偏离法线，通量倾向于集中在其中。

::: example 跨越电介质分界面的场 {#ex-interface}
区域$z < 0$中$\epsilon_{r1} = 2$，区域$z > 0$中$\epsilon_{r2} = 5$，平面$z = 0$上没有自由面电荷。紧靠分界面下方$\mathbf E_1 = 3\,\mathbf a_x + 4\,\mathbf a_z\,\mathrm{kV/m}$。求紧靠上方的$\mathbf E_2$以及与法线的夹角。
::: solution
切向分量连续：$E_{x2} = 3\,\mathrm{kV/m}$。$\mathbf D$的法向分量连续：$\epsilon_{r1}E_{z1} = \epsilon_{r2}E_{z2}$，所以$E_{z2} = 2\times4/5 = 1.6\,\mathrm{kV/m}$。因此

$$
\mathbf E_2 = 3\,\mathbf a_x + 1.6\,\mathbf a_z\,\mathrm{kV/m}.
$$

与法线的夹角为$\theta_1 = \arctan(3/4) = 36.9^\circ$和$\theta_2 = \arctan(3/1.6) = 61.9^\circ$。用[[#eq-refraction]]检验：$\tan\theta_1/\tan\theta_2 = 0.75/1.875 = 0.4 = 2/5$。在高介电常数媒质中电场较弱（$3.40$对$5.00\,\mathrm{kV/m}$），并且更接近切向。
:::
:::

::: widget plot
f: atan(r*tan(x))*180/pi; x*180/pi
x: 0, 1.55
y: 0, 90
sliders: r=2.5:0.1:10:0.1
labels: \theta_2; \theta_1
caption: 电介质分界面另一侧场线与法线的夹角$\theta_2$（度）随入射角$\theta_1$（弧度）的变化，介电常数之比为$r = \epsilon_2/\epsilon_1$。直线为$\theta_2 = \theta_1$（无分界面）。当$r > 1$时场线偏离法线；令$r < 1$可以看到它们向法线偏折。垂直的（$\theta_1 = 0$）和掠射的场线不发生弯折。
:::

## 电容

带有等量异号电荷$\pm Q$的两个导体之间有电位差$V$。由于静电学方程是线性的，$Q$加倍会使每一处的场加倍，从而使$V$加倍：两者之比由几何结构和电介质决定。

::: definition 电容 {#def-capacitance}
带电荷$+Q$和$-Q$、电位差为$V$的一对导体的**电容**为

$$
C = \frac QV = \frac{\oint_S\epsilon\mathbf E\cdot\mathrm d\mathbf S}{-\int_-^+\mathbf E\cdot\mathrm d\mathbf l} ,
$$

以法拉为单位，其中$S$包围带正电的导体，积分路径从带负电的导体通向带正电的导体。
:::

::: algorithm 电容的计算 {#alg-capacitance}
1. 在导体上放置电荷$\pm Q$（或每单位长度$\pm\rho_L$）。
2. 用高斯定律求$\mathbf D$，再在每个电介质区域中求$\mathbf E = \mathbf D/\epsilon$。
3. 把$\mathbf E$从一个导体积分到另一个导体，求出$V$。
4. $C = Q/V$；电荷被约去。（也可以先假设$V$，求解电位的拉普拉斯方程，再由导体上的$\rho_s = D_n$求$Q$；见[[electromagnetics/boundary-value-problems]]。）
:::

三种经典几何结构的结果立即可得。面积为$A$、间距为$d$的**平行板**，忽略边缘效应：$E = \rho_s/\epsilon = Q/(\epsilon A)$，$V = Ed$，所以

$$
C = \frac{\epsilon A}{d} .
$$ {#eq-c-plates}

半径为$a < b$、长为$L$的**同轴**导体：由[[electromagnetics/electrostatics#ex-coax-design]]并把$\epsilon_0$换成$\epsilon$，$V = (\rho_L/2\pi\epsilon)\ln(b/a)$，所以

$$
C = \frac{2\pi\epsilon L}{\ln(b/a)} .
$$ {#eq-c-coax}

半径为$a < b$的**同心球**：$V = (Q/4\pi\epsilon)(1/a - 1/b)$，所以$C = 4\pi\epsilon ab/(b-a)$；令$b\to\infty$，**孤立球**的电容为$C = 4\pi\epsilon a$。

::: example 同轴电缆的电容 {#ex-rg58}
一种常见的$50\,\Omega$同轴电缆有一根直径$0.90\,\mathrm{mm}$的实心内导体，以及直径$2.95\,\mathrm{mm}$的聚乙烯电介质（$\epsilon_r = 2.25$），外面是编织外导体。求其每米电容。
::: solution
$a = 0.45\,\mathrm{mm}$，$b = 1.475\,\mathrm{mm}$，所以$\ln(b/a) = \ln 3.278 = 1.187$。由[[#eq-c-coax]]，

$$
\frac CL = \frac{2\pi(2.25)(8.854\times10^{-12})}{1.187} = 1.05\times10^{-10}\,\mathrm{F/m} = 105\,\mathrm{pF/m}.
$$

这类电缆（RG-58）的数据手册给出约$100\,\mathrm{pF/m}$；编织层使有效外半径略大于电介质半径。因此一根$10\,\mathrm m$的电缆在低频时给信号源加上约$1\,\mathrm{nF}$的负载，这也是对高阻抗电路使用$10{:}1$示波器探头的原因之一。
:::
:::

当电容器含有几层电介质时，串联的层（在两极板之间叠放）具有相同的$D$，其电压相加；并排的层具有相同的$E$，其电荷相加。因此，在面积为$A$的两极板之间叠放厚度分别为$d_1$、$d_2$的两层，得到

$$
C = \frac{A}{d_1/\epsilon_1 + d_2/\epsilon_2},
$$

即$\epsilon_1A/d_1$与$\epsilon_2A/d_2$的串联组合。

::: example 固体绝缘中的气隙 {#ex-air-gap}
相距$10\,\mathrm{mm}$的两块极板用$\epsilon_r = 5$的固体板绝缘，但固体板只有$9\,\mathrm{mm}$厚，留下了$1\,\mathrm{mm}$的气隙。施加$15\,\mathrm{kV}$电压时，求每一层中的电场。空气大约在$3\,\mathrm{MV/m}$时击穿。
::: solution
两层中的电通密度$D$相同（法向分量连续，分界面上无自由电荷），所以$E_{\text{air}} = \epsilon_rE_{\text{solid}}$。电压相加：

$$
V = E_{\text{air}}d_{\text{air}} + E_{\text{solid}}d_{\text{solid}} = E_{\text{air}}\left(d_{\text{air}} + \frac{d_{\text{solid}}}{\epsilon_r}\right),
$$

所以$E_{\text{air}} = 15\times10^3/(10^{-3} + 1.8\times10^{-3}) = 5.36\,\mathrm{MV/m}$，$E_{\text{solid}} = 1.07\,\mathrm{MV/m}$。

若没有气隙，固体中的电场是均匀的$1.5\,\mathrm{MV/m}$，完全在其耐受强度之内。有了气隙，薄薄的空气层承担了$15\,\mathrm{kV}$中的$5.36\,\mathrm{kV}$，场强远超空气所能耐受的值，于是它击穿。这类空隙中反复发生的**局部放电**会侵蚀固体绝缘，是高压电缆和电机绕组失效的主要原因之一；制造商会对此进行检测，并在设计上排除空隙。
:::
:::

::: widget plot
f: if(x < g, 1/(g + (1 - g)/er), 1/(er*(g + (1 - g)/er))); 1
x: 0, 1
y: 0, 6
sliders: g=0.1:0.01:0.9:0.01; er=5:1:20:0.5
labels: E/E_0; E_0
caption: 平行板间隙中的电场分布（位置以间隙的分数表示），其中一层相对厚度为$g$的空气紧邻介电常数为$\epsilon_r$的固体，电场以无固体时的场强$E_0 = V/d$归一化。让空气层变薄、介电常数变高：空气中的电场趋近$E_0$的$\epsilon_r$倍，而固体几乎不承受电应力。良好绝缘中的薄空隙是危险的情形。
:::

::: quiz
一个平行板电容器充电到$Q$后与电源断开。然后把一块$\epsilon_r = 4$的电介质板滑入，完全填满间隙。两极板之间的电压如何变化？
- [ ] 增大为$4$倍。
- [x] 减小为原来的$1/4$。
- [ ] 不变，因为电荷没有改变。
- [ ] 减小为原来的$1/2$。
::: solution
电源断开后自由电荷$Q$固定不变，所以$D = Q/A$固定不变。电场$E = D/\epsilon$下降为原来的$1/4$，$V = Ed$也是如此。等价地，$C$增大为$4$倍，$V = Q/C$下降为$1/4$。（若电源保持连接，则$V$保持不变，而电荷会增大为四倍。）
:::
:::

## 电场中的能量

给电容器充电需要做功：每一份电荷增量$\mathrm dq$都要移过已有的电压$v = q/C$。总功为$W = \int_0^Q(q/C)\,\mathrm dq = Q^2/(2C) = \tfrac12CV^2$。这份能量储存在哪里？场论的回答是：储存在场中，分布于整个电介质。

::: theorem 静电能量 {#thm-energy}
建立一个静电荷分布所需的能量，或者等价地，储存在其场中的能量为

$$
W_E = \frac12\int\rho_vV\,\mathrm dv = \frac12\int_{\text{全空间}}\mathbf D\cdot\mathbf E\,\mathrm dv ,
$$ {#eq-we}

所以场以密度$w_E = \tfrac12\mathbf D\cdot\mathbf E = \tfrac12\epsilon E^2$（以$\mathrm{J/m^3}$为单位）储存能量。
:::

::: proof
通过从无穷远以小增量搬来电荷来建立这个分布，让所有密度一起按$\lambda\rho_v$缩放，$\lambda$从$0$增大到$1$。在阶段$\lambda$，各处的电位为$\lambda V$（由线性），在每一点加入$\mathrm d\lambda\,\rho_v\,\mathrm dv$需要$\lambda V\rho_v\,\mathrm d\lambda\,\mathrm dv$的功。对$\lambda$从$0$到$1$积分，得$W_E = \tfrac12\int\rho_vV\,\mathrm dv$。现在用$\nabla\cdot\mathbf D$代替$\rho_v$，并利用恒等式$\nabla\cdot(V\mathbf D) = V\nabla\cdot\mathbf D + \mathbf D\cdot\nabla V$：

$$
W_E = \frac12\int\nabla\cdot(V\mathbf D)\,\mathrm dv - \frac12\int\mathbf D\cdot\nabla V\,\mathrm dv = \frac12\oint_{S_\infty}V\mathbf D\cdot\mathrm d\mathbf S + \frac12\int\mathbf D\cdot\mathbf E\,\mathrm dv .
$$

对有界分布，在远处$V\propto1/r$，$D\propto1/r^2$，而曲面面积按$r^2$增长，所以当曲面退向无穷远时，曲面积分趋于零。
:::

对平行板电容器，$w_E = \tfrac12\epsilon E^2$是均匀的，体积为$Ad$，所以$W_E = \tfrac12\epsilon(V/d)^2Ad = \tfrac12(\epsilon A/d)V^2 = \tfrac12CV^2$，理应如此。能量公式也是求电容的第二条途径：由场计算$W_E$，再求$C = 2W_E/V^2$。

::: example 薄膜电容器的设计 {#ex-film-design}
用聚丙烯薄膜（$\epsilon_r = 2.2$）设计一个额定直流$1\,\mathrm{kV}$、电容$1\,\mathrm{\mu F}$的电容器。聚丙烯的击穿场强为数百$\mathrm{MV/m}$；取保守的工作场强$100\,\mathrm{MV/m}$。求薄膜厚度、电极面积、储存的能量以及电介质单位体积的能量。
::: solution
工作场强决定了厚度：$d = V/E = 1000/10^8 = 10\,\mathrm{\mu m}$。面积由[[#eq-c-plates]]得出：

$$
A = \frac{Cd}{\epsilon} = \frac{(10^{-6})(10^{-5})}{(2.2)(8.854\times10^{-12})} = 0.513\,\mathrm{m^2}.
$$

半平方米做成平板并不现实，所以把薄膜金属化后卷绕成卷；宽$3\,\mathrm{cm}$的带子必须长$0.513/0.03 = 17.1\,\mathrm m$。（卷绕两层金属化薄膜时，每个电极两侧都有电介质，单位长度的电容加倍，所以每层薄膜约$8.6\,\mathrm m$就够了。）储存的能量为$\tfrac12CV^2 = \tfrac12(10^{-6})(10^6) = 0.5\,\mathrm J$，能量密度为

$$
w_E = \tfrac12\epsilon E^2 = \tfrac12(2.2)(8.854\times10^{-12})(10^8)^2 = 9.74\times10^4\,\mathrm{J/m^3},
$$

约为$0.1\,\mathrm{J/cm^3}$。乘以电介质体积$Ad = 5.13\,\mathrm{cm^3}$，再次得到$0.5\,\mathrm J$。由于$w_E\propto\epsilon E^2$，对储能而言，介电强度比介电常数更重要。
:::
:::

### 由电容求电阻

电介质具有小电导率$\sigma$的电容器也会导电。若电介质是均匀的，同一个场分布既承载通量又承载漏电流，所以

$$
RC = \frac{\int\mathbf E\cdot\mathrm d\mathbf l}{\int\sigma\mathbf E\cdot\mathrm d\mathbf S}\cdot\frac{\int\epsilon\mathbf E\cdot\mathrm d\mathbf S}{\int\mathbf E\cdot\mathrm d\mathbf l} = \frac\epsilon\sigma ,
$$ {#eq-rc}

与几何结构无关：电容器的自放电时间就是其电介质的弛豫时间[[#eq-relaxation]]。任何电容公式都给出一个电阻公式；例如，绝缘有漏电的同轴电缆具有漏电导$G = 2\pi\sigma L/\ln(b/a)$，它是[[electromagnetics/transmission-lines]]中传输线的四个参数之一。

::: application 电容式触摸屏
投射电容式触摸屏在盖板玻璃下有一个由透明氧化铟锡电极构成的网格。控制器测量每一行电极与每一列电极交叉处的互电容，其值不到一皮法。手指是一个连接着大电容（人体）的导体，当它靠近时，会把本来从行电极通向列电极的部分场线引开，使它们的互电容减小一小部分。每秒多次扫描所有交叉点，就能同时定位多个手指。同样的物理——场线终止于最近的导体——也决定着电路板上相邻走线之间的寄生电容。
:::

::: history
莱顿瓶是一个内外都贴有金属箔的玻璃瓶，由克莱斯特（Ewald von Kleist）于1745年和莱顿的穆申布鲁克（Pieter van Musschenbroek）于1746年各自独立发明；它是第一个电容器。富兰克林（Benjamin Franklin）约在1749年证明，它的电荷储存在玻璃中，而不是在水或金属中。法拉第（Michael Faraday）在1837年测量了不同绝缘体的效应，引入了“比感应容量”（即我们的相对介电常数）以及“电介质”（dielectric）一词。欧姆（Georg Ohm）于1827年在《伽伐尼电路的数学研究》（*Die galvanische Kette, mathematisch bearbeitet*）中发表了他的导电定律，基尔霍夫（Gustav Kirchhoff）于1845年提出了电流定律和电压定律。电介质的极化图像由莫索提（Ottaviano Mossotti，自1846年起）和克劳修斯（Rudolf Clausius，1879年）发展起来，他们的关系式把介电常数与分子的极化率联系起来。
:::

## 后续内容

电容、电阻和储能是场论所提供的电路参数。在[[electromagnetics/boundary-value-problems]]中，对于对称性不足以使用高斯定律的几何结构，我们通过求解拉普拉斯方程来计算它们。磁的对应量——电感和磁场能量——在[[electromagnetics/magnetostatics]]和[[electromagnetics/induction-inductance]]中讲述。[[#thm-bc]]的边界条件在[[electromagnetics/maxwells-equations]]中被推广到时变场，在那里电导率和介电常数合成为单一的复介电常数，而这里计算的单位长度电容和电导成为[[electromagnetics/transmission-lines]]的四个参数中的两个。器件物理——其中$\sigma = e(n\mu_n + p\mu_p)$由掺杂和场来控制——是[[semiconductor-devices]]的主题。

::: summary
- 电流密度$\mathbf J$（以$\mathrm{A/m^2}$为单位）服从连续性方程$\nabla\cdot\mathbf J = -\partial\rho_v/\partial t$；恒定电流满足$\nabla\cdot\mathbf J = 0$，即KCL。
- 点形式的欧姆定律为$\mathbf J = \sigma\mathbf E$；均匀导体的电阻为$R = L/(\sigma A)$。
- 平衡时导体内部$\mathbf E = \mathbf 0$，导体是等位体，其表面上$E_t = 0$，$D_n = \rho_s$；电荷在时间$\epsilon/\sigma$内弛豫。
- 在电介质中$\mathbf D = \epsilon_0\mathbf E + \mathbf P = \epsilon\mathbf E$，且$\nabla\cdot\mathbf D$等于自由电荷密度。
- 边界条件：$E_{t1} = E_{t2}$，$D_{n1} - D_{n2} = \rho_s$；场线按$\tan\theta_1/\tan\theta_2 = \epsilon_1/\epsilon_2$折射。
- 电容$C = Q/V$：平行板为$\epsilon A/d$，同轴线为$2\pi\epsilon L/\ln(b/a)$，孤立球为$4\pi\epsilon a$。
- 电能以密度$\tfrac12\epsilon E^2$储存在场中；对均匀的有损耗电介质，$RC = \epsilon/\sigma$。
:::

## 习题

::: exercise 铝导线 {level=1 check="100/(3.77e7*2.5e-6)"}
求$100\,\mathrm m$长、截面积$2.5\,\mathrm{mm^2}$的铝导线（$\sigma = 3.77\times10^7\,\mathrm{S/m}$）的电阻，以欧姆为单位。
::: solution
$R = L/(\sigma A) = 100/(3.77\times10^7\times2.5\times10^{-6}) = 1.06\,\Omega$。
:::
:::

::: exercise 小型平行板电容器 {level=1 check="4*8.854187817e-12*4e-4/1e-4"}
面积为$4\,\mathrm{cm^2}$的两块极板之间隔着$0.1\,\mathrm{mm}$厚、$\epsilon_r = 4$的电介质。忽略边缘效应，求电容，以法拉为单位。
::: solution
$C = \epsilon_r\epsilon_0A/d = 4(8.854\times10^{-12})(4\times10^{-4})/10^{-4} = 1.42\times10^{-10}\,\mathrm F = 142\,\mathrm{pF}$。
:::
:::

::: exercise 极化强度 {level=1 check="8.854187817e-12*2*1e5"}
$\epsilon_r = 3$的电介质中有$100\,\mathrm{kV/m}$的均匀电场。求极化强度，以$\mathrm{C/m^2}$为单位。
::: solution
$P = \chi_e\epsilon_0E = (\epsilon_r - 1)\epsilon_0E = 2(8.854\times10^{-12})(10^5) = 1.77\times10^{-6}\,\mathrm{C/m^2}$。
:::
:::

::: exercise 地球的电容 {level=2 check="4*pi*8.854187817e-12*6.371e6"}
把地球看作半径为$6371\,\mathrm{km}$的孤立导体球。求其电容（以法拉为单位），以及使其电位升高$1\,\mathrm{MV}$所需的电荷。
::: solution
$C = 4\pi\epsilon_0a = 4\pi(8.854\times10^{-12})(6.371\times10^6) = 7.09\times10^{-4}\,\mathrm F = 709\,\mathrm{\mu F}$。所需电荷为$Q = CV = 709\,\mathrm C$。一颗行星的电容只相当于一只普通的电解电容器：电容仅随尺寸线性增长。
:::
:::

::: exercise 海水中的弛豫 {level=2 check="81*8.854187817e-12/4"}
海水在低频时$\sigma\approx4\,\mathrm{S/m}$，$\epsilon_r\approx81$。求其电荷弛豫时间，以秒为单位。大约在什么频率以上，你会预期海水不再表现为良导体？
::: solution
$\tau = \epsilon/\sigma = 81(8.854\times10^{-12})/4 = 1.79\times10^{-10}\,\mathrm s$。只要周期远长于$\tau$，即$\omega\tau\ll1$，传导就压倒极化，也就是在约$1/(2\pi\tau)\approx0.9\,\mathrm{GHz}$以下。（比值$\sigma/\omega\epsilon$将在[[electromagnetics/plane-waves]]中作为损耗角正切再次出现。）
:::
:::

::: exercise 同轴电缆中的能量 {level=2 check="0.5*2*pi*2.25*8.854187817e-12/log(1.475/0.45)*100^2"}
[[#ex-rg58]]中的电缆充电到$100\,\mathrm V$。求每米储存的能量（以焦耳为单位）：(a) 由$\tfrac12CV^2$；(b) 在电介质上积分$\tfrac12\epsilon E^2$。
::: solution
(a) $W' = \tfrac12(1.054\times10^{-10})(100)^2 = 5.27\times10^{-7}\,\mathrm{J/m}$。

(b) $E = V/(\rho\ln(b/a))$，所以每米

$$
W' = \int_a^b\frac12\epsilon\frac{V^2}{\rho^2\ln^2(b/a)}\,2\pi\rho\,\mathrm d\rho = \frac{\pi\epsilon V^2}{\ln^2(b/a)}\ln\frac ba = \frac12\cdot\frac{2\pi\epsilon}{\ln(b/a)}V^2,
$$

再次得到$\tfrac12C'V^2$。
:::
:::

::: exercise 导体上的面电荷 {level=2 check="2.25*8.854187817e-12*100/(0.45e-3*log(1.475/0.45))"}
对于电压为$100\,\mathrm V$的[[#ex-rg58]]中的电缆，求内导体上的面电荷密度（以$\mathrm{C/m^2}$为单位），并验证它乘以周长等于$C'V$。
::: solution
在$\rho = a$处，$E = V/(a\ln(b/a)) = 100/(0.45\times10^{-3}\times1.187) = 1.872\times10^5\,\mathrm{V/m}$，$\rho_s = D_n = \epsilon E = 2.25(8.854\times10^{-12})(1.872\times10^5) = 3.73\times10^{-6}\,\mathrm{C/m^2}$。乘以$2\pi a = 2.827\times10^{-3}\,\mathrm m$得$1.05\times10^{-8}\,\mathrm{C/m}$，等于$C'V = (1.054\times10^{-10})(100)$。
:::
:::

::: exercise 双线传输线 {level=3}
两根半径为$a$的平行导线，中心相距$D\gg a$，位于介电常数为$\epsilon$的媒质中。把它们看作位于其轴线上的线电荷$\pm\rho_L$，证明单位长度电容近似为$C' = \pi\epsilon/\ln(D/a)$。对空气中$a = 0.5\,\mathrm{mm}$、$D = 10\,\mathrm{mm}$计算其值。
::: hint
由[[electromagnetics/electrostatics#eq-line-field]]的叠加，线电荷的电位为$-(\rho_L/2\pi\epsilon)\ln\rho$加一个常数。计算每根导线表面上的总电位。
:::
::: solution
在到两轴线距离分别为$\rho_+$和$\rho_-$的点处，这对线电荷的电位为$V = (\rho_L/2\pi\epsilon)\ln(\rho_-/\rho_+)$。在带正电的导线表面上，$\rho_+ = a$，$\rho_-\approx D$，所以$V_+\approx(\rho_L/2\pi\epsilon)\ln(D/a)$；由对称性$V_- = -V_+$。于是$V = V_+ - V_- = (\rho_L/\pi\epsilon)\ln(D/a)$，$C' = \rho_L/V = \pi\epsilon/\ln(D/a)$。（由[[electromagnetics/electrostatics]]的图中的圆形等位线得到的精确结果，是把$\ln(D/a)$换成$\operatorname{arccosh}(D/2a)$。）数值上$C' = \pi(8.854\times10^{-12})/\ln20 = 9.29\,\mathrm{pF/m}$，比同轴电缆低一个数量级。
:::
:::

::: exercise 自放电 {level=3 check="2.2*8.854187817e-12/1e-16"}
证明对于填充电导率为$\sigma$的均匀电介质的平行板电容器，[[#eq-rc]]成立，并用它求[[#ex-film-design]]中薄膜电容器的自放电时间常数（以秒为单位），设聚丙烯的$\sigma = 10^{-16}\,\mathrm{S/m}$。这对应多大的漏电阻？
::: solution
对平行板，$R = d/(\sigma A)$，$C = \epsilon A/d$，所以$RC = \epsilon/\sigma$。代入数值，$\tau = (2.2)(8.854\times10^{-12})/10^{-16} = 1.95\times10^5\,\mathrm s$，略多于两天，而$R = \tau/C = 1.95\times10^{11}\,\Omega$。实际上，薄膜电容器的漏电既取决于薄膜本体，也同样取决于表面路径和端部连接，它以秒为单位的绝缘电阻-电容乘积给出，正是这个$RC$。
:::
:::
