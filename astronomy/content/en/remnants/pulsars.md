A one-second clock loses one microsecond per tick relative to a model. A single tick looks perfect on an ordinary watch. After a million ticks the clock has accumulated a whole second of delay. The remarkable precision of pulsar timing rests on keeping track of all those turns.

## A beam crosses the line of sight

:::definition Pulsar
A **pulsar** is a rotating neutron star whose beamed emission appears pulsed as the beam sweeps past the observer. We assume one identifiable pulse per rotation and stable pulse shape so that arrival times can be compared.
:::

:::definition Timing residual
Define a **residual** as the observed arrival time of an identified pulse minus its model prediction. Positive values mean late arrivals. The assignment of a rotation count to each observation is called maintaining phase connection.
:::

Let the model use a constant period $P_0$. The true initial period differs by $\Delta P$ and then grows at a small constant rate $\dot P$ in seconds per second. A growing period means a slowing spin. Set the initial residual to zero.

:::theorem A straight line plus curvature
To first order in the small fractional period changes, the residual after time $t$ is $r(t)\simeq(\Delta P/P_0)t+(\dot P/2P_0)t^2$. Measure times consistently in seconds.
:::

:::proof
In a short interval $dt$ there are approximately $dt/P_0$ rotations. Each adds an excess duration $\Delta P+\dot P t$. Multiply these expressions and integrate from zero to the elapsed time. The linearly growing excess per rotation accumulates into a quadratic delay.
:::

:::example A small constant offset
For $P_0=1$ s and $\Delta P=1$ microsecond with no spin-down, find the delay after one day.
:::solution
There are 86400 model ticks in one day. The accumulated delay is $86400\times10^{-6}=0.0864$ s.
:::
:::

:::widget pulsars
title: Pulsar timing residuals
offset: 1
drift: 2
days: 20
caption: Start with the period error at zero. Set the derivative to 2 in units of $10^{-12}$. Compare 10 days and 20 days. Next choose a negative period error and look for a turning point.
:::

:::example A curved delay
For a one-second model, $\dot P=2\times10^{-12}$ and no initial error, find the delay after 20 days.
:::solution
Convert 20 days into 1728000 seconds. The second term gives $10^{-12}(1728000)^2=2.986$ s. Doubling the span multiplies this delay by four.
:::
:::

## Reading the shape

:::example A cancellation
With $\Delta P=-1$ microsecond and $\dot P=2\times10^{-12}$, when does the instantaneous period match the model?
:::solution
Solve $\Delta P+\dot P t=0$. This gives 500000 seconds, about 5.79 days. The residual reaches its minimum there. The clock must still recover the accumulated lead.
:::
:::

:::example Distinguishing a pulse count error
A one-second pulsar shows a sudden one-second step in residuals after a long observing gap. Does this prove the star changed its spin?
:::solution
An error of one rotation in numbering also produces such a step. Test alternative counts and compare the slopes before and after the gap before inferring a physical jump.
:::
:::

:::warning Many effects alter arrival times
Real timing models account for Earth’s motion, propagation through ionised gas, clock calibration and binary motion. The experiment isolates a period mismatch and a constant derivative. A curved residual alone leaves several physical interpretations open.
:::

:::quiz
What shape does a constant positive period error give when the derivative is zero?
- [x] A rising straight line
- [ ] A flat line
- [ ] A downward parabola
:::solution
The same delay accrues with each rotation, giving a constant residual slope.
:::
:::

:::history Radio pulses from the sky (1967)
Bell Burnell identified a highly regular radio signal while examining survey records. Pulsars provided evidence for rotating neutron stars. Repeated pulses made it possible to compare stellar rotation with time standards on Earth.
:::

## Where this leads

In [[remnants/chirp]] the oscillations grow faster and the frequency sweep becomes a mass measurement.

:::summary
- Positive residuals mean late arrivals.
- A constant period error accumulates linearly.
- A steady period derivative produces a quadratic contribution.
- Pulse numbering must survive observation gaps.
:::

## Exercises

:::exercise {level=1 check="86400"}
How many rotations does a one-second pulsar make in one day?
:::solution
A day contains $24\times3600=86400$ seconds, hence 86400 rotations.
:::
:::

:::exercise {level=1 check="2"}
One million rotations each add two microseconds of delay. Give the total delay in seconds.
:::solution
The product is two million microseconds, or 2 s.
:::
:::

:::exercise {level=1}
A pulse arrives early. What is the sign of its residual?
:::solution
Observed time is smaller than predicted, so the difference is negative.
:::
:::

:::exercise {level=2 check="9"}
A pure quadratic residual is measured after three times the span. By what factor does it grow?
:::solution
The squared span gives a factor of 9.
:::
:::

:::exercise {level=2}
With a two-second model and $\Delta P=4$ microseconds, estimate the linear delay after 1000 seconds.
:::solution
There are 500 model rotations, giving 2000 microseconds or 0.002 seconds.
:::
:::

:::exercise {level=2}
For $P_0=1$ s and $\dot P=10^{-12}$, find the quadratic delay after a million seconds.
:::solution
The result is $10^{-12}\times10^{12}/2=0.5$ s.
:::
:::

:::exercise {level=3}
For an initial period error of −1 microsecond and derivative $2\times10^{-12}$, when does the residual first return to zero?
:::hint
A zero slope occurs earlier than a return to zero.
:::
:::solution
Factor out $t/P_0$ and solve $\Delta P+\dot P t/2=0$. The nonzero solution is one million seconds, about 11.57 days.
:::
:::

:::exercise {level=3}
Show that three evenly spaced residuals can isolate the quadratic term from an unknown initial offset and slope.
:::hint
Subtract consecutive first differences.
:::
:::solution
For $r(t)=a+bt+ct^2$, the combination $r(2T)-2r(T)+r(0)=2cT^2$. Both nuisance terms cancel and the curvature coefficient follows by division.
:::
:::
