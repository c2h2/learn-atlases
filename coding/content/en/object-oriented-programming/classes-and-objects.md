You are writing a quiz game for two or more players. Each player has a name, a score and a number of lives, and the program must add points, take lives away and decide when someone is out. With what you know already, the natural design is a dictionary for each player and a function for each thing that can happen to one:

```python
players = [
    {"name": "Asha", "score": 0, "lives": 3},
    {"name": "Ben", "score": 0, "lives": 3},
]

def add_points(player, points):
    player["score"] = player["score"] + points

def lose_life(player):
    player["lives"] = player["lives"] - 1

add_points(players[0], 10)
lose_life(players[1])
players[1]["scroe"] = 50          # a typing mistake: no error!
for p in players:
    print(p)
```

Output:

```text
{'name': 'Asha', 'score': 10, 'lives': 3}
{'name': 'Ben', 'score': 0, 'lives': 2, 'scroe': 50}
```

This works, but look at what holds it together. The data (the dictionaries) and the operations on it (the functions) are separate things that only agree by habit. Nothing says which keys a player must have; a misspelt key quietly makes a new one; and in a program of a few thousand lines, the code that changes a player's score could be anywhere. As the game grows — power-ups, teams, a high-score table — these loose agreements become the main source of bugs.

**Object-oriented programming** (OOP) fixes this by bundling the data and the operations into one thing, an **object**, and by describing every object of one kind in a single place, its **class**. This chapter shows how to define a class in Python, how to make objects from it, and what really happens when you do. By the end you will be able to rewrite the game above so that a player is a `Player` object that knows its own score and how to change it.

## Objects: data and behaviour together

::: definition Object {#def-object}
An **object** is a value in a running program that has

- **state**: the data it holds, stored in named **attributes** (a player's `name`, `score` and `lives`);
- **behaviour**: the operations it can carry out, called **methods** (`add_points`, `lose_life`);
- **identity**: it is one particular thing, distinct from every other object, even another object holding exactly the same data.
:::

You have been using objects since your first Python program, because in Python *every* value is an object. A string has methods such as `upper` and `count`; a list has `append` and `sort`. The dot in `numbers.append(4)` means "ask the object `numbers` to carry out its `append` method". Each object also belongs to a **type**, which decides which methods it has:

```python
word = "hello"
numbers = [3, 1, 2]
print(type(word), type(numbers), type(42))
print(word.upper(), word.count("l"))
numbers.sort()
numbers.append(4)
print(numbers)
print(isinstance(42, int), isinstance(word, list))
```

Output:

```text
<class 'str'> <class 'list'> <class 'int'>
HELLO 2
[1, 2, 3, 4]
True False
```

Python prints the type of each value as a **class**: `str`, `list` and `int` are classes built into the language. The string `"hello"` is an object of class `str`; the list `[3, 1, 2]` is an object of class `list`. Notice the two kinds of method. `word.upper()` gives back a new value and leaves `word` unchanged, while `numbers.sort()` changes the list object itself and gives back nothing. We will meet the same two kinds in our own classes.

Thinking in objects is natural because the world is full of things that have both properties and abilities. A bank account has a balance and can accept a deposit. A sprite in a game has a position and can move. A library book has a title and a due date and can be lent and returned. What object-oriented programming adds is a way to describe such things to the computer *as wholes*, rather than as scattered variables and functions.

## Defining a class

::: definition Class and instance {#def-class}
A **class** is a description of a kind of object: which attributes each object of that kind has, and which methods it can carry out. An object made from a class is called an **instance** of that class, and making one is called **instantiation**. One class can have any number of instances.
:::

The usual comparison is a blueprint and the houses built from it, or a biscuit cutter and the biscuits. The blueprint says that every house has a front door and three bedrooms; each house is a separate building with its own door, which can be painted its own colour. In the same way, the class `Player` will say that every player has a name, a score and lives, and each `Player` object will have its own.

Here is the quiz game's player as a class:

```python
class Player:
    """One player in a quiz game."""

    def __init__(self, name):
        self.name = name
        self.score = 0
        self.lives = 3

    def add_points(self, points):
        self.score = self.score + points

    def lose_life(self):
        self.lives = self.lives - 1

    def is_out(self):
        return self.lives == 0

asha = Player("Asha")
ben = Player("Ben")
asha.add_points(10)
ben.lose_life()
ben.lose_life()
print(asha.name, asha.score, asha.lives)
print(ben.name, ben.score, ben.lives, ben.is_out())
print(type(asha))
```

Output:

```text
Asha 10 3
Ben 0 1 False
<class '__main__.Player'>
```

Let us read it line by line.

- `class Player:` starts the definition. By convention class names use **CapitalisedWords** (`Player`, `BankAccount`), unlike variables and functions, which use `lower_case_with_underscores`. Everything indented below belongs to the class. The string under it is a **docstring** describing the class, just as for a function.
- Each `def` inside the class defines a **method**: a function that belongs to the class. Every method has a first parameter called `self`, which is the object the method is working on.
- `__init__` (two underscores on each side, said "dunder init") is a special method that Python calls automatically whenever a new object is made. Its job is to give the new object its starting attributes. It is often called the **constructor**, although strictly it *initialises* an object that Python has already created.
- `self.name = name` creates an attribute called `name` *on the object* and stores the argument in it. The `name` on the right is just the parameter, a local variable that disappears when `__init__` ends; `self.name` lives as long as the object does.
- `asha = Player("Asha")` **calls the class as if it were a function**. This makes a new `Player` object, runs `__init__` on it with `name` equal to `"Asha"`, and gives back the finished object, which we store in the variable `asha`.
- `asha.add_points(10)` calls the method `add_points` on the object `asha`. Inside the method, `self` *is* `asha`, so `self.score` is Asha's score.
- `print(type(asha))` shows that `asha` is an instance of our class `Player`, defined in the main program (`__main__`), just as `"hello"` is an instance of `str`.

Making an object always follows the same steps, and it is worth knowing them exactly, because many early bugs in object-oriented programs come from a wrong picture of what happens here.

::: algorithm Creating an object {#alg-create}
When Python evaluates `ClassName(arg1, arg2, …)`:
```text
1. Create a new, empty object of class ClassName.
2. Call ClassName.__init__(new_object, arg1, arg2, …),
   so that inside __init__, self is the new object.
3. __init__ creates the attributes: self.attr ← value.
4. When __init__ finishes, the value of the whole expression
   ClassName(arg1, arg2, …) is the new object.
```
:::

Notice that you never pass `self` yourself: Python supplies it in step 2. That is why `Player("Asha")` has one argument although `__init__` has two parameters. Notice also that `__init__` does not `return` anything; the object is the result of step 4, not a return value.

A class does not have to have an `__init__` method, or any methods at all. The smallest possible class is

```python
class Empty:
    pass

e = Empty()
print(e)
```

Output:

```text
<__main__.Empty object at 0x73cdbff1cad0>
```

The hexadecimal number is where the object happens to be stored in memory, so it is different every time you run the program. This unhelpful printout is what you get from any object whose class does not say how to print it; in [[object-oriented-programming/attributes-and-methods]] we will teach our classes to print themselves properly.

::: example A rectangle class {#ex-rectangle}
Write a class `Rectangle` whose objects have a `width` and a `height`, with methods `area`, `perimeter`, `scale(factor)` (which enlarges the rectangle) and `is_square`. Make a $3 \times 4$ rectangle and a $5 \times 5$ one and try every method.
::: solution
```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

    def scale(self, factor):
        self.width = self.width * factor
        self.height = self.height * factor

    def is_square(self):
        return self.width == self.height

r = Rectangle(3, 4)
s = Rectangle(5, 5)
print(r.area(), r.perimeter(), r.is_square())
r.scale(2)
print(r.width, r.height, r.area())
print(s.area(), s.is_square())
print(r.area() + s.area())
```

Output:

```text
12 14 False
6 8 48
25 True
73
```

The methods fall into the two kinds we saw with strings and lists. `area`, `perimeter` and `is_square` are **queries**: they `return` an answer computed from the attributes and change nothing. `scale` is a **command**: it changes the object's attributes and returns nothing. After `r.scale(2)` the rectangle `r` is $6 \times 8$, and its area is now $48$; the square `s` is not affected at all, because `scale` only changed the object it was called on. Keeping each method clearly one kind or the other makes a class much easier to use: you can call a query as often as you like without worrying that it changes something.
:::
:::

## Each object keeps its own data

The most important fact about objects is that attributes belong to *the object*, not to the class. `asha.score` and `ben.score` are two separate variables that happen to have the same name, just as two houses built from one blueprint each have their own front door. When a method runs, `self` tells it *which* object's attributes to use.

::: theorem A method call passes the object as self {#thm-self}
For an object `obj` of class `C`, the call `obj.method(a, b)` does exactly the same as `C.method(obj, a, b)`: the object before the dot becomes the first argument, `self`. Every `self.attr` inside the method therefore reads or changes the attribute of `obj`, and of no other object.
:::

::: proof
When Python evaluates `obj.method`, it finds that `method` is not an attribute stored on the object itself, so it looks in the object's class `C`, finds the function `method` there, and produces a **bound method**: the function with `obj` attached as its first argument. Calling the bound method with `(a, b)` calls the function with `(obj, a, b)`. Inside the function the parameter `self` is a name for `obj`, so `self.attr` means `obj.attr`. The other objects of the class are never mentioned, so they cannot be affected (unless `obj` itself holds a reference to one of them).
:::

You can check the rule directly: `Player.add_points(asha, 5)` adds $5$ to Asha's score, exactly like `asha.add_points(5)`. Nobody writes it that way in practice, but seeing it once explains why every method needs the parameter `self` and why you never pass it yourself.

::: example Two objects in a trace table {#ex-trace}
Predict the output of this program, using a trace table with one column for each object's attributes.

```python
class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0

    def add_points(self, points):
        self.score = self.score + points

p = Player("Asha")
q = Player("Ben")
p.add_points(4)
q.add_points(7)
p.add_points(q.score)
q = p
q.add_points(2)
print(p.score, q.score)
```
::: solution
There are two `Player` objects; call them the Asha object and the Ben object. We trace their scores, and which object each *variable* refers to.

| line | `p` refers to | `q` refers to | Asha's `score` | Ben's `score` |
|---|---|---|---|---|
| `p = Player("Asha")` | Asha | | 0 | |
| `q = Player("Ben")` | Asha | Ben | 0 | 0 |
| `p.add_points(4)` | Asha | Ben | 4 | 0 |
| `q.add_points(7)` | Asha | Ben | 4 | 7 |
| `p.add_points(q.score)` | Asha | Ben | 11 | 7 |
| `q = p` | Asha | **Asha** | 11 | 7 |
| `q.add_points(2)` | Asha | Asha | 13 | 7 |

Output:

```text
13 13
```

The line `q = p` does **not** copy Asha's score into Ben. It makes the variable `q` refer to the same object as `p`. From then on `p` and `q` are two names for one object, so `q.add_points(2)` changes the score that `p.score` reads too. The Ben object still exists with score $7$, but no variable refers to it any more, so the program can never reach it again; Python will eventually reclaim its memory.
:::
:::

::: warning Forgetting `self`
Two small slips cause most errors in a first class. The first is writing `count = 0` instead of `self.count = 0` in `__init__`:

```python
class Counter:
    def __init__(self):
        count = 0

    def increase(self):
        self.count = self.count + 1

c = Counter()
c.increase()
```

Output:

```text
Traceback (most recent call last):
  ...
AttributeError: 'Counter' object has no attribute 'count'
```

Without `self.`, `count` is an ordinary local variable of `__init__`, which vanishes when `__init__` ends; the object never gets an attribute. The second slip is leaving `self` out of the parameter list, `def increase():`. Then `c.increase()` fails with `TypeError: Counter.increase() takes 0 positional arguments but 1 was given` — the "1 given" is the object that Python passed automatically as `self`. Whenever you see either message, check the `self`s first.
:::

::: quiz
A class `Lamp` has `__init__(self, colour)`. Which line makes a new lamp correctly?
- [ ] `lamp = Lamp(self, "red")`
- [x] `lamp = Lamp("red")`
- [ ] `lamp = Lamp.__init__("red")`
- [ ] `lamp = Lamp`
::: solution
You call the class with the arguments that come *after* `self`; Python creates the object and supplies it as `self` itself ([[#alg-create]]). Passing `self` yourself gives a `TypeError` (and there is no variable `self` outside a method anyway). Calling `__init__` directly does not create an object. `lamp = Lamp` without brackets makes `lamp` another name for the *class* — no object is made at all.
:::
:::

## Names and objects

The trace table above shows something that confuses many programmers when they first meet it: a variable does not *contain* an object, it **refers** to one. An assignment such as `q = p` copies the reference, not the object. The same happens with lists (see [[python-2/lists-in-depth]]), and now it matters even more, because objects of our own classes are usually changed by their methods.

::: definition Reference, alias and identity {#def-reference}
A variable holds a **reference** to an object: a way of reaching it. Two variables that refer to the same object are **aliases**; a change made to the object through one alias is seen through the other. Python's operator `is` tests **identity**: `a is b` is `True` exactly when `a` and `b` refer to the same object.
:::

::: example Aliases, twins and functions {#ex-alias}
Predict what this program prints. Which variables refer to the same object, and which functions change Asha's score?
::: solution
```python
class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0
        self.lives = 3

    def add_points(self, points):
        self.score = self.score + points

asha = Player("Asha")
asha.add_points(10)
Player.add_points(asha, 5)
print(asha.score)
leader = asha
leader.add_points(1)
twin = Player("Asha")
print(asha.score, leader.score, twin.score)
print(asha is leader, asha is twin, asha == twin)

def reward(p):
    p.add_points(100)

def replace(p):
    p = Player("Zed")
    p.add_points(1)

reward(asha)
replace(asha)
print(asha.name, asha.score)
```

Output:

```text
15
16 16 0
True False False
Asha 116
```

Line by line: `Player.add_points(asha, 5)` is the same as `asha.add_points(5)` ([[#thm-self]]), so the score is $15$. `leader = asha` makes an alias, so adding a point through `leader` changes Asha's score to $16$. `twin` is a *different* object that happens to have the same name; it has its own score of $0$. So `asha is leader` is `True`, but `asha is twin` is `False`.

Perhaps surprisingly, `asha == twin` is also `False`, even though both are players called Asha. For a class that does not say otherwise, `==` falls back to identity: two objects are "equal" only if they are the same object. Whether two different players with the same name should count as equal is a design decision, and in [[object-oriented-programming/attributes-and-methods]] you will see how a class makes that decision for itself.

The last two calls show how objects are passed to functions. A parameter is one more alias for the argument's object. `reward(asha)` changes the object through the alias `p`, so Asha gains $100$ points. `replace(asha)` makes `p` refer to a brand-new player called Zed and changes *that* object; Asha's object is untouched, so the result is `Asha 116`. A function can change an object it is given, but rebinding its parameter to another object has no effect outside the function.
:::
:::

The figure below draws variables on the left and objects on the right. Every variable refers to exactly one object, so the arrows form a function from names to objects — and when two arrows meet at one object, those names are aliases.

::: widget mapping
domain: asha; ben; leader; twin
codomain: object 1 (Asha); object 2 (Ben); object 3 (Asha)
map: asha>object 1 (Asha); ben>object 2 (Ben); leader>object 1 (Asha); twin>object 3 (Asha)
caption: Variables (left) referring to Player objects (right), after leader = asha and twin = Player("Asha"). The map is not injective: asha and leader meet at object 1, so they are aliases and a change through one is seen through the other. twin refers to a separate object with the same data. Drag the arrow from leader to see what a fresh object would change; what would make the map injective?
:::

The program tracer cannot run classes, but lists are objects too and behave in exactly the same way. Step through this program and watch which names change together.

::: widget tracer
code: team = ["Asha", "Ben"] | squad = team | backup = list(team) | squad.append("Cai") | print(team) | print(backup) | backup.append("Dev") | print(squad) | print(len(team), len(backup))
vars: team; squad; backup
caption: squad = team makes an alias: one list object with two names, so appending through squad also changes team. list(team) builds a new list object with the same items, so backup goes its own way. Before you step, predict the two numbers on the last line.
:::

Sometimes you really do want an independent copy of an object. The standard module `copy` provides `copy.copy(obj)`, which makes a new object with the same attributes, and `copy.deepcopy(obj)`, which also copies every object the attributes refer to. Most of the time, though, the cleaner answer is to make a fresh object with the class: `Player(asha.name)`.

::: quiz
After `a = Rectangle(2, 3)`, `b = a`, `c = Rectangle(2, 3)` and `b.scale(10)`, what is `c.area()`?
- [x] $6$
- [ ] $600$
- [ ] $60$
- [ ] an error, because `c` and `a` are the same rectangle
::: solution
`b` is an alias of `a`, so scaling through `b` turns that one object into a $20 \times 30$ rectangle; `a.area()` and `b.area()` are both $600$. `c` was made by a separate call of the class, so it is a different object that started with the same numbers, and it is still $2 \times 3$: area $6$.
:::
:::

## Classes on paper

In exams and in design documents, classes are often written in pseudocode or drawn as a diagram rather than in a particular language. The pseudocode in this course follows the style used for other algorithms in the atlas: keywords in capitals, `←` for assignment, and the attributes listed at the top of the class. A constructor is a procedure called `New`.

```text
CLASS Player
    PRIVATE name : String
    PRIVATE score : Integer
    PRIVATE lives : Integer

    PUBLIC PROCEDURE New(givenName)
        name ← givenName
        score ← 0
        lives ← 3
    ENDPROCEDURE

    PUBLIC PROCEDURE AddPoints(points)
        score ← score + points
    ENDPROCEDURE

    PUBLIC FUNCTION IsOut()
        RETURN lives = 0
    ENDFUNCTION
ENDCLASS

asha ← NEW Player("Asha")
asha.AddPoints(10)
```

Inside a pseudocode class the attributes are written without `self.`; `score` in a method means "this object's score", which is what `self.score` says explicitly in Python. The words `PRIVATE` and `PUBLIC` say whether code outside the class may use an attribute or method directly; they are the subject of [[object-oriented-programming/encapsulation]].

The same class can be drawn as a **class diagram**: a box with three compartments for the name, the attributes and the methods. A minus sign marks something private, a plus sign something public.

```text
+----------------------------+
|           Player           |
+----------------------------+
| - name : str               |
| - score : int              |
| - lives : int              |
+----------------------------+
| + __init__(name : str)     |
| + add_points(points : int) |
| + lose_life()              |
| + is_out() : bool          |
+----------------------------+
```

This notation comes from the Unified Modeling Language (UML). A diagram leaves out the code of the methods and shows only what each class *is*: that is exactly the information you need when deciding how the classes of a larger program fit together, as you will do in [[object-oriented-programming/designing-with-classes]].

::: example Bank accounts that transfer money {#ex-accounts}
Write a class `BankAccount` with an owner, a balance (starting at $0$ unless another amount is given) and a history list. Give it methods `deposit`, `withdraw` (which refuses, and returns `False`, if there is not enough money) and `transfer_to(other, amount)`. Ana starts with $50$ and Raj with nothing. Ana transfers $30$ to Raj; Raj tries to transfer $45$ back; Raj deposits $20$; Raj tries the transfer again.
::: solution
```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
        self.history = []

    def deposit(self, amount):
        self.balance = self.balance + amount
        self.history.append(("deposit", amount))

    def withdraw(self, amount):
        if amount > self.balance:
            self.history.append(("refused", amount))
            return False
        self.balance = self.balance - amount
        self.history.append(("withdraw", amount))
        return True

    def transfer_to(self, other, amount):
        if self.withdraw(amount):
            other.deposit(amount)
            return True
        return False

ana = BankAccount("Ana", 50)
raj = BankAccount("Raj")
ana.transfer_to(raj, 30)
raj.transfer_to(ana, 45)
raj.deposit(20)
raj.transfer_to(ana, 45)
print(ana.balance, raj.balance)
print(raj.history)
```

Output:

```text
65 5
[('deposit', 30), ('refused', 45), ('deposit', 20), ('withdraw', 45)]
```

Three new ideas appear here. A parameter of `__init__` can have a default value, so `BankAccount("Raj")` starts at $0$. A method can call another method of the same object, through `self`: `transfer_to` uses `self.withdraw`. And a method can work with **two objects at once**: in `transfer_to`, `self` is the account paying and `other` is the account receiving, and `other.deposit(amount)` asks the other object to update itself rather than reaching in to change its balance directly. Each account keeps its own history, so Raj's list records the refused attempt; Ana's would record only her own withdrawal of $30$ and the deposit of $45$, giving her $50 - 30 + 45 = 65$.
:::
:::

Compare this with the dictionary version at the start of the chapter. Everything about an account — what it stores and every way it can change — is now written in one place, the class. If a bug makes a balance go wrong, there are only three methods that ever change `balance`, and you know where they are. This, more than any piece of syntax, is what classes are for.

There is one honest caveat. Python does not stop code outside the class from writing `raj.balance = 1000000`, or from creating a misspelt attribute such as `raj.balanse`; like a dictionary, an object accepts new attributes. The class gives you a clear place to put the rules, and [[object-oriented-programming/encapsulation]] shows how to make code outside the class respect them.

::: history
Object-oriented programming began with simulation. In the early 1960s Ole-Johan Dahl and Kristen Nygaard at the Norwegian Computing Center in Oslo designed a language called Simula for simulating systems such as queues of customers or traffic in a port, where many similar things each have their own state and behave independently. Their 1967 revision, Simula 67, introduced the words **class** and **object**, objects created from a class with their own copies of its variables, and subclasses. The ideas spread through Smalltalk, C++ and Java into almost every widely used language, including Python, whose classes were part of the language from its first public release in 1991. Dahl and Nygaard received the Turing Award, computing's highest honour, for this work in 2001.
:::

## Where this leads

The next chapter, [[object-oriented-programming/attributes-and-methods]], looks more closely at what can go inside a class: attributes shared by every object of the class, methods that call each other, and the special methods that let your objects be printed with `print`, compared with `==` and even added with `+`. After that, [[object-oriented-programming/encapsulation]] protects an object's data from being changed in ways that break it. Classes are also the natural way to build the data structures of [[data-structures]]: a stack, a queue, a linked-list node and a tree node are each a small class ([[data-structures/stacks]], [[data-structures/linked-lists]]).

::: summary
- An **object** has state (attributes), behaviour (methods) and identity. In Python every value is an object, and its type is its class.
- A **class** describes a kind of object; calling the class, `Player("Asha")`, creates a new **instance**, runs `__init__` on it and gives it back.
- `__init__` creates the object's starting attributes with `self.attr = value`; a plain `attr = value` there makes a local variable that vanishes.
- Every method's first parameter is `self`, the object it is called on: `obj.m(a)` means `C.m(obj, a)`. Each object keeps its own attributes.
- Methods are usually **queries** (return an answer, change nothing) or **commands** (change the object).
- Variables hold **references**: `b = a` makes an alias, not a copy, and `is` tests whether two names refer to the same object. A function can change an object passed to it.
- Classes are written in pseudocode with `CLASS … ENDCLASS` and drawn as three-part boxes in **class diagrams**.
:::

## Exercises

::: exercise Two lamps {level=1}
Predict the output, then check by running it.

```python
class Lamp:
    def __init__(self, colour):
        self.colour = colour
        self.on = False

    def switch(self):
        self.on = not self.on

a = Lamp("red")
b = Lamp("blue")
a.switch()
b.switch()
a.switch()
b.colour = "green"
print(a.colour, a.on)
print(b.colour, b.on)
```
::: solution
Output:

```text
red False
green True
```

Lamp `a` is switched twice, on and then off again, so it ends `False`. Lamp `b` is switched once, so it is on, and its colour attribute was changed directly to `"green"`. The two lamps' attributes are completely separate: nothing done to `b` affects `a`.
:::
:::

::: exercise Vocabulary {level=1}
In the program `rex = Dog("Rex", 4)` followed by `rex.bark()`, where the class `Dog` has `def __init__(self, name, age)` and `def bark(self)`, name: (a) the class; (b) the object, and the variable that refers to it; (c) the attributes the object will have (assuming `__init__` stores both parameters); (d) a method; (e) the value of `self` while `bark` runs; (f) how many arguments `__init__` receives.
::: solution
(a) `Dog`. (b) The object is the new `Dog` instance created by `Dog("Rex", 4)`; the variable `rex` refers to it. (c) `name` and `age`, typically stored as `self.name` and `self.age`. (d) `bark` (and `__init__`, which is a special method). (e) The object `rex` refers to. (f) Three: the new object as `self`, `"Rex"` and `4` — you write two of them, and Python supplies `self`.
:::
:::

::: exercise Find the bug {level=1}
This program stops with `TypeError: Pet() takes no arguments`. Explain why and fix it.

```python
class Pet:
    def _init_(self, name, kind):
        self.name = name
        self.kind = kind

    def describe(self):
        return self.name + " is a " + self.kind

rex = Pet("Rex", "dog")
print(rex.describe())
```
::: solution
The method is spelt `_init_`, with **one** underscore on each side. Python only calls a method automatically when it is called exactly `__init__`, with two underscores on each side; `_init_` is just an ordinary method that nobody calls. So the class has no initialiser of its own, and Python's default one accepts no arguments — hence the message. Rename it `__init__`; the program then prints `Rex is a dog`.
:::
:::

::: exercise A book you are reading {level=2}
Write a class `Book` with attributes `title`, `author`, `pages` and `pages_read` (starting at $0$), and methods `read(n)` (read $n$ more pages, but never more than the book has), `is_finished()` and `progress()` (the percentage read, rounded to a whole number). Test it on a 240-page book: read $100$ pages, print the progress, then read $200$ more.
::: solution
```python
class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages
        self.pages_read = 0

    def read(self, n):
        self.pages_read = min(self.pages, self.pages_read + n)

    def is_finished(self):
        return self.pages_read == self.pages

    def progress(self):
        return round(100 * self.pages_read / self.pages)

b = Book("The Silent Orbit", "J. Okafor", 240)
b.read(100)
print(b.progress(), b.is_finished())
b.read(200)
print(b.pages_read, b.progress(), b.is_finished())
```

Output:

```text
42 False
240 100 True
```

$100/240$ is $41.7\%$, which rounds to $42$. The second `read` would take the count to $300$, but `min` caps it at $240$. `pages_read` is set in `__init__` without being a parameter: an object can have attributes that the caller never supplies.
:::
:::

::: exercise Tally counters {level=2 check="3"}
Predict the three numbers printed. (Enter the value of `x.n`.)

```python
class Tally:
    def __init__(self):
        self.n = 0

    def click(self):
        self.n = self.n + 1

x = Tally()
y = Tally()
z = x
x.click()
y.click()
z.click()
y = z
y.click()
print(x.n, y.n, z.n)
```
::: solution
Output: `3 3 3`. There are two `Tally` objects; `x` and `z` refer to the first one. The first object is clicked through `x` and through `z` (count $2$); the second object is clicked once through `y`. Then `y = z` makes `y` refer to the first object too, and the final click brings it to $3$. All three variables now refer to the first object, so all print $3$. The second object, with count $1$, is no longer reachable.
:::
:::

::: exercise A thermometer log {level=2}
Write a class `Thermometer` that is given a place name and keeps a list of readings, with methods `record(temp)`, `average()` and `highest()`. Make one for the garden with readings $12.5, 15.0, 17.5, 14.0$ and one for the shed with $9.0$ and $11.0$, and print the place, average and highest of the garden, and the place, average and number of readings of the shed.
::: solution
```python
class Thermometer:
    def __init__(self, place):
        self.place = place
        self.readings = []

    def record(self, temp):
        self.readings.append(temp)

    def average(self):
        return sum(self.readings) / len(self.readings)

    def highest(self):
        return max(self.readings)

garden = Thermometer("garden")
shed = Thermometer("shed")
for t in [12.5, 15.0, 17.5, 14.0]:
    garden.record(t)
shed.record(9.0)
shed.record(11.0)
print(garden.place, garden.average(), garden.highest())
print(shed.place, shed.average(), len(shed.readings))
```

Output:

```text
garden 14.75 17.5
shed 10.0 2
```

Each object gets its **own** empty list, because `self.readings = []` runs afresh in `__init__` for every new thermometer. (`average` on a thermometer with no readings would divide by zero; a careful version would check for that, as [[object-oriented-programming/encapsulation]] discusses.)
:::
:::

::: exercise Changing or replacing? {level=2 check="3"}
Predict the output. (Enter the length of the list printed.)

```python
class Box:
    def __init__(self, items):
        self.items = items

def add_one(box):
    box.items.append(1)

def new_box(box):
    box = Box([])
    box.items.append(2)

b = Box([0])
add_one(b)
new_box(b)
add_one(b)
print(b.items, len(b.items))
```
::: solution
Output: `[0, 1, 1] 3`. Each call of `add_one` changes the object that `b` refers to, through the alias `box`. `new_box` rebinds its parameter to a fresh `Box` and puts the $2$ into that new box, which is thrown away when the function ends; `b` is unaffected.
:::
:::

::: exercise Points and midpoints {level=3 check="10"}
Write a class `Point` with attributes `x` and `y` and two methods that take **another point** as their argument: `distance_to(other)`, the straight-line distance, and `midpoint(other)`, which returns a **new** `Point` halfway between the two. Test it with $A(1, 2)$ and $B(7, 10)$, and check that the midpoint is the same distance from both. (Enter the distance $AB$.)
::: hint
The distance is $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$. A method can create and return an object of its own class.
:::
::: solution
```python
import math

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance_to(self, other):
        return math.sqrt((self.x - other.x) ** 2 + (self.y - other.y) ** 2)

    def midpoint(self, other):
        return Point((self.x + other.x) / 2, (self.y + other.y) / 2)

a = Point(1, 2)
b = Point(7, 10)
m = a.midpoint(b)
print(a.distance_to(b))
print(m.x, m.y)
print(m.distance_to(a) == m.distance_to(b))
```

Output:

```text
10.0
4.0 6.0
True
```

$AB = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$. Inside `distance_to`, `self` is $A$ and `other` is $B$; the method reads the attributes of both. `midpoint` is a query that does not change either point: it builds and returns a third `Point`, $(4, 6)$. Returning a new object instead of changing an existing one is common for small "value" classes like points, fractions and dates.
:::
:::

::: exercise Design a class {level=3}
A school sports day records races. Each race has a name (such as "Year 9 100 m"), a list of runners' names and, once it has been run, their finishing times in seconds. Write a class `Race` with methods `add_runner(name)`, `record_time(name, seconds)`, `winner()` (the name with the lowest time) and `results()` (a list of `(name, time)` pairs, fastest first). Explain which attributes you chose and why `winner` must cope with runners who have no time yet. Test it with four runners, one of whom does not finish.
::: solution
One good design stores the runners in a list (to keep the order they entered) and the times in a dictionary from name to seconds, so that a runner with no time simply has no entry.

```python
class Race:
    def __init__(self, name):
        self.name = name
        self.runners = []
        self.times = {}

    def add_runner(self, runner):
        self.runners.append(runner)

    def record_time(self, runner, seconds):
        if runner in self.runners:
            self.times[runner] = seconds

    def results(self):
        return sorted(self.times.items(), key=lambda pair: pair[1])

    def winner(self):
        finished = self.results()
        if not finished:
            return None
        return finished[0][0]

race = Race("Year 9 100 m")
for r in ["Ola", "Priya", "Sam", "Tom"]:
    race.add_runner(r)
race.record_time("Ola", 13.8)
race.record_time("Priya", 13.1)
race.record_time("Tom", 14.2)
print(race.winner())
print(race.results())
print(len(race.runners), len(race.times))
```

Output:

```text
Priya
[('Priya', 13.1), ('Ola', 13.8), ('Tom', 14.2)]
4 3
```

Sam did not finish, so he has no time and does not appear in the results, but he is still one of the four runners. `winner` uses `results` rather than repeating the sorting, and returns `None` if nobody has finished, instead of crashing on an empty list. `record_time` ignores names that were never entered; in [[object-oriented-programming/encapsulation]] you will see how to report such a mistake with an exception instead of ignoring it silently. Other designs are possible — for example a separate `Runner` class with a `time` attribute, which [[object-oriented-programming/composition]] would build on.
:::
:::
