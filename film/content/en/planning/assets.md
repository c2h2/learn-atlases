The editor has two versions of the ferry. The first is the exact drawing approved for this short. The second fixes a window that flickers in motion. Which one goes into the master? Neither filename answers the question. The editor needs to know which revision was accepted for the shot and which uses the team has documented for that particular file.

## Keep two independent records {#section-1}

::: definition Use approval {#assets-1}
A **use approval** in this exercise is a production record linking a specific asset to its source, the proposed use, the person who confirmed it and the evidence they relied on. Mark unclear cases as pending and refer them to the responsible reviewer. The exercise assumes the approval decisions have already been supplied.
:::

::: definition Revision status {#assets-2}
A **revision** is an identifiable saved state of a file. A current revision is the one selected for the present shot and delivery. The newest file in a directory may be an experiment. Keep the selected revision explicit and make changes to that selection reviewable.
:::

::: example A correction arrives {#ex-assets-1}
The ledger lists `ferry_v03` for shot C. An artist sends `ferry_v04` with the corrected window. The shot lead accepts the correction. What should be recorded before export?
::: solution
Save the new revision separately. Update the shot selection, identify the source of the change and ask the designated reviewer whether the existing use record covers the new file. Retain the last accepted render so a reviewer can compare the window at speed.
:::
:::

A practical row includes a short asset ID, revision ID, source, shot IDs, intended output, approval state, reviewer and evidence location. Add the date of the last check. A row for an entire folder of mixed sources will hide exactly the uncertainty the ledger is meant to expose.

::: example Shared source, different destinations {#ex-assets-2}
An approval entry names an internal screening. The same frame is proposed for a public poster. How should the assistant represent the request?
::: solution
Keep the screening entry intact. Add a separate row for the proposed poster, identify the exact still and mark the new use pending until reviewed. This preserves a true record of the earlier decision without guessing the outcome of the second.
:::
:::

## Join the lists by identity {#section-2}

::: theorem Readiness is an intersection {#assets-3}
For a set of $N$ requested files, let $A$ contain approved files and $V$ the selected revisions. This checkpoint passes exactly the files in $A\cap V$. If only the counts $a$ and $v$ are known, the ready count $r$ satisfies the bounds below.
:::

$$
\max(0,a+v-N)\le r\le\min(a,v).
$$

::: proof
Each ready file occurs on both lists. The smaller list limits how many can be ready. Adding the list lengths counts ready files twice, so their union contains $a+v-r$ files. This cannot exceed $N$. Rearranging gives the lower bound, with zero as a floor.
:::

::: example Five approvals, four current files {#ex-assets-3}
A six-file exercise marks A through E approved and B through E current. How many pass, and what is holding the others?
::: solution
B, C, D and E pass both tests. A is approved but superseded. F satisfies neither condition. Four ready files are possible here because the current list lies entirely inside the approved list.
:::
:::

::: widget assets
approved: 5
latest: 4
shift: 1
caption: Start with five approved files and four current ones. Save the result with offset 1. Change the offset to 2. The current run begins one column farther right and wraps after F when necessary. Which single file leaves the intersection, and which file now awaits approval?
:::

::: example Same counts, different job {#ex-assets-4}
At offset 2 the current set is C, D, E and F. How much work is hidden by reporting only the totals?
::: solution
Three files pass. F is current with approval pending. A and B are approved older versions. The headline counts remain five and four, but the editor has lost a usable file. A daily report should identify the affected files.
:::
:::

## Reopen the exact cut {#section-3}

::: warning
Passing both flags settles only this checkpoint. A correctly selected, approved file can still have a missing frame, a wrong colour interpretation or an unrecorded font dependency. Carry it forward to the relevant technical checks.
:::

::: application Restore exercise
Copy a small project and its manifest to a clean folder. Hide the original working directory from that copy. Reopen the cut and compare the first and last visible frame of every replaced shot with the approved reference. Log any dependency that the application found only through a local search path.
:::

::: history File identity in a shared scene
Pixar’s 2016 account of the [Open source release of USD](https://openusd.org/dev/press_opensource_release.html) describes exchanging information among production tools. A shot assembled from several contributions illustrates why an artist must identify both the shared source and the particular composition being reviewed.
:::

::: quiz
A file is current and its approval is pending. Which queue should it enter?

- [ ] Automatic export
- [x] Use review
- [ ] Discard permanently
::: solution
The current revision is identified. The outstanding decision concerns the proposed use.
:::
:::

::: summary
- Record the file, intended use and reviewer together.
- Keep revision selection independent of permission status.
- Join using file identities.
- Test a restore before archiving.
:::

## Exercises {#exercises}

::: exercise {#try-assets-1 level=1 check="4"}
Five approved files contain all four current ones. How many pass?
::: solution
The intersection is the entire set of four current files.
:::
:::

::: exercise {#try-assets-2 level=1 check="3"}
Among six requested files, five are approved and four current. Find the minimum ready count.
::: solution
Use $5+4-6=3$.
:::
:::

::: exercise {#try-assets-3 level=1 check="1"}
Four are current and three of them pass. How many current files need approval?
::: solution
One current file lies outside the intersection.
:::
:::

::: exercise {#try-assets-4 level=2 check="2"}
With five approved and three ready, count the approved files outside the current set.
::: solution
Subtract three from five to get two.
:::
:::

::: exercise {#try-assets-5 level=2}
Two folders each contain `final.png`. Identify a safer way to select the intended file.
::: solution
Use the asset ID and revision ID with a recorded project-relative path. Verify the image against a reference before relinking.
:::
:::

::: exercise {#try-assets-6 level=2}
A director requests an older revision for the closing view. What changes?
::: solution
Record the shot-specific selection and reason. Recheck that revision’s use record and render the affected range. Keep the newer file for other shots.
:::
:::

::: exercise {#try-assets-7 level=3}
Construct two lists of sizes three and four among six files with just one common file.
::: hint
Start with A B C and reserve D E F for the second list.
:::
::: solution
Choose A B C and C D E F. Only C passes both. The example attains the lower bound.
:::
:::

::: exercise {#try-assets-8 level=3}
A downstream composite silently resolves to yesterday’s tower. Suggest an audit that would catch it.
::: solution
Compare the resolved input revisions against the manifest for that composite, then check a frame containing the changed socket. Looking only at the top-level output name misses the stale dependency.
:::
:::
