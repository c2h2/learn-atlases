For twenty years, a school kept its computers' brains in a cupboard: a rack of servers holding everyone's files, the email system and the website, with an air-conditioning unit that rattled and a network manager who came in on Saturdays to change the backup tapes. Today that cupboard is empty. Students' work lives in an online office suite, email is run by a large provider, and the website runs on a few rented virtual machines in a data centre the school has never seen. When results are published each August and traffic jumps a hundredfold for a morning, the website quietly starts extra servers, and the school pays for them only for those hours.

This is **cloud computing**: running programs and storing data on remote servers, owned and operated by someone else, reached over the internet and paid for as a service. The popular joke is that "the cloud is just someone else's computer". That is true, and important — your data is on a real machine in a real building, under someone else's control — but it misses what makes the cloud different: computing that can be switched on in seconds, scaled up and down with demand, and paid for by the minute, like electricity. This final chapter brings the course together. Everything in it rests on what came before: client–server systems ([[networks-advanced/client-server-and-peer-to-peer]]) built from HTTP and APIs ([[networks-advanced/the-web-and-http]]), reachable everywhere thanks to routing ([[networks-advanced/routing]]), and protected — or not — by the defences of [[networks-advanced/network-security]]. We look at what the cloud is made of, the three service models, the economics of elasticity, how reliability is engineered and measured, and how to weigh the benefits against the risks for an individual, a school or a business.

## What the cloud is

::: definition Cloud computing {#def-cloud}
**Cloud computing** is the delivery of computing resources — processing, storage, networks, databases and complete applications — as a service over a network, with these characteristics:

- **on-demand self-service**: a customer can obtain resources at any time, through a website or an API, without a person at the provider having to act;
- **broad network access**: the resources are reached over the internet from any kind of device;
- **resource pooling**: the provider's hardware is shared between many customers, each isolated from the others;
- **rapid elasticity**: resources can be added or released quickly, even automatically, to match demand;
- **measured service**: use is measured, and customers typically **pay for what they use**.
:::

### Data centres

Behind the cloud are **data centres**: buildings holding thousands to hundreds of thousands of servers in racks, with fast internal networks, connections to many internet providers, and enormous supplies of power and cooling. A large data centre can draw as much electricity as a small town. Everything is duplicated: two power feeds, batteries and generators for power cuts, several network connections. Providers group data centres into **regions** (a city or a country) and, within a region, separate **availability zones** — data centres far enough apart not to share a flood or power failure, but close enough to copy data between them quickly. A customer who places copies of their system in two zones survives the loss of a whole building.

### Virtualisation

How can one physical server be shared safely between strangers? The key technology is **virtualisation**.

::: definition Virtual machine and container {#def-virtualisation}
A **hypervisor** is software that runs on a physical server and divides its processors, memory and storage into several **virtual machines** (VMs). Each VM behaves like a separate computer with its own operating system, isolated from the others on the same hardware. A **container** is a lighter-weight form of isolation: several containers share one operating system kernel, but each has its own files, programs and network settings. Containers start in a fraction of a second and package an application with exactly the libraries it needs, so it runs the same way on a laptop and in the cloud.
:::

Virtualisation is what makes elasticity possible: starting a new "server" means starting a new VM or container on hardware that is already running, which takes seconds, not weeks of ordering and installing a machine.

## Three service models

Cloud services are sold at different levels of the "stack" of things a running application needs: hardware, networking, virtualisation, operating system, runtime (such as Python and its libraries), the application itself, and the data.

::: definition IaaS, PaaS and SaaS {#def-service-models}
- **Infrastructure as a service (IaaS)**: the provider supplies virtual machines, storage and networks; the customer installs and manages the operating system, software and data. *Example:* renting virtual servers to run your own web server.
- **Platform as a service (PaaS)**: the provider also manages the operating system and runtime; the customer supplies only the application code and its data. *Example:* uploading a Python web application and letting the platform run it, update the system underneath and add copies under load.
- **Software as a service (SaaS)**: the provider supplies a complete application, used through a browser or app; the customer only uses it and manages its own data and users. *Example:* online email, office suites, a school's homework platform.
:::

The further you go from IaaS towards SaaS, the less you have to manage — and the less you control. A useful way to see this is to ask who is responsible for each layer:

| layer | on premises (own servers) | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| data, user accounts and access settings | customer | customer | customer | customer |
| application | customer | customer | customer | provider |
| runtime and operating system | customer | customer | provider | provider |
| virtualisation, servers, storage | customer | provider | provider | provider |
| buildings, power, network | customer | provider | provider | provider |

This is the **shared responsibility model**: the provider secures the cloud itself, the customer secures what they put in it. Note the top row. In every model, the customer remains responsible for their **data**, for **who can access it**, and for **configuring** the service correctly.

::: warning "The cloud provider looks after security"
The provider protects its buildings, hardware and the services it runs — usually far better than a small organisation could. But a great many cloud data leaks happen because a **customer** misconfigured something: a storage area left readable by anyone on the internet, an administrator account without two-factor authentication, a password written into code that was published. Similarly, "it's in the cloud, so it's backed up" is not always true: if a user deletes a file, or ransomware encrypts a synchronised folder, the cloud may faithfully synchronise the damage. Customers must still set access carefully, turn on multi-factor authentication, keep their own backups of important data, and check the settings.
:::

Clouds are also described by who may use them: a **public cloud** is shared by many customers of a provider; a **private cloud** uses the same technology inside one organisation, on hardware it controls; a **hybrid cloud** combines the two — for example, keeping sensitive records on the organisation's own servers while running the public website in a public cloud.

::: quiz
A school starts using an online quiz platform: teachers sign in through a browser, create quizzes and see results; the company runs everything else. Which service model is this?
- [ ] Infrastructure as a service
- [ ] Platform as a service
- [x] Software as a service
- [ ] A private cloud
::: solution
The school uses a complete application through a browser and manages only its own content and users: that is SaaS. With PaaS the school would be writing and uploading its own application; with IaaS it would be renting virtual machines and installing software on them. A private cloud would be one that only the school uses, on infrastructure it controls.
:::
:::

::: example Choosing a service model {#ex-choose-service}
The school's sixth-form computing group wants to put a room-booking system online. They consider three options: (a) rent a virtual machine and install a web server, Python and a database on it themselves; (b) upload their own Python booking application to a platform that runs it; (c) subscribe to an existing online booking service. For each, say which service model it is and what the group would have to look after.
::: solution
(a) **IaaS.** The group controls everything from the operating system up, so they can use any software they like — and they must install security updates for the operating system, web server and database, configure the firewall, set up backups and fix whatever breaks, during the holidays too.

(b) **PaaS.** The provider runs and updates the operating system and Python and can add copies under load; the group writes and maintains only the application and decides who may use it. They still have to keep their own code secure — validating input and using parameterised queries ([[networks-advanced/network-security]]) — because the platform cannot fix bugs in their program.

(c) **SaaS.** Nothing to install or update; the group only sets up rooms and user accounts. But they get only the features the service offers, they must check where the booking data (with staff and student names) is stored, and they learn little about programming.

For a project whose purpose is learning to build software, (b) is the usual sweet spot: real code, without spending the project on server administration. If the school simply needs bookings to work, (c) is the sensible choice.
:::
:::

## Elasticity and cost

Owning servers means paying up front (**capital expenditure**) for enough capacity for the busiest moment you expect, and then paying for power, space, maintenance and staff whether the servers are busy or idle. Cloud computing turns this into **operating expenditure**: a bill each month for what was used.

::: example Buy or rent? {#ex-break-even}
A small business needs one server. Buying it costs £6000 up front plus £50 a month for power and maintenance. A comparable cloud virtual machine costs £300 a month, including everything. After how many months is the purchase cheaper?
::: solution
After $x$ months, the total cost of owning is $6000 + 50x$ and of renting is $300x$. They are equal when

$$
6000 + 50x = 300x \quad\Longrightarrow\quad 250x = 6000 \quad\Longrightarrow\quad x = 24 .
$$

So if the server will be needed for more than two years at a steady load, buying is cheaper on these figures. But the comparison leaves things out on both sides. Owning also needs a secure room, someone's time to install updates and fix faults, backups, and a replacement after about five years; the rented machine can be switched off when not needed, upgraded in minutes, and comes with the provider's redundancy. And if the load is **not** steady, renting has a much bigger advantage, as the next example shows.
:::
:::

::: widget plot
f: 6000 + 50x; m x
x: 0, 48
y: 0, 16000
sliders: m=300:100:600:10
labels: buy (£6000 + £50 a month); rent (£m a month)
title: Total cost of owning versus renting a server
caption: The horizontal axis is months, the vertical axis total pounds spent. The lines cross at the break-even point, $24$ months when the cloud costs $m = 300$ a month. Drag $m$: how does the break-even point move if the cloud machine costs £400 or £200 a month? Why is the rental line straight through the origin?
:::

The cloud's real economic advantage is **elasticity**: matching capacity to demand as it changes. A website with a busy morning and a quiet night needs, with its own servers, enough hardware for the peak all the time; in the cloud, it can **autoscale** — the platform measures the load and adds or removes servers automatically.

```python
import math

# Requests per minute to a school's results website, hour by hour on results day (06:00 to 17:00)
demand = [50, 200, 1800, 2400, 1500, 900, 600, 400, 300, 250, 200, 150]
PER_SERVER = 500                  # requests per minute one server can handle
PRICE = 0.20                      # pounds per server per hour

autoscaled = [math.ceil(d / PER_SERVER) for d in demand]
fixed = max(autoscaled)           # without elasticity: enough servers for the peak, all day

print("servers each hour:", autoscaled)
print("fixed for the peak:", fixed, "servers x", len(demand), "hours = £" + format(fixed * len(demand) * PRICE, ".2f"))
print("autoscaled:", sum(autoscaled), "server-hours = £" + format(sum(autoscaled) * PRICE, ".2f"))
```

Output:

```text
servers each hour: [1, 1, 4, 5, 3, 2, 2, 1, 1, 1, 1, 1]
fixed for the peak: 5 servers x 12 hours = £12.00
autoscaled: 23 server-hours = £4.60
```

Autoscaling uses $23$ server-hours instead of $60$, less than $40\%$ of the cost — and, more importantly, the website does not collapse at $09{:}00$ because someone guessed the peak too low.

::: widget plot
f: 50 + 2350 exp(-(x - 9)^2 / 2); c ceil((50 + 2350 exp(-(x - 9)^2 / 2)) / c)
x: 6, 18
y: 0, 3000
sliders: c=500:100:1000:100
hlines: 2500
labels: demand (requests per minute); capacity with autoscaling
title: Elastic capacity on results day
caption: The smooth curve is the demand through the day (hours on the horizontal axis); the steps are the capacity when servers, each handling $c$ requests per minute, are added and removed to keep up; the horizontal line is a fixed capacity big enough for the peak. The gap between the fixed line and the demand is paid for but unused. Drag $c$: with bigger servers, how does the staircase change, and why does it waste more capacity in the quiet hours?
:::

## Reliability

Cloud providers promise **availability** in a **service level agreement** (SLA), usually as a percentage of time: "99.9% availability each month". The number of nines matters more than it looks.

```python
HOURS_PER_YEAR = 365 * 24

for availability in [0.99, 0.999, 0.9999, 0.99999]:
    down_minutes = (1 - availability) * HOURS_PER_YEAR * 60
    print(f"{availability:.3%} available: down {down_minutes:8.1f} minutes a year")

a = 0.99                                    # one server's availability
for k in [1, 2, 3]:
    print(k, "independent copies:", f"{1 - (1 - a) ** k:.6f}")
```

Output:

```text
99.000% available: down   5256.0 minutes a year
99.900% available: down    525.6 minutes a year
99.990% available: down     52.6 minutes a year
99.999% available: down      5.3 minutes a year
1 independent copies: 0.990000
2 independent copies: 0.999900
3 independent copies: 0.999999
```

"Two nines" allows more than three and a half days of downtime a year; "five nines" allows about five minutes. The second half of the output shows how providers reach such numbers with components that are individually much less reliable: **redundancy**.

::: theorem Availability of redundant and chained components {#thm-availability}
Suppose components fail independently, and component $i$ is available a fraction $a_i$ of the time.

- **In parallel** (the system works if **at least one** of $k$ copies works): availability $= 1 - (1 - a_1)(1 - a_2)\cdots(1 - a_k)$.
- **In series** (the system works only if **every** component works): availability $= a_1 a_2 \cdots a_k$.
:::

::: proof
In parallel, the system is down only when every copy is down. Copy $i$ is down with probability $1 - a_i$, and with independent failures the probability that all are down is the product $(1 - a_1)\cdots(1 - a_k)$; the system is up the rest of the time. In series, the system is up only when every component is up, which by independence has probability $a_1 a_2 \cdots a_k$.
:::

The theorem explains two facts about real systems. Parallel copies multiply the *unavailability* by small numbers, so two $99\%$ servers give $99.99\%$. But every component a request must pass through in series *reduces* availability, so a chain of many "reliable" parts can be unreliable. And, as with defence in depth, everything depends on independence: two copies in the same building, on the same power supply, or running the same faulty software update, can fail together — which is why providers separate availability zones and roll out changes gradually.

::: example A website's availability {#ex-availability}
A school's website needs its load balancer (availability $99.99\%$), its database ($99.9\%$) and at least one of two web servers (each $99\%$). Assuming independent failures, what is the website's availability, and about how many hours a year is it down?
::: solution
The two web servers are in parallel: $1 - (0.01)(0.01) = 0.9999$. This pair, the load balancer and the database are in series:

$$
0.9999 \times 0.999 \times 0.9999 \approx 0.99880 .
$$

So the site is available about $99.88\%$ of the time and down about $0.0012 \times 8760 \approx 10.5$ hours a year. The weakest link is the single database: duplicating it (a standby copy in another zone) would raise the availability more than anything else. Python: `0.9999 * 0.999 * (1 - 0.01**2)` gives `0.99880020999`.
:::
:::

## Benefits and risks

Whether to use the cloud — and how much — is a judgement, and examinations often ask you to make it for a particular person or organisation. Here are the main points on each side.

**Benefits**

- **No up-front cost**, and costs that follow use; small organisations get access to technology they could never buy.
- **Elasticity**: capacity for peaks without paying for it all year.
- **Reliability and expertise**: redundant data centres, professional security teams and round-the-clock monitoring that few organisations could afford themselves.
- **Access from anywhere** on any device, and easy collaboration: several people editing one document.
- **Less to manage**: updates, hardware repairs and (with SaaS) the software itself are the provider's job, freeing staff for other work.
- **Speed**: a new service can be running in minutes.

**Risks and drawbacks**

- **Dependence on the internet connection**: no connection, no access. Offline modes help, but a school whose connection fails loses its online systems.
- **Provider outages and failure**: a mistake at a large provider can take thousands of services down at once, and a provider can raise prices, change terms, withdraw a service or go out of business.
- **Vendor lock-in**: data and programs built around one provider's special services can be costly and slow to move.
- **Data protection and jurisdiction**: personal data is stored on someone else's computers, possibly in another country, under that country's laws. Organisations must make sure their use complies with data-protection law — in the UK the UK GDPR and the Data Protection Act 2018, in China the Personal Information Protection Law and the Cybersecurity Law, which require some data to be stored inside China — and must know where their data is.
- **Security responsibilities that remain**: misconfiguration, weak sign-in, and insider access at the provider (controlled by audits and encryption).
- **Costs that grow**: pay-per-use is cheap for small or bursty use, but large steady workloads, data transfer charges and forgotten resources left running can make the cloud more expensive than owning.
- **Environmental impact**: data centres use large amounts of electricity and, for cooling, sometimes water. Large shared data centres are often more efficient per task than many small server rooms, and many providers buy renewable energy, but growing demand — not least for AI — means the total keeps rising.

::: example Should the school move its records to the cloud? {#ex-evaluate-school}
A secondary school is deciding whether to replace its own records server (students' personal details, attendance, grades and medical notes) with a SaaS management system from a specialist provider. Evaluate the decision.
::: solution
**For.** The current server is a single point of failure in one cupboard, maintained by one network manager; a specialist provider can offer redundant storage in more than one data centre, regular tested backups, a security team and prompt updates. Staff could use the system securely from home or on trips. Costs become a predictable yearly fee instead of a large replacement every few years. Updates for changes in national reporting requirements arrive automatically.

**Against.** The data is highly sensitive personal data about children, so the school must check where it will be stored, that the provider complies with data-protection law, how the provider's staff are prevented from accessing it, and what happens to the data if the contract ends. The system becomes unavailable if the school's internet connection fails — on the day of a fire drill or an emergency, staff need contact details — so an offline copy or a backup connection is needed. The school becomes dependent on the provider's pricing and continued existence, and moving to another system later may be hard.

**Judgement.** For most schools the move is sensible, **provided** the provider is chosen carefully (data-protection terms, data stored in the right country, security certification, the ability to export all data), staff accounts use multi-factor authentication, access follows least privilege, and the school keeps an emergency copy of essential contact information. The decisive factor is that a small school can rarely match a specialist provider's reliability and security on its own — but responsibility for the data stays with the school whichever it chooses.
:::
:::

Not everything should go to a distant data centre. **Edge computing** moves some processing close to where data is produced — in a self-driving car, a factory, a phone, or a small data centre near the users — when the delay of a round trip to the cloud is too long, the connection is unreliable, or data is too large or private to send. Many modern systems are a mixture of edge and cloud.

::: history
In 1961 the computer scientist John McCarthy suggested that computing might one day be sold as a public utility, like the telephone system. The idea returned with the internet. In 1999 Salesforce began selling business software used entirely through a web browser, an early example of software as a service. In 2006 Amazon Web Services launched its Simple Storage Service (S3) and its Elastic Compute Cloud (EC2), renting storage and virtual servers by the hour to anyone with a credit card; Google App Engine (2008) offered a platform as a service, and Microsoft Azure followed in 2010. In 2011 the US National Institute of Standards and Technology published the definition of cloud computing — the five characteristics and three service models of this chapter — that is still widely used.
:::

## Where this leads

This is the last chapter of the course, and of the networking strand of School Coding Atlas. You can now follow a request from a browser down through the layers, across routers and back, explain how it is kept confidential and authentic, and judge where the servers that answer it should live. Building systems that run reliably on many machines at once — replication, consensus, consistency — is the subject of [Computer Science Atlas: distributed systems](/a/cs/lesson.php?c=distributed-systems&l=system-models); the ethical and environmental questions raised by large data centres and data collection return in [[computing-and-society]]; and if you want to build a complete application to run in the cloud, [[software-projects]] shows how to plan and carry out a substantial project.

::: summary
- **Cloud computing** delivers computing as a service over the internet: on-demand, network-accessed, pooled, **elastic** and **measured** (pay for what you use). It runs in **data centres** grouped into regions and availability zones.
- **Virtualisation** (hypervisors and virtual machines, or containers) lets one physical server be shared safely and lets new servers start in seconds.
- **IaaS** rents virtual infrastructure, **PaaS** a platform to run your code, **SaaS** complete applications. Under the **shared responsibility model** the customer always remains responsible for its data, accounts, access and configuration.
- Renting turns up-front capital cost into running cost; owning can be cheaper for large, steady workloads (find the **break-even** point), while **autoscaling** makes the cloud much cheaper for variable demand.
- Availability is measured in nines; **parallel** redundancy gives $1 - \prod(1 - a_i)$ and **series** dependence gives $\prod a_i$ ([[#thm-availability]]), assuming independent failures.
- Benefits: low entry cost, elasticity, reliability, expertise, access anywhere, collaboration. Risks: dependence on connectivity and on one provider, lock-in, data protection and jurisdiction, misconfiguration, growing costs, environmental impact. The right choice depends on the user, the data and the workload.
:::

## Exercises

::: exercise Service models {level=1}
Classify each as IaaS, PaaS or SaaS: (a) a student uses an online word processor; (b) a company rents virtual machines and installs its own database software on them; (c) a developer uploads a Python web app and the provider runs it, keeping the operating system and Python updated; (d) a school uses an online email service.
::: solution
(a) SaaS. (b) IaaS — the company manages the operating system and software. (c) PaaS — only the application is the developer's responsibility. (d) SaaS.
:::
:::

::: exercise How many hours? {level=1 check="8.76"}
A cloud service promises $99.9\%$ availability. How many hours a year may it be unavailable while still keeping its promise? Use a $365$-day year. (Enter the number of hours.)
::: solution
$(1 - 0.999) \times 365 \times 24 = 0.001 \times 8760 = 8.76$ hours, a little under nine hours a year (about $43.8$ minutes a month).
:::
:::

::: exercise Whose job? {level=1}
Under the shared responsibility model, who is responsible in each case — the customer or the provider? (a) Replacing a failed disk in a SaaS provider's data centre; (b) making sure a shared folder in an online storage service is not readable by everyone with the link; (c) installing security updates for the operating system of an IaaS virtual machine; (d) installing security updates for the operating system under a PaaS application.
::: solution
(a) Provider — hardware is always the provider's in cloud services. (b) Customer — access settings for its own data are always the customer's. (c) Customer — with IaaS the customer manages the operating system. (d) Provider — with PaaS the provider manages the operating system and runtime.
:::
:::

::: exercise Break-even {level=2 check="30"}
A games club can buy a server for £3600 plus £20 a month to run, or rent a cloud server for £140 a month. After how many months does buying become cheaper? (Enter the number of months.) Give one reason why the club might rent anyway.
::: solution
$3600 + 20x = 140x$ gives $120x = 3600$, so $x = 30$ months; after two and a half years buying is cheaper on cost alone. Reasons to rent anyway: the club may not last that long or may need the server only in term time (it can switch the rented server off and pay less); nobody in the club wants to maintain hardware, install updates or keep backups; the rented server is in a secure data centre with redundant power and network; or the club may need more capacity on tournament days, which renting allows.
:::
:::

::: exercise Redundancy {level=2 check="0.999"}
A file is stored on three independent servers, each available $90\%$ of the time. The file can be read if at least one server is available. What fraction of the time can it be read? (Enter the value as a decimal.) What is the result if all three servers are in the same building, which loses power $1\%$ of the time?
::: solution
In parallel: $1 - (1 - 0.9)^3 = 1 - 0.001 = 0.999$, so $99.9\%$ of the time.

If a building-wide power failure takes all three down together, the servers are no longer independent: the file is unavailable whenever the building is down ($1\%$ of the time), however many copies there are. Treating the building as a component in series with the three copies gives about $0.99 \times 0.999 \approx 0.989$, so about $98.9\%$ — worse than the $99.9\%$ the independence assumption promised. This is why providers spread copies across availability zones.
:::
:::

::: exercise Autoscaling costs {level=2}
Modify the autoscaling program so that each server can handle $1000$ requests per minute and costs £0.35 per hour. Predict, then run it: how many servers are needed each hour, and what are the fixed and autoscaled costs?
::: solution
With `PER_SERVER = 1000` and `PRICE = 0.35`, the program prints

```text
servers each hour: [1, 1, 2, 3, 2, 1, 1, 1, 1, 1, 1, 1]
fixed for the peak: 3 servers x 12 hours = £12.60
autoscaled: 16 server-hours = £5.60
```

Each hour's demand is divided by $1000$ and rounded up: $1800 \to 2$, $2400 \to 3$, $1500 \to 2$, and all the others need $1$. The peak needs $3$ servers, so a fixed setup uses $36$ server-hours. Autoscaling still saves more than half the cost, though less than with smaller servers, because in quiet hours one large server is mostly idle — larger "steps" waste more.
:::
:::

::: exercise A chain of services {level=3}
An online shop's checkout depends, in series, on its web front end, a payment service and a stock database. Each is available $99.9\%$ of the time, independently. (a) What is the availability of the checkout, and roughly how many hours a year is it down? (b) The shop can afford to duplicate **one** of the three (two independent copies, either of which is enough). Which should it duplicate, and what is the new availability? (c) Explain why the answer to (b) changes if the payment service is $99\%$ available and the others $99.9\%$.
::: solution
(a) $0.999^3 \approx 0.997003$, so the checkout is up about $99.70\%$ of the time and down about $0.002997 \times 8760 \approx 26.3$ hours a year — three times as much as each part.

(b) All three are equal, so duplicating any one gives the same result: that component becomes $1 - 0.001^2 = 0.999999$, and the checkout $0.999999 \times 0.999^2 \approx 0.998001$, down about $17.5$ hours a year.

(c) With the payment service at $0.99$, the checkout is $0.99 \times 0.999^2 \approx 0.98802$. Duplicating the payment service makes it $1 - 0.01^2 = 0.9999$, giving $0.9999 \times 0.999^2 \approx 0.99790$; duplicating one of the others instead gives only $0.99 \times 0.999999 \times 0.999 \approx 0.98901$. In a series system, improve the **weakest** component first: it contributes most of the downtime.
:::
:::

::: exercise Cloud for whom? {level=3}
Evaluate the use of cloud computing for **two** of the following, reaching a justified conclusion for each: (a) a family storing all their photos only in a free cloud storage account; (b) a start-up company launching a mobile game that might be played by a hundred people or a million; (c) a hospital's system for patients' records.
::: solution
**(a) Family photos.** *Benefits:* photos are kept off the phones that might be lost or broken, are available on every device, and are easy to share with relatives; the provider keeps redundant copies. *Risks:* a free service can change its terms, reduce free storage or close; if the account is locked (forgotten password, a hacked account, a policy decision) the photos may be lost; deleting a photo by mistake may delete it everywhere; the photos are personal data on someone else's servers, possibly scanned for advertising. *Conclusion:* a good main store, but "only" is the problem — keep a second copy (an external drive or a second service), and secure the account with a strong unique password and two-factor authentication.

**(b) Mobile game start-up.** *Benefits:* the company cannot predict demand, so elasticity is decisive — it pays little if few people play and can scale to millions automatically if the game succeeds, without buying hardware it might not need; PaaS or managed databases let a small team focus on the game; global regions give low delay to players worldwide. *Risks:* costs rise with success and must be monitored (with spending alerts); building on one provider's special services may cause lock-in; an outage at the provider takes the game down. *Conclusion:* strongly in favour of the cloud; the alternative — buying servers for a peak that may never come, or being unable to cope if it does — is worse.

**(c) Hospital records.** *Benefits:* professional security and redundancy, access across sites, easier sharing with other parts of the health service. *Risks:* the data is among the most sensitive there is, so data-protection law, the country where data is stored, provider staff access and encryption all need careful checking; **availability is a matter of patient safety**, so dependence on internet links and on the provider must be covered by redundant connections and an emergency offline copy of essential information; lock-in is serious for a system expected to last decades. *Conclusion:* possible, often as a private or hybrid cloud or with a specialist health-sector provider, but only with strict contracts, encryption, audited access controls and tested plans for working when the connection or provider fails.
:::
:::
