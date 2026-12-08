Suppose you are asked to write a program that decides whether a message is spam. You could sit down and write rules: if the message contains "WIN", or more than three links, or the word "prize", call it spam. You would soon discover the trouble with that plan. Spammers change their wording every week, real messages from friends sometimes contain "win" and links, and after a few hundred rules nobody, including you, can say why the program made a particular decision.

Machine learning takes a different route. Instead of writing the rules, we write a program with some **adjustable numbers** in it — "call it spam if it has at least $t$ links", with $t$ not yet decided — and then let a second program choose those numbers by looking at thousands of messages that people have already marked as spam or not spam. If the numbers are chosen well, the first program will also work on messages it has never seen.

That one idea — *a program with adjustable numbers, and a method for choosing the numbers to fit examples* — is the whole of this chapter, and in a sense the whole of this course. Every method you will meet, from nearest neighbours to the large language models behind chatbots, is a particular choice of program and a particular method for adjusting it. [[ai-basics/rules-versus-learning]] compared rules with learning by building the same decision both ways; here we make the learning precise enough to program.

## Examples, features and labels

A learning program needs examples, and the examples need to be written as numbers (or as categories that can be turned into numbers), because that is all a computer can calculate with.

::: definition Dataset, features and labels {#def-dataset}
A **dataset** is a collection of **examples** (also called *instances* or *data points*). Each example is described by a fixed list of **features**: measurable properties, each a number or a category. The list of feature values of one example is its **feature vector**, written $\mathbf{x} = (x_1, x_2, \dots, x_d)$ for $d$ features. In **supervised** learning each example also has a **label** $y$: the answer we would like the program to give for it.
:::

Here is a small dataset of the kind a spam filter might learn from. Each row is one message; the first three columns are features and the last is the label.

| links | words in capitals | length (words) | label |
|---|---|---|---|
| 0 | 1 | 120 | not spam |
| 5 | 9 | 40 | spam |
| 1 | 0 | 15 | not spam |
| 4 | 6 | 60 | spam |

The first message has feature vector $\mathbf{x} = (0, 1, 120)$ and label $y = \text{not spam}$. Notice what is *not* in the table: the message itself. Someone has decided which properties of a message are worth measuring. Choosing features is one of the most important decisions in a machine learning project, because a learner can only find patterns in what it is shown. If the true sign of spam is a strange sender address and we never record the sender, no amount of clever learning will discover it.

When the label is a **category** (spam or not spam; cat, dog or rabbit; the digit $0$ to $9$) the task is called **classification**. When the label is a **number** (tomorrow's temperature, the price of a flat, the fare for a taxi ride) the task is called **regression**. The same dataset can support both: from a table of students' revision hours and exam marks we could predict the mark (regression) or whether the student passes (classification).

::: example Spotting features and labels {#ex-features}
A bike-sharing company records, for each day, the maximum temperature in °C, whether it rained, whether it was a weekend, and the number of bikes hired. It wants to predict the number of hires so that it can move bikes to the right stations. Name the features and the label, and say whether this is classification or regression.
::: solution
The features are the maximum temperature (a number), rain (a category, yes or no) and weekend (a category, yes or no). The label is the number of bikes hired. Because the label is a number, the task is regression. To feed the categories to a program we would usually code them as numbers, for example rain $= 1$ and no rain $= 0$, so that each day becomes a feature vector such as $(18, 0, 1)$ for a dry Saturday at $18$ °C.

A good question to ask at this point is whether the features could possibly determine the label. Hires probably also depend on school holidays and on special events in the city; a model given only these three features will make errors on such days however well it is trained.
:::
:::

## Models and parameters

Once the examples are numbers, we can write a program that turns a feature vector into a prediction. Machine learning people call such a program a *model*.

::: definition Model and parameters {#def-model}
A **model** is a function that takes a feature vector $\mathbf{x}$ and returns a prediction $\hat y$ (read "$y$ hat"). A model contains **parameters**: numbers that are not fixed in advance but are chosen during learning. Choosing the parameters from examples is called **training** or **fitting** the model; the examples used are the **training data**. The general shape of the model, with the parameters left open, is the **model family** (or *hypothesis space*).
:::

For our spam filter the simplest sensible model family uses one feature, the number of links, and one parameter, a threshold $t$:

$$
\hat y = \begin{cases} \text{spam} & \text{if links} \ge t, \\ \text{not spam} & \text{otherwise.} \end{cases}
$$

Every value of $t$ gives a different model: $t = 0$ calls every message spam, $t = 100$ calls almost nothing spam. Training means picking a good $t$. For the taxi fares we will meet shortly, a sensible family is $\hat y = a + b \cdot \text{km}$ — a fixed charge $a$ plus $b$ pounds per kilometre — with two parameters. A large language model is also a model in this sense: it maps a piece of text to a prediction of the next word, and as of 2026 the largest have hundreds of billions of parameters. The idea is the same; only the scale is different.

::: intuition A model is a machine with knobs
Picture the model as a box with knobs on the front. Examples go in, predictions come out, and each knob is a parameter. Training is the process of turning the knobs until the predictions match the labels as well as possible. The model family decides which knobs exist; training only decides where they are set. If the box has no knob that can make it behave correctly, training cannot help — a straight line cannot fit points that lie on a curve, however carefully we choose its slope.
:::

## Measuring how wrong a model is: the loss

To turn the knobs well we need a number that says how badly the model is doing. Then "learning" has a precise meaning: make that number small.

::: definition Loss function {#def-loss}
A **loss function** measures how far a model's predictions are from the labels on a set of examples; smaller is better. Two common choices for a dataset of $n$ examples with labels $y_1, \dots, y_n$ and predictions $\hat y_1, \dots, \hat y_n$ are:

- for classification, the **error rate**: the fraction of examples with $\hat y_i \ne y_i$ (or simply the number of errors);
- for regression, the **mean squared error**
$$
\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} (\hat y_i - y_i)^2 .
$$ {#eq-mse}
:::

Training is then an optimisation problem: **find the parameters that make the loss on the training data as small as possible.** The difference $\hat y_i - y_i$ is the *error* (or *residual*) on example $i$. We square the errors for two reasons. Squaring makes every error count as positive, so that an overestimate of $3$ and an underestimate of $3$ do not cancel out; and it punishes a large error more than several small ones, since an error of $4$ costs $16$ while two errors of $2$ cost only $8$ between them.

::: example Computing a mean squared error {#ex-mse}
A model predicts taxi fares by $\hat y = 2 + 1.8 \times \text{km}$. Five recorded trips are $(1\text{ km}, £4.20)$, $(2, £5.90)$, $(3, £7.40)$, $(5, £11.10)$ and $(8, £15.80)$. Find the mean squared error.
::: solution
Work out each prediction, then each error, then square and average.

| km | fare $y$ | prediction $\hat y$ | error $\hat y - y$ | squared error |
|---|---|---|---|---|
| 1 | 4.20 | 3.80 | $-0.40$ | 0.16 |
| 2 | 5.90 | 5.60 | $-0.30$ | 0.09 |
| 3 | 7.40 | 7.40 | $0.00$ | 0.00 |
| 5 | 11.10 | 11.00 | $-0.10$ | 0.01 |
| 8 | 15.80 | 16.40 | $0.60$ | 0.36 |

The squared errors add up to $0.62$, so $\text{MSE} = 0.62 / 5 = 0.124$ (in units of pounds squared). The model undercharges short trips and overcharges the long one: that pattern in the errors suggests the fixed charge $a = 2$ is a little too low and the rate $b = 1.8$ a little too high.
:::
:::

You can do the knob-turning yourself. The figure below shows the five trips and the line $\hat y = a + b \cdot \text{km}$.

::: widget plot
f: a + b*x
x: 0, 9
y: 0, 18
sliders: a=2:0:5:0.1; b=1.8:0:3:0.1
points: 1,4.2; 2,5.9; 3,7.4; 5,11.1; 8,15.8
labels: \hat y = a + b\cdot\text{km}
caption: The taxi data and the model $\hat y = a + b \cdot \text{km}$. Move the sliders to turn the two knobs and try to make the line pass as close as possible to all five points. Start at $a = 2$, $b = 1.8$ (the model of [[#ex-mse]]), then raise $a$ and lower $b$ a little. Notice that changing $b$ swings the line about the point where it meets the vertical axis, while changing $a$ slides it up and down. The best setting found by the search in [[#ex-grid]] is $a = 2.4$, $b = 1.7$.
:::

## Training as search

How should a computer turn the knobs? The most direct method is to try many settings and keep the best. It is slow, but it is honest, and it makes the meaning of training completely clear.

::: algorithm Training by exhaustive search {#alg-search}
```text
INPUT  a model family with parameters p, a loss function L,
       training data D, a finite list C of candidate parameter settings
best_p <- the first setting in C
FOR each setting p in C
    IF L(model with p, D) < L(model with best_p, D) THEN
        best_p <- p
    ENDIF
ENDFOR
OUTPUT best_p
```
:::

::: example Learning a spam threshold {#ex-threshold}
Ten messages have been labelled by hand. Their numbers of links are $0, 1, 0, 2, 1$ (not spam, written "ham" by spam-filter programmers) and $3, 5, 2, 4, 6$ (spam). Use [[#alg-search]] with the error count as loss to choose the threshold $t$, and classify a new message with $4$ links.
::: solution
```python
# Each example: (number of links in the message, label)
messages = [(0, "ham"), (1, "ham"), (0, "ham"), (2, "ham"), (1, "ham"),
            (3, "spam"), (5, "spam"), (2, "spam"), (4, "spam"), (6, "spam")]

def predict(links, t):
    """The model: spam if the message has at least t links."""
    return "spam" if links >= t else "ham"

def errors(t):
    """The loss: how many training examples the model gets wrong."""
    return sum(1 for links, label in messages if predict(links, t) != label)

for t in range(0, 8):
    print("t =", t, "errors =", errors(t))

best = min(range(0, 8), key=errors)
print("best threshold:", best)
print("new message with 4 links:", predict(4, best))
```

Output:

```text
t = 0 errors = 5
t = 1 errors = 3
t = 2 errors = 1
t = 3 errors = 1
t = 4 errors = 2
t = 5 errors = 3
t = 6 errors = 4
t = 7 errors = 5
best threshold: 2
new message with 4 links: spam
```

With $t = 0$ every message is called spam, so the five ham messages are errors. As $t$ rises the ham messages stop being misclassified, until at $t = 2$ only the ham message with $2$ links is wrong. At $t = 3$ that message is right but the spam message with $2$ links is wrong — still one error. Above $3$, more and more spam slips through.

Two thresholds tie, and `min` returns the first one it finds. The data cannot tell us which is better, because one ham and one spam message have exactly the same feature value: *no* threshold on links alone can classify all ten correctly. This is normal. Real data overlap, and a learner's job is to find the best compromise, not a perfect rule.
:::
:::

::: example Fitting the taxi model by grid search {#ex-grid}
Search over $a = 0.0, 0.1, \dots, 5.0$ and $b = 0.0, 0.1, \dots, 3.0$ for the parameters with the smallest mean squared error on the five taxi trips, and predict the fare for $6$ km.
::: solution
```python
# Taxi journeys: (distance in km, fare in pounds)
trips = [(1, 4.20), (2, 5.90), (3, 7.40), (5, 11.10), (8, 15.80)]

def mse(a, b):
    """Mean squared error of the model fare = a + b * km."""
    return sum((a + b * km - fare) ** 2 for km, fare in trips) / len(trips)

best = None
for a10 in range(0, 51):          # a = 0.0, 0.1, ..., 5.0
    for b10 in range(0, 31):      # b = 0.0, 0.1, ..., 3.0
        a, b = a10 / 10, b10 / 10
        loss = mse(a, b)
        if best is None or loss < best[0]:
            best = (loss, a, b)

loss, a, b = best
print(f"best a = {a:.1f}, b = {b:.1f}, MSE = {loss:.4f}")
print(f"predicted fare for 6 km: {a + b * 6:.2f}")
```

Output:

```text
best a = 2.4, b = 1.7, MSE = 0.0220
predicted fare for 6 km: 12.60
```

The loops step through whole numbers and divide by $10$, because counting in steps of $0.1$ with floating-point numbers collects rounding errors. The program tried $51 \times 31 = 1581$ settings. The winning model charges £2.40 plus £1.70 per km; its errors on the five trips are $-0.1, -0.1, 0.1, -0.2, 0.2$, a big improvement on the MSE of $0.124$ in [[#ex-mse]]. Notice that $6$ km was not one of the training trips: the model **generalises** from the examples to a new case.
:::
:::

Exhaustive search has a fatal flaw: the number of settings multiplies with every parameter. Two parameters with $51$ and $31$ values gave $1581$ settings; ten parameters with $50$ values each would give $50^{10} \approx 10^{17}$, more than a computer could try in years. Real models have thousands to billions of parameters. They are trained by cleverer methods: some, like the least-squares formula in [[ai-and-machine-learning/linear-regression]], solve for the best parameters directly; most, like **gradient descent**, start from some setting and repeatedly nudge every parameter in the direction that makes the loss smaller. You will program gradient descent in the next chapters, and it is what trains neural networks.

::: warning Low training loss is not the goal
It is tempting to judge a model by its loss on the training data, because that is the number training makes small. But we already know the labels of the training examples; the point is to predict labels we do *not* know. A model can fit its training data perfectly by memorising it — "a message with exactly these words is spam" — and still be useless on next week's messages. Always keep some labelled examples back, never train on them, and measure the model on those. [[ai-and-machine-learning/training-and-testing]] makes this precise; for now remember that the loss which matters is the loss on **new** data.
:::

::: quiz
A model predicts exam marks by $\hat y = 20 + 6h$, where $h$ is hours of revision. Three students revised for $2$, $5$ and $10$ hours and scored $30$, $54$ and $78$. What is the mean squared error?
- [ ] $0$
- [ ] $\tfrac{8}{3}$
- [x] $8$
- [ ] $24$
::: solution
The predictions are $32$, $50$ and $80$, so the errors $\hat y - y$ are $2$, $-4$ and $2$. Their squares are $4$, $16$ and $4$, which add to $24$, and the mean is $24/3 = 8$. The option $0$ is the mean of the errors *without* squaring: the positive and negative errors cancel, which is exactly why we square. $\tfrac83$ is the mean of the *absolute* errors (another loss that is sometimes used), and $24$ forgets to divide by $n$.
:::
:::

## Three kinds of learning

Everything so far has been **supervised learning**: every training example came with the right answer, as if a teacher had marked it. Not all learning works like that. Machine learning is usually divided into three kinds, according to what information the learner is given.

::: definition Supervised, unsupervised and reinforcement learning {#def-kinds}
- In **supervised learning** the training data are pairs $(\mathbf{x}, y)$ of a feature vector and a label, and the model learns to predict $y$ from $\mathbf{x}$. Classification and regression are supervised tasks.
- In **unsupervised learning** the training data are feature vectors with **no labels**, and the learner looks for structure in them: groups of similar examples (**clustering**), unusual examples (**anomaly detection**), or a simpler description of the data.
- In **reinforcement learning** an **agent** takes **actions** in an **environment** and receives **rewards** (numbers, positive or negative). Nobody tells it the right action; it learns a **policy** — a rule for choosing actions — that gives as much total reward as possible over time.
:::

Unsupervised learning is useful precisely because labels are expensive: someone has to read every message to mark it as spam, but unlabelled messages cost nothing. A classic clustering method is **$k$-means**: guess $k$ group centres, put every example with its nearest centre, move each centre to the mean of its group, and repeat until nothing changes.

::: example Finding groups without labels {#ex-kmeans}
A revision website records how many minutes each of ten students spent on it in a week: $3, 5, 4, 30, 6, 28, 35, 2, 33, 7$. Nobody has labelled the students. Use $k$-means with two groups, starting with centres at $0$ and $10$.
::: solution
```python
# Minutes spent on a revision website by 10 students (no labels)
minutes = [3, 5, 4, 30, 6, 28, 35, 2, 33, 7]

centres = [0, 10]                 # first guesses for two group centres
for step in range(1, 4):
    groups = [[], []]
    for m in minutes:             # put each value with its nearest centre
        nearest = 0 if abs(m - centres[0]) <= abs(m - centres[1]) else 1
        groups[nearest].append(m)
    centres = [round(sum(g) / len(g), 2) for g in groups]  # move to the means
    print("step", step, "groups", groups, "centres", centres)
```

Output:

```text
step 1 groups [[3, 5, 4, 2], [30, 6, 28, 35, 33, 7]] centres [3.5, 23.17]
step 2 groups [[3, 5, 4, 6, 2, 7], [30, 28, 35, 33]] centres [4.5, 31.5]
step 3 groups [[3, 5, 4, 6, 2, 7], [30, 28, 35, 33]] centres [4.5, 31.5]
```

In step 1 the second centre starts at $10$, so $6$ and $7$ are nearer to it than to $0$ and join the "high" group, dragging its mean down to $23.17$. In step 2, with centres $3.5$ and $23.17$, the values $6$ and $7$ are nearer the first centre and move across. Step 3 changes nothing, so the method has settled: a group of light users (mean $4.5$ minutes) and a group of heavy users (mean $31.5$ minutes).

The program found the groups, but it cannot tell us what they *mean*. Perhaps the heavy users have an exam soon; perhaps they left the page open. Interpreting clusters is a human job. Here the parameters being learned are the two centres, and the loss being reduced (step by step) is the total squared distance from each value to its centre.
:::
:::

Reinforcement learning is the kind of learning used for game-playing programs, for robots learning to walk, and as one stage in training chatbots. Its difficulty is that a reward may arrive long after the action that earned it: a move early in a game of chess may be what won it forty moves later. The agent must also balance **exploration** (trying actions to find out what they do) against **exploitation** (repeating actions that have worked).

::: example Which kind of learning? {#ex-which}
Say which kind of learning fits each task, and what the features and labels or rewards would be.
1. Predicting whether a photo of a leaf shows a diseased plant, from $5000$ photos marked by plant experts.
2. Dividing a shop's customers into groups with similar shopping habits, to plan adverts.
3. Teaching a simulated robot arm to stack blocks.
4. Predicting a flat's monthly rent from its floor area, number of bedrooms and distance to a station.
::: solution
1. **Supervised** classification. The features are the pixel values of the photo (or measurements made from it); the label is "diseased" or "healthy", supplied by the experts.
2. **Unsupervised** clustering. The features describe each customer's purchases; there are no labels, because nobody knows the "right" groups in advance.
3. **Reinforcement** learning. The agent is the controller of the arm, the actions are motor movements, and the reward might be $+1$ for each block successfully stacked and a small penalty for each block dropped.
4. **Supervised** regression: three numerical features and a numerical label, the rent.
:::
:::

::: quiz
A music app groups songs that are often played one after another, without being told any genres. Which kind of learning is this?
- [ ] Supervised classification
- [ ] Supervised regression
- [x] Unsupervised learning (clustering)
- [ ] Reinforcement learning
::: solution
No song comes with a label saying which group it belongs to, and no reward is given; the program looks for structure in unlabelled data, so this is unsupervised learning. If people had labelled thousands of songs with genres and the app learned to predict the genre of a new song, that would be supervised classification.
:::
:::

## The steps of a machine learning project

Training is only one step of building a useful learning system, and often not the hardest. Professional teams follow something like the following outline; you will see each step in a later chapter.

::: algorithm A machine learning project {#alg-project}
```text
1. Define the task: what is predicted, for whom, and what a mistake costs.
2. Collect examples and, for supervised learning, their labels.
3. Choose and compute features; clean the data (missing values, typing errors).
4. Split the labelled data into a training set and a test set;
   put the test set away.
5. Choose a model family and a loss; train on the training set.
6. Evaluate on the test set; compare with a simple baseline.
7. If it is not good enough, go back to step 2, 3 or 5
   (never tune using the test set).
8. Deploy the model, monitor its mistakes, and retrain when the world changes.
```
:::

Two of these steps deserve a word now. Step 1 includes asking *who could be harmed by a mistake* — a spam filter that hides a job offer, a medical screening tool that misses an illness — which is the subject of [[ai-and-machine-learning/ai-ethics-and-safety]]. Step 8 matters because the world moves on: a spam filter trained in one year meets new tricks the next, and its accuracy slowly decays unless it learns from fresh examples. A model is not finished when it is trained.

::: history
Arthur Samuel's 1959 paper on a program that learned to play checkers (draughts) by playing against itself, published by IBM, helped to give the field the name *machine learning*; the program adjusted the weights of a scoring formula for board positions, a model with parameters in exactly our sense. Clustering by $k$-means was developed by several people independently, and the name "$k$-means" was used by James MacQueen in 1967. In 1997 Tom Mitchell's textbook *Machine Learning* gave the definition that many courses still quote: a program learns from experience $E$ with respect to a task $T$ and performance measure $P$ if its performance at $T$, measured by $P$, improves with $E$. In our language, $T$ is the prediction task, $E$ the training data and $P$ the loss (or accuracy) on new examples.
:::

## Where this leads

The next four chapters each take one model family and follow it through the same four questions: what are the parameters, how are they trained, how is a prediction made, and how good is it? [[ai-and-machine-learning/nearest-neighbours]] is a model with almost no training at all; [[ai-and-machine-learning/linear-regression]] replaces the grid search of [[#ex-grid]] with an exact formula and with gradient descent; [[ai-and-machine-learning/decision-trees]] learns a series of questions; and [[ai-and-machine-learning/neural-networks]] learns thousands of parameters at once. [[ai-and-machine-learning/training-and-testing]] then answers the fourth question properly. For a university-level treatment of the same ideas see [Large Language Models Atlas: the learning problem](/a/llm/lesson.php?c=ml-fundamentals&l=learning-problem).

::: summary
- Machine learning replaces hand-written rules by a **model** with adjustable **parameters**, and chooses the parameters to fit **training examples**.
- Each example is a **feature vector** $\mathbf{x}$; in supervised learning it also has a **label** $y$. A categorical label makes a **classification** task, a numerical label a **regression** task.
- A **loss function** measures how wrong the model is: the error rate for classification, the **mean squared error** $\frac1n\sum(\hat y_i - y_i)^2$ for regression. Training means making the loss small.
- Exhaustive search ([[#alg-search]]) shows what training is, but the number of settings multiplies with each parameter; real models use formulas or gradient descent.
- **Supervised** learning uses labelled examples, **unsupervised** learning finds structure (such as clusters) in unlabelled data, and **reinforcement** learning learns actions from rewards.
- A model is judged by its performance on **new** data, not by its training loss; keep a test set aside.
:::

## Exercises

::: exercise {level=1}
A dataset about phones lists, for each phone, its screen size in inches, its storage in GB, its battery capacity in mAh and its price in pounds. A shop wants to predict a phone's price. What are the features, what is the label, and is the task classification or regression? Write the feature vector of a phone with a $6.1$-inch screen, $128$ GB of storage and a $3300$ mAh battery.
::: solution
The features are screen size, storage and battery capacity; the label is the price. The label is a number, so the task is regression. The feature vector is $(6.1, 128, 3300)$ — in the order the features were listed. The order must be the same for every phone, since the model treats the first number as screen size, the second as storage, and so on.
:::
:::

::: exercise {level=1}
Say whether each task is supervised, unsupervised or reinforcement learning: (a) a program learns to land a simulated drone, receiving $+100$ for a safe landing and $-100$ for a crash; (b) a bank looks for card payments that are unlike any of a customer's usual payments, with no list of known frauds; (c) a program learns to read handwritten postcodes from $60\,000$ images, each with the correct postcode typed in.
::: solution
(a) Reinforcement learning: there are actions and rewards but no labelled "right action". (b) Unsupervised learning (anomaly detection): there are no labels, and the program looks for unusual examples. (c) Supervised classification: every image is labelled with its correct characters.
:::
:::

::: exercise {level=1 check="2/3"}
Find the mean squared error of the model $\hat y = 2x + 1$ on the three examples $(x, y) = (1, 3)$, $(2, 6)$, $(4, 8)$. (Enter the exact value as a fraction.)
::: solution
The predictions are $3$, $5$ and $9$, so the errors $\hat y - y$ are $0$, $-1$ and $1$, and the squared errors are $0$, $1$ and $1$. The mean squared error is $\frac{0 + 1 + 1}{3} = \frac23$.
:::
:::

::: exercise {level=2 check="3"}
Two more messages are added to the training data of [[#ex-threshold]]: a ham message with $3$ links and a spam message with $1$ link. Using the same model and loss, what is the smallest number of training errors any threshold $t$ can achieve now, and which thresholds achieve it? (Enter the smallest number of errors.)
::: hint
For each $t$ from $0$ to $7$, count the ham messages with at least $t$ links and the spam messages with fewer than $t$ links.
:::
::: solution
Running the program of [[#ex-threshold]] with the two extra messages in the list gives:

```text
t = 0 errors = 6
t = 1 errors = 4
t = 2 errors = 3
t = 3 errors = 3
t = 4 errors = 3
t = 5 errors = 4
t = 6 errors = 5
t = 7 errors = 6
```

The smallest number of errors is $3$, achieved by $t = 2$, $3$ and $4$. For example, at $t = 3$ the errors are the ham message with $3$ links and the spam messages with $1$ and $2$ links. The new examples make the classes overlap more, so the best possible threshold rule is worse than before. More features (such as words in capitals) might separate them better.
:::
:::

::: exercise {level=2}
A student writes this loss function for the taxi model and finds that `loss(5.08, 1.0)` prints `-1.7763568394002506e-16`, a loss of practically zero, for a model that is clearly not a good fit (it predicts £6.08 for $1$ km, where the fare was £4.20). Find the bug and fix it.

```python
def loss(a, b):
    return sum(a + b * km - fare for km, fare in trips) / len(trips)
```
::: solution
The function averages the errors without squaring them, so positive and negative errors cancel. With $a = 5.08$ and $b = 1.0$ the errors are $1.88, 1.18, 0.68, -1.02, -2.72$, which add up to exactly $0$; the tiny negative number printed is floating-point rounding. So the "loss" is zero although every prediction is wrong by up to £2.72. (A loss that can be negative is itself a sign that something is wrong.) The fix is to square each error:

```python
def loss(a, b):
    return sum((a + b * km - fare) ** 2 for km, fare in trips) / len(trips)
```

Squaring (or taking the absolute value) makes every error count against the model.
:::
:::

::: exercise {level=2 check="0.222"}
Using the taxi data, compute the mean squared error of the model $\hat y = 3 + 1.5 \times \text{km}$. Which is better, this model or the model of [[#ex-mse]]? (Enter the MSE to three decimal places.)
::: solution
The predictions are $4.50$, $6.00$, $7.50$, $10.50$, $15.00$, so the errors are $0.30$, $0.10$, $0.10$, $-0.60$, $-0.80$, with squares $0.09$, $0.01$, $0.01$, $0.36$, $0.64$. Their sum is $1.11$ and the MSE is $1.11/5 = 0.222$. The model of [[#ex-mse]] had MSE $0.124$, so it fits these trips better, and the grid-search model ($0.022$) is better than both.
:::
:::

::: exercise {level=3 check="85766121"}
A model has $6$ parameters. A student plans to train it by exhaustive search, trying every combination of $21$ values for each parameter. How many settings must be tried? If each takes one millisecond, roughly how long will the search take? What happens to the number of settings if a seventh parameter is added? (Enter the number of settings.)
::: solution
Each parameter can take $21$ values independently, so there are $21^6 = 85\,766\,121$ settings. At $1$ ms each that is about $85\,766$ seconds, a little under $24$ hours ($23.8$ hours). A seventh parameter multiplies the count by $21$ again, to $21^7 = 1\,801\,088\,541$, about $21$ days. This multiplicative growth is why exhaustive search is useless for real models, which have thousands or billions of parameters; they are trained by methods such as gradient descent that improve all the parameters together.
:::
:::

::: exercise {level=3}
Write a program that runs $k$-means with **three** groups on the minutes data of [[#ex-kmeans]], starting from centres $0$, $10$ and $20$. Print the groups and centres after each of four steps. Then describe the groups you obtain and explain why the result is less useful than the two-group answer.
::: hint
Generalise the line that chooses `nearest`: find the index of the centre with the smallest distance, for example with `min(range(len(centres)), key=lambda j: abs(m - centres[j]))`.
:::
::: solution
```python
minutes = [3, 5, 4, 30, 6, 28, 35, 2, 33, 7]

centres = [0, 10, 20]
for step in range(1, 5):
    groups = [[] for _ in centres]
    for m in minutes:
        nearest = min(range(len(centres)), key=lambda j: abs(m - centres[j]))
        groups[nearest].append(m)
    centres = [round(sum(g) / len(g), 2) for g in groups]
    print("step", step, "groups", groups, "centres", centres)
```

Output:

```text
step 1 groups [[3, 5, 4, 2], [6, 7], [30, 28, 35, 33]] centres [3.5, 6.5, 31.5]
step 2 groups [[3, 5, 4, 2], [6, 7], [30, 28, 35, 33]] centres [3.5, 6.5, 31.5]
step 3 groups [[3, 5, 4, 2], [6, 7], [30, 28, 35, 33]] centres [3.5, 6.5, 31.5]
step 4 groups [[3, 5, 4, 2], [6, 7], [30, 28, 35, 33]] centres [3.5, 6.5, 31.5]
```

The method settles at once: it splits the light users into "about $3.5$ minutes" and "about $6.5$ minutes" and keeps the heavy users together. (The value $5$ is exactly halfway between the centres $0$ and $10$ in step 1; `min` returns the first index on a tie, so it joins the first group.) The split of the light users is real in the sense that it lowers the total squared distance, but a difference of three minutes a week is too small to mean anything. Clustering always finds as many groups as you ask for; deciding how many groups are meaningful is a human judgement. (If a group ever became empty, `sum(g) / len(g)` would divide by zero; a careful program would check for that.)
:::
:::
