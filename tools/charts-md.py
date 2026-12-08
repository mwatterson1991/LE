#!/usr/bin/env python3
"""Write the chart guide Claude reads: skills/leonardo-3/references/charts.md, from assets/templates/src/list.json. Usage: python3 tools/charts-md.py
The same facts show in LE when a chart is opened, so the page and the skill never disagree."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); L = [x for x in json.load(open(f'{ROOT}/assets/templates/src/list.json')) if x['kind'] == 'chart']
HEAD = """# Charts

Read this before making any chart, graph or data graphic for Leland. Every chart below has a working animated template in LE: the page at `assets/templates/src/tpl.html?t=<id>` and a film of it at `assets/templates/<id>.mp4`. Build from the template rather than from scratch.

## Which chart

- Change over time: Line. Several things over time: Lines compared. A total building up: Area.
- Amounts across categories: Bars. A ranking, or long names: Ranked bars. Two measures per category: Grouped bars. A total and its parts: Stacked bars.
- Parts of one whole, four parts or fewer: Donut. More than four parts: Ranked bars.
- One reading against a scale: Gauge. One figure with its direction: Stat with a sparkline.
- Two measures against each other: Scatter. Before and after: Slope. Steps people drop out of: Funnel.
- A share felt as a count: Dot grid. Activity over a calendar: Heatmap. A plan in time: Timeline. One profile across skills: Radar.
- When unsure, use Bars. If one sentence says it, write the sentence and skip the chart.

## The frame

- White field. Both axes are drawn in ink, 2px. Three light grey gridlines, each with a value on the y axis. Labels sit under the baseline.
- Every chart that has a scale shows its y axis. Bars start at zero; never cut the axis to exaggerate a difference.
- Bars are square where they touch the axis and rounded (8px) at the free end only.
- One chart, one point. If there are two points, make two charts.

## Colour

- Grey (#e4e4e4 bars, #cfcfcf lines) is context. Most of a chart is grey.
- Series take colour in this order: ink #010101, then blue #4362D0, then yellow #F9DA7F.
- One highlight on a grey chart is blue or ink, never both.
- Yellow is only a third series or a single marker (the today line). Never text on yellow, never a yellow line on white as the main series.
- #89ABE8 is a fill only: the area under a line, the inside of a radar, the middle steps of a heatmap.
- Never two shades of one colour for two different series, except a heatmap, which is one hue on purpose.
- No other colours. No green.

## Keys

- Label directly whenever possible. A line is labelled at its right end in its own colour; a bar by the label under or beside it. Then there is no key.
- A key is only for grouped bars, stacked bars, donuts and dot grids.
- The key sits above the plot, top left, in one row; beside a donut it stacks to the right. A 14px square swatch and one word each, in the order the series are drawn.
- A heatmap carries a light-to-dark scale, bottom right.

## Logos

- A logo replaces a label; it never decorates. Use it where a company or school name would otherwise be written.
- Always the black one-colour version from LE (`assets/orgs/mono/<Name>-black.png`), white on a dark field. Never brand colours inside a chart.
- All logos at one optical height. Under the baseline for bars, left of the axis for ranked bars, right of the line end for lines.
- Never inside a bar, never on top of the plot, never more than six in one chart.
- Logos appear before the data, so the viewer knows who is being compared before anything moves.
- A chart of logos is a claim about those companies. Only chart figures you can source.

## How charts come in

- Order: the frame (axes, gridlines, labels), then the key or logos, then the data, then the one value being read.
- Each chart moves the way its meaning reads: time draws left to right, amounts rise from zero, shares sweep clockwise from twelve, rankings grow outward from their labels.
- Context first, the point last. Grey draws before colour.
- Everything eases in and out. Data takes 0.8 to 1.5 seconds; items in a set follow each other about 0.1 seconds apart.
- The chart holds still for at least 1.5 seconds once it has landed.
- Numbers do not count up unless the count is the point.

## The charts
"""
out = HEAD
for x in L:
    out += f"\n### {x['title']}  (`{x['t']}`)\n\n- Use it for: {x['use']}\n- Not for: {x['avoid']}\n- How it comes in: {x['sub']}\n- Key: {x['key']}\n- Logos: {x['logos']}\n- Colour: {x['colour']}\n"
open(f'{ROOT}/skills/leonardo-3/references/charts.md', 'w').write(out); print(len(L), 'charts')
