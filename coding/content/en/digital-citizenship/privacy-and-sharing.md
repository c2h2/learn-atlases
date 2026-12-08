Zoe has a diary with a little lock on it. Some things in it she would happily read out to the class: the book she loved, the goal she scored. Some things she would share with her best friend, but not with everybody. And some things are just for her. Nobody had to tell Zoe how to sort them: she decides, for each page, who gets to read it.

**Privacy** is exactly that: being able to decide who knows what about you. In real life we do it without thinking. We tell our friends things we wouldn't tell a stranger, and we close the bathroom door. Online, it takes a little more thought, because it is harder to see who is listening, and because apps and websites collect information in the background as we use them.

In this chapter we look at which information is personal, what apps and websites collect and why, how **privacy settings** let us choose who sees what, why sharing your **location** needs care, and why we always **ask before sharing** a photo of someone else.

## Personal information {#sec-personal}

In [[safe-online/private-information]] we sorted information into things that are fine to share and things that stay private. Now we can be a bit more precise.

::: definition Personal information {#def-personal}
**Personal information** is any information about you that could be used to tell who you are, find where you are, or get into your things. It includes your full name, your address, your phone number, your school, your date of birth, photos of your face, where you are right now, and your passwords.
:::

Not all personal information is equally private. It helps to think of **three circles of sharing**:

| who can know | examples |
|---|---|
| **anyone** (public) | your first name or a nickname, your favourite animal, a drawing you made, your opinion of a book |
| **people you know and trust** in real life (family, friends) | your full name, your birthday, photos of you, your school |
| **only you** (and the parent or carer who helps with your accounts) | your passwords, your PIN, codes sent to you |

And some information, such as your **home address**, your **phone number** and **where you are right now**, should never be shared online without a trusted adult agreeing first.

::: example Which circle? {#ex-circles}
Kofi is filling in a profile for a game. Which circle does each of these belong in?

1. his favourite colour;
2. his password;
3. his home address;
4. a photo of the Lego castle he built (with no people in it);
5. the name of his school.

::: solution
1. **Anyone**: a favourite colour doesn't tell anyone who you are or where to find you.
2. **Only Kofi** (and the parent or carer who helps with his accounts): a password is never shared.
3. **Not online** without a trusted adult agreeing: an address tells people where to find him. A game profile never needs it.
4. **Anyone**: it shows something he made, not who he is or where he lives. (He should check the background doesn't show anything private, like an envelope with his address.)
5. **People he knows**, not a public profile: his school tells a stranger where he is every weekday.
:::
:::

Some information is risky because of what it tells **on its own**, like a password. Some is risky **in combination**, as we saw in [[digital-citizenship/digital-footprint#ex-clues]]: a first name is harmless, but a first name *and* a school *and* a photo can let a stranger recognise and find a particular child.

::: widget venn
sets: 3
labels: Who I am; Where to find me; Keys to my accounts
expr: Who I am & Where to find me
caption: Three kinds of personal information. "Who I am" holds things like a full name or a photo of your face; "Where to find me" holds your address, school or location; "Keys to my accounts" holds passwords and codes. The shaded part is information that tells both who you are and where to find you, such as a photo of you in your school uniform outside your house: it is the riskiest to share publicly. Type Who I am | Where to find me | Keys to my accounts to shade everything that needs care. What kind of information is outside all three circles?
:::

## What apps and websites collect {#sec-collect}

When you use an app, it doesn't only know what you type into it. As we saw in [[digital-citizenship/digital-footprint#def-active-passive]], it can also collect information in the background: what you look at, for how long, what you click, which device you use, and sometimes where you are.

::: definition Data collection {#def-collection}
**Data collection** is when an app, website or device records information about the people who use it. Organisations collect data to make their service work (a game remembers your level), to improve it, to suggest things you might like, and often to show **adverts** chosen for you.
:::

Much of this is useful. A map app needs your location to show you the way. A video site uses what you watched to suggest what to watch next. But the more an app knows, the more it could tell others, and some apps collect much more than they need.

A good question to ask is: **"Does this app need this information to do its job?"** Before an app can use certain things on a phone or tablet (the camera, the microphone, your location, your contacts), it usually has to ask for **permission**, and you or your grown-up can say yes or no.

::: example Does it need it? {#ex-permissions}
Ben's family is installing three apps on a tablet. Each one asks for some permissions. Which requests make sense?

1. A **map app** asks for location.
2. A **drawing app** asks for the camera, the microphone, the contacts list and location.
3. A **video-call app** for talking to Grandma asks for the camera and microphone.

::: solution
1. **Makes sense**: a map needs to know where you are to show you the way. (It can often be set to use location "only while using the app".)
2. **Too much**: a drawing app might reasonably want the camera, to draw on a photo, but it has no need for the microphone, the contacts list or location. Ben's family should say **no** to the ones it doesn't need, or choose a different drawing app.
3. **Makes sense**: a video call needs the camera and microphone.

If an app asks for something it doesn't need, that is a signal to stop and check with a grown-up.
:::
:::

Many apps and websites, as of 2026, say that their users must be **13 or older**, partly because of laws about collecting data from children. If an app says it is for older people, don't pretend to be older to join. The rule is there to protect you, and a trusted adult can help you find something made for your age.

## Privacy settings {#sec-settings}

Most apps that let you share things also let you choose **who** can see them.

::: definition Privacy settings {#def-settings}
**Privacy settings** are choices in an app or website that control who can see what you share, who can contact you, and what information the app keeps or shows about you. Common choices for a post or profile are **public** (anyone), **friends** (only people you have accepted) and **only me**.
:::

The setting an app starts with, before anyone changes it, is called the **default**. Defaults matter, because many people never change them. Some apps start with everything public. A setting also **stays** the way it was left: if you change a post to public once, it stays public until someone changes it back.

::: widget fsm
states: Public=public; Friends=friends; Me=only me
start: Public
accept: Friends; Me
transitions: Public,friends only,Friends; Public,only me,Me; Friends,public,Public; Friends,only me,Me; Me,friends only,Friends; Me,public,Public
caption: The "who can see my profile?" setting of a made-up app, drawn as a state machine. It starts at the default, public. Press the buttons to change the setting and watch which state you are in. The double rings mark the settings we recommend for children. Notice that nothing changes until you press a button: the app stays public until somebody changes it. How many presses does it take to get from public to friends only?
:::

::: algorithm Checking privacy settings, with a grown-up {#alg-settings}
When you start using a new app or game, sit down with a trusted adult and:

1. Find the **privacy** or **settings** page.
2. Set your profile and posts to **friends only** (or **only me**), not public.
3. Choose who can **message** you: only friends, or nobody.
4. Turn **off** location sharing unless the app really needs it.
5. Check what your **profile** shows: use a nickname rather than your full name, and a picture that isn't your face (an avatar or a drawing is good).
6. Look again every few months, and after the app updates, because settings can change.
:::

::: example Zoe's new art app {#ex-zoe-settings}
Zoe joins an art-sharing app with her dad. When they look at the settings, they find: profile **public**, anyone can **message** her, **location** shown on posts, and her profile name is "Zoe Harper, age 10". What should they change?

::: solution
Following the algorithm:

- **Profile and posts**: change from public to **friends only**, so only people she has accepted can see her art.
- **Messages**: change to **friends only** or **nobody**, so strangers can't contact her.
- **Location on posts**: turn **off**. An art app doesn't need to show where she is.
- **Profile name**: change "Zoe Harper, age 10" to a nickname such as "ZoeDraws", without her surname or age.

Now her art is shared with people she knows, and her profile no longer tells strangers her full name and age. She can still enjoy the app; she has just decided who gets to see what.
:::
:::

::: quiz
Ben's game profile was set to public last week so his cousin could find him. What is his profile set to today, if nobody has touched the setting since?
- [x] Still public
- [ ] Friends only, because the app changes it back
- [ ] Only me
::: solution
A setting **stays** the way it was left until someone changes it. Ben's profile is still public. Once his cousin has found him and become a friend, Ben should change it back to friends only.
:::
:::

## Sharing your location {#sec-location}

Phones and tablets know where they are, using satellites, mobile masts and Wi-Fi. This is called **location**, and some apps can share it with other people. It can be very useful: families sometimes share their locations with each other so that a parent knows a child got home safely.

But location is special, because it tells people **where to find you right now**. A photo can also carry location: some cameras store where a photo was taken inside the picture file, and some apps show the place on a map next to a post.

::: warning "It's only my friends who can see where I am"
Location sharing in apps sometimes reaches more people than we think: friends of friends, everyone in a group chat, or anyone at all if the setting is public. And a post that says "At the park now!" shares your location as clearly as a map does.

A good rule: share your location only with **family**, only when a trusted adult has agreed, and turn it off in apps that don't need it. If you want to share a photo of a fun day out, post it **afterwards**, once you've left.
:::

## Asking before sharing photos of others {#sec-asking}

Everybody has a right to decide about their own pictures. A photo of your friend is part of **their** digital footprint, not just yours.

::: theorem Ask first {#thm-ask}
Before you share a photo or video of someone else, or information about them, **ask them first**, and only share it if they say yes. If they are younger, ask their parent or carer too.
:::

::: proof
Once a photo is shared, it can spread and last ([[digital-citizenship/digital-footprint#thm-last-spread]]), and the person in it cannot take it back. So the choice to share it should be theirs, just as you would want the choice to be yours. A photo might also show things the person wants to keep private: where they live, their school, or how they looked on a bad day.
:::

::: widget flowchart
nodes: s,start,I want to share a photo; a,decision,Is anyone else in it? | others == 1; b,decision,Did they all say yes? | said_yes == 1; c,decision,Does it show private information? | private_info == 1; p,process,Share it with people you know | shared = 1; n,process,Don't share it | shared = 0; e,stop,Stop
edges: s>a; a>b,Yes; a>c,No; b>c,Yes; b>n,No; c>p,No; c>n,Yes; p>e; n>e
vars: others = 1; said_yes = 0; private_info = 0
caption: The "ask first" rule as a flowchart, set up for a photo with two friends in it who haven't been asked yet. Step through it: it stops at "Don't share it". Now imagine Zoe asked them and they both said yes (said_yes = 1): where would the path go instead? And where would it go for a photo of a sunset with nobody in it?
:::

::: example The team photo {#ex-team-photo}
After a football match, Amira takes a photo of her whole team with the trophy. Everyone is in their club shirts, and the club's name and the town are on the banner behind them. She wants to post it. What should she do?

::: solution
Follow the flowchart:

1. **Is anyone else in it?** Yes, the whole team.
2. **Did they all say yes?** She hasn't asked. Some families prefer their children's photos not to be online at all, and that is their choice. Amira should ask the coach, who can check with every family.
3. **Does it show private information?** The banner shows the club and town, which together say where these children are every match day.

So Amira should not post it straight away. A good plan: ask the coach, who checks with the families. If they agree, she could share it with people she knows (not publicly), perhaps cropped so the banner doesn't show. Many clubs share team photos on their own pages only with every family's permission, for exactly these reasons.
:::
:::

::: history
The **United Nations Convention on the Rights of the Child**, agreed in **1989**, lists the rights that every child has. **Article 16** says that every child has the right to privacy. In **2018** the European Union's **General Data Protection Regulation** (GDPR) came into force, giving people rights over the personal information organisations hold about them, with special care for children. And in **2021**, the UN Committee on the Rights of the Child explained, in a document called General Comment No. 25, how children's rights, privacy included, apply in the digital world. Your privacy online isn't only a good idea: it is one of your rights.
:::

## Try it yourself

**Three circles.** Draw three circles labelled "anyone", "people I know" and "only me". Write each of these in the right circle: your favourite food, your password, your full name, a picture you drew, your birthday, your PIN, your school, the name of your favourite book. Talk about the ones you weren't sure about with a grown-up.

**Settings check.** Choose one app or game that you use. With a grown-up, follow the steps of [[#alg-settings]]. Did you change anything?

**Permission game.** One person names an app and a permission ("a calculator app wants your location"); the others say "makes sense" or "doesn't need it", with a reason.

## Where this leads

Respecting people's privacy is part of respecting people, which is the subject of [[digital-citizenship/respect-online]]. Scammers often try to get personal information, as we will see in [[digital-citizenship/spotting-scams]]. When you are older, [[computing-and-society/data-and-privacy]] looks in detail at the laws that protect personal data and the rights they give you.

::: summary
- **Privacy** means being able to decide who knows what about you; it is one of every child's rights.
- **Personal information** tells people who you are, where to find you, or how to get into your accounts. Some of it is fine for **anyone**, some only for **people you know**, and passwords only for **you** (and the grown-up who helps with your accounts).
- Pieces of information are riskier **together** than apart.
- Apps **collect data** to work, to suggest things and to show adverts. Ask: "Does this app need this?"
- **Privacy settings** control who sees what. Check the **defaults** with a grown-up: friends only, no messages from strangers, location off.
- Share **location** only with family, with a trusted adult's agreement; post photos of places after you've left.
- **Ask first** before sharing a photo of anyone else.
:::

## Exercises

::: exercise Sort it {level=1}
Put each into "anyone", "people I know" or "only me": your PIN; your favourite sport; your birthday; a photo of a rainbow you took.

::: solution
- PIN: **only me** (and the parent or carer who helps with your accounts).
- favourite sport: **anyone**.
- birthday: **people I know**: together with your name, it helps someone pretend to be you.
- photo of a rainbow: **anyone**, if nothing private is in the background.
:::
:::

::: exercise The default {level=1}
What does **default** mean for a privacy setting, and why is it worth checking?

::: solution
The **default** is the setting an app starts with before anyone changes it. It's worth checking because many people never change it, and some apps start with profiles and posts set to public, so anyone could see them until you change the setting.
:::
:::

::: exercise A torch that wants to know where you are {level=1}
A torch app (which just turns on the light on a phone) asks for permission to use your location and your contacts. What should you do?

::: solution
Say **no**, or don't install it, and talk to a grown-up. A torch doesn't need to know where you are or who your contacts are to turn on a light. An app that asks for much more than it needs might be collecting information to sell or use for adverts.
:::
:::

::: exercise Friends only {level=2 check="37"}
Ruby posts a picture set to "friends only", and all 25 of her friends see it. Two of them take a screenshot and each send it to 6 people who aren't Ruby's friends. How many people have now seen the picture, not counting Ruby? (Enter the number.)

::: solution
Her friends: **25**. The screenshots: $2 \times 6 = 12$ more people. Altogether $25 + 12 = $ **37**. The setting controlled who saw the **post**, but not what happened to the **copies**. Privacy settings are very useful, but they can't stop screenshots, which is why "think before you post" still matters.
:::
:::

::: exercise At the beach {level=2}
Sam wants to post "At Sandy Bay all day!!" with a photo of himself on the beach, right now. Give two reasons to wait, and suggest what he could do instead.

::: solution
1. It tells people **where he is right now**, and that he'll be there all day.
2. It also tells people that he is **not at home** all day.

He could post the photo **afterwards**, when he's home, without saying exactly where it was taken, and share it only with friends. (And if anyone else is in the photo, he asks them first.)
:::
:::

::: exercise Who decides? {level=2}
Max's uncle posts a baby photo of Max on a public page. Max, now 10, finds it embarrassing. What can he do?

::: solution
Max can **talk to his uncle** (or ask a parent to), explain that the photo embarrasses him, and ask him to take it down or make it visible only to family. The photo is part of Max's digital footprint, so it's fair for him to have a say. Grown-ups don't always realise a photo bothers someone, and most will be glad to change it once they know. If it's hard to raise, a trusted adult can help.
:::
:::

::: exercise Too much together {level=3}
A made-up profile says: "Hi, I'm Ella Brooks! I'm 9 and I go to Oak Lane Primary. Swimming every Saturday at 9 at the Riverside pool. Here's me and my dog outside our house!" Explain which pieces of information are risky **together**, and rewrite the profile so that it is fine for a public page.

::: solution
On a public page, a stranger can see her **full name** and **age** (who she is), her **school** and her **pool at a set time** (where to find her and when), and a photo **outside her house** (what she looks like, and where she lives). Each piece makes the others more useful: the name and photo let someone recognise her, and the school, pool and house tell them where.

A rewritten profile: "Hi, I'm Ella! I love swimming, drawing and my dog." with a picture of the dog (not outside the house) or a drawing. It still shows who she is as a person, without telling a stranger how to find her. Better still, set it to friends only.
:::
:::

::: exercise Design the settings {level=3}
You are designing a new drawing-sharing app for children aged 8 to 11. Choose the **default** for each setting (who can see drawings, who can send messages, whether location is shown, what name is shown) and explain each choice.

::: solution
One good design:

- **Who can see drawings**: friends only by default, because children may not realise "public" means anyone in the world. They can choose to share a drawing more widely with a grown-up's agreement.
- **Who can message**: nobody by default, or only accepted friends, so strangers can't contact children.
- **Location**: never shown, and the app removes any location stored inside photo files, because a drawing app doesn't need it.
- **Name shown**: a made-up username, never a real full name; the app could even suggest random usernames such as "BlueOtter".

The principle is to make the **safest choice the default**, so that children are protected even if nobody changes the settings. Designers call this "privacy by default", and laws in some countries now expect it for services that children use.
:::
:::

::: exercise Count the settings {level=3 check="81"}
An app has 4 privacy settings (profile, posts, messages, location). Each one can be set to one of 3 choices. How many different ways are there to set all four? (Enter the number.)

::: solution
The first setting has 3 choices. For each of those, the second has 3, and so on, as with passwords in [[digital-citizenship/strong-passwords#thm-length]]:

$$3 \times 3 \times 3 \times 3 = 81.$$

There are **81** combinations, which is one reason why it helps to check them carefully, one by one, with a grown-up, rather than guess what they all do.
:::
:::
