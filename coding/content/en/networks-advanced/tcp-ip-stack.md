You type a message to a friend who lives in another city — "MEET ME AT THE PARK" — and press send. Less than a second later it appears on their phone, complete and in the right order. Between your phone and theirs the message crossed your home Wi-Fi, a cable to your internet provider, perhaps a dozen routers owned by different companies, an undersea fibre or two, a mobile mast and a radio link. None of these pieces knows anything about chat apps, and most of them do not even know that your message is a message: they just move bits. Yet the message arrives intact. How?

The answer is a **protocol stack**: a set of protocols arranged in layers, each doing one part of the job and trusting the layer below it to do the rest. In [[networks-and-security/protocols-and-layers]] you met the idea of layers and the names TCP, IP and HTTP; in [[networks-and-security/ip-and-dns]] you met IP addresses and DNS. This chapter opens the stack up. We look at what each of the four layers of the **TCP/IP model** does, at the headers each layer adds to your data, at **ports** and **sockets**, which let one computer hold many conversations at once, and at how **TCP** turns an unreliable network that can lose, duplicate and reorder packets into a reliable, ordered stream of bytes — starting with its famous **three-way handshake**. We finish with **UDP**, the transport protocol that deliberately does much less.

## Four layers, one job each

The internet's design is usually described as four layers. Each layer offers a **service** to the layer above it and uses the service of the layer below it.

::: definition The TCP/IP model {#def-tcpip}
The **TCP/IP model** (also called the internet protocol suite) divides the work of networking into four layers. From top to bottom:

1. **Application layer** — the protocols that programs use to talk to each other about their own business: fetching web pages (HTTP, HTTPS), sending email (SMTP, IMAP), transferring files (FTP), looking up names (DNS).
2. **Transport layer** — delivers data between two **programs** on two hosts, identified by **port numbers**. TCP provides a reliable, ordered byte stream; UDP provides single messages with no guarantees.
3. **Internet layer** (network layer) — delivers **packets** from one **host** to another across many networks, identified by **IP addresses**, choosing a route hop by hop. The protocol is IP (version 4 or 6).
4. **Link layer** (network access layer) — moves **frames** across one physical link to the next device, identified by **MAC addresses**: Ethernet over a cable, Wi-Fi over radio.

A **host** is any device with an IP address that runs programs (a laptop, phone or server); a **router** is a device that forwards packets between networks.
:::

The key word in each line is *who* the layer delivers to. The link layer gets a frame to the next box along the cable. The internet layer gets a packet to the right computer, however far away. The transport layer gets data to the right program on that computer. The application layer is the program's own conversation.

| layer | delivers to | addresses | unit of data | examples |
|---|---|---|---|---|
| application | the other program, in its own language | names, URLs | message | HTTP, HTTPS, DNS, SMTP, IMAP, FTP, SSH |
| transport | the right program on a host | port numbers | segment (TCP), datagram (UDP) | TCP, UDP |
| internet | the right host, across networks | IP addresses | packet | IPv4, IPv6 |
| link | the next device on the same link | MAC addresses | frame | Ethernet, Wi-Fi |

::: theorem The layering principle {#thm-layering}
Each layer uses **only** the service of the layer directly below it and offers a service **only** to the layer directly above it. A layer on one host talks, through its header, only to the **same layer** on the other host; it does not read or change the headers of other layers.
:::

::: proof
This is a design rule rather than a mathematical fact, and the reason for it is independence. Because HTTP only asks TCP to "deliver these bytes to that program", HTTP works the same whether the bytes travel over Wi-Fi, Ethernet, fibre or 5G: the link layer can be replaced without changing a single line of the web browser. Because IP only promises "best effort" delivery of packets, routers stay simple and fast, and new applications (video calls, online games) can be invented without changing any router. Each layer can be designed, tested and improved separately, provided the service it offers to the layer above stays the same.
:::

You may also meet the **OSI model**, which has seven layers: it splits the application layer into application, presentation and session, and the link layer into data link and physical. OSI is a useful vocabulary ("a layer 2 switch", "a layer 3 router"), but the protocols the internet actually runs are organised in the four TCP/IP layers, which is what A level and 高中信息技术 specifications ask for.

::: intuition Posting a letter inside letters
Think of a parcel service. You write a letter (application), put it in an envelope addressed to "Room 12, the music department" (transport: which person in the building), put that in a bigger envelope addressed to the school's street address (internet: which building in the world), and hand it to a courier van that only drives to the next depot (link: the next stop). At each depot the van is changed, but the inner envelopes are never opened. Only at the school is the street-address envelope opened, and only in the music department is the "Room 12" envelope opened.
:::

## Encapsulation: wrapping data in headers

As data goes **down** the stack on the sending host, each layer adds its own **header** — extra information that the same layer on the receiving side needs. As it goes **up** the stack on the receiving host, each layer removes and reads its own header and passes the rest upwards.

::: definition Encapsulation {#def-encapsulation}
**Encapsulation** is the wrapping of the data from a higher layer inside the data unit of a lower layer, by adding a header (and sometimes a trailer). The data carried inside is the **payload**. **Decapsulation** is the reverse: each layer on the receiving host removes its header and hands the payload to the layer above.
:::

What goes in each header is exactly what that layer needs to do its job:

- **TCP header** (at least 20 bytes): source port and destination port; a **sequence number** and an **acknowledgement number**; flags such as `SYN`, `ACK` and `FIN`; a window size (how much more data the receiver can accept); a checksum to detect damage.
- **UDP header** (8 bytes): source port, destination port, length and checksum. Nothing else.
- **IPv4 header** (at least 20 bytes): source and destination IP addresses; **time to live** (TTL), a count decreased by every router so that a packet caught in a loop eventually dies; a protocol number saying what the payload is (6 for TCP, 17 for UDP); the total length; a header checksum. The IPv6 header is a fixed 40 bytes.
- **Ethernet frame** (18 bytes of header and trailer): destination and source MAC addresses, a type field saying the payload is IPv4 or IPv6, and at the end a **frame check sequence**, a CRC that lets the receiver detect bits damaged on the wire.

Here is a short program that imitates encapsulation with strings, so we can watch the headers pile up and come off again. Real headers are binary fields, not text, and the MAC addresses are shortened.

```python
def application(message):
    return "[HTTP|" + message + "]"

def transport(segment_data, src_port, dst_port):
    return "[TCP " + str(src_port) + "->" + str(dst_port) + "|" + segment_data + "]"

def internet(segment, src_ip, dst_ip):
    return "[IP " + src_ip + "->" + dst_ip + "|" + segment + "]"

def link(packet, src_mac, dst_mac):
    return "[ETH " + src_mac + "->" + dst_mac + "|" + packet + "]"

def strip(unit):
    """Remove the outermost header: everything up to the first | and the final ]."""
    return unit[unit.index("|") + 1 : -1]

data = application("GET /timetable")
data = transport(data, 51200, 80)
data = internet(data, "192.168.1.20", "203.0.113.7")
frame = link(data, "aa:01", "bb:02")
print(frame)

unit = frame
for layer in ["link", "internet", "transport", "application"]:
    unit = strip(unit)
    print(layer, "removes its header ->", unit)
```

Output:

```text
[ETH aa:01->bb:02|[IP 192.168.1.20->203.0.113.7|[TCP 51200->80|[HTTP|GET /timetable]]]]
link removes its header -> [IP 192.168.1.20->203.0.113.7|[TCP 51200->80|[HTTP|GET /timetable]]]
internet removes its header -> [TCP 51200->80|[HTTP|GET /timetable]]
transport removes its header -> [HTTP|GET /timetable]
application removes its header -> GET /timetable
```

The last header added is the first one removed. That is exactly the behaviour of a **stack** ([[data-structures]]), which is one reason the layers are called a protocol *stack*.

::: widget stackqueue
kind: stack
capacity: 5
ops: push Data GET /timetable; push TCP header ports 51200 to 80; push IP header to 203.0.113.7; push Ethernet header to next router; pop; pop; pop; pop
title: Encapsulation and decapsulation
caption: Step through the operations. The first four pushes are the sending host wrapping the data on its way down the stack; the four pops are the receiving host unwrapping it on the way up. Notice that the Ethernet header, added last, is removed first, and that the data is reached only when every header above it has gone.
:::

There is one twist the stack picture hides. A router in the middle of the journey decapsulates only as far as the **internet layer**: it removes the Ethernet frame, reads the destination IP address, decreases the TTL, and wraps the packet in a **new** frame for the next link (which might be Wi-Fi, fibre or another Ethernet). The TCP header and the data inside are never touched by routers. The link-layer header therefore changes at every hop, while the IP addresses normally stay the same from end to end (an exception, network address translation, comes in [[networks-advanced/routing]]).

::: example Overhead of the headers {#ex-overhead}
Ethernet carries at most $1500$ bytes of payload in one frame. A large file is sent over TCP and IPv4, so each frame carries $1460$ bytes of file data. What fraction of each frame is useful data? What if each segment carries only $1$ byte — one keystroke in a remote terminal?
::: solution
Each frame holds the data plus the TCP header ($20$ bytes), the IP header ($20$ bytes) and the Ethernet header and trailer ($18$ bytes). For a full segment:

$$
1460 + 20 + 20 + 18 = 1518 \text{ bytes}, \qquad \frac{1460}{1518} \approx 0.962 .
$$

So about $96.2\%$ of the bits on the wire are file data. For a single keystroke, the frame is $1 + 58 = 59$ bytes, and only $1/59 \approx 1.7\%$ is data. (Ethernet also requires a minimum frame size of 64 bytes, so the real frame is padded and the fraction is lower still.) The same calculation in Python:

```python
ETH, IP, TCP, UDP = 18, 20, 20, 8      # header sizes in bytes (Ethernet includes its 4-byte trailer)

def efficiency(payload, transport_header):
    frame = payload + transport_header + IP + ETH
    return frame, payload / frame

for payload, name, th in [(1460, "TCP", TCP), (100, "TCP", TCP), (1, "TCP", TCP), (100, "UDP", UDP)]:
    frame, eff = efficiency(payload, th)
    print(f"{payload:5} bytes of data over {name}: frame {frame:5} bytes, {eff:.1%} useful")
```

Output:

```text
 1460 bytes of data over TCP: frame  1518 bytes, 96.2% useful
  100 bytes of data over TCP: frame   158 bytes, 63.3% useful
    1 bytes of data over TCP: frame    59 bytes, 1.7% useful
  100 bytes of data over UDP: frame   146 bytes, 68.5% useful
```

The lesson: headers cost little when packets are full and a great deal when they are small, which is why protocols try to send data in large chunks, and why small, frequent messages (games, voice) favour the smaller UDP header.
:::
:::

## Ports and sockets

The internet layer delivers a packet to a host. But your laptop may be running a browser with six tabs, a music app and a chat app, all receiving data at once. The transport layer decides which program each piece belongs to, using **port numbers**.

::: definition Port and socket {#def-port}
A **port** is a 16-bit number ($0$ to $65\,535$) that identifies one endpoint of communication on a host — in practice, one program or one conversation. Servers listen on **well-known ports** (below $1024$) so that clients know where to find them; a client is given a temporary high-numbered **ephemeral port** by its operating system for each connection it makes.

A **socket** is the combination of an IP address and a port, such as `203.0.113.7:443`; it is also the name of the programming interface a program uses to send and receive through the transport layer. A TCP connection is identified by **four** numbers: client IP, client port, server IP, server port.
:::

Some well-known ports you should recognise:

| port | protocol | use |
|---|---|---|
| 20, 21 | FTP | file transfer |
| 22 | SSH | secure remote login |
| 25 | SMTP | sending email between servers |
| 53 | DNS | looking up names (mostly over UDP) |
| 80 | HTTP | web pages, unencrypted |
| 143, 993 | IMAP, IMAP over TLS | reading email from a server |
| 443 | HTTPS | web pages, encrypted |

::: example Two tabs, one server {#ex-two-tabs}
Your laptop, at `192.168.1.20`, has two browser tabs open on the same website, whose server is at `203.0.113.7`. Both tabs talk HTTPS to port $443$. When a reply arrives, how does the laptop know which tab it is for?
::: solution
Each tab's connection was given its own ephemeral port by the operating system — say $51200$ and $51201$. The two connections are therefore

- `192.168.1.20:51200` ↔ `203.0.113.7:443`
- `192.168.1.20:51201` ↔ `203.0.113.7:443`

The IP addresses and the server port are the same, but the client ports differ, so the four-number identifiers differ. A reply segment from the server carries destination port $51200$ or $51201$ in its TCP header, and the operating system hands its data to the socket — and so the tab — with that port. The server tells the connections apart in the same way, which is how one web server on one port can hold thousands of conversations at once.
:::
:::

::: warning An IP address does not identify a program
A common mistake is to say that "the IP address tells the packet which application to go to", or that "the port is part of the IP address". The IP address gets a packet to a **host**; the port, which lives in the **transport** header, gets the data to a **program** on that host. Likewise a router forwards packets using IP addresses only: it does not look at ports, and it does not know or care whether the packet holds a web page or a video call. (Firewalls and NAT routers are exceptions that deliberately look at ports; we meet them in later chapters.)
:::

## TCP: a reliable stream over an unreliable network

IP is a **best-effort** service. A packet may be lost (a router's queue is full, so it drops it), damaged (a bit flips on a noisy link; the checksum fails and the packet is discarded), duplicated, or delayed so that it overtakes or is overtaken by other packets on different routes. IP does nothing about any of this. TCP, running only at the two ends, repairs all of it.

::: definition TCP {#def-tcp}
The **Transmission Control Protocol** (TCP) provides a **connection-oriented**, **reliable**, **ordered** byte stream between two programs. *Connection-oriented*: the two ends set up a connection before sending data and close it afterwards. *Reliable and ordered*: the bytes the receiving program reads are exactly the bytes the sender wrote, in the same order, with nothing missing or repeated — or, if the network fails completely, both programs are told that the connection has broken.
:::

TCP achieves this with four mechanisms.

1. **Sequence numbers.** Every byte in the stream has a number. Each segment's header carries the number of its first byte. The receiver uses these numbers to put segments back in order and to recognise duplicates.
2. **Acknowledgements.** The receiver sends back an `ACK` carrying the number of the **next byte it expects** — meaning "I have everything before this". This is a **cumulative** acknowledgement.
3. **Retransmission.** The sender keeps a copy of every segment until it is acknowledged. If no acknowledgement arrives before a **timeout**, it sends the segment again.
4. **Checksums.** Each segment carries a checksum; a damaged segment is thrown away, and so it is treated as lost and resent.

On top of these, TCP has **flow control** (the receiver advertises a window: how many more bytes it has room for) and **congestion control** (the sender slows down when losses suggest the network is overloaded), which stop a fast sender from swamping a slow receiver or a busy network.

### Putting segments back in order

Suppose the message `MEET ME AT THE PARK` is sent as three segments, and the first byte has sequence number $1001$. The segments are `MEET ME ` (bytes $1001$–$1008$), `AT THE ` ($1009$–$1015$) and `PARK` ($1016$–$1019$). They take different routes and arrive in the order second, third, first. The program below plays the receiver.

```python
# Each segment is (sequence number, data); the first byte of the message is number 1001.
arrived = [(1009, "AT THE "), (1016, "PARK"), (1001, "MEET ME ")]

received = {}
next_expected = 1001                    # the first byte we have not yet received in order
for seq, data in arrived:
    received[seq] = data
    while next_expected in received:    # join on every segment that now has no gap before it
        next_expected += len(received[next_expected])
    print("got seq", seq, "-> send ACK", next_expected)

message = ""
for seq in sorted(received):
    message += received[seq]
print(message)
```

Output:

```text
got seq 1009 -> send ACK 1001
got seq 1016 -> send ACK 1001
got seq 1001 -> send ACK 1020
MEET ME AT THE PARK
```

The first two acknowledgements both say $1001$: "I still need byte $1001$". The receiver keeps the two later segments in a buffer, but it cannot pass them to the program yet, because the stream must be delivered in order. When the first segment finally arrives, the gap closes and one acknowledgement, $1020$, confirms all $19$ bytes at once.

::: theorem Cumulative acknowledgement {#thm-cumulative-ack}
If a TCP receiver sends `ACK` $n$, it has received every byte numbered below $n$, and it has not received byte $n$. Hence the sender may discard its copies of all bytes below $n$, and the **first** unacknowledged byte is $n$.
:::

::: proof
The receiver's `next_expected` starts at the first byte number and is increased only past a segment that is already in its buffer and starts exactly at `next_expected` (the `while` loop above). So at every moment, every byte below `next_expected` has been received with no gap; and the loop stops only because the segment starting at `next_expected` has not arrived. The ACK carries the value of `next_expected`, which proves both claims.
:::

The figure shows the same thing with the routes drawn. Packets that leave in order arrive out of order because their routes take different times; one packet is lost on the way and sent again.

::: widget packets
message: MEET ME AT THE PARK
size: 4
lose: 3
seed: 3
title: Packets crossing a network
caption: Press play or step one tick at a time. Watch the packet numbers arrive at the receiver out of order and be put back in order. Packet 3 is lost: notice that the receiver cannot show anything after packet 2 until the resent copy of packet 3 arrives — that is in-order delivery. Change the seed to get different routes, and set lose to 0 to compare.
:::

### Recovering from loss

The simplest way to make delivery reliable is **stop-and-wait**: send one segment, wait for its acknowledgement, and resend if the timer runs out. Real TCP keeps many segments "in flight" at once (a sliding window), which is much faster, but the recovery idea is the same. In this simulation, the transmissions listed in `lost` never arrive.

```python
segments = ["MEET", " ME ", "AT T", "HE P", "ARK"]
lost = {2, 5}          # these transmissions (counting from 1) are lost on the way

transmission = 0
delivered = []
for number, data in enumerate(segments, start=1):
    acked = False
    while not acked:
        transmission += 1
        if transmission in lost:
            print(f"send #{number} {data!r}: lost, timer runs out, resend")
        else:
            delivered.append(data)
            print(f"send #{number} {data!r}: arrives, ACK {number}")
            acked = True
print("transmissions:", transmission)
print("received:", "".join(delivered))
```

Output:

```text
send #1 'MEET': arrives, ACK 1
send #2 ' ME ': lost, timer runs out, resend
send #2 ' ME ': arrives, ACK 2
send #3 'AT T': arrives, ACK 3
send #4 'HE P': lost, timer runs out, resend
send #4 'HE P': arrives, ACK 4
send #5 'ARK': arrives, ACK 5
transmissions: 7
received: MEET ME AT THE PARK
```

Five segments needed seven transmissions, but the receiver got every one exactly once. (This simplified program numbers whole segments, 1 to 5; real TCP numbers bytes.) What if it is the **acknowledgement** that is lost? Then the sender times out and resends a segment the receiver already has. Without sequence numbers the receiver would accept it twice; with them, it recognises the duplicate, throws it away and acknowledges again. Exercise 7 asks you to add this to the program.

::: quiz
A TCP receiver has received bytes $1$–$500$ and $801$–$1000$ of a stream. What acknowledgement number does it send?
- [ ] $1001$
- [x] $501$
- [ ] $801$
- [ ] $500$
::: solution
The acknowledgement carries the number of the next byte the receiver expects, and acknowledgements are cumulative: it has everything below $501$ but not byte $501$, so it sends `ACK 501`. It keeps bytes $801$–$1000$ in its buffer; once $501$–$800$ arrive it will acknowledge $1001$ in one go.
:::
:::

## Opening and closing a connection

Before any data flows, the two ends must agree that they are talking, and each must tell the other the sequence number it will start from. Starting numbers are chosen unpredictably rather than always $0$, so that a stray old segment from an earlier connection is very unlikely to be mistaken for part of the new one (and so that an outsider cannot easily guess them).

::: algorithm The TCP three-way handshake {#alg-handshake}
```text
// The client chooses an initial sequence number x; the server chooses y.
1. Client → Server:  SYN          seq = x
2. Server → Client:  SYN + ACK    seq = y,      ack = x + 1
3. Client → Server:  ACK          seq = x + 1,  ack = y + 1
// The connection is now ESTABLISHED at both ends.
// The client's first data byte is numbered x + 1; the server's is y + 1.
```
A `SYN` counts as one byte of sequence space, which is why each side acknowledges the other's number plus one.
:::

Three messages are the fewest that let **both** sides confirm both starting numbers. After step 2 the client knows the server received its `SYN` and knows $y$; after step 3 the server knows the client received its `SYN-ACK`. With only two messages, the server would never learn whether its own starting number had arrived — and an old, delayed `SYN` from a previous connection could make the server open a connection that nobody wants.

Closing is done with `FIN` segments, one in each direction, each acknowledged: "I have finished sending" — "noted". Because each direction is closed separately, a connection can be half-closed: one side has finished sending but is still receiving.

::: example Following the numbers {#ex-seq-ack}
A client chooses initial sequence number $1000$ and the server $5000$. After the handshake the client sends three segments of $100$ bytes, and the server acknowledges each one. Write down every segment with its flags, `seq` and `ack`.
::: solution
| # | direction | flags | seq | ack | data |
|---|---|---|---|---|---|
| 1 | C → S | SYN | 1000 | — | — |
| 2 | S → C | SYN, ACK | 5000 | 1001 | — |
| 3 | C → S | ACK | 1001 | 5001 | — |
| 4 | C → S | ACK | 1001 | 5001 | bytes 1001–1100 |
| 5 | S → C | ACK | 5001 | 1101 | — |
| 6 | C → S | ACK | 1101 | 5001 | bytes 1101–1200 |
| 7 | S → C | ACK | 5001 | 1201 | — |
| 8 | C → S | ACK | 1201 | 5001 | bytes 1201–1300 |
| 9 | S → C | ACK | 5001 | 1301 | — |

The client's data starts at $1000 + 1 = 1001$ because the `SYN` used number $1000$. Each acknowledgement is the next byte the server expects: after bytes up to $1100$, it expects $1101$. The server has sent no data, so its sequence number stays at $5001$ and the client keeps acknowledging $5001$. (Real TCP often combines the ACK in row 3 with the first data in row 4; the numbers are the same.)
:::
:::

A connection has a life cycle, which TCP keeps track of as a **state** at each end. The figure is a simplified version of the client's states: the real TCP state diagram has eleven states, but the main path is this one.

::: widget fsm
states: CLOSED=Closed; SYN_SENT=SYN sent; EST=Established; FIN_WAIT=FIN sent; TIME_WAIT=Time wait
start: CLOSED
accept: CLOSED
transitions: CLOSED,connect,SYN_SENT; SYN_SENT,timeout,SYN_SENT; SYN_SENT,SYN-ACK,EST; EST,data,EST; EST,close,FIN_WAIT; FIN_WAIT,ACK+FIN,TIME_WAIT; TIME_WAIT,wait,CLOSED
input: connect timeout SYN-ACK data data close ACK+FIN wait
title: A TCP client's connection states (simplified)
caption: Step through a whole connection. "connect" sends the SYN; a timeout in the SYN sent state resends it. Data can flow only in the Established state. After closing, the client waits a short time before forgetting the connection, so that a late copy of the server's FIN can still be acknowledged. Then use the buttons: what happens if data arrives while the client is still in the SYN sent state?
:::

## UDP: when less is more

TCP's guarantees have costs: a round trip for the handshake before any data, waiting for retransmissions, and holding back later data while an earlier piece is missing. For some applications these costs are worse than losing a little data.

::: definition UDP {#def-udp}
The **User Datagram Protocol** (UDP) is a **connectionless** transport protocol. Each **datagram** is sent on its own, with source and destination ports, a length and a checksum (an 8-byte header). There is no handshake, no acknowledgement, no retransmission and no ordering: a datagram arrives once, damaged datagrams are discarded, and lost ones are simply lost.
:::

| | TCP | UDP |
|---|---|---|
| connection | handshake first | none: just send |
| delivery | reliable, in order, no duplicates | best effort: may be lost, duplicated, reordered |
| unit | a stream of bytes | separate datagrams |
| header | at least 20 bytes | 8 bytes |
| flow and congestion control | yes | no (the application must be careful) |
| typical uses | web pages, email, file transfer, remote login | DNS lookups, live voice and video, online games, streaming sensor readings |

UDP suits applications where **late data is useless**. In a video call, a packet of sound that arrives half a second late is worse than one that never arrives: the call should simply carry on. In a fast online game, the next position update makes the lost one irrelevant. A DNS lookup is one small question and one small answer; if no answer comes, the program asks again, which is cheaper than setting up a TCP connection. Applications that need *some* reliability over UDP build exactly what they need on top. The newest version of the web's protocol, HTTP/3, runs over **QUIC**, a protocol built on UDP that provides its own reliable streams with a faster setup that includes encryption.

::: example TCP or UDP? {#ex-choose-transport}
Choose a transport protocol for each, with a reason: (a) downloading a school report as a PDF; (b) a live radio stream; (c) a thermometer that reports the temperature every second to a display in the same building; (d) a chat app's messages.
::: solution
(a) **TCP.** Every byte of the PDF must arrive, in order; a missing byte could make the file unreadable. A few extra milliseconds do not matter.

(b) **UDP** (or a protocol built on it). A short gap in the sound is better than the stream stopping while a lost packet is resent. (Many on-demand streaming services in fact use TCP with a large buffer, because the listener does not need the sound *live*; for truly live audio UDP is the better fit.)

(c) **UDP.** Each reading is tiny and is replaced by a fresh one a second later; a lost reading costs nothing, and the 8-byte header with no handshake keeps the device simple.

(d) **TCP.** Messages must arrive complete and in order — a chat where "Yes" overtakes "Are you coming?" would be confusing — and a short delay is acceptable.
:::
:::

::: quiz
Which of these statements about UDP is true?
- [ ] UDP datagrams always arrive in the order they were sent.
- [x] A program using UDP must cope with lost datagrams itself if it cares about them.
- [ ] UDP is faster than TCP because it uses a different internet layer.
- [ ] UDP has no port numbers, because there is no connection.
::: solution
UDP gives no delivery or ordering guarantees, so an application that needs reliability must add it itself (by asking again, as DNS does, or with its own acknowledgements). Both TCP and UDP run over the same IP; UDP is lighter because it skips the handshake, acknowledgements and retransmissions. And UDP does have ports: they are the main thing its header carries, because without them the host could not tell which program a datagram is for.
:::
:::

::: history
The internet's layers came from a problem of the early 1970s: there were several separate packet networks — the ARPANET in the United States, packet radio and satellite networks, and others in Europe — and no way to join them. In 1974 Vint Cerf and Bob Kahn published "A Protocol for Packet Network Intercommunication", which put the responsibility for reliability in the **hosts** at the ends and kept the networks in the middle simple. Their single protocol was later split in two: IP for getting packets across networks and TCP for reliable streams, so that applications that did not want TCP's guarantees could use IP directly through UDP (1980). TCP and IPv4 were standardised in RFC 793 and RFC 791 in September 1981, and on 1 January 1983 the ARPANET switched over to TCP/IP for good. The seven-layer OSI model was published by the International Organization for Standardization in 1984 as part of a rival set of protocols; the OSI protocols were rarely used, but the model's vocabulary survived.
:::

## Where this leads

The internet layer has the hardest job in the stack: getting a packet across many networks to a host it has never heard of. [[networks-advanced/routing]] looks at how routers do it with routing tables, how addresses are grouped into subnets, and how network address translation and IPv6 deal with the shortage of IPv4 addresses. [[networks-advanced/client-server-and-peer-to-peer]] uses the socket interface from this chapter to write real client and server programs in Python, and [[networks-advanced/the-web-and-http]] follows the application layer's most famous protocol. If you want to see TCP's sliding windows and congestion control in full, the university treatment is in [Computer Science Atlas: reliable transport](/a/cs/lesson.php?c=networks&l=reliable-transport).

::: summary
- The **TCP/IP model** has four layers: **application** (HTTP, DNS, SMTP…), **transport** (TCP, UDP; ports), **internet** (IP; IP addresses; routing) and **link** (Ethernet, Wi-Fi; MAC addresses).
- Each layer uses only the service of the one below and talks only to the same layer on the other host ([[#thm-layering]]), so layers can change independently.
- **Encapsulation**: going down the stack each layer adds a header; going up each removes its own. Routers decapsulate only to the internet layer; the link header is replaced at every hop.
- A **port** identifies a program on a host; a **socket** is IP address plus port; a TCP connection is identified by client and server IP and port.
- **TCP** gives a reliable ordered byte stream using sequence numbers, cumulative acknowledgements, retransmission after a timeout and checksums; it opens with the **three-way handshake** `SYN`, `SYN-ACK`, `ACK` and closes with `FIN`s.
- **UDP** sends independent datagrams with an 8-byte header and no guarantees; it suits DNS, live media and games, where late data is useless.
:::

## Exercises

::: exercise Which layer? {level=1}
Name the TCP/IP layer each of these belongs to: (a) a MAC address; (b) port $443$; (c) DNS; (d) the time-to-live field; (e) Wi-Fi; (f) a sequence number.
::: solution
(a) Link layer — MAC addresses identify devices on one link. (b) Transport layer — ports are in the TCP and UDP headers. (c) Application layer — DNS is a protocol that programs use to look up names (it is carried over UDP or TCP). (d) Internet layer — TTL is in the IP header and is decreased by each router. (e) Link layer — Wi-Fi carries frames over radio to the next device. (f) Transport layer — sequence numbers are in the TCP header.
:::
:::

::: exercise A DNS query on the wire {level=1 check="558"}
A DNS response of $512$ bytes is sent in one UDP datagram over IPv4 and Ethernet. Using the header sizes in this chapter (UDP $8$, IPv4 $20$, Ethernet $18$ bytes including its trailer), how many bytes long is the Ethernet frame? (Enter the number of bytes.)
::: solution
$512 + 8 + 20 + 18 = 558$ bytes. About $91.8\%$ of the frame ($512/558$) is the DNS data itself.
:::
:::

::: exercise Ports and connections {level=1}
A web server at `198.51.100.4` is talking to three clients at once: two browser tabs on the laptop `192.168.0.5` (client ports $50001$ and $50002$) and a phone at `192.168.0.9` (client port $50001$). (a) Which port is the server most likely listening on if it uses HTTPS? (b) Write down the four numbers that identify each of the three connections. (c) Two of the connections have the same client port. Explain why this causes no confusion.
::: solution
(a) Port $443$.

(b) `192.168.0.5:50001` ↔ `198.51.100.4:443`; `192.168.0.5:50002` ↔ `198.51.100.4:443`; `192.168.0.9:50001` ↔ `198.51.100.4:443`.

(c) A connection is identified by all four numbers together. The first and third connections share the client port $50001$, but their client IP addresses differ, so their four-number identifiers are different and the server keeps them apart.
:::
:::

::: exercise Sequence and acknowledgement numbers {level=2 check="5501"}
A client chooses initial sequence number $4000$. After the three-way handshake it sends three segments of $500$ bytes each, and all arrive. What acknowledgement number does the server send after the third segment? (Enter the number.)
::: solution
The `SYN` uses sequence number $4000$, so the first data byte is $4001$. The three segments carry bytes $4001$–$4500$, $4501$–$5000$ and $5001$–$5500$. After the third, the next byte the server expects is $5501$, so it sends `ACK 5501`.
:::
:::

::: exercise Predict the acknowledgements {level=2}
In the reassembly program of this chapter, the first line is changed to

```python
arrived = [(1016, "PARK"), (1001, "MEET ME "), (1009, "AT THE ")]
```

Predict the four lines of output, then explain the middle acknowledgement.
::: solution
```text
got seq 1016 -> send ACK 1001
got seq 1001 -> send ACK 1009
got seq 1009 -> send ACK 1020
MEET ME AT THE PARK
```

When `PARK` arrives first, byte $1001$ is still missing, so the ACK is $1001$. When `MEET ME ` arrives, the `while` loop advances `next_expected` from $1001$ to $1009$; byte $1009$ is not in the buffer (only $1016$ is), so the loop stops and the ACK is $1009$: "I have everything up to $1008$". The last segment fills the gap, and the loop then advances twice, past $1009$ and past $1016$, to $1020$.
:::
:::

::: exercise Find the bug {level=2}
A student shortens the reassembly program by writing `if next_expected in received:` instead of `while next_expected in received:`. With the original arrival order $1009, 1016, 1001$ it prints

```text
got seq 1009 -> send ACK 1001
got seq 1016 -> send ACK 1001
got seq 1001 -> send ACK 1009
MEET ME AT THE PARK
```

The message still comes out right. What is wrong, and what would the sender do as a result?
::: solution
With `if`, the receiver moves `next_expected` past at most **one** segment each time something arrives. When $1001$ arrives, it moves to $1009$ and stops, although segments $1009$ and $1016$ are already waiting in the buffer. So it acknowledges $1009$ instead of $1020$, wrongly claiming that bytes $1009$–$1019$ are missing. The message prints correctly only because the last loop sorts whatever is in the buffer, which real TCP cannot do before it knows there are no gaps.

The sender, seeing no acknowledgement beyond $1009$, would time out and **resend** bytes $1009$–$1019$ unnecessarily — wasting capacity, and, if no more segments arrive to trigger the `if` again, the receiver would never advance and would never deliver the rest of the stream to the program. The `while` loop is needed because one arriving segment can close a gap that lets several buffered segments join on.
:::
:::

::: exercise Lost acknowledgements {level=3}
Extend the stop-and-wait simulation so that an **acknowledgement** can also be lost. Use a set `lost_data` of transmissions whose data is lost and a set `lost_ack` of transmissions whose ACK is lost. The receiver must deliver every segment exactly once, discarding duplicates. Test it with `lost_data = {2}` and `lost_ack = {3}` and show the output.
::: hint
The receiver needs a variable holding the number of the next **new** segment it expects. A segment with any other number is a copy of one it already has.
:::
::: solution
```python
segments = ["MEET", " ME ", "AT T", "HE P", "ARK"]
lost_data = {2}        # transmission 2 of a data segment is lost
lost_ack = {3}         # the ACK for transmission 3 is lost

transmission = 0
received = []
expected = 1           # receiver: number of the next new segment
for number, data in enumerate(segments, start=1):
    acked = False
    while not acked:
        transmission += 1
        if transmission in lost_data:
            print(f"#{number}: data lost, resend")
            continue
        if number == expected:          # new segment: keep it
            received.append(data)
            expected += 1
        else:                           # a copy we already have: throw it away
            print(f"#{number}: duplicate discarded")
        if transmission in lost_ack:
            print(f"#{number}: ACK lost, resend")
        else:
            print(f"#{number}: ACK {number} arrives")
            acked = True
print("".join(received))
```

Output:

```text
#1: ACK 1 arrives
#2: data lost, resend
#2: ACK lost, resend
#2: duplicate discarded
#2: ACK 2 arrives
#3: ACK 3 arrives
#4: ACK 4 arrives
#5: ACK 5 arrives
MEET ME AT THE PARK
```

Transmission 2 is lost; transmission 3 delivers segment 2, but its ACK is lost; so the sender sends segment 2 a third time. The receiver sees number $2$ while expecting $3$, recognises a duplicate, discards it — and acknowledges it again, because the sender is clearly still waiting for that acknowledgement. Without the `expected` check, the output would read `MEET ME  ME AT THE PARK`.
:::
:::

::: exercise Why three messages? {level=3}
(a) Explain why a two-way handshake (client sends `SYN`, server replies `SYN-ACK` and immediately considers the connection open) is not enough for TCP. Consider an old `SYN` from a previous connection that was delayed in the network and arrives at the server much later. (b) Why do the two sides not simply both start their sequence numbers at $0$?
::: solution
(a) In a two-way handshake the server never learns whether its own `SYN-ACK`, carrying its starting number $y$, reached the client; it would start sending data numbered from $y + 1$ without knowing the client is ready to accept that numbering. Worse, if a delayed duplicate `SYN` from an old connection arrives, the server would reply and consider a new connection open, and might hold resources or even accept old data for a connection that no client wants. With three messages the server waits for the client's `ACK` of $y + 1$. A client that did not send that `SYN` will not acknowledge it (it will reply with a reset), so the stale request is discarded. Three messages is the minimum that lets each side confirm that the other has received its starting number.

(b) If every connection started at $0$, a delayed segment from an earlier connection between the same two sockets could carry sequence numbers that look valid in the new connection, and its data would be accepted into the wrong stream. Choosing starting numbers that differ for each connection makes this very unlikely. Choosing them unpredictably also makes it hard for an attacker who cannot see the traffic to forge segments that the receiver would accept.
:::
:::
