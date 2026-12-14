住宅警报器应该在警报已经开启，并且前门或窗户被打开时响起。一位工程师把它接成“（门开 OR 窗开）AND 警报开启”。另一位工程师根据另一份说明，接成“（门开 AND 警报开启）OR（窗开 AND 警报开启）OR（门开 AND 窗开 AND 警报开启）”。这两个电路的表现一样吗？其中有没有哪个是浪费的？你可以用手把三个开关的八种组合全试一遍，但一个有二十个输入的电路有一百多万种组合，而你手机里的处理器有几十亿个晶体管。

工程师使用的工具是**布尔代数**：一种把逻辑写成代数的方法，用字母表示输入，用符号表示逻辑门，并且有一套定律，让我们能把一个表达式改写成更简单、又保证表现完全相同的表达式。在 [[computer-hardware/logic-gates]] 中，你认识了与门、或门、非门以及它们的真值表。本章把那些表变成代数。我们将学习记号、各条定律和德摩根定律，证明它们，并用它们化简表达式；然后认识**卡诺图**，一种让化简几乎变成机械操作的图。一路上，我们会用真值表和一个简短的 Python 程序检查每一个答案，因为在逻辑中和在编程中一样，没有经过检验的断言只是一种希望。

## 布尔表达式及其记号

在布尔代数中，每个变量只能取两个值之一：$1$（真，开，高电压）或$0$（假，关，低电压）。像“前门开着”这样的输入就变成一个变量$A$，门开着时它是$1$，门关着时它是$0$。

::: definition 布尔运算 {#def-boolean-ops}
对布尔变量$A$和$B$：

- **非**（NOT）$A$，写作$\overline{A}$（或$\lnot A$），当$A = 0$时为$1$，当$A = 1$时为$0$。
- $A$**与**（AND）$B$，写作$A \cdot B$（或$A \land B$，或干脆写$AB$），只有当$A = 1$和$B = 1$都成立时才为$1$。
- $A$**或**（OR）$B$，写作$A + B$（或$A \lor B$），当$A$、$B$中至少有一个是$1$时为$1$。
- $A$**异或**（XOR）$B$，写作$A \oplus B$，当$A$、$B$中恰好有一个是$1$时为$1$。

**布尔表达式**由变量、常量$0$和$1$、上述运算以及括号构成。没有括号时，先算“非”，再算“与”，最后算“或”——就像普通算术中先乘后加一样。
:::

下表给出两个输入的每种组合下全部四种运算的结果。

| $A$ | $B$ | $\overline{A}$ | $A \cdot B$ | $A + B$ | $A \oplus B$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 |

考试试卷中常见两套记号。英国 AQA 考试大纲写作$\overline{A}$、$A \cdot B$、$A + B$和$A \oplus B$，本章用的就是这套记号。OCR 考试局和许多逻辑书写作$\lnot A$、$A \land B$、$A \lor B$和$A \veebar B$。它们的意思相同；你的课程用哪一套就用哪一套，不要在同一个答案里混用。

选用“$+$”和“$\cdot$”是有意为之：“与”的表现很像$0$和$1$的乘法（$1 \cdot 1 = 1$，任何数乘$0$都得$0$）。“或”*几乎*像加法，只是$1 + 1 = 1$——布尔代数中没有“2”。记住这一点不同，这门代数的许多地方都会让你觉得熟悉。

上划线可以盖住整个表达式：$\overline{A \cdot B}$表示“非$(A \cdot B)$”，它与$\overline{A} \cdot \overline{B}$不同。横线的长度起着括号的作用。

::: widget gates
gate: xor
caption: 一个带两个开关的逻辑门。用门的按钮试试 AND（与）、OR（或）、NOT（非）、XOR（异或）、NAND（与非）、NOR（或非）和 XNOR（同或），点击真值表的各行来设置开关。注意，XOR 与 OR 恰好只有一行不同（两个输入都开的那一行），而每个带“N”的门，就是把对应的那个门的每个输出都取反。
:::

### 真值表

::: definition 真值表 {#def-truth-table}
布尔表达式的**真值表**列出其变量取值的每一种组合，每行一种，并给出表达式在每一行的值。有$n$个变量的表达式有$2^n$行。各行按二进制计数的顺序书写：三个变量时就是$000$、$001$、$010$……$111$。
:::

如果两个表达式在真值表的每一行中的值都相同，它们就是**等价**的，用$=$表示。等价的表达式描述的电路表现完全相同，即使它们由不同的门搭成。

::: example 用真值表表示警报器 {#ex-alarm}
设$A$ =“门开着”，$B$ =“警报已开启”，$C$ =“窗开着”。把警报条件写成布尔表达式，并给出它的真值表。警报在多少行中响起？
::: solution
“门开着或窗开着，并且警报已开启”就是

$$
Q = (A + C) \cdot B .
$$

括号很重要：没有括号时，$A + C \cdot B$的意思是$A + (C \cdot B)$，这样的警报器只要门一打开就响，不管有没有开启。先算出$A + C$，再与$B$作“与”运算：

| $A$ | $B$ | $C$ | $A + C$ | $Q = (A+C) \cdot B$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

警报在$8$行中的$3$行响起：$B = 1$，且$A$、$C$中至少有一个等于$1$。用 Python 程序可以得到同样的表，表很长时这是一种有用的检查：

```python
from itertools import product

def table(f, names):
    print(*names, "Q")
    for row in product([0, 1], repeat=len(names)):
        print(*row, int(f(*row)))

# 警报器：A = 门开着，B = 警报已开启，C = 窗开着
table(lambda A, B, C: (A or C) and B, ["A", "B", "C"])
```

输出：

```text
A B C Q
0 0 0 0
0 0 1 0
0 1 0 0
0 1 1 1
1 0 0 0
1 0 1 0
1 1 0 1
1 1 1 1
```

`itertools.product([0, 1], repeat=3)` 按二进制计数的顺序产生这八行，`int(...)` 则把 Python 的结果（可能是 `0`、`1`、`True` 或 `False`）变成一个数字。
:::
:::

## 布尔代数的定律

普通代数有$x \cdot 1 = x$和$x(y + z) = xy + xz$这样的定律，让我们能改写表达式。布尔代数也有自己的定律。其中大多数看起来很熟悉；少数几条是新的，威力也正在于此。

::: theorem 布尔代数的定律 {#thm-laws}
对所有布尔变量$A$、$B$、$C$：

| 定律 | “与”形式 | “或”形式 |
|---|---|---|
| 同一律 | $A \cdot 1 = A$ | $A + 0 = A$ |
| 零一律 | $A \cdot 0 = 0$ | $A + 1 = 1$ |
| 幂等律 | $A \cdot A = A$ | $A + A = A$ |
| 互补律 | $A \cdot \overline{A} = 0$ | $A + \overline{A} = 1$ |
| 双重否定律 | $\overline{\overline{A}} = A$ | |
| 交换律 | $A \cdot B = B \cdot A$ | $A + B = B + A$ |
| 结合律 | $(A \cdot B) \cdot C = A \cdot (B \cdot C)$ | $(A + B) + C = A + (B + C)$ |
| 分配律 | $A \cdot (B + C) = A \cdot B + A \cdot C$ | $A + B \cdot C = (A + B) \cdot (A + C)$ |
| 吸收律 | $A \cdot (A + B) = A$ | $A + A \cdot B = A$ |
:::

::: proof
每条定律最多涉及三个变量，所以可以用**完全归纳法**（穷举法）证明：检查真值表的每一行，而行数最多是八。例如第二条分配律，它在普通算术中没有对应的规律：

| $A$ | $B$ | $C$ | $B \cdot C$ | $A + B \cdot C$ | $A + B$ | $A + C$ | $(A+B)\cdot(A+C)$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

第五列与最后一列在全部八行中都一致。其他定律用同样的方法检查；只含一个变量的定律只需要$A = 0$和$A = 1$两行（例如，$A + \overline{A}$就是$0 + 1 = 1$或$1 + 0 = 1$）。吸收律也可以由其他定律推出：$A + A \cdot B = A \cdot 1 + A \cdot B = A \cdot (1 + B) = A \cdot 1 = A$，用到的是同一律、分配律和零一律。
:::

注意，这些定律是成对出现的。把一条定律中的每个$\cdot$与$+$互换，每个$0$与$1$互换，就得到这一对中的另一条。这就是**对偶原理**，它使你需要记住的定律减少一半。

::: warning 会失灵的普通代数习惯
有三种步骤在普通代数中正确，在这里却是错的；另有三种看起来不对，其实是正确的。

- $A + A$是$A$，不是$2A$；$A \cdot A$是$A$，不是$A^2$。布尔代数中没有系数，也没有幂。
- 不能“约去”：由$A \cdot B = A \cdot C$**不能**推出$B = C$（取$A = 0$就知道了）。同样，由$A + B = A + C$也不能推出$B = C$。
- $A + B \cdot C = (A + B) \cdot (A + C)$**是**正确的，虽然对数来说同样的步骤是错的（$1 + 2 \cdot 3 = 7$，而$(1+2)(1+3) = 12$）。

拿不准时，就用真值表检验这一步——或者用 [[#ex-python-check]] 中的短程序。
:::

### 用定律化简

化简就是把一个表达式改写成运算更少的等价表达式，使它的电路需要更少的门。每一步都必须用到某一条定律，而且最好像数学证明那样写出定律的名称。

::: example 三项变成一个门 {#ex-simplify-or}
化简$Q = A \cdot B + A \cdot \overline{B} + \overline{A} \cdot B$。
::: solution
$$
\begin{aligned}
Q &= A \cdot (B + \overline{B}) + \overline{A} \cdot B && \text{分配律（提取 } A\text{）}\\
  &= A \cdot 1 + \overline{A} \cdot B && \text{互补律}\\
  &= A + \overline{A} \cdot B && \text{同一律}\\
  &= (A + \overline{A}) \cdot (A + B) && \text{分配律，“或”形式}\\
  &= 1 \cdot (A + B) && \text{互补律}\\
  &= A + B && \text{同一律。}
\end{aligned}
$$

三个与门、一个或门和两个非门变成了单独一个或门。真值表可以证实：原来的表达式在$01$、$10$和$11$这几行为$1$——恰好就是$A + B$为$1$的那些行。

从$A + \overline{A} \cdot B$到$A + B$这一步用得非常多，值得单独记住：*如果$A$为假，那么$\overline{A}$为真，它没有给条件增加任何东西。*
:::
:::

::: example 条件中的吸收律 {#ex-absorb}
一个程序中有判断 `if logged_in or (logged_in and is_admin):`。化简这个条件。
::: solution
用$L$表示 `logged_in`，用$D$表示 `is_admin`，条件就是$L + L \cdot D$，由吸收律它等于$L$。所以这个判断就是 `if logged_in:`。如果程序员本来想表达的是别的意思——比如管理员即使没有登录也允许进入——那么这个错误现在就看得见了。化简一个条件，常常是弄清它到底说了什么的最快办法。
:::
:::

## 德摩根定律

所有定律中最有用的，是说明“非”怎样与“与”和“或”相互作用的定律。

::: theorem 德摩根定律 {#thm-de-morgan}
对所有布尔变量$A$和$B$，

$$
\overline{A \cdot B} = \overline{A} + \overline{B}, \qquad \overline{A + B} = \overline{A} \cdot \overline{B}.
$$ {#eq-de-morgan}

更一般地，$\overline{A_1 \cdot A_2 \cdots A_n} = \overline{A_1} + \overline{A_2} + \cdots + \overline{A_n}$，且$\overline{A_1 + A_2 + \cdots + A_n} = \overline{A_1} \cdot \overline{A_2} \cdots \overline{A_n}$。
:::

::: proof
对于第一条定律，在全部四行中比较两边：

| $A$ | $B$ | $A \cdot B$ | $\overline{A \cdot B}$ | $\overline{A}$ | $\overline{B}$ | $\overline{A} + \overline{B}$ |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

第四列与最后一列一致。第二条定律是第一条的对偶。用话来说：“并非两者都是”就是“至少有一个不是”，“两者都不是”就是“这个不是，并且那个也不是”。反复运用两个变量的定律，再加上结合律，就得到一般形式：$\overline{A \cdot B \cdot C} = \overline{A \cdot (B \cdot C)} = \overline{A} + \overline{B \cdot C} = \overline{A} + \overline{B} + \overline{C}$。
:::

运用它们有一个方便的口诀：要把“非”推进括号里，就**断开横线，改变符号**——把每个部分取反，并把$\cdot$与$+$互换。

::: widget truthtable
formula: ~(A & B)
compare: ~A | ~B
caption: 德摩根第一定律：两个式子在全部四行中都一致。现在把第二个式子改成 `~A & ~B`——这是手工取反时最常见的错误，忘了改变符号——找一找它与第一个式子不同的那两行。
:::

::: example 与非和或组成异或 {#ex-xor-nand}
证明$\overline{A \cdot B} \cdot (A + B) = A \oplus B$。
::: solution
$$
\begin{aligned}
\overline{A \cdot B} \cdot (A + B) &= (\overline{A} + \overline{B}) \cdot (A + B) && \text{德摩根定律}\\
&= \overline{A} \cdot A + \overline{A} \cdot B + \overline{B} \cdot A + \overline{B} \cdot B && \text{分配律（展开）}\\
&= 0 + \overline{A} \cdot B + A \cdot \overline{B} + 0 && \text{互补律、交换律}\\
&= A \cdot \overline{B} + \overline{A} \cdot B && \text{同一律。}
\end{aligned}
$$

最后一个表达式恰好在$A$、$B$中一个是$1$、另一个是$0$时为$1$——这正是$A \oplus B$的定义。用话来说：“不是两个都，但至少有一个”就是“恰好一个”。恒等式$A \oplus B = A \cdot \overline{B} + \overline{A} \cdot B$就是用与、或、非写出异或的方法，我们会在 [[computer-architecture/adders-and-flip-flops]] 中用到它。
:::
:::

::: quiz
哪些表达式与$\overline{A + \overline{B}}$等价？
- [x] $\overline{A} \cdot B$
- [ ] $\overline{A} + B$
- [ ] $\overline{A} \cdot \overline{B}$
- [x] $\overline{A + \overline{B}} \cdot B$
::: solution
由德摩根定律，$\overline{A + \overline{B}} = \overline{A} \cdot \overline{\overline{B}} = \overline{A} \cdot B$（双重否定律）。最后一个选项由幂等律等于$\overline{A} \cdot B \cdot B = \overline{A} \cdot B$，所以它也等价。$\overline{A} + B$忘了改变符号，$\overline{A} \cdot \overline{B}$忘了$B$上的横线会抵消。
:::
:::

### 用计算机检查化简结果

每一次代数化简都可以用暴力枚举来检查：在每一行中求出两个表达式的值。有$n$个变量时共有$2^n$行，当$n$小于大约25时，这对计算机来说不算什么。

::: example 暴力枚举的等价检查程序 {#ex-python-check}
写一个 Python 函数，判断两个$n$个输入的布尔函数是否等价，并用它检验德摩根第一定律和常见错误$\overline{A \cdot B} = \overline{A} \cdot \overline{B}$。
::: solution
```python
from itertools import product

def equivalent(f, g, n):
    """如果 f 和 g 在 n 个输入的每种组合下都一致，返回 True。"""
    for row in product([False, True], repeat=n):
        if f(*row) != g(*row):
            print("不同的行：", [int(v) for v in row])
            return False
    return True

# 德摩根定律
print(equivalent(lambda a, b: not (a and b), lambda a, b: (not a) or (not b), 2))
print(equivalent(lambda a, b: not (a or b), lambda a, b: (not a) and (not b), 2))
# 常见错误
print(equivalent(lambda a, b: not (a and b), lambda a, b: (not a) and (not b), 2))
```

输出：

```text
True
True
不同的行： [0, 1]
False
```

检查程序在两个函数不一致的第一行就停下来，并报告这一行——这是一个**反例**。当$A = 0$、$B = 1$时，表达式$\overline{A \cdot B}$是$1$，而$\overline{A} \cdot \overline{B} = 1 \cdot 0 = 0$。一个反例就足以说明两个表达式*不*等价；而要说明它们*等价*，就必须检查每一行（或者给出一连串的定律推导）。
:::
:::

## 从真值表到表达式

很多时候，我们的出发点不是表达式，而是对电路应该做什么的描述，这种描述可以写成真值表。怎样从表得到表达式呢？

::: definition 最小项与积之和 {#def-sop}
变量$A, B, C, \dots$的**最小项**是把每个变量都“与”在一起的式子，其中每个变量要么是原样，要么取反，例如$\overline{A} \cdot B \cdot C$。它恰好在真值表的一行中为$1$：在这一行里，每个原样的变量都是$1$，每个取反的变量都是$0$。**积之和**（SOP，也叫与或式）是若干“与”项的“或”。按二进制计数的顺序从$0$开始给各行编号，最小项$m_i$就是在第$i$行为$1$的最小项；一个函数常常用它取$1$的各行的列表来给出，例如$Q = \sum m(3, 5, 6, 7)$。
:::

::: algorithm 由真值表写出积之和 {#alg-sop}
```text
1. 对真值表中输出为 1 的每一行：
       写出这一行的最小项：把所有输入“与”在一起，
       在这一行中为 0 的输入上面加一条横线
2. 把所有这些最小项“或”在一起
3. 化简结果（用定律，或用卡诺图）
```
:::

第2步的结果由构造方法保证是正确的：每个最小项在自己那一行为$1$，在其他各行都为$0$，所以这些最小项的“或”恰好在选定的各行中为$1$。它还证明了一个了不起的事实：**每一张**真值表，无论多么复杂，都可以只用与、或、非搭出来。

::: example 多数函数 {#ex-majority}
三位评委各按一个按钮（$A$、$B$、$C$）。当至少有两位按下时，灯$Q$显示“通过”。求$Q$的一个积之和，并化简它。
::: solution
输出在$011$、$101$、$110$和$111$这几行（第3、5、6、7行）为$1$，所以

$$
Q = \overline{A} \cdot B \cdot C + A \cdot \overline{B} \cdot C + A \cdot B \cdot \overline{C} + A \cdot B \cdot C .
$$

为了化简，我们用幂等律把$A \cdot B \cdot C$再抄两份（$X = X + X + X$），分别与其他三项配对：

$$
\begin{aligned}
Q &= (\overline{A} B C + A B C) + (A \overline{B} C + A B C) + (A B \overline{C} + A B C)\\
  &= (\overline{A} + A) B C + A (\overline{B} + B) C + A B (\overline{C} + C)\\
  &= B \cdot C + A \cdot C + A \cdot B .
\end{aligned}
$$

“三个中至少有两个”就是“某一对同时为开”：$Q = A \cdot B + A \cdot C + B \cdot C$。重复使用某一项的技巧，单靠代数不容易看出来；下面的卡诺图会让它一目了然。
:::
:::

## 卡诺图

代数可以化简任何表达式，但下一步选哪条定律需要经验，而且很容易漏掉某个可以化简的地方。**卡诺图**（Karnaugh map，简称 K-map）把真值表重新排成一个方格阵，使可以化简的地方变成看得见的矩形。

::: definition 卡诺图 {#def-kmap}
2、3或4个变量的函数的**卡诺图**，就是把它的真值表画成一个方格阵，表中的每一行对应一个方格。变量分成两部分，分别放在行和列上，行和列都按**格雷码**的顺序标注——$00$、$01$、$11$、$10$——使相邻的方格恰好只有一个变量不同。左边缘和右边缘算作相邻，上边缘和下边缘也一样：这张图是首尾相接的。
:::

格雷码的顺序正是关键所在。在普通的计数顺序中，$01$后面是$10$，一次改变了两个比特；在格雷码中，$01$后面是$11$。由于相邻的方格只有一个变量不同，两个相邻的$1$就像$X \cdot B + X \cdot \overline{B}$，可以化简成$X$：发生变化的那个变量消失了。

::: algorithm 用卡诺图化简 {#alg-kmap}
```text
1. 用格雷码标注画出卡诺图，把真值表中的 1 抄进去
2. 用矩形（“圈”）盖住每一个 1，要求：
       每个圈里只有 1
       每个圈有 1、2、4、8 或 16 个方格（2 的幂）
       每个圈尽可能大（圈可以重叠，也可以绕过边缘）
       圈的个数尽可能少
3. 对每个圈，把在整个圈中取值不变的变量“与”在一起
       （总是 1 就写原样，总是 0 就加横线）；
       在圈内发生变化的变量消去
4. 把各个圈对应的项“或”在一起
```
:::

含有$2^k$个方格的圈消去$k$个变量。在3变量的图中，两个方格的圈给出一个含2个变量的项，四个方格的圈给出单独一个变量。

::: example 多数函数的卡诺图 {#ex-kmap-majority}
用卡诺图化简 [[#ex-majority]] 中的多数函数$Q = \sum m(3, 5, 6, 7)$。
::: solution
把$A$放在行上，$BC$放在列上，按格雷码的顺序排列：

| | $BC = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A = 0$ | 0 | 0 | **1** | 0 |
| $A = 1$ | 0 | **1** | **1** | **1** |

有三个两格的圈，都包含方格$A = 1, BC = 11$：

- $BC = 11$这一列中竖着的一对：始终有$B = 1$和$C = 1$，$A$变化，所以这一项是$B \cdot C$；
- $A = 1$、$BC = 01$和$11$这一对：$A = 1$，$C = 1$，$B$变化，得到$A \cdot C$；
- $A = 1$、$BC = 11$和$10$这一对：$A = 1$，$B = 1$，$C$变化，得到$A \cdot B$。

所以$Q = A \cdot B + A \cdot C + B \cdot C$，与用代数求出的一样——但现在我们能*看见*，方格$ABC = 111$必须由三个圈共用，这正是前面那个重复使用的技巧。这里画不出四个方格的圈，所以作为积之和，它已经是最简的了。
:::
:::

::: example 首尾相接的四变量卡诺图 {#ex-kmap-4}
化简$F(A, B, C, D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$。
::: solution
行是$AB$，列是$CD$，都按格雷码的顺序。一个方格的最小项编号就是4位二进制数$ABCD$；例如方格$AB = 01$、$CD = 11$是$0111_2 = 7$。

| | $CD = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $AB = 00$ | **1** | 0 | 0 | **1** |
| $AB = 01$ | 0 | **1** | **1** | 0 |
| $AB = 11$ | 0 | **1** | **1** | 0 |
| $AB = 10$ | **1** | 0 | 0 | **1** |

- 中间的四个方格组成一个$2 \times 2$的正方形。在其中始终有$B = 1$和$D = 1$，而$A$和$C$都变化：这一项是$B \cdot D$。
- 四个**角**也组成一个圈，因为这张图在两个方向上都首尾相接：最左列与最右列相邻（$CD = 00$和$10$只有$C$不同），最上行与最下行也相邻。在四个角中，$B = 0$且$D = 0$：这一项是$\overline{B} \cdot \overline{D}$。

所以$F = B \cdot D + \overline{B} \cdot \overline{D}$。八个各含四个变量的最小项，变成了两个各含两个变量的项。（其实$F$恰好在$B = D$时为$1$，所以它就是$\overline{B \oplus D}$。）
:::
:::

::: warning 圈必须是含1、2、4、8或16个方格的矩形
三个方格的圈、L形的圈或者对角的一对，都绝不允许：只有大小是2的幂的矩形才对应一个项。而且标注必须按格雷码的顺序（$00$、$01$、$11$、$10$），不能按计数顺序（$00$、$01$、$10$、$11$）——用计数顺序时，相邻的方格可能有两个变量不同，画出的圈就会给出错误答案。最后，不要忘了首尾相接：四个角是相邻的，相对的边缘也是相邻的，漏掉它们，就会留下本来可以更简单的项。
:::

::: quiz
在一张4变量卡诺图中，一个四个方格的圈占满了$CD = 01$这一整列。它对应的项是什么？
- [ ] $C \cdot D$
- [x] $\overline{C} \cdot D$
- [ ] $\overline{A} \cdot \overline{B}$
- [ ] $D$
::: solution
沿着这一列往下，$A$和$B$取遍了全部四种组合，所以两个都消去。始终有$C = 0$和$D = 1$，所以这一项是$\overline{C} \cdot D$。在4变量的图中，四个方格的圈总是剩下$4 - 2 = 2$个变量。
:::
:::

::: widget truthtable
formula: (A & B) | (A & C) | (B & C)
compare: (~A & B & C) | (A & ~B & C) | (A & B & ~C) | (A & B & C)
caption: 化简后的多数函数与它完整的四个最小项之和的对比。两列在全部八行中都一致，所以卡诺图没有改变电路的表现。试着从第一个式子中删去三对中的一对，比如 `(B & C)`，找出变短后的式子在哪一行出错。
:::

::: history
乔治·布尔（George Boole）的《思维规律的研究》（1854年）把逻辑推理当作对取值为$0$和$1$的符号所做的代数。德摩根定律得名于布尔的朋友和通信者奥古斯塔斯·德摩根（Augustus De Morgan），他在1847年的《形式逻辑》中陈述了这两条定律。此后八十年间，布尔代数一直是哲学和数学的一个分支。后来在1938年，克劳德·香农（Claude Shannon）根据他在麻省理工学院的硕士论文发表了《继电器与开关电路的符号分析》，证明由开关组成的电路恰好遵守布尔的定律，因此可以在纸上设计和化简电路。随后，爱德华·维奇（Edward Veitch，1952年）和贝尔实验室的莫里斯·卡诺（Maurice Karnaugh，1953年）把这种代数变成了本章所用的图。
:::

## 接下来学什么

布尔代数是接下来三章的语言。在 [[computer-architecture/logic-circuits]] 中，每个表达式都变成一张由逻辑门组成的图，我们还会证明只用与非门就能搭出任何电路。在 [[computer-architecture/adders-and-flip-flops]] 中，恒等式$A \oplus B = A \cdot \overline{B} + \overline{A} \cdot B$和 [[#ex-majority]] 的多数函数会再次出现，分别作为全加器的和与进位。同样的定律用 `and`、`or` 和 `not` 写出来，就能化简程序中的条件；而对逻辑的一般研究，见[数学图谱：命题逻辑](/a/maths/lesson.php?c=proofs&l=propositional-logic)。

::: summary
- 布尔变量取值$0$和$1$；先算“非”（$\overline{A}$），再算“与”（$A \cdot B$），最后算“或”（$A + B$）；“异或”（$A \oplus B$）在恰好一个输入是$1$时为$1$。
- 两个表达式在真值表的全部$2^n$行中都一致时，它们等价；只要有一行不一致，就是一个反例。
- [[#thm-laws]] 中的各条定律——同一律、零一律、幂等律、互补律、双重否定律、交换律、结合律、分配律和吸收律——成对偶对出现；其中$A + A = A$和$A + B \cdot C = (A + B)(A + C)$这两条与普通算术不同。
- 德摩根定律：$\overline{A \cdot B} = \overline{A} + \overline{B}$，$\overline{A + B} = \overline{A} \cdot \overline{B}$——断开横线，改变符号。
- 任何真值表都可以写成积之和：输出为$1$的每一行对应一个最小项。
- 卡诺图用格雷码标注行和列；用最少、最大的含$1, 2, 4, 8$个方格的矩形（可以绕过边缘）盖住所有的$1$，就得到最简的积之和。
:::

## 习题

::: exercise 数一数有多少行 {level=1 check="5"}
写出$Q = \overline{A} + B \cdot C$的真值表。其中有多少行$Q = 1$？（输入这个数。）
::: solution
| $A$ | $B$ | $C$ | $\overline{A}$ | $B \cdot C$ | $Q$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 | 1 |

有$5$行$Q = 1$：$A = 0$的全部四行，以及$111$这一行。记住先算“与”，后算“或”，所以这个表达式的意思是$\overline{A} + (B \cdot C)$。
:::
:::

::: exercise 更大的表 {level=1 check="32"}
一个电路有五个输入。它的真值表有多少行？（输入这个数。）
::: solution
每个输入可以独立地取$0$或$1$，所以有$2^5 = 32$行。每多一个输入，表的长度就加倍，所以超过四五个输入时，手工写真值表就不现实了，这也正是要用代数和计算机的原因。
:::
:::

::: exercise 运用德摩根定律 {level=1}
用德摩根定律去掉长横线：(a) $\overline{A \cdot \overline{B} \cdot C}$；(b) $\overline{\overline{A} + B}$。
::: solution
(a) 断开横线，改变符号：$\overline{A} + \overline{\overline{B}} + \overline{C} = \overline{A} + B + \overline{C}$（对$B$用双重否定律）。

(b) $\overline{\overline{A}} \cdot \overline{B} = A \cdot \overline{B}$。

用一行来检查 (b)：$A = 1$、$B = 0$时，$\overline{\overline{1} + 0} = \overline{0 + 0} = 1$，而$1 \cdot \overline{0} = 1$。两者一致，而且在每一行都必定一致。
:::
:::

::: exercise 用定律化简 {level=2}
化简下列各式，并写出每一步所用定律的名称：(a) $A \cdot (\overline{A} + B)$；(b) $(A + B) \cdot (A + \overline{B})$。
::: solution
(a)
$$
\begin{aligned}
A \cdot (\overline{A} + B) &= A \cdot \overline{A} + A \cdot B && \text{分配律}\\
&= 0 + A \cdot B && \text{互补律}\\
&= A \cdot B && \text{同一律。}
\end{aligned}
$$

(b)
$$
\begin{aligned}
(A + B) \cdot (A + \overline{B}) &= A + B \cdot \overline{B} && \text{分配律，“或”形式（从右往左读）}\\
&= A + 0 && \text{互补律}\\
&= A && \text{同一律。}
\end{aligned}
$$

(b) 是$A \cdot B + A \cdot \overline{B} = A$的对偶：在一个正确的化简中把$\cdot$与$+$互换，就得到另一个正确的化简。
:::
:::

::: exercise 三变量卡诺图 {level=2}
用卡诺图化简$F(A, B, C) = \sum m(0, 1, 2, 5)$，并列出它为$1$的各行来检查你的答案。
::: solution
| | $BC = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A = 0$ | **1** | **1** | 0 | **1** |
| $A = 1$ | 0 | **1** | 0 | 0 |

- 方格$m_0$（$000$）和$m_2$（$010$）**首尾相接**，所以相邻（$00$列和$10$列）。在这两格中$A = 0$且$C = 0$：这一项是$\overline{A} \cdot \overline{C}$。
- 方格$m_1$（$001$）和$m_5$（$101$）在$01$列中组成竖着的一对：$B = 0$，$C = 1$，得到$\overline{B} \cdot C$。

这两个圈盖住了全部四个$1$，所以$F = \overline{A} \cdot \overline{C} + \overline{B} \cdot C$。检查：$\overline{A} \cdot \overline{C}$在$ABC = 000, 010$时为$1$，$\overline{B} \cdot C$在$001, 101$时为$1$：即第$0, 2, 1, 5$行，符合要求。（$m_0$、$m_1$这一对也是合法的圈，但并不需要：它的两个方格都已经被盖住了。）
:::
:::

::: exercise 找出错误 {level=2}
在一个决定要不要去散步的程序中，一名学生把条件“并非（下雨或天冷）”化简成了 `not raining or not cold`。找出一种使程序给出错误答案的情况，并改正它。
::: solution
这名学生用德摩根定律时没有改变符号。由 [[#eq-de-morgan]]，$\overline{R + C} = \overline{R} \cdot \overline{C}$，所以正确的条件是 `not raining and not cold`。只要两个条件中恰好有一个成立，两种写法就不同：例如下雨但暖和（$R = 1$，$C = 0$）。本来想要的条件“并非（下雨或天冷）”为假——因为正在下雨——但学生的 `not raining or not cold` 是 `False or True`，结果为真，所以程序会让你冒雨出门。
:::
:::

::: exercise 一致律（冗余律） {level=3}
用布尔代数的定律证明$A \cdot B + \overline{A} \cdot C + B \cdot C = A \cdot B + \overline{A} \cdot C$。（提示：把最后一项乘以$A + \overline{A}$。）
::: solution
$$
\begin{aligned}
A B + \overline{A} C + B C &= A B + \overline{A} C + (A + \overline{A}) B C && \text{互补律、同一律}\\
&= A B + \overline{A} C + A B C + \overline{A} B C && \text{分配律}\\
&= (A B + A B C) + (\overline{A} C + \overline{A} C B) && \text{交换律、结合律}\\
&= A B + \overline{A} C && \text{吸收律，用两次。}
\end{aligned}
$$

$B \cdot C$这一项是多余的：如果$B$和$C$都是$1$，那么不管$A$取什么值，$A \cdot B$和$\overline{A} \cdot C$中总有一个已经是$1$。在卡诺图中，多余的项就是所有方格都被其他圈盖住的圈。用 [[#ex-python-check]] 的程序作暴力检查，可以证实两边都在第$1, 3, 6, 7$行为$1$，在其他各行都不是。
:::
:::

::: exercise 含八个方格的圈 {level=3}
用卡诺图化简$F(A, B, C, D) = \sum m(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 14)$。你的答案需要多少个门？（每个“非”也算一个门。）
::: solution
| | $CD = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $AB = 00$ | **1** | **1** | **1** | **1** |
| $AB = 01$ | **1** | 0 | 0 | **1** |
| $AB = 11$ | **1** | 0 | 0 | **1** |
| $AB = 10$ | **1** | **1** | **1** | **1** |

- 最上行和最下行（$AB = 00$和$10$）首尾相接，所以相邻，而且都是满的：组成一个八格的圈，其中始终$B = 0$。对应的项：$\overline{B}$。
- 最左列和最右列（$CD = 00$和$10$）首尾相接，所以相邻，而且都是满的：组成一个八格的圈，其中$D = 0$。对应的项：$\overline{D}$。

所以$F = \overline{B} + \overline{D}$，需要三个门（两个非门和一个或门）。由德摩根定律，它也等于$\overline{B \cdot D}$——单独一个与非门。十二个四变量的最小项变成了一个门：只有当$B = D = 1$时$F$才是$0$，也就是图中间没有被圈住的那四个方格。
:::
:::

::: exercise 它是重言式吗？ {level=3}
化简$Q = \overline{A + \overline{B}} + \overline{\overline{A} \cdot B}$，说说你注意到了什么。然后用 `itertools.product` 写一行 Python 检查代码，证实你的答案。
::: solution
由德摩根定律，$\overline{A + \overline{B}} = \overline{A} \cdot B$，$\overline{\overline{A} \cdot B} = A + \overline{B}$。所以

$$
Q = \overline{A} \cdot B + A + \overline{B} = (A + \overline{A} \cdot B) + \overline{B} = A + B + \overline{B} = A + 1 = 1,
$$

其中用到了$A + \overline{A} \cdot B = A + B$（来自 [[#ex-simplify-or]]）、互补律和零一律。不管输入是什么，$Q$都是$1$：它是一个**重言式**（永真式），它的电路可以换成一根直接接到“开”的导线。只要注意到这两项互为“非”：$\overline{A} \cdot B$和$\overline{\overline{A} \cdot B}$，所以$Q = X + \overline{X}$，这就不奇怪了。

```python
from itertools import product
print(all((not (a or not b)) or (not ((not a) and b)) for a, b in product([False, True], repeat=2)))
```

输出：

```text
True
```
:::
:::
