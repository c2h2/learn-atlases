Find two neighbouring black keys near the middle of a piano. The white key touching the left side of the pair is C. Its right neighbour is a black key that a score might call C sharp or D flat. How does a player know which name to write down?

## A second way of counting

:::definition Semitone {#def-semitone}
In twelve-tone equal temperament a **semitone** is one twelfth of an octave on a logarithmic pitch scale. On a standard piano keyboard it is the distance to the very next key, white or black.
:::

Read the white notes C D E F G A B C. Black keys intervene between some pairs. The places without an intervening black key are E to F and B to C. This lets you find a semitone on white keys alone. Two semitones make a whole tone.

:::widget keyboard
step: 1
names: sharp
caption: Move one semitone at a time from C4. Stop at step 4, then step 5. Notice the white-to-white move. At step 6 switch spellings and compare the frequency readout.
:::

:::example A gap in the pattern
How many semitones separate D4 and F4?
:::solution
Move D4 to D♯4, then E4, then F4. There are three moves, although D and F are separated by only one intervening letter.
:::
:::

:::quiz
Which adjacent letters give a whole tone on natural keys?
- [ ] E and F
- [x] A and B
- [ ] B and C
:::solution
A black key lies between A and B, making two semitone moves.
:::
:::

## What a written name carries

:::definition Accidental {#def-accidental}
A **sharp** (♯) raises its written letter by a semitone. A **flat** (♭) lowers it by a semitone. A **natural** (♮) restores the unaltered letter, subject to the scope of the notation.
:::

:::theorem Equal pitch, different spelling {#the-spelling}
On this keyboard a sharp and a flat can reach the same key from opposite directions. Pitches with equivalent sound and different written names are **enharmonic equivalents**.
:::

:::proof
Adjacent white notes a whole tone apart have exactly one key between them. Starting from the lower note and rising one step or starting from the higher and descending one step reaches that midpoint. Spelling records which letter was modified.
:::

:::example The sixth step
Give two names for the key six semitones above middle C.
:::solution
Above F4 by one semitone gives F♯4. Below G4 by one gives G♭4. On an equal-tempered keyboard the frequency and key are the same.
:::
:::

:::example A white-key sharp
Find E♯4. Does it require a black key?
:::solution
The next key above E4 is F4. E♯4 uses that white key. If the letter E is required by the harmony, keeping the sharp spelling can make the written line clearer.
:::
:::

:::warning A key label is only one possibility
The diagram uses common spellings to keep the keyboard legible. A sharp can cross an octave boundary in sound. B♯3 sounds as C4 here, while the octave number on the written B stays 3.
:::

## When does an accidental expire?

In ordinary modern staff notation an accidental usually applies to later appearances of the same letter at the same octave in that bar. At the next barline the key signature applies again. A tie across the barline keeps the held note sounding at its original pitch. A newly struck note can need an explicit accidental.

:::example A repeated key
There is no key signature. F4 is marked sharp. Later in the bar an unmarked F4 occurs, followed in the next bar by a fresh unmarked F4. Which keys are used?
:::solution
The local accidental still governs the second F4, so both use F♯4. The newly struck note after the barline returns to F4.
:::
:::

:::quiz
How many semitones separate B3 from C4?
- [ ] 12
- [ ] 2
- [x] 1
:::solution
The number changes because a new octave begins at C. The keys remain immediate neighbours.
:::
:::

:::history Two sides of a printed page
In 1501 [Petrucci’s music printing](https://www.worldphilology.gwi.uni-muenchen.de/en/working-with-early-modern-music-prints/2/) aligned notes and staves in separate stages. Even a small vertical shift could change which letter a reader saw.
:::

## Where this leads

In [[reading/interval]] that choice between F♯ and G♭ produces two interval names. In [[scales/major]] the key helps you choose.

:::summary
- Count movements to the next key, including black keys.
- E–F and B–C each span one semitone.
- A sharp or flat modifies the named letter.
- A written accidental and a keyboard colour answer different questions.
:::

## Exercises

:::exercise One whole tone {level=1 check="2"}
How many semitones make a whole tone?
:::solution
Two adjacent semitone moves give a whole tone.
:::
:::

:::exercise C to E {level=1 check="4"}
Count the semitones from C4 up to E4.
:::solution
C to D gives two, D to E gives two more, so the total is four.
:::
:::

:::exercise One key below A {level=1}
Name the key immediately below A4 with a flat.
:::solution
Lower A4 by one semitone to obtain A♭4.
:::
:::

:::exercise A fourth on white keys {level=2 check="5"}
How many semitones are there from G4 up to C5?
:::solution
G to A and A to B contribute two each. B to C adds one. The total is five.
:::
:::

:::exercise A natural sign {level=2}
In a bar with no key signature an earlier B4 is flat. How do you request natural B4 later in that bar?
:::solution
Put a natural sign before the later B4 to cancel the local flat.
:::
:::

:::exercise A complete octave {level=2 check="12"}
How many upward key moves take C4 to C5?
:::solution
Seven arrivals on white keys and five on black keys give twelve moves.
:::
:::

:::exercise Across the boundary {level=3}
Which natural key sounds as C♭4 on this keyboard? Explain the octave number.
:::hint
Start from C4 before applying the flat.
:::
:::solution
Move down one semitone from C4 to B3. The written C still belongs to octave 4, while its natural-key equivalent belongs to octave 3.
:::
:::

:::exercise A carried pitch {level=3}
An F♯4 in a piece without a key signature is tied over a barline. A separate F4 follows in the new bar. What is heard if that last note is unmarked?
:::hint
Decide which event begins a new sound.
:::
:::solution
The tied tone continues on F♯4. A fresh unmarked F4 in the new bar is natural F4. An editor may add a courtesy natural to prevent doubt.
:::
:::
