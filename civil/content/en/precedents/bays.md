You have drawn a hall six squares long and three squares wide. A supplier asks for the number of roof panels. A second asks for the number of columns. The tempting answer to both is eighteen. A quick pencil count should make you suspicious.

:::history
The [Great Exhibition of 1851](https://www.vam.ac.uk/articles/the-great-exhibition-of-1851/) in London occupied Joseph Paxton’s Crystal Palace. Repetition in the iron and glass enclosure made large-scale assembly possible. The grid here isolates one counting problem. Real panels, frames and columns can follow different modules.
:::

## Name the object being counted

:::definition Bay and module
A **bay** is an interval between adjacent lines of support. A **module** is a unit of coordination used to set dimensions. In our square teaching grid each bay measures one module in both plan directions.
:::

:::definition Node
A **node** is a meeting point of grid lines. Our idealisation places one column at every node, including corners. A drawing without that assumption would require an explicit support layout.
:::

:::example One row first
Sketch six adjacent bays in a single line and place a mark at every boundary. How many marks?
:::solution
Start with a mark and add one after each bay. The result is seven marks. The left and right edges of neighbouring bays coincide at their shared boundary.
:::
:::

:::theorem Cells and intersections
A complete rectangular array of $m$ by $n$ bays contains $mn$ cells and $(m+1)(n+1)$ nodes.
:::

:::proof
There are $m+1$ boundary lines in one direction and $n+1$ in the other. Choose exactly one of each to locate a unique node. Choosing one interval in each direction instead locates a unique cell.
:::

:::widget bays
rows: 3
cols: 6
pitch: 4
caption: Starting at six by three, add one column of bays. Compare the increase in panels with the increase in posts. Change the grid step last and see what remains unchanged.
:::

:::example Answer the suppliers
How many panels and posts appear in the original six by three arrangement?
:::solution
One panel per bay gives $6\times3=18$. Posts lie at the seven by four intersections, giving 28. That count includes ten interior posts, from $5\times2$.
:::
:::

## Which number affects the room?

Interior posts take positions in the floor available for displays. Perimeter posts may coincide with the enclosing wall. Two halls of the same area can give very different sightlines. Mark the interior posts on a circulation sketch before deciding where the public entrance should go.

:::example Another arrangement
Compare six by three bays with nine by two, both on a 4 m module.
:::solution
Both cover $18\times16=288$ m². The second needs $10\times3=30$ posts with eight interior posts. It has fewer internal interruptions but only 8 m of overall width, compared with 12 m.
:::
:::

:::quiz
A builder doubles the module without changing either bay count. Which quantity is unchanged?
- [x] Number of intersections
- [ ] Total length of framing lines
- [ ] Floor area
:::solution
The grid has the same connectivity. Each length doubles and each area quadruples.
:::
:::

:::example Count the grid beams
Assume a beam connects every pair of neighbouring posts along the grid. How many segments in the original hall?
:::solution
Four lines contain six segments along the length. Seven transverse lines contain three each. Thus $4(6)+7(3)=45$ segments. With 4 m centres that is 180 m of centreline length.
:::
:::

:::warning Panel joints are a separate drawing
The diagonal marks in the figure identify repeated cells. They make no claim about the bracing or the number of glass panes. A supplier needs an actual component schedule.
:::

[[loads/strip]] asks how a floor shares weight between neighbouring supports. [[rooms/sight]] returns to the space a visitor can actually see.

:::summary
- Count intervals for panels and intersections for posts.
- Shared boundaries occur once.
- Changing the module changes area even with fixed counts.
- Interior obstacles matter to a room layout.
:::

## Exercises

:::exercise Panels {level=1 check="20"}
One panel per cell covers four rows of five. How many panels?
:::solution
Multiply four rows by five cells each to get 20.
:::
:::

:::exercise Posts {level=1 check="30"}
How many posts at all nodes of that four-by-five grid?
:::solution
Five boundary lines cross six, giving 30 intersections.
:::
:::

:::exercise Interior nodes {level=1 check="12"}
How many interior nodes are in four by five bays?
:::solution
Remove the two outside lines in each direction. There are $3\times4=12$ interior intersections.
:::
:::

:::exercise Area {level=2 check="320"}
A four-by-five grid uses square bays of side 4 m. Find floor area in square metres.
:::solution
Each cell has area 16 m². Multiply by 20 to obtain 320 m².
:::
:::

:::exercise Segments {level=2 check="49"}
Find the number of grid beam segments for four by five bays.
:::solution
Count $5(5)+6(4)=49$ segments in the two directions together.
:::
:::

:::exercise An extra row {level=2}
Add a complete row to four rows of five bays. Give the increases in panels and posts.
:::solution
Five new panels fit between the existing edge and a new line of six posts. The old edge is shared.
:::
:::

:::exercise A perimeter formula {level=3}
For $m,n\ge1$, show that there are $2m+2n$ perimeter nodes.
:::hint
An array one bay wide has zero interior nodes.
:::
:::solution
Subtract interior nodes $(m-1)(n-1)$ from all nodes $(m+1)(n+1)$. The products and constants cancel, leaving $2m+2n$.
:::
:::

:::exercise Choose proportions {level=3}
Find the rectangular arrangement of 24 square bays with the fewest posts at all nodes. Show why it wins.
:::hint
List factor pairs of 24.
:::
:::solution
The possible pairs up to rotation are $1,24$ and $2,12$ and $3,8$ and $4,6$. The corresponding post counts are 50, 39, 36 and 35. Four by six wins.
:::
:::
