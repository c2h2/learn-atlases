你有一个学生及其分数的列表，想把它们排好次序。Python 的 `sorted` 很乐意帮忙：

```python
students = [("Dara", 91), ("Ben", 38), ("Asha", 72), ("Eli", 47), ("Chen", 55)]
print(sorted(students))
```

输出：

```text
[('Asha', 72), ('Ben', 38), ('Chen', 55), ('Dara', 91), ('Eli', 47)]
```

这是字母次序——`sorted` 按每一对的第一项，也就是名字，来比较它们。但你想要的是按*分数*排序。你可以自己写一个排序函数，比较 `s[1]` 而不是 `s`，再写一个按名字长度排序的，再写一个倒着排序的……或者，你也可以交给 `sorted` 一个小函数，说明*比较什么*，其余的让它去做。这之所以可行，是因为在 Python 中函数也是值，就像数或列表一样：它可以存放在变量中，放进列表里，传给另一个函数，也可以由函数返回。

接收或返回其他函数的函数叫作**高阶函数**。它们让你只写一份通用的代码——排序、只保留某些项、转换每一项——再把具体的细节以函数的形式插进去。这一章讲怎样传递函数，怎样用 `lambda` 当场写出小函数，怎样使用 `map`、`filter` 和带 key 的 `sorted`，函数怎样构造并返回一个新函数，以及列表推导式怎样用简洁的方式写出许多同样的东西。

## 函数是值 {#sec-values}

当你写下 `def square(x): return x * x` 时，Python 会创建一个函数对象，并把它存放在变量 `square` 中，就像 `n = 5` 把一个整数存放在 `n` 中一样。写 `square(4)` 是*调用*这个函数；只写 `square`，不带括号，则只是指代它。

```python
def square(x):
    return x * x

f = square
print(f(4))
print(square)
tools = [square, abs, len]
print(tools[1](-7))
```

输出：

```text
16
<function square at 0x...>
7
```

（`at` 后面的数是内存地址，每次运行都会变化。）现在 `f` 和 `square` 是同一个函数的两个名字；`tools[1]` 是内置函数 `abs`，`tools[1](-7)` 调用了它。

::: definition 一等函数和高阶函数 {#def-higher-order}
如果在一种语言中，函数是值，可以存放在变量和数据结构中，可以作为实参传递，也可以作为结果返回，就说这种语言有**一等函数**。**高阶函数**是接收一个或多个函数作为实参，或者返回一个函数，或者两者兼有的函数。
:::

为什么需要这样做？看看这两个函数：

```python
def all_doubled(xs):
    result = []
    for x in xs:
        result.append(x * 2)
    return result

def all_lengths(words):
    result = []
    for w in words:
        result.append(len(w))
    return result
```

除了一个表达式以外，它们是同一个函数：一个里面是 `x * 2`，另一个里面是 `len(w)`。消除重复的通常办法，是把不同的部分变成参数——而在这里，不同的部分是一个*函数*。

::: example 用函数作参数 {#ex-apply-to-all}
编写一个函数 `apply_to_all(f, xs)`，同时完成上面两个函数的工作，并分别用 `len`、你自己的一个函数和 `str.upper` 来使用它。
::: solution
```python
def apply_to_all(f, xs):
    """返回一个新列表，其中是 xs 中每个 x 对应的 f(x)。"""
    result = []
    for x in xs:
        result.append(f(x))
    return result

def double(x):
    return x * 2

print(apply_to_all(double, [3, 1, 4]))
print(apply_to_all(len, ["map", "filter", "sorted"]))
print(apply_to_all(str.upper, ["a", "bc"]))
```

输出：

```text
[6, 2, 8]
[3, 6, 6]
['A', 'BC']
```

在 `apply_to_all` 内部，参数 `f` 存放着传入的那个函数，`f(x)` 则调用它。注意，我们传递的是 `double`，不是 `double()`：我们是把函数交出去，而不是调用它。`str.upper` 是字符串的 `upper` 方法，在这里当作接收一个字符串的普通函数来使用。
:::
:::

::: widget tracer
code: def apply_to_all(f, xs): |     """Return a new list holding f(x) for each x in xs.""" |     result = [] |     for x in xs: |         result.append(f(x)) |     return result | | def double(x): |     return x * 2 | | print(apply_to_all(double, [3, 1, 4])) | print(apply_to_all(len, ["map", "filter", "sorted"])) | print(apply_to_all(str.upper, ["a", "bc"]))
vars: x; result
caption: [[#ex-apply-to-all]]的程序。看第一次调用：`apply_to_all(<function double>, [3, 1, 4])`——交出去的是函数本身，而不是一个数。每当第5行运行 `f(x)` 时，就会调用 `double`，它的栈帧出现在调用栈的顶部，然后把答案返回给 `append`。在第二次和第三次调用中，`f` 是内置的 `len` 或 `str.upper`：第5行还是那一行，但工作是在 Python 内部一步完成的。
:::

把函数存放在字典里，就能巧妙地代替一长串 `if`/`elif`，这叫作**分派表**：先用键查出函数，再调用它。

::: example 使用分派表的计算器 {#ex-dispatch}
在一个由函数组成的字典中查找运算符，从而求出 `"6 * 7"` 这样的简单算式的值。
::: solution
```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    return a / b

operations = {"+": add, "-": subtract, "*": multiply, "/": divide}

for expression in ["6 * 7", "10 - 4", "9 / 2", "2 ^ 3"]:
    a, op, b = expression.split()
    if op in operations:
        print(expression, "=", operations[op](float(a), float(b)))
    else:
        print(expression, "= 未知的运算符", op)
```

输出：

```text
6 * 7 = 42.0
10 - 4 = 6.0
9 / 2 = 4.5
2 ^ 3 = 未知的运算符 ^
```

要增加一个新的运算符，只需在字典中增加一项；循环不用改动。`operations[op]` 是一个函数，`operations[op](float(a), float(b))` 用两个实参调用它。
:::
:::

## lambda 表达式 {#sec-lambda}

像 `double` 这样的小函数，常常只需要作为实参用一次。用 `def` 给每个都起个名字很笨拙，所以 Python 允许你当场把函数写成一个表达式。

::: definition lambda 表达式 {#def-lambda}
表达式 `lambda parameters: expression`（`lambda 参数: 表达式`）创建一个没有名字的函数，它接收所给的参数，并返回表达式的值。例如，`lambda x: x * 2` 是一个与 `double` 等价的函数，`lambda a, b: a + b` 与 `add` 等价。函数体必须是单独一个表达式：它不能含有语句，例如 `if` 块、循环或赋值，也没有 `return`（表达式的值会自动返回）。
:::

所以，`apply_to_all(lambda x: x * 2, [3, 1, 4])` 给出 `[6, 2, 8]`，根本不需要 `def`。lambda 可以使用条件*表达式*，例如 `lambda m: "及格" if m >= 40 else "不及格"`，因为那是表达式，而不是语句。

::: warning 误把传递写成调用
`sorted(students, key=mark_of())` 是一个常见的疏忽：那对括号会不带实参地*调用* `mark_of`，引发 `TypeError: mark_of() missing 1 required positional argument: 'student'`。而 `key=student[1]` 会以 `NameError` 失败，因为在那个地方并没有变量 `student`——你必须用一个函数把表达式包起来：`key=lambda student: student[1]`。经验法则：凡是应当是函数的实参，要么是不带括号的函数*名*，要么是一个 `lambda`。
:::

`lambda` 适用于简短的、只用一次的函数，就写在需要它的地方。如果一个函数需要名字、文档字符串、好几行代码，或者需要单独测试，就用 `def` 来写。写成 `double = lambda x: x * 2` 也能用，但代码风格指南不建议这样做：如果它值得起名字，那么 `def double(x):` 更清楚，而且它的名字会显示在回溯信息中。

## map 和 filter {#sec-map-filter}

处理列表时，有两种模式不断出现：*转换每一项*，和*只保留某些项*。Python 为它们各提供了一个内置的高阶函数。

::: definition map 和 filter {#def-map-filter}
- `map(f, xs)` 把函数 `f` 依次应用于 `xs` 的每一项，产生 `f(xs[0])`、`f(xs[1])`……
- `filter(p, xs)` 只产生 `xs` 中使 `p(x)` 为真的那些项 `x`。像 `p` 这样返回真或假的函数叫作**谓词**。

两者都是在需要时才一个一个地产生结果，而不是一下子建好一个列表；要得到列表，就用 `list(…)` 把它们包起来。
:::

```python
temps = [12.5, -3.0, 8.0, -1.5, 20.0]
print(list(map(lambda c: c * 9 / 5 + 32, temps)))
print(list(filter(lambda c: c < 0, temps)))
print(map(abs, temps))
```

输出：

```text
[54.5, 26.6, 46.4, 29.3, 68.0]
[-3.0, -1.5]
<map object at 0x...>
```

最后一行说明忘了写 `list` 会怎样：你看到的是 `map` 对象，而不是它的内容。（你仍然可以用 `for` 遍历它，但只能遍历一次。）

::: widget mapping
domain: 1; 2; 3; 4
codomain: 1; 4; 9; 16
map: 1>1; 2>4; 3>9; 4>16
then: 1>否; 4>是; 9>否; 16>是
target: 是; 否
editable: false
caption: `map(lambda x: x * x, [1, 2, 3, 4])` 把每一项送到它的平方：这是第一组箭头。第二组箭头是 `filter` 将要应用的谓词 `lambda y: y % 2 == 0`：只有4和16被送到“是”，所以 `list(filter(lambda y: y % 2 == 0, map(lambda x: x * x, [1, 2, 3, 4])))` 是 `[4, 16]`。map 改变每个值，但绝不改变项数；filter 绝不改变任何值，但可能丢掉一些项。
:::

许多问题都可以这样回答：把两者串起来，再用 `sum`、`max`、`min`、`len`、`any` 或 `all` 之类的内置函数来汇总。从里往外读这样的一串，就能依次知道各个步骤。

::: example 偶数的平方 {#ex-even-squares}
用 `map`、`filter` 和 `sum` 求小于$20$的偶数的平方和，然后用循环做同样的事，并检查两者一致。
::: solution
```python
evens = filter(lambda n: n % 2 == 0, range(20))
squares = map(lambda n: n * n, evens)
print(sum(squares))

total = 0
for n in range(20):
    if n % 2 == 0:
        total = total + n * n
print(total)
```

输出：

```text
1140
1140
```

$0 + 4 + 16 + 36 + 64 + 100 + 144 + 196 + 256 + 324 = 1140$。循环一遍就完成的事，那一串函数把它描述成三个步骤——挑选、转换、相加——两者都正确。你更喜欢哪一个，主要看哪个读起来更好；[[#sec-comprehensions]]中的推导式是第三种写法。
:::
:::

::: quiz
`list(filter(lambda w: len(w) > 3, map(str.upper, ["map", "list", "if", "key"])))` 是什么？
- [ ] `['map', 'list', 'if', 'key']`
- [x] `['LIST']`
- [ ] `['MAP', 'LIST', 'KEY']`
- [ ] `['list']`
::: solution
从里往外读。`map(str.upper, …)` 给出 `'MAP', 'LIST', 'IF', 'KEY'`。filter 保留长度超过$3$个字符的单词：只有 `'LIST'`。变成大写并不改变长度，所以这里两个步骤谁先谁后都没关系，但结果是大写的。
:::
:::

## 用 key 排序 {#sec-sorting}

现在我们可以解决本章开头的问题了。`sorted`、`min`、`max` 和列表的方法 `sort` 都接受一个关键字参数 `key`：它是一个函数，应用于每一项，得到用来比较的值。

::: definition 按 key 排序 {#def-key}
`sorted(xs, key=f)` 返回一个由 `xs` 的各项组成的新列表，排列的次序使 `f(item)` 从小到大；`reverse=True` 则从大到小。各项本身并不改变——`f` 只决定次序。`min(xs, key=f)` 和 `max(xs, key=f)` 返回 `f(item)` 最小或最大的那一项。Python 的排序是**稳定**的：key 相等的各项保持原来的先后次序。
:::

::: example 给学生排名 {#ex-ranking}
把学生按分数排序，列出前三名，并找出分数最高的学生。
::: solution
```python
students = [("Dara", 91), ("Ben", 38), ("Asha", 72), ("Eli", 47), ("Chen", 55)]

def mark_of(student):
    return student[1]

print(sorted(students, key=mark_of))
print(sorted(students, key=mark_of, reverse=True)[:3])
print(max(students, key=mark_of))
```

输出：

```text
[('Ben', 38), ('Eli', 47), ('Chen', 55), ('Asha', 72), ('Dara', 91)]
[('Dara', 91), ('Asha', 72), ('Chen', 55)]
('Dara', 91)
```

`max(students, key=mark_of)` 返回的是整个一对，而不只是$91$：key 决定*哪一项*最大，返回的则是那一项本身。如果用 lambda，就完全不需要 `mark_of`：`key=lambda s: s[1]`。
:::
:::

还有两个技巧使 key 的威力大增。要不分大小写地比较文字，就用 `key=str.lower`：`sorted(["eve", "Bob", "alice", "Dan"])` 给出 `['Bob', 'Dan', 'alice', 'eve']`，因为在字符编码中大写字母排在小写字母前面；而加上 `key=str.lower`，就给出 `['alice', 'Bob', 'Dan', 'eve']`。要同时按几个方面排序，就让 key 返回一个**元组**：元组是逐项比较的，所以 `key=lambda s: (s["form"], s["name"])` 先按班级排序，同一个班级内再按名字排序。在数的前面加一个负号，就只把那一部分的次序倒过来。

::: example 按两个 key 排序 {#ex-two-keys}
把这些记录按班级排序（A 在 B 前面），同一个班级内按分数从高到低排序，分数相同的按名字的字母次序排列。

```python
students = [
    {"name": "Asha", "form": "10B", "mark": 72},
    {"name": "Ben", "form": "10A", "mark": 38},
    {"name": "Chen", "form": "10B", "mark": 55},
    {"name": "Dara", "form": "10A", "mark": 91},
    {"name": "Eli", "form": "10B", "mark": 72},
]
```
::: solution
```python
for s in sorted(students, key=lambda s: (s["form"], -s["mark"], s["name"])):
    print(s["form"], s["mark"], s["name"])
```

输出：

```text
10A 91 Dara
10A 38 Ben
10B 72 Asha
10B 72 Eli
10B 55 Chen
```

Asha 的 key 是 `("10B", -72, "Asha")`。比较元组时，先看班级；只有班级相同时，才比较$-72$与$-55$，而$-72$更小，所以分数较高的排在前面。Asha 和 Eli 的班级和分数都相同，所以由名字决定先后。
:::
:::

::: warning sort 会改变列表，并返回 None
`names.sort()` 把列表 `names` **就地**排序，并返回 `None`；`sorted(names)` 不改动 `names`，而是返回一个排好序的**新**列表。所以 `ranked = names.sort()` 会把 `ranked` 设为 `None`，后面的 `ranked[0]` 就会以 `TypeError: 'NoneType' object is not subscriptable` 失败。需要一个结果时，用 `sorted`；想改变列表本身而不需要结果时，用 `.sort()`。
:::

## 返回函数的函数 {#sec-returning}

函数也可以*创建*一个函数并返回它。内层的函数在外层函数里面用 `def`（或 `lambda`）定义，外层函数每运行一次，就定义一次。

```python
def make_multiplier(k):
    """返回一个把实参乘以 k 的函数。"""
    def multiply(x):
        return k * x
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10), make_multiplier(5)(4))
```

输出：

```text
20 30 20
```

每次调用 `make_multiplier` 都会构造一个新的 `multiply` 函数。了不起的是，在 `make_multiplier` 返回之后，`multiply` 仍然知道 `k` 的值：`double` 记住了$k = 2$，`triple` 记住了$k = 3$。一个函数，连同它从自己被创建的地方记住的变量，叫作**闭包**。有了闭包，你就能用一个模板造出一族函数——任意倍数的乘法器、任意范围的验证器、任意语言的问候语。

::: example 复合函数 {#ex-compose}
编写 `compose(g, f)`，返回函数$x \mapsto g(f(x))$——“先$f$，后$g$”。用$f(x) = x + 1$和$g(x) = x^2$说明次序很重要。
::: solution
```python
def compose(g, f):
    """返回函数 x -> g(f(x))。"""
    return lambda x: g(f(x))

add1 = lambda x: x + 1
square = lambda x: x * x
print(compose(square, add1)(3))
print(compose(add1, square)(3))
```

输出：

```text
16
10
```

`compose(square, add1)(3)` 先加一，$3 + 1 = 4$，再平方，得$16$。`compose(add1, square)(3)` 先平方，得$9$，再加一，得$10$。复合不满足交换律——你在数学的图形变换中遇到过同样的事实（[中小学数学图谱](/a/school/)）。
:::
:::

::: quiz
执行 `f = make_multiplier(4)` 和 `g = make_multiplier(f(2))` 之后，`g(3)` 是多少？
- [ ] $12$
- [x] $24$
- [ ] $8$
- [ ] $32$
::: solution
`f` 把数乘以$4$，所以 `f(2)` 是$8$，`g` 是一个把数乘以$8$的函数。于是 `g(3)` 是$24$。$8$这个值只在创建 `g` 时算了一次，`g` 会记住它。
:::
:::

## 列表推导式 {#sec-comprehensions}

Python 有一种简洁的方式，可以直接写出“转换加筛选”的模式，不需要 `map`、`filter` 或 `lambda`。

::: definition 列表推导式 {#def-comprehension}
**列表推导式** `[expression for item in iterable if condition]`（`[表达式 for 项 in 可迭代对象 if 条件]`）构造一个新列表：对可迭代对象中每个使条件为真的 `item`，把表达式的值加进去。`if condition` 部分可以省略。
:::

::: theorem 推导式就是循环 {#thm-comprehension}
设 `e` 和 `c` 是可以使用 `x` 的表达式，那么推导式 `result = [e for x in xs if c]` 给出的列表，与下面的循环相同：

```text
result ← 空列表
FOR EACH x IN xs
    IF c THEN
        把 e 追加到 result
    ENDIF
ENDFOR
```

也与 `list(map(lambda x: e, filter(lambda x: c, xs)))` 给出的列表相同。
:::

::: proof
三者都依次访问 `xs` 的各项，对每一项检验 `c`，并对通过检验的项，追加用同一个 `x` 算出的 `e` 的值。推导式的定义就是恰好做循环所做的事。在 map–filter 的串联中，`filter` 依次传下去的恰好是使 `c` 为真的那些项，而 `map` 把每一项换成 `e`，所以得到的列表含有同样的值，次序也相同。（有一个小小的区别：推导式中的变量 `x` 是推导式的局部变量，之后就不存在了；而循环结束后，`x` 中还留着最后一项。）
:::

跟踪器运行的是循环的形式，也就是推导式在幕后所做的事。

::: widget tracer
code: words = ["loop", "if", "function", "map", "list"] | result = [] | for w in words: |     if len(w) > 3: |         result.append(w.upper()) | print(result)
vars: w; result
caption: `[w.upper() for w in words if len(w) > 3]` 背后的循环。单步运行：每个单词都要检验，只有长度超过三个字母的单词才会变成大写并追加进去。推导式用一行说出了同样的意思，次序是“加入什么，从哪里来，要哪些”。
:::

```python
words = ["loop", "if", "function", "map", "list"]
print([w.upper() for w in words if len(w) > 3])
print([len(w) for w in words])
print(sum([n * n for n in range(20) if n % 2 == 0]))
lengths = {w: len(w) for w in words}
print(lengths)
```

输出：

```text
['LOOP', 'FUNCTION', 'LIST']
[4, 2, 8, 3, 4]
1140
{'loop': 4, 'if': 2, 'function': 8, 'map': 3, 'list': 4}
```

最后一个例子是**字典推导式**：`{key: value for …}`。在 Python 中，人们通常更喜欢推导式，而不是带 `lambda` 的 `map` 和 `filter`，因为推导式可以从左往右读，又不需要 `lambda`。当函数已经有名字时，`map` 仍然很简洁：`list(map(int, ["3", "14", "15"]))` 给出 `[3, 14, 15]`。

::: warning 巧妙不等于清楚
能写在一行里、读起来像一句话的推导式非常好。而一个里面有两个 `for`、一个 `if` 和一个条件表达式的推导式就是谜题，把四个 `map` 和 `filter` 串在一起也一样。如果你得停下来琢磨它在做什么，别人也一样；那就改写成变量名起得好的循环（[[programming-techniques/code-quality]]）。高阶函数的目的是减少重复、让意图更清楚，而不是不惜一切代价减少行数。
:::

::: application 无处不在的回调
把一个函数传出去，让别的代码在以后调用它，这叫作**回调**，许多现代软件就是这样组织的。图形界面程序中的按钮，会得到一个被点击时要调用的函数；网页会交给浏览器一个函数，在服务器的数据到达时运行；游戏引擎每秒调用你的 `update` 函数六十次。在每种情况下，通用的代码（按钮、浏览器、引擎）都由别人写好一次，而你把具体的行为以函数的形式插进去——这正是带 `key` 的 `sorted` 的思想。
:::

::: history
把函数当作值的思想来自逻辑学。20世纪30年代，美国数学家阿隆佐·丘奇（Alonzo Church）建立了**λ 演算**，在这个系统中一切都是函数，用希腊字母 λ 来书写——Python 的关键字叫 `lambda`，原因就在这里。1936年，丘奇用它证明了有些数学问题不能用任何机械的方法解决；同一年，艾伦·图灵（Alan Turing）用他的机器得到了这个结果（[[theory-of-computation]]）。约翰·麦卡锡（John McCarthy）在1958–1960年前后把丘奇的记号用到了 LISP 中，从此 LISP 程序员就一直把函数传给函数。1994年的 Python 1.0 版包含了 `lambda`、`map`、`filter` 和 `reduce`，而从函数式语言 Haskell 改编来的列表推导式，在2000年随 Python 2.0 到来。
:::

## 接下来学什么

用 key 排序和筛选记录，是[[working-with-data]]中以及处理[[programming-techniques/data-formats]]里的 CSV 和 JSON 数据时的日常工具。[[programming-techniques/efficiency-in-practice]]用一个高阶函数——带缓存的装饰器——使缓慢的递归函数变快。在[[object-oriented-programming/polymorphism]]中，你会看到一个相关的思想：同一段代码可以用于任何具有合适方法的对象；而在[[algorithms-2/greedy-algorithms]]和[[algorithms-2/shortest-paths]]中，按 key 排序和选择正是算法的核心。在大学里，函数式程序设计语言用本章的思想构造整个程序（[计算机科学图谱](/a/cs/)）。

::: summary
- 函数是**值**：可以存储，可以作为实参传递，也可以作为结果返回。**高阶函数**接收函数或返回函数。
- 传递函数时，写*不带*括号的函数名；或者为简短的、只用一次的函数写一个 **lambda**：`lambda x: expression`。
- `map(f, xs)` 转换每一项；`filter(p, xs)` 保留使谓词为真的项；用 `list(…)` 把它们包起来。
- `sorted`、`min` 和 `max` 接收一个 `key` 函数；让 key 返回元组，就能按几个字段排序；用 `reverse=True` 或负号可以从大到小排序。`.sort()` 改变列表，并返回 `None`。
- 函数可以构造并返回一个新函数；**闭包**会记住创建它的那个函数的变量。
- **列表推导式** `[e for x in xs if c]` 是把“转换加筛选”的循环写成一行；它比带 `lambda` 的 `map`/`filter` 更好，但如果写成一行很难读懂，就宁可用普通的循环。
:::

## 习题

::: exercise 预测输出 {level=1}
这几行输出什么？

```python
print(list(map(lambda x: x * 2 + 1, [1, 2, 3])))
print(list(filter(lambda w: "o" in w, ["loop", "if", "for", "map"])))
print(sorted(["loop", "if", "function", "map"], key=len))
```
::: solution
输出：

```text
[3, 5, 7]
['loop', 'for']
['if', 'map', 'loop', 'function']
```

第一行乘以二再加一。第二行保留含有字母 `o` 的单词。第三行按长度排序：$2, 3, 4, 8$。
:::
:::

::: exercise 写出 lambda {level=1}
为下面每一项写一个 lambda 表达式：(a) 字符串的最后一个字符；(b) 一个数是否在1到10之间（包括两端）；(c) 两个数中较大的一个；(d) 对一个整数给出 `"偶数"` 或 `"奇数"`。
::: solution
(a) `lambda s: s[-1]` (b) `lambda n: 1 <= n <= 10` (c) `lambda a, b: a if a > b else b`（内置函数 `max` 的作用相同）(d) `lambda n: "偶数" if n % 2 == 0 else "奇数"`。每个函数体都是单独一个表达式；(c) 和 (d) 使用的是条件表达式，这是允许的，而不是 `if` 语句，那是不允许的。
:::
:::

::: exercise 最长和最短 {level=1}
用带 `key=len` 的 `max` 和 `min`，找出 `["recursion", "map", "lambda", "key", "closure"]` 中最长和最短的单词。如果两个单词一样长，返回的是哪一个？
::: solution
```python
words = ["recursion", "map", "lambda", "key", "closure"]
print(max(words, key=len), min(words, key=len))
```

输出：

```text
recursion map
```

`map` 和 `key` 都有$3$个字母；`min` 返回列表中并列各项里的**第一个**，也就是 `map`。（`max` 也是这样。）
:::
:::

::: exercise 挑选、转换、相加 {level=2 check="1140"}
在 `sum` 里使用一个列表推导式，计算从$0$到$19$的偶数的平方和，并与[[#ex-even-squares]]核对。（填写这个和。）
::: solution
```python
print(sum([n * n for n in range(20) if n % 2 == 0]))
```

输出：

```text
1140
```

推导式列出$0, 4, 16, \dots, 324$，`sum` 把它们加起来。（甚至可以去掉方括号——`sum(n * n for n in range(20) if n % 2 == 0)`——这就成了一个*生成器表达式*，它把各个值一个一个地交给 `sum`，而不建立列表。）
:::
:::

::: exercise 找出错误 {level=2}
这个程序本应输出最高的三个分数，但它崩溃了。解释原因并改正它。

```python
scores = [64, 82, 47, 91, 75]
ranked = scores.sort(reverse=True)
print(ranked[:3])
```
::: solution
它以 `TypeError: 'NoneType' object is not subscriptable` 失败。`scores.sort(…)` 把 `scores` 就地排序，并返回 `None`，所以 `ranked` 是 `None`。应当使用返回新列表的 `sorted`：

```python
scores = [64, 82, 47, 91, 75]
ranked = sorted(scores, reverse=True)
print(ranked[:3])
```

输出：

```text
[91, 82, 75]
```
:::
:::

::: exercise 循环与推导式 {level=2}
(a) 改写成列表推导式：

```python
initials = []
for name in ["Asha", "ben", "Chen", "dara"]:
    if name[0].isupper():
        initials.append(name[0])
```

(b) 改写成循环：`pairs = [(n, n * n) for n in range(1, 6) if n != 3]`。
::: solution
(a) `initials = [name[0] for name in ["Asha", "ben", "Chen", "dara"] if name[0].isupper()]`，给出 `['A', 'C']`。

(b)

```python
pairs = []
for n in range(1, 6):
    if n != 3:
        pairs.append((n, n * n))
print(pairs)
```

输出：

```text
[(1, 1), (2, 4), (4, 16), (5, 25)]
```

在每种情况下，推导式的三个部分——表达式、`for`、`if`——都与循环的三个部分相对应，正如[[#thm-comprehension]]所说。
:::
:::

::: exercise 闭包 {level=2}
编写 `make_range_check(low, high)`，它返回一个谓词，对从 `low` 到 `high`（包括两端）的数为 `True`。用它创建 `valid_age`（0到120）和 `valid_percent`（0到100），并用 `filter` 和 `valid_percent` 清理列表 `[55, 101, -4, 100, 0, 73.5]`。
::: solution
```python
def make_range_check(low, high):
    """返回一个函数，检验一个数是否在 [low, high] 中。"""
    return lambda x: low <= x <= high

valid_age = make_range_check(0, 120)
valid_percent = make_range_check(0, 100)
print(valid_age(130), valid_percent(100))
print(list(filter(valid_percent, [55, 101, -4, 100, 0, 73.5])))
```

输出：

```text
False True
[55, 100, 0, 73.5]
```

每个谓词都记住了自己的 `low` 和 `high`。现在，一个通用的函数就能造出程序需要的每一种范围检查（[[programming-techniques/error-handling#def-validation]]）。
:::
:::

::: exercise 反复应用一个函数 {level=3 check="31"}
编写 `apply_n(f, n, x)`，它把 `f` 对 `x` 一共应用 `n` 次：`apply_n(f, 3, x)` 是 `f(f(f(x)))`，`apply_n(f, 0, x)` 是 `x`。`apply_n(lambda x: 2 * x + 1, 5, 0)` 是多少？然后编写 `repeated(f, n)`，它*返回函数* $x \mapsto$ `apply_n(f, n, x)`。（填写第一个调用的值。）
::: solution
```python
def apply_n(f, n, x):
    """返回对 x 应用 n 次 f 的结果。"""
    for _ in range(n):
        x = f(x)
    return x

def repeated(f, n):
    """返回应用 n 次 f 的函数。"""
    return lambda x: apply_n(f, n, x)

print(apply_n(lambda x: 2 * x + 1, 5, 0))
add_ten = repeated(lambda x: x + 1, 10)
print(add_ten(5))
```

输出：

```text
31
15
```

从$0$开始：$1, 3, 7, 15, 31$——每个值都比$2$的某次幂小一，所以$n$步之后的值是$2^n - 1$。变量 `_` 是一个约定俗成的名字，用于不会被使用的循环变量。
:::
:::

::: exercise 联赛积分榜 {level=3}
每支球队是一个字典，键为 `"team"`（队名）、`"won"`（胜）、`"drawn"`（平）和 `"lost"`（负）。每胜一场得$3$分，每平一场得$1$分。编写一个程序，输出下面这些球队的积分榜，先按积分排序（高的在前），再按胜场数排序（多的在前），最后按队名排序（A 到 Z）：

```python
teams = [
    {"team": "Kestrels", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Badgers", "won": 2, "drawn": 4, "lost": 0},
    {"team": "Otters", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Foxes", "won": 4, "drawn": 0, "lost": 2},
]
```
::: solution
`points` 要用两次，所以把它写成有名字的函数；排序时用元组作 key，并在“高的在前”的部分前面加上负号：

```python
teams = [
    {"team": "Kestrels", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Badgers", "won": 2, "drawn": 4, "lost": 0},
    {"team": "Otters", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Foxes", "won": 4, "drawn": 0, "lost": 2},
]

def points(t):
    return 3 * t["won"] + t["drawn"]

table = sorted(teams, key=lambda t: (-points(t), -t["won"], t["team"]))
for position, t in enumerate(table, start=1):
    print(position, t["team"], points(t))
```

输出：

```text
1 Foxes 12
2 Kestrels 10
3 Otters 10
4 Badgers 10
```

Foxes 有$12$分。Badgers、Kestrels 和 Otters 都是$10$分。在它们之中，`-t["won"]` 让胜场*更多*的排在前面，所以 Kestrels 和 Otters（各胜$3$场）排在 Badgers（胜$2$场）上面，而 Kestrels 和 Otters 之间由队名决定先后。`enumerate(table, start=1)` 从$1$开始给名次编号。设计上有一点值得注意：只用 `key=points, reverse=True` 排序，也会把 Foxes 排在最前面，但由于排序是稳定的，三支$10$分的球队会保持输入时的先后次序（Kestrels、Badgers、Otters）——于是 Badgers 就错误地排到了 Otters 上面。
:::
:::
