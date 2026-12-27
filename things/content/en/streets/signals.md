On a model street, three lights turn green together. A dot sets off just after the first light changes and arrives at the second just as green ends. On the next run the lights change one after another. This time the same dot, travelling at the same speed, passes all three without a wait. Synchronising clocks can mean giving them different starting times.

Draw time from left to right. Draw distance along the street upwards. The bottom row is the first signal, the middle row is 200 m away and the top row another 200 m beyond it. The dot moves diagonally between rows. A horizontal part of its path records time passing at the same location.

## Put each signal on a clock

:::definition Cycle and green window
A **cycle** is one complete repetition of the signal pattern. Each cycle here lasts 60 seconds. The **green window** is the 25-second interval during which a dot arriving at that signal can continue. The opening instant counts as green and the closing instant counts as closed.
:::

:::definition Offset
The **offset** $o$ in the Lab is the delay in green start from one row to the next. Number the rows $i=0,1,2$. Row $i$ starts green at time $io$ and at every whole cycle before and after it. A 15-second offset therefore places the third start at 30 seconds.
:::

:::theorem Read the local phase
For arrival at time $t$ at row $i$, take the nonnegative remainder $\phi$ of $t-io$ after division by 60. If $\phi<25$, waiting time is zero. Otherwise it is $60-\phi$ seconds.
:::

:::proof
Subtracting the start offset moves the origin to that signal’s own clock. Removing whole cycles leaves the time since its most recent green start. The first 25 seconds allow passage. Outside that interval the time remaining until the next start completes a full cycle.
:::

:::example Between two rows
The model speed is 36 km/h. How long does the dot spend between neighbouring signals when moving?
:::solution
Convert $36/3.6=10$ m/s and divide 200 m by this speed. Each moving segment lasts 20 seconds. Without waiting, two segments take 40 seconds.
:::
:::

:::widget signals
title: Can one green light lead to another?
speed: 36
offset: 15
depart: 5
caption: Use 36 km/h, an offset of 15 s and departure at 5 s. Choose Compare. Move the offset to zero and trace the horizontal segment at 200 m. Now try 20 s and watch which parts of the green windows the dot crosses.
:::

:::example The original passage
With the original 15-second offset, which phases does the dot meet?
:::solution
It arrives at absolute times 5, 25 and 45 seconds. Subtract green starts 0, 15 and 30 to obtain phases 5, 10 and 15 seconds. All are less than 25. The elapsed trip lasts $45-5=40$ seconds.
:::
:::

## Carry a wait into the next block

:::example All lights together
At zero offset, what changes for a departure at 5 seconds?
:::solution
The dot reaches the second row at time 25. That is the first closed instant, so it waits 35 seconds until time 60. The final arrival is now at 80, with phase 20. Total elapsed time is $80-5=75$ seconds.
:::
:::

:::quiz
After a wait on the middle row, which time starts the final moving segment?
- [x] The actual departure from the middle row
- [ ] The original arrival at the middle row
- [ ] The start of the first green window
:::solution
A horizontal segment consumes time. The next diagonal starts at its right-hand end.
:::
:::

:::example Match the moving time
Set the offset to 20 seconds. Does every departure within the first green window now progress through all three?
:::solution
Yes in this diagram. Each moving segment adds 20 seconds to arrival time, and the next green start also advances by 20 seconds. The local phase stays the same. A dot beginning 24 seconds into green reaches both later lights 24 seconds into their own greens.
:::
:::

More generally let $b$ be the moving time for one block. On a passage without waiting, each successive local clock advances by $b-o$ seconds, measured modulo the cycle. If the two are unequal a short street may still admit a band of departures crossing every window.

:::warning This diagram has one moving point
The dot travels at a prescribed speed between rows and stops or restarts instantly. The departure slider gives the time it first presents itself at row zero, which can already be closed. The model omits other traffic, pedestrian phases, clearance intervals and queues like those in [[streets/queue]]. It cannot guide driving or set real signal timings.
:::

:::history An electric signal in Cleveland (1914)
The [Cleveland Police Museum](https://www.clevelandpolicemuseum.org/historical/early-electric-traffic-signals/) records an electric signal installed at East 105th Street and Euclid Avenue in 1914. Coordinating several signals adds a second problem. The [FHWA timing manual](https://transops.s3.amazonaws.com/uploaded_files/FHWA-HOP-08-024-Traffic-Signal-Timing-Manual.pdf#page=175) explains offsets and time–distance diagrams.
:::

:::summary
- Read time horizontally and distance vertically.
- Subtract each signal’s own offset before taking the remainder.
- Include every wait before calculating the next arrival.
- Matching block time and offset preserves local phase.
:::

## Exercises

:::exercise A block at 36 {level=1 check="20"}
At 10 m/s how many seconds does 200 m take?
:::solution
Divide $200/10=20$ seconds.
:::
:::

:::exercise Third green start {level=1 check="34"}
The offset per block is 17 s. At what time in seconds does the third green begin in the illustrated cycle?
:::solution
Row 2 begins at $2(17)=34$ seconds.
:::
:::

:::exercise Closed interval {level=1 check="35"}
Out of each 60-second cycle, how many seconds are outside the 25-second green?
:::solution
Subtract $60-25=35$ seconds.
:::
:::

:::exercise A repeated window {level=2 check="12"}
A signal starts green at 15 s and repeats every 60 s. Give the local phase in seconds at time 87 s.
:::solution
Subtract 15 to get 72. Remove a full cycle to get 12 seconds.
:::
:::

:::exercise Before a green start {level=2 check="5"}
The green starts at 20 s but a dot arrives at 15 s. Give the wait in seconds.
:::solution
The difference is $-5$ and its nonnegative remainder is 55. The next green begins in five seconds.
:::
:::

:::exercise A wait at the origin {level=2 check="65"}
Use 36 km/h, offset 20 s and departure input 35 s. Give total elapsed time in seconds.
:::solution
The first row is closed until time 60, adding 25 seconds. Both later lights open as the dot arrives, so the two blocks add 40 seconds for a total of 65.
:::
:::

:::exercise Find the departure band {level=3}
Use 36 km/h and the original offset of 15 s. Which start times in the first green window pass all three signals without a wait?
:::hint
Write all three arrival times before subtracting offsets.
:::
:::solution
The three local phases without waiting are $t,t+5,t+10$. The last must be below 25, so $0\leq t<15$ seconds. On the integer slider these are 0 through 14. At 15 the last light has just closed.
:::
:::

:::exercise Same total, different stop {level=3}
At 36 km/h and departure 5 s, compare offsets 0 and 10 s. How can total waiting agree while the waiting locations differ?
:::hint
Check the local phases at 200 m and 400 m separately.
:::
:::solution
Offset zero causes a 35-second wait at 200 m. With offset ten, arrival at 25 s meets phase 15 on the middle row. Arrival at 45 s then meets phase 25 on the last row, causing a 35-second wait there. Both runs end at time 80 s.
:::
:::
