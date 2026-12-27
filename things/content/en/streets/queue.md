A cashier can serve 45 customers in a busy hour. The entrance counter averages 36 arrivals per hour. Nine places to spare sounds comfortable. Yet in a simple model a customer spends nearly seven minutes at this checkout, even though the average transaction takes barely more than a minute. Where do the other minutes go?

Imagine sending customers in pairs, then leaving the entrance empty for a while. The second member of each pair has to wait even if the cashier later stands idle. A quiet interval cannot store unused service for the next rush. Random arrivals produce clusters of many sizes, and the time spent serving each customer also varies.

## Specify the queue

:::definition Arrival rate and service rate
The **arrival rate** $\lambda$ is the average number of new customers per hour. The **service rate** $\mu$ is the average number one continuously busy cashier can complete per hour. A single service therefore lasts $60/\mu$ minutes on average.
:::

:::definition The M/M/1 model
The **M/M/1 queue** here has independent exponential times between arrivals, independent exponential service times and one cashier. The two processes are independent. Customers join one line in arrival order, nobody leaves before service and waiting space is unlimited.
:::

The exponential assumption makes the model forget how long an unfinished service has already taken. At an arbitrary instant its expected remaining duration is still $1/\mu$ hours. This is a strong assumption. A cashier who visibly has just one item left may behave quite differently.

:::theorem Stability and mean time
Let utilisation be $\rho=\lambda/\mu$. A steady distribution exists when $\rho<1$. The mean time including service is $W=1/(\mu-\lambda)$ hours. The mean time waiting before service is $W_q=W-1/\mu$.
:::

:::proof
Let $p_n$ be the steady probability of $n$ customers present, including any being served. Balance crossings between $n$ and $n+1$ customers, so $\lambda p_n=\mu p_{n+1}$. Thus $p_n=p_0\rho^n$. Only for $\rho<1$ can this series sum to one, with $p_0=1-\rho$. Its mean count is $\rho/(1-\rho)$. By Little’s law this count equals arrival rate times mean time in the system. Dividing by $\lambda>0$ gives the stated result.
:::

To see why Little’s law fits, draw a clock line for each customer from joining to departure. Adding the lengths gives total customer-hours. Counting how many lines overlap each instant and integrating over the observation period gives the same total, apart from customers crossing the ends of the period. In a long stable record the boundary effect fades.

## Convert hours to minutes

:::example Time at the till
With 36 arrivals and capacity 45 per hour, how much of a visit is spent waiting?
:::solution
Mean total time is $60/(45-36)=6.67$ minutes to two decimals. Mean service is $60/45=1.33$ minutes. Using the unrounded values leaves $16/3$ minutes, or 5 minutes 20 seconds, in the line.
:::
:::

:::widget queue
title: Why does the last bit of capacity matter?
arrivals: 36
service: 45
caption: Set service to 45 and choose Compare at 36 arrivals. Move arrivals to 42, then 44, then 45. Read the numerical times. The graph compresses height using $W/(W+10)$ with $W$ in minutes, so a finite screen can show long waits.
:::

:::example Lose six places of spare capacity
Why does a change from 36 to 42 arrivals triple the total time?
:::solution
The difference $\mu-\lambda$ shrinks from 9 to 3 customers per hour. Its reciprocal triples. Mean total time reaches 20 minutes, of which about 18.67 minutes are spent waiting.
:::
:::

:::example How many people are present?
At the original settings how many customers are present on average?
:::solution
One visit lasts $1/9$ hour on average. Multiply by 36 arrivals per hour for four customers. The cashier is busy a fraction $36/45=0.8$ of the time, leaving an average 3.2 people waiting.
:::
:::

:::quiz
What happens at 45 arrivals per hour and service rate 45 in this model?
- [ ] Mean wait is zero.
- [x] There is no finite steady mean.
- [ ] Each arrival waits exactly one hour.
:::solution
The probability series cannot be normalised at utilisation one. A finite visit can still end, but the steady mean formula no longer applies.
:::
:::

:::example Test the boundary from below
What happens just before the critical setting at 44 arrivals?
:::solution
Only one customer per hour separates demand and capacity. Mean total time is 60 minutes. On the compressed graph the point remains below its top edge, at $60/(60+10)=6/7$ of the vertical scale.
:::
:::

:::warning A steady average needs a steady setting
A finite lunch rush, an express till or a second cashier changes the problem. At overload the blank time reading means the steady model has no answer. It cannot say how long a particular customer waits.
:::

:::history Telephone traffic in 1909
[Agner Erlang](https://mathshistory.st-andrews.ac.uk/Biographies/Erlang/) published work on probability and telephone conversations in 1909. The question of how to share limited resources also arises at a checkout. [MIT’s single-server notes](https://live.ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/927056a1af54772a587fd84ad4951e71_MIT2_854F16_Mm1Queue.pdf) develop the queue used here.
:::

At a bus stop the server moves away after boarding passengers. In [[streets/buses]] the length of the wait can affect the arrival time of the next service itself.

:::summary
- State both rates in the same time units.
- Check that demand is below capacity.
- Subtract one mean service time for waiting alone.
- A compressed graph needs numerical labels.
:::

## Exercises

:::exercise Utilisation {level=1 check="80"}
Demand is 40 per hour and capacity 50. Give utilisation as a percentage.
:::solution
Divide $40/50=0.8$, giving 80%.
:::
:::

:::exercise Mean service {level=1 check="2"}
At capacity 30 per hour, how many minutes does one service take on average?
:::solution
Divide $60/30=2$ minutes.
:::
:::

:::exercise Total time {level=1 check="6"}
At 40 arrivals and 50 services per hour of capacity, give mean total time in minutes.
:::solution
Spare capacity is 10 per hour. Divide $60/10=6$ minutes.
:::
:::

:::exercise Waiting alone {level=2 check="4.8"}
For the same 40 and 50 rates, give mean queueing time in minutes.
:::solution
Service takes $60/50=1.2$ minutes on average. Subtract from six to get 4.8 minutes.
:::
:::

:::exercise People present {level=2 check="3"}
There are 30 arrivals per hour and mean total time is six minutes. Find the average number present.
:::solution
Convert six minutes to 0.1 hour. Little’s law gives $30(0.1)=3$.
:::
:::

:::exercise Empty till {level=2 check="25"}
At 30 arrivals and service rate 40 per hour, what percentage of time is the cashier idle?
:::solution
Utilisation is 0.75, leaving $1-0.75=0.25$ or 25% idle.
:::
:::

:::exercise A five-minute target {level=3}
For 42 arrivals per hour, find the lowest service rate in the Lab that gives mean total time no greater than five minutes.
:::hint
Find the required difference of rates first.
:::
:::solution
Require $60/(\mu-42)\leq5$ with $\mu>42$. Hence $\mu-42\geq12$ and the lowest rate is 54 per hour.
:::
:::

:::exercise Perfect spacing {level=3}
Customers arrive exactly every two minutes and service always takes 90 seconds. Starting empty, compare the actual queue with the M/M/1 prediction at the same rates.
:::hint
Sketch three arrival and completion times.
:::
:::solution
Every service ends 30 seconds before the next arrival, so nobody queues. At 30 and 40 per hour the random model predicts six minutes total and 4.5 minutes waiting. Fixed intervals violate the random model’s assumptions.
:::
:::
