你正在写一篇作文。你输入一句话，删掉一个词，粘贴一段文字，又把标题设成粗体。然后你改变了主意，按了四次**撤销**。编辑器先取消粗体，再取消粘贴，再取消删除，最后取消那句话：它总是取消*最近的*、还没有被撤销的改动。浏览器的**后退**按钮也是这样工作的——它回到你最近访问过的那个网页；食堂里的一摞盘子也是这样：你拿走的，总是最后放上去的那一个。

这三样东西都保存着一组元素，其中你能接触到的只有最新的那一个。这样的一组元素就是**栈**，它是计算中最有用的结构之一：它检查程序中的括号是否匹配，在计算器和编译器里计算算术表达式，还记录着程序进行的每一次函数调用。在本章中，我们把栈定义为抽象数据类型，用两种方式实现它——用 Python 列表和用大小固定的数组——并用它解决三个经典问题。

## 栈这种抽象数据类型

::: definition 栈 {#def-stack}
**栈**是一组元素，元素的添加和删除都在同一端进行，这一端叫做**栈顶**。它的操作有：

- `push(x)`：入栈（也叫压栈），把 `x` 放到栈顶；
- `pop()`：出栈，删除栈顶元素并返回它；
- `peek()`（也叫 `top()`）：返回栈顶元素，但不删除它；
- `is_empty()`：返回栈里是否没有元素；
- `size()`：返回元素的个数。

`pop` 删除的元素，总是仍在栈中的元素里最近入栈的那一个，所以栈是**后进先出**（**LIFO**，last in, first out）的。
:::

注意这个定义没有提到什么。没有办法查看从上往下数的第三个元素，没有办法在中间插入，也没有办法查找。这是有意的。栈承诺的比列表少，所以可以非常高效地实现，而使用栈的程序也更容易推理：你知道，除了栈顶以外，什么都不可能改变。

有两种情况会出错。对空栈执行出栈或查看栈顶是没有意义的，这叫做**栈下溢**。如果栈存放在大小固定的一块内存里，那么就不可能向已满的栈中再压入元素，这叫做**栈上溢**（也常说“栈溢出”）。仔细的实现会检查这两种情况，而仔细的程序在不知道栈是否非空时，绝不会执行出栈。

::: example 跟踪一系列操作 {#ex-stack-ops}
从空栈开始，依次执行 `push(3)`、`push(8)`、`push(1)`、`pop()`、`push(6)`、`peek()`、`pop()`、`pop()`。每次 `pop` 和 `peek` 返回什么？最后还剩下什么？
::: solution
我们从栈底到栈顶写出栈的内容，栈顶在右边。

| 操作 | 操作之后的栈 | 返回 |
|---|---|---|
| `push(3)` | 3 | |
| `push(8)` | 3 8 | |
| `push(1)` | 3 8 1 | |
| `pop()` | 3 8 | 1 |
| `push(6)` | 3 8 6 | |
| `peek()` | 3 8 6 | 6 |
| `pop()` | 3 8 | 6 |
| `pop()` | 3 | 8 |

各次出栈返回 $1, 6, 8$，栈中还剩 $3$。$1$ 比更早入栈的 $8$ 先出来：后进先出。
:::
:::

在下图中单步执行同样的操作，然后用按钮压入和弹出你自己的元素。试着一直出栈，直到栈为空，再多弹出一次；然后一直压栈，直到栈满。

::: widget stackqueue
kind: stack
capacity: 5
ops: push 3; push 8; push 1; pop; push 6; peek; pop; pop
caption: 上面例子中的操作，一次执行一个。只有栈顶元素可以接触到；出栈总是返回仍在栈中的最新元素。这个栈最多容纳5个元素，所以第六次压栈会造成上溢，而对空栈执行出栈会造成下溢。
:::

## 用 Python 列表实现栈

Python 列表已经具备了栈所需的一切，只要我们选对哪一端作为栈顶。在列表**末尾**追加和弹出都是 $O(1)$（`append` 是摊还意义上的），而在最前面插入和弹出是 $O(n)$，因为其他每个元素都要移动（[[data-structures/arrays-and-lists]]）。所以栈顶就是列表的末尾。

把列表包装在我们自己的类里，可以让接口更明确：使用这个类的人能够入栈、出栈和查看栈顶，除此之外什么也不能做。

```python
class Stack:
    """存放任意值的栈；栈顶是列表的末尾。"""
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if self.is_empty():
            raise IndexError("不能从空栈中出栈")
        return self.items.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("不能查看空栈的栈顶")
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)

s = Stack()
for word in ["红", "绿", "蓝"]:
    s.push(word)
print(s.peek(), s.size())
print(s.pop(), s.pop())
s.push("粉")
print(s.items)
print(s.pop(), s.pop(), s.is_empty())
s.pop()
```

输出：

```text
蓝 3
蓝 绿
['红', '粉']
粉 红 True
Traceback (most recent call last):
  ...
IndexError: 不能从空栈中出栈
```

每个操作做的工作量都是固定的，所以五个操作都是 $O(1)$——`push` 是摊还意义上的。最后一行清楚地报告了下溢，错误信息说明了出了什么问题，而不是从程序深处冒出一个让人摸不着头脑的错误（[[programming-techniques/error-handling]]）。

::: warning 栈顶应当在末尾
人们很容易把 `items[0]` 当作栈顶，因为输出列表时，我们“看到”栈是从那里开始的。但这样 `push` 就成了 `items.insert(0, x)`，`pop` 就成了 `items.pop(0)`，两者都要移动列表中的每个元素：每次 $O(n)$，所以 $n$ 次操作的代价是 $O(n^2)$。得到的答案是一样的，所以这个错误在小例子的测试中不会被发现；只有当栈很大时才会显露出来。要让栈顶保持在末尾，那里才是列表快的地方。
:::

## 用大小固定的数组实现栈

许多语言——以及许多考题——都没有可以变长的列表：栈存放在大小固定的数组里，另外用一个整数**栈顶指针**记录栈顶元素的下标。指针为 $-1$ 时栈是空的，指针等于数组的最后一个下标时栈是满的。

::: algorithm 用栈顶指针入栈和出栈 {#alg-array-stack}
数组 `data` 有 `capacity` 个格子，下标从 $0$ 到 `capacity` $- 1$；`top` 的初值是 $-1$。
```text
PROCEDURE Push(item)
    IF top = capacity - 1 THEN
        OUTPUT "栈上溢"
    ELSE
        top ← top + 1
        data[top] ← item
    ENDIF
ENDPROCEDURE

FUNCTION Pop()
    IF top = -1 THEN
        OUTPUT "栈下溢"
        RETURN null
    ELSE
        item ← data[top]
        top ← top - 1
        RETURN item
    ENDIF
ENDFUNCTION
```
:::

每个 `ELSE` 里两行的先后顺序很重要。`Push` 在写入*之前*先把指针上移，因为 `top` 指向当前的栈顶元素，不能把它覆盖掉。`Pop` 则在指针下移*之前*先读出元素。

::: example 容量为3的数组栈 {#ex-array-stack}
用 Python 实现[[#alg-array-stack]]，把 $10, 20, 30, 40$ 压入容量为 $3$ 的栈，出栈一次，再压入 $50$。写出每个阶段之后的指针和数组。
::: solution
```python
class ArrayStack:
    """用大小固定的数组实现的栈，就像在没有动态列表的语言中那样。"""
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.top = -1                      # 栈顶元素的下标；-1 表示空

    def push(self, item):
        if self.top == len(self.data) - 1:
            print("上溢：不能压入", item)
            return False
        self.top += 1
        self.data[self.top] = item
        return True

    def pop(self):
        if self.top == -1:
            print("下溢：没有元素可以弹出")
            return None
        item = self.data[self.top]
        self.top -= 1
        return item

s = ArrayStack(3)
for x in [10, 20, 30, 40]:
    s.push(x)
print(s.pop(), s.top, s.data)
s.push(50)
print(s.top, s.data)
```

输出：

```text
上溢：不能压入 40
30 1 [10, 20, 30]
2 [10, 20, 50]
```

三次压栈之后，`top` 是 $2$，数组已满，所以 $40$ 被拒绝。出栈返回 $30$，并把 `top` 设为 $1$——但是看看数组：$30$ **还在那里**。出栈并不擦除任何东西，它只移动指针，格子 $2$ 从此被看作是空闲的。下一次压栈就直接用 $50$ 把它覆盖掉。栈顶指针以上的一切都是栈不予理会的垃圾。（这也是读取程序已经“释放”的内存时可能看到旧数据的原因。）
:::
:::

::: quiz
一个容量为 $5$ 的数组栈，`top = 2`。它有多少个元素，还能再压入多少个？
- [ ] $2$ 个元素；还能压入 $3$ 个
- [x] $3$ 个元素；还能压入 $2$ 个
- [ ] $3$ 个元素；还能压入 $3$ 个
- [ ] $2$ 个元素；还能压入 $2$ 个
::: solution
`top` 是栈顶元素的**下标**，而下标从 $0$ 开始，所以元素在格子 $0$、$1$ 和 $2$ 中：三个元素。最后一个格子的下标是 $4$，所以还能再压入两个（放到下标 $3$ 和 $4$）。元素的个数总是 `top + 1`。
:::
:::

## 检查括号

每种编程语言、每个计算器都必须检查括号是否匹配：`(a[1] + b) * {c}` 没有问题，但 `([)]` 不行，尽管它的每种左括号和右括号都各有一个。只数个数是不够的。关键在于，每个右括号都要与**最近的、还没有闭合的左括号**相匹配——而“最近的、还没有处理的”正是栈能提供给我们的。

::: algorithm 括号匹配 {#alg-brackets}
```text
FUNCTION Balanced(text)
    stack ← 空栈
    FOR EACH ch IN text
        IF ch 是左括号 THEN
            Push(ch)
        ELSE IF ch 是右括号 THEN
            IF stack 为空 THEN
                RETURN False            // 没有可以闭合的左括号
            ENDIF
            IF Pop() 与 ch 不匹配 THEN
                RETURN False            // 括号的种类不对
            ENDIF
        ENDIF                           // 其他字符一律忽略
    ENDFOR
    RETURN stack 为空                   // 剩下的左括号从未闭合
ENDFUNCTION
```
:::

::: theorem 括号算法是正确的 {#thm-brackets}
[[#alg-brackets]]返回 True，当且仅当文本中的每个右括号都与它前面最近的、未闭合的左括号匹配，并且每个左括号都已闭合。
:::

::: proof
关键在于一个**循环不变式**，也就是在循环的每一轮之前和之后都成立的命题：*栈从底到顶存放着到目前为止读到的、还没有闭合的左括号，并按它们出现的顺序排列。*开始时它成立（什么都没读，栈是空的）。读到左括号时，把它压到栈顶，它是最新的未闭合的左括号，正应该放在那里。读到右括号时：根据不变式，它前面最近的未闭合的左括号就是栈顶。如果栈是空的，就没有左括号可以匹配，文本不平衡；如果栈顶的种类不对，文本也不平衡；否则这一对匹配，把它弹出后，不变式仍然成立。其他字符不改变任何东西。所以算法只在真正有错误时才返回 False。如果它到达文本的末尾，那么每个右括号都已匹配，而根据不变式，栈中存放的恰好是从未闭合的左括号：当且仅当栈为空时，文本是平衡的。
:::

在 Python 中，用一个字典记录每个右括号对应哪个左括号：

```python
PAIRS = {")": "(", "]": "[", "}": "{"}

def balanced(text):
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)                 # 左括号在栈中等待
        elif ch in ")]}":
            if not stack:                    # 有右括号，却没有未闭合的左括号
                return False
            if stack.pop() != PAIRS[ch]:     # 左括号的种类不对
                return False
    return not stack                         # 剩下的都是从未闭合的

for t in ["(a[1] + b) * {c}", "([)]", "((x)", "x)(", ""]:
    print(repr(t), balanced(t))
```

输出：

```text
'(a[1] + b) * {c}' True
'([)]' False
'((x)' False
'x)(' False
'' True
```

三个不平衡的字符串，分别因为算法中三种不同的原因而失败：`([)]` 的括号种类不对（`)` 遇到了栈顶的 `[`），`((x)` 在栈里留下了一个左括号，而 `x)(` 在栈为空时遇到了右括号。每个字符最多入栈一次、出栈一次，所以对有 $n$ 个字符的文本，这个算法是 $O(n)$。

下图在一段*不*平衡的短文本上逐行运行同一个函数。观察栈的增长和缩短，并预测哪一项检查会发现错误。

::: widget tracer
code: PAIRS = {")": "(", "]": "[", "}": "{"} | | def balanced(text): |     stack = [] |     for ch in text: |         if ch in "([{": |             stack.append(ch) |         elif ch in ")]}": |             if not stack: |                 return False |             if stack.pop() != PAIRS[ch]: |                 return False |     return not stack | | print(balanced("[(x)]{"))
vars: ch; stack
caption: 上面的函数 `balanced`（去掉了注释），对 "[(x)]{" 调用。栈里存放着仍在等待闭合的左括号。每个右括号弹出一个左括号，并与 `PAIRS[ch]`，也就是与它对应的左括号作比较。在这里，最终是哪一行让函数返回 False？不用改动，只要想一想：如果是 "[(x])" 会怎样？
:::

## 计算后缀表达式

我们通常用**中缀**记法书写算式，每个运算符写在两个运算数之间：$(2 + 3) \times 4$。中缀记法需要括号和优先级规则（“先乘后加”）才不会有歧义。在**后缀**记法，也叫**逆波兰记法**（RPN）中，每个运算符写在它的两个运算数*之后*：$(2 + 3) \times 4$ 变成 `2 3 + 4 *`，而 $2 + 3 \times 4$ 变成 `2 3 4 * +`。后缀记法完全不需要括号和优先级规则，用一个栈从左到右走一遍就能算出结果。

::: algorithm 计算后缀表达式 {#alg-postfix}
```text
FUNCTION EvalPostfix(tokens)
    stack ← 空栈
    FOR EACH token IN tokens
        IF token 是数 THEN
            Push(token)
        ELSE                              // token 是运算符
            right ← Pop()                 // 栈顶是第二个运算数
            left ← Pop()
            Push(left token right)        // 例如 left - right
        ENDIF
    ENDFOR
    RETURN Pop()                          // 现在栈里只剩下答案
ENDFUNCTION
```
:::

::: example 计算 `7 2 3 + * 4 -` {#ex-postfix}
计算后缀表达式 `7 2 3 + * 4 -`，写出读入每个记号之后的栈，并把它写成中缀形式。
::: solution
```python
def eval_postfix(expression):
    stack = []
    for token in expression.split():
        if token in "+-*/":
            right = stack.pop()              # 栈顶是右边的运算数
            left = stack.pop()
            if token == "+":
                stack.append(left + right)
            elif token == "-":
                stack.append(left - right)
            elif token == "*":
                stack.append(left * right)
            else:
                stack.append(left / right)
        else:
            stack.append(int(token))
        print(f"{token:>3}  {stack}")
    return stack.pop()

print(eval_postfix("7 2 3 + * 4 -"))
```

输出：

```text
  7  [7]
  2  [7, 2]
  3  [7, 2, 3]
  +  [7, 5]
  *  [35]
  4  [35, 4]
  -  [31]
31
```

`+` 把最近的两个数合并，$2 + 3 = 5$；`*` 再把 $7$ 与这个结果合并；`-` 减去 $4$。这个表达式的中缀形式是 $7 \times (2 + 3) - 4 = 31$。注意，中缀形式需要的括号消失了：记号的顺序已经说明了一切。
:::
:::

::: warning 运算数的顺序
对 `+` 和 `*` 来说，先弹出哪个数没有关系，但对 `-` 和 `/` 就有关系了。第一次出栈返回的是**右边的**运算数，因为它是最后压入的。`8 2 -` 表示 $8 - 2 = 6$；如果按弹出的顺序相减，就会得到 $2 - 8 = -6$。测试任何后缀计算程序时，像 `8 2 -` 这样顺序弄错就会得到不同答案的表达式，是很好的测试。
:::

下面把 `7 2 3 + * 4 -` 的计算过程写成栈的操作。每个运算符弹出两个数，压入一个数。

::: widget stackqueue
kind: stack
capacity: 4
ops: push 7; push 2; push 3; pop; pop; push 5; pop; pop; push 35; push 4; pop; pop; push 31
caption: 用栈计算后缀表达式7 2 3 + * 4 −。数被压入栈中；每个运算符先弹出右边的运算数，再弹出左边的运算数，然后压入结果。任何时候栈里最多只有三个数。计算1 2 3 4 + + +需要多深的栈？
:::

编译器借助第二个栈，把程序里的中缀表达式转换成后缀形式（或者非常类似的形式）；在读入运算数的过程中，这个栈用来存放运算符——这就是迪杰斯特拉（Edsger Dijkstra）1961年的**调度场算法**。运行 Python 程序的虚拟机本身就是一台栈机器：`python3 -m dis` 显示，`x = (a + b) * c` 这一行会变成这样一些指令：把 `a` 和 `b` 装入栈中，把它们相加，装入 `c`，相乘，再存储结果。

::: quiz
后缀表达式 `6 2 3 + * 4 -` 的值是多少？
- [ ] $11$
- [x] $26$
- [ ] $16$
- [ ] $-26$
::: solution
压入 $6, 2, 3$；`+` 得到 $2 + 3 = 5$；`*` 得到 $6 \times 5 = 30$；压入 $4$；`-` 得到 $30 - 4 = 26$。写成中缀形式是 $6 \times (2 + 3) - 4$。答案 $-26$ 是按错误的顺序相减，即 $4 - 30$ 得来的。
:::
:::

## 撤销与重做

本章开头的文本编辑器需要两个栈。每次改动之前，它把当前状态压入**撤销栈**。撤销时，弹出最近的状态并恢复它——但要先把即将放弃的状态压入**重做栈**，这样撤销本身也可以被撤销。任何新的改动都会清空重做栈，因为其中的状态属于一个再也不会发生的未来。

::: example 用两个栈实现撤销与重做 {#ex-undo}
为一个非常小的编辑器实现撤销和重做，它的全部状态就是一个字符串；并运行一小段操作。
::: solution
```python
text = ""
undo_stack = []
redo_stack = []

def type_text(new):
    global text
    undo_stack.append(text)          # 记住改动之前的状态
    redo_stack.clear()               # 新的动作使旧的重做失去意义
    text = text + new

def undo():
    global text
    if undo_stack:
        redo_stack.append(text)
        text = undo_stack.pop()

def redo():
    global text
    if redo_stack:
        undo_stack.append(text)
        text = redo_stack.pop()

type_text("亲爱的")
type_text("小山")
type_text("，你好")
undo(); print(repr(text))
undo(); print(repr(text))
redo(); print(repr(text))
type_text("！")
redo(); print(repr(text))
```

输出：

```text
'亲爱的小山'
'亲爱的'
'亲爱的小山'
'亲爱的小山！'
```

两次撤销先后取消了 `，你好` 和 `小山`；重做恢复了 `小山`。输入 `！` 清空了重做栈，所以最后的 `redo` 什么也不做：`，你好` 永远消失了——真正的编辑器正是这样做的。（`global` 那几行让函数可以改变模块级的变量 `text`；用类来设计会更整洁，参见[[python-2/scope]]。）对大的文档来说，每次改动都存下整个文本的副本很浪费；真正的编辑器压入的是关于每次*改动*的一条小记录，比如“在位置120插入了3个字符”，撤销时做相反的操作。
:::
:::

## 调用栈

你的计算机里最重要的栈，是你从来不会亲手创建的那一个。调用函数时，计算机必须记住函数结束后要回到哪里，还要记住局部变量的值。它把这些信息保存在一条叫做**栈帧**的记录里，而各个栈帧就住在**调用栈**上：调用函数时压入一个栈帧，返回时弹出它。

栈正好适合这项工作，因为函数调用本身就是后进先出的：如果 `main` 调用 `report`，`report` 又调用 `average`，那么 `average` 必须先返回，`report` 才能返回，而 `report` 又必须先于 `main` 返回。递归也是这样工作的（[[programming-techniques/recursion]]）：每次递归调用都压入一个新的栈帧，其中有自己的一份参数，所以同一个函数的许多次未完成的调用不会互相干扰。

调用栈的大小是有限的。Python 默认把上限设为 $1000$ 个栈帧，以防失控的递归用光所有内存；超过上限时，就会引发错误：

```python
def countdown(n):
    if n == 0:
        return 0
    return 1 + countdown(n - 1)

print(countdown(500))
try:
    countdown(100000)
except RecursionError as e:
    print("RecursionError:", e)
```

输出：

```text
500
RecursionError: maximum recursion depth exceeded
```

（较早的 Python 版本会在这条信息后面多加几个词。）这是真正的**栈溢出**（stack overflow）——一个著名的编程网站就是用这种错误命名的。当递归算法需要的深度超过上限时，通常的解决办法是用循环和我们自己的一个显式的栈来改写它，这个栈放在普通内存中，需要多大就可以长到多大；[[algorithms-2/tree-traversal]]和[[algorithms-2/graph-search]]正是这样做的。

::: history
图灵（Alan Turing）1945年为 ACE 计算机所做的设计中，已经描述了一种以后进先出的方式存储嵌套子程序调用的返回地址的办法，用到的指令被他称为 BURY（埋入）和 UNBURY（挖出）。栈作为一条普遍原理，是由慕尼黑的鲍尔（Friedrich L. Bauer）和萨梅尔森（Klaus Samelson）发展起来的，他们在1957年为“Kellerprinzip”（地窖原理）申请了专利，用栈来翻译和计算算术公式；他们的思想影响了 ALGOL 60 及其编译器的设计。后缀记法源于波兰逻辑学家扬·武卡谢维奇（Jan Łukasiewicz），他在20世纪20年代把逻辑公式的运算符写在*前面*（波兰记法）；把运算符写在*后面*，就成了“逆波兰”。惠普公司1972年的 HP-35 是第一款袖珍科学计算器，它采用逆波兰输入方式，一代又一代工程师由此学会了用栈来思考。
:::

## 接下来学什么

下一章[[data-structures/queues]]保留了在端点添加和删除的思想，但把规则改成了*先进先出*。在[[data-structures/linked-lists]]中，你会看到用结点而不是数组构成的栈，它没有容量限制，也不需要复制。“算法（二）”经常用到栈：树的深度优先遍历和图的深度优先搜索都是使用栈的算法（[[algorithms-2/tree-traversal]]、[[algorithms-2/graph-search]]），表达式树则把中缀记法和后缀记法联系起来。到了大学，栈还会出现在语法分析中（[计算机科学图谱](/a/cs/)），以及**下推自动机**中，这种机器能识别带有嵌套括号的语言（[[theory-of-computation]]）。

::: summary
- **栈**是一组后进先出的元素，操作有 `push`、`pop`、`peek`、`is_empty` 和 `size`；只有栈顶元素可以接触到。
- 对空栈执行出栈是**下溢**；向已满的、大小固定的栈压入元素是**上溢**。出栈之前要先检查。
- 用 Python 列表实现时，栈顶是列表的**末尾**，每个操作都是 $O(1)$；如果用最前面作栈顶，每个操作都是 $O(n)$。
- 在大小固定的数组中，**栈顶指针**从 $-1$ 开始；入栈是先加一再写入，出栈是先读出再减一，弹出的元素并不会被擦除。
- 栈可以在 $O(n)$ 时间内检查**括号**：每个右括号必须与最近的未闭合的左括号匹配，而且最后栈必须为空。
- **后缀**表达式不需要括号，用一个栈就能计算；第一个弹出的数是**右边的**运算数。
- 用两个栈可以实现**撤销和重做**，而**调用栈**为每个未完成的函数调用保存一个栈帧。
:::

## 习题

::: exercise 手工执行操作 {level=1 check="5"}
从空栈开始，依次执行 `push(4)`、`push(7)`、`pop()`、`push(2)`、`push(9)`、`pop()`、`pop()`、`push(5)`。依次弹出了哪些值？最后栈顶是什么？（填写最后栈顶的值。）
::: solution
| 操作 | 栈（栈顶在右边） | 弹出 |
|---|---|---|
| `push(4)` | 4 | |
| `push(7)` | 4 7 | |
| `pop()` | 4 | 7 |
| `push(2)` | 4 2 | |
| `push(9)` | 4 2 9 | |
| `pop()` | 4 2 | 9 |
| `pop()` | 4 | 2 |
| `push(5)` | 4 5 | |

各次出栈返回 $7, 9, 2$，栈顶是 $5$，它下面是 $4$。
:::
:::

::: exercise 手工计算后缀表达式 {level=1 check="15"}
计算后缀表达式 `2 3 + 7 4 - *`，并把它写成中缀形式。（填写它的值。）
::: solution
压入 $2$、$3$；`+` 得到 $5$。压入 $7$、$4$；`-` 得到 $7 - 4 = 3$，所以栈里是 $5, 3$。`*` 得到 $15$。中缀形式：$(2 + 3) \times (7 - 4) = 15$。
:::
:::

::: exercise 哪些是平衡的？ {level=1}
用[[#alg-brackets]]判断下面哪些是平衡的；对每个不平衡的，说出是哪一项检查没有通过：(a) `{[()()]}` (b) `{[(])}` (c) `(()` (d) `())(`。
::: solution
(a) 平衡：每个右括号都在栈顶遇到了自己的搭档，最后栈为空。(b) 不平衡：在 `{[(` 之后，右括号 `]` 遇到了栈顶的 `(`——种类不对。(c) 不平衡：最后栈里剩下一个 `(`。(d) 不平衡：在 `()` 之后，第二个 `)` 遇到了空栈。
:::
:::

::: exercise 满栈 {level=2 check="2"}
一个数组栈的容量是 $4$，开始时是空的。它依次接收 `push(A)`、`push(B)`、`pop()`、`push(C)`、`push(D)`、`push(E)`、`push(F)`、`pop()`。哪一次压栈造成上溢？最后 `top` 是多少？数组里有什么？（填写 `top` 最后的值。）
::: solution
`push(A)`、`push(B)` 之后：`top` $= 1$，数组为 `A B _ _`。`pop()` 返回 `B`，`top` $= 0$（`B` 仍留在格子 $1$ 中）。`push(C)` 写入格子 $1$：`A C _ _`，`top` $= 1$。`push(D)`、`push(E)` 填入格子 $2$ 和 $3$：`A C D E`，`top` $= 3$，满了。`push(F)` 造成**上溢**，被拒绝。最后的 `pop()` 返回 `E`，并使 `top` $= 2$；数组里仍然是 `A C D E`，但格子 $3$ 现在是空闲的。最后的 `top`：$2$。
:::
:::

::: exercise 找出错误 {level=2}
这个函数本应检查字符串中的圆括号是否平衡。用 `"(())"`、`"())"` 和 `"(()"` 测试它，解释错误的答案，并改正它。

```python
def balanced_bug(text):
    stack = []
    for ch in text:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            if not stack:
                return False
            stack.pop()
    return True
```
::: solution
运行它：

```text
(()) True
()) False
(() True
```

`(()` 被报告为平衡，这是错的。函数从不检查最后**栈里还剩下什么**：一个从未闭合的左括号还留在那里。把最后一行改成 `return not stack`（或 `return len(stack) == 0`）。一个好的括号检查测试方案，应当对每种失败的方式都包含一个例子：不匹配的一对括号，没有左括号可以闭合的右括号，以及剩下的左括号。
:::
:::

::: exercise 用栈反转 {level=2}
编写函数 `reverse_words(sentence)`，用一个栈（只使用 `append` 和 `pop` 的列表）按相反的顺序返回句子中的单词，使得 `reverse_words("the cat sat down")` 返回 `"down sat cat the"`。为什么栈能把东西反转过来？
::: solution
```python
def reverse_words(sentence):
    stack = []
    for word in sentence.split():
        stack.append(word)
    out = []
    while stack:
        out.append(stack.pop())
    return " ".join(out)

print(reverse_words("the cat sat down"))
```

输出：

```text
down sat cat the
```

第一个压入的单词在栈底，最后才出来；最后压入的单词在栈顶，最先出来。把所有东西都压入再全部弹出，总会把顺序反转过来——这就是后进先出的含义。
:::
:::

::: exercise 中缀转后缀 {level=2}
把下面每个中缀表达式写成后缀记法，并用栈计算它：(a) $(8 - 2) - 3$ (b) $8 - (2 - 3)$ (c) $4 + 5 \times 2$。
::: solution
(a) `8 2 - 3 -`：压入 $8$、$2$；`-` 得到 $6$；压入 $3$；`-` 得到 $3$。
(b) `8 2 3 - -`：压入 $8$、$2$、$3$；`-` 得到 $2 - 3 = -1$；`-` 得到 $8 - (-1) = 9$。
(c) `4 5 2 * +`：压入 $4, 5, 2$；`*` 得到 $10$；`+` 得到 $14$。

(a) 和 (b) 中的数和运算符相同，顺序也相同，只是括号不同；在后缀记法中，它们的区别在于运算符的位置，后缀记法正是这样做到不用括号的。运行[[#ex-postfix]]中的计算程序（去掉其中的 `print` 行），得到 $3$、$9$ 和 $14$。
:::
:::

::: exercise 知道最小值的栈 {level=3}
设计一个类 `MinStack`，有 `push`、`pop` 和 `get_min` 三个操作，其中 `get_min` 返回当前栈中最小的元素，并且**三个**操作都是 $O(1)$。这样测试它：压入 $5, 3, 8, 1, 4$，然后调用 `get_min`，出栈两次，调用 `get_min`，再出栈一次，调用 `get_min`。
::: hint
在栈中查找最小值是 $O(n)$。换个办法：在第一个栈旁边再保留第二个栈，记录在每个高度上*到此为止*的最小值。
:::
::: solution
```python
class MinStack:
    def __init__(self):
        self.items = []
        self.mins = []                 # mins[i] = items[0..i] 中最小的

    def push(self, x):
        self.items.append(x)
        if self.mins:
            self.mins.append(min(x, self.mins[-1]))
        else:
            self.mins.append(x)

    def pop(self):
        self.mins.pop()
        return self.items.pop()

    def get_min(self):
        return self.mins[-1]

s = MinStack()
for x in [5, 3, 8, 1, 4]:
    s.push(x)
print(s.get_min())
s.pop(); s.pop()
print(s.get_min())
s.pop()
print(s.get_min())
```

输出：

```text
1
3
3
```

五次压栈之后，`mins` 是 `[5, 3, 3, 1, 1]`。弹出 $4$ 和 $1$ 之后剩下 `[5, 3, 3]`，所以最小值是 $3$；弹出 $8$ 之后剩下 `[5, 3]`，仍然是 $3$。不变式“`mins[i]` 是 `items[0]` 到 `items[i]` 中最小的”在每次压栈之后成立（新的最小值是新元素与旧最小值中较小的一个），在每次出栈之后也成立（下面的各项没有改变）。每个操作做的工作量都是固定的：$O(1)$。代价是要用两倍的内存。
:::
:::

::: exercise 下一个更大的值 {level=3}
对列表中的每个元素，找出它**右边**第一个比它大的元素；如果没有，就是 $-1$。对 `[4, 2, 7, 3, 1, 5, 8, 6]`，答案是 `[7, 7, 8, 5, 5, 8, -1, -1]`。最容易想到的办法是从每个元素开始向右扫描，它在最坏情况下是 $O(n^2)$。写出一个 $O(n)$ 的方法，用一个栈存放仍在等待答案的下标，并解释为什么它是 $O(n)$。
::: hint
当一个新的值到来时，对每个比它小的、正在等待的元素来说，它就是答案——而这些元素都在栈的顶部。
:::
::: solution
```python
def next_greater(values):
    result = [-1] * len(values)
    stack = []                         # 仍在等待答案的下标
    for i in range(len(values)):
        while stack and values[stack[-1]] < values[i]:
            result[stack.pop()] = values[i]
        stack.append(i)
    return result

print(next_greater([4, 2, 7, 3, 1, 5, 8, 6]))
```

输出：

```text
[7, 7, 8, 5, 5, 8, -1, -1]
```

栈中等待的下标所对应的值，从栈底到栈顶总是**递减**的：一个元素只有在此后没有更大的值到来时才会继续等待，而后来的更小的值都在它上面。所以，当一个新的值到来时，比它小的等待元素恰好就是靠近栈顶的那些，`while` 循环把它们弹出，并记录它们的答案。例如，当 $7$ 到来时，栈里是 $4$ 和 $2$ 的下标；两个都被弹出，答案都是 $7$。

每个下标入栈一次，最多出栈一次，所以在整个运行过程中，`while` 循环的循环体总共最多执行 $n$ 次，尽管它在 `for` 循环的里面。总工作量是 $O(n)$。这种计数论证——把每次操作记在它压入或弹出的元素的账上——是摊还分析的一个简单例子（[[data-structures/arrays-and-lists#thm-amortised]]）。最后仍在栈中的下标，右边没有更大的值，所以保持 $-1$。
:::
:::
