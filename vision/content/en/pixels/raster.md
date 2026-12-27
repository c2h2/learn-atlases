A scanner saves a page in colour. You circle a blue speck at column 3, row 2 and ask for the green value there. A colleague reads exactly the same file and finds a different number. You can settle the disagreement with a drawing of eight columns, five rows and a ruler along the top edge. The first question is what each number on that ruler measures.

## One pixel, three descriptions

:::definition Raster and sample
A **raster** is a rectangular arrangement of samples. A colour pixel in our raster stores a vector of three channel values. Its location is specified once, however many channels it has. The numbers can represent light measurements, display codes or other quantities, so the meaning of each channel belongs with the data.
:::

Draw the upper left corner of the image at the origin. The horizontal coordinate increases towards the right. The vertical coordinate increases down the page. Number the columns and rows from zero. Pixel $(x,y)$ fills the cell from $x$ to $x+1$ across and from $y$ to $y+1$ down in this drawing. An address labels the cell. A location in continuous space might lie anywhere inside it.

:::definition Centre convention
With the origin on the outer corner, the **pixel centre** is $(x+\tfrac12,y+\tfrac12)$. A second common convention places the origin at the first sample centre. The same sample then has coordinates $(x,y)$. Subtract half a pixel on each axis to convert corner-based positions into centre-based positions.
:::

:::example An off-centre speck
An instrument reports the position $(3.9,2.1)$ in corner coordinates. Which sample cell contains the speck and how far is it from the cell centre?
:::solution
Taking the floor of both coordinates gives column 3 and row 2. The offset from $(3.5,2.5)$ is $(0.4,-0.4)$, a distance of $\sqrt{0.32}\approx0.566$ pixels. The negative second component means upwards.
:::
:::

## Reading a packed array

For the next calculation the file has already been decoded. The array has shape $(H,W,C)$, meaning height, width and channel count in that order. An element is written $A[y,x,c]$. Imagine walking along one row, reading red, green and blue for each pixel before stepping right. A move down one row while keeping the column fixed skips one whole row of channel values.

:::theorem Offset in a packed interleaved image
If each channel uses $b$ bytes and there are no gaps, the first byte of element $(y,x,c)$ lies at offset $b((yW+x)C+c)$ from the beginning of the array.
:::

:::proof
The $y$ preceding rows contain $yW$ pixels. Another $x$ pixels come before the chosen one in its own row. Each of those pixels contributes $C$ channel elements. Skip a further $c$ elements inside the chosen pixel and multiply the entire count by the byte width. The first element gives offset zero, a useful check on indexing.
:::

:::example Finding the green channel
In a packed eight-column RGB image with one byte per channel, where is green at column 3 and row 2?
:::solution
Green has index 1. Two rows take 48 bytes. Three more pixels take 9 bytes. Stepping past red gives offset $48+9+1=58$. The array index is $[2,3,1]$. Interchanging row and column would give 79.
:::
:::

:::widget raster
title: A pixel in memory
x: 3
y: 2
channel: 1
caption: Use Compare on the green channel. Move one column right, reset, then move one row down. Read the two different byte increments. At the last pixel select blue and use the offset to infer the total number of bytes.
:::

:::example Decoding an address
Which element begins at byte 77 in the same image?
:::solution
Divide 77 by 24 bytes per row. The quotient is 3 with remainder 5. Divide 5 by 3 channels per pixel to obtain column 1 with remainder 2. This is blue at $A[3,1,2]$.
:::
:::

## What changes in a crop?

A crop can be a view of the original memory. Its first pixel starts at a new address but consecutive rows still begin as far apart as they did before cropping. Call this spacing the **row stride**. The spacing need only be large enough to accommodate a row in an ordinary positive-stride image. Some layouts add padding to align row starts.

:::example A view through a window
Crop three columns starting at column 2 and two rows starting at row 1. Find the address of the first red value on the second cropped row.
:::solution
The crop begins at offset $24+6=30$. The old stride is 24, so the next row begins at 54. Adding only the nine visible bytes would give 39, which is still in the first selected row of the original.
:::
:::

:::warning Check the representation before applying the rule
A compressed file, a planar image with one array per colour and an interleaved array with blue first all require different handling. A raster diagram also says little about the optical footprint of each sensor element. Adjacent measurements can depend on overlapping regions of a scene.
:::

:::quiz
A four-channel byte image uses interleaved storage. What is the offset change on moving a single pixel right within a row without changing channels?
- [ ] One byte
- [x] Four bytes
- [ ] The image width in bytes
:::solution
A whole pixel contains four channel elements, each occupying one byte.
:::
:::

:::history A picture in a computer (1957)
Kirsch and colleagues at the US National Bureau of Standards scanned a photograph into a 176 by 176 array. Even a small array raises questions about ordering, sample positions and how many grey values can be represented.
:::

## Where this leads

Explore what fits in each stored channel in [[pixels/quantise]].

:::summary
- Distinguish an array index from a point in continuous coordinates.
- Specify the origin and axis directions before comparing locations.
- Use actual row and channel strides when traversing a view.
:::

## Exercises

:::exercise {level=1 check="120"}
How many bytes fill the lab array?
:::solution
There are $8\times5$ pixels with three bytes each, giving 120 bytes.
:::
:::

:::exercise {level=1 check="7"}
Give the largest column index in an eight-column image.
:::solution
Counting starts at zero and stops at $8-1=7$.
:::
:::

:::exercise {level=1 check="2.5"}
What is the vertical corner-based coordinate of the centre of row 2?
:::solution
The centre lies halfway down the cell at $2+0.5=2.5$.
:::
:::

:::exercise {level=2}
A one-channel array has width 12 and two bytes per sample. Find the packed offset for column 4, row 3.
:::solution
Skip $3(12)+4=40$ samples. The byte offset is $2(40)=80$.
:::
:::

:::exercise {level=2}
A point moves from $(1,4)$ to $(4,2)$. Describe its motion in the drawing.
:::solution
The difference is $(3,-2)$, three pixels right and two up because rows increase downwards.
:::
:::

:::exercise {level=2}
Decode offset 47 in the lab array.
:::solution
One row uses 24 bytes, leaving 23. Seven pixels leave 2, so the element is $A[1,7,2]$.
:::
:::

:::exercise {level=3}
Store the lab image as three packed planes ordered red, green, blue. Where is the former byte 58 now?
:::hint
Recover the pixel number by integer division by three.
:::
:::solution
Its pixel number is 19 and it belongs to green. Each plane contains 40 bytes. Skipping red and 19 green positions gives offset 59.
:::
:::

:::exercise {level=3}
A 13-column RGB byte image uses rows padded to the next multiple of eight bytes. Which byte offsets are padding in row 2?
:::hint
Find the aligned row stride before computing the address.
:::
:::solution
Thirteen triples use 39 bytes, rounded up to 40. Row 2 starts at 80. Its data occupy 80 through 118, so just offset 119 is padding.
:::
:::
