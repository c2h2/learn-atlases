学校图书管理员一直用卡片索引和铅笔管理借阅，她问你能不能编写一个更好的系统。一番交谈之后，你记下了她的需求：

> *图书馆把书借给读者，读者要么是学生，要么是教职工。每种书有 ISBN、书名和作者，同一种书图书馆可能有几册，每册有自己的条形码。学生一次最多可借3册，期限14天；教职工最多可借6册，期限28天。学生还书迟了，每迟一天罚10便士，但每次借阅的罚款绝不超过2英镑；教职工不罚款。如果一种书的每一册都已借出，读者可以预约，预约同一种书的读者排成队列。被预约的书有一册归还时，就为队列中的第一位读者预留，其他任何人都不能借走它。管理员需要一份逾期借阅的清单。*

这一章从头到尾构建这个系统，用到本课程的全部内容。我们将分析这段描述并设计各个类（[[object-oriented-programming/designing-with-classes]]），然后**每次实现一个类，测试通过之后再往下做**，使每个新的层次都建立在我们已经信任的部分之上。在这个过程中，你将看到封装守护着各条规则，继承和多态用于两种读者，组合把系统连成一体，还有一个测试抓住了一个真实的错误。本章最后回顾完成的程序：它哪里做得好，哪里做得不好，接下来该改什么。

关于代码的说明：每一步都把新的类添加到同一个文件 `library.py` 中，每一步的测试也接着写在这个文件里（在真实的项目中，它们会放在单独的 `test_library.py` 中）。每段代码都接续前面的代码。

## 第0步：分析与设计

我们对描述进行名词与动词分析（[[object-oriented-programming/designing-with-classes#alg-nouns]]）。

| 名词 | 决定 |
|---|---|
| 图书馆 | 类 `Library`：保存一切，并提供管理员使用的各种操作 |
| 读者、学生、教职工 | 抽象类 `Member`，子类为 `Student` 和 `Staff`——这是真正的“是一个”，而且**行为不同**（册数上限、借期、罚款） |
| 书；ISBN、书名、作者 | 类 `Book`，有三个属性 |
| 册；条形码 | 类 `Copy`：每一册有自己的状态（在架、已借出、已预留） |
| 借阅；应还日期、罚款 | 类 `Loan`：把一册书和一位读者联系起来，并带有日期；罚款是**计算**出来的 |
| 队列 | `Library` 的一个属性：每种被预约的书有一个读者队列 |
| 管理员 | 在系统之外 |

动词给出了各种操作：*借出*、*归还*（我们称之为 `give_back`，因为 `return` 是 Python 的关键字）、*预约*、*预留*、*列出逾期借阅*、*计算罚款*。

有两个设计决定，值得在编写任何代码之前明确地写出来。

1. **书与册的区别。** 描述小心地区分了*书*（目录中的一个书目）和*册*（带有条形码的实物）。借出的是册；预约的是书——你预约的是“下一册归还的《爱玛》”，而不是某一特定的册。把这个区别弄错，是这个问题的设计中最常见的缺陷。
2. **日期由外面传入。** 每个依赖日期的方法都接收参数 `today`，而不去询问计算机的时钟。这使程序**可测试**：测试可以说“假设今天是3月21日”，而且每次运行都得到相同的答案。

类图如下：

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
+-----------+  |   day    |    每个 Loan 对应 1 个 Copy
   * |         +----------+    和 1 个 Member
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

图书馆由它的各册书组合而成，并聚合了它的读者和借阅记录。每一册引用它所属的书；每条借阅记录引用一册书和一位读者。`Member` 是抽象的，它的两个子类重写那三个有差别的方法。

一册书的“一生”是一个小小的状态机，先把它画出来，我们就能确切地知道 `Copy` 需要哪些方法，哪些调用必须拒绝。

::: widget fsm
states: 可借=在书架上; 已借出=在读者手中; 已预留=为某位读者留着
start: 可借
transitions: 可借,借出,已借出; 已借出,归还,可借; 可借,预留,已预留; 已预留,借出,已借出
caption: 一个 Copy 的各个状态，以及使它在状态之间转移的方法调用：借出（check_out）、归还（check_in）和预留（hold_for）。被预约的一册归还时，图书馆先调用归还，紧接着调用预留。试试连续按两次“借出”，或者对已借出的一册按“预留”：没有对应的箭头，所以 Copy 类必须引发异常，并保持原来的状态。
:::

实现过程遵循同一个计划，对每个类重复一遍。

::: algorithm 逐个类地构建程序 {#alg-build}
```text
1. 给各个类排序，使每个类都排在它所使用的类之后
   （对依赖关系进行拓扑排序）。
2. FOR EACH 类 IN 这个顺序
       a. 写下它的不变量，以及它的方法必须执行的规则。
       b. 编写这个类：先在 __init__ 中写属性，然后每次写一个方法，
          每个方法都在改变任何东西之前检查输入。
       c. 编写单元测试：正常情况、边界情况和每一种拒绝，
          每个测试都建立自己的对象。
       d. 运行到目前为止写过的全部测试；不全部通过就不往下做。
   ENDFOR
3. 运行一个完整的情景（一次“会话”），并用手工检查输出的每一行。
4. 回顾设计，列出它的弱点。
```
:::

对图书馆来说，顺序是 `Book`、`Copy`，然后是 `Member` 及其子类，再是 `Loan`，最后是使用其他所有类的 `Library`。

## 第1步：书与册

`Book` 除了输出自己以外没有别的行为。`Copy` 守护着上面的状态机：每个方法都在改变任何东西**之前**检查这个转移是否允许，不允许就引发 `LibraryError`。与[[object-oriented-programming/inheritance#ex-exceptions]]一样，程序自己的所有错误都继承自 `LibraryError`，这样用户界面就能在一个地方把它们全部捕获。

```python
from datetime import date, timedelta

class LibraryError(Exception):
    """图书馆报告的所有问题的基类。"""

class Book:
    """目录中的一个书目。图书馆可能有好几册。"""

    def __init__(self, isbn, title, author):
        self.isbn = isbn
        self.title = title
        self.author = author

    def __str__(self):
        return f"{self.author}《{self.title}》"

class Copy:
    """一本书的一册实物，由条形码标识。"""
    AVAILABLE, ON_LOAN, ON_HOLD = "可借", "已借出", "已预留"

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
            raise LibraryError(f"{self.barcode} 这一册已经借出")
        if self._status == Copy.ON_HOLD and self._held_for is not member:
            raise LibraryError(f"{self.barcode} 这一册已为别人预留")
        self._status = Copy.ON_LOAN
        self._held_for = None

    def check_in(self):
        if self._status != Copy.ON_LOAN:
            raise LibraryError(f"{self.barcode} 这一册没有借出")
        self._status = Copy.AVAILABLE

    def hold_for(self, member):
        if self._status != Copy.AVAILABLE:
            raise LibraryError(f"{self.barcode} 这一册不能预留")
        self._status = Copy.ON_HOLD
        self._held_for = member
```

状态存放在私有属性中，并通过只读特性公开，所以 `Copy` 外面的任何代码都不能在一册书借出期间把它设成“可借”（[[object-oriented-programming/encapsulation]]）。不变量是：*状态是三个值之一，并且当且仅当状态为 `ON_HOLD` 时，`_held_for` 是一位读者*。每个方法都保持它，所以由[[object-oriented-programming/encapsulation#thm-invariant]]，它始终成立。三个状态名是类属性，所以像 `Copy.ON_LAON` 这样的拼写错误会立刻引发 `AttributeError`，而不会成为无声的错误。

### 测试最初的几个类

**单元测试**单独检查程序的一个小单元——在这里是一个类——办法是用选定的输入运行它，并把结果与预期的结果比较（[[programming-techniques/testing-and-validation]]）。我们可以使用 `unittest` 模块或 `pytest`；为了让每一行都看得见，我们自己编写三个小小的辅助函数。

::: definition 单元测试与测试夹具 {#def-unit-test}
**单元测试**是一项小型的自动检查，它检验程序的一个单元（函数、方法或类）在某一种情况下的行为是否符合规定；测试通过还是失败，不需要由人来判断输出。**测试夹具**是一个测试开始时所需要的一组对象，每个测试都重新建立一套，使各个测试不会互相影响。
:::

::: example 测试 `Copy` {#ex-test-copy}
编写测试，检查：新的一册是可借的；它可以借出和归还；它不能借出两次；预留的一册只能由为其预留的那位读者借走；没有借出的一册不能归还。
::: solution
```python
def check(condition, message):
    if not condition:
        raise AssertionError(message)

def raises(error, action):
    """如果调用 action() 会引发给定种类的异常，则为 True。"""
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
            print("通过", test.__name__)
        except AssertionError as e:
            failed += 1
            print("失败", test.__name__, "-", e)
    print(f"{len(tests) - failed}个通过，{failed}个失败")

def test_new_copy_is_available():
    c = Copy("C1", Book("978-0", "吉姆", "吉卜林"))
    check(c.status == Copy.AVAILABLE, "新的一册应当可借")

def test_check_out_and_in():
    c = Copy("C1", Book("978-0", "吉姆", "吉卜林"))
    c.check_out("ann")
    check(c.status == Copy.ON_LOAN, "应当已借出")
    c.check_in()
    check(c.status == Copy.AVAILABLE, "应当已归还")

def test_cannot_lend_twice():
    c = Copy("C1", Book("978-0", "吉姆", "吉卜林"))
    c.check_out("ann")
    check(raises(LibraryError, lambda: c.check_out("bob")), "借出了两次")

def test_hold_only_for_that_member():
    c = Copy("C1", Book("978-0", "吉姆", "吉卜林"))
    c.hold_for("ann")
    check(raises(LibraryError, lambda: c.check_out("bob")), "bob 拿走了为 ann 预留的书")
    c.check_out("ann")
    check(c.status == Copy.ON_LOAN and c.held_for is None, "书应当在 ann 手中")

def test_cannot_return_available_copy():
    c = Copy("C1", Book("978-0", "吉姆", "吉卜林"))
    check(raises(LibraryError, c.check_in), "归还了没有借出的一册")

run_tests([test_new_copy_is_available, test_check_out_and_in, test_cannot_lend_twice,
           test_hold_only_for_that_member, test_cannot_return_available_copy])
```

输出：

```text
通过 test_new_copy_is_available
通过 test_check_out_and_in
通过 test_cannot_lend_twice
通过 test_hold_only_for_that_member
通过 test_cannot_return_available_copy
5个通过，0个失败
```

每个测试都建立自己的夹具——全新的一册——所以测试运行的先后顺序无关紧要。五个测试中有三个检查某件事会**失败**：测试拒绝的情况与测试正常的情况同样重要，因为正是这些拒绝使数据保持有效。`raises` 把要执行的动作作为函数接收（一个 `lambda`，或者不带括号的方法本身），这样它就能在 `try` 里面调用这个动作（[[programming-techniques/higher-order-functions]]）。

请注意，这些测试传入的是普通字符串 `"ann"` 和 `"bob"`，而真正的程序传入的是 `Member` 对象。`Copy` 只是保存这位读者，并用 `is` 进行比较，所以任何对象都行——鸭子类型使得 `Member` 还不存在时，`Copy` 就可以测试了。能够像这样单独测试一个类，是**低耦合**的标志。
:::
:::

## 第2步：读者与借阅记录

学生和教职工有三点不同：可以借多少册、可以借多久，以及每天的罚款。其他都一样。这正是继承和多态的用武之地（[[object-oriented-programming/polymorphism]]）：抽象的 `Member` 声明这三个方法，并实现所有共同的部分；每个子类提供自己的答案。`Loan` 从不询问遇到的是哪种读者，它只管调用 `member.loan_days()`。

```python
from abc import ABC, abstractmethod

class Member(ABC):
    def __init__(self, member_id, name):
        self.member_id = member_id
        self.name = name
        self.loans = []                 # 当前的 Loan 对象

    @abstractmethod
    def max_loans(self):
        """读者一次最多可以借多少册。"""

    @abstractmethod
    def loan_days(self):
        """每次借阅的期限有多少天。"""

    def fine_per_day(self):
        return 10                       # 便士

    def can_borrow(self):
        return len(self.loans) < self.max_loans()

    def __str__(self):
        return f"{self.name}（{type(self).__name__.lower()} {self.member_id}）"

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
        return 0                        # 对教职工只提醒，不罚款

class Loan:
    MAX_FINE = 200                      # 每次借阅的罚款上限，单位为便士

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

一些细节：

- `fine_per_day` **不是**抽象方法：$10$ 便士是合理的默认值，`Student` 继承它，`Staff` 重写它。`max_loans` 和 `loan_days` 没有合理的默认值，所以它们是抽象的；如果一种新的读者忘了编写其中一个，就连创建都创建不了。
- `can_borrow` 只在 `Member` 中写了一次，它调用 `self.max_loans()`——分派到子类（[[object-oriented-programming/inheritance#thm-override]]）。
- `Loan` 用 Python 的 `datetime` 模块中的 `timedelta` 算出应还日期，这个模块知道每个月有多少天。如果书已归还，`days_late` 使用归还日期，否则使用 `today`。
- 罚款是以**便士**为单位的整数，绝不用浮点数（[[object-oriented-programming/attributes-and-methods]]）。

### 选择测试数据

罚款正是那种错误容易藏在边缘处的规则：应还日当天、过后一天，以及上限开始起作用的地方。好的测试计划包括**正常**数据、**边界**数据和**错误**数据（[[programming-techniques/testing-and-validation]]）。

::: example 罚款的边界测试 {#ex-test-fines}
一名学生在2026年3月2日（星期一）借了一册书。编写测试，检查两种读者的应还日期、应还日当天归还、迟一天归还、远远超过上限时归还、教职工的罚款，以及借阅册数的上限。
::: solution
```python
def make_loan(member, start=date(2026, 3, 2)):
    return Loan(Copy("C1", Book("978-0", "吉姆", "吉卜林")), member, start)

def test_due_dates():
    check(make_loan(Student("S1", "Ann")).due == date(2026, 3, 16), "学生：14天")
    check(make_loan(Staff("T1", "Obi老师")).due == date(2026, 3, 30), "教职工：28天")

def test_no_fine_on_due_date():
    loan = make_loan(Student("S1", "Ann"))
    check(loan.fine(date(2026, 3, 16)) == 0, "在应还日当天归还")

def test_one_day_late():
    loan = make_loan(Student("S1", "Ann"))
    check(loan.fine(date(2026, 3, 17)) == 10, "迟一天罚10便士")

def test_fine_is_capped():
    loan = make_loan(Student("S1", "Ann"))
    check(loan.fine(date(2026, 4, 5)) == 200, "迟20天：以200便士为上限")
    check(loan.fine(date(2026, 12, 25)) == 200, "迟了很久：仍是200便士")

def test_staff_pay_no_fines():
    loan = make_loan(Staff("T1", "Obi老师"))
    check(loan.days_late(date(2026, 4, 9)) == 10, "迟了十天")
    check(loan.fine(date(2026, 4, 9)) == 0, "但没有罚款")

def test_loan_limits():
    ann = Student("S1", "Ann")
    ann.loans = ["x", "y"]
    check(ann.can_borrow(), "已借2册：可以再借")
    ann.loans.append("z")
    check(not ann.can_borrow(), "已借3册：不能再借")

run_tests([test_due_dates, test_no_fine_on_due_date, test_one_day_late,
           test_fine_is_capped, test_staff_pay_no_fines, test_loan_limits])
```

输出：

```text
通过 test_due_dates
通过 test_no_fine_on_due_date
通过 test_one_day_late
通过 test_fine_is_capped
通过 test_staff_pay_no_fines
通过 test_loan_limits
6个通过，0个失败
```

这些边界是有意挑选的。应还日是3月16日：16日归还不用付钱，17日归还罚 $10$ 便士——所以，像把 `>` 写成 `>=` 这样的“差一”错误会被抓住。迟二十天*恰好*是 $200$ 便士，即上限开始起作用的地方；12月25日则远远超过它，用来检查上限确实有效。教职工的测试检查了教职工的借阅*可以*逾期（天数照样计算），而罚款为零，这就把“没有逾期”与“逾期但不罚款”区分开来。`test_loan_limits` 检查了上限的两侧：已借两册可以再借，已借三册就不行。
:::
:::

::: quiz
如果 `days_late` 有个错误，把 `(end - self.due).days` 写成了 `(end - self.start).days`，下面哪一个测试能抓住它？
- [ ] `test_due_dates`
- [x] `test_no_fine_on_due_date`
- [ ] `test_loan_limits`
- [ ] 都不能
::: solution
有了这个错误，学生在应还日当天归还，会被算作“迟了” $14$ 天，罚款 $140$ 便士，所以 `test_no_fine_on_due_date` 失败（另外几个测试也会失败）。`test_due_dates` 只检查 `due` 属性，它的计算是正确的；而 `test_loan_limits` 根本没有用到日期。好的测试足够具体，某个测试一失败，就能指出错误在哪里。
:::
:::

## 第3步：图书馆

`Library` 把各个部分合在一起。它是管理员的界面唯一打交道的类，所以**涉及多个对象的规则**就放在这里：读者不能超过自己的册数上限；归还的一册要留给队列中的第一位读者；只有当书架上一册都没有时，才能预约一种书。每条规则都在改变任何东西之前检查。

```python
from collections import deque

class Library:
    def __init__(self):
        self._books = {}                # isbn -> Book
        self._copies = {}               # 条形码 -> Copy
        self._members = {}              # 读者编号 -> Member
        self._queues = {}               # isbn -> 由等待的 Member 组成的 deque
        self.history = []               # 有史以来的每个 Loan

    def add_book(self, book, barcodes):
        self._books[book.isbn] = book
        for code in barcodes:
            self._copies[code] = Copy(code, book)

    def join(self, member):
        self._members[member.member_id] = member

    def _copy(self, barcode):
        if barcode not in self._copies:
            raise LibraryError(f"没有条形码为 {barcode} 的书")
        return self._copies[barcode]

    def lend(self, barcode, member_id, today):
        copy = self._copy(barcode)
        member = self._members[member_id]
        if not member.can_borrow():
            raise LibraryError(f"{member.name} 已经借了{member.max_loans()}册")
        copy.check_out(member)          # 如果这一册不能借给他，就引发异常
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
        raise LibraryError(f"{copy.barcode} 这一册没有借出")

    def reserve(self, isbn, member_id):
        member = self._members[member_id]
        if any(c.status == Copy.AVAILABLE for c in self._copies.values()
               if c.book.isbn == isbn):
            raise LibraryError("书架上还有一册：请直接借阅")
        self._queues.setdefault(isbn, deque()).append(member)
        return len(self._queues[isbn])

    def overdue(self, today):
        return [loan for loan in self.history
                if loan.returned is None and loan.days_late(today) > 0]
```

图书馆**组合**了它的各册书——它在 `add_book` 中创建它们——并把一切都保存在私有字典中，分别以 ISBN、条形码和读者编号为键，所以按条形码找到一册书只需一步（[[data-structures/hash-tables]]）。它尽可能地**委托**：`copy.check_out` 执行这一册自己的规则，`member.can_borrow` 执行读者的规则，`loan.fine` 执行借阅的规则。`lend` 自己只增加那条同时需要两个对象的规则。辅助方法 `_copy` 和 `_current_loan` 以下划线开头：它们是实现的一部分，而不是接口的一部分。

每种书的预约是一个先进先出的**队列**（[[data-structures/queues]]），保存在 `collections.deque` 中，使取出第一位读者的操作很快。下面是《爱玛》的队列随着读者预约和书归还而变化的情形：

::: widget stackqueue
kind: queue
capacity: 5
ops: enqueue Bob; enqueue Ito; enqueue Cara; dequeue; enqueue Dev; dequeue; peek
caption: 一种书的预约队列。Bob、Ito老师和 Cara 按这个顺序预约；有一册归还时，图书馆让 Bob 出队，并为他预留这一册。Dev 排到队尾；下一册归还的书留给Ito老师。谁也不能插队，因为唯一的入口在队尾，唯一的出口在队首。
:::

### 一个发现了错误的测试

为本章编写的第一版 `give_back`，并没有 `loan.member.loans.remove(loan)` 这一行。到那时为止写的所有测试都通过了，演示看起来也正常。后来增加了一个测试，针对的是其他测试都漏掉的一种情景：一名借了三册书的学生归还一册，再借另一册。

```python
def small_library():
    lib = Library()
    lib.add_book(Book("978-1", "沙丘", "赫伯特"), ["D1", "D2"])
    lib.add_book(Book("978-2", "爱玛", "奥斯丁"), ["E1"])
    lib.join(Student("S1", "Ann"))
    lib.join(Student("S2", "Bob"))
    lib.join(Staff("T1", "Ito老师"))
    return lib

MON = date(2026, 3, 2)

def test_returning_frees_a_place():
    lib = small_library()
    lib.add_book(Book("978-3", "吉姆", "吉卜林"), ["K1"])
    for code in ["D1", "D2", "E1"]:
        lib.lend(code, "S1", MON)
    lib.give_back("D2", MON + timedelta(days=1))
    check(raises(LibraryError, lambda: lib.lend("K1", "S1", MON)) is False,
          "Ann 还了一册，却仍然不能借书")
```

对第一版代码运行它，得到：

```text
失败 test_returning_frees_a_place - Ann 还了一册，却仍然不能借书
0个通过，1个失败
```

这一册已经登记归还，借阅记录也标记为已归还，但这条借阅记录仍然在 Ann 的当前借阅列表中，所以 `can_borrow` 数出来的仍是三册。两个对象——图书馆的历史记录和读者的列表——各自记录了同一事实的一部分，而 `give_back` 只更新了其中一个。加上那一行就改正了错误，现在测试能通过了。改正它的过程遵循了一套值得用于每个错误的固定做法。

::: algorithm 借助测试改正错误 {#alg-bugfix}
```text
1. 编写一个能重现错误的测试，并运行它：它必须失败。
   （如果它通过了，说明这个测试还没有抓住错误。）
2. 找出原因，用这个失败的测试快速检验每个想法。
3. 作出能消除这个原因的最小改动。
4. 运行新的测试：现在它必须通过。
5. 运行全部测试：这次改动不能弄坏别的东西。
6. 把新的测试永远保留在测试集中。
```
:::

这是面向对象程序中典型的错误：**两个对象必须一致，而一个方法只更新了其中一个**。设计上的教训是：尽量减少这种重复的信息，并在同一个方法中更新两边，就像[[object-oriented-programming/designing-with-classes]]的习题中 `Course.enrol` 所做的那样。

::: warning 只测试你想到的情况
上面的每个测试，都是由已经对程序的用法有了一幅图景的人编写的，而错误恰恰就藏在这幅图景的空白处。测试通过，说明你测试过的情况能正常工作；它不能说明没有错误。好的习惯会有帮助：对每条规则，测试它的边界两侧；测试每一种拒绝；测试操作的**序列**（借出、归还、再借出），而不只是单个调用；每当发现一个错误，先编写一个因它而失败的测试，再改正错误，并永远保留这个测试，使这个错误绝不可能悄悄地卷土重来。
:::

::: example 测试图书馆 {#ex-test-library}
使用上面的夹具 `small_library()`，测试：借出并按时归还；学生的册数上限（以及教职工可以借得更多）；迟还的罚款；预约队列；书架上还有书时拒绝预约；逾期清单。
::: solution
```python
def test_lend_and_return_on_time():
    lib = small_library()
    lib.lend("D1", "S1", MON)
    check(lib.give_back("D1", MON + timedelta(days=10)) == 0, "按时归还：不罚款")

def test_fourth_loan_refused():
    lib = small_library()
    lib.add_book(Book("978-3", "吉姆", "吉卜林"), ["K1", "K2"])
    for code in ["D1", "D2", "E1"]:
        lib.lend(code, "S1", MON)
    check(raises(LibraryError, lambda: lib.lend("K1", "S1", MON)), "允许借了第4册")
    lib.lend("K1", "T1", MON)            # 教职工可以借得更多

def test_late_return_fined():
    lib = small_library()
    lib.lend("E1", "S2", MON)
    check(lib.give_back("E1", MON + timedelta(days=19)) == 50, "迟5天：50便士")

def test_reservation_queue():
    lib = small_library()
    lib.lend("E1", "S1", MON)
    check(lib.reserve("978-2", "S2") == 1, "Bob 排在队列第一位")
    check(lib.reserve("978-2", "T1") == 2, "Ito老师排在第二位")
    lib.give_back("E1", MON + timedelta(days=3))
    check(raises(LibraryError, lambda: lib.lend("E1", "T1", MON)), "Ito老师插队了")
    lib.lend("E1", "S2", MON + timedelta(days=4))

def test_cannot_reserve_when_on_shelf():
    lib = small_library()
    check(raises(LibraryError, lambda: lib.reserve("978-1", "S1")), "预约了在架的书")

def test_overdue_report():
    lib = small_library()
    lib.lend("D1", "S1", MON)
    lib.lend("D2", "T1", MON)
    late = lib.overdue(MON + timedelta(days=20))
    check([loan.member.name for loan in late] == ["Ann"], "只有 Ann 逾期")

run_tests([test_lend_and_return_on_time, test_fourth_loan_refused, test_late_return_fined,
           test_reservation_queue, test_cannot_reserve_when_on_shelf, test_overdue_report,
           test_returning_frees_a_place])
```

输出：

```text
通过 test_lend_and_return_on_time
通过 test_fourth_loan_refused
通过 test_late_return_fined
通过 test_reservation_queue
通过 test_cannot_reserve_when_on_shelf
通过 test_overdue_report
通过 test_returning_frees_a_place
7个通过，0个失败
```

这些可以算是**集成测试**：每一个都把 `Library` 与它所使用的类放在一起检验，而那些类已经在第1步和第2步中单独测试过了。如果某个测试失败，较小的类的单元测试有助于判断毛病出在哪里。`test_overdue_report` 检查了最有意思的多态行为：到第20天，Ann 的14天借阅已经逾期，而Ito老师对同一种书的28天借阅没有逾期——`Loan` 向每位读者询问了各自的 `loan_days`。`test_reservation_queue` 的最后一行没有 `check`：如果借出时引发了异常，测试就会因错误而停止，这也是一种失败。
:::
:::

## 第4步：图书馆的一天

每个类都测试过了，我们就可以运行一个完整的情景。它的输出读起来就像管理员的工作日志。

::: example 一次会话 {#ex-session}
建立一个图书馆，有两册《沙丘》、一册《爱玛》和一册《吉姆》，读者有 Ann 和 Bob（学生）以及Ito老师（教职工）。3月2日，Ann 借了《爱玛》和《沙丘》，Ito老师借了《吉姆》。Bob 预约《爱玛》，并试图预约《沙丘》。3月21日，列出逾期的书；Ann 归还《爱玛》；Ito老师试图借它；Bob 借走了它。4月20日，《吉姆》和《沙丘》归还。
::: solution
```python
lib = Library()
lib.add_book(Book("978-1", "沙丘", "赫伯特"), ["D1", "D2"])
lib.add_book(Book("978-2", "爱玛", "奥斯丁"), ["E1"])
lib.add_book(Book("978-3", "吉姆", "吉卜林"), ["K1"])
for m in [Student("S1", "Ann"), Student("S2", "Bob"), Staff("T1", "Ito老师")]:
    lib.join(m)

day = date(2026, 3, 2)
for barcode, who in [("E1", "S1"), ("D1", "S1"), ("K1", "T1")]:
    loan = lib.lend(barcode, who, day)
    print(f"{day}：《{loan.copy.book.title}》借给 {loan.member}，应还日期 {loan.due}")

print("Bob 排队等候《爱玛》，位次为", lib.reserve("978-2", "S2"))
try:
    lib.reserve("978-1", "S2")
except LibraryError as e:
    print("已拒绝：", e)

day = date(2026, 3, 21)
print(f"{day}：逾期：", [loan.copy.book.title for loan in lib.overdue(day)])
fine = lib.give_back("E1", day)
print(f"{day}：《爱玛》归还，罚款{fine}便士")
try:
    lib.lend("E1", "T1", day)
except LibraryError as e:
    print("已拒绝：", e)
loan = lib.lend("E1", "S2", day)
print(f"{day}：《爱玛》借给 {loan.member}，应还日期 {loan.due}")

day = date(2026, 4, 20)
print(f"{day}：《吉姆》归还，罚款{lib.give_back('K1', day)}便士")
print(f"{day}：《沙丘》归还，罚款{lib.give_back('D1', day)}便士")
print("借阅总次数：", len(lib.history))
```

输出：

```text
2026-03-02：《爱玛》借给 Ann（student S1），应还日期 2026-03-16
2026-03-02：《沙丘》借给 Ann（student S1），应还日期 2026-03-16
2026-03-02：《吉姆》借给 Ito老师（staff T1），应还日期 2026-03-30
Bob 排队等候《爱玛》，位次为 1
已拒绝： 书架上还有一册：请直接借阅
2026-03-21：逾期： ['爱玛', '沙丘']
2026-03-21：《爱玛》归还，罚款50便士
已拒绝： E1 这一册已为别人预留
2026-03-21：《爱玛》借给 Bob（student S2），应还日期 2026-04-04
2026-04-20：《吉姆》归还，罚款0便士
2026-04-20：《沙丘》归还，罚款200便士
借阅总次数： 4
```

每一行都可以用手工检查。Bob 不能预约《沙丘》，因为 D2 这一册在书架上。3月21日，Ann 的两次借阅都迟了5天，《爱玛》使她付出 $5 \times 10 = 50$ 便士。归还的那一册为 Bob 预留，所以Ito老师被拒绝了——拒绝来自 `lend` 深处的 `Copy.check_out`，而它给出的信息对管理员来说仍然清楚明白。《吉姆》迟了21天归还，却不用付钱，因为Ito老师是教职工。《沙丘》迟了35天：本应是 $350$ 便士，按上限收 $200$ 便士。
:::
:::

## 回顾设计

完成的程序值得按照[[object-oriented-programming/designing-with-classes]]的标准，作一次诚实的回顾：什么做得好，什么做得不好，应当改什么。

**做得好的地方。**

- 每个类都有一项明确的工作，描述中的每条规则都恰好由一个类守护：册的状态由 `Copy` 守护，册数上限和借期由 `Member` 及其子类守护，罚款由 `Loan` 守护，涉及多个对象的规则由 `Library` 守护。
- 增加一种读者（比如访客）只需编写一个子类；别的什么都不用改（[[object-oriented-programming/polymorphism#thm-open]]）。
- 把 `today` 传入方法，使每个测试都可以重复进行；而自底向上地构建系统，意味着每一层在别的东西依赖它之前就已经测试过了。

**弱点与局限。**

1. **未知的编号。** 遇到未知的读者，`self._members[member_id]` 只会引发一个光秃秃的 `KeyError`，不像遇到未知的条形码时那样给出清楚的 `LibraryError`。编写一个类似 `_copy` 的辅助方法 `_member` 就能解决。
2. **重复的信息。** 读者当前的借阅存放在两个地方：`member.loans` 和图书馆的历史记录；第3步中的错误正是由此而来。另一种做法是只把借阅记录存放在图书馆中，并给 `Library` 编写一个查找某位读者当前借阅的方法；代价是需要查找，收益是两者永远不会不一致。
3. **公有的列表。** `member.loans` 和 `lib.history` 是公有的，所以外面的代码可以往里面追加，从而破坏不变量。它们应当是私有的，只提供只读访问。
4. **缓慢的查找。** `_current_loan` 和 `overdue` 会扫描全部历史记录，而历史记录会永远增长：如果系统启用以来共有 $n$ 次借阅，就需要 $O(n)$ 时间。用一个从条形码到当前借阅记录的字典，能使归还操作只需 $O(1)$ 时间（[[programming-techniques/efficiency-in-practice]]）。
5. **缺少的功能。** 预留永不失效，所以如果某位读者一直不来取书，这本书就会永远被占着；借阅不能续借；罚款算出来了，却没有人记录是否已经缴纳；而且程序一停止，一切就都丢失了，因为没有任何东西保存到文件中。其中有几项就是下面的习题。

这些弱点都不需要推翻整个设计：每一项只需改动一两个类。这也许是对面向对象设计的最好检验——不在于它是否完美，而在于它的不完美之处能否逐个修补。

::: quiz
学校决定，十二、十三年级的学生（sixth-former）可以借5册，期限21天，罚款与普通学生相同。哪种改动最符合这个设计？
- [ ] 在 `Library.lend` 和 `Loan.__init__` 中增加 `if member.year >= 12` 检查
- [x] 增加类 `SixthFormer(Student)`，重写 `max_loans` 和 `loan_days`
- [ ] 把 `Student.max_loans` 改为返回5
- [ ] 给 `Member` 增加新属性 `kind`，并在各处检验它
::: solution
这些高年级学生*也是*学生，只是有两个数不同，所以恰好重写这两个方法的子类最合适：它继承了学生的罚款规则，而且不改变任何已有的代码。`if` 检查和 `kind` 属性，会把多态已经取代的条件链重新引进来（[[object-oriented-programming/polymorphism#alg-replace]]）。修改 `Student.max_loans` 则会错误地改变每个学生的上限。
:::
:::

::: history
自动化单元测试能成为日常编程的一部分，靠的是与面向对象语言一同成长起来的工具。肯特·贝克（Kent Beck）为 Smalltalk 编写了一个小型测试框架，1997年他又与埃里希·伽玛（Erich Gamma）为 Java 编写了 JUnit，所依据的正是本章采用的思想：每个测试是一小段代码，它建立自己的对象，运行它们并检查结果，再由一个运行程序报告哪些测试通过了。JUnit 被移植到几乎每一种语言；以它为蓝本的 Python `unittest` 模块，在2001年随 Python 2.1 成为标准库的一部分，后来的 `pytest` 工具则使测试变得像带有 `assert` 的普通函数一样简短。贝克还普及了**测试驱动开发**，即*先*编写会失败的测试，再编写使它通过的代码——上面的警告中建议对你发现的每个错误所养成的，正是这种习惯。
:::

## 接下来学什么

你现在已经把一个程序从书面描述一直做到了经过测试、能够工作的代码，并且自始至终使用类。下一门课程[[software-projects]]把同样的技能放进真实项目的完整过程中：向客户收集需求（[[software-projects/requirements-and-analysis]]），制订计划（[[software-projects/design]]），用版本控制管理代码，系统地测试（[[software-projects/testing-strategy]]），并诚实地评价结果（[[software-projects/evaluation]]）——就像上面的回顾那样。如果你想在两次运行之间保留图书馆系统的数据，[[programming-techniques/data-formats]]讲怎样把它保存为 JSON 或 CSV，[[databases-and-sql]]则讲真实的系统怎样把它保存在数据库中。

::: summary
- 从**分析与设计**开始一个项目：名词与动词分析，关键的区别（书与册），类图，以及为每个有状态的对象画状态图。
- 在设计上使程序**可测试**：把 `today` 这样的值传入，而不去读取时钟；让各个类保持松散的耦合，使每个类都能单独测试。
- **自底向上**地构建：先实现每个类并进行**单元测试**，再编写依赖它的类；给每个测试一套自己的夹具。
- 测试正常、**边界**和错误的情况，测试每一种拒绝，以及操作的**序列**；发现错误时，先编写一个会失败的测试，再改正错误并保留这个测试。
- 把面向对象的每个思想用在合适的地方：用封装守护每个类的规则，用抽象基类和子类表示行为不同的种类，用组合与委托装配成整体。
- 面向对象程序中最常见的错误，是**两个对象必须一致，而一个方法只更新了其中一个**；应避免重复的信息，或者在同一个方法中更新两边。
- 诚实地**回顾**完成的设计：列出弱点和缺少的功能，并检查每项改进是否只涉及一两个类。
:::

## 习题

::: exercise 手算罚款 {level=1 check="80"}
一名学生在2026年3月2日（星期一）借了一册书，并在3月24日（星期二）归还。应还日期是哪天？迟了多少天？罚款是多少便士？（填写罚款。）
::: solution
应还日期是 $2 + 14 = 16$，即3月16日。24日归还：迟了 $24 - 16 = 8$ 天。罚款 $8 \times 10 = 80$ 便士，低于 $200$ 便士的上限。用代码表示，`Loan(copy, Student("S1", "Ann"), date(2026, 3, 2)).fine(date(2026, 3, 24))` 返回 `80`。
:::
:::

::: exercise 哪些调用会失败？ {level=1}
新的一册 `c` 与读者 `ann` 和 `bob` 依次经历下面的调用。哪些调用会引发 `LibraryError`？最后这一册是什么状态？`c.check_in()`；`c.check_out(ann)`；`c.hold_for(bob)`；`c.check_in()`；`c.hold_for(bob)`；`c.check_out(ann)`；`c.check_out(bob)`。
::: solution
1. `check_in()` 失败：这一册没有借出。2. `check_out(ann)` 成功：已借出。3. `hold_for(bob)` 失败：只有可借的一册才能预留。4. `check_in()` 成功：可借。5. `hold_for(bob)` 成功：为 Bob 预留。6. `check_out(ann)` 失败：已为别人预留。7. `check_out(bob)` 成功。最后的状态：**已借出**（借给 Bob），没有预留。每次失败的调用都使这一册保持不变，因为每个方法都在改变任何东西之前进行检查。
:::
:::

::: exercise 测试计划 {level=1}
为应还日是3月16日的**学生**借阅编写 `Loan.fine` 的测试计划：给出至少六个归还日期，分别归类为正常、边界或错误，并写出各自预期的罚款。
::: solution
| 归还日期 | 类别 | 预期罚款 |
|---|---|---|
| 3月10日 | 正常（提前） | 0 |
| 3月16日 | 边界（应还日） | 0 |
| 3月17日 | 边界（迟还的第一天） | 10 |
| 3月26日 | 正常（迟10天） | 100 |
| 4月4日 | 边界（迟19天，刚好在上限之下） | 190 |
| 4月5日 | 边界（迟20天，恰好达到上限） | 200 |
| 4月6日 | 边界（刚刚超过上限） | 200 |
| 3月1日 | 错误（在借阅开始之前） | 0——这个方法把它当作没有迟还；更严格的设计可能会拒绝它 |

那个错误的情况提出了一个描述中没有回答的问题；测试常常会暴露这样的空白，应当把它们带回去与客户商量。
:::
:::

::: exercise 续借 {level=2 check="20"}
给图书馆增加方法 `renew(barcode, today)`，从当前的应还日期起，把借阅再延长该读者的一个借期，除非这次借阅已经逾期，或者有人在等这种书。Ann 在3月2日借了《沙丘》和《爱玛》；她在3月10日续借《沙丘》；Bob 预约《爱玛》；Ann 试图在3月10日续借《爱玛》，在4月1日续借《沙丘》；然后她在4月1日归还《沙丘》。《沙丘》新的应还日期是哪天？哪些续借被拒绝？罚款是多少？（填写以便士为单位的罚款。）
::: solution
解答写成一个子类，这样它就能接在上面的代码之后运行；在真正的程序中，只需把这个方法添加到 `Library` 中。

```python
class RenewingLibrary(Library):
    def renew(self, barcode, today):
        copy = self._copy(barcode)
        loan = self._current_loan(copy)
        if loan.days_late(today) > 0:
            raise LibraryError("逾期的借阅不能续借")
        if self._queues.get(copy.book.isbn):
            raise LibraryError("有人在等这种书")
        loan.due = loan.due + timedelta(days=loan.member.loan_days())
        return loan.due

lib = RenewingLibrary()
lib.add_book(Book("978-1", "沙丘", "赫伯特"), ["D1"])
lib.add_book(Book("978-2", "爱玛", "奥斯丁"), ["E1"])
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
        print("已拒绝：", e)
print(lib.give_back("D1", date(2026, 4, 1)))
```

输出：

```text
2026-03-30
已拒绝： 有人在等这种书
已拒绝： 逾期的借阅不能续借
20
```

《沙丘》原定3月16日归还，续借到3月30日。《爱玛》不能续借，因为 Bob 在等。4月1日，《沙丘》已逾期2天，所以不能续借，归还时罚款 $2 \times 10 = 20$ 便士。请注意，`renew` 从 `Loan` 的外面改变了 `loan.due`；更清爽的设计是给 `Loan` 编写一个方法 `extend(days)`。
:::
:::

::: exercise 找出错误 {level=2}
这个程序暴露了 `Library.reserve` 的一个缺陷。解释哪里不对，编写一个因它而失败的测试，并改正 `reserve`。

```python
lib = Library()
lib.add_book(Book("978-2", "爱玛", "奥斯丁"), ["E1"])
lib.join(Student("S1", "Ann"))
lib.lend("E1", "S1", date(2026, 3, 2))
print(lib.reserve("978-2", "S1"))
lib.give_back("E1", date(2026, 3, 5))
print(lib._copies["E1"].status, lib._copies["E1"].held_for.name)
```
::: solution
输出：

```text
1
已预留 Ann
```

Ann 预约了一本她自己已经借着的书，所以她归还时，这本书又**为她自己**预留了——别人谁也借不到。（Ann 还可以把同一种书预约两次，在队列中占两个位置。）测试如下：

```python
def test_cannot_reserve_own_loan():
    lib = small_library()
    lib.lend("E1", "S1", MON)
    check(raises(LibraryError, lambda: lib.reserve("978-2", "S1")),
          "预约了自己已经借着的书")
```

改正的办法是在 `reserve` 的开头、找到读者之后，增加两项检查：

```python
        if any(loan.copy.book.isbn == isbn for loan in member.loans):
            raise LibraryError(f"{member.name} 已经借了这种书")
        if member in self._queues.get(isbn, []):
            raise LibraryError(f"{member.name} 已经在队列中")
```

这个测试在改正之前失败，改正之后通过；把它保留在测试集中。
:::
:::

::: exercise 一种新的读者 {level=2 check="80"}
来自当地小学的访客可以借1册，期限7天，每天罚款20便士（上限照旧）。编写类 `Visitor`。一位访客在3月2日借了一册，3月13日检查时，应还日期是哪天？罚款是多少？哪些已有的类必须修改？（填写以便士为单位的罚款。）
::: solution
```python
class Visitor(Member):
    def max_loans(self):
        return 1

    def loan_days(self):
        return 7

    def fine_per_day(self):
        return 20

v = Visitor("V1", "Rao博士")
loan = Loan(Copy("C1", Book("978-0", "吉姆", "吉卜林")), v, date(2026, 3, 2))
print(v, loan.due, loan.fine(date(2026, 3, 13)), v.can_borrow())
```

输出：

```text
Rao博士（visitor V1） 2026-03-09 80 True
```

应还日期是3月9日；到13日已迟4天：$4 \times 20 = 80$ 便士。已有的类一个也没有改：`Loan`、`Library` 和 `Member.__str__` 都通过多态与新的类配合工作。如果 `Visitor` 忘了编写 `loan_days`，多亏有抽象基类，创建 `Visitor("V1", …)` 时就会立刻引发 `TypeError`。
:::
:::

::: exercise 会失效的预留 {level=3}
如果读者3天之内没有来取预留的一册，预留就应当转给队列中的下一位读者；如果队列为空，这一册就应当放回书架。设计并实现这个功能：哪些类需要修改？需要什么新数据？放在哪里？用一册《爱玛》来测试：它借给了 Ann；Bob 和 Cara 预约了它；Ann 在3月9日归还；分别在3月12日、13日和17日调用 `expire_holds`。
::: solution
设计：必须保存预留开始的日期。它可以是 `Copy` 的一个属性，但何时预留、何时失效是由 `Library` 决定的，所以我们在 `Library` 中设一个私有字典 `_hold_dates`（条形码 → 日期）。`Copy` 需要一种新的转移，即从已预留到可借，所以增加一个方法 `release_hold()`。`give_back` 和 `expire_holds` 都需要“把这一册提供给队列中的下一位”，所以把它写成辅助方法 `_offer`。改动如下：

```python
# 在类 Copy 中
    def release_hold(self):
        if self._status != Copy.ON_HOLD:
            raise LibraryError(f"{self.barcode} 这一册没有预留")
        self._status = Copy.AVAILABLE
        self._held_for = None

# 在类 Library 中
    HOLD_DAYS = 3

    # 在 __init__ 中增加：   self._hold_dates = {}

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

进行一次测试会话（Ann 在3月2日借了《爱玛》；Bob 和 Cara 预约了它；它在3月9日归还），输出 `expire_holds` 的返回值以及这一册为谁预留，得到：

```text
[] Bob
['Bob'] Cara
['Cara'] 可借
```

3月12日，预留已有3天，仍然有效。到13日已有4天：Bob 的预留失效，转给 Cara，开始新的3天期限。到17日，Cara 的预留也失效了，由于队列已空，这一册回到书架上。`list(self._hold_dates.items())` 会复制一份各项的副本，因为循环中要改变这个字典。真正的系统还会通知 Bob，他的预留已经失效。
:::
:::

::: exercise 保存目录 {level=3}
程序一停止，一切就都丢失了。给图书馆增加方法 `catalogue_json()`，以 JSON 字符串的形式返回各种书和各册；再增加类方法 `from_catalogue_json(text)`，由这样的字符串建立一个新的图书馆（[[programming-techniques/data-formats]]）。检验保存后重新加载得到的目录与原来相同，并且重新加载之后，同一种书的各册共享**同一个** `Book` 对象。为什么保存读者和借阅记录更难？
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
lib.add_book(Book("978-1", "沙丘", "赫伯特"), ["D1", "D2"])
lib.add_book(Book("978-2", "爱玛", "奥斯丁"), ["E1"])
text = lib.catalogue_json()
copy_of = SavingLibrary.from_catalogue_json(text)
print(len(json.loads(text)["books"]), len(copy_of._copies))
print(copy_of._copies["D2"].book.title, copy_of._copies["D2"].book is copy_of._copies["D1"].book)
print(copy_of.catalogue_json() == text)
```

输出：

```text
2 3
沙丘 True
True
```

（这个测试读取了私有的 `_copies` 来检查结果，在测试这个类自身的行为时，这是可以接受的。）JSON 只能保存字符串、数、列表和字典，不能保存对象之间的引用，所以每一册保存的是它所属的书的 **ISBN**，而不是 `Book` 对象；重新加载时再去查找这本书——这就是加载之后 D1 和 D2 共享一个 `Book` 的原因。读者和借阅记录更难保存，因为有更多的引用需要变成编号、再变回来（借阅记录引用一册书和一位读者；读者的借阅列表和图书馆的历史记录引用相同的借阅对象；队列引用读者；预留也引用读者），而且日期必须与文字互相转换。要按正确的顺序恢复它们，使每个编号都能找到对应的对象，是一项实实在在的设计任务——这也是真实的系统把这类数据保存在数据库中的原因（[[databases-and-sql]]）。
:::
:::
