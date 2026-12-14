下面这个函数完全能正常工作。它是做什么的？

```python
def f(l):
    t = 0
    c = 0
    for x in l:
        if x[1] >= 40:
            t = t + x[1]
            c = c + 1
    if c > 0:
        a = t / c
    else:
        a = 0
    r = []
    for x in l:
        if x[1] >= 40:
            if x[1] > a:
                r.append(x[0])
    return r

print(f([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)]))
```

输出：

```text
['Asha', 'Dara']
```

花些力气，你可以弄明白：它找出及格（40分或以上）、并且分数高于所有及格者平均分的学生。但你不得不一行一行地去*破译*它，猜测 `t`、`c`、`a` 和 `r` 代表什么，以及$40$为什么重要。现在想象一个2000行的程序全都这样写，还有一份错误报告说平均值不对。

程序被阅读的次数远远多于它被编写的次数：批改它的老师要读，给它增加功能的队友要读，考官要读，而最常读它的，是几周之后已经忘了它怎样工作的你自己。**代码质量**讲的就是让阅读变得容易。这一章讲做到这一点的各种习惯——有意义的命名、能说明问题的文档字符串和注释、统一的风格、没有重复——以及**重构**，也就是在不改变代码行为的前提下改进可用代码的结构，并用测试来保证这一点的技能。

## 能说明问题的名字 {#sec-names}

对几乎任何程序来说，代价最小的改进就是起更好的名字。名字是一份极小的文档，每次使用那个东西时都会出现。

::: definition 有意义的标识符 {#def-names}
**标识符**是程序员为变量、函数、参数、类或模块选定的名字。**有意义的标识符**用所解决问题中的语言，说出那个东西*是*什么或*做*什么，使读者不必去看别处就能理解这一行。Python 的风格指南 PEP 8 还约定了名字的写法：

- 变量、函数和参数用 `lower_case_with_underscores`（小写加下划线，即**蛇形命名法**）：`mean_mark`、`is_member`；
- 类用 `CapitalisedWords`（每个单词首字母大写）：`TicketMachine`；
- **常量**，也就是在整个程序中固定不变的值，用 `UPPER_CASE`（全部大写）：`PASS_MARK`、`MAX_ATTEMPTS`。
:::

选择名字的几条准则：

- **变量**用名词，说明它存放什么：`total_marks`、`passes`、`average`。列表的名字用复数（`names`），单独一项的名字用单数（`for name in names`）。
- **函数**用动词或问句，说明它做什么：`read_marks`、`mean_mark`、`is_leap_year`。返回 `True`/`False` 的函数，用 `is_…`、`has_…` 或 `can_…` 开头读起来很顺。
- **名字的长度与作用域相称。** 只用两行的循环索引可以叫 `i`；在整个函数中使用的变量则需要完整的名字。在单个字母就是标准记号的地方，用单个字母没有问题——坐标用 `x` 和 `y`，公式中的个数用 `n`。
- **避免**使人误解的名字（`list_of_names` 里存放的却是字典）、只差一个字母的名字（在相邻几行中使用 `student` 和 `students` 没有问题；`stdnt` 和 `student` 就不行），以及内置函数的名字：名为 `list`、`sum`、`max` 或 `input` 的变量，会在它的整个作用域里把同名的内置函数遮住。

一个相关的习惯，是用有名字的常量代替**魔法数字**——代码中间没有说明的值。`if mark >= 40:` 让读者去猜$40$是什么；`if mark >= PASS_MARK:` 则直接说了出来，而且如果及格线变了，只需改一行，而不必改动每一处恰好出现$40$的地方（其中有些$40$还可能是别的意思）。

::: example 改名 {#ex-rename}
用有意义的名字和有名字的常量改写这一行：`p = h * 9.6 if h <= 37.5 else 37.5 * 9.6 + (h - 37.5) * 14.4`。
::: solution
这一行计算周薪：$37.5$小时以内，每小时$9.60$；超过的部分每小时$14.40$（一倍半工资）。

```python
HOURLY_RATE = 9.60
OVERTIME_RATE = HOURLY_RATE * 1.5
STANDARD_HOURS = 37.5

def weekly_pay(hours):
    """返回一周工作给定小时数的工资（单位：英镑）。"""
    if hours <= STANDARD_HOURS:
        return hours * HOURLY_RATE
    overtime = hours - STANDARD_HOURS
    return STANDARD_HOURS * HOURLY_RATE + overtime * OVERTIME_RATE

print(round(weekly_pay(30), 2), round(weekly_pay(40), 2))
```

输出：

```text
288.0 396.0
```

计算本身一点也没有变，但读者不再需要知道$14.4 = 1.5 \times 9.6$：代码自己说明了这一点。输出时四舍五入到2位小数，可以隐去金额中极小的浮点误差。
:::
:::

## 文档字符串和注释 {#sec-comments}

名字说明*是什么*；有时读者还需要知道*怎样使用*某个东西，或者*为什么*要这样做。

::: definition 文档字符串和注释 {#def-docstring}
**文档字符串**是作为模块、函数或类的第一条语句的字符串字面量。它描述接口——函数做什么，它的参数和返回值，它的前置条件以及它会引发的异常——供那些想*使用*这个函数而不必阅读函数体的人看。Python 会保存它，`help(name)` 会把它显示出来。

**注释**以 `#` 开头，Python 会忽略它。它是给阅读*函数体*的人看的：它解释代码为什么这样写，或者概括一个难懂的步骤。
:::

好的文档字符串，第一行用一个祈使句说明函数做什么（“返回……”、“输出……”），只有在有帮助时才增加后面的行。在本课程中你已经见过许多，例如[[programming-techniques/error-handling#ex-withdraw]]中的那一个。

注释往往是好心办坏事的地方。重复代码内容的注释只会增加阅读量，对谁都没有帮助——而当代码改了、注释却没改时，它就成了谎话：

```python
count = count + 1     # 给 count 加 1          （没用：代码已经说了）
count = count + 2     # 给 count 加 1          （更糟：现在是错的）
```

有用的注释解释的是代码*无法*说明的东西：作某个选择的理由（`# 先排序，这样最高分和最低分就在两端`）、来源（`# 公式取自俱乐部 2026 年的价目表`）、警告（`# 必须在关闭文件之前运行`）。如果你觉得需要用注释来解释一段代码做*什么*，那往往说明这段代码应当成为一个函数，由函数名来说明。

::: warning 被注释掉的代码
作为注释留下来的旧代码——`# total = total * 1.2  # 旧版本`——会使程序杂乱，也使读者困惑，因为他们分不清它是否重要。把它删掉。如果你以后可能还会用到它，那正是版本控制的用途（[[software-projects/version-control]]）：文件的每一个早先版本都保存在那里。
:::

## 统一的风格 {#sec-style}

**PEP 8** 是 Python 代码的风格指南，几乎所有 Python 项目都在使用。它的一些主要规则是：

- 每一层缩进用**4个空格**，绝不用制表符；
- 每行最多**79个字符**（许多团队允许稍多一些），长的表达式在括号内换行；
- 在 `=`、`==`、`+` 和其他二元运算符的两边，以及逗号后面，各放**一个空格**——`x = a + b`、`f(a, b)`——但紧贴括号内侧不放空格，关键字参数的 `=` 两边也不放空格：`sorted(xs, key=len)`；
- 顶层函数之间用**两个空行**隔开，函数内部用一个空行隔开各个逻辑步骤；
- `import` 语句放在文件的开头，每行一个模块。

既然 Python 对其中大多数规则并不在意，为什么还要讲究统一呢？因为读者靠的是识别模式。当每个文件看起来都一样时，目光就会直接落在不同的地方，而那通常才是重要的。为风格争论是在浪费团队的时间，所以团队会商定一份指南，并让工具来执行：**代码检查工具**（linter）报告风格问题和可疑的代码（没有用到的变量、在定义之前就使用的名字），**格式化工具**（formatter）自动把代码改写成标准的排版。Thonny 和 VS Code 之类的编辑器可以在你输入代码时运行这些工具。

::: quiz
哪一行符合 PEP 8？
- [ ] `def CalculateMean( Numbers ):`
- [ ] `total=total+price*QTY`
- [x] `def calculate_mean(numbers):`
- [ ] `MaxAttempts = 3  # 一个常量`
::: solution
函数名和参数用蛇形命名法，括号内侧没有空格，所以 `def calculate_mean(numbers):` 是对的。第二行的 `=`、`+` 和 `*` 两边需要空格（并且应当写 `qty`，除非它真的是常量）。常量应当写成 `MAX_ATTEMPTS`。
:::
:::

## 不要重复自己 {#sec-dry}

当同样的几行代码出现在两个地方时，以后每次修改都得改两遍——而迟早会有人只改了一份，忘了另一份。**“不要重复自己”**（don't repeat yourself，DRY）的原则是：程序中的每一项知识都应当恰好只存在于一个地方：一个公式在一个函数里，一个界限在一个常量里，一列选项在一个变量里。

::: example 消除重复 {#ex-dry}
消除这个程序中的重复，它输出三个长方形的面积和周长。

```python
w1, h1 = 3, 4
print("长方形", w1, "×", h1, "面积", w1 * h1, "周长", 2 * (w1 + h1))
w2, h2 = 5, 2
print("长方形", w2, "×", h2, "面积", w2 * h2, "周长", 2 * (w2 + h2))
w3, h3 = 6, 6
print("长方形", w3, "×", h3, "面积", w3 * h3, "周长", 2 * (w3 * h3))
```
::: solution
三行 `print` 除了数以外都相同——而且第三行有一个错误：`2 * (w3 * h3)` 在该相加的地方用了相乘，得到的周长是$72$，而不是$24$。复制粘贴造成的重复，正是这类错误产生的方式：各个副本渐渐变得不一致。用一个函数和一个列表，既消除了重复，也消除了不一致的可能：

```python
def describe_rectangle(width, height):
    """输出一个长方形的尺寸、面积和周长。"""
    area = width * height
    perimeter = 2 * (width + height)
    print("长方形", width, "×", height, "面积", area, "周长", perimeter)

for width, height in [(3, 4), (5, 2), (6, 6)]:
    describe_rectangle(width, height)
```

输出：

```text
长方形 3 × 4 面积 12 周长 14
长方形 5 × 2 面积 10 周长 14
长方形 6 × 6 面积 36 周长 24
```

现在，周长的公式只出现一次。要增加第四个长方形，只需在列表中再加一对数。
:::
:::

DRY 讲的是*知识*，而不是仅仅看起来相像的代码行。两个计算今天恰好用了相同的数，但以后可能各自改变（一家商店的折扣和税率都是$20\%$），它们就应当分开，各自有自己的命名常量。

## 重构 {#sec-refactoring}

::: definition 重构 {#def-refactoring}
**重构**就是改变程序的内部结构，使它更容易理解或修改，而**不改变它的行为**：对于每个输入，它产生的输出、副作用和错误都与以前相同。
:::

典型的重构是小而机械的：给变量或函数**改名**；**提取函数**（把一段代码移到一个名字起得好的新函数中，再调用它）；**用常量代替魔法数字**；**内联**（提取的反操作，用于函数或变量没有带来任何好处的情况）；**简化条件**；**删除死代码**，也就是永远不可能运行的代码。每一步都小得足以检查，而许多安全的小步累积起来就是很大的改进。

但你怎么*知道*行为没有改变？运行测试。这就是本章与[[programming-techniques/testing-and-validation]]之间最深的联系。

::: theorem 只在有测试时重构 {#thm-refactor}
如果一组在某个重构步骤之前通过的测试，在这一步之后仍然通过，并且这些测试覆盖了这一步可能影响的行为，那么这一步就是安全的。所以：重构之前，确保测试存在并且通过；只改一小处；运行测试；如果有任何一个不通过，就撤销这一步，而不是去调试它。
:::

::: proof
“它为什么有效”是方法问题，而不是证明问题。重构承诺行为不变，而测试就是我们对行为的度量：如果测试覆盖了某一步可能影响的东西，那么弄坏了东西的一步就会使某个测试不通过。让每一步都很小，意味着当某个测试不通过时，原因就是刚刚作的那一处修改，所以撤销它就能立刻回到能用的程序——这比调试一次同时改动了许多地方的大规模改写要快得多。这种保证的可靠程度取决于测试的好坏（[[programming-techniques/testing-and-validation#thm-testing-limits]]），所以重构和好的测试要放在一起学习。
:::

::: algorithm 安全地重构 {#alg-refactor}
```text
1. 确保对代码当前的行为有测试，并且全部通过。
   如果没有，就先写测试（它们记录代码现在做什么）。
2. REPEAT
       选择一处小的改进（改名、提取、代替魔法数字、简化）。
       只作这一处修改。
       运行全部测试。
       IF 有任何测试不通过 THEN 撤销这处修改 ENDIF
   UNTIL 代码足够清楚
3. 绝不要在同一步中把重构与增加功能或改正错误混在一起。
```
:::

第3步很重要：如果你同时改变结构和行为，而某个测试不通过，你就分不清是重新组织的结构错了，还是新的行为错了。

::: example 重构那个神秘的函数 {#ex-refactor}
一步一步地重构本章开头的 `f`，每一步之后都检查对测试数据的输出仍然是 `['Asha', 'Dara']`。
::: solution
**先有测试。** 我们记录当前在例子上的行为，以及在两种边缘情况下的行为：空列表（输出 `[]`），以及没有人及格的列表（也是 `[]`，因为 `a` 是$0$，而且没有人及格）。

**第1步：改名。** `l` → `results`，`x` → 通过解包得到的 `(name, mark)`，`t` → `total`，`c` → `count`，`a` → `average`，`r` → `names`。测试通过。

**第2步：代替魔法数字。** `40` → `PASS_MARK`。测试通过。

**第3步：提取函数。** 这个函数做了三件事——选出及格的，求它们的平均值，挑出高于平均值的——所以每件事都成为一个函数，对空列表的防护放在 `mean_mark` 里面。两个用于筛选的循环变成推导式（[[programming-techniques/higher-order-functions#sec-comprehensions]]）。测试通过。

```python
PASS_MARK = 40

def passed(results):
    """返回分数不低于 PASS_MARK 的 (姓名, 分数) 对。"""
    return [(name, mark) for name, mark in results if mark >= PASS_MARK]

def mean_mark(results):
    """返回 (姓名, 分数) 对列表的平均分；如果列表为空，返回 0。"""
    if not results:
        return 0
    return sum(mark for name, mark in results) / len(results)

def above_average_passes(results):
    """返回及格且分数高于及格者平均分的学生姓名。"""
    passes = passed(results)
    average = mean_mark(passes)
    return [name for name, mark in passes if mark > average]

print(above_average_passes([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)]))
print(above_average_passes([]), above_average_passes([("Ben", 38)]))
```

输出：

```text
['Asha', 'Dara']
[] []
```

及格的分数是$72, 55, 91, 47$，平均值是$66.25$；Asha 和 Dara 高于它。行为完全相同，但现在每个函数都可以单独阅读、测试和重复使用，而顶层函数读起来就像它自己的文档字符串。重构还有一个附带的好处：在原来的代码中出现了两次的检验 `x[1] >= 40`，现在只存在于一个地方。
:::
:::

单步运行原来的程序和重构后的程序，比较一下。

::: widget tracer
code: def f(l): |     t = 0 |     c = 0 |     for x in l: |         if x[1] >= 40: |             t = t + x[1] |             c = c + 1 |     if c > 0: |         a = t / c |     else: |         a = 0 |     r = [] |     for x in l: |         if x[1] >= 40: |             if x[1] > a: |                 r.append(x[0]) |     return r | | print(f([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)]))
vars: x; t; c; a; r
caption: 本章开头原来的函数 `f`。每个变量名都是单个字母，检验是否及格的 `x[1] >= 40` 出现了两次。观察 `a` 变成66.25，`r` 收集“Asha”和“Dara”。然后单步运行下面重构后的版本：输出相同，而跟踪表不需要说明就能读懂。
:::

::: widget tracer
code: PASS_MARK = 40 | | def passed(results): |     """Return the (name, mark) pairs whose mark is at least PASS_MARK.""" |     return [(name, mark) for name, mark in results if mark >= PASS_MARK] | | def mean_mark(results): |     """Return the mean mark of a list of (name, mark) pairs; 0 if it is empty.""" |     if not results: |         return 0 |     return sum(mark for name, mark in results) / len(results) | | def above_average_passes(results): |     """Return the names of students who passed with a mark above the passing average.""" |     passes = passed(results) |     average = mean_mark(passes) |     return [name for name, mark in passes if mark > average] | | print(above_average_passes([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)])) | print(above_average_passes([]), above_average_passes([("Ben", 38)]))
vars: passes; average; results
caption: [[#ex-refactor]]中重构后的程序。观察“调用栈”面板：`above_average_passes` 先调用 `passed`，再调用 `mean_mark`，它们各有自己的 `results`，而每个推导式只占一步。检验是否及格的代码只写了一次，名字说明了每个值的含义。最后一行运行两个边缘情况的测试：`mean_mark` 走 `if not results` 分支，返回0，而不会除以零。两个程序都输出 ['Asha', 'Dara']。行为相同，结构不同：这就是重构。
:::

## 代码异味 {#sec-smells}

怎样知道代码什么时候需要重构？有经验的程序员会谈到**代码异味**：它们并不使代码出错，却暗示有些地方可以更清楚。下面是一些常见的异味，以及通常的治法：

| 异味 | 治法 |
|---|---|
| 一个做了好几件事的长函数 | 提取函数，每个只做一件事（[[programming-techniques/structured-programming#sec-top-down]]） |
| 重复的代码 | 提取函数，或者对数据进行循环 |
| 嵌套很深：`if` 在 `if` 里，又在循环里，再在 `if` 里 | 卫语句（见下文），或者把内层部分提取出来 |
| 魔法数字和魔法字符串 | 有名字的常量 |
| 参数列表很长，或者许多函数共享全局变量 | 把相关的数据组成记录或字典（[[data-structures/records-and-tuples]]），或者组成类（[[object-oriented-programming]]） |
| 用一个布尔参数在两种行为之间切换 | 两个名字清楚的函数 |
| `if condition: return True` / `else: return False` | `return condition` |

**卫语句**在函数的开头处理特殊情况，并立刻返回（或引发异常），这样主要情况就不会埋在一层层的 `else` 分支里。

::: example 用卫语句减少嵌套 {#ex-guard}
用卫语句改写这个嵌套的函数，并检查它给出相同的结果。

```python
def shipping_cost(weight, country):
    if weight > 0:
        if country == "UK":
            if weight > 2:
                return 6.50
            else:
                return 3.20
        else:
            return 12.00
    else:
        raise ValueError("重量必须是正数")

print(shipping_cost(1.5, "UK"), shipping_cost(3, "UK"), shipping_cost(1, "France"))
```
::: solution
嵌套版本的输出：

```text
3.2 6.5 12.0
```

先处理特殊情况——无效的重量，然后是寄往海外的价格——每一种一旦确定就立刻返回：

```python
def shipping_cost(weight, country):
    """返回重量为 weight 千克的包裹的运费（单位：英镑）。"""
    if weight <= 0:
        raise ValueError("重量必须是正数")
    if country != "UK":
        return 12.00
    if weight > 2:
        return 6.50
    return 3.20

print(shipping_cost(1.5, "UK"), shipping_cost(3, "UK"), shipping_cost(1, "France"))
```

输出：

```text
3.2 6.5 12.0
```

结果相同，而且没有一行的嵌套超过一层。注意，条件移到开头时必须*取反*（`weight > 0` 变成 `weight <= 0`，`== "UK"` 变成 `!= "UK"`）：重构恰恰就容易在这里出错，所以那几次测试调用很重要。卫语句使函数有了好几个出口，这似乎违反了[[programming-techniques/structured-programming]]中“一个入口、一个出口”的规则；大多数程序员可以接受在函数*开头*提前返回，因为每一次提前返回都完整地处理了一种情况，函数的其余部分就可以一路直读下去。
:::
:::

::: quiz
下面这个函数，哪种重构最好？

```python
def is_teenager(age):
    if age >= 13 and age <= 19:
        return True
    else:
        return False
```
- [ ] 加一条注释 `# 对青少年返回 True`。
- [x] `return 13 <= age <= 19`
- [ ] `return True if age >= 13 and age <= 19 else False`
- [ ] 把它改名为 `f`。
::: solution
条件本身已经是 `True` 或 `False`，所以直接返回它；Python 的连续比较 `13 <= age <= 19` 读起来就像数学式子。第三个选项中的条件表达式，与原来的代码有同样的多余之处。注释重复了名字已经说明的内容，而 `f` 则把好名字丢掉了。
:::
:::

::: application 代码评审
在大多数软件团队中，任何代码都要由另一名程序员读过之后，才会加入主程序。在**代码评审**中，评审者会提出本章的这些问题：我能不能从名字和文档字符串理解每个函数？有没有重复的东西？有没有测试，它们覆盖了边界吗？错误处理了吗？评审能发现错误，但它主要的好处是使每个人的代码都能被其他人读懂。评审同学的程序，并让别人评审你的程序，是进步最快的方法之一（[[software-projects/teamwork]]）。
:::

::: history
“程序必须是写给人读的，只是顺便让机器执行。”哈罗德·艾贝尔森（Harold Abelson）和杰拉尔德·杰伊·萨斯曼（Gerald Jay Sussman）在他们1985年的教材《计算机程序的构造和解释》的前言中这样写道。前一年，高德纳（Donald Knuth）提出了**文学编程**，其中程序写成一篇给人读的文章，代码穿插在中间。对 Python 来说，这些约定在2001年变得具体起来：吉多·范罗苏姆（Guido van Rossum）和巴里·沃索（Barry Warsaw）发布了风格指南 PEP 8，它的出发点是：代码被阅读的次数远多于被编写的次数；同年又有了关于文档字符串的 PEP 257。**重构**这个名称，以及它那一份安全小步骤的目录，因马丁·福勒（Martin Fowler）1999年的著作《重构：改善既有代码的设计》而广为人知，这本书也普及了代码异味的概念。
:::

## 接下来学什么

本课程的最后一章[[programming-techniques/efficiency-in-practice]]从另一个方向——速度——改进程序，同样的规则依然适用：先使它正确而清楚，再测量，然后在有测试的情况下优化。在[[object-oriented-programming]]中，命名、职责和接口的问题从函数上升到类（[[object-oriented-programming/designing-with-classes]]），而课程项目的评判也有一部分取决于代码的可维护性（[[software-projects/evaluation]]）。

::: summary
- 代码被阅读的次数远多于被编写的次数：要为读者而写。
- 按 PEP 8 的形式使用**有意义的标识符**：变量和函数用 `snake_case`，类用 `CapWords`，常量用 `UPPER_CASE`。用有名字的常量代替**魔法数字**。
- **文档字符串**说明怎样使用一个函数；**注释**解释为什么。不要注释代码已经说明的内容，并删除被注释掉的代码。
- 遵循统一的风格（**PEP 8**）：用4个空格缩进，运算符两边有空格，每行不要太长；让代码检查工具和格式化工具来检查。
- **不要重复自己**：每个公式、界限和列表都只存在于一个地方。
- **重构**改进结构而不改变行为；要分成小步进行，每一步之后都运行测试，绝不与新功能混在一起。
- **代码异味**——长函数、重复、嵌套很深、魔法数字、用布尔值切换——提示哪里需要重构；卫语句和 `return condition` 是常用的治法。
:::

## 习题

::: exercise 更好的名字 {level=1}
根据每个标识符所存放的内容，提出更好的名字：(a) `x`，游戏中剩余的生命数；(b) `data`，玩家姓名的列表；(c) `check(n)`，返回一个数是不是素数的函数；(d) `MAX`，程序找到更高的得分时会改变的变量；(e) `list`，高分的列表。
::: solution
(a) `lives_left` (b) `player_names` (c) `is_prime(n)`——用问句，因为它返回布尔值 (d) `highest_score`——大写表示它是常量，而这个值会改变 (e) `high_scores`——把它叫作 `list` 还会遮住内置函数 `list`，以后的 `list(...)` 就会以 `TypeError: 'list' object is not callable` 失败。
:::
:::

::: exercise 找出风格问题 {level=1}
列出这段代码中不符合 PEP 8 的地方，并改写它。

```python
def Average( Marks ) :
  Total=0
  for m in Marks : Total+=m
  return Total/len(Marks)
```
::: solution
函数名和参数名应当用蛇形命名法（`average`、`marks`）；括号内侧和冒号前面不要有空格；缩进用4个空格，而不是2个；`=`、`+=` 和 `/` 两边要有空格；循环体要单独占一行。另外还缺少文档字符串。

```python
def average(marks):
    """返回一个非空分数列表的平均值。"""
    total = 0
    for mark in marks:
        total += mark
    return total / len(marks)
```

（实际上 `sum(marks) / len(marks)` 就能做到同样的事；这里要看的是排版。）
:::
:::

::: exercise 有用还是没用？ {level=1}
这些注释中哪些值得保留？(a) `i = i + 1  # 给 i 加一` (b) `# 先按姓氏排序：点名册把兄弟姐妹列在一起。` (c) `# x 是列表` (d) `# 这里用 1.2 而不用 1.20，没有任何区别。` (e) `TIMEOUT = 30  # 秒；服务器在 60 秒之后断开空闲的连接`
::: solution
保留 (b)，它解释了代码*为什么*这样排序；保留 (e)，它给出了单位和取这个值的理由。(a) 重复了代码。(c) 应当换成一个比 `x` 更好的名字。(d) 是噪音：它告诉读者一件无关紧要的事。
:::
:::

::: exercise 魔法数字 {level=2}
用有名字的常量代替这个函数中的魔法数字，并给它写上文档字符串。然后解释，为什么那两个$0.2$应当变成*两个*常量，而不是一个。

```python
def checkout(total, is_student):
    if is_student:
        total = total - total * 0.2
    if total > 50:
        delivery = 0
    else:
        delivery = 3.99
    return round(total + total * 0.2 + delivery, 2)
```
::: solution
```python
STUDENT_DISCOUNT = 0.20
VAT_RATE = 0.20
FREE_DELIVERY_OVER = 50
DELIVERY_CHARGE = 3.99

def checkout(total, is_student):
    """返回应付的金额（单位：英镑）：先打折，再加增值税，最后加运费。

    （打折后）超过 FREE_DELIVERY_OVER 的订单免运费。
    """
    if is_student:
        total = total * (1 - STUDENT_DISCOUNT)
    if total > FREE_DELIVERY_OVER:
        delivery = 0
    else:
        delivery = DELIVERY_CHARGE
    return round(total * (1 + VAT_RATE) + delivery, 2)

print(checkout(40, False), checkout(70, True))
```

输出：

```text
51.99 67.2
```

两个$0.2$的含义不同——一个是折扣，一个是税——只是今天恰好数值相同。如果增值税税率变了，学生折扣不应当跟着变，所以各自要有自己的名字。把常量写出来，还揭示了原来的代码所掩盖的一个问题：免运费是根据打折前的价格，还是打折后的价格？现在文档字符串记下了答案。
:::
:::

::: exercise 简化条件 {level=2}
在不改变行为的前提下简化每个函数，并检验对于从$-5$到$25$的每个整数，新旧两个版本的结果都一致。

```python
def is_valid_month(m):
    if m >= 1:
        if m <= 12:
            return True
        else:
            return False
    else:
        return False

def needs_coat(temperature):
    if temperature < 10:
        coat = True
    else:
        coat = False
    return coat
```
::: solution
```python
def is_valid_month_old(m):
    if m >= 1:
        if m <= 12:
            return True
        else:
            return False
    else:
        return False

def needs_coat_old(temperature):
    if temperature < 10:
        coat = True
    else:
        coat = False
    return coat

def is_valid_month(m):
    return 1 <= m <= 12

def needs_coat(temperature):
    return temperature < 10

same = True
for n in range(-5, 26):
    if is_valid_month(n) != is_valid_month_old(n) or needs_coat(n) != needs_coat_old(n):
        same = False
print(same)
```

输出：

```text
True
```

在还没有测试的时候，用一系列输入把新旧两个版本互相对照，是快速增强对重构的信心的办法。这个范围包括了每个条件的边界及其两侧。
:::
:::

::: exercise 提取函数 {level=2}
这个程序把同样的输入验证写了三遍。把它提取成一个函数，保持行为（包括各条信息）不变。

```python
age = int(input("年龄："))
while age < 0 or age > 120:
    print("请输入一个数，从 0 到 120")
    age = int(input("年龄："))
height = int(input("身高（厘米）："))
while height < 30 or height > 250:
    print("请输入一个数，从 30 到 250")
    height = int(input("身高（厘米）："))
shoe = int(input("鞋码："))
while shoe < 1 or shoe > 15:
    print("请输入一个数，从 1 到 15")
    shoe = int(input("鞋码："))
```
::: solution
```python
def ask_in_range(prompt, low, high):
    """不断询问，直到用户输入一个从 low 到 high 的整数；返回它。"""
    value = int(input(prompt))
    while value < low or value > high:
        print("请输入一个数，从", low, "到", high)
        value = int(input(prompt))
    return value

age = ask_in_range("年龄：", 0, 120)
height = ask_in_range("身高（厘米）：", 30, 250)
shoe = ask_in_range("鞋码：", 1, 15)
```

行为相同，而提取函数还显露出一处*接下来*可以作为单独一步来做的改进：这几份代码都没有处理不是数的输入。现在代码集中在一个地方，加上 `try`/`except`（[[programming-techniques/error-handling#ex-ask-int]]）就能一次改好全部三个问题——这正是不重复自己的主要好处。
:::
:::

::: exercise 卫语句 {level=2}
用卫语句改写这个函数，使任何 `if` 都不嵌套在另一个里面，并检查对于示例中的四次调用，它给出相同的结果。

```python
def ticket_message(age, has_ticket):
    if has_ticket:
        if age >= 12:
            return "祝你观影愉快"
        else:
            if age >= 8:
                return "请在大人陪同下观影"
            else:
                return "抱歉，这部电影不适合你"
    else:
        return "请先买票"

print(ticket_message(15, True), "|", ticket_message(9, True))
print(ticket_message(5, True), "|", ticket_message(15, False))
```
::: solution
```python
def ticket_message(age, has_ticket):
    if not has_ticket:
        return "请先买票"
    if age >= 12:
        return "祝你观影愉快"
    if age >= 8:
        return "请在大人陪同下观影"
    return "抱歉，这部电影不适合你"

print(ticket_message(15, True), "|", ticket_message(9, True))
print(ticket_message(5, True), "|", ticket_message(15, False))
```

输出（两个版本相同）：

```text
祝你观影愉快 | 请在大人陪同下观影
抱歉，这部电影不适合你 | 请先买票
```

特殊情况——没有票——最先处理，然后各个年龄段就像一份从大到小的清单那样读下来。
:::
:::

::: exercise 一次完整的重构 {level=3}
重构这个租自行车的函数：使用有意义的名字、有名字的常量和文档字符串，并且没有重复。价格是前7天每天£2.50，之后每天£1，会员减20%。说明对于五个测试用例，你的版本与原来的版本给出相同的结果。

```python
def calc(d, m):
    # d = 天数，m = 是否会员
    if m == True:
        if d > 7:
            p = 7 * 2.5 + (d - 7) * 1.0
            p = p * 0.8
        else:
            p = d * 2.5
            p = p * 0.8
    else:
        if d > 7:
            p = 7 * 2.5 + (d - 7) * 1.0
        else:
            p = d * 2.5
    return round(p, 2)

for d, m in [(3, False), (7, False), (10, False), (3, True), (10, True)]:
    print(d, m, calc(d, m))
```
::: solution
原来版本的输出，也就是我们的测试：

```text
3 False 7.5
7 False 17.5
10 False 20.5
3 True 6.0
10 True 16.4
```

价格公式写了两遍（会员一遍，非会员一遍），折扣又写了两遍。把天数分成“第一周”和“之后”，里层的 `if` 就完全不需要了：

```python
DAILY_RATE = 2.50          # 第一周每天的价格（英镑）
LATER_RATE = 1.00          # 第一周之后每天的价格（英镑）
RATE_CHANGE_DAY = 7
MEMBER_DISCOUNT = 0.20     # 会员少付 20%

def hire_cost(days, is_member):
    """返回租一辆自行车若干整天的费用（单位：英镑）。"""
    first_week = min(days, RATE_CHANGE_DAY)
    later_days = max(days - RATE_CHANGE_DAY, 0)
    cost = first_week * DAILY_RATE + later_days * LATER_RATE
    if is_member:
        cost = cost * (1 - MEMBER_DISCOUNT)
    return round(cost, 2)

for days, is_member in [(3, False), (7, False), (10, False), (3, True), (10, True)]:
    print(days, is_member, hire_cost(days, is_member))
```

输出：

```text
3 False 7.5
7 False 17.5
10 False 20.5
3 True 6.0
10 True 16.4
```

结果完全相同。其他改进：`if m == True:` 变成了 `if is_member:`；解释单字母名字的注释消失了，因为名字现在能说明自己；测试用例还包括了边界$7$天，也就是两种价格相接的地方。
:::
:::

::: exercise 评审一个程序 {level=3}
请你担任本章开头那个神秘函数 `f` 的代码评审者。至少写出五条评审意见，每条都要指出一个问题，说明它为什么重要，并提出改正办法。你会先提哪一条？为什么？
::: solution
可能的意见：

1. **名字。** `f`、`l`、`t`、`c`、`a`、`r`、`x` 什么也没有告诉读者；不经破译就无法理解这个函数。应当改名（`above_average_passes`、`results`、`total`……）。
2. **魔法数字。** `40` 出现了两次，没有任何说明。应当使用常量 `PASS_MARK`。
3. **重复。** 检验是否及格的代码写了两遍，列表也扫描了两遍；如果及格的规则变了，两处都得改。应当只收集一次及格的学生。
4. **一个函数，三件事。** 筛选、求平均值和挑选混在一起。应当提取出 `passed` 和 `mean_mark`，这样它们就能单独测试和重复使用。
5. **没有文档字符串。** 调用者无法知道函数返回什么（是姓名，还是一对对的数据？），也不知道列表为空时会怎样。
6. **边缘情况不清楚。** 没有人及格时，`a` 被设为$0$；这之所以可行，只是因为第二个循环也找不到任何及格的人。应当用注释或更清楚的结构把这个意图表现出来。
7. **测试。** 一个也没有。在作任何重构之前，先为典型情况、空列表和没有人及格的列表添加测试。

最先该提的，大概是最后一条：没有测试，其他任何改进都无法安全地进行（[[#thm-refactor]]）。在关于可读性的意见中，名字排在第一位，因为当名字掩盖了代码的含义时，其他每个问题都更难看出来。好的评审是具体的，会解释*为什么*，而且是友善的：它评论的是代码，而不是人。
:::
:::
