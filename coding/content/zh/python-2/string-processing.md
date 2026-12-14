学校的一个社团正在制作报名程序。大家输入自己的英文名，收到的却是这样的内容：

```text
"  amira KHAN "
"Leo  Park"
"jo-ann o'neil"
```

有的两端有空格，有的大小写不对，还有一个中间有两个空格。程序在保存这些名字之前，应当先把它们整理好：`Amira Khan`、`Leo Park`、`Jo-ann O'neil`。然后，它应当用首字母给每个成员编一个简短的代码，检查他们选的密码是否包含数字，而且——因为这是个编程社团——还要用只有成员才能读懂的密文，给他们发一条欢迎信息。

这些全都是**字符串处理**：把文字拆开，查看它，修改它，再把它拼回去。在[[python-1/strings]]中，你学过取字符串的下标和切片、用 `+` 连接字符串，以及改变大小写。这一章再增加一些工具，让真正的文字处理任务变得简短：逐个遍历字符，最有用的**字符串方法**，把一行文字**拆分**成单词再把它们**连接**起来，以及每个字符背后的数。最后，我们把它们合在一起，编写一个凯撒密码程序。

## 字符串是字符的序列 {#sec-sequences}

字符串是由字符组成的序列，所以 `for` 循环可以逐个访问它们，就像访问列表的元素一样。有一种非常常见的模式，是边走边建立一个**新**字符串：从空字符串 `""` 开始，每次加上一个字符。

::: example 去掉元音字母 {#ex-no-vowels}
编写一个函数，返回去掉元音字母后的英文单词，就像英语短信里的缩写那样。

::: solution
```python
def no_vowels(text):
    result = ""
    for ch in text:
        if ch.lower() not in "aeiou":
            result = result + ch
    return result

print(no_vowels("Programming"))
print(no_vowels("See you at Easter"))
```

输出：

```text
Prgrmmng
S y t str
```

对每个不是元音字母的字符，不论大小写，`ch.lower() not in "aeiou"` 都是 `True`；这些字符被加到 `result` 上。对字符串来说，`in` 检查一个字符串是否出现在另一个字符串里面，所以 `"e" in "aeiou"` 是 `True`。空格不是元音字母，所以保留了下来。
:::
:::

下图单步运行一个类似的循环，它也建立一个字符串，但是把每个字符加在*前面*，而不是后面。

::: widget tracer
code: word = "stressed" | backwards = "" | for ch in word: |     backwards = ch + backwards | print(backwards)
table: changes
caption: 每次一个字符地建立新字符串。每个字符都放在已有内容的前面，所以得到的单词是反过来的。单步运行，观察 `backwards` 的增长：s、ts、rts……你得到了什么单词？在头脑中把 `ch + backwards` 改成 `backwards + ch`：那样会输出什么？
:::

你也许想像修改列表那样修改字符串，给其中一个位置赋值。Python 不允许这样做。

::: definition 不可变 {#def-immutable}
如果一个值在创建之后不能被改变，它就是**不可变**的。字符串是不可变的：没有任何操作能改变一个已有字符串中的字符。`upper` 和 `replace` 这样的方法，以及 `+` 和切片这样的操作，都会生成一个**新**字符串，而原来的保持原样。
:::

```python
name = "sam"
name[0] = "S"
```

输出：

```text
Traceback (most recent call last):
  File "name.py", line 2, in <module>
    name[0] = "S"
    ~~~~^^^
TypeError: 'str' object does not support item assignment
```

要得到 `"Sam"`，就生成一个新字符串，并把它存入变量：`name = name[0].upper() + name[1:]`，或者 `name = name.capitalize()`。现在变量指向新字符串，旧的被丢弃了。

::: warning 方法不会改变字符串
因为字符串不可变，像下面这样的代码

```python
name = "  sam  "
name.strip()
name.upper()
print(name)
```

会原样输出 `  sam  `。每个方法都*返回*了一个新字符串，而程序把它丢掉了。要把结果存起来：`name = name.strip().upper()`。这是[[python-2/lists-in-depth]]中 `sort` 陷阱的字符串版——但方向正好相反：列表的方法修改列表并返回 `None`；字符串的方法从不修改字符串，而是返回一个新的。
:::

## 有用的字符串方法 {#sec-methods}

下面是你最常用到的方法。表中的 `s` 是任意一个字符串；每个方法都返回一个新值，`s` 不变。

| 方法 | 给出什么 | 例子 | 结果 |
|---|---|---|---|
| `s.strip()` | 去掉开头和末尾空格（及换行符）的 `s` | `"  hi  ".strip()` | `'hi'` |
| `s.lower()`、`s.upper()` | 全部小写、全部大写 | `"Hi!".upper()` | `'HI!'` |
| `s.capitalize()` | 第一个字符大写，其余小写 | `"aMIRA".capitalize()` | `'Amira'` |
| `s.replace(old, new)` | 把每个 `old` 替换成 `new` | `"banana".replace("a", "o")` | `'bonono'` |
| `s.find(sub)` | `sub` 第一次出现的下标，没有则为−1 | `"banana".find("na")` | `2` |
| `s.count(sub)` | `sub` 出现的次数（不重叠） | `"banana".count("an")` | `2` |
| `s.startswith(sub)`、`s.endswith(sub)` | 是否以 `sub` 开头、结尾：`True` 或 `False` | `"photo.png".endswith(".png")` | `True` |
| `s.isdigit()` | 如果每个字符都是数字（且 `s` 非空），则为 `True` | `"2024".isdigit()` | `True` |
| `s.isalpha()` | 如果每个字符都是字母（且 `s` 非空），则为 `True` | `"Leo2".isalpha()` | `False` |
| `s.split()` | 由 `s` 的各个单词组成的列表 | `"to be or".split()` | `['to', 'be', 'or']` |
| `sep.join(items)` | 把 `items` 中的字符串连接起来，中间放 `sep` | `"-".join(["a", "b"])` | `'a-b'` |

方法可以**链式调用**：`"  aMIRA ".strip().capitalize()` 先去掉两端空格，再把结果的首字母大写，得到 `'Amira'`。Python 从左到右依次执行。

::: example 检查密码 {#ex-password}
社团规定，密码必须至少有8个字符，至少包含一个数字，并且不能包含“password”这个词，无论大小写怎样混合。编写一个函数，返回一个密码所违反的规则的列表。

::: solution
```python
def password_problems(pw):
    problems = []
    if len(pw) < 8:
        problems.append("太短")
    has_digit = False
    for ch in pw:
        if ch.isdigit():
            has_digit = True
    if not has_digit:
        problems.append("没有数字")
    if "password" in pw.lower():
        problems.append("包含 'password'")
    return problems

for pw in ["cat", "sunflower", "MyPassword9", "blue-Kite-42"]:
    print(pw, password_problems(pw))
```

输出：

```text
cat ['太短', '没有数字']
sunflower ['没有数字']
MyPassword9 ["包含 'password'"]
blue-Kite-42 []
```

检查的是 `pw.lower()`，所以 `Password`、`PASSWORD` 和 `pAsSwOrD` 都会被抓住。返回问题的列表，而不只是 `True` 或 `False`，程序就能告诉用户该改*什么*。（Python 输出第三个列表时使用双引号，因为字符串里面含有单引号。）通过了这些规则的密码并不一定就强：由互不相关的单词组成的长密码短语还要更好。
:::
:::

## 拆分与连接 {#sec-split}

有两个方法把文字变成列表，再变回来，它们是文字处理的主力。

::: definition split 与 join {#def-split}
`s.split()` 在每一段连续的空格（也包括制表符和换行符）处切开字符串 `s`，返回由各段组成的列表，其中没有空的段。`s.split(sep)` 则在字符串 `sep` 每次出现的地方切开，如果两个分隔符紧挨着，就保留空的段。`sep.join(items)` 正好相反：它把一个字符串列表连接成一个字符串，每两个之间放上 `sep`。
:::

::: example 整理名字 {#ex-tidy}
编写一个整理名字的函数：去掉任何位置多余的空格，并让每个单词的首字母大写。用本章开头的三个名字测试它。

::: solution
```python
def tidy(name):
    words = name.split()
    good = []
    for w in words:
        good.append(w.capitalize())
    return " ".join(good)

for raw in ["  amira KHAN ", "Leo  Park", "jo-ann o'neil"]:
    print("[" + tidy(raw) + "]")
```

输出：

```text
[Amira Khan]
[Leo Park]
[Jo-ann O'neil]
```

不带实参的 `split()` 会丢掉*所有*多余的空格：`"Leo  Park".split()` 是 `['Leo', 'Park']`。每个单词的首字母变成大写，再用一个空格把单词连接起来。输出中的方括号只是用来显示每个字符串从哪里开始、到哪里结束。注意，`capitalize` 不懂连字符和撇号，所以 `Jo-ann` 和 `O'neil` 并不完全正确（通常写作 Jo-Ann 和 O'Neil）；名字是很难处理的，真正的程序应当允许人们按自己喜欢的方式输入名字。
:::
:::

::: example 首字母与成员代码 {#ex-initials}
用每个成员名字的首字母和名字的长度编一个代码：`Amira Khan` 变成 `AK10`。

::: solution
```python
def member_code(name):
    initials = ""
    for word in name.split():
        initials = initials + word[0].upper()
    return initials + str(len(name))

print(member_code("Amira Khan"))
print(member_code("Leo Park"))
print(member_code("Ada Byron Lovelace"))
```

输出：

```text
AK10
LP8
ABL18
```

`word[0]` 是每个单词的第一个字符。`len(name)` 数出所有字符，包括空格：“Amira Khan”有5 + 1 + 4 = 10个。必须先用 `str` 把它变成字符串，才能用 `+` 连接上去。
:::
:::

在某个特定字符处拆分，是程序读取以简单格式书写的数据的办法，例如电子表格保存成文本后的一行，各个值之间用逗号隔开。

::: example 读取一行数据 {#ex-csv-line}
成绩文件中有一行是 `"Lena,14,17,12"`：一个名字，后面跟着三个分数。把它拆开，输出名字和总分。

::: solution
```python
line = "Lena,14,17,12"
parts = line.split(",")
print(parts)
name = parts[0]
total = 0
for mark in parts[1:]:
    total = total + int(mark)
print(name, "的总分是", total)
```

输出：

```text
['Lena', '14', '17', '12']
Lena 的总分是 43
```

拆分得到的每一段总是**字符串**，即使看起来像数也是如此，所以每个分数都要先用 `int` 转换，再相加。`parts[1:]` 是名字之后所有内容的切片。在[[python-2/files]]中，你会读取由这样的行组成的整个文件。
:::
:::

::: quiz
`"a  b c".split()` 是什么？`"a  b c".split(" ")` 又是什么？（`a` 和 `b` 之间有两个空格。）
- [ ] 两个都是 `['a', 'b', 'c']`
- [x] `['a', 'b', 'c']` 和 `['a', '', 'b', 'c']`
- [ ] `['a', '', 'b', 'c']` 和 `['a', 'b', 'c']`
- [ ] `['a b c']` 和 `['a', 'b', 'c']`
::: solution
不带实参时，`split` 把任意一段连续的空格当作一处分隔，所以没有空的段。以 `" "` 为分隔符时，它在*每一个*空格处拆分；`a` 后面的两个空格之间有一个空字符串。
:::
:::

## 字符就是数 {#sec-codes}

在计算机内部，每个字符都存储为一个数，也就是它的**字符编码**。Python 的 `ord` 给出一个字符的编码，`chr` 则反过来。

```python
print(ord("A"), ord("B"), ord("Z"))
print(ord("a"), ord("z"), ord(" "), ord("0"))
print(chr(72) + chr(105))
```

输出：

```text
65 66 90
97 122 32 48
Hi
```

大写字母的编码是65到90，按字母顺序排列；小写字母是97到122。这些编码来自 **ASCII**，它是20世纪60年代为128个字符制定的标准；Python 使用 **Unicode**，它为这些字符保留了 ASCII 编码，又为另外十几万个字符增加了编码，从 `é` 到 `中`，再到表情符号。字符怎样以二进制存储，在[[data-representation]]中有解释。

因为字母的编码按字母顺序排列，所以 Python 可以用 `<`、`>` 和 `==` 比较字符串，`sort` 和 `sorted` 也能给单词排序。规则和纸质英语词典用的一样，只不过比较的是编码。

::: theorem Python 怎样比较字符串 {#thm-compare}
比较两个字符串时，Python 先看它们的第一个字符。如果编码不同，编码较小的那个字符串排在前面。如果相同，就看第二个字符，依此类推。如果一个字符串先用完——到此为止每个字符都相等——那么较短的字符串排在前面。
:::

::: proof
这就是 Python 使用的定义（叫作**字典序**）。用例子检验：`"apple" < "banana"` 是 `True`，因为 `a`（97）在 `b`（98）之前；`"cat" < "catalogue"` 是 `True`，因为前三个字符相同，而 `"cat"` 先用完。
:::

所以 `"A" <= ch <= "Z"` 可以快速判断一个字符是不是大写字母：当且仅当 `ch` 的编码在65到90之间时，它为真。但这条规则也意味着，所有大写字母都排在所有小写字母之前：`"Zebra" < "apple"` 是 `True`，因为 `Z`（90）小于 `a`（97）。如果要给人们输入的单词排序，并想得到真正的词典顺序，就要比较它们的小写形式。

::: quiz
下面哪些比较的结果是 `True`？选出所有正确的。
- [x] `"cat" < "dog"`
- [x] `"Dog" < "cat"`
- [ ] `"cats" < "cat"`
- [x] `"10" < "9"`
::: solution
`c` 在 `d` 之前，所以 `"cat" < "dog"`。`D`（68）是大写字母，所以排在所有小写字母之前，包括 `c`（99）。`"cat"` 较短，其余部分相同，所以是 `"cat" < "cats"`，而不是反过来。而 `"10" < "9"` 是 `True`，因为字符串是逐个字符比较的，`1`（49）在 `9`（57）之前——以文字形式存储的数，不会按数的大小排序。要先用 `int` 转换它们。
:::
:::

## 编写凯撒密码 {#sec-caesar}

现在我们可以发送社团的秘密欢迎信息了。在**凯撒密码**中，每个字母都被替换成字母表中往后数固定位数的那个字母，到了 Z 再绕回 A。移位为3时，A 变成 D，B 变成 E，……，W 变成 Z，X 变成 A，Y 变成 B，Z 变成 C。解密时，往回移动同样的位数。

::: widget caesar
text: Meet me at the zoo!
shift: 3
caption: 密码盘：外圈是普通的字母表，内圈是移位后的字母表。给这条信息（意思是“在动物园和我见面！”）加密，然后切换到解密。注意大写字母仍然是大写，空格和 `!` 保持不变。然后对一条加密后的信息点“尝试所有移位”：可能的密钥只有25个，几秒钟就能破解凯撒密码。
:::

要用程序实现移位，我们把字母变成它在字母表中的位置（A = 0，B = 1，……，Z = 25），加上移位，用 `% 26` 绕回，再把它变回字母。

::: algorithm 一个字母的凯撒移位 {#alg-caesar}
```text
把大写字母 ch 移动 k 位：
1. p <- ord(ch) - ord("A")          在字母表中的位置，0 到 25
2. p <- (p + k) % 26                 移动 k 位，超出则绕回
3. 返回 chr(p + ord("A"))            变回字母
小写字母：做法相同，用 "a" 代替 "A"。
其他任何字符都原样返回。
解密时，移动 -k 位。
```
:::

绕回是由 `% 26` 完成的：对于 X，$p = 23$，而$(23 + 3) \bmod 26 = 26 \bmod 26 = 0$，也就是 A。它对负的移位也有效，因为在 Python 中 `-1 % 26` 是25：把 A 往回移一位，得到 Z。（[中小学数学图谱](/a/school/)讲到了余数；[[binary-and-data]]中有更多关于编码和密码的内容。）

::: example 用 Python 实现凯撒密码 {#ex-caesar}
编写 `caesar(text, shift)`，用移位3加密 `"Meet me at the zoo!"`，再把它解密回来。

::: solution
```python
def shift_letter(ch, k):
    if "A" <= ch <= "Z":
        start = ord("A")
    elif "a" <= ch <= "z":
        start = ord("a")
    else:
        return ch
    p = ord(ch) - start
    p = (p + k) % 26
    return chr(p + start)

def caesar(text, shift):
    result = ""
    for ch in text:
        result = result + shift_letter(ch, shift)
    return result

secret = caesar("Meet me at the zoo!", 3)
print(secret)
print(caesar(secret, -3))
```

输出：

```text
Phhw ph dw wkh crr!
Meet me at the zoo!
```

程序拆成了两个函数，每个只做一件事：`shift_letter` 处理单个字符，`caesar` 把它用到文字的每一个字符上。遇到不是字母的字符，`shift_letter` 立刻原样返回。解密就是用相反的移位来加密，所以一个函数就能完成两项工作。
:::
:::

::: example 破解密码 {#ex-brute}
收到一条信息：`"Wkh vhfuhw lv xqghu wkh wuhh"`。你不知道移位是多少。把它们都试一遍。

::: solution
使用[[#ex-caesar]]中的 `caesar` 函数：

```python
def shift_letter(ch, k):
    if "A" <= ch <= "Z":
        start = ord("A")
    elif "a" <= ch <= "z":
        start = ord("a")
    else:
        return ch
    return chr((ord(ch) - start + k) % 26 + start)

def caesar(text, shift):
    result = ""
    for ch in text:
        result = result + shift_letter(ch, shift)
    return result

message = "Wkh vhfuhw lv xqghu wkh wuhh"
for k in range(1, 6):
    print(k, caesar(message, -k))
```

输出：

```text
1 Vjg ugetgv ku wpfgt vjg vtgg
2 Uif tfdsfu jt voefs uif usff
3 The secret is under the tree
4 Sgd rdbqds hr tmcdq sgd sqdd
5 Rfc qcapcr gq slbcp rfc rpcc
```

只有移位3给出了英语句子（意思是“秘密在树下”）。（为了节省篇幅，我们只输出了25种移位中的五种；`range(1, 26)` 会全部试一遍。）尝试每一个可能的密钥，叫作**暴力攻击**（穷举攻击），它在这里行得通，是因为密钥太少了。程序甚至可以自己挑出正确的那一行——例如，数一数其中有多少个单词出现在常用英语单词表中，或者利用[[python-2/dictionaries#ex-letters]]的字母计数，检查哪一行的 `e` 最多。
:::
:::

::: warning 凯撒密码是谜题，不是保护
任何人只要像我们刚才那样把25种移位都试一遍，几秒钟就能破解凯撒密码，所以绝不能用它来保护任何真正重要的东西。保护网上的密码和银行信息安全的现代加密，以数学为基础，无法靠逐个尝试密钥来破解；真正的程序使用经过充分检验的库来加密，而不是自制的密码。凯撒密码之所以值得编写，是因为它一次用到了许多字符串技能——也因为破解它能让人看清，*为什么*真正的密码需要多得多的密钥。
:::

::: history
古罗马作家苏维托尼乌斯（Suetonius）在公元2世纪初写成的尤利乌斯·凯撒（Julius Caesar）传记中说，凯撒写机密信件时，把每个字母替换成字母表中往后数第三个字母——移位密码正是因此以他的名字命名的。移位密码被使用的时间长得惊人，但它和所有简单的字母替换密码都有一个弱点：有些字母比其他字母常见得多。公元9世纪，阿拉伯学者肯迪（Al-Kindi）写了一部论著，描述怎样破解这类密码：数出每个字母在密文中出现的次数，再与普通文本中的次数相对照。这种方法叫作**频率分析**，它正是你现在用字典就能写出来的字母计数程序。
:::

## 自己试一试

为用户输入的一个英语句子编写“单词统计”程序（使用 `input`）。

1. 用 `split` 输出单词的个数。
2. 输出最长的单词。（遍历各个单词，保存目前为止最长的。）
3. 输出把每个单词都反过来、但单词顺序不变的句子：`"hello world"` → `"olleh dlrow"`。使用切片 `[::-1]`，它用在字符串上和用在列表上完全一样。
4. 统计每个字母出现的次数，忽略大小写和一切不是字母的字符（使用 `isalpha`），并输出最常见的三个字母。
5. 用你的凯撒密码加密这个句子，请一位朋友来破解。

## 接下来学什么

文字无处不在：名字、消息、网页、数据文件。在[[python-2/files]]中，你会从文件里一行一行地读取文字，并对每一行使用 `strip` 和 `split`。密码会在[[networks-and-security]]中再次出现，那里解释了现代加密怎样工作；字符怎样存储为数，是[[data-representation]]的主题。把文字拆分成单词，也是语言模型读取文字的第一步——见[[ai-and-machine-learning/language-models]]。

::: summary
- `for` 循环逐个访问字符串的字符；从 `""` 开始、不断加上字符，就能建立一个新字符串。
- 字符串是**不可变**的。`strip`、`lower`、`upper`、`capitalize` 和 `replace` 等方法返回一个**新**字符串；要把结果存起来。
- `find`、`count`、`startswith`、`endswith`、`isdigit`、`isalpha` 和 `sub in s` 让你查找和检查文字。
- `s.split()` 把文字切成单词的列表；`s.split(",")` 在逗号处切开。`sep.join(list)` 把字符串列表重新连接起来。拆分得到的各段都是字符串：要用 `int` 转换成数。
- 每个字符都有一个编码：`ord("A")` 是65，`chr(65)` 是 `"A"`。字符串按这些编码比较，所以大写字母排在小写字母之前。
- **凯撒密码**把每个字母移动$k$位，用 `% 26` 绕回；用$-k$解密。它只有25个密钥，用暴力攻击或频率分析几秒钟就能破解。
:::

## 习题

::: exercise 预测输出 {level=1}
这个程序输出什么？

```python
s = "  Hello, World  "
print("[" + s.strip() + "]")
print(s.strip().lower().replace("o", "0"))
print(s.count("l"), s.find("W"))
```

::: solution
```text
[Hello, World]
hell0, w0rld
3 9
```

`strip` 去掉两端各两个空格。链式调用：先去掉两端空格，再变成小写，再把每个 `o` 换成零。一共有三个 `l`。`find("W")` 按*原来的*字符串数位置，而它开头仍有两个空格：`W` 在下标9处。
:::
:::

::: exercise 拆开它 {level=1 check="4"}
列表 `"red,green,,blue".split(",")` 中有多少个元素？（填写这个数。）

::: solution
**4**个：`['red', 'green', '', 'blue']`。两个逗号之间有一个空字符串，`split(",")` 会保留它。
:::
:::

::: exercise 改正大写程序 {level=1}
这个程序应该输出 `HELLO`，却输出了 `hello`。为什么？改正它。

```python
word = "hello"
word.upper()
print(word)
```

::: solution
字符串是不可变的：`word.upper()` 返回新字符串 `"HELLO"`，但不改变 `word`，而且这个新字符串被丢掉了。应写成 `word = word.upper()`（或 `print(word.upper())`）。
:::
:::

::: exercise 回文 {level=2}
忽略空格和大小写，回文倒着读和正着读一样，例如 "Never odd or even"。编写 `is_palindrome(text)`，用 `"Never odd or even"`、`"racecar"` 和 `"python"` 测试它。

::: solution
```python
def is_palindrome(text):
    letters = text.lower().replace(" ", "")
    return letters == letters[::-1]

for t in ["Never odd or even", "racecar", "python"]:
    print(t, is_palindrome(t))
```

输出：

```text
Never odd or even True
racecar True
python False
```

先把文字变成小写并去掉空格，再与它自己反过来的样子比较。
:::
:::

::: exercise 首字母缩写 {level=2}
编写函数 `acronym(phrase)`，返回一个英语短语中各单词的首字母，并写成大写，使 `acronym("portable network graphics")` 为 `"PNG"`。`acronym("as soon as possible")` 是什么？

::: solution
```python
def acronym(phrase):
    letters = []
    for word in phrase.split():
        letters.append(word[0].upper())
    return "".join(letters)

print(acronym("portable network graphics"))
print(acronym("as soon as possible"))
```

输出：

```text
PNG
ASAP
```

`"".join(letters)` 把字母连接起来，中间什么也不放。
:::
:::

::: exercise 解密 {level=2}
`"Frglqj lv ixq"` 是用移位为3的凯撒密码加密的。手工解密，或者用[[#ex-caesar]]中的 `caesar` 函数解密。

::: solution
把每个字母往回移3位：F→C，r→o，g→d，l→i，q→n，j→g……这条信息是 `Coding is fun`（编程真有趣）。用函数：`caesar("Frglqj lv ixq", -3)` 返回 `'Coding is fun'`。
:::
:::

::: exercise 数大写字母 {level=3 check="5"}
编写一个函数，用循环和字符的比较（不用 `isupper`）数出字符串中大写字母的个数。`"The BBC is in London."` 中有多少个大写字母？（填写这个数。）

::: solution
```python
def count_capitals(text):
    n = 0
    for ch in text:
        if "A" <= ch <= "Z":
            n = n + 1
    return n

print(count_capitals("The BBC is in London."))
```

输出：

```text
5
```

大写字母是 T、B、B、C 和 L：共**5**个。链式比较 `"A" <= ch <= "Z"` 恰好对编码在65到90之间的字符为真。
:::
:::

::: exercise 最长的单词 {level=3}
编写函数 `longest_word(sentence)`，返回一个英语句子中最长的单词，忽略附在单词上的 `.`、`,`、`!` 和 `?`；如果两个单词一样长，返回第一个。用 `"Wow, programming is wonderful!"` 测试它。

::: solution
```python
def longest_word(sentence):
    best = ""
    for word in sentence.split():
        clean = word.strip(".,!?")
        if len(clean) > len(best):
            best = clean
    return best

print(longest_word("Wow, programming is wonderful!"))
print(longest_word("I am ok"))
```

输出：

```text
programming
am
```

可以告诉 `strip` 要从两端去掉哪些字符：`"wonderful!".strip(".,!?")` 是 `"wonderful"`。“programming”（11个字母）比“wonderful”（9个字母）长。在第二个测试中，“am”和“ok”都有2个字母；因为用的是 `>`（而不是 `>=`），所以保留了先找到的那个。
:::
:::
