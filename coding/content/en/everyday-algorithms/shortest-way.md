You are at home and want to get to the zoo. There are lots of ways through town: past the park, past the shops, round by the library. Which way passes along the fewest roads? With a small town you might spot it by looking. But a satnav has to answer this question for a whole country, with millions of roads, in less than a second — and a character in a computer game has to find its way round a maze many times a second without bumping into walls.

In this chapter we turn maps into **dots and lines**, and learn a method for finding the shortest way that never misses: start at the beginning and **spread out**, one step at a time, like ripples on a pond. It is the method computers use whenever every step costs the same, and you can do it with a pencil on any map.

You need: paper, a pencil, and some squared paper for mazes.

## Maps as dots and lines {#sec-graphs}

A street map is full of detail: shop names, colours, trees, the shape of each road. To find a route, most of it does not matter. What matters is **which places are joined directly to which**.

::: definition Graph {#def-graph}
A **graph** is a picture made of **dots** and **lines**. Each dot stands for a place, and a line joins two dots when you can go straight from one place to the other. (Computer scientists call the dots *nodes* or *vertices* and the lines *edges*.)
:::

Here is our town as a graph. Leaving out everything except places and roads is called **abstraction** — keeping only what matters for the job.

::: widget graph
nodes: Home@0,4; Park@2,6; Shop@2,2; School@4,4; Pool@4,8; Cafe@4,0; Library@6,3; Zoo@8,6; Farm@7,0
edges: Home-Park; Home-Shop; Park-School; Shop-School; Park-Pool; School-Library; Shop-Cafe; Cafe-Library; Pool-Zoo; Library-Zoo; Library-Farm; Cafe-Farm
algorithm: bfs
start: Home
caption: Our town as a graph. Step through the spreading-out search from Home. The labels d = 1, d = 2, d = 3 show how many roads each place is from Home. Then click the Zoo to see its shortest route. Try starting from a different place.
:::

::: definition Route and its length {#def-route}
A **route** is a list of places, one after another, where each place is joined by a line to the next. Its **length** is the number of lines it uses. The **shortest route** between two places is a route between them with the smallest length.
:::

For example, Home → Park → Pool → Zoo is a route of length 3. Home → Shop → School → Library → Zoo is also a route to the zoo, of length 4. Is there a route of length 2? Home's only neighbours are Park and Shop, and neither of them is joined to the Zoo — so no. The shortest route has length 3.

That reasoning — "where can I get in one step, where in two…" — is exactly the method we want.

## Spreading out {#sec-spreading}

Imagine dropping a stone into a pond at Home. The ripple first reaches the places one road away, then the places two roads away, then three. If we write on each place the moment the ripple arrives, we know how far it is from Home.

::: algorithm Spreading out (breadth-first search) {#alg-bfs}
1. Write **0** on the starting place.
2. Look at every place labelled 0. Write **1** on each of its neighbours that has no number yet.
3. Look at every place labelled 1. Write **2** on each of its neighbours that has no number yet.
4. Keep going — 3, 4, 5… — each time labelling the unlabelled neighbours of the places you numbered last time.
5. Stop when every place you can reach has a number, or as soon as your destination has one.
:::

Computer scientists call this **breadth-first search**, because it explores the whole "breadth" of the map at one distance before going any further. A computer keeps the places waiting to be looked at in a **queue** — first in, first out, like a line at the school canteen — so that the places one road away are always dealt with before the places two roads away.

::: example Spreading out from Home {#ex-spread}
Label every place in the town with its distance from Home.

::: solution
| step | places labelled | how we found them |
|---|---|---|
| 0 | Home: 0 | the start |
| 1 | Park, Shop: 1 | the neighbours of Home |
| 2 | School, Pool, Cafe: 2 | Park's new neighbours are School and Pool; Shop's are School (already labelled) and Cafe |
| 3 | Library, Zoo, Farm: 3 | School's new neighbour is Library; Pool's is Zoo; Cafe's are Library (already labelled) and Farm |

Every place now has a number. The Zoo is 3 roads from Home, and so are the Library and the Farm.
:::
:::

::: theorem The number on each place is its distance {#thm-bfs}
When spreading out is finished, the number written on each place is the length of the shortest route to it from the start.
:::

::: proof
A place gets the number 1 exactly when it is next to the start, so it is one road away and cannot be nearer. A place gets the number 2 when it is next to a place labelled 1 but did not already have a number — so it can be reached in 2 roads, and not in 0 or 1. In the same way, a place gets the number 3 only if it is next to a 2 and could not be reached in fewer than 3 roads, and so on. The ripple reaches every place at the very first moment it is possible.
:::

The number tells us **how far**, but not **which way**. To find the route itself, walk **backwards** from the destination.

::: algorithm Reading the route backwards {#alg-backwards}
1. Start at the destination. Say its number is $k$.
2. Step to any neighbour whose number is $k - 1$. (There is always at least one: that is how the destination got its number.)
3. Keep stepping to a neighbour whose number is one less, until you reach 0 — the start.
4. The places you visited, read in reverse order, are a shortest route.
:::

::: example The way to the Zoo {#ex-zoo}
Use the labels from [[#ex-spread]] to find a shortest route from Home to the Zoo.

::: solution
The Zoo has 3. Its neighbours are Pool (2) and Library (3): step to **Pool**. Pool's neighbours are Park (1) and Zoo (3): step to **Park**. Park's neighbours include Home (0): step to **Home**. Reading backwards: **Home → Park → Pool → Zoo**, 3 roads. Since the only neighbour of the Zoo labelled 2 is Pool, and so on, this is the only shortest route.
:::
:::

::: quiz
After spreading out from Home, the Library has the number 3. What does that tell you?
- [ ] The Library is the third place we visited.
- [x] There is a route from Home to the Library along 3 roads, and none along fewer.
- [ ] There are exactly 3 routes from Home to the Library.
- [ ] The Library is 3 kilometres from Home.
::: solution
The number is the length of the shortest route, counted in roads. It says nothing about kilometres (roads can be long or short) or how many different shortest routes there are. In fact there are three: through Park and School, through Shop and School, and through Shop and Cafe.
:::
:::

## Mazes on squared paper {#sec-mazes}

A maze on squared paper is a graph too: each open square is a dot, and two squares are joined if they are side by side (not diagonally) and neither is a wall. Spreading out works just the same — and it is easiest of all on squared paper, because you can write the numbers straight into the squares.

::: example Spreading through a maze {#ex-maze}
A robot starts in the bottom-left square of a 6 × 5 maze and wants to reach the flag in the top-right corner. Walls are shaded (## below). Spread out from the start and find the length of the shortest route.

::: solution
Write 0 in the start square, 1 in each open square next to it, 2 in the open squares next to a 1, and so on:

```text
 4   5   6   7  ##  [9]
 3  ##  ##   6  ##   8
 2  ##   4   5   6   7
 1  ##   3  ##  ##   8
 0   1   2  ##  10   9
```

The flag square has **9**, so the shortest route takes 9 steps. Walking backwards from 9 along numbers 8, 7, 6, …, 0: up from the flag is not possible (it is the top row), so we go down the right-hand side to the 7, left along row 3 to the 4, down to the 2, and left along the bottom row to the 0. Forwards, the route is: right 2, up 2, right 3, up 2.
:::
:::

The figure shows the same maze. The robot's program goes up the left-hand side first, which looks natural but is not the shortest way.

::: widget gridrobot
cols: 6
rows: 5
start: 1, 5, N
goal: 6, 1
walls: 5,1; 2,2; 3,2; 5,2; 2,3; 2,4; 4,4; 5,4; 4,5
program: forward 4; right; forward 3; right; forward 2; left; forward 2; left; forward 2
editor: true
caption: This program reaches the flag in 13 moves forward. Using the numbers in [[#ex-maze]], clear it and build a program that gets there in only 9 moves forward. (Turning does not count as a move.)
:::

::: warning The first route you find is not always the shortest
When we look at a maze, we tend to grab the first way through that we see and stop. The robot's route up the left-hand side works, but it takes 13 steps instead of 9. Another tempting idea is "always head towards the flag": that can lead straight into a dead end that you have to walk all the way out of. Spreading out does not guess or hope. It checks every place at distance 1 before any place at distance 2, so the first time it reaches the flag, it has reached it by a shortest route.
:::

## When roads have different lengths {#sec-lengths}

Spreading out counts **steps**: every line costs the same. That is exactly right for squares in a maze, moves in a board game, stops on a train line or hops between friends on a message app. But real roads are not all the same length.

::: example Few roads, long way {#ex-lengths}
From the school to the swimming pool there are two ways. One is a single long road around a lake, 5 km. The other goes through the town centre: 1 km to the bakery, then 1 km to the pool. Which route does spreading out choose? Which is really shorter?

::: solution
Spreading out labels the pool **1**, because it is one road from the school; the bakery route uses 2 roads. So spreading out picks the 5 km road. But in kilometres, the bakery route is 1 + 1 = 2 km, much shorter.

When roads have different lengths, the fewest roads is not the same as the shortest distance. Satnavs use a cleverer method that adds up the lengths, invented by Edsger Dijkstra; you will meet it later.
:::
:::

::: application Shortest ways everywhere
- **Games.** A ghost chasing you round a maze game can spread out from your square to find which way to move. Many games use a smarter version that aims towards the target first.
- **Satnavs and map apps** find routes over millions of roads, adding up the lengths or travel times of the roads instead of just counting them.
- **The internet.** Messages travel between computers through many routers, and routers work out good paths through the network in a similar way.
- **Friends of friends.** On a social network, "how many people do I know who know someone who knows…" is a shortest route between dots.
:::

::: history
Shortest routes were studied long before computers, but finding them by machine became important in the 1950s. Breadth-first search was described by Edward F. Moore in 1959 for finding the shortest way through a maze. In 1956 Edsger Dijkstra, a young programmer in Amsterdam, worked out how to find the shortest route when roads have different lengths. He later said he designed it in about twenty minutes, sitting at a café with his fiancée, without pencil and paper. He published it in 1959, and versions of it still help route planners today.
:::

## Try it yourself {#sec-try}

**Your own town.** Draw a graph of places near where you live: home, school, a friend's house, the shop, the park. Join places that are next to each other on your way around. Spread out from home and write the numbers. Which place is furthest away, in steps?

**Maze makers.** On squared paper, draw a 6 × 6 maze for a friend, with a start and an end. Swap mazes. Each of you spreads out, writes the numbers in the squares, and finds the shortest route. Then check: can you find a route that is even shorter? (You should not be able to!)

**Human ripples.** In the playground, mark one person as the start. Everyone who is holding hands with the start (or standing next to them on a chalk grid) says "one!" and steps forward; everyone next to a "one" who has not yet spoken says "two!", and so on.

## Where this leads {#sec-leads}

In [[everyday-algorithms/counting-steps]] we look at how much work methods do as the problem grows. When you are older, [[algorithms-2]] shows breadth-first search and Dijkstra's method as programs, and [[data-structures]] explains the **queue** that breadth-first search uses to keep track of the places waiting to be explored. [[how-the-internet-works]] shows how messages find their way across the network.

::: summary
- A **graph** is made of **dots** (places) and **lines** (direct connections). Keeping only the dots and lines of a map is **abstraction**.
- A **route** is a chain of places joined by lines; its **length** is the number of lines.
- **Spreading out** (breadth-first search) writes 0 on the start, 1 on its neighbours, 2 on their unlabelled neighbours, and so on. Each number is the **shortest distance** from the start.
- To find the route itself, walk **backwards** from the destination, each time to a neighbour whose number is one less.
- The first route you spot, or "always head towards the goal", may not be shortest. Spreading out never misses.
- Spreading out counts steps. When roads have **different lengths**, we need a method that adds them up, such as Dijkstra's.
:::

## Exercises

::: exercise Neighbours {level=1}
In the town graph, which places are exactly one road from the School?

::: solution
The School is joined to **Park**, **Shop** and **Library**, so those three are one road away.
:::
:::

::: exercise How far to the farm? {level=1 check="3"}
Using the numbers from spreading out from Home, how many roads is the shortest route from Home to the Farm? (Enter the number of roads.)

::: solution
The Farm was labelled **3**. A shortest route is Home → Shop → Cafe → Farm.
:::
:::

::: exercise What does the number mean? {level=1}
After spreading out across a maze from the start, a square has 6 written in it. What does that tell you?

::: solution
The robot can reach that square from the start in 6 steps, and there is no way to reach it in fewer than 6.
:::
:::

::: exercise Spreading from the Zoo {level=2}
Spread out from the Zoo instead of Home. Which places get the number 2?

::: solution
0: Zoo. 1: its neighbours Pool and Library. 2: Pool's new neighbour **Park**; Library's new neighbours **School**, **Cafe** and **Farm**. So Park, School, Cafe and Farm are 2 roads from the Zoo. (Home and Shop get 3.)
:::
:::

::: exercise How many shortest routes? {level=2 check="3"}
How many different shortest routes are there from Home to the Library? List them. (Enter the number of routes.)

::: solution
The Library has number 3. Walking backwards, it has two neighbours labelled 2: School and Cafe. School has two neighbours labelled 1 (Park and Shop); Cafe has one (Shop). So the shortest routes are Home → Park → School → Library, Home → Shop → School → Library and Home → Shop → Cafe → Library: **3** routes.
:::
:::

::: exercise A new road {level=2 check="2"}
The town builds a new road from Home straight to the Cafe. Now how many roads is the shortest route from Home to the Farm? (Enter the number of roads.)

::: solution
Spreading out again: the Cafe is now a neighbour of Home, so it gets 1. The Farm is next to the Cafe, so it gets **2**: Home → Cafe → Farm. (The Library also drops to 2.)
:::
:::

::: exercise A maze to solve {level=3 check="7"}
S is the start, G the goal, # a wall; you may move up, down, left or right.

```text
S . # . .
. # # . #
. . . . #
# . # . G
```

Spread out from S and find the length of the shortest route to G. (Enter the number of steps.)

::: solution
```text
0  1  ## 7  8
1  ## ## 6  ##
2  3  4  5  ##
## 4  ## 6  [7]
```

G has **7**. Route: down 2, right 3, down 1, right 1. The squares at the top right (7 and 8) are a dead end that looks close to G on paper but is cut off by walls.
:::
:::

::: exercise When spreading out is wrong {level=3}
Explain, with your own small example of three places, why spreading out can choose a route that is not the shortest in kilometres. When is spreading out exactly right?

::: solution
Example: A is joined to C by a road of 10 km, and A is joined to B (1 km) and B to C (1 km). Spreading out from A labels C with 1, because it is one road away, so it chooses the 10 km road; but A → B → C is only 2 km. Spreading out counts **roads**, not kilometres. It is exactly right whenever every step costs the same: squares in a maze, moves in a game, stops on a train line, or "how many handshakes away" between people.
:::
:::
