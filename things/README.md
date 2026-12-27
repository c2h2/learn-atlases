# How Things Work Atlas · 万物原理图谱

Ten courses show how motion, energy and signals travel through familiar objects.
Each of the 30 chapters has a working diagram, four examples and eight solved
exercises in English and Simplified Chinese. The [map](map.php) offers four
routes through the collection. Start at home, inside a phone, on a commute
or with a question about light, sound and time.

## Explore

- Change the sprockets in [a bicycle drive](lesson.php?c=machines&l=bicycle) and compare distance and wheel torque.
- Follow the energy balance of [a refrigerator](lesson.php?c=climate&l=fridge).
- Reconstruct [a rolling-shutter photograph](lab.php?w=shutter) one row at a time.
- Adjust a delay in [noise cancellation](lesson.php?c=sound&l=quiet).
- Try two different [bus holding decisions](lab.php?w=buses) at the same stop.

Save the starting readings with **Compare**, change a control and check the result.
**Reset** returns to the settings used to open the page. Animated diagrams wait for
**Play**. A slowed or schematic animation illustrates the mechanism. Use the
readouts for quantitative comparisons.

## Scope

The examples use ideal components and stated simplifying assumptions. They
omit details needed for construction, repair, driving or traffic control.
In particular the diagrams of brakes, pressure systems and electrical devices
are classroom models. The [timeline](timeline.php) and each course's reading list
provide historical and engineering context.

## Maintenance

The PHP site runs independently with PHP 8.1 or later, mbstring and write access
to `data/cache/`. Node is used for validation and pre-typesetting. From the
repository root, refresh the generated engine and test both languages as follows.

```sh
python3 tools/mkatlas.py tools/atlas-specs/things.json
(cd things && bash tools/build.sh && php tools/check.php --strict)
python3 tools/zhquality.py things
python3 tools/zhstray.py things
node tools/check-atlases.js things
```

A chapter edit can be checked with `cd things && bash tools/check.sh machines`
using the appropriate course directory. The [repository README](../README.md)
describes the browser setup. See the [lesson guide](tools/CONTENT_GUIDE.md)
and [diagram guide](../tools/DIAGRAMS.md) for the shared components.
