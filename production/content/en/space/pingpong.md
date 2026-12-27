A string of evenly spaced repeats begins to crowd the centre of a stereo mix. Send alternate taps toward opposite sides and listen again. The movement can open space around the original attack. It can also pull attention away from the main event. A width control lets you decide how far the repeats should travel without changing their spacing.

## Follow the tap number and the channel

:::definition Ping-pong delay {#def-pong}
A **ping-pong delay** makes successive taps alternate between the left and right outputs. Our display begins with tap one at time zero, favouring the left channel. Tap two favours the right. The lab shows seven taps of the wet signal. A separate dry attack could precede the displayed sequence in a real mix.
:::

:::definition Stereo width of a tap {#def-width}
Set width $w$ between zero and one. At zero, each tap splits equally between channels. At one, only the favoured channel receives it. Intermediate values leave a smaller copy on the other side. This is a channel-weighting rule for the lab. Width controls on stereo plug-ins can work differently.
:::

:::example A seven-tap route
At full width and 180 ms spacing, where and when do the first four taps occur? When is the seventh?
:::solution
The first is left at zero. The second is right at 180 ms, the third left at 360 ms and the fourth right at 540 ms. The seventh is left after six intervals, at 1080 ms. Its number is one greater than the count of elapsed intervals.
:::
:::

:::theorem A mono average independent of width {#the-weights}
For a tap of amplitude $a$, the preferred channel gets $a(1+w)/2$ and the opposite channel gets $a(1-w)/2$. The mono average is $a/2$ for any width. For tap number $j$ and feedback fraction $r$, use $a=r^{j-1}$ relative to the first tap.
:::

:::proof
Add the two channel contributions. The terms containing width cancel and the remaining halves sum to the original tap amplitude. Divide by two to average. The first tap has made zero trips through feedback, and each later tap adds one multiplication by $r$.
:::

:::widget pingpong
title: Pass a delay between channels
delay: 180
width: 100
gain: 60
caption: Save 100 percent width, 60 percent feedback and 180 ms spacing. Compare Stereo and Mono at low volume. Set width to 50 percent and then zero. Watch the two bars for each tap. Keep the feedback fixed and confirm that the second tap’s mono reading stays put.
:::

:::example A half-width first tap
At 50 percent width, what reaches the two outputs on tap one?
:::solution
Left receives 0.75 of the reference amplitude and right receives 0.25. The first is three times the second in amplitude. Their arithmetic average is 0.5. In headphones the tap moves away from the extreme edge compared with the full-width setting.
:::
:::

## Check the stereo and mono versions

:::example Follow the second tap
Keep width at 50 percent with 60 percent feedback. Find the second tap’s left, right and mono levels as fractions of the first tap’s original amplitude.
:::solution
The second tap has amplitude 0.6 and favours right. Left gets $0.6\times0.25=0.15$ and right gets $0.6\times0.75=0.45$. The average is 0.30, exactly the displayed thirty percent. The next tap will favour left again.
:::
:::

:::example Constant mono, changing stereo power
At zero width the first tap sends half amplitude to each side. Does that preserve the sum of the two channel powers compared with full width?
:::solution
No. The squared gains add to 0.5 at zero width and one at full width. The arithmetic average of the channel waveforms stays fixed. The separate channel powers obey a different calculation. Match the listening level before choosing a width solely by impact.
:::
:::

:::intuition Keep a centre of attention
Set up a stereo delay return for one original percussive event. Keep the dry track near the centre. Listen to the return alone and identify the first three taps by side. If the workstation adds an initial delay before the first wet tap, note that separately. Bring back the dry source and then the rest of the arrangement. Print a wide and a narrower version. Compare whether the lateral movement distracts from the next phrase. Fold each print to mono and check whether any newly exposed repeat collides with the main attack.
:::

:::quiz
Which control changes the second tap’s mono amplitude in this lab?
- [ ] Tap spacing alone
- [ ] Width alone
- [x] Feedback
:::solution
The second tap has amplitude equal to the feedback fraction. Its mono average is half that value.
:::
:::

:::warning The seven taps are a short excerpt
Both audition buttons play seven isolated taps, even if feedback would leave later echoes audible. Real devices may pan the dry path, filter one side or use unequal delays. The mono prediction depends on aligned copies within each tap and an arithmetic average at the output.
:::

:::history A left-right delay on the grid
The [Live 9 manual](https://cdn-resources.ableton.com/80bA26cPQ1hEJDFjpUKntxfqdmG3ZykO/static/manual/pdf/L9Manual_EN.pdf#page=370) describes a Ping Pong Delay with tempo-related timing and alternating channels. Timing the return can be as important as choosing its stereo position.
:::

## Where this leads

Replace separate replies with a decaying room tail in [[space/predelay]].

:::summary
- Number the first displayed tap one at time zero.
- Odd and even taps favour opposite sides.
- The two channel weights add to one.
- Mono averaging and stereo power measure different things.
:::

## Exercises

:::exercise Intervals {level=1 check="6"}
How many intervals separate tap one and tap seven?
:::solution
Seven minus one gives six.
:::
:::

:::exercise Third onset {level=1 check="360"}
With 180 ms spacing when in ms is tap three?
:::solution
Two intervals give 360 ms.
:::
:::

:::exercise Favoured side {level=1}
Tap one favours left. Which side does tap six favour at full width?
:::solution
Even taps favour right.
:::
:::

:::exercise First left {level=2 check="75"}
At half width, what percentage of the first tap goes left?
:::solution
Half of 1.5 gives 75 percent.
:::
:::

:::exercise Mono second {level=2 check="30"}
Feedback is 60 percent. What percentage of reference amplitude does the second mono tap carry?
:::solution
Half of sixty gives thirty.
:::
:::

:::exercise Third amplitude {level=2 check="25"}
At 50 percent feedback, what percentage of the initial amplitude reaches tap three before panning?
:::solution
Two feedback passes leave one quarter, or 25 percent.
:::
:::

:::exercise Recover width {level=3}
The first tap has 85 percent left and 15 percent right. What width gives this split?
:::hint
Take the difference of the first tap’s weights.
:::
:::solution
Subtract right from left for $0.85-0.15=0.70$. Set width to 70 percent.
:::
:::

:::exercise Fit all seven {level=3}
All seven attacks must occur by 1200 ms after the first. What is the greatest allowable spacing? How would a 60 ms final tail affect it?
:::hint
Count intervals and reserve the last decay separately.
:::
:::solution
Six intervals fit at 200 ms each. Reserving 60 ms leaves 1140 ms for six intervals, so use 190 ms.
:::
:::
