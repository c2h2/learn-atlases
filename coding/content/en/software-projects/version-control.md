Look in the project folder of almost any student who has not used version control and you will find something like this: `quiz.py`, `quiz_old.py`, `quiz_v2.py`, `quiz_v2_working.py`, `quiz_FINAL.py`, `quiz_FINAL2.py` and `quiz backup DO NOT DELETE.py`. Which one is the latest? Which one was working last Tuesday, before the change that broke the scoring? What exactly is different between `v2_working` and `FINAL`? Nobody knows, including the student. And when a laptop is lost the week before the deadline, all seven copies go with it.

**Version control** solves all of these problems at once. It records every change you make to a project, with a message saying why, so that you can see the whole history, compare any two versions, undo a mistake from weeks ago, try out an idea without risking the working version, combine your work with other people's, and keep a copy safely on another computer. Professional developers use it for every project, however small, and so should you: it is the single habit that most often rescues school projects. It is also evidence. A history of dated commits shows an examiner, more convincingly than anything you write afterwards, how your project developed iteration by iteration.

This chapter teaches **Git**, by far the most widely used version control system. We follow Priya as she puts Quizzer under version control, from her first commit to sharing it with a second computer. Every command shown was run with Git 2.53 and its output is shown exactly; Git's wording changes a little between versions, and the seven-character codes such as `3d26cbb` will be different on your computer, because they depend on your name, the time and the content.

## Repositories and commits {#sec-commits}

::: definition Repository and commit {#def-commit}
A **repository** (or **repo**) is a project folder together with its complete history, which Git keeps in a hidden subfolder called `.git`. A **commit** is a saved snapshot of all the project's tracked files at one moment, together with the author, the date, a **commit message** describing the change, and a link to the commit (or commits) it came from, called its **parent**. Each commit is identified by a **hash**: a 40-character hexadecimal code computed from its contents, usually abbreviated to its first seven characters.
:::

Because the hash is computed from everything in the commit — the files, the message, the author, the date and the parent's hash — no two different commits have the same hash, and nobody can quietly change an old commit without changing its hash and the hash of every commit after it. History in Git is a chain of snapshots, each pointing back to the one before.

Before the first commit you tell Git who you are, once per computer:

```console
$ git config --global user.name "Priya Shah"
$ git config --global user.email "priya@example.com"
```

Then, inside the project folder, `git init` creates an empty repository:

```console
$ git init
Initialized empty Git repository in /home/priya/quizzer/.git/
```

(The path is wherever your folder is.) The folder still looks the same; only the hidden `.git` folder is new. Git does not yet track any file.

### The three places a change can be

Making a commit takes two steps, and the reason is worth understanding. Git keeps three versions of your work: the **working directory** (the files you edit), the **staging area** (also called the **index**: the changes you have chosen to go into the next commit), and the **repository** (the commits). `git add` copies a change from the working directory to the staging area; `git commit` turns everything in the staging area into a commit. The staging area lets you commit related changes together and leave unrelated ones for a separate commit — one change, one commit, one message.

::: widget fsm
states: U=Untracked; M=Modified; S=Staged; C=Committed
start: U
transitions: U,add,S; S,commit,C; C,edit,M; M,add,S; M,restore,C; S,unstage,M; S,edit,S
caption: The life of one file in Git. A new file is *Untracked*; `git add` stages it; `git commit` records it, and the file is now *Committed* (unchanged since the last commit). Press **edit** to change it: it becomes *Modified*, and you can either stage the change (**add**) or throw it away (**restore**, `git restore file`). **unstage** (`git restore --staged file`) takes a change back out of the staging area without losing it. Walk the file round the cycle twice: every real change you make follows this loop.
:::

::: example The first commit {#ex-first-commit}
Priya creates `quiz.py` with a first, simple version of `check_answer`, and commits it. Show the commands and Git's responses.
::: solution
`quiz.py`:

```python
def check_answer(given, correct):
    return given == correct
```

```console
$ git status
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	quiz.py

nothing added to commit but untracked files present (use "git add" to track)
$ git add quiz.py
$ git status
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   quiz.py

$ git commit -m "Add check_answer for exact matches"
[main (root-commit) 3d26cbb] Add check_answer for exact matches
 1 file changed, 2 insertions(+)
 create mode 100644 quiz.py
```

`git status` is the command to run whenever you are unsure what state things are in: it says which branch you are on and what is untracked, modified or staged, and it usually suggests the next command. After `git add` the file moves from "Untracked" to "Changes to be committed". The commit's response gives the branch (`main`), notes that this is the first, or **root**, commit, and shows its short hash `3d26cbb` and message. `-m` gives the message on the command line; without it, Git opens an editor for you to type one.
:::
:::

### Writing commit messages

The message is the part of a commit written for humans — usually for you, weeks later, searching for the change that broke something. A list of messages reading "update", "fix", "more changes", "asdf" is a history nobody can use.

::: theorem What makes a good commit {#thm-good-commit}
A good commit contains **one** logical change, leaves the program **working**, and has a message whose first line (at most about 50 characters) says **what the change does**, written as an instruction ("Add…", "Fix…", "Ignore…"). If more explanation is needed — especially *why* — it goes in a paragraph after a blank line.
:::

::: proof
The history is used in two ways: to *find* a change (reading the one-line summaries, as `git log --oneline` shows them) and to *undo* or *reuse* a change. Finding needs short, specific first lines, written consistently; the instruction form matches Git's own messages ("Merge branch…", "Revert…") and reads naturally as "this commit will *add check_answer*". Undoing needs one change per commit: if a commit mixes a bug fix with a new feature, reverting it removes both. And a commit that leaves the program broken makes it harder to find later bugs, because checking out an old version no longer gives a working program to test.
:::

| poor message | better message |
|---|---|
| `stuff` | `Load questions from a CSV file` |
| `fixed it` | `Fix crash when the question file is empty` |
| `changes to quiz and teacher and also the csv` | three commits, one for each change |
| `Added a function that I think makes it better maybe` | `Ignore case and spaces when checking answers` |

## History and differences {#sec-history}

Priya now makes `check_answer` ignore capital letters and spaces, as her design requires ([[software-projects/design#ex-test-plan]]). Before committing she checks exactly what she has changed.

::: example Seeing a change with git diff {#ex-diff}
Priya edits `quiz.py` to add a `normalise` function. Show what `git status` and `git diff` report, then commit the change.
::: solution
```console
$ git status --short
 M quiz.py
$ git diff
diff --git a/quiz.py b/quiz.py
index 6304d4a..c148f97 100644
--- a/quiz.py
+++ b/quiz.py
@@ -1,2 +1,6 @@
+def normalise(text):
+    return text.replace(" ", "").lower()
+
+
 def check_answer(given, correct):
-    return given == correct
+    return normalise(given) == normalise(correct)
$ git add quiz.py
$ git commit -m "Ignore case and spaces when checking answers"
[main 1b7c5f2] Ignore case and spaces when checking answers
 1 file changed, 5 insertions(+), 1 deletion(-)
```

`git status --short` gives one line per file: ` M` means modified but not yet staged. `git diff` shows the differences between the working directory and the last commit, line by line: lines starting with `+` were added, lines with `-` removed, and lines with a space are unchanged context. `@@ -1,2 +1,6 @@` means "lines 1–2 of the old file have become lines 1–6 of the new one". Reading your own diff before every commit is the cheapest code review there is: it catches leftover `print` statements, accidental deletions and changes you forgot you had made.
:::
:::

After a third commit, which adds the question loader from [[software-projects/design#ex-load]], the history can be listed:

```console
$ git log --oneline
72fe0d3 Load questions from a CSV file
1b7c5f2 Ignore case and spaces when checking answers
3d26cbb Add check_answer for exact matches
```

Newest is first. Plain `git log` shows the full hash, author and date of each commit:

```console
$ git log -2 1b7c5f2
commit 1b7c5f23c191604be9d4fa77596912029c5be32f
Author: Priya Shah <priya@example.com>
Date:   Tue Jan 12 16:30:00 2027 +0000

    Ignore case and spaces when checking answers

commit 3d26cbb34fc4ee7b4e7b16ddfbae965a2cc43bed
Author: Priya Shah <priya@example.com>
Date:   Mon Jan 11 16:30:00 2027 +0000

    Add check_answer for exact matches
```

Two more commands complete the toolkit for looking at history: `git show <hash>` shows one commit's message and its diff, and `git diff <hash1> <hash2>` compares any two versions. `HEAD` is Git's name for the commit you are currently on, and `HEAD~1` the one before it, so `git diff HEAD~1` shows what the last commit (and anything since) changed.

## Undoing changes {#sec-undo}

Version control is what makes it safe to experiment, because almost anything can be undone. Which command to use depends on where the change has got to.

::: definition Ways to undo {#def-undo}
- To discard changes to a file that you have **not yet staged**, returning it to the last commit: `git restore <file>`.
- To take a change **out of the staging area** without losing it: `git restore --staged <file>`.
- To undo a change that has **already been committed**: `git revert <hash>`. This makes a *new* commit that does the opposite of the old one, so the history still records both the mistake and its correction.
:::

::: example Reverting a bad commit {#ex-revert}
Priya "tidies" `normalise` to use `strip()` and commits it, then discovers that "fe" is no longer accepted for "Fe". Undo the commit.
::: solution
The bad version of `quiz.py`:

```python
def normalise(text):
    return text.strip()


def check_answer(given, correct):
    return normalise(given) == normalise(correct)
```

```console
$ git commit -m "Tidy normalise"
[main 274cd14] Tidy normalise
 1 file changed, 1 insertion(+), 1 deletion(-)
$ python3 -c 'import quiz; print(quiz.check_answer("fe", "Fe"))'
False
$ git revert --no-edit HEAD
[main adef947] Revert "Tidy normalise"
 Date: Fri Jan 15 16:30:00 2027 +0000
 1 file changed, 1 insertion(+), 1 deletion(-)
$ python3 -c 'import quiz; print(quiz.check_answer("fe", "Fe"))'
True
$ git log --oneline
adef947 Revert "Tidy normalise"
274cd14 Tidy normalise
72fe0d3 Load questions from a CSV file
1b7c5f2 Ignore case and spaces when checking answers
3d26cbb Add check_answer for exact matches
```

`strip()` removes spaces only at the ends and does not change capital letters, so "fe" no longer matches "Fe". `git revert HEAD` creates commit `adef947`, which restores the previous `normalise`; `--no-edit` accepts Git's suggested message instead of opening an editor. The one-line test shows the fix worked. The history now tells the truth — a change was tried and undone — which is more useful than pretending it never happened, both to Priya and to an examiner reading her log.
:::
:::

::: warning Rewriting history you have shared
Git also has commands that *remove* commits from history, such as `git reset --hard` and "force pushing" (`git push --force`). They have their uses, but `git reset --hard` also throws away uncommitted work with no way back, and rewriting commits that others have already copied causes confusion and lost work for everyone. Until you are confident, use `git revert` to undo committed changes, and never force-push to a shared branch.
:::

### Files Git should ignore

Running Python creates a `__pycache__` folder of compiled files. They are produced automatically and should never be committed, but `git status` keeps listing them:

```console
$ git status --short
?? __pycache__/
```

(`??` means untracked.) A file called `.gitignore` lists patterns of files for Git to ignore. Priya creates it with one line, `__pycache__/`, and commits it:

```console
$ git status --short
?? .gitignore
$ git add .gitignore
$ git commit -m "Ignore Python cache folders"
[main b255087] Ignore Python cache folders
 1 file changed, 1 insertion(+)
 create mode 100644 .gitignore
```

Other things that usually belong in `.gitignore`: virtual environment folders, editor settings, large generated files, and above all any file containing passwords or keys.

::: warning Never commit secrets
A password, an API key or a file of real people's personal data, once committed, stays in the history even if you delete it in a later commit — and if the repository is ever shared or made public, anyone can find it. Keep secrets in a separate file listed in `.gitignore` from the very first commit, and use made-up data for testing. If a secret is ever committed, treat it as exposed: change the password or cancel the key at once.
:::

## Branches and merging {#sec-branches}

So far history has been a straight line. Often, though, you want to work on something that may take several commits — the teacher view, say — without disturbing the working version of the quiz.

::: definition Branch and merge {#def-branch}
A **branch** is a movable name for a line of development; it points to the latest commit on that line, and moves forward each time you commit on it. The default branch is usually called `main`. **Merging** a branch into the current one combines the changes made on both since they split. If the current branch has not moved since the split, Git simply moves it forward (a **fast-forward**); otherwise it creates a **merge commit** with two parents.
:::

`git switch -c name` creates a branch and moves onto it; `git switch name` moves between existing branches, changing the files in the working directory to match.

::: example A feature branch {#ex-branch}
Priya starts the teacher view on its own branch. While it is in progress, Ms Okafor asks for copper to be added to the sample questions, which Priya does on `main`. Then she merges the finished branch.
::: solution
```console
$ git switch -c teacher-view
Switched to a new branch 'teacher-view'
$ git add teacher.py
$ git commit -m "Add weakest() for the teacher view"
[teacher-view cded424] Add weakest() for the teacher view
 1 file changed, 3 insertions(+)
 create mode 100644 teacher.py
$ git switch main
Switched to branch 'main'
$ git commit -am "Add copper to the sample questions"
[main 17a302d] Add copper to the sample questions
 1 file changed, 1 insertion(+)
$ git log --oneline --graph --all
* 17a302d Add copper to the sample questions
| * cded424 Add weakest() for the teacher view
|/  
* b255087 Ignore Python cache folders
* adef947 Revert "Tidy normalise"
* 274cd14 Tidy normalise
* 72fe0d3 Load questions from a CSV file
* 1b7c5f2 Ignore case and spaces when checking answers
* 3d26cbb Add check_answer for exact matches
$ git merge --no-edit teacher-view
Merge made by the 'ort' strategy.
 teacher.py | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 teacher.py
$ git log --oneline --graph --all
*   41b6916 Merge branch 'teacher-view'
|\  
| * cded424 Add weakest() for the teacher view
* | 17a302d Add copper to the sample questions
|/  
* b255087 Ignore Python cache folders
* adef947 Revert "Tidy normalise"
* 274cd14 Tidy normalise
* 72fe0d3 Load questions from a CSV file
* 1b7c5f2 Ignore case and spaces when checking answers
* 3d26cbb Add check_answer for exact matches
$ git branch -d teacher-view
Deleted branch teacher-view (was cded424).
```

While Priya was on `main`, `teacher.py` was not in her working directory at all: it exists only on the branch until the merge. `git commit -am` stages every change to already-tracked files and commits in one step (it does not add new files). The `--graph` view draws the history: after the split at `b255087`, the two branches each have one commit, and the merge commit `41b6916` has both as parents. ("ort" is the name of Git's current merge algorithm.) Because the two branches changed different files, Git combined them automatically. Finally the branch name is deleted; its commits stay in the history for ever.
:::
:::

The history of a repository is a **directed acyclic graph**: each commit points to its parent or parents, and no commit can be its own ancestor (see [[algorithms-2]] for graphs in general). The figure below draws Quizzer's history so far with arrows from each commit to the commits that follow it.

::: widget graph
nodes: 3d26cbb@0,1; 1b7c5f2@1,1; 72fe0d3@2,1; 274cd14@3,1; adef947@4,1; b255087@5,1; cded424@6,2; 17a302d@6,0; 41b6916@7,1
edges: 3d26cbb>1b7c5f2; 1b7c5f2>72fe0d3; 72fe0d3>274cd14; 274cd14>adef947; adef947>b255087; b255087>cded424; b255087>17a302d; cded424>41b6916; 17a302d>41b6916
algorithm: topo
caption: Quizzer's commits as a directed graph, each arrow pointing from a commit to one that was built on it. Run the topological sort: it lists the commits in an order in which every commit comes after all its parents, which is the kind of order `git log` uses. At the branch point either `cded424` or `17a302d` may come first — both orders are valid — but the merge commit `41b6916` must come after both, because it has two parents.
:::

## Conflicts {#sec-conflicts}

Git merges automatically when the two branches changed different files, or different parts of the same file. When both changed the *same lines* in different ways, Git cannot know which version you want, and it stops and asks.

::: definition Merge conflict {#def-conflict}
A **merge conflict** occurs when two branches being merged have made different changes to the same part of a file. Git marks the conflicting region in the file between `<<<<<<<`, `=======` and `>>>>>>>` lines — the current branch's version above the `=======`, the other branch's below — and the merge is not finished until a person edits the file to the intended result, stages it and commits.
:::

::: algorithm Resolving a merge conflict {#alg-conflict}
```text
1. Run git status to see which files are in conflict (marked UU).
2. Open each file and find every <<<<<<< marker.
3. Decide what the code should be: one side, the other, or a combination.
4. Edit the region to that result and delete all three kinds of marker line.
5. Run the program and its tests: the merged code must still work.
6. git add each resolved file, then git commit to finish the merge.
```
:::

::: example Two kinds of feedback {#ex-conflict}
`quiz.py` has a function `feedback` returning `"Wrong."` for a wrong answer. On a branch `kinder-feedback`, Priya changes this to show the right answer; meanwhile on `main` she changes it to an encouraging message. Merge the branch.
::: solution
```console
$ git merge kinder-feedback
Auto-merging quiz.py
CONFLICT (content): Merge conflict in quiz.py
Automatic merge failed; fix conflicts and then commit the result.
$ git status --short
UU quiz.py
```

The end of `quiz.py` now reads:

```text
def feedback(correct_symbol, ok):
    if ok:
        return "Correct!"
<<<<<<< HEAD
    return "Wrong. Try again next time."
=======
    return "Not quite - the answer is " + correct_symbol
>>>>>>> kinder-feedback
```

`HEAD` (the current branch, `main`) has the encouraging message; `kinder-feedback` shows the answer. Both ideas are good, so Priya combines them, removing the markers:

```python
def feedback(correct_symbol, ok):
    if ok:
        return "Correct!"
    return "Not quite - the answer is " + correct_symbol + ". Try again next time."
```

She runs her tests, then finishes the merge:

```console
$ git add quiz.py
$ git commit --no-edit
[main 9233e03] Merge branch 'kinder-feedback'
$ git log --oneline --graph
*   9233e03 Merge branch 'kinder-feedback'
|\  
| * 7e6dab1 Show the right answer after a mistake
* | 55d3804 Make the wrong-answer message encouraging
|/  
* 3ed6000 Add feedback messages
*   41b6916 Merge branch 'teacher-view'
|\  
| * cded424 Add weakest() for the teacher view
* | 17a302d Add copper to the sample questions
|/  
* b255087 Ignore Python cache folders
* adef947 Revert "Tidy normalise"
* 274cd14 Tidy normalise
* 72fe0d3 Load questions from a CSV file
* 1b7c5f2 Ignore case and spaces when checking answers
* 3d26cbb Add check_answer for exact matches
```

A conflict is not an error: it is Git refusing to guess. The resolution is a decision about the program, which is why only a person can make it — and why step 5 of [[#alg-conflict]] matters. A resolution that leaves a stray `=======` line in the file is a syntax error that will be committed if you skip the test.
:::
:::

::: quiz
Two branches are merged. Branch A changed line 10 of `quiz.py`; branch B changed line 40 of the same file and added a new file `timer.py`. What happens?
- [ ] A conflict, because both branches changed `quiz.py`.
- [x] Git merges automatically, because the changes are to different parts of the file.
- [ ] Git refuses to merge until `timer.py` is added to branch A.
- [ ] Only branch B's version of `quiz.py` is kept.
::: solution
Conflicts happen only when both branches change the *same* lines (or lines right next to each other). Changes to different parts of one file, and new files, are combined automatically. It is still wise to run the tests after any merge: two changes that do not overlap in the text can still clash in meaning, for example if line 40 calls a function whose behaviour line 10 changed.
:::
:::

## Remote repositories {#sec-remote}

Everything so far has happened on one computer. A **remote** repository is a copy on another computer — usually a hosting service on the internet, or a school server — that you send commits to and receive them from. It is your backup, the way you move work between school and home, and the way a team shares one project.

::: definition Clone, push and pull {#def-remote}
`git clone <url>` copies a whole remote repository, with its complete history, to a new folder and remembers the remote under the name `origin`. `git push` sends your new commits on the current branch to the remote. `git pull` fetches new commits from the remote and merges them into your current branch (`git fetch` does only the fetching). Every clone is a full repository: Git is a **distributed** version control system.
:::

::: example School and home {#ex-remote}
Priya connects her repository to a remote and pushes. At home she clones it, adds chlorine to the questions and pushes again. Back at school, she pulls. Show the session. (Here the "server" is a folder `../server/quizzer.git` standing in for a hosting service; with a real service the address is a URL such as `https://git.example.org/priya/quizzer.git`, and Git asks you to log in.)
::: solution
At school:

```console
$ git remote add origin ../server/quizzer.git
$ git push -u origin main
To ../server/quizzer.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

At home:

```console
$ git clone server/quizzer.git laptop2
Cloning into 'laptop2'...
done.
```

In `laptop2`, after adding a line to `questions.csv`:

```console
$ git commit -am "Add chlorine"
[main a4426b7] Add chlorine
 1 file changed, 1 insertion(+)
$ git push
To ../server/quizzer.git
   9233e03..a4426b7  main -> main
```

Back at school:

```console
$ git pull
From ../server/quizzer
   9233e03..a4426b7  main       -> origin/main
Updating 9233e03..a4426b7
Fast-forward
 questions.csv | 1 +
 1 file changed, 1 insertion(+)
$ git log --oneline -3
a4426b7 Add chlorine
9233e03 Merge branch 'kinder-feedback'
55d3804 Make the wrong-answer message encouraging
```

`-u` on the first push links the local `main` to `origin/main`, so later a plain `git push` or `git pull` knows where to go. `9233e03..a4426b7` means "the remote moved from commit `9233e03` to `a4426b7`". The pull was a fast-forward, because the school computer had made no commits of its own since the last push. The habit that keeps this smooth: **pull when you sit down, push when you get up.**
:::
:::

::: history
Programmers have tracked versions of their code almost as long as there have been large programs. In 1972 Marc Rochkind at Bell Labs wrote **SCCS**, the Source Code Control System, which stored every change to a file so that any earlier version could be recovered. Walter Tichy's **RCS** (1982) and then **CVS** made version control common in the 1980s and 1990s, and **Subversion** (2000) became the standard central system, in which one server holds the history. In April 2005 Linus Torvalds, needing a new tool to manage contributions to the Linux kernel from thousands of developers, wrote the first version of **Git** in a few weeks. Git is distributed — every clone has the whole history — and makes branching and merging fast and cheap. Hosting services built around Git, starting in 2008, made it the everyday tool of most of the world's software developers.
:::

## Where this leads {#sec-next}

Git is the backbone of [[software-projects/teamwork]], where several people share a remote repository, each working on branches that are reviewed before they are merged. Your commit history is also evidence for [[software-projects/writing-up-a-project]]: an examiner can see that your project grew iteration by iteration. When something breaks, history narrows the search: if version 5 worked and version 12 does not, testing the version halfway between finds the guilty commit in a few steps, the halving method of [[programming-techniques/debugging-strategies]] (Git even automates it, with `git bisect`). The full story of Git, including its internals, is in the free book *Pro Git*.

::: summary
- A **repository** holds a project and its history; a **commit** is a snapshot with an author, date, message, parent and **hash**.
- Changes move from the **working directory** to the **staging area** (`git add`) to the repository (`git commit`); `git status` tells you where everything is.
- One logical change per commit, program still working, first line saying what the change does.
- `git log` lists history and `git diff` shows changes; `git restore` discards uncommitted work and `git revert` undoes a commit with a new commit.
- Use **`.gitignore`** for generated files, and never commit passwords, keys or real personal data.
- **Branches** let you develop a feature without disturbing `main`; **merging** combines them, and a **conflict** means you must decide how to combine changes to the same lines.
- A **remote** repository is your backup and your team's meeting point: `clone`, `push`, `pull` — pull when you sit down, push when you get up.
:::

## Exercises

::: exercise The right command {level=1}
Give the Git command for each: (a) start tracking a new folder as a repository; (b) see which files have changed; (c) stage `bank.py`; (d) commit the staged changes with the message "Add bank module"; (e) list the history one commit per line.
::: solution
(a) `git init`; (b) `git status` (or `git status --short`); (c) `git add bank.py`; (d) `git commit -m "Add bank module"`; (e) `git log --oneline`.
:::
:::

::: exercise Read the diff {level=1 check="3"}
How many lines were *removed* in this diff? (Enter the number.)

```text
@@ -1,7 +1,5 @@
 import math
 
 def score(results):
-    total = 0
-    for r in results:
-        total = total + r
+    total = sum(results)
     return total
```
::: solution
Count the lines starting with `-`: `total = 0`, `for r in results:` and `total = total + r` — **3** lines removed, and one line (starting with `+`) added. The header agrees: `-1,7` says the old region was lines 1–7 (7 lines) and `+1,5` that the new region is 5 lines. The 4 context lines (starting with a space, one of them blank) are in both, so the old region had $7 - 4 = 3$ removed lines and the new one $5 - 4 = 1$ added line.
:::
:::

::: exercise Better messages {level=1}
Rewrite each commit message so that it follows [[#thm-good-commit]]: (a) "changes"; (b) "I fixed the bug where it crashed if you typed nothing"; (c) "timer + new colours + fixed typo in README".
::: solution
(a) Impossible to rewrite without knowing the change — which is the problem; for example "Add a 30-second timer to each question". (b) "Fix crash when the answer is empty". (c) Make three commits: "Add a timer to each question", "Use school colours on the quiz screens", "Fix typo in README".
:::
:::

::: exercise Which undo? {level=2}
For each situation, say which command to use and why: (a) you edited `quiz.py`, have not staged it, and want your edit gone; (b) you staged `notes.txt` by mistake and want it out of the next commit but kept on disk; (c) three commits ago you committed a change that broke the scoring, and you have pushed since.
::: solution
(a) `git restore quiz.py` — discards the unstaged change, returning the file to the last commit. (Be sure: the edit cannot be recovered.) (b) `git restore --staged notes.txt` — removes it from the staging area; the file and its contents stay in your working directory. (c) `git revert <hash of that commit>` — creates a new commit undoing it. Because the history has been pushed and may be in other people's clones, you must not rewrite it; reverting adds to the history instead.
:::
:::

::: exercise Predict the merge {level=2}
On `main`, commit X changed line 5 of `quiz.py`. On branch `timer`, commit Y added a new function at the end of `quiz.py` and commit Z created `timer.py`. Will `git merge timer` (run on `main`) cause a conflict? What will the history graph look like?
::: solution
No conflict: the branches changed different parts of `quiz.py`, and `timer.py` is new. Because `main` has moved since the split (commit X), it is not a fast-forward, so Git makes a merge commit with two parents. The graph would look roughly like this (with real hashes in place of the letters), with X on one line and Y, Z on the other, joined by the merge commit:

```text
*   (merge) Merge branch 'timer'
|\  
| * Z
| * Y
* | X
|/  
* (split point)
```
:::
:::

::: exercise Resolve the conflict {level=2}
Resolve this conflict so that the quiz has 20 questions (the client's latest request) and the constant keeps the clearer name used on the branch.

```text
<<<<<<< HEAD
QUESTIONS_PER_QUIZ = 20
=======
QUIZ_LENGTH = 15
>>>>>>> rename-constants
```
::: solution
```python
QUIZ_LENGTH = 20
```

The marker lines are all removed. The value comes from `HEAD` and the name from the branch. Because the constant has been renamed, every use of `QUESTIONS_PER_QUIZ` elsewhere in the program must also use the new name (the branch probably renamed them already), so run the program and its tests before `git add` and `git commit`. A search for `QUESTIONS_PER_QUIZ` should find nothing.
:::
:::

::: exercise A day's work {level=3}
Write the sequence of Git commands Priya should use, from arriving at school to leaving, for this day: she gets the latest version from the remote; creates a branch for a new "topic choice" feature; makes two commits on it (one changing `quiz.py`, one adding `topics.csv`); switches back to `main`; merges the branch; deletes it; and sends everything to the remote.
::: solution
```console
$ git pull
$ git switch -c topic-choice
$ git add quiz.py
$ git commit -m "Let the student choose a topic before the quiz"
$ git add topics.csv
$ git commit -m "Add list of topics"
$ git switch main
$ git merge topic-choice
$ git branch -d topic-choice
$ git push
```

(`git status` between steps is always a good idea, and she should run her tests after the merge and before the push.) If someone else had pushed to `main` during the day, the final push would be refused; she would `git pull` (merging their work, resolving any conflict), test again, and then push.
:::
:::

::: exercise The hash chain {level=3}
Each commit's hash is computed from its contents *including its parent's hash*. Explain why this means that changing a single character in a commit made a month ago changes the hash of every later commit, and why that makes Git's history trustworthy. Then write a short Python program that imitates the idea: compute a chain of hashes for three messages with `hashlib.sha1`, where each hash covers the message and the previous hash, and show that changing the first message changes all three hashes.
::: solution
Changing an old commit changes its contents, so its hash changes. Its child's contents include the parent's hash, so the child's hash changes too, and so on to the newest commit. Anyone holding the hash of the latest commit can therefore detect any change to any earlier commit: the history cannot be altered quietly. (The same idea underlies other tamper-evident logs.)

```python
import hashlib

def chain(messages):
    parent = ""
    hashes = []
    for m in messages:
        h = hashlib.sha1((parent + m).encode()).hexdigest()[:7]
        hashes.append(h)
        parent = h
    return hashes

print(chain(["Add quiz", "Add bank", "Add teacher view"]))
print(chain(["Add Quiz", "Add bank", "Add teacher view"]))
```

Output:

```text
['45680bf', '5f5821f', '90f0366']
['7d22f3b', 'e35d15d', '741855c']
```

Only the first message changed (a capital Q), yet all three hashes differ. Git hashes much more than the message — the files, author, date and parent — but the chaining works in exactly this way.
:::
:::
