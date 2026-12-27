A file can play for exactly twenty-four seconds and still be the wrong movie. The last shot may be short, the player may be running slowly, or the edit may be a perfectly timed alternative. Delivery is the act of connecting a particular creative decision to a particular file and showing another person how to verify the connection.

Download the original film and the project files in the workshop. Keep a clean copy of the reference. For this exercise the approved version is the supplied silent short, in the shot order A through F. A recut can accompany the submission if its name and report make the difference clear.

## Build the expected record {#section-1}

::: definition Delivery specification {#master-1}
A **delivery specification** describes the properties to verify. The reference viewing file has one H.264 video stream, 1920 by 1080, progressive, 24 frames per second, 576 frames and no audio stream. The artwork is also available as drawing code. The two deliverables serve different purposes.
:::

::: definition Conform report {#master-2}
A **conform report** reconciles referenced sources and edit decisions with the actual output. Include the source revision, list of shot lengths, sequence boundaries, playback rate, export settings and a record of observations made on the exported file. A screenshot of the editing timeline proves little about the file a recipient opens.
:::

::: example The last boundary {#ex-master-1}
The first five shots use 96, 72, 96, 96 and 96 frames. At which frame does F begin, and which is the final visible frame?
::: solution
The sum is 456. The final 120 frames occupy $[456,576)$. Frame 575 is the last displayed sample. Its timecode at 24 whole frames per second is `00:00:23:23`. The end boundary `00:00:24:00` has no picture of its own.
:::
:::

::: theorem Duration ambiguity {#master-3}
If the first five counts stay fixed, a proposed final shot of $F$ frames played at a constant rate $r$ produces a duration $T=(456+F)/r$. Any permitted pair satisfying $F=24r-456$ gives twenty-four seconds. Only one pair also satisfies the approved frame rate.
:::

::: proof
The reference clock presents $r$ images every second. Dividing frame count by rate gives elapsed time. Multiplying the required 24 seconds by a proposed rate gives the corresponding total frame count. Subtract 456 to find how much must be left for F. The equation constrains a ratio, so it cannot independently establish both unknowns.
:::

::: widget master
last: 120
rate: 24
caption: Save F at 120 and the rate at 24. Try 144 at 25, then 96 at 23. In all three cases inspect the time error, total frames and final hold. The rate in this diagram simulates a delivery error. The workshop itself always uses 24 fps.
:::

::: example A misleadingly correct stopwatch {#ex-master-2}
Why is a proposed 600-frame delivery at 25 fps unacceptable for this reference?
::: solution
It lasts 24 seconds. Yet the preceding five shots now take only $456/25=18.24$ seconds and F lasts $144/25=5.76$. The beam gets an extra 0.76 seconds while earlier shots lose that time. Record the rate mismatch and request a conform at the specified timing.
:::
:::

## Verify the list and the file separately {#section-2}

The following check reads the reference list extracted from the project kit. Run it as a script beside `approved.json` with ordinary Python assertions enabled. It compares the actual declared boundaries as well as counts. The workshop recalculates boundaries from lengths on import, so this audit can catch a transcription error hidden by a successful import.

```python
import json
from pathlib import Path
cut = json.loads(Path("approved.json").read_text(encoding="utf-8"))
assert cut["fps"] == 24 and len(cut["shots"]) == 6
first = 0
for shot, name, count in zip(cut["shots"], "ABCDEF", [96, 72, 96, 96, 96, 120]):
    assert shot["id"] == name and shot["frames"] == count
    assert shot["inclusiveIn"] == first
    first += count
    assert shot["exclusiveOut"] == first
assert first == cut["frames"] == 576
print(first, first / cut["fps"])
```

::: example A list passes, an export fails {#ex-master-3}
An edit list passes the script but a media inspector reports 575 frames. Where should a reviewer look?
::: solution
Step to the last visible image, then check both sides of all five cuts. A missing final image and a skipped interior frame leave the same count. Compare reference events at 384 and 420 to narrow the affected range. If necessary decode and inspect every frame.
:::
:::

The kit includes an example `ffprobe` command. Inspect the downloaded viewing file. Expect limited-range 4∶2∶0 samples, BT.709 matrix and primaries, and `iec61966-2-1` transfer for the sRGB artwork. These are properties of this web copy. A different delivery destination may specify another conversion.

::: example What does file size verify? {#ex-master-4}
A reference export occupies 9,557,307 bytes. Estimate the overall average rate in decimal megabits per second.
::: solution
Multiply by eight and divide by 24 and by one million to get about 3.186 Mb/s. This includes container overhead. A fresh encode may differ in size. Use the result as a reasonableness check alongside image, timing and stream inspection.
:::
:::

::: warning
An audio stream containing zero samples or silent samples is still a stream. This exercise asks for a picture-only file. Confirm the stream list explicitly and avoid treating the absence of audible sound as proof.
:::

::: application Final screening and archive
Watch the exported movie without stopping. Then inspect every cut, the launch, the landing and the sweep over the cart one frame at a time. Record the version, tool, date, observations and any accepted exception. Reopen the saved list on a clean copy of the kit. A second person should be able to reconstruct your revision using the package alone.
:::

::: history Publishing what an animation team learned (2021)
During production the Sprite Fright team shared notes on animation decisions. A useful wrap report explains the problem and the change an artist made so the next team can test the lesson. See [Animation lessons from production](https://studio.blender.org/blog/sprite-fright-animation-tips-learned-hard-way/).
:::

::: quiz
Which observation rules out a rate error but could still miss a bad edit?

- [ ] The player shows 24 seconds
- [x] The decoded timestamps have the expected 24 fps spacing throughout
- [ ] The file is small
::: solution
Correct timestamp spacing establishes cadence. The wrong pictures can occupy those same timestamps.
:::
:::

::: summary
- Keep the approved edit and the delivery report together.
- Check frame count, timing and shot identity separately.
- Read stream metadata and inspect decoded pictures.
- Test that someone else can reopen the package.
:::

## Exercises {#exercises}

::: exercise {#try-master-1 level=1 check="575"}
Give the final visible zero-based index in 576 frames.
::: solution
The index is one less than the count, or 575.
:::
:::

::: exercise {#try-master-2 level=1 check="456"}
At which sequence frame does the approved F begin?
::: solution
Subtract the last 120 frames from 576 to obtain 456.
:::
:::

::: exercise {#try-master-3 level=1 check="5"}
How many seconds are in the reference final shot?
::: solution
Divide 120 by 24 for five seconds.
:::
:::

::: exercise {#try-master-4 level=2 check="144"}
At 25 fps what final count restores 24 seconds if the earlier 456 frames are retained?
::: solution
The total must be 600, leaving 144 for F.
:::
:::

::: exercise {#try-master-5 level=2 check="96"}
Repeat for 23 fps.
::: solution
The required count is $24\times23-456=96$ frames.
:::
:::

::: exercise {#try-master-6 level=2}
What does the script miss if two files share a decision list but differ in the tower artwork?
::: solution
The script reads time decisions only. Compare rendered frames, source revisions and the intended tower appearance.
:::
:::

::: exercise {#try-master-7 level=3}
Construct a 576-frame cut with an incorrect first boundary but a correct second boundary.
::: hint
Trade time inside the opening pair.
:::
::: solution
Use 90, 78, 96, 96, 96, 120. The first cut moves six frames early and the next remains at 168. The frame rate and total can both pass.
:::
:::

::: exercise {#try-master-8 level=3}
A recipient can watch the MP4 but cannot change the duration of E. Which additional materials solve the problem?
::: solution
Provide the extracted editor package and the saved edit list. Confirm the artwork and renderer revisions and include instructions for saving a new list. A recipient wanting a new MP4 also needs the documented rendering dependencies.
:::
:::
