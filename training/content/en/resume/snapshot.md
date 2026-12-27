A run resumes at step twelve. Its first evaluation exactly reproduces the logged loss. One optimizer update later its predictions have moved away from a reference run. How can the loaded network be identical and still diverge immediately? The evaluation inspected the weights but never used the momentum saved alongside them.

Write down the transition you expect a restart to reproduce. Given the state after $k$ accepted updates and the next batch, it should compute update $k+1$ under the same rules. We will concentrate on boundaries where all gradient accumulation for the previous step is complete and gradients have been cleared.

## Name the state that drives the next update {#section-1}

::: definition Checkpoint boundary {#snapshot-1}
A **checkpoint** is a saved description of a training state at a declared logical boundary. Besides learned tensors it may need optimizer moments, schedule progress, precision scaling state, random generator positions, a data cursor and any stored input transformations. Include the run configuration needed to interpret those fields.
:::

::: example Compare two momentum states {#ex-snapshot-1}
At the same weight $w=2$, the next gradient is 0.4. A momentum rule uses $v'=0.9v+g$ and $w'=w-0.1v'$. Compare the next weight for saved velocities 0.7 and zero.
::: solution
The first velocity becomes 1.03 and the second 0.4. The weights become 1.897 and 1.96. Evaluating the original weight could never have detected this difference of 0.063 in the next result.
:::
:::

::: definition Consistent version {#snapshot-2}
For a single optimizer in our example, attach the same completed-update index to the weights, moment arrays and scheduler state. Data progress has its own units. We assume exactly one batch consumed per accepted update in the diagram, making the consumed count numerically equal to the update index.
:::

::: example Spot the inconsistent row {#ex-snapshot-2}
The lab shows weights at twelve, moments at eleven, schedule at twelve and a read cursor at fourteen. Which discrepancy proves that the requested state version is missing?
::: solution
The moments are a full update behind the weights. The read cursor can legitimately be two batches ahead because of prefetching. To reuse that cursor the restart must also restore the buffered batches, or independently reconstruct the next input from the consumed position.
:::
:::

## Test the transition {#section-2}

::: theorem Sufficient state for deterministic replay {#snapshot-3}
Suppose the next-step function $F$ is deterministic in its complete input, including random draws represented by generator state. Starting with identical states and following identical input and execution rules yields identical future states in that environment.
:::

$$
\begin{gathered}S_{k+1}=F(S_k,B_k),\\[3pt] B_k=\operatorname{next}(D_k).\end{gathered}
$$

::: proof
Equality at the save boundary gives the induction base. Equal data states $D_k$ yield the same next batch $B_k$. Applying the same deterministic transition gives equal states after one more step, including updated generator positions. Repeat. A forgotten counter or an execution order outside the stated conditions breaks a premise of this argument.
:::

::: widget snapshot
step: 12
lag: 1
data: 2
caption: Set State lag to zero and leave Prefetch lead at two. Check the state verdict and the number of pending batches separately. Increase Latest update by one while holding both offsets fixed. Predict which values advance and which differences remain unchanged.
:::

::: example Restore the correct learning rate {#ex-snapshot-3}
A schedule uses rate 0.1 for updates one through twelve and 0.01 thereafter. Which rate belongs to the first update after loading a completed-step count of twelve?
::: solution
The next update is thirteen and must use 0.01. Restarting the schedule at update twelve would use ten times the intended rate for one transition. Record whether a saved counter names the last finished or next pending action.
:::
:::

::: application Perform a one-update test in Python
Serialize a scalar momentum state to JSON, restore it and advance both the uninterrupted and restarted states with the same gradient. Then silently zero the velocity. This makes a negative control for a test that would otherwise always appear to work.
:::

```python
import json
def advance(state, g):
    k = state["completed"] + 1
    eta = 0.1 if k <= 12 else 0.01
    v = 0.9*state["v"] + g
    return dict(completed=k, w=state["w"]-eta*v, v=v)
s0 = dict(completed=12, w=2., v=0.7)
restored = json.loads(json.dumps(s0))
target = advance(s0, 0.4)
assert target == advance(restored, 0.4)
restored["v"] = 0.
wrong = advance(restored, 0.4)
assert wrong["w"] != target["w"]
print(target, wrong)
```

Both paths now use the scheduled rate of 0.01. The next weights are 1.9897 and 1.996. The smaller difference than in the opening example comes from the deliberate rate change. It is still evidence that the training state differs.

## Publish a recoverable boundary {#section-3}

::: example Coordinate a sharded write {#ex-snapshot-4}
Three of four ranks finish writing version twelve. The fourth still has its version eleven shard. What should the recovery menu offer?
::: solution
Keep the last complete version available. Stage new files under the new version, list the expected owners and shapes in a manifest, validate their completion and publish the new version only when all expected parts are present. Mixing the old fourth shard with new files silently changes the update.
:::
:::

::: warning
Asynchronous saving requires a stable view of the arrays until the writer has copied them. Holding a reference to mutable weights while training proceeds may capture values from different updates. Test the actual write, reload and next transition using the same storage and worker arrangement planned for the run.
:::

::: history Beyond a model file
The general checkpoint example in [Saving and Loading Models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) includes optimizer information. Compare this with the failure scenarios in the 2023 work [Fast failure recovery with in-memory checkpoints](https://www.cs.rice.edu/~eugeneng/papers/SOSP23.pdf). Making a consistent snapshot and making that snapshot survive the intended failure are separate checks.
:::

::: quiz
Which test is most sensitive to a missing saved momentum buffer?

- [ ] A prediction with unchanged weights
- [ ] A comparison of file names
- [x] One matched update with a known nonzero previous velocity
::: solution
The optimizer uses the velocity in the transition, while an ordinary forward evaluation does not read it.
:::
:::

::: summary
- Define the completed-step boundary.
- Keep tensor versions consistent.
- Handle prefetch separately from consumption.
- Test the next update after an actual reload.
:::

## Exercises {#exercises}

::: exercise {#try-snapshot-1 level=1 check="11"}
With update twelve and lag one, find the moment version.
::: solution
Twelve minus one is eleven.
:::
:::

::: exercise {#try-snapshot-2 level=1 check="14"}
With two batches prefetched after twelve consumed, find the read cursor.
::: solution
Twelve plus two is fourteen.
:::
:::

::: exercise {#try-snapshot-3 level=1 check="13"}
Which update follows a completed count of twelve?
::: solution
Advance by one to thirteen.
:::
:::

::: exercise {#try-snapshot-4 level=2 check="103/100"}
Compute the new velocity from 0.7, coefficient 0.9 and gradient 0.4.
::: solution
Add 0.4 to 0.63, giving 1.03.
:::
:::

::: exercise {#try-snapshot-5 level=2 check="19897/10000"}
At rate 0.01 what weight follows 2 with that velocity?
::: solution
Subtract $0.01\times1.03$ from two to get 1.9897.
:::
:::

::: exercise {#try-snapshot-6 level=2}
When might a completed update count differ from the consumed batch count?
::: solution
Accumulation can combine several batches into one update. A skipped nonfinite update may consume input without applying any parameter change.
:::
:::

::: exercise {#try-snapshot-7 level=3}
What state would a mid-accumulation save require beyond an ordinary boundary save?
::: hint
Consider how the final gradient is formed.
:::
::: solution
Keep partial gradients, accumulated denominator and microbatch position, together with any scaling state and the exact next input. Otherwise restart at the previous clean boundary and replay the whole accumulation window.
:::
:::

::: exercise {#try-snapshot-8 level=3}
Why keep an older complete version when writing a newer checkpoint?
::: solution
A write can be interrupted after only some files are ready. Retaining an independently readable complete version gives recovery a consistent choice until the new version has been validated.
:::
:::
