The school astronomy club meets on Thursday evenings, if the sky allows. Members are fed up with cycling in only to find that they cannot see anything, so the club secretary has kept a record of twelve evenings: the cloud forecast at 5 pm, the humidity, and whether they managed to observe.

| evening | cloud | humidity (%) | observed? |
|---|---|---|---|
| 1 | clear | 55 | yes |
| 2 | clear | 80 | yes |
| 3 | clear | 65 | yes |
| 4 | clear | 90 | no |
| 5 | partly | 50 | yes |
| 6 | partly | 60 | yes |
| 7 | partly | 75 | no |
| 8 | partly | 85 | no |
| 9 | overcast | 45 | no |
| 10 | overcast | 70 | no |
| 11 | overcast | 60 | no |
| 12 | clear | 70 | yes |

Can we turn this record into advice — a short list of questions that anyone could follow at 5 pm to decide whether to come? Something like "Is it overcast? If so, stay at home. If not, is the humidity above $72.5\%$? …" That list of questions is a **decision tree**, and in this chapter we learn how a computer can grow one from data. The method is greedy and simple: find the single question that best separates the "yes" evenings from the "no" evenings, split the data by it, and repeat on each part. Its result is unusual among machine learning models because a person can read it, check it and argue with it. In [[ai-basics/rules-versus-learning]] you wrote a tree like this by hand; here the data write it.

## Trees of questions

::: definition Decision tree {#def-tree}
A **decision tree** is a model made of **nodes** joined in a tree shape. Each **internal node** holds a yes-or-no question about one feature, such as "cloud $=$ overcast?" or "humidity $\le 72.5$?", and has two branches, one for each answer. Each **leaf** holds a prediction. To classify an example, start at the top node (the **root**), answer its question, follow the matching branch, and repeat until a leaf is reached; the leaf's label is the prediction. The **depth** of a tree is the largest number of questions asked on the way from the root to a leaf.
:::

Here is the tree that we will grow from the club's data by the end of [[#sec-growing]], drawn with the root at the top, as computer scientists draw trees.

::: widget graph
nodes: Overcast?@1,2; No stars (3)@0,1; Humidity ≤ 72.5?@2,1; Stars (5)@1.4,0; No stars (4)@2.6,0
edges: Overcast?>No stars (3); Overcast?>Humidity ≤ 72.5?; Humidity ≤ 72.5?>Stars (5); Humidity ≤ 72.5?>No stars (4)
algorithm: dfs
start: Overcast?
caption: A depth-2 decision tree for the astronomy club. At each question the **left** branch is "yes" and the right branch is "no"; the number in each leaf is how many training evenings end there. Step through depth-first search to visit the nodes in the order a program would print them. To make a prediction you follow just one path: a clear evening with humidity $60\%$ answers "no" to the first question and "yes" to the second, and reaches "Stars". The tree classifies $11$ of the $12$ training evenings correctly; can you find the one it gets wrong?
:::

The tree packs the whole model into two questions. It is easy to explain to a club member, and the explanation is the model itself, not a description of it. That is the great strength of decision trees: they are **interpretable**. If the tree said something silly — "observe only if humidity is exactly $65\%$" — anyone could spot it.

::: example Following a tree {#ex-follow}
Use the tree in the figure to predict the outcome for three evenings: (a) overcast, humidity $40\%$; (b) partly cloudy, humidity $58\%$; (c) clear, humidity $80\%$. Which of them was in the training data, and was the prediction right?
::: solution
(a) Overcast? Yes. Leaf: **no stars**. Low humidity does not matter, because the second question is never asked.

(b) Overcast? No. Humidity $\le 72.5$? Yes ($58 \le 72.5$). Leaf: **stars**.

(c) Overcast? No. Humidity $\le 72.5$? No. Leaf: **no stars**. This is evening 2 of the training data, on which the club *did* observe: it is the one training evening the tree gets wrong. The other three evenings in that leaf (4, 7 and 8) were all "no", so the leaf predicts the majority.
:::
:::

## Measuring how mixed a group is

To grow a tree we must decide which question to ask first. A good question splits the evenings into groups that are each as **pure** as possible — ideally all "yes" on one side and all "no" on the other. We need a number that measures how mixed a group is. The most widely used is named after the Italian statistician Corrado Gini.

::: definition Gini impurity {#def-gini}
For a group of examples in which the fraction of examples in class $j$ is $p_j$ (for classes $j = 1, \dots, K$), the **Gini impurity** is

$$
G = 1 - \sum_{j=1}^{K} p_j^2 .
$$ {#eq-gini}

It is the probability that two examples drawn at random from the group (with replacement) have **different** labels.
:::

Why that probability? Two random draws both land in class $j$ with probability $p_j \times p_j = p_j^2$, so they have the same label with probability $\sum p_j^2$, and different labels with probability $1 - \sum p_j^2$. A pure group never produces two different labels; a well-mixed group often does.

::: theorem Range of the Gini impurity {#thm-gini}
For any group, $0 \le G < 1$, and $G = 0$ exactly when the group is pure (all examples have the same label). With two classes in proportions $p$ and $1 - p$,

$$
G = 2p(1 - p) ,
$$

which is largest, $G = \tfrac12$, when $p = \tfrac12$.
:::

::: proof
Each $p_j$ lies between $0$ and $1$, so $p_j^2 \le p_j$ and $\sum p_j^2 \le \sum p_j = 1$; hence $G \ge 0$. Equality $p_j^2 = p_j$ holds only when $p_j$ is $0$ or $1$, so $G = 0$ exactly when one class has fraction $1$ and the others $0$: a pure group. And $\sum p_j^2 > 0$ because the fractions cannot all be zero, so $G < 1$.

With two classes, $G = 1 - p^2 - (1 - p)^2 = 1 - p^2 - 1 + 2p - p^2 = 2p - 2p^2 = 2p(1 - p)$. This is a quadratic in $p$ with roots $0$ and $1$, so by symmetry its maximum is at $p = \tfrac12$, where $G = 2 \cdot \tfrac12 \cdot \tfrac12 = \tfrac12$.
:::

::: widget plot
f: 2*x*(1 - x); -(x*log(x) + (1 - x)*log(1 - x))/(2*log(2)); min(x, 1 - x)
x: 0, 1
y: 0, 0.55
labels: \text{Gini } 2p(1-p); \text{entropy (halved)}; \text{error rate } \min(p, 1-p)
caption: Three measures of how mixed a two-class group is, against the fraction $p$ of the group in the first class. All three are $0$ for a pure group ($p = 0$ or $1$) and largest for a 50–50 mix. The Gini impurity is the one used in this chapter; **entropy**, from information theory, is used by other tree algorithms and gives very similar trees (it is halved here so that it peaks at $\tfrac12$ like the others). The plain error rate is a poor guide for choosing splits: its straight sides mean that many different splits score the same, so it cannot tell a useful split from a useless one as well as the curved measures can.
:::

To score a question, we split the group into the examples that answer "yes" and those that answer "no", work out the Gini impurity of each part, and average them, weighting each by its size.

::: definition Weighted impurity of a split {#def-split}
If a question splits a group of $n$ examples into a "yes" part of $n_{\text{yes}}$ examples with impurity $G_{\text{yes}}$ and a "no" part of $n_{\text{no}}$ examples with impurity $G_{\text{no}}$, its **weighted impurity** is

$$
G_{\text{split}} = \frac{n_{\text{yes}}}{n}\, G_{\text{yes}} + \frac{n_{\text{no}}}{n}\, G_{\text{no}} .
$$

The best question is the one with the smallest $G_{\text{split}}$. The drop $G - G_{\text{split}}$ is the **impurity decrease** (or *gain*) of the question.
:::

::: example Scoring two questions by hand {#ex-gini-hand}
Find the Gini impurity of all twelve evenings, and the weighted impurity of the questions "cloud $=$ overcast?" and "cloud $=$ clear?".
::: solution
Six evenings are "yes" and six "no", so $p = \tfrac12$ and $G = 1 - (\tfrac12)^2 - (\tfrac12)^2 = \tfrac12$, the largest possible.

*Overcast?* The "yes" part is evenings 9, 10, 11: three "no" out of three, so it is pure and $G_{\text{yes}} = 0$. The "no" part is the other nine: six "yes" and three "no", so $G_{\text{no}} = 1 - (\tfrac69)^2 - (\tfrac39)^2 = 1 - \tfrac{36}{81} - \tfrac{9}{81} = \tfrac{36}{81} = \tfrac49$. The weighted impurity is

$$
\tfrac{3}{12} \times 0 + \tfrac{9}{12} \times \tfrac49 = \tfrac13 \approx 0.3333 .
$$

*Clear?* The "yes" part is evenings 1, 2, 3, 4, 12: four "yes" and one "no", so $G_{\text{yes}} = 1 - \tfrac{16}{25} - \tfrac{1}{25} = \tfrac{8}{25}$. The "no" part is the seven partly cloudy and overcast evenings: two "yes" and five "no", so $G_{\text{no}} = 1 - \tfrac{4}{49} - \tfrac{25}{49} = \tfrac{20}{49}$. The weighted impurity is

$$
\tfrac{5}{12} \times \tfrac{8}{25} + \tfrac{7}{12} \times \tfrac{20}{49} = \tfrac{2}{15} + \tfrac{5}{21} = \tfrac{13}{35} \approx 0.3714 .
$$

"Overcast?" scores better: it cuts off a perfectly pure group of three, while "clear?" leaves both sides mixed.
:::
:::

::: quiz
A group has $8$ examples: $6$ of class A and $2$ of class B. What is its Gini impurity?
- [ ] $0.25$
- [x] $0.375$
- [ ] $0.5$
- [ ] $0.625$
::: solution
$p_A = \tfrac68 = 0.75$ and $p_B = 0.25$, so $G = 1 - 0.5625 - 0.0625 = 0.375$. Equivalently $2p(1 - p) = 2 \times 0.75 \times 0.25 = 0.375$.
:::
:::

## Which questions can we ask?

The computer needs a list of candidate questions to score. For a **categorical** feature such as cloud, we ask "feature $=$ value?" for each value that occurs: "cloud $=$ clear?", "cloud $=$ partly?", "cloud $=$ overcast?". For a **numerical** feature such as humidity there are infinitely many thresholds, but only a few give different splits: sort the distinct values and put a threshold halfway between each neighbouring pair. The humidities $45, 50, 55, 60, 65, 70, 75, 80, 85, 90$ give the nine thresholds $47.5, 52.5, \dots, 87.5$. A threshold of $73$ would split the data in exactly the same way as $72.5$, so there is no need to try it.

::: example Scoring every question in Python {#ex-score-code}
Write functions for the Gini impurity and the weighted impurity of a question, generate every candidate question for the club's data, and print their scores.
::: solution
Each evening is a dictionary, so features are looked up by name. A question is a tuple such as `("humidity", "<=", 72.5)`.

```python
from collections import Counter

# Evenings of the school astronomy club: could they observe the stars?
evenings = [
    {"cloud": "clear",    "humidity": 55, "observed": "yes"},
    {"cloud": "clear",    "humidity": 80, "observed": "yes"},
    {"cloud": "clear",    "humidity": 65, "observed": "yes"},
    {"cloud": "clear",    "humidity": 90, "observed": "no"},
    {"cloud": "partly",   "humidity": 50, "observed": "yes"},
    {"cloud": "partly",   "humidity": 60, "observed": "yes"},
    {"cloud": "partly",   "humidity": 75, "observed": "no"},
    {"cloud": "partly",   "humidity": 85, "observed": "no"},
    {"cloud": "overcast", "humidity": 45, "observed": "no"},
    {"cloud": "overcast", "humidity": 70, "observed": "no"},
    {"cloud": "overcast", "humidity": 60, "observed": "no"},
    {"cloud": "clear",    "humidity": 70, "observed": "yes"},
]
FEATURES = ["cloud", "humidity"]
LABEL = "observed"

def gini(rows):
    """Gini impurity of a list of rows: 1 minus the sum of squared class fractions."""
    counts = Counter(row[LABEL] for row in rows)
    return 1 - sum((c / len(rows)) ** 2 for c in counts.values())

def questions(rows):
    """Every yes/no question we could ask about these rows."""
    for f in FEATURES:
        values = sorted(set(row[f] for row in rows))
        if isinstance(values[0], str):
            for v in values:
                yield (f, "==", v)
        else:
            for a, b in zip(values, values[1:]):
                yield (f, "<=", (a + b) / 2)

def ask(q, row):
    f, op, v = q
    return row[f] == v if op == "==" else row[f] <= v

def split(rows, q):
    yes = [r for r in rows if ask(q, r)]
    no = [r for r in rows if not ask(q, r)]
    return yes, no

def score(rows, q):
    """Weighted Gini impurity after splitting rows by question q."""
    yes, no = split(rows, q)
    n = len(rows)
    return len(yes) / n * gini(yes) + len(no) / n * gini(no)

for q in questions(evenings):
    print(q, round(score(evenings, q), 4))
```

Output:

```text
('cloud', '==', 'clear') 0.3714
('cloud', '==', 'overcast') 0.3333
('cloud', '==', 'partly') 0.5
('humidity', '<=', 47.5) 0.4545
('humidity', '<=', 52.5) 0.5
('humidity', '<=', 57.5) 0.4815
('humidity', '<=', 62.5) 0.4857
('humidity', '<=', 67.5) 0.4444
('humidity', '<=', 72.5) 0.4375
('humidity', '<=', 77.5) 0.4815
('humidity', '<=', 82.5) 0.4
('humidity', '<=', 87.5) 0.4545
```

`questions` is a **generator**: `yield` hands back one question at a time to the `for` loop. `zip(values, values[1:])` pairs each value with the next, giving the midpoints. The scores for "clear?" ($0.3714$) and "overcast?" ($0.3333$) match [[#ex-gini-hand]]. "Partly?" scores $0.5$: both sides are still 50–50 mixed, so it has gained nothing. The best question overall is "cloud $=$ overcast?", so it becomes the root.
:::
:::

## Growing the tree {#sec-growing}

After the first split, the overcast group is pure and becomes a leaf. The other nine evenings are still mixed, so we do exactly the same thing again with only those nine: score every question on them and pick the best. This is **recursion**: growing a tree means choosing a question and then growing a smaller tree on each side.

::: algorithm Growing a decision tree {#alg-grow}
```text
FUNCTION grow(rows, depth)
    IF rows are pure OR depth = max_depth OR too few rows THEN
        RETURN a leaf predicting the most common label in rows
    ENDIF
    q <- the candidate question with the smallest weighted impurity on rows
    IF q does not reduce the impurity THEN
        RETURN a leaf predicting the most common label in rows
    ENDIF
    yes_rows, no_rows <- the rows answering yes and no to q
    RETURN a node with question q,
           yes branch grow(yes_rows, depth + 1),
           no branch  grow(no_rows, depth + 1)
ENDFUNCTION
```
:::

This algorithm is **greedy**: at each node it takes the question that looks best right now, without looking ahead to see whether a worse-looking question would allow better questions later. Finding the truly smallest tree that fits the data is a much harder problem — so hard that no efficient algorithm for it is known — and the greedy method works well in practice.

The recursion always stops. Every split puts at least one row on each side (a question that sent every row the same way would not change the impurity, so it is never chosen), so each recursive call receives fewer rows than its parent, and a node with one row is pure.

::: example Growing and using the club's tree {#ex-grow-code}
Add `build`, `show` and `predict` functions to the program of [[#ex-score-code]]. Grow the full tree (with `max_depth=5`) and then a tree with `max_depth=2`, and predict the outcome for two new evenings.
::: solution
A leaf is stored as a string (the label) and an internal node as a tuple `(question, yes_branch, no_branch)`.

```python
def build(rows, depth=0, max_depth=5):
    """Grow a tree: a leaf is a label; a node is (question, yes_branch, no_branch)."""
    majority = Counter(row[LABEL] for row in rows).most_common(1)[0][0]
    if gini(rows) == 0 or depth == max_depth:
        return majority
    best = min(questions(rows), key=lambda q: score(rows, q), default=None)
    if best is None or score(rows, best) >= gini(rows):
        return majority                       # no question helps
    yes, no = split(rows, best)
    return (best, build(yes, depth + 1, max_depth), build(no, depth + 1, max_depth))

def show(tree, indent=""):
    if isinstance(tree, str):
        print(indent + "-> " + tree)
        return
    (f, op, v), yes, no = tree
    print(f"{indent}{f} {op} {v}?")
    print(indent + "  yes:"); show(yes, indent + "    ")
    print(indent + "  no:");  show(no, indent + "    ")

def predict(tree, row):
    while not isinstance(tree, str):
        q, yes, no = tree
        tree = yes if ask(q, row) else no
    return tree

tree = build(evenings)
show(tree)
print(predict(tree, {"cloud": "partly", "humidity": 58}))
print(predict(tree, {"cloud": "clear", "humidity": 95}))
print("--- max_depth 2")
small = build(evenings, max_depth=2)
show(small)
```

Output:

```text
cloud == overcast?
  yes:
    -> no
  no:
    humidity <= 72.5?
      yes:
        -> yes
      no:
        cloud == clear?
          yes:
            humidity <= 85.0?
              yes:
                -> yes
              no:
                -> no
          no:
            -> no
yes
no
--- max_depth 2
cloud == overcast?
  yes:
    -> no
  no:
    humidity <= 72.5?
      yes:
        -> yes
      no:
        -> no
```

The second question, chosen among the nine non-overcast evenings, is "humidity $\le 72.5$?": its "yes" side (evenings 1, 3, 5, 6, 12) is all "yes", and its "no" side (2, 4, 7, 8) has one "yes" and three "no". The full tree keeps splitting that last group until every leaf is pure, which takes two more questions. It classifies all twelve training evenings correctly. The depth-2 tree, the one in the figure, stops earlier and gets evening 2 wrong.

`predict` walks down from the root with a `while` loop, one question per level, so a prediction costs at most `depth` questions — very fast, however many training examples there were. The `default=None` in `min` handles a group in which every row has the same features, so that no question can be asked.
:::
:::

## Overfitting and pruning

Which of the two trees should the club use? The full tree is right on every training evening, so it may look better. But look at what its extra questions say: "if it is clear and the humidity is between $72.5$ and $85$, go; if it is partly cloudy at the same humidity, stay at home." That rule rests on a **single** evening, number 2. It may be true; more likely, evening 2 was simply lucky. A tree that grows until every leaf is pure will always fit its training data perfectly (unless two identical rows have different labels), and in doing so it learns the accidents of the particular evenings recorded, not just the pattern. This is **overfitting**, the central danger of every flexible model.

::: warning A perfect fit to the training data is a warning sign
A decision tree with no limits keeps asking questions until each leaf holds examples of one class, often a single example. Its training accuracy is then $100\%$, and that number is meaningless: it would be $100\%$ for random labels too. Deep leaves built on one or two examples encode noise. Judge a tree on examples it was not grown from, and prefer the smaller tree when the two perform similarly on new data.
:::

The cure is to stop the tree growing too far, or to grow it fully and then cut back branches that do not earn their place. Both are called **pruning**.

- **Pre-pruning** stops early: limit the depth (`max_depth`), refuse to split a node with fewer than a minimum number of examples (as in [[#exr-min-rows]]), or require a minimum impurity decrease.
- **Post-pruning** grows the full tree, then works upwards from the leaves, replacing a question and its two leaves by a single leaf whenever that does not make the tree worse on a separate set of **validation** examples.

The limits themselves — the maximum depth, the minimum leaf size — are hyperparameters, chosen like $k$ in nearest neighbours by testing on held-out data.

::: quiz
A decision tree grown with no depth limit has $100\%$ accuracy on its $500$ training examples and $71\%$ on $200$ new examples. A tree limited to depth $4$ has $86\%$ on the training examples and $83\%$ on the new ones. Which statement is best?
- [ ] The unlimited tree is better, because it makes no mistakes on the training data.
- [x] The unlimited tree is overfitting; the depth-4 tree is more useful.
- [ ] Both trees are underfitting.
- [ ] The trees cannot be compared because their training accuracies differ.
::: solution
The large gap between training ($100\%$) and new-data ($71\%$) accuracy is the signature of overfitting: the unlimited tree has memorised its training examples. The depth-4 tree does worse on the training data but much better on new examples, and new examples are what the tree is for.
:::
:::

::: application Forests of trees
A single tree is easy to read but tends to be unstable: change a few training examples and the root question may change, and the whole tree with it. In 2001 Leo Breiman introduced **random forests**, which grow hundreds of trees, each on a random sample of the examples and choosing from a random subset of features at each node, and let them vote. The forest is far more accurate and stable than any one tree, at the price of no longer being a single readable list of questions. Forests and the related **gradient-boosted trees** remain, as of 2026, among the most accurate methods for data in tables (such as spreadsheets of customers, patients or sensor readings), where they often beat neural networks.
:::

::: history
Decision trees were developed by statisticians and computer scientists in parallel. Leo Breiman, Jerome Friedman, Richard Olshen and Charles Stone published *Classification and Regression Trees* (CART) in 1984, which used the Gini impurity and introduced careful post-pruning; scikit-learn, the most widely used Python machine learning library, grows its trees by an optimised version of CART. In 1986 J. Ross Quinlan published the ID3 algorithm, which chose questions by **information gain** (the drop in entropy) and was followed by his C4.5 system in 1993. The impurity measure is named after Corrado Gini, whose 1912 work on measuring variability also gave economics the Gini coefficient of income inequality.
:::

## Where this leads

Decision trees learn by splitting the data; nearest neighbours by remembering it; linear regression and neural networks by adjusting numbers with gradient descent. Which works best depends on the data, and the only reliable way to find out is to test them fairly, which is the subject of [[ai-and-machine-learning/training-and-testing]]. Trees also predict numbers: a **regression tree** puts the mean of its examples in each leaf and chooses splits by mean squared error instead of Gini ([[#exr-regression-tree]]). Because they can be read, trees are often used where a decision must be explained to the person it affects, a theme of [[ai-and-machine-learning/ai-ethics-and-safety]].

::: summary
- A **decision tree** predicts by asking yes-or-no questions about features, from the root down to a leaf that holds the prediction.
- The **Gini impurity** $G = 1 - \sum p_j^2$ measures how mixed a group is: $0$ for a pure group, at most $\tfrac12$ for two classes ([[#thm-gini]]).
- A question is scored by the size-weighted impurity of its two sides; the best question has the smallest weighted impurity.
- Candidate questions are "feature $=$ value?" for categories and "feature $\le$ threshold?" with thresholds halfway between neighbouring values for numbers.
- Trees are grown **greedily and recursively** ([[#alg-grow]]); unlimited trees overfit, so they are **pruned** by depth or leaf-size limits or cut back using validation data.
- Trees are fast to use and easy to explain; forests of many trees are more accurate but harder to read.
:::

## Exercises

::: exercise {level=1 check="3/8"}
A leaf of a tree holds $4$ examples: $3$ labelled "pass" and $1$ labelled "fail". What is its Gini impurity, and what does the leaf predict? (Enter the impurity as a fraction.)
::: solution
$G = 1 - (\tfrac34)^2 - (\tfrac14)^2 = 1 - \tfrac{9}{16} - \tfrac{1}{16} = \tfrac{6}{16} = \tfrac38$. The leaf predicts the majority label, "pass".
:::
:::

::: exercise {level=1 check="2/3"}
A group contains equal numbers of three classes (cats, dogs and rabbits). What is its Gini impurity? Explain why this is more than $\tfrac12$, the largest value for two classes. (Enter the impurity.)
::: solution
Each $p_j = \tfrac13$, so $G = 1 - 3 \times \tfrac19 = \tfrac23$. With more classes, two random draws are more likely to differ: with three equally common classes they agree only with probability $\tfrac13$. In general $K$ equal classes give $G = 1 - \tfrac1K$.
:::
:::

::: exercise {level=1}
Using the full tree printed in [[#ex-grow-code]], predict the outcome for: (a) clear, humidity $78\%$; (b) partly cloudy, humidity $78\%$; (c) clear, humidity $88\%$. Which prediction would you trust least, and why?
::: solution
(a) Not overcast; humidity $> 72.5$; clear; humidity $\le 85$: **yes**. (b) Not overcast; humidity $> 72.5$; not clear: **no**. (c) Not overcast; humidity $> 72.5$; clear; humidity $> 85$: **no**. Prediction (a) deserves the least trust: it comes from the leaf built on a single training evening (evening 2), whereas the depth-2 tree, which ignores that evening's detail, would say "no".
:::
:::

::: exercise {level=2 check="1/6"}
Among the nine evenings that are not overcast, compute by hand the weighted Gini impurity of the question "humidity $\le 72.5$?". Check that it is the smallest of the scores the program would print for those nine rows. (Enter the weighted impurity as a fraction.)
::: solution
The "yes" side has evenings 1, 3, 5, 6, 12 ($55, 65, 50, 60, 70$): five "yes", so it is pure, $G_{\text{yes}} = 0$. The "no" side has evenings 2, 4, 7, 8: one "yes" and three "no", so $G_{\text{no}} = 1 - \tfrac{1}{16} - \tfrac{9}{16} = \tfrac38$. The weighted impurity is $\tfrac59 \times 0 + \tfrac49 \times \tfrac38 = \tfrac{1}{6} \approx 0.1667$.

Running `for q in questions(rest): print(q, round(score(rest, q), 4))` with `rest` the nine non-overcast evenings gives scores of $0.4$ for both cloud questions and, for the humidity thresholds $52.5, 57.5, \dots, 87.5$: $0.4167, 0.381, 0.3333, 0.2667, 0.1667, 0.3333, 0.1905, 0.3333$. The smallest is $0.1667$, so the program chooses this question, as the printed tree shows.
:::
:::

::: exercise {level=2 check="7"}
Ten evenings have humidities $45, 50, 55, 60, 60, 65, 70, 70, 75, 80$. How many candidate thresholds does `questions` generate for humidity? How many would it generate if all ten values were different? (Enter the first number.)
::: solution
The distinct values are $45, 50, 55, 60, 65, 70, 75, 80$: eight of them, because $60$ and $70$ each appear twice and `set` removes repeats. There is one threshold between each neighbouring pair, so $8 - 1 = 7$ thresholds. If all ten values were different there would be $10 - 1 = 9$. Repeated values never need a threshold between them, since no question can separate two equal values.
:::
:::

::: exercise {level=2}
A student's Gini function returns negative numbers, and the tree it grows is nonsense. Find the bug.

```python
def gini(rows):
    counts = Counter(row[LABEL] for row in rows)
    return 1 - sum(c ** 2 for c in counts.values())
```
::: solution
It squares the **counts** instead of the **fractions**. For the twelve evenings the counts are $6$ and $6$, giving $1 - 72 = -71$ instead of $\tfrac12$. Every count must be divided by the size of the group before squaring: `sum((c / len(rows)) ** 2 for c in counts.values())`. Because the impurity of a big group is then hugely negative, the program prefers splits that keep big groups together, the opposite of what we want. A quick test catches it: by [[#thm-gini]] the impurity must lie between $0$ and $1$, so `assert 0 <= gini(evenings) < 1` fails at once.
:::
:::

::: exercise {level=3 #exr-min-rows}
Write `build_min(rows, min_rows)`, a version of `build` with no depth limit that makes a node a leaf whenever it has fewer than `min_rows` rows. Show the tree for `min_rows=5`. Then explain what happens with `min_rows=3`, and why the leaf for "clear, humidity above $72.5$" then gives a doubtful prediction.
::: solution
```python
def build_min(rows, min_rows=3):
    """Like build, but a node with fewer than min_rows rows becomes a leaf."""
    majority = Counter(row[LABEL] for row in rows).most_common(1)[0][0]
    if gini(rows) == 0 or len(rows) < min_rows:
        return majority
    best = min(questions(rows), key=lambda q: score(rows, q))
    if score(rows, best) >= gini(rows):
        return majority
    yes, no = split(rows, best)
    return (best, build_min(yes, min_rows), build_min(no, min_rows))

show(build_min(evenings, 5))
```

Output:

```text
cloud == overcast?
  yes:
    -> no
  no:
    humidity <= 72.5?
      yes:
        -> yes
      no:
        -> no
```

With `min_rows=5` the group of four evenings with humidity above $72.5$ is too small to split, so we get the depth-2 tree. With `min_rows=3` that group of four is split by "cloud $=$ clear?", and its "yes" side holds just evenings 2 (yes) and 4 (no), which is too small to split again. That leaf is a 1–1 tie. `most_common` returns the label met first, which is "yes" because evening 2 comes first in the list; so the leaf predicts "yes" because of the *order* in which the secretary wrote down the evenings. A leaf built on two contradictory examples carries no real information, which is exactly why leaf-size limits exist.
:::
:::

::: exercise {level=3 #exr-regression-tree}
A **regression tree** predicts a number: each leaf predicts the mean label of its examples, and a split is scored by the size-weighted mean squared error of the two sides about their own means. For the data $x = 1, 2, 3, 6, 7, 8$ with labels $y = 10, 12, 11, 30, 31, 29$, find the best single threshold on $x$, the predictions of the two leaves, and the weighted MSE. Write a short program to check all thresholds.
::: solution
```python
xs = [1, 2, 3, 6, 7, 8]
ys = [10, 12, 11, 30, 31, 29]

def mse_about_mean(vals):
    m = sum(vals) / len(vals)
    return sum((v - m) ** 2 for v in vals) / len(vals)

for t in [1.5, 2.5, 4.5, 6.5, 7.5]:
    left = [y for x, y in zip(xs, ys) if x <= t]
    right = [y for x, y in zip(xs, ys) if x > t]
    s = (len(left) * mse_about_mean(left) + len(right) * mse_about_mean(right)) / len(ys)
    print(t, round(s, 4), sum(left) / len(left), round(sum(right) / len(right), 2))
```

Output:

```text
1.5 68.8667 10.0 22.6
2.5 45.7917 11.0 25.25
4.5 0.6667 11.0 30.0
6.5 45.7917 15.75 30.0
7.5 76.4667 18.8 29.0
```

The best threshold is $x \le 4.5$, with weighted MSE $\tfrac23 \approx 0.6667$: the left leaf predicts the mean $11$ and the right leaf predicts $30$. By hand: on the left the deviations from $11$ are $-1, 1, 0$, with squares adding to $2$; on the right the deviations from $30$ are $0, 1, -1$, also $2$; so the weighted MSE is $\frac{2 + 2}{6} = \frac23$. A regression tree predicts a "staircase": $11$ for every $x \le 4.5$ and $30$ above, whatever the exact $x$.
:::
:::
