You are sitting in the school library with a laptop. You press Print, and a few seconds later the printer by the door starts up. Then you open your school's website, which is stored on a server in a data centre in another city, and the page appears. Both times, data left your laptop as a radio signal. But the first message only had to cross the room, while the second crossed several networks. Something along the way had to decide where each message should go — and it got both of them right, among thousands of other messages flying around the same building at the same moment.

In [[networks-and-security/types-of-network]] we drew networks as dots and lines. This chapter is about the real boxes and cables behind those lines: the **network interface card** inside every device, the **switch** that joins the devices of a LAN, the **router** that joins one network to another, the **wireless access point** that lets devices join without a cable, and the **cables** themselves. For each one we ask the same question: *what does it do with the data that reaches it?* You will see that a switch and a router make very different decisions, using different kinds of address, and we will write small Python programs that make the same decisions.

## Network interface cards and MAC addresses {#sec-nic}

Every device that joins a network needs a piece of hardware that turns its data into signals on a cable or radio waves, and turns incoming signals back into data.

::: definition Network interface card (NIC) {#def-nic}
A **network interface card** (**NIC**), or **network interface controller**, is the hardware that connects a device to a network. It sends and receives the signals on one kind of link — a cable or a radio channel — and has a unique **MAC address** built in when it is made.
:::

In old desktop computers the NIC was a separate card plugged into the motherboard, hence the name. Today it is usually a chip on the motherboard, and many devices have more than one: a laptop may have a wired NIC with a socket for an Ethernet cable, a wireless NIC for Wi-Fi and another for Bluetooth. Each of them is a separate network interface with its own address.

::: definition MAC address {#def-mac}
A **MAC address** (media access control address) is a 48-bit number that identifies one network interface. It is usually written as 12 hexadecimal digits in six pairs, such as `00:1A:2B:3C:4D:5E`. In an address assigned by the maker, the first three pairs identify the manufacturer and the last three are a serial number the manufacturer chooses, so that no two interfaces are given the same address.
:::

The MAC address is used to deliver data **within one local network**: when your laptop sends a message to the printer across the room, the message is addressed to the printer's MAC address. To reach a computer on another network we will need a second kind of address, the IP address, which we meet properly in [[networks-and-security/ip-and-dns]].

::: example Taking a MAC address apart {#ex-mac}
How many bits are in the MAC address `00:1A:2B:3C:4D:5E`, what is each pair in denary and binary, and how many different MAC addresses are possible?
::: solution
Each pair of hex digits is one byte. We split the address at the colons and convert each part with `int(part, 16)`, which reads a string as a number in base 16.

```python
mac = "00:1A:2B:3C:4D:5E"
parts = mac.split(":")
for part in parts:
    print(part, int(part, 16), format(int(part, 16), "08b"))
print("bytes:", len(parts), "bits:", len(parts) * 8)
print("manufacturer part:", ":".join(parts[:3]))
print("possible addresses:", 2 ** 48)
```

Output:

```text
00 0 00000000
1A 26 00011010
2B 43 00101011
3C 60 00111100
4D 77 01001101
5E 94 01011110
bytes: 6 bits: 48
manufacturer part: 00:1A:2B
possible addresses: 281474976710656
```

`format(n, "08b")` writes `n` in binary with 8 digits, padding with zeros. Six bytes of 8 bits make **48 bits**, and $2^{48}$ is about 281 million million — tens of thousands of addresses for every person alive, which is why manufacturers can give every interface its own. (Hexadecimal is explained in [[data-representation/hexadecimal]]: each hex digit stands for exactly 4 bits, so 12 hex digits are 48 bits.)
:::
:::

## Switches {#sec-switch}

In a star network every device is cabled to a central box. That box has to pass each message to the right device.

::: definition Switch {#def-switch}
A **switch** connects the devices of a LAN. It has many **ports** (sockets), each joined by a cable to one device or to another switch. When a **frame** — a unit of data on the local network, carrying a source and a destination MAC address — arrives at one port, the switch sends it out of the port that leads to the destination device, and only that one.
:::

How does the switch know which port leads where? Nobody tells it. It **learns**, by reading the *source* address of every frame that arrives: if a frame from device A comes in on port 1, then A must be reachable through port 1. It records this in a table called the **MAC address table**.

::: algorithm A learning switch {#alg-switch}
```text
FOR EACH frame that arrives on port p
    record in the table: source address → port p
    IF the destination address is in the table THEN
        send the frame out of that port only
    ELSE
        send the frame out of every port except p   (flooding)
    ENDIF
ENDFOR
```
:::

Flooding is the switch's way of saying "I don't know where this device is yet, so I'll ask everyone". The right device receives the frame; the others see that it is not addressed to them and ignore it. When the destination device replies, its reply arrives at the switch with *its* address as the source, so the switch learns where it is, and it never needs to flood to that device again.

::: example A switch learning its table {#ex-switch}
A switch has four ports. Device A is on port 1, B on port 2, C on port 3 and D on port 4, but the switch has just been turned on and its table is empty. These frames arrive in order, written as (source, destination, port it arrived on): (A, C, 1), (C, A, 3), (B, A, 2), (A, B, 1), (D, C, 4). What does the switch do with each one? We use the letters A to D in place of the devices' full MAC addresses.
::: solution
The table is a Python dictionary from address to port. Each frame is a tuple, and `for src, dst, port in frames` takes each tuple apart into three variables.

```python
table = {}
frames = [("A", "C", 1), ("C", "A", 3), ("B", "A", 2), ("A", "B", 1), ("D", "C", 4)]
for src, dst, port in frames:
    table[src] = port
    if dst in table:
        print(f"{src} to {dst}: send out of port {table[dst]} only")
    else:
        print(f"{src} to {dst}: {dst} unknown, flood all ports except {port}")
print(table)
```

Output:

```text
A to C: C unknown, flood all ports except 1
C to A: send out of port 1 only
B to A: send out of port 1 only
A to B: send out of port 2 only
D to C: send out of port 3 only
{'A': 1, 'C': 3, 'B': 2, 'D': 4}
```

Only the very first frame is flooded. The switch learnt A's port from that frame, C's port from C's reply, B's port from B's frame and D's from D's, so after five frames it knows every device. A real switch also forgets an entry after a few minutes without traffic, so that a laptop moved to another port is learnt again.
:::
:::

Step through the same program and watch the table fill up.

::: widget tracer
code: table = {} | frames = [("A", "C", 1), ("C", "A", 3), ("B", "A", 2), ("A", "B", 1), ("D", "C", 4)] | for src, dst, port in frames: |     table[src] = port |     if dst in table: |         print(f"{src} to {dst}: send out of port {table[dst]} only") |     else: |         print(f"{src} to {dst}: {dst} unknown, flood all ports except {port}") | print(table)
vars: src; dst; port; table
caption: The learning switch of [[#alg-switch]]. Notice that the table is updated with the **source** of each frame *before* the switch looks up the destination, and that only the first frame has to be flooded. Which frame teaches the switch where C is?
:::

### Hubs: the switch's simpler ancestor

Before switches became cheap, small networks used a **hub**. A hub has ports too, but it does no thinking at all: every signal that arrives on one port is repeated out of **every** other port. Each device receives every frame on the network and has to throw away the ones that are not for it. That wastes the capacity of every cable, and it means every device can see everybody else's data. A switch sends each frame only where it needs to go, which is faster and a little more private, and hubs have almost disappeared.

::: quiz
A switch receives a frame from device P on port 6, addressed to device Q. The switch's table has no entry for Q. What does the switch do?
- [ ] Throws the frame away
- [ ] Sends it back out of port 6
- [x] Records that P is on port 6, then sends the frame out of every port except 6
- [ ] Sends it to the router
::: solution
First the switch learns from the source address: P is on port 6. Q is unknown, so it **floods** the frame out of every other port; Q will receive it, and when Q replies the switch will learn Q's port too. Sending it back out of port 6 would be pointless, because that is where it came from, and throwing it away would lose the message.
:::
:::

## Routers {#sec-router}

A switch moves frames around *inside* one network. But your school's website lives in a different network, perhaps in another city. Something has to connect networks to each other.

::: definition Router {#def-router}
A **router** connects two or more **different networks** and forwards **packets** between them. It reads the destination **IP address** in each packet, decides which neighbouring network or router is the next step towards that address, and sends the packet there.
:::

You met routers in [[how-the-internet-works/addresses-and-routers]], passing packets from network to network across the internet. Every LAN that is connected to the internet has at least one router at its edge. Devices in the LAN send every packet for the outside world to the router, which is why the router's address is called the **default gateway**: the way out.

A device decides for itself whether a packet can be delivered locally or must go to the router, by comparing the destination address with its own. In many home and school networks, all the devices on the LAN share the first three numbers of their IP address (for example `192.168.1.`); the real rule uses something called a subnet mask, which you will meet in [[networks-advanced/routing]], but for these networks it comes to the same thing.

::: example Local or through the router? {#ex-router}
A laptop has the IP address `192.168.1.20`, and devices on its LAN share the first three numbers. Should it send packets to `192.168.1.7`, `192.168.1.254`, `192.168.2.7` and `203.0.113.50` directly, or through the router?
::: solution
We split each address at the dots and compare the first three parts with a list slice, `[:3]`.

```python
def same_network(a, b):
    return a.split(".")[:3] == b.split(".")[:3]

me = "192.168.1.20"
for dest in ["192.168.1.7", "192.168.1.254", "192.168.2.7", "203.0.113.50"]:
    if same_network(me, dest):
        print(dest, "-> on my network: send it directly")
    else:
        print(dest, "-> another network: send it to the router")
```

Output:

```text
192.168.1.7 -> on my network: send it directly
192.168.1.254 -> on my network: send it directly
192.168.2.7 -> another network: send it to the router
203.0.113.50 -> another network: send it to the router
```

`192.168.2.7` looks very like our own address, but its third number is different, so it is on a different network and must go via the router. The router itself is on our LAN too — in many homes it is `192.168.1.254` or `192.168.1.1`.
:::
:::

Switch or router? The two are easy to mix up, so here they are side by side.

| | switch | router |
|---|---|---|
| connects | devices within **one** network (a LAN) | **different** networks (a LAN to the internet, or one network to another) |
| unit of data | frame | packet |
| address it reads | MAC address | IP address |
| how it decides | its MAC address table, learnt from traffic | its routing table: which neighbour is the next step towards each network |
| where you find it | in a cupboard on each floor of a school | at the edge of every LAN, and throughout the internet |

::: warning "The router is the internet"
The box in your hallway that people call "the router" or "the Wi-Fi" usually contains **four or five devices in one case**: a **router** that joins your home network to your internet provider's, a small **switch** with a few sockets for cables, a **wireless access point** that provides the Wi-Fi, a **modem** that turns data into signals on the telephone line or cable to the street, and a **firewall** ([[networks-and-security/defences]]). When "the Wi-Fi isn't working", it might be any of these — or the internet provider's network, or the website. Your devices can still talk to each other through the switch and access point even when the link to the internet is down, which is why the printer may work when web pages do not.
:::

## Wireless access points {#sec-wap}

Laptops, phones and tablets mostly join the network without a cable.

::: definition Wireless access point (WAP) {#def-wap}
A **wireless access point** (**WAP**) connects wireless devices to a wired network. It sends and receives radio signals to and from the devices within its range and passes their data to and from a switch over a cable. Its network is identified by a name, the **SSID**, and is usually protected by a password and encryption.
:::

A WAP's range is limited — typically a few tens of metres indoors, less through thick walls — so a school has many of them, one or two in every corridor or large room, all cabled back to switches. They all broadcast the same network name, and a laptop carried from one classroom to the next moves from one access point to another without you noticing. Because radio signals pass through walls and anyone nearby can receive them, wireless networks need encryption; [[networks-and-security/wired-and-wireless]] compares wireless and wired links in detail.

## Cables {#sec-cables}

Finally, the links themselves. Three kinds of cable carry almost all wired network traffic.

- **Twisted pair copper cable**, the familiar "Ethernet cable" with a plastic clip on each end, has eight thin copper wires twisted together in pairs. Twisting the pairs reduces interference from other cables and electrical equipment. It connects computers to switches over distances up to about 100 metres.
- **Fibre-optic cable** carries data as pulses of **light** along a thin strand of glass. Light can travel kilometres along the glass without fading much, and electrical interference does not affect it, so fibre is used between buildings, between cities, and in the cables laid across the oceans that carry most of the internet's traffic between continents. It is more expensive and harder to join than copper.
- **Coaxial cable**, with one copper core inside a metal shield, is used for cable TV and some home broadband connections.

The table compares copper and fibre; speeds, Wi-Fi and mobile data come in [[networks-and-security/wired-and-wireless]].

| | twisted pair copper | fibre optic |
|---|---|---|
| carries data as | electrical signals | pulses of light |
| typical length of one run | up to about 100 m | many kilometres |
| affected by electrical interference | a little (twisting helps) | no |
| cost and ease of fitting | cheap, easy to cut and fit | more expensive, needs special tools |
| typical use | computer to switch in a room | between buildings, cities and continents |

## Following a message through the hardware {#sec-journey}

We now know every piece of hardware a message passes through. Let us put them together.

::: example From the library laptop to the printer, and to the website {#ex-journey}
In the opening of this chapter, a laptop in the school library sent a document to the library printer, and then loaded the school website from a server in a data centre. List the hardware each message passes through, and what each piece does.
::: solution
**To the printer.** The printer is on the same LAN.

1. The laptop's **wireless NIC** turns the data into radio signals, addressed to the printer's MAC address.
2. The **wireless access point** in the library receives them and passes the frame to its **switch** over a copper cable.
3. The **switch** looks up the printer's MAC address in its table and sends the frame out of the one port with the printer's cable.
4. The printer's **NIC** receives it. The message never leaves the school's LAN and never reaches a router.

**To the website.** The server is on a different network.

1. The laptop sees that the server's IP address is not on its own network, so it sends the packet to the **default gateway**, the school's router — inside a frame addressed to the *router's* MAC address.
2. **Access point → switch → (perhaps more switches) → router**: the switches deliver the frame to the router.
3. The **school's router** reads the destination IP address and sends the packet to the internet provider's network, often over a **fibre** link.
4. **Many routers** in the internet's mesh each send the packet one step closer.
5. At the data centre, a **router** passes the packet into the data centre's LAN, where **switches** deliver it to the **server's NIC**.

Notice the division of labour: **switches use MAC addresses to deliver within a network; routers use IP addresses to choose the way between networks.** At every router the packet is put into a new frame with new MAC addresses for the next link, but its IP addresses stay the same all the way.
:::
:::

::: widget graph
nodes: Laptop@0,2; Access point@1,2; Library switch@2,2; Printer@3,2; School router@2,1; Provider router@1,1; Router X@0,1; Router Y@1,0.5; Data centre router@1,0; Server switch@2,0; Web server@3,0
edges: Laptop-Access point; Access point-Library switch; Library switch-Printer; Library switch-School router; School router-Provider router; Provider router-Router X; Provider router-Router Y; Router X-Data centre router; Router Y-Data centre router; Data centre router-Server switch; Server switch-Web server
algorithm: bfs
start: Laptop
title: The hardware between a laptop and a web server
caption: Step through a search from the laptop. The printer is reached in three steps without leaving the school; the web server needs eight, through four routers. Between the provider's router and the data centre there are two routes (via X or via Y): this is the internet's mesh, which lets packets go round a broken link.
:::

::: quiz
Which device would you need to connect a school's LAN to the internet?
- [ ] A switch
- [ ] A wireless access point
- [x] A router
- [ ] A network interface card
::: solution
Joining two different networks — here the school's LAN and the internet provider's network — is the job of a **router**. A switch joins devices *within* a LAN, an access point lets wireless devices join a LAN, and a NIC connects one device to a network.
:::
:::

::: history
In 1973 Robert Metcalfe and David Boggs at the Xerox Palo Alto Research Center in California designed a way to connect the lab's new personal computers and laser printers in one building. They called it **Ethernet**, after the "ether" that nineteenth-century scientists had imagined carrying light waves. In the first Ethernet every computer was attached to one shared cable; today's Ethernet uses twisted pair or fibre and switches, and is thousands of times faster, but it is still called Ethernet and its frames still carry 48-bit source and destination addresses. A few years earlier, in 1966, Charles Kao had shown that glass fibres pure enough could carry light signals over long distances; his work led to the fibre-optic cables of today's internet and won him a share of the 2009 Nobel Prize in Physics.
:::

## Where this leads {#sec-leads}

The hardware moves the bits, but the devices must also agree on *how* to talk: what a frame or a packet looks like, who speaks first, and what to do when data goes missing. These agreements are called protocols, and they are the subject of [[networks-and-security/protocols-and-layers]]. MAC addresses and IP addresses are compared properly in [[networks-and-security/ip-and-dns]], and the trade-offs between copper, fibre, Wi-Fi and mobile data in [[networks-and-security/wired-and-wireless]]. Inside a router — how its routing table is built and how it picks the next step — is the subject of [[networks-advanced/routing]].

::: summary
- A **network interface card** connects a device to a network; each interface has a unique 48-bit **MAC address**, written as 12 hex digits.
- A **switch** joins the devices of one LAN. It **learns** which port leads to each MAC address from the *source* of incoming frames, sends each frame only out of the right port, and **floods** frames for unknown addresses.
- A **router** joins **different networks** and forwards packets using their destination **IP address**; the router at the edge of a LAN is its **default gateway**.
- A **wireless access point** connects wireless devices to a wired LAN; a home "router" box usually combines a router, switch, access point, modem and firewall.
- **Twisted pair copper** cables are cheap and run up to about 100 m; **fibre-optic** cables carry light over kilometres without interference.
- Switches deliver within a network using MAC addresses; routers choose the way between networks using IP addresses.
:::

## Exercises

::: exercise Match the device {level=1}
Name the device that does each job.

1. Lets a tablet join the school network without a cable.
2. Sends a frame only to the port where its destination device is.
3. Gives a device its MAC address and turns its data into signals.
4. Passes packets from a home network to the internet provider's network.
::: solution
1. A **wireless access point**.
2. A **switch**.
3. A **network interface card** (NIC).
4. A **router**.
:::
:::

::: exercise Hex digits in a MAC address {level=1 check="12"}
A MAC address has 48 bits. Each hexadecimal digit stands for 4 bits. How many hex digits are needed to write a MAC address? (Enter the number of digits.)
::: solution
$48 \div 4 = $ **12** hex digits, usually written in six pairs separated by colons or dashes, such as `00:1A:2B:3C:4D:5E`.
:::
:::

::: exercise Copper or fibre? {level=1}
Which kind of cable would you choose for each link, and why?

1. From a desk computer to the switch in the same classroom.
2. Between two school buildings 400 metres apart.
3. A link that runs next to large electric motors in a factory.
::: solution
1. **Twisted pair copper**: cheap, easy to fit and the distance is short.
2. **Fibre**: copper Ethernet runs are limited to about 100 m, while fibre carries light for kilometres.
3. **Fibre**: light is not affected by electrical interference from the motors.
:::
:::

::: exercise Predict the switch {level=2}
A new switch with an empty table receives these frames, written (source, destination, port): `("B", "D", 2)`, `("D", "B", 4)`, `("A", "D", 1)`, `("C", "A", 3)`. Using [[#alg-switch]], say what happens to each frame and write down the final table. Check with the program in [[#ex-switch]].
::: solution
```python
table = {}
frames = [("B", "D", 2), ("D", "B", 4), ("A", "D", 1), ("C", "A", 3)]
for src, dst, port in frames:
    table[src] = port
    if dst in table:
        print(f"{src} to {dst}: port {table[dst]}")
    else:
        print(f"{src} to {dst}: flood")
print(table)
```

```text
B to D: flood
D to B: port 2
A to D: port 4
C to A: port 1
{'B': 2, 'D': 4, 'A': 1, 'C': 3}
```

The first frame is flooded because D is unknown. The second teaches the switch that D is on port 4 and goes straight to B on port 2. A's frame goes straight to D, and C's frame to A, whose port the switch learnt one frame earlier.
:::
:::

::: exercise Find the bug {level=2}
A student's learning switch sends frames back to where they came from. Run it, explain the bug and fix it.

```python
table = {}
frames = [("A", "C", 1), ("C", "A", 3), ("B", "A", 2)]
for src, dst, port in frames:
    table[dst] = port
    if dst in table:
        print(f"{src} to {dst}: port {table[dst]}")
    else:
        print(f"{src} to {dst}: flood")
```
::: solution
Output:

```text
A to C: port 1
C to A: port 3
B to A: port 2
```

Every frame is sent out of the port it arrived on. The bug is `table[dst] = port`: the switch records the **destination** as being on the arrival port, which is wrong — the frame *came from* the source, so it is the **source** that is on that port. And because the destination has just been put into the table, the `if` is always true, so the switch never floods. The fix is one word:

```python
    table[src] = port
```

after which the output is `A to C: flood`, `C to A: port 1`, `B to A: port 1`, which is correct.
:::
:::

::: exercise Which addresses need the router? {level=2 check="3"}
A computer has the address `10.0.5.12`, and the devices on its LAN share the first three numbers. Which of these destinations must its packets go to through the router: `10.0.5.1`, `10.0.6.12`, `10.0.5.200`, `10.1.5.12`, `198.51.100.4`? (Enter how many need the router.)
::: solution
Compare the first three numbers with `10.0.5`:

- `10.0.5.1` — same: direct.
- `10.0.6.12` — third number differs: **router**.
- `10.0.5.200` — same: direct.
- `10.1.5.12` — second number differs: **router**.
- `198.51.100.4` — completely different: **router**.

**3** destinations need the router. You can check with `same_network` from [[#ex-router]]: it prints `True` for the first and third and `False` for the others.
:::
:::

::: exercise Hub versus switch {level=3 check="280"}
An old office network has 8 devices on a hub. During one minute each device sends 5 frames to other devices. A hub repeats every frame to every port except the one it arrived on. How many copies of frames does the hub send out during that minute? How many would a switch send, once it has learnt every address? Write a short program to check. (Enter the number for the hub.)
::: solution
There are $8 \times 5 = 40$ frames. The hub sends each one out of the other 7 ports: $40 \times 7 = $ **280** copies. A switch that knows every address sends each frame out of one port: 40 copies.

```python
devices = 8
messages = 5
sent = devices * messages
hub_copies = sent * (devices - 1)
switch_copies = sent
print(sent, hub_copies, switch_copies)
```

```text
40 280 40
```

With the hub, every cable carries every frame, so the network slows down as more devices are added, and every device can see every other device's data. The switch sends seven times fewer copies here, and the advantage grows with the number of devices.
:::
:::

::: exercise Kit for a café {level=3}
A café wants: two tills connected by cable, a card reader and a tablet for orders using Wi-Fi, free Wi-Fi for customers, and an internet connection. List the hardware it needs and say what each item does. Why would it be wise to keep the customers' Wi-Fi on a separate network from the tills?
::: solution
- A **router** (with a **modem**) to connect the café's LAN to the internet provider: the default gateway for every device.
- A **switch** — the few ports built into the router box may be enough — with **twisted pair copper cables** to the two tills.
- A **wireless access point** (also often built into the router box) for the card reader, the tablet and the customers.
- A **NIC** in every device; the tills, reader and tablet already have them built in.

The tills and card reader handle payments, while customers' phones are devices the café knows nothing about, and any of them might carry malware. Putting customers on a separate **guest network** — many routers can offer a second network name for this — means their devices can reach the internet but cannot even see the tills. Keeping different groups of devices apart is one of the defences you will meet in [[networks-and-security/defences]].
:::
:::
