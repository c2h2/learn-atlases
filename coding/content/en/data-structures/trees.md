Open the file manager on any computer and you see a shape that is not a list. Your home folder contains a few folders; each of those contains more folders and files; and so on, down to the files themselves, which contain nothing. Every file can be reached from the home folder by exactly one route — `home`, then `school`, then `maths`, then `homework` — and no folder is inside two others. A company's organisation chart, a family's descendants, the chapters, sections and paragraphs of a book, the moves available in a game of noughts and crosses, and the nested tags of every web page you have ever visited all have the same branching shape.

That shape is a **tree**, and it is the first structure in this course that is not a line. A linked list ([[data-structures/linked-lists]]) is a chain of nodes, each with one `next` reference. Let each node have *several* references, to its **children**, and the chain branches into a tree. In this chapter we learn the vocabulary of trees, look closely at **binary trees**, in which each node has at most two children, see several ways of storing trees in Python, and use **recursion** to count, add up and search the nodes of a tree. The next chapter puts binary trees to work keeping data in order.

## Roots, children and leaves

The most natural description of a tree is **recursive**: a tree is made of smaller trees.

::: definition Tree {#def-tree}
A **tree** is a collection of **nodes** that is either empty, or consists of one node called the **root** together with zero or more trees, called its **subtrees**, that have no nodes in common. The roots of the subtrees are the **children** of the root, and the root is their **parent**.
:::

From this one definition comes a whole vocabulary. Picture the folder tree of the next figure, drawn upside down as computer scientists always do, with the root at the top.

- Each node except the root has exactly one **parent**; the root has none. Nodes with the same parent are **siblings**.
- A node with no children is a **leaf**; a node with at least one child is an **internal node**.
- The link between a parent and a child is an **edge**. A **path** is a sequence of nodes each joined to the next by an edge; from the root there is exactly one path down to each node.
- A node's **ancestors** are the nodes on the path from the root to it (excluding itself); its **descendants** are the nodes below it. A node and all its descendants form the **subtree rooted at** that node.
- The **depth** of a node is the number of edges on the path from the root to it; the root has depth $0$. All nodes of the same depth form a **level**.
- The **height** of a tree is the greatest depth of any node — the number of edges on the longest path from the root down to a leaf. A tree with a single node has height $0$, and by convention the empty tree has height $-1$.

::: example Reading a tree {#ex-vocabulary}
In the folder tree below, find the root, the leaves, the parent and the depth of `notes`, the height of the tree, and the subtree rooted at `school`.
::: solution
The root is `home`. The leaves — folders with nothing inside — are `music`, `homework`, `notes`, `science` and `2025`. The parent of `notes` is `maths`, and its depth is $3$: the path `home` → `school` → `maths` → `notes` has three edges. That path is as long as any, so the height of the tree is $3$. The subtree rooted at `school` contains `school`, `maths`, `homework`, `notes` and `science`; it is a tree in its own right, of height $2$.
:::
:::

::: widget graph
nodes: home@4,3; music@1,2; school@4,2; photos@7,2; maths@3,1; science@5,1; 2025@7,1; homework@2,0; notes@4,0
edges: home-music; home-school; home-photos; school-maths; school-science; photos-2025; maths-homework; maths-notes
algorithm: bfs
start: home
caption: A folder tree with nine nodes and eight edges. Step through a breadth-first search from the root: it reaches the nodes level by level — depth 0, then 1, then 2, then 3 — and the number it gives each node is its order of discovery. Count the edges on the path to each node to check its depth. Can you find a node with two different paths from home?
:::

There is one numerical fact about trees that is worth knowing by heart.

::: theorem Nodes and edges {#thm-edges}
A tree with $n \ge 1$ nodes has exactly $n - 1$ edges.
:::

::: proof
Every node except the root has exactly one parent, and there is exactly one edge joining it to that parent. Every edge joins some node to its parent, so counting edges is the same as counting nodes that have a parent: all of them except the root, $n - 1$.
:::

A tree is connected (every node can be reached from the root) and has no cycles (you can never go round in a loop following edges without retracing your steps). [[data-structures/graphs]] shows that these two properties, together with $n - 1$ edges, characterise trees among all networks.

## Binary trees

In many trees a node can have any number of children. But one kind of tree is so useful that it has its own name.

::: definition Binary tree {#def-binary-tree}
A **binary tree** is either empty, or consists of a root node together with two binary trees, its **left subtree** and its **right subtree**. Each node therefore has at most two children, and each child is either a **left child** or a **right child**.
:::

The left–right distinction matters: a root with only a left child and a root with only a right child are different binary trees. Some shapes of binary tree have names:

- a **full** binary tree is one in which every node has either $0$ or $2$ children;
- a **perfect** binary tree is full and has all its leaves at the same depth: a complete triangle;
- a **complete** binary tree has every level full except possibly the last, which is filled from the left.

A perfect tree packs as many nodes as possible into its height. Level $0$ holds one node, the root; each node has two children, so each level holds twice as many as the one above: $1, 2, 4, 8, \dots$, and level $d$ holds $2^d$ nodes.

::: theorem Height of a binary tree {#thm-binary-height}
A binary tree of height $h$ has at most $2^{h+1} - 1$ nodes. Consequently, a binary tree with $n$ nodes has height at least $\lfloor \log_2 n \rfloor$.
:::

::: proof
Level $d$ holds at most $2^d$ nodes, because each node on level $d - 1$ has at most two children. A tree of height $h$ has levels $0$ to $h$, so at most
$$
1 + 2 + 4 + \dots + 2^h = 2^{h+1} - 1
$$
nodes. For the second part: if $n \le 2^{h+1} - 1$, then $n < 2^{h+1}$, so $\log_2 n < h + 1$, and since $h$ is a whole number, $h \ge \lfloor \log_2 n \rfloor$.
:::

This is the most important fact about binary trees. A binary tree holding a million nodes *can* have height as small as $19$, since $2^{20} - 1 > 10^6$. It can also have height $999\,999$, if every node has just one child — the tree is then a linked list in disguise. The next chapter shows that the time taken by searching a binary search tree is governed by its height, so the gap between $19$ and $999\,999$ is the gap between an excellent structure and a useless one.

::: quiz
A binary tree has height $3$. Which of these could be its number of nodes? Select all that apply.
- [ ] $3$
- [x] $4$
- [x] $10$
- [x] $15$
- [ ] $16$
::: solution
Height $3$ means a longest root-to-leaf path with $3$ edges, which already needs $4$ nodes; that is the fewest. The most is $2^{3+1} - 1 = 15$, a perfect tree. Any number from $4$ to $15$ is possible.
:::
:::

## Representing trees in Python

There are several ways to store a tree, and each suits different jobs.

**Nodes with a list of children.** For a tree in which a node may have any number of children, each node is a record holding its data and a list of references to its children — a generalisation of the linked-list node.

```python
class TreeNode:
    def __init__(self, name, children=None):
        self.name = name
        self.children = children if children is not None else []
```

(The default `None`, replaced inside by a new empty list, avoids a classic trap: a default of `[]` would be one list *shared* by every node created without children.)

**Nodes with left and right references.** For a binary tree, each node has exactly two child fields, either of which may be `None`:

```python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right
```

**Nested tuples or lists.** A tree can be written as a value, `(value, left, right)` with `None` for an empty subtree: `(8, (3, None, None), (10, None, None))`. This is compact and handy for small examples and for saving trees to files.

**Arrays, for complete binary trees.** If a binary tree is complete, we can store its nodes level by level, left to right, in an ordinary list, with no references at all. The positions follow a simple rule.

::: theorem Array positions in a complete binary tree {#thm-heap-index}
If a complete binary tree is stored level by level in a list starting at index $0$, then the node at index $i$ has its left child at index $2i + 1$, its right child at $2i + 2$ (when these are less than the length of the list), and, for $i > 0$, its parent at index $\lfloor (i - 1)/2 \rfloor$.
:::

::: proof
Level $d$ occupies indices $2^d - 1$ to $2^{d+1} - 2$. Suppose the node at index $i$ is the $k$-th node of level $d$, counting from $k = 0$, so $i = 2^d - 1 + k$. The $k$ nodes to its left on level $d$ have $2k$ children, which come first on level $d + 1$; so its left child is node $2k$ of level $d+1$, at index $2^{d+1} - 1 + 2k = 2(2^d - 1 + k) + 1 = 2i + 1$, and its right child is next, at $2i + 2$. Running these formulas backwards gives the parent: both $2p + 1$ and $2p + 2$, minus one, halved and rounded down, give $p$.
:::

::: example A tree in an array {#ex-array-tree}
Store the complete binary tree with levels `A`; `B C`; `D E F G`; `H` in a list, and print each node's children and parent using [[#thm-heap-index]].
::: solution
```python
tree = ["A", "B", "C", "D", "E", "F", "G", "H"]     # a complete binary tree, level by level

def children(i):
    return [j for j in (2 * i + 1, 2 * i + 2) if j < len(tree)]

def parent(i):
    return (i - 1) // 2 if i > 0 else None

for i in range(len(tree)):
    print(tree[i], "children:", [tree[j] for j in children(i)],
          "parent:", tree[parent(i)] if parent(i) is not None else "-")
```

Output:

```text
A children: ['B', 'C'] parent: -
B children: ['D', 'E'] parent: A
C children: ['F', 'G'] parent: A
D children: ['H'] parent: B
E children: [] parent: B
F children: [] parent: C
G children: [] parent: C
H children: [] parent: D
```

`D` is at index $3$, so its children would be at $7$ and $8$; only index $7$ exists, holding `H`. Moving to a parent or a child is a single calculation, like indexing an array. This is exactly how the **binary heap** behind Python's `heapq` is stored ([[data-structures/queues#def-priority-queue]]). The method only works for complete trees: a tree with gaps would need empty slots, and a long thin tree would need an enormous, almost empty list.
:::
:::

**Parallel arrays of child indices.** Exam questions often store a binary tree in three arrays: the values, the index of each node's left child, and the index of its right child, with $-1$ for "none" — the tree version of the array-based linked list in [[data-structures/linked-lists]]. The figure uses this form, and visits every node with a stack instead of recursion.

::: widget tracer
code: values = [8, 3, 10, 1, 6, 14] | left = [1, 3, -1, -1, -1, -1] | right = [2, 4, 5, -1, -1, -1] | stack = [0] | total = 0 | while len(stack) > 0: |     i = stack.pop() |     total = total + values[i] |     if left[i] != -1: |         stack.append(left[i]) |     if right[i] != -1: |         stack.append(right[i]) | print(total)
vars: i; stack; total
caption: A binary tree in three arrays (root 8 at index 0, with children 3 and 10; 3 has children 1 and 6; 10 has a right child 14). The stack holds the nodes still to visit; each visit adds the node's value and pushes its children. Step through and write down the order in which i visits the nodes. Every node is pushed once and popped once, so the loop runs exactly six times.
:::

## Recursion on trees

Because a tree is defined in terms of smaller trees, the natural way to compute something about a tree is to compute it for the subtrees and combine the answers. This is **recursion** ([[programming-techniques/recursion]]), and trees are where it truly earns its keep: a loop can walk along a list, but there is no simple loop that walks down every branch of a tree.

::: algorithm Recursion on a binary tree {#alg-tree-recursion}
To compute a result $R$ for the binary tree rooted at `node`:
```text
FUNCTION R(node)
    IF node = null THEN
        RETURN the answer for the empty tree          // base case
    ENDIF
    a ← R(node.left)                                  // trust the recursion
    b ← R(node.right)                                 // for the two subtrees
    RETURN Combine(node.value, a, b)
ENDFUNCTION
```
For the number of nodes: the empty answer is $0$ and `Combine` is $1 + a + b$. For the sum: $0$ and `value` $+ a + b$. For the height: $-1$ and $1 + \max(a, b)$.
:::

::: example Count, sum, height and search {#ex-binary-recursion}
Write recursive functions for the number of nodes, the sum of the values and the height of a binary tree, and one that says whether a value is in the tree. Test them on the tree with root $8$; children $3$ and $10$; $3$'s children $1$ and $6$; $6$'s children $4$ and $7$; $10$'s right child $14$; and $14$'s left child $13$.
::: solution
```python
def count(node):
    if node is None:                      # an empty tree has no nodes
        return 0
    return 1 + count(node.left) + count(node.right)

def total(node):
    if node is None:
        return 0
    return node.value + total(node.left) + total(node.right)

def height(node):
    if node is None:                      # by convention the empty tree has height -1
        return -1
    return 1 + max(height(node.left), height(node.right))

def contains(node, target):
    if node is None:
        return False
    return (node.value == target
            or contains(node.left, target)
            or contains(node.right, target))

root = Node(8,
            Node(3, Node(1), Node(6, Node(4), Node(7))),
            Node(10, None, Node(14, Node(13))))
print(count(root), total(root), height(root))
print(contains(root, 6), contains(root, 5))
```

Output:

```text
9 66 3
True False
```

Each function is [[#alg-tree-recursion]] with a different base case and combining step. The height is $3$ because of the paths $8 \to 3 \to 6 \to 4$ and $8 \to 10 \to 14 \to 13$, each with three edges. `contains` stops early: `or` does not evaluate its right side if the left is already `True`, so once the target is found, the remaining subtrees are not searched. When the target is missing, though, it has to look at every node — this tree has no order to its values that would tell it where to look. Fixing that is the point of the next chapter.
:::
:::

How do we know that functions like these are right? Exactly as we know a recursive function on numbers is right: by **induction**, here on the number of nodes.

::: theorem Recursion on trees is correct and linear {#thm-tree-induction}
If the base case gives the right answer for the empty tree, and `Combine` gives the right answer for a tree whenever it is given the right answers for its two subtrees, then [[#alg-tree-recursion]] gives the right answer for every binary tree. If `Combine` takes $O(1)$ time, the whole computation takes $O(n)$ time for a tree of $n$ nodes.
:::

::: proof
*Correctness*, by induction on $n$. For $n = 0$ the tree is empty and the base case is right. Suppose the algorithm is right for all trees with fewer than $n$ nodes, and take a tree with $n \ge 1$ nodes. Its two subtrees together have $n - 1$ nodes, so each has fewer than $n$, and by the induction hypothesis the recursive calls return the right answers $a$ and $b$. `Combine` turns these into the right answer for the whole tree.

*Cost.* Each node is the root of exactly one call that reaches `Combine`, and each such call makes two further calls, which may be on empty trees. So there are $n$ calls on nodes and at most $2n$ calls on empty trees — fewer than $3n$ calls, each doing $O(1)$ work apart from its recursive calls. The total is $O(n)$.
:::

The same pattern works for trees whose nodes have any number of children: recurse on each child in turn and combine all the answers.

::: example A folder tree {#ex-general-tree}
Build the folder tree of the figure with `TreeNode`, print it as an indented outline, and compute its number of nodes, its height and its list of leaves.
::: solution
```python
def show(node, depth=0):
    print("    " * depth + node.name)
    for child in node.children:
        show(child, depth + 1)

def size(node):
    return 1 + sum(size(child) for child in node.children)

def height(node):
    if not node.children:                 # a leaf has height 0
        return 0
    return 1 + max(height(child) for child in node.children)

def leaves(node):
    if not node.children:
        return [node.name]
    result = []
    for child in node.children:
        result += leaves(child)
    return result

home = TreeNode("home", [
    TreeNode("music"),
    TreeNode("school", [
        TreeNode("maths", [TreeNode("homework"), TreeNode("notes")]),
        TreeNode("science"),
    ]),
    TreeNode("photos", [TreeNode("2025")]),
])
show(home)
print(size(home), height(home), leaves(home))
```

Output:

```text
home
    music
    school
        maths
            homework
            notes
        science
    photos
        2025
9 3 ['music', 'homework', 'notes', 'science', '2025']
```

`show` passes the depth down the tree as a parameter, so each name is indented by its depth. In a general tree the base case is a **leaf** (a node with an empty list of children) rather than an empty tree: `sum` of an empty list is $0$, so `size` needs no special case, but `max` of an empty list is an error, so `height` must check for a leaf first. The tree has $9$ nodes and, by [[#thm-edges]], $8$ edges.
:::
:::

::: warning Every recursive tree function needs its base case
Leave out the `if node is None` test and the function crashes as soon as it reaches a missing child, with `AttributeError: 'NoneType' object has no attribute 'left'`. Put the wrong value in it and every answer is wrong in a way that is easy to miss — with `return 0` for the empty tree, `height` gives $1$ for a single node instead of $0$, and every height comes out one too large. Before writing the recursive case, always ask: *what is the answer for the empty tree (or for a leaf)?* Then test the function on the empty tree, on a single node and on a tree where one side is empty.
:::

::: quiz
What does this function compute for a binary tree?

```python
def mystery(node):
    if node is None:
        return 0
    if node.left is None and node.right is None:
        return 1
    return mystery(node.left) + mystery(node.right)
```
- [ ] the number of nodes
- [x] the number of leaves
- [ ] the height
- [ ] the number of internal nodes
::: solution
It returns $1$ for a node with no children and otherwise adds up the answers for the two subtrees, without counting the node itself: it counts the **leaves**. On the tree of [[#ex-binary-recursion]] it returns $4$ (the leaves $1$, $4$, $7$ and $13$).
:::
:::

## Trees everywhere

Trees are used whenever data is **hierarchical** — whenever things contain other things, or are divided into parts.

- **File systems.** Folders contain folders and files. A path such as `home/school/maths/notes` is the path from the root to a node.
- **Web pages.** The HTML of a page is a tree of nested elements — `<html>` contains `<body>`, which contains `<h1>` and `<p>` elements ([[web-pages]]). Browsers call it the Document Object Model.
- **Expressions.** The formula $(8 - 3) \times (2 + 4)$ is a binary tree with $\times$ at the root and the two brackets as subtrees; compilers and calculators build such trees, and [[algorithms-2/tree-traversal]] evaluates them.
- **Decisions and games.** A decision tree asks a question at each internal node and gives an answer at each leaf ([[ai-and-machine-learning]]). A game tree has the current position at the root and the positions after each possible move as its children.
- **Searching and sorting.** Binary search trees ([[data-structures/binary-search-trees]]) keep data in order, and heaps ([[data-structures/queues]]) find the smallest item quickly.

::: history
Trees were studied by mathematicians long before computers. In 1847 the physicist Gustav Kirchhoff used them to analyse electrical networks, and in 1857 the English mathematician Arthur Cayley, counting the different ways of combining a mathematical operation, gave them the name "trees". In 1889 Cayley found that there are $n^{n-2}$ different trees joining $n$ labelled points. In computing, trees arrived with the first compilers and the first list-processing languages of the 1950s, which represented formulas and programs as trees; Donald Knuth's *The Art of Computer Programming* (1968) made the vocabulary used in this chapter standard.
:::

## Where this leads

The next chapter, [[data-structures/binary-search-trees]], orders the values in a binary tree so that searching follows a single path from the root, and so takes time proportional to the height. Then [[data-structures/graphs]] removes the last restriction: a graph may have cycles and several routes between two nodes, and a tree is the special case with neither. In Algorithms 2, [[algorithms-2/tree-traversal]] studies the orders in which a tree's nodes can be visited — pre-order, in-order, post-order and level order — and [[algorithms-2/divide-and-conquer]] shows that the recursion of [[#alg-tree-recursion]] is the same idea as merge sort and binary search.

::: summary
- A **tree** is empty or a **root** with disjoint **subtrees**; every node except the root has one **parent**. Nodes without children are **leaves**.
- The **depth** of a node counts the edges from the root; the **height** of a tree is the greatest depth (a single node $0$, the empty tree $-1$). A tree with $n$ nodes has $n - 1$ edges.
- In a **binary tree** each node has a left and a right subtree. Level $d$ holds at most $2^d$ nodes, so a tree of height $h$ has at most $2^{h+1} - 1$ nodes and a tree of $n$ nodes has height at least $\lfloor \log_2 n \rfloor$.
- Trees are stored as nodes with child references, as nested tuples, as parallel arrays of child indices, or — when **complete** — in a list with children at $2i + 1$ and $2i + 2$ and the parent at $\lfloor (i-1)/2 \rfloor$.
- Most tree computations are **recursive**: a base case for the empty tree (or a leaf) and a step that combines the answers for the subtrees. Induction proves them correct; each node is handled once, so they take $O(n)$ time.
:::

## Exercises

Exercises 1, 4 and 5 use this binary tree: root `K` with children `E` (left) and `P` (right); `E` has children `B` and `H`; `H` has a left child `F`; `P` has a right child `T`.

::: exercise Vocabulary {level=1}
For the tree above, give: the root; the leaves; the parent of `F`; the siblings of `B`; the depth of `F`; the height of the tree; the nodes in the subtree rooted at `E`.
::: solution
Root `K`. Leaves `B`, `F`, `T`. The parent of `F` is `H`. The sibling of `B` is `H`. `F` has depth $3$ (path `K`, `E`, `H`, `F`). The height is $3$, since no node is deeper than `F`. The subtree rooted at `E` contains `E`, `B`, `H` and `F`.
:::
:::

::: exercise Counting edges {level=1 check="39"}
A tree has $40$ nodes. How many edges does it have? (Enter the number.)
::: solution
By [[#thm-edges]], $40 - 1 = 39$: one edge from each node other than the root to its parent.
:::
:::

::: exercise As many as possible {level=1 check="31"}
What is the largest number of nodes a binary tree of height $4$ can have? (Enter the number.)
::: solution
By [[#thm-binary-height]], $2^{4+1} - 1 = 31$: levels $0$ to $4$ hold $1 + 2 + 4 + 8 + 16 = 31$ nodes in a perfect tree.
:::
:::

::: exercise Full, perfect or complete? {level=2}
Is the tree above full? Perfect? Complete? Explain each answer. Then say the smallest number of nodes you would need to add to make it complete.
::: solution
It is **not full**: `H` and `P` each have exactly one child. It is **not perfect**, since it is not full and its leaves are at depths $2$ and $3$. It is **not complete**: since there is a node on level $3$, levels $0$ to $2$ must all be full, but level $2$ holds only three of its four possible nodes (`P` has no left child). Level $3$ must also be filled from the left, with no gaps; `F` is the third position on that level (after the two possible children of `B`), and those two positions are empty.

To make it complete we must add `P`'s left child and both children of `B`: **3** nodes. The levels then hold $1$, $2$, $4$ and $3$ nodes, the last level filled from the left.
:::
:::

::: exercise Count the leaves {level=2}
Write the recursive function `count_leaves(node)` for a binary tree built from the `Node` class, and test it on the tree of [[#ex-binary-recursion]]. Then write `max_value(node)`, which returns the largest value in a **non-empty** tree. Why does `max_value` need a different base case from `count_leaves`?
::: solution
```python
def count_leaves(node):
    if node is None:
        return 0
    if node.left is None and node.right is None:
        return 1
    return count_leaves(node.left) + count_leaves(node.right)

def max_value(node):
    best = node.value
    for child in (node.left, node.right):
        if child is not None:
            best = max(best, max_value(child))
    return best

root = Node(8,
            Node(3, Node(1), Node(6, Node(4), Node(7))),
            Node(10, None, Node(14, Node(13))))
print(count_leaves(root), max_value(root))
```

Output:

```text
4 14
```

The empty tree has no largest value, so there is no sensible answer to return for `None` (unlike $0$ leaves). Instead `max_value` never calls itself on an empty subtree: it only recurses into children that exist. It is still correct by the induction of [[#thm-tree-induction]], with the single node as the smallest case.
:::
:::

::: exercise Find the bug {level=2 check="9"}
This function is meant to compute the height of a binary tree. What does it return for the tree of [[#ex-binary-recursion]], what does it actually compute, and how should it be fixed? (Enter the number it returns.)

```python
def height_bug(node):
    if node is None:
        return 0
    return 1 + height_bug(node.left) + height_bug(node.right)
```
::: solution
It returns $9$. Adding the two subtrees' answers instead of taking the larger makes it count every node: it computes the **number of nodes**, $9$, not the height, $3$. The height of a tree follows only its *longest* branch, so the step should be `1 + max(...)`; and the base case should be `-1`, so that a single node gets $1 + \max(-1, -1) = 0$:

```python
def height(node):
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))
```
:::
:::

::: exercise As short as possible {level=3 check="9"}
What is the smallest possible height of a binary tree with $1000$ nodes? Explain why a shorter tree is impossible, and describe a tree that achieves it. (Enter the height.)
::: solution
By [[#thm-binary-height]] the height is at least $\lfloor \log_2 1000 \rfloor = 9$, since $2^9 = 512 \le 1000 < 1024 = 2^{10}$. A shorter tree is impossible: height $8$ allows at most $2^9 - 1 = 511$ nodes. A **complete** binary tree with $1000$ nodes achieves height $9$: levels $0$ to $8$ are full, holding $511$ nodes, and the remaining $489$ nodes fill level $9$ from the left. In the array layout of [[#thm-heap-index]] the last node is at index $999$, whose depth is $\lfloor \log_2 1000 \rfloor = 9$.
:::
:::

::: exercise The path to a node {level=3}
Write a recursive function `path_to(node, target)` that returns the list of values on the path from the root of a binary tree down to the node holding `target`, or `None` if the target is not in the tree. Test it on the tree of [[#ex-binary-recursion]] with targets $7$, $13$ and $5$, and explain how many nodes it may have to visit.
::: solution
The path to the target from a node is: just the node, if it holds the target; otherwise the node followed by the path from whichever child's subtree contains the target.

```python
def path_to(node, target):
    """Return the list of values from node down to target, or None."""
    if node is None:
        return None
    if node.value == target:
        return [node.value]
    for child in (node.left, node.right):
        rest = path_to(child, target)
        if rest is not None:
            return [node.value] + rest
    return None

print(path_to(root, 7), path_to(root, 13), path_to(root, 5))
```

Output:

```text
[8, 3, 6, 7] [8, 10, 14, 13] None
```

In the worst case — when the target is missing, or in the last place searched — the function visits every node: $O(n)$. That is because the values in this tree are not arranged in any useful order, so there is no way to know which subtree to search. In a binary search tree the comparison with each node's value tells us which single child to go to, and the search follows one path of length at most the height ([[data-structures/binary-search-trees]]).
:::
:::
