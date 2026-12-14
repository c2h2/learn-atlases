游乐园的一个项目前立着告示牌：*身高至少120厘米，并且必须有票。*入口处的工作人员要为每位游客作出判断——可以还是不可以——方法是核对两件事。电影院根据年龄决定票价：幼儿免费，16岁以下和65岁以上票价较低，其他人买全价票。测验程序根据你的回答说“正确！”或“不太对”。

在 Scratch 里，你用 `如果 < > 那么` 和 `如果 < > 那么 … 否则` 积木作判断，把两头尖尖的条件积木（例如 `<(分数) > 10>`）放进空槽里。Python 也用同样的方式作判断，使用关键字 `if`、`elif` 和 `else`。本章我们学习怎样写出结果为真或假的条件，怎样在两条或更多的路径中选择，怎样用 `and`、`or` 和 `not` 组合条件，以及为什么一行开头的空格突然变得重要起来。

## 真或假 {#sec-boolean}

判断依赖于一个答案为“是”或“否”的问题。在 Python 里，这样的答案本身也是值。

::: definition 布尔值与比较运算 {#def-boolean}
**布尔值**（类型 `bool`）只有 `True`（真）和 `False`（假）两个（首字母大写）。**比较运算**比较两个值，得到一个布尔值：

| 运算符 | 含义 | 例子 | 值 |
|---|---|---|---|
| `==` | 等于 | `5 == 5.0` | `True` |
| `!=` | 不等于 | `4 != 4` | `False` |
| `<` | 小于 | `7 < 3` | `False` |
| `>` | 大于 | `7 > 3` | `True` |
| `<=` | 小于或等于 | `10 <= 10` | `True` |
| `>=` | 大于或等于 | `10 >= 11` | `False` |

**条件**是值为 `True` 或 `False` 的任何表达式。
:::

你可以在交互式命令行里试试比较运算，也可以把它们输出：

```python
print(7 > 3)
print("cat" == "Cat")
x = 3 < 4
print(x, type(x))
```

输出：

```text
True
False
True <class 'bool'>
```

`"cat" == "Cat"` 是 `False`，因为大写字母和小写字母是不同的字符。布尔值可以像其他值一样存进变量。字符串也可以用 `<` 和 `>` 比较；对于大小写一致的英文单词，这相当于按字母表顺序比较：`"apple" < "banana"` 是 `True`。但所有大写字母都排在所有小写字母前面，所以 `"Zebra" < "apple"` 也是 `True`；而字符串 `"10"` 小于 `"9"`，因为字符1排在9前面。比较数的时候，要把它们当作数来比较，不要当作字符串。

::: warning 一个等号还是两个？
`=` 和 `==` 完全不同。`x = 5` 是赋值：“x 变成5”。`x == 5` 是提问：“x 等于5吗？”在条件中写 `=` 是错误的：

```python
x = 5
if x = 5:
    print("five")
```

```text
  File "five.py", line 2
    if x = 5:
       ^^^^^
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
```

Python 的信息告诉你，你很可能想写的是什么。（`:=` 是一种高级的赋值，本课程不使用。）把 `==` 读作“等于吗？”，带着问号，区别就一直很清楚。
:::

## 只在满足条件时才做 {#sec-if}

::: definition if 语句 {#def-if}
**if 语句**

```text
if 条件:
    语句块
```

先算出条件的值。如果是 `True`，Python 执行**语句块**——下面缩进的那些行——然后继续执行它后面的内容。如果是 `False`，Python 跳过语句块。`if` 这一行必须以**冒号** `:` 结尾，语句块中的每一行都必须缩进同样的距离，通常是四个空格。
:::

::: example 天气提醒 {#ex-weather}
用户输入30时，这个程序输出什么？输入18时呢？

```python
temperature = int(input("气温（°C）： "))
if temperature > 25:
    print("天气真热！带点水。")
    print("再戴一顶遮阳帽。")
print("祝你今天愉快。")
```

::: solution
输入30时：

```text
气温（°C）： 30
天气真热！带点水。
再戴一顶遮阳帽。
祝你今天愉快。
```

输入18时：

```text
气温（°C）： 18
祝你今天愉快。
```

缩进的两行组成语句块，所以它们要么一起执行，要么都不执行。最后一行没有缩进，所以它在 `if` *之后*，不在 `if` 里面，每次都会执行。在 Scratch 里，缩进的行就是放进 `如果` 积木“嘴巴”里的积木，最后一行则是拼在它下面的积木。
:::
:::

Python 靠缩进来知道哪些行属于 `if`。在 Scratch 里，积木的形状显示了什么在里面；在 Python 里，由空格来表示。大多数编辑器在你输入以 `:` 结尾的一行并按下回车键之后，会自动缩进；Tab 键通常会插入四个空格。缺少缩进是一个错误：

```text
  File "five.py", line 3
    print("five")
    ^^^^^
IndentationError: expected an indented block after 'if' statement on line 2
```

（最后一行的意思是“第2行的 `if` 语句后面应该有一个缩进的语句块”。）

## 两条路径：else {#sec-else}

我们常常希望条件为真时做一件事，为假时做另一件事。

::: definition if … else {#def-else}
在

```text
if 条件:
    语句块_1
else:
    语句块_2
```

中，两个语句块恰好有一个会执行：条件为 `True` 时执行 `语句块_1`，为 `False` 时执行 `语句块_2`。`else` 自己没有条件，以冒号结尾，并与它的 `if` 对齐。
:::

::: example 奇数还是偶数 {#ex-odd-even}
编写程序，说出一个整数是奇数还是偶数。

::: solution
```python
number = int(input("整数： "))
if number % 2 == 0:
    print(number, "是偶数")
else:
    print(number, "是奇数")
```

```text
整数： 14
14 是偶数
```

```text
整数： 7
7 是奇数
```

条件中用到了 [[python-1/numbers-and-arithmetic]] 中的余数：偶数除以2，余数是0。每个整数不是偶数就是奇数，所以 `if … else` 涵盖了所有情况，没有遗漏。
:::
:::

用了 `if`，[[python-1/numbers-and-arithmetic]] 中的大巴问题就容易读多了：

```python
students = int(input("学生人数： "))
seats = 52
coaches = students // seats
if students % seats > 0:
    coaches = coaches + 1
print("需要的大巴数：", coaches)
```

```text
学生人数： 130
需要的大巴数： 3
```

“尽量坐满每辆大巴；如果还有人剩下，就再加一辆。”有104名学生时，余数是0，程序给出2。

::: quiz
下面的程序输出什么？

```python
n = 10
if n > 10:
    print("大")
else:
    print("小")
print("完成")
```
- [ ] 先 `大`，后 `完成`
- [x] 先 `小`，后 `完成`
- [ ] 只有 `完成`
- [ ] `大`、`小` 和 `完成`
::: solution
`10 > 10` 是 `False`（十并不*大于*十），所以执行 `else` 语句块，输出 `小`。`print("完成")` 没有缩进，所以不管判断的结果如何都会执行。如果条件是 `n >= 10`，输出就会是先 `大`，后 `完成`。
:::
:::

## 多条路径：elif {#sec-elif}

有时情况不止两种。测验成绩可以分为 A、B、C 或“还需努力”。Python 的 `elif`——“else if”（否则如果）的缩写——可以添加更多条件。

::: definition if … elif … else {#def-elif}
在

```text
if 条件_1:
    语句块_1
elif 条件_2:
    语句块_2
elif 条件_3:
    语句块_3
else:
    语句块_其他
```

中，Python **从上到下按顺序**检验各个条件。一旦有一个为 `True`，就执行它的语句块，并**跳过其余全部**。如果没有一个为 `True`，就执行 `else` 语句块。`elif` 部分可以有任意多个，`else` 部分可以省略（这时如果每个条件都为假，就什么也不执行）。
:::

::: theorem 最多执行一个分支 {#thm-one-branch}
在 `if … elif … else` 语句中，恰好执行一个语句块。没有 `else` 时，最多执行一个语句块。只有在上面的所有条件都为 `False` 时，才会检验某个条件。
:::

::: example 等级的分界 {#ex-grades}
80分及以上得 A，65–79分得 B，50–64分得 C，低于50分为“还需努力”。编写程序，并用成绩92、65、64和12来检查。

::: solution
```python
mark = int(input("成绩（满分100）： "))
if mark >= 80:
    grade = "A"
elif mark >= 65:
    grade = "B"
elif mark >= 50:
    grade = "C"
else:
    grade = "还需努力"
print("等级：", grade)
```

| 成绩 | `>= 80`？ | `>= 65`？ | `>= 50`？ | 等级 |
|---|---|---|---|---|
| 92 | True | （不检验） | （不检验） | A |
| 65 | False | True | （不检验） | B |
| 64 | False | False | True | C |
| 12 | False | False | False | 还需努力 |

第二个条件是 `mark >= 65`，而不是 `mark >= 65 and mark < 80`：检验到它的时候，我们已经知道成绩低于80，否则第一个分支就已经执行了。这些测试值是特意挑选的。65和64位于一个**边界**的两侧，如果把 `>=` 误写成 `>`，错误正是在这里暴露出来。
:::
:::

::: widget tracer
code: mark = int(input("Mark out of 100: ")) | if mark >= 80: |     grade = "A" | elif mark >= 65: |     grade = "B" | elif mark >= 50: |     grade = "C" | else: |     grade = "Not yet" | print("Grade:", grade)
inputs: 64
vars: mark; grade
caption: 这个图会输入64。单步执行，看高亮的行怎样跳动：每个 `if` 或 `elif` 行都会显示它的条件是 True 还是 False；第一个为 True 的条件让 Python 进入它的语句块，然后直接越过其他所有分支，来到 `print`。哪些行从来没有被高亮？（程序中的 Not yet 就是“还需努力”。）
:::

::: warning 条件的顺序很重要
下面是把条件的顺序颠倒过来的等级程序：

```python
if mark >= 50:
    grade = "C"
elif mark >= 65:
    grade = "B"
elif mark >= 80:
    grade = "A"
else:
    grade = "还需努力"
```

现在，92分只能得 C。第一个条件 `92 >= 50` 为真，所以执行第一个语句块，其余的条件根本不会检验。凡是50分及以上，全都是 C，而 A 和 B 的分支永远不可能执行。使用 `elif` 时，要把**最严格**的条件放在最前面，或者把每个条件写得不会与其他条件重叠。
:::

## 组合条件：and、or、not {#sec-and-or}

游乐园的规定同时需要两件事。Python 用三个**逻辑运算符**来连接条件。

::: definition and、or、not {#def-logic}
对于条件 `a` 和 `b`：

- 只有当 `a` 和 `b` **都**是 `True` 时，`a and b`（且）才是 `True`；
- 当两者中**至少有一个**是 `True` 时（包括两个都是），`a or b`（或）是 `True`；
- 当 `a` 是 `False` 时，`not a`（非）是 `True`；当 `a` 是 `True` 时，它是 `False`。
:::

`and` 和 `or` 的全部规律可以写进一张**真值表**，它列出了所有组合：

| `a` | `b` | `a and b` | `a or b` |
|---|---|---|---|
| False | False | False | False |
| False | True | False | True |
| True | False | False | True |
| True | True | True | True |

::: widget gates
circuit: Q = A AND B
labels: A=身高至少120厘米; B=有票; Q=可以乘坐
caption: 用逻辑门表示的乘坐规定。点按两个开关，试遍全部四种组合：只有两个开关都打开时灯才亮，这就是 `and` 的意思。下面的表与上面 `a and b` 那一列相同。想象告示牌上写的是“或者”：在哪几行中，灯的状态会改变？
:::

::: example 游乐项目与电影院 {#ex-and-or}
编写游乐园的检查程序，以及电影院的票价程序：5岁以下免费，16岁以下或65岁及以上4英镑，其他人7英镑。

::: solution
```python
height = int(input("身高（厘米）： "))
ticket = input("有票吗？（yes/no） ")
if height >= 120 and ticket == "yes":
    print("祝你玩得开心！")
else:
    print("抱歉，这次不行。")
```

```text
身高（厘米）： 130
有票吗？（yes/no） no
抱歉，这次不行。
```

```python
age = int(input("年龄： "))
if age < 5:
    price = 0
elif age < 16 or age >= 65:
    price = 4
else:
    price = 7
print(f"票价：£{price}")
```

对每一组人进行测试：年龄3、12、16、40和65分别得到£0、£4、£7、£7和£4。16岁是一个边界：`16 < 16` 为假，`16 >= 65` 也为假，所以16岁的人买全价票，与规定相符。注意，`and` 和 `or` 的每一边都是一个完整的比较式。
:::
:::

::: warning `or` 的每一边都需要完整的比较式
这个程序说绿色（green）是原色（这里指颜料的三原色红 red、黄 yellow、蓝 blue）：

```python
colour = "green"
if colour == "red" or "blue":
    print("是原色！")
```

```text
是原色！
```

在日常语言里，“如果颜色是红或者蓝”说得通。Python 却把它读作 `(colour == "red") or ("blue")`。第一部分是 `False`；第二部分是单独一个字符串 `"blue"`，而 Python 把任何非空字符串都当作真。所以这个条件永远为真。每一边都要写完整的比较式：`if colour == "red" or colour == "blue":`。
:::

条件还可以进一步组合，并用括号把意思表达清楚。能被4整除的年份是**闰年**，但整百的年份除外，而整百年份中能被400整除的又是闰年：

```python
year = int(input("年份： "))
if year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):
    print(year, "是闰年")
else:
    print(year, "不是闰年")
```

对于1900、2000、2024和2026，程序分别给出：不是闰年，是闰年，是闰年，不是闰年。1900能被100整除，但不能被400整除；2000能被400整除。

::: quiz
当 `age = 15`、`member = False` 时，哪个条件是 `True`？
- [ ] `age >= 16 and member`
- [x] `age < 16 or member`
- [ ] `not (age < 16)`
- [ ] `age >= 16 or member`
::: solution
`age < 16` 是 `True`，所以 `age < 16 or member` 是 `True`（对 `or` 来说，一边为真就够了）。第一个需要两边都为真；`not (age < 16)` 就是 `not True`，即 `False`；最后一个的两边都是 `False`。
:::
:::

## 判断里面的判断 {#sec-nested}

`if` 的语句块里可以再包含一个 `if`。这叫作**嵌套**，每深入一层，就多缩进四个空格。

```python
age = 13
has_permission = True
if age >= 13:
    if has_permission:
        print("你可以加入俱乐部。")
    else:
        print("请先征得家长或监护人同意。")
else:
    print("俱乐部面向13岁及以上的人。")
```

输出：

```text
你可以加入俱乐部。
```

只有外层条件为真时，才会执行到内层的 `if`。注意 `if has_permission:`——因为 `has_permission` 本身已经是 `True` 或 `False`，所以不需要写 `== True`。当第二个问题只有在回答了第一个问题之后才有意义时，嵌套很有用；但嵌套太深会很难读，用 `and` 或 `elif` 往往能以更少的层次表达同样的意思。

::: algorithm 规划一个判断 {#alg-decision}
```text
1. 列出程序必须处理的每一种情况，以及每种情况下该做什么。
2. 找出各种情况之间的边界（16、65、120 厘米……），
   并确定每个边界值属于哪一边：用 < 还是 <=？
3. 先写最具体或最严格的条件，
   再用 elif 写其他各种情况，用 else 表示“其余一切”。
4. 用每种情况内部的一个值，
   以及每个边界上和边界旁边的值来测试。
```
:::

::: example 对一个数玩 FizzBuzz {#ex-fizzbuzz}
FizzBuzz 是一种报数游戏：遇到3的倍数说“Fizz”，遇到5的倍数说“Buzz”，同时是两者的倍数说“FizzBuzz”，其他情况说出这个数本身。为一个数编写程序。

::: solution
```python
n = int(input("数： "))
if n % 3 == 0 and n % 5 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)
```

对于15、9、10和7，它分别输出 `FizzBuzz`、`Fizz`、`Buzz` 和 `7`。“两者都是”的情况必须放在最前面：如果先检验 `n % 3 == 0`，15就会输出 `Fizz`，永远到不了 FizzBuzz 分支。这又是前面关于顺序的警告，只是换成了一个有名的例子。有了循环（[[python-1/for-loops-and-range]]），程序就能玩完整个游戏。
:::
:::

::: history
`True` 和 `False` 这两个值被称为布尔值，得名于乔治·布尔（George Boole），一位在爱尔兰科克工作的英国数学家。他在1854年出版的《思维规律的研究》（*An Investigation of the Laws of Thought*）一书中说明，含有“且”“或”“非”的推理可以像代数一样书写和计算。在此后的八十年里，这似乎只是一项纯粹的数学。后来，在1937年，麻省理工学院的学生克劳德·香农（Claude Shannon）在硕士论文中证明，由电气开关组成的电路，其表现与布尔代数完全一致——这就是逻辑门背后的思想，而每台计算机都是由逻辑门构成的。你可以在 [[logic-and-decisions]] 和 [[computer-hardware]] 中进一步了解。
:::

## 自己试一试

编写一个“你是哪种动物？”测验，包含三个问题，例如“你更喜欢白天还是夜晚？”“陆地还是水里？”“大还是小？”。把每个回答存进变量，用 `.strip().lower()` 清理一下。然后用 `if`、`elif` 和 `and` 为每种组合选一种动物——夜晚、陆地、小，是猫头鹰；白天、水里、大，是鲸；等等——再用一个 `else` 处理程序不理解的回答。

在写代码之前，先用上面的算法作规划。回答一共有多少种组合？（三个问题各有两种选择，共 $2 \times 2 \times 2 = 8$ 种。）你打算给每种组合一种单独的动物，还是把一些组合归在一起？把规划写成一张表，再把每一行变成一个分支。最后，测试全部八种组合，以及至少一个荒唐的回答，并在表中逐个打勾。如果某种组合得到了错误的动物，先检查条件的顺序：可能是前面一个较宽松的条件把它截住了。

想要更大的挑战，可以不作一次性的判断，而是记分：开始时 `night_points = 0`，每有一个“偏向夜晚”的回答就加1，然后把总分与一个分界值比较，选出动物。网上许多性格测验其实就是这样做的。

## 接下来学什么

有了判断，程序就能对输入作出反应。在 [[python-1/while-loops]] 中，由条件决定是否重复，这样程序就能反复询问，直到回答有效，或者一直玩下去，直到玩家没有命了。条件还可以筛选数据：[[python-1/lists]] 会数出通过检验的元素个数。`and`、`or` 和 `not` 的逻辑，在 [[logic-and-decisions]] 中用真值表和逻辑门来探究；在边界处选好测试值，则是 [[python-2/testing-your-code]] 的重要内容。

::: summary
- **条件**的值是 `True` 或 `False`。比较运算符有 `==`、`!=`、`<`、`>`、`<=`、`>=`。不要把 `==`（等于吗？）与 `=`（变成）混淆。
- `if condition:` 只在条件为真时执行缩进的语句块。冒号和**缩进**（四个空格）必不可少；语句块之后没有缩进的行总会执行。
- `else:` 给出第二条路径；两个语句块中恰好执行一个。
- `elif` 添加更多情况。条件**从上到下**检验，只执行第一个为真的——所以顺序很重要。
- `and` 需要两边都为真，`or` 至少需要一边为真，`not` 取相反的结果。每一边都必须是完整的比较式：`colour == "red" or colour == "blue"`。
- 先规划各种情况和边界，再用每个边界上和边界旁边的值来测试。
:::

## 习题

::: exercise 真还是假？ {level=1}
给出下面每个式子的值：`3 == 3.0`、`"a" < "b"`、`10 != 10`、`not (5 > 2)`、`"Yes" == "yes"`。

::: solution
`True`、`True`、`False`、`False`、`False`。整数3与浮点数3.0的值相等；`a` 排在 `b` 前面；10等于10，所以“不等于”为假；`5 > 2` 为真，所以加上 `not` 就为假；大写 Y 与小写 y 不同。
:::
:::

::: exercise 预测输出 {level=1}
用户输入7时，这个程序输出什么？输入15时呢？

```python
n = int(input("数： "))
if n > 10:
    print("大于十")
    print("真是个大数！")
else:
    print("小于或等于十")
print("谢谢")
```

::: solution
输入7时：先 `小于或等于十`，后 `谢谢`。输入15时：`大于十`、`真是个大数！`，然后 `谢谢`。两个缩进的行都属于 `if` 语句块；`谢谢` 在 `if … else` 外面，每次都会输出。
:::
:::

::: exercise 三个错误 {level=1}
找出并改正这个程序中的三个错误。

```python
score = int(input("得分： "))
if score = 100
print("满分！")
```

::: solution
第2行用了 `=` 而不是 `==`，而且末尾缺少冒号。第3行必须缩进，才能在 `if` 里面。改正后：

```python
score = int(input("得分： "))
if score == 100:
    print("满分！")
```
:::
:::

::: exercise 原色的错误 {level=2}
解释为什么这个程序对绿色（green）也输出“是原色！”，并加以改正，使它只对红（red）、黄（yellow）、蓝（blue）输出这句话。

```python
colour = "green"
if colour == "red" or "blue":
    print("是原色！")
```

::: solution
Python 把条件读作 `(colour == "red") or "blue"`。右边只是字符串 `"blue"`，它不是空的，所以算作真，于是整个条件永远为真。改正：

```python
if colour == "red" or colour == "yellow" or colour == "blue":
    print("是原色！")
```

（[[python-1/lists]] 会讲到另一种写法：`if colour in ["red", "yellow", "blue"]:`。）
:::
:::

::: exercise 哪个等级？ {level=2}
在 [[#ex-grades]] 的等级程序中，成绩80、79、50和49各得什么等级？如果第一个条件是 `mark > 80`，80分会得到什么？

::: solution
80得 A（`80 >= 80` 为真），79得 B，50得 C，49是“还需努力”。如果写成 `mark > 80`，恰好80分就通不过第一次检验，得到 B——这是一个边界错误，只有用80这个测试值本身才能发现。
:::
:::

::: exercise 运费 {level=2 check="36.99"}
一家网上商店的运费是：订单不足20英镑，收3.99英镑；订单从20英镑到50英镑（不含50英镑），收1.99英镑；订单达到50英镑，免运费。会员从不付运费。编写程序，询问订单总额以及顾客是不是会员，输出运费和应付金额。非会员下了一个35英镑的订单，一共要付多少？（输入以英镑为单位的金额。）

::: solution
```python
total = float(input("订单总额（£）： "))
member = input("是会员吗？（yes/no） ")
if member == "yes" or total >= 50:
    delivery = 0
elif total >= 20:
    delivery = 1.99
else:
    delivery = 3.99
print(f"运费：£{delivery:.2f}")
print(f"应付：£{total + delivery:.2f}")
```

```text
订单总额（£）： 35
是会员吗？（yes/no） no
运费：£1.99
应付：£36.99
```

免运费的情况放在最前面，用 `or` 连接。检验到 `elif` 时，我们已经知道总额低于50英镑，所以写 `total >= 20` 就够了。值得一试的测试值有：19.99、20、49.99、50，以及一个下小额订单的会员。
:::
:::

::: exercise 三个数中最大的 {level=3}
不用 `max`，编写程序，询问三个数并输出最大的一个。用 (4, 9, 2)、(7, 7, 3)、(1, 2, 3) 和 (5, 5, 5) 测试。

::: solution
```python
a = int(input("第一个： "))
b = int(input("第二个： "))
c = int(input("第三个： "))
if a >= b and a >= c:
    largest = a
elif b >= c:
    largest = b
else:
    largest = c
print("最大的是：", largest)
```

四次测试分别得到9、7、3和5。如果 `a` 不小于另外两个数，它就是最大的。否则，`b` 和 `c` 中有一个大于 `a`，所以最大的就是这两个数中较大的那个——因此 `elif` 只需要比较 `b` 与 `c`。相等的情况也处理好了：对于 (7, 7, 3)，第一个条件为真，因为 `7 >= 7`；对于 (5, 5, 5)，每个比较都为真，所以执行第一个分支，输出5。一组好的测试总要包含相等的值，因为 `>` 与 `>=` 的差别就在这里表现出来。
:::
:::

::: exercise 一道测验题 {level=3}
编写程序，提问“法国的首都是哪里？（用英文回答）”，无论用户怎样输入 `Paris`（巴黎）都接受——`paris`、`PARIS`，或者前后带有空格。如果回答错误，要说出正确答案。提示：使用 [[python-1/strings]] 中的字符串方法。

::: solution
```python
answer = input("法国的首都是哪里？（用英文回答） ")
if answer.strip().lower() == "paris":
    print("正确！")
else:
    print("不太对：应该是 Paris。")
```

```text
法国的首都是哪里？（用英文回答）   PARIS 
正确！
```

`strip()` 去掉两端的空格，`lower()` 把每个字母变成小写，所以在比较之前，各种写法都变成了 `"paris"`。像这样先清理输入再比较，是一个常见而有用的习惯。
:::
:::
