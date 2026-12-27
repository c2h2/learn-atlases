A sketch with twelve tracks can carry just two ideas. A knock on three microphones, a doubled texture and several effect returns may still read as one pulse against one background. Listen for the jobs before trying to reduce the track count. Once you can name a job, you can ask whether it needs to be done in every bar.

## Draw a lane for each job

:::definition Arrangement role {#def-role}
An **arrangement role** describes what a part contributes at a particular moment. A rhythm suggests where the beats are, a bed fills the space between attacks and an accent directs attention to an event. One sound may change roles. A knock repeated at regular intervals can become an accent when it appears just once after a gap.
:::

:::definition Active layer {#def-active}
Call a layer **active** in a bar when you intend that role to be heard there. In the model, rhythm runs from bar one through a chosen final bar. Bed and accent each start in a chosen bar and continue to the end. The accent lane indicates an available role, even if a single hit occupies only a small fraction of each marked bar.
:::

:::example Count the default lanes
The bed starts at three, accents at five and rhythm plays through six. What is the sequence of active counts?
:::solution
Rhythm alone covers the first two bars. Bed joins for bars three and four. The two bars that follow have all three roles. Rhythm drops away, leaving two through the end. Read the counts as 1, 1, 2, 2, 3, 3, 2, 2.
:::
:::

:::theorem Find the full overlap {#the-overlap}
Let $b$ and $a$ be the first bars of bed and accent. Let $r$ be the last rhythm bar. The number of bars containing all three roles is $\max(0,r-\max(b,a)+1)$.
:::

:::proof
The later entrance determines the earliest bar when all three could be present. Count through the last rhythm bar, including both ends. If rhythm finishes before that later entrance, the count has to be zero.
:::

:::widget density
title: Give each layer a role
bed: 3
accent: 5
breakat: 6
caption: Save the initial count with Compare. Move the rhythm ending to bar four. Inspect the first maximum and where it occurs again. Next move the bed to bar seven and the accent to bar eight. Find the empty bars and decide whether the gap prepares an entrance or loses the pulse.
:::

:::example Design one full bar
Rhythm should end after six and the bed should start at two. Choose an accent entrance that creates just one bar with all roles.
:::solution
Place the accent at six. It meets the rhythm for the last bar before that part disappears. Continue the accents after the handover to see whether they can carry the listener into the next section.
:::
:::

## Decide what should carry the change

:::example A gap between two ideas
Rhythm ends after bar two, bed enters at six and accent at five. How much room is there for silence?
:::solution
Bars three and four contain no active role. At 120 BPM in 4/4 this is four seconds. Check the effect returns. A long decay could connect the two sides even when there is no new event in either empty bar.
:::
:::

:::example Three roles on two tracks
A sample track alternates between steady attacks and occasional emphatic hits. A second track plays a bed. How should you draw the lanes?
:::solution
Mark the regular attacks under rhythm and the emphatic hits under accent. A bar can contain both functions on one track. Draw a separate row for the bed. A track list alone would obscure the change of job.
:::
:::

:::intuition Make two eight-bar prints
Use a short section of your own recording project. Label the three roles and colour their clips. In version one, bring all the material in early. In version two, save a role for the last two bars. Keep the same source levels and surrounding sections. Listen from the previous section through the following downbeat. Write down where you felt the highest activity and where you lost the beat, if anywhere. On another pass, try moving one entrance without adding a sound. Keep the version that supports the next section best.
:::

:::quiz
Two bars each show two layers. What follows from the diagram alone?
- [ ] Equal loudness
- [ ] The same roles are present
- [x] Equal counts of active roles
:::solution
The colours reveal which roles contribute. Their levels, hit rates and durations require further inspection.
:::
:::

:::warning Listen inside the bar
This first pass omits subdivisions, register, timbre, stereo spread and masking. A single fast part may sound busier than a held chord with a sparse accent. Zoom in on a contested bar and mark the actual onsets before removing a layer.
:::

:::history A row can gather several tracks
With [group tracks in Live 8](https://www.ableton.com/en/press/press-archive/press-archive-release-8/), a multi-track texture could be folded into a compact row on the timeline. Grouping by role makes it easier to audition the arrangement without losing access to individual clips.
:::

## Where this leads

Test the effect of taking one role away in [[structure/contrast]].

:::summary
- Name a role before deciding how many tracks it needs.
- Count the entrance and last active bar inclusively.
- An empty lane can still have an audible tail.
- Assess density at the scale of the decision.
:::

## Exercises

:::exercise Highest count {level=1 check="3"}
How many roles can coincide in this diagram?
:::solution
Rhythm, bed and accent make three.
:::
:::

:::exercise Inclusive ending {level=1 check="5"}
Rhythm exits after five. How many bars contain it?
:::solution
It runs from one through five, giving five.
:::
:::

:::exercise Late bed {level=1 check="2"}
The bed enters at seven. In how many bars is it active?
:::solution
Seven and eight give two.
:::
:::

:::exercise Overlap {level=2 check="3"}
Find full overlap in bars for bed four, accent five, rhythm through seven.
:::solution
Five through seven gives three bars.
:::
:::

:::exercise Empty bar {level=2 check="1"}
Rhythm ends after three, bed enters at five and accent at six. How many bars are empty?
:::solution
Only bar four is empty.
:::
:::

:::exercise Tied maximum {level=2 check="3"}
Rhythm ends at four, bed starts at three and accents at five. Which bar first reaches the highest count?
:::solution
At three the bed joins rhythm. Later the accents replace rhythm. The maximum stays at two, first reached at three.
:::
:::

:::exercise Avoid both extremes {level=3}
Find settings with no empty bars, no triple overlap and a rhythm ending after four. Give two versions.
:::hint
Place at least one new role by bar five.
:::
:::solution
Bed at three and accent at five works. Bed at five and accent at seven also works. The first allows two layers before the change and the second gives the rhythm four bars alone.
:::
:::

:::exercise Same total, different shape {level=3}
Keep the rhythm through six. Compare bed three and accent five with bed one and accent seven. What stays equal and what changes?
:::hint
Count each row first, then inspect columns.
:::
:::solution
Both total sixteen active lane cells. The first has two bars with three roles. The second keeps two roles throughout, transferring the second job from rhythm to accent after six.
:::
:::
