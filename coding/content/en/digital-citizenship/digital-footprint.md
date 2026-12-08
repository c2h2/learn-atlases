After a walk on a sandy beach, Amira turns round and sees a long line of footprints behind her. Anyone who comes along can tell that somebody walked here, which way they went, and roughly how big their feet are. If she walks in soft mud instead, the prints might still be there next week.

Using the internet leaves footprints too. Every message we send, every photo we share, every comment, every search and every game we play adds a little to a trail of information about us. Most of the trail is harmless, and a lot of it is something to be proud of: a drawing we shared, a kind comment, a project we made. But unlike footprints in sand, the online trail does not get washed away by the next wave. It can last for years, and it can travel much further than we expected.

In this chapter we find out what this trail is made of, why it can last and spread, and how to make good choices about what we add to it. None of this is a reason to be scared of going online. It is a reason to **think before we post**, in the same way we think before we say something in front of the whole class.

## What is a digital footprint? {#sec-footprint}

In [[safe-online/what-is-online]] we learned that being online means a device is joined to the internet, and that there are real people on the other side of the screen. Whenever we do something online, a computer somewhere keeps a record of it. Put all those records together and you get a picture of what someone does online.

::: definition Digital footprint {#def-footprint}
Your **digital footprint** is all the information about you that is online or stored by computers because of things you, or other people, have done on the internet: what you post, share, write, search for, watch, play and buy, and what others post about you.
:::

There are two kinds of footprint, and it helps to tell them apart.

::: definition Active and passive footprints {#def-active-passive}
Your **active footprint** is the information you choose to put online: the messages you send, the photos and videos you share, the comments you write, your username and profile picture.

Your **passive footprint** is the information collected about you without you deliberately sharing it: which websites and videos you visited, what you searched for, how long you played a game, and sometimes roughly where you were. Apps and websites record this automatically.
:::

You can see your active footprint, because you made it. The passive footprint is harder to see, because it is collected quietly in the background. That does not mean anything bad is happening: a video site remembers what you watched so that it can suggest something similar, and a game remembers your level so that you can carry on tomorrow. But it does mean that more is recorded than we might think. We will look at what apps collect, and how to control it, in [[digital-citizenship/privacy-and-sharing]].

::: example Active or passive? {#ex-active-passive}
Kofi spends a Saturday afternoon online. Sort each thing into his active or passive footprint.

1. He posts a photo of the model volcano he made for a school project.
2. A video site records that he watched three videos about volcanoes.
3. He writes "Great idea!" under his friend's drawing.
4. His tablet records that he used the drawing app for 40 minutes.
5. He changes his game username to "VolcanoKing".

::: solution
- **Active** (Kofi chose to put it online): 1, the photo; 3, the comment; 5, the username.
- **Passive** (recorded without him deliberately sharing it): 2, the videos he watched; 4, the time in the drawing app.

A useful question to ask is: "Did I decide to show this to someone?" If yes, it is active. If it was recorded just because I used the app, it is passive.
:::
:::

There is one more part of your footprint that is easy to forget: things **other people** post about you. If your aunt shares a photo of your birthday party, or a friend mentions you in a comment, that becomes part of your footprint too, even though you did not post it. It works the other way round as well: what you post about your friends becomes part of *their* footprints. That is one reason why, in [[digital-citizenship/privacy-and-sharing]], we will practise asking before sharing a photo of someone else.

::: quiz
Which of these is part of your **passive** digital footprint?
- [ ] A poem you typed into a class blog
- [ ] A photo of your cat you sent to your cousin
- [x] A list, kept by a website, of the pages you visited
- [ ] Your profile picture in a game
::: solution
The list of pages you visited is collected automatically while you use the website: you did not choose to share it, so it is **passive**. The poem, the photo and the profile picture are all things you deliberately put online, so they are part of your **active** footprint.
:::
:::

## Footprints last and spread {#sec-last}

Why does a digital footprint matter more than a footprint in sand? Because of two things that computers are very good at: **copying** and **remembering**.

When you put a photo online, it is not one photo in one place. The app stores a copy on its computers (often more than one copy, in case one breaks). Your friend's phone downloads a copy to show it. If your friend takes a screenshot, that is another copy, and they can send it to anyone they like. Copying a picture takes a computer a tiny fraction of a second and costs almost nothing, so copies multiply quickly.

::: theorem Online information can last and spread {#thm-last-spread}
Once something is shared online, it can be **copied** and **passed on** by other people, and it can be **kept** for a long time. So we cannot be sure who will see it, or for how long.
:::

::: proof
Every time something is shared, the person who receives it has their own copy, which they can save, screenshot or forward to others, and each of those people can do the same. The person who first posted it does not control any of these copies. Apps and websites also keep their own copies on their computers, and some websites save copies of old pages on purpose. So even if the first post is deleted, copies may remain somewhere else.
:::

This does not mean that everything you post will spread to the whole world. Most posts are seen by a few people and then forgotten. The rule says something more careful: **once it is out, you no longer get to decide**. Let us see how quickly a post can travel.

::: example Following a shared photo {#ex-spread}
Lily sends a funny photo to three friends: Ben, Kofi and Amira. Ben forwards it to two people, Kofi to two people and Amira to one. Some of those people forward it again. How many people end up seeing it?

::: solution
Look at the figure below, which shows who sent the photo to whom. Count the people in rounds:

| round | who receives the photo | new people |
|---|---|---|
| 1 | Ben, Kofi, Amira | 3 |
| 2 | Sam, Ruby, Noah, Ella, Jay | 5 |
| 3 | Max, Zoe, Omar, Priya | 4 |

Altogether $3 + 5 + 4 = 12$ people have seen the photo. Lily only sent it to **three**. She does not know Max, Zoe, Omar or Priya, and she had no say in whether they saw it.
:::
:::

::: widget graph
nodes: Lily@3,3; Ben@1,2; Kofi@3,2; Amira@5,2; Sam@0,1; Ruby@1,1; Noah@2.5,1; Ella@3.5,1; Jay@5,1; Max@1,0; Zoe@3.5,0; Omar@4.5,0; Priya@5.5,0
edges: Lily>Ben; Lily>Kofi; Lily>Amira; Ben>Sam; Ben>Ruby; Kofi>Noah; Kofi>Ella; Amira>Jay; Ruby>Max; Ella>Zoe; Jay>Omar; Jay>Priya
algorithm: bfs
start: Lily
caption: Each arrow means "sent the photo to". Step through the search from Lily: it reaches the people in the same rounds as in the example, first the three friends Lily chose, then the people they chose, and so on. Count how many people Lily chose (3) and how many saw the photo in the end (12). Which people did Lily not choose at all?
:::

Now imagine the photo is of somebody else, and it is a photo they would not have wanted shared. Or imagine it is an unkind comment, written in a moment of anger. The same arrows carry it just as quickly. That is the real reason for thinking before posting: not that something terrible will happen, but that once something has gone, we cannot call it back.

::: warning "I deleted it, so it's gone"
Deleting a post removes **your** copy from the place you posted it. It does not remove the screenshots, downloads and forwards that other people already made, and it may take a while to vanish from the app's own computers. The same is true of messages in a "private" chat: the person you sent them to can still copy them. And some apps advertise messages that "disappear" after being viewed, but anyone can take a screenshot or photograph the screen first.

So the safest way to think is: **if I wouldn't be happy for it to be seen by lots of people, for a long time, I won't post it**.
:::

## Little clues add up {#sec-clues}

A single post rarely says much. But a footprint is made of **lots** of posts, and together they can tell a stranger more than any one of them does.

::: example Three harmless posts {#ex-clues}
Over a month, Sam posts three things on a public page:

1. "Can't wait for the swimming gala on Friday!" with a photo in his school jumper, the badge showing.
2. "Walked the dog round Elm Park again" with a photo of the park gate.
3. "Every Tuesday after school I'm at football practice, 4 till 5."

Each post looks harmless. What could someone who reads all three find out?

::: solution
Put together, the posts tell a reader **which school** Sam goes to (from the badge), **roughly where he lives** (he walks his dog in Elm Park, so he probably lives nearby) and **where he will be at a certain time** every week (football on Tuesdays, 4 till 5).

None of these is a secret on its own: his friends know all of them. But on a public page they are visible to people Sam has never met. A better choice would be to keep the page private (seen only by people he knows), to crop the badge out of the photo, and to talk about football without the exact day and time. He can still share his news, just without the clues.
:::
:::

In [[safe-online/private-information]] we sorted information into things that are fine to share and things that stay private, such as your full name, address and school. This example shows why the list matters: private information can leak out a little at a time, in clues, even when we never write the address itself.

## A positive footprint {#sec-positive}

Your digital footprint is not only a list of things to worry about. It is also a record of what you are good at and what you care about. A video of the song your class wrote, a game you made in Scratch and shared, a helpful answer you gave someone on a homework forum, a kind message that cheered up a friend: these are footprints too, and they are worth leaving.

When young people are older, some colleges, clubs and employers look at what can be found about them online. What they hope to see is someone who is curious, kind and makes things. You are already building that footprint now, one post at a time.

::: algorithm Before you post {#alg-before-post}
Before you post, share or send something, stop and ask:

1. **Is it private?** Does it show or tell personal information, such as where I live, my school, my phone number, a password, or where I'll be and when? If yes, don't post it.
2. **Is it kind?** Could it hurt, embarrass or upset someone, including the people in it? If yes, don't post it.
3. **Is it mine to share?** Is it about someone else, or a photo of them? If yes, ask them first (and only post it if they say yes).
4. **Would I be happy for anyone to see it, for years?** Imagine it pinned to the school noticeboard, or read by you in five years' time. If not, don't post it.
5. **If you're not sure**, don't post it yet. Ask a trusted adult.

If it passes every question, go ahead and share it.
:::

Step 5 is the most important step in this whole course. As we practised in [[safe-online/telling-a-trusted-adult]], a trusted adult is there to help you decide, and asking is never a sign that you've done something wrong.

::: widget flowchart
nodes: s,start,I want to post something; a,decision,Is it private? | private == 1; b,decision,Is it kind? | kind == 1; c,decision,Is it mine to share? | mine == 1; d,decision,Happy for anyone to see it for years? | happy == 1; p,process,Post it | posted = 1; n,process,Don't post it - change it or ask a trusted adult | posted = 0; e,stop,Stop
edges: s>a; a>b,No; a>n,Yes; b>c,Yes; b>n,No; c>d,Yes; c>n,No; d>p,Yes; d>n,No; p>e; n>e
vars: private = 0; kind = 1; mine = 1; happy = 1
caption: The steps of the algorithm as a flowchart, set up for Kofi's photo of his volcano: not private, kind, his own, and something he'd be happy for anyone to see. Step through it: every answer leads on, and it ends at "Post it". Now imagine the photo showed his home address on an envelope. Which diamond would send it to "Don't post it"?
:::

::: example Ben and the sleepy photo {#ex-sleepy}
On a school trip, Ben takes a photo of his friend Noah asleep on the coach with his mouth open. It is very funny. Ben wants to post it on the class group chat. Use the algorithm to decide.

::: solution
1. **Private?** It doesn't show an address or a phone number. It might show the school coach, but that's all. So far, so good.
2. **Kind?** Noah might feel embarrassed, especially as he can't see himself. Ben isn't sure.
3. **Mine to share?** No: it's a photo of **Noah**. Ben should ask him first.
4. **Happy for anyone to see it for years?** Noah probably wouldn't be.

The photo fails at step 3 (and maybe step 2). Ben should show Noah the photo and ask. If Noah laughs and says "post it!", that's his choice. If he says no, Ben should delete it. Something that is funny to us can be embarrassing to the person in it, and the class chat has thirty people in it, who can each forward it.
:::
:::

::: example A footprint to be proud of {#ex-proud}
Amira has made a short animation in Scratch about saving the bees. She wants to share it on the Scratch website, where anyone can see it. Run through the algorithm.

::: solution
1. **Private?** The animation has no personal information in it, as long as her username doesn't include her full name and she doesn't put her school or town in the project notes. She checks: her username is "BuzzyBuilder", which is fine.
2. **Kind?** Yes.
3. **Mine to share?** She made all the drawings herself. She used a sound from Scratch's own library, which is there for people to use in their projects. (We will learn about using other people's work in [[digital-citizenship/copyright-and-credit]].)
4. **Happy for anyone to see it for years?** Yes, she is proud of it.

It passes every step, so she shares it. This is a **positive** footprint: something she made, which shows what she cares about.
:::
:::

::: history
The **Internet Archive**, a library founded in 1996 by the American computer engineer **Brewster Kahle**, began saving copies of web pages so that they would not be lost when websites changed or closed. In 2001 it opened the **Wayback Machine**, which lets anyone look at old versions of a web page from years before. It has saved hundreds of billions of pages. It was built to protect history and knowledge, and it does, but it also shows that something put on a public web page may still be findable long after it was changed or removed.
:::

## Try it yourself

**Footprint diary.** For one day, with a grown-up, keep a list of everything you do online: videos watched, games played, messages sent, searches made. Next to each, write A (active) or P (passive). Which list is longer?

**Clue detectives.** A grown-up writes five made-up posts by a made-up child, each with one small clue in it (a team, a street, a time, a pet's name, a school badge). Can you put the clues together? Then rewrite each post so that it still shares the news but without the clue.

**Proud footprints.** Make a list of three things you have made or done that you would be happy to share online, now and in five years. What makes them good to share?

## Where this leads

Next, [[digital-citizenship/strong-passwords]] looks at how to protect the accounts that hold your footprint, and [[digital-citizenship/privacy-and-sharing]] shows how to control who sees what, with privacy settings. When you are older, [[computing-and-society/data-and-privacy]] explains the laws that give people rights over the data that organisations collect about them.

::: summary
- Your **digital footprint** is the trail of information about you online, from what you do and from what other people post about you.
- Your **active footprint** is what you choose to share; your **passive footprint** is collected automatically, such as what you watched or searched for.
- Computers copy and remember very easily, so once something is shared it can **spread** to people you didn't choose and **last** for years.
- **Deleting** a post doesn't delete screenshots, downloads or forwards that others have made.
- Small clues in different posts can **add up** to private information.
- **Before you post**, ask: is it private, is it kind, is it mine to share, would I be happy for anyone to see it for years? If you're not sure, ask a trusted adult.
- A footprint can be **positive** too: things you make and kind things you say.
:::

## Exercises

::: exercise Active or passive {level=1}
Write A (active) or P (passive) for each:

1. a birthday message you send to your cousin;
2. a game recording how many levels you completed;
3. a picture you upload to a class blog;
4. a search engine keeping a list of what you searched for.

::: solution
1. **A**: you chose to send it.
2. **P**: the game records it automatically while you play.
3. **A**: you chose to upload it.
4. **P**: it's recorded because you used the search engine.
:::
:::

::: exercise Who else adds to it? {level=1}
Your digital footprint isn't only made by you. Give two examples of how **someone else** could add to your footprint.

::: solution
Any two of these (or similar):

- a family member posts a photo of you;
- a friend writes your name in a comment or tags you in a picture;
- your school or club puts a team photo with your name on its website;
- someone forwards a message you sent them to other people.
:::
:::

::: exercise True or false {level=1}
True or false? "If I delete a photo from my page, nobody can ever see it again." Explain.

::: solution
**False.** Deleting it removes it from your page, but anyone who already saw it may have saved it, taken a screenshot or forwarded it. Those copies are not deleted. The app may also keep its own copy for a while.
:::
:::

::: exercise Passing it on {level=2 check="14"}
Ruby sends a joke picture to 2 friends. Each of them sends it to 2 new people, and each of those sends it to 2 more new people. How many people have received the picture after these three rounds, not counting Ruby? (Enter the number.)

::: solution
Round 1: Ruby sends it to **2** people.
Round 2: each of those 2 sends it to 2 more: $2 \times 2 = 4$ people.
Round 3: each of those 4 sends it to 2 more: $4 \times 2 = 8$ people.

Altogether $2 + 4 + 8 = 14$ people. Ruby only chose two of them.
:::
:::

::: exercise Spot the clues {level=2}
Jay writes on a public page: "Off to Greenfield Library at 10 tomorrow for the Lego club!! My mum's dropping me at the gate on Hill Road." Which pieces of information here would be better left out, and why? Rewrite the post so it still shares his excitement.

::: solution
The clues are **where** he will be (Greenfield Library, the gate on Hill Road) and **when** (10 tomorrow). Together they tell anyone reading a public page where to find him and at what time, and the road name may hint at where he lives.

A better post: "Going to Lego club tomorrow, can't wait!!" It shares the news without saying where or when. And if the page is only seen by people he knows, even better. (Better still, he could post photos of what he built *after* the club, rather than saying where he will be beforehand.)
:::
:::

::: exercise Mine to share? {level=2}
Ella's little brother does a silly dance in the kitchen and Ella films it. She wants to post the video on her page. Which step of the "Before you post" algorithm should make her stop and think, and what should she do?

::: solution
Step 3, **"Is it mine to share?"** The video is of her brother, so she should ask him first, and because he is younger, she should also ask a parent. If they both say yes, she can share it with people she knows. Step 2 (is it kind?) matters too: a video that is funny to her might embarrass him, now or when he's older.
:::
:::

::: exercise Faster and faster {level=3 check="4"}
A video is shared by one person with 3 people. Each person who receives it shares it with 3 new people. After how many rounds have **more than 100** people received it? (Enter the number of rounds.)

::: solution
Count round by round:

| round | new people | total so far |
|---|---|---|
| 1 | 3 | 3 |
| 2 | 9 | 12 |
| 3 | 27 | 39 |
| 4 | 81 | 120 |

After **4** rounds, 120 people have received it, which is more than 100. The number of new people triples every round, so it grows faster and faster: after 6 rounds it would be 1,092 people.
:::
:::

::: exercise Design a footprint poster {level=3}
Design a poster for younger children (aged 6 or 7) called "Think before you post". It should explain, in words a six-year-old understands, what a digital footprint is, why it lasts, and give **three** questions to ask before posting. Then explain why you chose those three questions.

::: solution
There are many good answers. Here is one.

**Think before you post!**
*When you go online, you leave footprints, like in the sand. But online footprints don't wash away. Other people can copy them and pass them on.*

1. Does it tell people where I live or go to school?
2. Could it make someone sad?
3. Would I be happy if my teacher and my granny saw it?

*Not sure? Ask a grown-up!*

These questions cover the three biggest reasons not to post something: **private information** (question 1), **kindness** (question 2) and **lasting and spreading** to people you didn't choose (question 3, imagining real people a child knows makes it concrete). The last line is the most important rule: when in doubt, ask a trusted adult. A good poster uses short sentences, one idea at a time, and a picture of footprints.
:::
:::
