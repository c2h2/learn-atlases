一艘船从港口出发，沿方位角$060^\circ$航行$12$ km，然后转向，沿方位角$170^\circ$航行$8$ km。现在它离港口多远？画出航线，得到一个三角形——但不是直角三角形，所以[[trigonometry/right-angled-triangles]]中的锐角三角函数（SOHCAHTOA）不能直接使用。

这一课给出三个对**每个**三角形都成立的结论：三角形面积公式、**正弦定理**和**余弦定理**。每一个都通过把三角形分成两个直角三角形来证明。有了它们，只要知道三角形的三个元素（其中至少有一条边），就能求出它所有的边和角。

## 三角形的记号

::: definition 标准记号 {#def-labels}
在三角形$ABC$中，各顶点处的角叫做$A$、$B$、$C$，每个角的**对边**用相同的小写字母表示：$a = BC$是$A$的对边，$b = CA$是$B$的对边，$c = AB$是$C$的对边。
:::

用这种记号，下面的每个公式说的都是“角和它的对边”这样的对子，并且把字母轮换（$A \to B \to C \to A$）后仍然成立。

这一课中的三角形可以有钝角，所以我们需要$90^\circ$到$180^\circ$之间的角的正弦和余弦。计算器能给出它们，[[trigonometry/trig-graphs]]会解释它们的由来。目前知道两个事实就够了：

$$
\sin(180^\circ - \theta) = \sin\theta, \qquad \cos(180^\circ - \theta) = -\cos\theta.
$$ {#eq-supplement}

所以$\sin 150^\circ = \sin 30^\circ = \dfrac12$，而$\cos 150^\circ = -\cos 30^\circ = -\dfrac{\sqrt3}{2}$。钝角的余弦是负的，正弦是正的。

::: widget polygon
points: 0,0; 7,0; 2,4
angles: true
lengths: true
caption: 拖动顶点。无论形状如何，正弦定理$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$都成立：用显示的边长和角来验证。把一个角变成钝角，注意最长的边总是对着最大的角。
:::

## 三角形的面积

你知道三角形的面积是$\tfrac12 \times \text{底} \times \text{高}$。三角学可以由一条边和一个角求出高。

::: theorem 三角形面积公式 {#thm-area}
在任意三角形$ABC$中，

$$
\text{面积} = \frac12ab\sin C.
$$ {#eq-area}

用文字来说：两边之积的一半，乘以这两边夹角的正弦。轮换字母，面积也等于$\tfrac12bc\sin A$和$\tfrac12ca\sin B$。
:::

::: proof
以$BC = a$为底，从$A$向直线$BC$作垂线，垂足为$D$；设高$h = AD$。如果$C$是锐角，三角形$ADC$在$D$处是直角，斜边$AC = b$，所以$h = b\sin C$。如果$C$是钝角，$D$在$BC$越过$C$的延长线上，角$ACD$等于$180^\circ - C$，所以由[[#eq-supplement]]，$h = b\sin(180^\circ - C) = b\sin C$。如果$C = 90^\circ$，那么$h = b = b\sin 90^\circ$。在每种情况下，

$$
\text{面积} = \frac12 \times a \times h = \frac12ab\sin C.
$$
:::

::: example 求面积 {#ex-area}
一个三角形有两条边为$6$ cm和$9$ cm，它们的夹角是$110^\circ$。求它的面积。
::: solution
由[[#thm-area]]，面积$= \dfrac12 \times 6 \times 9 \times \sin 110^\circ = 27\sin 110^\circ = 25.37\ldots \approx 25.4$ cm²。
:::
:::

::: warning 角必须是两边的夹角
在$\tfrac12ab\sin C$中，角$C$是边$a$和$b$**之间**的角（夹角）。用两条边和别的角会得到错误的面积。如果已知的角不是已知两边的夹角，先用正弦定理求出三角形更多的元素。
:::

## 正弦定理

::: theorem 正弦定理 {#thm-sine-rule}
在任意三角形$ABC$中，

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C},
$$ {#eq-sine-rule}

或者倒过来写成$\dfrac{\sin A}{a} = \dfrac{\sin B}{b} = \dfrac{\sin C}{c}$。
:::

::: proof
三角形的面积可以用它三个角中的任何一个来计算，所以由[[#thm-area]]，

$$
\frac12bc\sin A = \frac12ca\sin B = \frac12ab\sin C.
$$

把三个式子都除以正数$\tfrac12abc$：

$$
\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}.
$$

取倒数，就得到[[#eq-sine-rule]]。
:::

正弦定理是说：每条边与它所对角的正弦成正比。当已知一条边和它的对角——一个完整的“对子”——以及另一条边或另一个角时，就用它。只写出需要的两个分式。

::: example 求边 {#ex-sine-side}
在三角形$ABC$中，$A = 48^\circ$，$B = 70^\circ$，$a = 12$ cm。求$b$和$c$。
::: solution
$a$和$A$这一对是完整的。由正弦定理，

$$
\frac{b}{\sin 70^\circ} = \frac{12}{\sin 48^\circ} \quad\Longrightarrow\quad b = \frac{12\sin 70^\circ}{\sin 48^\circ} = 15.17\ldots \approx 15.2 \text{ cm}.
$$

第三个角是$C = 180^\circ - 48^\circ - 70^\circ = 62^\circ$，所以

$$
c = \frac{12\sin 62^\circ}{\sin 48^\circ} = 14.25\ldots \approx 14.3 \text{ cm}.
$$

检验：最大的角$70^\circ$对着最长的边$b$。
:::
:::

::: example 求角 {#ex-sine-angle}
在三角形$ABC$中，$a = 9$ cm，$b = 7$ cm，$A = 75^\circ$。求$B$。
::: solution
未知数是角，所以用正弦在分子上的形式：

$$
\frac{\sin B}{7} = \frac{\sin 75^\circ}{9} \quad\Longrightarrow\quad \sin B = \frac{7\sin 75^\circ}{9} = 0.7512\ldots
$$

所以$B = \sin^{-1}(0.7512\ldots) = 48.7^\circ$（精确到$0.1^\circ$）。$B$会不会是钝角$180^\circ - 48.7^\circ = 131.3^\circ$？不会：那样$A + B = 206.3^\circ > 180^\circ$。而且$b < a$，所以$B$一定比$A$小。
:::
:::

## 两解的情形

上一个例题隐藏着一个微妙之处。由于$\sin\theta = \sin(180^\circ - \theta)$，当$0 < k < 1$时，方程$\sin B = k$在$0^\circ$到$180^\circ$之间有**两个**解：一个锐角$B_1 = \sin^{-1}k$和一个钝角$B_2 = 180^\circ - B_1$。计算器只给出$B_1$。

::: widget plot
f: sin(x*pi/180)
x: 0, 180
y: 0, 1.1
hlines: 0.9183
points: 66.67,0.9183; 113.33,0.9183
caption: $0^\circ \le x \le 180^\circ$时$\sin x$的图象关于$x = 90^\circ$对称。水平直线$y = 0.9183$与它交于两点，在$66.7^\circ$和$113.3^\circ$处：两个角的正弦相同。只有其中一个来自$\sin^{-1}$。
:::

::: theorem 两解的情形 {#thm-ambiguous}
设已知两边$a$、$b$和$a$的对角$A$，且$A$是锐角。如果$b\sin A < a < b$，那么有**两个**不同的三角形满足这些条件：一个$B$是锐角，一个$B$是钝角。如果$a \ge b$，恰有一个三角形；如果$a = b\sin A$，恰有一个（$B = 90^\circ$）；如果$a < b\sin A$，没有三角形。
:::

::: proof
画出边$b = AC$和$A$处的角$A$，从$A$出发的射线上必定有点$B$。$C$到这条射线的距离是$h = b\sin A$。以$C$为圆心、$a$为半径的圆表示$B$可能在的位置。如果$a < h$，圆与射线不相交：没有三角形。如果$a = h$，圆与射线相切于垂足：一个直角三角形。如果$h < a < b$，圆与直线交于两点，两个交点都在射线上，在$A$的同一侧（因为$a < b = AC$，点$A$在圆外）：两个三角形，它们关于垂线互为镜像，所以它们在$B$处的角之和是$180^\circ$。如果$a \ge b$，一个交点在射线上，另一个在$A$的后面（当$a = b$时就在$A$处），所以只可能有一个三角形。
:::

::: example 两个三角形 {#ex-ambiguous}
在三角形$ABC$中，$A = 40^\circ$，$a = 7$ cm，$b = 10$ cm。求$B$和$c$的可能值。
::: solution
由正弦定理，

$$
\sin B = \frac{10\sin 40^\circ}{7} = 0.9182\ldots
$$

所以$B = 66.7^\circ$或$B = 180^\circ - 66.7^\circ = 113.3^\circ$。两个都可能，因为每种情况下都有$A + B < 180^\circ$（事实上$b\sin A \approx 6.43 < 7 < 10$）。

如果$B = 66.67^\circ$，那么$C = 180^\circ - 40^\circ - 66.67^\circ = 73.33^\circ$，$c = \dfrac{7\sin 73.33^\circ}{\sin 40^\circ} \approx 10.4$ cm。

如果$B = 113.33^\circ$，那么$C = 26.67^\circ$，$c = \dfrac{7\sin 26.67^\circ}{\sin 40^\circ} \approx 4.89$ cm。
:::
:::

::: warning 轻信计算器给出的角
当正弦定理给出$\sin B = k$时，计算器只返回锐角$\sin^{-1}k$。每次用正弦定理求角时，都要停下来检验与它互补的钝角$180^\circ - \sin^{-1}k$：把它与已知的角相加。如果和小于$180^\circ$，就存在第二个三角形，题目必须说明指的是哪一个（例如“$B$是钝角”）；如果和等于或大于$180^\circ$，钝角就不可能。一个简便的判断方法：如果所求角的对边是两条已知边中较短的那条，这个角就是锐角，不会有两解。
:::

::: quiz
在三角形$ABC$中，$A = 30^\circ$，$b = 10$ cm，$a = 4$ cm。满足这些条件的三角形有几个？
- [x] 没有
- [ ] 一个
- [ ] 两个
- [ ] 无数个
::: solution
$\sin B = \dfrac{10\sin 30^\circ}{4} = \dfrac{5}{4} > 1$，正弦不可能取这个值。从几何上看，$C$到直线$AB$的最短距离是$b\sin A = 5$ cm，所以$4$ cm的边够不着。
:::
:::

## 余弦定理

当已知条件中没有一条边连同它的对角——已知两边及其夹角，或已知三边——正弦定理就无从下手。余弦定理可以。

::: theorem 余弦定理 {#thm-cosine-rule}
在任意三角形$ABC$中，

$$
a^2 = b^2 + c^2 - 2bc\cos A,
$$ {#eq-cosine-rule}

变形后可以由三边求角：

$$
\cos A = \frac{b^2 + c^2 - a^2}{2bc}.
$$ {#eq-cosine-angle}
:::

::: proof
从$C$向直线$AB$作垂线，垂足为$D$，设$h = CD$。先设$A$是锐角，且$D$在$A$与$B$之间。在斜边为$b$的直角三角形$ADC$中，

$$
AD = b\cos A, \qquad h = b\sin A, \qquad\text{且}\qquad h^2 + AD^2 = b^2
$$

（勾股定理）。于是$DB = c - b\cos A$，在三角形$BDC$中用勾股定理得

$$
\begin{aligned}
a^2 &= h^2 + (c - b\cos A)^2 \\
&= h^2 + c^2 - 2bc\cos A + b^2\cos^2 A \\
&= \bigl(h^2 + AD^2\bigr) + c^2 - 2bc\cos A \\
&= b^2 + c^2 - 2bc\cos A.
\end{aligned}
$$

如果$D$在$B$的外侧，用$DB = b\cos A - c$做同样的计算，它的平方相同。如果$A$是钝角，$D$在$BA$越过$A$的延长线上，$AD = b\cos(180^\circ - A) = -b\cos A$，而$DB$仍是$c - b\cos A$，所以计算不变。如果$A = 90^\circ$，$\cos A = 0$，余弦定理就是勾股定理本身。
:::

::: intuition 带修正项的勾股定理
当$A = 90^\circ$时，余弦定理就是$a^2 = b^2 + c^2$。$-2bc\cos A$这一项是对不是直角的角所作的修正。如果$A$是锐角，$\cos A > 0$，$a^2$**小于**$b^2 + c^2$：把角合拢会使$B$和$C$靠近。如果$A$是钝角，$\cos A < 0$，$a^2$**大于**$b^2 + c^2$。所以$b^2 + c^2 - a^2$的符号立刻告诉你$a$所对的角是锐角、直角还是钝角。
:::

::: example 已知两边及其夹角 {#ex-cosine-side}
在三角形$ABC$中，$b = 8$ cm，$c = 11$ cm，$A = 38^\circ$。求$a$。
::: solution
由余弦定理，

$$
a^2 = 8^2 + 11^2 - 2 \times 8 \times 11 \times \cos 38^\circ = 185 - 176\cos 38^\circ = 46.30\ldots
$$

所以$a = \sqrt{46.30\ldots} = 6.80\ldots \approx 6.81$ cm。
:::
:::

::: example 已知三边 {#ex-cosine-angle}
一个三角形的三边是$5$ cm、$7$ cm和$9$ cm。求它的最大角。
::: solution
最大角对着最长边$9$ cm。由[[#eq-cosine-angle]]，

$$
\cos\theta = \frac{5^2 + 7^2 - 9^2}{2 \times 5 \times 7} = \frac{25 + 49 - 81}{70} = -\frac{7}{70} = -0.1,
$$

所以$\theta = \cos^{-1}(-0.1) = 95.7^\circ$（精确到$0.1^\circ$）。余弦是负的，所以这个角是钝角。与正弦定理不同，余弦定理从不留下两解的问题：$-1$到$1$之间的每个余弦值都恰好对应$0^\circ$到$180^\circ$之间的一个角。
:::
:::

::: example 一块地的面积 {#ex-field}
一块三角形土地的三边是$40$ m、$55$ m和$70$ m。求它的面积，精确到$1$平方米。
::: solution
面积公式需要一个角，所以先用余弦定理求一个角。任何一个角都可以；取$40$ m和$55$ m两边的夹角$\theta$，它对着$70$ m的边：

$$
\cos\theta = \frac{40^2 + 55^2 - 70^2}{2 \times 40 \times 55} = \frac{1600 + 3025 - 4900}{4400} = -\frac{275}{4400} = -0.0625.
$$

所以$\theta = 93.58\ldots^\circ$，比直角大一点。于是

$$
\text{面积} = \frac12 \times 40 \times 55 \times \sin\theta = 1100\sin 93.58\ldots^\circ = 1097.8\ldots \approx 1098 \text{ m}^2.
$$

第二步计算时，把未取近似的角保存在计算器里。还有一个直接由三边求面积的公式——海伦公式，它给出同样的值。
:::
:::

::: quiz
在三角形$PQR$中，已知$p = 9$，$q = 12$，角$R = 50^\circ$。第一步最好做什么？
- [ ] 用正弦定理求$P$
- [x] 用余弦定理求$r$
- [ ] 用锐角三角函数（SOHCAHTOA）求$r$
- [ ] 用面积公式求$P$
::: solution
已知角$R$是两条已知边$p$和$q$的夹角，没有完整的“边—角”对子，所以正弦定理无从下手。余弦定理给出$r^2 = p^2 + q^2 - 2pq\cos R$。这里没有直角，所以锐角三角函数的定义不适用。
:::
:::

::: remark 用哪个定理？
- 已知一条边和它的对角：用**正弦定理**。
- 已知两边及其夹角，或已知三边：用**余弦定理**。
- 第一步之后，通常就有了完整的对子，用正弦定理完成剩下的工作。求角时，余弦定理比正弦定理更稳妥，因为它没有两解的情形。
:::

::: example 那艘船 {#ex-ship}
解决本课开头的问题：一艘船从港口$A$出发，沿方位角$060^\circ$航行$12$ km到$B$，再沿方位角$170^\circ$航行$8$ km到$C$。求距离$AC$，以及$C$相对于$A$的方位角。
::: solution
在$B$处，指北方向线与$A$处的指北方向线平行，所以$A$相对于$B$的方位角是$060^\circ + 180^\circ = 240^\circ$。角$ABC$是方向$BA$（$240^\circ$）与方向$BC$（$170^\circ$）之差：$\angle ABC = 70^\circ$。由余弦定理，

$$
AC^2 = 12^2 + 8^2 - 2 \times 12 \times 8 \times \cos 70^\circ = 208 - 192\cos 70^\circ = 142.33\ldots,
$$

所以$AC = 11.9$ km（保留$3$位有效数字）。求$A$处的角，用正弦定理：

$$
\sin\angle BAC = \frac{8\sin 70^\circ}{11.930\ldots} = 0.630\ldots, \qquad \angle BAC = 39.1^\circ.
$$

这个角是锐角，理应如此，因为它对着最短的边。船是顺时针转向的，所以从$A$看，$C$在$B$的顺时针方向：$C$相对于$A$的方位角是$060^\circ + 39.1^\circ = 099.1^\circ$。
:::
:::

::: application 测量与导航
正弦定理是三角测量的引擎：量出一条基线，再量出从基线两端到远处一点的角，正弦定理就给出到那一点的距离。余弦定理把两段距离和它们的夹角变成第三段距离：知道船航行了多远、朝哪些方向航行的领航员，就是这样算出船离港口有多远的。
:::

::: history
欧几里得（Euclid）的《几何原本》（*Elements*，约公元前300年）已经以几何形式包含了余弦定理：第二卷的命题12和命题13，把钝角或锐角所对的边上的正方形，与另两边上的正方形之和作比较，差额由一个矩形给出。平面三角形的正弦定理出现在中世纪伊斯兰世界天文学家的著作中，纳西尔丁·图西（Nasir al-Din al-Tusi）在13世纪的一部论著中阐述了它，这部论著把三角学当作一门独立的学科。在欧洲，雷格蒙塔努斯（Regiomontanus）的《论各种三角形》（*De triangulis omnibus*，写于1464年）系统地阐述了解三角形的法则。
:::

## 后续内容

这一课的证明用到了钝角的正弦和余弦，[[trigonometry/trig-graphs]]将对每个角给出它们的正式定义。面积公式在[[trigonometry/radians]]中求弓形面积时再次出现，余弦定理与[[similarity-circles-vectors/vectors]]及后续课程中向量的数量积密切相关。

::: summary
- 给三角形标记，使边$a$对着角$A$，其余类推。
- 面积$= \tfrac12ab\sin C$，$C$是$a$与$b$的夹角。
- 正弦定理：$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$；已知一个“边—角”对子时使用。
- 余弦定理：$a^2 = b^2 + c^2 - 2bc\cos A$，或$\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$；已知两边及其夹角或已知三边时使用。
- $\sin\theta = \sin(180^\circ - \theta)$，所以用正弦定理求角可能得到两个答案（两解的情形）；总要检验钝角是否符合。
- 最大的角对着最长的边；余弦为负表示钝角。
:::

## 习题

::: exercise 用正弦定理求边 {level=1 check="17.2"}
在三角形$ABC$中，$A = 35^\circ$，$B = 80^\circ$，$a = 10$ cm。求$b$，保留$3$位有效数字。
::: solution
$b = \dfrac{10\sin 80^\circ}{\sin 35^\circ} = 17.16\ldots \approx 17.2$ cm。
:::
:::

::: exercise 用余弦定理求边 {level=1 check="sqrt(39)"}
在三角形$ABC$中，$b = 5$，$c = 7$，$A = 60^\circ$。求$a$的准确值。
::: solution
$a^2 = 25 + 49 - 2 \times 5 \times 7 \times \cos 60^\circ = 74 - 70 \times \dfrac12 = 39$，所以$a = \sqrt{39}$。
:::
:::

::: exercise 求面积 {level=1 check="20"}
求两边为$8$ cm和$10$ cm、夹角为$30^\circ$的三角形的面积。
::: solution
面积$= \dfrac12 \times 8 \times 10 \times \sin 30^\circ = 40 \times \dfrac12 = 20$ cm²。
:::
:::

::: exercise 最大角 {level=2 check="82.8"}
一个三角形的三边是$4$、$5$和$6$。求它的最大角，精确到$0.1^\circ$。
::: solution
最大角对着边$6$：$\cos\theta = \dfrac{16 + 25 - 36}{2 \times 4 \times 5} = \dfrac{5}{40} = \dfrac18$，所以$\theta = \cos^{-1}\left(\dfrac18\right) = 82.81\ldots^\circ \approx 82.8^\circ$。
:::
:::

::: exercise 由面积求角 {level=2 check="48.6"}
一个三角形有两边为$8$ cm和$10$ cm，它们的夹角$C$是锐角。三角形的面积是$30$ cm²。求$C$，精确到$0.1^\circ$。
::: solution
$\dfrac12 \times 8 \times 10 \times \sin C = 30$，所以$\sin C = \dfrac{30}{40} = 0.75$，$C = \sin^{-1}(0.75) = 48.59\ldots^\circ \approx 48.6^\circ$。（钝角$131.4^\circ$会给出同样的面积，所以题目说明$C$是锐角。）
:::
:::

::: exercise 有两解的三角形 {level=2 check="123.6"}
在三角形$ABC$中，$A = 30^\circ$，$a = 6$ cm，$b = 10$ cm。证明有两个可能的三角形，并求$B$的钝角值，精确到$0.1^\circ$。
::: solution
$\sin B = \dfrac{10\sin 30^\circ}{6} = \dfrac56$，所以$B = 56.44^\circ$或$B = 180^\circ - 56.44^\circ = 123.56^\circ$。两种情况下都有$A + B < 180^\circ$，所以两个三角形都存在（等价地，$b\sin A = 5 < 6 < 10$）。钝角值是$123.6^\circ$。
:::
:::

::: exercise 不用面积证明正弦定理 {level=3}
上面正弦定理的证明用到了面积公式。给出不用面积的第二种证明：从$C$向直线$AB$作垂线，用两种方法求它的长。设$A$和$B$都是锐角。
::: solution
设从$C$所作的垂线与$AB$交于$D$，$h = CD$。由于$A$和$B$都是锐角，$D$在$A$与$B$之间。在直角三角形$ADC$中，斜边是$AC = b$，所以$h = b\sin A$。在直角三角形$BDC$中，斜边是$BC = a$，所以$h = a\sin B$。因此$b\sin A = a\sin B$，两边除以$\sin A\sin B$，得$\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$。改从$A$作垂线，同样得到$\dfrac{b}{\sin B} = \dfrac{c}{\sin C}$。
:::
:::

::: exercise 两点之间的船 {level=3 check="3.89"}
点$B$在点$A$的正东方向$5$ km处。船$C$相对于$A$的方位角是$040^\circ$，相对于$B$的方位角是$320^\circ$。求距离$AC$，保留$3$位有效数字。
::: hint
先求三角形$ABC$在$A$和$B$处的角。
:::
::: solution
方向$AB$是正东，方位角$090^\circ$，所以$\angle CAB = 90^\circ - 40^\circ = 50^\circ$。从$B$看，方向$BA$是正西，方位角$270^\circ$，所以$\angle CBA = 320^\circ - 270^\circ = 50^\circ$。第三个角是$C = 80^\circ$。由正弦定理，

$$
AC = \frac{5\sin 50^\circ}{\sin 80^\circ} = 3.889\ldots \approx 3.89 \text{ km}.
$$

（这个三角形是等腰三角形，所以也有$AC = \dfrac{2.5}{\cos 50^\circ}$，得到同样的值。）
:::
:::

::: exercise 余弦定理中的两解 {level=3}
在三角形$ABC$中，$A = 60^\circ$，$a = 7$，$b = 8$。用余弦定理求$c$的可能值，并解释为什么有两个。
::: hint
以$c$为未知数写出余弦定理，解这个一元二次方程。
:::
::: solution
由$a^2 = b^2 + c^2 - 2bc\cos A$得$49 = 64 + c^2 - 8c$，所以$c^2 - 8c + 15 = 0$，即$(c - 3)(c - 5) = 0$，$c = 3$或$c = 5$。两个都是正数，都给出真正的三角形。已知的是两边和一个**不是**它们夹角的角——正是[[#thm-ambiguous]]的情形，因为$b\sin A = 4\sqrt3 \approx 6.93 < 7 < 8$——所以有两个三角形符合。余弦定理把两解表现为一元二次方程的两个根。
:::
:::
