A school has four houses, and the house captains keep track of points. With what we know so far, we might store the houses in one list and their points in another, with matching positions:

```python
houses = ["Ash", "Beech", "Cedar", "Oak"]
points = [120, 95, 143, 110]

i = houses.index("Cedar")
print("Cedar has", points[i], "points")
```

Output:

```text
Cedar has 143 points
```

It works, but it is clumsy. To find Cedar's points we first search one list for the name, then use the position in the other. If someone sorts one list and forgets the other, every house gets the wrong points. And what we really mean — "the points *for* Cedar" — is hidden behind index numbers that have nothing to do with houses.

What we want is to look things up **by name**, the way you look up a word in a dictionary to find its meaning or a contact in a phone to find their number. Python has a built-in type made for exactly this, and it is even called a **dictionary**:

```python
points = {"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110}
print("Cedar has", points["Cedar"], "points")
```

Output:

```text
Cedar has 143 points
```

One structure instead of two, and the lookup says exactly what it means. This chapter shows how to make, change and loop over dictionaries, and how to use them for one of the commonest jobs in programming: counting how often things occur.

## What a dictionary is {#sec-what}

::: definition Dictionary {#def-dictionary}
A **dictionary** is a collection of **key–value pairs**. Each **key** is linked to one **value**, and the keys are all different. A dictionary is written in curly brackets, with a colon between each key and its value and commas between the pairs: `{"Ash": 120, "Oak": 110}`. The value for a key is looked up with square brackets: `points["Oak"]` is `110`. `{}` is an empty dictionary.
:::

A list is like a row of numbered lockers: you find things by their position, 0, 1, 2…. A dictionary is like a row of lockers with name labels: you find things by their label, and the labels can be words, numbers or anything else suitable. The keys play the part that indexes play in a list.

::: widget mapping
domain: Ash; Beech; Cedar; Oak; Elm
codomain: 95; 110; 120; 143
map: Ash>120; Beech>95; Cedar>143; Oak>110; Elm>110
editable: false
caption: A dictionary is a set of arrows from keys (left) to values (right): this one is `{"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110, "Elm": 110}`. Each key has exactly one arrow — a key cannot have two values — but two keys can share a value, as Oak and Elm do. Looking up `points["Oak"]` means following the arrow from Oak.
:::

### Looking up a key that is not there

Asking for a key the dictionary does not have is an error, just as asking for index 10 of a five-item list is.

```python
points = {"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110}
print(points["Elm"])
```

Output:

```text
Traceback (most recent call last):
  File "houses.py", line 2, in <module>
    print(points["Elm"])
          ~~~~~~^^^^^^^
KeyError: 'Elm'
```

There are two ways to avoid a `KeyError`. Check first with `in`, which for a dictionary asks "is this one of the **keys**?" — or use the method `get`, which returns a default value instead of failing.

::: example Safe lookups {#ex-safe}
Predict the output.

```python
points = {"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110}
print("Oak" in points)
print("Elm" in points)
print(120 in points)
print(points.get("Oak", 0))
print(points.get("Elm", 0))
print(points.get("Elm"))
```

::: solution
Output:

```text
True
False
False
110
0
None
```

`in` looks only at the keys, so `120 in points` is `False` even though 120 is one of the values. `points.get("Elm", 0)` returns the value if the key is there and the second argument, 0, if not. With no second argument, `get` returns `None` for a missing key.
:::
:::

::: warning Keys must match exactly
Keys are compared exactly, so `"oak"`, `"Oak"` and `"Oak "` (with a space) are three different keys. If a user types a name to look up, a `KeyError` on a key you are sure is there is often caused by different capital letters or an extra space. Cleaning up text before using it as a key — making it lower case, removing spaces at the ends — is covered in [[python-2/string-processing]]. Also remember that `"7"` (a string) and `7` (a number) are different keys.
:::

## Adding, changing and removing {#sec-change}

The same square-bracket notation that looks up a value also sets one. If the key is new, the pair is **added**; if the key is already there, its value is **replaced**. A dictionary can never have the same key twice.

::: example House points through the week {#ex-update}
Follow the dictionary through each line.

```python
points = {"Ash": 120, "Beech": 95}
points["Cedar"] = 143
points["Beech"] = 100
points["Ash"] = points["Ash"] + 15
points["Oak"] = 110
print(points)
print(len(points), "houses")
removed = points.pop("Beech")
print("Removed Beech with", removed)
print(points)
```

::: solution
Output:

```text
{'Ash': 135, 'Beech': 100, 'Cedar': 143, 'Oak': 110}
4 houses
Removed Beech with 100
{'Ash': 135, 'Cedar': 143, 'Oak': 110}
```

Line 2 adds a new key, Cedar. Line 3 *replaces* Beech's value: 95 becomes 100. Line 4 reads Ash's value (120), adds 15 and stores 135 back under the same key — the dictionary version of `x = x + 15`. Line 5 adds Oak. `len` counts the pairs. `pop(key)` removes a pair and returns its value. Python prints dictionaries with the keys in the order they were first added.
:::
:::

::: theorem Assigning to a key adds or replaces {#thm-assign}
After `d[key] = value`, the dictionary `d` contains `key` exactly once, linked to `value`. If `key` was already in `d`, its old value is lost; otherwise the dictionary has one more pair than before.
:::

::: proof
This is the rule Python follows for dictionaries: it first looks for `key`; if it finds it, it overwrites the value, and if not, it adds a new pair. In both cases the key appears once afterwards, because Python never stores the same key twice.
:::

## Looping over a dictionary {#sec-loops}

A `for` loop over a dictionary goes through its **keys**, in the order they were added. To get the values too, either look each one up or loop over `items()`, which gives the key and value together.

| loop | gives you, each time round |
|---|---|
| `for key in d:` | each key |
| `for value in d.values():` | each value |
| `for key, value in d.items():` | each key and its value, as two variables |
| `for key in sorted(d):` | each key, in sorted order |

::: example A house points report {#ex-report}
Print each house with its points, then the total, then the winning house.

::: solution
```python
points = {"Ash": 135, "Beech": 100, "Cedar": 143, "Oak": 110}

total = 0
for house, score in points.items():
    print(house, score)
    total = total + score
print("Total:", total)

best = ""
best_score = -1
for house in points:
    if points[house] > best_score:
        best = house
        best_score = points[house]
print("Winner:", best, "with", best_score)
```

Output:

```text
Ash 135
Beech 100
Cedar 143
Oak 110
Total: 488
Winner: Cedar with 143
```

The first loop uses `items()` to get pairs. The second loop is the "biggest so far" pattern from [[python-2/parameters-and-return#ex-trace]], but it remembers the *key* of the biggest value as well as the value. (`sum(points.values())` would also give the total.)
:::
:::

::: quiz
For `ages = {"Ana": 12, "Ben": 13, "Cy": 12}`, what does `for x in ages: print(x)` print?
- [x] `Ana`, `Ben`, `Cy` on three lines
- [ ] `12`, `13`, `12` on three lines
- [ ] `Ana 12`, `Ben 13`, `Cy 12` on three lines
- [ ] an error, because a dictionary has no order
::: solution
A `for` loop over a dictionary gives its keys, in the order they were added. To get the ages use `ages.values()`; to get both use `ages.items()`. Dictionaries in Python 3.7 and later do keep the order in which keys were added.
:::
:::

## Counting with a dictionary {#sec-counting}

A class votes for the theme of the end-of-year party. The votes arrive as a list:

```python
votes = ["space", "jungle", "space", "pirates", "jungle", "space"]
```

How many votes did each theme get? We do not want to write a separate counter variable for every possible theme — we may not even know all the themes in advance. A dictionary solves this neatly: use each theme as a key and its count as the value, adding new keys as new themes appear.

::: algorithm Counting with a dictionary {#alg-count}
```text
1. counts <- an empty dictionary
2. for each item in the data:
3.     if item is already a key in counts:
4.         add 1 to counts[item]
5.     otherwise:
6.         set counts[item] to 1
7. counts now holds how many times each item occurred
```
:::

::: example Counting the votes {#ex-votes}
Count the votes and trace the dictionary as it grows.

::: solution
```python
votes = ["space", "jungle", "space", "pirates", "jungle", "space"]
counts = {}
for theme in votes:
    if theme in counts:
        counts[theme] = counts[theme] + 1
    else:
        counts[theme] = 1
print(counts)
```

Output:

```text
{'space': 3, 'jungle': 2, 'pirates': 1}
```

| `theme` | already a key? | `counts` afterwards |
|---|---|---|
| space | no | `{'space': 1}` |
| jungle | no | `{'space': 1, 'jungle': 1}` |
| space | yes | `{'space': 2, 'jungle': 1}` |
| pirates | no | `{'space': 2, 'jungle': 1, 'pirates': 1}` |
| jungle | yes | `{'space': 2, 'jungle': 2, 'pirates': 1}` |
| space | yes | `{'space': 3, 'jungle': 2, 'pirates': 1}` |
:::
:::

::: widget tracer
code: votes = ["space", "jungle", "space", "pirates", "jungle", "space"] | counts = {} | for theme in votes: |     if theme in counts: |         counts[theme] = counts[theme] + 1 |     else: |         counts[theme] = 1 | print(counts)
vars: theme; counts
table: changes
caption: The vote counter of [[#ex-votes]], one line at a time. Each time round, line 4 asks whether `theme` is already a key: a new theme goes through the `else` and is added with the count 1, a theme seen before has its count increased. Check each row of the trace table against the table in the example. Why do the keys stay in the order space, jungle, pirates?
:::

The `if`–`else` can be shortened with `get`: `counts[theme] = counts.get(theme, 0) + 1` means "take the count so far, or 0 if this theme is new, and add 1". Both versions do the same thing; use whichever you find clearer.

::: example How often is each letter used? {#ex-letters}
Count the letters in the phrase `"banana bandana"` (ignoring the space), and print them in alphabetical order.

::: solution
```python
phrase = "banana bandana"
counts = {}
for ch in phrase:
    if ch != " ":
        counts[ch] = counts.get(ch, 0) + 1

for letter in sorted(counts):
    print(letter, counts[letter])
```

Output:

```text
a 6
b 2
d 1
n 4
```

Looping over a string gives one character at a time. `sorted(counts)` gives the keys in alphabetical order. Letter counts like these are the key to breaking simple codes, as you will see in [[python-2/string-processing]]: in English text, `e` is usually the most common letter.
:::
:::

When the things being counted are small whole numbers — dice scores from 1 to 6, say — a plain list of counters also works, using the number as the index. The second figure steps through that version. A dictionary does the same job for **any** kind of key: words, names, colours.

::: widget tracer
code: rolls = [3, 6, 2, 6, 6, 1, 3] | counts = [0, 0, 0, 0, 0, 0, 0] | for r in rolls: |     counts[r] = counts[r] + 1 | for face in range(1, 7): |     print(face, counts[face])
vars: r; counts
table: changes
caption: Counting dice rolls with a list: `counts[r]` is the counter for face `r` (item 0 is never used). Step through the first loop and watch one counter go up each time. This only works because the faces are the numbers 1 to 6; to count words or names, the keys must be strings, and that is what a dictionary is for.
:::

## What can go in a dictionary {#sec-what-can}

**Values** can be anything at all: numbers, strings, `True`/`False`, lists, even other dictionaries. **Keys** are more limited. They must be values that cannot be changed, such as strings, numbers and Booleans. A list cannot be a key, because a list can change after it has been stored, and then Python would no longer be able to find it.

```python
seats = {[1, 2]: "Ana"}
```

Output:

```text
Traceback (most recent call last):
  File "seats.py", line 1, in <module>
    seats = {[1, 2]: "Ana"}
            ^^^^^^^^^^^^^^^
TypeError: cannot use 'list' as a dict key (unhashable type: 'list')
```

(Older versions of Python print just `TypeError: unhashable type: 'list'`. "Hashable" is explained below.)

A dictionary whose values are lists is very handy for grouping things.

::: example A dictionary of lists {#ex-dict-lists}
Store each pupil's test marks, add a new mark for one pupil, and print each pupil's average to one decimal place.

::: solution
```python
marks = {
    "Ana": [14, 17, 15],
    "Ben": [9, 12],
    "Cy": [20, 18, 19],
}
marks["Ben"].append(16)

for name, their_marks in marks.items():
    average = sum(their_marks) / len(their_marks)
    print(name, their_marks, round(average, 1))
```

Output:

```text
Ana [14, 17, 15] 15.3
Ben [9, 12, 16] 12.3
Cy [20, 18, 19] 19.0
```

`marks["Ben"]` is a list, so `marks["Ben"].append(16)` adds to Ben's list in place — the dictionary itself does not need updating, because it still refers to the same list. Each average is the total divided by how many marks there are.
:::
:::

The opposite arrangement, a **list of dictionaries**, is the natural way to store **records**: one dictionary per pupil, book or product, each with the same keys.

::: example A list of records {#ex-records}
Print the titles of the books in a small library that are not on loan.

::: solution
```python
books = [
    {"title": "The Hobbit", "year": 1937, "on_loan": True},
    {"title": "Matilda", "year": 1988, "on_loan": False},
    {"title": "Holes", "year": 1998, "on_loan": False},
]
for book in books:
    if not book["on_loan"]:
        print(book["title"], "(" + str(book["year"]) + ")")
```

Output:

```text
Matilda (1988)
Holes (1998)
```

Each item of the list is a dictionary, so `book["title"]` reads one field of one record. A table in a spreadsheet or a database maps onto this shape directly: one dictionary per row, one key per column. You will meet databases in [[databases-and-sql]].
:::
:::

### List or dictionary?

Both lists and dictionaries hold many values, so how do you choose? Ask how you will want to *find* things.

- If the values form a **sequence** — first, second, third — and you mostly go through them in order, or the position itself means something (the order of the queue, the third test), use a **list**.
- If each value belongs to a **name or label**, and you mostly want "the value for *this* one", use a **dictionary**. House points, phone numbers, stock levels, translations and counts all fit here.
- If the order of the items matters *and* you want to look them up by name, you can have both: a list of names for the order, and a dictionary for the lookup.

A useful warning sign is code like `points[houses.index(name)]`, as at the start of this chapter. Two lists kept in step by matching positions are nearly always better as one dictionary.

::: quiz
Which of these is the best fit for a dictionary rather than a list?
- [ ] the scores of a game, in the order they were made
- [x] each country's capital city, to answer "what is the capital of Peru?"
- [ ] the steps of a recipe, in order
- [ ] the next ten people in a queue
::: solution
Each country (the key) has one capital (the value), and the question looks a value up by its key. The other three are sequences, where the position of each item matters, so a list is the natural choice.
:::
:::

## Why looking up a key is fast {#sec-hashing}

To check `13 in scores` for a list, Python may have to look at every item. A dictionary does not search like that. When a key is stored, Python works out a number from the key itself, called its **hash**, and uses that number to decide where in memory to put the pair. To look the key up later, it works out the same hash and goes straight to that place. So finding a key in a dictionary of a million pairs takes about as long as finding one in a dictionary of ten.

::: intuition A library with a rule
Imagine a library where every book goes on the shelf numbered by the first letter of its title: *Matilda* on shelf M, *Holes* on shelf H. To find a book you do not search the whole library; you go straight to one shelf. A hash is a cleverer version of "the first letter": a calculation on the whole key that spreads keys evenly over many shelves. This is also why keys must not change. If you could change a key after storing it, its hash would change, and Python would look on the wrong shelf.
:::

::: history
The idea of finding an item by computing where it should be, instead of searching for it, is called **hashing**. It is usually credited to Hans Peter Luhn, an engineer at IBM, who described it in an internal IBM memorandum in 1953. Python's dictionaries, available from its very first public release in 1991, are **hash tables**, and so are the lookup tables inside databases, web browsers and almost every program that needs to find things quickly by name.
:::

## Try it yourself

Build a tiny English–Spanish dictionary program.

1. Make a dictionary with at least six English words as keys and their Spanish translations as values (for example `"cat": "gato"`).
2. Write a function `translate(word, vocab)` that returns the translation, or the string `"?"` if the word is not in the dictionary. Use `get`.
3. Translate the list `["the", "cat", "is", "black"]` word by word (you will need `"the"`, `"is"` and `"black"` in your dictionary, or some `?` will appear).
4. Count how many words in a list of your choice could not be translated.
5. Extra: make a second dictionary that goes from Spanish back to English by looping over `items()`.

## Where this leads

Dictionaries appear in almost every Python program longer than a page. In [[python-2/string-processing]] you will count words in a piece of text and use a dictionary of letters to make a cipher; in [[python-2/files]] you will build dictionaries from data read from a file. How hash tables actually work — and what happens when two keys land on the same shelf — is the subject of [[data-structures/hash-tables]].

::: summary
- A **dictionary** stores **key–value pairs**, written `{key: value, …}`. Look up a value with `d[key]`.
- A missing key gives a `KeyError`. Check with `key in d` (which looks at keys only), or use `d.get(key, default)`.
- `d[key] = value` **adds** a new pair or **replaces** the old value; keys are never repeated. `d.pop(key)` removes a pair; `len(d)` counts pairs.
- `for key in d` loops over the keys in the order they were added; `d.items()` gives key and value together; `d.values()` the values; `sorted(d)` the keys in order.
- To **count** things: start with `{}`, and for each item do `counts[item] = counts.get(item, 0) + 1`.
- Keys must be unchangeable values such as strings and numbers; values can be anything, including lists. A list of dictionaries stores records.
- Dictionaries use **hashing**, so looking up a key is fast however big the dictionary is.
:::

## Exercises

::: exercise Predict the output {level=1}
What does this program print?

```python
pets = {"Rex": "dog", "Tibbles": "cat"}
pets["Bubbles"] = "fish"
pets["Rex"] = "puppy"
print(pets["Rex"], len(pets))
print("cat" in pets)
```

::: solution
```text
puppy 3
False
```

`pets["Rex"] = "puppy"` replaces Rex's value; there are three keys. `"cat"` is a value, not a key, so `in` gives `False`.
:::
:::

::: exercise Lookup with a default {level=1 check="0"}
With `stock = {"apples": 12, "pears": 0}`, what is `stock.get("plums", 0) + stock.get("pears", 5)`? (Enter the number.)

::: solution
`"plums"` is missing, so the first `get` gives the default 0. `"pears"` is present with value 0, so the second gives 0 — the default 5 is used only when the key is missing. The sum is **0**.
:::
:::

::: exercise Fix the KeyError {level=1}
This program stops with `KeyError: 'Max'`. Rewrite the last line so that it prints `Max has 0 points` instead of crashing.

```python
points = {"Lin": 5, "Kai": 3}
print("Max has", points["Max"], "points")
```

::: solution
```python
print("Max has", points.get("Max", 0), "points")
```

`get` returns the default 0 for the missing key. An `if "Max" in points:` check with an `else` would also work.
:::
:::

::: exercise Count the words {level=2 check="3"}
Count how often each word appears in `["to", "be", "or", "not", "to", "be", "to"]` with a dictionary. How many times does `"to"` appear? (Enter the number.)

::: solution
```python
words = ["to", "be", "or", "not", "to", "be", "to"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
```

Output:

```text
{'to': 3, 'be': 2, 'or': 1, 'not': 1}
```

`"to"` appears **3** times.
:::
:::

::: exercise Biggest value {level=2}
Write a function `most_common(counts)` that takes a counting dictionary like the one in [[#ex-votes]] and returns the key with the largest count. Test it on `{"space": 3, "jungle": 2, "pirates": 1}`.

::: solution
```python
def most_common(counts):
    best = None
    best_count = 0
    for key, n in counts.items():
        if n > best_count:
            best = key
            best_count = n
    return best

print(most_common({"space": 3, "jungle": 2, "pirates": 1}))
```

Output:

```text
space
```

If two keys tie for the most, this version returns the one that came first, because a later key replaces `best` only when its count is strictly larger.
:::
:::

::: exercise Swap keys and values {level=2}
Write a function that takes a dictionary such as `{"cat": "gato", "dog": "perro"}` and returns a new dictionary going the other way, `{"gato": "cat", "perro": "dog"}`. What could go wrong if two keys had the same value?

::: solution
```python
def reverse_dict(d):
    result = {}
    for key, value in d.items():
        result[value] = key
    return result

print(reverse_dict({"cat": "gato", "dog": "perro"}))
```

Output:

```text
{'gato': 'cat', 'perro': 'dog'}
```

If two keys share a value — say `{"Oak": 110, "Elm": 110}` — both would try to become the key `110` in the new dictionary. A key can appear only once, so the second would replace the first, and `{110: "Elm"}` would lose Oak. (Recall the mapping figure: a function that is not one-to-one cannot be reversed.)
:::
:::

::: exercise Class averages {level=3}
Given `marks = {"Ana": [14, 17, 15], "Ben": [9, 12, 16], "Cy": [20, 18, 19]}`, write code that makes a **new** dictionary from each name to that pupil's highest mark, and then prints the names of the pupils whose highest mark is at least 17, in alphabetical order.

::: solution
```python
marks = {"Ana": [14, 17, 15], "Ben": [9, 12, 16], "Cy": [20, 18, 19]}
best = {}
for name, their_marks in marks.items():
    best[name] = max(their_marks)
print(best)
for name in sorted(best):
    if best[name] >= 17:
        print(name)
```

Output:

```text
{'Ana': 17, 'Ben': 16, 'Cy': 20}
Ana
Cy
```
:::
:::

::: exercise Inventory game {level=3}
A game keeps the player's inventory as a dictionary from item names to how many they hold. Write a function `pick_up(inventory, item)` that adds one of `item` (starting at 1 if it is new), and a function `use(inventory, item)` that takes one away, removes the key when it reaches 0, and returns `False` without changing anything if the player has none. Test with this sequence: pick up a potion twice and a key once, use the potion, use the key, use the key again.

::: solution
```python
def pick_up(inventory, item):
    inventory[item] = inventory.get(item, 0) + 1

def use(inventory, item):
    if item not in inventory:
        return False
    inventory[item] = inventory[item] - 1
    if inventory[item] == 0:
        inventory.pop(item)
    return True

bag = {}
pick_up(bag, "potion")
pick_up(bag, "potion")
pick_up(bag, "key")
print(bag)
print(use(bag, "potion"), bag)
print(use(bag, "key"), bag)
print(use(bag, "key"), bag)
```

Output:

```text
{'potion': 2, 'key': 1}
True {'potion': 1, 'key': 1}
True {'potion': 1}
False {'potion': 1}
```

Like a list, a dictionary passed to a function is shared with the caller, so `pick_up` and `use` change `bag` itself without needing to return it. `use` returns `True` or `False` to say whether it worked, so the game can tell the player "You have no key!".
:::
:::
