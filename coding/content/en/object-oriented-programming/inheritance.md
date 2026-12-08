A school's software keeps records of students and teachers. Write a class for each and you soon notice that they have a lot in common. Both have a name and an email address; both need a method that describes the person and one that works out their initials. Students also have a form and a list of marks; teachers have a subject. Writing `name`, `email`, `describe` and `initials` twice is tedious, but the real problem comes later: when the school decides that every person also needs a phone number, or that initials should be printed with full stops, the change must be made in both classes — and in the class for support staff, and the one for visitors, and so on. Sooner or later someone forgets one.

What we want is to write the shared part **once** and then say "a student is a person, with these extra things". That is exactly what **inheritance** provides. In this chapter you will define subclasses that inherit attributes and methods from a base class, extend them with new ones, override methods to change their behaviour while still reusing the original with `super()`, and build hierarchies of classes. Just as important, you will learn the test that tells you when inheritance is the right tool — because it is also the most overused feature of object-oriented programming.

## Subclasses

::: definition Base class and subclass {#def-subclass}
A class `S` that **inherits** from a class `B` is called a **subclass** (also *derived class* or *child class*) of `B`, and `B` is its **base class** (also *superclass* or *parent class*). In Python this is written `class S(B):`. Every object of `S` has all the methods of `B` without their being written again, and the subclass can **extend** `B` by adding attributes and methods, and **override** methods of `B` by defining its own versions with the same name.
:::

::: example People in a school {#ex-school}
Write a base class `Person` with a name, an email address and methods `describe` and `initials`, and subclasses `Student` (with a form and a list of marks) and `Teacher` (with a subject), each describing itself in its own way. Which methods can each kind of object use?
::: solution
```python
class Person:
    def __init__(self, name, email):
        self.name = name
        self.email = email

    def describe(self):
        return f"{self.name} <{self.email}>"

    def initials(self):
        return "".join(part[0] for part in self.name.split())

class Student(Person):
    def __init__(self, name, email, form):
        super().__init__(name, email)     # let Person set up name and email
        self.form = form
        self.marks = []

    def add_mark(self, mark):
        self.marks.append(mark)

    def describe(self):                   # override, reusing the base version
        return super().describe() + f", form {self.form}"

class Teacher(Person):
    def __init__(self, name, email, subject):
        super().__init__(name, email)
        self.subject = subject

    def describe(self):
        return super().describe() + f", teaches {self.subject}"

people = [Student("Mia Lopez", "mia@school.example", "10B"),
          Teacher("Omar Haddad", "oh@school.example", "physics"),
          Person("Ines Kim", "ines@school.example")]
for p in people:
    print(p.initials(), "|", p.describe())
mia = people[0]
mia.add_mark(72)
print(mia.marks, mia.name)
print(isinstance(mia, Student), isinstance(mia, Person), isinstance(mia, Teacher))
print(issubclass(Student, Person), issubclass(Person, Student))
print(Student.__mro__)
```

Output:

```text
ML | Mia Lopez <mia@school.example>, form 10B
OH | Omar Haddad <oh@school.example>, teaches physics
IK | Ines Kim <ines@school.example>
[72] Mia Lopez
True True False
True False
(<class '__main__.Student'>, <class '__main__.Person'>, <class 'object'>)
```

There is a lot to notice.

- **Inherited methods.** `initials` is written only in `Person`, yet `Mia` and `Omar` can both call it. Change it once, and every kind of person changes with it.
- **Extending.** `Student` adds an attribute `marks` and a method `add_mark` that `Person` does not have. A plain `Person` has no `add_mark`; inheritance works downwards only.
- **Constructors and `super()`.** `Student.__init__` must set up the student's own attributes, but it should not repeat the work of `Person.__init__`. `super().__init__(name, email)` calls the base class's `__init__` on the same object, which sets `self.name` and `self.email`; then the subclass adds `self.form` and `self.marks`.
- **Overriding.** `Student` and `Teacher` each define their own `describe`, which replaces `Person`'s for their objects. Each starts with `super().describe()`, the base version, and adds a little more, so the shared part of the description is still written only once.
- **"Is a" checks.** `isinstance(mia, Person)` is `True`: a student *is a* person, and can be used anywhere a person is expected. `issubclass` asks the same question of two classes.
- **The method resolution order.** `Student.__mro__` lists the classes Python searches when it looks up a method on a student, in order: first `Student`, then `Person`, then `object`. Every Python class ultimately inherits from the built-in class `object`, which supplies the defaults such as `__str__`, `__repr__` and `__eq__` that we met in [[object-oriented-programming/attributes-and-methods]].
:::
:::

In a class diagram, inheritance is drawn as an arrow with a hollow triangle pointing from the subclass to the base class, which you can read as "is a":

```text
              +--------------------+
              |       Person       |
              +--------------------+
              | name, email        |
              | describe()         |
              | initials()         |
              +--------------------+
                 ^              ^
                / \            / \
                 |              |
     +-----------+------+  +----+---------------+
     |     Student      |  |      Teacher       |
     +------------------+  +--------------------+
     | form, marks      |  | subject            |
     | add_mark()       |  | describe()         |
     | describe()       |  +--------------------+
     +------------------+
```

A subclass box lists only what is **new or overridden**; everything else comes from the base class.

## How Python finds a method

When a method is called on an object, Python has to decide *which* version to run: the subclass's own, or one inherited from further up. The rule is short, and once you know it you can predict the behaviour of any hierarchy.

::: algorithm Method lookup with single inheritance {#alg-lookup}
To find `obj.name`, where `obj` is an instance of class `C`:
```text
1. If name is an attribute stored on obj itself, use it.
2. Otherwise, let K ← C.
3. REPEAT
       IF name is defined in the body of class K THEN
           use that definition and STOP
       ENDIF
       K ← the base class of K
   UNTIL K is beyond object (the top of the hierarchy)
4. Raise AttributeError.
```
:::

The list of classes visited in step 3 is the method resolution order, `C.__mro__`. Two consequences are worth stating carefully.

::: theorem Overriding and `self` {#thm-override}
(a) If a subclass defines a method with the same name as one in a base class, then calling that method on an object of the subclass runs the subclass's version, **even when the call is made from code written in the base class**, such as `self.method()` inside an inherited method. (b) `super().method()` inside a class `K` skips `K` and starts the search at the class after `K` in the method resolution order.
:::

::: proof
(a) In a call `self.method()`, `self` is the actual object — an instance of the subclass — whatever class the calling code was written in. [[#alg-lookup]] starts the search at the object's own class, the subclass, and finds the overriding definition there before it reaches the base class. (b) `super()` produces an object that performs the same search on `self`, but beginning after `K`; so it finds the nearest definition *above* `K`, which is the base version that `K` overrode (or one inherited by the base).
:::

Part (a) is what makes inheritance powerful, and also what most often surprises people. A base class can call a method that a subclass will fill in later.

::: example A game with three levels of classes {#ex-game}
In a game, every `Character` has a name, health, an `attack_power` of $5$, a `take_damage` method and a `report`. An `Enemy` is a character that can also `growl`. A `Goblin` is an enemy with attack power $8$. A `Dragon` is an enemy with four times the normal attack power whose scales halve all damage it takes. A `Hero` is a plain character. Predict the output, and say which class's method runs for each call.

```python
class Character:
    def __init__(self, name, health):
        self.name = name
        self.health = health

    def attack_power(self):
        return 5

    def take_damage(self, amount):
        self.health = max(0, self.health - amount)

    def report(self):
        return f"{self.name}: health {self.health}, attack {self.attack_power()}"

class Enemy(Character):
    def growl(self):
        return f"{self.name} growls"

class Goblin(Enemy):
    def attack_power(self):
        return 8

class Dragon(Enemy):
    def attack_power(self):
        return super().attack_power() * 4

    def take_damage(self, amount):
        super().take_damage(amount // 2)      # thick scales halve all damage

class Hero(Character):
    pass

hero = Hero("Ash", 50)
gob = Goblin("Grik", 20)
drag = Dragon("Vex", 100)
drag.take_damage(hero.attack_power() * 3)
hero.take_damage(gob.attack_power() + drag.attack_power())
gob.take_damage(25)
for c in [hero, gob, drag]:
    print(c.report())
print(drag.growl())
print([cls.__name__ for cls in Dragon.__mro__])
```
::: solution
Output:

```text
Ash: health 22, attack 5
Grik: health 0, attack 8
Vex: health 93, attack 20
Vex growls
['Dragon', 'Enemy', 'Character', 'object']
```

Follow the lookups.

| call | search order | method that runs | result |
|---|---|---|---|
| `hero.attack_power()` | Hero, Character | `Character.attack_power` | $5$ |
| `drag.take_damage(15)` | Dragon | `Dragon.take_damage`, which calls `Character.take_damage(7)` | Vex: $100 - 7 = 93$ |
| `gob.attack_power()` | Goblin | `Goblin.attack_power` | $8$ |
| `drag.attack_power()` | Dragon | `Dragon.attack_power`; `super()` finds `Character.attack_power` (Enemy has none) | $5 \times 4 = 20$ |
| `hero.take_damage(28)` | Hero, Character | `Character.take_damage` | Ash: $50 - 28 = 22$ |
| `gob.take_damage(25)` | Goblin, Enemy, Character | `Character.take_damage` | Grik: $\max(0, -5) = 0$ |
| `c.report()` | …, Character | `Character.report` | as printed |
| `drag.growl()` | Dragon, Enemy | `Enemy.growl` | `Vex growls` |

The key line is inside `report`, which is written only once, in `Character`. It calls `self.attack_power()`. For the goblin, `self` is a `Goblin`, so by [[#thm-override]] (a) the lookup starts at `Goblin` and finds the overriding method: the report says `attack 8`. For the dragon it says `attack 20`. The base class did not need to know that goblins or dragons existed. Notice too that `Dragon.attack_power` calls `super().attack_power()`, and since `Enemy` does not define one, the search continues to `Character` (part (b) of the rule).
:::
:::

The figure draws the hierarchy of [[#ex-game]] with an arrow from each class to its base class. Running a breadth-first search from `Dragon` follows the arrows upwards and visits the classes in exactly the order that Python searches for a method.

::: widget graph
nodes: object@3,4; Character@3,3; Hero@1,2; Enemy@5,2; Goblin@4,1; Dragon@6,1
edges: Character>object; Hero>Character; Enemy>Character; Goblin>Enemy; Dragon>Enemy
algorithm: bfs
start: Dragon
caption: A class hierarchy, with each arrow pointing from a subclass to its base class ("is a"). Step through the search from Dragon: it visits Dragon, Enemy, Character, object — the method resolution order. Change the start to Hero or Goblin. Notice that Hero and Goblin never visit each other: a class inherits only from the classes above it, never from its siblings.
:::

::: warning Forgetting to call the base constructor
If a subclass defines its own `__init__`, Python runs **only** that one; the base class's `__init__` is not called automatically.

```python
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, form):
        self.form = form          # forgot super().__init__(name)

s = Student("Mia", "10B")
print(s.form)
print(s.name)
```

Output:

```text
10B
Traceback (most recent call last):
  ...
AttributeError: 'Student' object has no attribute 'name'
```

The student never got a `name`, because the code that creates it lives in `Person.__init__`, which was never run. Every subclass `__init__` should call `super().__init__(…)` with the arguments the base class needs, usually as its first line. (A subclass that defines no `__init__` at all, like `Hero` above, simply inherits the base one.)
:::

::: quiz
`Goblin` overrides `attack_power`, and `Character.report` calls `self.attack_power()`. What does `Goblin("Grik", 20).report()` show as the attack?
- [ ] $5$, because `report` is written in `Character`, so it calls `Character.attack_power`
- [x] $8$, because `self` is a goblin, so the lookup starts at `Goblin`
- [ ] It raises an error, because `report` is not defined in `Goblin`
- [ ] $40$, because both versions run
::: solution
Where a method is *written* does not decide which version of `self.attack_power()` runs; the class of the actual object does. `self` is a `Goblin`, the search starts at `Goblin`, and the overriding method returns $8$ ([[#thm-override]]). `report` itself is found by searching upwards from `Goblin` until `Character`.
:::
:::

## Class hierarchies

Real programs often have deeper hierarchies. Python's own exceptions form one: `ZeroDivisionError` is a subclass of `ArithmeticError`, which is a subclass of `Exception`, which is a subclass of `BaseException`. That is why `except ArithmeticError:` also catches a division by zero, and why `except Exception:` catches almost everything — an `except` clause catches the named class *and all its subclasses*, because a `ZeroDivisionError` **is an** `ArithmeticError`. You can make your own exceptions the same way.

::: example A family of exceptions {#ex-exceptions}
A library program can go wrong in several ways: a member may already have the maximum of three books, or the book may not be on the shelf. Define an exception class for each, both inheriting from one `LibraryError`, and show a caller that handles one kind specially and every other library problem in a single `except`.

```python
class LibraryError(Exception):
    """Base class for every problem in the library program."""

class LoanLimitError(LibraryError):
    pass

class NotOnShelfError(LibraryError):
    pass

def lend(title, loans, shelf):
    if len(loans) >= 3:
        raise LoanLimitError("already has 3 books")
    if title not in shelf:
        raise NotOnShelfError(f"{title!r} is not on the shelf")
    shelf.remove(title)
    loans.append(title)

shelf = ["Dune", "Emma", "Ivanhoe", "Kim", "Middlemarch"]
loans = []
for title in ["Dune", "Beloved", "Emma", "Kim", "Ivanhoe"]:
    try:
        lend(title, loans, shelf)
        print("lent", title)
    except NotOnShelfError as e:
        print("sorry:", e)
    except LibraryError as e:
        print("refused:", e, "-", type(e).__name__)
print(loans, issubclass(LoanLimitError, Exception))
```
::: solution
Output:

```text
lent Dune
sorry: 'Beloved' is not on the shelf
lent Emma
lent Kim
refused: already has 3 books - LoanLimitError
['Dune', 'Emma', 'Kim'] True
```

The exception classes need no body beyond a docstring or `pass`: everything they need (storing the message, printing it) is inherited from `Exception`. Python tries the `except` clauses in order and uses the first whose class the exception **is an** instance of. `'Beloved'` raises `NotOnShelfError`, caught by the first clause. The fourth request raises `LoanLimitError`; it is not a `NotOnShelfError`, but it is a `LibraryError`, so the second clause catches it. A later version of the program can add `MemberSuspendedError(LibraryError)` and this caller will handle it correctly without any change. The project in [[object-oriented-programming/an-oop-project]] uses exactly this pattern.
:::
:::

The figure below sorts three game objects by class and then by base class. Each object belongs to exactly one class, and each class has exactly one base class, so both steps are functions; following one arrow and then the next shows what each object *is*, at the level of the base class.

::: widget mapping
domain: ash; grik; vex
codomain: Hero; Goblin; Dragon
map: ash>Hero; grik>Goblin; vex>Dragon
then: Hero>Character; Goblin>Enemy; Dragon>Enemy
target: Character; Enemy
caption: Objects (left) are instances of their classes (middle), and each class is a subclass of its base class (right). The composite arrow says that grik and vex are both Enemy objects, so code written for enemies works for both. Drag the arrow of grik to Dragon: what changes on the right, and what does not?
:::

A hierarchy is worth having when the classes really do share behaviour and the subclasses really are special cases. Two habits help keep it healthy.

1. **Put each attribute and method as high as it can go, but no higher.** `name` belongs in `Person`, because every person has one; `marks` belongs in `Student`, because only students have them. A method in a base class that only makes sense for some subclasses is a sign that the hierarchy is wrong.
2. **Keep hierarchies shallow.** Two or three levels are common; five or six are hard to follow, because understanding one class means reading all its ancestors.

Python also allows **multiple inheritance**, `class C(A, B):`, in which a class has more than one base class. The method resolution order then includes both, in an order that Python computes so that every class comes before its bases. Multiple inheritance is used for small "mixin" classes that add one ability each, but it makes programs much harder to reason about, and many languages, including Java, do not allow it for ordinary classes. You will not need it in this course.

## When inheritance fits

Inheritance is a strong relationship. A subclass inherits *everything* — every method, including ones added to the base class in future — and code that uses the base class will be given subclass objects without knowing it. So it is worth having a test for when inheritance is right.

The first test is in the words: inheritance models an **"is a"** relationship. A student *is a* person; a goblin *is an* enemy; a `ZeroDivisionError` *is an* `ArithmeticError`. A car *has an* engine but *is not an* engine, so `class Car(Engine)` would be wrong even though a car might use some of an engine's methods. "Has a" relationships are built by **composition** instead: the car object holds an engine object as an attribute ([[object-oriented-programming/composition]]).

The words alone, though, can mislead. Barbara Liskov gave the precise version.

::: theorem The Liskov substitution principle {#thm-lsp}
A subclass `S` of `B` is a **correct** use of inheritance if every program that works correctly with objects of class `B` still works correctly when it is given objects of class `S` instead. In particular, an overriding method must accept at least everything the base method accepted, and must keep every promise the base method made about its result and about the object's state.
:::

This is a design rule rather than something Python checks: Python will happily run a subclass that breaks it. The classic example shows how "is a" in everyday language can still fail the test.

::: example Is a square a rectangle? {#ex-square}
In mathematics every square is a rectangle, so it seems natural to write `class Square(Rectangle)`. A `Rectangle` has `set_width` and `set_height`; to keep a square square, `Square` overrides both so that each sets both sides. Here is a function written for rectangles. What does it return for each class?

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def set_width(self, w):
        self.width = w

    def set_height(self, h):
        self.height = h

    def area(self):
        return self.width * self.height

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

    def set_width(self, w):       # keep the sides equal
        self.width = w
        self.height = w

    def set_height(self, h):
        self.width = h
        self.height = h

def stretch(rect):
    """Make any rectangle 5 wide and 4 high, and return its area."""
    rect.set_width(5)
    rect.set_height(4)
    return rect.area()

print(stretch(Rectangle(1, 1)))
print(stretch(Square(1)))
```
::: solution
Output:

```text
20
16
```

For a rectangle, setting the width to $5$ and the height to $4$ gives area $20$, as the function's docstring promises. For a square, `set_height(4)` also changes the width back to $4$, so the area is $16$. The function is correct for every `Rectangle` and wrong for a `Square`, so `Square` breaks the substitution principle: `Rectangle.set_width` promised "the width changes and the height does not", and `Square.set_width` does not keep that promise.

The problem is not with squares but with **mutable** rectangles. A square is a rectangle whose sides can never be set independently, and a `Rectangle` class whose interface includes changing one side independently describes something a square cannot do. Two good fixes: make shapes immutable (no setters; "changing" a shape makes a new one), in which case `Square(Rectangle)` is fine; or give both classes a common base class `Shape` with only the methods that both support, such as `area` and `perimeter`, and make `Square` and `Rectangle` siblings rather than parent and child.
:::
:::

A second example of inheritance that fails the test is very common in practice: `class Stack(list)`. It saves writing `push` and `pop`, but it also inherits `insert`, `sort`, indexing and dozens of other list methods, so code given a "stack" can change the middle of it, and the stack can no longer promise last-in-first-out behaviour. A stack *uses* a list; it is not a list. [[object-oriented-programming/composition]] shows the better design.

::: quiz
Which of these is the best candidate for inheritance (subclass, base class)?
- [ ] `Wheel`, `Bicycle`
- [x] `ElectricCar`, `Car`
- [ ] `Car`, `Engine`
- [ ] `Playlist`, `Song`
::: solution
An electric car *is a* car: everything you can do with a car (drive it, park it, find its registration) you can do with an electric car, which adds things such as a battery level. A wheel is *part of* a bicycle, a car *has an* engine, and a playlist *contains* songs: these are "has a" relationships, modelled by composition. A useful check is to say the sentence aloud: "every `ElectricCar` is a `Car`" is true; "every `Car` is an `Engine`" is not.
:::
:::

::: history
Inheritance was one of the ideas of Simula 67, in which one class could be declared as a "prefix" of another, so that the second class started with everything in the first. Smalltalk made class hierarchies central: every class, including numbers and booleans, sat in a single tree rooted at the class `Object`, as every Python class sits below `object`. By the 1980s, inheritance was often used simply to reuse code, which led to fragile programs. In a keynote address at the OOPSLA conference in 1987 titled "Data Abstraction and Hierarchy", Barbara Liskov argued that a subtype must be usable wherever its supertype is expected; with Jeannette Wing she later gave the idea a precise form, and it became known as the Liskov substitution principle. Liskov received the Turing Award in 2008 for her work on data abstraction and programming languages.
:::

## Where this leads

Overriding is half of the story. The other half is the code that *uses* a hierarchy: a loop over a list of characters that calls `report()` on each, without caring which kind each one is. That is **polymorphism**, the subject of [[object-oriented-programming/polymorphism]], where abstract base classes also let a base class insist that every subclass provides certain methods. [[object-oriented-programming/composition]] then gives the alternative to inheritance for "has a" relationships, and the guidance for choosing between them. Python's exception hierarchy appears again in [[programming-techniques/error-handling]].

::: summary
- `class S(B):` makes `S` a **subclass** of the **base class** `B`: `S` inherits every method of `B`, can **extend** it with new attributes and methods, and can **override** methods.
- A subclass `__init__` should call `super().__init__(…)`, or the base class's attributes are never created. `super().method()` calls the base version from an overriding method.
- Python finds a method by searching the object's class, then its base, and so on up to `object` — the **method resolution order** (`C.__mro__`).
- An overriding method runs even when the call `self.method()` is written in the base class, because the search starts at the class of the actual object.
- `isinstance(obj, B)` is true for objects of `B` and of all its subclasses; `except B:` catches all its subclasses too.
- Use inheritance only for **"is a"** relationships, and check the **Liskov substitution principle**: every program that works with `B` must still work with `S`. Square–rectangle and stack–list are classic failures.
- Draw inheritance with a hollow-triangle arrow from subclass to base; keep hierarchies shallow and put each feature as high as it belongs.
:::

## Exercises

::: exercise Animal sounds {level=1}
Predict the output.

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def speak(self):
        return self.name + " says " + self.sound()

class Cow(Animal):
    def sound(self):
        return "moo"

class Fish(Animal):
    pass

for a in [Cow("Daisy"), Fish("Nemo"), Animal("Thing")]:
    print(a.speak())
```
::: solution
Output:

```text
Daisy says moo
Nemo says ...
Thing says ...
```

All three objects use the inherited `speak`. Inside it, `self.sound()` finds `Cow.sound` for the cow, because the search starts at the object's own class; `Fish` does not override `sound`, so the fish uses `Animal.sound`.
:::
:::

::: exercise Is a, or has a? {level=1}
For each pair, say whether the relationship is "is a" (inheritance may fit) or "has a" (use composition): (a) `Manager` and `Employee`; (b) `Library` and `Book`; (c) `Triangle` and `Shape`; (d) `Keyboard` and `Computer`; (e) `PremiumMember` and `Member`; (f) `Classroom` and `Desk`.
::: solution
(a) A manager *is an* employee: `Manager(Employee)`. (b) A library *has* books. (c) A triangle *is a* shape: `Triangle(Shape)`. (d) A computer *has a* keyboard. (e) A premium member *is a* member: `PremiumMember(Member)` — provided premium members can do everything ordinary members can. (f) A classroom *has* desks. For the "is a" cases, the substitution principle is the final check: anything you can do with an employee must work for a manager.
:::
:::

::: exercise Find the bug {level=1}
This program crashes with `AttributeError: 'Student' object has no attribute 'name'` on the last line. Explain why and fix it.

```python
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, form):
        self.form = form

s = Student("Mia", "10B")
print(s.name)
```
::: solution
`Student` defines its own `__init__`, so Python runs only that, and `Person.__init__` — the only code that sets `self.name` — never runs. Add `super().__init__(name)` as the first line of `Student.__init__`. Then the program prints `Mia`.
:::
:::

::: exercise A savings account {level=2}
Using an `Account` class with a read-only `balance` property and checked `deposit` and `withdraw` methods (as in [[object-oriented-programming/encapsulation]]), write a subclass `SavingsAccount` that has an interest `rate` (default $0.03$), a method `add_interest()` that deposits the interest on the current balance, and a `withdraw` that allows at most two withdrawals (per month — you need not handle the months). Open an account with $200$, add interest, withdraw $50$ and $20$, then try to withdraw $10$. What is the balance?
::: solution
```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("withdrawal must be positive")
        if amount > self._balance:
            raise ValueError("insufficient funds")
        self._balance -= amount

class SavingsAccount(Account):
    def __init__(self, owner, balance=0, rate=0.03):
        super().__init__(owner, balance)
        self.rate = rate
        self.withdrawals_this_month = 0

    def add_interest(self):
        self.deposit(round(self._balance * self.rate, 2))

    def withdraw(self, amount):
        if self.withdrawals_this_month >= 2:
            raise ValueError("only 2 withdrawals a month")
        super().withdraw(amount)
        self.withdrawals_this_month += 1

s = SavingsAccount("Zara", 200)
s.add_interest()
s.withdraw(50)
s.withdraw(20)
try:
    s.withdraw(10)
except ValueError as e:
    print("Refused:", e)
print(s.balance, s.withdrawals_this_month)
```

Output:

```text
Refused: only 2 withdrawals a month
136.0 2
```

Interest of $3\%$ on $200$ is $6$, giving $206$; two withdrawals leave $136$. The overriding `withdraw` adds its own check and then calls `super().withdraw(amount)`, so the base class's checks (positive amount, enough money) still apply. It counts the withdrawal only **after** the base method succeeds; if the base raised an exception, the count would be unchanged.

Does `SavingsAccount` pass the substitution test? A program that expects an `Account` and withdraws three times will fail with a savings account. Whether that is acceptable depends on what `Account.withdraw` promised: if its documentation says it may refuse a withdrawal for reasons of the account's rules, the subclass keeps the promise; if it promised to succeed whenever there is enough money, the subclass breaks it.
:::
:::

::: exercise Who calls whom? {level=2}
Predict the four lines of output. For each, list the methods that run.

```python
class A:
    def f(self):
        return "A.f"
    def g(self):
        return "A.g calls " + self.f()

class B(A):
    def f(self):
        return "B.f"

class C(B):
    def g(self):
        return "C.g then " + super().g()

print(A().g())
print(B().g())
print(C().g())
print(C().f())
```
::: solution
Output:

```text
A.g calls A.f
A.g calls B.f
C.g then A.g calls B.f
B.f
```

Line 1: `A.g`, then `self.f()` with `self` an `A`: `A.f`. Line 2: `B` has no `g`, so `A.g` runs, but `self` is a `B`, so `self.f()` finds `B.f`. Line 3: `C.g` runs; `super().g()` searches from the class after `C`, that is `B` and then `A`, and finds `A.g`; inside it `self` is still the `C` object, and `self.f()` searches `C`, then `B`, finding `B.f`. Line 4: `C` has no `f`, so `B.f`.
:::
:::

::: exercise isinstance {level=2 check="4"}
With `class Vehicle`, `class Car(Vehicle)`, `class Van(Vehicle)` and `class ElectricCar(Car)`, and `e = ElectricCar()`, `v = Van()`, how many of these are `True`? (Enter the number.)

`isinstance(e, Car)`, `isinstance(e, Vehicle)`, `isinstance(e, Van)`, `isinstance(v, Car)`, `type(e) == Car`, `issubclass(ElectricCar, Vehicle)`, `issubclass(Vehicle, Car)`, `isinstance(v, object)`
::: solution
$4$ are true: `isinstance(e, Car)`, `isinstance(e, Vehicle)`, `issubclass(ElectricCar, Vehicle)` and `isinstance(v, object)`. False: `e` is not a van; `v` is not a car (siblings are unrelated); `type(e) == Car` is false because `type` gives the **exact** class, `ElectricCar` — which is why `isinstance` is usually the better test; and `Vehicle` is not a subclass of `Car` (it is the other way round). Running `print` on the list of the eight tests gives `[True, True, False, False, False, True, False, True]`.
:::
:::

::: exercise Mending squares and rectangles {level=3}
Redesign the shapes of [[#ex-square]] so that the substitution principle holds. Write a base class `Shape` with methods `area()`, `perimeter()` and `describe()` (which uses the other two and is written only in `Shape`), and subclasses `Rectangle`, `Square` and `Circle`, with **no** setters. Explain why your design passes the test where the original failed.
::: solution
```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

    def perimeter(self):
        raise NotImplementedError

    def describe(self):
        return f"{type(self).__name__}: area {self.area():.2f}, perimeter {self.perimeter():.2f}"

class Rectangle(Shape):
    def __init__(self, width, height):
        self._width = width
        self._height = height

    def area(self):
        return self._width * self._height

    def perimeter(self):
        return 2 * (self._width + self._height)

class Square(Shape):
    def __init__(self, side):
        self._side = side

    def area(self):
        return self._side ** 2

    def perimeter(self):
        return 4 * self._side

class Circle(Shape):
    def __init__(self, radius):
        self._radius = radius

    def area(self):
        return math.pi * self._radius ** 2

    def perimeter(self):
        return 2 * math.pi * self._radius

for s in [Rectangle(5, 4), Square(4), Circle(1)]:
    print(s.describe())
```

Output:

```text
Rectangle: area 20.00, perimeter 18.00
Square: area 16.00, perimeter 16.00
Circle: area 3.14, perimeter 6.28
```

`Shape` promises only what every shape can do: report its area and perimeter. `Square` no longer inherits a promise it cannot keep ("you can change the width without changing the height"), because no class has setters and `Square` is a sibling of `Rectangle` rather than its child. Any program written for `Shape` uses only `area`, `perimeter` and `describe`, which every subclass provides correctly, so every subclass can be substituted. The base methods raise `NotImplementedError` to show they must be overridden; [[object-oriented-programming/polymorphism]] shows a stricter way, with abstract base classes. (An immutable `Square(Rectangle)`, which simply calls `super().__init__(side, side)`, would also pass the test.)
:::
:::

::: exercise Road tolls {level=3}
A toll bridge charges every vehicle a base toll of £2.50, motorbikes half the base toll, and lorries the base toll plus £1.75 for each axle beyond two. Write a class `Vehicle` with a registration, a `toll()` method and a `__str__` such as `Car AB12 CDE: £2.50` (written once, in `Vehicle`), and subclasses `Car`, `Motorbike` and `Lorry` (which also stores its number of axles). Each overriding `toll` must use `super().toll()` rather than repeating £2.50. Find the total for a car, a motorbike, a five-axle lorry, another car and a two-axle lorry.
::: solution
```python
class Vehicle:
    BASE_TOLL = 2.50

    def __init__(self, reg):
        self.reg = reg

    def toll(self):
        return Vehicle.BASE_TOLL

    def __str__(self):
        return f"{type(self).__name__} {self.reg}: £{self.toll():.2f}"

class Motorbike(Vehicle):
    def toll(self):
        return super().toll() / 2

class Car(Vehicle):
    pass

class Lorry(Vehicle):
    def __init__(self, reg, axles):
        super().__init__(reg)
        self.axles = axles

    def toll(self):
        return super().toll() + 1.75 * (self.axles - 2)

traffic = [Car("AB12 CDE"), Motorbike("MC07 BKE"), Lorry("LR19 HGV", 5), Car("XY70 ZZZ"), Lorry("LR21 TRK", 2)]
total = 0
for v in traffic:
    print(v)
    total += v.toll()
print(f"Total: £{total:.2f}")
```

Output:

```text
Car AB12 CDE: £2.50
Motorbike MC07 BKE: £1.25
Lorry LR19 HGV: £7.75
Car XY70 ZZZ: £2.50
Lorry LR21 TRK: £2.50
Total: £16.50
```

The five-axle lorry pays $2.50 + 3 \times 1.75 = 7.75$. Because every subclass builds on `super().toll()`, raising the base toll means changing one number, and every price follows. `__str__` is written once and uses `type(self).__name__` and `self.toll()`, so it shows the right class name and price for every subclass. (For real money, store pence as integers, as in [[object-oriented-programming/attributes-and-methods]]; floats are used here only to keep the example short.)
:::
:::
