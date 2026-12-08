The school librarian has been running loans with a card index and a pencil, and asks whether you could write something better. After a conversation, you write down what she needs:

> *The library lends books to members, who are either students or staff. Each book has an ISBN, a title and an author, and the library may own several copies of a book, each with its own barcode. Students may borrow up to 3 copies at a time, for 14 days; staff may borrow up to 6, for 28 days. A student who returns a copy late pays 10p for each day late, but never more than £2 for one loan; staff are not fined. If every copy of a book is out, a member may reserve it, and members who reserve the same book wait in a queue. When a copy of a reserved book is returned, it is held for the first member in the queue, and nobody else may borrow it. The librarian needs a list of overdue loans.*

This chapter builds that system from start to finish, using everything in the course. We will analyse the description and design the classes ([[object-oriented-programming/designing-with-classes]]), then implement them **one class at a time, testing each before moving on**, so that each new layer is built on parts we already trust. Along the way you will see encapsulation guarding the rules, inheritance and polymorphism for the two kinds of member, composition holding the system together, and a test catching a real bug. The chapter ends with a review of the finished program: what it does well, what it does badly, and what to change next.

A note on the code: each step adds classes to one file, `library.py`, and the tests for each step continue in the same file (in a real project they would go in a separate `test_library.py`). Every listing continues from the ones before it.

## Step 0: analysis and design

We apply noun and verb analysis ([[object-oriented-programming/designing-with-classes#alg-nouns]]) to the description.

| noun | decision |
|---|---|
| library | class `Library`: holds everything and offers the operations the librarian uses |
| member, student, staff | abstract class `Member` with subclasses `Student` and `Staff` — a genuine "is a" with **different behaviour** (limits, loan length, fines) |
| book; ISBN, title, author | class `Book` with three attributes |
| copy; barcode | class `Copy`: each copy has its own state (on the shelf, on loan, held) |
| loan; due date, fine | class `Loan`: links one copy and one member, with dates; the fine is **computed** |
| queue | an attribute of `Library`: one queue of members per reserved book |
| librarian | outside the system |

The verbs give the operations: *lend*, *return* (we call it `give_back`, because `return` is a Python keyword), *reserve*, *hold*, *list overdue loans*, *calculate a fine*.

Two design decisions are worth making explicit before writing any code.

1. **Book versus copy.** The description is careful to distinguish a *book* (a title in the catalogue) from a *copy* (a physical object with a barcode). Loans are of copies; reservations are of books — you reserve "the next copy of *Emma* to come back", not a particular one. Getting this distinction wrong is the commonest flaw in designs for this problem.
2. **Dates are passed in.** Every method that depends on the date takes a parameter `today`, rather than asking the computer's clock. This makes the program **testable**: a test can say "suppose today is 21 March" and get the same answer every time it runs.

The class diagram:

```text
+-----------------------------+
|           Library           |
+-----------------------------+
| - books, copies, members    |
| - queues : isbn -> queue    |
| + history : list of Loan    |
+-----------------------------+
| + add_book(book, barcodes)  |
| + join(member)              |
| + lend(barcode, id, today)  |
| + give_back(barcode, today) |
| + reserve(isbn, id)         |
| + overdue(today)            |
+-----------------------------+
   1 <#>         1 <>        1 <>
     |             |           |
   * |           * |         * |
+-----------+  +----------+  +--------------------+
|   Copy    |  |  Member  |  |        Loan        |
|           |  |{abstract}|  |                    |
+-----------+  +----------+  +--------------------+
| barcode   |  | id, name |  | start, due,        |
| - status  |  | loans    |  | returned           |
+-----------+  +----------+  +--------------------+
| check_out |  | max_loans|  | days_late(today)   |
| check_in  |  | loan_days|  | fine(today)        |
| hold_for  |  | fine_per_|  +--------------------+
+-----------+  |   day    |    each Loan is of 1 Copy
   * |         +----------+    and for 1 Member
     |            ^      ^
   1 v           / \    / \
+-----------+     |      |
|   Book    | +-------+ +-------+
+-----------+ |Student| | Staff |
| isbn      | +-------+ +-------+
| title     |
| author    |
+-----------+
```

The library is composed of its copies and aggregates its members and loans. A copy refers to its book; a loan refers to one copy and one member. `Member` is abstract and its two subclasses override the three methods that differ.

A copy's life is a small state machine, and drawing it first tells us exactly which methods `Copy` needs and which calls must be refused.

::: widget fsm
states: Available=on the shelf; OnLoan=on loan; OnHold=held for a member
start: Available
transitions: Available,lend,OnLoan; OnLoan,return,Available; Available,hold,OnHold; OnHold,lend,OnLoan
caption: The states of one Copy and the method calls that move it between them: lend (check_out), return (check_in) and hold (hold_for). When a reserved copy comes back, the library calls return and then hold at once. Try lend twice in a row, or hold on a copy that is on loan: there is no arrow, so the Copy class must raise an exception and stay where it is.
:::

The implementation follows one plan, repeated for each class.

::: algorithm Building a program class by class {#alg-build}
```text
1. Order the classes so that every class comes after the classes it uses
   (a topological sort of the dependencies).
2. FOR EACH class IN that order
       a. Write down its invariant and the rules its methods must enforce.
       b. Write the class: attributes in __init__, then one method at a time,
          each checking its inputs before changing anything.
       c. Write unit tests: normal cases, boundary cases and every refusal,
          each test building its own objects.
       d. Run ALL the tests written so far; do not go on until they pass.
   ENDFOR
3. Run a whole scenario (a "session") and check every line of its output by hand.
4. Review the design and list its weaknesses.
```
:::

For the library the order is `Book`, `Copy`, then `Member` and its subclasses, then `Loan`, and finally `Library`, which uses all the others.

## Step 1: books and copies

`Book` has no behaviour beyond printing itself. `Copy` guards the state machine above: every method checks that its transition is allowed **before** changing anything, and raises a `LibraryError` otherwise. As in [[object-oriented-programming/inheritance#ex-exceptions]], all the program's own errors inherit from `LibraryError`, so the user interface can catch them all in one place.

```python
from datetime import date, timedelta

class LibraryError(Exception):
    """Base class for every problem the library reports."""

class Book:
    """A title in the catalogue. The library may own several copies."""

    def __init__(self, isbn, title, author):
        self.isbn = isbn
        self.title = title
        self.author = author

    def __str__(self):
        return f"{self.title} by {self.author}"

class Copy:
    """One physical copy of a book, identified by its barcode."""
    AVAILABLE, ON_LOAN, ON_HOLD = "available", "on loan", "on hold"

    def __init__(self, barcode, book):
        self.barcode = barcode
        self.book = book
        self._status = Copy.AVAILABLE
        self._held_for = None

    @property
    def status(self):
        return self._status

    @property
    def held_for(self):
        return self._held_for

    def check_out(self, member):
        if self._status == Copy.ON_LOAN:
            raise LibraryError(f"copy {self.barcode} is already on loan")
        if self._status == Copy.ON_HOLD and self._held_for is not member:
            raise LibraryError(f"copy {self.barcode} is held for someone else")
        self._status = Copy.ON_LOAN
        self._held_for = None

    def check_in(self):
        if self._status != Copy.ON_LOAN:
            raise LibraryError(f"copy {self.barcode} is not on loan")
        self._status = Copy.AVAILABLE

    def hold_for(self, member):
        if self._status != Copy.AVAILABLE:
            raise LibraryError(f"copy {self.barcode} cannot be held")
        self._status = Copy.ON_HOLD
        self._held_for = member
```

The status is stored in a private attribute and exposed by a read-only property, so no code outside `Copy` can set a copy to "available" while it is on loan ([[object-oriented-programming/encapsulation]]). The invariant is: *the status is one of the three values, and `_held_for` is a member exactly when the status is `ON_HOLD`*. Each method keeps it, so by [[object-oriented-programming/encapsulation#thm-invariant]] it always holds. The three status names are class attributes, so a misspelling such as `Copy.ON_LAON` is an immediate `AttributeError` rather than a silent bug.

### Testing the first classes

A **unit test** checks one small unit of a program — here, one class — in isolation, by running it on chosen inputs and comparing the result with the expected one ([[programming-techniques/testing-and-validation]]). We could use the `unittest` module or `pytest`; to keep every line visible, we write three tiny helpers ourselves.

::: definition Unit test and test fixture {#def-unit-test}
A **unit test** is a small automated check that one unit of a program (a function, method or class) behaves as specified for one situation; it passes or fails without a person having to judge the output. A **test fixture** is the set of objects a test needs to start from, built afresh for each test so that tests cannot affect one another.
:::

::: example Tests for `Copy` {#ex-test-copy}
Write tests that check that a new copy is available, that it can be lent and returned, that it cannot be lent twice, that a held copy can be borrowed only by the member it is held for, and that a copy that is not on loan cannot be returned.
::: solution
```python
def check(condition, message):
    if not condition:
        raise AssertionError(message)

def raises(error, action):
    """True if calling action() raises the given kind of exception."""
    try:
        action()
    except error:
        return True
    return False

def run_tests(tests):
    failed = 0
    for test in tests:
        try:
            test()
            print("ok     ", test.__name__)
        except AssertionError as e:
            failed += 1
            print("FAILED ", test.__name__, "-", e)
    print(f"{len(tests) - failed} passed, {failed} failed")

def test_new_copy_is_available():
    c = Copy("C1", Book("978-0", "Kim", "R. Kipling"))
    check(c.status == Copy.AVAILABLE, "a new copy should be available")

def test_check_out_and_in():
    c = Copy("C1", Book("978-0", "Kim", "R. Kipling"))
    c.check_out("ann")
    check(c.status == Copy.ON_LOAN, "should be on loan")
    c.check_in()
    check(c.status == Copy.AVAILABLE, "should be back")

def test_cannot_lend_twice():
    c = Copy("C1", Book("978-0", "Kim", "R. Kipling"))
    c.check_out("ann")
    check(raises(LibraryError, lambda: c.check_out("bob")), "lent twice")

def test_hold_only_for_that_member():
    c = Copy("C1", Book("978-0", "Kim", "R. Kipling"))
    c.hold_for("ann")
    check(raises(LibraryError, lambda: c.check_out("bob")), "bob took ann's hold")
    c.check_out("ann")
    check(c.status == Copy.ON_LOAN and c.held_for is None, "ann should have it")

def test_cannot_return_available_copy():
    c = Copy("C1", Book("978-0", "Kim", "R. Kipling"))
    check(raises(LibraryError, c.check_in), "returned a copy that was not out")

run_tests([test_new_copy_is_available, test_check_out_and_in, test_cannot_lend_twice,
           test_hold_only_for_that_member, test_cannot_return_available_copy])
```

Output:

```text
ok      test_new_copy_is_available
ok      test_check_out_and_in
ok      test_cannot_lend_twice
ok      test_hold_only_for_that_member
ok      test_cannot_return_available_copy
5 passed, 0 failed
```

Each test builds its own fixture — a fresh copy — so the order in which tests run cannot matter. Three of the five tests check that something **fails**: testing the refusals is as important as testing the normal cases, because the refusals are what keep the data valid. `raises` takes the action as a function (a `lambda`, or the method itself without brackets) so that it can call it inside a `try` ([[programming-techniques/higher-order-functions]]).

Notice that the tests pass plain strings `"ann"` and `"bob"` where the real program will pass `Member` objects. `Copy` only stores the member and compares it with `is`, so any object will do — duck typing makes `Copy` testable before `Member` even exists. Being able to test a class on its own like this is a sign of **low coupling**.
:::
:::

## Step 2: members and loans

Students and staff differ in three ways: how many copies they may borrow, for how long, and the fine per day. Everything else is the same. That is the situation inheritance and polymorphism are made for ([[object-oriented-programming/polymorphism]]): an abstract `Member` declares the three methods and implements everything shared; each subclass supplies its own answers. `Loan` will never ask what kind of member it has; it will just call `member.loan_days()`.

```python
from abc import ABC, abstractmethod

class Member(ABC):
    def __init__(self, member_id, name):
        self.member_id = member_id
        self.name = name
        self.loans = []                 # current Loan objects

    @abstractmethod
    def max_loans(self):
        """How many copies the member may have at once."""

    @abstractmethod
    def loan_days(self):
        """How long each loan lasts."""

    def fine_per_day(self):
        return 10                       # pence

    def can_borrow(self):
        return len(self.loans) < self.max_loans()

    def __str__(self):
        return f"{self.name} ({type(self).__name__.lower()} {self.member_id})"

class Student(Member):
    def max_loans(self):
        return 3

    def loan_days(self):
        return 14

class Staff(Member):
    def max_loans(self):
        return 6

    def loan_days(self):
        return 28

    def fine_per_day(self):
        return 0                        # staff are reminded, not fined

class Loan:
    MAX_FINE = 200                      # pence, per loan

    def __init__(self, copy, member, start):
        self.copy = copy
        self.member = member
        self.start = start
        self.due = start + timedelta(days=member.loan_days())
        self.returned = None

    def days_late(self, today):
        end = self.returned if self.returned is not None else today
        return max(0, (end - self.due).days)

    def fine(self, today):
        return min(Loan.MAX_FINE, self.days_late(today) * self.member.fine_per_day())
```

Some details:

- `fine_per_day` is **not** abstract: $10$p is a sensible default that `Student` inherits and `Staff` overrides. `max_loans` and `loan_days` have no sensible default, so they are abstract, and a new kind of member that forgets one cannot even be created.
- `can_borrow` is written once, in `Member`, and calls `self.max_loans()` — dispatched to the subclass ([[object-oriented-programming/inheritance#thm-override]]).
- `Loan` works out its due date with `timedelta` from Python's `datetime` module, which knows how many days each month has. `days_late` uses the return date if the loan has been returned, and otherwise `today`.
- Fines are whole numbers of **pence**, never floats ([[object-oriented-programming/attributes-and-methods]]).

### Choosing test data

Fines are exactly the kind of rule where mistakes hide at the edges: on the due date, one day after, and where the cap begins. A good test plan includes **normal**, **boundary** and **erroneous** data ([[programming-techniques/testing-and-validation]]).

::: example Boundary tests for fines {#ex-test-fines}
A student borrows a copy on Monday 2 March 2026. Write tests for the due dates of both kinds of member, for a return on the due date, one day late and far past the cap, for staff fines, and for the loan limit.
::: solution
```python
def make_loan(member, start=date(2026, 3, 2)):
    return Loan(Copy("C1", Book("978-0", "Kim", "R. Kipling")), member, start)

def test_due_dates():
    check(make_loan(Student("S1", "Ann")).due == date(2026, 3, 16), "student: 14 days")
    check(make_loan(Staff("T1", "Mr Obi")).due == date(2026, 3, 30), "staff: 28 days")

def test_no_fine_on_due_date():
    loan = make_loan(Student("S1", "Ann"))
    check(loan.fine(date(2026, 3, 16)) == 0, "returned on the due date")

def test_one_day_late():
    loan = make_loan(Student("S1", "Ann"))
    check(loan.fine(date(2026, 3, 17)) == 10, "one day late costs 10p")

def test_fine_is_capped():
    loan = make_loan(Student("S1", "Ann"))
    check(loan.fine(date(2026, 4, 5)) == 200, "20 days late: capped at 200p")
    check(loan.fine(date(2026, 12, 25)) == 200, "very late: still 200p")

def test_staff_pay_no_fines():
    loan = make_loan(Staff("T1", "Mr Obi"))
    check(loan.days_late(date(2026, 4, 9)) == 10, "ten days late")
    check(loan.fine(date(2026, 4, 9)) == 0, "but no fine")

def test_loan_limits():
    ann = Student("S1", "Ann")
    ann.loans = ["x", "y"]
    check(ann.can_borrow(), "2 loans: may borrow")
    ann.loans.append("z")
    check(not ann.can_borrow(), "3 loans: may not")

run_tests([test_due_dates, test_no_fine_on_due_date, test_one_day_late,
           test_fine_is_capped, test_staff_pay_no_fines, test_loan_limits])
```

Output:

```text
ok      test_due_dates
ok      test_no_fine_on_due_date
ok      test_one_day_late
ok      test_fine_is_capped
ok      test_staff_pay_no_fines
ok      test_loan_limits
6 passed, 0 failed
```

The boundaries are chosen deliberately. Due on 16 March: returning on the 16th costs nothing, the 17th costs $10$p — so an off-by-one error such as `>=` instead of `>` would be caught. Twenty days late is *exactly* $200$p, where the cap begins; 25 December is far beyond it, checking that the cap really holds. The staff test checks that a staff loan *can* be late (the days are counted) while the fine is zero, which separates "not late" from "late but not fined". `test_loan_limits` checks both sides of the limit: two loans may borrow, three may not.
:::
:::

::: quiz
Which single test would catch a bug in which `days_late` used `(end - self.start).days` instead of `(end - self.due).days`?
- [ ] `test_due_dates`
- [x] `test_no_fine_on_due_date`
- [ ] `test_loan_limits`
- [ ] none of them
::: solution
With the bug, a student returning on the due date would be counted $14$ days "late" and fined $140$p, so `test_no_fine_on_due_date` fails (and so do several others). `test_due_dates` checks only the `due` attribute, which is computed correctly, and `test_loan_limits` does not use dates at all. Good tests are specific enough that a failing one points at the bug.
:::
:::

## Step 3: the library

`Library` brings the parts together. It is the only class the librarian's interface will talk to, so it is where the **rules that involve several objects** live: a member may not exceed their limit; a returned copy goes to the first member in the queue; a book can only be reserved when no copy is on the shelf. Each rule is checked before anything changes.

```python
from collections import deque

class Library:
    def __init__(self):
        self._books = {}                # isbn -> Book
        self._copies = {}               # barcode -> Copy
        self._members = {}              # member id -> Member
        self._queues = {}               # isbn -> deque of waiting Members
        self.history = []               # every Loan ever made

    def add_book(self, book, barcodes):
        self._books[book.isbn] = book
        for code in barcodes:
            self._copies[code] = Copy(code, book)

    def join(self, member):
        self._members[member.member_id] = member

    def _copy(self, barcode):
        if barcode not in self._copies:
            raise LibraryError(f"no copy with barcode {barcode}")
        return self._copies[barcode]

    def lend(self, barcode, member_id, today):
        copy = self._copy(barcode)
        member = self._members[member_id]
        if not member.can_borrow():
            raise LibraryError(f"{member.name} already has {member.max_loans()} loans")
        copy.check_out(member)          # raises if the copy is not free for them
        loan = Loan(copy, member, today)
        member.loans.append(loan)
        self.history.append(loan)
        return loan

    def give_back(self, barcode, today):
        copy = self._copy(barcode)
        loan = self._current_loan(copy)
        copy.check_in()
        loan.returned = today
        loan.member.loans.remove(loan)
        queue = self._queues.get(copy.book.isbn)
        if queue:
            copy.hold_for(queue.popleft())
        return loan.fine(today)

    def _current_loan(self, copy):
        for loan in self.history:
            if loan.copy is copy and loan.returned is None:
                return loan
        raise LibraryError(f"copy {copy.barcode} is not on loan")

    def reserve(self, isbn, member_id):
        member = self._members[member_id]
        if any(c.status == Copy.AVAILABLE for c in self._copies.values()
               if c.book.isbn == isbn):
            raise LibraryError("a copy is on the shelf: borrow it instead")
        self._queues.setdefault(isbn, deque()).append(member)
        return len(self._queues[isbn])

    def overdue(self, today):
        return [loan for loan in self.history
                if loan.returned is None and loan.days_late(today) > 0]
```

The library **composes** its copies — it creates them in `add_book` — and keeps everything in private dictionaries keyed by ISBN, barcode and member id, so that finding a copy by its barcode takes one step ([[data-structures/hash-tables]]). It **delegates** wherever it can: `copy.check_out` enforces the copy's own rules, `member.can_borrow` the member's, `loan.fine` the loan's. `lend` itself only adds the rule that needs two objects at once. The helper methods `_copy` and `_current_loan` start with an underscore: they are part of the implementation, not of the interface.

Each book's reservations are a first-in, first-out **queue** ([[data-structures/queues]]), held in a `collections.deque` so that taking the first member is fast. Here is the queue for *Emma* as members reserve it and copies come back:

::: widget stackqueue
kind: queue
capacity: 5
ops: enqueue Bob; enqueue Ito; enqueue Cara; dequeue; enqueue Dev; dequeue; peek
caption: The reservation queue for one book. Bob, Ms Ito and Cara reserve it in that order; when a copy is returned, the library dequeues Bob and holds the copy for him. Dev joins at the back; the next returned copy goes to Ms Ito. Nobody can jump the queue, because the only way in is at the back and the only way out is at the front.
:::

### A test that found a bug

The first version of `give_back` written for this chapter did not contain the line `loan.member.loans.remove(loan)`. All the tests written so far passed, and the demonstration seemed to work. Then a test was added for a scenario that the others had missed: a student with three loans returns one and borrows another.

```python
def small_library():
    lib = Library()
    lib.add_book(Book("978-1", "Dune", "F. Herbert"), ["D1", "D2"])
    lib.add_book(Book("978-2", "Emma", "J. Austen"), ["E1"])
    lib.join(Student("S1", "Ann"))
    lib.join(Student("S2", "Bob"))
    lib.join(Staff("T1", "Ms Ito"))
    return lib

MON = date(2026, 3, 2)

def test_returning_frees_a_place():
    lib = small_library()
    lib.add_book(Book("978-3", "Kim", "R. Kipling"), ["K1"])
    for code in ["D1", "D2", "E1"]:
        lib.lend(code, "S1", MON)
    lib.give_back("D2", MON + timedelta(days=1))
    check(raises(LibraryError, lambda: lib.lend("K1", "S1", MON)) is False,
          "Ann returned a book but still cannot borrow")
```

Running it against that first version gave:

```text
FAILED  test_returning_frees_a_place - Ann returned a book but still cannot borrow
0 passed, 1 failed
```

The copy had been checked in and the loan marked as returned, but the loan was still in Ann's list of current loans, so `can_borrow` still counted three. Two objects — the library's history and the member's list — each recorded part of the same fact, and `give_back` had updated only one of them. Adding the line fixed it, and the test now passes. Fixing it followed a routine worth adopting for every bug.

::: algorithm Fixing a bug with a test {#alg-bugfix}
```text
1. Write a test that reproduces the bug, and run it: it must FAIL.
   (If it passes, the test does not capture the bug yet.)
2. Find the cause, using the failing test to try out each idea quickly.
3. Make the smallest change that fixes the cause.
4. Run the new test: it must now PASS.
5. Run ALL the tests: the fix must not have broken anything else.
6. Keep the new test in the suite for ever.
```
:::

This is the typical bug of object-oriented programs: **two objects that must agree, and a method that updates only one**. The design lesson is to keep such duplicated information to a minimum and to update both sides in one method, as `Course.enrol` did in the exercises of [[object-oriented-programming/designing-with-classes]].

::: warning Testing only what you thought of
Every test above was written by someone who already had a picture of how the program would be used, and the bug lived exactly where that picture had a gap. Passing tests show that the cases you tested work; they cannot show that there are no bugs. Good habits help: test each rule on both sides of its boundary, test every refusal, test **sequences** of operations (lend, return, lend again) and not only single calls, and whenever a bug is found, first write a test that fails because of it, then fix the bug and keep the test for ever, so that the bug can never come back unnoticed.
:::

::: example Tests for the library {#ex-test-library}
Using the fixture `small_library()` above, test lending and returning on time, the loan limit for students (and that staff may have more), a fine for a late return, the reservation queue, refusing a reservation when a copy is on the shelf, and the overdue list.
::: solution
```python
def test_lend_and_return_on_time():
    lib = small_library()
    lib.lend("D1", "S1", MON)
    check(lib.give_back("D1", MON + timedelta(days=10)) == 0, "on time: no fine")

def test_fourth_loan_refused():
    lib = small_library()
    lib.add_book(Book("978-3", "Kim", "R. Kipling"), ["K1", "K2"])
    for code in ["D1", "D2", "E1"]:
        lib.lend(code, "S1", MON)
    check(raises(LibraryError, lambda: lib.lend("K1", "S1", MON)), "4th loan allowed")
    lib.lend("K1", "T1", MON)            # staff may have more

def test_late_return_fined():
    lib = small_library()
    lib.lend("E1", "S2", MON)
    check(lib.give_back("E1", MON + timedelta(days=19)) == 50, "5 days late: 50p")

def test_reservation_queue():
    lib = small_library()
    lib.lend("E1", "S1", MON)
    check(lib.reserve("978-2", "S2") == 1, "Bob is first in the queue")
    check(lib.reserve("978-2", "T1") == 2, "Ms Ito is second")
    lib.give_back("E1", MON + timedelta(days=3))
    check(raises(LibraryError, lambda: lib.lend("E1", "T1", MON)), "Ms Ito jumped the queue")
    lib.lend("E1", "S2", MON + timedelta(days=4))

def test_cannot_reserve_when_on_shelf():
    lib = small_library()
    check(raises(LibraryError, lambda: lib.reserve("978-1", "S1")), "reserved a free book")

def test_overdue_report():
    lib = small_library()
    lib.lend("D1", "S1", MON)
    lib.lend("D2", "T1", MON)
    late = lib.overdue(MON + timedelta(days=20))
    check([loan.member.name for loan in late] == ["Ann"], "only Ann is overdue")

run_tests([test_lend_and_return_on_time, test_fourth_loan_refused, test_late_return_fined,
           test_reservation_queue, test_cannot_reserve_when_on_shelf, test_overdue_report,
           test_returning_frees_a_place])
```

Output:

```text
ok      test_lend_and_return_on_time
ok      test_fourth_loan_refused
ok      test_late_return_fined
ok      test_reservation_queue
ok      test_cannot_reserve_when_on_shelf
ok      test_overdue_report
ok      test_returning_frees_a_place
7 passed, 0 failed
```

These are **integration tests** of a sort: each one exercises `Library` together with the classes it uses, which were tested on their own in steps 1 and 2. If one fails, the unit tests of the smaller classes help decide where the fault is. `test_overdue_report` checks the most interesting polymorphic behaviour: on day 20, Ann's 14-day loan is overdue but Ms Ito's 28-day loan of the same kind of book is not — `Loan` asked each member for its own `loan_days`. The last line of `test_reservation_queue` has no `check`: if the lend raised an exception, the test would stop with an error, which is a failure too.
:::
:::

## Step 4: a day in the library

With every class tested, we can run a whole scenario. The output reads like the librarian's log.

::: example A session {#ex-session}
Set up a library with two copies of *Dune*, one of *Emma* and one of *Kim*, and members Ann and Bob (students) and Ms Ito (staff). On 2 March, Ann borrows *Emma* and *Dune* and Ms Ito borrows *Kim*. Bob reserves *Emma*, and tries to reserve *Dune*. On 21 March, list the overdue books; Ann returns *Emma*; Ms Ito tries to borrow it; Bob does. On 20 April, *Kim* and *Dune* come back.
::: solution
```python
lib = Library()
lib.add_book(Book("978-1", "Dune", "F. Herbert"), ["D1", "D2"])
lib.add_book(Book("978-2", "Emma", "J. Austen"), ["E1"])
lib.add_book(Book("978-3", "Kim", "R. Kipling"), ["K1"])
for m in [Student("S1", "Ann"), Student("S2", "Bob"), Staff("T1", "Ms Ito")]:
    lib.join(m)

day = date(2026, 3, 2)
for barcode, who in [("E1", "S1"), ("D1", "S1"), ("K1", "T1")]:
    loan = lib.lend(barcode, who, day)
    print(f"{day}: {loan.copy.book.title} to {loan.member}, due {loan.due}")

print("Bob joins the queue for Emma at position", lib.reserve("978-2", "S2"))
try:
    lib.reserve("978-1", "S2")
except LibraryError as e:
    print("Refused:", e)

day = date(2026, 3, 21)
print(f"{day}: overdue:", [loan.copy.book.title for loan in lib.overdue(day)])
fine = lib.give_back("E1", day)
print(f"{day}: Emma returned, fine {fine}p")
try:
    lib.lend("E1", "T1", day)
except LibraryError as e:
    print("Refused:", e)
loan = lib.lend("E1", "S2", day)
print(f"{day}: Emma to {loan.member}, due {loan.due}")

day = date(2026, 4, 20)
print(f"{day}: Kim returned, fine {lib.give_back('K1', day)}p")
print(f"{day}: Dune returned, fine {lib.give_back('D1', day)}p")
print("Loans made:", len(lib.history))
```

Output:

```text
2026-03-02: Emma to Ann (student S1), due 2026-03-16
2026-03-02: Dune to Ann (student S1), due 2026-03-16
2026-03-02: Kim to Ms Ito (staff T1), due 2026-03-30
Bob joins the queue for Emma at position 1
Refused: a copy is on the shelf: borrow it instead
2026-03-21: overdue: ['Emma', 'Dune']
2026-03-21: Emma returned, fine 50p
Refused: copy E1 is held for someone else
2026-03-21: Emma to Bob (student S2), due 2026-04-04
2026-04-20: Kim returned, fine 0p
2026-04-20: Dune returned, fine 200p
Loans made: 4
```

Every line can be checked by hand. Bob cannot reserve *Dune* because copy D2 is on the shelf. On 21 March Ann's two loans are 5 days late, and *Emma* costs her $5 \times 10 = 50$p. The returned copy is held for Bob, so Ms Ito is refused — by `Copy.check_out`, deep inside `lend`, with a message that still makes sense to the librarian. *Kim* comes back 21 days late but costs nothing, because Ms Ito is staff. *Dune* is 35 days late: $350$p, capped at $200$p.
:::
:::

## Reviewing the design

A finished program deserves an honest review against the criteria of [[object-oriented-programming/designing-with-classes]]: what works, what does not, and what to change.

**What works well.**

- Each class has one clear job, and every rule in the description is guarded by exactly one class: copy states by `Copy`, limits and loan lengths by `Member` and its subclasses, fines by `Loan`, rules involving several objects by `Library`.
- Adding a kind of member (visitors, say) means writing one subclass; nothing else changes ([[object-oriented-programming/polymorphism#thm-open]]).
- Passing `today` into methods made every test repeatable, and building the system bottom-up meant that each layer was tested before anything depended on it.

**Weaknesses and limitations.**

1. **Unknown ids.** `self._members[member_id]` raises a bare `KeyError` for an unknown member, unlike the clear `LibraryError` for an unknown barcode. A `_member` helper, like `_copy`, would fix it.
2. **Duplicated information.** A member's current loans are stored in two places, `member.loans` and the library's history; the bug in step 3 came from exactly that. An alternative is to store loans only in the library and give `Library` a method that finds a member's current loans; the cost is a search, the gain is that the two can never disagree.
3. **Public lists.** `member.loans` and `lib.history` are public, so outside code could append to them and break the invariants. They should be private, with read-only access.
4. **Slow searches.** `_current_loan` and `overdue` scan the whole history, which grows for ever: $O(n)$ for $n$ loans made since the system started. A dictionary from barcode to current loan would make returns $O(1)$ ([[programming-techniques/efficiency-in-practice]]).
5. **Missing features.** Holds never expire, so a member who never collects a book blocks it for ever; loans cannot be renewed; fines are calculated but nobody records whether they were paid; and everything is lost when the program stops, because nothing is saved to a file. Some of these are the exercises below.

None of these weaknesses needs the design to be thrown away: each is a change to one or two classes. That is perhaps the best test of an object-oriented design — not that it is perfect, but that its imperfections can be fixed one at a time.

::: quiz
The school decides that sixth-formers are students who may borrow 5 copies for 21 days, with the student fine. Which change fits this design best?
- [ ] Add `if member.year >= 12` checks to `Library.lend` and `Loan.__init__`
- [x] Add a class `SixthFormer(Student)` that overrides `max_loans` and `loan_days`
- [ ] Change `Student.max_loans` to return 5
- [ ] Add a new attribute `kind` to `Member` and test it everywhere
::: solution
A sixth-former *is a* student with two different numbers, so a subclass overriding exactly those two methods fits, inherits the student fine, and changes no existing code. The `if` checks and the `kind` attribute reintroduce the conditional chains that polymorphism replaced ([[object-oriented-programming/polymorphism#alg-replace]]). Changing `Student.max_loans` would wrongly change the limit for every student.
:::
:::

::: history
Automated unit tests became part of everyday programming through tools that grew up alongside object-oriented languages. Kent Beck wrote a small testing framework for Smalltalk, and in 1997 he and Erich Gamma wrote JUnit for Java, built around the same idea used in this chapter: each test is a small piece of code that sets up its own objects, runs them and checks the result, and a runner reports which tests passed. JUnit was copied into almost every language; Python's `unittest` module, based on it, became part of the standard library in Python 2.1 in 2001, and the later `pytest` tool made tests as short as plain functions with `assert`. Beck also popularised **test-driven development**, in which the failing test is written *before* the code that makes it pass — the habit recommended in the warning above for every bug you find.
:::

## Where this leads

You have now taken a program from a written description to tested, working code, using classes throughout. The next course, [[software-projects]], wraps the same skills in the full process of a real project: gathering requirements from a client ([[software-projects/requirements-and-analysis]]), planning ([[software-projects/design]]), keeping the code in version control, testing systematically ([[software-projects/testing-strategy]]) and evaluating the result honestly ([[software-projects/evaluation]]) — as in the review above. If you want to keep the library system's data between runs, [[programming-techniques/data-formats]] shows how to save it as JSON or CSV, and [[databases-and-sql]] how a real system would keep it in a database.

::: summary
- Start a project with **analysis and design**: noun and verb analysis, the key distinctions (book versus copy), a class diagram, and a state diagram for any object with states.
- Make programs **testable** by design: pass in values such as `today` instead of reading the clock, and keep classes loosely coupled so each can be tested alone.
- Build **bottom-up**: implement and **unit-test** each class before the classes that depend on it; give each test its own fixture.
- Test normal, **boundary** and erroneous cases, every refusal, and **sequences** of operations; when a bug is found, write a failing test first, then fix it and keep the test.
- Use each OOP idea where it fits: encapsulation for each class's rules, an abstract base class and subclasses for kinds that behave differently, composition and delegation to assemble the whole.
- The commonest bug in object-oriented programs is **two objects that must agree and a method that updates only one**; avoid duplicated information or update both sides in one method.
- **Review** the finished design honestly: list weaknesses and missing features, and check that each fix touches only one or two classes.
:::

## Exercises

::: exercise Fines by hand {level=1 check="80"}
A student borrows a copy on Monday 2 March 2026 and returns it on Tuesday 24 March. On what date was it due, how many days late is it, and what is the fine in pence? (Enter the fine.)
::: solution
Due $2 + 14 = 16$ March. Returned on the 24th: $24 - 16 = 8$ days late. Fine $8 \times 10 = 80$p, below the $200$p cap. In code, `Loan(copy, Student("S1", "Ann"), date(2026, 3, 2)).fine(date(2026, 3, 24))` returns `80`.
:::
:::

::: exercise Which calls fail? {level=1}
A new copy `c` and members `ann` and `bob` go through this sequence. Which calls raise `LibraryError`, and what is the copy's status at the end? `c.check_in()`; `c.check_out(ann)`; `c.hold_for(bob)`; `c.check_in()`; `c.hold_for(bob)`; `c.check_out(ann)`; `c.check_out(bob)`.
::: solution
1. `check_in()` fails: the copy is not on loan. 2. `check_out(ann)` succeeds: on loan. 3. `hold_for(bob)` fails: only an available copy can be held. 4. `check_in()` succeeds: available. 5. `hold_for(bob)` succeeds: on hold for Bob. 6. `check_out(ann)` fails: held for someone else. 7. `check_out(bob)` succeeds. Final status: **on loan** (to Bob), with no hold. Each failed call left the copy unchanged, because every method checks before it changes anything.
:::
:::

::: exercise A test plan {level=1}
Write a test plan for `Loan.fine` for a **student** loan due on 16 March: give at least six return dates, classified as normal, boundary or erroneous, with the expected fine for each.
::: solution
| return date | kind | expected fine |
|---|---|---|
| 10 March | normal (early) | 0 |
| 16 March | boundary (due date) | 0 |
| 17 March | boundary (first late day) | 10 |
| 26 March | normal (10 days late) | 100 |
| 4 April | boundary (19 days late, just under the cap) | 190 |
| 5 April | boundary (20 days late, exactly the cap) | 200 |
| 6 April | boundary (just over the cap) | 200 |
| 1 March | erroneous (before the loan started) | 0 — the method treats it as not late; a stricter design might refuse it |

The erroneous case shows a question the description does not answer; tests often reveal such gaps, which should be taken back to the client.
:::
:::

::: exercise Renewals {level=2 check="20"}
Add a method `renew(barcode, today)` to the library that extends a loan by the member's loan length from its current due date, unless the loan is already overdue or someone is waiting for the book. Ann borrows *Dune* and *Emma* on 2 March; she renews *Dune* on 10 March; Bob reserves *Emma*; Ann tries to renew *Emma* on 10 March and *Dune* on 1 April; then she returns *Dune* on 1 April. What is the new due date of *Dune*, which renewals are refused, and what is the fine? (Enter the fine in pence.)
::: solution
The solution is written as a subclass so that it can run after the code above; in the real program the method would simply be added to `Library`.

```python
class RenewingLibrary(Library):
    def renew(self, barcode, today):
        copy = self._copy(barcode)
        loan = self._current_loan(copy)
        if loan.days_late(today) > 0:
            raise LibraryError("overdue loans cannot be renewed")
        if self._queues.get(copy.book.isbn):
            raise LibraryError("someone is waiting for this book")
        loan.due = loan.due + timedelta(days=loan.member.loan_days())
        return loan.due

lib = RenewingLibrary()
lib.add_book(Book("978-1", "Dune", "F. Herbert"), ["D1"])
lib.add_book(Book("978-2", "Emma", "J. Austen"), ["E1"])
lib.join(Student("S1", "Ann"))
lib.join(Student("S2", "Bob"))
lib.lend("D1", "S1", date(2026, 3, 2))
lib.lend("E1", "S1", date(2026, 3, 2))
print(lib.renew("D1", date(2026, 3, 10)))
lib.reserve("978-2", "S2")
for barcode, day in [("E1", date(2026, 3, 10)), ("D1", date(2026, 4, 1))]:
    try:
        lib.renew(barcode, day)
    except LibraryError as e:
        print("Refused:", e)
print(lib.give_back("D1", date(2026, 4, 1)))
```

Output:

```text
2026-03-30
Refused: someone is waiting for this book
Refused: overdue loans cannot be renewed
20
```

*Dune* was due 16 March and is renewed to 30 March. *Emma* cannot be renewed because Bob is waiting. On 1 April *Dune* is 2 days overdue, so it cannot be renewed, and returning it costs $2 \times 10 = 20$p. Notice that `renew` changes `loan.due` from outside `Loan`; a cleaner design would give `Loan` a method `extend(days)`.
:::
:::

::: exercise Find the bug {level=2}
This program shows a flaw in `Library.reserve`. Explain what is wrong, write a test that fails because of it, and fix `reserve`.

```python
lib = Library()
lib.add_book(Book("978-2", "Emma", "J. Austen"), ["E1"])
lib.join(Student("S1", "Ann"))
lib.lend("E1", "S1", date(2026, 3, 2))
print(lib.reserve("978-2", "S1"))
lib.give_back("E1", date(2026, 3, 5))
print(lib._copies["E1"].status, lib._copies["E1"].held_for.name)
```
::: solution
Output:

```text
1
on hold Ann
```

Ann reserved a book she already has on loan, so when she returned it, it was held **for her** — nobody else could borrow it. (Ann could also reserve the same book twice and occupy two places in the queue.) The test:

```python
def test_cannot_reserve_own_loan():
    lib = small_library()
    lib.lend("E1", "S1", MON)
    check(raises(LibraryError, lambda: lib.reserve("978-2", "S1")),
          "reserved a book she already has")
```

The fix adds two checks at the start of `reserve`, after finding the member:

```python
        if any(loan.copy.book.isbn == isbn for loan in member.loans):
            raise LibraryError(f"{member.name} already has a copy of this book")
        if member in self._queues.get(isbn, []):
            raise LibraryError(f"{member.name} is already in the queue")
```

The test fails before the fix and passes after it; keep it in the test suite.
:::
:::

::: exercise A new kind of member {level=2 check="80"}
Visitors from the local primary school may borrow 1 copy for 7 days, with a fine of 20p a day (capped as usual). Write the class `Visitor`. A visitor borrows a copy on 2 March and it is checked on 13 March: what is the due date and the fine? Which existing classes had to change? (Enter the fine in pence.)
::: solution
```python
class Visitor(Member):
    def max_loans(self):
        return 1

    def loan_days(self):
        return 7

    def fine_per_day(self):
        return 20

v = Visitor("V1", "Dr Rao")
loan = Loan(Copy("C1", Book("978-0", "Kim", "R. Kipling")), v, date(2026, 3, 2))
print(v, loan.due, loan.fine(date(2026, 3, 13)), v.can_borrow())
```

Output:

```text
Dr Rao (visitor V1) 2026-03-09 80 True
```

Due 9 March; on the 13th it is 4 days late: $4 \times 20 = 80$p. No existing class changed: `Loan`, `Library` and `Member.__str__` all work with the new class through polymorphism. If `Visitor` had forgotten `loan_days`, creating `Visitor("V1", …)` would have raised `TypeError` at once, thanks to the abstract base class.
:::
:::

::: exercise Holds that expire {level=3}
If a member does not collect a held copy within 3 days, the hold should pass to the next member in the queue, or the copy should go back on the shelf if the queue is empty. Design and implement this: which classes change, what new data is needed, and where? Test it with one copy of *Emma*, lent to Ann; Bob and Cara reserve it; Ann returns it on 9 March; call `expire_holds` on 12, 13 and 17 March.
::: solution
Design: the date a hold began must be stored. It could be an attribute of `Copy`, but `Library` decides when to hold and when to expire, so we keep a private dictionary `_hold_dates` (barcode → date) in `Library`. `Copy` needs one new transition, on hold → available, so it gains a method `release_hold()`. `give_back` and `expire_holds` both need "offer this copy to the next in the queue", so that becomes a helper `_offer`. The changes:

```python
# in class Copy
    def release_hold(self):
        if self._status != Copy.ON_HOLD:
            raise LibraryError(f"copy {self.barcode} is not on hold")
        self._status = Copy.AVAILABLE
        self._held_for = None

# in class Library
    HOLD_DAYS = 3

    # in __init__, add:   self._hold_dates = {}

    def _offer(self, copy, today):
        queue = self._queues.get(copy.book.isbn)
        if queue:
            copy.hold_for(queue.popleft())
            self._hold_dates[copy.barcode] = today

    def give_back(self, barcode, today):
        copy = self._copy(barcode)
        loan = self._current_loan(copy)
        copy.check_in()
        loan.returned = today
        loan.member.loans.remove(loan)
        self._offer(copy, today)
        return loan.fine(today)

    def expire_holds(self, today):
        expired = []
        for barcode, since in list(self._hold_dates.items()):
            copy = self._copies[barcode]
            if copy.status == Copy.ON_HOLD and (today - since).days > Library.HOLD_DAYS:
                expired.append(copy.held_for.name)
                copy.release_hold()
                del self._hold_dates[barcode]
                self._offer(copy, today)
        return expired
```

A test session (Ann borrows *Emma* on 2 March; Bob and Cara reserve it; it is returned on 9 March), printing what `expire_holds` returns and who the copy is held for, gave:

```text
[] Bob
['Bob'] Cara
['Cara'] available
```

On 12 March the hold is 3 days old and still valid. On the 13th it is 4 days old: Bob's hold expires and passes to Cara, starting a new 3-day period. On the 17th Cara's expires too and, with the queue empty, the copy returns to the shelf. `list(self._hold_dates.items())` makes a copy of the items because the loop changes the dictionary. A real system would also tell Bob his hold had lapsed.
:::
:::

::: exercise Saving the catalogue {level=3}
Everything is lost when the program stops. Add to the library a method `catalogue_json()` that returns the books and copies as a JSON string, and a class method `from_catalogue_json(text)` that builds a new library from such a string ([[programming-techniques/data-formats]]). Check that saving and reloading gives the same catalogue and that copies of one book share **one** `Book` object after reloading. Why is saving members and loans harder?
::: solution
```python
import json

class SavingLibrary(Library):
    def catalogue_json(self):
        data = {"books": [], "copies": []}
        for book in self._books.values():
            data["books"].append({"isbn": book.isbn, "title": book.title,
                                  "author": book.author})
        for copy in self._copies.values():
            data["copies"].append({"barcode": copy.barcode, "isbn": copy.book.isbn})
        return json.dumps(data, indent=1)

    @classmethod
    def from_catalogue_json(cls, text):
        data = json.loads(text)
        lib = cls()
        for b in data["books"]:
            barcodes = [c["barcode"] for c in data["copies"] if c["isbn"] == b["isbn"]]
            lib.add_book(Book(b["isbn"], b["title"], b["author"]), barcodes)
        return lib

lib = SavingLibrary()
lib.add_book(Book("978-1", "Dune", "F. Herbert"), ["D1", "D2"])
lib.add_book(Book("978-2", "Emma", "J. Austen"), ["E1"])
text = lib.catalogue_json()
copy_of = SavingLibrary.from_catalogue_json(text)
print(len(json.loads(text)["books"]), len(copy_of._copies))
print(copy_of._copies["D2"].book.title, copy_of._copies["D2"].book is copy_of._copies["D1"].book)
print(copy_of.catalogue_json() == text)
```

Output:

```text
2 3
Dune True
True
```

(The test reads the private `_copies` to check the result, which is acceptable in a test of the class's own behaviour.) JSON holds only strings, numbers, lists and dictionaries, not references between objects, so each copy is saved with its book's **ISBN** instead of the `Book` object, and reloading looks the book up again — which is why D1 and D2 share one `Book` after loading. Members and loans are harder because there are more references to turn into ids and back (a loan refers to a copy and a member; a member's list of loans and the library's history refer to the same loan objects; queues refer to members; holds to members), and dates must be converted to and from text. Restoring them in the right order, so that every id can be found, is a real design task — and the reason real systems keep such data in a database ([[databases-and-sql]]).
:::
:::
