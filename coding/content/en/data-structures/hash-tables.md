A school has $1200$ pupils and keeps a record for each, found by the pupil's username. How long does it take to find one record?

If the records are in a list in no particular order, we must use linear search: up to $1200$ comparisons ([[algorithms-1/linear-search]]). If the list is sorted by username, binary search needs at most $11$ ([[algorithms-1/binary-search]]), but keeping the list sorted makes every new arrival an $O(n)$ insertion ([[data-structures/arrays-and-lists]]). Yet a Python dictionary does better than both: `pupils["ava.k"]` takes about the same time with twelve records or twelve million, and so does adding a new one. How can a lookup avoid comparing the key with almost every other key?

The trick is to stop *searching* for the key and instead *calculate* where it should be. An array finds element $i$ in one step because its address is a formula in $i$ ([[data-structures/arrays-and-lists#thm-address]]). A **hash table** turns any key — a username, a word, a pair of coordinates — into an array index using a formula called a **hash function**, and stores the record at that index. This chapter explains how hash functions work, what happens when two keys land in the same place, how tables stay fast as they fill up, and how Python's dictionaries and sets use all of this.

## From keys to indices

Suppose the keys were whole numbers from $0$ to $99$ — locker numbers, say. Then we would not need to search at all: we would keep an array of $100$ slots and store locker $k$'s record in slot $k$. Finding, adding and deleting would all be single array operations, $O(1)$. This is called **direct addressing**.

Direct addressing breaks down when the possible keys are too many. There are more than $10^{14}$ strings of ten lowercase letters; an array with a slot for each is impossible, and almost all of it would be empty. But we only ever store a few thousand of them. The idea of hashing is to keep a modest array of $m$ slots and *squash* the huge range of possible keys down onto the indices $0$ to $m - 1$.

::: definition Hash function and hash table {#def-hash-table}
A **hash function** $h$ maps each key $k$ to a whole number $h(k)$ in the range $0$ to $m - 1$, called its **hash** or **bucket index**. A **hash table** is an array of $m$ **buckets** (or slots) in which the record with key $k$ is stored at, or starting from, bucket $h(k)$. To find a key, we compute its hash and look only in that bucket.
:::

A good hash function has three properties:

- it is **deterministic**: the same key always gives the same hash, or a stored key could never be found again;
- it is **fast** to compute, in time that depends on the size of the key, not on the number of keys stored;
- it **spreads** the keys evenly over the buckets, so that no bucket gets much more than its share.

For whole numbers, the usual choice is the remainder: $h(k) = k \bmod m$. For a string, we first turn it into a number from its character codes and then take the remainder.

::: example Two hash functions for words {#ex-hash-functions}
Compare two hash functions for words with $m = 11$ buckets: the sum of the character codes mod $11$, and a **polynomial hash** that multiplies the running total by $31$ before adding each character.
::: solution
```python
def hash_sum(key, m):
    total = 0
    for ch in key:
        total += ord(ch)
    return total % m

def hash_poly(key, m):
    h = 0
    for ch in key:
        h = (h * 31 + ord(ch)) % m
    return h

for word in ["cat", "act", "dog", "god", "tac", "bird"]:
    print(f"{word:5} sum: {hash_sum(word, 11):2}   poly: {hash_poly(word, 11):2}")
```

Output:

```text
cat   sum:  4   poly: 10
act   sum:  4   poly:  9
dog   sum:  6   poly:  6
god   sum:  6   poly:  4
tac   sum:  4   poly:  6
bird  sum: 10   poly:  3
```

The sum ignores the **order** of the letters, so every anagram — `cat`, `act`, `tac` — gets the same hash. Real text is full of words made of the same letters, so this function crowds keys together. The polynomial hash gives each position a different weight ($31^2$, $31$, $1$ for a three-letter word), so rearranging the letters usually changes the hash. Taking the remainder at every step keeps the numbers small without changing the final answer, because $(a \times 31 + b) \bmod m$ depends only on $a \bmod m$ and $b$. (Some different words still share a hash: `dog` and `tac` both give $6$. With $11$ buckets, that is unavoidable, as we shall see.)
:::
:::

The figure computes the polynomial hash of `cat` one character at a time. Change nothing — just step through and check each line of arithmetic by hand.

::: widget tracer
code: key = "cat" | m = 11 | h = 0 | for ch in key: |     h = (h * 31 + ord(ch)) % m |     print(ch, ord(ch), h) | print("bucket", h)
vars: ch; h
caption: The polynomial hash of "cat" with 11 buckets. The character codes are 99, 97 and 116. After "c", h is 99 mod 11 = 0; after "a", (0 × 31 + 97) mod 11 = 9; after "t", (9 × 31 + 116) mod 11 = 395 mod 11 = 10. Work out by hand what "act" would give, and check against the example above.
:::

Python has a built-in hash function, `hash(x)`, that works for every hashable value ([[data-structures/records-and-tuples#thm-hashable]]). For small whole numbers, `hash(k)` is just `k`. For strings it is a large number computed from all the characters, mixed with a random value chosen when Python starts — so `hash("cat")` differs from one run of a program to the next. That randomisation is deliberate: it stops an attacker from choosing many keys that they know will land in the same bucket and slow a web server to a crawl. Within one run, of course, the hash of a key never changes.

## Collisions

Whatever hash function we choose, it is squashing many possible keys onto few buckets, so some different keys must share a bucket.

::: definition Collision {#def-collision}
A **collision** happens when two different keys $k_1 \ne k_2$ have the same hash, $h(k_1) = h(k_2)$.
:::

::: theorem Collisions cannot be avoided {#thm-pigeonhole}
If more than $m$ different keys are stored in a table of $m$ buckets, at least two of them collide.
:::

::: proof
This is the **pigeonhole principle**: if more than $m$ pigeons sit in $m$ holes, some hole holds at least two. Each key goes into one of the $m$ buckets; if no two shared a bucket, there could be at most $m$ keys.
:::

Collisions are common long before the table is full. In a class of $23$ pupils, the chance that two share a birthday is just over a half, even though there are $365$ possible birthdays. In hashing terms: put $23$ keys into $365$ buckets at random, and more often than not two collide. The figure shows how fast the chance grows.

::: widget plot
f: 1 - exp(-x*(x-1)/(2*365))
x: 0, 80
y: 0, 1
hlines: 0.5
labels: chance of at least one collision, 365 buckets
caption: The probability that at least two of n keys collide when each is put into one of 365 buckets at random (the "birthday problem"; the curve is a very close approximation to the exact value). Hover over the curve: it passes 0.5 at about n = 23 and is about 0.97 by n = 50, when the table is still mostly empty. In general a collision becomes likely once n is about the square root of the number of buckets.
:::

So a hash table must have a plan for collisions. There are two standard plans: keep a small list in each bucket (**chaining**), or look for another free bucket (**open addressing**).

## Separate chaining

In **separate chaining**, each bucket holds a list — a chain — of all the key–value pairs whose keys hash to it. Originally the chains were linked lists ([[data-structures/linked-lists]]), hence the name; in Python a small list in each bucket does the same job.

::: algorithm Hash table with separate chaining {#alg-chaining}
```text
PROCEDURE Put(key, value)
    chain ← buckets[h(key)]
    FOR EACH pair IN chain
        IF pair.key = key THEN
            pair.value ← value          // key already present: replace
            RETURN
        ENDIF
    ENDFOR
    append (key, value) to chain        // new key
ENDPROCEDURE

FUNCTION Get(key)
    chain ← buckets[h(key)]
    FOR EACH pair IN chain
        IF pair.key = key THEN
            RETURN pair.value
        ENDIF
    ENDFOR
    error "key not found"
ENDFUNCTION
```
Deleting finds the pair in the same way and removes it from its chain.
:::

Notice that the chain is searched by comparing *keys*, not hashes. Two keys in the same chain have the same hash; only comparing the keys themselves tells us which pair we want.

::: example A chained hash table {#ex-chaining}
Implement [[#alg-chaining]] as a class, store five lockers by number in a table of $5$ buckets, change one, look one up and delete one.
::: solution
```python
class HashTable:
    """A dictionary-like table using separate chaining."""
    def __init__(self, m=8):
        self.buckets = [[] for _ in range(m)]   # m empty chains
        self.n = 0                              # number of keys stored

    def _index(self, key):
        return hash(key) % len(self.buckets)

    def put(self, key, value):
        chain = self.buckets[self._index(key)]
        for pair in chain:
            if pair[0] == key:          # key already there: replace the value
                pair[1] = value
                return
        chain.append([key, value])
        self.n += 1

    def get(self, key):
        chain = self.buckets[self._index(key)]
        for k, v in chain:
            if k == key:
                return v
        raise KeyError(key)

    def remove(self, key):
        chain = self.buckets[self._index(key)]
        for i in range(len(chain)):
            if chain[i][0] == key:
                del chain[i]
                self.n -= 1
                return
        raise KeyError(key)

lockers = HashTable(5)
for number, name in [(14, "Ava"), (16, "Ben"), (19, "Chloe"), (24, "Dev"), (15, "Eli")]:
    lockers.put(number, name)   # small integer keys: hash(k) is k itself
lockers.put(16, "Bea")          # replaces Ben
for i, chain in enumerate(lockers.buckets):
    print(i, chain)
print(lockers.get(19), lockers.n)
lockers.remove(14)
print(lockers.buckets[4])
```

Output:

```text
0 [[15, 'Eli']]
1 [[16, 'Bea']]
2 []
3 []
4 [[14, 'Ava'], [19, 'Chloe'], [24, 'Dev']]
Chloe 5
[[19, 'Chloe'], [24, 'Dev']]
```

$14$, $19$ and $24$ all leave remainder $4$ on division by $5$, so they share bucket $4$, while buckets $2$ and $3$ are empty. Looking up $19$ computes $19 \bmod 5 = 4$ and compares $19$ with the keys of that one chain: two comparisons, not five. With an unlucky set of keys — every locker number ending in $4$ or $9$ — every key would land in bucket $4$, and the table would be no faster than a list. That is why the number of buckets and the hash function matter.
:::
:::

## Open addressing and linear probing

**Open addressing** keeps every record in the array itself, one per bucket. When a key's own bucket — its **home** bucket — is already taken, the table tries other buckets in a fixed order until it finds a free one. The simplest order is **linear probing**: try the next bucket, then the one after, wrapping round from the end to the start just as a circular queue does ([[data-structures/queues#def-circular-queue]]).

::: algorithm Linear probing {#alg-linear-probing}
```text
PROCEDURE Insert(key)
    i ← h(key)
    WHILE table[i] is occupied
        i ← (i + 1) MOD m              // try the next bucket
    ENDWHILE
    table[i] ← key
ENDPROCEDURE

FUNCTION Search(key)
    i ← h(key)
    REPEAT at most m times
        IF table[i] is empty THEN
            RETURN "not found"         // the key would have been put here
        ENDIF
        IF table[i] = key THEN
            RETURN i
        ENDIF
        i ← (i + 1) MOD m
    ENDREPEAT
    RETURN "not found"
ENDFUNCTION
```
`Insert` assumes the table has at least one free bucket.
:::

The search may stop at the first empty bucket because of how insertion works: if the key were in the table, insertion would have put it in the first free bucket along this same path, so it cannot be beyond an empty one.

::: example Probing by hand {#ex-probing}
A table has $10$ buckets and $h(k) = k \bmod 10$. Insert $23, 43, 13, 27, 37, 9, 19$ by linear probing, showing the buckets tried for each. How many buckets does a search for $19$ examine? For $33$, which is not in the table?
::: solution
```python
def probe_insert(table, key):
    """Insert key by linear probing; return the slots tried."""
    m = len(table)
    i = key % m                     # home slot
    tried = [i]
    while table[i] is not None:     # occupied: try the next slot
        i = (i + 1) % m
        tried.append(i)
    table[i] = key
    return tried

table = [None] * 10
for key in [23, 43, 13, 27, 37, 9, 19]:
    print(key, "tried", probe_insert(table, key))
print(table)
```

Output:

```text
23 tried [3]
43 tried [3, 4]
13 tried [3, 4, 5]
27 tried [7]
37 tried [7, 8]
9 tried [9]
19 tried [9, 0]
[19, None, None, 23, 43, 13, None, 27, 37, 9]
```

$43$ and $13$ both have home bucket $3$, which is taken, so they slide along to $4$ and $5$. $19$'s home, $9$, is taken by $9$, and probing wraps round to bucket $0$.

A search for $19$ examines bucket $9$ (holding $9$) and bucket $0$ (holding $19$): **2** buckets. A search for $33$ starts at bucket $3$ and examines $3$, $4$, $5$ (holding $23$, $43$, $13$) and then $6$, which is empty: **4** buckets, and the answer "not found".
:::
:::

The example shows the weakness of linear probing. Keys with different home buckets pile up into long runs of occupied buckets, called **clusters**, and any key whose home falls inside a cluster must probe to its end — which makes the cluster longer still. Better probing orders jump further (for instance, by a step that depends on a second hash function), and Python's own dictionaries use a scrambled probing order for this reason. But the idea is the same.

::: warning Deleting from an open-addressed table
You cannot delete a key from a linear-probing table by just emptying its bucket. In the example, $13$ is in bucket $5$ only because buckets $3$ and $4$ were full when it arrived. Empty bucket $4$ (to delete $43$) and a search for $13$ starts at $3$, finds $23$, moves to $4$, finds it **empty** — and wrongly reports that $13$ is not there. The standard fix is to mark a deleted bucket with a special **tombstone** value meaning "deleted, keep probing": searches step over tombstones, and insertions may reuse them. (Chaining has no such problem: deleting from a chain affects only that chain.)
:::

## Load factor and resizing

How long are the chains, or how far do the probes go? It depends on how full the table is.

::: definition Load factor {#def-load-factor}
The **load factor** of a hash table holding $n$ keys in $m$ buckets is
$$
\alpha = \frac{n}{m} .
$$
With chaining, $\alpha$ is the average chain length and may exceed $1$; with open addressing, $\alpha$ is the fraction of buckets in use and must stay below $1$.
:::

::: theorem Expected cost of a search with chaining {#thm-expected-chain}
Suppose the hash function sends each key to each of the $m$ buckets with equal probability $1/m$, independently of the other keys. Then the bucket that a search for a key not in the table examines holds, on average, $\alpha = n/m$ keys. If the table is kept so that $\alpha$ stays below a fixed constant (such as $1$), a search, insertion or deletion takes $O(1)$ time on average.
:::

::: proof
Fix the bucket $b$ that the searched key hashes to. Each of the $n$ stored keys lands in $b$ with probability $1/m$, so it contributes on average $1/m$ to the length of $b$'s chain. Adding up these averages over all $n$ keys (the average of a sum is the sum of the averages) gives an average length of $n \times \frac{1}{m} = \alpha$. The search computes one hash, $O(1)$, and compares the key with on average $\alpha$ others; if $\alpha$ is at most a constant, that is $O(1)$ altogether. Insertion and deletion do the same search plus $O(1)$ extra work.
:::

The words "on average" matter. The theorem assumes a good hash function. In the **worst case** — every key in one bucket — a search is $O(n)$, no better than a list.

To keep $\alpha$ small as keys are added, a hash table **resizes**: when the load factor passes a threshold, it allocates a bigger array (typically about twice the size) and re-inserts every key, recomputing each key's bucket because $h(k) = \text{hash}(k) \bmod m$ changes with $m$. One resize costs $O(n)$, but doubling makes resizes so rare that, just as for appending to a dynamic array ([[data-structures/arrays-and-lists#thm-amortised]]), the average cost per insertion stays $O(1)$ — amortised. CPython's dictionaries resize when they become about two-thirds full.

::: quiz
A chained hash table holds $600$ keys in $800$ buckets. Which statement is true?
- [ ] Every bucket holds at most one key.
- [x] The load factor is $0.75$, so a bucket holds $0.75$ keys on average.
- [ ] The table must be resized, because the load factor is above $0.5$.
- [ ] A search must examine $600$ keys.
::: solution
$\alpha = 600/800 = 0.75$, the average number of keys per bucket. Some buckets will hold two or more and some none — the birthday effect makes collisions practically certain at this load. Whether to resize at $0.75$ is a design choice; chaining still works well above $1$. A search examines only one bucket's chain: about $0.75$ keys on average.
:::
:::

## Dictionaries and sets in Python

Python's `dict` is a hash table using open addressing, and `set` is a hash table that stores only keys. That one fact explains most of their behaviour:

- `d[key]`, `d[key] = value`, `del d[key]` and `key in d` take $O(1)$ time on average, whatever the size of the dictionary. So do `s.add(x)`, `s.remove(x)` and `x in s` for a set.
- Keys must be **hashable** ([[data-structures/records-and-tuples#thm-hashable]]): a list cannot be a key, because changing it would change its hash and strand it in the wrong bucket.
- Two keys that are equal must have equal hashes. That is why `1`, `1.0` and `True` count as the same dictionary key: they are equal, and Python gives them the same hash.
- Since Python 3.7, a dictionary remembers the order in which keys were inserted, and loops over it in that order. A set makes no promise about order.

The commonest use of a dictionary is to **count**:

```python
text = "the cat sat on the mat and the dog sat on the cat"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)
print(max(counts, key=counts.get), counts["the"])
```

Output:

```text
{'the': 4, 'cat': 2, 'sat': 2, 'on': 2, 'mat': 1, 'and': 1, 'dog': 1}
the 4
```

Each word costs one lookup and one store, $O(1)$ each on average, so counting the words of a text of $n$ words is $O(n)$. With a list of `[word, count]` pairs searched by linear search, it would be $O(n \times \text{number of different words})$.

::: example Trading memory for time {#ex-two-sum}
Given a list of numbers and a target, find the positions of two numbers that add up to the target. The obvious method tries every pair: $O(n^2)$. Use a dictionary to do it in $O(n)$.
::: solution
For each number `x`, the partner we need is `target - x`. If we remember every number seen so far in a dictionary (mapping value to position), we can ask "have we seen the partner?" in $O(1)$.

```python
def two_sum(numbers, target):
    seen = {}                          # value -> its index
    for i, x in enumerate(numbers):
        if target - x in seen:         # O(1) on average
            return seen[target - x], i
        seen[x] = i
    return None

print(two_sum([8, 3, 11, 5, 14, 2], 16))
print(two_sum([1, 2, 4], 10))
```

Output:

```text
(2, 3)
None
```

At position $3$, `x` is $5$ and its partner $11$ is already in `seen`, at position $2$. One pass of $n$ steps, each $O(1)$ on average: $O(n)$. The price is the memory for `seen`, up to $n$ entries. Spending memory to save time like this is one of the commonest moves in programming, and a hash table is usually the tool that makes it possible ([[programming-techniques/efficiency-in-practice]]).
:::
:::

::: quiz
A program checks `if name in banned:` for each of $10\,000$ new usernames, where `banned` holds $50\,000$ names. Roughly how many comparisons of names are needed in total if `banned` is a list, and if it is a set?
- [ ] about $10\,000$ for both
- [x] up to about $5 \times 10^8$ for the list; about $10\,000$ for the set
- [ ] about $50\,000$ for the list; about $10\,000$ for the set
- [ ] the same for both, because `in` is one operation
::: solution
`in` on a list is a linear search: up to $50\,000$ comparisons per username, $10\,000 \times 50\,000 = 5 \times 10^8$ in the worst case. On a set it computes one hash and compares with the few keys in one bucket: about one comparison per username. Converting the list to a set once, `banned = set(banned)`, costs $O(50\,000)$ and pays for itself many times over.
:::
:::

::: history
Hans Peter Luhn, an engineer at IBM, described the idea of hashing in an internal memorandum in January 1953: compute a bucket number from a key and chain together the items that land in the same bucket. In 1954 another IBM group, including Gene Amdahl and Arthur Samuel, used open addressing with linear probing in an assembler for the IBM 701. The word "hash" — to chop up and mix — came into print in the 1960s. Hash tables are now part of almost every programming language: Python's `dict` is so central that the interpreter itself uses dictionaries to store every module's variables and every object's attributes. In 2016 Python 3.6 introduced a more compact dictionary layout that keeps the keys in insertion order, and Python 3.7 (2018) made that order a guarantee of the language.
:::

## Where this leads

Hash tables appear in almost every chapter that follows. [[data-structures/graphs]] stores a graph as a dictionary from each vertex to its neighbours. Algorithms 2 uses sets and dictionaries to remember visited vertices ([[algorithms-2/graph-search]]) and to store the answers to subproblems so they are never computed twice ([[algorithms-2/dynamic-programming]]). Contest programmers use them to turn $O(n^2)$ solutions into $O(n)$ ones ([[olympiad-problem-solving]]). What hash tables cannot do well is keep keys in **sorted** order — find the smallest key, or every key between two values — because hashing deliberately scatters them; that is the job of [[data-structures/binary-search-trees]]. Hash functions of a much stronger, **cryptographic** kind, which make it infeasible to find two inputs with the same hash, are used to store passwords and check downloads ([[networks-and-security]]).

::: summary
- A **hash function** turns a key into a bucket index $0$ to $m - 1$; it must be deterministic, fast and spread keys evenly. For integers, $k \bmod m$; for strings, a polynomial hash of the character codes.
- A **collision** is two keys with the same hash. Collisions are unavoidable (pigeonhole principle) and common early (the birthday problem: about $\sqrt{m}$ keys).
- **Separate chaining** keeps a list in each bucket; **linear probing** moves on to the next free bucket and must use **tombstones** for deletion.
- The **load factor** $\alpha = n/m$ is the average chain length; keeping it bounded by **resizing** gives $O(1)$ average (amortised) time for search, insertion and deletion. The worst case is $O(n)$.
- Python's `dict` and `set` are hash tables: $O(1)$ average lookups, hashable keys only, and (for `dict`) insertion order kept since 3.7.
- Use a dictionary or set to replace repeated linear searches — counting, membership tests, remembering what you have seen.
:::

## Exercises

::: exercise A hash by hand {level=1 check="7"}
The hash function $h$ adds the character codes of a key and takes the remainder on division by $11$. The codes of `C`, `A` and `T` are $67$, $65$ and $84$. What is $h(\text{"CAT"})$? (Enter the bucket number.)
::: solution
$67 + 65 + 84 = 216$, and $216 = 19 \times 11 + 7$, so $h(\text{"CAT"}) = 7$. (`"ACT"` and `"TAC"` would also give $7$.)
:::
:::

::: exercise Load factor {level=1 check="0.75"}
A hash table holds $600$ keys in $800$ buckets. What is its load factor? (Enter it as a decimal.)
::: solution
$\alpha = n/m = 600/800 = 0.75$.
:::
:::

::: exercise Chaining by hand {level=1}
A chained hash table has $7$ buckets and $h(k) = k \bmod 7$. Insert $15, 22, 8, 3, 29, 10$ in that order. Draw the chains. Which bucket has the longest chain?
::: solution
$15 \bmod 7 = 1$, $22 \bmod 7 = 1$, $8 \bmod 7 = 1$, $3 \bmod 7 = 3$, $29 \bmod 7 = 1$, $10 \bmod 7 = 3$.

| bucket | chain |
|---|---|
| 0 | |
| 1 | 15, 22, 8, 29 |
| 2 | |
| 3 | 3, 10 |
| 4–6 | |

Bucket $1$ has the longest chain, with four keys: these keys all differ by multiples of $7$. A real table would choose $m$ (often a prime, or a power of two with a well-mixed hash) so that patterns in the keys do not line up with $m$ like this.
:::
:::

::: exercise Linear probing {level=2 check="3"}
A table has $10$ buckets, $h(k) = k \bmod 10$, and uses linear probing. Starting from an empty table, insert $31, 41, 12, 52, 20, 9, 39$. Give the final table, and the number of buckets examined by a search for $52$. (Enter the number of buckets examined.)
::: solution
$31 \to 1$. $41$: home $1$ taken $\to 2$. $12$: home $2$ taken $\to 3$. $52$: home $2$ taken, $3$ taken $\to 4$. $20 \to 0$. $9 \to 9$. $39$: home $9$ taken, wraps to $0$ (taken), $1$, $2$, $3$, $4$ (all taken) $\to 5$.

Final table: `[20, 31, 41, 12, 52, 39, None, None, None, 9]`.

A search for $52$ examines buckets $2$ ($41$), $3$ ($12$) and $4$ ($52$): **3** buckets. Notice how the cluster in buckets $0$–$5$ made $39$ examine seven buckets.
:::
:::

::: exercise Find the bug {level=2}
A programmer stores $10\,000$ English words in a chained hash table with $1000$ buckets, using `h(word) = len(word) % 1000`. Every lookup is slow. Explain why, and say what the hash function should do instead.
::: solution
Almost all English words have between $1$ and $20$ letters, so they all land in buckets $1$ to $20$; the other $980$ buckets stay empty. The chains have hundreds of words each (all the five-letter words share one), and every lookup is a linear search of a long chain — far from $O(1)$. The function is deterministic and fast, but it fails the third requirement: it does not **spread** the keys. It should depend on every character and on their order, like the polynomial hash of [[#ex-hash-functions]], or simply use Python's `hash(word) % 1000`.
:::
:::

::: exercise Repeated values {level=2}
Write a function `first_repeat(items)` that returns the first item that appears for a second time in the list (or `None`), in $O(n)$ time. Explain why replacing your set with a list would make it $O(n^2)$.
::: solution
```python
def first_repeat(items):
    seen = set()
    for x in items:
        if x in seen:
            return x
        seen.add(x)
    return None

print(first_repeat([4, 9, 2, 7, 9, 4]), first_repeat([1, 2, 3]))
```

Output:

```text
9 None
```

Each item costs one membership test and one `add`, both $O(1)$ on average, so the function is $O(n)$. With `seen` as a list, `x in seen` is a linear search through up to $n$ items, giving $1 + 2 + \dots + n$, that is $O(n^2)$, comparisons in the worst case (a list with no repeats).
:::
:::

::: exercise After deletion {level=2}
The table `[19, None, None, 23, 43, 13, None, 27, 37, 9]` was built by linear probing with $h(k) = k \bmod 10$ ([[#ex-probing]]). Key $43$ is deleted by setting bucket $4$ to `None`. What does a search for $13$ now report, and why? What should have been done instead?
::: solution
The search starts at $13 \bmod 10 = 3$, finds $23$, moves to bucket $4$, finds it empty, and stops: "not found" — although $13$ is in bucket $5$. An empty bucket tells the search that the probe sequence has ended, which is no longer true. Running the search on the modified table confirms it:

```python
def probe_search(table, key):
    m = len(table)
    i = key % m
    for _ in range(m):
        if table[i] is None:
            return None             # an empty slot ends the search
        if table[i] == key:
            return i
        i = (i + 1) % m
    return None

table = [19, None, None, 23, 43, 13, None, 27, 37, 9]
print(probe_search(table, 13))
table[4] = None                     # "delete" 43 by emptying its slot
print(probe_search(table, 13))
table[4] = "DELETED"                # a tombstone instead
print(probe_search(table, 13))
```

Output:

```text
5
None
5
```

Bucket $4$ should have been marked with a **tombstone**, as in the last three lines: searches treat it as occupied and keep probing, while insertions may reuse it.
:::
:::

::: exercise Resizing {level=3}
Write a function `resize(buckets)` for the chained table of [[#ex-chaining]] that returns a new list of twice as many buckets containing the same key–value pairs. Apply it to the five-bucket locker table (after the change to locker $16$, before the deletion) and show the new buckets. Why can't the chains simply be copied across unchanged?
::: solution
```python
def resize(buckets):
    """Return a table with twice as many buckets holding the same pairs."""
    bigger = [[] for _ in range(2 * len(buckets))]
    for chain in buckets:
        for key, value in chain:
            bigger[hash(key) % len(bigger)].append([key, value])
    return bigger

buckets = [[[15, 'Eli']], [[16, 'Bea']], [], [], [[14, 'Ava'], [19, 'Chloe'], [24, 'Dev']]]
for i, chain in enumerate(resize(buckets)):
    print(i, chain)
```

Output:

```text
0 []
1 []
2 []
3 []
4 [[14, 'Ava'], [24, 'Dev']]
5 [[15, 'Eli']]
6 [[16, 'Bea']]
7 []
8 []
9 [[19, 'Chloe']]
```

A key's bucket is `hash(key) % m`, and $m$ has changed from $5$ to $10$, so most keys move: $15$ goes from bucket $0$ to bucket $5$, and the chain $14, 19, 24$ splits, with $19$ going to bucket $9$. Copying chains across unchanged would leave keys in buckets where `get` would never look. Every key must be **rehashed**, which is why one resize costs $O(n)$. The longest chain has gone from $3$ to $2$, and the load factor from $1$ to $0.5$.
:::
:::

::: exercise The birthday problem {level=3 check="23"}
Write a program that computes the exact probability that at least two of $k$ keys collide when each is placed in one of $m$ buckets at random. (Hint: work out the probability that all $k$ are in **different** buckets, as a product of $k$ fractions.) Use it to find the smallest $k$ for which the probability is more than $\frac12$ when $m = 365$, and when $m = 1\,000\,000$. (Enter the answer for $m = 365$.)
::: solution
The first key can go anywhere; the second must avoid one bucket, probability $\frac{m-1}{m}$; the third must avoid two, $\frac{m-2}{m}$; and so on. So
$$
P(\text{no collision}) = \frac{m}{m} \times \frac{m-1}{m} \times \dots \times \frac{m-k+1}{m}, \qquad P(\text{collision}) = 1 - P(\text{no collision}).
$$

```python
def p_collision(k, m):
    p_none = 1.0
    for i in range(k):
        p_none *= (m - i) / m
    return 1 - p_none

for k in [10, 20, 23, 30, 50]:
    print(k, round(p_collision(k, 365), 3))
k = 1
while p_collision(k, 365) <= 0.5:
    k += 1
print("people needed:", k)
k = 1
while p_collision(k, 1_000_000) <= 0.5:
    k += 1
print("keys for a million buckets:", k)
```

Output:

```text
10 0.117
20 0.411
23 0.507
30 0.706
50 0.97
people needed: 23
keys for a million buckets: 1178
```

For $m = 365$ the answer is $23$. For a million buckets, just $1178$ keys — about $0.1\%$ of the table — make a collision more likely than not. Both are about $1.2\sqrt{m}$. This is why every hash table must handle collisions, however large it is.
:::
:::
