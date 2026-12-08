A class asks everyone: "Which fruit do you like best?" Each child puts a sticker of a smiley face next to their fruit on a big poster. Now everyone can see the answers at a glance. A chart made of pictures like this is called a **pictogram**.

## Reading a pictogram {#sec-reading}

::: definition Pictogram {#def-pictogram}
A **pictogram** is a chart that uses small pictures to show numbers. Each group has a row of pictures. We count the pictures to find how many are in the group.
:::

Here is the class poster as a pictogram. Each circle stands for 1 child.

::: widget chart
data: apples=5; bananas=3; grapes=6; oranges=2
type: pictogram
key: 1
xlabel: Fruit
caption: Favourite fruit. One circle stands for 1 child. Count the circles in each row. Which fruit is the favourite? Switch to the tally chart: do you get the same numbers?
:::

::: example Favourite fruit {#ex-fruit}
Use the pictogram. How many children like grapes best? Which fruit got the fewest votes?
::: solution
Count the circles in the grapes row: 1, 2, 3, 4, 5, 6. **6** children like grapes best.

The rows have 5, 3, 6 and 2 circles. The smallest number is 2, so **oranges** got the fewest votes.
:::
:::

::: quiz
How many children are in the class? (Use the fruit pictogram.)
- [ ] 14
- [x] 16
- [ ] 18
::: solution
Add the rows: $5 + 3 + 6 + 2$. $5 + 3 = 8$, $8 + 6 = 14$, $14 + 2 = 16$. Every child voted once, so there are 16 children.
:::
:::

## The key {#sec-key}

Sometimes there are lots of things to show. Drawing one picture for each one takes a long time. So we let one picture stand for more than one thing.

::: definition Key {#def-key}
The **key** of a pictogram tells us how many things one picture stands for. For example: "one star stands for 2 pets".
:::

::: theorem Count in steps of the key {#thm-key}
If one picture stands for 2, count the pictures in twos: 2, 4, 6, … If one picture stands for 5, count in fives. If it stands for 10, count in tens.
:::

::: proof
Each picture is a group of things, and every group is the same size: the number in the key. Counting the pictures in steps of that size counts all the groups, as in [[counting/counting-in-steps]]. So we count every thing.
:::

::: example A key of 2 {#ex-key-2}
In a pictogram of pets, one star stands for 2 pets. The dogs row has 4 stars. How many dogs are there?
::: solution
Count the stars in twos: 2, 4, 6, 8. There are **8** dogs.
:::
:::

::: warning Always read the key first
If a pictogram has 4 stars for dogs, it is tempting to say "4 dogs". But if one star stands for 2, there are 8 dogs. Before you count, find the key and say it out loud: "one star stands for 2".
:::

## Half a picture {#sec-half}

What if a group has 3 pets, and one star stands for 2? Two stars would be 4, which is too many. So we draw one star and **half** a star.

::: theorem Half a picture is half the key {#thm-half}
Half a picture stands for half of the number in the key. If one star stands for 2, half a star stands for 1.
:::

::: proof
A whole star stands for 2 pets. Cut it in half: each half is one of 2 equal parts, so each half stands for 1 pet. In the same way, if one picture stands for 10, half a picture stands for 5.
:::

Here is the whole pets pictogram:

::: widget chart
data: dogs=8; cats=6; fish=4; rabbits=3
type: pictogram
key: 2
symbol: star
xlabel: Pet
caption: Our pets. One star stands for 2 pets. Look at the rabbits row: what does the half star stand for? Switch to the block diagram to check each number.
:::

::: example Reading half pictures {#ex-rabbits}
In the pets pictogram, the rabbits row has 1 star and half a star. How many rabbits are there?
::: solution
One whole star is 2. Half a star is 1. $2 + 1 = 3$. There are **3** rabbits.
:::
:::

::: example A key of 10 {#ex-key-10}
A pictogram shows books read by a class. One square stands for 10 books. The class read 4 squares and half a square of books. How many books is that?
::: solution
Count the whole squares in tens: 10, 20, 30, 40. Half a square stands for half of 10, which is 5. $40 + 5 = 45$. The class read **45** books.
:::
:::

::: quiz
One picture stands for 5 apples. A row has 3 pictures. How many apples is that?
- [ ] 3
- [ ] 8
- [x] 15
::: solution
Count in fives: 5, 10, 15. So it is 15 apples.
:::
:::

## Drawing a pictogram {#sec-drawing}

To draw a pictogram:

1. Choose a picture and a key.
2. For each group, work out how many pictures to draw.
3. Draw the pictures in neat rows, all the same size, lined up on the left.
4. Write the key next to the chart.

::: example Drawing with a key of 2 {#ex-draw}
Draw the row for 7 cars, if one car picture stands for 2 cars.
::: solution
Count in twos: 2, 4, 6. That is 3 pictures for 6 cars. One more car is left: $7 - 6 = 1$. Half a picture stands for 1.

So draw **3 whole pictures and half a picture**.
:::
:::

::: application Pictures everyone can read
Pictograms are used on posters and in newspapers because people can read them quickly, even without reading the words. You only need the key and the pictures.
:::

::: history Charts made of pictures
About 100 years ago, in the city of Vienna, **Otto Neurath** and his team began to make charts in which each small picture stands for a number of people or things. **Marie Neurath** helped plan the charts and **Gerd Arntz** drew the little pictures. Their way of drawing charts was later called Isotype, and today's pictograms grew from it.
:::

::: note For parents and teachers
Start with real objects (one toy for each vote), then stickers (one sticker for each vote), and only then a key of 2, 5 or 10. The big step is the key: children often count pictures as ones, and half pictures are hard to read. Ask "what does one picture stand for?" every time. Keys of 2, 5 and 10 match counting in steps from [[counting/counting-in-steps]]. Next, in [[sorting/block-diagrams]], we stack blocks instead of drawing pictures.
:::

::: summary
- A **pictogram** shows numbers with rows of small pictures.
- The **key** says how many things one picture stands for.
- Count the pictures in steps of the key: in 2s, 5s or 10s.
- Half a picture stands for half the key.
- Always read the key before you count.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-oranges level=1 check="2"}
In the fruit pictogram, one circle stands for 1 child. The oranges row has 2 circles. How many children like oranges best?
::: solution
One circle for each child: **2** children.
:::
:::

::: exercise {#exr-cats level=1 check="6"}
In the pets pictogram, one star stands for 2 pets. The cats row has 3 stars. How many cats are there?
::: solution
Count in twos: 2, 4, 6. There are **6** cats.
:::
:::

::: exercise {#exr-tens level=1 check="30"}
One picture stands for 10 shells. A row has 3 pictures. How many shells is that?
::: solution
Count in tens: 10, 20, 30. That is **30** shells.
:::
:::

::: exercise {#exr-half-ten level=2 check="5"}
One picture stands for 10 children. How many children does half a picture stand for?
::: solution
Half of 10 is 5. Half a picture stands for **5** children.
:::
:::

::: exercise {#exr-more-apples level=2 check="2"}
In the fruit pictogram, how many more children chose apples than bananas?
::: solution
Apples 5, bananas 3. $5 - 3 = 2$. **2** more children chose apples.
:::
:::

::: exercise {#exr-draw-9 level=2}
One picture stands for 2 balls. How many pictures do you draw for 9 balls?
::: solution
Count in twos: 2, 4, 6, 8. That is 4 pictures for 8 balls. 1 ball is left, and half a picture stands for 1. So draw $4\tfrac12$ pictures: **4 whole pictures and half a picture**.
:::
:::

::: exercise {#exr-all-pets level=3 check="21"}
How many pets are in the pets pictogram altogether? (Dogs 4 stars, cats 3 stars, fish 2 stars, rabbits $1\tfrac12$ stars; one star stands for 2.)
::: hint
Find the number of each pet first.
:::
::: solution
Dogs: 8. Cats: 6. Fish: 4. Rabbits: 3.

$8 + 6 = 14$, $14 + 4 = 18$, $18 + 3 = 21$. There are **21** pets.
:::
:::

::: exercise {#exr-wrong-key level=3 check="4"}
Ella reads a row with 4 stars and says "4 dogs". The key says one star stands for 2 dogs. How many dogs did she miss?
::: hint
How many dogs are really in the row?
:::
::: solution
4 stars, counted in twos: 2, 4, 6, 8. There are really 8 dogs. $8 - 4 = 4$. Ella missed **4** dogs.
:::
:::

::: exercise {#exr-books-pictures level=3}
One square stands for 10 books. How many squares do you draw for 25 books?
::: hint
Count in tens, then think about half a square.
:::
::: solution
Count in tens: 10, 20. That is 2 squares for 20 books. $25 - 20 = 5$ books are left, and half a square stands for 5. So draw $2\tfrac12$ squares: **2 whole squares and half a square**.
:::
:::
