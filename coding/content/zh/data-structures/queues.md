机房里的三十名学生在一分钟之内先后按下了**打印**，而打印机只有一台。打印机不能同时打印三十份文档，所以控制它的计算机保存着一份等待中的任务清单。接下来应该打印哪一份呢？没有人会接受“最近发送的那一份”这个答案——栈就会这样做，而第一个按下打印的学生可能永远拿不到自己的文档。公平的答案，就是我们在每家商店、每个公交车站都使用的那条规则：**先来先服务**。

按到达的顺序把元素交还给我们的一组元素，就是**队列**。队列在计算中无处不在：打印任务、按得比程序读取还快的按键、等待通过网络发送的消息、等待加入联机游戏的玩家、等待轮到自己使用处理器的任务。在本章中，我们给队列下定义，看看为什么用 Python 列表实现的队列很差，在大小固定的数组中建立队列——先是一个有缺陷的简单版本，然后是弥补这一缺陷的**循环队列**——认识 Python 的 `collections.deque`，最后讲**优先队列**，在那里决定谁先走的是紧急程度，而不是到达时间。

## 队列这种抽象数据类型

::: definition 队列 {#def-queue}
**队列**是一组元素，元素从一端即**队尾**加入，从另一端即**队首**（也叫队头）删除。它的操作有：

- `enqueue(x)`：入队，把 `x` 加到队尾；
- `dequeue()`：出队，删除队首元素并返回它；
- `peek()`（或 `front()`）：返回队首元素，但不删除它；
- `is_empty()` 和 `size()`。

`dequeue` 删除的元素，总是在队列中待得最久的那一个，所以队列是**先进先出**（**FIFO**，first in, first out）的。
:::

与栈（[[data-structures/stacks#def-stack]]）一样，对空队列执行出队是**下溢**，向已满的、大小固定的队列执行入队是**上溢**。

队列与栈的唯一区别是元素从*哪一端*离开，但这完全改变了顺序。如果依次放入元素 $A, B, C$，栈交还的顺序是 $C, B, A$，队列则是 $A, B, C$。栈使顺序反转；队列保持顺序。

::: example 队列与栈并排比较 {#ex-queue-ops}
从空队列开始，依次执行 `enqueue(3)`、`enqueue(8)`、`enqueue(1)`、`dequeue()`、`enqueue(6)`、`dequeue()`、`dequeue()`。把它与对栈执行同样的操作（入队换成入栈，出队换成出栈）作比较。
::: solution
我们把队首写在最前面，也就是左边。

| 操作 | 操作之后的队列 | 返回 | 操作之后的栈 | 返回 |
|---|---|---|---|---|
| 加入3 | 3 | | 3 | |
| 加入8 | 3 8 | | 3 8 | |
| 加入1 | 3 8 1 | | 3 8 1 | |
| 取出 | 8 1 | 3 | 3 8 | 1 |
| 加入6 | 8 1 6 | | 3 8 6 | |
| 取出 | 1 6 | 8 | 3 8 | 6 |
| 取出 | 6 | 1 | 3 | 8 |

队列返回 $3, 8, 1$——正是它们进入的顺序——留下 $6$。栈返回 $1, 6, 8$，留下 $3$，也就是最先放入的元素，它仍然在栈底。
:::
:::

在下图中，同样的元素同时进入一个栈和一个队列。加入几个，再取出几个，比较一下两者各出来哪个元素。

::: widget stackqueue
kind: both
values: A; B; C; D; E; F
capacity: 6
caption: “加入”把下一个字母同时放入栈（左）和队列（右）；“取出”从两者中各取出一个元素。加入 A、B、C 之后取出一次，各是哪个字母离开了？栈总是交还最新的元素，队列总是交还最早的元素。
:::

## 为什么用列表作队列很差

Python 列表可以做出色的栈，却做不好队列。我们可以用 `append` 在末尾入队，时间是摊还 $O(1)$。但这样队首就在位置 $0$，而 `items.pop(0)` 必须把剩下的每个元素都向左移动一位来填补空隙（[[data-structures/arrays-and-lists]]）：$O(n)$。如果队列通常有 $n$ 个元素，为 $n$ 位顾客服务就要移动 $O(n^2)$ 次。反过来——用 `insert(0, x)` 入队，用 `pop()` 出队——只是把慢的操作换到了另一端。

解决的办法是干脆不再移动元素。不必每次有人离开时都让整个队列沿着数组移动，而是让**队首**移动：我们记住队首元素的下标，它出队时，只要把这个下标加一。

## 数组中的线性队列

::: algorithm 带队首和队尾指针的线性队列 {#alg-linear-queue}
数组 `data` 有 `capacity` 个格子。`front` 从 $0$ 开始，`rear` 从 $-1$ 开始；队列的内容是 `data[front]` 到 `data[rear]`，当 `front > rear` 时队列为空。
```text
PROCEDURE Enqueue(item)
    IF rear = capacity - 1 THEN
        OUTPUT "队列已满"
    ELSE
        rear ← rear + 1
        data[rear] ← item
    ENDIF
ENDPROCEDURE

FUNCTION Dequeue()
    IF front > rear THEN
        OUTPUT "队列为空"
        RETURN null
    ELSE
        item ← data[front]
        front ← front + 1
        RETURN item
    ENDIF
ENDFUNCTION
```
:::

两个操作都是 $O(1)$：什么都不用移动。但是这个队列有一个严重的缺陷，下面的例子会把它暴露出来。

::: example 线性队列用光了空间 {#ex-linear-queue}
用容量 $4$ 实现[[#alg-linear-queue]]。让 $A, B, C, D$ 入队，出队两次，然后试着让 $E$ 入队。
::: solution
```python
class LinearQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.front = 0              # 队首元素的下标
        self.rear = -1              # 队尾元素的下标

    def enqueue(self, item):
        if self.rear == len(self.data) - 1:
            print("已满：不能加入", item)
            return
        self.rear += 1
        self.data[self.rear] = item

    def dequeue(self):
        if self.front > self.rear:
            print("空")
            return None
        item = self.data[self.front]
        self.front += 1
        return item

q = LinearQueue(4)
for x in ["A", "B", "C", "D"]:
    q.enqueue(x)
print(q.dequeue(), q.dequeue())
q.enqueue("E")
print("front =", q.front, "rear =", q.rear, q.data)
```

输出：

```text
A B
已满：不能加入 E
front = 2 rear = 3 ['A', 'B', 'C', 'D']
```

队列里只有两个元素 $C$ 和 $D$，它却报告说已经满了。两个指针都只会*向前*移动，所以一旦 `rear` 到达数组的末尾，前面空出来的两个格子就再也用不上了。容量为 $4$ 的线性队列，一生只能接收四个元素。
:::
:::

一种补救办法是，每当队尾到达末尾时，就把所有元素挪回数组的开头，但这又带回了我们想避免的 $O(n)$ 次移动。更好的办法是让队尾**绕回**数组的开头。

## 循环队列

想象把数组弯成一个环，使最后一个格子的后面又是格子 $0$。队列占据环上连续的一段格子，这一段可以越过数组的末尾，再从开头接着走。随着元素的加入和取出，被占据的这一段沿着环一圈一圈地移动，每个格子都能重复使用。

::: definition 循环队列 {#def-circular-queue}
**循环队列**（也叫**环形缓冲区**）是存放在固定容量为 $c$ 的数组中的队列，其中下标 $c - 1$ 之后的位置是下标 $0$。把指针向前移动一步，要用到求余运算：
$$
\text{next}(i) = (i + 1) \bmod c .
$$
:::

记录队列状态的办法有好几种。一种清楚的办法是存储 `front`，即队首元素的下标，和 `count`，即元素的个数。这样，第一个空闲的格子，也就是下一个元素要放的地方，就在队首之后 $k$ 步处，其中 $k$ 是元素的个数。

::: theorem 队尾在哪里 {#thm-rear}
在容量为 $c$ 的循环队列中，队首元素在下标 $f$ 处，共有 $k$ 个元素（$0 \le k \le c$），那么各元素的下标是
$$
f,\ (f+1) \bmod c,\ \dots,\ (f + k - 1) \bmod c ,
$$
而且如果 $k < c$，下一个入队的元素放在下标 $(f + k) \bmod c$ 处。当 $k = 0$ 时队列为空，当 $k = c$ 时队列已满。
:::

::: proof
各元素占据环上从队首开始的 $k$ 个连续位置。在有 $c$ 个格子的环上，从下标 $f$ 向前走 $j$ 步，到达下标 $(f + j) \bmod c$：加上 $j$ 是沿着数组前进，而取除以 $c$ 的余数，会使大于或等于 $c$ 的下标绕回开头。元素位于第 $j = 0, 1, \dots, k-1$ 步处，第一个空闲的格子在第 $k$ 步处。
:::

::: algorithm 循环队列 {#alg-circular-queue}
```text
PROCEDURE Enqueue(item)
    IF count = capacity THEN
        OUTPUT "队列已满"
    ELSE
        rear ← (front + count) MOD capacity
        data[rear] ← item
        count ← count + 1
    ENDIF
ENDPROCEDURE

FUNCTION Dequeue()
    IF count = 0 THEN
        OUTPUT "队列为空"
        RETURN null
    ELSE
        item ← data[front]
        front ← (front + 1) MOD capacity
        count ← count - 1
        RETURN item
    ENDIF
ENDFUNCTION
```
:::

::: example 用 Python 写循环队列 {#ex-circular}
用容量 $4$ 实现[[#alg-circular-queue]]。让 $A, B, C$ 入队，出队两次，再让 $D, E, F$ 入队，看看数组，然后把队列清空。
::: solution
```python
class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.front = 0          # 队首元素的下标
        self.count = 0          # 队列中元素的个数

    def is_empty(self):
        return self.count == 0

    def is_full(self):
        return self.count == len(self.data)

    def enqueue(self, item):
        if self.is_full():
            raise OverflowError("队列已满")
        rear = (self.front + self.count) % len(self.data)   # 第一个空闲的格子
        self.data[rear] = item
        self.count += 1

    def dequeue(self):
        if self.is_empty():
            raise IndexError("不能从空队列中出队")
        item = self.data[self.front]
        self.front = (self.front + 1) % len(self.data)
        self.count -= 1
        return item

q = CircularQueue(4)
for job in ["A", "B", "C"]:
    q.enqueue(job)
print(q.dequeue(), q.dequeue())
for job in ["D", "E", "F"]:
    q.enqueue(job)
print(q.data, "front =", q.front, "count =", q.count)
while not q.is_empty():
    print(q.dequeue(), end=" ")
print()
```

输出：

```text
A B
['E', 'F', 'C', 'D'] front = 2 count = 4
C D E F 
```

两次出队之后，`front` 是 $2$，`count` 是 $1$（只有 $C$）。$D$ 放到 $(2 + 1) \bmod 4 = 3$，$E$ 放到 $(2 + 2) \bmod 4 = 0$，$F$ 放到 $(2 + 3) \bmod 4 = 1$：队列绕了回来，重新使用了 $A$ 和 $B$ 的格子。在数组里，顺序看起来是乱的，`E F C D`；但从队首开始沿着环读，就是 $C, D, E, F$，这正是它们离开的顺序。每个操作都是 $O(1)$。
:::
:::

下图运行一个容量为 $4$ 的循环队列，它要接收六个元素；每当队列已满，就让最早的元素出队，腾出地方。环形缓冲区就是这样保存传感器的“最近四次读数”，或者视频通话中最近几秒钟的声音的。

::: widget tracer
code: cap = 4 | q = [None, None, None, None] | front = 0 | count = 0 | for x in [1, 2, 3, 4, 5, 6]: |     if count == cap: |         print("dequeue", q[front]) |         front = (front + 1) % cap |         count = count - 1 |     rear = (front + count) % cap |     q[rear] = x |     count = count + 1 | print(q, front, count)
vars: x; front; count; rear; q
caption: 一个始终保存最新四个值的循环队列。单步执行并观察 rear：它依次是0、1、2、3，然后绕回到0和1。最后数组是 [5, 6, 3, 4]，但从 front = 2 开始沿着环读，队列是3、4、5、6。是哪一行实现了绕回？
:::

::: warning 当队首和队尾相等时
许多教科书存储的是 `rear` 指针，而不是元素个数。这时就会出现一个问题：队列为空时，以及完全满了时，两个指针的相对位置是*相同的*，所以只看 `front` 和 `rear` 无法区分这两种情况。只检查指针的程序，要么会把满的队列当成空的——丢掉它的所有元素——要么会拒绝使用最后一个格子。标准的解决办法有两种：像我们这样，另外保存一个元素**个数**；或者总是留出**一个空格子**，这样“满”就意味着“队尾在队首的后面一步”。无论用哪一种，测试队列时都要把它完全装满，完全清空，再重新装满。
:::

::: quiz
一个循环队列的容量是 $8$。它的队首元素在下标 $6$ 处，共有 $3$ 个元素。下一个入队的元素会存放在哪个下标处？
- [ ] $9$
- [x] $1$
- [ ] $0$
- [ ] $2$
::: solution
由[[#thm-rear]]，各元素在下标 $6, 7, 0$ 处，下一个空闲的格子是 $(6 + 3) \bmod 8 = 9 \bmod 8 = 1$。下标 $9$ 并不存在：忘记 `MOD` 是循环队列的经典错误，在 Python 中会引发 `IndexError`。
:::
:::

## Python 的 deque

Python 标准库里有一个现成的队列结构：`collections.deque`（读音同 deck，是 double-ended queue 即**双端队列**的缩写）。它允许在**两端**添加和删除元素，时间都是 $O(1)$，而且可以无限增长。它的内部是由大小固定的内存块连成的链，所以在最前面添加时从不移动已有的元素——这是把本章的数组思想与[[data-structures/linked-lists]]的链接思想结合了起来。

```python
from collections import deque
d = deque([1, 2, 3])
d.append(4)
d.appendleft(0)
print(d)
print(d.popleft(), d.pop())
print(d)
```

输出：

```text
deque([0, 1, 2, 3, 4])
0 4
deque([1, 2, 3])
```

用作队列时，用 `append` 入队，用 `popleft` 出队。双端队列也可以当作栈使用（`append` 和 `pop`），所以只要需要在最前面添加或删除元素，它都是很好的默认选择。双端队列*不*擅长的是用下标访问中间的元素：`d[i]` 花费的时间与它到较近一端的距离成正比。

::: example 模拟收银台 {#ex-checkout}
六位顾客来到唯一的一个收银台。对每位顾客，我们知道他在第几分钟到达，以及在收银台需要几分钟。他们按到达的顺序接受服务。求每位顾客等待了多久，以及平均等待时间。
::: solution
收银台从第 `clock` 分钟起空闲。每位顾客开始接受服务的时刻，是他到达的时刻与收银台空闲下来的时刻中较晚的一个。

```python
from collections import deque

# 每位顾客的（到达的分钟，在收银台需要的分钟数），按到达顺序排列
customers = [(0, 3), (1, 2), (2, 4), (3, 1), (9, 2), (10, 1)]

line = deque()
clock = 0           # 收银台下一次空闲的时刻
waits = []
for number, (arrive, service) in enumerate(customers, start=1):
    line.append((number, arrive, service))
while line:
    number, arrive, service = line.popleft()
    start = max(clock, arrive)          # 收银台忙就要等待
    waits.append(start - arrive)
    clock = start + service
    print(f"顾客 {number}：到达 {arrive:2}，服务 {start:2}-{clock:2}，等待 {start - arrive}")
print("平均等待：", round(sum(waits) / len(waits), 2), "分钟")
```

输出：

```text
顾客 1：到达  0，服务  0- 3，等待 0
顾客 2：到达  1，服务  3- 5，等待 2
顾客 3：到达  2，服务  5- 9，等待 3
顾客 4：到达  3，服务  9-10，等待 6
顾客 5：到达  9，服务 10-12，等待 1
顾客 6：到达 10，服务 12-13，等待 2
平均等待： 2.33 分钟
```

顾客4只需要一分钟，却等了六分钟，被堵在需要四分钟的顾客3后面：先来先服务很公平，但并不总是高效。真正的模拟使用随机的到达时间和服务时间（[[python-2/modules-and-random]]），并运行成千上万位顾客，来决定例如一家商店在高峰时段需要多少个收银台。（这里在开始时就把每位顾客都放进队列，因为我们已经知道整个名单；完整的模拟会在每位顾客到达的时刻把他加入队列。）
:::
:::

## 优先队列

在医院的急诊科，病人并不是按到达的顺序就诊的：胸痛的人会排在更早到达的手腕扭伤的人前面。候诊名单是按**优先级**排列的。

::: definition 优先队列 {#def-priority-queue}
**优先队列**是一组元素，每个元素都有一个**优先级**，操作有 `insert(x, p)`（加入优先级为 `p` 的元素 `x`）和 `remove_min()`（删除并返回优先级数字最小的元素，也就是最紧急的元素），还有 `peek`、`is_empty` 和 `size`。优先级相同的元素可以按任意顺序出来，除非实现另有承诺。
:::

（有些书和库先取出优先级*最大*的元素；思想是完全一样的。）普通的队列就是以到达时间为优先级的优先队列。实现优先队列有三种自然的方法：

| 实现 | `insert` | `remove_min` |
|---|---|---|
| 无序列表：追加，然后查找最小值 | $O(1)$ | $O(n)$ |
| 有序列表：按顺序插入，从末尾删除 | $O(n)$ | $O(1)$ |
| 二叉堆 | $O(\log n)$ | $O(\log n)$ |

前两种各有一个操作快、另一个操作慢。第三种两个操作都快。**二叉堆**是一棵树——树是[[data-structures/trees]]的主题——它巧妙地存放在一个普通的列表里，其中每个元素都小于或等于它正下方的各个元素。所以最小的元素总是在顶部，即下标 $0$ 处，而插入或删除一个元素，只需要修复从树顶到树底的一条路径，大约有 $\log_2 n$ 步。你不需要自己动手建立它：Python 的 `heapq` 模块会替你让列表保持堆的顺序。

::: example 用 heapq 进行分诊 {#ex-heapq}
到达的病人有从 $1$（最紧急）到 $3$ 的优先级。优先级相同的病人应按到达的顺序就诊。用 `heapq` 决定顺序。
::: solution
`heapq` 直接比较各个元素，而 Python 逐个字段地比较元组，所以我们存储 `(优先级, 到达序号, 姓名)`：先由优先级决定，再由到达序号公平地分出先后（也使 Python 永远不必去比较两个姓名）。

```python
import heapq

waiting = []                 # 由（优先级，到达序号，姓名）组成的堆
arrivals = 0

def arrive(name, priority):
    global arrivals
    arrivals += 1
    heapq.heappush(waiting, (priority, arrivals, name))

arrive("Ava", 3)             # 1 = 最紧急
arrive("Ben", 1)
arrive("Chloe", 2)
arrive("Dev", 1)
arrive("Eli", 3)
print(waiting[0])            # 最紧急的病人总是在下标 0 处
while waiting:
    priority, number, name = heapq.heappop(waiting)
    print(f"就诊：{name}（优先级 {priority}，到达序号 {number}）")
```

输出：

```text
(1, 2, 'Ben')
就诊：Ben（优先级 1，到达序号 2）
就诊：Dev（优先级 1，到达序号 4）
就诊：Chloe（优先级 2，到达序号 3）
就诊：Ava（优先级 3，到达序号 1）
就诊：Eli（优先级 3，到达序号 5）
```

Ava 最先到达，却是第四个就诊。在优先级 $1$ 中，Ben（第 $2$ 个到达）排在 Dev（第 $4$ 个到达）前面；在优先级 $3$ 中，Ava 排在 Eli 前面。每次压入和弹出花费 $O(\log n)$ 时间。
:::
:::

::: warning 堆不是有序列表
如果在上面五位病人到达之后输出 `waiting`，这个列表**并不是**有序的：只有 `waiting[0]` 保证是最小的。其余的元素处于“堆的顺序”，它刚好足以让我们很快找到下一个最小的元素。绝不要读取 `waiting[1]`，指望它是第二紧急的病人；也绝不要直接对堆列表使用 `append`——一定要使用 `heapq.heappush` 和 `heapq.heappop`，否则堆的顺序会被破坏，`heappop` 就会返回错误的答案。
:::

优先队列在世界各地的计算机中所起的作用，可能比你想象的还要大。操作系统从优先队列中选出下一个使用处理器的程序；网络路由器可能让语音通话的数据包先于下载的数据包发送；而最著名的寻路算法——**迪杰斯特拉算法**（[[algorithms-2/shortest-paths]]）——反复从优先队列中取出最近的、还没有访问过的地点。

::: quiz
对下面每项工作，程序应该使用哪种结构？请配对：(1) 按得比游戏处理速度还快的按键，(2) 绘图程序的撤销历史，(3) 共享计算机上的任务，其中教职工的任务先于学生的任务运行。
- [x] (1) 队列，(2) 栈，(3) 优先队列
- [ ] (1) 栈，(2) 队列，(3) 优先队列
- [ ] (1) 优先队列，(2) 栈，(3) 队列
- [ ] (1) 队列，(2) 优先队列，(3) 栈
::: solution
按键必须按输入的顺序处理：先进先出，用队列。撤销最先取消最近的动作：用栈。任务按用户的类别而不是按到达时间排序：用优先队列（像[[#ex-heapq]]那样，用到达时间分出同级任务的先后）。
:::
:::

::: history
关于排队的数学始于电话。1909年，在哥本哈根电话公司工作的丹麦工程师埃尔朗（Agner Krarup Erlang）发表了一项研究，讨论一个电话交换局预计能处理多少次通话，以及打电话的人要等待多久；电话业务量的单位至今仍叫*埃尔朗*（erlang），而今天人们用**排队论**来确定呼叫中心、收银台和计算机网络的规模。二叉堆是威廉姆斯（J. W. J. Williams）在1964年发明的，它是一种排序方法——**堆排序**——的基础：把所有元素放进一个堆，然后一次又一次地取出最小的元素。同一年，罗伯特·弗洛伊德（Robert Floyd）对它作了改进，给出了一种更快的建堆方法。
:::

## 接下来学什么

队列是**广度优先搜索**（[[algorithms-2/graph-search]]）的动力，它按距离由近到远一圈一圈地探索迷宫或网络；队列也用于树的层次遍历（[[algorithms-2/tree-traversal]]）。优先队列推动着求最短路径的迪杰斯特拉算法（[[algorithms-2/shortest-paths]]）和许多贪心算法（[[algorithms-2/greedy-algorithms]]）。在网络中，负责在互联网上传递数据包的每个路由器都保存着等待发送的数据包队列，队列溢出时，数据包就会丢失（[[how-the-internet-works]]）。下一章[[data-structures/linked-lists]]展示了建立栈和队列的另一种方法：用引用把一个个独立的结点连接起来，完全没有固定的容量。

::: summary
- **队列**是先进先出的：在队尾 `enqueue`，在队首 `dequeue`，还有 `peek`、`is_empty` 和 `size`。
- Python 列表用作队列很差：`pop(0)` 要移动每个元素，代价是 $O(n)$。
- 数组中的**线性队列**移动的是 `front` 和 `rear` 指针，而不是元素，但它空出来的格子再也不能重复使用。
- **循环队列**用 `MOD` 使指针绕回：队首为 $f$、有 $k$ 个元素、容量为 $c$ 时，下一个元素放在 $(f + k) \bmod c$ 处。要保存元素个数（或者留出一个空格子），才能区分满和空。
- `collections.deque` 在两端添加和删除都是 $O(1)$；用作队列时使用 `append` 和 `popleft`。
- **优先队列**最先取出最紧急的元素；**二叉堆**（`heapq`）的 `insert` 和 `remove_min` 都是 $O(\log n)$，而且只有它的第一个元素保证是最小的。
:::

## 习题

::: exercise 手工执行操作 {level=1}
从空队列开始，依次执行 `enqueue(5)`、`enqueue(9)`、`dequeue()`、`enqueue(2)`、`enqueue(7)`、`dequeue()`、`enqueue(4)`。各次出队返回什么？最后队列是什么（从队首写起）？
::: solution
| 操作 | 队列（队首在左边） | 返回 |
|---|---|---|
| `enqueue(5)` | 5 | |
| `enqueue(9)` | 5 9 | |
| `dequeue()` | 9 | 5 |
| `enqueue(2)` | 9 2 | |
| `enqueue(7)` | 9 2 7 | |
| `dequeue()` | 2 7 | 9 |
| `enqueue(4)` | 2 7 4 | |

各次出队返回 $5$ 和 $9$；最后队列是 $2, 7, 4$。
:::
:::

::: exercise 栈还是队列？ {level=1}
字母 `S`、`T`、`O`、`P` 一个一个地加入某种结构，然后全部取出。取出的顺序是 `P O T S`。这种结构是栈还是队列？换成另一种，会得到什么？
::: solution
它们出来的顺序与进入的顺序相反，所以它是**栈**。队列保持顺序，会得到 `S T O P`。
:::
:::

::: exercise 绕回开头 {level=1 check="1"}
一个循环队列的容量是 $8$，队首元素在下标 $5$ 处，共有 $4$ 个元素。下一个入队的元素会放在哪个下标处？（填写下标。）
::: solution
由[[#thm-rear]]，各元素在下标 $5, 6, 7, 0$ 处，下一个元素放在 $(5 + 4) \bmod 8 = 9 \bmod 8 = 1$ 处。
:::
:::

::: exercise 跟踪循环队列 {level=2}
一个容量为 $5$ 的循环队列（像[[#alg-circular-queue]]那样使用 `front` 和 `count`）开始时是空的。它依次接收 `enqueue(10)`、`enqueue(20)`、`enqueue(30)`、`enqueue(40)`，然后是三次 `dequeue()`，再然后是 `enqueue(50)`、`enqueue(60)`、`enqueue(70)`。写出最后数组的内容、`front` 和 `count`，以及剩下的元素出队的顺序。
::: solution
四次入队之后，格子 $0$–$3$ 中是 $10, 20, 30, 40$；`front` $= 0$，`count` $= 4$。三次出队返回 $10, 20, 30$，之后 `front` $= 3$，`count` $= 1$。然后 $50$ 放到 $(3 + 1) \bmod 5 = 4$，$60$ 放到 $(3 + 2) \bmod 5 = 0$，$70$ 放到 $(3 + 3) \bmod 5 = 1$。

数组是 `[60, 70, 30, 40, 50]`——格子 $2$ 中仍然是旧的 $30$，它已经不属于队列了——`front` $= 3$，`count` $= 4$。各元素离开的顺序是 $40, 50, 60, 70$。用容量 $5$ 运行[[#ex-circular]]中的 `CircularQueue` 类，输出的正是这个数组。
:::
:::

::: exercise 找出错误 {level=2}
一位程序员用 `front` 和 `rear` 存储循环队列，其中 `rear` 是**下一个空闲格子**的下标，两者都从 $0$ 开始，并写了

```python
def is_empty(self):
    return self.front == self.rear

def is_full(self):
    return self.front == self.rear
```

入队使 `rear` 前进一步（用 `% capacity`），出队使 `front` 前进一步。哪里会出错？给出一种改正的办法。
::: solution
队列为空时，两个指针相等；但是入队 `capacity` 次而没有出队之后，`rear` 已经沿着环走了整整一圈，又等于 `front` 了。所以在两种情况下，两个函数都返回 `True`：空队列报告自己已满，满队列报告自己为空——后一种情况下，程序会拒绝让确实存在的元素出队，或者新的入队会覆盖掉队首元素。

改正的办法：保存元素个数 `count`，用 `count == 0` 表示 `is_empty`，用 `count == capacity` 表示 `is_full`（像本章那样）；或者永远不让队列完全装满，把 `is_full` 定义为 `(self.rear + 1) % capacity == self.front`，牺牲一个格子，使“指针相等”只能表示空。
:::
:::

::: exercise 传土豆 {level=2 check="4"}
七个孩子 `A` 到 `G` 站成一圈，传一个土豆。拿着土豆的孩子把它传给下一个；每数到第三个拿土豆的人，他就离开圆圈（所以第一个离开的是 `C`），然后从下一个孩子开始继续传。用双端队列找出最后剩下的是谁。获胜者在第几个**位置**（`A` 算第 $1$ 个）？（填写位置。）
::: hint
传土豆就是 `circle.append(circle.popleft())`：最前面的孩子走到最后面。
:::
::: solution
```python
from collections import deque

def hot_potato(names, k):
    circle = deque(names)
    while len(circle) > 1:
        for _ in range(k - 1):
            circle.append(circle.popleft())   # 把土豆传下去
        out = circle.popleft()                # 第 k 个拿土豆的人离开
        print("出局：", out)
    return circle[0]

print("获胜者：", hot_potato(["A", "B", "C", "D", "E", "F", "G"], 3))
```

输出：

```text
出局： C
出局： F
出局： B
出局： G
出局： E
出局： A
获胜者： D
```

获胜者是 `D`，在第 $4$ 个位置。双端队列模拟了圆圈：转动它就是传土豆，最前面的孩子总是当前拿着土豆的人。每一轮做 $k$ 次 $O(1)$ 的双端队列操作，所以 $n$ 个孩子需要 $O(nk)$ 步；如果用列表和 `pop(0)`，就会是 $O(n^2 k)$。（这就是*约瑟夫问题*，它还有一个著名的数学解法。）
:::
:::

::: exercise 手工操作堆 {level=2}
预测输出，然后运行程序检查。

```python
import heapq
h = []
for x in [7, 3, 9, 1, 5]:
    heapq.heappush(h, x)
print(h[0])
print(heapq.heappop(h), heapq.heappop(h))
print(sorted(h))
```
::: solution
`h[0]` 总是最小的元素：`1`。两次弹出依次返回最小的两个元素，`1` 和 `3`。剩下的元素是 $5, 7, 9$，所以 `sorted(h)` 是 `[5, 7, 9]`。

```text
1
1 3
[5, 7, 9]
```

（在各次压入之后输出 `h` 本身，得到 `[1, 3, 9, 7, 5]`，它符合堆的顺序，但不是有序的——所以最后一行要对它排序。）
:::
:::

::: exercise 用两个栈实现队列 {level=3}
用两个栈（只使用 `append` 和 `pop` 的 Python 列表）实现一个队列：新元素压入 `inbox`；出队时从 `outbox` 弹出，如果 `outbox` 是空的，就先把 `inbox` 中的所有元素移到 `outbox`。用 `enqueue(1)`、`enqueue(2)`、`enqueue(3)`、`dequeue()`、`enqueue(4)`，再加上三次出队来测试它。解释它为什么正确，以及为什么尽管一次出队可能花费 $O(n)$ 时间，$n$ 次操作总共也只花费 $O(n)$ 时间。
::: solution
```python
class TwoStackQueue:
    def __init__(self):
        self.inbox = []        # 新元素压入这里
        self.outbox = []       # 元素从这里弹出

    def enqueue(self, item):
        self.inbox.append(item)

    def dequeue(self):
        if not self.outbox:                    # 只有空了才重新装填
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        if not self.outbox:
            raise IndexError("不能从空队列中出队")
        return self.outbox.pop()

q = TwoStackQueue()
for x in [1, 2, 3]:
    q.enqueue(x)
print(q.dequeue())
q.enqueue(4)
print(q.dequeue(), q.dequeue(), q.dequeue())
```

输出：

```text
1
2 3 4
```

**正确性。**把 `inbox` 移到 `outbox` 会使它反转（栈使顺序反转，见[[data-structures/stacks]]），所以 `inbox` 中最早的元素最后会在 `outbox` 的顶上。`outbox` 中的每个元素都比 `inbox` 中的每个元素更早到达，而且只有 `outbox` 空了才会重新装填；所以元素总是最早的先离开。在测试中，$1, 2, 3$ 移到 `outbox`，成为 `[3, 2, 1]`，然后 $1$ 离开；$4$ 在 `inbox` 中等待，直到 $2$ 和 $3$ 都离开。

**代价。**一次引起重新装填的出队，要移动 `inbox` 中的每个元素：$O(n)$。但是每个元素一生中从 `inbox` 移到 `outbox` **最多一次**，总共最多入栈两次、出栈两次。所以 $n$ 次操作合起来最多做大约 $4n$ 次入栈和出栈：总共 $O(n)$，每次操作摊还 $O(1)$——与向动态数组追加元素的论证属于同一类（[[data-structures/arrays-and-lists#thm-amortised]]）。
:::
:::

::: exercise 更忙的收银台 {level=3 check="9"}
用下面这些顾客 `(到达, 服务)` 重新运行[[#ex-checkout]]的收银台模拟：`(0, 4)`、`(1, 3)`、`(2, 5)`、`(4, 2)`、`(5, 1)`。**最长的**等待时间是多少？然后提出怎样修改程序才能模拟两个收银台，并说出哪种结构有助于找到最先空闲下来的收银台。（填写最长的等待分钟数。）
::: solution
修改 `customers` 列表并重新运行，得到

```text
顾客 1：到达  0，服务  0- 4，等待 0
顾客 2：到达  1，服务  4- 7，等待 3
顾客 3：到达  2，服务  7-12，等待 5
顾客 4：到达  4，服务 12-14，等待 8
顾客 5：到达  5，服务 14-15，等待 9
平均等待： 5.0 分钟
```

最长的等待是 $9$ 分钟，是顾客5。

有两个收银台时，要保存每个收银台空闲下来的时刻。每位顾客都去**最先**空闲下来的收银台，所以程序需要一次又一次地找出“空闲时刻”中最小的一个——这正是优先队列的工作：把收银台以 `(free_at, till_number)` 的形式保存在堆里，弹出最早的一个，在那里为顾客服务，再把这个收银台连同新的 `free_at` 时刻压回堆中。收银台很多时，每位顾客只需 $O(\log t)$，而不是在全部 $t$ 个收银台中查找所需的 $O(t)$。
:::
:::
