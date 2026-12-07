1937年，麻省理工学院一位21岁的学生香农（Claude Shannon）注意到，电话交换机中使用的继电器网络恰好服从布尔（George Boole）八十年前为描述逻辑推理而发明的代数。两个开关触点串联，只有当两者都闭合时才导通：这就是与（AND）。两个触点并联，只要任一闭合就导通：这就是或（OR）。常闭触点在其继电器通电时断开，这就是非（NOT）。一旦把电路写成代数表达式，就可以用代数来化简它、证明两个电路等价，或者从规格说明综合出电路——不再需要靠接线反复试错。

这一发现至今仍是数字设计的工作方法。一块现代芯片含有数十亿个晶体管，但设计者以及综合软件都用布尔代数来推理它。本章从一份简短的公理清单出发建立这套代数，介绍实现其运算的逻辑门，并说明每个布尔函数，无论多么复杂，都可以写成一种由与、或、非构成的规范的**标准形式**——或者只用与非门构成。同一主题的数学一面，即命题逻辑，在[命题逻辑](/a/maths/lesson.php?c=discrete&l=propositional-logic)中讲述；这里我们关心的是电路、成本与电压。

## 逻辑值与逻辑门

**逻辑信号**取两个值之一，记作$0$与$1$（或假与真、低与高）。在我们全书采用的**正逻辑**中，高电压表示$1$。“高”的电气含义由逻辑系列规定。

::: definition 逻辑电平与噪声容限 {#def-levels}
一个逻辑系列保证：驱动门的输出为低时至多为$V_{OL}$，为高时至少为$V_{OH}$；接收门把低于$V_{IL}$的任何输入解释为$0$，把高于$V_{IH}$的任何输入解释为$1$。介于$V_{IL}$与$V_{IH}$之间的输入是**禁止的**：对它们的解释没有保证。**噪声容限**

$$
NM_L = V_{IL} - V_{OL}, \qquad NM_H = V_{OH} - V_{IH}
$$ {#eq-nm}

是叠加在有效输出上、而不会使下一级输入变得模糊的最大噪声电压。
:::

::: example 3.3 V逻辑系列的噪声容限 {#ex-nm}
$3.3\,\mathrm{V}$逻辑的JEDEC低电压TTL兼容电平为$V_{OL} = 0.4\,\mathrm{V}$、$V_{OH} = 2.4\,\mathrm{V}$、$V_{IL} = 0.8\,\mathrm{V}$、$V_{IH} = 2.0\,\mathrm{V}$。求噪声容限。该系列的门能否安全地驱动一个要求$V_{IH} = 0.7\,V_{DD}$的输入？
::: solution
由[[#eq-nm]]，$NM_L = 0.8 - 0.4 = 0.4\,\mathrm{V}$，$NM_H = 2.4 - 2.0 = 0.4\,\mathrm{V}$。两种状态下都能容忍至多$0.4\,\mathrm{V}$的噪声。

$V_{IH} = 0.7\times 3.3 = 2.31\,\mathrm{V}$的输入只留下$NM_H = 2.4 - 2.31 = 0.09\,\mathrm{V}$：它是正的，所以在纸面上可行，但容限不到$0.1\,\mathrm{V}$，很脆弱。（轻载时真实的CMOS输出通常能摆动到距电源轨几十毫伏以内，比保证的$2.4\,\mathrm{V}$好得多；但你必须按保证值来设计。）
:::
:::

这些数字背后的传输特性——CMOS反相器为何有陡峭的阈值、它如何恢复电平——在[[digital-ic/cmos-inverter]]中推导。从这里开始，我们只处理逻辑值。

**逻辑门**是这样一种电路：其输出是当前输入的某个固定布尔函数。基本的门有：

| 门 | 表达式 | 输出为1的条件 | 说明 |
|---|---|---|---|
| 非（反相器） | $\overline{A}$ | $A = 0$ | 符号上的小圆圈表示取反 |
| 与 | $A\cdot B$或$AB$ | 所有输入都为1 | |
| 或 | $A + B$ | 至少一个输入为1 | |
| 与非 | $\overline{AB}$ | 并非所有输入都为1 | CMOS中最便宜的门 |
| 或非 | $\overline{A + B}$ | 所有输入都为0 | |
| 异或 | $A \oplus B$ | 奇数个输入为1 | |
| 同或 | $\overline{A\oplus B}$ | 偶数个输入为1 | 两个比特的相等检测器 |

它们的二输入真值表如下，输入按二进制计数顺序排列：

| $A$ | $B$ | 与 | 或 | 与非 | 或非 | 异或 | 同或 |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

在原理图中，与门画成D形，或门画成弧形的盾牌状，异或门画成在输入侧多一条弧线的或门，输出端或输入端的小圆圈（**气泡**）表示取反。与、或、与非、或非、异或、同或都可以推广到更多输入；输入的个数称为门的**扇入**。

::: remark CMOS为何偏爱反相门
静态CMOS门通过P沟道晶体管把输出上拉为高，通过N沟道晶体管把输出下拉为低，而单级门只能产生输入**上升**时输出**下降**的行为。所以天然的单级门是非门、与非门与或非门；与门和或门是与非门或或非门后接一个反相器，慢一级、面积也更大。通常与非门比或非门更受青睐，因为其速度较慢的P沟道晶体管是并联而不是串联的。见[[digital-ic/static-cmos-logic]]。
:::

## 布尔代数的公理

我们希望像对待普通代数一样有把握地变换$A\overline{B} + \overline{A}(B + C)$这样的表达式。最清晰的基础是一份简短的公理清单，其余一切都由它导出。

::: axiom 布尔代数 {#ax-boolean}
**布尔代数**是一个集合$\mathbb{B}$，带有两个二元运算$+$（或）与$\cdot$（与）、一个一元运算$\overline{\phantom{x}}$（非）以及两个不同的元素$0$与$1$，使得对所有$x, y, z \in \mathbb{B}$：

| | 或形式 | 与形式 |
|---|---|---|
| A1 恒等律 | $x + 0 = x$ | $x \cdot 1 = x$ |
| A2 互补律 | $x + \overline{x} = 1$ | $x \cdot \overline{x} = 0$ |
| A3 交换律 | $x + y = y + x$ | $xy = yx$ |
| A4 分配律 | $x + yz = (x+y)(x+z)$ | $x(y+z) = xy + xz$ |

逻辑电路的开关代数是$\mathbb{B} = \{0, 1\}$的情形，其运算由上面的真值表定义。
:::

有两个特点与普通代数不同。第一，**两条**分配律都成立：或对与可分配，与对或也可分配。在实数中$x + yz = (x+y)(x+z)$是错的，所以要提防从中学代数带来的习惯。第二，没有逆元：$x + y = x + z$并不能推出$y = z$（取$x = 1$）。

### 对偶性

公理表有一种引人注目的对称性：右栏就是把左栏中的$+$与$\cdot$互换、$0$与$1$互换的结果。

::: theorem 对偶原理 {#thm-duality}
把布尔表达式中的$+$与$\cdot$互换、$0$与$1$互换（变量与反变量不变），得到它的**对偶式**。若一个恒等式能由公理推出，则其对偶式也能。
:::

::: proof
每条公理的对偶式仍是公理（A1–A4是按对偶对列出的）。恒等式的证明是一串公理的应用；把每一步都换成对偶的公理，就得到对偶恒等式的一个有效证明。
:::

对偶性使工作量减半：下面每个定理都附赠一个孪生定理。

### 定理

下列恒等式是日常使用的工具。在开关代数中，每一个都可以用**穷举法**（完全归纳法）证明——在真值表中检查变量取值的每一种组合——而每一个也都能由公理推出。

::: theorem 基本布尔恒等式 {#thm-identities}
对所有布尔量$x, y, z$：

| | 或形式 | 与形式 |
|---|---|---|
| T1 0-1律 | $x + 1 = 1$ | $x\cdot 0 = 0$ |
| T2 重叠律 | $x + x = x$ | $x x = x$ |
| T3 还原律 | $\overline{\overline{x}} = x$ | |
| T4 结合律 | $(x+y)+z = x+(y+z)$ | $(xy)z = x(yz)$ |
| T5 吸收律 | $x + xy = x$ | $x(x+y) = x$ |
| T6 合并律 | $xy + x\overline{y} = x$ | $(x+y)(x+\overline{y}) = x$ |
| T7 消去律 | $x + \overline{x}y = x + y$ | $x(\overline{x} + y) = xy$ |
| T8 一致性定理 | $xy + \overline{x}z + yz = xy + \overline{x}z$ | $(x+y)(\overline{x}+z)(y+z) = (x+y)(\overline{x}+z)$ |
:::

::: proof
我们由公理证明或形式；与形式由[[#thm-duality]]得出。

**T2：** $x + x = (x+x)\cdot 1 = (x+x)(x+\overline{x}) = x + x\overline{x} = x + 0 = x$，依次用到A1、A2、A4（或对与分配）、A2与A1。

**T1：** $x + 1 = x + (x + \overline{x}) = (x + x) + \overline{x} = x + \overline{x} = 1$（A2、T4、T2、A2）。结合律T4也能由公理推出，但推导较长；在开关代数中，用穷举法可以直接得到。

**T5：** $x + xy = x\cdot 1 + xy = x(1 + y) = x\cdot 1 = x$（A1、A4、T1、A1）。

**T6：** $xy + x\overline{y} = x(y + \overline{y}) = x\cdot 1 = x$。

**T7：** $x + \overline{x}y = (x + \overline{x})(x + y) = 1\cdot(x+y) = x + y$（A4或对与分配、A2、A1）。

**T8：** 把$1 = x + \overline{x}$插入第三项：
$$
xy + \overline{x}z + yz(x + \overline{x}) = xy + xyz + \overline{x}z + \overline{x}yz = xy(1 + z) + \overline{x}z(1 + y) = xy + \overline{x}z.
$$

**T3：** $x$与$\overline{\overline{x}}$都是$\overline{x}$的补（它们与$\overline{x}$一起满足A2），而补是唯一的：若$a + y = 1$、$ay = 0$、$a + z = 1$且$az = 0$，则$y = y(a + z) = ay + yz = 0 + yz = az + yz = z(a + y) = z$。
:::

一致性定理是说，只要$xy$与$\overline{x}z$都在，项$yz$就是多余的：每当$yz = 1$时，要么$x = 1$（于是$xy = 1$），要么$x = 0$（于是$\overline{x}z = 1$）。项$yz$称为$xy$与$\overline{x}z$的**一致项**（consensus）。它在后面会两次派上用场：在化简中作为要删去的冗余项，以及作为为防止毛刺而要**添加**的项（[[digital-logic/logic-minimisation]]）。

::: theorem 德摩根定律 {#thm-demorgan}
对所有布尔量$x_1, \dots, x_n$，

$$
\overline{x_1 + x_2 + \cdots + x_n} = \overline{x_1}\,\overline{x_2}\cdots\overline{x_n}, \qquad \overline{x_1 x_2 \cdots x_n} = \overline{x_1} + \overline{x_2} + \cdots + \overline{x_n}.
$$ {#eq-demorgan}
:::

::: proof
对两个变量，我们证明$\overline{x}\,\overline{y}$是$x + y$的补；再由补的唯一性（T3的证明）得$\overline{x+y} = \overline{x}\,\overline{y}$。事实上

$$
(x + y) + \overline{x}\,\overline{y} = x + (y + \overline{x}\,\overline{y}) = x + (y + \overline{x}) = 1 + y = 1,
$$

这里两次以$u + \overline{u}v = u + v$的形式使用T7（先取$u = y$，再取$u = x$），并用了T1；而且

$$
(x + y)\,\overline{x}\,\overline{y} = x\overline{x}\,\overline{y} + y\,\overline{y}\,\overline{x} = 0 + 0 = 0.
$$

第二条定律是对偶的。$n$个变量的形式通过归纳得出，分组为$x_1 + \dots + x_n = x_1 + (x_2 + \dots + x_n)$。
:::

用文字来说：**求一个表达式的反，就把每个变量换成其反变量，互换与和或，并互换$0$和$1$**——也就是对偶式，且每个文字都取反。要加括号以保持原来的分组：$\overline{A + BC} = \overline{A}\,(\overline{B} + \overline{C})$，而不是$\overline{A}\,\overline{B} + \overline{C}$。

::: widget truthtable
formula: ~(A & B & C)
compare: ~A | ~B | ~C
caption: 用穷举法验证三输入的德摩根定律。八行全部一致，所以与非门等同于输入取反的或门。把第二个公式改成那个诱人的错误写法`~A & ~B & ~C`，看看哪些行出错。
:::

::: warning 积的反不是各因子的反
$\overline{AB} \ne \overline{A}\,\overline{B}$。在$A = 1$、$B = 0$处，左边是$\overline{0} = 1$，右边是$0\cdot 1 = 0$。整个乘积上的长横线是与非；每个变量上各有横线再送入与门，构成的是或非。在表达式中拆开一条长横线时，必须改变它下面的运算符（德摩根）；绝不能只是把它截断。
:::

::: example 代数化简 {#ex-simplify}
化简$F = \overline{A}\,\overline{B}\,\overline{C} + \overline{A}\,\overline{B}C + \overline{A}BC + ABC$与$G = \overline{(A + \overline{B})\,\overline{C}} + \overline{A}$。
::: solution
对$F$，把只差一个变量的项配对，并使用合并律T6：

$$
F = \overline{A}\,\overline{B}(\overline{C} + C) + BC(\overline{A} + A) = \overline{A}\,\overline{B} + BC.
$$

四个三文字乘积项变成了两个二文字乘积项。真值表证实，两种形式都恰好在$ABC \in \{000, 001, 011, 111\}$时$F = 1$。

对$G$，先对长横线用德摩根定律，再对$\overline{A + \overline{B}}$用：

$$
\overline{(A + \overline{B})\,\overline{C}} = \overline{A + \overline{B}} + \overline{\overline{C}} = \overline{A}B + C .
$$

所以由T1（或吸收律T5），$G = \overline{A}B + C + \overline{A} = \overline{A}(B + 1) + C = \overline{A} + C$。
:::
:::

::: quiz
下列哪个恒等式在布尔代数中是**错误的**？
- [ ] $A + BC = (A + B)(A + C)$
- [ ] $A + \overline{A}B = A + B$
- [x] $A + AB = A + B$
- [ ] $AB + \overline{A}C + BC = AB + \overline{A}C$
::: solution
由吸收律，$A + AB = A$，而不是$A + B$：在$A = 0$、$B = 1$处，左边是$0$，而$A + B = 1$。其余几个分别是或对与的分配律、消去律T7和一致性定理T8，都成立。T5与T7这一对很容易混淆：吸收律吞掉的是含有$A$本身的项，而消去律是从一个项中去掉**取反的**$\overline{A}$。
:::
:::

## 真值表与标准形式

$n$个变量的**布尔函数**给$2^n$种输入组合中的每一种指定$0$或$1$，因此它完全由一张有$2^n$行的**真值表**描述。由于每一行都可以独立地取$0$或$1$，共有$2^{2^n}$个不同的函数：两个变量有$16$个，三个变量有$256$个，四个变量有$65\,536$个。许多表达式描述同一个函数，而真值表是裁判：两个表达式相等，当且仅当它们的真值表相同。

我们把输入读作二进制数来给行编号，列在最前面的变量为MSB。对$F(A, B, C)$，第$5$行是$A = 1$、$B = 0$、$C = 1$。

::: definition 文字、最小项与最大项 {#def-minterm}
**文字**是一个变量或它的反变量。对$n$个变量的函数，**最小项**是$n$个文字的与，每个变量各出一个；最小项$m_i$是仅在第$i$行等于$1$的那个最小项（第$i$行中为$1$的变量取原变量）。**最大项**是$n$个文字的或，每个变量各出一个；最大项$M_i$仅在第$i$行等于$0$（第$i$行中为$1$的变量取反变量）。由德摩根定律，$M_i = \overline{m_i}$。
:::

对三个变量，$m_5 = A\overline{B}C$，$M_5 = \overline{A} + B + \overline{C}$。

标准形式的关键工具是一种关于某一个变量分解函数的方法。

::: theorem 香农展开 {#thm-shannon}
对任何布尔函数$F$及其任一变量$x$，

$$
F(x, y, \dots) = \overline{x}\,F(0, y, \dots) + x\,F(1, y, \dots) = \bigl(x + F(0, y, \dots)\bigr)\bigl(\overline{x} + F(1, y, \dots)\bigr).
$$ {#eq-shannon}

函数$F(0, \dots)$与$F(1, \dots)$称为$F$关于$x$的**余因子**。
:::

::: proof
对$x$用穷举法。若$x = 0$，积之和形式给出$1\cdot F(0,\dots) + 0\cdot F(1,\dots) = F(0, \dots)$，这正是$F$在$x = 0$处的值。若$x = 1$，它给出$F(1, \dots)$。积形式是对偶的，以同样方式验证：在$x = 0$处它是$F(0, \dots)\cdot 1$，在$x = 1$处它是$1\cdot F(1, \dots)$。
:::

[[#eq-shannon]]的第一种形式恰好就是一个二输入多路选择器：$x$在两个余因子之间做选择。依次对每个变量应用展开，就得到最小项之和。

::: theorem 标准形式 {#thm-canonical}
$n$个变量的每个布尔函数$F$，都可以唯一地写成$F = 1$的各行最小项的或（**标准积之和**，或**最小项之和**），也可以唯一地写成$F = 0$的各行最大项的与（**标准和之积**）：

$$
F = \sum_{i:\,F_i = 1} m_i = \prod_{i:\,F_i = 0} M_i .
$$ {#eq-canonical}
:::

::: proof
最小项$m_i$在第$i$行为$1$，在其他行为$0$，所以行集合$\{i : F_i = 1\}$所对应最小项的或恰好在这些行上为$1$；因此它处处与$F$一致。不同的最小项集合给出不同的真值表，所以这个集合——从而标准形式——是唯一的。最大项之积是对偶的命题：$M_i$仅在第$i$行为$0$，所以$\{i : F_i = 0\}$所对应最大项的与恰好在$F$为$0$处为$0$。
:::

我们用最小项列表和最大项列表来简写：$F(A,B,C) = \sum m(3, 5, 6, 7) = \prod M(0, 1, 2, 4)$。这两个列表总是构成$\{0, \dots, 2^n - 1\}$的一个划分。

::: example 多数表决函数 {#ex-majority}
三输入**多数表决**函数$\mathrm{MAJ}(A, B, C)$在至少两个输入为$1$时为$1$。给出它的真值表、两种标准形式以及一个更简单的表达式。
::: solution
有两个或更多个1的行是$011$、$101$、$110$、$111$，即第$3, 5, 6, 7$行：

| 行 | $A$ | $B$ | $C$ | MAJ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 |
| 2 | 0 | 1 | 0 | 0 |
| 3 | 0 | 1 | 1 | 1 |
| 4 | 1 | 0 | 0 | 0 |
| 5 | 1 | 0 | 1 | 1 |
| 6 | 1 | 1 | 0 | 1 |
| 7 | 1 | 1 | 1 | 1 |

标准SOP：$\mathrm{MAJ} = \overline{A}BC + A\overline{B}C + AB\overline{C} + ABC$。

标准POS（第$0, 1, 2, 4$行）：$\mathrm{MAJ} = (A + B + C)(A + B + \overline{C})(A + \overline{B} + C)(\overline{A} + B + C)$。

为化简SOP，用重叠律T2把$ABC$复制三份，再把每份与其他某一项合并（T6）：

$$
\mathrm{MAJ} = (\overline{A}BC + ABC) + (A\overline{B}C + ABC) + (AB\overline{C} + ABC) = BC + AC + AB .
$$

三个二输入与门和一个三输入或门，取代了四个三输入与门和一个四输入或门。同一个函数就是全加器的进位输出，$c_{i+1} = \mathrm{MAJ}(a_i, b_i, c_i)$——对照[[digital-logic/number-systems#eq-bitadd]]。
:::
:::

::: widget truthtable
formula: (~A & B & C) | (A & ~B & C) | (A & B & ~C) | (A & B & C)
compare: (A & B) | (B & C) | (A & C)
caption: 多数表决函数的标准最小项之和与化简形式$AB + BC + AC$的比较。每个子公式各占一列；最后两列在每一行都一致，所以两个电路等价。试着把第二个公式换成`(A & B) | C`，看一个差一点就对的例子。
:::

“和”与“积”这两个术语借自算术；任何由文字的与再取或构成的表达式都是**积之和**（SOP），由文字的或再取与构成的则是**和之积**（POS）。标准形式是每一项都含有全部变量的SOP与POS形式。它们很少是最便宜的电路，但它们总是存在，容易从真值表读出，而且是[[digital-logic/logic-minimisation]]中化简的出发点。

::: quiz
$F(A, B, C) = \sum m(0, 2, 5)$。它的标准和之积是哪一个？
- [ ] $\prod M(0, 2, 5)$
- [x] $\prod M(1, 3, 4, 6, 7)$
- [ ] $\prod M(2, 5, 7)$
- [ ] $\prod M(1, 3, 4)$
::: solution
最大项列表恰好包含$F = 0$的行，也就是**不在**最小项列表中的所有行：$\{0,\dots,7\}\setminus\{0,2,5\} = \{1, 3, 4, 6, 7\}$。在两个列表中使用相同的编号是常见的疏忽：$\prod M(0,2,5)$恰好在第$0, 2, 5$行为$0$，所以它是反函数$\overline{F}$，而不是$F$。
:::
:::

## 通用门与门级设计

若每个布尔函数都能只用某个门集合中的门构成，就称这个门集合是**功能完备的**。[[#thm-canonical]]表明$\{\text{与}, \text{或}, \text{非}\}$是完备的。值得注意的是，一种门就够了。

::: theorem 与非门和或非门是通用门 {#thm-universal}
每个布尔函数都能只用二输入与非门实现。或非门也是如此。
:::

::: proof
只需构造出非、与、或，因为它们是完备的。用与非门：

$$
\overline{A} = \overline{A\cdot A}, \qquad AB = \overline{\overline{AB}} = \mathrm{NAND}\bigl(\mathrm{NAND}(A,B), \mathrm{NAND}(A,B)\bigr), \qquad A + B = \overline{\overline{A}\,\overline{B}} = \mathrm{NAND}(\overline{A}, \overline{B}),
$$

反相器用到T2，或门用到德摩根定律。或非门的情形是对偶的：$\overline{A} = \overline{A + A}$，$A + B = \overline{\overline{A+B}}$，$AB = \overline{\overline{A} + \overline{B}}$。
:::

把每个与门和或门分别用与非门搭出来会很浪费。高效的途径是注意到：SOP电路可以**直接**映射为两级与非门。

::: proposition SOP的与非-与非实现 {#prop-nandnand}
积之和$F = P_1 + P_2 + \cdots + P_k$（其中每个$P_j$是文字之积）等于

$$
F = \overline{\overline{P_1}\;\overline{P_2}\cdots\overline{P_k}} ,
$$

所以它可以这样实现：每个乘积项一个与非门，全部送入一个$k$输入与非门。对偶地，和之积用两级或非门实现。
:::

::: proof
对$\overline{\overline{P_1}\cdots\overline{P_k}}$应用德摩根定律[[#eq-demorgan]]，得$\overline{\overline{P_1}} + \cdots + \overline{\overline{P_k}}$，由还原律它等于$P_1 + \cdots + P_k$。每个$\overline{P_j}$是$P_j$各文字的与非。POS的情形是对偶的。
:::

用原理图的语言来说，把与-或电路变成与非-与非电路，只需在每个与门的输出端和每个或门的输入端画上气泡：每根内部连线上的两个气泡相互抵消，而输入带气泡的或门**就是**与非门。这种操作称为**推气泡**；它让你能把与非-与非原理图读成它实际所代表的与-或电路。

::: example 只用与非门实现的蜂鸣器 {#ex-buzzer}
汽车的警告蜂鸣器$Z$必须在以下情况鸣响：点火开关打开（$I = 1$）且驾驶员安全带未系（$S = 0$）；或者点火开关关闭、钥匙仍插在锁中（$K = 1$）且驾驶员车门打开（$D = 1$）。写出$Z$，只用与非门实现它，并数出门的个数。
::: solution
直接由文字描述得$Z = I\,\overline{S} + \overline{I}\,K\,D$。这已经是一个最简积之和（两项都不能去掉或缩短：若从第二项中去掉$\overline{I}$，那么在安全带已系、发动机运转、车门打开时蜂鸣器也会响）。

由[[#prop-nandnand]]，$Z = \overline{\overline{I\,\overline{S}}\cdot\overline{\overline{I}\,K\,D}}$。电路需要：

- 两个反相器，产生$\overline{S}$与$\overline{I}$，每个都是输入端连在一起的与非门；
- 一个二输入与非门，形成$\overline{I\overline{S}}$；
- 一个三输入与非门，形成$\overline{\overline{I}KD}$；
- 一个二输入与非门，把它们合成为$Z$。

总共五个与非门，算上输入反相器共三级逻辑（反变量输入常常可以从产生它们的触发器或开关免费得到，这样就只剩两级）。

检查两种情形：$I = 1$、$S = 0$给出$\overline{I\overline{S}} = 0$，于是$Z = \overline{0\cdot x} = 1$。✓ $I = 1$、$S = 1$、$K = D = 1$：$\overline{I\overline{S}} = 1$且$\overline{\overline{I}KD} = \overline{0} = 1$，于是$Z = \overline{1\cdot 1} = 0$。✓
:::
:::

### 异或与奇偶校验

异或值得单独用一节来讲，因为它出现在每个加法器、比较器、检错码和密码电路中。它的代数性质：

- $A \oplus B = A\overline{B} + \overline{A}B$，而$\overline{A \oplus B} = AB + \overline{A}\,\overline{B}$（同或，“$A$等于$B$”）；
- $A \oplus 0 = A$，$A \oplus 1 = \overline{A}$（与一个控制位做异或就是一个**可编程反相器**），$A \oplus A = 0$；
- 异或满足交换律与结合律，所以$A_1 \oplus A_2 \oplus \cdots \oplus A_n$有明确定义：它恰在奇数个$A_i$为$1$时为$1$——这就是**奇偶**函数；
- 与对异或可分配：$A(B \oplus C) = AB \oplus AC$。以与作乘法、以异或作加法，$\{0, 1\}$就是模$2$整数域，这是线性码与CRC背后的代数。

$n$个比特的奇偶函数是两级逻辑的最坏情形：它的标准SOP有$2^{n-1}$个最小项，其中任意两个都不能合并（奇偶函数的任意两个最小项至少在两个变量上不同）。由$n-1$个二输入异或门组成的树则便宜得多。

::: example 三地控制的楼梯灯开关 {#ex-staircase}
楼梯间的一盏灯由三个开关$A$、$B$、$C$（底层、中间平台、顶层）控制。拨动任何一个开关都必须改变灯的状态。所有开关都拨下（$0$）时灯灭。求逻辑函数，以及它作为SOP和作为异或门的成本。
::: solution
从$000$（灯灭）出发，每拨动一个开关灯的状态就改变，所以灯的状态就是拨上的开关个数的奇偶性：$L = A \oplus B \oplus C$，最小项为$\sum m(1, 2, 4, 7)$（有一个或三个1的行）。

作为SOP，$L = \overline{A}\,\overline{B}C + \overline{A}B\overline{C} + A\overline{B}\,\overline{C} + ABC$：四个三输入与门、一个四输入或门以及反相器，而且无法化简，因为每对最小项都在两个或更多变量上不同。作为异或门，$L = (A \oplus B) \oplus C$只需两个二输入异或门。电工用两个“双控”开关和一个交叉连接两根导线的“中间”开关实现同一个函数——这是一个机械的异或。
:::
:::

::: application 从门到芯片
逻辑电路曾经由目录上的芯片搭成，例如德州仪器公司在1960年代推出的TTL系列中的7400（一个封装内四个二输入与非门）；同样功能的小型“单门”封装至今仍用于修补设计。截至2026年，几乎所有逻辑都改为综合到专用芯片上的标准单元库中，或者FPGA的查找表中。标准单元库含有数百种单元——有多种驱动强度的与非门、或非门与反相器，也有像与或非（$\overline{AB + CD}$）这样的复杂单元，在单个CMOS级中实现整个两级表达式。本章的布尔代数，正是综合工具决定选用哪些单元的依据。
:::

::: history
布尔（George Boole）的《思维规律的研究》（*An Investigation of the Laws of Thought*，1854年）把逻辑命题当作取值为0与1的代数变量来处理。布尔的同时代人和通信者德摩根（Augustus De Morgan）在他的《形式逻辑》（*Formal Logic*，1847年）中陈述了如今以他命名的定律。皮尔斯（Charles Sanders Peirce）在1880年代注意到，单一的一种运算——我们所称的或非——就足以表达全部逻辑，谢弗（Henry Sheffer）则于1913年发表了关于与非的相应结果（“谢弗竖线”）。亨廷顿（Edward Huntington）于1904年给出了布尔代数的几组独立公理；上面使用的四个对偶对就属于他的这一类。香农（Claude Shannon）1937年的硕士论文于1938年以《继电器与开关电路的符号分析》（*A Symbolic Analysis of Relay and Switching Circuits*）为题发表，把这套代数与工程联系了起来；展开式[[#eq-shannon]]就出现在那里并以他的名字命名，尽管布尔早已使用过它。
:::

## 后续内容

标准形式是正确的，却很昂贵。[[digital-logic/logic-minimisation]]发展了求最便宜SOP与POS形式的系统方法——卡诺图与奎因-麦克拉斯基算法，并介绍一致性定理能够消除的时序毛刺。香农展开将成为[[digital-logic/combinational-building-blocks]]中的多路选择器，以及[[digital-logic/memories-programmable-logic]]中FPGA的查找表。门如何由晶体管构成、为何与非门比或非门快，是[[digital-ic/static-cmos-logic]]的主题。

::: summary
- 逻辑电平与噪声容限（$NM_L = V_{IL} - V_{OL}$，$NM_H = V_{OH} - V_{IH}$）定义了电压与逻辑值之间的接口。
- 基本的门是非、与、或、与非、或非、异或与同或；在CMOS中，反相门是便宜的。
- 布尔代数建立在四对对偶公理之上；每个恒等式都有对偶式。两条分配律都成立，且没有逆元。
- 关键恒等式：吸收律$x + xy = x$，消去律$x + \overline{x}y = x + y$，合并律$xy + x\overline{y} = x$，一致性定理$xy + \overline{x}z + yz = xy + \overline{x}z$，以及德摩根定律。
- $n$个变量的函数是一张有$2^n$行的真值表；共有$2^{2^n}$个函数。每个函数都有唯一的标准最小项之和与最大项之积，二者的编号列表互补。
- 香农展开$F = \overline{x}F_{x=0} + xF_{x=1}$是标准形式、多路选择器与查找表的基础。
- 单独的与非门（以及或非门）就是功能完备的；SOP可以直接映射为两级与非门。
- 异或是模2加法；$n$输入奇偶函数用异或树实现很便宜，用SOP实现则代价最大。
:::

## 习题

::: exercise 计算表达式的值 {level=1 check="1"}
在$A = 1$、$B = 0$、$C = 0$处计算$F = \overline{A}B + A\overline{C} + \overline{B}C$。
::: solution
$\overline{A}B = 0\cdot 0 = 0$；$A\overline{C} = 1\cdot 1 = 1$；$\overline{B}C = 1\cdot 0 = 0$。所以$F = 0 + 1 + 0 = 1$。
:::
:::

::: exercise 应用德摩根定律 {level=1}
把$F = A + \overline{B}C$的反函数写成和之积，横线只出现在单个变量上。
::: solution
$\overline{F} = \overline{A + \overline{B}C} = \overline{A}\cdot\overline{\overline{B}C} = \overline{A}\,(B + \overline{C})$。注意括号：$\overline{B}$与$C$的与在横线下变成了或。
:::
:::

::: exercise 数最小项 {level=1 check="8"}
$F = A \oplus B \oplus C \oplus D$的标准积之和含有多少个最小项？
::: solution
$F$在含奇数个1的输入行上为$1$。$16$行中有$\binom41 + \binom43 = 4 + 4 = 8$行含奇数个1，所以标准SOP有$8$个最小项。
:::
:::

::: exercise 由表达式求标准形式 {level=2}
求$F(A, B, C) = A + \overline{B}C$的最小项列表与最大项列表。
::: solution
只要$A = 1$就有$F = 1$：第$4, 5, 6, 7$行。当$A = 0$时$F = \overline{B}C$，它只在$B = 0$、$C = 1$时为$1$：第$1$行。所以$F = \sum m(1, 4, 5, 6, 7) = \prod M(0, 2, 3)$。作为验算，POS为$(A + B + C)(A + \overline{B} + C)(A + \overline{B} + \overline{C})$，它只在$A = 0$且$(B, C) \ne (0, 1)$时为$0$。
:::
:::

::: exercise 对偶的一致性定理 {level=2}
化简$G = (A + B)(\overline{A} + C)(B + C)$，然后把结果展开为两个乘积项之和。
::: hint
使用一致性定理T8的与形式。
:::
::: solution
由一致性定理的与形式（取$x = A$、$y = B$、$z = C$），因子$(B + C)$是多余的：$G = (A + B)(\overline{A} + C)$。展开得

$$
(A + B)(\overline{A} + C) = A\overline{A} + AC + \overline{A}B + BC = AC + \overline{A}B + BC = AC + \overline{A}B,
$$

最后一步用的是一致性定理的或形式。所以$G = AC + \overline{A}B$，它是一个二输入多路选择器：$A = 1$时选$C$，$A = 0$时选$B$。
:::
:::

::: exercise 用与非门构成异或 {level=2}
证明四个二输入与非门足以构成$A \oplus B$：令$T = \overline{AB}$，输出$\overline{\overline{AT}\cdot\overline{BT}}$。
::: solution
输出是$\overline{AT}$与$\overline{BT}$的与非，所以由德摩根定律它等于$AT + BT = (A + B)T = (A + B)\overline{AB}$。再由德摩根定律$\overline{AB} = \overline{A} + \overline{B}$，所以输出为$(A + B)(\overline{A} + \overline{B}) = A\overline{A} + A\overline{B} + \overline{A}B + B\overline{B} = A\overline{B} + \overline{A}B = A \oplus B$。所用的门是：一个产生$T$，$\overline{AT}$与$\overline{BT}$各一个，再加输出门——共四个。
:::
:::

::: exercise 或非门是完备的 {level=2}
只用二输入或非门构造非、或、与，并说明每种各需要几个或非门。
::: solution
非：$\overline{A} = \overline{A + A}$，一个输入端连在一起的门。或：$A + B = \overline{\overline{A + B}}$，一个或非门后接一个作反相器用的或非门，两个门。与：由德摩根定律$AB = \overline{\overline{A} + \overline{B}}$，所以把两个输入都取反（两个门）再对它们做或非（一个门），共三个门。由于非、与、或是完备的，或非门也是完备的。
:::
:::

::: exercise 根据文字描述设计 {level=2}
一个化学反应器有三个温度传感器$A$、$B$、$C$，读数过高时各自为$1$。若至少两个传感器一致认为温度过高，就必须发出停机信号$S$；但已知传感器$A$不可靠，所以$A$加上恰好另一个传感器是不够的，除非那另一个传感器是$B$。写出$S$的真值表、标准SOP以及化简后的表达式。
::: hint
列出有两个或更多个1的行，再去掉被可靠性规则排除的那一行。
:::
::: solution
至少有两个1的行：$011$（$B$、$C$）、$101$（$A$、$C$）、$110$（$A$、$B$）、$111$。规则说$A$只加上$C$（第$101$行）不够；$A$加上$B$（第$110$行）则够。所以$S = \sum m(3, 6, 7) = \overline{A}BC + AB\overline{C} + ABC$。复制$ABC$并合并：$(\overline{A}BC + ABC) + (AB\overline{C} + ABC) = BC + AB = B(A + C)$。所以$S = B(A + C)$：停机要求$B$再加上其他两个中的至少一个。
:::
:::

::: exercise 自对偶函数 {level=3 check="16"}
若一个函数等于它自己的对偶式，就称它是**自对偶的**；对开关函数而言，这意味着$F(\overline{x_1}, \dots, \overline{x_n}) = \overline{F(x_1, \dots, x_n)}$。证明多数表决函数是自对偶的，并数出三变量自对偶函数的个数。
::: hint
第$i$行与第$7 - i$行互为反。
:::
::: solution
对多数表决函数，把三个输入全部取反，就把“至少两个1”变成“至少两个0”，即“至多一个1”，这恰好是多数表决的反。所以$\mathrm{MAJ}$是自对偶的（这与它的对偶式$(A+B)(B+C)(A+C)$等于$AB + BC + AC$相一致）。

把所有输入取反，就把第$i$行映射到第$7 - i$行。自对偶要求$F_{7-i} = \overline{F_i}$，所以八行分成四对$\{0,7\}, \{1,6\}, \{2,5\}, \{3,4\}$，每对中一行的值决定另一行。可自由选择的是四个值$F_0, F_1, F_2, F_3$，给出$2^4 = 16$个自对偶函数。（一般地共有$2^{2^{n-1}}$个。）
:::
:::

::: exercise 用香农展开证明一致性定理 {level=3}
用关于$x$的香农展开[[#eq-shannon]]证明一致性定理$xy + \overline{x}z + yz = xy + \overline{x}z$，并用一句话解释为什么这条定理反过来用也很有用。
::: solution
令$L = xy + \overline{x}z + yz$。它的余因子为$L(x{=}0) = z + yz = z$（吸收律）与$L(x{=}1) = y + yz = y$。由香农展开，$L = \overline{x}z + xy$。右边$R = xy + \overline{x}z$有相同的余因子，$R(x{=}0) = z$，$R(x{=}1) = y$，所以$L = R$。

反过来用，这条定理允许设计者**添加**多余的一致项$yz$而不改变函数；当$y = z = 1$且$x$翻转时，该项把输出保持在$1$，从而消除在一个乘积项先关断、另一个后导通时原本可能出现的瞬时毛刺——这就是静态冒险，在[[digital-logic/logic-minimisation]]中研究。
:::
:::
