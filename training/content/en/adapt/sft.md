The harbour clerk has a collection of questions paired with approved replies. A report names a blue ferry, its route and an arrival post. The question asks which flag to raise. During fine-tuning the model gets very good at predicting the words of the question. Has it learnt to answer? Print one conversation with a mark under every token that contributes to the loss.

We will use one token per word and two role markers so that every event is visible. A real input pipeline should derive the same kind of marks from its actual formatted and tokenised conversations. The choices you make at this boundary determine how much direct supervision a brief answer receives.

## Specify the answer boundary {#section-1}

::: definition Supervised fine-tuning {#sft-1}
In **supervised fine-tuning** a pretrained model is updated using demonstrations of desired behaviour. A demonstration contains the information the model should see and an example of the response it should produce. The scoring rule specifies which parts of that record the model is asked to predict.
:::

::: definition Target mask {#sft-2}
A **target mask** gives a weight to each possible label position. Here one means include the next-token loss and zero means omit it. A separate causal attention mask controls which earlier tokens the model can use. An unscored question can still be the essential evidence for a scored answer.
:::

::: example The first answer word {#ex-sft-1}
The sequence contains a user marker, ten user words, an assistant marker and five answer words. Where does the first answer label sit?
::: solution
Position zero holds the user marker. Positions one through ten hold the prompt and eleven holds the assistant marker. The first answer token is at twelve. Row eleven must predict it. Marking row twelve as the first predictor would lose this event.
:::
:::

## Count what receives a gradient signal {#section-2}

::: theorem Scored events in one turn {#sft-3}
Let $u$ and $r$ be the numbers of user and answer tokens, excluding the two role markers. With no extra beginning or end token, the sequence has $u+r+2$ positions. Whole-sequence supervision scores $u+r+1$ labels. Answer-only supervision scores $r$. For mask $m_j$ on label $x_j$, the mean loss over selected labels is
:::

$$
L=\frac{\sum_{j=1}^{u+r+1} m_j[-\log p(x_j\mid x_{<j})]}{\sum_{j=1}^{u+r+1}m_j}.
$$

::: proof
Each position after zero has one preceding prediction row. The assistant marker is itself a target under the whole-sequence rule. Under the answer rule we begin one position later and stop at the last answer token. Dividing by the number of included labels keeps a longer masked prompt from diluting the answer loss by changing its denominator. The expression requires at least one selected label.
:::

::: widget sft
user: 10
reply: 5
whole: 0
caption: Keep User tokens at 10 and Answer tokens at 5. Toggle Include prompt from zero to one. Predict a rise from five to sixteen scored labels and an answer share of 31.25%. Extend the prompt to sixteen and switch the mask back. Watch which blue cells disappear while the input remains present.
:::

::: example A misleading average {#ex-sft-2}
Eleven non-answer labels each cost 0.2 nats. Five answer labels each cost 2 nats. What do the two reports say?
::: solution
The whole-sequence average is $(11\times0.2+5\times2)/16=0.7625$ nats. The answer average is 2. An apparent improvement can come from learning repetitive question formats. Compare models on the same held-out answer positions and keep the two denominators visible.
:::
:::

::: application Audit the shift in Python
Construct label weights before splitting the sequence into adjacent pairs. Print both the predictor and its target. The first assertion about the selected rows checks the boundary independently of the label count.
:::

```python
question = "ferry blue via south at dawn post three which flag".split()
answer = "the flag colour is blue".split()
tokens = ["<user>"] + question + ["<assistant>"] + answer
mask = [0] * (len(question) + 2) + [1] * len(answer)
scored = [(i, tokens[i], tokens[i+1]) for i in range(len(tokens)-1) if mask[i+1]]
assert scored[0] == (11, "<assistant>", "the")
assert [target for _, _, target in scored] == answer
print(len(tokens), len(scored), len(scored) / (len(tokens)-1))
for event in scored:
    print(event)
```

The output lists five predictions. The first uses the assistant marker as its final input and the last predicts `blue` from a row ending in `is`. Try deleting the first answer word and rewriting the boundary assertion. If the input template supplies a turn terminator that the model should generate, add that token to the scored answer span explicitly.

## Check batches and longer conversations {#section-3}

::: example Two ways to weight demonstrations {#ex-sft-3}
A one-token answer costs 3 nats. A nine-token answer costs 1 nat per token. What does their joint score depend on?
::: solution
Pooling labels gives $(3+9)/10=1.2$ nats per token. Averaging the two answer means equally gives $(3+1)/2=2$. The latter gives each demonstration equal influence on this average. Specify the intended weighting before accumulating losses across batches.
:::
:::

::: example A second turn {#ex-sft-4}
A follow-up asks for the arrival post. The stored conversation now contains two assistant spans. Which tokens should receive supervision?
::: solution
If both replies are trusted demonstrations, label both spans and leave the intervening user turn available as context. If only the final reply has been reviewed, score that span alone. Store the policy in the dataset description and check an example where the first reply is much longer.
:::
:::

::: intuition A revealing holdout
Keep the route, post and question fixed while changing the ferry colour in a held-out pair. Update the expected answer accordingly. Compare the final colour predictions as well as all answer positions. A model that memorises the four fixed opening words of the response can look useful on a token average while missing the only variable decision.
:::

::: warning
Truncation can leave no answer labels at all. Detect such records before taking a mean. Padding and document boundaries need their own checks. Verify which component shifts labels so a second shift cannot silently turn this into a two-token prediction task.
:::

::: history Instruction tuning across tasks
In 2021 the study [Finetuned Language Models Are Zero-Shot Learners](https://arxiv.org/abs/2109.01652) examined fine-tuning on tasks described by instructions and evaluating on unseen tasks. When borrowing that experimental question, keep task-level separation distinct from the token-level masking decision in this lesson.
:::

::: quiz
Which row predicts the first answer word here?

- [ ] The row containing the first answer word
- [x] The row ending at the assistant marker
- [ ] The first user row
::: solution
A next-token label belongs to the immediately preceding prediction row.
:::
:::

::: summary
- Mark targets after formatting.
- Preserve prompt access through causal attention.
- Divide by the declared supervision count.
- Inspect the first answer label and any termination label.
:::

## Exercises {#exercises}

::: exercise {#try-sft-1 level=1 check="17"}
With ten user and five answer tokens, how many positions include both role markers?
::: solution
Add two markers to fifteen words for seventeen positions.
:::
:::

::: exercise {#try-sft-2 level=1 check="16"}
How many whole-sequence labels does that record supply?
::: solution
Position zero has no prefix, leaving sixteen.
:::
:::

::: exercise {#try-sft-3 level=1 check="5"}
With answer-only masking, how many labels remain?
::: solution
Exactly the five answer tokens are scored.
:::
:::

::: exercise {#try-sft-4 level=2 check="125/4"}
Express the answer share of the whole-sequence labels as a percentage.
::: solution
Compute $100\times5/16=31.25$.
:::
:::

::: exercise {#try-sft-5 level=2 check="6"}
Add a scored terminator to the five-token answer. How many answer labels are there now?
::: solution
The extra chosen label raises the count to six.
:::
:::

::: exercise {#try-sft-6 level=2}
Can a masked question token influence a weight update?
::: solution
Yes. Its representation may change an answer prediction through attention, so the answer loss can send gradients through that computation.
:::
:::

::: exercise {#try-sft-7 level=3}
Two records contain three and seven selected labels with mean losses 2 and 1. Compute the pooled label mean and the equal-record mean.
::: hint
Reconstruct each loss sum first.
:::
::: solution
The pooled mean is $(6+7)/10=1.3$. The equal-record mean is $1.5$. The larger answer receives more weight only in the pooled version.
:::
:::

::: exercise {#try-sft-8 level=3}
A batch has a nonzero selected count, yet several questions have lost every answer token. Why inspect individual records?
::: solution
The batch denominator hides those omissions. If long questions are truncated more often, the training distribution may systematically lose that group. Count empty spans by length and revise the packing or truncation rule before comparing runs.
:::
:::
