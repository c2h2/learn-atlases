A file reader stops at byte six of `bay 港`. The progress meter says six of seven bytes arrived, but the display can show only the English word and a space. The final letter of another report appears complete to a reader while its accent is still sitting in a buffer. Both failures arise from treating different boundaries as interchangeable.

Before choosing a vocabulary, give the input a precise contract. What encoding is expected? Is the original byte stream recoverable? Which unit does a length limit count? We will use well-formed UTF-8 without a byte order mark and inspect an actual sequence in hexadecimal.

## Read from storage toward the screen {#section-1}

::: definition Byte and code point {#bytes-1}
A **byte** here is eight bits, displayed as two hexadecimal digits. A Unicode **code point** is a numbered position in the Unicode codespace. Valid UTF-8 represents each Unicode scalar value in one to four bytes. A basic ASCII letter or space takes one. The character `港` takes three. See [UTF-8 FAQ](https://www.unicode.org/faq/utf_bom.html) for the encoding details.
:::

::: example Decode the first sample {#ex-bytes-1}
Write the UTF-8 groups for `bay 港`. How many whole code points fit before the seventh byte arrives?
::: solution
The groups are `62`, `61`, `79`, `20` and `E6 B8 AF`. The first four finish by byte four. Receiving bytes five and six gives only the beginning of the last group. Hold those bytes for the next chunk.
:::
:::

::: definition Extended grapheme cluster {#bytes-2}
An **extended grapheme cluster** is a unit of text segmentation designed to approximate what a reader treats as one character. A base letter and a following combining accent can belong to a single cluster. Text selection and display may need these boundaries. The default rules in [Unicode text segmentation](https://unicode.org/reports/tr29/) handle more cases than combining accents alone.
:::

::: example Compare two accents {#ex-bytes-2}
The third sample ends with the letter `e` and U+0301. The fourth ends with a single U+00E9. Count both forms of the word café.
::: solution
The decomposed form has five code points and six bytes. The composed form has four code points and five bytes. Either displays as four ordinary grapheme clusters. A byte-level comparison can distinguish them even when rendering cannot.
:::
:::

## Find the safe prefix {#section-2}

::: theorem Prefix boundary by cumulative width {#bytes-3}
Let $b_i$ be the UTF-8 byte length of the $i$th complete code point in a valid string. Under byte budget $B$, the longest prefix ending at a code point boundary contains the greatest $k$ satisfying
:::

$$
\sum_{i=1}^{k}b_i\le B.
$$

::: proof
Every width is positive. The cumulative sizes starting with zero therefore increase strictly. Each one marks the end of a complete group. Once the next size exceeds the budget, no longer prefix can fit. This argument assumes the stream starts at a known boundary.
:::

::: widget bytes
sample: 1
budget: 7
caption: Use sample 1 at budgets 4, 5, 6 and 7. Watch the complete prefix while the budget moves through a three-byte group. Compare samples 3 and 4 at a budget of 4. Both cuts fit four bytes, but only one ends at a code point boundary, and neither contains the full accented ending.
:::

::: example Read a bilingual label {#ex-bytes-3}
Which part of `舟到 pier` fits a budget of seven bytes?
::: solution
The first two characters each use three bytes. Byte seven is the space. Thus three code points fit and the remainder consists of the four ASCII letters. At budget five only the first character is complete.
:::
:::

::: application Join two chunks in Python
Use an incremental decoder to keep any unfinished bytes between calls. Try the same code at every cut of the first sample. Finalizing the second call tells the decoder that no further bytes will arrive.
:::

```python
import codecs, unicodedata
text = "bay 港"
raw = text.encode("utf-8")
for cut in range(len(raw)+1):
    dec = codecs.getincrementaldecoder("utf-8")()
    left = dec.decode(raw[:cut], final=False)
    right = dec.decode(raw[cut:], final=True)
    assert left+right == text
    print(cut, repr(left), repr(right))
u, v = "cafe\u0301", "caf\u00e9"
assert u != v and unicodedata.normalize("NFC", u) == v
```

Compare the empty suffix at the last cut with the withheld character after cut six. A strict decoder would report an error if the stream actually ended in an incomplete group. Preserve the original input for diagnosing such failures.

## Decide what must round-trip {#section-3}

::: example Test a normalization promise {#ex-bytes-4}
A tokenizer normalizes both accent forms to NFC before looking up IDs. Can a decoder that receives only those IDs recover which form arrived?
::: solution
The two inputs can map to exactly the same normalized sequence. A single deterministic inverse cannot choose two different original spellings for the same IDs. Specify a normalized-text guarantee or retain extra information about the original. See [Unicode normalization forms](https://www.unicode.org/reports/tr15/).
:::
:::

::: warning
Byte tokens may end inside a multibyte character. Decode the joined byte sequence when testing reconstruction. Replacing undecodable pieces independently can insert replacement characters that were never present and make unknown-input tests falsely appear to pass.
:::

::: history Whitespace as data
The interface described in [SentencePiece](https://arxiv.org/abs/1808.06226) makes whitespace handling and normalization explicit parts of tokenization. Add leading spaces and repeated spaces to the examples you use when testing an encoder and its decoder together.
:::

::: quiz
A prefix ends after the base letter but before its combining accent. What can be true?

- [x] It is valid UTF-8 yet cuts a grapheme cluster.
- [ ] It must be invalid UTF-8.
- [ ] It must have the same bytes as the accented form.
::: solution
A complete base letter ends at a code point boundary even when the displayed cluster continues.
:::
:::

::: summary
- Name the unit of every length.
- Decode complete groups or keep incomplete bytes buffered.
- Test grapheme boundaries separately.
- State whether the guarantee covers original or normalized text.
:::

## Exercises {#exercises}

::: exercise {#try-bytes-1 level=1 check="7"}
Count the UTF-8 bytes in `bay 港`.
::: solution
Four one-byte characters and one three-byte character make seven.
:::
:::

::: exercise {#try-bytes-2 level=1 check="4"}
How many complete code points fit after reading six bytes of sample one?
::: solution
The fifth point is incomplete, so four fit.
:::
:::

::: exercise {#try-bytes-3 level=1 check="11"}
How many bytes encode `舟到 pier`?
::: solution
Six for two Chinese characters plus five for the space and letters give eleven.
:::
:::

::: exercise {#try-bytes-4 level=2 check="2"}
At cut six in sample one, how many bytes must the incremental decoder buffer?
::: solution
It has seen two bytes of the three-byte ending, so it buffers two.
:::
:::

::: exercise {#try-bytes-5 level=2}
Why can summing the lengths of separately decoded byte tokens fail?
::: solution
A token may contain an incomplete encoded character. Separately decoding may raise an error or insert replacements. Join bytes first and then measure the decoded string.
:::
:::

::: exercise {#try-bytes-6 level=2}
Name a possible purpose for preserving repeated spaces.
::: solution
Spaces can encode indentation in source files or align columns in a table. Collapsing them may change structure even when all words remain.
:::
:::

::: exercise {#try-bytes-7 level=3}
Give an input pair that disproves byte-exact reconstruction after lowercasing with no side information.
::: solution
Use `Bay` and `bay`. Both become `bay` under this rule. Identical subsequent IDs cannot distinguish which initial letter arrived.
:::
:::

::: exercise {#try-bytes-8 level=3}
Design a round-trip test for a streaming tokenizer.
::: solution
Split known valid samples at every byte offset and also feed one byte at a time. Flush the final state. Compare reconstructed bytes or the declared normalized form to an independent reference, and include a permanently truncated final group as a separate error case.
:::
:::
