A brief foreground accent competes with a continuous bed. You can hear the accent easily when you mute the bed, yet you want the texture to continue. Put a compressor on the bed and let the accent tell it when to reduce the level. The audio that makes the decision and the audio that gets quieter now travel along different routes.

## Trace two paths into one processor

:::definition External sidechain key {#def-key}
The **key** is the signal supplied to a detector. An external sidechain takes that key from another source. Here the key starts 100 ms into the experiment and lasts 100 ms. It controls a gain applied to a separate sustained tone. The listening button lets you hear only that tone as its level moves.
:::

:::definition Ducking {#def-duck}
**Ducking** lowers one signal in response to another. The foreground may still reach the main mix by its own channel. Its sidechain copy can have a separate level, filter or tap position. These choices let you change the amount of ducking while preserving the foreground balance.
:::

:::example Put the processor on the right track
A short knock should clear space in a long texture. Which channel carries the compressor and which supplies the key?
:::solution
Insert the compressor on the texture. Enable an external detector input and select the knock track as its source. Keep the original knock routed to the mix. Listen to the texture alone with the key route active. It should dip when the knock occurs.
:::
:::

:::theorem Calculate depth and recovery separately {#the-duck}
For key peak $K$ and threshold $T$ in dBFS, a fixed four-to-one ratio gives maximum reduction $D=0.75\max(0,K-T)$ dB. From 100 to 200 ms the model applies that reduction immediately. After 200 ms the reduction becomes $D e^{-(t-200)/R}$ for time $t$ and recovery constant $R$ in milliseconds.
:::

:::proof
One quarter of the key’s above-threshold excess remains after a four-to-one curve. The removed three quarters determine the gain change on the audible path. Once the key falls away, decay the existing reduction toward zero. The recovery clock starts at the trailing edge of the key, 200 ms after the ruler begins.
:::

:::widget duck
title: Let a sidechain clear space
key: -12
threshold: -24
release: 180
caption: Save the initial −12 dBFS key, −24 dBFS threshold and 180 ms recovery. Watch the purple key above the blue response. Compare recovery settings of 90 and 500 ms. Listen at low volume for the dip in the steady tone. Raise the threshold to −12 and listen again.
:::

:::example Read the maximum depth
The key holds at −12 dBFS, threshold at −24 dBFS. If the bed initially peaks at −18 dBFS, what level does it reach while the key is active?
:::solution
The key exceeds threshold by 12 dB. Three quarters of that is 9 dB. Subtract 9 from the bed’s −18 to obtain −27 dBFS. The foreground’s direct channel can keep its original level throughout.
:::
:::

## Fit the recovery to the next event

:::example Two points on the return
At the default settings, how much reduction remains at 400 and 800 ms?
:::solution
The elapsed recovery times are 200 and 600 ms. Multiply 9 dB by $e^{-200/180}$ and $e^{-600/180}$ to obtain about 2.96 and 0.32 dB. The bed has mostly recovered by the end of the graph, but the earlier detail still arrives several decibels down.
:::
:::

:::example A tap before the fader
You fade the foreground channel down, but the bed still ducks just as deeply. What route could explain this?
:::solution
A pre-fader key can keep feeding its original level while the audible foreground falls. Choose a post-fader tap if the duck should follow that fade. If the silent control rhythm is intentional, keep the independent route and label it clearly in the session.
:::
:::

:::intuition Print the key and the audible result
Take a short section with an original knock and sustained bed. Save the dry bed and the key on independent tracks. Set a modest duck and print the processed bed with the key routed to the detector. Check that exporting the bed alone has preserved the key signal. Some solo or mute arrangements can interrupt a sidechain route. Restore the foreground and listen through several overlaps. Compare a quick recovery with one that lasts into the next phrase. Keep the shallowest depth that gives the foreground a clear opening without obvious unwanted movement in the bed.
:::

:::quiz
The key sits below threshold and the bed itself is loud. What does the external detector request in this model?
- [ ] Strong reduction from the bed
- [x] Zero new reduction
- [ ] A boost to the key
:::solution
Only the external key drives the decision. Any existing reduction can continue recovering.
:::
:::

:::warning Immediate attack makes the model easy to inspect
The key has a rectangular envelope and the gain change begins instantly. A real processor may use attack smoothing, filtering, lookahead or programme-dependent release. The audible tone alone demonstrates the level change. The graph’s lower line shows reduction as a downward movement, without a calibrated bed input level.
:::

:::history Routing the detector separately
The compressor section of the [Live audio effect reference](https://www.ableton.com/en/live-manual/12/live-audio-effect-reference/) describes external sidechain routing and detector filtering. These controls let an engineer select which part of a signal drives a gain change.
:::

## Where this leads

Blend processed and direct paths in [[control/parallel]].

:::summary
- The key controls reduction on a separate signal.
- Calculate the depth from the key’s excess.
- Recovery starts at the end of the key here.
- Check the key route when rendering isolated tracks.
:::

## Exercises

:::exercise Duration {level=1 check="100"}
The key runs from 100 to 200 ms. How long in ms is it active?
:::solution
The difference is 100 ms.
:::
:::

:::exercise Default depth {level=1 check="9"}
The key exceeds threshold by 12 dB. Find reduction in dB at four to one.
:::solution
Three quarters of twelve is nine.
:::
:::

:::exercise Below threshold {level=1 check="0"}
Key −30 dBFS and threshold −24 dBFS. Find new reduction in dB.
:::solution
There is no positive excess, so zero.
:::
:::

:::exercise Bed level {level=2 check="-26"}
A bed at −20 dBFS receives 6 dB of reduction. Find its new peak in dBFS.
:::solution
Subtract six to get −26.
:::
:::

:::exercise Recovery time {level=2 check="600"}
At 800 ms how many milliseconds have passed since the key ended?
:::solution
Subtract 200 from 800 for 600.
:::
:::

:::exercise Target threshold {level=2 check="-20"}
A −12 dBFS key should cause 6 dB of reduction. Find threshold in dBFS.
:::solution
Eight dB excess gives six removed. Set threshold to −20.
:::
:::

:::exercise Restore before a detail {level=3}
For a 9 dB duck, choose between 90 and 180 ms recovery to leave less than 1 dB at the 400 ms marker.
:::hint
Use time since the falling edge.
:::
:::solution
With 200 ms to recover, 90 ms leaves about 0.98 dB. The 180 ms option leaves about 2.96 dB. Choose 90 ms and check the sound of the faster rise.
:::
:::

:::exercise A clean solo loses the effect {level=3}
A full-mix render ducks correctly, but a solo bed render stays flat. Give a diagnostic procedure.
:::hint
Separate a silent direct output from an active control feed.
:::
:::solution
Watch the key input meter during solo playback. Restore the detector route while keeping its direct channel out of the bed print. Verify the reduction meter and compare the timing against the full mix.
:::
:::
