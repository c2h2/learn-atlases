在高空释放一个静止的气块，两侧存在气压差。按照牛顿第二定律，它应当从静止开始径直顺着梯度加速，半天之内就达到飓风的速度，而这与我们观测到的天气毫无相似之处。实际发生的事情更奇特：气块从不沿力所指的方向走，而是转向。它稳定地、可预测地转弯，转弯的快慢只取决于纬度，直到沿等压线而不是穿过等压线运动。地球上的每一张天气图，都是这种折中结果的分布图。原因在于行星的自转；如何从旋转参考系看待力，是气象学中影响最深远的概念。

## 力，以及自转带来的力

::: definition 大气中的真实力与视示力 {#def-forces}
密度为$\rho$的气块，单位质量受到三种**真实**力：气压梯度力$-\rho^{-1}\nabla p$、重力$\mathbf{g}$，以及分子或湍流摩擦力$\mathbf{F}$。如果在随地球以角速度$\boldsymbol{\Omega} = (0, \Omega\cos\phi, \Omega\sin\phi)$旋转的参考系中描述运动（三个分量依次为纬度$\phi$处的向东、向北和向上分量），还要加上两种**视示**力：
$$
\frac{\mathrm{d}\mathbf{v}}{\mathrm{d}t} = -\frac{1}{\rho}\nabla p - 2\boldsymbol{\Omega}\times\mathbf{v} - \boldsymbol{\Omega}\times(\boldsymbol{\Omega}\times\mathbf{r}) + \mathbf{F} + \mathbf{g},
$$
一是**科里奥利力**$-2\boldsymbol{\Omega}\times\mathbf{v}$，它与速度成正比且与速度垂直；二是**离心力**，它恒定不变，空间变化极小，与真正的引力一起并入实测的有效重力$\mathbf{g}^{\ast}$，由后者定义位势$\Phi$。$\boldsymbol{\Omega}$的垂直分量作用于水平风，它的两倍就是**科里奥利参数**：
$$
f = 2\Omega\sin\phi = 1.46\times10^{-4}\sin\phi\ \ \mathrm{s^{-1}},
$$
在$30\ ^\circ\mathrm{N}$为$7.3\times10^{-5}\ \mathrm{s^{-1}}$，在$45\ ^\circ\mathrm{N}$为$1.03\times10^{-4}\ \mathrm{s^{-1}}$，在$60\ ^\circ\mathrm{N}$为$1.26\times10^{-4}\ \mathrm{s^{-1}}$，在赤道为零。在$45\ ^\circ\mathrm{N}$，$10\ \mathrm{m\,s^{-1}}$的风每单位质量所受的水平科里奥利力为$fU = 1.0\times10^{-3}\ \mathrm{m\,s^{-2}}$。它与$g$相比很小，却恰好与$100\ \mathrm{km}$内相差$1\ \mathrm{hPa}$的水平气压梯度力相当，而这正是地面低压周围的常见梯度。地球自转不是力平衡中的小修正，而是其中的两项之一。
:::

::: example 科里奥利力与气压梯度力的比较 {#ex-coriolis-scale}
在$45\ ^\circ\mathrm{N}$，空气以$U = 10\ \mathrm{m\,s^{-1}}$穿过$|\nabla_h p| = 1\ \mathrm{hPa}$每$100\ \mathrm{km}$的气压场（$\rho = 1.2\ \mathrm{kg\,m^{-3}}$）。比较每单位质量所受的三种力。
::: solution
气压梯度力：$|\nabla p|/\rho = 100/10^{5}/1.2 = 8.3\times10^{-4}\ \mathrm{m\,s^{-2}}$。科里奥利力：$fU = 1.03\times10^{-4}\times10 = 1.0\times10^{-3}\ \mathrm{m\,s^{-2}}$。当风偏离平衡气流数$\mathrm{m\,s^{-1}}$时，地面附近的摩擦力与它们同量级。重力为$9.81\ \mathrm{m\,s^{-2}}$，大四个数量级，但它几乎完全被垂直气压梯度力抵消（即下文的静力平衡），因此风由两个大小相当的水平力决定。前两者的平衡就是地转平衡，重力在垂直方向上几乎被抵消则是静力平衡。正因为有这两种平衡，天气图才能当作力的分布图直接读出，而不必先去求解。
:::
:::

## 尺度与罗斯贝数

::: proposition 尺度分析与罗斯贝数 {#prop-ro}
用速度$U$、水平长度$L$和时间尺度$L/U$把水平动量方程无量纲化：局地加速度的量级为$U^{2}/L$，科里奥利项为$fU$，两者之比就是**罗斯贝数**：
$$
\mathrm{Ro} = \frac{U}{fL},
$$
它表示惯性作用与旋转作用之比。对大尺度大气，$U \sim 10\ \mathrm{m\,s^{-1}}$，$L \sim 1000\ \mathrm{km}$，$f \sim 10^{-4}\ \mathrm{s^{-1}}$，所以$\mathrm{Ro} \sim 0.1$：旋转起主导作用，在百分之十的精度内，气流就是气压梯度力与科里奥利力的平衡。对$U \sim 50\ \mathrm{m\,s^{-1}}$、$L \sim 100\ \mathrm{m}$的龙卷，$\mathrm{Ro} \sim 5000$：地球自转对它毫无影响，风只由径向气压梯度决定。对$L \sim 100\ \mathrm{km}$的中尺度对流系统，$\mathrm{Ro} \sim 1$：两种极限都不适用，而天气预报恰恰在这一尺度上最困难。处理任何动力学问题，首先都要计算罗斯贝数，因为它能在求解之前告诉我们方程中哪些项可以舍去。
:::

::: example 大气中的罗斯贝数 {#ex-ro}
计算下列情形的$\mathrm{Ro}$：(a) $45\ ^\circ\mathrm{N}$处的地面低压，$U = 15\ \mathrm{m\,s^{-1}}$，半径$500\ \mathrm{km}$；(b) 风速$5\ \mathrm{m\,s^{-1}}$、跨度$20\ \mathrm{km}$的海风；(c) 风速$1\ \mathrm{m\,s^{-1}}$、直径$10\ \mathrm{m}$的尾流湍涡。
::: solution
取$f = 1.03\times10^{-4}\ \mathrm{s^{-1}}$：(a) $\mathrm{Ro} = 15/(f\times5\times10^{5}) = 0.29$，旋转很重要，但紧凑的低压周围气流明显偏离地转。(b) $\mathrm{Ro} = 5/(f\times2\times10^{4}) = 2.4$，在一级近似下，海风是不受旋转影响的热力环流，旋转只在一天当中使它逐渐转向。(c) $\mathrm{Ro} = 1/(f\times10) = 10^{3}$，建筑物背后的湍涡与旋转无关。所以大气不是“一种气流”，而是多种尺度的叠加：最大的受旋转支配，近乎平衡；最小的不受旋转影响，属于湍流。数值天气预报的全部难题，就在于模式必须分辨两者之间的过渡，或者将其参数化。
:::
:::

::: widget plot
f: 1.458*sin(x*pi/180)
x: -90, 90
y: -1.5, 1.5
labels: 10^{4}f\ (\text{s}^{-1})
caption: 科里奥利参数$f = 2\Omega\sin\phi$（放大$10^{4}$倍）随纬度的变化。注意它的**反对称性**：$f$在南半球为负，所以惯性振荡的转向相反。还要注意它**在赤道为零**，因此中纬度所用的地转近似在热带失效，赤道动力学需要另一套方法。曲线的斜率$\beta = \mathrm{d}f/\mathrm{d}y = 2\Omega\cos\phi/R$在赤道最大（$2.3\times10^{-11}\ \mathrm{m^{-1}\,s^{-1}}$），在$45\ ^\circ\mathrm{N}$为$1.6\times10^{-11}\ \mathrm{m^{-1}\,s^{-1}}$，罗斯贝波之所以存在，靠的就是这个参数。
:::

## 运动方程

::: definition 原始方程组 {#def-primitive}
在$f$平面上，即在所研究区域内把$f$取作常数，**原始方程组**包括含科里奥利项的水平动量方程，它是所有业务预报模式的源头：
$$
\frac{\mathrm{d}u}{\mathrm{d}t} = -\frac{1}{\rho}\frac{\partial p}{\partial x} + fv - F_x, \qquad
\frac{\mathrm{d}v}{\mathrm{d}t} = -\frac{1}{\rho}\frac{\partial p}{\partial y} - fu - F_y,
$$
静力形式的垂直动量方程，质量连续方程（这里取不可压缩形式）：
$$
\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0,
$$
以位温表示的热力学第一定律，以及理想气体定律$p = \rho R_d T$。物质导数$\mathrm{d}/\mathrm{d}t = \partial/\partial t + u\,\partial/\partial x + v\,\partial/\partial y + w\,\partial/\partial z$表示跟随气块的变化；正是它使方程组成为非线性的，使大气成为混沌系统。使方程组闭合的静力方程将在下文导出。除了最小、垂直运动最剧烈的运动以外，它都成立，所以在大多数模式中，垂直速度是诊断量而不是预报量。
:::

::: proposition 静力平衡 {#der-hydrostatic}
考虑厚度为$\delta z$、底面积为单位面积的一层空气在垂直方向上的受力平衡：下方压力减去上方压力$(p(z) - p(z + \delta z))A$，与重量$\rho g A\,\delta z$相等。于是
$$
\frac{p(z) - p(z+\delta z)}{\rho g\,\delta z} = 1 \;\longrightarrow\; \frac{\partial p}{\partial z} = -\rho g .
$$
这是近似吗？是的，而且误差可以估算。对垂直动量方程作尺度分析：取$W \sim UH/L$，垂直加速度的量级为$UW/L = U^{2}H/L^{2}$；与天气系统有关的那部分垂直气压梯度力（其气压扰动为$\delta p/\rho \sim fUL$）的量级为$fUL/H$。略去的项与保留的项之比为$\mathrm{Ro}\,(H/L)^{2}$。对$\mathrm{Ro} \sim 0.1$、$H/L = 10\ \mathrm{km}/1000\ \mathrm{km} = 10^{-2}$的天气尺度系统，静力近似的误差约为$10^{5}$分之一。对$H/L \sim 1$、$\mathrm{Ro}$远大于$1$的深对流云，误差就绝不小了。因此对流可分辨预报和湍流边界层使用非静力模式，全球中期预报则使用静力模式。
:::

::: example 气层的厚度 {#ex-thickness}
把静力方程与理想气体定律结合并积分，得到两个等压面之间的**厚度**$H = z_2 - z_1 = R_d \bar{T} \ln(p_1/p_2)/g$。平均温度为$288\ \mathrm{K}$时，求$1000$–$900\ \mathrm{hPa}$气层的厚度，并解释为什么暖气柱的气层较厚。
::: solution
$$
H = \frac{287\times288\times\ln(1000/900)}{9.81} = \frac{287\times288\times0.105}{9.81} = 888\ \mathrm{m}.
$$
厚度与$\bar T$成正比。一个气柱若比另一个暖$3\ \mathrm{K}$，它的$900\ \mathrm{hPa}$等压面就约高$9\ \mathrm{m}$，这种差别会在整个对流层中累积起来。等压面图上看到的正是这种情形：高空脊下方是厚而暖的气层，高空槽下方是薄而冷的气层。因此，按标准大气标定的高度表在空气偏暖时读数偏低；更危险的是在空气偏冷时读数偏高，误差约为每开每千米$4\ \mathrm{m}$。
:::
:::

## 地转平衡

::: definition 地转风 {#def-geostrophic}
对罗斯贝数较小的水平、定常、无摩擦气流，动量方程简化为气压梯度力与科里奥利力的平衡：
$$
f v_g = \frac{1}{\rho}\frac{\partial p}{\partial x}, \qquad f u_g = -\frac{1}{\rho}\frac{\partial p}{\partial y}, \qquad \mathbf{v}_g = \frac{1}{\rho f}\,\mathbf{k}\times\nabla_h p .
$$
**地转风**平行于等压线，在北半球低压在其左侧，在南半球低压在其右侧；风速与气压梯度成正比，与$f$和$\rho$成反比。每$100\ \mathrm{km}$相差$1\ \mathrm{hPa}$的梯度，在$45\ ^\circ\mathrm{N}$给出$8.1\ \mathrm{m\,s^{-1}}$，在$30\ ^\circ\mathrm{N}$给出$11.4\ \mathrm{m\,s^{-1}}$，在$60\ ^\circ\mathrm{N}$给出$6.6\ \mathrm{m\,s^{-1}}$：同样的等压线分布，在副热带对应更大的风。地转平衡不是定律，而是**气流趋近的一种平衡**。若没有摩擦，从静止出发的气块会沿惯性圆绕$\mathbf{v}_g$打转；摩擦和重力波的辐射使这种打转逐渐衰减，最后只剩下$\mathbf{v}_g$。气压场一旦变化，风又会失去平衡并重新振荡。它在业务中有两种用法：由高度场读出风；或者反过来，由高度场的分布读出造成它的风。后者更难，也更有用。
:::

::: example 计算地转风 {#ex-geostrophic}
在$45\ ^\circ\mathrm{N}$，$500\ \mathrm{hPa}$高度向北每$200\ \mathrm{km}$降低$60\ \mathrm{m}$（$\bar T \approx 255\ \mathrm{K}$，所以该高度$\rho \approx 0.7\ \mathrm{kg\,m^{-3}}$；等价地，$\partial\Phi/\partial y = g\,\partial z/\partial y$）。求地转风及其方向。
::: solution
位势梯度为$|\partial\Phi/\partial y| = 9.81\times60/(2\times10^{5}) = 2.94\times10^{-3}\ \mathrm{m\,s^{-2}}$，所以
$$
V_g = \frac{1}{f}\left|\frac{\partial\Phi}{\partial y}\right| = \frac{2.94\times10^{-3}}{1.03\times10^{-4}} = 28.5\ \mathrm{m\,s^{-1}} .
$$
高度向北降低，所以梯度矢量指向南方，即高度增大的方向；$\mathbf{v}_g = f^{-1}\mathbf{k}\times\nabla\Phi$指向东方：风**来自西方**，低值区在其左侧。这就是中纬度西风急流。$30\ \mathrm{m\,s^{-1}}$的地转风在高空图上很常见，而中纬度风暴路径的全部动力学，都依赖于这种垂直结构所包含的热成风。
:::
:::

## 惯性振荡与梯度风

::: proposition 惯性运动 {#prop-inertial}
没有气压梯度时，动量方程简化为$\dot u = fv$、$\dot v = -fu$，解是以恒定速率画出的圆，即**惯性振荡**：
$$
u = U\cos ft, \qquad v = -U\sin ft,
$$
在北半球沿顺时针方向（反气旋式）旋转，周期为
$$
T_i = \frac{2\pi}{f} = \frac{12.0}{\sin\phi}\ \mathrm{h},
$$
在$45\ ^\circ\mathrm{N}$约为$17\ \mathrm{h}$，在$60\ ^\circ\mathrm{N}$约为$14\ \mathrm{h}$，在赤道为无穷大。以速度$U$运动的气块，圆周半径为$U/f$：在$45\ ^\circ\mathrm{N}$，速度为$10\ \mathrm{m\,s^{-1}}$时为$97\ \mathrm{km}$。惯性振荡并不是课堂上的虚构：观测到的海洋混合层流速变化中，近惯性流占很大一部分。日落后的夜间边界层也有这种振荡，此时摩擦减弱，风可以自由振荡，在离地几百米处形成夜间风速极大值。
:::

::: widget parametric
fx: cos(t)
fy: -sin(t)
t: 0, 2pi
caption: 从上方俯视的北半球**惯性圆**：只受科里奥利力作用的气块，以恒定速率顺时针运动，周期为$2\pi/f$。半径为$U/f$，在$45\ ^\circ\mathrm{N}$、风速$10\ \mathrm{m\,s^{-1}}$时约为$100\ \mathrm{km}$；在赤道以南，转向相反。把这个圆叠加在地转漂移上，就得到完整的无摩擦解：气块绕其平衡风打转。
:::

::: definition 梯度风 {#def-gradient}
在曲率半径为$r > 0$的弯曲气流中，气压梯度力、科里奥利力与离心加速度$V^{2}/r$的定常径向平衡，就是**梯度风**关系，低压取正号，高压取负号：
$$
fV \pm \frac{V^{2}}{r} = \frac{1}{\rho}\left|\frac{\partial p}{\partial n}\right| \equiv f V_g, \qquad V = \frac{fr}{2}\left[\sqrt{1 + \frac{4V_g}{fr}} - 1\right] \ (\text{低压}), \quad V = \frac{fr}{2}\left[1 - \sqrt{1 - \frac{4V_g}{fr}}\right]\ (\text{高压}).
$$
低压周围的风是**次地转**的，因为曲率消耗了一部分气压梯度力；高压周围的风是**超地转**的，直到反气旋解中的根号不再有实数值：当$V_g > fr/4$时，不存在定常的弯曲气流。在$45\ ^\circ\mathrm{N}$、$r = 100\ \mathrm{km}$时，这一上限是$2.6\ \mathrm{m\,s^{-1}}$。因此小范围的反气旋周围不会出现强风，副热带的大型反气旋宽阔、平缓而微弱，低压却可以又小又猛烈。飓风外围的最大风速、切断低压周围的气流，以及地面图上每一条弯曲的流线，都服从梯度风平衡。
:::

::: example 曲率修正 {#ex-gradient}
在$45\ ^\circ\mathrm{N}$，求梯度风：(a) 半径$500\ \mathrm{km}$、$V_g = 10\ \mathrm{m\,s^{-1}}$的低压；(b) 半径$100\ \mathrm{km}$、$V_g = 20\ \mathrm{m\,s^{-1}}$的低压；(c) 求$r = 100\ \mathrm{km}$时，存在定常反气旋解的最大$V_g$。
::: solution
取$f = 1.03\times10^{-4}\ \mathrm{s^{-1}}$：(a) $fr = 51.6\ \mathrm{m\,s^{-1}}$，所以$V = 25.8(\sqrt{1 + 40/51.6} - 1) = 8.6\ \mathrm{m\,s^{-1}}$，比地转风小$14\%$，修正不大。(b) $fr = 10.3$，$V = 5.15(\sqrt{1+80/10.3}-1) = 10.1\ \mathrm{m\,s^{-1}}$，只有地转风的一半：强曲率主导了平衡，按等压线间距估计的风速严重偏大。(c) 反气旋解的判别式要求$V_g \le fr/4 = 2.6\ \mathrm{m\,s^{-1}}$。由此得到实用规则：当$r \lesssim 500\ \mathrm{km}$时，必须考虑曲率修正；它总是使低压周围的风减弱，使高压周围的风增强，并在$V_g$较大时排除任何定常反气旋气流；预报模式以$50\ \mathrm{km}$尺度分辨的地面低压，完全不能用地转规则解读。
:::
:::

::: example 近惯性流 {#ex-inertial-current}
风暴过后，$45\ ^\circ\mathrm{N}$处的海洋混合层失去平衡，留下空间均匀的非地转速度$0.5\ \mathrm{m\,s^{-1}}$（风生流受摩擦衰减，没有达到地转值）。描述此后的运动，并求振荡的振幅和离平均位置的最大位移。
::: solution
以相对于地转流的非地转速度$\mathbf{u}_a$表示，动量方程为$\mathrm{d}\mathbf{u}_a/\mathrm{d}t = -f\,\mathbf{k}\times\mathbf{u}_a$：混合层在平均地转漂移之上作惯性振荡，速度振幅为$0.5\ \mathrm{m\,s^{-1}}$，周期为$2\pi/f = 17\ \mathrm{h}$。位移振幅为$u_a/f = 0.5/(1.03\times10^{-4}) = 4.9\ \mathrm{km}$：风没有任何变化，水质点却在平均位置周围游荡数千米。实测海流计记录正是如此：每次风暴之后，$17$小时周期的振荡像敲响的钟声一样持续数天。夜间低空急流的风速先超过再回落，也是同样的道理：日落时地面摩擦减弱，风变为非地转风，边界层作惯性振荡，直到早晨的摩擦再次使其衰减。
:::
:::

::: warning 科里奥利力不做功，浴缸不知道自己在哪个半球，地转风也不是实际风
有五种错误应尽早消除。**科里奥利力不做功**：它与速度垂直，只改变方向，绝不能使任何东西加速；风由气压梯度力加速，视示力只起转向作用。**排水漩涡的迷思**：浴缸排水时的旋转方向，取决于盆的形状和残余涡旋，而不取决于半球，因为浴缸自身的罗斯贝数极大；不过，大型水槽若经过精心控制并静置一天，这种说法倒确实成立。**地转风不是实际风**：在高空，实际风与地转风的差别通常在$10\%$–$20\%$以内；在地面附近，摩擦使风速降为地转风的$50\%$–$70\%$左右，并使风穿过等压线偏向低压。正是这一跨等压线分量把空气送入低压并使其抬升；如果高空辐散不把空气带走，低压很快就会被填塞。**$f$为零并不等于没有旋转**：赤道处$f = 0$，但它的向北梯度$\beta$达到最大，开尔文波等赤道波动都受它支配。热带并非不旋转，只是旋转方式不同。**平衡也不是因果关系**：等压线并不“造成”风；风场与气压场是同一个演变系统的两个方面。天气图看起来平衡，是因为不平衡很快就以重力波的形式辐射出去，并通过非地转运动得到调整。
:::

::: history
旋转参考系的运动学由**科里奥利（Gaspard-Gustave de Coriolis）**确立，他在**欧拉（Euler）**和**拉普拉斯（Laplace）**力学工作的基础上，于1835年发表了视示力的表达式；**拉普拉斯**早在18世纪70年代就已把自转的影响纳入海洋潮汐方程。**白贝罗（Christoph Buys Ballot）**于1857年总结出经验规则：在北半球背风而立，低压在左侧。这就是地转定律的通俗说法。**皮叶克尼斯（Vilhelm Bjerknes）**于1904年把天气预报重新表述为这些方程的积分问题；**罗斯贝（Carl-Gustaf Rossby）**于1939年指出行星涡度梯度的作用，并发现了以他命名的波动，使数值预报成为可以设想的事。在气象学中，**梯度风**关系由挪威人**Cato Guldberg**和**Henrik Mohn**于1876至1880年间导出。**南森（Nansen）**在“前进号”（Fram，1893—1896年）上注意到，海冰漂移偏向风向的右侧；**埃克曼（Ekman）**于1905年把它解释为旋转与摩擦的平衡。1933年，**Gustafson**和**Kullenberg**在波罗的海首次清楚地记录到惯性振荡。
:::

第一定律中的热力学项、状态方程和静力稳定度见[[atmospheric-dynamics/thermodynamics]]，湿空气形式见[[atmospheric-dynamics/moist-thermodynamics]]；推动气压梯度的辐射见[[atmospheric-dynamics/radiative-transfer]]；以这些方程为基础的涡度理论见[[atmospheric-dynamics/vorticity]]，实际天气图上的平衡流见[[atmospheric-dynamics/balanced-flow]]，摩擦与边界层见[[atmospheric-dynamics/boundary-layer]]，由它们解释的大气环流见[[atmospheric-dynamics/general-circulation]]。海洋惯性流见[[oceanography/wind-driven]]。

::: quiz
$45\ ^\circ\mathrm{N}$处有一个等压线密集且弯曲很强的地面低压。与由同一气压梯度算出的地转风相比，实际风
- [ ] 较快，因为曲率增加了离心力。
- [x] 较慢，因为在低压周围，气压梯度力有一部分用来提供向心加速度。
- [ ] 相同，地转风总是等于实际风。
- [ ] 只在夜间较快。
::: solution
在低压周围，径向平衡为$V^{2}/r + fV = fV_g$：气压梯度力既要平衡科里奥利力，又要提供向心加速度，所以$V < V_g$。对于$45\ ^\circ\mathrm{N}$处半径$100\ \mathrm{km}$、$V_g = 20\ \mathrm{m\,s^{-1}}$的低压，梯度风只有$10\ \mathrm{m\,s^{-1}}$；如果按地转规则读图，得到的风速就会大一倍。
:::
:::

::: summary
- 在旋转参考系中，水平动量方程包含科里奥利力$-f\mathbf{k}\times\mathbf{v}$，其中$f = 2\Omega\sin\phi$。对常见风速，它与常见的气压梯度力大小相当，所以旋转是首要项，不是修正项。
- 罗斯贝数$U/fL$决定适用哪种动力学：天气尺度气流中$\ll 1$（地转），中尺度$\sim 1$，对流和湍流中$\gg 1$。
- 除最小尺度以外，大气都满足静力平衡；气层厚度与平均温度成正比，所以暖气柱的等压面较高。
- 地转风平行于等压线，风速$\propto$气压梯度$/f$；它是风的平衡部分，实际风绕它作惯性振荡并逐渐趋近它。
- 从静止出发的无摩擦气块，在半径为$U/f$、周期为$2\pi/f$的惯性圆上绕地转风打转；在海洋混合层和夜间边界层中，近惯性运动十分显著。
- 曲率使低压周围的气流次地转、高压周围的气流超地转；当$V_g > fr/4$时，反气旋解不再存在，所以强反气旋风需要极大的半径。
:::

## 习题

::: exercise 科里奥利参数 {level=1 check="1.26"}
计算$60\ ^\circ\mathrm{N}$处的$f$，以$10^{-4}\ \mathrm{s^{-1}}$为单位。（保留两位小数。）
::: solution
$f = 1.46\times10^{-4}\sin 60^\circ = 1.26\times10^{-4}\ \mathrm{s^{-1}}$。$30\ ^\circ\mathrm{N}$与$60\ ^\circ\mathrm{N}$之间相差1.7倍，所以同样的气压分布，越靠近极地，风越弱。
:::
:::

::: exercise 地转风 {level=1 check="8.1"}
在$45\ ^\circ\mathrm{N}$，气压梯度为每$100\ \mathrm{km}$ $1\ \mathrm{hPa}$，$\rho = 1.2\ \mathrm{kg\,m^{-3}}$，求地转风速，以$\mathrm{m\,s^{-1}}$为单位。（填写风速。）
::: solution
$V_g = |\nabla p|/(\rho f) = 10^{-3}\ \mathrm{Pa\,m^{-1}}/(1.2\times1.03\times10^{-4}) = 8.1\ \mathrm{m\,s^{-1}}$。可以把它记作标尺：在四十五度，气压每一百千米相差1 hPa，对应风速每秒八米。
:::
:::

::: exercise 惯性周期 {level=1 check="17"}
求$45\ ^\circ\mathrm{N}$处惯性振荡的周期，以小时为单位。（精确到整小时。）
::: solution
$T = 2\pi/f = 2\pi/(1.03\times10^{-4}) = 6.1\times10^{4}\ \mathrm{s} = 17\ \mathrm{h}$。凡是日落后摩擦急剧减弱的地方，夜间风速极大值的振荡周期都接近当地的惯性周期，原因就在这里。
:::
:::

::: exercise 锋面的罗斯贝数 {level=2 check="1.8"}
$50\ ^\circ\mathrm{N}$处的锋带$U = 20\ \mathrm{m\,s^{-1}}$，$L = 100\ \mathrm{km}$。计算$\mathrm{Ro}$。（保留一位小数。）
::: solution
$f = 1.12\times10^{-4}\ \mathrm{s^{-1}}$，所以$\mathrm{Ro} = 20/(1.12\times10^{-4}\times10^{5}) = 1.8$。在横跨锋带的方向上，气流远离地转平衡。旋转仍然维持锋面的结构，但使空气抬升并形成云带的，是锋面内部的非地转环流，而经典平衡理论舍去的恰恰就是$\mathrm{Ro} \sim 1$的这一项。
:::
:::

::: exercise 低压周围的梯度风 {level=2 check="8.6"}
$45\ ^\circ\mathrm{N}$处有一个半径$500\ \mathrm{km}$的低压，$V_g = 10\ \mathrm{m\,s^{-1}}$。求梯度风，以$\mathrm{m\,s^{-1}}$为单位。（保留一位小数。）
::: solution
$V = \frac{fr}{2}\left(\sqrt{1 + 4V_g/fr}-1\right)$，其中$fr = 51.6\ \mathrm{m\,s^{-1}}$：$V = 25.8(\sqrt{1.78}-1) = 8.6\ \mathrm{m\,s^{-1}}$，比地转风小$14\%$。当$4V_g/fr$接近一，即$r \lesssim 4V_g/f \approx 400\ \mathrm{km}$时，曲率修正就变得重要。
:::
:::

::: exercise 气层厚度 {level=2 check="888"}
气层平均温度为$288\ \mathrm{K}$，求$1000$–$900\ \mathrm{hPa}$的厚度，以米为单位。（填写米数。）
::: solution
$H = R_d\bar T\ln(p_1/p_2)/g = 287\times288\times0.1054/9.81 = 888\ \mathrm{m}$。平均温度为$273\ \mathrm{K}$时，同一气层厚$842\ \mathrm{m}$；相差的$46\ \mathrm{m}$，正是高空图上显示为暖脊和冷槽的信号。
:::
:::

::: exercise 反气旋的上限 {level=3 check="2.6"}
在$45\ ^\circ\mathrm{N}$，求半径$100\ \mathrm{km}$的反气旋存在梯度风解时的地转风上限$V_g^{\max} = fr/4$，以$\mathrm{m\,s^{-1}}$为单位。（保留一位小数。）
::: solution
$V_g^{\max} = fr/4 = 1.03\times10^{-4}\times10^{5}/4 = 2.6\ \mathrm{m\,s^{-1}}$。超过这一值，反气旋的二次方程没有实根：在高压周围，气压梯度力和离心力都指向外侧，无论风速多大，科里奥利力都无法平衡它们的合力。自然界的办法是改变几何尺度：副热带大高压绵延数千千米，那里的$fr/4 \sim 65\ \mathrm{m\,s^{-1}}$，上限不再起作用。因此地球上最强的风总是聚集在气旋周围，从不出现在反气旋周围。
:::
:::

::: exercise 推导惯性圆 {level=3 check="97"}
从$\dot u = fv$、$\dot v = -fu$和$\mathbf{v}(0) = (U, 0)$出发，证明轨迹是圆，并求$45\ ^\circ\mathrm{N}$处$U = 10\ \mathrm{m\,s^{-1}}$时的半径，以km为单位。（精确到整千米。）
::: solution
求导得$\ddot u = f\dot v = -f^{2}u$，所以$u = U\cos ft$，$v = -U\sin ft$。从原点积分，$x = (U/f)\sin ft$，$y = -(U/f)(1 - \cos ft)$，这是以$(0, -U/f)$为圆心、半径$U/f$的圆，沿顺时针方向（反气旋式）运行，周期为$2\pi/f$。数值上$U/f = 10/(1.03\times10^{-4}) = 97\ \mathrm{km}$。把地转漂移$\mathbf{v}_g$加到这个解上，就得到完整的无摩擦响应：气块沿等压线打着圈前进，圈的半径随纬度升高、$f$增大而缩小，而打圈运动的平均正是地转风。大气“调整”到平衡，确切含义就在这里。
:::
:::
