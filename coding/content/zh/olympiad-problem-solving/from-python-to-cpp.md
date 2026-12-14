下面两个程序做的事情完全相同：对从$0$到$10^8 - 1$的每个$i$，把$i \bmod 7$加起来。

```python
total = 0
for i in range(100_000_000):
    total += i % 7
print(total)
```

```cpp
#include <iostream>
using namespace std;

int main() {
    long long total = 0;
    for (int i = 0; i < 100000000; i++) {
        total += i % 7;
    }
    cout << total << '\n';
    return 0;
}
```

两者都输出`299999995`。在我们的测试机器上，Python程序用了大约$18.7$秒，C++程序用了$0.16$秒——快了一百多倍。正是由于这个差距，信息学奥赛中几乎所有认真的选手都写C++；也正因为如此，[[olympiad-problem-solving/reading-problems-and-limits#thm-rule]]的经验法则给C++的预算是每秒$10^8$到$10^9$步，而给Python的是$10^7$步。许多奥赛（包括IOI）在设定时间限制时考虑的是C++的解法；有些用C++很轻松的题目，用Python根本无法在时限内完成。

本章讲授足够写竞赛题解的C++：程序的结构，编译和运行，整数类型与**溢出**（Python至今替你免去的错误），快速输入输出，`vector`和`sort`，以及**标准库**的容器——`map`、`set`、`queue`和`priority_queue`。采用的方法是改写：取前面各章的题解，逐行改写，这样算法是你已经熟悉的，只有语言是新的。C++是一门庞大的语言，本章不是它的完整课程，但竞赛中用到的部分很小。

## 为什么用C++，它怎样运行 {#sec-why}

Python是**解释执行**的：CPython解释器读入你的程序，遇到一个操作就执行一个，每一步都要检查正在处理的是哪种值。当它执行`total += i % 7`时，要查找`i`，发现它是一个整数对象，调用整数取余的例程，为结果创建一个新的整数对象，等等。C++是**编译执行**的：编译器在程序运行之前，把整个程序翻译成机器指令。因为每个变量都有事先声明的固定**类型**，编译器知道`i % 7`是32位整数的取余，于是直接生成计算它的两三条处理器指令，此外没有任何别的开销。

::: definition 静态类型 {#def-static-types}
在C++这样的**静态类型**语言中，每个变量都有一个在声明时就固定下来的**类型**——`int x;`、`long long total = 0;`、`string name;`——并且只能保存该类型的值。编译器在程序运行之前检查类型，并利用类型生成快速的机器代码。在Python这样的**动态类型**语言中，类型属于值，而一个变量在不同时刻可以指向不同类型的值。
:::

静态类型的代价是要多打一些字、少一些灵活性，还带来一个真正的危险——固定大小的整数可能溢出（[[#sec-overflow]]）——但作为回报，编译器在程序运行之前就能发现许多错误，而且程序运行得很快。

## 第一个C++程序 {#sec-first}

::: example 两数相加 {#ex-add}
写一个C++程序，读入两个整数并输出它们的和。编译并运行它。
::: solution
```cpp
#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;              // 读入两个整数，由任意空白字符隔开
    cout << a + b << '\n';      // 输出它们的和以及换行符
    return 0;
}
```

```console
$ g++ -std=c++17 -O2 -Wall -o add add.cpp
$ echo "2000000000 2000000000" | ./add
4000000000
```

逐行来看：

- `#include <iostream>`使输入输出库可用，作用与Python中的`import`差不多。标准库的每个部分都有自己的头文件：`<vector>`、`<algorithm>`、`<queue>`、`<string>`等等。（许多选手写`#include <bits/stdc++.h>`，它一次包含所有内容；它适用于大多数评测系统所用的GCC编译器，但不是标准C++。）
- `using namespace std;`使我们可以写`cin`，而不必写`std::cin`。这在竞赛代码中很常见，但大型程序会避免使用它。
- `int main() { … }`是程序开始执行的函数。它的函数体是花括号中的一个**语句块**；缩进只是为了便于阅读。`return 0;`表示程序成功结束。
- `long long a, b;`声明两个64位整数变量。每条语句都以分号结尾。
- `cin >> a >> b;`从标准输入读入两个词元，跳过空格和换行——这与我们在Python中用`sys.stdin.read().split()`实现的“读词元，不管分行方式”是一样的。
- `cout << a + b << '\n';`输出和以及一个换行符。

命令`g++ -std=c++17 -O2 -Wall -o add add.cpp`把`add.cpp`编译成名为`add`的程序：`-std=c++17`选择2017年版的语言标准，`-O2`要求进行优化（评测系统也使用它），`-Wall`打开警告，警告能帮你发现许多错误——要读它们。`./add`运行得到的程序。如果用`int`代替`long long`，和$4 \times 10^9$就放不下了，下一节将解释原因。
:::
:::

`if`、`while`和`for`的形式与Python相似，只是条件要加圆括号，语句块要加花括号：

| Python | C++ |
|---|---|
| `if x > 0:` … `elif x < 0:` … `else:` | `if (x > 0) { … } else if (x < 0) { … } else { … }` |
| `while n != 1:` | `while (n != 1) { … }` |
| `for i in range(n):` | `for (int i = 0; i < n; i++) { … }` |
| `for i in range(n - 1, -1, -1):` | `for (int i = n - 1; i >= 0; i--) { … }` |
| `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| `x // y`, `x % y`（向下取整） | `x / y`, `x % y`（向零取整） |
| `def f(a, b): return a + b` | `long long f(long long a, long long b) { return a + b; }` |
| `True`, `False`, `None` | `true`, `false`（没有与`None`直接对应的东西） |

除法那一行值得注意：对于负数，C++的商向零取整，所以`-7 / 2`是`-3`（Python的`-7 // 2`是`-4`），`-7 % 3`是`-1`（Python得到`2`）。另外，在C++中，两个整数之间的`/`是整数除法，而`7.0 / 2`是`3.5`。

## 类型与整数溢出 {#sec-overflow}

::: definition 固定大小的整数类型 {#def-int-types}
在竞赛评测系统的C++中，`int`是32位有符号整数，取值范围从$-2^{31} = -2\,147\,483\,648$到$2^{31} - 1 = 2\,147\,483\,647$（约$\pm 2.1 \times 10^9$）。`long long`是64位有符号整数，从$-2^{63}$到$2^{63} - 1$（约$\pm 9.2 \times 10^{18}$）。如果一个计算的真实结果超出了其类型的范围，就会**溢出**：对于有符号类型，C++标准称之为*未定义行为*，而实际上结果通常会绕回，变成一个符号相反的错误值。
:::

Python的整数可以按需要变大，所以Python程序员从未遇到过溢出。在C++中，它是“答案错误”最常见的原因，而且不给出任何错误信息：程序只是输出一个错误的数。

::: widget binary
bits: 16
value: 32767
mode: signed
caption: 一个16位有符号整数——与32位`int`的原理相同，只是规模较小。图中显示的是$32\,767 = 2^{15} - 1$，即放得下的最大值。按下加1的按钮：各位变成$1000\,0000\,0000\,0000$，在这种格式中它表示$-32\,768$。32位`int`在$2\,147\,483\,647 + 1$处发生的事情完全一样。处理器不会察觉有任何不对；只有程序员才能察觉。
:::

::: example 溢出的计数 {#ex-overflow}
[[olympiad-problem-solving/reading-problems-and-limits#ex-statement]]的抽奖券问题最多有$\frac{n(n-1)}{2}$个得奖对。对$n = 200\,000$，分别用`int`和`long long`计算它。
::: solution
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 200000;
    int pairs_int = n * (n - 1) / 2;              // 错误：n * (n - 1) 超出 int 的范围
    long long pairs = 1LL * n * (n - 1) / 2;      // 正确：乘法按 64 位进行
    cout << pairs_int << '\n' << pairs << '\n';
    return 0;
}
```

在我们的机器上，它输出：

```text
672547168
19999900000
```

真正的乘积$n(n-1) = 39\,999\,800\,000$远大于$2^{31}$；在`int`中它绕回了，得到的“答案”$672\,547\,168$毫无意义（由于这是未定义行为，不同的编译器甚至可能给出不同的结果）。注意，仅仅把*结果*声明为`long long`是不够的：在`long long p = n * (n - 1) / 2;`中，乘法仍然按`int`进行，因为两个操作数都是`int`，被转换的只是已经出错的结果。写成`1LL * n`，使第一个操作数成为`long long`，于是整个计算都按64位进行。
:::
:::

::: widget plot
f: x*(x - 1)/2
x: 0, 100000
y: 0, 5000000000
hlines: 2147483647
labels: n(n-1)/2
caption: 对数$\frac{n(n-1)}{2}$随$n$的变化，水平线是最大的`int`值$2^{31} - 1 \approx 2.1 \times 10^9$。曲线在$n \approx 65\,536$附近越过这条线：对任何更大的$n$，用`int`保存对数都会溢出。竞赛中$n \le 10^5$或$2 \times 10^5$的数据范围恰好在这一点之上——往往是故意的。
:::

::: theorem 选择整数类型的规则 {#thm-types}
在竞赛代码中：凡是可能超过约$2 \times 10^9$的值——许多值的和、乘积、对数、带权图中的距离——以及拿不准的时候，都使用`long long`；对于下标和不超过$10^9$的大小，用`int`就可以。两个`int`值相乘，必须先转换（`1LL * a * b`）。对$p = 10^9 + 7$取模时，每次运算之后都取模，并用`long long`做乘法：两个小于$p$的余数，乘积小于$(10^9 + 7)^2 \approx 1.0 \times 10^{18} < 9.2 \times 10^{18}$。
:::

::: proof
这些规则可由[[#def-int-types]]以及[[olympiad-problem-solving/number-theory-for-contests#thm-mod-rules]]的运算规则得出：两个都小于$2^{31}$的数，乘积可以接近$2^{62}$，它放得进`long long`，却放不进`int`；$n \le 2 \times 10^5$个不超过$10^9$的值，总和至多为$2 \times 10^{14}$，同样需要64位。在现代处理器上，处处使用`long long`几乎不费时间，而一次溢出就会让你丢掉整道题。
:::

::: warning 无符号的大小
`v.size()`返回一个**无符号**整数（类型为`size_t`），它不可能是负数。对于空的vector，`v.size() - 1`不是$-1$，而是$2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615$，所以循环`for (int i = 0; i < v.size() - 1; i++)`在空vector上会（几乎）永远运行下去，并读取vector之外的内存。应当改写成`i + 1 < v.size()`，或者先转换：`(int)v.size() - 1`。`-Wall`会对有符号值与无符号值的比较发出警告——这正是应当阅读警告的理由之一。
:::

## 快速输入输出 {#sec-io}

默认情况下，`cin`和`cout`比它们本来能达到的速度慢，因为它们要与较老的C语言输入输出函数保持同步。在`main`开头写两行代码就能关闭同步，竞赛题解几乎总是以它们开头：

```cpp
ios::sync_with_stdio(false);   // 不再与 C 的 stdio 同步
cin.tie(nullptr);              // 每次从 cin 读入之前不刷新 cout
```

写了这两行之后，就不要在同一个程序中混用`cin`/`cout`与C语言的`scanf`/`printf`。第二个习惯是用`'\n'`而不是`endl`来结束一行：`endl`还会**刷新**输出——强制立即写出——如果做一百万次就很慢。把从$0$到$999\,999$的数逐行输出到文件，使用`endl`和默认设置需要$1.46$秒，使用`'\n'`和上面两行只需$0.13$秒。

## vector与排序 {#sec-vectors}

::: definition vector {#def-vector}
**vector**（向量）`vector<T>`是C++的动态数组：一列类型为`T`的值，在内存中相邻存放；`v[i]`按下标访问需要$O(1)$，`v.push_back(x)`在末尾添加，均摊$O(1)$（类似Python的`append`），`v.size()`给出长度，`v.back()`给出最后一个元素。`vector<int> v(n);`创建$n$个零；`vector<long long> v(n, -1);`创建$n$个$-1$；`vector<vector<int>> g(R, vector<int>(C, 0));`创建一个$R \times C$的网格，各行互相独立。
:::

与Python不同，C++**不**检查下标：对长度为$n$的vector访问`v[n]`，会读到内存中紧随其后的任意内容。程序可能崩溃（运行时错误），也可能带着一个垃圾值继续运行（答案错误）。C++也没有负下标——`v[-1]`就是越界。

`sort(v.begin(), v.end())`在$O(n \log n)$时间内把vector按递增顺序排序。要按其他顺序排序，就传入一个**比较函数**，当第一个参数应当排在第二个*之前*时，它返回`true`；它通常写成**lambda表达式**，即就地书写的无名函数，形如`[](参数) { 函数体 }`。

::: example 用C++写排行榜 {#ex-board}
改写[[olympiad-problem-solving/sorting-and-greedy#ex-leaderboard]]的排行榜：先是得分多的在前，然后是用时少的在前，最后按姓名。
::: solution
```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Result {
    string name;
    int points, minutes;
};

int main() {
    vector<Result> results = {{"Ravi", 300, 41}, {"Mei", 300, 37}, {"Ola", 250, 20},
                              {"Ben", 300, 37}, {"Ana", 250, 55}};
    sort(results.begin(), results.end(), [](const Result& a, const Result& b) {
        if (a.points != b.points) return a.points > b.points;     // 得分多的在前
        if (a.minutes != b.minutes) return a.minutes < b.minutes; // 然后用时少的在前
        return a.name < b.name;                                   // 最后按姓名
    });
    for (size_t i = 0; i < results.size(); i++) {
        cout << i + 1 << ' ' << results[i].name << ' ' << results[i].points
             << ' ' << results[i].minutes << '\n';
    }
    return 0;
}
```

输出：

```text
1 Ben 300 37
2 Mei 300 37
3 Ravi 300 41
4 Ola 250 20
5 Ana 250 55
```

`struct`（结构体）把若干有名字的字段组合成一个类型，类似Python的数据类。`const Result& a`以**引用**方式把每个结果传给比较函数——不复制它——并保证不修改它。比较必须是*严格*的顺序：当两个元素相等时，必须返回`false`。如果把`>`写成`>=`，就违反了这条规则，可能使`sort`崩溃。要用更少的代码表达同样的顺序，可以像Python那样使用元组关键字：`make_tuple(-a.points, a.minutes, a.name) < make_tuple(-b.points, b.minutes, b.name)`。
:::
:::

头文件`<algorithm>`还提供`lower_bound(v.begin(), v.end(), x)`，它用二分查找在有序的vector中找到第一个$\ge x$的元素——相当于Python的`bisect_left`——以及`upper_bound`，找到第一个$> x$的元素（`bisect_right`）。它们返回**迭代器**，即vector中的位置；减去`v.begin()`就把迭代器变成下标。

## 标准库容器 {#sec-containers}

标准模板库（STL）提供了[[data-structures]]中各种数据结构的现成实现。竞赛中用到的那些，与Python的数据结构大致一一对应：

| Python | C++ | 操作与代价 |
|---|---|---|
| `list` | `vector<T>` | 按下标访问$O(1)$，`push_back`/`pop_back` $O(1)$ |
| `collections.deque` | `deque<T>`, `queue<T>` | 在两端`push`/`front`/`pop` $O(1)$ |
| `heapq` | `priority_queue<T>` | `push`、`top`、`pop`；默认**最大**的在前 |
| `set` | `set<T>`（有序）, `unordered_set<T>` | `insert`、`count`、`erase`：有序的$O(\log n)$，哈希的平均$O(1)$ |
| `dict` | `map<K, V>`（有序）, `unordered_map<K, V>` | `m[k]`、`m.find(k)`、`m.count(k)` |
| 两个元素的`tuple` | `pair<A, B>` | `.first`、`.second`；按字典序比较 |

有两处差别常使Python程序员出错。第一，`priority_queue`是**大根堆**：`top()`是*最大*的元素。迪杰斯特拉算法需要最小的，应当声明为`priority_queue<T, vector<T>, greater<>>`。第二，对`map`使用`m[k]`时，如果键不存在，就会以值$0$**创建**它——这对计数很方便（`count[x]++`），但也意味着仅仅查看`m[k]`就会改变map；要检查某个键是否存在，应当用`m.find(k)`或`m.count(k)`。

`set`和`map`的键始终保持**有序**（它们是平衡二叉搜索树，[[data-structures/binary-search-trees]]），而Python的`set`和`dict`不是这样：你可以按顺序遍历，也可以用`s.lower_bound(x)`在$O(\log n)$时间内求出第一个$\ge x$的键。对某些问题来说，这使它们比Python中的对应物更强大。

::: algorithm 把Python题解改写为C++ {#alg-translate}
1. 从模板开始：需要的头文件、`using namespace std;`、`int main()`、两行快速输入输出、`return 0;`。
2. 用`cin >>`把输入读入类型正确的变量：大小和下标用`int`，可能很大的值用`long long`（[[#thm-types]]）。
3. 按上面的表，把每种Python结构换成C++的对应物；把`for x in range(...)`循环换成计数的`for`循环。
4. 检查每个算术表达式是否会溢出：乘积、许多项的和、在`% MOD`之前相乘的值。
5. 检查每个下标：C++不会发现下标越界，也没有负下标。
6. 用`'\n'`输出，用`-Wall`编译，阅读警告，并用与Python版本相同的数据测试——在随机数据上，两个程序的输出应当完全相同。
:::

::: example 用C++解抽奖券问题 {#ex-pairs-cpp}
改写[[olympiad-problem-solving/reading-problems-and-limits#ex-fast]]的$O(n)$字典解法。
::: solution
```cpp
#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> seen;    // 号码 -> 到目前为止出现的次数
    seen.reserve(2 * n);
    long long count = 0;                   // 可能超过 2^31：用 64 位
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        auto it = seen.find(k - v);        // 列表中位于前面的搭档
        if (it != seen.end()) count += it->second;
        seen[v]++;
    }
    cout << count << '\n';
    return 0;
}
```

```console
$ printf '6 10\n3 7 5 5 2 8\n' | ./pairs
3
$ printf '4 6\n3 3 3 3\n' | ./pairs
6
```

对于号码全为$5$的$200\,000$张券和$K = 10$，它输出$19\,999\,900\,000$，与Python版本相同；如果用`int count`，就会溢出。`seen.find(k - v)`查找键而不创建它（`seen[k - v]`会为每个不存在的搭档插入一个$0$）。`auto`让编译器推断变量的类型——这里是指向map内部的迭代器，它的`->second`就是保存的次数。`reserve`为预计的键数预留空间，避免反复重新哈希。（在某些在线评测系统上，有的数据专门设计成引起大量冲突，使`unordered_map`变慢；`map`是稳妥的替代品，每次操作$O(\log n)$。）
:::
:::

::: example 用C++写迪杰斯特拉算法 {#ex-dijkstra-cpp}
改写[[olympiad-problem-solving/graph-problems#ex-dijkstra]]，并从输入读入图。
::: solution
```cpp
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, long long>>> adj(n);       // adj[u] = {(v, w), ...}
    for (int i = 0; i < m; i++) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    const long long INF = 4e18;
    vector<long long> dist(n, INF);
    // 由 (距离, 顶点) 组成的小根堆：greater<> 使最小的先出来
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    dist[0] = 0;
    heap.push({0, 0});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;                     // 过时的项
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                heap.push({dist[v], v});
            }
        }
    }
    for (int v = 0; v < n; v++) cout << dist[v] << (v + 1 < n ? ' ' : '\n');
    return 0;
}
```

```console
$ printf '5 7\n0 1 7\n0 2 3\n2 1 2\n1 3 4\n2 3 9\n3 4 1\n2 4 12\n' | ./dijkstra
0 5 3 9 10
```

输出与Python版本一致。`auto [d, u] = heap.top();`是C++17的**结构化绑定**，它拆开一个pair，就像Python拆开元组一样；`for (auto [v, w] : adj[u])`遍历vector中的各个pair，就像`for v, w in adj[u]`。`INF`是$4 \times 10^{18}$，完全在`long long`的范围之内——但给它加上一个权值就可能溢出，所以代码从不对仍为`INF`的距离做加法（顶点只有在得到有限的距离之后，才会从堆中取出）。在C++中，`heap.top()`和`heap.pop()`是分开的：`pop`不返回任何值。
:::
:::

::: quiz
对于所说的用途，哪些声明是正确的？
- [x] `long long total = 0;`，用来累加$2 \times 10^5$个不超过$10^9$的值
- [ ] `int count = 0;`，用来计数，最多$n(n-1)/2$对，$n = 2 \times 10^5$
- [x] `priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;`，用于迪杰斯特拉算法
- [ ] `priority_queue<pair<long long, int>> pq;`，用于迪杰斯特拉算法，用法与Python的`heapq`完全相同
::: solution
总和可以达到$2 \times 10^{14}$，对数可以达到$2 \times 10^{10}$，都超出了`int`的范围。默认的`priority_queue`先给出*最大*的元素，与`heapq`相反；只有压入距离的相反数，才能把它用于迪杰斯特拉算法——这是常用的技巧，但用法并非“与Python完全相同”。
:::
:::

::: quiz
在C++中，`cout << -7 / 2 << ' ' << -7 % 3;`输出什么？
- [ ] `-4 2`，与Python一样
- [x] `-3 -1`
- [ ] `-3.5 -1`
::: solution
C++的整数除法向零取整，所以$-7/2 = -3$，而余数的符号与被除数相同：$-7 = (-2) \cdot 3 + (-1)$。Python则向下取整，得到$-4$和$2$。在C++中，如果余数必须在$0..m-1$之内，就写成`((a % m) + m) % m`。
:::
:::

::: history C++与标准库
比雅尼·斯特劳斯特鲁普（Bjarne Stroustrup）于1979年在贝尔实验室开始研制“带类的C”（C with Classes），为C语言增加了类和其他特性；1983年，这门语言改名为C++。它的第一个国际标准于1998年问世，其中包括由斯捷潘诺夫（Alexander Stepanov）与Meng Lee设计的标准模板库：适用于任何类型的通用容器（vector、链表、集合、映射）和算法（排序、查找、堆），并规定了时间复杂度。此后的各版标准——C++11、C++14、C++17、C++20和C++23——增加了竞赛代码中天天使用的特性，例如`auto`、lambda表达式和结构化绑定。2026年，大多数评测系统接受C++17或C++20。
:::

## 接下来学什么 {#sec-next}

本章是课程的终点，但不是道路的终点。接下来自然是练习：利用各国信息学奥赛和在线评测系统的题库，先按专题做，再做限时的套题。拉克索宁的《Guide to Competitive Programming》（列在[[olympiad-problem-solving]]的参考书目中）用C++讲解下一层的技巧——线段树与树状数组、状态压缩DP与树形DP、强连通分量、网络流、字符串哈希——难度正合适。更深入的理论见计算机科学图谱的大学课程（[计算机科学图谱：算法](/a/cs/course.php?c=algorithms)），而[[theory-of-computation]]说明有哪些问题，无论用什么语言，任何算法都根本无法解决。

::: summary
- C++是编译型的静态类型语言，竞赛程序通常因此比CPython快10–100倍；用`g++ -std=c++17 -O2 -Wall`编译。
- 一个程序由若干`#include`行、`using namespace std;`和`int main() { … return 0; }`组成；语句以`;`结尾，语句块用花括号。
- `int`能保存约$\pm 2.1 \times 10^9$，`long long`约$\pm 9.2 \times 10^{18}$；溢出时没有任何提示。和、乘积与计数用`long long`，`int`相乘用`1LL * a * b`。
- C++的整数除法向零取整，负数的`%`结果是负的。
- 在`main`的开头写`ios::sync_with_stdio(false); cin.tie(nullptr);`，并用`'\n'`而不是`endl`结束一行。
- `vector`、带lambda表达式的`sort`、`lower_bound`、`queue`、`priority_queue`（最大的在前：小根堆要用`greater<>`）、`map`/`set`（有序）以及它们的`unordered_`版本，几乎涵盖了竞赛的全部需要。
- C++不检查下标，而且`size()`是无符号的：每个下标和每个`size() - 1`都要小心。
- 把经过检验的Python题解逐行改写，并在随机数据上比较两者。
:::

## 习题

::: exercise 选择类型 {level=1}
为每个值选择`int`或`long long`：(a) 顶点数$n \le 2 \times 10^5$；(b) $n \le 2 \times 10^5$个权值的和，每个权值不超过$10^9$；(c) 两个模$10^9 + 7$的余数的乘积；(d) 从$0$到$n - 1$的循环下标。
::: solution
(a) `int`。(b) `long long`：最大为$2 \times 10^{14}$。(c) `long long`：最大约为$10^{18}$。(d) `int`。拿不准时就选`long long`——它几乎从来不是“超出时间限制”的原因，而`int`却常常是“答案错误”的原因。
:::
:::

::: exercise 整数除法 {level=1}
预测`cout << 7 / 2 << ' ' << 7 % 3 << ' ' << -7 / 2 << ' ' << -7 % 3 << ' ' << 7.0 / 2 << '\n';`的输出，并与Python的`print(7 // 2, 7 % 3, -7 // 2, -7 % 3, 7 / 2)`比较。
::: solution
C++输出`3 1 -3 -1 3.5`，Python输出`3 1 -4 2 3.5`。对非负数两者一致；对负数，C++向零取整，Python向下取整。在C++中`7.0 / 2`是浮点除法，因为有一个操作数是`double`。
:::
:::

::: exercise 把许多数相加 {level=1 check="3000000000"}
写一个C++程序，读入$n$和随后的$n$个整数，输出它们的和。对输入`3 1000000000 1000000000 1000000000`，它输出什么？（填输出的内容。）如果`total`是`int`，它会输出什么？
::: solution
```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        total += x;
    }
    cout << total << '\n';
    return 0;
}
```

它输出`3000000000`。如果用`int total`，第三次加法之后，和会超过$2\,147\,483\,647$而溢出，程序会输出一个负数（实际上是$-1\,294\,967\,296$，不过溢出是未定义行为）。
:::
:::

::: exercise 找出错误 {level=2 check="259106859"}
这个程序本应输出$123456789 \cdot 987654321 \bmod (10^9 + 7)$，但在我们的机器上它输出的是`-67153019`。说明原因并改正，再给出正确的值。（填正确的值。）

```cpp
#include <iostream>
using namespace std;

const int MOD = 1000000007;

int main() {
    int a = 123456789, b = 987654321;
    int wrong = a * b % MOD;
    cout << wrong << '\n';
    return 0;
}
```
::: solution
`a * b`是两个`int`相乘，所以乘积——约为$1.2 \times 10^{17}$——按32位计算，在执行`% MOD`之前就已经溢出；而那个垃圾值的余数是负的。要使乘积成为64位：`long long right = 1LL * a * b % MOD;`，它输出`259106859`。Python的`123456789 * 987654321 % (10**9 + 7)`给出同样的值。
:::
:::

::: exercise 再找一个错误 {level=2}
这个循环本应数出vector中相邻元素的对数。说明为什么它对空的vector行为不正常，并给出两种改正方法。

```cpp
vector<int> v;
int pairs = 0;
for (int i = 0; i < v.size() - 1; i++) pairs++;
```
::: solution
`v.size()`是无符号的，所以对空的vector，`v.size() - 1`会绕回到$2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615$，而比较`i < v.size() - 1`也按无符号运算进行。循环会远远超出vector的末尾（而且`i`自己也会溢出）。改正方法：`for (int i = 0; i + 1 < (int)v.size(); i++)`，或`for (int i = 0; i < (int)v.size() - 1; i++)`——经过强制转换，`(int)v.size() - 1`是$-1$，循环不会执行。无论用哪种方法，`pairs`都是$0$。编译器在`-Wall`下给出的警告“comparison of integer expressions of different signedness”（比较了符号性不同的整数表达式）直接指出了问题所在。
:::
:::

::: exercise 用C++解降雨问题 {level=2}
把[[olympiad-problem-solving/prefix-sums-and-two-pointers#ex-rain]]的前缀和程序改写为C++，使用快速输入输出，并用同样的输入检验。
::: solution
```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> prefix(n + 1, 0);      // prefix[i] = a[1] + ... + a[i]
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        prefix[i] = prefix[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << prefix[r] - prefix[l - 1] << '\n';
    }
    return 0;
}
```

```console
$ printf '8 3\n4 0 7 2 0 0 5 3\n1 8\n3 5\n5 6\n' | ./rain
21
9
0
```

`while (q--)`使循环体执行$q$次：它先检验`q`，再使它减一。前缀和用`long long`，因为$2 \times 10^5$天的较大数值之和可能超出`int`的范围。
:::
:::

::: exercise 用C++写背包 {level=3}
把[[olympiad-problem-solving/dynamic-programming-problems#ex-knapsack]]中只用一行的0/1背包改写为C++。输入先给出$n$和$W$，然后是$n$行，每行有重量和价值。用徒步装备的物品，对$W = 7$、$9$和$14$检验。
::: solution
```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    vector<long long> best(W + 1, 0);        // best[w] = 重量 <= w 时的最大价值
    for (int i = 0; i < n; i++) {
        int weight;
        long long value;
        cin >> weight >> value;
        for (int w = W; w >= weight; w--)    // 从大到小：每个物品至多用一次
            best[w] = max(best[w], best[w - weight] + value);
    }
    cout << best[W] << '\n';
    return 0;
}
```

对物品$(3, 30), (4, 50), (2, 15), (5, 60)$，它输出$80$、$110$和$155$，与Python相同。循环`for (int w = W; w >= weight; w--)`就是`range(capacity, weight - 1, -1)`的C++形式。对$n = 100$个随机物品和$W = 10^5$，这$10^7$次更新在我们的测试机器上用了$0.02$秒，而Python版本用了$1.6$秒。
:::
:::

::: exercise 用C++求最长上升子序列 {level=3 check="5"}
用`lower_bound`把[[olympiad-problem-solving/dynamic-programming-problems#thm-tails]]的$O(n \log n)$方法改写为C++，并对$3, 10, 2, 1, 20, 4, 6, 7, 5, 8$运行它（输入：先是$n$，然后是这些数）。（填输出的内容。）
::: solution
```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> tails;                       // tails[k] = 长度为 k+1 时最小的末尾元素
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);   // 第一个 >= x 的末尾元素
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << '\n';
    return 0;
}
```

```console
$ echo "10 3 10 2 1 20 4 6 7 5 8" | ./lis
5
```

`lower_bound`返回指向第一个$\ge x$的元素的迭代器——即`bisect_left`的C++形式——如果没有这样的元素，就返回`tails.end()`。`*it = x`通过迭代器写入vector。对[[olympiad-problem-solving/dynamic-programming-problems#ex-lis]]中的植物，程序输出$4$，与Python版本一样。
:::
:::
