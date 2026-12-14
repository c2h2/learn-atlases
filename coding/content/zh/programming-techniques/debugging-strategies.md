你的程序本应算出一名体操运动员的得分：去掉裁判打出的最高分和最低分之后，求其余分数的平均值。你用五个分数试了一下，它输出$73.3$。正确答案是$60$。你看了看代码，觉得没什么问题。你把 `range(1, len(marks) - 1)` 改成 `range(0, len(marks) - 1)`，只是想看看会怎样。现在它输出了别的数，还是不对。你改了回来，又在另一处加了个 `- 1`，二十分钟之后，你的程序又多了三处新错误，而你完全不知道是哪次修改造成了什么。

每个写程序的人都有过这样的夜晚。程序有错误，并不说明你不擅长编程；这是编程中正常的一部分，专业程序员也要花很大一部分时间来找错误。有经验的程序员与众不同的地方，不在于犯的错误更少，而在于他们**系统地**找错误：他们把错误看作一个有证据的谜题，对原因作出准确的猜测，再检验这个猜测，而不是随便乱改、听天由命。这一章就讲这种方法，以及支持它的各种工具：回溯信息、跟踪表、位置恰当的输出、断言、对半缩小范围，以及调试器。

## 找错误的方法 {#sec-method}

::: definition 错误、故障现象和缺陷 {#def-bug}
**故障现象**（failure）是你观察到的东西：程序崩溃、输出错误的答案，或者永远不结束。**缺陷**（fault，也就是 **bug**）是代码中造成它的那个失误。**调试**就是从故障现象找到缺陷并把它消除的过程。
:::

这个区别很重要，因为故障现象和缺陷常常相隔很远：第12行算出的一个错误的值，也许直到第80行被用作除数、被输出或被用作索引时，才引起看得见的麻烦。调试就像侦探工作：从故障现象出现的地方出发，循着证据往回追，一直追到缺陷所在的地方。

::: algorithm 系统地调试 {#alg-debugging}
```text
1. 复现    找一个每次都能让故障出现的小输入，把它写下来。
2. 观察    阅读错误信息和回溯信息，或者把实际输出与预期输出相比较。
           准确地记下哪里不对。
3. 假设    作出准确的猜测：“缺陷在 X，因为 Y”。
4. 检验    收集支持或反对这个猜测的证据：跟踪表、一条 print、一个断言、
           调试器，或者更小的输入。先不要改动别的任何东西。
5. 如果证据推翻了猜测，就带着新了解到的情况回到第 3 步。
6. 改正    作一处能消除缺陷的修改。
7. 核对    重新运行出错的输入，再运行以前的全部测试，检查改正是否有效、
           有没有弄坏别的东西。把出错的输入保留下来，作为新的测试。
```
:::

最重要的规则藏在第4步里：**一次只改一处，而且要在知道为什么之后才改**。没有理由的修改不是改正；即使症状消失了，你也不知道缺陷是已经消除了，还是只是被掩盖了。

::: example 一步一步地追查错误答案 {#ex-gymnast}
调试本章开头的体操程序。

```python
def average_without_extremes(marks):
    """去掉一个最高分和一个最低分之后，返回 marks 的平均值。"""
    total = 0
    for i in range(1, len(marks) - 1):
        total = total + marks[i]
    return total / (len(marks) - 2)

print(average_without_extremes([40, 90, 70, 60, 50]))
```
::: solution
**复现和观察。** 输出：

```text
73.33333333333333
```

预期：去掉$90$和$40$，剩下$70, 60, 50$，平均值是$60$。

**假设。** $73.3$是$220 / 3$，而$90 + 70 + 60 = 220$。所以，被求平均的三个分数是$90$、$70$、$60$——也就是*位置*$1$、$2$、$3$上的分数。猜测：循环去掉的是*列表*中的第一个和最后一个分数，而不是最高分和最低分。

**检验。** 循环的跟踪表证实了这一点：`i` 依次取$1, 2, 3$，`marks[i]` 是$90, 70, 60$。而第二个测试 `[40, 60, 70, 50, 90]` 的最高分和最低分恰好在两端，它给出正确答案$60.0$——这就解释了为什么第一次试的时候程序“能用”。

**改正。** 只有先把列表排好序，这个循环才是对的：

```python
def average_without_extremes(marks):
    """去掉一个最高分和一个最低分之后，返回 marks 的平均值。"""
    ordered = sorted(marks)
    total = 0
    for i in range(1, len(ordered) - 1):
        total = total + ordered[i]
    return total / (len(ordered) - 2)

print(average_without_extremes([40, 90, 70, 60, 50]))
print(average_without_extremes([40, 60, 70, 50, 90]))
```

输出：

```text
60.0
60.0
```

**核对。** 现在两个输入都得到$60$；我们把 `[40, 90, 70, 60, 50]` 保留下来作为测试，因为正是它暴露了错误。（这个函数仍然需要至少三个分数——这是应当写进文档字符串的前置条件。）
:::
:::

## 阅读错误信息 {#sec-tracebacks}

当故障现象是崩溃时，Python 会送你一份礼物：回溯信息，它写明了异常的名称、异常的信息，以及通向那里的一连串调用（[[programming-techniques/error-handling#ex-traceback]]）。要从**最下面**读起：最后一行说的是出了*什么*问题；上面一行说的是出在*哪里*；再往上的各行说的是*程序怎样走到那里*。如果最下面的几个栈帧在某个库里面（不是你写的文件），就往上找到*你的*代码中的最后一个栈帧：缺陷几乎总是在那里。

信息本身通常就指向原因。下面是最常见的一些信息，以及最常引起它们的缺陷：

| 信息 | 常见的缺陷 |
|---|---|
| `NameError: name 'totl' is not defined` | 名字拼错了，或者变量在赋值之前、在它的函数之外被使用 |
| `TypeError: can only concatenate str (not "int") to str` | 把文字与数连接：使用 `str(n)` 或 f 字符串 |
| `TypeError: 'NoneType' object is not subscriptable` | 函数只输出而不返回，或者使用了像 `.sort()` 这样返回 `None` 的方法 |
| `IndexError: list index out of range` | “差一”错误：循环到 `len(xs)` 而不是 `len(xs) - 1`，或者列表是空的 |
| `KeyError: 'Year 12'` | 这个键从未添加过，或者拼写、大小写不同 |
| `ValueError: invalid literal for int()` | 意料之外的输入：空行、空格、小数点 |
| `IndentationError` / `SyntaxError` | 漏掉冒号或括号，或者缩进混乱；真正的失误常常在所报告的那一行的*前一行* |
| `RecursionError: maximum recursion depth exceeded` | 递归函数缺少递归出口，或者永远到不了递归出口 |

::: example 一个 KeyError {#ex-keyerror}
这个程序统计每个班有多少名学生。阅读错误信息，找出缺陷。

```python
forms = ["10A", "10B", "10A", "10C", "10B", "10A"]
counts = {}
for f in forms:
    counts[f] = counts[f] + 1
print(counts)
```
::: solution
输出：

```text
Traceback (most recent call last):
  ...
    counts[f] = counts[f] + 1
KeyError: '10A'
```

出错的那一行要读取 `counts[f]` 再加一，但第一次遇到某个班时，它还不在字典里，所以没有东西可读。缺陷是漏掉了*第一次*的情况，而不是键写错了。改正：

```python
forms = ["10A", "10B", "10A", "10C", "10B", "10A"]
counts = {}
for f in forms:
    if f not in counts:
        counts[f] = 0
    counts[f] = counts[f] + 1
print(counts)
```

输出：

```text
{'10A': 3, '10B': 2, '10C': 1}
```

（`counts[f] = counts.get(f, 0) + 1` 用一行就能做到同样的事。）
:::
:::

## 逻辑错误与跟踪表 {#sec-trace}

逻辑错误不给出任何信息：程序照常运行，却给出错误的答案，或者只对某些输入给出正确的答案。这时的主要工具，是逐行弄清程序*实际上*做了什么，再与它*应当*做什么相比较。**跟踪表**为每个变量（以及输出）设一列，每一步占一行；亲手填写它，会迫使你像计算机那样去读每一行，而不是按你本来的意思去读。

::: example 数元音字母 {#ex-vowels}
`count_vowels("banana")` 正确地返回$3$，但有用户报告说 `count_vowels("apple")` 返回$1$。（元音字母是 a、e、i、o、u。）用跟踪表找出缺陷。

```python
def count_vowels(text):
    count = 0
    for i in range(1, len(text)):
        if text[i] in "aeiou":
            count = count + 1
    return count

print(count_vowels("banana"), count_vowels("apple"), count_vowels("orange"))
```
::: solution
输出：

```text
3 1 2
```

预期的答案是$3$、$2$和$3$。跟踪 `"apple"`：

| `i` | `text[i]` | 是元音字母吗？ | `count` |
|---|---|---|---|
| | | | 0 |
| 1 | `p` | 否 | 0 |
| 2 | `p` | 否 | 0 |
| 3 | `l` | 否 | 0 |
| 4 | `e` | 是 | 1 |

第一个字母，也就是索引$0$处的 `a`，从来没有被看过：`range(1, len(text))` 从$1$开始。像 `"banana"` 这样以辅音字母开头的单词会掩盖这个错误，所以第一个测试才会通过。改正：`range(len(text))`——更好的是，用 `for ch in text:` 直接遍历各个字母，这样就不可能差一了。
:::
:::

跟踪器会替你做记录。单步运行它，看着跟踪表一行行建立起来。

::: widget tracer
code: text = "apple" | count = 0 | for i in range(1, len(text)): |     if text[i] in "aeiou": |         count = count + 1 | print(count)
vars: i; count
caption: 对“apple”运行有错的循环。`i` 的第一个值是1，所以索引0处的“a”被跳过，答案是1而不是2。想象把范围改成 `range(len(text))`，先预测新的跟踪表，再在你的编辑器中检查。
:::

::: warning “差一”错误
循环多运行一次或少运行一次，索引大了一或小了一，这样的错误非常常见，所以有了专门的名字。在 Python 中，要记住：`range(a, b)` 包括 `a`，但在 `b` **之前就停止**；列表 `xs` 的最后一个索引是 `len(xs) - 1`；`xs[1:]` 去掉的是*第一*项。当你写一个带索引的循环时，用手工检查第一次和最后一次循环：`i` 是多少？那是你想要的项吗？更好的办法是：不需要索引时，就直接遍历各项（`for x in xs`）。
:::

永不停止的循环也是一种逻辑错误。程序不会崩溃，只是永远运行下去（用 **Ctrl+C** 停止它，这会引发 `KeyboardInterrupt`，并显示回溯信息，说明它运行到了哪里）。要问的问题是：*哪个变量最终应当使条件变为假？它做到了吗？*

::: widget tracer
code: n = 10 | steps = 0 | while n != 0: |     n = n - 3 |     steps = steps + 1 | print(steps)
vars: n; steps
maxsteps: 40
caption: 这个循环想每次减三，倒数到零。运行它：`n` 依次是10、7、4、1、−2……跳过了0，所以 `n != 0` 永远为真；跟踪器在40步之后让它停了下来。改正的办法是使用一个不可能被跨过的条件，`while n > 0:`——这与[[programming-techniques/recursion#sec-call-stack]]中递归出口的教训相同。
:::

## 让程序告诉你：输出和断言 {#sec-prints}

对于较长的程序，画出完整的跟踪表太费事了。不如让程序在选定的地方报告自己的情况。**调试输出**在你选定的时刻显示某个变量的值：

```python
print("调试：循环之后 total =", total, "count =", count)
```

有三个习惯能让调试输出有用得多。给每条输出加上说明，这样你就知道它是哪一行产生的。输出 `repr(x)`——或者使用 f 字符串的形式 `f"{x=}"`，它会输出变量名和值的 `repr`——这样就能区分字符串 `'7'` 与数 `7`，末尾的空格和换行也会显示出来。还有，错误改正之后，就删掉这些输出（或者把它们改成正式的日志）。

```python
name = "Ben \n"
mark = "7"
print(name, mark)
print(f"{name=} {mark=}")
```

输出：

```text
Ben 
 7
name='Ben \n' mark='7'
```

第一条输出把两个问题都掩盖了；第二条立刻显示出：`name` 的末尾有一个空格和一个换行，而 `mark` 是字符串。

调试输出把一个值显示给你，对不对由你来判断。**断言**则说明这个值*应当*是什么，一旦不是，就立刻让程序停止。

::: definition 断言 {#def-assert}
语句 `assert condition, message` 检查 `condition` 是否为真。如果为真，什么也不发生。如果为假，Python 就引发带有这条信息的 `AssertionError`。断言把程序员认为在那个地方总是成立的一个假设——一个前置条件、一个后置条件，或者每次循环时都成立的一个事实——记录下来，并在程序运行时检查它。
:::

```python
def mean(numbers):
    assert len(numbers) > 0, "mean() 至少需要一个数"
    return sum(numbers) / len(numbers)

print(mean([3, 4, 8]))
print(mean([]))
```

输出：

```text
5.0
Traceback (most recent call last):
  ...
AssertionError: mean() 至少需要一个数
```

断言能在**靠近缺陷发生的地方**抓住它。如果没有断言，空列表就会引起 `ZeroDivisionError`——或者，如果函数不做除法，就会得到一个错误的值，它可能在程序中四处传递，在很远的地方引起故障。用断言写明你的假设，能把漫长的追查变成短短的几步。

::: warning 断言用来发现程序错误，不是用来对付坏输入
断言检查的是那些只有当*程序*有错时才可能为假的事情。它们不是验证用户输入或文件内容的办法，因为那些东西即使程序没有错误也可能不对：对它们要用 `if` 和 `raise`（[[programming-techniques/error-handling#sec-raise]]）。原因之一是，Python 可以在关闭断言的情况下运行（`python3 -O`），这时所有的 `assert` 都会被跳过。另一个原因是信息：输入了 `-5` 的用户应当看到“请输入一个正数”，而不是 `AssertionError`。
:::

::: quiz
程序的其余部分传给某个函数的，应当总是排好序的列表。调试时，下面哪种检查方法最好？
- [ ] `if xs != sorted(xs): print("糟糕")`
- [x] `assert xs == sorted(xs), "应当是排好序的列表"`
- [ ] `try: ... except: pass`
- [ ] 询问用户列表是否排好了序。
::: solution
在这里，没有排好序的列表只能说明程序的别处有错误，而这正是断言的用途：它立刻停下来，并给出清楚的信息。输出很容易被忽略，还会让程序带着坏数据继续运行；光秃秃的 `except` 会掩盖错误；至于用户，这件事与他无关。
:::
:::

## 用对半法缩小范围 {#sec-halving}

当程序很长，而故障直到最后才出现时，问题就是缺陷在*哪里*。逐行检查很慢。不如使用二分查找（[[algorithms-1]]）的思想：在**中间**检查程序的状态。如果那里已经不对，缺陷就在前一半；如果那里仍然正确，缺陷就在后一半。每检查一次，要搜索的范围就减半。

::: algorithm 用对半法找出缺陷 {#alg-halving}
```text
范围 ← 整个程序（从一个已知正确的地方，到它出错的地方）
WHILE 范围超过几行
    在范围的中间选一个地方
    输出那里的各个值，或者用断言检查，与它们应有的值相比较
    IF 它们已经不对 THEN
        范围 ← 前一半
    ELSE
        范围 ← 后一半
    ENDIF
ENDWHILE
仔细阅读剩下的几行：缺陷就在其中。
```
:::

如果范围内有$n$行，最多大约需要检查$\log_2 n$次：$64$行的范围需要$6$次，$1000$行需要$10$次。同样的思想也适用于*输入*：如果一个500行的数据文件使程序出错，就试前250行，再试其中仍然出错的那一半，直到得到能显示错误的最小输入。它也适用于*历史*：如果程序上周还正常，今天却出错了，就测试两者中间的一个版本；版本控制系统有一个命令（`git bisect`），组织的正是这种查找（[[software-projects/version-control]]）。

::: example 对处理流程用对半法 {#ex-pipeline}
一个程序整理一列名字：去掉空格，变成小写，去掉重复，把首字母变成大写，按字母次序排序。输出的次序不对。用对半法找出有缺陷的步骤。

```python
raw = ["  asha ", "Ben", "chen", "BEN ", "dara", "asha"]

step1 = [name.strip() for name in raw]
step2 = [name.lower() for name in step1]
step3 = []
for name in step2:
    if name not in step3:
        step3.append(name)
step4 = [name.title() for name in step3]
step5 = sorted(step4, reverse=True)
print(step5)
print("第 3 步之后：", step3)
```
::: solution
输出：

```text
['Dara', 'Chen', 'Ben', 'Asha']
第 3 步之后： ['asha', 'ben', 'chen', 'dara']
```

最后的列表中名字都对，但次序相反。一共有五步；我们在中间，也就是第3步之后检查（第二条输出）。那里的列表是正确的：四个互不相同的小写名字。所以缺陷在第4–5步。再对半一次：第4步只改变大小写，而输出中的大小写是对的；所以缺陷在第5步，那里不应当有 `reverse=True`。两次检查就找到了它的位置，不必仔细阅读每一行。（在这里，我们用眼睛也能看出来——但在500行的程序上，同样的检查方法依然管用。）
:::
:::

## 调试器，以及向小黄鸭讲解 {#sec-debugger}

**调试器**是一种在你的控制下运行程序的工具。学校里使用的每一种 Python 编辑器——IDLE、Thonny、VS Code 等——都带有调试器（截至2026年）。主要的概念到处都一样：

- **断点**标记一行；程序正常运行，到达这一行时暂停；
- 暂停时，你可以看到每个变量的值（一张实时的跟踪表）以及调用栈；
- **单步跳过**（step over）运行当前行，并在下一行暂停；**单步进入**（step into）进入当前行所调用的函数内部；**继续**（continue）一直运行到下一个断点。

你也可以在程序的某一行写上 `breakpoint()`，启动 Python 内置的调试器 `pdb`；在 `(Pdb)` 提示符后面，`p total` 输出一个变量，`n` 单步跳过，`s` 单步进入，`c` 继续。调试器是观察程序最强大的方式，但它不能代替思考：设置断点，应当是因为你有一个要检验的假设，而不是指望碰巧注意到什么。

最后，还有一种完全不需要工具的方法。把代码一行一行地大声讲给别人听——如果身边没有人，就讲给书桌上的橡皮小黄鸭听。当你说“然后这个循环从一到文本的长度，所以它看的是……”时，你就不得不说清每一行实际上做了什么，而且常常说着说着就听出了错误。程序员把这叫作**小黄鸭调试法**，它管用的次数，多得让人觉得没有道理。

::: example 别名：两个名字，一个列表 {#ex-alias}
一个程序保存列表的原始次序，还保存一份排好序的副本；但是排序之后，“原始”的列表也变了。找出原因。

```python
original = [3, 1, 2]
ordered = original
ordered.sort()
ordered.append(9)
print(original)
```
::: solution
输出：

```text
[1, 2, 3, 9]
```

**假设：** `ordered = original` 并没有复制列表，而是让 `ordered` 成为*同一个*列表的第二个名字（[[python-2/lists-in-depth]]）。**检验：** `print(ordered is original)` 输出 `True`，证实了这一点。通过一个名字所作的每一处修改，通过另一个名字都能看到。**改正：** 制作一份真正的副本——`ordered = sorted(original)`（一个排好序的新列表），或者 `ordered = list(original)` 再对它排序。这个错误在它发生的那一行里是看不出来的，所以用 `is`（或者用调试器，它会显示两个名字指向同一个对象）来检验假设很有帮助。
:::
:::

::: history
1947年9月9日，机电式计算机哈佛 Mark II 的操作人员追查一个故障，发现原因是一只飞蛾卡在了一个继电器里。他们用胶带把飞蛾贴在工作日志上，并写道：“第一次真的找到了 bug（虫子）。”笑点在于，*bug* 早就是工程师用来指故障的词——托马斯·爱迪生（Thomas Edison）在19世纪70年代就用过它——而这本日志现在收藏在史密森学会的美国国家历史博物馆，成了关于调试最有名的故事；曾在 Mark II 团队工作的格蕾丝·霍珀（Grace Hopper）经常讲起它。两年后，在剑桥，莫里斯·威尔克斯（Maurice Wilkes）正在为 EDSAC 计算机编写最早的一批程序，他后来回忆说，他意识到自己余生的很大一部分时间将用来寻找自己程序中的错误。从那以后，程序员们都学到了同样的一课，而本章的每一种工具，都是为了缩短这段时间。
:::

## 接下来学什么

最好的错误，是在任何人运行程序之前就被你抓住的错误。下一章[[programming-techniques/testing-and-validation]]把你在调试时收集的出错输入变成自动测试，而[[programming-techniques/code-quality]]说明清楚的名字和小函数怎样使错误更少，也更容易找到。在课程项目中，你需要展示开发过程中测试和调试的证据（[[software-projects/testing-strategy]]），而对半法的思想会在[[software-projects/version-control]]中再次出现。

::: summary
- **故障现象**是症状；**缺陷**是代码中造成它的原因。调试时要循着证据从前者找到后者，而不是随便乱改。
- 方法：复现、观察、假设、检验、改正**一**处、核对——并把出错的输入保留下来作为测试。
- 从最下面开始读回溯信息：出了什么问题，出在哪里，程序怎样走到那里。常见的信息指向常见的缺陷。
- 对于逻辑错误，把代码实际做的事与它应当做的事相比较：使用**跟踪表**、带说明的输出（配合 `repr` 或 `f"{x=}"`）以及调试器。
- **断言**写明假设，一旦某个假设为假就让程序停止——它用来发现程序错误，不是用来验证输入。
- 无论是把代码、输入还是历史对半分，**对半法**都能用大约$\log_2 n$次检查找到缺陷。
- 留意“差一”错误、永不结束的循环，以及同一个列表的两个名字。把代码大声讲出来，常常就能发现错误。
:::

## 习题

::: exercise 阅读回溯信息 {level=1}
对于下面这份回溯信息，说出出了什么问题，在哪个函数的哪一行，以及是哪个调用通向那里的。

```text
Traceback (most recent call last):
  File "shop.py", line 14, in <module>
    print(receipt(basket))
  File "shop.py", line 9, in receipt
    total = total + price_of(item)
  File "shop.py", line 3, in price_of
    return prices[item]
KeyError: 'banana'
```
::: solution
**出了什么问题：** `KeyError: 'banana'`——字典 `prices` 中没有 `'banana'` 这一项。**哪里：** 第3行，在 `price_of` 中的 `return prices[item]`。**怎样走到那里：** 主程序（第14行）调用了 `receipt(basket)`，后者在第9行调用了 `price_of`，其中 `item` 等于 `'banana'`。缺陷很可能是购物篮里有一件价目表中没有的商品，或者拼写不同（例如 `'Banana'`）；也许应当改正数据，也许 `price_of` 应当引发一个更清楚的错误。
:::
:::

::: exercise 匹配错误信息 {level=1}
下面每种缺陷最可能产生哪种错误信息？(a) `for i in range(len(xs) + 1): print(xs[i])` (b) `print("总计：" + total)`，其中 `total` 是$12$ (c) `result = sorted_list.sort()`，后面跟着 `result[0]` (d) `int(input())`，而用户只按了回车键。
::: solution
(a) 在最后一次循环中，`i` 等于 `len(xs)`，出现 `IndexError: list index out of range`。(b) `TypeError: can only concatenate str (not "int") to str`。(c) `TypeError: 'NoneType' object is not subscriptable`，因为 `.sort()` 返回 `None`。(d) `ValueError: invalid literal for int() with base 10: ''`。
:::
:::

::: exercise 用跟踪找出错误 {level=1 check="2"}
这个函数本应数出及格（40分或以上）的分数有多少个。对 `[40, 39, 65, 40, 90]` 跟踪它，说出它返回什么，并改正它。（填写有错的函数返回的值。）

```python
def count_passes(marks):
    count = 0
    for m in marks:
        if m > 40:
            count = count + 1
    return count
```
::: solution
| `m` | `m > 40`？ | `count` |
|---|---|---|
| 40 | 否 | 0 |
| 39 | 否 | 0 |
| 65 | 是 | 1 |
| 40 | 否 | 1 |
| 90 | 是 | 2 |

它返回$2$，但有四个分数——$40$、$65$、$40$和$90$——是及格的。缺陷在于用了 `>`，而规格说明写的是“40分或以上”，应当是 `>=`；改了之后，函数返回$4$。这样的缺陷就藏在像恰好$40$这样的边界值处（[[programming-techniques/testing-and-validation]]）。
:::
:::

::: exercise 最后三项 {level=2}
这个函数本应返回列表最后 `k` 项的和，但 `last_sum([5, 1, 4, 2, 8], 3)` 返回$6$，而不是$14$。用跟踪表找出缺陷并改正它。

```python
def last_sum(xs, k):
    total = 0
    for i in range(len(xs) - k, len(xs) - 1):
        total = total + xs[i]
    return total
```
::: solution
由于 `len(xs)` $= 5$，`k` $= 3$，范围是 `range(2, 4)`，所以 `i` 取$2$和$3$：

| `i` | `xs[i]` | `total` |
|---|---|---|
| 2 | 4 | 4 |
| 3 | 2 | 6 |

最后一项，也就是索引$4$处的那一项，从来没有加进去，因为 `range` 本来就在终值*之前*停止：这个 `- 1` 是“差一”错误。改正：`range(len(xs) - k, len(xs))`，得到$4 + 2 + 8 = 14$。更简单的写法是 `return sum(xs[-k:])`，但要注意 `xs[-0:]` 是整个列表，所以 `k = 0` 时要小心。
:::
:::

::: exercise 边循环边删除 {level=2}
这个程序本应从列表中删除偶数。预测它的输出，解释原因，并改正它。

```python
xs = [2, 4, 6, 1, 8]
for x in xs:
    if x % 2 == 0:
        xs.remove(x)
print(xs)
```
::: solution
输出：

```text
[4, 1]
```

`for` 循环按位置走过列表，而 `remove` 会让后面的各项向左移。删除$2$（位置0）之后，$4$移到了位置0，但循环接着走到位置1，那里现在是$6$；所以$4$被跳过了。$6$被删除，$1$移到位置1，循环接着走到位置2，那里现在是$8$，于是删除它。循环结束时，$4$从来没有被检查过。**规则：** 遍历一个列表时，绝不要向它添加或从中删除项。改正：构造一个新列表，`xs = [x for x in xs if x % 2 != 0]`，得到 `[1]`。
:::
:::

::: exercise 添加断言 {level=2}
给这个函数添加断言，检查 (a) 它的前置条件，即 `low <= high`；(b) 一个后置条件，即结果在 `low` 与 `high` 之间。然后说明，把 `low` 和 `high` 弄反的调用会被抓住。

```python
def clamp(x, low, high):
    """返回 x；如果它在 low..high 之外，就把它移到这个范围内。"""
    if x < low:
        return low
    if x > high:
        return high
    return x
```
::: solution
```python
def clamp(x, low, high):
    """返回 x；如果它在 low..high 之外，就把它移到这个范围内。"""
    assert low <= high, "clamp：low 不能大于 high"
    if x < low:
        result = low
    elif x > high:
        result = high
    else:
        result = x
    assert low <= result <= high
    return result

print(clamp(15, 0, 10), clamp(-3, 0, 10), clamp(4, 0, 10))
print(clamp(5, 10, 0))
```

输出：

```text
10 0 4
Traceback (most recent call last):
  ...
AssertionError: clamp：low 不能大于 high
```

要检查后置条件，函数就必须只有一个出口，所以三个 `return` 合并成了一个，结果存放在一个变量中。如果没有第一个断言，`clamp(5, 10, 0)` 就会悄悄地返回$10$——这是由调用者中的错误造成的错误答案，要到很久以后才会被发现。
:::
:::

::: exercise 永不结束的循环 {level=2}
这个程序本应输出$1000$（用 `//`）减半多少次才到$1$，但它永远不结束。找出缺陷并改正它。

```python
n = 1000
halvings = 0
while n != 1:
    n // 2
    halvings = halvings + 1
print(halvings)
```
::: solution
哪个变量应当使 `n != 1` 变为假？是 `n`。它变了吗？没有：`n // 2` 这一行*计算*出 `n` 的一半，然后把结果丢掉了。把一个表达式单独写成一行并不算错误，所以 Python 什么也不说。改正：`n = n // 2`。这样$n$依次是$1000, 500, 250, 125, 62, 31, 15, 7, 3, 1$，程序输出 `9`。使用调试器，或者在循环里输出 `n`，立刻就能看出 `n` 一直是$1000$。
:::
:::

::: exercise 要检查多少次？ {level=3 check="6"}
一个$64$行的程序，在第0行是正确的，在第64行是错误的。你用对半法寻找有缺陷的行，每次检查都能告诉你，在某一行之后程序的状态是对还是错。你最多可能需要检查多少次？$1000$行呢？编写一个函数，对给定的缺陷行模拟这种查找，并数出检查次数。（填写64行时的次数。）
::: solution
每次检查都使范围减半：$64 \to 32 \to 16 \to 8 \to 4 \to 2 \to 1$，所以**6**次检查总是够的，因为$2^6 = 64$。对于$1000$行，$2^{10} = 1024 \ge 1000$，所以最多$10$次。

```python
def find_fault(n_lines, faulty_line):
    """把 1..n_lines 反复对半分，找出 faulty_line；返回 (找到的行, 检查次数)。"""
    lo, hi, checks = 1, n_lines, 0
    while lo < hi:
        mid = (lo + hi) // 2
        checks = checks + 1
        if mid >= faulty_line:     # 第 mid 行之后的状态已经不对
            hi = mid
        else:
            lo = mid + 1
    return lo, checks

print(find_fault(64, 1), find_fault(64, 17), find_fault(64, 64))
print(find_fault(1000, 377))
```

输出：

```text
(1, 6) (17, 6) (64, 6)
(377, 10)
```

循环的不变式是“有缺陷的行在 `lo` 与 `hi` 之间”：它在开始时成立，每次检查之后也保持成立。当 `lo == hi` 时循环结束，所以找到了那一行。
:::
:::

::: exercise 一次完整的调查 {level=3}
这个函数本应返回列表中第二大的*不同的*值（所以 `second_largest([4, 9, 9, 2])` 是$4$）。至少用四个精心挑选的输入测试它，找出每一处缺陷并改正。写出你的假设。

```python
def second_largest(xs):
    largest = xs[0]
    second = xs[0]
    for x in xs:
        if x > largest:
            second = largest
            largest = x
    return second
```
::: solution
对有错的版本所作的测试及其结果：

```python
for xs in [[1, 5, 3], [4, 9, 9, 2], [9, 4, 2], [3, 1, 2]]:
    print(xs, second_largest(xs))
```

输出：

```text
[1, 5, 3] 1
[4, 9, 9, 2] 4
[9, 4, 2] 9
[3, 1, 2] 3
```

预期：$3$、$4$、$4$、$2$。只有一个是对的。**假设1：** 只有出现新的最大值时，`second` 才会改变，所以介于 `second` 与 `largest` 之间的值（例如 `[1, 5, 3]` 中的$3$）从来没有被记录下来。**假设2：** 两者都从 `xs[0]` 开始，意味着如果第一项就是最大值（`[9, 4, 2]`），`second` 就会一直等于它。通过跟踪，两个假设都得到了证实。改正：让 `second` 开始时表示“还没有”，在两种情况下都更新它，并忽略与最大值相等的值。

```python
def second_largest(xs):
    """返回第二大的不同的值；如果没有，就返回 None。"""
    largest = None
    second = None
    for x in xs:
        if largest is None or x > largest:
            second = largest
            largest = x
        elif x != largest and (second is None or x > second):
            second = x
    return second

for xs in [[1, 5, 3], [4, 9, 9, 2], [9, 4, 2], [3, 1, 2], [7, 7]]:
    print(xs, second_largest(xs))
```

输出：

```text
[1, 5, 3] 3
[4, 9, 9, 2] 4
[9, 4, 2] 4
[3, 1, 2] 2
[7, 7] None
```

选择这些测试，是为了让最大值分别处在最前面、中间和最后面，并包括最大值重复的列表，以及没有第二大值的列表。只用一个测试，是不可能把两处缺陷都找出来的。
:::
:::
