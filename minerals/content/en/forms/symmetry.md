A student cuts out a regular hexagon and puts a blue dot at every other corner. Orange rings fill the three gaps. Turn the card through 60° and the edges land exactly on their old positions. Yet a blue dot now sits where an orange ring used to be. What would a rotation have to preserve to count as a symmetry?

In a crystal, the marks could stand for different chemical species, or for groups of atoms with different orientations. Matching the outline would miss the distinction. We need a rule that checks every marked position but allows one blue dot to replace another identical blue dot.

## A complete match

:::definition Rotation axis
A **rotation axis** is a line about which a pattern can be turned. A rotation is a symmetry operation if the entire resulting pattern coincides with the original. Our axis passes through the centre of the card and points straight towards the viewer.
:::

:::definition Order of rotation
The **order** $n$ counts the distinct matching positions during one complete turn. Count the initial position at zero and stop just before 360°. For patterns with discrete rotational symmetry, order 1 means that only a full turn brings the pattern back.
:::

:::theorem The first return
If the smallest positive matching angle is $\alpha$, the order is $360^\circ/\alpha$. Every matching rotation is a whole number of those steps.
:::

:::proof
Two successful rotations in succession still match. Reversing a successful rotation works too. From any matching angle, subtract as many whole steps as possible. A positive remainder would give a smaller successful rotation, contradicting the choice of $\alpha$. A full turn also matches, so the steps divide it exactly.
:::

:::example Alternating corners
List the returns of the opening card, including zero but excluding 360°.
:::solution
A turn through one vertex interchanges the symbols. Two vertices restore both kinds of mark, giving $2(60^\circ)=120^\circ$. The matches are 0°, 120° and 240°. The rotation axis is threefold.
:::
:::

:::widget symmetry
title: When does a pattern repeat?
pattern: 3
turn: 60
caption: Compare patterns 3 and 4 at 60°. Now set the rotation to 120° and change only the pattern. Try patterns 1 and 2 at 90° and again at 180°. Use the dashed vertical line as a stationary guide. It belongs to the page.
:::

## A successful turn may be too large

:::example A half-turn test
A square pattern matches after 180°. Is its order two?
:::solution
Pattern 1 has two kinds of alternating symbols. Its first return is 180°, so it has order two. Pattern 2 has identical symbols at all four corners. It also returns at 180° but its first return is 90°. One successful angle leaves both possibilities open.
:::
:::

A useful way to reject a trial rotation is to follow one unusual feature. If an orange ring lands on a blue dot, stop. One mismatch disproves the operation. To accept the trial you have more work. Check that all the remaining marks and edges also agree, including the orientations of any marks with an asymmetric shape.

:::example The direction matters
An unmarked cube stands on a square face. Compare turning it about a line through opposite face centres with turning it about a body diagonal.
:::solution
Around the first axis, four side faces cycle in 90° steps. Around a body diagonal, the three edges leaving a corner cycle in 120° steps. The same solid therefore has axes of different orders. Give the axis as well as the angle.
:::
:::

:::quiz
Which observation rules out order six for a particular axis through a marked hexagon?
- [ ] It matches at 120°.
- [ ] It matches at 180°.
- [x] It fails to match at 60°.
:::solution
A sixfold axis requires a 60° return. Larger successful multiples alone cannot establish the first step.
:::
:::

:::example The quartz puzzle
Why can room-temperature quartz appear six-sided even though its principal rotation axis is threefold?
:::solution
The six sides of the prism supply an outline. The structure of ordinary low quartz repeats under a suitable 120° rotation at the level of its point symmetry. An ideal drawing that ignores differences among the terminal faces can suggest too much symmetry. Pattern 3 demonstrates the logical distinction without modelling actual atoms.
:::
:::

:::warning The scope of the test
The four cards test rotations in a plane. Mirror reflection, inversion and a rotation combined with translation need other tests. In particular, a screw axis in an atomic arrangement includes a shift along the axis. A two-dimensional outline cannot reveal that shift.
:::

:::history Why crystallographers specify the operation
The [IUCr report on symmetry symbols](https://www.iucr.org/who-we-are/commissions/commission-on-crystallographic-nomenclature/published-reports/symsym) distinguishes a geometric element from the operations associated with it. The familiar twofold, threefold, fourfold and sixfold rotations are compatible with ordinary three-dimensional periodic lattices. A decorative card need obey no lattice restriction.
:::

:::summary
- Specify the axis and the object tested.
- Preserve every kind of mark.
- Look for the smallest positive return.
- Do not count 0° and 360° twice.
:::

## Exercises

:::exercise Quarter turn {level=1 check="4"}
The first return is at 90°. What is the order?
:::solution
There are $360/90=4$ matching positions.
:::
:::

:::exercise Three equally spaced matches {level=1 check="120"}
Find the first positive return in degrees for a threefold pattern.
:::solution
Divide 360° into three equal steps to get 120°.
:::
:::

:::exercise A lone corner mark {level=1}
A square has one unique red corner. What is its rotational order about the centre?
:::solution
Only the full turn restores that corner. The order is one.
:::
:::

:::exercise Skip the starting position {level=2 check="5"}
How many returns of a sixfold pattern occur strictly between 0° and 360°?
:::solution
The positive multiples 60°, 120°, 180°, 240° and 300° give five.
:::
:::

:::exercise Partial notebook {level=2}
For patterns 1 to 4, which match at 180° but fail at 90°?
:::solution
Patterns 1 and 4 qualify. Pattern 2 would match at 90° and pattern 3 fails at 180°.
:::
:::

:::exercise One more comparison {level=2}
Choose one angle that distinguishes the two patterns in the previous answer.
:::solution
Use 60°. Pattern 4 restores all marks while pattern 1 fails even to align its square sides.
:::
:::

:::exercise Subtracting turns {level=3}
An unknown pattern matches exactly at 180° and 120°. Prove that it also matches at 60°.
:::hint
A reversible successful turn remains successful in reverse.
:::
:::solution
Apply the 180° operation and then reverse the 120° operation about the same axis. Both preserve the pattern. Their combined turn is 60°.
:::
:::

:::exercise A broken specimen {level=3}
One corner of a nearly perfect crystal is chipped. How could that affect rotational tests of a photograph and of the underlying structure?
:::hint
List which features are included in each test.
:::
:::solution
The missing material can destroy every nontrivial return of the photograph. Intact regions may still have the original lattice symmetry. Report the damage separately and seek structural or multi-view evidence.
:::
:::
