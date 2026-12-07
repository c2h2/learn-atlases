把气球在毛衣上摩擦几下，它就会粘在墙上；在干燥的天气里走过尼龙地毯，手指与门把手之间会跳出一个火花。其中涉及的电荷微不足道，只有几纳库，火花的电压却可达$10\,\mathrm{kV}$，足以击穿一只未加保护的MOSFET的栅氧化层。静电学研究静止电荷及其产生的场，它解释了这两种现象，而电气工程的许多方面都依赖于它：每一个电容器和每一根电缆的电容，每一处高压设施的绝缘设计，触摸屏、喷墨打印机和静电除尘器的工作原理，以及控制晶体管的电荷分布。

本章从一条实验定律出发建立静电场。库仑定律给出两个点电荷之间的作用力；叠加原理把它推广到任意电荷分布。高斯定律是同一物理内容的等价形式，只要几何结构对称，它就能用几行算出电场，而其微分形式$\nabla\cdot\mathbf D = \rho_v$正是麦克斯韦方程组中的第一个方程。最后，电位用一个标量取代矢量场，场可以由它求导得到；电位还把场论与电路理论中的电压联系起来。物理内容在[物理图谱的静电学课程](/a/physics/lesson.php?c=electrostatics&l=coulomb)中有更深入的论述；我们通篇使用[[electromagnetics/vector-analysis]]中的矢量工具。

## 库仑定律与电场

电荷以库仑为单位。它有正负两种符号，是守恒的，并且在普通物质中以元电荷$e = 1.602\,176\,634\times10^{-19}\,\mathrm C$为单位量子化（自2019年国际单位制重新定义以来，这是一个精确值）。对静电学而言，一库仑是很大的电荷：气球上的静电荷约为$10^{-8}\,\mathrm C$量级。

::: theorem 库仑定律 {#thm-coulomb}
位于$\mathbf r_1$的点电荷$Q_1$对位于$\mathbf r_2$的点电荷$Q_2$（两者都在真空中）的作用力为

$$
\mathbf F_2 = \frac{Q_1Q_2}{4\pi\epsilon_0R_{12}^2}\,\mathbf a_{12}, \qquad \mathbf R_{12} = \mathbf r_2 - \mathbf r_1,\quad \mathbf a_{12} = \frac{\mathbf R_{12}}{R_{12}},
$$ {#eq-coulomb}

其中$\epsilon_0 = 8.854\times10^{-12}\,\mathrm{F/m}$是**真空介电常数**（真空电容率），$1/(4\pi\epsilon_0) = 8.988\times10^9\,\mathrm{m/F}$。同号电荷相斥，异号电荷相吸。
:::

这条定律是实验定律：它断言作用力沿两电荷的连线方向，与每个电荷成正比，与距离的平方成反比。平方反比关系已经被检验到了极高的精度；卡文迪什（Cavendish）首创的那类实验室检验把任何指数$2+\delta$中的$\abs{\delta}$限制在约$10^{-15}$以下。自2019年起，$\epsilon_0$是一个测量常数而不再是定义常数，但它的数值在十位有效数字内没有变化。

::: example 两个电荷之间的作用力 {#ex-force}
电荷$Q_1 = 5\,\mathrm{\mu C}$位于原点，$Q_2 = -2\,\mathrm{\mu C}$位于$(3, 4, 0)\,\mathrm{cm}$。求$Q_2$所受的力。
::: solution
$\mathbf R_{12} = 0.03\,\mathbf a_x + 0.04\,\mathbf a_y\,\mathrm m$，所以$R_{12} = 0.05\,\mathrm m$，$\mathbf a_{12} = 0.6\,\mathbf a_x + 0.8\,\mathbf a_y$。于是

$$
\frac{Q_1Q_2}{4\pi\epsilon_0R_{12}^2} = \frac{(8.988\times10^9)(5\times10^{-6})(-2\times10^{-6})}{0.05^2} = -35.95\,\mathrm N,
$$

而$\mathbf F_2 = -35.95(0.6\,\mathbf a_x + 0.8\,\mathbf a_y) = -21.6\,\mathbf a_x - 28.8\,\mathbf a_y\,\mathrm N$。负号表示力从$Q_2$指回$Q_1$：相互吸引。相距几厘米的微库级电荷之间的作用力达数十牛顿，这就是为什么除了高压设备以外，这样的电荷很少见。
:::
:::

与其讨论成对电荷之间的作用力，不如说一个电荷在整个空间中建立了一个场，而其他电荷对它们所在处的场作出响应。

::: definition 电场强度 {#def-efield}
一点处的**电场强度**$\mathbf E$，是放在该点的一个小正试探电荷所受的单位电荷的力$\mathbf E = \mathbf F/Q_t$，取试探电荷趋于零的极限（使它不扰动场源）。其单位为牛顿每库仑，等于伏特每米（$\mathrm{V/m}$）。位于$\mathbf r'$的点电荷$Q$的电场为

$$
\mathbf E(\mathbf r) = \frac{Q}{4\pi\epsilon_0\abs{\mathbf r-\mathbf r'}^2}\,\frac{\mathbf r-\mathbf r'}{\abs{\mathbf r-\mathbf r'}} .
$$ {#eq-point-field}
:::

在整个电磁学中我们都遵守这样的约定：**带撇**的坐标$\mathbf r'$表示源的位置，不带撇的坐标$\mathbf r$表示计算场的点。由于力按矢量相加，场也是如此：几个电荷的场是它们各自的场的矢量和。这个**叠加原理**之所以成立，是因为真空中的静电学方程是线性的。

::: widget vectorfield
P: (x-1)/((x-1)^2 + y^2 + 0.02)^(3/2) + q*(x+1)/((x+1)^2 + y^2 + 0.02)^(3/2)
Q: y/((x-1)^2 + y^2 + 0.02)^(3/2) + q*y/((x+1)^2 + y^2 + 0.02)^(3/2)
x: -3, 3
y: -2.5, 2.5
streamlines: true
sliders: q=-1:-2:2:0.1
caption: 由叠加原理得到的、位于$(1, 0)$的单位正电荷与位于$(-1, 0)$的电荷$q$的电场。当$q = -1$时可以看到偶极子：场线从正电荷出发，终止于负电荷。令$q = +1$：场线相互排斥，在中点出现一个**零点**（场为零）。当$q = -2$时注意，正电荷发出的场线有一部分逃逸到无穷远，其余的终止于较大的负电荷上。
:::

### 连续电荷分布

真实物体上的电荷是分散开的。我们用密度来描述它：以$\mathrm{C/m^3}$为单位的**体电荷密度**$\rho_v$，薄层或导体表面上以$\mathrm{C/m^2}$为单位的**面电荷密度**$\rho_s$，以及细导线上以$\mathrm{C/m}$为单位的**线电荷密度**$\rho_L$。每一小块电荷$\mathrm dQ = \rho_v\,\mathrm dv'$（或$\rho_s\,\mathrm dS'$，或$\rho_L\,\mathrm dl'$）都像一个点电荷那样起作用，叠加就变成了积分：

$$
\mathbf E(\mathbf r) = \int\frac{\rho_v(\mathbf r')\,(\mathbf r-\mathbf r')}{4\pi\epsilon_0\abs{\mathbf r-\mathbf r'}^3}\,\mathrm dv' .
$$ {#eq-coulomb-integral}

这是一个矢量积分：被积函数的方向随源点而变，所以实际计算中我们把它分解为直角坐标分量（参见[[electromagnetics/vector-analysis]]中的警告），并利用对称性事先看出哪些分量会抵消。

::: example 无限长线电荷的电场 {#ex-line-coulomb}
沿$z$轴的一条直线带有均匀电荷密度$\rho_L$。求到它距离为$\rho$处的$\mathbf E$。
::: solution
由对称性，电场只能依赖于$\rho$，并且不能有$\phi$分量（把直线绕其轴线旋转不改变任何东西），也不能有$z$分量（对场点上方$+z'$处的每个线元，下方$-z'$处都有一个线元，两者的$z$分量相互抵消）。所以$\mathbf E = E_\rho\,\mathbf a_\rho$，我们把场点放在$(\rho, 0, 0)$。位于$(0,0,z')$的线元$\rho_L\,\mathrm dz'$与场点相距$\sqrt{\rho^2 + z'^2}$，它贡献的径向分量为

$$
\mathrm dE_\rho = \frac{\rho_L\,\mathrm dz'}{4\pi\epsilon_0(\rho^2 + z'^2)}\cdot\frac{\rho}{\sqrt{\rho^2+z'^2}} .
$$

令$z' = \rho\tan\alpha$，则$\mathrm dz' = \rho\sec^2\alpha\,\mathrm d\alpha$，$\rho^2 + z'^2 = \rho^2\sec^2\alpha$，

$$
E_\rho = \frac{\rho_L}{4\pi\epsilon_0\rho}\int_{-\pi/2}^{\pi/2}\cos\alpha\,\mathrm d\alpha = \frac{\rho_L}{2\pi\epsilon_0\rho} .
$$ {#eq-line-field}

电场按$1/\rho$下降，比点电荷的$1/r^2$慢，因为离开得越远，对场有贡献的直线部分就越多。$1\,\mathrm{nC/m}$的线电荷在$1\,\mathrm m$处产生$18.0\,\mathrm{V/m}$的电场。
:::
:::

::: example 圆环轴线上的电场 {#ex-ring}
$xy$平面内一个以原点为中心、半径$a = 5\,\mathrm{cm}$的细圆环均匀地带有总电荷$Q = 10\,\mathrm{nC}$。求轴线上$z = 12\,\mathrm{cm}$处的$\mathbf E$，以及轴向电场最大的高度。
::: solution
圆环上的每个线元到场点$(0,0,z)$的距离都是$\sqrt{a^2+z^2}$。来自相对两侧的径向分量两两抵消，每个线元的电场有$z/\sqrt{a^2+z^2}$的比例沿$\mathbf a_z$方向。把所有线元加起来，

$$
\mathbf E = \frac{Qz}{4\pi\epsilon_0(a^2+z^2)^{3/2}}\,\mathbf a_z .
$$

在$z = 0.12\,\mathrm m$处：$a^2 + z^2 = 0.0025 + 0.0144 = 0.0169\,\mathrm{m^2}$，其$3/2$次方为$0.13^3 = 2.197\times10^{-3}\,\mathrm{m^3}$，所以

$$
E_z = \frac{(8.988\times10^9)(10\times10^{-9})(0.12)}{2.197\times10^{-3}} = 4.91\,\mathrm{kV/m} .
$$

电场在中心处为零（由对称性），在远处趋于零，所以在两者之间有一个最大值。令$\mathrm dE_z/\mathrm dz = 0$，得$(a^2+z^2) - 3z^2 = 0$，所以$z = a/\sqrt2 = 3.54\,\mathrm{cm}$，此处$E_z = 13.8\,\mathrm{kV/m}$。在远离圆环处，$z\gg a$，电场变为$Q/(4\pi\epsilon_0z^2)$：看起来像一个点电荷。
:::
:::

让圆环扩展成带电圆盘，再扩展成无限大平面，就得到又一个标准结果：面密度均匀为$\rho_s$的无限大薄层在两侧各产生大小为

$$
E = \frac{\rho_s}{2\epsilon_0}
$$ {#eq-sheet}

的均匀电场，若$\rho_s > 0$则方向背离薄层。它完全不依赖于距离。两块带相反电荷$\pm\rho_s$的平行薄层在其间产生$\rho_s/\epsilon_0$的电场，在外部产生零电场：这就是理想化的平行板电容器。

## 电通密度与高斯定律

法拉第通过实验发现：把一个带电体封闭在导体壳中时，壳上感应出的电荷与被包围的电荷等量异号，而与两者之间填充什么材料无关。这启发了一种从正电荷出发、终止于负电荷、与媒质无关的“通量”。

::: definition 电通密度 {#def-d}
在真空中，**电通密度**（或**电位移**）为$\mathbf D = \epsilon_0\mathbf E$，以$\mathrm{C/m^2}$为单位。穿过曲面$S$的**电通量**为$\Psi = \int_S\mathbf D\cdot\mathrm d\mathbf S$，以库仑为单位。在电介质中，$\mathbf D = \epsilon\mathbf E$，其中$\epsilon$是材料的介电常数（[[electromagnetics/conductors-dielectrics]]）。
:::

对点电荷$Q$，$\mathbf D = Q\,\mathbf a_r/(4\pi r^2)$，穿过以电荷为中心、任意半径的球面的总通量为$D\times4\pi r^2 = Q$。一库仑的电荷产生一库仑的通量。值得注意的是，对任何闭合曲面都是如此。

::: theorem 高斯定律 {#thm-gauss}
穿出任何闭合曲面的电通量等于其所包围的总电荷：

$$
\oint_S\mathbf D\cdot\mathrm d\mathbf S = Q_{\text{enc}} = \int_V\rho_v\,\mathrm dv .
$$ {#eq-gauss}

由散度定理（[[electromagnetics/vector-analysis#thm-divergence]]），等价的点形式为

$$
\nabla\cdot\mathbf D = \rho_v .
$$ {#eq-gauss-point}
:::

::: proof
先考虑位于原点的单个点电荷$Q$和一个任意的闭合曲面$S$。距离为$r$处的面元$\mathrm d\mathbf S$接受的通量为$\mathbf D\cdot\mathrm d\mathbf S = Q\,(\mathbf a_r\cdot\mathrm d\mathbf S)/(4\pi r^2)$。量$\mathbf a_r\cdot\mathrm d\mathbf S/r^2$就是该面元对电荷所张的**立体角**$\mathrm d\Omega$。若$S$包围电荷，它所有面元的立体角加起来是完整的$4\pi$球面度（在曲面向回折叠之处，多出来的部分符号相反而抵消），所以通量为$Q$。若$S$不包围电荷，从电荷出发的每个锥体与$S$相交偶数次且符号交替，总立体角为$0$。由叠加原理，任何分布的通量是其各个电荷元的通量之和，也就是所包围的电荷。再对任意小体积应用散度定理，对每个$V$都有$\int_V(\nabla\cdot\mathbf D - \rho_v)\,\mathrm dv = 0$，由此得[[#eq-gauss-point]]。
:::

高斯定律对每个闭合曲面都成立，但只有当对称性告诉我们$\mathbf D$的方向、并允许我们选取一个$D$在其上为常数且垂直于曲面（或与曲面相切而没有贡献）的**高斯面**时，它才是**求出**$\mathbf D$的有用工具。这样的对称性有三种：球对称（点电荷、球体）、柱对称（线电荷、同轴电缆）和平面对称（薄层、平板）。

::: algorithm 高斯定律的用法 {#alg-gauss}
1. 识别对称性，推断$\mathbf D$的方向以及它所依赖的坐标。
2. 选取一个经过场点的闭合曲面，使其上的$\mathbf D\cdot\mathrm d\mathbf S$要么等于$D\,\mathrm dS$且$D$为常数，要么为零。
3. 计算所包围的电荷$Q_{\text{enc}}$。
4. 由$D\times(\text{其上 } \mathbf D\parallel\mathrm d\mathbf S \text{ 的面积}) = Q_{\text{enc}}$解出$D$，再求$\mathbf E = \mathbf D/\epsilon_0$。
:::

::: example 非均匀带电球 {#ex-gauss-sphere}
半径为$a$的球内有电荷密度$\rho_v = \rho_0\,r/a$（球外为零）。求各处的$\mathbf D$，并用$\nabla\cdot\mathbf D = \rho_v$检验结果。
::: solution
电荷分布只依赖于$r$，所以$\mathbf D = D_r(r)\,\mathbf a_r$。取半径为$r$的球面作为高斯面；穿过它的通量为$4\pi r^2D_r$。

**内部**（$r < a$）：

$$
Q_{\text{enc}} = \int_0^r\frac{\rho_0r'}{a}\,4\pi r'^2\,\mathrm dr' = \frac{\pi\rho_0r^4}{a}, \qquad D_r = \frac{Q_{\text{enc}}}{4\pi r^2} = \frac{\rho_0r^2}{4a} .
$$

**外部**（$r > a$）：全部电荷$Q = \pi\rho_0a^3$都被包围，$D_r = \rho_0a^3/(4r^2)$，即位于球心的点电荷$Q$的场。

两个表达式在$r = a$处一致（都给出$\rho_0a/4$），这是必然的，因为那里没有面电荷。**检验：**在内部，$\nabla\cdot\mathbf D = r^{-2}\,\partial(r^2\cdot\rho_0r^2/(4a))/\partial r = r^{-2}\cdot\rho_0r^3/a = \rho_0r/a = \rho_v$；在外部，$r^2D_r$为常数，所以散度为零。两者都正确。
:::
:::

::: widget plot
f: if(x < 1, x^2/4, 1/(4x^2)); if(x < 1, x/3, 1/(3x^2))
x: 0, 3
y: 0, 0.4
labels: \rho_v \propto r; \rho_v\ \text{均匀}
vlines: 1
caption: [[#ex-gauss-sphere]]中非均匀带电球的径向电通密度$D_r$（以$\rho_0a$为单位）随$r/a$的变化，并与峰值密度同为$\rho_0$的均匀带电球比较。在内部，$D_r$按$r^2$或$r$增长；在外部，两者都按$1/r^2$下降，即点电荷的规律。$r = a$处的折点是真实的：$D_r$连续，但在电荷密度跃变之处其斜率跃变。
:::

::: example 同轴电缆 {#ex-coax}
一根同轴电缆的内导体半径为$a$，外导体的内半径为$b$。内导体表面每单位长度带电荷$+\rho_L$，外导体带$-\rho_L$。求各区域中的$\mathbf E$。
::: solution
对称性是柱对称：$\mathbf D = D_\rho(\rho)\,\mathbf a_\rho$。取一个与电缆同轴、半径为$\rho$、长为$L$的闭合圆柱面作为高斯面。它的两个端面没有贡献（$\mathbf D$与之平行），侧面贡献$2\pi\rho LD_\rho$。

- $\rho < a$：不包围任何电荷（导体上的电荷分布在其表面；见[[electromagnetics/conductors-dielectrics]]），所以$\mathbf E = \mathbf 0$。
- $a < \rho < b$：$Q_{\text{enc}} = \rho_LL$，所以$D_\rho = \rho_L/(2\pi\rho)$，$\mathbf E = \dfrac{\rho_L}{2\pi\epsilon_0\rho}\,\mathbf a_\rho$，一行就得到了线电荷的电场[[#eq-line-field]]。
- $\rho > b$：$Q_{\text{enc}} = \rho_LL - \rho_LL = 0$，所以$\mathbf E = \mathbf 0$。

电场被限制在两导体之间的空间里。这种**自屏蔽**特性正是同轴电缆被用于既不能向外辐射、又不能拾取干扰的信号的原因。
:::
:::

::: warning 高斯定律总成立，却很少帮得上忙
高斯面必须是闭合的，而高斯定律给出的是**总**通量，而不是电场。若电荷没有对称性（有限长线电荷、方形平板、两个点电荷），$\mathbf D$在你可能选取的每个曲面上都会变化，积分无法“拆开”成$D$乘以面积。这时必须使用库仑积分[[#eq-coulomb-integral]]、电位或数值方法。除非电场确实是球对称的，否则不要用$4\pi r^2$去除所包围的电荷。
:::

::: quiz
一个点电荷$Q$位于立方体的中心。穿过一个面的电通量是多少？
- [ ] $Q$
- [x] $Q/6$
- [ ] $Q/(4\pi)$
- [ ] 无法求出，因为$\mathbf D$在一个面上不是常数。
::: solution
由高斯定律，穿过闭合立方体的总通量为$Q$；由对称性，六个面中的每一个得到相同的份额，所以每个面得到$Q/6$。高斯定律不能给出面上某一点的$\mathbf D$（它在那里不是常数），但对称性仍然给出了通量。
:::
:::

## 电位

逆着电场移动电荷需要做功。由于静电场具有一个特殊的性质——这个功只依赖于电荷的起点和终点——我们可以给每一点指定一个数，即电位。

::: definition 电位差与电位 {#def-potential}
点$A$与点$B$之间的**电位差**$V_{AB}$，是外力逆着电场把试探电荷从$B$移到$A$时对单位电荷所做的功：

$$
V_{AB} = V_A - V_B = -\int_B^A\mathbf E\cdot\mathrm d\mathbf l ,
$$ {#eq-vab}

以伏特（焦耳每库仑）为单位。**电位**$V(\mathbf r)$是$\mathbf r$与一个选定的零电位参考点之间的电位差；对有界的电荷分布，参考点通常取在无穷远，在电路中则取为地。
:::

只有当积分与路径无关时，这个定义才有意义。对点电荷，沿任何路径都有$\mathbf E\cdot\mathrm d\mathbf l = \dfrac{Q}{4\pi\epsilon_0r^2}\,\mathrm dr$，因为只有$\mathrm d\mathbf l$的径向部分有贡献，所以

$$
V_{AB} = -\int_{r_B}^{r_A}\frac{Q}{4\pi\epsilon_0r^2}\,\mathrm dr = \frac{Q}{4\pi\epsilon_0}\left(\frac1{r_A} - \frac1{r_B}\right),
$$

它只依赖于端点。以无穷远为参考点，**点电荷的电位**为$V = Q/(4\pi\epsilon_0r)$。由叠加原理，这可以推广到任何静电荷分布。

::: theorem 静电场是保守场 {#thm-conservative}
对任何静电荷分布，

$$
\oint_C\mathbf E\cdot\mathrm d\mathbf l = 0 \quad\text{对每条闭合路径 } C, \qquad\text{等价地}\qquad \nabla\times\mathbf E = \mathbf 0 \quad\text{且}\quad \mathbf E = -\nabla V,
$$ {#eq-conservative}

其中以无穷远为参考点时，电荷分布的电位为

$$
V(\mathbf r) = \int\frac{\rho_v(\mathbf r')}{4\pi\epsilon_0\abs{\mathbf r-\mathbf r'}}\,\mathrm dv' .
$$ {#eq-v-integral}
:::

::: proof
对单个点电荷，如刚才所示，两点之间的曲线积分只依赖于它们到电荷的距离，所以沿回到起始距离的闭合路径的积分为零。电荷分布的场是点电荷场的叠加，而曲线积分是线性的，所以总场的闭合路径积分也为零。由斯托克斯定理（[[electromagnetics/vector-analysis#thm-stokes]]），绕每个小回路的环量为零意味着旋度为零。用[[#eq-vab]]以固定参考点定义$V$，则沿一小步$V$的变化为$\mathrm dV = -\mathbf E\cdot\mathrm d\mathbf l$；对每个$\mathrm d\mathbf l$与$\mathrm dV = \nabla V\cdot\mathrm d\mathbf l$（[[electromagnetics/vector-analysis#def-gradient]]）比较，即得$\mathbf E = -\nabla V$。积分[[#eq-v-integral]]是点电荷电位的叠加。
:::

标量积分[[#eq-v-integral]]通常比矢量积分[[#eq-coulomb-integral]]容易得多：无需分解分量。先求$V$，再求导。基尔霍夫电压定律就是把[[#eq-conservative]]用于电路：沿任何回路的电压之和为零，因为电场是保守的。（我们将在[[electromagnetics/induction-inductance]]中看到，变化的磁场会破坏这一点，KVL也随之失效。）

::: example 点电荷电场中的功 {#ex-work}
电荷$Q = 1\,\mathrm{nC}$固定在原点。把电荷$q = 3\,\mathrm{nC}$从$r = 0.5\,\mathrm m$移到$r = 0.2\,\mathrm m$需要做多少功？
::: solution
终点$A$（$r_A = 0.2\,\mathrm m$）与起点$B$（$r_B = 0.5\,\mathrm m$）之间的电位差为

$$
V_{AB} = \frac{Q}{4\pi\epsilon_0}\left(\frac1{0.2} - \frac1{0.5}\right) = (8.988\times10^9)(10^{-9})(5 - 2) = 26.96\,\mathrm V .
$$

功为$W = qV_{AB} = (3\times10^{-9})(26.96) = 8.09\times10^{-8}\,\mathrm J = 80.9\,\mathrm{nJ}$，为正值，因为我们把同号电荷推到一起。路径无关紧要：径直推进与绕圈螺旋前进代价相同。
:::
:::

::: widget contour
f: ln(((x + 1)^2 + y^2 + 0.001)/((x - 1)^2 + y^2 + 0.001)) + k*y
x: -3, 3
y: -2.5, 2.5
levels: 20
gradient: true
point: 0, 1
sliders: k=0:-1:1:0.1
caption: 位于$x = 1$的线电荷$+\rho_L$与位于$x = -1$的线电荷$-\rho_L$这两条平行线电荷的等位线（电位$\propto\ln(\rho_-/\rho_+)$，任意单位），即双线传输线的横截面。等位线是圆，这就是一对圆导线可以被精确分析的原因。滑块$k$叠加一个沿$-\mathbf a_y$的均匀电场：观察叠加外场时这些圆如何变形。
:::

### 电偶极子

相距一小段距离$d$的两个等量异号电荷$\pm Q$构成一个**电偶极子**，其**偶极矩**$\mathbf p = Q\mathbf d$从$-Q$指向$+Q$。分子、电介质中被极化的原子以及小天线都表现为偶极子。把偶极子放在原点并沿$\mathbf a_z$方向，在距离$r\gg d$的点处电位为

$$
V = \frac{Q}{4\pi\epsilon_0}\left(\frac1{r_+} - \frac1{r_-}\right) \approx \frac{Q\,d\cos\theta}{4\pi\epsilon_0r^2} = \frac{\mathbf p\cdot\mathbf a_r}{4\pi\epsilon_0r^2},
$$ {#eq-dipole}

因为$r_- - r_+ \approx d\cos\theta$且$r_+r_-\approx r^2$。在球坐标系中取梯度，

$$
\mathbf E = \frac{p}{4\pi\epsilon_0r^3}\bigl(2\cos\theta\,\mathbf a_r + \sin\theta\,\mathbf a_\theta\bigr).
$$

偶极子的电位按$1/r^2$下降，电场按$1/r^3$下降，比单个电荷下降得快，因为在远处两个电荷几乎相互抵消。

::: example 高压同轴导体的设计 {#ex-coax-design}
一个圆柱形高压套管的外圆筒接地，内半径为$b = 10\,\mathrm{mm}$，内导体电位为$V_0 = 10\,\mathrm{kV}$，两者之间是空气。空气在大约$3\,\mathrm{MV/m}$时击穿。选择内导体半径$a$使峰值电场最小，并检查设计是否安全。
::: solution
由[[#ex-coax]]，$E = \rho_L/(2\pi\epsilon_0\rho)$。两导体之间的电压为

$$
V_0 = -\int_b^a\frac{\rho_L}{2\pi\epsilon_0\rho}\,\mathrm d\rho = \frac{\rho_L}{2\pi\epsilon_0}\ln\frac ba ,
$$

所以$\rho_L/(2\pi\epsilon_0) = V_0/\ln(b/a)$，$E(\rho) = V_0/(\rho\ln(b/a))$。电场在内导体表面最大：

$$
E_{\max} = \frac{V_0}{a\ln(b/a)} .
$$

很细的内导线会使电场集中（$a\to0$）；很粗的内导体则几乎不留间隙（$\ln(b/a)\to0$）。在两者之间，通过使$f(a) = a\ln(b/a)$最大来使$E_{\max}$最小：$f'(a) = \ln(b/a) - 1 = 0$，所以$\ln(b/a) = 1$，

$$
a = \frac be = \frac{10}{2.718} = 3.68\,\mathrm{mm}, \qquad E_{\max} = \frac{V_0}{a} = \frac{eV_0}{b} = \frac{2.718\times10^4}{0.01} = 2.72\,\mathrm{MV/m} .
$$

这只比击穿场强低约$10\,\%$，对实际设计来说裕量太小（湿度、表面粗糙度和海拔都会降低击穿强度）。工程师会增大$b$，改用强度更高的固体或气体绝缘（几个大气压下的六氟化硫能耐受远超$10\,\mathrm{MV/m}$的场强），或降低额定电压。作为比较，$a = 1\,\mathrm{mm}$给出$E_{\max} = 4.34\,\mathrm{MV/m}$，将会发生电弧。
:::
:::

::: quiz
在某点电位为零。关于那里的电场你能说什么？
- [ ] 它必定为零。
- [x] 它可以是任何值；电位为零并不能说明该点的电场。
- [ ] 它必须指向较低的电位，所以$V$不可能为零。
- [ ] 只有当参考点在无穷远时它才为零。
::: solution
电场是$V$的负梯度，它取决于$V$在附近如何变化，而不取决于$V$在该点的值。在$+Q$与$-Q$的中点，电位为零但电场很大，从$+Q$指向$-Q$；在两个相等的电荷$+Q$的中点，电场为零但电位不为零。此外，$V$的值还依赖于参考点的任意选取，而$\mathbf E$则不然。
:::
:::

::: application 静电放电
走过地毯的人可能带电到$10$–$15\,\mathrm{kV}$。人体的电容约为$100\,\mathrm{pF}$量级，所以储存的能量$\tfrac12CV^2$约为$5$–$11\,\mathrm{mJ}$，在一个持续约$100\,\mathrm{ns}$量级、峰值电流达数安培的火花中释放。MOSFET的薄栅氧化层在几伏时就会击穿，这就是为什么集成电路的每个引脚上都有保护二极管，并按照 JEDEC/ESDA JS-001 的人体模型和 IEC 61000-4-2 的系统级测试等标准进行测试，也是为什么生产线使用接地腕带和导电地板。
:::

::: history
库仑（Charles-Augustin de Coulomb）于1785年向法国科学院报告了他用扭秤测量电斥力的结果，而卡文迪什（Henry Cavendish）早在18世纪70年代就已用一个更精确的同心球零示实验确立了平方反比定律，但他从未发表；麦克斯韦于1879年整理了他的笔记。这条定律的通量形式归功于高斯（Carl Friedrich Gauss），他在1835年表述了它，但直到他去世后的1867年才发表。法拉第（Michael Faraday）1843年的冰桶实验表明，包围导体上感应出的电荷等于被包围的电荷，这一观察正是电位移通量概念的来源。位函数最初由拉格朗日（Lagrange）和拉普拉斯（Laplace）为引力引入；格林（George Green）在其1828年自费出版的《论文》（*Essay*）中为它命名，并在电学中系统地使用它。
:::

## 后续内容

真空中电荷的静电场是电磁学的第一块内容。在[[electromagnetics/conductors-dielectrics]]中，电荷在导体中移动并使电介质极化，本章的电场与电位给出真实结构的电容与储能。在[[electromagnetics/boundary-value-problems]]中，我们把$\nabla\cdot\mathbf D = \rho_v$和$\mathbf E = -\nabla V$变成泊松方程；当电荷事先未知而电极的电位已知时，就可以求解它。形式为[[#eq-gauss-point]]的高斯定律是[[electromagnetics/maxwells-equations]]中的第一个，当场随时间变化时它依然原样成立。

::: summary
- 库仑定律[[#eq-coulomb]]给出点电荷之间的平方反比作用力；其中$1/(4\pi\epsilon_0) = 8.988\times10^9\,\mathrm{m/F}$。
- 电场$\mathbf E$（以$\mathrm{V/m}$为单位）是单位电荷所受的力；电荷分布的场由叠加原理得到，即对源点的积分。
- 标准电场：点电荷$Q/(4\pi\epsilon_0r^2)$，无限长线电荷$\rho_L/(2\pi\epsilon_0\rho)$，无限大面电荷$\rho_s/(2\epsilon_0)$。
- 高斯定律$\oint\mathbf D\cdot\mathrm d\mathbf S = Q_{\text{enc}}$，即$\nabla\cdot\mathbf D = \rho_v$，总是成立；只有在球对称、柱对称或平面对称时，它才能直接给出$\mathbf D$。
- 静电场是保守场：$\nabla\times\mathbf E = \mathbf 0$，$\mathbf E = -\nabla V$，且$V_{AB} = -\int_B^A\mathbf E\cdot\mathrm d\mathbf l$与路径无关；这是KVL的基础。
- 标量电位积分通常比矢量电场积分容易：先求$V$，再求导。
- 在同轴结构中$E_{\max} = V_0/(a\ln(b/a))$，在$b/a = e$时取得最小值。
:::

## 习题

::: exercise 两个纳库电荷 {level=1 check="1e-18/(4*pi*8.854187817e-12*1e-4)"}
求空气中相距$1\,\mathrm{cm}$、各带$1\,\mathrm{nC}$的两个电荷之间作用力的大小，以牛顿为单位。
::: solution
$F = (8.988\times10^9)(10^{-9})^2/(0.01)^2 = 8.99\times10^{-5}\,\mathrm N$，约为$9\,\mathrm{mg}$质量所受的重力。
:::
:::

::: exercise 线电荷的电场 {level=1 check="2e-9/(2*pi*8.854187817e-12*0.5)"}
一根无限长导线带电$2\,\mathrm{nC/m}$。求距离它$50\,\mathrm{cm}$处的电场大小，以$\mathrm{V/m}$为单位。
::: solution
由[[#eq-line-field]]，$E = \rho_L/(2\pi\epsilon_0\rho) = 2\times10^{-9}/(2\pi\times8.854\times10^{-12}\times0.5) = 71.9\,\mathrm{V/m}$。
:::
:::

::: exercise 带电平面 {level=1 check="1e-6/(2*8.854187817e-12)"}
一块大的平板带电$\rho_s = 1\,\mathrm{\mu C/m^2}$。其附近的电场大小是多少（以$\mathrm{V/m}$为单位）？
::: solution
$E = \rho_s/(2\epsilon_0) = 10^{-6}/(1.771\times10^{-11}) = 5.65\times10^4\,\mathrm{V/m} = 56.5\,\mathrm{kV/m}$，两侧都是如此，方向背离平板。
:::
:::

::: exercise 正方形中心的电位 {level=2 check="2*1e-9/(4*pi*8.854187817e-12*sqrt(2)/2)"}
边长为$1\,\mathrm m$的正方形的三个顶点上各有电荷$+1\,\mathrm{nC}$，第四个顶点上有$-1\,\mathrm{nC}$。以无穷远为零电位，求中心处的电位，以伏特为单位。
::: solution
每个顶点到中心的距离都是$\sqrt2/2 = 0.7071\,\mathrm m$。电位按标量相加：$V = (8.988\times10^9)(1 + 1 + 1 - 1)\times10^{-9}/0.7071 = 25.4\,\mathrm V$。（中心处的电场不为零：一条对角线上的两个正电荷相互抵消，但另一条对角线上的正电荷与负电荷的场相加。）
:::
:::

::: exercise 均匀带电圆柱 {level=2}
一个半径为$a$的无限长圆柱内有均匀体电荷密度$\rho_0$。用高斯定律求内部和外部的$\mathbf E$，并在两个区域中验证$\nabla\cdot\mathbf D = \rho_v$。
::: solution
取半径为$\rho$、长为$L$的同轴高斯圆柱面。在内部，$Q_{\text{enc}} = \rho_0\pi\rho^2L$，所以$2\pi\rho LD_\rho = \rho_0\pi\rho^2L$，$D_\rho = \rho_0\rho/2$，$\mathbf E = (\rho_0\rho/2\epsilon_0)\,\mathbf a_\rho$。在外部，$Q_{\text{enc}} = \rho_0\pi a^2L$，$D_\rho = \rho_0a^2/(2\rho)$，即线电荷$\rho_L = \rho_0\pi a^2$的场。检验：在内部，$\rho^{-1}\partial(\rho\cdot\rho_0\rho/2)/\partial\rho = \rho_0$；在外部，$\rho D_\rho$为常数，所以散度为$0$。
:::
:::

::: exercise 圆盘轴线上的场 {level=2 check="10e-9/(2*8.854187817e-12)*(1 - 1/sqrt(2))"}
平面$z = 0$内半径为$a$的圆盘带有均匀面电荷$\rho_s$。证明在其轴线上$z > 0$处$V = \dfrac{\rho_s}{2\epsilon_0}\left(\sqrt{z^2+a^2} - z\right)$，求$E_z$，并对$\rho_s = 10\,\mathrm{nC/m^2}$、$a = 10\,\mathrm{cm}$、$z = 10\,\mathrm{cm}$计算$E_z$，以$\mathrm{V/m}$为单位。
::: hint
把圆盘分成半径为$\rho'$、宽为$\mathrm d\rho'$的圆环；圆环上每一点的距离都是$\sqrt{z^2+\rho'^2}$。
:::
::: solution
一个圆环带电$\mathrm dQ = \rho_s2\pi\rho'\,\mathrm d\rho'$，所以

$$
V = \int_0^a\frac{\rho_s2\pi\rho'\,\mathrm d\rho'}{4\pi\epsilon_0\sqrt{z^2+\rho'^2}} = \frac{\rho_s}{2\epsilon_0}\Bigl[\sqrt{z^2+\rho'^2}\Bigr]_0^a = \frac{\rho_s}{2\epsilon_0}\left(\sqrt{z^2+a^2} - z\right).
$$

由对称性，轴线上的$\mathbf E$沿$\mathbf a_z$方向，$E_z = -\partial V/\partial z = \dfrac{\rho_s}{2\epsilon_0}\left(1 - \dfrac{z}{\sqrt{z^2+a^2}}\right)$。（这里之所以可以沿轴线对$V$求导，只是因为对称性已经保证了轴线上$E_x = E_y = 0$。）数值上$\rho_s/(2\epsilon_0) = 564.7\,\mathrm{V/m}$，$1 - 1/\sqrt2 = 0.2929$，所以$E_z = 165\,\mathrm{V/m}$。当$a\to\infty$时，结果趋于薄层的电场[[#eq-sheet]]。
:::
:::

::: exercise 由电位求电荷密度 {level=2 check="-8*8.854187817e-12"}
在一个真空区域中，电位为$V = 2x^2y - 5z$伏（坐标以米计）。求$(1, 2, 0)$处的$\mathbf E$和体电荷密度（以$\mathrm{C/m^3}$为单位）。
::: solution
$\mathbf E = -\nabla V = -4xy\,\mathbf a_x - 2x^2\,\mathbf a_y + 5\,\mathbf a_z$，在$(1,2,0)$处为$-8\,\mathbf a_x - 2\,\mathbf a_y + 5\,\mathbf a_z\,\mathrm{V/m}$。于是在该点$\rho_v = \nabla\cdot\mathbf D = \epsilon_0\nabla\cdot\mathbf E = \epsilon_0(-4y) = -8\epsilon_0 = -7.08\times10^{-11}\,\mathrm{C/m^3}$。
:::
:::

::: exercise 有限长线电荷 {level=3 check="1e-9/(2*pi*8.854187817e-12*1)/sqrt(2)"}
沿$z$轴从$-L/2$到$L/2$、长为$L$的直线段带有均匀密度$\rho_L$。证明在其垂直平分线上距离为$\rho$处

$$
E_\rho = \frac{\rho_L}{2\pi\epsilon_0\rho}\,\frac{L/2}{\sqrt{\rho^2 + (L/2)^2}} ,
$$

并对$\rho_L = 1\,\mathrm{nC/m}$、$L = 2\,\mathrm m$、$\rho = 1\,\mathrm m$计算其值，以$\mathrm{V/m}$为单位。检验极限$L\to\infty$和$L\ll\rho$。
::: hint
重复[[#ex-line-coulomb]]的做法，只是$\alpha$的积分限为$\pm\alpha_0$，其中$\tan\alpha_0 = L/(2\rho)$。
:::
::: solution
与[[#ex-line-coulomb]]相同，$E_\rho = \dfrac{\rho_L}{4\pi\epsilon_0\rho}\displaystyle\int_{-\alpha_0}^{\alpha_0}\cos\alpha\,\mathrm d\alpha = \dfrac{\rho_L}{2\pi\epsilon_0\rho}\sin\alpha_0$，而$\sin\alpha_0 = (L/2)/\sqrt{\rho^2 + (L/2)^2}$。数值上$\rho_L/(2\pi\epsilon_0\rho) = 17.98\,\mathrm{V/m}$，$\sin\alpha_0 = 1/\sqrt2$，所以$E_\rho = 12.7\,\mathrm{V/m}$。当$L\to\infty$时，$\sin\alpha_0\to1$，回到[[#eq-line-field]]。当$L\ll\rho$时，$\sin\alpha_0\approx L/(2\rho)$，$E_\rho\approx\rho_LL/(4\pi\epsilon_0\rho^2)$，即点电荷$Q = \rho_LL$的场。
:::
:::

::: exercise 偶极子的电场 {level=3}
从位于$z = d/2$的$+Q$与位于$z = -d/2$的$-Q$的精确电位出发，推导$r\gg d$时的[[#eq-dipole]]以及偶极子的电场。在什么角度$\theta$处偶极子的电场垂直于径矢？那里的电场指向哪个方向？
::: hint
把$r_\pm = \sqrt{r^2 \mp rd\cos\theta + d^2/4}$展开到$d/r$的一阶。
:::
::: solution
由余弦定理，$r_\pm^2 = r^2 \mp rd\cos\theta + d^2/4$，所以到一阶，$1/r_\pm \approx (1/r)(1 \pm (d/2r)\cos\theta)$。于是$1/r_+ - 1/r_- \approx d\cos\theta/r^2$，$V\approx Qd\cos\theta/(4\pi\epsilon_0r^2)$。取梯度得$E_r = -\partial V/\partial r = 2p\cos\theta/(4\pi\epsilon_0r^3)$，$E_\theta = -r^{-1}\partial V/\partial\theta = p\sin\theta/(4\pi\epsilon_0r^3)$。电场在$E_r = 0$处垂直于$\mathbf a_r$，即$\theta = 90^\circ$，在赤道面内。那里$\mathbf E = p/(4\pi\epsilon_0r^3)\,\mathbf a_\theta$，而在$\theta = 90^\circ$处$\mathbf a_\theta = -\mathbf a_z$，所以电场方向与$\mathbf p$相反，从$+Q$一侧指向$-Q$一侧，平行于偶极子的轴线。
:::
:::
