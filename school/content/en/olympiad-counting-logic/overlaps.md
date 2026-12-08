There are 30 children in a class. The teacher asks: "Who likes football?" and 18 hands go up. "Who likes swimming?" and 15 hands go up. $18 + 15 = 33$ hands, but there are only 30 children! Nobody put up two hands at once, and every child likes at least one of the two. So what happened? Some children put their hand up **both** times. In this lesson we learn to count groups that overlap, so that nobody is counted twice and nobody is missed.

## Two circles {#sec-two}

::: definition Venn diagram {#def-venn}
A **Venn diagram** shows groups as circles inside a box. Everything in a circle belongs to that group. The part where two circles cross is the **overlap**: things that belong to **both** groups. Things outside all the circles belong to none of the groups; they are still inside the box, which holds everything we are counting.
:::

Back to the class. Put the football fans in one circle and the swimmers in the other. The 3 extra hands came from children who were counted twice, once in each circle. So 3 children like both.

| region | children |
|---|---|
| football only | $18 - 3 = 15$ |
| both | $3$ |
| swimming only | $15 - 3 = 12$ |
| total | $15 + 3 + 12 = 30$ ✓ |

::: widget venn
sets: 2
labels: Football; Swimming
expr: Football & Swimming
caption: The shaded overlap holds the 3 children who like both. Type `Football | Swimming` to shade everyone who likes at least one, or `(Football | Swimming)'` to shade those who like neither.
:::

::: theorem Two overlapping groups {#thm-two}
For two groups $A$ and $B$:
$$
\text{(in } A \text{ or } B \text{ or both)} = \text{(in } A) + \text{(in } B) - \text{(in both)}.
$$ {#eq-two}
This is the **inclusion–exclusion principle** for two groups: include both groups, then exclude the overlap once.
:::

::: proof
Look at where each child sits. A child in $A$ only is counted once, in "$A$". A child in $B$ only is counted once, in "$B$". A child in the overlap is counted twice, in "$A$" and in "$B$", so we take them away once. Now every child in the circles is counted exactly once.
:::

::: example Cats and dogs {#ex-pets}
In a class of 25 children, 12 have a cat, 9 have a dog and 4 have both. How many have a cat or a dog? How many have neither?
::: solution
By [[#eq-two]]: cat or dog $= 12 + 9 - 4 = 17$ children.

Neither $= 25 - 17 = 8$ children.
:::
:::

::: example Multiples of 2 or 3 {#ex-multiples}
How many of the numbers from 1 to 30 are a multiple of 2 or a multiple of 3 (or both)?
::: solution
- Multiples of 2: $2, 4, \dots, 30$. That is $30 \div 2 = 15$ numbers.
- Multiples of 3: $3, 6, \dots, 30$. That is $30 \div 3 = 10$ numbers.
- Both: a number that is a multiple of 2 and of 3 is a multiple of 6: $6, 12, 18, 24, 30$. That is 5 numbers.

$15 + 10 - 5 = 20$ numbers.
:::
:::

::: warning "Only" is not the same as "in"
"12 have a cat" includes the 4 who also have a dog. "Only a cat" means $12 - 4 = 8$. Read every number carefully: does it count the whole circle, or only the part outside the overlap? A good habit is to write the numbers into the diagram, starting with the overlap.
:::

::: quiz
In a group, 10 children play the piano, 7 play the violin and 3 play both. How many play the piano but not the violin?
- [ ] 3
- [x] 7
- [ ] 10
::: solution
The 10 piano players include the 3 who play both, so piano only is $10 - 3 = 7$.
:::
:::

## Finding the overlap {#sec-find}

Often the overlap is the thing we do not know. Then [[#eq-two]] can be used backwards.

::: example Swimmers and cyclists {#ex-find-overlap}
In a club of 40 children, 26 swim, 21 cycle and 5 do neither. How many do both?
::: solution
First find how many are in the circles: $40 - 5 = 35$ children swim or cycle.

The circles together hold $26 + 21 = 47$ counts, but only 35 children. The extra $47 - 35 = 12$ counts come from the children counted twice. So **12** do both.
:::
:::

::: example The smallest overlap {#ex-smallest}
In a class of 20 children, 14 like apples and 11 like pears. What is the smallest possible number who like both?
::: solution
There are only 20 children, but the two groups give $14 + 11 = 25$ counts. Even if every child is in at least one circle, at least $25 - 20 = 5$ counts must be repeats. So **at least 5** children like both.

This can happen: 9 like apples only, 5 like both, 6 like pears only, and $9 + 5 + 6 = 20$.
:::
:::

## Three circles {#sec-three}

With three groups there are more regions: three "only" parts, three parts where two circles cross, and one middle part in all three.

::: theorem Three overlapping groups {#thm-three}
For three groups $A$, $B$ and $C$, the number in at least one of them is
$$
A + B + C - (\text{both } A, B) - (\text{both } A, C) - (\text{both } B, C) + (\text{all three}).
$$ {#eq-three}
Here "$A$" means the number in $A$, "both $A, B$" the number in $A$ and $B$ (whether or not they are also in $C$), and so on.
:::

::: proof
Check that each person in the circles is counted exactly once.

- In **one** group only: counted once in the first part, and in no overlaps. Total 1.
- In exactly **two** groups, say $A$ and $B$: counted twice in $A + B + C$, taken away once in "both $A, B$". Total $2 - 1 = 1$.
- In **all three**: counted 3 times in $A + B + C$, taken away 3 times in the three overlaps, then added back once. Total $3 - 3 + 1 = 1$.
:::

::: widget venn
sets: 3
labels: Art; Music; Sport
expr: Art & Music & Sport
caption: Three clubs. The shaded middle is the children in all three. Try `Art & Music` to see everyone in both Art and Music — notice it includes the middle. Try `Art - (Music | Sport)` for Art only.
:::

::: example Three clubs {#ex-clubs}
Every child in a school group goes to at least one club. 15 do Art, 12 do Music and 14 do Sport. 5 do Art and Music, 6 do Art and Sport, 4 do Music and Sport, and 2 do all three. How many children are in the group? How many do Art only?
::: solution
By [[#eq-three]]:
$$
15 + 12 + 14 - 5 - 6 - 4 + 2 = 28 \text{ children.}
$$
For Art only, fill the diagram from the middle outwards:

- all three: 2;
- Art and Music but not Sport: $5 - 2 = 3$;
- Art and Sport but not Music: $6 - 2 = 4$;
- Art only: $15 - 2 - 3 - 4 = 6$.

So **6** children do Art only.
:::
:::

::: example Numbers to 60 {#ex-sixty}
How many of the numbers from 1 to 60 are multiples of 2, 3 or 5?
::: solution
- Multiples of 2: 30. Of 3: 20. Of 5: 12.
- Multiples of 2 and 3 (that is, of 6): 10. Of 2 and 5 (of 10): 6. Of 3 and 5 (of 15): 4.
- Multiples of 2, 3 and 5 (of 30): 2.

$30 + 20 + 12 - 10 - 6 - 4 + 2 = 44$ numbers.
:::
:::

::: history Venn's circles
The English logician **John Venn** published his overlapping-circle diagrams in 1880, as a way of picturing reasoning about groups. Diagrams of this kind had been drawn before him, but they are now named after him. Today they are used everywhere, from maths lessons to science and business.
:::

::: note For parents and teachers
Use two hoops on the floor and real objects (toys, cards with children's names) to make the overlap physical: a child who likes both must stand where the hoops cross. Always fill a Venn diagram from the middle outwards. The typical mistakes are adding the two groups without subtracting the overlap, and confusing "12 have a cat" with "12 have only a cat". Sorting with two properties was met in [[sorting/sorting-things]].
:::

## Where this leads {#sec-next}

Venn diagrams return in secondary school for sets and probability, in [[probability-and-statistics/venn-diagrams-and-sets]]. Inclusion–exclusion is used with complementary counting in [[olympiad-combinatorics-1/counting-techniques]], and its general form for any number of groups is in [[olympiad-combinatorics-2/inclusion-exclusion]].

::: summary
- A **Venn diagram** shows overlapping groups as circles; the **overlap** holds things in both.
- Two groups: in $A$ or $B$ $=$ $A + B -$ both. The overlap was counted twice.
- Use it backwards to find the overlap: overlap $=$ $A + B -$ (in $A$ or $B$).
- Three groups: add the three groups, subtract the three overlaps, add back the middle.
- "In $A$" and "only in $A$" are different; fill the diagram from the middle outwards.
- Neither $=$ everyone $-$ (in at least one group).
:::

## Exercises {#sec-exercises}

::: exercise {#exr-music level=1 check="14"}
In a group, 10 children play the piano, 7 play the violin and 3 play both. How many play at least one of the two?
::: solution
$10 + 7 - 3 = 14$. The 3 who play both were counted in both groups, so we take them away once.
:::
:::

::: exercise {#exr-neither level=1 check="7"}
There are 28 children in a class. 16 like maths, 9 like art and 4 like both. How many like neither?
::: solution
Maths or art: $16 + 9 - 4 = 21$. Neither: $28 - 21 = 7$.
:::
:::

::: exercise {#exr-both level=2 check="9"}
In a class of 32 children, 20 can swim, 18 can ride a bike and 3 can do neither. How many can do both?
::: solution
Swim or ride: $32 - 3 = 29$. Counts: $20 + 18 = 38$. The extra $38 - 29 = 9$ counts come from children counted twice, so **9** can do both.
:::
:::

::: exercise {#exr-3-or-5 level=2 check="23"}
How many of the numbers from 1 to 50 are multiples of 3 or of 5?
::: solution
Multiples of 3: $3, 6, \dots, 48$, that is 16. Multiples of 5: 10. Multiples of both are multiples of 15: $15, 30, 45$, that is 3.

$16 + 10 - 3 = 23$.
:::
:::

::: exercise {#exr-readers level=2 check="25"}
Every child in a reading club reads at least one of comics, novels and poems. 15 read comics, 13 read novels and 10 read poems. 6 read comics and novels, 4 read comics and poems, 5 read novels and poems, and 2 read all three. How many children are in the club?
::: solution
By the three-group rule: $15 + 13 + 10 - 6 - 4 - 5 + 2 = 25$.
:::
:::

::: exercise {#exr-comics-only level=3 check="7"}
In the reading club of the last exercise, how many children read comics only?
::: hint
Fill the Venn diagram from the middle: start with the 2 who read all three.
:::
::: solution
All three: 2. Comics and novels but not poems: $6 - 2 = 4$. Comics and poems but not novels: $4 - 2 = 2$.

Comics only: $15 - 2 - 4 - 2 = 7$.
:::
:::

::: exercise {#exr-least-both level=3 check="11"}
In a class of 30 children, 22 like apples and 19 like bananas. What is the **smallest** possible number of children who like both?
::: hint
The two groups give $22 + 19$ counts, but there are only 30 children.
:::
::: solution
$22 + 19 = 41$ counts for at most 30 children, so at least $41 - 30 = 11$ counts are repeats: at least **11** like both.

It can happen: 11 like apples only, 11 like both, 8 like bananas only, and $11 + 11 + 8 = 30$.
:::
:::

::: exercise {#exr-hundred level=3 check="26"}
How many of the numbers from 1 to 100 are **not** multiples of 2, 3 or 5?
::: hint
First count the numbers that **are** multiples of 2, 3 or 5, using three groups.
:::
::: solution
Multiples of 2: 50. Of 3: 33. Of 5: 20.
Of 6: 16. Of 10: 10. Of 15: 6.
Of 30: 3.

Multiples of 2, 3 or 5: $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$.

Not multiples: $100 - 74 = 26$.
:::
:::

::: exercise {#exr-most-both level=3 check="19"}
In the class of 30 from [[#exr-least-both]] (22 like apples, 19 like bananas), what is the **largest** possible number who like both?
::: hint
The overlap is part of both circles. Can it be bigger than the smaller circle?
:::
::: solution
The children who like both are all among the 19 who like bananas, so there are at most 19. It can happen: if all 19 banana fans also like apples, then 19 like both, 3 like apples only, and $8$ like neither: $19 + 3 + 8 = 30$. So the largest number is **19**.
:::
:::
