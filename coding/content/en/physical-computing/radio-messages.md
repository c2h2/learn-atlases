Imagine two friends at opposite ends of a playground, each holding a micro:bit. One presses a button, and a heart appears on the other one's display. Nothing connects them: no wire, no cable, no Wi-Fi network. The message travelled through the air by **radio**, the same way a walkie-talkie, a car key or a wireless doorbell sends its signals.

Every micro:bit has a radio built in. In this chapter we send numbers and words from one board to another, choose a **group** so that our messages reach the right board, agree on what our messages mean, and build a messenger and a two-player game. If you have used broadcasts in Scratch ([[scratch-programming/broadcasts]]), much of this will feel familiar: a radio message is a broadcast that leaves the computer and flies across the room. Event handlers from [[physical-computing/buttons-and-inputs]] do the receiving.

You need two micro:bits for the real thing. The MakeCode simulator helps too: as soon as a program uses the radio, it shows **two** boards side by side, so you can test both ends on one screen.

## Sending and receiving {#sec-send}

::: definition Radio message {#def-radio}
A **radio message** is a small piece of information, such as a number or a short word, that a micro:bit sends through the air. Every micro:bit nearby that is listening can receive it. Receiving a message is an **event**: it starts the blocks inside an `on radio received` handler.
:::

The Radio group has blocks to send and to receive:

| send | receive |
|---|---|
| `radio send number 5` | `on radio received receivedNumber` — `receivedNumber` holds the number that arrived |
| `radio send string "Hi"` | `on radio received receivedString` — `receivedString` holds the text that arrived |
| `radio send value "temp" = 21` | `on radio received name value` — a name and a number together |

Strings sent by radio must be short: up to 19 characters. Numbers are the most reliable way to send information.

::: example Send a heart {#ex-heart}
Two micro:bits both have this program. What happens when someone presses A on one of them?

```text
on start
  radio set group 1

on button A pressed
  radio send number 1

on radio received receivedNumber
  show icon ♥
  pause (ms) 1000
  clear screen
```

::: solution
Pressing A sends the number 1 by radio. The **other** board receives it, so its `on radio received` handler runs: it shows a heart for a second and then clears the screen. The board whose button was pressed shows nothing, because a micro:bit does not receive its own messages.

Because both boards have the same program, it works in both directions: press A on either one and the heart appears on the other.
:::
:::

## Groups {#sec-groups}

In a classroom with thirty micro:bits, if everyone sent messages to everyone, every display would flash with other people's hearts. Groups keep conversations apart.

::: definition Group {#def-group}
A **group** is a number from 0 to 255 that a micro:bit's radio is set to with `radio set group`. A micro:bit **only** receives messages sent by boards in the **same group**. Put `radio set group` in `on start`, so that it is set before anything is sent.
:::

::: theorem Who receives a message? {#thm-who}
When a micro:bit sends a radio message, it is received by **every other** micro:bit that is within range, switched on, running a program that uses the radio, and set to the **same group**. It is not received by the sender itself, nor by boards in other groups.
:::

So a radio message is like a Scratch broadcast: it does not go to one chosen board, it goes to all the boards that are listening on that group.

::: example Who hears it? {#ex-who}
Five micro:bits are switched on in a room. P, Q and R are in group 4; S and T are in group 9. P sends `radio send number 7`. Which boards receive it?

::: solution
Only boards in group 4 receive it, and not P itself. So **Q and R** receive the 7; S and T do not (they are in group 9), and neither does P (the sender). If S sends a message, only T receives it.
:::
:::

::: algorithm Setting up two boards to talk {#alg-radio}
1. Agree a group number with your partner that nobody else nearby is using (your teacher may give each pair one).
2. Put `radio set group` with that number in `on start` on **both** boards.
3. Decide what each message means (see the next section) and write it down.
4. On the sending side, put `radio send …` in an event handler, such as `on button A pressed`.
5. On the receiving side, add the matching `on radio received …` handler.
6. Test in the simulator with its two boards, then download to both real boards and test them apart from each other, at different distances.
:::

::: warning Messages that never arrive
When nothing happens on the other board, check these in order:

1. **Different groups.** Both boards must run `radio set group` with the **same** number.
2. **Wrong kind of message.** `radio send string "1"` sends text, which only an `on radio received receivedString` handler receives. A `receivedNumber` handler ignores it. Send and receive the same kind.
3. **Old program.** Did you download the latest version to **both** boards?
4. **Everyone on group 1.** In a busy room, other people's messages may arrive too, and yours may get mixed up with theirs. Choose a less common group number.
:::

::: quiz
Ella's board is in group 12 and Finn's in group 21. Ella presses A, which sends a number. What does Finn's board do?
- [ ] it shows the number
- [x] nothing
- [ ] it sends the number back
- [ ] it changes to group 12
::: solution
A micro:bit only receives messages from its own group. 12 and 21 are different groups, so Finn's board never hears Ella's message. One of them must change their group number so that they match.
:::
:::

## Agreeing what messages mean {#sec-protocol}

The number 1 does not mean "heart" by itself. It means "heart" because the sender and the receiver **agreed** that it would. If we want several different messages, we need a table of codes, and both sides must use the same one.

::: definition Protocol {#def-protocol}
A **protocol** is a set of rules that both sides of a conversation agree on: what each message means, and what to do when it arrives. Without a shared protocol, messages arrive but make no sense.
:::

::: example A mood messenger {#ex-mood}
Pairs of friends agree this code: 1 = happy, 2 = sad, 3 = "call me". Button A sends happy, B sends sad, and A+B sends "call me". Write the program for both boards.

::: solution
```text
on start
  radio set group 37

on button A pressed
  radio send number 1

on button B pressed
  radio send number 2

on button A+B pressed
  radio send number 3

on radio received receivedNumber
  if receivedNumber = 1 then
    show icon ☺
  else
    if receivedNumber = 2 then
      show icon ☹
    else
      if receivedNumber = 3 then
        show string "Call me"
      else
        show string "?"
```

The receiver compares the number with each code in turn. The last `else` catches any number that is not in the code table and shows a question mark, so that a mistake or a stray message from another program is noticed instead of being shown as something it is not.
:::
:::

::: widget flowchart
nodes: s,start,Message arrives; a,io,Input receivedNumber; d1,decision,receivedNumber = 1?; h,io,Output "happy face"; d2,decision,receivedNumber = 2?; sd,io,Output "sad face"; d3,decision,receivedNumber = 3?; c,io,Output "Call me"; q,io,Output "?"; e,stop,Done
edges: s>a>d1; d1>h,Yes; d1>d2,No; d2>sd,Yes; d2>d3,No; d3>c,Yes; d3>q,No; h>e; sd>e; c>e; q>e
inputs: 2
caption: The receiver of the mood messenger as a flowchart. A 2 has arrived: step through and see which questions are asked before the answer is found. Then think it through for a 3 and for a 5. How many diamonds does a 5 pass through?
:::

Text messages need no code table: the word itself is the message.

::: example A tiny text messenger {#ex-text}
Write a program that sends "Hi!" with A and "Bye!" with B, and scrolls any text that arrives.

::: solution
```text
on start
  radio set group 37

on button A pressed
  radio send string "Hi!"

on button B pressed
  radio send string "Bye!"

on radio received receivedString
  show string receivedString
```

`receivedString` holds whatever text arrived, so the receiver can show any message without knowing in advance what it will be. The protocol here is simpler: "a string is something to show".
:::
:::

::: intuition Radio messages are not private
Anyone nearby with a micro:bit set to your group can read your messages, and they can send messages to your board too. That is fine for games and greetings. But treat it like shouting across a playground: never send anything private by radio, such as where you live, a password or anything about another person you would not say to their face. Be kind in what you send, just as online ([[digital-citizenship]]). If a message arrives that upsets you, tell a trusted adult.
:::

## A two-player game {#sec-game}

::: example Rock, paper, scissors {#ex-rps}
Two players each shake their micro:bit at the same moment. Each board picks rock (1), paper (2) or scissors (3) at random, shows it, sends it to the other board, and then works out who won. Write the program, and check it gives the right answer for every pair of choices.

::: solution
```text
on start
  radio set group 42
  set mine to 0

on shake
  set mine to (pick random 1 to 3)
  show number mine
  radio send number mine

on radio received receivedNumber
  pause (ms) 1000
  if mine = receivedNumber then
    show string "Draw"
  else
    if (mine = 1 and receivedNumber = 3) or (mine = 2 and receivedNumber = 1) or (mine = 3 and receivedNumber = 2) then
      show icon ✓
    else
      show icon ✗
```

Rock beats scissors (1 beats 3), paper beats rock (2 beats 1), scissors beats paper (3 beats 2). The big `or` condition lists exactly these three winning pairs. Checking all nine pairs:

| mine | theirs | result |
|---|---|---|
| rock 1 | rock 1 | draw |
| rock 1 | paper 2 | lose |
| rock 1 | scissors 3 | **win** |
| paper 2 | rock 1 | **win** |
| paper 2 | paper 2 | draw |
| paper 2 | scissors 3 | lose |
| scissors 3 | rock 1 | lose |
| scissors 3 | paper 2 | **win** |
| scissors 3 | scissors 3 | draw |

Each board judges from its own side, so when one board shows a tick, the other shows a cross. The `pause` gives the players a second to see what was thrown before the result appears.

There is a catch: the receiving board uses `mine`, its own choice. If the players do not shake at the same moment, a message can arrive before the other board has chosen, and it is judged against the **old** value of `mine` from the last round. Counting "1, 2, 3, shake!" out loud is part of the protocol!
:::
:::

Many games pass a turn from one player to another. The state machine below is **hot potato**: the board that has the potato shows it, and pressing A passes it by sending a message.

::: widget fsm
states: Have=I have the potato; Wait=The other board has it
start: Have
transitions: Have,press_A,Wait; Wait,message_arrives,Have
caption: One board's point of view. Press "press_A" to send the potato away, then "message_arrives" when the other player sends it back. What happens if you press "press_A" while you are waiting? There is no arrow: this board does not have the potato, so its program must ignore the button. In blocks, that means a variable such as `potato` (1 or 0) and `if potato = 1 then` inside `on button A pressed`.
:::

::: quiz
In the rock, paper, scissors game, Ana's board chose 2 (paper) and receives a 3 (scissors). What does Ana's board show?
- [ ] a tick
- [x] a cross
- [ ] "Draw"
::: solution
2 and 3 are different, so it is not a draw. The winning pairs are (1, 3), (2, 1) and (3, 2); (2, 3) is not one of them, so the `else` part runs and Ana's board shows a cross. Scissors cut paper: Ana lost.
:::
:::

::: history
Sending messages without carrying them began with the electric telegraph. In 1844 Samuel Morse sent the message "What hath God wrought" along a wire from Washington to Baltimore in the United States, using his code of dots and dashes. Each letter had an agreed pattern: a protocol, like our code table. In 1901 Guglielmo Marconi's team sent a radio signal across the Atlantic Ocean, from England to Newfoundland in Canada, with no wire at all: the letter S in Morse code, three dots. Wi-Fi, Bluetooth, mobile phones and the micro:bit's radio all grew from that idea.
:::

## Try it yourself

**A remote thermometer.** One micro:bit goes outside the window (in a sandwich bag, with its battery pack) and sends the temperature once a minute with `radio send value "temp" = temperature (°C)`. The other stays inside and shows it when it arrives:

```text
on radio received name value
  if name = "temp" then
    show number value
```

How far apart can the boards be before the messages stop arriving? Does a wall make a difference?

**Hot potato.** Build the hot potato game from the state machine above for two or more players in the same group. To make it exciting, have the board with the potato count down a random time (`pick random 3 to 10` seconds) and play a sad sound if the time runs out before it is passed on.

## Where this leads

In [[physical-computing/building-a-gadget]] radio becomes part of a bigger project, such as a reaction game for two players. Messages, groups and protocols are the beginning of networks: [[how-the-internet-works]] shows how messages are cut into packets and sent across the world, and [[safe-online]] and [[digital-citizenship]] look at being safe and kind when we communicate.

::: summary
- Every micro:bit has a **radio**. `radio send number`, `radio send string` and `radio send value` send messages; `on radio received …` handlers receive them.
- A message goes to **every other** board in range in the **same group**, not to the sender. Set the group with `radio set group` in `on start` on every board.
- Sender and receiver must use the same **kind** of message: numbers to a number handler, strings to a string handler.
- A **protocol** is an agreement about what messages mean, such as a code table (1 = happy, 2 = sad). Handle unexpected messages too.
- Two-player games need timing to be part of the protocol: who sends when, and what to do if a message arrives at the wrong moment.
- Radio messages are not private: never send personal information, and be kind.
:::

## Exercises

::: exercise Will it arrive? {level=1}
For each pair of boards, will a message sent by the first reach the second?

1. Both in group 7.
2. One in group 7, the other in group 8.
3. Both in group 7, but the second has not been switched on.

::: solution
1. **Yes**: same group. 2. **No**: different groups. 3. **No**: a board must be switched on and running its program to receive anything.
:::
:::

::: exercise What is shown? {level=1}
The receiving board has this handler. What does it show when the number 42 arrives?

```text
on radio received receivedNumber
  show number receivedNumber
```

::: solution
`receivedNumber` holds the number that arrived, so it shows **42** (scrolling, because it has two digits).
:::
:::

::: exercise How many receive it? {level=1 check="2"}
Six micro:bits are switched on and running radio programs. Boards 1, 2 and 3 are in group 5; boards 4, 5 and 6 are in group 50. Board 2 sends a number. How many boards receive it? (Enter the number.)

::: solution
Only the **other** boards in group 5 receive it: boards 1 and 3. Board 2 is the sender and does not receive its own message; boards 4, 5 and 6 are in a different group. Answer: **2**.
:::
:::

::: exercise Decode the messages {level=2}
Using the mood messenger of [[#ex-mood]], the numbers 3, 1 and 5 arrive one after another. What does the receiving board show for each?

::: solution
3 → **"Call me"** scrolls across. 1 → a **happy face**. 5 is not in the code table: the last `else` runs and shows a **question mark**.
:::
:::

::: exercise The message that was ignored {level=2}
Priya and Sam are both in group 12. Priya's board sends with:

```text
on button A pressed
  radio send string "1"
```

Sam's board has:

```text
on radio received receivedNumber
  show icon ♥
```

Priya presses A, but no heart appears. Why? Give two different ways to fix it.

::: solution
Priya sends a **string** (the text "1"), but Sam's handler only receives **numbers**. The message arrives, but there is no handler for strings, so nothing happens.

Fix 1: Priya changes her block to `radio send number 1`.

Fix 2: Sam adds a handler for strings:

```text
on radio received receivedString
  show icon ♥
```

Either works; the point is that both sides must agree on the kind of message. That agreement is part of their protocol.
:::
:::

::: exercise Who wins? {level=2}
Using the rock, paper, scissors program in [[#ex-rps]], what does **each** board show in these rounds?

1. Board X chose 3, board Y chose 3.
2. Board X chose 1, board Y chose 2.
3. Board X chose 3, board Y chose 2.

::: solution
1. Both chose scissors: both show **"Draw"**.
2. X has rock, Y has paper. Paper wraps rock: Y wins. X's pair (1, 2) is not a winning pair, so X shows a **cross**; Y's pair (2, 1) is, so Y shows a **tick**.
3. X has scissors, Y has paper. Scissors cut paper: X shows a **tick** (pair (3, 2)), Y shows a **cross** (pair (2, 3)).
:::
:::

::: exercise A class vote {level=3 check="5"}
The teacher's micro:bit counts votes. Each pupil's board sends 1 for "yes" (button A) or 2 for "no" (button B). The teacher's board runs:

```text
on start
  radio set group 99
  set yes to 0
  set no to 0

on radio received receivedNumber
  if receivedNumber = 1 then
    change yes by 1
  else
    if receivedNumber = 2 then
      change no by 1

on button A pressed
  show number yes

on button B pressed
  show number no
```

The messages that arrive are 1, 2, 1, 1, 2, 1, 1. (a) What number does the teacher's board show when the teacher presses A? (Enter this number.) (b) The vote was about which game to play at break, and Leo pressed A on his board four times. What is wrong with the voting system, and how could the pupils' program stop it?

::: solution
(a) Count the 1s: 1, 1, 1, 1, 1 — **5** "yes" votes (and 2 "no" votes).

(b) Every press sends another vote, so one pupil can vote many times. A fairer pupil program remembers whether it has voted:

```text
on start
  radio set group 99
  set voted to 0

on button A pressed
  if voted = 0 then
    radio send number 1
    set voted to 1
    show icon ✓
```

(and the same for B, sending 2). Each board can now send only one vote. Even this can be got round, for example by pressing the reset button, so real elections need much more careful protocols. Thinking "how could someone cheat?" is an important part of designing any system.
:::
:::

::: exercise A secret code {level=3}
Two friends want to send their mood without others in the group understanding. They agree a different code table: 7 = happy, 13 = sad, 21 = "call me". (a) What must change in the program of [[#ex-mood]]? (b) Is this now safe for sending secrets? Explain.

::: solution
(a) In the senders, `radio send number 1`, `2` and `3` become `7`, `13` and `21`; in the receiver, the three comparisons become `receivedNumber = 7`, `= 13` and `= 21`. Both boards must change together, because the code table is part of their protocol.

(b) **No.** Anyone in the same group still receives the numbers. After a few days of watching which number arrives when the friends look happy, they could work out the code. Changing the code table hides the meaning a little, but it is not real secrecy, and the radio is not private. Keep secrets off the radio. (How real messages are protected is in [[networks-and-security]].)
:::
:::
