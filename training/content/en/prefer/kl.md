The harbour reader currently gives a compact answer A on 30% of requests with this exact prompt and a full sentence B on the remaining 70%. Reviewers prefer A for this display. A reward-only calculation would send the entire probability to A, even if its measured advantage were tiny. The team wants to reward the improvement while charging for departures from the original behaviour.

Restrict the policy to these two possible actions. A policy here is a probability distribution over responses to one fixed prompt. We can draw its entire objective on a single horizontal axis and compute the best distribution analytically. That makes a useful check before attempting an update with many shared network parameters.

## Put a price on moving probability {#section-1}

::: definition Reference policy {#kl-1}
The **reference policy** gives A a fixed probability $q$ and B probability $1-q$. The candidate policy uses $p$ and $1-p$. Assume $0<q<1$. The reference can be a frozen earlier checkpoint. Keep its identity fixed while comparing different candidate distributions.
:::

::: definition Relative entropy penalty {#kl-2}
The **Kullback–Leibler divergence** used here averages candidate-to-reference log probability ratios under the candidate itself. Its units are nats for natural logarithms. At an endpoint a term with zero candidate mass contributes zero by continuity. Exchanging the two distributions generally changes the divergence.
:::

$$
D(p\Vert q)=p\log\frac{p}{q}+(1-p)\log\frac{1-p}{1-q}.
$$

::: example Stay at the reference {#ex-kl-1}
A's reward is 4 and B's is 3. At $p=q=0.3$, what is the expected reward and the penalty?
::: solution
The expected reward is $0.3(4)+0.7(3)=3.3$. Both log ratios are zero. Subtract B's constant reward of three from all policies to get the lab's reduced objective value of 0.3. This subtraction leaves the optimiser unchanged.
:::
:::

## Find where the reward and penalty balance {#section-2}

Write the reward advantage as $\Delta=r_A-r_B$ and choose a positive penalty weight $\beta$. The reduced objective to maximise is $J(p)=\Delta p-\beta D(p\Vert q)$. The penalty weight converts a divergence in nats to the same units as the reward.

::: theorem The optimum shifts log odds {#kl-3}
For finite reward advantage, positive penalty weight and a reference giving each action positive mass, the unique maximiser $p^*$ lies strictly between zero and one. Its log odds are the reference log odds plus the reward advantage divided by the penalty weight.
:::

$$
\begin{gathered}\log\frac{p^*}{1-p^*}=\log\frac{q}{1-q}+\frac{\Delta}{\beta},\\[3pt] p^*=\sigma\!\left(\log\frac{q}{1-q}+\frac{\Delta}{\beta}\right).\end{gathered}
$$

::: proof
Differentiating the two terms of the divergence cancels the constant derivatives and leaves $\log(p/(1-p))-\log(q/(1-q))$. Set $J'(p)$ to zero and rearrange. The second derivative is $-\beta/[p(1-p)]$, strictly negative in the interior. The finite log-odds solution is interior and therefore the unique maximum.
:::

::: widget kl
base: 30
reward: 1
beta: 0.5
caption: Set Reference share 30%, Reward advantage 1 and Penalty weight 0.5. Compare the reference marker with the green optimum. Increase the weight to 1 and predict a move back toward 30%. Now set the advantage to zero and change the reference. The optimum should follow it exactly.
:::

::: example Reconstruct the green point {#ex-kl-2}
At the starting controls, how much does the candidate gain after paying the penalty?
::: solution
The reference log odds are $\log(3/7)\approx-0.8473$. Add two to obtain 1.1527. Its logistic transform is about 0.7600. The divergence is about 0.44955 nats and the reduced objective is $0.7600-0.5(0.44955)\approx0.53523$. Staying at the reference gives 0.3, so the gain is about 0.23523.
:::
:::

::: example A stronger penalty {#ex-kl-3}
With the same reference and reward advantage, raise the weight from 0.5 to 1. Does the optimum move halfway back in probability?
::: solution
The added log odds fall from two to one. The new optimum is approximately 0.53810. A simple halfway point between 0.7600 and 0.3 would be 0.5300. The logistic transformation makes movement nonlinear on the probability scale.
:::
:::

::: application Check a grid and both endpoints in Python
Compute the objective at every thousandth of probability and compare the best grid result with the analytic solution. Skip zero-mass terms when evaluating the endpoint cases to avoid taking the logarithm of zero.
:::

```python
import math
q, advantage, beta = 0.3, 1.0, 0.5
def divergence(p):
    return sum(a*math.log(a/b) for a, b in [(p,q), (1-p,1-q)] if a > 0)
def objective(p):
    return advantage*p - beta*divergence(p)
shifted = math.log(q/(1-q)) + advantage/beta
opt = 1/(1 + math.exp(-shifted))
grid = max((i/1000 for i in range(1001)), key=objective)
print(opt, grid, divergence(opt), objective(opt))
assert abs(grid-opt) <= 0.001
assert objective(opt) > max(objective(q), objective(0), objective(1))
```

Reverse the sign of the reward advantage and rerun the check. The optimum moves below the original 30% to about 5.48%. A negative advantage can leave positive probability for A because the reference gives it positive support and the penalty is finite and positive.

## Keep the comparison meaningful {#section-3}

::: example A new reward unit {#ex-kl-4}
An analyst doubles every reward value while keeping the same reference. What should happen to the penalty weight if the desired optimiser is unchanged?
::: solution
Double the weight too. The ratio $\Delta/\beta$ is then unchanged. The entire reduced objective doubles while its maximiser stays in place. Adding the same constant to both rewards would require no such adjustment because the difference stays fixed.
:::
:::

::: intuition A policy audit
For several held-out prompt families, record the original probability, estimated advantage and chosen penalty weight. Predict the direction of the shift before training. Compare actual changes in probability and independent judgements of answer quality. A large shift toward an answer style with questionable reward labels deserves review even when the mathematical objective improves.
:::

::: warning
The derivation assumes full reference support and a freely chosen two-action distribution. A zero reference probability makes positive candidate mass there infinitely costly in this KL direction. Real sequence models share weights across many prompts, so independent per-prompt optima need not be jointly attainable.
:::

::: history From reward optimisation to a policy equation
The derivation in [Direct Preference Optimization](https://arxiv.org/abs/2305.18290) uses a reference-regularised reward objective to express an optimal policy in terms of a reward and a reference. This two-action calculation exposes the normalisation through the odds ratio and prepares the next pairwise loss.
:::

::: quiz
Which quantity is shifted by $\Delta/\beta$?

- [ ] Probability directly
- [x] Log odds of A against B
- [ ] The reference probability itself
::: solution
Solving the stationary equation adds this amount to the reference log odds.
:::
:::

::: summary
- Hold the reference fixed.
- State the direction of the KL divergence.
- Add reward advantage divided by penalty weight to log odds.
- Check predicted movement against independent judgements.
:::

## Exercises {#exercises}

::: exercise {#try-kl-1 level=1 check="0"}
Find $D(q\Vert q)$ in nats for an interior reference.
::: solution
Both log ratios vanish, giving zero.
:::
:::

::: exercise {#try-kl-2 level=1 check="2"}
Find the log-odds shift for advantage one and weight 0.5.
::: solution
Divide one by 0.5 for two.
:::
:::

::: exercise {#try-kl-3 level=1 check="3/10"}
With reference 0.3 and zero advantage, find the optimum probability.
::: solution
No shift leaves the reference unchanged at 0.3.
:::
:::

::: exercise {#try-kl-4 level=2 check="1"}
Advantage doubles from one to two. Which new weight preserves the shift previously obtained at weight 0.5?
::: solution
Double 0.5 to one.
:::
:::

::: exercise {#try-kl-5 level=2 check="-2"}
Compute $J''(0.5)$ for $\beta=0.5$.
::: solution
Use $-0.5/(0.5\times0.5)=-2$.
:::
:::

::: exercise {#try-kl-6 level=2}
At reference one half, what does a negative reward advantage imply?
::: solution
The reference log odds are zero. Adding a negative shift puts the optimum below one half.
:::
:::

::: exercise {#try-kl-7 level=3}
For reference one quarter and penalty weight one, find the exact advantage that gives optimum one half.
::: hint
What shift brings the reference log odds to zero?
:::
::: solution
The reference odds are one third, with log odds $-\log3$. An advantage of $\log3$ cancels that term.
:::
:::

::: exercise {#try-kl-8 level=3}
Show why comparing reduced objective values across two different penalty weights can mislead.
::: solution
Each weight defines a different price for divergence. A larger numerical objective under a smaller penalty may reflect only cheaper departures. Compare both policies under a single declared objective and report expected reward, divergence and independent quality separately.
:::
:::
