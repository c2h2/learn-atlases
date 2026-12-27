A station and a market entrance are only two blocks apart on the map. Between them lies a river. With a bridge at the north end of the district, the journey takes ten minutes. With another bridge opposite the station, the same entrance is two and a half minutes away. A walking circle drawn around the station would look identical in both cases.

On the lab map number the columns from 0 to 8 going right and rows from 0 to 4 going down. Write a point as (column, row). The station S is at (2, 3) and our entrance at (4, 3). Every street link, including a bridge crossing, measures 100 m. There are no diagonal links.

## Walk the network

:::definition Network distance
The **network distance** between two points is the least length of a permitted path joining them. A missing crossing removes a connection. A destination may be physically close while taking a long route to reach.
:::

:::definition Walking catchment
For a specified speed $v$ and time budget $t$, a **walking catchment** contains all destinations reachable within that time. Here we count junctions, including the origin, reached by paths of length at most $vt$.
:::

:::theorem Expand one layer at a time
With equal link lengths, a junction first reached in layer $k$ of a breadth-first search has shortest distance $100k$ metres.
:::

:::proof
Start by labelling S zero. From all junctions in one layer, label their unvisited neighbours with the next number. Each new label records an actual path with that many links. Any shorter path would already have reached the junction in an earlier layer, since all shorter paths were explored first.
:::

:::example Before crossing the river
At 80 m/min how many complete links fit in five minutes?
:::solution
The budget is $80(5)=400$ m. Divide by 100 m per link to get four links. A 450 m budget would still reach only four full links, although it would allow a partial fifth.
:::
:::

:::widget walk
budget: 5
speed: 80
bridge: 0
caption: Choose five minutes, 80 m/min and no extra bridge. Find the crossing in row 0 between columns 3 and 4. Predict which junction across the river could be reached first. Switch the extra bridge to 1 and find the newly reachable junctions.
:::

## Who gains a connection?

:::example The original market journey
How far is the entrance at (4, 3) using only the northern crossing?
:::solution
Walk three links north, two east across the river and three south. A route must climb to row 0 and return, so eight links are necessary. The distance is 800 m and time $800/80=10$ minutes.
:::
:::

:::example Count the near bank
How many junctions are reachable in four links without the extra bridge?
:::solution
The near bank has four columns of five junctions. Only (0, 0) is more than four links away. The first far-bank junction at (4, 0) needs five links. This leaves 19 reachable junctions including S.
:::
:::

:::quiz
Where does the new bridge first take you on the far bank?
- [ ] (3, 3)
- [x] (4, 3)
- [ ] (4, 0)
:::solution
The crossing joins columns 3 and 4 in row 3. The station is one link west of its near end.
:::
:::

:::example Count the change
Which columns gain reachable junctions at the same four-link budget?
:::solution
The route to (4, 3) now takes two links or 2.5 minutes. Two links remain. Column 4 contributes rows 1 to 4, column 5 rows 2 to 4 and column 6 only row 3. The eight new junctions take the total to 27.
:::
:::

:::warning Count what matters
Junctions stand for potential destinations. Equal counts hide differences in population, opening hours, entrance location and accessibility. The model also assumes a constant speed with no signals or waiting. A particular visitor may face very different travel times.
:::

:::history
In 1959 Edsger Dijkstra described [a shortest path method](https://ir.cwi.nl/pub/9256) for weighted graphs. Different link travel times would make a weighted search useful here. Counting links works because the links have equal costs.
:::

:::summary
- State the origin and the time budget.
- Measure the shortest permitted path.
- Count each junction only once.
- Check who actually uses the destinations gained.
:::

## Exercises

:::exercise A slower pace {level=1 check="300"}
At 60 m/min how many metres can be covered in five minutes?
:::solution
Multiply $60(5)=300$ m.
:::
:::

:::exercise Complete blocks {level=1 check="3"}
With a budget of 350 m, how many full 100 m links can be walked?
:::solution
Three links use 300 m. A fourth would need 400 m.
:::
:::

:::exercise First layer {level=1 check="5"}
How many junctions including S lie at most one link from S?
:::solution
The station has four adjacent junctions. Counting the origin gives five.
:::
:::

:::exercise Reach the other bank {level=2 check="500"}
With the original bridge alone, find the shortest distance to any far-bank junction in metres.
:::solution
Reach (4, 0) by three northward links and two eastward links, totalling 500 m.
:::
:::

:::exercise Saving for the market {level=2 check="7.5"}
At 80 m/min how many minutes does the extra bridge save for the market entrance?
:::solution
The path shortens by 600 m, saving $600/80=7.5$ minutes.
:::
:::

:::exercise The unchanged corner {level=2}
Does a new bridge reduce the distance from S to (0, 0)?
:::solution
No. The existing route needs two links west and three north. This already achieves the minimum displacement in both coordinates. A river crossing would add distance.
:::
:::

:::exercise A tighter budget {level=3}
Use five minutes at 60 m/min. How many junctions does the extra bridge add?
:::hint
Count only first visits on the far bank.
:::
:::solution
The budget is three links. Reach (4, 3) in two, then choose one of (4, 2), (4, 4) or (5, 3). All four are new. The near bank count is unchanged.
:::
:::

:::exercise A longer route is faster {level=3}
Two routes have 3 and 4 links. At 100 m/min the shorter route also incurs a two-minute wait. Which arrives first and what changes in the method?
:::hint
Convert distance to time before adding waiting.
:::
:::solution
The three-link trip takes five minutes while the four-link trip takes four. Use costs in minutes including the wait. A layer count by link number alone loses this information.
:::
:::
