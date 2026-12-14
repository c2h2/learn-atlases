一台扫地机器人停在画在方格纸上的房屋平面图的一角。有些方格是墙；机器人每次向上、下、左、右移动一格。它至少要移动多少次才能到达充电座？一个马站在国际象棋棋盘的一角：至少跳多少次才能到达对角？你有一个3升的水壶、一个5升的水壶和一个水龙头：至少倒多少次，才能使其中一个壶里恰好有4升水？

这三个谜题看上去毫不相干，其实是同一个问题。每个谜题都有**状态**（平面图上的一个方格、棋盘上的一个格子、两个壶中的水量）和从一个状态到另一个状态的**移动**，问的都是从起始状态到目标最少要移动多少次。为每个状态画一个点，为每种移动画一个箭头，就得到一个**图**；问题变成“求一条最短路径”，而广度优先搜索能回答它。

看出题目中隐藏的图，是本章要教的主要本领。你已经从[[algorithms-2/graph-search]]和[[algorithms-2/shortest-paths]]学过这些算法；这里我们把它们当作竞赛工具来使用。我们将由输入建图，用**广度优先搜索**搜索网格和状态空间，用不带递归的**深度优先搜索**探索区域，用**迪杰斯特拉算法**和Python的`heapq`求代价最小的路线，并用**并查集**记录不断合并的组。

## 把问题建模为图 {#sec-model}

::: definition 图模型 {#def-graph-model}
问题的一个**图模型**要选定：

1. **顶点**：问题可能处于的状态（地点、位置、局面）；
2. **边**：状态之间允许的移动——如果移动不能逆转，就是**有向的**，如果可以，就是**无向的**——当各种移动代价不同时，每条边还有**权值**（费用、长度、时间）；
3. 用图的语言表述的**问题**：最短路径、路径是否存在、连通分量、生成树，等等。
:::

竞赛输入通常这样给出一个图：先是$n$（顶点数，编号为$1$到$n$）和$m$（边数），然后是$m$行，每行给出一条边的两个端点（如果有权值，再加上权值）。标准的表示方法是**邻接表**：为每个顶点保存它的邻居的列表。它使用$O(n + m)$内存，并使搜索访问每个顶点的邻居所花的时间与邻居的个数成正比（[[data-structures/graphs]]）。

::: example 读入一个图 {#ex-read-graph}
读入一个无向图，对每个顶点输出它的度数（邻居的个数）以及按递增顺序排列的邻居。使用$6$个顶点和边$1{-}2$、$1{-}3$、$2{-}4$、$3{-}4$、$4{-}5$、$2{-}3$。
::: solution
```python
import sys

def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    adj = [[] for _ in range(n + 1)]       # adj[v] = v 的邻居（顶点 1..n）
    for i in range(m):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        adj[u].append(v)
        adj[v].append(u)                   # 无向图：两个方向都要保存
    for v in range(1, n + 1):
        print(v, len(adj[v]), sorted(adj[v]))

main()
```

```console
$ printf '6 6\n1 2\n1 3\n2 4\n3 4\n4 5\n2 3\n' | python3 adj.py
1 2 [2, 3]
2 3 [1, 3, 4]
3 3 [1, 2, 4]
4 3 [2, 3, 5]
5 1 [4]
6 0 []
```

列表有$n + 1$项，使顶点$v$位于下标$v$处（下标$0$不使用）。顶点$6$没有任何边——输入中可能有这样的孤立顶点，如果程序假定每个顶点都出现在某条边中，就会漏掉它。`[[] for _ in range(n + 1)]`创建$n + 1$个互相独立的列表；`[[]] * (n + 1)`则只创建一个由所有顶点共用的列表，这个错误会不声不响地让每个顶点都拥有所有的边。
:::
:::

很多时候根本没有边的列表，图是**隐式的**：例如一个网格，其中每个空方格是一个顶点，与相邻的空方格相连；又如一个谜题，它的状态由规则生成。我们不预先建立这样的图；搜索在需要时才生成每个状态的邻居。

## 用广度优先搜索求最少步数 {#sec-bfs}

::: algorithm 广度优先搜索 {#alg-bfs}
**输入：** 一个图和起始顶点$s$。**输出：** $\mathit{dist}[v]$，即从$s$到$v$的路径上最少的边数（或“未到达”）。

```text
对每个 v，dist[v] = 未到达；dist[s] = 0
queue = [s]
当 queue 不为空时重复
    u = 从 queue 中取出第一个顶点
    对 u 的每个邻居 v
        如果 dist[v] = 未到达 那么
            dist[v] = dist[u] + 1
            把 v 加到 queue 的末尾
```
:::

::: theorem BFS能找到最短路径 {#thm-bfs}
在所有边长度都相同的图中，对从$s$可以到达的每个顶点，[[#alg-bfs]]都把$\mathit{dist}[v]$设为从$s$到$v$的所有路径中最少的边数。它的运行时间是$O(n + m)$。
:::

::: proof
队列中的顶点始终按$\mathit{dist}$不减的顺序排列，并且首尾两项至多相差$1$：对队列$[s]$这是成立的，而取出一个距离为$d$的顶点、在末尾加入距离为$d + 1$的邻居，仍使它成立。所以顶点按$\mathit{dist}$不减的顺序取出：先是距离为$0$的所有顶点，然后是距离为$1$的所有顶点，依此类推。

现在假设某个顶点$v$得到的值大于它的真实距离$\delta(v)$；取这样的$v$中$\delta(v)$最小的一个。设$u$是某条最短路径上$v$的前一个顶点，于是$\delta(u) = \delta(v) - 1$，并且由$v$的取法，$\mathit{dist}[u] = \delta(u)$。当$u$从队列中取出时，$v$要么尚未到达——那么它就会得到$\mathit{dist}[u] + 1 = \delta(v)$，矛盾——要么已经由一个在$u$*之前*取出的顶点到达，后者的$\mathit{dist}$不超过$\delta(u)$，所以$\mathit{dist}[v] \le \delta(v)$，同样矛盾。（任何值都不会*小于*真实距离，因为每个值都是一条实际路径的长度。）每个顶点至多进入队列一次，每个邻接表扫描一次，所以时间是$O(n + m)$。
:::

::: widget graph
nodes: 1@0,1; 2@1,2; 3@1,0; 4@2,1; 5@3,1; 6@3,2
edges: 1-2; 1-3; 2-4; 3-4; 4-5; 2-3
algorithm: bfs
start: 1
caption: 在[[#ex-read-graph]]的图上，从顶点$1$开始的广度优先搜索。单步执行：队列中保存着一个“前沿”，它一层一层地向外推进——先是$1$，然后是$2$和$3$（距离$1$），然后是$4$（距离$2$），然后是$5$（距离$3$）。顶点$6$始终没有到达；在程序中，它的距离保持为“未到达”，而它的答案必须按题目对这种情况的规定给出（常常是$-1$）。
:::

在网格中，一个方格的邻居是这样生成的：加上四个方向向量，并检查新的方格是否在网格之内且不是墙。

::: example 走出迷宫 {#ex-maze}
机器人从`S`出发，要到达`E`；`#`方格是墙。求最少的移动次数；如果无法到达`E`，则输出$-1$。

```text
S.#.....
.##.###.
....#...
#.#.#.#.
..#...#E
```
::: solution
```python
from collections import deque

def fewest_moves(maze):
    R, C = len(maze), len(maze[0])
    for r in range(R):
        for c in range(C):
            if maze[r][c] == "S":
                start = (r, c)
    dist = [[-1] * C for _ in range(R)]    # -1 = 尚未到达
    dist[start[0]][start[1]] = 0
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        if maze[r][c] == "E":
            return dist[r][c]
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and maze[nr][nc] != "#" and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1   # 加入时标记，而不是取出时
                queue.append((nr, nc))
    return -1                              # 无法到达 E

maze = ["S.#.....",
        ".##.###.",
        "....#...",
        "#.#.#.#.",
        "..#...#E"]
print(fewest_moves(maze))
print(fewest_moves(["S#E"]))
```

输出：

```text
15
-1
```

有两条$15$步的路线：沿左侧向下到第$2$行，横向走到第$3$列，然后要么沿底部走，再从第$5$列上来，要么沿第$3$列向上，再沿最上面一行走；两者最后都从第$7$列向下到达。`collections.deque`从前端取出元素只需$O(1)$；`list.pop(0)`每次需要$O(n)$，可能使搜索变成平方级。方格在*加入*队列的那一刻就被标记，所以绝不会加入两次。网格有$R \times C$个顶点，至多$4RC$条边，所以搜索是$O(RC)$的。
:::
:::

::: warning Python的负下标与网格的边缘
在网格搜索中，使用`nr`和`nc`作下标之前，要检查`0 <= nr < R and 0 <= nc < C`。如果只检查`nr < R`，那么最上面一行再往上的方格有`nr = -1`，而在Python中`maze[-1]`是*最下面*一行：机器人从地图顶端走出去，又从底端出现，而没有任何错误信息。[[#ex-wrap-bug]]给出了一个迷宫，在那里这个错误把“不可能”变成了$2$步的路线。另一种常见的做法是在网格四周加一圈墙，使任何移动都不会离开网格。
:::

同样的搜索适用于任何状态空间。变化的只是怎样生成一个状态的邻居。

::: example 两个水壶 {#ex-jugs}
有一个3升的水壶、一个5升的水壶和一个水龙头，你可以把一个壶装满，把一个壶的水倒在地上，或者把一个壶的水倒进另一个壶，直到前者倒空或后者装满。求最少需要几步能使其中一个壶里恰好有4升水，并输出沿途的状态。
::: solution
状态是两个壶中水的升数$(x, y)$：共有$4 \times 6 = 24$个可能的状态。从$(0, 0)$开始的BFS为每个新状态记录它来自哪个状态，这样最后就能倒着重建路线。

```python
from collections import deque

def jug_moves(a, b, goal):
    """使任一壶中恰好有 goal 升水的最少步骤（容量为 a、b）。"""
    def moves(x, y):                 # 一步能到达的所有状态
        pour_xy = min(x, b - y)      # 把 x 倒入 y 时能倒进多少
        pour_yx = min(y, a - x)
        return [(a, y), (x, b),      # 用水龙头装满一个壶
                (0, y), (x, 0),      # 倒空一个壶
                (x - pour_xy, y + pour_xy), (x + pour_yx, y - pour_yx)]

    prev = {(0, 0): None}            # 状态 -> 它是从哪个状态到达的
    queue = deque([(0, 0)])
    while queue:
        state = queue.popleft()
        if goal in state:
            path = []
            while state is not None:
                path.append(state)
                state = prev[state]
            return path[::-1]
        for nxt in moves(*state):
            if nxt not in prev:
                prev[nxt] = state
                queue.append(nxt)
    return None

path = jug_moves(3, 5, 4)
print(len(path) - 1, path)
print(jug_moves(4, 6, 3))
```

输出：

```text
6 [(0, 0), (0, 5), (3, 2), (0, 2), (2, 0), (2, 5), (3, 4)]
None
```

六步：装满5升壶；倒入3升壶（剩下$2$升）；倒空小壶；把这$2$升倒入小壶；装满大壶；用大壶把小壶加满，这要用$1$升，于是剩下$4$升。对于$4$升和$6$升的水壶，第二次调用输出`None`：能够得到的水量都是偶数，所以$3$升是不可能的——搜索用尽了所有状态，从而证明了这一点。（能够量出的水量恰好是$\gcd(a, b)$的倍数，这一想法来自[[olympiad-problem-solving/number-theory-for-contests]]。）
:::
:::

## 深度优先搜索与连通分量 {#sec-dfs}

如果问题不是“有多远？”，而是“能到达哪里？”——哪些方格属于同一个岛，有多少个互相分离的组，两个地点是否连通——那么任何搜索都可以，而通常的选择是**深度优先搜索**（DFS）。它最自然的写法是递归，但Python的递归限度使递归在大规模输入上很危险：$1000 \times 1000$的网格可能产生深达一百万层的DFS调用。所以，用Python写竞赛代码时，DFS要用显式的栈来写。

::: definition 连通分量 {#def-component}
在无向图中，**连通分量**是一个极大的顶点集合，其中任意两个顶点都有路径相连。每个顶点恰好属于一个连通分量，从任一顶点开始的搜索恰好访问它所在的连通分量。
:::

要统计连通分量的个数，就遍历所有顶点，从每个尚未访问的顶点开始一次新的搜索；每次这样的开始都发现一个新的连通分量。

::: example 数岛屿 {#ex-islands}
在下面的地图上，`#`是陆地，`.`是海洋；有公共边的陆地方格属于同一个岛。求岛的个数以及各岛的大小。

```text
##...#..
#..###..
...#...#
##.....#
##..#...
```
::: solution
```python
def count_islands(grid):
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    sizes = []
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "#" and not seen[r][c]:
                seen[r][c] = True          # 发现新的岛：用栈来探索它
                stack, size = [(r, c)], 0
                while stack:
                    y, x = stack.pop()
                    size += 1
                    for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                        if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == "#" and not seen[ny][nx]:
                            seen[ny][nx] = True
                            stack.append((ny, nx))
                sizes.append(size)
    return len(sizes), sizes

sea = ["##...#..",
       "#..###..",
       "...#...#",
       "##.....#",
       "##..#..."]
print(count_islands(sea))
```

输出：

```text
(5, [3, 5, 2, 4, 1])
```

按扫描发现它们的顺序，这些岛是：左上角的三个方格；最上面两行中部那个形状的五个方格（它向下伸到第$2$行）；右边缘第$2$–$3$行的两个方格；左下角$2 \times 2$的一块；以及最下面一行的单个方格。如果使用双端队列，并把`stack.pop()`换成`queue.popleft()`，就变成了BFS，而结果完全相同——对计数来说，访问的顺序无关紧要。每个方格至多入栈一次，所以程序是$O(RC)$的。
:::
:::

::: quiz
一个网格有$1000 \times 1000$个方格，全是陆地。在Python中，哪些探索方式是安全的？
- [ ] 使用默认递归限度的递归DFS
- [ ] 先执行`sys.setrecursionlimit(10**7)`的递归DFS
- [x] 用列表作为显式栈的DFS
- [x] 使用`collections.deque`的BFS
::: solution
在全是陆地的网格上，递归DFS可能深达一百万层调用：默认限度会以`RecursionError`使它停止，而提高限度会让它撑爆解释器自己的栈，使程序崩溃。显式的栈或队列位于普通内存中，一百万项不成问题。
:::
:::

## 用堆实现的迪杰斯特拉算法 {#sec-dijkstra}

当各种移动的代价不同时——长度不同的道路、用时不同的操作——BFS不再能给出代价最小的路线。如果所有代价都**非负**，迪杰斯特拉算法就可以。在竞赛中，它用**二叉堆**（[[data-structures/queues]]）来写，即Python的`heapq`，它总能在$O(\log n)$时间内取出最小的一项。

::: algorithm 用堆实现的迪杰斯特拉算法 {#alg-dijkstra}
**输入：** 一个边权非负的图和源点$s$。**输出：** $\mathit{dist}[v]$，即从$s$到$v$的代价最小的路径的长度。

```text
对每个 v，dist[v] = ∞；dist[s] = 0
heap = [(0, s)]
当 heap 不为空时重复
    (d, u) = 从 heap 中取出最小的一对
    如果 d > dist[u] 那么 继续下一次循环       // 已过时：跳过
    对每条权值为 w 的边 u → v
        如果 d + w < dist[v] 那么
            dist[v] = d + w
            把 (dist[v], v) 加入 heap
```
:::

Python的`heapq`不能减小堆中已有项的关键字，所以我们不去修改它，而是每当某个距离得到改进时压入一个**新**的项，并在旧的项出堆时忽略它们（即“继续下一次循环”那一行，Python中写作`continue`）。这时堆中最多可能有$m$项，所以运行时间是$O(m \log m)$，即$O((n + m) \log n)$。

::: theorem 迪杰斯特拉算法是正确的 {#thm-dijkstra}
如果每条边的权值都非负，那么每当[[#alg-dijkstra]]从堆中取出一个未过时的对$(d, u)$时，$d$就是从$s$到$u$的代价最小的路径的长度。
:::

::: proof
假设不然，设$(d, u)$是取出的第一个使$d$大于真实距离$\delta(u)$的未过时的对。取一条从$s$到$u$的代价最小的路径，设$y$是路径上第一个尚未以未过时的对取出的顶点，$x$是紧接在$y$之前的顶点（它已经取出，所以由$u$的取法，$\mathit{dist}[x] = \delta(x)$）。处理$x$时，边$x \to y$使$\mathit{dist}[y] \le \delta(x) + w(x, y) = \delta(y)$，并压入了这个值。因为权值非负，$\delta(y) \le \delta(u) < d$。所以取出$(d, u)$时，堆中有一个$y$的项小于$d$——但堆总是取出最小的项。（如果$y = u$，这同一项就是$u$的未过时的项，值为$\delta(u) < d$，它应当先被取出。）这个矛盾证明了结论。
:::

::: example 代价最小的路线 {#ex-dijkstra}
五个村庄A–E（编号为$0$–$4$）由道路连接，行驶时间（分钟）为：A–B $7$，A–C $3$，C–B $2$，B–D $4$，C–D $9$，D–E $1$，C–E $12$。求从A到每个村庄的最短时间。
::: solution
```python
import heapq

def dijkstra(adj, source):
    """adj[u] = 由 (v, w) 组成的列表，w >= 0。返回距离的列表。"""
    INF = float("inf")
    dist = [INF] * len(adj)
    dist[source] = 0
    heap = [(0, source)]                 # (目前找到的距离, 顶点)
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                     # 过时的项：u 后来得到了改进
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist

roads = [(0, 1, 7), (0, 2, 3), (2, 1, 2), (1, 3, 4), (2, 3, 9), (3, 4, 1), (2, 4, 12)]
adj = [[] for _ in range(5)]
for u, v, w in roads:
    adj[u].append((v, w))
    adj[v].append((u, w))
print(dijkstra(adj, 0))
```

输出：

```text
[0, 5, 3, 9, 10]
```

到B需要$5$分钟，是经过C（$3 + 2$），而不是直接去（$7$）：早先压入的项$(7, \text{B})$过时了，出堆时被跳过。到D的代价是$5 + 4 = 9$（经过C和B），优于经C–D直接到达（$12$）；到E的代价是$9 + 1 = 10$，优于走C–E（$15$）。堆中的项是元组，所以先按距离比较，正合需要。
:::
:::

::: widget graph
nodes: A@0,1; B@2,2; C@1,0; D@3,1; E@4,0
edges: A-B:7; A-C:3; C-B:2; B-D:4; C-D:9; D-E:1; C-E:12
algorithm: dijkstra
start: A
caption: 在[[#ex-dijkstra]]的村庄上运行迪杰斯特拉算法。单步执行，观察当C确定时，B的暂定距离从$7$降到$5$；当B确定时，D的暂定距离从$12$降到$9$。各顶点按A、C、B、D、E的顺序确定——距离递增——而一旦确定，距离就不再改变。想象有一条负权的道路，比如B–D为$-6$：[[#thm-dijkstra]]的证明就不成立了，算法也可能出错。
:::

许多竞赛题在迪杰斯特拉算法中藏着更丰富的状态：“你可以在一条道路上使用一张优惠券”“你带着$k$把钥匙”“一天中的时刻有影响”。技巧与用BFS解谜题时相同——把状态设为元组，例如（村庄, 已用的券数）——[[#ex-coupon]]完整地讲解了一个例子。

## 并查集 {#sec-dsu}

有些问题随着时间的推移不断增加连接，并且一再询问：“这两个在同一组吗？”每加入一条新边就运行一次搜索会很慢。**并查集**结构（union–find，又称disjoint-set union，DSU）几乎能在常数时间内回答每个问题。

::: definition 并查集 {#def-dsu}
**并查集**结构保存把元素$0, \dots, n - 1$划分成若干不相交集合的一种方式。每个集合是一棵由父指针构成的树，它的**根**代表这个集合。它支持

- `find(x)`：沿着父指针，返回$x$所在集合的根；
- `union(a, b)`：使一个根成为另一个根的父结点，从而合并$a$和$b$所在的集合。

两个元素在同一集合中，当且仅当它们的根相同。
:::

有两项改进能使树保持扁平。**按大小合并**把较小的树挂在较大的树的根之下，所以高度为$h$的树至少有$2^h$个元素，每棵树的高度都是$O(\log n)$。**路径压缩**使`find`路径上的每个顶点都直接指向根，所以下一次`find`就很快。两者并用时，一连串$m$次操作需要$O(m\,\alpha(n))$时间，其中$\alpha$是反阿克曼函数——它增长得极慢，对任何能放进计算机的$n$都有$\alpha(n) \le 4$。实际上，可以认为每次操作都是常数时间。

```python
class DSU:
    def __init__(self, n):
        self.parent = list(range(n))     # 开始时每个元素自己就是根
        self.size = [1] * n

    def find(self, x):
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:    # 路径压缩：直接指向根
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                 # 已经在同一集合中
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra             # 按大小合并：小树挂在大树的根下
        self.size[ra] += self.size[rb]
        return True

d = DSU(8)
for a, b in [(0, 1), (2, 3), (1, 3), (4, 5), (6, 6), (5, 4)]:
    print(a, b, d.union(a, b))
print(d.find(0) == d.find(2), d.find(0) == d.find(4))
print(len({d.find(x) for x in range(8)}), "组")
```

输出：

```text
0 1 True
2 3 True
1 3 True
4 5 True
6 6 False
5 4 False
True False
4 组
```

出于Python中惯常的原因，`find`用循环而不用递归来写。`self.parent[x], x = root, self.parent[x]`这一行先计算右边，所以它使`x`指向根，然后移动到`x`*原来*的父结点。`union`返回是否真的发生了合并，这往往正是题目需要的：$(1, 3)$把$\{0, 1\}$与$\{2, 3\}$合并；$(5, 4)$没有合并任何新的东西，因为$4$和$5$已经在一起了。最后的四组是$\{0, 1, 2, 3\}$、$\{4, 5\}$、$\{6\}$和$\{7\}$。

::: example 克鲁斯卡尔最小生成树 {#ex-kruskal}
政府想重新铺设[[#ex-dijkstra]]中的一些道路，使每个村庄都能沿重铺的道路到达其他所有村庄，并使总费用（与行驶时间成正比）最小。应当选择哪些道路？
::: solution
这是最小生成树问题（[[algorithms-2/greedy-algorithms]]）。克鲁斯卡尔（Kruskal）算法按费用递增的顺序考察道路，凡是连接两个不同组的就保留；“是不同的组吗？”由并查集回答，合并也由它完成。

```python
def kruskal(n, edges):
    d = DSU(n)
    total, chosen = 0, []
    for w, u, v in sorted(edges):        # 先取费用最小的边
        if d.union(u, v):                # 连接两个不同的连通分量
            total += w
            chosen.append((u, v, w))
    return total, chosen

roads = [(7, 0, 1), (3, 0, 2), (2, 2, 1), (4, 1, 3), (9, 2, 3), (1, 3, 4), (12, 2, 4)]
print(kruskal(5, roads))
```

输出：

```text
(10, [(3, 4, 1), (2, 1, 2), (0, 2, 3), (1, 3, 4)])
```

选中的道路是D–E（$1$）、C–B（$2$）、A–C（$3$）和B–D（$4$），总费用为$10$；然后A–B（$7$）、C–D（$9$）和C–E（$12$）被舍去，因为它们的两端已经连通。把边存成`(w, u, v)`，`sorted`就会按权值排序。对于$m$条边，算法是$O(m \log m)$的，主要花在排序上。
:::
:::

::: widget graph
nodes: A@0,1; B@2,2; C@1,0; D@3,1; E@4,0
edges: A-B:7; A-C:3; C-B:2; B-D:4; C-D:9; D-E:1; C-E:12
algorithm: kruskal
caption: 在同样的村庄上运行克鲁斯卡尔算法。单步执行：各边按从便宜到昂贵的顺序考察，一条边被舍去，恰好是在它的两端已经属于同一组的时候——这正是并查集所回答的问题。取了四条边（比村庄数少一）之后，五个村庄全部连通，总权值为$1 + 2 + 3 + 4 = 10$。
:::

::: history 迪杰斯特拉与并查集
据迪杰斯特拉（Edsger Dijkstra）自己说，他的最短路径算法是1956年坐在阿姆斯特丹一家咖啡馆里，用大约二十分钟设计出来的，当时是为了给一台新计算机准备演示题目；他于1959年在一篇三页的论文中发表了它，文中还给出了一个最小生成树算法。竞赛中使用的基于堆的版本出现得较晚，是在人们研究了优先队列之后。并查集结构由伯纳德·加勒（Bernard Galler）和迈克尔·费希尔（Michael Fischer）于1964年提出；罗伯特·塔扬（Robert Tarjan）于1975年证明，采用按秩合并和路径压缩时，每次操作的代价像反阿克曼函数那样增长，这个结果使许多人感到惊讶，因为这个函数实在太奇特了。
:::

## 接下来学什么 {#sec-next}

本章的搜索是信息学奥赛中大多数图算法的基础：有向无环图的拓扑排序（它也是[[olympiad-problem-solving/dynamic-programming-problems]]填表的顺序）、二分图判定、桥和割点、树上的最近公共祖先，以及最大流。最后一章[[olympiad-problem-solving/from-python-to-cpp]]把BFS和迪杰斯特拉算法改写为C++，C++的`queue`和`priority_queue`能使它们快上好几倍。

::: summary
- 把问题建模为图：选定状态（顶点）、移动（边，有向或无向，带权或不带权）以及图上的问题。
- 用邻接表保存图；隐式的图（网格、谜题）则边搜索边生成。
- 使用`collections.deque`的BFS在$O(n + m)$时间内求出最少步数；顶点在加入队列时标记；记录前驱以重建路线。
- 在网格中，要检查每个下标范围的两端：Python的负下标会不声不响地绕回去。
- 使用显式栈的DFS探索连通分量、对网格进行泛洪填充，而不会碰到递归限度。
- 使用`heapq`的迪杰斯特拉算法在$O(m \log m)$时间内求出非负权图中代价最小的路线；要跳过堆中过时的项。
- 采用按大小合并和路径压缩的并查集，以近乎常数的时间合并各组并回答“在同一组吗？”；克鲁斯卡尔算法用它构造最小生成树。
- 更复杂的问题变成状态更丰富的图问题，例如（顶点, 已用的券数）。
:::

## 习题

::: exercise 手工求距离 {level=1 check="3"}
在[[#ex-read-graph]]的图中，从顶点$1$到顶点$5$的BFS距离是多少？给出一条最短路径。（填距离。）
::: solution
第$0$层：$\{1\}$；第$1$层：$\{2, 3\}$；第$2$层：$\{4\}$；第$3$层：$\{5\}$。所以距离是$3$，例如$1 \to 2 \to 4 \to 5$（或$1 \to 3 \to 4 \to 5$）。
:::
:::

::: exercise 数连通分量 {level=1 check="4"}
一个图有顶点$1$到$9$和边$1{-}2$、$2{-}3$、$4{-}5$、$6{-}7$、$7{-}8$、$8{-}6$。它有多少个连通分量？（填个数。）
::: solution
连通分量是$\{1, 2, 3\}$、$\{4, 5\}$、$\{6, 7, 8\}$和$\{9\}$——共四个。孤立顶点$9$自成一个连通分量；忘记这样的顶点是常见的错误。
:::
:::

::: exercise 道路封闭 {level=1 check="11"}
在[[#ex-dijkstra]]中，假设道路C–B封闭了。现在从A到D的最短时间是多少？（填分钟数。）
::: solution
没有C–B时，到D的路线有A–B–D（$7 + 4 = 11$）、A–C–D（$3 + 9 = 12$）和A–C–E–D（$3 + 12 + 1 = 16$）。最短的是$11$分钟。
:::
:::

::: exercise 找出错误 {#ex-wrap-bug level=2}
这个BFS只检查了网格的上限。在下面的迷宫中，`E`被墙隔开了，程序却输出$2$而不是$-1$。准确说明它访问了哪些方格，并改正它。

```python
from collections import deque

def fewest_moves(maze):
    R, C = len(maze), len(maze[0])
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        if maze[r][c] == "E":
            return dist[(r, c)]
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if nr < R and nc < C and maze[nr][nc] != "#" and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                queue.append((nr, nc))
    return -1

print(fewest_moves(["S.#",
                    "###",
                    "..E"]))
```
::: solution
从位于$(0, 0)$的`S`“向上”移动，得到$(-1, 0)$，而`maze[-1][0]`是左下角的方格，它是空的；所以$(-1, 0)$得到距离$1$。从那里“向左”移动，得到$(-1, -1)$，即`maze[-1][-1]`，也就是右下角的方格`E`，距离为$2$。机器人从上边缘走出去，又从底部走了进来。改正：检查`0 <= nr < R and 0 <= nc < C`；这样程序就输出`-1`。
:::
:::

::: exercise 马的跳跃 {level=2 check="6"}
写一个BFS，求在$8 \times 8$的棋盘上，马在两个格子之间最少要跳几次。马从一个角（a1）到对角（h8）要跳多少次？（填次数。）
::: solution
```python
from collections import deque

def knight_distance(start, goal, n=8):
    dist = {start: 0}
    queue = deque([start])
    jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]
    while queue:
        x, y = queue.popleft()
        if (x, y) == goal:
            return dist[(x, y)]
        for dx, dy in jumps:
            nx, ny = x + dx, y + dy
            if 0 <= nx < n and 0 <= ny < n and (nx, ny) not in dist:
                dist[(nx, ny)] = dist[(x, y)] + 1
                queue.append((nx, ny))

print(knight_distance((0, 0), (7, 7)), knight_distance((0, 0), (1, 1)))
```

```text
6 4
```

从角到对角要跳$6$次。出人意料的是，到a1的斜邻格b2竟要跳$4$次：在角落附近，马可走的步很少。棋盘有$64$个顶点，搜索瞬间就能完成。
:::
:::

::: exercise 最近的出口 {level=2 check="6"}
在下面的大厅中，`E`表示出口，`#`表示墙。对每个空方格，考虑它到*最近*的出口的移动次数。这些数中最大的是多少？只用一次BFS解决。（填这个数。）

```text
E....#....
.###.#.##.
...#...#.E
.#.###.#..
...E......
```
::: hint
开始时就把*每个*出口都放进队列，距离为$0$。
:::
::: solution
**多源BFS**开始时把所有出口都放进队列。由于队列中的顶点仍然按距离的顺序排列，每个方格得到的就是它到最近出口的距离。

```python
from collections import deque

def farthest_from_exit(grid):
    R, C = len(grid), len(grid[0])
    dist = [[-1] * C for _ in range(R)]
    queue = deque()
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "E":          # 每个出口都是起点
                dist[r][c] = 0
                queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != "#" and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return max(max(row) for row in dist)

hall = ["E....#....",
        ".###.#.##.",
        "...#...#.E",
        ".#.###.#..",
        "...E......"]
print(farthest_from_exit(hall))
```

```text
6
```

答案是$6$。从每个出口分别运行一次BFS再取最小值，得到的结果相同，但代价要乘上出口的个数。（墙的值保持为$-1$，在这里绝不会影响最大值；这个大厅的每个空方格都能到达某个出口。）
:::
:::

::: exercise 最短路线计数 {level=3 check="4"}
一个图有顶点$1$到$7$和边$1{-}2$、$1{-}3$、$2{-}4$、$3{-}4$、$2{-}5$、$4{-}6$、$5{-}6$、$3{-}7$、$7{-}6$。从$1$到$6$有多少条不同的最短路径？扩展BFS来统计它们。（填路径条数。）
::: hint
到$v$的每条最短路径，都来自某个满足$\mathit{dist}[u] = \mathit{dist}[v] - 1$的邻居$u$。所以$\mathit{ways}[v]$是这些邻居的$\mathit{ways}[u]$之和——这是在BFS各层上进行的DP。
:::
::: solution
```python
from collections import deque

def count_shortest(n, edges, s, t):
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * (n + 1)
    ways = [0] * (n + 1)
    dist[s], ways[s] = 0, 1
    queue = deque([s])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:              # 第一次到达：v 在更外面的一层
                dist[v] = dist[u] + 1
                queue.append(v)
            if dist[v] == dist[u] + 1:     # u 在某条到 v 的最短路线上
                ways[v] += ways[u]
    return dist[t], ways[t]

edges = [(1, 2), (1, 3), (2, 4), (3, 4), (2, 5), (4, 6), (5, 6), (3, 7), (7, 6)]
print(count_shortest(7, edges, 1, 6))
```

```text
(3, 4)
```

距离是$3$，最短路径有$4$条：$1{-}2{-}4{-}6$、$1{-}3{-}4{-}6$、$1{-}2{-}5{-}6$和$1{-}3{-}7{-}6$。为什么处理$u$时`ways[u]`已经是最终的值？因为前一层的所有顶点都在$u$之前从队列中取出，而它们各自在那时已经把自己的条数加给了$u$。
:::
:::

::: exercise 一条免费的道路 {#ex-coupon level=3 check="3"}
在[[#ex-dijkstra]]的村庄中，你有一张优惠券，可以使任选的一条道路免费。现在从A到E的最短时间是多少？在状态（村庄, 优惠券是否已用）上使用迪杰斯特拉算法。（填分钟数。）
::: solution
每个村庄出现两次：优惠券仍在手中（$k = 0$）或已经用掉（$k = 1$）。从状态$(u, 0)$出发，一条权值为$w$的道路以代价$w$通向$(v, 0)$，或以代价$0$通向$(v, 1)$；从$(u, 1)$出发，它只以代价$w$通向$(v, 1)$。

```python
import heapq

def cheapest_with_coupon(n, roads, s, t):
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [[INF, INF] for _ in range(n)]   # dist[v][k]：在 v 处，优惠券已用 k 次
    dist[s][0] = 0
    heap = [(0, s, 0)]
    while heap:
        d, u, k = heapq.heappop(heap)
        if d > dist[u][k]:
            continue
        for v, w in adj[u]:
            options = [(d + w, k)]           # 为这条道路付出代价
            if k == 0:
                options.append((d, 1))       # 或者对它使用优惠券
            for nd, nk in options:
                if nd < dist[v][nk]:
                    dist[v][nk] = nd
                    heapq.heappush(heap, (nd, v, nk))
    return min(dist[t])

roads = [(0, 1, 7), (0, 2, 3), (2, 1, 2), (1, 3, 4), (2, 3, 9), (3, 4, 1), (2, 4, 12)]
print(cheapest_with_coupon(5, roads, 0, 4), cheapest_with_coupon(5, roads, 0, 3))
```

```text
3 3
```

到E：走A–C（$3$），并在漫长的C–E（$12$）上使用优惠券，总共$3$。优惠券最好用在路线中代价最大的道路上，因此“取最短的路线，再使其中最贵的道路免费”*并不*是同一回事——最短路线A–C–B–D–E没有代价超过$4$的道路，得到的是$6$。状态图有$2n$个顶点和大约$4m$条边，所以算法仍然是$O(m \log m)$的。
:::
:::
