一家博物馆请你写一个计算票价的函数：16岁以下£6，16到64岁£9.50，65岁或以上£7。你写好了，试了 `ticket_price(30)`，得到 `9.5`，就把它交了出去。一周之后来了一封投诉信：一位65岁的参观者被收了成人全价。函数中有一处该用 `<` 的地方用了 `<=`，而你做的那唯一一次测试永远不可能发现它，因为$30$离出错的地方很远。

测试并不是“把程序运行一次，看看能不能用”。它是有意识地去寻找最有可能暴露缺陷的输入，在运行程序*之前*就写下预期的答案，并且——最好——让整个过程自动进行，以便每次修改之后都能重来一遍。在这一章里，你将学习怎样选择测试数据（正常、边界和错误数据），怎样写测试计划，怎样用 `assert` 和 `pytest` 工具把它变成自动测试，并弄清测试究竟能证明什么、不能证明什么。在此过程中，我们还要理清两个容易混淆的词：**验证输入**（validation）和**验证程序**（verification）。

## 验证输入与验证程序 {#sec-v-and-v}

::: definition 验证输入与验证程序 {#def-v-and-v}
- **输入验证**（validation）检查进入程序的*数据*是否合理——是否存在、类型是否正确、是否在范围内、格式是否正确——然后才使用它（[[programming-techniques/error-handling#def-validation]]）。
- **程序验证**（verification）检查一个*程序*是否做了规格说明所说的事：对每个输入，它是否都产生应有的输出。测试是验证程序的主要实用方法；正确性证明（[[programming-techniques/recursion#thm-induction]]）是另一种方法。
:::

在软件工程中，你还会遇到第三种含义：对整个产品的 *validation*（确认）问的是“我们造的是不是**对的**东西？”（它是否满足用户真正的需要？），而 *verification*（验证）问的是“我们有没有把东西**造对**？”（它是否符合规格说明？）。考试中关于输入的题目通常指第一种含义：范围检查就是输入验证。这一章讲的是验证程序——其中包括验证它们的输入验证是否有效。

两者在一个地方相遇。一个会验证输入的程序，本身也必须用*无效的*输入来测试，以确认它能抓住这些输入。正因为如此，每一份好的测试计划都包含程序应当**拒绝**的数据。

## 选择测试数据 {#sec-test-data}

一个接收年龄的函数，有一百多个可能的有效输入，还有无穷多个无效输入。我们不可能全部试一遍，所以要挑选少数几个最有可能暴露缺陷的。

::: definition 正常数据、边界数据和错误数据 {#def-test-data}
- **正常**（典型）数据：程序平常会收到的那种有效输入，稳稳地处在允许范围之内。它检查程序究竟能不能用。
- **边界**数据：每个范围**边缘**上的值，以及紧挨着边缘两侧的值，有效的和无效的都包括。它检查每个比较是不是用对了（`<` 还是 `<=`）。
- **错误**（无效）数据：应当被拒绝的输入——类型不对、超出范围、为空、格式不对。它检查输入验证和错误处理是否有效。

有些课程大纲还提到**极端**数据：处在允许范围最两端的有效值，例如允许的最大年龄。它们就是整个范围的边界值。
:::

为什么要测边界？因为缺陷就聚集在比较的地方。一个把 `<=` 写成 `<` 的程序，*除了一个输入以外*，对所有输入的表现都正确：那一个就是边界本身。正常数据几乎从来不会碰上它。

::: theorem 边界值测试 {#thm-boundary}
设规格说明把整数输入划分成若干个应当同样对待的范围（**等价类**），例如$0$–$15$、$16$–$64$和$65$–$120$。如果程序通过与边界值作比较来判断属于哪个范围，那么，使*一个*边界落入错误范围的缺陷——该用 `<=` 的地方用了 `<`，或者反过来，或者边界差了一——只要测试那个边界两侧的两个值，就能被发现。
:::

::: proof
取一个位于$b - 1$（属于一个等价类）与$b$（属于下一个等价类）之间的边界。正确的比较是 `age < b`（或者等价的 `age <= b - 1`）。有缺陷的版本把分界线移动了一个单位：`age <= b` 把$b$放进了错误的等价类，`age < b - 1` 把$b - 1$放进了错误的等价类。凡是正确的比较与有缺陷的比较处理得不同的值，就是$b - 1$和$b$这两个；同时测试它们，无论存在哪一种缺陷，两个测试中总有一个会给出错误等价类的答案，因而不通过。而在离$b$更远的任何值处测试，三种比较给出的答案都相同，所以无法区分它们。
:::

下图把博物馆的票价画成年龄的函数。每一段水平线是一个等价类；竖线是边界；标出的点是边界测试。

::: widget plot
f: if(x < 16, 6, if(x < 65, 9.5, 7))
x: 0, 100
y: 0, 12
vlines: 16; 65
points: 15,6; 16,9.5; 64,9.5; 65,7
caption: 票价与年龄的关系。正常数据在每段水平线的中间测试一个点；边界数据测试每个跳跃处两侧的点（15和16，64和65）。把 `<` 写成 `<=`，会使一个跳跃向右移动一步——在30岁处看不出来，用65岁测试则立刻抓住它。
:::

## 测试计划 {#sec-test-plan}

在运行任何测试之前，先把它们写成一份**测试计划**：一张表格，对每个测试写明目的、数据、数据的类型和**预期结果**。先写预期结果很重要：如果看到输出之后再去推算，你往往就会认同程序输出的任何东西。

::: example 票价的测试计划 {#ex-test-plan}
为 `ticket_price(age)` 写一份测试计划，它的规格说明是：16岁以下，£6.00；16到64岁，£9.50；65岁及以上，£7.00；年龄必须是从0到120的整数，其他任何输入都引发 `ValueError`。
::: solution
| 编号 | 目的 | 数据 | 类型 | 预期 |
|---|---|---|---|---|
| 1 | 儿童票价 | 8 | 正常 | 6.00 |
| 2 | 成人票价 | 30 | 正常 | 9.50 |
| 3 | 老人票价 | 80 | 正常 | 7.00 |
| 4 | 儿童的最大年龄 | 15 | 边界 | 6.00 |
| 5 | 成人的最小年龄 | 16 | 边界 | 9.50 |
| 6 | 成人的最大年龄 | 64 | 边界 | 9.50 |
| 7 | 老人的最小年龄 | 65 | 边界 | 7.00 |
| 8 | 允许的最小年龄 | 0 | 边界（极端） | 6.00 |
| 9 | 允许的最大年龄 | 120 | 边界（极端） | 7.00 |
| 10 | 刚刚低于范围 | −1 | 错误 | `ValueError` |
| 11 | 刚刚高于范围 | 121 | 错误 | `ValueError` |
| 12 | 不是整数 | 15.5 | 错误 | `ValueError` |
| 13 | 类型不对 | `"ten"` | 错误 | `ValueError` |

十三个测试覆盖了每个等价类、每个边界的两侧，以及好几种无效输入。运行测试时，还要再加两列——**实际结果**和**通过/不通过**——如果是课程项目，还要附上证据，例如每次运行的截图（[[software-projects/testing-strategy]]）。
:::
:::

下面这个版本的函数，恰好带有本章开头所说的那个缺陷。计划中只有测试7不通过。

```python
def ticket_price(age):
    """返回给定年龄的参观者的票价（单位：英镑）。

    16 岁以下：6.00；16 到 64 岁：9.50；65 岁及以上：7.00。
    如果 age 不是从 0 到 120 的整数，就引发 ValueError。
    """
    if not isinstance(age, int) or age < 0 or age > 120:
        raise ValueError("年龄必须是从 0 到 120 的整数")
    if age < 16:
        return 6.00
    if age <= 65:
        return 9.50
    return 7.00
```

跟踪器对票价规则运行一次**表驱动**测试：测试数据和预期结果是两个列表，一个循环把每个实际结果与预期结果相比较。

::: widget tracer
code: ages = [8, 15, 16, 64, 65, 120] | expected = [6, 6, 9.5, 9.5, 7, 7] | for i in range(len(ages)): |     age = ages[i] |     if age < 16: |         price = 6 |     elif age <= 65: |         price = 9.5 |     else: |         price = 7 |     if price == expected[i]: |         print(age, "pass") |     else: |         print(age, "FAIL: got", price, "expected", expected[i])
vars: i; age; price
caption: 用六个测试检查有缺陷的票价规则（`age <= 65`）。单步运行：除了边界65岁以外，每个测试都通过（pass 表示通过，FAIL 表示不通过）。然后想象测试列表中没有64和65——那样每个测试都会通过，缺陷就会随程序一起交付出去。用一个循环逐一检查表中的各个用例，是自动测试最简单的形式。
:::

::: quiz
一个函数接受从$0$到$100$的考试分数，$50$分或以上为及格。哪一组测试是最好的**边界**测试？
- [ ] $25$、$75$
- [ ] $0$、$100$
- [x] $-1$、$0$、$49$、$50$、$100$、$101$
- [ ] $50$
::: solution
有三个边界：有效范围的底端（$0$，以及刚刚超出的$-1$）、及格线（$49$和$50$），以及范围的顶端（$100$，以及刚刚超出的$101$）。测试每个边界的两侧，才能抓住 `<` 与 `<=` 混淆的缺陷。$25$和$75$是正常数据；只测$0$和$100$，则漏掉了及格线和无效的一侧。
:::
:::

## 用 assert 编写自动测试 {#sec-assert-tests}

每次修改之后都用手工运行十三个测试，实在太枯燥，所以人们慢慢就不做了。解决的办法是把测试写成代码。最简单的方式是写一个由 `assert` 语句组成的**测试函数**，每条语句说明某次调用应当给出预期的结果：

```python
def test_ticket_price():
    assert ticket_price(8) == 6.00
    assert ticket_price(15) == 6.00
    assert ticket_price(16) == 9.50
    assert ticket_price(64) == 9.50
    assert ticket_price(65) == 7.00
    assert ticket_price(120) == 7.00

test_ticket_price()
print("全部测试通过")
```

如果每个断言都成立，程序就输出 `全部测试通过`。如果有一个不成立，Python 就在那一行以 `AssertionError` 停止，回溯信息会显示是哪个测试。使用有缺陷的 `<= 65` 时，程序停在对$65$的测试处；把比较改正为 `age < 65` 之后，它输出：

```text
全部测试通过
```

现在运行测试毫不费力，所以*每次*修改之后都可以运行它们。这会改变你工作的方式：你可以整理代码、给它提速或者增加功能，几秒钟之内就知道有没有弄坏原来正常的东西。检查原有的行为在修改之后是否仍然正常的测试，叫作**回归测试**，你改正的每一个错误都应当留下一个这样的测试（[[programming-techniques/debugging-strategies#alg-debugging]]）。

::: warning 比较浮点数结果
像 `assert average([1, 2]) == 1.5` 这样的测试没有问题，因为$1.5$在二进制中是精确的。但 `assert 0.1 + 0.2 == 0.3` **不会通过**：和是 `0.30000000000000004`（[[data-representation]]）。检查含有小数的计算结果时，要改为允许一定误差的比较：`assert abs(result - 0.3) < 1e-9`，或者 `math.isclose(result, 0.3)`，在 pytest 中则是 `result == pytest.approx(0.3)`。本章中的票价之所以可以精确地比较，只是因为它们是作为固定的值返回的，而不是计算出来的。
:::

## 用 pytest 测试 {#sec-pytest}

单独使用 `assert`，遇到第一个不通过的测试就会停止，而且给出的信息很少。专业的 Python 程序员使用**测试框架**；最流行的是 **pytest**（用 `pip install pytest` 安装；它不是标准 Python 的一部分）。使用 pytest 时，你要：

1. 把测试放进一个名字以 `test_` 开头的文件，例如 `test_tickets.py`；
2. 把每个测试写成一个名字以 `test_` 开头的函数，里面用普通的 `assert`；
3. 在那个文件夹中运行 `pytest`。它会找到每个测试文件和测试函数，**分别**运行每一个，并报告每个不通过的测试以及其中涉及的值。

::: example 一个 pytest 测试文件 {#ex-pytest}
把（带有 `<= 65` 缺陷的）`ticket_price` 放进 `tickets.py`，把测试计划写成 pytest 测试，并运行它们。
::: solution
`test_tickets.py`：

```python
import pytest
from tickets import ticket_price

def test_normal_ages():
    assert ticket_price(8) == 6.00
    assert ticket_price(30) == 9.50
    assert ticket_price(80) == 7.00

def test_child_adult_boundary():
    assert ticket_price(15) == 6.00
    assert ticket_price(16) == 9.50

def test_adult_senior_boundary():
    assert ticket_price(64) == 9.50
    assert ticket_price(65) == 7.00

def test_extreme_ages():
    assert ticket_price(0) == 6.00
    assert ticket_price(120) == 7.00

def test_erroneous_ages():
    for bad in [-1, 121, 15.5, "ten"]:
        with pytest.raises(ValueError):
            ticket_price(bad)
```

运行它（`-q` 表示要简短形式的报告）：

```console
$ pytest -q
..F..                                                                    [100%]
=================================== FAILURES ===================================
__________________________ test_adult_senior_boundary __________________________

    def test_adult_senior_boundary():
        assert ticket_price(64) == 9.50
>       assert ticket_price(65) == 7.00
E       assert 9.5 == 7.0
E        +  where 9.5 = ticket_price(65)

test_tickets.py:15: AssertionError
=========================== short test summary info ============================
FAILED test_tickets.py::test_adult_senior_boundary - assert 9.5 == 7.0
1 failed, 4 passed in 0.04s
```

每个点是一个通过的测试函数，`F` 是一个不通过的。报告显示了不通过的那一行和实际的值：`ticket_price(65)` 返回 `9.5`，而预期是 `7.0`——这直接指向了与$65$的比较。把 `age <= 65` 改成 `age < 65` 之后，运行结果以 `5 passed`（5个通过）结尾。（末尾的时间每次运行都会不同。）

`with pytest.raises(ValueError):` 检查缩进的那次调用**确实**引发了 `ValueError`；如果它什么也没有引发，或者引发了别的异常，测试就不通过。错误数据就是这样测试的。
:::
:::

把测试分成几个小函数，每个都用它检查的内容来命名，这样在你还没有细看之前，不通过的报告就已经告诉你*哪条*规则被破坏了。

## 黑盒与白盒 {#sec-boxes}

上面的测试计划是只根据规格说明写出来的，没有看代码。这叫作**黑盒测试**：程序是一个你看不到内部的盒子，你测试的是它的输出是否符合规格说明。**白盒测试**则利用代码本身来选择测试——特别是确保每个 `if` 和每个循环的每个分支都至少执行一次。两者发现的缺陷不同：黑盒测试能发现程序员完全忘了处理的情况；白盒测试能发现从未被任何测试运行过、因而可能藏着任何问题的代码。

一个简单的白盒度量是**分支覆盖率**：在代码的各个分支中，测试使程序走过的分支所占的比例。`coverage.py` 之类的工具可以自动测量它。在 `ticket_price` 中有四个分支——那个 `raise` 和三个 `return`——测试计划全部到达了。

::: example 邮费的等价类 {#ex-postage}
一家包裹公司的收费是：超过$0$克、不超过$100$克的包裹£1.00，超过$100$克、不超过$250$克的£1.50，超过$250$克、不超过$500$克的£2.20；其他任何重量（按整克计）都无效。列出各个等价类和边界测试，并给出预期结果。
::: solution
等价类：过低而无效（$\le 0$）、第1档（$1$–$100$）、第2档（$101$–$250$）、第3档（$251$–$500$）、过高而无效（$\ge 501$）。一共有四个边界，每个边界的两侧合起来是八个边界测试：

| 数据 | 等价类 | 预期 |
|---|---|---|
| 0 | 过低而无效 | 错误 |
| 1 | 第1档 | 1.00 |
| 100 | 第1档 | 1.00 |
| 101 | 第2档 | 1.50 |
| 250 | 第2档 | 1.50 |
| 251 | 第3档 | 2.20 |
| 500 | 第3档 | 2.20 |
| 501 | 过高而无效 | 错误 |

再从每一档中加一个正常值（比如$50$、$180$、$400$），并加一些类型不对或无效的错误数据（`"heavy"`、$-20$）。用这八个边界值运行正确的实现，得到的正好就是“预期”那一列。“超过100克、不超过250克”这样的措辞，正是粗心的程序员会把 `<=` 写成 `<` 的地方；第3个和第4个测试能判断出写的是哪一个。
:::
:::

## 测试先行 {#sec-tdd}

既然测试这么好，为什么要在写完代码*之后*才写呢？在**测试驱动开发**（TDD）中，你先为下一小块行为写一个测试，看着它不通过（因为代码还不存在），再写刚好足够让它通过的代码，然后在测试的保护下整理代码。这个循环常常概括为**红、绿、重构**。

::: algorithm 测试驱动开发 {#alg-tdd}
```text
REPEAT
    1. 红      为程序还没有的行为写一个新测试。运行全部测试：
               新的测试必须不通过（如果通过了，它就没有测试任何新东西）。
    2. 绿      写出能让全部测试通过的最简单的代码。
    3. 重构    改进代码——命名、结构、重复——然后再次运行测试；
               它们必须仍然全部通过。
UNTIL 规格说明全部覆盖
```
:::

先写测试，会迫使你在被“怎样做”分心之前，先准确地决定函数应当做什么——它的接口和各种边缘情况。它还保证了每一项行为都有测试。

::: example 测试先行：一天中的时刻 {#ex-tdd}
用 TDD 编写 `minutes_since_midnight(text)`，它把 `"09:05"` 这样的24小时制时刻转换成从午夜算起的分钟数（$545$）；凡不是从 `00:00` 到 `23:59` 的有效时刻，都引发 `ValueError`。
::: solution
**红，第1轮。** 正常测试和边界测试：`"00:00"` 给出$0$，`"09:05"` 给出$545$，`"13:30"` 给出$810$，`"23:59"` 给出$1439$。运行它们，立刻不通过：函数还不存在。

**绿，第1轮。** 能通过的最简单的代码：`return int(text[:2]) * 60 + int(text[3:])`。

**红，第2轮。** 错误数据测试：`"24:00"`、`"12:60"`、`"9:05"`、`"09-05"`、`"ab:cd"`、`""`、`"09:5 "` 都必须引发 `ValueError`。有几个不通过：`"24:00"` 返回$1440$，`"09-05"` 返回$545$，因为从未检查过分隔符。

**绿，第2轮**，然后**重构**，加上文档字符串和清楚的信息：

```python
def minutes_since_midnight(text):
    """把 24 小时制的时刻 "hh:mm" 转换成从午夜算起的分钟数。

    如果 text 不是从 00:00 到 23:59 的有效时刻，就引发 ValueError。
    """
    if len(text) != 5 or text[2] != ":":
        raise ValueError("时刻的形式应当是 hh:mm，得到的是 " + repr(text))
    hh = text[:2]
    mm = text[3:]
    if not (hh.isdigit() and mm.isdigit()):
        raise ValueError("小时和分钟必须是数字，得到的是 " + repr(text))
    hours = int(hh)
    minutes = int(mm)
    if hours > 23 or minutes > 59:
        raise ValueError("没有这样的时刻：" + repr(text))
    return hours * 60 + minutes

def raises_value_error(text):
    try:
        minutes_since_midnight(text)
    except ValueError:
        return True
    return False

assert minutes_since_midnight("00:00") == 0
assert minutes_since_midnight("09:05") == 545
assert minutes_since_midnight("13:30") == 810
assert minutes_since_midnight("23:59") == 1439
for bad in ["24:00", "12:60", "9:05", "09-05", "ab:cd", "", "09:5 "]:
    assert raises_value_error(bad), bad
print("全部测试通过")
```

输出：

```text
全部测试通过
```

辅助函数 `raises_value_error` 用手工方式做了 `pytest.raises` 所做的事。`assert raises_value_error(bad), bad` 的第二部分是要显示的信息，所以如果某个无效的时刻被错误地接受了，不通过的信息就会指出它。最终函数中的每一项检查，都是因为有某个测试要求它才存在的。
:::
:::

## 测试做不到什么 {#sec-limits}

十三个测试都通过了。`ticket_price` 正确吗？我们不能肯定。测试只检查了我们选择的输入，而在某个我们没有想到的输入处，也许正有一个缺陷在等着。

::: theorem 测试表明缺陷存在，而不能表明缺陷不存在 {#thm-testing-limits}
除非测试了每一个可能的输入，否则一组通过的测试不能说明程序是正确的；而只要有一个测试不通过，就说明它不正确。
:::

::: proof
如果一个程序对*每个*有效输入都给出规格说明所规定的输出，并按规定处理每个无效输入，它就是正确的。如果某个输入$x$没有测试过，那么一个对所有测试过的输入都表现正确、唯独对$x$出错的程序，会通过每一个测试；所以，通过测试不能排除这样的缺陷。反过来，按照定义，只要有一个输入使程序的输出与规格说明不同，就足以说明它不正确。
:::

我们能不能测试每一个输入？只有当输入的范围很小时才行。接收一个8位数的函数有$256$个输入，很容易测试。接收两个32位整数的函数有$2^{64} \approx 1.8 \times 10^{19}$对输入；每秒测试十亿次，大约需要$585$年。正因为如此，测试的关键在于*选好*输入；也正因为如此，最关键的软件还要用其他手段来检查：仔细的评审，以及像[[programming-techniques/recursion]]中的归纳论证那样的、对正确性的数学证明。

::: history
测试应当自动化并与代码放在一起，这种思想是在20世纪90年代发展起来的。肯特·贝克（Kent Beck）为 Smalltalk 语言写了一个小型测试框架，1997年，他与埃里希·伽马（Erich Gamma）为 Java 编写了 JUnit；很快，大多数语言都有了同样设计的框架，统称为 xUnit，其中包括 Python 内置的 `unittest`。贝克1999年的著作《解析极限编程》（*Extreme Programming Explained*），使先写测试、每次修改之后都运行测试成为日常方法的一部分，后来发展成测试驱动开发。关于测试不能证明正确性的警告则更早：艾兹赫尔·迪杰斯特拉（Edsger Dijkstra）1969年在一次北约软件工程会议上提出了这一点，他的话如今每本教科书都会引用——程序测试可以用来表明错误存在，却永远不能表明错误不存在。
:::

## 接下来学什么

[[programming-techniques/code-quality]]依赖于本章的测试：只有当测试表明行为没有改变时，重构才是安全的。在[[object-oriented-programming/an-oop-project]]中，每个类都有自己的单元测试，而[[software-projects/testing-strategy]]把它们放进更大的图景——单元测试、集成测试、系统测试和验收测试，alpha 测试和 beta 测试，以及怎样在项目报告中展示测试证据。

::: summary
- **输入验证**检查数据；**程序验证**检查程序是否符合规格说明。会验证输入的程序，必须用无效的输入来测试。
- 选择**正常**数据、**边界**数据和**错误**数据。每个边界的两侧都要测试：`<` 与 `<=` 混淆的缺陷就藏在那里。
- 在运行测试*之前*，写好一份**测试计划**，其中有每个测试的预期结果。
- 在测试函数中用 `assert` 使测试自动化；把它们保留下来，每次修改之后都重新运行（**回归测试**）。
- **pytest** 在 `test_` 文件中找到 `test_` 函数，分别运行每一个，并报告不通过时的各个值；`pytest.raises` 检查是否引发了某个错误。
- **黑盒**测试来自规格说明；**白盒**测试确保每个分支都运行过。
- **TDD**：红、绿、重构——写一个不通过的测试，让它通过，再整理代码。
- 测试可以表明错误存在，永远不能表明错误不存在：比较浮点数结果时要允许误差；因为不可能测试一切，所以要精心选择测试。
:::

## 习题

::: exercise 给数据分类 {level=1}
一个程序接受一份订单中的票数，它是从$1$到$10$的整数。把下面每个测试值归为正常、边界或错误数据，并给出预期的结果：$5$、$1$、$10$、$0$、$11$、$3$、`"two"`、$2.5$。
::: solution
$5$和$3$：正常，接受。$1$和$10$：边界（有效的边缘），接受。$0$和$11$：边界（刚刚超出），拒绝。`"two"` 和$2.5$：错误（类型不对、不是整数），拒绝。有些课程大纲把$0$和$11$也叫作错误数据；重要的是，因为它们紧挨着边界，所以要测试它们。
:::
:::

::: exercise 写一份测试计划 {level=1}
函数 `valid_year_group(y)` 接受从$7$到$13$的年级，拒绝其他任何输入。为它写一份测试计划（目的、数据、类型、预期结果）。
::: solution
| 目的 | 数据 | 类型 | 预期 |
|---|---|---|---|
| 典型的年级 | 10 | 正常 | 接受 |
| 最低的年级 | 7 | 边界 | 接受 |
| 刚刚低于范围 | 6 | 边界/错误 | 拒绝 |
| 最高的年级 | 13 | 边界 | 接受 |
| 刚刚高于范围 | 14 | 边界/错误 | 拒绝 |
| 类型不对 | `"ten"` | 错误 | 拒绝 |
| 空 | `""` | 错误 | 拒绝 |
| 负数 | −8 | 错误 | 拒绝 |

也可以用其他的错误数据；边界测试$6, 7, 13, 14$是必不可少的。
:::
:::

::: exercise 哪些断言不通过？ {level=1 check="2"}
`def half(n): return n // 2`。下面这些断言中哪些不通过？（填写不通过的个数。）

```python
assert half(10) == 5
assert half(7) == 3.5
assert half(0) == 0
assert half(-3) == -1
```
::: solution
`half(10)` 是$5$：通过。`half(7)` 是 `7 // 2` $= 3$，不是$3.5$：不通过。`half(0)` 是$0$：通过。`half(-3)` 是 `-3 // 2` $= -2$，因为 `//` **向下**取整，也就是朝负无穷的方向：不通过。所以有**2**个断言不通过。第二个可能是测试本身的缺陷（如果想要的是整数减半），第四个则是代码中让人意外的地方——不通过的测试告诉你，程序与预期不一致，而你必须判断错的是哪一方。
:::
:::

::: exercise 边界找出错误 {level=2 check="1"}
这个函数应当为从$0$到$100$的分数给出等级：$70$分或以上是 `"A"`，$50$到$69$分是 `"B"`，低于$50$分是 `"C"`。为两个等级界限编写边界测试，运行它们，并说出四个边界测试中有多少个不通过。（填写这个数。）

```python
def grade(mark):
    if mark > 70:
        return "A"
    elif mark >= 50:
        return "B"
    elif mark > 49:
        return "B"
    else:
        return "C"
```
::: solution
边界测试：$69$ → B，$70$ → A，$49$ → C，$50$ → B。

```python
def grade(mark):
    if mark > 70:
        return "A"
    elif mark >= 50:
        return "B"
    elif mark > 49:
        return "B"
    else:
        return "C"

for mark, expected in [(69, "B"), (70, "A"), (49, "C"), (50, "B")]:
    actual = grade(mark)
    print(mark, actual, "通过" if actual == expected else "不通过")
```

输出：

```text
69 B 通过
70 B 不通过
49 C 通过
50 B 通过
```

四个边界测试中只有**1**个不通过。缺陷是 `mark > 70`，应当是 `mark >= 70`。`elif mark > 49` 这个分支从来用不上（凡是能到达这里的、高于$49$分的整数分数，早就满足$\ge 50$了）——这是白盒测试会指出的死代码，因为对于整数分数，没有任何测试能使它运行。
:::
:::

::: exercise 用 pytest 测试闰年 {level=2}
为[[programming-techniques/structured-programming#ex-leap]]中的 `is_leap_year` 写一个 pytest 文件，至少有四个名字起得好的测试函数，每条规则一个（能被4整除；能被100整除但不能被400整除；能被400整除；不能被4整除）。
::: solution
```python
from dates import is_leap_year

def test_divisible_by_4_is_leap():
    assert is_leap_year(2024)
    assert is_leap_year(1996)

def test_not_divisible_by_4_is_not_leap():
    assert not is_leap_year(2023)
    assert not is_leap_year(2026)

def test_century_is_not_leap():
    assert not is_leap_year(1900)
    assert not is_leap_year(2100)

def test_divisible_by_400_is_leap():
    assert is_leap_year(2000)
    assert is_leap_year(2400)
```

把 `is_leap_year` 保存在 `dates.py` 中，`pytest -q` 就会报告 `4 passed`。如果有人把函数“简化”成 `year % 4 == 0`，`test_century_is_not_leap` 就不通过，而它的名字准确地说明了丢掉的是哪条规则。
:::
:::

::: exercise 测试是否引发了错误 {level=2}
不用 pytest，编写测试，检查[[programming-techniques/error-handling#ex-withdraw]]中的 `withdraw` 在金额为$0$、为负数以及大于余额时都引发 `ValueError`，并检查它在拒绝时**不会**改变任何东西。
::: solution
```python
def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("金额必须是正数，得到的是 " + str(amount))
    if amount > balance:
        raise ValueError("不能取出 " + str(amount) + "，余额只有 " + str(balance))
    return balance - amount

def raises_value_error(f, *args):
    """如果调用 f(*args) 引发 ValueError，就返回 True。"""
    try:
        f(*args)
    except ValueError:
        return True
    return False

def test_withdraw():
    assert withdraw(50, 20) == 30
    assert withdraw(50, 50) == 0
    assert raises_value_error(withdraw, 50, 0)
    assert raises_value_error(withdraw, 50, -5)
    assert raises_value_error(withdraw, 50, 51)

test_withdraw()
print("全部测试通过")
```

输出：

```text
全部测试通过
```

`*args` 收集任意多个实参并把它们传下去，所以一个辅助函数适用于任何函数。因为 `withdraw` 返回新的余额，而不是修改某个余额，所以“拒绝时不改变任何东西”自然就成立：只有调用成功时，调用者的余额才会被重新赋值。对 `withdraw(50, 50)` 的测试是有效一侧的边界；`51` 是无效一侧的边界。
:::
:::

::: exercise 测试中的浮点数 {level=2}
对于 `def vat(price): return price * 1.2`（计算含20%增值税的价格），一名学生的测试 `assert vat(3.3) == 3.96` 不通过。解释原因，并改写这个测试，使它对正确的函数能通过，而对错误的函数仍然不通过。
::: solution
在浮点运算中，`3.3 * 1.2` 是 `3.9599999999999995`，因为$3.3$和$1.2$在二进制中都不精确。函数是对的；测试太严格了。应当允许一定的误差：

```python
import math

def vat(price):
    return price * 1.2

print(vat(3.3))
assert math.isclose(vat(3.3), 3.96)
assert not math.isclose(vat(3.3), 3.97)
print("正常")
```

输出：

```text
3.9599999999999995
正常
```

`math.isclose` 允许一个极小的相对误差（默认为$10^{-9}$），远远小于用错税率之类的任何真正的失误。对于金额，程序常常用整数个最小货币单位（这里是便士）来计算，从而完全避开这个问题。
:::
:::

::: exercise 能不能全部测试？ {level=3 check="585"}
接收两个32位整数的函数有多少对输入？每秒测试$10^9$次，把它们全部测试一遍大约需要多少年？每年按$365.25$天计算。如果函数接收的是两个8位数，又需要多长时间？（填写32位输入所需的年数，精确到整年。）
::: solution
每个32位整数有$2^{32}$个值，所以一共有$2^{32} \times 2^{32} = 2^{64} \approx 1.84 \times 10^{19}$对。

```python
seconds = 2 ** 64 / 1e9
years = seconds / (365.25 * 24 * 3600)
print(round(years), 2 ** 16)
```

输出：

```text
585 65536
```

大约$585$年。两个8位数只有$2^{16} = 65\,536$对：远远用不了一秒钟。当输入的范围非常小时，穷举测试是可行的；对于实际中的范围，则毫无希望，所以测试数据必须经过*选择*。
:::
:::

::: exercise 先写测试 {level=3}
用测试驱动开发编写 `rle(text)`，它以 `(字符, 个数)` 对组成的列表形式，返回一个字符串的行程编码，例如 `rle("aaabcc")` 是 `[("a", 3), ("b", 1), ("c", 2)]`。先写至少五个测试——包括空字符串、单个字符，以及没有重复的字符串——然后再写函数。
::: solution
先写测试，既选一个典型情况，也选各种边缘情况：

```python
def test_rle():
    assert rle("aaabcc") == [("a", 3), ("b", 1), ("c", 2)]
    assert rle("") == []
    assert rle("x") == [("x", 1)]
    assert rle("abc") == [("a", 1), ("b", 1), ("c", 1)]
    assert rle("zzzz") == [("z", 4)]
    assert rle("aabaa") == [("a", 2), ("b", 1), ("a", 2)]
```

先运行它们，会以 `NameError: name 'rle' is not defined` 失败——红。然后写函数：

```python
def rle(text):
    """以 (字符, 个数) 对组成的列表形式，返回 text 中的各个行程。"""
    runs = []
    for ch in text:
        if runs and runs[-1][0] == ch:
            runs[-1] = (ch, runs[-1][1] + 1)
        else:
            runs.append((ch, 1))
    return runs

def test_rle():
    assert rle("aaabcc") == [("a", 3), ("b", 1), ("c", 2)]
    assert rle("") == []
    assert rle("x") == [("x", 1)]
    assert rle("abc") == [("a", 1), ("b", 1), ("c", 1)]
    assert rle("zzzz") == [("z", 4)]
    assert rle("aabaa") == [("a", 2), ("b", 1), ("a", 2)]

test_rle()
print("全部测试通过")
```

输出：

```text
全部测试通过
```

测试 `"aabaa"` 很重要：如果有一个版本用字典统计每个字符的个数，它会给出 `[("a", 4), ("b", 1)]`，却能通过前五个测试。对 `""` 的测试则检查程序绝不会从空列表中读取 `runs[-1]`——条件 `runs and …` 处理了这种情况。
:::
:::
