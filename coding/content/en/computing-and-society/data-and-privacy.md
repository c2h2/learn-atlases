A fictional start-up launches *StudyBuddy*, a free revision app for 14- to 18-year-olds. To sign up you give your name, email, date of birth, school, home address and phone number, upload a photo, and allow the app to read your contacts "to find friends". Once you are in, it records which topics you revise, when, for how long and where, and how quickly you answer. Its privacy notice, 9000 words long, says that data "may be shared with selected partners to improve your experience". Within a year the company has detailed records on 200 000 teenagers: their schools, their weak subjects, their sleeping habits and their friends.

Nothing about this is unusual, and much of it might be useful. But should a revision app know where you live? Did anyone really agree to the sharing? Could the data be used to decide something about you — which adverts you see, which university courses are marketed to you, whether you are "at risk"? Data protection law exists to answer exactly these questions. This chapter explains what **personal data** is, the **principles** that govern its use, the **lawful bases** and **consent**, the **rights** the law gives you, how **tracking and profiling** work, and how two of the most important laws, the EU's **General Data Protection Regulation** (GDPR, also part of UK law as the UK GDPR) and China's **Personal Information Protection Law** (个人信息保护法, PIPL), compare.

You met the personal side of this in [[digital-citizenship/digital-footprint]] and [[digital-citizenship/privacy-and-sharing]]: what you share and how to protect it. Here we look from the other side, at the organisations that hold data about you, and at what the law requires of them. [[computing-and-society/computing-law]] introduced the difference between criminal and civil law; most of data protection is enforced by **regulators**, public bodies with powers to investigate, order changes and fine. As before, the laws are described in simplified form **as of 2026**.

## Personal data {#sec-personal}

::: definition Personal data {#def-personal-data}
**Personal data** (in the PIPL, **personal information**, 个人信息) is any information relating to an identified or identifiable living person, the **data subject**. A person is **identifiable** if they can be singled out, directly or indirectly, using the information together with other information that could reasonably be obtained — for example from a name, an identification number, location data, an online identifier, or a combination of facts about them. **Processing** means anything done with personal data: collecting, recording, storing, using, sharing, analysing or deleting it. The organisation that decides why and how data is processed is the **controller** (in the PIPL, the **personal information handler**, 个人信息处理者).
:::

The definition is deliberately wide. A name is personal data; so is an email address like `j.smith@…`, a phone's advertising identifier, a car's number plate, a photo of a face, an IP address in many contexts, or "the girl in Year 11 who plays the cello", if only one girl does. Data does not need to be secret to be personal: your name on a public sports results page is still personal data.

Some kinds of personal data can cause serious harm if misused — discrimination, embarrassment, danger — and both laws give them extra protection.

::: definition Special category data and sensitive personal information {#def-special}
Under the GDPR and UK GDPR, **special category data** is personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs or trade union membership, and genetic data, biometric data used to identify a person, data concerning health, and data concerning a person's sex life or sexual orientation. Processing it is forbidden unless one of a short list of conditions applies, such as the person's **explicit** consent. Under the PIPL, **sensitive personal information** (敏感个人信息) is information whose leak or misuse could easily harm a person's dignity or endanger their safety or property, including biometrics, religious beliefs, specific identities, medical health, financial accounts and a person's **whereabouts** (行踪轨迹), and **all personal information of children under 14**. It may be processed only for a specific purpose, when sufficiently necessary, with strict protection, and normally with the person's **separate consent** (单独同意).
:::

The two lists overlap but are not identical: the PIPL treats financial accounts, location tracks and everything about young children as sensitive, which the GDPR does not list as special categories (though it protects them in other ways); the GDPR lists political opinions and trade union membership explicitly.

Removing names does not automatically take data outside the law, because people can often be **re-identified**.

::: definition Anonymised and pseudonymised data {#def-anon}
Data is **anonymised** if it can no longer be linked to a person by anyone, using any means reasonably likely to be used; truly anonymised data is not personal data, and neither law applies to it. Data is **pseudonymised** if direct identifiers such as names have been replaced by codes, but the codes can still be linked back to people using extra information that is kept separately. Pseudonymised data is **still personal data**: pseudonymisation reduces risk but does not remove the law's protection.
:::

::: example Is it personal data? {#ex-classify}
For each item from StudyBuddy's database, say whether it is personal data, and whether it is special category data (GDPR) or sensitive personal information (PIPL). (a) "Revision sessions per week: 6", stored with an account number. (b) The total number of users in each country, published in a report. (c) A user's profile photo. (d) A note recorded by the app: "user says exam stress is causing panic attacks". (e) The precise GPS location of each revision session, for a 15-year-old user.
::: solution
(a) Personal data: the account number links it to one person (it is pseudonymised, not anonymous). Not special or sensitive in itself.

(b) Not personal data, provided the numbers are large enough that no individual can be picked out; totals of thousands of users are anonymous statistics. A "country" with only two users would be a different matter.

(c) Personal data. A photo becomes **biometric** special category data under the GDPR only when it is processed with specific technical means to identify someone (for example by face recognition); an ordinary profile picture is not. Under the PIPL, facial information used for recognition is sensitive biometric information.

(d) Personal data **and** health data: special category under the GDPR and sensitive under the PIPL. The app needs a special condition, such as explicit consent, and very good reasons, to record it at all.

(e) Personal data. Under the PIPL it is sensitive twice over: it is a person's whereabouts, and the user is a child. Under the PIPL any information about a child **under 14** is sensitive, so for a 15-year-old it is the location itself that makes it sensitive. Under the GDPR location is not a special category, but precise location tracking of a child is high-risk processing that requires strong justification and safeguards. A revision app has no need to know where each session happens.
:::
:::

## Principles of data protection {#sec-principles}

Both the GDPR and the PIPL are built on a small set of principles that apply to every use of personal data. Learning them is more useful than learning the detailed articles, because almost every specific rule follows from one of them.

::: theorem The data protection principles (GDPR Article 5) {#thm-principles}
Personal data must be:

1. processed **lawfully, fairly and transparently** — with a legal basis, in ways people would reasonably expect, and with clear information about what happens;
2. collected for **specified, explicit and legitimate purposes** and not used later in ways incompatible with them (**purpose limitation**);
3. **adequate, relevant and limited** to what is necessary for those purposes (**data minimisation**);
4. **accurate** and, where necessary, kept up to date;
5. kept in a form that identifies people **no longer than necessary** (**storage limitation**);
6. kept **secure**, protected against unauthorised or unlawful processing, loss, destruction or damage (**integrity and confidentiality**).

And the controller must be able to **demonstrate** that it complies with all of these (**accountability**).
:::

::: proof
These are the seven principles as set out in Article 5 of the GDPR, which the UK GDPR keeps. The PIPL states the same ideas in its own words: Articles 5 to 9 require processing to be lawful, proper, necessary and in good faith; to have a clear and reasonable purpose directly related to that purpose and limited to the minimum scope (最小必要); to be open and transparent; to ensure the quality and accuracy of the information; and to keep it secure, with the handler responsible for its processing. Article 19 adds that information should be kept for the shortest time necessary.
:::

**Data minimisation** is the principle StudyBuddy breaks most obviously, and it is also the one a programmer can most easily put into practice: for every piece of data you collect, write down the purpose that needs it. If no purpose needs it, do not collect it.

::: example Minimising a sign-up form {#ex-minimise}
StudyBuddy's stated purposes are to create an account (which needs an email address and, because the law treats young children differently, a date of birth), to show the syllabus for the user's school, and to send revision reminders. Write a program that lists the fields of the sign-up form that no stated purpose needs.
::: solution
```python
# What does each purpose really need? (fictional sign-up form for a revision app)
form_fields = ["name", "email", "date_of_birth", "school", "home_address",
               "phone", "photo", "contacts_list"]
purposes = {
    "create an account":       ["email", "date_of_birth"],
    "show the right syllabus": ["school"],
    "send revision reminders": ["email"],
}
needed = set()
for purpose, fields in purposes.items():
    needed.update(fields)

for field in form_fields:
    if field not in needed:
        print("not needed for any stated purpose:", field)
print(len(needed), "of", len(form_fields), "fields are needed")
```

Output:

```text
not needed for any stated purpose: name
not needed for any stated purpose: home_address
not needed for any stated purpose: phone
not needed for any stated purpose: photo
not needed for any stated purpose: contacts_list
3 of 8 fields are needed
```

Five of the eight fields have no stated purpose. The home address and the whole contacts list (which contains other people's personal data, collected without their knowledge) are the most serious. The program is only as good as the list of purposes, so the real work is human judgement: perhaps the app reasonably wants a display name, which could be a nickname rather than a full name, or a photo, which could be optional. A purpose may be added only if it is genuine and stated to users; inventing purposes to justify collecting data breaks the principle of transparency.
:::
:::

### Lawful bases

The first principle says processing must be lawful. Each law lists the **lawful bases** on which an organisation may rely, and the organisation must identify one before it starts.

::: definition Lawful bases (GDPR Article 6) {#def-lawful}
Processing of personal data is lawful only if at least one of these applies: the data subject has given **consent** for a specific purpose; it is necessary for a **contract** with the data subject (or to take steps they request before one); it is necessary to comply with a **legal obligation**; it is necessary to protect someone's **vital interests** (life or death); it is necessary for a **public task** carried out in the public interest or under official authority; or it is necessary for the controller's **legitimate interests**, unless these are overridden by the interests, rights and freedoms of the data subject, especially if the data subject is a child.
:::

The PIPL (Article 13) has a similar list — consent; necessity for a contract to which the person is a party or for managing employees; legal duties; responding to public health emergencies or protecting life, health and property in an emergency; news reporting and public-interest supervision within a reasonable scope; processing information the person has made public, within a reasonable scope; and other cases set by law — but, notably, **no "legitimate interests" basis**. A Chinese company that cannot point to another basis must therefore usually obtain consent, which is one reason consent plays a larger role in China.

## Consent {#sec-consent}

Consent sounds like the simplest basis — just ask — but it has strict conditions, because a tick in a box is meaningless if people do not understand it or have no real choice.

Under the GDPR, valid consent must be **freely given** (no pressure, and not a condition of a service that does not need the data), **specific** (to each purpose), **informed** (the person knows who is collecting what, and why) and **unambiguous** (a clear positive action, such as ticking an empty box: silence, inactivity and pre-ticked boxes do not count). It must be as easy to **withdraw** as to give. The PIPL similarly requires consent to be given voluntarily and explicitly with full knowledge, allows it to be withdrawn at any time through convenient means, and forbids refusing a product or service because a person does not consent to processing that the service does not need. For sensitive information, sharing with another organisation, public disclosure and transfers abroad, the PIPL requires **separate consent**: a specific agreement for that one thing, not hidden inside a general one.

Children are given extra protection. When an online service offered directly to children relies on consent, the GDPR requires a parent's consent below the age of 16, but lets each country choose an age between 13 and 16; the UK chose **13**. Under the PIPL, processing the personal information of a child **under 14** requires the consent of a parent or guardian, and handlers must have special rules for it. In the UK the Information Commissioner's **Age Appropriate Design Code** (the "Children's code"), which online services have been expected to follow since September 2021, also expects online services likely to be used by under-18s to set high-privacy defaults, switch location tracking off by default and avoid designs that nudge children to give up privacy.

::: warning Consent is not a magic word
Two mistakes are common. The first is to think that consent makes anything lawful: it does not, because the other principles still apply — a user cannot meaningfully "consent" to an app collecting far more than it needs, and the data must still be secure, accurate and deleted when no longer needed. The second is to rely on consent when it is not really free: an employee asked to "consent" by their boss, or a student who must agree to tracking to submit homework, has no real choice, so another lawful basis (and a much harder look at whether the processing is necessary) is needed. And a 9000-word notice that nobody reads is not "informed" consent, however carefully it is written.
:::

::: quiz
A game's sign-up page has a box, already ticked, saying "Send me offers from our partners". A 14-year-old in the UK leaves it ticked. Under the UK GDPR, has the player consented to receiving partners' offers?
- [ ] Yes, because they could have unticked it.
- [ ] Yes, because 14 is above the UK's age of 13.
- [x] No, because a pre-ticked box is not a clear positive action.
- [ ] No, because nobody under 16 can ever consent.
::: solution
Consent must be unambiguous and given by a clear affirmative act; a pre-ticked box that is merely left alone does not count, whatever the user's age. The player's age is not the problem here: in the UK a 13-year-old or older can consent for themselves to an online service, and the GDPR's default of 16 applies only where a country has not chosen a lower age. A valid design would leave the box unticked, explain who the partners are, and make it easy to change one's mind later.
:::
:::

## Your rights as a data subject {#sec-rights}

The GDPR gives every data subject a set of rights against controllers, and the PIPL gives very similar rights against handlers.

| right | GDPR / UK GDPR | PIPL |
|---|---|---|
| to be told what is collected, why, for how long, and who receives it | yes (privacy notices) | yes, the right to know and to decide |
| to **access** your data and get a copy | yes (a **subject access request**) | yes (to consult and copy) |
| to have inaccurate data **corrected** | yes (rectification) | yes |
| to have data **erased** | yes, in many cases (the "right to be forgotten") | yes, for example when the purpose is achieved or consent is withdrawn |
| to **restrict** or **object** to processing | yes; an absolute right to object to direct marketing | yes, to restrict or refuse processing |
| to **move** your data to another service (portability) | yes, in a common machine-readable format | yes, where conditions set by the regulator are met |
| protections against decisions made **solely by automated** means | yes | yes, including the right to an explanation and to refuse |

These rights are not unlimited. A school does not have to delete exam results because a student asks; it has a legal duty to keep them for a time. A company may refuse an erasure request if it needs the data to defend a legal claim. But the **burden is on the organisation** to show why a right does not apply.

The right of access is the most used. In the UK a controller must normally respond to a subject access request within **one month** of receiving it, without charge, and can extend this by up to two further months for complex or numerous requests. The Information Commissioner's Office explains that "one month" runs to the corresponding calendar date in the next month — and, if that month has no such date, to its last day. (Its guidance also moves a deadline that falls on a weekend or bank holiday to the next working day; we leave that out here.)

::: example Calculating a response deadline {#ex-sar}
Write a function that, given the date a subject access request was received, returns the date one month later according to the rule above, and test it on requests received on 4 March 2026, 31 January 2026, 31 January 2028 and 15 December 2026.
::: solution
```python
import calendar
from datetime import date

def one_month_later(d):
    """Same day number next month; if that month is too short, its last day."""
    year, month = (d.year + 1, 1) if d.month == 12 else (d.year, d.month + 1)
    last_day = calendar.monthrange(year, month)[1]
    return date(year, month, min(d.day, last_day))

for received in [date(2026, 3, 4), date(2026, 1, 31), date(2028, 1, 31), date(2026, 12, 15)]:
    print(received, "->", one_month_later(received))
```

Output:

```text
2026-03-04 -> 2026-04-04
2026-01-31 -> 2026-02-28
2028-01-31 -> 2028-02-29
2026-12-15 -> 2027-01-15
```

`calendar.monthrange(year, month)` returns a pair whose second item is the number of days in that month, which handles leap years: February has $28$ days in 2026 and $29$ in 2028. The December case needs the year to roll over. Adding a fixed $30$ days would give the wrong answer for most of these dates — date arithmetic is a classic source of bugs, and a library is safer than doing it by hand. A real system would also log the date of receipt and alert staff well before the deadline.
:::
:::

## Tracking and profiling {#sec-tracking}

Much personal data is never typed in by anyone. It is collected automatically as people use websites and apps.

- **Cookies** are small files a website stores in your browser; some are needed for the site to work (keeping you logged in, remembering a shopping basket), others record what you do across visits and across many sites, usually for advertising. In the UK and EU, storing non-essential cookies normally requires consent, which is why so many sites show cookie banners.
- **Device identifiers and fingerprinting**: apps can read an advertising identifier from a phone, and websites can combine details such as screen size, fonts and browser version into a "fingerprint" that recognises a device even without cookies.
- **Location data** from GPS, Wi-Fi networks and mobile masts reveals home, school, routines and, indirectly, health, religion and relationships.
- **Data brokers** are companies that buy, combine and sell data about people from many sources, building detailed profiles of people who have never heard of them.

Collected data is turned into predictions about people.

::: definition Profiling and automated decisions {#def-profiling}
**Profiling** is any automated processing of personal data to evaluate or predict aspects of a person — their interests, behaviour, location, health, reliability or economic situation. A decision based **solely on automated processing** is one made by a computer system with no meaningful human involvement. Under the GDPR (Article 22), a person has the right not to be subject to such a decision if it has legal or similarly significant effects on them — refusing a loan, rejecting a job application — except in limited cases, and then with safeguards: the right to human intervention, to express their view and to contest the decision. Under the PIPL (Article 24), automated decision-making must be transparent and fair, must not impose unreasonable differences in prices or other trading conditions, and people may ask for an explanation and refuse decisions made solely by automated means that significantly affect their rights.
:::

The UK amended its version of these rules with the **Data (Use and Access) Act 2025**, allowing significant automated decisions on more lawful bases while keeping safeguards — being told about the decision, being able to challenge it and obtaining human review — and keeping tighter limits where special category data is involved.

Profiling can reveal things a person never disclosed. Each individual data point looks harmless; the pattern does not.

::: widget knn
points: 1,2,not flagged; 2,1,not flagged; 2,3,not flagged; 3,2,not flagged; 1,4,not flagged; 4,1,not flagged; 3,4,not flagged; 7,8,flagged as low mood; 8,7,flagged as low mood; 8,9,flagged as low mood; 9,8,flagged as low mood; 6,9,flagged as low mood; 9,6,flagged as low mood; 7,6,flagged as low mood
k: 3
query: 5, 6
xlabel: app use after midnight (hours per week)
ylabel: sad songs played (per day, scaled 0 to 10)
caption: A fictional music app labels past users "flagged as low mood" and uses nearest neighbours to label new ones from two harmless-looking measurements. Drag the new point: a user who listens late at night to sad songs is labelled "low mood" — a guess about their **health**, which they never shared. Turn on the regions and try $k = 1$ and $k = 5$. Ask: did users agree to this inference? Is it accurate? Who could use it — an advertiser, an insurer — and how? Under both the GDPR and the PIPL an inference about health is treated like health data.
:::

::: example Pseudonymised is not anonymous {#ex-pseudo}
A school publishes survey results with each 4-digit student ID replaced by the first 12 characters of its SHA-256 hash, a standard one-way function ([[networks-advanced/encryption-and-keys]]), and calls the data "anonymous". Show, on this toy example, why that is wrong, and how a **keyed** hash, whose key the school keeps secret, prevents the attack.
::: solution
```python
import hashlib, hmac

def plain_hash(student_id):
    return hashlib.sha256(student_id.encode()).hexdigest()[:12]

# A "pseudonymised" record published with a plain hash of a 4-digit student ID
published = plain_hash("4071")
print("published pseudonym:", published)

# Anyone can hash all 10 000 possible IDs and compare
for n in range(10000):
    guess = f"{n:04d}"
    if plain_hash(guess) == published:
        print("re-identified: student", guess)
        break

# With a secret key, the pseudonym cannot be recomputed without the key
key = b"kept-secret-by-the-school"
def keyed_hash(student_id):
    return hmac.new(key, student_id.encode(), hashlib.sha256).hexdigest()[:12]
print("keyed pseudonym:", keyed_hash("4071"))
```

Output:

```text
published pseudonym: b55184dec351
re-identified: student 4071
keyed pseudonym: 56be88518147
```

A hash cannot be "reversed" directly, but when there are only $10\,000$ possible inputs anyone can hash every one and look for a match, which takes a fraction of a second. So the plain hash is just a different label for the same student. With a **keyed hash** (HMAC, from Python's standard `hmac` module), the pseudonym depends on a secret key, so outsiders cannot recompute it. But the school, which holds the key, can still link each pseudonym to a student: the data is **pseudonymised**, not anonymised, and remains personal data ([[#def-anon]]). And if the survey also contains form group, age and gender, a pseudonym does nothing to stop someone recognising a student from those details. True anonymisation usually means publishing only aggregated statistics, with small groups suppressed.
:::
:::

## The GDPR and the PIPL compared {#sec-compare}

The EU's GDPR, applying since 25 May 2018, and China's PIPL, in force since 1 November 2021, are two of the most influential data protection laws in the world. The UK keeps the GDPR in its own law as the UK GDPR, alongside the **Data Protection Act 2018**. The laws share their principles; their differences reflect different legal systems and priorities.

| | GDPR / UK GDPR | PIPL |
|---|---|---|
| who it protects | people whose data is processed by organisations in the EU / UK, and people in the EU / UK whose data is processed by organisations abroad that offer them goods or services or monitor their behaviour | people in China, including when organisations abroad process their information to provide them with products or services or to analyse their behaviour |
| lawful bases | six, including **legitimate interests** | seven, with **no** legitimate-interests basis; consent plays a larger role |
| extra-protected data | special categories (health, biometrics, beliefs, ethnicity, sexuality …) | sensitive personal information, including financial accounts, whereabouts and **all** data of children under 14 |
| children | parental consent below 13–16 for online services (UK: 13) | guardian consent below 14 |
| sending data abroad | allowed to countries with "adequate" protection, or with safeguards such as standard contract clauses | requires one of: a security assessment by the Cyberspace Administration of China, certification, or a standard contract, plus separate consent |
| regulators | a data protection authority in each EU country; in the UK the Information Commissioner's Office | the Cyberspace Administration of China (国家网信部门) and other departments |
| maximum fines | €20 million or 4% of worldwide annual turnover, whichever is higher (UK: £17.5 million or 4%) | ¥50 million or 5% of the previous year's turnover for serious violations; responsible managers can also be fined personally |

Both laws apply far beyond their borders: a small app developer anywhere in the world who offers an app to users in Europe or China may be covered. That reach is one reason why the principles of these laws have spread around the world — many companies find it simpler to apply one high standard to all users.

::: quiz
Which statement about the GDPR and the PIPL is correct?
- [ ] Both allow companies to process personal data on the basis of their "legitimate interests".
- [x] Under the PIPL, all personal information of a child under 14 is sensitive personal information.
- [ ] Removing names from a dataset always takes it outside both laws.
- [ ] Neither law applies to companies located outside the EU or China.
::: solution
The PIPL lists the personal information of minors under 14 as sensitive. Only the GDPR has a legitimate-interests basis. Removing names usually produces **pseudonymised** data, which is still personal data; only truly anonymised data falls outside the laws. And both laws apply to some organisations abroad, for example those that offer services to, or analyse the behaviour of, people in the EU or China.
:::
:::

## Privacy by design {#sec-design}

The GDPR requires **data protection by design and by default**: privacy must be built into a system from the start, and the default settings must be the most protective ones, rather than privacy being added after complaints. For processing likely to cause a high risk to people — large-scale processing of children's or health data, systematic monitoring, new technologies — the controller must carry out a **data protection impact assessment** (DPIA) before it starts. The PIPL requires a similar **personal information protection impact assessment** (个人信息保护影响评估) before processing sensitive information, using it for automated decision-making, sharing it or sending it abroad, among other cases.

::: algorithm A privacy review for a new feature {#alg-dpia}
```text
1. Describe the feature: what personal data, about whom, from where,
   stored where, for how long, shared with whom.
2. State the purpose of each item of data, and the lawful basis.
   Remove every item with no purpose (minimisation).
3. Check for special category / sensitive data and for children's data;
   if present, find the extra condition (e.g. explicit or separate consent)
   or redesign to avoid it.
4. Identify risks to the people concerned: leaks, re-identification,
   unfair profiling, surprise uses, data kept too long.
5. Choose measures for each risk: collect less, pseudonymise, aggregate,
   encrypt, restrict access, delete on a schedule, privacy-protective
   defaults, clear notices.
6. Decide: is the remaining risk acceptable? If not, change or drop the feature.
7. Record the review, and repeat it when the feature changes.
```
:::

::: example Redesigning StudyBuddy {#ex-redesign}
Apply [[#alg-dpia]] to StudyBuddy's plan to record the precise location of each revision session "to recommend good places to study".
::: solution
1. Data: GPS position and time of each session, for users aged 14–18, stored indefinitely on the company's servers. 2. Purpose: recommending study places; lawful basis would have to be consent. But the recommendation does not need precise positions or a history: a user could simply choose "home", "library" or "school", or the app could suggest places near a town the user types in. 3. Location is sensitive under the PIPL (whereabouts) and, for a child under 14, everything is; under the GDPR precise tracking of children is high-risk, and the UK Children's code expects geolocation to be off by default. 4. Risks: the history reveals where each teenager lives and goes to school and when they are alone; a leak could put them in danger; the data could be used for advertising or sold. 5. Measures: do not collect GPS at all; if a location feature is kept, make it off by default, use coarse location (town level), process it on the phone rather than storing it, never keep a history, and never share it. 6. With these changes the risk is low; with the original design it is not acceptable. 7. The decision and reasons are written down. The redesigned feature serves the same purpose with almost none of the risk — the typical result of doing the review **before** building.
:::
:::

::: history
In 1890 two American lawyers, Samuel Warren and Louis Brandeis, published "The Right to Privacy", arguing — in response to newspaper gossip and the new portable camera — that the law should protect "the right to be let alone". Computers raised the stakes: in 1970 the German state of Hesse passed one of the world's first data protection laws, in 1980 the OECD agreed guidelines whose principles (collection limitation, purpose specification, security and others) underlie almost every later law, the UK passed its first Data Protection Act in 1984, and the EU adopted its Data Protection Directive in 1995. In March 2018 it was reported that a political consultancy, Cambridge Analytica, had obtained data on tens of millions of Facebook users through a personality-quiz app that collected data about the quiz-takers' friends; the UK's Information Commissioner fined Facebook £500 000, the maximum under the old law. Two months later, on 25 May 2018, the GDPR began to apply, with much larger fines. China's Personal Information Protection Law came into force on 1 November 2021.
:::

## Where this leads

[[databases-and-sql/integrity-and-privacy]] shows how databases enforce access control and how SQL injection leaks data; [[networks-advanced/encryption-and-keys]] explains the encryption and hashing that keep data confidential. [[computing-and-society/ethics-of-technology]] asks how to reason about privacy when the law gives no clear answer, and [[computing-and-society/ai-in-society]] returns to profiling, automated decisions and surveillance in the age of AI.

::: summary
- **Personal data** is any information relating to an identified or identifiable living person ([[#def-personal-data]]). **Special category** (GDPR) and **sensitive** (PIPL) data — health, biometrics, beliefs, and under the PIPL also location tracks, financial accounts and all data of children under 14 — get extra protection.
- **Pseudonymised** data is still personal data; only truly **anonymised** data is outside the law, and removing names is rarely enough ([[#ex-pseudo]]).
- Seven **principles** govern all processing: lawfulness, fairness and transparency; purpose limitation; data minimisation; accuracy; storage limitation; security; accountability ([[#thm-principles]]).
- Processing needs a **lawful basis**; **consent** must be freely given, specific, informed, unambiguous and easy to withdraw. Children need parental consent below 13 in the UK (GDPR default 16) and below 14 in China.
- Data subjects have **rights**: to be informed, access (one month to respond in the UK), correction, erasure, restriction and objection, portability, and protections against significant **solely automated decisions**.
- **Tracking** (cookies, identifiers, location, data brokers) feeds **profiling**, which can infer sensitive facts people never shared.
- The **GDPR** and **PIPL** share principles but differ in lawful bases, sensitive data, children's age, cross-border transfers and fines; both reach organisations abroad.
- **Privacy by design**: review risks before building ([[#alg-dpia]]), collect less, and make the protective setting the default.
:::

## Exercises

::: exercise {level=1}
State whether each is personal data: (a) a student's exam candidate number held by the exam board; (b) "38% of Year 10 students walk to school" in a school newsletter; (c) a recording of a customer's voice on a support line; (d) the IP address of a visitor in a website's logs, which the website could link to the visitor's account.
::: solution
(a) Yes: it identifies one student to anyone with the board's records. (b) No, provided Year 10 is large enough that no individual can be identified — an aggregated statistic. (c) Yes: a voice recording relates to an identifiable person (and if used to identify them by voice recognition, it becomes biometric data). (d) Yes: it can be linked to a particular person's account.
:::
:::

::: exercise {level=1}
Name the principle of [[#thm-principles]] that each organisation breaks: (a) a gym keeps the records of members who left fifteen years ago "in case they come back"; (b) a school's lunch-payment system stores students' medical histories; (c) a shop uses email addresses collected for delivery updates to sign customers up to a political campaign's mailing list; (d) a club keeps its membership list in an unprotected file on a public website.
::: solution
(a) Storage limitation: data kept far longer than necessary. (b) Data minimisation: medical histories are not needed to pay for lunch (an allergy flag might be, with care). (c) Purpose limitation (and lawfulness/transparency): data collected for one purpose is used for an incompatible one without a lawful basis. (d) Integrity and confidentiality (security).
:::
:::

::: exercise {level=1 check="13"}
In the UK, from what age can a young person give their own consent to an online service offered directly to children, where the service relies on consent? (Enter the age.)
::: solution
**13**. The GDPR sets 16 as the default but allows each country to choose an age between 13 and 16; the UK chose 13. Below that age, a parent's consent is needed. In China the comparable age under the PIPL is 14.
:::
:::

::: exercise {level=2}
Predict the output of this program, which applies a retention rule ("delete records more than 6 years after a member leaves") to fictional records. Then point out one way in which it could delete data that must be kept.

```python
members = [("Ash", 2017), ("Bea", 2020), ("Cal", None), ("Dee", 2019)]   # (name, year left)
this_year = 2026
keep = []
for name, left in members:
    if left is None or this_year - left <= 6:
        keep.append(name)
    else:
        print("delete", name)
print("keep", keep)
```
::: solution
Output:

```text
delete Ash
delete Dee
keep ['Bea', 'Cal']
```

The loop prints a "delete" line as it meets each old record, then the list of names kept. Ash left in 2017: $2026 - 2017 = 9 > 6$, so the record is deleted. Dee left in 2019: $7 > 6$, deleted too. Bea left in 2020: $6 \le 6$, kept. Cal has not left (`None`), so is kept. Ways it could delete data that must be kept: there may be a legal obligation or an ongoing dispute (for example an unpaid bill or an accident claim) that requires keeping some records longer, and the program deletes them regardless. A real system marks records that are on "legal hold" and are exempt from automatic deletion, and logs every deletion.
:::
:::

::: exercise {level=2 check="2028"}
Using the rule of [[#ex-sar]], a subject access request received on 29 January in some year must be answered by 29 February of that year. Which is the first year after 2026 for which this is true? (Enter the year.)
::: solution
The deadline is 29 February only if February has $29$ days, that is in a leap year. After 2026 the next leap year is **2028** (divisible by 4 and not a century year). In 2027 the deadline would be 28 February. You can check with `one_month_later(date(2028, 1, 29))`, which returns `2028-02-29`.
:::
:::

::: exercise {level=2}
A fictional online clothes shop shows a higher price for the same jacket to customers whose browsing history suggests they are wealthy and not price-sensitive. Discuss whether this is allowed under the PIPL and the GDPR, and whether it is fair.
::: solution
**PIPL:** Article 24 requires automated decision-making to be fair and just and forbids unreasonable differential treatment of individuals in transaction conditions such as price; personalised pricing of this kind (often called 大数据杀熟 in China) is the practice the rule targets, and other Chinese rules on pricing and algorithms also address it. **GDPR:** there is no single rule against personalised prices, but the profiling needs a lawful basis (in the UK/EU, tracking cookies need consent), must be transparent — customers must be told that prices are personalised and how — and must be fair; consumer protection law in the EU also requires shops to tell customers when a price is personalised by automated decision-making. Whether the price itself is significant enough to engage Article 22 is debatable. **Fairness:** the shop would say prices always vary (sales, discounts) and that lower prices for price-sensitive customers help them. Against this: the customer does not know and cannot compare, the inference may be wrong, it exploits data collected for another purpose, and it may disadvantage groups systematically. A good answer weighs both and notes that transparency changes the picture considerably.
:::
:::

::: exercise {level=3}
A school wants to install a system that photographs students' faces at the canteen tills and recognises them so that lunches are charged to their accounts without cards. Carry out the main steps of [[#alg-dpia]] under the UK GDPR, and give your recommendation.
::: solution
1. **Data:** face images and templates (biometric data) of students aged 11–18, linked to payment accounts; stored by the school or a supplier. 2. **Purpose and basis:** fast payment. Biometric data used for identification is **special category** data, so as well as a lawful basis an Article 9 condition is needed; in practice this would be **explicit consent**. (In England and Wales, the Protection of Freedoms Act 2012 also requires schools to notify parents and obtain written parental consent before processing a pupil's biometric information, and to respect any objection by the pupil.) 3. Consent must be freely given, so there must be an **alternative** — a card or PIN — for anyone who does not consent, with no disadvantage. 4. **Risks:** a breach of biometric data cannot be fixed by "changing your face"; function creep (later use for attendance or behaviour monitoring); errors charging the wrong student; students feeling watched. 5. **Measures:** store templates rather than photos, encrypted; delete them when students leave or withdraw consent; contract terms forbidding other uses by the supplier; staff access logs; a clear notice; a review after a term. 6. **Recommendation:** the purpose — a slightly faster queue — is weak compared with the sensitivity of the data, and a card or PIN achieves almost the same result with no biometric data. Data minimisation suggests the school should choose the less intrusive option; if it proceeds, it must offer a genuine alternative and obtain explicit consent. 7. Record the assessment. A strong answer reaches a clear recommendation and justifies it.
:::
:::

::: exercise {level=3}
The output of [[#ex-pseudo]] shows that the plain hash of a 4-digit ID could be reversed by trying all $10\,000$ possibilities. (a) Would using all 64 characters of the hash instead of 12 make the published pseudonyms safe? (b) Would 8-digit IDs make them safe? (c) The keyed version is safe from outsiders — explain why the data is nevertheless still personal data in the school's hands, and give one further thing that could re-identify students even with perfect pseudonyms.
::: solution
(a) No. The attack does not try to undo the hash; it hashes every possible ID and compares. A longer hash only makes accidental collisions rarer; the number of guesses needed is still $10\,000$. (b) No. $10^8 = 100$ million guesses is still easy for a computer: SHA-256 is designed to be fast, and a laptop can compute millions of hashes per second, so the search takes seconds to minutes. Any identifier with a small or predictable set of possible values (phone numbers, dates of birth, postcodes) can be re-identified this way. (c) The school holds the key, so it can compute the pseudonym of any student and link the data back: the data relates to identifiable people and is **pseudonymised**, so the law still applies to it. Further re-identification: the other columns. If the survey gives form group, gender and age, a student who is the only boy aged 15 in their form is identified by those alone (see the re-identification example in [[ai-and-machine-learning/ai-ethics-and-safety]]); answers themselves ("I play cello in the county orchestra") can identify people too. Publishing only aggregated results, with small groups suppressed, avoids both problems.
:::
:::
