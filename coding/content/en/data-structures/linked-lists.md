In a treasure hunt, nobody is given a list of all the hiding places. You are given the first clue, and each clue tells you where to find the next one; the last clue says "you have found the treasure". The clues can be hidden anywhere in the house, in any order — what holds the hunt together is that each one points to the next.

Now suppose the organiser wants to add an extra clue between the third and the fourth. With a printed list of hiding places, every entry after the third would have to move down a line. With the treasure hunt, she hides the new clue anywhere she likes, writes on it where the old fourth clue is, and changes the third clue to point to the new one. Two small changes, however long the hunt is.

That is the idea of a **linked list**. An array keeps its items side by side in one block of memory, so finding item $i$ is one calculation but inserting in the middle moves everything after it ([[data-structures/arrays-and-lists]]). A linked list scatters its items in memory and joins them with references, so inserting is a matter of changing two references — but finding item $i$ means following the chain from the start. In this chapter we build linked lists from nodes, traverse them, insert into them and delete from them, drawing the references before and after every change, and then weigh linked lists against arrays.

## Nodes and references

::: definition Node and linked list {#def-linked-list}
A **node** is a record with two fields: a **value** (the data) and a **next** field holding a reference to another node, or the special value `None` (in pseudocode, `null`) if there is no next node. A **singly linked list** is a chain of nodes in which each node's `next` refers to the following node and the last node's `next` is `None`. The list is reached through a reference to its first node, the **head**; an empty list has head `None`.
:::

A node is exactly the kind of record of [[data-structures/records-and-tuples]], and the `next` field is a reference of the kind that lets two Python names refer to the same list. We draw a node as a box with two compartments and the reference as an arrow:

```text
head
 │
 ▼
┌────┬───┐    ┌────┬───┐    ┌────┬───┐
│ 12 │ ●─┼──▶ │ 25 │ ●─┼──▶ │ 31 │ ╳ │
└────┴───┘    └────┴───┘    └────┴───┘
```

The `╳` stands for `None`: the end of the list. The boxes may be anywhere in memory; only the arrows give the order. In Python a node is a small class:

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value       # the data in this node
        self.next = next         # reference to the next node, or None

def show(head):
    parts = []
    node = head
    while node is not None:
        parts.append(str(node.value))
        node = node.next
    return " -> ".join(parts + ["None"])
```

`show` builds a picture of a list as text; we explain how it works in the next section. **Every program in this chapter starts with these lines**, which we do not repeat. Here is the list from the drawing, built from the back:

```python
third = Node(31)
second = Node(25, third)
head = Node(12, second)
print(head.value, head.next.value, head.next.next.value)
print(head.next.next.next)
print(show(head))
```

Output:

```text
12 25 31
None
12 -> 25 -> 31 -> None
```

`head.next.next` means "the node after the node after the head". Each `.next` follows one arrow.

## Traversing a list

To do anything with every item — print it, add it up, search for one — we **traverse** the list: start at the head and follow the `next` references until we reach `None`.

::: algorithm Traverse a linked list {#alg-traverse}
```text
PROCEDURE Traverse(head)
    node ← head
    WHILE node ≠ null
        Visit(node.value)          // print it, add it to a total, compare it...
        node ← node.next
    ENDWHILE
ENDPROCEDURE
```
:::

The variable `node` is a **current pointer**: a reference that walks along the list. It never changes the list itself; reassigning `node` only changes which node the variable refers to. This is the loop inside `show`, and inside every function below.

::: example Length, search and indexing {#ex-traverse}
Write functions that return the length of a list, the position of the first node holding a target (or $-1$), and the value at a given index.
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
    """Return the position of the first node holding target, or -1."""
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
    for _ in range(index):          # follow index references
        if node is None:
            raise IndexError("list index out of range")
        node = node.next
    if node is None:
        raise IndexError("list index out of range")
    return node.value

head = Node(12, Node(25, Node(31, Node(47))))
print(length(head), find(head, 31), find(head, 99), get(head, 3))
```

Output:

```text
4 2 -1 47
```

All three are $O(n)$ in the worst case. `length` must visit every node, because a bare chain of nodes does not know its own length (a list class can store it, as we do later). `find` is linear search ([[algorithms-1/linear-search]]). And `get(head, i)` follows $i$ references: there is no address formula, because the nodes are not side by side, so reaching item $i$ costs $O(i)$, compared with $O(1)$ in an array. Note the checks for `None`: asking for index $10$ of a four-item list must give a clear error, not an `AttributeError` from `None.next`.
:::
:::

## Inserting

Inserting a new node needs at most two references to be changed. Where the node goes decides how much work it takes to *find* the place.

**At the head.** Make a node whose `next` is the current head, and make it the new head: `head = Node(value, head)`. This takes $O(1)$ time, whatever the length of the list.

**After a given node.** If we already have a reference `node` to a node in the list, the new node goes between `node` and `node.next`:

::: algorithm Insert after a node {#alg-insert-after}
```text
PROCEDURE InsertAfter(node, value)
    new ← Node(value)
    new.next ← node.next        // 1. the new node points to the rest of the list
    node.next ← new             // 2. the old node points to the new node
ENDPROCEDURE
```
:::

Here is the list $5, 12, 25, 31$ with $28$ being inserted after $25$, one step at a time. The figure below it stops after step 1.

```text
before:   5 ──▶ 12 ──▶ 25 ──▶ 31 ──▶ ╳

step 1:   5 ──▶ 12 ──▶ 25 ──▶ 31 ──▶ ╳
                               ▲
                         28 ───┘          new.next ← node.next

step 2:   5 ──▶ 12 ──▶ 25     31 ──▶ ╳
                        │      ▲
                        └─▶ 28─┘          node.next ← new
```

::: widget graph
nodes: head@0,1; 5@1,1; 12@2,1; 25@3,1; 31@4,1; None@5,1; 28@3.5,0
edges: head>5; 5>12; 12>25; 25>31; 31>None; 28>31
caption: The list after step 1 of inserting 28 after 25. The new node already points to 31, so the rest of the list is safe; the list itself has not changed yet, because nothing points to 28. Step 2 replaces the arrow 25 → 31 by 25 → 28. Drag the nodes about: their positions on the screen (like their places in memory) do not matter, only the arrows do.
:::

::: warning Do the two steps in the right order
If the two assignments are swapped — `node.next = new` first, then `new.next = node.next` — the first line overwrites the only reference to the rest of the list. The second line then reads the *new* value of `node.next`, which is `new` itself, so the new node points to itself:

```python
def insert_after_bug(node, value):
    new = Node(value)
    node.next = new
    new.next = node.next

head = Node(12, Node(25, Node(31)))
insert_after_bug(head, 18)
print(head.value, head.next.value, head.next.next.value, head.next.next.next.value)
```

Output:

```text
12 18 18 18
```

The nodes $25$ and $31$ are lost for ever (Python's garbage collector will reclaim them), and any traversal now loops round $18$ without end — `show(head)` would never finish. The rule: **attach the new node to the rest of the list before you detach the rest from the old node.** Drawing the boxes and arrows for each step, as above, catches this mistake every time.
:::

**At position $i$.** Walk $i - 1$ steps from the head to reach the node *before* the position, then insert after it. The walk costs $O(i)$; the insertion itself is $O(1)$. Inserting at position $0$ is the special case of inserting at the head, because there is no node before it.

## Deleting

To remove a node, we make the node *before* it point to the node *after* it, so that the chain skips over it. The removed node still exists for a moment, but nothing refers to it any more, and Python reclaims its memory.

::: example Inserting and deleting {#ex-insert-delete}
Starting from $12, 25, 31$: insert $5$ at the head, insert $28$ after $25$, delete the node after the head, and then delete the head.
::: solution
```python
def insert_after(node, value):
    new = Node(value)
    new.next = node.next      # 1. the new node points to the rest of the list
    node.next = new           # 2. the old node points to the new node

def delete_after(node):
    doomed = node.next
    if doomed is not None:
        node.next = doomed.next   # skip over the doomed node

head = Node(12, Node(25, Node(31)))
head = Node(5, head)               # insert at the head: O(1)
print(show(head))
insert_after(head.next.next, 28)   # after the node holding 25
print(show(head))
delete_after(head)                 # removes 12, the node after 5
print(show(head))
head = head.next                   # delete the head: O(1)
print(show(head))
```

Output:

```text
5 -> 12 -> 25 -> 31 -> None
5 -> 12 -> 25 -> 28 -> 31 -> None
5 -> 25 -> 28 -> 31 -> None
25 -> 28 -> 31 -> None
```

Every one of these changes is $O(1)$: no other node moves, however long the list. Deleting the head is just moving the `head` reference one node along.
:::
:::

In a singly linked list, a node does not know which node comes before it. So to delete a node *by its value*, we walk along the list with a pointer to the **previous** node, and look one node ahead.

::: algorithm Delete the first node holding a value {#alg-delete}
```text
FUNCTION DeleteValue(head, target)
    IF head = null THEN
        RETURN null                       // empty list
    ENDIF
    IF head.value = target THEN
        RETURN head.next                  // the second node becomes the head
    ENDIF
    prev ← head
    WHILE prev.next ≠ null
        IF prev.next.value = target THEN
            prev.next ← prev.next.next    // skip the node after prev
            RETURN head
        ENDIF
        prev ← prev.next
    ENDWHILE
    RETURN head                           // not found: no change
ENDFUNCTION
```
The function returns the head of the list, because deleting the first node changes it.
:::

::: example Deleting by value {#ex-delete-value}
Implement [[#alg-delete]] and test it on every awkward case: a node in the middle, the head, a value that is not there, and deleting until the list is empty.
::: solution
```python
def delete_value(head, target):
    """Delete the first node holding target; return the (possibly new) head."""
    if head is None:
        return None
    if head.value == target:          # special case: deleting the head
        return head.next
    prev = head
    while prev.next is not None:
        if prev.next.value == target:
            prev.next = prev.next.next
            return head
        prev = prev.next
    return head                       # target not found: nothing changes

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

Output:

```text
4 -> 8 -> 16 -> None
8 -> 16 -> None
8 -> 16 -> None
None
```

Each test exercises a different branch of the function. Linked-list code is notorious for working on the "middle" case and failing at the ends, so a test plan for any linked-list function should always include the empty list, a one-node list, the first node and the last node ([[programming-techniques/testing-and-validation]]).
:::
:::

::: quiz
`a`, `b` and `c` refer to the three nodes of the list $a \to b \to c \to$ `None`, and `head` refers to `a`. Which single assignment removes `b` from the list?
- [ ] `b = c`
- [x] `a.next = c`
- [ ] `b.next = None`
- [ ] `head = b.next`
::: solution
The node before `b` must point past it: `a.next = c` (or `a.next = b.next`). `b = c` only changes what the variable `b` refers to; the list is untouched. `b.next = None` cuts `c` off the list, leaving $a \to b$. `head = b.next` makes `c` the head, losing `a` as well.
:::
:::

## Stacks and queues made of nodes

Because inserting and deleting at the head are both $O(1)$, a linked list makes a natural **stack**: push is "insert at the head", pop is "delete the head". Unlike an array stack ([[data-structures/stacks]]) it never fills up and never needs copying; each push creates exactly one node.

A **queue** needs one more idea. Dequeuing at the head is $O(1)$, but enqueuing at the far end would mean walking the whole list to find the last node. The cure is to keep a second reference, the **tail**, to the last node.

::: example A linked queue {#ex-linked-queue}
Implement a queue with `head` and `tail` references, so that both `enqueue` and `dequeue` are $O(1)$.
::: solution
```python
class LinkedQueue:
    """A queue of nodes: dequeue at the head, enqueue at the tail."""
    def __init__(self):
        self.head = None          # front of the queue
        self.tail = None          # rear of the queue
        self.size = 0

    def enqueue(self, value):
        new = Node(value)
        if self.tail is None:     # empty queue: the new node is both ends
            self.head = new
        else:
            self.tail.next = new
        self.tail = new
        self.size += 1

    def dequeue(self):
        if self.head is None:
            raise IndexError("dequeue from an empty queue")
        value = self.head.value
        self.head = self.head.next
        if self.head is None:     # the queue is now empty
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

Output:

```text
A B 1
C D 0 None None
```

The two `if` statements handle the moments when the queue becomes non-empty and becomes empty, which are exactly the moments when `head` and `tail` must change together. Forget the second one and, after the queue empties, `tail` still refers to the old last node; the next `enqueue` would attach the new node to that dead node, and `head` would stay `None`. Storing `size` makes `len`-style questions $O(1)$ too.
:::
:::

## Linked lists in arrays

Linked lists do not need objects. In languages without them — and in many exam questions — a linked list is stored in **arrays**: one array for the values and a parallel array of **pointers**, where a pointer is simply the index of the next item's slot, and $-1$ (or $0$ in some textbooks) means "none". A variable `start` holds the index of the first item. The order of the items in the arrays does not matter; only the pointers do.

The unused slots are chained together in the same way into a **free list**, with a variable `free` holding the index of the first unused slot. To insert, a program takes the first slot of the free list; to delete, it returns the slot to the free list. This is, in miniature, how a computer's memory manager hands out and takes back memory.

::: example Inserting into an array-based list {#ex-array-list}
The arrays below hold `Ant`, `Bee`, `Cat`, `Dog` in alphabetical order, starting at slot $1$; slots $4$ and $5$ are free. Insert `Bat` in its alphabetical place.
::: solution
```python
# a linked list stored in two parallel arrays; -1 means "no next item"
data = ["Cat", "Ant", "Dog", "Bee", "", ""]
nxt  = [2,     3,     -1,    0,     5,  -1]
start = 1                      # index of the first item
free = 4                       # first slot of the free list: 4 -> 5

def show():
    out = []
    p = start
    while p != -1:
        out.append(data[p])
        p = nxt[p]
    print(" -> ".join(out))

show()
# insert "Bat" in alphabetical order, between "Ant" (slot 1) and "Bee" (slot 3)
new = free                     # take the first free slot...
free = nxt[free]               # ...and remove it from the free list
data[new] = "Bat"
nxt[new] = nxt[1]              # Bat points where Ant pointed (to Bee)
nxt[1] = new                   # Ant now points to Bat
show()
print(data, nxt, "start =", start, "free =", free)
```

Output:

```text
Ant -> Bee -> Cat -> Dog
Ant -> Bat -> Bee -> Cat -> Dog
['Cat', 'Ant', 'Dog', 'Bee', 'Bat', ''] [2, 4, -1, 0, 3, -1] start = 1 free = 5
```

`Bat` lands in slot $4$, at the end of the arrays, yet it comes second in the list. The two pointer changes are [[#alg-insert-after]] again, in the same safe order, with indices in place of references. No item moved.
:::
:::

The figure traverses the original four-item list. The variable `p` plays the part of the current pointer, holding an index instead of a reference.

::: widget tracer
code: data = ["Cat", "Ant", "Dog", "Bee"] | nxt = [2, 3, -1, 0] | p = 1 | while p != -1: |     print(data[p]) |     p = nxt[p] | print("end")
vars: p
caption: Traversing a linked list stored in two arrays. Watch p jump 1, 3, 0, 2 and then -1: it follows the pointers, not the order of the slots, so the output comes out in alphabetical order. What would be printed if nxt[3] were changed to 2?
:::

## Doubly linked lists

In a **doubly linked list**, each node has a reference to the previous node as well as the next, and the list keeps references to both ends. A node can then be deleted in $O(1)$ time given only a reference to the node itself (its neighbours are both reachable from it), and the list can be traversed backwards. The price is an extra reference per node and twice as many references to update on every change — four instead of two when inserting in the middle. Doubly linked lists are used where items must be removed from the middle quickly: a music player's playlist, the "recently used" list of a web browser's cache, and the chain of blocks inside Python's `collections.deque` ([[data-structures/queues]]).

## Arrays or linked lists?

Here are the costs side by side, for a sequence of $n$ items. "Given the node" means the program already holds a reference to the place where the change happens.

| operation | array (Python list) | singly linked list |
|---|---|---|
| get or set item $i$ | $O(1)$ | $O(i)$ |
| insert or delete at the front | $O(n)$ | $O(1)$ |
| insert or delete at the end | $O(1)$ (amortised) | $O(1)$ insert with a tail reference; $O(n)$ delete |
| insert or delete in the middle, given the place | $O(n)$ (moving items) | $O(1)$ (changing references) |
| search for a value | $O(n)$ | $O(n)$ |
| extra memory | spare capacity | one reference per node |

::: theorem Choosing between an array and a linked list {#thm-array-vs-linked}
An array gives $O(1)$ access by position but $O(n)$ insertion and deletion away from the end. A linked list gives $O(1)$ insertion and deletion at any place the program already holds a reference to, but $O(i)$ access to position $i$. Neither can search an unsorted sequence faster than $O(n)$.
:::

::: proof
For the array: element $i$ is found by the address formula of [[data-structures/arrays-and-lists#thm-address]] in $O(1)$, and inserting or deleting at position $i$ moves the $n - i$ later elements. For the linked list: the only way to reach node $i$ is to follow $i$ references from the head, while [[#alg-insert-after]] and deleting the node after a given one change a fixed number of references and move nothing. Searching an unsorted sequence must, in the worst case, look at every item, whichever structure holds it.
:::

In practice, in Python, the built-in list wins far more often than the table suggests. Its operations run as fast machine code, its items sit side by side so the processor's cache can fetch them in bulk, while every node of a linked list is a separate Python object with its own overhead. A linked list pays off when a program makes many insertions and deletions at places it already holds references to — and, above all, as a **building block**: the chains in a hash table ([[data-structures/hash-tables]]), the nodes of a tree ([[data-structures/trees]]) and the adjacency lists of a graph ([[data-structures/graphs]]) all use the idea of this chapter.

::: history
Linked lists were invented for artificial intelligence. In 1955–56 Allen Newell, Cliff Shaw and Herbert Simon, at the RAND Corporation and Carnegie Institute of Technology, wrote the Logic Theorist, a program that proved theorems from *Principia Mathematica*. Its data — logical formulas that grew and shrank unpredictably as the proof went on — did not fit into fixed arrays, so they created the Information Processing Language (IPL), in which data was stored as lists of cells, each holding the address of the next. In 1958 John McCarthy designed LISP ("LISt Processor") around the same idea: in LISP, a program and its data are both linked lists, built from two-field cells whose parts are still called the *car* and the *cdr*.
:::

## Where this leads

The next chapter, [[data-structures/hash-tables]], uses short linked lists ("chains") to store keys that land in the same place. Then [[data-structures/trees]] lets a node have *several* next references, so that the chain branches; a tree whose nodes each have just one child is exactly a linked list. In algorithms, the two-pointer ideas of the exercises below (a slow and a fast pointer; a pointer to the previous node) reappear in contest problems ([[olympiad-problem-solving]]), and university courses use linked structures to build almost everything else ([Computer Science Atlas](/a/cs/)).

::: summary
- A **linked list** is a chain of **nodes**, each holding a value and a **next** reference; the list is reached through its **head**, and the last node's next is `None`.
- **Traversal** follows the references from the head with a current pointer; reaching item $i$ costs $O(i)$, because there is no address formula.
- Inserting or deleting at the head, or after a node you already hold, changes one or two references: $O(1)$. **Attach the new node to the rest of the list before re-pointing the old node.**
- Deleting by value walks with a pointer to the **previous** node; always test the empty list, the head, the last node and a missing value.
- A linked list makes an unbounded stack (at the head) and, with a **tail** reference, a queue with $O(1)$ enqueue and dequeue.
- Linked lists can be stored in arrays with **pointer** indices and a **free list**. Doubly linked lists add **previous** references.
- Arrays win at access by position; linked lists win at changes in the middle, and are the building block of hash tables, trees and graphs.
:::

## Exercises

The programs in these exercises use the `Node` class and `show` function from the start of the chapter.

::: exercise Building at the head {level=1}
Starting from `head = None`, a program runs `head = Node(3, head)`, then `head = Node(1, head)`, then `head = Node(4, head)`. What does `show(head)` return? What kind of structure has this program used the list as?
::: solution
Each new node is put in front of the old head, so the last one added comes first: `4 -> 1 -> 3 -> None`. Adding and (if we removed from the head) removing at the same end is a **stack**: last in, first out.
:::
:::

::: exercise Follow the pointers {level=1}
A linked list is stored in arrays with `start = 1`:

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| `data` | Kim | Ali | Sam | Jo | Max |
| `nxt` | 4 | 3 | -1 | 0 | 2 |

List the names in the order of the linked list.
::: solution
Start at slot $1$: Ali; `nxt[1]` $= 3$: Jo; `nxt[3]` $= 0$: Kim; `nxt[0]` $= 4$: Max; `nxt[4]` $= 2$: Sam; `nxt[2]` $= -1$: end. The order is Ali, Jo, Kim, Max, Sam — alphabetical, although the array is not.
:::
:::

::: exercise How many steps? {level=1 check="49"}
A singly linked list holds $100$ items. How many `next` references must be followed, starting from the head, to reach the item at index $49$ (the 50th item)? (Enter the number.)
::: solution
The head is index $0$ and each reference moves one place on, so reaching index $49$ takes $49$ steps. In an array, the same item is found with one address calculation.
:::
:::

::: exercise Counting and adding {level=2}
Write `count(head, target)`, which returns how many nodes hold `target`, using a loop, and `total(head)`, which returns the sum of the values, using recursion (the total of a list is the head's value plus the total of the rest; an empty list totals $0$). Test both on the list $3 \to 7 \to 3 \to 1 \to 3$.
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

Output:

```text
3 17
```

The recursive version follows the shape of the definition: a list is either empty or a node followed by a (shorter) list. That pattern — base case `None`, recursive case "this node plus the rest" — is the one [[data-structures/trees]] uses for trees. For very long lists the loop is safer, because each recursive call uses a frame on the call stack ([[data-structures/stacks]]).
:::
:::

::: exercise Find the bug {level=2}
This function is meant to insert a value at the **end** of a list, but `show` of the result shows that only the old last node and the new node survive. Explain why and fix it.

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
The loop moves the variable `head` itself along the list, so when the function returns `head`, it returns the **old last node**, not the first node: the caller's `head = append(head, 9)` then throws away the reference to the start of the list. For the list $1 \to 2$ the result is `2 -> 9 -> None`, and the node $1$ is lost. Use a separate current pointer and return the original head:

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

Now `show(append(Node(1, Node(2)), 9))` gives `1 -> 2 -> 9 -> None`. The function is $O(n)$ because it walks to the end; keeping a tail reference, as in [[#ex-linked-queue]], makes appending $O(1)$.
:::
:::

::: exercise Keeping a list sorted {level=2}
Write `insert_sorted(head, value)`, which inserts `value` into a list that is already in increasing order, so that it stays in order, and returns the head. Build a list by inserting $31, 12, 47, 25, 5, 50$ into an empty list.
::: solution
```python
def insert_sorted(head, value):
    new = Node(value)
    if head is None or value < head.value:    # new smallest: new head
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

Output:

```text
5 -> 12 -> 25 -> 31 -> 47 -> 50 -> None
```

The values test the three cases: a new head ($12$, then $5$), the middle ($25$) and the end ($47$, $50$). Finding the place is $O(n)$, because we must walk to it, so building a sorted list of $n$ items this way takes $O(n^2)$ time — the linked-list version of insertion sort ([[algorithms-1/insertion-sort]]). Keeping data sorted *and* quick to update needs a different shape: [[data-structures/binary-search-trees]].
:::
:::

::: exercise Reversing a list {level=3}
Write `reverse(head)`, which reverses a linked list **in place** — by turning the references round, not by creating new nodes — and returns the new head. It must take $O(n)$ time and use only a fixed number of extra variables. Explain why it is correct.
::: hint
Walk along the list with two pointers, `prev` (the part already reversed) and `node` (the next node to turn round). Before you change `node.next`, save it.
:::
::: solution
```python
def reverse(head):
    prev = None
    node = head
    while node is not None:
        following = node.next     # remember the rest of the list
        node.next = prev          # turn this node's arrow round
        prev = node               # move both pointers one step on
        node = following
    return prev                   # the old tail is the new head

head = Node(1, Node(2, Node(3, Node(4))))
print(show(reverse(head)))
print(show(reverse(None)))
```

Output:

```text
4 -> 3 -> 2 -> 1 -> None
None
```

**Invariant:** at the start of each pass, `prev` is the head of the already-reversed part (the nodes visited so far, in reverse order) and `node` is the head of the part not yet visited, in its original order. One pass moves the first unvisited node onto the front of the reversed part, which keeps the invariant true. When `node` is `None`, everything has been reversed and `prev` is the head. Saving `following` first is essential: once `node.next` is overwritten, it is the only reference to the rest of the list — the same lesson as the warning on insertion. Each node is handled once: $O(n)$ time, $O(1)$ extra memory.
:::
:::

::: exercise Going round in circles {level=3}
A bug in a program has made the last node of a list point back to an earlier node, so traversing never ends. Write `has_cycle(head)`, which returns whether the list contains a cycle, in $O(n)$ time and with only two extra references, using a **slow** pointer that moves one step at a time and a **fast** pointer that moves two. Explain why the two pointers must meet if there is a cycle.
::: solution
```python
def has_cycle(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next              # one step
        fast = fast.next.next         # two steps
        if slow is fast:              # the same node object
            return True
    return False

a = Node(1, Node(2, Node(3, Node(4, Node(5)))))
print(has_cycle(a))
a.next.next.next.next.next = a.next.next     # 5 now points back to 3
print(has_cycle(a))
```

Output:

```text
False
True
```

If there is no cycle, the fast pointer reaches `None` after about $n/2$ steps, and the function returns `False`. If there is a cycle, both pointers eventually enter it and then go round it for ever. Once both are inside, each step the fast pointer gains exactly one node on the slow one, so the distance from the fast pointer forward to the slow one, measured round the cycle, goes down by one per step; it cannot jump over $0$, so they meet within one lap of the cycle. That is $O(n)$ steps in total. We compare with `is` (the same node) rather than `==` (equal values), because different nodes may hold equal values. This is **Floyd's cycle-finding algorithm**, also called "the tortoise and the hare".
:::
:::
