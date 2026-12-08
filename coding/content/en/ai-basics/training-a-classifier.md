A music app wants to sort songs into two playlists, **calm** (for homework and winding down) and **lively** (for running and parties). Nobody wants to listen to millions of songs and sort them by hand, and nobody can write a precise rule for "calm" — but listeners can easily say whether one song feels calm or lively. So the app's makers do what we did with the watering robot in [[ai-basics/rules-versus-learning]]: they collect examples that people have already sorted, and let a program learn from them.

For each song a program measures two things: its **speed** (how fast the beat is) and its **loudness**, each as a score from 0 to 10. A group of listeners labels twelve songs:

| song | speed | loudness | label |
|---|---|---|---|
| A | 4.0 | 1.5 | calm |
| B | 3.5 | 2.0 | calm |
| C | 5.0 | 1.0 | calm |
| D | 4.5 | 2.5 | calm |
| E | 3.0 | 1.5 | calm |
| F | 6.0 | 3.5 | calm |
| G | 8.0 | 6.0 | lively |
| H | 6.5 | 4.5 | lively |
| I | 9.0 | 7.5 | lively |
| J | 5.5 | 3.0 | lively |
| K | 7.0 | 5.5 | lively |
| L | 3.5 | 4.0 | lively |

(All the songs and scores in this chapter are invented.) Now a new song arrives, with speed 6.5 and loudness 3.5. Is it calm or lively?

In this chapter we build a program that answers questions like this, called a **classifier**, and — just as important — we find out how to tell whether its answers can be trusted. The method we use, **nearest neighbours**, is one of the simplest in machine learning, and it shows almost every important idea: features and labels, training, testing and measuring accuracy.

## Classifiers, features and labels {#sec-classifiers}

::: definition Classifier {#def-classifier}
A **classifier** is a program that puts each example into one of a fixed set of **classes** (also called categories or labels): *calm* or *lively*; *spam* or *not spam*; *cat*, *dog* or *rabbit*. A classifier that is **trained** has learned how to do this from **labelled examples** — examples whose class is already known.
:::

In [[ai-basics/rules-versus-learning]] you met the words **feature** (a measurement of an example, such as speed) and **label** (the right answer for it, such as *calm*). A classifier never sees the song itself. It sees only the features, so choosing them is one of the most important decisions anyone building a classifier makes.

::: example Choosing features {#ex-features}
The makers of the app consider four possible features: (a) speed, (b) loudness, (c) the number of letters in the song's title, (d) the year the song was released. Which are likely to help a classifier tell calm from lively, and which are not?

::: solution
(a) and (b) are **useful**: how fast and how loud a song is has a lot to do with whether it feels calm or lively. They will not decide every case — a slow song can still be loud and exciting — but they are good clues.

(c) is **useless**: the length of a title has nothing to do with how the song sounds. A classifier given only title lengths could still find "patterns" in twelve songs, by coincidence, but they would not work on new songs.

(d) is **doubtful and possibly harmful**: there may be a weak link (fashions in music change), but a classifier that used it might simply learn "old songs are calm" from whatever songs happened to be in the training data. Features should have a real connection to the label, not just a lucky one.
:::
:::

Because we have two features, each song can be drawn as a point on a grid: speed across, loudness up. Calm songs cluster at the bottom left (slow, quiet) and lively songs at the top right. But there is no perfectly clean line between them: song F (6.0, 3.5) is calm, while song J (5.5, 3.0), close by, is lively, and song L (3.5, 4.0) is a slow but loud lively song. Real data are almost always messy like this.

## The nearest-neighbour classifier {#sec-nn}

Here is a sensible way to label the new song: find the labelled song that is **most similar** to it, and copy that song's label. "Most similar" means closest on the grid.

::: algorithm Nearest-neighbour classifier {#alg-nn}
```text
To classify a new example:
1. For every labelled training example, work out its distance
   from the new example.
2. Find the training example with the smallest distance —
   the new example's nearest neighbour.
3. Give the new example the same label as its nearest neighbour.
```
:::

That is the whole classifier. Notice what "training" means here: nothing is calculated in advance; the classifier just **stores the labelled examples** and does its work when a question arrives. (Other classifiers, such as the threshold learner of [[ai-basics/rules-versus-learning]], do their work in advance and then throw the examples away.)

::: example One feature: the nearest speed {#ex-one-feature}
Suppose the classifier used only speed. A new song has speed 5.8. Which training song is its nearest neighbour, and what label does it get?

::: solution
With one feature, the distance is just the difference between the two speeds (ignoring any minus sign). The closest speeds in the table are:

| song | speed | distance from 5.8 | label |
|---|---|---|---|
| F | 6.0 | 0.2 | calm |
| J | 5.5 | 0.3 | lively |
| H | 6.5 | 0.7 | lively |
| C | 5.0 | 0.8 | calm |

The nearest is song F, 0.2 away, so the new song is labelled **calm**. But it was a close call — song J, which is lively, is only 0.3 away. With only one feature, songs that sound very different can have the same speed. A second feature can separate them.
:::
:::

With two features, the distance between two points is the straight-line distance across the grid. You can work it out with Pythagoras' theorem ([School Maths Atlas: Pythagoras' theorem](/a/school/lesson.php?c=geometric-reasoning&l=pythagoras)): if two songs differ by $a$ in speed and $b$ in loudness, the distance between them is $\sqrt{a^2 + b^2}$. To find the *nearest* song we do not even need the square root, because whichever song has the smallest $a^2 + b^2$ also has the smallest distance. We will call $a^2 + b^2$ the **distance score**.

::: example Two features: the new song {#ex-two-features}
Find the nearest neighbour of the new song (speed 6.5, loudness 3.5) among songs F, H and J, using the distance score.

::: solution
| song | speed difference $a$ | loudness difference $b$ | score $a^2 + b^2$ | label |
|---|---|---|---|---|
| F (6.0, 3.5) | 0.5 | 0 | 0.25 | calm |
| H (6.5, 4.5) | 0 | 1.0 | 1.0 | lively |
| J (5.5, 3.0) | 1.0 | 0.5 | 1.25 | lively |

Song F has the smallest score, 0.25 (a real distance of $\sqrt{0.25} = 0.5$), so the nearest-neighbour classifier labels the new song **calm**. The other nine songs are all further away; you can check one or two.
:::
:::

The same calculation in Python repeats the distance score for every training song and remembers the smallest. You do not need to know Python already: the explanation after the program describes each line.

::: example The classifier in Python {#ex-nn-python}
What does this program print?

```python
songs = [(4.0, 1.5, "calm"), (3.5, 2.0, "calm"), (5.0, 1.0, "calm"),
         (4.5, 2.5, "calm"), (3.0, 1.5, "calm"), (6.0, 3.5, "calm"),
         (8.0, 6.0, "lively"), (6.5, 4.5, "lively"), (9.0, 7.5, "lively"),
         (5.5, 3.0, "lively"), (7.0, 5.5, "lively"), (3.5, 4.0, "lively")]
new_speed = 6.5
new_loud = 3.5
best_dist = 1000
best_label = ""
for speed, loud, label in songs:
    dist = (speed - new_speed) ** 2 + (loud - new_loud) ** 2
    if dist < best_dist:
        best_dist = dist
        best_label = label
print("Nearest song is", best_label, "with distance score", best_dist)
```

::: solution
Output:

```text
Nearest song is calm with distance score 0.25
```

How to read it:

- `songs` is a **list** of the twelve training songs. Each song is a group of three values in round brackets: speed, loudness, label.
- `best_dist = 1000` starts the "smallest so far" at a number bigger than any real score, so the first song is sure to beat it.
- `for speed, loud, label in songs:` takes the songs one at a time and unpacks each into three variables.
- `**` means "to the power of", so `(speed - new_speed) ** 2` is the speed difference squared. The line works out the distance score $a^2 + b^2$.
- `if dist < best_dist:` — when a song is closer than any so far, its score and label are remembered.

This "keep the best so far" pattern is the same one the threshold learner used in [[ai-basics/rules-versus-learning#ex-learner]]. The answer agrees with [[#ex-two-features]].
:::
:::

## Asking more neighbours {#sec-k}

Look again at the new song. Its nearest neighbour, song F, is calm — but F is a slightly unusual calm song, sitting among lively ones. The next two closest songs, H and J, are both lively. Should one unusual neighbour decide?

A common improvement is to ask several neighbours and let them **vote**.

::: definition k-nearest neighbours {#def-knn}
The **k-nearest-neighbours classifier** (k-NN for short) finds the $k$ training examples closest to the new example and gives it the label that most of them have. With $k = 1$ it is the plain nearest-neighbour classifier. An odd $k$ (3, 5, 7 …) avoids ties when there are two classes.
:::

::: example Three neighbours vote {#ex-k3}
Classify the new song (6.5, 3.5) with $k = 3$.

::: solution
From [[#ex-two-features]], the three nearest songs are F (score 0.25, calm), H (1.0, lively) and J (1.25, lively). The vote is lively 2, calm 1, so with $k = 3$ the new song is labelled **lively**.

The same song gets different labels for $k = 1$ and $k = 3$. Neither is "the" right answer from the classifier's point of view; we can only find out which setting works better by **testing**, which is the next section. (In fact the listeners say this song is lively.)
:::
:::

::: widget knn
points: 4,1.5,calm; 3.5,2,calm; 5,1,calm; 4.5,2.5,calm; 3,1.5,calm; 6,3.5,calm; 8,6,lively; 6.5,4.5,lively; 9,7.5,lively; 5.5,3,lively; 7,5.5,lively; 3.5,4,lively
k: 1
query: 6.5, 3.5
xlabel: speed
ylabel: loudness
caption: The twelve training songs; the large point is the new song at (6.5, 3.5). With $k = 1$ it joins its single nearest neighbour, song F, and is labelled calm. Change $k$ to 3: H and J outvote F. Now drag the new song around and turn on the regions to see the label every position would get. With $k = 1$ there is a little calm island around F and a lively island around L; what happens to them as $k$ grows?
:::

::: quiz
With $k = 5$, how would the new song (6.5, 3.5) be labelled? Its five nearest training songs are F (calm), H (lively), J (lively), K (lively) and D (calm).
- [ ] calm, because the nearest one is calm
- [x] lively, by 3 votes to 2
- [ ] it is a tie
- [ ] it cannot be classified
::: solution
Count the votes: lively 3 (H, J, K) against calm 2 (F, D), so **lively**. With five neighbours, no single unusual song can decide the answer. (The five nearest really are these: their scores are 0.25, 1.0, 1.25, 4.25 and 5.0.)
:::
:::

Larger $k$ smooths out the effect of unusual examples, but it can go too far: with $k = 12$ every song would be labelled by a vote of the whole training set, and since there are six of each, the classifier would be useless. Choosing $k$ is a trade-off, and — like everything else about a classifier — it is settled by testing.

## Testing: how good is the classifier? {#sec-testing}

A classifier is only useful if it labels **new** songs correctly — songs it has never seen. To find out whether it does, we need songs whose right answers we know but that the classifier was not trained on.

::: definition Training set, test set and accuracy {#def-accuracy}
The labelled examples are split into two groups before any learning happens. The **training set** is what the classifier learns from. The **test set** is kept aside and used only at the end, to measure how well the classifier does on examples it has not seen. The **accuracy** of a classifier on a test set is

$$
\text{accuracy} = \frac{\text{number of test examples labelled correctly}}{\text{number of test examples}},
$$ {#eq-accuracy}

usually written as a percentage.
:::

The listeners labelled ten more songs, which we kept aside as a test set:

| test song | speed | loudness | listeners' label |
|---|---|---|---|
| 1 | 4.0 | 2.0 | calm |
| 2 | 6.5 | 3.5 | lively |
| 3 | 5.0 | 2.5 | calm |
| 4 | 8.5 | 6.5 | lively |
| 5 | 3.5 | 1.0 | calm |
| 6 | 5.5 | 2.0 | calm |
| 7 | 4.0 | 4.5 | lively |
| 8 | 6.0 | 5.0 | lively |
| 9 | 6.5 | 5.0 | calm |
| 10 | 2.5 | 2.5 | calm |

::: example Measuring accuracy {#ex-accuracy}
This program runs the nearest-neighbour classifier ($k = 1$) on every test song and counts how many it gets right. What does it print?

```python
songs = [(4.0, 1.5, "calm"), (3.5, 2.0, "calm"), (5.0, 1.0, "calm"),
         (4.5, 2.5, "calm"), (3.0, 1.5, "calm"), (6.0, 3.5, "calm"),
         (8.0, 6.0, "lively"), (6.5, 4.5, "lively"), (9.0, 7.5, "lively"),
         (5.5, 3.0, "lively"), (7.0, 5.5, "lively"), (3.5, 4.0, "lively")]
tests = [(4.0, 2.0, "calm"), (6.5, 3.5, "lively"), (5.0, 2.5, "calm"),
         (8.5, 6.5, "lively"), (3.5, 1.0, "calm"), (5.5, 2.0, "calm"),
         (4.0, 4.5, "lively"), (6.0, 5.0, "lively"), (6.5, 5.0, "calm"),
         (2.5, 2.5, "calm")]
correct = 0
for t_speed, t_loud, t_label in tests:
    best_dist = 1000
    for speed, loud, label in songs:
        dist = (speed - t_speed) ** 2 + (loud - t_loud) ** 2
        if dist < best_dist:
            best_dist = dist
            guess = label
    if guess == t_label:
        correct = correct + 1
    else:
        print("Wrong:", t_speed, t_loud, "is", t_label, "but guessed", guess)
print("Correct:", correct, "of", len(tests))
print("Accuracy:", correct / len(tests) * 100, "%")
```

::: solution
Output:

```text
Wrong: 6.5 3.5 is lively but guessed calm
Wrong: 5.5 2.0 is calm but guessed lively
Wrong: 6.5 5.0 is calm but guessed lively
Correct: 7 of 10
Accuracy: 70.0 %
```

The outer loop takes each test song; the inner loop is the classifier of [[#ex-nn-python]], finding the nearest training song. Then `guess == t_label` compares the classifier's answer with the listeners' answer. `else:` runs when they differ, printing the mistake. At the end, `/` divides, so the accuracy is $7 \div 10 \times 100 = 70\%$.

Look at the three mistakes. Test song 2 is fooled by the unusual calm song F, as we saw. Test song 6 (5.5, 2.0) is nearest to the lively song J. Test song 9 is a fairly fast, fairly loud song that listeners nevertheless called calm — perhaps something about it that speed and loudness do not capture, such as soft singing. No classifier using only these two features could be sure to get it right.
:::
:::

Running the same test with $k = 3$ (the voting version) gets **9 of the 10** test songs right — 90% — fixing test songs 2 and 6. Only song 9 is still wrong. For these songs, asking three neighbours works better than asking one.

::: theorem Test on examples the classifier has not seen {#thm-unseen}
The accuracy of a classifier must be measured on a **test set** of labelled examples that were **not** used for training. Accuracy measured on the training examples themselves says little about how the classifier will do on new examples, and is usually much too high.
:::

::: proof
Think about the nearest-neighbour classifier with $k = 1$. If you ask it to classify one of its own training songs, the nearest training song is *that song itself*, at distance 0, so it always copies the right label: on the training set its accuracy is 100%. (Try it — changing the program to test on `songs` instead of `tests` prints `Correct: 12 of 12`.) Yet on new songs it scored only 70%. The 100% measured only its ability to *remember* — like a pupil who has memorised the answers to last year's test and scores full marks on it, without having learned the subject. The point of a classifier is to work on new examples, so only new examples can measure it.
:::

::: warning "It got everything right on the training data"
Claims such as "our system is 99% accurate" mean nothing until you know **what it was tested on**. Accuracy on the training data, or on test examples very similar to the training data, can be far higher than on the real world. Fair testing needs a test set that is kept completely separate (no peeking, no adjusting the classifier until the test score looks good) and that looks like the examples the classifier will really meet. A face classifier tested only on well-lit passport photos may do much worse on a dark, blurry phone photo.
:::

::: example Choosing k by testing {#ex-choose-k}
On the test set, $k = 1$ scores 70% and $k = 3$ scores 90%. On the training set, $k = 1$ scores 100% and $k = 3$ scores 75% (9 of 12). Which should the app use, and why?

::: solution
**$k = 3$**, because it does better on the songs it has not seen, which is what matters. Its lower training score is not a problem: with three voters, an unusual training song such as F is outvoted even when it is asked about itself, so F, J and L are "wrong" on the training set. That is exactly the behaviour that helps on new songs — the classifier is not just memorising.

One caution: we used the test set to *choose* $k$, so 90% is now a slightly hopeful estimate. Careful machine-learning projects keep a third set aside for choosing settings like $k$, and touch the test set only once at the very end ([[ai-and-machine-learning/training-and-testing]]).
:::
:::

## Accuracy is not everything {#sec-mistakes}

A single accuracy number hides *which* mistakes the classifier makes, and some mistakes matter more than others. If a calm song lands in the lively playlist, a listener presses "skip". But imagine a classifier that looks at photos of moles on the skin and labels them "see a doctor" or "probably fine". Labelling a harmless mole "see a doctor" causes a worried afternoon; labelling a dangerous one "probably fine" could cost a life. Two classifiers with the same accuracy could make very different numbers of each kind of mistake.

Accuracy can also look good when it is not. Suppose only 2 emails in 100 are spam. A "classifier" that labels *every* email "not spam" is right 98 times out of 100 — 98% accuracy — while being completely useless. So when you meet an accuracy figure, ask: accurate *at what*, compared with *what*, and which mistakes does it make?

::: quiz
A classifier that spots litter in photos of a park scores 96% accuracy on a test set of 200 photos. 190 of the test photos show no litter. What else would you want to know before trusting it?
- [ ] Nothing: 96% is very high.
- [x] How many of the 10 photos *with* litter it found — a classifier that always says "no litter" would score 95%.
- [ ] Whether the photos were in colour.
- [ ] How long it took to train.
::: solution
Always saying "no litter" gets the 190 clean photos right: $190 \div 200 = 95\%$. So 96% might mean it found only 2 of the 10 littered photos. The number that matters most here is how many of the littered photos it caught. Accuracy alone can hide that.
:::
:::

::: history
The nearest-neighbour idea was first written down by two statisticians, **Evelyn Fix** and **Joseph Hodges**, in a 1951 report for the US Air Force about telling categories apart without assuming anything about the shape of the data. In 1967 **Thomas Cover** and **Peter Hart** proved a famous result about it: with enough training examples, the simple nearest-neighbour rule makes at most about twice as many mistakes as the best possible classifier could. For a method with no training at all, that is remarkably good, and nearest neighbours is still used, for example to recommend items "similar" to ones you liked. Its weakness is speed: to classify one example it must compare it with *every* stored example, which is slow when there are millions.
:::

## Try it yourself

You can train a classifier without any code. Free online tools (as of 2026) let you train an image or sound classifier in a web browser: you record or upload examples for two or three classes — say, holding up a pencil, a rubber and nothing — and the tool trains a classifier you can test straight away with the camera. Check your school's rules first, use objects rather than faces, and do not upload pictures of other people.

Then test it honestly. Train with examples taken in one place, and test with *new* examples: in a different room, in different light, with a different pencil. Keep a tally of how many test examples it gets right, and work out its accuracy. Which changes make it fail? What happens if you give it 30 examples of one class and only 3 of the other?

A paper version works too: write the twelve songs' scores on squared paper as crosses and circles, place new songs, and classify them with a ruler for $k = 1$ and $k = 3$.

## Where this leads

Next, [[ai-basics/how-computers-see]] applies the same ideas to pictures, where every example has thousands of features — one for every pixel — and [[ai-basics/chatbots-and-language]] to text. What happens when the training data are unrepresentative is the subject of [[ai-basics/ai-mistakes-and-bias]]. In the stage 4 course, [[ai-and-machine-learning/nearest-neighbours]] programs k-NN in full and deals with features measured in different units, and [[ai-and-machine-learning/training-and-testing]] covers overfitting, confusion matrices and more careful ways of measuring classifiers.

::: summary
- A **classifier** puts examples into classes. A trained classifier learns from **labelled examples**, described by **features**; choose features with a real connection to the label.
- The **nearest-neighbour** classifier copies the label of the closest training example. **k-NN** lets the $k$ nearest examples vote, which stops one unusual example from deciding.
- Closeness is measured by distance; with two features, the straight-line distance by Pythagoras ($a^2 + b^2$ is enough for comparing).
- Split labelled data into a **training set** and a **test set**. **Accuracy** = correct ÷ total on the test set.
- Never judge a classifier on its training data: 1-NN always scores 100% there. Only unseen examples show how it will do on new ones.
- Accuracy hides *which* mistakes are made, and can look high when one class is rare. Ask: accurate at what, tested on what?
:::

## Exercises

::: exercise Features and labels {level=1}
A plant-identification app is trained on photos of leaves, each with its leaf length, leaf width, number of points on its edge and the name of the tree. Which are the features, which is the label, and what are the classes?

::: solution
**Features:** leaf length, leaf width and the number of points. **Label:** the name of the tree. The **classes** are the different tree names the app knows, for example oak, maple, holly. (A real app would use the pixels of the photo as features, as the next chapter explains.)
:::
:::

::: exercise Nearest by speed {level=1}
Using speed only (as in [[#ex-one-feature]]), which training song is the nearest neighbour of a new song with speed 8.4, and what label does it get?

::: solution
The closest speeds are 8.0 (song G, lively, 0.4 away) and 9.0 (song I, lively, 0.6 away). The nearest is **G**, so the song is labelled **lively**.
:::
:::

::: exercise Accuracy {level=1 check="85"}
A classifier is tested on 40 examples it has not seen and labels 34 of them correctly. What is its accuracy, as a percentage? (Enter the number.)

::: solution
$34 \div 40 = 0.85$, so the accuracy is **85%**.
:::
:::

::: exercise A distance score {level=2 check="3.25"}
Work out the distance score $a^2 + b^2$ between test song 10 (2.5, 2.5) and training song L (3.5, 4.0). (Enter the number.)

::: solution
The speed difference is $a = 3.5 - 2.5 = 1.0$ and the loudness difference is $b = 4.0 - 2.5 = 1.5$. The score is $1.0^2 + 1.5^2 = 1 + 2.25 = $ **3.25**, so the real distance is $\sqrt{3.25} \approx 1.80$. Songs B (3.5, 2.0) and E (3.0, 1.5) both have score 1.25, so they are nearer than L, and test song 10 is labelled calm.
:::
:::

::: exercise Three neighbours for test song 6 {level=2}
Test song 6 is (5.5, 2.0), and the listeners called it calm. The nearest-neighbour classifier with $k = 1$ got it wrong. Its three nearest training songs are J (5.5, 3.0), D (4.5, 2.5) and C (5.0, 1.0). Work out their distance scores and the label given with $k = 3$.

::: solution
| song | $a$ | $b$ | score | label |
|---|---|---|---|---|
| J | 0 | 1.0 | 1.0 | lively |
| D | 1.0 | 0.5 | 1.25 | calm |
| C | 0.5 | 1.0 | 1.25 | calm |

With $k = 1$ only J counts, so the song is wrongly called lively. With $k = 3$ the vote is calm 2, lively 1: **calm**, which is right. This is one of the two test songs that $k = 3$ fixes.
:::
:::

::: exercise Find the bug {level=2}
In the program of [[#ex-nn-python]], someone changes `best_dist = 1000` to `best_dist = 0`. The program now prints `Nearest song is  with distance score 0`. Explain why, and fix it.

::: solution
Every distance score is 0 or more, so `dist < best_dist` — "is the score less than 0?" — is never true. The `if` block never runs, `best_label` keeps its starting value, the empty string `""`, and `best_dist` stays 0. That is why there is nothing between "is" and "with".

The fix is to start `best_dist` at a value larger than any real score, as the original did with 1000. (Python also has a value for "infinity", `float("inf")`, which is even safer.) The general lesson: when you look for the smallest value, start from something bigger than anything you could meet.
:::
:::

::: exercise A lazy classifier {level=3}
A "classifier" that ignores the features and always says `calm` is a useful comparison: any real classifier should beat it. Write a program that works out its accuracy on the ten test songs, and say what it prints. How do the nearest-neighbour classifiers compare?

::: solution
```python
tests = [(4.0, 2.0, "calm"), (6.5, 3.5, "lively"), (5.0, 2.5, "calm"),
         (8.5, 6.5, "lively"), (3.5, 1.0, "calm"), (5.5, 2.0, "calm"),
         (4.0, 4.5, "lively"), (6.0, 5.0, "lively"), (6.5, 5.0, "calm"),
         (2.5, 2.5, "calm")]
correct = 0
for speed, loud, label in tests:
    guess = "calm"
    if guess == label:
        correct = correct + 1
print("Accuracy:", correct / len(tests) * 100, "%")
```

Output:

```text
Accuracy: 60.0 %
```

Six of the ten test songs are calm, so always guessing calm scores 60% without looking at a single song. The nearest-neighbour classifier with $k = 1$ (70%) is only a little better than this; with $k = 3$ (90%) it is clearly better. A comparison like this is called a **baseline**: a claim that a classifier is "70% accurate" means much less once you know that doing nothing scores 60%.
:::
:::

::: exercise The song no k can fix {level=3}
Test song 9, (6.5, 5.0), is labelled calm by the listeners, but every classifier in this chapter calls it lively. In order of distance, its training neighbours are H lively, K lively, F calm, G lively, J lively, L lively, D calm, I lively, B calm, C calm, A calm, E calm. Is there any $k$ from 1 to 11 for which the vote is calm? What would it take to classify this song correctly?

::: solution
Count the calm votes as $k$ grows. Among the first 3 neighbours, 1 is calm; first 5, 1; first 7, 2; first 9, 3; first 11, 5. Lively always has more votes (2, 4, 5, 6, 6 respectively), so **no** value of $k$ up to 11 gives calm. (With $k = 12$ it is a 6–6 tie, which is no better.)

No choice of $k$ can help, because in terms of speed and loudness this song really does sit among the lively songs. The listeners must be hearing something that these two features do not measure — perhaps gentle singing, soft instruments or a slow melody over a fast beat. To get it right, the classifier would need **better features** (for example, a measure of how smooth or harsh the sound is) and more training songs like it. More cleverness in the classifier cannot make up for information that is not in the features.
:::
:::
