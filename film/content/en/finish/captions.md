A caption identifies a distant ferry horn just as the picture cuts from the cart to the harbour. One viewer finishes reading comfortably. Another misses the unlit beacon because their eyes are still on the text. The editor could shorten the cue, extend its time or change where it sits. Each move changes a different part of the viewing experience.

Practise on a hypothetical sound version with two picture cuts at frames 48 and 96. This is a separate classroom strip. *The Last Lamp* itself is silent and has no dialogue or recorded horn to caption. A description of visible action for another access service would need its own brief.

## Decide what a viewer needs to know

:::definition Caption cue {#def-cue}
A **caption cue** couples text with an interval and a presentation choice. It can identify relevant speech, a speaker or a meaningful sound that would otherwise be missed. For the horn, the source and apparent distance may matter. Naming the cart's eventual decision would interpret the story on the viewer's behalf.
:::

:::definition Characters per second {#def-cps}
**Characters per second** divides the counted text length by visible seconds. State the counting convention. In our simple examples count spaces, punctuation and the two enclosing brackets. Exclude layout instructions and line breaks. Other delivery rules can count differently. A count is a diagnostic for a specific text and language.
:::

:::example A concise sound label
The English example “[Distant ferry horn]” has 20 characters under this rule. Display it for 48 frames at 24 fps. What rate does that imply?
:::solution
The cue lasts two seconds, giving ten characters per second. Verify that the horn is identifiable as a ferry in the scene. If its source is intentionally unknown, a more neutral description can preserve that uncertainty.
:::
:::

## Place the cue on the picture grid

:::theorem Duration, rate and strict crossings {#the-rate}
With first frame $a$, displayed count $n$ and character count $C$, the visible range is $[a,a+n)$. Reading rate is $24C/n$ characters per second. Count a cut at $k$ inside the cue only when $a<k<a+n$.
:::

:::proof
Each frame contributes $1/24$ second. Divide $C$ by $n/24$ to obtain the rate. A cut exactly at the start leaves all displayed frames on the new side of that boundary. A cut exactly at the exclusive end leaves them on the old side. An interior cut puts some displayed frames on each side.
:::

:::widget captions
title: A readable caption
chars: 36
start: 32
duration: 48
caption: Set Character count 36, First frame 32 and Cue frames 48. Predict 18 characters per second and one interior cut. Move First frame to 48 with duration unchanged. Check why both cuts now sit on endpoints. Then extend by a single frame and inspect the new crossing count.
:::

:::example A rate budget
For one practice brief the team wants at most 15 characters per second for this English text. How long must a 36-character cue remain visible?
:::solution
Require $n\ge24\times36/15=57.6$ frames. Round upward to 58, giving about 14.90 characters per second. Starting at frame 32 places the exclusive end at 90. Check that the sound and image support this longer interval. The chosen limit belongs to this exercise.
:::
:::

:::example Keep the window fixed
An important action begins at frame 96. The team wants the text confined to $[48,96)$ under the same practice limit. What is the character budget?
:::solution
Two seconds at fifteen characters per second permit thirty characters. A 36-character draft needs at least six removed. Preserve any meaningful identification of the sound and its source. If essential content cannot fit, revisit the timing with the editor.
:::
:::

## Review each language on screen

:::example The translated cue
Compare “[Distant ferry horn]” with “[远处渡船汽笛声]” over the same two seconds. Do the rates prove that the two versions are equally easy to read?
:::solution
The counts are 20 and 9, giving 10 and 4.5 characters per second. A Chinese character and a Latin letter carry different amounts and kinds of information. Screen width, type design and viewer familiarity also differ. Ask readers of each language to review the timed text.
:::
:::

:::intuition Check the rendered text at speed
Make two versions of a cue, one spanning a cut and another fitting between cuts. Preserve the intended information and align it to the audible event. Test each at the expected viewing size against both dark and bright pictures. Check line breaks at natural phrase boundaries, contrast around the letters, overlap with faces or props and the time available to return to the action. Ask a viewer what sound occurred and what changed in the image. Inspect the delivered file for missing glyphs and correct cue boundaries.
:::

:::quiz
Which cue contains both cuts at 48 and 96 strictly inside it?
- [ ] $[48,96)$
- [x] $[32,104)$
- [ ] $[40,96)$
:::solution
Only the second begins before 48 and ends after 96.
:::
:::

:::warning An interior cut calls for review
A continuing sound may justify keeping text visible over a cut. A location change can make an old label misleading. The strip models timing and a character count alone. It cannot judge meaning, typography, accessibility or the applicable delivery requirements.
:::

:::history A format for timed text
In 2010 the [W3C announced TTML 1.0 as a Recommendation](https://www.w3.org/news/2010/timed-text-markup-language-ttml-10-is-a-w3c-recommendation/), bringing timing, styling and layout into a shared text representation. A production still needs its own language and delivery guidance for authoring cues.
:::

## Where this leads

Consider an optional programme with recorded sound in [[finish/mix]].

:::summary
- State what the caption needs to communicate.
- Declare which characters count toward the rate.
- Distinguish interior cuts from endpoint cuts.
- Check each language against the actual image.
:::

## Exercises

:::exercise Cue seconds {level=1 check="2"}
How many seconds are 48 frames at 24 fps?
:::solution
Divide 48 by 24 for two.
:::
:::

:::exercise Opening rate {level=1 check="18"}
Find characters per second for 36 characters in two seconds.
:::solution
Divide 36 by two for 18.
:::
:::

:::exercise Exclusive out {level=1 check="80"}
Start at frame 32 and display 48 frames. Find the excluded end.
:::solution
Add 48 to 32 for 80.
:::
:::

:::exercise Exactly between cuts {level=2 check="0"}
How many of the two lab cuts lie strictly inside $[48,96)$?
:::solution
Both sit at boundaries, giving zero.
:::
:::

:::exercise One extra frame {level=2 check="1"}
How many cuts lie strictly inside $[48,97)$?
:::solution
Only 96 lies inside, giving one.
:::
:::

:::exercise A slower cue {level=2 check="12"}
A 30-character cue lasts 60 frames. Find characters per second.
:::solution
Divide 30 by 2.5 seconds for twelve.
:::
:::

:::exercise Integer budget {level=3}
A practice maximum is 13 characters per second. How many whole characters fit in 41 frames?
:::hint
A maximum count rounds differently from a minimum duration.
:::
:::solution
Compute $13\times41/24\approx22.21$. Round down to 22. A twenty-third would exceed the limit.
:::
:::

:::exercise A speaker moves off screen {level=3}
In a separate interview, speech continues over a reaction shot. Why might a cue appropriately cross the cut?
:::hint
Listen for the boundary in speech.
:::
:::solution
The continuing voice can retain one phrase and speaker across the picture change. Keep the cue if identification remains clear and timing fits the brief. Review the reaction for obstruction and the next speaker for ambiguity.
:::
:::
