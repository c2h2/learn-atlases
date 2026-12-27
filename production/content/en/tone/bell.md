A recorded object rings sharply after every strike. The pitch of the ring stays fixed while its level changes from hit to hit. Cutting a broad region softens the ring and removes the character of the strike. To explore a narrower correction, set the centre, choose the depth and find the range of neighbouring frequencies that will share the change.

## Describe the correction with three controls

:::definition Bell cut {#def-bell}
A **bell cut** reduces level most strongly at a selected centre frequency $c$ and gradually returns toward zero gain on either side. Depth $D$ is entered here as a positive number of decibels to remove. A depth of six therefore puts the centre at −6 dB. Sounds well outside the band still receive a small change.
:::

:::definition Half-depth width and Q {#def-width}
Measure the **width** $W$ between two frequencies where the reduction in dB reaches half the centre depth. In our curve the **quality factor** is $Q=c/W$. Higher Q narrows the affected range at a fixed centre. Check the definition of bandwidth in the specific equaliser you use.
:::

:::example Plan a 500 Hz width
A resonance is close to 1000 Hz and you want an initial width of 500 Hz. Which Q should you enter and where is half depth for a 6 dB cut?
:::solution
Divide 1000 by 500 for Q of two. Half the cut in decibels is −3 dB. The two points with that gain are separated by 500 Hz. Their individual distances from the centre in hertz are unequal.
:::
:::

:::theorem Find both edges {#the-edges}
The lab draws $G(f)=-D/[1+Q^2(f/c-c/f)^2]$ in dB. Let $d=1/(2Q)$ and $s=\sqrt{1+d^2}$. The lower and upper half-depth frequencies are $c(s-d)$ and $c(s+d)$. Their geometric mean equals the centre.
:::

:::proof
At half depth the denominator is two. With $u=f/c$, this requires $u-1/u$ to equal either $1/Q$ or $-1/Q$. Solve the two quadratics for positive $u$ to obtain $s+d$ and $s-d$. Their product is $s^2-d^2=1$ and their difference is $2d=1/Q$. Multiplying by $c$ gives width $c/Q$.
:::

:::widget bell
title: Set the width of a corrective bell
centre: 1000
depth: 6
q: 2
caption: Use Compare at 1000 Hz, depth six and Q two. Double Q, watching the purple edge markers move toward orange. Restore Q and double depth instead. Which readouts remain unchanged? At low volume compare the three-tone audition, keeping the centre fixed while varying Q.
:::

:::example Locate the true midpoint
Does the 500 Hz band at 1000 Hz extend from 750 to 1250 Hz?
:::solution
The displayed edges are about 780.8 and 1280.8 Hz. Their difference is 500 Hz, and the square root of their product is 1000 Hz. Equal ratios on either side of the centre occupy equal distances on the logarithmic ruler.
:::
:::

## Protect the neighbouring tone

:::example Tighten the cut
A useful component sits at 750 Hz. Compare the effect of Q two and Q four with a 6 dB cut at 1000 Hz.
:::solution
The model predicts about −2.54 dB at Q two and −0.93 dB at Q four. The centre stays at −6 dB while the half-depth width shrinks from 500 to 250 Hz. Try the narrower version if the useful component needs to stay within 1 dB.
:::
:::

:::example Move the centre without changing Q
A second ring appears at 2000 Hz. Can the original Q of two preserve a 500 Hz width there?
:::solution
At 2000 Hz the same Q gives 1000 Hz width. Use Q four to recover 500 Hz. Decide whether a fixed width in hertz suits both rings by checking the surrounding components independently.
:::
:::

:::intuition Find a correction you can defend
Loop a strike and its full decay, including a little silence before the next event. Mark the strongest persistent line after the attack, then check its frequency on several more strikes. Start with a modest cut there. Narrow it until the unwanted ring becomes obvious again and widen it slightly. Compare a stronger narrow version with a gentler wide one. Listen to the leading edge first and then the decay in context. If the ring only occurs on a few events, automate the cut or edit those events independently. Keep the untreated take ready for a bypass check.
:::

:::quiz
What happens to the width when depth doubles and Q and centre remain fixed in this lab?
- [ ] It halves
- [ ] It doubles
- [x] It stays fixed
:::solution
Depth cancels from the equation for the two half-depth frequencies.
:::
:::

:::warning Use this curve as a defined model
The curve is an illustrative magnitude function. Practical equaliser designs can use different Q conventions, phase responses and depth-dependent bandwidths. In the audition the three frequencies follow the centre at ratios of 0.75, one and 1.5. Moving the centre therefore changes the test source too.
:::

:::history Independent controls
George Massenburg’s 1972 AES paper [Parametric Equalization](https://aes.org/publications/elibrary/elibrary-page/?id=16171) records the idea of adjustable parameters for a band of equalisation. Separating the controls makes the difference between width and depth particularly easy to test.
:::

## Where this leads

For a change that continues above its transition frequency, try [[tone/shelf]].

:::summary
- Choose centre, depth and width independently in this model.
- Q equals centre divided by half-depth width.
- Logarithmic symmetry gives unequal distances in hertz.
- Check the attack, decay and nearby components.
:::

## Exercises

:::exercise Width {level=1 check="500"}
Find width in Hz for centre 1000 Hz and Q two.
:::solution
Divide 1000 by two for 500.
:::
:::

:::exercise Q {level=1 check="4"}
A 1600 Hz centre needs 400 Hz width. Find Q.
:::solution
The ratio is four.
:::
:::

:::exercise Half depth {level=1 check="-4"}
An 8 dB cut has what signed gain in dB at its edges?
:::solution
Half of −8 gives −4.
:::
:::

:::exercise Double the centre {level=2 check="1000"}
A 2000 Hz centre uses Q two. Find width in Hz.
:::solution
The width is 2000 divided by two, or 1000 Hz.
:::
:::

:::exercise Paired edge {level=2 check="1250"}
The lower edge is 800 Hz and centre 1000 Hz. Find the upper edge in Hz.
:::solution
Divide the squared centre by 800 to get 1250 Hz.
:::
:::

:::exercise Adjust both controls {level=2}
Double the centre and Q together. What happens to the width?
:::solution
The ratio is unchanged, so width in hertz stays fixed.
:::
:::

:::exercise Recover a setting {level=3}
The half-depth edges are 500 and 2000 Hz. Find centre and Q.
:::hint
Use the product for centre and difference for width.
:::
:::solution
The geometric mean is 1000 Hz and width is 1500 Hz. Q is two thirds, about 0.667. The slider’s discrete steps can only approximate this value.
:::
:::

:::exercise A moving resonance {level=3}
The unwanted line follows the pitch of the part. Why can a narrow fixed cut fail?
:::hint
Track the line across time.
:::
:::solution
The line can leave the correction while useful harmonics move into it. Inspect multiple notes and consider automating the centre or treating individual events before committing a static cut.
:::
:::
