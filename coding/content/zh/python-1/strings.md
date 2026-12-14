一个游戏网站希望用每个新玩家的姓名生成用户名：名字的前三个字母，姓的前三个字母，再加上整个姓名的字母个数。Grace Hopper（格蕾丝·霍珀）就变成 `grahop11`。一个人用铅笔就能算出来，但网站每天有几千名新玩家，就需要一个程序——这个程序必须把文字拆开，量出它的长度，把它变成小写，再把各部分重新粘在一起。

程序中的文字叫作**字符串**，从第一章起你就一直在输出字符串。本章我们来看看字符串的内部。我们将把字符串连接起来，重复它们，量出它们的长度，按位置取出单个字符和切片，改变大小写，以及在字符串与数之间转换——初学者的许多错误就出在这里。

## 什么是字符串 {#sec-what-string}

::: definition 字符串 {#def-string}
**字符串**（类型 `str`）是按固定顺序排列的一串字符——字母、数字、空格、标点和其他符号。在程序中，字符串写在一对相同的引号之间：`"hello"` 或 `'hello'`。引号不是字符串的一部分。一个字符也没有的字符串 `""` 叫作**空字符串**。
:::

两种引号都可以用，当文字本身含有引号时，这就很方便：

```python
print('She said "hi"')
print("It's raining")
print("第一行\n第二行")
```

输出：

```text
She said "hi"
It's raining
第一行
第二行
```

第三行含有 `\n`，即一个反斜杠后面跟着 `n`。在字符串里，这一对字符表示**换行**：它后面的文字输出在下一行。以反斜杠开头的这类组合叫作**转义序列**；你经常需要用到的只有 `\n`。

请记住 [[python-1/variables-and-values]] 中讲过的：引号里的值是文字，哪怕它看上去像一个数。`"12"` 是由两个字符组成的字符串，即数字1和数字2；它不是“十二”这个数。

## 连接与重复 {#sec-join}

你在算术中已经认识的两个运算符，也可以用于字符串，但含义不同。

::: definition 连接与重复 {#def-concat}
对于字符串 `a` 和 `b`，`a + b` 是一个新的字符串，由 `a` 的字符后面接上 `b` 的字符组成；这叫作**连接**（拼接）。对于字符串 `s` 和整数 `n`，`s * n` 是把 `s` 重复 `n` 次。
:::

::: example 姓名、欢呼与横线 {#ex-join}
这个程序输出什么？（“Hip hip hooray”是英语里的欢呼声。）

```python
first = "Ada"
last = "Lovelace"
full = first + " " + last
print(full)
print("Hip " * 3 + "hooray!")
print("=" * 20)
```

::: solution
输出：

```text
Ada Lovelace
Hip Hip Hip hooray!
====================
```

连接时不会自动添加空格：`first + last` 会得到 `AdaLovelace`，所以我们在中间接上一个只含一个空格的字符串。`"Hip " * 3` 得到 `"Hip Hip Hip "`（末尾有一个空格，因为每一份都有一个空格），然后再接上 `"hooray!"`。`"=" * 20` 是画一条由二十个 `=` 组成的横线的快捷办法。
:::
:::

比较一下在 `print` 中把几个值放在一起的两种方法。用**逗号**时，`print` 自己会在值与值之间插入空格，而且这些值可以是任何类型。用 **`+`** 时，你自己拼出一个字符串，所以能准确地控制空格——但每一部分都必须是字符串。

::: warning 连接字符串与数
这个程序会因错误而停止：

```python
age = 12
print("I am " + age + " years old")
```

```text
Traceback (most recent call last):
  File "age.py", line 2, in <module>
    print("I am " + age + " years old")
          ~~~~~~~~^~~~~
TypeError: can only concatenate str (not "int") to str
```

（最后一行的意思是“字符串只能与字符串连接，不能与整数连接”。）字符串与数之间不允许用 `+`：Python 无法判断你是想相加还是想连接，所以它拒绝猜测。你可以用 `str(age)` 把数转换成字符串，也可以用逗号，让 `print` 来处理：

```python
age = 12
print("I am " + str(age) + " years old")
print("I am", age, "years old")
```

两行都输出 `I am 12 years old`（我12岁了）。在 [[python-1/input-and-output]] 中你会学到 f-string，这是第三种、通常也更简洁的方法。
:::

## 长度与位置 {#sec-index}

函数 `len` 给出字符串中字符的个数，空格和标点也计算在内：

```python
print(len(""), len(" "), len("Hi there"))
```

输出：

```text
0 1 8
```

字符串中的每个字符都有一个带编号的位置，叫作它的**下标**。Python 从 **0** 开始给位置编号，而不是从1开始。

::: definition 下标 {#def-index}
字符串 `s` 的字符从左到右编号为 `0, 1, 2, …`；这个编号就是字符的**下标**（也叫索引）。`s[i]` 是下标为 `i` 的字符。负数下标从右边数起：`s[-1]` 是最后一个字符，`s[-2]` 是倒数第二个，依此类推。
:::

对于 `word = "PYTHON"`，各下标为：

| 字符 | P | Y | T | H | O | N |
|---|---|---|---|---|---|---|
| 下标 | 0 | 1 | 2 | 3 | 4 | 5 |
| 负数下标 | −6 | −5 | −4 | −3 | −2 | −1 |

::: theorem 最后一个下标比长度小一 {#thm-last-index}
长度为 `n` 的字符串，下标从 `0` 到 `n - 1`。所以第一个字符是 `s[0]`，最后一个是 `s[n - 1]`（也就是 `s[-1]`），而 `s[n]` 不存在：访问它会得到 `IndexError: string index out of range`（字符串下标越界）。
:::

::: proof
从0开始数，第一个字符用下标0，第二个用下标1，一般地，第 $k$ 个字符用下标 $k - 1$。最后一个字符是第 $n$ 个，所以它的下标是 $n - 1$，而没有下标为 $n$ 的字符。
:::

```python
word = "PYTHON"
print(len(word))
print(word[0], word[1], word[5])
print(word[-1], word[-2])
```

输出：

```text
6
P Y N
N O
```

为什么从0开始？最容易的想法是把下标看成“从开头要跳过几个字符”。要到达 P，不用跳过任何字符；要到达 Y，跳过一个。几乎所有现代编程语言都这样计数，[[python-1/lists]] 中 Python 的列表也是如此。

::: widget tracer
code: word = "PYTHON" | n = len(word) | first = word[0] | last = word[n - 1] | print(first, last, n) | print(word[-2]) | print(word[n])
vars: word; n; first; last
caption: 单步执行，看着每个变量出现。第4行用 `n - 1` 找到最后一个字符，第6行从右边数起。最后一行要访问 `word[6]`——超出末尾一个位置——于是因 `IndexError` 而停止，与真正的 Python 完全一样。执行之前，先预测哪一行会出错，为什么。
:::

::: quiz
如果 `word = "COMPUTER"`，那么 `word[3]` 是什么？
- [ ] `M`
- [x] `P`
- [ ] `U`
- [ ] 报错，因为它前面只有3个字母
::: solution
从0开始数：C 是0，O 是1，M 是2，P 是3。所以 `word[3]` 是 `P`，即第四个字母。想着“下标3 = 跳过3个字母”，会得到同样的答案。
:::
:::

## 切片 {#sec-slices}

下标给出一个字符。**切片**则给出字符串中的一整段。

::: definition 切片 {#def-slice}
`s[a:b]` 是 `s` 的**切片**，从下标 `a` 开始，到下标 `b` 为止，但**不包括**下标 `b`。如果省略 `a`，切片从开头开始；如果省略 `b`，切片一直到末尾。
:::

```python
word = "PYTHON"
print(word[0:3])
print(word[2:])
print(word[:2])
```

输出：

```text
PYT
THON
PY
```

`word[0:3]` 取下标0、1和2——三个字符，P、Y 和 T——在下标3之前停止。有一个好记的办法：切片 `s[a:b]` 有 `b - a` 个字符。还有一个：`s[:k]` 是前 `k` 个字符，`s[k:]` 是其余的全部，所以 `s[:k] + s[k:]` 总是整个字符串。

::: intuition 在字母之间下刀
理解切片的一幅好画面，是给**字符之间的间隙**编号，而不是给字符本身编号。在 `"PYTHON"` 中，P 的前面是间隙0，P 与 Y 之间是间隙1，依此类推，N 的后面是间隙6。切片 `s[a:b]` 在间隙 `a` 和间隙 `b` 处各切一刀，留下中间的部分。所以 `word[0:3]` 在 P 之前和 H 之前各切一刀，留下 `PYT`；`word[2:]` 在 T 之前切一刀，留下其余部分。从这幅画面可以看清：为什么 `s[a:b]` 有 `b - a` 个字符，为什么 `s[3:3]` 是空字符串（两刀切在同一个地方），以及为什么切片从不引起 `IndexError`：`word[4:100]` 在间隙4处切一刀，再在“末尾”处切一刀，得到 `ON`。用下标访问末尾之外的单个字符会出错；切片超出末尾则不会。
:::

::: example 把日期拆开 {#ex-date}
日期常以 `YYYY-MM-DD` 的形式（四位年份-两位月份-两位日期）存成文字。从 `"2026-12-08"` 中取出年、月、日。

::: solution
```python
date = "2026-12-08"
print(date[0:4], date[5:7], date[8:10])
```

输出：

```text
2026 12 08
```

年份是下标0–3，所以切片是 `[0:4]`；下标4是第一个 `-`。月份是下标5和6，所以是 `[5:7]`；日期是下标8和9，所以是 `[8:10]`（或 `[8:]`）。像上面的表格那样，在纸上把下标写在字符下面，这类切片就容易写对得多。
:::
:::

字符串一旦生成就不能改变。像 `word[0] = "b"` 这样的赋值会得到 `TypeError: 'str' object does not support item assignment`（字符串不支持给其中的元素赋值）。应该用切片拼出一个新的字符串，再存进变量：`word = "b" + word[1:]` 把 `"cat"` 变成 `"bat"`。

## 改变大小写与其他方法 {#sec-methods}

字符串自带一些内置工具，叫作**方法**。

::: definition 方法 {#def-method}
**方法**是属于某个值的函数，调用时在值的后面加一个点：`value.method()`。字符串的方法不会改变原来的字符串，而是返回一个新的字符串。
:::

| 方法 | 得到什么 | 例子 | 结果 |
|---|---|---|---|
| `s.upper()` | 所有字母变成大写 | `"help me".upper()` | `'HELP ME'` |
| `s.lower()` | 所有字母变成小写 | `"MiXeD CaSe".lower()` | `'mixed case'` |
| `s.strip()` | 去掉两端的空格 | `"  ben  ".strip()` | `'ben'` |
| `s.replace(a, b)` | 每个 `a` 都换成 `b` | `"banana".replace("a", "o")` | `'bonono'` |
| `s.count(t)` | `t` 出现了几次 | `"banana".count("a")` | `3` |

因为方法返回的是新字符串，所以除非你把结果存回去，原来的字符串不会改变：

```python
shout = "help me"
print(shout.upper())
print(shout)
shout = shout.upper()
print(shout)
```

输出：

```text
HELP ME
help me
HELP ME
```

每当要把人输入的文字与某个内容比较时，`lower` 就很有用：`"Yes"`、`"YES"` 和 `"yes"` 全都变成 `"yes"`。关键字 `in` 判断一个字符串是否出现在另一个字符串里：`"nan" in "banana"` 是 `True`，`"x" in "banana"` 是 `False`。这两个你在 [[python-1/decisions-with-if]] 中都会用到。

::: example 用户名生成器 {#ex-username}
为 Grace Hopper 编写本章开头所说的用户名程序：名和姓各取前三个字母并变成小写，后面加上字母总数。同时输出她的姓名首字母。

::: solution
```python
first = "Grace"
last = "Hopper"
initials = first[0] + last[0]
username = first[:3].lower() + last[:3].lower() + str(len(first + last))
print(initials)
print(username)
```

输出：

```text
GH
grahop11
```

`first[:3]` 是 `"Gra"`，`.lower()` 把它变成 `"gra"`；`"Hop"` 也是一样。`first + last` 是 `"GraceHopper"`，有11个字母，`str(11)` 把这个数变成字符串 `"11"`，这样才能连接上去。如果没有 `str`，`+` 就会引起上面警告中的 `TypeError`。
:::
:::

## 从 Scratch 到 Python {#sec-scratch}

Scratch 也有处理字符串的积木，在绿色的“运算”类别里。把它们与 Python 对应起来，可以看出一个重要的区别。

| Scratch 积木 | Python | 结果 |
|---|---|---|
| `连接 (apple) 和 (banana)` | `"apple" + "banana"` | `applebanana` |
| `(apple) 的字符数` | `len("apple")` | `5` |
| `(apple) 的第 (1) 个字符` | `"apple"[0]` | `a` |
| `(apple) 包含 (a) ?` | `"a" in "apple"` | `True` |

Scratch **从1开始**给字符编号：`(apple) 的第 (1) 个字符` 是第一个字母。Python **从0开始**：`"apple"[0]` 是第一个字母，而 `"apple"[1]` 是 `p`，即*第二个*。如果你习惯了 Scratch，这个变化最容易让你出错，所以每次写下标时，都要问自己“我跳过了几个字符？”。Python 还能做几件 Scratch 用一块积木做不到的事：切片、负数下标、用 `*` 重复，以及 `upper` 和 `replace` 这样的方法。

::: example 秘密信息 {#ex-secret}
故事里的间谍这样隐藏信息：全部写成大写，每个空格换成一个点，每个字母 E 换成数字3。把 `"meet me at the gate"`（在大门口与我会面）变成密信，并说出隐藏了几个 E。

::: solution
```python
message = "meet me at the gate"
coded = message.upper()
hidden = coded.count("E")
coded = coded.replace(" ", ".")
coded = coded.replace("E", "3")
print(coded)
print("隐藏了", hidden, "个字母 E")
```

输出：

```text
M33T.M3.AT.TH3.GAT3
隐藏了 5 个字母 E
```

各行的顺序很重要。我们在替换*之前*数 E 的个数，因为替换之后就没有 E 可数了；我们在替换 `"E"` *之前*先变成大写，因为 `replace` 区分大小写，不会碰小写的 `e`。每个方法都返回一个新字符串，我们再把它存回 `coded`，所以 `coded` 一步一步地改变，而 `message` 保留着原文。（这种“密码”骗不了人多久：[[python-2/string-processing]] 会做一个更好的，[[networks-and-security]] 则解释真正的信息怎样保密。）
:::
:::

## 字符串与数的相互转换 {#sec-convert}

函数 `int`、`float` 和 `str` 把值从一种类型转换成另一种类型。

::: definition 类型转换 {#def-conversion}
`int(s)` 把 `"42"` 这样的数字字符串变成整数 `42`；`float(s)` 把 `"2.5"` 这样的字符串变成浮点数 `2.5`；`str(x)` 把任何值变成字符串形式，所以 `str(7)` 是 `"7"`。如果字符串看上去不像数，`int` 和 `float` 就会因 `ValueError`（值错误）而停止。
:::

::: example 看上去像数的文字 {#ex-convert}
预测输出。

```python
a = "12"
b = "30"
print(a + b)
print(int(a) + int(b))
print(float("2.5") * 2)
print(str(7) * 3)
```

::: solution
输出：

```text
1230
42
5.0
777
```

`a + b` 连接两个字符串，所以答案是由四个字符组成的字符串 `1230`。转换成整数后，它们相加得42。`float("2.5") * 2` 是数 `5.0`。而 `str(7) * 3` 把*字符串* `"7"` 重复三次——得到 `"777"`，不是21。
:::
:::

转换不是数的文字会失败：

```python
print(int("hello"))
```

```text
Traceback (most recent call last):
  File "convert.py", line 1, in <module>
    print(int("hello"))
          ~~~^^^^^^^^^
ValueError: invalid literal for int() with base 10: 'hello'
```

`int` 对小数也很挑剔：`int("2.5")` 同样会失败，因为 `"2.5"` 不是用数字写成的整数。这在下一章中非常重要，因为用户输入的一切都是字符串。

::: quiz
`print("4" + "5")` 显示什么？
- [ ] `9`
- [x] `45`
- [ ] `"4" + "5"`
- [ ] 报错
::: solution
两个值都是字符串，所以 `+` 把它们连接起来：结果是由两个字符组成的字符串 `45`。要把它们当作数相加，先要转换：`int("4") + int("5")` 是 `9`。
:::
:::

::: history
计算机从一开始就把文字存成数：每个字符都有一个编码。1963年，美国标准协会发布了 **ASCII**，为128个字符编码——英文大小写字母、数字、标点和一些控制码。`A` 的编码是65，`a` 的编码是97，Python 的 `ord("A")` 至今仍给出65。ASCII 没有给其他文字留下位置，于是世界各地出现了许多互不兼容的编码，直到 **Unicode**（统一码）出现；它于1991年首次发布，目标是给每种书写系统的每个字符都分配一个自己的编号；它现在涵盖了远超十万个字符，包括汉字和表情符号。Python 3 的字符串是 Unicode 字符串，所以 `"你好"` 和 `"café"` 都是普通的字符串，`len("你好")` 是2。字符怎样变成比特，在 [[data-representation]] 中解释。
:::

## 自己试一试

编写一个制作姓名横幅的程序。把一个单词或一个名字（用英文字母书写）存进变量，然后把它输出在一个大小正合适的星号方框里：

```text
*********
* Hello *
*********
```

用 `len` 让上下两行的长度正好合适，这样只要改变第一行中的单词，方框仍然合适。然后扩展它：在方框里用大写输出这个单词，在下面输出它的第一个和最后一个字母，并输出它有几个字母。用一个长单词、一个只有一个字母的单词和一个带空格的词试一试。空字符串会怎么样呢？

## 接下来学什么

凡是与人交流的程序，都离不开字符串。在 [[python-1/input-and-output]] 中，用户输入的一切都以字符串的形式到来，而 f-string 让你轻松拼出整齐的信息。在 [[python-1/for-loops-and-range]] 中，循环逐个访问字符串中的字符，用来数元音字母或把单词倒过来拼写。[[python-2/string-processing]] 则走得更远：把句子拆成单词，查找和替换，清理杂乱的输入，以及编写凯撒密码程序。

::: summary
- **字符串**是引号里的一串字符。`"12"` 是文字，不是数。
- `+` **连接**字符串，`*` **重复**字符串。用 `+` 连接字符串与数会引起 `TypeError`；可以用 `str` 转换，或者在 `print` 中用逗号。
- `len(s)` 是字符的个数。**下标从0开始**，所以最后一个下标是 `len(s) - 1`；`s[-1]` 是最后一个字符。超出末尾会引起 `IndexError`。
- **切片** `s[a:b]` 从下标 `a` 到下标 `b`，但不包括 `b`；`s[:k]` 是前 `k` 个字符。
- 字符串不能就地改变；`upper`、`lower`、`strip` 和 `replace` 等方法返回新的字符串。
- `int`、`float` 和 `str` 在文字与数之间转换；`int("hello")` 会引起 `ValueError`。
:::

## 习题

::: exercise 预测输出 {level=1}
这个程序输出什么？

```python
print("ab" * 3 + "c")
print(len("hello world"))
print("Python"[1])
```

::: solution
```text
abababc
11
y
```

`"ab" * 3` 是 `"ababab"`，再接上 `"c"`。长度要把空格算进去，所以是11。下标1是*第二个*字符，即 `y`。
:::
:::

::: exercise 下标 {level=1}
对于 `word = "COMPUTER"`，给出 `word[0]`、`word[3]`、`word[-1]` 和 `word[2:5]`。

::: solution
`C`、`P`、`R` 和 `MPU`。切片 `[2:5]` 取下标2、3和4——M、P 和 U——在下标5之前停止。
:::
:::

::: exercise 有多长？ {level=1 check="13"}
`len("Hello, world!")` 是多少？（输入这个数。）

::: solution
13：`Hello` 的五个字母，一个逗号，一个空格，`world` 的五个字母，以及一个感叹号。每个字符都要计算，包括空格和标点。
:::
:::

::: exercise 改正得分信息 {level=2}
这个程序因 `TypeError` 而停止。解释原因，并给出两种不同的改正方法。

```python
score = 50
print("得分： " + score)
```

::: solution
`score` 是整数，而 `+` 不能连接字符串和整数。改法1：转换这个数，`print("得分： " + str(score))`。改法2：用逗号，`print("得分：", score)`——`print` 会自己加上空格，所以字符串末尾不再需要空格。两种写法都输出 `得分： 50`。
:::
:::

::: exercise 相加还是连接？ {level=2}
解释这一行输出的三个结果。

```python
print("4" + "5", 4 + 5, int("4") + int("5"))
```

::: solution
输出是 `45 9 9`。第一个是两个字符串相连接；第二个是两个整数相加；第三个先把字符串转换成整数，再相加。凡是来自文字的数（例如用户输入的内容），都必须先转换，才能用来做算术。
:::
:::

::: exercise 大小正合适的方框 {level=2}
像“自己试一试”中那样，编写程序，把 `word` 中存放的单词输出在一个星号方框里，使方框适合存放的任何英文单词。给出 `word = "Hello"` 时的输出。

::: solution
```python
word = "Hello"
print("*" * (len(word) + 4))
print("* " + word + " *")
print("*" * (len(word) + 4))
```

输出：

```text
*********
* Hello *
*********
```

中间一行是单词加上4个额外的字符（前面的 `* ` 和后面的 ` *`），所以上下两行需要 `len(word) + 4` 个星号。括号很重要：没有括号，`"*" * len(word) + 4` 就会试图把数4加到字符串上。
:::
:::

::: exercise 儿童黑话 {level=3}
英语里有一种文字游戏叫 Pig Latin（儿童黑话）。它的一种玩法是：把单词的第一个字母移到末尾，再加上“ay”：“python”变成“ythonpay”。编写程序，用一个切片和一个下标，对 `word` 中存放的单词做这件事。

::: solution
```python
word = "python"
print(word[1:] + word[0] + "ay")
```

输出：

```text
ythonpay
```

`word[1:]` 是除第一个字母以外的全部，`word[0]` 是第一个字母。用其他单词试试：`"string"` 得到 `"tringsay"`。只有一个字母的单词，例如 `"a"`，得到 `"aay"`，因为这时 `word[1:]` 是空字符串。
:::
:::

::: exercise 丢失的最后一个字母 {level=3}
乔想输出任意单词的最后一个字母，于是写了 `print(word[len(word)])`。当 `word = "rabbit"` 时，程序因错误而停止。是什么错误？为什么？两种正确的写法是什么？

::: solution
`IndexError: string index out of range`。`len("rabbit")` 是6，但由6个字符组成的字符串，下标是0到5，所以下标6超出了末尾一个位置——这是一个**“差一”错误**。正确的写法是 `word[len(word) - 1]` 和 `word[-1]`；两者都得到 `t`。第二种更短，也是 Python 程序员通常的写法。
:::
:::
