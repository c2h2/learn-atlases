Think about the computers in your school. There are perhaps a few hundred laptops and desktops, some printers, a projector or a big screen in every classroom, a few servers in a locked cupboard, and the phones and tablets of the teachers. When you log in on *any* computer in the building, your own files appear. When you press Print, the printer down the corridor starts up. When you open a web page, it arrives from a computer on the other side of the world. None of that would be possible if the computers were separate machines. They are joined together into a **network**, and that network is joined to millions of others.

In [[how-the-internet-works/networks-connect-computers]] you met the idea of a network and the internet as a "network of networks". In this chapter we sort networks into types, in three different ways. First by **size**: does the network cover one building, or a country? Then by **who does what**: is there one computer in charge that serves the others, or are they all equal? And finally by **shape**: how are the cables (or radio links) arranged, and what happens when one of them breaks? Along the way we use small Python programs to count cables and messages, because the numbers explain why real networks are built the way they are.

## What is a network for? {#sec-what}

::: definition Network {#def-network}
A **computer network** is two or more devices connected together so that they can exchange data. The devices on a network — computers, phones, printers, servers, smart speakers — are often called **hosts** or **nodes**, and the connections between them are called **links**. A link can be a cable or a radio signal.
:::

Two phones swapping a photo over Bluetooth form a network. So do the millions of devices of a large company. What they have in common is that data can travel from one device to another without anyone carrying it on a memory stick.

Why go to the trouble and expense of building one? Because it lets devices **share**:

- **Share hardware.** One printer, one scanner or one fast internet connection can be used by every computer in the building.
- **Share files and data.** Your work is stored on a server, so you can log in anywhere and find it. A shop's tills all use the same price list, so a price changed once is changed everywhere.
- **Communicate.** Email, messages, video calls and online games all need a network.
- **Manage centrally.** A school's technicians can install an update, back up everyone's work or change a setting on every computer from one place, instead of walking round to each machine.

There are costs too, and it is worth being honest about them:

- **Equipment and cables cost money**, and someone has to set them up and look after them.
- **Faults can spread.** If a central server or the main connection fails, many people cannot work at once.
- **Security risks grow.** A network that lets *you* reach every computer from your desk could also let malware, or a person who should not be there, reach them. The second half of this course, starting with [[networks-and-security/threats]], is about this.

## LANs and WANs {#sec-lan-wan}

The first way to sort networks is by the area they cover — and, closely linked, by who owns the links.

::: definition Local area network (LAN) {#def-lan}
A **local area network** (**LAN**) connects devices in a small area, such as a home, a school, an office or one building or site. The organisation that uses it usually **owns all of its equipment**, including the cables and the wireless access points.
:::

::: definition Wide area network (WAN) {#def-wan}
A **wide area network** (**WAN**) connects devices, or whole LANs, over a **large geographical area**: across a city, a country or the world. The long-distance links usually belong to **other organisations**, such as telecommunications companies, and are rented or paid for.
:::

Your school network is a LAN. If your school is part of a group of schools that share one system for registers and email, the link joining the different sites is a WAN. And the biggest WAN of all is the **internet**: a network of networks, joining millions of LANs — homes, schools, businesses, universities — through the networks of internet service providers and the long-distance cables that cross continents and oceans.

| | LAN | WAN |
|---|---|---|
| area | one building or site | a city, a country, the world |
| who owns the links | the organisation itself | usually telecom companies, rented |
| typical speed | fast (often 1 gigabit per second or more to each device) | slower per user and shared |
| errors and delays | few | more, because data travels further through more equipment |
| examples | a home network, a school network | a bank joining its branches, the internet |

You will sometimes see a third word, **PAN** (**personal area network**), for the tiny network around one person: a phone joined to wireless earbuds and a smartwatch by Bluetooth. It is a LAN on a very small scale.

::: example Sorting networks by size {#ex-lan-wan}
Is each of these a LAN or a WAN? Give a reason.

1. Six laptops and a printer in a family's flat, joined by Wi-Fi.
2. A supermarket chain whose 400 stores send their sales to the head office every night.
3. The computers in a university's library, science building and sports hall, all on one campus and joined by the university's own cables.
4. A school in Manchester and its partner school in Lyon, sharing a video link for joint lessons.
::: solution
1. **LAN.** One home, and the family owns the router.
2. **WAN.** The stores are spread over a whole country, and the links between them are rented from telecom companies.
3. **LAN.** It is large, but it is on one site and the university owns all the cables. A big LAN is still a LAN.
4. **WAN** — in fact the two schools are connected through the internet. Each school has its own LAN, and the internet joins them.

Notice that the deciding question in 3 is *where* the network is and *who owns the links*, not how many computers it has.
:::
:::

::: warning A LAN is not "a small network"
A common mistake is to say that a LAN has few computers and a WAN has many. A large company's headquarters can have 10,000 computers on one LAN; two tiny shops in different towns, each with one till, joined over the internet, form a WAN. The difference is **geography** and **ownership of the links**: a LAN is on one site, with equipment the organisation owns; a WAN spans a wide area and uses links belonging to someone else.
:::

## Client–server and peer-to-peer {#sec-models}

The second way to sort networks is by the **jobs** the computers do. In some networks one powerful computer looks after the others; in others every computer is equal.

::: definition Client–server network {#def-client-server}
In a **client–server network**, one or more **servers** provide a service — storing files, sending web pages, checking passwords, running a game — and the other computers, the **clients**, send **requests** to a server and receive its **responses**. Clients do not usually talk to each other directly; everything goes through the server.
:::

::: definition Peer-to-peer network {#def-p2p}
In a **peer-to-peer** (**P2P**) **network** every computer has equal status. Each one, called a **peer**, can act as both a client and a server: it can ask other peers for data and send data to them. There is no central computer in charge.
:::

At school, when you log in, the request goes to a server that checks your password and finds your files: client–server. When you open a web page, your browser is a client and the website's computer is a server. Video streaming, email and most online games are client–server too.

Peer-to-peer appears where devices are equal and there may be no server at all: two phones sending a photo to each other directly, a small office where each computer shares one folder with the others, or games consoles in a "local multiplayer" session that talk directly. Some programs that share very large files, such as updates to games, use peer-to-peer so that people who have already downloaded parts of a file pass them on to others.

| | client–server | peer-to-peer |
|---|---|---|
| control | central: the server manages accounts, files and backups | none: each peer manages itself |
| security | easier: one place to check passwords and apply rules | harder: every peer must be secured separately |
| backups | one place to back up | files are spread over many peers |
| cost | servers and the staff to run them are expensive | cheap: no special computer needed |
| if one computer fails | if the server fails, every client loses the service | the others carry on |
| busiest computer | the server, which answers everyone | the work is shared out |

### Counting the messages

The last row of that table is worth checking with numbers. Imagine an online board game in which every player makes one move per round, and every player must hear about every move.

- In a **peer-to-peer** game, each player sends their move directly to each of the other players.
- In a **client–server** game, each player sends their move only to the server, which passes it on to the others.

::: example Who does the work? {#ex-messages}
Write a program that prints, for 2, 4, 8, 16 and 32 players, how many messages each player sends per round in a peer-to-peer game, and how many each player and the server send per round in a client–server game.
::: solution
With $n$ players, a peer sends its move to $n - 1$ others. In client–server, a player sends 1 message (to the server), and the server forwards each of the $n$ moves to the $n - 1$ other players, which is $n \times (n - 1)$ messages.

```python
for n in [2, 4, 8, 16, 32]:
    p2p_each = n - 1            # each player sends its move to every other player
    cs_each = 1                 # each player sends its move to the server only
    cs_server = n * (n - 1)     # the server passes every move on to the others
    print(f"{n:>2} players | peer-to-peer: each player sends {p2p_each:>2}"
          f" | client-server: each player sends {cs_each}, server sends {cs_server}")
```

Output:

```text
 2 players | peer-to-peer: each player sends  1 | client-server: each player sends 1, server sends 2
 4 players | peer-to-peer: each player sends  3 | client-server: each player sends 1, server sends 12
 8 players | peer-to-peer: each player sends  7 | client-server: each player sends 1, server sends 56
16 players | peer-to-peer: each player sends 15 | client-server: each player sends 1, server sends 240
32 players | peer-to-peer: each player sends 31 | client-server: each player sends 1, server sends 992
```

(`{n:>2}` in an f-string prints `n` right-aligned in 2 spaces, which keeps the columns lined up.)

The two models move the work to different places. In client–server, a player's device sends just one message, however many players there are — good for a phone on a weak connection. But the server's work grows very fast: with 32 players it sends 992 messages a round, so game companies need powerful servers. In peer-to-peer there is no server to pay for, but every player's device has to send more and more as the game grows, which is why peer-to-peer games usually have few players.
:::
:::

::: quiz
A small design company has four staff. They want to share a folder of drawings and a printer, they have no money for a server, and nobody in the company is an expert in computers. Which network model suits them best, and what is the main drawback?
- [ ] Client–server, because servers are the most secure
- [x] Peer-to-peer, but each computer must be backed up and secured separately
- [ ] Peer-to-peer, because it has no drawbacks
- [ ] Client–server, because peers cannot share printers
::: solution
With four computers and no budget for a server, **peer-to-peer** is the sensible choice: each computer can share its folder and the printer with the others. The price is that there is no central place for backups, passwords and updates, so each of the four computers must be looked after on its own. If the company grows to forty staff, a client–server network would start to be worth the cost.
:::
:::

## Network topologies {#sec-topologies}

The third way to sort networks is by their **shape**. Draw every device as a dot and every link as a line: the pattern you get is the network's topology.

::: definition Topology {#def-topology}
The **topology** of a network is the arrangement of its devices and the links between them: which device is connected directly to which.
:::

Two topologies matter most today.

::: definition Star topology {#def-star}
In a **star topology** every device is connected by its own link to one **central device**, usually a **switch** (in a home, the switch is built into the router). Data from one device to another goes through the central device.
:::

::: definition Mesh topology {#def-mesh}
In a **mesh topology** devices are connected to several others, so there is more than one route between them. In a **full mesh** every device is connected directly to every other device; in a **partial mesh** only some are, but there are still at least two routes between most pairs.
:::

Almost every wired LAN, at home or at school, is a star: each computer has one cable running to a switch in a cupboard. The routers that make up the internet are joined in a partial mesh, so that when one link fails, packets can take another route — exactly what you saw in [[how-the-internet-works/packets]]. Some home Wi-Fi systems with several boxes around the house also call themselves "mesh", because the boxes talk to each other wirelessly by several routes.

Here are both shapes, with six computers. In the star, the computers are A to F and the switch is S.

::: widget graph
nodes: S@0,0; A@0,2; B@1.7,1; C@1.7,-1; D@0,-2; E@-1.7,-1; F@-1.7,1
edges: S-A; S-B; S-C; S-D; S-E; S-F
algorithm: bfs
start: A
title: A star network
caption: Six computers, each with one cable to the switch S. Step through: from A, every other computer is reached through S. Now imagine the cable S–C is cut: only C is cut off. Imagine S itself fails: **every** computer is cut off from every other. The switch is a single point of failure.
:::

::: widget graph
nodes: A@0,2; B@1.7,1; C@1.7,-1; D@0,-2; E@-1.7,-1; F@-1.7,1
edges: A-B; A-C; A-D; A-E; A-F; B-C; B-D; B-E; B-F; C-D; C-E; C-F; D-E; D-F; E-F
algorithm: bfs
start: A
title: A full mesh network
caption: The same six computers in a full mesh: every pair has its own link, so A reaches every computer in one step and there is no central device to fail. Count the links: there are 15, compared with 6 in the star. Imagine any one link is cut: can A still reach every computer? (Yes — by going through a third computer.)
:::

The figures show the trade-off at a glance. The star is **cheap and simple**: one cable per device, and adding a computer means adding one cable to the switch. A broken cable affects only one device, and the switch can see all the traffic, which makes faults easy to find. But everything depends on the switch. The mesh has **no single point of failure** and many routes for data, but it needs far more links.

How many more? Let us count.

::: theorem Links in a full mesh {#thm-mesh-links}
A full mesh of $n$ devices needs
$$
\frac{n(n-1)}{2}
$$ {#eq-mesh}
links, while a star of $n$ devices needs $n$ links (one from each device to the central switch).
:::

::: proof
Each of the $n$ devices needs a link to each of the other $n - 1$ devices, which counts $n(n-1)$ link ends. But every link has two ends — the link between A and B was counted once from A and once from B — so the number of links is half of that, $\frac{n(n-1)}{2}$.

Another way to see it: build the mesh one device at a time. The first device needs no links; the second needs 1 (to the first), the third needs 2, and the $n$th needs $n - 1$. The total is $1 + 2 + \dots + (n - 1)$, which is the same number.
:::

::: example Cables for a star and a full mesh {#ex-cables}
Write a program that prints the number of links needed for a star and a full mesh of 2 to 10 computers. How many would 30 computers — one classroom — need?
::: solution
```python
print("computers  star  mesh")
for n in range(2, 11):
    star = n
    mesh = n * (n - 1) // 2
    print(f"{n:>9} {star:>5} {mesh:>5}")
print("For 30 computers:", 30, "and", 30 * 29 // 2)
```

Output:

```text
computers  star  mesh
        2     2     1
        3     3     3
        4     4     6
        5     5    10
        6     6    15
        7     7    21
        8     8    28
        9     9    36
       10    10    45
For 30 computers: 30 and 435
```

We use `//` (whole-number division) because $n(n-1)$ is always even — one of two numbers next to each other is even — so the answer is always a whole number, and `//` prints it without `.0`.

The star grows in a straight line, one link per computer. The mesh grows much faster: doubling the number of computers roughly **quadruples** the links. A classroom of 30 in a full mesh would need 435 cables, and every computer would need 29 network sockets. That is why nobody wires a classroom as a full mesh, and why full meshes are used only for a few very important devices, such as the core routers of a large network.
:::
:::

### What happens when a link breaks?

The real reason for a mesh is **resilience**: the network keeps working when parts of it fail. We can check that with a program. We store the network as a **dictionary**: each device is a key, and its value is the list of devices it is directly linked to. Then we start from one device and keep adding any neighbour we have not reached yet. When no new devices can be added, the list holds every device that can still be reached.

::: example Checking a partial mesh after a cable breaks {#ex-reach}
Five offices A to E are joined in a partial mesh by the links A–B, A–C, B–D, C–D, C–E and D–E. The cable C–D is cut by builders. Can office A still reach every other office?
::: solution
We leave C–D out of the dictionary, because that link no longer works, and list every office A can reach.

```python
links = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "E"],
         "D": ["B", "E"], "E": ["C", "D"]}
reached = ["A"]
i = 0
while i < len(reached):
    for neighbour in links[reached[i]]:
        if neighbour not in reached:
            reached.append(neighbour)
    i = i + 1
print("A can reach:", reached)
```

Output:

```text
A can reach: ['A', 'B', 'C', 'D', 'E']
```

Every office is still reachable. D, which used to be one step from C, is now reached through B (A → B → D), and E through C (A → C → E). The data simply takes a different route.

Compare a star of four computers A, B, C and D on a switch S, where the cable S–C has been cut:

```python
links = {"S": ["A", "B", "D"], "A": ["S"], "B": ["S"], "C": [], "D": ["S"]}
reached = ["A"]
i = 0
while i < len(reached):
    for neighbour in links[reached[i]]:
        if neighbour not in reached:
            reached.append(neighbour)
    i = i + 1
print("A can reach:", reached)
```

Output:

```text
A can reach: ['A', 'S', 'B', 'D']
```

C has no working link left, so nothing can reach it. In a star, one broken cable cuts off exactly one device.
:::
:::

Step through the mesh program yourself. Watch the list `reached` grow, and `i` move along it like a finger pointing to the device whose neighbours we are looking at.

::: widget tracer
code: links = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "E"], "D": ["B", "E"], "E": ["C", "D"]} | reached = ["A"] | i = 0 | while i < len(reached): |     for neighbour in links[reached[i]]: |         if neighbour not in reached: |             reached.append(neighbour) |     i = i + 1 | print("A can reach:", reached)
vars: i; neighbour; reached
caption: The reachability check from [[#ex-reach]], one line at a time. Notice that `reached` is both the answer and a to-do list: the `while` loop keeps going until `i` has caught up with the end of the list, which means every reached office has had its neighbours checked. B adds D, C adds E, and D and E add nothing new.
:::

::: quiz
A school wires 40 computers in a star topology around one switch. Which statement is true?
- [ ] If any one cable is cut, the whole network stops working
- [x] If the switch fails, no computer can reach any other
- [ ] The network needs 780 cables
- [ ] There are several routes between any two computers
::: solution
In a star, all traffic passes through the central switch, so if it fails every computer is cut off: it is a **single point of failure**. A single cut cable disconnects only the one computer at its end. A star of 40 needs 40 cables (780 is the number for a *full mesh* of 40: $40 \times 39 / 2$), and there is exactly one route between any two computers — through the switch.
:::
:::

### Real networks mix the shapes

Real networks combine these ideas. A typical school has a **star** in each building, with every computer cabled to the building's switch; the switches of the different buildings are joined to each other, sometimes by two routes so that one broken cable does not cut a building off; and the school's router connects the whole LAN to the internet, which is a huge **partial mesh** of routers. When people draw a school network, it looks like several small stars hanging from a ring or a mesh in the middle.

You may also meet older topologies in books. In a **bus** network every computer was clipped onto one long shared cable, and in a **ring** network the data went round from computer to computer. Both were common in the 1980s and are now rare in LANs, because one fault anywhere on the shared cable could stop the whole network.

::: history
The internet began as a network of just four computers. On 29 October 1969 a computer at the University of California, Los Angeles sent the first message over the **ARPANET**, a network paid for by the United States Department of Defense, to a computer at the Stanford Research Institute. The plan was to type "LOGIN", but the receiving computer crashed after "LO". By the end of 1969 the ARPANET joined four sites — UCLA, Stanford Research Institute, the University of California at Santa Barbara and the University of Utah — in a small partial mesh, so that messages could go round a broken link. Over the next decades other networks were joined to it, and in the 1980s it became the core of the network of networks we now call the internet.
:::

## Where this leads {#sec-leads}

So far a link has been just a line on a diagram. In [[networks-and-security/network-hardware]] we look at the actual boxes and cables — network cards, switches, routers and wireless access points — and at what each one does with the data passing through it. In [[networks-and-security/wired-and-wireless]] we compare the different kinds of link by speed and range. Later, in [[networks-advanced/client-server-and-peer-to-peer]], you will write a tiny client and server of your own in Python, and in [[networks-advanced/routing]] see how the routers of a mesh decide which way to send each packet. The way we checked whether every office could be reached is a famous algorithm called breadth-first search; you will meet it properly in [[algorithms-2]].

::: summary
- A **network** is two or more devices connected so that they can exchange data; it lets them share hardware, files and an internet connection, and be managed centrally, but costs money and spreads faults and security risks.
- A **LAN** covers one site with equipment the organisation owns; a **WAN** covers a wide area with links that usually belong to telecom companies. The **internet** is the largest WAN, a network of networks.
- In a **client–server** network, servers provide services and clients request them; it is easier to secure and back up, but the server is expensive and a single point of failure.
- In a **peer-to-peer** network every peer is equal and can both request and provide data; it is cheap but harder to manage and secure.
- A network's **topology** is its shape. A **star** joins every device to a central switch: cheap, simple, but the switch is a single point of failure. A **mesh** gives several routes, so it survives broken links, but a full mesh of $n$ devices needs $\frac{n(n-1)}{2}$ links.
- Real networks combine them: stars in each building, joined to each other and to the internet's partial mesh.
:::

## Exercises

::: exercise LAN or WAN? {level=1}
For each network, say whether it is a LAN or a WAN, and give the reason.

1. A cinema's ticket tills and screens, all in one building.
2. A taxi company whose cars send their locations to the office over the mobile phone network.
3. A hospital's computers, spread across eight buildings on one site, joined by the hospital's own fibre cables.
::: solution
1. **LAN**: one building, equipment owned by the cinema.
2. **WAN**: the cars are spread over a whole town or region, and the links belong to a mobile phone company.
3. **LAN**: one site and the hospital's own cables, even though it has many buildings and many computers.
:::
:::

::: exercise Cables for a full mesh {level=1 check="15"}
How many links does a full mesh of 6 devices need? (Enter the number of links.)
::: solution
$\frac{6 \times 5}{2} = $ **15**. You can count them in the full mesh figure above: A has 5 links, B has 4 more (A–B is already counted), C 3 more, D 2, E 1, and $5 + 4 + 3 + 2 + 1 = 15$.
:::
:::

::: exercise A single point of failure {level=1}
A home network is a star: a laptop, a games console, a smart TV and a printer are all connected to the router. Which **one** device, if it failed, would stop all the others from talking to each other? Why does a broken cable between the router and the printer not affect the laptop's video call?
::: solution
The **router** (with its built-in switch) is the centre of the star, so every message between two devices passes through it; if it fails, nothing can talk to anything. The cable to the printer carries only the printer's data, so the laptop's own link to the router is not affected: in a star, one broken link cuts off only the device at its end.
:::
:::

::: exercise Predict the output {level=2 check="10"}
What does this program print? Explain what the final number means for networks.

```python
n = 5
total = 0
for k in range(1, n):
    total = total + k
    print(k, total)
print("cables:", total)
```
::: solution
`range(1, 5)` gives 1, 2, 3, 4, so `total` becomes 1, 3, 6, 10.

```text
1 1
2 3
3 6
4 10
cables: 10
```

This is the second argument in the proof of [[#thm-mesh-links]]: when a full mesh is built one device at a time, the 2nd device adds 1 link, the 3rd adds 2, the 4th adds 3 and the 5th adds 4. So a full mesh of 5 devices needs $1 + 2 + 3 + 4 = $ **10** links, which agrees with $\frac{5 \times 4}{2} = 10$.
:::
:::

::: exercise Choose the model {level=2}
Say whether a client–server or a peer-to-peer network suits each situation better, with one reason.

1. A secondary school with 1,200 students who must be able to log in on any computer.
2. Two friends sending a video from one phone to the other while sitting next to each other.
3. An online shop that must keep everyone's orders safe and backed up.
::: solution
1. **Client–server.** A server holds every account and every student's files, so any computer can check the password and fetch the work; backups and security are managed in one place.
2. **Peer-to-peer.** The two phones are equal and can send the file directly; there is no need for a server, and going through one would be slower.
3. **Client–server.** The orders must be stored centrally, backed up and protected; a peer-to-peer design would spread them over customers' computers.
:::
:::

::: exercise Fix the formula {level=2}
This program should print the number of links in a full mesh of 6 devices, but it prints `35.5`. Find the bug and fix it.

```python
n = 6
cables = n * n - 1 / 2
print(cables)
```
::: solution
Python does `*` and `/` before `-`, so the line works out $6 \times 6 - \frac{1}{2} = 36 - 0.5 = 35.5$. The formula needs brackets around $n - 1$ and the division applied to the whole product. Using `//` also keeps the answer a whole number:

```python
n = 6
cables = n * (n - 1) // 2
print(cables)
```

```text
15
```

Missing brackets are one of the most common bugs in formulas; when in doubt, add them.
:::
:::

::: exercise Designing a school network {level=3 check="86"}
A school has four buildings. In each building, 20 computers are connected in a star to that building's switch. To make the network resilient, the four switches are joined to each other in a full mesh. How many links are there in total? Explain what happens if (a) one computer's cable is cut, (b) one of the links between switches is cut, (c) the switch of one building fails. (Enter the total number of links.)
::: solution
The stars need $4 \times 20 = 80$ links, and a full mesh of 4 switches needs $\frac{4 \times 3}{2} = 6$. The total is $80 + 6 = $ **86** links.

(a) Only that computer is cut off; the rest of its building and the school carry on.
(b) Nothing is cut off: the two switches at the ends of the broken link can still reach each other through either of the other two switches.
(c) All 20 computers in that building are cut off from everything, because each of them is connected only to that switch. The other three buildings carry on, and can still reach each other through the mesh. This is why the switches at the centre of a network are often bought in pairs.
:::
:::

::: exercise A ring with two breaks {level=3 check="3"}
Six computers A, B, C, D, E, F are connected in a ring: A–B, B–C, C–D, D–E, E–F and F–A. The links B–C and E–F both fail. Change the `links` dictionary in [[#ex-reach]] to describe the broken network and run it. Which computers can A still reach? How many computers, counting A itself, are in A's part of the network? (Enter that number.)
::: solution
Leave out the two broken links and list what each computer is still joined to:

```python
links = {"A": ["B", "F"], "B": ["A"], "C": ["D"],
         "D": ["C", "E"], "E": ["D"], "F": ["A"]}
reached = ["A"]
i = 0
while i < len(reached):
    for neighbour in links[reached[i]]:
        if neighbour not in reached:
            reached.append(neighbour)
    i = i + 1
print("A can reach:", reached)
```

```text
A can reach: ['A', 'B', 'F']
```

The ring has split into two pieces: A, B and F (**3** computers) on one side, and C, D and E on the other. A ring survives one broken link — the data goes the other way round — but two breaks cut it in two. A partial mesh with more cross-links would survive more failures.
:::
:::
