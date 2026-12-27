A gallery hangs its welcome sign on a wall across a foyer. On the centreline the sign is easy to see. One pace to the side and the same doorway may frame a different part of the wall. Can we decide which part before building a mock-up?

Take a horizontal cut through the visitor’s eyes and the sign. In that plane, straight sightlines through the two sides of the doorway identify a strip on the far wall. A second cut would be needed for a low child’s viewpoint or a high sign.

## Put coordinates on the plan

:::definition Sightline
A **sightline** is a straight segment from an eye point to a target. Here a target is visible only if that segment passes through the clear opening and meets no opaque obstruction.
:::

:::definition Projected interval
Let the opening centre be zero across the plan. Its jambs lie at $-w/2$ and $w/2$. The eye has sideways offset $e$ and is $d>0$ from the doorway. The display wall is a further $b$ beyond the doorway, parallel to it.
:::

:::theorem Continue the ray
A ray from offset $e$ through a jamb at $j$ meets the far wall line at $x=e+(j-e)(d+b)/d$. The projected width is $w(d+b)/d$.
:::

:::proof
Over the first $d$ metres the sideways change is $j-e$. Similar triangles multiply this change by $(d+b)/d$ at the wall. Add back the starting offset. When the two end results are subtracted the offset cancels.
:::

:::example Centred eye
Stand 4 m from a 2 m doorway. The display is 4 m beyond. Find the visible interval on an unlimited wall.
:::solution
Each jamb lies 1 m from the centre. The projection factor is $8/4=2$. The limiting rays reach $-2$ m and $2$ m, giving a width of 4 m.
:::
:::

:::widget sight
eye: 1
opening: 2
distance: 3
caption: Set the eye distance to 4 m. Move sideways with the opening fixed. The coloured wedge shifts opposite to your movement. The green line ends at the physical edges of the 10 m display.
:::

:::example Moving off centre
Move the eye to $e=2$ m without changing either distance. Where does the projected centre move?
:::solution
Put $j=0$ in the ray equation. The centre moves to $2+(0-2)2=-2$ m. The two edges now reach $-4$ m and zero. The width stays 4 m.
:::
:::

## Keep only the real wall

A projection can fall beyond the end of a wall. If the wall spans from $-5$ to 5 m, replace the left endpoint by the greater of it and $-5$. Replace the right endpoint by the smaller of it and 5. If the endpoints cross, the visible length is zero.

:::example A clipped view
For the same 4 m and 4 m distances, put the eye at offset 4 m. What length of wall is visible?
:::solution
The projected centre is at $-4$ m. The interval from $-6$ to $-2$ overlaps the wall only from $-5$ to $-2$. Exactly 3 m remains visible.
:::
:::

:::quiz
For a fixed eye distance and opening, which quantity can change during sideways movement?
- [ ] The projection factor
- [ ] The unlimited projected width
- [x] The visible length on a finite display
:::solution
The physical display can cut off a moving interval even when its full width is unchanged.
:::
:::

:::example A sign for two visitors
One visitor sees the interval from $-2$ to 2 m, another from $-4$ to zero. Where can a 1 m sign be centred for both to see it completely?
:::solution
The common interval runs from $-2$ to zero. Leave half a metre at each end. The centre can lie between $-1.5$ and $-0.5$ m.
:::
:::

:::warning Seeing and reading
A sightline alone says nothing about letter size, reflections, people passing through or the thickness of a deep reveal. Test a full-size sign from several approach positions.
:::

:::history
The [Neue Nationalgalerie in Berlin](https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/about-us/profile/) opened in 1968. Its open glass hall offers a useful reversal of this problem. Where should a curator add an edge to frame a view?
:::

Rotate this ray construction into a vertical plane in [[facade/sky]].

:::summary
- A pair of jambs defines two limiting rays.
- Project sideways displacement from the eye.
- A finite wall clips the result.
- Intersect views to locate a shared sign.
:::

## Exercises

:::exercise Projection factor {level=1 check="3"}
The doorway is 2 m from the eye and the wall 4 m beyond. Find the factor.
:::solution
Divide the full distance by the first distance, $6/2=3$.
:::
:::

:::exercise Projected width {level=1 check="4.5"}
An opening is 1.5 m wide with projection factor 3. Find width on an unlimited wall in metres.
:::solution
Multiply $1.5\times3=4.5$ m.
:::
:::

:::exercise Clip a strip {level=1 check="2"}
The rays reach 3 and 7 m on a wall extending from $-5$ to 5. Find visible length in metres.
:::solution
Only the part from 3 to 5 lies on the wall, giving 2 m.
:::
:::

:::exercise Projected centre {level=2 check="-4"}
An eye has offset 2 m, with $d=2$ m and $b=4$ m. Find the projected centre coordinate in metres.
:::solution
The central ray gives $2+(0-2)3=-4$ m.
:::
:::

:::exercise No overlap {level=2 check="0"}
A projection runs from 6 to 8 m. The wall ends at 5 m. Give visible length in metres.
:::solution
The nearest ray reaches beyond the end. The overlap length is zero.
:::
:::

:::exercise Recover a doorway {level=2 check="3"}
The unlimited projection is 5 m wide. The eye is 6 m from the opening and the wall another 4 m beyond. Give opening width in metres.
:::solution
Divide by the factor $10/6$ to obtain $5(6/10)=3$ m.
:::
:::

:::exercise Two approaches {level=3}
Take $d=b=4$ m with opening width 2 m. Find the wall interval visible to both eyes at offsets $-1$ m and 1 m.
:::hint
Intersect the two views.
:::
:::solution
The views are centred at 1 and $-1$, each 4 m wide. Their intervals are $[-1,3]$ and $[-3,1]$. The common part is $[-1,1]$.
:::
:::

:::exercise A deep opening {level=3}
A thick wall forms a straight passage with aligned openings on its two faces. Explain how to test a target off the axis.
:::hint
Consider both the near and the far jamb.
:::
:::solution
Project each face separately to the target plane using its own distance from the eye. A visible target must lie in both intervals. For a straight constant-width passage, a ray inside at both ends remains inside between them.
:::
:::
