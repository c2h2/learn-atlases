Two friends download the same new game on the same evening, on the same broadband plan. One has a games console plugged into the router with a cable; the other's console is upstairs, on Wi-Fi, two walls and a floor away from the router. The first download finishes in ten minutes. The second takes nearly an hour, and when the game starts, the second player's character keeps jumping around. Same internet connection, same game — so what is different?

The difference is the **link**: the last few metres between the console and the router. In [[networks-and-security/protocols-and-layers]] we called this the link layer, the layer that moves bits across one connection to the next box. There are several ways to do it — a cable, Wi-Fi, Bluetooth, the mobile phone network — and each one is a different trade-off between **speed**, **range**, **reliability**, **security**, **cost** and **power**. In this chapter we first learn how to measure speed properly, with bandwidth and latency, and calculate download times in Python. Then we compare the four kinds of link you use every day, and practise choosing the right one for a job.

## Measuring a connection: bandwidth and latency {#sec-measure}

"How fast is your internet?" sounds like one question, but it is really two.

::: definition Bandwidth {#def-bandwidth}
The **bandwidth** of a connection is the amount of data it can carry each second, measured in **bits per second** (bps). Larger units are a **kilobit** per second (kbps, 1,000 bps), a **megabit** per second (Mbps, 1,000,000 bps) and a **gigabit** per second (Gbps, 1,000,000,000 bps).
:::

::: definition Latency {#def-latency}
The **latency** of a connection is the time it takes for one piece of data to get from one end to the other, usually measured in **milliseconds** (ms, thousandths of a second). It is the delay before anything arrives, however much data is sent.
:::

A good picture is a motorway. Bandwidth is the number of **lanes**: how many cars can pass each second. Latency is how long the **journey** takes for one car. Adding lanes lets more cars through but does not make any one car's journey shorter; a shorter road makes every car arrive sooner but does not add lanes. A big download needs lots of lanes. A game, which sends many tiny messages that must arrive quickly, needs a short journey.

Notice that bandwidth is measured in **bits**, while file sizes are usually given in **bytes**. There are 8 bits in a byte, so this is the single most important conversion in this chapter.

::: theorem Transfer time {#thm-transfer}
Sending $S$ bits over a link of bandwidth $B$ bits per second takes
$$
\text{time} = \frac{S}{B} \text{ seconds}
$$ {#eq-time}
plus the latency. For a file of $M$ megabytes over a link of $B$ megabits per second, $S/B = \dfrac{8M}{B}$ seconds.
:::

::: proof
The link carries $B$ bits every second, so $S$ bits need $S / B$ seconds to be pushed into it. The last bit then needs the latency to reach the other end. A megabyte is 1,000,000 bytes, which is $8 \times 1{,}000{,}000$ bits, or 8 megabits; so $M$ megabytes are $8M$ megabits, and dividing by $B$ megabits per second gives $8M/B$ seconds.
:::

(Some people use "megabyte" for 1,048,576 bytes; this chapter uses 1,000,000, as internet providers do, and [[data-representation/units-of-storage]] explains both.) Real downloads are a little slower than the formula says, because every packet also carries headers and some packets are lost and sent again; but the formula gives the right size of answer.

::: example How long does the game take? {#ex-download}
A game download is 4 GB (4,000 MB). How long does it take at 10, 50, 100 and 1,000 Mbps, ignoring latency?
::: solution
4 GB is $4 \times 1000 \times 8 = 32{,}000$ megabits. We divide by each speed.

```python
size_gb = 4
size_megabits = size_gb * 1000 * 8
for speed in [10, 50, 100, 1000]:
    seconds = size_megabits / speed
    print(f"{speed:>5} Mbps: {seconds:7.0f} seconds = {seconds / 60:5.1f} minutes")
```

Output:

```text
   10 Mbps:    3200 seconds =  53.3 minutes
   50 Mbps:     640 seconds =  10.7 minutes
  100 Mbps:     320 seconds =   5.3 minutes
 1000 Mbps:      32 seconds =   0.5 minutes
```

In the f-string, `{seconds:7.0f}` prints the number with no decimal places in 7 spaces, and `{seconds / 60:5.1f}` with one decimal place in 5 spaces. Doubling the bandwidth halves the time. This explains the two friends: a console on a cable might get the full 50 Mbps of their broadband (just over 10 minutes), while a weak Wi-Fi signal upstairs might manage only 10 Mbps (nearly an hour).
:::
:::

Drag the slider to change the size of the download and see how the time depends on the bandwidth.

::: widget plot
f: 8000*s/x/60
x: 10, 200
y: 0, 120
sliders: s=4:1:20:1
labels: \text{minutes to download } s \text{ GB}
caption: Download time in minutes (up the side) against bandwidth in Mbps (along the bottom), for a file of $s$ gigabytes. The curve falls steeply at first: going from 10 to 20 Mbps saves far more time than going from 100 to 110 Mbps, because each doubling of bandwidth halves the time. Make $s$ bigger: the whole curve stretches upwards.
:::

::: warning Megabits and megabytes
Internet speeds are advertised in mega**bits** per second (Mb/s or Mbps, small b); file sizes are shown in mega**bytes** (MB, capital B). Forgetting the factor of 8 between them makes every answer 8 times too small: a 600 MB video over a 20 Mbps connection takes $600 \times 8 / 20 = 240$ seconds, not $600 / 20 = 30$. When you do one of these calculations, write the units next to every number, and convert bytes to bits *before* dividing.
:::

### Bandwidth is shared

A home or school connection has a fixed bandwidth, and every device using it at the same moment shares it. The same is true of a Wi-Fi network: all the devices connected to one access point take turns to use the same radio channel.

::: example Sharing the bandwidth {#ex-share}
A school's Wi-Fi in one hall can carry about 300 Mbps in total. If 1, 5, 10 or 30 devices are downloading at once and share it equally, how much does each get?
::: solution
```python
total = 300
for devices in [1, 5, 10, 30]:
    each = total / devices
    print(devices, "devices:", round(each, 1), "Mbps each")
```

Output:

```text
1 devices: 300.0 Mbps each
5 devices: 60.0 Mbps each
10 devices: 30.0 Mbps each
30 devices: 10.0 Mbps each
```

With a whole class downloading, each device gets a small fraction (here one thirtieth) of what it would on its own. This is why schools put many access points in a building — each one has its own share of radio capacity for the devices near it — and why everything slows down at home when someone starts a big download.
:::
:::

### When latency matters more

For a large download, latency hardly matters: one extra twentieth of a second at the start of a ten-minute download is nothing. For small messages it is the other way round.

::: example A game update {#ex-latency}
An online game sends updates of about 1,000 bytes (8,000 bits). Compare the time for one update over a 100 Mbps connection with 30 ms latency, a 1,000 Mbps connection with the same latency, and a 100 Mbps connection to a game server much closer by, with only 5 ms latency.
::: solution
A bandwidth of $B$ Mbps carries $B \times 1000$ bits per millisecond, so the sending time in milliseconds is the size in bits divided by that, and we add the latency.

```python
def send_time_ms(size_bits, bandwidth_mbps, latency_ms):
    return latency_ms + size_bits / (bandwidth_mbps * 1000)

update = 8000                       # one game update: 1,000 bytes
print(send_time_ms(update, 100, 30))   # 100 Mbps, 30 ms latency
print(send_time_ms(update, 1000, 30))  # ten times the bandwidth
print(send_time_ms(update, 100, 5))    # a server much closer by
```

Output:

```text
30.08
30.008
5.08
```

Pushing the 8,000 bits into the link takes only 0.08 ms; almost all of the 30.08 ms is latency. Ten times the bandwidth saves just 0.072 ms. Cutting the latency saves 25 ms. For games and video calls, **low latency** matters much more than high bandwidth — which is why games let you choose a server near you, and why serious players use a cable, which avoids the extra delays and resends of a weak Wi-Fi signal.
:::
:::

::: quiz
A family's broadband is 80 Mbps. A 2,000 MB film is downloaded while nothing else is using the connection. About how long does it take?
- [ ] 25 seconds
- [x] 200 seconds
- [ ] 2,000 seconds
- [ ] 16,000 seconds
::: solution
$2000 \text{ MB} \times 8 = 16{,}000$ megabits, and $16{,}000 / 80 = 200$ seconds — just over 3 minutes. Answering 25 seconds means forgetting to change bytes into bits.
:::
:::

## Four kinds of link {#sec-links}

Now we can compare the links themselves. The numbers below are typical values **as of 2026**; every few years new versions of each technology appear that are faster, so treat them as rough sizes rather than exact facts.

### Ethernet

**Ethernet** is the standard for wired LANs, using the twisted pair copper and fibre cables you met in [[networks-and-security/network-hardware]]. A typical computer's Ethernet port runs at 1 Gbps, and links between switches at 10 Gbps or more. Each device has its own cable to a switch, so it does not share the medium with others, interference is rare and almost no data is lost: Ethernet is **fast, reliable and has low latency**. It is also the **most secure** link, because to listen in you would have to get physical access to the cable or the switch. Its drawbacks: cables cost money to install, copper runs are limited to about 100 m, and a device on a cable cannot move.

### Wi-Fi

**Wi-Fi** connects devices to a wireless access point by radio, in frequency bands around 2.4 GHz, 5 GHz and, in newer versions, 6 GHz. The lower band reaches further and passes through walls better; the higher bands carry more data but over shorter distances. Indoors, one access point covers perhaps 20 to 50 metres, depending on walls and floors. Speeds of several hundred Mbps are possible close to the access point, but the real speed falls with distance, walls, interference from other networks and microwave ovens, and the number of devices sharing it.

Because radio passes through walls, anyone near enough can **receive** the signal. Wi-Fi networks therefore **encrypt** everything they send, using a security standard called **WPA2** or the newer **WPA3**, with a password needed to join. An "open" network with no password — sometimes found in cafés, stations and hotels — does not encrypt the radio link, so it is important there that the websites and apps you use encrypt their own data with HTTPS ([[networks-and-security/defences]]).

::: definition Wireless network {#def-wireless}
A **wireless network** uses **radio waves** instead of cables to carry data between devices. Its devices can move around within range, but the radio channel is **shared** by everyone nearby, its signal **weakens with distance and obstacles**, it suffers from **interference**, and it can be **received by anyone in range**, so it must be encrypted.
:::

### Bluetooth

**Bluetooth** is a short-range, low-power radio link for connecting devices that belong to one person — a **personal area network**: earbuds, a watch, a keyboard, a game controller. Its range is typically about 10 metres and its bandwidth only a few Mbps, but it uses very little battery power, which is what small devices need. Devices are linked by **pairing**: you confirm once (often by checking a code on both screens) that the two devices should trust each other, and after that they connect automatically. Leaving a device "discoverable" to everyone nearby when you are not pairing it is an unnecessary risk; turning Bluetooth off when you are not using it is a good habit.

### Mobile data

**Mobile data** (4G, 5G) connects a phone or tablet to a **mast** of a mobile network, which may be several kilometres away; the masts are linked by cables and fibre to the rest of the internet. Its great advantage is **range and mobility**: it works almost anywhere, even on a moving train. Speeds vary widely — from a few Mbps at the edge of a cell to hundreds of Mbps near a 5G mast — and latency is usually higher than on a home connection. Data is encrypted between the phone and the mast. The cost is real money: many plans have a monthly **data allowance**, and streaming video uses it quickly.

### Side by side

| | Ethernet | Wi-Fi | Bluetooth | mobile data |
|---|---|---|---|---|
| carried by | cable (copper or fibre) | radio | radio | radio, to a mast |
| typical bandwidth | 1 Gbps or more | tens to hundreds of Mbps | a few Mbps | a few to hundreds of Mbps |
| typical range | 100 m per copper cable | 20–50 m indoors | about 10 m | several km from a mast |
| latency and reliability | lowest latency, very reliable | varies with signal and crowding | fine for short, small transfers | higher latency, varies with signal |
| security | hardest to intercept | encrypted with WPA2/WPA3 when a password is set | pairing, short range | encrypted to the mast |
| device can move? | no | within the building | within a few metres | almost anywhere |
| cost and power | cabling cost | cheap, moderate power | very low power | data plan, more battery |

::: example Choosing the right link {#ex-choose}
Which kind of link would you choose for each of these, and why?

1. A desktop computer in a school's computer room, used for video editing.
2. A pupil's tablet, used in every classroom.
3. Wireless headphones for a phone.
4. A delivery driver's handheld scanner, which uploads each parcel's details as it is delivered.
5. A home games console used for online matches.
::: solution
1. **Ethernet.** The computer does not move, video files are large, and a cable gives full, unshared bandwidth.
2. **Wi-Fi.** The tablet moves from room to room, so it cannot have a cable; the school's access points cover the building.
3. **Bluetooth.** The headphones are always within a metre or two of the phone, and they need low power to keep their small battery going.
4. **Mobile data.** The driver is out on the road, far from any Wi-Fi, and the amount of data per parcel is tiny.
5. **Ethernet** if a cable can reach, for the lowest latency and no dropped packets; **Wi-Fi** close to the router otherwise.

There is rarely a single "best" link — only the best for a particular job, after weighing speed, range, mobility, security and cost.
:::
:::

Here is the sharing effect from [[#ex-share]] again, but this time more and more devices join the Wi-Fi. Step through and watch the share of each fall.

::: widget tracer
code: total = 200 | devices = 4 | for hour in range(3): |     each = total / devices |     print(hour, devices, each) |     devices = devices * 2
vars: hour; devices; each
caption: An evening in a busy house: 200 Mbps shared between 4 devices, then 8, then 16. Each time the number of devices doubles, each one's share halves. What would `each` be in the next hour?
:::

::: quiz
Which **two** are disadvantages of Wi-Fi compared with Ethernet?
- [x] The signal can be received by anyone within range
- [ ] Devices must stay in one place
- [x] The speed drops with distance and through walls
- [ ] It cannot be encrypted
::: solution
Radio passes through walls, so anyone near enough can receive Wi-Fi signals (which is why it must be encrypted), and its speed falls with distance, obstacles and interference. Freedom to move is Wi-Fi's big *advantage*, and Wi-Fi can be — and should be — encrypted with WPA2 or WPA3.
:::
:::

::: history
The idea of sending a radio signal that jumps rapidly between frequencies, so that it is hard to jam or overhear, was patented in 1942 by the film actress Hedy Lamarr and the composer George Antheil, who wanted to guide torpedoes in the Second World War. The navy did not use it then, but **frequency hopping** became one of the techniques behind later wireless systems, and Bluetooth still hops between frequencies many hundreds of times a second. In 1997 the IEEE, an organisation of engineers that writes standards, published **802.11**, the standard for wireless LANs; its later versions are what we call Wi-Fi. Bluetooth itself, developed in the late 1990s, is named after Harald Bluetooth, a tenth-century king who united parts of Denmark and Norway — just as the standard aimed to unite devices from different makers.
:::

## Where this leads {#sec-leads}

The next two chapters turn to security. [[networks-and-security/threats]] explains why data crossing a network can be intercepted, and [[networks-and-security/defences]] what protects it — for wireless networks, encryption such as WPA3 and HTTPS. How encryption itself works is the subject of [[networks-and-security/encryption-basics]]. In [[networks-advanced/tcp-ip-stack]] you will see how TCP copes with the packets that a weak wireless link loses, and why video calls and games choose UDP instead. Bits per second, bytes and the factor of 8 come up again whenever you work with file sizes in [[data-representation]].

::: summary
- **Bandwidth** is how many bits a connection carries per second (Mbps, Gbps); **latency** is the delay for data to cross it (ms).
- Transfer time is $\frac{\text{size in bits}}{\text{bandwidth}}$ plus the latency; file sizes in bytes must be multiplied by **8** first.
- Bandwidth is **shared** by everyone using a connection or an access point at the same time.
- Large downloads need high bandwidth; games and calls, which send small messages, need **low latency**.
- **Ethernet**: fastest, most reliable and most secure, but devices cannot move. **Wi-Fi**: mobile within a building, but slower with distance and walls, shared, and must be encrypted (WPA2/WPA3). **Bluetooth**: short range, low power, for personal devices. **Mobile data**: works almost anywhere, but speed varies and it costs data allowance.
- Choosing a link means weighing speed, range, reliability, security, mobility, cost and power for the job.
:::

## Exercises

::: exercise Which link? {level=1}
Choose Ethernet, Wi-Fi, Bluetooth or mobile data for each, with a reason: (a) a smartwatch that sends steps to a phone; (b) a server in a school's server room; (c) a phone used for navigation while cycling; (d) a laptop used in different rooms of a house.
::: solution
(a) **Bluetooth**: short range, very low power for the watch's tiny battery. (b) **Ethernet**: it never moves and needs fast, reliable, secure connections. (c) **Mobile data**: the cyclist is far from any Wi-Fi. (d) **Wi-Fi**: it moves around the house within range of the router.
:::
:::

::: exercise Bytes to bits {level=1 check="16000000"}
How many bits are there in 2 MB, using 1 MB = 1,000,000 bytes? (Enter the number of bits.)
::: solution
$2 \times 1{,}000{,}000 = 2{,}000{,}000$ bytes, and $2{,}000{,}000 \times 8 = $ **16,000,000** bits (16 megabits).
:::
:::

::: exercise Why use a cable? {level=1}
Give three advantages of connecting a computer with an Ethernet cable rather than Wi-Fi, and one disadvantage.
::: solution
Advantages (any three): higher and steadier bandwidth, because the cable is not shared with other devices; lower latency and fewer lost packets; no interference from walls, distance or other networks; harder to intercept, because someone would need physical access to the cable. Disadvantage: the computer cannot move freely (also: cables cost money to install and are limited to about 100 m).
:::
:::

::: exercise A video download {level=2 check="240"}
A 600 MB video is downloaded over a connection of 20 Mbps. Ignoring latency, how many seconds does it take? (Enter the number of seconds.)
::: solution
$600 \text{ MB} = 600 \times 8 = 4800$ megabits; $4800 / 20 = $ **240** seconds, which is 4 minutes.
:::
:::

::: exercise Predict the sharing {level=2}
What does the program in the tracer figure above print? What would the next line be if the loop ran once more?

```python
total = 200
devices = 4
for hour in range(3):
    each = total / devices
    print(hour, devices, each)
    devices = devices * 2
```
::: solution
```text
0 4 50.0
1 8 25.0
2 16 12.5
```

In the next hour there would be 32 devices with $200 / 32 = 6.25$ Mbps each, printed as `3 32 6.25`. Every doubling of the number of devices halves each one's share.
:::
:::

::: exercise Fix the download timer {level=2}
This program says a 600 MB file takes 30 seconds at 20 Mbps. Explain the bug and fix it.

```python
size_mb = 600
speed_mbps = 20
seconds = size_mb / speed_mbps
print(seconds)
```
::: solution
The size is in mega**bytes** but the speed is in mega**bits** per second, so the program divides bytes by bits. Each byte is 8 bits, so the size must be multiplied by 8 first:

```python
size_mb = 600
speed_mbps = 20
seconds = size_mb * 8 / speed_mbps
print(seconds)
```

```text
240.0
```

A good habit is to put the unit in every variable name (`size_mb`, `speed_mbps`), as here: it makes a mismatch like this much easier to spot.
:::
:::

::: exercise Bandwidth or latency? {level=3 check="1.2"}
A web page needs 20 files of 50 KB each (1 KB = 1,000 bytes), fetched one after another. Each file has to wait for a latency of 50 ms, and the bandwidth is 40 Mbps. How many seconds does the page take? Which helps more: doubling the bandwidth or halving the latency? Use the function `send_time_ms` from [[#ex-latency]] to check. (Enter the time in seconds for the original connection.)
::: solution
One file is $50 \times 1000 \times 8 = 400{,}000$ bits. At 40 Mbps, that is $400{,}000 / 40{,}000 = 10$ ms of sending, plus 50 ms latency: 60 ms per file. Twenty files take $20 \times 60 = 1200$ ms = **1.2** seconds.

```python
def send_time_ms(size_bits, bandwidth_mbps, latency_ms):
    return latency_ms + size_bits / (bandwidth_mbps * 1000)

file_bits = 50 * 1000 * 8
print(20 * send_time_ms(file_bits, 40, 50))
print(20 * send_time_ms(file_bits, 80, 50))
print(20 * send_time_ms(file_bits, 40, 25))
```

```text
1200.0
1100.0
700.0
```

Doubling the bandwidth only shortens the sending part (10 ms → 5 ms per file), saving 0.1 s. Halving the latency saves 25 ms on every file, 0.5 s in total. With many small files, **latency** is what matters — which is why browsers fetch several files at once instead of one after another.
:::
:::

::: exercise Free Wi-Fi {level=3}
A café offers free Wi-Fi with no password. Explain why using it carries more risk than a home network with WPA3 and a strong password. Then give three things a customer can do to stay safe on it.
::: solution
Without a password the Wi-Fi link is **not encrypted**, so the radio signals between a customer's phone and the access point can be received by any device in range. Anything sent without its own encryption could be read. Also, anyone can join the network, so other devices on it are unknown — and someone could even set up a fake network with a similar name.

Things a customer can do:

- Use only websites and apps that encrypt their own data with **HTTPS** (most do), so that even on an open network the contents cannot be read.
- Avoid logging in to important accounts such as banking on open Wi-Fi — use mobile data instead, which is encrypted to the mast.
- Check the exact network name with the café staff, and set the device not to join open networks automatically.
- Keep the device's software up to date and its firewall turned on ([[networks-and-security/defences]]).
:::
:::
