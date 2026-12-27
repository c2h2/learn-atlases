A collaborator asks for a sound to arrive nine seconds after the picture starts. You put it on beat three of bar five. At rehearsal tempo the two instructions agree perfectly. Then the tempo drops and the cue arrives late. Which instruction should the marker follow? You need two rulers and a declared starting point to answer that.

## Count the gaps leading to the marker

:::definition Tempo and beat unit {#def-tempo}
A tempo in **beats per minute** (BPM) counts a specified unit of musical time. Here each beat is one quarter note. At a constant tempo $T$, the time between successive beats is $60/T$ seconds. A tempo indication needs a beat unit if different readers might count the same bar differently.
:::

:::definition Bar and beat address {#def-position}
A **bar** groups beats according to a metre. In our 4/4 session each bar contains four quarter-note beats. The address 5.3 names the start of the third beat in bar five. Treat the dot as a separator between fields, even when an editor adds a third field for subdivisions.
:::

Set the first downbeat, 1.1, at zero elapsed seconds. Imagine walking along the upper ruler. You are already standing on the first mark when the clock starts. It takes one complete step to reach beat two and four steps to reach the next bar. The printed address is always one ahead of the number of completed units at that scale.

:::theorem From a beat address to elapsed time {#the-address}
In steady 4/4 with this origin, the start of beat $b$ in bar $m$ falls at $t=[4(m-1)+b-1]60/T$ seconds.
:::

:::proof
There are $m-1$ whole bars behind the marker. Each contributes four intervals. Inside the current bar another $b-1$ intervals have passed. Multiplying their sum by seconds per interval gives the time on the lower ruler.
:::

:::example Nine seconds
At 120 BPM, where is 5.3 in seconds?
:::solution
Four complete bars supply sixteen beats. Add two beats to reach the third beat. Each beat lasts half a second, so the eighteen elapsed beats take nine seconds.
:::
:::

:::widget ruler
title: Read bars and seconds together
tempo: 120
bar: 5
beat: 3
caption: Choose Compare on 5.3 at 120 BPM. Slow the tempo to 90. Inspect the pin against the numbered bars and read its new time. Move to 1.1 and change tempo again. Explain why this position stays still.
:::

:::example A fixed deadline
At 90 BPM the marker on 5.3 now lands at 12 seconds. Can the nine-second cue sit exactly on a quarter-note beat?
:::solution
Nine seconds contains $9(90/60)=13.5$ beats. Three bars use twelve beats, leaving one and a half. The cue belongs halfway between beats two and three of bar four. Use a finer grid or lock the cue to clock time.
:::
:::

## Measure to the end of the last bar

:::example Eight complete bars
A loop starts at 1.1 and covers eight bars at 100 BPM. Where is the right edge and how long is the loop?
:::solution
The eighth bar begins at 8.1 and must still play. Place the end boundary at 9.1. The loop has 32 beat intervals of 0.6 seconds each, or 19.2 seconds.
:::
:::

:::example A tempo change
Play two bars at 120 BPM followed by two at 80 BPM. When does bar five begin?
:::solution
The first eight beats take four seconds. The next eight take six. The total is ten seconds. Averaging 120 and 80 first would give 9.6 seconds because the slower section takes more clock time.
:::
:::

:::quiz
What stays constant when a marker follows 5.3 through a global tempo change?
- [ ] Seconds from the start
- [ ] Its sample index
- [x] The number of preceding beats
:::solution
The musical address fixes the number of intervals. Tempo determines how long they take.
:::
:::

:::intuition Test your workstation’s timebase
Save a copy. Put a short original sound at 5.3 and add a marker at the same point. Show both bars and seconds, or switch ruler formats without moving the cursor. Change the project tempo from 120 to 90 and note the start time and duration of the sound separately. A clip can follow a beat while its recorded duration stays fixed. Find the timebase and stretch options that explain your readings. Restore the saved copy before setting the final cue.
:::

:::warning Check the origin
Some projects include a count-in, a pickup or a timecode offset. First locate the clock time of 1.1. Add it to the elapsed duration. For changing metre or tempo, divide the journey into spans with a common counting rule.
:::

:::history Two rulers in one editor
The [Live 6 announcement](https://www.ableton.com/en/pages/press/releases/2006_07_14a/) describes working to picture. A timeline shared with video makes the choice between musical position and clock time particularly visible.
:::

## Where this leads

Subdivide a beat in [[pulse/grid]] or count the sample frames in a timed region in [[studio/format]].

:::summary
- The first beat starts at zero elapsed beats.
- State the beat unit alongside BPM.
- Include the final bar by ending at the next downbeat.
- Add durations across tempo changes.
:::

## Exercises

:::exercise A slower beat {level=1 check="0.75"}
How many seconds separate quarter beats at 80 BPM?
:::solution
Divide 60 by 80 to get 0.75 seconds.
:::
:::

:::exercise Bar three {level=1 check="8"}
How many beats have elapsed at 3.1 in 4/4?
:::solution
Two full bars give eight beats.
:::
:::

:::exercise Last beat {level=1 check="3.5"}
Give the start of 2.4 at 120 BPM in seconds.
:::solution
Seven completed beats at half a second give 3.5 seconds.
:::
:::

:::exercise Reverse the lookup {level=2}
At 100 BPM a cue starts at 7.8 seconds. Give its bar and beat.
:::solution
Divide by 0.6 seconds to get thirteen beats. Twelve finish three bars and one more takes us to 4.2.
:::
:::

:::exercise Fit an opening {level=2 check="96"}
Eight bars of 4/4 must take 20 seconds. Find the BPM.
:::solution
There are 32 beats in 20 seconds. Multiply by three to get 96 per minute.
:::
:::

:::exercise Meter change {level=2 check="7"}
A 3/4 session uses 90 quarter beats per minute. How many beats precede 3.2?
:::solution
Two full bars give six beats. The second beat follows one more, totalling seven.
:::
:::

:::exercise Align a late start {level=3}
Bar 1 starts at clock time 2 seconds. Find 4.3 when the first bar is 60 BPM and the rest 120 BPM in 4/4.
:::hint
Keep the clock offset separate from both tempo spans.
:::
:::solution
The first bar takes four seconds. From 2.1 to 4.3 is ten more beats, or five seconds. The clock reads $2+4+5=11$ seconds.
:::
:::

:::exercise Diagnose a loop {level=3}
A supposed four-bar loop repeats after six seconds at 120 BPM in 4/4. Give a plausible boundary error and a test.
:::hint
Convert the observed duration back into complete bars.
:::
:::solution
Six seconds is twelve beats or three bars. A loop from 1.1 to 4.1 would do this. Inspect the end address and move it to 5.1. Check for eight seconds between starts.
:::
:::
