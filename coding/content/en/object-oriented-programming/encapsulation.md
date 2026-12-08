Here is a bank account class with a careful `withdraw` method that refuses to let the balance go below zero:

```python
class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount <= self.balance:
            self.balance = self.balance - amount

acc = Account("Kofi", 100)
acc.withdraw(250)            # refused, as it should be
acc.balance = acc.balance - 250   # ...but nothing stops this
print(acc.balance)
```

Output:

```text
-150
```

The method does its job, but the rule it enforces is only as strong as the weakest line of code anywhere in the program. Any code that holds the object can change `balance` directly, to anything at all. The same happens with a `Time` that someone sets to 25:70, a `Fraction` whose denominator is changed to $0$, or a game character whose health is set to $-12$. Each of these objects is now in a state that none of its methods would ever produce, and the bug will show itself much later, somewhere else, as a wrong answer or a crash that is very hard to trace back.

**Encapsulation** is the answer. The data of an object is kept *inside* it, and code outside can reach it only through the methods the class chooses to offer. Those methods check every change, so the object's data stays valid for its whole life. This chapter shows how Python supports encapsulation — private attributes by convention, methods that raise exceptions on bad input, and properties — and why a well-chosen interface also makes a program much easier to change.

## Invariants and interfaces

Every useful class has rules that its data must always obey. A bank balance is never negative. A time has hours from $0$ to $23$ and minutes from $0$ to $59$. A fraction's denominator is positive and shares no factor with its numerator. These rules have a name.

::: definition Class invariant {#def-invariant}
A **class invariant** is a condition on the attributes of an object that must be true for every object of the class, from the moment it is created and whenever no method of it is part-way through running.
:::

The phrase "whenever no method is part-way through" matters: while `withdraw` is updating several attributes, the invariant may be briefly broken, as long as it is true again when the method finishes. Code outside the class only ever sees the object *between* method calls, so it always sees the invariant holding.

To make that guarantee, the class must control every change. It does so by publishing an interface and hiding everything else.

::: definition Interface, encapsulation and information hiding {#def-encapsulation}
The **interface** (or **public interface**) of a class is the set of methods and attributes that code outside the class is meant to use, together with what each one promises to do. The rest — the attributes that store the data and any helper methods — is the **implementation**. **Encapsulation** means bundling the data with the methods that work on it and allowing access to the data only through the interface. **Information hiding** is the design principle behind it: code outside a class should depend only on its interface, never on how it is implemented.
:::

An everyday comparison is a car. Its interface is the steering wheel, the pedals and the dashboard; its implementation is the engine, gearbox and electronics. A driver who uses only the interface can drive any car, and the manufacturer can switch from a petrol engine to an electric motor without the driver having to learn anything new. A driver who reaches into the engine while driving might go faster, but is very likely to break something.

## Private attributes in Python

Many languages, such as Java and C++, have the keyword `private`: an attribute declared private simply cannot be used outside its class, and the compiler rejects any attempt. Python has no such keyword. Instead it has a convention that every Python programmer follows.

::: definition Private by convention {#def-private}
In Python, an attribute or method whose name begins with **one underscore**, such as `_balance`, is **private by convention**: it is part of the implementation, and code outside the class should not use it. Python does not prevent access; the underscore is a message to other programmers (and to editors and checking tools). A name without a leading underscore is part of the public interface.
:::

This is sometimes summed up as "we are all consenting adults here": Python trusts programmers to respect the underscore, and in return lets them break the rule deliberately when they really must, for example in a test or while debugging. In practice the convention works well, because breaking it is visible: a line such as `acc._balance = 5` in someone else's code is an obvious warning sign in a code review.

::: example A safer bank account {#ex-account}
Rewrite `Account` so that the balance is stored in a private attribute `_balance`, the opening balance is checked, and `deposit` and `withdraw` refuse invalid amounts by raising `ValueError`. Show what happens when a program tries to withdraw $-5$ or more than the balance, or to open an account with $-20$.
::: solution
```python
class Account:
    """A bank account whose balance is never negative."""

    def __init__(self, owner, balance=0):
        if balance < 0:
            raise ValueError("opening balance cannot be negative")
        self.owner = owner
        self._balance = balance

    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self._balance = self._balance + amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("withdrawal must be positive")
        if amount > self._balance:
            raise ValueError(f"insufficient funds: balance is {self._balance}")
        self._balance = self._balance - amount

acc = Account("Kofi", 100)
acc.deposit(40)
acc.withdraw(30)
print(acc.balance())
for bad in [-5, 500]:
    try:
        acc.withdraw(bad)
    except ValueError as e:
        print("Refused:", e)
print(acc.balance())
try:
    Account("Lin", -20)
except ValueError as e:
    print("Refused:", e)
```

Output:

```text
110
Refused: withdrawal must be positive
Refused: insufficient funds: balance is 110
110
Refused: opening balance cannot be negative
```

The invariant is "the balance is never negative". The constructor establishes it by refusing a negative opening balance. `deposit` keeps it, because adding a positive amount to a non-negative number gives a non-negative number. `withdraw` keeps it by refusing any amount larger than the balance. The balance can be *read* by calling the method `balance()`, but there is no public method that sets it to an arbitrary value.

Notice the choice of **raising an exception** rather than quietly ignoring a bad request, as the first version did. A silent refusal leaves the caller believing the withdrawal happened. An exception stops the program at the exact point of the mistake, with a message that explains it, unless the caller deliberately catches it with `try` and `except` ([[programming-techniques/error-handling]]). Notice also that the withdrawal of $-5$ is refused: without that check, withdrawing a negative amount would *add* money, a classic loophole.
:::
:::

Python does have one extra mechanism. A name with **two** leading underscores (and at most one trailing), such as `__code`, is automatically renamed inside the class to `_ClassName__code`. This is called **name mangling**:

```python
class Safe:
    def __init__(self, code):
        self.__code = code

    def open(self, guess):
        return guess == self.__code

s = Safe("4821")
print(s.open("1234"), s.open("4821"))
print(vars(s))
print(s._Safe__code)
print(s.__code)
```

Output:

```text
False True
{'_Safe__code': '4821'}
4821
Traceback (most recent call last):
  ...
AttributeError: 'Safe' object has no attribute '__code'
```

Inside the class, `self.__code` works normally. Outside, `s.__code` fails, but `vars(s)` shows the real name and `s._Safe__code` reaches it at once.

::: warning Private does not mean secret
Neither one underscore nor two make data secure. Name mangling exists to stop *accidental* clashes between attribute names in a class and its subclasses ([[object-oriented-programming/inheritance]]), not to hide anything: as the example shows, anyone can read `_Safe__code`. Even in languages with a real `private` keyword, any code running in the same program can usually get at private data by other means. Encapsulation protects a program from **mistakes**, not from attackers. Secrets such as passwords are protected in other ways: by never storing them in plain text, and by keeping them on systems that the untrusted code cannot reach ([[networks-and-security]]).
:::

## Why invariants are guaranteed

The reason encapsulation is worth the effort is that it turns a rule about the *whole program* ("no code anywhere ever makes a balance negative") into a rule about *one class*, which you can check by reading a few short methods.

::: theorem Methods that keep the invariant guarantee it {#thm-invariant}
Suppose that a class's data is changed only by its own methods, that the constructor makes the invariant true, and that every method, started on an object for which the invariant is true, leaves it true when it finishes (whether it returns or raises an exception). Then the invariant is true for every object of the class at every moment between method calls, however the methods are used.
:::

::: proof
We use induction on the number of method calls that have been made on a particular object. **Base case:** after $0$ calls, the object has just been created, and the constructor made the invariant true. **Inductive step:** suppose the invariant is true after $k$ calls. The $(k+1)$-th call starts on an object for which the invariant is true, so by assumption it leaves the invariant true. Because only the class's methods change the data, nothing else can have changed the object in between. So the invariant is true after $k + 1$ calls. By induction, it is true after any number of calls.
:::

The proof shows exactly where the guarantee comes from, and so also how it fails. If any code outside the class writes to `_balance`, the assumption "changed only by its own methods" is false and the theorem says nothing. If any single method can break the invariant — including by raising an exception *after* changing some attributes but not others — the inductive step fails. That is why each method in [[#ex-account]] checks everything *before* changing anything: an exception then leaves the object exactly as it was.

::: quiz
A class `Counter` has the invariant $0 \le$ `value` $\le$ `limit`. Its methods are `up` (adds $1$ if `value < limit`), `down` (subtracts $1$ if `value > 0`) and `set_to(n)` (sets `value` to `n`). Which part of the class can break the invariant?
- [ ] `up`
- [ ] `down`
- [x] `set_to`
- [ ] none of them
::: solution
`up` only increases `value` when it is below `limit`, so afterwards it is at most `limit`; `down` only decreases it when it is above $0$. Both preserve the invariant. `set_to(10)` on a counter with limit $3$ sets `value` to $10$ — the invariant is broken, and by the proof of [[#thm-invariant]], one bad method is enough to lose the guarantee for the whole class. `set_to` must check that $0 \le n \le$ `limit` and raise `ValueError` otherwise.
:::
:::

## Getters, setters and properties

Often code outside a class legitimately needs to read an attribute, or to change it to a new value that the class can check. The traditional solution, used in Java and in many exam questions, is a pair of methods for each attribute: a **getter** (also called an *accessor*) such as `get_balance()`, and a **setter** (a *mutator*) such as `set_celsius(value)`, which checks the value before storing it.

Python offers something neater. A **property** looks like an attribute to the code that uses it, but reading or assigning it actually calls a method.

::: definition Property {#def-property}
A **property** is an attribute whose value is computed by a method. In Python, a method decorated with `@property` runs whenever the attribute is read; a second method with the same name, decorated with `@name.setter`, runs whenever it is assigned. A property without a setter is **read-only**: assigning to it raises `AttributeError`.
:::

::: example A temperature that cannot go below absolute zero {#ex-temperature}
Write a class `Temperature` that stores a temperature in degrees Celsius and refuses any value below absolute zero ($-273.15\,°\text{C}$). It should also allow the temperature to be read and set in degrees Fahrenheit, using $F = \frac{9}{5}C + 32$.
::: solution
```python
class Temperature:
    ABSOLUTE_ZERO = -273.15

    def __init__(self, celsius):
        self.celsius = celsius          # goes through the setter below

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < Temperature.ABSOLUTE_ZERO:
            raise ValueError(f"{value} °C is below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        self.celsius = (value - 32) * 5 / 9

t = Temperature(20)
print(t.celsius, t.fahrenheit)
t.fahrenheit = 212
print(t.celsius, t.fahrenheit)
t.celsius = -40
print(t.celsius, t.fahrenheit)
try:
    t.celsius = -300
except ValueError as e:
    print("Refused:", e)
try:
    Temperature(-500)
except ValueError as e:
    print("Refused:", e)
print(t.celsius)
```

Output:

```text
20 68.0
100.0 212.0
-40 -40.0
Refused: -300 °C is below absolute zero
Refused: -500 °C is below absolute zero
-40
```

Code using the class writes `t.celsius = -40` exactly as if `celsius` were an ordinary attribute, but every assignment goes through the setter, which checks it. The value itself is stored in the private attribute `_celsius`. Even `__init__` assigns through the property, so the check is written once and the constructor cannot bypass it: `Temperature(-500)` is refused.

`fahrenheit` is not stored at all. It is **computed** from `_celsius` whenever it is read, and its setter converts and passes the value on to the `celsius` setter, which does the checking. So there is only one stored value and only one rule, and the two scales can never disagree. ($-40$ is the temperature at which the two scales meet.)
:::
:::

A property without a setter makes an attribute read-only. With

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

acc = Account("Kofi", 100)
print(acc.balance)
acc.balance = 1000000
```

Output:

```text
100
Traceback (most recent call last):
  ...
AttributeError: property 'balance' of 'Account' object has no setter
```

code outside can write `acc.balance` to read the balance, but the only way to change it is through `deposit` and `withdraw`. (Older versions of Python word the message as `can't set attribute`.)

Properties have a quieter advantage too. A class can start with a plain public attribute, `self.celsius = celsius`, and later, when a check becomes necessary, turn it into a property — without changing a single line of the code that uses the class, because `t.celsius` is written the same way in both cases. This is why Python programmers do not write getters and setters "just in case", as is common in Java: a plain attribute can always become a property later.

::: warning A setter that calls itself
Inside a property's getter and setter, the stored value must have a **different** name from the property, conventionally with an underscore:

```python
    @property
    def kmh(self):
        return self.kmh          # should be self._kmh

    @kmh.setter
    def kmh(self, value):
        ...
        self.kmh = value         # should be self._kmh
```

`self.kmh = value` inside the setter calls the setter again, which calls it again, and so on until Python gives up with `RecursionError: maximum recursion depth exceeded`. The getter has the same problem. The property is the public name; the underscore attribute is where the data really lives.
:::

## Hiding the representation

Information hiding pays off most when the inside of a class has to change. In [[object-oriented-programming/attributes-and-methods#ex-time]] the class `Time` stored `hours` and `minutes`, and nearly every method began by converting them into minutes after midnight. Suppose we decide to store just that single number instead. If other code reads `t.hours` and `t.minutes` directly, it will all break. If it uses only the interface, nothing breaks — and properties let us keep even `hours` and `minutes` in the interface, computed instead of stored.

::: example Changing how `Time` stores its data {#ex-time-mins}
Rewrite `Time` to store a single private attribute `_mins`, the number of minutes after midnight, while keeping `hours` and `minutes` readable, and add a check that refuses impossible times. Run the same test as before.
::: solution
```python
class Time:
    """A time of day, stored as minutes after midnight (0 to 1439)."""

    def __init__(self, hours, minutes):
        if not (0 <= hours < 24 and 0 <= minutes < 60):
            raise ValueError(f"no such time: {hours}:{minutes}")
        self._mins = hours * 60 + minutes

    @property
    def hours(self):
        return self._mins // 60

    @property
    def minutes(self):
        return self._mins % 60

    def add_minutes(self, extra):
        self._mins = (self._mins + extra) % (24 * 60)

    def is_before(self, other):
        return self._mins < other._mins

    def __str__(self):
        return f"{self.hours:02d}:{self.minutes:02d}"

start = Time(23, 50)
end = Time(23, 50)
end.add_minutes(25)
print(start, "+ 25 min =", end)
print(end.is_before(start), end.hours, end.minutes)
try:
    Time(25, 70)
except ValueError as e:
    print("Refused:", e)
```

Output:

```text
23:50 + 25 min = 00:15
True 0 15
Refused: no such time: 25:70
```

The invariant is now $0 \le$ `_mins` $\le 1439$. The constructor establishes it by checking its arguments, and `add_minutes` keeps it because `% (24 * 60)` always gives a result in that range ([[#thm-invariant]]). Because `hours` and `minutes` are read-only properties, no outside code can set them to $25$ and $70$ any more. Several methods became one line each. And the representation could change again — to seconds, say — with no effect on the code that uses `Time`.

One detail: `is_before` reads `other._mins`, the private attribute of *another* object. That is fine, because `other` is also a `Time` and the code is inside the `Time` class. "Private" means private to the class, not to one object.
:::
:::

The same principle explains why the data structures in [[data-structures]] are presented as **abstract data types**: a stack is defined by `push`, `pop` and `peek`, and the program using it should not care whether there is a Python list, a fixed-size array or a chain of linked nodes inside ([[data-structures/stacks]]). A bounded stack, which holds at most a fixed number of items, shows encapsulation protecting an invariant.

::: example A bounded stack {#ex-bounded}
Write a stack class that never holds more than a fixed number of items, so that its invariant is $0 \le$ size $\le$ capacity. Push four items onto a stack of capacity $3$, pop one, and then see what happens when code reaches past the interface.
::: solution
```python
class BoundedStack:
    """A stack that never holds more than `capacity` items."""

    def __init__(self, capacity):
        if capacity < 1:
            raise ValueError("capacity must be at least 1")
        self._items = []
        self._capacity = capacity

    def push(self, item):
        if len(self._items) == self._capacity:
            raise OverflowError("stack is full")
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("pop from an empty stack")
        return self._items.pop()

    def __len__(self):
        return len(self._items)

s = BoundedStack(3)
for x in ["A", "B", "C", "D"]:
    try:
        s.push(x)
    except OverflowError as e:
        print("Refused", x + ":", e)
print(s.pop(), len(s))
s._items.extend(["X", "Y", "Z"])      # reaching inside breaks the rule
print(len(s))
```

Output:

```text
Refused D: stack is full
C 2
5
```

Through its interface the stack refuses a fourth item. The last two lines show what the underscore warns against: code that reaches past the interface into `_items` can push five items onto a stack of capacity three, and the class's guarantee is gone: the theorem's assumption that only the class's own methods change the data was broken.
:::
:::

Try the interface yourself in the figure.

::: widget stackqueue
kind: stack
capacity: 3
values: A; B; C; D; E
caption: A bounded stack seen only through its interface: push, pop and peek. However you press the buttons, the stack never holds more than 3 items or fewer than 0 — pushing onto a full stack and popping an empty one are refused. That guarantee holds because there is no button that reaches inside.
:::

Objects with several states can be protected in the same way. A door can be open, closed or locked, and only some changes make sense: you cannot open a locked door without unlocking it first, or lock a door that is standing open. A `Door` class whose methods `open`, `close`, `lock` and `unlock` check the current state, and raise an exception for any change not on the diagram, can never end up in a nonsense situation.

::: widget fsm
states: Open; Closed; Locked
start: Closed
transitions: Closed,open,Open; Open,close,Closed; Closed,lock,Locked; Locked,unlock,Closed
caption: The states of a Door object and the method calls allowed in each. Press lock, then open: there is no arrow, so the machine is stuck — in the class, that method call would raise an exception and leave the door locked. Which state can be reached in a single method call from both of the others?
:::

::: quiz
Which of these changes to a class can be made **without** changing any code that uses it, provided that code uses only the public interface?
- [x] Renaming a private attribute from `_items` to `_data`
- [x] Replacing a stored attribute with a property that computes the same value
- [ ] Renaming the public method `withdraw` to `take_out`
- [ ] Making `deposit` raise an exception for amounts it used to accept
::: solution
The first two change only the implementation: outside code never mentions `_items`, and it reads a property exactly as it read the attribute. The last two change the **interface** — a method's name, or what it promises to accept — so code that uses it must change too. That is why a class's interface should be chosen carefully and changed rarely, while its implementation can change freely.
:::
:::

::: history
The idea of information hiding was set out by David Parnas in a 1972 paper in the *Communications of the ACM*, "On the criteria to be used in decomposing systems into modules". Parnas compared two ways of splitting the same program into parts. The usual way made one part for each step of the processing; his way made one part for each **design decision likely to change**, such as how the data was stored, and hid that decision behind a small set of operations. When the program had to be changed, the first design needed changes in almost every part; the second needed a change in only one. Classes with private data and a public interface, as in this chapter, are the most widely used way of putting Parnas's principle into practice.
:::

## Where this leads

Encapsulation is one of the ideas you will lean on in every later chapter. When a class **extends** another in [[object-oriented-programming/inheritance]], the subclass must keep the base class's invariants. In [[object-oriented-programming/polymorphism]], code is written against an interface alone, so that any object providing that interface can be used. And in [[object-oriented-programming/designing-with-classes]], choosing what each class keeps private and what it promises in its interface is the main design decision. Testing a class through its public interface is the subject of [[programming-techniques/testing-and-validation]] and of the project in [[object-oriented-programming/an-oop-project]].

::: summary
- A **class invariant** is a rule the data of every object must always satisfy between method calls: a balance $\ge 0$, minutes $< 60$.
- **Encapsulation** keeps the data inside the object and allows changes only through the **public interface**; **information hiding** means outside code depends only on that interface.
- In Python a leading underscore, `_balance`, marks an attribute as **private by convention**; two underscores trigger **name mangling**, which avoids name clashes but is not security.
- If the constructor establishes the invariant and every method preserves it, then by **induction** on the number of calls it always holds. Check everything before changing anything.
- Report invalid requests by **raising exceptions** such as `ValueError`, not by ignoring them.
- A **property** (`@property`, `@x.setter`) looks like an attribute but runs a method; it can check new values, compute values from others, or be read-only.
- Hiding the **representation** lets a class change how it stores its data without breaking the code that uses it.
:::

## Exercises

::: exercise Spot the convention {level=1}
In a class `Player`, the attributes are `name`, `_score`, `__password_hash` and `lives`, and the methods are `add_points`, `_recalculate_rank` and `__str__`. (a) Which are meant to be used by code outside the class? (b) Which name is mangled, and to what? (c) A classmate writes `p._score = 999` in the main program "because it works". What would you say?
::: solution
(a) `name`, `lives`, `add_points` and `__str__` (a special method, which Python calls for you when printing). (b) `__password_hash`, which becomes `_Player__password_hash`; `__str__` is not mangled because it also *ends* with two underscores. (c) It works only because Python trusts programmers; it bypasses whatever checks `add_points` makes, so it may break the class's invariants, and it will stop working if the class ever changes how it stores the score. Use the interface; if the interface lacks something genuinely needed, add a method to the class.
:::
:::

::: exercise Predict the temperatures {level=1 check="95"}
Using a `Temperature` class with a checked `celsius` property and a **read-only** `fahrenheit` property (no setter), predict what this prints, and what happens on the last line. (Enter the first number printed.)

```python
t = Temperature(25)
t.celsius = t.celsius + 10
print(t.fahrenheit)
try:
    t.celsius = -280
except ValueError:
    print("refused")
print(t.celsius)
t.fahrenheit = 50
```
::: solution
Output:

```text
95.0
refused
35
```

and then the program stops with `AttributeError: property 'fahrenheit' of 'Temperature' object has no setter`. $35\,°\text{C}$ is $35 \times \frac95 + 32 = 95\,°\text{F}$. The attempt to set $-280$ is refused by the setter and leaves the temperature at $35$, because the check happens before anything is stored.
:::
:::

::: exercise Which methods keep the invariant? {level=1}
A class `Queue` of fixed capacity has the invariant $0 \le$ `len(self._items)` $\le$ `self._capacity`. For each method say whether it preserves the invariant and why: (a) `enqueue(x)`, which appends `x` only if the queue is not full and raises `OverflowError` otherwise; (b) `dequeue()`, which removes and returns the first item, or raises `IndexError` if the queue is empty; (c) `extend(items)`, which appends every item of a list; (d) `clear()`, which empties the list.
::: solution
(a) Preserves it: it adds one item only when the length is less than the capacity, so afterwards the length is at most the capacity; when it raises, nothing has changed. (b) Preserves it: it removes an item only when there is one, so the length stays $\ge 0$. (c) Breaks it: a long enough list takes the length past the capacity. It must check `len(self._items) + len(items) <= self._capacity` *before* appending anything — otherwise it might add some items and then fail, leaving a half-finished change. (d) Preserves it: length $0$ satisfies both inequalities (the capacity is at least $0$).
:::
:::

::: exercise A test score {level=2}
Write a class `Score` for a test marked out of a fixed maximum. `marks` must be a property whose setter raises `TypeError` unless the value is an `int`, and `ValueError` unless it is between $0$ and the maximum. Add a read-only property `percentage` rounded to one decimal place. Test it with a test out of $40$: set $31$ marks, then try $41$, $-1$ and $30.5$.
::: solution
```python
class Score:
    """A test score out of a fixed maximum."""

    def __init__(self, out_of):
        if out_of <= 0:
            raise ValueError("out_of must be positive")
        self._out_of = out_of
        self._marks = 0

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not isinstance(value, int):
            raise TypeError("marks must be a whole number")
        if not 0 <= value <= self._out_of:
            raise ValueError(f"marks must be between 0 and {self._out_of}")
        self._marks = value

    @property
    def percentage(self):
        return round(100 * self._marks / self._out_of, 1)

s = Score(40)
s.marks = 31
print(s.marks, s.percentage)
for bad in [41, -1, 30.5]:
    try:
        s.marks = bad
    except (ValueError, TypeError) as e:
        print(type(e).__name__, e)
print(s.marks)
```

Output:

```text
31 77.5
ValueError marks must be between 0 and 40
ValueError marks must be between 0 and 40
TypeError marks must be a whole number
31
```

Each refused value leaves the score at $31$. The two exception types say *what kind* of mistake was made: the wrong kind of value (`TypeError`) or a value of the right kind outside the allowed range (`ValueError`), following Python's own conventions.
:::
:::

::: exercise Find the bug {level=2}
Creating `Speed(50)` with this class crashes with `RecursionError`. Explain why, and fix it.

```python
class Speed:
    def __init__(self, kmh):
        self.kmh = kmh

    @property
    def kmh(self):
        return self.kmh

    @kmh.setter
    def kmh(self, value):
        if value < 0:
            raise ValueError("speed cannot be negative")
        self.kmh = value
```
::: solution
`self.kmh = kmh` in `__init__` calls the setter. The setter's last line, `self.kmh = value`, is again an assignment to the *property* `kmh`, so it calls the setter again, which calls it again, without end, until Python's recursion limit is reached. The getter has the same fault. The stored value needs a different name: replace `return self.kmh` by `return self._kmh` and `self.kmh = value` by `self._kmh = value`. `__init__` should still assign `self.kmh = kmh`, so that the check runs for the starting value.
:::
:::

::: exercise A rectangle with rules {level=2}
Rewrite the `Rectangle` class of [[object-oriented-programming/classes-and-objects#ex-rectangle]] so that `width` and `height` are properties that refuse values that are not positive, and `area` is a read-only property. Explain why `scale(factor)` must check `factor` as well, and in which order it should do things.
::: solution
```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def width(self):
        return self._width

    @width.setter
    def width(self, value):
        if value <= 0:
            raise ValueError("width must be positive")
        self._width = value

    @property
    def height(self):
        return self._height

    @height.setter
    def height(self, value):
        if value <= 0:
            raise ValueError("height must be positive")
        self._height = value

    @property
    def area(self):
        return self._width * self._height

    def scale(self, factor):
        if factor <= 0:
            raise ValueError("factor must be positive")
        self._width = self._width * factor
        self._height = self._height * factor

r = Rectangle(3, 4)
r.scale(2)
print(r.width, r.height, r.area)
try:
    r.height = 0
except ValueError as e:
    print("Refused:", e)
try:
    r.scale(-1)
except ValueError as e:
    print("Refused:", e)
print(r.width, r.height, r.area)
```

Output:

```text
6 8 48
Refused: height must be positive
Refused: factor must be positive
6 8 48
```

`scale` changes `_width` and `_height` directly, bypassing the setters, so it must protect the invariant itself: a negative factor would make both sides negative. It checks `factor` **before** changing either side. If it scaled the width first and then discovered a problem, the rectangle would be left half-scaled, with the invariant possibly broken ([[#thm-invariant]]). (Writing `self.width = self.width * factor` would also work, through the setters, but then a failure in the height setter would still leave the width already changed.)
:::
:::

::: exercise Two logs, one interface {level=3}
A weather station records thousands of readings a day but only ever needs their count, average and maximum. Write two classes with the **same interface** — `record(x)`, `count()`, `average()` and `highest()` — where `LogA` keeps every reading in a list and `LogB` keeps only a running count, total and maximum. Show that a program gives the same output with either. What does each design cost, and what can `LogA` do that `LogB` never can?
::: solution
```python
class LogA:
    """Keeps every reading."""
    def __init__(self):
        self._readings = []

    def record(self, x):
        self._readings.append(x)

    def count(self):
        return len(self._readings)

    def average(self):
        return sum(self._readings) / len(self._readings)

    def highest(self):
        return max(self._readings)

class LogB:
    """Keeps only a running summary."""
    def __init__(self):
        self._count = 0
        self._total = 0
        self._highest = None

    def record(self, x):
        self._count += 1
        self._total += x
        if self._highest is None or x > self._highest:
            self._highest = x

    def count(self):
        return self._count

    def average(self):
        return self._total / self._count

    def highest(self):
        return self._highest

for log in [LogA(), LogB()]:
    for x in [12.5, 15.0, 17.5, 14.0]:
        log.record(x)
    print(type(log).__name__, log.count(), log.average(), log.highest())
```

Output:

```text
LogA 4 14.75 17.5
LogB 4 14.75 17.5
```

The loop uses only the interface, so it cannot tell the classes apart. `LogA` uses memory in proportion to the number of readings $n$, and `average` and `highest` take $O(n)$ time each; `LogB` uses a fixed amount of memory and answers in $O(1)$. But `LogA` keeps the information: it could later add a `median()` or "readings in the last hour", which `LogB` can never provide because it has thrown the readings away. Because the representation is hidden, a program can start with one and switch to the other without changing anything else.
:::
:::

::: exercise Prove it {level=3}
A class `Counter` has private attributes `_value` and `_limit` and the invariant $0 \le$ `_value` $\le$ `_limit`. Its constructor refuses a negative limit and sets `_value` to $0$; `up()` adds $1$ only if `_value < _limit`; `down()` subtracts $1$ only if `_value > 0`; and `set_to(n)` sets `_value` to `n` with no check. (a) Use [[#thm-invariant]] to prove that a version **without** `set_to` keeps the invariant. (b) Show that `set_to` breaks the proof, with a counter of limit $3$. (c) Fix `set_to`. (Assume no code outside the class touches the private attributes.)
::: solution
(a) The constructor gives `_value` $= 0$ and `_limit` $\ge 0$, so $0 \le 0 \le$ `_limit`: the invariant holds at the start. Suppose it holds before a call of `up`. If `_value < _limit`, then after adding $1$, `_value` $\le$ `_limit` (whole numbers) and is still $\ge 0$; otherwise nothing changes. Before `down`: if `_value > 0`, then after subtracting $1$ it is $\ge 0$ and still $\le$ `_limit`; otherwise nothing changes. Neither method changes `_limit`. So every method preserves the invariant, and by the theorem (induction on the number of calls) it holds for ever.

(b) Running `c = Counter(3)`, then `up` four times and `down` once, gives `c.value == 2` — the fourth `up` was ignored at the limit. But then `c.set_to(10)` makes `_value` $10 > 3$, and printing `c.value` gives `10`. `set_to` does not preserve the invariant, so the inductive step fails and the guarantee is lost.

(c) Check first, then change:

```python
    def set_to(self, n):
        if not 0 <= n <= self._limit:
            raise ValueError(f"value must be between 0 and {self._limit}")
        self._value = n
```

Now all three methods preserve the invariant and the proof of (a) extends to the whole class.
:::
:::
