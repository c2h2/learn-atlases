A games website keeps a leaderboard of a million players' scores. Every few seconds a new score arrives and must be added; players constantly ask "what is my rank?" and "who is just above me?", and the front page shows the top ten. Which structure should hold the scores?

The structures so far each fail somewhere. A **sorted list** can be searched with binary search in about $20$ steps ([[algorithms-1/binary-search]]), but adding a new score means shifting up to a million items along to make room ([[data-structures/arrays-and-lists]]). A **hash table** adds and finds a key in about one step ([[data-structures/hash-tables]]), but it scatters the keys deliberately, so it has no idea which score is just above yours. A **linked list** can insert anywhere cheaply once it has found the place, but finding the place takes a walk through the whole list ([[data-structures/linked-lists]]).

A **binary search tree** combines the strengths of the first and the third. It is a binary tree ([[data-structures/trees]]) whose values are arranged so that a search can always tell which way to go — left for smaller, right for larger — just as binary search does. Adding a value means following one path down and hanging a new leaf at the bottom; nothing else moves. In this chapter we search, insert and delete in binary search trees, prove that an in-order traversal reads their values in sorted order, and see why everything depends on the **shape** of the tree.

## The binary search tree property

::: definition Binary search tree {#def-bst}
A **binary search tree** (BST) is a binary tree in which every node holds a **key**, and for every node $x$:

- every key in the **left** subtree of $x$ is **less than** the key of $x$, and
- every key in the **right** subtree of $x$ is **greater than** the key of $x$.
:::

In this chapter keys are distinct; a key that is already present is not inserted again. (Programs that must store repeated keys keep a count in each node, or send equal keys consistently to one side.) Each node may also carry other data — a player's name alongside the score — exactly as a dictionary stores a value with each key.

Notice that the property is about whole **subtrees**, not just the two children. It is not enough for a node's left child to be smaller: its left child's right child, and every other node down that side, must be smaller too.

Here is the binary search tree we will use throughout the chapter. It was made by inserting the keys $50, 30, 70, 20, 40, 60, 80, 35, 45, 65$ in that order, as we shall see.

::: widget graph
nodes: 50@5,3; 30@2.5,2; 70@7.5,2; 20@1.5,1; 40@3.5,1; 60@6.5,1; 80@8.5,1; 35@3,0; 45@4,0; 65@7,0
edges: 50-30; 50-70; 30-20; 30-40; 70-60; 70-80; 40-35; 40-45; 60-65
caption: The running example. Check the property at the root: everything on the left (20, 30, 35, 40, 45) is less than 50, and everything on the right (60, 65, 70, 80) is greater. Check it again at 30 and at 70. Now trace a search for 45 with your finger — 50, then left to 30, right to 40, right to 45 — and a search for 55, which ends by stepping off the tree to the left of 60.
:::

::: warning Checking only the children is not enough
A common mistake — in exam answers and in code — is to check the property node by node against just its two children. The tree with root $50$, left child $30$ and right child $70$, in which $30$ has a right child $60$, passes that check at every node ($30 < 50$, $70 > 50$, $60 > 30$), but it is **not** a binary search tree: $60$ is in the left subtree of $50$ yet larger than $50$. A search for $60$ would go right at the root and never find it. A correct check must pass down the range of values each subtree is allowed to hold (Exercise 8).
:::

## Searching

To find a key, start at the root and compare. If the key is equal, we have found it. If it is smaller, it can only be in the left subtree — everything on the right is larger than the root, and so larger than the key — so we go left. If it is larger, we go right. If we step off the tree onto an empty subtree, the key is not there.

::: algorithm Search a binary search tree {#alg-bst-search}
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

The programs in this chapter share a small module: a `Node` class with `key`, `left` and `right`, the recursive `insert` of the next section, an in-order traversal and `height` from [[data-structures/trees]], and this `search`, which also counts the nodes it compares with.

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

::: example Searching the example tree {#ex-bst-search}
How many keys does a search compare with when looking for $45$, $65$, $50$ and $55$ in the example tree?
::: solution
Building the tree (with `insert`, below) and searching:

```python
root = None
for key in [50, 30, 70, 20, 40, 60, 80, 35, 45, 65]:
    root = insert(root, key)
print(inorder(root, []))
print(height(root))
for key in [45, 65, 50, 55]:
    print(key, search(root, key))
```

Output:

```text
[20, 30, 35, 40, 45, 50, 60, 65, 70, 80]
3
45 (True, 4)
65 (True, 4)
50 (True, 1)
55 (False, 3)
```

$45$: compare with $50$ (go left), $30$ (go right), $40$ (go right), $45$ — found after $4$ comparisons. $65$: $50$, $70$, $60$, $65$ — also $4$. $50$ is the root: $1$. $55$: $50$ (go right), $70$ (go left), $60$ (go left), and $60$ has no left child, so $55$ is not in the tree: $3$ comparisons. No search can take more than $4$, one more than the height of the tree.
:::
:::

::: theorem Cost of searching {#thm-bst-cost}
A search in a binary search tree of height $h$ compares the key with at most $h + 1$ nodes, so it takes $O(h)$ time.
:::

::: proof
Each comparison either finds the key or moves one level down the tree. The nodes compared with therefore lie on a single path starting at the root, with at most one node on each of the levels $0, 1, \dots, h$.
:::

Searching a binary search tree is binary search with the halves built into the tree. In binary search on a sorted list, each comparison with the middle item throws away half of what is left. In a BST, each comparison throws away a whole subtree. If the tree is well balanced, each subtree holds about half of the keys below its parent, and the two methods behave the same. The figure lets you compare: it runs binary search on the sorted list of the tree's keys.

::: widget searcher
list: 20; 30; 35; 40; 45; 50; 60; 65; 70; 80
target: 65
method: binary
caption: Binary search for 65 in the sorted list of the example tree's keys. It looks at 45, then 65 — two checks — while the tree search needed four. Try other targets, such as 35 and 80, and count the checks for each method. The tree is not perfectly balanced (it was not built with the middle key at the root), so its searches can be a little longer; a perfectly balanced tree would match binary search exactly.
:::

## Inserting

Inserting a key is a search for it that is allowed to fail. If the key is not in the tree, the search ends by stepping off the tree onto an empty subtree — and that is exactly where the key belongs, because every comparison on the way sent it to the correct side. We put a new leaf there.

::: algorithm Insert into a binary search tree {#alg-bst-insert}
```text
FUNCTION Insert(node, key)            // returns the root of the updated subtree
    IF node = null THEN
        RETURN new Node(key)          // the empty place where key belongs
    ENDIF
    IF key < node.key THEN
        node.left ← Insert(node.left, key)
    ELSE IF key > node.key THEN
        node.right ← Insert(node.right, key)
    ENDIF                             // key = node.key: already present
    RETURN node
ENDFUNCTION
```
:::

In Python:

```python
def insert(node, key):
    """Insert key into the tree rooted at node; return the root."""
    if node is None:
        return Node(key)                    # an empty place: the new leaf
    if key < node.key:
        node.left = insert(node.left, key)
    elif key > node.key:
        node.right = insert(node.right, key)
    return node                             # equal keys: already present
```

The function returns the root of the subtree it was given, and the caller stores the result: `node.left = insert(node.left, key)`. At most one of these assignments actually changes anything — the one at the bottom, where `node.left` or `node.right` was `None` and now refers to the new leaf — but writing every level the same way keeps the code short, and it is why the very first insertion, into an empty tree, works too: `root = insert(None, 50)` returns the new root.

::: example Building the example tree {#ex-bst-build}
Insert $50, 30, 70, 20, 40, 60, 80, 35, 45, 65$ into an empty tree, describing where each key goes.
::: solution
$50$ becomes the root. $30 < 50$: left child of $50$. $70 > 50$: right child of $50$. $20$: left of $50$, left of $30$. $40$: left of $50$, right of $30$. $60$: right of $50$, left of $70$. $80$: right, right. $35$: left of $50$, right of $30$, left of $40$. $45$: left, right, right of $40$. $65$: right of $50$, left of $70$, right of $60$.

Each insertion follows one path from the root and adds one leaf; existing nodes never move. The result is the tree in the figure, of height $3$.
:::
:::

::: quiz
A binary search tree is built by inserting $15, 9, 20, 4, 12, 17, 25, 10$ in that order. How many keys does a search for $10$ compare with?
- [ ] $2$
- [ ] $3$
- [x] $4$
- [ ] $8$
::: solution
$10$ was inserted at the end of the path $15 \to 9 \to 12$ (left at $15$, right at $9$, left at $12$), so a search compares with $15$, $9$, $12$ and then finds $10$: four comparisons. Running `search` on the tree gives `(True, 4)`.
:::
:::

## Reading the keys in order

Where is the smallest key? Every key in a left subtree is smaller than its root, so the smallest key is found by going left from the root for as long as possible; the largest by going right. And there is an easy way to list *all* the keys in increasing order.

::: definition In-order traversal {#def-inorder}
An **in-order traversal** of a binary tree visits, for each node, first the whole of its left subtree (in order), then the node itself, then the whole of its right subtree (in order).
:::

```python
def inorder(node, out):
    if node is not None:
        inorder(node.left, out)
        out.append(node.key)
        inorder(node.right, out)
    return out
```

The first line of output in [[#ex-bst-search]] was this traversal: `[20, 30, 35, 40, 45, 50, 60, 65, 70, 80]`.

::: theorem In-order traversal is sorted {#thm-bst-inorder}
An in-order traversal of a binary search tree lists its keys in increasing order, in $O(n)$ time.
:::

::: proof
By induction on the number of nodes $n$. An empty tree gives an empty list, which is sorted. For a tree with $n \ge 1$ nodes and root key $r$, the traversal lists the left subtree, then $r$, then the right subtree. The subtrees are smaller binary search trees, so by the induction hypothesis each of their lists is sorted. Every key in the first list is less than $r$, and every key in the last list is greater than $r$, by the BST property. So the whole list is sorted. The traversal visits each node once and does $O(1)$ work there, so it is $O(n)$, by the argument of [[data-structures/trees#thm-tree-induction]].
:::

This gives a sorting method, **tree sort**: insert all the items into a binary search tree, then read them out in order. Its speed depends on the height of the tree, which is the subject of the last part of this chapter. [[algorithms-2/tree-traversal]] studies the in-order traversal and its relatives, pre-order and post-order, in depth.

## Deleting

Deleting a key starts with a search for its node. What happens next depends on how many children that node has.

1. **No children (a leaf).** Remove it: its parent's reference becomes `None`.
2. **One child.** Remove the node and let its only child take its place: the parent now refers directly to the child. The child's whole subtree moves up one level, and it is still on the correct side of every ancestor.
3. **Two children.** We cannot simply remove the node, because its parent has room for only one of the two subtrees. Instead, find its **in-order successor** — the smallest key in its right subtree, reached by going right once and then left as far as possible. Copy the successor's key into the node, and then delete the successor from the right subtree. The successor has no left child (otherwise it would not be the smallest), so deleting it is case 1 or case 2.

Why is case 3 correct? The successor is the next key after the deleted one in sorted order. Putting it in the deleted key's place keeps everything in the left subtree smaller (they were smaller than the deleted key, which is smaller than the successor) and everything remaining in the right subtree larger (the successor was the smallest key there).

::: example Deleting in all three cases {#ex-bst-delete}
From the example tree, delete $30$ (two children), then $20$ (a leaf), then $60$ (one child), then the root $50$. Show the keys in order after each step.
::: solution
```python
def delete(node, key):
    """Delete key from the tree rooted at node; return the new root."""
    if node is None:
        return None                              # key not found
    if key < node.key:
        node.left = delete(node.left, key)
    elif key > node.key:
        node.right = delete(node.right, key)
    else:                                        # this is the node to delete
        if node.left is None:                    # cases 1 and 2: at most one child
            return node.right
        if node.right is None:
            return node.left
        successor = node.right                   # case 3: two children
        while successor.left is not None:        # smallest key in the right subtree
            successor = successor.left
        node.key = successor.key                 # copy it up...
        node.right = delete(node.right, successor.key)   # ...and delete it below
    return node

root = None
for key in [50, 30, 70, 20, 40, 60, 80, 35, 45, 65]:
    root = insert(root, key)
root = delete(root, 30)          # two children: replaced by 35
print(inorder(root, []), root.left.key)
root = delete(root, 20)          # a leaf
print(inorder(root, []))
root = delete(root, 60)          # one child (65)
print(inorder(root, []), root.right.left.key)
root = delete(root, 50)          # the root, two children: replaced by 65
print(inorder(root, []), root.key, height(root))
```

Output:

```text
[20, 35, 40, 45, 50, 60, 65, 70, 80] 35
[35, 40, 45, 50, 60, 65, 70, 80]
[35, 40, 45, 50, 65, 70, 80] 65
[35, 40, 45, 65, 70, 80] 65 3
```

Deleting $30$: its right subtree is rooted at $40$, and going left from there reaches $35$, the successor. $35$ is copied into the node that held $30$, and the leaf $35$ is deleted from below. Deleting $20$, a leaf, just removes it. Deleting $60$, which has one child $65$, lets $65$ move up to become the left child of $70$. Deleting the root $50$: the successor is the smallest key on the right, $65$, which becomes the new root. The in-order lists stay sorted throughout, as they must.

Notice the neat handling of cases 1 and 2: `if node.left is None: return node.right` returns the right child for a node with only a right child, and `None` for a leaf — the same line covers both.
:::
:::

::: quiz
In the example tree (before any deletions), which key would replace $50$ if the root were deleted?
- [ ] $45$, the largest key in the left subtree
- [x] $60$, the smallest key in the right subtree
- [ ] $70$, the root's right child
- [ ] $65$, the right child of $60$
::: solution
The in-order successor of $50$ is the smallest key in its right subtree: go right to $70$, then left as far as possible, to $60$ (which has no left child). $60$ is copied into the root and the node $60$ is deleted, letting $65$ move up. Using $45$, the in-order **predecessor**, would also be correct — it is the mirror-image method — but it is not what [[#ex-bst-delete]] does. In that example $60$ had already been deleted, so the successor was $65$.
:::
:::

## Shape decides speed

Every operation in this chapter — search, insert, delete — walks one path down the tree, so each takes $O(h)$ time, where $h$ is the height. How big is $h$?

::: theorem Best and worst shapes {#thm-bst-shapes}
A binary search tree with $n$ keys has height at least $\lfloor \log_2 n \rfloor$ and at most $n - 1$. Both are possible: the height is $n - 1$ when the keys are inserted in increasing (or decreasing) order, and it can be made $\lfloor \log_2 n \rfloor$ by inserting the middle key first.
:::

::: proof
The lower bound holds for every binary tree ([[data-structures/trees#thm-binary-height]]). The upper bound holds because a tree of height $h$ has a path of $h + 1$ nodes, so $h + 1 \le n$. If the keys arrive in increasing order, each new key is larger than every key already present, so the insertion goes right at every node and becomes the right child of the previous key: the tree is a single chain of height $n - 1$. Inserting the middle key first, then recursively the middles of the two halves, puts half of the remaining keys on each side at every level, which gives the minimum height (Exercise 9).
:::

So searching a binary search tree costs between $O(\log n)$ and $O(n)$, depending on the order in which the keys arrived. In the worst case a binary search tree is a linked list with extra pointers, and no better. And the worst case is not exotic: sorted data, such as usernames arriving in alphabetical order from a file, or scores that keep increasing, produces it.

::: example Sorted versus random insertion {#ex-heights}
Insert the keys $1$ to $1000$ into a binary search tree in increasing order, and separately in a random order. Compare the heights.
::: solution
A tree of height $999$ would make the recursive `insert` call itself $999$ times — close to Python's recursion limit ([[data-structures/stacks]]) — so this program inserts with a loop instead, and measures the height level by level.

```python
import random

class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert_iterative(root, key):
    """Insert without recursion, so that very tall trees cause no error."""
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
    """Height computed level by level, again without recursion."""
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

print("sorted order:  height", height(in_order))
print("random order:  height", height(shuffled))
```

Output:

```text
sorted order:  height 999
random order:  height 21
```

In sorted order the tree is a chain, and the last insertion walked past all $999$ earlier keys; building it took about $n^2/2 \approx 500\,000$ comparisons. In random order the height is $21$, a little more than twice the minimum of $\lfloor \log_2 1000 \rfloor = 9$. (A different seed gives a slightly different height.) Random insertion orders produce reasonably bushy trees: on average a key's depth is about $1.39 \log_2 n$, so typical searches take $O(\log n)$ steps.
:::
:::

The figure shows how differently the two extremes grow.

::: widget plot
f: x - 1; ln(x)/ln(2)
x: 1, 64
labels: height when keys arrive in sorted order: $n-1$; smallest possible height: about $\log_2 n$
caption: The height of a binary search tree with n keys, at worst (a chain, straight line) and at best (about log₂ n, the curve). At n = 64 the chain has height 63 but a balanced tree only 6. Searching, inserting and deleting all take time proportional to the height, so the gap between the lines is the gap between a slow structure and a fast one — and it widens without limit as n grows.
:::

## Balanced trees

The cure is to stop leaving the shape to chance. A **self-balancing** binary search tree checks, after every insertion and deletion, whether some part of the tree has become too lopsided, and if so repairs it with **rotations**: small local rearrangements of two or three nodes and their subtrees that change the shape but keep the in-order sequence of keys, and so keep the BST property.

The first such tree, the **AVL tree**, requires that at every node the heights of the two subtrees differ by at most one. This guarantees a height of less than $1.45 \log_2 n$, so search, insertion and deletion are all $O(\log n)$ **in the worst case**, whatever order the keys arrive in. **Red–black trees**, which allow slightly more imbalance in exchange for fewer rotations, are used inside the sorted maps of many standard libraries, including C++'s `std::map` and `std::set` ([[olympiad-problem-solving/from-python-to-cpp]]) and Java's `TreeMap`. Databases keep their indexes in **B-trees**, whose nodes have hundreds of children each, so that a tree holding a billion keys is only four or five levels deep — four or five reads from a disk ([[databases-and-sql]]). Building a balanced tree is beyond this course; using one is not, and knowing that it exists is what matters.

Python's built-in types include no search tree. For data that must stay sorted while it changes, programmers use the `bisect` module on a sorted list (fine for thousands of items, since `insert` moves references very quickly), or a third-party package such as `sortedcontainers`.

| | sorted list | hash table (`dict`) | balanced BST |
|---|---|---|---|
| find a key | $O(\log n)$ | $O(1)$ average | $O(\log n)$ |
| insert or delete | $O(n)$ | $O(1)$ average | $O(\log n)$ |
| smallest or largest key | $O(1)$ | $O(n)$ | $O(\log n)$ |
| all keys in order | $O(n)$ | $O(n \log n)$ (must sort) | $O(n)$ |
| keys between two values | $O(\log n + k)$ | $O(n)$ | $O(\log n + k)$ |

(Here $k$ is the number of keys reported.) The leaderboard of the introduction needs fast insertion *and* order — ranks, neighbours, a top ten — which is exactly the column on the right.

::: history
The binary search tree was discovered independently by several people around 1960, among them P. F. Windley in England and A. D. Booth and A. J. T. Colin, while Thomas Hibbard published an analysis including deletion in 1962. The same year, the Soviet mathematicians Georgy Adelson-Velsky and Evgenii Landis published the first self-balancing search tree, now named the AVL tree after their initials. Rudolf Bayer's "symmetric binary B-trees" of 1972 were recast by Leonidas Guibas and Robert Sedgewick in 1978 as **red–black trees** — the colours, it is said, were chosen because those were the colours their printer could produce best.
:::

## Where this leads

The in-order traversal of this chapter has two siblings, pre-order and post-order, studied with their uses in [[algorithms-2/tree-traversal]]; that chapter also shows how to traverse a tree with an explicit stack instead of recursion. The comparison between tree sort and quicksort in [[algorithms-2/quicksort]] is closer than it looks: both split the keys around a chosen value, and both are slow when the data arrives sorted. The next chapter, [[data-structures/graphs]], drops the rules that make a structure a tree, and asks how to store networks in which anything can be connected to anything.

::: summary
- In a **binary search tree**, every key in a node's left subtree is smaller and every key in its right subtree is larger — the whole subtree, not just the child.
- **Search** compares and goes left or right, following one path: $O(h)$ for a tree of height $h$. **Insertion** is a failed search that hangs a new leaf where the search fell off.
- An **in-order traversal** (left, node, right) lists the keys in increasing order; the smallest key is found by going left as far as possible.
- **Deletion** has three cases: a leaf is removed; a node with one child is replaced by the child; a node with two children takes its **in-order successor's** key, and the successor is deleted below.
- The height is between $\lfloor \log_2 n \rfloor$ and $n - 1$. Keys inserted in sorted order give a chain, $O(n)$ per operation; random orders give $O(\log n)$ on average.
- **Self-balancing** trees (AVL, red–black) use rotations to guarantee $O(\log n)$ in the worst case; they keep data sorted *and* quick to change, which neither sorted lists nor hash tables can do.
:::

## Exercises

The programs in these exercises use the `Node` class, `insert`, `search`, `inorder` and `height` from this chapter.

::: exercise Is it a binary search tree? {level=1}
For each tree, say whether it is a binary search tree, and if not, which key breaks the property. (a) Root $8$; left child $3$ with children $1$ and $6$; right child $10$ with right child $14$. (b) Root $8$; left child $3$ with children $1$ and $9$; right child $10$. (c) Root $8$; left child $3$; right child $10$ with left child $7$.
::: solution
(a) Yes: every key on the left of $8$ ($1, 3, 6$) is smaller, every key on the right ($10, 14$) is larger, and the same holds at $3$ and $10$. (b) No: $9$ is in the left subtree of $8$ but larger than $8$ — although it is correctly on the right of its parent $3$. (c) No: $7$ is in the right subtree of $8$ but smaller than $8$.
:::
:::

::: exercise Build and search {level=1 check="4"}
Insert $15, 9, 20, 4, 12, 17, 25, 10$ in that order into an empty binary search tree. Draw the tree, give its height, and count the keys a search for $10$ compares with. (Enter the number of comparisons.)
::: solution
$15$ is the root; $9$ goes left, $20$ right; $4$ is left of $9$, $12$ right of $9$; $17$ is left of $20$, $25$ right of $20$; $10$ is left of $12$. The height is $3$ (path $15, 9, 12, 10$). A search for $10$ compares with $15$, $9$, $12$ and $10$: **4** comparisons. Running the code:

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

::: exercise In order {level=1}
Without running any code, write down the in-order traversal of the tree from Exercise 2, and of the example tree after deleting $50$ in [[#ex-bst-delete]]. What do you notice?
::: solution
Exercise 2: $4, 9, 10, 12, 15, 17, 20, 25$. The tree after the deletions: $35, 40, 45, 65, 70, 80$. Both are in increasing order, as [[#thm-bst-inorder]] promises for any binary search tree. To write it down by hand, you do not even need to trace the tree: just list its keys in order.
:::
:::

::: exercise Deleting by hand {level=2}
Starting from the tree of Exercise 2, delete $9$, then $20$, then $25$. Describe each step, saying which case of deletion applies, and give the final tree.
::: solution
Delete $9$: it has two children ($4$ and $12$). Its in-order successor is the smallest key in its right subtree: go to $12$, then left to $10$, which has no left child. Copy $10$ into the node, and delete the leaf $10$ from below. Now $10$ has children $4$ and $12$.

Delete $20$: two children ($17$ and $25$). Successor: the smallest key in the right subtree, which is $25$ itself (it has no left child). Copy $25$ up and delete the leaf $25$. Now the root's right child is $25$ with left child $17$.

Delete $25$: now it has one child, $17$, which moves up to take its place.

Final tree: root $15$; left child $10$ with children $4$ and $12$; right child $17$. In order: $4, 10, 12, 15, 17$.
:::
:::

::: exercise Smallest key and range counting {level=2 check="5"}
Write `minimum(node)`, which returns the smallest key of a non-empty BST with a loop, and a recursive `count_between(node, lo, hi)`, which counts the keys $k$ with $\text{lo} \le k \le \text{hi}$ and does **not** visit subtrees that cannot contain such keys. How many keys of the example tree lie between $33$ and $62$? (Enter the count.)
::: solution
```python
def count_between(node, lo, hi):
    """How many keys k in the tree have lo <= k <= hi?"""
    if node is None:
        return 0
    if node.key < lo:                      # everything on the left is too small
        return count_between(node.right, lo, hi)
    if node.key > hi:                      # everything on the right is too big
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

Output:

```text
20 5
```

The keys are $35, 40, 45, 50, 60$: **5**. When a node's key is below the range, its whole left subtree is too small and is skipped; at $30$, for example, the function never visits $20$. In a balanced tree this counts the keys in a range in $O(\log n + k)$ time, where $k$ is the answer.
:::
:::

::: exercise Find the bug {level=2}
This insertion function builds a tree from $50, 30, 70, 20$, but the in-order traversal of the result is only `[50]`. Explain why and fix it.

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
When the recursion reaches an empty subtree, it creates the new node and **returns** it — but the caller ignores the returned value, so the new node is never attached to its parent and is lost. `node.left` stays `None`. Store the result, as in [[#alg-bst-insert]]:

```python
    if key < node.key:
        node.left = insert_bug(node.left, key)
    else:
        node.right = insert_bug(node.right, key)
```

Passing `node.left` to a function passes the reference it holds (here `None`), not the field itself, so the function cannot change the field; only the assignment in the caller can. (The original also sends equal keys to the right, which inserts duplicates; the version in this chapter ignores them.)
:::
:::

::: exercise Orders that make a chain {level=2 check="4"}
The keys $1$, $2$ and $3$ can be inserted into an empty BST in $6$ different orders. For how many of these orders is the result a chain of height $2$? (Enter the number.)
::: solution
The tree has height $1$ (balanced) only if $2$ is inserted first: the orders $2, 1, 3$ and $2, 3, 1$. In the other $4$ orders — $1,2,3$; $1,3,2$; $3,1,2$; $3,2,1$ — the first key is $1$ or $3$, and the other two both go to the same side, forming a chain. A program that tries all six orders with `itertools.permutations` agrees: **4** of the $6$ give height $2$. With more keys, the fraction of orders that give a badly unbalanced tree becomes tiny — but sorted input is one of them.
:::
:::

::: exercise Checking the property properly {level=3}
Write `is_bst(node)`, which returns whether a binary tree is a binary search tree, in $O(n)$ time. Show that the "check each node against its children" method is wrong by running both on the tree with root $50$, left child $30$ (whose right child is $60$) and right child $70$.
::: hint
Pass down to each subtree the range of keys it is allowed to hold. Going left from a node with key $k$ sets the upper limit to $k$; going right sets the lower limit to $k$.
:::
::: solution
```python
def is_bst_naive(node):
    """Checks only each node against its own children: NOT enough."""
    if node is None:
        return True
    if node.left is not None and node.left.key >= node.key:
        return False
    if node.right is not None and node.right.key <= node.key:
        return False
    return is_bst_naive(node.left) and is_bst_naive(node.right)

def is_bst(node, low=None, high=None):
    """Every key must lie strictly between low and high (None = no limit)."""
    if node is None:
        return True
    if (low is not None and node.key <= low) or (high is not None and node.key >= high):
        return False
    return is_bst(node.left, low, node.key) and is_bst(node.right, node.key, high)

tricky = Node(50, Node(30, None, Node(60)), Node(70))
print(is_bst_naive(tricky), is_bst(tricky))
```

Output:

```text
True False
```

When `is_bst` reaches $60$, it has gone left from $50$ (so `high` is $50$) and right from $30$ (so `low` is $30$); $60$ is not below $50$, so it returns `False`. Each node is visited once with $O(1)$ work, so it is $O(n)$. An alternative is to do an in-order traversal and check that the list is increasing, using [[#thm-bst-inorder]] — this works because the converse is also true: a binary tree whose in-order traversal is strictly increasing is a BST.
:::
:::

::: exercise A perfectly balanced tree {level=3 check="9"}
Write a recursive function `build_balanced(keys)` that builds a binary search tree of minimum height from a **sorted** list of keys, by making the middle key the root and building the two halves the same way. Check its height for $7$, $10$ and $1000$ keys. What is the height for $1000$ keys? (Enter it.)
::: solution
```python
def build_balanced(keys, lo=0, hi=None):
    """Build a BST of minimum height from the sorted list keys[lo:hi]."""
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
    print(n, "keys: height", height(root))
```

Output:

```text
7 keys: height 2
10 keys: height 3
1000 keys: height 9
```

Each call puts the middle key at the root, so its two subtrees hold sizes that differ by at most one: the keys are split as evenly as possible at every level, and the height is $\lfloor \log_2 n \rfloor$ — $2$, $3$ and **9**, the minimum allowed by [[data-structures/trees#thm-binary-height]]. The tree is a BST because the keys left of the middle are smaller and those right of it are larger. Passing `lo` and `hi` instead of slicing the list avoids copying, so the whole build takes $O(n)$ time. This is the best shape for a tree that will be searched but not changed; trees that change need self-balancing.
:::
:::
