A rod joins the feet of a triangular roof. Its ends pull apart by less than a millimetre, so the movement is easy to miss. If a second rod carries the same force but is twice as long, which quantity doubles? The force balance at a joint cannot answer this alone.

Consider a straight prismatic bar under a centred axial tension $N$. Use the original length $L$ and cross-sectional area $A$. We assume small strains, uniform material, constant temperature and an elastic range in which stress and strain are proportional. In particular, exclude sliding at the connections.

## Force, area and length

:::definition Normal stress
The average axial **normal stress** is $\sigma=N/A$. In the uniform part of a centred tension bar we idealise this average as the stress throughout the section. One N/mm² equals one MPa.
:::

:::example Spread the pull
A bar of area 500 mm² carries 20 kN. What is its average stress?
:::solution
Convert 20 kN to 20,000 N. Divide by 500 mm² to obtain 40 N/mm², or 40 MPa. No bar length was needed.
:::
:::

:::definition Strain and modulus
The axial **engineering strain** is $\varepsilon=\Delta L/L$. In the linear elastic model the **Young modulus** $E$ is the slope of the stress–strain line, so $\sigma=E\varepsilon$. A microstrain is $10^{-6}$ strain.
:::

:::example A very small fraction
Take the modulus as 200 GPa for the teaching bar. What does 40 MPa imply?
:::solution
Write 200 GPa as 200,000 MPa to match the stress unit. The ratio $40/200000=0.0002$ is 200 microstrain. Each metre extends by 0.2 mm.
:::
:::

## Add up the extensions

:::theorem Uniform axial extension
For a constant tensile force and uniform section in the stated linear model, $\Delta L=NL/(EA)$. Axial stiffness, the force per unit extension, is $k=EA/L$.
:::

:::proof
Combine $\varepsilon=\sigma/E$ with $\sigma=N/A$ to find $\varepsilon=N/(EA)$. Multiply by $L$ to obtain extension. Solving for $N/\Delta L$ gives the stiffness.
:::

:::widget tension
load: 20
length: 3
area: 500
caption: Keep the force at 20 kN. Compare a 2 m bar and a 4 m bar of the same area. The lower drawing magnifies extension 200 times. Watch the stress readout while moving the length slider.
:::

:::example A three-metre tie
Find the extension and stiffness of the 20 kN, 500 mm² bar at a length of 3 m.
:::solution
Multiply $0.0002$ by 3,000 mm to obtain 0.6 mm. The stiffness is $20/0.6\approx33.33$ kN/mm. Check by applying this stiffness to the calculated extension.
:::
:::

:::quiz
A bar doubles in length with $N,A,E$ fixed. Which quantity doubles?
- [ ] Stress
- [ ] Strain
- [x] Extension
:::solution
The elongation of each metre stays the same. There are twice as many metres contributing to the total.
:::
:::

## A change of section

:::example A stepped member
A 20 kN tie has a 2 m length of 500 mm² area followed by 1 m of 250 mm² area. Take $E=200$ GPa. Find the total extension.
:::solution
With no intermediate force the same tension crosses both pieces. The first extends $2000(0.0002)=0.4$ mm. Halving the area doubles the strain in the second piece, so it extends $1000(0.0004)=0.4$ mm. Total extension is 0.8 mm.
:::
:::

:::warning End effects
Holes, threaded ends and abrupt steps can create high local stress. Calculating an average and summing elastic stretches cannot describe a connection or certify its strength.
:::

:::history
Robert Hooke published [his lectures on springs](https://books.google.com/books/about/Lectures_de_Potentia_Restitutiva_Or_Of_S.html?id=6X1ftQEACAAJ) in 1678. For a bar, separating spring stiffness from material modulus lets us predict what changes when only length changes.
:::

In [[members/bending]] fibres at different heights in the same member undergo different axial strains.

:::summary
- Use compatible force and area units.
- Stress is force per area.
- Strain measures extension relative to original length.
- For segments in series, add the extensions.
:::

## Exercises

:::exercise Average stress {level=1 check="30"}
A force of 12 kN acts on 400 mm². Give stress in MPa.
:::solution
Divide $12000/400=30$ N/mm², or 30 MPa.
:::
:::

:::exercise Microstrain {level=1 check="500"}
A 2 m bar extends by 1 mm. Give strain in microstrain.
:::solution
Use $1/2000=0.0005$, then multiply by one million to get 500.
:::
:::

:::exercise A short tie {level=1 check="0.4"}
A 1 m rod has 400 microstrain. How many millimetres has it lengthened?
:::solution
Multiply $1000(400\times10^{-6})=0.4$ mm.
:::
:::

:::exercise Recover modulus {level=2 check="80"}
A linear bar at 40 MPa has strain 0.0005. Give $E$ in GPa.
:::solution
Divide 40 by 0.0005 to obtain 80,000 MPa, equal to 80 GPa.
:::
:::

:::exercise Stiffness {level=2 check="50"}
Find $k$ in kN/mm for area 500 mm², modulus 200 GPa and length 2 m.
:::solution
Use $200000(500)/2000=50000$ N/mm or 50 kN/mm.
:::
:::

:::exercise The roof tie {level=2 check="0.64"}
The 8 m tie from [[loads/truss]] carries 8 kN. With 500 mm² area and 200 GPa modulus, find extension in mm.
:::solution
Stress is 16 MPa and strain $16/200000=0.00008$. Multiply by 8,000 mm to obtain 0.64 mm.
:::
:::

:::exercise Parallel bars {level=3}
Two equal-length bars of the same material, areas 300 and 600 mm², connect rigid plates that translate without rotating. Share a 30 kN axial pull.
:::hint
Use equal extension before summing forces.
:::
:::solution
Both bars extend equally, so their strains and stresses match. Their forces are proportional to area, in ratio one to two. The forces are 10 and 20 kN.
:::
:::

:::exercise Cut and compare {level=3}
A uniform bar is cut into two equal lengths. Compare one half’s stiffness and the stiffness of both halves used side by side with the original.
:::hint
First compare the lengths, then add forces.
:::
:::solution
Each half has half the length with unchanged $EA$, so its stiffness is $2k$. With equal extension the parallel forces add, giving $4k$ together. The parallel assembly spans only half the original distance.
:::
:::
