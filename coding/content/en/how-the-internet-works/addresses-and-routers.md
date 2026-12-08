When you post a letter, you do not tell the postal service which roads to take. You write an **address** on the envelope and drop it in a postbox. A sorting office looks at the town and sends it on a van towards that town. There, another sorting office looks at the street and passes it to the right delivery round, and finally a postal worker takes it to the door. Nobody along the way plans the whole journey. Each one just looks at the address and asks: *which way next?*

In [[how-the-internet-works/packets]] we saw that every packet carries a "to" label. In this chapter we find out what an address on the internet looks like, how the boxes called **routers** pass packets along one step at a time, and how a name such as `example.com` is turned into an address that routers can use.

You need: paper, a pencil, envelopes or folded paper, and a few friends to be routers.

## Addresses on the internet {#sec-ip}

Every device that is on the internet needs an address, so that packets can find it — just as every house needs an address so that letters can find it.

::: definition IP address {#def-ip}
An **IP address** is a number that tells the internet where to deliver packets. Every device connected to the internet has one. The most common kind is written as **four numbers separated by dots**, and each number is between 0 and 255 — for example, `192.0.2.17`.
:::

IP stands for **Internet Protocol**, the set of rules that every device on the internet follows for addressing and passing on packets. (A **protocol** is an agreed set of rules, like the rules everyone follows for writing an address on an envelope.)

Every packet carries **two** IP addresses on its label: the address it is going **to**, and the address it came **from**. The "from" address is how the answer finds its way back.

Like a postal address, an IP address is read from left to right, from the big part to the small part. The first numbers say which **network** the device is on, and the last number says which device it is on that network. In this chapter we use made-up networks whose addresses start with `192.0.2`, `198.51.100` and `203.0.113`. (These number groups are kept for examples in books, so they never belong to a real computer.)

::: example Is it an IP address? {#ex-valid}
Which of these could be an IP address of the kind described above?

1. `203.0.113.9`
2. `192.0.2.300`
3. `198.51.100`
4. `10.4.0.1`
5. `12.ab.3.4`

::: solution
1. **Yes.** Four numbers, each from 0 to 255.
2. **No.** 300 is bigger than 255.
3. **No.** Only three numbers; there must be four.
4. **Yes.** Four numbers, each from 0 to 255. (Zeros are allowed.)
5. **No.** `ab` is not a number.

Why 255? Each of the four numbers is stored in 8 binary digits, and the biggest number that fits in 8 binary digits is 255. You can find out more about this in [[binary-and-data]].
:::
:::

Four numbers from 0 to 255 give 256 × 256 × 256 × 256 = 4,294,967,296 different addresses — over four billion. That seemed plenty when the internet was young, but today there are more devices than that, so a newer kind of IP address, much longer, is also used. You will meet both kinds, and how they are written, in [[networks-and-security/ip-and-dns]].

## Routers pass packets along {#sec-routers}

In [[how-the-internet-works/networks-connect-computers]] we met the router in your home: the box where your home network joins the internet. The internet itself is full of routers, much bigger and faster, owned by internet providers. They are the sorting offices of the internet.

::: definition Router {#def-router}
A **router** is a device that joins networks together. When a packet arrives, the router reads its "to" address and sends it on along the link that takes it closer to where it is going.
:::

Each step from one router to the next is called a **hop**. A packet crossing the world might make 10 to 20 hops.

Here is the clever part. **No router knows the whole way.** A router only knows which of its **neighbours** to hand each packet to — like a signpost at a crossroads that says "Library this way" without showing the whole map. To decide, it looks in a list called its **routing table**.

::: definition Routing table {#def-routing-table}
A **routing table** is a router's list of directions. Each line says: *packets whose address starts like this, send to that neighbour.* A last line often says where to send **anything else**.
:::

::: algorithm Passing on a packet {#alg-forward}
When a packet arrives at a router:

1. Read the packet's **to** address.
2. If the address is on a network joined straight to this router, **deliver** the packet to that network.
3. Otherwise, find the line in the routing table that matches the start of the address.
4. Send the packet to the **neighbour** that line names. (If no line matches, use the "anything else" line.)
5. Forget about the packet and deal with the next one.
:::

::: widget flowchart
nodes: s,start,A packet arrives; a,process,Read the To address; d,decision,Is it for a network joined to me?; y,process,Deliver it to that network; t,process,Find the matching line in my routing table; n,process,Send it to the neighbour on that line; e,stop,Wait for the next packet
edges: s>a>d; d>t,No; d>y,Yes; t>n; n>e; y>e
caption: What every router does with every packet, millions of times a second. Follow the arrows for a packet that is for a network joined to this router, and then for one that is not. Notice that nothing in the flowchart plans the whole route — only the next hop.
:::

Here is a small piece of the internet with five routers. The home network's addresses start with `192.0.2`, the school's with `198.51.100`, and the library's with `203.0.113`.

::: widget graph
nodes: Home router@0,2; R1@2,2; R2@4,3; R4@4,1; R3@6,3; Library@8,3; School@6,1
edges: Home router-R1; R1-R2; R1-R4; R2-R3; R2-R4; R3-Library; R4-School
algorithm: bfs
start: Home router
caption: Five routers joining a home, a school and a library. Step through the search from the Home router to count the hops to each place; click the Library to see the shortest way. Then start from the School instead. Which routers does a packet from the school to the home pass through?
:::

These are the routing tables of the routers. ("Starts with `203.0.113`" means any address whose first three numbers are 203, 0 and 113.)

| router | address starts with | send it to |
|---|---|---|
| Home router | `192.0.2` | deliver here (the home network) |
| | anything else | R1 |
| R1 | `192.0.2` | Home router |
| | `198.51.100` | R4 |
| | `203.0.113` | R2 |
| R2 | `192.0.2` | R1 |
| | `198.51.100` | R4 |
| | `203.0.113` | R3 |
| R3 | `203.0.113` | deliver here (the library network) |
| | anything else | R2 |
| R4 | `198.51.100` | deliver here (the school network) |
| | `192.0.2` | R1 |
| | `203.0.113` | R2 |

::: example Following a packet to the library {#ex-trace}
A laptop at home, with address `192.0.2.5`, sends a packet to the library computer at `203.0.113.9`. Follow the packet using the routing tables.

::: solution
| hop | router | what it reads in its table | sends to |
|---|---|---|---|
| 1 | Home router | `203.0.113.9` does not start with `192.0.2`, so "anything else" | R1 |
| 2 | R1 | starts with `203.0.113` | R2 |
| 3 | R2 | starts with `203.0.113` | R3 |
| 4 | R3 | starts with `203.0.113`: deliver here | the library computer |

The packet goes **Home router → R1 → R2 → R3 → library computer**. Each router only made one small decision. None of them knew the whole route, and yet the packet arrived — by the shortest way, as the search in the figure shows. The library's reply has "to" `192.0.2.5` (the laptop's address, copied from the "from" label), so it finds its way back in the same step-by-step manner.
:::
:::

::: quiz
When a packet arrives at R2 on its way to `198.51.100.40`, what does R2 do?
- [ ] It works out the whole route to the school and writes it on the packet.
- [x] It looks up `198.51.100` in its routing table and sends the packet to R4.
- [ ] It sends the packet to every neighbour, just in case.
- [ ] It sends the packet back to where it came from.
::: solution
R2's table says that addresses starting with `198.51.100` go to R4. R2 only decides the next hop. R4 then finds that the address is on its own school network and delivers it.
:::
:::

::: warning Routers do not plan the whole journey
It is natural to think that the internet works out the whole route before a packet leaves, as a satnav does for a car. It does not. Each router makes **one** decision — which neighbour next — and then forgets the packet. This is why packets from the same message can take different ways: a router may send the next packet a different way if a link has become busy or broken in the meantime. It is also what makes the internet so tough: there is no single control centre that could break and stop everything.
:::

## When a link breaks {#sec-broken}

Routing tables are not written once and left alone. Routers keep sending little messages to their neighbours: "I can reach these networks, and this many hops away." When a link breaks, the routers on each side notice that their neighbour has gone quiet, tell the others, and **change their tables** to send packets another way.

::: example A broken link {#ex-broken}
The link between R1 and R2 breaks. How can packets from the home still reach the library? What must change in R1's routing table?

::: solution
Look at the figure without the line R1–R2. From R1, the only other way onwards is through R4, and R4 is joined to R2. So the new way is **Home router → R1 → R4 → R2 → R3 → library**: 5 hops instead of 4.

R1 must change one line: addresses starting with `203.0.113` now go to **R4** instead of R2. R4's table already sends `203.0.113` to R2, so nothing else needs to change. (R2 must also change its `192.0.2` line, to send the library's replies back to the home through R4.)
:::
:::

## Names instead of numbers {#sec-dns}

People are not good at remembering numbers like `203.0.113.9`. We would much rather type a name, like `library.example.net`. So the internet has a system for turning names into numbers.

::: definition Domain name {#def-domain}
A **domain name** is a name for a computer or a website on the internet, such as `example.com`. It is made of words separated by dots, and it is easier for people to remember than an IP address.
:::

::: definition DNS {#def-dns}
The **Domain Name System** (**DNS**) is a huge shared list that turns domain names into IP addresses. Computers called **DNS servers** answer questions such as "What is the IP address for `example.com`?"
:::

DNS works like the contacts on a phone. You tap a name, "Grandma", and the phone looks up the number to call. You never need to remember the number itself.

::: algorithm Looking up a name {#alg-dns}
1. You type a name, such as `library.example.net`.
2. Your device asks a DNS server: "What is the IP address for this name?"
3. The DNS server finds the answer. If it does not know, it asks other DNS servers that look after that part of the name.
4. The DNS server sends the IP address back, for example `203.0.113.9`.
5. Your device puts that address in the "to" label of its packets, and the routers do the rest.
6. Your device remembers the answer for a while, so it need not ask again next time.
:::

::: example Using a DNS list {#ex-dns}
A DNS server has these lines in its list (all made up for this example):

| domain name | IP address |
|---|---|
| `library.example.net` | `203.0.113.9` |
| `school.example.org` | `198.51.100.20` |
| `games.example.com` | `203.0.113.50` |

You type `school.example.org`. What address goes on the packets, and which router delivers them to their network?

::: solution
The DNS server answers `198.51.100.20`. That goes on the "to" label of every packet. The address starts with `198.51.100`, the school's network, so the packets travel Home router → R1 → R4, and R4 delivers them to the school network.

Notice that `games.example.com` also has an address starting with `203.0.113`: it is on the same network as the library, so its packets would follow the same route as the library's, to R3.
:::
:::

::: history
By the early 1970s there were several separate computer networks, each with its own rules, and they could not talk to each other. In **1974** **Vint Cerf** and **Bob Kahn** published a plan for joining different networks into one "internetwork", with every network following the same rules for addresses and for passing packets on. On **1 January 1983** the ARPANET switched over to these rules, called **TCP/IP**, which the internet still uses today. In the same year **Paul Mockapetris** designed the **Domain Name System**, so that people could use names instead of numbers.
:::

## Try it yourself {#sec-try}

**Human routers.** You need about six people, envelopes and some cards.

1. Draw the network from the figure on the floor with chalk or string, or just arrange chairs: one person for each router (Home router, R1, R2, R3, R4), and one person each for the Library and the School.
2. Give each router a card with **its own routing table**, copied from the table above. Routers may only look at their own card.
3. Write some envelopes: "To: `203.0.113.9` — From: `192.0.2.5`", "To: `198.51.100.20` — From: `192.0.2.5`", and so on.
4. The Home router starts passing envelopes on. Each router reads the "to" address, checks its card and hands the envelope to one neighbour. Nobody may say where an envelope is going in the end!
5. Now "break" the link between R1 and R2 (they turn their backs to each other). What must R1 write on its card so that letters to the library still arrive?

**Name lookup.** One person is the DNS server with a secret list of names and numbers. Others ask "What is the address for…?" and write the answer on their envelope before sending it.

## Where this leads {#sec-leads}

Now that packets can find their way, we can look at one of the most famous things that uses them: [[how-the-internet-works/the-world-wide-web]]. Email, in [[how-the-internet-works/email-and-messaging]], uses the same addresses and routers. When you are older, [[networks-and-security/network-hardware]] looks inside routers and switches, and [[networks-and-security/ip-and-dns]] shows IP addresses in binary, the newer, longer addresses, and the full story of a DNS lookup.

::: summary
- An **IP address** tells the internet where to deliver packets. The common kind is four numbers from 0 to 255 separated by dots, such as `192.0.2.17`. The first part names the network, the last part the device.
- Every packet carries a **to** address and a **from** address.
- A **router** joins networks and passes each packet one **hop** closer to its destination.
- Each router looks in its own **routing table** to choose the next neighbour. **No router knows the whole route.**
- When a link breaks, routers tell each other and **update their tables**, so packets go another way.
- The **Domain Name System** (DNS) turns names such as `example.com` into IP addresses, like the contacts list on a phone.
:::

## Exercises

::: exercise Spot the address {level=1}
Which of these could be IP addresses? `198.51.100.7`, `256.1.1.1`, `203.0.113`, `0.0.0.0`.

::: solution
`198.51.100.7` — **yes**. `256.1.1.1` — **no**, 256 is more than 255. `203.0.113` — **no**, only three numbers. `0.0.0.0` — it **follows the pattern** (four numbers from 0 to 255), although this particular address is kept for special uses and is not given to a device on the internet.
:::
:::

::: exercise Which network? {level=1}
Using the networks in this chapter, is each address in the home, the school or the library network? (a) `198.51.100.33` (b) `203.0.113.2` (c) `192.0.2.200`

::: solution
(a) **School** — it starts with `198.51.100`. (b) **Library** — it starts with `203.0.113`. (c) **Home** — it starts with `192.0.2`.
:::
:::

::: exercise What does DNS do? {level=1}
In one sentence, say what DNS does, and give an everyday thing that works in a similar way.

::: solution
DNS turns a domain name, such as `example.com`, into the IP address that routers need. It is like the contacts list on a phone (or a phone book), which turns a person's name into their phone number.
:::
:::

::: exercise From school to home {level=2 check="3"}
The school computer at `198.51.100.20` sends a packet to the laptop at `192.0.2.5`. The school network passes all its outgoing packets to R4. Using the routing tables, list the routers the packet passes through on its way. How many routers is that? (Enter the number of routers.)

::: solution
R4: `192.0.2` → R1. R1: `192.0.2` → Home router. Home router: `192.0.2` → deliver here, so it hands the packet to the laptop on the home network. The packet passes through **R4 → R1 → Home router**: **3** routers. It is the same way as the library example, but between different places and in the other direction.
:::
:::

::: exercise A table for R3 {level=2}
R3's routing table has only two lines. Explain why "anything else → R2" is enough for every packet that is not for the library.

::: solution
R3 has only two links: to the library network and to R2. Any packet that is not for the library must leave along the only other link, to R2, so there is nothing else to decide. R2 then makes the next decision.
:::
:::

::: exercise Why not one big list? {level=2}
Why does each router only know the next hop, instead of every router keeping a map of the whole internet?

::: solution
The internet has millions of networks and keeps changing: links break, new networks join, and links become busy. Keeping a full, up-to-date map in every router would be enormous and always out of date. Knowing only "which neighbour next" for each group of addresses is much smaller and quicker to update, and there is no central map whose failure could stop the whole internet.
:::
:::

::: exercise The new road {level=3 check="3"}
A new link is built between R1 and R3. Which line of R1's routing table should change, and how many hops does a packet then make from the Home router to the library network (counting Home router → R1 as one hop)? (Enter the number of hops.)

::: solution
R1's line for `203.0.113` should now say **R3** instead of R2, because R3 is the library's router and is now a neighbour. The packet goes Home router → R1 → R3 → library network: **3** hops instead of 4.
:::
:::

::: exercise Two breaks {level=3}
Both the R1–R2 link and the R1–R4 link break at once. Can the home still send packets to the library? Can the school still reach the library? Explain using the figure.

::: solution
**The home cannot.** The Home router is joined only to R1, and R1's only other links were to R2 and R4. With both broken, R1 has no way onwards, so no packet from the home can leave R1. (This is why important networks are joined to the internet by **two** links, through different providers.)

**The school can.** Its way is School → R4 → R2 → R3 → library, which does not use either broken link.
:::
:::
