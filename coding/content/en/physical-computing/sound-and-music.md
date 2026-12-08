Think of the sounds gadgets make. A microwave beeps three times when the food is ready. A pedestrian crossing beeps quickly when it is safe to cross. A games console plays a short happy tune when you win and a sad one when you lose. An alarm clock plays the same notes again and again until you get up. Each of these sounds is a little program: a list of notes, each with a pitch and a length, played one after another.

In this chapter we make the micro:bit play notes and rests, build tunes from a sequence of notes, change the speed, and add sound effects that react to buttons and sensors. The ideas are the same as Scratch's music blocks, and they use the sequences and loops of [[scratch-programming/loops]].

**Where the sound comes from.** The micro:bit V2 has a small **speaker** on the back, so it plays sound straight away. The original micro:bit (V1) has no speaker: connect headphones or a small buzzer with two crocodile clips, one to **pin 0** and one to **GND**. The programs are the same for both.

## Notes: pitch and length {#sec-notes}

::: definition Pitch and frequency {#def-pitch}
The **pitch** of a note is how high or low it sounds. A sound is a fast shaking (vibration) of the air; the number of shakes each second is its **frequency**, measured in **hertz** (Hz). The higher the frequency, the higher the pitch.
:::

A speaker makes sound by pushing the air backwards and forwards. For Middle C, the note near the middle of a piano, it does this about 262 times every second. MakeCode's music blocks use these frequencies for the notes from Middle C up to High C:

| note | Middle C | D | E | F | G | A | B | High C |
|---|---|---|---|---|---|---|---|---|
| Hz | 262 | 294 | 330 | 349 | 392 | 440 | 494 | 523 |

Look at the first and last numbers: High C is 523 Hz, about **twice** Middle C. Musicians call the gap from one C to the next an **octave**. Going up an octave always doubles the frequency, and going down an octave halves it.

::: widget plot
f: 261.6*2^(x/12)
x: 0, 12
y: 200, 560
points: 0,262; 2,294; 4,330; 5,349; 7,392; 9,440; 11,494; 12,523
labels: \text{frequency (Hz)}
caption: Across: how many steps (semitones, the piano keys including the black ones) above Middle C. Up: the frequency. The dots are the white keys from Middle C (on the left) to High C (on the right). The curve gets steeper as it goes up, because each step multiplies the frequency by the same amount instead of adding the same amount. After 12 steps the frequency has doubled.
:::

The length of a note is measured in **beats**, the steady pulse you tap your foot to.

::: definition Beat and tempo {#def-tempo}
A **beat** is the basic unit of time in music. The **tempo** is how many beats there are in one minute, written **bpm** (beats per minute). A fast tempo means short beats; a slow tempo means long beats. MakeCode starts at a tempo of 120 bpm.
:::

::: theorem How long is a beat? {#thm-beat}
At a tempo of $T$ bpm, one beat lasts

$$60\,000 \div T \text{ milliseconds,}$$

because one minute is 60 seconds, which is 60 000 milliseconds, shared between $T$ beats.
:::

At 120 bpm one beat lasts $60\,000 \div 120 = 500$ ms, half a second. At 60 bpm a beat lasts a whole second, like the ticking of a clock.

The Music group has these blocks:

| block | what it does |
|---|---|
| `play tone Middle C for 1 beat` | plays one note for a number of beats (1, 1/2, 1/4, 2, 4 …), then goes on |
| `rest(ms) 1 beat` | silence for a number of beats |
| `ring tone (Hz) Middle C` | starts a note that keeps sounding until another sound block or `stop all sounds` |
| `set tempo to (bpm) 120` | sets the tempo; `change tempo by (bpm) 20` makes it faster |
| `play melody … at tempo 120 (bpm)` | plays a short tune you draw on a grid of notes |
| `play sound giggle` | plays a ready-made sound effect: giggle, happy, sad, yawn and more (micro:bit V2) |

(In the newest version of the editor, some of these blocks end with a choice such as `until done`. Leave it as it is: it means "wait for the sound to finish before the next block".)

::: example Ding dong {#ex-ding-dong}
Make a doorbell: when button A is pressed, the micro:bit plays a high note for one beat and a lower note for two beats.

::: solution
```text
on button A pressed
  play tone Middle E for 1 beat
  play tone Middle C for 2 beats
```

"Ding" is E (330 Hz) and "dong" is the lower C (262 Hz), held for twice as long. At the starting tempo of 120 bpm, the doorbell lasts 1 + 2 = 3 beats, which is $3 \times 500 = 1500$ ms, one and a half seconds.
:::
:::

::: quiz
At a tempo of 60 bpm, how long does `play tone Middle C for 2 beats` last?
- [ ] half a second
- [ ] 1 second
- [x] 2 seconds
- [ ] 60 seconds
::: solution
At 60 bpm, one beat is $60\,000 \div 60 = 1000$ ms, which is 1 second. Two beats last 2 seconds.
:::
:::

## Tunes are sequences {#sec-tunes}

A tune is a **sequence**: notes in a fixed order. Change the order and you get a different tune, just as changing the order of a robot's steps gives a different route.

::: algorithm Turning a tune into blocks {#alg-tune}
1. Write the tune as a list of note names, and next to each one its length in beats. Use "rest" for a silence.
2. For each note, add a `play tone` block with that note and length.
3. For each rest, add a `rest(ms)` block with its length.
4. If a part repeats, put it inside a `repeat` loop instead of building it twice.
5. Choose the tempo with `set tempo to (bpm)` in `on start`.
6. Play it and listen. Compare with the tune in your head and fix one note at a time.
:::

::: example Twinkle, twinkle {#ex-twinkle}
The first line of *Twinkle, Twinkle, Little Star* is C C G G A A G, with the last G held for two beats. Write it in blocks and work out how long it takes at 120 bpm.

::: solution
```text
on button A pressed
  play tone Middle C for 1 beat
  play tone Middle C for 1 beat
  play tone Middle G for 1 beat
  play tone Middle G for 1 beat
  play tone Middle A for 1 beat
  play tone Middle A for 1 beat
  play tone Middle G for 2 beats
```

There are six one-beat notes and one two-beat note: $6 + 2 = 8$ beats. At 120 bpm one beat is 500 ms, so the line takes $8 \times 500 = 4000$ ms, **4 seconds**.
:::
:::

::: example A siren {#ex-siren}
What does this program sound like, and how long does it last?

```text
on button B pressed
  repeat 4 times
    play tone High C for 1/2 beat
    play tone Middle C for 1/2 beat
```

::: solution
It plays High C and Middle C quickly one after the other, four times: **high, low, high, low, high, low, high, low**, like an emergency vehicle's siren. Each time round the loop takes $\tfrac12 + \tfrac12 = 1$ beat, so the whole siren is 4 beats. At 120 bpm that is $4 \times 500 = 2000$ ms, 2 seconds. The two notes are an octave apart (523 Hz and 262 Hz), so the jump stands out clearly.
:::
:::

The flowchart adds up the beats as the siren plays. Each pair of notes is one time round the loop.

::: widget flowchart
nodes: s,start,Start; c,process,count = 0; d,decision,count < 4?; h,process,Play High C for 1/2 beat | beats = beats + 0.5; l,process,Play Middle C for 1/2 beat | beats = beats + 0.5; i,process,count = count + 1; o,io,Output beats; e,stop,Stop
edges: s>c>d; d>h,Yes; h>l>i; i>d; d>o,No; o>e
vars: beats = 0
caption: Step through the siren. Watch `beats` grow by a half for every note. What is the output at the end? Change it in your head to `repeat 6 times`: how many beats then, and how many seconds at 120 bpm?
:::

To make a tune faster without changing any notes, change the **tempo**. With `set tempo to (bpm) 240` in `on start`, every beat is 250 ms, so the twinkle line takes 2 seconds instead of 4. A game can play the same tune faster and faster as the levels go up, using `change tempo by (bpm) 20`.

::: warning No sound at all?
If the simulator plays your tune but the real micro:bit is silent, the program is probably fine. Check:

- Is it a **V1** board? It has no speaker: connect headphones or a buzzer between pin 0 and GND with crocodile clips.
- On a V2, is the sound switched off by a `set volume` block set to 0, or by a `stop all sounds` block that runs too early?
- Is the program actually on the board? Download it again.

And a safety habit: if you use headphones, start with the volume low, and hold them away from your ears the first time you try a new program. Tones from a micro:bit can be sharp and loud.
:::

## Sounds that react {#sec-react}

Sound is most useful as **feedback**: a sound that tells you something has happened. A click when a button is pressed, a happy tune when you win, a warning beep when something goes wrong. In the micro:bit, sounds go into event handlers and `if` blocks, just like pictures.

::: example A reaction to shaking {#ex-shake-sound}
Make the micro:bit V2 giggle when it is shaken and yawn when the logo is pressed.

::: solution
```text
on shake
  play sound giggle

on logo pressed
  play sound yawn
```

Each event plays its own ready-made sound. These sound effects (giggle, happy, hello, mysterious, sad, slide, soaring, spring, twinkle, yawn) are built into the V2. On a V1 you would use `play tone` blocks to make your own short tunes instead.
:::
:::

::: example A light theremin {#ex-theremin}
A **theremin** is an instrument you play by moving your hands in the air. Make a light theremin: the darker it is, the lower the note. Use `ring tone (Hz)` with a frequency worked out from the light level as `light level × 4 + 200`. What frequency does it play at light levels 0, 100 and 255?

::: solution
```text
forever
  ring tone (Hz) ((light level × 4) + 200)
  pause (ms) 50
```

The `forever` loop keeps reading the light and changing the note.

| light level | × 4 | + 200 = Hz |
|---|---|---|
| 0 | 0 | **200** |
| 100 | 400 | **600** |
| 255 | 1020 | **1220** |

Wave your hand over the LEDs and the note slides up and down. The `+ 200` makes sure the lowest note is still high enough to hear on a small speaker. Add an `on button A pressed` handler with `stop all sounds` so that people around you can have some peace!
:::
:::

::: quiz
A game should play a short "win" tune once when the score reaches 10. Where should the `play tone` blocks go?
- [ ] directly inside `forever`, with no `if`
- [x] inside an `if score = 10 then`, in the event handler that changes the score
- [ ] in `on start`
- [ ] in `on shake`
::: solution
The tune should play once, at the moment the score becomes 10. That happens in the event handler that changes the score, so we check there. Inside `forever` with no `if`, the tune would play over and over all the time; in `on start` it would play once, before the game had even begun.
:::
:::

::: history
Computers started making music very early. In 1951 two of the first electronic computers played tunes: CSIRAC in Australia played popular melodies at a conference, and the Ferranti Mark 1 in Manchester, England, was recorded by the BBC playing *God Save the King* and *Baa, Baa, Black Sheep*. They worked the same way as the micro:bit's `play tone`: the program switched a speaker on and off very quickly, and the rate of switching set the pitch. Later, home computers of the 1980s had special sound chips, and the beeps and tunes of early video games are still loved today.
:::

## Try it yourself

**A musical doorbell for your room.** Choose a tune that people in your family will recognise (a few notes of a song you all know). Write it down as note names and beats, following [[#alg-tune]]. Program it into `on button A pressed`. Then add a second tune on button B for "Do not disturb, I am busy!" and a third on A+B for "Come in!".

**A metronome.** Musicians practise with a metronome, which clicks on every beat. Make one: a `forever` loop that plays a short High C for 1/4 beat, rests for 3/4 beat, and flashes an LED on each click. Use A to `change tempo by (bpm) -10` and B to `change tempo by (bpm) 10`, and show the tempo with `show number`. (Hint: the Music group has a round `tempo (bpm)` block.)

## Where this leads

In [[physical-computing/radio-messages]] two micro:bits can play notes for each other. In [[physical-computing/building-a-gadget]] sound becomes feedback in a real gadget: a beep when a reaction game starts, a tune when a step goal is reached. How sounds are stored as numbers in a computer, with samples and bit depth, is in [[data-representation]].

::: summary
- The **pitch** of a note depends on its **frequency** in hertz: more vibrations per second sound higher. Going up an **octave** doubles the frequency (Middle C 262 Hz, High C 523 Hz).
- Note lengths are counted in **beats**. At a tempo of $T$ bpm, one beat lasts $60\,000 \div T$ ms; at 120 bpm, 500 ms.
- `play tone … for … beat` plays a note, `rest(ms)` plays silence, `set tempo to (bpm)` changes the speed of everything.
- A tune is a **sequence** of notes; repeated parts go in a `repeat` loop.
- Sounds are good **feedback**: put them in event handlers and `if` blocks so they play at the right moment.
- The V2 has a speaker and ready-made sound effects; a V1 needs headphones or a buzzer on pin 0 and GND.
:::

## Exercises

::: exercise Higher or lower? {level=1}
Which sounds higher, a note of 330 Hz or a note of 523 Hz? Which of the two is High C?

::: solution
523 Hz sounds **higher**: more vibrations every second. 523 Hz is **High C**; 330 Hz is E.
:::
:::

::: exercise One beat {level=1 check="1000"}
How many milliseconds does one beat last at a tempo of 60 bpm? (Enter the number.)

::: solution
$60\,000 \div 60 = 1000$ ms, one second.
:::
:::

::: exercise The silent board {level=1}
Tom's tune plays in the simulator but his micro:bit makes no sound. His board has no speaker on the back. What should he do?

::: solution
It is a V1 micro:bit, which has no speaker. Tom should connect headphones (with the volume low) or a small buzzer, using one crocodile clip on **pin 0** and one on **GND**. The program does not need to change.
:::
:::

::: exercise How long is the tune? {level=2 check="6"}
A tune has 8 one-beat notes and 2 two-beat notes. The tempo is 120 bpm. How many seconds does it last? (Enter the number of seconds.)

::: solution
Count the beats: $8 \times 1 + 2 \times 2 = 8 + 4 = 12$ beats. At 120 bpm one beat is 500 ms, so the tune lasts $12 \times 500 = 6000$ ms, which is **6** seconds.
:::
:::

::: exercise Faster tempo {level=2 check="600"}
How many milliseconds does one beat last at 100 bpm? (Enter the number.)

::: solution
$60\,000 \div 100 = 600$ ms.
:::
:::

::: exercise A winning tune {level=2}
Write an event handler that, when button A is pressed, plays the notes C, E, G, High C, each for half a beat, and then shows a smiley. How long is the tune at 120 bpm?

::: solution
```text
on button A pressed
  play tone Middle C for 1/2 beat
  play tone Middle E for 1/2 beat
  play tone Middle G for 1/2 beat
  play tone High C for 1/2 beat
  show icon ☺
```

Four half beats make 2 beats: $2 \times 500 = 1000$ ms, 1 second. The notes climb upwards, which sounds cheerful, like a fanfare. The smiley appears when the last note has finished, because each `play tone` waits for its note to end.
:::
:::

::: exercise Octaves {level=3 check="1760"}
The A above Middle C is 440 Hz. What is the frequency of the A **two** octaves higher? (Enter the number of hertz.)

::: solution
Each octave up doubles the frequency: one octave higher is $440 \times 2 = 880$ Hz, and two octaves higher is $880 \times 2 = 1760$ Hz. (One octave **lower** would be $440 \div 2 = 220$ Hz.)
:::
:::

::: exercise Theremin notes {level=3 check="600"}
Using the light theremin of [[#ex-theremin]], frequency = `light level × 4 + 200`:

(a) What frequency is played at a light level of 100? (Enter this number.)
(b) What light level gives a frequency of 1000 Hz?
(c) Change the formula so that the lowest note (light level 0) is Middle C, 262 Hz, and full brightness (255) plays about 1282 Hz.

::: solution
(a) $100 \times 4 + 200 = 400 + 200 = 600$ Hz.

(b) We need $\text{light level} \times 4 + 200 = 1000$, so $\text{light level} \times 4 = 800$ and the light level is $800 \div 4 = 200$.

(c) Use `light level × 4 + 262`. At 0 it plays 262 Hz (Middle C), and at 255 it plays $255 \times 4 + 262 = 1020 + 262 = 1282$ Hz.
:::
:::
