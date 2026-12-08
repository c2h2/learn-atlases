Press record on a phone and sing a note. What reaches the phone is a vibration of the air: tiny, rapid changes in pressure that push the microphone in and out hundreds or thousands of times a second. A moment later the phone plays the note back, and it sounds just like you. In between, the phone stored the sound — and, like everything else a computer stores, it stored it as a list of binary numbers.

In [[binary-and-data/sound-as-numbers]] you saw that a sound can be measured many times a second. This chapter makes that exact. We will see what a sound wave is, how **sampling** turns it into numbers, what the **sample rate** and **bit depth** are, how they affect the quality of a recording, and how to calculate the size of a sound file — and why music on a CD takes about 10 MB a minute.

## Sound waves: analogue and digital {#sec-waves}

A sound is a vibration that travels through the air as a **wave**. If we plot the air pressure at a microphone against time, we get a wiggly line: the height of the wave is the **amplitude** (loud sounds have big waves), and the number of complete wiggles per second is the **frequency**, measured in **hertz** (Hz). A high note has a high frequency. Humans can hear from about 20 Hz (a very deep rumble) to about 20,000 Hz (a very high whistle), and the top of that range falls as people get older.

::: definition Analogue and digital {#def-analogue}
An **analogue** signal can take any value and changes continuously, like the pressure of a sound wave or the voltage from a microphone. A **digital** signal is a sequence of separate values, each stored as a binary number. To store sound in a computer, the analogue signal must be converted into a digital one.
:::

The wave has a value at *every* instant — infinitely many of them — and each value could be any number in a range, with infinitely many decimal places. A computer can store neither infinitely many values nor values with infinitely many decimal places. So we make two approximations: we measure the wave only at certain times, and we round each measurement to one of a fixed set of levels.

## Sampling {#sec-sampling}

::: definition Sampling, sample rate and bit depth {#def-sampling}
**Sampling** is measuring the amplitude of a sound wave at regular intervals of time. Each measurement is a **sample**, stored as a binary number.

- The **sample rate** is the number of samples taken per second, measured in hertz (Hz). 44,100 Hz (44.1 kHz) means 44,100 samples every second.
- The **bit depth** (also called **sample resolution**) is the number of bits used to store each sample. A bit depth of $d$ bits allows $2^d$ different levels.
:::

The device that does this is an **analogue-to-digital converter** (ADC), found in every microphone input. When the sound is played back, a **digital-to-analogue converter** (DAC) turns the numbers back into a changing voltage that drives a speaker.

::: algorithm Sampling a sound {#alg-sample}
```text
every 1 / (sample rate) seconds:
    measure the amplitude of the wave
    round it to the nearest of the 2^(bit depth) levels      (quantisation)
    store the number of that level in (bit depth) bits
```
:::

Rounding to the nearest level is called **quantisation**. The difference between the true value and the stored level is lost, and when many samples are rounded the errors add a faint hiss to the recording, called **quantisation noise**. More bits mean more levels, finer steps and less noise.

::: example Sampling a wave by hand {#ex-sample}
A wave goes up and down once every second. It is sampled 8 times a second with a bit depth of 3 bits, so each sample is a level from 0 to 7. Find the samples.
::: solution
We use Python's `math.sin` to make a smooth wave between −1 and 1, then scale it to the range 0 to 7 and round it to the nearest whole level.

```python
import math
rate = 8           # samples per second (tiny, to keep the example short)
levels = 8         # 3-bit samples: whole numbers 0 to 7
for i in range(rate):
    t = i / rate
    wave = math.sin(2 * math.pi * t)               # between -1 and 1
    sample = round((wave + 1) / 2 * (levels - 1))
    print(t, round(wave, 2), sample, format(sample, "03b"))
```

Output:

```text
0.0 0.0 4 100
0.125 0.71 6 110
0.25 1.0 7 111
0.375 0.71 6 110
0.5 0.0 4 100
0.625 -0.71 1 001
0.75 -1.0 0 000
0.875 -0.71 1 001
```

Each line shows the time in seconds, the true height of the wave, the level it is rounded to, and the 3 bits that are stored. The line `(wave + 1) / 2 * (levels - 1)` turns −1…1 into 0…7. The middle of the wave, 0.0, lands exactly halfway at 3.5, and `round` sends it to 4. A wave of 0.71 becomes $1.71 / 2 \times 7 \approx 5.99$, which rounds to 6. One second of this "recording" is the 24 bits `100 110 111 110 100 001 000 001`. Played back, it would be a very rough copy of the wave: only 8 points per wiggle and only 8 possible heights.
:::
:::

::: widget plot
f: sin(x); floor(q*sin(floor(x*r)/r) + 0.5)/q
x: 0, 12.6
y: -1.3, 1.3
sliders: r=2:0.5:10:0.5; q=2:1:16:1
labels: \text{sound wave}; \text{stored samples}
caption: The smooth curve is the sound wave; the staircase is what is stored. Slider r sets how many samples are taken per unit of time (the sample rate) and q sets how many levels there are above zero (more levels means a greater bit depth). Make r and q small and the staircase is a poor copy; increase either and watch it hug the curve more closely. Which slider fixes the width of the steps, and which their height?
:::

## Quality: sample rate and bit depth {#sec-quality}

Both numbers affect how faithful the recording is.

**A higher sample rate** captures faster changes in the wave, so it can record higher frequencies. If a wave wiggles up and down several times between two samples, the samples cannot see the wiggles at all. A useful rule from the mathematics of signals says how fast is fast enough.

::: theorem The sampling rule {#thm-nyquist}
To record a sound containing frequencies up to $f$ hertz, the sample rate must be more than $2f$ samples per second — at least two samples for every wiggle of the highest-pitched part of the sound.
:::

::: proof
A full proof needs university mathematics, but we can see why two samples per wiggle is the minimum. A wiggle consists of one high part and one low part. To notice that the wave went up *and* down, at least one sample must fall in the high part and one in the low part; with fewer than two samples per wiggle, some up-and-down movements fall entirely between samples and leave no trace in the numbers. (Worse, too few samples can make a high note look like a lower note that was never there, an effect called *aliasing*.) It is a remarkable mathematical fact, proved in the 20th century, that slightly more than two samples per wiggle is also *enough* to rebuild the whole wave.
:::

Since people hear up to about 20,000 Hz, music needs a sample rate a little over 40,000 Hz. That is why CDs use **44,100 Hz**; video usually uses 48,000 Hz. Telephone calls only need to carry speech clearly, so they have traditionally used 8,000 Hz, which keeps frequencies below 4,000 Hz — enough to understand words, but not enough for music to sound good.

**A greater bit depth** gives more levels, so each sample is rounded less, and the recording has less quantisation noise and a greater range between the quietest and loudest sounds it can hold.

| bit depth | levels | typical use |
|---|---|---|
| 8 bits | 256 | early computer games, simple voice recordings |
| 16 bits | 65,536 | CDs and most music files |
| 24 bits | 16,777,216 | recording studios |

The cost of both is size. Every extra sample per second, and every extra bit per sample, must be stored.

::: quiz
A recording sounds clear in its low notes, but cymbals and high-pitched sounds are missing. Which change would most help?
- [x] Increase the sample rate
- [ ] Increase the bit depth
- [ ] Record in mono instead of stereo
- [ ] Make the file shorter
::: solution
High-pitched sounds are high frequencies, and recording them needs more than two samples per wiggle (the sampling rule, [[#thm-nyquist]]). So the sample rate is too low. A greater bit depth would reduce hiss, but would not bring back missing high notes.
:::
:::

## Calculating the size of a sound file {#sec-size}

A recording is just a long list of samples, so its size follows from counting them.

::: theorem Size of a sound file {#thm-sound-size}
The size of an uncompressed sound recording is

$$
\text{size in bits} = \text{sample rate} \times \text{bit depth} \times \text{length in seconds} \times \text{number of channels}.
$$

A **mono** recording has 1 channel; **stereo** has 2 (left and right).
:::

::: proof
Each second there are (sample rate) samples per channel, each of (bit depth) bits, so one second of one channel takes sample rate × bit depth bits. Multiply by the number of seconds and by the number of channels, since each channel stores its own list of samples.
:::

::: example A song on a CD {#ex-cd}
CD audio uses a sample rate of 44,100 Hz, a bit depth of 16 bits and two channels (stereo). How big is a three-minute song?
::: solution
```python
rate = 44_100        # samples per second
depth = 16           # bits per sample
channels = 2         # stereo
seconds = 3 * 60     # a three-minute song
bits = rate * depth * channels * seconds
print(bits, "bits")
print(bits // 8, "bytes")
print(bits / 8 / 1000 ** 2, "MB")
```

Output:

```text
254016000 bits
31752000 bytes
31.752 MB
```

About 31.8 MB for three minutes, which is about 10.6 MB per minute. Notice that the length must be in **seconds**: 3 minutes is 180 seconds. Every second of CD audio is $44{,}100 \times 16 \times 2 = 1{,}411{,}200$ bits — the "1411 kbps" you may see in a music player. A music app streams the same song in a compressed form of about 3–4 MB ([[data-representation/compression]]).
:::
:::

::: example A voice message {#ex-voice}
A voice message is recorded at 8,000 Hz with 8 bits per sample, in mono, and lasts one minute. How many bytes does it take?
::: solution
$8000 \times 8 \times 60 \times 1 = 3{,}840{,}000$ bits, and $3{,}840{,}000 \div 8 = 480{,}000$ bytes, which is 480 KB. With 8-bit samples each sample is one byte, so the answer is simply the number of samples: 8000 a second for 60 seconds. This is about 66 times smaller than CD quality for the same length — fine for speech, poor for music.
:::
:::

::: example How long can it record? {#ex-how-long}
A simple recorder has 64 MB of memory and records CD-quality stereo (44,100 Hz, 16 bits, 2 channels). About how many minutes can it record?
::: solution
This time we know the size and want the length, so we work backwards. One second takes $44{,}100 \times 16 \times 2 = 1{,}411{,}200$ bits, which is $1{,}411{,}200 \div 8 = 176{,}400$ bytes. The memory holds 64 MB = 64,000,000 bytes, so it can record

$$
64{,}000{,}000 \div 176{,}400 \approx 362.8 \text{ seconds},
$$

which is about 6 minutes. Switching to mono would double that to about 12 minutes, and recording speech at 8,000 Hz with 8 bits in mono would give about 133 minutes. The trick for working backwards is to find the number of bytes for *one second* first, then divide.
:::
:::

::: warning Forgetting a factor
The size formula has four numbers multiplied together, and each one is easy to drop. The usual mistakes are: forgetting to multiply by **2 for stereo**; using **minutes instead of seconds** (a factor of 60); and forgetting to **divide by 8** to turn bits into bytes. Write down all four factors with their units before you calculate, and check the answer for size: one minute of CD-quality stereo is about 10 MB, so an answer of a few kilobytes or a few gigabytes for a song means a factor has gone missing.
:::

::: quiz
A recording is changed from mono to stereo and its sample rate is halved. What happens to its size?
- [ ] it doubles
- [x] it stays the same
- [ ] it halves
- [ ] it is four times as big
::: solution
Stereo doubles the number of channels, which doubles the size; halving the sample rate halves it. $2 \times \frac{1}{2} = 1$, so the size is unchanged — although the recording would now lose its highest frequencies.
:::
:::

## Choosing the settings {#sec-choosing}

Since higher settings mean bigger files, the right choice depends on what the sound is for. A school podcast of people talking can use a lower sample rate and mono without anyone noticing. A music recording needs at least CD quality. A recording studio records at 24 bits and 48,000 Hz or more, so that the engineers have spare detail when they edit and mix, and then makes smaller copies for listeners. Doubling the sample rate, or doubling the bit depth, or going from mono to stereo, each doubles the file size, so it is worth asking whether the improvement can actually be heard.

There is a completely different way to store music, called **MIDI**: instead of samples, it stores instructions such as "play middle C on a piano for half a second". MIDI files are tiny, but they only describe notes, and the device that plays them decides what the instruments sound like; they cannot record a voice.

::: history
In 1982 the first compact disc players went on sale, in Japan, playing discs developed together by Philips and Sony. A CD stores sound as 16-bit samples, 44,100 times a second for each of two channels, which comes to about 10 MB a minute — so an audio CD of 74 minutes holds about 780 MB of samples. Earlier recordings, on vinyl records and cassette tapes, were analogue: the groove of a record is a copy of the wave's shape. Digital recordings do not wear out when played, and a copy of a copy is exactly as good as the original.
:::

## Where this leads

Uncompressed sound takes a lot of space, so [[data-representation/compression]] looks at how formats such as MP3 make it about ten times smaller by leaving out what the ear cannot hear. Sampling is not only for sound: the sensors in [[physical-computing]] measure temperature or light in the same way, at a sample rate that you choose, and digital cameras sample light in a grid, which is where the pixels of [[data-representation/images]] come from.

::: summary
- Sound is an **analogue** wave; to store it, it is **sampled**: its amplitude is measured at regular intervals and each measurement is stored as a binary number.
- The **sample rate** (Hz) is how many samples are taken per second; the **bit depth** is how many bits each sample uses, giving $2^d$ levels.
- A higher sample rate records higher frequencies (it must be more than twice the highest frequency, so 44,100 Hz for music); a greater bit depth reduces quantisation noise.
- **Size in bits = sample rate × bit depth × seconds × channels**; divide by 8 for bytes. CD audio is about 10.6 MB per minute.
- Better quality always means a bigger file; choose settings to suit the use.
:::

## Exercises

::: exercise Levels {level=1 check="256"}
How many different levels can a sample with a bit depth of 8 bits store? (Enter the number.)
::: solution
$2^8 = 256$ levels.
:::
:::

::: exercise Samples in a second {level=1}
A sound is recorded at 22,050 Hz. How many samples are taken in 30 seconds? How many bytes is that, in mono, at 8 bits per sample?
::: solution
$22{,}050 \times 30 = 661{,}500$ samples. At 8 bits (1 byte) each, in mono, that is 661,500 bytes, about 662 KB.
:::
:::

::: exercise Bits per second {level=1 check="1411200"}
How many bits does one second of CD-quality stereo sound take (44,100 Hz, 16 bits, 2 channels)? (Enter the number.)
::: solution
$44{,}100 \times 16 \times 2 = 1{,}411{,}200$ bits.
:::
:::

::: exercise A podcast {level=2 check="2880000"}
A podcast is recorded in mono at 16,000 Hz with 16 bits per sample. How many bytes does 90 seconds take, uncompressed? (Enter the number of bytes.)
::: solution
$16{,}000 \times 16 \times 90 \times 1 = 23{,}040{,}000$ bits, and dividing by 8 gives $2{,}880{,}000$ bytes (2.88 MB).
:::
:::

::: exercise Find the bug {level=2}
This program is meant to print the size in MB of a one-minute stereo recording at 44,100 Hz and 16 bits. It prints `5.292 MB`. Find the mistake and give the correct answer.

```python
rate = 44_100
depth = 16
seconds = 60
bits = rate * depth * seconds
print(bits / 8 / 1000 ** 2, "MB")
```
::: solution
The program forgets the number of channels: a stereo recording stores two lists of samples. Adding `channels = 2` and multiplying by it gives `10.584 MB`, twice as much. (For a mono recording, 5.292 MB would have been right.)
:::
:::

::: exercise Is the sample rate high enough? {level=2 check="4000"}
A bat detector must record bat calls with frequencies up to 100,000 Hz. A rule of thumb says to use a sample rate of more than twice the highest frequency. A sound engineer says that a sample rate of 192,000 Hz will be enough. Is she right? And a telephone line is sampled at 8,000 Hz: every frequency it carries must be below what limit? (Enter the limit in Hz.)
::: solution
No: by the sampling rule the rate must be more than $2 \times 100{,}000 = 200{,}000$ Hz, so 192,000 Hz is not enough; the highest frequencies of the calls would be lost or turned into false lower notes. A rate of 8,000 Hz can carry frequencies only *below* $8000 \div 2 = 4000$ Hz, so the limit is 4000 Hz.
:::
:::

::: exercise Which change costs more? {level=3}
A recording is made at 22,050 Hz, 8 bits, mono. A student can either (a) double the sample rate, or (b) change the bit depth to 16 bits and record in stereo. Which change makes the file bigger, and by how much? Which would you choose for recording a choir, and why?
::: solution
(a) Doubling the sample rate doubles the size. (b) Doubling the bit depth doubles the size and stereo doubles it again, so the size is multiplied by $2 \times 2 = 4$. So (b) makes the file twice as big as (a) does.

For a choir, both matter: 22,050 Hz can only record frequencies below about 11,000 Hz, which loses the brightness of voices, and 8 bits adds audible hiss. If only one change is possible, many people would choose (a) to keep the high frequencies, or (b) for less hiss and the sense of space that stereo gives; a good answer explains its reason. The best option, if storage allows, is to do both — which is CD quality.
:::
:::

::: exercise Sampling a different wave {level=3}
Change the sampling program from [[#ex-sample]] so that it uses 4 levels (2-bit samples) instead of 8. Predict the samples first, then check by running it. What has the recording lost?
::: solution
With `levels = 4` and `format(sample, "02b")`, the line that scales the wave gives `(wave + 1) / 2 * 3`, a number from 0 to 3. The heights 0.0, 0.71, 1.0, 0.71, 0.0, −0.71, −1.0, −0.71 become 1.5, 2.57, 3, 2.57, 1.5, 0.43, 0, 0.43, and rounding gives

```text
0.0 0.0 2 10
0.125 0.71 3 11
0.25 1.0 3 11
0.375 0.71 3 11
0.5 0.0 2 10
0.625 -0.71 0 00
0.75 -1.0 0 00
0.875 -0.71 0 00
```

(1.5 rounds to 2: Python's `round` sends a value exactly halfway to the nearest even number.) With only 4 levels the recording can no longer tell the top of the wave (1.0) from its shoulders (0.71): three samples in a row are 3, and three are 0. The stored wave is close to a square wave, which sounds harsher than the smooth original. The size went down from 24 bits to 16 bits a second.
:::
:::
