# Leonardo video rules

Draft for Michael to cut. The general rules are 1 to 60 in RULES.md. These carry on from 61. A rule keeps its number for good: a new rule takes the next free number, wherever it sits, and a retired rule's number is never used again. Built from his feedback on the Jobs, self-paced courses, AI assessment and platform tour films, his Slack brief to Ella and Katie (Dec 2026), the timings measured off his launch films (data/motion-ref.json), and the finished platform tour film (Dec 4), which sets the look for walkthroughs. Lines marked (new) or (proposed) are Claude's additions, not his words.

## Before making a video
61. Ask these in one message before making anything. Skip any the person has already answered. Do not start until the story and the main points are clear.
   - Who is the audience?
   - What is the story? (Is it super easy and simple, or robust and powerful, and so on.)
   - What are the 3 to 5 main points? A video hits better with small chapters.
   - What is the vibe? Exciting and upbeat, or calm and intelligent: how should the viewer feel?
   - What is the specific language? The call to action at the end, key phrases, and the script.
   - Can you sign in to the live product in your browser, so the real pages can be captured? (new)
   - Where will it be watched, and how long should it be? If people watch on mute, every point needs on-screen text. (new)
62. Play the plan back in a few lines (the story, the points in order, the ending) and wait for a yes before building.

## How a walkthrough is made (the platform tour method, Dec 4)
Five steps, in this order. The rules below say how each one is done.
- **Capture.** The person signs in to the live product in their browser. Each page is saved as a full snapshot (rules 64, 65).
- **Dress.** A script swaps in the made-up coach and the dummy items, clears clutter, and keeps the real components (rules 150 to 156).
- **Cut.** Each page is split into layers: the empty page, its cards in place, and the outlines of cards that open up. The top bar is kept in a grey and a black version, and the sidebar in pieces (rule 164).
- **Timeline.** Each stop names a page and a caption. Words in the caption are tied to the cards they name, and those cards arrive on those words (rules 158 to 160).
- **Check.** Frames from every stop, and a frame sheet with every update (rules 141, 173, 174).

Status, Dec 4: the scripts in leonardo/walkthrough were written for the retired lines look. capture.js still does the Capture step (call it with 1620 and 806 as the size). The Dress, Cut and Timeline scripts for this method are not in LE yet.

## The real product, always
A walkthrough is made from the real product, shown at full strength. This comes before everything else.
63. Never draw or approximate the interface. Capture the real pages 1:1 and never redraw them: early mock-ups "didn't look like the product at all".
64. Before planning the film, the person signs in to the live product in their browser. Save every page in the story as a full snapshot of its code and styles (leonardo/walkthrough/capture.js). Never start from a screenshot: it comes out soft and it cannot be dressed.
65. Capture each page at 1620 by 806, and render it at twice that size.
66. Take the names, the order and the wording from what is on screen. Use the page's real title, not a section name. Tour in the product's own order: top nav left to right, item by item, then left nav top to bottom.
67. The product sits in one white rounded frame for the whole film. The camera may lean in on the part being named, as the platform tour does: centred on the top bar at the start, leaning in on the sidebar. One move at a time (rule 53).
68. If a spec or script disagrees with the product, the product wins. Tell the person what differs before building.
69. If the product cannot be opened, ask for screenshots or a screen recording of each screen. With neither, stop and say so.
70. Inside the product, keep the product's own fonts, colours, icons and spacing. Leonardo's rules govern everything around it: the field, titles and captions.
71. Copy each screen's styles whole, per screen. Never merge, shorten or tidy a style file: one lost bracket breaks the fonts and layout of everything after it.
72. Everything the film shows is inside the file: styles, pictures and the product's own font files. Nothing loads from an outside address.
73. The product is shown fully set up, never half empty. Where a page would be empty, add dummy items built from the product's own components (rule 154).
148. Work one page at a time, and check each page before starting the next.
149. Get the product facts right before a caption says them. Calendar shows upcoming sessions; it is not availability.

## Private details
74. Real people's names, messages, earnings and other private details never appear in a film. Never log in as a real coach. Capture from your own sign-in, then dress every page as the made-up coach (rules 150 to 156). Never save captured screens anywhere shared.
75. Covering a real word is not enough: it is still in the file behind the cover. Replace it in the page itself before anything is rendered. A real person's picture is swapped for a stock photo.
76. Clear anything the account owner typed into a field.
77. Cut everything below what the film can show. Then check that no name from a private screen is left anywhere in the file, and stop if one is.
78. On a private screen (messages, earnings, clients) nothing real stays except the product's own labels. Every name, number, message and code is made up. (new, Dec 4)

## The made-up coach (Michael, platform tour, Dec 4)
150. Never show the maker's own account as it is: Michael's was "ugly and incomplete". Dress the product as a made-up coach who is fully set up.
151. The coach from the platform tour is Rachel Moore: ex-BCG, Harvard MBA, coaching MBA admissions, with real-looking stats, offerings, reviews, livestreams and discount codes. Reuse her for coach-side films so the films match. (The reuse is new.)
152. Made-up names and stock photos for everyone on screen. Never a real client, a real message or real earnings.
153. Clear clutter away: the category bar (rule 86), extra discount-code lines, a feed post that is a screenshot of news.
154. Where a page would be empty (Opportunities), add dummy items built from the product's own components. Take a real row as the pattern and copy nothing personal from it.
155. A picture shows what the thing is. A resource thumbnail shows the actual document on brand photography: a guide's contents page, a case tree, a resume, an essay, an application tracker. Never just an abstract background.
156. A profile cover uses brand imagery, not beige. Never the same image as the film's background: "bg image on bg image is horrible". The tour used the blue motion-blurred sky.

## Only so much at a time
A person can only take in so much at a time. The film handles that by building each page in, piece by piece (rules 158 to 164), by staying high level, and by clearing clutter. It never turns the product's words into lines.
85. Never blur. Blur reads as broken.
86. Remove the category bar under the top nav. It is a second row of words the tour never visits.
157. Stay high level. A tour names each part and what it is for. It does not explain every control.

## Build-in (Michael, platform tour, Dec 4)
158. The product builds itself in, one card or section at a time, on the words that name it. Each page opens empty, and its cards arrive as the caption names them.
159. The top bar comes first: its icons turn from grey to black one by one, left to right. Rows in a list, like Notifications, come up one by one in the same way.
160. Point at each part as it is named, and not too fast. Timing comes from reading pace: about 0.27s a word, and at least 1.15s for each named card.
161. A long page scrolls (Livestreams). Its content builds in while it scrolls, and it never scrolls into empty space.
162. Anything on a card moves with that card. No doubled or ghosted layers.
163. The sidebar highlight is one hover gliding down the list. Never a block of grey rows.
164. When a page is cut into pieces, each card's cut includes its thin outline and its shadow, and never reaches into the card next to it. No stray boxes left over from the cutting.

## Story
88. One takeaway, three to five points, a little information at a time.
89. Words come from the source the person gave.
90. A launch film runs 30 to 45 seconds. A tour or walkthrough runs as long as the person asked for.

## Frame
91. White field for launch films. A tour sits on one brand motion image for the whole film: the green motion-blurred trees (the platform tour) or the motion-blue water. Never beige, never a primary brand colour as the background.
92. One idea on screen at a time. Focus comes from what arrives, not from dimming the rest (rule 130).
93. The headline sits centred, never parked top-left. One phrase in blue.
94. Season for the headline only. Everything else is Macan.
95. No caption backgrounds, no underline rules, no placeholder labels.
96. No text overhanging the frame. Last lines follow rule 6: 3 words or more.

## Captions (Michael, platform tour, Dec 4)
165. In a tour, captions are big, bold and white, under the product frame. Never in a box, a tooltip or a bubble: the black tooltip was "insanely hard to read".
166. A caption is read word by word: each word goes from faint to full at reading pace (rule 160).
167. When the camera leans in, the bottom of the frame fades out so the caption is never covered.
168. Claude does not own the captions (rule 7). Any caption Claude drafts is flagged for the person who owns the script.
169. When the team has rewritten a caption in the film, that edit stays. Never overwrite it.
170. Cut filler lines, like a closing "You know your way around". Plain language.

## Product
97. Show the real screen, then move in on the one piece that tells the story. Never content out of context.
98. In a launch film, zoom in for each step and give it a small moment. In a walkthrough the camera leans in only on the part being named (rule 67).
99. Navigation stays where it lands. It does not pop in and out. One sidebar that stays put for the whole tour: never split it up.
100. Real logos and real photo avatars. Never coloured circles. A real client's picture is swapped for a stock photo (rule 75).

## Motion
101. Several things move at once, with smooth ease in and out. Never one step after another. In a tour the caption sets the order: each piece arrives on the words that name it (rule 158), and still eases.
102. Headlines type in, or arrive word by word about 0.1s apart. Cards rise and fade in about 0.4s, 0.1s apart.
103. A finished headline holds up to a second before the next beat.
104. The logo leaves on a hard cut.

## Logo and end
105. Open with the simple draw-in: the mark draws, then the wordmark. No spin, no shards.
171. A tour opens on white: a modest logo draws in, with the film's one headline word in Season below it ("Welcome"). Keep the logo modest in size.
106. A launch film ends on the lockup, the tagline and the store badges (no outlines). Hold 2 to 2.5s. A tour ends on the logo only, with no closing line.
107. In poster-style frames the lockup sits bottom-left and the address bottom-right.

## Sound
108. Every film gets its own track. Calm but not boring.
109. In a tour or walkthrough, music only. No sound effects: clicks, chimes and bells "feel out of place". (Michael, platform tour)

## Mouse (new, except 110)
110. The pointer appears only to click, then goes. A pointer that is always on screen is "super distracting". (Michael, platform tour)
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
126. When the next thing is on the same screen, stay on the screen and build it in or move the highlight to it (rules 158, 163). Do not cut to it. (new)
127. Pick one kind of scene change and use it for the whole film. (new)
128. Titles, captions and the product window overlap as they change: the new one starts arriving before the old one has gone. A click inside the product is different (rule 131). (new)
129. In a launch film, each main point opens with its title alone on the field, then the product. A tour has one headline, at the start (rule 171). (new)
130. Pages show at full strength. Never dim or wash out the screen to point at something: "Everything is so dulled out". Point at a thing by building it in, not by veiling the rest. (Michael, platform tour)

## Clicks inside the product (from the first platform tour, Dec 3)
131. A click changes the screen at once, the way the product does. No dissolve between screens. Only a change of focus on the same screen eases, in 0.25s.
132. Never show a click that changes nothing. If nothing happens in the product, there is no pointer: the part is pointed at by building it in or by the hover highlight (rules 158, 163).
133. A menu or list the tour opens is captured open, on the screen where it is opened, and is closed again before moving on. Menus behave like the real product: Offerings closes before the tour moves to the next row.
134. The pointer aims at what is on screen now, never at where a thing will be after the click.
135. A caption wraps inside 1400 pixels. Never one long line.
136. No caption over an empty frame: every caption has something on screen to look at. (proposed)
137. Visit each screen once. (proposed)

## How it is delivered
138. One self-contained HTML file, a 1920 by 1080 stage that scales to the window. It plays on load. (new)
139. Every film comes with a player: pause, a slider to drag through the film, the time, and replay at the end. Space pauses. The arrow keys step one second. Without it nobody can give feedback. (Michael, Dec 4)
140. The player stays out of the way. It shows when the mouse moves or the film is paused, and hides while the film plays. The real cursor hides with it, so the only pointer on screen is the film's. (new)
172. When other people can edit the film, read the latest version before every change, merge their edits, and never overwrite them. (Michael, platform tour)

## Check before sending
141. Play it start to finish in real time with the network off, and look at a frame from every second. Jumping to single frames hides timing faults.
142. Count before sending: pictures that failed to load 0, requests to outside addresses 0, real names left in the file 0, and the fonts loaded are the product's own.
143. A hard cut is a 1 millisecond straight fade, never a stepped one: a stepped cut can fail to fire in real playback. Every animation is kept for the whole film so a finished one is never dropped.
173. Before each update, look at a frame from the start, middle and end of every stop, and one every 0.2s through tricky moments like a scroll. (Michael, platform tour)
174. Send a frame sheet with every update, showing what changed. Keep the message short. (Michael, platform tour)
175. Check everything before sending. Sloppy polish gets called out: "you seem off or lazy". (Michael, platform tour)

## Retired rules
Retired Dec 4, when Michael chose the platform tour look for walkthroughs. Their numbers are not used again.
- 79 to 84 and 87: at most 30 words on screen, with every other word drawn as a grey line. Screens of lines were "not actual representations of the work". Replaced by the build-in rules (158 to 164).
- 144 to 147: empty areas filled with plain shapes. Replaced by dummy items built from the product's own components (rule 154).
