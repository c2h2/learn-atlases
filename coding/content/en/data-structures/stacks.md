You are writing an essay. You type a sentence, delete a word, paste a paragraph, and make a heading bold. Then you change your mind and press **Undo** four times. The editor takes back the bold first, then the paste, then the deletion, then the sentence: always the *most recent* change that has not yet been undone. The browser's **Back** button works the same way — it returns to the page you visited most recently — and so does a pile of plates in a canteen: the plate you take is the last one that was put on.

All three keep a collection in which the only item you can reach is the newest one. That collection is a **stack**, and it is one of the most useful structures in computing: it checks that the brackets in your program match, evaluates arithmetic in calculators and compilers, and keeps track of every function call your program makes. In this chapter we define the stack as an abstract data type, implement it twice — with a Python list and with a fixed-size array — and use it to solve three classic problems.

## The stack abstract data type

::: definition Stack {#def-stack}
A **stack** is a collection of items in which items are added and removed at the same end, called the **top**. Its operations are:

- `push(x)`: put `x` on the top of the stack;
- `pop()`: remove the item on the top and return it;
- `peek()` (also called `top()`): return the item on the top without removing it;
- `is_empty()`: return whether the stack has no items;
- `size()`: return the number of items.

The item removed by `pop` is always the one most recently pushed that is still on the stack, so a stack is **last in, first out** (**LIFO**).
:::

Notice what the definition leaves out. There is no way to look at the third item down, to insert in the middle, or to search. That is deliberate. By promising less than a list, a stack can be implemented very efficiently, and a program that uses a stack is easier to reason about: you know that nothing other than the top can ever change.

Two things can go wrong. Popping or peeking at an empty stack makes no sense; this is called **stack underflow**. And if the stack is stored in a block of fixed size, pushing onto a full stack is impossible; this is **stack overflow**. A careful implementation checks for both, and a careful program never pops without knowing the stack is non-empty.

::: example Following a sequence of operations {#ex-stack-ops}
Starting with an empty stack, carry out `push(3)`, `push(8)`, `push(1)`, `pop()`, `push(6)`, `peek()`, `pop()`, `pop()`. What does each `pop` and `peek` return, and what is left at the end?
::: solution
We write the stack from bottom to top, with the top on the right.

| operation | stack afterwards | returns |
|---|---|---|
| `push(3)` | 3 | |
| `push(8)` | 3 8 | |
| `push(1)` | 3 8 1 | |
| `pop()` | 3 8 | 1 |
| `push(6)` | 3 8 6 | |
| `peek()` | 3 8 6 | 6 |
| `pop()` | 3 8 | 6 |
| `pop()` | 3 | 8 |

The pops return $1, 6, 8$, and $3$ is left on the stack. The $1$ came off before the $8$ that was pushed earlier: last in, first out.
:::
:::

Step through the same operations in the figure, then press the buttons to push and pop your own items. Try popping until the stack is empty, and once more; then push until it is full.

::: widget stackqueue
kind: stack
capacity: 5
ops: push 3; push 8; push 1; pop; push 6; peek; pop; pop
caption: The operations of the example, one at a time. Only the top item can be reached; a pop always returns the newest item still on the stack. This stack holds at most 5 items, so a sixth push causes overflow, and a pop on an empty stack causes underflow.
:::

## A stack built on a Python list

A Python list already has everything a stack needs, provided we choose the right end for the top. Appending and popping at the **end** of a list are $O(1)$ (amortised for `append`), while inserting and popping at the front are $O(n)$, because every other item moves ([[data-structures/arrays-and-lists]]). So the top of the stack is the end of the list.

Wrapping the list in a class of our own makes the interface explicit: users of the class can push, pop and peek, and nothing else.

```python
class Stack:
    """A stack of any values; the top is the end of the list."""
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if self.is_empty():
            raise IndexError("pop from an empty stack")
        return self.items.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("peek at an empty stack")
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)

s = Stack()
for word in ["red", "green", "blue"]:
    s.push(word)
print(s.peek(), s.size())
print(s.pop(), s.pop())
s.push("pink")
print(s.items)
print(s.pop(), s.pop(), s.is_empty())
s.pop()
```

Output:

```text
blue 3
blue green
['red', 'pink']
pink red True
Traceback (most recent call last):
  ...
IndexError: pop from an empty stack
```

Every operation does a fixed amount of work, so all five are $O(1)$ — `push` in the amortised sense. The last line shows underflow being reported clearly, with a message that says what went wrong, rather than a confusing error from deep inside the program ([[programming-techniques/error-handling]]).

::: warning The top belongs at the end
It is tempting to treat `items[0]` as the top, because that is where we "see" the stack start when we print it. But then `push` becomes `items.insert(0, x)` and `pop` becomes `items.pop(0)`, and both move every item in the list: $O(n)$ each, so $n$ operations cost $O(n^2)$. The answers are the same, which is why this mistake survives testing on small examples; it only shows when the stack is large. Keep the top at the end, where a list is fast.
:::

## A stack in a fixed-size array

Many languages — and many exam questions — have no growable list: a stack is stored in an array of fixed size, together with an integer **top pointer** that holds the index of the top item. The stack is empty when the pointer is $-1$ and full when it is the last index of the array.

::: algorithm Push and pop with a top pointer {#alg-array-stack}
The array `data` has `capacity` slots, indexed $0$ to `capacity` $- 1$; `top` starts at $-1$.
```text
PROCEDURE Push(item)
    IF top = capacity - 1 THEN
        OUTPUT "Stack overflow"
    ELSE
        top ← top + 1
        data[top] ← item
    ENDIF
ENDPROCEDURE

FUNCTION Pop()
    IF top = -1 THEN
        OUTPUT "Stack underflow"
        RETURN null
    ELSE
        item ← data[top]
        top ← top - 1
        RETURN item
    ENDIF
ENDFUNCTION
```
:::

The order of the two lines inside each `ELSE` matters. `Push` moves the pointer up *before* writing, because `top` points at the current top item, which must not be overwritten. `Pop` reads the item *before* moving the pointer down.

::: example An array stack with capacity 3 {#ex-array-stack}
Implement [[#alg-array-stack]] in Python, push $10, 20, 30, 40$ onto a stack of capacity $3$, pop once and push $50$. Show the pointer and the array after each stage.
::: solution
```python
class ArrayStack:
    """A stack in a fixed-size array, as in a language without dynamic lists."""
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.top = -1                      # index of the top item; -1 means empty

    def push(self, item):
        if self.top == len(self.data) - 1:
            print("overflow: cannot push", item)
            return False
        self.top += 1
        self.data[self.top] = item
        return True

    def pop(self):
        if self.top == -1:
            print("underflow: nothing to pop")
            return None
        item = self.data[self.top]
        self.top -= 1
        return item

s = ArrayStack(3)
for x in [10, 20, 30, 40]:
    s.push(x)
print(s.pop(), s.top, s.data)
s.push(50)
print(s.top, s.data)
```

Output:

```text
overflow: cannot push 40
30 1 [10, 20, 30]
2 [10, 20, 50]
```

After three pushes `top` is $2$ and the array is full, so $40$ is refused. Popping returns $30$ and sets `top` to $1$ — but look at the array: $30$ is **still there**. Popping does not erase anything; it only moves the pointer, and slot $2$ is now regarded as free. The next push simply overwrites it with $50$. Everything above the top pointer is rubbish that the stack ignores. (This is also why reading memory that a program has "freed" can reveal old data.)
:::
:::

::: quiz
An array stack with capacity $5$ has `top = 2`. How many items does it hold, and how many more can be pushed?
- [ ] $2$ items; $3$ more
- [x] $3$ items; $2$ more
- [ ] $3$ items; $3$ more
- [ ] $2$ items; $2$ more
::: solution
`top` is the **index** of the top item, and indices start at $0$, so the items are in slots $0$, $1$ and $2$: three items. The last slot is index $4$, so two more pushes fit (to indices $3$ and $4$). The number of items is always `top + 1`.
:::
:::

## Checking brackets

Every programming language, and every calculator, must check that brackets match: `(a[1] + b) * {c}` is fine, but `([)]` is not, even though it has one of each kind of opening and closing bracket. Counting is not enough. What matters is that each closing bracket matches the **most recent opening bracket that has not yet been closed** — and "most recent not yet dealt with" is exactly what a stack gives us.

::: algorithm Bracket matching {#alg-brackets}
```text
FUNCTION Balanced(text)
    stack ← empty stack
    FOR EACH ch IN text
        IF ch is an opening bracket THEN
            Push(ch)
        ELSE IF ch is a closing bracket THEN
            IF stack is empty THEN
                RETURN False            // nothing to close
            ENDIF
            IF Pop() does not match ch THEN
                RETURN False            // wrong kind of bracket
            ENDIF
        ENDIF                           // any other character is ignored
    ENDFOR
    RETURN stack is empty               // left-over openers were never closed
ENDFUNCTION
```
:::

::: theorem The bracket algorithm is correct {#thm-brackets}
[[#alg-brackets]] returns True exactly when every closing bracket in the text matches the nearest unclosed opening bracket before it, and every opening bracket is closed.
:::

::: proof
The key fact is a **loop invariant**, a statement that is true before and after every pass of the loop: *the stack holds, from bottom to top, the opening brackets read so far that have not yet been closed, in the order they appeared.* It is true at the start (nothing read, stack empty). Reading an opener pushes it on top, where it belongs as the newest unclosed opener. Reading a closer: the nearest unclosed opener before it is, by the invariant, the top of the stack. If the stack is empty there is no opener to match, and the text is unbalanced; if the top is the wrong kind, the text is unbalanced; otherwise the pair matches, and popping it keeps the invariant true. Other characters change nothing. So the algorithm only returns False at a genuine error. If it reaches the end of the text, every closer has matched, and by the invariant the stack holds exactly the openers that were never closed: the text is balanced if and only if the stack is empty.
:::

In Python a dictionary records which opener belongs to each closer:

```python
PAIRS = {")": "(", "]": "[", "}": "{"}

def balanced(text):
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)                 # an opener waits on the stack
        elif ch in ")]}":
            if not stack:                    # a closer with nothing open
                return False
            if stack.pop() != PAIRS[ch]:     # the wrong kind of opener
                return False
    return not stack                         # anything left was never closed

for t in ["(a[1] + b) * {c}", "([)]", "((x)", "x)(", ""]:
    print(repr(t), balanced(t))
```

Output:

```text
'(a[1] + b) * {c}' True
'([)]' False
'((x)' False
'x)(' False
'' True
```

The three unbalanced strings fail for the three different reasons in the algorithm: `([)]` has a wrong kind of bracket (the `)` meets `[` on top), `((x)` leaves an opener on the stack, and `x)(` meets a closer with an empty stack. Each character is pushed and popped at most once, so the algorithm is $O(n)$ for a text of $n$ characters.

The figure runs the same function line by line on a short text that is *not* balanced. Watch the stack grow and shrink, and predict which check will catch the error.

::: widget tracer
code: PAIRS = {")": "(", "]": "[", "}": "{"} | | def balanced(text): |     stack = [] |     for ch in text: |         if ch in "([{": |             stack.append(ch) |         elif ch in ")]}": |             if not stack: |                 return False |             if stack.pop() != PAIRS[ch]: |                 return False |     return not stack | | print(balanced("[(x)]{"))
vars: ch; stack
caption: The function `balanced` from above (without its comments), called on "[(x)]{". The stack holds the openers still waiting to be closed. Every closer pops one opener and compares it with `PAIRS[ch]`, the opener that belongs to it. Which line finally makes the function return False here? Change nothing, but think: what would happen with "[(x])"?
:::

## Evaluating postfix expressions

We normally write arithmetic in **infix** notation, with each operator between its operands: $(2 + 3) \times 4$. Infix needs brackets and precedence rules ("multiply before adding") to be unambiguous. In **postfix** notation, also called **reverse Polish notation** (RPN), each operator comes *after* its two operands: $(2 + 3) \times 4$ becomes `2 3 + 4 *`, while $2 + 3 \times 4$ becomes `2 3 4 * +`. Postfix needs no brackets and no precedence rules at all, and a stack evaluates it in a single left-to-right pass.

::: algorithm Evaluate a postfix expression {#alg-postfix}
```text
FUNCTION EvalPostfix(tokens)
    stack ← empty stack
    FOR EACH token IN tokens
        IF token is a number THEN
            Push(token)
        ELSE                              // token is an operator
            right ← Pop()                 // the top is the SECOND operand
            left ← Pop()
            Push(left token right)        // e.g. left - right
        ENDIF
    ENDFOR
    RETURN Pop()                          // the stack now holds just the answer
ENDFUNCTION
```
:::

::: example Evaluating `7 2 3 + * 4 -` {#ex-postfix}
Evaluate the postfix expression `7 2 3 + * 4 -`, showing the stack after each token, and write it in infix.
::: solution
```python
def eval_postfix(expression):
    stack = []
    for token in expression.split():
        if token in "+-*/":
            right = stack.pop()              # the top is the RIGHT operand
            left = stack.pop()
            if token == "+":
                stack.append(left + right)
            elif token == "-":
                stack.append(left - right)
            elif token == "*":
                stack.append(left * right)
            else:
                stack.append(left / right)
        else:
            stack.append(int(token))
        print(f"{token:>3}  {stack}")
    return stack.pop()

print(eval_postfix("7 2 3 + * 4 -"))
```

Output:

```text
  7  [7]
  2  [7, 2]
  3  [7, 2, 3]
  +  [7, 5]
  *  [35]
  4  [35, 4]
  -  [31]
31
```

The `+` combines the two most recent numbers, $2 + 3 = 5$; the `*` then combines $7$ with that result; the `-` subtracts $4$. In infix the expression is $7 \times (2 + 3) - 4 = 31$. Notice that the brackets, needed in infix, have disappeared: the order of the tokens says everything.
:::
:::

::: warning The order of the operands
For `+` and `*` it does not matter which popped number comes first, but for `-` and `/` it does. The first pop returns the **right-hand** operand, because it was pushed last. `8 2 -` means $8 - 2 = 6$; if you subtract in the order you pop, you get $2 - 8 = -6$. A good test for any postfix evaluator is an expression like `8 2 -`, where the wrong order gives a different answer.
:::

Here is the evaluation of `7 2 3 + * 4 -` as stack operations. Each operator pops two numbers and pushes one.

::: widget stackqueue
kind: stack
capacity: 4
ops: push 7; push 2; push 3; pop; pop; push 5; pop; pop; push 35; push 4; pop; pop; push 31
caption: The postfix expression 7 2 3 + * 4 − evaluated on a stack. Numbers are pushed; each operator pops the right operand, then the left one, and pushes the result. At most three numbers are ever on the stack at once. How deep would the stack need to be for 1 2 3 4 + + +?
:::

Compilers turn the infix expressions in your program into postfix form (or something very like it) using a second stack that holds operators while their operands are read — Edsger Dijkstra's **shunting-yard algorithm** of 1961. The virtual machine that runs Python programs is itself a stack machine: `python3 -m dis` shows that the line `x = (a + b) * c` becomes instructions that load `a` and `b` onto a stack, add them, load `c`, multiply and store the result.

::: quiz
What is the value of the postfix expression `6 2 3 + * 4 -`?
- [ ] $11$
- [x] $26$
- [ ] $16$
- [ ] $-26$
::: solution
Push $6, 2, 3$; `+` gives $2 + 3 = 5$; `*` gives $6 \times 5 = 30$; push $4$; `-` gives $30 - 4 = 26$. In infix, $6 \times (2 + 3) - 4$. The answer $-26$ comes from subtracting in the wrong order, $4 - 30$.
:::
:::

## Undo and redo

The text editor at the start of the chapter needs two stacks. Before each change, it pushes the current state onto an **undo stack**. Undo pops the most recent state and restores it — but first pushes the state being abandoned onto a **redo stack**, so that the undo can itself be undone. Any new change clears the redo stack, because the states on it belonged to a future that will now never happen.

::: example Two stacks for undo and redo {#ex-undo}
Implement undo and redo for a very small editor whose whole state is one string, and run a short session.
::: solution
```python
text = ""
undo_stack = []
redo_stack = []

def type_text(new):
    global text
    undo_stack.append(text)          # remember the state before the change
    redo_stack.clear()               # a new action makes old redos meaningless
    text = text + new

def undo():
    global text
    if undo_stack:
        redo_stack.append(text)
        text = undo_stack.pop()

def redo():
    global text
    if redo_stack:
        undo_stack.append(text)
        text = redo_stack.pop()

type_text("Dear ")
type_text("Sam")
type_text(", hello")
undo(); print(repr(text))
undo(); print(repr(text))
redo(); print(repr(text))
type_text("!")
redo(); print(repr(text))
```

Output:

```text
'Dear Sam'
'Dear '
'Dear Sam'
'Dear Sam!'
```

The two undos take back `, hello` and then `Sam`; the redo restores `Sam`. Typing `!` clears the redo stack, so the final `redo` does nothing: `, hello` is gone for good — exactly what real editors do. (The `global` lines let the functions change the module-level variable `text`; a class would be the tidier design, see [[python-2/scope]].) Storing a whole copy of the text for every change is wasteful in a large document; real editors push a small record of each *change* instead, such as "inserted 3 characters at position 120", and undo it by doing the opposite.
:::
:::

## The call stack

The most important stack in your computer is one you never create yourself. When a function is called, the computer must remember where to come back to when it finishes, together with the values of its local variables. It keeps this information in a record called a **stack frame**, and the frames live on the **call stack**: calling a function pushes a frame, and returning pops it.

The stack is exactly right for this job, because function calls are themselves last in, first out: if `main` calls `report`, which calls `average`, then `average` must return before `report` can, and `report` before `main`. This is also how recursion works ([[programming-techniques/recursion]]): each recursive call pushes a new frame with its own copy of the parameters, so the many unfinished calls of one function do not interfere with each other.

The call stack has a limited size. Python sets a limit of $1000$ frames by default, to stop a runaway recursion from using all the memory, and raises an error when it is exceeded:

```python
def countdown(n):
    if n == 0:
        return 0
    return 1 + countdown(n - 1)

print(countdown(500))
try:
    countdown(100000)
except RecursionError as e:
    print("RecursionError:", e)
```

Output:

```text
500
RecursionError: maximum recursion depth exceeded
```

(Older versions of Python add a few words to the message.) This is a genuine **stack overflow** — the error that gave a well-known programming website its name. When a recursive algorithm needs to go deeper than the limit, the fix is usually to rewrite it with a loop and an explicit stack of our own, which lives in ordinary memory and can grow as large as needed; [[algorithms-2/tree-traversal]] and [[algorithms-2/graph-search]] do exactly that.

::: history
Alan Turing's 1945 design for the ACE computer already described a way of storing the return addresses of nested subroutine calls, last in first out, with instructions he called BURY and UNBURY. The stack as a general principle was developed by Friedrich L. Bauer and Klaus Samelson in Munich, who in 1957 applied for a patent on a "Kellerprinzip" (cellar principle) for translating and evaluating arithmetic formulas with a stack; their ideas shaped the design of ALGOL 60 and its compilers. Postfix notation comes from the Polish logician Jan Łukasiewicz, who in the 1920s wrote logical formulas with the operators *in front* (Polish notation); writing them *after* gives "reverse Polish". Hewlett-Packard's HP-35 of 1972, the first pocket scientific calculator, used reverse Polish entry, and generations of engineers learned to think with a stack.
:::

## Where this leads

The next chapter, [[data-structures/queues]], keeps the idea of adding and removing at the ends but changes the rule to *first in, first out*. In [[data-structures/linked-lists]] you will see a stack built from nodes instead of an array, with no capacity limit and no copying. Algorithms 2 uses stacks constantly: depth-first traversal of trees and depth-first search of graphs are stack algorithms ([[algorithms-2/tree-traversal]], [[algorithms-2/graph-search]]), and expression trees connect infix and postfix notation. At university, stacks reappear in parsing ([Computer Science Atlas](/a/cs/)) and in **pushdown automata**, the machines that recognise languages with nested brackets ([[theory-of-computation]]).

::: summary
- A **stack** is a last-in, first-out collection with `push`, `pop`, `peek`, `is_empty` and `size`; only the top item can be reached.
- Popping an empty stack is **underflow**; pushing onto a full fixed-size stack is **overflow**. Check before you pop.
- With a Python list, the top is the **end** of the list, making every operation $O(1)$; using the front makes each $O(n)$.
- In a fixed-size array, a **top pointer** starts at $-1$; push increments then writes, pop reads then decrements, and popped items are not erased.
- A stack checks **brackets** in $O(n)$: each closer must match the most recent unclosed opener, and the stack must be empty at the end.
- **Postfix** expressions need no brackets and are evaluated with one stack; the first number popped is the **right** operand.
- Two stacks give **undo and redo**, and the **call stack** holds a frame for every unfinished function call.
:::

## Exercises

::: exercise Operations by hand {level=1 check="5"}
Starting with an empty stack, carry out `push(4)`, `push(7)`, `pop()`, `push(2)`, `push(9)`, `pop()`, `pop()`, `push(5)`. Which values are popped, in order, and what is on the top at the end? (Enter the value on the top at the end.)
::: solution
| operation | stack (top on the right) | popped |
|---|---|---|
| `push(4)` | 4 | |
| `push(7)` | 4 7 | |
| `pop()` | 4 | 7 |
| `push(2)` | 4 2 | |
| `push(9)` | 4 2 9 | |
| `pop()` | 4 2 | 9 |
| `pop()` | 4 | 2 |
| `push(5)` | 4 5 | |

The pops return $7, 9, 2$, and the top is $5$, with $4$ beneath it.
:::
:::

::: exercise Postfix by hand {level=1 check="15"}
Evaluate the postfix expression `2 3 + 7 4 - *`, and write it in infix notation. (Enter its value.)
::: solution
Push $2$, $3$; `+` gives $5$. Push $7$, $4$; `-` gives $7 - 4 = 3$, so the stack holds $5, 3$. `*` gives $15$. In infix: $(2 + 3) \times (7 - 4) = 15$.
:::
:::

::: exercise Which are balanced? {level=1}
Use [[#alg-brackets]] to decide which of these are balanced, and for each unbalanced one say which check fails: (a) `{[()()]}` (b) `{[(])}` (c) `(()` (d) `())(`.
::: solution
(a) Balanced: every closer meets its partner on top, and the stack ends empty. (b) Unbalanced: after `{[(` the closer `]` meets `(` on top — wrong kind. (c) Unbalanced: one `(` is left on the stack at the end. (d) Unbalanced: after `()`, the second `)` meets an empty stack.
:::
:::

::: exercise A full stack {level=2 check="2"}
An array stack has capacity $4$ and starts empty. It receives `push(A)`, `push(B)`, `pop()`, `push(C)`, `push(D)`, `push(E)`, `push(F)`, `pop()`. Which push causes overflow, what is `top` at the end, and what does the array contain? (Enter the final value of `top`.)
::: solution
After `push(A)`, `push(B)`: `top` $= 1$, array `A B _ _`. `pop()` returns `B`, `top` $= 0$ (the `B` stays in slot $1$). `push(C)` writes slot $1$: `A C _ _`, `top` $= 1$. `push(D)`, `push(E)` fill slots $2$ and $3$: `A C D E`, `top` $= 3$, full. `push(F)` causes **overflow** and is refused. The final `pop()` returns `E` and sets `top` $= 2$; the array still contains `A C D E`, but slot $3$ is now free. Final `top`: $2$.
:::
:::

::: exercise Find the bug {level=2}
This function is meant to check whether the round brackets in a string are balanced. Test it on `"(())"`, `"())"` and `"(()"`, explain the wrong answer, and fix it.

```python
def balanced_bug(text):
    stack = []
    for ch in text:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            if not stack:
                return False
            stack.pop()
    return True
```
::: solution
Running it:

```text
(()) True
()) False
(() True
```

`(()` is reported as balanced, which is wrong. The function never checks what is **left on the stack** at the end: an opener that is never closed is still sitting there. Fix the last line to `return not stack` (or `return len(stack) == 0`). A good test plan for a bracket checker includes one example of each way of failing: a mismatched pair, a closer with nothing open, and an opener left over.
:::
:::

::: exercise Reversing with a stack {level=2}
Write a function `reverse_words(sentence)` that uses a stack (a list with `append` and `pop` only) to return the words of a sentence in reverse order, so that `reverse_words("the cat sat down")` returns `"down sat cat the"`. Why does a stack reverse things?
::: solution
```python
def reverse_words(sentence):
    stack = []
    for word in sentence.split():
        stack.append(word)
    out = []
    while stack:
        out.append(stack.pop())
    return " ".join(out)

print(reverse_words("the cat sat down"))
```

Output:

```text
down sat cat the
```

The first word pushed is at the bottom and comes out last; the last word pushed is on top and comes out first. Pushing everything and then popping everything always reverses the order — that is what last in, first out means.
:::
:::

::: exercise Infix to postfix {level=2}
Write each infix expression in postfix notation and evaluate it with a stack: (a) $(8 - 2) - 3$ (b) $8 - (2 - 3)$ (c) $4 + 5 \times 2$.
::: solution
(a) `8 2 - 3 -`: push $8$, $2$; `-` gives $6$; push $3$; `-` gives $3$.
(b) `8 2 3 - -`: push $8$, $2$, $3$; `-` gives $2 - 3 = -1$; `-` gives $8 - (-1) = 9$.
(c) `4 5 2 * +`: push $4, 5, 2$; `*` gives $10$; `+` gives $14$.

(a) and (b) contain the same numbers and operators in the same order and differ only in brackets; in postfix they differ in where the operators go, which is how postfix does without brackets. Running the evaluator of [[#ex-postfix]] (without its `print` line) gives $3$, $9$ and $14$.
:::
:::

::: exercise A stack that knows its minimum {level=3}
Design a class `MinStack` with `push`, `pop` and `get_min`, where `get_min` returns the smallest item currently on the stack, and **all three** operations are $O(1)$. Test it by pushing $5, 3, 8, 1, 4$, then calling `get_min`, popping twice, calling `get_min`, popping once more and calling `get_min`.
::: hint
Searching the stack for the minimum is $O(n)$. Instead, keep a second stack alongside the first, recording the minimum *so far* at every height.
:::
::: solution
```python
class MinStack:
    def __init__(self):
        self.items = []
        self.mins = []                 # mins[i] = smallest of items[0..i]

    def push(self, x):
        self.items.append(x)
        if self.mins:
            self.mins.append(min(x, self.mins[-1]))
        else:
            self.mins.append(x)

    def pop(self):
        self.mins.pop()
        return self.items.pop()

    def get_min(self):
        return self.mins[-1]

s = MinStack()
for x in [5, 3, 8, 1, 4]:
    s.push(x)
print(s.get_min())
s.pop(); s.pop()
print(s.get_min())
s.pop()
print(s.get_min())
```

Output:

```text
1
3
3
```

After the five pushes, `mins` is `[5, 3, 3, 1, 1]`. Popping $4$ and $1$ leaves `[5, 3, 3]`, so the minimum is $3$; popping $8$ leaves `[5, 3]`, still $3$. The invariant "`mins[i]` is the smallest of `items[0]` to `items[i]`" holds after every push (the new minimum is the smaller of the new item and the old minimum) and after every pop (the lower entries are unchanged). Each operation does a fixed amount of work: $O(1)$. The price is twice the memory.
:::
:::

::: exercise The next greater value {level=3}
For each item in a list, find the first item to its **right** that is greater than it, or $-1$ if there is none. For `[4, 2, 7, 3, 1, 5, 8, 6]` the answer is `[7, 7, 8, 5, 5, 8, -1, -1]`. The obvious method, scanning rightwards from each item, is $O(n^2)$ in the worst case. Write an $O(n)$ method using a stack of the indices that are still waiting for their answer, and explain why it is $O(n)$.
::: hint
When a new value arrives, it is the answer for every waiting item that is smaller than it — and those are all on the top of the stack.
:::
::: solution
```python
def next_greater(values):
    result = [-1] * len(values)
    stack = []                         # indices still waiting for an answer
    for i in range(len(values)):
        while stack and values[stack[-1]] < values[i]:
            result[stack.pop()] = values[i]
        stack.append(i)
    return result

print(next_greater([4, 2, 7, 3, 1, 5, 8, 6]))
```

Output:

```text
[7, 7, 8, 5, 5, 8, -1, -1]
```

The values of the waiting indices on the stack are always in **decreasing** order from bottom to top: an item only stays waiting if nothing larger has arrived since, and anything smaller that arrived later sits above it. So when a new value arrives, the waiting items smaller than it are exactly the ones at the top, and the `while` loop pops them and records their answer. For example, when $7$ arrives the stack holds the indices of $4$ and $2$; both are popped with answer $7$.

Each index is pushed once and popped at most once, so over the whole run the body of the `while` loop executes at most $n$ times in total, even though it is inside a `for` loop. The total work is $O(n)$. This counting argument — charge each operation to the item it pushes or pops — is a simple example of amortised analysis ([[data-structures/arrays-and-lists#thm-amortised]]). Indices still on the stack at the end have no greater value to their right and keep $-1$.
:::
:::
