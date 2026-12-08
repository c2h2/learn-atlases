A drawing program keeps a list of shapes and needs their total area. Without classes, each shape might be a dictionary with a `"kind"` key, and the area function has to ask which kind it has been given:

```python
import math

def area(shape):
    kind = shape["kind"]
    if kind == "circle":
        return math.pi * shape["r"] ** 2
    elif kind == "rectangle":
        return shape["w"] * shape["h"]
    elif kind == "triangle":
        return 0.5 * shape["base"] * shape["height"]
    else:
        raise ValueError("unknown shape: " + kind)

shapes = [{"kind": "circle", "r": 1},
          {"kind": "rectangle", "w": 3, "h": 4},
          {"kind": "triangle", "base": 6, "height": 5}]
print(round(sum(area(s) for s in shapes), 2))
```

Output:

```text
30.14
```

It works. But the program does not only need areas. It needs perimeters, drawing, saving to a file, checking whether a point is inside — and every one of those functions contains the same `if … elif … elif` chain. Now add a hexagon. You must find every chain in the program and add a branch to each; miss one, and the program fails, perhaps only in a rarely used menu option, months later.

Objects offer a much better arrangement. Instead of a function asking each shape what kind it is and then deciding what to do, the program simply *asks the shape* for its area, and each kind of shape answers in its own way. One line, `s.area()`, does the right thing for circles, rectangles, triangles and hexagons not yet invented. This is **polymorphism** — from the Greek for "many forms" — and it is the reason the inheritance and overriding of the last chapter are worth having. In this chapter you will see polymorphism with a class hierarchy, Python's more relaxed version called duck typing, abstract base classes that make a hierarchy's promises explicit, and how to turn a chain of conditions into a set of classes.

## One call, many behaviours

::: definition Polymorphism {#def-polymorphism}
**Polymorphism** is the ability of a single piece of code to work with objects of different classes, each responding to the same method call in its own way. The method that runs is chosen **when the program runs**, from the class of the actual object — this is called **dynamic dispatch** (or *late binding*).
:::

::: example Shapes that know their own area {#ex-shapes}
Rewrite the drawing program so that each kind of shape is a subclass of `Shape` with its own `area` method, and `Shape` has a `describe` method that works for all of them. Find the total area and the largest shape.
::: solution
```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

    def describe(self):
        return f"{type(self).__name__} with area {self.area():.2f}"

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

class Triangle(Shape):
    def __init__(self, base, height):
        self.base = base
        self.height = height

    def area(self):
        return 0.5 * self.base * self.height

shapes = [Circle(1), Rectangle(3, 4), Triangle(6, 5)]
for s in shapes:
    print(s.describe())
print(round(sum(s.area() for s in shapes), 2))
biggest = max(shapes, key=lambda s: s.area())
print("Largest:", type(biggest).__name__)
```

Output:

```text
Circle with area 3.14
Rectangle with area 12.00
Triangle with area 15.00
30.14
Largest: Triangle
```

The `if` chain has disappeared. Each class carries its own formula, next to the attributes it uses. The loop, the `sum` and the `max` say `s.area()` and never ask what kind of shape `s` is. When the loop reaches the circle, Python looks up `area` starting at `Circle` and runs the circle formula; for the rectangle it starts at `Rectangle` ([[object-oriented-programming/inheritance#alg-lookup]]). `describe`, written once in `Shape`, calls `self.area()` and so also works for every kind. Adding a hexagon now means writing one new class, `Hexagon(Shape)`, with its own `area`; not one existing line changes.
:::
:::

The figure shows dynamic dispatch as a mapping: for each object in the list, which piece of code runs when the program calls `s.area()`. The same line of the program is sent to three different methods.

::: widget mapping
domain: shapes[0]; shapes[1]; shapes[2]
codomain: Circle.area; Rectangle.area; Triangle.area; Shape.area
map: shapes[0]>Circle.area; shapes[1]>Rectangle.area; shapes[2]>Triangle.area
editable: false
caption: The call s.area() for each object of the list, and the method dynamic dispatch chooses — decided by the class of each object, while the program runs. Shape.area, which only raises NotImplementedError, is never reached, because every subclass overrides it. If a fourth shape, a Hexagon without its own area method, were added, which method would its arrow point to?
:::

Polymorphism is also why the overriding rule of [[object-oriented-programming/inheritance#thm-override]] matters so much. Code written *once*, in a base class or in a function that works with the base class, automatically uses the right behaviour for every subclass — including subclasses written years later by someone else.

::: theorem Code written against an interface is open to extension {#thm-open}
Let `f` be a piece of code that uses objects only through the methods of a base class `B`. If a new subclass `S` of `B` is added, and `S` satisfies the substitution principle ([[object-oriented-programming/inheritance#thm-lsp]]), then `f` works correctly with objects of `S` without being changed.
:::

::: proof
Every operation `f` performs on an object is a call of a method of `B`. For an object of `S`, dynamic dispatch runs `S`'s version of each method (its own or one it inherits). By the substitution principle, each of those versions accepts what `B`'s version accepted and keeps the promises `B`'s version made. `f` relies only on those promises, because it uses nothing else about the object, so every step of `f` behaves as `f` expects, and `f` is correct for `S`. Nothing in this argument needed `f` to be rewritten.
:::

This is often summarised as the **open/closed principle**: a well-designed module is *open* for extension (you can add new kinds of object) but *closed* for modification (you do not need to change the code that already works). The `if` chain at the start of the chapter is the opposite: every new kind forces a change to existing code.

## Duck typing

Python takes polymorphism one step further. It never checks that an object belongs to a particular class before calling a method on it; it only checks, at the moment of the call, that the object *has* the method. So the classes do not even need a common base.

::: definition Duck typing {#def-duck}
**Duck typing** is the style of polymorphism in which code works with any object that provides the methods it uses, whatever the object's class. The name comes from the saying "if it walks like a duck and quacks like a duck, then it is a duck". If an object lacks a method that the code calls, the result is an `AttributeError` (or `TypeError`) when that call is reached.
:::

::: example Three things that can speak {#ex-duck}
Write a function `chorus(things)` that asks each thing to `speak`, and call it with a duck, a robot and a recording, which share no base class (other than `object`). What happens if a string is passed in?
::: solution
```python
class Duck:
    def speak(self):
        return "Quack"

class Robot:
    def __init__(self, model):
        self.model = model

    def speak(self):
        return f"Beep. I am {self.model}"

class Recording:
    def __init__(self, words):
        self.words = words

    def speak(self):
        return " ".join(self.words)

def chorus(things):
    for t in things:
        print("-", t.speak())

chorus([Duck(), Robot("RX-2"), Recording(["hello", "again"])])
chorus(["a string"])
```

Output:

```text
- Quack
- Beep. I am RX-2
- hello again
Traceback (most recent call last):
  ...
AttributeError: 'str' object has no attribute 'speak'
```

`chorus` does not care what the things are, only that each has a `speak` method. The three classes are unrelated, yet the function works with all of them. A string has no `speak`, and the error appears only when the loop reaches it. This is the price of duck typing: a mistake that a stricter language would reject before the program runs is found only when the line is executed — which is why testing ([[programming-techniques/testing-and-validation]]) matters so much in Python.
:::
:::

You have been relying on duck typing since your first Python program. `len` works on strings, lists, dictionaries and the playlists of [[object-oriented-programming/attributes-and-methods]], because it simply calls `__len__` on whatever it is given. `+` adds numbers, joins strings and joins lists, because each class supplies its own `__add__`. Even `print` is duck-typed: its `file` argument can be any object with a `write` method.

```python
class Recorder:
    """Anything with a write method can stand in for a file."""
    def __init__(self):
        self.pieces = []

    def write(self, text):
        self.pieces.append(text)

rec = Recorder()
print("Hello", "world", file=rec)
print(42, file=rec)
print(rec.pieces)
print(len("abc"), len([1, 2]), len({"x": 1}), 2 + 3, "2" + "3", [2] + [3])
```

Output:

```text
['Hello', ' ', 'world', '\n', '42', '\n']
3 2 1 5 23 [2, 3]
```

`print` was written long before our `Recorder` class, yet it works with it, calling `write` for each piece of text, separator and newline. This trick is genuinely useful in testing: to check what a function prints, pass it a recorder instead of the screen.

The same idea makes Python's searching and sorting work on any type whose objects can be compared with `<`. Binary search, for instance, needs nothing from the items except the ability to say which of two comes first; it works identically on numbers, on words and on the `Fraction` objects of [[object-oriented-programming/attributes-and-methods#ex-fraction]]. Try it on words in the figure.

::: widget searcher
list: ant; bee; cat; cow; deer; duck; eel; fox; goat; hare; lynx; mole; newt; owl; pig; rat; seal; yak
target: newt
method: both
caption: Linear and binary search on words in alphabetical order. The algorithms are exactly those used for numbers: binary search only ever asks whether the target comes before or after the middle item, so it works for any kind of item that can be compared. Change the target to a word that is not in the list, such as emu.
:::

::: quiz
A function `total_length(items)` returns `sum(len(x) for x in items)`. For which list does it work?
- [x] `["ab", [1, 2, 3], {"k": 0}]`
- [x] a list of playlist objects whose class defines `__len__`
- [ ] `[12, 345]`
- [ ] `[3.5]`
::: solution
`len` calls `__len__`, so any object with that method works: a string (length $2$), a list ($3$) and a dictionary ($1$) give $6$; objects of our own class work too. Integers and floats have no `__len__`, so `len(12)` raises `TypeError: object of type 'int' has no len()`. Duck typing does not need the items to share a class, only the method.
:::
:::

## Abstract base classes

In [[#ex-shapes]], `Shape.area` raised `NotImplementedError`. That signals the intention — "every subclass must override this" — but only when the method is called. A subclass that forgets is not noticed until, perhaps much later, someone asks for its area. Python's standard module `abc` lets a class state the intention so that it is checked earlier.

::: definition Abstract class and abstract method {#def-abstract}
An **abstract method** is a method declared in a base class without a working implementation, which every concrete subclass must override. An **abstract class** is a class with at least one abstract method; it describes an interface and cannot itself be instantiated. A subclass that overrides all the abstract methods is **concrete**. In Python, an abstract class inherits from `ABC` and marks its abstract methods with the decorator `@abstractmethod`, both from the module `abc`.
:::

::: example An abstract `Shape` {#ex-abstract}
Make `Shape` an abstract class with abstract methods `area` and `perimeter`, and a concrete method `describe`. Write a complete `Circle` and a `Square` that forgets `perimeter`, and try to create a `Shape`, a `Circle` and a `Square`.
::: solution
```python
from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self):
        """Return the area of the shape."""

    @abstractmethod
    def perimeter(self):
        """Return the distance round the shape."""

    def describe(self):
        return f"{type(self).__name__}: area {self.area():.2f}, perimeter {self.perimeter():.2f}"

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

    def perimeter(self):
        return 2 * math.pi * self.r

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2
    # perimeter forgotten!

print(Circle(2).describe())
for make in [lambda: Shape(), lambda: Square(3)]:
    try:
        make()
    except TypeError as e:
        print("TypeError:", e)
```

Output:

```text
Circle: area 12.57, perimeter 12.57
TypeError: Can't instantiate abstract class Shape without an implementation for abstract methods 'area', 'perimeter'
TypeError: Can't instantiate abstract class Square without an implementation for abstract method 'perimeter'
```

(The wording of the messages varies between Python versions.) The abstract methods have a docstring but no code: the docstring is enough to make a valid function body, and it documents what each subclass must provide. `Shape()` is refused — there is no such thing as a shape that is not some particular kind of shape. The incomplete `Square` is refused **when an object is created**, not when the missing method is eventually called, so the mistake shows up at the first test. `describe` is an ordinary method; abstract classes can provide shared behaviour as well as demanding it. (A circle of radius $2$ has area and perimeter both $4\pi$; that is a coincidence of the radius $2$.)
:::
:::

An abstract class is the Python version of what some languages call an **interface**: a named list of methods that a class promises to provide. In a class diagram, abstract classes and methods are written in *italics* or marked `{abstract}`. Python's own standard library defines many abstract base classes in `collections.abc` — `Sequence`, `Mapping`, `Iterable` and others — that describe what it means to behave like a list, a dictionary or something you can loop over.

When should you use an abstract base class rather than plain duck typing? Use one when you design a family of classes that is meant to be extended, by you or by others, and you want missing methods caught early and the interface documented in code: the shapes of a drawing program, the kinds of account in a bank, the players in a game. For a single function that accepts "anything with a `write` method", duck typing is lighter and perfectly adequate.

::: warning An override must keep the same interface
Polymorphism only works if every class answers the call **in the same form**. Here `Rectangle.area` was given an extra parameter:

```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self, units):
        return f"{self.w * self.h} {units}"

for s in [Circle(1), Rectangle(2, 3)]:
    print(s.area())
```

Output:

```text
3.141592653589793
Traceback (most recent call last):
  ...
TypeError: Rectangle.area() missing 1 required positional argument: 'units'
```

The loop calls `s.area()` the same way for every shape, as polymorphic code must. The rectangle's version demands an argument that the base class never mentioned, and it returns a string where the others return a number. Both break the substitution principle. An overriding method should take the same parameters as the method it overrides (it may add *optional* ones) and return the same kind of result.
:::

## Replacing conditionals with polymorphism

Programs that grow without classes often end up with the same `if … elif` chain, testing the same "kind" field, in several places. Each such chain is a sign that a family of classes is waiting to be written.

::: algorithm Replace a conditional with polymorphism {#alg-replace}
```text
1. Find the field whose value the conditions test ("kind", "type", "role").
2. Create a base class (abstract if it has no sensible default), and one
   subclass for each value of that field.
3. For each function containing a chain that tests the field:
       a. add a method with the same purpose to the base class;
       b. move the code of each branch into that method in the matching subclass;
       c. replace the whole chain by one call of the method.
4. Replace the code that creates the data, so that it makes an object of
   the right subclass instead of storing the kind in a field.
5. Run the tests after each step: behaviour must not change.
```
:::

::: example A school's messages {#ex-messages}
A school sends news to parents by email (free), text message (4p, and only the first 16 characters fit in this cheap service) or letter (85p). Here is the conditional version. Rewrite it with polymorphism, and then add app notifications (free) without changing `send_all`.

```python
def send_all(contacts, message):
    total = 0
    for kind, address in contacts:
        if kind == "email":
            print(f"Email to {address}: {message}")
            total += 0
        elif kind == "text":
            print(f"Text to {address}: {message[:16]}")
            total += 4
        elif kind == "letter":
            print(f"Letter to {address}")
            total += 85
    return total

contacts = [("email", "sam@home.example"), ("text", "07700 900123"), ("letter", "4 Mill Lane")]
print("Cost:", send_all(contacts, "Parents' evening is on Thursday at 6 pm"), "p")
```
::: solution
Following [[#alg-replace]]: the field is `kind`; the subclasses are `Email`, `Text` and `Letter`; the chain contains two kinds of behaviour, sending and costing, so the base class gets two methods.

```python
class Contact:
    def __init__(self, address):
        self.address = address

    def send(self, message):
        raise NotImplementedError

    def cost(self):
        return 0

class Email(Contact):
    def send(self, message):
        print(f"Email to {self.address}: {message}")

class Text(Contact):
    def send(self, message):
        print(f"Text to {self.address}: {message[:16]}")

    def cost(self):
        return 4

class Letter(Contact):
    def send(self, message):
        print(f"Letter to {self.address}")

    def cost(self):
        return 85

class AppMessage(Contact):          # added later: nothing else changes
    def send(self, message):
        print(f"App notification for {self.address}: {message}")

def send_all(contacts, message):
    total = 0
    for c in contacts:
        c.send(message)
        total += c.cost()
    return total

contacts = [Email("sam@home.example"), Text("07700 900123"),
            Letter("4 Mill Lane"), AppMessage("user 5521")]
print("Cost:", send_all(contacts, "Parents' evening is on Thursday at 6 pm"), "p")
```

Output:

```text
Email to sam@home.example: Parents' evening is on Thursday at 6 pm
Text to 07700 900123: Parents' evening
Letter to 4 Mill Lane
App notification for user 5521: Parents' evening is on Thursday at 6 pm
Cost: 89 p
```

The first three lines and the total are exactly what the conditional version printed for the first three contacts ($0 + 4 + 85 = 89$p), as step 5 requires. `send_all` no longer mentions any kind of contact. `cost` has a sensible default of $0$ in the base class, so free channels need not override it, while `send` has no sensible default. Adding `AppMessage` meant writing one class: [[#thm-open]] in action. In the conditional version, it would have meant editing `send_all` — and every other function in the program with a chain on `kind`.
:::
:::

Not every `if` should become a class. A condition on a *value* — "if the balance is below zero", "if the score is over 100" — is ordinary logic. The sign to look for is a condition on the *kind* of thing, repeated in several places.

::: quiz
A game has `if enemy.kind == "goblin": … elif enemy.kind == "dragon": …` in its `move`, `attack` and `draw` functions. A new enemy, a troll, is to be added. With the polymorphic design, how many existing functions must be edited?
- [x] none
- [ ] one
- [ ] three
- [ ] one for each kind of enemy
::: solution
With polymorphism, `move`, `attack` and `draw` become methods of an `Enemy` base class with overrides in `Goblin` and `Dragon`, and the game calls `enemy.move()` and so on. Adding a troll means writing a new class `Troll(Enemy)` with its own versions; no existing code changes. With the conditional design, all three functions would need a new branch.
:::
:::

::: history
The word *polymorphism* was brought into programming by Christopher Strachey, who in lecture notes of 1967, "Fundamental Concepts in Programming Languages", distinguished **ad hoc polymorphism**, in which one name such as `+` stands for different operations on different types, from **parametric polymorphism**, in which one piece of code works uniformly on values of many types. In 1985 Luca Cardelli and Peter Wegner's survey "On Understanding Types, Data Abstraction, and Polymorphism" added the kind that object-oriented languages are built on, **subtype polymorphism**: code written for a type works for all its subtypes. Python has all three: operator overloading with special methods (ad hoc), functions such as `len` and `sorted` that work on any suitable value (close to parametric), and overriding in class hierarchies (subtype) — with duck typing loosening the last so that no common base class is needed at all.
:::

## Where this leads

Polymorphism is what makes a program of many classes manageable: each class takes responsibility for its own behaviour, and code that coordinates them talks only to their interfaces. [[object-oriented-programming/composition]] combines it with objects held inside other objects: a game character that *has* a weapon can call `weapon.damage()` without knowing which weapon it holds, and swapping the weapon changes the behaviour. [[object-oriented-programming/designing-with-classes]] uses interfaces to decide how classes should depend on each other. Further on, abstract data types ([[data-structures]]) are interfaces in exactly this sense, and the "strategy" and "composite" patterns in the *Design Patterns* book are built from polymorphism.

::: summary
- **Polymorphism** means one call, such as `s.area()`, working on objects of different classes, each responding in its own way; **dynamic dispatch** chooses the method from the object's class while the program runs.
- Code written against a base class's interface works unchanged for new subclasses that keep the substitution principle: **open for extension, closed for modification**.
- **Duck typing**: Python only needs an object to have the methods that are called, not to belong to any particular class. `len`, `+`, `print(file=…)`, `sorted` and searching all work this way. Missing methods are found only when called.
- An **abstract base class** (`ABC`, `@abstractmethod`) cannot be instantiated, and a subclass that does not override every abstract method is refused when an object is created.
- An overriding method must accept the same arguments and return the same kind of result, or polymorphic code breaks.
- A repeated `if kind == …` chain is a sign to **replace the conditional with polymorphism**: one subclass per kind, one method per chain.
:::

## Exercises

::: exercise The band {level=1}
Predict the output.

```python
class Instrument:
    def play(self):
        return "..."

    def perform(self, times):
        return " ".join([self.play()] * times)

class Drum(Instrument):
    def play(self):
        return "boom"

class Bell(Instrument):
    def play(self):
        return "ding"

    def perform(self, times):
        return super().perform(times).upper()

band = [Drum(), Bell(), Instrument()]
for b in band:
    print(b.perform(2))
```
::: solution
Output:

```text
boom boom
DING DING
... ...
```

The drum inherits `perform`, which calls `self.play()`, which dispatches to `Drum.play`. The bell overrides `perform`, calls the base version (which calls `Bell.play`) and capitalises the result. The plain instrument uses both base methods.
:::
:::

::: exercise Will it quack? {level=1}
A function is `def show_all(items): for x in items: print(x.describe())`. Which of these lists can it print completely, and for the others, where does it stop? (a) a list of three objects of different classes, each with a `describe` method; (b) `[Circle(1), "circle"]`, where `Circle` has `describe`; (c) an empty list; (d) a list of objects whose class has a method `Describe` (capital D).
::: solution
(a) All of it: duck typing needs only the method. (b) It prints the circle's description, then stops with `AttributeError: 'str' object has no attribute 'describe'` at the second item. (c) It prints nothing and finishes normally — the method is never called, so there is nothing to fail. (d) It stops at the first item with `AttributeError`, because Python names are case-sensitive: `Describe` is a different method. Cases (b) and (d) are bugs found only when that line runs.
:::
:::

::: exercise Which can be created? {level=1 check="2"}
`Animal` is an abstract base class with abstract methods `sound` and `move`. `Bird(Animal)` defines `sound` and `move`; `Fish(Animal)` defines only `move`; `Penguin(Bird)` defines only `move`; `Shark(Fish)` defines `sound`. Which of `Animal()`, `Bird()`, `Fish()`, `Penguin()`, `Shark()` succeed? (Enter how many **fail**.)
::: solution
`Animal()` fails: it is abstract. `Bird()` succeeds: both methods are defined. `Fish()` fails: `sound` is still abstract. `Penguin()` succeeds: it overrides `move` and inherits `Bird`'s `sound`. `Shark()` succeeds: it gets `move` from `Fish` and defines `sound` itself. So **2** fail. A class is concrete once every abstract method has been overridden somewhere in its chain of classes.
:::
:::

::: exercise Payroll {level=2 check="8300"}
Write an abstract class `Employee` with a name, an abstract method `monthly_pay()` and a concrete method `payslip()`. Write subclasses `Salaried` (annual salary divided by $12$), `Hourly` (rate × hours, but hours beyond $160$ in the month are paid at $1.5$ times the rate) and `Commission` (a subclass of `Salaried` that adds $5\%$ of the month's sales). Find the total monthly pay for: Ada, salaried at £30,000; Bo, hourly at £12 for 170 hours; Cy, commission with salary £18,000 and sales of £20,000; Di, hourly at £15 for 80 hours. (Enter the total in pounds.)
::: solution
```python
from abc import ABC, abstractmethod

class Employee(ABC):
    def __init__(self, name):
        self.name = name

    @abstractmethod
    def monthly_pay(self):
        """Pay for one month, in pounds."""

    def payslip(self):
        return f"{self.name}: £{self.monthly_pay():.2f}"

class Salaried(Employee):
    def __init__(self, name, salary):
        super().__init__(name)
        self.salary = salary

    def monthly_pay(self):
        return self.salary / 12

class Hourly(Employee):
    def __init__(self, name, rate, hours):
        super().__init__(name)
        self.rate = rate
        self.hours = hours

    def monthly_pay(self):
        normal = min(self.hours, 160)
        extra = max(0, self.hours - 160)
        return normal * self.rate + extra * self.rate * 1.5

class Commission(Salaried):
    def __init__(self, name, salary, sales):
        super().__init__(name, salary)
        self.sales = sales

    def monthly_pay(self):
        return super().monthly_pay() + 0.05 * self.sales

staff = [Salaried("Ada", 30000), Hourly("Bo", 12.0, 170),
         Commission("Cy", 18000, 20000), Hourly("Di", 15.0, 80)]
for e in staff:
    print(e.payslip())
print(f"Total: £{sum(e.monthly_pay() for e in staff):.2f}")
```

Output:

```text
Ada: £2500.00
Bo: £2100.00
Cy: £2500.00
Di: £1200.00
Total: £8300.00
```

Bo: $160 \times 12 + 10 \times 18 = 1920 + 180 = 2100$. Cy: $18000 / 12 + 0.05 \times 20000 = 1500 + 1000 = 2500$. `Commission.monthly_pay` reuses the salaried calculation through `super()`. The loop and the total never ask what kind of employee they have.
:::
:::

::: exercise Refactor the discounts {level=2}
A shop's checkout contains this function. Rewrite it using polymorphism, so that a new kind of customer can be added without changing `price_for`, and check that your version gives the same prices for a basket of £40 for each kind of customer.

```python
def price_for(customer_kind, basket_total):
    if customer_kind == "standard":
        return basket_total
    elif customer_kind == "student":
        return basket_total * 0.9
    elif customer_kind == "member":
        return max(0, basket_total - 5)
```
::: solution
```python
class Customer:
    def price(self, total):
        return total

class Student(Customer):
    def price(self, total):
        return total * 0.9

class Member(Customer):
    def price(self, total):
        return max(0, total - 5)

def price_for(customer, basket_total):
    return customer.price(basket_total)

for c in [Customer(), Student(), Member()]:
    print(type(c).__name__, price_for(c, 40))
```

Output:

```text
Customer 40
Student 36.0
Member 35
```

The original gives $40$, $36.0$ and $35$ for the three kinds, the same values. `price_for` is now a single call and could even be removed. A `Staff` customer with $20\%$ off is one new class with a `price` method returning `total * 0.8`. The base class `Customer` is not abstract here, because "standard" is a real kind of customer with a sensible default.
:::
:::

::: exercise A sequence without a list {level=2}
Write a class `Squares` whose objects stand for the squares $0, 1, 4, \ldots, (n-1)^2$ without storing them: give it `__len__` and `__getitem__(i)`, which returns $i^2$ and raises `IndexError` for an index outside $0$ to $n - 1$. Show that `len`, indexing, a `for` loop, `list`, `in`, `sum` and `max` all work on it. Why do they, when you have written none of them?
::: solution
```python
class Squares:
    """The squares 0, 1, 4, 9, ... up to (n-1) squared, without storing them."""
    def __init__(self, n):
        self.n = n

    def __len__(self):
        return self.n

    def __getitem__(self, i):
        if not 0 <= i < self.n:
            raise IndexError("index out of range")
        return i * i

sq = Squares(6)
print(len(sq), sq[4])
print(" ".join(str(x) for x in sq))
print(list(sq), 16 in sq, 17 in sq, sum(sq), max(sq))
```

Output:

```text
6 16
0 1 4 9 16 25
[0, 1, 4, 9, 16, 25] True False 55 25
```

This is duck typing in Python's own machinery. When an object has no special method for looping, `for` falls back on calling `__getitem__` with $0, 1, 2, \ldots$ until it raises `IndexError` — so the check in `__getitem__` is what ends the loop. `list`, `in`, `sum` and `max` all loop over their argument in the same way, so they work too. The object behaves like a list of six numbers while storing only the number $6$. (Modern code more often provides `__iter__`, but the idea is the same.)
:::
:::

::: exercise Find the bug {level=3}
In a drawing program, all shapes override `area()`, but the loop `for s in shapes: print(s.area())` crashes on rectangles with `TypeError: Rectangle.area() missing 1 required positional argument: 'units'`. The author of `Rectangle` explains that they wanted the area printed with units such as `"cm²"`. Explain which principle the class breaks, and give two ways to give the author what they want without breaking polymorphism.
::: solution
`Rectangle.area(self, units)` requires an argument that `Shape.area(self)` does not, and returns a string where the others return a number. Code written for `Shape` — the loop — cannot call it correctly, so `Rectangle` breaks the **Liskov substitution principle** ([[object-oriented-programming/inheritance#thm-lsp]]) and with it polymorphism.

Fix 1: keep `area()` with no parameters returning a number, and put formatting in a separate method in the base class, available to all shapes: `def area_text(self, units): return f"{self.area()} {units}"`. Fix 2: if a parameter is really needed, make it **optional** in every class, with the same default, e.g. `def area(self, scale=1)`, so that the old call `s.area()` still works everywhere. Fix 1 is cleaner: a method should do one job, and calculating an area and formatting it for display are two.
:::
:::

::: exercise Expression trees {level=3 check="39"}
An arithmetic expression such as $7 \times (2 + 3) + 4$ can be stored as a tree of objects: `Num(7)` for a number, `Add(left, right)` and `Mul(left, right)` for operations whose operands are themselves expressions. Give each class two methods, `evaluate()` and `show()` (which returns the expression with full brackets). Build the expression above, print it and its value, and then evaluate `Mul(e, e)`. Explain how polymorphism and recursion work together. (Enter the value of $7 \times (2 + 3) + 4$.)
::: solution
```python
class Num:
    def __init__(self, value):
        self.value = value

    def evaluate(self):
        return self.value

    def show(self):
        return str(self.value)

class Add:
    def __init__(self, left, right):
        self.left = left
        self.right = right

    def evaluate(self):
        return self.left.evaluate() + self.right.evaluate()

    def show(self):
        return f"({self.left.show()} + {self.right.show()})"

class Mul:
    def __init__(self, left, right):
        self.left = left
        self.right = right

    def evaluate(self):
        return self.left.evaluate() * self.right.evaluate()

    def show(self):
        return f"({self.left.show()} * {self.right.show()})"

e = Add(Mul(Num(7), Add(Num(2), Num(3))), Num(4))
print(e.show(), "=", e.evaluate())
f = Mul(e, e)
print(f.evaluate())
```

Output:

```text
((7 * (2 + 3)) + 4) = 39
1521
```

`Add.evaluate` calls `evaluate` on its two operands without knowing whether each is a number, a sum or a product: dynamic dispatch chooses the right method for each. The calls go down the tree recursively until they reach `Num` objects, which are the **base case** — they answer directly. The correctness argument is induction on the height of the tree ([[programming-techniques/recursion]]): a `Num` evaluates correctly, and if both operands of an `Add` or `Mul` evaluate correctly, so does the operation. $e = 7 \times 5 + 4 = 39$ and $f = 39^2 = 1521$. Adding subtraction means one new class `Sub`; neither `Add`, `Mul` nor `Num` changes. Compilers and calculators represent expressions in exactly this way.
:::
:::
