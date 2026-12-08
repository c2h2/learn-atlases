Two towns are $180$ km apart. At $9$ o'clock a car leaves the first town at $40$ km per hour, and at the same moment a van leaves the second town at $50$ km per hour, driving towards the car. When do they meet, and where?

Problems about moving things are called **journey problems**. They all rest on one simple rule connecting distance, speed and time. The clever part is choosing **what** to apply the rule to: one traveller, or the gap between two travellers.

## Distance, speed and time {#sec-dst}

::: definition Speed {#def-speed}
The **speed** of something moving steadily is the distance it covers in one unit of time. A car with a speed of $40$ kilometres per hour (written $40$ km/h) covers $40$ km every hour. A runner with a speed of $5$ metres per second ($5$ m/s) covers $5$ m every second.
:::

::: theorem Distance, speed and time {#thm-dst}
For something moving at a steady speed,

$$
\text{distance} = \text{speed} \times \text{time}, \qquad \text{time} = \text{distance} \div \text{speed}, \qquad \text{speed} = \text{distance} \div \text{time}.
$$ {#eq-dst}
:::

::: proof
Each unit of time adds the same distance, the speed. So after $t$ hours (or seconds) the distance is $t$ lots of the speed: speed $\times$ time. The other two forms ask the same multiplication question the other way round: how many lots of the speed make the distance, and what one lot is.
:::

::: example A bike ride {#ex-bike}
A cyclist rides at $12$ km/h. How far does she go in $3$ hours? How long does a ride of $60$ km take her?
::: solution
- Distance $= 12 \times 3 = 36$ km.
- Time $= 60 \div 12 = 5$ hours.
:::
:::

::: warning Keep the units matching
If the speed is in km per **hour**, the time must be in **hours**. A walk of $30$ minutes at $4$ km/h is $4 \times \tfrac12 = 2$ km, not $4 \times 30 = 120$ km. Change minutes into hours (or speeds into km per minute) before you multiply.
:::

## Meeting: add the speeds {#sec-meeting}

::: theorem Meeting {#thm-meet}
Two travellers start at the same time from two places a distance $d$ apart and move **towards** each other at speeds $u$ and $v$. Then the gap between them closes by $u + v$ every unit of time, and they meet after

$$
\text{time} = d \div (u + v).
$$ {#eq-meet}
:::

::: proof
In one hour the first traveller eats up $u$ km of the gap from one end and the second eats up $v$ km from the other end. So the gap shrinks by $u + v$ km each hour, the **closing speed**. They meet when the whole gap $d$ is gone, after $d \div (u + v)$ hours.
:::

::: example Car and van {#ex-car-van}
The car and the van from the start of the chapter: $180$ km apart, speeds $40$ km/h and $50$ km/h, towards each other from $9$ o'clock. When and where do they meet?
::: solution
**Idea:** look at the gap, not at each vehicle. It closes at $40 + 50 = 90$ km/h.

- Time to meet: $180 \div 90 = 2$ hours, so at $11$ o'clock.
- Where: the car has gone $40 \times 2 = 80$ km from the first town.

Check: the van has gone $50 \times 2 = 100$ km, and $80 + 100 = 180$ ✓.
:::
:::

::: widget plot
f: 40x; 180 - 50x
x: 0, 4
y: 0, 180
labels: car (km from the first town); van (km from the first town)
points: 2, 80
caption: A distance–time graph: hours after $9$ o'clock along the bottom, distance from the first town up the side. The car's line climbs at $40$ km each hour; the van's falls $50$ km each hour. They cross at $2$ hours and $80$ km: that is where they meet.
:::

::: quiz
Two friends live $12$ km apart. They set off at the same time to meet, one walking at $4$ km/h and the other cycling at $8$ km/h. After how long do they meet?
- [ ] $3$ hours
- [ ] $1\tfrac12$ hours
- [x] $1$ hour
::: solution
The gap closes at $4 + 8 = 12$ km/h, so the $12$ km gap is gone after $1$ hour.
:::
:::

## Chasing: subtract the speeds {#sec-chasing}

::: theorem Chasing {#thm-chase}
A faster traveller at speed $v$ chases a slower one at speed $u$, going the same way, who is $d$ ahead. Then the gap closes by $v - u$ every unit of time, and the chaser catches up after

$$
\text{time} = d \div (v - u).
$$ {#eq-chase}
:::

::: proof
In one hour the chaser goes $v$ km, but the one in front also goes $u$ km further away. So the gap shrinks by $v - u$ km each hour. The head start $d$ is used up after $d \div (v - u)$ hours.
:::

::: example Catching up {#ex-catch}
Sam leaves home walking at $5$ km/h. Two hours later his sister sets off after him on a bike at $15$ km/h. How long does she take to catch him, and how far from home are they then?
::: solution
**Idea:** first find the head start, then use the difference of the speeds.

- In $2$ hours Sam walks $5 \times 2 = 10$ km: his head start.
- The gap closes at $15 - 5 = 10$ km/h, so she catches him after $10 \div 10 = 1$ hour.
- She has ridden $15 \times 1 = 15$ km, so they are $15$ km from home.

Check: Sam has walked for $3$ hours, $5 \times 3 = 15$ km ✓.
:::
:::

::: widget plot
f: 5x; if(x < 2, 0, 15(x - 2))
x: 0, 4
y: 0, 30
labels: Sam; his sister
points: 3, 15
caption: Hours after Sam leaves along the bottom, km from home up the side. His sister waits at home for $2$ hours, then her line climbs three times as steeply. The lines cross at $3$ hours and $15$ km. Hover over the lines at $x = 2$: the gap there is the head start, $10$ km.
:::

::: quiz
Tom is $20$ m behind his friend. His friend walks at $1$ m/s and Tom runs after him at $3$ m/s. How fast does the gap between them close?
- [ ] $4$ m/s
- [x] $2$ m/s
- [ ] $3$ m/s
::: solution
They move the same way, so subtract: $3 - 1 = 2$ m/s. Tom catches his friend after $20 \div 2 = 10$ seconds.
:::
:::

::: example Two runners on a track {#ex-track}
Two runners start together from the same point of a circular track $400$ m long. One runs at $5$ m/s and the other at $3$ m/s. After how many seconds does the faster runner first catch up with the slower one from behind (lap them) if they run the same way? After how many seconds do they first meet if they run in opposite directions?
::: solution
**Idea:** on a loop, lapping someone means gaining a whole lap, $400$ m.

- Same way: a chase. The faster runner gains $5 - 3 = 2$ m every second and must gain $400$ m: $400 \div 2 = 200$ seconds.
- Opposite ways: a meeting. Together they cover $5 + 3 = 8$ m every second, and between them they must cover the whole lap: $400 \div 8 = 50$ seconds.
:::
:::

::: example A train on a bridge {#ex-train}
A train $200$ m long travels at $20$ m/s. How long does it take to cross a bridge $400$ m long, from the moment the front of the train reaches the bridge until the back of the train leaves it?
::: solution
**Idea:** follow one point, the back of the train. When the front reaches the bridge, the back is $200$ m behind; when the back leaves, it has crossed the $400$ m bridge too. So the back travels $200 + 400 = 600$ m.

Time $= 600 \div 20 = 30$ seconds. Forgetting the length of the train gives $20$ seconds, which is too short.
:::
:::

::: history Achilles and the tortoise
About $2{,}500$ years ago the Greek thinker Zeno of Elea told a puzzling story. The fast runner Achilles races a tortoise that has a head start. By the time Achilles reaches the place where the tortoise started, it has crawled a little further; by the time he reaches that place, it has moved on again; and so on for ever. So, Zeno asked, how can Achilles ever catch it? The chasing rule settles when he does: if Achilles runs at $10$ m/s, the tortoise crawls at $1$ m/s and the head start is $90$ m, the gap closes at $9$ m/s and Achilles draws level after $10$ seconds. Zeno's infinitely many steps add up to just $10$ seconds.
:::

::: note For parents and teachers
Walk it out in a corridor or playground: two children start at opposite ends and walk towards each other, then one chases the other. Ask, "how much does the gap shrink in one step?" before any numbers. Expect children to add the speeds when chasing; a drawing with both arrows helps them see whether the travellers move towards each other or the same way. Distance–time graphs are studied properly in [[sequences-and-graphs/real-life-graphs]].
:::

## Where this leads {#sec-leads}

The rule distance $=$ speed $\times$ time is the first of many **rates**: litres per minute, pages per day, pounds per kilogram ([[ratio-and-proportion/rates-and-compound-measures]]). The very next chapter, [[olympiad-word-problems/working-together]], uses the same idea with jobs instead of journeys: two people working together are like two cars driving towards each other. Distance–time graphs lead to gradients ([[sequences-and-graphs/real-life-graphs]]) and much later to motion with changing speed ([[mechanics/kinematics]]).

::: summary
- **Distance $=$ speed $\times$ time**; keep the units matching.
- Towards each other: the gap closes at the **sum** of the speeds; time to meet $=$ distance $\div$ (sum of speeds).
- Same way: the gap closes at the **difference** of the speeds; time to catch up $=$ head start $\div$ (difference of speeds).
- On a loop, lapping someone means gaining one whole lap.
- A train crossing a bridge travels the bridge **plus** its own length.
- A distance–time graph shows a meeting as the point where two lines cross.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-15-4 level=1 check="60"}
A boat sails at $15$ km/h for $4$ hours. How many kilometres does it sail?
::: solution
**Idea:** distance $=$ speed $\times$ time $= 15 \times 4 = 60$ km.
:::
:::

::: exercise {#exr-120-40 level=1 check="3"}
How many hours does it take to drive $120$ km at $40$ km/h?
::: solution
**Idea:** time $=$ distance $\div$ speed $= 120 \div 40 = 3$ hours.
:::
:::

::: exercise {#exr-walkers level=2 check="3"}
Two walkers are $30$ km apart. They set off at the same time towards each other, at $4$ km/h and $6$ km/h. After how many hours do they meet?
::: solution
**Idea:** the gap closes at the sum of the speeds, $10$ km/h. They meet after $30 \div 10 = 3$ hours (the first has walked $12$ km and the second $18$ km).
:::
:::

::: exercise {#exr-dog-fox level=2 check="20"}
A fox is $60$ m ahead of a dog. The fox runs at $7$ m/s and the dog chases it at $10$ m/s. After how many seconds does the dog catch up?
::: solution
**Idea:** a chase closes at the difference of the speeds, $3$ m/s. The $60$ m gap is gone after $60 \div 3 = 20$ seconds.
:::
:::

::: exercise {#exr-tunnel level=2 check="40"}
A train $150$ m long travels at $25$ m/s through a tunnel $850$ m long. How many seconds pass from the moment the front of the train enters the tunnel until the back of the train comes out?
::: solution
**Idea:** follow the back of the train: it travels the tunnel plus the train's length, $850 + 150 = 1000$ m. Time $= 1000 \div 25 = 40$ seconds.
:::
:::

::: exercise {#exr-after-meeting level=3 check="2"}
Two cars set off at the same time from towns A and B, towards each other. The car from A drives at $60$ km/h and the car from B at $40$ km/h. They meet after $3$ hours and carry on. How many more hours does the car from A need to reach B?
::: hint
How far is the meeting point from B?
:::
::: solution
**Idea:** the road from the meeting point to B is exactly what the car from B drove in $3$ hours: $40 \times 3 = 120$ km. The car from A covers that at $60$ km/h in $120 \div 60 = 2$ hours.
:::
:::

::: exercise {#exr-laps level=3 check="6"}
Two runners start together from the same point of a $300$ m circular track and run the same way, at $7$ m/s and $4$ m/s. How many times does the faster runner pass the slower one in the first $11$ minutes?
::: hint
How often does the faster runner gain a whole lap?
:::
::: solution
**Idea:** the faster runner gains $7 - 4 = 3$ m every second, so gains a whole lap of $300$ m every $100$ seconds. That happens at $100, 200, 300, 400, 500$ and $600$ seconds. The next would be at $700$ seconds, after the $11$ minutes ($660$ seconds) are over. So the faster runner passes $6$ times.
:::
:::

::: exercise {#exr-late-early level=3 check="3"}
If Ann walks to school at $4$ km/h, she arrives $5$ minutes late. If she walks at $5$ km/h, she arrives $4$ minutes early. How many kilometres is it to school?
::: hint
The two walks differ by $9$ minutes. How much longer does $1$ km take at $4$ km/h than at $5$ km/h?
:::
::: solution
**Idea:** compare the two journeys, as in [[olympiad-word-problems/surplus-and-shortage]]. At $4$ km/h one kilometre takes $15$ minutes; at $5$ km/h it takes $12$ minutes, $3$ minutes less. The two walks differ by $5 + 4 = 9$ minutes, so the distance is $9 \div 3 = 3$ km. Check: $3$ km takes $45$ minutes at $4$ km/h and $36$ minutes at $5$ km/h, $9$ minutes apart ✓.
:::
:::
