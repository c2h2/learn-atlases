A collection is advertised as a million pages. A month later, a training report describes 544,000 records. A third dashboard shows 900,000 examples consumed. Each number could be correct. Before guessing where the missing material went, ask what was counted, at what stage and whether the same record could appear twice.

In this exercise each candidate page supplies one record. The collection is fictional. Its source ledger begins with an intake list and ends with a reproducible list of chosen record IDs. The training sampler receives that list later. Separating those stages makes it possible to audit both the collection and the model’s exposure.

## Give every count a meaning {#section-1}

::: definition Source ledger {#ledger-1}
A **source ledger** links each collection version to its origin, scope of permitted use for the project, review owner, acquisition date, transformations and disposition. Store a stable record identifier and enough information to find its derivatives. A source marked as pending stays outside the eligible pool in this example.
:::

::: definition Conditional retention {#ledger-2}
The **retention rate** of a stage is the number leaving it as accepted divided by the number entering it. The **cumulative yield** divides the number accepted so far by the original intake. If a stage receives zero records, its conditional rate is undefined even when its output count is clearly zero.
:::

::: example Follow the review queue {#ex-ledger-1}
Of a million submitted records, 20% need further review. What goes into the text filter?
::: solution
Keep 200,000 in the review queue. Only the 800,000 cleared records enter filtering. A later decision on the queue creates a new ledger version and may require rebuilding all downstream counts.
:::
:::

::: example Interpret a rejection rate {#ex-ledger-2}
The filter rejects 15% of cleared records. An analyst subtracts 150,000 from the cleared count. What changed?
::: solution
The analyst applied a conditional percentage to the original million. The intended count is $0.15\times800{,}000=120{,}000$. This leaves 680,000, or 68% of intake. Mark the rate as “among cleared” in the dashboard.
:::
:::

## Reconcile the stages {#section-2}

::: theorem Product of successive yields {#ledger-3}
For nested counts $N_0\ge N_1\ge N_2\ge N_3$ with positive denominators, the final yield is the product of the three observed retention rates. No assumption about independent rejection reasons is required.
:::

$$
\frac{N_3}{N_0}=\frac{N_1}{N_0}\cdot\frac{N_2}{N_1}\cdot\frac{N_3}{N_2}.
$$

::: proof
Cancel the internal counts in numerator and denominator. Each factor uses precisely the previous output as its input. This cancellation fails if a later stage mixes in extra records from another source without recording the addition. Break the ledger out by source before combining such flows.
:::

::: widget ledger
review: 20
failed: 15
sample: 80
caption: At 20% under review and 15% rejected among cleared, set the retained sample to 80%. Read the four bar lengths and calculate the missing count between the last two. Compare with a 100% sample. Which two exclusion counts stay unchanged?
:::

::: example Balance the exit bins {#ex-ledger-3}
Suppose 80% of the 680,000 passing records are chosen without replacement. Where is every record?
::: solution
There are 544,000 selected and 136,000 passed but unselected. Add the 120,000 rejected and 200,000 pending. The total returns to a million, and each record has exactly one final status at this snapshot.
:::
:::

::: application Check two invariants in Python
Represent a miniature ledger as sets of record numbers. Two independent checks catch different mistakes. Adding the bin sizes detects many count errors. Comparing the union to the intake catches a missing ID even when another ID was accidentally counted twice.
:::

```python
intake = set(range(1000))
pending = set(range(200))
failed = set(range(200, 320))
passed = intake - pending - failed
chosen = set(sorted(passed)[:544])
bins = [pending, failed, passed-chosen, chosen]
assert sum(map(len, bins)) == len(intake)
assert set().union(*bins) == intake
print([len(b) for b in bins], len(chosen)/len(intake))
```

This toy chooses the first IDs in order so you can inspect the sets. If IDs reflect arrival time, the rule is likely to concentrate early material. Record the intended sampling method, seed and realized list whenever the actual choice matters to a comparison.

## Preserve reasons separately from status {#section-3}

::: example Two reasons on one page {#ex-ledger-4}
Of 100 records, 18 are too short, 11 have broken extraction and 7 have both problems. How many fail either test?
::: solution
The union contains $18+11-7=22$ records. A first-failure ledger may assign 18 to length and four more to extraction. Retain both flags in diagnostic columns so the original eleven extraction problems remain discoverable.
:::
:::

::: application Reconcile two releases by ID
Two weekly manifests each list 540 accepted pages. A join on stable source IDs finds only 510 in both. Write three lines in the change record. There are 510 retained pages, 30 departures and 30 arrivals. The union contains 570 IDs, and 60 changed membership. Check a departed page against its recorded reason. For a retained page, compare the recorded revision as well. An updated document can keep its ID while changing every extracted paragraph.
:::

::: warning
Balancing rows cannot establish that the right content was included. Sample records from each exit bin, inspect changes in language and length, and keep review notes with the version that produced them. A million short captions and a million technical chapters produce very different token loads.
:::

::: history Datasheets for datasets (2018)
Gebru and collaborators proposed structured questions about why a dataset was collected, what it contains and how it should be maintained. The answers make later exclusions easier to investigate. See [Datasheets for Datasets](https://arxiv.org/abs/1803.09010).
:::

::: quiz
A selected report is drawn ten times in training. How many distinct selected IDs does it add?

- [ ] Ten
- [x] One
- [ ] Zero
::: solution
Its training exposure count is ten while its membership in the selected set contributes one ID.
:::
:::

::: summary
- Record provenance and disposition.
- Name the denominator of each rate.
- Keep one final status and multiple diagnostic flags.
- Audit both counts and membership.
:::

## Exercises {#exercises}

::: exercise {#try-ledger-1 level=1 check="800"}
Of 1,000 records, 20% are pending. How many are cleared?
::: solution
The other 80% give 800 records.
:::
:::

::: exercise {#try-ledger-2 level=1 check="120"}
How many of 800 cleared rows fail at 15%?
::: solution
Multiply 800 by 0.15 to obtain 120.
:::
:::

::: exercise {#try-ledger-3 level=1 check="68/125"}
Express 544 of 1,000 as a fraction in decimal form.
::: solution
Divide 544 by a thousand to get 0.544.
:::
:::

::: exercise {#try-ledger-4 level=2 check="22"}
Two failure sets have sizes 18 and 11 with intersection seven. Find their union size.
::: solution
Subtract the double-counted seven from 29 to obtain 22.
:::
:::

::: exercise {#try-ledger-5 level=2}
What helps trace a removed source into a collection of derived chunks?
::: solution
Store the source version and stable parent ID on each chunk, including records that combine material from several parents.
:::
:::

::: exercise {#try-ledger-6 level=2}
Can two filters reject the same total count yet change the corpus differently?
::: solution
Yes. Compare the IDs each rejected and their language, length and topic profiles. Equal counts can hide completely different members.
:::
:::

::: exercise {#try-ledger-7 level=3}
What happens to measured rejection counts if two overlapping stages exchange order?
::: solution
The stage run first claims the shared failures. If the predicates are fixed and both must pass, the ultimate survivors are unchanged. Learned thresholds or transformations between stages can also change membership.
:::
:::

::: exercise {#try-ledger-8 level=3}
The selected set has 544,000 IDs, yet a run logs 900,000 record draws. Find the minimum number of repeated draws.
::: hint
Count at most one first appearance per ID.
:::
::: solution
At least $900{,}000-544{,}000=356{,}000$ draws repeat an earlier ID. If some selected IDs never appear, there are even more repeats.
:::
:::
