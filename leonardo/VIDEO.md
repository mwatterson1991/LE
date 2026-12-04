# Leonardo video rules

Draft for Michael to cut. Built from his feedback on the Jobs, self-paced courses, AI assessment and platform tour films, his Slack brief to Ella and Katie (Dec 2026), and the timings measured off his launch films (data/motion-ref.json). Lines marked (new) are Claude's additions, not his words.

## The real product, always
A walkthrough is made from the real product. This comes before everything else.
A. Never draw or approximate the interface from a description. The film is built from the real screens. Words on those screens may become lines (see "Words on screen"), but the screen itself is always the real one.
B. Before planning the film, open the real product in the person's browser and copy the page code and styles of every screen in the story (leonardo/walkthrough/capture.js). Build the film from that code. Never from screenshots: they come out soft.
B1. Capture at 1280 wide. That is the width that fills the frame, so the camera never moves sideways and no word is cut by an edge.
B2. Take the names, the order and the wording from what is on screen. Tour in the product's own order: top nav left to right, then left nav top to bottom.
B3. The product stays one size for the whole film, filling the frame from the first second. The only camera move allowed is a short vertical one to bring a low item into view.
C. If a spec or script disagrees with the product, the product wins. Tell the person what differs before building.
D. If the product cannot be opened, ask for screenshots or a screen recording of each screen. With neither, stop and say so.
E. Real people's names, messages, earnings and other private details never appear in a film. Record from a demo account. If only a real account is available, the lines do the hiding: on a private screen every word but the page heading is a line. Never blur (W6). Never save captured screens anywhere shared.
E1. A line alone is not enough: the word is still in the file behind it. Scramble every word the film never shows, on every screen, before saving. On a private screen, a picture stays only if it is the account owner's own or already shows on an open screen. Every other picture becomes a plain shape.
E2. Clear anything the account owner typed into a field.
E3. Cut everything below what the film can show. Then check that no name from a private screen is left anywhere in the file, and stop if one is.
F. Inside the product, keep the product's own fonts, colours, icons and spacing. Leonardo's rules govern everything around it: the field, titles and captions.
G. Copy each screen's styles whole, per screen. Never merge, shorten or tidy a style file: one lost bracket breaks the fonts and layout of everything after it.
H. Everything the film shows is inside the file: styles, pictures and the product's own font files. Nothing loads from an outside address.

## Words on screen (Michael, Dec 4. The key rule.)
A person can only take in so much at a time. A real screen holds hundreds of words. The film shows a few and draws the rest as lines, like an early wireframe.
W1. No more than 25 words can be read on screen at once, caption included. (The number is Claude's first guess. Michael sets it.)
W2. Every other word in the product is drawn as a line where the word was: same place, same length, thicker for a heading. Buttons, cards, icons and layout stay real.
W3. What stays as words, in this order, until the limit is reached: the caption, the page's own heading if it is 10 words or fewer, the labels of the nav being toured, then the items of an open menu from the top down. Whatever does not fit is a line. (new)
W4. Only one nav is in words at a time: the one the pointer is touring. The other is lines. Before the tour starts, both are. (new)
W5. A picture that is mostly words, like a screenshot of text in someone's post, becomes a plain shape. Words inside the product's own art, like a livestream cover, are not counted, so keep those pictures few. (new)
W6. Never blur. Blur reads as broken.
W7. Remove the category bar under the top nav. It is a second row of words the tour never visits.
W8. Count the words on every stop before sending. One stop over the limit fails the check. (new)

## Before making anything, ask
Ask these in one message. Skip any the person has already answered. Do not start the film until the story and the main points are clear.
1. Who is the audience?
2. What is the story? (Is it super easy and simple, or robust and powerful, and so on.)
3. What are the 3 to 5 main points? A video hits better with small chapters.
4. What is the vibe? Exciting and upbeat, or calm and intelligent: how should the viewer feel?
5. What is the specific language? The call to action at the end, key phrases, and the script.
6. Which account should the product be recorded from? It must be one with no real client details on screen. (new)
7. Where will it be watched, and how long should it be? If people watch on mute, every point needs on-screen text. (new)

Then play the plan back in a few lines (the story, the points in order, the ending) and wait for a yes before building.

## Story
1. One takeaway, three to five points, a little information at a time.
2. Words come from the source the person gave.
3. A launch film runs 30 to 45 seconds. A tour or walkthrough runs as long as the person asked for.

## Frame
4. White field for launch films. The motion-blue water for tours. Never beige, never a primary brand colour as the background.
5. One idea on screen at a time. Use opacity to pull focus.
6. The headline sits centred, never parked top-left. One phrase in blue.
7. Season for the headline only. Everything else is Macan.
8. No caption backgrounds, no underline rules, no placeholder labels.

## Product
9. Show the real screen, then move in on the one piece that tells the story. Never content out of context.
10. In a launch film, zoom in for each step and give it a small moment. In a walkthrough the product stays one size (B3).
11. Navigation stays where it lands. It does not pop in and out.
12. Real logos and real photo avatars. Never coloured circles. The one exception is a client's picture on a private screen, which becomes a plain shape (E1).

## Motion
13. Several things move at once, with smooth ease in and out. Never one step after another.
14. Headlines type in, or arrive word by word about 0.1s apart. Cards rise and fade in about 0.4s, 0.1s apart.
15. A finished headline holds up to a second before the next beat.
16. The logo leaves on a hard cut.

## Logo and end
17. Open with the simple draw-in: the mark draws, then the wordmark. No spin, no shards.
18. End on the lockup, the tagline and the store badges (no outlines). Hold 2 to 2.5s.
19. In poster-style frames the lockup sits bottom-left and the address bottom-right.

## Sound
20. Every film gets its own track. Calm but not boring.
21. A sound only where something happens on screen. If unsure, none. (new)

## Finish
22. No short last lines: 3 words or more. No text overhanging the frame.
23. See "Check before sending" at the end. (new)

## Mouse (new, all of it)
24. Show the pointer only when a click is part of the story. Otherwise leave it out.
25. One pointer through the whole film: the standard arrow, black with a white edge, about 48 pixels tall at 1080p. It becomes a hand over anything clickable.
26. The pointer never jumps. It starts each move from where it last stopped. Its first entrance is from the bottom-right edge.
27. It travels on a gentle curve, never a ruler-straight line, easing out of the start and into the stop.
28. A short move takes 0.4s, a move across the screen 0.7s. Never faster, never slower.
29. It arrives, the target shows its hover state, and it waits 0.15 to 0.2s before clicking.
30. A click is a press: the pointer dips to 90% size for 0.1s and the target shows its pressed state on the same frame. No rings, no ripples.
31. The result of a click starts within 0.1s.
32. After a click the pointer holds still for 0.3s, then moves on or fades out. It never wanders.
33. The pointer rests below and to the right of what it clicked. It never covers text that is being read.
34. One click per beat, at least 1.5s apart.
35. Typing into a field appears at a human pace with a blinking caret, about 12 characters a second.
36. A scroll eases, moves one screen at most, and takes 0.6 to 0.8s.
37. On a phone there is no pointer. A tap is a grey circle about 40 pixels wide at 30% that fades in 0.3s.

## Getting from one thing to the next
38. Move through a product in reading order: top to bottom, left to right. Never jump around.
39. Something carries across every change: the thing that was just clicked stays on screen and becomes part of what comes next. (new)
40. When the next thing is on the same screen, the pointer goes to it. Do not cut to it. (new)
41. Pick one kind of scene change and use it for the whole film. (new)
42. Titles, captions and the product window overlap as they change: the new one starts arriving before the old one has gone. A click inside the product is different (46). (new)
43. Each main point opens with its title alone on the field, then the product. (new)
44. When attention moves, the rest of the screen drops to about 30% opacity. Nothing else changes. (new)

## How it is delivered
45. One self-contained HTML file, a 1920 by 1080 stage that scales to the window, plays on load and has a replay control. (new)

## Clicks inside the product (new, from the first platform tour, Dec 3)
46. A click changes the screen at once, the way the product does. No dissolve between screens. Only a change of focus on the same screen eases, in 0.25s.
47. Never show a click that changes nothing. If nothing happens in the product, the pointer visits without pressing.
48. A menu or list the tour opens is captured open, on the screen where it is opened, and is closed again before moving on.
49. The pointer aims at what is on screen now, never at where a thing will be after the click.
50. A caption wraps inside 1400 pixels. Never one long line.
51. No caption over an empty frame: every caption has something on screen to look at. (proposed)
52. Visit each screen once. (proposed)

## Check before sending (new, Dec 3)
53. Play it start to finish in real time with the network off, and look at a frame from every second. Jumping to single frames hides timing faults.
54. Count before sending: pictures that failed to load 0, requests to outside addresses 0, fonts loaded are the product's own, words on screen at or under the limit on every stop (leonardo/walkthrough/check.py prints all four).
55. A hard cut is a 1 millisecond straight fade, never a stepped one: a stepped cut can fail to fire in real playback. Every animation is kept for the whole film so a finished one is never dropped.

