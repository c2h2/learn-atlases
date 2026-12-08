In many classrooms there are tablets or laptops that everybody shares. On Monday your class uses them, on Tuesday another class, and next year a whole new class. If everybody looks after them, they keep working for years. If one person drops a tablet, or spills juice on a keyboard, nobody can use it.

Computers are useful and fun, and they are also easy to break and easy to use for too long. In this lesson we learn how to look after devices, how to share them, how to switch them on, off and to sleep, how to keep our bodies comfortable, and what to do when something goes wrong.

## Looking after devices {#sec-care}

Remember, a **device** is a machine such as a tablet, a laptop or a phone. Devices have delicate parts inside: a glass screen that can crack, and tiny parts that stop working if they get wet.

::: theorem Looking after a device {#thm-care}
1. **Carry it with two hands**, and walk.
2. **Keep food and drink away** from it.
3. **Have clean, dry hands** when you use it.
4. **Be gentle**: tap the screen lightly and press keys gently.
5. **Hold the plug**, not the cable, when you plug it in or take it out, and only with a grown-up's say-so.
6. **Put it back** where it lives, ready to charge.
:::

::: proof
Two hands and walking mean you are much less likely to drop it. Crumbs get stuck under keys, and drinks can soak into the parts inside and stop them working for ever. Sticky or wet fingers make the screen dirty and can let water in. Touch screens feel a light touch, so pressing hard does nothing useful and can damage the screen. Pulling a cable can break the wires inside it. And a device that is put back to charge is ready for the next person.
:::

::: example Carrying a tablet {#ex-carry}
Ravi needs to take a tablet from the trolley to his table. How should he do it?

::: solution
He holds it **with both hands**, flat against his body or in front of him, and **walks** to his table. He puts it down gently in the middle of the table, not near the edge, where it could get knocked off.
:::
:::

::: example A spilled drink {#ex-spill}
At home, Ella knocks over a cup of water next to a laptop, and some water goes on the keyboard. What should she do?

::: solution
She should **tell a grown-up straight away**. She should not try to wipe it, shake it or unplug it herself, because water and electricity together are dangerous. The grown-up can switch the laptop off safely and dry it. Telling quickly gives the laptop the best chance of working again, and Ella is not in trouble: accidents happen. This is also why we keep drinks away from devices in the first place!
:::
:::

**Cleaning.** Screens and keyboards get grubby. Never spray water or cleaning spray on them. A grown-up can wipe the screen with a soft, dry cloth, with the device switched off.

## Sharing and taking turns {#sec-share}

When there are not enough devices for everybody, we share. Sharing works best with a fair plan, such as a timer.

::: example Sharing fairly {#ex-share}
Three children have 30 minutes to share one tablet. How long does each child get?

::: solution
We share 30 minutes into 3 equal turns: 10 + 10 + 10 = 30. Each child gets **10 minutes**. A kitchen timer, or a sand timer, helps everyone know when the turn is over. While you wait, you can watch, help and cheer.
:::
:::

When you share a computer with other people, it helps to have your own **account**.

::: definition Logging in and logging off {#def-login}
An **account** is your own space on a computer or a website, with your own files. To **log in** (or **log on**) is to tell the computer who you are, usually with a name and a **password**, so that it opens your account. To **log off** (or **log out**) is to close your account, so that the next person cannot see or change your work.
:::

A **password** is a secret word that proves who you are. Keep it to yourself and your trusted grown-ups: not even your best friend should know it. You will learn much more about passwords in [[safe-online]].

::: warning Always log off
If you walk away without logging off, the next person is still in *your* account. They might change your work, or delete it, without meaning to. When you finish, log off, and then put the device away.
:::

## Off, on and asleep {#sec-states}

A device can be **on**, **off** or **asleep**. When it is asleep, the screen goes dark to save the battery, but the device is not really off: a press of the button wakes it up quickly, with everything just as you left it. Each of these is a **state**, like the states of the microwave in [[computers-around-us/hidden-computers]].

::: widget fsm
states: Off=off; On=on; Sleep=asleep
start: Off
transitions: Off,press power,On; On,leave it,Sleep; Sleep,press power,On; On,shut down,Off
caption: The states of a tablet. Press the buttons and watch which circle is coloured. "leave it" means nobody touches it for a while. Find a way to get from off to asleep. Then try pressing "shut down" while the tablet is asleep: there is no arrow, so you must wake it up first.
:::

::: example Off or asleep? {#ex-asleep}
Start the figure at "off" and press: press power, leave it, press power. Which state is the tablet in? Was anything lost?

::: solution
press power → **on**; leave it → **asleep**; press power → **on** again. Nothing was lost: going to sleep keeps everything just as it was, so the tablet wakes up straight away with your work still there. Switching off is different: work that was not saved is lost, as we saw in [[computers-around-us/saving-and-opening]].
:::
:::

At the end of the day, devices are often shut down properly and put on charge. Always shut down using the device's menu or button, as your grown-up shows you, rather than pulling out the plug.

## Looking after yourself {#sec-yourself}

Using a device well also means looking after **you**.

::: algorithm A comfortable way to use a device {#alg-comfy}
1. Sit back in your chair, with your feet resting on the floor (or on a box or a step if they do not reach).
2. Put the tablet or laptop on the table in front of you, not on your lap with your head bent right down.
3. Keep the screen a comfortable distance away: not right up against your nose.
4. Keep the sound low, especially in headphones.
5. Every so often, take a break: look out of the window at something far away, stand up, stretch and wiggle.
:::

Your eyes, your neck and your back are happier when you change what you are doing. Playing outside, reading a book, building with blocks and talking to people are all important too. Screens are best put away for a while before bedtime, so that your body can get ready to sleep.

## When something goes wrong {#sec-help}

Sometimes a device does not do what you expect. Here is a plan to follow.

::: widget flowchart
nodes: s,start,Start; d1,decision,Is it switched on?; p1,process,Press the power button; d2,decision,Is it working now?; h,process,Put up your hand and ask a grown-up; w,process,Carry on with your work; e,stop,Stop
edges: s>d1; d1>d2,Yes; d1>p1,No; p1>d2; d2>w,Yes; d2>h,No; w>e; h>e
caption: What to do when a device is not working. Put your finger on Start and answer each question in a diamond. Follow the Yes or No arrow. Try it for a tablet whose screen is black because it is asleep, and again for one that is broken.
:::

::: theorem Tell a grown-up {#thm-tell}
If a device is broken, if something on the screen worries or upsets you, or if a message asks for your name, your password or where you live, **stop and tell a trusted grown-up**.
:::

::: proof
Grown-ups can fix things safely, and they want to know. A message that asks for private information may not be what it seems, and a grown-up can check. And if you see something that makes you feel worried, sad or confused, talking about it with someone you trust helps you feel better. You will **not** be in trouble for telling.
:::

::: example A strange message {#ex-message}
Tom is playing a game on a tablet. A box pops up: "You have won a prize! Type your name and address." What should Tom do?

::: solution
He should **not** type anything. He stops and **tells a grown-up**. Our name and where we live are private information, and a box that pops up like this may be a trick. The grown-up can close it safely. Tom did exactly the right thing.
:::
:::

::: quiz
Your tablet screen suddenly goes black while you are using it. What should you do first?
- [ ] shake it hard
- [x] press the power button once to see if it was asleep, then ask a grown-up if it still does not work
- [ ] hide it so nobody knows
::: solution
A black screen often just means the tablet has gone to sleep, and one press wakes it up. If that does not work, ask a grown-up. Shaking can break it, and hiding it means nobody can help.
:::
:::

::: intuition For the grown-up
Children copy what they see, so the habits in this lesson stick best when adults show them too: drinks away from the laptop, devices put on charge in one place, a break after a stretch of screen time, and logging off shared accounts. On wellbeing, gentle and practical works better than fearful: talk about how bodies feel after a long time sitting still, agree simple family routines (for example, screens off for a while before bed), and make it easy for children to come to you, by reacting calmly when they report a problem or something they saw. The fact that they told you is the habit you want to grow.
:::

::: history
In 1981 a computer called the **BBC Micro** went on sale in the United Kingdom, made for a television series about computers. It was soon in thousands of schools, where many children used a computer for the first time. Often a whole class shared one or two computers, so taking turns and looking after them carefully were part of computing from the very start.
:::

## Try it yourself

**Device rules poster.** With a grown-up, make a poster of five rules for using devices at home or at school. Draw a picture for each rule: two hands, no drinks, gentle taps, log off, ask for help.

**Stretch break.** Next time you use a tablet or computer, set a timer with a grown-up. When it rings, stand up, stretch up high, touch your toes, look out of the window and count three things you can see far away. Then carry on.

## Where this leads

This is the last lesson of the course. In [[safe-online]] you learn how to keep yourself and your information safe on the internet, and in [[digital-citizenship]] how to be kind and wise online. Older children find out how devices talk to each other in [[how-the-internet-works]] and what is inside them in [[computer-hardware]].

::: summary
- Carry devices with two hands, keep food and drink away, have clean dry hands and be gentle.
- Share fairly and take turns; a timer helps.
- **Log in** to your own account and always **log off** when you finish. Keep your **password** secret.
- A device can be **on**, **off** or **asleep**; asleep saves battery and keeps your work as it was.
- Look after yourself: sit comfortably, keep the sound low, take breaks.
- If something is broken, worrying or asks for private information, **tell a trusted grown-up**. You will not be in trouble.
:::

## Exercises

::: exercise Carrying {level=1}
How should you carry a tablet across the classroom?

::: solution
With **two hands**, walking, not running.
:::
:::

::: exercise Snack time {level=1}
You are hungry and want to eat a biscuit while you use the laptop. What should you do?

::: solution
Move away from the laptop to eat it, or wait until you have finished. Wash or wipe your hands before you use it again. Crumbs can get stuck under the keys.
:::
:::

::: exercise Before you go {level=1}
You have finished using a shared school computer. What two things should you do?

::: solution
**Log off**, so the next person cannot see or change your work, and **put the device back** (or leave it ready for the next person), as your teacher shows you. Saving your work first is a good third thing!
:::
:::

::: exercise Sharing the tablet {level=2 check="5"}
Four children share one tablet for 20 minutes, with equal turns. How many minutes does each child get? (Enter the number.)

::: solution
20 minutes shared into 4 equal turns: 5 + 5 + 5 + 5 = 20. Each child gets **5** minutes.
:::
:::

::: exercise Tablet states {level=2}
Start the tablet figure at "off" and press: press power, leave it, press power, shut down. Which state is it in at the end?

::: solution
press power → on; leave it → asleep; press power → on; shut down → **off**.
:::
:::

::: exercise Good habit or not? {level=2}
Which of these are good habits? (a) Taking a break to stretch. (b) Using a tablet with your nose almost touching the screen. (c) Turning the headphones up as loud as they go. (d) Telling a grown-up when a game asks for your address.

::: solution
**(a)** and **(d)** are good habits. For (b), hold the screen further away and sit up. For (c), keep the sound low, to look after your ears.
:::
:::

::: exercise Follow the help flowchart {level=3}
Use the flowchart in [[#sec-help]]. The tablet is switched on, but the drawing program has frozen and nothing happens when you tap. Which way do you go, and where do you end?

::: solution
"Is it switched on?" **Yes** → "Is it working now?" **No** → "Put up your hand and ask a grown-up" → Stop. A grown-up can close the program or restart the tablet safely.
:::
:::

::: exercise Kind and helpful {level=3}
Away from the screen. Act this out with a grown-up or a toy: your friend has been on the class tablet for a long time and it is your turn. What could you say? What if the timer says your friend still has some time left?

::: solution
For the grown-up: look for kind, clear words, such as "Please can I have my turn now? The timer has finished." If the timer still has time on it, the fair answer is to wait, perhaps watching and helping. If there is a real disagreement, the right move is to ask a grown-up to help, rather than grabbing the device. Praise your child for using words and for waiting.
:::
:::
