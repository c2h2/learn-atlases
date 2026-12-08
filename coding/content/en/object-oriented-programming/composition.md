You are designing the characters of an adventure game. There are warriors, archers and wizards, and inheritance seems the obvious tool: `class Warrior(Character)`, `class Archer(Character)`, `class Wizard(Character)`. Then the designers add a rule: any character can pick up any weapon — a sword, a bow or a wand — and the weapon decides how much damage an attack does. With inheritance alone you would need `SwordWarrior`, `BowWarrior`, `WandWarrior`, `SwordArcher` and so on: nine classes for three kinds of character and three weapons. Add armour of three kinds and there are twenty-seven. Worse, a warrior who drops a sword and picks up a bow would have to *change class* in the middle of the game, which no object can do.

The way out is to notice that a character is not a kind of weapon. A character **has** a weapon — an object of its own, held in an attribute, which can be swapped for another at any moment. Building objects out of other objects like this is called **composition**, and it is at least as important as inheritance. In this chapter you will see how objects are put together from parts, the difference between the two kinds of "has a" relationship called aggregation and composition, why composition is often a better choice than inheritance, how it lets an object change its behaviour while the program runs, and how objects can contain other objects of the same kind to form trees.

## Objects inside objects

Any attribute can refer to an object, including an object of a class you wrote. That is all composition needs.

::: definition Composition and association {#def-composition}
An **association** is a relationship between two classes in which objects of one hold references to (or otherwise use) objects of the other. When the relationship is "**has a**" — one object is built from other objects, its **parts**, held in its attributes — it is called **object composition** in the general sense. The whole provides its own interface and carries out its work partly by calling methods of its parts, which is called **delegation**.
:::

::: example Songs in playlists {#ex-playlist}
Write a class `Song` (title, artist, length in seconds) and a class `Playlist` that holds `Song` objects, with methods to add a song, find the number of songs and the total length, list the songs by one artist and find the longest song. Put three songs in a study playlist and one of them in a gym playlist too, then change that song's length.
::: solution
```python
class Song:
    def __init__(self, title, artist, seconds):
        self.title = title
        self.artist = artist
        self.seconds = seconds

    def __str__(self):
        return f"{self.title} ({self.artist}) {self.seconds // 60}:{self.seconds % 60:02d}"

class Playlist:
    def __init__(self, name):
        self.name = name
        self._songs = []                 # a Playlist HAS Songs

    def add(self, song):
        self._songs.append(song)

    def __len__(self):
        return len(self._songs)          # delegate to the list

    def total_seconds(self):
        return sum(s.seconds for s in self._songs)

    def by_artist(self, artist):
        return [s.title for s in self._songs if s.artist == artist]

    def longest(self):
        return max(self._songs, key=lambda s: s.seconds)

rain = Song("Quiet Rain", "Mira Vale", 214)
orbit = Song("Orbit", "The Lanterns", 187)
road = Song("Long Road", "Mira Vale", 302)
study = Playlist("Study")
gym = Playlist("Gym")
for s in [rain, orbit, road]:
    study.add(s)
gym.add(orbit)
print(len(study), study.total_seconds(), study.by_artist("Mira Vale"))
print("Longest:", study.longest())
orbit.seconds = 190                      # one Song object, in two playlists
print(study.total_seconds(), gym.total_seconds())
```

Output:

```text
3 703 ['Quiet Rain', 'Long Road']
Longest: Long Road (Mira Vale) 5:02
706 190
```

Each class looks after its own data. `Song` knows how to print itself; `Playlist` knows how to manage a collection of songs, and asks each song for its `seconds` and `artist` rather than storing those itself. `Playlist.__len__` **delegates** to the list inside: the playlist answers the question by asking its part.

The last line shows that the playlists hold **references** to songs, not copies ([[object-oriented-programming/classes-and-objects#def-reference]]). There is one `orbit` object, which both playlists refer to; lengthening it by $3$ seconds changes both totals. That is exactly right here — it is the same song — but it is a decision to make consciously, as the next section explains.
:::
:::

Composition also gives a program a shape that matches the problem. A school has classes, a class has students, a student has a timetable, a timetable has lessons. Each of those can be a class, and each object holds references to its parts. In a class diagram, an association is drawn as a line between the two boxes, labelled with a **multiplicity** at each end that says how many objects take part: `1`, `0..1`, `*` (any number, including none) or `1..*` (at least one).

```text
+------------+ 1           * +------------+
|  Playlist  |---------------|    Song    |
+------------+               +------------+
| name       |               | title      |
| add()      |               | artist     |
| longest()  |               | seconds    |
+------------+               +------------+
```

Read the line in both directions: one playlist holds any number of songs. (Strictly, as the example showed, a song can also be in several playlists, so the playlist end should be `*` as well; the diagram should say what the program actually allows.)

## Aggregation and composition

When one object has another as a part, an important question is **who owns the part**. Does it exist independently and might be shared, like a song in several playlists, or does it belong to the whole alone and make no sense without it, like the lines of an order? UML, the diagram language, gives the two cases names.

::: definition Aggregation and composition (strict sense) {#def-aggregation}
**Aggregation** is a "has a" relationship in which the parts exist independently of the whole: they can be created before it, shared with other wholes, and outlive it. A team and its players; a playlist and its songs. **Composition**, in the strict UML sense, is a "has a" relationship in which the whole owns its parts exclusively: each part belongs to exactly one whole, is usually created by it, and has no meaning once the whole is gone. An order and its order lines; a house and its rooms. In a class diagram, aggregation is drawn with a hollow diamond at the whole's end of the line, and composition with a filled diamond.
:::

```text
+--------+ <>----------- +--------+        +--------+ <#>----------- +-----------+
|  Team  | 0..*     0..* | Player |        | Order  | 1          1..* | OrderLine |
+--------+               +--------+        +--------+                 +-----------+
    aggregation (hollow diamond <>)            composition (filled diamond <#>)
```

In Python the difference shows up in **who creates the part** and **whether references to it escape**. An aggregate is usually handed parts made elsewhere (`team.sign(player)`). A composite usually makes its parts itself, inside its own methods, and never hands them out to be changed.

::: example An order and its lines {#ex-order}
A shop's `Order` is made of `OrderLine`s, each with a product, a unit price in pence and a quantity. Lines exist only as parts of an order, so `Order.add` creates them; no code outside `Order` ever makes an `OrderLine`. Write the classes, with methods for the order's total and the product on the most expensive line. Rosa orders $6$ pencils at $45$p, a ruler at $120$p, a calculator at $899$p and $4$ erasers at $30$p.
::: solution
```python
class OrderLine:
    def __init__(self, product, unit_pence, quantity):
        self.product = product
        self.unit_pence = unit_pence
        self.quantity = quantity

    def total(self):
        return self.unit_pence * self.quantity

class Order:
    def __init__(self, customer):
        self.customer = customer
        self._lines = []

    def add(self, product, unit_pence, quantity=1):
        self._lines.append(OrderLine(product, unit_pence, quantity))

    def total(self):
        return sum(line.total() for line in self._lines)

    def biggest_line(self):
        return max(self._lines, key=lambda line: line.total()).product

o = Order("Rosa")
o.add("pencil", 45, 6)
o.add("ruler", 120)
o.add("calculator", 899)
o.add("eraser", 30, 4)
print(o.total(), o.biggest_line())
```

Output:

```text
1409 calculator
```

The lines are worth $270 + 120 + 899 + 120 = 1409$ pence. The whole `Order` delegates: its total is the sum of what each line reports, and each line computes its own. Because the order creates its lines and keeps them in a private list, no line can be shared with another order or changed from outside — the meaning of strict composition. If the order is deleted, its lines go with it, since nothing else refers to them.
:::
:::

In the figure, each player is in one team, and each team has several players: a many-to-one relationship from players to teams. Because the relationship is aggregation, a player can be **moved** to another team — drag an arrow — without being destroyed and remade.

::: widget mapping
domain: Ama; Bea; Cyd; Dev; Eli
codomain: Reds; Blues; Greens
map: Ama>Reds; Bea>Blues; Cyd>Reds; Dev>Greens; Eli>Blues
caption: Players (left) and the team each plays for (right). Every player belongs to one team, but a team has several players, so the map is not injective. Move Dev to the Reds: the Greens are left with no players — the map is no longer surjective — but every player object still exists. In aggregation the parts outlive the whole; with strict composition, disbanding a team would destroy its players too.
:::

::: warning A shared default list
This is one of the most common bugs in Python, and it appears exactly when a class holds a collection of parts:

```python
class Team:
    def __init__(self, name, players=[]):
        self.name = name
        self.players = players

    def sign(self, player):
        self.players.append(player)

reds = Team("Reds")
blues = Team("Blues")
reds.sign("Ama")
blues.sign("Bea")
print(reds.players, blues.players, reds.players is blues.players)
```

Output:

```text
['Ama', 'Bea'] ['Ama', 'Bea'] True
```

A default value is created **once**, when the `def` line runs, not each time the function is called. Every team made without a list of players therefore shares the same single list, and signing a player for one team signs them for all. The standard fix is to use `None` as the default and make a new list inside the method:

```python
    def __init__(self, name, players=None):
        self.name = name
        self.players = [] if players is None else list(players)
```

The `list(players)` also makes a **copy** of a list passed in, so that the team owns its list and later changes to the caller's list do not leak in. It is the same shared-mutable-object problem as the class attribute in [[object-oriented-programming/attributes-and-methods]].
:::

::: quiz
Which of these is best described as **composition** in the strict sense (the part belongs to one whole and is meaningless without it), rather than aggregation?
- [ ] A school and its teachers
- [x] A chess game and the moves recorded in it
- [ ] A library and its members
- [ ] A shopping basket and the products in it
::: solution
A recorded move ("knight from g1 to f3, move 1") is part of one particular game and makes no sense without it: composition. Teachers and members exist independently and could move to another school or library; a product exists in the shop's catalogue whether or not anyone puts it in a basket (the basket would usually hold *lines* that refer to products — composition of lines, aggregation of products). Real designs often mix the two in one class.
:::
:::

## Has a, or is a?

[[object-oriented-programming/inheritance]] gave the test: inheritance is for "is a", composition for "has a". The test matters because the two give very different guarantees. A subclass inherits its base's **whole** interface, whether it wants it or not. A class that holds an object as a private part exposes **only** the methods it chooses to write.

::: example Two ways to make a stack {#ex-stack}
Compare a stack made by inheriting from `list` with one that holds a list. What does each allow?
::: solution
The inherited version:

```python
class Stack(list):
    def push(self, item):
        self.append(item)

s = Stack()
s.push("A")
s.push("B")
s.insert(0, "Z")          # allowed: a Stack is a list...
s.sort(reverse=True)      # ...so this is allowed too
print(s.pop(), s)
```

Output:

```text
A ['Z', 'B']
```

`B` was pushed last, but `pop` returned `A`: the stack's one promise, last in first out, has been broken by methods it inherited from `list`. The composed version:

```python
class Stack:
    def __init__(self):
        self._items = []             # a Stack HAS a list

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("pop from an empty stack")
        return self._items.pop()

    def peek(self):
        return self._items[-1]

    def __len__(self):
        return len(self._items)

s = Stack()
s.push("A")
s.push("B")
print(s.pop(), len(s))
s.insert(0, "Z")
```

Output:

```text
B 1
Traceback (most recent call last):
  ...
AttributeError: 'Stack' object has no attribute 'insert'
```

The composed stack offers exactly four operations, each delegating to the list inside, and nothing else; there is no way to insert in the middle. The list is an implementation detail ([[object-oriented-programming/encapsulation]]) that could be replaced by a linked list without changing any code that uses the stack. The inherited stack fails the substitution test the other way round: a stack cannot do everything a list promises (and should not), so it is not a list.
:::
:::

::: theorem Composition keeps the interface under control {#thm-composition}
If a class `W` holds an object of class `P` in a private attribute and code outside `W` uses only `W`'s public methods, then the only operations ever carried out on that part are those written in `W`'s methods. In particular, changes to `P`'s interface (new methods added to `P`) never change what code outside `W` can do to the part.
:::

::: proof
Code outside `W` cannot reach the part except through `W`'s methods, because the attribute is private (and, by convention, not touched; see [[object-oriented-programming/encapsulation#thm-invariant]] for the same assumption). So every operation on the part is one written inside a method of `W`. A method added to `P` later is not called by any of `W`'s existing methods, so it adds nothing to what outside code can do. With inheritance (`class W(P)`) the opposite holds: every public method of `P`, including ones added later, is automatically a public method of `W`.
:::

This is why the authors of *Design Patterns* advised: **favour object composition over class inheritance**. It is not a ban on inheritance — "is a" relationships that pass the substitution test, such as the shapes of [[object-oriented-programming/polymorphism]], are exactly what inheritance is for. It is a default: when in doubt, compose.

## Changing behaviour by changing parts

Composition has a second great advantage: the part can be **replaced while the program runs**. Combined with polymorphism, this lets an object change its behaviour without changing its class.

::: example Characters and weapons {#ex-weapons}
Write weapon classes `Sword` (damage $12$ at distance at most $1$, otherwise $0$), `Bow` (damage $7$ up to distance $10$, using one arrow per shot, nothing when out of arrows) and `Wand` (damage $9$ at any distance), each with a method `damage(distance)`. A `Character` has a name and a weapon, and its `attack` delegates to the weapon. Let Kai attack with a sword, switch to a bow with one arrow, and then to a wand.
::: solution
```python
class Sword:
    def damage(self, distance):
        return 12 if distance <= 1 else 0

class Bow:
    def __init__(self, arrows):
        self.arrows = arrows

    def damage(self, distance):
        if self.arrows == 0:
            return 0
        self.arrows -= 1
        return 7 if distance <= 10 else 0

class Wand:
    def damage(self, distance):
        return 9

class Character:
    def __init__(self, name, weapon):
        self.name = name
        self.weapon = weapon            # a Character HAS a weapon

    def attack(self, distance):
        dmg = self.weapon.damage(distance)    # delegate to the weapon
        return f"{self.name} ({type(self.weapon).__name__}) at {distance}: {dmg}"

kai = Character("Kai", Sword())
print(kai.attack(1))
print(kai.attack(5))
kai.weapon = Bow(arrows=1)             # change behaviour while running
print(kai.attack(5))
print(kai.attack(5))
kai.weapon = Wand()
print(kai.attack(30))
```

Output:

```text
Kai (Sword) at 1: 12
Kai (Sword) at 5: 0
Kai (Bow) at 5: 7
Kai (Bow) at 5: 0
Kai (Wand) at 30: 9
```

Kai is the same `Character` object throughout; only the part changes. `attack` never asks what kind of weapon it holds: duck typing ([[object-oriented-programming/polymorphism]]) chooses the right `damage` method. The bow keeps its own state, the number of arrows, so the second shot does nothing. A new weapon is one new class with a `damage` method, and no change to `Character`. This arrangement — an object delegating one aspect of its behaviour to a replaceable part — is known as the **strategy pattern**.
:::
:::

Counting classes shows why this matters as a program grows.

::: theorem Combining independent choices {#thm-count}
If an object combines $k$ independent choices, with $n_1, n_2, \ldots, n_k$ options for each, then giving every combination its own subclass needs $n_1 \times n_2 \times \cdots \times n_k$ classes, while composing the object from one part per choice needs only $n_1 + n_2 + \cdots + n_k$ part classes (plus the class of the whole).
:::

::: proof
With inheritance, each combination of options is a different class, and by the multiplication principle there are $n_1 \times n_2 \times \cdots \times n_k$ combinations. With composition, the whole holds one part for each choice; for choice $i$ we need one class per option, $n_i$ classes, and any combination is made by putting the chosen parts together when an object is created. The total is $n_1 + \cdots + n_k$.
:::

For three kinds of character and three weapons that is $9$ classes against $6$; add three kinds of armour and it is $27$ against $9$; add four kinds of mount (none, horse, dragon, boat) and it is $108$ against $13$. The product grows much faster than the sum.

::: quiz
In [[#ex-weapons]], Kai fires the bow (with one arrow) twice, then the program runs `kai.weapon = Bow(arrows=1)` again and attacks at distance $5$. What damage is done?
- [ ] $0$, because Kai has already used his arrow
- [x] $7$, because the new bow is a separate object with its own arrow
- [ ] $12$, because Kai is still the same character who began with a sword
- [ ] an error, because a character's weapon cannot be changed twice
::: solution
`Bow(arrows=1)` creates a **new** bow object with one arrow; the empty bow is simply no longer referred to. Kai's attack delegates to whatever object `kai.weapon` refers to now, so the damage is $7$. Kai's own class and attributes other than `weapon` are unchanged — which is the point: behaviour changes by replacing a part.
:::
:::

## Parts made of parts

A part can itself have parts, and so on. Sometimes a part can even be the **same kind** of thing as the whole: a folder contains files *and other folders*; a menu contains dishes *and sub-menus*; an organisation contains people *and departments*. Giving the "leaf" class and the "container" class the same methods lets code treat them alike — polymorphism and composition together, known as the **composite pattern**.

::: example Folder sizes {#ex-folders}
A `File` has a name and a size in KB. A `Folder` has a name and a list of contents, each a `File` or a `Folder`. Give both classes methods `size()` and `count_files()`, and find the size of the home folder shown in the figure below and the number of files in it.
::: solution
```python
class File:
    def __init__(self, name, size):
        self.name = name
        self.size_kb = size

    def size(self):
        return self.size_kb

    def count_files(self):
        return 1

class Folder:
    def __init__(self, name, contents):
        self.name = name
        self.contents = contents          # Files and Folders

    def size(self):
        return sum(item.size() for item in self.contents)

    def count_files(self):
        return sum(item.count_files() for item in self.contents)

photos = Folder("photos", [File("beach.jpg", 2400), File("cat.jpg", 1800)])
school = Folder("school", [File("essay.docx", 45),
                           Folder("maths", [File("graphs.py", 3), File("notes.txt", 2)])])
home = Folder("home", [photos, school, File("todo.txt", 1)])
print(home.size(), home.count_files())
print(school.size(), photos.count_files())
```

Output:

```text
4251 6
50 2
```

`Folder.size` asks each item for its size without knowing whether it is a file or a folder. A file answers at once; a folder asks *its* items, and so on down. This is recursion through objects: the files are the base case, and the size of a folder is correct if the size of each of its items is ([[programming-techniques/recursion]]). Home holds $2400 + 1800 + 45 + 3 + 2 + 1 = 4251$ KB in $6$ files.
:::
:::

::: widget graph
nodes: home@3,3; photos@1,2; school@3.5,2; todo.txt@5.5,2; beach.jpg@0.3,1; cat.jpg@1.7,1; essay.docx@2.8,1; maths@4.2,1; graphs.py@3.6,0; notes.txt@4.8,0
edges: home>photos; home>school; home>todo.txt; photos>beach.jpg; photos>cat.jpg; school>essay.docx; school>maths; maths>graphs.py; maths>notes.txt
algorithm: dfs
start: home
caption: The folders of the example as a tree of objects; each arrow points from a whole to one of its parts. Step through the depth-first search from home: it visits the objects in the same order as the calls of size(), going all the way down photos before starting on school. Which objects answer size() without calling anyone else?
:::

::: history
The advice to prefer composition comes from *Design Patterns: Elements of Reusable Object-Oriented Software*, published in 1994 by Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides — often called the "Gang of Four". The book catalogued 23 designs that experienced programmers kept rediscovering, gave each a name, and set out two principles: "program to an interface, not an implementation" and "favour object composition over class inheritance". The strategy and composite patterns of this chapter are two of its 23. The idea of patterns itself was borrowed from the architect Christopher Alexander, whose 1977 book *A Pattern Language* described recurring solutions in the design of towns and buildings.
:::

## Where this leads

You now have every tool needed for designing a program as a set of classes: encapsulation to protect each class's data, inheritance and polymorphism for "is a" families, and composition for "has a" structures. [[object-oriented-programming/designing-with-classes]] is about putting them together — finding the classes in a description of a problem, drawing class diagrams with associations, aggregations and compositions, and judging a design. [[object-oriented-programming/an-oop-project]] then builds a complete library system in which a library *has* books and members and a member *has* loans. The tree of folders in [[#ex-folders]] is a tree in the sense of [[data-structures/trees]], built from node objects that refer to other node objects; so is a linked list ([[data-structures/linked-lists]]).

::: summary
- **Composition** (in the broad sense) builds an object from other objects held in its attributes — a **"has a"** relationship. The whole **delegates** work to its parts.
- **Aggregation**: the parts exist independently and may be shared (a team's players). **Composition** (strict): the whole owns its parts, usually creates them, and they share its lifetime (an order's lines). Hollow and filled diamonds in UML.
- Attributes hold references, so a shared part is changed for every whole that holds it. Never use a mutable default such as `players=[]`; use `None` and make a new list.
- Prefer composition when the relationship is "has a": a composed class exposes only the methods it writes, while a subclass inherits its base's whole interface (`Stack(list)` allows `insert`).
- A part can be **replaced while the program runs**, changing the object's behaviour (the strategy pattern); $k$ independent choices need $n_1 + \cdots + n_k$ part classes rather than $n_1 \times \cdots \times n_k$ subclasses.
- A container whose parts may be containers of the same kind forms a tree; giving leaves and containers the same methods lets recursive calls such as `size()` work on the whole tree (the composite pattern).
:::

## Exercises

::: exercise A car and its engine {level=1}
Predict the output.

```python
class Engine:
    def __init__(self, power):
        self.power = power
        self.running = False

    def start(self):
        self.running = True

class Car:
    def __init__(self, model, power):
        self.model = model
        self.engine = Engine(power)

    def start(self):
        self.engine.start()

    def describe(self):
        state = "running" if self.engine.running else "off"
        return f"{self.model}, {self.engine.power} kW, {state}"

a = Car("Hatch", 70)
b = Car("Estate", 110)
b.start()
b.engine.power = 120
print(a.describe())
print(b.describe())
print(a.engine is b.engine)
```
::: solution
Output:

```text
Hatch, 70 kW, off
Estate, 120 kW, running
False
```

Each `Car` creates its own `Engine` in `__init__`, so the two engines are separate objects; starting and tuning `b`'s engine does not affect `a`'s. `Car.start` delegates to the engine. (Writing `b.engine.power = 120` from outside reaches through the car into its part, which works but bypasses any checks the car might want to make; a method `b.tune(120)` would be better encapsulated.)
:::
:::

::: exercise Aggregation or composition? {level=1}
For each "has a" relationship, say whether aggregation or strict composition fits better, and why: (a) a book and its chapters; (b) a class (of students) and its students; (c) a bank account and its transaction history; (d) a car park and the cars in it; (e) a polygon and its vertices; (f) a group chat and its members.
::: solution
(a) Composition: a chapter belongs to one book and makes no sense without it. (b) Aggregation: students exist independently and belong to other groups too. (c) Composition: each recorded transaction belongs to that account's history. (d) Aggregation: cars arrive and leave and exist without the car park. (e) Composition, usually: the vertices define this polygon; if they are shared point objects, changing one would distort other shapes. (f) Aggregation: people belong to many chats and outlive any one of them. Some cases could be argued either way; what matters is deciding who creates and owns the parts, and coding consistently with that decision.
:::
:::

::: exercise Find the bug {level=1}
A `Classroom` class starts `def __init__(self, room, pupils=[]): self.room = room; self.pupils = pupils`. Two classrooms are created without a list of pupils, and when a pupil is added to one, they appear in both. Explain the bug and fix it.
::: solution
The default list `[]` is created once, when the `def` statement runs, and every call that does not pass `pupils` receives that same list object. Both classrooms therefore share one list. Fix:

```python
    def __init__(self, room, pupils=None):
        self.room = room
        self.pupils = [] if pupils is None else list(pupils)
```

Each classroom now gets a new list, and a list passed in is copied so that the classroom owns it.
:::
:::

::: exercise Counting classes {level=2 check="60"}
A racing game lets players choose one of $4$ cars, $5$ engines and $3$ sets of tyres. (a) How many classes would a design with one subclass per combination need? (b) How many part classes would a composed design need? (c) Which design lets a player change tyres during a pit stop, and why? (Enter the answer to (a).)
::: solution
(a) $4 \times 5 \times 3 = 60$ classes. (b) $4 + 5 + 3 = 12$ part classes (or $5 + 3 = 8$ parts plus $4$ car classes, if the car is the whole), by [[#thm-count]]. (c) The composed design: the car object holds a tyres object in an attribute, and a pit stop replaces it with another (`car.tyres = Wet()`). In the inheritance design the tyres are part of the car's *class*, and an object cannot change its class while the program runs.
:::
:::

::: exercise A queue by composition {level=2}
Write a class `Queue` that holds a `collections.deque` (a list-like object with fast `append` and `popleft`) in a private attribute and offers only `enqueue`, `dequeue` (raising `IndexError` when empty), `is_empty` and `__len__`. Enqueue Ana, Ben and Cal; dequeue twice; enqueue Dee; then dequeue everything that is left. Why is this better than `class Queue(deque)`?
::: solution
```python
from collections import deque

class Queue:
    """First in, first out. Only these four operations are offered."""
    def __init__(self):
        self._items = deque()

    def enqueue(self, item):
        self._items.append(item)

    def dequeue(self):
        if not self._items:
            raise IndexError("dequeue from an empty queue")
        return self._items.popleft()

    def is_empty(self):
        return len(self._items) == 0

    def __len__(self):
        return len(self._items)

q = Queue()
for name in ["Ana", "Ben", "Cal"]:
    q.enqueue(name)
print(q.dequeue(), q.dequeue(), len(q))
q.enqueue("Dee")
rest = []
while not q.is_empty():
    rest.append(q.dequeue())
print(rest)
```

Output:

```text
Ana Ben 1
['Cal', 'Dee']
```

`deque` also has `appendleft`, `pop`, `rotate`, indexing and more; a `Queue(deque)` would inherit all of them, so a caller could jump the queue. Composition exposes only first-in-first-out operations ([[#thm-composition]]), and the deque could later be replaced by a circular array ([[data-structures/queues]]) without any caller noticing.
:::
:::

::: exercise An order total {level=2 check="1409"}
Using the `Order` and `OrderLine` classes of [[#ex-order]], what does `o.total()` return after `o.add("pencil", 45, 6)`, `o.add("ruler", 120)`, `o.add("calculator", 899)` and `o.add("eraser", 30, 4)`? Then add a method `remove(product)` to `Order` that removes every line for that product, and say why it belongs in `Order` rather than in `OrderLine`. (Enter the total in pence before any removal.)
::: solution
$6 \times 45 + 120 + 899 + 4 \times 30 = 270 + 120 + 899 + 120 = 1409$ pence.

```python
    def remove(self, product):
        self._lines = [line for line in self._lines if line.product != product]
```

Removing a line changes the *collection* of lines, which only the order holds; a line does not know which order it is in or what other lines exist. In general, a method belongs to the class that owns the data it changes.
:::
:::

::: exercise A menu of menus {level=3}
A café menu contains dishes and sections, and a section can contain dishes and further sections. Write classes `Dish` (name, price) and `Section` (title, list of items), each with `count()` (the number of dishes), `cheapest()` (the lowest price) and `lines(indent)` (a list of text lines for printing, with section titles in capitals and each level indented two more spaces). Print the menu with mains (veg curry £7.50, fish pie £8.25), desserts (apple crumble £3.95, and a section "Ice cream" with vanilla £2.10 and mango £2.40) and a bread roll at £0.80 at the top level.
::: solution
```python
class Dish:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def count(self):
        return 1

    def cheapest(self):
        return self.price

    def lines(self, indent=0):
        return [" " * indent + f"{self.name} £{self.price:.2f}"]

class Section:
    def __init__(self, title, items):
        self.title = title
        self.items = items            # Dishes and Sections

    def count(self):
        return sum(i.count() for i in self.items)

    def cheapest(self):
        return min(i.cheapest() for i in self.items)

    def lines(self, indent=0):
        out = [" " * indent + self.title.upper()]
        for i in self.items:
            out.extend(i.lines(indent + 2))
        return out

menu = Section("Menu", [
    Section("Mains", [Dish("Veg curry", 7.50), Dish("Fish pie", 8.25)]),
    Section("Desserts", [Dish("Apple crumble", 3.95),
                         Section("Ice cream", [Dish("Vanilla", 2.10), Dish("Mango", 2.40)])]),
    Dish("Bread roll", 0.80)])
print("\n".join(menu.lines()))
print(menu.count(), menu.cheapest())
```

Output:

```text
MENU
  MAINS
    Veg curry £7.50
    Fish pie £8.25
  DESSERTS
    Apple crumble £3.95
    ICE CREAM
      Vanilla £2.10
      Mango £2.40
  Bread roll £0.80
6 0.8
```

Each `Section` method combines the answers of its items, whatever kind they are; each `Dish` answers directly. The indentation grows by passing `indent + 2` down the recursion. `cheapest` of an **empty** section would crash, because `min` of nothing is an error: a careful version would decide what an empty section means (perhaps refuse to create one).
:::
:::

::: exercise Swapping the power unit {level=3}
A `Car` has a name, a distance driven, and a **power unit** with a method `cost_pence(km)`. Write `PetrolEngine(litres_per_100km, pence_per_litre)` and `ElectricMotor(kwh_per_100km, pence_per_kwh)`, and a `Car.drive(km)` that adds to the distance and returns the cost by delegating. A van uses $8$ litres per $100$ km at $145$p a litre; drive $250$ km, convert it to an electric motor using $20$ kWh per $100$ km at $28$p per kWh, and drive $250$ km again. Compare the costs, and explain why the design needs no `if` on the kind of power unit.
::: solution
```python
class PetrolEngine:
    def __init__(self, litres_per_100km, pence_per_litre):
        self.l100 = litres_per_100km
        self.ppl = pence_per_litre

    def cost_pence(self, km):
        return km / 100 * self.l100 * self.ppl

class ElectricMotor:
    def __init__(self, kwh_per_100km, pence_per_kwh):
        self.k100 = kwh_per_100km
        self.ppk = pence_per_kwh

    def cost_pence(self, km):
        return km / 100 * self.k100 * self.ppk

class Car:
    def __init__(self, name, power_unit):
        self.name = name
        self.power_unit = power_unit
        self.km = 0

    def drive(self, km):
        self.km += km
        return self.power_unit.cost_pence(km)

van = Car("Van", PetrolEngine(8, 145))
print(round(van.drive(250)))
van.power_unit = ElectricMotor(20, 28)      # converted to electric
print(round(van.drive(250)), van.km)
```

Output:

```text
2900
1400 500
```

Petrol: $2.5 \times 8 \times 145 = 2900$p; electric: $2.5 \times 20 \times 28 = 1400$p (with these made-up prices). The van is one object throughout, and its distance carries on from $250$ to $500$ km, because only the part was replaced. `Car.drive` calls `cost_pence` on whatever power unit it holds, and each class supplies its own formula: polymorphism through a part. A hybrid or hydrogen unit would be one more class with a `cost_pence` method.
:::
:::
