一架梯子靠在墙上。已知梯子长$6$米，与地面所成的角是$70^\circ$。梯子能达到墙上多高的地方？仅靠[[geometric-reasoning/pythagoras]]中的勾股定理解决不了这个问题：勾股定理联系的是三条边，而这里只知道一条边和一个角。我们需要一座连接角和长度的桥梁。

这座桥梁就是**三角学**，这个词源自希腊语，意思是“测量三角形”。这一课我们认识它的三个基本工具——角的正弦、余弦和正切，并用它们求直角三角形中未知的边和角。学完这一课，梯子问题一行就能解决。

## 边的名称

在直角三角形中，直角所对的边最长，叫做**斜边**。另外两条边的名称取决于我们关注的是哪个角。

::: definition 对边、邻边和斜边 {#def-sides}
在直角三角形中，取两个锐角中的一个，记作$\theta$（希腊字母，读作“西塔”）。那么

- **斜边**是直角所对的边；
- **对边**是三角形中与$\theta$相对、不与$\theta$相接的那条边；
- **邻边**是从$\theta$的顶点通向直角顶点的那条边。

构成角$\theta$的两条边是斜边和邻边。
:::

如果换成另一个锐角，斜边不变，但对边和邻边互换。所以总要**先**标出所研究的角，**再**标边：画出三角形，标出$\theta$，在直角所对的边上写“斜”，在$\theta$所对的边上写“对”，剩下的边写“邻”。

::: widget polygon
points: 0,0; 8,0; 8,6
angles: true
lengths: true
caption: 直角在右下方的直角三角形。上下拖动上方的顶点（保持它在直角的正上方），观察左下角的角和三条边长怎样变化。竖直边与斜边的比只取决于这个角。
:::

## 三个比

画两个有同一个锐角$\theta$的直角三角形，一个小，一个大。它们的角相同（$\theta$、$90^\circ$和$90^\circ - \theta$），所以它们**相似**（见[[similarity-circles-vectors/similarity]]）：一个是另一个的放大。每条边都乘以同一个相似比，所以任意两条边的**比**在两个三角形中都相同。这个比只取决于角，与三角形的大小无关。它值得有一个名字。

::: definition 正弦、余弦和正切 {#def-ratios}
对于直角三角形中的锐角$\theta$，

$$
\sin\theta = \frac{\text{对边}}{\text{斜边}}, \qquad \cos\theta = \frac{\text{邻边}}{\text{斜边}}, \qquad \tan\theta = \frac{\text{对边}}{\text{邻边}}.
$$ {#eq-sohcahtoa}

它们分别叫做$\theta$的**正弦**、**余弦**和**正切**，统称为锐角三角函数。记法很简单：正弦是“对边比斜边”，余弦是“邻边比斜边”，正切是“对边比邻边”（英语国家的学生用口诀**SOHCAHTOA**来记，即**S**in = **O**pp/**H**yp，**C**os = **A**dj/**H**yp，**T**an = **O**pp/**A**dj）。
:::

::: theorem 比值只取决于角 {#thm-well-defined}
如果两个直角三角形有一个公共的锐角$\theta$，那么[[#eq-sohcahtoa]]中的比在两个三角形中相同。所以$\sin\theta$、$\cos\theta$和$\tan\theta$是只由$\theta$确定的数。
:::

::: proof
设两个三角形为$ABC$和$A'B'C'$，直角在$C$和$C'$处，角$\theta$在$A$和$A'$处。第三个角都是$180^\circ - 90^\circ - \theta = 90^\circ - \theta$，所以两个三角形三个角分别相等，因而相似。于是存在相似比$k > 0$，使$A'B' = k\,AB$，$B'C' = k\,BC$，$A'C' = k\,AC$。于是

$$
\frac{B'C'}{A'B'} = \frac{k\,BC}{k\,AB} = \frac{BC}{AB},
$$

所以两个三角形中“对边÷斜边”的值相同。对另外两个比，同样可以约去$k$。
:::

由定义直接得出两个事实。斜边是最长的边，所以对于锐角，$0 < \sin\theta < 1$，$0 < \cos\theta < 1$。正切没有这样的限制：当$\theta$接近$90^\circ$时，对边比邻边长得多，$\tan\theta$很大。

::: intuition 斜边为1的三角形
让斜边恰好等于$1$。那么对边**就是**$\sin\theta$，邻边**就是**$\cos\theta$，因为除以$1$不改变任何东西。当$\theta$从接近$0^\circ$增大到接近$90^\circ$时，三角形逐渐“立起来”：对边从几乎为$0$增长到几乎为$1$，邻边从几乎为$1$缩短到几乎为$0$。所以角增大时，正弦增大，余弦减小。这幅长度为$1$的斜边像钟表指针一样转动的图景，是[[trigonometry/trig-graphs]]的关键。
:::

计算器里存有这些比值。确认计算器处于**角度制**（屏幕上有小小的 D 或 DEG），然后试一试$\sin 30^\circ = 0.5$和$\tan 45^\circ = 1$。在有一个$45^\circ$角的直角三角形中，另一个锐角也是$45^\circ$，所以两条直角边相等，它们的比是$1$。

直角三角形的两个锐角之和是$90^\circ$，它们**互余**。从另一个角来看这个三角形，对边和邻边互换，由此得到正弦和余弦之间一个漂亮的联系。

::: theorem 互余两角的正弦和余弦 {#thm-complement}
对每个锐角$\theta$，

$$
\sin(90^\circ - \theta) = \cos\theta \qquad\text{且}\qquad \cos(90^\circ - \theta) = \sin\theta.
$$
:::

::: proof
在有锐角$\theta$的直角三角形中，另一个锐角是$90^\circ - \theta$。$90^\circ - \theta$的对边就是$\theta$的邻边，而两个角的斜边相同。所以

$$
\sin(90^\circ - \theta) = \frac{(90^\circ - \theta) \text{ 的对边}}{\text{斜边}} = \frac{\theta \text{ 的邻边}}{\text{斜边}} = \cos\theta.
$$

交换两个角的地位，就得到第二个等式。
:::

余弦的英文名 cosine 记录了这个事实：它是**余**角（**co**mplementary angle）的正弦。例如，$\cos 20^\circ = \sin 70^\circ \approx 0.940$。

::: quiz
一个直角三角形的三边是$5$、$12$和$13$。角$\theta$是长为$5$的边所对的角。$\cos\theta$等于多少？
- [ ] $\dfrac{5}{13}$
- [x] $\dfrac{12}{13}$
- [ ] $\dfrac{5}{12}$
- [ ] $\dfrac{12}{5}$
::: solution
斜边是最长的边$13$。$\theta$的对边是$5$，所以邻边是$12$。于是$\cos\theta = \dfrac{\text{邻边}}{\text{斜边}} = \dfrac{12}{13}$。（$\dfrac{5}{13}$是$\sin\theta$，$\dfrac{5}{12}$是$\tan\theta$。）
:::
:::

## 求未知的边

要求一条边，需要知道另一条边和一个锐角。方法分四步。

1. 从已知的角出发，标出斜边、对边、邻边。
2. 确定已知哪条边、要求哪条边；选用恰好包含这两条边的那个比（对边比斜边、邻边比斜边或对边比邻边）。
3. 写出方程，例如$\sin 35^\circ = \dfrac{x}{12}$。
4. 变形并计算。如果未知数在分子上，就乘；如果在分母上，未知数和比值互换位置。

::: example 未知数在分子上 {#ex-opposite}
一个直角三角形的斜边是$12$ cm，一个锐角是$35^\circ$。求$35^\circ$角的对边，保留$3$位有效数字。
::: solution
已知斜边$= 12$，要求对边，所以用正弦：

$$
\sin 35^\circ = \frac{x}{12} \quad\Longrightarrow\quad x = 12\sin 35^\circ = 12 \times 0.5736\ldots = 6.8829\ldots
$$

这条边是$6.88$ cm。快速检验：$35^\circ$比$45^\circ$小一点，所以对边应比斜边的一半多一点——$6.88$正是如此。
:::
:::

::: example 未知数在分母上 {#ex-hyp}
一个直角三角形有一个$52^\circ$的角，它的邻边是$8$ cm。求斜边。
::: solution
已知邻边$= 8$，要求斜边，所以用余弦：

$$
\cos 52^\circ = \frac{8}{h} \quad\Longrightarrow\quad h\cos 52^\circ = 8 \quad\Longrightarrow\quad h = \frac{8}{\cos 52^\circ} = \frac{8}{0.6156\ldots} = 12.994\ldots
$$

斜边是$13.0$ cm（保留$3$位有效数字）。它比$8$ cm长，斜边理应如此。
:::
:::

::: warning 乘还是除？
当未知数在分母上时，很多学生写成$h = 8\cos 52^\circ \approx 4.93$。这个答案比邻边还短，对斜边来说是不可能的。要正确地解$\cos 52^\circ = \dfrac{8}{h}$：两边乘以$h$，再除以$\cos 52^\circ$。检查一下答案的大小是否合理，每次都能发现这个错误。
:::

现在回到梯子。梯子是斜边，长$6$ m，墙上的高度是$70^\circ$角的对边，所以高度是$6\sin 70^\circ \approx 5.64$ m。梯子底端离墙$6\cos 70^\circ \approx 2.05$ m。

## 求未知的角

要反过来由比值求角，需要逆运算。

::: definition 反正弦、反余弦和反正切 {#def-inverse}
如果锐角$\theta$满足$\sin\theta = k$，那么$\theta = \sin^{-1}k$，读作“$k$的反正弦”。同样，由$\cos\theta = k$得$\theta = \cos^{-1}k$，由$\tan\theta = k$得$\theta = \tan^{-1}k$。在计算器上，它们是 sin、cos、tan 键的 SHIFT（或 2nd）功能。
:::

这里的$-1$不表示倒数：$\sin^{-1}0.5 = 30^\circ$，而$\dfrac{1}{\sin 30^\circ} = 2$。这个记号的意思是“正弦等于……的那个角”。

::: example 由两条边求角 {#ex-angle}
一个直角三角形的两条直角边是$5$ cm和$7$ cm。求$5$ cm边所对的角，精确到$0.1^\circ$。
::: solution
从这个角来看，$5$ cm的边是对边，$7$ cm的边是邻边。所以

$$
\tan\theta = \frac{5}{7} \quad\Longrightarrow\quad \theta = \tan^{-1}\left(\frac{5}{7}\right) = 35.537\ldots^\circ.
$$

这个角是$35.5^\circ$。另一个锐角是$90^\circ - 35.5^\circ = 54.5^\circ$，它是较大的那个角，理应如此，因为它所对的边较长。
:::
:::

::: example 轮椅坡道 {#ex-ramp}
一条坡道长$6$ m，升高$0.8$ m。求它与水平面所成的角，以及它覆盖的水平距离。
::: solution
坡道是斜边，升高的高度是底端角$\theta$的对边：

$$
\sin\theta = \frac{0.8}{6} \quad\Longrightarrow\quad \theta = \sin^{-1}\left(\frac{0.8}{6}\right) = 7.66^\circ \text{（保留3位有效数字）}.
$$

求水平距离$d$用勾股定理，这样可以避免用已经取过近似值的角继续计算：

$$
d = \sqrt{6^2 - 0.8^2} = \sqrt{35.36} = 5.95 \text{ m（保留3位有效数字）}.
$$
:::
:::

::: remark 保持完整的精确度
在多步计算中，把未取近似的值保存在计算器的存储器里，只对最终答案取近似。把角取近似为$7.7^\circ$再拿来计算，可能会改变下一个长度的第三位有效数字。
:::

## 仰角和俯角

测量员、海员和工程师用两种角来描述视线的倾斜程度。

::: definition 仰角和俯角 {#def-elevation}
**向上**看一个物体时，视线与水平线所成的角叫做**仰角**。**向下**看时，视线与水平线所成的角叫做**俯角**。
:::

两种角都从**水平线**量起，绝不从竖直线量起。如果站在悬崖上的人看一条船的俯角是$28^\circ$，那么——由于崖顶的水平线与海面平行——从船上看崖顶的仰角也是$28^\circ$（内错角，见[[geometric-reasoning/parallel-lines]]）。

::: example 树的高度 {#ex-tree}
米娅站在水平地面上，离一棵树的底部$50$ m。从她的眼睛看树顶的仰角是$28^\circ$，她的眼睛离地面$1.5$ m。这棵树有多高？
::: solution
从米娅的眼睛向树画一条水平线。它长$50$ m，是$28^\circ$角的邻边；树在眼睛高度以上的部分$h$是对边。所以

$$
\tan 28^\circ = \frac{h}{50} \quad\Longrightarrow\quad h = 50\tan 28^\circ = 26.585\ldots \text{ m}.
$$

再加上她眼睛的高度：这棵树高$26.585 + 1.5 \approx 28.1$ m。
:::
:::

::: application 不用到达就能测量
在有卫星之前，地图是用**三角测量**绘制的：测量员非常仔细地测量一条基线，然后只测量到远处山顶的角，再用三角学把这些角变成距离。在许多千米的范围内，角很容易测得精确，而卷尺不行。同样的思想可以求出山的高度、河的宽度，以地球的公转轨道为基线，还能求出邻近恒星的距离。
:::

::: quiz
从一座高$40$ m的灯塔顶上看一条船的俯角是$15^\circ$。哪个式子给出灯塔底部到船的距离？
- [ ] $40\tan 15^\circ$
- [x] $\dfrac{40}{\tan 15^\circ}$
- [ ] $40\sin 15^\circ$
- [ ] $\dfrac{40}{\sin 15^\circ}$
::: solution
从船上看灯塔顶的仰角也是$15^\circ$。从船来看，高度$40$ m是对边，距离$d$是邻边，所以$\tan 15^\circ = \dfrac{40}{d}$，$d = \dfrac{40}{\tan 15^\circ} \approx 149$ m。俯角小说明船离得远，这是合理的。
:::
:::

::: history
三角学起源于天文学。从公元前2世纪的希帕霍斯（Hipparchus）到公元150年前后的托勒密（Ptolemy），希腊天文学家使用的是**弦**表：圆心角给定时，它所截的圆的弦长。印度数学家，其中包括公元500年前后的阿耶波多（Aryabhata），改用**半**弦，这恰好就是半径为$1$的圆中我们的正弦。表示它的梵语词传入阿拉伯语，后来在12世纪的一部拉丁语译本中变成了 *sinus*，“sine”一词即由此而来。正切表是伊斯兰世界的天文学家发展起来的，他们用竖杆投下的影子长度来计时。
:::

## 后续内容

这一课中的比是本课程其他一切内容的出发点。[[trigonometry/exact-values]]求出像$\sin 60^\circ = \dfrac{\sqrt3}{2}$这样的特殊角的三角函数值，并研究空间中的问题；[[trigonometry/sine-and-cosine-rules]]处理没有直角的三角形；[[trigonometry/trig-graphs]]把正弦、余弦和正切推广到任意大小的角，使它们成为描述波动的函数。

::: summary
- 从角$\theta$出发标边：**斜边**（直角所对的边）、**对边**（$\theta$所对的边）、**邻边**（$\theta$旁边的直角边）。
- 对边比斜边、邻边比斜边、对边比邻边（SOHCAHTOA）：$\sin\theta = \dfrac{\text{对边}}{\text{斜边}}$，$\cos\theta = \dfrac{\text{邻边}}{\text{斜边}}$，$\tan\theta = \dfrac{\text{对边}}{\text{邻边}}$。
- 这些比只取决于角，因为角相同的三角形相似。
- $\sin(90^\circ - \theta) = \cos\theta$，$\cos(90^\circ - \theta) = \sin\theta$。
- 求边时，选用联系已知边和所求边的那个比；求角时，用$\sin^{-1}$、$\cos^{-1}$或$\tan^{-1}$。
- 仰角和俯角都从水平线量起。
- 检查答案的大小：斜边总是最长的边。
:::

## 习题

::: exercise 由斜边求对边 {level=1 check="6.43"}
一个直角三角形的斜边是$10$ cm，有一个$40^\circ$的角。求$40^\circ$角的对边，保留$3$位有效数字。
::: solution
$\sin 40^\circ = \dfrac{x}{10}$，所以$x = 10\sin 40^\circ = 6.427\ldots \approx 6.43$ cm。
:::
:::

::: exercise 用正切 {level=1 check="4.20"}
在一个直角三角形中，$25^\circ$角的邻边是$9$ m。求这个角的对边，保留$3$位有效数字。
::: solution
$\tan 25^\circ = \dfrac{x}{9}$，所以$x = 9\tan 25^\circ = 4.196\ldots \approx 4.20$ m。
:::
:::

::: exercise 由正弦求角 {level=1 check="26.4"}
一个直角三角形的斜边是$9$ cm，角$\theta$的对边是$4$ cm。求$\theta$的度数，精确到$0.1^\circ$。
::: solution
$\sin\theta = \dfrac49$，所以$\theta = \sin^{-1}\left(\dfrac49\right) = 26.38\ldots^\circ \approx 26.4^\circ$。
:::
:::

::: exercise 求斜边 {level=2 check="8.49"}
在一个直角三角形中，$62^\circ$角的对边是$7.5$ cm。求斜边，保留$3$位有效数字。
::: solution
$\sin 62^\circ = \dfrac{7.5}{h}$，所以$h = \dfrac{7.5}{\sin 62^\circ} = 8.494\ldots \approx 8.49$ cm。它比$7.5$ cm长，理应如此。
:::
:::

::: exercise 从悬崖上看船 {level=2 check="28.1"}
一座悬崖高$80$ m。一条船离悬崖底部$150$ m。求从崖顶看船的俯角，精确到$0.1^\circ$。
::: solution
从崖顶看船的俯角等于从船上看崖顶的仰角。从船来看，悬崖（$80$ m）是对边，距离（$150$ m）是邻边，所以$\tan\theta = \dfrac{80}{150}$，$\theta = \tan^{-1}\left(\dfrac{80}{150}\right) = 28.07\ldots^\circ \approx 28.1^\circ$。
:::
:::

::: exercise 等腰三角形 {level=2 check="53.1"}
一个等腰三角形的两腰都是$10$ cm，底边是$12$ cm。求每个底角的大小，精确到$0.1^\circ$。
::: hint
对称轴把这个三角形分成两个直角三角形。
:::
::: solution
从顶点出发的对称轴垂直于底边，且交于底边的中点。每一半都是直角三角形，斜边为$10$ cm，底角的邻边为$6$ cm。所以$\cos\theta = \dfrac{6}{10}$，$\theta = \cos^{-1}(0.6) = 53.13\ldots^\circ \approx 53.1^\circ$。
:::
:::

::: exercise 圆内接五边形 {level=3 check="29.4"}
一个正五边形的五个顶点都在半径为$5$ cm的圆上。求这个五边形的周长，保留$3$位有效数字。
::: hint
连接圆心和两个相邻的顶点。圆心处的角是多少？把这个等腰三角形分成两个直角三角形。
:::
::: solution
连接圆心和五个顶点，得到五个全等的等腰三角形，每个在圆心处的角为$\dfrac{360^\circ}{5} = 72^\circ$，两腰都是$5$ cm。其中一个的对称轴把它分成两个直角三角形，斜边为$5$，圆心处的角为$36^\circ$。半条边是这个角的对边，所以半条边是$5\sin 36^\circ$，一条边是$10\sin 36^\circ = 5.877\ldots$ cm。周长是$5 \times 10\sin 36^\circ = 50\sin 36^\circ = 29.38\ldots \approx 29.4$ cm。
:::
:::

::: exercise 两个仰角 {level=3 check="27.3"}
从水平地面上的点$A$看一座塔顶的仰角是$30^\circ$。从沿直线向塔走近$20$ m的点$B$看，仰角是$45^\circ$。求塔高，保留$3$位有效数字。（用$\tan 30^\circ = \dfrac{1}{\sqrt3}$和$\tan 45^\circ = 1$。）
::: hint
设塔高为$h$，$B$到塔底的距离为$x$。列出两个方程。
:::
::: solution
从$B$看：$\tan 45^\circ = \dfrac{h}{x}$，所以$x = h$。从$A$看，距离是$x + 20 = h + 20$，所以

$$
\tan 30^\circ = \frac{h}{h + 20} \quad\Longrightarrow\quad \frac{1}{\sqrt3} = \frac{h}{h + 20} \quad\Longrightarrow\quad h + 20 = \sqrt3\,h.
$$

所以$h(\sqrt3 - 1) = 20$，$h = \dfrac{20}{\sqrt3 - 1} = 10(\sqrt3 + 1) = 27.32\ldots \approx 27.3$ m。
:::
:::

::: exercise 一个证明 {level=3}
设$\theta$是锐角。证明$\sin\theta + \cos\theta > 1$且$\tan\theta > \sin\theta$。
::: hint
用斜边为$1$的三角形，以及三角形两边之和大于第三边这一事实。
:::
::: solution
画一个锐角为$\theta$、斜边为$1$的直角三角形。那么对边是$\sin\theta$，邻边是$\cos\theta$。在任何三角形中，两边之和大于第三边（两点之间线段最短），所以$\sin\theta + \cos\theta > 1$。

对于第二个不等式，$\tan\theta = \dfrac{\text{对边}}{\text{邻边}}$和$\sin\theta = \dfrac{\text{对边}}{\text{斜边}}$的分子相同，而邻边比斜边短。同一个正数除以较小的正数，结果较大，所以$\tan\theta > \sin\theta$。
:::
:::
