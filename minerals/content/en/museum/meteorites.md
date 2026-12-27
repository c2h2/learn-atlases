A visitor sends a photograph of a dark stone beside a railway embankment. The image shows a smooth black patch, several conspicuous cavities and a rusty margin. The accompanying note calls the patch a fusion crust. A museum volunteer marks the enquiry for review. What does that mark actually tell the visitor about the identity of the stone?

Begin with the description. A thin melted surface can form during atmospheric entry and change during later exposure on Earth. A photograph of a dark coating leaves open iron oxide staining, industrial material such as slag and several natural rocks. Abundant rounded cavities invite comparison with vesicular volcanic rock and slag. A rusty margin alone carries little information about where a metallic phase originated.

Keep observations separate from the proposed origin. The following exercise asks what a screening mark can mean across a population of enquiries. Every rate and count is invented for arithmetic. The exercise neither gives a real museum's statistics nor attempts to classify a submitted stone.

## Count from both directions

:::definition Base rate
The **base rate** $b$ is the fraction of true meteorites among the submitted records before screening. A batch from a documented recovery programme could differ markedly from an open call for unusual stones. The population under discussion has to be specified.
:::

:::definition True referral rate
The **true referral rate** $t$ is the fraction of actual meteorites marked for review. Its denominator includes all meteorites in the exercise, including any that the screen missed. The simulated reference classifications let us see both outcomes.
:::

:::definition False referral rate
The **false referral rate** $f$ is the fraction of other objects that also receive the mark. With many more terrestrial objects than meteorites, a small rate in this group may account for most of the work sent for review.
:::

:::theorem The fraction of referrals that are meteorites
When referrals exist, their true meteorite fraction equals $bt/[bt+(1-b)f]$.
:::

:::proof
In a population of size $N$, the true referrals number $Nbt$. There are $N(1-b)$ other objects, producing $N(1-b)f$ false referrals. Divide the true count by their combined total and cancel $N$. This changes the denominator from the meteorite row to the referral column.
:::

:::example A busy review queue
Use 10,000 records with 1% meteorites, 90% true referral rate and 5% false referral rate. How many go forward?
:::solution
Of 100 meteorites, 90 go forward. Of 9,900 others, 495 do too. The queue contains 585 records. Only about 15.38% of that queue are meteorites.
:::
:::

:::widget meteorites
title: A meteorite enquiry
prior: 1
recall: 90
falsepos: 5
caption: Read across each row to check the two referral rates. Then read down the coloured column and compare its composition with the bar. Raise the meteorite share to 10% without changing either rate. Return to 1% and lower the false referral rate to 1%.
:::

## The population matters

The referral column describes the workload of a specialist who receives flagged records. The meteorite row answers a different practical question for the person responsible for missed discoveries. In an evaluation report, label each percentage with the group from which it was calculated. Even two percentages computed from the same numerator can tell very different stories when one uses all genuine objects and the other uses all referrals.

:::example A selected batch
Raise the base rate to 10%. Does the same screening rule still send mostly other objects?
:::solution
Now 900 meteorites and 450 other objects go forward. Meteorites account for two thirds of the 1,350 referrals. A change in the population alone reverses the majority.
:::
:::

:::quiz
In the original batch what does the figure 90% describe?
- [ ] The share of meteorites among referrals
- [ ] The share of all records referred
- [x] The share of meteorites referred among all meteorites
:::solution
Its denominator is the row total of 100 meteorites. The referral column contains 585 objects.
:::
:::

:::example Fewer terrestrial referrals
With the original base rate and true referral rate, set false referrals to 1%. Does the true fraction pass half?
:::solution
There are 99 other objects and 90 meteorites among 189 referrals. The true share rises to 47.62%. Other objects still form a small majority.
:::
:::

:::example The hidden misses
A volunteer reports that 90 of 585 referrals are meteorites. Can that report alone establish the true referral rate?
:::solution
The number of meteorites passed over is missing. The complete simulation supplies ten such records, yielding 90 out of 100. Reviewing referrals alone leaves the denominator unknown.
:::
:::

:::warning From a group to one case
A group fraction is conditional on the population and the rule. It does not incorporate the visitor’s individual observations separately. Document the photograph, scale and reported context. Leave classification open pending specialist evidence.
:::

:::history Photographs in context
The [Washington University collection of fusion crust examples](https://sites.wustl.edu/meteoritesite/items/meteorite-fusion-crust/) shows how appearance changes with preservation. Compare those examples with the [USGS discussion of terrestrial lookalikes](https://www.usgs.gov/faqs/i-think-i-found-a-meteorite-how-can-i-tell-sure).
:::

:::summary
- Separate coating and origin.
- Specify the submitted population.
- Read rates with their denominators.
- Count missed as well as referred objects.
:::

## Exercises

:::exercise Base count {level=1 check="200"}
At 2% of 10,000, how many meteorites are present?
:::solution
Multiply 10,000 by 0.02 to get 200.
:::
:::

:::exercise First misses {level=1 check="10"}
At the defaults, how many meteorites are passed over?
:::solution
Of 100 meteorites, 90 go forward and ten are missed.
:::
:::

:::exercise Neutral wording {level=1}
Rewrite “fusion crust” as an observation from the opening photograph.
:::solution
A smooth dark patch is visible. Its thickness and origin have yet to be established.
:::
:::

:::exercise Other objects {level=2 check="490"}
At 2% meteorites and 5% false referral rate, how many other objects go forward?
:::solution
Take 5% of 9,800. This gives 490.
:::
:::

:::exercise A perfect column {level=2 check="100"}
With zero false referrals and some true ones, what percentage of referrals are meteorites?
:::solution
All referrals are true in this model, giving 100%. Some meteorites could still be missed.
:::
:::

:::exercise Cavities {level=2}
Why might abundant bubbles prompt a second interpretation?
:::solution
Gas can leave cavities in slag and volcanic material. A dark surface surrounding holes fits terrestrial alternatives.
:::
:::

:::exercise Break even {level=3}
At 1% prevalence and 90% true referral rate, how low must the false referral rate be for at least half of referrals to be true?
:::hint
Set the two referral counts equal.
:::
:::solution
At most 90 of 9,900 others may be referred. The limiting rate is about 0.9091%. The slider's nearest qualifying whole percentage is zero.
:::
:::

:::exercise Biased follow-up {level=3}
How could a museum estimate misses without examining every passed-over record?
:::hint
Identify which column lacks reference labels.
:::
:::solution
Draw a representative random sample of passed-over records for independent classification. Scale the observed fraction to the group size, report sampling uncertainty and consider whether missing evidence prevents classification.
:::
:::
