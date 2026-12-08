# Charts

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

### Line  (`chart-line`)

- Use it for: One thing changing over time: growth, a score, a price.
- Not for: Fewer than four points in time (use bars), or categories with no order.
- How it comes in: The axes come first. The line draws left to right, the way time runs. The last point lands and its value appears beside it.
- Key: No key. One line needs no key; label the last point.
- Logos: Not needed. If the line belongs to one company, put its logo once, beside the last point.
- Colour: Ink line. The end point is blue because it is the number to read.

### Lines compared  (`chart-lines-compared`)

- Use it for: Two to four things over the same stretch of time, where one of them is the point.
- Not for: More than four lines. Split it into small charts instead.
- How it comes in: Context lines draw first, quietest to loudest. The line that matters draws last and alone. Each label appears as its line arrives.
- Key: No separate key. Each line is labelled at its right end, in the line's own colour, so the eye never travels.
- Logos: A logo can replace the label at the end of a line. See Lines with logos.
- Colour: Grey for context, ink for the comparison, blue for the one that matters.

### Lines with logos  (`chart-lines-logos`)

- Use it for: Comparing named companies or schools over time.
- Not for: When the names are not widely recognised. A logo nobody knows is a worse label than a word.
- How it comes in: Each line draws, then its logo slides in at the end of that line.
- Key: The logos are the key. No other key.
- Logos: Black one-colour logos from LE (Images, Logos, Black), all at one optical height, sitting right of the line end and never on top of the plot.
- Colour: The lines carry the colour. The logos stay black.

### Area  (`chart-area`)

- Use it for: A total building up over time, where the amount under the line matters: revenue, sign-ups, hours.
- Not for: Comparing several series. Overlapping fills hide each other; use lines.
- How it comes in: The line draws left to right and the fill follows just behind it.
- Key: No key for one area. Label the last point.
- Logos: Not needed.
- Colour: Blue line, with a blue fill that fades to nothing at the baseline. The only chart that uses a gradient.

### Bars  (`chart-bars`)

- Use it for: Comparing amounts across a few categories or periods. The default chart; when unsure, use this.
- Not for: More than about eight bars, or long category names (use ranked bars).
- How it comes in: Axes first, then the bars rise from the baseline one after another, left to right.
- Key: No key. The label under each bar names it.
- Logos: A logo can replace the label under a bar. See Bars with logos.
- Colour: Grey bars. One bar, the one the sentence is about, takes blue.

### Bars with logos  (`chart-bars-logos`)

- Use it for: Comparing named companies or schools on one measure.
- Not for: More than six. Logos need room to stay legible.
- How it comes in: The logos appear along the baseline first, so the viewer knows who is being compared. Then the bars rise.
- Key: The logos are the key.
- Logos: Black one-colour logos under the baseline, centred on their bar, all at one optical height. Never inside a bar, never in brand colours.
- Colour: Grey bars; the one that matters is ink.

### Ranked bars  (`chart-bars-ranked`)

- Use it for: A ranking or a top five. Works with long labels because they sit to the left.
- Not for: Time. Time runs left to right, so it wants bars or a line.
- How it comes in: Labels first. Bars grow from the axis outward, longest first. The value appears at the end of each bar.
- Key: No key. Each bar has its label on the left and its value on the right.
- Logos: A logo can replace the label on the left. See Ranked bars with logos.
- Colour: Always sorted longest first. The top bar is ink, the rest grey.

### Ranked bars with logos  (`chart-bars-ranked-logos`)

- Use it for: Ranking named companies or schools: where coaches come from, where clients land.
- Not for: A ranking you cannot source. A ranking of logos reads as a claim about those companies.
- How it comes in: The logos appear down the left first, then the bars grow outward from the axis.
- Key: The logos are the key.
- Logos: Black one-colour logos in a column left of the axis, left-aligned, all at one optical height.
- Colour: Grey bars; the top one is blue.

### Grouped bars  (`chart-bars-grouped`)

- Use it for: Two measures side by side for each category: before and after, last year and this year.
- Not for: Three or more measures per group. Use small separate charts.
- How it comes in: The key appears with the axes. The first series rises across every group, then the second rises beside it.
- Key: A key above the plot, top left, in the order the bars stand. A square swatch and a word each.
- Logos: Not needed. Logos can replace the labels under each group.
- Colour: Ink for the first series, blue for the second. Never two shades of one colour.

### Stacked bars  (`chart-bars-stacked`)

- Use it for: A total and what it is made of, across a few periods.
- Not for: When the reader must compare the middle layers. Only the bottom layer and the total read accurately.
- How it comes in: The key appears with the axes. Layers land bottom to top, each one arriving on the layer below.
- Key: A key above the plot, top left, in the same order as the stack reads from the bottom up.
- Logos: Not needed.
- Colour: Ink at the bottom, then blue, then yellow on top. This is where yellow belongs: as the third series.

### Donut  (`chart-donut`)

- Use it for: Parts of one whole, two to four parts.
- Not for: More than four parts, or parts close in size. Use ranked bars; people cannot compare angles.
- How it comes in: The key appears first. Shares sweep clockwise from twelve, largest first.
- Key: A key to the right of the ring, stacked, in the order the shares are drawn. Never labels inside the ring.
- Logos: Not needed. One logo may sit in the centre if the whole chart is about one company.
- Colour: Ink for the largest share, then blue, then yellow.

### Gauge  (`chart-gauge`)

- Use it for: One reading against a known scale: a score out of 100, progress to a goal.
- Not for: Anything without a fixed top. And never several gauges in a row; use bars.
- How it comes in: The scale ends appear, the arc fills from empty to the reading, then the value appears in the centre.
- Key: No key. The value sits inside the arc; the two ends of the scale are labelled.
- Logos: Not needed.
- Colour: Ink arc on a grey track.

### Scatter  (`chart-scatter`)

- Use it for: Whether two measures move together, with many points.
- Not for: Fewer than about ten points, or an audience that will not read two axes. Say it in a sentence instead.
- How it comes in: Axes first. The points appear from left to right, then the trend line draws through them.
- Key: No key. Both axes carry a title. One point may be called out in blue with a label.
- Logos: A logo can replace one or two called-out points. Not every point.
- Colour: Grey points, ink trend line, blue for the one point being discussed.

### Funnel  (`chart-funnel`)

- Use it for: Steps where people drop away: visits, sign-ups, booked, paid.
- Not for: Steps that are not a sequence, or that do not shrink.
- How it comes in: Stages arrive top to bottom, each with its label, each narrower than the last.
- Key: No key. Each stage has its label on the left.
- Logos: Not needed.
- Colour: Grey for the early stages, blue for the step before last, ink for the outcome.

### Slope  (`chart-slope`)

- Use it for: Before and after for a handful of things, where what changed is the story.
- Not for: More than two moments in time. Use lines.
- How it comes in: Starting points appear. The context lines cross first, then the line that matters. Labels land with the end points.
- Key: No key. Each line is labelled at its right end; the two columns are titled underneath.
- Logos: A logo can replace the label at the right end of a line.
- Colour: Grey for context, blue for the one that moved.

### Radar  (`chart-radar`)

- Use it for: One person or thing scored on four to six skills. Used for the AI assessment result.
- Not for: Comparing more than two shapes, or measures on different scales.
- How it comes in: The web and its labels appear, then the shape grows out from the centre.
- Key: No key for one shape. Each spoke is labelled at its tip.
- Logos: Not needed.
- Colour: Grey web, blue outline with a light blue fill.

### Dot grid  (`chart-dot-grid`)

- Use it for: A share people should feel as a count: 18 in 50, 1 in 4.
- Not for: Precise percentages, or totals above about 100 dots.
- How it comes in: The key and the full grid appear, then the counted dots turn one by one in reading order.
- Key: A two-part key above the grid: counted, not counted.
- Logos: Not needed.
- Colour: Ink for the counted dots, grey for the rest.

### Heatmap  (`chart-heatmap`)

- Use it for: Activity across two dimensions: days by weeks, hours by weekdays.
- Not for: Exact values. A heatmap shows where, not how much.
- How it comes in: The empty grid and its scale appear, then cells fill left to right by intensity.
- Key: A small scale below the grid, bottom right, running light to dark with a word at each end.
- Logos: Not needed.
- Colour: One hue only: blue, in four steps from light to full. Never two hues.

### Timeline  (`chart-timeline`)

- Use it for: A plan in time: phases, a cohort schedule, a rollout.
- Not for: Anything that is not a schedule.
- How it comes in: The dates and labels appear. Bars extend one after another in order, then the today line drops in.
- Key: No key. Each bar has its label on the left; the dates run along the bottom.
- Logos: Not needed.
- Colour: Grey for other phases, ink for the current one. The yellow line marks today.

### Stat with a sparkline  (`chart-stat-spark`)

- Use it for: One figure with its recent direction, inside a card or a dashboard tile.
- Not for: When the trend itself needs reading. A sparkline has no axes; use a line chart.
- How it comes in: The card appears, the figure lands, then the line draws under it.
- Key: No key, no axes.
- Logos: Not needed.
- Colour: Ink figure, blue line.
