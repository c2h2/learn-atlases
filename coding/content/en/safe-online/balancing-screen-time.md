It is Saturday morning, and Sam is watching cartoons on the tablet. One cartoon finishes and the next one starts by itself. Then another. Then another. Outside, the sun is shining. His friend Noah knocks on the door to ask if Sam wants to play football.

"In a minute," says Sam. "Just one more."

An hour later, Sam is still on the sofa. His eyes feel tired, his legs feel wiggly, and Noah has gone home. Sam feels a bit grumpy, but he does not know why.

Screens are fun, and there is nothing wrong with enjoying them. But there are lots of other fun and important things in a day too. In this lesson we think about how to fit them all in, and practise the hardest part: **stopping** when time is up.

## Screens and everything else {#sec-screens}

::: definition Screen time {#def-screen-time}
**Screen time** is time spent looking at a screen: a tablet, a phone, a computer, a games console or a television.
:::

Screen time can be lots of different things. Some of it is watching, some is playing, some is making things (drawing, building, coding), and some is talking to family on video calls. Making and talking are often better for us than just watching, but they all count as screen time.

Now think of all the things that do **not** need a screen:

- **sleeping**, so that your body can rest and grow;
- **moving**: running, climbing, dancing, riding a bike, playing football;
- **playing and making**: building blocks, dressing up, drawing with pens, making dens;
- **reading** books and listening to stories;
- **eating** meals, and talking with your family while you eat;
- **being with people**: friends, family, pets.

Your body and your brain need all of these.

## A balanced day {#sec-balance}

::: definition Balance {#def-balance}
A day is **balanced** when it has time for lots of different things: sleep, moving, playing, people, and some screen time too, without one thing pushing the others out.
:::

Think of a see-saw. If one side gets too heavy, the see-saw tips over. A day is the same: if screens take up too much of it, there is no room for moving, playing and sleeping.

::: theorem A healthy balance {#thm-balance}
A healthy day has plenty of **sleep**, plenty of **moving** and **playing**, time with **people**, and screen time that **fits around** them, not instead of them.
:::

::: proof
Each thing does a different job for you.

1. **Sleep** lets your body grow and helps your brain remember what you learned. Children your age need lots of it: about 10 to 11 hours every night.
2. **Moving** makes your muscles and bones strong and your heart healthy, and it helps you feel calm and happy.
3. **Playing and making** with real things uses your hands and your imagination.
4. **People** are how we make friends, share and feel loved.
5. **Screens** can be fun, and some help us learn and talk to people far away. But while you are on a screen you are usually sitting still, and your eyes are looking at one thing close up.

So screens are fine in a day, as long as they leave room for everything else.
:::

Here is one child's school day. The numbers along the bottom are the activities, and the dots show how many hours each one took.

::: widget plot
f: 1
x: 0, 8
y: 0, 11
points: 1,10; 2,6; 3,2; 4,1.5; 5,2; 6,1; 7,1.5
labels: \text{screen time: 1 hour}
caption: Priya's school day. 1 = sleep (10 hours), 2 = school (6 hours), 3 = playing outside (2 hours), 4 = meals (1½ hours), 5 = getting ready and travelling (2 hours), 6 = screens (1 hour), 7 = stories and reading (1½ hours). The flat line is at 1 hour, Priya's screen time. Which dot is the highest? Which dots are on or under the line? Point at each dot and say what Priya was doing.
:::

::: example Adding up Priya's day {#ex-priya}
Add up the hours in Priya's day. How many hours are there altogether? Which activity took the longest?

::: solution
10 + 6 + 2 + 1½ + 2 + 1 + 1½ = 24 hours. That is a whole day, from one morning to the next. **Sleep** took the longest: 10 hours, much more than anything else. Screens took 1 hour, which left plenty of time for everything else.

A grown-up can help with the adding: put the two halves together first to make 1, then add the whole numbers.
:::
:::

::: example Sam's Saturday {#ex-sam}
Look again at Sam's Saturday morning. What was missing from it? How could he balance it?

::: solution
Sam had lots of screen time and no **moving** and no **people**: he missed football with Noah. He could have stopped the cartoons when Noah knocked, played outside, and watched one more cartoon later on. His tired eyes, wiggly legs and grumpy feeling were his body telling him it needed something different.
:::
:::

## Stopping when time is up {#sec-stopping}

Stopping is the hardest part. Many games and videos are made so that it is easy to keep going: the next video starts by itself, or the game says "just one more level!" That is why it helps to have a **plan before you start**.

::: algorithm The timer plan {#alg-timer}
1. **Before you start**, agree with a grown-up how long you will play or watch.
2. **Set a timer**, or ask the grown-up to tell you when it is nearly time.
3. When you hear "**five minutes left**", find a good place to stop: the end of a level, or the end of the cartoon.
4. When **time is up**, switch off and put the device away.
5. **Do something different**: go outside, play, read, or help a grown-up.
:::

The machine below shows a tablet with a timer. Watch how it moves from one state to the next.

::: widget fsm
states: Off=off; On=on; Nearly=5 minutes left; Up=time is up
start: Off
accept: Off
transitions: Off,switch on,On; On,timer,Nearly; Nearly,timer,Up; Up,switch off,Off; On,switch off,Off; Nearly,switch off,Off
caption: Press "switch on" to start. Press "timer" each time the timer rings: first it warns you with "5 minutes left", then it says "time is up". Look at the "time is up" circle: which arrow leaves it? There is only one, "switch off". There is no arrow back to "on", because time is up. Can you also find a way to switch off early?
:::

::: warning "Just one more"
"Just one more video." "Just one more level." "Just five more minutes." Almost everyone says it, grown-ups too. The trouble is that "just one more" is never the last one, because after it comes another "just one more". That is how one cartoon became an hour for Sam. The timer plan works because you decide **before** you start, when it is easier to choose well.
:::

::: example A good stopping place {#ex-stopping}
Leo hears "five minutes left" in the middle of building a castle in a game. What could he do?

::: solution
Leo uses his five minutes to **finish one part**, perhaps the castle door, and **save** his game. When time is up, he switches off. Next time, he can carry on from where he saved. Finding a good place to stop makes switching off much easier, and it is why the five-minute warning is part of the plan.
:::
:::

::: quiz
The timer says "time is up", but you are in the middle of a cartoon. What is the best thing to do?
- [ ] Keep watching and hope nobody notices.
- [ ] Start another cartoon straight away.
- [x] Switch off, and finish the cartoon another day, or ask for a "five minutes left" warning next time.
::: solution
When time is up, we switch off. If stopping in the middle feels hard, use the five-minute warning next time to choose a cartoon short enough to finish, or a good place to stop.
:::
:::

## Screens and sleep {#sec-sleep}

The bright light from a screen can trick your brain into thinking it is still daytime. And an exciting game or video can make it hard to calm down. So screens just before bed can make it harder to fall asleep.

That is why many families have a rule: **screens off for a while before bed**, and devices stay out of the bedroom at night, charging somewhere else. A story, a bath or a chat is a much better way to get ready for sleep.

::: example A bedtime plan {#ex-bedtime}
Kai goes to bed at 7 o'clock. His family switches screens off one hour before bed. What time do screens go off? What could Kai do in that hour?

::: solution
Screens go off at **6 o'clock**, one hour before 7. In that hour Kai could have a bath, put on his pyjamas, brush his teeth, and read a story with a grown-up. All of these help his body get ready for sleep.
:::
:::

::: intuition For the grown-up
Children copy what we do far more than what we say, so the most effective step is often our own: phones away at meals, screens off before bed for everyone, and saying out loud "I'm going to stop now, my time's up." Agreeing the length of screen time before it starts, using a visible timer, giving a five-minute warning and having the next activity ready makes transitions much calmer than switching off without warning. The kind of screen time matters as well as the amount: making, learning and talking to family together are different from watching video after video alone. [[digital-citizenship/healthy-tech-habits]] returns to this at ages 7–11, including how autoplay is designed to keep people watching.
:::

::: history
In 1989 the United Nations agreed the **Convention on the Rights of the Child**, a list of rights that every child in the world should have. One of them, Article 31, says that every child has the right to **rest, to have free time and to play**. In 2021 the United Nations explained that children's rights apply online too. So play, rest and time with others are not just nice extras: they are things every child has a right to, on screens and off them.
:::

## Try it yourself

**My balanced day.** Draw a big circle on paper, like a clock. With a grown-up, colour in the parts of your day: sleep, school or nursery, playing, meals, stories and screens. Which part is biggest? Is there room for everything?

**Off-screen jar.** Write things to do without a screen on small pieces of paper: "build a den", "dance to a song", "draw a monster", "play catch", "help make lunch". Put them in a jar. When screen time is up, pick one out and do it.

**Timer practice.** Next time you use a tablet, try the timer plan ([[#alg-timer]]) from start to end. How did stopping feel?

## Where this leads

This is the last lesson of the course. You now know what being online means, what to keep private, who to tell, how to be kind, how to check what is true, and how to keep screens in balance. In [[digital-citizenship]], for ages 7–11, you build on all of these. [[digital-citizenship/healthy-tech-habits]] looks again at screen time, sleep and the tricks some apps use to keep us watching.

::: summary
- **Screen time** is time spent looking at any screen.
- Screens are fun, and so are sleeping, moving, playing, reading and being with people. We need all of them.
- A **balanced day** has plenty of sleep, moving and people, and screen time that fits around them.
- **Stopping** is the hardest part: agree a time before you start, set a timer, use the five-minute warning, and switch off when time is up.
- "Just one more" is never the last one.
- Screens off for a while before bed helps you sleep well.
:::

## Exercises

::: exercise Screen or not? {level=1}
Which of these are screen time? (a) watching a cartoon on the television; (b) riding a scooter; (c) a video call with Grandpa; (d) reading a paper book.

::: solution
**(a)** and **(c)** are screen time. (b) and (d) do not use a screen.
:::
:::

::: exercise Off-screen fun {level=1}
Name four things you enjoy doing without a screen.

::: solution
Any four, for example: playing football, building with blocks, drawing, playing dress-up, reading, swimming, baking with a grown-up, playing with a pet. Ask your child which one they would most like to do this week.
:::
:::

::: exercise A whole day {level=1 check="24"}
How many hours are there in a whole day, from one morning to the same time the next morning? (Enter the number.)

::: solution
**24** hours. Priya's activities in [[#ex-priya]] added up to exactly 24: everything in a day has to fit into those 24 hours, so more time for one thing means less time for the others.
:::
:::

::: exercise The timer plan {level=2}
Say the five steps of the timer plan in order.

::: solution
1. Agree how long before you start. 2. Set a timer. 3. At "five minutes left", find a good place to stop. 4. When time is up, switch off and put the device away. 5. Do something different.
:::
:::

::: exercise Hours without screens {level=2 check="13"}
In Priya's day, add up the hours that were **not** sleep and **not** screens: school 6, playing outside 2, meals 1½, getting ready and travelling 2, stories and reading 1½. How many hours is that? (Enter the number.)

::: solution
6 + 2 + 1½ + 2 + 1½ = 13 hours. Put the two halves together first: 1½ + 1½ = 3; then 6 + 2 + 2 + 3 = 13. Priya spent 13 hours awake without screens, and 1 hour with them.
:::
:::

::: exercise Which arrow? {level=2}
In the tablet machine, the tablet is in the "time is up" state. Which button moves it, and where to?

::: solution
Only **"switch off"**, which moves it to **off**. There is no arrow from "time is up" back to "on": when time is up, the next step is switching off.
:::
:::

::: exercise Bedtime {level=3}
Ella goes to bed at 8 o'clock. Her family switches screens off one hour before bed. What time do screens go off? Name two things Ella could do instead.

::: solution
Screens go off at **7 o'clock**. Instead, Ella could have a bath, read a book, listen to a story, do a jigsaw, or talk about her day with a grown-up. Calm, screen-free things help her body get ready for sleep.
:::
:::

::: exercise A family screen plan {level=3}
Away from the screen, with your family. Make a simple screen plan together: when screens are used, for how long, where devices sleep at night, and what everyone does when time is up. Put it on the fridge. After a week, talk about how it went.

::: solution
For the grown-up: keep it short and positive, and make it a plan for the **whole family**, not just the child. For example: "Screens after school for one cartoon or one game time. Five-minute warning. No screens at meals. Screens off an hour before bed. Devices charge in the kitchen overnight. When time is up we pick from the off-screen jar." Children keep rules they helped to make far more willingly than rules handed down, and reviewing it after a week shows them that the rules serve the family, not the other way round.
:::
:::
