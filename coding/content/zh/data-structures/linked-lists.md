在寻宝游戏中，没有人会拿到一份写着所有藏匿地点的清单。你拿到的是第一条线索，每条线索告诉你到哪里去找下一条；最后一条线索写着“你找到宝藏了”。线索可以按任意顺序藏在房子里的任何地方——把整个游戏连在一起的，是每条线索都指向下一条。

现在假设组织者想在第三条和第四条线索之间再加一条。如果用的是一份打印好的藏匿地点清单，第三条之后的每一项都得下移一行。而在寻宝游戏里，她可以把新线索藏在任何喜欢的地方，在上面写明原来的第四条线索在哪里，再修改第三条线索，让它指向新线索。无论游戏有多长，都只需要两处小小的改动。

这就是**链表**的思想。数组把元素并排存放在一整块内存里，所以找到元素 $i$ 只要计算一次，但在中间插入要移动后面的所有元素（[[data-structures/arrays-and-lists]]）。链表把元素分散在内存各处，用引用把它们连接起来，所以插入只是改变两个引用的事——但要找到元素 $i$，就得从头开始沿着链走。在本章中，我们用结点构建链表，遍历它们，向其中插入，从中删除，每次改动前后都画出引用，然后再权衡链表与数组的优劣。

## 结点与引用

::: definition 结点与链表 {#def-linked-list}
**结点**是有两个字段的记录：**值**（数据），以及 **next** 字段，它存放指向另一个结点的引用；如果没有下一个结点，就存放特殊值 `None`（在伪代码中写作 `null`）。**单链表**是一串结点，其中每个结点的 `next` 指向后一个结点，最后一个结点的 `next` 是 `None`。通过指向第一个结点的引用就能到达整个链表，这个引用叫做**表头**（head）；空链表的表头是 `None`。
:::

结点正是[[data-structures/records-and-tuples]]中的那种记录，而 `next` 字段是一个引用，与让两个 Python 名字指向同一个列表的引用是同一种东西。我们把结点画成有两格的方框，把引用画成箭头：

```text
head
 │
 ▼
┌────┬───┐    ┌────┬───┐    ┌────┬───┐
│ 12 │ ●─┼──▶ │ 25 │ ●─┼──▶ │ 31 │ ╳ │
└────┴───┘    └────┴───┘    └────┴───┘
```

`╳` 代表 `None`：链表到此结束。这些方框可以在内存的任何地方，只有箭头决定顺序。在 Python 中，结点是一个小小的类：

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value       # 这个结点中的数据
        self.next = next         # 指向下一个结点的引用，或者 None

def show(head):
    parts = []
    node = head
    while node is not None:
        parts.append(str(node.value))
        node = node.next
    return " -> ".join(parts + ["None"])
```

`show` 用文字画出链表的样子；下一节会解释它是怎样工作的。**本章的每个程序都以这些行开头**，后面不再重复。下面从后往前建立图中的链表：

```python
third = Node(31)
second = Node(25, third)
head = Node(12, second)
print(head.value, head.next.value, head.next.next.value)
print(head.next.next.next)
print(show(head))
```

输出：

```text
12 25 31
None
12 -> 25 -> 31 -> None
```

`head.next.next` 的意思是“表头后面的结点的后面的结点”。每个 `.next` 沿着一个箭头走一步。

## 遍历链表

要对每个元素做点什么——输出它，把它加起来，查找某一个——我们就要**遍历**链表：从表头开始，沿着 `next` 引用一直走，直到遇到 `None`。

::: algorithm 遍历链表 {#alg-traverse}
```text
PROCEDURE Traverse(head)
    node ← head
    WHILE node ≠ null
        Visit(node.value)          // 输出它，加到总和里，比较它……
        node ← node.next
    ENDWHILE
ENDPROCEDURE
```
:::

变量 `node` 是**当前指针**：一个沿着链表行走的引用。它从不改变链表本身；给 `node` 重新赋值，只改变这个变量指向哪个结点。这就是 `show` 里面的循环，也是下面每个函数里面的循环。

::: example 长度、查找与下标 {#ex-traverse}
编写函数，分别返回链表的长度、第一个存有目标值的结点的位置（没有则返回 $-1$），以及给定下标处的值。
::: solution
```python
def length(head):
    count = 0
    node = head
    while node is not None:
        count += 1
        node = node.next
    return count

def find(head, target):
    """返回第一个存有 target 的结点的位置，没有则返回 -1。"""
    position = 0
    node = head
    while node is not None:
        if node.value == target:
            return position
        node = node.next
        position += 1
    return -1

def get(head, index):
    node = head
    for _ in range(index):          # 沿着 index 个引用走
        if node is None:
            raise IndexError("链表下标越界")
        node = node.next
    if node is None:
        raise IndexError("链表下标越界")
    return node.value

head = Node(12, Node(25, Node(31, Node(47))))
print(length(head), find(head, 31), find(head, 99), get(head, 3))
```

输出：

```text
4 2 -1 47
```

三个函数在最坏情况下都是 $O(n)$。`length` 必须访问每个结点，因为光是一串结点并不知道自己的长度（链表类可以把它存下来，我们后面就会这样做）。`find` 是顺序查找（[[algorithms-1/linear-search]]）。而 `get(head, i)` 要沿着 $i$ 个引用走：因为结点不是并排存放的，没有地址公式可用，所以到达元素 $i$ 的代价是 $O(i)$，而数组是 $O(1)$。注意对 `None` 的检查：向有四个元素的链表索取下标 $10$，必须给出清楚的错误，而不是由 `None.next` 引起的 `AttributeError`。
:::
:::

## 插入

插入一个新结点最多只需要改变两个引用。新结点放在哪里，决定了*找到*那个位置要做多少工作。

**在表头插入。**建立一个结点，让它的 `next` 是当前的表头，再让它成为新的表头：`head = Node(value, head)`。无论链表有多长，这都只花 $O(1)$ 时间。

**在给定的结点之后插入。**如果我们已经有了指向链表中某个结点的引用 `node`，新结点就放在 `node` 和 `node.next` 之间：

::: algorithm 在某个结点之后插入 {#alg-insert-after}
```text
PROCEDURE InsertAfter(node, value)
    new ← Node(value)
    new.next ← node.next        // 1. 新结点指向链表的其余部分
    node.next ← new             // 2. 旧结点指向新结点
ENDPROCEDURE
```
:::

下面是链表 $5, 12, 25, 31$，把 $28$ 一步一步地插入到 $25$ 之后。再下面的图停在第1步之后。

```text
之前：    5 ──▶ 12 ──▶ 25 ──▶ 31 ──▶ ╳

第1步：   5 ──▶ 12 ──▶ 25 ──▶ 31 ──▶ ╳
                               ▲
                         28 ───┘          new.next ← node.next

第2步：   5 ──▶ 12 ──▶ 25     31 ──▶ ╳
                        │      ▲
                        └─▶ 28─┘          node.next ← new
```

::: widget graph
nodes: head@0,1; 5@1,1; 12@2,1; 25@3,1; 31@4,1; None@5,1; 28@3.5,0
edges: head>5; 5>12; 12>25; 25>31; 31>None; 28>31
caption: 把28插入到25之后，完成第1步时的链表。新结点已经指向31，所以链表的其余部分是安全的；链表本身还没有改变，因为没有任何东西指向28。第2步把箭头25 → 31换成25 → 28。拖动这些结点：它们在屏幕上的位置（就像它们在内存中的位置）无关紧要，重要的只有箭头。
:::

::: warning 两步的顺序不能弄错
如果把两个赋值交换——先 `node.next = new`，再 `new.next = node.next`——第一行就会覆盖掉指向链表其余部分的唯一引用。然后第二行读到的是 `node.next` 的*新*值，也就是 `new` 自己，所以新结点指向了它自己：

```python
def insert_after_bug(node, value):
    new = Node(value)
    node.next = new
    new.next = node.next

head = Node(12, Node(25, Node(31)))
insert_after_bug(head, 18)
print(head.value, head.next.value, head.next.next.value, head.next.next.next.value)
```

输出：

```text
12 18 18 18
```

结点 $25$ 和 $31$ 永远丢失了（Python 的垃圾回收器会回收它们），而现在任何遍历都会绕着 $18$ 无休止地转圈——`show(head)` 永远不会结束。规则是：**先把新结点连到链表的其余部分，再把其余部分从旧结点上断开。**像上面那样为每一步画出方框和箭头，每次都能发现这个错误。
:::

**在位置 $i$ 插入。**从表头走 $i - 1$ 步，到达该位置*前面*的结点，然后在它之后插入。走过去的代价是 $O(i)$；插入本身是 $O(1)$。在位置 $0$ 插入是特殊情况，也就是在表头插入，因为它前面没有结点。

## 删除

要删除一个结点，就让它*前面*的结点指向它*后面*的结点，这样链就跳过了它。被删除的结点暂时还存在，但已经没有任何东西指向它，Python 会回收它的内存。

::: example 插入与删除 {#ex-insert-delete}
从 $12, 25, 31$ 开始：在表头插入 $5$，在 $25$ 之后插入 $28$，删除表头后面的结点，然后删除表头。
::: solution
```python
def insert_after(node, value):
    new = Node(value)
    new.next = node.next      # 1. 新结点指向链表的其余部分
    node.next = new           # 2. 旧结点指向新结点

def delete_after(node):
    doomed = node.next
    if doomed is not None:
        node.next = doomed.next   # 跳过要删除的结点

head = Node(12, Node(25, Node(31)))
head = Node(5, head)               # 在表头插入：O(1)
print(show(head))
insert_after(head.next.next, 28)   # 在存有 25 的结点之后
print(show(head))
delete_after(head)                 # 删除 12，即 5 后面的结点
print(show(head))
head = head.next                   # 删除表头：O(1)
print(show(head))
```

输出：

```text
5 -> 12 -> 25 -> 31 -> None
5 -> 12 -> 25 -> 28 -> 31 -> None
5 -> 25 -> 28 -> 31 -> None
25 -> 28 -> 31 -> None
```

这里的每一次改动都是 $O(1)$：无论链表有多长，其他结点都不用移动。删除表头只是把 `head` 引用向前移动一个结点。
:::
:::

在单链表中，结点不知道自己前面是哪个结点。所以，要*按值*删除一个结点，我们就带着一个指向**前一个**结点的指针沿链表行走，并向前多看一个结点。

::: algorithm 删除第一个存有某个值的结点 {#alg-delete}
```text
FUNCTION DeleteValue(head, target)
    IF head = null THEN
        RETURN null                       // 空链表
    ENDIF
    IF head.value = target THEN
        RETURN head.next                  // 第二个结点成为表头
    ENDIF
    prev ← head
    WHILE prev.next ≠ null
        IF prev.next.value = target THEN
            prev.next ← prev.next.next    // 跳过 prev 后面的结点
            RETURN head
        ENDIF
        prev ← prev.next
    ENDWHILE
    RETURN head                           // 没有找到：不改变
ENDFUNCTION
```
这个函数返回链表的表头，因为删除第一个结点会改变表头。
:::

::: example 按值删除 {#ex-delete-value}
实现[[#alg-delete]]，并对每一种棘手的情况进行测试：中间的结点、表头、不存在的值，以及一直删除到链表为空。
::: solution
```python
def delete_value(head, target):
    """删除第一个存有 target 的结点；返回（可能是新的）表头。"""
    if head is None:
        return None
    if head.value == target:          # 特殊情况：删除表头
        return head.next
    prev = head
    while prev.next is not None:
        if prev.next.value == target:
            prev.next = prev.next.next
            return head
        prev = prev.next
    return head                       # 没有找到 target：什么都不改变

head = Node(4, Node(8, Node(15, Node(16))))
head = delete_value(head, 15)
print(show(head))
head = delete_value(head, 4)
print(show(head))
head = delete_value(head, 99)
print(show(head))
head = delete_value(delete_value(head, 8), 16)
print(show(head))
```

输出：

```text
4 -> 8 -> 16 -> None
8 -> 16 -> None
8 -> 16 -> None
None
```

每项测试都走了函数的不同分支。链表代码有个出了名的毛病：在“中间”的情况下能工作，到了两端却失败。所以，任何链表函数的测试方案都应当包括空链表、只有一个结点的链表、第一个结点和最后一个结点（[[programming-techniques/testing-and-validation]]）。
:::
:::

::: quiz
`a`、`b` 和 `c` 分别指向链表 $a \to b \to c \to$ `None` 的三个结点，`head` 指向 `a`。下面哪一个赋值能把 `b` 从链表中删除？
- [ ] `b = c`
- [x] `a.next = c`
- [ ] `b.next = None`
- [ ] `head = b.next`
::: solution
`b` 前面的结点必须越过它指向后面：`a.next = c`（或 `a.next = b.next`）。`b = c` 只改变变量 `b` 指向什么，链表没有变化。`b.next = None` 把 `c` 从链表上切掉，剩下 $a \to b$。`head = b.next` 使 `c` 成为表头，把 `a` 也丢掉了。
:::
:::

## 用结点构成的栈和队列

因为在表头插入和删除都是 $O(1)$，链表天然就可以作**栈**：入栈就是“在表头插入”，出栈就是“删除表头”。与数组栈（[[data-structures/stacks]]）不同，它永远不会满，也不需要复制；每次入栈恰好创建一个结点。

**队列**还需要一个想法。在表头出队是 $O(1)$，但在另一端入队，就要走完整个链表去找最后一个结点。解决的办法是再保存一个指向最后一个结点的引用，即**表尾**（tail）。

::: example 链式队列 {#ex-linked-queue}
实现一个带有 `head` 和 `tail` 引用的队列，使 `enqueue` 和 `dequeue` 都是 $O(1)$。
::: solution
```python
class LinkedQueue:
    """由结点组成的队列：在表头出队，在表尾入队。"""
    def __init__(self):
        self.head = None          # 队首
        self.tail = None          # 队尾
        self.size = 0

    def enqueue(self, value):
        new = Node(value)
        if self.tail is None:     # 空队列：新结点既是队首又是队尾
            self.head = new
        else:
            self.tail.next = new
        self.tail = new
        self.size += 1

    def dequeue(self):
        if self.head is None:
            raise IndexError("不能从空队列中出队")
        value = self.head.value
        self.head = self.head.next
        if self.head is None:     # 现在队列空了
            self.tail = None
        self.size -= 1
        return value

q = LinkedQueue()
for x in ["A", "B", "C"]:
    q.enqueue(x)
print(q.dequeue(), q.dequeue(), q.size)
q.enqueue("D")
print(q.dequeue(), q.dequeue(), q.size, q.head, q.tail)
```

输出：

```text
A B 1
C D 0 None None
```

两个 `if` 语句处理的是队列由空变为非空和由非空变为空的时刻，这正是 `head` 和 `tail` 必须一起改变的时刻。如果忘了第二个，队列变空以后，`tail` 仍然指向原来的最后一个结点；下一次 `enqueue` 会把新结点连到那个已经作废的结点上，而 `head` 仍然是 `None`。把 `size` 存下来，使 `len` 这类问题也成为 $O(1)$。
:::
:::

## 数组中的链表

链表不一定需要对象。在没有对象的语言中——以及在许多考题中——链表存放在**数组**里：一个数组存放值，另一个平行数组存放**指针**，这里的指针就是下一个元素所在格子的下标，$-1$（有些教科书用 $0$）表示“没有”。变量 `start` 存放第一个元素的下标。元素在数组中的顺序无关紧要，重要的只有指针。

没有使用的格子也用同样的办法串在一起，成为**空闲链表**，变量 `free` 存放第一个空闲格子的下标。插入时，程序取用空闲链表的第一个格子；删除时，把格子归还给空闲链表。这就是计算机的内存管理器分配和收回内存的方式的缩影。

::: example 向用数组实现的链表中插入 {#ex-array-list}
下面的数组按字母顺序存放着 `Ant`（蚂蚁）、`Bee`（蜜蜂）、`Cat`（猫）、`Dog`（狗），从格子 $1$ 开始；格子 $4$ 和 $5$ 是空闲的。把 `Bat`（蝙蝠）插入到它按字母顺序应在的位置。
::: solution
```python
# 存放在两个平行数组中的链表；-1 表示“没有下一个元素”
data = ["Cat", "Ant", "Dog", "Bee", "", ""]
nxt  = [2,     3,     -1,    0,     5,  -1]
start = 1                      # 第一个元素的下标
free = 4                       # 空闲链表的第一个格子：4 -> 5

def show():
    out = []
    p = start
    while p != -1:
        out.append(data[p])
        p = nxt[p]
    print(" -> ".join(out))

show()
# 按字母顺序插入 "Bat"，在 "Ant"（格子 1）和 "Bee"（格子 3）之间
new = free                     # 取用第一个空闲格子……
free = nxt[free]               # ……并把它从空闲链表中去掉
data[new] = "Bat"
nxt[new] = nxt[1]              # Bat 指向 Ant 原来所指的（Bee）
nxt[1] = new                   # 现在 Ant 指向 Bat
show()
print(data, nxt, "start =", start, "free =", free)
```

输出：

```text
Ant -> Bee -> Cat -> Dog
Ant -> Bat -> Bee -> Cat -> Dog
['Cat', 'Ant', 'Dog', 'Bee', 'Bat', ''] [2, 4, -1, 0, 3, -1] start = 1 free = 5
```

`Bat` 落在格子 $4$ 中，在数组的末尾，在链表中却排第二。两处指针改动又是[[#alg-insert-after]]，按同样安全的顺序进行，只是用下标代替了引用。没有任何元素移动。
:::
:::

下图遍历原来那个有四个元素的链表。变量 `p` 扮演当前指针的角色，只是它存放的是下标，而不是引用。

::: widget tracer
code: data = ["Cat", "Ant", "Dog", "Bee"] | nxt = [2, 3, -1, 0] | p = 1 | while p != -1: |     print(data[p]) |     p = nxt[p] | print("end")
vars: p
caption: 遍历存放在两个数组中的链表。观察 p 依次跳到1、3、0、2，然后是 -1：它跟随的是指针，而不是格子的顺序，所以输出是按字母顺序排列的。如果把 nxt[3] 改成2，会输出什么？
:::

## 双向链表

在**双向链表**中，每个结点除了有指向后一个结点的引用，还有指向前一个结点的引用，而且链表保存着指向两端的引用。这样，只要有指向某个结点的引用，就能在 $O(1)$ 时间内删除这个结点（从它可以到达前后两个邻居），还可以倒着遍历链表。代价是每个结点多一个引用，而且每次改动要更新的引用也多一倍——在中间插入时是四个，而不是两个。双向链表用在必须从中间快速删除元素的地方：音乐播放器的播放列表、网页浏览器缓存的“最近使用”列表，以及 Python 的 `collections.deque` 内部由内存块组成的链（[[data-structures/queues]]）。

## 数组还是链表？

下面把有 $n$ 个元素的序列的各种代价并排列出。“已知位置”表示程序已经持有指向改动之处的引用。

| 操作 | 数组（Python 列表） | 单链表 |
|---|---|---|
| 读取或设置元素 $i$ | $O(1)$ | $O(i)$ |
| 在最前面插入或删除 | $O(n)$ | $O(1)$ |
| 在末尾插入或删除 | $O(1)$（摊还） | 有表尾引用时插入是 $O(1)$；删除是 $O(n)$ |
| 在中间插入或删除，已知位置 | $O(n)$（移动元素） | $O(1)$（改变引用） |
| 查找某个值 | $O(n)$ | $O(n)$ |
| 额外的内存 | 备用的容量 | 每个结点一个引用 |

::: theorem 在数组与链表之间选择 {#thm-array-vs-linked}
数组提供 $O(1)$ 的按位置访问，但在末尾以外的地方插入和删除是 $O(n)$。链表在程序已经持有其引用的任何位置，插入和删除都是 $O(1)$，但访问位置 $i$ 是 $O(i)$。对无序序列，两者的查找都不可能快于 $O(n)$。
:::

::: proof
对于数组：根据[[data-structures/arrays-and-lists#thm-address]]的地址公式，用 $O(1)$ 时间就能找到元素 $i$，而在位置 $i$ 插入或删除要移动后面的 $n - i$ 个元素。对于链表：到达结点 $i$ 的唯一办法，是从表头沿着 $i$ 个引用走；而[[#alg-insert-after]]以及删除给定结点之后的结点，只改变固定个数的引用，什么都不移动。在无序序列中查找，最坏情况下必须查看每个元素，无论用哪种结构存放。
:::

在实践中，在 Python 里，内置的列表获胜的次数比表中所显示的多得多。它的操作以快速的机器码运行，它的元素并排存放，处理器的高速缓存可以成批地读取；而链表的每个结点都是一个单独的 Python 对象，有自己的额外开销。当程序在已经持有引用的位置进行大量插入和删除时，链表才划算——而最重要的是，它是一种**基本构件**：哈希表中的链（[[data-structures/hash-tables]]）、树的结点（[[data-structures/trees]]）和图的邻接表（[[data-structures/graphs]]），都用到了本章的思想。

::: history
链表是为人工智能而发明的。1955—1956年，艾伦·纽厄尔（Allen Newell）、克里夫·肖（Cliff Shaw）和赫伯特·西蒙（Herbert Simon）在兰德公司和卡内基理工学院编写了“逻辑理论家”，这个程序证明了《数学原理》（*Principia Mathematica*）中的定理。它的数据是逻辑公式，会随着证明的进行以无法预料的方式变长或缩短，固定的数组装不下，所以他们创造了信息处理语言（IPL），其中的数据存为由单元组成的列表，每个单元存放下一个单元的地址。1958年，约翰·麦卡锡（John McCarthy）围绕同样的思想设计了 LISP（“LISt Processor”，即“列表处理器”）：在 LISP 中，程序和它的数据都是链表，由有两个字段的单元构成，这两个部分至今仍叫 *car* 和 *cdr*。
:::

## 接下来学什么

下一章[[data-structures/hash-tables]]用短的链表（“链”）来存放落在同一个地方的键。然后，[[data-structures/trees]]让一个结点有*好几个*指向下一个结点的引用，于是链就分了叉；如果一棵树的每个结点都只有一个子结点，它就恰好是一个链表。在算法中，下面习题里的双指针思想（一个慢指针和一个快指针；指向前一个结点的指针）会在竞赛题中再次出现（[[olympiad-problem-solving]]），而大学课程用链式结构来构建几乎所有其他东西（[计算机科学图谱](/a/cs/)）。

::: summary
- **链表**是由**结点**连成的链，每个结点存放一个值和一个 **next** 引用；通过**表头**到达整个链表，最后一个结点的 next 是 `None`。
- **遍历**时，用一个当前指针从表头开始沿着引用走；到达元素 $i$ 的代价是 $O(i)$，因为没有地址公式。
- 在表头，或在你已经持有的结点之后插入或删除，只改变一两个引用：$O(1)$。**先把新结点连到链表的其余部分，再让旧结点改变指向。**
- 按值删除时，带着指向**前一个**结点的指针行走；一定要测试空链表、表头、最后一个结点和不存在的值。
- 链表可以实现没有容量限制的栈（在表头操作）；加上**表尾**引用，可以实现入队和出队都是 $O(1)$ 的队列。
- 链表可以存放在数组中，用下标作**指针**，并带有一个**空闲链表**。双向链表增加了指向**前一个**结点的引用。
- 按位置访问时数组占优；在中间改动时链表占优，而且链表是哈希表、树和图的基本构件。
:::

## 习题

这些习题中的程序使用本章开头的 `Node` 类和 `show` 函数。

::: exercise 在表头建立链表 {level=1}
从 `head = None` 开始，程序依次运行 `head = Node(3, head)`、`head = Node(1, head)`、`head = Node(4, head)`。`show(head)` 返回什么？这个程序把链表当作哪种结构来使用？
::: solution
每个新结点都放在旧表头的前面，所以最后加入的排在最前面：`4 -> 1 -> 3 -> None`。在同一端添加和（如果从表头删除）删除，就是**栈**：后进先出。
:::
:::

::: exercise 跟着指针走 {level=1}
一个链表存放在数组中，`start = 1`：

| 下标 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| `data` | Kim | Ali | Sam | Jo | Max |
| `nxt` | 4 | 3 | -1 | 0 | 2 |

按链表的顺序列出这些名字。
::: solution
从格子 $1$ 开始：Ali；`nxt[1]` $= 3$：Jo；`nxt[3]` $= 0$：Kim；`nxt[0]` $= 4$：Max；`nxt[4]` $= 2$：Sam；`nxt[2]` $= -1$：结束。顺序是 Ali、Jo、Kim、Max、Sam——正是字母顺序，尽管数组里不是这样排的。
:::
:::

::: exercise 要走多少步？ {level=1 check="49"}
一个单链表有 $100$ 个元素。从表头开始，要沿着多少个 `next` 引用走，才能到达下标为 $49$ 的元素（第50个元素）？（填写数字。）
::: solution
表头的下标是 $0$，每个引用前进一个位置，所以到达下标 $49$ 需要 $49$ 步。在数组中，只要计算一次地址就能找到同一个元素。
:::
:::

::: exercise 计数与求和 {level=2}
编写 `count(head, target)`，用循环返回有多少个结点存有 `target`；再编写 `total(head)`，用递归返回所有值的总和（链表的总和等于表头的值加上其余部分的总和；空链表的总和是 $0$）。用链表 $3 \to 7 \to 3 \to 1 \to 3$ 测试两个函数。
::: solution
```python
def count(head, target):
    n = 0
    node = head
    while node is not None:
        if node.value == target:
            n += 1
        node = node.next
    return n

def total(head):
    if head is None:
        return 0
    return head.value + total(head.next)

h = Node(3, Node(7, Node(3, Node(1, Node(3)))))
print(count(h, 3), total(h))
```

输出：

```text
3 17
```

递归版本与定义的形式一致：链表要么是空的，要么是一个结点后面跟着一个（更短的）链表。这种模式——递归出口是 `None`，递归情况是“这个结点加上其余部分”——正是[[data-structures/trees]]中处理树的模式。对于很长的链表，用循环更安全，因为每次递归调用都要在调用栈上占用一个栈帧（[[data-structures/stacks]]）。
:::
:::

::: exercise 找出错误 {level=2}
这个函数本应在链表的**末尾**插入一个值，但对结果调用 `show`，却发现只有原来的最后一个结点和新结点保留了下来。解释原因并改正它。

```python
def append(head, value):
    new = Node(value)
    while head is not None and head.next is not None:
        head = head.next
    if head is None:
        return new
    head.next = new
    return head
```
::: solution
循环把变量 `head` 本身沿着链表移动，所以函数返回 `head` 时，返回的是**原来的最后一个结点**，而不是第一个结点：于是调用者的 `head = append(head, 9)` 就丢掉了指向链表开头的引用。对链表 $1 \to 2$，结果是 `2 -> 9 -> None`，结点 $1$ 丢失了。应当使用单独的当前指针，并返回原来的表头：

```python
def append(head, value):
    new = Node(value)
    if head is None:
        return new
    node = head
    while node.next is not None:
        node = node.next
    node.next = new
    return head
```

现在 `show(append(Node(1, Node(2)), 9))` 得到 `1 -> 2 -> 9 -> None`。这个函数是 $O(n)$，因为它要走到末尾；像[[#ex-linked-queue]]那样保存表尾引用，追加就成为 $O(1)$。
:::
:::

::: exercise 让链表保持有序 {level=2}
编写 `insert_sorted(head, value)`，把 `value` 插入到一个已经按递增顺序排列的链表中，使它仍然有序，并返回表头。把 $31, 12, 47, 25, 5, 50$ 依次插入空链表来建立一个链表。
::: solution
```python
def insert_sorted(head, value):
    new = Node(value)
    if head is None or value < head.value:    # 新的最小值：新的表头
        new.next = head
        return new
    prev = head
    while prev.next is not None and prev.next.value < value:
        prev = prev.next
    new.next = prev.next
    prev.next = new
    return head

head = None
for v in [31, 12, 47, 25, 5, 50]:
    head = insert_sorted(head, v)
print(show(head))
```

输出：

```text
5 -> 12 -> 25 -> 31 -> 47 -> 50 -> None
```

这些值测试了三种情况：新的表头（$12$，然后是 $5$）、中间（$25$）和末尾（$47$、$50$）。找到位置是 $O(n)$，因为必须走过去，所以用这种办法建立有 $n$ 个元素的有序链表要花 $O(n^2)$ 时间——这是插入排序（[[algorithms-1/insertion-sort]]）的链表版本。要让数据保持有序，*又*能快速更新，就需要另一种形状：[[data-structures/binary-search-trees]]。
:::
:::

::: exercise 反转链表 {level=3}
编写 `reverse(head)`，把链表**就地**反转——通过把引用掉转方向，而不是创建新结点——并返回新的表头。它必须花 $O(n)$ 时间，而且只使用固定个数的额外变量。解释它为什么正确。
::: hint
用两个指针沿着链表走：`prev`（已经反转的部分）和 `node`（下一个要掉转方向的结点）。在改变 `node.next` 之前，先把它保存下来。
:::
::: solution
```python
def reverse(head):
    prev = None
    node = head
    while node is not None:
        following = node.next     # 记住链表的其余部分
        node.next = prev          # 把这个结点的箭头掉转方向
        prev = node               # 两个指针都前进一步
        node = following
    return prev                   # 原来的表尾是新的表头

head = Node(1, Node(2, Node(3, Node(4))))
print(show(reverse(head)))
print(show(reverse(None)))
```

输出：

```text
4 -> 3 -> 2 -> 1 -> None
None
```

**不变式：**每一轮开始时，`prev` 是已反转部分的表头（到目前为止访问过的结点，顺序相反），`node` 是尚未访问部分的表头，保持原来的顺序。每一轮把第一个未访问的结点移到已反转部分的最前面，不变式仍然成立。当 `node` 为 `None` 时，所有结点都已反转，`prev` 就是表头。先保存 `following` 是必不可少的：`node.next` 一旦被覆盖，指向链表其余部分的唯一引用就没有了——这与前面关于插入的警告是同一个教训。每个结点处理一次：$O(n)$ 时间，$O(1)$ 额外内存。
:::
:::

::: exercise 原地转圈 {level=3}
程序中的一个错误使链表的最后一个结点指回了前面的某个结点，所以遍历永远不会结束。编写 `has_cycle(head)`，返回链表中是否有环，要求花 $O(n)$ 时间，并且只用两个额外的引用：一个每次走一步的**慢**指针和一个每次走两步的**快**指针。解释如果有环，两个指针为什么一定会相遇。
::: solution
```python
def has_cycle(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next              # 走一步
        fast = fast.next.next         # 走两步
        if slow is fast:              # 是同一个结点对象
            return True
    return False

a = Node(1, Node(2, Node(3, Node(4, Node(5)))))
print(has_cycle(a))
a.next.next.next.next.next = a.next.next     # 现在 5 指回 3
print(has_cycle(a))
```

输出：

```text
False
True
```

如果没有环，快指针大约在 $n/2$ 步之后到达 `None`，函数返回 `False`。如果有环，两个指针最终都会进入环，然后永远绕着它走。一旦两者都在环内，每一步快指针恰好比慢指针多走一个结点，所以沿着环从快指针向前到慢指针的距离每步减少一；它不可能跳过 $0$，所以它们会在绕环一圈之内相遇。总共是 $O(n)$ 步。我们用 `is`（同一个结点）而不是 `==`（值相等）来比较，因为不同的结点可能存有相等的值。这就是**弗洛伊德判圈算法**（Floyd’s cycle-finding algorithm），也叫“龟兔赛跑”算法。
:::
:::
