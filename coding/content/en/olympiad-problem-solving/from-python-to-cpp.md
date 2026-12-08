Here are two programs that do exactly the same thing: add up $i \bmod 7$ for every $i$ from $0$ to $10^8 - 1$.

```python
total = 0
for i in range(100_000_000):
    total += i % 7
print(total)
```

```cpp
#include <iostream>
using namespace std;

int main() {
    long long total = 0;
    for (int i = 0; i < 100000000; i++) {
        total += i % 7;
    }
    cout << total << '\n';
    return 0;
}
```

Both print `299999995`. On our test machine the Python program took about $18.7$ seconds, and the C++ program $0.16$ seconds — more than a hundred times faster. That gap is why almost every serious contestant in an olympiad writes C++, and why the limits table of [[olympiad-problem-solving/reading-problems-and-limits#thm-rule]] gave C++ a budget of $10^8$ to $10^9$ steps per second against Python's $10^7$. Many olympiads (the IOI among them) set their time limits with C++ solutions in mind; some problems that are comfortable in C++ cannot be solved in time in Python at all.

This chapter teaches enough C++ to write contest solutions: the shape of a program, compiling and running it, integer types and **overflow** (the bug Python has spared you so far), fast input and output, `vector` and `sort`, and the containers of the **standard library** — `map`, `set`, `queue` and `priority_queue`. The approach is translation: we take solutions from earlier chapters and rewrite them line by line, so that the algorithm is already familiar and only the language is new. C++ is a large language and this is not a complete course in it, but the subset used in contests is small.

## Why C++, and how it runs {#sec-why}

Python is **interpreted**: the CPython interpreter reads your program and carries out each operation as it meets it, checking at every step what kind of value it is dealing with. When it executes `total += i % 7`, it looks up `i`, finds that it is an integer object, calls the integer remainder routine, creates a new integer object for the result, and so on. C++ is **compiled**: a compiler translates the whole program into machine instructions before it runs. Because every variable has a fixed **type** declared in advance, the compiler knows that `i % 7` is a remainder of 32-bit integers and emits the two or three processor instructions that compute it, with nothing else around them.

::: definition Static typing {#def-static-types}
In a **statically typed** language such as C++, every variable has a **type** fixed when it is declared — `int x;`, `long long total = 0;`, `string name;` — and can only ever hold values of that type. The compiler checks types before the program runs and uses them to generate fast machine code. In a **dynamically typed** language such as Python, values carry their types and a variable may refer to values of different types at different times.
:::

Static types cost a little typing and some flexibility, and they bring one real danger — fixed-size integers can overflow ([[#sec-overflow]]) — but in return the compiler catches many mistakes before the program runs, and the program runs fast.

## A first C++ program {#sec-first}

::: example Adding two numbers {#ex-add}
Write a C++ program that reads two integers and prints their sum. Compile it and run it.
::: solution
```cpp
#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;              // read two integers, separated by any white space
    cout << a + b << '\n';      // print their sum and a newline
    return 0;
}
```

```console
$ g++ -std=c++17 -O2 -Wall -o add add.cpp
$ echo "2000000000 2000000000" | ./add
4000000000
```

Line by line:

- `#include <iostream>` makes the input/output library available, rather as `import` does in Python. Each part of the standard library has its own header: `<vector>`, `<algorithm>`, `<queue>`, `<string>` and so on. (Many contestants write `#include <bits/stdc++.h>`, which includes everything at once; it works with the GCC compiler used by most judges but is not standard C++.)
- `using namespace std;` lets us write `cin` instead of `std::cin`. It is normal in contest code, though large programs avoid it.
- `int main() { … }` is the function where the program starts. Its body is a **block** in curly braces; indentation is for the reader only. `return 0;` reports success.
- `long long a, b;` declares two 64-bit integer variables. Every statement ends with a semicolon.
- `cin >> a >> b;` reads two tokens from standard input, skipping spaces and newlines — the same "read tokens, ignore the layout" behaviour we built in Python with `sys.stdin.read().split()`.
- `cout << a + b << '\n';` prints the sum and a newline character.

The command `g++ -std=c++17 -O2 -Wall -o add add.cpp` compiles `add.cpp` into a program called `add`: `-std=c++17` chooses the 2017 version of the language, `-O2` asks for optimisation (judges use it), and `-Wall` turns on warnings, which catch many bugs — read them. `./add` runs the result. With `int` instead of `long long`, the sum $4 \times 10^9$ would not fit, as the next section explains.
:::
:::

The shapes of `if`, `while` and `for` are familiar from Python, with parentheses around conditions and braces around blocks:

| Python | C++ |
|---|---|
| `if x > 0:` … `elif x < 0:` … `else:` | `if (x > 0) { … } else if (x < 0) { … } else { … }` |
| `while n != 1:` | `while (n != 1) { … }` |
| `for i in range(n):` | `for (int i = 0; i < n; i++) { … }` |
| `for i in range(n - 1, -1, -1):` | `for (int i = n - 1; i >= 0; i--) { … }` |
| `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| `x // y`, `x % y` (round down) | `x / y`, `x % y` (round towards zero) |
| `def f(a, b): return a + b` | `long long f(long long a, long long b) { return a + b; }` |
| `True`, `False`, `None` | `true`, `false` (no direct equivalent of `None`) |

The division row deserves attention: for negative numbers, C++ rounds the quotient towards zero, so `-7 / 2` is `-3` (Python's `-7 // 2` is `-4`) and `-7 % 3` is `-1` (Python gives `2`). And `/` between two integers is integer division in C++, while `7.0 / 2` is `3.5`.

## Types and integer overflow {#sec-overflow}

::: definition Fixed-size integer types {#def-int-types}
In C++ on contest judges, an `int` is a 32-bit signed integer, holding values from $-2^{31} = -2\,147\,483\,648$ to $2^{31} - 1 = 2\,147\,483\,647$ (about $\pm 2.1 \times 10^9$). A `long long` is a 64-bit signed integer, from $-2^{63}$ to $2^{63} - 1$ (about $\pm 9.2 \times 10^{18}$). A computation whose true result lies outside the range of its type **overflows**: for signed types the C++ standard calls this *undefined behaviour*, and in practice the result usually wraps around to a wrong value of the opposite sign.
:::

Python integers grow as large as needed, so Python programmers never meet overflow. In C++ it is the most common cause of Wrong Answer, and it gives no error message: the program simply prints a wrong number.

::: widget binary
bits: 16
value: 32767
mode: signed
caption: A 16-bit signed integer — the same idea as a 32-bit `int`, on a smaller scale. It shows $32\,767 = 2^{15} - 1$, the largest value that fits. Press the button that adds 1: the bits become $1000\,0000\,0000\,0000$, which in this format means $-32\,768$. A 32-bit `int` does exactly the same at $2\,147\,483\,647 + 1$. The processor does not notice anything wrong; only the programmer can.
:::

::: example An overflowing count {#ex-overflow}
The raffle problem of [[olympiad-problem-solving/reading-problems-and-limits#ex-statement]] has up to $\frac{n(n-1)}{2}$ prize pairs. Compute this for $n = 200\,000$ with `int` and with `long long`.
::: solution
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 200000;
    int pairs_int = n * (n - 1) / 2;              // wrong: n * (n - 1) overflows int
    long long pairs = 1LL * n * (n - 1) / 2;      // right: the product is done in 64 bits
    cout << pairs_int << '\n' << pairs << '\n';
    return 0;
}
```

On our machine it printed:

```text
672547168
19999900000
```

The true product $n(n-1) = 39\,999\,800\,000$ is far above $2^{31}$; in `int` it wrapped around, and the "answer" $672\,547\,168$ is meaningless (being undefined behaviour, it could even differ between compilers). Notice that declaring the *result* as `long long` is not enough: in `long long p = n * (n - 1) / 2;` the multiplication is still done in `int`, because both operands are `int`, and only the already-wrong result is converted. Writing `1LL * n` makes the first operand a `long long`, so the whole calculation is done in 64 bits.
:::
:::

::: widget plot
f: x*(x - 1)/2
x: 0, 100000
y: 0, 5000000000
hlines: 2147483647
labels: n(n-1)/2
caption: The number of pairs $\frac{n(n-1)}{2}$ against $n$, with the largest `int`, $2^{31} - 1 \approx 2.1 \times 10^9$, as a horizontal line. The curve crosses the line near $n \approx 65\,536$: for any larger $n$ a pair count stored in an `int` overflows. Contest limits of $n \le 10^5$ or $2 \times 10^5$ are just above this point — often deliberately.
:::

::: theorem Rules for choosing integer types {#thm-types}
In contest code: use `long long` for any value that can exceed about $2 \times 10^9$ — sums of many values, products, counts of pairs, distances in weighted graphs — and when in doubt; `int` is fine for indices and sizes up to $10^9$. A product of two `int` values must be converted first (`1LL * a * b`). Modulo $p = 10^9 + 7$, reduce after every operation and multiply in `long long`: two remainders below $p$ have a product below $(10^9 + 7)^2 \approx 1.0 \times 10^{18} < 9.2 \times 10^{18}$.
:::

::: proof
These rules follow from [[#def-int-types]] and the arithmetic of [[olympiad-problem-solving/number-theory-for-contests#thm-mod-rules]]: a product of two numbers each below $2^{31}$ can reach almost $2^{62}$, which fits in a `long long` but not in an `int`; and the sum of $n \le 2 \times 10^5$ values each up to $10^9$ is at most $2 \times 10^{14}$, which again needs 64 bits. Using `long long` everywhere costs little time on modern processors, while one overflow costs the whole problem.
:::

::: warning Unsigned sizes
`v.size()` returns an **unsigned** integer (type `size_t`), which cannot be negative. For an empty vector, `v.size() - 1` is not $-1$ but $2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615$, so a loop `for (int i = 0; i < v.size() - 1; i++)` on an empty vector runs (almost) for ever and reads outside the vector. Write `i + 1 < v.size()` instead, or convert first: `(int)v.size() - 1`. `-Wall` warns about comparing signed and unsigned values — one of the reasons to read the warnings.
:::

## Fast input and output {#sec-io}

`cin` and `cout` are slower than they need to be by default, because they keep themselves synchronised with the older C input/output functions. Two lines at the start of `main` switch this off, and contest solutions almost always begin with them:

```cpp
ios::sync_with_stdio(false);   // stop synchronising with C's stdio
cin.tie(nullptr);              // do not flush cout before every read from cin
```

After these lines, do not mix `cin`/`cout` with C's `scanf`/`printf` in the same program. The second habit is to end lines with `'\n'`, not `endl`: `endl` also **flushes** the output — forces it to be written out immediately — which is slow if done a million times. Printing the numbers $0$ to $999\,999$ one per line into a file took $1.46$ seconds with `endl` and the default settings, and $0.13$ seconds with `'\n'` and the two lines above.

## Vectors and sorting {#sec-vectors}

::: definition Vector {#def-vector}
A **vector** `vector<T>` is C++'s dynamic array: a sequence of values of type `T` stored next to each other in memory, with `v[i]` indexing in $O(1)$, `v.push_back(x)` appending in amortised $O(1)$ (like Python's `append`), `v.size()` giving the length and `v.back()` the last element. `vector<int> v(n);` creates $n$ zeros; `vector<long long> v(n, -1);` creates $n$ copies of $-1$; `vector<vector<int>> g(R, vector<int>(C, 0));` creates an $R \times C$ grid of separate rows.
:::

Unlike Python, C++ does **not** check indices: `v[n]` on a vector of length $n$ reads whatever happens to be in memory after it. The program may crash (Runtime Error), or carry on with a garbage value (Wrong Answer). There are no negative indices either — `v[-1]` is simply out of range.

`sort(v.begin(), v.end())` sorts a vector in increasing order in $O(n \log n)$. To sort by another order, pass a **comparison function** that returns `true` when its first argument should come *before* its second; it is usually written as a **lambda**, an unnamed function written inline as `[](parameters) { body }`.

::: example The leaderboard in C++ {#ex-board}
Translate the leaderboard of [[olympiad-problem-solving/sorting-and-greedy#ex-leaderboard]]: more points first, then fewer minutes, then name.
::: solution
```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Result {
    string name;
    int points, minutes;
};

int main() {
    vector<Result> results = {{"Ravi", 300, 41}, {"Mei", 300, 37}, {"Ola", 250, 20},
                              {"Ben", 300, 37}, {"Ana", 250, 55}};
    sort(results.begin(), results.end(), [](const Result& a, const Result& b) {
        if (a.points != b.points) return a.points > b.points;     // more points first
        if (a.minutes != b.minutes) return a.minutes < b.minutes; // then less time
        return a.name < b.name;                                   // then by name
    });
    for (size_t i = 0; i < results.size(); i++) {
        cout << i + 1 << ' ' << results[i].name << ' ' << results[i].points
             << ' ' << results[i].minutes << '\n';
    }
    return 0;
}
```

Output:

```text
1 Ben 300 37
2 Mei 300 37
3 Ravi 300 41
4 Ola 250 20
5 Ana 250 55
```

A `struct` groups named fields into one type, like a Python dataclass. `const Result& a` passes each result to the comparison by **reference** — without copying it — and promises not to change it. The comparison must be a *strict* order: it must return `false` when the two items are equal. Writing `>=` instead of `>` breaks this rule and can make `sort` crash. For the same order with less code, a key tuple works as in Python: `make_tuple(-a.points, a.minutes, a.name) < make_tuple(-b.points, b.minutes, b.name)`.
:::
:::

The `<algorithm>` header also provides `lower_bound(v.begin(), v.end(), x)`, which finds the first element $\ge x$ in a sorted vector by binary search — Python's `bisect_left` — and `upper_bound`, the first element $> x$ (`bisect_right`). They return **iterators**, positions in the vector; subtracting `v.begin()` turns an iterator into an index.

## The standard library containers {#sec-containers}

The Standard Template Library (STL) provides the data structures of [[data-structures]] ready-made. The ones used in contests correspond closely to Python's:

| Python | C++ | operations and costs |
|---|---|---|
| `list` | `vector<T>` | index $O(1)$, `push_back`/`pop_back` $O(1)$ |
| `collections.deque` | `deque<T>`, `queue<T>` | `push`/`front`/`pop` at either end $O(1)$ |
| `heapq` | `priority_queue<T>` | `push`, `top`, `pop`; **largest** first by default |
| `set` | `set<T>` (sorted), `unordered_set<T>` | `insert`, `count`, `erase`: $O(\log n)$ sorted, $O(1)$ average hashed |
| `dict` | `map<K, V>` (sorted), `unordered_map<K, V>` | `m[k]`, `m.find(k)`, `m.count(k)` |
| `tuple` of two | `pair<A, B>` | `.first`, `.second`; compared lexicographically |

Two differences catch Python programmers. First, `priority_queue` is a **max**-heap: `top()` is the *largest* element. For Dijkstra's algorithm, which needs the smallest, declare it as `priority_queue<T, vector<T>, greater<>>`. Second, `m[k]` on a `map` **creates** the key with value $0$ if it is missing — convenient for counting (`count[x]++`), but it means that merely looking at `m[k]` changes the map; use `m.find(k)` or `m.count(k)` to test for a key.

`set` and `map` keep their keys **sorted** (they are balanced binary search trees, [[data-structures/binary-search-trees]]), which Python's `set` and `dict` do not: you can iterate in order, or ask for the first key $\ge x$ with `s.lower_bound(x)` in $O(\log n)$. That makes them more powerful than their Python counterparts for some problems.

::: algorithm Translating a Python solution into C++ {#alg-translate}
1. Start from the template: the headers you need, `using namespace std;`, `int main()`, the two fast-I/O lines, `return 0;`.
2. Read the input with `cin >>` into variables of the right types: `int` for sizes and indices, `long long` for values that may be large ([[#thm-types]]).
3. Replace each Python structure by its C++ counterpart from the table above; replace `for x in range(...)` loops by counted `for` loops.
4. Check every arithmetic expression for overflow: products, sums of many terms, values multiplied before a `% MOD`.
5. Check every index: C++ will not catch an index out of range, and has no negative indices.
6. Print with `'\n'`, compile with `-Wall`, read the warnings, and test on the same cases as the Python version — the two programs should give identical output on random tests.
:::

::: example The raffle problem in C++ {#ex-pairs-cpp}
Translate the $O(n)$ dictionary solution of [[olympiad-problem-solving/reading-problems-and-limits#ex-fast]].
::: solution
```cpp
#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> seen;    // value -> how many times seen so far
    seen.reserve(2 * n);
    long long count = 0;                   // can exceed 2^31: use 64 bits
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        auto it = seen.find(k - v);        // partners earlier in the list
        if (it != seen.end()) count += it->second;
        seen[v]++;
    }
    cout << count << '\n';
    return 0;
}
```

```console
$ printf '6 10\n3 7 5 5 2 8\n' | ./pairs
3
$ printf '4 6\n3 3 3 3\n' | ./pairs
6
```

On $200\,000$ tickets all showing $5$ with $K = 10$ it prints $19\,999\,900\,000$, the same as the Python version; with `int count` it would overflow. `seen.find(k - v)` looks the key up without creating it (`seen[k - v]` would insert a $0$ for every missing partner). `auto` lets the compiler work out a variable's type — here an iterator into the map, whose `->second` is the stored count. `reserve` prepares room for the expected number of keys, which avoids repeated rehashing. (On some online judges, tests are designed to make `unordered_map` slow by causing many collisions; `map` is a safe $O(\log n)$ alternative.)
:::
:::

::: example Dijkstra's algorithm in C++ {#ex-dijkstra-cpp}
Translate [[olympiad-problem-solving/graph-problems#ex-dijkstra]], reading the graph from the input.
::: solution
```cpp
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, long long>>> adj(n);       // adj[u] = {(v, w), ...}
    for (int i = 0; i < m; i++) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    const long long INF = 4e18;
    vector<long long> dist(n, INF);
    // a min-heap of (distance, vertex): greater<> makes the smallest come out first
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    dist[0] = 0;
    heap.push({0, 0});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;                     // out-of-date entry
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                heap.push({dist[v], v});
            }
        }
    }
    for (int v = 0; v < n; v++) cout << dist[v] << (v + 1 < n ? ' ' : '\n');
    return 0;
}
```

```console
$ printf '5 7\n0 1 7\n0 2 3\n2 1 2\n1 3 4\n2 3 9\n3 4 1\n2 4 12\n' | ./dijkstra
0 5 3 9 10
```

The output matches the Python version. `auto [d, u] = heap.top();` is a C++17 **structured binding**, which unpacks a pair as Python unpacks a tuple; `for (auto [v, w] : adj[u])` loops over the pairs in a vector like `for v, w in adj[u]`. `INF` is $4 \times 10^{18}$, well inside the `long long` range — but adding a weight to it could overflow, which is why the code never adds to a distance that is still `INF` (a vertex is only taken from the heap after it has a finite distance). `heap.top()` and `heap.pop()` are separate in C++: `pop` returns nothing.
:::
:::

::: quiz
Which declarations are correct for the stated purpose?
- [x] `long long total = 0;` to add up $2 \times 10^5$ values of up to $10^9$
- [ ] `int count = 0;` to count up to $n(n-1)/2$ pairs with $n = 2 \times 10^5$
- [x] `priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;` for Dijkstra's algorithm
- [ ] `priority_queue<pair<long long, int>> pq;` for Dijkstra's algorithm, used exactly as in Python's `heapq`
::: solution
The total can reach $2 \times 10^{14}$ and the pair count $2 \times 10^{10}$, both beyond `int`. A default `priority_queue` gives the *largest* element first, the opposite of `heapq`; it can be used for Dijkstra only by pushing negated distances, a common trick, but not "exactly as in Python".
:::
:::

::: quiz
What does `cout << -7 / 2 << ' ' << -7 % 3;` print in C++?
- [ ] `-4 2`, as in Python
- [x] `-3 -1`
- [ ] `-3.5 -1`
::: solution
C++ integer division rounds towards zero, so $-7/2 = -3$, and the remainder has the sign of the dividend: $-7 = (-2) \cdot 3 + (-1)$. Python rounds down instead, giving $-4$ and $2$. When a remainder must be in $0..m-1$ in C++, write `((a % m) + m) % m`.
:::
:::

::: history C++ and the standard library
Bjarne Stroustrup began work on "C with Classes" at Bell Labs in 1979, adding classes and other features to the C language, and the language was renamed C++ in 1983. Its first international standard came in 1998, and with it the Standard Template Library, designed by Alexander Stepanov with Meng Lee: generic containers (vectors, lists, sets, maps) and algorithms (sorting, searching, heaps) that work on any type, with stated time complexities. Standards since — C++11, C++14, C++17, C++20 and C++23 — added features used every day in contest code, such as `auto`, lambdas and structured bindings. Most judges in 2026 accept C++17 or C++20.
:::

## Where this leads {#sec-next}

This chapter ends the course, but not the road. The natural next step is practice: the problem archives of national olympiads and of online judges, worked through by topic and then in timed sets. Laaksonen's *Guide to Competitive Programming* (listed in the references of [[olympiad-problem-solving]]) covers the next layer of techniques in C++ — segment trees and Fenwick trees, bitmask and tree DP, strongly connected components, flows, string hashing — at exactly the right level. The deeper theory is in the university courses of the Computer Science Atlas ([CS Atlas: algorithms](/a/cs/course.php?c=algorithms)), and [[theory-of-computation]] explains which problems no algorithm, in any language, can solve at all.

::: summary
- C++ is compiled and statically typed, which makes contest programs typically 10–100 times faster than CPython; compile with `g++ -std=c++17 -O2 -Wall`.
- A program is `#include` lines, `using namespace std;` and `int main() { … return 0; }`; statements end with `;` and blocks use braces.
- `int` holds about $\pm 2.1 \times 10^9$ and `long long` about $\pm 9.2 \times 10^{18}$; overflow is silent. Use `long long` for sums, products and counts, and `1LL * a * b` for products of `int`s.
- C++ integer division rounds towards zero, and `%` of a negative number is negative.
- Start `main` with `ios::sync_with_stdio(false); cin.tie(nullptr);` and end lines with `'\n'`, not `endl`.
- `vector`, `sort` with a lambda, `lower_bound`, `queue`, `priority_queue` (largest first: use `greater<>` for a min-heap), `map`/`set` (sorted) and their `unordered_` versions cover almost every contest need.
- C++ does not check indices, and `size()` is unsigned: guard every index and every `size() - 1`.
- Translate tested Python solutions line by line, and compare the two on random tests.
:::

## Exercises

::: exercise Choosing a type {level=1}
For each value, choose `int` or `long long`: (a) the number of vertices $n \le 2 \times 10^5$; (b) the sum of $n \le 2 \times 10^5$ weights, each up to $10^9$; (c) the product of two remainders modulo $10^9 + 7$; (d) a loop index from $0$ to $n - 1$.
::: solution
(a) `int`. (b) `long long`: up to $2 \times 10^{14}$. (c) `long long`: up to about $10^{18}$. (d) `int`. When in doubt, choose `long long` — it is almost never the cause of a Time Limit Exceeded, while `int` is often the cause of a Wrong Answer.
:::
:::

::: exercise Integer division {level=1}
Predict the output of `cout << 7 / 2 << ' ' << 7 % 3 << ' ' << -7 / 2 << ' ' << -7 % 3 << ' ' << 7.0 / 2 << '\n';` and compare it with Python's `print(7 // 2, 7 % 3, -7 // 2, -7 % 3, 7 / 2)`.
::: solution
C++ prints `3 1 -3 -1 3.5` and Python prints `3 1 -4 2 3.5`. They agree for non-negative numbers; for negative ones, C++ rounds towards zero and Python rounds down. `7.0 / 2` is a floating-point division in C++ because one operand is a `double`.
:::
:::

::: exercise Adding many numbers {level=1 check="3000000000"}
Write a C++ program that reads $n$ and then $n$ integers and prints their sum. What does it print for the input `3 1000000000 1000000000 1000000000`? (Enter the output.) What would it print if `total` were an `int`?
::: solution
```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        total += x;
    }
    cout << total << '\n';
    return 0;
}
```

It prints `3000000000`. With `int total`, the sum would overflow past $2\,147\,483\,647$ after the third addition and the program would print a negative number (in practice $-1\,294\,967\,296$, though overflow is undefined behaviour).
:::
:::

::: exercise Find the bug {level=2 check="259106859"}
This program should print $123456789 \cdot 987654321 \bmod (10^9 + 7)$, but on our machine it printed `-67153019`. Explain and fix it, and give the correct value. (Enter the correct value.)

```cpp
#include <iostream>
using namespace std;

const int MOD = 1000000007;

int main() {
    int a = 123456789, b = 987654321;
    int wrong = a * b % MOD;
    cout << wrong << '\n';
    return 0;
}
```
::: solution
`a * b` multiplies two `int`s, so the product — about $1.2 \times 10^{17}$ — is computed in 32 bits and overflows before `% MOD` is applied; the remainder of the garbage value is negative. Make the product 64-bit: `long long right = 1LL * a * b % MOD;`, which prints `259106859`. Python's `123456789 * 987654321 % (10**9 + 7)` gives the same value.
:::
:::

::: exercise Find the bug, again {level=2}
This loop should count the neighbouring pairs in a vector. Explain why it misbehaves for an empty vector, and give two fixes.

```cpp
vector<int> v;
int pairs = 0;
for (int i = 0; i < v.size() - 1; i++) pairs++;
```
::: solution
`v.size()` is unsigned, so for an empty vector `v.size() - 1` wraps around to $2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615$, and the comparison `i < v.size() - 1` is done in unsigned arithmetic too. The loop runs far past the end of the vector (and `i` itself would overflow). Fixes: `for (int i = 0; i + 1 < (int)v.size(); i++)`, or `for (int i = 0; i < (int)v.size() - 1; i++)` — after the cast, `(int)v.size() - 1` is $-1$ and the loop does not run. With either fix `pairs` is $0$. The compiler's `-Wall` warning "comparison of integer expressions of different signedness" points straight at the problem.
:::
:::

::: exercise Rainfall in C++ {level=2}
Translate the prefix-sum program of [[olympiad-problem-solving/prefix-sums-and-two-pointers#ex-rain]] into C++, with fast input and output, and check it on the same input.
::: solution
```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> prefix(n + 1, 0);      // prefix[i] = a[1] + ... + a[i]
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        prefix[i] = prefix[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << prefix[r] - prefix[l - 1] << '\n';
    }
    return 0;
}
```

```console
$ printf '8 3\n4 0 7 2 0 0 5 3\n1 8\n3 5\n5 6\n' | ./rain
21
9
0
```

`while (q--)` runs the body $q$ times: it tests `q`, then decreases it. The prefix sums are `long long` because $2 \times 10^5$ days of large values could exceed the `int` range.
:::
:::

::: exercise The knapsack in C++ {level=3}
Translate the one-row 0/1 knapsack of [[olympiad-problem-solving/dynamic-programming-problems#ex-knapsack]] into C++. The input gives $n$ and $W$, then $n$ lines with a weight and a value. Check it on the hiking items for $W = 7$, $9$ and $14$.
::: solution
```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    vector<long long> best(W + 1, 0);        // best[w] = most value with weight <= w
    for (int i = 0; i < n; i++) {
        int weight;
        long long value;
        cin >> weight >> value;
        for (int w = W; w >= weight; w--)    // downwards: each item at most once
            best[w] = max(best[w], best[w - weight] + value);
    }
    cout << best[W] << '\n';
    return 0;
}
```

For the items $(3, 30), (4, 50), (2, 15), (5, 60)$ it prints $80$, $110$ and $155$, as in Python. The loop `for (int w = W; w >= weight; w--)` is the C++ form of `range(capacity, weight - 1, -1)`. With $n = 100$ random items and $W = 10^5$, the $10^7$ updates took $0.02$ seconds on our test machine, against $1.6$ seconds for the Python version.
:::
:::

::: exercise Longest increasing subsequence in C++ {level=3 check="5"}
Translate the $O(n \log n)$ method of [[olympiad-problem-solving/dynamic-programming-problems#thm-tails]] into C++ using `lower_bound`, and run it on $3, 10, 2, 1, 20, 4, 6, 7, 5, 8$ (input: $n$ and then the numbers). (Enter the output.)
::: solution
```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> tails;                       // tails[k] = smallest end of a length-(k+1) pick
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);   // first tail >= x
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << '\n';
    return 0;
}
```

```console
$ echo "10 3 10 2 1 20 4 6 7 5 8" | ./lis
5
```

`lower_bound` returns an iterator to the first element $\ge x$ — the C++ form of `bisect_left` — or `tails.end()` if there is none. `*it = x` writes through the iterator into the vector. On the plants of [[olympiad-problem-solving/dynamic-programming-problems#ex-lis]] the program prints $4$, as the Python version did.
:::
:::
