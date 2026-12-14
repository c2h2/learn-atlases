体育老师想把全班分成两队拔河。每名学生都有一个力量值，老师希望两队的力量总和尽可能接近。如果有五名学生，力量值为$7, 3, 9, 4, 8$，你大概试几次就能找到一种好的分法：$7 + 9 = 16$对$3 + 4 + 8 = 15$，相差$1$。但是，你怎么*知道*没有哪种分法能使差为$0$呢？如果有$20$名学生，又该怎么办？

老老实实的回答是：把每一种分法都试一遍。有$n$名学生，每人要么进A队，要么进B队，所以选A队共有$2^n$种方法。当$n = 20$时，这是$1\,048\,576$种——对人来说是个大数，对计算机来说却是个小数。一个把它们全部试遍并保留最优结果的程序，保证是正确的，因为它不依赖任何可能出错的巧妙想法。

把每种可能都试一遍，叫做**暴力枚举**或**完全搜索**。它的名声不太好，但在竞赛中不可缺少。当数据范围很小时——[[olympiad-problem-solving/reading-problems-and-limits#sec-limits]]中的数据范围表会告诉你什么时候算小——它*就是*预期的解法。当数据范围很大时，暴力程序仍然能拿到小规模子任务的分数，而且它是检验快速解最可靠的办法。本章讲授怎样有系统地搜索：用普通的循环枚举候选，用位掩码枚举所有子集，用排列枚举所有顺序，用递归的**回溯**及早放弃没有希望的部分解，以及让暴力程序与快速程序一较高下的**对拍**。

## 用循环进行完全搜索 {#sec-loops}

::: definition 完全搜索 {#def-complete-search}
**完全搜索**（或称**暴力枚举**）算法这样解题：生成**搜索空间**——一个必定包含答案的集合——中的每个候选解，并逐个检验。只要搜索空间确实包含了所有可能的答案，算法就是正确的；它的运行时间等于搜索空间的大小乘以检验一个候选解的代价。
:::

这个定义的两个方面都需要动脑筋。搜索空间必须*完整*（漏掉一个候选，程序就可能出错），又应当尽可能*小*（每个不必要的候选都要花时间）。好的暴力解常常注意到：一旦作出了某些选择，其余的就被确定了，从而缩小搜索空间。

::: example 用硬币付款 {#ex-coins}
用任意多枚2分、5分和10分硬币，恰好付出$A$分钱，有多少种方法？分别对$A = 20$、$A = 100$和$A = 1000$求出答案。
::: solution
最直接的搜索使用三重循环，每种硬币的枚数对应一重。但是，一旦确定了10分和5分硬币的枚数，余下的钱必须用2分硬币付，所以如果余额是偶数，就恰好有一种方法完成，如果是奇数，就一种也没有。两重循环就够了：

```python
def ways(amount):
    count = 0
    for tens in range(amount // 10 + 1):
        for fives in range((amount - 10 * tens) // 5 + 1):
            rest = amount - 10 * tens - 5 * fives
            if rest % 2 == 0:          # 2 分硬币的枚数此时已经确定
                count += 1
    return count

print(ways(20), ways(100), ways(1000))
```

输出：

```text
6 66 5151
```

当$A = 20$时，六种方法是：两枚10分；一枚10分和两枚5分；一枚10分和五枚2分；四枚5分；两枚5分和五枚2分；十枚2分。（一枚10分和一枚5分之后还剩5分，无法用2分硬币付，所以这种选择不计入。）我们用三重循环的版本核对了全部三个答案。两重循环的版本大约循环$\frac{A}{10} \times \frac{A}{5} \cdot \frac{1}{2}$次——当$A = 1000$时约为$10\,000$次——而三重循环的版本要循环$100 \times 200 \times 500 = 10^7$次。
:::
:::

[[#ex-coins]]的经验可以推广：在写嵌套循环之前，先问一问最后一个变量能否由其他变量*计算*出来，而不必去搜索。每计算出一个变量，运行时间就少一个因子。

## 所有子集 {#sec-subsets}

许多题目要求从$n$个物品中作出最佳的*选择*：哪些学生进A队，哪些物品装进背包，哪些灯打开。每种选择都是物品的一个**子集**，共有$2^n$个子集。遍历它们最简洁的办法，是利用整数的二进制表示。

::: definition 位掩码 {#def-bitmask}
把物品编号为$0, 1, \dots, n-1$。**位掩码**是满足$0 \le m < 2^n$的整数$m$，它表示这样一个子集：物品$i$属于该子集，当且仅当$m$的第$i$位是$1$，也就是$\lfloor m / 2^i \rfloor$为奇数。在Python中，若物品$i$在子集中，则`m >> i & 1`等于$1$，否则等于$0$；而`1 << n`等于$2^n$。
:::

例如，当$n = 4$时，掩码$13 = 1101_2$的第$0$、$2$、$3$位是1，所以它表示子集$\{0, 2, 3\}$。当$m$取遍$0, 1, 2, \dots, 2^n - 1$时，$n$个二进制位的每种组合恰好出现一次，所以`for m in range(1 << n)`恰好访问每个子集一次——首先是空集（$m = 0$），最后是全集。

::: example 拔河分队 {#ex-teams}
读入$n \le 20$和力量值$s_0, \dots, s_{n-1}$，输出两队力量总和的最小可能差值。用引言中的五名学生运行它。
::: solution
如果A队的总和为$a$，所有学生的总和为$S$，那么B队的总和为$S - a$，差值为$\lvert S - 2a \rvert$。

```python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:1 + n]]
    total = sum(s)
    best = None
    for mask in range(1 << n):             # 每个子集 = A 队
        a = 0
        for i in range(n):
            if mask >> i & 1:              # 学生 i 在 A 队吗？
                a += s[i]
        diff = abs(total - 2 * a)          # |A - B|，其中 B = total - A
        if best is None or diff < best:
            best = diff
    print(best)

main()
```

```console
$ echo "5 7 3 9 4 8" | python3 teams.py
1
```

总和是$31$，为奇数，所以任何分法都不可能完全相等，$1$就是最好的结果。有四个掩码能达到它：A队为$\{7, 9\}$或$\{7, 8\}$，以及它们的补集$\{3, 4, 8\}$和$\{3, 9, 4\}$。

运行时间是$O(2^n \cdot n)$：当$n = 20$时，约$2 \times 10^7$步，在我们的测试机器上用了$1.8$秒——对1秒的时间限制来说太慢了。下面就来改进它。
:::
:::

内层循环每次都从头计算子集的总和。但是，一个子集的总和等于一个*更小*的子集的总和加上一个物品。如果去掉掩码$m$中最低的那个物品，就得到一个更小的掩码，而它的总和我们已经算过了。

::: example 在$O(2^n)$时间内求子集和 {#ex-teams-fast}
改进[[#ex-teams]]，使每个子集的总和只需$O(1)$时间。
::: solution
在补码运算中，`mask & -mask`只保留`mask`最低的一个$1$（例如，由$10100_2$得到$100_2$），而`mask ^ low`把它去掉。

```python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:1 + n]]
    total = sum(s)
    sums = [0] * (1 << n)          # sums[mask] = 子集 mask 的力量总和
    best = total
    for mask in range(1, 1 << n):
        low = mask & -mask                 # 最低的 1，例如 0b10100 -> 0b100
        i = low.bit_length() - 1           # 它的位置
        sums[mask] = sums[mask ^ low] + s[i]
        best = min(best, abs(total - 2 * sums[mask]))
    print(best)

main()
```

```console
$ echo "5 7 3 9 4 8" | python3 teams2.py
1
```

因为`mask ^ low`小于`mask`，所以需要它的总和时，它已经在列表里了。程序的时间和内存都是$O(2^n)$，当$n = 20$时用了$0.4$秒，而第一个版本用了$1.8$秒。这让我们初步体会到动态规划（[[olympiad-problem-solving/dynamic-programming-problems]]）背后的思想：每个答案都由已经保存好的更小的答案构造出来。
:::
:::

如果题目要求的是固定大小$k$的子集，`itertools.combinations(range(n), k)`可以按递增顺序直接生成它们；共有$\binom{n}{k}$个。

## 所有排列 {#sec-permutations}

有些题目要求最佳的*顺序*：按什么顺序走访各地、安排工作或排列人员。候选解是物品的**排列**，共有$n! = n \times (n-1) \times \dots \times 1$个——这个数增长得比$2^n$还快。从数据范围表可知，$n \le 8$、$9$或$10$就是枚举排列的信号：$10! = 3\,628\,800$。

::: widget plot
f: 2^x; gamma(x+1); x^3
x: 0, 25
y: 0, 12000000
hlines: 10000000
labels: 2^n; n!; n^3
caption: 子集个数$2^n$、排列个数$n!$和三元组个数（约$n^3$）随$n$的变化；水平线表示$10^7$，大约是Python一秒的工作量。$n!$在$n = 10$（$3.6 \times 10^6$）与$n = 11$（$4.0 \times 10^7$）之间冲过这条线，$2^n$在$n = 23$之后不久越过它，而$n^3$到$n = 25$时仍然非常小。数据范围恰好在这些交点之下的题目，就是在邀请你使用完全搜索。
:::

::: example 购物路线 {#ex-tour}
你从家（地点$0$）出发，要按某种顺序走访四家商店（地点$1$到$4$），然后回家。下表给出各地点之间步行所需的分钟数。求最短的往返路线。

| | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| **0** | 0 | 4 | 7 | 3 | 6 |
| **1** | 4 | 0 | 2 | 5 | 8 |
| **2** | 7 | 2 | 0 | 6 | 3 |
| **3** | 3 | 5 | 6 | 0 | 4 |
| **4** | 6 | 8 | 3 | 4 | 0 |
::: solution
```python
from itertools import permutations

d = [[0, 4, 7, 3, 6],      # d[i][j] = 从地点 i 到地点 j 的分钟数
     [4, 0, 2, 5, 8],      # 地点 0 是家，地点 1-4 是商店
     [7, 2, 0, 6, 3],
     [3, 5, 6, 0, 4],
     [6, 8, 3, 4, 0]]

best, best_order = None, None
for order in permutations(range(1, 5)):
    route = (0,) + order + (0,)
    t = sum(d[route[i]][route[i + 1]] for i in range(len(route) - 1))
    if best is None or t < best:
        best, best_order = t, route
print(best, best_order)
```

输出：

```text
16 (0, 1, 2, 4, 3, 0)
```

路线“家 → 1 → 2 → 4 → 3 → 家”需要$4 + 2 + 3 + 4 + 3 = 16$分钟。程序试遍了全部$4! = 24$种顺序；把同一条路线倒过来走，也需要$16$分钟，但程序保留的是先找到的那一条，因为只有当`t < best`时才更新最优解。这$24$条路线的时间从$16$分钟到$32$分钟不等，所以靠猜是无法代替搜索的。

这就是旅行商问题（[[algorithms-2/intractable-problems]]），目前还不知道它有快速算法。有$n$家商店时，搜索需要$O(n! \cdot n)$时间，大约在$n \le 8$时可行。
:::
:::

::: quiz
某题给出$n \le 9$项任务，要求使罚分最小的顺序；对给定的顺序，计算罚分需要$O(n)$时间。用Python、时间限制1秒，枚举每种顺序够快吗？
- [x] 够快：$9! \times 9 \approx 3.3 \times 10^6$步
- [ ] 不够快：$9^9 \approx 3.9 \times 10^8$步
- [ ] 不够快：$2^9 \times 9!$步
::: solution
共有$9! = 362\,880$种顺序，每种约需$9$步，总共约$3.3 \times 10^6$步，远在$10^7$之内。$9^9$是让每项任务取$9$个位置中的*任意*一个（允许重复）的方法数，那是错误的搜索空间。
:::
:::

## 回溯 {#sec-backtracking}

对子集和排列的循环，是把每个候选解完整地生成之后才检验。其实我们常常可以早得多地看出某个部分解没有希望：如果棋盘上的前两个皇后已经互相攻击，那么余下六个无论怎么放都无济于事。**回溯**每次作出一个选择，逐步构造候选解，一旦发现部分解不可能完成，就立即放弃它。

::: algorithm 回溯 {#alg-backtrack}
**输入：** 一个问题，它的解由一连串选择构成。

```text
过程 SEARCH(部分解)
    如果 部分解 已经是完整的解 那么
        记录它
        返回
    对每个能够扩展 部分解 的选择 c
        如果 部分解 + c 仍有可能得到解 那么      // 剪枝检验
            作出选择 c                          // 扩展
            SEARCH(部分解 + c)
            撤销选择 c                          // 回溯
```

调用`SEARCH(空)`。
:::

对`SEARCH`的各次调用构成一棵**搜索树**：根是空的部分解，每个子结点多一个选择，叶子是完整的解或者死路。回溯就是在这棵树上进行深度优先搜索（[[algorithms-2/graph-search]]）。每当检验不通过，**剪枝**就砍掉整棵子树，速度的提升全部来自这里。

::: widget graph
nodes: S@3.5,3; A@1.5,2; x@5.5,2; AB@0.5,1; Ax@2.5,1; xB@4.5,1; xx@6.5,1; ABC@0,0; ABx@1,0; AxC@2,0; Axx@3,0; xBC@4,0; xBx@5,0; xxC@6,0; xxx@7,0
edges: S>A; S>x; A>AB; A>Ax; x>xB; x>xx; AB>ABC; AB>ABx; Ax>AxC; Ax>Axx; xB>xBC; xB>xBx; xx>xxC; xx>xxx
algorithm: dfs
start: S
caption: 从A、B、C三个物品中选取子集的搜索树：每一层决定一个物品，取它（写它的字母）或不取（写x）。单步执行深度优先搜索，观察部分解被访问的顺序——这正是回溯程序中递归调用的顺序。八个叶子就是$2^3$个子集。剪枝可以一次去掉整棵子树：如果取了A之后背包就已经超重，那么A下面的四个叶子就根本不会被访问。
:::

经典的例子是八皇后问题：在国际象棋棋盘上放$8$个皇后，使任意两个都不互相攻击（不在同一行、同一列或同一条对角线上）。

::: example 数皇后的放法 {#ex-queens}
写一个回溯程序，对$n = 1, \dots, 10$，求在$n \times n$的棋盘上放$n$个互不攻击的皇后的方法数。
::: solution
每行必须恰好有一个皇后，所以我们逐行放置，只需为每个皇后选择列。当$r_1 + c_1 = r_2 + c_2$（一个方向）或$r_1 - c_1 = r_2 - c_2$（另一个方向）时，两个格子$(r_1, c_1)$和$(r_2, c_2)$在同一条对角线上。用三个集合记住哪些列和对角线已被占用。

```python
def count_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    solutions = 0

    def place(row):
        nonlocal solutions
        if row == n:                       # n 个皇后都已放好
            solutions += 1
            return
        for c in range(n):
            if c in cols or row + c in diag1 or row - c in diag2:
                continue                   # 受到攻击：剪掉这个分支
            cols.add(c); diag1.add(row + c); diag2.add(row - c)
            place(row + 1)
            cols.remove(c); diag1.remove(row + c); diag2.remove(row - c)

    place(0)
    return solutions

print([count_queens(n) for n in range(1, 11)])
```

输出：

```text
[1, 0, 0, 2, 10, 4, 40, 92, 352, 724]
```

普通棋盘有$92$个解。当$n = 8$时，`place`只被调用了$2057$次。比较一下其他做法：在$64$个格子中任意放$8$个皇后，有$\binom{64}{8} \approx 4.4 \times 10^9$个候选；每行一个皇后，有$8^8 \approx 1.7 \times 10^7$个；每行每列各一个，有$8! = 40\,320$个。在每一行都剪枝，比它们都好得多。对$n \le 8$，我们用枚举所有排列的普通搜索核对了这些数。

注意递归调用之后的那三条语句，它们**撤销**了所作的选择，使得循环尝试下一列时，三个集合又重新描述当前的部分棋盘。忘记撤销是回溯中最常见的错误（[[#ex-undo]]）。
:::
:::

::: warning Python的递归深度
当递归深度超过约$1000$层时，CPython会以`RecursionError: maximum recursion depth exceeded`终止程序。对$n \le 20$个选择进行回溯，离这个限度还很远，但深达$10^5$层的递归搜索就会超过它——例如[[olympiad-problem-solving/graph-problems]]中沿着一条长路径的深度优先搜索。你可以用`sys.setrecursionlimit(10**6)`提高限度，但非常深的递归可能使解释器本身崩溃，因为每次调用都要占用系统栈的内存。对于很深的搜索，应当改用带有显式栈的循环。
:::

### 用界限剪枝

皇后程序在约束已经被破坏时剪枝。另一种剪枝使用**界限**：快速估计一个部分解最好能达到什么结果。如果连这个结果都不够好，就跳过整棵子树。

::: example 带剪枝的子集和 {#ex-subset-sum}
给出一些正整数，判断其中某些数之和能否恰好等于目标$T$。当目前的总和已经超过$T$，或者即使取*所有*剩下的数也达不到$T$时，就剪枝。对于物品$8, 6, 7, 5, 3, 10, 9$，分别取$T = 15$和$T = 2$，数出调用的次数。
::: solution
```python
def can_make(items, target):
    items = sorted(items, reverse=True)      # 先取大的：更早剪枝
    suffix = [0] * (len(items) + 1)          # suffix[i] = items[i:] 的和
    for i in range(len(items) - 1, -1, -1):
        suffix[i] = suffix[i + 1] + items[i]
    visited = 0

    def search(i, total):
        nonlocal visited
        visited += 1
        if total == target:
            return True
        if i == len(items) or total > target or total + suffix[i] < target:
            return False                     # 死路：剪枝
        return search(i + 1, total + items[i]) or search(i + 1, total)

    found = search(0, 0)
    return found, visited

print(can_make([8, 6, 7, 5, 3, 10, 9], 15))
print(can_make([8, 6, 7, 5, 3, 10, 9], 49))
print(can_make([8, 6, 7, 5, 3, 10, 9], 2))
```

输出：

```text
(True, 11)
(False, 1)
(False, 15)
```

对于$T = 15$，排序后的物品是$10, 9, 8, 7, 6, 5, 3$。搜索先取$10$，然后依次尝试加上$9$、$8$、$7$、$6$——每一个都超出目标，立即被剪掉——最后$10 + 5 = 15$成功，共调用$11$次。对于$T = 49$，第一次调用就已经看出全部物品加起来只有$48$。对于$T = 2$，每个物品都太大，每个“取”的分支都立即被剪掉：只有$15$次调用，而不是整棵树的$2^8 - 1 = 255$个结点。只要有一个分支成功，`or`就会返回，所以找到一个解就会停止整个搜索。
:::
:::

剪枝并不改变最坏情况——对某些输入，子集和的回溯仍然要访问指数级个结点——但对大多数输入，它带来的差别是巨大的。把约束最强或最有希望的选择排在前面（这里是最大的物品），剪枝就会发生在树的较高处，每一次都能砍掉更多。

## 用暴力解作检验 {#sec-stress}

暴力枚举的最后一种用途也许最有价值。假设你有一个通过了样例的快速解，但不能确定它正确。那就再写一个暴力解——它很短，所以多半是正确的——然后在成千上万组小的随机输入上比较两者。第一组使它们结果不同的输入，就是一份短小而具体的错误报告。

::: definition 对拍 {#def-stress}
**对拍**是指在许多组随机生成的输入上，运行同一道题的两个解——一个可信的简单解和一个待检验的快速解——比较它们的输出，遇到第一组结果不同的输入就停下来，并把它输出。
:::

随机输入应当*规模小*（这样暴力解运行得快，出错的数据也容易手工推演），并且取自*小的取值范围*（这样有意思的巧合——相等的值、恰好凑成目标的对——才会经常发生）。

::: example 抓住一个错误 {#ex-stress}
抽奖券问题的快速解（[[olympiad-problem-solving/reading-problems-and-limits#ex-fast]]）依赖于两行代码的先后顺序。把这两行交换，再对得到的版本进行对拍。
::: solution
```python
import random

def brute(a, k):
    n = len(a)
    return sum(1 for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == k)

def fast(a, k):                     # 有错误的版本：两行的顺序颠倒了
    seen, count = {}, 0
    for v in a:
        seen[v] = seen.get(v, 0) + 1
        count += seen.get(k - v, 0)
    return count

random.seed(2026)
for test in range(1, 1001):
    n = random.randint(1, 6)
    a = [random.randint(1, 5) for _ in range(n)]
    k = random.randint(2, 10)
    if brute(a, k) != fast(a, k):
        print("第", test, "组数据出错：", n, k, a)
        print("应为", brute(a, k), "实际得到", fast(a, k))
        break
else:
    print("全部数据通过")
```

输出：

```text
第 4 组数据出错： 5 2 [1, 1, 3, 1, 4]
应为 3 实际得到 6
```

出错的数据非常小：三个$1$，$K = 2$。三对$1$是对的，但有错误的版本还让每个$1$与*自己*配对，多加了$3$。（`random.seed`使运行可以重复：种子相同，得到的数据就相同。）`for … else`只有当循环不是由`break`退出时，才执行`else`部分。如果两行的顺序正确，程序就输出`全部数据通过`。
:::
:::

在竞赛中，常见的做法是把两个解分别存成文件，再写一个数据生成器作为第三个文件，用一小段命令行循环来运行它们；上面的Python版本把一切都放在一个文件里，准备起来更快，对于解法可以写成函数的题目，效果同样好。

::: history 八皇后与回溯
八皇后问题由国际象棋排局作者马克斯·贝瑟尔（Max Bezzel）于1848年在一本德国象棋杂志上提出，弗朗茨·瑙克（Franz Nauck）于1850年发表了全部$92$个解；高斯（Carl Friedrich Gauss）也对它产生过兴趣。一个多世纪之后，它成了计算领域的标准例子：1971年，尼古拉斯·沃斯（Niklaus Wirth）在论文《用逐步求精法进行程序开发》（Program development by stepwise refinement）中用它来说明怎样一步步地设计回溯程序，迪杰斯特拉（Edsger Dijkstra）也在他关于结构化程序设计的笔记中使用了它。回溯法本身——这个名称通常归功于20世纪50年代的莱默（D. H. Lehmer）——至今仍是求解数独等谜题的程序，以及为逻辑公式寻找解的求解器的基础。
:::

## 接下来学什么 {#sec-next}

暴力枚举在后面每一章都会再次出现，既作为第一个解法，也作为检验工具。[[olympiad-problem-solving/sorting-and-greedy]]介绍排序怎样把某些搜索变成一遍扫描，以及怎样在相信一条贪心规则之前先用暴力解检验它。[[#ex-teams-fast]]中的位掩码技巧，以及对重叠子树的记忆化，将发展成[[olympiad-problem-solving/dynamic-programming-problems]]。在[[olympiad-problem-solving/graph-problems]]中，搜索树上的深度优先搜索变成图上的深度优先搜索；而[[algorithms-2/intractable-problems]]解释为什么对某些问题，还没有人找到比巧妙的搜索好得多的办法。

::: summary
- 完全搜索试遍必定包含答案的搜索空间中的每个候选解；空间完整，它就正确；空间小，它就足够快。
- 把已被确定的选择计算出来，而不是去循环枚举，从而缩小搜索空间。
- 用位掩码循环枚举所有$2^n$个子集：`for m in range(1 << n)`，当`m >> i & 1`为1时，物品$i$在子集中。重复利用更小子集的结果，可以省去一个因子$n$。
- 用`itertools.permutations`循环枚举所有$n!$种顺序；适用于大约$n \le 10$的情况。
- 回溯通过一个个选择来构造解，探索完每个选择后将其撤销，并剪去违反约束或不可能优于界限的部分解。
- Python的递归限度约为$1000$层；很深的搜索需要显式的栈。
- 对拍在许多组小的随机输入上比较快速解与暴力解，并输出第一组使它们结果不同的数据。
:::

## 习题

::: exercise 有多少个子集 {level=1 check="1048576"}
当$n = 20$时，[[#ex-teams]]检验了多少个不同的队（包括空队和全班）？（填这个数。）
::: solution
每个掩码$0, 1, \dots, 2^{20} - 1$对应一个，所以共有$2^{20} = 1\,048\,576$个子集。
:::
:::

::: exercise 读懂位掩码 {level=1 check="13"}
物品编号为$0$到$4$。哪个整数掩码表示子集$\{0, 2, 3\}$？（用十进制填写掩码。）
::: solution
第$0$、$2$、$3$位是1：$2^0 + 2^2 + 2^3 = 1 + 4 + 8 = 13$，即$01101_2$。
:::
:::

::: exercise A在B之前 {level=1 check="12"}
预测这个程序的输出，然后在不列出所有顺序的情况下作出解释。

```python
from itertools import permutations
print(sum(1 for p in permutations("ABCD") if p.index("A") < p.index("B")))
```
::: solution
输出`12`。共有$4! = 24$种顺序，交换A和B的位置，就把每个A在B之前的顺序与恰好一个B在A之前的顺序配成一对。所以其中一半，即$12$种，是A在前面。
:::
:::

::: exercise 找出错误 {#ex-undo level=2}
下面的函数本应列出字符串中各字母的所有排列，但它输出的是`['ABC']`。说明哪里出了错，并改正它。

```python
def orderings(items):
    result, current, used = [], [], set()

    def extend():
        if len(current) == len(items):
            result.append("".join(current))
            return
        for x in items:
            if x not in used:
                used.add(x)
                current.append(x)
                extend()
                current.pop()

    extend()
    return result

print(orderings("ABC"))
```
::: solution
这个函数只撤销了选择的一半：它把`x`从`current`中去掉，却仍把它留在`used`中。得到第一个完整的排列`ABC`之后，三个字母就永远被标记为已使用，所以其他分支都无法扩展。在`current.pop()`之后加上`used.remove(x)`，把整个选择都撤销。输出变为

```text
['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']
```

（这个函数假定字母互不相同；如果有重复的字母，`used`应当保存位置，而不是字母。）
:::
:::

::: exercise 各位数字互不相同 {level=2 check="738"}
写一个暴力程序，求从$1$到$1000$的整数中，各位数字都不相同的有多少个（所以$12$算，而$11$和$1000$不算）。然后手工计数来核对答案。（填个数。）
::: solution
```python
print(sum(1 for x in range(1, 1001) if len(set(str(x))) == len(str(x))))
```

```text
738
```

手工计数：一位数有$9$个；两位数有$9 \times 9 = 81$个（第一位是$1$–$9$，第二位是其余$9$个数字中的任意一个）；三位数有$9 \times 9 \times 8 = 648$个；而$1000$中的零有重复。总数为$9 + 81 + 648 = 738$。分别用公式和暴力枚举来计数，得到相同的答案，是使两者都可信的好办法。
:::
:::

::: exercise 1分、2分和5分硬币 {level=2 check="541"}
用1分、2分和5分硬币恰好付出100分，有多少种方法？写一个用两重循环而不是三重循环的程序。（填方法数。）
::: solution
一旦确定了5分和2分硬币的枚数，余下的钱就由1分硬币补足；只要余额不是负数，这总是可以做到的。

```python
count = 0
for fives in range(100 // 5 + 1):
    for twos in range((100 - 5 * fives) // 2 + 1):
        count += 1          # 1 分硬币的枚数已经确定
print(count)
```

```text
541
```

对5分硬币的每个枚数$f$，2分硬币有$\lfloor (100 - 5f)/2 \rfloor + 1$种选择，把它们对$f = 0, \dots, 20$求和，得到$541$。
:::
:::

::: exercise 匹配的括号 {level=3 check="132"}
对一个括号串，如果从左往右读时，`)`的个数始终不超过`(`的个数，并且到末尾时两者的总数相等，就称它是匹配的。写一个回溯程序，生成含$n$对括号的所有匹配串，并剪去任何不可能再补全的前缀。当$n = 6$时有多少个？（填个数。）
::: hint
如果用过的`(`少于$n$个，前缀就可以添加`(`；如果用过的`)`少于`(`，就可以添加`)`。
:::
::: solution
```python
def balanced(n):
    out = []

    def build(s, opened, closed):
        if len(s) == 2 * n:
            out.append(s)
            return
        if opened < n:                 # 还可以添加左括号
            build(s + "(", opened + 1, closed)
        if closed < opened:            # 可以闭合一个未闭合的左括号
            build(s + ")", opened, closed + 1)

    build("", 0, 0)
    return out

print(balanced(3))
print(len(balanced(6)))
```

```text
['((()))', '(()())', '(())()', '()(())', '()()()']
132
```

这两个条件判断就是剪枝：它们只产生能够补全的前缀，所以搜索从不走进死路，工作量与输出的大小成正比。长度为$12$的$2^{12} = 4096$个串中，只有$132$个是匹配的。（这些个数$1, 2, 5, 14, 42, 132, \dots$就是卡特兰数。）
:::
:::

::: exercise 检验一条贪心规则 {level=3 check="6"}
要用尽可能少的硬币付出一个金额，贪心规则是每次都取放得下的最大的硬币。设硬币面值为$1$、$3$和$4$，通过把贪心与暴力搜索对拍，求出贪心没有用到最少硬币的最小金额。（填这个金额。）
::: solution
```python
def greedy(amount, coins):
    count = 0
    for c in sorted(coins, reverse=True):
        count += amount // c
        amount %= c
    return count

def best(amount, coins):              # 暴力枚举：第一枚硬币试遍每种面值
    if amount == 0:
        return 0
    return min(1 + best(amount - c, coins) for c in coins if c <= amount)

coins = [1, 3, 4]
for amount in range(1, 30):
    if greedy(amount, coins) != best(amount, coins):
        print(amount, greedy(amount, coins), best(amount, coins))
        break
```

```text
6 3 2
```

对于$6$，贪心先取$4$，再取$1$，再取$1$，共三枚，而$3 + 3$只用两枚。这里的“随机”输入其实就是按顺序取所有金额，这样找到的是*最小*的反例。暴力解`best`是指数级的，但对$30$以下的金额没有问题；[[olympiad-problem-solving/dynamic-programming-problems]]会使它变快。
:::
:::
