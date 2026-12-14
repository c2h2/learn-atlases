A student in a school in Leeds opens a page whose server is in Singapore. The request leaves her laptop in a packet with the server's IP address on it, and about a tenth of a second later the reply is back. Between the two, the packet passed through perhaps fifteen routers, belonging to her school, a regional network, two or three long-distance carriers and a data centre. Here is the surprising part: **none of those routers knew the whole route.** Each one looked at the destination address, made a single decision — "send it out of this cable, towards that neighbour" — and forgot about the packet. The route emerged from fifteen local decisions, like a traveller who follows the road sign at each junction without ever seeing a map.

This chapter is about how those decisions are made. In [[networks-advanced/tcp-ip-stack]] we saw that the internet layer's job is to get a packet to the right host across many networks; in [[networks-and-security/network-hardware]] you met the router as the box that joins networks. Now we look inside it: how IP addresses are grouped into **networks and subnets** with a **subnet mask**, how a router chooses where to send a packet using a **routing table** and the rule of the **longest matching prefix**, how routers **learn** their tables from each other, and how the internet copes with having run out of the old 32-bit addresses — through **network address translation** and **IPv6**.

## Hops, routing tables and forwarding

Each step a packet takes from one router to the next is called a **hop**. At every hop the router does the same thing.

::: definition Routing table {#def-routing-table}
A **routing table** is a list of entries kept by a router (and by every host). Each entry says: for packets whose destination lies in this **network** (written as a prefix such as `10.1.0.0/16`), send them to this **next hop** (the IP address of a neighbouring router, or "directly connected": deliver on the local network) through this **interface** (which port or radio of the router), and it may record a **metric** (how costly the route is). An entry for `0.0.0.0/0`, which matches every address, is the **default route**: where to send packets that match nothing more specific.
:::

**Forwarding** is the act of looking up a packet's destination in the table and sending it on. **Routing** is the larger job of building the tables in the first place, so that the forwarding decisions add up to good routes. Forwarding happens for every packet, millions of times a second in a large router, so it must be fast; routing happens in the background whenever the network changes.

While forwarding, the router also decreases the packet's **time to live** (TTL) by one. If the TTL reaches $0$, the router throws the packet away and sends an error message back to the source. This guarantees that a packet caught in a loop — because two routers' tables briefly disagree — cannot circle for ever. The tool `traceroute` (`tracert` on Windows) uses this deliberately: it sends packets with TTL $1, 2, 3, \dots$ and lists the routers whose error messages come back, revealing the path hop by hop.

::: example A packet's TTL {#ex-ttl}
A packet leaves a laptop with TTL $64$ and reaches the server after passing through $15$ routers. What is its TTL when it arrives? And what is the largest number of routers a packet with TTL $64$ can pass through?
::: solution
Each router decreases the TTL by one, so the packet arrives with $64 - 15 = 49$. A router that decreases the TTL to $0$ discards the packet instead of forwarding it. The 64th router would decrease it from $1$ to $0$ and drop it, so a packet can pass through at most $63$ routers and still be delivered. Paths across the internet are rarely more than about $30$ hops, so $64$ leaves plenty of room while still killing looping packets quickly.
:::
:::

## Networks, prefixes and subnet masks

A routing table cannot hold an entry for each of the billions of hosts on the internet. Instead addresses are given out in **blocks**: every address in a block shares the same first bits, and a router needs only one entry for the whole block. This is the same idea as postcodes: a sorting office in Leeds does not need a list of every house in Scotland, only a rule "postcodes starting EH go to the Edinburgh van".

An IPv4 address is $32$ bits, written as four bytes in denary separated by dots (**dotted decimal**): `192.168.10.77` is

$$
\underbrace{11000000}_{192}\;\underbrace{10101000}_{168}\;\underbrace{00001010}_{10}\;\underbrace{01001101}_{77}.
$$

::: definition Network prefix and subnet mask {#def-subnet-mask}
A **network** (or **subnet**) is a block of IP addresses that agree in their first $p$ bits, the **network part** or **prefix**; the remaining $32 - p$ bits are the **host part**. It is written in **CIDR notation** as the first address followed by `/p`, for example `192.168.10.0/24`. The **subnet mask** is the 32-bit number with $p$ ones followed by $32 - p$ zeros; for `/24` it is `255.255.255.0`. In each network, the address with all host bits $0$ is the **network address** and the one with all host bits $1$ is the **broadcast address**, so a `/p` network has $2^{32-p} - 2$ addresses for hosts.
:::

A mask is just a pattern of ones then zeros, so each byte of a mask can only be one of nine values: $0, 128, 192, 224, 240, 248, 252, 254, 255$. Try them in the figure.

::: widget binary
bits: 8
value: 240
hex: false
title: One byte of a subnet mask
caption: This is the last byte of the mask for a `/28` network: four ones (network) then four zeros (host), $240$. Switch the bits so that the ones stay together at the left: which denary values can you make? A byte with a $0$ followed later by a $1$, such as $10110000_2$, is never a valid mask byte.
:::

::: theorem Same network test {#thm-same-network}
Two addresses $a$ and $b$ are on the same network with mask $m$ if and only if

$$
a \land m = b \land m,
$$

where $\land$ is the bitwise AND. The value $a \land m$ is the network address of $a$.
:::

::: proof
ANDing with $1$ keeps a bit and ANDing with $0$ clears it. So $a \land m$ keeps the first $p$ bits of $a$ and sets the rest to $0$: it is exactly the network address of $a$. Two addresses give the same result exactly when their first $p$ bits are equal, which is the definition of being in the same `/p` network.
:::

A host uses this test every time it sends a packet. If the destination is on its own network, it delivers the frame directly (finding the destination's MAC address with a protocol called ARP). If not, it sends the frame to its **default gateway** — the router — and lets the router deal with it.

::: example Same subnet or not? {#ex-same-subnet}
A school network uses `192.168.10.0/25`. Are `192.168.10.77` and `192.168.10.130` on this network? Give the mask, the network address of each, and the number of host addresses in a `/25`.
::: solution
The mask has $25$ ones: `11111111.11111111.11111111.10000000` $=$ `255.255.255.128`. Only the last byte matters, since the first three bytes are kept whole:

| address | last byte in binary | AND $10000000$ | network |
|---|---|---|---|
| `192.168.10.77` | $01001101$ | $00000000$ | `192.168.10.0` |
| `192.168.10.130` | $10000010$ | $10000000$ | `192.168.10.128` |

So `.77` is on `192.168.10.0/25` but `.130` is on a different network, `192.168.10.128/25`. A packet between them must go through a router. A `/25` has $2^{32-25} = 128$ addresses, of which $126$ are for hosts (`.0` is the network address and `.127` the broadcast address).

The same calculation in Python, working with strings of bits:

```python
def to_bits(address):
    """'192.168.10.77' -> a 32-character string of 0s and 1s."""
    return "".join(format(int(part), "08b") for part in address.split("."))

def to_dotted(bits):
    return ".".join(str(int(bits[i:i + 8], 2)) for i in range(0, 32, 8))

def network_of(address, prefix_length):
    bits = to_bits(address)
    return to_dotted(bits[:prefix_length] + "0" * (32 - prefix_length))

for a in ["192.168.10.77", "192.168.10.130"]:
    print(a, to_bits(a), "network", network_of(a, 25))
print("mask /25 =", to_dotted("1" * 25 + "0" * 7))
```

Output:

```text
192.168.10.77 11000000101010000000101001001101 network 192.168.10.0
192.168.10.130 11000000101010000000101010000010 network 192.168.10.128
mask /25 = 255.255.255.128
```
:::
:::

::: warning `/24` is not "24 computers"
The number after the slash is the number of **network bits**, not the number of hosts. A `/24` has $32 - 24 = 8$ host bits and so $2^8 - 2 = 254$ host addresses; a `/26` has $6$ host bits and $62$ hosts. A *larger* prefix length means a *smaller* network. A second common slip is forgetting the $-2$: the all-zeros and all-ones host addresses are reserved.
:::

Dividing a block into smaller networks is called **subnetting**. A school given `192.168.5.0/24` might split it into four `/26` subnets — one each for staff, students, the library and printers — by borrowing two host bits as extra network bits: `192.168.5.0/26`, `192.168.5.64/26`, `192.168.5.128/26` and `192.168.5.192/26`. Traffic between the subnets passes through a router, where rules can control it (students' devices cannot reach the staff records server, for example). The reverse, describing many neighbouring networks with one shorter prefix, is called **aggregation**: a provider that owns all of `10.0.0.0/8` can tell the rest of the internet about one route instead of thousands.

## Longest prefix match

Because blocks nest inside blocks, an address can match several entries in a table. A router picks the most specific one.

::: algorithm Forwarding by longest prefix match {#alg-lpm}
```text
FUNCTION NextHop(table, destination)
    best ← null
    FOR each entry (network/p, nextHop) in table
        IF the first p bits of destination equal the first p bits of network THEN
            IF best = null OR p > best.p THEN
                best ← entry
            ENDIF
        ENDIF
    ENDFOR
    RETURN best.nextHop        // the default route 0.0.0.0/0 always matches
ENDFUNCTION
```
:::

The longest match is the most specific information the router has. Suppose a router knows that all of `10.0.0.0/8` lies beyond router B, except for `10.1.0.0/16`, which is reached through router C, and `10.1.2.0/24`, which is its own local network. The more specific entries are the exceptions to the broader ones, so they must win. Python's `ipaddress` module understands networks and prefixes, which makes the algorithm short:

```python
import ipaddress

table = [
    ("10.0.0.0/8",  "router B"),
    ("10.1.0.0/16", "router C"),
    ("10.1.2.0/24", "deliver on local network"),
    ("0.0.0.0/0",   "ISP (default route)"),
]
routes = [(ipaddress.ip_network(prefix), hop) for prefix, hop in table]

def next_hop(destination):
    address = ipaddress.ip_address(destination)
    best = None
    for network, hop in routes:
        if address in network:                       # the first prefix_len bits agree
            if best is None or network.prefixlen > best[0].prefixlen:
                best = (network, hop)
    return best

for d in ["10.1.2.9", "10.1.7.7", "10.200.0.1", "198.51.100.20"]:
    network, hop = next_hop(d)
    print(f"{d:15} matches {str(network):12} -> {hop}")
```

Output:

```text
10.1.2.9        matches 10.1.2.0/24  -> deliver on local network
10.1.7.7        matches 10.1.0.0/16  -> router C
10.200.0.1      matches 10.0.0.0/8   -> router B
198.51.100.20   matches 0.0.0.0/0    -> ISP (default route)
```

::: example Matching by hand {#ex-lpm-hand}
Using the table above, explain which entries match `10.1.7.7` and why the router sends it to router C.
::: solution
In binary, `10.1.7.7` begins `00001010 00000001 00000111`. It matches `10.0.0.0/8` (the first $8$ bits are `00001010`), and `10.1.0.0/16` (the first $16$ bits are `00001010 00000001`), and the default route (no bits need to agree). It does **not** match `10.1.2.0/24`, because its third byte is $7 = 00000111_2$, not $2 = 00000010_2$. Of the three matches the longest prefix is $/16$, so the packet goes to router C.
:::
:::

A real backbone router holds around a million routes, so it cannot loop through them one by one as our program does. It stores them in a **trie** (a tree that branches on each bit of the address) or in special memory hardware that compares the address with every entry at once, so that a lookup takes nanoseconds. The rule being computed is exactly the same.

::: quiz
A router has entries for `172.16.0.0/12` → R1, `172.16.64.0/18` → R2 and `0.0.0.0/0` → R3. Where does it send a packet for `172.16.100.5`?
- [ ] R1, because it is listed first
- [x] R2
- [ ] R3, the default route
- [ ] it drops the packet, because two entries match
::: solution
`172.16.100.5` is in `172.16.0.0/12` (which covers `172.16.0.0` to `172.31.255.255`) and in `172.16.64.0/18` (which covers `172.16.64.0` to `172.16.127.255`, since $100$ lies between $64$ and $127$). Both match, and the longer prefix, $/18$, wins: R2. Order in the table does not matter, and several matches are normal.
:::
:::

## How routers learn their tables

A small office router can be given its table by hand: "the local network is here; everything else goes to the internet provider". These are **static routes**. They are simple, but they cannot react when a link fails. Larger networks use **routing protocols**, in which routers tell each other what they know and compute their tables automatically. There are two classic families.

### Distance vector: tell your neighbours what you can reach

In a **distance-vector** protocol, each router keeps a vector of its best known distances to every destination and, regularly, sends this vector to its **neighbours** only. A router that hears from neighbour $n$ that $n$ can reach $x$ at distance $D_n(x)$, over a link of cost $c(n)$, knows it could reach $x$ at cost $c(n) + D_n(x)$ by sending via $n$. It keeps the best option:

$$
D(x) = \min_{\text{neighbours } n}\bigl(c(n) + D_n(x)\bigr).
$$ {#eq-bellman-ford}

This is the **Bellman–Ford** equation. The Routing Information Protocol (RIP), one of the oldest routing protocols still in use, works this way, with every link costing $1$ so that distance means hop count.

Here is a simulation on a network of five routers. In each round every router receives its neighbours' vectors from the previous round and applies [[#eq-bellman-ford]]; we print router A's table each round.

```python
links = {("A", "B"): 1, ("A", "C"): 4, ("B", "C"): 2, ("B", "D"): 5,
         ("C", "D"): 1, ("D", "E"): 3, ("C", "E"): 6}
routers = ["A", "B", "C", "D", "E"]
cost = {}
for (x, y), c in links.items():
    cost.setdefault(x, {})[y] = c
    cost.setdefault(y, {})[x] = c

INF = float("inf")
# At the start each router knows only itself.
dist = {r: {s: (0 if s == r else INF) for s in routers} for r in routers}
hop = {r: {r: "-"} for r in routers}

for round_number in range(1, 10):
    old = {r: dict(dist[r]) for r in routers}        # vectors sent by the neighbours this round
    changed = False
    for r in routers:
        for dest in routers:
            for n, c in cost[r].items():             # try going via each neighbour n
                if c + old[n][dest] < dist[r][dest]:
                    dist[r][dest] = c + old[n][dest]
                    hop[r][dest] = n
                    changed = True
    row = [d + ": " + str(dist["A"][d]) + " via " + hop["A"].get(d, "?") for d in routers[1:]]
    print("round", round_number, "| A's table |", ", ".join(row))
    if not changed:
        break
```

Output:

```text
round 1 | A's table | B: 1 via B, C: 4 via C, D: inf via ?, E: inf via ?
round 2 | A's table | B: 1 via B, C: 3 via B, D: 5 via C, E: 10 via C
round 3 | A's table | B: 1 via B, C: 3 via B, D: 4 via B, E: 8 via C
round 4 | A's table | B: 1 via B, C: 3 via B, D: 4 via B, E: 7 via B
round 5 | A's table | B: 1 via B, C: 3 via B, D: 4 via B, E: 7 via B
```

::: example Watching the news spread {#ex-dv-rounds}
Explain the changes in A's table between rounds 1 and 4.
::: solution
**Round 1.** A hears only that B and C exist (their vectors say "distance $0$ to myself"), so it knows B at $1$ and C at $4$, over the direct links. D and E are still unknown.

**Round 2.** B's vector from round 1 says "C at $2$", so A finds C via B at $1 + 2 = 3$, better than the direct $4$. C's round-1 vector says "D at $1$, E at $6$", so A learns D at $4 + 1 = 5$ and E at $4 + 6 = 10$, both via C.

**Round 3.** B now reports D at $3$ (via C, which B learned in round 2), so A finds D via B at $1 + 3 = 4$. C now reports E at $4$ (via D), so A has E via C at $4 + 4 = 8$.

**Round 4.** B reports E at $6$ (B→C→D→E $= 2 + 1 + 3$), so A gets E via B at $7$. After that nothing improves, and in round 5 no router changes anything, so the tables have **converged**. Good news travels one hop per round, which is why the cheap route to the farthest router took four rounds to arrive.
:::
:::

Distance-vector protocols are simple, but they have a famous weakness. If a link **fails**, a router may hear from a neighbour an old route that actually went back through itself, and the two routers then keep increasing their distances by small steps, each believing the other has a route: the **count-to-infinity** problem. RIP limits it by treating $16$ hops as "unreachable", and by not advertising a route back to the neighbour it was learned from (**split horizon**).

### Link state: tell everyone your links, then compute

In a **link-state** protocol, each router tells **every** router in the network about its own links and their costs, by flooding small messages. Soon every router holds the same complete map of the network, and each one runs **Dijkstra's algorithm** ([[algorithms-2/shortest-paths]]) on the map to compute the shortest path to every destination. The first hop of each path goes into its routing table. OSPF (Open Shortest Path First), widely used inside large organisations and providers, works this way. Link-state protocols converge quickly after a failure, because the news of the failure reaches everyone directly, at the price of more memory and computation in each router.

::: widget graph
nodes: A@0,1; B@1,2; C@1,0; D@2,1; E@3,0
edges: A-B:1; A-C:4; B-C:2; B-D:5; C-D:1; D-E:3; C-E:6
algorithm: dijkstra
start: A
caption: The five routers of the distance-vector simulation, as router A sees them in a link-state protocol. Step through Dijkstra's algorithm from $A$: it settles B ($1$), C ($3$), D ($4$) and E ($7$) — exactly the distances the distance-vector simulation reached after four rounds. The first hop on every shortest path is B, so A's routing table sends everything via B — even packets for its neighbour C, because the direct link costs $4$. Change the start to $E$ and work out E's table.
:::

### Between organisations

The internet is made of tens of thousands of **autonomous systems** — networks run by one organisation, such as an internet provider, a university or a large company — each with its own internal routing protocol. Between them runs a single protocol, **BGP** (Border Gateway Protocol). BGP is a path-vector protocol: an autonomous system advertises to its neighbours which blocks of addresses it can reach and the list of autonomous systems along the way. The choice of route between organisations is driven partly by business agreements (who pays whom to carry traffic), not only by distance. Because routers believe what their neighbours announce, a mistaken announcement can send traffic the wrong way — which is why providers filter the announcements they accept and increasingly check them against signed records of who owns which addresses.

## Running out of addresses: NAT and IPv6

$32$ bits give $2^{32} = 4\,294\,967\,296$ IPv4 addresses — fewer than the number of people on Earth, never mind phones, laptops, televisions and sensors. The central pool of unallocated IPv4 addresses ran out in 2011. Two solutions keep the internet growing.

### Private addresses and network address translation

Three blocks are reserved for **private** use and are never routed on the public internet: `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`. Millions of homes and schools reuse the same private addresses inside their networks. Their router has **one public address** and translates.

::: definition Network address translation (NAT) {#def-nat}
**Network address translation** is done by a router between a private network and the internet. For each outgoing packet it replaces the private source address and port with its own public address and a port it chooses, and records the pair in a **translation table**. For each reply, it looks up the destination port in the table and puts back the private address and port, so the reply reaches the right device.
:::

::: example A NAT table {#ex-nat}
A home router has public address `203.0.113.50`. A laptop at `192.168.1.20` (port $51200$) and a phone at `192.168.1.21` (port $51200$) both open connections to a web server `198.51.100.80:443`. Show the translation table and the addresses on a reply to the phone.
::: solution
The router must give the two connections different public ports, because they share one public address:

| inside (private) | outside (public) | remote |
|---|---|---|
| `192.168.1.20:51200` | `203.0.113.50:40001` | `198.51.100.80:443` |
| `192.168.1.21:51200` | `203.0.113.50:40002` | `198.51.100.80:443` |

The server sees two connections from `203.0.113.50`, on ports $40001$ and $40002$; it knows nothing of the private addresses. A reply to the phone arrives addressed to `203.0.113.50:40002`. The router finds $40002$ in its table and rewrites the destination to `192.168.1.21:51200` before sending it on to the home network.
:::
:::

NAT saved IPv4, and it has a side effect that people often like: a device behind NAT cannot be contacted from outside unless it made the first move, because an incoming packet with no table entry has nowhere to go. But it breaks the original idea that every host can talk directly to every other, which makes peer-to-peer applications and game consoles harder to connect ([[networks-advanced/client-server-and-peer-to-peer]]). NAT is not a firewall, although it is often confused with one; we will see the difference in [[networks-advanced/network-security]].

### IPv6

The long-term fix is a bigger address.

::: definition IPv6 address {#def-ipv6}
An **IPv6 address** is $128$ bits, written as eight groups of four hexadecimal digits separated by colons, for example `2001:0db8:0000:0000:0000:ff00:0042:8329`. To shorten it, leading zeros in each group may be dropped, and **one** run of consecutive all-zero groups may be replaced by `::`, giving `2001:db8::ff00:42:8329`. Networks use prefixes exactly as in IPv4; a typical home or school network is a `/64`, leaving $64$ bits for hosts.
:::

$2^{128} \approx 3.4 \times 10^{38}$ — enough to give every device its own public address with no NAT. IPv6 also simplified the header (a fixed $40$ bytes, with fields routers do not need removed) and lets devices configure their own addresses. Because the two versions cannot talk to each other directly, the internet runs both side by side (**dual stack**): your device probably has an IPv4 and an IPv6 address right now. As of 2026, a large and growing share of traffic — close to half for some of the biggest services — arrives over IPv6.

::: example Shortening and expanding IPv6 addresses {#ex-ipv6}
(a) Shorten `2001:0db8:0000:0000:0000:ff00:0042:8329`. (b) Expand `fe80::1:0:0:5` to its full form. (c) Why may `::` be used only once?
::: solution
(a) Drop leading zeros: `2001:db8:0:0:0:ff00:42:8329`; replace the run of three zero groups: `2001:db8::ff00:42:8329`.

(b) The address shows $4$ groups (`fe80`, `1`, `0`, `5`), so `::` stands for $8 - 4 = 4$ zero groups: `fe80:0000:0000:0000:0001:0000:0000:0005`.

(c) If an address contained `::` twice, there would be no way to tell how many zero groups each one stands for. In `2001:db8::1:0:0:1` the `::` is unambiguous, but `2001::1::1` could mean `2001:0:1:0:0:0:0:1` or `2001:0:0:0:1:0:0:1` or others.

Python agrees:

```python
import ipaddress
a = ipaddress.ip_address("2001:0db8:0000:0000:0000:ff00:0042:8329")
print(a)
print(ipaddress.ip_address("fe80::1:0:0:5").exploded)
```

Output:

```text
2001:db8::ff00:42:8329
fe80:0000:0000:0000:0001:0000:0000:0005
```
:::
:::

::: history
The ARPANET of 1969 already routed packets with a distance-vector method: each switching computer regularly passed its table of delays to its neighbours. Edsger Dijkstra had published his shortest-path algorithm in 1959, and in 1980 the ARPANET moved to a link-state design that used it, because the distance-vector version reacted badly to changes — the forerunner of OSPF. Addresses were first handed out in fixed classes (whole `/8`, `/16` or `/24` blocks), which wasted them badly; in 1993 **classless inter-domain routing** (CIDR) introduced prefixes of any length, the `/p` notation of this chapter. The specification of IPv6 was first published in 1995, and the central pool of IPv4 addresses, held by the Internet Assigned Numbers Authority, was used up in February 2011.
:::

## Where this leads

You now know how a packet finds its way to a host. The next chapter, [[networks-advanced/client-server-and-peer-to-peer]], climbs back up to the programs at the two ends and asks how they should be organised. Routing tables and BGP announcements are also a security matter — a router that believes a false route can send traffic to the wrong place — which we return to in [[networks-advanced/network-security]]. The algorithms behind routing protocols, Dijkstra and Bellman–Ford, are developed in [[algorithms-2/shortest-paths]], and the university view of routing is in [Computer Science Atlas: routing](/a/cs/lesson.php?c=networks&l=routing).

::: summary
- A router **forwards** each packet by looking up its destination IP address in its **routing table** and sending it to the **next hop**; no router knows the whole route. The **TTL** stops packets looping for ever.
- An IPv4 address is $32$ bits. A **network** `a.b.c.d/p` is the block of addresses sharing the first $p$ bits; the **subnet mask** has $p$ ones; a `/p` has $2^{32-p} - 2$ host addresses.
- Two addresses are on the same network if and only if $a \land m = b \land m$ ([[#thm-same-network]]); otherwise packets between them go via a router.
- When several entries match, the router uses the **longest prefix match**: the most specific route wins; `0.0.0.0/0` is the default route.
- Routers learn routes from each other: **distance-vector** (tell neighbours your distances; Bellman–Ford; RIP) and **link-state** (tell everyone your links; Dijkstra; OSPF). **BGP** connects autonomous systems.
- **NAT** lets many devices with private addresses share one public address using a translation table; **IPv6** uses $128$-bit addresses written in hexadecimal, with `::` for one run of zero groups.
:::

## Exercises

::: exercise Counting hosts {level=1 check="62"}
How many host addresses are there in the network `10.20.30.0/26`? (Enter the number.)
::: solution
There are $32 - 26 = 6$ host bits, so $2^6 = 64$ addresses, of which the network address `10.20.30.0` and the broadcast address `10.20.30.63` are reserved: $64 - 2 = 62$ hosts.
:::
:::

::: exercise Network address {level=1}
Find the subnet mask and the network address for the host `172.16.45.200/20`.
::: solution
A `/20` mask is $20$ ones: `11111111.11111111.11110000.00000000` $=$ `255.255.240.0`. The first two bytes are kept: `172.16`. The third byte is $45 = 00101101_2$; AND with $11110000_2$ gives $00100000_2 = 32$. The last byte is ANDed with $0$. The network address is `172.16.32.0`, so the host is on `172.16.32.0/20` (addresses `172.16.32.0` to `172.16.47.255`).
:::
:::

::: exercise Default gateway or direct? {level=1}
A laptop has address `192.168.4.66` with mask `255.255.255.192`. For each destination, does it send the frame directly or to its default gateway? (a) `192.168.4.100`; (b) `192.168.4.130`; (c) `192.168.5.66`.
::: solution
The mask `255.255.255.192` is a `/26`: the last byte keeps its first two bits. The laptop's last byte is $66 = 01000010_2$, AND $11000000_2$ gives $01000000_2 = 64$, so its network is `192.168.4.64/26` (hosts `.65` to `.126`).

(a) $100 = 01100100_2$ → $64$: same network, **direct**. (b) $130 = 10000010_2$ → $10000000_2 = 128$: a different network (`192.168.4.128/26`), so send to the **default gateway** — even though the first three bytes match. (c) The third byte differs ($5$ instead of $4$), so it is on another network: send to the **default gateway**.
:::
:::

::: exercise Longest prefix match {level=2}
A router has this table:

| network | next hop |
|---|---|
| `0.0.0.0/0` | R1 |
| `131.10.0.0/16` | R2 |
| `131.10.128.0/17` | R3 |
| `131.10.200.0/24` | R4 |

Where does it send packets for (a) `131.10.200.9`, (b) `131.10.201.9`, (c) `131.10.100.9`, (d) `131.11.0.1`?
::: solution
The third byte decides between the `/16`, `/17` and `/24` entries. A `/17` keeps the first bit of the third byte: `131.10.128.0/17` covers third bytes $128$–$255$.

(a) Matches all four entries; the longest is `/24`: **R4**. (b) Third byte $201$: matches `/16` and `/17` (since $201 \ge 128$) but not the `/24` (which needs $200$): **R3**. (c) Third byte $100 < 128$: matches only `/16` and the default: **R2**. (d) Second byte $11$: matches only the default: **R1**.
:::
:::

::: exercise IPv6 notation {level=2}
(a) Shorten `2001:0db8:0000:0000:0001:0000:0000:0001` as much as the rules allow. (b) Expand `2001:db8:a::7` in full. (c) How many times more IPv6 addresses are there than IPv4 addresses? Give a power of $2$.
::: solution
(a) Without leading zeros: `2001:db8:0:0:1:0:0:1`. There are two runs of two zero groups; only one may become `::`. The standard (and Python's `ipaddress`) chooses the first when the runs are equally long: `2001:db8::1:0:0:1`.

(b) Four groups are shown, so `::` stands for four zero groups: `2001:0db8:000a:0000:0000:0000:0000:0007`.

(c) $2^{128} / 2^{32} = 2^{96}$ times as many — about $7.9 \times 10^{28}$.
:::
:::

::: exercise A NAT table {level=2}
A school's router has public address `198.51.100.9`. Two devices inside use three sockets — `10.0.0.5:52000`, `10.0.0.6:52000` and `10.0.0.5:52001` — and each opens a connection to `203.0.113.10:443`. The router gives out public ports starting at $61000$ in the order the connections open. (a) Fill in the translation table. (b) A packet arrives from `203.0.113.10:443` addressed to `198.51.100.9:61001`. Where does the router send it? (c) A packet arrives addressed to `198.51.100.9:61500`, which is not in the table. What happens, and why is this sometimes described as a security benefit?
::: solution
(a)

| inside | outside |
|---|---|
| `10.0.0.5:52000` | `198.51.100.9:61000` |
| `10.0.0.6:52000` | `198.51.100.9:61001` |
| `10.0.0.5:52001` | `198.51.100.9:61002` |

(b) Port $61001$ belongs to the second row, so the router rewrites the destination to `10.0.0.6:52000` and forwards it inside.

(c) There is no entry, so the router does not know which inside device it is for and drops it. Unrequested connections from outside therefore cannot reach the devices inside, which hides them. But this is a side effect of address sharing, not a designed security control: it does nothing about harmful content in replies to connections the inside devices *did* open, and it can be bypassed by configuration such as port forwarding. Proper filtering is the job of a firewall.
:::
:::

::: exercise Count to infinity {level=3}
Three routers are joined in a line, A — B — C, each link costing $1$, and the distance-vector tables have converged: A reaches C at distance $2$ via B, and B reaches C at $1$. Now the link B — C fails. B sees that its direct route has gone, but in the next exchange it hears A's vector, which still says "C at $2$". (a) What does B conclude, and why is it wrong? (b) Show the next few exchanges. (c) How does split horizon prevent this?
::: solution
(a) B applies the Bellman–Ford equation: via A it could reach C at $1 + 2 = 3$. So B records "C at $3$ via A". This is wrong because A's route to C went **through B**; nothing in the vector that A sends says so, and B does not know that A's route depends on B.

(b) A now hears B's "C at $3$" and, since B is A's next hop for C, updates to $1 + 3 = 4$. B hears A's $4$ and updates to $5$; A goes to $6$; and so on. Packets for C bounce between A and B until their TTL runs out, while the distances count upwards by $2$ each round. RIP stops the count when the distance reaches $16$, its value for "unreachable" — so it takes several rounds for both routers to give up.

(c) With **split horizon**, a router does not advertise a route back to the neighbour it learned it from. A learned its route to C from B, so it never tells B "C at $2$". When B's link fails, B hears nothing about C from A, marks C unreachable, tells A, and both tables are correct after one exchange. (Split horizon fixes loops of two routers; longer loops need further techniques, which is one reason link-state protocols are preferred in large networks.)
:::
:::

::: exercise Subnetting a school {level=3}
A school has been given `192.168.5.0/24`. It needs four subnets: staff (up to $50$ devices), students (up to $60$), library (up to $20$) and printers (up to $10$). (a) Show that four equal `/26` subnets work, and list each subnet's network address, first and last host address and broadcast address. (b) Write a Python program using `ipaddress` that prints the four subnets and their host ranges. (c) Could the school instead have made the student subnet a `/27`? Explain.
::: solution
(a) A `/26` has $2^6 - 2 = 62$ hosts, enough for every group. Borrowing $2$ bits from the host part of a `/24` gives $2^2 = 4$ subnets, each of $64$ addresses:

| subnet | network | first host | last host | broadcast |
|---|---|---|---|---|
| staff | `192.168.5.0/26` | `.1` | `.62` | `.63` |
| students | `192.168.5.64/26` | `.65` | `.126` | `.127` |
| library | `192.168.5.128/26` | `.129` | `.190` | `.191` |
| printers | `192.168.5.192/26` | `.193` | `.254` | `.255` |

(b)

```python
import ipaddress

block = ipaddress.ip_network("192.168.5.0/24")
names = ["staff", "students", "library", "printers"]
for name, net in zip(names, block.subnets(new_prefix=26)):
    hosts = list(net.hosts())
    print(f"{name:9} {str(net):17} hosts {hosts[0]} - {hosts[-1]}  broadcast {net.broadcast_address}")
```

Output:

```text
staff     192.168.5.0/26    hosts 192.168.5.1 - 192.168.5.62  broadcast 192.168.5.63
students  192.168.5.64/26   hosts 192.168.5.65 - 192.168.5.126  broadcast 192.168.5.127
library   192.168.5.128/26  hosts 192.168.5.129 - 192.168.5.190  broadcast 192.168.5.191
printers  192.168.5.192/26  hosts 192.168.5.193 - 192.168.5.254  broadcast 192.168.5.255
```

(c) No. A `/27` has $2^5 - 2 = 30$ host addresses, fewer than the $60$ students' devices. (The library and printers, however, would each fit in a `/27` — library $20 \le 30$, printers $10 \le 30$ — which would free a `/26`'s worth of addresses for future use. Using different prefix lengths for different subnets is called variable-length subnetting.)
:::
:::
