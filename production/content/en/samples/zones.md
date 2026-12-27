Your recording of a struck glass sounds convincing at its original pitch. A few keys higher it still works. An octave up the attack is too quick and the tail disappears before the rest of the arrangement has settled. A second recording can carry the upper keys. The decision is where to pass responsibility from one source to the other.

## Tell the sampler what it has

:::definition Root key {#def-root}
The **root key** is the MIDI note number assigned to a sample’s original playback speed before any fine tuning. For a recording already tuned to that key, pressing it plays the recorded pitch. A different root assignment changes the playback rate used for every key served by the sample.
:::

:::definition Key zone and split {#def-zone}
A **key zone** specifies which played notes trigger a particular source. In the lab, A receives every key from 48 up to the one just below the split. B receives the split key itself and all higher keys through 84. B always has root 72. Moving the boundary changes which recording the sampler chooses.
:::

Keep the two roles distinct. A recording rooted at 60 can serve a key as high as 71 if the split begins at 72. The same root can serve only keys below 60 if the split begins there. The root describes the source’s tuning reference even when its own key currently triggers another source.

:::theorem Translate key distance into playback speed {#the-rate}
In linked, equal-tempered playback, a played key $k$ selects a source with root $r$ and speed factor $v=2^{(k-r)/12}$. An original duration $D$ becomes $D/v$.
:::

:::proof
The difference $k-r$ counts semitone steps from the recorded pitch. Each twelve steps doubles the rate, giving the exponent. The number of source samples stays fixed, so a faster reader needs proportionally less wall-clock time to reach the end.
:::

:::example An upper-zone key
Play 67 with the split at 66 and A rooted at 60. Which source sounds and how long will a one-second source last?
:::solution
Key 67 falls in B. It lies five semitones below root 72, giving $2^{-5/12}\approx0.749$ times speed. One second becomes about 1.335 seconds. The lower root setting is irrelevant for this key at this split.
:::
:::

:::widget zones
title: Map a recording across the keyboard
key: 67
split: 66
root: 60
caption: Choose Compare at the initial key 67. Raise Upper zone starts to 68. Check the root, speed and duration. Listen at low volume. The target pitch stays on key 67 while the source colour and length change. Return to 66 and move the lower root alone.
:::

:::example The same key from below
After the split moves to 68, how does A produce key 67? Compare its duration with B’s version.
:::solution
A plays seven semitones above root 60, about 1.498 times speed. Its one-second source lasts about 0.667 seconds. B took twice as long because the two original roots are an octave apart and the recorded lengths are equal.
:::
:::

## Audit both sides of the split

:::example Minimise the largest shift
With roots 60 and 72, which sample is closer to 65, 66 and 67?
:::solution
At 65, A needs five semitones and B needs seven. At 66 each needs six. At 67 B needs only five. Either sample can cover 66 if you care only about semitone distance. Listen to the transition to decide which serves it better.
:::
:::

:::example A mistuned source
A recording intended for root 60 measures 20 cents sharp. If assigned to 60 with no correction, how far off will key 65 be?
:::solution
The speed factor multiplies the original error along with the intended frequency. The ratio error remains the same, so 65 is also 20 cents sharp. Apply a fine correction of −20 cents to this source and verify both notes.
:::
:::

:::intuition Prepare a two-zone instrument
Choose two pitched recordings of your own. Measure the steady part of each and assign the nearest root plus any fine tuning. Match their apparent level and trim leading silence consistently. Start with a split near the midpoint in semitones. Compare the last key of A with the first key of B in both directions. Listen for an abrupt change in attack, room tone, tail or brightness. Try moving the split one key at a time before reaching for a crossfade.
:::

:::quiz
You change A’s root and hear no difference at the selected key. What should you verify first?
- [ ] The buffer size
- [ ] The tempo ruler
- [x] Which zone owns the selected key
:::solution
A change to A’s root has no effect on B’s playback rate.
:::
:::

:::warning The lab assumes correctly tuned recordings
The listening model synthesises two illustrative harmonic colours at the target pitch and uses the calculated playback lengths. Changing the lower root represents choosing a different, correctly tuned source. Relabelling the same actual recording without retuning it would shift the audible pitch.
:::

:::history Multisampling in a workstation
The [2006 Sampler announcement](https://www.ableton.com/en/pages/press/releases/2006_07_14b/) introduced a multisampling instrument for Live 6. A zone editor lets a player address several recordings through one keyboard performance.
:::

## Where this leads

Divide another dimension of the performance into zones in [[samples/layers]].

:::summary
- Select the zone before computing speed.
- The root key defines the original-rate pitch reference.
- Equal pitches can come from recordings of very different lengths.
- Test the boundary in both playing directions.
:::

## Exercises

:::exercise At the split {level=1 check="72"}
The split is 66. Which root serves key 66?
:::solution
B owns the split and has root 72.
:::
:::

:::exercise Original speed {level=1 check="1"}
Find the speed multiplier at the source root.
:::solution
Zero semitone distance gives speed one.
:::
:::

:::exercise An octave up {level=1 check="2"}
Find speed for key 84 from root 72.
:::solution
Twelve semitones up doubles speed.
:::
:::

:::exercise A long tail {level=2 check="2"}
A one-second source rooted at 60 plays key 48. Find duration in seconds.
:::solution
Playback at half speed takes two seconds.
:::
:::

:::exercise Signed shift {level=2 check="-7"}
Key 65 belongs to B. Find signed semitones relative to its root.
:::solution
Subtract 72 from 65 for −7 semitones.
:::
:::

:::exercise Lower-zone reach {level=2}
Change the split from 66 to 69. Which keys switch from B to A?
:::solution
Keys 66, 67 and 68 now lie below the split.
:::
:::

:::exercise A useful split {level=3}
A is rooted at 54, B at 72. Choose a split near the nearest-root boundary and explain the tie.
:::hint
Average the root numbers to find equal semitone distance.
:::
:::solution
The midpoint is 63, nine semitones from either root. A split at 63 gives the tie to B. A split at 64 gives it to A.
:::
:::

:::exercise A relabelled recording {level=3}
A recording actually tuned to 60 is labelled root 59. Press key 60. Predict the audible error and a repair.
:::hint
Distinguish the recorded pitch from the assigned root.
:::
:::solution
The reader transposes up one semitone because it thinks the source is 59. The result sounds like 61. Restore the root to 60 and check fine tuning.
:::
:::
