1857年，荷兰气象学家白贝罗（Christoph Buys Ballot）发表了一条任何水手都会用、却没有一个物理学家能解释的规则：在北半球，背风而立，低气压就在你的左手边。航海者注意到这条规则已有一个世纪，自有电报以来，风暴警报机构也都知道它。它说出了一件了不起的事：空气并不是从高压流向低压，而是*横穿*气压梯度运动，而且准确到这种程度：一个预报员只要有一张气压图，不用风速表，就能把风估计到百分之二十以内。弄懂其中的道理，需要旋转参考系的力学。这段历史从牛顿的《自然哲学的数学原理》开始，经过欧拉和拉普拉斯，到1835年的科里奥利、1856年的费雷尔，再到埃克曼（V. Walfrid Ekman）：1905年，他求解了南森（Fridtjof Nansen）观测到却无法解释的冰漂移问题。

::: proposition 水平方向的力与地转风 {#prop-geostrophic}
在旋转地球上，水平运动的运动方程为
$$
\frac{\mathrm{d}\mathbf{u}}{\mathrm{d}t} = -\frac{1}{\rho}\nabla_h p - f\,\mathbf{k}\times\mathbf{u} + \mathbf{F}, \qquad f = 2\Omega\sin\phi = 1.46\times10^{-4}\sin\phi\ \mathrm{s^{-1}},
$$
其中$f$是**科里奥利参数**：在$15^\circ$为$0.38\times10^{-4}$，在$45^\circ$为$1.03\times10^{-4}$，在极地为$1.46\times10^{-4}$。在远离赤道、边界层以上、尺度大于约$20\ \mathrm{km}$的运动中，摩擦可以忽略，加速度与两个主要项相比也很小，于是
$$
v_g = \frac{1}{\rho f}\frac{\partial p}{\partial x}, \qquad u_g = -\frac{1}{\rho f}\frac{\partial p}{\partial y},
$$
这就是**地转风**：它平行于等压线吹，在北半球低压在左；风速与气压梯度成正比，与纬度的正弦成反比。在天气尺度上，这一平衡准确到百分之几，所以地面气压图同时也是一张风图。
:::

::: proof
在以角速度$\boldsymbol\Omega$旋转的参考系中，惯性系中的加速度为$\mathbf{a}_\text{in} = \mathbf{a}_\text{rot} + 2\boldsymbol\Omega\times\mathbf{u} + \boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf{r})$。最后一项并入重力：重力是在旋转参考系中测量的，本来就包含了离心势；中间一项是科里奥利加速度。取$\boldsymbol\Omega = \Omega(0,\cos\phi,\sin\phi)$，$\mathbf{u} = (u,v,0)$，则$2\boldsymbol\Omega\times\mathbf{u}$的水平分量为$(-f v, f u)$，其中$f = 2\Omega\sin\phi$；垂直分量含$2\Omega\cos\phi\,u$，按垂直尺度与水平尺度之比是两者中较小的，在静力、薄层近似下略去。

令方程左边和摩擦为零，并以$p_x, p_y$记气压梯度，
$$
0 = -p_x/\rho + f v, \qquad 0 = -p_y/\rho - f u,
$$
即得上面那一对公式。∎

有两个推论每天都在使用。第一，地转风要求$f \ne 0$：在赤道两侧约$5^\circ$以内，这一平衡不成立，所以热带气旋不在那里形成，赤道大气要用另一套近似来描述。第二，风与气压梯度力成正比，所以地面图上等压线的疏密就是风的分布：在纬度$45^\circ$、$1000\ \mathrm{hPa}$处，每$500\ \mathrm{km}$气压相差$5\ \mathrm{hPa}$对应$10\ \mathrm{m\,s^{-1}}$的风，每$500\ \mathrm{km}$相差$2.5\ \mathrm{hPa}$对应$5\ \mathrm{m\,s^{-1}}$；深厚低压周围密集的等压线则意味着风暴级的大风。
:::
::: example 判读等压线 {#ex-isobars}
在$50^\circ\mathrm{N}$的一张地面图上，等压线每隔$5\ \mathrm{hPa}$画一条，在比例尺为$1:10\ \mathrm{million}$（一千万分之一）的图上相距$6\ \mathrm{mm}$，气压向北降低。估计地面风速和风向，以及地转风。
::: solution
实际水平距离为$6\ \mathrm{mm}\times10^7 = 60\ \mathrm{km}$，所以气压梯度为每$60\ \mathrm{km}$ $5\ \mathrm{hPa}$，即$8.3\times10^{-3}\ \mathrm{Pa\,m^{-1}}$。取$\rho = 1.2\ \mathrm{kg\,m^{-3}}$，$f = 1.12\times10^{-4}\ \mathrm{s^{-1}}$，
$$
v_g = \frac{8.3\times10^{-3}}{1.2\times1.12\times10^{-4}} = 62\ \mathrm{m\,s^{-1}}.
$$
这是极强的气压梯度，只出现在深厚气旋中风最大的部位。地面风约为地转风的$60$–$70\%$，即约$40\ \mathrm{m\,s^{-1}}$，并向低压一侧偏转约$30^\circ$、斜穿等压线，所以是西南偏西风。更常见的等压线间距为$300\ \mathrm{km}$，对应的地转风为$12\ \mathrm{m\,s^{-1}}$，$10\ \mathrm{m}$高度的风为$8\ \mathrm{m\,s^{-1}}$。

近地面风速的减小并非细枝末节：摩擦使风减速，依赖于风速的科里奥利力随之减弱，气压梯度力于是推动空气斜穿等压线流向低压。结果是：地面低压若没有高空气流在动力上维持，就会填塞；地面高压会流失空气；辐合进入低压的空气必须有去处，只能以每小时几个百帕的速率向上运动。所以低压意味着云，高压意味着蓝天。
:::
:::

## 平衡之外

::: definition 非地转运动、惯性振荡与边界层 {#def-ageostrophic}
偏离平衡的部分$\mathbf{F}_a = -f\mathbf{k}\times(\mathbf{u}-\mathbf{u}_g)$是**非地转力**，它有两方面的作用。作用在完全没有气压梯度力的气块上，它产生**惯性振荡**：气块以**惯性周期**$2\pi/f = 11.97/\sin\phi$小时绕圈运动（极地$12\ \mathrm{h}$，$45^\circ$为$17\ \mathrm{h}$，$15^\circ$为$46\ \mathrm{h}$），其轨迹是半径为$V/f$的**惯性圆**，在$45^\circ$、风速$10\ \mathrm{m\,s^{-1}}$时半径为$100\ \mathrm{km}$。在近地面，湍流摩擦应力随高度减小，使风斜穿等压线：陆地上偏转$10$–$30^\circ$，海上$5$–$10^\circ$；其上的**埃克曼层**在几百米的厚度内起同样的作用：风矢量随高度画出一条**螺线**，整层积分的非地转输送与地转风垂直，指向低压一侧（北半球在地转风左侧）。这一输送并不大，在大气中相当于每秒一米量级的穿越等压线气流，在海洋中为每秒一厘米量级。大气正是靠它使自身的旋转减弱，锋面靠它变得锐利，海洋表层也因它而沿着与驱动风成四十五度的方向运动。
:::

::: example 惯性圆与埃克曼螺线 {#ex-inertial}
北大西洋上的一艘气象船记录到：一场风暴过后、天空转晴时，风速几乎不变，风向却在$17$小时内稳定地顺转了$360^\circ$。请作出解释，并求出纬度和气块轨迹的半径。
::: solution
由周期可以确定纬度：$2\pi/f = 17\ \mathrm{h}$给出$\sin\phi = 11.97/17 = 0.70$，$\phi = 45^\circ$。这是典型的锋后惯性振荡，在夜间的海洋上看得最清楚，那时近地层与上方的空气脱离耦合；$10\ \mathrm{m}$高度的风整夜顺转，然后转回原处。夜间逆温层以上$300\ \mathrm{m}$处形成的低空急流，就是边界层中的同一现象。

风速为$12\ \mathrm{m\,s^{-1}}$时，半径为
$$
R = \frac{V}{f} = \frac{12}{1.0\times10^{-4}} = 1.2\times10^5\ \mathrm{m} = 120\ \mathrm{km}.
$$
与这样的风相联系的单位宽度埃克曼输送为$M_E = \tau/(\rho f)$。应力为$0.1\ \mathrm{N\,m^{-2}}$时，海洋中的输送为$0.1/(1025\times1.0\times10^{-4}) = 1\ \mathrm{m^2\,s^{-1}}$，分布在$100\ \mathrm{m}$厚的混合层中，相当于约$1\ \mathrm{cm\,s^{-1}}$的海流；大气中为$0.1/(1.2\times1.0\times10^{-4}) \approx 800\ \mathrm{m^2\,s^{-1}}$，分布在一千米厚的边界层中，相当于近$1\ \mathrm{m\,s^{-1}}$的穿越等压线气流。南森的冰以风速的约$2\%$漂移，方向偏于风向右侧$20$–$40^\circ$，埃克曼的理论重现了这一结果。
:::
:::

::: widget plot
f: 10*sin(0.525*sin(lat)*x) ; -10*cos(0.525*sin(lat)*x)
x: 0, 120
y: -12, 12
sliders: lat=0.785:0.15:1.5
labels: 东西向分量（m/s）; 南北向分量（m/s）
caption: 在没有气压梯度力、没有摩擦的条件下启动的$10\ \mathrm{m\,s^{-1}}$的风的两个水平分量，纬度由滑块以弧度设定。风以惯性频率旋转，在速度空间中画出一个圆，在空气中画出半径为$V/f$的惯性圆：转一整圈，在极地需要$12$小时，在$45^\circ$需要$17$小时，在$15^\circ$需要$46$小时，越接近赤道越长。锋面过后、摩擦消失的一两个夜晚里，实际空气的行为正如图中所示，随后气压场又恢复了平衡。但这种振荡是大气真正的自由模态，其频率是大气惯性重力波的最低频率：比它更慢的运动会调整到接近平衡的状态。所以大尺度大气表现得像旋转流体，天气系统的寿命也很长。
:::

## 风随高度的变化：热成风

::: proposition 热成风 {#prop-thermal-wind}
在**斜压**大气中，密度不仅取决于气压，也取决于温度，地转风随高度变化。对地转关系求垂直导数，再利用压高公式，得
$$
\frac{\partial u_g}{\partial z} = -\frac{g}{f}\frac{\partial \ln T}{\partial y}, \qquad \frac{\partial v_g}{\partial z} = \frac{g}{f}\frac{\partial \ln T}{\partial x},
$$
所以**热成风**，即两个高度上地转风的矢量差，与水平温度梯度成正比，在北半球冷空气在其左侧。对两个等压面之间的气层，
$$
\Delta V_g = \frac{g}{f}\left|\nabla_h \Delta z\right|,
$$
因此把该层的**厚度线**当作等压线来读，就能求出地转风在这一层中的变化。由此得到两条实用规则：风随高度**顺转**（顺时针转向）表示暖平流，**逆转**表示冷平流；把地面图上的等温线当作厚度线来读，就能知道急流在哪里。
:::

::: proof
由$\rho = p/(R_d T)$，把地转风写成$u_g = -(1/\rho f)\,\partial p/\partial y = -(R_dT/f)\,\partial\ln p/\partial y$。对$z$求导，并利用静力关系$\partial\ln p/\partial z = -g/(R_dT)$；略去含$(\partial T/\partial z)(\partial\ln p/\partial y)$的小项，
$$
\frac{\partial u_g}{\partial z} \approx -\frac{R_dT}{f}\frac{\partial}{\partial y}\left(-\frac{g}{R_dT}\right) = -\frac{g}{fT}\frac{\partial T}{\partial y},
$$
所以凡是温度向极地降低的地方，西风都随高度增大。∎

这些数值很大。$1\ \mathrm{K}$每$100\ \mathrm{km}$的温度梯度，即强地面斜压带上的数值，产生的切变为
$$
\frac{\partial u_g}{\partial z} = \frac{g}{f\overline{T}}\frac{\partial T}{\partial y} = \frac{9.81\times10^{-5}}{1.03\times10^{-4}\times280} = 3.4\times10^{-3}\ \mathrm{s^{-1}},
$$
即每千米$3.4\ \mathrm{m\,s^{-1}}$。从地面到对流层顶的$10\ \mathrm{km}$，就是$34\ \mathrm{m\,s^{-1}}$，这就是急流的来源：极锋急流位于对流层下部水平温度梯度最大的地带上空，其核心高度就是温度梯度消失、热成风不再叠加的高度。暖心的副热带急流则不同，它的存在是因为暖热带上空的对流层顶较高，即使没有任何地面锋面也能维持。
:::

::: example 由厚度求急流 {#ex-jet}
在一张$500\ \mathrm{hPa}$图上，$1000$–$500\ \mathrm{hPa}$厚度线呈东西走向，向北每$2000\ \mathrm{km}$减小$60\ \mathrm{dam}$。求平均温度梯度，以及从地面到$5.5\ \mathrm{km}$地转风的变化。
::: solution
厚度与气层平均温度成正比，$\Delta z = 67.4\,\overline{T}\log_{10}2 = 20.3\,\overline{T}$米，所以每$2000\ \mathrm{km}$ $60\ \mathrm{dam} = 600\ \mathrm{m}$，相当于每$2000\ \mathrm{km}$ $29.6\ \mathrm{K}$，即每$100\ \mathrm{km}$ $1.5\ \mathrm{K}$。这是一个强斜压带，与冬季北极锋两侧观测到的数值相当。

热成风为
$$
\Delta V_g = \frac{g\,\Delta T}{f\,\overline{T}\,\Delta y} = \frac{9.81\times1.48\times10^{-5}}{1.03\times10^{-4}\times260}\times5500 = 30\ \mathrm{m\,s^{-1}},
$$
方向自西向东，冷空气在北。把它加到$10\ \mathrm{m\,s^{-1}}$的地面地转风上，得到约$40\ \mathrm{m\,s^{-1}}$的$500\ \mathrm{hPa}$风；再向上算过温度梯度仍然很大的对流层上部，就得到急流轴上$50\ \mathrm{m\,s^{-1}}$的西风。所以地面图和$500\ \mathrm{hPa}$图形势相似，强度却不同；成熟气旋的地面低压位于高空槽的下游下方，而不是正下方。
:::
:::

## 大气环流

::: definition 三个环流圈，三条风带 {#def-circulation}
哈得来环流圈在**热带辐合带**中把空气向上输送，在高空向外流出，在纬度$25$–$30^\circ$附近下沉，再以**信风**的形式返回：这是一个直接热力环流，上升支潮湿多雨，下沉支干燥，所以世界上的沙漠位于$20$–$30^\circ$。费雷尔环流圈不是热机，而是由中纬度破碎的罗斯贝波强迫出来的涡旋驱动的剩余环流，它在海洋上空拖带出地面西风。极地环流圈在极锋处上升，在冰原上空下沉。在此之上还叠加着季节性的移动：热带辐合带随太阳赤纬移动$5$–$10$个纬度；在最大的几块大陆上，夏季加热使向岸的**季风**取代信风，因此印度上空的平均地面风在1月和7月方向相反。南半球几乎没有大陆，环流接近纬向，四十度和五十度纬带的**南大洋西风**环绕地球畅通无阻，驱动着南极绕极流，使南半球成为一个风暴、涌浪而没有陆地的世界。
:::

::: svg
caption: 二分点时的平均经向环流和地面风带。哈得来环流圈在热带辐合带上升，在副热带下沉；费雷尔环流圈是一个浅薄的反向环流，由冷暖气团交界处的涡旋驱动；极地环流圈浅而弱。地面风从东北信风和东南信风吹向辐合带，中纬度带吹西风，极地附近吹东风。虚线是热带辐合带，它随季节移动可达十个纬度；它若不移动，印度就会出现干旱年，秘鲁就会出现洪涝年。
<svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大气环流圈">
  <style>
    .ax { stroke: var(--ink-2); stroke-width: 1.2; fill: none; }
    .cell { stroke: var(--series-1); stroke-width: 2; fill: none; }
    .cold { stroke: var(--series-3); stroke-width: 2; fill: none; }
    .itcz { stroke: var(--ink-2); stroke-width: 1.4; fill: none; stroke-dasharray: 6 4; }
    .lab { fill: var(--ink); font-size: 12.5px; font-weight: 700; }
    .sub { fill: var(--ink-2); font-size: 11px; }
  </style>
  <line class="ax" x1="40" y1="270" x2="720" y2="270"/>
  <ellipse class="cold" cx="82" cy="244" rx="36" ry="24"/>
  <ellipse class="cold" cx="160" cy="230" rx="40" ry="38"/>
  <ellipse class="cell" cx="280" cy="204" rx="78" ry="64"/>
  <ellipse class="cell" cx="440" cy="204" rx="78" ry="64"/>
  <ellipse class="cold" cx="560" cy="230" rx="40" ry="38"/>
  <ellipse class="cold" cx="630" cy="244" rx="28" ry="24"/>
  <line class="itcz" x1="360" y1="110" x2="360" y2="270"/>
  <text class="sub" x="44" y="286">90°S</text><text class="sub" x="190" y="286">30°S</text><text class="sub" x="348" y="286">赤道</text>
  <text class="sub" x="510" y="286">30°N</text><text class="sub" x="650" y="286">90°N</text>
  <text class="lab" x="62" y="212">极地</text>
  <text class="lab" x="140" y="186">费雷尔</text>
  <text class="lab" x="246" y="132">哈得来环流圈</text>
  <text class="lab" x="406" y="132">哈得来环流圈</text>
  <text class="lab" x="540" y="186">费雷尔</text>
  <text class="lab" x="614" y="212">极地</text>
  <text class="sub" x="316" y="102">热带辐合带：多雨，静风</text>
  <text class="sub" x="150" y="326">副热带高压：沙漠</text>
  <text class="sub" x="470" y="326">副热带高压：沙漠</text>
  <text class="sub" x="60" y="306">地面风：东风 | 西风 | 信风 | 信风 | 西风 | 东风</text>
  <text class="sub" x="230" y="60">急流在锋面上空自西向东吹</text>
</svg>
:::

::: example 作为海风的季风 {#ex-monsoon}
夏季，印度次大陆的地面温度比周围海洋高$25\ \mathrm{K}$，陆地面积为$3\times10^6\ \mathrm{km^2}$。估计陆地上空最低一千米空气增暖所引起的气压下降，以及由此产生的平均气压梯度力，并把季风与海风作比较。
::: solution
若陆地上空最低一千米的空气从$300\ \mathrm{K}$增暖$25\ \mathrm{K}$，气柱膨胀，地面气压大约下降
$$
\Delta p \approx p\,\frac{\Delta T}{T}\times\frac{1\ \mathrm{km}}{8\ \mathrm{km}} = 1013\times0.083\times0.125 = 10.5\ \mathrm{hPa},
$$
其中最后一个因子是受影响部分占整个气柱质量的比例。从海洋到内陆的$1500\ \mathrm{km}$上，这相当于$7\times10^{-4}\ \mathrm{Pa\,m^{-1}}$的梯度；在纬度$20^\circ$（$f = 5\times10^{-5}$），给出$12\ \mathrm{m\,s^{-1}}$的地转风，与观测到的索马里低空急流和印度夏季风气流的强度相当。

其机制与海风相同：地面受热不均，静力作用改变气压，于是产生向岸气流。差别在于尺度和厚度：季风气流厚几千米、宽上千千米，地球自转的作用不可忽略，地转平衡成立，气流平行于海岸而不是横穿海岸。所以东非沿岸急流沿着索马里海岸吹，降雨落在迎风的西高止山脉上，而不是沿海岸分布。青藏高原夏季的地面比同高度的自由大气暖$10\ \mathrm{K}$，构成一个感热源，加强了高空反气旋和切变；正是这种切变把季风雨带组织成狭窄、持久、长达上千千米的云带，次大陆大部分的水和大部分的洪水都来自这些云带。
:::
:::

::: warning 科里奥利力与洗澡水
在纬度$45^\circ$，速度为$1\ \mathrm{m\,s^{-1}}$时的科里奥利加速度为$10^{-4}\ \mathrm{m\,s^{-2}}$；浴缸排水时约$0.1\ \mathrm{m\,s^{-1}}$的流速，对应$10^{-5}\ \mathrm{m\,s^{-2}}$，在十秒钟的排水过程中只能使水流偏移不到一毫米。浴缸里水的旋转方向由盆的形状和注水的方向决定；只有在严格控制的实验室实验中，用直径三米的水槽，静置一天后再花几个小时缓慢排水，科里奥利效应才会显现出来。同样的算术也足以驳倒“科里奥利力影响子弹飞行或高尔夫球轨迹”的说法；这笔账值得亲手算一遍，而不是听人说说。规则是：只有当运动的时间尺度比$1/f$长得多时，科里奥利项才重要，而$1/f$在$45^\circ$约为三小时。寿命只有半小时的雷暴几乎不受它影响；寿命为一天的中纬度气旋受它支配；以数十年计的大洋环流则完全由它决定。
:::

::: quiz
一个探空气球报告：风向从地面的$250^\circ$逆转到$3\ \mathrm{km}$处的$200^\circ$，风速增大。这意味着：
- [ ] 暖平流
- [x] 冷平流
- [ ] 没有温度平流
- [ ] 各层的风都是地转风
::: solution
风随高度逆转，即在北半球作逆时针转向，表示有冷空气输送过来。这里从地面到$3\ \mathrm{km}$的风矢量变化就是热成风，大致自南向北吹；冷空气在它的左侧，即西面，西南风正把它带向测站。风随高度顺转是暖平流的标志，也是暖区逼近的经典征兆；逆转则表示暖区之后跟进的冷空气，以及带来冷空气的地面低压。
:::
:::

::: history
1686年，哈雷（Edmond Halley）提出，信风是由于太阳加热热带，空气流入以补充被带走的空气而形成的。1735年，哈得来（George Hadley）在《哲学汇刊》上的一篇论文中给出了这一机制的正确形式：上升的空气受地球自转而偏转，地面的回流就是信风。所缺的动力学来自科里奥利（Gaspard-Gustave de Coriolis）和费雷尔（William Ferrel）。1835年，科里奥利在研究水轮问题时阐明了旋转参考系中的各种力；1856年，田纳西州的中学教师费雷尔认识到，同一项可以解释中纬度的西风，并提出了以他的名字命名的第二个反向环流圈。1857年的白贝罗定律是经验性的，立即派上了用场；而风是地转风这一理论认识，直到1870年代古尔德贝格（Cato Guldberg）和莫恩（Henrik Mohn）的工作才得以确立，1904年皮叶克尼斯（Vilhelm Bjerknes）的纲领则使它成为天气预报的基础。边界层要等到1905年埃克曼的论文，这项研究是因为南森的“弗拉姆”号偏离风向漂移而委托的。自由大气中的波动来自罗斯贝（Carl-Gustaf Rossby）：1939年，他用科里奥利参数随纬度的变化解释了西风带中的长波；再加上1944年在日本上空高空飞行的B-29轰炸机机组遭遇的急流，天气图有了三维的形态。
:::

## 延伸阅读

本章的方程在[[atmospheric-dynamics/equations-of-motion]]和[[atmospheric-dynamics/balanced-flow]]中有详细推导，并用来建立平衡流的层次体系；边界层及其摩擦见[[atmospheric-dynamics/boundary-layer]]；造成天气的波动见[[atmospheric-dynamics/vorticity]]和[[meteorology/fronts-cyclones]]；热带气旋的梯度风见[[meteorology/storms]]；大气环流对温室增暖的响应见[[climate-system/heat-transport]]。

::: summary 要点
- 科里奥利参数为1.46×10^-4 sinφ；在远离赤道、边界层以上，风是地转风：平行于等压线，低压在左。
- 等压线的间距就是风：在45度，每500 km相差5 hPa对应10 m/s。
- 摩擦使风减速，并使风斜穿等压线吹向低压，所以低压中空气辐合上升，高压中空气辐散下沉。
- 脱离平衡的气块作惯性圆周运动，周期为12/sinφ小时，半径为V/f；锋后的夜晚最容易看到它。
- 热成风是地转风随高度的变化，与水平温度梯度成正比：把厚度线当作等压线来读；急流就是一个10 km深的锋区的必然结果。
- 风随高度顺转表示暖平流，逆转表示冷平流。
- 大气环流由哈得来环流圈、涡旋驱动的费雷尔剩余环流和极地环流圈组成，地面风带随太阳移动，在最大的大陆上会反向。
:::

## 习题

::: exercise 科里奥利参数 {level=1 check="1.12"}
求$50^\circ\mathrm{N}$处的$f$，以$10^{-4}\ \mathrm{s^{-1}}$为单位。
::: solution
$f = 2\times7.29\times10^{-5}\times\sin 50^\circ = 1.12\times10^{-4}\ \mathrm{s^{-1}}$。（以$10^{-4}$为单位，保留两位小数：$1.12$。）
:::
:::

::: exercise 地转风 {level=1 check="3.0"}
在$55^\circ\mathrm{N}$，气压向东在$1400\ \mathrm{km}$内下降$6\ \mathrm{hPa}$。求地转风速，以$\mathrm{m\,s^{-1}}$为单位。
::: solution
$\partial p/\partial x = 600/1.4\times10^6 = 4.3\times10^{-4}\ \mathrm{Pa\,m^{-1}}$，$f = 1.19\times10^{-4}\ \mathrm{s^{-1}}$，所以
$$
v_g = \frac{4.3\times10^{-4}}{1.2\times1.19\times10^{-4}} = 3.0\ \mathrm{m\,s^{-1}},
$$
这是一股微弱的地转风，低压在东，即偏南风。（保留一位小数：$3.0$。）
:::
:::

::: exercise 惯性周期 {level=1 check="17"}
求$45^\circ$处的惯性周期，以小时为单位。
::: solution
$2\pi/f = 2\pi/1.03\times10^{-4} = 6.1\times10^4\ \mathrm{s} = 17\ \mathrm{h}$。在极地为$12\ \mathrm{h}$，恰好是半个恒星日，原因在于：在极地，地球在气块下方每天转一圈，而气块只是在空间中保持自己的方向。
:::
:::

::: exercise 惯性圆半径 {level=1 check="95"}
求$60^\circ$处$12\ \mathrm{m\,s^{-1}}$的流动的惯性圆半径，以km为单位。
::: solution
$R = V/f = 12/(1.26\times10^{-4}) = 9.5\times10^4\ \mathrm{m} = 95\ \mathrm{km}$。
:::
:::

::: exercise 热成风 {level=2 check="13"}
在$50^\circ\mathrm{N}$，一层厚$2\ \mathrm{km}$的气层，温度向北在$300\ \mathrm{km}$内升高$6\ \mathrm{K}$。求该层上下地转风的变化，以$\mathrm{m\,s^{-1}}$为单位。
::: solution
$\partial T/\partial y = 2\times10^{-5}\ \mathrm{K\,m^{-1}}$，所以$|\partial u_g/\partial z| = 9.81\times2\times10^{-5}/(1.12\times10^{-4}\times270) = 6.5\times10^{-3}\ \mathrm{s^{-1}}$，跨越$2\ \mathrm{km}$为$13\ \mathrm{m\,s^{-1}}$；由于冷空气在南，这是向东风方向的变化。（取整数：$13$。）
:::
:::

::: exercise 梯度风 {level=2 check="71"}
在$20^\circ\mathrm{N}$的一个飓风周围，梯度风平衡为旋衡平衡，$v^2/r = (1/\rho)\partial p/\partial r$。眼区半径为$15\ \mathrm{km}$，从环境到风眼气压下降$60\ \mathrm{hPa}$，求眼壁处的风速。
::: solution
取$\partial p/\partial r = 6000/1.5\times10^4 = 0.4\ \mathrm{Pa\,m^{-1}}$，$v = \sqrt{0.4\times1.5\times10^4/1.2} = 71\ \mathrm{m\,s^{-1}}$。（取整数：$71$。）这刚好达到5级飓风。计算表明，在曲率这样大的涡旋中，合适的平衡是梯度风而不是地转风：科里奥利项只贡献$fvr = 5\times10^{-5}\times70\times1.5\times10^4 = 53\ \mathrm{m^2\,s^{-2}}$，而离心项为$5000$。
:::
:::

::: exercise 埃克曼输送 {level=2 check="1.42"}
在$45^\circ$，$0.15\ \mathrm{N\,m^{-2}}$的风应力作用于海面。求单位宽度的埃克曼输送，以$\mathrm{m^2\,s^{-1}}$为单位。
::: solution
$M = \tau/(\rho f) = 0.15/(1025\times1.03\times10^{-4}) = 1.42\ \mathrm{m^2\,s^{-1}}$，方向在风向右侧$90^\circ$。分布在$100\ \mathrm{m}$厚的混合层中，相当于$1.4\ \mathrm{cm\,s^{-1}}$的海流。这就是沿岸上升流的机制：平行于海岸的风把表层水推离海岸，下方的水必须上来补充。
:::
:::

::: exercise 推导热成风 {level=3}
由压高公式和地转关系证明，两个等压面之间的热成风为$f\Delta\mathbf{V}_g = g\,\mathbf{k}\times\nabla_h\overline{T}/\overline{T}$，并用它说明：在西风急流中，地转风随高度增大，急流核心位于温度梯度消失的高度。若地面温度梯度为每$100\ \mathrm{km}$ $1\ \mathrm{K}$，并随高度线性减小到对流层顶处为零，估计极锋急流的高度。
::: solution
把厚度写成$\Delta z = (R_d/g)\overline{T}\ln(p_1/p_2)$，取其水平梯度，两个等压面之间地转风之差为$\Delta\mathbf{V}_g = (g/f)\mathbf{k}\times\nabla\Delta z = (R_d/f)\ln(p_1/p_2)\,\mathbf{k}\times\nabla\overline{T}$，这就是热成风。

地面温度梯度为$10^{-5}\ \mathrm{K\,m^{-1}}$，线性减小到$10\ \mathrm{km}$处为零，切变就从$3.5\times10^{-3}\ \mathrm{s^{-1}}$线性减小到零，所以风速按抛物线增大，在对流层顶达到最大。总增量是切变廓线下的面积，即三角形面积$\tfrac12\times3.5\times10^{-3}\times10^4 = 17.5\ \mathrm{m\,s^{-1}}$。加上$15\ \mathrm{m\,s^{-1}}$的地面地转风，得到对流层顶处$33\ \mathrm{m\,s^{-1}}$的急流核心；冬季极锋上地面温度梯度加倍，得到$50\ \mathrm{m\,s^{-1}}$。这就是观测到的急流季节变化：北半球冬季的急流比夏季强$50\%$，因为温度对比也强这么多。
:::
:::

::: exercise 信风 {level=3}
空气从副热带高压中$200\ \mathrm{hPa}$、$200\ \mathrm{K}$处下沉到地面，相当位温守恒，地面温度为$300\ \mathrm{K}$。估计空气到达地面时的相对湿度，并解释副热带为什么干燥，信风逆温为什么存在。
::: solution
从$200\ \mathrm{hPa}$下沉到$1000\ \mathrm{hPa}$，空气按干绝热增温：
$$
\Delta T = \frac{g}{c_p}z \Longrightarrow T = 200\times(1000/200)^{0.286} = 200\times1.585 = 317\ \mathrm{K},
$$
所以到达地面的空气温度为$317\ \mathrm{K}$，远高于$300\ \mathrm{K}$的地面。它在$200\ \mathrm{hPa}$、$200\ \mathrm{K}$时接近饱和，现在相对湿度降到万分之一。与边界层混合并冷却到地面温度后，相对湿度达到$30\%$的量级。

因此副热带干燥有热力学原因，而不只是动力学原因：空气先在热带辐合带降水失去水分，然后又因下沉增温$117\ \mathrm{K}$而变干。$600$–$1500\ \mathrm{m}$处的信风逆温就是这股下沉空气的底部，它是一个真正的盖子：其下的边界层潮湿且对流不稳定，其上的空气干燥而稳定；任何时刻覆盖热带三分之一面积的浅积云都被压在它下面。逆温高度决定了水汽储库的深度，从而决定了信风积云能产生多少降雨。所以对热带岛屿的降雨来说，逆温高度变化$100\ \mathrm{m}$就是一件大事。
:::
:::
