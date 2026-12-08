在[[olympiad-geometry-2/triangle-centres]]中，我们三次证明了过三角形顶点的三条直线交于一点——中线、角平分线和高——而每一次都需要一个不同的想法。如果有一个检验方法能通过计算解决所有这类问题，那就好得多了。确实有这样的方法：塞瓦定理把“这三条直线共点”化为“三个比的乘积等于$1$”。它的孪生兄弟梅涅劳斯定理对“这三个点在一条直线上”做了同样的事。

共点与共线是竞赛几何题最常要求证明的两类结论，所以这两个定理是基本工具。它们还能计算长度：用它们可以求出两条塞瓦线交于何处，以及它们把彼此分成怎样的几段。

本章中，$D$、$E$、$F$是直线$BC$、$CA$、$AB$上异于顶点的点，长度都是通常的（正的）长度。一个点是在**边上**还是在**边的延长线上**很重要，我们总会说明。

## 比例引理

这两个定理都建立在[[olympiad-geometry-1/area-methods]]中的一个观察上：等高的三角形面积之比等于底边之比。

::: lemma 比例引理 {#lem-ratio}
设$D$是直线$BC$上异于$B$和$C$的一点。则
$$
\frac{BD}{DC} = \frac{[ABD]}{[ADC]} = \frac{AB \sin\angle BAD}{AC \sin\angle DAC}.
$$ {#eq-ratio}
:::

::: proof
三角形$ABD$与$ADC$的底边$BD$和$DC$在同一条直线上，从$A$出发的高相同，所以它们的面积之比为$BD : DC$。另一方面，对公共边$AD$用面积公式$\frac12 xy\sin\theta$，
$$
\frac{[ABD]}{[ADC]} = \frac{\frac12 AB\cdot AD \sin\angle BAD}{\frac12 AC\cdot AD\sin\angle DAC} = \frac{AB\sin\angle BAD}{AC\sin\angle DAC}.
$$
:::

当$AD$平分角$A$时，两个正弦约去，就得到角平分线定理$BD/DC = c/b$（[[olympiad-geometry-1/similar-triangles]]）。当$AD$平分$A$处的**外角**（且$b \ne c$）时，$D$在$BC$的延长线上，[[#eq-ratio]]中的两个角为$90^\circ + \frac12 A$和$90^\circ - \frac12 A$，它们的正弦相等，于是同样有$BD/DC = c/b$。这就是**外角平分线定理**。

## 塞瓦定理

::: theorem 塞瓦定理 {#thm-ceva}
设$D$、$E$、$F$是三角形$ABC$的边$BC$、$CA$、$AB$上的点（严格在顶点之间）。塞瓦线$AD$、$BE$、$CF$共点当且仅当
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1.
$$ {#eq-ceva}
:::

::: proof
**若塞瓦线交于$P$。**点$P$在三角形内部。两次应用[[#lem-ratio]]，$\frac{BD}{DC} = \frac{[ABD]}{[ADC]}$且$\frac{BD}{DC} = \frac{[PBD]}{[PDC]}$。若$\frac{x}{y} = \frac{u}{v} = k$，则也有$\frac{x - u}{y - v} = k$，所以相减得
$$
\frac{BD}{DC} = \frac{[ABD] - [PBD]}{[ADC] - [PDC]} = \frac{[ABP]}{[CAP]}.
$$
同理$\frac{CE}{EA} = \frac{[BCP]}{[ABP]}$，$\frac{AF}{FB} = \frac{[CAP]}{[BCP]}$。相乘后全部约去，乘积为$1$。

**反过来**，设乘积为$1$。设$AD$与$BE$交于$P$，直线$CP$与$AB$交于$F'$。由第一部分，$\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF'}{F'B} = 1$，所以$\frac{AF'}{F'B} = \frac{AF}{FB}$。一点沿边从$A$移动到$B$时，两段之比从$0$增大到$\infty$，所以每个值恰好取到一次。因此$F' = F$，$CF$经过$P$。
:::

三个比是**绕三角形一周**的：从一个顶点到分点，再从分点到下一个顶点——$B \to D \to C \to E \to A \to F \to B$。按这个循环顺序书写是避免出错的最好办法。

::: example 中线、角平分线与热尔岗点 {#ex-gergonne}
用塞瓦定理证明：(a) 三条中线，(b) 三条内角平分线共点；(c) 连接每个顶点与内切圆在对边上的切点的三条直线共点。
::: solution
**思路：**在每种情形下算出三个比，看它们约去。

(a) 每个比都是$1$，所以乘积为$1$。

(b) 由角平分线定理，$\frac{BD}{DC} = \frac{c}{b}$，$\frac{CE}{EA} = \frac{a}{c}$，$\frac{AF}{FB} = \frac{b}{a}$，乘积为$\frac{c}{b}\cdot\frac{a}{c}\cdot\frac{b}{a} = 1$。

(c) 从各顶点出发的切线长为$AE = AF = s - a$，$BF = BD = s - b$，$CD = CE = s - c$（[[olympiad-geometry-1/circle-problems]]）。所以
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = \frac{s - b}{s - c}\cdot\frac{s - c}{s - a}\cdot\frac{s - a}{s - b} = 1.
$$
(c)中的公共点叫做三角形的**热尔岗点**（Gergonne point）。没有塞瓦定理，就没有简短的证明说明它存在。
:::
:::

::: example 求第三条塞瓦线 {#ex-third}
在三角形$ABC$中，$D$在$BC$上，$BD = 2\,DC$；$E$在$CA$上，$CE = 3\,EA$。塞瓦线$AD$与$BE$交于$P$，$CP$与$AB$交于$F$。若$AB = 14$，求$AF$。
::: solution
**思路：**已知[[#eq-ceva]]中的两个比，就得到第三个。

$\frac{BD}{DC} = 2$，$\frac{CE}{EA} = 3$，所以$2 \cdot 3 \cdot \frac{AF}{FB} = 1$，$\frac{AF}{FB} = \frac16$。把$14$按$1 : 6$分开，得$AF = 2$，$FB = 12$。
:::
:::

::: widget polygon
points: 0,0; 2,0; 8,0; 2,6; 0,8; 0,4
lengths: true
caption: 把这个“六边形”看作三角形$A = (0, 0)$，$B = (8, 0)$，$C = (0, 8)$，边上有点$F = (2, 0)$，$D = (2, 6)$，$E = (0, 4)$；六个长度就是塞瓦定理中的六段。这里$\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = \frac{8.49}{2.83}\cdot\frac44\cdot\frac26 = 3 \cdot 1 \cdot \frac13 = 1$，而确实$AD$、$BE$、$CF$都经过$\left(\frac87, \frac{24}7\right)$。把$F$沿边拖到$(4, 0)$：乘积变为$3$，$CF$不再经过另两条线的交点。
:::

::: quiz
在三角形$ABC$中，塞瓦线$AD$、$BE$、$CF$共点，$D$是$BC$的中点，$\frac{CE}{EA} = \frac25$。$\frac{AF}{FB}$等于多少？
- [ ] $\frac25$
- [x] $\frac52$
- [ ] $1$
- [ ] $\frac{10}{7}$
::: solution
$1 \cdot \frac25 \cdot \frac{AF}{FB} = 1$，所以$\frac{AF}{FB} = \frac52$。（于是$EF \parallel BC$，因为$\frac{AE}{EC} = \frac{AF}{FB} = \frac52$——一个有趣的事实：当一条塞瓦线是中线时，另两条塞瓦线的端点连线平行于那条边。）
:::
:::

## 三角形式

常常已知的是顶点处的角，而不是边上的各段。把[[#eq-ratio]]的三个式子相乘，就得到用角表示的塞瓦定理。

::: theorem 角元塞瓦定理 {#thm-trig-ceva}
对于边$BC$、$CA$、$AB$上的点$D$、$E$、$F$，塞瓦线$AD$、$BE$、$CF$共点当且仅当
$$
\frac{\sin\angle BAD}{\sin\angle DAC}\cdot\frac{\sin\angle CBE}{\sin\angle EBA}\cdot\frac{\sin\angle ACF}{\sin\angle FCB} = 1.
$$ {#eq-trig-ceva}
:::

::: proof
由[[#lem-ratio]]，
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = \frac{c\sin\angle BAD}{b\sin\angle DAC}\cdot\frac{a\sin\angle CBE}{c\sin\angle EBA}\cdot\frac{b\sin\angle ACF}{a\sin\angle FCB},
$$
边长全部约去。所以[[#eq-ceva]]中的乘积等于[[#eq-trig-ceva]]中的乘积，一个为$1$当且仅当另一个为$1$。再应用[[#thm-ceva]]即可。
:::

::: example 类似重心 {#ex-symmedian}
从$A$出发的**类似中线**（symmedian）是中线$AM_a$关于$A$处角平分线的对称直线；即满足$\angle BAK = \angle M_aAC$且$\angle KAC = \angle BAM_a$的直线$AK$。证明三条类似中线共点，并且从$A$出发的类似中线与$BC$交于点$K$，$\frac{BK}{KC} = \frac{c^2}{b^2}$。
::: solution
**思路：**关于角平分线作对称，交换了每个顶点处的两个角，这把每个正弦比都颠倒过来。

对中线，[[#eq-trig-ceva]]成立（它们共点）：
$$
\frac{\sin\angle BAM_a}{\sin\angle M_aAC}\cdot\frac{\sin\angle CBM_b}{\sin\angle M_bBA}\cdot\frac{\sin\angle ACM_c}{\sin\angle M_cCB} = 1.
$$
对类似中线，每个比都是中线相应比的倒数，因为每个顶点处的两个角互换了。倒数的乘积为$\frac11 = 1$，所以由[[#thm-trig-ceva]]，三条类似中线共点。它们的公共点叫做**类似重心**（或勒莫恩点，Lemoine point）。

关于比：对中线用[[#lem-ratio]]得$1 = \frac{BM_a}{M_aC} = \frac{c \sin\angle BAM_a}{b\sin\angle M_aAC}$，所以$\frac{\sin\angle BAM_a}{\sin\angle M_aAC} = \frac{b}{c}$。对类似中线，两个角互换：
$$
\frac{BK}{KC} = \frac{c\sin\angle BAK}{b\sin\angle KAC} = \frac{c}{b}\cdot\frac{\sin\angle M_aAC}{\sin\angle BAM_a} = \frac{c}{b}\cdot\frac{c}{b} = \frac{c^2}{b^2}.
$$
:::
:::

::: remark 三角形外的点
当塞瓦线交于三角形**外部**的点$P$时，塞瓦定理也成立：这时$D$、$E$、$F$中恰有两个在边的延长线上，一个在边上，三个（正的）比的乘积仍是$1$。一次性处理所有情形最干净的办法是用**有向比**：当$D$在线段$BC$外时$\frac{BD}{DC}$为负；这时塞瓦定理的条件是“乘积$= +1$”，下面梅涅劳斯定理的条件是“乘积$= -1$”。
:::

## 梅涅劳斯定理

::: theorem 梅涅劳斯定理 {#thm-menelaus}
一条不经过三角形$ABC$任何顶点的直线与直线$BC$、$CA$、$AB$分别交于$D$、$E$、$F$。则
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1,
$$ {#eq-menelaus}
并且三个点中恰有一个或三个都在边的延长线上。反过来，若$D$、$E$、$F$在三条边所在直线上，其中奇数个（一个或三个）在延长线上，且[[#eq-menelaus]]成立，则$D$、$E$、$F$共线。
:::

::: proof
设这条直线为$\ell$，$h_A$、$h_B$、$h_C$为$A$、$B$、$C$到$\ell$的距离；因为$\ell$不经过顶点，它们都是正数。从$B$和$C$向$\ell$作垂线。它们与$D$构成的两个直角三角形相似（在$D$处的角相等，或为对顶角，或为同一个角），所以$\frac{BD}{DC} = \frac{h_B}{h_C}$。同理$\frac{CE}{EA} = \frac{h_C}{h_A}$，$\frac{AF}{FB} = \frac{h_A}{h_B}$。乘积为$1$。

一条直线与三角形的边界要么不相交，要么恰好穿过两条边；相应地，$D$、$E$、$F$中有三个或一个在延长线上。

对于逆命题，直线$EF$不平行于$BC$（否则由平行线分线段成比例定理，$\frac{CE}{EA} = \frac{BF}{FA}$，乘积条件将迫使$BD = DC$且$D$在线段之外，这不可能），所以它与$BC$交于某点$D'$。由第一部分，$D'$满足[[#eq-menelaus]]和同样的延长线规则，所以$\frac{BD'}{D'C} = \frac{BD}{DC}$，且$D$与$D'$同在线段$BC$内或同在其外。给定的比在线段内至多确定一个点，在线段外也至多确定一个点，所以$D' = D$。
:::

::: warning 乘积为1还不够
两个定理的乘积相同，所以单凭乘积无法区分“共点”与“共线”。三边的中点给出乘积$1$，经过它们的中线共点——但三个中点当然不共线。一定要检查位置条件：塞瓦定理（[[#thm-ceva]]的形式）要求三个点都在边上；梅涅劳斯定理要求一个或三个点在延长线上。
:::

::: example 外角平分线 {#ex-external}
在三边互不相等的三角形中，每个角的外角平分线都与对边所在直线相交。证明这三个交点共线。
::: solution
**思路：**外角平分线定理给出三个比，而三个点都在边外——这正是梅涅劳斯逆定理所需要的。

设$A$、$B$、$C$处的外角平分线分别与直线$BC$、$CA$、$AB$交于$D$、$E$、$F$。（它们确实相交：$A$处的外角平分线只有在$b = c$时才平行于$BC$。）由外角平分线定理，$\frac{BD}{DC} = \frac cb$，$\frac{CE}{EA} = \frac ac$，$\frac{AF}{FB} = \frac ba$，三个点都在延长线上。乘积为$1$，在延长线上的点数为三（奇数），所以由[[#thm-menelaus]]，点$D$、$E$、$F$共线。
:::
:::

::: quiz
一条直线与三角形的边$AB$交于内点$F$，与边$AC$交于内点$E$。它与直线$BC$交于何处？
- [ ] 在$BC$的内点
- [x] 在$BC$的延长线上
- [ ] 两种都可能
- [ ] 它不可能与$BC$相交
::: solution
一条直线至多穿过三角形边界的两条边，而它已经穿过了$AB$和$AC$；所以它与直线$BC$交于线段之外（或与之平行）。这是[[#thm-menelaus]]中“一个点在外”的情形。
:::
:::

## 计算比：梅涅劳斯定理与质点法

梅涅劳斯定理首先是一个计算工具：要求点$P$怎样分一条塞瓦线，就选一个以这条塞瓦线为边的三角形，以及一条过$P$的直线作为截线。

::: example 两条塞瓦线的交点 {#ex-cross}
在三角形$ABC$中，$D$在$BC$上，$BD : DC = 1 : 2$，$E$是$CA$的中点。塞瓦线$AD$与$BE$交于$P$。求$AP : PD$和$BP : PE$。
::: solution
**思路：**求$AP : PD$，看被直线$BPE$截的三角形$ADC$；求$BP : PE$，看被直线$APD$截的三角形$BCE$。

直线$BPE$与三角形$ADC$的三边所在直线交于$B$（在$DC$的延长线上）、$E$（在$CA$上）和$P$（在$AD$上）。绕三角形$D \to C \to A \to D$一周，[[#eq-menelaus]]为
$$
\frac{DB}{BC}\cdot\frac{CE}{EA}\cdot\frac{AP}{PD} = 1, \qquad\text{所以}\qquad \frac13\cdot 1\cdot\frac{AP}{PD} = 1,
$$
得$AP : PD = 3 : 1$（这里$DB = \frac13 BC$）。

直线$APD$与三角形$BCE$的三边所在直线交于$D$（在$BC$上）、$A$（在$CE$的延长线上）和$P$（在$EB$上）：
$$
\frac{BD}{DC}\cdot\frac{CA}{AE}\cdot\frac{EP}{PB} = 1, \qquad\text{所以}\qquad \frac12\cdot 2\cdot\frac{EP}{PB} = 1,
$$
得$BP : PE = 1 : 1$：$P$是$BE$的中点。
:::
:::

::: intuition 质点法
有一个借自物理的求这类比的快捷方法（质点法，也叫重心法）。在顶点处放上质量，使边上的每个点都是它两端两个顶点的平衡点：把$BC$分成$BD : DC = 1 : 2$的点，平衡的是$B$处的质量$2$与$C$处的质量$1$（较重的离得较近）。在[[#ex-cross]]中，在$B$处放$2$，在$C$处放$1$；为使$E$是$CA$的中点，在$A$处放$1$。于是$D$带有$2 + 1 = 3$，$E$带有$1 + 1 = 2$，交点$P$平衡$A$（质量$1$）与$D$（质量$3$），所以$AP : PD = 3 : 1$；它也平衡$B$（质量$2$）与$E$（质量$2$），所以$BP : PE = 1 : 1$。这个方法是梅涅劳斯定理的捷径（几个质量的平衡点就是它们的加权平均，这是一个求重心的计算）；用它快速得到答案，再用梅涅劳斯定理加以论证。
:::

::: example 七分之一三角形 {#ex-routh}
在三角形$ABC$的边上取$D$、$E$、$F$，使$BD = \frac13 BC$，$CE = \frac13 CA$，$AF = \frac13 AB$。塞瓦线$AD$、$BE$、$CF$在中间围成一个小三角形。证明它的面积是$ABC$面积的$\frac17$。
::: solution
**思路：**用梅涅劳斯定理求出塞瓦线彼此相截的位置，再减去三个三角形，它们的面积由这些比得出。

设$P = AD \cap BE$，$Q = BE \cap CF$，$R = CF \cap AD$。

**$BE$与$AD$的交点。**在三角形$ADC$中，截线为$BPE$：$\frac{DB}{BC}\cdot\frac{CE}{EA}\cdot\frac{AP}{PD} = 1$，即$\frac13\cdot\frac12\cdot\frac{AP}{PD} = 1$，所以$AP : PD = 6 : 1$。

**$CF$与$AD$的交点。**在三角形$ABD$中，截线为$CRF$（$C$在$BD$的延长线上）：$\frac{AF}{FB}\cdot\frac{BC}{CD}\cdot\frac{DR}{RA} = 1$，即$\frac12\cdot\frac32\cdot\frac{DR}{RA} = 1$，所以$AR : RD = 3 : 4$。

所以沿$AD$的各段为$AR : RP : PD = 3 : 3 : 1$。每个顶点处的图形都一样（把$A \to B \to C \to A$重新标记，构造不变），所以每条塞瓦线都被分成$3 : 3 : 1$。

**面积。**$[ABD] = \frac13[ABC]$（同高，底为$\frac13 BC$），而$AP = \frac67 AD$，所以$[ABP] = \frac67\cdot\frac13[ABC] = \frac27[ABC]$。同理$[BCQ] = [CAR] = \frac27[ABC]$。三角形$ABP$、$BCQ$、$CAR$与中间的三角形$PQR$无重叠地填满$ABC$，所以
$$
[PQR] = \left(1 - 3\cdot\tfrac27\right)[ABC] = \tfrac17[ABC].
$$
:::
:::

::: widget plot
f: 0*sqrt(x*(6-x)); 6*(6-x)/5 + 0*sqrt((x-1)*(6-x)); 6x + 0*sqrt(x*(1-x)); 6x/13 + 0*sqrt(x*(13/3-x)); -3(x-6)/4 + 0*sqrt((x-2/3)*(6-x)); 12 - 6x + 0*sqrt((x-1)*(2-x))
labels: ; ; ; $AD$; $BE$; $CF$
points: 3.7143,1.7143; 1.4286,3.4286; 1.8571,0.8571
x: -0.5, 6.5
y: -0.5, 6.5
equal: true
caption: 面积为$18$的三角形$A = (0, 0)$，$B = (6, 0)$，$C = (1, 6)$以及它的三条三等分塞瓦线。标出的交点$P = \left(\frac{26}7, \frac{12}7\right)$，$Q = \left(\frac{10}7, \frac{24}7\right)$，$R = \left(\frac{13}7, \frac67\right)$构成一个面积为$\frac{18}7$的三角形——正如[[#ex-routh]]所证明的，是七分之一。沿$AD$悬停鼠标，验证$R$和$P$位于从$A$到$D = \left(\frac{13}3, 2\right)$的$\frac37$和$\frac67$处。
:::

::: application 工程中的质点法
“平衡点按质量的反比分线段”这条规则就是阿基米德的杠杆原理。工程师用同样的加权平均，由结构各部分的质量求出整个结构的质心；计算机图形学也用它们（称为**重心坐标**：放在三角形三个顶点处的权重）在三维模型的三角形内部定位点，并在三角形上平滑地混合颜色。
:::

::: history
亚历山大的梅涅劳斯（Menelaus of Alexandria）约在公元100年前后工作，他在《球面学》（Sphaerica）中陈述了现在以他命名的定理。这是一本关于球面上三角形的书，该定理在其中是天文学的工具；平面三角形的版本则用在它的证明中。塞瓦定理以意大利数学家乔瓦尼·塞瓦（Giovanni Ceva）命名，他于1678年在一本关于相交直线的书中发表了它。后来历史学家发现这个定理出现得早得多：在11世纪穆塔明（al-Mu'taman ibn Hud）的著作中就有，他是伊斯兰西班牙萨拉戈萨的国王，同时也是一位数学家。
:::

## 后续内容

塞瓦定理证明了更多三角形的心的存在——习题中的纳格尔点、[[#ex-symmedian]]中的类似重心——而在已知角的时候，它的三角形式是自然的工具，如[[olympiad-geometry-2/trig-and-coordinates]]中那样。梅涅劳斯定理是通过计算证明共线的标准方法；在[[olympiad-geometry-2/cyclic-quadrilaterals]]中，我们改用角来证明一个共线结论（西姆松线）；在[[olympiad-geometry-2/transformations-in-proofs]]中，三个圆的位似中心被证明是共线的。向量给出了求塞瓦线上的比的第三条途径（[[similarity-circles-vectors/vector-geometry]]）。

::: summary
- 比例引理：$\frac{BD}{DC} = \frac{[ABD]}{[ADC]} = \frac{AB\sin\angle BAD}{AC\sin\angle DAC}$（[[#lem-ratio]]）；它包含了内、外角平分线定理。
- 塞瓦定理：到边上各点的塞瓦线共点，当且仅当$\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1$（[[#thm-ceva]]）；用正弦表示，见[[#thm-trig-ceva]]。
- 梅涅劳斯定理：三条边所在直线上的点，其中一个或三个在延长线上，共线当且仅当同一乘积为$1$（[[#thm-menelaus]]）。
- 按绕三角形一周的顺序写比，并且总要检查在内/在外的条件。
- 要求塞瓦线如何彼此相截，就对以这条塞瓦线为边的三角形应用梅涅劳斯定理；质点法能快速给出同样的答案。
- 推论：热尔岗点、类似重心（$BK : KC = c^2 : b^2$）、外角平分线的三个交点共线、七分之一三角形。
:::

## 习题

::: exercise 第三个比 {level=1 check="5/6"}
三角形$ABC$的塞瓦线$AD$、$BE$、$CF$共点，$\frac{BD}{DC} = \frac32$，$\frac{CE}{EA} = \frac45$。求$\frac{AF}{FB}$。
::: solution
由[[#thm-ceva]]，$\frac32\cdot\frac45\cdot\frac{AF}{FB} = 1$，所以$\frac{AF}{FB} = \frac{1}{6/5} = \frac56$。
:::
:::

::: exercise 一条截线 {level=1 check="2/3"}
一条直线与边$CA$交于$E$，$\frac{CE}{EA} = \frac12$；与边$AB$交于$F$；与$BC$在$C$之外的延长线交于$D$，$\frac{BD}{DC} = 3$。求$\frac{AF}{FB}$。
::: solution
由[[#thm-menelaus]]，$3\cdot\frac12\cdot\frac{AF}{FB} = 1$，所以$\frac{AF}{FB} = \frac23$。（一个点$D$在延长线上，这是必然的。）
:::
:::

::: exercise 质点法 {level=2 check="4/3"}
在三角形$ABC$中，$D$在$BC$上，$BD : DC = 3 : 1$，$E$是$CA$的中点。塞瓦线$AD$与$BE$交于$P$。求$\frac{AP}{PD}$。
::: hint
对三角形$ADC$与截线$BPE$用梅涅劳斯定理——或在$B$处放质量$1$，在$C$处放质量$3$。
:::
::: solution
**思路：**同[[#ex-cross]]，直线$BPE$截三角形$ADC$。

$DB = \frac34 BC$，所以$\frac{DB}{BC} = \frac34$，且$\frac{CE}{EA} = 1$。由[[#thm-menelaus]]，$\frac34\cdot 1\cdot\frac{AP}{PD} = 1$，所以$\frac{AP}{PD} = \frac43$。

用质点法：$B$处的质量$1$与$C$处的质量$3$在$D$平衡（较重的$C$离得较近）；$E$是$CA$的中点，需要在$A$处放$3$。于是$D$带有$4$，$P$平衡$A$（质量$3$）与$D$（质量$4$），所以$AP : PD = 4 : 3$。
:::
:::

::: exercise 用角元塞瓦定理证明高共点 {level=2}
用[[#thm-trig-ceva]]证明锐角三角形的三条高共点。
::: solution
**思路：**高与边之间的角是三角形内角的余角。

设$AD$是从$A$出发的高。在直角三角形$ABD$中，$\angle BAD = 90^\circ - B$；在$ADC$中，$\angle DAC = 90^\circ - C$。（三角形是锐角三角形，所以$D$在边$BC$上。）同理$\angle CBE = 90^\circ - C$，$\angle EBA = 90^\circ - A$，$\angle ACF = 90^\circ - A$，$\angle FCB = 90^\circ - B$。[[#eq-trig-ceva]]中的乘积为
$$
\frac{\cos B}{\cos C}\cdot\frac{\cos C}{\cos A}\cdot\frac{\cos A}{\cos B} = 1,
$$
所以三条高共点。
:::
:::

::: exercise 纳格尔点 {level=2}
$A$所对的旁切圆与$BC$切于$D'$；用$B$和$C$所对的旁切圆同样地定义$CA$上的$E'$和$AB$上的$F'$。证明$AD'$、$BE'$、$CF'$共点。
::: hint
由[[olympiad-geometry-2/triangle-centres]]：$BD' = s - c$，$CD' = s - b$。
:::
::: solution
**思路：**旁切圆的切线长使塞瓦乘积约去，与热尔岗点的情形一样。

沿直线$AB$从$B$到$A$-旁切圆的切线长为$s - c$（从$A$出发的切线长为$s$，而$AB = c$），从$B$出发的切线长相等，所以$BD' = s - c$；同理$CD' = s - b$。对另外两个旁切圆用同样的推理，$CE' = s - a$，$E'A = s - c$，$AF' = s - b$，$F'B = s - a$。因此
$$
\frac{BD'}{D'C}\cdot\frac{CE'}{E'A}\cdot\frac{AF'}{F'B} = \frac{s - c}{s - b}\cdot\frac{s - a}{s - c}\cdot\frac{s - b}{s - a} = 1,
$$
由[[#thm-ceva]]，这三条塞瓦线共点。它们的公共点叫做**纳格尔点**（Nagel point）。
:::
:::

::: exercise 比之和 {level=3}
三角形$ABC$的塞瓦线$AD$、$BE$、$CF$交于三角形内部一点$P$。证明
$$
\frac{PD}{AD} + \frac{PE}{BE} + \frac{PF}{CF} = 1.
$$
::: hint
$\frac{PD}{AD}$是三角形$PBC$与$ABC$在底边$BC$上的高之比。
:::
::: solution
**思路：**每个分数都是一个面积比，三个小三角形填满大三角形。

$P$和$A$到直线$BC$的距离之比为$PD : AD$（在$D$处有公共角的相似直角三角形）。三角形$PBC$与$ABC$有公共底边$BC$，所以$\frac{[PBC]}{[ABC]} = \frac{PD}{AD}$。同理$\frac{[PCA]}{[ABC]} = \frac{PE}{BE}$，$\frac{[PAB]}{[ABC]} = \frac{PF}{CF}$。相加，并利用$[PBC] + [PCA] + [PAB] = [ABC]$，得和为$1$。
:::
:::

::: exercise 更小的中间三角形 {level=3 check="4/13"}
在三角形$ABC$的边上取$D$、$E$、$F$，使$BD = \frac14 BC$，$CE = \frac14 CA$，$AF = \frac14 AB$。由$AD$、$BE$、$CF$围成的三角形面积是$ABC$面积的几分之几？
::: hint
仿照[[#ex-routh]]：求$AP : PD$，其中$P = AD \cap BE$。
:::
::: solution
**思路：**与[[#ex-routh]]相同的三步：一个梅涅劳斯比、一个角上三角形的面积、相减。

设$P = AD \cap BE$。在三角形$ADC$中，截线为$BPE$，$\frac{DB}{BC} = \frac14$，$\frac{CE}{EA} = \frac13$，所以$\frac14\cdot\frac13\cdot\frac{AP}{PD} = 1$，$AP : PD = 12 : 1$，即$AP = \frac{12}{13}AD$。

$[ABD] = \frac14[ABC]$，所以$[ABP] = \frac{12}{13}\cdot\frac14[ABC] = \frac{3}{13}[ABC]$。由对称性，另两个角上三角形的面积相同，中间三角形的面积为
$$
\left(1 - 3\cdot\tfrac{3}{13}\right)[ABC] = \tfrac{4}{13}[ABC].
$$
:::
:::

::: exercise 顶点处的切线 {level=3}
在三边互不相等的三角形$ABC$中，外接圆在$A$处的切线与直线$BC$交于$T_A$；$T_B$和$T_C$同样地定义。证明$T_A$、$T_B$、$T_C$共线。
::: hint
用弦切角定理（[[similarity-circles-vectors/circle-theorems]]）和一对相似三角形证明$\frac{BT_A}{T_AC} = \frac{c^2}{b^2}$。
:::
::: solution
**思路：**用相似三角形算出三个比，再用梅涅劳斯逆定理。

设$T_A$在$C$之外（若在$B$之外，交换$B$与$C$的角色）。三角形$T_AAB$与$T_ACA$在$T_A$处有公共角，且由弦切角定理$\angle T_AAC = \angle ABC$，即$\angle T_AAC = \angle T_ABA$。所以$\triangle T_ACA \sim \triangle T_AAB$，且
$$
\frac{T_AC}{T_AA} = \frac{T_AA}{T_AB} = \frac{CA}{AB} = \frac bc.
$$
把两个相等的比相乘，$\frac{T_AC}{T_AB} = \frac{b^2}{c^2}$，即$\frac{BT_A}{T_AC} = \frac{c^2}{b^2}$。同理$\frac{CT_B}{T_BA} = \frac{a^2}{c^2}$，$\frac{AT_C}{T_CB} = \frac{b^2}{a^2}$。乘积为$\frac{c^2}{b^2}\cdot\frac{a^2}{c^2}\cdot\frac{b^2}{a^2} = 1$。

每个$T$都在它的边之外：$A$处的切线只在$A$处与圆接触，而弦$BC$在圆内，所以切线不可能穿过线段$BC$。三个点都在延长线上，所以由[[#thm-menelaus]]它们共线。（这条直线叫做三角形的**勒莫恩线**（Lemoine axis）。）
:::
:::
