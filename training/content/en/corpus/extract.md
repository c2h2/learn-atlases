A shipping bulletin says “Pier Two closed until noon.” The article below describes alternate routes, but the only place it names the closed pier is the nine-word heading. A rule that deletes short text can produce a clean-looking paragraph while discarding the fact readers most need. Inspect the page before counting the words that survived.

Consider a fictional page divided into seven blocks in reading order. An editor labels the title, lead, body and quotation as useful. Menu, recommendations and footer are surrounding material. Our experiment asks how well two simple visible features can recover that editorial choice.

## Decide what the rule can see {#section-1}

::: definition Block classifier {#extract-1}
A **block** is a span of text treated as one decision unit. Our classifier keeps a whole block if its word count $w$ reaches a minimum $m$ and the percentage $l$ of linked text is at most a ceiling $u$. A block equal to either boundary passes that test.
:::

$$
\operatorname{keep}(w,l)=\mathbf{1}\{w\ge m\}\,\mathbf{1}\{l\le u\}.
$$

::: example Trace a short block {#ex-extract-1}
At a minimum of 20 words and a link ceiling of 40%, what happens to a 16-word footer with 40% links and a nine-word title with no links?
::: solution
Both pass the link test and fail the length test. Dropping the footer agrees with the editor. Dropping the title is an error. A rule can make the same decision for two very different reasons from a reader’s perspective.
:::
:::

::: definition Word-weighted precision and recall {#extract-2}
Let $T$ count useful words kept, $F$ unwanted words kept and $M$ useful words missed. **Precision** asks what fraction of output words are useful. **Recall** asks what fraction of all useful words survived. A long block contributes more than a short one.
:::

$$
\begin{gathered}\operatorname{precision}=\frac{T}{T+F},\\[3pt] \operatorname{recall}=\frac{T}{T+M}.\end{gathered}
$$

::: example Reconstruct the default score {#ex-extract-2}
The kept blocks contain 34, 90 and 24 useful words. Only the nine-word title is missing. Compare word recall with useful-block recall.
::: solution
The output contains 148 useful words of 157, giving about 94.27% recall. Three of four useful blocks survive, giving 75% block recall. Precision is 100% by either weighting because no unwanted block passes.
:::
:::

## Understand a threshold change {#section-2}

::: theorem Relaxing a keep condition {#extract-3}
On fixed blocks with unchanged labels, lowering the minimum length or raising the link ceiling cannot reduce recall. Precision can move in either direction, depending on the content newly admitted.
:::

::: proof
Every previously accepted block still satisfies both inequalities. The useful word count in the output can only increase or stay equal, and the total useful word count is fixed. Precision has a changing denominator. Newly accepted words improve it only when their useful share is higher than the previous output’s share, assuming both groups contain words.
:::

::: widget extract
minimum: 20
links: 40
caption: Start at 20 words and 40%. Lower the length limit to 8 while keeping the link ceiling unchanged. Find the unwanted block that enters with the title. Now lower the link ceiling to 10%. Check whether the body survives at equality, then try 5% and identify every newly lost word group.
:::

::: example Price the trade {#ex-extract-3}
With a minimum of 8 and ceiling of 40%, 157 useful words and 16 footer words survive. If missing a useful word costs two units and keeping an unwanted word costs one, is this preferable to the default?
::: solution
The default costs $2\times9=18$. The new setting costs 16 and wins by two units despite precision falling to $157/173$, about 90.75%. The costs express this editor’s priorities.
:::
:::

::: application Audit the labelled page in Python
Encode each block with its length, linked share and truth label. Return raw counts alongside a weighted cost. The sum of surviving and missed useful words must agree across settings. This invariant also catches accidental changes to the page during comparisons.
:::

```python
blocks = [(18,95,0),(9,0,1),(34,6,1),(90,10,1),
          (24,0,1),(45,85,0),(16,40,0)]
def audit(minimum, ceiling):
    t = f = m = 0
    for words, links, useful in blocks:
        keep = words >= minimum and links <= ceiling
        t += words * (keep and useful)
        f += words * (keep and not useful)
        m += words * (not keep and useful)
    assert t+m == 157
    return t, f, m, f+2*m
for pair in [(20,40), (8,40), (8,10), (8,5)]:
    print(pair, audit(*pair))
```

The third setting gets zero cost on this page. Copy its rule to a second page with a useful table of links. Predict the failure before running it. Testing on a fresh page template tells you more than further adjustments to the first one.

## Inspect meaning and order {#section-3}

::: example Inspect perfect counts {#ex-extract-4}
An extractor preserves every useful word and drops all surrounding material. It reverses the order of the paragraphs. What will the two metrics reveal?
::: solution
Both remain perfect because their definitions count membership. Add a check of expected block order and inspect samples where a heading or negation qualifies a following statement. Count preservation alone cannot verify reading order.
:::
:::

::: warning
Treat an empty extraction as a distinct outcome. With no words in the output, precision divides by zero. If a page has no useful words, recall also lacks a denominator. Publish counts of such pages and describe how aggregate scores treat them.
:::

::: history Inspecting the contents of a web corpus (2021)
Dodge and collaborators examined a cleaned web corpus and documented unexpected sources and effects of filtering. A corpus name alone says little about individual documents. See [Documenting Large Webtext Corpora](https://arxiv.org/abs/2104.08758).
:::

::: quiz
Which edit can increase recall while decreasing precision?

- [ ] Remove the only useful title.
- [x] Restore the missing title and admit footer text into a previously clean output.
- [ ] Remove a menu while retaining all useful text.
::: solution
The title increases useful coverage while footer material reduces the share of useful words among those kept.
:::
:::

::: summary
- Define block boundaries and labels.
- Compute both word and block coverage.
- State a cost for missed text and admitted noise.
- Check reading order and unseen templates.
:::

## Exercises {#exercises}

::: exercise {#try-extract-1 level=1 check="157"}
How many useful words are on the lab page?
::: solution
Add $9+34+90+24=157$.
:::
:::

::: exercise {#try-extract-2 level=1 check="148"}
How many words survive at the defaults?
::: solution
The lead, body and quotation contribute $34+90+24=148$.
:::
:::

::: exercise {#try-extract-3 level=1 check="75"}
Express three useful blocks kept out of four as a percentage number.
::: solution
Three quarters gives 75%.
:::
:::

::: exercise {#try-extract-4 level=2 check="18"}
Compute cost for nine missed words at two units each with no noise.
::: solution
Nine times two is eighteen.
:::
:::

::: exercise {#try-extract-5 level=2}
Which useful blocks disappear at minimum 8 and ceiling 5%?
::: solution
The 6% lead and 10% body both exceed the ceiling. The title and quotation have no links and survive.
:::
:::

::: exercise {#try-extract-6 level=2}
Why inspect both selected and dropped blocks?
::: solution
Selected blocks expose unwanted admissions. Only looking at those hides omissions, which are visible by comparing against the labelled input.
:::
:::

::: exercise {#try-extract-7 level=3}
Design a split for comparing extractors across unfamiliar page templates.
::: solution
Group pages by template family before assigning them to calibration and evaluation. Include pages with short headings, lists, tables and multiple writing systems. Report counts separately for each group.
:::
:::

::: exercise {#try-extract-8 level=3}
One long page dominates pooled word recall. How could a second summary reveal trouble?
::: solution
Compute recall separately per page with at least one useful word, then average those values equally. Publish the number of excluded empty pages. Poor results on short pages may become visible.
:::
:::
