Sam sits down after tea to watch "just one" video about a funny cat. When it ends, another starts by itself: a dog on a skateboard. Then a compilation of animals falling over. Then a video about how skateboards are made. When his dad calls him for bed, Sam looks up, surprised. It's dark outside. Where did the evening go?

This happens to almost everybody, grown-ups included. It isn't because Sam has no willpower. Many apps are **designed** to make it easy to keep going and hard to stop, and they are very good at it. Phones, tablets, games and videos are some of the best things in our lives: we learn, play, make things and talk to people we love with them. But like sweets, sunshine or football, they are best as **part** of a day that also has room for sleep, moving about, friends, family and quiet.

In this chapter we look at how technology affects our **sleep**, our **mood** and our **attention**, how some designs try to keep us watching, and how to plan a balanced day, with ourselves in charge of the screen, not the other way round.

## Screens and sleep {#sec-sleep}

Sleep is when your body grows and repairs itself, and when your brain sorts out and stores what you learned during the day. Without enough of it, people find it harder to concentrate, to remember, to stay calm and even to fight off colds.

::: definition How much sleep children need {#def-sleep}
Sleep experts recommend that children aged **6 to 12** get **9 to 12 hours** of sleep every night, and teenagers aged 13 to 18 get 8 to 10 hours.
:::

Screens can get in the way of sleep in several ways. Exciting games and videos keep our brains busy, so it is harder to drift off. Bright screens close to our faces can make us feel more awake. "One more level" pushes bedtime later. And a phone or tablet in the bedroom can wake us with messages in the night, or tempt us to check it.

::: example Working out a bedtime {#ex-bedtime}
Kofi has to get up at 7:00 on school days. He wants at least 10 hours of sleep, and his family's rule is "screens off one hour before bed". What time should he go to bed, and when should screens go off?

::: solution
Count back 10 hours from 7:00: 7:00 back to midnight is 7 hours, and 3 more hours back takes us to **21:00** (9 pm). So he should be asleep by about 21:00, which means getting into bed a little before.

Screens go off one hour before bed: **20:00** (8 pm).

If Kofi is still on a screen at 21:00, he loses sleep he needs, and tomorrow at school he'll feel it.
:::
:::

::: widget plot
f: 31 - x
x: 19, 23.5
y: 7, 13
hlines: 9; 12
points: 20,11; 21,10; 22,9
labels: \text{hours of sleep if you wake at 7:00}
caption: Hours of sleep (up the side) against bedtime on a 24-hour clock (along the bottom; 21.5 means 21:30), for someone who wakes at 7:00. The two flat lines mark 9 and 12 hours, the range recommended for ages 6 to 12. Find where the sloping line crosses the 9-hour line: that is the latest bedtime that still gives 9 hours. Each hour later at night is an hour less sleep.
:::

::: intuition For the grown-up
Many families find that the single most helpful habit is to **charge phones and tablets outside the bedroom** overnight, grown-ups' included. It removes the temptation to check, and the messages that arrive at night. Children copy what they see: if the adults put their phones away at meals and before bed, the children will find it much easier to do the same.
:::

## How we feel and how we focus {#sec-mood}

Technology can make us feel great: laughing at a video with a friend, finishing a hard level, a video call with a cousin. It can also, sometimes, make us feel worse, and it helps to notice when that happens.

- **Comparing.** People mostly post their **best** moments: the holiday, the goal, the perfect drawing. Scrolling through other people's best moments can make our ordinary day feel dull, even though their days are ordinary too.
- **Feeling left out.** Seeing photos of a party or a game you weren't part of can hurt.
- **Feeling tired or grumpy** after a long time on a screen, especially playing a game you didn't want to stop.

A good habit is to **notice how you feel** after using an app. If you usually feel happier, great. If you often feel worse, that is worth talking about with a trusted adult, and maybe doing less of.

Our **attention** is affected too. Every time a phone buzzes with a **notification** (a message, a like, a reminder from a game), it pulls our attention away from what we were doing, and it takes a while to get back into it.

::: example Homework and notifications {#ex-notifications}
Leo does his homework on a tablet. During 40 minutes of homework, 12 notifications arrive from games and chats, and he looks at each one. He finds it hard to finish. What could he change?

::: solution
Twelve notifications in 40 minutes is one every few minutes, so he is never able to concentrate for long. Every time he looks, he has to find his place and remember what he was thinking.

Leo could:

1. **Turn off notifications** (or use a "do not disturb" or "focus" setting) while he does homework, with a grown-up's help if needed;
2. **close** the game and chat apps, or put the phone in another room;
3. check messages **afterwards**, as a reward for finishing.

The messages will still be there in 40 minutes. Most notifications are not urgent, even though the buzz makes them feel that way.
:::
:::

## Designs that keep us watching {#sec-design}

Many apps make money when people spend **more time** in them, for example by showing adverts. So the people who design them think carefully about how to keep you there. Knowing their tricks helps you stay in charge.

::: definition Designs that keep us watching {#def-hooks}
Some common designs that make it easy to keep going and hard to stop:

- **Autoplay**: when a video ends, the next one starts by itself after a few seconds.
- **Endless scroll**: a page that never ends; more posts appear as you scroll down.
- **Streaks**: rewards for using an app every day, and a feeling of losing something if you miss a day.
- **Surprise rewards**: a prize, a like or a loot box that might come at any moment, which keeps us checking.
- **Notifications**: messages that pull us back into the app.
:::

None of these is evil on its own, and some are handy. But notice what they have in common: they **remove the natural stopping points**. A book has a last page; a TV programme used to have an end. Autoplay and endless scroll never do. Here is autoplay as a state machine:

::: widget fsm
states: Watching=watching; Countdown=countdown; Stopped=stopped
start: Watching
accept: Stopped
transitions: Watching,end,Countdown; Countdown,timer,Watching; Countdown,stop,Stopped; Watching,stop,Stopped; Stopped,play,Watching
caption: Autoplay as a state machine. Press "end" (a video finishes) and "timer" (the countdown runs out) again and again: the machine goes round the loop between watching and the countdown for ever. Now look for the arrows into "stopped": the only way to get there is the "stop" button, pressed by you. The design has no end of its own.
:::

::: example Just one video {#ex-autoplay}
At 19:00 Sam starts a video that lasts 8 minutes. Autoplay keeps going, and every video is about 8 minutes long. His bedtime is 20:00, and screens should go off at 19:30. How many videos has he watched by 19:48, and what could he have done differently?

::: solution
Each video takes 8 minutes: $48 \div 8 = 6$ videos by 19:48, from the "just one" he planned. He is already 18 minutes past his screens-off time.

Sam could have:

1. decided **before** starting how many videos he would watch (say, 2), and stopped after them;
2. turned **autoplay off** in the settings, so each video stops at the end and he has to choose to start another;
3. set a **timer** for 19:30 on a clock or another device.

The trick is to make a stopping point **before** you start, because the app won't make one for you.
:::
:::

::: theorem Decide when to stop before you start {#thm-stop}
Before you start watching, scrolling or playing, decide **when** you will stop (a time, or a number of videos, levels or games), and make the stopping point easy to notice.
:::

::: proof
Designs such as autoplay and endless scroll take away the natural end ([[#def-hooks]]), so there is never a moment when the app suggests stopping. And once we are enjoying something, it is much harder to decide to stop than it was before we began. Deciding beforehand, while it's easy, and adding a signal (a timer, the end of a planned number), puts a stopping point back where the design took it away.
:::

This is exactly a **loop with an end condition**, like the loops we write in programs. Compare it with the autoplay machine, which loops for ever:

::: widget flowchart
nodes: s,start,Start watching; d,decision,Watched fewer than my plan? | videos < plan; w,process,Watch one video | videos = videos + 1; o,process,Switch off and do something else | done = 1; e,stop,Stop
edges: s>d; d>w,Yes; d>o,No; w>d
vars: videos = 0; plan = 2
caption: A plan with a stopping point, as a flowchart. Step through it and watch videos go up by one each time round the loop. When it reaches plan (2), the diamond answers No and the loop ends at "Switch off and do something else". Change plan in your head to 3: how many times does the loop go round? Unlike autoplay, this loop always ends.
:::

::: warning "Just one more"
"Just one more video", "just one more level", "just five more minutes": almost everyone says it, and it is rarely just one more. Each time, the next one is only a small step, so it never feels like a big decision. But many small steps add up to a big one, like Sam's six videos.

It also isn't a matter of being weak. The designs are made by clever people whose job is to keep you watching. That is why setting the stopping point **before** you start, and making it easy to notice, works so much better than trying to stop by willpower in the middle.
:::

## Planning a balanced day {#sec-balance}

There's no single "right" number of hours for screen time, and how a screen is used matters as much as how long: making a Scratch game, video-calling Grandma and scrolling through videos are very different. A better question is: **is there room in my day for everything else I need?**

Here is what a healthy day needs room for:

- **sleep**: 9 to 12 hours ([[#def-sleep]]);
- **moving about**: health experts recommend that children and teenagers are active for an average of at least **60 minutes a day**: running, playing outside, cycling, sport, dancing;
- **school and learning**, including homework and reading;
- **people**: time with friends and family, face to face, including meals together;
- **fun and rest**, which can include screens, but also drawing, building, music and simply doing nothing for a while.

::: algorithm Planning a balanced day {#alg-balance}
1. Start with **sleep**: work out your bedtime from your wake-up time ([[#ex-bedtime]]).
2. Put in the **fixed** things: school, meals, travel, clubs.
3. Make sure there is time for **moving about** (about an hour) and for **people**.
4. Add **homework and reading**.
5. Now see how much time is **left**, and decide how much of it is for screens, and **when** (not in the hour before bed).
6. Agree the plan with your family, and look at it again after a week. Did it work? What would you change?
:::

::: example Lily's Saturday {#ex-saturday}
Lily plans her Saturday. She wants 10 hours of sleep. Her other plans are: swimming lesson and travel, 2 hours; meals with her family, 2 hours; playing in the park with friends, 2 hours; reading and drawing, 2 hours; helping at home, 1 hour. How much time is left in the 24 hours, and how might she use it?

::: solution
Add up the planned time: $10 + 2 + 2 + 2 + 2 + 1 = 19$ hours. That leaves $24 - 19 = 5$ hours.

Lily might spend some of that on screens, for example an hour of her favourite game in the afternoon and a film with her family, and keep the rest free for whatever comes up. Her plan already includes lots of moving about (swimming and the park), people (meals and friends) and sleep, so screen time in the free hours is a fun part of a balanced day, not something that pushes anything out.
:::
:::

::: quiz
Which habit helps **sleep** the most?
- [ ] Watching videos in bed until you feel sleepy
- [x] Switching screens off an hour before bed and charging the tablet outside the bedroom
- [ ] Turning the screen brightness up so your eyes don't get tired
::: solution
Switching off before bed gives your brain time to calm down, and keeping the tablet out of the bedroom removes the temptation to check it and the messages that arrive at night. Watching videos in bed keeps the brain busy and pushes bedtime later.
:::
:::

::: history
Many of the designs in this chapter are quite new. In **2006**, a designer called **Aza Raskin** invented **infinite scroll**, so that people would no longer have to click to see the next page of results. It quickly spread to many apps. Years later, he spoke publicly about how it was being used to keep people scrolling far longer than they meant to, and he and others began to argue that technology should be designed to respect people's time. Since then, many phones have added tools that help people see how long they spend in each app and set their own limits.
:::

## Try it yourself

**Screen diary.** For three days, with a grown-up, write down when you use screens, for what, and how you felt afterwards: 🙂, 😐 or 🙁. Do you notice a pattern?

**Turn off autoplay.** With a grown-up, find the autoplay setting in an app you use, and turn it off for a week. Did you watch more or fewer videos?

**Family plan.** Make a balanced-day plan for a school day and a weekend day. Agree together some family rules, such as "no phones at meals" or "devices charge in the kitchen overnight", that **everyone**, grown-ups too, will follow.

## Where this leads

This chapter finishes the course. Being a good digital citizen means looking after your [[digital-citizenship/digital-footprint]], your accounts, your privacy, other people, your creative work, and yourself. When you are older, [[computing-and-society/ethics-of-technology]] asks how technology **should** be designed, and who is responsible when it harms people, and [[computing-and-society/ai-in-society]] looks at how recommendation systems decide what we see next.

::: summary
- Children aged 6 to 12 need **9 to 12 hours** of sleep. Work out your bedtime from your wake-up time, switch screens off an hour before bed, and charge devices outside the bedroom.
- Screens can affect **mood** (comparing, feeling left out) and **attention** (notifications). Notice how apps make you feel, and turn off notifications while you concentrate.
- Some designs, such as **autoplay**, **endless scroll**, **streaks** and **surprise rewards**, remove natural stopping points to keep us watching.
- **Decide when to stop before you start**, and make the stopping point easy to notice: a timer, or a planned number of videos.
- Plan a **balanced day** with room for sleep, about an hour of moving about, school, people, and fun, which can include screens.
:::

## Exercises

::: exercise How much sleep? {level=1}
How many hours of sleep do experts recommend for children aged 6 to 12?

::: solution
**9 to 12 hours** a night.
:::
:::

::: exercise Name the design {level=1}
Which design is described? "When a video finishes, the next one starts by itself after a short countdown."

::: solution
**Autoplay**. It removes the natural stopping point at the end of a video, so it is easy to keep watching.
:::
:::

::: exercise Ella's bedtime {level=1 check="9.5"}
Ella goes to sleep at 21:30 and wakes up at 7:00. How many hours of sleep does she get? (Enter the number of hours, as a decimal if needed.)

::: solution
From 21:30 to midnight is $2\tfrac12$ hours, and from midnight to 7:00 is 7 hours: $2.5 + 7 = $ **9.5** hours. That is inside the recommended 9 to 12 hours, but only just.
:::
:::

::: exercise What's left? {level=2 check="2"}
On a school day, Ben plans 10 hours of sleep, 7 hours for school and travel, 1.5 hours for meals, 1.5 hours playing outside, 1 hour of homework and reading, and 1 hour with his family. How many hours of the 24 are left? (Enter the number.)

::: solution
$10 + 7 + 1.5 + 1.5 + 1 + 1 = 22$ hours planned, so $24 - 22 = $ **2** hours are left: time for some screen time, or anything else he likes.
:::
:::

::: exercise A stopping point {level=2}
Amira loves a game where each level takes about 10 minutes. She has 30 minutes before tea. Describe a stopping point she could set before she starts, and explain why it works better than deciding "I'll stop when it feels right".

::: solution
She could decide: "**3 levels**, then stop", or set a **timer for 30 minutes**. Deciding before she starts is easier, because she isn't yet in the middle of a level she wants to finish. The game won't suggest stopping (there is always another level), so "when it feels right" may never come. A timer or a number gives her a clear signal.
:::
:::

::: exercise The streak {level=2}
A language-learning app gives Kofi a "streak" for every day in a row he practises, and sends a message at 20:45: "Don't lose your 30-day streak!" Is the streak helpful or not? What could Kofi do?

::: solution
It can be **both**. The streak may help Kofi practise every day, which is good for learning. But it also uses the fear of losing something to pull him onto a screen, and a reminder at 20:45 pulls him onto it right before bed.

Kofi could practise **earlier** in the day, as part of his plan, and change the reminder time (or turn the reminder off). And he can remember that missing one day doesn't undo what he has learned: the learning matters, not the number.
:::
:::

::: exercise Autoplay arithmetic {level=3 check="12"}
Videos on a channel last 5 minutes each, and autoplay is on. Noah starts watching at 19:00 and doesn't stop until 20:00. How many videos has he watched? (Enter the number.) How could the evening have gone differently?

::: solution
60 minutes $\div$ 5 minutes per video $= $ **12** videos (ignoring the few seconds of countdown). He probably meant to watch one or two.

He could have decided on a number of videos before starting (a stopping point), turned autoplay off so that each video needed his own choice to start the next, or set a timer. Then the hour might have had a couple of videos and also time to read, play or get ready for bed.
:::
:::

::: exercise Design a kinder app {level=3}
You are designing a video app for children aged 8 to 11 that helps them keep a healthy balance. Describe **three** features you would include, and say which problem from this chapter each one solves.

::: solution
One good design:

1. **Autoplay off by default**, with a "you've watched 3 videos, want a break?" screen. This puts back the **natural stopping point** that autoplay removes.
2. **Bedtime mode**: from a time the family chooses, the app shows only a goodnight screen. This protects **sleep**.
3. **No notifications** unless the child or a grown-up turns them on, and never at night. This protects **attention** and stops the app pulling children back.

Other good ideas: a simple screen showing how long you've watched today (helps children **notice** their habits); no streaks or surprise rewards (removes designs that keep people **checking**); a "made something" section that encourages creating rather than only watching. The principle is to design the app so that the healthy choice is the easy one.
:::
:::
