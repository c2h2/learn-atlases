你写了一个程序，询问用户的年龄，并告诉他明年几岁。你用 `15` 测试，结果正常。然后你把它交给一个朋友，他输入了 `fifteen`（十五）：

```console
$ python3 age.py
你几岁？fifteen
Traceback (most recent call last):
  File "age.py", line 1, in <module>
    age = int(input("你几岁？"))
ValueError: invalid literal for int() with base 10: 'fifteen'
```

程序崩溃了，留下的信息对你的朋友毫无意义。你的算术没有任何问题。缺少的是对程序之外的世界的任何准备：该输入数字却输入单词的人，被移走的文件，有缺口的数据，突然断开的网络。一个只有在一切顺利时才能工作的程序，还不算完成。

这一章讲的是怎样使程序**健壮**：在使用数据之前先检查它，出错时作出合理的反应，而当问题无法解决时，停下来并清楚地说明发生了什么。Python 为此提供的工具是**验证**和**异常**，用到的语句有 `try`、`except`、`else`、`finally` 和 `raise`。

## 三种错误 {#sec-kinds}

把程序出错的方式区分开来很有帮助，因为每一种的发现方法和改正方法都不同。

::: definition 语法错误、运行时错误和逻辑错误 {#def-error-kinds}
- **语法错误**违反了语言的规则，例如漏掉冒号或括号。Python 根本不会运行这个程序，而是报告 `SyntaxError` 并指出所在的行。
- **运行时错误**发生在程序运行期间：对于所给的值，某个操作无法执行，例如除以零，把 `"fifteen"` 转换成数，或者打开一个不存在的文件。在 Python 中，运行时错误是用**异常**来表示的。
- **逻辑错误**让程序一直运行到结束，却得出错误的结果，例如把 `>=` 写成 `>`，或者加错了变量。屏幕上不会出现任何信息；只有通过测试才能发现它。
:::

这一章讲的是运行时错误。语法错误在你运行程序的那一刻就会被发现，而逻辑错误是[[programming-techniques/debugging-strategies]]和[[programming-techniques/testing-and-validation]]的主题。

::: definition 异常 {#def-exception}
**异常**是操作失败时 Python 创建的一个对象，它描述出了什么问题。创建它的动作叫作**引发**（或抛出）异常。被引发的异常会中断程序的正常流程：Python 放弃当前行，去寻找声明过要**处理**（或**捕获**）这种异常的代码。如果当前函数中没有，这个函数就立刻结束，到它的调用者中继续寻找，如此沿着调用栈一路向上。如果没有任何代码处理它，程序就停止，并输出**回溯信息**：导致错误的一连串调用，以及异常的类型和信息。
:::

每个异常都有一个**类型**，告诉你是哪一种问题，还有一条**信息**，给出细节。下面这些类型你会一再遇到：

| 类型 | 什么时候引发 | 例子 |
|---|---|---|
| `ValueError` | 类型正确，但值不合适 | `int("3.5")` |
| `TypeError` | 对错误的类型执行某个操作 | `"3" + 4`、`len(5)` |
| `ZeroDivisionError` | 除以零 | `1 / 0` |
| `IndexError` | 列表或字符串的索引超出范围 | `[1, 2][2]` |
| `KeyError` | 字典中没有这个键 | `{"a": 1}["b"]` |
| `NameError` | 变量名还没有定义 | 在 `total = …` 之前使用 `total + 1` |
| `FileNotFoundError` | 要打开的文件不存在 | `open("nofile.txt")` |

下面的跟踪器运行一个有毛病的短程序。单步运行：错误恰好出现在引起它的那一行，在它之后的任何一行都不会运行。

::: widget tracer
code: groups = [[4, 6, 8], [], [5]] | for g in groups: |     total = sum(g) |     print("mean:", total / len(g)) | print("all done")
vars: g; total
caption: 单步运行。第一组的平均值是6.0，但第二组是空的，所以 `total / len(g)` 用0除以0，Python 在第4行引发 `ZeroDivisionError`。程序就停在那里：第三组根本没有处理，“all done”（全部完成）也没有输出。一个坏的数据，让我们失去了它后面的所有数据。
:::

::: example 阅读回溯信息 {#ex-traceback}
这个程序会崩溃。从下往上阅读回溯信息，说出出了什么问题，出在哪里，以及程序是怎样走到那里的。

```python
def mean(numbers):
    return sum(numbers) / len(numbers)

def report(groups):
    for name in groups:
        print(name, mean(groups[name]))

report({"十年级": [4, 6, 8], "十一年级": []})
```
::: solution
输出：

```text
十年级 6.0
Traceback (most recent call last):
  File "report.py", line 8, in <module>
    report({"十年级": [4, 6, 8], "十一年级": []})
  File "report.py", line 6, in report
    print(name, mean(groups[name]))
  File "report.py", line 2, in mean
    return sum(numbers) / len(numbers)
ZeroDivisionError: division by zero
```

**最后一行**说的是*什么*：除以零。它上面的一行说的是*哪里*：第2行，在 `mean` 内部。继续往上读，就得到*路线*：`mean` 是在第6行由 `report` 调用的，而 `report` 是在第8行由主程序调用的。合在一起，它们讲出了整个故事：`report` 用十一年级的空列表调用了 `mean`。（较新版本的 Python 还会用 `~` 和 `^` 标记，在每一行中出错的部分下面画线。）这是谁的错？`mean` 的前置条件是“列表非空”（[[programming-techniques/structured-programming#def-interface]]），而 `report` 违反了它。我们将在[[#ex-mean-raise]]中妥善地改正它。
:::
:::

## 验证：先检查再使用 {#sec-validation}

第一道防线，是在数据进入程序时、在任何东西依赖它之前，就先检查它。

::: definition 验证 {#def-validation}
**验证**就是在处理输入数据之前，检查它是否合理、是否可以接受。常见的检查有：

- **存在性检查**：确实输入了内容（不为空）；
- **类型检查**：数据的种类正确（整数、日期）；
- **范围检查**：一个数在上下限之间（年龄从$0$到$120$）；
- **长度检查**：文字的字符数可以接受（密码至少$8$个字符）；
- **格式检查**：文字符合某种模式（邮政编码，含有一个 `@` 的电子邮件地址）；
- **查表检查**：值是允许的若干个值之一（`"S"`、`"M"`、`"L"`）。

验证不能检查数据是否*正确*——15岁的用户可以输入 `16`——只能检查它是否*合理*。
:::

检查数据是否正确，例如让用户把电子邮件地址输入两次，叫作数据的**核实**（verification）。这两个词很容易混淆，[[programming-techniques/testing-and-validation]]会再次讨论它们的区别。

::: algorithm 输入验证循环 {#alg-validation-loop}
```text
FUNCTION AskValid(prompt)
    value ← INPUT(prompt)
    WHILE value 没有通过某项检查
        OUTPUT 一条信息，说明哪里不对、需要输入什么
        value ← INPUT(prompt)
    ENDWHILE
    RETURN value
ENDFUNCTION
```
:::

这个循环不断询问，直到输入通过检查，并且总是告诉用户*哪里*不对。在下面的跟踪器中单步运行它。这个程序做了范围检查，但没有做类型检查——看看第三个输入会怎样。

::: widget tracer
code: age = int(input("Age (0-120)? ")) | while age < 0 or age > 120: |     print("Please type an age from 0 to 120.") |     age = int(input("Age (0-120)? ")) | print("Thank you. Age:", age)
inputs: 150; -3; fifteen
vars: age
caption: 输入依次是150、−3和单词“fifteen”。范围检查抓住了前两个，并再次询问，但 `int("fifteen")` 在任何检查看到它之前就失败了，程序以 `ValueError` 停止。只有知道我们得到的是一个数之后，才可能做范围检查：类型检查必须在先。
:::

在调用 `int` *之前*，怎样检查一个字符串是不是整数？我们可以逐个检查字符，但规则出人意料地琐碎：`int` 接受 `" 42 "`（两端有空格）和 `"-7"`，却拒绝 `"4 2"`、`"3.5"` 和空字符串。自己写检查，就有与 `int` 本身不一致的风险。有一个更好的办法：让 `int` 去试，如果失败了，再来处理失败。

## 用 try 和 except 捕获异常 {#sec-try}

::: definition try 语句 {#def-try}
```python
try:
    # 可能引发异常的语句
except SomeError:
    # 只有当上面某条语句引发了 SomeError 时才运行
```

Python 先运行 `try` 块。如果没有引发异常，就跳过 `except` 块。如果 `try` 块中的某条语句引发了所指明类型的异常（或者属于它的更具体的类型），就放弃 `try` 块的其余部分，改为运行 `except` 块；然后程序从整条语句之后继续运行。任何其他类型的异常都不会在这里被捕获，而是继续沿着调用栈向上传。
:::

写成 `except ValueError as err:`，就给异常对象起了名字 `err`，这样处理代码就可以输出它的信息。

::: example 永远不会崩溃的整数输入 {#ex-ask-int}
编写函数 `ask_whole_number(prompt, low, high)`，不断询问，直到用户输入一个从 `low` 到 `high` 的整数，然后返回它。展示一次运行过程，其中用户依次输入 `fifteen`、`-3`、`15`。
::: solution
类型检查是通过尝试 `int` 并捕获 `ValueError` 来完成的；范围检查排在第二，那时我们已经知道得到的是一个数。

```python
def ask_whole_number(prompt, low, high):
    """不断询问，直到用户输入一个从 low 到 high 的整数；返回它。"""
    while True:
        text = input(prompt)
        try:
            value = int(text)
        except ValueError:
            print("请输入一个整数，例如 15。")
            continue
        if low <= value <= high:
            return value
        print("请输入一个数，从", low, "到", high, end="。\n")

age = ask_whole_number("你几岁？", 0, 120)
print("你明年的年龄是", age + 1)
```

一次运行（用户输入的内容在每个 `？` 后面）：

```text
你几岁？fifteen
请输入一个整数，例如 15。
你几岁？-3
请输入一个数，从 0 到 120。
你几岁？15
你明年的年龄是 16
```

这是一个 `while True` 循环，只有一个出口，也就是 `return`，还有一个 `continue`；它很短，两者都一眼就能看到。每条信息都说明需要输入什么，而不只是说“错误”。注意，`try` 块只包含那唯一可能失败的一行：如果我们把范围检查也放在里面，那段代码中的错误就可能被 `except` 掩盖。
:::
:::

有两种防御式程序设计的风格值得提一提。**三思而后行**（look before you leap）先检查：`if key in prices: cost = prices[key]`。**先斩后奏**（easier to ask forgiveness than permission，请求原谅比请求许可容易）先尝试，再捕获：`try: cost = prices[key]` / `except KeyError: …`。当检查会重复操作本来就要做的事（就像 `int` 那样），或者在检查与使用之间情况可能发生变化（你检查过文件存在之后、打开它之前，文件可能被删除）时，Python 程序员通常更喜欢第二种。只要能使代码清楚，两种都可以。

::: warning 绝不要捕获一切
光秃秃的 `except:`（或者 `except Exception:`）会捕获*每一种*错误，包括你没有预料到的：

```python
def safe_mean(numbers):
    try:
        return sum(numbrs) / len(numbers)
    except:
        return 0

print(safe_mean([4, 6, 8]))
```

输出：

```text
0
```

答案应当是$6.0$。拼错的名字 `numbrs` 引发了 `NameError`，而光秃秃的 `except` 悄悄地把它变成了$0$：程序中的一个错误被伪装成了有效的结果。一定要写明你预料到的异常（`except ZeroDivisionError:`），让 `try` 块保持短小，并让意料之外的异常使程序崩溃、给出回溯信息，而这正是你找出错误所需要的。
:::

::: quiz
`text` 取下面哪些值时，`int(text)` 会引发 `ValueError`？选出所有符合的。
- [x] `"3.5"`
- [ ] `" 42 "`
- [ ] `"-7"`
- [x] `""`
- [x] `"4 2"`
::: solution
`int` 接受一个可有可无的正负号加上若干数字，整体的两端允许有空格，所以 `" 42 "` 得到$42$，`"-7"` 得到$-7$。小数点、空字符串和中间的空格都会被拒绝，引发 `ValueError`。（要接受 `"3.5"`，就用 `float`。）正因为有这样的规则，让 `int` 来判断才比自己写检查更可靠。
:::
:::

## else 和 finally {#sec-else-finally}

`try` 语句还有两个可以省略的部分。

::: definition else 和 finally {#def-else-finally}
```python
try:
    # 可能失败
except SomeError:
    # 如果 try 块引发了 SomeError，就运行
else:
    # 如果 try 块没有出现任何异常就结束了，就运行
finally:
    # 在任何情况下都最后运行：成功、错误已处理，或错误继续向上传
```
:::

`else` 中放的是只有在有风险的部分成功之后才应当运行的代码——把它放在 `try` 块之外，它自己的错误就不会被误捕获。`finally` 中放的是无论出了什么问题都必须执行的**清理**代码：关闭文件、释放连接、保存一行日志。即使异常没有在这里处理、正要向上传给调用者，即使 `try` 块执行了 `return`，它也会运行。

::: example 跟踪流程 {#ex-flow}
预测输出。

```python
def show(x):
    try:
        print("A")
        y = 10 / x
        print("B")
    except ZeroDivisionError:
        print("C")
    else:
        print("D", y)
    finally:
        print("E")
    print("F")

show(5)
show(0)
```
::: solution
对于 `show(5)`，没有出任何问题：`A`、`B`，然后 `else` 输出 `D 2.0`，然后 `finally` 输出 `E`，然后是 `F`。对于 `show(0)`，除法失败：输出 `A`，跳过 `B`，处理代码输出 `C`，跳过 `else`，`finally` 输出 `E`，程序继续运行到 `F`。

输出：

```text
A
B
D 2.0
E
F
A
C
E
F
```
:::
:::

对于文件，Python 提供了一种更简短的方式来保证清理：`with open(name) as f:` 在代码块结束时关闭文件，不管它是怎样结束的（[[python-2/files]]）。它的作用与一个调用 `f.close()` 的 `finally` 相同。文件用 `with`；其他任何必须进行的清理用 `finally`。

::: example 处理含有坏行的文件 {#ex-file}
文件 `scores.txt` 本应每行一个整数，但有人在里面乱输入了内容：

```text
12
7
seven

30
4.5
```

编写一个函数，把有效的行加起来，并数出坏行的数目；再编写一个能应付文件不存在的主程序。
::: solution
这里有两种不同的失败，所以我们在两个不同的层次上处理它们。坏行在循环*内部*处理，这样一个坏行不会妨碍其他行。文件不存在则由*调用者*处理，它知道该对用户说什么。

```python
with open("scores.txt", "w") as f:
    f.write("12\n7\nseven\n\n30\n4.5\n")

def total_scores(filename):
    """对每行一个整数的文件，返回 (总和, 坏行数)。"""
    total = 0
    bad = 0
    with open(filename) as f:
        for line in f:
            try:
                total = total + int(line)
            except ValueError:
                bad = bad + 1
    return total, bad

for name in ["scores.txt", "score.txt"]:
    try:
        total, bad = total_scores(name)
    except FileNotFoundError:
        print(name, "- 找不到文件")
    else:
        print(name, "- 总和", total, "，跳过", bad, "行")
    finally:
        print("处理完毕：", name)
```

输出：

```text
scores.txt - 总和 49 ，跳过 3 行
处理完毕： scores.txt
score.txt - 找不到文件
处理完毕： score.txt
```

有效的行给出$12 + 7 + 30 = 49$；`"seven"`、空行和 `"4.5"` 被跳过。（`int` 会忽略每行末尾的换行符，但空行只有 `"\n"`，它不是数。）函数 `total_scores` 不捕获 `FileNotFoundError`：它不可能知道怎样反应才对——请用户换一个文件名？放弃？——所以它让异常传给调用者，由调用者决定。
:::
:::

## 引发自己的异常 {#sec-raise}

到目前为止，异常都是由 Python 引发的。你自己的函数也可以用 `raise` 语句引发异常；当函数得到的输入违反了它的契约时，就应当这样反应。

::: definition raise {#def-raise}
`raise ValueError("message")` 用给定的信息创建一个 `ValueError` 类型的异常，并立刻引发它。函数停止运行，异常沿着调用栈向上传，与 Python 引发的异常完全一样，直到某个 `except` 处理它，或者程序停止并给出回溯信息。
:::

为什么要引发异常，而不是输出一条信息，或者返回 `-1`、`None` 之类的特殊值？因为函数通常不知道接下来应当怎么办：程序深处的函数不应当往屏幕上输出东西（这个程序也许是一个网页或一个游戏），而特殊的返回值很容易被忘记检查的调用者忽略。异常则无法忽略：要么某个调用者有意识地处理它，要么程序停止并说明原因。

::: example 拒绝不可能的取款 {#ex-withdraw}
编写 `withdraw(balance, amount)`，返回新的余额；但如果金额不是正数，或者大于余额，就引发带有有用信息的 `ValueError`。在一个循环中使用它，报告被拒绝的取款，然后继续运行。
::: solution
```python
def withdraw(balance, amount):
    """返回取出 amount 之后的新余额。

    如果 amount 不是正数，或者大于 balance，就引发 ValueError。
    """
    if amount <= 0:
        raise ValueError("金额必须是正数，得到的是 " + str(amount))
    if amount > balance:
        raise ValueError("不能取出 " + str(amount) + "，余额只有 " + str(balance))
    return balance - amount

balance = 50
for amount in [20, -5, 100, 30]:
    try:
        balance = withdraw(balance, amount)
        print("取出", amount, "- 现在余额", balance)
    except ValueError as err:
        print("拒绝：", err)
```

输出：

```text
取出 20 - 现在余额 30
拒绝： 金额必须是正数，得到的是 -5
拒绝： 不能取出 100，余额只有 30
取出 30 - 现在余额 0
```

这个函数**首先**检查前置条件，然后才改变任何东西，所以被拒绝的取款会让余额保持原样。文档字符串列出了它可能引发的异常：它们是接口的一部分。而且 `withdraw` 从不输出：怎样报告拒绝，由调用者决定。
:::
:::

要选择能描述问题的异常类型：值不合适用 `ValueError`，类型不对用 `TypeError`，集合中缺少某个东西用 `KeyError` 或 `IndexError`。如果程序需要把自己的各种错误区分开，可以用类来定义新的异常类型，例如 `class InsufficientFunds(Exception): pass`；类是[[object-oriented-programming]]的主题。

::: example 拒绝空列表的平均值函数 {#ex-mean-raise}
让[[#ex-traceback]]中的 `mean` 检查自己的前置条件，并让 `report` 在遇到空的一组时输出“没有数据”，而不停止。
::: solution
```python
def mean(numbers):
    """返回非空列表的平均值。如果列表为空，就引发 ValueError。"""
    if len(numbers) == 0:
        raise ValueError("空列表没有平均值")
    return sum(numbers) / len(numbers)

def report(groups):
    for name in groups:
        try:
            print(name, mean(groups[name]))
        except ValueError:
            print(name, "没有数据")

report({"十年级": [4, 6, 8], "十一年级": [], "十二年级": [5]})
```

输出：

```text
十年级 6.0
十一年级 没有数据
十二年级 5.0
```

没有这个检查，`mean([])` 仍然会失败，但给出的是 `ZeroDivisionError: division by zero`，它说的是*实现方式*（一次除法），而不是*问题*（没有数据）。好的错误信息用调用者的语言来描述问题。
:::
:::

::: quiz
函数 `load_settings(filename)` 找不到它的文件。通常怎样做最好？
- [ ] 输出“错误！”，并返回 `None`。
- [ ] 捕获所有异常，什么也不说，返回一个空字典。
- [x] 让 `FileNotFoundError`（或者它自己引发的更清楚的异常）传到一个知道该使用默认值、询问用户还是停止的调用者那里。
- [ ] 调用 `quit()`，立刻结束程序。
::: solution
底层的函数不可能知道，对于文件不存在，整个程序应当怎么办：游戏也许会使用默认设置，安装程序也许会询问用户，测试则应当失败。引发异常，就把决定权向上交给了知道答案的代码。输出信息再返回 `None`，是对程序隐瞒问题；默默地返回默认值，是对所有人隐瞒问题；直接退出，则剥夺了每个调用者补救的机会。
:::
:::

## 安全地失败 {#sec-fail-safe}

把各部分合在一起，就得到了编写健壮程序的一小组原则。

::: theorem 健壮代码的原则 {#thm-robust}
1. **在边缘处验证。** 在数据进入程序的地方——用户输入、文件、网络消息——检查它，并在那里把坏数据变成清楚的信息或异常。
2. **检查前置条件并引发异常。** 如果输入违反了函数的契约，函数就在改变任何东西之前，引发一个指明问题的异常。
3. **在能作决定的地方处理。** 只在知道该怎么办的代码中捕获异常；在其他地方，让它向上传。
4. **窄窄地捕获。** 写明你预料到的异常类型，并让每个 `try` 块只包含可能引发它们的那几行。
5. **总是清理。** 使用 `with` 或 `finally`，这样无论是否出错，文件和其他资源都会被释放。
6. **大声地失败，而不是悄悄地失败。** 如果程序无法正确地继续下去，就停下来并说明出了什么问题；绝不要带着编造的数据继续运行。
:::

::: proof
这些是设计原则，而不是数学结论，所以“它为什么有效”是一种论述，而不是证明。在边缘处验证，意味着程序的其余部分可以信赖自己的数据，于是每个函数需要的检查就更少。在改变任何东西之前引发异常，意味着失败的操作会让程序保持在与之前相同的有效状态。只在能作决定的地方处理，就能把从错误中恢复的代码集中在一处，而不是让处理了一半的错误散落在整个程序中。窄的处理代码保证只处理*预料之中*的失败，于是意料之外的失败——通常是程序的错误——仍然会产生回溯信息。而且，一个给出清楚信息后停止的程序是可以修好的，而一个带着错误数据悄悄继续运行的程序，可能在任何人注意到之前就造成真正的损害。
:::

::: application 当异常没有被处理时
大型系统在每一层都运用这些原则。网站服务器会捕获某一个请求产生的任何异常，把回溯信息记录下来供开发者查看，并给用户发送一个客气的错误页面，而其他请求照常进行。飞机和医疗设备的软件走得更远：要对它进行分析，弄清究竟可能出现哪些异常，并为每一种都安排好应对办法。下面的历史故事说明，哪怕只有一个异常没有处理代码，会发生什么。
:::

::: history
1996年6月4日，欧洲的阿丽亚娜5型（Ariane 5）火箭首次飞行，在发射约40秒之后偏离航线，随即被摧毁。追查发现，原因出在惯性参考系统中从阿丽亚娜4型沿用下来的软件上。有一个例程把一个与火箭水平速度有关的64位浮点数转换成16位整数。在阿丽亚娜4型上，这个值总是放得下；阿丽亚娜5型更快，这个值太大了，于是转换引发了操作数错误异常。而那次转换没有配备处理代码，所以异常使整个系统停止工作——运行着同样软件的备用系统，在片刻之前已经以同样的方式失效了。调查报告提出的建议之一是：软件应当用符合新火箭实际情况的数据来测试，并且每一个关于数值范围的假设都应当得到检查和记录——用我们的话说，就是前置条件。
:::

## 接下来学什么

下一章[[programming-techniques/data-formats]]读取 CSV 和 JSON 文件，在那里，缺失的值和格式不对的行是家常便饭，这些方法会不断用到。[[programming-techniques/debugging-strategies]]更深入地阅读回溯信息，[[programming-techniques/testing-and-validation]]则有意识地测试错误处理，专门选用能触发每一种异常的*错误*数据。在[[object-oriented-programming/encapsulation]]中，对象用 `raise` 拒绝那些会使自己的数据无效的修改；而在[[databases-and-sql/integrity-and-privacy]]中，数据库本身会拒绝违反规则的数据。

::: summary
- **语法错误**使程序无法启动，**运行时错误**在程序运行时引发**异常**，**逻辑错误**则悄悄地给出错误答案。
- 没有被处理的异常沿着调用栈向上传，使程序停止并给出**回溯信息**：从最下面读起（出了什么问题），再往上读（出在哪里，怎样到达那里）。
- **验证**在使用输入之前先检查它：存在性、类型、范围、长度、格式和查表检查。它说明数据是合理的，不能说明数据是正确的。
- `try` / `except` 处理写明的异常；如果没有出任何问题，就运行 `else`；`finally` 总会运行，用于清理。
- 让 `try` 块保持短小，让 `except` 子句保持窄；光秃秃的 `except` 会掩盖错误。
- 当前置条件被违反时，函数在改变任何东西之前**引发**异常（`raise ValueError("…")`），并在文档字符串中列出它们。
- 在程序能决定怎么办的地方处理异常；在其他地方让它向上传。要用清楚的信息大声地失败，而不要带着坏数据继续运行。
:::

## 习题

::: exercise 说出异常的名称 {level=1}
下面每一行会引发哪种异常？

(a) `int("2.0")` (b) `["a", "b", "c"][3]` (c) `{"x": 1}["y"]` (d) `"得分：" + 10` (e) `10 % 0` (f) `prnt("hi")`
::: solution
(a) `ValueError`：是字符串，但不是 `int` 能接受的。(b) `IndexError`：索引是$0$、$1$、$2$。(c) `KeyError: 'y'`。(d) `TypeError`：字符串不能与整数连接（要用 `str(10)`）。(e) `ZeroDivisionError`：`%` 也要做除法。(f) `NameError: name 'prnt' is not defined`。
:::
:::

::: exercise 用哪种检查？ {level=1}
说出每条规则需要哪种验证检查。(a) 用户名不能为空。(b) 鞋码必须在$1$到$15$之间。(c) 年级必须是7、8、9、10、11之一。(d) 英国的电话号码必须是11位数字，并以0开头。(e) 密码必须至少有10个字符。
::: solution
(a) 存在性检查。(b) 先做类型检查（是一个数），再做范围检查。(c) 对照允许的列表做查表检查（如果已经知道输入是整数，那么从$7$到$11$的范围检查也可以）。(d) 格式检查（它包括长度，也包括“每个字符都是数字”这一类型检查）。(e) 长度检查。
:::
:::

::: exercise 预测输出 {level=1 check="17"}
这个程序输出什么？（填写最后输出的数。）

```python
values = ["4", "x", "10"]
total = 0
for v in values:
    try:
        total = total + int(v)
    except ValueError:
        print("跳过", v)
    finally:
        total = total + 1
print(total)
```
::: solution
`"4"`：总和是$4$，然后 `finally` 加$1$：$5$。`"x"`：`int` 失败，输出 `跳过 x`，`finally` 加$1$：$6$。`"10"`：总和是$16$，`finally`：$17$。

输出：

```text
跳过 x
17
```

`finally` 块对每个值都会运行，包括坏的那个，所以一共加了三次$1$。一个常见的疏忽，是忘了 `"x"` 时多加的那个$1$，从而回答$16$。
:::
:::

::: exercise 隐藏的错误 {level=2}
一名学生写了下面的函数来求列表中最大的数，对空列表返回 `None`。可是对 `[3, 9, 4]`，它也返回 `None`。找出这个错误，并解释为什么光秃秃的 `except` 使它很难找到。

```python
def largest(xs):
    try:
        best = xs[0]
        for x in xs:
            if x > best:
                best = x
        return bset
    except:
        return None

print(largest([3, 9, 4]))
```
::: solution
输出：

```text
None
```

`try` 块的最后一行把 `best` 误拼成了 `bset`。对*每一个*列表，这都会引发 `NameError: name 'bset' is not defined`，而光秃秃的 `except` 把它变成了 `None`，恰恰就是这名学生用来表示“空列表”的值。程序没有给出任何出错的迹象。改正：更正名字，直接检查列表是否为空，并且根本不用 `try`：

```python
def largest(xs):
    if len(xs) == 0:
        return None
    best = xs[0]
    for x in xs:
        if x > best:
            best = x
    return best

print(largest([3, 9, 4]), largest([]))
```

输出：

```text
9 None
```

现在，如果有拼写错误，就会产生直接指向它的回溯信息。（如果你确实想在这里用 `try`，就只捕获 `IndexError`，也就是对空列表执行 `xs[0]` 时引发的错误。）
:::
:::

::: exercise 数一数提示信息 {level=2 check="4"}
调用[[#ex-ask-int]]中的 `ask_whole_number("分数？", 0, 100)`，依次输入 `"", "101", "ninety", "90"`。会输出哪些信息？提示信息 `分数？` 一共显示多少次？（填写提示信息的次数。）
::: solution
`""`：`int("")` 引发 `ValueError` → “请输入一个整数，例如 15。”`"101"`：是数，但超出范围 → “请输入一个数，从 0 到 100。”`"ninety"`：`ValueError` → 再次输出关于整数的信息。`"90"`：被接受并返回。提示信息显示了**4**次，每个输入一次。
:::
:::

::: exercise 输入不对就引发异常 {level=2}
编写 `bmi(mass_kg, height_m)`，返回$\text{体重}/\text{身高}^2$，四舍五入到一位小数；如果两个值中有一个不是正数，或者身高超过$3$米，就引发带有清楚信息的 `ValueError`。用一次有效的调用和两次无效的调用来测试它，捕获异常并输出它们的信息。
::: solution
```python
def bmi(mass_kg, height_m):
    """返回体重指数，保留 1 位小数。

    如果体重或身高不是正数，或者身高超过 3 米，就引发 ValueError。
    """
    if mass_kg <= 0:
        raise ValueError("体重必须是正数，得到的是 " + str(mass_kg))
    if height_m <= 0 or height_m > 3:
        raise ValueError("身高必须在 0 到 3 米之间，得到的是 " + str(height_m))
    return round(mass_kg / height_m ** 2, 1)

for m, h in [(60, 1.7), (60, 170), (-2, 1.5)]:
    try:
        print(bmi(m, h))
    except ValueError as err:
        print("错误：", err)
```

输出：

```text
20.8
错误： 身高必须在 0 到 3 米之间，得到的是 170
错误： 体重必须是正数，得到的是 -2
```

第二个测试抓住了现实中一个非常常见的失误：身高输入成了厘米。没有范围检查，函数就会返回$0.0$——一个看似合理的错误答案。
:::
:::

::: exercise 文件的平均值 {level=2 check="9.75"}
一个文件每行存放一个温度。编写 `average_temperature(filename)`，忽略不是数的行（使用 `float`）；如果没有一行有效，就引发 `ValueError("没有有效的读数")`；否则返回有效读数的平均值。如果文件的各行是 `12.5`、`n/a`、`8`、`ERR`、`11.5` 和 `7`，它返回什么？（填写平均值。）
::: solution
```python
with open("temps.txt", "w") as f:
    f.write("12.5\nn/a\n8\nERR\n11.5\n7\n")

def average_temperature(filename):
    """返回文件中各个数字行的平均值。

    如果没有这个文件，就引发 FileNotFoundError；
    如果没有一行是数，就引发 ValueError。
    """
    readings = []
    with open(filename) as f:
        for line in f:
            try:
                readings.append(float(line))
            except ValueError:
                pass
    if len(readings) == 0:
        raise ValueError("没有有效的读数")
    return sum(readings) / len(readings)

print(average_temperature("temps.txt"))
```

输出：

```text
9.75
```

有效的读数是$12.5, 8, 11.5, 7$，总和是$39$，平均值是$39/4 = 9.75$。`pass` 语句的意思是“什么也不做”：坏行就这样被跳过。文件不存在的情况没有捕获，所以 `FileNotFoundError` 会传到调用者那里。
:::
:::

::: exercise 事件的次序 {level=3}
预测确切的输出，然后检查。注意每个异常是在哪里被捕获的。

```python
def inner(x):
    try:
        print("inner 开始", x)
        return 10 // x
    finally:
        print("inner 的 finally", x)

def outer(x):
    try:
        result = inner(x)
    except ZeroDivisionError:
        print("outer 捕获了异常")
        result = -1
    print("outer 的结果", result)

outer(2)
outer(0)
```
::: solution
对于 `outer(2)`：`inner` 输出 `inner 开始 2`，计算 `10 // 2 = 5` 并准备返回它，但 `finally` 先运行，输出 `inner 的 finally 2`；然后 `outer` 输出 `outer 的结果 5`。对于 `outer(0)`：先输出 `inner 开始 0`，然后 `10 // 0` 引发 `ZeroDivisionError`。`inner` 没有 `except`，但在异常离开 `inner` 之前，它的 `finally` 仍然会运行（输出 `inner 的 finally 0`）；`outer` 捕获异常，输出 `outer 捕获了异常`，把 `result` 设为$-1$，并输出 `outer 的结果 -1`。

输出：

```text
inner 开始 2
inner 的 finally 2
outer 的结果 5
inner 开始 0
inner 的 finally 0
outer 捕获了异常
outer 的结果 -1
```

无论函数是正常返回，还是有异常穿过它，`finally` 都会运行。
:::
:::

::: exercise 说明每一个问题 {level=3}
编写 `password_problems(pw)`，返回一个字符串列表，密码每违反一条规则就有一项：至少$10$个字符；至少一个数字；至少一个字母；没有空格。可以接受的密码得到空列表。然后写一个循环，不断询问密码，直到密码可以接受为止，每次都输出全部问题。在这里，为什么返回一个问题列表，比在遇到第一个问题时就引发异常更好？
::: solution
```python
def password_problems(pw):
    """返回一个列表，列出 pw 违反的密码规则。"""
    problems = []
    if len(pw) < 10:
        problems.append("至少使用 10 个字符")
    has_digit = False
    has_letter = False
    for ch in pw:
        if ch.isdigit():
            has_digit = True
        if ch.isalpha():
            has_letter = True
    if not has_digit:
        problems.append("要包含数字")
    if not has_letter:
        problems.append("要包含字母")
    if " " in pw:
        problems.append("不要使用空格")
    return problems

for pw in ["cat", "my long phrase", "tiger7lemon2"]:
    print(pw, password_problems(pw))
```

输出：

```text
cat ['至少使用 10 个字符', '要包含数字']
my long phrase ['要包含数字', '不要使用空格']
tiger7lemon2 []
```

于是循环就是：`pw = input("密码：")` / `while password_problems(pw):` / 输出每个问题 / 再次询问。在这里，坏的输入是*预料之中*的——用户在挑选密码时，这是正常情况——而且一次看到所有问题，比一个一个地改正对用户更有帮助。异常用于函数自己无法处理的情况；而一个验证函数，全部的工作就是找出问题，应当把这些问题作为结果报告出来。（现实中的密码规则是一项安全决策：长度比字符的混合更重要，而且许多服务现在会把密码与已经泄露的密码列表作比对。）
:::
:::
