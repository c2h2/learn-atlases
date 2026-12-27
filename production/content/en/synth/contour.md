A slowly swelling patch sounds rich when you hold a key. In a passage of short key presses it nearly disappears. Raising the track fader makes the held notes too loud and leaves the imbalance intact. Look at the envelope at the instant of key release. A short gate may interrupt the sound before it has even reached the intended peak.

## Separate time settings from level settings

:::definition Amplitude envelope {#def-adsr}
An **amplitude envelope** multiplies a sound by a changing gain. The common ADSR form has four parts. **Attack** rises to a peak. **Decay** moves from that peak towards a lower **sustain** level, which holds while the gate stays open. **Release** begins when the gate closes and carries the level towards zero.
:::

:::definition Sustain level {#def-sustain}
The **sustain level** specifies an amplitude reached after decay. It is a value, here 40% of the peak. The time spent there depends on how long the key stays down after attack and decay have finished. A short press can give a sustain stage of zero duration even when the level setting is high.
:::

The vertical pin marks the end of the gate. Everything before the pin is controlled by the held-key envelope. Everything after it belongs to release. Read the orange dot as the actual gain at the instant the player lets go. A different length of key press can put that dot on any of the first three stages.

:::example The full sequence
Set attack to 100 ms, decay to 200 ms and key length to 600 ms. How much time does the note spend at sustain? Add 300 ms release and find its finish.
:::solution
The peak arrives at 100 ms and sustain begins at 300 ms. Key release comes at 600 ms, so sustain lasts 300 ms. Release then runs to 900 ms, starting from 40% amplitude.
:::
:::

:::theorem Release from the level already reached {#the-keyup}
Let attack take $A$ ms, decay take $D$ ms and the gate close at $H$ ms. In this linear model the key-up gain is $H/A$ if $H<A$. During decay it is $1-0.6(H-A)/D$. Once $H\ge A+D$ it is 0.4. Release lasts $R$ ms from that gain.
:::

:::proof
Attack moves from zero to one, so its completed fraction is the gain. Decay covers a drop of 0.6. Multiply that drop by the fraction of decay already completed and subtract it from the peak. Starting release from the result keeps the envelope continuous even when the key interrupts an earlier stage.
:::

:::widget contour
title: Set an envelope for a short key press
attack: 100
decay: 200
held: 250
release: 300
caption: Compare the default 250 ms key press. Increase attack to 500 ms while keeping the key length fixed. Then extend the key to 900 ms. Check which stage owns the orange dot in each trial. Listen at low level for the change in peak strength.
:::

:::example Release during decay
The default gate ends at 250 ms. Attack lasts 100 and decay 200 ms. Why does release start at 55%?
:::solution
Decay has run for 150 of its 200 ms. Three quarters of the 0.6 drop has occurred, giving a loss of 0.45. The remaining gain is $1-0.45=0.55$. With 300 ms release the sound ends at 550 ms.
:::
:::

:::example Release during attack
A 50 ms key press meets a 500 ms attack. What peak can it reach and how far below full amplitude is that?
:::solution
The gain reaches $50/500=0.1$ and immediately starts falling. Its peak is $20\log_{10}(0.1)=-20$ dB relative to full amplitude. A longer release changes the tail but cannot make this peak higher.
:::
:::

## Choose a shape for the playing style

:::example Meet a minimum response
The shortest deliberate gate is 80 ms. What is the longest linear attack allowing it to reach at least 80% of the peak before release?
:::solution
For a gate that interrupts attack, require $80/A\ge0.8$. This gives $A\le100$ ms. At 100 ms the gain reaches exactly 80%. With a sufficiently shorter attack it reaches the peak and may enter decay.
:::
:::

:::intuition Match the shortest useful gesture
Load a sustained patch and disable velocity variation for a test. Draw isolated notes with gates of 80, 250 and 800 ms at the same pitch. Render a pass with slow attack and another with a shorter attack. Check each peak and the level where release begins. Choose the attack from the shortest intentional note. Set decay and sustain while listening to a longer one. Finally restore performance velocity and check the shortest gap between notes for excess release overlap.
:::

:::quiz
Which control specifies a level in the standard ADSR naming used here?
- [ ] Attack
- [x] Sustain
- [ ] Release
:::solution
Sustain is the level held after decay for as long as the gate permits.
:::
:::

:::warning Real envelope generators differ
The figure uses linear segments and a fixed release duration, even from a low starting value. Some instruments use curved segments, a fixed release rate or a retrigger mode that begins from the current value. Verify the behaviour using short gates before copying numbers between devices.
:::

:::history Envelopes in a programmable voice
The [Csound madsr manual](https://csound.com/docs/manual/madsr.html) describes an envelope tied to MIDI note duration. Inspecting how a software envelope handles release helps explain why a fixed diagram alone cannot predict every short note.
:::

## Where this leads

Delay pitch motion until the attack has passed in [[synth/lfo]].

:::summary
- Sustain is a level and can occupy no time at all.
- A short gate can interrupt attack or decay.
- The lab releases from the current gain.
- Choose settings using the intended range of note lengths.
:::

## Exercises

:::exercise Reach sustain {level=1 check="300"}
Attack lasts 120 ms and decay 180 ms. When can sustain begin in ms?
:::solution
Adding the stages gives 300 ms.
:::
:::

:::exercise Fixed level {level=1 check="40"}
Enter the lab’s sustain percentage.
:::solution
The held level is 40%.
:::
:::

:::exercise End {level=1 check="700"}
A gate lasts 400 ms and release 300 ms. Find the end in ms.
:::solution
The end is 700 ms.
:::
:::

:::exercise Interrupted rise {level=2 check="25"}
A 100 ms gate meets a 400 ms attack. Find peak amplitude in percent.
:::solution
The completed fraction is one quarter, or 25%.
:::
:::

:::exercise Half the decay {level=2 check="70"}
Find key-up amplitude in percent halfway through decay.
:::solution
Halfway between 100 and 40 gives 70%.
:::
:::

:::exercise Sustain time {level=2 check="200"}
Attack and decay total 350 ms. The gate lasts 550 ms. How many ms of sustain occur?
:::solution
Subtract 350 from 550 to obtain 200 ms.
:::
:::

:::exercise A common end {level=3}
Two notes both finish at 800 ms. One has a 300 ms gate and the other 600 ms. Find the two release settings and explain why their shapes can differ.
:::hint
Subtract each gate from the common duration.
:::
:::solution
Use releases of 500 and 200 ms. The shorter gate can enter release from a different stage and level, and its fade lasts longer.
:::
:::

:::exercise Halfway to silence {level=3}
Attack and decay last 100 and 200 ms. The key lifts at 150 ms and release lasts 400 ms. Find amplitude at 350 ms as a percentage.
:::hint
Calculate the release starting value first.
:::
:::solution
One quarter of decay has elapsed, so key-up gain is $1-0.6/4=0.85$. At 350 ms release is halfway complete. Gain is 42.5%.
:::
:::
