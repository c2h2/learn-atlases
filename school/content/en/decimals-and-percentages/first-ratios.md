Maya is making a bead necklace. She follows a pattern: $2$ red beads, then $3$ blue beads, then $2$ red, then $3$ blue, and so on. However long the necklace gets, there are always $2$ red beads **for every** $3$ blue beads. This "for every" is called a **ratio**. Ratios are how recipes, paint mixes, maps and model cars keep things in the right proportion. In this lesson we learn to read ratios, to scale them up and down, and to use the scale of a drawing.

## Ratio as "for every" {#sec-for-every}

::: definition Ratio {#def-ratio}
A **ratio** compares two amounts. "$2$ red beads for every $3$ blue beads" is written $2 : 3$ and read "two to three". The order matters: the ratio of red to blue is $2 : 3$, but the ratio of blue to red is $3 : 2$.
:::

A ratio does not tell us how many beads there are altogether. It tells us how the beads go together: in each group of $5$ beads, $2$ are red and $3$ are blue.

::: widget array
rows: 5
cols: 4
max: 10
split: 2
rotate: false
caption: Each column is one group of the pattern: $2$ red beads above the line for every $3$ blue beads below it. Add more columns: how many red and blue beads are there with $4$ groups? With $6$? Is the ratio still $2 : 3$?
:::

::: example Counting groups {#ex-beads}
Maya's necklace has the pattern $2$ red to $3$ blue, and she uses the pattern $4$ times. How many red beads and how many blue beads does she use?
::: solution
Each time the pattern is used, there are $2$ red and $3$ blue beads.

Red: $4 \times 2 = 8$ beads. Blue: $4 \times 3 = 12$ beads.

So $8$ red and $12$ blue beads. The ratio $8 : 12$ describes the same necklace as $2 : 3$.
:::
:::

::: quiz
In a fruit bowl there are $3$ apples for every $1$ orange. What is the ratio of oranges to apples?
- [ ] $3 : 1$
- [x] $1 : 3$
- [ ] $3 : 4$
- [ ] $1 : 4$
::: solution
The question asks for oranges first: $1$ orange for every $3$ apples, so the ratio is $1 : 3$.
:::
:::

## Scaling up and down {#sec-scaling}

The necklace showed that $2 : 3$ and $8 : 12$ describe the same pattern. Multiplying both numbers of a ratio by the same number gives an **equivalent ratio**.

::: theorem Equivalent ratios {#thm-equivalent}
If both parts of a ratio are multiplied by the same number, or divided by the same number, the new ratio is **equivalent**: it describes the same mix. For example $2 : 3 = 4 : 6 = 8 : 12$, and $10 : 15 = 2 : 3$.
:::

::: proof
The ratio $2 : 3$ means the amounts come in groups of $2$ and $3$. Taking $4$ such groups gives $4 \times 2$ and $4 \times 3$, so $8 : 12$ is the same mix, just more of it. Dividing goes the other way: $10 : 15$ can be split into $5$ equal groups of $2 : 3$. The mix in each group is the same, so the mix overall is the same.
:::

This is how recipes are scaled for more or fewer people.

::: example Scaling a recipe {#ex-recipe}
A pancake recipe for $4$ people uses $100$ g of flour, $2$ eggs and $300$ ml of milk. How much of each is needed for (a) $8$ people; (b) $6$ people?
::: solution
(a) $8$ people is twice as many as $4$, so double everything: $200$ g flour, $4$ eggs, $600$ ml milk.

(b) $6$ people is not a whole number of lots of $4$, so first find the amounts for $2$ people by halving: $50$ g flour, $1$ egg, $150$ ml milk. Then $6$ people is $3$ lots of $2$ people:

- flour: $3 \times 50 = 150$ g;
- eggs: $3 \times 1 = 3$;
- milk: $3 \times 150 = 450$ ml.
:::
:::

::: warning Multiply, do not add
To scale the ratio $2 : 3$, it is wrong to add the same number to both parts: $2 : 3$ is not the same as $4 : 5$. With $2$ red and $3$ blue, red is $2$ out of every $5$ beads; with $4$ red and $5$ blue, red is $4$ out of every $9$, which is a different mix. Always **multiply** or **divide** both parts by the same number.
:::

::: example Squash and water {#ex-squash}
Orange squash is mixed with water in the ratio $1 : 4$. How much water is needed for $250$ ml of squash? How much drink does that make?
::: solution
$1$ part squash to $4$ parts water. Here $1$ part is $250$ ml.

Water: $4$ parts, $4 \times 250 = 1000$ ml, which is $1$ litre.

Drink: $250 + 1000 = 1250$ ml, which is $1.25$ litres.
:::
:::

## Ratios and fractions of the whole {#sec-fractions}

A ratio compares a part with a part. Often we want to compare a part with the whole.

::: theorem From a ratio to fractions {#thm-fraction}
If two amounts are in the ratio $a : b$, then the whole is made of $a + b$ equal parts. The first amount is $\frac{a}{a+b}$ of the whole and the second is $\frac{b}{a+b}$ of the whole.
:::

::: proof
In the ratio $2 : 3$ the beads come in groups of $2 + 3 = 5$. In every group, $2$ of the $5$ beads are red. Since every group is the same, $2$ out of every $5$ beads in the whole necklace are red: $\frac{2}{5}$ of the beads. In the same way $\frac{3}{5}$ are blue.
:::

::: widget fractionbar
fractions: 2/5
caption: In the ratio $2 : 3$ there are $5$ parts in all, and red is $2$ of them: $\frac{2}{5}$ of the whole. What fraction is blue? Write both as percentages too.
:::

::: example Children in a class {#ex-class}
In a class of $36$ children, the ratio of boys to girls is $4 : 5$. How many boys and how many girls are there?
::: solution
The ratio has $4 + 5 = 9$ parts. So $\frac{4}{9}$ of the class are boys and $\frac{5}{9}$ are girls.

One part: $36 \div 9 = 4$ children.

Boys: $4 \times 4 = 16$. Girls: $5 \times 4 = 20$.

Check: $16 + 20 = 36$. ✓
:::
:::

::: quiz
Paint is mixed $1$ part white to $3$ parts blue. What fraction of the paint is white?
- [ ] $\frac{1}{3}$
- [x] $\frac{1}{4}$
- [ ] $\frac{3}{4}$
- [ ] $\frac{1}{2}$
::: solution
There are $1 + 3 = 4$ parts in all, and $1$ of them is white: $\frac{1}{4}$, which is $25\%$.
:::
:::

## Scale drawings and maps {#sec-scale}

A plan of a house or a map of a town has to be much smaller than the real thing. Every length is made smaller in the same ratio, so that the shapes stay the same.

::: definition Scale {#def-scale}
The **scale** of a drawing or map says what a length on the drawing stands for in real life, for example "$1$ cm stands for $2$ m". Every length on the drawing is multiplied by the same number to get the real length.
:::

::: theorem Using a scale {#thm-scale}
If $1$ cm on a drawing stands for $k$ in real life, then a length of $n$ cm on the drawing stands for $n \times k$ in real life. Going back, a real length is divided by $k$ to find the length on the drawing.
:::

::: proof
The drawing is made of centimetres, and each centimetre stands for the same real length $k$. A line $n$ cm long is $n$ of these centimetres end to end, so it stands for $n$ lots of $k$. To go back from a real length, we ask how many lots of $k$ fit into it, which is a division.
:::

::: example A bedroom plan {#ex-plan}
A plan of a bedroom uses the scale $1$ cm to $2$ m. On the plan the room is $4$ cm long and $3$ cm wide. How big is the real room?
::: solution
Length: $4 \times 2 = 8$ m. Width: $3 \times 2 = 6$ m.

The real room is $8$ m long and $6$ m wide.
:::
:::

::: example A walk on a map {#ex-map}
On a map, $1$ cm stands for $500$ m. The path from the school to the park is $7$ cm long on the map. How long is the real path, in kilometres?
::: solution
$7 \times 500 = 3500$ m. Since $1000$ m $= 1$ km, $3500$ m $= 3.5$ km.
:::
:::

::: application Models and maps
Model trains and cars are often built to a scale: the real thing is a fixed number of times bigger than the model. Maps often write their scale as a ratio such as $1 : 25\,000$, which means that $1$ cm on the map is $25\,000$ cm, or $250$ m, on the ground.
:::

::: history Ratios long ago
About $2300$ years ago the Greek mathematician Euclid set out a careful theory of ratio and proportion in Book V of his *Elements*, building on the work of Eudoxus. In China, *The Nine Chapters on the Mathematical Art*, written about $2000$ years ago, has a whole chapter on exchanging one kind of grain for another at fixed rates, such as millet for rice. Its methods scale amounts in a given ratio, just as we scale a recipe.
:::

::: note For parents and teachers
Cooking is the best place to practise ratio at home: double a recipe, halve it, or scale it for three people. Mixing squash or paint, and looking at the scale on a map, help too. Expect children to add instead of multiply when scaling ($2 : 3 \to 4 : 5$), to mix up the order of a ratio, and to confuse "$2$ to $3$" with "$2$ out of $3$" (it is $2$ out of $5$). Drawing the groups as rows of counters makes each of these clear. Ratio and proportion continue in the next stage.
:::

## Where this leads {#sec-leads}

The next stage takes ratio further: simplifying ratios in [[ratio-and-proportion/ratio]], sharing an amount in a ratio in [[ratio-and-proportion/sharing-in-a-ratio]], and direct proportion and best buys in [[ratio-and-proportion/direct-proportion]].

::: summary
- A **ratio** such as $2 : 3$ means "$2$ for every $3$"; the order matters.
- Multiplying or dividing both parts by the same number gives an **equivalent ratio**.
- Scaling a recipe means multiplying every amount by the same number.
- In the ratio $a : b$ there are $a + b$ parts; the first amount is $\frac{a}{a+b}$ of the whole.
- To share in a ratio, find one part first, then multiply.
- A **scale** says what $1$ cm stands for; multiply drawing lengths by it to get real lengths.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-blue level=1 check="10"}
In a bag there are $3$ red marbles for every $2$ blue marbles. There are $15$ red marbles. How many blue marbles are there?
::: solution
$15$ red is $5$ lots of $3$. So there are $5$ lots of $2$ blue: $5 \times 2 = 10$ blue marbles.
:::
:::

::: exercise {#exr-eggs level=1 check="6"}
A recipe uses $2$ eggs to make $6$ pancakes. How many eggs are needed for $18$ pancakes?
::: solution
$18$ pancakes is $3$ times as many as $6$, so use $3$ times as many eggs: $3 \times 2 = 6$ eggs.
:::
:::

::: exercise {#exr-scale level=1 check="35"}
On a plan, $1$ cm stands for $5$ m. A wall on the plan is $7$ cm long. How long is the real wall, in metres?
::: solution
$7 \times 5 = 35$ m.
:::
:::

::: exercise {#exr-back level=2 check="8"}
On the same plan ($1$ cm stands for $5$ m), how long would a $40$ m fence be drawn, in centimetres?
::: solution
Each centimetre stands for $5$ m, so count how many lots of $5$ m are in $40$ m: $40 \div 5 = 8$ cm.
:::
:::

::: exercise {#exr-paint level=2 check="6"}
Green paint is made by mixing yellow and blue in the ratio $2 : 3$. How many litres of blue are needed with $4$ litres of yellow?
::: solution
$4$ litres of yellow is $2$ lots of $2$ litres. So use $2$ lots of $3$ litres of blue: $6$ litres.
:::
:::

::: exercise {#exr-girls level=2 check="18"}
There are $30$ children in a class, and the ratio of boys to girls is $2 : 3$. How many girls are there?
::: solution
There are $2 + 3 = 5$ parts, so one part is $30 \div 5 = 6$ children. Girls: $3 \times 6 = 18$.

Check: boys $2 \times 6 = 12$, and $12 + 18 = 30$. ✓
:::
:::

::: exercise {#exr-squash level=2 check="250"}
Squash and water are mixed in the ratio $1 : 3$ to make $1$ litre of drink. How many millilitres of squash are used?
::: solution
There are $1 + 3 = 4$ parts. $1$ litre is $1000$ ml, so one part is $1000 \div 4 = 250$ ml. Squash is $1$ part: $250$ ml.
:::
:::

::: exercise {#exr-fraction level=3 check="2/5"}
A necklace has red and blue beads in the ratio $2 : 3$. What fraction of the beads are red?
::: hint
How many beads are in one group of the pattern?
:::
::: solution
Each group has $2 + 3 = 5$ beads, and $2$ of them are red. So $\frac{2}{5}$ of the beads are red.
:::
:::

::: exercise {#exr-flour level=3 check="750"}
A cake recipe for $4$ people uses $300$ g of flour. How much flour is needed for $10$ people?
::: hint
Find the flour for $2$ people first.
:::
::: solution
For $2$ people: $300 \div 2 = 150$ g. $10$ people is $5$ lots of $2$ people: $5 \times 150 = 750$ g.
:::
:::

::: exercise {#exr-map level=3 check="1.5"}
A map has the scale $1 : 25\,000$. Two villages are $6$ cm apart on the map. How far apart are they in real life, in kilometres?
::: hint
$1$ cm on the map is $25\,000$ cm in real life. How many metres is that?
:::
::: solution
$1$ cm on the map stands for $25\,000$ cm. Since $100$ cm $= 1$ m, that is $25\,000 \div 100 = 250$ m.

$6$ cm on the map: $6 \times 250 = 1500$ m. Since $1000$ m $= 1$ km, that is $1.5$ km.
:::
:::
