Thirty pupils in a computer room all press **Print** within a minute of each other, and there is one printer. The printer cannot print thirty documents at once, so the computer that controls it keeps a list of jobs waiting. Which job should print next? Nobody would accept the answer "the one sent most recently" — that is what a stack would do, and the first pupil to press Print might never get her pages. The fair answer is the one we use in every shop and bus stop: **first come, first served**.

A collection that hands its items back in the order they arrived is a **queue**. Queues are everywhere in computing: print jobs, keys pressed faster than a program can read them, messages waiting to be sent across a network, players waiting to join an online game, tasks waiting for a turn on the processor. In this chapter we define the queue, see why a Python list makes a poor one, build queues in a fixed-size array — first a simple version with a flaw, then the **circular queue** that fixes it — meet Python's `collections.deque`, and finish with the **priority queue**, in which urgency, not arrival time, decides who goes next.

## The queue abstract data type

::: definition Queue {#def-queue}
A **queue** is a collection in which items are added at one end, the **rear** (or back), and removed from the other end, the **front**. Its operations are:

- `enqueue(x)`: add `x` at the rear;
- `dequeue()`: remove the item at the front and return it;
- `peek()` (or `front()`): return the item at the front without removing it;
- `is_empty()` and `size()`.

The item removed by `dequeue` is always the one that has been in the queue longest, so a queue is **first in, first out** (**FIFO**).
:::

As with a stack ([[data-structures/stacks#def-stack]]), dequeuing from an empty queue is **underflow**, and enqueuing onto a full queue of fixed size is **overflow**.

The only difference from a stack is *which end* items leave from, but it changes everything about the order. If the items $A, B, C$ go in, a stack gives them back as $C, B, A$ and a queue as $A, B, C$. A stack reverses; a queue preserves order.

::: example A queue and a stack side by side {#ex-queue-ops}
Starting with an empty queue, carry out `enqueue(3)`, `enqueue(8)`, `enqueue(1)`, `dequeue()`, `enqueue(6)`, `dequeue()`, `dequeue()`. Compare with the same operations on a stack (push for enqueue, pop for dequeue).
::: solution
We write the queue front first, on the left.

| operation | queue afterwards | returns | stack afterwards | returns |
|---|---|---|---|---|
| add 3 | 3 | | 3 | |
| add 8 | 3 8 | | 3 8 | |
| add 1 | 3 8 1 | | 3 8 1 | |
| remove | 8 1 | 3 | 3 8 | 1 |
| add 6 | 8 1 6 | | 3 8 6 | |
| remove | 1 6 | 8 | 3 8 | 6 |
| remove | 6 | 1 | 3 | 8 |

The queue returns $3, 8, 1$ — the order they went in — and keeps $6$. The stack returns $1, 6, 8$ and keeps $3$, the very first item, which is still at the bottom.
:::
:::

In the figure the same items go into a stack and a queue at once. Add a few, then remove a few, and compare which item comes out of each.

::: widget stackqueue
kind: both
values: A; B; C; D; E; F
capacity: 6
caption: Add puts the next letter into both the stack (left) and the queue (right); remove takes one item out of each. After adding A, B, C and removing once, which letter has left each structure? The stack always gives back the newest item, the queue the oldest.
:::

## Why a list is a poor queue

A Python list makes an excellent stack, but not a queue. We can enqueue with `append`, at the end, in amortised $O(1)$ time. But then the front is position $0$, and `items.pop(0)` must move every remaining item one place to the left to close the gap ([[data-structures/arrays-and-lists]]): $O(n)$. If the queue usually holds $n$ items, serving $n$ customers costs $O(n^2)$ moves. The other way round — `insert(0, x)` to enqueue and `pop()` to dequeue — just moves the slow operation to the other end.

The cure is to stop moving items altogether. Instead of shifting the queue along the array every time someone leaves, we let the **front** move: we remember the index of the front item, and when it is dequeued, we simply add one to that index.

## A linear queue in an array

::: algorithm Linear queue with front and rear pointers {#alg-linear-queue}
The array `data` has `capacity` slots. `front` starts at $0$ and `rear` at $-1$; the queue holds `data[front]` to `data[rear]`, and it is empty when `front > rear`.
```text
PROCEDURE Enqueue(item)
    IF rear = capacity - 1 THEN
        OUTPUT "Queue full"
    ELSE
        rear ← rear + 1
        data[rear] ← item
    ENDIF
ENDPROCEDURE

FUNCTION Dequeue()
    IF front > rear THEN
        OUTPUT "Queue empty"
        RETURN null
    ELSE
        item ← data[front]
        front ← front + 1
        RETURN item
    ENDIF
ENDFUNCTION
```
:::

Both operations are $O(1)$: nothing moves. But this queue has a serious flaw, which the next example exposes.

::: example The linear queue runs out of room {#ex-linear-queue}
Implement [[#alg-linear-queue]] with capacity $4$. Enqueue $A, B, C, D$, dequeue twice, then try to enqueue $E$.
::: solution
```python
class LinearQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.front = 0              # index of the front item
        self.rear = -1              # index of the rear item

    def enqueue(self, item):
        if self.rear == len(self.data) - 1:
            print("full: cannot add", item)
            return
        self.rear += 1
        self.data[self.rear] = item

    def dequeue(self):
        if self.front > self.rear:
            print("empty")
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

Output:

```text
A B
full: cannot add E
front = 2 rear = 3 ['A', 'B', 'C', 'D']
```

The queue holds only two items, $C$ and $D$, but it reports that it is full. Both pointers only ever move *forwards*, so once `rear` reaches the end of the array, the two slots freed at the front can never be used again. A linear queue of capacity $4$ can accept only four items in its whole life.
:::
:::

One fix is to shuffle all the items back to the start of the array whenever the rear reaches the end, but that brings back the $O(n)$ moves we were trying to avoid. The better fix is to let the rear **wrap around** to the start of the array.

## Circular queues

Imagine the array bent round into a ring, so that the slot after the last one is slot $0$ again. The queue occupies a stretch of consecutive slots around the ring, which may pass the end of the array and continue at the start. As items are added and removed, the occupied stretch travels round and round the ring, and every slot gets reused.

::: definition Circular queue {#def-circular-queue}
A **circular queue** (or **ring buffer**) is a queue stored in an array of fixed capacity $c$ in which the position after index $c - 1$ is index $0$. Moving a pointer one step forward is done with the remainder operator:
$$
\text{next}(i) = (i + 1) \bmod c .
$$
:::

There are several ways to keep track of the queue. A clear one is to store `front`, the index of the front item, and `count`, the number of items. Then the first free slot, where the next item goes, is $k$ steps after the front, where $k$ is the count.

::: theorem Where the rear is {#thm-rear}
In a circular queue of capacity $c$ whose front item is at index $f$ and which holds $k$ items ($0 \le k \le c$), the items are at indices
$$
f,\ (f+1) \bmod c,\ \dots,\ (f + k - 1) \bmod c ,
$$
and if $k < c$ the next item to be enqueued goes at index $(f + k) \bmod c$. The queue is empty when $k = 0$ and full when $k = c$.
:::

::: proof
The items occupy $k$ consecutive positions around the ring starting at the front. Going forwards $j$ steps from index $f$ around a ring of $c$ slots reaches index $(f + j) \bmod c$: adding $j$ moves along the array, and taking the remainder on division by $c$ wraps any index of $c$ or more back to the start. The items are at $j = 0, 1, \dots, k-1$ steps, and the first free slot is $k$ steps on.
:::

::: algorithm Circular queue {#alg-circular-queue}
```text
PROCEDURE Enqueue(item)
    IF count = capacity THEN
        OUTPUT "Queue full"
    ELSE
        rear ← (front + count) MOD capacity
        data[rear] ← item
        count ← count + 1
    ENDIF
ENDPROCEDURE

FUNCTION Dequeue()
    IF count = 0 THEN
        OUTPUT "Queue empty"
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

::: example A circular queue in Python {#ex-circular}
Implement [[#alg-circular-queue]] with capacity $4$. Enqueue $A, B, C$, dequeue twice, enqueue $D, E, F$, look at the array, and then empty the queue.
::: solution
```python
class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.front = 0          # index of the item at the front
        self.count = 0          # number of items in the queue

    def is_empty(self):
        return self.count == 0

    def is_full(self):
        return self.count == len(self.data)

    def enqueue(self, item):
        if self.is_full():
            raise OverflowError("queue is full")
        rear = (self.front + self.count) % len(self.data)   # first free slot
        self.data[rear] = item
        self.count += 1

    def dequeue(self):
        if self.is_empty():
            raise IndexError("dequeue from an empty queue")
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

Output:

```text
A B
['E', 'F', 'C', 'D'] front = 2 count = 4
C D E F 
```

After the two dequeues, `front` is $2$ and `count` is $1$ (only $C$). $D$ goes to $(2 + 1) \bmod 4 = 3$, $E$ to $(2 + 2) \bmod 4 = 0$ and $F$ to $(2 + 3) \bmod 4 = 1$: the queue has wrapped round, reusing the slots of $A$ and $B$. In the array the order looks scrambled, `E F C D`, but reading from the front round the ring gives $C, D, E, F$, and that is the order in which they leave. Every operation is $O(1)$.
:::
:::

The figure runs a circular queue of capacity $4$ that receives six items; whenever it is full, the oldest item is dequeued to make room. This is how a ring buffer keeps "the last four readings" from a sensor, or the last few seconds of sound in a video call.

::: widget tracer
code: cap = 4 | q = [None, None, None, None] | front = 0 | count = 0 | for x in [1, 2, 3, 4, 5, 6]: |     if count == cap: |         print("dequeue", q[front]) |         front = (front + 1) % cap |         count = count - 1 |     rear = (front + count) % cap |     q[rear] = x |     count = count + 1 | print(q, front, count)
vars: x; front; count; rear; q
caption: A circular queue that always keeps the four newest values. Step through and watch rear: it runs 0, 1, 2, 3 and then wraps round to 0 and 1. At the end the array reads [5, 6, 3, 4], but the queue, read from front = 2 round the ring, is 3, 4, 5, 6. Which line makes the wrap-around happen?
:::

::: warning When front and rear are equal
Many textbooks store a `rear` pointer instead of a count. Then a problem appears: when the queue is empty, and when it is completely full, the pointers are in the *same* relative position, so `front` and `rear` alone cannot tell the two situations apart. A program that tests only the pointers will either think a full queue is empty — and throw away all its items — or refuse to use the last slot. There are two standard cures: keep a separate **count** of items, as we have done, or always leave **one slot empty**, so that "full" means "the rear is one step behind the front". Whichever you use, test your queue by filling it completely, emptying it completely, and filling it again.
:::

::: quiz
A circular queue has capacity $8$. Its front item is at index $6$ and it holds $3$ items. At which index will the next enqueued item be stored?
- [ ] $9$
- [x] $1$
- [ ] $0$
- [ ] $2$
::: solution
By [[#thm-rear]], the items are at indices $6, 7, 0$, and the next free slot is $(6 + 3) \bmod 8 = 9 \bmod 8 = 1$. Index $9$ does not exist: forgetting the `MOD` is the classic circular-queue bug, and it raises an `IndexError` in Python.
:::
:::

## Python's deque

Python's standard library has a ready-made structure for queues: `collections.deque` (pronounced "deck", short for **double-ended queue**). It allows adding and removing at **both** ends in $O(1)$ time, and it can grow without limit. Internally it is a chain of fixed-size blocks, so adding at the front never moves the existing items — a combination of the array idea of this chapter and the linked idea of [[data-structures/linked-lists]].

```python
from collections import deque
d = deque([1, 2, 3])
d.append(4)
d.appendleft(0)
print(d)
print(d.popleft(), d.pop())
print(d)
```

Output:

```text
deque([0, 1, 2, 3, 4])
0 4
deque([1, 2, 3])
```

For a queue, use `append` to enqueue and `popleft` to dequeue. A deque can also act as a stack (`append` and `pop`), so it is a good default whenever items are added or removed at the front. What a deque does *not* do well is indexing into the middle: `d[i]` takes time proportional to the distance from the nearer end.

::: example Simulating a checkout {#ex-checkout}
Six customers arrive at a single till. For each we know the minute they arrive and how many minutes they need at the till. They are served in order of arrival. Work out how long each waits, and the average wait.
::: solution
The till is free from minute `clock` onwards. Each customer starts being served either when they arrive or when the till becomes free, whichever is later.

```python
from collections import deque

# (arrival minute, minutes needed at the till) for each customer, in order of arrival
customers = [(0, 3), (1, 2), (2, 4), (3, 1), (9, 2), (10, 1)]

line = deque()
clock = 0           # the time at which the till next becomes free
waits = []
for number, (arrive, service) in enumerate(customers, start=1):
    line.append((number, arrive, service))
while line:
    number, arrive, service = line.popleft()
    start = max(clock, arrive)          # wait if the till is busy
    waits.append(start - arrive)
    clock = start + service
    print(f"customer {number}: arrives {arrive:2}, served {start:2}-{clock:2}, waited {start - arrive}")
print("average wait:", round(sum(waits) / len(waits), 2), "minutes")
```

Output:

```text
customer 1: arrives  0, served  0- 3, waited 0
customer 2: arrives  1, served  3- 5, waited 2
customer 3: arrives  2, served  5- 9, waited 3
customer 4: arrives  3, served  9-10, waited 6
customer 5: arrives  9, served 10-12, waited 1
customer 6: arrives 10, served 12-13, waited 2
average wait: 2.33 minutes
```

Customer 4 needs only one minute but waits six, stuck behind customer 3's four-minute shop: first come, first served is fair, but not always efficient. Real simulations use random arrival and service times ([[python-2/modules-and-random]]) and run thousands of customers to decide, for example, how many tills a shop needs at busy times. (Here every customer is put in the queue at the start, because we already know the whole list; a full simulation would add each customer at their arrival time.)
:::
:::

## Priority queues

In a hospital's emergency department, patients are not seen in order of arrival: someone with chest pains goes before someone with a sprained wrist who arrived earlier. The waiting list is ordered by **priority**.

::: definition Priority queue {#def-priority-queue}
A **priority queue** is a collection of items, each with a **priority**, with the operations `insert(x, p)` (add item `x` with priority `p`) and `remove_min()` (remove and return the item with the smallest priority number, that is the most urgent), together with `peek`, `is_empty` and `size`. Items with equal priority may come out in any order unless the implementation promises otherwise.
:::

(Some books and libraries remove the *largest* priority first; the ideas are identical.) An ordinary queue is a priority queue in which the priority is the arrival time. There are three natural ways to implement one:

| implementation | `insert` | `remove_min` |
|---|---|---|
| unsorted list: append, then search for the minimum | $O(1)$ | $O(n)$ |
| sorted list: insert in order, remove from the end | $O(n)$ | $O(1)$ |
| binary heap | $O(\log n)$ | $O(\log n)$ |

The first two are each fast at one operation and slow at the other. The third is fast at both. A **binary heap** is a tree — the subject of [[data-structures/trees]] — stored cleverly in an ordinary list, in which every item is smaller than or equal to the items directly below it. The smallest item is therefore always at the top, at index $0$, and inserting or removing an item only has to repair one path from the top of the tree to the bottom, which has about $\log_2 n$ steps. You do not need to build one yourself: Python's `heapq` module keeps a list in heap order for you.

::: example Triage with heapq {#ex-heapq}
Patients arrive with priorities from $1$ (most urgent) to $3$. Patients with the same priority should be seen in order of arrival. Use `heapq` to decide the order.
::: solution
`heapq` compares items directly, and Python compares tuples field by field, so we store `(priority, arrival number, name)`: the priority decides first, and the arrival number breaks ties fairly (and stops Python from ever having to compare two names).

```python
import heapq

waiting = []                 # a heap of (priority, arrival number, name)
arrivals = 0

def arrive(name, priority):
    global arrivals
    arrivals += 1
    heapq.heappush(waiting, (priority, arrivals, name))

arrive("Ava", 3)             # 1 = most urgent
arrive("Ben", 1)
arrive("Chloe", 2)
arrive("Dev", 1)
arrive("Eli", 3)
print(waiting[0])            # the most urgent patient is always at index 0
while waiting:
    priority, number, name = heapq.heappop(waiting)
    print(f"see {name} (priority {priority}, arrived {number})")
```

Output:

```text
(1, 2, 'Ben')
see Ben (priority 1, arrived 2)
see Dev (priority 1, arrived 4)
see Chloe (priority 2, arrived 3)
see Ava (priority 3, arrived 1)
see Eli (priority 3, arrived 5)
```

Ava arrived first but is seen fourth. Within priority $1$, Ben (arrival $2$) goes before Dev (arrival $4$), and within priority $3$, Ava before Eli. Each push and pop takes $O(\log n)$ time.
:::
:::

::: warning A heap is not a sorted list
If you print `waiting` after the five arrivals above, the list is **not** in order: only `waiting[0]` is guaranteed to be the smallest. The rest is in "heap order", which is just enough to find the next smallest quickly. Never read `waiting[1]` expecting the second most urgent patient, and never `append` to a heap list directly — always use `heapq.heappush` and `heapq.heappop`, or the heap order breaks and `heappop` returns wrong answers.
:::

Priority queues run the world's computers more than you might expect. An operating system chooses which program gets the processor next from a priority queue; a network router may send voice-call packets ahead of downloads; and the most famous route-finding algorithm, **Dijkstra's algorithm** ([[algorithms-2/shortest-paths]]), repeatedly removes the nearest unvisited place from a priority queue.

::: quiz
Which structure should a program use for each job? Match: (1) keystrokes typed faster than a game can handle them, (2) the undo history of a drawing program, (3) jobs on a shared computer, where staff jobs run before student jobs.
- [x] (1) queue, (2) stack, (3) priority queue
- [ ] (1) stack, (2) queue, (3) priority queue
- [ ] (1) priority queue, (2) stack, (3) queue
- [ ] (1) queue, (2) priority queue, (3) stack
::: solution
Keystrokes must be handled in the order they were typed: first in, first out, a queue. Undo takes back the most recent action first: a stack. Jobs ordered by the kind of user, not by arrival time: a priority queue (with arrival time as a tie-breaker, as in [[#ex-heapq]]).
:::
:::

::: history
The mathematics of waiting lines began with telephones. In 1909 the Danish engineer Agner Krarup Erlang, working for the Copenhagen Telephone Company, published a study of how many calls a telephone exchange could expect to handle and how long callers would wait; the unit of telephone traffic is still called the *erlang*, and **queueing theory** is used today to size call centres, checkouts and computer networks. The binary heap was invented by J. W. J. Williams in 1964 as the basis of a sorting method, **heapsort**: put all the items into a heap, then remove the smallest again and again. Robert Floyd improved it the same year with a faster way of building the heap.
:::

## Where this leads

Queues are the engine of **breadth-first search** ([[algorithms-2/graph-search]]), which explores a maze or a network in rings of increasing distance, and of level-order traversal of a tree ([[algorithms-2/tree-traversal]]). Priority queues drive Dijkstra's algorithm for shortest paths ([[algorithms-2/shortest-paths]]) and many greedy algorithms ([[algorithms-2/greedy-algorithms]]). In networking, the routers that pass packets across the internet each keep queues of packets waiting to be sent, and when a queue overflows packets are lost ([[how-the-internet-works]]). The next chapter, [[data-structures/linked-lists]], shows a different way to build stacks and queues: from separate nodes joined by references, with no fixed capacity at all.

::: summary
- A **queue** is first in, first out: `enqueue` at the rear, `dequeue` at the front, plus `peek`, `is_empty` and `size`.
- A Python list is a poor queue: `pop(0)` moves every item and costs $O(n)$.
- A **linear queue** in an array moves `front` and `rear` pointers instead of items, but the slots it frees can never be reused.
- A **circular queue** wraps the pointers round with `MOD`: with front $f$ and $k$ items in capacity $c$, the next item goes at $(f + k) \bmod c$. Keep a count (or leave a slot empty) to tell full from empty.
- `collections.deque` gives $O(1)$ adding and removing at both ends; use `append` and `popleft` for a queue.
- A **priority queue** removes the most urgent item first; a **binary heap** (`heapq`) does `insert` and `remove_min` in $O(\log n)$, and only its first item is guaranteed to be the smallest.
:::

## Exercises

::: exercise Operations by hand {level=1}
Starting with an empty queue, carry out `enqueue(5)`, `enqueue(9)`, `dequeue()`, `enqueue(2)`, `enqueue(7)`, `dequeue()`, `enqueue(4)`. What do the dequeues return, and what is the queue at the end, front first?
::: solution
| operation | queue (front on the left) | returns |
|---|---|---|
| `enqueue(5)` | 5 | |
| `enqueue(9)` | 5 9 | |
| `dequeue()` | 9 | 5 |
| `enqueue(2)` | 9 2 | |
| `enqueue(7)` | 9 2 7 | |
| `dequeue()` | 2 7 | 9 |
| `enqueue(4)` | 2 7 4 | |

The dequeues return $5$ and $9$; the queue ends as $2, 7, 4$.
:::
:::

::: exercise Stack or queue? {level=1}
The letters `S`, `T`, `O`, `P` are added one by one to a structure and then all removed. The letters come out as `P O T S`. Was the structure a stack or a queue? What would the other one have produced?
::: solution
They came out in the reverse of the order they went in, so it was a **stack**. A queue preserves order and would have produced `S T O P`.
:::
:::

::: exercise Wrapping round {level=1 check="1"}
A circular queue has capacity $8$, its front item is at index $5$, and it holds $4$ items. At which index will the next enqueued item go? (Enter the index.)
::: solution
By [[#thm-rear]] the items are at indices $5, 6, 7, 0$, and the next item goes at $(5 + 4) \bmod 8 = 9 \bmod 8 = 1$.
:::
:::

::: exercise A circular queue trace {level=2}
A circular queue of capacity $5$ (with `front` and `count`, as in [[#alg-circular-queue]]) starts empty. It receives `enqueue(10)`, `enqueue(20)`, `enqueue(30)`, `enqueue(40)`, then three `dequeue()`s, then `enqueue(50)`, `enqueue(60)`, `enqueue(70)`. Give the array contents, `front` and `count` at the end, and the order in which the remaining items would be dequeued.
::: solution
After four enqueues, slots $0$–$3$ hold $10, 20, 30, 40$; `front` $= 0$, `count` $= 4$. Three dequeues return $10, 20, 30$, leaving `front` $= 3$, `count` $= 1$. Then $50$ goes to $(3 + 1) \bmod 5 = 4$, $60$ to $(3 + 2) \bmod 5 = 0$, and $70$ to $(3 + 3) \bmod 5 = 1$.

The array is `[60, 70, 30, 40, 50]` — slot $2$ still holds the old $30$, which is no longer part of the queue — with `front` $= 3$ and `count` $= 4$. The items leave in the order $40, 50, 60, 70$. Running the `CircularQueue` class of [[#ex-circular]] with capacity $5$ prints exactly this array.
:::
:::

::: exercise Find the bug {level=2}
A programmer stores a circular queue with `front` and `rear`, where `rear` is the index of the **next free slot**, both starting at $0$, and writes

```python
def is_empty(self):
    return self.front == self.rear

def is_full(self):
    return self.front == self.rear
```

Enqueue moves `rear` on by one (with `% capacity`), dequeue moves `front` on by one. What goes wrong, and give one way to fix it.
::: solution
When the queue is empty the pointers are equal; but after `capacity` enqueues with no dequeues, `rear` has gone all the way round the ring and is equal to `front` again. So both functions return `True` in both situations: an empty queue reports that it is full, and a full queue reports that it is empty — in the second case the program would then refuse to dequeue items that are really there, or a new enqueue would overwrite the front item.

Fixes: keep a `count` of items, with `is_empty` meaning `count == 0` and `is_full` meaning `count == capacity` (as in this chapter); or never let the queue become completely full, and define `is_full` as `(self.rear + 1) % capacity == self.front`, giving up one slot so that "equal pointers" can only mean empty.
:::
:::

::: exercise Hot potato {level=2 check="4"}
Seven children `A` to `G` stand in a circle and pass a potato. The child holding it passes it on; every third holder leaves the circle (so the first to leave is `C`), and passing carries on from the next child. Use a deque to find who is left at the end. Which **position** (counting `A` as $1$) does the winner have? (Enter the position.)
::: hint
Passing the potato on is `circle.append(circle.popleft())`: the child at the front goes to the back.
:::
::: solution
```python
from collections import deque

def hot_potato(names, k):
    circle = deque(names)
    while len(circle) > 1:
        for _ in range(k - 1):
            circle.append(circle.popleft())   # pass the potato on
        out = circle.popleft()                # the k-th holder leaves
        print("out:", out)
    return circle[0]

print("winner:", hot_potato(["A", "B", "C", "D", "E", "F", "G"], 3))
```

Output:

```text
out: C
out: F
out: B
out: G
out: E
out: A
winner: D
```

The winner is `D`, in position $4$. The deque models the circle: rotating it moves the potato, and the child at the front is always the current holder. Each round does $k$ deque operations of $O(1)$, so $n$ children take $O(nk)$ steps; with a list and `pop(0)` it would be $O(n^2 k)$. (This is the *Josephus problem*, which has a famous mathematical solution as well.)
:::
:::

::: exercise A heap by hand {level=2}
Predict the output, then check it by running the program.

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
`h[0]` is always the smallest item: `1`. The two pops return the two smallest in order, `1` and `3`. The remaining items are $5, 7, 9$, so `sorted(h)` is `[5, 7, 9]`.

```text
1
1 3
[5, 7, 9]
```

(Printing `h` itself after the pushes gives `[1, 3, 9, 7, 5]`, which is in heap order but not sorted — which is why the last line sorts it.)
:::
:::

::: exercise A queue from two stacks {level=3}
Implement a queue using two stacks (Python lists with only `append` and `pop`): new items are pushed onto an `inbox`; to dequeue, pop from an `outbox`, and when the outbox is empty, first move everything from the inbox to the outbox. Test it with `enqueue(1)`, `enqueue(2)`, `enqueue(3)`, `dequeue()`, `enqueue(4)` and three more dequeues. Explain why it is correct, and why $n$ operations take $O(n)$ time in total even though one dequeue can take $O(n)$.
::: solution
```python
class TwoStackQueue:
    def __init__(self):
        self.inbox = []        # new items are pushed here
        self.outbox = []       # items are popped from here

    def enqueue(self, item):
        self.inbox.append(item)

    def dequeue(self):
        if not self.outbox:                    # refill only when empty
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        if not self.outbox:
            raise IndexError("dequeue from an empty queue")
        return self.outbox.pop()

q = TwoStackQueue()
for x in [1, 2, 3]:
    q.enqueue(x)
print(q.dequeue())
q.enqueue(4)
print(q.dequeue(), q.dequeue(), q.dequeue())
```

Output:

```text
1
2 3 4
```

**Correctness.** Moving the inbox to the outbox reverses it (a stack reverses, see [[data-structures/stacks]]), so the oldest item in the inbox ends up on top of the outbox. Every item in the outbox arrived before every item in the inbox, and the outbox is only refilled when it is empty; so items always leave oldest first. In the test, $1, 2, 3$ move to the outbox as `[3, 2, 1]` and $1$ leaves; $4$ waits in the inbox until $2$ and $3$ have gone.

**Cost.** A single dequeue that triggers a refill moves every item in the inbox: $O(n)$. But each item is moved from inbox to outbox **at most once** in its life, and pushed and popped at most twice in all. So $n$ operations do at most about $4n$ pushes and pops altogether: $O(n)$ in total, amortised $O(1)$ per operation — the same kind of argument as for appending to a dynamic array ([[data-structures/arrays-and-lists#thm-amortised]]).
:::
:::

::: exercise A busier checkout {level=3 check="9"}
Rerun the checkout simulation of [[#ex-checkout]] with these customers, `(arrival, service)`: `(0, 4)`, `(1, 3)`, `(2, 5)`, `(4, 2)`, `(5, 1)`. What is the **longest** wait? Then suggest a change to the program that would model two tills, and say which structure would help to find the till that becomes free first. (Enter the longest wait in minutes.)
::: solution
Changing the `customers` list and rerunning gives

```text
customer 1: arrives  0, served  0- 4, waited 0
customer 2: arrives  1, served  4- 7, waited 3
customer 3: arrives  2, served  7-12, waited 5
customer 4: arrives  4, served 12-14, waited 8
customer 5: arrives  5, served 14-15, waited 9
average wait: 5.0 minutes
```

The longest wait is $9$ minutes, for customer 5.

With two tills, keep the time at which each till becomes free. Each customer goes to the till that becomes free **first**, so the program needs the smallest of the "free at" times, again and again — a job for a priority queue: keep the tills in a heap of `(free_at, till_number)`, pop the earliest, serve the customer there, and push the till back with its new `free_at` time. With many tills this is $O(\log t)$ per customer instead of $O(t)$ for searching all $t$ tills.
:::
:::
