During a storm a tank at the market fills, spills and later shows a little free space. A visitor arriving at the end sees room for another four cubic metres. Can the operator still be right about the overflow? The answer depends on when each parcel of water arrived and left.

Draw a line across the inlet and mark two ways out. A controlled outlet can release a limited volume in ten minutes. Excess water can also leave over the rim. We start empty, ignore all other exchanges and record storage at the end of each interval.

## One step at a time

:::definition Interval inflow
An **interval inflow** $I$ is a volume received during one step. For a constant discharge $Q$ it is $Q\Delta t$. The six inflows here are 3, 9, 15, 12, 6 and 0 cubic metres, each over ten minutes.
:::

:::definition Release and spill
A **release** $R$ is the volume sent through the controlled outlet. A **spill** $O$ is excess water left after the outlet has acted and all storage space has been used. Keep separate running totals for the two exits.
:::

:::theorem A bounded water balance
Given starting storage $S$, capacity $K$ and release allowance $L$, take $R=\min(L,S+I)$. Set $B=S+I-R$, then $O=\max(0,B-K)$ and new storage $S'=\min(K,B)$.
:::

:::proof
Release cannot exceed available water, so $B$ is nonnegative. If $B$ fits, the tank keeps it all. Otherwise the tank keeps $K$ and the rest spills. In either case $B=S'+O$. Substitution gives the balance below.
:::

$$
S+I=R+O+S'
$$

:::example The first ten minutes
The outlet allowance is 4 m³ each step. Can an empty tank release the full amount during the first step?
:::solution
Only 3 m³ arrives. Release is 3 m³ and ending storage is zero. The unused 1 m³ allowance expires at the end of the interval.
:::
:::

## Reconstruct the storm

:::widget storage
capacity: 20
release: 4
step: 4
caption: Choose a 20 m³ tank and a release allowance of 4 m³. Start at interval zero. Advance one bar at a time and write down each end storage. The release and spill counters both accumulate from the start.
:::

:::example Fill without spilling
What is stored after intervals two and three?
:::solution
Step two brings 9 m³ to an empty tank. Releasing 4 leaves 5 m³. Step three adds 15 m³ and releases 4, so the level now represents $5+15-4=16$ m³.
:::
:::

:::example The rim is reached
At which step does water first spill, and how much?
:::solution
Step four starts at 16 m³. Add 12, subtract 4 and obtain 24 m³. The tank keeps 20 and spills 4 m³. Cumulative controlled release is $3+4+4+4=15$ m³.
:::
:::

:::quiz
At the start of step five the tank is full. Six cubic metres enter and four can be released. How much spills during that step?
- [ ] 6 m³
- [x] 2 m³
- [ ] 4 m³
:::solution
The controlled release takes four of the six additional cubic metres. Only two pass over the rim. The cumulative spill is now six.
:::
:::

:::example Close the account
Check all six steps together. How could the last visitor see free space?
:::solution
No new water arrives in step six. A further release leaves 16 m³ in storage. The storm brought 45 m³, of which 23 left through the outlet and 6 spilled. The sum $23+6+16=45$ reconciles the record.
:::
:::

:::warning Timing inside an interval
This ledger gives the outlet its whole allowance before testing for overflow. A short burst near the end of an interval might spill sooner. Real outflow can change with water level and conditions downstream. The exercise cannot establish a design capacity.
:::

:::history
The US EPA’s [Storm Water Management Model](https://www.epa.gov/water-research/storm-water-management-model-swmm), first released in 1971, follows rainfall, runoff and flow in networks. A tank ledger isolates one part of that larger problem.
:::

:::summary
- Convert rates to interval volumes.
- Limit release by the water available.
- Carry end storage to the next interval.
- Check the sum of both exits and remaining water.
:::

## Exercises

:::exercise Clock units {level=1 check="600"}
How many seconds are in one ten-minute step?
:::solution
Each minute has 60 seconds, giving 600 seconds.
:::
:::

:::exercise A steady pipe {level=1 check="3"}
Using [[rain/continuity]], convert 5 L/s for one step to cubic metres.
:::solution
The volume is $5(600)=3000$ litres or 3 m³.
:::
:::

:::exercise An ordinary step {level=1 check="7"}
Start at 6 m³, add 5 and release 4. Capacity is 20. Give ending storage in m³.
:::solution
The result $6+5-4=7$ fits inside the tank.
:::
:::

:::exercise A smaller tank {level=2 check="5"}
Start at 8 m³ in a 10 m³ tank. Add 11 and allow a release of 4. Give spill in m³.
:::solution
After release, $8+11-4=15$ m³ remains. The excess is 5 m³.
:::
:::

:::exercise Close the outlet {level=2 check="25"}
Run the six steps with capacity 20 m³ and zero release. Give total spill in m³.
:::solution
Cumulative inflow reaches 45 m³. The tank retains 20 and spills 25 m³.
:::
:::

:::exercise After the rain {level=2 check="40"}
The default record ends at 16 m³. With no more inflow and the same release allowance, how many additional minutes until empty?
:::solution
Four more steps of 4 m³ each take 40 minutes.
:::
:::

:::exercise Locate the threshold {level=3}
Keep release at 4 m³. Find the least capacity that avoids spill in this six-step model.
:::hint
Try a very large tank first.
:::
:::solution
Without a cap the end storages are 0, 5, 16, 24, 26 and 22 m³. The maximum of 26 m³ occurs at step five. A smaller tank spills by that step at the latest.
:::
:::

:::exercise Same volume, new order {level=3}
For capacity 20 and release 4, replace the six inflows by 15, 12, 9, 6, 3 and 0. Compare total spill with the original storm.
:::hint
Track both exits separately.
:::
:::solution
End storages are 11, 19, 20, 20, 19 and 15 m³. Steps three and four spill 4 and 2 m³. Total spill still equals 6 m³, yet it comes sooner and final storage differs.
:::
:::
