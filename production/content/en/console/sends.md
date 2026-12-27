A performer asks for more of a guide sound in the headphones. You raise the track fader and disturb the balance in the control room. Later you lower the fader for a quiet section and the guide disappears from the headphones again. The useful question is where the two mixes separate. One small change in the send position can give each listener independent control.

## Identify the tap point

:::definition Auxiliary send {#def-tap}
An **auxiliary send** takes a copy of the signal at a chosen point and passes it through a separate gain control to another bus. The normal channel path continues. The destination could be a cue mix for a performer, a reverb shared by several tracks or a control signal for a dynamics processor.
:::

:::definition Pre-fader and post-fader {#def-positions}
A **pre-fader send** taps the path before the channel fader. A **post-fader send** taps it after that fader. These terms describe the relationship to one particular control. A pre-fader tap can still follow an input trim or an insert effect that occurs earlier in the strip.
:::

:::example Build the first cue
A guide peaks at −12 dBFS and the dry fader is at −6 dB. Use a pre-fader send of −12 dB. What does each path carry?
:::solution
The main path peaks at −18 dBFS. The cue path receives −12 dBFS at its tap and removes another 12 dB, giving −24 dBFS before other cue sources are added. Changing the main fader leaves this send reading fixed.
:::
:::

:::theorem Compare the branches {#the-tap}
Let source peak be $P$ dBFS, fader gain $F$ dB and send gain $S$ dB. Dry peak is $P+F$. Send peak is $P+S$ when pre-fader or $P+F+S$ when post-fader. The send relative to dry is therefore $S-F$ or $S$ respectively.
:::

:::proof
Follow the incoming signal along each branch and add every gain it crosses. Subtract dry level from send level. Any gain shared by both paths cancels in the difference. Only a pre-fader tap leaves the channel fader outside the send calculation.
:::

:::widget sends
title: Choose a pre- or post-fader send
fader: -6
send: -12
post: 1
caption: Save the post-fader case with Compare. Pull the track fader from −6 to −18 dB. Note the relative send reading. Set Post-fader to zero and repeat the move. Trace the orange branch from its new origin to the send output.
:::

:::example A reverb that follows the source
The source is −12 dBFS and the post-fader send is −12 dB. What happens when the dry fader drops from −6 to −18 dB?
:::solution
Dry peak falls from −18 to −30 dBFS. The reverb input falls from −30 to −42 dBFS. Both have fallen by 12 dB. The effect still receives a signal 12 dB below dry, while an existing reverb tail can continue to decay.
:::
:::

## Decide which controls should move together

:::example A wet ending
You want a sound to recede into reverb as the dry fader goes down. Which tap makes this easy?
:::solution
Try a pre-fader send. The reverb continues receiving the source as dry level falls, so the balance shifts toward the effect. To stop feeding it at a chosen time, automate the send as a second move. Allow its tail to finish.
:::
:::

:::example Change the tap without a jump
A pre-fader send is at −15 dB and the track fader at −9 dB. What post-fader send gain preserves the current feed?
:::solution
The new branch already includes −9 dB. It needs another −6 dB to reach the same total attenuation of 15 dB. Verify the bus meter. Further changes to the fader now affect both branches.
:::
:::

:::intuition Route a cue and an effect
Start with an empty cue bus routed to a spare meter or an unconnected output. Keep physical monitoring low. Add a separate reverb return feeding the main mix, with the effect set to pass only wet signal. Send one track to both. Label the cue tap pre-fader and the reverb tap post-fader. Lower the channel by 10 dB and log the two bus input readings. Restore the fader, then lower an earlier trim by 10 dB. Check which readings change this time. Test mute behaviour on the meter before relying on it during a session.
:::

:::quiz
Which branch keeps its send-to-dry ratio constant as the channel fader moves in this model?
- [x] Post-fader
- [ ] Pre-fader
- [ ] Both equally
:::solution
The post-fader tap receives the same fader change as the dry output.
:::
:::

:::warning A send reading stops at the bus input
The figure omits return processing, bus gain, panning, mute logic and feedback paths. A wet return can include many sends and old tails. Check the destination before opening a route. Avoid feeding a bus back into itself through an unintended send.
:::

:::history One tap for many uses
[Ardour’s guide to auxiliary sends](https://manual.ardour.org/signal-routing/aux-sends/) describes how the same routing device can serve monitors or effects. Its position among processors determines exactly which version of the signal reaches the destination.
:::

## Where this leads

Split a single source into two speaker feeds in [[console/pan]].

:::summary
- A send creates another route from a chosen tap.
- A pre-fader feed can stay independent of fader changes.
- Post-fader sends follow the dry fader in this model.
- Measure the effect input and return separately.
:::

## Exercises

:::exercise Dry peak {level=1 check="-18"}
Source −12 dBFS, fader −6 dB. Find dry peak in dBFS.
:::solution
Add the gains for −18.
:::
:::

:::exercise Pre-fader peak {level=1 check="-24"}
The source is −12 dBFS and the pre-fader send −12 dB. Find send peak in dBFS.
:::solution
Source plus send gives −24.
:::
:::

:::exercise Post-fader peak {level=1 check="-30"}
Use the same levels with a post-fader send and a −6 dB channel fader. Find send peak in dBFS.
:::solution
Include the fader to get −30.
:::
:::

:::exercise Relative cue {level=2 check="6"}
A pre-fader send is −12 dB and the fader is −18 dB. How many dB above dry is the send?
:::solution
Subtract −18 from −12 for +6.
:::
:::

:::exercise Post target {level=2 check="-8"}
Dry peak is −20 dBFS. Find post-fader send gain in dB for a −28 dBFS feed.
:::solution
The feed needs 8 dB attenuation, so use −8.
:::
:::

:::exercise Earlier trim {level=2}
Trim falls 3 dB before both taps. What changes?
:::solution
In a linear path both send and dry levels fall 3 dB. Their difference stays fixed.
:::
:::

:::exercise Impossible switch {level=3}
A pre-fader gain of −3 dB feeds a cue. The fader is −12 dB. Can the post-fader control in this lab reproduce the same cue level?
:::hint
Compare the required gain with the slider’s upper limit.
:::
:::solution
It would need +9 dB, beyond the send’s 0 dB maximum. Keep the earlier tap or revise the gain structure and confirm the new level on a meter.
:::
:::

:::exercise An unwanted double {level=3}
A reverb send makes the dry attack louder even with a very long predelay. What should you inspect?
:::hint
Look for a direct component in the return.
:::
:::solution
Solo the return. Its mix control may pass a direct copy along with the reverb. On a dedicated parallel return, try wet only and check for duplicate routes to the main output.
:::
:::
