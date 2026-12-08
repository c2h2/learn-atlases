Your computer's files are stored in a tree of folders. Two everyday jobs on that tree need opposite orders. To **print a table of contents** — the folder names, indented, as a file manager shows them — each folder must be listed *before* the folders inside it. To **work out how much space each folder takes up**, each folder's total can only be calculated *after* the totals of all the folders inside it are known. Both jobs visit every folder exactly once; what differs is *when*, relative to its children, each folder is dealt with.

Going through every node of a tree in a systematic order is called **traversing** the tree, and the order is called a **traversal**. In [[data-structures/trees]] and [[data-structures/binary-search-trees]] you met trees as data structures and saw that an in-order traversal lists a binary search tree in sorted order. This chapter studies traversals as algorithms: the three depth-first orders (pre-order, in-order and post-order), written recursively and then with an explicit stack; the breadth-first order (level order), which uses a queue; their cost; and one of their classic uses, **expression trees**, which show how a calculator or a compiler makes sense of a formula like $(8 - 3) \times (2 + 4)$.

## Binary trees in Python

Recall that a **binary tree** is either empty or consists of a **root** node with a **left subtree** and a **right subtree**, each of which is again a binary tree. A node with two empty subtrees is a **leaf**. This recursive description is the key to the whole chapter: since a tree is made of a root and two smaller trees, an algorithm on trees can deal with the root and call itself on the two subtrees — divide and conquer ([[algorithms-2/divide-and-conquer]]), with the problem divided for us by the shape of the tree.

In Python we represent a node as an object holding a value and references to its two children, with `None` for an empty subtree.

```python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

# the tree in the figure
root = Node(50,
            Node(30, Node(20), Node(40, Node(35), Node(45))),
            Node(70, Node(60, None, Node(65)), Node(80)))
```

The tree built here is the binary search tree drawn in the figure below. Its root is $50$; the left subtree, rooted at $30$, holds the values less than $50$; the right subtree, rooted at $70$, holds the larger ones. We will use it as the running example.

## The three depth-first traversals

A **depth-first** traversal follows one branch all the way down before backing up to try the next — the way you might explore a maze by always keeping your hand on the left wall. For a binary tree there are three natural depth-first orders, which differ only in when the root is visited.

::: definition Pre-order, in-order and post-order traversal {#def-traversals}
To traverse a non-empty binary tree (an empty tree needs nothing):

- **pre-order**: visit the root, then traverse the left subtree in pre-order, then the right subtree in pre-order;
- **in-order**: traverse the left subtree in in-order, then visit the root, then traverse the right subtree in in-order;
- **post-order**: traverse the left subtree in post-order, then the right subtree in post-order, then visit the root.

To **visit** a node means to do whatever the task requires with it: print it, add it to a list, add its size to a total.
:::

The names tell you where the root goes: *pre* (before the subtrees), *in* (between them), *post* (after them). In all three, the left subtree is traversed before the right one.

::: algorithm Depth-first traversals {#alg-dfs-traversals}
```text
PROCEDURE PreOrder(node)
    IF node ≠ null THEN
        Visit(node)
        PreOrder(node.left)
        PreOrder(node.right)
    ENDIF
ENDPROCEDURE

PROCEDURE InOrder(node)
    IF node ≠ null THEN
        InOrder(node.left)
        Visit(node)
        InOrder(node.right)
    ENDIF
ENDPROCEDURE

PROCEDURE PostOrder(node)
    IF node ≠ null THEN
        PostOrder(node.left)
        PostOrder(node.right)
        Visit(node)
    ENDIF
ENDPROCEDURE
```
:::

In Python each traversal appends the values it visits to a list `out`.

```python
def preorder(node, out):
    if node is not None:
        out.append(node.value)       # visit the node first,
        preorder(node.left, out)     # then its left subtree,
        preorder(node.right, out)    # then its right subtree

def inorder(node, out):
    if node is not None:
        inorder(node.left, out)
        out.append(node.value)       # visit between the two subtrees
        inorder(node.right, out)

def postorder(node, out):
    if node is not None:
        postorder(node.left, out)
        postorder(node.right, out)
        out.append(node.value)       # visit after both subtrees

for traversal in [preorder, inorder, postorder]:
    result = []
    traversal(root, result)
    print(f"{traversal.__name__:>9}:", result)
```

Output:

```text
 preorder: [50, 30, 20, 40, 35, 45, 70, 60, 65, 80]
  inorder: [20, 30, 35, 40, 45, 50, 60, 65, 70, 80]
postorder: [20, 35, 45, 40, 30, 65, 60, 80, 70, 50]
```

::: widget graph
nodes: 50@4,3; 30@2,2; 70@6,2; 20@1,1; 40@3,1; 60@5,1; 80@7,1; 35@2.5,0; 45@3.5,0; 65@5.5,0
edges: 50-30; 50-70; 30-20; 30-40; 40-35; 40-45; 70-60; 70-80; 60-65
algorithm: dfs
start: 50
caption: The running example as a graph, with a depth-first search from the root that always tries the left child before the right. Step through it and watch the two numbers on each node. The order in which nodes are **discovered** (the first number) is the pre-order, $50, 30, 20, 40, 35, 45, 70, 60, 65, 80$; the order in which they are **finished** — when the search backs up out of them for the last time — is the post-order, $20, 35, 45, 40, 30, 65, 60, 80, 70, 50$. The stack shown under the picture is the path from the root to the current node.
:::

::: example Tracing a pre-order traversal {#ex-preorder-trace}
Explain, call by call, how `preorder` produces $50, 30, 20, 40, 35, 45, 70, \dots$ on the example tree.
::: solution
`preorder(50)` visits $50$ and then calls `preorder` on the left subtree, rooted at $30$. That call visits $30$ and calls `preorder(20)`, which visits $20$ and makes two calls on empty subtrees, which do nothing; so it returns. Back in the call for $30$, the right subtree is next: `preorder(40)` visits $40$, then $35$ (a leaf), then $45$ (a leaf), and returns. The call for $30$ is now finished and returns to the call for $50$, which turns to its right subtree: it visits $70$, then $60$, then — since $60$ has no left child — $60$'s right child $65$, then $80$.

At every moment, the calls that have started but not finished form a path from the root down to the current node. That path is what Python's call stack holds; it is also the stack in the figure.
:::
:::

### A quick way to write down the three orders

When you need a traversal of a drawn tree quickly — in an exam, say — imagine walking round the outside of the tree, starting to the left of the root and keeping the tree on your right-hand side, so that you pass every node three times: once on its left, once underneath it, once on its right. Then:

- **pre-order** lists each node when you pass its **left** side;
- **in-order** lists each node when you pass **underneath** it;
- **post-order** lists each node when you pass its **right** side.

(For a node with an empty subtree, imagine a short stub where the missing child would be, so that you still pass under it.) Try it on the figure: walking down the left of $50$, $30$, $20$ gives the start of the pre-order; passing under $20$, then $30$, starts the in-order.

### Why the orders matter

Each traversal suits particular jobs, because of what has been visited at the moment a node is visited.

- **Pre-order** visits a node before anything below it. Use it when a node must be handled before its descendants: printing an indented table of contents, or **copying** a tree (create the new node, then copy its subtrees into it). Writing a tree out in pre-order, with markers for empty subtrees, is a standard way to save it to a file.
- **In-order** visits a node after everything to its left and before everything to its right. In a binary search tree, everything to the left of a node is smaller and everything to the right is larger, so in-order lists the values in **sorted order** — see the output above, and [[#thm-inorder-sorted]].
- **Post-order** visits a node after everything below it. Use it when a node's answer depends on its children's answers: the total size of a folder, the height of a tree, the value of an expression, or **deleting** a tree (a node can only be removed once its children have been dealt with).

::: theorem In-order traversal of a binary search tree is sorted {#thm-inorder-sorted}
In-order traversal of a binary search tree visits its values in increasing order.
:::

::: proof
By induction on the number of nodes. An empty tree gives an empty list, which is sorted. For a non-empty tree with root value $r$, in-order produces the in-order list of the left subtree, then $r$, then the in-order list of the right subtree. The subtrees are smaller binary search trees, so by the induction hypothesis each list is sorted. Every value in the left subtree is less than $r$ and every value in the right subtree is greater than $r$ (that is the binary-search-tree property). So the whole list is sorted.
:::

This gives a sorting method, **tree sort**: insert the items one by one into a binary search tree and read them out in order. With a balanced tree it takes $O(n\log n)$; if the items arrive already sorted, the tree becomes one long chain and it takes $O(n^2)$ — the same weakness as quicksort with a poor pivot, and for a closely related reason.

::: example Folder sizes in post-order {#ex-folders}
A folder tree is not binary: a folder can have any number of subfolders. Represent each folder as `(name, size of its own files in MB, list of subfolders)` and print the total size of every folder, including everything inside it.
::: solution
The total of a folder is its own size plus the totals of its subfolders, so the subfolders must be done first: post-order. For a general tree, "traverse the subtrees" means "traverse each child in turn".

```python
# each folder: (name, size of its own files in MB, list of subfolders)
school = ("School", 2, [
    ("Maths", 5, [("Homework", 12, []), ("Notes", 3, [])]),
    ("Music", 40, []),
    ("Science", 1, [("Photos", 75, []), ("Reports", 8, [])]),
])

def total_size(folder, depth=0):
    name, own, subfolders = folder
    size = own
    for sub in subfolders:
        size += total_size(sub, depth + 1)     # children first...
    print("    " * depth + f"{name}: {size} MB")  # ...then the folder itself
    return size

total_size(school)
```

Output:

```text
        Homework: 12 MB
        Notes: 3 MB
    Maths: 20 MB
    Music: 40 MB
        Photos: 75 MB
        Reports: 8 MB
    Science: 84 MB
School: 146 MB
```

Maths is $5 + 12 + 3 = 20$, Science is $1 + 75 + 8 = 84$, and School is $2 + 20 + 40 + 84 = 146$. Each line is printed after the lines of the folder's subfolders, which is exactly the post-order. Moving the `print` to before the loop (pre-order) would print each folder above its subfolders, like a file manager — but it could not print the totals, which are not yet known at that point.
:::
:::

::: quiz
Which traversal should a program use to **delete** every node of a tree, if a node may only be deleted once both of its subtrees have been deleted?
- [ ] pre-order
- [ ] in-order
- [x] post-order
- [ ] any of them
::: solution
Post-order visits a node only after both of its subtrees have been completely traversed — here, deleted. Pre-order would delete the root first and lose the references to its children; in-order would delete a node while its right subtree still hung from it.
:::
:::

## The cost of a traversal

::: theorem Cost of depth-first traversal {#thm-traversal-cost}
Each depth-first traversal of a binary tree with $n$ nodes takes $O(n)$ time (if visiting a node takes $O(1)$), and needs $O(h)$ extra memory for the recursion, where $h$ is the height of the tree.
:::

::: proof
Each node is visited exactly once, and each call does a constant amount of work apart from its two recursive calls. There is one call for each of the $n$ nodes and one for each empty subtree; a binary tree with $n$ nodes has $n + 1$ empty subtrees (each node has two child slots, and all but the root's own place are filled by the $n - 1$ other nodes, leaving $2n - (n - 1) = n + 1$ empty). So there are $2n + 1$ calls, each $O(1)$: $O(n)$ in total.

At any moment the active calls form a path from the root downwards, so at most $h + 2$ calls are active at once (counting a final call on an empty subtree), and the memory needed is $O(h)$.
:::

The height $h$ depends on the shape. For a balanced tree, $h$ is about $\log_2 n$, so the memory is tiny. For a tree that is a single chain — every node having only a right child, which is what you get by inserting sorted values into a binary search tree — $h = n - 1$, and a recursive traversal of a chain of a few thousand nodes overflows Python's recursion limit. That is one reason to know the iterative versions that follow.

## Traversal with an explicit stack

Recursion hides a stack: Python's call stack remembers, for each unfinished call, where to come back to. We can do the remembering ourselves with an ordinary list used as a stack ([[data-structures/stacks]]). This removes the recursion limit, and it shows clearly what the computer is doing.

For **pre-order**, the stack holds the roots of the subtrees still waiting to be traversed. Pop a node, visit it, and push its children — the **right child first**, so that the left child is on top and is popped next.

::: algorithm Pre-order traversal with a stack {#alg-preorder-stack}
```text
PROCEDURE PreOrderIterative(root)
    stack ← empty stack
    IF root ≠ null THEN push root onto stack ENDIF
    WHILE stack is not empty
        node ← pop from stack
        Visit(node)
        IF node.right ≠ null THEN push node.right onto stack ENDIF
        IF node.left ≠ null THEN push node.left onto stack ENDIF
    ENDWHILE
ENDPROCEDURE
```
:::

::: example Pre-order with a stack, traced {#ex-stack-trace}
Run [[#alg-preorder-stack]] on the example tree, printing the stack (bottom first) after each visit.
::: solution
```python
def preorder_stack(root):
    result = []
    stack = [root] if root else []
    while stack:
        node = stack.pop()
        result.append(node.value)
        if node.right:                 # push right first,
            stack.append(node.right)
        if node.left:                  # so that left is popped first
            stack.append(node.left)
        print(f"visit {node.value:>2}   stack: {[n.value for n in stack]}")
    return result

print(preorder_stack(root))
```

Output:

```text
visit 50   stack: [70, 30]
visit 30   stack: [70, 40, 20]
visit 20   stack: [70, 40]
visit 40   stack: [70, 45, 35]
visit 35   stack: [70, 45]
visit 45   stack: [70]
visit 70   stack: [80, 60]
visit 60   stack: [80, 65]
visit 65   stack: [80]
visit 80   stack: []
[50, 30, 20, 40, 35, 45, 70, 60, 65, 80]
```

The result is the same pre-order as the recursive version. Look at $70$: it is pushed when $50$ is visited, and waits at the bottom of the stack while the whole left subtree of $50$ is traversed above it — just as the recursive call for $50$ waits, with "now do the right subtree" still to do, while the call for $30$ runs.
:::
:::

In-order and post-order can also be done with a stack, but the bookkeeping is a little harder, because a node must stay on the stack while its left subtree is processed and be visited only afterwards ([[#exr-inorder-stack]]).

## Level-order traversal with a queue

Sometimes we want to visit a tree **level by level**: the root, then all nodes one step below it, then all nodes two steps below, and so on, each level from left to right. This is **level-order** or **breadth-first** traversal. It is not depth-first at all, and no simple rearrangement of the recursive procedures produces it. The tool it needs is a **queue** ([[data-structures/queues]]): nodes are processed in the order in which they were discovered, first in, first out.

::: algorithm Level-order traversal {#alg-level-order}
```text
PROCEDURE LevelOrder(root)
    queue ← empty queue
    IF root ≠ null THEN enqueue root ENDIF
    WHILE queue is not empty
        node ← dequeue
        Visit(node)
        IF node.left ≠ null THEN enqueue node.left ENDIF
        IF node.right ≠ null THEN enqueue node.right ENDIF
    ENDWHILE
ENDPROCEDURE
```
:::

Compare it with [[#alg-preorder-stack]]: the two are identical except that a queue replaces the stack (and so the children are added left first). That one change turns depth-first into breadth-first.

```python
from collections import deque

def level_order(root):
    result = []
    queue = deque([root]) if root else deque()
    while queue:
        node = queue.popleft()           # take from the front
        result.append(node.value)
        if node.left:
            queue.append(node.left)      # join at the back
        if node.right:
            queue.append(node.right)
        print(f"visit {node.value:>2}   queue: {[n.value for n in queue]}")
    return result

print(level_order(root))
```

Output:

```text
visit 50   queue: [30, 70]
visit 30   queue: [70, 20, 40]
visit 70   queue: [20, 40, 60, 80]
visit 20   queue: [40, 60, 80]
visit 40   queue: [60, 80, 35, 45]
visit 60   queue: [80, 35, 45, 65]
visit 80   queue: [35, 45, 65]
visit 35   queue: [45, 65]
visit 45   queue: [65]
visit 65   queue: []
[50, 30, 70, 20, 40, 60, 80, 35, 45, 65]
```

(`collections.deque` removes from the front in $O(1)$ time; `list.pop(0)` would take $O(n)$, because every other item has to move along.) The queue always holds the rest of the current level followed by the start of the next one, so the levels come out in order: $50$; then $30, 70$; then $20, 40, 60, 80$; then $35, 45, 65$.

::: widget graph
nodes: 50@4,3; 30@2,2; 70@6,2; 20@1,1; 40@3,1; 60@5,1; 80@7,1; 35@2.5,0; 45@3.5,0; 65@5.5,0
edges: 50-30; 50-70; 30-20; 30-40; 40-35; 40-45; 70-60; 70-80; 60-65
algorithm: bfs
start: 50
caption: Breadth-first search from the root of the same tree. Step through it and compare the queue shown under the picture with the program's output: nodes leave from the front of the queue in level order, $50, 30, 70, 20, 40, 60, 80, 35, 45, 65$, and the label $d$ on each node is its depth — the number of edges from the root. Then switch the algorithm to depth-first search and see the stack-based order instead.
:::

Level order takes $O(n)$ time, like the others. Its memory is the size of the queue, which can be as large as the widest level — about $n/2$ nodes for the bottom level of a full tree. Level order is used to print a tree level by level, to find the nodes nearest the root first (the shallowest leaf, for instance), and, on graphs rather than trees, it becomes **breadth-first search**, the main subject of [[algorithms-2/graph-search]].

::: quiz
For the tree with root `K`, where `K` has children `E` (left) and `M` (right), `E` has children `B` and `H`, `M` has only a right child `P`, and `P` has only a right child `R`, what is the level-order traversal?
- [x] K, E, M, B, H, P, R
- [ ] K, E, B, H, M, P, R
- [ ] B, E, H, K, M, P, R
- [ ] K, M, E, P, H, B, R
::: solution
Level $0$ is `K`; level $1$ is `E`, `M`; level $2$ is `B`, `H` (children of `E`) and `P` (child of `M`), from left to right; level $3$ is `R`. The second option is the pre-order and the third is the in-order.
:::
:::

## Expression trees

An arithmetic expression such as $(8 - 3) \times (2 + 4)$ has a natural tree structure. The last operation to be carried out, $\times$, is at the root; its two operands, $8 - 3$ and $2 + 4$, are its subtrees; and the numbers are the leaves.

```text
          *
        /   \
       -     +
      / \   / \
     8   3 2   4
```

::: definition Expression tree {#def-expression-tree}
An **expression tree** represents an arithmetic expression built from numbers (or variables) and binary operators. Each leaf holds a number or variable; each internal node holds an operator, and its left and right subtrees are the trees of its left and right operands.
:::

The tree needs no brackets and no rules about which operator binds more tightly: the shape says what is calculated first. The three depth-first traversals of the tree give three ways of writing the expression.

- **In-order** gives the ordinary **infix** form, $8 - 3 \times 2 + 4$ — but without brackets that is ambiguous (it would normally mean $8 - 6 + 4$), so when printing in-order we put brackets around every operator and its operands.
- **Pre-order** gives **prefix** (Polish) notation, `* - 8 3 + 2 4`: each operator comes before its operands.
- **Post-order** gives **postfix** notation, also called **Reverse Polish notation (RPN)**: `8 3 - 2 4 + *`, each operator after its operands.

Prefix and postfix need no brackets at all, ever: the order of the symbols alone determines the calculation.

::: example Evaluating and printing an expression tree {#ex-expression}
Build the tree for $(8 - 3) \times (2 + 4)$, print it in infix (fully bracketed), prefix and postfix, and evaluate it.
::: solution
```python
# (8 - 3) * (2 + 4) as a tree, using the Node class from above
expr = Node("*", Node("-", Node(8), Node(3)), Node("+", Node(2), Node(4)))

def evaluate(node):
    if node.left is None and node.right is None:   # a leaf holds a number
        return node.value
    a = evaluate(node.left)                         # post-order: both operands
    b = evaluate(node.right)                        # first, then the operator
    if node.value == "+":
        return a + b
    if node.value == "-":
        return a - b
    if node.value == "*":
        return a * b
    return a / b

def infix(node):
    if node.left is None and node.right is None:
        return str(node.value)
    return "(" + infix(node.left) + " " + node.value + " " + infix(node.right) + ")"

def prefix(node):
    if node.left is None and node.right is None:
        return str(node.value)
    return node.value + " " + prefix(node.left) + " " + prefix(node.right)

def postfix(node):
    if node.left is None and node.right is None:
        return str(node.value)
    return postfix(node.left) + " " + postfix(node.right) + " " + node.value

print("infix:  ", infix(expr))
print("prefix: ", prefix(expr))
print("postfix:", postfix(expr))
print("value:  ", evaluate(expr))
```

Output:

```text
infix:   ((8 - 3) * (2 + 4))
prefix:  * - 8 3 + 2 4
postfix: 8 3 - 2 4 + *
value:   30
```

`evaluate` is a post-order traversal: to apply the operator at a node, it first needs the values of both subtrees, $8 - 3 = 5$ and $2 + 4 = 6$, and only then computes $5 \times 6 = 30$. The three printing functions are the three traversals, each building a string instead of a list.
:::
:::

Postfix notation is especially convenient for computers, because it can be evaluated from left to right with a single stack: push each number; when an operator arrives, pop two numbers, apply the operator, and push the result. This is how many calculators and the "virtual machines" inside programming languages work; [[data-structures/stacks]] introduced the method.

```python
def evaluate_rpn(text):
    stack = []
    for token in text.split():
        if token in "+-*/":
            b = stack.pop()              # the right operand is on top
            a = stack.pop()
            if token == "+":
                stack.append(a + b)
            elif token == "-":
                stack.append(a - b)
            elif token == "*":
                stack.append(a * b)
            else:
                stack.append(a / b)
        else:
            stack.append(int(token))
        print(f"{token:>2}  {stack}")
    return stack.pop()

print(evaluate_rpn("8 3 - 2 4 + *"))
```

Output:

```text
 8  [8]
 3  [8, 3]
 -  [5]
 2  [5, 2]
 4  [5, 2, 4]
 +  [5, 6]
 *  [30]
30
```

The stack evaluation does in a loop what the recursive post-order `evaluate` does with the call stack: the explicit stack holds the values of the subtrees that have been finished but not yet used.

::: warning Order matters for `-` and `/`
When evaluating postfix with a stack, the **first** number popped is the **right** operand. For `8 3 -` the stack is `[8, 3]`; popping gives `b = 3` and then `a = 8`, and the answer is `a - b = 5`. Swapping them gives $-3$. The same care is needed in a tree: the left subtree is the left operand. For `+` and `*` the mistake goes unnoticed, which is exactly why tests should include `-` and `/`.
:::

::: history
The prefix notation is called "Polish" in honour of the Polish logician Jan Łukasiewicz, who introduced it in the 1920s to write logical formulas without brackets. Reverse Polish notation was proposed for computers in the 1950s — the Australian philosopher and computer scientist Charles Hamblin described its use with a stack in 1957 — and became famous through Hewlett-Packard's scientific calculators, starting with the HP-9100A in 1968 and the pocket HP-35 in 1972, whose users typed `3 ENTER 4 +`. Expression trees are at the heart of every compiler: the first stage of compiling a program turns its text into a tree (a "syntax tree"), and later stages are traversals of that tree, as [[theory-of-computation/grammars-and-bnf]] explains.
:::

## Where this leads

Traversals are the simplest tree algorithms, and every more complicated one is built on them. [[algorithms-2/graph-search]] extends the stack and queue methods of this chapter from trees to graphs, where the new difficulty is that a node can be reached in more than one way, so we must remember which nodes have been seen. Post-order computations on trees — a node's answer from its children's answers — are the simplest examples of [[algorithms-2/dynamic-programming]] on trees. And syntax trees and their traversals are the backbone of compilers, studied at university in [Computer Science Atlas: compilers](/a/cs/lesson.php?c=compilers&l=top-down-parsing).

::: summary
- A **traversal** visits every node of a tree once, in a systematic order.
- **Depth-first** orders on a binary tree: **pre-order** (root, left, right), **in-order** (left, root, right), **post-order** (left, right, root). Each is a three-line recursive procedure.
- Pre-order suits copying and printing outlines; **in-order lists a binary search tree in sorted order**; post-order suits computing a node's answer from its children's (sizes, heights, values) and deleting.
- Each traversal takes $O(n)$ time; recursion needs $O(h)$ memory, where $h$ is the height.
- An explicit **stack** replaces recursion; a **queue** instead of the stack gives **level-order** (breadth-first) traversal.
- In an **expression tree**, in-order, pre-order and post-order give infix, prefix and postfix (RPN) notation; evaluation is a post-order traversal, and postfix can be evaluated with a stack.
:::

## Exercises

The exercises use this tree: root `K` with left child `E` and right child `M`; `E` has left child `B` and right child `H`; `M` has only a right child `P`; `P` has only a right child `R`.

```text
        K
      /   \
     E     M
    / \     \
   B   H     P
              \
               R
```

::: exercise Three traversals {level=1}
Write down the pre-order, in-order and post-order traversals of the tree above.
::: solution
- Pre-order: K, E, B, H, M, P, R
- In-order: B, E, H, K, M, P, R
- Post-order: B, H, E, R, P, M, K

The in-order is alphabetical, which shows that the tree is a binary search tree of letters.
:::
:::

::: exercise Stack and queue {level=1}
Run [[#alg-preorder-stack]] and [[#alg-level-order]] on the tree above by hand. Write down the contents of the stack (bottom first) and the queue (front first) after each visit.
::: solution
Pre-order with a stack:

| visit | stack after |
|---|---|
| K | M, E |
| E | M, H, B |
| B | M, H |
| H | M |
| M | P |
| P | R |
| R | (empty) |

Level order with a queue:

| visit | queue after |
|---|---|
| K | E, M |
| E | M, B, H |
| M | B, H, P |
| B | H, P |
| H | P |
| P | R |
| R | (empty) |
:::
:::

::: exercise Which traversal? {level=1}
Which traversal would you use for each job, and why? (a) Printing the names in a binary search tree of pupils in alphabetical order. (b) Making an exact copy of a tree. (c) Working out the height of every node, where a node's height is one more than the larger of its children's heights. (d) Finding the node nearest to the root whose value is negative.
::: solution
(a) In-order: in a binary search tree it visits the values in sorted order.

(b) Pre-order: a node is created before its children, so there is a parent to attach each copied child to.

(c) Post-order: a node's height can only be computed once both children's heights are known.

(d) Level order: it visits nodes in order of their distance from the root, so the first negative value found is the nearest. A depth-first order might go deep into the left subtree first and find a far-away negative value before a nearby one on the right.
:::
:::

::: exercise An expression tree {level=2 check="15"}
Draw the expression tree for $2 \times (7 - 4) + 9$. Write it in prefix and in postfix notation, and evaluate the postfix form with a stack. (Enter the value.)
::: solution
The last operation is $+$, so it is the root. Its left operand is $2 \times (7 - 4)$, whose root is $\times$ with children $2$ and the subtree for $7 - 4$; its right operand is $9$.

```text
            +
          /   \
         *     9
        / \
       2   -
          / \
         7   4
```

Prefix (pre-order): `+ * 2 - 7 4 9`. Postfix (post-order): `2 7 4 - * 9 +`.

Stack evaluation of the postfix: push $2$, $7$, $4$; `-` pops $4$ and $7$ and pushes $7 - 4 = 3$, giving `[2, 3]`; `*` gives `[6]`; push $9$; `+` gives `[15]`. The value is $15$.
:::
:::

::: exercise Reverse Polish {level=2 check="14"}
Evaluate the postfix expression `5 1 2 + 4 * + 3 -` with a stack, showing the stack after each token, and write the expression in ordinary infix notation with brackets only where needed. (Enter the value.)
::: solution
| token | stack |
|---|---|
| 5 | [5] |
| 1 | [5, 1] |
| 2 | [5, 1, 2] |
| + | [5, 3] |
| 4 | [5, 3, 4] |
| * | [5, 12] |
| + | [17] |
| 3 | [17, 3] |
| - | [14] |

The value is $14$; `evaluate_rpn("5 1 2 + 4 * + 3 -")` from this chapter prints the same stacks and returns `14`. In infix: $5 + (1 + 2) \times 4 - 3$.
:::
:::

::: exercise Height of a tree {level=2 check="3"}
The **height** of a tree is the number of edges on the longest path from the root down to a leaf; by convention an empty tree has height $-1$ and a single node height $0$. Write a recursive function `height(node)`, say which traversal it is, and find the height of the example tree with root $50$ used in this chapter. (Enter the height.)
::: solution
```python
def height(node):
    """Number of edges on the longest path from node down to a leaf (-1 for an empty tree)."""
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))

print(height(root))
```

Output:

```text
3
```

It is a post-order traversal: a node's height is computed after its children's. The longest paths, such as $50 \to 30 \to 40 \to 35$, have $3$ edges. The convention $-1$ for an empty tree makes a leaf come out as $1 + \max(-1, -1) = 0$.
:::
:::

::: exercise Rebuilding a tree {level=3}
A binary tree with distinct letters has pre-order `C A B F D E G` and in-order `A B C D E F G`. Rebuild the tree and give its post-order. Explain why the pre-order alone would not be enough.
::: hint
The first item of the pre-order is the root. Find it in the in-order: everything to its left is in the left subtree.
:::
::: solution
The root is `C` (first in pre-order). In the in-order, `A B` come before `C`, so they form the left subtree, and `D E F G` form the right subtree. The pre-order lists the left subtree next: `A B`, with root `A`; in the in-order `A` comes before `B` with nothing before it, so `B` is `A`'s right child. The right subtree has pre-order `F D E G`, so its root is `F`; in the in-order `D E` come before `F` and `G` after it. The subtree `D E` has pre-order `D E`, so `D` is its root and `E` its right child.

```text
          C
        /   \
       A     F
        \   / \
         B D   G
            \
             E
```

Post-order: `B A E D G F C`. A short recursive program that applies these rules (`root = pre[0]`, split the in-order at the root) produces the same tree and post-order.

Pre-order alone is not enough: for example, the pre-order `X Y` fits both the tree with `Y` as the left child of `X` and the tree with `Y` as the right child. The in-order is what tells left from right.
:::
:::

::: exercise In-order with a stack {#exr-inorder-stack level=3}
Write an iterative in-order traversal that uses an explicit stack instead of recursion. Test it on the example tree with root $50$, and explain what the stack holds.
::: hint
From the current node, go left as far as possible, pushing each node on the way. Then pop a node, visit it, and move to its right child.
:::
::: solution
```python
def inorder_stack(root):
    result = []
    stack = []
    node = root
    while stack or node:
        while node:                  # go as far left as possible,
            stack.append(node)       # remembering the way back
            node = node.left
        node = stack.pop()           # the leftmost unvisited node
        result.append(node.value)
        node = node.right            # then deal with its right subtree
    return result

print(inorder_stack(root))
```

Output:

```text
[20, 30, 35, 40, 45, 50, 60, 65, 70, 80]
```

The stack holds the nodes whose left subtrees are being traversed but which have not themselves been visited yet — exactly the recursive calls of `inorder` that are waiting at the line "visit the node". When a node is popped, its whole left subtree has been visited, so it is its turn; then its right subtree is traversed in the same way. Each node is pushed and popped once, so the time is $O(n)$, and the stack never holds more than $h + 1$ nodes.
:::
:::

::: exercise Find the bug {level=2}
A student's "in-order" function prints `50 30 20 40 35 45 70 60 65 80` for the example tree. What is wrong with it, and what is the fix?

```python
def inorder(node, out):
    if node is not None:
        out.append(node.value)
        inorder(node.left, out)
        inorder(node.right, out)
```
::: solution
The node is visited *before* its left subtree, so this is pre-order, and the output is indeed the pre-order of the tree. For in-order, the visit must come between the two recursive calls:

```python
def inorder(node, out):
    if node is not None:
        inorder(node.left, out)
        out.append(node.value)
        inorder(node.right, out)
```

A good test for an in-order function on a binary search tree is that its output is sorted ([[#thm-inorder-sorted]]); the student's output, starting $50, 30, 20$, fails it at once.
:::
:::
