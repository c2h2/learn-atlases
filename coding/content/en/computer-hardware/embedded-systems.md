How many computers are there in your home? Count the laptops, tablets, phones and games consoles — perhaps five or ten. Now count again, more carefully. The microwave oven has one: it reads the buttons, counts down the time and switches the heating on and off. The washing machine has one. So do the TV remote, the central-heating thermostat, the fridge, the electric toothbrush with its two-minute timer, the smoke alarm with its self-test, the router, the doorbell, the digital clock on the oven and the battery charger. A modern car has dozens. Most of the computers in the world look nothing like computers.

In [[computers-around-us/hidden-computers]] you went looking for these hidden computers and worked out their inputs and outputs. Now that you know what is inside a computer — a CPU running the fetch–decode–execute cycle, memory, storage — we can look properly at these **embedded systems**: what makes them different from a laptop, what they are built from, how their programs are organised as a loop that senses, decides and acts, and why being "only a little computer" does not mean they can be ignored when it comes to reliability, safety and security.

## Computers inside things {#sec-what}

::: definition Embedded system {#def-embedded}
An **embedded system** is a computer built into a larger device to do one particular job — or a small set of related jobs — as part of that device. It usually runs a single program, stored in ROM or flash memory, for the whole life of the device, and it often has no keyboard or screen of its own.
:::

The opposite is a **general-purpose computer**, such as a laptop, desktop, tablet or phone, which can run any program you install on it: one minute a word processor, the next a game. The stored-program idea from [[computer-hardware/fetch-decode-execute]] makes both possible. A general-purpose computer uses it to switch between programs; an embedded system uses it to run one program, chosen when the device was made.

| | general-purpose computer | embedded system |
|---|---|---|
| purpose | runs any program the user chooses | does one job inside a device |
| program | many apps, loaded from storage, installed by the user | one program (firmware) in ROM or flash, set by the maker |
| operating system | large, general (Windows, macOS, Linux, Android, iOS) | none, or a small specialised one |
| user interface | keyboard, mouse, touch screen, large display | a few buttons, lights, a small display — or none |
| inputs and outputs | mostly for people | mostly **sensors** and **actuators** that sense and control the physical world |
| power | tens of watts; plugged in or charged daily | often tiny; may run for years on a battery |
| cost | hundreds of pounds | the computer part may cost very little |
| must respond | quickly enough for a person | often within a fixed time (real time) |

::: example Embedded or general-purpose? {#ex-classify}
Which of these contain an embedded system, and which are general-purpose computers? (a) a laptop; (b) a digital bathroom scale; (c) a smartphone; (d) a car's anti-lock braking system; (e) a fitness tracker; (f) a server in a data centre.
::: solution
(a) general-purpose; (b) embedded — it only weighs and displays; (c) general-purpose — you can install any app (although a phone also contains several embedded processors, for example in its camera and its radio); (d) embedded — one safety-critical job; (e) embedded — it measures movement and heart rate and runs only its maker's program (some smartwatches let you install apps, which pushes them towards general-purpose); (f) general-purpose.

The test is not size or price, but whether the device runs **one fixed job** or **whatever program its owner chooses**.
:::
:::

## What an embedded system is made of {#sec-parts}

A laptop has a separate CPU chip, RAM chips, a storage drive and many controller chips. A small embedded system usually puts almost everything on a single chip.

::: definition Microcontroller {#def-microcontroller}
A **microcontroller** is a single chip containing a small CPU, a little RAM, flash memory or ROM for the program, and **input/output pins** that can read sensors and switch outputs on and off. It is a whole small computer on one chip, designed to be cheap and to use very little power.
:::

Microcontrollers are tiny by laptop standards. As of 2026, a typical small one might run at tens of megahertz and have tens of kilobytes of RAM — around a hundred thousand times less RAM than a laptop. That is plenty, because its job is small: read a temperature, compare it with a number, switch a heater. The **BBC micro:bit**, which many UK schools use, is a board built around a microcontroller with buttons, a grid of LEDs and several sensors; if you took [[physical-computing]], you have already programmed one.

Embedded systems connect to the world through two kinds of device.

::: definition Sensors and actuators {#def-sensors}
A **sensor** is an input device that measures something in the physical world and turns it into a signal the processor can read: temperature, light, sound, movement, pressure, moisture, distance, whether a door is closed. An **actuator** is an output device that makes something happen in the physical world: a motor turns, a valve opens, a heater or a light switches on, a buzzer sounds.
:::

Sensors often produce a smoothly varying voltage; a circuit called an **analogue-to-digital converter** (ADC), usually built into the microcontroller, turns it into a binary number the CPU can work with, such as a temperature of 19.5 degrees or a light level from 0 to 255.

::: example Inside an automatic door {#ex-door}
A shop's automatic sliding door opens when someone approaches and closes again a few seconds after they have gone through, but never closes on a person standing in the doorway. Identify the sensors, the actuators and the processing.
::: solution
- **Sensors:** a motion or infrared sensor above the door that detects someone approaching; a sensor in the doorway (such as an infrared beam across it) that detects a person standing there; sensors that detect when the door is fully open or fully closed.
- **Actuator:** an electric motor that slides the door open and closed.
- **Processing** (the microcontroller's program): if someone is approaching, run the motor to open; once nobody has been detected for a few seconds, run the motor to close; if the doorway sensor detects a person while closing, stop and open again.

Notice that the most important rule — never close on a person — is a safety rule written into the program, which is why such programs must be tested very carefully.
:::
:::

## Sense, decide, act {#sec-loop}

The program of a laptop app waits for you to click something. The program of an embedded system usually does something different: it runs one loop, for ever, from the moment the power comes on.

::: algorithm The control loop {#alg-control-loop}
```text
when the power comes on:
    set up: set every output to a safe starting state
    repeat for ever:
        SENSE   read the sensors
        DECIDE  compare the readings with the settings and
                work out what each output should be
        ACT     switch the actuators on or off accordingly
        wait a short time (or until a sensor changes)
```
:::

The loop never ends, on purpose: unlike a program on a laptop, there is nothing for an embedded program to "finish" and hand back to. This is the `forever` loop of Scratch and the `while True:` of Python, doing useful work.

::: example A thermostat {#ex-thermostat}
A heating thermostat switches the heater on when the room is below 19 °C and off when it is above 21 °C; between 19 and 21 it leaves the heater as it is. Here, a list of readings taken one minute apart stands in for the temperature sensor. What does the program print?

```python
readings = [20.5, 19.2, 18.7, 19.5, 20.4, 21.3, 20.8, 18.9]
heater = False
for temp in readings:
    if temp < 19:
        heater = True
    elif temp > 21:
        heater = False
    print(temp, heater)
```

::: solution
Output:

```text
20.5 False
19.2 False
18.7 True
19.5 True
20.4 True
21.3 False
20.8 False
18.9 True
```

| `temp` | below 19? | above 21? | `heater` after |
|---|---|---|---|
| 20.5 | no | no | False (unchanged) |
| 19.2 | no | no | False (unchanged) |
| 18.7 | yes | | True |
| 19.5 | no | no | True (unchanged) |
| 20.4 | no | no | True (unchanged) |
| 21.3 | no | yes | False |
| 20.8 | no | no | False (unchanged) |
| 18.9 | yes | | True |

Each pass of the loop is one sense–decide–act cycle: read `temp` (sense), the `if` statement (decide), set `heater` and print (act). In a real thermostat the `for` loop over a list would be `while True:`, the reading would come from the sensor, and setting `heater` would switch a relay.

Why two different temperatures, 19 and 21? If the heater came on below 19 and went off at 19 or above, it would click on and off every few seconds whenever the room hovered around 19 °C, wearing out the switch and the boiler. The gap between the two settings, called **hysteresis**, means that once the heater is on, it stays on until the room is properly warm.
:::
:::

::: widget tracer
code: readings = [20.5, 19.2, 18.7, 19.5, 20.4, 21.3] | heater = False | for temp in readings: |     if temp < 19: |         heater = True |     elif temp > 21: |         heater = False |     print(temp, heater)
vars: temp; heater
caption: The thermostat's control loop, one reading at a time. Watch which branch of the `if` runs on each pass — for 19.2, 19.5 and 20.4 neither does, and `heater` keeps its old value. That "do nothing" case is what makes the thermostat calm.
:::

### Programs as states

Many embedded systems step through a fixed series of stages: a washing machine fills, washes, rinses, spins; a traffic light goes red, red and amber, green, amber. Each stage is a **state**, and events — a button press, a sensor reading, a timer running out — move the system from one state to the next. A diagram of states and the events between them is a **state machine**, and many embedded programs are designed by drawing one first.

::: widget fsm
states: Idle; Filling; Washing; Spinning; Done
start: Idle
transitions: Idle,start,Filling; Filling,full,Washing; Washing,timer,Spinning; Spinning,timer,Done; Done,door,Idle
caption: A very simple washing machine as a state machine. Press the event buttons to move it through its programme: start, full (the water-level sensor), timer, timer, door. Try pressing timer while the machine is Idle or Filling: nothing happens, because no arrow for that event leaves those states. Which arrow would you add so that the door can never be opened while the drum is spinning?
:::

::: quiz
A UK traffic light repeats the sequence red → red and amber → green → amber → red, moving on each time a timer runs out. It starts at red. Which light shows after the timer has run out 6 times?
- [ ] red
- [ ] red and amber
- [x] green
- [ ] amber
::: solution
The cycle has 4 states, so after 4 timer events the light is back at red. Two more events move it to red and amber, then to green. In general, after $n$ events the light is at position $n \bmod 4$ in the cycle (counting red as position 0), and $6 \bmod 4 = 2$, which is green.
:::
:::

## Special demands {#sec-demands}

### Real time

A spreadsheet that takes an extra half-second to recalculate is a little annoying. An airbag that takes an extra half-second to inflate is useless. Many embedded systems are **real-time systems**: they must respond to an event within a fixed, guaranteed time, every time.

::: example How often to check? {#ex-real-time}
A car's collision-warning system checks its distance sensor every 10 milliseconds. The car is travelling at 30 metres per second (about 67 mph). How far does the car move between two checks?
::: solution
10 milliseconds is $0.01$ seconds, so the car moves $30 \times 0.01 = 0.3$ metres between checks: about the length of a school ruler. That is small enough to react in time. If the system checked only once a second, the car would move 30 metres between checks — further than the length of a tennis court — and a warning could come far too late. This is why such systems must check often and must never be delayed by anything else the processor is doing.
:::
:::

::: quiz
Which of these must be real-time systems? Choose all that apply.
- [x] the controller that fires a car's airbag
- [ ] a program that sorts your photos into albums overnight
- [x] the system that keeps a drone level in the wind
- [ ] an app that checks for software updates once a day
::: solution
An airbag must inflate within a few hundredths of a second of a crash, and a drone must correct its motors many times a second or it will tip over: a late answer is a wrong answer. Sorting photos and checking for updates can happen whenever convenient; nobody is harmed if they take a little longer.
:::
:::

### Low power and reliability

Many embedded systems run on batteries for months or years: a smoke alarm, a wireless doorbell, a fitness tracker. To save energy, the microcontroller spends most of its time in a **sleep** mode, using almost no power, and wakes up only briefly to take a reading. Embedded systems must also be **reliable**: the controller in a pacemaker, a lift or a car's brakes must work correctly for years, in heat, cold and damp, without anyone restarting it. This is one reason their programs are kept small and simple, and tested far more thoroughly than most apps.

### Updates and security

More and more embedded systems are connected to the internet — smart speakers, doorbells, cameras, heating controls, light bulbs. These are sometimes called the **Internet of Things**. A connected device is a computer on the network, and it can have the same security problems as any other computer. Devices have been sold with a default password that every owner was expected to change, and many never did; some makers stopped sending out updates after a few years. The defences are straightforward: change any default password to a strong, unique one when you set the device up, turn on automatic firmware updates, and prefer makers who promise updates for a stated number of years. In the UK, as of 2026, the law requires makers of consumer connected devices not to use universal default passwords and to say how long they will provide security updates.

::: warning "It is only a little gadget, so its software does not matter"
An embedded program may be small, but it often controls something physical — a door, a heater, a car's brakes, a medical device — and mistakes can cause real harm. Bugs in embedded systems are also harder to fix than bugs in an app: the device may have no screen to show an error, and no easy way to install a new program. Treat embedded programs with *more* care than desktop programs: think through every state and every sensor reading, including the unusual ones (what if the sensor breaks and always reads 0?), and design so that a failure leaves the device in a safe state.
:::

::: history
One of the most famous early embedded computers was the **Apollo Guidance Computer**, designed at the MIT Instrumentation Laboratory and built into the spacecraft that carried astronauts to the Moon, the first landing being in July 1969. It was one of the first computers built from integrated circuits. Its programs, written by a team in which **Margaret Hamilton** led the software for the flight computers, were woven into **core rope memory**, a kind of read-only memory made by threading wires through or around tiny magnetic rings, so they could not be changed or lost in flight. During the first landing the computer was overloaded with work and raised alarms, but its software had been designed to drop less important tasks and keep the essential ones running, and the landing went ahead. Today microcontrollers are made in the billions every year, far outnumbering all the laptops, phones and servers in the world.
:::

## Where this leads

The [[physical-computing]] course at stage 2 programs a microcontroller board with real sensors and lights. At stage 4, the state machines you met here are studied as a model of computation in [[theory-of-computation]], and [[computer-architecture/operating-systems-in-depth]] covers interrupts, which embedded systems use to respond instantly to sensors.

:::summary
- An **embedded system** is a computer built into a device to do one job, running one program (firmware) in ROM or flash for the life of the device. A **general-purpose computer** runs whatever programs its user chooses.
- Small embedded systems use a **microcontroller**: CPU, RAM, flash and input/output pins on one cheap, low-power chip.
- **Sensors** measure the physical world (inputs); **actuators** change it (outputs).
- Embedded programs usually run a **control loop** for ever: sense, decide, act, repeat.
- Many are designed as **state machines**: states, and events that move between them.
- Embedded systems are often **real-time** (must respond within a fixed time), **low-power** and must be very **reliable**.
- Connected embedded devices need the same security care as other computers: change default passwords and keep firmware updated.
:::

## Exercises

::: exercise Embedded or not? {level=1}
Sort into embedded systems and general-purpose computers: a digital camera, a desktop PC, a dishwasher, a tablet, a heart-rate monitor, a games console's controller.
::: solution
Embedded: digital camera, dishwasher, heart-rate monitor, games controller (it reads buttons and sticks and sends them to the console). General-purpose: desktop PC, tablet. (A games console itself is somewhere in between: it runs many different games, but only those its maker allows.)
:::
:::

::: exercise Sensors and actuators {level=1}
For an automatic plant-watering system, name one sensor and one actuator, and say what the processor must decide.
::: solution
Sensor: a soil-moisture sensor (perhaps also a water-level sensor in the tank). Actuator: a pump or a valve that lets water flow. The processor decides, from the moisture reading, whether the soil is dry enough to need water, and switches the pump on or off.
:::
:::

::: exercise Why ROM? {level=1}
Give two reasons why the program of a microwave oven is stored in ROM or flash rather than loaded from a storage drive into RAM.
::: solution
It must be ready the moment the oven is plugged in, and RAM is empty at switch-on. The program never needs to change, so there is no need for the cost, size and failure risk of a separate storage drive. (Keeping it in ROM also means it cannot be lost or damaged by accident.)
:::
:::

::: exercise How far between checks? {level=2 check="0.5"}
A robot vacuum moving at 0.25 metres per second checks its bump sensor every 2 seconds. How far, in metres, can it travel between checks? Is this a good design? (Enter the distance.)
::: solution
$0.25 \times 2 = 0.5$ metres. That is far too far: the robot could drive half a metre into a table leg or a wall, or off the top of a stair, before noticing. A sensible design checks the bump and cliff sensors many times a second (or uses interrupts, so that the sensor itself alerts the processor at once).
:::
:::

::: exercise Traffic lights {level=2}
Draw the UK traffic-light sequence as a state machine with four states and a "timer" event. Then a pedestrian button is added: pressing it while the light is green should start the change to amber at once rather than waiting for the timer. Which arrow do you add?
::: solution
States: Red, Red and amber, Green, Amber. Arrows, all labelled timer: Red → Red and amber → Green → Amber → Red.

For the pedestrian button, add an arrow labelled "button" from Green to Amber. Pressing the button in any other state does nothing (in a real crossing, the press would be remembered and the lights would change at the next safe moment).
:::
:::

::: exercise Predict the output {level=2}
A plant-watering system turns the pump on whenever the moisture reading is below 30. What does this program print, and how many times is the pump switched on?

```python
moisture = [55, 42, 31, 28, 36, 47, 52, 29]
for level in moisture:
    if level < 30:
        print(level, "pump ON")
    else:
        print(level, "pump off")
```
::: solution
```text
55 pump off
42 pump off
31 pump off
28 pump ON
36 pump off
47 pump off
52 pump off
29 pump ON
```

The pump runs for 2 of the 8 readings: 28 and 29 are below 30. 31 is not below 30, so the pump stays off then.
:::
:::

::: exercise Why hysteresis? {level=3 check="4"}
A simpler thermostat uses only one rule: the heater is on when the temperature is below 19, and off otherwise. The room readings are `[19.1, 18.9, 19.2, 18.8, 19.0, 19.3]`, and the heater starts off. Write a program that counts how many times the heater switches (on to off or off to on). How many switches does the two-setting thermostat of [[#ex-thermostat]] make for the same readings? (Enter the number of switches for the simpler thermostat.)
::: solution
```python
readings = [19.1, 18.9, 19.2, 18.8, 19.0, 19.3]
heater = False
switches = 0
for temp in readings:
    new = temp < 19
    if new != heater:
        switches = switches + 1
    heater = new
print("Switches:", switches)
```

Output:

```text
Switches: 4
```

The heater goes off, on, off, on, off, off: **4** switches in six minutes. The thermostat of [[#ex-thermostat]] switches on at 18.9 and then stays on, since none of the later readings is above 21: only **1** switch. Note that 19.0 is not below 19, so the simple rule turns the heater off at that reading.
:::
:::

::: exercise A battery that lasts {level=3 check="7358"}
A wireless sensor runs from a battery holding 220 milliamp-hours (mAh). Awake, it uses 2 mA; asleep, 0.01 mA. It is awake 1% of the time. Its average current is $0.01 \times 2 + 0.99 \times 0.01$ mA. How many hours will the battery last, to the nearest hour? Roughly how many days is that? What happens if it is awake 10% of the time? (Enter the number of hours for 1%.)
::: solution
Average current $= 0.02 + 0.0099 = 0.0299$ mA. Battery life $= 220 \div 0.0299 \approx 7358$ hours, about 307 days.

```python
awake = 0.01
avg = awake * 2 + (1 - awake) * 0.01
print(round(220 / avg), "hours,", round(220 / avg / 24), "days")
```

Output:

```text
7358 hours, 307 days
```

With `awake = 0.1`, the average current is $0.2 + 0.009 = 0.209$ mA and the battery lasts about $1053$ hours, only about 44 days. Spending a little more time awake costs a lot of battery life, which is why embedded programs sleep whenever they can.
:::
:::
