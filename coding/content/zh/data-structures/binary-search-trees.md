一个游戏网站保存着一百万名玩家得分的排行榜。每隔几秒就有一个新的得分到来，必须加进去；玩家们不断地问“我排第几？”和“刚好在我上面的是谁？”，而首页要显示前十名。应该用哪种结构来保存这些得分呢？

到目前为止的各种结构，都在某个地方行不通。**有序列表**可以用二分查找，大约 $20$ 步就能找到（[[algorithms-1/binary-search]]），但添加一个新得分，可能要移动多达一百万个元素来腾出地方（[[data-structures/arrays-and-lists]]）。**哈希表**大约一步就能添加或找到一个键（[[data-structures/hash-tables]]），但它有意把键打散，所以完全不知道哪个得分刚好在你上面。**链表**在找到位置之后，可以在任何地方低代价地插入，但要找到位置，就得走过整个链表（[[data-structures/linked-lists]]）。

**二叉搜索树**（也叫二叉查找树）把第一种和第三种的优点结合起来。它是一棵二叉树（[[data-structures/trees]]），其中的值经过安排，使查找总能知道该往哪边走——较小的往左，较大的往右——正像二分查找那样。添加一个值，就是沿着一条路径往下走，在底部挂上一片新叶子；其他什么都不用移动。在本章中，我们在二叉搜索树中查找、插入和删除，证明中序遍历会按从小到大的顺序读出它的值，并看到为什么一切都取决于树的**形状**。

## 二叉搜索树的性质

::: definition 二叉搜索树 {#def-bst}
**二叉搜索树**（BST）是一棵二叉树，其中每个结点存放一个**键**，并且对每个结点 $x$：

- $x$ 的**左**子树中的每个键都**小于** $x$ 的键，并且
- $x$ 的**右**子树中的每个键都**大于** $x$ 的键。
:::

在本章中，键各不相同；已经存在的键不会再次插入。（必须存放重复键的程序，会在每个结点中保存一个计数，或者始终把相等的键送到同一侧。）每个结点还可以携带其他数据——例如得分旁边的玩家名字——正像字典为每个键存放一个值那样。

注意，这个性质说的是整棵**子树**，而不只是两个子结点。只有结点的左子结点较小是不够的：它的左子结点的右子结点，以及那一侧下面的其他每个结点，也都必须较小。

下面是本章从头到尾都要使用的二叉搜索树。我们将会看到，它是依次插入键 $50, 30, 70, 20, 40, 60, 80, 35, 45, 65$ 得到的。

::: widget graph
nodes: 50@5,3; 30@2.5,2; 70@7.5,2; 20@1.5,1; 40@3.5,1; 60@6.5,1; 80@8.5,1; 35@3,0; 45@4,0; 65@7,0
edges: 50-30; 50-70; 30-20; 30-40; 70-60; 70-80; 40-35; 40-45; 60-65
caption: 贯穿本章的例子。在根处检查这个性质：左边的所有键（20、30、35、40、45）都小于50，右边的所有键（60、65、70、80）都大于50。再在30和70处检查一遍。然后用手指跟踪对45的查找——50，向左到30，向右到40，向右到45——以及对55的查找，它最后从60的左边走出了树。
:::

::: warning 只检查子结点是不够的
一个常见的错误——在考试答卷和代码中都有——是逐个结点地检查这个性质，只与它的两个子结点作比较。有这样一棵树：根是 $50$，左子结点是 $30$，右子结点是 $70$，而 $30$ 有右子结点 $60$。它在每个结点处都能通过这种检查（$30 < 50$，$70 > 50$，$60 > 30$），但它**不是**二叉搜索树：$60$ 在 $50$ 的左子树中，却比 $50$ 大。查找 $60$ 时，会在根处向右走，永远找不到它。正确的检查必须把每棵子树允许存放的值的范围往下传递（习题8）。
:::

## 查找

要找一个键，就从根开始比较。如果键相等，就找到了。如果它较小，它只可能在左子树中——右边的一切都比根大，因而也比这个键大——所以向左走。如果它较大，就向右走。如果走出了树，到了一棵空子树，这个键就不在树中。

::: algorithm 在二叉搜索树中查找 {#alg-bst-search}
```text
FUNCTION Search(node, key)
    WHILE node ≠ null
        IF key = node.key THEN
            RETURN True
        ELSE IF key < node.key THEN
            node ← node.left
        ELSE
            node ← node.right
        ENDIF
    ENDWHILE
    RETURN False
ENDFUNCTION
```
:::

本章的程序共用一个小模块：一个带有 `key`、`left` 和 `right` 的 `Node` 类，下一节的递归函数 `insert`，一个中序遍历函数，来自[[data-structures/trees]]的 `height`，以及下面这个 `search`，它还会统计与多少个结点作了比较。

```python
class Node:
    def __init__(self, key, left=None, right=None):
        self.key = key
        self.left = left
        self.right = right

def search(node, key):
    steps = 0
    while node is not None:
        steps += 1
        if key == node.key:
            return True, steps
        elif key < node.key:
            node = node.left
        else:
            node = node.right
    return False, steps

def height(node):
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))
```

::: example 在示例树中查找 {#ex-bst-search}
在示例树中查找 $45$、$65$、$50$ 和 $55$，各要与多少个键作比较？
::: solution
建立这棵树（用下面的 `insert`）并进行查找：

```python
root = None
for key in [50, 30, 70, 20, 40, 60, 80, 35, 45, 65]:
    root = insert(root, key)
print(inorder(root, []))
print(height(root))
for key in [45, 65, 50, 55]:
    print(key, search(root, key))
```

输出：

```text
[20, 30, 35, 40, 45, 50, 60, 65, 70, 80]
3
45 (True, 4)
65 (True, 4)
50 (True, 1)
55 (False, 3)
```

$45$：与 $50$ 比较（向左），与 $30$ 比较（向右），与 $40$ 比较（向右），$45$——比较 $4$ 次后找到。$65$：$50$、$70$、$60$、$65$——也是 $4$ 次。$50$ 就是根：$1$ 次。$55$：$50$（向右），$70$（向左），$60$（向左），而 $60$ 没有左子结点，所以 $55$ 不在树中：比较 $3$ 次。任何查找都不会超过 $4$ 次，即树的高度加一。
:::
:::

::: theorem 查找的代价 {#thm-bst-cost}
在高度为 $h$ 的二叉搜索树中查找，最多把键与 $h + 1$ 个结点作比较，所以花费 $O(h)$ 时间。
:::

::: proof
每次比较要么找到键，要么沿着树向下移动一层。所以，作过比较的结点都在从根出发的同一条路径上，在第 $0, 1, \dots, h$ 层中，每层最多一个。
:::

在二叉搜索树中查找，就是把每次的两半都内置在树里的二分查找。在有序列表上进行二分查找时，每次与中间元素的比较都会丢掉剩余部分的一半。在二叉搜索树中，每次比较都会丢掉整整一棵子树。如果树很平衡，每棵子树大约有其父结点下方一半的键，两种方法的表现就相同。下图可以让你作比较：它在由这棵树的键组成的有序列表上运行二分查找。

::: widget searcher
list: 20; 30; 35; 40; 45; 50; 60; 65; 70; 80
target: 65
method: binary
caption: 在由示例树的键组成的有序列表中二分查找65。它查看45，然后是65——检查两次——而在树中查找需要四次。试试其他目标，如35和80，数一数两种方法各检查多少次。这棵树并不是完全平衡的（建立它时没有把中间的键放在根上），所以查找可能稍长一些；完全平衡的树会与二分查找完全一致。
:::

## 插入

插入一个键，就是一次允许失败的查找。如果键不在树中，查找最后会走出树，到达一棵空子树——而那里正是这个键应该在的地方，因为一路上的每次比较都把它送到了正确的一侧。我们就在那里放上一片新叶子。

::: algorithm 向二叉搜索树中插入 {#alg-bst-insert}
```text
FUNCTION Insert(node, key)            // 返回更新后的子树的根
    IF node = null THEN
        RETURN new Node(key)          // key 应该在的空位置
    ENDIF
    IF key < node.key THEN
        node.left ← Insert(node.left, key)
    ELSE IF key > node.key THEN
        node.right ← Insert(node.right, key)
    ENDIF                             // key = node.key：已经存在
    RETURN node
ENDFUNCTION
```
:::

用 Python 写出来：

```python
def insert(node, key):
    """把 key 插入以 node 为根的树；返回根。"""
    if node is None:
        return Node(key)                    # 空位置：新的叶子
    if key < node.key:
        node.left = insert(node.left, key)
    elif key > node.key:
        node.right = insert(node.right, key)
    return node                             # 键相等：已经存在
```

函数返回交给它的那棵子树的根，由调用者把结果存下来：`node.left = insert(node.left, key)`。这些赋值中最多只有一个真正改变了什么——就是最底下的那一个，那里的 `node.left` 或 `node.right` 原来是 `None`，现在指向新的叶子——但每一层都用同样的写法，代码就很短；也正因为如此，对空树的第一次插入同样可行：`root = insert(None, 50)` 返回新的根。

::: example 建立示例树 {#ex-bst-build}
把 $50, 30, 70, 20, 40, 60, 80, 35, 45, 65$ 依次插入空树，说明每个键放到哪里。
::: solution
$50$ 成为根。$30 < 50$：$50$ 的左子结点。$70 > 50$：$50$ 的右子结点。$20$：在 $50$ 处向左，在 $30$ 处向左。$40$：在 $50$ 处向左，在 $30$ 处向右。$60$：在 $50$ 处向右，在 $70$ 处向左。$80$：向右，再向右。$35$：在 $50$ 处向左，在 $30$ 处向右，在 $40$ 处向左。$45$：向左，向右，在 $40$ 处向右。$65$：在 $50$ 处向右，在 $70$ 处向左，在 $60$ 处向右。

每次插入都从根开始沿着一条路径走，并增加一片叶子；已有的结点从不移动。结果就是图中的树，高度为 $3$。
:::
:::

::: quiz
依次插入 $15, 9, 20, 4, 12, 17, 25, 10$ 建立一棵二叉搜索树。查找 $10$ 要与多少个键作比较？
- [ ] $2$
- [ ] $3$
- [x] $4$
- [ ] $8$
::: solution
$10$ 被插入到路径 $15 \to 9 \to 12$ 的末端（在 $15$ 处向左，在 $9$ 处向右，在 $12$ 处向左），所以查找时与 $15$、$9$、$12$ 作比较，然后找到 $10$：比较四次。在这棵树上运行 `search` 得到 `(True, 4)`。
:::
:::

## 按顺序读出键

最小的键在哪里？左子树中的每个键都比它的根小，所以从根开始，只要能向左就一直向左走，就能找到最小的键；一直向右走，就能找到最大的键。还有一个简单的办法，能按递增的顺序列出*所有*的键。

::: definition 中序遍历 {#def-inorder}
对二叉树的**中序遍历**，是对每个结点，先（按中序）访问它的整棵左子树，再访问结点本身，最后（按中序）访问它的整棵右子树。
:::

```python
def inorder(node, out):
    if node is not None:
        inorder(node.left, out)
        out.append(node.key)
        inorder(node.right, out)
    return out
```

[[#ex-bst-search]]中输出的第一行就是这种遍历：`[20, 30, 35, 40, 45, 50, 60, 65, 70, 80]`。

::: theorem 中序遍历是有序的 {#thm-bst-inorder}
对二叉搜索树进行中序遍历，会按递增的顺序列出它的键，花费 $O(n)$ 时间。
:::

::: proof
对结点数 $n$ 归纳。空树给出空列表，它是有序的。对有 $n \ge 1$ 个结点、根的键为 $r$ 的树，遍历先列出左子树，然后是 $r$，再然后是右子树。两棵子树是更小的二叉搜索树，所以根据归纳假设，它们各自的列表都是有序的。根据二叉搜索树的性质，第一个列表中的每个键都小于 $r$，最后一个列表中的每个键都大于 $r$。所以整个列表是有序的。遍历对每个结点访问一次，并做 $O(1)$ 的工作，所以根据[[data-structures/trees#thm-tree-induction]]的论证，它是 $O(n)$。
:::

由此得到一种排序方法，**树排序**：把所有元素插入一棵二叉搜索树，然后按中序读出来。它的速度取决于树的高度，这是本章最后一部分的主题。[[algorithms-2/tree-traversal]]会深入研究中序遍历以及它的近亲——前序遍历和后序遍历。

## 删除

删除一个键，首先要查找它的结点。接下来怎么做，取决于这个结点有多少个子结点。

1. **没有子结点（叶子）。**把它去掉：它的父结点中的引用变成 `None`。
2. **有一个子结点。**把这个结点去掉，让它唯一的子结点取代它的位置：父结点现在直接指向那个子结点。那个子结点的整棵子树上移一层，对每个祖先来说，它仍然在正确的一侧。
3. **有两个子结点。**不能直接把结点去掉，因为它的父结点只有地方容纳两棵子树中的一棵。应当找到它的**中序后继**——它的右子树中最小的键，先向右走一次，再尽可能地向左走就能到达。把后继的键复制到这个结点中，然后从右子树中删除后继。后继没有左子结点（否则它就不是最小的了），所以删除它属于情况1或情况2。

为什么情况3是正确的？后继是按大小顺序排在被删除的键后面的那个键。把它放到被删除的键的位置上，左子树中的所有键仍然较小（它们比被删除的键小，而被删除的键比后继小），右子树中剩下的所有键仍然较大（后继是那里最小的键）。

::: example 三种情况下的删除 {#ex-bst-delete}
从示例树中依次删除 $30$（两个子结点）、$20$（叶子）、$60$（一个子结点），然后是根 $50$。写出每一步之后按顺序排列的键。
::: solution
```python
def delete(node, key):
    """从以 node 为根的树中删除 key；返回新的根。"""
    if node is None:
        return None                              # 没有找到键
    if key < node.key:
        node.left = delete(node.left, key)
    elif key > node.key:
        node.right = delete(node.right, key)
    else:                                        # 这就是要删除的结点
        if node.left is None:                    # 情况 1 和 2：最多一个子结点
            return node.right
        if node.right is None:
            return node.left
        successor = node.right                   # 情况 3：两个子结点
        while successor.left is not None:        # 右子树中最小的键
            successor = successor.left
        node.key = successor.key                 # 把它复制上来……
        node.right = delete(node.right, successor.key)   # ……再从下面删除它
    return node

root = None
for key in [50, 30, 70, 20, 40, 60, 80, 35, 45, 65]:
    root = insert(root, key)
root = delete(root, 30)          # 两个子结点：由 35 代替
print(inorder(root, []), root.left.key)
root = delete(root, 20)          # 叶子
print(inorder(root, []))
root = delete(root, 60)          # 一个子结点（65）
print(inorder(root, []), root.right.left.key)
root = delete(root, 50)          # 根，两个子结点：由 65 代替
print(inorder(root, []), root.key, height(root))
```

输出：

```text
[20, 35, 40, 45, 50, 60, 65, 70, 80] 35
[35, 40, 45, 50, 60, 65, 70, 80]
[35, 40, 45, 50, 65, 70, 80] 65
[35, 40, 45, 65, 70, 80] 65 3
```

删除 $30$：它的右子树以 $40$ 为根，从那里向左走到达 $35$，就是后继。把 $35$ 复制到原来存放 $30$ 的结点中，再从下面删除叶子 $35$。删除叶子 $20$，直接把它去掉。删除有一个子结点 $65$ 的 $60$，让 $65$ 上移，成为 $70$ 的左子结点。删除根 $50$：后继是右边最小的键 $65$，它成为新的根。中序列表始终保持有序，也必须如此。

注意情况1和情况2的巧妙处理：`if node.left is None: return node.right` 对只有右子结点的结点返回右子结点，对叶子返回 `None`——同一行代码涵盖了两种情况。
:::
:::

::: quiz
在示例树中（任何删除之前），如果删除根，哪个键会代替 $50$？
- [ ] $45$，左子树中最大的键
- [x] $60$，右子树中最小的键
- [ ] $70$，根的右子结点
- [ ] $65$，$60$ 的右子结点
::: solution
$50$ 的中序后继是它的右子树中最小的键：向右到 $70$，再尽可能地向左走，到 $60$（它没有左子结点）。把 $60$ 复制到根，并删除结点 $60$，让 $65$ 上移。使用 $45$，即中序**前驱**，也是正确的——这是镜像的方法——但[[#ex-bst-delete]]不是这样做的。在那个例子中，$60$ 已经先被删除了，所以后继是 $65$。
:::
:::

## 形状决定速度

本章的每个操作——查找、插入、删除——都沿着树往下走一条路径，所以每个都花费 $O(h)$ 时间，其中 $h$ 是高度。$h$ 有多大呢？

::: theorem 最好与最坏的形状 {#thm-bst-shapes}
有 $n$ 个键的二叉搜索树，高度至少是 $\lfloor \log_2 n \rfloor$，最多是 $n - 1$。两者都有可能：如果按递增（或递减）的顺序插入键，高度就是 $n - 1$；如果先插入中间的键，则可以使高度为 $\lfloor \log_2 n \rfloor$。
:::

::: proof
下界对每棵二叉树都成立（[[data-structures/trees#thm-binary-height]]）。上界成立，是因为高度为 $h$ 的树有一条含 $h + 1$ 个结点的路径，所以 $h + 1 \le n$。如果键按递增的顺序到来，每个新的键都比已有的所有键大，所以插入时在每个结点处都向右走，成为前一个键的右子结点：这棵树就是一条高度为 $n - 1$ 的链。先插入中间的键，再递归地插入两半各自的中间键，这样在每一层都把剩余的键各分一半到两侧，从而得到最小的高度（习题9）。
:::

所以，在二叉搜索树中查找的代价在 $O(\log n)$ 与 $O(n)$ 之间，取决于键到来的顺序。在最坏情况下，二叉搜索树就是一个带有多余指针的链表，并不比链表好。而且最坏情况并不罕见：已经排好序的数据就会产生它，比如从文件中按字母顺序读入的用户名，或者不断增长的得分。

::: example 按顺序插入与随机插入 {#ex-heights}
把键 $1$ 到 $1000$ 按递增的顺序插入一棵二叉搜索树，再按随机的顺序插入另一棵。比较两者的高度。
::: solution
高度为 $999$ 的树会使递归的 `insert` 调用自己 $999$ 次——接近 Python 的递归上限（[[data-structures/stacks]]）——所以这个程序改用循环来插入，并一层一层地测量高度。

```python
import random

class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert_iterative(root, key):
    """不用递归的插入，这样很高的树也不会引起错误。"""
    new = Node(key)
    if root is None:
        return new
    node = root
    while True:
        if key < node.key:
            if node.left is None:
                node.left = new
                return root
            node = node.left
        else:
            if node.right is None:
                node.right = new
                return root
            node = node.right

def height(root):
    """一层一层地计算高度，同样不用递归。"""
    level, h = [root], -1
    while level:
        h += 1
        level = [c for n in level for c in (n.left, n.right) if c is not None]
    return h

n = 1000
keys = list(range(1, n + 1))
in_order = None
for k in keys:
    in_order = insert_iterative(in_order, k)

random.seed(2026)
random.shuffle(keys)
shuffled = None
for k in keys:
    shuffled = insert_iterative(shuffled, k)

print("递增顺序：高度", height(in_order))
print("随机顺序：高度", height(shuffled))
```

输出：

```text
递增顺序：高度 999
随机顺序：高度 21
```

按递增的顺序插入时，树是一条链，最后一次插入要走过前面全部 $999$ 个键；建立它大约要比较 $n^2/2 \approx 500\,000$ 次。按随机的顺序插入时，高度是 $21$，比最小高度 $\lfloor \log_2 1000 \rfloor = 9$ 的两倍多一点。（换一个随机种子，高度会略有不同。）随机的插入顺序会产生相当茂密的树：键的深度平均大约是 $1.39 \log_2 n$，所以典型的查找花费 $O(\log n)$ 步。
:::
:::

下图显示了两种极端情况的增长有多么不同。

::: widget plot
f: x - 1; ln(x)/ln(2)
x: 1, 64
labels: 键按递增顺序到来时的高度：$n-1$; 可能的最小高度：约为 $\log_2 n$
caption: 有 n 个键的二叉搜索树的高度：最坏时（一条链，直线）和最好时（大约 log₂ n，曲线）。在 n = 64 处，链的高度是63，而平衡的树只有6。查找、插入和删除花费的时间都与高度成正比，所以两条线之间的差距，就是慢的结构与快的结构之间的差距——而且随着 n 增长，它会无限地拉大。
:::

## 平衡树

解决的办法是不再让形状听天由命。**自平衡**二叉搜索树在每次插入和删除之后，都会检查树的某个部分是否变得过于偏向一侧；如果是，就用**旋转**来修复它：旋转是对两三个结点及其子树的小范围局部调整，它改变形状，但保持键的中序序列不变，因而也保持二叉搜索树的性质。

第一种这样的树是 **AVL 树**，它要求在每个结点处，两棵子树的高度最多相差一。这保证高度小于 $1.45 \log_2 n$，所以无论键按什么顺序到来，查找、插入和删除**在最坏情况下**都是 $O(\log n)$。**红黑树**允许稍大一些的不平衡，以换取较少的旋转，许多标准库中有序的映射内部都使用它，包括 C++ 的 `std::map` 和 `std::set`（[[olympiad-problem-solving/from-python-to-cpp]]）以及 Java 的 `TreeMap`。数据库把索引保存在 **B 树**中，它的每个结点有几百个子结点，所以存放十亿个键的树只有四五层深——从磁盘读取四五次（[[databases-and-sql]]）。动手建立平衡树超出了本课程的范围，但使用它并不难，重要的是知道有这种东西。

Python 的内置类型中没有搜索树。对于在改变的同时必须保持有序的数据，程序员会在有序列表上使用 `bisect` 模块（对几千个元素来说很合适，因为 `insert` 移动引用非常快），或者使用第三方软件包，如 `sortedcontainers`。

| | 有序列表 | 哈希表（`dict`） | 平衡的二叉搜索树 |
|---|---|---|---|
| 找到一个键 | $O(\log n)$ | 平均 $O(1)$ | $O(\log n)$ |
| 插入或删除 | $O(n)$ | 平均 $O(1)$ | $O(\log n)$ |
| 最小或最大的键 | $O(1)$ | $O(n)$ | $O(\log n)$ |
| 按顺序列出所有键 | $O(n)$ | $O(n \log n)$（必须排序） | $O(n)$ |
| 两个值之间的键 | $O(\log n + k)$ | $O(n)$ | $O(\log n + k)$ |

（这里 $k$ 是报告出来的键的个数。）本章开头的排行榜需要快速插入，*又*需要顺序——名次、相邻的玩家、前十名——这正是最右边一列的长处。

::: history
二叉搜索树是在1960年前后由几个人各自独立发现的，其中有英国的温德利（P. F. Windley），以及布思（A. D. Booth）和科林（A. J. T. Colin）；托马斯·希巴德（Thomas Hibbard）则在1962年发表了包括删除在内的分析。同一年，苏联数学家阿杰尔松-韦利斯基（Georgy Adelson-Velsky）和兰迪斯（Evgenii Landis）发表了第一种自平衡搜索树，如今以他们姓氏的首字母命名为 AVL 树。鲁道夫·拜尔（Rudolf Bayer）1972年的“对称二叉 B 树”，在1978年由利奥·吉巴斯（Leonidas Guibas）和罗伯特·塞奇威克（Robert Sedgewick）改造成**红黑树**——据说之所以选这两种颜色，是因为他们的打印机打出这两种颜色的效果最好。
:::

## 接下来学什么

本章的中序遍历有两个兄弟，前序遍历和后序遍历，[[algorithms-2/tree-traversal]]会讲解它们以及它们的用途；那一章还会说明怎样用一个显式的栈代替递归来遍历树。[[algorithms-2/quicksort]]中树排序与快速排序的比较，比看上去更接近：两者都以选定的一个值为界把键分开，而且当数据到来时已经有序，两者都很慢。下一章[[data-structures/graphs]]去掉了使一个结构成为树的那些规则，研究怎样存储任何东西都可以与任何东西相连的网络。

::: summary
- 在**二叉搜索树**中，结点的左子树中的每个键都较小，右子树中的每个键都较大——是整棵子树，而不只是子结点。
- **查找**时作比较，然后向左或向右，沿着一条路径走：高度为 $h$ 的树是 $O(h)$。**插入**是一次失败的查找，在查找走出树的地方挂上一片新叶子。
- **中序遍历**（左、结点、右）按递增的顺序列出键；尽可能地向左走，就能找到最小的键。
- **删除**有三种情况：叶子直接去掉；有一个子结点的结点由子结点代替；有两个子结点的结点换成它的**中序后继**的键，再从下面删除后继。
- 高度在 $\lfloor \log_2 n \rfloor$ 与 $n - 1$ 之间。按从小到大的顺序插入键会得到一条链，每个操作 $O(n)$；随机的顺序平均给出 $O(\log n)$。
- **自平衡**树（AVL 树、红黑树）用旋转来保证最坏情况下的 $O(\log n)$；它们让数据保持有序，*又*能快速改变，这是有序列表和哈希表都做不到的。
:::

## 习题

这些习题中的程序使用本章的 `Node` 类以及 `insert`、`search`、`inorder` 和 `height`。

::: exercise 它是二叉搜索树吗？ {level=1}
对下面每棵树，说说它是不是二叉搜索树；如果不是，是哪个键破坏了性质？(a) 根是 $8$；左子结点 $3$ 的子结点是 $1$ 和 $6$；右子结点 $10$ 有右子结点 $14$。(b) 根是 $8$；左子结点 $3$ 的子结点是 $1$ 和 $9$；右子结点是 $10$。(c) 根是 $8$；左子结点是 $3$；右子结点 $10$ 有左子结点 $7$。
::: solution
(a) 是：$8$ 左边的每个键（$1, 3, 6$）都较小，右边的每个键（$10, 14$）都较大，在 $3$ 和 $10$ 处也同样成立。(b) 不是：$9$ 在 $8$ 的左子树中，却比 $8$ 大——尽管它正确地位于父结点 $3$ 的右边。(c) 不是：$7$ 在 $8$ 的右子树中，却比 $8$ 小。
:::
:::

::: exercise 建树并查找 {level=1 check="4"}
把 $15, 9, 20, 4, 12, 17, 25, 10$ 依次插入一棵空的二叉搜索树。画出这棵树，写出它的高度，并数一数查找 $10$ 要与多少个键作比较。（填写比较次数。）
::: solution
$15$ 是根；$9$ 在左边，$20$ 在右边；$4$ 在 $9$ 的左边，$12$ 在 $9$ 的右边；$17$ 在 $20$ 的左边，$25$ 在 $20$ 的右边；$10$ 在 $12$ 的左边。高度是 $3$（路径 $15, 9, 12, 10$）。查找 $10$ 要与 $15$、$9$、$12$ 和 $10$ 作比较：比较**4**次。运行代码：

```python
r = None
for k in [15, 9, 20, 4, 12, 17, 25, 10]:
    r = insert(r, k)
print(search(r, 10), inorder(r, []), height(r))
```

```text
(True, 4) [4, 9, 10, 12, 15, 17, 20, 25] 3
```
:::
:::

::: exercise 中序 {level=1}
不运行任何代码，写出习题2中的树的中序遍历，以及示例树在[[#ex-bst-delete]]中删除 $50$ 之后的中序遍历。你发现了什么？
::: solution
习题2：$4, 9, 10, 12, 15, 17, 20, 25$。各次删除之后的树：$35, 40, 45, 65, 70, 80$。两者都是递增的，正如[[#thm-bst-inorder]]对任何二叉搜索树所保证的那样。要手工写出来，甚至不需要跟踪这棵树：只要把它的键按顺序列出来就行了。
:::
:::

::: exercise 手工删除 {level=2}
从习题2的树开始，依次删除 $9$、$20$、$25$。描述每一步，说明属于哪种删除情况，并写出最后的树。
::: solution
删除 $9$：它有两个子结点（$4$ 和 $12$）。它的中序后继是右子树中最小的键：到 $12$，再向左到 $10$，它没有左子结点。把 $10$ 复制到这个结点中，再从下面删除叶子 $10$。现在 $10$ 的子结点是 $4$ 和 $12$。

删除 $20$：两个子结点（$17$ 和 $25$）。后继：右子树中最小的键，就是 $25$ 本身（它没有左子结点）。把 $25$ 复制上来，并删除叶子 $25$。现在根的右子结点是 $25$，它有左子结点 $17$。

删除 $25$：现在它有一个子结点 $17$，这个子结点上移，取代它的位置。

最后的树：根是 $15$；左子结点 $10$ 的子结点是 $4$ 和 $12$；右子结点是 $17$。中序：$4, 10, 12, 15, 17$。
:::
:::

::: exercise 最小的键与范围计数 {level=2 check="5"}
编写 `minimum(node)`，用循环返回一棵非空二叉搜索树中最小的键；再编写递归函数 `count_between(node, lo, hi)`，统计满足 $\text{lo} \le k \le \text{hi}$ 的键 $k$ 的个数，并且**不**访问不可能含有这种键的子树。示例树中有多少个键在 $33$ 与 $62$ 之间？（填写个数。）
::: solution
```python
def count_between(node, lo, hi):
    """树中有多少个键 k 满足 lo <= k <= hi？"""
    if node is None:
        return 0
    if node.key < lo:                      # 左边的一切都太小
        return count_between(node.right, lo, hi)
    if node.key > hi:                      # 右边的一切都太大
        return count_between(node.left, lo, hi)
    return 1 + count_between(node.left, lo, hi) + count_between(node.right, lo, hi)

def minimum(node):
    while node.left is not None:
        node = node.left
    return node.key

root = None
for key in [50, 30, 70, 20, 40, 60, 80, 35, 45, 65]:
    root = insert(root, key)
print(minimum(root), count_between(root, 33, 62))
```

输出：

```text
20 5
```

这些键是 $35, 40, 45, 50, 60$：**5**个。当结点的键低于范围时，它的整棵左子树都太小，可以跳过；例如在 $30$ 处，函数从不访问 $20$。在平衡的树中，这样统计一个范围内的键花费 $O(\log n + k)$ 时间，其中 $k$ 是答案。
:::
:::

::: exercise 找出错误 {level=2}
这个插入函数用 $50, 30, 70, 20$ 建立一棵树，但结果的中序遍历却只有 `[50]`。解释原因并改正它。

```python
def insert_bug(node, key):
    if node is None:
        return Node(key)
    if key < node.key:
        insert_bug(node.left, key)
    else:
        insert_bug(node.right, key)
    return node
```
::: solution
当递归到达空子树时，它创建新结点并把它**返回**——但调用者忽略了返回值，所以新结点从未连到它的父结点上，就丢失了。`node.left` 仍然是 `None`。要像[[#alg-bst-insert]]那样把结果存下来：

```python
    if key < node.key:
        node.left = insert_bug(node.left, key)
    else:
        node.right = insert_bug(node.right, key)
```

把 `node.left` 传给函数，传递的是它存放的引用（这里是 `None`），而不是字段本身，所以函数不能改变这个字段；只有调用者中的赋值才能改变它。（原来的函数还会把相等的键送到右边，从而插入重复的键；本章的版本会忽略它们。）
:::
:::

::: exercise 形成链的顺序 {level=2 check="4"}
键 $1$、$2$ 和 $3$ 可以按 $6$ 种不同的顺序插入空的二叉搜索树。其中有多少种顺序的结果是高度为 $2$ 的链？（填写数字。）
::: solution
只有先插入 $2$ 时，树的高度才是 $1$（平衡的）：即顺序 $2, 1, 3$ 和 $2, 3, 1$。在其余 $4$ 种顺序中——$1,2,3$；$1,3,2$；$3,1,2$；$3,2,1$——第一个键是 $1$ 或 $3$，另外两个键都到同一侧，形成一条链。用 `itertools.permutations` 尝试全部六种顺序的程序也得到同样的结果：$6$ 种中有**4**种给出高度 $2$。键更多时，给出严重不平衡的树的顺序所占的比例变得极小——但有序的输入就是其中之一。
:::
:::

::: exercise 正确地检查性质 {level=3}
编写 `is_bst(node)`，在 $O(n)$ 时间内返回一棵二叉树是不是二叉搜索树。在根为 $50$、左子结点为 $30$（它的右子结点是 $60$）、右子结点为 $70$ 的树上运行两种方法，说明“把每个结点与它的子结点作比较”的方法是错的。
::: hint
把每棵子树允许存放的键的范围往下传递。从键为 $k$ 的结点向左走，上限就设为 $k$；向右走，下限就设为 $k$。
:::
::: solution
```python
def is_bst_naive(node):
    """只检查每个结点与它自己的子结点：这是不够的。"""
    if node is None:
        return True
    if node.left is not None and node.left.key >= node.key:
        return False
    if node.right is not None and node.right.key <= node.key:
        return False
    return is_bst_naive(node.left) and is_bst_naive(node.right)

def is_bst(node, low=None, high=None):
    """每个键都必须严格在 low 和 high 之间（None = 没有限制）。"""
    if node is None:
        return True
    if (low is not None and node.key <= low) or (high is not None and node.key >= high):
        return False
    return is_bst(node.left, low, node.key) and is_bst(node.right, node.key, high)

tricky = Node(50, Node(30, None, Node(60)), Node(70))
print(is_bst_naive(tricky), is_bst(tricky))
```

输出：

```text
True False
```

当 `is_bst` 到达 $60$ 时，它在 $50$ 处向左走过（所以 `high` 是 $50$），在 $30$ 处向右走过（所以 `low` 是 $30$）；$60$ 不小于 $50$，所以返回 `False`。每个结点访问一次，做 $O(1)$ 的工作，所以是 $O(n)$。另一种办法是进行中序遍历，并利用[[#thm-bst-inorder]]检查列表是否递增——这之所以可行，是因为反过来也成立：中序遍历严格递增的二叉树就是二叉搜索树。
:::
:::

::: exercise 完全平衡的树 {level=3 check="9"}
编写递归函数 `build_balanced(keys)`，从**有序**的键列表建立一棵高度最小的二叉搜索树：让中间的键作根，并用同样的办法建立两半。检查它对 $7$、$10$ 和 $1000$ 个键的高度。$1000$ 个键时高度是多少？（填写它。）
::: solution
```python
def build_balanced(keys, lo=0, hi=None):
    """从有序列表 keys[lo:hi] 建立高度最小的二叉搜索树。"""
    if hi is None:
        hi = len(keys)
    if lo >= hi:
        return None
    mid = (lo + hi) // 2
    return Node(keys[mid],
                build_balanced(keys, lo, mid),
                build_balanced(keys, mid + 1, hi))

for n in [7, 10, 1000]:
    root = build_balanced(list(range(n)))
    print(n, "个键：高度", height(root))
```

输出：

```text
7 个键：高度 2
10 个键：高度 3
1000 个键：高度 9
```

每次调用都把中间的键放在根上，所以它的两棵子树的大小最多相差一：在每一层，键都尽可能平均地分开，高度是 $\lfloor \log_2 n \rfloor$——即 $2$、$3$ 和**9**，这是[[data-structures/trees#thm-binary-height]]所允许的最小值。这棵树是二叉搜索树，因为中间键左边的键都较小，右边的键都较大。传递 `lo` 和 `hi` 而不是对列表切片，可以避免复制，所以整个建立过程花费 $O(n)$ 时间。对于只查找而不改变的树，这是最好的形状；会改变的树则需要自平衡。
:::
:::
