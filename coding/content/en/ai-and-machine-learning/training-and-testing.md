Two students enter a school competition to build a classifier that spots spam. Priya reports that her model is $100\%$ accurate. Tom reports $91\%$. Priya's model sounds better, until the judges ask how the numbers were measured. Priya tested her model on the same messages it was trained on — and her model was a $1$-nearest-neighbour classifier, which by [[ai-and-machine-learning/nearest-neighbours#thm-1nn]] *always* scores $100\%$ on its own training data. Tom kept a fifth of his messages locked away, never looked at them while building the model, and measured his $91\%$ on those. Only Tom's number says anything about how the model will do next week.

Every chapter so far has hinted at this. The point of a model is to predict labels we do not know, so the only honest measure of a model is its performance on examples it has never seen. This chapter turns that principle into practice: how to split the data, how to recognise overfitting and underfitting, how to choose hyperparameters without cheating, and which numbers to report. Accuracy alone, it turns out, can be badly misleading, so we also meet the confusion matrix, precision and recall — and the humble **baseline**, the simple rule that any model worth using must beat.

## Training, validation and test sets

::: definition Training, validation and test sets {#def-split}
Before building a model, the labelled examples are divided at random into separate sets:

- the **training set**, used to fit the model's parameters;
- the **validation set**, used to compare models and choose hyperparameters (such as $k$ in $k$-NN, the depth of a tree, the learning rate or the number of hidden neurons);
- the **test set**, used **once**, at the very end, to estimate how well the chosen model will perform on new data.

No example may be in more than one set. A common split is about $60\%$, $20\%$ and $20\%$.
:::

Why three sets and not two? Choosing a hyperparameter is itself a kind of training: if we try twenty values of $k$ and keep the one that does best on some set of examples, the winning score is partly luck — the value that happened to suit those particular examples. That score is therefore a little too optimistic. The test set must be kept out of *every* decision, including the choice of hyperparameters, so that its score is a fair estimate. Think of the validation set as mock exams that you may practise on as often as you like, and the test set as the real exam, which you sit once.

The split must be **random**. If the examples are in some order — all the spam first, or the oldest messages first — taking the first $80\%$ for training could give a training set with no examples of some kind at all. Shuffle first.

::: example Choosing $k$ honestly {#ex-honest}
Generate $200$ examples in two overlapping classes, split them into $120$ training, $40$ validation and $40$ test examples, choose $k$ for a $k$-NN classifier on the validation set, and report the test accuracy of the chosen $k$.
::: solution
The two classes are clouds of points: class A is spread around $(0, 0)$ and class B around $(0.6, 0.6)$, each coordinate up to $1$ away from the centre, so the clouds overlap a lot and no classifier can be perfect.

```python
import random
from collections import Counter
from math import dist

def knn(query, data, k):
    by_distance = sorted(data, key=lambda ex: dist(query, ex[0]))
    votes = Counter(label for features, label in by_distance[:k])
    return votes.most_common(1)[0][0]

def accuracy(train, examples, k):
    return sum(knn(x, train, k) == y for x, y in examples) / len(examples)

random.seed(1)
examples = []
for _ in range(200):                       # two overlapping clouds of points
    label = random.choice("AB")
    centre = 0.0 if label == "A" else 0.6
    x = (centre + random.uniform(-1, 1), centre + random.uniform(-1, 1))
    examples.append((x, label))

random.shuffle(examples)
train, valid, test = examples[:120], examples[120:160], examples[160:]
for k in (1, 3, 9, 25, 61, 119):
    print(f"k = {k:3d}  train {accuracy(train, train, k):.3f}  validation {accuracy(train, valid, k):.3f}")
best_k = max((1, 3, 9, 25, 61, 119), key=lambda k: accuracy(train, valid, k))
print("chosen k:", best_k, " test accuracy:", accuracy(train, test, best_k))
```

Output:

```text
k =   1  train 1.000  validation 0.700
k =   3  train 0.883  validation 0.725
k =   9  train 0.842  validation 0.800
k =  25  train 0.742  validation 0.675
k =  61  train 0.783  validation 0.625
k = 119  train 0.575  validation 0.500
chosen k: 9  test accuracy: 0.7
```

Read the table from top to bottom. With $k = 1$ the training accuracy is a perfect $1.000$ but the validation accuracy is only $0.700$: the model has memorised the training points, noise and all. With $k = 119$ — all but one of the training examples — the model predicts the majority class almost everywhere and is poor on both sets. The best validation score, $0.800$, is at $k = 9$.

The test accuracy of the chosen model is $0.700$, *lower* than its validation score of $0.800$. That is exactly the optimism described above: $k = 9$ won partly because it happened to suit those $40$ validation examples. The test score is the one to report. With only $40$ test examples it is still rough — each example is worth $2.5$ percentage points — and a different random split would give a somewhat different number; with more data, estimates become more precise.
:::
:::

## Overfitting and underfitting

The table in [[#ex-honest]] shows the two ways a model can fail.

::: definition Overfitting and underfitting {#def-overfit}
A model **overfits** when it fits the training data much better than new data, because it has learned the accidental details (the **noise**) of the training examples as well as the real pattern. A model **underfits** when it is too simple to capture the real pattern, so that it does poorly even on the training data. The **generalisation gap** is the difference between a model's performance on the training data and on new data.
:::

Overfitting shows as a *large gap*: excellent training performance, much worse validation performance. Underfitting shows as *poor performance on both*. Between them is a sweet spot, and every kind of model has a dial that moves along this range: $k$ in nearest neighbours (small $k$ overfits), the depth of a decision tree (deep trees overfit), the number of parameters of a network, the degree of a polynomial.

::: widget regression
points: 1,2.1; 2,3.4; 3,3.2; 4,4.9; 5,4.6; 6,6.3; 7,6.1; 8,7.8
degree: 1
residuals: true
x: 0, 9
y: 0, 10
caption: Eight noisy measurements of a quantity that grows steadily, fitted by a polynomial. Degree $1$, a straight line, follows the trend and ignores the zig-zags. Slide the degree up to $7$: the curve now passes through every point exactly (all residuals are zero), but it swings wildly between and beyond them. Which curve would you trust to predict the value at $x = 8.5$, or at $x = 4.5$? The degree-$7$ curve has overfitted — it has learned the noise. Try degree $0$ too: a flat line underfits.
:::

::: warning Never tune on the test set
If you look at test results, change the model, and look again, the test set has become a validation set, and its score is no longer an honest estimate. This happens easily and gradually: "just one more try" with a different learning rate, a different feature, a different random seed. The discipline is simple: decide everything using training and validation data, then run the test once and report what you get, even if you are disappointed. A related trap is **data leakage**, when information from the test examples sneaks into training: scaling features using the whole dataset ([[ai-and-machine-learning/nearest-neighbours]]), duplicate examples that appear in both sets, or a feature that is only known after the label (predicting whether a patient was ill using "number of days in hospital"). A suspiciously good result is more often a leak than a breakthrough.
:::

::: quiz
A decision tree scores $62\%$ on its training data and $60\%$ on its validation data. A deeper tree scores $99\%$ and $64\%$. What is the best description?
- [ ] The first tree overfits; the second underfits.
- [x] The first tree underfits; the second overfits.
- [ ] Both trees overfit.
- [ ] The second tree is clearly the best possible model.
::: solution
The first tree is poor on both sets with a small gap: it is too simple, so it underfits. The second has a huge gap between $99\%$ and $64\%$: it has memorised its training data, so it overfits. A tree of medium depth, chosen on the validation set, will probably do better than both on new data.
:::
:::

### Cross-validation

With a small dataset, setting aside a validation set wastes precious examples, and the result depends heavily on which examples happened to land in it. **Cross-validation** uses every example for validation once.

::: algorithm $k$-fold cross-validation {#alg-cv}
```text
INPUT  labelled examples D, a number of folds K, a way to train and score a model
divide D (after shuffling) into K parts ("folds") of nearly equal size
FOR f <- 1 TO K
    train a model on all the folds except fold f
    score it on fold f
ENDFOR
OUTPUT the average of the K scores
```
:::

(The letter $K$ here has nothing to do with the $k$ of nearest neighbours; the clash of names is traditional, so watch out.) With $K$ equal to the number of examples, each fold is a single example and we get the **leave-one-out** method of [[ai-and-machine-learning/nearest-neighbours#ex-loo]]. Common choices are $K = 5$ or $10$. Cross-validation costs $K$ times as much training, but gives a steadier estimate. It is used to choose hyperparameters; the final test set is still kept apart.

## Beyond accuracy: the confusion matrix

**Accuracy** — the fraction of predictions that are correct — is the obvious score, but it hides *which* mistakes a model makes, and the kinds of mistake can matter very differently. A spam filter that lets an occasional spam through is a nuisance; one that hides a message about a job interview is a disaster. For a task with two classes we call one class **positive** (usually the one we are trying to detect: spam, fraud, illness) and the other **negative**, and we count four kinds of outcome.

::: definition Confusion matrix, precision and recall {#def-confusion}
For a two-class problem with a chosen positive class, the **confusion matrix** counts the test examples of each kind:

| | predicted positive | predicted negative |
|---|---|---|
| **actually positive** | true positives (TP) | false negatives (FN) |
| **actually negative** | false positives (FP) | true negatives (TN) |

From these counts,

$$
\text{accuracy} = \frac{TP + TN}{TP + FP + FN + TN}, \qquad \text{precision} = \frac{TP}{TP + FP}, \qquad \text{recall} = \frac{TP}{TP + FN} .
$$

**Precision** answers "when the model says positive, how often is it right?"; **recall** (also called *sensitivity*) answers "of the real positives, how many does the model find?".
:::

::: example A confusion matrix in Python {#ex-confusion}
A spam filter is tested on $16$ messages. Compute its confusion matrix, accuracy, precision and recall with "spam" as the positive class.
::: solution
```python
actual    = ["spam", "ham", "ham", "spam", "ham", "ham", "spam", "ham",
             "ham", "spam", "ham", "ham", "ham", "spam", "ham", "ham"]
predicted = ["spam", "ham", "spam", "spam", "ham", "ham", "ham", "ham",
             "ham", "spam", "ham", "spam", "ham", "ham", "ham", "ham"]

def confusion(actual, predicted, positive):
    tp = fp = fn = tn = 0
    for a, p in zip(actual, predicted):
        if p == positive:
            if a == positive: tp += 1
            else:             fp += 1
        else:
            if a == positive: fn += 1
            else:             tn += 1
    return tp, fp, fn, tn

tp, fp, fn, tn = confusion(actual, predicted, "spam")
print("TP", tp, "FP", fp, "FN", fn, "TN", tn)
print("accuracy ", round((tp + tn) / len(actual), 3))
print("precision", round(tp / (tp + fp), 3))
print("recall   ", round(tp / (tp + fn), 3))
```

Output:

```text
TP 3 FP 2 FN 2 TN 9
accuracy  0.75
precision 0.6
recall    0.6
```

As a table:

| | predicted spam | predicted ham |
|---|---|---|
| **actually spam** (5) | 3 | 2 |
| **actually ham** (11) | 2 | 9 |

The filter caught $3$ of the $5$ spam messages (recall $\tfrac35 = 0.6$), and of the $5$ messages it flagged, $3$ really were spam (precision $\tfrac35 = 0.6$). It also sent $2$ genuine messages to the spam folder, the costly mistake. The four numbers always add up to the number of test examples, $16$, which is a useful check.
:::
:::

Precision and recall pull against each other. A filter that flags only messages it is very sure about has high precision but misses a lot (low recall); a filter that flags anything slightly suspicious finds almost all the spam (high recall) but also flags many genuine messages (low precision). Most classifiers produce a score, such as the output of a sigmoid neuron, and compare it with a threshold; moving the threshold trades one for the other. Which balance is right depends on the costs of the two mistakes, and that is a human decision, not a mathematical one. A cancer-screening test should have very high recall, because a missed case is grave and a false alarm leads only to a further test; a filter that deletes messages automatically needs very high precision.

::: example Moving the threshold {#ex-threshold}
A spam filter gives each message a score between $0$ and $1$ and flags it as spam if the score is at least a threshold. On ten test messages the scores and true labels are listed below. Find the precision and recall for thresholds $0.3$, $0.5$ and $0.8$.
::: solution
```python
# (score from the model, actual label) for ten test messages
scored = [(0.95, "spam"), (0.90, "spam"), (0.85, "spam"), (0.70, "ham"), (0.60, "ham"),
          (0.55, "spam"), (0.40, "ham"), (0.35, "spam"), (0.20, "ham"), (0.05, "ham")]

for threshold in (0.3, 0.5, 0.8):
    flagged = [label for score, label in scored if score >= threshold]
    tp = flagged.count("spam")
    fp = flagged.count("ham")
    fn = sum(1 for score, label in scored if score < threshold and label == "spam")
    print(f"threshold {threshold}: flagged {len(flagged)}, "
          f"precision {tp / (tp + fp):.2f}, recall {tp / (tp + fn):.2f}")
```

Output:

```text
threshold 0.3: flagged 8, precision 0.62, recall 1.00
threshold 0.5: flagged 6, precision 0.67, recall 0.80
threshold 0.8: flagged 3, precision 1.00, recall 0.60
```

There are $5$ spam messages. At threshold $0.3$ the filter flags $8$ messages and catches all $5$ spam (recall $1$), but $3$ of its $8$ flags are genuine messages: precision $\tfrac58 = 0.625$, which Python's formatting rounds to `0.62` (it rounds an exact half to the even digit). At $0.5$ it flags $6$, catching $4$ spam: precision $\tfrac46$, recall $\tfrac45$. At $0.8$ it flags only the top $3$, all spam: precision $1$, but recall only $\tfrac35$. Raising the threshold made the filter more trustworthy and less thorough. The model did not change — only the rule for turning its score into a decision.
:::
:::

::: quiz
A model for spotting faulty parts on a production line is tested on $1000$ parts. It flags $50$ parts, of which $40$ are really faulty; altogether $60$ parts are faulty. What are its precision and recall?
- [ ] precision $0.8$, recall $0.8$
- [x] precision $0.8$, recall $\tfrac23$
- [ ] precision $\tfrac23$, recall $0.8$
- [ ] precision $0.04$, recall $0.06$
::: solution
$TP = 40$ and $FP = 50 - 40 = 10$, so precision is $\tfrac{40}{50} = 0.8$. $FN = 60 - 40 = 20$ faulty parts were missed, so recall is $\tfrac{40}{60} = \tfrac23$. The model is usually right when it raises the alarm, but it misses a third of the faulty parts.
:::
:::

## Baselines

::: definition Baseline {#def-baseline}
A **baseline** is a very simple prediction rule used as a point of comparison. The most common is the **majority-class baseline**, which ignores the features and always predicts the most common class in the training data; its accuracy equals the fraction of examples in that class. For regression, the corresponding baseline always predicts the mean of the training labels.
:::

A model is only useful if it beats the baseline, and for **imbalanced** data — where one class is much rarer than the other — the baseline can be startlingly high.

::: example A 99% accurate model that is useless {#ex-baseline}
A bank's test set has $1000$ card payments, $10$ of them fraudulent. Model X predicts "not fraud" for every payment. Model Y flags $48$ payments, $8$ of which are frauds. Compare their accuracy, precision and recall with "fraud" as the positive class.
::: solution
Model X: $TP = 0$, $FN = 10$, $FP = 0$, $TN = 990$. Accuracy $\tfrac{990}{1000} = 99\%$. Recall $\tfrac{0}{10} = 0$: it never catches a fraud. Its precision is $\tfrac00$, undefined, since it never says "fraud". Model X is the majority-class baseline.

Model Y: $TP = 8$, $FP = 40$, $FN = 2$, $TN = 950$. Accuracy $\tfrac{958}{1000} = 95.8\%$, *lower* than model X. Recall $\tfrac{8}{10} = 80\%$ and precision $\tfrac{8}{48} \approx 16.7\%$.

By accuracy, the useless model wins. By recall, model Y catches four frauds in five, and checking $48$ flagged payments by hand to find $8$ frauds may be well worth the effort. With imbalanced classes, accuracy mainly measures how rare the positive class is. Always report the baseline, and the confusion matrix, alongside any accuracy figure.
:::
:::

Rarity has a second, subtler effect. Suppose a classifier finds $95\%$ of positives and correctly clears $95\%$ of negatives. If positives are common, most of its alarms are real. If positives are rare, the few true alarms are swamped by false alarms from the huge negative class, and the precision collapses — even though the classifier has not changed at all.

::: widget bayes
mode: test
prevalence: 0.01
sensitivity: 0.95
specificity: 0.95
caption: A classifier with recall (sensitivity) $95\%$ that correctly clears $95\%$ of negatives (its specificity), applied to a population in which $1\%$ of cases are positive, shown as natural frequencies. Of the people it flags, only about one in six is a true positive, so its precision is about $16\%$. Raise the prevalence to $0.2$ and the precision rises above $80\%$, with the classifier unchanged. A precision measured on a test set with many positives says little about precision in a population where positives are rare.
:::

::: application Evaluating AI in the news
When a news story says that an AI system "detects a disease with $94\%$ accuracy", the questions of this chapter apply. Was it tested on patients it had never seen, from different hospitals from the training data? What fraction of the test patients had the disease, and what would the majority-class baseline score? What are its recall and precision, and how would they change in a population where the disease is rarer? Was the test set used once, or were many versions tried and the best one reported? Reputable studies answer all of these; a headline number without them tells you very little.
:::

::: history
The idea of judging a prediction method on data not used to build it is old in statistics; Mervyn Stone's 1974 paper "Cross-validatory choice and assessment of statistical predictions" set out cross-validation as a general method for both choosing and assessing models. Machine learning competitions made the hidden test set famous. In the Netflix Prize, launched in 2006 and won in 2009, teams competed to improve a film-recommendation system by $10\%$; the leaderboard was scored on one set of withheld ratings, while the prize was decided on a separate, secret set, so that teams could not win by tuning to the leaderboard. The same arrangement is used by competition sites today.
:::

## Where this leads

Every model in this course can now be judged fairly. The ideas reach well beyond school projects: large language models are compared on **benchmarks**, which are test sets of questions, and a benchmark is only meaningful if its questions did not appear in the model's training data — a form of leakage that is hard to rule out when training data are collected from the whole web ([[ai-and-machine-learning/language-models]]). Comparing error rates between groups of people, rather than overall, is the starting point for detecting unfair bias ([[ai-and-machine-learning/ai-ethics-and-safety]]). For the statistics of evaluation — confidence intervals for accuracy, ROC curves, calibration — see [Large Language Models Atlas: evaluation metrics](/a/llm/lesson.php?c=ml-fundamentals&l=evaluation-metrics).

::: summary
- Judge a model only on examples it has not seen: split the data at random into **training**, **validation** and **test** sets ([[#def-split]]); use the test set once.
- **Overfitting** shows as a large gap between training and validation performance; **underfitting** as poor performance on both. Hyperparameters ($k$, depth, size) move a model between the two.
- **Cross-validation** ([[#alg-cv]]) averages over several train/validation splits; leave-one-out is the extreme case.
- Avoid **leakage**: no test information in training, including in scaling and in repeated tuning.
- The **confusion matrix** counts TP, FP, FN and TN; **precision** $= TP/(TP + FP)$ and **recall** $= TP/(TP + FN)$ describe the mistakes that accuracy hides.
- Always compare with a **baseline**: with imbalanced classes the majority-class baseline can have very high accuracy, and precision falls when positives are rare.
:::

## Exercises

::: exercise {level=1 check="0.85"}
A classifier's confusion matrix on $100$ test examples is $TP = 40$, $FN = 5$, $FP = 10$, $TN = 45$. What is its accuracy? (Enter a decimal.)
::: solution
$\frac{TP + TN}{100} = \frac{40 + 45}{100} = 0.85$.
:::
:::

::: exercise {level=1 check="0.8"}
For the classifier of the previous exercise, find the precision and the recall. (Enter the precision.)
::: solution
Precision $= \frac{40}{40 + 10} = 0.8$. Recall $= \frac{40}{40 + 5} = \frac{8}{9} \approx 0.889$.
:::
:::

::: exercise {level=1}
For each pair of (training accuracy, validation accuracy), say whether the model is probably overfitting, underfitting, or about right: (a) $98\%$, $70\%$; (b) $66\%$, $65\%$; (c) $86\%$, $84\%$, where the best result anyone has achieved on this task is about $85\%$.
::: solution
(a) Overfitting: a large gap between training and validation. (b) Underfitting: poor on both, small gap — unless the task is so hard that $65\%$ is the best possible, which we would check against other models and a baseline. (c) About right: high performance on both, a small gap, close to the best known result.
:::
:::

::: exercise {level=2 check="0.87"}
A dataset of $1000$ loan applications has $870$ that were repaid and $130$ that were not. What accuracy does the majority-class baseline achieve? A student's model is $85\%$ accurate. Is it useless? (Enter the baseline accuracy as a decimal.)
::: solution
The baseline always predicts "repaid" and is right $870$ times: accuracy $0.87$. The model's $85\%$ accuracy is *below* the baseline, so by accuracy alone it looks useless. But accuracy is not the whole story: if the model finds most of the $130$ applications that were not repaid (high recall for that class), it may be valuable even with lower accuracy, while the baseline finds none. We need its confusion matrix to decide.
:::
:::

::: exercise {level=2 check="50"}
A student splits $200$ shuffled examples with the following code, trains a model on `train` and reports a test accuracy that is surprisingly high. Find the bug. How many examples are in both sets? (Enter the number.)

```python
train = examples[:150]
test = examples[100:]
```
::: solution
The slices overlap: `train` is examples $0$ to $149$ and `test` is examples $100$ to $199$, so examples $100$ to $149$ — that is, $50$ examples — are in both. Half the test set was seen during training, which inflates the test score, especially for a model like $1$-NN that remembers its training data perfectly. The fix is to split at one index, for example `train = examples[:150]` and `test = examples[150:]`. A good habit is to check that the sizes add up: `assert len(train) + len(test) == len(examples)` and, if the examples are distinct, that no example is in both.
:::
:::

::: exercise {level=2 check="8/29"}
The **$F_1$ score** combines precision $P$ and recall $R$ into one number: $F_1 = \dfrac{2PR}{P + R}$. Compute $F_1$ for model Y of [[#ex-baseline]], and show that in general $F_1 = \dfrac{2\,TP}{2\,TP + FP + FN}$. (Enter $F_1$ for model Y as a fraction.)
::: solution
$P = \tfrac{TP}{TP + FP}$ and $R = \tfrac{TP}{TP + FN}$. Then $2PR = \tfrac{2\,TP^2}{(TP + FP)(TP + FN)}$ and $P + R = \tfrac{TP(TP + FN) + TP(TP + FP)}{(TP + FP)(TP + FN)} = \tfrac{TP(2\,TP + FP + FN)}{(TP + FP)(TP + FN)}$, so $F_1 = \tfrac{2\,TP}{2\,TP + FP + FN}$. For model Y, $TP = 8$, $FP = 40$, $FN = 2$, so $F_1 = \tfrac{16}{16 + 40 + 2} = \tfrac{16}{58} = \tfrac{8}{29} \approx 0.276$. The $F_1$ score is low because precision is low, even though recall is $0.8$; for model X it is $0$.
:::
:::

::: exercise {level=3}
Write `cross_validate(data, k, folds)`, which returns the average accuracy of $k$-NN over the given number of folds, using every `folds`-th example as a fold (`data[f::folds]`). Run it on the twelve `nights` examples of [[ai-and-machine-learning/nearest-neighbours#ex-loo]] with $3$ folds and with $12$ folds, for $k = 1, 3, 5$. Which setting reproduces the leave-one-out results, and why?
::: solution
```python
from collections import Counter
from math import dist

def knn(query, data, k):
    by_distance = sorted(data, key=lambda ex: dist(query, ex[0]))
    votes = Counter(label for features, label in by_distance[:k])
    return votes.most_common(1)[0][0]

def cross_validate(data, k, folds):
    """Average accuracy of k-NN over the given number of folds."""
    scores = []
    for f in range(folds):
        test = data[f::folds]                       # every folds-th example
        train = [ex for i, ex in enumerate(data) if i % folds != f]
        correct = sum(knn(x, train, k) == y for x, y in test)
        scores.append(correct / len(test))
    return sum(scores) / folds

nights = [((0.85, 0.10), "yes"), ((0.70, 0.60), "no"), ((0.90, 0.00), "yes"),
          ((0.60, 0.90), "no"), ((0.75, 0.20), "yes"), ((0.65, 0.30), "no"),
          ((0.80, 0.45), "yes"), ((0.55, 0.15), "no"), ((0.70, 0.05), "yes"),
          ((0.80, 0.80), "no"), ((0.65, 0.70), "no"), ((0.95, 0.30), "yes")]
for k in (1, 3, 5):
    print("k =", k, " 3-fold", round(cross_validate(nights, k, 3), 3),
          " 12-fold", round(cross_validate(nights, k, 12), 3))
```

Output:

```text
k = 1  3-fold 0.583  12-fold 0.667
k = 3  3-fold 0.75  12-fold 0.75
k = 5  3-fold 0.75  12-fold 0.75
```

With $12$ folds, each fold is one example and the model is trained on the other eleven, which is exactly leave-one-out; the results $0.667$, $0.75$, $0.75$ match the earlier chapter. With $3$ folds each model is trained on only $8$ examples, so $1$-NN does a little worse. Taking every third example as a fold (rather than consecutive blocks) is a simple way to spread the classes across folds; for data in a meaningful order, shuffle first.
:::
:::

::: exercise {level=3 check="2/13"}
A screening test finds $90\%$ of people who have a condition (recall $0.9$) and correctly clears $95\%$ of people who do not. In a population of $10\,000$ people, $1\%$ have the condition. Fill in the confusion matrix and find the precision. Then repeat for a population in which $10\%$ have the condition. (Enter the precision for the $1\%$ population as a fraction.)
::: solution
At $1\%$: $100$ people have the condition, so $TP = 90$ and $FN = 10$. $9900$ do not, so $TN = 0.95 \times 9900 = 9405$ and $FP = 495$. Precision $= \frac{90}{90 + 495} = \frac{90}{585} = \frac{2}{13} \approx 0.154$. Only about $15\%$ of positive results are real.

At $10\%$: $1000$ have the condition, so $TP = 900$ and $FN = 100$; $9000$ do not, so $TN = 8550$ and $FP = 450$. Precision $= \frac{900}{1350} = \frac23 \approx 0.667$.

The test is identical in both populations, but its precision rises from about $15\%$ to about $67\%$ because positives are ten times more common. This is why screening programmes for rare conditions always follow a positive result with a second, more accurate test.
:::
:::
