你写了一个函数，检查一个列表中有没有两名学生的学号相同。对你们班的30个人，它瞬间就给出答案。学校请你用它检查所有注册过的学生——8000条记录——大约需要一秒半。没问题。后来，考试机构想用它检查500,000条报名记录。要花多长时间？十倍？一百倍？对于我们首先要看的那个程序，老实的回答是大约要长*四千*倍：远远超过一个半小时。另一个程序，长度差不多，写起来也一样容易，完成500,000条记录的同样工作却远远用不了一秒。

大多数时候，你不必担心速度：一个清楚、正确、用时十分之一秒的程序就很完美。但程序会遇到比作者预想的更大的数据，这时，好办法与差办法之间的差别就不是百分之几，而是一秒与一天的差别。这一章讲的是**实践中**的效率：测量程序用了多长时间，通过数操作次数来预测时间怎样随输入规模增长，发现使程序变慢的嵌套循环和隐藏的循环，并用集合、字典、缓存和更好的算法使它们变快。它背后的理论——大 O 记号——是[[algorithms-2/big-o-notation]]的主题；在这里，我们培养直觉和习惯。

## 测量时间 {#sec-measuring}

要知道一个程序有多快，最直接的办法就是给它计时。Python 的 `time.perf_counter()` 返回一个精密时钟的读数；把两次读数相减，就得到它们之间经过的时间，以秒为单位。

::: example 给两个查重函数计时 {#ex-timing}
给两个检查列表中有没有重复值的函数计时——一个比较每一对元素，另一个用集合记住见过的元素——所用的列表分别含有$1000$、$2000$、$4000$和$8000$个互不相同的数。
::: solution
```python
import random
import time

def has_duplicates_slow(items):
    """如果有某个值出现两次，就返回 True（比较每一对）。"""
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicates_fast(items):
    """如果有某个值出现两次，就返回 True（用集合记住各个值）。"""
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False

random.seed(1)
for n in [1000, 2000, 4000, 8000]:
    ids = random.sample(range(10 ** 9), n)       # n 个互不相同的数：最坏情况
    start = time.perf_counter()
    has_duplicates_slow(ids)
    slow = time.perf_counter() - start
    start = time.perf_counter()
    has_duplicates_fast(ids)
    fast = time.perf_counter() - start
    print(n, f"{slow:.3f}", f"{fast:.5f}")
```

输出（在一台计算机上的一次运行；你得到的时间会不同）：

```text
1000 0.024 0.00013
2000 0.090 0.00028
4000 0.384 0.00041
8000 1.439 0.00143
```

要看的是时间怎样*增长*，而不是时间本身。每当$n$加倍，慢的版本用时大约变成**四**倍（$0.024 \to 0.090 \to 0.384 \to 1.439$）。快的版本用时大约变成**两**倍（最小的那些时间有较大的波动）。这些列表都没有重复值，对两个函数来说都是最坏情况：哪一个都不能提前停止。
:::
:::

计时很有用，但并不整齐。时间取决于计算机，取决于它同时还在做什么，也取决于运气：把同一个程序运行两次，时间会略有不同。好的做法是：计时好几次，取最小的一次（`timeit` 模块会自动这样做）；对*不断增大的*输入计时，而不是只测一种规模；在同一台机器上、同一次运行中比较不同的版本。信息量最大的实验就是上面那一个：**把输入加倍，看看时间会怎样。**

## 数操作次数 {#sec-counting}

要预测时间，而不只是测量时间，就要数出程序所执行的基本操作——比较、加法、查看列表元素——的次数，写成$n$的公式，其中$n$是输入的规模。每次操作所用的时间大致固定，所以次数就告诉我们时间怎样增长。

::: example 数比较次数 {#ex-count-pairs}
对于一个含有$n$个互不相同的数的列表，`has_duplicates_slow` 把两个元素作比较多少次？用计数器检查你的公式。
::: solution
当 `i` 是$0$时，`j` 从$1$到$n - 1$：$n - 1$次比较。当 `i` 是$1$时：$n - 2$次。依此类推，当 `i` 是$n - 1$时为$0$次。总数是

$$
(n-1) + (n-2) + \dots + 1 + 0 = \frac{n(n-1)}{2}.
$$

```python
def count_pair_checks(n):
    checks = 0
    for i in range(n):
        for j in range(i + 1, n):
            checks = checks + 1
    return checks

for n in [10, 100, 1000, 2000]:
    print(n, count_pair_checks(n), n * (n - 1) // 2)
```

输出：

```text
10 45 45
100 4950 4950
1000 499500 499500
2000 1999000 1999000
```

当$n$很大时，次数接近$n^2/2$。把$n$加倍，$n^2$就乘以$4$，这正是计时结果中的四倍。当$n = 500\,000$时，次数大约是$1.25 \times 10^{11}$，约为$8000$时的$4000$倍——所以慢的版本大约需要$4000 \times 1.4$秒，也就是一个半小时左右。
:::
:::

快的版本只从头到尾走一遍列表，对每个元素做一次集合查找和一次集合插入：大约$2n$次操作。它的时间与$n$成比例地增长。

::: definition 增长率 {#def-growth}
算法的**增长率**（或**时间复杂度**）描述当输入规模$n$增大时，基本操作的次数怎样增长，忽略常数倍的差别。如果次数与$n$成比例地增长，算法就是**线性**的，写作$O(n)$；如果与$n^2$成比例地增长，就是**平方**级的，写作$O(n^2)$；如果像$\log_2 n$（$n$可以减半多少次）那样增长，就是**对数**级的，写作$O(\log n)$；如果完全不依赖于$n$，就是**常数**级的，写作$O(1)$。
:::

::: theorem 加倍法则 {#thm-doubling}
当输入规模加倍时，$O(1)$算法的运行时间大致不变，$O(\log n)$算法的运行时间大约增加一个固定的量，$O(n)$算法的运行时间大约加倍，$O(n^2)$算法的运行时间大约变成四倍。更一般地，$O(n^k)$算法的用时大约变成$2^k$倍。
:::

::: proof
如果时间大约是$c \cdot n^k$，其中$c$是某个常数，那么输入为$2n$时，时间是$c \cdot (2n)^k = 2^k \cdot c \cdot n^k$，也就是原来的$2^k$倍。当$k = 0, 1, 2$时，倍数分别是$1$、$2$和$4$。如果时间大约是$c \log_2 n$，那么$c \log_2(2n) = c(\log_2 n + 1) = c \log_2 n + c$：无论$n$是多少，都固定增加$c$。
:::

加倍法则可以双向使用：它能预测更大的输入要用多长时间；反过来，从两次计时的结果，它也能告诉你一个没有分析过的程序的增长率。用下图看看各种增长率的表现有多么不同。

::: widget plot
f: x; x*log(x, 2); x^2/2
x: 1, 64
y: 0, 600
labels: $n$; $n \log_2 n$; $n^2/2$
caption: 线性算法、$n \log n$算法（好的排序算法）和逐对比较的平方级算法的操作次数。当$n$很小时，差别几乎无关紧要。到$n = 64$时，平方级的次数已经是$2048$，超出了图的顶端——而当$n = 1\,000\,000$时，它是五千亿，$n \log_2 n$则只有两千万。
:::

::: quiz
一个程序处理10,000个元素用时2秒，处理20,000个元素用时8秒。处理80,000个元素大约要用多长时间？
- [ ] 16秒
- [ ] 32秒
- [x] 128秒
- [ ] 64秒
::: solution
输入加倍使时间乘以$4$，所以这个程序是平方级的。从$20\,000$到$80\,000$还要再加倍两次：$8 \times 4 \times 4 = 128$秒。如果是线性的程序，时间会从$8$秒变成$32$秒。
:::
:::

## 隐藏的循环 {#sec-hidden}

嵌套循环很容易看出来。更危险的是你看不见的循环，它藏在内置操作里面。许多看似无害的列表操作，其实会查看每一个元素：

| 操作 | 它做什么 | 对长度为$n$的列表的代价 |
|---|---|---|
| `x in xs` | 逐个检查元素，直到找到 `x` | 最多$n$次比较 |
| `xs.index(x)`、`xs.count(x)`、`xs.remove(x)` | 在列表中查找 | 最多$n$ |
| `xs.insert(0, x)`、`xs.pop(0)` | 把其他每个元素都移动一位 | $n$次移动 |
| `min(xs)`、`max(xs)`、`sum(xs)` | 查看每个元素 | $n$ |
| `sorted(xs)` | 排序 | 大约$n \log_2 n$次比较 |
| `xs[i]`、`xs.append(x)`、`xs.pop()` | 直接到达某个位置，或者末尾 | 常数 |

这些操作*单独来看*都不慢。当其中一个处在运行$n$次的循环里面时，麻烦就来了：结果是$n \times n$的工作量，一个看起来线性、实际上却是平方级的程序。

::: example 对照列表检查 {#ex-banned}
一个游戏必须把$20\,000$个新用户名逐个与一份含有$20\,000$个禁用名的清单对照。比较在列表中查找每个名字与在集合中查找每个名字。
::: solution
```python
import time

names = ["user" + str(i) for i in range(20000)]
banned_list = ["user" + str(i) for i in range(0, 40000, 2)]
banned_set = set(banned_list)

start = time.perf_counter()
count = 0
for name in names:
    if name in banned_list:
        count = count + 1
print("列表：", count, f"{time.perf_counter() - start:.3f} 秒")

start = time.perf_counter()
count = 0
for name in names:
    if name in banned_set:
        count = count + 1
print("集合：", count, f"{time.perf_counter() - start:.3f} 秒")
```

输出（一次运行；时间会变化）：

```text
列表： 10000 3.935 秒
集合： 10000 0.004 秒
```

两个循环完全相同，只有存放禁用名的类型不同。使用列表时，每次 `in` 最多要扫描$20\,000$个名字，而有一半的时候名字并不在里面，于是它要把它们*全部*扫描一遍：总共是数以亿计的字符串比较。使用集合时，无论集合多大，每次 `in` 都只用差不多同样短的时间。两者找到的都是同样的$10\,000$个禁用名；其中一个大约快一千倍。
:::
:::

::: warning 用 `not in` 构造列表
去掉重复值的一种常见写法是

```text
unique = []
for x in items:
    if x not in unique:
        unique.append(x)
```

它是正确的，也保持原来的次序，但 `x not in unique` 是在一个不断增长的列表上的隐藏循环，所以整个程序是平方级的。应当在列表之外再保存一个集合，用来检验是否已经有了（`seen = set()`；`if x not in seen: seen.add(x); unique.append(x)`）；如果次序无关紧要，就写成 `set(items)`。同样地，在循环中用 `xs.pop(0)` 处理队列也是平方级的；`collections.deque` 有一个只需常数时间的 `popleft`（[[data-structures/queues]]）。
:::

## 集合和字典 {#sec-sets}

`x in some_set` 为什么快？集合（以及字典，它是一组各自带有一个值的键）是用**哈希表**（[[data-structures/hash-tables]]）存储的。**哈希函数**把值变成一个数，这个数说明应当把它放在表的什么位置，所以以后查找它时，只要算出同一个数，就能直接到那里去，而不必搜索。平均来说，无论集合多大，一次查找、插入或删除都只需要**常数**时间，也就是$O(1)$。

由此得到一个使程序加速的通用办法：**如果一个循环反复在列表中查找，就在循环之前，把各个元素一次性放进集合或字典。** 建立集合要走一遍列表，代价是$O(n)$；此后每次查找都是$O(1)$。

::: example 找出和等于指定总数的数对 {#ex-pairs}
一家商店想从一列价格中找出所有恰好相加等于£20的数对（用于“两件£20”的优惠活动）。写一个平方级的版本和一个线性的版本。
::: solution
平方级的版本尝试每一对。线性的版本只把列表走一遍，对每个价格 `p` 问：能与它配成一对的价格 `20 - p`，我见过了吗？用一个存放到目前为止见过的价格的集合，就能在常数时间内回答这个问题。

```python
def pairs_slow(prices, target):
    """返回相加等于 target 的价格对（按列表中的次序）。"""
    found = []
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            if prices[i] + prices[j] == target:
                found.append((prices[i], prices[j]))
    return found

def pairs_fast(prices, target):
    """找出同样的价格对，使用一个存放已见过价格的集合。"""
    found = []
    seen = set()
    for p in prices:
        if target - p in seen:
            found.append((target - p, p))
        seen.add(p)
    return found

prices = [12, 7, 3, 18, 5, 9, 15, 1, 8, 11]
print(pairs_slow(prices, 20))
print(pairs_fast(prices, 20))
```

输出：

```text
[(12, 8), (5, 15), (9, 11)]
[(5, 15), (12, 8), (9, 11)]
```

找到的是同样的三对，但次序不同：快的版本在到达一对中的*第二个*价格时才报告这一对。慢的版本做了$10 \times 9 / 2 = 45$次检查；快的版本做了$10$次查找。（如果同一个价格可能出现两次，这个问题就需要多加小心——用记录个数的字典，而不是集合。）
:::
:::

对于**计数**和**分组**，字典也有同样的作用。要统计每个单词在一篇文章中出现多少次，如果对每个不同的单词都调用 `text_words.count(w)`，就是平方级的；而只走一遍、每次给字典中的 `counts[w]` 加一，则是线性的（[[python-2/dictionaries]]）。

## 缓存：记住答案 {#sec-caching}

有些程序慢，不是因为循环写得不好，而是因为它们一遍又一遍地计算同样的东西。[[programming-techniques/recursion#sec-fibonacci]]中的递归斐波那契函数就是典型的例子：`fib(32)` 要产生七百多万次调用，因为 `fib(30)`、`fib(29)` 等等都被重复计算了许多次。

::: definition 记忆化 {#def-memo}
**记忆化**（或**缓存**）就是在第一次算出某次函数调用的结果时，把它存放在一个以实参为键的字典中，以后每当用同样的实参再次调用这个函数时，就返回存放的结果。只有对**纯**函数——结果只取决于实参、并且没有副作用的函数（[[programming-techniques/structured-programming#def-interface]]）——这样做才是正确的。
:::

::: example 有记忆的斐波那契函数 {#ex-memo}
先用字典手工给 `fib` 加上记忆化，再使用 Python 的 `functools.cache`。比较计算 `fib(32)` 所用的时间。
::: solution
```python
import time
from functools import cache

def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

memo = {}

def fib_memo(n):
    if n in memo:
        return memo[n]
    if n < 2:
        result = n
    else:
        result = fib_memo(n - 1) + fib_memo(n - 2)
    memo[n] = result
    return result

@cache
def fib_cached(n):
    if n < 2:
        return n
    return fib_cached(n - 1) + fib_cached(n - 2)

for f in [fib, fib_memo, fib_cached]:
    start = time.perf_counter()
    answer = f(32)
    print(f.__name__, answer, f"{time.perf_counter() - start:.4f} 秒")
```

输出（一次运行；时间会变化）：

```text
fib 2178309 0.7785 秒
fib_memo 2178309 0.0000 秒
fib_cached 2178309 0.0001 秒
```

有了记忆，从 `fib_memo(0)` 到 `fib_memo(32)` 的每个值都只计算一次，以后就查出来，所以只有$63$次调用，而不是$700$多万次：指数级的算法变成了线性的。`@cache` 这一行是一个**装饰器**：它是 `fib_cached = cache(fib_cached)` 的简写，其中 `cache` 是一个高阶函数（[[programming-techniques/higher-order-functions]]），它接收一个函数，返回这个函数的记忆化版本。注意，`fib_cached` 内部的递归调用，调用的也是记忆化的版本，所以它才有效。
:::
:::

缓存是**用内存换时间**：每出现新的实参，字典就会变大。这通常很划算，但如果一个函数有数以百万计的不同实参，把每次调用都缓存下来就可能占满内存；`functools.lru_cache(maxsize=1000)` 只保留最近使用过的结果。把含有重复子问题的递归定义变成缓存或表格，正是**动态规划**的核心（[[algorithms-2/dynamic-programming]]）。

## 更好的算法 {#sec-algorithms}

集合和缓存是用来改进现有程序的工具。有时候，更大的收益来自换一种算法。典型的例子是查找：在排好序的列表中，**二分查找**查看中间的元素，丢掉不可能含有目标的那一半，所以最多只需要查看大约$\log_2 n$次——一百万个元素只要$20$次——而顺序查找可能需要$n$次（[[algorithms-1]]）。

::: widget searcher
list: 3; 7; 12; 18; 23; 31; 38; 45; 52; 60; 67; 74; 81; 88; 95; 99
target: 88
method: both
caption: 在含有16个数的有序列表中，对同一个目标进行顺序查找和二分查找。数一数各自需要查看多少次：顺序查找从开头走起，而二分查找每次把剩下的范围减半，在这里最多只需要查看5次（$2^4 = 16$）。试一个不在列表中的目标，再试一个靠近开头、顺序查找更快的目标。
:::

同样地，通过比较每一对来排序（冒泡排序大致如此）是$O(n^2)$的，而归并排序和 Python 内置的 `sorted` 是$O(n \log n)$的（[[algorithms-2/divide-and-conquer]]）。排序本身也可以用来加速：排好序之后，相等的元素彼此相邻，所以只要走一遍、比较相邻的元素，就能找出重复值——总共$O(n \log n)$，比比较所有的对好得多。

::: algorithm 使程序变快 {#alg-speed-up}
```text
1. 先使它正确而清楚，并配有测试。
2. 测量：用符合实际的、不断增大的输入计时。它真的太慢吗？如果不是，就到此为止。
3. 找出时间花在哪里：给各个部分计时，或者使用性能分析器（python3 -m cProfile prog.py）。
4. 在慢的部分，寻找：
     对数据的嵌套循环                  → 能不能用一个循环加一个集合或字典来代替？
     循环里面的查找（in、index、count）→ 在循环之前一次性建好集合或字典
     重复进行的同样的纯计算            → 把结果缓存起来
     每次循环都重做一遍的工作          → 把它移到循环外面
     平方级的算法（逐对比较、简单排序）→ 有没有 O(n log n) 或 O(n) 的算法？
5. 只改一处，运行测试，再次测量。
```
:::

第3步比看上去更重要：程序员猜测时间花在哪里，是出了名的不准；而性能分析器会统计每个函数的调用次数和所用时间，它常常显示，$90\%$的时间都花在程序的一小部分上。

::: warning 不要过早优化
更快的代码往往更长、更难读。在只占$1\%$时间的部分作巧妙的优化，最多只能节省$1\%$，却永远损失了清楚。先使程序正确而清楚，再测量，只优化测量结果表明很慢的地方——并保留测试，这样更快的程序仍然是正确的程序。例外的是，当你*知道*数据会很大时，对数据结构和算法的选择：检验某个元素是否在其中时，选择集合而不是列表，对清楚毫无损害，绝不是浪费。
:::

::: history
高德纳（Donald Knuth）在1974年的论文《带有 go to 语句的结构化程序设计》中，给出了上述警告最有名的说法：程序员浪费了大量时间去操心程序中非关键部分的速度，而*过早优化是万恶之源*——在原文的上下文中，他接着说，代码中关键的那百分之几，一旦通过测量找了出来，确实值得关注。**记忆化**（memoisation）这个词，是英国研究者唐纳德·米基（Donald Michie）在1968年一篇关于“记忆函数”（memo functions）的论文中创造的，这种函数会记住自己以前的结果。到20世纪70年代，研究运行时间怎样随输入规模增长，已经成为计算机科学的核心部分；高德纳从20世纪60年代开始撰写的多卷本《计算机程序设计艺术》，分析了数百种算法确切的操作次数。
:::

## 接下来学什么

这一章讲的是效率的实践方面。[[algorithms-2/big-o-notation]]使增长率变得精确，其中有最好、平均和最坏情况，以及把它们组合起来的规则。[[data-structures/hash-tables]]解释集合和字典怎样实现常数时间的查找，而[[algorithms-2/divide-and-conquer]]、[[algorithms-2/quicksort]]和[[algorithms-2/dynamic-programming]]汇集了各种更好的算法。事实上，有些问题根本没有已知的高效算法；[[algorithms-2/intractable-problems]]探讨这时该怎么办。

::: summary
- 用 `time.perf_counter()` 在**不断增大**的输入上给程序计时；在同一台机器上比较不同的版本，并预料到会有一些波动。
- 把基本操作的次数写成$n$的公式：比较每一对需要$n(n-1)/2$步，是**平方级**的；走一遍是**线性**的。
- **加倍法则**：$n$加倍，线性的时间加倍，平方级的时间变成四倍；用它来预测时间，也用它来识别增长率。
- 当心**隐藏的循环**：对列表使用 `in`、`index`、`count`、`remove`、`insert(0, …)` 和 `pop(0)`，会查看每个元素。把它们放在另一个循环里面，程序就成了平方级的。
- **集合和字典**查找元素大约只需要常数时间：在反复查找的循环之前，先建好一个。
- **记忆化**（用字典或 `@cache`）使重复的纯计算变得很便宜，这是用内存换时间。
- 更好的**算法**——二分查找、$O(n \log n)$的排序——胜过再多的细微调整。但要先使代码正确而清楚，再测量，并且只优化慢的地方。
:::

## 习题

::: exercise 数一数步数 {level=1 check="45"}
`steps = steps + 1` 这一行运行多少次？（填写这个数。）

```python
steps = 0
for i in range(10):
    for j in range(i + 1, 10):
        steps = steps + 1
print(steps)
```
::: solution
当 `i` $= 0, 1, \dots, 9$时，内层循环依次运行$9, 8, \dots, 0$次，所以总数是$9 + 8 + \dots + 1 + 0 = 10 \times 9 / 2 = 45$。程序输出 `45`。
:::
:::

::: exercise 线性还是平方级？ {level=1}
对每个函数，说出它处理长度为$n$的列表时，运行时间是线性增长还是平方级增长，并说明原因。

(a) `def total(xs): return sum(xs)`
(b) `def all_pairs(xs): return [(a, b) for a in xs for b in xs]`
(c) `def first_repeat(xs):`，其中有一个遍历 `xs` 的循环，检查 `if x in xs[:i]`（位置 `i` 之前各个元素的切片）
(d) `def count_evens(xs):`，其中有一个循环，每遇到一个偶数就加一
::: solution
(a) 线性：`sum` 对每个元素查看一次。(b) 平方级：推导式对同一个列表有两个 `for`，产生$n^2$对。(c) 平方级：`xs[:i]` 复制$i$个元素，`in` 在其中查找，而它们都在对$i$的循环里面——两个隐藏的循环。(d) 线性：只走一遍，每个元素的工作量固定。
:::
:::

::: exercise 预测时间 {level=1 check="8"}
一个平方级的程序处理$1000$个元素用时$0.5$秒。用加倍法则估计，它处理$4000$个元素大约需要多少秒？（填写秒数。）
::: solution
从$1000$到$4000$是加倍两次。每次加倍都使平方级的时间乘以$4$：$0.5 \times 4 \times 4 = 8$秒。也可以这样想：时间与$n^2$成比例，而$(4000/1000)^2 = 16$。
:::
:::

::: exercise 更快地找出公共元素 {level=2 check="200"}
`a` 存放小于$3000$的$3$的倍数，`b` 存放小于$3000$的$5$的倍数。一个程序用遍历 `a` 的循环检查 `if x in b`，求出有多少个数同时在两者之中。`in` 总共最多可能作多少次比较？用集合改写它，并求出有多少个公共的数。（填写公共的数的个数。）
::: solution
`a` 有$1000$个元素，`b` 有$600$个，所以最多有$1000 \times 600 = 600\,000$次比较（大多数数*不*在 `b` 中，所以大多数查找都要把它全部扫描一遍）。

```python
a = list(range(0, 3000, 3))
b = list(range(0, 3000, 5))
b_set = set(b)
common = 0
for x in a:
    if x in b_set:
        common = common + 1
print(len(a), len(b), common)
```

输出：

```text
1000 600 200
```

公共的数是从$0$到$2985$的$15$的倍数：共$200$个。使用集合时，先用一遍$600$步建好集合，然后循环只做$1000$次常数时间的查找。（`len(set(a) & set(b))` 用一行就能给出同样的答案。）
:::
:::

::: exercise 爬楼梯的方法数 {level=2 check="1346269"}
你每次可以爬一级或两级台阶。爬$n$级台阶的方法数是$W(n) = W(n-1) + W(n-2)$（最后一步爬一级或两级），其中$W(0) = W(1) = 1$。用 `@cache` 递归地写出$W$，并求$W(30)$。为什么没有缓存的版本会很慢？（填写$W(30)$。）
::: solution
```python
from functools import cache

@cache
def ways(n):
    """返回爬 n 级台阶的方法数，每次爬 1 级或 2 级。"""
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(10), ways(30))
```

输出：

```text
89 1346269
```

$W(30) = 1\,346\,269$。没有缓存时，函数的调用树与 `fib` 的相同，所以调用次数指数级增长——$n = 30$时有两百多万次调用——因为$W(28)$、$W(27)$等等都被重复计算了许多次。有了缓存，每个$W(k)$只计算一次。
:::
:::

::: exercise 隐藏的平方级 {level=2}
这个函数去掉重复的名字，只保留每个名字第一次出现的那一个，但处理$100\,000$个名字时很慢。解释原因，并改写它，使它在线性时间内运行，同时保持次序。

```python
def unique_names(names):
    result = []
    for name in names:
        if name not in result:
            result.append(name)
    return result
```
::: solution
`name not in result` 要在列表 `result` 中查找，而随着不重复的名字加入，它会不断变长；如果有许多不同的名字，每个名字最多要比较$n$次，总共是$O(n^2)$。用一个集合存放已经见过的名字，用来检验是否出现过，再用列表保持次序：

```python
def unique_names(names):
    """返回去掉重复之后的名字，按第一次出现的次序排列。"""
    seen = set()
    result = []
    for name in names:
        if name not in seen:
            seen.add(name)
            result.append(name)
    return result

print(unique_names(["Asha", "Ben", "Asha", "Chen", "Ben", "Dara"]))
```

输出：

```text
['Asha', 'Ben', 'Chen', 'Dara']
```

行为没有改变（同样的测试都能通过），但现在每一步都只需常数时间。Python 还提供了 `list(dict.fromkeys(names))`，它能做到同样的事，因为字典会按插入的次序保存键。
:::
:::

::: exercise 移到循环外面的工作 {level=2}
对于大的列表，这个程序很慢。找出每次循环都重复做的工作，并把它移到外面。`max` 在改动之前和之后分别被调用多少次？

```python
def above_half_of_best(scores):
    result = []
    for s in scores:
        if s > max(scores) / 2:
            result.append(s)
    return result
```
::: solution
`max(scores)` 要扫描整个列表，而且每个分数都调用它一次——$n$次调用，每次$n$步，是平方级的——尽管答案从不改变。应当只计算一次：

```python
def above_half_of_best(scores):
    """返回高于最高分一半的各个分数。"""
    threshold = max(scores) / 2
    result = []
    for s in scores:
        if s > threshold:
            result.append(s)
    return result

print(above_half_of_best([40, 90, 46, 20, 70]))
```

输出：

```text
[90, 46, 70]
```

之前：`max` 被调用$n$次；之后：一次。现在程序是线性的。（最高分是$90$，所以分界线是$45$。）
:::
:::

::: exercise 用排序查重 {level=3}
编写 `has_duplicates_sorted(items)`，它把列表的一份副本排好序，然后把每个元素与相邻的元素比较。它的增长率是多少？用$1000$个随机列表检查它与[[#ex-timing]]中的 `has_duplicates_fast` 结果一致，并说出什么时候你可能更愿意用它而不用集合版本。
::: solution
```python
import random

def has_duplicates_sorted(items):
    """如果有某个值出现两次，就返回 True（先排序，再检查相邻元素）。"""
    ordered = sorted(items)
    for i in range(len(ordered) - 1):
        if ordered[i] == ordered[i + 1]:
            return True
    return False

def has_duplicates_fast(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False

random.seed(2)
agree = True
for trial in range(1000):
    xs = [random.randint(1, 50) for _ in range(random.randint(0, 12))]
    if has_duplicates_sorted(xs) != has_duplicates_fast(xs):
        agree = False
print(agree)
```

输出：

```text
True
```

排序需要$O(n \log n)$，扫描相邻元素需要$O(n)$，所以整个函数是$O(n \log n)$的：当$n$很大时，它比集合版本的$O(n)$慢，但远远快于比较所有的对。当元素不能放进集合时，它就有用了——集合要求元素是*可哈希的*，所以由列表组成的列表不能放进集合，但可以排序——或者当你本来就需要排好序的列表时，它也有用。这些随机列表很短，取值在$1$到$50$之间，所以测试中两种结果（有重复和没有重复）都经常出现。
:::
:::

::: exercise 一次完整的提速 {level=3 check="499500"}
一个程序检查一个由$n$个互不相同的数组成的列表中，有没有两个数相加等于$0$，办法是测试每一对。(a) 当$n = 1000$时，如果没有这样的一对，它要测试多少对？(b) 利用[[#ex-pairs]]，写出一个线性的版本。(c) 如果逐对测试的版本在$n = 1000$时用时$0.04$秒，估计它在$n = 100\,000$时的用时，并解释为什么线性的版本远远用不了一秒。（填写 (a) 的答案。）
::: solution
(a) $1000 \times 999 / 2 = 499\,500$对。

(b)

```python
def has_zero_pair(numbers):
    """如果 numbers 中有两个不同的元素相加等于 0，就返回 True。"""
    seen = set()
    for x in numbers:
        if -x in seen:
            return True
        seen.add(x)
    return False

print(has_zero_pair([3, -7, 12, 5, 7]), has_zero_pair([3, 8, -2, 6]))
```

输出：

```text
True False
```

(c) $100\,000$是$1000$的$100$倍，所以平方级的时间要乘以$100^2 = 10\,000$：大约$0.04 \times 10\,000 = 400$秒，将近七分钟。线性的版本大约做$100\,000$次集合查找和插入；每次远远不到一微秒，总共只是一秒的一小部分。（只有$0$本身需要小心：按照现在的写法，单独一个$0$不会被报告，因为检查$0$的时候，$-0$还不在 `seen` 中——这符合“两个不同的元素”的要求。）
:::
:::
