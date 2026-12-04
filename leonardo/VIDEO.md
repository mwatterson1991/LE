# Leonardo video rules

Draft for Michael to cut. The general rules are 1 to 60 in RULES.md. These carry on from 61. A rule keeps its number for good: a new rule takes the next free number, wherever it sits. Built from his feedback on the Jobs, self-paced courses, AI assessment and platform tour films, his Slack brief to Ella and Katie (Dec 2026), and the timings measured off his launch films (data/motion-ref.json). Lines marked (new) or (proposed) are Claude's additions, not his words.

## Before making a video
61. Ask these in one message before making anything. Skip any the person has already answered. Do not start until the story and the main points are clear.
   - Who is the audience?
   - What is the story? (Is it super easy and simple, or robust and powerful, and so on.)
   - What are the 3 to 5 main points? A video hits better with small chapters.
   - What is the vibe? Exciting and upbeat, or calm and intelligent: how should the viewer feel?
   - What is the specific language? The call to action at the end, key phrases, and the script.
   - Which account should the product be recorded from? It needs real activity in it and no real client details on screen. (new)
   - Where will it be watched, and how long should it be? If people watch on mute, every point needs on-screen text. (new)
62. Play the plan back in a few lines (the story, the points in order, the ending) and wait for a yes before building.

## The real product, always
A walkthrough is made from the real product. This comes before everything else.
63. Never draw or approximate the interface from a description. The film is built from the real screens. Words on those screens may become lines (see "Words on screen"), and an empty area may be filled with plain shapes (rules 144 to 147), but the screen itself is always the real one.
64. Before planning the film, open the real product in the person's browser and copy the page code and styles of every screen in the story (leonardo/walkthrough/capture.js). Build the film from that code. Never from screenshots: they come out soft.
65. Capture at 1280 wide. That is the width that fills the frame, so the camera never moves sideways and no word is cut by an edge.
66. Take the names, the order and the wording from what is on screen. Tour in the product's own order: top nav left to right, then left nav top to bottom.
67. The product stays one size for the whole film, filling the frame from the first second. The only camera move allowed is a short vertical one to bring a low item into view.
68. If a spec or script disagrees with the product, the product wins. Tell the person what differs before building.
69. If the product cannot be opened, ask for screenshots or a screen recording of each screen. With neither, stop and say so.
70. Inside the product, keep the product's own fonts, colours, icons and spacing. Leonardo's rules govern everything around it: the field, titles and captions.
71. Copy each screen's styles whole, per screen. Never merge, shorten or tidy a style file: one lost bracket breaks the fonts and layout of everything after it.
72. Everything the film shows is inside the file: styles, pictures and the product's own font files. Nothing loads from an outside address.
73. Record from an account that has things in it: sessions, earnings, reviews, messages. Where a screen is still empty, fill it with shapes (rule 144). (new, Dec 4)

## Private details
74. Real people's names, messages, earnings and other private details never appear in a film. Record from a demo account. If only a real account is available, private words become lines. Never save captured screens anywhere shared.
75. A line alone is not enough: the word is still in the file behind it. Scramble every word the film never shows, on every screen, before saving. On a private screen, a picture stays only if it is the account owner's own or already shows on an open screen. Every other picture becomes a plain shape.
76. Clear anything the account owner typed into a field.
77. Cut everything below what the film can show. Then check that no name from a private screen is left anywhere in the file, and stop if one is.
78. On a private screen the only words that may stay are the product's own labels, picked by hand. Never a name, a number, a message or a code. (new, Dec 4)

## Words on screen (Michael, Dec 4. The key rule.)
A person can only take in so much at a time. A real screen holds hundreds of words. The film shows a few and draws the rest as lines, like an early wireframe.
79. No more than 30 words can be read on screen at once, caption included. (The number is Claude's guess. Michael sets it.)
80. Every other word in the product is drawn as a line where the word was: same place, same length, thicker for a heading. Buttons, cards, icons and layout stay real.
81. Every screen still shows what it is for. Its heading and its few key labels (section titles, tabs, main buttons) stay as words. A screen that is only grey lines is not finished. (Michael, Dec 4)
82. What stays as words, in this order, until the limit is reached: the caption, the page's own heading if it is 10 words or fewer, the labels of the nav being toured, the items of an open menu from the top down, then the screen's key labels, most important first. Whatever does not fit is a line. (new)
83. Only one nav is in words at a time: the one the pointer is touring. The other is lines. Before the tour starts, both are. (new)
84. A picture that is mostly words, like a screenshot of text in someone's post, becomes a plain shape. Words inside the product's own art, like a livestream cover, are not counted, so keep those pictures few. (new)
85. Never blur. Blur reads as broken.
86. Remove the category bar under the top nav. It is a second row of words the tour never visits.
87. Count the words on every stop before sending. One stop over the limit fails the check. (new)

## Story
88. One takeaway, three to five points, a little information at a time.
89. Words come from the source the person gave.
90. A launch film runs 30 to 45 seconds. A tour or walkthrough runs as long as the person asked for.

## Frame
91. White field for launch films. The motion-blue water for tours. Never beige, never a primary brand colour as the background.
92. One idea on screen at a time. Use opacity to pull focus.
93. The headline sits centred, never parked top-left. One phrase in blue.
94. Season for the headline only. Everything else is Macan.
95. No caption backgrounds, no underline rules, no placeholder labels.
96. No text overhanging the frame. Last lines follow rule 6: 3 words or more.

## Product
97. Show the real screen, then move in on the one piece that tells the story. Never content out of context.
98. In a launch film, zoom in for each step and give it a small moment. In a walkthrough the product stays one size (rule 67).
99. Navigation stays where it lands. It does not pop in and out.
100. Real logos and real photo avatars. Never coloured circles. The one exception is a client's picture on a private screen, which becomes a plain shape (rule 75).

## Motion
101. Several things move at once, with smooth ease in and out. Never one step after another.
102. Headlines type in, or arrive word by word about 0.1s apart. Cards rise and fade in about 0.4s, 0.1s apart.
103. A finished headline holds up to a second before the next beat.
104. The logo leaves on a hard cut.

## Logo and end
105. Open with the simple draw-in: the mark draws, then the wordmark. No spin, no shards.
106. End on the lockup, the tagline and the store badges (no outlines). Hold 2 to 2.5s.
107. In poster-style frames the lockup sits bottom-left and the address bottom-right.

## Sound
108. Every film gets its own track. Calm but not boring.
109. A sound only where something happens on screen. If unsure, none. (new)

## Mouse (new, all of it)
110. Show the pointer only when a click is part of the story. Otherwise leave it out.
111. One pointer through the whole film: the standard arrow, black with a white edge, about 48 pixels tall at 1080p. It becomes a hand over anything clickable.
112. The pointer never jumps. It starts each move from where it last stopped. Its first entrance is from the bottom-right edge.
113. It travels on a gentle curve, never a ruler-straight line, easing out of the start and into the stop.
114. A short move takes 0.4s, a move across the screen 0.7s. Never faster, never slower.
115. It arrives, the target shows its hover state, and it waits 0.15 to 0.2s before clicking.
116. A click is a press: the pointer dips to 90% size for 0.1s and the target shows its pressed state on the same frame. No rings, no ripples.
117. The result of a click starts within 0.1s.
118. After a click the pointer holds still for 0.3s, then moves on or fades out. It never wanders.
119. The pointer rests below and to the right of what it clicked. It never covers text that is being read.
120. One click per beat, at least 1.5s apart.
121. Typing into a field appears at a human pace with a blinking caret, about 12 characters a second.
122. A scroll eases, moves one screen at most, and takes 0.6 to 0.8s.
123. On a phone there is no pointer. A tap is a grey circle about 40 pixels wide at 30% that fades in 0.3s.

## Getting from one thing to the next
124. Move through a product in reading order: top to bottom, left to right. Never jump around.
125. Something carries across every change: the thing that was just clicked stays on screen and becomes part of what comes next. (new)
126. When the next thing is on the same screen, the pointer goes to it. Do not cut to it. (new)
127. Pick one kind of scene change and use it for the whole film. (new)
128. Titles, captions and the product window overlap as they change: the new one starts arriving before the old one has gone. A click inside the product is different (rule 131). (new)
129. Each main point opens with its title alone on the field, then the product. (new)
130. When attention moves, the rest of the screen drops to about 30% opacity. Nothing else changes. (new)

## Clicks inside the product (new, from the first platform tour, Dec 3)
131. A click changes the screen at once, the way the product does. No dissolve between screens. Only a change of focus on the same screen eases, in 0.25s.
132. Never show a click that changes nothing. If nothing happens in the product, the pointer visits without pressing.
133. A menu or list the tour opens is captured open, on the screen where it is opened, and is closed again before moving on.
134. The pointer aims at what is on screen now, never at where a thing will be after the click.
135. A caption wraps inside 1400 pixels. Never one long line.
136. No caption over an empty frame: every caption has something on screen to look at. (proposed)
137. Visit each screen once. (proposed)

## How it is delivered
138. One self-contained HTML file, a 1920 by 1080 stage that scales to the window. It plays on load. (new)
139. Every film comes with a player: pause, a slider to drag through the film, the time, and replay at the end. Space pauses. The arrow keys step one second. Without it nobody can give feedback. (Michael, Dec 4)
140. The player stays out of the way. It shows when the mouse moves or the film is paused, and hides while the film plays. The real cursor hides with it, so the only pointer on screen is the film's. (new)

## Check before sending (new, Dec 3)
141. Play it start to finish in real time with the network off, and look at a frame from every second. Jumping to single frames hides timing faults.
142. Count before sending: pictures that failed to load 0, requests to outside addresses 0, fonts loaded are the product's own, words on screen at or under the limit on every stop (leonardo/walkthrough/check.py prints all four).
143. A hard cut is a 1 millisecond straight fade, never a stepped one: a stepped cut can fail to fire in real playback. Every animation is kept for the whole film so a finished one is never dropped.

## Empty screens (Michael, Dec 4)
144. Where a screen is empty, fill the empty area with plain shapes in the pattern a full page has. The result sits in between an empty page and a fully filled one.
145. The shapes: a circle for a person, lines for words, a small box for a button. A list row is a circle, two lines, one short line and a box. Three or four rows, never a full page. No made-up words, names or numbers. (new)
146. If a list has one real row, repeat that row instead of drawing a new one. (new)
147. Shapes go only where the real screen is empty. Never over real content, and never as a chart or panel the product does not have. (new)
