Series and parallel reduction is quick, but it depends on luck. Add a second source, close a bridge with a fifth resistor, or include a transistor, and there may be nothing left to combine. We need a method that works for *every* circuit, with no cleverness required, and one that a computer can carry out as well as a person.

There are two such methods. **Nodal analysis** takes the node voltages as unknowns and writes Kirchhoff's current law at each node. **Mesh analysis** takes circulating currents as unknowns and writes Kirchhoff's voltage law around each mesh. Both do the same clever thing: they choose the unknowns so that one of Kirchhoff's two laws is satisfied *automatically*, and only the other has to be written down. A circuit with ten branches has twenty unknown voltages and currents, yet we may need only two or three equations.

In this lesson we derive both methods, learn to write the equations by inspection, treat the special cases (voltage sources between nodes, current sources between meshes, dependent sources), and learn how to choose. The only mathematics required is the solution of linear equations, which is reviewed in the [linear algebra course of Maths Atlas](/a/maths/course.php?c=linear-algebra).

## Nodal analysis

### The idea

::: definition Node and node voltage {#def-node}
A **node** is a point where two or more elements are connected, together with everything joined to it by ideal wires. One node is chosen as the **reference node**, or **ground**. The **node voltage** $v_k$ of any other node is the voltage between node $k$ (as $+$) and the reference node. The reference itself has node voltage $0$.
:::

Once the node voltages are known, everything is known. The voltage across any branch is the difference of two node voltages, and the current in a resistor between nodes $k$ and $m$, directed from $k$ to $m$, is

$$
i_{k\to m} = \frac{v_k - v_m}{R}.
$$ {#eq-branchcurrent}

Moreover, voltages that are written as differences of node voltages satisfy KVL automatically: around any loop the sum telescopes to zero, as we saw in the proof in [[circuits-1/resistive-circuits]]. So KVL needs no further attention. What is left is KCL, one equation for each node except the reference.

::: theorem Nodal analysis {#thm-nodal}
Let a circuit of resistors and independent current sources have $n$ nodes and be connected. Then KCL at the $n - 1$ non-reference nodes, with every resistor current expressed by [[#eq-branchcurrent]], is a system of $n - 1$ linear equations that determines the $n - 1$ node voltages uniquely.
:::

::: proof
KCL at node $k$ says that the currents leaving through the resistors equal the source current entering, a linear equation in the node voltages. That gives $n - 1$ equations in $n - 1$ unknowns, and such a system has exactly one solution if the homogeneous system, with all sources set to zero, has only the solution zero.

With no sources, conservation of power says that the total power absorbed by the resistors is zero: $\sum (v_k - v_m)^2/R_{km} = 0$. Every term is non-negative, so every term is zero, and the two ends of each resistor have equal potentials. The circuit is connected through its resistors, so all nodes have the potential of the reference, which is $0$.
:::

The proof uses the assumption that every node is connected to the reference through resistors. A node that is fed only by current sources has no defined voltage, and a simulator will complain of a "floating node".

### The recipe

::: algorithm Nodal analysis {#alg-nodal}
1. Choose the reference node. Label the other nodes $v_1, v_2, \dots$
2. Nodes whose voltage is fixed by a voltage source to ground are already known; write the value beside them.
3. At every remaining node write: *sum of the currents leaving through the resistors = sum of the currents entering from the sources*. The current leaving node $k$ towards node $m$ is always $(v_k - v_m)/R$.
4. Collect terms and solve the linear system.
5. Compute the required branch quantities, and check KCL at one node numerically or the power balance.
:::

Step 3 contains a small piece of wisdom: at *every* node, pretend that all resistor currents leave. You do not have to guess the actual directions, and you do not need to be consistent between nodes. At node $1$ you write $(v_1 - v_2)/R$, and at node $2$ you write $(v_2 - v_1)/R$; these are the same current seen from the two ends. The voltage of the node at which you stand always comes first.

::: example Two nodes with two sources {#ex-nodal}
Node 1 is connected to a $10\,\mathrm V$ source through $R_1 = 2\,\mathrm{k\Omega}$, to ground through $R_2 = 5\,\mathrm{k\Omega}$ and to node 2 through $R_3 = 4\,\mathrm{k\Omega}$. Node 2 is connected to ground through $R_4 = 5\,\mathrm{k\Omega}$, and a current source supplies $2\,\mathrm{mA}$ into it. Find the node voltages and the resistor currents.

```text
       2k      v1      4k      v2
   +--[===]----o-----[===]-----o--------+
   |           |               |        |
  (+) 10 V    [ ] 5k          [ ] 5k   (^) 2 mA
  (-)         [ ]             [ ]      ( )
   |           |               |        |
   +-----------o---------------o--------+
                              gnd
```
::: solution
The node between the $10\,\mathrm V$ source and $R_1$ is known, so there are two unknowns. With resistances in $\mathrm{k\Omega}$, voltages in volts and currents in $\mathrm{mA}$:

$$
\begin{aligned}
\text{node 1:}\quad & \frac{v_1 - 10}{2} + \frac{v_1}{5} + \frac{v_1 - v_2}{4} = 0,\\
\text{node 2:}\quad & \frac{v_2 - v_1}{4} + \frac{v_2}{5} = 2.
\end{aligned}
$$

Collecting the coefficients,

$$
\begin{bmatrix} 0.95 & -0.25\\ -0.25 & 0.45 \end{bmatrix}\begin{bmatrix} v_1\\ v_2\end{bmatrix} = \begin{bmatrix} 5\\ 2\end{bmatrix}.
$$

The determinant is $0.95\times0.45 - 0.25^2 = 0.365$, and Cramer's rule gives

$$
v_1 = \frac{5\times0.45 + 0.25\times2}{0.365} = \frac{2.75}{0.365} = 7.534\,\mathrm V, \qquad v_2 = \frac{0.95\times2 + 0.25\times5}{0.365} = \frac{3.15}{0.365} = 8.630\,\mathrm V.
$$

The current from the source into node 1 is $(10 - 7.534)/2 = 1.233\,\mathrm{mA}$. The current in $R_2$ is $7.534/5 = 1.507\,\mathrm{mA}$. The current in $R_3$ from node 1 to node 2 is $(7.534 - 8.630)/4 = -0.274\,\mathrm{mA}$: it really flows from node 2 to node 1. Check at node 1: $1.507 - 0.274 = 1.233\,\mathrm{mA}$. Nobody had to guess the direction in $R_3$; the sign told us.
:::
:::

::: widget plot
f: 0.6164*x + 1.370; 0.3425*x + 5.205
x: 0, 15
y: 0, 12
labels: v_1\ \text{(V)}; v_2\ \text{(V)}
points: 10, 7.534; 10, 8.630
caption: The node voltages of the example against the voltage $V_s$ of the left source, with the current source held at $2\,\mathrm{mA}$. The marked points are the solution for $V_s = 10\,\mathrm V$. Both graphs are straight lines, because the equations are linear. They do not pass through the origin, because the current source contributes even when $V_s = 0$. Where the lines cross, $v_1 = v_2$ and no current flows in the $4\,\mathrm{k\Omega}$ resistor: to the right of that point the current in it changes direction.
:::

::: warning The reference node is a free choice, so choose well {#warn-node}
Any node can be the reference, and all branch voltages and currents come out the same. But the amount of work differs. Good choices are a node with many connections, and above all a terminal of a voltage source, because the other terminal then has a known voltage and one equation disappears. Never change the reference in the middle of a calculation, and do not write KCL at the reference node: that equation is the negative sum of the others and adds nothing.
:::

::: quiz
At a node with voltage $v$ there is a $4\,\mathrm{k\Omega}$ resistor to a $12\,\mathrm V$ source and a $2\,\mathrm{k\Omega}$ resistor to ground. Which equation is correct, and what is $v$?
- [x] $\dfrac{v - 12}{4} + \dfrac v2 = 0$, so $v = 4\,\mathrm V$
- [ ] $\dfrac{v - 12}{4} = \dfrac v2$, so $v = -12\,\mathrm V$
- [ ] $\dfrac{12 - v}{4} + \dfrac v2 = 0$, so $v = -12\,\mathrm V$
- [ ] $\dfrac{v - 12}{2} + \dfrac v4 = 0$, so $v = 8\,\mathrm V$
::: solution
Both currents *leave* the node, so both fractions start with $v$, and their sum is zero: $v - 12 + 2v = 0$, $v = 4\,\mathrm V$. The divider formula agrees: $12\times2/(4 + 2) = 4\,\mathrm V$. The second and the third option mix a leaving and an entering current without changing the sign. The last one has exchanged the resistors.
:::
:::

### Writing the equations by inspection

Look again at the matrix of the example. The entry $0.95$ is $\frac12 + \frac15 + \frac14$, the sum of all conductances connected to node 1. The entry $0.45 = \frac14 + \frac15$ is the same for node 2. The off-diagonal entry $-0.25$ is minus the conductance between the two nodes. This pattern is general.

::: proposition The conductance matrix {#prop-inspection}
For a circuit of resistors and independent current sources, the nodal equations are $\mathbf G\mathbf v = \mathbf i_s$, where

- $G_{kk}$ is the sum of all conductances connected to node $k$,
- $G_{km}$ for $k \ne m$ is *minus* the sum of the conductances connected directly between nodes $k$ and $m$,
- $(\mathbf i_s)_k$ is the total source current *entering* node $k$.

The matrix $\mathbf G$ is symmetric. A voltage source $V$ in series with a resistor $R$, connected to node $k$, contributes the conductance $1/R$ to $G_{kk}$ and the current $V/R$ to $(\mathbf i_s)_k$.
:::

::: proof
KCL at node $k$ reads $\sum_m (v_k - v_m)/R_{km} + v_k/R_{k0} = (\mathbf i_s)_k$, where the sum is over the neighbouring nodes and $R_{k0}$ is the resistor to the reference, if there is one. The coefficient of $v_k$ is the sum of all the conductances, and the coefficient of $v_m$ is $-1/R_{km}$. Since $R_{km} = R_{mk}$, the matrix is symmetric. For the last statement, $(v_k - V)/R = v_k/R - V/R$; move the constant to the right side.
:::

The symmetry is a free check on your arithmetic. If your matrix is not symmetric and the circuit contains no dependent sources, there is an error in it.

::: example The bridge without wye–delta {#ex-bridge-nodal}
Solve the bridge of [[circuits-1/resistive-circuits#ex-bridge]] by nodal analysis: $12\,\mathrm V$ at the top node, $30\,\Omega$ from the top to $A$, $60\,\Omega$ from the top to $B$, $10\,\Omega$ between $A$ and $B$, and $17\,\Omega$ and $24\,\Omega$ from $A$ and $B$ to ground.
::: solution
The top node is known, so there are two unknowns. By inspection, in siemens and amperes,

$$
\begin{bmatrix} \frac1{30} + \frac1{17} + \frac1{10} & -\frac1{10}\\[2pt] -\frac1{10} & \frac1{60} + \frac1{24} + \frac1{10}\end{bmatrix}\begin{bmatrix} v_A\\ v_B\end{bmatrix} = \begin{bmatrix} \frac{12}{30}\\[2pt] \frac{12}{60}\end{bmatrix},
\qquad
\begin{bmatrix} 0.1922 & -0.1\\ -0.1 & 0.1583\end{bmatrix}\begin{bmatrix} v_A\\ v_B\end{bmatrix} = \begin{bmatrix} 0.4\\ 0.2\end{bmatrix}.
$$

The solution is $v_A = 4.08\,\mathrm V$ and $v_B = 3.84\,\mathrm V$, the same as before. The wye–delta route needed a transformation, a reduction, and then a return to the original circuit. Here we wrote two lines and solved. The bridge is no harder than any other circuit with two unknown nodes.
:::
:::

### Voltage sources between nodes: the supernode

If a voltage source is connected between two non-reference nodes, we cannot write its current in terms of node voltages: an ideal voltage source can carry *any* current. The way out is to draw a closed boundary around the source and its two nodes. KCL holds for this **supernode** too, and the unknown current stays inside and never appears. We lose one KCL equation, because two nodes have been merged, but gain one very simple equation: the difference of the two node voltages is the source voltage.

::: example A supernode {#ex-supernode}
A $10\,\mathrm V$ source is connected to node 1 through $2\,\mathrm{k\Omega}$. Node 1 is connected to ground through $4\,\mathrm{k\Omega}$, and node 2 is connected to ground through another $4\,\mathrm{k\Omega}$. A $6\,\mathrm V$ source is connected between nodes 1 and 2, with its $+$ terminal at node 2. Find $v_1$, $v_2$ and the current in the $6\,\mathrm V$ source.
::: solution
*Constraint:* $v_2 = v_1 + 6$.

*KCL for the supernode* $\{1, 2\}$, counting only the currents that cross its boundary:

$$
\frac{v_1 - 10}{2} + \frac{v_1}{4} + \frac{v_2}{4} = 0.
$$

Multiply by $4$ and insert the constraint: $2v_1 - 20 + v_1 + v_1 + 6 = 0$, so $v_1 = 3.5\,\mathrm V$ and $v_2 = 9.5\,\mathrm V$.

The current in the source follows afterwards from KCL at node 2 alone: $9.5/4 = 2.375\,\mathrm{mA}$ flows from node 2 to ground, and it can only come from the source. Check at node 1: $(10 - 3.5)/2 = 3.25\,\mathrm{mA}$ arrives; $3.5/4 = 0.875\,\mathrm{mA}$ goes to ground and $2.375\,\mathrm{mA}$ into the source; $0.875 + 2.375 = 3.25$.
:::
:::

### Dependent sources

A dependent source is treated exactly like an independent one, with one extra step: express the controlling quantity in terms of the node voltages. The resulting terms move to the left side and make the matrix unsymmetric.

::: example Nodal analysis with a controlled current source {#ex-depnodal}
A $10\,\mathrm V$ source is connected to node 1 through $1\,\mathrm{k\Omega}$. From node 1 a $2\,\mathrm{k\Omega}$ resistor carries the current $i_x$ to ground. A second $2\,\mathrm{k\Omega}$ resistor joins nodes 1 and 2, and $4\,\mathrm{k\Omega}$ goes from node 2 to ground. A dependent current source supplies a current equal to $i_x$ into node 2. Find the node voltages, and check the power balance.
::: solution
The controlling current is $i_x = v_1/2$ (mA). KCL:

$$
\begin{aligned}
\text{node 1:}\quad & \frac{v_1 - 10}{1} + \frac{v_1}{2} + \frac{v_1 - v_2}{2} = 0 &&\Longrightarrow\quad 2v_1 - 0.5v_2 = 10,\\
\text{node 2:}\quad & \frac{v_2 - v_1}{2} + \frac{v_2}{4} = \frac{v_1}{2} &&\Longrightarrow\quad -v_1 + 0.75v_2 = 0.
\end{aligned}
$$

From the second equation $v_2 = \tfrac43v_1$, and then $2v_1 - \tfrac23v_1 = 10$ gives $v_1 = 7.5\,\mathrm V$ and $v_2 = 10\,\mathrm V$. The matrix has $-0.5$ above the diagonal and $-1$ below it: the dependent source has destroyed the symmetry.

Power: the $10\,\mathrm V$ source delivers $10\times2.5 = 25\,\mathrm{mW}$, and the dependent source delivers $v_2i_x = 10\times3.75 = 37.5\,\mathrm{mW}$. The resistors absorb $2.5^2\times1 + 7.5^2/2 + 2.5^2/2 + 10^2/4 = 6.25 + 28.125 + 3.125 + 25 = 62.5\,\mathrm{mW}$. The sum is right. Here the dependent source delivers power, as an amplifier does with energy from its own supply.
:::
:::

## Mesh analysis

### The idea

Nodal analysis makes KVL automatic and writes KCL. Mesh analysis does the reverse. We imagine a current circulating around each window of the circuit. A circulating current enters every node it visits and leaves it again, so KCL is satisfied automatically, and what remains is KVL.

::: definition Mesh and mesh current {#def-mesh}
A circuit is **planar** if it can be drawn on a plane without crossing wires. A **mesh** of such a drawing is a loop with no branch inside it, a "window pane". The **mesh current** $I_k$ is a current thought of as circulating around mesh $k$; by convention we take all mesh currents clockwise. The actual current in a branch on the edge of the circuit is the mesh current of its only mesh. In a branch shared by two meshes it is the *difference* of the two mesh currents.
:::

Why the difference? In a branch shared by two neighbouring meshes, the two clockwise currents run in opposite directions. The current in the direction of $I_1$ is therefore $I_1 - I_2$.

::: proposition Mesh equations {#prop-mesh}
Let a planar circuit of resistors and independent voltage sources have $b$ branches and $n$ nodes. It has $m = b - n + 1$ meshes, and KVL around the meshes gives $m$ linear equations $\mathbf R\mathbf I = \mathbf v_s$, where

- $R_{kk}$ is the sum of all resistances in mesh $k$,
- $R_{kj}$ for $k \ne j$ is *minus* the sum of the resistances shared by meshes $k$ and $j$,
- $(\mathbf v_s)_k$ is the sum of the source voltages that drive current in the direction of $I_k$ (the current leaves their $+$ terminal).

The matrix $\mathbf R$ is symmetric, and for positive resistances the system has exactly one solution.
:::

::: proof
The number of meshes follows from Euler's formula for connected planar graphs, $n - b + f = 2$, where the number of faces $f$ includes the outer one, so $m = f - 1 = b - n + 1$. Walk around mesh $k$ clockwise. A resistor $R$ that lies only in mesh $k$ gives the drop $RI_k$. A resistor shared with mesh $j$ gives $R(I_k - I_j)$. Adding the drops and moving the source voltages to the right side gives the stated pattern.

With the sources set to zero, the total power in the resistors is zero, so the current in every resistor is zero. A mesh on the outside has a branch in which only its own current flows, so its mesh current is zero; remove it and repeat the argument for the next one. Hence the homogeneous system has only the zero solution.
:::

::: example Two meshes {#ex-mesh}
In the left mesh a $9\,\mathrm V$ source is in series with $1\,\mathrm{k\Omega}$. A $2\,\mathrm{k\Omega}$ resistor is shared by both meshes, and the right mesh also contains $3\,\mathrm{k\Omega}$. Find the mesh currents and the current in the shared resistor.

```text
         1k                    3k
   +----[===]--------o--------[===]----+
   |                 |                 |
  (+)     ___       [ ]      ___       |
  9 V    | I1 |     [ ] 2k  | I2 |     |
  (-)    '-->-'     [ ]     '-->-'     |
   |                 |                 |
   +-----------------o-----------------+
```
::: solution
By inspection, with $\mathrm{k\Omega}$, $\mathrm{mA}$ and $\mathrm V$,

$$
\begin{bmatrix} 1 + 2 & -2\\ -2 & 2 + 3\end{bmatrix}\begin{bmatrix} I_1\\ I_2\end{bmatrix} = \begin{bmatrix} 9\\ 0\end{bmatrix}.
$$

The determinant is $15 - 4 = 11$, so $I_1 = 45/11 = 4.09\,\mathrm{mA}$ and $I_2 = 18/11 = 1.64\,\mathrm{mA}$. The current in the shared resistor, downwards, is $I_1 - I_2 = 27/11 = 2.45\,\mathrm{mA}$.

Check by reduction: $2\parallel3 = 1.2\,\mathrm{k\Omega}$, so the source sees $2.2\,\mathrm{k\Omega}$ and supplies $9/2.2 = 4.09\,\mathrm{mA}$.
:::
:::

::: example The bridge by mesh analysis {#ex-bridge-mesh}
Solve the same bridge once more, with three meshes: $I_1$ contains the source and the two left resistors $30\,\Omega$ and $17\,\Omega$; $I_2$ is the upper triangle ($60$, $10$ and $30\,\Omega$); $I_3$ is the lower triangle ($10$, $24$ and $17\,\Omega$). Find the current in the $10\,\Omega$ resistor from $A$ to $B$.
::: solution
Adding the resistances in each mesh and noting the shared ones,

$$
\begin{bmatrix} 47 & -30 & -17\\ -30 & 100 & -10\\ -17 & -10 & 51\end{bmatrix}\begin{bmatrix} I_1\\ I_2\\ I_3\end{bmatrix} = \begin{bmatrix} 12\\ 0\\ 0\end{bmatrix},
\qquad I_1 = 0.400, \quad I_2 = 0.136, \quad I_3 = 0.160\,\mathrm A.
$$

The source current is $0.4\,\mathrm A$, as before. In the $10\,\Omega$ resistor, the clockwise current of the lower mesh flows from $A$ to $B$ along the top edge of that mesh, and that of the upper mesh flows from $B$ to $A$ along its bottom edge. So $i_{AB} = I_3 - I_2 = 0.024\,\mathrm A$. Again the result agrees. Nodal analysis needed two equations and mesh analysis three, so for this circuit the nodal method is the better choice.
:::
:::

::: widget rowreduce
matrix: 47,-30,-17,12; -30,100,-10,0; -17,-10,51,0
caption: The mesh equations of the bridge, solved by row reduction. Step through the elimination and watch the fractions turn into $I_1 = 2/5$, $I_2 = 17/125$ and $I_3 = 4/25$ amperes in the last column. Any circuit, of any size, ends with this mechanical procedure. A circuit simulator does the same with thousands of rows.
:::

### Current sources in meshes: the supermesh

A current source that lies only in one mesh is good news: it fixes that mesh current, and one equation disappears. A current source *shared* by two meshes is the dual of a voltage source between two nodes. Its voltage is unknown, so we avoid the branch: apply KVL around the outline of the two meshes together, the **supermesh**, and add the constraint that the difference of the two mesh currents is the source current.

::: example A supermesh {#ex-supermesh}
Two meshes share a branch that contains a $2\,\mathrm{mA}$ current source directed downwards. The left mesh also contains a $5\,\mathrm V$ source and $1\,\mathrm{k\Omega}$, and the right mesh also contains $1\,\mathrm{k\Omega}$. Find the mesh currents and the voltage across the current source.
::: solution
*Constraint:* the downward current in the shared branch is $I_1 - I_2 = 2\,\mathrm{mA}$.

*KVL around the outline*, skipping the shared branch: $-5 + 1\cdot I_1 + 1\cdot I_2 = 0$, so $I_1 + I_2 = 5\,\mathrm{mA}$.

Adding and subtracting, $I_1 = 3.5\,\mathrm{mA}$ and $I_2 = 1.5\,\mathrm{mA}$. The voltage at the top of the shared branch is that across the right resistor, $1\times1.5 = 1.5\,\mathrm V$. Check on the left: $5 - 1\times3.5 = 1.5\,\mathrm V$.

The voltage across the current source is $1.5\,\mathrm V$, not zero. To write "$0$" for the voltage of a current source in a KVL equation is the classic mistake here, and the supermesh exists to avoid it.
:::
:::

::: example Mesh analysis with a controlled voltage source {#ex-depmesh}
Mesh 1 contains a $10\,\mathrm V$ source and $2\,\mathrm{k\Omega}$, and shares a $1\,\mathrm{k\Omega}$ resistor with mesh 2. The downward current in the shared resistor is called $i_x$. Mesh 2 also contains $3\,\mathrm{k\Omega}$ and a dependent voltage source of value $r\,i_x$ with $r = 2\,\mathrm{k\Omega}$, whose polarity drives current in the direction of $I_2$. Find $I_1$, $I_2$ and the power delivered by each source.
::: solution
The controlling current is $i_x = I_1 - I_2$. The mesh equations are

$$
3I_1 - I_2 = 10, \qquad -I_1 + 4I_2 = 2(I_1 - I_2).
$$

The second becomes $6I_2 = 3I_1$, so $I_2 = I_1/2$. The first then gives $2.5I_1 = 10$, so $I_1 = 4\,\mathrm{mA}$, $I_2 = 2\,\mathrm{mA}$ and $i_x = 2\,\mathrm{mA}$.

The $10\,\mathrm V$ source delivers $40\,\mathrm{mW}$. The dependent source has $2\times2 = 4\,\mathrm V$ and delivers $4\times2 = 8\,\mathrm{mW}$. The resistors absorb $2(4)^2 + 1(2)^2 + 3(2)^2 = 32 + 4 + 12 = 48\,\mathrm{mW}$, which equals $40 + 8$.
:::
:::

## Choosing between the methods

Count the equations before you begin. Suppose that a circuit has $n$ nodes and $b$ branches, of which $n_v$ are voltage sources and $n_c$ are current sources. Count every ideal source as a branch of its own, and the point where it meets its series resistor as a node.

- Nodal analysis needs $n - 1 - n_v$ KCL equations: every voltage source removes one, either by fixing a node or by forming a supernode.
- Mesh analysis needs $b - n + 1 - n_c$ KVL equations: every current source removes one.

Choose the smaller number. If the numbers are equal, choose the method whose unknowns are what you want: node voltages if a voltage is asked for, mesh currents if a current is asked for. Nodal analysis has one further advantage: it also works for non-planar circuits, while meshes exist only in a planar drawing. (For a non-planar circuit, one can choose a set of independent loops instead.) This, and the ease with which the matrix is assembled element by element, is why circuit simulators are built on nodal analysis. We return to it in [[circuits-1/circuit-simulation]].

::: remark Duality {#rem-duality}
Compare the two propositions on writing equations by inspection. They are the same text with the words exchanged:

| Nodal | Mesh |
|---|---|
| node voltage $v_k$ | mesh current $I_k$ |
| KCL | KVL |
| conductance $G$ | resistance $R$ |
| current source | voltage source |
| supernode | supermesh |
| parallel | series |

This is **duality**. Every true statement about circuits becomes another true statement when all the words in one column are replaced by those in the other. Duality halves what you have to remember, and it returns with capacitors and inductors in [[circuits-1/capacitors-inductors]].
:::

::: quiz
A circuit has 5 nodes and 7 branches. Two of the branches are ideal voltage sources, and there are no current sources. Which method needs fewer equations?
- [x] Nodal analysis, with 2 equations against 3
- [ ] Mesh analysis, with 3 equations against 4
- [ ] Both need 4 equations
- [ ] Mesh analysis, with 1 equation against 2
::: solution
Nodal: $n - 1 - n_v = 5 - 1 - 2 = 2$. Mesh: $b - n + 1 - n_c = 7 - 5 + 1 - 0 = 3$. The second option forgets that each voltage source removes one nodal equation, and the last one subtracts the voltage sources from the wrong count.
:::
:::

## Checking a solution with the power balance

A numerical solution of a linear system can be wrong in two ways: the system was solved incorrectly, or it was the wrong system. Substituting the solution into the equations detects only the first. A power balance is an independent test, because it uses the original circuit.

::: example Power balance of the two-node circuit {#ex-power}
Compute the power of every element in [[#ex-nodal]] and show that the balance is satisfied.
::: solution
With the currents found there, and $v_2/5 = 1.726\,\mathrm{mA}$ in $R_4$,

| Element | Current (mA) | Absorbed power (mW) |
|---|---|---|
| $R_1 = 2\,\mathrm{k\Omega}$ | $1.233$ | $2(1.233)^2 = 3.04$ |
| $R_2 = 5\,\mathrm{k\Omega}$ | $1.507$ | $5(1.507)^2 = 11.35$ |
| $R_3 = 4\,\mathrm{k\Omega}$ | $-0.274$ | $4(0.274)^2 = 0.30$ |
| $R_4 = 5\,\mathrm{k\Omega}$ | $1.726$ | $5(1.726)^2 = 14.90$ |
| $10\,\mathrm V$ source | $1.233$ | $-10(1.233) = -12.33$ |
| $2\,\mathrm{mA}$ source | $2$ | $-8.630(2) = -17.26$ |

The resistors absorb $29.59\,\mathrm{mW}$ and the sources deliver $12.33 + 17.26 = 29.59\,\mathrm{mW}$. Note that the voltage across the *current* source is the node voltage $v_2$, which we needed the analysis to find.
:::
:::

::: application From hand calculation to power grids {#app-grid}
The conductance matrix is not only a classroom device. The engineers who run a national power grid keep the same matrix, with complex entries and thousands of nodes, under the name *bus admittance matrix*, and solve it every few minutes to find the voltage at each substation and the load on each line. Chip designers solve the same equations for the network of metal that distributes the supply voltage over a processor, with millions of nodes. Each row has only a few non-zero entries, one for each neighbour, and special *sparse* solvers make such problems manageable.
:::

## Where this leads

You can now solve any linear resistive circuit. [[circuits-1/network-theorems]] uses the *structure* of the equations $\mathbf G\mathbf v = \mathbf i_s$ to prove statements about circuits without solving them, and to replace whole networks by two elements. [[circuits-1/operational-amplifiers]] applies KCL at one or two nodes to circuits with amplifiers. In [[circuits-2/ac-analysis]] both methods return unchanged, with complex numbers as coefficients.

::: history
Kirchhoff himself went beyond his two laws. In 1847 he showed how many of the equations are independent, using what we would now call a spanning tree of a graph, one of the first results of graph theory. James Clerk Maxwell simplified the bookkeeping in the 1870s by treating the currents as circulating in the meshes of the network, so mesh currents were long called Maxwell's cyclic currents. The nodal method became dominant with the digital computer, because its matrix is so easy to assemble. Its extension to arbitrary elements, *modified nodal analysis*, was published by Chung-Wen Ho, Albert Ruehli and Pierce Brennan in 1975 and is used in practically all circuit simulators today.
:::

::: summary
- Nodal analysis: the unknowns are node voltages, KVL is automatic, and KCL is written at every non-reference node. At each node write all resistor currents as leaving, $(v_{\text{here}} - v_{\text{there}})/R$.
- Mesh analysis: the unknowns are clockwise mesh currents, KCL is automatic, and KVL is written around every mesh. The current in a shared branch is the difference of two mesh currents.
- By inspection: sums of conductances (or resistances) on the diagonal, minus the shared ones off the diagonal. Without dependent sources the matrix is symmetric.
- A voltage source between two nodes: form a supernode and add the voltage constraint. A current source between two meshes: form a supermesh and add the current constraint.
- Dependent sources: write the source as if it were independent, and then express its controlling variable by the unknowns. The matrix loses its symmetry.
- Number of equations: nodal $n - 1 - n_v$, mesh $b - n + 1 - n_c$. Choose the smaller one.
- The voltage across a current source and the current in a voltage source are unknown, not zero.
- Check the final result with the power balance.
:::

## Exercises

::: exercise A node with two resistors {level=1 check="4"}
A node is connected through $4\,\mathrm{k\Omega}$ to a $12\,\mathrm V$ source and through $2\,\mathrm{k\Omega}$ to ground. Write the nodal equation and find the node voltage, in volts.
::: solution
$\dfrac{v - 12}{4} + \dfrac v2 = 0$, so $3v = 12$ and $v = 4\,\mathrm V$. The divider gives the same: $12\times2/(4 + 2) = 4\,\mathrm V$.
:::
:::

::: exercise A node with a current source {level=1 check="15"}
A node is connected through $5\,\mathrm{k\Omega}$ to a $10\,\mathrm V$ source, and a current source supplies $1\,\mathrm{mA}$ into it. There is no other connection. Find the node voltage, in volts.
::: solution
$\dfrac{v - 10}{5} = 1$, so $v = 15\,\mathrm V$. The current has nowhere to go except through the resistor into the voltage source, which therefore absorbs power. The node is *above* the source voltage, which is nothing strange.
:::
:::

::: exercise Two mesh currents {level=1 check="9/2200"}
For the circuit of [[#ex-mesh]], find the first mesh current by Cramer's rule. Enter it in amperes.
::: solution
$I_1 = \dfrac{9\times5 - 0}{3\times5 - (-2)^2} = \dfrac{45}{11} = 4.09\,\mathrm{mA} = 4.09\times10^{-3}\,\mathrm A$.
:::
:::

::: exercise A resistor in series with a current source {level=2 check="16"}
A node is connected through $2\,\mathrm{k\Omega}$ to a $12\,\mathrm V$ source. A current source supplies $2\,\mathrm{mA}$ into the node through a $4\,\mathrm{k\Omega}$ series resistor. What is the node voltage, in volts? What is the voltage across the current source?
::: hint
What is the current in the $4\,\mathrm{k\Omega}$ resistor?
:::
::: solution
The current in the $4\,\mathrm{k\Omega}$ resistor is $2\,\mathrm{mA}$, fixed by the source, whatever its resistance. KCL: $(v - 12)/2 = 2$, so $v = 16\,\mathrm V$. The resistor does not enter the node equation. It affects only the voltage across the current source, which is $16 + 4\times2 = 24\,\mathrm V$.
:::
:::

::: exercise A supernode {level=2 check="7.5"}
Node $A$ is connected through $1\,\mathrm{k\Omega}$ to a $10\,\mathrm V$ source, and node $B$ through $1\,\mathrm{k\Omega}$ to ground. A $5\,\mathrm V$ source is connected between the nodes, with its $+$ terminal at $B$. Find both node voltages. Enter $v_B$ in volts.
::: solution
Constraint: $v_B = v_A + 5$. KCL for the supernode: $(v_A - 10)/1 + v_B/1 = 0$, so $v_A + v_B = 10$. Hence $v_A = 2.5\,\mathrm V$ and $v_B = 7.5\,\mathrm V$. The current is $7.5\,\mathrm{mA}$ everywhere, since the circuit is a single loop: $(10 + 5)/2 = 7.5\,\mathrm{mA}$.
:::
:::

::: exercise A supermesh {level=2 check="2.5e-3"}
Two meshes share a branch with a $1.5\,\mathrm{mA}$ current source directed *upwards*. The left mesh also contains a $12\,\mathrm V$ source, driving current clockwise, and $2\,\mathrm{k\Omega}$. The right mesh also contains $4\,\mathrm{k\Omega}$. Find the mesh currents and the voltage across the current source. Enter $I_2$ in amperes.
::: solution
The upward current in the shared branch is $I_2 - I_1 = 1.5\,\mathrm{mA}$. KVL around the outline: $2I_1 + 4I_2 = 12$. Inserting $I_2 = I_1 + 1.5$: $6I_1 + 6 = 12$, so $I_1 = 1\,\mathrm{mA}$ and $I_2 = 2.5\,\mathrm{mA}$. The voltage across the current source is $4\times2.5 = 10\,\mathrm V$, and from the left $12 - 2\times1 = 10\,\mathrm V$.
:::
:::

::: exercise Power in a branch {level=2 check="2e-3"}
Two nodes at $8\,\mathrm V$ and $6\,\mathrm V$ are joined by a $2\,\mathrm{k\Omega}$ resistor. Find the current and the power absorbed, in watts.
::: solution
$i = (8 - 6)/2 = 1\,\mathrm{mA}$ from the higher to the lower potential, and $p = i^2R = (10^{-3})^2(2\times10^3) = 2\times10^{-3}\,\mathrm W = 2\,\mathrm{mW}$. The individual node voltages do not matter, only their difference.
:::
:::

::: exercise Which method is shorter? {level=2}
A planar circuit has 6 nodes and 9 branches. One branch is an independent current source and the others are resistors. How many equations do the two methods need? Would your choice change if the current source were replaced by a voltage source?
::: solution
With the current source: nodal $6 - 1 = 5$ equations, mesh $9 - 6 + 1 - 1 = 3$. Mesh analysis is shorter.

With a voltage source instead: nodal $5 - 1 = 4$, mesh $4 - 0 = 4$. Now the numbers are equal, and one decides according to what is asked for, or uses nodal analysis by habit.
:::
:::

::: exercise Detecting a wrong solution {level=2}
Someone claims that the mesh currents of [[#ex-mesh]] are $I_1 = 4\,\mathrm{mA}$ and $I_2 = 1.5\,\mathrm{mA}$. Test the claim with KVL in both meshes.
::: solution
Left mesh: $1\times4 + 2\times(4 - 1.5) = 4 + 5 = 9\,\mathrm V$, which equals the source voltage, so the first equation is satisfied. Right mesh: $2\times(1.5 - 4) + 3\times1.5 = -5 + 4.5 = -0.5\,\mathrm V \ne 0$. The claim is false. A wrong solution can satisfy one of the equations exactly, so one check is not enough: test *all* the equations, or use the power balance, which here gives $36\,\mathrm{mW}$ delivered against $16 + 12.5 + 6.75 = 35.25\,\mathrm{mW}$ absorbed.
:::
:::

::: exercise Three nodes by inspection {level=3 check="36/7"}
Resistors of $1\,\mathrm{k\Omega}$ join node 1 to node 2 and node 2 to node 3. Each of the three nodes is also connected to ground through $2\,\mathrm{k\Omega}$. Current sources supply $6\,\mathrm{mA}$ into node 1 and $3\,\mathrm{mA}$ into node 3. Write the conductance matrix by inspection and solve for the node voltages. Enter $v_2$ in volts.
::: hint
Add the three equations first: what do you obtain?
:::
::: solution
In $\mathrm{mS}$ and $\mathrm{mA}$,

$$
\begin{bmatrix} 1.5 & -1 & 0\\ -1 & 2.5 & -1\\ 0 & -1 & 1.5\end{bmatrix}\begin{bmatrix} v_1\\ v_2\\ v_3\end{bmatrix} = \begin{bmatrix} 6\\ 0\\ 3\end{bmatrix}.
$$

Adding all the rows gives $0.5(v_1 + v_2 + v_3) = 9$, so $v_1 + v_2 + v_3 = 18$. The second row says $v_1 + v_3 = 2.5v_2$, so $3.5v_2 = 18$ and $v_2 = 36/7 = 5.14\,\mathrm V$. From the first row $v_1 = (6 + 5.14)/1.5 = 7.43\,\mathrm V$, and from the third $v_3 = (3 + 5.14)/1.5 = 5.43\,\mathrm V$. The sum is $18.0\,\mathrm V$, as it should be.
:::
:::

::: exercise A controlled source that changes a resistance {level=3 check="2000/3"}
A node with voltage $v$ is connected to ground through $R = 2\,\mathrm{k\Omega}$. A voltage-controlled current source draws the current $g\,v$ from the node to ground, with $g = 1\,\mathrm{mS}$. (a) A test current $I$ is injected into the node. Find $v/I$, the resistance seen from the node, in ohms. (b) For which value of $g$ does the circuit have no solution? What has happened to the uniqueness argument of [[#thm-nodal]]?
::: solution
(a) KCL: $v/R + gv = I$, so $\dfrac vI = \dfrac{1}{1/R + g} = \dfrac{1}{0.5 + 1}\,\mathrm{k\Omega} = 667\,\Omega$. A current source controlled by the voltage across itself behaves as a conductance $g$.

(b) For $g = -1/R = -0.5\,\mathrm{mS}$ the coefficient of $v$ is zero and the equation $0\cdot v = I$ has no solution for $I \ne 0$. The controlled source then supplies exactly the current that the resistor draws, whatever $v$ is. The uniqueness proof used the fact that every element absorbs non-negative power, which a dependent source need not do.
:::
:::

::: exercise Uniqueness from energy {level=3}
Show that the conductance matrix $\mathbf G$ of a connected resistive circuit is positive definite, by finding the physical meaning of $\mathbf v^{\mathsf T}\mathbf G\mathbf v$. Deduce that all its diagonal elements and its determinant are positive.
::: hint
$\mathbf G\mathbf v$ is the vector of the currents that external sources must supply to the nodes.
:::
::: solution
If the node voltages are $\mathbf v$, the external currents into the nodes are $\mathbf i = \mathbf G\mathbf v$, and the power they deliver is $\sum_k v_ki_k = \mathbf v^{\mathsf T}\mathbf G\mathbf v$. By conservation of power this equals the total power absorbed by the resistors, $\sum (v_k - v_m)^2/R_{km} \ge 0$. It is zero only if all the nodes have the same potential as the reference, $\mathbf v = \mathbf 0$. So $\mathbf v^{\mathsf T}\mathbf G\mathbf v > 0$ for all $\mathbf v \ne \mathbf 0$, which is the definition of positive definite. Choosing $\mathbf v$ with a single $1$ in position $k$ gives $G_{kk} > 0$. All the eigenvalues of a symmetric positive definite matrix are positive, so the determinant, their product, is positive, and the system always has exactly one solution.
:::
:::
