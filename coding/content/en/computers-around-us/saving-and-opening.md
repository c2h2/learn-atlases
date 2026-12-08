Imagine you build a sandcastle on the beach. It is the best sandcastle ever, with towers and a moat. Then the tide comes in, and the sea washes it away. Tomorrow there will be only flat sand.

Now imagine you draw a picture on paper and put it in a drawer. Tomorrow you open the drawer, and there it is, just as you left it.

Work on a computer can be like the sandcastle or like the picture in the drawer. If you just switch the computer off, your work can be washed away. If you **save** it, it is kept safe, ready for another day. In this lesson we learn how to save our work, give it a good name, and find it and open it again.

## Saving keeps your work {#sec-save}

While you are drawing or writing on a computer, your work is only being held for the moment, like a sandcastle. To keep it, you must save it.

::: definition Saving {#def-save}
To **save** your work means to tell the computer to keep a copy of it, so that it is still there after the computer is switched off.
:::

::: definition File {#def-file}
A **file** is one piece of saved work, such as a picture, a story or a game, kept on the computer with a **name**.
:::

The part of the computer that keeps files safe, even when the power is off, is called **storage**. It is like the drawer for your pictures. A computer can keep thousands of files in its storage.

This picture shows what can happen to a drawing on a computer. Each circle is one way the drawing can be.

::: widget fsm
states: New=new; Changed=not saved; Saved=saved; Off=safe; Lost=lost
start: New
transitions: New,draw,Changed; Changed,draw,Changed; Changed,save,Saved; Saved,draw,Changed; Saved,switch off,Off; Changed,switch off,Lost; Off,open,Saved
caption: The coloured circle shows where your drawing is now. Press the buttons: draw, save, switch off, open. Then press Reset and try draw, then switch off without saving. Which circle do you end up in? Can you get out of it?
:::

::: example Save, then switch off {#ex-saved}
Ana draws a cat, saves it, and switches the computer off. The next day she opens her file. What does she see?

::: solution
Follow the arrows in the picture. **draw** takes us to "not saved". **save** takes us to "saved". **switch off** takes us to "safe": the file is kept in storage. **open** brings the drawing back. Ana sees her **cat**, just as she saved it.
:::
:::

::: example Draw more, forget to save {#ex-forgot}
Ben draws a dog and saves it. Then he adds a red ball to the picture. He switches the computer off without saving again. The next day he opens his file. What does he see?

::: solution
He sees the **dog without the ball**. The file holds the drawing as it was the **last time he saved**. The ball was drawn after that, so it was never saved, and it was lost when the computer went off. In the picture: draw, save, draw takes you back to "not saved", and switching off from there goes to "lost" (the ball is lost; the dog is still safe in the file).
:::
:::

::: theorem Save after every change you want to keep {#thm-save}
A file keeps your work exactly as it was the **last time you saved**. Anything you change after that is kept only if you save again.
:::

::: proof
Saving copies the work into storage at that moment. The computer does not copy it again by itself unless it is told to (some programs are set up to save by themselves every so often, but many are not). So a change made after the last save exists only while the program is open, and switching off throws it away.
:::

::: warning "It will still be there"
Some programs save your work by themselves, and some do not. You cannot always tell which kind you are using. So get into the habit of saving often, and always save before you close a program or switch off. If the computer asks "Do you want to save your changes?", the answer is almost always **Yes**.
:::

## A good name {#sec-name}

When you save something for the first time, the computer asks you for a name. Many programs suggest a name like "Untitled" or "Picture 1". That is not a good name. Next week you will have lots of files called "Picture 1", "Picture 2" and "Picture 3", and you will not know which one is your dinosaur!

::: theorem A good file name {#thm-name}
A good file name says **what** the work is, and often **who** made it: `Mia dinosaur`, `Leo story about my cat`.
:::

::: example Choosing names {#ex-names}
Which is the best name for Sam's drawing of a rocket? `Untitled`, `aaaa`, `Sam rocket`.

::: solution
**`Sam rocket`**. It says who made it and what it is, so Sam (and the teacher) can find it straight away. `Untitled` and `aaaa` tell you nothing about the picture.
:::
:::

## Saving, step by step {#sec-steps}

Different programs look a little different, but saving for the first time usually goes like this. The Save button is often a small picture of an old-fashioned square disk, or the word Save.

::: algorithm Saving your work {#alg-save}
1. Click **Save** (or tap it).
2. Type a good name for your work.
3. Check that the name says what it is. If not, change it.
4. Choose where to keep it: your own **folder**.
5. Click the **Save** button in the box.
:::

::: widget flowchart
nodes: s,start,Start; a,process,Click Save; b,io,Type a name; d,decision,Does the name say what it is?; c,process,Choose your folder; f,process,Click the Save button; e,stop,Stop
edges: s>a>b>d; d>c,Yes; d>b,No; c>f>e
caption: The saving algorithm as a flowchart. Put your finger on Start and follow the arrows. At the diamond, ask the question. If the answer is No, the arrow takes you back to type a better name. Follow it once with the name "Untitled" and once with the name "Mia dinosaur".
:::

::: definition Folder {#def-folder}
A **folder** is a place on a computer where files are kept together, like a drawer or a box for your pictures.
:::

In school, every child might have their own folder, with their name on it. Some schools keep children's work online instead, in a place that you can reach from any computer. It still works the same way: files with names, kept in folders.

## Opening your work again {#sec-open}

::: definition Opening {#def-open}
To **open** a file means to bring saved work back onto the screen so that you can look at it or carry on with it.
:::

::: algorithm Opening your work {#alg-open}
1. Start the program you used, for example the drawing program.
2. Click **Open**.
3. Go to your folder.
4. Look for your file by its name.
5. Double-click the file (or click it and then click Open).
:::

::: example Finding the dinosaur {#ex-find}
Mia's folder has three files: `Mia dinosaur`, `Mia house` and `Mia rainbow`. Which one does she open to carry on with her dinosaur?

::: solution
She double-clicks **`Mia dinosaur`**. Because she gave her files good names, she does not have to open all three to find it. If they were called `Picture 1`, `Picture 2` and `Picture 3`, she might have to open them one by one.
:::
:::

::: quiz
Leo saved his story, then wrote two more sentences, then closed the program without saving. When he opens the story, what will he see?
- [ ] the whole story with the two new sentences
- [x] the story without the two new sentences
- [ ] nothing at all
::: solution
The file holds the story as it was the last time Leo saved. The two new sentences were never saved, so they are not in the file. The rest of the story is safe.
:::
:::

::: intuition For the grown-up
Behind this lesson is a real distinction that children meet again later: work in progress lives in **memory** (RAM), which is cleared when the power goes off, while saved files live in **storage** (a drive, or a server for online storage), which keeps them. Many modern apps autosave, which is convenient but can hide the idea; it is worth letting children save explicitly at least sometimes. The single most useful habit is naming files meaningfully. If your child saves work at home, let them choose the name and find it again the next day themselves.
:::

::: history
Long ago, before computers had storage built into them, people saved their work onto **floppy disks**: flat, square disks that you pushed into a slot in the computer and carried around in your bag. The first ones appeared in 1971 and were about 20 centimetres across, as wide as a small plate. Floppy disks are hardly ever used now, but many programs still show a small picture of one on the Save button.
:::

## Try it yourself

**Sandcastle or drawer?** Away from the screen. Draw a picture on a whiteboard (if you have one) and another on paper. Rub out the whiteboard: that is like work that was not saved. Put the paper in a drawer or folder with your name on it: that is like a saved file. Tomorrow, which one is still there?

**Save and open.** With a grown-up, draw a picture in a drawing program. Save it with a good name in your folder. Close the program. The next day, open it again by yourself and add something new. Remember to save again!

## Where this leads

Next, in [[computers-around-us/hidden-computers]], we hunt for computers that keep information too, such as a washing machine that remembers which programme you chose. In [[binary-and-data]] you will find out how a computer stores pictures and words as numbers, and in [[computer-hardware]] older students look at memory and storage inside the machine.

::: summary
- To **save** is to keep a copy of your work so that it is still there after the computer is switched off.
- A **file** is a piece of saved work with a name; files are kept in **folders** in the computer's **storage**.
- A file holds your work as it was the last time you saved. Save again after changes.
- A good file name says what the work is and who made it.
- To **open** a file, go to your folder, find the file by its name and double-click it.
:::

## Exercises

::: exercise Why save? {level=1}
Why should you save your work before the computer is switched off?

::: solution
Work that is not saved is lost when the computer is switched off. Saved work is kept in a file, so you can open it again another day.
:::
:::

::: exercise Pick a name {level=1}
Which is the best name for Zara's story about a pirate? `Story`, `Zara pirate story`, `xyz`.

::: solution
**`Zara pirate story`**: it says who wrote it and what it is about.
:::
:::

::: exercise Count the files {level=1 check="5"}
Ana's folder has 3 files. She saves 2 new pictures in it, each with a new name. How many files are in her folder now? (Enter the number.)

::: solution
3 + 2 = **5** files.
:::
:::

::: exercise What will Sam see? {level=2}
Sam draws a sun and saves. He draws a tree and saves. He draws a bird and switches off without saving. What will he see when he opens the file?

::: solution
The **sun and the tree**, but no bird. The last save was after the tree. The bird was drawn after that and never saved.
:::
:::

::: exercise In the right order {level=2}
Put these steps for opening a file in the right order: "double-click the file", "start the drawing program", "go to your folder", "click Open".

::: solution
1. Start the drawing program. 2. Click Open. 3. Go to your folder. 4. Double-click the file. (Compare [[#alg-open]].)
:::
:::

::: exercise Follow the arrows {level=2}
In the figure at the start of the lesson, start at "new" and press: draw, save, draw, switch off. Which circle do you end in?

::: solution
draw → "not saved", save → "saved", draw → "not saved", switch off → **"lost"**. The second drawing was not saved. (The first one is still safe in the file, as in [[#ex-forgot]].)
:::
:::

::: exercise Saving again {level=3 check="1"}
Leo saves his picture with the name `Leo castle`. He adds a flag and clicks Save again. The computer does not ask for a name this time. How many files called `Leo castle` are in his folder now? (Enter the number.)

::: solution
**1**. Clicking Save on a file that already has a name puts the new version into the same file, instead of making a new one. The file now has the castle **and** the flag. For the grown-up: "Save as" is the command that makes a new copy with a new name; it is worth showing once, so the difference is clear.
:::
:::

::: exercise Tidy folders {level=3}
Away from the screen. Draw three boxes on paper and label them "Pictures", "Stories" and "Games". Then sort these file names into the boxes: `Mia rocket drawing`, `Mia story about a frog`, `Mia maze game`, `Mia rainbow drawing`, `Mia story about my gran`.

::: solution
- **Pictures:** `Mia rocket drawing`, `Mia rainbow drawing`.
- **Stories:** `Mia story about a frog`, `Mia story about my gran`.
- **Games:** `Mia maze game`.

The good names made this easy: each one says what kind of work it is. Folders inside your own folder work just like these boxes.
:::
:::
