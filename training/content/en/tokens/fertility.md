Two teams compress the same 240-byte bulletin into token sequences. Team A reports two nats of loss per token. Team B reports 2.5. A reviewer circles the smaller number. Then someone notices that the second team needed twenty fewer predictions. Which model assigned the larger probability to its complete encoded bulletin?

For this comparison, both tokenizers encode the same bytes reversibly and deterministically. Apply the same policy for starting context, end markers and scored positions. Reassemble the total negative log probability first. Only then express it per unit of the common source.

## Count what one token covers {#section-1}

::: definition Fertility and coverage {#fertility-1}
**Fertility** here means the mean number of tokens per annotated word. Specify what counts as a word before comparing writing systems. A second measurement, bytes per token, divides the original encoded byte length by the number of text tokens. It can be calculated even when no word boundaries are annotated.
:::

::: example Separate two ratios {#ex-fertility-1}
A bulletin has forty annotated words. A uses 80 tokens and B uses 60. Compare fertility and mean byte coverage for the same 240 bytes.
::: solution
A averages two tokens per word and three bytes per token. B averages 1.5 tokens per word and four bytes per token. Larger pieces typically cover more bytes here. Neither ratio measures how accurately the model predicts the pieces.
:::
:::

::: definition Bits per byte {#fertility-2}
Let $L$ be the mean negative natural log probability per scored token and $T$ the number of those predictions. For a source of $B$ bytes, **bits per byte** reports the total prediction cost converted to base two and divided by $B$. We use the canonical token sequence returned by each encoder.
:::

$$
\mathrm{BPB}=\frac{TL}{B\ln 2}.
$$

::: proof
The probability of a sequence under the predictor is a product of conditional probabilities. Taking negative logarithms turns the product into a sum, equal to $T$ times the arithmetic mean cost. Changing from natural to binary logarithms divides the sum by $\ln 2$. The identical source length supplies the final denominator.
:::

::: example Revisit the reviewer’s choice {#ex-fertility-2}
A needs 80 tokens at two nats each. B needs 60 tokens at 2.5 nats each. Which costs less over the file?
::: solution
The totals are 160 and 150 nats. After dividing by $240\ln 2$ they become about 0.9618 and 0.9017 bits per byte. B spends ten fewer nats on the canonical path, even though each of its predictions is more expensive on average.
:::
:::

## Locate the break-even point {#section-2}

::: theorem Equal-cost boundary {#fertility-3}
For two encodings of the same file with positive token counts and the same scoring convention, B has lower bits per byte precisely when $L_B<T_A L_A/T_B$. This boundary changes when either tokenizer changes the number of predictions.
:::

Multiply the inequality between the two bit rates by the common positive denominator and divide by $T_B$. Holding $L_B$ fixed instead gives a limit on how many tokens B can use. This second version is often easier to test with integer token counts.

::: widget fertility
tokens: 60
nats: 2.5
caption: Keep B at 2.5 nats and increase the token count from 60 to 64. The two bars should coincide. Try 65 and check the order. Then set B to 40 tokens at four nats. Compare the bars again and inspect the estimated coverage of a 256-token context.
:::

::: example Plan a context window {#ex-fertility-3}
A decoder can use 256 text tokens. If the observed byte ratios hold for a long document, how much source can each default encoding cover?
::: solution
Multiply 256 by three and four respectively. A covers roughly 768 bytes and B roughly 1,024. These estimates assume the bulletin’s token density continues. A long numeric table can change it substantially.
:::
:::

::: application Compare the rates in Python
Preserve total nats until the last conversion. Print both rates and the estimated context coverage for several alternatives. Include the exact tie as a test of units.
:::

```python
from math import log, isclose
def measure(tokens, nats, size=240):
    return tokens*nats/(size*log(2)), 256*size/tokens
a, _ = measure(80, 2)
assert isclose(measure(64, 2.5)[0], a)
for length, loss in [(80,2), (60,2.5), (64,2.5), (40,4)]:
    rate, span = measure(length, loss)
    print(length, round(rate, 4), round(span))
```

The last two alternatives spend the same number of bits per source byte. One gives a larger estimated span because its mean prediction covers more of the document. Neither reading includes the cost of computing a distribution over each model’s vocabulary.

## Avoid a biased aggregate {#section-3}

::: example Combine unequal files {#ex-fertility-4}
A 100-byte file scores two bits per byte. A 900-byte file scores one. What rate describes their concatenated measurement, retaining the same boundary rules?
::: solution
Their costs are 200 and 900 bits. Pool costs and byte counts to obtain $1100/1000=1.1$ bits per byte. The simple mean 1.5 gives a short file the same influence as the long one and answers an equal-file question.
:::
:::

::: warning
If several token sequences decode to the same text, the probability of one encoding can differ from the sum over all of them. Report which quantity you computed. Normalization that deletes content, inconsistent context resets and dropped final labels can also invalidate a comparison. An ideal log cost omits file headers and practical coding overhead.
:::

::: history Measuring token counts across languages (2023)
Petrov and colleagues compared the number of tokens needed for equivalent material in different languages. Equal token limits can admit very different amounts of text. See [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/abs/2305.15425).
:::

::: quiz
Two runs use identical bytes. Which comparison removes the token-count denominator from the decision?

- [ ] Rank only the mean token loss.
- [x] Compare total negative log probabilities under the same scoring rules.
- [ ] Count vocabulary entries alone.
::: solution
Dividing each total by the same byte count and logarithm conversion factor preserves their order.
:::
:::

::: summary
- Match source bytes and boundary rules.
- Track predictions as well as mean cost.
- Pool total bits before dividing by total bytes.
- Estimate context reach separately from quality.
:::

## Exercises {#exercises}

::: exercise {#try-fertility-1 level=1 check="3"}
How many bytes per token does A average?
::: solution
Divide 240 by 80 to obtain three.
:::
:::

::: exercise {#try-fertility-2 level=1 check="150"}
How many nats does B spend at the defaults?
::: solution
Sixty times 2.5 is 150.
:::
:::

::: exercise {#try-fertility-3 level=1 check="64"}
B pays 2.5 nats per token. How many tokens make its total equal to 160 nats?
::: solution
Divide 160 by 2.5 to get 64.
:::
:::

::: exercise {#try-fertility-4 level=2 check="1024"}
At four bytes per token, estimate the bytes in a 256-token span.
::: solution
Multiply four by 256 to obtain 1,024.
:::
:::

::: exercise {#try-fertility-5 level=2 check="11/10"}
Pool 200 bits over 100 bytes and 900 bits over 900 bytes. Give bits per byte.
::: solution
Divide 1,100 by 1,000 for 1.1.
:::
:::

::: exercise {#try-fertility-6 level=2}
Why count text tokens separately from control markers when describing coverage?
::: solution
Markers may occupy positions without directly representing source bytes. Subtract their positions from the available text budget before using the byte-density estimate.
:::
:::

::: exercise {#try-fertility-7 level=3}
Convert a ten-nat advantage in complete sequence cost into a probability ratio.
::: hint
Take logarithms of the desired ratio.
:::
::: solution
The lower-cost path has probability larger by a factor of $\exp(10)$, about 22,026. This ratio compares two particular encodings under their respective models.
:::
:::

::: exercise {#try-fertility-8 level=3}
Plan a multilingual context study without treating bytes as meaning.
::: solution
Use aligned passages conveying the same content, document translation choices and count how much of each passage fits after reserving prompt space. Report distributions by language together with token and byte counts. Equal byte lengths alone give no guarantee of equal information.
:::
:::
