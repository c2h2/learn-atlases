An image of a narrow white strip on a dark board has dust and fine scratches. You suppress all spatial frequencies above a threshold. The scratches fade, yet several faint white lines now follow each edge of the strip. These echoes appear even in a noiseless calculation. Reconstructing a simple rectangular pulse one harmonic at a time reveals the origin of the extra lines.

## Constructing a square pulse

:::definition Periodic rectangular pulse
On one period $0\le t<1$, take $s(t)=1$ for $1/4<t<3/4$ and zero elsewhere. Repeat this pattern along the row. The pulse is even about the centre $t=1/2$. Its average is one half. Changing the value at an isolated jump does not change its continuous Fourier coefficients.
:::

:::definition Harmonic cutoff
The $k$th **harmonic** makes $k$ complete cycles per period. A **hard cutoff** at $K$ keeps the coefficients up to order $K$ unchanged and sets the higher ones to zero. A tapered window gradually reduces coefficients near the cutoff. The two choices give different shapes near the edges.
:::

:::theorem The pulse contains only odd cosine harmonics above DC
In the centred coordinate $x=t-1/2$, the coefficient of $\cos(2\pi kx)$ for integer $k\ge1$ is $a_k=2\sin(\pi k/2)/(\pi k)$. Even orders vanish.
:::

:::proof
Each cosine has squared integral one half over the unit period. To project the pulse onto it, double the integral over the bright interval $-1/4<x<1/4$. An antiderivative is $\sin(2\pi kx)/(2\pi k)$. Evaluating the endpoints and doubling gives the formula. Every sine projection vanishes by odd symmetry, and $\sin(\pi k/2)$ is zero whenever $k$ is even.
:::

:::example Reconstructing from one wave
Retain just DC and the first harmonic. What values occur at the pulse centre and the middle of the dark interval?
:::solution
At $t=1/2$ the cosine is one, giving $0.5+2/\pi\approx1.137$. At $t=0$ the cosine is −1, giving about −0.137. One sinusoid already overshoots both original levels.
:::
:::

:::example Checking the jump
Evaluate any odd-order truncated series at $t=1/4$.
:::solution
Here $x=-1/4$, so every retained odd cosine evaluates to $\cos(-\pi k/2)=0$. The value is exactly the constant term 0.5. Changing the height of any retained harmonic leaves this particular sample fixed.
:::
:::

## Two ways of spending a frequency budget

:::widget ringing
title: Truncation and ringing
cut: 9
taper: 0
caption: The top strips clip the reconstruction for display. The lower curve retains the excursions. Compare hard cutoffs at 9 and 31. Track the largest overshoot and the reading one hundredth of a period inside the rising edge. At 31 enable tapering and compare that edge reading again.
:::

As the hard cutoff rises, the ripples crowd closer to the jump. Values at a fixed positive distance from a jump can approach the true level while the maximum excursion over all positions stays appreciable. The location of that maximum moves. This distinction between pointwise improvement and a worst error taken over the whole row is central to the Gibbs phenomenon.

The tapered reconstruction multiplies each retained coefficient by $w_k=(1+\cos(\pi k/(K+1)))/2$. The weights approach zero smoothly and preserve the constant term. Near a jump, the weakened upper harmonics cannot build as steep a transition. In exchange, the broad bright and dark bands have less pronounced oscillation. The formula specifies the exact window used here so the plotted comparison can be reproduced.

:::example A taper at the top of the band
At cutoff nine, what weight is applied to the ninth harmonic? Compare the first harmonic.
:::solution
Using $\cos(9\pi/10)\approx-0.9511$ gives $w_9\approx0.0245$. The first harmonic has weight about 0.9755. Most of the broad variation survives while the fastest retained wave is strongly attenuated.
:::
:::

:::example Converting normalised overshoot to codes
The hard cutoff at nine has a sampled peak about 9.12 percent above a unit step. Estimate the peak when the dark and bright plateaux are 40 and 210.
:::solution
The step height is 170. The excursion is about $0.0912(170)=15.50$. Add it to 210 to obtain 225.50. A visible halo remains even though a byte display need not clip this peak.
:::
:::

To isolate the cutoff effect, compare both windows on the same input and display scale. Renormalising each output independently can hide changes in the plateau height and exaggerate the apparent improvement.

:::warning Reading maxima from sampled curves
The lab evaluates 801 equally spaced points including both ends of one period. The largest sampled value can miss the exact continuous extremum. A real finite DFT also depends on how the input was sampled and whether its boundaries join. A ring at the image border may originate in the assumed periodic extension.
:::

:::history Oscillation near a jump
Henry Wilbraham analysed this behaviour in 1848, before the later discussion associated with Josiah Willard Gibbs. [Brown University’s Fourier notes](https://www.cfm.brown.edu/people/dobrush/am34/Mathematica/ch5/gibbs.html) trace the history and illustrate the limiting oscillation.
:::

:::quiz
Increase a hard cutoff from nine to ten. How does this particular pulse reconstruction change?
- [ ] A new oscillation always appears
- [x] It stays identical
- [ ] The mean doubles
:::solution
The tenth cosine coefficient is zero. This conclusion assumes the previously retained weights are unchanged.
:::
:::

## Where this leads

A smoother spectral decision also helps with inversion in [[frequency/restore]].

:::summary
- Odd cosine orders reconstruct the centred half-width pulse.
- The largest ripple can move towards a boundary as resolution improves.
- A taper reduces ringing at the expense of transition width.
:::

## Exercises

:::exercise {level=1 check="5"}
How many nonzero harmonics above DC remain through order nine?
:::solution
The odd orders are 1, 3, 5, 7 and 9, giving five.
:::
:::

:::exercise {level=1 check="0.5"}
What is the mean over a period after any of the lab truncations?
:::solution
The constant remains 0.5 and every retained cosine averages to zero.
:::
:::

:::exercise {level=1 check="0"}
Give $a_6$ for this centred pulse.
:::solution
The sine factor is $\sin(3\pi)=0$.
:::
:::

:::exercise {level=2}
Determine the sign and value of $a_3$.
:::solution
Since $\sin(3\pi/2)=-1$, the coefficient is $-2/(3\pi)\approx-0.2122$.
:::
:::

:::exercise {level=2}
At cutoff nine find the taper weight for order five.
:::solution
The angle is $\pi/2$, giving weight one half.
:::
:::

:::exercise {level=2}
Why can the preview hide overshoot on the white plateau?
:::solution
The display maps every value at or above one to the same white. The plotted curve keeps the original values and exposes the excess.
:::
:::

:::exercise {level=3}
At the pulse centre, find the hard-cutoff reconstruction through harmonic three and compare it to harmonic one alone.
:::hint
Evaluate both cosines at $x=0$.
:::
:::solution
All centred cosines equal one there. The result is $1/2+2/\pi-2/(3\pi)\approx0.9244$, below one. With only the first harmonic it was 1.1366. The error at a fixed point can change sign.
:::
:::

:::exercise {level=3}
Replace the bright width by $a$ periods, keeping it centred and of height one. Derive the new DC value and cosine coefficients.
:::hint
Change only the integration limits in the derivation.
:::
:::solution
The mean equals its occupied fraction $a$. Doubling the cosine integral from $-a/2$ to $a/2$ gives $2\sin(\pi ka)/(\pi k)$. Even orders need no longer vanish.
:::
:::
