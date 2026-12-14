位于$100\ \mathrm{km}$高度的卡门线，是国际上约定的太空起点。这个高度只有地球半径的$1.6\%$。如果把地球缩成一个篮球，到这条线为止的大气就是两毫米厚的一层皮；你闻过的气味、吸过的空气、淋过的雨、见过的闪电，全都发生在这层皮最底下的几公里内。空气质量的一半在$5.5\ \mathrm{km}$以下；$8.8\ \mathrm{km}$高的珠穆朗玛峰顶，下面压着三分之二的空气；在$11\ \mathrm{km}$巡航的客机，按质量算处在对流层最上面的十分之一里，那里的气压是海平面的四分之一，气温$-55\ ^\circ\mathrm{C}$。

本章讲这层皮由什么构成、怎样排列：它的化学成分，气压随高度的下降，按温度升降划分的各层，以及使这一切都能计算的两三个方程。本课程后面的内容都以此为基础：在可算出的高度上形成的云，从可算出的不稳定中获取能量的风暴，以及因地球自转而沿等压线吹的风。

## 空气是什么

::: definition 成分 {#def-composition}
约$100\ \mathrm{km}$以下的干空气是比例恒定的机械混合气体：氮$78.08\%$，氧$20.95\%$，氩$0.93\%$，二氧化碳$0.042\%$（当今大气中为$420\ \mathrm{ppm}$，每年约增加$2.5\ \mathrm{ppm}$），另有痕量的氖、氦、甲烷、氪、氢和臭氧。平均摩尔质量为$28.97\ \mathrm{g\,mol^{-1}}$。水汽是可变成分，从南极寒冬的$0.01\%$到热带的$4\%$；水的摩尔质量是$18$，所以**在相同的气压和温度下，湿空气比干空气轻**，本课程中的每一种风、每一种云都受这一点影响。在约$100\ \mathrm{km}$以上，湍流混合停止，进入**非均质层**，各种气体按各自的标高分布，密度廓线互不相同，所以$200\ \mathrm{km}$处以原子氧为主，约$1000\ \mathrm{km}$以上先以氦为主，再往上以氢为主。
:::

::: example 一口气里有什么？ {#ex-breath}
一次平静呼吸的体积为$500\ \mathrm{cm^3}$，处于$1013\ \mathrm{hPa}$、$20\ ^\circ\mathrm{C}$。求其中的分子数、体积分数为$420\ \mathrm{ppm}$的二氧化碳的质量，以及分子的平均自由程。空气分子直径取$0.37\ \mathrm{nm}$。
::: solution
$$
n = \frac{PV}{RT} = \frac{101{,}325\times5\times10^{-4}}{8.314\times293} = 0.0208\ \mathrm{mol} \Longrightarrow 1.25\times10^{22}\ \text{个分子}.
$$
其中$420\times10^{-6}$是二氧化碳，即$5.3\times10^{18}$个分子，$3.8\times10^{-4}\ \mathrm{g}$。平均自由程为
$$
\lambda = \frac{kT}{\sqrt{2}\,\pi d^2 P} = \frac{1.38\times10^{-23}\times293}{1.414\times3.142\times(3.7\times10^{-10})^2\times101{,}325} = 6.6\times10^{-8}\ \mathrm{m},
$$
即百分之六到七微米，约为分子直径的两百倍。地面附近的一个分子每秒约碰撞七十亿次。在$30\ \mathrm{km}$处，气压为$12\ \mathrm{hPa}$，平均自由程为$4\ \mu\mathrm{m}$；在$100\ \mathrm{km}$处约为十厘米，在$500\ \mathrm{km}$处达到几十公里。到了那里，连续流体的概念不再成立，也就谈不上天气了。

二氧化碳的数字值得记住。每一口气中的二氧化碳分子数，是地球人口的几亿倍；整个大气以二氧化碳形式含有$890\ \mathrm{Gt}$碳，自1750年以来，人类活动使它增加了将近$50\%$，从$600$增至$890\ \mathrm{Gt\ C}$。
:::
:::

## 气压，以及它为什么按指数下降

::: proposition 静力平衡与标高 {#prop-hydrostatic}
静止大气中，竖直方向的气压梯度力与重力平衡，
$$
\frac{\mathrm{d}p}{\mathrm{d}z} = -\rho g,
$$
与理想气体定律$p = \rho R_d T$联立，当温度$T$不变时得
$$
p = p_0\,e^{-z/H}, \qquad H = \frac{RT}{Mg} = \frac{R_d T}{g},
$$
其中$H$为**标高**，$T = 288\ \mathrm{K}$时为$8.4\ \mathrm{km}$。真实大气并不等温，实用的一般形式是**测高方程**，
$$
z_2 - z_1 = \frac{R_d \overline{T_\text{v}}}{g}\ln\frac{p_1}{p_2} = 67.4\,\overline{T_\text{v}}\log_{10}\frac{p_1}{p_2},
$$
其中$\overline{T_\text{v}}$为气层的平均虚温，以开尔文为单位。所以，两个等压面之间的厚度直接反映其间空气的温度，高空天气图绘制厚度场，原因就在这里。
:::

::: proof
考虑面积为$A$、厚度为$\mathrm{d}z$的一薄层空气所受的力：底面受向上的压力$pA$，顶面受向下的压力$(p + \mathrm{d}p)A$，还有重量$\rho g A\,\mathrm{d}z$。令合力为零，得$\mathrm{d}p = -\rho g\,\mathrm{d}z$。代入$\rho = p/(R_d T)$并分离变量，
$$
\int_{p_0}^{p}\frac{\mathrm{d}p}{p} = -\frac{g}{R_d}\int_0^z\frac{\mathrm{d}z}{T},
$$
$T$为常数时，这就是指数公式；一般情形下就是测高方程，其中$\overline{T}$是$1/T$的层平均值的倒数。∎

由此得到两个经常用到的数字。第一，气压在约$5.5\ \mathrm{km}$处减半，远低于$8.4\ \mathrm{km}$的标高（在标高处气压已降到$1/e$）：在$288\ \mathrm{K}$的等温大气中，半压高度为$H\ln 2 = 5.8\ \mathrm{km}$；真实大气中还要略低一些，因为温度随高度下降，而冷空气的标高较小。第二，$1000$–$500\ \mathrm{hPa}$气层的厚度为$67.4\times\overline{T_\text{v}}\times0.301 = 20.3\,\overline{T_\text{v}}$米，所以层平均温度为$0\ ^\circ\mathrm{C}$时厚$5540\ \mathrm{m}$，为$+20\ ^\circ\mathrm{C}$时厚$5950\ \mathrm{m}$，冷暖气柱相差四百米。因此冷气团上空的$500\ \mathrm{hPa}$面低于暖气团上空的，引导地面天气的高空槽脊就由此产生。
:::

::: example 高度表及其假定的温度 {#ex-altimeter}
飞行员在气压$1013\ \mathrm{hPa}$、气温$15\ ^\circ\mathrm{C}$的台站把高度表调到零，然后爬升到气压为$700\ \mathrm{hPa}$的高度。高度表假定标准大气，其中$700\ \mathrm{hPa}$面位于$3010\ \mathrm{m}$，气温每公里下降$6.5\ ^\circ\mathrm{C}$。若实际气层比标准大气暖$25\ ^\circ\mathrm{C}$，真实高度是多少？
::: solution
高度表显示的是标准大气中$700\ \mathrm{hPa}$对应的高度，即$3010\ \mathrm{m}$。从地面到$700\ \mathrm{hPa}$的真实厚度为
$$
\Delta z = 67.4\,\overline{T_\text{v}}\log_{10}\frac{1013}{700} = 67.4\,\overline{T_\text{v}}\times0.1605 .
$$
标准大气的层平均虚温为$288 - 6.5\times1.5 = 278\ \mathrm{K}$，得$3006\ \mathrm{m}$，与标准大气表一致。暖$25\ \mathrm{K}$的气层$\overline{T_\text{v}} = 303\ \mathrm{K}$，厚度为$3277\ \mathrm{m}$。

所以飞机比仪表显示的高$270\ \mathrm{m}$。飞行员的口诀是“热时当心下方，冷时当心上方”：在暖空气中，真实高度高于指示高度；在冷空气中，飞机低于表盘读数，寒潮天气里飞机撞上高地的事故就是这样发生的。偏离标准温度每$10\ ^\circ\mathrm{C}$，须修正高度的$4\%$；高海拔机场在寒冷天气进近时要按公布的修正值飞行，原因也在于此。
:::
:::

::: widget plot
f: 1013*exp(-x/(0.0293*t))
x: 0, 30
y: 0, 1050
sliders: t=288:220:320:1
labels: \text{气压 (hPa)}
caption: 等温大气中气压随高度的变化，气层温度由滑块设定，单位为开尔文。标高为$H = R_d T/g$，所以冷气柱（$220\ \mathrm{K}$）较为压缩，气压在$4.5\ \mathrm{km}$处就已减半；暖气柱（$320\ \mathrm{K}$）较为伸展，半压高度在$6.5\ \mathrm{km}$。仅凭这一依赖关系，就能说明为什么$500\ \mathrm{hPa}$图上暖水面上空为脊、寒冷大陆上空为槽，为什么热带的对流层顶比极地高，为什么高度表需要温度修正。真实曲线不是指数曲线，因为温度并不恒定，但形状和敏感性是对的。
:::

::: example 密度高度，以及飞机为什么飞不起来 {#ex-density-altitude}
海拔$1600\ \mathrm{m}$的机场，气压为$840\ \mathrm{hPa}$。求气温$35\ ^\circ\mathrm{C}$和$5\ ^\circ\mathrm{C}$时的空气密度、热天的密度高度，以及对起飞滑跑的影响。
::: solution
$$
\rho_\text{hot} = \frac{84{,}000}{287\times308} = 0.950\ \mathrm{kg\,m^{-3}}, \qquad
\rho_\text{cool} = \frac{84{,}000}{287\times278} = 1.052\ \mathrm{kg\,m^{-3}},
$$
相差$11\%$。标准大气在$1600\ \mathrm{m}$处的密度为$1.047\ \mathrm{kg\,m^{-3}}$，所以热天的密度比标准值低$9\%$。飞行员的经验公式是：以英尺计的密度高度，等于以英尺计的气压高度，加上$120$乘以气温与标准值之差（以$^\circ\mathrm{C}$计）。代入$1600\ \mathrm{m} = 5250\ \mathrm{ft}$和国际标准大气温度$4.6\ ^\circ\mathrm{C}$，得
$$
5250 + 120\times(35-4.6) = 8900\ \mathrm{ft} = 2700\ \mathrm{m},
$$
标准大气的密度廓线在$2600\ \mathrm{m}$处为$0.950\ \mathrm{kg\,m^{-3}}$，与此相符。飞机的性能相当于处在$2600$–$2700\ \mathrm{m}$，而不是$1600\ \mathrm{m}$：要产生同样的升力，机翼须飞快约$5\%$，螺旋桨推力减少$9\%$，自然吸气发动机的功率约损失$9\%$。起飞滑跑距离与离地速度的平方成正比，单凭这一项就增长$10\%$，计入推力减弱后增长$20\%$以上；在炎热的高原机场满载起飞，跑道可能根本不够长。

墨西哥城（$2240\ \mathrm{m}$）和科罗拉多斯普林斯的体育纪录，也出于同样的物理原因：空气稀薄，阻力较小，球飞得更远，短跑选手跑得更快；另一方面，氧气减少，耐力项目就更加吃力。空气密度在工程上是性能数据，在运动中是生理数据，两者都由$\rho = p/RT$得出。
:::
:::

## 各层

::: definition 垂直结构 {#def-layers}
各层按温度梯度的正负划分。**对流层**从地面到**对流层顶**，后者在极地上空为$8\ \mathrm{km}$，在赤道上空为$16\ \mathrm{km}$；平均温度直减率为$6.5\ \mathrm{K\,km^{-1}}$，对流层顶温度在热带约为$-75\ ^\circ\mathrm{C}$，在纬度$60^\circ$约为$-50\ ^\circ\mathrm{C}$；几乎所有的水汽和天气都在这一层。**平流层**因臭氧吸收紫外线，温度随高度升高，直到$50\ \mathrm{km}$、约$270\ \mathrm{K}$的**平流层顶**；它干燥、层结稳定，除冬季极涡中的极地平流层云外没有云。**中间层**再度变冷，到$85\ \mathrm{km}$处的中间层顶降至$-90\ ^\circ\mathrm{C}$，是大气中最冷的地方；**热层**因吸收极紫外辐射而升温到$1000$–$2000\ \mathrm{K}$，在$600\ \mathrm{km}$以上过渡到外逸层。
:::

::: svg
caption: 从地面到太空边缘的大气垂直结构，左侧标出气压，单位为hPa；各层的高度比例尺不同。曲线为温度廓线，各层按温度梯度的正负命名。对流层顶是罩住天气的冷盖；平流层顶是臭氧造成的暖层；85 km处的中间层顶是地球上最冷的地方；热层上千度的“温度”说的是单个分子的能量，那里的气体极其稀薄，几乎不能使卫星变热。图上方的文字注明了若干现象所在的高度。
<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大气的垂直温度廓线">
  <style>
    .ax { stroke: var(--ink-2); stroke-width: 1.2; fill: none; }
    .t { stroke: var(--series-1); stroke-width: 2.6; fill: none; }
    .grid { stroke: var(--rule); stroke-width: 1; }
    .band1 { fill: var(--accent-wash); }
    .band2 { fill: var(--info-wash); opacity: 0.6; }
    .band3 { fill: var(--warm-wash); opacity: 0.6; }
    .lab { fill: var(--ink); font-size: 12.5px; font-weight: 700; }
    .sub { fill: var(--ink-2); font-size: 11px; }
  </style>
  <rect class="band1" x="120" y="330" width="600" height="60"/>
  <rect class="band2" x="120" y="200" width="600" height="130"/>
  <rect class="band3" x="120" y="120" width="600" height="80"/>
  <line class="grid" x1="120" y1="330" x2="720" y2="330"/>
  <line class="grid" x1="120" y1="200" x2="720" y2="200"/>
  <line class="grid" x1="120" y1="120" x2="720" y2="120"/>
  <line class="ax" x1="120" y1="390" x2="720" y2="390"/>
  <line class="ax" x1="120" y1="30" x2="120" y2="390"/>
  <path class="t" d="M327,390 L220,330 L220,300 L238,260 L301,210 L301,198 L217,152 L176,120 L176,113 L188,103 L255,91 L435,80 L715,62"/>
  <text class="sub" x="60" y="26">hPa</text>
  <text class="sub" x="60" y="394">1013</text><text class="sub" x="70" y="334">200</text>
  <text class="sub" x="70" y="204">1</text><text class="sub" x="60" y="124">0.005</text><text class="sub" x="60" y="44">10⁻⁶</text>
  <text class="sub" x="102" y="384">0</text><text class="sub" x="102" y="324">11</text><text class="sub" x="102" y="194">50</text><text class="sub" x="102" y="114">85</text>
  <text class="sub" x="96" y="58">km</text>
  <text class="sub" x="186" y="405">200</text>
  <text class="sub" x="261" y="405">250</text>
  <text class="sub" x="336" y="405">300</text>
  <text class="sub" x="411" y="405">350</text>
  <text class="sub" x="486" y="405">400 K</text>
  <text class="lab" x="580" y="364">对流层</text>
  <text class="sub" x="580" y="380">直减率 6.5 K/km</text>
  <text class="lab" x="580" y="250">平流层</text>
  <text class="sub" x="580" y="266">臭氧加热空气</text>
  <text class="lab" x="580" y="160">中间层</text>
  <text class="sub" x="580" y="176">顶部最冷，-90 °C</text>
  <text class="lab" x="580" y="92">热层</text>
  <text class="sub" x="580" y="108">1000–2000 K，热量很少</text>
  <text class="sub" x="390" y="324">对流层顶 8–16 km</text>
  <text class="sub" x="390" y="194">平流层顶 50 km，270 K</text>
  <text class="sub" x="390" y="114">中间层顶 85 km</text>
  <text class="sub" x="130" y="30">极光 100–300 km · 国际空间站 400 km · 流星 80–120 km</text>
  <text class="sub" x="130" y="46">臭氧极大 25 km · 急流 9–12 km · 云 0–15 km</text>
</svg>
:::

::: example 空气的质量，以及其中水的质量 {#ex-mass}
平均海平面气压为$1013.25\ \mathrm{hPa}$，地球半径为$6371\ \mathrm{km}$。求大气的质量、体积分数为$420\ \mathrm{ppm}$的二氧化碳的质量，以及大气中的水占全球水量的比例。已知大气含水$12{,}900\ \mathrm{km^3}$，海洋含水$1{,}338{,}000{,}000\ \mathrm{km^3}$。
::: solution
单位面积气柱的重量就是地面气压，所以
$$
M = \frac{p_\text{s}\times 4\pi R^2}{g} = \frac{101{,}325\times5.10\times10^{14}}{9.81} = 5.27\times10^{18}\ \mathrm{kg}.
$$
二氧化碳的质量等于它乘以体积混合比，再乘以摩尔质量之比：
$$
5.27\times10^{18}\times4.2\times10^{-4}\times\frac{44}{28.97} = 3.4\times10^{15}\ \mathrm{kg}\ \mathrm{CO_2} = 920\ \mathrm{Gt\ C}.
$$
这两个数都约偏高$3\%$，因为大片陆地高于海平面，真实地面的平均气压只有约$985\ \mathrm{hPa}$；公认值为$5.15\times10^{18}\ \mathrm{kg}$和$890\ \mathrm{Gt\ C}$。

大气中的水占全球水量的$12{,}900/1.35\times10^{9} = 0.001\%$，即十万分之一，可是这些水每年约更新四十次，停留时间为九天。这就是大气水循环的矛盾之处：储量微不足道，通量却极大。所以三天不下雨，农民就要担心；也所以天气发生在大气中，而不是在海洋里。
:::
:::

::: warning “热层的温度”
在$400\ \mathrm{km}$处，气体的“温度”为$1000\ \mathrm{K}$，国际空间站却没有熔化，因为温度是每个分子的平均动能，而那里几乎没有分子：每立方厘米$10^{8}$–$10^{9}$个，地面则有$10^{19}$个。那里的物体靠吸收太阳辐射得热，靠自身辐射失热，平衡温度是几十度，不是一千度。反过来，$-90\ ^\circ\mathrm{C}$的中间层顶与地面测到过的最冷空气一样冷，所含热量却极少，流星体穿过时不会因此冷却。在稀薄气体中，温度和热量是两回事，两个词不能互换。气温与人的体感之间也有类似的区别，只是没有这么极端：体感还取决于湿度、风和辐射。
:::

::: quiz
两只体积相同的气球，一只充干空气，一只充湿空气，气压和温度相同。哪一只较重？
- [ ] 湿的，因为水增加了质量
- [x] 干的，因为水汽分子比它们所替代的氮、氧分子轻
- [ ] 一样重，根据阿伏伽德罗定律
- [ ] 取决于湿度
::: solution
气压和温度一定时，给定体积所含的分子数一定，所以用质量为$18$的分子替代质量为$28$–$32$的分子，气块就变轻。因此湿空气会自行上升，各种稳定度计算所用的虚温高于实际温度，雷暴的入流空气在任何水汽凝结之前就已具有浮力。
:::
:::

::: history
空气成为物理学的研究对象，始于1643年，那年托里拆利（Evangelista Torricelli）的水银管表明，我们生活在气体海洋的底部；1648年，帕斯卡（Blaise Pascal）请Périer带着气压计登上多姆山，发现山顶的读数较低。1654年，冯·居里克（Otto von Guericke）用马德堡半球向观众演示了空气的压力；1804年，盖-吕萨克（Joseph Louis Gay-Lussac）乘气球把温度计和气压计带到$7\ \mathrm{km}$，证实温度随高度以可重复的速率下降。1862年，Coxwell和Glaisher不带氧气乘气球升到$9$至$11\ \mathrm{km}$之间，Glaisher在最高处失去知觉；1875年，乘“天顶号”（*Zénith*）升空的三名法国飞行者中有两人丧生，人们由此认识了缺氧。1913年，Fabry和Buisson从太阳光谱中缺失的紫外部分推断出臭氧层；1930年，Chapman用光化学作出了解释。急流是大石和三郎（Wasaburo Oishi）在20世纪20年代发现的，他在日本馆野追踪测风气球，发现$10\ \mathrm{km}$附近有极强的西风；20世纪30年代的飞行员和1944年的B-29机组也各自独立遇到了急流。无线电探空仪由Robert Bureau于1929年在法国首次施放，Pavel Molchanov于1930年在列宁格勒附近施放，从此有了探空资料；战后，缴获的V-2火箭首次把仪器带到平流层顶以上。1950年，Charney、Fjørtoft和冯·诺伊曼（John von Neumann）把探空资料变成了预报，这是最后一章的主题。
:::

## 后续内容

决定温度廓线的辐射过程见[[meteorology/radiation-temperature]]和[[climate-system/energy-budget]]；本章只作为微量气体处理的水汽，是[[meteorology/moisture]]的全部内容；各层的动力学、作为波导的对流层顶以及急流，见[[atmospheric-dynamics/general-circulation]]和[[atmospheric-dynamics/boundary-layer]]；大气成分和臭氧化学见[[atmospheric-chemistry/stratospheric-ozone]]；成分的长期变化见[[climate-system/forcing]]。

::: summary 要点
- 大气是厚100 km、混合均匀的薄壳，厚度为地球半径的1.6%，一半质量在5.5 km以下，99%在30 km以下。
- 干空气含氮78%、氧21%，摩尔质量28.97 g/mol；水汽为18 g/mol，使湿空气变轻，这是对流的一个驱动因素。
- 气压按指数下降，288 K时标高为8.4 km；根据测高方程，等压面之间的厚度相当于一支温度计。
- 各层按温度梯度的正负划分：对流层向上变冷，平流层因臭氧变暖，中间层变冷直到地球上最冷的地方，热层温度虽高，热量却很少。
- 大气质量为5.3×10^18 kg，其中二氧化碳含890 Gt C，水占全球的0.001%，但每九天更新一次。
- 100 km以下，成分因混合而保持不变；100 km以上，各种气体有各自的标高。
- 高度表、飞机性能和500 hPa面的高度，都取决于标高随温度的变化。
:::

## 习题

::: exercise 标高 {level=1 check="6.8"}
求$-40\ ^\circ\mathrm{C}$等温大气的标高，以km为单位。
::: solution
$H = 287\times233/9.81 = 6820\ \mathrm{m}$，约$6.8\ \mathrm{km}$。冷空气较为压缩，所以冷气团中的等压面间距较小，高度表的读数也偏高。
:::
:::

::: exercise 某一高度的气压 {level=1 check="335"}
珠穆朗玛峰上空的空气寒冷，适用$H = 8.0\ \mathrm{km}$。已知海平面气压为$1013\ \mathrm{hPa}$，求$8849\ \mathrm{m}$处的气压。
::: solution
$p = 1013\,e^{-8.849/8.0} = 1013\times0.331 = 335\ \mathrm{hPa}$，接近实测的$337\ \mathrm{hPa}$。氧分压只有海平面的三分之一，所以若不补充氧气，人在峰顶无法持续活动。
:::
:::

::: exercise 厚度 {level=1 check="5540"}
层平均虚温为$0\ ^\circ\mathrm{C}$，求$1000$–$500\ \mathrm{hPa}$气层的厚度，以米为单位。
::: solution
$\Delta z = 67.4\times273\times\log_{10}2 = 67.4\times273\times0.301 = 5540\ \mathrm{m}$。平均温度为$+20\ ^\circ\mathrm{C}$的暖气柱厚$5950\ \mathrm{m}$，多出四百米，这一厚度差在高空图上就表现为脊。
:::
:::

::: exercise 湿空气 {level=2 check="0.988"}
气块处于$1000\ \mathrm{hPa}$、$30\ ^\circ\mathrm{C}$，露点$25\ ^\circ\mathrm{C}$。水汽压取$32\ \mathrm{hPa}$，求在相同气压和温度下，湿空气与干空气的密度之比。
::: solution
虚温为$T_\text{v} = T(1 + 0.61q)$，$q \approx 0.622\times32/1000 = 0.02$，所以$T_\text{v} = 303\times1.012 = 306.6\ \mathrm{K}$，密度比为$T/T_\text{v} = 0.988$。湿气块轻$1.2\%$，在$2\ \mathrm{km}$厚的湿空气层中，约相当于$25\ \mathrm{m}$的浮力高度，对滑翔机飞行员和雷暴都有意义。
:::
:::

::: exercise 平均自由程 {level=2 check="4.4"}
求$30\ \mathrm{km}$处空气分子的平均自由程，以微米为单位。该处$p = 12\ \mathrm{hPa}$，$T = 230\ \mathrm{K}$。
::: solution
$\lambda = 0.066\times(1013/12)\times(230/293) = 4.4\ \mu\mathrm{m}$。地面附近半径$10\ \mu\mathrm{m}$的云滴，半径约为平均自由程的$150$倍，对它来说空气是连续流体；而在$30\ \mathrm{km}$处，$0.1$–$1\ \mu\mathrm{m}$的平流层气溶胶粒子小于平均自由程，气体会从它表面滑过，所以下落速度必须用坎宁安因子修正。
:::
:::

::: exercise 测高 {level=2 check="216"}
飞机的指示高度为$3000\ \mathrm{m}$，飞过比标准大气暖$20\ ^\circ\mathrm{C}$的气层。估算真实高度的误差，以米为单位。
::: solution
气层厚度与平均虚温成正比。从地面到$3000\ \mathrm{m}$，标准气层的平均温度为$288 - 6.5\times1.5 = 278\ \mathrm{K}$，暖气层为$298\ \mathrm{K}$。所以真实高度为
$$
3000\times\frac{298}{278} = 3216\ \mathrm{m},
$$
即飞机比指示高度高$216\ \mathrm{m}$。按每$10\ ^\circ\mathrm{C}$修正$4\%$的经验法则，得$240\ \mathrm{m}$。要紧的是正负号：在暖空气中，飞机高于表盘读数；在冷空气中则低于读数，事故就出在这里。
:::
:::

::: exercise 推导测高方程 {level=3}
设气层温度随高度线性变化，$T = T_1 - \gamma z$，由静力平衡和理想气体定律推导测高方程，并证明应当使用的层平均温度是对数平均，不是算术平均。对于地面温度$288\ \mathrm{K}$、直减率$6.5\ \mathrm{K\,km^{-1}}$的$1000$–$500\ \mathrm{hPa}$气层，用算术平均带来的误差有多大？
::: solution
代入$T(z) = T_1 - \gamma z$，
$$
\ln\frac{p_1}{p_2} = \frac{g}{R_d}\int_0^{\Delta z}\frac{\mathrm{d}z}{T_1-\gamma z} = \frac{g}{R_d\gamma}\ln\frac{T_1}{T_1-\gamma\Delta z},
$$
由于$\gamma\Delta z = T_1 - T_2$，上式就是$\Delta z = (R_d/g)\,T_\text{lm}\ln(p_1/p_2)$，其中$T_\text{lm} = (T_1 - T_2)/\ln(T_1/T_2)$：对线性廓线，$1/T$的积分恰好等于$\Delta z$除以两端温度的对数平均。算术平均会高估厚度，因为它总是大于对数平均。

代入数字：$T_2 = 288 - 6.5\times5.5 = 252\ \mathrm{K}$，算术平均为$270\ \mathrm{K}$，对数平均为$(288-252)/\ln(288/252) = 36/0.1335 = 269.6\ \mathrm{K}$。在$270$的平均值中相差$0.4\ \mathrm{K}$，对应$5500$米中的$8\ \mathrm{m}$，可以忽略。只有气层很厚或廓线弯曲很大时，这一误差才重要，所以业务上使用层的算术平均，不计这一差别。
:::
:::

::: exercise 太空的边缘 {level=3}
卡门线常被定义为这样的高度：飞行器在那里要达到轨道速度，才能产生足以支撑自身的升力。设密度从$\rho_0 = 1.225\ \mathrm{kg\,m^{-3}}$起按$H = 7\ \mathrm{km}$指数下降，$100\ \mathrm{km}$处的轨道速度为$7.9\ \mathrm{km\,s^{-1}}$，翼载荷$W/S = 1000\ \mathrm{N\,m^{-2}}$。求以轨道速度飞行时升力等于重量的密度及其对应的高度，并讨论为什么答案是一种约定。
::: solution
单位面积的升力为$\tfrac{1}{2}\rho V^2 C_L$；取$C_L = 1$，$W/S = 1000\ \mathrm{N\,m^{-2}}$，
$$
\rho = \frac{2(W/S)}{V^2} = \frac{2000}{(7900)^2} = 3.2\times10^{-5}\ \mathrm{kg\,m^{-3}},
$$
是海平面密度的$2.6\times10^{-5}$倍，对应的高度为
$$
z = -H\ln(\rho/\rho_0) = 7\times\ln(3.8\times10^{4}) = 7\times10.5 = 74\ \mathrm{km}.
$$
计算结果是$74\ \mathrm{km}$，不是$100$；冯·卡门（Theodore von Kármán）最初的数字接近$83\ \mathrm{km}$，而$100\ \mathrm{km}$这条线是国际航空联合会采用的整数，因为它整齐方便。老实说，大气没有边缘：密度平滑下降，平均自由程从微米增大到公里，在$80$到$120\ \mathrm{km}$之间，航空逐渐让位于航天；法律上有意义的那条线，是某个政府决定要守卫的那一条。
:::
:::

::: exercise 一次探空 {level=3}
无线电探空仪报告：地面$1006\ \mathrm{hPa}$，$18\ ^\circ\mathrm{C}$；$850\ \mathrm{hPa}$，$12\ ^\circ\mathrm{C}$；$700\ \mathrm{hPa}$，$4\ ^\circ\mathrm{C}$；$500\ \mathrm{hPa}$，$-14\ ^\circ\mathrm{C}$；$300\ \mathrm{hPa}$，$-44\ ^\circ\mathrm{C}$。由厚度计算各层的平均直减率，并指出这次探空与标准大气相差最大的高度。
::: solution
用$\Delta z = 67.4\,\overline{T_\text{v}}\log_{10}(p_1/p_2)$，层平均温度取自报告值：
$1006$–$850$：$\overline{T} = 288\ \mathrm{K}$，$\Delta z = 1420\ \mathrm{m}$，直减率$(18-12)/1.42 = 4.2\ \mathrm{K\,km^{-1}}$。
$850$–$700$：$\overline{T} = 281$，$\Delta z = 1600$，直减率$(12-4)/1.60 = 5.0$。
$700$–$500$：$\overline{T} = 268$，$\Delta z = 2640$，直减率$(4+14)/2.64 = 6.8$。
$500$–$300$：$\overline{T} = 244$，$\Delta z = 3650$，直减率$30/3.65 = 8.2$。

最低一层为$4.2\ \mathrm{K\,km^{-1}}$，是稳定的；对流层中部接近标准值$6.5$；$500$到$300\ \mathrm{hPa}$之间最陡，为$8.2$，但仍低于干绝热直减率$9.8$。标准大气在这五个高度的温度为$14.6$、$5.5$、$-4.6$、$-21.2$和$-44.5\ ^\circ\mathrm{C}$，所以这次探空分别偏暖$3.4$、$6.5$、$8.6$、$7.2$和$0.5\ \mathrm{K}$。两者在$700\ \mathrm{hPa}$相差最大：在它以下，直减率较小，偏暖的幅度随高度增大；在它以上，直减率较大，偏暖又逐渐消失。
:::
:::
