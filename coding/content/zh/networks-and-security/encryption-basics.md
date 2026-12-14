上课时，你给隔着三张课桌的朋友传一张纸条。纸条一路上要经过另外四个人的手，其中任何一个人都可以打开来看。你可以把它折得更紧，或者在外面写上“私人”，但这拦不住好奇的人。你真正想要的是这样一张纸条：*谁*都可以拿着它，但只有你的朋友能**读懂**它。

网络上的数据正是这种处境。在 [[networks-and-security/threats]] 里我们看到，数据包要经过许多路由器和无线链路，控制着其中之一的人，或者接收到 Wi-Fi 信号的人，都能读取没有保护的消息——这种威胁叫作**数据截获**。我们没法阻止数据包经过别人的设备；互联网就是这样工作的。我们能做的，是让数据包除了预定的接收方以外谁也读不懂。这就是**加密**，在 [[networks-and-security/defences]] 的防护措施表格里，它就是应对数据截获的办法。

在这一章里，我们先来看有几千年历史、用铅笔就能操作的密码：**凯撒密码**、**替换密码**，以及一种带密钥词的密码。它们是有趣的谜题，而破解它们能学到密码破译的两个重要思想：**逐个尝试每个密钥**和**频率分析**。然后我们看现代加密有什么不同，最后讲一个巧妙的思想，它让你的浏览器能和一个从未见过的网站商定一个秘密的密钥。如果你在 [[python-2/string-processing]] 里写过凯撒密码，那么主要的程序你已经有了；这一章讲的是它为什么弱，以及强加密需要的是什么。

## 秘密消息的语言 {#sec-words}

::: definition 加密、明文、密文和密钥 {#def-encryption}
**加密**用一种叫作**密码**的方法和一个叫作**密钥**的秘密值，把一条可读的消息（**明文**）变成一条不可读的消息（**密文**）。**解密**把密文变回明文，这需要正确的密钥。
:::

密码是*方法*；密钥是这种方法的*秘密设定*。门锁是个好比方：人人都知道锁是怎么工作的，谁都能买到同一型号的锁，但你家的门只有你的钥匙才能打开。（在这一章里，“密码”指的是加密的方法，不是登录用的口令。）

::: warning 是谜题，不是保护
你会看到，本章前半部分的密码几秒钟就能破解——用手就行，更不用说用计算机了。把它们用在谜题、寻宝游戏和学习上，**绝不要**用来保护任何重要的东西。真正的程序用现代密码来保护数据，这些密码由经过充分测试、广泛使用的库提供，由专家编写和检查；在实际应用中自己发明加密方法是一个众所周知的错误，连专业人员也不例外。
:::

## 凯撒密码 {#sec-caesar}

::: algorithm 凯撒密码 {#alg-caesar}
密钥是一个1到25的整数 $k$，叫作**移位量**。

1. **加密**时，把每个字母换成字母表中往后数 $k$ 位的字母，到 Z 之后再绕回 A。空格和标点保持原样。
2. **解密**时，把每个字母往**回**移 $k$ 位。

把字母编号为 A = 0，B = 1，……，Z = 25，那么位置 $p$ 上的字母变成位置 $(p + k) \bmod 26$ 上的字母，其中 $\bmod$ 的意思是“除以26以后的余数”。
:::

移位量为3时，A 变成 D，B 变成 E，……，W 变成 Z，然后 X 绕回到 A，Y 变成 B，Z 变成 C。绕回是靠除以26取余数完成的：Z 是25，$(25 + 3) \bmod 26 = 28 \bmod 26 = 2$，也就是 C。（像钟表那样绕圈的算术叫作**模运算**。）

::: widget caesar
text: MEET AT THE GATE
shift: 3
mode: encrypt
title: 凯撒密码转盘
caption: 外圈是明文字母表，内圈是按移位量转动过的密文字母表。先加密这条消息（意思是“在大门口见”），再用同样的移位量切换到解密，把它变回来。输入你自己的消息（用英文字母），再试试移位量13：用移位量13加密两次，会得到原来的消息。为什么？
:::

::: example 用 Python 实现凯撒密码 {#ex-caesar}
用移位量3加密 `MEET AT THE GATE`，再把它解密。
::: solution
```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            position = ord(ch) - ord("A")
            new_position = (position + shift) % 26
            result = result + chr(new_position + ord("A"))
        else:
            result = result + ch
    return result

secret = caesar("MEET AT THE GATE", 3)
print(secret)
print(caesar(secret, -3))
print(caesar("SEE YOU AT LUNCH", 7))
```

输出：

```text
PHHW DW WKH JDWH
MEET AT THE GATE
ZLL FVB HA SBUJO
```

`ord(ch) - ord("A")` 把大写字母变成它的位置0–25，`% 26` 负责绕回，`chr(... + ord("A"))` 再把位置变回字母。解密就是用相反的移位量来加密：Python 的 `%` 给出的结果总在0到25之间，连负数也是如此，所以 `(0 - 3) % 26` 是23，A 就变回 X。不是大写字母的字符——这里是空格——原样照抄。
:::
:::

## 破解凯撒密码：尝试每个密钥 {#sec-brute}

假设你截获了 `ZLL FVB HA SBUJO`，却不知道移位量。移位量可能有多少种？只有**25**种（移位量为26或0时什么都不会改变）。所以，全部试一遍就行了。

::: definition 暴力破解 {#def-brute}
对一种密码的**暴力破解**，就是尝试**每一个可能的密钥**，直到有一个给出有意义的明文。它最后总能成功；唯一的问题是要花多长时间，而这取决于可能的密钥有多少个。
:::

::: example 尝试全部25种移位量 {#ex-brute}
用每一种可能的移位量解密 `ZLL FVB HA SBUJO`，找出消息。
::: solution
```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            result = result + chr((ord(ch) - ord("A") + shift) % 26 + ord("A"))
        else:
            result = result + ch
    return result

secret = "ZLL FVB HA SBUJO"
for shift in range(1, 26):
    print(shift, caesar(secret, -shift))
```

输出：

```text
1 YKK EUA GZ RATIN
2 XJJ DTZ FY QZSHM
3 WII CSY EX PYRGL
4 VHH BRX DW OXQFK
5 UGG AQW CV NWPEJ
6 TFF ZPV BU MVODI
7 SEE YOU AT LUNCH
8 RDD XNT ZS KTMBG
9 QCC WMS YR JSLAF
10 PBB VLR XQ IRKZE
11 OAA UKQ WP HQJYD
12 NZZ TJP VO GPIXC
13 MYY SIO UN FOHWB
14 LXX RHN TM ENGVA
15 KWW QGM SL DMFUZ
16 JVV PFL RK CLETY
17 IUU OEK QJ BKDSX
18 HTT NDJ PI AJCRW
19 GSS MCI OH ZIBQV
20 FRR LBH NG YHAPU
21 EQQ KAG MF XGZOT
22 DPP JZF LE WFYNS
23 COO IYE KD VEXMR
24 BNN HXD JC UDWLQ
25 AMM GWC IB TCVKP
```

只有一行是英文：移位量**7**得到 `SEE YOU AT LUNCH`（午饭时见）。人几秒钟就能看出来，计算机也可以，只要检查哪一行包含常见的英文单词。只有25个密钥的凯撒密码，根本谈不上真正的保护。
:::
:::

密码转盘也能做同样的事：这里一开始就显示出所有移位量的列表。

::: widget caesar
text: XLI QIIXMRK MW EX RSSR
shift: 1
mode: decrypt
brute: true
title: 暴力破解
caption: 一条截获的消息，同时用全部25种移位量解密。找出唯一一行英文——它对应的就是密钥。然后输入你自己的消息，在上面的第一个转盘上用任意移位量加密，再把结果粘贴到这里：暴力破解的列表马上就能破解它。
:::

::: quiz
为什么凯撒密码能这么快就被暴力破解？
- [ ] 因为移位量总是3
- [x] 因为只有25个可能的密钥要尝试
- [ ] 因为空格没有加密
- [ ] 因为计算机能读懂任何密码
::: solution
有用的移位量只有25种，所以用手全部试一遍也只要几秒钟。（保留空格确实也会帮助破译者，因为它显示了单词的长度，但即使没有空格，试25次也能找到消息。）计算机并不能读懂每一种密码：我们会看到，密钥足够多的密码，在任何合理的时间内都无法暴力破解。
:::
:::

## 更多的密钥：替换密码 {#sec-substitution}

显而易见的改进办法是让密钥多得多。在**替换密码**中，密钥是一整个**打乱的字母表**：每个字母可以换成*任何*别的字母，而不只是往后数固定位数的那一个。例如：

```text
明文：ABCDEFGHIJKLMNOPQRSTUVWXYZ
密文：QWERTYUIOPASDFGHJKLZXCVBNM
```

用这个密钥，`MEET` 变成 `DTTZ`。现在有多少个密钥？

::: theorem 替换密码的密钥数 {#thm-substitution}
26个字母的替换密码，可能的密钥数是
$$
26! = 26 \times 25 \times 24 \times \dots \times 2 \times 1 \approx 4 \times 10^{26}.
$$
:::

::: proof
密钥说明哪个密文字母替换 A，哪个替换 B，依此类推，而且两个明文字母不能共用同一个密文字母（否则就无法解密）。A 的替换字母有26种选择。不管选了哪一个，留给 B 的还剩25个字母，然后 C 有24个，依此类推，到 Z 只剩1个。把这些选择数相乘，得到 $26 \times 25 \times \dots \times 1$，写成 $26!$（“26的阶乘”）。Python 的 `math.factorial(26)` 给出403,291,461,126,605,635,584,000,000，大约是 $4 \times 10^{26}$。（严格地说，其中有一个密钥会让每个字母都保持不变，但在 $4 \times 10^{26}$ 个密钥中少一个，没有什么差别。）
:::

一台每秒尝试十亿个密钥的计算机，要把它们全部试完大约需要**130亿年**——大致相当于宇宙的年龄。暴力破解毫无希望。那么替换密码安全吗？不安全！一千多年以前，它就被一种完全不同的方法破解了。

## 靠数字母来破解密码 {#sec-frequency}

在英文里，各个字母用得并不一样多。在大多数英文文章中，**E** 是最常见的字母，其次是 T、A、O、I、N、S 和 H；J、Q、X 和 Z 这样的字母则很少见。简单的密码每次都把 E 换成同一个密文字母，所以那个密文字母就会是密文中最常见的。这种伪装改变了字母，却没有改变它们的**频率**。

::: definition 频率分析 {#def-frequency}
**频率分析**这样破解密码：数出每个符号在密文中出现的次数，把最常见的符号和这种语言中最常见的字母对应起来（英文中是 E、T、A、O……），再利用常见的单词和规律补全其余部分。
:::

::: example 靠数字母破解凯撒密码 {#ex-frequency}
这条消息用凯撒密码加密，我们不知道移位量：

`DRO DBOKCEBO SC RSNNOX EXNOB DRO DRSBN DBOO LOCSNO DRO YVN QBOOX QKDO. WOOD WO DROBO KD COFOX.`

找出最常见的字母，假定它代表 E，算出移位量并解密——不用尝试每个密钥。
::: solution
```python
secret = "DRO DBOKCEBO SC RSNNOX EXNOB DRO DRSBN DBOO LOCSNO DRO YVN QBOOX QKDO. WOOD WO DROBO KD COFOX."
counts = {}
for ch in secret:
    if "A" <= ch <= "Z":
        counts[ch] = counts.get(ch, 0) + 1
most = max(counts, key=counts.get)
print("最常见的字母：", most, "出现了", counts[most], "次")
shift = (ord(most) - ord("E")) % 26
print("如果它代表 E，移位量就是", shift)
plain = ""
for ch in secret:
    if "A" <= ch <= "Z":
        plain = plain + chr((ord(ch) - ord("A") - shift) % 26 + ord("A"))
    else:
        plain = plain + ch
print(plain)
```

输出：

```text
最常见的字母： O 出现了 21 次
如果它代表 E，移位量就是 10
THE TREASURE IS HIDDEN UNDER THE THIRD TREE BESIDE THE OLD GREEN GATE. MEET ME THERE AT SEVEN.
```

（这条消息的意思是：宝藏藏在旧绿门旁边的第三棵树下。七点在那里和我见面。）`counts.get(ch, 0)` 给出到目前为止的计数，还没见过的字母则给出0。`max(counts, key=counts.get)` 找出字典中计数最大的键。O 出现了21次，远远多于其他任何字母；O 在 E 后面10位，所以移位量是10，用它解密马上就得到了英文。

对于**替换**密码，数字母能很好地猜出 E 和 T，然后靠规律完成剩下的工作：只有一个字母的单词是 A 或 I，常见的三个字母的单词很可能是 THE（它中间的字母是 H），连写的两个相同字母常常是 EE、LL、SS 或 OO。这就像填字游戏：每找到一个字母，下一个就更容易。只要有几句密文，有耐心的人用手就能破解它。
:::
:::

在一段短密文上单步运行计数的部分，看着字典变大。

::: widget tracer
code: secret = "PHHW PH" | counts = {} | for ch in secret: |     if ch != " ": |         counts[ch] = counts.get(ch, 0) + 1 | print(counts)
vars: ch; counts
caption: 用字典数字母。每个字母是一个键，它的计数是值；第一次见到某个字母时，`counts.get(ch, 0)` 是0。最后 H 最常见：在这条很短的消息里，`PHHW PH`（移位量为3的 MEET ME）中的 H 代表 E。消息越长，计数就可靠得多。
:::

::: warning “没有人能猜出我的秘密方法”
许多发明密码的人认为它是安全的，因为别人不知道它怎样工作。历史说明并非如此：方法会泄露，会被猜到，也会从密文中被推算出来；一种只有在方法保密时才安全的密码，一旦方法被人知道，就永远被破解了。19世纪，密码学家奥古斯特·柯克霍夫（Auguste Kerckhoffs）提出了现代密码学遵循的原则：**一种密码，即使除密钥以外的一切都公开，也应该保持安全。** 正因为如此，保护万维网的密码都完整公开，由世界各地的专家研究；人们信任它们，恰恰是因为至今没有人找到破解它们的办法。
:::

## 把频率藏起来：不止一种移位 {#sec-vigenere}

频率分析之所以有效，是因为每个明文字母总是换成**同一个**密文字母。更好的办法是用一个**密钥词**，让每个字母的移位量都不一样：用密钥词 `KEY` 时，第一个字母移 K（10）位，第二个移 E（4）位，第三个移 Y（24）位，然后又是 K，依此类推。这叫作**维吉尼亚密码**（Vigenère），以一位16世纪的法国作家命名，不过更早的时候已经有别人描述过它。

::: example 带密钥词的密码 {#ex-vigenere}
用密钥词 `KEY` 加密 `MEET ME AT NOON`，再把它解密。
::: solution
变量 `k` 数到目前为止加密了多少个字母，`keyword[k % len(keyword)]` 循环取出密钥词的字母 K、E、Y、K、E、Y……；`direction` 为1时加密，为−1时解密。

```python
def vigenere(text, keyword, direction):
    result = ""
    k = 0
    for ch in text:
        if "A" <= ch <= "Z":
            shift = ord(keyword[k % len(keyword)]) - ord("A")
            new = (ord(ch) - ord("A") + direction * shift) % 26
            result = result + chr(new + ord("A"))
            k = k + 1
        else:
            result = result + ch
    return result

secret = vigenere("MEET ME AT NOON", "KEY", 1)
print(secret)
print(vigenere(secret, "KEY", -1))
```

输出：

```text
WICD QC KX LYSL
MEET ME AT NOON
```

看看明文中的三个 E：它们变成了 I、C 和 C。NOON 中的两个 O 变成了 Y 和 S。同一个明文字母会变成不同的密文字母，所以只数字母已经不能暴露 E 了。
:::
:::

大约三百年间，维吉尼亚密码被称为“无法破译的密码”。但它有一个弱点：密钥词会**重复**。如果密钥词有3个字母，那么第1、4、7、……个字母都使用同样的移位量——它们自己就组成一个凯撒密码，可以用频率分析来破解。19世纪，查尔斯·巴贝奇（Charles Babbage）和弗里德里希·卡西斯基（Friedrich Kasiski）等破译者找到了从密文中重复出现的片段推算密钥词长度的办法，这种密码就被攻破了。

## 现代加密有什么不同 {#sec-modern}

本章的每一种密码都已经被破解了。现代密码，例如今天保护着互联网和手机上大部分数据的 **AES**，设计时就避开了我们见过的每一个弱点：

- **数量极其庞大的密钥。** 128位的密钥有 $2^{128} \approx 3.4 \times 10^{38}$ 个可能的值——接近替换密码的一万亿倍。即使让地球上所有的计算机一起工作，暴力破解所需的时间也远远超过宇宙的年龄。（许多系统使用256位的密钥，密钥数是这个数的平方。）
- **没有规律。** 现代密码处理的是一块一块的比特，而不是单个字母，并且经过许多轮，把密钥和明文的每一个比特混合在一起，所以密文看起来完全随机。只改变明文或密钥中的一个比特，就会改变密文中大约一半的比特。再也没有字母频率可以数了。
- **公开的方法。** 按照柯克霍夫原则，AES 是在一场面向全世界的公开竞赛中选出来的（2001年宣布成为标准），此后一直受到密码学家的研究。只有密钥是秘密的。

这些都是**对称**密码：加密和解密使用同一个密钥，所以发送方和接收方都必须拥有它。这就带来了最难的问题。

::: definition 对称加密和密钥共享问题 {#def-symmetric}
在**对称加密**中，加密和解密使用同一个密钥。**密钥共享问题**是指：发送方和接收方必须在能够秘密通信**之前**，以某种方式商定密钥——可是，如果他们已经能够安全地传送秘密，也就不需要加密了。
:::

你的浏览器从来没有见过你的银行的服务器。它们交换的每条消息，都和别人的消息一样穿过同样的网络。它们怎样才能商定一个密钥，又不让偷听者知道呢？

### 挂锁的思想

有一种办法，可以在每条消息都会被别人看到的情况下，把一个上锁的盒子寄给你从未见过的人。你的朋友寄给你一把**打开着的挂锁**，只有他有这把锁的钥匙。路上谁都能看到这把挂锁——没关系。你把秘密放进盒子，啪的一声扣上挂锁，把盒子寄出去。现在谁也打不开它，连你自己也不行——只有你的朋友能打开，因为唯一的钥匙在他那里。

这就是1976年发表的**公钥密码学**的思想。每个网站有一对密钥：一个**公钥**，它交给所有人，就像打开着的挂锁；一个**私钥**，它绝不告诉别人，就像挂锁的钥匙。用公钥锁上的东西，只能用私钥打开。使这样的密钥对成为可能的数学——有些数很容易相乘，却很难再拆开——是 [[networks-advanced/encryption-and-keys]] 的主题。

::: example 用 HTTPS 连接时发生了什么 {#ex-https}
大致说来，你的浏览器和网站怎样用这些思想来保护一个连接？
::: solution
1. 浏览器连接网站，网站发来自己的**公钥**，它装在一份**证书**里：这是一份由浏览器信任的机构核查过的文件，说明“这个公钥确实属于这个域名”。这样，假网站就不能简单地发来它自己的密钥。
2. 浏览器和网站用公钥方法，商定一个只用于这次连接的、全新的随机**对称密钥**。偷听者能看到这次对话的每条消息，却仍然算不出密钥。
3. 从这时起，一切内容——网页、你的口令、你的银行卡号——都用这个密钥，通过 AES 这样快速的**对称**密码加密。
4. 连接结束时，密钥就被扔掉；下一次会生成新的密钥。

公钥方法比对称方法慢得多，所以只用于第2步；大部分工作由对称密码完成。这种组合叫作 **TLS**，它就是 HTTPS 中的“S”。
:::
:::

记住 [[networks-and-security/protocols-and-layers]] 中的警告：这一切证明的是连接是保密的，而且你正在和那个**域名**的拥有者通信。它并不能证明对方是诚实的——所以，像 [[networks-and-security/threats#ex-domain]] 中那样检查域名，仍然很重要。

::: quiz
关于现代加密，下面哪**两**种说法正确？
- [x] 它的方法是公开的，只有密钥保密
- [ ] 它安全是因为没有人知道它怎样工作
- [x] 它可能的密钥太多，实际上不可能全部尝试一遍
- [ ] 它像凯撒密码一样，对每个字母使用同样的移位量
::: solution
现代密码遵循柯克霍夫原则——方法公开并由专家研究，只有密钥保密——而且它们的密钥（128位或更长）多得根本无法暴力破解。它们处理的是比特而不是字母，也不会留下字母频率之类的规律。
:::
:::

::: history
据罗马历史学家苏维托尼乌斯（Suetonius）记载，尤利乌斯·凯撒（Julius Caesar）写私人信件时，把每个字母换成字母表中往后三位的那个字母。像他这样的替换密码沿用了好几百年，直到9世纪，在巴格达工作的学者**肯迪**（al-Kindi）写了一部关于破译秘密消息的手稿。其中有已知最早的对**频率分析**的描述：数出密文中的字母，和这种语言的字母频率比较，再把它们对应起来。从此以后，任何一种每次都把同一个字母换成同一个符号的密码，都可以被破解。编码者和破译者之间的较量继续进行——经过维吉尼亚密码，到第二次世界大战中的恩尼格玛密码机（Enigma，先后由波兰破译者和英国布莱切利园的破译者破解）——直到20世纪70年代出现了公开的、依靠密钥的密码和公钥密码学。
:::

## 接下来学什么 {#sec-leads}

[[networks-advanced/encryption-and-keys]] 用可以手算检验的小数字，解释公钥背后的数学——迪菲—赫尔曼密钥交换和 RSA——还有哈希函数、数字签名和证书，以及 TLS 怎样把它们组合在一起。[[networks-advanced/network-security]] 展示加密怎样保护网络，防止数据被截获和篡改。绕回的算术 $(p + k) \bmod 26$ 就是模运算，它在计算机的各个领域都会出现，从哈希表（[[data-structures/hash-tables]]）到检测数据错误的校验和。

::: summary
- **加密**用**密码**（方法）和**密钥**（秘密）把**明文**变成**密文**；**解密**需要密钥。
- **凯撒密码**把每个字母移 $k$ 位：位置 $p$ 变成 $(p + k) \bmod 26$。它只有25个密钥，**暴力破解**一下子就能攻破。
- **替换密码**有 $26! \approx 4 \times 10^{26}$ 个密钥，多得无法暴力破解，但**频率分析**能破解它：E、T、A、O 是英文中最常见的字母，而伪装不会改变频率。
- **带密钥词的密码（维吉尼亚密码）**用变化的移位量来隐藏频率，但重复的密钥词使它也能被破解。
- **柯克霍夫原则**：安全必须只依赖密钥，而不依赖对方法保密。绝不要在实际应用中使用自制的密码；要用经过充分测试的库。
- **AES** 这样的现代密码有 $2^{128}$ 个或更多密钥，而且不留下规律。它们是**对称**的，所以必须共享密钥；**公钥密码学**（打开着的挂锁的思想）解决了这个问题，而 HTTPS 把两者结合在一起。
:::

## 习题

::: exercise 用手加密 {level=1}
用移位量为3的凯撒密码加密 `CAT`。然后用同样的移位量加密 `ZEBRA CROSSING`。
::: solution
C → F，A → D，T → W：**`FDW`**。做第二个时，记得要绕回：Z → C，E → H，B → E，R → U，A → D，……，得到 **`CHEUD FURVVLQJ`**。你可以用密码转盘或 [[#ex-caesar]] 中的 `caesar` 检验这两个答案。
:::
:::

::: exercise 用手解密 {level=1}
解密 `KHOOR`，已知它是用移位量为3的凯撒密码加密的。
::: solution
把每个字母往回移3位：K → H，H → E，O → L，O → L，R → O，得到 **`HELLO`**（你好）。
:::
:::

::: exercise 有多少个密钥？ {level=1 check="25"}
破解使用26个字母的凯撒密码时，有多少种不同的移位量值得尝试？（请输入个数。）
::: solution
**25**种：移位量1到25。移位量为0（或26）时消息不变，而移位量27和移位量1是一样的。
:::
:::

::: exercise 破解它 {level=2}
用暴力破解——上面的暴力破解转盘，或 [[#ex-brute]] 中的程序——解密 `XLI QIIXMRK MW EX RSSR`。移位量是多少？
::: solution
移位量是**4**：消息是 `THE MEETING IS AT NOON`（会议在中午举行）。在暴力破解的列表里，只有这一行读起来是英文。
:::
:::

::: exercise 数一数字母 {level=2 check="3"}
这个程序会打印什么？最常见的字母出现了多少次？（请输入这个数。）

```python
secret = "PHHW PH"
counts = {}
for ch in secret:
    if ch != " ":
        counts[ch] = counts.get(ch, 0) + 1
print(counts)
```
::: solution
```text
{'P': 2, 'H': 3, 'W': 1}
```

最常见的字母是 H，它出现了**3**次。`PHHW PH` 是用移位量3加密的 `MEET ME`，所以 H 代表 E——连这么短的消息，频率分析也有效，不过字母这么少的时候，它常常会失败。
:::
:::

::: exercise 修好绕回 {level=2}
这个版本的凯撒密码用移位量3加密 `ZEBRA CROSSING` 时，打印出 `]HEUD FURVVLQJ`。解释错误并改正。

```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            result = result + chr(ord(ch) + shift)
        else:
            result = result + ch
    return result

print(caesar("ZEBRA CROSSING", 3))
```
::: solution
`chr(ord(ch) + shift)` 只是沿着字符编码表往后移3位。对 A 到 W 来说，移到的仍然是大写字母，但 Z（编码90）变成了编码93，也就是 `]`。程序需要绕回：使用位置0–25，取除以26的余数，再把它变回字母。

```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            result = result + chr((ord(ch) - ord("A") + shift) % 26 + ord("A"))
        else:
            result = result + ch
    return result

print(caesar("ZEBRA CROSSING", 3))
```

```text
CHEUD FURVVLQJ
```

用靠近字母表末尾的字母——也就是边界情况——来测试，就能抓住这样的错误。
:::
:::

::: exercise 26! 有多少位 {level=3 check="27"}
用 Python 求出 $26!$ 以及它有多少位数字。把它和128位密码的密钥数 $2^{128}$ 比较：哪个更大？大约是多少倍？（请输入 $26!$ 的位数。）
::: solution
```python
import math
f = math.factorial(26)
print(f, len(str(f)))
print(2 ** 128, len(str(2 ** 128)))
print(2 ** 128 // f)
```

```text
403291461126605635584000000 27
340282366920938463463374607431768211456 39
843762885458
```

$26!$ 有**27**位；$2^{128}$ 有39位，大约是它的8400亿倍。但是记住这一章的教训：密钥的数量并不说明全部问题。替换密码有大量的密钥，却仍然很容易被频率分析破解。强密码既需要数量巨大的密钥，**也**需要没有规律。
:::
:::

::: exercise 解密带密钥词的密码 {level=3}
朋友给你发来 `DFLRI GQEEYV`，它是用 [[#ex-vigenere]] 中带密钥词的密码加密的，密钥词是 `CODE`。用程序解密它。然后解释，为什么把密钥词和密文放在同一条消息里发送，会让这种密码毫无用处。
::: solution
使用 [[#ex-vigenere]] 中的 `vigenere`：

```python
print(vigenere("DFLRI GQEEYV", "CODE", -1))
```

```text
BRING SNACKS
```

（意思是“带上零食”。）密钥词就是**密钥**。根据柯克霍夫原则，我们假定任何截获消息的人都知道方法；如果密钥和消息一起传送，他们就能像接收方一样把它解密。密钥必须通过别的、安全的途径到达接收方——这就是密钥共享问题，也是公钥密码学之所以是如此重要的发现的原因。
:::
:::
