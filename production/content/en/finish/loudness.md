A mix ends with a long quiet room tail. Extend that tail and an ungated average falls. A programme loudness meter can show almost no change, or a surprisingly large one when the tail sits near a decision boundary. To see why, start with levels from a small set of measured blocks and follow each of the two gates.

## Separate analysis from audio processing

:::definition Loudness block {#def-block}
A **loudness block** represents a short analysed interval. In the programme measurement described by [ITU-R BS.1770](https://www.itu.int/rec/R-REC-BS.1770), the gating blocks span 400 ms and overlap by 75 percent. Our experiment begins with precomputed block loudness values in LUFS. It bypasses the earlier filtering and channel weighting needed to derive them from audio.
:::

:::definition Absolute and relative gates {#def-gating}
An **absolute gate** retains blocks above −70 LUFS in this calculation. A **relative gate** then uses a threshold 10 loudness units below the energy average of those retained blocks. The final average uses blocks above both thresholds. Excluding a block from a measurement leaves the underlying sound untouched.
:::

:::example Find the block spacing
If a gating block is 400 ms long and overlaps its neighbour by 75 percent, how far apart are the starts? How many complete blocks fit in a one-second selection aligned at the first start?
:::solution
The overlap is 300 ms, leaving a 100 ms step. Starts at 0, 100, 200, 300, 400, 500 and 600 ms each allow a complete 400 ms interval. Seven blocks fit. The final block ends at 1000 ms.
:::
:::

:::theorem Average in the energy domain {#the-average}
For $N$ already measured, equally weighted blocks with levels $L_i$, use $A=10\log_{10}[(\sum_i10^{L_i/10})/N]$. Compute it first for the absolute survivors, subtract 10 for the relative threshold, then compute it again for the final survivors.
:::

:::proof
All block values share the same calibration. Raising ten to the level divided by ten restores a quantity proportional to weighted mean square. Add these quantities, divide by their count and convert back to the original logarithmic scale. Directly averaging LUFS numbers would give equal weight to equal numerical steps on a logarithmic axis.
:::

:::widget loudness
title: Find which blocks the loudness gate keeps
main: -18
quiet: -38
count: 4
caption: Start with four main blocks at −18 and four quiet blocks at −38 LUFS. Save the result with Compare. Raise the quiet level to −28 and then lower it to −72. The purple line is fixed, the orange line follows the first average and blue blocks enter the final result.
:::

:::example Four main and four quiet blocks
At the default levels, which values survive?
:::solution
All eight exceed −70. Their energy average is about −20.97 LUFS, so the relative gate is about −30.97 LUFS. The −38 blocks fail that gate. Four blocks remain, each at −18 LUFS, giving a final −18 LUFS. The ungated result includes all eight.
:::
:::

## Observe a moving threshold

:::example Include the quieter passage
Keep four main blocks at −18 and change the four quiet blocks to −28 LUFS. What is different?
:::solution
The first average is about −20.60 LUFS, placing the relative threshold at −30.60. Now −28 lies above both gates, so all eight contribute. The final result is −20.60 LUFS. Raising the quiet passage has lowered the gated reading because the set of included blocks changed.
:::
:::

:::example An absolute exclusion
Return the quiet blocks to −72 LUFS. How is the relative threshold calculated now?
:::solution
Only the four main blocks survive the absolute gate. Their average is −18 LUFS and the relative threshold becomes −28 LUFS. The four low blocks still appear in the ungated calculation but have no influence on this threshold.
:::
:::

Notice how the denominator changes at each step. Dividing the surviving energies by the original block count would treat excluded blocks like windows of digital silence. A gate removes those blocks from both the sum and the count.

:::intuition Measure the same programme twice
Choose a complete mix of your own with an exposed ending. Reset a programme loudness meter and play the intended delivery range from start to finish. Record integrated loudness, range boundaries and maximum true peak. Reset the meter and include additional room tone at the end for a second measurement. Compare the change with an ungated whole-file RMS reading. If the two measures react differently, inspect short passages near the ending and the meter’s gating mode. Restore the intended programme range before making any delivery decision.
:::

:::quiz
Which value determines the relative threshold?
- [ ] The loudest single sample
- [x] The energy average after the absolute gate
- [ ] The final gated result minus ten
:::solution
The first pass determines the threshold used by the second pass.
:::
:::

:::warning A block calculator has a limited role
The values are invented teaching inputs. Their order does not simulate overlapping waveform windows. The two sliders can even exchange which group is louder. This calculator cannot certify an audio file. Use an appropriate meter on the actual programme, with the requested standard and channel layout.
:::

:::history A change to the relative gate
The revision history of [EBU R 128](https://tech.ebu.ch/publications/r128/) records the 2011 change from −8 to −10 LU for the relative gate. Keep the standard and edition with measurements when comparing archived projects.
:::

## Where this leads

Compare a different kind of maximum in [[finish/truepeak]].

:::summary
- Gating selects measurements and leaves playback intact.
- Restore proportional energies before averaging.
- The relative threshold depends on the first pass.
- Recheck real delivery files with the requested meter.
:::

## Exercises

:::exercise Step {level=1 check="100"}
A 400 ms block overlaps by 300 ms. Find the step in ms.
:::solution
Subtract 300 from 400 for 100.
:::
:::

:::exercise First survivors {level=1 check="4"}
Four blocks are −18 and four are −72 LUFS. How many exceed the absolute gate?
:::solution
Only the four main blocks pass.
:::
:::

:::exercise Relative line {level=1 check="-28"}
First average −18 LUFS. Find relative threshold in LUFS.
:::solution
Subtract ten to obtain −28.
:::
:::

:::exercise Identical levels {level=2 check="-24"}
Eight blocks at −24 LUFS all pass. Find final loudness in LUFS.
:::solution
Averaging equal energies leaves −24.
:::
:::

:::exercise At the boundary {level=2}
Does a block of exactly −70 LUFS survive the lab’s absolute comparison?
:::solution
No. The comparison requires a value strictly above −70.
:::
:::

:::exercise Two energies {level=2}
One block is 10 LU below another. What is its relative energy?
:::solution
Use $10^{-10/10}=0.1$ of the higher block’s energy.
:::
:::

:::exercise More quiet blocks {level=3}
With main −18 and quiet −31 LUFS, compare four and eight quiet blocks.
:::hint
Recalculate the threshold for each count.
:::
:::solution
With four, the relative line is about −30.80, excluding the quiet group. With eight it falls to −32.36 and all twelve pass, giving about −22.36 LUFS.
:::
:::

:::exercise Long selection {level=3}
How many complete aligned 400 ms gating blocks fit in ten seconds at 75 percent overlap?
:::hint
Count the start at zero too.
:::
:::solution
The last possible start is 9600 ms. Starts every 100 ms from zero through 9600 give 97 blocks.
:::
:::
