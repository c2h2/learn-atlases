Put your fingers gently on the front of your throat and hum. Can you feel the buzzing? Now say "sssss" and then "zzzzz". The buzz comes and goes. Every sound you have ever heard is something **shaking** very fast: your throat, a guitar string, the skin of a drum, the cone of a speaker. The shaking pushes the air, the air pushes on your eardrum, and your brain hears a sound.

A computer can't store shaking. It can only store numbers. Yet your tablet can play a song, record your voice and send a message to a friend, who hears you exactly as you sounded. How does a wobble in the air turn into numbers and back again? In this chapter we find out, and we will see that it is a lot like drawing a graph on squared paper.

## Sound is a wave {#sec-waves}

If we could see the air near a humming person, we would see it squeezed together and spread apart, over and over, hundreds of times a second. A **microphone** feels these pushes with a thin sheet inside it that moves back and forth, just like your eardrum. If we draw how far the sheet has moved at each moment, we get a wavy line.

::: definition Sound wave {#def-wave}
A **sound wave** is a picture of a sound: a line that goes up and down to show how the air (or a microphone) is pushed backwards and forwards as time goes by.
:::

Two things about the wave tell us what we hear:

- **How high the wiggles go**: big wiggles are a **loud** sound, small wiggles a **quiet** one.
- **How fast it wiggles**: lots of wiggles every second make a **high** sound, like a whistle or a bird; slow wiggles make a **low** sound, like a big drum or a lorry.

A sound wave is smooth. Between any two moments there is always another moment, and the line has a height at every one of them. A computer cannot store an endless number of heights. So it does something clever.

## Measuring the wave {#sec-sampling}

Instead of storing the whole line, the computer **measures** its height again and again, at regular moments, like taking a photo of the wave every tick of a very fast clock. Each measurement is a number, and a list of numbers is easy to store.

::: definition Sample and sample rate {#def-sample}
A **sample** is one measurement of the height of a sound wave at one moment. The **sample rate** is how many samples are taken every second.
:::

::: algorithm Recording a sound {#alg-record}
1. The microphone turns the pushes of the air into an electric signal that goes up and down like the sound wave.
2. At every tick of a fast clock, the computer measures the height of the signal. That is one sample.
3. It rounds the measurement to the nearest of the levels it can store.
4. It stores the number as bits and waits for the next tick.
5. When the recording stops, the sound is a long list of numbers.
:::

To **play** the sound back, the computer does the opposite. It sends the numbers to a speaker, one after another at the same speed, and the speaker's cone moves to each height in turn. The cone pushes the air, and we hear the sound again.

::: example Measuring a wave on squared paper {#ex-measure}
The figure shows one wiggle of a sound wave, drawn on a grid with heights from 0 to 10. We measure its height at times 0, 1, 2, 3, 4, 5, 6, 7 and 8, rounding each measurement to the nearest whole number. What list of numbers do we store?

::: solution
Reading the height of the wave at each time:

| time | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| exact height | 5 | about 8.5 | 10 | about 8.5 | 5 | about 1.5 | 0 | about 1.5 | 5 |
| stored number | 5 | 9 | 10 | 9 | 5 | 1 | 0 | 1 | 5 |

So we store **5 9 10 9 5 1 0 1 5**. (Some of the heights are a little over 8.5 and a little under 1.5, so they round to 9 and 1.) Nine numbers stand in for the whole smooth wiggle.
:::
:::

::: widget plot
f: 5 + 5*sin(pi*x/4)
x: 0, 8
y: -0.5, 10.5
points: 0,5; 1,8.54; 2,10; 3,8.54; 4,5; 5,1.46; 6,0; 7,1.46; 8,5
labels: \text{sound wave}
caption: One wiggle of a sound wave, with a dot at every sample: one measurement at each whole number of time. The computer keeps only the heights of the dots and throws the rest of the line away. Cover the line with your finger: can you still see the shape of the wave from the dots alone?
:::

There is something to notice in the example. The computer keeps the dots, but **not** the line between them. When it plays the sound back, it has to fill in the gaps between the dots itself.

::: warning What happens between the samples is lost
A recording only knows the heights at the moments it measured. If the sound did something quick and wiggly **between** two samples, the computer never saw it, and it cannot be put back later, however good the speaker is. Turning the volume up doesn't help, and nor does "zooming in". If you want to catch fast wiggles (high sounds), you must take samples **more often** when you record.
:::

## More samples, better sound {#sec-quality}

How often should we measure? Let's see what happens if we measure too rarely. In the figure, the smooth line is the real sound. The staircase is what the computer gets back if it keeps each measurement until the next one.

::: widget plot
f: sin(x); sin(floor(x*r)/r)
x: 0, 12.6
y: -1.3, 1.3
sliders: r=1:0.5:8:0.5
labels: \text{real sound}; \text{what is stored}
caption: Slider r is how many samples are taken for each unit of time across the picture, so it works like the sample rate. Start with r = 1: the staircase is a very rough copy of the wave. Slowly make r bigger. What happens to the steps? At about what value does the staircase start to look like the wave?
:::

::: example Measuring too slowly {#ex-too-slow}
A quick, high sound is measured at 9 moments in a row, giving the samples **5 9 5 1 5 9 5 1 5** (it starts at the middle, 5, goes up to 9, back through 5, down to 1, and so on). A cheaper recorder measures the same sound only half as often: it keeps the 1st, 3rd, 5th, 7th and 9th samples and misses the rest. What does the cheaper recorder store?

::: solution
Picking out every second sample from 5 9 5 1 5 9 5 1 5 gives **5 5 5 5 5**.

Every one of the cheaper recorder's measurements happened to land when the wave was passing through the middle. It never saw a single top or bottom, so its copy is a flat line, which is **silence**! The sound was there, but the recorder measured too rarely to notice it. This is the warning above in action.
:::
:::

With only a few samples, the copy is blocky and sounds rough or buzzy, and very fast wiggles can be missed completely. With many samples, the steps are tiny and the copy is so close that our ears can't tell the difference. Real recordings take **thousands** of samples every second:

| recording | samples every second |
|---|---|
| a telephone call | 8,000 |
| music on a CD | 44,100 |

Why so many for music? Because people can hear wiggles as fast as about 20,000 every second (the very highest notes, which young people hear better than adults). To catch a wiggle, we need at least **two** samples in it, one near the top and one near the bottom, so we need a bit more than 2 × 20,000 = 40,000 samples a second. The makers of the CD chose 44,100. A telephone only needs to carry voices clearly, so 8,000 is enough; that is why music sounds a bit thin and muffled down the phone.

::: example Counting samples {#ex-count-samples}
A CD takes 44,100 samples every second. How many samples are there in 3 seconds of music?

::: solution
Every second has 44,100 samples, so 3 seconds have 3 × 44,100 = **132,300** samples. That is the number of numbers the CD must store, just for 3 seconds! (A real CD stores two lots, one for the left speaker and one for the right, so it really stores twice as many.)
:::
:::

## How exact is each sample? {#sec-levels}

There is a second way to make a recording better. In our first example we rounded each height to a whole number from 0 to 10, so there were only 11 possible levels. A wave that is really at 8.54 had to be stored as 9. Rounding like this adds a little error to every sample, which we hear as a quiet hiss.

If we use more bits for each sample, there are more levels to choose from, so the rounding error is smaller. This is the idea from [[binary-and-data/bits-and-bytes]] again: every extra bit doubles the number of patterns.

| bits for each sample | number of levels |
|---|---|
| 3 | 8 |
| 8 (one byte) | 256 |
| 16 (two bytes, as on a CD) | 65,536 |

::: widget plot
f: sin(x); floor(q*sin(x) + 0.5)/q
x: 0, 12.6
y: -1.3, 1.3
sliders: q=1:1:12:1
labels: \text{real sound}; \text{rounded to levels}
caption: This time the wave is measured very often, but each height is rounded to the nearest level. Slider q sets how many levels there are above the middle (and the same number below). With q = 1 there are only three levels and the copy is a blocky square shape. Make q bigger and watch the steps get shorter, until the copy hugs the wave.
:::

Putting both ideas together gives a rule.

::: theorem Better sound, bigger file {#thm-quality}
A recording sounds closer to the real sound when it takes **more samples every second** and when it uses **more bits for each sample**. Both make the file **bigger**: the number of bits is

**samples every second × number of seconds × bits for each sample.**
:::

::: proof
The recording stores one number for every sample. In each second there are (samples every second) of them, so over the whole recording there are samples every second × number of seconds. Each of those numbers takes the same number of bits, so we multiply by the bits for each sample. More samples, or more bits per sample, make one of the things we multiply bigger, so the total is bigger too.
:::

::: example A voice message {#ex-voice}
A voice message is 10 seconds long. It is recorded at 8,000 samples every second, and each sample is stored in one byte. How many bytes does it take?

::: solution
Number of samples: 10 × 8,000 = 80,000. Each sample takes one byte, so the message takes **80,000 bytes**, which is 80 KB.

If we recorded the same message at CD quality, it would take 44,100 samples a second and 2 bytes for each one: 10 × 44,100 × 2 = 882,000 bytes, more than ten times as big, for a voice that would sound only a little clearer.
:::
:::

::: quiz
A recording is changed from 8,000 samples every second to 16,000 samples every second. Nothing else changes. What happens?
- [ ] It sounds worse and the file gets smaller.
- [x] It can catch higher sounds, and the file is twice as big.
- [ ] It sounds louder.
- [ ] Nothing: the file is the same size.
::: solution
Twice as many samples every second means twice as many numbers to store, so the file is **twice as big**. In return, the recording can catch faster wiggles, which are higher sounds. It does not get louder: loudness is how high the wave goes, not how often we measure it.
:::
:::

::: intuition Films work the same way
A film is not really moving: it is lots of still pictures shown one after another, usually 24 or more every second. Each picture is like a sample of the moving scene. Show too few each second and the film looks jerky; show enough and our eyes see smooth movement. Sound recording does the same thing with the height of a wave instead of a picture.
:::

::: history
In **1877** the American inventor **Thomas Edison** recorded a voice for the first time with his **phonograph**. A needle, pushed by the sound, scratched a wavy groove into a sheet of tinfoil wrapped round a turning drum. To play it back, a needle ran along the groove and shook a thin sheet that pushed the air. The groove copied the whole smooth wave, with no numbers at all. Just over a hundred years later, in **1982**, the first **CD players** went on sale. A CD stores sound as numbers instead: 44,100 samples every second, each stored as 16 bits, written as tiny bumps on a shiny disc and read by a laser.
:::

## Try it yourself

**Be a microphone.** On squared paper, draw a wavy line across the page, any shape you like, between heights 0 and 10. Then measure its height at every line of the grid and write the numbers in a list. Give only the list to a friend, and ask them to plot the dots on their own squared paper and join them up. How close is their wave to yours? Now try measuring only at every **second** line. Is the copy better or worse?

**Loud and quiet, high and low.** Look at a recording app or a sound editor with a grown-up. Most show the sound as a wave. Record yourself whispering and then speaking loudly: which wave is taller? Then hum a low note and a high note and zoom in: which wiggles faster?

**Flick book.** Draw a stick figure in the corner of a notebook, changing it a tiny bit on every page. Flick through. Each page is a sample of the movement. What happens if you skip pages?

## Where this leads

Sound files are big, so most music and video is **compressed** to make it smaller; we start on that in [[binary-and-data/squashing-data]]. When you are older, [[data-representation/sound]] uses sample rate and bit depth to calculate exactly how big a sound file is, and explains the "at least two samples in every wiggle" rule more carefully.

::: summary
- Sound is something shaking. A **sound wave** shows how the air is pushed back and forth over time. Taller wiggles are louder; faster wiggles are higher.
- A computer records sound by measuring the height of the wave again and again. Each measurement is a **sample**.
- The **sample rate** is the number of samples taken every second: about 8,000 for a phone call and 44,100 for a CD.
- What happens between two samples is lost. More samples every second catch more detail and higher sounds.
- Each sample is rounded to one of a fixed number of levels. More **bits per sample** give more levels and less hiss.
- The size of a recording is **samples every second × seconds × bits per sample**. Better quality means a bigger file.
:::

## Exercises

::: exercise What is a sample? {level=1}
In your own words, what is a sample? Which takes more samples every second, a telephone call or a CD?

::: solution
A **sample** is one measurement of how high the sound wave is at one moment. A **CD** takes more: 44,100 samples every second, against 8,000 for a telephone call.
:::
:::

::: exercise Slow samples {level=1 check="40"}
A toy records sound at only 10 samples every second. How many samples does it take in 4 seconds? (Enter the number.)

::: solution
4 × 10 = **40** samples. (That is far too few for real sound, which is why this toy would sound like a buzz at best!)
:::
:::

::: exercise Loud or quiet? {level=1}
Two sounds were recorded. Which one is louder?

```text
Sound A:  5  6  5  4  5  6  5  4  5
Sound B:  5  9  5  1  5  9  5  1  5
```

::: solution
**Sound B**. Both waves wiggle around the middle height, 5, and they wiggle at the same speed. But A only goes up to 6 and down to 4, while B goes all the way up to 9 and down to 1. Taller wiggles mean a louder sound.
:::
:::

::: exercise Three seconds of CD {level=2 check="132300"}
How many samples does a CD take in 3 seconds, for one speaker? (Enter the number.)

::: solution
3 × 44,100 = **132,300** samples.
:::
:::

::: exercise A short voice note {level=2 check="80000"}
A voice note lasts 10 seconds. It takes 8,000 samples every second, and each sample is one byte. How many bytes does it take? (Enter the number.)

::: solution
10 × 8,000 = 80,000 samples, at one byte each: **80,000 bytes** (80 KB).
:::
:::

::: exercise Rounding the samples {level=2}
A microphone measures these heights: 2.3, 6.8, 9.1, 4.5 and 0.4. The computer can only store whole numbers from 0 to 10. Which numbers does it store? Which sample has the biggest rounding error?

::: solution
Rounding each to the nearest whole number: 2.3 → **2**, 6.8 → **7**, 9.1 → **9**, 4.5 → **5** (a half is usually rounded up), 0.4 → **0**.

The errors are 0.3, 0.2, 0.1, 0.5 and 0.4. The biggest is for **4.5**, which is exactly halfway between two levels: it is 0.5 away from both 4 and 5. With more levels (more bits for each sample), the levels would be closer together and every error would be smaller.
:::
:::

::: exercise One second of CD {level=3 check="88200"}
A CD takes 44,100 samples every second for each speaker, and stores each sample in 2 bytes. How many bytes does **one** speaker's sound take for one second? (Enter the number.)

::: solution
44,100 × 2 = **88,200 bytes** for one speaker. A CD has two speakers' worth (left and right), so one second of real CD music takes 176,400 bytes, and one minute takes about 10.6 million bytes, roughly 10 MB.
:::
:::

::: exercise High or low? {level=3}
Two sounds were recorded at the same sample rate. Which one is the **higher** sound? Explain how you can tell from the numbers.

```text
Sound C:  5  9  5  1  5  9  5  1  5
Sound D:  5  8  9  8  5  2  1  2  5
```

::: solution
**Sound C** is higher. Follow each list from the middle (5) up to the top, down to the bottom and back to the middle: that is one whole wiggle. Sound C does a whole wiggle in **4** samples (5, 9, 5, 1, then back to 5), and then a second one. Sound D needs **8** samples for one wiggle (5, 8, 9, 8, 5, 2, 1, 2, then 5). So C wiggles twice as fast as D, and faster wiggles are a higher sound. (Both go up to about 9 and down to about 1, so they are about equally loud.)
:::
:::

::: exercise Choosing a setting {level=3}
A school is making two recordings: a 10-minute talk by the head teacher for the website, and the school orchestra's concert. For each one, would you choose a low sample rate (like a telephone) or a high one (like a CD)? Give a reason.

::: solution
**The talk:** a low sample rate is fine. A voice does not have many very high sounds, so 8,000 samples a second is enough to understand every word, and the file is about eleven times smaller than at CD quality (8,000 one-byte samples a second instead of 44,100 two-byte ones), so it is quicker to download.

**The concert:** a high sample rate, like a CD. Instruments such as violins, flutes and cymbals make very high sounds, and a low sample rate would lose them, making the music sound dull. The file is bigger, but for music people want to enjoy, it is worth it.

Other answers are fine if the reasons are good: the choice is always between **better sound** and a **smaller file**.
:::
:::
