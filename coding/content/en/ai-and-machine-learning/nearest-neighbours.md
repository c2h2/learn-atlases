A field biologist on an Antarctic island weighs a penguin and measures the length of its flipper: $203$ mm and $4.6$ kg. Two species nest on the island, Adélie and Gentoo, and she has a notebook of ten birds whose species she knows for certain. Which species is the new bird most likely to be?

You probably already know how you would answer. Look through the notebook for the birds most *like* this one — similar flipper, similar weight — and go with their species. That common-sense method is one of the oldest and most useful algorithms in machine learning, the **$k$-nearest-neighbours classifier**, usually shortened to **$k$-NN**. It has almost no training at all: the model *is* the notebook. All the work happens when a question is asked, and it depends entirely on one idea, how to measure whether two examples are "similar". In this chapter we make that idea precise, program the classifier in a dozen lines of Python, and discover the two decisions that make it work well or badly: how many neighbours to ask, and how to put the features on a fair scale.

Here is the biologist's notebook. All the data in this chapter are invented, but the sizes are realistic: Gentoo penguins are the larger species.

| bird | flipper (mm) | mass (kg) | species |
|---|---|---|---|
| 1 | 186 | 3.6 | Adélie |
| 2 | 190 | 3.8 | Adélie |
| 3 | 193 | 3.4 | Adélie |
| 4 | 181 | 3.9 | Adélie |
| 5 | 195 | 4.2 | Adélie |
| 6 | 210 | 4.9 | Gentoo |
| 7 | 215 | 5.4 | Gentoo |
| 8 | 222 | 5.6 | Gentoo |
| 9 | 212 | 4.4 | Gentoo |
| 10 | 220 | 5.0 | Gentoo |

## Measuring similarity with distance

Each bird is a feature vector with two numbers, so we can draw it as a point on a graph, flipper length across and mass up. Birds that are alike are close together on that graph. "Most similar" therefore becomes "nearest", and nearness is measured with the distance formula you know from Pythagoras' theorem.

::: definition Euclidean distance {#def-euclid}
The **Euclidean distance** between two feature vectors $\mathbf{p} = (p_1, \dots, p_d)$ and $\mathbf{q} = (q_1, \dots, q_d)$ is

$$
d(\mathbf{p}, \mathbf{q}) = \sqrt{(p_1 - q_1)^2 + (p_2 - q_2)^2 + \dots + (p_d - q_d)^2} .
$$ {#eq-euclid}

For $d = 2$ this is the length of the straight line joining two points on a graph; for $d = 3$, the straight-line distance in space. For more features we cannot draw the picture, but the formula works in exactly the same way.
:::

In Python the function `math.dist` (available since Python 3.8) computes this formula for two tuples or lists of the same length: `math.dist((0, 0), (3, 4))` is `5.0`.

Euclidean distance is not the only sensible choice. If you walk between two points in a city laid out in a grid of streets, the distance you actually travel is the sum of the distances along and across, not the straight line.

::: definition Manhattan distance {#def-manhattan}
The **Manhattan distance** (or *taxicab distance*) between $\mathbf{p}$ and $\mathbf{q}$ is

$$
d_1(\mathbf{p}, \mathbf{q}) = \lvert p_1 - q_1\rvert + \lvert p_2 - q_2\rvert + \dots + \lvert p_d - q_d\rvert .
$$
:::

::: example Two distances {#ex-distance}
Find the Euclidean and Manhattan distances from the new bird, $(203, 4.6)$, to bird 6, $(210, 4.9)$, and to bird 5, $(195, 4.2)$. Which is nearer by each measure?
::: solution
To bird 6 the differences are $210 - 203 = 7$ and $4.9 - 4.6 = 0.3$. The Euclidean distance is $\sqrt{7^2 + 0.3^2} = \sqrt{49.09} \approx 7.01$ and the Manhattan distance is $7 + 0.3 = 7.3$.

To bird 5 the differences are $195 - 203 = -8$ and $4.2 - 4.6 = -0.4$. The Euclidean distance is $\sqrt{64 + 0.16} = \sqrt{64.16} \approx 8.01$ and the Manhattan distance is $8 + 0.4 = 8.4$.

By both measures bird 6, a Gentoo, is nearer. Notice something worrying, though: in both calculations the flipper difference ($7$ or $8$) is far bigger than the mass difference ($0.3$ or $0.4$), so the mass hardly affects the answer at all. We return to this in [[#sec-scaling]].
:::
:::

## The $k$-nearest-neighbours classifier

With a distance in hand the method can be stated exactly.

::: algorithm $k$-nearest-neighbours classification {#alg-knn}
```text
INPUT  training examples (x_1, y_1), ..., (x_n, y_n), a query x, a whole number k >= 1
FOR i <- 1 TO n
    d_i <- distance(x, x_i)
ENDFOR
sort the training examples by d_i, smallest first
take the first k of them: the k nearest neighbours of x
OUTPUT the label that occurs most often among those k neighbours
       (on a tie, use a fixed rule, e.g. the label of the nearest)
```
:::

Compare this with the four questions of [[ai-and-machine-learning/how-machines-learn]]. The model is the whole training set together with $k$ and the choice of distance. "Training" consists only of storing the examples, which is why $k$-NN is called a **lazy learner**. Prediction is where the work is. The number $k$ is not learned from the data by the algorithm; a number like this, chosen by the person building the model, is called a **hyperparameter**.

Python's `sorted` with a `key` function does the sorting, and `collections.Counter` counts the votes.

::: example A $k$-NN classifier in Python {#ex-knn-code}
Write a function `knn(query, data, k)` and use it to classify the new bird $(203, 4.6)$ with $k = 1$, $3$ and $5$. Also print the five nearest birds with their distances.
::: solution
```python
from collections import Counter
from math import dist

# (flipper length in mm, body mass in kg), species
penguins = [((186, 3.6), "Adelie"), ((190, 3.8), "Adelie"), ((193, 3.4), "Adelie"),
            ((181, 3.9), "Adelie"), ((195, 4.2), "Adelie"),
            ((210, 4.9), "Gentoo"), ((215, 5.4), "Gentoo"), ((222, 5.6), "Gentoo"),
            ((212, 4.4), "Gentoo"), ((220, 5.0), "Gentoo")]

def knn(query, data, k):
    """Predict the label of query by a majority vote of its k nearest neighbours."""
    by_distance = sorted(data, key=lambda ex: dist(query, ex[0]))
    votes = Counter(label for features, label in by_distance[:k])
    return votes.most_common(1)[0][0]

query = (203, 4.6)
for features, label in sorted(penguins, key=lambda ex: dist(query, ex[0]))[:5]:
    print(features, label, round(dist(query, features), 2))
for k in (1, 3, 5):
    print("k =", k, "->", knn(query, penguins, k))
```

Output:

```text
(210, 4.9) Gentoo 7.01
(195, 4.2) Adelie 8.01
(212, 4.4) Gentoo 9.0
(193, 3.4) Adelie 10.07
(215, 5.4) Gentoo 12.03
k = 1 -> Gentoo
k = 3 -> Gentoo
k = 5 -> Gentoo
```

Each training example is a pair `(features, label)`, so `ex[0]` is the feature tuple, and `key=lambda ex: dist(query, ex[0])` sorts the examples by their distance from the query. The slice `by_distance[:k]` keeps the first $k$. `Counter` counts the labels, and `most_common(1)` returns a list holding the single most common `(label, count)` pair, so `[0][0]` extracts the label.

With $k = 1$ the nearest bird is a Gentoo. With $k = 3$ the votes are Gentoo, Adélie, Gentoo: two to one for Gentoo. With $k = 5$ they are three to two. The answer is the same each time, but the margins are narrow: this bird lies between the two groups, and the honest summary is "probably Gentoo".
:::
:::

::: warning Ties and an even $k$
With two classes and an even $k$, the vote can tie: with $k = 4$ the new bird's neighbours are two Gentoos and two Adélies. Our function then returns whichever label `Counter` met first — by Python's documented rule, elements with equal counts keep the order in which they were first encountered — which is the label of the nearest neighbour. That is a reasonable rule, but only because we checked; a different implementation might break ties alphabetically or at random. For two classes choose an odd $k$, and for more classes decide and document a tie rule. Ties in *distance* (two examples equally far away) are a second source of arbitrary choices: `sorted` is stable, so the one listed first in the data wins.
:::

A useful fact about the simplest case, $k = 1$, explains both its appeal and its danger.

::: theorem 1-NN fits its training data {#thm-1nn}
If no two training examples have the same feature vector with different labels, then the $1$-nearest-neighbour classifier predicts every training example's own label correctly: its training error is zero.
:::

::: proof
Take a training example $(\mathbf{x}_i, y_i)$ and use it as the query. Its distance to itself is $0$, and every other training example $\mathbf{x}_j$ has distance $d(\mathbf{x}_i, \mathbf{x}_j) \ge 0$. If $d(\mathbf{x}_i, \mathbf{x}_j) = 0$ then $\mathbf{x}_j = \mathbf{x}_i$, and by assumption $y_j = y_i$. So whichever example is chosen as the nearest neighbour, at distance $0$, has the label $y_i$, and the prediction is correct.
:::

Zero training error sounds perfect, but it only says that $1$-NN remembers what it was told. It says nothing about new birds, and it means that a single wrongly labelled example in the notebook will be copied faithfully into every prediction near it.

::: example One bad label {#ex-bad-label}
Suppose an eleventh bird, $(188, 3.7)$, was written down as a Gentoo by mistake: it is really an Adélie, like its neighbours. Classify a new bird $(187, 3.7)$ with $k = 1$ and with $k = 3$.
::: solution
The nearest bird to $(187, 3.7)$ is the mislabelled one, at distance $1$; the next two are bird 1, $(186, 3.6)$, at distance $\sqrt{1 + 0.01} \approx 1.005$, and bird 2, $(190, 3.8)$, at about $3.00$. Adding the extra bird to the list and running the function of [[#ex-knn-code]]:

```python
query = (187, 3.7)
for k in (1, 3):
    print("k =", k, "->", knn(query, penguins, k))
```

Output:

```text
k = 1 -> Gentoo
k = 3 -> Adelie
```

With $k = 1$ the mistake decides the answer. With $k = 3$ it is outvoted two to one by its correctly labelled neighbours. Larger $k$ makes the classifier less sensitive to individual noisy examples — at the price, as we see next, of blurring genuine fine detail.
:::
:::

## Choosing $k$

The choice of $k$ is a trade-off.

- **Small $k$** follows the data closely. The boundary between the regions classified as each species is jagged and wraps around single examples, including wrong ones. The model is *too flexible*: it fits noise.
- **Large $k$** smooths everything out. In the extreme case $k = n$, every query has the whole training set as its neighbours, so $k$-NN predicts the most common label everywhere, whatever the features say. The model is *too rigid*.

The right $k$ lies in between and depends on the data. Because $k$ is a hyperparameter, it must be chosen by measuring how well each value predicts examples that the classifier has *not* been given. A neat way to do that with a small dataset is **leave-one-out**: take each example out in turn, classify it using all the others, and count how often the prediction is right.

::: example Choosing $k$ by leave-one-out {#ex-loo}
Twelve students recorded their hours of sleep, their minutes of screen time after 10 pm, and whether they felt rested the next day. Hours have been divided by $10$ and minutes by $100$ so that both features lie between $0$ and $1$ (see [[#sec-scaling]] for why). Find the leave-one-out accuracy for $k = 1, 3, 5, 7, 9, 11$.
::: solution
```python
from collections import Counter
from math import dist

def knn(query, data, k):
    by_distance = sorted(data, key=lambda ex: dist(query, ex[0]))
    votes = Counter(label for features, label in by_distance[:k])
    return votes.most_common(1)[0][0]

def leave_one_out(data, k):
    """Predict each example from all the others; return the fraction correct."""
    correct = 0
    for i, (features, label) in enumerate(data):
        others = data[:i] + data[i + 1:]
        if knn(features, others, k) == label:
            correct += 1
    return correct / len(data)

# (hours of sleep / 10, minutes of screen time after 10 pm / 100), rested?
nights = [((0.85, 0.10), "yes"), ((0.70, 0.60), "no"), ((0.90, 0.00), "yes"),
          ((0.60, 0.90), "no"), ((0.75, 0.20), "yes"), ((0.65, 0.30), "no"),
          ((0.80, 0.45), "yes"), ((0.55, 0.15), "no"), ((0.70, 0.05), "yes"),
          ((0.80, 0.80), "no"), ((0.65, 0.70), "no"), ((0.95, 0.30), "yes")]
for k in (1, 3, 5, 7, 9, 11):
    print("k =", k, "accuracy", round(leave_one_out(nights, k), 3))
```

Output:

```text
k = 1 accuracy 0.667
k = 3 accuracy 0.75
k = 5 accuracy 0.75
k = 7 accuracy 0.75
k = 9 accuracy 0.75
k = 11 accuracy 0.0
```

`data[:i] + data[i + 1:]` is a new list with example `i` left out, so the example being predicted is never its own neighbour — otherwise $1$-NN would score $100\%$ by [[#thm-1nn]], which tells us nothing.

$k = 1$ gets $8$ of the $12$ right; $k$ from $3$ to $9$ get $9$. The result for $k = 11$ is striking: *every* prediction is wrong. There are $6$ "yes" and $6$ "no" nights. Leave out a "yes" and the other $11$ contain $5$ "yes" and $6$ "no", so the vote of all $11$ says "no"; leave out a "no" and it says "yes". With $k$ equal to the number of remaining examples the classifier ignores the features entirely, and here that is worse than guessing. A sensible choice is $k = 3$ or $5$: as good as any value tried, and still local. With only twelve examples, the differences between $0.667$ and $0.75$ are one prediction, so we should not read too much into them.
:::
:::

::: quiz
A $k$-NN classifier is trained on $200$ examples, $120$ labelled "cat" and $80$ "dog". What does it predict for every query if $k = 200$?
- [ ] It depends on the query
- [x] "cat" for every query
- [ ] "dog" for every query
- [ ] It cannot make a prediction
::: solution
With $k = 200$ the neighbours of any query are all $200$ training examples, so the vote is always $120$ to $80$ for "cat". The features no longer matter at all. This is the most extreme case of a $k$ that is too large; it is also the "majority class" baseline that every real classifier should beat ([[ai-and-machine-learning/training-and-testing]]).
:::
:::

## Putting features on the same scale {#sec-scaling}

In [[#ex-distance]] we noticed that flipper lengths differ by several millimetres while masses differ by a few tenths of a kilogram. Distance adds the squared differences, so the feature with the larger numbers drowns the other one out. The units we happen to choose decide which feature matters — measure mass in grams instead of kilograms and suddenly mass dominates and flipper length hardly counts. That cannot be right. The cure is to rescale every feature to a similar range before computing distances.

::: definition Min-max scaling {#def-minmax}
For a feature whose smallest and largest values in the training data are $m$ and $M$, **min-max scaling** replaces each value $v$ by

$$
v' = \frac{v - m}{M - m} ,
$$

which maps the training values onto the interval from $0$ to $1$. A query is scaled with the *same* $m$ and $M$ (taken from the training data), so it may land slightly outside $[0, 1]$.
:::

Another common choice, **standardisation**, subtracts the mean and divides by the standard deviation, so that every feature has mean $0$ and standard deviation $1$. Either way, each feature gets a fair share of the distance.

::: example Scaling changes the answer {#ex-scaling}
A bird with flipper $199$ mm and mass $5.3$ kg is heavy for its flipper length. Classify it with $k = 3$ using the raw features and using min-max scaled features.
::: solution
```python
# (continuing with penguins, knn and dist from the previous program)
lo = [min(f[i] for f, _ in penguins) for i in range(2)]
hi = [max(f[i] for f, _ in penguins) for i in range(2)]

def scale(features):
    """Min-max scaling: map each feature to the range 0 to 1."""
    return tuple(round((v - lo[i]) / (hi[i] - lo[i]), 3) for i, v in enumerate(features))

scaled = [(scale(f), label) for f, label in penguins]
query = (199, 5.3)
print("lo", lo, "hi", hi)
print("query scaled:", scale(query))
print("unscaled, k = 3:", knn(query, penguins, 3))
print("scaled,   k = 3:", knn(scale(query), scaled, 3))
```

Output:

```text
lo [181, 3.4] hi [222, 5.6]
query scaled: (0.439, 0.864)
unscaled, k = 3: Adelie
scaled,   k = 3: Gentoo
```

The flipper lengths run from $181$ to $222$, a range of $41$, and the masses from $3.4$ to $5.6$, a range of $2.2$. Unscaled, the three nearest birds are birds 5, 3 and 2 (distances about $4.15$, $6.29$ and $9.12$), all Adélies with flippers close to $199$ mm — although bird 3 weighs almost $2$ kg less. After scaling, the query becomes $(0.439, 0.864)$: middling flipper, high mass. Its nearest neighbours are now birds 6 and 7, both Gentoos (scaled distances about $0.32$ and $0.39$), then bird 5 at $0.51$: two votes to one for Gentoo.

Which answer is right? The data cannot say for certain — this is an unusual bird — but the scaled version at least lets both measurements count. The unscaled version effectively ignored the mass, and only because of the units we wrote it in.
:::
:::

The figure shows the scaled notebook. The circle is centred on the scaled query; as you increase its radius, each bird it swallows is the next nearest neighbour.

::: widget plot
f: 0.864 + sqrt(r^2 - (x - 0.439)^2); 0.864 - sqrt(r^2 - (x - 0.439)^2)
x: -0.1, 1.2
y: -0.1, 1.5
equal: true
sliders: r=0.3:0.05:0.8:0.01
points: 0.122,0.091; 0.22,0.182; 0.293,0; 0,0.227; 0.341,0.364; 0.707,0.682; 0.829,0.909; 1,1; 0.756,0.455; 0.951,0.727; 0.439,0.864
caption: The ten birds after min-max scaling (flipper across, mass up) and the query bird $(0.439, 0.864)$ at the centre of the circle. The five Adélies are the points at the bottom left, the five Gentoos at the top right. Slowly increase the radius $r$: the circle first reaches the Gentoo at $(0.707, 0.682)$ when $r \approx 0.32$, then the Gentoo at $(0.829, 0.909)$, then the Adélie at $(0.341, 0.364)$ at $r \approx 0.51$. The radius that contains exactly $k$ birds shows the $k$ nearest neighbours: try to find the radius for $k = 5$ and count the votes.
:::

::: warning Scale with the training data only
Compute $m$ and $M$ (or the mean and standard deviation) from the **training** data, store them, and apply the same formula to every query and every test example. It is tempting to scale the whole dataset, test examples included, before splitting it, but then information about the test examples has leaked into the model, and the test result is a little too optimistic. Leakage of this kind is one of the commonest reasons why a model that looked excellent in a project fails in use.
:::

## How fast is $k$-NN?

$k$-NN's training is instant, but each prediction must compute the distance to every one of the $n$ training examples, each costing time proportional to the number of features $d$: that is $O(nd)$ work, plus sorting, which takes $O(n \log n)$. (We only need the $k$ smallest distances, which can be found in $O(n)$ time, but the distances themselves must all be computed.) For a notebook of ten birds that is nothing. For a photo-search service comparing a query with a hundred million stored images, each described by hundreds of numbers, it is far too slow to do one query at a time. Large systems therefore use clever data structures, such as **k-d trees**, that divide space into regions so that distant examples can be skipped, or **approximate** nearest-neighbour search, which accepts an occasional slightly-less-near neighbour in exchange for a huge speed-up.

There is a deeper problem as the number of features grows, called the **curse of dimensionality**. In a space with hundreds of features, random points tend to be almost equally far from each other, so "the nearest neighbour" is hardly nearer than any other point and the vote carries little information. $k$-NN works best with a modest number of well-chosen, well-scaled features — or with features that another model has learned, such as the embeddings of [[ai-and-machine-learning/language-models]].

::: quiz
A $k$-NN classifier has $10\,000$ training examples with $50$ features each. Roughly how many subtractions does it need to compute all the distances for **one** query (counting one per feature per example)?
- [ ] $50$
- [ ] $10\,000$
- [x] $500\,000$
- [ ] $10\,000^2$
::: solution
Each distance needs one subtraction per feature, so $50$ per example, and there are $10\,000$ examples: $50 \times 10\,000 = 500\,000$. The work grows in proportion to $n \times d$, which is why plain $k$-NN becomes slow for large datasets.
:::
:::

::: application Where nearest neighbours are used
Recommendation systems ("people who liked this also liked…") look for users or items that are near each other in a space of ratings. Search engines for images and for documents store each item as a vector and return the nearest vectors to the query's vector; the "retrieval" step that lets some chatbots quote from a document collection works the same way. Credit-card fraud checks flag payments that are far from all of a customer's previous ones. In each case the hard part is designing a vector in which "near" really means "similar".
:::

::: history
The nearest-neighbour rule was described by Evelyn Fix and Joseph Hodges in a 1951 technical report for the US Air Force School of Aviation Medicine. In 1967 Thomas Cover and Peter Hart proved a famous result about it: with enough training data, the error rate of the $1$-nearest-neighbour rule is at most twice the smallest error rate that *any* classifier could achieve on the same problem. For a method with no training at all, that is a remarkable guarantee, and it is one reason the rule is still taught first.
:::

## Where this leads

$k$-NN predicts a category by asking neighbours to vote. The same idea predicts a *number* if the neighbours' labels are averaged instead ([[#exr-knn-regression]]); [[ai-and-machine-learning/linear-regression]] predicts numbers in a very different way, with a formula learned once in advance. The questions raised here — how to choose a hyperparameter, why training error is misleading, why data must not leak from test to training — are answered in general in [[ai-and-machine-learning/training-and-testing]]. Distances between vectors return as similarity between words in [[ai-and-machine-learning/language-models]].

::: summary
- $k$-NN classifies a query by a **majority vote of the $k$ training examples nearest to it** ([[#alg-knn]]); training just stores the data.
- Nearness is measured by a distance: usually **Euclidean** $\sqrt{\sum (p_i - q_i)^2}$, sometimes **Manhattan** $\sum \lvert p_i - q_i\rvert$.
- $k$ is a **hyperparameter**: small $k$ follows noise (1-NN has zero training error, [[#thm-1nn]]), large $k$ ignores the features; choose it by testing on examples left out of training, for example by leave-one-out.
- Features measured in different units must be **scaled** (min-max or standardisation), using values from the training data only, or the feature with the biggest numbers dominates.
- Each prediction costs $O(nd)$ distance work; with many features, distances become less informative (the curse of dimensionality).
:::

## Exercises

::: exercise {level=1 check="5"}
Find the Euclidean distance between the feature vectors $(1, 2)$ and $(4, 6)$. (Enter the distance.)
::: solution
The differences are $4 - 1 = 3$ and $6 - 2 = 4$, so the distance is $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$. In Python, `math.dist((1, 2), (4, 6))` returns `5.0`.
:::
:::

::: exercise {level=1 check="7"}
Find the Manhattan distance between $(1, 2)$ and $(4, 6)$, and explain in one sentence why it can never be smaller than the Euclidean distance. (Enter the Manhattan distance.)
::: solution
$\lvert 4 - 1\rvert + \lvert 6 - 2\rvert = 3 + 4 = 7$. The Manhattan distance goes along and then across, two sides of a right-angled triangle, while the Euclidean distance is the hypotenuse, and a straight line is never longer than a route with a corner.
:::
:::

::: exercise {level=1}
Six training examples have one feature each: $1$ (A), $2$ (A), $4$ (B), $5$ (A), $7$ (B), $8$ (B). Classify the query $4.6$ with $k = 1$ and with $k = 3$.
::: solution
The distances from $4.6$ are: to $5$, $0.4$ (A); to $4$, $0.6$ (B); to $7$, $2.4$ (B); to $2$, $2.6$ (A); to $8$, $3.4$ (B); to $1$, $3.6$ (A). With $k = 1$ the nearest is $5$, so the prediction is **A**. With $k = 3$ the neighbours are $5$ (A), $4$ (B) and $7$ (B), so the vote is two to one for **B**. The query sits in a mixed region, and the answer depends on $k$.
:::
:::

::: exercise {level=2 check="18/41"}
Using the minimum and maximum flipper lengths of the notebook ($181$ and $222$ mm), find the min-max scaled flipper length of a bird with a $199$ mm flipper, as an exact fraction. What would the scaled value be for a $230$ mm flipper, and why is that not an error? (Enter the scaled value for $199$ mm.)
::: solution
$v' = \frac{199 - 181}{222 - 181} = \frac{18}{41} \approx 0.439$. For $230$ mm, $v' = \frac{49}{41} \approx 1.195$. A query can be bigger than every training example; it is scaled with the training minimum and maximum, so it lands outside $[0, 1]$. That is fine: the distance calculation still works. What we must not do is recompute $m$ and $M$ to include the query.
:::
:::

::: exercise {level=2}
This version of `knn` gives strange answers: for the new bird $(203, 4.6)$ with $k = 3$ it returns `"Adelie"`, and for an obvious Gentoo such as $(221, 5.5)$ it returns `"Adelie"` too. Find the bug.

```python
def knn(query, data, k):
    by_distance = sorted(data, key=lambda ex: dist(query, ex[0]), reverse=True)
    votes = Counter(label for features, label in by_distance[:k])
    return votes.most_common(1)[0][0]
```
::: solution
`reverse=True` sorts the examples from the **largest** distance to the smallest, so `by_distance[:k]` takes the $k$ *furthest* examples. For a query among the Gentoos, the furthest birds are Adélies, so the classifier predicts the opposite of the right answer. Remove `reverse=True`. A good test for any classifier is to query one of its own training examples (for $k = 1$ it must return that example's label, by [[#thm-1nn]]) and a point deep inside each class.
:::
:::

::: exercise {level=2 check="10^8"}
A $k$-NN classifier has $50\,000$ training examples and must classify a test set of $2000$ examples. How many distances must it compute in total? If the features are $784$ pixel values per image, about how many subtractions is that? (Enter the number of distances.)
::: solution
Each test example needs one distance to each training example: $2000 \times 50\,000 = 100\,000\,000 = 10^8$ distances. Each distance needs $784$ subtractions (and as many squarings and additions), so about $7.84 \times 10^{10}$ subtractions. A modern computer can do this in seconds to minutes with well-optimised code, but plain Python loops would take hours, which is why real systems use vectorised libraries and clever search structures.
:::
:::

::: exercise {level=3}
In **distance-weighted** $k$-NN each of the $k$ neighbours votes with weight $1/d$, where $d$ is its distance from the query, so nearer neighbours count for more. Write `weighted_knn(query, data, k)` that prints each label's total weight and returns the label with the largest total. Test it on the new bird $(203, 4.6)$ with $k = 4$ — a case where the plain vote ties — and on bird 2 itself, $(190, 3.8)$. What must the function do when $d = 0$?
::: hint
Use a dictionary of totals: `collections.defaultdict(float)` starts every label at $0.0$. Return `max(score, key=score.get)`.
:::
::: solution
```python
from collections import defaultdict
from math import dist

def weighted_knn(query, data, k):
    """Each of the k nearest neighbours votes with weight 1 / distance."""
    nearest = sorted(data, key=lambda ex: dist(query, ex[0]))[:k]
    score = defaultdict(float)
    for features, label in nearest:
        d = dist(query, features)
        if d == 0:
            return label            # an exact match decides at once
        score[label] += 1 / d
    for label in sorted(score):
        print(" ", label, round(score[label], 4))
    return max(score, key=score.get)

print(weighted_knn((203, 4.6), penguins, 4))
print(weighted_knn((190, 3.8), penguins, 4))
```

Output (with the ten-bird `penguins` list):

```text
  Adelie 0.2241
  Gentoo 0.2538
Gentoo
Adelie
```

The four neighbours of $(203, 4.6)$ are at distances $7.01$ (Gentoo), $8.01$ (Adélie), $9.0$ (Gentoo) and $10.07$ (Adélie). The plain vote is a $2$–$2$ tie, but the weights are $\frac1{7.01} + \frac19 \approx 0.2538$ for Gentoo against $\frac1{8.01} + \frac1{10.07} \approx 0.2241$ for Adélie, so Gentoo wins without needing a tie rule. When the query is exactly a training example, $d = 0$ and $1/d$ would raise `ZeroDivisionError`; the sensible rule is to return that example's label, which is why the function returns at once (and prints nothing) for bird 2.
:::
:::

::: exercise {level=3 #exr-knn-regression}
$k$-NN can predict numbers: average the labels of the $k$ nearest neighbours. Five second-hand bikes have (age in years, price in £): $(1, 300)$, $(2, 260)$, $(3, 210)$, $(5, 150)$, $(8, 90)$. Predict the price of a bike aged $4$ years with $k = 2$ and with $k = 3$, and explain what $k$-NN regression predicts for a bike aged $20$ years. Why is that a weakness?
::: solution
The distances from age $4$ are $1$ (age $3$, £210), $1$ (age $5$, £150), $2$ (age $2$, £260), $3$ (age $1$, £300), $4$ (age $8$, £90). With $k = 2$ the prediction is $\frac{210 + 150}{2} = £180$. With $k = 3$ it is $\frac{210 + 150 + 260}{3} = \frac{620}{3} \approx £206.67$.

For age $20$, the nearest bikes are the oldest ones, so with $k = 2$ the prediction is $\frac{90 + 150}{2} = £120$ — *more* than the oldest bike in the data. $k$-NN can only predict averages of prices it has seen, so it cannot follow a trend beyond the edge of the data: it predicts a flat value there. A model with a formula, such as the straight line of [[ai-and-machine-learning/linear-regression]], would continue the downward trend (though extrapolating far beyond the data is risky with any model).
:::
:::
