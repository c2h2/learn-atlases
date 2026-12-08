A small cinema asks you to write its booking system. Here is what the manager tells you:

> *The Plaza has two screens. Each screen has rows of seats, labelled A, B, C and so on, with the same number of seats in every row. We show films; each film has a title, a running time and an age rating. A showing is one film on one screen at a particular time on a particular day. Customers book one or more seats for a showing, and a seat can only be booked once for each showing. Every booking gets a reference number and a price: adult tickets cost £9 and child tickets £6. I need to see how many seats are still free for any showing, and the takings for a day.*

You know how to write classes, protect their data, build hierarchies and compose objects from parts. But where do you **start**? Which things in that paragraph should be classes, which should be attributes, and which class should the "book" method go in? Two programmers given the same description can produce designs that both work today but differ enormously in how easy they are to test, fix and extend next year.

This chapter is about that step: turning a description of a problem into a set of cooperating classes. There is no formula that produces the one right design, but there are reliable techniques — finding candidate classes in the nouns of the description, drawing class diagrams, assigning each responsibility to the class that has the information it needs — and clear criteria for judging a design. We will apply them to the cinema from start to finish.

## From a description to classes

The words of a good problem description already contain most of the design. Things that the system must remember tend to appear as **nouns**; things it must do appear as **verbs**. That observation gives a first, rough method.

::: algorithm Noun and verb analysis {#alg-nouns}
```text
1. Underline every noun and noun phrase in the description.
2. For each, decide what it is:
     - outside the system (a person or thing that USES it)  -> drop it
     - a single value describing something else             -> an attribute
     - a different word for something already listed        -> merge them
     - something that can be worked out from other data     -> a method
     - something with its own data AND behaviour            -> a candidate class
3. Underline every verb; each one the system must carry out is a candidate
   method. Put it in the class whose data it mainly uses.
4. Record how the remaining classes are related: "has a" (association,
   aggregation or composition) or "is a" (inheritance), with multiplicities.
5. Check the result against the description: can every requirement be met?
```
:::

The method is only a starting point — English is not a programming language, and the same thing is often described with different words — but it makes sure nothing is forgotten, and it makes the reasons for each decision explicit.

::: example Finding the classes for the cinema {#ex-nouns}
Apply [[#alg-nouns]] to the manager's description.
::: solution
**Nouns** (step 1): cinema (The Plaza), screen, row, seat, film, title, running time, age rating, showing, time, day, customer, booking, reference number, price, adult ticket, child ticket, takings, manager.

**Classifying** (step 2):

| noun | decision | reason |
|---|---|---|
| manager | drop | a user of the system, not something it stores |
| customer | drop (for now) | the description never says what we store about a customer; revisit if accounts are wanted |
| title, running time, age rating | attributes of `Film` | single values describing a film |
| time, day | attributes of `Showing` | when the showing is |
| reference number, price | attributes / methods of `Booking` | the price can be **computed** from the tickets |
| row | merge into seat | a row is only part of a seat's label, "B4" |
| adult ticket, child ticket | attribute of `Booking` | how many of each kind; just numbers so far |
| takings | method of `Cinema` | worked out by adding up booking prices |
| seat | attribute of `Screen` (a list of labels) | a seat has no behaviour of its own here |
| cinema, screen, film, showing, booking | **classes** | each has its own data and something to do |

**Verbs** (step 3): *book* seats for a showing; *see how many seats are free*; *see the takings* for a day. Booking and checking seats both use the list of seats already taken for one showing, so they belong in `Showing`. Takings need every showing of the day, which only the cinema knows about, so they belong in `Cinema`.

**Relationships** (step 4): the cinema has screens and has showings; a showing has one film and one screen, and has bookings; a booking is for one showing. No "is a" relationships appear yet — and that is normal. Beginners often look for inheritance first; most real designs are built mostly from "has a".

**Check** (step 5): every sentence of the description is now covered by a class, attribute or method — except "a seat can only be booked once for each showing", which is not a thing but a **rule**. Rules become **invariants** guarded by methods ([[object-oriented-programming/encapsulation]]): `Showing.book` must refuse a seat that is already taken.
:::
:::

Notice how many nouns did *not* become classes. Turning every noun into a class is the commonest beginner's mistake in object-oriented design: it gives a program full of tiny classes (`Title`, `Row`, `Price`) that do nothing but hold one value. A candidate earns a class when it has several pieces of data that belong together **and** behaviour of its own. If later requirements give it behaviour — seats that can be marked as wheelchair spaces or broken, say — it can be promoted from attribute to class then.

## Class diagrams

The result of the analysis is best recorded as a **class diagram**, which shows the classes, their main attributes and methods, and how they are related, without any of the code. You have met each piece of the notation in earlier chapters; here it is all together.

::: definition Class diagram {#def-class-diagram}
A **class diagram** (in UML, the Unified Modeling Language) shows each class as a box with three compartments — name, attributes, methods — with `+` for public and `-` for private members, and the relationships between classes as lines:

- **association**: a plain line, with a **multiplicity** at each end giving how many objects at that end are linked to one object at the other end: `1`, `0..1`, `*` (zero or more), `1..*` (one or more), or a range such as `2..4`;
- **aggregation**: a line with a hollow diamond at the whole's end;
- **composition**: a line with a filled diamond at the whole's end;
- **inheritance**: a line with a hollow triangle pointing to the base class;
- an optional arrowhead on an association shows **navigability**: which class holds a reference to the other.
:::

::: example A class diagram for the cinema {#ex-diagram}
Draw a class diagram for the classes found in [[#ex-nouns]], and read off what it says about how many objects are linked.
::: solution
In plain text, with `<#>` for a filled diamond (composition) and `<>` for a hollow one (aggregation):

```text
 +----------------------+ 1        1..* +------------------------+
 |        Cinema        |<#>------------|         Screen         |
 +----------------------+               +------------------------+
 | - name : str         |               | - number : int         |
 +----------------------+               | - seats : list of str  |
 | + add_showing(s)     |               +------------------------+
 | + takings(day) : int |                     1 |
 +----------------------+                       |
        1 <>                                    |
          |                                     |
        * |                                   * |
 +---------------------------+ *          1 +------------------+
 |          Showing          |------------->|       Film       |
 +---------------------------+              +------------------+
 | - day : str               |              | - title : str    |
 | - time : str              |              | - minutes : int  |
 | - taken : set of str      |              | - rating : str   |
 +---------------------------+              +------------------+
 | + free_seats() : list     |
 | + book(seats, tickets)    |
 +---------------------------+
        1 <#>
          |
        * |
 +---------------------------+
 |          Booking          |
 +---------------------------+
 | - ref : int               |
 | - seats : list of str     |
 | - tickets : dict          |
 +---------------------------+
 | + price() : int           |
 +---------------------------+
```

(The unlabelled line from `Screen` down to `Showing` is an association: each showing is on one screen, and a screen has many showings.)

Reading the diagram:

- A cinema **is composed of** one or more screens (filled diamond, `1..*`): screens are created with the cinema and do not move to another.
- A cinema **aggregates** any number of showings (hollow diamond, `*`): showings are added and removed over time.
- Each showing is of exactly one film, and a film can have many showings (`*` to `1`). The arrow says a showing knows its film but a film does not know its showings — a deliberate choice, because no requirement needs it, and two-way links are harder to keep consistent.
- Each showing has any number of bookings, and each booking belongs to exactly one showing (composition): a booking makes no sense without its showing.
:::
:::

The diagram is small enough to check against the description sentence by sentence, which is its main purpose. It is also a plan for the code. The figure shows which classes **use** which: a pair $(X, Y)$ means that code in $X$ refers to $Y$.

::: widget relation
set: Cinema; Showing; Booking; Film; Screen
pairs: Cinema,Screen; Cinema,Showing; Cinema,Booking; Showing,Film; Showing,Screen; Showing,Booking; Booking,Showing
name: U
caption: The relation "X uses Y" between the cinema's classes, as a matrix and a directed graph. It is not symmetric (Showing uses Film, but Film uses nothing). Showing and Booking use each other — a two-way link, which the relation's antisymmetry check reports. Look at the transitive closure: Cinema depends on every other class, directly or indirectly, while Film depends on none. Toggle Booking,Showing off; which property changes?
:::

## From the diagram to code

With the diagram agreed, the code is mostly a matter of translation: each box becomes a class, each attribute is created in `__init__`, each association becomes an attribute holding a reference (or a list of references for `*`), and each method is written in the class where the diagram puts it.

::: example Implementing the cinema {#ex-cinema}
Implement the design of [[#ex-diagram]]. Book three seats (one adult, two children) for the Saturday evening showing in screen 1 and one adult seat for the matinee in screen 2, show the free seats left for the evening, try to book a seat that is taken, and find Saturday's takings.
::: solution
```python
class Film:
    def __init__(self, title, minutes, rating):
        self.title = title
        self.minutes = minutes
        self.rating = rating

class Screen:
    def __init__(self, number, rows, seats_per_row):
        self.number = number
        self.seats = [r + str(n) for r in rows for n in range(1, seats_per_row + 1)]

class Booking:
    PRICES = {"adult": 900, "child": 600}      # pence
    _next_ref = 1

    def __init__(self, showing, seats, tickets):
        self.ref = Booking._next_ref
        Booking._next_ref += 1
        self.showing = showing
        self.seats = seats
        self.tickets = tickets                  # e.g. {"adult": 2, "child": 1}

    def price(self):
        return sum(Booking.PRICES[kind] * n for kind, n in self.tickets.items())

class Showing:
    def __init__(self, film, screen, day, time):
        self.film = film
        self.screen = screen
        self.day = day
        self.time = time
        self._taken = set()
        self.bookings = []

    def free_seats(self):
        return [s for s in self.screen.seats if s not in self._taken]

    def book(self, seats, tickets):
        if sum(tickets.values()) != len(seats):
            raise ValueError("one ticket per seat")
        for s in seats:
            if s not in self.screen.seats or s in self._taken:
                raise ValueError(f"seat {s} is not available")
        self._taken.update(seats)
        booking = Booking(self, seats, tickets)
        self.bookings.append(booking)
        return booking

class Cinema:
    def __init__(self, name):
        self.name = name
        self.showings = []

    def add_showing(self, showing):
        self.showings.append(showing)

    def takings(self, day):
        return sum(b.price() for sh in self.showings if sh.day == day
                   for b in sh.bookings)

cinema = Cinema("The Plaza")
s1 = Screen(1, "AB", 4)
s2 = Screen(2, "ABC", 5)
film = Film("Comet Riders", 104, "PG")
evening = Showing(film, s1, "Sat", "19:30")
matinee = Showing(film, s2, "Sat", "14:00")
cinema.add_showing(evening)
cinema.add_showing(matinee)
b1 = evening.book(["A1", "A2", "A3"], {"adult": 1, "child": 2})
b2 = matinee.book(["C5"], {"adult": 1})
print(b1.ref, b1.price(), b2.ref, b2.price())
print(len(evening.free_seats()), evening.free_seats()[:3])
try:
    evening.book(["A3", "A4"], {"adult": 2})
except ValueError as e:
    print("Refused:", e)
print(cinema.takings("Sat"))
```

Output:

```text
1 2100 2 900
5 ['A4', 'B1', 'B2']
Refused: seat A3 is not available
3000
```

Screen 1 has rows A and B of 4 seats: 8 seats, of which 3 are booked, leaving 5. The first booking costs $900 + 2 \times 600 = 2100$p, the second $900$p, so the takings are $3000$p. The refused booking shows the rule from the description enforced as an invariant: `book` checks **every** seat before taking any, so a request in which only some seats are free changes nothing ([[object-oriented-programming/encapsulation#thm-invariant]]). Booking references come from a class attribute, as in [[object-oriented-programming/attributes-and-methods#ex-tickets]].

The order in which the classes are written matters too. `Film`, `Screen` and `Booking` use no other class's methods, so each can be written and tested alone; `Showing` needs them, and `Cinema` needs `Showing`.
:::
:::

That last remark is a general technique: write and test the classes in an order where everything a class depends on already works. A topological sort of the dependencies gives such an order.

::: widget graph
nodes: Film@0,2; Screen@0,1; Booking@0,0; Showing@2,1; Cinema@4,1
edges: Film>Showing; Screen>Showing; Booking>Showing; Showing>Cinema; Booking>Cinema
algorithm: topo
start: Film
caption: An arrow X → Y means "Y relies on X working", so X should be written and unit-tested first. A topological sort lists the classes in an order that respects every arrow — one safe order in which to build the cinema. Which classes could be given to three different programmers to write at the same time?
:::

## Giving each class one job

The cinema design put `book` in `Showing`, not in `Cinema` or `Booking`. Why? Deciding which class should be responsible for each piece of behaviour is the heart of object-oriented design, and a few principles answer most such questions.

::: definition Responsibility, cohesion and coupling {#def-cohesion}
A class's **responsibilities** are the things it knows (its data) and the things it does (its methods). A class has high **cohesion** if all its responsibilities are closely related — it does one job. Two classes are **coupled** if one depends on the details of the other; **low coupling** means each class uses as little of the others as possible, ideally only their public interfaces.
:::

::: theorem Guidelines for assigning responsibilities {#thm-guidelines}
1. **Single responsibility.** Each class should have one job, and so only one reason to change.
2. **Information expert.** Give a responsibility to the class that has the information needed to carry it out.
3. **Tell, don't ask.** Rather than asking an object for its data and making a decision with it, tell the object what you want and let it decide.
4. **Talk to your neighbours.** A method should call methods of `self`, of its parameters, of objects it creates, and of its own attributes — not of objects reached by a chain such as `a.b.c.do()`.
:::

These are guidelines, not laws, and the reasons behind them are more important than the rules. Each one keeps knowledge in one place. If the rule for when a showing is full lives in `Showing`, then changing it (to keep two seats free for wheelchair users, say) means changing one method in one class. If code all over the program computes `len(showing.screen.seats) - len(showing.taken)` for itself, every one of those places must be found and changed. Low coupling and high cohesion are what make a program **easy to change**, and changing is what happens to all successful programs.

::: example Moving a method to where the data is {#ex-move}
In this early version of the cinema, `Cinema` decides whether a showing is full by reaching into the showing and its screen. What is wrong with it, and how should it be changed?

```python
class Screen:
    def __init__(self, seats):
        self.seats = seats

class Showing:
    def __init__(self, screen):
        self.screen = screen
        self.taken = set()

class Cinema:
    def __init__(self):
        self.showings = []

    def is_full(self, showing):                     # asks for data, then decides
        return len(showing.taken) == len(showing.screen.seats)

    def seats_left(self, showing):
        return len(showing.screen.seats) - len(showing.taken)

screen = Screen(["A1", "A2", "A3"])
sh = Showing(screen)
sh.taken.update(["A1", "A3"])
c = Cinema()
print(c.is_full(sh), c.seats_left(sh))
```
::: solution
Output:

```text
False 1
```

The answers are right, but the design breaks three of the guidelines. `Cinema.is_full` uses only the showing's data — none of the cinema's own — so the **information expert** is `Showing`. It **asks** the showing for its internals instead of telling it. And `showing.screen.seats` reaches through the showing to *its* neighbour, the screen, so `Cinema` now depends on the attribute names of two other classes. Also, `taken` is public, so any code can add seats to it without the checks in `book`. The fix moves the behaviour to where the data is:

```python
class Screen:
    def __init__(self, seats):
        self.seats = seats

    def capacity(self):
        return len(self.seats)

class Showing:
    def __init__(self, screen):
        self.screen = screen
        self._taken = set()

    def take(self, seat):
        self._taken.add(seat)

    def seats_left(self):                            # the data is here
        return self.screen.capacity() - len(self._taken)

    def is_full(self):
        return self.seats_left() == 0

screen = Screen(["A1", "A2", "A3"])
sh = Showing(screen)
sh.take("A1")
sh.take("A3")
print(sh.is_full(), sh.seats_left())
sh.take("A2")
print(sh.is_full(), sh.seats_left())
```

Output:

```text
False 1
True 0
```

Each class now talks only to its neighbour: the cinema would call `sh.is_full()`, the showing calls `self.screen.capacity()`, and only `Screen` knows that its seats are stored in a list. `is_full` is written in terms of `seats_left`, so the rule exists once. (A real `take` would check the seat, as `book` did in [[#ex-cinema]].)
:::
:::

::: warning The class that does everything
The opposite of high cohesion is a single huge class — often called `System`, `Manager` or `Controller` — that holds all the data in dictionaries and contains every method, while the other "classes" are bare records with no methods. It looks object-oriented, because it uses the `class` keyword, but it is really the program from the start of [[object-oriented-programming/classes-and-objects]] with one level of indentation added. Signs of it: a class with dozens of methods covering unrelated jobs; methods that take another object only to read its attributes; other classes with attributes but no methods. The cure is what [[#ex-move]] did: move each method to the class whose data it uses, until every class has a small, coherent set of responsibilities.
:::

::: quiz
A `Library` class has a method `fine_for(loan, today)` that reads `loan.due_date` and `loan.returned_date` and nothing of the library's own. By the information expert guideline, where should the method go?
- [ ] It should stay in `Library`, because the library charges the fine
- [x] In `Loan`, as `loan.fine(today)`, because the loan has the information
- [ ] In a new class `FineCalculator`
- [ ] In the main program, as a function
::: solution
The method uses only the loan's data, so `Loan` is the information expert, and `loan.fine(today)` is the "tell, don't ask" form. The library may still *add up* fines across its loans — that needs the library's list of loans — by asking each loan for its fine. A separate `FineCalculator` class can make sense if fine rules become complicated and change independently (the single-responsibility guideline), but it should not be the first choice.
:::
:::

## CRC cards and judging a design

Before any diagram is drawn, many teams explore a design with **CRC cards**: one index card per candidate class, with the **C**lass name at the top, its **R**esponsibilities on the left and its **C**ollaborators (the classes it works with) on the right. The team then acts out a scenario — "a customer books two seats for the evening showing" — passing the cards around as each object does its part. A card that is overcrowded, or one that never gets picked up, shows a problem at once.

| Showing | |
|---|---|
| **Responsibilities** | **Collaborators** |
| know its film, screen, day and time | Film |
| know which seats are taken | Screen |
| list free seats | Booking |
| book seats, refusing taken ones | |
| keep its bookings | |

Once a design exists, these questions judge it.

1. **Completeness.** Can every requirement in the description be met? Walk through each scenario with the class diagram.
2. **Cohesion.** Can each class's job be said in one sentence without "and"? ("A `Showing` manages the seats and bookings for one screening of a film" passes.)
3. **Coupling.** Does each class use only the public interfaces of a few others? Count the arrows on the diagram; look for long chains `a.b.c`.
4. **Invariants.** Is every rule in the description guarded by exactly one class?
5. **Change.** Pick a likely change — a third screen, student tickets, online payment — and count the classes it touches. A good design usually confines each change to one or two classes.
6. **Simplicity.** Is there any class, attribute or relationship that no requirement needs? Remove it. A design is finished not when nothing more can be added, but when nothing more can be taken away.

::: quiz
The cinema wants to add student tickets at £6.50 on weekdays. In the design of [[#ex-cinema]], how many classes must change?
- [x] one: `Booking`, which holds the prices and computes the price of a booking
- [ ] two: `Booking` and `Showing`
- [ ] all five
- [ ] none: prices are stored outside the classes
::: solution
Prices live in `Booking.PRICES` and are used only by `Booking.price`, so only `Booking` changes — though "on weekdays" means the price now depends on the showing's day, which the booking can reach through its `showing` attribute. If ticket rules keep growing, giving each kind of ticket its own class with a `price(day)` method ([[object-oriented-programming/polymorphism]]) keeps `Booking` small; Exercise 8 does exactly this.
:::
:::

::: history
Several of this chapter's techniques have known origins. Russell Abbott described deriving a program's data types and operations from the nouns and verbs of an informal English description in a 1983 paper in the *Communications of the ACM*, "Program design by informal English descriptions". Kent Beck and Ward Cunningham introduced CRC cards at the OOPSLA conference in 1989, in "A Laboratory for Teaching Object-Oriented Thinking", as a way of getting programmers to think in objects rather than procedures. In the early 1990s there were many competing diagram notations for object-oriented designs; Grady Booch, James Rumbaugh and Ivar Jacobson merged theirs into the Unified Modeling Language, which the Object Management Group adopted as a standard in 1997. Exam boards and textbooks still use simplified UML class diagrams like those in this chapter.
:::

## Where this leads

The next chapter, [[object-oriented-programming/an-oop-project]], takes a complete description — a school library's loans system — through every step of this chapter and on into implementation and testing, one class at a time. The wider process that surrounds design, from gathering requirements to evaluating the finished product, is the subject of [[software-projects]], especially [[software-projects/requirements-and-analysis]] and [[software-projects/design]]. Designs for databases follow a very similar method, with entities instead of classes and relationships with multiplicities ([[databases-and-sql]]).

::: summary
- **Noun and verb analysis** finds candidate classes, attributes and methods in a problem description: drop nouns outside the system, turn single values into attributes, merge synonyms, compute what can be derived, and keep as classes only things with data *and* behaviour.
- Rules in the description ("a seat can be booked only once") become **invariants** guarded by one class's methods.
- A **class diagram** shows classes with attributes and methods, and relationships: association lines with **multiplicities** (`1`, `0..1`, `*`, `1..*`), hollow diamonds for aggregation, filled diamonds for composition, hollow triangles for inheritance.
- Translate the diagram into code class by class, building and testing in an order where each class's dependencies already work.
- Give each class **one responsibility** (high **cohesion**), keep **coupling** low, put each method in the class that has the information (**information expert**), **tell, don't ask**, and avoid chains `a.b.c.do()`.
- **CRC cards** explore a design by acting out scenarios; judge a design by completeness, cohesion, coupling, invariants, how far a likely change spreads, and simplicity.
:::

## Exercises

::: exercise Nouns at the vet's {level=1}
Apply noun and verb analysis to this description and list the candidate classes, with two attributes and one method for each: "*A vet's surgery registers pets. Each pet has a name, a species and an owner, who has a name and a phone number. The vet records each visit, with the date, the reason and the cost. The receptionist can list a pet's visits and find what an owner has spent in total.*"
::: solution
Nouns: surgery, pet, name, species, owner, phone number, vet, visit, date, reason, cost, receptionist, total. Drop *vet* and *receptionist* (users of the system). *Name*, *species*, *phone number*, *date*, *reason* and *cost* are attributes; *total* is computed. Candidate classes:

- `Pet`: `name`, `species` (and a reference to its owner and a list of visits); method `visits()` or `add_visit(visit)`.
- `Owner`: `name`, `phone`; method `total_spent()`, which adds up the cost of the visits of all their pets.
- `Visit`: `date`, `reason`, `cost`; method `__str__` for listing.
- `Surgery`: a list of pets and of owners; method `register(pet)`.

An owner has one or more pets (`1` to `1..*`); a pet has any number of visits (composition). `total_spent` belongs in `Owner`, because the owner is the object that can reach all the relevant pets.
:::
:::

::: exercise Reading multiplicities {level=1}
A class diagram shows `Teacher 1 —— 0..* TutorGroup` and `TutorGroup 1 —— 1..30 Student`. (a) Can a tutor group have no teacher? (b) Can a teacher have no tutor group? (c) What is the largest number of students one teacher can be responsible for through tutor groups, if the teacher has $3$ groups? (d) Can a student be in two tutor groups?
::: solution
(a) No: each tutor group has exactly `1` teacher. (b) Yes: `0..*` allows zero. (c) $3 \times 30 = 90$. (d) No: the `1` at the tutor group end of the second line means each student is linked to exactly one tutor group.
:::
:::

::: exercise Where does it go? {level=1}
In the cinema design, which class should own each method? (a) `running_time_text()`, giving "1 h 44 min"; (b) `seat_exists(label)`; (c) `refund(booking_ref)`, which cancels a booking and frees its seats; (d) `showings_of(film_title, day)`.
::: solution
(a) `Film`: it has `minutes`. (b) `Screen`: it knows its seats. (c) `Showing`: the booking's seats must be removed from the showing's taken set and the booking from its list — both are the showing's data. (The cinema might offer a convenience method that finds the right showing and then calls it.) (d) `Cinema`: only the cinema knows all the showings.
:::
:::

::: exercise CRC cards for a car park {level=2}
"*A multi-storey car park has several levels, each with numbered spaces. When a car enters, the barrier issues a ticket with the time of entry. On leaving, the driver pays £1.50 for each hour or part of an hour, up to £12 a day.*" Write CRC cards (as tables) for `CarPark`, `Level`, `Ticket`, and act out the scenario "a car enters at 09:10 and leaves at 11:40". How much does the driver pay, and which class calculates it?
::: solution
| CarPark | |
|---|---|
| know its levels; issue tickets; count free spaces | Level, Ticket |

| Level | |
|---|---|
| know its number and spaces; find a free space; mark spaces taken or free | — |

| Ticket | |
|---|---|
| know entry time and space; calculate the charge for an exit time | — |

Scenario: the car park asks its levels for a free space, marks it taken and creates a `Ticket` with entry time 09:10. At exit, the car park tells the ticket the exit time; the ticket works out the duration, 2 h 30 min, which is 3 hours or part-hours, so $3 \times £1.50 = £4.50$ (below the £12 cap). The car park then tells the level to free the space. `Ticket` calculates the charge because it holds the entry time — the information expert.
:::
:::

::: exercise Smells in a design {level=2}
Here is part of a school's homework system. Name three design problems and say how you would fix each.

```python
class HomeworkSystem:
    def __init__(self):
        self.students = {}        # name -> {"form": ..., "submitted": [...]}
        self.tasks = {}           # title -> {"due": ..., "subject": ...}

    def submit(self, name, title, day): ...
    def is_late(self, name, title, day): ...
    def tasks_for_subject(self, subject): ...
    def student_report(self, name): ...
    def send_reminder_emails(self): ...
    def print_timetable(self): ...
```
::: solution
1. **One class does everything** (low cohesion): submissions, lateness rules, reports, emails and timetables are unrelated jobs. Split into classes such as `Student`, `Task`, `Submission`, plus a separate `Reminder` service.
2. **Data in dictionaries**, not objects: `self.students[name]["submitted"]` gives none of the protection of a class; misspelt keys pass silently. Make `Student` and `Task` classes with attributes and methods.
3. **Behaviour away from its data**: `is_late` needs a task's due date and a submission's day, so it belongs in `Submission` (which can refer to its `Task`): `submission.is_late()`. Similarly `student_report` belongs in `Student`. And `print_timetable` has nothing to do with homework at all; it does not belong in this class.
:::
:::

::: exercise Enrolment {level=2 check="5"}
Implement the diagram `Course 0..* —— 0..* Student` where a `Course` has a title and a capacity and a `Student` has a name and a list of courses. `Course.enrol(student)` returns `False` if the student is already enrolled or the course is full, and otherwise records the link **at both ends** and returns `True`. With Robotics (capacity 2) and Drama (capacity 3), enrol Ali, Bea, Cam and Dot in Robotics and then Drama, one pupil at a time, and finally try to enrol Ali in Drama again. How many of the nine calls return `True`? (Enter the number.)
::: solution
```python
class Student:
    def __init__(self, name):
        self.name = name
        self.courses = []

class Course:
    def __init__(self, title, capacity):
        self.title = title
        self.capacity = capacity
        self._students = []

    def enrol(self, student):
        if student in self._students:
            return False
        if len(self._students) >= self.capacity:
            return False
        self._students.append(student)
        student.courses.append(self)
        return True

    def names(self):
        return [s.name for s in self._students]

robotics = Course("Robotics", 2)
drama = Course("Drama", 3)
pupils = [Student(n) for n in ["Ali", "Bea", "Cam", "Dot"]]
results = []
for p in pupils:
    results.append(robotics.enrol(p))
    results.append(drama.enrol(p))
results.append(drama.enrol(pupils[0]))
print(results)
print(robotics.names(), drama.names())
print([c.title for c in pupils[0].courses], len(pupils[3].courses))
print(results.count(True))
```

Output:

```text
[True, True, True, True, False, True, False, False, False]
['Ali', 'Bea'] ['Ali', 'Bea', 'Cam']
['Robotics', 'Drama'] 0
5
```

Robotics fills after Ali and Bea, Drama after Ali, Bea and Cam, so Dot gets nothing and Ali's second Drama enrolment is refused: $5$ successes. A two-way association must be kept consistent at both ends; doing both updates in **one** method, `enrol`, guarantees that a course lists a student exactly when the student lists the course. If code elsewhere could append to `student.courses` directly, that guarantee would be lost — another reason for the leading underscore on `_students`.
:::
:::

::: exercise Build order {level=3 check="4"}
A game's classes depend on each other as follows ("X needs Y" means Y must work before X can be tested): `Game` needs `Level` and `Player`; `Level` needs `Tile` and `Enemy`; `Enemy` needs `Sprite`; `Player` needs `Sprite` and `Inventory`; `Inventory` needs `Item`. (a) Give one order in which the classes can be written and tested one at a time. (b) Suppose that in each "round" any number of programmers each write one class whose dependencies are all finished. What is the smallest number of rounds needed for all eight classes? (Enter the number of rounds.)
::: solution
(a) One valid order: `Tile`, `Sprite`, `Item`, `Enemy`, `Inventory`, `Level`, `Player`, `Game`. Every class appears after everything it needs: this is a topological sort of the dependencies, as in the figure for the cinema.

(b) Round 1: the classes that need nothing — `Tile`, `Sprite`, `Item`. Round 2: `Enemy` (needs `Sprite`) and `Inventory` (needs `Item`). Round 3: `Level` (needs `Tile`, `Enemy`) and `Player` (needs `Sprite`, `Inventory`). Round 4: `Game`. So **4** rounds.

It cannot be done in fewer, because of the chain `Item` → `Inventory` → `Player` → `Game`: each of these four classes must wait for the one before it, so they need four different rounds. In general the number of rounds equals the number of classes on the **longest chain** of dependencies, not the total number of classes. That is one more reason to keep coupling low: short dependency chains let a team work in parallel.
:::
:::

::: exercise Ticket types {level=3 check="5280"}
Extend the cinema with student tickets: £6.50 Monday to Thursday, £9 Friday to Sunday. Rather than adding to `Booking.PRICES`, make an abstract class `Ticket` with an abstract method `price(day)` and subclasses `Adult`, `Child` and `Student`. A `Booking` holds a day, a list of `Ticket` objects and whether the customer is a member (members get $10\%$ off the whole booking, rounded down to a whole penny). Find the total of a family booking on Saturday (two adults, one child), a booking on Tuesday by a member for two students and an adult, and a single student ticket on Sunday. (Enter the total in pence.)
::: solution
```python
from abc import ABC, abstractmethod

class Ticket(ABC):
    @abstractmethod
    def price(self, day):
        """Price in pence on the given day."""

class Adult(Ticket):
    def price(self, day):
        return 900

class Child(Ticket):
    def price(self, day):
        return 600

class Student(Ticket):
    def price(self, day):
        return 650 if day in ("Mon", "Tue", "Wed", "Thu") else 900

class Booking:
    def __init__(self, day, tickets, member=False):
        self.day = day
        self.tickets = tickets
        self.member = member

    def price(self):
        total = sum(t.price(self.day) for t in self.tickets)
        if self.member:
            total = total * 90 // 100
        return total

family = Booking("Sat", [Adult(), Adult(), Child()])
friends = Booking("Tue", [Student(), Student(), Adult()], member=True)
weekend = Booking("Sun", [Student()])
for b in [family, friends, weekend]:
    print(b.day, b.price())
print(sum(b.price() for b in [family, friends, weekend]))
```

Output:

```text
Sat 2400
Tue 1980
Sun 900
5280
```

$2 \times 900 + 600 = 2400$; $(650 + 650 + 900) \times 0.9 = 1980$; $900$; total $5280$p. Each ticket class is the information expert for its own price; the booking is the expert for the membership discount, which applies to the whole booking. A new ticket type (senior, say) is one new class, and `Booking` does not change ([[object-oriented-programming/polymorphism#thm-open]]). Using integer pence and `* 90 // 100` keeps the arithmetic exact.
:::
:::
