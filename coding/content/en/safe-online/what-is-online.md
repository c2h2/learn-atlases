Mia's grandma lives a long way away, in another town. It takes a whole day to get there on the train. But every Sunday, Mia sees her grandma's face on a tablet. Mia waves, and Grandma waves back. Mia shows her a new drawing, and Grandma says, "What a beautiful dragon!"

How can Grandma see Mia's drawing when she is so far away? The tablet in Mia's house and the tablet in Grandma's house are **joined together**. Pictures and sounds travel from one to the other, very fast. When a tablet is joined up like this, we say it is **online**.

In this lesson we find out what online means, what people do online, and the most important thing to remember about it: there are **real people** on the other side of the screen.

## What does online mean? {#sec-online}

A **device** is a machine with a computer inside that we can use, such as a tablet, a phone, a laptop or a games console. You met lots of devices in [[computers-around-us/what-is-a-computer]].

Most devices can be joined to other devices far away. All over the world, millions and millions of computers are joined together into one enormous network.

::: definition The internet {#def-internet}
The **internet** is all the computers in the world that are joined together so that they can send messages, pictures and sounds to each other.
:::

::: definition Online {#def-online}
A device is **online** when it is joined to the internet. When it is not joined, it is **offline**.
:::

How does a tablet join the internet? There are no wires coming out of it. In many homes there is a small box called a **router**. The router is joined to the internet by a cable. The tablet talks to the router through the air, using invisible radio waves called **Wi-Fi**. A phone can also go online through the same kind of masts that carry its phone calls.

You cannot see the internet, but you can see what it does. Here is a game to feel how it works.

::: algorithm The message chain game {#alg-chain}
1. Stand in a line with your family or friends, a little apart.
2. The first person whispers a short message to the next person: "Grandma likes dragons."
3. Each person passes the message on to the next one, until it reaches the end.
4. The last person says the message out loud.
:::

The internet passes messages along a chain in a similar way, from computer to computer, until they reach the right place. Computers are very careful, so the message almost always arrives exactly right. (People playing the game are not always so careful! Did your message change on the way?)

::: intuition For the grown-up
At this age the aim is a simple, true picture: devices are joined together, and things travel between them. Children often think the video "lives" inside the tablet; explaining that most of it comes from another computer far away helps later, when they learn that what they share also leaves their device. The detail of packets, routers and addresses comes in [[how-the-internet-works]] at ages 7–11.
:::

## What do people do online? {#sec-do}

People go online to do all sorts of things. Here are four big ones.

- **Watch and listen:** videos, cartoons, songs and stories.
- **Play:** games, sometimes with other people.
- **Talk:** video calls, messages and emails to family and friends.
- **Find things out:** what the weather will be, how tall a giraffe is, when the library opens.

Grown-ups do many more things online too: they buy food, pay for things, read the news and do their work.

::: example Mia's online week {#ex-week}
Here are some things Mia did this week. Which ones were online?

1. She video-called Grandma.
2. She painted a picture with real paints.
3. She watched a cartoon that came from the internet.
4. She played hopscotch in the playground.
5. She and her dad looked up how far away the Moon is.

::: solution
Numbers **1**, **3** and **5** were online. Each one needed a device joined to the internet: the call travelled to Grandma's tablet, the cartoon came from a computer far away, and the answer about the Moon came from a website. Painting and hopscotch did not need a device at all.
:::
:::

::: example Talk, watch, play or find out? {#ex-kinds}
Which kind of online thing is each of these: talk, watch, play or find out?

1. sending a picture to Uncle Joe;
2. a quiz game with a friend in another house;
3. looking up what pandas eat;
4. a video of a song about the planets.

::: solution
1. **Talk**: it is a message to a person.
2. **Play**: it is a game (and there is a real person playing too, in the other house).
3. **Find out**: we are looking for information.
4. **Watch** (and listen).

Some things are more than one kind: the song about the planets is something to watch, but you also find out about the planets.
:::
:::

## Online or offline? {#sec-switch}

A device is not online all the time. If the router is switched off, or the tablet is taken too far away from it, the tablet goes offline. You can also switch Wi-Fi off yourself.

::: widget fsm
states: Offline=offline; Online=online
start: Offline
transitions: Offline,join Wi-Fi,Online; Online,Wi-Fi off,Offline; Online,too far from router,Offline
caption: A tablet can be in one of two states: offline or online. The coloured circle shows the state it is in now. Press "join Wi-Fi" to go online. Then find two different ways to go offline again. Is there a button that takes the tablet online when it is already online?
:::

Some things on a tablet work offline, and some do not. A drawing app or a calculator works offline, because everything it needs is inside the tablet. A video call does not, because it has to reach another device far away.

So "using a screen" and "being online" are not the same thing. The picture below sorts some things into two hoops.

::: widget venn
sets: 2
labels: Uses a screen; Uses the internet
expr: Uses a screen & Uses the internet
caption: The shaded middle is for things that use a screen and the internet, like a video call with Grandma. A drawing app with Wi-Fi switched off goes only in the screen hoop. A talking speaker that plays songs from the internet goes only in the internet hoop, because it has no screen. Painting with real paints goes outside both hoops. Type Uses the internet into the box: which things are shaded now?
:::

::: example Which hoop? {#ex-hoops}
Where does each of these go in the picture above?

1. watching a cartoon that comes from the internet;
2. playing a counting game that is saved on the tablet, with Wi-Fi switched off;
3. reading a paper book.

::: solution
1. In the **middle**: it uses a screen and the internet.
2. In the **screen hoop only**: it uses the screen, but the tablet is offline, so it does not use the internet.
3. **Outside both hoops**: a paper book needs neither a screen nor the internet.
:::
:::

::: quiz
Ben's tablet says "No internet connection". What does that mean?
- [ ] The tablet is broken.
- [x] The tablet is offline: it is not joined to the internet just now.
- [ ] The tablet has no programs on it.
::: solution
"No internet connection" means the tablet is offline. Perhaps Wi-Fi is switched off, or the router is off, or the tablet is too far away from it. Things that work offline, like a drawing app, still work. A grown-up can help to get it online again.
:::
:::

## Real people on the other side {#sec-people}

When Mia talks to Grandma, she can see her face. She can see when Grandma is smiling. But many things online have no face to see: a message, a comment under a video, a player in a game. It is easy to forget that a real person wrote it.

::: theorem Real people are there {#thm-people}
When you talk, message or play with someone online, there is a **real person** on the other side of the screen, with real feelings, just like you.
:::

::: proof
The internet only joins devices together. It does not write messages or play games by itself. Every message was written by someone, and most of the other players in a game are people sitting at their own devices somewhere else. So words you send reach a real person, who can feel happy or sad because of them.
:::

This is why we are kind online, just as we are kind in the playground. You will learn more about it in [[safe-online/being-kind]].

It also means something else. The people you meet online are often people you **do not know**. In the playground you can see who someone is. Online, you cannot always tell. A player called "Happy Penguin" could be a child, a grown-up, or anybody. That is not something to be frightened of. It is just something to remember, so that you keep your private things private ([[safe-online/private-information]]) and ask a grown-up when you are not sure ([[safe-online/telling-a-trusted-adult]]).

::: warning "It's only the computer"
Some children think that the other players in a game, or the people writing comments, are part of the game, like characters in a cartoon. Often they are not: they are real people. Some games do have pretend players run by the computer, and it can be hard to tell which is which. So the safe and kind thing is to treat everyone online as a real person.
:::

::: example Who is on the other side? {#ex-who}
Sam is playing a racing game on his tablet. A message pops up from another car: "good race!" Who wrote it?

::: solution
Probably a **real person**, another player at their own device somewhere else, perhaps far away. Sam cannot see them, so he does not know who they are. He could reply "good race too!", which is kind. He does not need to tell them anything about himself. If he is ever unsure about a message, he can show it to a grown-up.
:::
:::

::: history
The internet started small. On 29 October 1969, at a university in California, a student called **Charley Kline**, working with **Leonard Kleinrock**, tried to send the word LOGIN to a computer at a research institute hundreds of miles away. The computers had only just been joined together. The first two letters, L and O, arrived, and then the system stopped! An hour or so later it worked properly. From that tiny "LO", the network grew and grew into the internet we use today.
:::

## Try it yourself

**Online hunt.** Walk round your home with a grown-up. Find every device that can go online: tablets, phones, laptops, a television, a games console, maybe a talking speaker. Can you find the router? It often has small lights on it.

**Tin can telephone.** With a grown-up, make two small holes in the bottoms of two paper cups and tie them together with a long piece of string. Pull the string tight and talk into one cup while a friend listens with the other. Your voice travels along the string. The internet is like millions of very fast strings joining devices all over the world.

## Where this leads

In the next lessons we learn how to stay safe and kind online: which information to keep private ([[safe-online/private-information]]), who to tell when something worries us ([[safe-online/telling-a-trusted-adult]]), and how to be kind ([[safe-online/being-kind]]). When you are older, [[how-the-internet-works]] shows how messages really travel across the internet, and [[digital-citizenship]] builds on everything in this course.

::: summary
- A **device** is a machine with a computer inside, such as a tablet or a phone.
- The **internet** is all the computers in the world joined together so that they can send things to each other.
- A device is **online** when it is joined to the internet, and **offline** when it is not.
- People go online to watch, play, talk and find things out.
- Using a screen is not always the same as being online.
- There are **real people** on the other side of the screen, with real feelings. Often we do not know who they are.
:::

## Exercises

::: exercise Online or not? {level=1}
Is each of these online or not?

1. a video call with a cousin;
2. building a tower of blocks;
3. watching a cartoon that comes from the internet.

::: solution
1. **Online**: the call travels over the internet to the cousin's device.
2. **Not online**: blocks do not need a device at all.
3. **Online**: the cartoon comes from a computer far away.
:::
:::

::: exercise Say it in your own words {level=1}
What does "online" mean? Tell your grown-up in one sentence.

::: solution
Any answer like "a device is online when it is joined to the internet" or "online means joined to other computers far away" is right. If your child says "online means on a screen", talk about a drawing app that works with Wi-Fi switched off: it is on a screen but not online.
:::
:::

::: exercise Counting online things {level=1 check="3"}
Look at this list: phoning Grandma on a video call, kicking a ball, looking up a recipe, sending a message to a friend, reading a paper comic. How many of them are online? (Enter the number.)

::: solution
**3**: the video call, looking up the recipe and sending the message. Kicking a ball and reading a paper comic do not use the internet.
:::
:::

::: exercise Four kinds {level=2}
Give one example of each thing people do online: watch, play, talk, find out.

::: solution
For example: **watch** a video about whales; **play** a word game with a friend; **talk** on a video call to Grandma; **find out** what time the swimming pool opens. Any sensible examples count. Ask your child which of the four they do most.
:::
:::

::: exercise Going offline {level=2}
Ben's tablet was online, and now it is offline. Give two reasons why that might have happened.

::: solution
Any two of: Wi-Fi was switched off on the tablet; the router was switched off or stopped working; Ben took the tablet too far from the router (for example, to the bottom of the garden); the tablet was put into "aeroplane mode", which switches off Wi-Fi.
:::
:::

::: exercise Is there a person? {level=2}
For each one, say whether a real person is probably on the other side: (a) a message in a game saying "nice house you built!"; (b) the voice telling a story in a video; (c) your grandpa on a video call.

::: solution
(a) **Probably yes**: another player is likely to have typed it. (b) **Yes**: a real person recorded the voice, even though they are not talking to you right now. (c) **Yes**, and this time you know exactly who it is. The safe and kind habit is to treat everyone online as a real person.
:::
:::

::: exercise The screen hoop {level=3}
Think of one thing that goes in each part of the hoops picture: (a) uses a screen and the internet; (b) uses a screen but not the internet; (c) uses the internet but not a screen; (d) neither.

::: solution
For example: (a) a video call; (b) a drawing app with Wi-Fi off, or a calculator; (c) a talking speaker that plays a song from the internet; (d) skipping with a rope. Part (c) is the hardest: talk with your child about devices that are online without a screen, such as a smart speaker or a doorbell that sends a message to a phone.
:::
:::

::: exercise Message chain {level=3}
Away from the screen. Play the message chain game ([[#alg-chain]]) with at least four people. Use a longer message: "Grandma has a red dragon called Pip." Did it arrive exactly right? Why are computers better at passing on messages than people?

::: solution
For the grown-up: with people, a long whispered message often changes on the way, because someone mishears or forgets a word. Computers check each message carefully and send it again if part of it goes wrong, so it almost always arrives exactly as it was sent. That is one reason an online message can travel round the world in less than a second and still arrive word for word.
:::
:::
