Type "Can you explain why the sky is blue?" into a modern chatbot and within a second or two it writes a clear, friendly explanation about sunlight being scattered by the air, perhaps with an analogy and an offer to explain more. Ask it to turn the explanation into a poem, and it does. Ask it which books to read on the subject, and it gives you a list of titles and authors — some of which, it may turn out, do not exist.

How can one program write a poem, explain science, and also invent books with total confidence? The answer lies in what these programs are actually built to do. This chapter traces the story from the first chatbots, which followed rules written by people, to today's **large language models**, which learn from enormous amounts of text to **predict the next word**. We will build a tiny rule-based chatbot and a tiny next-word predictor in Python, see how the giant versions grow from the same idea, and work out what that means for when you can trust what a chatbot says.

## Chatbots that follow rules {#sec-rule-bots}

::: definition Chatbot {#def-chatbot}
A **chatbot** is a program that holds a conversation with a person in ordinary language, usually by text and sometimes by voice. It takes what the person writes as its **input** and produces a **reply** as its output.
:::

The first chatbots were **rule-based**, like the game guard in [[ai-basics/what-is-ai]]. A programmer wrote a list of rules of the form "if the message contains this word, reply with that". Many simple chatbots on websites still work like this: if your message mentions "delivery", they show the delivery page.

::: example A rule-based chatbot {#ex-rule-bot}
What does this chatbot reply to each of the four messages?

```python
messages = ["hello there", "I feel tired today", "my dog is ill", "what is the capital of Peru"]
for message in messages:
    message = message.lower()
    if "hello" in message or "hi " in message:
        reply = "Hello! How are you today?"
    elif "feel" in message:
        reply = "Why do you feel that way?"
    elif "dog" in message or "cat" in message:
        reply = "Tell me more about your pet."
    else:
        reply = "I see. Please go on."
    print(">", message)
    print(reply)
```

::: solution
Output:

```text
> hello there
Hello! How are you today?
> i feel tired today
Why do you feel that way?
> my dog is ill
Tell me more about your pet.
> what is the capital of peru
I see. Please go on.
```

How to read it: `messages` is a list of four strings, and the `for` loop takes them one at a time. `message.lower()` makes a copy in small letters, so that "Hello" and "hello" are treated the same — that is why the messages are printed in lower case. `"feel" in message` is true when the letters `feel` appear anywhere in the message. The `if` / `elif` / `else` chain picks the first rule that matches, exactly like a decision tree.

The chatbot knows nothing. It does not know what "tired" means, does not care that the dog is ill, and has no idea about Peru: for anything without a keyword it says "I see. Please go on." But the replies *sound* like a conversation, which is the trick.
:::
:::

Rule-based chatbots are predictable: their makers know every reply they can give, and they never invent facts. But they are brittle. They fail as soon as someone phrases a question in a way the rules did not expect, and writing enough rules to cover real conversation is impossible — the same problem we found with writing rules to recognise cats in [[ai-basics/rules-versus-learning]].

::: warning Matching letters is not understanding
A keyword rule matches **letters**, not meaning. The chatbot above replies "Why do you feel that way?" to "the dog feels ill" (because `feels` contains `feel`), and "Tell me more about your pet" to "I'm scared of dogs" and to "I lost my category list" (`category` contains `cat`). It answers "I see. Please go on" to "Help, I've cut my hand badly". Never rely on a chatbot for anything urgent or serious — ask a person.
:::

## Predicting the next word {#sec-next-word}

Instead of writing rules, could a program *learn* language from examples, as the classifier in [[ai-basics/training-a-classifier]] learned from labelled songs? Here is a game that shows how. Finish these:

- "Once upon a …"
- "Please wash your …"
- "The capital of France is …"

You almost certainly thought *time*, *hands* and *Paris*. You did it by knowing which words tend to follow which, from all the language you have heard and read. A program can learn the same thing by **counting**.

::: definition Language model {#def-language-model}
A **language model** is a program that, given some text, predicts which word (or piece of a word) is likely to come next, by giving each possible next word a **probability**. It learns these probabilities from a large collection of example text, called its **training text**. To **generate** text, it repeatedly picks a next word and adds it to the end.
:::

Notice that the training text needs no labels written by people. Every piece of text is its own answer key: in "the dog ran", the label for "the dog" is "ran". That is why language models can learn from so much text — anything written down is training data.

::: example Counting what comes next {#ex-count}
This program looks through a short training text and lists every word that comes straight after "the". What does it print?

```python
text = "the dog ran to the park . the dog saw a cat . the cat ran up a tree . a dog sat under the tree . the dog barked ."
words = text.split()
followers = []
for i in range(len(words) - 1):
    if words[i] == "the":
        followers.append(words[i + 1])
print(followers)
print("dog:", followers.count("dog"), "of", len(followers))
```

::: solution
Output:

```text
['dog', 'park', 'dog', 'cat', 'tree', 'dog']
dog: 3 of 6
```

How to read it: `text.split()` cuts the text at the spaces into a list of 31 words (the full stops count as "words" too, because they have spaces round them). `followers = []` makes an empty list. The loop looks at every position `i`; when the word there is `"the"`, `followers.append(words[i + 1])` adds the *next* word to the list. `followers.count("dog")` counts how often `"dog"` appears in it.

"the" appears 6 times with a word after it, and 3 of those are "dog". So this model says that after "the", the next word is "dog" with probability $\frac{3}{6} = \frac12$, and "park", "cat" and "tree" each with probability $\frac16$.
:::
:::

Counting every pair of neighbouring words gives a table of probabilities for the whole training text. That table is a (very small) language model. To generate text, start with a word, pick a likely next word, then a likely word after *that*, and so on.

The figure below shows such a model, learned from the even shorter training text "I like cats . I like dogs . cats like fish . dogs like cats ." Each arrow is a word that followed another in the training text, labelled with its probability.

::: widget markov
matrix: 0,1,0,0,0,0; 0,0,1/2,1/4,1/4,0; 0,1/3,0,0,0,2/3; 0,1/2,0,0,0,1/2; 0,0,0,0,0,1; 1/3,0,1/3,1/3,0,0
states: I; like; cats; dogs; fish; .
start: 0
steps: 30
caption: A next-word model as a diagram. After "like", the training text had "cats" twice, "dogs" once and "fish" once, so the probabilities are 1/2, 1/4 and 1/4. Run the simulated walk to generate text: read the states in order and you get sentences such as "I like dogs like cats ." Some of these never appeared in the training text, but every *pair* of neighbouring words did. Can the model ever produce "fish like cats"? Why not?
:::

::: example Generating text {#ex-generate}
This program generates text from the dog-and-cat training text of [[#ex-count]], starting from "a" and always choosing the most common next word. What does it print?

```python
text = "the dog ran to the park . the dog saw a cat . the cat ran up a tree . a dog sat under the tree . the dog barked ."
words = text.split()
word = "a"
sentence = word
for step in range(8):
    followers = []
    for i in range(len(words) - 1):
        if words[i] == word:
            followers.append(words[i + 1])
    word = max(followers, key=followers.count)
    sentence = sentence + " " + word
print(sentence)
```

::: solution
Output:

```text
a cat . the dog ran to the dog
```

Each time round the loop, the program collects the followers of the current word, exactly as in [[#ex-count]]. `max(followers, key=followers.count)` picks the follower that appears most often; when several are equally common, it picks the one that appears first. Then the new word is added to the sentence and becomes the current word.

Step by step: after "a" come cat, tree, dog (one each), so "cat" (first); after "cat": ".", ran, so "."; after "." the most common is "the" (3 of 4); after "the", "dog" (3 of 6); after "dog", ran, saw, sat, barked are tied, so "ran"; then "to", "the", "dog". If the loop went on, it would repeat "ran to the dog" forever. Real language models choose with some **randomness**, picking likely words more often but not always the single most likely one, which is why the same question can get different answers.
:::
:::

::: quiz
In the dog-and-cat training text of [[#ex-count]], the word "ran" is followed once by "to" and once by "up". What probability does the model give to "up" after "ran"?
- [ ] 1
- [x] 1/2
- [ ] 1/4
- [ ] 0, because "up" is rare
::: solution
"ran" appears twice with a word after it, and "up" is one of the two, so the probability is $\frac12$. The model knows nothing except these counts.
:::
:::

## Large language models {#sec-llm}

Our model looks at one word to guess the next, and learned from 31 words. It produces near-nonsense. The language models behind modern chatbots work on the same principle — predict what comes next, add it, repeat — but differ in scale and in method:

- **Training text.** They learn from a huge collection of text: a large share of the public web, books, articles, computer code and more — far more than a person could read in thousands of lifetimes.
- **Long context.** Instead of the last single word, they take into account a long stretch of the conversation — often many pages — when predicting the next piece.
- **Tokens.** They work with **tokens**: whole common words, pieces of rarer words ("un", "believ", "able"), punctuation and spaces. This lets them handle any word, even made-up ones.
- **A neural network instead of a table.** No table could list every possible stretch of text. Instead, a neural network — layers of adjustable numbers, like the vision networks of [[ai-basics/how-computers-see]] — turns the text so far into a probability for every possible next token. The largest have hundreds of billions of adjustable numbers (as of 2026).
- **Training by prediction.** The network is shown text from the training collection with the next token hidden, predicts it, and has its numbers nudged so the real next token becomes a little more likely. This is repeated for trillions of tokens of text, using huge data centres for weeks or months.

::: definition Large language model {#def-llm}
A **large language model (LLM)** is a language model built as a very large neural network and trained on an enormous amount of text to predict the next token. A **chatbot** built on an LLM sends the conversation so far to the model, which generates a reply one token at a time.
:::

A model trained only to continue text would not make a good assistant: given a question, it might continue with more questions, because that is what often follows questions on the web. So there is a second stage of training. The model is trained further on example conversations written by people, and then people (and other programs) **rate** its answers — helpful or not, accurate or not, safe or not — and it is nudged towards the kind of answers that are rated highly. This stage also teaches it to refuse some requests, such as instructions for causing harm. Its makers usually give it written instructions too, hidden at the start of every conversation, describing how it should behave.

To predict the next words of a chemistry textbook, a history essay or a computer program well, a model must pick up a great deal about chemistry, history and programming — and so large language models can be genuinely useful for explaining, summarising, translating, drafting and coding. But it is important to be clear about what they are doing.

::: theorem A language model predicts likely text {#thm-likely}
A language model produces the text that its training makes **likely** to come next — text that *sounds* like a good answer. It does not look the answer up, and nothing in the prediction itself checks whether the text is **true**. When the likely-sounding answer and the true answer are the same, the model is right; when they differ, it can be wrong while sounding just as confident.
:::

::: proof
The model was trained to make the real next token of its training text more likely, and then to produce answers people rate highly. Facts that are stated often and consistently in the training text — the capital of France, how photosynthesis works — are strongly reflected in its numbers, so its likely answer is usually the true one. But for a question whose true answer was rare or missing in its training text (a small village's population, an event after its training text was collected, the title of an obscure book), the model still produces *something*, because it always produces the most likely-sounding continuation. A list of book titles is likely to look like real book titles, with plausible authors, whether or not those books exist. The confident tone is part of what "a good answer" looks like, so it appears whether the content is right or wrong.
:::

When a chatbot states something false as if it were a fact — an invented book, a made-up quotation, a wrong date, a reference to a website that does not exist — people often say it **hallucinates** or **makes things up**. It is not lying, since it has no idea what is true; it is producing likely text. Makers have reduced how often this happens, and many chatbots (as of 2026) can search the web or use a calculator and show their sources, which helps a great deal. But it has not gone away, and it is hardest to notice exactly when you do not already know the answer.

::: example Which answers to trust? {#ex-trust}
A student asks a chatbot four questions. For each, say how far to trust the answer and how to check it. (a) "What is the boiling point of water at sea level?" (b) "Give me three quotations from my town's mayor about the new library." (c) "Who won yesterday's football match?" (d) "Is this sentence grammatically correct: 'Me and him went to the shops'?"

::: solution
(a) **Probably right.** It is stated the same way (100 °C) in countless texts. Still, for homework, a textbook is the source to cite.

(b) **Do not trust.** The mayor's words about a local library are rare or absent in its training text, so the chatbot may invent quotations that sound exactly like a mayor. Inventing quotations from a real person is particularly harmful. Check the council's website or local news, and only quote what you can find there.

(c) **Do not trust unless it shows a source.** A language model's training text was collected up to a certain date, so on its own it cannot know about yesterday. If the chatbot searches the web and links to a match report, check the link; if not, it may guess.

(d) **Fairly useful.** Grammar is something language models learn well, because they have seen huge amounts of well-written text. It will probably explain that "He and I went to the shops" is standard written English. Even so, this is a style question with some disagreement, and your teacher's guidance wins.

The pattern: the more common and stable the knowledge, the more likely the answer is right; the more specific, recent, local or personal, the more checking it needs.
:::
:::

::: example Why it sounds sure {#ex-sure}
A chatbot is asked "Which famous scientist was born in the village of Little Wendham?" (a made-up village). It replies: "Little Wendham is the birthplace of the botanist Sir Henry Ashcroft (1823–1891), known for his work on ferns." Explain, in terms of next-word prediction, how such a reply can be produced.

::: solution
The question has the shape of many real questions ("Which famous scientist was born in …?"), and the most likely continuation of such a question is a confident answer naming a scientist, with dates and a field of work — because that is what the answers to real questions like it look like. Each next token is chosen to fit what came before: a plausible English-sounding name, a plausible "Sir", plausible dates in the right order, a plausible subject. Nothing in that process checks a list of real villages or real scientists. Every piece sounds right, and the whole is invented.

A better-trained chatbot might say "I can't find any record of a village called Little Wendham", because its makers trained it to admit uncertainty. That is a real improvement — but you cannot tell from the tone of an answer which kind you are getting.
:::
:::

::: quiz
Why can a chatbot built on a large language model give different answers to the same question asked twice?
- [ ] It learns from every conversation immediately.
- [x] It chooses each next token with some randomness from the likely options.
- [ ] It has changed its mind.
- [ ] Someone is typing the answers.
::: solution
At each step the model gives probabilities to many possible next tokens and picks one with some randomness, so the text can branch differently each time. It has no "mind" to change. (Whether a chatbot learns from your conversations later depends on its makers' policies — another reason not to type private information into it, as [[ai-basics/using-ai-wisely]] explains.)
:::
:::

## What chatbots are good and bad at {#sec-good-bad}

Putting all this together, as of 2026:

| often good at | often unreliable at |
|---|---|
| explaining common ideas in different ways, at different levels | precise facts that are rare, local, personal or very recent |
| summarising a text you give it | quotations, references, statistics and links (may be invented) |
| suggesting ideas to start from, and words for things | long exact calculations without a calculator tool |
| rewording, translating and checking grammar | knowing what it does not know |
| writing and explaining short pieces of computer code | questions about you, your friends or your school, which it cannot know |
| practising a language or quizzing you on a topic | judgements that need real care: health, safety, money, law |

Two more things to remember. A chatbot tends to **agree with you**: if a question assumes something false ("Why did Shakespeare write *Harry Potter*?"), some chatbots will go along with it, and if you push back on a correct answer, they may "correct" themselves into a wrong one. And a chatbot is **not a person**, however friendly it sounds: it does not know you, does not remember you between conversations unless its makers built that in, and cannot give the care that a friend, teacher or doctor can.

::: algorithm Checking a chatbot's answer {#alg-check}
1. **Ask what kind of claim it is.** Common knowledge, or something specific, recent, local or personal? The second kind needs checking.
2. **Find an independent source** — a textbook, an official website, a reputable news site, an encyclopedia — and check the claim there. Do not ask the same chatbot "Are you sure?": it may simply agree or reverse itself.
3. **Check every quotation, number, reference and link** before you use it. Open the link; find the book in a library catalogue.
4. **Watch for agreeing too easily**: if the question contained a mistake, did the answer notice?
5. **If you cannot check it, do not rely on it** — and say that you could not check it.
:::

::: history
In 1948 **Claude Shannon**, the founder of information theory, showed that you could generate English-like text by choosing each word according to how often it follows the previous word in real text — exactly the method of this chapter — and that the results looked more like English the more words of context were used. In 1966 **Joseph Weizenbaum** at MIT described **ELIZA**, a rule-based chatbot whose best-known script imitated a therapist by turning people's statements into questions ("I am unhappy" → "Why do you say you are unhappy?"). Weizenbaum was disturbed to find how readily people confided in it and believed it understood them. For the next fifty years chatbots were mostly rule-based. In 2017 a team at Google described the **transformer**, a design of neural network that is very good at taking a long stretch of text into account, and it became the basis of nearly all large language models. Chatbots built on such models became available to the public at the end of 2022 and spread to hundreds of millions of users within months.
:::

## Where this leads

Because language models learn from text written by people, they also learn people's errors and unfairness — one of the subjects of [[ai-basics/ai-mistakes-and-bias]]. How to use chatbots honestly and safely, including your school's rules, is the subject of [[ai-basics/using-ai-wisely]]. At stage 4, [[ai-and-machine-learning/language-models]] looks inside: tokens, how words become lists of numbers, and how probabilities are calculated and chosen.

::: summary
- A **chatbot** holds a conversation in ordinary language. **Rule-based** chatbots match keywords to written replies: predictable, but brittle, and they understand nothing.
- A **language model** predicts the next word (token) from the text so far, using probabilities learned from **training text**; generating text means predicting and adding one token at a time, with some randomness.
- **Large language models** use huge training text, long context, tokens and a giant neural network, then further training from people's ratings to become helpful assistants.
- A language model produces **likely** text, not checked facts. It is usually right about common knowledge and can be confidently wrong — even inventing books, quotations and people — about rare, recent, local or personal things.
- Chatbots tend to agree with you, cannot know about you, and are not a person. Check specific claims against independent sources; never rely on them for anything urgent or serious.
:::

## Exercises

::: exercise Which rule fires? {level=1}
Using the chatbot of [[#ex-rule-bot]], what is the reply to (a) "Hello, I feel happy"; (b) "My cat is called Biscuit"; (c) "Can you help with my maths?"

::: solution
(a) "Hello! How are you today?" — the `hello` rule is checked first, so the `feel` rule is never reached. (b) "Tell me more about your pet." — `cat` appears. (c) "I see. Please go on." — no keyword matches.
:::
:::

::: exercise Next-word probability {level=1 check="2/3"}
In the training text "I like cats . I like dogs . cats like fish . dogs like cats .", the word "cats" is followed by "." twice and by "like" once. What is the probability of "." after "cats"? (Enter a fraction or decimal.)

::: solution
"cats" has 3 followers, and 2 of them are ".", so the probability is $\frac23$. This matches the arrow from "cats" to "." in the figure.
:::
:::

::: exercise Trust or check? {level=1}
Sort these chatbot answers into "probably fine" and "must check": (a) an explanation of what a noun is; (b) the opening times of the local swimming pool; (c) a quotation from a famous scientist for the start of an essay; (d) a list of words that rhyme with "cat".

::: solution
**Probably fine:** (a) and (d) — common knowledge that appears in huge amounts of text, and easy to check yourself.

**Must check:** (b) — local and changes over time; use the pool's own website. (c) — quotations are often invented or wrongly attributed, even about famous people; find it in a reliable source or do not use it.
:::
:::

::: exercise Count the followers {level=2}
For the training text "we can go . we can play . you can go . we go home .", list the followers of "can" and of "we", and give the probability of each.

::: solution
"can" appears three times: followed by "go", "play", "go". So **go** $\frac23$, **play** $\frac13$.

"we" appears three times: followed by "can", "can", "go". So **can** $\frac23$, **go** $\frac13$.

(You can check with the program of [[#ex-count]], changing `text` and the word `"the"`.)
:::
:::

::: exercise Generate by hand {level=2}
Using the training text of the previous exercise and always choosing the most common next word (taking the one that appears first in the text when there is a tie), generate six words starting from "you".

::: solution
Followers: "you" is followed only by "can"; "can" by go, play, go, so choose "go"; "go" appears in "can go .", "can go ." and "we go home", so it is followed by "." twice and "home" once: choose "."; "." is followed by we, you, we: choose "we"; "we" by can, can, go: choose "can"; "can" by "go" again.

The six words after "you": **can go . we can go**, giving "you can go . we can go". Continuing would repeat ". we can go" forever, the same looping behaviour as in [[#ex-generate]].
:::
:::

::: exercise Fix the keyword bug {level=2}
The chatbot of [[#ex-rule-bot]] replies "Tell me more about your pet" to "I need a category for my project". Explain why, and suggest a way to make the rule more careful. Does your fix make the chatbot understand pets?

::: solution
`"cat" in message` is true whenever the three letters c-a-t appear anywhere, and "category" contains them. A more careful rule checks whole words: split the message into a list of words with `message.split()` and test `"cat" in words` — then "category" does not match, because the list holds the whole word `"category"`. (A list of several pet words, and their plurals, would make it better still.)

It does not make the chatbot understand anything. "I'm allergic to my friend's cat" would still get "Tell me more about your pet". Every fix handles one more case; there are always more cases. That is why rule-based chatbots gave way to learned language models — which bring different problems.
:::
:::

::: exercise The invented reference {level=3}
For a history project, a student asks a chatbot for sources, and it gives: "Taylor, M. (2014). *Mills and Workers of the Northern Valleys*. Oxford: Riverside Press." The student cannot find the book anywhere. Explain why a language model might produce such a reference, and write three rules the student could follow in future.

::: solution
**Why:** a reference has a very regular shape — author, year, title, place, publisher — which appears millions of times in the training text. When asked for sources on a topic, the most likely continuation is something with that shape and words that fit the topic ("Mills", "Workers", "Northern"). Each piece is likely; nothing checks that the whole exists. So the chatbot produced a plausible-looking reference to a book that was never written.

**Rules (any three sensible ones):**
1. Never cite a source you have not found and opened yourself — in a library catalogue, on the publisher's site, or in the actual book or article.
2. Use chatbots, if your school allows it, to suggest *search words* or topics, and find the sources through a library or a search engine.
3. Prefer sources your teacher or librarian recommends, and check facts against at least one of them.
4. If a chatbot shows links, open them and check they say what the chatbot claims.
:::
:::

::: exercise Rules or prediction? {level=3}
A bus company wants a chatbot on its website that answers questions about timetables and lost property. Compare a rule-based chatbot with one built on a large language model for this job. Which would you choose, or would you combine them? Give reasons.

::: solution
A model answer:

**Rule-based:** it can only answer questions it has rules for, and will fail on unusual wording ("my kid left her coat on the 7:40"), but every answer it gives is one the company wrote and checked — it will never invent a bus time or promise a refund the company does not offer.

**LLM-based:** it understands a far wider range of wording and can hold a natural conversation, but on its own it might invent a timetable or a lost-property rule that sounds right and is wrong, which could leave someone stranded.

**A sensible combination:** use the language model to understand what the customer is asking and to write a friendly reply, but take the **facts** — times, routes, the lost-property procedure — from the company's own timetable database and pages, and show them or link to them, rather than letting the model produce them from its training. Pass anything it cannot answer, and any complaint, to a person. Many real customer-service chatbots (as of 2026) are built this way.
:::
:::
