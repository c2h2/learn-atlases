篮球划着弧线飞向篮筐；一股水流从水管里弯曲地射出；跳远运动员起跳，落在几米之外。三者都沿着同一种路径运动：一条先上升、再变平、然后下降的优美曲线。伽利略发现了这条曲线是什么——抛物线——而原因出奇地简单：水平方向的运动和竖直方向的运动互不干扰。

**抛体**是被抛出或发射后只在重力作用下自由运动的任何物体。本课把抛体看作不受空气阻力的质点，把它的运动分解为水平和竖直两部分，并对每一部分分别使用[[mechanics/suvat]]中的匀变速直线运动公式。由此得到飞行时间、最大高度、射程和轨迹方程的公式。取$g = 9.8\ \text{m s}^{-2}$。

## 同时进行的两个运动

::: definition 抛体 {#def-projectile}
**抛体**是获得初速度之后只在重力作用下运动的质点。如果它以速率$u$、与水平方向成$\alpha$角（**抛射角**）向上抛出（这种运动称为**斜抛运动**），它的初速度有

$$
\text{水平分量 } u\cos\alpha, \qquad \text{竖直分量 } u\sin\alpha.
$$ {#eq-components}
:::

模型假设是通常那些：抛体是质点（不旋转，没有大小），没有空气阻力，$g$恒定，除非另有说明，地面是水平的。抛体也可以用矢量形式给出，初速度为$(u_x\mathbf{i} + u_y\mathbf{j})\ \text{m s}^{-1}$，其中$\mathbf{i}$水平，$\mathbf{j}$竖直向上。

::: theorem 水平运动与竖直运动的独立性 {#thm-independence}
取抛出点为原点，$x$轴水平，$y$轴竖直向上。以速率$u$、抛射角$\alpha$抛出的抛体，在时间$t$后有

$$
\begin{aligned}
&\text{水平方向：} && v_x = u\cos\alpha, && x = (u\cos\alpha)\,t, \\
&\text{竖直方向：} && v_y = u\sin\alpha - gt, && y = (u\sin\alpha)\,t - \tfrac12 gt^2.
\end{aligned}
$$ {#eq-projectile}
:::

::: proof
作用在抛体上的唯一的力是它的重力$-mg\,\mathbf{j}$。由矢量形式的牛顿第二定律，$m\mathbf{a} = -mg\,\mathbf{j}$，所以$\mathbf{a} = -g\,\mathbf{j}$：加速度的水平分量为$0$，竖直分量为$-g$。每一个都是常量，所以匀变速直线运动的公式分别适用于每个分量。

水平方向，$a = 0$，初速度为$u\cos\alpha$：所以对所有$t$都有$v_x = u\cos\alpha$，并且$x = (u\cos\alpha)t$。

竖直方向，$a = -g$，初速度为$u\sin\alpha$：由$v = u + at$和$s = ut + \tfrac12 at^2$，$v_y = u\sin\alpha - gt$，$y = (u\sin\alpha)t - \tfrac12 gt^2$。
:::

所以在水平方向上抛体做匀速运动，在竖直方向上它的运动与以速率$u\sin\alpha$竖直上抛的球完全一样。两个运动之间唯一的联系是时间$t$，它对两者是相同的。在同一高度同时释放一个球、水平射出另一个球，它们会同时落到水平地面上。

::: widget parametric
fx: u*cos(a*pi/180)*t
fy: u*sin(a*pi/180)*t - 4.9t^2
sliders: u=20:5:25:1; a=45:5:85:5
t: 0, 4.2
x: 0, 65
y: -5, 32
equal: true
caption: 以$u\ \text{m s}^{-1}$、$a$度抛出的抛体的轨迹。拖动时间滑块，观察速度箭头：它的水平部分从不改变，而竖直部分在最高点缩小到零，然后向下增大。地面是直线$y = 0$；它下方的曲线表示如果没有地面，质点会往哪里运动。比较$a = 30$和$a = 60$：射程相同。
:::

::: warning 水平方向的加速度为零
在抛体问题中，匀变速直线运动的公式要用两次，代入不同的数。水平方向$a = 0$，所以只有$s = ut$；竖直方向$a = -g$。两个最常见的错误是用整个速率$u$代替分量$u\cos\alpha$或$u\sin\alpha$，以及说最高点的速度为零。在最高点只有**竖直**分量为零；抛体仍以$u\cos\alpha$水平运动。
:::

## 平抛运动

最简单的情形是$\alpha = 0$：从桌边滚落的球，或从悬崖上水平抛出的石头，这就是**平抛运动**。这时竖直方向的初速度为零，竖直方向的运动是由静止开始的下落。

::: example 从桌边滚落 {#ex-table}
一颗弹珠以$3\ \text{m s}^{-1}$的速率从高$1.225$ m 的水平桌面边缘滚落。求：(a) 它落到地面所用的时间；(b) 它落在离桌脚多远处；(c) 它落地时的速率和方向。
::: solution
竖直方向的运动取向下为正。

(a) 竖直方向：$u = 0$，$a = 9.8$，$s = 1.225$。由$s = \tfrac12 at^2$：$1.225 = 4.9t^2$，所以$t^2 = 0.25$，$t = 0.5$ s。

(b) 水平方向：以恒定的$3\ \text{m s}^{-1}$运动$0.5$ s，所以$x = 1.5$ m。

(c) 落地时，$v_x = 3$，$v_y = 9.8 \times 0.5 = 4.9$（向下）。速率为$\sqrt{3^2 + 4.9^2} = \sqrt{33.01} = 5.75\ \text{m s}^{-1}$（保留 3 位有效数字），方向在水平线下方$\arctan\dfrac{4.9}{3} = 58.5^\circ$。
:::
:::

::: quiz
从悬崖上以$10\ \text{m s}^{-1}$水平抛出一块石头，同一时刻在它旁边由静止释放另一块石头。哪一块先落地？
- [ ] 抛出的石头。
- [ ] 释放的石头。
- [x] 它们同时落地。
- [ ] 取决于它们的质量。
::: solution
两块石头竖直方向的初速度都是$0$，竖直方向的加速度都是$g$，所以它们竖直方向的运动完全相同，同时到达地面。抛出的那块只是落在离悬崖更远的地方。
:::
:::

## 飞行时间、最大高度与射程

对于从水平地面抛出、落回同一水平面的抛体，有三个量具有简洁的公式。

::: theorem 水平地面上的飞行 {#thm-flight}
从水平地面以速率$u$、抛射角$\alpha$抛出的抛体，经过**飞行时间**$T$后再次落地，达到的**最大高度**为$H$，落地点的水平距离为$R$，即**射程**，其中

$$
T = \frac{2u\sin\alpha}{g}, \qquad H = \frac{u^2\sin^2\alpha}{2g}, \qquad R = \frac{u^2\sin 2\alpha}{g}.
$$ {#eq-range}
:::

::: proof
**飞行时间。** 抛体在$y = 0$时落地：$(u\sin\alpha)t - \tfrac12 gt^2 = t\left(u\sin\alpha - \tfrac12 gt\right) = 0$，所以$t = 0$（抛出时）或$t = \dfrac{2u\sin\alpha}{g}$。

**最大高度。** 在最高点$v_y = 0$。竖直方向，由$v^2 = u^2 + 2as$得$0 = u^2\sin^2\alpha - 2gH$，所以$H = \dfrac{u^2\sin^2\alpha}{2g}$。

**射程。** 水平方向速率不变，所以

$$
R = u\cos\alpha \times T = \frac{2u^2\sin\alpha\cos\alpha}{g} = \frac{u^2\sin 2\alpha}{g},
$$

这里用到了[[trigonometry/addition-formulae]]中的二倍角公式$\sin 2\alpha = 2\sin\alpha\cos\alpha$。
:::

这些公式值得会推导，而不是死记：考题常常改变情境（从悬崖上抛出，目标在不同高度），这时公式不再适用，而[[#thm-independence]]的方法总是适用。

::: corollary 最大射程与互余的角 {#cor-max-range}
在水平地面上，对于给定的抛出速率$u$，当$\alpha = 45^\circ$时射程最大，最大射程为$\dfrac{u^2}{g}$。和为$90^\circ$的两个角给出相同的射程。
:::

::: proof
$R = \dfrac{u^2\sin 2\alpha}{g}$，而$\sin 2\alpha \le 1$，当且仅当$2\alpha = 90^\circ$即$\alpha = 45^\circ$时取等号。这时$R = \dfrac{u^2}{g}$。

如果$\beta = 90^\circ - \alpha$，那么$\sin 2\beta = \sin(180^\circ - 2\alpha) = \sin 2\alpha$，所以两个射程相等。较陡的抛出飞得更高，在空中停留更久，但水平方向运动更慢；两种效应恰好相互抵消。
:::

::: widget plot
f: u^2*sin(2x*pi/180)/9.8
sliders: u=20:5:30:1
x: 0, 90
y: 0, 95
vlines: 45
caption: 射程$R = \dfrac{u^2\sin 2\alpha}{g}$（单位：米）随抛射角$\alpha$（单位：度）的变化。图象关于$45^\circ$对称，在那里达到最大值$\dfrac{u^2}{g}$：$30^\circ$和$60^\circ$，或$20^\circ$和$70^\circ$，给出相同的射程。$u$加倍，每个射程都乘以$4$。
:::

::: example 踢出的球 {#ex-kick}
从水平地面以$25\ \text{m s}^{-1}$的速率、与水平方向成$\alpha$角踢出一个球，$\tan\alpha = \tfrac34$。求最大高度、飞行时间和射程。
::: solution
由$\tan\alpha = \tfrac34$，利用边长为$3$、$4$、$5$的三角形得$\sin\alpha = \tfrac35$，$\cos\alpha = \tfrac45$。初速度的分量为水平$25 \times \tfrac45 = 20\ \text{m s}^{-1}$，竖直$25 \times \tfrac35 = 15\ \text{m s}^{-1}$。

最大高度：$0 = 15^2 - 2 \times 9.8 \times H$，所以$H = \dfrac{225}{19.6} = 11.5$ m（保留 3 位有效数字）。

飞行时间：$0 = 15t - 4.9t^2$，所以$t = \dfrac{15}{4.9} = 3.06$ s（保留 3 位有效数字）。

射程：$20 \times \dfrac{15}{4.9} = 61.2$ m（保留 3 位有效数字）。用[[#eq-range]]检验：$\dfrac{625 \times 2 \times \frac35 \times \frac45}{9.8} = \dfrac{600}{9.8} = 61.2$。✓
:::
:::

::: example 选择角度 {#ex-angle}
一名足球运动员能以$20\ \text{m s}^{-1}$踢球。她必须以什么角度踢，才能使球落在水平地面上$30$ m 远处？
::: solution
由$R = \dfrac{u^2\sin 2\alpha}{g}$得$30 = \dfrac{400\sin 2\alpha}{9.8}$，所以$\sin 2\alpha = \dfrac{294}{400} = 0.735$。

在$0^\circ < 2\alpha < 180^\circ$范围内有两个解：$2\alpha = 47.3^\circ$或$2\alpha = 180^\circ - 47.3^\circ = 132.7^\circ$。所以$\alpha = 23.7^\circ$或$\alpha = 66.3^\circ$（保留 3 位有效数字）——正如[[#cor-max-range]]所预言的，这是两个互余的角。低踢的球先到；高踢的球给防守队员更多时间赶到。
:::
:::

## 从高处抛出

当抛出点和落地点高度不同时，[[#thm-flight]]的公式不再适用。回到[[#thm-independence]]，由竖直方向的运动求出时间，再把它用于水平方向的运动。

::: example 从悬崖顶上 {#ex-cliff}
从高出海面$40$ m 的悬崖顶上，以$14\ \text{m s}^{-1}$的速率、与水平方向成$30^\circ$向上抛出一块石头。求它落到海面所用的时间，以及落点离崖脚多远。
::: solution
分量：水平$14\cos 30^\circ = 12.12\ \text{m s}^{-1}$，竖直$14\sin 30^\circ = 7\ \text{m s}^{-1}$。

竖直方向，取向上为正，原点在崖顶，海面在$y = -40$处：

$$
-40 = 7t - 4.9t^2 \quad\Rightarrow\quad 4.9t^2 - 7t - 40 = 0.
$$

$$
t = \frac{7 \pm \sqrt{49 + 784}}{9.8} = \frac{7 \pm 28.86}{9.8},
$$

舍去负根，得$t = 3.66$ s（保留 3 位有效数字）。

水平方向：$x = 12.12 \times 3.659 = 44.4$ m（保留 3 位有效数字），即离崖脚的距离。
:::
:::

### 矢量形式的抛体运动

[[#eq-projectile]]的两行可以写成一个矢量方程。取$\mathbf{i}$水平、$\mathbf{j}$竖直向上，加速度为$\mathbf{g} = -9.8\mathbf{j}$，从位置$\mathbf{r}_0$以速度$\mathbf{u}$出发的抛体，在时间$t$后有

$$
\mathbf{v} = \mathbf{u} + \mathbf{g}t, \qquad \mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac12\mathbf{g}t^2.
$$

这就是把数换成矢量的匀变速运动公式。读出$\mathbf{i}$和$\mathbf{j}$分量，就回到了两个独立的运动。用矢量形式出的题目通常直接以分量给出初速度，所以不需要分解角度。如果最后需要一个角——某一时刻的运动方向——它由$\mathbf{v}$的分量得出，为$\arctan\dfrac{v_y}{v_x}$。

::: example 用矢量表示的击球 {#ex-vector}
从水平地面上方$1$ m 处的一点击出一个球，初速度为$(12\mathbf{i} + 9.8\mathbf{j})\ \text{m s}^{-1}$。取原点在击球点正下方的地面上。求：(a) $1.5$ s 后球的位置矢量；(b) 它落地的时刻；(c) 落地时它的速率。
::: solution
这里$\mathbf{r}_0 = \mathbf{j}$，$\mathbf{u} = 12\mathbf{i} + 9.8\mathbf{j}$，$\mathbf{g} = -9.8\mathbf{j}$，所以

$$
\mathbf{r} = 12t\,\mathbf{i} + \left(1 + 9.8t - 4.9t^2\right)\mathbf{j}.
$$

(a) 当$t = 1.5$时：$\mathbf{r} = 18\mathbf{i} + (1 + 14.7 - 11.025)\mathbf{j} = (18\mathbf{i} + 4.675\mathbf{j})$ m。球在水平方向$18$ m、高约$4.7$ m 处。

(b) 当$\mathbf{j}$分量为零时落地：$4.9t^2 - 9.8t - 1 = 0$，所以

$$
t = \frac{9.8 + \sqrt{96.04 + 19.6}}{9.8} = \frac{9.8 + 10.754}{9.8} = 2.10 \text{ s（保留 3 位有效数字）},
$$

取正根。它落在离原点$12 \times 2.097 = 25.2$ m 处。

(c) 落地时$\mathbf{v} = 12\mathbf{i} + (9.8 - 9.8t)\mathbf{j} = 12\mathbf{i} - 10.75\mathbf{j}$，所以速率为$\sqrt{144 + 115.6} = 16.1\ \text{m s}^{-1}$（保留 3 位有效数字）。检验：落地时的竖直速率$10.75$比开始时的$9.8$略大，因为球落在比出发高度低$1$ m 的地方。
:::
:::

## 轨迹是抛物线

::: theorem 轨迹方程 {#thm-path}
从原点以速率$u$、抛射角$\alpha$抛出的抛体沿曲线

$$
y = x\tan\alpha - \frac{gx^2}{2u^2\cos^2\alpha} = x\tan\alpha - \frac{gx^2}{2u^2}\left(1 + \tan^2\alpha\right),
$$ {#eq-path}

运动，这是一条抛物线，关于通过其最高点的竖直线对称。
:::

::: proof
由[[#thm-independence]]，$x = (u\cos\alpha)t$，所以$t = \dfrac{x}{u\cos\alpha}$（$\alpha \ne 90^\circ$）。代入$y = (u\sin\alpha)t - \tfrac12 gt^2$消去$t$：

$$
y = u\sin\alpha \cdot \frac{x}{u\cos\alpha} - \frac{g}{2}\cdot\frac{x^2}{u^2\cos^2\alpha} = x\tan\alpha - \frac{gx^2}{2u^2\cos^2\alpha}.
$$

第二种形式用到了$\dfrac{1}{\cos^2\alpha} = \sec^2\alpha = 1 + \tan^2\alpha$（[[trigonometry/trig-identities]]）。右边是$x$的二次式，$x^2$的系数为负，所以轨迹是开口向下的抛物线，关于通过其顶点的竖直线对称。
:::

这是[[differentiation/implicit-and-parametric]]中方法的逆用：运动是以$t$为参数的参数曲线，消去$t$就得到它的直角坐标方程。当角度未知时，第二种形式很有用，因为它是$\tan\alpha$的二次式。

::: example 越过墙 {#ex-wall}
[[#ex-kick]]中的球（$u = 25$，$\tan\alpha = \tfrac34$）被踢向$20$ m 外一堵高$3$ m 的墙。它能越过墙吗？
::: solution
当$x = 20$时，由[[#eq-path]]：

$$
y = 20 \times \tfrac34 - \frac{9.8 \times 400}{2 \times 625}\left(1 + \tfrac{9}{16}\right) = 15 - 3.136 \times 1.5625 = 15 - 4.9 = 10.1 \text{ m}.
$$

球在约$10.1$ m 的高度经过墙的上方，比墙高出$7.1$ m。

（直接算：球在$t = \frac{20}{20} = 1$ s 时到达$x = 20$，这时$y = 15 \times 1 - 4.9 \times 1^2 = 10.1$ m。）
:::
:::

::: quiz
一个抛体以$20\ \text{m s}^{-1}$、与水平方向成$60^\circ$抛出。在它轨迹的最高点，速率是多少？
- [ ] $0\ \text{m s}^{-1}$
- [x] $10\ \text{m s}^{-1}$
- [ ] $17.3\ \text{m s}^{-1}$
- [ ] $20\ \text{m s}^{-1}$
::: solution
在最高点竖直分量为零，而水平分量从不改变：$20\cos 60^\circ = 10\ \text{m s}^{-1}$。这就是最高点的速率——飞行中最慢的一点。
:::
:::

::: remark 抛体模型有多好？
这个模型忽略了空气阻力、旋转和物体的大小，并假设$g$恒定、地面平坦。对于在短距离内运动的又重又慢的物体——铅球、从桌边滚落的球——预测与实际很接近。对于轻的或快的物体，实际轨迹比预测的更短、更低，而且不再对称：下降比上升更陡。在非常远的距离上，例如炮弹，地球的弯曲和自转也有影响。
:::

::: application 体育与空气阻力
在许多体育项目中，无空气阻力的模型给出正确的形状，却给出错误的数值。铅球又重又慢，所以模型很好；但推铅球的最佳角度小于$45^\circ$，因为铅球是在离地面一定高度（约$2$ m）出手的，也因为运动员在较低角度能推得更有力。相比之下，高尔夫球受空气影响很大：后旋产生升力，最好的开球离杆角度比$45^\circ$小得多。改进的模型加上阻力和升力，这时方程只能用数值方法求解。
:::

::: history
许多世纪以来，人们遵循亚里士多德的观点，相信炮弹沿直线飞行，直到它的“冲力”耗尽，然后竖直落下。塔尔塔利亚（Niccolò Tartaglia）关于炮术的著作《新科学》（*Nova Scientia*，1537）论证说，轨迹的任何部分都不是真正的直线，而且在$45^\circ$仰角时射程最大。在《关于两门新科学的对话》（*Two New Sciences*，1638）中，伽利略（Galileo Galilei）把水平方向的匀速运动与竖直方向的匀加速运动合在一起，证明了轨迹是抛物线。他还证明了比$45^\circ$高和低同样多的仰角给出相同的射程。
:::

## 后续内容

用矢量形式$\mathbf{r} = \mathbf{u}t + \tfrac12\mathbf{g}t^2$表示的抛体问题通向[[mechanics/variable-acceleration]]，那里加速度不恒定，位置、速度和加速度通过矢量的求导和积分联系起来。抛物线轨迹是参数曲线的一个例子，在[[differentiation/implicit-and-parametric]]中研究。

::: summary
- 抛体只在重力作用下运动；把初速度分解为水平的$u\cos\alpha$和竖直的$u\sin\alpha$。
- 水平运动：速度不变，$x = (u\cos\alpha)t$。竖直运动：加速度恒为$-g$，$y = (u\sin\alpha)t - \frac12 gt^2$。时间$t$把两者联系起来。
- 在水平地面上：$T = \dfrac{2u\sin\alpha}{g}$，$H = \dfrac{u^2\sin^2\alpha}{2g}$，$R = \dfrac{u^2\sin 2\alpha}{g}$。
- 在$45^\circ$时射程最大，为$\dfrac{u^2}{g}$；互余的角给出相同的射程。
- 在最高点，竖直速度为零，但水平速度不为零。
- 轨迹是抛物线$y = x\tan\alpha - \dfrac{gx^2}{2u^2}(1 + \tan^2\alpha)$。
- 抛出点和落地点高度不同时，由竖直方向的运动求出$t$（常常是一个二次方程），再用于水平方向。
:::

## 习题

::: exercise 从悬崖上抛出 {level=1 check="10"}
从高$19.6$ m 的悬崖顶上以$5\ \text{m s}^{-1}$水平抛出一块石头。它落在离崖脚多远处（单位：米）？
::: solution
竖直方向：$19.6 = 4.9t^2$，所以$t^2 = 4$，$t = 2$ s。水平方向：$x = 5 \times 2 = 10$ m。
:::
:::

::: exercise 到达最高点的时间 {level=1 check="2.65"}
一个球以$30\ \text{m s}^{-1}$、与水平方向成$60^\circ$抛出。求它的水平速度分量，以及它到达最高点所用的时间（单位：秒，保留 3 位有效数字）。
::: solution
水平分量：$30\cos 60^\circ = 15\ \text{m s}^{-1}$。竖直分量：$30\sin 60^\circ = 25.98\ \text{m s}^{-1}$。在最高点$v_y = 0$：$0 = 25.98 - 9.8t$，所以$t = 2.65$ s（保留 3 位有效数字）。
:::
:::

::: exercise 有多高？ {level=1 check="2.5"}
一个质点从水平地面以$14\ \text{m s}^{-1}$、与水平方向成$30^\circ$抛出。求它离地面的最大高度（单位：米）。
::: solution
竖直分量：$14\sin 30^\circ = 7\ \text{m s}^{-1}$。$H = \dfrac{7^2}{2 \times 9.8} = \dfrac{49}{19.6} = 2.5$ m。
:::
:::

::: exercise 最大射程 {level=2 check="40.8"}
一个能以$20\ \text{m s}^{-1}$抛出的球，在水平地面上的最大射程是多少？答案以米为单位，保留 3 位有效数字。
::: solution
由[[#cor-max-range]]，在$45^\circ$时射程为$\dfrac{u^2}{g} = \dfrac{400}{9.8} = 40.8$ m（保留 3 位有效数字）。
:::
:::

::: exercise 两个角 {level=2 check="19.9"}
证明：以$15\ \text{m s}^{-1}$抛出的抛体，在水平地面上以$30^\circ$和以$60^\circ$抛出的射程相同，并求这个射程（单位：米，保留 3 位有效数字）。
::: solution
$\sin(2 \times 30^\circ) = \sin 60^\circ$，$\sin(2 \times 60^\circ) = \sin 120^\circ = \sin 60^\circ$，所以射程相等。$R = \dfrac{225\sin 60^\circ}{9.8} = \dfrac{225 \times 0.8660}{9.8} = 19.9$ m（保留 3 位有效数字）。
:::
:::

::: exercise 两秒后的速率 {level=2 check="20.5"}
以初速度$(20\mathbf{i} + 15\mathbf{j})\ \text{m s}^{-1}$踢出一个球，其中$\mathbf{i}$水平，$\mathbf{j}$竖直向上。求$2$ s 后它的速度，以及那时它的速率（单位$\text{m s}^{-1}$，保留 3 位有效数字）。它在上升还是下降？
::: solution
$\mathbf{v} = 20\mathbf{i} + (15 - 9.8 \times 2)\mathbf{j} = (20\mathbf{i} - 4.6\mathbf{j})\ \text{m s}^{-1}$。速率：$\sqrt{400 + 21.16} = \sqrt{421.16} = 20.5\ \text{m s}^{-1}$（保留 3 位有效数字）。竖直分量为负，所以球在下降（它在$t = \frac{15}{9.8} = 1.53$ s 时经过了最高点）。
:::
:::

::: exercise 击中目标 {level=2}
从水平地面以$21\ \text{m s}^{-1}$向同一水平面上$36$ m 外的目标发射一个抛体。求两个可能的抛射角，并证明它们的正切分别是$\tfrac12$和$2$。
::: solution
$36 = \dfrac{441\sin 2\alpha}{9.8}$，所以$\sin 2\alpha = \dfrac{352.8}{441} = 0.8$。于是$2\alpha = 53.13^\circ$或$126.87^\circ$，所以$\alpha = 26.6^\circ$或$63.4^\circ$。

利用$\sin 2\alpha = \dfrac{2\tan\alpha}{1 + \tan^2\alpha} = 0.8$：$2\tan\alpha = 0.8 + 0.8\tan^2\alpha$，即$0.8\tan^2\alpha - 2\tan\alpha + 0.8 = 0$，或$2\tan^2\alpha - 5\tan\alpha + 2 = 0$，所以$(2\tan\alpha - 1)(\tan\alpha - 2) = 0$，$\tan\alpha = \tfrac12$或$2$。
:::
:::

::: exercise 以 45° 落地 {level=3 check="10"}
从塔顶水平抛出一个球，它落在离塔脚$20$ m 的水平地面上，落地时运动方向与水平方向成$45^\circ$。求抛出的速率和塔的高度（单位：米）。
::: hint
以$45^\circ$落地意味着那一刻速度的竖直分量和水平分量相等。
:::
::: solution
设抛出的速率为$u$。球在水平方向走过$20$ m 用时$t = \dfrac{20}{u}$。落地时它的竖直速度为$gt = \dfrac{20g}{u}$，以$45^\circ$落地意味着它等于$u$：$u^2 = 20g = 196$，所以$u = 14\ \text{m s}^{-1}$。

于是$t = \dfrac{20}{14} = \dfrac{10}{7}$ s，高度为$\tfrac12 gt^2 = 4.9 \times \dfrac{100}{49} = 10$ m。
:::
:::

::: exercise 射程与高度 {level=3}
一个抛体从水平地面以抛射角$\alpha$抛出。证明它的射程$R$与最大高度$H$满足$R\tan\alpha = 4H$。推出射程恰好是最大高度四倍时的抛射角。
::: hint
用[[#thm-flight]]的公式和$\sin 2\alpha = 2\sin\alpha\cos\alpha$。
:::
::: solution
$R\tan\alpha = \dfrac{2u^2\sin\alpha\cos\alpha}{g}\cdot\dfrac{\sin\alpha}{\cos\alpha} = \dfrac{2u^2\sin^2\alpha}{g} = 4 \cdot \dfrac{u^2\sin^2\alpha}{2g} = 4H$。

所以当且仅当$\tan\alpha = 1$，即$\alpha = 45^\circ$时，$R = 4H$——这正是射程最大的角。
:::
:::
