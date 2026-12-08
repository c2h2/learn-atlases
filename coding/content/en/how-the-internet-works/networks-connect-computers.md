Your class wants to send a birthday message to a friend who has moved to another country. Somebody types it on a tablet in the classroom, presses Send, and a second later it pops up on a phone thousands of kilometres away. Nobody carried it there. Nobody posted it. How did it get across all that land and sea so fast?

The answer starts with a simple idea: computers can be **joined together** so that they can pass information to each other. In this chapter we find out what that means, what the joins are made of, and how millions of small groups of joined-up computers link into one enormous system that covers the whole world — the internet.

You need: a ball of string or wool, some sticky notes, and a few friends.

## What is a network? {#sec-network}

Think of the computers in your school. You can log in on any computer and find your own work. You can press Print in one classroom and a printer down the corridor starts to hum. You can watch a video that is stored on a computer far away. None of this could happen if every computer were on its own. They are **joined**.

::: definition Network {#def-network}
A **network** is two or more computers or other devices joined together so that they can send information to each other.
:::

The devices on a network can be laptops, tablets, phones, printers, games consoles, smart speakers, even a fridge or a doorbell — anything with a small computer inside that can send and receive information. The connection between two devices is called a **link**.

Two phones sharing a photo make a tiny network. Your school, with hundreds of devices, is a bigger one. The biggest network of all, as we shall see, joins **billions** of devices.

Why do people go to the trouble of building networks? Because they let us **share** and **talk**:

- **Share things.** One printer can be used by every computer in the school. One connection to the outside world can be shared by every device in a home.
- **Share work.** Your work can be kept on one big computer, so you can open it from any classroom, or from home.
- **Talk to each other.** Messages, emails, video calls and online games all need a network.

::: example Is it a network? {#ex-is-network}
Which of these are networks?

1. A laptop on its own, not joined to anything, used to write a story.
2. Two tablets swapping a photo.
3. All the computers, printers and tablets in a school, joined so that they can share files.
4. A calculator.

::: solution
1. **Not a network.** One computer on its own cannot send information to anyone.
2. **A network.** Two devices are joined (here without wires) and information passes between them. It is a very small network, but it counts.
3. **A network.** This is the school network.
4. **Not a network.** A calculator is a little computer, but it is not joined to any other device.

The question to ask each time is: *are there at least two devices, and can information travel between them?*
:::
:::

## Cables and wireless {#sec-links}

How do two devices actually send information to each other? There are two main ways: along a **cable**, or **without wires**, through the air.

::: definition Wired and wireless links {#def-wired-wireless}
A **wired** link joins two devices with a **cable**. A **wireless** link sends information through the air using **radio waves**, so no cable is needed.
:::

### Cables

Some cables are made of **copper wire**, and the information travels as tiny pulses of electricity. Others are **fibre optic** cables: very thin strands of glass, about as thick as a hair, and the information travels as flashes of **light**. Light in glass goes a very long way without fading, so fibre optic cables carry information between towns, between countries — and even under the sea. Hundreds of cables lie on the sea bed, joining the continents together.

Cables are usually **fast** and **reliable**: nothing in the air can get in their way. But you have to plug them in, and a device on a cable cannot be carried around.

### Wireless

**Radio waves** are invisible waves that travel through the air (they are the same kind of thing that carries radio programmes to a car radio). There are several kinds of wireless link that you will hear about:

- **Wi-Fi** joins devices to a box nearby, inside a home, school or café. It reaches about as far as a house or a few classrooms.
- **Mobile data** joins a phone or tablet to a **mast**, a tall tower with aerials on it. Masts are spread across the country, so a phone can stay connected while you travel.
- **Bluetooth** joins devices that are very close together, such as a phone and a pair of wireless headphones.

Wireless links let you **move around**. But walls, distance and lots of other devices sharing the same airwaves can make them slower or less reliable than a cable.

::: example Cable or wireless? {#ex-cable-or-wireless}
For each device, would you choose a cable or a wireless link? Give a reason.

1. A big computer that sits on a desk all day and sends large video files.
2. A tablet that children carry from the classroom to the library.
3. A phone on a train.
4. Wireless headphones playing music from a phone in your pocket.

::: solution
1. **Cable.** It never moves, so a cable is no trouble, and a cable is fast and reliable for big files.
2. **Wireless (Wi-Fi).** The tablet moves around the school, and a cable would get in the way.
3. **Wireless (mobile data).** The train is moving, far from any Wi-Fi, so the phone uses the phone masts along the way.
4. **Wireless (Bluetooth).** The two devices are very close together, and you would not want a wire running from your ear to your pocket.

There is often more than one sensible answer. The questions to think about are: *Does it move? How far away is the other end? Does it need to be very fast and reliable?*
:::
:::

## Home and school networks {#sec-home-school}

Most homes that go online have a small box called a **router**. (Your family might call it "the Wi-Fi box" or "the hub".) Every device in the home joins it: some with a cable, most by Wi-Fi. The router has one more link, usually a cable that goes out of the house to a company that connects homes to the internet, called an **internet provider**.

The figure shows a home network drawn as **dots and lines**: each dot is a device, and each line is a link.

::: widget graph
nodes: Laptop@0,4; Tablet@0,2.5; Phone@0,1; Smart TV@2,0; Console@4,0; Home router@2.5,2.5; Internet provider@5.5,2.5
edges: Laptop-Home router; Tablet-Home router; Phone-Home router; Smart TV-Home router; Console-Home router; Home router-Internet provider
algorithm: bfs
start: Tablet
caption: A home network. Every device is joined to the home router, and the router is joined to the internet provider. Step through the search from the Tablet: the numbers show how many links each dot is from the Tablet. Drag the dots around — the network stays the same, because only the joins matter. Try starting from the Console.
:::

Notice that the tablet is **not** joined straight to the phone. When the tablet sends something to the phone, it goes to the router first, and the router passes it on: two links. Joining every device to one box in the middle needs only one link per device, and the router can send information on to whichever device needs it.

A school network is the same idea, only bigger. There may be hundreds of devices, several boxes joining them (cupboards full of blinking lights), and a few powerful computers called **servers** that keep everyone's work and do jobs for the whole school. At the edge there is a router with a fast link to the outside world.

::: intuition For the grown-up
This chapter keeps the vocabulary small on purpose. In a real home the "router" box usually does several jobs at once (a Wi-Fi access point, a switch for the cables, a router and a modem). A real school network has switches, access points and routers as separate boxes. The course [[networks-and-security]] (ages 11–14) takes them apart; here the important idea is simply *devices joined by links, and networks joined to networks*.
:::

## A network of networks {#sec-internet}

Your home network is joined to your internet provider. So is your neighbour's, and so is your school's (perhaps through a different provider). The providers are joined to each other, and to the networks of big companies, universities, libraries and governments, by long cables across countries and under the sea. Put all of that together and you get something extraordinary.

::: definition The internet {#def-internet}
The **internet** is a **network of networks**: millions of networks all over the world, joined together so that any device on any of them can send information to any other.
:::

No single person or company owns the internet. Each network belongs to someone — your family owns its router, a provider owns its cables — and they all agree to pass information along for each other.

::: widget graph
nodes: Tablet@0,4; Home router@1.5,4; Provider A@3,3; Provider B@3,1; Undersea cable@5,2; Provider C@7,2; Friend's router@8.5,2; Friend's phone@10,2; School router@1.5,0; School laptop@0,0
edges: Tablet-Home router; Home router-Provider A; Provider A-Provider B; School router-Provider B; School laptop-School router; Provider A-Undersea cable; Provider B-Undersea cable; Undersea cable-Provider C; Provider C-Friend's router; Friend's router-Friend's phone
algorithm: bfs
start: Tablet
caption: A tiny piece of the internet. A home network, a school network and a friend's network abroad are joined through internet providers and an undersea cable. Step through the search from the Tablet and read how many links away the Friend's phone is. Then click the Friend's phone to see the way. The real internet has millions of networks, so there are many more ways through.
:::

::: example How far is the friend's phone? {#ex-hops}
In the figure, a message goes from the Tablet to the Friend's phone. Which dots does it pass through, and how many links does it cross?

::: solution
Spreading out from the Tablet, one link at a time (the method from [[everyday-algorithms/shortest-way]]):

| links from the Tablet | dots reached |
|---|---|
| 0 | Tablet |
| 1 | Home router |
| 2 | Provider A |
| 3 | Provider B, Undersea cable |
| 4 | School router, Provider C |
| 5 | School laptop, Friend's router |
| 6 | Friend's phone |

So the message crosses **6 links**: Tablet → Home router → Provider A → Undersea cable → Provider C → Friend's router → Friend's phone. It passes through 5 dots on the way. On the real internet a message to another country often passes through 10 to 20 of these stops, and the whole journey still takes less than a second.
:::
:::

::: quiz
Why do we call the internet a "network of networks"?
- [ ] Because it is one very large network owned by one company.
- [x] Because it joins together millions of separate networks, such as home, school and company networks.
- [ ] Because every computer has a cable to every other computer.
- [ ] Because it only works over Wi-Fi.
::: solution
The internet is made by joining networks together. Each home, school or company network belongs to someone, and they are joined to each other through internet providers. Nobody owns all of it, and devices are certainly not all joined directly to each other: that would need billions of cables to every device!
:::
:::

::: warning Wi-Fi is not the same as the internet
People often say "the Wi-Fi is down" when they mean they cannot get online. But Wi-Fi is only the **wireless link** between your device and the router in your home or school. The internet is the huge network of networks beyond it. Your tablet can be connected to Wi-Fi perfectly well while the router's link to the internet provider is broken — then the Wi-Fi works, but nothing from the internet arrives. And a phone on mobile data is on the internet with no Wi-Fi at all.
:::

::: example When a link breaks {#ex-broken}
In the home network figure, a storm breaks the cable between the Home router and the Internet provider. Which of these still work?

1. The Laptop sends a photo to the Smart TV in the same home.
2. The Tablet plays a video stored on a computer far away.
3. The Phone sends a message to the Console in the next room.

::: solution
Draw the network again without the broken line. The Laptop, Tablet, Phone, Smart TV and Console are all still joined to the Home router, so they can still reach each other.

1. **Works.** Laptop → Home router → Smart TV does not need the broken cable.
2. **Does not work.** Every way out of the home goes through the broken link.
3. **Works.** Phone → Home router → Console stays inside the home.

This is exactly the "Wi-Fi works but the internet does not" situation from the warning.
:::
:::

::: example Where does each link belong? {#ex-whose}
Look at the second figure. For each link, say whether it is part of the home network, the school network, the friend's network, or the part of the internet between them.

::: solution
- **Home network:** Tablet – Home router.
- **School network:** School laptop – School router.
- **Friend's network:** Friend's router – Friend's phone.
- **Between the networks:** Home router – Provider A, School router – Provider B, Provider A – Provider B, both links to the Undersea cable, Undersea cable – Provider C, and Provider C – Friend's router.

Each small network has a router at its edge, and the router is where it joins the rest of the internet.
:::
:::

::: history
In the 1960s computers were huge machines in a few universities and laboratories, and they could not talk to each other. In the United States, a project called **ARPANET** set out to join them. On 29 October 1969, a student programmer named Charley Kline, working in Leonard Kleinrock's laboratory at the University of California, Los Angeles (UCLA), tried to log in to a computer at the Stanford Research Institute, more than 500 km away. He typed L, then O… and the system crashed. So the first message ever sent over the ARPANET was "LO" — as in "lo and behold". An hour or so later they tried again and it worked. That little network of four computers grew, over many years, into the internet.
:::

## Try it yourself {#sec-try}

**A string network.** This works best with six or more people in a room.

1. Each person is a device. Write what you are on a sticky note: Tablet, Laptop, Printer, Phone…
2. One person is the **router**. Everyone else holds one end of a piece of string; the router holds all the other ends. Now you have a home network.
3. The Tablet wants to send a note to the Printer. It can only pass it along its own string, so it goes to the router, and the router passes it to the Printer.
4. Make a second group with its own router. Join the two routers with one long piece of string (a link to the internet provider). Now send a note from a device in one group to a device in the other. How many hands does it pass through?
5. Cut (or drop) the string between the two routers. Which notes can still be delivered?

**Network detective at home.** With a grown-up, find your home router, if you have one. Which devices in your home use it? Which use a cable and which use Wi-Fi? Is there anything that connects using mobile data or Bluetooth instead? Draw your home network as dots and lines.

## Where this leads {#sec-leads}

We have seen *that* information travels across a network. In [[how-the-internet-works/packets]] we find out *how*: a message is cut into small pieces that travel separately. Then [[how-the-internet-works/addresses-and-routers]] shows how each piece finds its way, from router to router, across the network of networks. When you are older, [[networks-and-security/types-of-network]] sorts networks by size and shape and counts the cables they need, and [[networks-and-security/wired-and-wireless]] compares cables, Wi-Fi, Bluetooth and mobile data in detail.

::: summary
- A **network** is two or more devices joined so that they can send information to each other. The connection between two devices is a **link**.
- Networks let us **share** printers, files and connections, and **talk** to each other.
- Links can be **wired** (copper cables carrying electricity, fibre optic cables carrying light) or **wireless** (radio waves: Wi-Fi, mobile data, Bluetooth).
- A home network has a **router** that every device joins; the router links the home to an **internet provider**.
- The **internet** is a **network of networks**: millions of networks joined together. Nobody owns all of it.
- **Wi-Fi is not the internet**: it is only the wireless link to your router.
:::

## Exercises

::: exercise Network or not? {level=1}
Say whether each is a network: (a) a smartwatch joined to a phone by Bluetooth; (b) a games console that is not connected to anything; (c) the tills in a supermarket, which all share one price list.

::: solution
(a) **Network** — two devices, joined without wires. (b) **Not a network** — there is only one device and it is not joined to anything. (c) **Network** — the tills are joined so that they can share the price list.
:::
:::

::: exercise Match the link {level=1}
Match each link to how it carries information: fibre optic cable, copper cable, Wi-Fi. Choices: flashes of light; radio waves; pulses of electricity.

::: solution
Fibre optic cable — **flashes of light**. Copper cable — **pulses of electricity**. Wi-Fi — **radio waves**.
:::
:::

::: exercise Count the links {level=1 check="2"}
In the home network figure, how many links does a message cross to go from the Phone to the Smart TV? (Enter the number of links.)

::: solution
Phone → Home router → Smart TV: **2** links. The Phone and the Smart TV are not joined directly.
:::
:::

::: exercise What is wrong? {level=2}
Sam says: "Our tablet shows full Wi-Fi bars, so the internet must be working." Explain why Sam might be wrong.

::: solution
The Wi-Fi bars only show that the tablet has a good wireless link to the router. The router also needs a working link to the internet provider. If that link is broken, the tablet can talk to the router perfectly well, but nothing from the internet can arrive.
:::
:::

::: exercise A school network {level=2 check="3"}
In a school, Laptop 1 and Laptop 2 are joined by Wi-Fi to a box in the classroom. The classroom box is joined by a cable to a box in the school office, and the Printer is also joined by a cable to the office box. How many links does a print job cross to go from Laptop 1 to the Printer? (Enter the number of links.)

::: solution
Draw it: Laptop 1 – Classroom box – Office box – Printer. That is **3** links: one wireless and two cables.
:::
:::

::: exercise Choosing links {level=2}
A family has a desktop computer in the study, two phones, a tablet and a pair of wireless headphones. Suggest a type of link for each and give a reason.

::: solution
One good answer: the **desktop computer** by **cable** to the router, since it never moves and a cable is fast and reliable; the **phones** and the **tablet** by **Wi-Fi** at home, so they can be carried around (and by **mobile data** when out of the house); the **headphones** by **Bluetooth** to a phone, because they are very close to it. Other answers are fine if the reasons make sense — for example, the desktop on Wi-Fi if there is no cable near the study.
:::
:::

::: exercise After the storm {level=3}
In the second figure (the network of networks), suppose the link between Provider A and the Undersea cable breaks. Can the Tablet still reach the Friend's phone? If so, by which way, and how many links does it cross now?

::: solution
Yes. The message can go round through Provider B: Tablet → Home router → Provider A → Provider B → Undersea cable → Provider C → Friend's router → Friend's phone. That is **7** links, one more than before. This is one reason the internet is built with many joins between networks: when one link breaks, there is often another way round.
:::
:::

::: exercise Too many strings {level=3 check="6"}
Four friends want a string network in which every one of them has their own string to every other friend, with no router in the middle. How many strings do they need? How many would they need with one router in the middle instead? (Enter the number of strings without a router.)

::: solution
Call them A, B, C and D and list the pairs: A–B, A–C, A–D, B–C, B–D, C–D. That is **6** strings. With a router in the middle, each friend needs just one string to the router: **4** strings. With more friends the difference grows quickly (10 friends would need 45 strings to join every pair, but only 10 with a router), which is why homes and schools join devices to a box in the middle.
:::
:::
