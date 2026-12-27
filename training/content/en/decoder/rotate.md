A key sits at position three and a query at position seven. Move both ten tokens to the right. Their absolute positions change, yet their separation is still four. Can a dot product respond to that distance while remaining unchanged under the common move? Start with two arrows on a circle and rotate each by an angle determined by its own position.

The exercise isolates one pair of features. We will first use equal horizontal unit vectors, then allow arbitrary contents. The diagram draws arrows of slightly different lengths to keep them visible when they coincide. Its reported dot product uses unit vectors for both.

## Turn position into phase {#section-1}

::: definition Rotary feature pair {#rotate-1}
Split compatible query and key channels into pairs. For a single pair and an angular step $\theta$ radians per token, the **rotary position** operation multiplies the feature at index $m$ by the rotation matrix $R(m\theta)$. Different pairs may use different angular steps. Treat vectors as columns here.
:::

$$
R(\phi)=\begin{pmatrix}\cos\phi&-\sin\phi\\ \sin\phi&\cos\phi\end{pmatrix}.
$$

::: example Rotate a basis vector {#ex-rotate-1}
The base vector is $(1,0)$. Find the key and query directions for a step of 15 degrees, positions three and seven.
::: solution
The key rotates by 45 degrees, giving $(\cos45^\circ,\sin45^\circ)$. The query rotates by 105 degrees. Their angular separation is 60 degrees, so their unit-vector dot product is $\cos60^\circ=0.5$.
:::
:::

::: definition Relative offset {#rotate-2}
Write $m$ for the query index and $n$ for the key index. We call $g=m-n$ the **relative offset**. In a left-to-right attention row this gap is nonnegative for a visible key. Rotation itself imposes no visibility constraint. A separate mask enforces the allowed direction.
:::

## Derive the common-shift identity {#section-2}

::: theorem Relative phase in a dot product {#rotate-3}
For fixed unrotated vectors $q$ and $k$, applying the same frequency to both makes their rotated dot product depend on the indices only through their difference. A common shift of all positions preserves that contribution to the attention score.
:::

$$
(R(m\theta)q)^\top R(n\theta)k=q^\top R((n-m)\theta)k.
$$

::: proof
A rotation is orthogonal, so its transpose rotates by the negative angle. Multiplying two rotations adds their angles. Moving the query rotation through the transpose therefore leaves a rotation of $(n-m)\theta$ acting on the key. Adding the same integer to both positions cancels from that angle. Summing over independently rotated pairs preserves the identity.
:::

::: example Take care with the sign {#ex-rotate-2}
The diagram shows $g\theta$ but the formula on the right uses $-g\theta$. Why do the displayed numbers agree?
::: solution
For equal horizontal unit vectors the score reduces to cosine, an even function. For general vectors the sign of a sine term can matter. Keep the order of the query and key rotations consistent when implementing the matrix formula.
:::
:::

::: widget rotate
start: 3
gap: 4
step: 15
caption: At the initial step of 15 degrees and gap 4, move the key from 3 to 13. Track each angle and the fixed dot product. Hold the key still and compare gaps 0, 6, 12 and 24. Which distinct distances produce identical arrows and why?
:::

::: application Check unequal vectors in Python
Rotate a query with two nonzero coordinates and a key pointing in a different direction. Evaluate their dot product directly, compare with the reduced relative rotation and repeat after a common shift. Convert the degree control to radians exactly once.
:::

```python
from math import cos, sin, radians, isclose
def turn(v, angle):
    x, y = v
    c, s = cos(angle), sin(angle)
    return c*x-s*y, s*x+c*y
def dot(u, v):
    return sum(x*y for x,y in zip(u,v))
q, k = (2.,1.), (0.,1.)
theta = radians(15)
for n in (3, 13, 23):
    m = n+4
    direct = dot(turn(q,m*theta), turn(k,n*theta))
    reduced = dot(q, turn(k, (n-m)*theta))
    assert isclose(direct, reduced, abs_tol=1e-12)
    print(n, m, round(direct, 6))
```

These scores exceed one because the query has length $\sqrt5$. Rotation preserves lengths within a pair. It does not force the vectors onto a unit circle. A normalized cosine and a raw attention dot product are different measurements.

## Distances can share a phase {#section-3}

::: example Find a repeated phase {#ex-rotate-3}
At 15 degrees per step, compare gap zero with gap 24. What does this pair reveal about long distances?
::: solution
Twenty-four steps make 360 degrees. This frequency returns the same relative rotation, so the pair alone cannot distinguish those offsets for fixed content. Another pair at a different frequency may contribute different scores.
:::
:::

::: example Break a cached comparison {#ex-rotate-4}
Assume a cached key was already rotated for position three. A new implementation renumbers the whole prefix by ten and rotates only the new query as if it were at 17. Which gap is encoded?
::: solution
The key remains at three in phase, so the encoded gap is fourteen. A consistent shift would have placed the key at thirteen and kept the gap at four. Check the position convention at the cache boundary.
:::
:::

::: warning
The derivation holds the unrotated feature vectors fixed. Adding earlier text can change those vectors through other layers, change the mask and add new competitors in the softmax. The identity alone gives no guarantee of equal predictions on longer contexts or reliable extrapolation beyond training lengths.
:::

::: history Rotating queries and keys (2021)
The RoFormer paper presented rotary position embeddings. Rotations on pairs of components lead to a relative phase in a query–key dot product. See [RoFormer](https://arxiv.org/abs/2104.09864).
:::

::: quiz
Both positions shift forward by five with the same angular step. What stays fixed under the assumptions of the derivation?

- [ ] Each arrow’s absolute angle
- [x] The dot product of the rotated pair
- [ ] The number of terms in an enlarged attention window
::: solution
Both rotations acquire the same additional phase, which cancels in the dot product.
:::
:::

::: summary
- Rotate corresponding query and key pairs at matching frequencies.
- Keep the sign convention explicit.
- Test a shared shift on unequal vectors.
- Check for repeated phases and cached-position mismatches.
:::

## Exercises {#exercises}

::: exercise {#try-rotate-1 level=1 check="4"}
A query at seven attends to a key at three. Find the gap.
::: solution
Subtract three from seven to obtain four.
:::
:::

::: exercise {#try-rotate-2 level=1 check="60"}
Find the relative angle in degrees at gap four and step fifteen.
::: solution
Multiply four by fifteen to get sixty.
:::
:::

::: exercise {#try-rotate-3 level=1 check="1/2"}
What is the dot product of the lab’s unit vectors at a separation of sixty degrees?
::: solution
The cosine of sixty degrees equals 0.5.
:::
:::

::: exercise {#try-rotate-4 level=2 check="24"}
At 15 degrees per token, how many steps make one full revolution?
::: solution
Divide 360 by fifteen to obtain 24.
:::
:::

::: exercise {#try-rotate-5 level=2 check="-1"}
At step fifteen and gap twelve, find the unit-vector dot product.
::: solution
The relative angle is 180 degrees, whose cosine is $-1$.
:::
:::

::: exercise {#try-rotate-6 level=2}
Why use an unequal pair to test the sign convention?
::: solution
Two equal horizontal vectors hide the sign of the angle through cosine symmetry. Unequal directions can introduce a sine term that changes sign.
:::
:::

::: exercise {#try-rotate-7 level=3}
Prove that the length of a rotated pair is preserved.
::: hint
Expand its squared norm using a transpose.
:::
::: solution
For an orthogonal rotation, $\lVert Rq\rVert^2=q^\top R^\top Rq=q^\top q$. Taking square roots yields the original length.
:::
:::

::: exercise {#try-rotate-8 level=3}
Give a condition under which a common shift can alter the phase inside a pair.
::: solution
If the query and key use different angular frequencies, their extra rotations under the same shift differ. The remaining phase is proportional to the shift times the frequency difference.
:::
:::
