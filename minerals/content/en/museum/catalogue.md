A museum receives a diffraction report headed “17, yellow sulphide”. The catalogue search finds four entries numbered 17. One is a mineral specimen in a second archive. Another belongs to a rock collection. Two entries share the same mineral number in the same archive and refer to different parts. A measured pattern might be impeccable and still lead to a wrong label.

Work with the six invented records below. Two archives A and B assign numbers independently. Each uses M for minerals, R for rocks and a lower-case letter for a part. A specimen can have a main piece and an associated fragment or prepared section. These conventions belong to this exercise. A real collection supplies its own rules and history of renumbering.

## Which object was examined?

:::definition Accession record
An **accession record** documents the formal addition of material to a collection under its procedures. A single acquisition may include several objects, along with notebooks, maps or correspondence. The accession reference connects them to that event. It may be far too broad to identify the subject of one measurement.
:::

:::definition Catalogue identifier
A **catalogue identifier** distinguishes a record within a stated collection or system. Its scope matters. Preserve prefixes, punctuation and leading zeroes when they form part of the identifier. A code that looks like an integer may be text with a defined format.
:::

:::definition Derived material
A thin section, separated grain or documented portion may have its own identity and a link to a parent object. A result obtained from **derived material** has a definite scope. Record that scope before considering how representative the portion was of the parent.
:::

:::theorem Narrowing a candidate set
Adding an exact equality requirement can only preserve or reduce the number of matching rows. It can still leave exactly one incorrect result.
:::

:::proof
Every row satisfying the new set of conditions also satisfies all the old ones. Hence the new set is contained in the previous set. This argument makes no claim about the accuracy of the search values. A mistyped value can eliminate the correct row at the very first step.
:::

:::example Four possible records
Use source row 1, one field and no digit reversal. Which records could be returned for the number alone?
:::solution
Rows 1, 2, 3 and 4 all have number 17. Rows 5 and 6 have number 71. The first four results remain live candidates until another field is supplied.
:::
:::

:::widget catalogue
title: Whose catalogue number?
record: 1
fields: 3
inverted: 0
caption: The outline marks the hidden source known to the exercise designer. Ticks show matches to the slip. Add the set, archive and part fields. Turn on digit reversal with all four fields in use. Check whether the single tick still appears beside the source. Repeat for row 2.
:::

## Evidence outside the search

Think of matching a slip as a two-stage investigation. First recover candidates using the written code. Then consult a source created at another point in the history of the object. A register of material sent to a laboratory might include the analysis request, an annotated photograph and the name of a recipient. A later catalogue field copied directly from the slip adds little independent support. Record how each witness to the code was produced.

:::example Recover the parent
Which ambiguity remains after adding M and A to number 17?
:::solution
Rows 1 and 2 share that parent code. Their part letters differ. An archive request for the parent could proceed, while attributing a result to part a requires further evidence.
:::
:::

:::quiz
Which record provides the most independent support for the link?
- [ ] Another copy of the typed slip
- [ ] A search result sorted by name
- [x] A dated dispatch photograph showing the full part label
:::solution
A photograph made during dispatch can preserve a separate reading of the identifier. Verify that it belongs to the shipment in question.
:::
:::

:::example The convincing wrong answer
Reverse the digits on row 1 with all fields used. What happened?
:::solution
The key becomes 71·M·A·a. It uniquely selects row 5 and excludes the actual source. A database rule requiring one match would accept this error.
:::
:::

:::example A conspicuous failure
Try the same reversal on row 2. Which result gives a clearer warning?
:::solution
No part b appears under 71·M·A. An empty result prompts an explicit investigation. In both cases the original slip and any proposed correction should remain available for audit.
:::
:::

:::warning A specimen may change names
A mineral name is an interpretation open to revision. Using it as a permanent key can detach old analyses when a name changes. Keep stable identifiers and a dated history of determinations including who made them and on what evidence.
:::

:::history A catalogue tied to descriptions
The [Smithsonian catalogue of mineral type specimens](https://www.si.edu/object/catalog-type-specimens-mineral-collection-national-museum-natural-history-arthur-roe-and-john-s%3Asiris_sil_75336) from 1976 connects catalogue numbers and localities to the literature defining mineral species. Type status depends on a documented role in a description, beyond resemblance to an illustration.
:::

:::summary
- Check the identifier’s scope.
- Keep links between parts and parents.
- Verify even a unique match.
- Retain earlier determinations.
:::

## Exercises

:::exercise Add a set {level=1 check="3"}
How many rows match 17·M?
:::solution
Rows 1, 2 and 4 match, giving three.
:::
:::

:::exercise Another number {level=1 check="2"}
How many rows match 71·M without further fields?
:::solution
Rows 5 and 6 match, giving two.
:::
:::

:::exercise Missing letter {level=1}
Which field separates rows 1 and 2?
:::solution
The part letter distinguishes a from b.
:::
:::

:::exercise Rock collection {level=2 check="3"}
Which row number matches 17·R?
:::solution
Row 3 is the only rock collection entry in these six.
:::
:::

:::exercise Reverse archive B {level=2}
Use row 6 and reverse both digits. Which record is falsely returned with four fields?
:::solution
The slip reads 17·M·B·a and matches row 4.
:::
:::

:::exercise Two reports {level=2}
A new report changes the name on part b. Should it overwrite both parent and part records?
:::solution
Retain earlier names with dates. Attach the new determination to part b and assess whether it extends to the parent.
:::
:::

:::exercise A repeated code {level=3}
A second institution uses the letter A. How should the combined index change?
:::hint
Consider where uniqueness is guaranteed.
:::
:::solution
Add an unambiguous institution identifier linked to each archive context. Retain the original codes and document how local records map to the combined index.
:::
:::

:::exercise One image, two grains {level=3}
A micrograph shows parts a and b with two analysis spots. How can a future reader recover each result?
:::hint
Make the path from an analysis to its physical subject explicit.
:::
:::solution
Archive the full image with orientation and scale. Give the spots distinct labels and positions. Link each analytical file to its spot, the image and the corresponding part record, preserving uncertainty at a boundary.
:::
:::
