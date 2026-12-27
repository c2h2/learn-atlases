Archive A has recovered the dispatch photographs for specimen 17 in its mineral collection. They tie slip 1 to part a and slip 2 to part b in [[museum/catalogue]]. Slip 3 belongs to a separate composite portion marked “17” with no surviving archive code. The historical parent label reads “pyrite, east quarry”. Each of the three analytical summaries gives an iron to sulphur atomic ratio close to one to two.

A curator has to decide what can be displayed beside the specimen, what belongs only in a technical note and what should remain unassigned. The evidence includes selected diffraction spacings on the slips. All three slips and the accession story are invented. The reference spacings are selected from mineral data for pyrite and marcasite.

## Two structures behind one formula

:::definition Polymorphic alternatives
Pyrite and marcasite both have ideal composition $\mathrm{FeS_2}$. Pyrite is cubic and marcasite is orthorhombic. The atomic ratio admits both. A structural measurement can constrain the choice because their repeating arrangements give different sets of plane spacings.
:::

:::definition Spacing window
A **spacing window** selects a range of interplanar distances $d$ in ångströms. A powder peak expressed as an angle can be converted using the wavelength and diffraction order, as in [[microscope/diffraction]]. Here each slip already records $d$. All sticks have equal height so that position alone is compared.
:::

:::definition Matching tolerance
Count a line on a slip as a hit for a reference when its absolute separation from a selected reference line is at most $\epsilon$. A slider value of 6 means $\epsilon=0.006$ Å. The tolerance is a comparison rule for this experiment. Real uncertainties depend on calibration, peak fitting and the material.
:::

:::theorem Count shared lines once
If $P$ slip lines match pyrite, $M$ match marcasite and $S$ match both, the number explained by at least one reference is $P+M-S$.
:::

:::proof
Split the lines into pyrite only, marcasite only, shared and neither. Adding both hit counts includes each shared line twice. Subtracting the shared count leaves every explained line counted once. A shared line alone cannot discriminate between the phases.
:::

:::example A narrow window
Look at slip 3 in window 1, from 2.55 to 2.90 Å, with tolerance 0.006 Å. What does the 2.705 Å line establish?
:::solution
The line differs from 2.7088 Å for pyrite by 0.0038 Å and from 2.700 Å for marcasite by 0.005 Å. Both qualify. The single line supports neither phase preferentially under this binary rule.
:::
:::

:::note How much precision does the table support?
The [marcasite entry in the Handbook of Mineralogy](https://www.handbookofmineralogy.org/pdfs/marcasite.pdf) gives 2.70 Å. The simulation writes this nominal centre as 2.700 Å to align the decimal places. The extra zero adds no information. Rounding to the nearest hundredth alone allows a displacement of up to 0.005 Å. A trial tolerance of 0.004 Å can exclude the plotted centre without ruling out real marcasite. Check the precision of both the reference and the observation before interpreting a narrow miss.
:::

:::widget curator
title: A new label for an iron sulphide
card: 1
span: 3
tolerance: 6
caption: Compare slips 1 and 2 in window 3 at the default tolerance. Dots mark qualifying positions. Set slip 3 and switch from window 1 through window 2 to the full window. Tighten the tolerance to 2 and inspect the shared count. Finally try a much wider tolerance of 30 on slip 1.
:::

## Draft the revision

:::example Part a
Interpret slip 1 in the full 1.50–3.50 Å window at the original tolerance.
:::solution
All five lines match pyrite. None matches the selected marcasite list. The tested portion supports the existing pyrite determination. A trace of another phase could escape a short list of selected lines.
:::
:::

:::example Part b
Do the same for slip 2. Does one pyrite match prove a second phase?
:::solution
All five lines match marcasite, including one also fitting pyrite. The remaining four favour marcasite. Record part b as consistent with marcasite. The shared line supplies no independent evidence of pyrite in this portion.
:::
:::

:::quiz
Which evidence links slip 2 to part b?
- [x] The dispatch photograph
- [ ] The sulphur ratio
- [ ] The number of peaks
:::solution
The photograph records the association. Chemistry and diffraction describe the analysed material.
:::
:::

Window 2 covers 2.00 to 3.50 Å. It omits the lines near 1.63 and 1.76 Å that help distinguish the two references. Treat a missing line outside a recorded window as unobserved. A line absent inside a well measured window may carry useful information, provided its expected intensity was high enough to be detectable.

:::example An unassigned mixture
Explain all seven lines on slip 3. Should they be added to the specimen record?
:::solution
Four lines match each phase with one shared. Thus $4+4-1=7$ lines are accounted for. A mixture is plausible, but the incomplete code prevents a secure link. Keep that analysis separately with its unresolved provenance.
:::
:::

A concise public label could read “Iron sulphides. Selected diffraction lines support pyrite in part a and marcasite in part b. East quarry is the locality given on the original label.” In the catalogue retain the original wording, source photographs, test date, analyst, tolerance, window and reasons for revising the determination.

:::warning The reference set is incomplete
Five lines per reference omit other peaks, intensities and possible phases. Hit counts do not measure mass fractions. Seek the full patterns, calibration and independent evidence before a formal identification.
:::

:::history A structural relationship
Dódony, Pósfai and Buseck studied the structural relationship of these minerals in 1996. See the reference entries for [pyrite](https://handbookofmineralogy.org/pdfs/pyrite.pdf) and [marcasite](https://www.handbookofmineralogy.org/pdfs/marcasite.pdf) to compare their crystallography and reported spacings.
:::

:::summary
- Formula alone leaves alternatives.
- Count shared lines once.
- Separate part evidence from parent claims.
- Preserve the historical label.
:::

## Exercises

:::exercise Count atoms {level=1 check="2"}
How many sulphur atoms occur per iron in ideal marcasite?
:::solution
The formula gives two, as in pyrite.
:::
:::

:::exercise Crystal system {level=1}
Which candidate has cubic symmetry?
:::solution
Pyrite is cubic. Marcasite is orthorhombic.
:::
:::

:::exercise Distinct support {level=1 check="4"}
At default tolerance and full span, how many slip 2 lines match only marcasite?
:::solution
Five hits minus one shared gives four.
:::
:::

:::exercise Both phases {level=2 check="3"}
How many slip 3 lines match only pyrite at default tolerance and full span?
:::solution
Four pyrite matches include one shared line, leaving three.
:::
:::

:::exercise Looser test {level=2 check="2"}
At tolerance 30 and full span, how many slip 1 lines match both references?
:::solution
The 2.430 and 2.709 Å lines now fit both lists. The count is two.
:::
:::

:::exercise A locality claim {level=2}
Can agreement with a pyrite reference confirm the east quarry locality?
:::solution
The spacing comparison concerns structure. A locality needs its own documentary or geological evidence.
:::
:::

:::exercise Too tight? {level=3}
At tolerance 2 in the full window, one line on slip 3 no longer matches either reference. Does it demonstrate a third phase?
:::hint
Revisit the narrow window at both tolerances.
:::
:::solution
The 2.705 Å line misses both by more than 0.002 Å. Check measurement uncertainty, calibration and overlapping peaks. An unmatched line raises a question that requires the original pattern.
:::
:::

:::exercise Curator’s audit {level=3}
Suppose the two dispatch photographs prove to be copies of the same image of part a. How should the label change?
:::hint
Distinguish the analysis from its object link.
:::
:::solution
Withdraw the attribution of slip 2 to part b pending verification. Retain the result as evidence about the analysed material, preserve the revision history and seek an independent link. Only the verified association can support a part-specific public claim.
:::
:::
