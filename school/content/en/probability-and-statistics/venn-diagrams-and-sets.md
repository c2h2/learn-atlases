In a class of $30$ students, $18$ play football and $12$ play tennis. How many play neither? You might subtract: $30 - 18 - 12 = 0$. But some students may play **both** sports, and they have been subtracted twice. If $5$ students play both, then only $25$ students play at least one sport, and $5$ play neither. Overlapping groups like these are everywhere — students who study French and Spanish, numbers that are even and prime, customers who buy bread and milk — and the clearest way to handle them is a picture of overlapping circles, a **Venn diagram**.

In this lesson you will describe groups with the language of sets, picture them in Venn diagrams with two and three circles, prove the rule for counting overlapping groups, and use Venn diagrams to find probabilities.

## Sets {#sec-sets}

::: definition Sets and elements {#def-set}
A **set** is a collection of objects, called its **elements** (or members). A set is written with curly brackets, for example $A = \{2, 4, 6, 8\}$. We write $4 \in A$ for "$4$ is an element of $A$" and $5 \notin A$ for "$5$ is not an element of $A$". The number of elements of $A$ is written $n(A)$; here $n(A) = 4$.

The **universal set**, written $\xi$ (the Greek letter xi), is the set of all the objects being considered in a problem. The **complement** of $A$, written $A'$, is the set of elements of $\xi$ that are **not** in $A$.
:::

The order of the elements does not matter, and each element is listed only once: $\{2, 4, 6\}$ and $\{6, 2, 4\}$ are the same set.

::: definition Intersection and union {#def-union}
For two sets $A$ and $B$:

- the **intersection** $A \cap B$ ("$A$ and $B$") is the set of elements that are in **both** $A$ and $B$;
- the **union** $A \cup B$ ("$A$ or $B$") is the set of elements that are in $A$ or in $B$ **or in both**.

If $A \cap B$ has no elements, $A$ and $B$ are called **disjoint**; the set with no elements is the **empty set**, written $\varnothing$.
:::

A **Venn diagram** pictures these ideas. A rectangle stands for the universal set $\xi$, and each set is a circle inside it. Elements in the overlap of two circles belong to both sets; elements outside all the circles belong to none of them.

::: remark Subsets
If every element of $A$ is also an element of $B$, then $A$ is a **subset** of $B$, written $A \subseteq B$. For example, the multiples of $4$ form a subset of the even numbers. In a Venn diagram a subset can be drawn as a circle completely inside the other circle; then $A \cap B = A$ and $A \cup B = B$. If the circles are drawn overlapping anyway, the part of $A$ outside $B$ is simply empty — a region of a Venn diagram is allowed to contain nothing, and writing $0$ in it is perfectly correct. That is how John Venn himself used his diagrams: draw every region, then mark the empty ones.
:::

::: example Even numbers and multiples of 3 {#ex-list}
Let $\xi = \{1, 2, 3, \dots, 12\}$, $A$ the set of even numbers in $\xi$ and $B$ the set of multiples of $3$ in $\xi$. List $A \cap B$, $A \cup B$, $A'$ and $(A \cup B)'$, and draw a Venn diagram.
::: solution
$A = \{2, 4, 6, 8, 10, 12\}$ and $B = \{3, 6, 9, 12\}$.

$A \cap B = \{6, 12\}$ (the multiples of $6$).

$A \cup B = \{2, 3, 4, 6, 8, 9, 10, 12\}$ — the numbers $6$ and $12$ are listed once only.

$A' = \{1, 3, 5, 7, 9, 11\}$ (the odd numbers).

$(A \cup B)' = \{1, 5, 7, 11\}$.

In the Venn diagram, $6$ and $12$ go in the overlap; $2, 4, 8, 10$ in the part of $A$ outside $B$; $3, 9$ in the part of $B$ outside $A$; and $1, 5, 7, 11$ in the rectangle outside both circles. Every element of $\xi$ appears exactly once.
:::
:::

::: widget venn
sets: 2
expr: A & B
labels: A; B
caption: The intersection $A \cap B$ is shaded. Type other expressions to shade other regions: `A | B` for the union, `A'` for the complement of $A$, `A - B` for "in $A$ but not in $B$" (which is $A \cap B'$), and `(A | B)'` for "in neither". Which expression shades the two crescent-shaped regions but not the overlap?
:::

::: quiz
$\xi = \{1, 2, \dots, 10\}$, $P = \{1, 2, 3, 4\}$ and $Q = \{3, 4, 5, 6\}$. What is $n(P \cup Q)$?
- [ ] $8$
- [x] $6$
- [ ] $2$
- [ ] $4$
::: solution
$P \cup Q = \{1, 2, 3, 4, 5, 6\}$, which has $6$ elements. Adding $4 + 4 = 8$ counts $3$ and $4$ twice. ($2$ is $n(P \cap Q)$.)
:::
:::

## Counting with Venn diagrams {#sec-counting}

Often we do not list the elements of the sets, only how many there are in each region. In a Venn diagram with two circles there are four regions: only $A$, both, only $B$, and neither.

::: example Football and tennis {#ex-sports}
In a class of $30$ students, $18$ play football, $12$ play tennis and $5$ play both. Draw a Venn diagram showing the number of students in each region, and find how many play exactly one of the two sports.
::: solution
Always **start in the middle**. Put $5$ in the overlap $F \cap T$.

Football only: $18 - 5 = 13$. Tennis only: $12 - 5 = 7$.

The students who play at least one sport: $13 + 5 + 7 = 25$, so $30 - 25 = 5$ play neither; write $5$ outside the circles.

Check: $13 + 5 + 7 + 5 = 30$. ✓

Exactly one sport: $13 + 7 = 20$ students.
:::
:::

::: warning Start with the overlap
The most common mistake is to write $18$ and $12$ in the two circles, outside the overlap. But the $18$ footballers include the $5$ who play both, so only $18 - 5 = 13$ belong in the "football only" region. Fill in the intersection first, then subtract it from each set, and finally work out the region outside the circles from the total.
:::

The counting in [[#ex-sports]] works in general.

::: theorem The addition rule for sets {#thm-union}
For any two finite sets $A$ and $B$,

$$
n(A \cup B) = n(A) + n(B) - n(A \cap B).
$$ {#eq-union}

In particular, if $A$ and $B$ are disjoint, $n(A \cup B) = n(A) + n(B)$. Also $n(A') = n(\xi) - n(A)$.
:::

::: proof
Let $x$ be the number of elements in $A$ only, $y$ the number in $A \cap B$ and $z$ the number in $B$ only. Then $n(A) = x + y$, $n(B) = y + z$, and $n(A \cup B) = x + y + z$, because every element of $A \cup B$ lies in exactly one of these three regions. Now

$$
n(A) + n(B) - n(A \cap B) = (x + y) + (y + z) - y = x + y + z = n(A \cup B).
$$

In words: adding $n(A)$ and $n(B)$ counts the elements of the overlap twice, so we subtract them once. If the sets are disjoint, $y = 0$.

Every element of $\xi$ is either in $A$ or in $A'$, and not in both, so $n(A) + n(A') = n(\xi)$.
:::

::: example Finding the overlap {#ex-tea}
In a group of $40$ people, $25$ like tea, $22$ like coffee and $4$ like neither. How many like both?
::: solution
$4$ like neither, so $n(T \cup C) = 40 - 4 = 36$. By [[#eq-union]], $36 = 25 + 22 - n(T \cap C)$, so $n(T \cap C) = 47 - 36 = 11$.

The Venn diagram has $11$ in the overlap, $25 - 11 = 14$ in tea only, $22 - 11 = 11$ in coffee only and $4$ outside. Check: $14 + 11 + 11 + 4 = 40$. ✓
:::
:::

## Three sets {#sec-three}

With three circles a Venn diagram has eight regions: one inside all three circles, three inside exactly two, three inside exactly one, and one outside all of them.

::: example Multiples of 2, 3 and 5 {#ex-three}
Let $\xi = \{1, 2, \dots, 20\}$, and let $A$, $B$, $C$ be the multiples of $2$, $3$ and $5$ in $\xi$. Place every number in the right region of a three-circle Venn diagram.
::: solution
Start in the middle again. A number in all three sets is a multiple of $2 \times 3 \times 5 = 30$; there are none in $\xi$, so the centre is empty.

In exactly two sets:
- $A$ and $B$ only (multiples of $6$): $6, 12, 18$;
- $A$ and $C$ only (multiples of $10$): $10, 20$;
- $B$ and $C$ only (multiples of $15$): $15$.

In exactly one set:
- $A$ only: $2, 4, 8, 14, 16$;
- $B$ only: $3, 9$;
- $C$ only: $5$.

Outside all three: $1, 7, 11, 13, 17, 19$.

Check: $0 + 3 + 2 + 1 + 5 + 2 + 1 + 6 = 20$ numbers. ✓
:::
:::

::: widget venn
sets: 3
expr: (A & B) - C
labels: A; B; C
caption: Three sets and their eight regions. The shaded region is "in $A$ and $B$ but not $C$" — for [[#ex-three]] it holds $6, 12, 18$. Try `A & B & C` (the centre), `A - (B | C)` ($A$ only) and `(A | B | C)'` (outside all three).
:::

## Probability from Venn diagrams {#sec-probability}

If an element of $\xi$ is chosen at random, every element is equally likely, so ([[probability-and-statistics/probability-scale#def-equally]])

$$
P(A) = \frac{n(A)}{n(\xi)}.
$$

The words of probability match the symbols of sets: "$A$ and $B$" is $A \cap B$, "$A$ or $B$" is $A \cup B$, and "not $A$" is $A'$.

::: theorem The addition rule for probability {#thm-prob-union}
For any two events $A$ and $B$,

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B).
$$ {#eq-prob-union}

If $A$ and $B$ are mutually exclusive (disjoint), $P(A \cap B) = 0$ and $P(A \cup B) = P(A) + P(B)$.
:::

::: proof
For a random element of a finite universal set, divide every term of [[#eq-union]] by $n(\xi)$:

$$
\frac{n(A \cup B)}{n(\xi)} = \frac{n(A)}{n(\xi)} + \frac{n(B)}{n(\xi)} - \frac{n(A \cap B)}{n(\xi)},
$$

which is $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The same rule holds when the regions are labelled with probabilities instead of numbers of elements, by the same argument as the proof of [[#thm-union]] with $x, y, z$ the probabilities of the three regions.
:::

This rule corrects the double counting in the warning of [[probability-and-statistics/probability-scale]], where "prime" and "multiple of $3$" overlapped.

::: example A student at random {#ex-sports-prob}
A student is chosen at random from the class of [[#ex-sports]]. Find the probability that the student (a) plays tennis; (b) plays both sports; (c) plays football or tennis; (d) plays neither.
::: solution
There are $30$ students.

(a) $P(T) = \frac{12}{30} = \frac25$.

(b) $P(F \cap T) = \frac{5}{30} = \frac16$.

(c) $P(F \cup T) = \frac{25}{30} = \frac56$. With the rule: $\frac{18}{30} + \frac{12}{30} - \frac{5}{30} = \frac{25}{30}$. ✓

(d) $P(\text{neither}) = \frac{5}{30} = \frac16$, which is $1 - \frac56$.
:::
:::

::: example Regions labelled with probabilities {#ex-prob-venn}
For two events, $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.15$. Find $P(A \cup B)$, $P(\text{neither})$ and $P(A \text{ but not } B)$.
::: solution
$P(A \cup B) = 0.5 + 0.4 - 0.15 = 0.75$.

$P(\text{neither}) = P\big((A \cup B)'\big) = 1 - 0.75 = 0.25$.

$P(A \text{ but not } B) = P(A \cap B') = 0.5 - 0.15 = 0.35$.

In the Venn diagram the four regions hold $0.35$ ($A$ only), $0.15$ (both), $0.25$ ($B$ only) and $0.25$ (outside); they add up to $1$.
:::
:::

::: quiz
$P(A) = 0.3$, $P(B) = 0.6$ and $P(A \cup B) = 0.7$. What is $P(A \cap B)$?
- [ ] $0.9$
- [ ] $0.18$
- [x] $0.2$
- [ ] $0.1$
::: solution
From $P(A \cup B) = P(A) + P(B) - P(A \cap B)$: $0.7 = 0.9 - P(A \cap B)$, so $P(A \cap B) = 0.2$.
:::
:::

::: application Search engines and databases
When you search for two words, a search engine finds the set of pages containing the first word, the set containing the second, and returns their **intersection**. Searching for "one word OR the other" returns the **union**, and excluding a word uses a **complement**. Databases answer questions such as "customers who bought bread but not milk" with exactly the set operations of this lesson.
:::

::: history Euler, Venn and their circles
Leonhard Euler used circles to picture logical statements such as "all A are B" in his *Letters to a German Princess* in the $1760$s. In $1880$ the English logician John Venn published a paper with a different idea: draw circles that overlap in every possible way, so that each region stands for one combination of "in" and "not in", and then shade the regions that are empty. These diagrams, with two or three circles, are the Venn diagrams used today.
:::

## Where this leads {#sec-leads}

The addition rule extends to three sets — add the sets, subtract the pairs, add back the triple — and to any number of sets as the principle of inclusion–exclusion, met in [[olympiad-counting-logic/overlaps]] and [[olympiad-combinatorics-2/inclusion-exclusion]]. Probabilities of the form "$A$ given that $B$ has happened" can be read from Venn diagrams too, in [[statistical-inference/conditional-probability]]. Set notation is also used to write the solutions of inequalities in [[quadratics/quadratic-inequalities]].

::: summary
- A **set** is a collection of elements; $\xi$ is the universal set, $A'$ the complement, $n(A)$ the number of elements.
- $A \cap B$ (**intersection**): in both; $A \cup B$ (**union**): in either or both.
- Fill a Venn diagram **from the middle outwards**, then subtract to find the other regions; check that all regions add to the total.
- $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, and $n(A') = n(\xi) - n(A)$.
- For a random element, $P(A) = \frac{n(A)}{n(\xi)}$, and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- "And" is $\cap$, "or" is $\cup$, "not" is $'$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-union-count level=1 check="8"}
$\xi = \{1, 2, \dots, 10\}$, $A = \{1, 2, 3, 4, 5\}$ and $B = \{2, 4, 6, 8, 10\}$. List $A \cap B$ and $A \cup B$, and find $n(A \cup B)$.
::: solution
$A \cap B = \{2, 4\}$ and $A \cup B = \{1, 2, 3, 4, 5, 6, 8, 10\}$, so $n(A \cup B) = 8$. Check with the rule: $5 + 5 - 2 = 8$. ✓
:::
:::

::: exercise {#exr-read-venn level=1 check="1/2"}
A Venn diagram shows $7$ elements in $A$ only, $3$ in $A \cap B$, $5$ in $B$ only and $5$ outside both circles. An element is chosen at random. Find $P(A)$.
::: solution
$n(\xi) = 7 + 3 + 5 + 5 = 20$ and $n(A) = 7 + 3 = 10$. $P(A) = \frac{10}{20} = \frac12$.
:::
:::

::: exercise {#exr-complement level=1 check="18"}
$n(\xi) = 30$ and $n(A) = 12$. Find $n(A')$.
::: solution
$n(A') = n(\xi) - n(A) = 30 - 12 = 18$.
:::
:::

::: exercise {#exr-pets level=2 check="3"}
In a class of $32$ students, $20$ have a dog, $15$ have a cat and $6$ have both. How many have neither a dog nor a cat?
::: solution
Dog only: $20 - 6 = 14$; cat only: $15 - 6 = 9$; both: $6$. At least one pet: $14 + 6 + 9 = 29$. Neither: $32 - 29 = 3$.
:::
:::

::: exercise {#exr-prob-both level=2 check="0.3"}
$P(A) = 0.6$, $P(B) = 0.5$ and $P(A \cup B) = 0.8$. Find $P(A \cap B)$.
::: solution
$0.8 = 0.6 + 0.5 - P(A \cap B)$, so $P(A \cap B) = 1.1 - 0.8 = 0.3$.
:::
:::

::: exercise {#exr-notation level=2}
Describe in words, and write in set notation, the region of a two-circle Venn diagram that contains elements (a) in $A$ but not in $B$; (b) in neither $A$ nor $B$; (c) in exactly one of $A$ and $B$.
::: solution
(a) "In $A$ and not in $B$": $A \cap B'$.

(b) "Not in $A$ or $B$": $(A \cup B)'$, which is the same as $A' \cap B'$.

(c) "In $A$ only or in $B$ only": $(A \cap B') \cup (A' \cap B)$, which is $A \cup B$ with $A \cap B$ removed.
:::
:::

::: exercise {#exr-tennis-prob level=3 check="3/10"}
In a class of $30$ students, $20$ play football, $4$ play both football and tennis, and $5$ play neither. A student is chosen at random. Find the probability that the student plays tennis.
::: hint
Draw the Venn diagram and use the total to find the "tennis only" region.
:::
::: solution
Football only: $20 - 4 = 16$. Let $t$ be the number who play tennis only. Then $16 + 4 + t + 5 = 30$, so $t = 5$. Tennis players: $4 + 5 = 9$. $P(\text{tennis}) = \frac{9}{30} = \frac{3}{10}$.
:::
:::

::: exercise {#exr-languages level=3 check="5"}
In a year group of $40$ students, $20$ study French, $18$ study Spanish and $12$ study German. $8$ study French and Spanish, $5$ study French and German, $4$ study Spanish and German, and $2$ study all three languages. How many study none of the three?
::: hint
Draw three circles and start with the centre. The $8$ who study French and Spanish include the $2$ who study all three.
:::
::: solution
Centre (all three): $2$.

Exactly two: French and Spanish only $8 - 2 = 6$; French and German only $5 - 2 = 3$; Spanish and German only $4 - 2 = 2$.

Exactly one: French only $20 - 2 - 6 - 3 = 9$; Spanish only $18 - 2 - 6 - 2 = 8$; German only $12 - 2 - 3 - 2 = 5$.

At least one language: $2 + 6 + 3 + 2 + 9 + 8 + 5 = 35$. None: $40 - 35 = 5$.

(This agrees with $20 + 18 + 12 - 8 - 5 - 4 + 2 = 35$: add the sets, subtract the pairs, add back the triple.)
:::
:::

::: exercise {#exr-inequality level=3}
Prove that for any two finite sets, $n(A \cup B) \le n(A) + n(B)$, with equality exactly when $A$ and $B$ are disjoint. Deduce that if $P(A) + P(B) > 1$, the events $A$ and $B$ cannot be mutually exclusive.
::: solution
By [[#thm-union]], $n(A) + n(B) - n(A \cup B) = n(A \cap B)$, which is at least $0$, so $n(A \cup B) \le n(A) + n(B)$. Equality holds exactly when $n(A \cap B) = 0$, that is, when $A$ and $B$ are disjoint.

For probabilities, in the same way $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. Since $P(A \cup B) \le 1$, if $P(A) + P(B) > 1$ then $P(A \cap B) \ge P(A) + P(B) - 1 > 0$. So $A$ and $B$ can happen together: they are not mutually exclusive.
:::
:::
