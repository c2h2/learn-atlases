Three students at a fictional sixth-form college each do something with a computer on the same afternoon. Sami notices a teacher's password on a sticky note, logs in to the teacher's account "just to look" at the mark book, and changes nothing. Lena downloads a paid-for game from a file-sharing site and copies it onto a memory stick for a friend. Kai builds a weather app for a competition, using a free code library he found online, and starts selling it for £1. Only one of them believes they have done anything wrong — and it is not Sami.

In fact Sami has almost certainly committed a criminal offence, Lena has infringed copyright, and Kai may or may not be fine depending on a licence he has not read. None of them meant any harm. This chapter is about the laws that apply to such everyday actions: laws against **computer misuse**, laws of **copyright** and the **licences** under which software is shared, and the **cybersecurity** duties that the law places on organisations. We use the laws of the United Kingdom and of China as our main examples, because they are the ones the GCSE, A level and 高中信息技术 courses ask about, and mention the European Union where its laws have been widely copied. The aim is not to make you a lawyer but to let you recognise when an action crosses a legal line, explain which law applies and why, and argue about whether the law is right.

Laws change, and the details differ from country to country. Everything here describes the position **as of 2026**, in simplified form; it is not legal advice. [[digital-citizenship/copyright-and-credit]] and [[digital-citizenship/strong-passwords]] introduced the ideas of ownership and of protecting accounts; here we look at the rules behind them.

## Why computing needs its own laws {#sec-why}

Most of the law is very old. Theft, fraud and damage to property were crimes long before computers existed, and judges have usually been able to apply the old rules to new situations. Computers broke that habit in two ways.

First, many harmful acts with computers do not fit the old definitions. Theft means taking property so that the owner loses it; but when someone copies a file, the owner still has it. Damage traditionally meant physical damage; but a program that deletes data leaves the disk physically unharmed. Reading someone's private messages without permission was not, by itself, a crime in many countries. The philosopher James Moor described such gaps as **policy vacuums**: new technology creates situations that existing rules do not cover, and society has to decide how to fill them.

Second, computing crosses borders. A server in one country, a user in another and a victim in a third may all be involved in a single act. Each country can only make laws for itself, so international agreements and cooperation between police forces matter as much as national laws.

Two kinds of law appear in this chapter, and it helps to keep them apart.

::: definition Criminal law and civil law {#def-criminal-civil}
**Criminal law** defines **offences** (crimes) against society as a whole. The state prosecutes the offender, guilt must be proved to a high standard ("beyond reasonable doubt" in the UK), and the punishment can include fines and imprisonment. **Civil law** settles disputes between people or organisations. The person who was wronged sues the other, and the court can order the wrongdoer to pay **damages** (compensation), to stop the harmful act, or to hand over or destroy infringing copies.
:::

Unauthorised access to a computer is a crime: the police investigate and the state prosecutes. Copying a game without permission is usually a civil wrong against the copyright owner, who may sue; large-scale commercial copying can also be a crime. Breaking a software licence is normally a civil matter — a breach of contract or an infringement of copyright. Keeping track of which kind of law applies tells you who acts and what can happen.

## Computer misuse in the UK {#sec-cma}

Until 1990 the UK had no law aimed at computer hacking. In the mid-1980s two men obtained a password for a dial-up information service and read private mailboxes on it. They were convicted under a law against forgery, which did not really fit; the Court of Appeal overturned the convictions, and in 1988 the House of Lords, then the UK's highest court, agreed. Parliament responded with the **Computer Misuse Act 1990**, which is still the main UK law on hacking (with later amendments).

The Act is built around one central idea.

::: definition Unauthorised access {#def-unauthorised}
Access to a program or data on a computer is **unauthorised** if the person is not entitled to control access to it and does not have the consent of someone who *is* entitled to control it. The person entitled to control access is normally the owner or operator of the system — a school, a company, the account holder for their own account — not someone who merely knows a password.
:::

The second sentence matters. If your friend tells you their school login and says "go ahead, use it", you are still not authorised: your friend can let you look over their shoulder, but only the school can decide who may log in to the school's system, and school rules almost always forbid using another person's account.

The Act creates several offences. The main ones are summarised below, with the maximum sentences that apply in England and Wales as of 2026; most cases end with far lower penalties, but the maximum shows how seriously Parliament views each act.

| section | offence (simplified) | example | maximum sentence |
|---|---|---|---|
| s1 | unauthorised access to computer material | logging in with someone else's password, guessing a login, reading files you know you may not open | 2 years |
| s2 | unauthorised access **with intent** to commit or help a further serious offence | getting into an account in order to steal money or to blackmail the owner | 5 years |
| s3 | an unauthorised act intended to **impair** a computer, or reckless as to impairing it | spreading malware, deleting or encrypting someone's files, flooding a website so that it stops working | 10 years |
| s3A | making, supplying or obtaining tools **for use** in these offences | selling a program designed to break into accounts | 2 years |

A further offence, added in 2015, covers unauthorised acts that cause, or create a significant risk of, serious damage — for example to human welfare or national security — with sentences up to life imprisonment in the most extreme cases. Changes made in 2006 made it clear that **denial-of-service** attacks, which flood a system with traffic until it stops serving genuine users, are covered by section 3, even though each individual message sent is of a kind the system normally accepts.

To decide whether a section 1 offence has happened, a court asks a precise set of questions. Thinking about an offence as a list of **elements**, all of which must be proved, is how lawyers reason, and it is a habit worth learning.

::: theorem The elements of unauthorised access (Computer Misuse Act, section 1) {#thm-s1}
A person commits the section 1 offence if and only if **all three** of these are true:

1. they cause a computer to perform a function (log in, open a file, run a command) **intending** to secure access to a program or data;
2. the access they intend to secure is **unauthorised** ([[#def-unauthorised]]);
3. they **know**, at that time, that it is unauthorised.

The person does not need to be aiming at any particular data or computer, and nothing needs to be damaged, changed or copied.
:::

::: proof
This is the structure of section 1 itself: the offence is defined as the conjunction of these three conditions, so the prosecution must prove each one, and the defence wins if it raises reasonable doubt about any one. The last sentence reflects two features of the section: it says expressly that the intent need not be directed at a particular program, data or computer, and the offence is complete as soon as the person causes the computer to perform a function with that intent — what they do afterwards is irrelevant to section 1, though it may add a section 2 or 3 offence.
:::

Because every element must be present, the offence is the logical AND of the three conditions. In the figure, $f$ stands for "caused a computer to perform a function intending to secure access", $u$ for "the access was unauthorised" and $k$ for "knew it was unauthorised".

::: widget truthtable
formula: f & u & k
caption: The section 1 offence as a truth table. Only one of the eight rows gives an offence: all three elements true. Find the row for a pupil who logs in to a classmate's account by mistake because the two usernames look alike ($f$ true, $u$ true, $k$ false) and the row for a technician who opens a pupil's files on the school's instructions ($u$ false). Notice that nothing in the formula mentions damage or harm — that is why "I only looked" is no defence.
:::

::: example Applying the Act {#ex-cma}
Decide whether each person has committed an offence under the Computer Misuse Act, and if so under which section. (a) Sami, from the introduction, logs in with the teacher's password from the sticky note and reads the mark book. (b) Priya's younger brother uses her laptop, which she has left logged in, and posts a silly message on her social media account. (c) An employee of a fictional shop, angry at being dismissed, logs in with a manager's account she was never given and deletes the customer database. (d) A student is asked by the school's IT manager, in writing, to try to find weaknesses in the school's Wi-Fi setup, and does so within the agreed limits.
::: solution
(a) Sami caused the computer to log him in (element 1), the teacher had not given him consent and the school, who controls access, certainly had not (element 2), and finding the password on a sticky note shows he knew it was not his to use (element 3). All three elements are present: a **section 1** offence. That the password was easy to find and that he changed nothing do not matter.

(b) The brother used Priya's account knowing it was not his, so his access to her account was unauthorised: in principle a **section 1** offence, although a family matter like this would almost never be prosecuted. It is still a good illustration of the rule: leaving a device unlocked does not give anyone permission.

(c) The employee knowingly used an account she was not authorised to use (**section 1**) and then deleted data, an unauthorised act intended to impair the shop's systems (**section 3**). If she also planned, say, to use customer details for fraud, **section 2** could apply too. One action can break several sections.

(d) No offence: the IT manager is entitled to control access to the school's network and has given consent, so element 2 fails. Written permission with clear limits ("only the Wi-Fi, only on Tuesday, no personal data") is exactly what makes professional security testing legal. If the student went beyond those limits — into the staff email system, say — the permission would no longer cover them.
:::
:::

::: warning "I was only looking" and "it was so easy" are not defences
Two beliefs lead many young people into trouble. The first is that hacking is only a crime if you damage something; but section 1 is complete as soon as you knowingly access what you are not authorised to access. The second is that a system with weak security is "fair game"; but a door left unlocked is still not an invitation to walk in. If you discover a weakness by accident — a page that shows other users' data, a password lying around — stop, do not explore further, and report it to the owner or a trusted adult. Many organisations publish a way of reporting security problems, often called a **vulnerability disclosure policy**, and thank people who use it.
:::

Professional **penetration testers** ("ethical hackers") are paid to attack systems, and they stay within the law by having the written, specific consent of the system owner. Some companies run **bug bounty** programmes that invite anyone to look for weaknesses under published rules, which act as that consent. The Act contains no general defence of good intentions; security researchers have argued for one, and the government has reviewed the Act, but permission from the owner is what keeps testing clearly legal.

## Computer misuse in China {#sec-china-misuse}

China's rules on computer misuse are found mainly in two places: the **Criminal Law** (刑法), which defines the crimes, and the **Cybersecurity Law** (网络安全法), in force since 1 June 2017 and amended from 1 January 2026 (the article numbers below are those of the amended law), which sets duties for everyone who uses or runs networks.

The Criminal Law contains several articles aimed at computer crime. In simplified form:

- **Article 285** makes it a crime to intrude illegally into computer information systems concerned with state affairs, national defence or cutting-edge science and technology; to intrude into other systems and **illegally obtain their data** or take **illegal control** of them where the circumstances are serious; and to **provide programs or tools** specially used for intrusion or illegal control, or to supply such tools knowing that others will use them for these crimes.
- **Article 286** makes it a crime to **damage computer information systems**: deleting, modifying, adding to or interfering with their functions or data so that they cannot run normally, where the consequences are serious, and deliberately making and spreading **computer viruses** or other destructive programs.
- **Article 253-1** makes it a crime to sell or provide citizens' **personal information** illegally, or to steal or otherwise illegally obtain it, where the circumstances are serious.

Article 29 of the Cybersecurity Law states the general rule plainly: no individual or organisation may illegally intrude into other people's networks, interfere with their normal functioning or steal network data, or provide programs or tools specially used for such activities; and no one may knowingly help others to do so, for example by providing technical support, advertising or payment services. Acts that are not serious enough to be crimes can still lead to penalties under the Cybersecurity Law, such as warnings, confiscation of illegal gains, fines and detention.

The two systems are built differently. The UK's section 1 offence applies to *any* computer, with no requirement of serious consequences; China's criminal articles generally require the system to be of a protected kind or the circumstances or consequences to be "serious", with lesser cases handled by administrative penalties. Both, however, forbid the same core acts — getting in without permission, damaging or interfering with systems, and making or supplying tools for these purposes — and both have been applied to people who never met their victims.

::: example A "helper" program for an online game {#ex-cheat}
A fictional student, Wei, writes a program that changes the data an online game sends to its servers, so that players' characters move faster than the game allows. He sells it to other players. Which laws are relevant in China and in the UK?
::: solution
The program works by interfering with how the game's computer systems process data, against the wishes of the company that runs them, and Wei is **supplying a tool** for that purpose. In China, providing programs or tools specially used to intrude into or illegally control computer information systems falls under **Article 285** of the Criminal Law when the circumstances are serious, and Chinese courts have convicted makers and sellers of game cheat programs (外挂) under this article; Article 29 of the Cybersecurity Law also forbids providing such tools. In the UK, **section 3A** of the Computer Misuse Act forbids supplying a program intending it to be used to commit a section 1 or section 3 offence, or believing it is likely to be. Separately, Wei almost certainly breaks the game's **terms of service**, a contract, so the game company could close his account or sue him under civil law. Selling it for money makes every one of these more serious.
:::
:::

::: quiz
Ana's friend gives her his password for the school's online homework system and says she can use it to copy his answers. Under the UK's Computer Misuse Act, which statement is correct?
- [ ] Ana is authorised, because the account holder gave her consent.
- [x] Ana's access is unauthorised, because only the school is entitled to control who logs in to its system.
- [ ] It is an offence only if Ana changes the answers.
- [ ] It is an offence only if the friend did not really mean it.
::: solution
Authorisation must come from someone entitled to control access to the system ([[#def-unauthorised]]). A pupil is not entitled to let other people log in as him; the school is, and its rules forbid sharing accounts. So Ana's access is unauthorised, and since she knows it, a section 1 offence is possible whether or not she changes anything. (Copying answers is, of course, also cheating.)
:::
:::

## Copyright and software {#sec-copyright}

Lena's copied game raises a different question: not who may *use* a computer, but who may *copy* the things stored on it.

::: definition Copyright {#def-copyright}
**Copyright** is a legal right that gives the creator of an original work — writing, music, a picture, a film, a recording, a computer program — the exclusive right to copy it, distribute copies, perform or broadcast it, make it available online, and adapt it (for example translate it or turn it into a new version). Doing any of these with a substantial part of the work, without permission or a legal exception, **infringes** copyright.
:::

Several features of copyright surprise people.

- **It is automatic.** In the UK, China and most other countries copyright exists as soon as an original work is recorded — written down, saved, filmed. No registration, no © symbol is needed. (China offers voluntary registration of software copyright, which many companies use as evidence of ownership, but the right exists without it.)
- **It protects the expression, not the idea.** The text of your program is protected; the *algorithm* it implements, the idea of a game in which you jump between platforms, or the fact that a function sorts a list is not. Someone may write their own program that does the same thing, as long as they do not copy yours.
- **It lasts a long time.** In the UK, copyright in a literary work (which includes software) normally lasts until the end of the 70th calendar year after the author's death; in China, until the end of the 50th year after the author's death. Works made by companies, rather than a named individual, have other rules.
- **Owning a copy is not owning the copyright.** Buying a game, a book or a song gives you a copy and, usually, a licence to use it; the right to make more copies stays with the copyright owner.

In the UK the law is the **Copyright, Designs and Patents Act 1988**, which treats computer programs as literary works; in China it is the **Copyright Law** (著作权法, most recently revised with effect from 1 June 2021) together with the **Regulations on the Protection of Computer Software** (计算机软件保护条例). Both allow some uses without permission — **exceptions**. In the UK these include fair dealing for private study and non-commercial research, for criticism and review, for quotation and for news reporting, as well as specific rules for software such as making a necessary back-up copy. China's Copyright Law has a similar list of permitted uses (合理使用), including private study and research, quotation for introduction or comment, and classroom teaching. The exceptions are narrow: "it's for school" or "I gave credit" does not, by itself, make copying legal.

::: example When does a work become free to use? {#ex-duration}
Use the UK and Chinese rules for works by a single author — protection until the end of the 70th (UK) or 50th (China) calendar year after the author's death — to find the first year in which each work can be freely copied: poems by an author who died in 1950, music by a composer who died in 1975, and a novel by an author who died in 2001.
::: solution
```python
def public_domain_from(death_year, years_after_death):
    """Copyright lasts until the end of the calendar year that is
    `years_after_death` years after the author's death."""
    last_protected_year = death_year + years_after_death
    return last_protected_year + 1          # free to use from 1 January of this year

for author, died in [("Poet A", 1950), ("Composer B", 1975), ("Novelist C", 2001)]:
    uk = public_domain_from(died, 70)
    china = public_domain_from(died, 50)
    print(f"{author} (died {died}): UK from {uk}, China from {china}")
```

Output:

```text
Poet A (died 1950): UK from 2021, China from 2001
Composer B (died 1975): UK from 2046, China from 2026
Novelist C (died 2001): UK from 2072, China from 2052
```

For the poet, protection runs to the end of $1950 + 70 = 2020$ in the UK, so the poems are free to use from 1 January 2021. The same work can be in the **public domain** in one country and protected in another: the composer's music became free in China in 2026 but stays protected in the UK until 2046. Notice also that a *new* recording or edition of an old work can have its own copyright: the poems may be free, but a modern actor's recording of them is not.
:::
:::

Copyright is one of several kinds of **intellectual property**. **Patents** protect inventions — new technical solutions — for up to 20 years, but only if they are applied for and granted; in the UK and in Europe a computer program "as such" cannot be patented, though an invention that uses software to achieve a technical effect sometimes can. **Trade marks** protect names and logos that identify a business, which is why you may not call your app by the name of a famous company even if you wrote every line of it yourself.

When you want to reuse something you found online, a fixed series of questions settles most cases.

::: algorithm Can I reuse this work? {#alg-reuse}
```text
1. Did I create all of it myself?                        -> yes: it is mine to use
2. Is it out of copyright (public domain) where I live?   -> yes: free to use
3. Does it come with a licence (open source, Creative
   Commons, terms of use) that allows what I want to do?  -> yes: use it AND follow every
                                                             condition of the licence
4. Does a legal exception clearly cover my use
   (e.g. a short quotation in a review, private study)?   -> yes: use only what is needed,
                                                             with credit
5. Otherwise                                              -> ask the owner for permission,
                                                             or find / make something else
In every case: credit the creator. Credit is good practice, but it is never
a substitute for permission (step 3, 4 or 5).
```
:::

::: example Reusing three things in a project {#ex-reuse}
Kai, from the introduction, wants to use in his weather app (a) a photograph of clouds that he found through an image search on a company's website, with no licence shown, (b) a code library published with the MIT licence, and (c) a short extract from a weather poem by a poet who died in 1940. He will sell the app in the UK. Work through [[#alg-reuse]] for each.
::: solution
(a) Kai did not create the photo (step 1). A recent photograph is very unlikely to be out of copyright (step 2). No licence is shown (step 3), and selling an app is not private study or review (step 4). So he must ask the photographer or company for permission, or use a photo he takes himself or one released under a licence that allows commercial use (step 5). Being found through a search engine says nothing about permission.

(b) The MIT licence (step 3) allows anyone to use, copy, modify and sell the code, on one condition: the copyright notice and licence text must be included with all copies or substantial portions. Kai may use it and sell his app, but must include the notice, for example in an "About" or "Licences" screen.

(c) The poet died in 1940, so UK copyright expired at the end of 2010 (step 2): the poem itself is in the public domain. Kai should still check that the *edition* he copies from does not add protected material, such as a modern translation, and credit the poet.
:::
:::

## Licences and open source {#sec-licences}

Nearly all software reaches its users under a **licence**: a permission from the copyright owner, often with conditions. The licence is what turns "you may not copy this" into "you may use it like this".

::: definition Software licences {#def-licence}
A **licence** is permission granted by a copyright owner to use a work in specified ways, usually with conditions. **Proprietary** (closed-source) software is licensed for use but its source code is kept secret, and the licence usually forbids copying, modifying, reverse engineering and redistribution; the user typically agrees to an **end-user licence agreement** (EULA). **Open-source** software is distributed with its source code under a licence that allows anyone to use, study, modify and share it. Open-source licences are **permissive** if they allow the code to be reused in any program, including closed-source ones, as long as notices are kept (for example the MIT, BSD and Apache licences), and **copyleft** if they require that modified versions and larger programs built from the code, when distributed, are released under the same licence with their source code (for example the GNU General Public License, GPL).
:::

"Free" is ambiguous in English. **Freeware** is proprietary software that costs nothing; you may use it but not see or change its code. Open-source software may be sold, and much of it is developed by paid engineers. The Free Software movement uses "free as in freedom, not as in price" to make the difference clear.

| | proprietary | permissive open source (e.g. MIT) | copyleft open source (e.g. GPL) |
|---|---|---|---|
| see and change the source code | no | yes | yes |
| use in a program you sell | only as the licence allows | yes, keep the notices | yes, but if you distribute the program you must release its source under the GPL |
| advantages for the user | support, warranty, one responsible supplier, often polished | free to adapt, many people can check the code | free to adapt, and improvements stay open for everyone |
| disadvantages for the user | cost, locked in to one supplier, cannot fix bugs yourself | support may depend on volunteers or paid contracts | the conditions can conflict with a business that wants to keep its code closed |

For pictures, music, text and video, the most common open licences are the **Creative Commons** licences. Each combines the condition **BY** (give credit) with optional conditions: **SA** (share alike: adaptations must use the same licence), **NC** (non-commercial use only) and **ND** (no derivatives: share only unchanged copies). An image under CC BY-NC could be used in a school presentation with credit, but not in Kai's paid app.

Real programs rarely stand alone. They use libraries, which use other libraries, and every one of them has a licence. A project must respect the licences of **all** its dependencies, including the indirect ones.

::: widget graph
nodes: MyApp@0,1; ChartKit (MIT)@2,2; NetLib (Apache)@2,0; ColourMap (BSD)@4,2; TinyZip (GPL)@4,0
edges: MyApp>ChartKit (MIT); MyApp>NetLib (Apache); ChartKit (MIT)>ColourMap (BSD); NetLib (Apache)>ColourMap (BSD); NetLib (Apache)>TinyZip (GPL)
algorithm: bfs
start: MyApp
caption: The dependencies of a fictional app, with the licence of each library; an arrow means "uses". Step through breadth-first search from MyApp: it visits every library the app relies on, directly or indirectly. MyApp never mentions TinyZip, yet it reaches it through NetLib — and TinyZip's copyleft licence matters if MyApp is distributed. Licence-checking tools in real projects do exactly this search.
:::

::: example Listing a project's licences {#ex-deps}
Write a program that finds every library the fictional app `my-app` depends on, directly or indirectly, prints each with its licence, and flags copyleft licences.
::: solution
```python
# Which licences does a project depend on, directly or indirectly? (fictional packages)
depends_on = {
    "my-app":     ["chartkit", "netlib"],
    "chartkit":   ["colourmap"],
    "netlib":     ["tinyzip", "colourmap"],
    "colourmap":  [],
    "tinyzip":    [],
}
licence = {"chartkit": "MIT", "netlib": "Apache-2.0",
           "colourmap": "BSD-3-Clause", "tinyzip": "GPL-3.0"}
copyleft = {"GPL-3.0"}

def all_dependencies(package):
    found, to_visit = [], list(depends_on[package])
    while to_visit:
        p = to_visit.pop(0)
        if p not in found:
            found.append(p)
            to_visit.extend(depends_on[p])
    return found

for p in all_dependencies("my-app"):
    note = "  <- copyleft: check before distributing" if licence[p] in copyleft else ""
    print(f"{p:10} {licence[p]}{note}")
```

Output:

```text
chartkit   MIT
netlib     Apache-2.0
colourmap  BSD-3-Clause
tinyzip    GPL-3.0  <- copyleft: check before distributing
```

The function is a breadth-first search, as in the figure: `to_visit` is a queue of packages still to examine, and `found` prevents `colourmap`, which is reached by two routes, from being listed twice. The program reveals that `my-app` relies on GPL-licensed code even though its own list of dependencies does not mention it. Using GPL code privately creates no obligations; the conditions apply when the program is **distributed**. Before releasing `my-app`, its developers must either comply with the GPL (release their source code under it), replace `tinyzip` with a permissively licensed alternative, or take advice. Real package managers provide commands that print a project's dependency tree for exactly this check.
:::
:::

::: quiz
A company wants to use an open-source library in a phone app that it will sell without publishing its own source code. Which licence on the library makes this straightforward, provided the licence notice is included?
- [x] MIT
- [ ] GPL
- [ ] CC BY-NC
- [ ] No licence at all ("the code is on a public website")
::: solution
The MIT licence is permissive: the code may be used in closed-source, commercial programs as long as the copyright and licence notice are kept. The GPL would require the company to release the app's source under the GPL when distributing it. CC BY-NC forbids commercial use (and Creative Commons licences are not designed for software). Code published with **no licence** is not free to reuse: copyright applies automatically, so without a licence nobody has permission to copy it.
:::
:::

## Duties of organisations: cybersecurity law {#sec-cyber}

The laws so far forbid individuals from attacking systems or copying works. Another group of laws places **positive duties** on organisations: they must protect the systems and data they are responsible for.

In the **UK**, the most important of these duties comes from data protection law (the next chapter, [[computing-and-society/data-and-privacy]]): organisations holding personal data must keep it secure with "appropriate technical and organisational measures", and must report serious personal data breaches to the regulator, the Information Commissioner's Office. Operators of essential services such as energy, transport, water and health, and some digital service providers, have additional security and reporting duties under the **Network and Information Systems (NIS) Regulations 2018**. The **Online Safety Act 2023** gives social media platforms and search services duties to protect users, and especially children, from illegal and harmful content.

In **China**, the **Cybersecurity Law** sets out duties for **network operators** — anyone who owns or manages a network or provides services over one, which includes most companies and websites. Among them, in simplified form:

- follow the **Multi-Level Protection Scheme** (网络安全等级保护制度): systems are graded by how much harm their compromise would cause, and each grade carries matching security requirements;
- take technical measures against viruses and attacks, monitor and **record network activity**, and keep the relevant logs for at least six months;
- require users to register with their **real identity** for services such as network access, phone services and publishing information;
- keep users' personal information confidential and collect it only lawfully, with consent and for stated purposes;
- have plans for security incidents and report them to the authorities.

Operators of **critical information infrastructure** — systems in sectors such as energy, finance, transport and public services whose failure would seriously harm national security or the public — have stricter duties, including in general storing within China the personal information and important data they collect there. The **Data Security Law** (数据安全法), in force since 1 September 2021, adds duties to classify data by importance and protect it accordingly, and the **Personal Information Protection Law**, in force since 1 November 2021, governs personal data in detail.

::: example Comparing duties {#ex-duties}
A fictional online tutoring company, operating in both the UK and China, discovers that an attacker has copied a database containing students' names, emails and lesson notes. List the main legal duties this raises in each country.
::: solution
In both countries the company was already under a duty to **protect** the data with appropriate security, so the regulators may ask whether its measures were adequate. **UK:** under UK data protection law it must report the breach to the Information Commissioner's Office, where feasible within 72 hours of becoming aware of it, unless the breach is unlikely to put people at risk, and must tell the affected students without undue delay if the risk to them is high. **China:** under the Cybersecurity Law and the Personal Information Protection Law it must take immediate remedial measures, report to the relevant authorities and notify the affected individuals (the PIPL allows notification of individuals to be skipped if the measures taken effectively avoid harm, unless the authorities require it). It should also check that it kept the required logs and followed its incident plan. The attacker, separately, has committed criminal offences in both countries.
:::
:::

::: quiz
Which of these is a duty of network operators under China's Cybersecurity Law rather than an offence committed by an attacker?
- [ ] Illegally obtaining data from a computer information system
- [x] Keeping logs of network activity for at least six months
- [ ] Spreading a computer virus
- [ ] Supplying tools designed for intrusion
::: solution
Keeping logs is one of the **duties** the Cybersecurity Law places on network operators, so that incidents can be investigated. The other three are **forbidden acts** under Article 29 of the Cybersecurity Law and, when serious, crimes under Articles 285 and 286 of the Criminal Law.
:::
:::

## Law, ethics and change {#sec-change}

Law is not the same as ethics. Some legal acts are unkind or harmful — reading a friend's public posts to mock them breaks no law — and laws themselves can be criticised as too weak, too strong or too slow. Computing law in particular is often argued about:

- **Security research.** Strict hacking laws protect systems, but they can also deter researchers who find weaknesses in good faith. Clear disclosure policies and bug bounties are one answer; changes to the law are another, much debated, one.
- **Copyright and new technology.** Copyright was designed for printed books, then stretched to recordings, broadcasts, software and the web. Whether training an AI model on millions of copyrighted texts and images is allowed, and whether AI-generated output can itself be protected, are among the most argued-about questions in copyright law as of 2026; different countries are answering them differently, and the UK government consulted on them in 2024–25. We return to this in [[computing-and-society/ai-in-society]].
- **Enforcement across borders.** An attacker in another country may be beyond the reach of the victim's police. International agreements and cooperation help, but enforcement remains uneven.

Knowing the law tells you the minimum society requires. Deciding what you *should* do, when the law is silent or unclear, is the subject of [[computing-and-society/ethics-of-technology]].

::: history
In 1984 two British men, Robert Schifreen and Stephen Gold, used a password they had seen to get into Prestel, a dial-up information service, and read private mailboxes, including one belonging to Prince Philip. They were convicted under the Forgery and Counterfeiting Act 1981, but the Court of Appeal quashed the convictions, ruling that the Act had never been meant for this, and in 1988 the House of Lords upheld that decision. The Law Commission recommended new offences, and the **Computer Misuse Act 1990** followed. The same years shaped software licensing: in 1983 Richard Stallman announced the GNU project to build a free operating system, the **GNU General Public License** appeared in 1989, Linus Torvalds released the Linux kernel in 1991, the term "open source" was adopted in 1998, and **Creative Commons** published its first licences in 2002. China's **Cybersecurity Law** came into force on 1 June 2017, followed by the Data Security Law and the Personal Information Protection Law in 2021.
:::

## Where this leads

[[computing-and-society/data-and-privacy]] looks in detail at the law of personal data, which this chapter only touched. The technical side of keeping systems secure — threats, firewalls, encryption — is in [[networks-advanced/network-security]] and [[networks-advanced/encryption-and-keys]], and SQL injection and database permissions in [[databases-and-sql/integrity-and-privacy]]. When you start a larger project in [[software-projects]], list your dependencies and their licences from the first day.

::: summary
- **Criminal law** defines offences prosecuted by the state; **civil law** settles disputes between parties, usually with damages. Hacking is a crime; copyright and licence breaches are usually civil wrongs ([[#def-criminal-civil]]).
- The UK **Computer Misuse Act 1990** forbids unauthorised access (s1), access with intent to commit further offences (s2), acts that impair computers, including malware and denial of service (s3), and supplying tools for these (s3A). Section 1 needs only three elements — a function performed to get access, no authorisation, and knowledge of that ([[#thm-s1]]) — not damage.
- Authorisation comes from whoever controls the system, not from someone who shares a password. Security testing is legal with the owner's written permission.
- China's **Criminal Law** (Articles 285, 286, 253-1) and **Cybersecurity Law** (Article 29) forbid intrusion, damage to systems, supplying intrusion tools and illegally obtaining personal information.
- **Copyright** is automatic, protects the expression not the idea, and lasts for decades after the author's death (UK 70 years, China 50 years). Credit is not permission; use [[#alg-reuse]].
- **Licences** grant permission with conditions: proprietary, permissive open source (MIT, BSD, Apache), copyleft (GPL), and Creative Commons for media. Check the licences of all dependencies, including indirect ones.
- Organisations have legal **duties** to protect systems and data: UK data protection law and the NIS Regulations; in China the Cybersecurity Law (graded protection, logs, real-name registration, incident reporting), the Data Security Law and the PIPL.
:::

## Exercises

::: exercise {level=1}
For each action, say whether it is mainly a matter of **criminal** law or **civil** law: (a) spreading ransomware that encrypts a hospital's files; (b) using a photo from a website in a magazine advert without permission; (c) logging in to a former employer's system with an old password; (d) installing a program on more computers than the licence allows.
::: solution
(a) Criminal: an unauthorised act intended to impair a computer (UK section 3; China Article 286), and almost certainly extortion as well. (b) Civil: copyright infringement; the photographer can sue for damages. (c) Criminal: unauthorised access (UK section 1) — permission ended when the job ended. (d) Civil: breach of the licence and copyright infringement; the software company can claim payment or damages. (Deliberate, large-scale commercial copying can also become a crime.)
:::
:::

::: exercise {level=1}
Explain the difference between **open-source** software and **freeware**, and give one advantage and one disadvantage of using open-source software for a school's office programs.
::: solution
Open-source software comes with its source code and a licence that allows anyone to use, study, modify and share it; it may or may not cost money. Freeware costs nothing, but it is proprietary: the source code is not available and the user may not modify or redistribute it. Advantage of open source for a school: no licence fees, and the software can be adapted or checked by anyone. Disadvantage: there may be no single supplier responsible for support, so the school may need its own expertise or a paid support contract; staff and students may also need to learn programs that differ from the ones they use elsewhere.
:::
:::

::: exercise {level=1 check="2056"}
A song was written by a composer who died in 1985. Using the UK rule (protection until the end of the 70th calendar year after the author's death), from which year can the song be freely copied in the UK? From which year in China (50 years)? (Enter the UK year.)
::: solution
UK: protected until the end of $1985 + 70 = 2055$, so free from **2056**. China: protected until the end of $1985 + 50 = 2035$, so free from 2036. A particular *recording* of the song has its own, separate copyright.
:::
:::

::: exercise {level=2}
A student finds that by changing a number in the address of the school's online report page (from `id=1043` to `id=1044`) she can see another student's report. She tries a few more numbers to check how big the problem is, then tells her form tutor. Discuss, using [[#thm-s1]], whether she may have committed an offence, and what she should have done.
::: solution
The first view may have been accidental, but once she knew the page showed reports she was not entitled to see, each further number she tried was an attempt to secure access she **knew** was unauthorised. All three elements of section 1 could be present for those later views, even though her motive was good and she reported it. In practice a school is unlikely to involve the police in a case like this, especially since she reported it promptly, but "checking how big the problem is" is not a defence. What she should have done: stop after the first unexpected result, note what happened, and report it straight away to a teacher or the IT staff, letting the people responsible investigate. Reporting was the right instinct; exploring was the mistake. (The school also has a problem: the system failed to check that the logged-in user may see the requested report, a failure the law expects it to fix.)
:::
:::

::: exercise {level=2}
Here is a version of the program in [[#ex-deps]] in which the developer has changed the dependency list. Predict the output. Which line of output shows why the change matters?

```python
depends_on = {"my-app": ["chartkit"], "chartkit": ["colourmap", "tinyzip"],
              "colourmap": [], "tinyzip": []}
licence = {"chartkit": "MIT", "colourmap": "BSD-3-Clause", "tinyzip": "GPL-3.0"}
copyleft = {"GPL-3.0"}

def all_dependencies(package):
    found, to_visit = [], list(depends_on[package])
    while to_visit:
        p = to_visit.pop(0)
        if p not in found:
            found.append(p)
            to_visit.extend(depends_on[p])
    return found

for p in all_dependencies("my-app"):
    note = "  <- copyleft: check before distributing" if licence[p] in copyleft else ""
    print(f"{p:10} {licence[p]}{note}")
```
::: solution
Output:

```text
chartkit   MIT
colourmap  BSD-3-Clause
tinyzip    GPL-3.0  <- copyleft: check before distributing
```

The search visits `chartkit` first, then the two libraries `chartkit` uses, in the order listed. The last line matters: the developer removed `netlib`, perhaps believing that this removed the GPL library, but `chartkit` now pulls in `tinyzip` itself. Swapping a direct dependency does not guarantee anything about indirect ones; the whole tree must be checked again after every change.
:::
:::

::: exercise {level=2}
A fictional company sells a fitness app. A rival company studies the app, then writes its own app with the same features — step counting, a weekly chart, badges for goals — without seeing or copying any of the first company's code, and uses a different design. The first company says its copyright has been infringed. Explain whether it is likely to be right, and what other kinds of intellectual property it could have used to protect its product.
::: solution
It is probably wrong about copyright. Copyright protects the **expression** — the actual code, text, images and design — not the **ideas** or functions. Counting steps, showing a weekly chart and awarding badges are ideas, and the rival implemented them independently without copying code or artwork. If the rival had copied the code, the icons or the screen layouts closely, that would be infringement. Other protections: a **trade mark** on the app's name and logo would stop the rival using a confusingly similar name; a **patent** could protect a genuinely new technical invention (for example a new way of measuring steps accurately with a phone's sensors), though software "as such" cannot be patented in the UK and Europe and a patent must be applied for and granted. Many companies rely instead on being first, being better and keeping their code secret.
:::
:::

::: exercise {level=2}
A student wants to use a photograph released under **CC BY-SA** in a poster for the school play, after cropping it and adding text. What must the student do? Could they use it if the licence were **CC BY-ND**?
::: solution
CC BY-SA allows copying and adaptation, including the cropped poster, on two conditions: **BY** — credit the photographer (name, the licence, and a link to the original where possible, and say that it was changed); **SA** — release the adapted poster under the same licence (CC BY-SA). Under **CC BY-ND** the photo may be shared only unchanged, so cropping it and adding text to it would not be allowed without separate permission; the student could ask the photographer or choose another photo.
:::
:::

::: exercise {level=3}
Compare how the UK's Computer Misuse Act and China's Criminal Law treat a person who, without permission, logs in to an ordinary company's email system, reads some messages and logs out, changing nothing. Then give one argument for and one argument against making such an act a crime even when nothing is damaged.
::: solution
**UK:** this is a section 1 offence if the person knew the access was unauthorised. Section 1 applies to any computer and requires no damage, no copying and no serious consequences, so the act is a crime (maximum two years in England and Wales, though a first offence of this kind would usually be punished far less severely). **China:** the first part of Article 285 is limited to systems concerned with state affairs, national defence and cutting-edge science and technology; for an ordinary company's system, the Criminal Law is concerned with illegally *obtaining data* or taking control where the circumstances are serious. Reading a few messages may therefore be handled as a violation of Article 29 of the Cybersecurity Law, with administrative penalties, unless the data obtained or the circumstances are serious enough for the criminal article — and if personal information was obtained, Article 253-1 may also be relevant. **For** criminalising: the intruder has already broken the security that protects everyone using the system; the owner cannot know nothing was changed and must spend money investigating; confidential messages have been read, which is itself a harm; and a clear rule deters people before they go further. **Against:** criminal punishment is severe for an act without lasting harm, especially for curious young people; a broad offence can deter legitimate security research; and lighter administrative penalties or civil remedies might be proportionate. A strong answer weighs these against each other rather than only listing them.
:::
:::

::: exercise {level=3}
A small team writes a game and wants to release it as open source, but they also want any company that builds a commercial product on their code to share its improvements. (a) Should they choose a permissive or a copyleft licence? Explain. (b) One team member wants to include a music track licensed CC BY-NC. Explain whether this fits a plan to sell a "deluxe edition" of the game. (c) Another member points out that they used a library whose licence nobody has checked. Describe, step by step, what the team should do before release.
::: solution
(a) **Copyleft** (for example the GPL). A permissive licence would let a company use the code in a closed-source product without sharing anything except the notice. Copyleft requires anyone who distributes a modified version, or a program built on the code, to release the source under the same licence, so improvements stay available to everyone. The team should accept that some companies will then avoid their code.

(b) **NC** forbids commercial use, so the track cannot be included in a paid deluxe edition without separate permission from the musician. It could be used in a free edition (with credit), or the team could ask the musician for a commercial licence, or use music under CC BY or CC0, or compose their own.

(c) 1. Identify the library exactly (name, version, where it came from). 2. Find its licence (usually a LICENSE file or the project page); if there is **no licence**, the team has no permission and must remove it or ask the author. 3. Check that its conditions are compatible with the team's chosen licence and plans — for example, a library under a licence that forbids commercial use, or one whose terms conflict with the GPL. 4. Check its own dependencies the same way ([[#ex-deps]]). 5. Record every dependency, its licence and the required notices in the project, and include those notices in the release. 6. If anything is unclear, replace the library or ask for advice before release, not after.
:::
:::
