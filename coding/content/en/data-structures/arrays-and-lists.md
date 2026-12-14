A teacher keeps the marks of a class of thirty in a Python list, in the order of the register. Asking for the seventeenth mark, `marks[16]`, is instant, and it would be just as instant with three million marks. Adding a new pupil's mark at the end with `marks.append(15)` is also instant. But when a new pupil arrives whose name comes first in the alphabet and the teacher writes `marks.insert(0, 15)` to keep the register in order, something different happens: with three million marks, the program pauses noticeably. With thirty, nobody would notice — but the computer has just done thirty times as much work as for the append.

Why should two operations that look so similar cost such different amounts? The answer lies in how the list is laid out in the computer's memory. This chapter looks inside the structure you have used most: the **array**, and Python's version of it, the **list**. We will see how an array is stored, why finding an item by its position takes one step, why inserting near the front takes many, and how Python makes appending fast even though an array has a fixed size. Along the way we meet the two ideas that run through this whole course: separating *what* a structure does from *how* it does it, and measuring the cost of each operation as the data grows.

## Data structures and abstract data types

A program spends most of its life storing, finding and changing data. How we arrange that data decides how quickly those jobs can be done.

::: definition Data structure {#def-data-structure}
A **data structure** is a way of organising data in a computer's memory, together with the operations that create, read and change it. Arrays, lists, stacks, queues, linked lists, hash tables, trees and graphs are data structures.
:::

When you use a Python list, you think about what it does — keep items in order, give you the item at a position, let you add and remove items — and not about bytes and addresses. That description of *what* is separate from the description of *how*, and the separation is important enough to have its own name.

::: definition Abstract data type and implementation {#def-adt}
An **abstract data type** (ADT) describes a kind of data purely by its **interface**: the operations that can be carried out on it and what each one does, with no mention of how the data is stored. An **implementation** of an ADT is a concrete data structure, with code for each operation, that behaves as the interface promises.
:::

For example, the **list** ADT is a sequence of items with positions $0, 1, 2, \dots$ and operations such as "get the item at position $i$", "set the item at position $i$", "insert an item at position $i$", "remove the item at position $i$" and "how many items are there?". Python implements this ADT with a structure called a *dynamic array*, which we meet below. In [[data-structures/linked-lists]] we will implement the same ADT a completely different way, and find that some operations become faster and others slower.

Why bother keeping the two apart? Because a program written against the interface keeps working when the implementation changes. If your program only ever says "insert" and "get", someone can swap in a faster implementation later without touching the rest of your code. This is the same **abstraction** you met in [[algorithms-1/what-makes-an-algorithm]]: hide the details that the user of a piece of code does not need.

Each chapter of this course follows the same pattern: first the interface (what the structure does), then one or more implementations (how), then the cost of each operation.

## Arrays in memory

A computer's main memory is a long row of numbered cells, each holding one byte. The number of a cell is its **address**. Everything a program stores — numbers, text, lists — lives somewhere in this row.

::: definition Array {#def-array}
An **array** is a fixed number of elements of the same size, stored next to each other in one unbroken block of memory. Each element is identified by its **index**, its position counted from $0$. The number of elements is fixed when the array is created; this is why it is also called a **static** array.
:::

Suppose an array holds six whole numbers, each taking 4 bytes, and the block starts at address $2000$. Then element $0$ occupies bytes $2000$–$2003$, element $1$ occupies $2004$–$2007$, and so on:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| address | 2000 | 2004 | 2008 | 2012 | 2016 | 2020 |
| value | 12 | 25 | 31 | 47 | 52 | 60 |

Because the elements are the same size and packed together, the computer never has to search for an element: it can *calculate* where it is.

::: theorem Address of an array element {#thm-address}
If an array starts at address $b$ and each element takes $s$ bytes, then the element with index $i$ starts at address

$$
\text{address}(i) = b + i \times s .
$$ {#eq-address}

Computing this takes one multiplication and one addition, however long the array is, so reading or writing the element at a given index takes the same small amount of time for every index and every length of array.
:::

::: proof
Element $0$ starts at $b$. Each element occupies exactly $s$ bytes and the next one starts immediately after it, so each step along the array adds $s$ to the address. Element $i$ is $i$ steps along, at $b + i \times s$.
:::

This rule is the reason indices start at $0$ in Python, C, Java and most other languages: the index is simply the *offset* from the start of the array, measured in elements. The first element is $0$ elements from the start.

::: example Finding an element {#ex-address}
An array of 8-byte floating-point numbers starts at address $3000$. Where does the element with index $9$ start, and which index is stored at address $3064$?
::: solution
By [[#eq-address]], index $9$ starts at $3000 + 9 \times 8 = 3072$.

For the second question, run the rule backwards: $3064 - 3000 = 64$ bytes from the start, and $64 \div 8 = 8$, so address $3064$ is the start of the element with index $8$. (It is also the last byte of element $7$ plus one: element $7$ occupies $3056$–$3063$.)
:::
:::

What does an array *not* let you do? It cannot grow: the bytes just after the block probably belong to something else. And it has no gaps: to put a new element between two others, every element after the gap must move along one place to make room. Here is that algorithm, written in the pseudocode style used throughout this course.

::: algorithm Insert into an array {#alg-array-insert}
The array `A` has room for more elements than it holds; it currently holds `n` elements in positions $0$ to $n-1$. Insert `item` at position `index` ($0 \le$ `index` $\le n$).
```text
PROCEDURE Insert(A, n, index, item)
    i ← n
    WHILE i > index
        A[i] ← A[i - 1]        // move one element one place right
        i ← i - 1
    ENDWHILE
    A[index] ← item
    RETURN n + 1               // the new number of elements
ENDPROCEDURE
```
:::

The loop starts at the *end* and works backwards. If it started at `index` and moved forwards, the first move would overwrite `A[index + 1]` before that value had been moved on, and the value would be lost. Deleting works the other way round: every element after the deleted one moves one place *left*, working forwards from the gap.

::: example Counting the moves {#ex-insert-moves}
An array with room for six elements holds `[12, 25, 31, 47]`, so $n = 4$. How many elements move when we insert $5$ at index $0$? $28$ at index $2$? $50$ at index $4$?
::: solution
Every element from position `index` to position $n - 1$ moves one place right, which is $n - \text{index}$ elements. In Python:

```python
def insert_at(xs, n, index, item):
    """Insert item at position index of an array holding n items; return moves."""
    moves = 0
    i = n
    while i > index:
        xs[i] = xs[i - 1]       # shift one place to the right
        moves += 1
        i -= 1
    xs[index] = item
    return moves

marks = [12, 25, 31, 47, None, None]
print(insert_at(marks, 4, 0, 5), marks)
marks = [12, 25, 31, 47, None, None]
print(insert_at(marks, 4, 2, 28), marks)
marks = [12, 25, 31, 47, None, None]
print(insert_at(marks, 4, 4, 50), marks)
```

Output:

```text
4 [5, 12, 25, 31, 47, None]
2 [12, 25, 28, 31, 47, None]
0 [12, 25, 31, 47, 50, None]
```

Inserting at the front moves all $4$ elements; inserting in the middle moves $2$; inserting at the end moves none. With a million elements, inserting at the front would move a million.
:::
:::

The figure runs the program of [[#ex-insert-moves]] one line at a time. Watch the trace table: the value in each slot is copied to the slot on its right, starting from the end, and only then is the slot at `index` overwritten.

::: widget tracer
code: def insert_at(xs, n, index, item): |     """Insert item at position index of an array holding n items; return moves.""" |     moves = 0 |     i = n |     while i > index: |         xs[i] = xs[i - 1] |         moves += 1 |         i -= 1 |     xs[index] = item |     return moves | | marks = [12, 25, 31, 47, None, None] | print(insert_at(marks, 4, 0, 5), marks) | marks = [12, 25, 31, 47, None, None] | print(insert_at(marks, 4, 2, 28), marks) | marks = [12, 25, 31, 47, None, None] | print(insert_at(marks, 4, 4, 50), marks)
vars: i; xs; moves
caption: The three insertions of [[#ex-insert-moves]] (the comment on line 6 left out). Step through the first call, which inserts 5 at the front, and count how many times the line xs[i] = xs[i - 1] runs. In the Call stack panel, `marks` in the main program changes with `xs`: they are two names for the same list, so the function shifts the caller's array in place. The second call moves only two elements and the third none. Then imagine the array held 1000 values. Can you see why the loop must count downwards from n rather than upwards from index?
:::

## Python lists are dynamic arrays

Python's list looks nothing like a fixed-size block: it grows whenever you append, and its items can be of different types (`[3, "cat", 2.5]`). Underneath, though, it *is* an array, with two tricks.

The first trick handles mixed types. A Python list does not store the items themselves in its block; it stores **references** to them — the addresses of the objects, which elsewhere in memory may be numbers, strings or other lists. Every reference has the same size (8 bytes on a typical 64-bit computer), so the block is a genuine array of equal-sized elements and [[#thm-address]] still applies. This is also why two names can refer to the same list, which you met in [[python-2/lists-in-depth]]: a variable holds a reference too.

The second trick handles growth.

::: definition Dynamic array {#def-dynamic-array}
A **dynamic array** stores its elements in a static array that is usually larger than needed. Its **size** is the number of elements in use; its **capacity** is the number of slots in the block. When an element is appended and the block is full, a new, larger block is allocated, all the elements are copied across, and the old block is given back to the memory manager.
:::

Copying every element sounds expensive — and it is, for that one append. The trick is to grow by a *factor*, not by a fixed amount, so that the expensive appends become rarer and rarer as the list grows.

::: algorithm Append to a dynamic array (doubling) {#alg-append}
```text
PROCEDURE Append(item)
    IF size = capacity THEN
        bigger ← new array with 2 × capacity slots
        FOR i ← 0 TO size - 1
            bigger[i] ← slots[i]
        ENDFOR
        slots ← bigger
        capacity ← 2 × capacity
    ENDIF
    slots[size] ← item
    size ← size + 1
ENDPROCEDURE
```
:::

::: example A dynamic array in Python {#ex-dynamic-array}
Implement [[#alg-append]] as a small class that starts with capacity $1$, append the numbers $1$ to $20$, and report every time it grows and how many elements it has copied in total.
::: solution
The Python list `[None] * k` plays the part of a fixed block of $k$ slots; we never call its `append`, only index into it.

```python
class DynamicArray:
    def __init__(self):
        self.capacity = 1          # slots reserved
        self.size = 0              # slots in use
        self.slots = [None]        # the fixed-size block
        self.copies = 0            # items copied when growing

    def append(self, item):
        if self.size == self.capacity:          # full: move to a bigger block
            bigger = [None] * (2 * self.capacity)
            for i in range(self.size):
                bigger[i] = self.slots[i]
                self.copies += 1
            self.slots = bigger
            self.capacity *= 2
            print(f"grew to capacity {self.capacity:2} after copying {self.size:2} items")
        self.slots[self.size] = item
        self.size += 1

arr = DynamicArray()
for n in range(1, 21):
    arr.append(n)
print("items:", arr.size, " total copies:", arr.copies)
```

Output:

```text
grew to capacity  2 after copying  1 items
grew to capacity  4 after copying  2 items
grew to capacity  8 after copying  4 items
grew to capacity 16 after copying  8 items
grew to capacity 32 after copying 16 items
items: 20  total copies: 31
```

Only $5$ of the $20$ appends were expensive, and the total copying, $1 + 2 + 4 + 8 + 16 = 31$, is less than $2 \times 20 = 40$. The other $15$ appends each wrote one value into a free slot.
:::
:::

That pattern is not a coincidence of the numbers $1$ to $20$.

::: theorem Appending is cheap on average {#thm-amortised}
If a dynamic array doubles its capacity whenever it is full, then $n$ appends, starting from an empty array of capacity $1$, copy fewer than $2n$ elements in total. So the average cost of one append, taken over all $n$ appends, is at most a fixed number of steps, however large $n$ is.
:::

::: proof
The array grows when its size reaches $1, 2, 4, \dots$, copying that many elements each time. The last growth happens at some size $2^k$ with $2^k < n$ (the array must still be receiving an element after it grows). So the total number of copies is
$$
1 + 2 + 4 + \dots + 2^k = 2^{k+1} - 1 < 2 \times 2^k < 2n .
$$
Each append also writes its own item once, so all $n$ appends together take fewer than $2n + n = 3n$ element writes: on average fewer than $3$ per append.
:::

Spreading the cost of the rare expensive operations over all the cheap ones like this is called **amortised** analysis (from paying off a loan in instalments). We say that appending to a dynamic array takes *amortised constant time*. Any single append might be slow, but a long run of appends is fast on average. Growing by a fixed amount instead — ten more slots each time, say — does *not* have this property; Exercise 8 shows how badly it behaves.

CPython, the standard Python interpreter, does not double exactly: when a list is full it grows by about an eighth of its size plus a few slots. A smaller factor wastes less memory, and the argument above works for any factor bigger than $1$, with a different constant in place of $2$.

## The cost of list operations

To compare operations we count how the number of steps grows with $n$, the number of items, ignoring constant factors. In [[algorithms-1/comparing-algorithms]] you counted comparisons and saw that linear search grows in proportion to $n$ and binary search much more slowly. A short notation for this is used throughout computer science, and Algorithms 2 defines it precisely ([[algorithms-2/big-o-notation]]). For now:

::: definition Constant and linear time {#def-big-o}
An operation takes **constant time**, written $O(1)$, if the number of steps it needs has a fixed upper limit that does not depend on $n$. It takes **linear time**, written $O(n)$, if the number of steps is at most proportional to $n$: doubling $n$ at most doubles the work (once $n$ is large). Similarly $O(n^2)$, **quadratic time**, means the work grows at most in proportion to $n^2$, and $O(\log n)$ in proportion to $\log_2 n$.
:::

With [[#thm-address]] and [[#thm-amortised]] we can now explain the cost of every common list operation. Here $n$ is `len(xs)`.

| operation | Python | cost | why |
|---|---|---|---|
| get or set by index | `xs[i]`, `xs[i] = v` | $O(1)$ | one address calculation |
| length | `len(xs)` | $O(1)$ | the size is stored, not counted |
| append at the end | `xs.append(v)` | $O(1)$ amortised | [[#thm-amortised]] |
| remove from the end | `xs.pop()` | $O(1)$ | nothing needs to move |
| insert at position $i$ | `xs.insert(i, v)` | $O(n - i)$, so $O(n)$ | every later element moves right |
| remove at position $i$ | `xs.pop(i)`, `del xs[i]` | $O(n - i)$, so $O(n)$ | every later element moves left |
| search by value | `v in xs`, `xs.index(v)`, `xs.remove(v)` | $O(n)$ | linear search |
| copy or slice | `xs[a:b]`, `xs.copy()` | $O(\text{length of the result})$ | every element is copied |

Two rows deserve a closer look. `xs.insert(0, v)` and `xs.pop(0)` are the slowest positions of all, because *every* element moves. And `v in xs` hides a whole loop: it is a linear search ([[algorithms-1/linear-search]]), written as two characters.

::: warning One line can be a whole loop
It is tempting to judge a program's speed by counting its lines. But `xs.insert(0, v)`, `xs.pop(0)`, `v in xs`, `xs.remove(v)`, `xs.index(v)`, `min(xs)` and `xs.count(v)` all look at up to every element of the list. Put one of them inside a loop over the list and a program that looks linear does $O(n^2)$ work. If you need to add and remove at *both* ends, use a `collections.deque` ([[data-structures/queues]]); if you need fast membership tests, use a set ([[data-structures/hash-tables]]).
:::

The difference is dramatic once $n$ is large. Building a list of $n$ items by appending copies fewer than $2n$ elements in total. Building the same list by inserting each new item at the front moves $0 + 1 + 2 + \dots + (n-1) = \frac{n(n-1)}{2}$ elements, because the $k$-th insertion moves the $k - 1$ items already there.

::: widget plot
f: 2*x; x*(x-1)/2
x: 0, 60
labels: appending: at most $2n$ copies; inserting at the front: $n(n-1)/2$ moves
caption: Elements moved while building a list of n items, by appending (lower line) and by inserting each new item at the front (curve). Hover over n = 10, 20, 40, 60. When n doubles, how does each total change? At n = 60 the front-inserting method already does about 15 times as much work; at n = 1 000 000 it would be about 250 000 times as much.
:::

::: example Reversing a list two ways {#ex-reverse}
Both functions below return the items of `xs` in reverse order. Count the element moves each makes for a list of length $n$, and say which is better.

```python
def reverse_a(xs):
    out = []
    for item in xs:
        out.insert(0, item)
    return out

def reverse_b(xs):
    out = []
    for i in range(len(xs) - 1, -1, -1):
        out.append(xs[i])
    return out

print(reverse_a([1, 2, 3, 4]), reverse_b([1, 2, 3, 4]))
```
::: solution
Output:

```text
[4, 3, 2, 1] [4, 3, 2, 1]
```

They give the same answer. `reverse_a` inserts each item at the front of `out`; when `out` already holds $k$ items, that moves $k$ of them, so the total is $0 + 1 + \dots + (n-1) = n(n-1)/2$ moves: $O(n^2)$. `reverse_b` reads `xs` from the back with indexing, $O(1)$ each, and appends, amortised $O(1)$ each: $O(n)$ altogether. For a list of a million items, `reverse_a` moves about $5 \times 10^{11}$ elements and `reverse_b` about $2 \times 10^{6}$. (Python's own `xs[::-1]` and `reversed(xs)` work like `reverse_b`.)
:::
:::

::: quiz
`xs` is a Python list holding a million numbers. Which **one** of these operations takes time proportional to the length of the list?
- [ ] `xs[500000]`
- [ ] `xs.append(7)`
- [x] `xs.insert(0, 7)`
- [ ] `xs.pop()`
::: solution
`xs.insert(0, 7)` must move all million references one place to the right to free position $0$. Indexing is one address calculation, appending is amortised $O(1)$, and `pop()` with no argument removes the *last* item, so nothing moves.
:::
:::

## Two-dimensional arrays

Many kinds of data come as a grid: a seating plan, a spreadsheet, a game board, the pixels of an image, the marks of every pupil in every test. A **two-dimensional array** stores such a grid, with each element identified by two indices, a row and a column.

In Python we build one as a **list of lists**: a list of rows, each row itself a list. `grid[r]` is row `r`, and `grid[r][c]` is the element in row `r`, column `c`.

::: example Row totals and column maxima {#ex-2d}
Three pupils each sat four tests. Print each pupil's total, and the best mark in each test.
::: solution
Row totals need a loop over the columns *inside* a loop over the rows; column maxima swap the two loops.

```python
# test scores: one row per student, one column per test
scores = [
    [14, 17, 12, 19],
    [9, 11, 15, 13],
    [20, 18, 16, 17],
]
for row in range(len(scores)):
    total = 0
    for col in range(len(scores[row])):
        total += scores[row][col]
    print("student", row, "total", total)

for col in range(4):
    best = scores[0][col]
    for row in range(1, 3):
        if scores[row][col] > best:
            best = scores[row][col]
    print("test", col, "best", best)
```

Output:

```text
student 0 total 62
student 1 total 48
student 2 total 71
test 0 best 20
test 1 best 18
test 2 best 16
test 3 best 19
```

Each loop pair visits all $3 \times 4 = 12$ elements once. For a grid with $r$ rows and $c$ columns the work is $O(rc)$, proportional to the number of elements.
:::
:::

In languages such as C, a two-dimensional array is one block of memory, and the rows are laid out one after another: row $0$, then row $1$, and so on. This is called **row-major order**. Element $[r][c]$ of a grid with $C$ columns is then the $(r \times C + c)$-th element of the block, so its address is

$$
b + (r \times C + c) \times s ,
$$ {#eq-address-2d}

once again a calculation that takes the same time for every element. Python's list of lists is different: the outer list holds references to separate row lists, which may be anywhere in memory and may even have different lengths. Indexing is still $O(1)$ — two address calculations instead of one — but the rows are separate objects. That has a surprising consequence.

::: warning The repeated-row trap
`[[0] * 3] * 3` looks like a $3 \times 3$ grid of zeros, but it is a list holding **three references to the same row**:

```python
board = [["."] * 3] * 3      # looks like a 3 x 3 grid...
board[0][0] = "X"
for row in board:
    print(" ".join(row))
print(board[0] is board[1])
```

Output:

```text
X . .
X . .
X . .
True
```

Changing "row 0" changed every row, because there is only one. Build each row separately: `board = [["."] * 3 for _ in range(3)]` creates three different lists, and the same assignment then changes only the top-left square. (The inner `["."] * 3` is safe, because strings and numbers cannot be changed in place.)
:::

::: quiz
A C program stores a grid of 2-byte numbers with 10 rows and 6 columns in row-major order, starting at address $500$. At which address does element $[2][3]$ start?
- [ ] $515$
- [x] $530$
- [ ] $564$
- [ ] $512$
::: solution
Element $[2][3]$ is preceded by two full rows of $6$ elements and $3$ more elements: $2 \times 6 + 3 = 15$ elements. Each takes $2$ bytes, so it starts at $500 + 15 \times 2 = 530$. The answer $515$ forgets to multiply by the element size; $564$ swaps the roles of rows and columns, $500 + (3 \times 10 + 2) \times 2$; $512$ ignores the column index and the element size.
:::
:::

## Choosing between arrays and lists

Python's built-in list is a dynamic array, and for most purposes it is exactly what you want. But other languages, and Python's own libraries, offer static arrays too, and it is worth knowing when each fits.

- A **static array** (in C, Java, or Python's `array` module and NumPy) stores the values themselves, not references, all of one type. It uses much less memory, and it is the natural choice when the size is known in advance: the 64 squares of a chess board, the 256 possible values of a byte, a $1920 \times 1080$ image. It cannot grow.
- A **dynamic array** (Python's `list`, Java's `ArrayList`, C++'s `vector`) can grow at the end in amortised $O(1)$ time, at the price of some unused capacity and the occasional copy.
- **Neither** is good at inserting or deleting near the front or in the middle of a long sequence. When a program needs that often, a different structure helps: a deque for both ends ([[data-structures/queues]]), a linked list for frequent changes in the middle ([[data-structures/linked-lists]]), or a balanced search tree to keep items in order ([[data-structures/binary-search-trees]]).

::: example Choosing a structure {#ex-choose}
For each task, say whether a Python list is a good fit, and why. (a) Storing the daily maximum temperatures for a year and working out the average for each month. (b) A text editor's buffer of lines, where the user inserts and deletes lines anywhere in a file of 100 000 lines. (c) The high-score table of a game, the top ten scores in order.
::: solution
(a) Good fit: $365$ values, read by index (day $d$ is `temps[d]`) and summed in slices; no insertion in the middle. A static array would do just as well.

(b) Poor fit if the file is long and edits are frequent: each insertion near the top of the file moves up to $100\,000$ references. Real editors use structures designed for this, such as a *gap buffer* (an array with a movable empty gap at the cursor) or a tree of pieces. For a short file, a list is fine — $O(n)$ only hurts when $n$ is large.

(c) Good fit: with only ten items, inserting a new score in the right place moves at most ten references, which is negligible. Big-O describes how cost *grows*; for a structure that never grows, constant factors and simplicity matter more.
:::
:::

::: history
The idea of storing a program's data in numbered memory cells, alongside the program itself, was set out in John von Neumann's 1945 report on the EDVAC computer, and arrays follow directly from it: a run of consecutive cells, reached by adding an offset to a starting address. FORTRAN, the first widely used high-level language, was released by John Backus's team at IBM in 1957, and its `DIMENSION` statement let programmers declare arrays of one, two or three dimensions by name, with the compiler working out the addresses. FORTRAN counted from $1$; C, designed by Dennis Ritchie at Bell Labs in the early 1970s, counted from $0$, making the index exactly the offset of [[#eq-address]], and most languages since, Python included, have followed C.
:::

## Where this leads

Every structure in this course is built from the two ingredients of this chapter: **arrays**, which give $O(1)$ access by position, and **references**, which let one piece of data point to another. The next chapter, [[data-structures/records-and-tuples]], groups several values into one record. [[data-structures/stacks]] and [[data-structures/queues]] restrict a list to adding and removing at its ends, where an array is fast. [[data-structures/linked-lists]] replaces the single block with separate nodes joined by references, which makes insertion cheap but indexing slow, and [[data-structures/hash-tables]] uses the array's $O(1)$ indexing to find items by *name* rather than by position. The careful version of the step counting used here is [[algorithms-2/big-o-notation]].

::: summary
- A **data structure** organises data in memory; an **abstract data type** describes only its operations (its interface), and an **implementation** says how they are carried out.
- An **array** is a fixed-size block of equal-sized elements; element $i$ is at address $b + i \times s$, so indexing takes $O(1)$ time. Indices start at $0$ because the index is the offset.
- Inserting or deleting at position $i$ in an array of $n$ elements moves $n - i$ elements: $O(n)$. Work backwards when shifting right, forwards when shifting left.
- A Python list is a **dynamic array** of references with spare **capacity**; growing by a constant *factor* makes appending **amortised** $O(1)$ (fewer than $2n$ copies for $n$ appends).
- `insert(0, v)`, `pop(0)`, `in`, `remove`, `index` and `count` on a list are all $O(n)$ — a single line can hide a loop.
- Two-dimensional arrays are lists of lists in Python (`grid[r][c]`) and one row-major block in C (address $b + (rC + c)s$). Build rows separately: `[[0] * 3] * 3` repeats one row.
:::

## Exercises

::: exercise Where is it? {level=1 check="4096"}
An array of 8-byte numbers starts at address $4000$. At which address does the element with index $12$ start? (Enter the address.)
::: solution
By [[#eq-address]]: $4000 + 12 \times 8 = 4000 + 96 = 4096$.
:::
:::

::: exercise Predict the output {level=1}
What does this program print?

```python
xs = [4, 8, 15]
xs.append(16)
xs.insert(1, 23)
xs.pop(0)
print(xs, len(xs), xs[-1])
```
::: solution
After `append`: `[4, 8, 15, 16]`. After `insert(1, 23)`: `[4, 23, 8, 15, 16]`. `pop(0)` removes the `4`: `[23, 8, 15, 16]`. The program prints

```text
[23, 8, 15, 16] 4 16
```

`xs[-1]` is the last element.
:::
:::

::: exercise How many moves? {level=1 check="7"}
An array holds $10$ elements in positions $0$ to $9$, and has a spare slot at the end. How many elements must move to insert a new element at index $3$? (Enter the number of moves.)
::: solution
The elements in positions $3, 4, \dots, 9$ each move one place right: $10 - 3 = 7$ moves. Then the new element is written into position $3$.
:::
:::

::: exercise Deleting from an array {level=2}
Write a function `delete_at(xs, n, index)` that removes the element at position `index` from an array `xs` holding `n` elements, by shifting later elements left, sets the freed last slot to `None`, and returns the number of moves. Test it by deleting index $1$ from `[12, 25, 28, 31, 47, None]` with $n = 5$. In which direction must the loop run, and why?
::: solution
```python
def delete_at(xs, n, index):
    """Remove the item at index from an array holding n items; return moves."""
    moves = 0
    for i in range(index, n - 1):
        xs[i] = xs[i + 1]          # shift one place to the left
        moves += 1
    xs[n - 1] = None               # the last slot is now free
    return moves

arr = [12, 25, 28, 31, 47, None]
print(delete_at(arr, 5, 1), arr)
```

Output:

```text
3 [12, 28, 31, 47, None, None]
```

The loop must run **forwards**, from the gap towards the end: each step copies the element on the right into the slot on the left, and that slot's old value is either the deleted one or has already been copied. Running backwards would copy `47` into every slot from the end down to the gap. The number of moves is $n - 1 - \text{index}$.
:::
:::

::: exercise A grid in memory {level=2 check="1060"}
A C program stores a grid of 2-byte numbers with $5$ rows and $8$ columns in row-major order, starting at address $1000$. At which address does element $[3][6]$ start? (Enter the address.)
::: solution
Before element $[3][6]$ come $3$ complete rows of $8$ and then $6$ more elements: $3 \times 8 + 6 = 30$ elements. By [[#eq-address-2d]] the address is $1000 + 30 \times 2 = 1060$.
:::
:::

::: exercise Find the bug {level=2}
This program should print the total of each row of the grid, `14` and `25`, but it prints `4` and `11`. Explain the bug and fix it.

```python
grid = [
    [3, 1, 4, 1, 5],
    [9, 2, 6, 5, 3],
]
for row in range(len(grid)):
    total = 0
    for col in range(len(grid)):
        total += grid[row][col]
    print(total)
```
::: solution
`len(grid)` is the number of **rows**, $2$, so the inner loop only visits columns $0$ and $1$: $3 + 1 = 4$ and $9 + 2 = 11$. The number of columns in row `row` is `len(grid[row])`. Fix:

```python
    for col in range(len(grid[row])):
```

Now it prints `14` and `25`. The bug shows only because the grid is not square; on a square grid the wrong length happens to be right, and the bug stays hidden. This is why test data should include non-square grids.
:::
:::

::: exercise Inserting at the front {level=2 check="499500"}
A program builds a list of $1000$ items by calling `xs.insert(0, item)` for each new item, starting from an empty list. How many element moves does this make in total? (Enter the number.)
::: solution
When the list holds $k$ items, inserting at the front moves all $k$. The list holds $0, 1, 2, \dots, 999$ items before the successive insertions, so the total is
$$
0 + 1 + \dots + 999 = \frac{999 \times 1000}{2} = 499\,500 .
$$
Appending instead would have copied fewer than $2000$ elements altogether ([[#thm-amortised]]).
:::
:::

::: exercise Growing by a fixed amount {level=3 check="450"}
A dynamic array starts with capacity $10$, and when it is full it grows by **ten** slots (instead of doubling), copying every element into the new block. How many elements are copied in total during $100$ appends to an empty array? Then explain why growing by a fixed amount makes $n$ appends cost $O(n^2)$, while doubling makes them cost $O(n)$. (Enter the number of copies for 100 appends.)
::: hint
The array is full, and grows, when its size reaches $10, 20, 30, \dots$. Does it grow when it reaches $100$?
:::
::: solution
The array grows when an append arrives and the size is $10, 20, \dots, 90$, copying that many elements. (After the $100$th append the size is $100$ and the array is full, but it only grows when a $101$st element arrives.) Total:
$$
10 + 20 + \dots + 90 = 10 \times (1 + 2 + \dots + 9) = 10 \times 45 = 450 .
$$
A simulation agrees:

```python
def copies_fixed_step(n, start=10, step=10):
    cap, size, copies = start, 0, 0
    for _ in range(n):
        if size == cap:
            copies += size
            cap += step
        size += 1
    return copies

def copies_doubling(n, start=10):
    cap, size, copies = start, 0, 0
    for _ in range(n):
        if size == cap:
            copies += size
            cap *= 2
        size += 1
    return copies

for n in [100, 1000, 10000]:
    print(n, copies_fixed_step(n), copies_doubling(n))
```

Output:

```text
100 450 150
1000 49500 1270
10000 4995000 10230
```

With a fixed step of $10$, $n$ appends cause about $n/10$ growths, copying $10, 20, \dots$ up to about $n$ elements; the sum of about $n/10$ terms averaging about $n/2$ is about $n^2/20$, which is $O(n^2)$ — multiplying $n$ by $10$ multiplies the copying by $100$, as the table shows. With doubling, the copies form the series $10 + 20 + 40 + \dots$, whose total is less than twice its last term, and the last term is less than $n$: $O(n)$ altogether.
:::
:::

::: exercise Removing zeros {level=3}
`xs.remove(0)` deletes the first `0` in a list. A function that removes every zero by calling `xs.remove(0)` while `0 in xs` takes $O(n^2)$ time on a long list with many zeros. Explain why, then write a function `remove_zeros(xs)` that removes all the zeros from `xs` in place in $O(n)$ time, keeping the other items in their order. Test it on `[0, 7, 0, 0, 3, 9, 0, 4]`.
::: hint
Walk through the list once, keeping a second index `keep` that marks where the next non-zero item should go.
:::
::: solution
Each `0 in xs` is a linear search and each `xs.remove(0)` searches and then shifts the rest of the list left: both are $O(n)$. If there are about $n/2$ zeros, that is about $n/2$ operations of $O(n)$ each, so $O(n^2)$ in total.

The fast version copies each non-zero item to the front part of the list in one pass, then cuts off the tail once:

```python
def remove_zeros(xs):
    keep = 0                      # next free position for a kept item
    for i in range(len(xs)):
        if xs[i] != 0:
            xs[keep] = xs[i]
            keep += 1
    del xs[keep:]                 # drop the leftover tail in one go

data = [0, 7, 0, 0, 3, 9, 0, 4]
remove_zeros(data)
print(data)
```

Output:

```text
[7, 3, 9, 4]
```

Why it is correct: at the start of each pass of the loop, positions `0` to `keep - 1` hold exactly the non-zero items among `xs[0]` to `xs[i - 1]`, in their original order. Copying `xs[i]` to position `keep` cannot destroy an item we still need, because `keep` $\le$ `i`. Each element is looked at once and copied at most once, and deleting the tail removes items from the *end*, where nothing needs to move, so the whole function is $O(n)$.
:::
:::
