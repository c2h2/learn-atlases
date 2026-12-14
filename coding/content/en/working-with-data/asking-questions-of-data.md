"Screens are ruining children's sleep!" says a headline. A friend tells you that people who eat breakfast do better in tests. A website claims that pupils who play a musical instrument get better grades in maths. Each of these is a claim about data, and each sounds convincing. But who was measured, and how many? How big is the difference? And even if the pattern is real, does one thing *cause* the other — or is something else going on?

This chapter puts the whole course together in an **investigation**: starting from a question, planning what data to collect, organising and cleaning it, analysing it with a spreadsheet or a program, and reaching a conclusion that is honest about what the data does and does not show. Along the way we meet the two most important ideas for reading any claim about data: how to **compare groups** fairly, and why a **correlation** between two things does not prove that one causes the other. The data set is fictional, but realistic: twenty pupils from Years 7 to 9 who answered a short anonymous questionnaire and took a reaction-time test.

## The investigation cycle {#sec-cycle}

Statisticians describe an investigation as a cycle of five stages, often remembered as **PPDAC**.

::: algorithm The investigation cycle (PPDAC) {#alg-ppdac}
```text
Problem:     choose a question that data can answer, and say
             what you expect to find (a hypothesis)
Plan:        decide what to measure, whom to ask, and how
Data:        collect the data, organise it in a table, clean it
Analysis:    summarise (averages, spread, counts), draw charts,
             compare groups, look for relationships
Conclusion:  answer the question, honestly, with its limitations;
             this usually raises a new question, and the cycle repeats
```
:::

::: widget flowchart
nodes: p,start,Problem: ask a question; q,process,Plan: what data, from whom, how; d,process,Data: collect, organise, clean; a,process,Analysis: summarise, chart, compare; c,process,Conclusion: answer honestly; n,decision,New question?; e,stop,Report the findings
edges: p>q>d>a>c>n; n>e,No; n>q,Yes
caption: The PPDAC cycle as a flowchart. Each chapter of this course covers one part: planning and collecting in [[working-with-data/collecting-data]], organising and cleaning in the spreadsheet and cleaning chapters, analysis with formulas, charts and Python. The loop back to Plan is normal: a good investigation usually ends with a better question than it started with.
:::

::: definition Hypothesis {#def-hypothesis}
A **hypothesis** is a statement, made before the analysis, of what you expect the data to show — precise enough that the data could show it is wrong. "Pupils who spend more time on screens sleep less" is a hypothesis; "screens are bad" is not, because no data could test it.
:::

Our investigation asks two questions of the questionnaire data, each with a hypothesis:

1. Do pupils who ate breakfast have faster reactions? *Hypothesis: pupils who ate breakfast have shorter reaction times.*
2. Is screen time related to sleep? *Hypothesis: pupils who spend more time on screens sleep less.*

The data, cleaned and saved as `habits.csv`, has six fields: ID, Year, Screen (hours per day on screens outside school, to the nearest half hour), Sleep (hours last night), Breakfast (Yes/No) and Reaction (a reaction-time test in milliseconds — a **lower** time is a **faster** reaction).

```text
ID,Year,Screen,Sleep,Breakfast,Reaction
1,7,1.5,9.5,Yes,265
2,7,2.0,9.0,Yes,280
3,7,1.0,10.0,No,300
4,7,3.0,8.5,Yes,255
5,7,2.5,9.5,No,310
6,7,1.5,9.0,Yes,270
7,8,3.5,8.5,Yes,290
8,8,2.0,9.0,No,275
9,8,4.0,8.0,Yes,250
10,8,3.0,9.0,No,320
11,8,2.5,8.5,Yes,285
12,8,5.0,7.5,No,295
13,8,3.5,8.0,Yes,260
14,9,4.5,7.5,Yes,245
15,9,6.0,7.0,No,305
16,9,3.0,8.5,Yes,275
17,9,5.5,7.0,Yes,280
18,9,4.0,8.0,No,290
19,9,5.0,7.5,Yes,250
20,9,6.5,6.5,No,315
```

## Comparing groups {#sec-compare}

The first question compares two **groups**: those who ate breakfast and those who did not. To compare groups we summarise each with an **average** — a typical value — and a measure of **spread** — how much the values vary.

::: definition Mean, median and range {#def-averages}
For a set of numbers:

- the **mean** is the total divided by how many there are;
- the **median** is the middle value when they are sorted (for an even number of values, the mean of the two middle ones);
- the **range** is the largest value minus the smallest.

The mean uses every value, so one extreme value can pull it a long way; the median is hardly affected by extremes. The range is a simple measure of spread.
:::

(These are covered fully, with the mode and the interquartile range, in [School Maths Atlas: averages and spread](/a/school/lesson.php?c=probability-and-statistics&l=averages-and-spread).)

::: example Breakfast and reaction time {#ex-breakfast}
Read `habits.csv` and, for each group, print the number of pupils, the mean, the median and the range of the reaction times. What do the results suggest?

::: solution
```python
yes_times = []
no_times = []
with open("habits.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        if values[4] == "Yes":
            yes_times.append(int(values[5]))
        else:
            no_times.append(int(values[5]))

labels = ["Breakfast", "No breakfast"]
groups = [yes_times, no_times]
for g in range(2):
    times = sorted(groups[g])
    n = len(times)
    if n % 2 == 1:
        median = times[n // 2]
    else:
        median = (times[n // 2 - 1] + times[n // 2]) / 2
    print(f"{labels[g]:<13} n={n:2}  mean={sum(times) / n:5.1f}  "
          f"median={median:5.1f}  range {times[0]}-{times[-1]}")
```

Output:

```text
Breakfast     n=12  mean=267.1  median=267.5  range 245-290
No breakfast  n= 8  mean=301.2  median=302.5  range 275-320
```

The two groups' lists are kept in a list of their own, `groups`, so that one loop can summarise both. The median uses the sorted list: with 12 values, `n // 2` is 6, so the middle pair is at indices 5 and 6. (The exact mean of the second group is 301.25; Python's formatting rounds an exact half to the even digit, giving 301.2.)

The pupils who ate breakfast had shorter reaction times on average — by about 34 milliseconds on the mean and 35 on the median. Mean and median agree, so the difference is not caused by one extreme value. But the ranges **overlap**: the fastest pupil who skipped breakfast (275 ms) was faster than several who ate it (up to 290 ms). The groups are small (12 and 8) and of unequal size. A fair summary: *in this sample, pupils who had eaten breakfast tended to react faster, but there was a lot of overlap, and the sample is small.*
:::
:::

::: theorem Comparing groups fairly {#thm-compare}
When comparing two groups:

1. compare an **average** (mean or median) *and* a **spread** (such as the range), not one number alone;
2. give the **size** of each group — a difference between two groups of 5 is much weaker evidence than between two groups of 500;
3. check that the groups were measured **the same way**, at the same time, with the same method;
4. look at **how big** the difference is compared with the spread: a difference much smaller than the variation within each group may just be chance.
:::

::: quiz
Group A's test scores have mean 61 and range 20 to 98. Group B's have mean 63 and range 25 to 95. Each group has 10 pupils. What is the fairest conclusion?
- [ ] Group B is clearly better.
- [x] The averages are very close and the spreads are wide, so there is no clear difference.
- [ ] Group A is better, because it has the highest score.
- [ ] Nothing can be said without the medians.
::: solution
A difference of 2 marks between means is tiny compared with ranges of 70 marks or more within each group; with only 10 pupils each, a few different pupils could easily reverse it. Comparing only the highest scores ignores everyone else.
:::
:::

## Looking for relationships {#sec-correlation}

The second question is about two **numerical** variables for each pupil: screen time and sleep. As in [[working-with-data/charts-and-graphs]], the chart for this is a scatter graph, with one point per pupil.

::: widget regression
points: 1.5,9.5; 2,9; 1,10; 3,8.5; 2.5,9.5; 1.5,9; 3.5,8.5; 2,9; 4,8; 3,9; 2.5,8.5; 5,7.5; 3.5,8; 4.5,7.5; 6,7; 3,8.5; 5.5,7; 4,8; 5,7.5; 6.5,6.5
residuals: false
x: 0, 7
y: 6, 10.5
caption: Screen time (hours per day, across) and sleep (hours, up) for the twenty pupils, with the best-fitting straight line. The points fall from left to right: a strong negative correlation, r ≈ −0.96. Drag a few points into the top-right corner — pupils with lots of screen time *and* lots of sleep — and watch r move towards 0 as the pattern weakens.
:::

::: definition Correlation {#def-correlation}
Two numerical variables are **correlated** if they tend to change together. The correlation is **positive** if larger values of one go with larger values of the other (points rise from left to right), and **negative** if larger values of one go with smaller values of the other (points fall). The **correlation coefficient** $r$, a number from −1 to 1, measures how closely the points follow a straight line: $r = 1$ or $r = -1$ is a perfect line, and $r$ near 0 means no straight-line relationship.
:::

The correlation coefficient is fiddly to work out by hand, but Python's `statistics` module (part of every Python since version 3.10) has a function for it:

```python
import statistics
screen = []
sleep = []
with open("habits.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        screen.append(float(values[2]))
        sleep.append(float(values[3]))
r = statistics.correlation(screen, sleep)
print(f"r = {r:.2f}")
```

Output:

```text
r = -0.96
```

This agrees with the figure. A spreadsheet gives the same value with `=CORREL(C2:C21,D2:D21)`. So the hypothesis fits the data: in this sample, pupils with more screen time slept less, and the relationship is strong. The best-fitting line falls by about half an hour of sleep for every extra hour of screen time.

::: quiz
Which pair of variables would you expect to have a **negative** correlation?
- [ ] the height and the shoe size of pupils
- [x] the outside temperature and the amount of gas used to heat a house
- [ ] the number of a pupil's house and their test mark
- [ ] the number of hours a shop is open and its takings
::: solution
On colder days, more gas is used: as temperature goes up, gas use goes down — a negative correlation. Height and shoe size, and opening hours and takings, are positively correlated. A house number and a test mark should have no correlation at all.
:::
:::

## Correlation is not causation {#sec-causation}

The data shows that screen time and sleep are strongly related. It is very tempting to conclude "screens cause less sleep". The data does **not** show that — and understanding why is perhaps the most important idea in this course.

::: theorem Correlation does not prove causation {#thm-causation}
If two variables $A$ and $B$ are correlated, there are always several possible explanations besides "$A$ causes $B$":

1. **Reverse causation**: $B$ causes $A$.
2. **A confounding variable**: a third thing, $C$, causes both $A$ and $B$.
3. **Chance**: in a small sample, a pattern can appear by luck.

Data from observing people as they are (an **observational study**) cannot rule these out by itself.
:::

::: proof
Each explanation produces the same pattern in the data. If $A$ causes $B$, people with more $A$ have more (or less) $B$. If $B$ causes $A$, exactly the same points appear on the scatter graph — the graph has no arrows on it. If $C$ causes both, people with more $C$ have more $A$ and more $B$, so $A$ and $B$ rise together even though neither affects the other. And with few data points, random variation can line up into a pattern. Since all of these give the same correlation, the correlation alone cannot tell them apart.
:::

Here is how each explanation might apply to screens and sleep:

- **Screens cause less sleep**: using a phone late keeps people awake. Plausible.
- **Reverse causation**: pupils who cannot sleep pick up a screen to pass the time, so sleeping badly causes more screen time.
- **A confounding variable**: **age**. Older pupils are often allowed more screen time *and* go to bed later.

::: example Checking for a confounder {#ex-confounder}
Does our data suggest that age could be a confounding variable? Print the mean screen time and mean sleep for each year group.

::: solution
```python
years = ["7", "8", "9"]
for y in years:
    screen = []
    sleep = []
    with open("habits.csv") as file:
        file.readline()
        for line in file:
            values = line.strip().split(",")
            if values[1] == y:
                screen.append(float(values[2]))
                sleep.append(float(values[3]))
    print(f"Year {y}: {len(screen)} pupils, screen {sum(screen) / len(screen):.1f} h, "
          f"sleep {sum(sleep) / len(sleep):.1f} h")
```

Output:

```text
Year 7: 6 pupils, screen 1.9 h, sleep 9.2 h
Year 8: 7 pupils, screen 3.4 h, sleep 8.4 h
Year 9: 7 pupils, screen 4.9 h, sleep 7.4 h
```

(The program reads the file once for each year group, which is simple and fast enough for a small file.) Older pupils have more screen time and less sleep, so part of the overall pattern could be an age pattern. One way to check is to look **within** each year group, where age is roughly the same: if the relationship disappears there, age was the explanation. In this data it does not disappear — within each year the pupils with more screen time still slept less — which makes the age explanation less likely, though it still does not prove that screens are the cause.
:::
:::

::: example Ice cream and sunburn {#ex-ice-cream}
Across a year, a seaside town's daily ice-cream sales are strongly positively correlated with the number of people treated for sunburn. Should the town ban ice cream?

::: solution
No. A **confounding variable** explains both: hot, sunny weather. On sunny days more people buy ice cream, and more people get sunburnt; on cold days, neither happens. Ice cream does not cause sunburn, and sunburn does not make people buy ice cream. Banning ice cream would change nothing about sunburn. The useful action is aimed at the real cause: sun cream and shade on sunny days. Whenever two things rise and fall together, ask "what else changes at the same time as both of them?"
:::
:::

::: warning "The data proves it"
A correlation on its own never proves a cause — not even when $r$ is close to 1, and not even when the cause seems obvious. Be especially suspicious when a cause is exactly what someone wants to be true, such as a company claiming its product improves test results because its users score higher (perhaps the families who buy it also help with homework more). Say "is associated with" or "goes with", not "causes", unless the evidence comes from an experiment.
:::

So how *can* we find out whether something causes something else? With an **experiment**: we change one thing on purpose and keep everything else the same. To test whether breakfast speeds up reactions, we would take a group of pupils, **randomly** split them into two groups (tossing a coin for each pupil, so that age, sleep and everything else end up balanced between the groups on average), give one group breakfast and the other none on the test morning, and compare their reaction times. Because the groups differ only in breakfast, a clear difference can be put down to breakfast. Medicine tests new treatments this way, in **randomised controlled trials**. When experiments are impossible or wrong — no one may make pupils skip sleep for a study — researchers gather many kinds of evidence, from different groups and with confounders measured and checked, as in the history note below.

## Reaching an honest conclusion {#sec-conclusion}

The last stage of the cycle is to answer the question — no more and no less than the data supports.

::: theorem What an honest conclusion contains {#thm-honest}
1. A direct **answer** to the question, in plain words.
2. The **evidence**: the key numbers (averages, spreads, $r$) and a chart.
3. The **sample**: who the data is about and how many — results describe this sample, and may not hold for other people.
4. The **limitations**: what could have gone wrong in the collection, what was cleaned, what might confound the result.
5. Careful **language**: "suggests", "is associated with", "in this sample" — not "proves" or "causes", unless an experiment supports it.
:::

::: example Rewriting a conclusion {#ex-conclusion}
A pupil writes: "Our survey proves that screens destroy sleep. Everyone should stop using screens." Rewrite it as an honest conclusion for our data.

::: solution
"In our survey of 20 pupils in Years 7 to 9, those who spent more time on screens outside school slept less (correlation $r = -0.96$; sleep fell by about half an hour for each extra hour of screen time). Older pupils had both more screen time and less sleep, but the pattern was also found within each year group. Because this is an observational survey, it shows an association, not a cause: pupils who sleep badly might use screens more, or something else might affect both. The sample is small, comes from one school, and relies on pupils' own estimates of their screen time and sleep, which may not be accurate. An experiment, or a larger study that recorded bedtimes, would be needed to show whether screen time affects sleep."

Every claim is backed by a number, the size and nature of the sample are stated, the limitations are honest, and "proves" and "destroy" are gone. The recommendation is removed, because the data does not support it — though the investigation suggests a good next question.
:::
:::

When presenting, follow [[working-with-data/charts-and-graphs#thm-labels]] for every chart, use the same scales when comparing groups side by side, show the number of pupils behind each average, and mention any values that were removed or corrected in cleaning. A reader should be able to check every number you give.

::: history
In 1950 the British doctors **Richard Doll** and **Austin Bradford Hill** published a study comparing hospital patients with lung cancer with similar patients who did not have it. Far more of those with lung cancer were smokers. That was a correlation, and the tobacco industry argued — exactly as [[#thm-causation]] says one may — that something else might explain it. So Doll and Hill gathered more evidence: from 1951 they followed the smoking habits and causes of death of tens of thousands of British doctors for decades, and found that the more people smoked, the higher their risk; that those who gave up reduced it; and that the pattern held in different groups and different countries. No one could ethically run an experiment that made people smoke, but the evidence from many directions became overwhelming. In 1965 Bradford Hill set out a list of points to consider before deciding that an association is likely to be causal — how strong it is, whether it is consistent, whether the cause comes before the effect, whether more of the cause gives more of the effect — which researchers still use. Careful questions of data, asked again and again, have saved millions of lives.
:::

## Try it yourself

Carry out an investigation of your own, using everything in this course.

1. **Problem**: choose a question about something you can measure in your class or at home (with permission) — for example "Do taller people have longer arm spans?", "Are reaction times faster in the morning or the afternoon?", or "Does the temperature affect how many people walk to school?". Write a hypothesis.
2. **Plan**: decide what to measure and how, and design an anonymous data-collection sheet ([[working-with-data/collecting-data]]).
3. **Data**: collect at least 15 records, enter them in a spreadsheet, validate and clean them ([[working-with-data/cleaning-data]]), and save a CSV copy.
4. **Analysis**: use formulas or a Python program to find averages and spreads, compare groups, draw the right chart, and (for two numerical variables) find $r$ with `CORREL` or `statistics.correlation`.
5. **Conclusion**: write a short report following [[#thm-honest]], including a chart, and suggest the next question.

## Where this leads

This chapter ends the course, but the ideas run through everything that follows. [[databases-and-sql/select-queries]] asks the same questions of much larger data with SQL: `AVG`, `COUNT`, `GROUP BY` to compare groups. [[ai-and-machine-learning]] builds models that learn patterns from data — and inherits every problem met here: biased samples, confounding variables and correlations mistaken for causes ([[ai-and-machine-learning/ai-ethics-and-safety]]). The mathematics of correlation, lines of best fit and testing whether a difference could be chance is in [School Maths Atlas: correlation and regression](/a/school/lesson.php?c=statistical-inference&l=correlation-and-regression) and [School Maths Atlas: sampling](/a/school/lesson.php?c=statistical-inference&l=sampling). And whenever you meet a claim about data — in the news, an advert or a conversation — you now know which questions to ask.

::: summary
- An investigation follows the cycle **Problem, Plan, Data, Analysis, Conclusion** (PPDAC), and often loops back with a better question. State a testable **hypothesis** first.
- Compare groups with an **average** (mean or median) *and* a **spread** (range), and give the size of each group; a small difference within wide spreads may just be chance.
- Two numerical variables are **correlated** if they change together; a **scatter graph** shows it, and $r$ (from −1 to 1) measures how close the points are to a line.
- **Correlation is not causation**: reverse causation, a **confounding variable** or chance can produce the same pattern. Check confounders by looking within groups.
- Causes are shown best by **experiments** with **random** allocation to groups; otherwise by many kinds of evidence pointing the same way.
- An honest conclusion answers the question, gives the numbers and the sample, states limitations and uses careful words: "suggests", "is associated with".
:::

## Exercises

::: exercise Which stage? {level=1}
Which stage of PPDAC is each? (a) Typing the survey answers into a spreadsheet and fixing misspellings. (b) Deciding to ask 40 pupils chosen at random from the register. (c) Writing "pupils who cycle had shorter journeys, but only 6 pupils cycled". (d) Wondering whether pupils who live nearer arrive earlier. (e) Drawing a scatter graph of distance and arrival time.

::: solution
(a) Data. (b) Plan. (c) Conclusion. (d) Problem. (e) Analysis.
:::
:::

::: exercise Positive, negative or none? {level=1}
Would you expect a positive, negative or no correlation between: (a) the number of hours spent revising and a test mark; (b) a car's age and its value; (c) a pupil's birthday (day of the month) and their height; (d) the outside temperature and the number of cold drinks sold?

::: solution
(a) Positive — more revision tends to go with higher marks (though many other things matter). (b) Negative — older cars are usually worth less. (c) None — the day of the month you were born on has nothing to do with height. (d) Positive.
:::
:::

::: exercise Mean or median? {level=1 check="9"}
Five pupils' hours of sleep are 7, 9, 8, 6 and 15. Find the mean and the median. (Enter the mean.) Which is the better summary, and why?

::: solution
Mean: $(7 + 9 + 8 + 6 + 15) \div 5 = 45 \div 5 = 9$ hours. Sorted: 6, 7, 8, 9, 15, so the median is 8 hours. The value 15 is suspicious — perhaps a typing mistake, or a pupil who was ill — and it pulls the mean up above three of the five values. The median, 8, is a better picture of a typical pupil; the 15 should also be checked, as in [[working-with-data/cleaning-data]].
:::
:::

::: exercise Shoes and reading {level=2}
In a primary school, children with bigger feet turn out to be better at reading. Explain this correlation. Would giving children bigger shoes improve their reading?

::: solution
The confounding variable is **age**. Older children have bigger feet, and older children have had more years of practice at reading. Foot size and reading both increase with age, so they are correlated with each other, but neither causes the other. Bigger shoes would not help anyone read. To see whether foot size has any link with reading, we would compare children **of the same age** — and we would expect to find no relationship.
:::
:::

::: exercise Too strong a claim {level=2}
A school newsletter says: "Pupils in the chess club scored 8% higher in maths tests than other pupils, which proves that chess makes you better at maths. Everyone should join!" Give three questions you would ask, and rewrite the claim honestly.

::: solution
Questions: How many pupils were in the chess club, and how were the averages compared (means? spreads?)? Did pupils who were already good at maths choose to join the chess club (reverse causation, or self-selection)? Is there a confounding variable, such as pupils whose families encourage clubs and homework? Were the maths tests the same for everyone?

Honest version: "This year the 15 pupils in the chess club scored on average 8% higher in maths tests than other pupils. This does not show that chess causes better maths: pupils who enjoy maths may be more likely to join the chess club. Anyone who enjoys chess is welcome to join!"
:::
:::

::: exercise Is there a difference? {level=2 check="1.5"}
Two classes took the same test. Class A scored 62, 75, 58, 81, 70, 66; Class B scored 71, 64, 90, 55, 73, 68. Find the mean of each class, and the difference between the means, to one decimal place. (Enter the difference.) Is it fair to say one class did better?

::: solution
Class A: total 412, mean $412 \div 6 \approx 68.7$. Class B: total 421, mean $421 \div 6 \approx 70.2$. Difference $\approx 1.5$ marks (exactly $9 \div 6 = 1.5$). The ranges are 58 to 81 (23 marks) and 55 to 90 (35 marks). A difference of 1.5 marks is tiny compared with these spreads, and each class has only 6 pupils; one pupil scoring differently could reverse it. It is fair to say that there is **no clear difference** between the classes.
:::
:::

::: exercise Screens and sleep in two groups {level=3}
Write a program that reads `habits.csv` and compares the mean sleep of pupils with 4 or more hours of screen time against those with less than 4 hours, printing the size of each group. Then write a one-sentence conclusion.

::: solution
```python
high = []
low = []
with open("habits.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        if float(values[2]) >= 4:
            high.append(float(values[3]))
        else:
            low.append(float(values[3]))
print(f"4 h or more: {len(high)} pupils, mean sleep {sum(high) / len(high):.2f} h")
print(f"Under 4 h: {len(low)} pupils, mean sleep {sum(low) / len(low):.2f} h")
```

Output:

```text
4 h or more: 8 pupils, mean sleep 7.38 h
Under 4 h: 12 pupils, mean sleep 8.92 h
```

Screen time is converted with `float` because it has halves, and compared with `>= 4` so that exactly 4 hours goes in the "4 or more" group. Conclusion: *in this sample of 20 pupils, the 8 who spent 4 or more hours a day on screens slept on average about one and a half hours less than the 12 who spent less, though this association does not show that screens are the cause.* Splitting a numerical variable into two groups like this is coarser than the correlation, but easier to explain to an audience.
:::
:::

::: exercise Design an experiment {level=3}
Design an experiment to test whether eating breakfast makes pupils' reactions faster. Explain how your design deals with the problems that make the survey in [[#ex-breakfast]] unable to show a cause, and what ethical points you must consider.

::: solution
One good design:

1. Recruit volunteers (with parents' permission), say 40 pupils from the same year group.
2. **Randomly** allocate each pupil to one of two groups — for example by drawing names from a hat — so that sleep, age, fitness and everything else are balanced between the groups on average. In the survey, pupils *chose* whether to eat breakfast, so the groups may have differed in other ways (bedtimes, journeys, family routines).
3. On the test morning, one group eats a standard breakfast at school; the other has its breakfast just *after* the test (so no one goes without food for long).
4. Everyone does the same reaction test at the same time, in the same room, using the same equipment, three times, and the mean is used.
5. Compare the groups' means, medians and spreads. Even better, repeat with the groups swapped on another day (each pupil tested both ways), which removes differences between individual pupils.

Ethics: take part only with consent, and anyone may drop out; no one should be made to go hungry, which is why the "no breakfast" group eats straight after the test; pupils with medical conditions such as diabetes should not take part in the no-breakfast condition; results are anonymous. Even then, the result applies to pupils like these, on this test — a reason to state the limitations in the conclusion.
:::
:::
