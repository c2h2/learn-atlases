在佐格星上，数学家们用一个我们从来没见过的符号：$\star$。一位佐格星的老师这样解释它：“要算$a \star b$，就把第一个数乘2，再加上第二个数。”所以在佐格星上，
$$
3 \star 4 = 2 \times 3 + 4 = 10.
$$
$4 \star 3$等于多少？和它一样吗？你能找到使$x \star 5 = 17$的数$x$吗？这一课我们来玩**定义新运算**。出题的人很喜欢它，因为它最考验一种本领：仔细读懂规则，并且一丝不差地照着做。

## 照着规则算 {#sec-rule}

::: definition 新运算 {#def-operation}
**新运算**是一条用新符号表示的规则，它告诉你怎样由两个数得到一个数。例如
$$
a \star b = 2 \times a + b
$$
的意思是：“要求$a \star b$，就把$a$乘2，再加上$b$”。字母$a$和$b$代表写在它们位置上的任何数。
:::

::: theorem 把数放进位置里 {#thm-substitute}
计算新运算时，把规则重新写一遍，把每个字母换成对应的数，再按通常的运算顺序计算。
:::

::: proof
规则就像一张有两个空位$a$和$b$的菜谱。在$4 \star 3$里，数$4$站在$a$的位置上，$3$站在$b$的位置上。把空位填好，就得到一道普通的算式$2 \times 4 + 3$，而普通的算式按通常的规则来算：先乘后加。
:::

::: example 交换两个数 {#ex-swap}
已知$a \star b = 2 \times a + b$，计算$3 \star 4$和$4 \star 3$。
::: solution
$3 \star 4$：这里$a = 3$，$b = 4$。所以$3 \star 4 = 2 \times 3 + 4 = 6 + 4 = 10$。

$4 \star 3$：这里$a = 4$，$b = 3$。所以$4 \star 3 = 2 \times 4 + 3 = 8 + 3 = 11$。

它们不一样！对这种运算来说，两个数的顺序是有关系的。
:::
:::

::: example 取中间的运算 {#ex-halfway}
一种新运算是$a \circledcirc b = (a + b) \div 2$。计算$8 \circledcirc 14$和$14 \circledcirc 8$。
::: solution
$8 \circledcirc 14 = (8 + 14) \div 2 = 22 \div 2 = 11$。

$14 \circledcirc 8 = (14 + 8) \div 2 = 22 \div 2 = 11$。

这一次顺序没有关系。答案是正好在两个数中间的那个数。
:::
:::

::: widget numberline
range: 0, 20
points: 8; 14
drag: 11
caption: 运算a ◎ b = (a + b) ÷ 2找的是a和b正中间的点。两个点在8和14；可以拖动的点从11开始。它离两个点一样远吗？再拖一拖，找出4 ◎ 10。
:::

::: quiz
如果$a \star b = 3 \times a - b$，那么$5 \star 2$等于多少？
- [ ] $1$
- [x] $13$
- [ ] $9$
::: solution
$a = 5$，$b = 2$：$5 \star 2 = 3 \times 5 - 2 = 15 - 2 = 13$。如果你得到$1$，那是用了$a = 2$、$b = 5$：$3 \times 2 - 5$。第一个数永远放在$a$的位置上。
:::
:::

## 顺序有关系吗？括号有关系吗？ {#sec-order}

普通的加法和乘法，顺序从来没有关系：$3 + 4 = 4 + 3$，$3 \times 4 = 4 \times 3$。对新运算，我们就得检验一下。

::: definition 顺序没有关系 {#def-commutative}
如果交换两个数永远不会改变结果，即对所有的数$a$和$b$都有$a \star b = b \star a$，我们就说这种运算**满足交换律**。加法和乘法满足交换律；减法和除法不满足（$5 - 2$不等于$2 - 5$）。
:::

::: theorem 检验顺序 {#thm-order}
如果把规则里的字母$a$和$b$交换以后，得到的算式一样（也许只是写的顺序不同），这种运算就满足交换律。只要能找到**一对**数，交换以后结果变了，它就不满足交换律。
:::

::: proof
在$(a + b) \div 2$里，交换以后得到$(b + a) \div 2$。因为$a + b = b + a$，两个总是得到同样的结果。对$2 \times a + b$，一个例子就足以说明顺序有关系：$3 \star 4 = 10$，可是$4 \star 3 = 11$，见[[#ex-swap]]。
:::

一种运算用两次的时候，括号告诉我们先算什么。

::: example 先算括号 {#ex-brackets}
已知$a \star b = 2 \times a + b$，计算$(2 \star 3) \star 4$和$2 \star (3 \star 4)$。
::: solution
$(2 \star 3) \star 4$。先算括号：$2 \star 3 = 2 \times 2 + 3 = 7$。再算$7 \star 4 = 2 \times 7 + 4 = 18$。

$2 \star (3 \star 4)$。先算括号：$3 \star 4 = 10$。再算$2 \star 10 = 2 \times 2 + 10 = 14$。

结果不一样，所以括号是有关系的：一定要先算括号，把它的结果当作一个数来用。
:::
:::

::: quiz
如果$a \star b = 2 \times a + b$，那么$5 \star (1 \star 1)$等于多少？
- [ ] $11$
- [x] $13$
- [ ] $9$
::: solution
先算括号：$1 \star 1 = 2 \times 1 + 1 = 3$。再算$5 \star 3 = 2 \times 5 + 3 = 13$。如果你选了$11$，那是算成了$5 \star 1$，忘了用括号的结果$3$。
:::
:::

::: warning 用规则，不要凭习惯
遇到一个新编的符号，很容易把它当成一个熟悉的符号。有的孩子看到$3 \star 4$就写$12$或$7$，好像$\star$就是乘号或加号。不是的：它只表示规则说的意思。每次都把规则写出来，把数放进位置里；就算规则看起来很眼熟，也不要跳过这一步。
:::

## 倒着推 {#sec-backwards}

有时候给出了结果，而缺了其中一个数。

::: example 找出缺的数 {#ex-backwards}
已知$a \star b = 2 \times a + b$，如果$x \star 5 = 17$，求$x$。
::: solution
把规则写出来：$x \star 5 = 2 \times x + 5$。所以$2 \times x + 5 = 17$。

按相反的顺序把每一步还原。加$5$以前，这个数是$17 - 5 = 12$。乘2以前，它是$12 \div 2 = 6$。

所以$x = 6$。验算：$6 \star 5 = 2 \times 6 + 5 = 17$。
:::
:::

## 藏着的捷径 {#sec-shortcut}

有些新运算里藏着一个规律，能让长长的计算变短。下面是大家最喜欢的一个。

::: theorem 加一的捷径 {#thm-shortcut}
如果$a \otimes b = a \times b + a + b$，那么
$$
a \otimes b = (a + 1) \times (b + 1) - 1.
$$ {#eq-shortcut}
:::

::: proof
画一个$a + 1$行、$b + 1$列的点阵。把最后一行和最后一列分出来。剩下的是一个$a$行$b$列的点阵：$a \times b$个点。最后一列去掉最下面的角，有$a$个点；最后一行去掉角，有$b$个点；还有$1$个角上的点。所以$(a + 1) \times (b + 1) = a \times b + a + b + 1$，去掉角上的点，就得到$a \otimes b$。
:::

::: widget array
rows: 4
cols: 6
split: 3
caption: 4行6列的点阵有24个点。分隔线切下了最下面一行。线上面是一个3行6列的块：一个3行5列的块（15个点）和一列3个点。最下面一行有5个点和1个角。所以3 ⊗ 5 = 15 + 3 + 5 = 23，比4 × 6少1。
:::

::: example 连续运算 {#ex-chain}
已知$a \otimes b = a \times b + a + b$，计算$(1 \otimes 2) \otimes 3$。
::: solution
**慢办法。**$1 \otimes 2 = 2 + 1 + 2 = 5$。再算$5 \otimes 3 = 15 + 5 + 3 = 23$。

**捷径。**由[[#eq-shortcut]]，$1 \otimes 2 = 2 \times 3 - 1 = 5$，再算$5 \otimes 3 = 6 \times 4 - 1 = 23$。注意$6 = 2 \times 3$，所以答案就是$2 \times 3 \times 4 - 1 = 23$：每个数都加一，全部乘起来，再减去一。
:::
:::

::: remark 每个符号都曾经是新的
几百年前，符号$+$、$-$、$\times$和$=$也都是新编出来的运算符号。一个好的新符号，可以省得一遍又一遍地写同一条长长的规则。数学家们直到今天，需要的时候还会发明新的运算。
:::

::: history 符号的发明
很长一段时间里，人们用文字来写计算。符号$+$和$-$出现在德国人魏德曼（Johannes Widmann）1489年印行的一本算术书里。1557年，威尔士数学家雷科德（Robert Recorde）发明了等号$=$，他选了两条平行线，因为照他的解释，没有什么东西能比它们更相等了。1631年，英国数学家奥特雷德（William Oughtred）在一本书里用$\times$表示乘法。
:::

::: note 给家长和老师
一起发明运算：让孩子编一条规则，给它一个符号，再出一道题给你做。主要的错误是把$a$和$b$弄反，以及把新符号当成加号或乘号。坚持把规则写出来，把数放进位置里。倒着推是解方程的早期形式，以后会在[[expressions-and-equations]]和[[early-algebra]]里学到。
:::

## 接下来学什么

一种新编的运算，就是两个数的**函数**：一条把输入变成输出的规则。函数是数学里最重要的想法之一，你会在[[sequences-and-graphs]]里遇到它，以后的每一门代数课里也都有它。问“顺序有关系吗？”和“括号有关系吗？”，正是数学家研究任何一种新运算的方法。

::: summary
- **新运算**是一条用新符号表示的规则。把每个字母换成对应的数，再计算。
- 第一个数放在$a$的位置上，第二个数放在$b$的位置上。
- 顺序可能有关系：如果$a \star b = 2 \times a + b$，那么$3 \star 4 = 10$，可是$4 \star 3 = 11$。一个例子就足以说明。
- 有括号时，先算括号，把它的结果当作一个数来用。
- 倒着推时，把规则写出来，按相反的顺序把每一步还原。
- 找找藏着的捷径：$a \times b + a + b = (a + 1) \times (b + 1) - 1$。
:::

## 练习 {#sec-exercises}

::: exercise {#exr-3a-b level=1 check="13"}
如果$a \star b = 3 \times a - b$，计算$5 \star 2$。
::: solution
$5 \star 2 = 3 \times 5 - 2 = 15 - 2 = 13$。
:::
:::

::: exercise {#exr-halfway level=1 check="11"}
如果$a \circledcirc b = (a + b) \div 2$，计算$8 \circledcirc 14$。
::: solution
$8 \circledcirc 14 = (8 + 14) \div 2 = 22 \div 2 = 11$。
:::
:::

::: exercise {#exr-brackets level=2 check="11"}
如果$a \star b = 2 \times a + b$，计算$(1 \star 2) \star 3$。
::: solution
先算括号：$1 \star 2 = 2 \times 1 + 2 = 4$。再算$4 \star 3 = 2 \times 4 + 3 = 11$。
:::
:::

::: exercise {#exr-backwards level=2 check="5"}
如果$a \star b = 3 \times a - b$，当$x \star 4 = 11$时，求$x$。
::: solution
$x \star 4 = 3 \times x - 4 = 11$。还原：减$4$以前这个数是$15$；乘$3$以前是$5$。所以$x = 5$。验算：$3 \times 5 - 4 = 11$。
:::
:::

::: exercise {#exr-triangle-op level=2 check="18"}
新运算$a \triangle b$表示“从$a$开始，把$b$个连续的数加起来”。例如$2 \triangle 3 = 2 + 3 + 4 = 9$。计算$3 \triangle 4$。
::: solution
从$3$开始，把$4$个连续的数加起来：$3 + 4 + 5 + 6 = 18$。
:::
:::

::: exercise {#exr-chain level=3 check="719"}
如果$a \otimes b = a \times b + a + b$，计算$(((1 \otimes 2) \otimes 3) \otimes 4) \otimes 5$。
::: hint
用捷径$a \otimes b = (a + 1) \times (b + 1) - 1$，再看看[[#ex-chain]]。
:::
::: solution
按照捷径，每一步都是两个数各加一，相乘，再减去一。“减去一”在下一步又被“加一”抵消了，所以整串运算就是
$$
2 \times 3 \times 4 \times 5 \times 6 - 1 = 720 - 1 = 719.
$$
用慢办法算，结果一样：$1 \otimes 2 = 5$，$5 \otimes 3 = 23$，$23 \otimes 4 = 92 + 23 + 4 = 119$，$119 \otimes 5 = 595 + 119 + 5 = 719$。
:::
:::

::: exercise {#exr-otimes-back level=3 check="7"}
如果$a \otimes b = a \times b + a + b$，当$x \otimes 3 = 31$时，求$x$。
::: hint
$x \otimes 3 = 3 \times x + x + 3$。这是几个$x$？
:::
::: solution
$x \otimes 3 = 3 \times x + x + 3 = 4 \times x + 3$。所以$4 \times x + 3 = 31$，得到$4 \times x = 28$，$x = 7$。

也可以用捷径：$(x + 1) \times 4 - 1 = 31$，所以$(x + 1) \times 4 = 32$，$x + 1 = 8$，$x = 7$。验算：$7 \times 3 + 7 + 3 = 31$。
:::
:::

::: exercise {#exr-triangle-back level=3 check="8"}
用前面练习里的运算$a \triangle b$（“从$a$开始，把$b$个连续的数加起来”），当$x \triangle 6 = 63$时，求$x$。
::: hint
这六个数是$x, x + 1, \dots, x + 5$。用[[olympiad-calculation/gauss-sums]]里高斯的配对方法，或者和$0 + 1 + 2 + 3 + 4 + 5$比一比。
:::
::: solution
这六个数是$x$，$x + 1$，$x + 2$，$x + 3$，$x + 4$，$x + 5$。合起来是六个$x$再加上$0 + 1 + 2 + 3 + 4 + 5 = 15$。所以$6 \times x + 15 = 63$，得到$6 \times x = 48$，$x = 8$。

验算：$8 + 9 + 10 + 11 + 12 + 13 = 63$。
:::
:::
