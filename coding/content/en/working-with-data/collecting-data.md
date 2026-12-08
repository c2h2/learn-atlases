The school council has £600 to spend and two ideas: a new bike shed, or a covered waiting area at the bus stop. One councillor says "loads of people cycle", another says "everyone comes by bus". They cannot both be right, and arguing louder will not settle it. What will settle it is **data**: find out how people actually travel to school, count them, and let the numbers decide.

That sounds straightforward, but it is full of traps. Ask only your friends and you learn about your friends, not the school. Ask "You'd love a bike shed, wouldn't you?" and people will agree to be polite. Ask on a sunny day in June and you get a different answer from a rainy day in November. And if you write people's names next to their answers, you are now responsible for keeping that information safe. This chapter is about collecting data so that it can be trusted: asking a clear question, knowing what kind of data you are collecting, designing a fair survey or measurement, and treating the people the data is about with respect. Everything else in this course — spreadsheets, charts, Python programs — is only as good as the data that goes into it.

## Data and information {#sec-data}

::: definition Data and information {#def-data}
**Data** is a collection of raw facts, such as numbers, words, measurements or answers, recorded without any explanation. **Information** is data that has been organised and given a meaning, so that it answers a question or helps someone decide something.
:::

The list `walk, bus, car, walk, cycle, bus, walk` is data. On its own it tells us very little: we do not know who gave these answers, to which question, or when. "In a survey of 24 pupils in Year 8 last Tuesday, 10 walked to school and only 3 cycled" is information: the same kind of facts, counted, put in context and connected to the question the council asked. Turning data into information is exactly what this course is about.

The same piece of data can mean quite different things. The number `21` might be a temperature in degrees Celsius, someone's age, a shoe size, a house number or a score out of 25. A computer stores all of them as the same 21; it is the **context** — the column heading, the units, the question — that turns 21 into information. This is why the first rule of recording data is to write down what each value means and what its units are.

::: example From data to information {#ex-data-info}
A weather station by the school field writes this line every hour: `2026-11-03,14:00,11.5,0.4`. Is it data or information? What would make it useful?

::: solution
On its own it is data: four values separated by commas. We can guess that the first is a date and the second a time, but `11.5` and `0.4` mean nothing until we know what was measured and in what units. The station's manual tells us the columns are date, time, temperature in °C and rainfall in millimetres in the last hour. Now the line becomes information: "at 2 pm on 3 November 2026 it was 11.5 °C and 0.4 mm of rain fell in the hour before". Collect a month of these lines, work out the average temperature and the total rainfall, and draw a graph, and the information can answer questions such as "was November wetter than October?"
:::
:::

## Asking a question worth answering {#sec-question}

Every piece of data collection starts with a question. The quality of the question decides almost everything that follows: what to measure, whom to ask and how to tell when you have an answer. A good question for an investigation is **specific** (it says exactly what and who), **measurable** (you can collect data that answers it) and **useful** (someone will do something with the answer).

::: example Making a question precise {#ex-precise}
The council's first question was "Do people like cycling?". Rewrite it as a question that data can answer and that helps the council spend its £600.

::: solution
"Do people like cycling?" is vague in three ways: *which* people, *like* in what sense, and it does not even mention school. People may like cycling at weekends and still never cycle to school. A better question is:

*"How do pupils at our school usually travel to school, and how many would cycle if there were a safe place to leave a bike?"*

This names the group (pupils at our school), the thing to measure (how they usually travel) and the decision it supports (whether a bike shed would be used). It also splits into two parts that need different data: how people travel *now* is a fact we can count; how many *would* cycle is a guess about the future, and people's guesses about themselves are much less reliable than counts of what they actually do. Knowing that in advance will make us careful when we report the answer.
:::
:::

Notice that a good question already hints at the data we need. "How do pupils travel to school?" tells us to collect one answer from each pupil, chosen from a small set of options. "How long does the journey take?" tells us to collect a number of minutes. These are different kinds of data, and they are handled differently.

## Kinds of data {#sec-kinds}

::: definition Qualitative and quantitative data {#def-kinds}
**Qualitative** (or **categorical**) data are words or labels that sort things into groups: a colour, a type of pet, how someone travels to school, a yes-or-no answer. **Quantitative** (or **numerical**) data are numbers that measure or count something, so that arithmetic on them makes sense.

Quantitative data comes in two kinds:

- **Discrete** data is counted, and can only take separate values, usually whole numbers: the number of brothers and sisters someone has, the number of goals in a match, shoe sizes.
- **Continuous** data is measured, and can take any value in a range, limited only by how precisely we measure: height, mass, time, temperature.
:::

The test for quantitative data is not "does it look like a number?" but "does arithmetic make sense?". A phone number, a bus route number or a house number is written with digits, but adding two phone numbers or working out the average bus route is meaningless; these are labels, so they are qualitative. Ages, minutes and scores are quantitative, because a total or an average of them means something.

::: widget flowchart
nodes: s,start,A value to classify; a,decision,Does arithmetic on it make sense?; q,process,Qualitative (categorical); b,decision,Is it counted or measured?; d,process,Quantitative and discrete; c,process,Quantitative and continuous; e,stop,Done
edges: s>a; a>b,Yes; a>q,No; b>d,Counted; b>c,Measured; d>e; c>e; q>e
caption: A flowchart for deciding what kind of data a value is. Follow it for "favourite fruit", "number of pets", "time to run 100 m" and "bus route 42". The first question catches labels that happen to be written in digits, such as a route number: arithmetic on them makes no sense, so they are qualitative.
:::

We also distinguish data by **where it comes from**. **Primary data** is data you collect yourself, for your own question: you design the survey, you take the measurements. **Secondary data** was collected by someone else, often for a different purpose: published weather records, a government census, a data set downloaded from a website. Primary data fits your question exactly but takes time to collect; secondary data is quick to get, and often much larger, but you must check where it came from, how it was collected and whether it really measures what you want.

::: example Classifying data {#ex-classify}
For the travel survey the council plans to record, for each pupil: year group, how they travel, journey time in minutes, the number of times they were late this term, and whether they own a bike. Classify each.

::: solution
| field | kind | reason |
|---|---|---|
| year group (7, 8, 9…) | qualitative | it is written with digits, but it is a label for a group; we would count pupils *in* each year, not average the years |
| how they travel | qualitative | walk, cycle, bus, car: categories |
| journey time | quantitative, continuous | time is measured; 12.5 minutes is possible |
| times late this term | quantitative, discrete | counted: 0, 1, 2…; 1.5 times late is impossible |
| owns a bike | qualitative | yes or no |

Year group is the interesting one. Some people would call it discrete numerical data, since Year 8 really does come after Year 7. What matters in practice is what we do with it: here we use it to split the pupils into groups, so we treat it as a category. Journey time is continuous in principle, though people will answer in whole minutes or to the nearest five minutes — a reminder that how data is *recorded* can hide what kind of data it really is.
:::
:::

::: quiz
Which of these is **continuous** data?
- [ ] the number of pupils in a class
- [x] the mass of a school bag in kilograms
- [ ] a pupil's favourite subject
- [ ] the number on a football shirt
::: solution
Mass is measured and can take any value (3.2 kg, 3.25 kg…), so it is continuous. The number of pupils is counted, so it is discrete. Favourite subject is qualitative. A shirt number is written in digits but is only a label — adding shirt numbers means nothing — so it is qualitative too.
:::
:::

## Designing a fair survey {#sec-survey}

Most data about people is collected with a **survey**: a set of questions given to a group of people, on paper, online or face to face. Designing one well takes more thought than it seems, because every badly written question or badly chosen group of people pushes the results in some direction without anyone noticing.

### Whom to ask

::: definition Population, sample and bias {#def-sample}
The **population** is the whole group your question is about — for example, every pupil at the school. A **sample** is the part of the population you actually collect data from. A sample is **biased** if it is chosen in a way that makes some kinds of people (or things) more likely to be included than others, so that its results are pushed away from the truth about the population.
:::

Asking all 900 pupils (a **census** of the school) would be ideal but slow. A sample is quicker, and if it is chosen fairly its results will be close to those of the whole population. The danger is bias. Asking the people in the bike shed whether the school needs a bike shed will give a very different answer from asking the people at the bus stop, and neither is the answer for the school.

::: example Which sample is fairer? {#ex-sample}
The council can ask about 60 pupils. Four plans are suggested. Which is the fairest, and what is wrong with the others?

1. Ask the 60 pupils who come to the council's lunchtime meeting.
2. Put the survey on the school website and use the first 60 replies.
3. Ask everyone in two Year 7 classes.
4. Take the register of every year group and choose every fifteenth name.

::: solution
**Plan 4** is the fairest. Every pupil has the same chance of being chosen, from every year group, whether or not they are interested in the question. This is called **systematic sampling**; drawing 60 names at random (a **random sample**) would be equally good.

- Plan 1 asks only people who chose to come to a council meeting — probably more interested, and perhaps already in favour of one idea. People who choose themselves into a sample are a classic source of bias.
- Plan 2 has the same problem, and also favours pupils who check the website quickly. Keen cyclists who want the shed will reply first.
- Plan 3 includes only Year 7. Pupils of different ages may well travel differently — younger ones, for example, may more often be driven — so the results might not describe the whole school.

Sixty pupils from 900 is a small sample, but a fair small sample is much more useful than a large biased one.
:::
:::

### What to ask

A survey question can be **closed** — the person chooses from a fixed set of answers ("Walk / Cycle / Bus / Car / Other") — or **open** — the person writes whatever they like ("What would make you more likely to cycle?"). Closed questions are quick to answer and easy to count; open questions give richer answers, but every answer has to be read and sorted by hand. Most good surveys are mostly closed questions with one or two open ones.

::: theorem Rules for a good survey question {#thm-question}
A good closed question:

1. asks about **one thing** at a time;
2. is **neutral**: it does not suggest which answer is wanted;
3. has answer options that **do not overlap** and that **cover every possibility** (add "Other" or "None" if needed);
4. says exactly what it means, including any **time period** ("on most days this term");
5. is **short** and uses words everyone in the population understands.
:::

::: proof
Each rule removes one way for the answers to stop meaning what we think they mean. A question about two things ("Do you walk and like it?") gets one answer for two questions, so we cannot tell which part someone answered. A leading question gets answers that reflect the question rather than the person. Overlapping options let the same situation be recorded in two ways, so counts cannot be compared; missing options force people to pick an answer that is not true, or to skip the question. A vague time period lets each person answer a different question. Long or unfamiliar words mean some people answer a question they have misunderstood.
:::

::: example Spot the problems {#ex-bad-survey}
Here is a first draft of the council's survey. Find a problem with each question and rewrite it.

```text
1. Don't you agree that the school needs a bike shed?   Yes / No
2. How long is your journey?  0–5 min / 5–10 min / 10–20 min
3. Do you walk or cycle to school and do you enjoy it?  Yes / No
4. How do you travel to school?  Walk / Bus / Car
```

::: solution
1. **Leading.** "Don't you agree…" pushes people towards Yes. Neutral version: "Would you use a bike shed at school if there was one?  Yes / No / Not sure".
2. **Overlapping and incomplete options.** A 5-minute journey fits both "0–5" and "5–10"; a 25-minute journey fits nowhere. Better: "How long does your journey to school usually take?  Less than 5 min / 5 to 9 min / 10 to 19 min / 20 to 29 min / 30 min or more". (Or ask for the number of minutes and group the answers later.)
3. **Two questions in one** (in fact three). A Yes could mean "I walk and enjoy it" or "I cycle and hate it". Split it: one question about how people travel, a separate one about whether they enjoy it.
4. **Missing options.** Pupils who cycle, take a train or scooter have no answer to choose. Add "Cycle" and "Other", and say what to do on mixed days: "How do you travel to school on most days?".
:::
:::

::: warning "I'll just ask my friends"
The quickest survey is to ask the people around you, and it is almost always biased. Your friends are probably your age, live near you and share many of your habits, so their answers will look like yours. A result such as "90% of people want a bike shed" from a survey of the cycling club tells you about the cycling club and nothing else. Before trusting any result — yours or one in the news — ask: **who was asked, how were they chosen, and who was left out?**
:::

### Counting the answers

Once the answers are in, the first job is to count them. By hand we use a **tally chart**: one stroke for each answer, grouped in fives so the strokes are easy to count. A short Python program does the same job, and never loses count. Here are the answers to question 4 from 24 pupils, typed into a list:

```python
answers = ["walk", "bus", "car", "walk", "cycle", "bus", "walk", "car",
           "walk", "bus", "walk", "cycle", "car", "walk", "bus", "walk",
           "car", "bus", "walk", "cycle", "walk", "bus", "car", "walk"]
options = ["walk", "cycle", "bus", "car"]
print("Answers:", len(answers))
for option in options:
    count = 0
    for a in answers:
        if a == option:
            count = count + 1
    print(f"{option:<6}{count:3}  " + "|" * count)
```

Output:

```text
Answers: 24
walk   10  ||||||||||
cycle   3  |||
bus     6  ||||||
car     5  |||||
```

The outer loop takes each option in turn; the inner loop goes through all 24 answers and counts the ones that match ([[python-1/lists]]). The counts are called the **frequencies** of the options, and the whole table is a **frequency table**. A quick check: $10 + 3 + 6 + 5 = 24$, the number of answers, so every answer was counted exactly once. If the counts had added up to less than 24, some answer would have matched no option — perhaps someone wrote "Bus" with a capital letter, a problem we meet again in [[working-with-data/cleaning-data]].

::: widget tracer
code: answers = ["walk", "bus", "walk", "cycle", "walk"] | walkers = 0 | for a in answers: |     if a == "walk": |         walkers = walkers + 1 | print(walkers, "of", len(answers), "walk")
vars: a; walkers
caption: The inner loop of the tally program for a single option, on five answers. Step through and watch `walkers` go up only when `a` is "walk". Before the last step, predict what is printed. Then imagine the third answer had been typed "Walk" with a capital W: would it be counted?
:::

The program prints `3 of 5 walk`. In the full survey, 10 of 24 pupils walk and only 3 cycle — so is the bike shed a waste of money? Not necessarily: the second part of the question asked how many *would* cycle with a safe place to leave a bike, and the 3 who cycle now are the people who manage without one. Counting is the start of an answer, not the end.

## Measuring things {#sec-measure}

Not all data comes from asking people. Much of it comes from **measuring**: timing, weighing, counting cars at a junction, reading a thermometer. Measurement has its own rules for fairness.

::: algorithm Planning a data collection {#alg-plan}
```text
1. Write the question: specific, measurable, useful.
2. Decide what data answers it: which values, what kind, what units.
3. Decide whom or what to collect from: the population, and a fair sample.
4. Decide how: survey questions, or a method of measuring.
5. Decide what personal data is truly needed, and how it will be kept safe.
6. Test the method on a few people or a few measurements, and improve it.
7. Collect the data, recording it straight away in a table.
```
:::

Step 6, the **pilot**, is the one people skip, and it is the one that catches the overlapping options, the confusing question and the stopwatch that nobody knows how to reset.

When measuring:

- **Use the same method every time.** If one group's reaction times are measured with a stopwatch and another's with an app, any difference might come from the method, not the people.
- **Record the units** and the precision: "minutes, to the nearest minute" or "seconds, to 0.1 s".
- **Repeat measurements** where you can, and use the mean. A single reading may be unlucky; three readings that agree give confidence, and three that disagree warn you that something is wrong.
- **Record as you go**, straight into a table. Numbers remembered later are numbers made up.
- **Note anything unusual** — "stopwatch started late", "it rained during this count" — so that odd values can be explained when the data is analysed.

::: example Repeat readings {#ex-repeat}
A pupil times how long it takes to walk from the school gate to the classroom three times: 12.4, 11.9 and 12.6 seconds. Work out the mean and the spread of the readings.

::: solution
```python
times = [12.4, 11.9, 12.6]
mean = sum(times) / len(times)
print("Readings:", times)
print(f"Mean: {mean:.1f} seconds")
print(f"Spread: {max(times) - min(times):.1f} seconds")
```

Output:

```text
Readings: [12.4, 11.9, 12.6]
Mean: 12.3 seconds
Spread: 0.7 seconds
```

The mean is $(12.4 + 11.9 + 12.6) \div 3 = 36.9 \div 3 = 12.3$ seconds. The spread (largest minus smallest, which mathematicians call the **range**) is $12.6 - 11.9 = 0.7$ seconds: the readings agree to within less than a second, so 12.3 seconds is a trustworthy answer. If one reading had been 19.0 seconds, the spread would warn us to look for a mistake — perhaps the stopwatch was started late — before using that reading. Notice that the answer is given to one decimal place, the same precision as the readings; printing all the digits Python calculates would suggest a precision we do not have.
:::
:::

Many measurements today are taken by **data loggers**: sensors connected to a computer or a microcontroller that record a reading at regular intervals — a temperature every minute, the light level every second — for hours or weeks without getting bored or forgetting. A BBC micro:bit can log its own temperature and light readings this way ([[physical-computing]]). A logger is consistent and precise, but it is still only as good as where it is placed: a thermometer in direct sunlight measures the sunshine, not the air.

::: quiz
A class wants to find out whether Year 7 or Year 9 pupils can hold their breath longer. Which plan is fairest?
- [ ] Each pupil times themselves at home and reports the time.
- [ ] Year 7 are timed in the morning with a stopwatch; Year 9 are timed after PE using a phone app.
- [x] Every pupil is timed the same way, by the same two people with the same stopwatch, sitting down, three times, and the mean is used.
- [ ] Only the pupils who say they are good at holding their breath are timed.
::: solution
The third plan uses the same method for everyone and repeats the measurement, so any difference between the year groups is more likely to be real. Timing at home cannot be checked; different times of day, activities and timers make the comparison unfair; and choosing only confident volunteers is a biased sample. (Holding your breath should only ever be tried sitting down and for a few seconds — safety is part of planning, too.)
:::
:::

## Collecting data responsibly {#sec-responsible}

Data about people is about **people**. A survey that records who walks to school alone, at what time and by which road could help someone who wishes those pupils harm. Answers about health, family or feelings could embarrass or hurt someone if they were seen by the wrong person. Responsible data collection protects the people the data is about.

::: definition Personal data {#def-personal}
**Personal data** is any information about an identifiable person: someone who can be picked out from the data, either by name or by combining other details (for example "the only girl in 8C who cycles from Hill Road"). Data is **anonymous** if no one can be identified from it.
:::

::: theorem Rules for collecting personal data {#thm-privacy}
1. **Tell people** what you are collecting, why, and who will see it, and let them say no.
2. **Collect only what you need** for your question — no more.
3. **Keep it safe**: store it where only the people who need it can see it.
4. **Use it only for the purpose you gave**, and report results as totals, never as details about individuals.
5. **Delete it** when you no longer need it.
:::

These rules are not just good manners. Many countries have data protection laws built on the same principles — in the UK, the UK GDPR and the Data Protection Act 2018; in China, the Personal Information Protection Law of 2021 — and schools have their own policies too. For a school project, the most important rule is the second: if you never collect a name, you can never leak it. If you do need to collect anything personal, check with your teacher first.

::: example What does the travel survey need? {#ex-minimal}
A first draft of the council's survey asks for name, form, home address, how the pupil travels, journey time and whether they would use a bike shed. Which fields should be removed?

::: solution
The council's question is about how pupils travel and whether a bike shed would be used. For that it needs **how they travel**, **journey time** and **would use a bike shed**, and perhaps **year group** to check that the sample covers the whole school.

- **Name** is not needed: the results will be totals. Leaving it out also makes people more likely to answer honestly.
- **Home address** is not needed and is risky: together with travel times it would show when and how each pupil leaves home. Remove it.
- **Form** (such as 8C) is more detailed than year group; in a small form it might identify someone ("the only one in 8C who comes by train"). Year group is enough.

The survey becomes anonymous: four questions, no names, nothing that points to one person. It is shorter to answer, safer to store, and gives the council everything it needs.
:::
:::

::: warning "It's only a school survey"
It is easy to think privacy rules are for big companies, not for a class project. But the harm from leaked personal data is the same whoever collected it: a spreadsheet with names and home times left on a shared drive, or a photo of the results posted online, can expose real people. Treat any data about people as if it were about you, and if a survey would ask about anything sensitive — health, family, feelings, where someone lives — talk to a teacher before going ahead.
:::

::: history
In August 1854 cholera killed hundreds of people around Broad Street in Soho, London, within a few days. Most doctors of the time believed the disease spread through bad air. The physician **John Snow** suspected the water. He collected data himself — going from house to house to record where those who died had lived, and where they had fetched their water — and marked the deaths on a street map. They clustered around one public water pump in Broad Street. Snow's data was most convincing where it had exceptions he could explain: workers at a nearby brewery, who drank beer and water from the brewery's own well, were largely spared, while a woman who lived far away but had water from the Broad Street pump carried to her home died. The parish authorities removed the pump's handle on 8 September. Snow's careful collection of primary data, and his checking of the cases that did not fit, made him one of the founders of **epidemiology**, the study of how diseases spread.
:::

## Try it yourself

Plan — but do not yet carry out — a survey for a question you care about at school: "Would a longer lunch break be better?", "How much homework do pupils actually do?", or one of your own.

1. Write the question so that it is specific, measurable and useful.
2. List the data you need, and say what kind each item is (qualitative, discrete, continuous).
3. Write four closed questions and one open question, and check each against [[#thm-question]].
4. Describe how you would choose a fair sample of about 30 people.
5. List every piece of personal data your survey collects, and remove everything you do not need.
6. Show your survey to two people (a pilot): ask them what they thought each question meant, and improve any question they read differently from how you intended.

Keep your plan: in later chapters you can enter the answers into a spreadsheet, chart them, clean them and analyse them in Python.

## Where this leads

The next chapter, [[working-with-data/spreadsheets]], shows how to store collected data in a table so that it can be sorted, filtered and calculated with. [[working-with-data/cleaning-data]] deals with what goes wrong in real data — misspelt answers, missing values, impossible measurements — and how good collection prevents it. The last chapter, [[working-with-data/asking-questions-of-data]], returns to the whole process, from question to conclusion. Sampling is studied mathematically in [School Maths Atlas: sampling](/a/school/lesson.php?c=statistical-inference&l=sampling), and [[digital-citizenship]] looks more widely at personal data online. When data is stored in a database rather than a spreadsheet, the same privacy principles reappear in [[databases-and-sql/integrity-and-privacy]].

::: summary
- **Data** is raw facts; **information** is data organised and given meaning, so it answers a question. Context and units turn data into information.
- Start with a question that is **specific, measurable and useful**; it tells you what data to collect.
- **Qualitative** (categorical) data sorts things into groups; **quantitative** data is numbers that make sense to do arithmetic on — **discrete** (counted) or **continuous** (measured).
- A **sample** should represent the **population**; choosing people who volunteer, your friends or one group only makes it **biased**. Random or systematic samples are fairer.
- Good survey questions are about one thing, neutral, have non-overlapping options that cover every case, and give a time period. Pilot the survey before using it.
- Measure the same way every time, record units, repeat readings and record straight away.
- **Personal data**: tell people, collect only what you need, keep it safe, use it only as promised, delete it when done.
:::

## Exercises

::: exercise What kind of data? {level=1}
Classify each as qualitative, quantitative discrete or quantitative continuous: (a) the number of books someone read last month; (b) the length of a pupil's journey in kilometres; (c) a pupil's favourite sport; (d) a postcode; (e) the temperature at noon.

::: solution
(a) Quantitative discrete — books are counted. (b) Quantitative continuous — distance is measured. (c) Qualitative. (d) Qualitative — a postcode contains digits, but arithmetic on it means nothing; it is a label for a place. (e) Quantitative continuous — temperature is measured and can take any value in a range.
:::
:::

::: exercise Data or information? {level=1}
Which of these is data and which is information? (a) `7, 9, 8, 9, 10, 6`; (b) "The six pupils in the chess club slept for 8.2 hours on average last night."; (c) `Hill Rd, 1.2, Hill Rd, 0.8`. For each piece of data, say what you would need to know to turn it into information.

::: solution
(a) is data: six numbers with no context. We need to know what they measure, in what units and about whom (they could be hours of sleep, marks out of 10…). (b) is information: it says what was measured, about whom, when, and summarises it as an average. (c) is data: it looks like a place and a number, but we need to know what the numbers are (kilometres? hours?) and what question they answer.
:::
:::

::: exercise Predict the count {level=1 check="1"}
What does this program print? (Enter the number printed.)

```python
answers = ["Bus", "walk", "bus", "Walk", "bus "]
buses = 0
for a in answers:
    if a == "bus":
        buses = buses + 1
print(buses)
```

::: solution
It prints `1`. Only the third answer is exactly `"bus"`. `"Bus"` has a capital letter and `"bus "` has a space at the end, so to Python both are different strings. Three people answered "bus", but the program counts one of them. This kind of mismatch is the subject of [[working-with-data/cleaning-data]]. For now, notice that a closed question answered by ticking a box avoids the problem entirely.

:::
:::

::: exercise Mend the question {level=2}
Explain what is wrong with this survey question, and rewrite it.

"How much time do you spend on screens?  None / 1–2 hours / 2–4 hours / A lot"

::: solution
Several things. There is no time period: per day, per week, on school days? "Screens" is unclear: does schoolwork on a laptop count? The options overlap (2 hours fits two boxes), leave gaps (what about 30 minutes, or 4½ hours?) and "A lot" means different things to different people. A better version: "On a typical school day, how many hours do you spend on screens outside lessons, not counting homework?  Less than 1 / 1 to less than 2 / 2 to less than 4 / 4 or more". Every possible time now fits exactly one box.
:::
:::

::: exercise A biased sample {level=2}
A newspaper website asks its readers, "Should the town build a new skate park?" and reports that 78% of the 2,300 people who voted said yes. Give two reasons why this might not describe the opinion of the whole town.

::: solution
First, the sample chose itself: only people who read that website, saw the poll and cared enough to click took part. People who want a skate park are more likely to vote than people who do not mind either way. Second, the readers of one website are not a fair sample of the town: they may be of a particular age, and some people in the town do not read it at all. Also, nothing stops one person voting several times. A large number of votes (2,300) does not fix any of these problems — a big biased sample is still biased.
:::
:::

::: exercise Yes or no {level=2 check="70"}
A class answered "Would you use a bike shed?" with `["yes", "no", "yes", "yes", "no", "yes", "no", "yes", "yes", "yes"]`. Write a program that counts the yes answers and prints the percentage who said yes. (Enter the percentage.)

::: solution
```python
answers = ["yes", "no", "yes", "yes", "no", "yes", "no", "yes", "yes", "yes"]
yes = 0
for a in answers:
    if a == "yes":
        yes = yes + 1
percent = yes / len(answers) * 100
print(f"{yes} of {len(answers)} said yes ({percent:.0f}%)")
```

Output:

```text
7 of 10 said yes (70%)
```

The percentage is the count divided by the number of answers, times 100: $7 \div 10 \times 100 = 70$. Reporting "7 of 10" as well as "70%" is honest: 70% of ten people is much weaker evidence than 70% of a thousand.
:::
:::

::: exercise The growing count {level=3}
This program should print how many answered yes and how many answered no, but it prints `yes 7` and `no 10`. Find the bug and fix it.

```python
answers = ["yes", "no", "yes", "yes", "no", "yes", "no", "yes", "yes", "yes"]
options = ["yes", "no"]
count = 0
for option in options:
    for a in answers:
        if a == option:
            count = count + 1
    print(option, count)
```

::: solution
`count = 0` is outside the outer loop, so it is set to 0 only once. After counting the 7 yes answers, the count is not reset, and the 3 no answers are added on top: $7 + 3 = 10$. A clue that something is wrong: the two counts add up to 17, but there are only 10 answers. The fix is to move `count = 0` inside the outer loop, so it restarts for each option:

```python
for option in options:
    count = 0
    for a in answers:
        if a == option:
            count = count + 1
    print(option, count)
```

Now the program prints `yes 7` and `no 3`.
:::
:::

::: exercise Plan an investigation {level=3}
Your class wants to know whether pupils who eat breakfast concentrate better in morning lessons. Plan the data collection using [[#alg-plan]]: the question, the data and its kinds, the sample, the method, and the personal data you would and would not collect. Point out at least one difficulty that would make the answer uncertain.

::: solution
One good plan (others are possible):

1. **Question:** "Do Year 8 pupils who eat breakfast score higher on a short concentration test at 9 am than those who do not?"
2. **Data:** whether the pupil ate breakfast that morning (qualitative: yes/no) and their score on the same 20-question spotting test (quantitative, discrete: 0–20).
3. **Sample:** all pupils in four Year 8 forms who agree to take part, so both groups come from the same population.
4. **Method:** the same printed test, the same instructions, the same 3-minute time limit, the same day and time for everyone; pilot the test on three people first; repeat on a second day.
5. **Personal data:** no names — each pupil writes only "breakfast: yes/no" on their test sheet. Eating habits can be sensitive, so the survey is anonymous and voluntary, and the teacher approves it first.

**Difficulties:** concentration is hard to measure, and the test measures one kind of it. Pupils who skip breakfast may differ in other ways too — later bedtimes, longer journeys — so even if their scores are lower, breakfast might not be the cause ([[working-with-data/asking-questions-of-data]] returns to this). People may also not answer honestly about breakfast if they think one answer is "right".
:::
:::
