Type "see you" on a phone and the keyboard offers "tomorrow", "soon" and "later". It has not understood your plans. It has counted: in the text it learned from, those are the words that most often come next. Now scale the same idea up by a factor of billions — a model that has read a large fraction of all the text ever put online, with a neural network instead of a table of counts — and you have the **large language models** (LLMs) behind today's chatbots, which can write essays, explain code and answer questions in fluent paragraphs.

This chapter explains how such a model works, in enough detail to program the small versions yourself. We start with a model you can build in twenty lines, which predicts the next word by counting pairs of words. We then meet the three ideas that turn that toy into a modern system: **tokens**, which break text into reusable pieces; **embeddings**, which turn each piece into a list of numbers whose geometry reflects meaning; and a **neural network** trained by gradient descent to turn the text so far into probabilities for the next token. Finally we look at how a chatbot is made from a language model, and why it can sound completely confident and still be wrong. [[ai-basics/chatbots-and-language]] described all of this in outline; here we look inside.

## Predicting the next word

::: definition Language model {#def-lm}
A **language model** is a model that, given a sequence of words or word pieces (the **context**), assigns a probability to every possible next piece. Generating text means repeatedly choosing a next piece according to these probabilities, adding it to the context, and predicting again.
:::

The simplest language model looks at only the last word of the context.

::: definition Bigram and $n$-gram models {#def-ngram}
A **bigram model** estimates the probability that word $b$ follows word $a$ by counting, in a training text,

$$
P(b \mid a) = \frac{\text{number of times } a \text{ is followed by } b}{\text{number of times } a \text{ is followed by any word}} .
$$

An **$n$-gram model** does the same with the last $n - 1$ words as the context: a trigram model ($n = 3$) estimates $P(c \mid a\,b)$ from counts of the three-word sequence $a\,b\,c$.
:::

The notation $P(b \mid a)$ is read "the probability of $b$ given $a$". For each word $a$, the probabilities $P(b \mid a)$ over all next words $b$ add up to $1$.

::: example A bigram model in Python {#ex-bigram}
Build a bigram model from the training text "the cat sat on the mat . the dog sat on the rug . the cat saw the dog . the dog saw a bird ." (the full stops are treated as words), print the next-word probabilities after "the" and after "saw", and generate four sentences that start with "the".
::: solution
```python
import random
from collections import Counter, defaultdict

text = ("the cat sat on the mat . the dog sat on the rug . "
        "the cat saw the dog . the dog saw a bird .")
words = text.split()

# count which word follows which
follows = defaultdict(Counter)
for current, nxt in zip(words, words[1:]):
    follows[current][nxt] += 1

def next_word_probabilities(word):
    counts = follows[word]
    total = sum(counts.values())
    return {w: round(c / total, 3) for w, c in counts.items()}

print("after 'the':", next_word_probabilities("the"))
print("after 'saw':", next_word_probabilities("saw"))

random.seed(2)
for _ in range(4):
    word, sentence = "the", ["the"]
    while word != "." and len(sentence) < 12:
        options = follows[word]
        word = random.choices(list(options), weights=list(options.values()))[0]
        sentence.append(word)
    print(" ".join(sentence))
```

Output:

```text
after 'the': {'cat': 0.286, 'mat': 0.143, 'dog': 0.429, 'rug': 0.143}
after 'saw': {'the': 0.5, 'a': 0.5}
the rug .
the cat sat on the dog sat on the dog sat on
the mat .
the rug .
```

"the" occurs seven times followed by another word: "cat" twice, "dog" three times, "mat" and "rug" once each, so $P(\text{dog} \mid \text{the}) = \tfrac37 \approx 0.429$. `defaultdict(Counter)` creates an empty counter the first time a word is seen, and `random.choices` picks one option with probability proportional to its weight.

The generated sentences are grammatical *two words at a time*, because every pair of neighbouring words appeared in the training text. But "the cat sat on the dog sat on the dog sat on" never appeared anywhere: the model has no memory beyond one word, so after "on the" it has forgotten what sat, and it goes round in a loop until the program's limit of twelve words stops it. That is the basic weakness of short contexts.
:::
:::

A bigram model is a **Markov chain** whose states are words: the next state depends only on the current one. The figure shows our model as a chain.

::: widget markov
matrix: 0,2/7,3/7,2/7,0,0,0,0,0,0; 0,0,0,0,0,1/2,1/2,0,0,0; 0,0,0,0,0,1/3,1/3,0,0,1/3; 0,0,0,0,0,0,0,0,0,1; 0,0,0,0,0,0,0,0,0,1; 0,0,0,0,0,0,0,1,0,0; 1/2,0,0,0,0,0,0,0,1/2,0; 1,0,0,0,0,0,0,0,0,0; 0,0,0,0,1,0,0,0,0,0; 1,0,0,0,0,0,0,0,0,0
states: the; cat; dog; mat/rug; bird; sat; saw; on; a; .
start: 0
steps: 30
caption: The bigram model of [[#ex-bigram]] as a Markov chain: each arrow is a possible next word, labelled with its probability, and each row of the matrix lists the probabilities after one word. (To fit the figure, "mat" and "rug", which behave identically — each follows "the" once and is followed by "." — share one state.) The simulated walk generates text: read the states in order and you get sentences such as "the cat saw a bird . the mat ." The bars show how often each word appears in the long run — "the" most often, since every sentence passes through it. Notice that the walk can never produce a word pair that was not in the training text.
:::

Why not use longer contexts? A trigram or $5$-gram model writes far better text, but runs into the problem of **sparsity**. English has tens of thousands of common words. With a vocabulary of $50\,000$ there are $50\,000^2 = 2.5 \times 10^9$ possible two-word contexts and $1.25 \times 10^{14}$ three-word ones, and almost all of them never occur even in a huge training text. A count-based model assigns probability $0$ to anything it has not seen, which is hopeless: most sentences you write today have never been written before. Something must let the model **generalise** from contexts it has seen to similar contexts it has not — from "the cat sat on the" to "the kitten sat on the". That something is the combination of embeddings and neural networks.

## Tokens

Before any of that, text must be cut into pieces. Whole words are awkward: there are too many, new ones appear all the time ("unfollow", "rizz"), and a model that has learned "play" and "player" should recognise "playing" as related. Single characters are too small: the model would need very long contexts to see whole words. Modern systems use pieces in between.

::: definition Token and tokeniser {#def-token}
A **token** is a piece of text — a whole word, part of a word, a single character or a punctuation mark — from a fixed list called the **vocabulary**. A **tokeniser** splits text into tokens and replaces each by its number in the vocabulary, so that the model sees a list of integers. Common words are usually single tokens; rare words are split into several.
:::

The most widely used way to build the vocabulary is **byte-pair encoding** (BPE). It starts with single characters and repeatedly glues together the pair of neighbouring tokens that occurs most often in the training text.

::: algorithm Byte-pair encoding (training) {#alg-bpe}
```text
INPUT  a training text split into words, the number of merges M
write every word as a sequence of single characters
REPEAT M times
    count every pair of neighbouring tokens, over all words (weighted by word frequency)
    (a, b) <- the most frequent pair
    add the token ab to the vocabulary
    in every word, replace each neighbouring a, b by the single token ab
ENDREPEAT
OUTPUT the vocabulary and the list of merges, in order
```
To tokenise new text, apply the same merges in the same order.
:::

::: example Learning tokens by BPE {#ex-bpe}
A training text contains the words "play" $4$ times, "player" $3$, "playing" $3$, "played" $2$, "sing" $3$, "singer" $2$ and "singing" $2$. Run six merges and show how each word is then split.
::: solution
```python
from collections import Counter

# word frequencies in a tiny "training text"; each word starts as single letters
vocab = {("p", "l", "a", "y"): 4, ("p", "l", "a", "y", "e", "r"): 3,
         ("p", "l", "a", "y", "i", "n", "g"): 3, ("p", "l", "a", "y", "e", "d"): 2,
         ("s", "i", "n", "g"): 3, ("s", "i", "n", "g", "e", "r"): 2,
         ("s", "i", "n", "g", "i", "n", "g"): 2}

def most_common_pair(vocab):
    pairs = Counter()
    for word, freq in vocab.items():
        for a, b in zip(word, word[1:]):
            pairs[(a, b)] += freq
    return pairs.most_common(1)[0]

def merge(word, pair):
    out, i = [], 0
    while i < len(word):
        if i + 1 < len(word) and (word[i], word[i + 1]) == pair:
            out.append(word[i] + word[i + 1])
            i += 2
        else:
            out.append(word[i])
            i += 1
    return tuple(out)

for step in range(1, 7):
    pair, count = most_common_pair(vocab)
    vocab = {merge(w, pair): f for w, f in vocab.items()}
    print(step, pair, count)
for w in vocab:
    print(" ".join(w))
```

Output:

```text
1 ('p', 'l') 12
2 ('pl', 'a') 12
3 ('pla', 'y') 12
4 ('i', 'n') 12
5 ('in', 'g') 12
6 ('s', 'ing') 7
play
play e r
play ing
play e d
sing
sing e r
sing ing
```

The pair "p l" occurs in all $4 + 3 + 3 + 2 = 12$ "play" words. Several pairs tie at $12$ ("p l", "l a", "a y", "i n", "n g"); `most_common` returns the one counted first, so ties are broken by the order of the data. After three merges "play" is a single token, and after five so is "ing", which occurs in "playing" (once per word), "sing", "singer" and twice in "singing": $3 + 3 + 2 + 2 \times 2 = 12$. Then "s" + "ing" makes "sing".

Now "playing" is two tokens, `play` and `ing`, and so is "singing" (`sing ing`). A model that learns what `ing` does after `play` can apply it after `sing`. A word never seen in training, such as "replaying", can still be tokenised from smaller pieces (`r e play ing`). Real tokenisers learn tens of thousands to a few hundred thousand merges from enormous texts, and start from bytes rather than letters so that every language, emoji and symbol can be represented. As a rough guide, an English word is on average a little more than one token.
:::
:::

## Embeddings: words as points in space

A token number such as $4021$ says nothing about meaning; token $4022$ need not be related. The first layer of a neural language model replaces each token number by a list of numbers — a vector — that the model learns during training.

::: definition Embedding and cosine similarity {#def-embedding}
An **embedding** assigns to each token a vector of $d$ numbers (in large models $d$ is in the thousands). The vectors are parameters, learned by gradient descent along with the rest of the model. The similarity of two embeddings $\mathbf{u}$ and $\mathbf{v}$ is usually measured by the **cosine similarity**

$$
\cos(\mathbf{u}, \mathbf{v}) = \frac{u_1 v_1 + u_2 v_2 + \dots + u_d v_d}{\lVert \mathbf{u}\rVert \, \lVert \mathbf{v}\rVert}, \qquad \lVert \mathbf{u}\rVert = \sqrt{u_1^2 + \dots + u_d^2} ,
$$

the cosine of the angle between the two vectors: $1$ when they point the same way, $0$ when they are at right angles.
:::

Nobody tells the model which words are similar. But words used in similar contexts — "cat" and "kitten" both appear before "purred" and after "fed the" — help predict the same next words, so gradient descent pushes their vectors to similar positions. Similarity of meaning becomes nearness in space, and the nearest-neighbour ideas of [[ai-and-machine-learning/nearest-neighbours]] apply to words.

::: example Comparing embeddings {#ex-cosine}
Using the made-up three-number embeddings below, find the cosine similarity of "cat" with "kitten", "dog" and "car".
::: solution
```python
from math import sqrt

vectors = {"cat":    (0.9, 0.8, 0.1),
           "kitten": (0.8, 0.6, 0.2),
           "dog":    (0.7, 0.9, 0.2),
           "car":    (0.1, 0.2, 0.95)}

def cosine(u, v):
    dot = sum(a * b for a, b in zip(u, v))
    return dot / (sqrt(sum(a * a for a in u)) * sqrt(sum(b * b for b in v)))

for w in ("kitten", "dog", "car"):
    print("cat ~", w, round(cosine(vectors["cat"], vectors[w]), 3))
```

Output:

```text
cat ~ kitten 0.99
cat ~ dog 0.979
cat ~ car 0.293
```

For "cat" and "car": the dot product is $0.09 + 0.16 + 0.095 = 0.345$; the lengths are $\sqrt{0.81 + 0.64 + 0.01} \approx 1.208$ and $\sqrt{0.01 + 0.04 + 0.9025} \approx 0.976$; so the cosine is $0.345 / 1.179 \approx 0.293$. "Kitten" and "dog" point almost the same way as "cat"; "car" points somewhere quite different. Real embeddings have hundreds or thousands of dimensions, and different directions turn out to capture features such as "animal", "plural" or "formal", although no single number has a fixed meaning.
:::
:::

::: warning Embeddings learn the patterns of their text — including bad ones
Embeddings record how words are *used* in the training text, not what is true or fair. In 2016 researchers showed that embeddings trained on a large collection of news articles placed some job titles much nearer to "he" than to "she", reflecting stereotypes in the text. A model built on such embeddings can repeat and amplify those patterns — for example, ranking CVs differently depending on words linked to gender. This is one of the routes by which bias enters AI systems; [[ai-and-machine-learning/ai-ethics-and-safety]] discusses how it is detected and reduced.
:::

## From scores to probabilities

A neural language model reads the embeddings of the context, passes them through many layers, and finally outputs one **score** (also called a *logit*) for every token in the vocabulary: a large score means "likely next". To turn scores into probabilities that are positive and add up to $1$, it uses a function called softmax.

::: definition Softmax and temperature {#def-softmax}
For scores $s_1, \dots, s_V$, the **softmax** with **temperature** $T > 0$ gives the probabilities

$$
p_i = \frac{e^{s_i / T}}{e^{s_1 / T} + e^{s_2 / T} + \dots + e^{s_V / T}} .
$$ {#eq-softmax}

With $T = 1$ this is the ordinary softmax. Lower temperatures make the largest score dominate; higher temperatures make the probabilities more even.
:::

::: example Softmax and temperature {#ex-softmax}
After "The capital of France is", a model gives the scores $5.0$ for "Paris", $2.0$ for "Lyon", $1.5$ for "a" and $1.0$ for "the" (in a real model, every other token in the vocabulary also gets a score; we ignore them here). Compute the probabilities at temperatures $1$, $0.5$ and $2$.
::: solution
```python
from math import exp

def softmax(scores, temperature=1.0):
    exps = [exp(s / temperature) for s in scores]
    total = sum(exps)
    return [e / total for e in exps]

words = ["Paris", "Lyon", "a", "the"]
scores = [5.0, 2.0, 1.5, 1.0]
for t in (1.0, 0.5, 2.0):
    probs = softmax(scores, t)
    print("T =", t, [f"{w} {p:.3f}" for w, p in zip(words, probs)])
```

Output:

```text
T = 1.0 ['Paris 0.910', 'Lyon 0.045', 'a 0.027', 'the 0.017']
T = 0.5 ['Paris 0.996', 'Lyon 0.002', 'a 0.001', 'the 0.000']
T = 2.0 ['Paris 0.653', 'Lyon 0.146', 'a 0.113', 'the 0.088']
```

At $T = 1$, $e^5 \approx 148.4$ dominates the total $148.4 + 7.39 + 4.48 + 2.72 \approx 163.0$, so "Paris" gets $0.910$. Halving the temperature doubles every score, which magnifies the differences: "Paris" gets $0.996$. Doubling the temperature halves the scores, and "Lyon" — a wrong answer here — rises to $0.146$. Chatbots often let you choose the temperature: low for factual answers and code, where the single most likely continuation is wanted; higher for brainstorming or stories, where variety is welcome. ("a" and "the" are not wrong answers: "The capital of France is a city on the Seine" is a fine sentence. The model predicts *text*, not answers.)
:::
:::

::: widget plot
f: exp(5/x)/(exp(5/x) + exp(2/x) + exp(1.5/x) + exp(1/x)); exp(2/x)/(exp(5/x) + exp(2/x) + exp(1.5/x) + exp(1/x)); exp(1.5/x)/(exp(5/x) + exp(2/x) + exp(1.5/x) + exp(1/x)); exp(1/x)/(exp(5/x) + exp(2/x) + exp(1.5/x) + exp(1/x))
x: 0.2, 6
y: 0, 1
labels: \text{Paris}; \text{Lyon}; \text{a}; \text{the}
caption: The four probabilities of [[#ex-softmax]] as the temperature $T$ (across) changes. Near $T = 0$ the model almost always picks the top-scoring token, "Paris"; as $T$ grows the curves move together towards $\tfrac14$ each, and the choice becomes nearly random. Read off the curves at $T = 1$, $0.5$ and $2$ to check the program's output. Temperature changes how the model *chooses*, not what it knows.
:::

## How large language models are trained

The loss used to train a language model is called **cross-entropy**: for each position in the training text, take the probability $p$ that the model gave to the token that *actually* came next, and add up $-\ln p$. If the model gave the true next token probability $0.910$, the loss for that position is $-\ln 0.910 \approx 0.094$; if it gave it only $0.045$, the loss is $-\ln 0.045 \approx 3.10$. Being confidently wrong is punished hard. Gradient descent then adjusts every parameter, embeddings included, to raise the probability of what really came next. The training data provide their own labels — every next token is a label — so no one needs to mark anything by hand, which is why language models can learn from such enormous amounts of text.

::: algorithm Building a chatbot from a language model (outline) {#alg-llm}
```text
1. Collect a very large text corpus (web pages, books, code, ...), filter it, and tokenise it.
2. Pretraining: train a large neural network (a transformer) by gradient descent
   to predict the next token at every position, minimising cross-entropy.
3. Supervised fine-tuning: continue training on example conversations written
   by people, so that the model answers instructions helpfully instead of
   merely continuing text.
4. Learning from feedback: people (or other models) compare pairs of answers;
   train the model to prefer the better ones, including refusing harmful requests.
5. Test the model on benchmarks and by trying to make it misbehave; then deploy,
   often with extra tools such as web search, and keep monitoring.
```
:::

The network used in step 2 is a **transformer**. Its key part, **attention**, lets the prediction at each position draw directly on any earlier token, weighting each by learned relevance — so after "The trophy did not fit in the suitcase because it was too big", the model can link "it" to "trophy" many words back. Unlike an $n$-gram model, a transformer has a context of thousands to hundreds of thousands of tokens. As of 2026 the largest models have hundreds of billions of parameters and are pretrained on trillions of tokens, at a cost of many millions of pounds in computing.

Step 2 is by far the most expensive. It produces a model that has absorbed an enormous amount of knowledge about language, facts, reasoning patterns and code, but only as *ways of continuing text*: ask it a question and it may continue with three more questions, because that is how quiz pages look. Steps 3 and 4 shape it into an assistant. The resulting system is far more capable than our bigram model, but it is still, at its core, a next-token predictor.

## Fluent but false

That core explains the most important weakness of language models. Training rewards text that is *likely* given the training data, not text that is *true*. Usually the two coincide, because most text written about a well-known fact states it correctly. But when the model is asked about something rare, recent or specific — an obscure person, a particular legal case, the page number of a quotation — the most likely-sounding continuation may be a fluent invention. This is called a **hallucination** (or *confabulation*).

::: warning A confident tone is not evidence
A language model produces the same smooth, assured prose whether it is right or wrong; its tone carries no information about its accuracy. Models have invented book titles, scientific references, quotations and court cases that look entirely real. They can also make arithmetic slips, apply out-of-date information from before their training data were collected, and agree with false claims in the question. When an answer matters, check it against a reliable source; ask the model for its sources and then check that they exist and say what it claims. And follow your school's rules on using AI tools: many schools allow them for explanation and practice but not for writing work that is submitted as your own. Never paste personal information — yours or anyone else's — into a chatbot.
:::

Developers reduce hallucination in several ways: training the model to say "I don't know"; giving it a **search tool** or a document collection, retrieving relevant passages by embedding similarity, and asking it to answer from those passages (*retrieval*); and testing it carefully on questions with known answers. These help a great deal, but as of 2026 no method eliminates the problem.

::: quiz
Why can a large language model write a convincing but false biography of a little-known person?
- [ ] Because it deliberately tries to deceive its users.
- [x] Because it is trained to produce likely-sounding text, and for a rare topic likely-sounding details need not be true.
- [ ] Because it copies the biography from a single web page that happens to be wrong.
- [ ] Because its temperature is set to zero.
::: solution
The model has no intention to deceive; it continues text in the way that its training made likely. For a famous person, the likely details are the true ones, because they appear consistently in many texts. For an obscure person there is little or no consistent information, so the model fills the gaps with plausible inventions. A wrong source can also be repeated, but invention does not need one. Temperature affects variety, not truthfulness: at temperature zero the model still produces its single most likely continuation, which may be false.
:::
:::

::: quiz
A model gives probability $0.25$ to the token that actually comes next. What is its cross-entropy loss for that position (using the natural logarithm)?
- [ ] $0.25$
- [ ] $0.75$
- [x] $\ln 4 \approx 1.386$
- [ ] $-1.386$
::: solution
The loss is $-\ln 0.25 = \ln 4 \approx 1.386$. It is always zero or positive, since probabilities are at most $1$; it would be $0$ only if the model were certain of the right token, and it grows without limit as the probability of the right token approaches $0$.
:::
:::

::: history
In 1913 Andrey Markov counted pairs of vowels and consonants in Pushkin's *Eugene Onegin*, the first statistical study of sequences of this kind and the origin of Markov chains. Claude Shannon's 1948 paper "A Mathematical Theory of Communication" generated text from letter and word $n$-gram statistics of English to show how more context gives more English-like output. $N$-gram models powered speech recognition and machine translation for decades. In 2013 Tomas Mikolov and colleagues at Google released word2vec, which learned word embeddings from billions of words quickly enough for everyday use. Byte-pair encoding, invented by Philip Gage in 1994 as a data-compression method, was adapted for splitting words in neural translation by Rico Sennrich and colleagues in 2016. The transformer was introduced in 2017 in "Attention Is All You Need" by Ashish Vaswani and colleagues. OpenAI's GPT-3 of 2020, with $175$ billion parameters, showed how much a scaled-up next-token predictor could do, and ChatGPT, released in November 2022, brought chatbots built by the steps of [[#alg-llm]] to the general public.
:::

## Where this leads

The ethical questions raised by language models — bias absorbed from training text, private information in the training data, misuse for misinformation, effects on education and work, and keeping powerful systems safe — are the subject of [[ai-and-machine-learning/ai-ethics-and-safety]]. For much more on every step of this chapter, from tokenisation and $n$-grams to transformers, pretraining and fine-tuning, see the [Large Language Models Atlas](/a/llm/), starting with [n-gram models](/a/llm/lesson.php?c=text-and-language&l=ngram-models) and [self-attention](/a/llm/lesson.php?c=transformers&l=self-attention).

::: summary
- A **language model** gives probabilities for the next token given the context; text is generated one token at a time.
- **$n$-gram models** estimate these probabilities by counting; short contexts lose track of meaning, and long contexts are too sparse to count.
- **Tokens** are word pieces learned by methods such as **byte-pair encoding** ([[#alg-bpe]]); **embeddings** are learned vectors in which similar usage means nearby vectors (high **cosine similarity**).
- A neural model outputs a score per token; **softmax** turns scores into probabilities, and **temperature** controls how adventurous the choice is ([[#eq-softmax]]).
- LLMs are **pretrained** on huge text to minimise cross-entropy, then **fine-tuned** on conversations and feedback to act as assistants ([[#alg-llm]]).
- They are trained to be *likely*, not *true*: fluent text can be false (**hallucination**), so check important answers, follow school rules, and never share personal information with them.
:::

## Exercises

::: exercise {level=1 check="1/3"}
Using the training text of [[#ex-bigram]], find $P(\text{sat} \mid \text{dog})$ by counting. (Enter the probability as a fraction.)
::: solution
"dog" is followed by another word three times: "dog sat", "dog ." and "dog saw". So $P(\text{sat} \mid \text{dog}) = \tfrac13$. Every "dog" in the text has a following word, since the text ends with "bird .".
:::
:::

::: exercise {level=1 check="0.665"}
A model gives the scores $2$, $1$ and $0$ to three tokens. Compute the softmax probabilities at temperature $1$, to three decimal places. (Enter the probability of the first token.)
::: solution
$e^2 \approx 7.389$, $e^1 \approx 2.718$, $e^0 = 1$, total $\approx 11.107$. The probabilities are $7.389/11.107 \approx 0.665$, $2.718/11.107 \approx 0.245$ and $1/11.107 \approx 0.090$. They add up to $1$, as probabilities must.
:::
:::

::: exercise {level=1}
Say whether each statement about large language models is true or false, with a reason: (a) the model looks up answers in a database of facts; (b) the model's training data need no human labelling for pretraining; (c) lowering the temperature makes the answers more likely to be true.
::: solution
(a) False: the model stores patterns in its parameters, not a list of facts; it generates text one token at a time. (Some systems add a search tool, but the language model itself does not look things up.) (b) True: in pretraining, every next token in the text is its own label. (Fine-tuning and feedback do use human-written examples and judgements.) (c) False: lower temperature makes the model choose its most likely continuation more consistently; if that continuation is false, the model will now be consistently false.
:::
:::

::: exercise {level=2 check="2.5*10^9"}
A bigram model uses a vocabulary of $50\,000$ words. How many different two-word sequences $a\,b$ could it need probabilities for? How many three-word sequences would a trigram model need? Explain why this makes $n$-gram models with large $n$ impractical. (Enter the number of two-word sequences.)
::: solution
$50\,000^2 = 2.5 \times 10^9$ two-word sequences and $50\,000^3 = 1.25 \times 10^{14}$ three-word sequences. Even a training text of a trillion words contains only a tiny fraction of the possible three-word sequences, most of them once or never, so most probabilities would be estimated as $0$ or from a single example. The table would also be enormous. Neural models avoid this by computing probabilities from embeddings, so that similar contexts share what they have learned.
:::
:::

::: exercise {level=2}
Continue the BPE run of [[#ex-bpe]] for two more merges, by hand or by changing the program. Which pairs are merged, and how is "player" then tokenised? Explain why the seventh merge is not ("e", "r").
::: solution
Changing `range(1, 7)` to `range(1, 9)` prints two more lines:

```text
7 ('play', 'e') 5
8 ('playe', 'r') 3
```

and "player" becomes the single token `player`, while "played" is `playe d` and "singer" is still `sing e r`. At step 7 the pairs ("play", "e") — in "player" ($3$) and "played" ($2$) — and ("e", "r") — in "player" ($3$) and "singer" ($2$) — both occur $5$ times. `most_common` breaks the tie in favour of the pair it counted first, and ("play", "e") is met first because, in the word "player", it comes before ("e", "r"). With a different order of the words the merges, and hence the tokens, would differ. Real tokenisers fix a tie-breaking rule so that the same training text always gives the same vocabulary.
:::
:::

::: exercise {level=2}
A student's version of `next_word_probabilities` is meant to return probabilities, but for "the" it returns `{'cat': 2, 'mat': 1, 'dog': 3, 'rug': 1}`, and `random.choices` still seems to work. What is wrong, why does generation still work, and why would it matter elsewhere?
::: solution
The function returns the raw **counts** instead of dividing by the total: it should compute `c / total`. Generation still works because `random.choices` treats its `weights` as relative weights — it only needs them in the right proportions — and counts are proportional to probabilities. But anything that needs real probabilities goes wrong: the values do not add up to $1$, so a cross-entropy loss computed from them would be meaningless (even negative), and comparing two models' probabilities for the same text would be unfair. A test such as `assert abs(sum(p.values()) - 1) < 1e-9` would have caught it.
:::
:::

::: exercise {level=3 check="3.892"}
The **cross-entropy** of a model on a piece of text is the sum of $-\ln p$ over its predictions. Using the bigram model of [[#ex-bigram]], compute the cross-entropy of the text "the dog saw the cat" (five words, so four predictions) — that is, of the predictions $P(\text{dog} \mid \text{the})$, $P(\text{saw} \mid \text{dog})$, $P(\text{the} \mid \text{saw})$ and $P(\text{cat} \mid \text{the})$ — and explain what happens for "the bird saw the cat". (Enter the total to three decimal places.)
::: solution
The probabilities are $\tfrac37$, $\tfrac13$, $\tfrac12$ and $\tfrac27$. The total is

$$
-\ln\tfrac37 - \ln\tfrac13 - \ln\tfrac12 - \ln\tfrac27 \approx 0.847 + 1.099 + 0.693 + 1.253 = 3.892 .
$$

Equivalently, the total is $-\ln\bigl(\tfrac37 \cdot \tfrac13 \cdot \tfrac12 \cdot \tfrac27\bigr) = -\ln\tfrac{1}{49} = \ln 49 \approx 3.892$: the cross-entropy of a text is minus the logarithm of the probability the model gives to the whole text.

For "the bird saw the cat", $P(\text{bird} \mid \text{the}) = 0$, because "the bird" never occurs in the training text ("a bird" does). Then $-\ln 0$ is infinite: the model says the sentence is impossible. Count-based models must be **smoothed** — given a small probability for every unseen pair — before they can be evaluated on new text; neural models avoid the problem because softmax never gives exactly zero.
:::
:::

::: exercise {level=3}
Extend the program of [[#ex-bigram]] into a **trigram** model, in which the next word depends on the previous *two* words. Store counts in `follows[(a, b)]`, train it on the same text, and generate sentences starting from the context `("the", "cat")`. Compare its output with the bigram model and explain the difference.
::: hint
Use `zip(words, words[1:], words[2:])` to get every run of three words. To generate, keep the last two words of the sentence as the context.
:::
::: solution
```python
import random
from collections import Counter, defaultdict

text = ("the cat sat on the mat . the dog sat on the rug . "
        "the cat saw the dog . the dog saw a bird .")
words = text.split()

follows = defaultdict(Counter)
for a, b, c in zip(words, words[1:], words[2:]):
    follows[(a, b)][c] += 1

random.seed(4)
for _ in range(4):
    sentence = ["the", "cat"]
    while sentence[-1] != "." and len(sentence) < 12:
        options = follows[(sentence[-2], sentence[-1])]
        word = random.choices(list(options), weights=list(options.values()))[0]
        sentence.append(word)
    print(" ".join(sentence))
```

Output:

```text
the cat sat on the mat .
the cat sat on the rug .
the cat saw the dog sat on the rug .
the cat saw the dog .
```

With two words of context the model no longer produces "sat on the dog": after "on the" the only continuations seen in training are "mat" and "rug". Every three-word window of every generated sentence occurred in the training text, so the sentences read much better, though "the cat saw the dog sat on the rug" shows that joining two overlapping windows can still go astray. Two of the four sentences are new ("the cat sat on the rug" never appears in the text). The price is sparsity: most two-word contexts occur only once, so the model has a single choice and mostly copies its training text. With a tiny corpus a trigram model is nearly a memory; with a huge corpus it writes better text than a bigram model, but still cannot handle contexts it has never seen.
:::
:::
