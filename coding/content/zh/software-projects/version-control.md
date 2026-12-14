几乎任何一个没有用过版本控制的学生，打开他的项目文件夹，你都会看到类似这样的东西：`quiz.py`、`quiz_old.py`、`quiz_v2.py`、`quiz_v2_working.py`、`quiz_FINAL.py`、`quiz_FINAL2.py` 和 `quiz backup DO NOT DELETE.py`。哪一个是最新的？上周二，在那次弄坏计分的修改之前，能正常运行的是哪一个？`v2_working` 和 `FINAL` 到底有什么不同？没有人知道，包括这个学生自己。而当笔记本电脑在截止日期前一周丢失时，七份副本也全都跟着没了。

**版本控制**一次就解决了所有这些问题。它记录你对项目所作的每一次修改，并附上一条说明为什么修改的信息，这样你就可以查看全部历史，比较任意两个版本，撤销几周前的错误，试验一个想法而不危及能运行的版本，把自己的工作与别人的合并，并在另一台计算机上安全地保存一份副本。职业开发者对每个项目都使用它，不论多小，你也应该这样做：它是最常挽救学校项目的那一个习惯。它也是证据。一串注明日期的提交，比你事后写的任何东西都更令人信服地向考官展示，你的项目是怎样一次迭代一次迭代地发展起来的。

本章讲授 **Git**，它是目前使用最广的版本控制系统。我们跟随普丽娅，看她把 Quizzer 纳入版本控制，从第一次提交，直到与第二台计算机共享。这里显示的每条命令都用 Git 2.53 运行过，输出原样照录；Git 的措辞在不同版本之间会稍有变化，而像 `3d26cbb` 这样的七个字符的代码，在你的计算机上会不一样，因为它们取决于你的名字、时间和内容。

## 仓库与提交 {#sec-commits}

::: definition 仓库与提交 {#def-commit}
**仓库**（repository，简称 **repo**）是一个项目文件夹连同它的完整历史，Git 把历史保存在一个名为 `.git` 的隐藏子文件夹里。**提交**（commit）是在某一时刻为项目所有受跟踪的文件保存的一份快照，连同作者、日期、一条描述修改内容的**提交说明**，以及指向它所来自的那个（或那些）提交的链接，后者叫作它的**父提交**。每个提交都用一个**哈希值**来标识：这是根据提交的内容计算出来的40个字符的十六进制代码，通常缩写为前七个字符。
:::

因为哈希值是根据提交中的一切计算出来的——文件、说明、作者、日期和父提交的哈希值——所以没有两个不同的提交具有相同的哈希值，而且谁也不能悄悄修改一个旧的提交，而不改变它的哈希值以及它之后每一个提交的哈希值。Git 中的历史是一条由快照组成的链，每个快照都指向前一个。

在第一次提交之前，要告诉 Git 你是谁，每台计算机只需要做一次：

```console
$ git config --global user.name "Priya Shah"
$ git config --global user.email "priya@example.com"
```

然后，在项目文件夹里，`git init` 创建一个空的仓库：

```console
$ git init
Initialized empty Git repository in /home/priya/quizzer/.git/
```

（路径就是你的文件夹所在的位置。）文件夹看起来还和原来一样；只是多了一个隐藏的 `.git` 文件夹。Git 现在还没有跟踪任何文件。

### 一处修改可能所在的三个地方

作一次提交需要两步，其中的原因值得弄明白。Git 保存着你的工作的三个版本：**工作目录**（你编辑的文件）、**暂存区**（也叫**索引**：你选定要放进下一次提交的修改），以及**仓库**（各个提交）。`git add` 把修改从工作目录复制到暂存区；`git commit` 把暂存区中的一切变成一个提交。有了暂存区，你就可以把相关的修改一起提交，而把无关的修改留给另一次提交——一处修改，一次提交，一条说明。

::: widget fsm
states: U=未跟踪; M=已修改; S=已暂存; C=已提交
start: U
transitions: U,add,S; S,commit,C; C,编辑,M; M,add,S; M,restore,C; S,取消暂存,M; S,编辑,S
caption: 一个文件在 Git 中的一生。新文件是*未跟踪*的；`git add` 把它暂存；`git commit` 把它记录下来，文件就变成*已提交*（与上一次提交相比没有改变）。按**编辑**来修改它：它变成*已修改*，这时你可以把修改暂存（**add**），也可以把它丢掉（**restore**，`git restore file`）。**取消暂存**（`git restore --staged file`）把一处修改从暂存区中拿出来，但不会丢失它。让文件沿着这个循环走两圈：你所作的每一次真实的修改，都遵循这个循环。
:::

::: example 第一次提交 {#ex-first-commit}
普丽娅创建了 `quiz.py`，其中有一个简单的 `check_answer` 初版，并把它提交。写出各条命令以及 Git 的回应。
::: solution
`quiz.py`：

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

每当你不确定情况处于什么状态时，就运行 `git status`：它会说明你在哪个分支上，哪些文件未跟踪、已修改或已暂存，而且通常会建议下一条命令。执行 `git add` 之后，文件从“Untracked files”（未跟踪的文件）移到了“Changes to be committed”（要提交的修改）。提交命令的回应给出了分支（`main`），注明这是第一个提交，即**根提交**（root-commit），并显示它的短哈希值 `3d26cbb` 和提交说明（Add check_answer for exact matches，意思是“添加要求完全一致的 check_answer”）。`-m` 用来在命令行中写出说明；如果不写，Git 会打开一个编辑器让你输入。
:::
:::

### 编写提交说明

说明是提交中写给人看的部分——通常就是写给几周以后的你自己，那时你正在寻找弄坏了某个东西的修改。如果一列说明都是“更新”“修复”“又改了一些”“asdf”，这样的历史谁也用不上。

::: theorem 怎样才是好的提交 {#thm-good-commit}
一个好的提交包含**一处**逻辑上的修改，让程序保持**能运行**，并且它的说明的第一行（最多约50个字符）写出**这次修改做了什么**，写成指令的形式（“Add…”添加……、“Fix…”修复……、“Ignore…”忽略……）。如果需要更多解释——尤其是*为什么*——就空一行，再另写一段。
:::

::: proof
历史有两种用途：*找到*一处修改（阅读 `git log --oneline` 显示的一行一条的摘要），以及*撤销*或*重用*一处修改。要找得到，第一行就要简短、具体，而且写法一致；指令的形式与 Git 自己的说明一致（“Merge branch…”合并分支、“Revert…”还原），读起来也很自然，就像“这次提交将*添加 check_answer*”。要撤销，就需要每次提交只有一处修改：如果一次提交把修复缺陷和新功能混在一起，还原它就会把两者都去掉。而如果一次提交让程序处于坏掉的状态，以后的缺陷就更难找，因为检出旧版本时，得到的不再是可以用来测试的、能运行的程序。
:::

| 不好的说明 | 更好的说明 |
|---|---|
| `东西` | `从 CSV 文件加载题目` |
| `修好了` | `修复题目文件为空时的崩溃` |
| `改了测验和教师部分还有csv` | 三次提交，每处修改一次 |
| `加了一个函数我觉得可能会更好吧` | `检查答案时忽略大小写和空格` |

## 历史与差异 {#sec-history}

现在，普丽娅按照设计的要求（[[software-projects/design#ex-test-plan]]），让 `check_answer` 忽略大小写和空格。提交之前，她仔细检查自己到底改了什么。

::: example 用 git diff 查看修改 {#ex-diff}
普丽娅编辑 `quiz.py`，添加函数 `normalise`。写出 `git status` 和 `git diff` 报告的内容，然后提交这处修改。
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

`git status --short` 为每个文件给出一行：` M` 表示已修改但还没有暂存。`git diff` 逐行显示工作目录与上一次提交之间的差异：以 `+` 开头的行是添加的，以 `-` 开头的行是删除的，以空格开头的行是没有改变的上下文。`@@ -1,2 +1,6 @@` 的意思是“旧文件的第1–2行变成了新文件的第1–6行”。每次提交之前读一遍自己的差异，是最便宜的代码评审：它能发现忘了删的 `print` 语句、不小心的删除，以及你已经忘记自己作过的修改。（这次的提交说明意思是“检查答案时忽略大小写和空格”。）
:::
:::

第三次提交加入了[[software-projects/design#ex-load]]中的题目加载函数，之后就可以列出历史：

```console
$ git log --oneline
72fe0d3 Load questions from a CSV file
1b7c5f2 Ignore case and spaces when checking answers
3d26cbb Add check_answer for exact matches
```

最新的排在最前面。不带选项的 `git log` 会显示每个提交的完整哈希值、作者和日期：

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

还有两条命令，补全了查看历史的工具箱：`git show <哈希值>` 显示一个提交的说明和差异，`git diff <哈希值1> <哈希值2>` 比较任意两个版本。`HEAD` 是 Git 对你当前所在提交的称呼，`HEAD~1` 是它的前一个提交，所以 `git diff HEAD~1` 显示上一次提交（以及此后的一切）改变了什么。

## 撤销修改 {#sec-undo}

正是版本控制让试验变得安全，因为几乎任何事情都可以撤销。使用哪条命令，取决于修改已经走到了哪一步。

::: definition 撤销的几种方式 {#def-undo}
- 丢弃对某个文件**还没有暂存**的修改，让它回到上一次提交的样子：`git restore <文件>`。
- 把一处修改**从暂存区中拿出来**，但不丢失它：`git restore --staged <文件>`。
- 撤销**已经提交**的修改：`git revert <哈希值>`。它会生成一个*新的*提交，做与旧提交相反的事，所以历史中既记录了错误，也记录了对它的改正。
:::

::: example 还原一个有问题的提交 {#ex-revert}
普丽娅把 `normalise` “整理”成使用 `strip()`，并提交了它，然后发现 "fe" 不再被当作 "Fe" 接受。撤销这个提交。
::: solution
有问题的 `quiz.py` 版本：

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

`strip()` 只去掉两端的空格，也不改变大小写，所以 "fe" 不再与 "Fe" 匹配。`git revert HEAD` 创建了提交 `adef947`，它恢复了原来的 `normalise`；`--no-edit` 表示接受 Git 建议的说明，而不打开编辑器。那个一行的测试表明修复成功了。现在，历史说的是实情——试过一处修改，又把它撤销了（说明中的 Tidy normalise 是“整理 normalise”，Revert 是“还原”）——这比假装它从未发生过更有用，不论是对普丽娅，还是对阅读她的日志的考官。
:::
:::

::: warning 改写已经共享的历史
Git 也有一些命令会从历史中*去掉*提交，例如 `git reset --hard` 和“强制推送”（`git push --force`）。它们有自己的用处，但是 `git reset --hard` 还会丢掉没有提交的工作，而且无法找回；而改写别人已经复制过的提交，会给所有人造成混乱和工作损失。在你有把握之前，请用 `git revert` 来撤销已提交的修改，并且绝不要对共享的分支进行强制推送。
:::

### Git 应该忽略的文件

运行 Python 会产生一个名为 `__pycache__` 的文件夹，里面是编译后的文件。它们是自动产生的，绝不应该提交，但 `git status` 总是把它们列出来：

```console
$ git status --short
?? __pycache__/
```

（`??` 表示未跟踪。）名为 `.gitignore` 的文件列出了 Git 要忽略的文件的模式。普丽娅创建了它，里面只有一行 `__pycache__/`，然后把它提交：

```console
$ git status --short
?? .gitignore
$ git add .gitignore
$ git commit -m "Ignore Python cache folders"
[main b255087] Ignore Python cache folders
 1 file changed, 1 insertion(+)
 create mode 100644 .gitignore
```

通常应该写进 `.gitignore` 的还有：虚拟环境文件夹、编辑器设置、自动生成的大文件，以及最重要的，任何含有密码或密钥的文件。

::: warning 绝不要提交秘密信息
密码、API 密钥或含有真实个人信息的文件，一旦提交，就会留在历史中，即使你在后来的提交中把它删掉——如果仓库哪天被共享或公开，任何人都能找到它。从第一次提交开始，就要把秘密信息放在单独的、列入 `.gitignore` 的文件中，并使用编造的数据来测试。如果秘密信息已经提交过，就要当作它已经泄露：立即更改密码或注销密钥。
:::

## 分支与合并 {#sec-branches}

到目前为止，历史是一条直线。但你常常想做一件可能需要好几次提交的事情——比如教师视图——而又不想影响能运行的测验版本。

::: definition 分支与合并 {#def-branch}
**分支**是一条开发线的名称，它可以移动；它指向这条线上最新的提交，每当你在上面提交时就向前移动。默认的分支通常叫作 `main`。把一个分支**合并**到当前分支，就是把两者自分开以来各自所作的修改结合起来。如果当前分支自分开以来没有移动过，Git 就只是把它向前移动（**快进**，fast-forward）；否则，它会创建一个有两个父提交的**合并提交**。
:::

`git switch -c 名称` 创建一个分支并切换到它上面；`git switch 名称` 在已有的分支之间切换，并改变工作目录中的文件，使之与分支一致。

::: example 功能分支 {#ex-branch}
普丽娅在单独的分支上开始做教师视图。工作进行当中，奥卡福老师请她在样例题目中加入铜，普丽娅在 `main` 上完成了这件事。然后她合并了做好的分支。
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

普丽娅在 `main` 上时，`teacher.py` 根本不在她的工作目录里：在合并之前，它只存在于那个分支上。`git commit -am` 一步就把已跟踪文件的所有修改暂存并提交（它不会添加新文件）。`--graph` 视图把历史画了出来：在 `b255087` 处分开之后，两个分支各有一个提交，而合并提交 `41b6916` 以这两个提交为父提交。（“ort”是 Git 目前使用的合并算法的名称。）因为两个分支修改的是不同的文件，所以 Git 自动把它们结合起来。最后，分支的名称被删除；它的提交则永远留在历史中。
:::
:::

仓库的历史是一个**有向无环图**：每个提交都指向它的一个或几个父提交，而且没有哪个提交能成为自己的祖先（关于一般的图，见[[algorithms-2]]）。下图画出了 Quizzer 到目前为止的历史，箭头从每个提交指向它后面的提交。

::: widget graph
nodes: 3d26cbb@0,1; 1b7c5f2@1,1; 72fe0d3@2,1; 274cd14@3,1; adef947@4,1; b255087@5,1; cded424@6,2; 17a302d@6,0; 41b6916@7,1
edges: 3d26cbb>1b7c5f2; 1b7c5f2>72fe0d3; 72fe0d3>274cd14; 274cd14>adef947; adef947>b255087; b255087>cded424; b255087>17a302d; cded424>41b6916; 17a302d>41b6916
algorithm: topo
caption: 把 Quizzer 的提交画成有向图，每个箭头从一个提交指向在它基础上构建的提交。运行拓扑排序：它列出提交的一种顺序，使每个提交都排在自己的所有父提交之后，`git log` 使用的就是这一类顺序。在分叉处，`cded424` 和 `17a302d` 谁先谁后都可以——两种顺序都有效——但合并提交 `41b6916` 必须排在两者之后，因为它有两个父提交。
:::

## 冲突 {#sec-conflicts}

当两个分支修改的是不同的文件，或者同一个文件的不同部分时，Git 会自动合并。当两者以不同的方式修改了*相同的行*时，Git 无法知道你想要哪个版本，于是它停下来问你。

::: definition 合并冲突 {#def-conflict}
当要合并的两个分支对一个文件的同一部分作了不同的修改时，就会发生**合并冲突**。Git 在文件中用 `<<<<<<<`、`=======` 和 `>>>>>>>` 几行标出有冲突的区域——`=======` 上面是当前分支的版本，下面是另一个分支的版本——在有人把文件编辑成想要的结果、暂存并提交之前，合并都没有完成。
:::

::: algorithm 解决合并冲突 {#alg-conflict}
```text
1. 运行 git status，看哪些文件有冲突（标记为 UU）。
2. 打开每个文件，找到每一个 <<<<<<< 标记。
3. 决定代码应该是什么样：取一方的，取另一方的，或者两者结合。
4. 把这个区域编辑成想要的结果，并删除全部三种标记行。
5. 运行程序和它的测试：合并后的代码必须仍然能工作。
6. 对每个已解决的文件执行 git add，然后用 git commit 完成合并。
```
:::

::: example 两种反馈 {#ex-conflict}
`quiz.py` 中有一个函数 `feedback`，答错时返回 `"Wrong."`（错了）。在分支 `kinder-feedback`（更友善的反馈）上，普丽娅把它改成显示正确答案；同时，在 `main` 上，她把它改成一条鼓励的消息。合并这个分支。
::: solution
```console
$ git merge kinder-feedback
Auto-merging quiz.py
CONFLICT (content): Merge conflict in quiz.py
Automatic merge failed; fix conflicts and then commit the result.
$ git status --short
UU quiz.py
```

现在 `quiz.py` 的末尾是这样的：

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

`HEAD`（当前分支 `main`）中是鼓励的消息（“错了。下次再试试。”）；`kinder-feedback` 显示答案（“不太对——答案是……”）。两个想法都很好，所以普丽娅把它们结合起来，并去掉标记：

```python
def feedback(correct_symbol, ok):
    if ok:
        return "Correct!"
    return "Not quite - the answer is " + correct_symbol + ". Try again next time."
```

她运行自己的测试，然后完成合并：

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

冲突不是错误：它是 Git 拒绝瞎猜。解决冲突是关于程序的一个决定，所以只有人才能作出——这也是[[#alg-conflict]]的第5步很重要的原因。如果解决之后文件中还留着一行 `=======`，那就是一个语法错误；如果你跳过测试，它就会被提交进去。
:::
:::

::: quiz
合并两个分支。分支 A 修改了 `quiz.py` 的第10行；分支 B 修改了同一个文件的第40行，并添加了新文件 `timer.py`。会发生什么？
- [ ] 冲突，因为两个分支都修改了 `quiz.py`。
- [x] Git 自动合并，因为修改的是文件的不同部分。
- [ ] 在把 `timer.py` 添加到分支 A 之前，Git 拒绝合并。
- [ ] 只保留分支 B 的 `quiz.py` 版本。
::: solution
只有当两个分支修改了*相同的*行（或紧挨着的行）时，才会发生冲突。对同一个文件不同部分的修改，以及新文件，都会自动结合起来。不过，任何合并之后运行测试仍然是明智的：两处修改在文本上没有重叠，在含义上仍然可能冲突，例如第40行调用了一个函数，而第10行改变了这个函数的行为。
:::
:::

## 远程仓库 {#sec-remote}

到目前为止，一切都发生在一台计算机上。**远程**仓库是另一台计算机上的副本——通常在互联网上的托管服务，或者学校的服务器上——你把提交发送给它，也从它那里接收提交。它是你的备份，是你在学校和家之间搬运工作的方式，也是团队共享一个项目的方式。

::: definition 克隆、推送与拉取 {#def-remote}
`git clone <网址>` 把整个远程仓库连同它的完整历史复制到一个新文件夹，并以 `origin` 这个名称记住这个远程仓库。`git push`（推送）把你在当前分支上的新提交发送到远程仓库。`git pull`（拉取）从远程仓库取得新的提交，并合并到你的当前分支（`git fetch` 只做取得这一步）。每个克隆都是一个完整的仓库：Git 是**分布式**的版本控制系统。
:::

::: example 学校与家里 {#ex-remote}
普丽娅把她的仓库连接到一个远程仓库并推送。在家里，她克隆了它，在题目中加入氯，再次推送。回到学校，她进行拉取。写出整个过程。（这里的“服务器”是一个文件夹 `../server/quizzer.git`，用来代替托管服务；如果使用真实的服务，地址就是一个网址，例如 `https://git.example.org/priya/quizzer.git`，而且 Git 会要求你登录。）
::: solution
在学校：

```console
$ git remote add origin ../server/quizzer.git
$ git push -u origin main
To ../server/quizzer.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

在家里：

```console
$ git clone server/quizzer.git laptop2
Cloning into 'laptop2'...
done.
```

在 `laptop2` 中，给 `questions.csv` 添加一行之后：

```console
$ git commit -am "Add chlorine"
[main a4426b7] Add chlorine
 1 file changed, 1 insertion(+)
$ git push
To ../server/quizzer.git
   9233e03..a4426b7  main -> main
```

回到学校：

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

第一次推送时的 `-u` 把本地的 `main` 与 `origin/main` 关联起来，所以以后只写 `git push` 或 `git pull`，Git 也知道该去哪里。`9233e03..a4426b7` 的意思是“远程仓库从提交 `9233e03` 移动到了 `a4426b7`”。这次拉取是一次快进，因为自上次推送以来，学校的计算机上没有产生自己的提交。让这一切保持顺畅的习惯是：**坐下时拉取，起身时推送。**
:::
:::

::: history
几乎从有大型程序开始，程序员就在跟踪代码的版本了。1972年，贝尔实验室的马克·罗奇金德（Marc Rochkind）编写了 **SCCS**（源代码控制系统），它存储对文件的每一次修改，使任何以前的版本都可以恢复。沃尔特·蒂奇（Walter Tichy）的 **RCS**（1982年）以及后来的 **CVS**，使版本控制在20世纪80年代和90年代普及开来；**Subversion**（2000年）则成为标准的集中式系统，由一台服务器保存历史。2005年4月，林纳斯·托瓦兹（Linus Torvalds）需要一个新工具，来管理数千名开发者对 Linux 内核的贡献，他用几周时间写出了 **Git** 的第一个版本。Git 是分布式的——每个克隆都有完整的历史——而且使分支和合并又快又便宜。从2008年开始出现的、围绕 Git 建立的托管服务，使它成为世界上大多数软件开发者的日常工具。
:::

## 接下来学什么 {#sec-next}

Git 是[[software-projects/teamwork]]的支柱：几个人共享一个远程仓库，每个人在分支上工作，分支经过评审之后才合并。你的提交历史也是[[software-projects/writing-up-a-project]]的证据：考官可以看到，你的项目是一次迭代一次迭代地成长起来的。当什么东西坏了时，历史可以缩小查找的范围：如果版本5能用而版本12不能用，那么测试两者正中间的版本，几步之内就能找到出问题的提交，这就是[[programming-techniques/debugging-strategies]]中的对半法（Git 甚至用 `git bisect` 把它自动化了）。关于 Git 的完整介绍，包括它的内部原理，见免费图书 *Pro Git*。

::: summary
- **仓库**保存一个项目和它的历史；**提交**是一份快照，带有作者、日期、说明、父提交和**哈希值**。
- 修改从**工作目录**移到**暂存区**（`git add`），再移到仓库（`git commit`）；`git status` 告诉你每样东西在哪里。
- 每次提交只含一处逻辑上的修改，程序仍然能运行，第一行写明这次修改做了什么。
- `git log` 列出历史，`git diff` 显示修改；`git restore` 丢弃没有提交的工作，`git revert` 用一个新的提交来撤销一个提交。
- 用 **`.gitignore`** 忽略自动生成的文件，并且绝不要提交密码、密钥或真实的个人信息。
- **分支**让你可以开发一个功能而不影响 `main`；**合并**把它们结合起来；**冲突**表示你必须决定怎样把对相同几行的修改结合起来。
- **远程**仓库是你的备份，也是团队的汇合点：`clone`、`push`、`pull`——坐下时拉取，起身时推送。
:::

## 习题

::: exercise 正确的命令 {level=1}
写出完成每件事的 Git 命令：(a) 把一个新文件夹变成仓库，开始跟踪；(b) 查看哪些文件有改动；(c) 暂存 `bank.py`；(d) 提交已暂存的修改，说明为 "Add bank module"；(e) 以每个提交一行的形式列出历史。
::: solution
(a) `git init`；(b) `git status`（或 `git status --short`）；(c) `git add bank.py`；(d) `git commit -m "Add bank module"`；(e) `git log --oneline`。
:::
:::

::: exercise 读懂差异 {level=1 check="3"}
在这个差异中，有多少行被*删除*了？（填写这个数。）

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
数一数以 `-` 开头的行：`total = 0`、`for r in results:` 和 `total = total + r`——删除了**3**行，并添加了一行（以 `+` 开头）。表头与此一致：`-1,7` 说明旧的区域是第1–7行（7行），`+1,5` 说明新的区域有5行。4行上下文（以空格开头，其中一行是空白的）在两者中都有，所以旧的区域有 $7 - 4 = 3$ 行被删除，新的区域有 $5 - 4 = 1$ 行是添加的。
:::
:::

::: exercise 更好的说明 {level=1}
改写每条提交说明，使它符合[[#thm-good-commit]]：(a) “改动”；(b) “我修好了什么都不输入就会崩溃的那个缺陷”；(c) “计时器+新颜色+改了 README 里的错别字”。
::: solution
(a) 不知道修改了什么就无法改写——这正是问题所在；例如“为每道题添加30秒计时器”。(b) “修复答案为空时的崩溃”。(c) 分成三次提交：“为每道题添加计时器”“在测验屏幕上使用学校的颜色”“修正 README 中的错别字”。
:::
:::

::: exercise 用哪种撤销？ {level=2}
对每种情况，说出该用哪条命令以及为什么：(a) 你编辑了 `quiz.py`，还没有暂存，想让这处编辑消失；(b) 你误把 `notes.txt` 暂存了，想让它不进入下一次提交，但仍保留在磁盘上；(c) 往前数第三次提交时，你提交了一处弄坏计分的修改，而且此后已经推送过。
::: solution
(a) `git restore quiz.py`——丢弃没有暂存的修改，让文件回到上一次提交的样子。（要想清楚：这处编辑无法找回。）(b) `git restore --staged notes.txt`——把它从暂存区中移出；文件及其内容仍留在工作目录中。(c) `git revert <那个提交的哈希值>`——创建一个撤销它的新提交。因为历史已经推送，可能存在于别人的克隆中，所以你不能改写它；还原则是在历史上增加内容。
:::
:::

::: exercise 预测合并 {level=2}
在 `main` 上，提交 X 修改了 `quiz.py` 的第5行。在分支 `timer` 上，提交 Y 在 `quiz.py` 的末尾添加了一个新函数，提交 Z 创建了 `timer.py`。`git merge timer`（在 `main` 上运行）会引起冲突吗？历史图会是什么样子？
::: solution
没有冲突：两个分支修改的是 `quiz.py` 的不同部分，而 `timer.py` 是新文件。因为 `main` 自分开以来已经移动过（提交 X），所以这不是快进，Git 会创建一个有两个父提交的合并提交。历史图大致是这样的（字母的位置应该是真实的哈希值），X 在一条线上，Y、Z 在另一条线上，由合并提交连在一起：

```text
*   （合并提交）Merge branch 'timer'
|\  
| * Z
| * Y
* | X
|/  
* （分叉点）
```
:::
:::

::: exercise 解决冲突 {level=2}
解决这个冲突，使测验有20道题（客户最新的要求），并让常量保留那个分支上使用的、更清楚的名称。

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

标记行全都去掉了。值来自 `HEAD`，名称来自那个分支。因为常量改了名，所以程序中其他地方凡是用到 `QUESTIONS_PER_QUIZ` 的，也必须改用新名称（那个分支很可能已经改过了），因此在 `git add` 和 `git commit` 之前，要运行程序和它的测试。搜索 `QUESTIONS_PER_QUIZ` 应该什么也找不到。
:::
:::

::: exercise 一天的工作 {level=3}
写出普丽娅从到校到离校应该依次使用的 Git 命令，这一天她要：从远程仓库取得最新版本；为新的“选择主题”功能创建一个分支；在上面作两次提交（一次修改 `quiz.py`，一次添加 `topics.csv`）；切换回 `main`；合并这个分支；删除它；并把所有内容发送到远程仓库。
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

（在各步之间运行 `git status` 总是个好主意，而且她应该在合并之后、推送之前运行测试。）如果这一天里有别人向 `main` 推送过，最后的推送就会被拒绝；这时她要先 `git pull`（合并别人的工作，并解决可能出现的冲突），再测试一次，然后推送。
:::
:::

::: exercise 哈希链 {level=3}
每个提交的哈希值是根据它的内容计算出来的，*其中包括父提交的哈希值*。解释为什么这意味着，只要改变一个月前的提交中的一个字符，此后每个提交的哈希值都会改变，以及为什么这使 Git 的历史值得信赖。然后编写一个简短的 Python 程序来模仿这个思想：用 `hashlib.sha1` 为三条说明计算一条哈希链，每个哈希值都涵盖这条说明和前一个哈希值，并说明改变第一条说明会使三个哈希值全都改变。
::: solution
改变一个旧的提交，就改变了它的内容，所以它的哈希值会改变。它的子提交的内容包含父提交的哈希值，所以子提交的哈希值也会改变，就这样一直传到最新的提交。因此，任何人只要有最新提交的哈希值，就能发现对任何更早提交的任何改动：历史无法被悄悄篡改。（其他能显示篡改痕迹的日志，也以同样的思想为基础。）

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

输出：

```text
['45680bf', '5f5821f', '90f0366']
['7d22f3b', 'e35d15d', '741855c']
```

只有第一条说明改变了（q 变成了大写的 Q），三个哈希值却全都不同。Git 计算哈希值时涵盖的内容远不止说明——还有文件、作者、日期和父提交——但链接的方式正是这样的。
:::
:::
