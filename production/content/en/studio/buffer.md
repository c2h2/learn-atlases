A performer hears each tap a little late through the headphones. Reducing the buffer makes the response feel immediate, but now a burst of crackles arrives whenever a heavy effect opens. These symptoms point in opposite directions. Find the time available for each batch of sound and the time spent waiting for a monitored signal to return. They share one setting but answer different questions.

## Calculate the next deadline

:::definition Audio buffer {#def-buffer}
An **audio buffer** holds a block of sample frames ready to be processed or handed to a device. A size of 128 frames covers 128 successive time instants across all channels. The device continues consuming audio at the sample rate while the computer prepares another block.
:::

:::theorem Time per block {#the-deadline}
At $R$ frames per second, a block of $N$ frames lasts $D=1000N/R$ milliseconds. If the processing chain takes $C$ milliseconds per block, the simple model leaves $D-C$ milliseconds to spare.
:::

:::proof
Each frame accounts for $1/R$ seconds. Multiply by the number of frames, then by 1000 to convert seconds to milliseconds. The next block must be ready by the time the current one runs out. Work done during that interval uses up the available margin.
:::

:::example A narrow margin
At 48 kHz, can a 128-frame block accommodate 2 ms of processing?
:::solution
The device consumes 48 frames each millisecond. Divide 128 by 48 to get about 2.667 ms. The work fits with 0.667 ms left. An occasional extra millisecond would already miss the deadline.
:::
:::

:::example Halve the block
Try 64 frames at the same rate. What if the workload remains at 2 ms?
:::solution
The block now covers 1.333 ms, so the margin is about −0.667 ms. Missing data can create a click or gap. Real workloads can fall with block size, so measure the smaller block before rejecting it.
:::
:::

## Separate the return trip from the work

:::definition Round-trip latency {#def-roundtrip}
**Round-trip latency** is the time for a signal to enter the audio system, pass through a monitored route and reach the physical output. For an illustrative estimate, allow one block each way and an additional delay $E$ for conversion and other buffering. The total is $2D+E$.
:::

In this schedule the computer works during the available block. Shortening the processing time while keeping the same delivery schedule buys reliability. A processor that deliberately holds audio to inspect future samples, known as lookahead, can add a separate delay even if it takes very little computing time.

:::widget buffer
title: Set a buffer for the job
size: 128
cost: 2
extra: 3
caption: Compare the default readings at 128 frames. Lower processing time alone. Watch the bottom bar shrink while the return trip stays fixed. Then set 64 frames and 2 ms of work. Increase other latency and inspect which warning persists.
:::

:::example A headphone estimate
Estimate the return trip for 128 frames at 48 kHz with 3 ms of other latency. What changes at 256 frames?
:::solution
At 128 frames the total is $2(128/48)+3=8.333$ ms approximately. At 256 it rises to about 13.667 ms. Doubling the block leaves the extra 3 ms untouched.
:::
:::

:::example The slow plug-in
A stage adds 480 frames of lookahead at 48 kHz. Can changing from 128 to 64 frames remove that delay?
:::solution
The lookahead alone contributes 10 ms. The buffer change saves about 2.667 ms across both directions. Use a low-latency mode or remove the processor from the live route, then verify the reported latency.
:::
:::

:::quiz
Which adjustment increases the block deadline at a fixed rate?
- [ ] Mute the track
- [x] Increase the frame count
- [ ] Reduce converter latency
:::solution
More frames take longer for the device to consume. Muting might change workload but leaves the block duration alone.
:::
:::

:::intuition Keep two tested settings
Save your project. Play a busy section with the intended recording track monitored at low level. Inspect the driver buffer, reported input and output delays and real-time overload indicator. Test one smaller supported size, listening through the busiest transition several times. Note a stable recording setting and a more generous mixing setting. If a processor adds lookahead, test again with it removed in a copy of the session. Bypass can leave compensation active.
:::

:::warning Treat this as a budget
Drivers may use extra safety buffers. Scheduling and background activity vary from block to block. The figure permits arbitrary illustrative costs at 48 kHz. Use the actual driver choices and repeated measurements before relying on an estimate.
:::

:::history A workstation’s clock
The [Ardour manual](https://manual.ardour.org/synchronization/latency-and-latency-compensation/) distinguishes hardware latency from processing and compensation. That distinction explains how recorded material can line up on playback even when the live monitor feels late.
:::

## Where this leads

Build a single monitoring route in [[capture/cue]] and save a transportable copy in [[studio/collect]].

:::summary
- Block duration depends on frames and rate.
- A negative margin signals a missed deadline.
- Lookahead and computing cost are separate quantities.
- Test both recording and mixing workloads.
:::

## Exercises

:::exercise Frames in a millisecond {level=1 check="48"}
At 48 kHz, how many frames pass in 1 ms?
:::solution
48,000 divided by 1000 gives 48.
:::
:::

:::exercise Four milliseconds {level=1 check="4"}
Find the duration in ms of 192 frames at 48 kHz.
:::solution
Divide 192 by 48 to get 4 ms.
:::
:::

:::exercise Spare time {level=1 check="1.5"}
A block lasts 4 ms. Work costs 2.5 ms. How many ms remain?
:::solution
Subtract 2.5 from 4 for 1.5 ms.
:::
:::

:::exercise Both directions {level=2 check="11"}
Each buffer lasts 4 ms and other latency totals 3 ms. Find the estimated round trip in ms.
:::solution
The estimate is $4+4+3=11$ ms.
:::
:::

:::exercise Higher sample rate {level=2 check="2"}
What duration in ms does 192 frames cover at 96 kHz?
:::solution
At 96 frames per ms the block covers 2 ms.
:::
:::

:::exercise A misleading average {level=2}
Average work takes 2 ms for a 3 ms block. Why might one click remain?
:::solution
A single 4 ms workload can miss its deadline even when other blocks finish early.
:::
:::

:::exercise Choose a size {level=3}
At 48 kHz choose between 64, 128 and 256 frames. Work takes 2 ms, other latency is 2 ms and the estimated return must stay below 9 ms. Which fits?
:::hint
Test the work budget and the return limit separately.
:::
:::solution
64 misses the work deadline. 128 fits the work and returns in about 7.333 ms. 256 returns in 12.667 ms. Only 128 meets both conditions.
:::
:::

:::exercise A surprising report {level=3}
A driver reports a 12 ms return with 192 frames at 48 kHz. Estimate the extra latency and explain why this could change after switching devices.
:::hint
Compute the contribution of the two blocks first.
:::
:::solution
Two blocks account for 8 ms, leaving 4 ms. Driver safety buffers and converter pipelines can differ between devices, so repeat the measurement.
:::
:::
