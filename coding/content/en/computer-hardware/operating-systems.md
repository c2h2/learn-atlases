You switch on a laptop. A logo appears, then a login screen; you type your password, and your own desktop appears, with your own files. You start some music, open a browser with six tabs, and open your homework. You plug in headphones, and the sound moves to them. You print a page. Through all of it, the music never stutters, the browser never scribbles over your homework, and the printer prints the right page. Yet the laptop has one processor with a few cores, one block of RAM and one storage drive, all shared by everything at once. Who is in charge?

The answer is the **operating system**: the most important program on any computer, and the one you notice least when it is doing its job well. In [[computer-hardware/memory]] we saw that it is the first big program loaded when a computer boots, and in [[computer-hardware/storage]] that it keeps track of files. In this chapter we look at all of its jobs in turn: sharing the processor between programs, sharing memory, organising files, talking to devices, looking after users, and giving us a way to control the computer. We will simulate how programs take turns on the CPU, follow paths through folders, and try a few commands at a command line.

## What an operating system is {#sec-what}

::: definition Operating system {#def-os}
An **operating system** (OS) is the software that manages a computer's hardware and provides services to the programs that run on it. It starts when the computer boots and runs until it is shut down. Every other program — every **application** — runs *on top of* the operating system and asks it whenever it needs to use the hardware.
:::

Examples, as of 2026, include Windows, macOS and Linux on desktop and laptop computers, and Android and iOS on phones and tablets. Games consoles, smart TVs, cars and routers all have operating systems too, though you rarely see them.

A good way to picture a computer is in **layers**. At the bottom is the hardware. On top of it sits the operating system. On top of that are the applications, and at the top is you, the user. Each layer uses the one below it and hides its details from the one above: a drawing app does not need to know which make of graphics chip or storage drive your computer has; it asks the operating system, which knows.

::: widget graph
nodes: User@1,3; Applications@1,2; Operating system@1,1; Hardware@1,0
edges: User-Applications; Applications-Operating system; Operating system-Hardware
caption: The layers of a computer system. Each layer talks only to the layers next to it. Applications never control the hardware directly; they ask the operating system. That is why the same app can run on thousands of different computer models, and why one badly written app cannot easily take over the whole machine.
:::

::: definition The jobs of an operating system {#def-jobs}
An operating system:

1. **manages processes**: it runs several programs at once by sharing the CPU between them (**multitasking**);
2. **manages memory**: it gives each program its own part of RAM, keeps programs out of each other's memory, and frees memory when a program closes;
3. **manages files**: it organises storage into files and folders, and keeps track of where each file is;
4. **manages devices**: it controls input and output devices, such as the keyboard, screen, printer and network, using **device drivers**;
5. **manages users and security**: it keeps user accounts and passwords, and decides who may open which files;
6. **provides a user interface**: it gives people a way to control the computer, such as a desktop with windows, a touch screen or a command line.
:::

The rest of this chapter takes these jobs one at a time.

## Sharing the processor {#sec-processes}

A running program is called a **process**. A modern laptop often has a hundred or more processes running at once — not only the apps you opened, but many small background programs that check for updates, watch the battery, or keep the clock right. With perhaps eight cores, that is far more processes than cores. How can they all run?

They take turns, very fast. The operating system lets one process run on a core for a short **time slice** — a few milliseconds — then pauses it, saves exactly where it had got to (the contents of its registers, including the program counter from [[computer-hardware/fetch-decode-execute]]), and lets another process run. Later, it restores the first process's registers and the process carries on exactly where it stopped, never knowing it was paused. Because the switching happens hundreds of times a second, every program seems to run continuously.

::: definition Multitasking and scheduling {#def-multitasking}
**Multitasking** is running several processes so that they appear to run at the same time, by switching each core rapidly between them. The part of the operating system that decides which process runs next, and for how long, is the **scheduler**. Processes waiting for their turn wait in a **queue**.
:::

One simple and fair way to schedule is **round robin**: processes wait in a queue; the one at the front runs for one time slice; if it has not finished, it goes to the back of the queue.

::: algorithm Round-robin scheduling {#alg-round-robin}
```text
put every process in the queue
while the queue is not empty:
    take the process at the front of the queue
    run it for one time slice (or until it finishes, if that is sooner)
    if it has not finished:
        put it at the back of the queue
```
:::

::: example Three programs taking turns {#ex-round-robin}
One core runs three programs: Music needs 30 ms of CPU time, Browser 10 ms and Game 20 ms. They queue in that order, and each time slice is 10 ms. Simulate round robin. When does each program finish?
::: solution
In Python, a list makes a good queue: `pop(0)` takes the item at the front, and `append` adds an item at the back. Each item is a list of the program's name and the milliseconds of work it still needs.

```python
queue = [["Music", 30], ["Browser", 10], ["Game", 20]]   # [name, ms of work left]
slice_ms = 10
clock = 0
while len(queue) > 0:
    job = queue.pop(0)               # take the program at the front
    run = min(slice_ms, job[1])
    clock = clock + run
    job[1] = job[1] - run
    if job[1] > 0:
        queue.append(job)            # not finished: back of the queue
        print(clock, "ms:", job[0], "paused")
    else:
        print(clock, "ms:", job[0], "finished")
```

Output:

```text
10 ms: Music paused
20 ms: Browser finished
30 ms: Game paused
40 ms: Music paused
50 ms: Game finished
60 ms: Music finished
```

Browser finishes at 20 ms, Game at 50 ms and Music at 60 ms. `min(slice_ms, job[1])` makes a program that needs less than a whole slice run only as long as it needs. Notice that the short Browser job finished early instead of waiting for all 30 ms of Music: that is the point of taking turns. The whole run takes 60 ms, the total of the three jobs — sharing the CPU makes everything *seem* to run at once, but does not create extra CPU time.
:::
:::

::: widget stackqueue
kind: queue
items: Music; Browser; Game
ops: dequeue; enqueue Music; dequeue; dequeue; enqueue Game; dequeue; enqueue Music; dequeue; dequeue
caption: The ready queue of the example, step by step. Each dequeue is the scheduler taking the program at the front to run for one slice; an enqueue puts an unfinished program at the back. Compare each step with a line of the Python output. Why is Browser never put back in the queue?
:::

Real schedulers are cleverer. They give priority to programs you are interacting with, so that typing feels instant, and to sound and video, which must not stutter; and a process that is waiting for something — a key press, a file from the disk, data from the network — is taken out of the queue until it arrives, so that it does not waste time slices doing nothing. [[computer-architecture/operating-systems-in-depth]] compares several scheduling algorithms.

## Sharing memory {#sec-memory}

When you open a program, the operating system finds space in RAM, copies the program's instructions there, and gives it room for its data. While programs run, it must keep them apart: a bug in a game must not overwrite your homework, and a web page must not read the password you are typing into another window. So the operating system gives each process its own area of memory and, with help from the CPU, stops it from reading or writing anyone else's. If a program tries, it is stopped — on many computers with a message that the program "has stopped working" — and the other programs carry on.

When a program closes, its memory is handed back to be reused. And when RAM is full, the operating system uses **virtual memory**, moving parts of programs that have not been used for a while out to storage, as we saw in [[computer-hardware/memory#sec-runs-out]].

::: example Who gets which memory? {#ex-allocate}
A tiny computer has 16 blocks of memory, numbered 0 to 15. The operating system itself uses blocks 0 to 3. Then a music player needing 3 blocks starts, then a browser needing 6, then a game needing 4. The OS gives each program the next free blocks. Which blocks does each get? The browser is then closed. Can a new program needing 5 blocks start?
::: solution
| program | blocks |
|---|---|
| operating system | 0–3 |
| music player | 4–6 |
| browser | 7–12 |
| game | 13–15 |

That uses all 16 blocks. When the browser closes, blocks 7 to 12 — six blocks — become free, so a program needing 5 blocks can start there, in blocks 7 to 11, leaving block 12 free. (If it had needed 7 blocks, no single free area would have been big enough; the operating system would have to use virtual memory, or real systems avoid this problem by splitting programs into pieces called **pages** that can go anywhere — the subject of [[computer-architecture/operating-systems-in-depth]].)
:::
:::

::: quiz
Which of these are jobs of the operating system? Choose all that apply.
- [x] deciding which program runs on the CPU next
- [x] stopping one program from writing into another program's memory
- [ ] checking the spelling in your essay
- [x] keeping track of where each file is stored on the drive
::: solution
Scheduling, memory protection and file management are all operating-system jobs. A spelling checker is part of an application (a word processor), which runs on top of the operating system.
:::
:::

## Files and folders {#sec-files}

Storage is, at bottom, billions of numbered blocks of bytes. The operating system turns this into something people can use: **files** with names, arranged in **folders** (also called **directories**), which can contain other folders. It keeps a record of which blocks belong to which file, how big each file is, when it was changed, and who may open it.

::: definition File, folder and path {#def-path}
A **file** is a named collection of data in storage, such as a document, a photo or a program. A **folder** (or **directory**) holds files and other folders, so the folders form a **tree**. A file's **path** lists the folders you pass through from the top of the tree (the **root**) to reach the file, separated by `/` (or `\` on Windows). The ending of a file name after the last dot, such as `.png` or `.py`, is its **extension**; it tells the operating system what kind of file it is and which app should open it.
:::

::: widget graph
nodes: root@2,3; home@2,2; sam@2,1; school@1,0; music@3,0; science@0,-1; maths@2,-1; volcano.png@0,-2
edges: root>home; home>sam; sam>school; sam>music; school>science; school>maths; science>volcano.png
caption: Part of a folder tree. Follow the arrows from the root to `volcano.png`: root, home, sam, school, science. Writing those folders with slashes between them gives the path `/home/sam/school/science/volcano.png`. What would the path of a file `notes.txt` in the maths folder be?
:::

::: example Taking a path apart {#ex-path}
What does this program print?

```python
path = "/home/sam/school/science/volcano.png"
parts = path.split("/")
print(parts)
print("File name:", parts[-1])
print("Folder:", parts[-2])
print("Extension:", parts[-1].split(".")[-1])
```

::: solution
Output:

```text
['', 'home', 'sam', 'school', 'science', 'volcano.png']
File name: volcano.png
Folder: science
Extension: png
```

`split("/")` cuts the path at every slash. The path starts with a slash (the root), so the first piece is an empty string `''`. Index `-1` means the last item, the file name, and `-2` the one before it, the folder that contains the file. Splitting the file name at dots and taking the last piece gives the extension.
:::
:::

::: warning Deleting a file does not wipe it
When you delete a file, most operating systems first move it to a **recycle bin** or **bin**, from which it can be restored. Even after the bin is emptied, the operating system usually only marks the file's blocks as free to reuse; the bytes stay on the drive until something else is written over them. That is why "undelete" tools can sometimes rescue a lost file, and also why you should never sell or give away an old computer, phone or USB stick without properly resetting or securely wiping it: your photos and messages might still be readable.
:::

::: quiz
A photo has the path `/home/sam/pictures/holiday/beach.jpg`. Which statements are true?
- [x] The photo is in the folder `holiday`.
- [x] The folder `holiday` is inside the folder `pictures`.
- [ ] The file's extension is `holiday`.
- [ ] Moving the photo into `/home/sam/pictures` would not change its path.
::: solution
The last folder in the path, `holiday`, contains the file, and each folder in a path is inside the one before it. The extension is the part of the file name after the dot, `jpg`. A path describes where a file is, so moving the file to another folder changes its path, to `/home/sam/pictures/beach.jpg`.
:::
:::

## Devices, users and the interface {#sec-devices}

### Devices and drivers

There are thousands of different printers, keyboards, cameras, graphics chips and network adapters, and each is controlled in its own way. The operating system cannot know about all of them in advance. Instead, each device comes with a **device driver**: a small program, usually written by the device's maker, that translates the operating system's general requests ("print this page", "what key was pressed?") into the exact signals that particular device understands. When you plug in a new printer, the operating system finds and installs its driver, and from then on every app can print to it in the same way.

Devices also need to get the CPU's attention: a key has been pressed, a file has finished loading, a network message has arrived. They do this by sending an **interrupt**, a signal that makes the CPU pause what it is doing at the end of the current fetch–decode–execute cycle and run a short part of the operating system that deals with the event.

### Users and security

On a shared computer, each person has a **user account** with a username and password (or a fingerprint, a face scan or a PIN). The operating system keeps each user's files private and records **permissions**: who may read, change or run each file. Ordinary accounts cannot change important system settings or install software for everyone; an **administrator** account can. Using an ordinary account for everyday work is safer, because a harmful program started by mistake then has much less power to do damage. Choose a long password that you do not use anywhere else, and lock or log out of a shared computer when you leave it.

### The user interface

The **user interface** is how you control the computer. Most people use a **graphical user interface** (GUI): windows, icons, menus and a pointer on a desktop computer, or taps and swipes on a touch screen. GUIs are easy to learn because you can see your choices. Voice assistants are another kind of interface.

Programmers and system administrators often use a **command-line interface** (CLI) instead: you type commands, and the computer prints its replies. It takes longer to learn, but it is fast, precise, uses very little memory, and commands can be saved in a file and run again to repeat a job automatically.

::: example A few commands {#ex-cli}
These commands work in the terminal of Linux and macOS. What does each one do?

```console
$ mkdir homework
$ cd homework
$ echo "Plan" > ideas.txt
$ ls
ideas.txt
$ cat ideas.txt
Plan
$ mkdir drafts
$ ls
drafts
ideas.txt
```

::: solution
The `$` is the **prompt**, where the computer waits for a command; the lines without `$` are the computer's replies.

- `mkdir homework` makes a new folder (directory) called `homework`.
- `cd homework` changes into it, so that the next commands work inside it.
- `echo "Plan" > ideas.txt` writes the word `Plan` into a new file called `ideas.txt` (the `>` sends the output into the file instead of the screen).
- `ls` lists what the current folder contains: just `ideas.txt`.
- `cat ideas.txt` shows the contents of the file: `Plan`.
- `mkdir drafts` makes another folder, and `ls` now lists both, in alphabetical order.

In a GUI the same job would be: open the file manager, make a new folder, open it, make a text file, type in it and save. Every one of those actions — in the GUI or at the command line — is carried out by the file-management part of the operating system.
:::
:::

::: history
In the 1950s each computer ran one program at a time, and a human operator loaded the next job by hand. Operating systems began as programs that did the operator's work automatically. In 1969 Ken Thompson and Dennis Ritchie at Bell Labs began **Unix**, whose ideas — a tree of folders, everything treated as a file, small commands joined together at a command line — still shape most operating systems today. Graphical desktops with windows, icons and a mouse were developed at Xerox PARC in the 1970s and reached the public with the Apple Macintosh in 1984 and later Microsoft Windows. In 1991 **Linus Torvalds**, a student in Helsinki, released the first version of the **Linux** kernel. Linux and its relatives now run most web servers, the world's fastest supercomputers, and — inside Android — most of the world's phones.
:::

## Where this leads

[[computer-hardware/software-and-languages]] places the operating system among the other kinds of software, and explains how programs are translated so that the operating system can run them. At stage 4, [[computer-architecture/operating-systems-in-depth]] shows how the operating system does its first two jobs: the life of a process, scheduling algorithms compared, interrupts, and memory management with paging and virtual memory.

:::summary
- The **operating system** manages the hardware and provides services to applications; apps ask the OS whenever they need the hardware.
- Its jobs: managing **processes**, **memory**, **files**, **devices**, **users and security**, and providing a **user interface**.
- **Multitasking**: the **scheduler** gives each process short **time slices** on a core, saving and restoring its registers, so that many programs appear to run at once. **Round robin** puts unfinished processes at the back of a queue.
- Memory management gives each program its own part of RAM, protects programs from each other, frees memory when a program closes, and uses **virtual memory** when RAM is full.
- Files are kept in a **tree of folders**; a **path** names the folders from the root to the file; the **extension** says what kind of file it is.
- **Device drivers** let the OS control each make of device; **interrupts** let devices get the CPU's attention.
- **User accounts** and **permissions** keep files private; **GUIs** are easy to learn, **command lines** are fast and can be automated.
:::

## Exercises

::: exercise Which job? {level=1}
Which job of the operating system is being done in each case? (a) You print a letter. (b) Music keeps playing while you browse. (c) You log in with a password. (d) You move a photo into a new folder. (e) A crashed game is stopped without affecting your other apps.
::: solution
(a) device management (the printer driver); (b) process management (multitasking); (c) user management and security; (d) file management; (e) memory management — the game is kept within its own memory, so its crash cannot damage other programs' memory.
:::
:::

::: exercise Reading a path {level=1}
A file has the path `/home/ali/music/band/practice.mp3`. (a) What is the file's name? (b) What is its extension, and what kind of file does that suggest? (c) Which folder contains it directly? (d) How many folders are passed through from the root to reach it?
::: solution
(a) `practice.mp3`; (b) `mp3`, a sound (music) file; (c) `band`; (d) four folders: `home`, `ali`, `music` and `band`.
:::
:::

::: exercise GUI or command line? {level=1}
Give one advantage of a graphical user interface and one advantage of a command-line interface, and say who might prefer each.
::: solution
A GUI is easy to learn, because you can see the options and point at them; most everyday users prefer it. A command line is fast for people who know the commands, precise, uses little memory, and commands can be saved and repeated automatically; programmers and system administrators often prefer it, for example to rename a thousand files at once.
:::
:::

::: exercise Round robin by hand {level=2 check="60"}
Three programs A, B and C need 20 ms, 30 ms and 10 ms of CPU time and queue in that order. The time slice is 10 ms. Using round robin, at what time does B finish? (Enter the number of milliseconds.)
::: solution
A runs 0–10 (10 left, to the back), B 10–20 (20 left), C 20–30 (finished), A 30–40 (finished), B 40–50 (10 left), B 50–60 (finished). B finishes at **60 ms**. Changing the first line of the program in [[#ex-round-robin]] to `queue = [["A", 20], ["B", 30], ["C", 10]]` prints

```text
10 ms: A paused
20 ms: B paused
30 ms: C finished
40 ms: A finished
50 ms: B paused
60 ms: B finished
```
:::
:::

::: exercise Drivers {level=2}
A school buys a new kind of interactive whiteboard. When it is plugged into a classroom computer, nothing happens when the teacher touches the board. Explain, using the word *driver*, what is probably missing and why the operating system cannot cope without it.
::: solution
The computer probably does not have the board's **device driver**. Each device is controlled by its own particular signals, and the operating system cannot know them all in advance. The driver, usually supplied by the maker, translates between the board's signals (such as "touched at this position") and the operating system's general requests and events (such as "the pointer moved here and clicked"). Once the driver is installed, every app can use the board without knowing anything about it.
:::
:::

::: exercise Keeping programs apart {level=2}
Give two reasons why the operating system stops one program from reading or writing another program's memory.
::: solution
- **Reliability:** a bug in one program (for example writing past the end of a list) could otherwise overwrite another program's data or instructions and make it crash or give wrong answers.
- **Security and privacy:** a harmful or nosy program could otherwise read passwords, messages or documents from other programs' memory.

With memory protection, a misbehaving program is stopped on its own and the others carry on.
:::
:::

::: exercise Smaller slices {level=3 check="25"}
Run the round-robin program of [[#ex-round-robin]] with `slice_ms = 5` instead of 10. When does Browser finish now? Why is that later than before, and why might an operating system still choose short time slices? (Enter the number of milliseconds.)
::: solution
The output is

```text
5 ms: Music paused
10 ms: Browser paused
15 ms: Game paused
20 ms: Music paused
25 ms: Browser finished
30 ms: Game paused
35 ms: Music paused
40 ms: Game paused
45 ms: Music paused
50 ms: Game finished
55 ms: Music paused
60 ms: Music finished
```

Browser finishes at **25 ms**, later than the 20 ms with 10 ms slices, because it now has to wait for its second turn behind Music and Game. Short slices are still useful because every program gets a turn sooner, so the computer *responds* quickly — a key press is noticed within a few milliseconds even when many programs are busy. But each switch between processes also costs a little time (saving and loading registers), so slices that are too short waste CPU time on switching. Real operating systems choose a balance.
:::
:::

::: exercise The lost program {level=3}
A student types the round-robin program but leaves out the line `queue.append(job)`. The output is

```text
10 ms: Music paused
20 ms: Browser finished
30 ms: Game paused
```

and the program ends. Explain what has gone wrong, and what this bug would mean in a real operating system.
::: solution
Without `queue.append(job)`, a program that is paused is taken off the queue and never put back. Music and Game each get one slice, are "paused", and vanish; the loop ends when the queue is empty, after only 30 ms, with 20 ms of Music and 10 ms of Game never done. The program still *prints* "paused", which makes the bug easy to miss — the output looks believable unless you check that every program reaches "finished".

In a real operating system this would mean programs that freeze for ever after their first time slice: they would still be in memory, using RAM, but never get the CPU again. Schedulers are among the most carefully tested parts of an operating system for this reason.
:::
:::
