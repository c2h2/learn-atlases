Think about the first hour of an ordinary school day. Your phone unlocks when it sees your face. The keyboard suggests the next word as you type a message. A music app has made you a playlist of songs it guesses you will like. On the way to school, a map app warns of a traffic jam and suggests another route. In the first lesson, someone asks a chatbot to explain photosynthesis, and it answers in tidy paragraphs within a second.

Some of these are called **artificial intelligence**, or **AI**, and some people would argue about whether they all count. What do they have in common? How are they different from an ordinary program such as a calculator? And how are they different from the robots in films, which plan, feel, plot and sometimes take over the world?

This chapter answers those questions. We will pin down what people mean by AI, look at where it is used in everyday life, separate today's real AI systems from the ones in science fiction, and learn a short list of questions you can ask about any AI system you meet. By the end you should be able to read a news story about AI and ask sensible questions about it, which is the skill the whole course is built on.

## What people mean by AI {#sec-meaning}

The words "artificial intelligence" were chosen in the 1950s by researchers who hoped to make machines that could do things which, in people, need intelligence: understand language, solve problems, learn from experience, recognise what they see. The phrase has stuck, but it has never had one exact meaning that everybody agrees on.

::: definition Artificial intelligence {#def-ai}
**Artificial intelligence (AI)** is the name for computer systems that carry out tasks which would need intelligence if a person did them, such as recognising pictures or speech, understanding and producing language, making predictions, making decisions or playing games. **An AI system** is one particular program of this kind, such as a face-unlock feature or a chatbot.
:::

The definition talks about *tasks*, not about how the program works inside. That matters, because there are two very different ways to build a program that does an "intelligent" task:

- A programmer can **write the rules** by hand. A chess program can be told how the pieces move and how to search through possible moves; a game character can be told "if the player is close, chase them".
- A programmer can write a program that **learns the rules from examples**. Instead of describing what a cat looks like, you show the program thousands of photos labelled "cat" or "not cat", and it adjusts itself until it sorts them correctly.

::: definition Machine learning {#def-ml}
**Machine learning** is a way of building AI in which the program finds patterns in **examples** (also called **data**) and uses them to make predictions or decisions, instead of following rules that a programmer wrote for every case. The examples it learns from are its **training data**.
:::

Nearly all the AI systems that are in the news as of 2026 — face recognition, voice assistants, translation, recommendations, chatbots, image generators — are built mainly with machine learning. That is why this course spends most of its time on learning from examples. But rule-based programs were the main kind of AI for decades and are still everywhere, so the next chapter, [[ai-basics/rules-versus-learning]], compares the two carefully.

::: intuition A word that keeps moving
When a computer first does something that only people could do before, it is called AI. Once it becomes normal, people often stop calling it that. In the 1990s a program that beat the world chess champion was a sensation; today a free chess app plays better than any human, and few people think of it as "intelligent". Spelling checkers and route planners went the same way. So if two people disagree about whether something "is AI", they are often just using the word differently. A better question is: *what task does it do, and how was it built?*
:::

## AI in everyday life {#sec-everyday}

A good way to understand any AI system is to describe it as a box with an **input** (what goes in) and an **output** (what comes out). This is the same input–process–output idea that every program follows; what is special about AI is the kind of task in the middle.

| system | input | output | how it was built |
|---|---|---|---|
| face unlock | a photo from the front camera | "owner" or "not owner" | learned from many faces |
| spam filter | an email | "spam" or "not spam" | learned from emails people marked as spam |
| next-word suggestions | the words typed so far | the three most likely next words | learned from large amounts of text |
| music recommendations | what you and similar listeners played | a list of songs | learned from millions of listening histories |
| route planner | start, destination, traffic reports | a route and an arrival time | a search algorithm written by programmers, plus traffic predictions learned from past journeys |
| chatbot | a question or instruction in words | an answer in words | learned from huge amounts of text, then trained further by people rating its answers |
| game enemy | where the player is | what the enemy does next | rules written by a game designer |

Notice two things. First, the output of most of these systems is a **prediction or a guess**, not a certainty: "this is probably spam", "you will probably like this song". Every one of them is sometimes wrong. Second, the column "how it was built" tells you where the system's behaviour comes from. For a learned system, it comes from the data — which is why the questions "what data?" and "whose data?" keep coming back in this course.

::: example Describing an AI system {#ex-describe}
A school library installs a scanner that reads the title on the cover of a returned book and checks it back in. Describe it as an input–output box, and say what kind of task the AI part does.

::: solution
**Input:** a photo of the book cover, taken by the scanner's camera. **Output:** the title of the book (which the library program then looks up and marks as returned).

The AI part does **text recognition**: it turns a picture of printed letters into the letters themselves. That counts as an "intelligent" task because people do it easily but it is hard to write rules for — book covers use thousands of fonts, colours and backgrounds, and photos may be tilted or shadowed. Systems like this are built by machine learning from many pictures of text whose letters are known. The rest of the system (looking the title up, marking it returned) is ordinary programming.

It will sometimes misread a title — for example on a cover with fancy lettering — so a good system shows the librarian what it read, so that a person can correct it.
:::
:::

::: example Is it AI? {#ex-is-it-ai}
For each item, say whether you would call it AI and why: (a) a calculator app; (b) a central-heating thermostat that switches the boiler on below 18 °C; (c) a photo app that groups your pictures by the people in them; (d) a program that plays noughts and crosses perfectly by checking every possible game.

::: solution
(a) **No.** A calculator follows exact rules of arithmetic. Arithmetic needs no guessing, and the answer is never a prediction.

(b) **Not usually.** It follows one rule written by an engineer: `if temperature < 18: heating on`. There is nothing to recognise or predict. (A "smart" thermostat that learns when you usually come home and warms the house in advance *would* use machine learning.)

(c) **Yes.** Recognising that two photos show the same person, from different angles and in different light, is a task people find easy and rules cannot describe. It is done by machine learning.

(d) **Yes, in the older sense.** Game-playing by searching through moves was one of the first goals of AI research. But all of its behaviour comes from rules and searching, not from learning. Some people would say it is "just a program" — which shows how the word moves (see the intuition box above).
:::
:::

## A program that follows rules {#sec-guard}

To see what a rule-based "AI" looks like inside, take the guard in a simple computer game. Game designers call the code that controls characters "the game AI", but it is usually a handful of rules. Our guard looks at how far away the player is and decides what to do.

::: widget flowchart
nodes: s,start,Start; a,io,Input distance; d1,decision,distance < 3?; x,io,Output "attack"; d2,decision,distance < 10?; y,io,Output "chase"; z,io,Output "patrol"; e,stop,Stop
edges: s>a>d1; d1>x,Yes; d1>d2,No; d2>y,Yes; d2>z,No; x>e; y>e; z>e
inputs: 7
caption: The game guard's rules as a flowchart (you met flowcharts in [[logic-and-decisions/flowcharts]]). Press run or step through: the player is 7 metres away, so the first question is answered No and the second Yes. Where would the guard go for a distance of 3 exactly? Notice that every decision the guard can ever make was put there by the designer — it will never surprise its programmer.
:::

The same rules can be written in **Python**, the programming language used in this course. You do not need to have used Python before: read the program like a recipe, and the explanation after it says what each line does. (The [[python-1]] course teaches Python properly, if you want to write programs of your own.)

::: example The guard in Python {#ex-guard-python}
What does this program print?

```python
for distance in [2, 7, 15]:
    if distance < 3:
        action = "attack"
    elif distance < 10:
        action = "chase"
    else:
        action = "patrol"
    print(distance, "metres:", action)
```

::: solution
Output:

```text
2 metres: attack
7 metres: chase
15 metres: patrol
```

How to read it:

- `for distance in [2, 7, 15]:` repeats the indented lines below it three times, once with `distance` equal to 2, then 7, then 15. A name such as `distance` that holds a value is called a **variable**.
- `if distance < 3:` asks a true-or-false question. If it is true, the line indented under it runs and the others are skipped.
- `elif` means "else, if": it is only asked when the first question was false. `else` catches everything left over.
- `action = "attack"` stores the word `attack` in the variable `action`; `print` shows values on the screen, separated by spaces.

For 2, the first question is true. For 7, the first is false and the second ($7 < 10$) is true. For 15, both are false, so `else` applies. This is exactly the flowchart: each `if` is a diamond.
:::
:::

Is the guard intelligent? It "decides" what to do, and to a player it may seem clever. But it cannot learn: if players discover that standing exactly 10 metres away makes it ignore them, it will fall for the trick forever, until a programmer changes the rules. A machine-learning system, by contrast, changes its behaviour when it is given new examples. That difference is the theme of the next chapter.

::: quiz
A website says its washing machine has "AI": it weighs the clothes and chooses how much water to use with a table written by engineers (under 3 kg: 40 litres, 3–6 kg: 55 litres, over 6 kg: 70 litres). Which description fits best?
- [ ] It uses machine learning, because it makes a decision.
- [x] It follows rules written by people; calling it "AI" is a marketing choice.
- [ ] It is general AI, because it adapts to different loads.
- [ ] It is not a computer program at all.
::: solution
It follows a fixed table of rules written by engineers, like the game guard. Nothing is learned from examples, so it is not machine learning. Plenty of products are advertised as "AI" for this kind of feature; when you see the word, ask what task the system does and how it was built.
:::
:::

## Narrow AI and science-fiction AI {#sec-narrow}

In films and books, AI usually means a robot or a computer that thinks like a person: it has its own goals, feelings and plans, understands everything around it, and can turn its mind to anything. Real AI systems are very different.

::: definition Narrow AI and general AI {#def-narrow}
**Narrow AI** is an AI system built for one task or one family of tasks — recognising faces, translating text, recommending videos, playing Go. Every AI system that exists as of 2026 is narrow in this sense, though some are much broader than others. **General AI** (often called **AGI**, artificial general intelligence) would be a system able to learn and do almost any intellectual task a person can, at least as well as a person. It does not exist; researchers disagree about whether, when and how it could be built.
:::

A world-champion Go program cannot play noughts and crosses unless it is built and trained again for that game. A face-unlock system cannot tell you whether the face looks happy. Large language models, the systems behind chatbots, have blurred the line, because the one task they are trained for — continuing text — covers a huge range of jobs: answering questions, writing stories, summarising, translating, writing code. They can seem general. But they still make mistakes that no person who understood the question would make, they have no experience of the world outside text, and they do not *want* anything. Chapter [[ai-basics/chatbots-and-language]] explains how they work, and why that matters.

Here are some differences worth keeping in mind:

| science-fiction AI | real AI systems (as of 2026) |
|---|---|
| understands the world like a person | finds patterns in the data it was trained on; can fail badly on things unlike that data |
| has wants, feelings, a will of its own | has no wants or feelings; it does what its program and training make it do |
| learns anything by itself | is trained by people, on data people collected, for a goal people chose |
| usually has a robot body | is usually software on a phone or in a data centre; robots are a separate, hard problem |
| is either perfectly logical or secretly evil | is useful, often impressive, sometimes confidently wrong |

::: warning "It talks like a person, so it thinks like a person"
When a program answers in friendly, fluent sentences, it is very natural to imagine a mind behind them that understands, cares and knows things. People did this even in 1966 with ELIZA, a chatbot that only turned your own sentences into questions. Fluent language is not the same as understanding, and a polite tone is not the same as being right. Judge an AI system by checking what it does — is the answer correct? — not by how human it sounds.
:::

This does not mean the worries people have about AI are silly. Some of the real issues are already here: AI systems that are unfair to some groups of people, fake images and videos, privacy, and jobs changing. Others are about the future, such as how to make sure very capable systems do what people intend. Serious researchers disagree about how big each risk is. Later chapters deal with the ones you can do something about: [[ai-basics/ai-mistakes-and-bias]] and [[ai-basics/using-ai-wisely]].

::: example Narrow or general? {#ex-narrow}
A company says its new robot vacuum cleaner "uses AI to understand your home". It builds a map of the rooms, recognises socks and cables on the floor and steers round them. Is this narrow or general AI? What could it *not* do?

::: solution
**Narrow.** It does one family of tasks: mapping floors and recognising a set of objects that it was trained to avoid. "Understand your home" is an exaggeration; it has no idea what a home is for.

Things it could not do: tell you whether the dog looks ill, notice that you left the oven on, tidy the socks into a drawer, or recognise an object that was never in its training pictures (it might try to swallow a new kind of toy). A general AI could learn all of these; no such system exists.
:::
:::

## How AI systems are made {#sec-made}

Almost every modern AI system is made from the same three ingredients:

1. **Data** — examples to learn from: photos with labels, recordings with transcripts, text, records of what people clicked. Collecting and checking the data is often most of the work.
2. **A learning method** — an algorithm that adjusts a **model** (a program full of adjustable numbers) until it fits the examples well. You will build a simple one in [[ai-basics/training-a-classifier]].
3. **Computing power** — learning from millions of examples takes a great deal of calculation. The largest models as of 2026 are trained in data centres with thousands of specialised chips for weeks or months, using a lot of electricity.

Then come two more steps that are easy to forget: **testing** the system on examples it has not seen, to find out how often it is right, and deciding **what happens when it is wrong** — who checks, who can complain, who fixes it.

Here is a taste of learning from examples. In the figure below, each shape is an animal from a (made-up) rescue centre, placed by its weight and the length of its ears. The new animal, the large point, gets the label of the animals nearest to it.

::: widget knn
labels: cat; dog
k: 3
xlabel: weight
ylabel: ear length
caption: Drag the new point around. It is labelled by a vote of its 3 nearest neighbours, joined to it by lines. Nobody wrote a rule such as "dogs weigh more than 6 kg": the dividing line comes entirely from the examples. Turn on the regions to see what every position would be called. Where does the system become unsure? We study this method properly in [[ai-basics/training-a-classifier]].
:::

::: algorithm Questions to ask about any AI system {#alg-questions}
1. **Task:** what does it do? What is its input and what is its output?
2. **Building:** was it built from rules written by people, or did it learn from data — and if so, what data, collected from whom?
3. **Accuracy:** how was it tested, and how often is it wrong? Is it wrong more often for some people or some situations?
4. **Mistakes:** what happens when it is wrong? Can a person check or overrule it, and can you complain?
5. **Data about you:** what information does it collect about the people who use it, and where does that information go?
:::

These five questions work for a game guard, a spam filter, a chatbot or a self-driving car, and you will use them throughout the course.

::: example Asking the questions {#ex-questions}
A school canteen tries out a camera at the till that recognises what food is on each tray and works out the price. Use the five questions of [[#alg-questions]] to say what you would want to know.

::: solution
1. **Task:** input — a photo of the tray; output — a list of items and a total price.
2. **Building:** almost certainly learned from many photos of trays whose items were labelled by people. Were those photos taken in this canteen, with these plates and this lighting? If not, it may do worse here.
3. **Accuracy:** how often does it get the total wrong in testing? Does it confuse similar items (a cheese sandwich and a ham sandwich)? Is it worse for some meals, such as food brought from home or dishes from a different menu?
4. **Mistakes:** can a pupil see the list before paying, and can the canteen staff correct it easily? Who refunds an overcharge?
5. **Data:** does it photograph only the tray, or faces too? Are photos stored, and for how long? Is the system linked to pupils' accounts?

Notice that most of these questions are not about clever technology at all. They are about data, testing and people — which is where most real problems with AI come from.
:::
:::

::: quiz
Which of these is the best reason to ask *what data* an AI system learned from?
- [ ] The data decide how fast the program runs.
- [x] A learned system's behaviour comes from its training data, so gaps or unfairness in the data show up in its decisions.
- [ ] Data must be checked for spelling mistakes.
- [ ] Systems that learned from data are always more accurate than rule-based ones.
::: solution
A machine-learning system has no rules except the patterns it found in its examples. If the examples are unrepresentative — say, a face system trained mostly on adults — its decisions will be worse for the cases that were missing. Learning is not always more accurate than rules; for some tasks, such as arithmetic or a fixed price list, rules are better.
:::
:::

::: history
In 1950 the mathematician **Alan Turing** published a paper called "Computing Machinery and Intelligence", which opens with the question "Can machines think?". Because "think" is so hard to define, he proposed a test instead, which he called the imitation game: a judge chats by typed messages with a person and with a machine, and tries to tell which is which. If the judge cannot, should we say the machine thinks? Today this is called the **Turing test**. Turing also suggested that instead of programming an adult mind directly, it might be easier to build a "child machine" and educate it — an early version of the idea of machine learning. Five years later, **John McCarthy**, **Marvin Minsky**, **Nathaniel Rochester** and **Claude Shannon** proposed a summer research workshop at Dartmouth College in the USA on "artificial intelligence". The workshop took place in 1956, and the name of the field comes from that proposal.
:::

## Where this leads

The next chapter, [[ai-basics/rules-versus-learning]], builds the same decision both ways — once with rules written by hand and once by learning from examples — and asks when each is the better choice. Then [[ai-basics/training-a-classifier]] trains a real (small) classifier and measures how good it is, [[ai-basics/how-computers-see]] looks at images and [[ai-basics/chatbots-and-language]] at chatbots. The last two chapters, [[ai-basics/ai-mistakes-and-bias]] and [[ai-basics/using-ai-wisely]], are about judgement: when to trust AI and how to use it well. At stage 4, the [[ai-and-machine-learning]] course programs these ideas in Python.

::: summary
- **Artificial intelligence** means computer systems that do tasks which would need intelligence if a person did them: recognising, predicting, deciding, using language. The word is fuzzy and its meaning moves over time.
- AI can be built from **rules written by people** or by **machine learning**, where the program finds patterns in **training data**. Almost all AI in the news as of 2026 is mainly machine learning.
- Describe any AI system as **input → output**, and remember that its output is usually a prediction that can be wrong.
- All real AI systems are **narrow**: built and trained for particular tasks. **General AI** that can learn anything a person can does not exist. Chatbots seem general because language covers many jobs, but they do not understand or want things as people do.
- Fluent, human-sounding answers are not evidence of understanding or of being right.
- AI systems are made from **data**, a **learning method** and **computing power**, then must be **tested** and given a plan for **mistakes**.
- Ask the five questions: task, how it was built, how accurate, what happens when it is wrong, and what data about you it collects.
:::

## Exercises

::: exercise Input and output {level=1}
Describe each system as an input–output box: (a) a voice assistant that sets a timer when you say "set a timer for ten minutes"; (b) an app that names the plant in a photo you take.

::: solution
(a) **Input:** a recording of your voice. **Output:** an action (a ten-minute timer starts) and usually a spoken reply. Inside, the speech is first turned into words (speech recognition), then the words are turned into a command.

(b) **Input:** a photo of a plant. **Output:** the most likely name of the plant, often with a few other possibilities and how confident the app is. It may be wrong, especially for an unusual plant or a blurry photo — and you should never eat a plant because an app said it was safe.
:::
:::

::: exercise Rules or learning? {level=1}
For each, say whether it was most likely built from rules written by people or by machine learning: (a) a ticket machine that gives change; (b) a system that turns handwriting on a tablet into typed text; (c) a website that blocks passwords shorter than 8 characters; (d) a video site that chooses which video to play next.

::: solution
(a) **Rules** — making change is exact arithmetic. (b) **Machine learning** — handwriting varies far too much for hand-written rules; it is learned from many samples of handwriting with the correct text. (c) **Rules** — one simple check, `if len(password) < 8`. (d) **Machine learning** — it learns from what millions of viewers watched and for how long.
:::
:::

::: exercise Counting the AI {level=1 check="3"}
How many of these use machine learning: a spam filter, a calculator, face unlock, a microwave timer, next-word suggestions on a phone keyboard? (Enter the number.)

::: solution
**3**: the spam filter, face unlock and next-word suggestions all learn from examples (emails marked as spam, many faces, lots of text). The calculator and microwave timer follow exact rules.
:::
:::

::: exercise Trace the guard {level=2}
Using the guard program of [[#ex-guard-python]], what would it print if the list were `[10, 3, 9, 0]`? Be careful with the boundaries.

::: solution
```text
10 metres: patrol
3 metres: chase
9 metres: chase
0 metres: attack
```

For 10, `10 < 3` is false and `10 < 10` is false (10 is not *less than* 10), so `else` gives patrol. For 3, `3 < 3` is false but `3 < 10` is true: chase. For 9, chase. For 0, `0 < 3` is true: attack. Boundary values such as 3 and 10 are exactly where programs most often surprise their authors.
:::
:::

::: exercise Science fiction or real? {level=2}
Sort these claims into "true of real AI systems as of 2026" and "science fiction": (a) it can recognise thousands of kinds of object in photos; (b) it gets bored of doing the same job; (c) it can write a story in seconds; (d) it secretly wants to escape from its computer; (e) it can be confidently wrong.

::: solution
**Real:** (a), (c), (e). Image classifiers recognise thousands of categories; language models generate stories quickly; and both can give wrong answers without any sign of doubt.

**Science fiction:** (b) and (d). Real AI systems have no feelings or wants: a program does not get bored, and it does not want anything, secretly or otherwise. If a chatbot *writes* "I want to escape", it is producing the kind of text that appears in stories about AI, not reporting a wish.
:::
:::

::: exercise A smart doorbell {level=2}
A smart doorbell camera claims to "know who is at the door" and sends a message such as "Your friend Sam is at the door". Use the five questions of [[#alg-questions]] to write one sensible question under each heading.

::: solution
A model answer:
1. **Task:** what does it output when it sees someone it does not know, or someone wearing a hood?
2. **Building:** how did it learn Sam's face — from photos the owner uploaded? Was the face-recognition model trained on a wide range of faces?
3. **Accuracy:** how often does it name the wrong person, and does that happen more for some people (for example children, or people with darker skin, which earlier face systems got wrong more often)?
4. **Mistakes:** if it says "Sam" and it is not Sam, does the owner still see the video before opening the door?
5. **Data:** it films everyone who walks past, including neighbours and delivery drivers who never agreed. Where are the videos and face data stored, who can see them, and for how long?
:::
:::

::: exercise Write the rules {level=3}
Design a rule-based "AI" for a game shopkeeper who sets prices. It should charge 10 coins for a potion, but 8 coins if the player has bought more than 5 items before, and refuse to sell anything if the player has 0 coins. Draw it as a flowchart (in words or on paper) and then explain one way in which a learning system might behave differently.

::: solution
A flowchart: **Start → Input coins, items_bought → decision "coins = 0?"** — Yes: **Output "No coins, no potion"** → Stop. No: **decision "items_bought > 5?"** — Yes: **price = 8**; No: **price = 10** → **Output price** → Stop.

In Python the same rules could be:

```python
coins = 20
items_bought = 7
if coins == 0:
    print("No coins, no potion")
elif items_bought > 5:
    print("Price: 8")
else:
    print("Price: 10")
```

which prints `Price: 8` for these values (`==` asks "is it equal to?", while `=` stores a value).

A learning system might instead be trained on records of what prices made players keep playing, and could end up with prices nobody wrote down — perhaps lower prices for players who seem about to quit. That could be clever, but also hard to explain or check, and possibly unfair to some players. With hand-written rules, the designer knows exactly what the shopkeeper will do.
:::
:::

::: exercise The moving word {level=3}
In the 1960s, a program that could find a route on a map was considered AI research. Today, route planners are rarely called AI. Write a short paragraph explaining why, and suggest a task that is called AI today but may not be in 30 years.

::: solution
A model answer: Route planning used to be a hard problem that researchers did not know how to solve well, and finding a good route seemed to need human-like cleverness. Once fast, reliable methods were found (shortest-path algorithms such as the one in [[algorithms-2/shortest-paths]]), and everyone used them on their phones, route planning became an ordinary feature, explained by a clear algorithm — and people stopped thinking of it as intelligence. This is sometimes called the "AI effect": once a task is solved, it stops counting as AI.

A task that may go the same way: turning speech into text, translating a menu with your camera, or writing a first draft of an email. Any answer is fine if it explains that the task is new and impressive now but could become an everyday tool whose workings people understand.
:::
:::
