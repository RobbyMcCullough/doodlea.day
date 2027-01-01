import { mkdir, writeFile } from "node:fs/promises";

const siteUrl = (process.env.SITE_URL || "https://doodlea.day").replace(/\/$/, "");
const siteName = "doodlea.day";
const styleVersion = "20260704-library-compact";
// Self-hosted Plausible (analytics.robbymccullough.com). data-domain follows SITE_URL
// so a production build (SITE_URL=https://doodlea.day) reports under "doodlea.day".
const plausibleDomain = process.env.PLAUSIBLE_DOMAIN || siteUrl.replace(/^https?:\/\//, "");
const plausibleTag = `  <script defer data-domain="${plausibleDomain}" src="https://analytics.robbymccullough.com/js/script.js"></script>`;
const siteSlug = "doodle";
const brandWordmark = `${siteSlug}<span class="brand-accent">a</span><span class="brand-domain">.day</span>`;
const iconLinks = `  <link rel="icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
  <link rel="icon" type="image/png" sizes="512x512" href="/assets/site-icon.png">`;

const lessons = [
  {"subject": "a calendar", "shortSubject": "a calendar", "headlineSubject": "a calendar", "seoTitlePhrase": "a Calendar", "day": "220", "description": "Learn how to draw a calendar with two yellow loops, a turquoise band and a hot pink heart. Practice rounded corners and bold marker fills in four steps.", "intro": "Got a date you’re looking forward to? Give it a whole page. Draw two little handles on a rectangle, then use the space between them to find the middle of your heart.", "time": 10, "difficulty": "Easy", "accent": "#db2367", "finishedAlt": "Black marker calendar with yellow binding loops, a turquoise band and a hot pink heart on a white page", "materials": ["Smooth white paper", "Broad black felt-tip marker", "Turquoise, yellow and hot pink markers"], "materialNote": "Slip scrap paper underneath your drawing to catch any marker ink that soaks through.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a calendar", "slug": "heart-calendar", "date": "Friday, January 1", "isoDate": "2027-01-01", "finished": "heart-calendar-finished-v1.jpg", "steps": [{"name": "Round the page", "text": "A little below the center of your paper, draw a rectangle about three quarters as tall as it is wide. Make it big enough to span most of the paper. Round the corners as you turn and leave room above for the loops.", "tip": "Turn the paper at each corner so you can pull the long strokes toward you."}, {"name": "Bind the top", "text": "Draw a line from edge to edge a quarter of the way down the page. At a quarter and three quarters of the way across the top, draw two small upside-down U shapes. Land both ends of each U on the top edge.", "tip": "Make each loop about as tall as the band. Give the black ink a chance to dry before adding color."}, {"name": "Mark a special day", "text": "Find the middle of the divider and move straight down about a third of the way to the bottom edge. Start the heart here. Curve up and left, around and down to a point just above the bottom edge. Return to the notch and round the right side to the same point.", "tip": "Aim for a heart about half the width of the page. Check that you can still see white above both bumps."}, {"name": "Fill the heart", "text": "Sweep turquoise across the top band from left to right. Fill both loops yellow. Trace just inside the heart with hot pink, then fill it with short diagonal strokes running from lower left to upper right. Keep the rest of the page white.", "tip": "Try your favorite color for the heart. Use the narrow edge of the marker to get into the point.", "image": true}]},
  {"subject": "a disco ball", "shortSubject": "a disco ball", "headlineSubject": "a disco ball", "seoTitlePhrase": "a Disco Ball", "day": "219", "description": "Learn how to draw a disco ball with markers. Curve a grid around a circle, then leave four mirror tiles white to make the colors flash.", "intro": "What makes a flat checkerboard look round? Bend the lines near the edges and watch the outer tiles get smaller. Save a few squares of white paper for the brightest flashes.", "time": 20, "difficulty": "Challenge", "accent": "#8822b8", "finishedAlt": "Black marker disco ball with sixteen curved tiles in pink, turquoise, violet and white, flanked by two yellow sparkles", "materials": ["Smooth white paper", "Thick black marker", "Pink, turquoise, violet and yellow markers"], "materialNote": "Try each color beside a dried black line on scrap paper. Pick a tip narrow enough to reach the corners of the curved tiles.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a disco ball", "slug": "disco-ball", "date": "Thursday, December 31", "isoDate": "2026-12-31", "finished": "disco-ball-finished-v1.jpg", "steps": [{"name": "Hang a circle", "text": "Draw a circle a little over half the width of the page. Leave room above it. Pull a short black line straight up from the very top for the cord.", "tip": "Rehearse the circle twice with the tip just above the paper. Use your whole forearm to keep the stroke moving."}, {"name": "Bow the columns", "text": "Draw a straight line from the foot of the cord to the bottom of the circle. Start just left of the cord, bow out to the left and land just left of the bottom of that line. Mirror the curve on the right.", "tip": "Compare the two outer strips at their widest point. Make them a little narrower than the middle columns."}, {"name": "Cut the mirror tiles", "text": "Draw a level line across the middle. Halfway up, draw an arc from edge to edge that bows up. Mirror it below, bowing down. Outside the circle, draw a four-point sparkle at the upper left and another at the lower right.", "tip": "Count four rows and four columns before you color. For each sparkle, scoop inward between the points."}, {"name": "Switch on the lights", "text": "Leave one tile white in each row. From the top down, skip the first, third, second and fourth tiles. Fill the rest with pink, turquoise and violet, using each color once per row. Give both sparkles a shot of yellow.", "tip": "Pull short diagonal strokes across each tile. Try a different order in the next row so matching colors stay apart.", "image": true}]},
  {"subject": "a cartoon crown", "seoTitlePhrase": "a Cartoon Crown", "day": "218", "description": "Learn how to draw a cartoon crown with three golden points. Use the dips to line up the jewels and leave a flash of white on each gem.", "intro": "How do you get the jewels to sit in the right spots? Let the zigzag at the top of the crown do the measuring. Each dip points straight down toward a little turquoise gem.", "time": 15, "difficulty": "Intermediate", "accent": "#b81068", "finishedAlt": "Yellow marker crown with three round tips, a pink diamond between two turquoise gems and an orange band", "materials": ["Smooth white paper", "Thick black felt tip", "Yellow, orange, pink and turquoise markers"], "materialNote": "Test the black ink on a scrap. Sweep yellow across it once it dries to check that the colors stay clean.", "tipLabel": "Marker tip", "shortSubject": "a crown", "headlineSubject": "a cartoon crown", "lessonTitle": "Let’s draw a crown", "slug": "cartoon-crown", "date": "Wednesday, December 30", "isoDate": "2026-12-30", "finished": "cartoon-crown-finished-v1.jpg", "steps": [{"name": "Bend the band", "text": "Across the lower third of your page, pull a gentle smile about two thirds of the page wide. Draw a matching curve a little below it. Round the corners as you join the ends with two short strokes.", "tip": "Turn the paper until the long curve feels easy to pull. Watch the gap between the strokes to keep the band even."}, {"name": "Raise three points", "text": "From the top left corner, lean up and out to the first point. Dip down and right, then climb to a taller point over the middle of the band. Dip again, rise to match the first point and return to the top right corner. Rest a small circle on each tip.", "tip": "Aim for two dips at the same height. Keep each circle outside the point so no black line cuts through it."}, {"name": "Set the jewels", "text": "Start just below the tallest point, level with the two dips. Draw a tall diamond with its bottom tip just above the band. Below each dip, draw a smaller circle halfway between the diamond and the outer edge.", "tip": "Draw the top half of the diamond like a little roof. Turn the paper upside down and repeat to close the shape."}, {"name": "Give the gold a glow", "text": "Sweep yellow up into the points and fill the three tip circles. Fill the band orange from end to end. Color the diamond hot pink and the round jewels turquoise. Leave a white streak at the upper left of each gem to catch the light.", "tip": "Use the narrow end of the marker beside each glint. Try swapping the pink and turquoise to see which jewel jumps out first.", "image": true}]},
  {"subject": "music notes", "seoTitlePhrase": "Music Notes", "day": "217", "description": "Learn how to draw two music notes with thick markers. Join the stems with a turquoise beam, tilt the ovals and save a white glint in each one.", "intro": "Can you make two notes bounce? Give the bar across the top a little lift on the right. That bar is called a beam, and its slope will help you place both notes.", "time": 10, "difficulty": "Easy", "accent": "#b81569", "finishedAlt": "Two joined music notes in thick black marker with a turquoise beam, pink and yellow oval heads and two bounce marks on each side", "materials": ["Smooth white paper", "Broad black marker", "Turquoise, pink and yellow markers"], "materialNote": "Try the broad edge of your marker for the stems. Switch to the tip for the little marks beside the notes.", "tipLabel": "Marker tip", "slug": "cartoon-music-notes", "shortSubject": "music notes", "headlineSubject": "music notes", "lessonTitle": "Let’s draw music notes", "date": "Tuesday, December 29", "isoDate": "2026-12-29", "finished": "cartoon-music-notes-finished-v1.jpg", "steps": [{"name": "Tilt the beam", "text": "In the upper third of the page, start a little left of center. Draw a line about half a page wide that climbs to the right. Drop a short vertical line at each end. Connect the two lower tips with a second uphill stroke.", "tip": "Turn the page until the first line looks level. Pull the second line toward you, watching the white gap between them."}, {"name": "Drop two stems", "text": "Continue the left end of the beam straight down in black, about twice the height of that short end. Drop another thick stem from the right end, just a little longer. Its tip should still sit higher than the one on the left.", "tip": "Hold your marker sideways across the two tips to check the tilt. Leave plenty of space underneath for two big loops."}, {"name": "Swing out the notes", "text": "Extend the left stem down a couple of marker widths. Swing down and left, curl around and come back up to the stem in a plump tilted oval. Extend the right stem a touch and loop left again. Flick two short marks above the left oval and two just to the right of the other one.", "tip": "Aim both ovals uphill like the beam. Leave a little daylight between the bounce marks and the loops."}, {"name": "Turn up the color", "text": "Sweep turquoise along the slope of the beam. Fill the lower oval hot pink and the higher one golden yellow. Curve the marker around a sliver of white paper near the upper left of each oval for a shine.", "tip": "Let the black ink dry before you add yellow. Try swapping the colors on your next pair.", "image": true}]},
  {"subject": "a cable car", "seoTitlePhrase": "a Cable Car", "day": "216", "description": "Learn how to draw a cable car in four steps. Hang a level cabin from a sloping cable, line up two windows and add bright marker reflections.", "intro": "The cable goes uphill, but the floor stays flat. That’s the trick to drawing a ski gondola. Give it a bright red paint job and leave a few flashes of white in the glass.", "time": 15, "accent": "#c12429", "finishedAlt": "Red cable car with two turquoise windows and a yellow stripe hanging from a black cable that slopes up to the right", "materials": ["Smooth white paper", "Black felt-tip marker", "Turquoise, yellow and red markers"], "materialNote": "Use a thick black tip for the cabin and turn it on its edge for the stripe. Let the outline dry before you fill the windows.", "tipLabel": "Marker tip", "difficulty": "Intermediate", "slug": "cartoon-cable-car", "shortSubject": "a cable car", "headlineSubject": "a cable car", "lessonTitle": "Let’s draw a cable car", "date": "Monday, December 28", "isoDate": "2026-12-28", "finished": "cartoon-cable-car-finished-v1.jpg", "steps": [{"name": "Round the cabin", "text": "A little above the halfway point of the page, draw a level roof. Round both ends down into short sides, then turn the corners into a flat floor. Aim for a cabin about two thirds of the page wide and a little over half as tall as it is wide.", "tip": "Leave nearly half the page open above the roof. Use the bottom edge of the paper to check that the floor is level."}, {"name": "Hang it on a slope", "text": "From the middle of the roof, pull a thick black stroke straight up about half a cabin height. Start the cable just to the left of the cabin and a little above the roof. Sweep up to the right through the tip of the hanger and past the far wall.", "tip": "Practice the slope twice in the air. As you draw, look just beyond the hanger so your hand keeps going through the join."}, {"name": "Frame the view", "text": "Fit two rounded rectangles side by side inside the cabin, just below the roof. Center the gap under the hanger. Below the windows, pull two level lines from wall to wall, leaving a marker’s width of white between them.", "tip": "Compare the spaces between the windows and the outside walls. Make them about equal so both panes get the same amount of room."}, {"name": "Send it uphill", "text": "Sweep turquoise up and to the right across both windows, skipping a few slivers of paper for reflections. Run yellow along the narrow stripe. Use the same slant as the glass to fill the rest of the cabin bright red.", "tip": "Try a purple cabin with the same yellow stripe. Keep the gaps in both windows angled the same way so they catch the same light.", "image": true}]},
  {"slug": "cartoon-party-balloon", "subject": "a party balloon", "shortSubject": "a balloon", "headlineSubject": "a party balloon", "seoTitlePhrase": "a Party Balloon", "day": "215", "date": "Sunday, December 27", "isoDate": "2026-12-27", "description": "Learn how to draw a party balloon with a wavy string and a wide yellow stripe. Bend two marker lines to make the pink balloon look round.", "intro": "A stripe can tell you a lot about a balloon. Let it dip in the middle and it looks like it wraps all the way around the back. You’ll use that same bend to steer your marker as you color.", "time": 10, "accent": "#bd106a", "finishedAlt": "Hot pink party balloon with a curved yellow band, white oval shine, triangular knot and wavy black string", "materials": ["Smooth white paper", "Black felt-tip marker", "Hot pink and yellow markers"], "materialNote": "Use the broad edge of the colored tips for the big sweeps and a corner for the tiny knot.", "tipLabel": "Marker tip", "difficulty": "Easy", "lessonTitle": "Let’s draw a balloon", "finished": "cartoon-party-balloon-finished-v1.jpg", "steps": [{"name": "Float a loop", "text": "Start high on the page. Sweep a round top about half the page wide, then bring the sides in to meet at a soft point just below the middle. Leave the bottom third of the page empty.", "tip": "Practice the turn in the air before you touch the paper. Aim for a round roof and a much tighter bend at the bottom."}, {"name": "Tie the balloon", "text": "From the low point, draw two short lines down and apart. Connect the ends to make a tiny triangle. Start at the middle of its base and wiggle a string down the page, first right, then left and back again.", "tip": "Leave a little white triangle inside the knot. You’ll want room for a dab of pink."}, {"name": "Wrap a stripe", "text": "Draw a shallow smile across the widest part, touching both sides. Repeat the bend lower down to make a wide stripe. Above the stripe, draw a slim oval that tilts along the upper left edge.", "tip": "Look at the gap between your curves as you go. Keep it about as wide in the middle as it is at either end."}, {"name": "Fill around the shine", "text": "Follow the bend of the stripe with long yellow strokes. Color the top, bottom and knot hot pink. Work around the tilted oval so the white paper shines through.", "tip": "Let the black lines dry first. Try pairing turquoise with orange for a second balloon.", "image": true}]},
  {"slug": "cartoon-ski-goggles", "subject": "ski goggles", "shortSubject": "ski goggles", "headlineSubject": "ski goggles", "seoTitlePhrase": "Ski Goggles", "day": "214", "description": "Learn how to draw ski goggles with a mountain reflection. Nest two marker outlines, fit a pair of peaks inside the lens and save the white paper for snow.", "intro": "You can fit a whole mountain range into a pair of ski goggles. The trick is to draw the frame first. Its little bump over the nose tells you just where to put the valley between the peaks.", "time": 15, "accent": "#bd106a", "finishedAlt": "Hot pink ski goggles with purple strap tabs and a reflection of two snowy blue peaks under a yellow sky, drawn in black marker", "materials": ["Smooth white paper", "Thick black felt-tip marker", "Hot pink, purple, yellow and blue markers"], "materialNote": "Use the narrow edge of your black marker for the snowy zigzags so there’s room for white at the tips.", "tipLabel": "Marker tip", "difficulty": "Intermediate", "lessonTitle": "Let’s draw ski goggles", "date": "Saturday, December 26", "isoDate": "2026-12-26", "finished": "cartoon-ski-goggles-finished-v1.jpg", "steps": [{"name": "Bend the frame", "text": "Across the middle of the page, draw a gently bowed top about two thirds of the page wide. Round both ends down, making the frame a little over half as tall as it is wide. Sweep in from each side along the bottom and join the curves with a low hill for the nose.", "tip": "Try the bottom curve in the air first. Leave about the same stretch of flat ground on either side of the hill."}, {"name": "Follow the rim", "text": "Draw a second loop about a marker width inside the first. Follow the rise over the nose and keep the band even. Halfway down each outer side, draw a little box with rounded corners sticking out. Use the frame itself for the inside edge of each box.", "tip": "Turn the page as you go around the corners. Watch the white band between the lines to keep it from pinching shut."}, {"name": "Reflect the peaks", "text": "Start near the lower left corner inside the lens. Climb to a high peak, dip just above the nose, then climb to a lower peak and come down to the lower right corner. Join the slopes below each summit with a short zigzag for snow.", "tip": "Leave a little sky above the taller peak. Three small dips under each tip make the snow look uneven."}, {"name": "Light up the slopes", "text": "Follow the rim with hot pink and color the strap tabs purple. Sweep yellow across the sky above the peaks. Pull blue strokes diagonally across the slopes below the zigzags, keeping both snowy tips white.", "tip": "Let the black ink dry before you fill the narrow rim. Try an orange sky for a sunset run.", "image": true}]},
  {"slug": "cartoon-santa-hat", "subject": "a Santa hat", "shortSubject": "a Santa hat", "headlineSubject": "a Santa hat", "seoTitlePhrase": "a Santa Hat", "day": "213", "description": "Learn how to draw a Santa hat with a floppy tip, a fluffy brim and a round pom-pom. Practice long marker curves and keep the white trim bright.", "intro": "A little patch of white makes the hat flop. Look for the gap between the red tip and the side of the hat. Leave it open as you draw the pom-pom, then steer your red marker around it.", "time": 12, "accent": "#c62337", "finishedAlt": "Red Santa hat outlined in thick black marker with a folded tip on the right and pale blue shadows under the white brim and pom-pom", "materials": ["Smooth white paper", "Thick black felt-tip marker", "Scarlet, crimson and pale blue markers"], "materialNote": "Try a blue stroke on scrap paper first. A pale tint leaves the trim looking white even in shadow.", "tipLabel": "Marker tip", "difficulty": "Easy", "date": "Friday, December 25", "isoDate": "2026-12-25", "lessonTitle": "Let’s draw a Santa hat", "finished": "cartoon-santa-hat-finished-v1.jpg", "steps": [{"name": "Draw the fluffy brim", "text": "In the lower half of the page, draw a wide band a little left of center, about four times as wide as it is tall. Bow the top up slightly, round the ends and follow the curve back along the bottom. Make the whole outline out of soft bumps.", "tip": "Leave a pom-pom’s width of empty paper to the right. Try mixing big and little bumps for shaggier fur."}, {"name": "Bend the hat to the right", "text": "From just inside the left end of the brim, sweep up, round the top and bend down beyond the right end. From the right side of the brim, curve up about one brim height. From just above and left of that spot, pull a stroke through it and down toward the first line. Keep the two tips a marker width apart.", "tip": "Practice the long sweep twice in the air. Aim to finish just above the height of the brim."}, {"name": "Round out the pom-pom", "text": "Loop a bumpy circle below the two free ends so the puff touches both. Make it about as tall as the brim is thick. Back inside the hat, extend the upper end of the fold a little to the left in a curved hook.", "tip": "Keep a sliver of paper between the puff and the end of the brim so their outlines stay separate."}, {"name": "Keep the fur white", "text": "Sweep scarlet marker up from the brim and around the bend. Add crimson on the left side of the fold, keeping the gap beneath the dangling tip white. Brush pale blue along the lower bumps of the brim and pom-pom. Save the white paper above for the fluff.", "tip": "Use the narrow edge of your marker near the tip. Let the scarlet dry before adding the darker strip beside the fold.", "image": true}]},
  {"slug": "cartoon-gingerbread-man", "subject": "a gingerbread man", "shortSubject": "a gingerbread man", "headlineSubject": "a gingerbread man", "seoTitlePhrase": "a Gingerbread Man", "day": "212", "description": "Learn how to draw a gingerbread man with a big laugh, two candy buttons and four bands of white icing. Practice wavy lines and bold marker fills.", "intro": "This cookie has the giggles. Two little arches make his eyes squeeze shut, and a big black mouth gives him a laugh. Leave a gap under his head so you can draw the rest of him in one trip around the cookie.", "time": 15, "accent": "#ad4916", "finishedAlt": "Laughing golden brown gingerbread man with closed eyes, red and green buttons and wavy white icing at his wrists and ankles", "materials": ["Smooth white paper", "Black felt-tip marker", "Golden brown, red and green markers"], "materialNote": "Try two wavy black lines on scrap paper. Pick a tip that leaves a clear white stripe when the lines run close together.", "tipLabel": "Marker tip", "isoDate": "2026-12-24", "date": "Thursday, December 24", "difficulty": "Intermediate", "lessonTitle": "Let’s draw a gingerbread man", "finished": "cartoon-gingerbread-man-finished-v1.jpg", "steps": [{"name": "Leave a gap for the neck", "text": "Near the top center of your page, draw most of a circle a little over a third of the page wide. Start just past seven on a clock, travel up and over the top and stop at five. Keep the bottom open for the body.", "tip": "Rehearse the arc in the air. Check that both ends stop level with each other."}, {"name": "Cut out the cookie", "text": "Extend each end a touch inward for the neck. From the left side, reach left about three quarters of a head width, round the hand and return to the waist. Swing down and out for a short leg, round the foot and come up to the middle, about half a head below the waist. Follow the same path in reverse on the right, ending at the head.", "tip": "Check the triangle of white between the feet. Keep its point below the hands to leave room for two buttons."}, {"name": "Give him a laugh", "text": "Draw two little upside-down U shapes across the face for squeezed-shut eyes. Beneath them draw a wide black mouth with a flat top and a curved bottom. Stack two open circles down the chest. Draw two wavy lines side by side across each wrist and ankle.", "tip": "Turn the paper so you can pull each icing wave from edge to edge. Leave a little cookie showing at every tip."}, {"name": "Bake him golden", "text": "Color the top button red and the bottom one green. Sweep warm brown marker across the head and body in diagonal strokes. Leave the space between each pair of waves white, then color the hands and feet brown.", "tip": "Use the narrow edge beside the icing and the broad side for the belly. Try swapping the two button colors on the next cookie.", "image": true}]},
  {"slug": "cartoon-jingle-bell", "date": "Wednesday, December 23", "isoDate": "2026-12-23", "subject": "a jingle bell", "headlineSubject": "a jingle bell", "shortSubject": "a bell", "seoTitlePhrase": "a Jingle Bell", "day": "211", "description": "Learn how to draw a jingle bell with markers. Bend a red band around a golden bell, add a sound slot and save a streak of white for shine.", "intro": "Can you make a bell look round before you draw the circle? Give the red band a little dip in the middle. That bend makes the strip look like it wraps all the way around the bell.", "time": 10, "difficulty": "Easy", "accent": "#d02d32", "finishedAlt": "Golden yellow marker jingle bell with a red band, a black sound slot and an orange shadow on the right", "materials": ["White marker paper", "Thick black marker", "Yellow, orange and red markers"], "materialNote": "Test yellow over a dry black line on scrap paper. If it smears, leave a hair of space as you color along the edges.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a jingle bell", "finished": "cartoon-jingle-bell-finished-v1.jpg", "steps": [{"name": "Bend the band", "text": "Just below the middle of the page, sweep a shallow smile about three quarters of the way across. Draw another smile just below it. Round the ends to join them into a strip.", "tip": "Follow the first curve with your eyes as you draw the second. Keep the gap about two marker tips wide."}, {"name": "Round out the bell", "text": "Just inside the left end of the band, start a big arch. Bring it down just inside the right end. Under the strip, connect the same two positions with a deep U. Let the band poke out on both sides.", "tip": "Turn the page upside down to draw the lower curve as another arch. Make this one a little shallower."}, {"name": "Cut a sound slot", "text": "At the very top of the bell, draw a small arch with a second arch inside it. Center a solid black circle just below the band, leaving a sliver of white above it. Pull a thick line from the circle straight down to the bottom edge.", "tip": "Line up the middle of the hanging loop, the black dot and the slit. Keep the dot about as wide as the band is thick."}, {"name": "Give it a golden glow", "text": "Sweep red along the band. Fill the loop and both halves of the bell yellow, saving a little white shine at the upper left. Curve orange strokes along the lower right edge to turn the bell away from the light.", "tip": "Use the narrow edge of the marker between the arches. Try a bright green band if you draw a second bell.", "image": true}]},
  {"slug": "cartoon-christmas-stocking", "date": "Tuesday, December 22", "isoDate": "2026-12-22", "subject": "a Christmas stocking", "headlineSubject": "a Christmas<br>stocking", "shortSubject": "a stocking", "seoTitlePhrase": "a Christmas Stocking", "day": "210", "description": "Learn how to draw a Christmas stocking with a star, a hanging loop and colorful patches. Practice turning a thick marker around the heel and toe.", "intro": "How far can you swing that toe out to the right? Start with a wide cuff, then draw the whole sock in one trip around the page. Two curved seams give you a heel and toe to color in.", "time": 15, "difficulty": "Intermediate", "accent": "#ca292f", "finishedAlt": "Red marker Christmas stocking with a yellow star, white cuff and turquoise loop, heel and toe", "materials": ["Smooth white paper", "Thick black marker", "Red, turquoise and yellow markers"], "materialNote": "Slip scrap paper under the page to catch any ink that soaks through. Let the black edges dry before you fill the patches.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a Christmas stocking", "finished": "cartoon-christmas-stocking-finished-v1.jpg", "steps": [{"name": "Round the cuff", "text": "Near the top of the page, a little left of center, draw a rectangle about three times as wide as it is tall. Round each corner as you turn.", "tip": "Leave a cuff height above the band for the loop. Save extra space on the right for the toe."}, {"name": "Swing around the toe", "text": "Start just inside the left end of the cuff. Pull down about two cuff heights and round the heel. Sweep right along the sole, curl up around the toe and turn back to the ankle. Go up to meet the cuff just inside its right end.", "tip": "Practice the turn in the air twice before you touch down. Let the toe stick out about a third of a cuff width past the ankle."}, {"name": "Patch the stocking", "text": "Bow a line from the heel to the sole. Curve from the top of the toe down to the sole for the other patch. Center a five-point star on the leg, just below the cuff. On the top left of the cuff, nest two arches leaning left to make a loop.", "tip": "Start at the top point of the star and alternate long points with shallow dips. Leave a sliver of space between the star and the cuff."}, {"name": "Leave a snowy cuff", "text": "Color the strip between the arches and both foot patches turquoise. Fill the star yellow. Trace around its points in red, then work across the leg and foot with short slanting red strokes. Keep the cuff white.", "tip": "Use the narrow edge of the marker inside the loop. Try swapping the red and turquoise if you make a second stocking.", "image": true}]},
  {"slug": "cartoon-candle", "date": "Monday, December 21", "isoDate": "2026-12-21", "subject": "a candle", "headlineSubject": "a candle", "shortSubject": "a candle", "lessonTitle": "Let’s draw a candle", "finished": "cartoon-candle-finished-v1.jpg", "day": "209", "seoTitlePhrase": "a Candle", "description": "Learn how to draw a candle with two melting wax drips and a bright flame. Loop two teardrops together and practice smooth marker fills.", "intro": "How long has your candle been burning? Let one drip run way down the side or keep both of them short. Start with the melted wax so you can tuck the candle neatly underneath it.", "time": 10, "difficulty": "Easy", "accent": "#007781", "finishedAlt": "Turquoise pillar candle with two mint wax drips, a short black wick and a yellow flame edged in orange", "materials": ["Smooth marker paper", "Black felt-tip marker", "Mint and turquoise markers", "Yellow and orange markers"], "materialNote": "Use a broad black tip that can turn the corner inside the smaller drip. Try one U on scrap paper first.", "tipLabel": "Marker tip", "steps": [{"name": "Let the wax drip", "text": "A little above the middle of the page, draw a wide, gently wavy line. Round the right end down and come back left with a short U and then a longer U. Curve up to close the left end.", "tip": "Keep a flat stretch of wax between the two drips. It gives you room to turn the marker without pinching the shapes together."}, {"name": "Tuck in the pillar", "text": "Start just inside each outer edge of the wax and pull a line straight down. Stop both lines at the same height. Join them with a shallow curve that dips in the middle.", "tip": "Leave a lip of wax sticking out on each side. Compare those two little overhangs before drawing the bottom curve."}, {"name": "Light the wick", "text": "Pull a short black wick up from the middle of the wax. From its tip, swing out to the left, climb to a point leaning right and curve back down to the wick. Start at the same spot for a smaller drop inside.", "tip": "Turn the paper as you round the base of each drop. Keep a strip of white between their points for the orange."}, {"name": "Give the flame a glow", "text": "Fill the little drop yellow and wrap orange around it. Sweep mint across the cap and into both drips. Work up and to the right in broad turquoise strokes until the pillar is full.", "tip": "Let the yellow dry before you bring orange up to it. Overlap the turquoise strokes just a little while they are wet.", "image": true}]},
  {"slug": "cartoon-hockey-puck", "day": "208", "date": "Sunday, December 20", "isoDate": "2026-12-20", "subject": "a hockey puck", "headlineSubject": "a hockey puck", "shortSubject": "a hockey puck", "seoTitlePhrase": "a Hockey Puck", "lessonTitle": "Let’s draw a hockey puck", "finished": "cartoon-hockey-puck-finished-v1.jpg", "description": "Learn how to draw a hockey puck with a lightning bolt. Give a flat oval depth with one curved edge and show speed with three quick marker strokes.", "intro": "How fast can you make a puck look? Leave a little room behind yours for three speed lines. Try stretching the middle line farther back to give the shot some extra zip.", "time": 15, "difficulty": "Intermediate", "accent": "#125bab", "finishedAlt": "Blue hockey puck with a yellow lightning bolt, dark navy side and three black speed lines trailing to the left", "materials": ["Smooth marker paper", "Broad black felt-tip marker", "Yellow, bright blue and navy markers"], "materialNote": "Try the two blues side by side on scrap paper. Pick a dark one that still stands out against the black outline.", "tipLabel": "Marker tip", "steps": [{"name": "Loop the top", "text": "A little above the middle of the page, draw a horizontal oval about two and a half times as wide as it is tall. Shift it to the right so you have a clear strip on the left for speed lines.", "tip": "Trace the oval in the air a few times. Touch down on a long stretch so the join stays clear of the tight turns."}, {"name": "Drop the rim", "text": "From each end of the oval pull a short line straight down. Join the bottoms with a curve that follows the front half of the oval. Keep the band the same depth all the way across.", "tip": "Make each drop about half as tall as the oval. Aim the lowest part of the new curve directly below the center of the top."}, {"name": "Send it flying", "text": "Start halfway along the upper rim. Slant down left, step right and slant down left again to the near rim. From that point go up right, step left and climb to the upper rim, well right of your starting point. Flick three horizontal lines toward the left side of the puck, stopping just shy of the outline.", "tip": "Leave a gap at least as wide as the black marker tip between each speed line and the puck."}, {"name": "Make the bolt flash", "text": "Fill the bolt yellow, working into the points with the tip. Sweep bright blue across the oval around it. Sweep navy along the side band, stopping at the bottom curve.", "tip": "Let the yellow dry before bringing the blue up to the zigzag. Turn the page to reach the two tight corners with the fine edge.", "image": true}]},
  {"slug": "cartoon-christmas-tree", "date": "Saturday, December 19", "isoDate": "2026-12-19", "subject": "a Christmas tree", "headlineSubject": "a Christmas tree", "shortSubject": "a Christmas tree", "day": "207", "seoTitlePhrase": "a Christmas Tree", "description": "Learn how to draw a Christmas tree with markers. Start at the star, stack three flared tiers and add bright round ornaments.", "intro": "The star goes on first. Its two bottom points show you where to start the branches, and each curved edge gives you a place to start the next pair. Pick a favorite color for the ornaments.", "time": 15, "difficulty": "Intermediate", "accent": "#147043", "finishedAlt": "Green Christmas tree in thick black marker with a yellow star, three red balls and a short brown trunk", "materials": ["Smooth drawing paper", "Broad black felt-tip marker", "Yellow, red, green and brown markers"], "materialNote": "Test the broad edge and the tip of your green marker. You’ll use both to get around the ornaments.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a Christmas tree", "finished": "cartoon-christmas-tree-finished-v1.jpg", "steps": [{"name": "Start with the star", "text": "Near the top of the page draw a star about a quarter of the page wide. Start at the high point and zigzag out to the right arm, in at the waist and out to the right foot. Go up a notch between the feet and mirror the left side. From each foot slant down and out, then join the ends with a shallow curve.", "tip": "Keep the two bottom points of the star level. If one hangs lower, shorten the sloping line on that side."}, {"name": "Grow two more tiers", "text": "Start just inside each end of the top tier’s base and slant down and out. Join the two new tips with a shallow curve. Repeat below that curve, making the bottom tier widest. Keep the middle of each tier under the star.", "tip": "Compare how far each new corner sticks out past the one above it. Turn the paper sideways to pull a smooth curve between them."}, {"name": "Trim the tree", "text": "Below the middle of the lowest tier draw a short box for the trunk. Draw one round ornament in the middle tier and two in the bottom tier, one on either side of center.", "tip": "Leave a ring of clear paper around each ball so the black lines stay separate. Aim for a gap of one ball between the bottom two."}, {"name": "Light up the branches", "text": "Fill the star yellow and the three balls red. Pull brown strokes down the trunk. Sweep green diagonally across each tier, turning along the curved edges. Use the tip of the marker to close the gaps around the red circles.", "tip": "Let the black ink dry before filling the star. Start at the yellow center and push the tip into each point.", "image": true}]},
  {"slug": "cartoon-heart-sweater", "date": "Friday, December 18", "isoDate": "2026-12-18", "subject": "a heart sweater", "headlineSubject": "a heart sweater", "shortSubject": "a heart sweater", "day": "206", "seoTitlePhrase": "a Heart Sweater", "description": "Learn how to draw a heart sweater with markers. Match two sloping sleeves, center a heart under the collar and finish with bright yellow trim.", "intro": "The secret to matching the sleeves is in the two little triangles of paper under the arms. Compare them as you draw, then give your sweater a bright red heart or try your favorite color pair.", "time": 15, "difficulty": "Easy", "accent": "#bf2341", "finishedAlt": "Teal marker sweater with a big red heart, yellow neck, cuffs and hem, and thick black outlines", "materials": ["Smooth drawing paper", "Black felt-tip marker", "Teal, yellow and red markers"], "materialNote": "Try the black marker on a scrap first. When a swipe of yellow across the dry line stays yellow, you know how long to wait before filling the sweater.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a heart sweater", "finished": "cartoon-heart-sweater-finished-v1.jpg", "steps": [{"name": "Block in the sweater", "text": "Draw an upright rectangle in the middle of the page, about three units wide and four high. Round the corners a little. Leave a space wider than half the rectangle on each side.", "tip": "Turn the page for each side so you can pull the marker toward you. Slow down just before each corner."}, {"name": "Swing out the sleeves", "text": "From the top left corner, slant down and out to the left. Stop above the hem, turn down and right across the wrist, then climb back to meet the side seam a little above halfway down. Reverse those angles for the right sleeve.", "tip": "Look at the wedge of paper under each arm. Match the two openings before you mark off the cuffs."}, {"name": "Give it a heart", "text": "Dip a U from the middle of the top edge. Draw a line across each sleeve parallel to the wrist and one just above the bottom edge. Between the U and the hem, draw a big heart with its notch and point lined up under the center of the neck.", "tip": "Start both halves of the heart at the notch. Swing out to the side and aim for the same point at the bottom."}, {"name": "Warm up the heart", "text": "Fill the heart cherry red on a diagonal. Color the neck, cuffs and hem golden yellow. Run teal strokes along the sleeves, then angle them across the body, stopping at the black edge of the heart.", "tip": "Overlap the wet edge of each teal stroke by a hair. Move across the paper in one pass to keep the color even.", "image": true}]},
  {"slug": "cartoon-windsock", "date": "Thursday, December 17", "isoDate": "2026-12-17", "subject": "a windsock", "headlineSubject": "a windsock", "shortSubject": "a windsock", "day": "205", "seoTitlePhrase": "a Windsock", "description": "Learn how to draw a windsock with a rippling outline and bright orange stripes. Curve your marker lines to show how the fabric wraps around the air.", "intro": "Can you make the wind show up on paper? Let the bottom edge of this windsock ripple a little, then bend each stripe around the air inside.", "time": 15, "difficulty": "Intermediate", "accent": "#c6480c", "finishedAlt": "Black marker windsock with four orange and white bands blowing right from a turquoise pole, with a blue opening and two cords", "materials": ["Smooth paper", "Thick black felt-tip pen", "Orange, blue and turquoise markers"], "materialNote": "Test the orange beside the blue on scrap paper. A strong contrast helps the opening stand out.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a windsock", "finished": "cartoon-windsock-finished-v1.jpg", "steps": [{"name": "Open the mouth", "text": "Start about a third of the way across the page, a little above the middle. Loop a tall oval there, about twice as high as it is wide. Leave a strip of paper on its left as wide as the oval.", "tip": "Trace the loop once in the air. Give your hand room to round the bottom without stopping."}, {"name": "Catch the breeze", "text": "Sweep right from the top of the oval, letting the line dip gently. From the bottom, wave a second line up toward the first. When the gap is about a third of the oval’s height, round off the end to join them.", "tip": "Keep a finger’s width of paper beyond the tail so you have room to round the corner."}, {"name": "Rig the striped sock", "text": "Draw a skinny post on the left with a rounded top just above the oval and a flat foot near the bottom of the page. From the upper and lower left bends of the oval, angle two short cords apart to meet the post. Across the sock, draw three curves that bow right from top edge to bottom.", "tip": "Match the bend on the right side of the oval. Shorten each stroke as you get closer to the tail."}, {"name": "Flash orange in the wind", "text": "Starting next to the opening, fill the first and third bands orange. Leave the other two white. Pull diagonal blue strokes across the inside of the oval and run turquoise down the pole.", "tip": "Let the outline dry first so the orange stays bright. Swap in hot pink for a second windsock.", "image": true}]},
  {"slug": "cartoon-earmuffs", "date": "Wednesday, December 16", "isoDate": "2026-12-16", "subject": "earmuffs", "headlineSubject": "earmuffs", "shortSubject": "earmuffs", "day": "204", "seoTitlePhrase": "Earmuffs", "description": "Learn how to draw earmuffs with two fluffy pink pads and a turquoise headband. Practice smooth marker curves and bright felt-tip fills in four steps.", "intro": "The trick to a springy headband is the white space between two long curves. Start with the fluffy pads so you have somewhere to land both ends of each stroke.", "time": 10, "difficulty": "Easy", "accent": "#c20b61", "finishedAlt": "Turquoise marker headband joining two fluffy hot pink earmuffs with bright yellow oval centers", "materials": ["Smooth paper", "Thick black felt-tip pen", "Pink, turquoise and yellow markers"], "materialNote": "Slip scrap paper underneath to catch any ink that soaks through.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw earmuffs", "finished": "cartoon-earmuffs-finished-v1.jpg", "steps": [{"name": "Bounce around two pads", "text": "Low on the left, draw a plump upright oval out of little connected bumps. Make a partner on the right with its bottom at the same height. Leave about half a pad width between them.", "tip": "Leave the upper part of the page clear. A few big bumps mixed in with the small ones make the edges feel soft."}, {"name": "Bridge the gap", "text": "Sweep a big upside-down U from the top of the left pad to the top of the right. Start just inside the right join and follow the arch back to the left pad, keeping an even space between the lines.", "tip": "Rehearse the arch twice with the tip just off the page. Watch the spot where you want to land."}, {"name": "Nest the centers", "text": "Draw a smaller smooth oval in the middle of each pad. Leave a thick ring of fluff all the way around each oval.", "tip": "Before you close the second oval, compare the white space on either side of it. Steer toward the wider gap."}, {"name": "Warm up the fluff", "text": "Run turquoise strokes along the curve of the band. Fill both fluffy rings hot pink, pushing the marker tip out into each bump. Sweep yellow across the two smooth centers.", "tip": "Let the black dry first. Go over the lower bumps again for a deeper pink, or try your team colors.", "image": true}]},
  {"slug": "cartoon-holly-sprig", "day": "203", "date": "Tuesday, December 15", "isoDate": "2026-12-15", "subject": "a holly sprig", "headlineSubject": "a holly sprig", "shortSubject": "a holly sprig", "seoTitlePhrase": "a Holly Sprig", "description": "Learn how to draw a holly sprig with three red berries and two spiky leaves. Practice overlapping circles and scooped edges with thick markers.", "intro": "Three round berries and two prickly leaves make a great pair of opposites. Start at the front of the cluster so you can draw the whole sprig in marker without crossing a single line.", "time": 15, "difficulty": "Intermediate", "accent": "#008854", "finishedAlt": "Three red berries with white glints between spiky emerald and lime green holly leaves", "materials": ["Smooth paper", "Thick black marker", "Red, emerald and lime markers"], "materialNote": "Use the wide edge for the leaves and the narrow tip to work around the white glints.", "tipLabel": "Marker tip", "lessonTitle": "Let’s draw a holly sprig", "finished": "cartoon-holly-sprig-finished-v1.jpg", "steps": [{"name": "Place the front berry", "text": "Draw one circle centered about four fifths of the way down your page. Make it a quarter of the page width. Leave the inside white.", "tip": "Rest your hand on scrap paper and turn the page if the bottom of the circle feels awkward."}, {"name": "Tuck in two more berries", "text": "From the top of the first berry, loop up and around to its right edge. Start on the left side of the first berry and curve up and over until you touch the new berry.", "tip": "The berry on the right sits in front of the one on the left. Stop at the black line to keep the overlap clear."}, {"name": "Fan out the leaves", "text": "Draw a short line up from the notch between the back berries. From its top, link three scoops to a point high on the left. Scoop back three times to the left berry. Repeat on the right, then sweep a vein from each berry toward its leaf tip.", "tip": "Turn the paper after each scoop. Start the next curve at a sharp angle to make the prickly points."}, {"name": "Make the berries shine", "text": "Follow the left leaf with emerald strokes and the right with lime. Fill each berry red, steering around a short white curve on its upper left.", "tip": "Leave the black ink to dry before adding red. Try two shades of blue for frosty leaves.", "image": true}]},
  {"slug": "cartoon-shooting-star", "day": "202", "date": "Monday, December 14", "isoDate": "2026-12-14", "subject": "a shooting star", "headlineSubject": "a shooting star", "shortSubject": "a shooting star", "seoTitlePhrase": "a Shooting Star", "lessonTitle": "Let’s draw a shooting star", "description": "Learn how to draw a shooting star with a curved rainbow tail in four steps. Practice rounded marker outlines and tapered stripes.", "intro": "Give a five-point star a burst of speed. Two sweeping lines set its course, and three stripes that meet at one tip make the trail look like it’s racing off the page.", "time": 10, "difficulty": "Easy", "accent": "#ef4782", "finished": "cartoon-shooting-star-finished-v1.jpg", "finishedAlt": "Yellow shooting star with a white glint and a sweeping pink, orange and turquoise marker tail", "materials": ["Smooth paper", "Thick black marker", "Yellow, pink, orange and turquoise markers"], "materialNote": "Let the black ink dry before filling the stripes. A narrow marker tip helps where all three colors meet.", "tipLabel": "Marker tip", "steps": [{"name": "Round the star points", "text": "In the upper right, start at the top tip and work clockwise around five points. Soften each turn and close the outline, leaving the center empty.", "tip": "Alternate a long outward stroke with a short inward turn. Count five tips before you close the shape."}, {"name": "Sweep out a tail", "text": "From the left edge of the star, sweep a long curve down to a point at the lower left. Bow a second curve back to the underside of the star.", "tip": "Trace the sweep twice in the air. Turn the paper until you can pull the long line toward you."}, {"name": "Split the trail", "text": "Pull two curves from the star through the tail to its far tip. Squeeze the gaps as you go so all three stripes taper together.", "tip": "Start one divider on the side of the lower left star point and the other just under its tip."}, {"name": "Send the star flying", "text": "Fill the star golden yellow, leaving a white glint. Follow the sweep of the tail with pink on top, orange in the middle and turquoise below.", "tip": "Save a short strip of white paper on the upper left arm for shine. Try another trio of colors on your next star.", "image": true}]},
  {"slug": "cartoon-wrapped-gift-with-star-tag", "day": "201", "date": "Sunday, December 13", "isoDate": "2026-12-13", "subject": "a wrapped gift with a star tag", "headlineSubject": "a wrapped gift", "shortSubject": "a wrapped gift", "seoTitlePhrase": "a Wrapped Gift with a Star Tag", "lessonTitle": "Let’s draw a wrapped gift", "description": "Learn how to draw a wrapped gift with a bold ribbon bow, hanging star tag and bright textured marker color.", "intro": "Outline a gift box, cap it with a lid, then build a ribbon and playful bow before hanging a star tag. This 20-minute marker lesson practices layered contours and clean color fills; change the colors to make it yours.", "time": 20, "difficulty": "Intermediate", "accent": "#ef665a", "finished": "cartoon-wrapped-gift-with-star-tag-finished-v1.jpg", "finishedAlt": "Handmade coral and teal marker wrapped gift with black outline, yellow ribbon and bow, teal hanging star tag and three ground strokes", "materials": ["Drawing paper", "Black felt-tip marker", "Coral, teal and yellow markers"], "materialNote": "Let the bold black outline dry before filling established box, lid, ribbon, bow and tag with short marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Box outline", "text": "Draw a nearly square box with an imperfect bold black outline, leaving plenty of room above it for a lid and bow.", "tip": "Ghost the four sides, then pull each marker edge in one confident pass."}, {"name": "Overhanging lid", "text": "Across the box top, draw a shallow lid band that overhangs both sides; keep its lower edge in front of the top box line.", "tip": "Make the lid only a little wider than the box so the gift stays compact."}, {"name": "Vertical ribbon", "text": "Draw two close vertical lines down the box center for one ribbon strip, continuing the strip across the lid.", "tip": "Keep the ribbon width steady through the lid and box."}, {"name": "Two bow loops and knot", "text": "At the lid center, draw one left bow loop and one right bow loop around a small central knot. Make the loops slightly different sizes.", "tip": "Join both loops at the knot; asymmetry makes the bow livelier."}, {"name": "Star tag and ground strokes", "text": "From the knot, curve a short string down to the right and hang one five-point star tag. Put three separate ground strokes below the box.", "tip": "Count five star tips and keep its string attached to the knot."}, {"name": "Color the wrapped gift", "text": "Let the black marker dry. Fill the established box coral, lid and star tag teal, and ribbon and bow yellow, leaving a few white paper streaks.", "tip": "Work from edges inward with short strokes and let each color dry before crossing the black outline.", "image": true}]},
  {"slug": "cartoon-candy-cane-with-bow", "day": "200", "date": "Saturday, December 12", "isoDate": "2026-12-12", "subject": "a candy cane with a bow", "headlineSubject": "a candy cane", "shortSubject": "a candy cane", "seoTitlePhrase": "a Candy Cane with a Bow", "lessonTitle": "Let’s draw a candy cane", "description": "Learn how to draw a candy cane with a bow, curved stripes and bright red and teal marker color.", "intro": "Start with one bold cane, tie a small bow around its stem, then wrap stripe lines over the hook and lower stem before coloring.", "time": 15, "difficulty": "Easy", "accent": "#ed5b50", "finished": "cartoon-candy-cane-with-bow-finished-v1.jpg", "finishedAlt": "Handmade black marker candy cane with coral red stripes and teal bow", "materials": ["Drawing paper", "Black felt-tip marker", "Coral red and teal markers"], "materialNote": "Let the black outline dry before pulling short red and teal marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Cane Silhouette", "text": "Draw one thick upright J-shaped candy cane with a closed rounded tip.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Bow Loops", "text": "Attach two small bow loops around the straight section below the hook.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Bow Knot And Tails", "text": "Add a center knot and two short ribbon tails attached to it.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Hook Stripes", "text": "Add four diagonal stripe boundaries around the hook.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Stem Stripes", "text": "Add two diagonal stripe boundaries below the bow.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Color the established drawing", "text": "Color alternating established cane bands coral red and leave cream bands white; color the bow teal with visible marker texture.", "tip": "Let handmade texture show through the color.", "image": true}]},
  {"slug": "cartoon-trail-signpost-with-arrows", "day": "199", "date": "Friday, December 11", "isoDate": "2026-12-11", "subject": "a trail signpost with two arrows", "headlineSubject": "a trail signpost", "shortSubject": "a signpost", "seoTitlePhrase": "a Trail Signpost with Arrows", "lessonTitle": "Let’s draw a trail signpost", "description": "Learn how to draw a cartoon trail signpost with two opposite arrows, wood grain and bold marker color.", "intro": "Build one sturdy post, attach two opposite arrow boards, then add nail heads, short wood grain marks and grass. Finish with orange and teal marker strokes.", "time": 15, "difficulty": "Easy", "accent": "#ef8c27", "finished": "cartoon-trail-signpost-with-arrows-finished-v1.jpg", "finishedAlt": "Handmade marker trail signpost with an orange left arrow, teal right arrow, brown post and green grass", "materials": ["Drawing paper", "Black felt-tip marker", "Orange, teal, brown and green markers"], "materialNote": "Ink the post and both arrow boards before adding marker color.", "tipLabel": "Marker tip", "steps": [{"name": "Post", "text": "Draw a thick vertical post with a small rounded cap and a ground base.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Left arrow", "text": "Attach a wide left-pointing arrow board across the upper post, keeping its outline visible.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Right arrow", "text": "Attach a right-pointing arrow board just below the first board.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Board details", "text": "Add two round nail heads and short woodgrain strokes inside both boards.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Trail accents", "text": "Draw two grass tufts near the base and a small curving trail below.", "tip": "Keep earlier lines in place as you add this feature."}, {"name": "Finish the established drawing", "text": "Shade and color the existing forms without moving or adding structural lines.", "tip": "Let the handmade texture show through the color.", "image": true}]},
  {"slug": "cartoon-hot-cocoa-mug-with-marshmallows", "day": "198", "date": "Thursday, December 10", "isoDate": "2026-12-10", "subject": "a hot cocoa mug with marshmallows", "headlineSubject": "a hot cocoa mug", "shortSubject": "a cocoa mug", "seoTitlePhrase": "a Hot Cocoa Mug with Marshmallows", "lessonTitle": "Let’s draw a hot cocoa mug", "description": "Learn how to draw a hot cocoa mug with two marshmallows, curling steam, bold marker outlines and coral fill.", "intro": "Shape one rounded mug, add its handle and cocoa, float two marshmallows on top, then draw steam and fill with warm marker strokes. Practice ellipses and clean overlaps.", "time": 15, "difficulty": "Easy", "accent": "#ed6654", "finished": "cartoon-hot-cocoa-mug-with-marshmallows-finished-v1.jpg", "finishedAlt": "Handmade marker drawing of a coral hot cocoa mug with two cream marshmallows, brown cocoa and two steam curls", "materials": ["Drawing paper", "Black felt-tip marker", "Coral, brown and cream markers"], "materialNote": "Let the black contour dry before filling the cup; leave the marshmallows pale.", "tipLabel": "Marker tip", "steps": [{"name": "Cup Outline", "text": "Draw a wide rounded mug body with an open elliptical rim.", "tip": "Ghost the opening curve once, then draw it in a confident pass."}, {"name": "Handle And Base", "text": "Connect a C-shaped handle to the reserved right edge and add a short base curve.", "tip": "Keep the same anchors and compare the new stroke with the previous outline."}, {"name": "Cocoa Surface", "text": "Draw a shallow curved cocoa surface just below the rim, kept inside the mug.", "tip": "Keep the same anchors and compare the new stroke with the previous outline."}, {"name": "Two Marshmallows", "text": "Place exactly two small tilted marshmallow rectangles overlapping the cocoa surface.", "tip": "Keep the same anchors and compare the new stroke with the previous outline."}, {"name": "Steam Curls And Highlight", "text": "Add two short steam curls above the cup and a small shine dash on its left side.", "tip": "Keep the same anchors and compare the new stroke with the previous outline."}, {"name": "Color and shade the established drawing", "text": "Use thick black felt-tip marker and warm saturated marker fill on the existing shapes; leave all contours and details in place.", "tip": "Use short visible strokes and stop before the paper texture disappears.", "image": true}]},
    {"slug": "cartoon-cut-diamond", "day": "197", "date": "Wednesday, December 9", "isoDate": "2026-12-09", "subject": "a cut diamond", "headlineSubject": "a diamond", "shortSubject": "a diamond", "seoTitlePhrase": "a Cut Diamond", "lessonTitle": "Let’s draw a diamond", "description": "Learn how to draw a cut diamond in four steps. Make a gem sparkle with three marker colors.", "intro": "Make a gem sparkle with three marker colors. Two narrow triangles catch the light beside a much darker center.", "time": 10, "difficulty": "Easy", "accent": "#db4356", "finished": "cartoon-cut-diamond-finished-v1.jpg", "finishedAlt": "Pink diamond with lilac side facets, a magenta center and a white gleam", "materials": ["White paper", "Black marker", "Pink, magenta and lilac markers"], "materialNote": "Plan the white glint before coloring. A fine pink tip helps you work around it.", "tipLabel": "Marker tip", "steps": [{"name": "Cut the corners", "text": "Draw a flat top. Angle each end down and outward a short distance. From these two shoulders, pull long lines down to a single point.", "tip": "Set the tip directly below the middle of the flat top."}, {"name": "Connect the shoulders", "text": "Draw a straight line between the two widest corners. This leaves a shallow cap above a deep triangle.", "tip": "Keep your eyes on the far corner as your hand moves across."}, {"name": "Split the triangle", "text": "Start a quarter of the way across the bar and draw to the bottom point. Repeat from a quarter of the way in from the other side.", "tip": "Aim both strokes at the same tip so the two side wedges match."}, {"name": "Save a flash of white", "text": "Fill the cap pink, leaving a curved white dash and a dot near the upper left. Add lilac to both side wedges and magenta in the middle.", "tip": "Use the fine tip first at the bottom point where all three colors meet.", "image": true}]},
    {"slug": "cartoon-igloo", "day": "196", "date": "Tuesday, December 8", "isoDate": "2026-12-08", "subject": "a cartoon igloo", "headlineSubject": "an igloo", "shortSubject": "an igloo", "seoTitlePhrase": "a Cartoon Igloo", "lessonTitle": "Let’s draw an igloo", "description": "Learn how to draw a cartoon igloo in four steps. Build an igloo from a dome and two arches.", "intro": "Build an igloo from a dome and two arches. A small shift in each row of seams makes the ice blocks fit together.", "time": 10, "difficulty": "Easy", "accent": "#db4356", "finished": "cartoon-igloo-finished-v1.jpg", "finishedAlt": "Aqua igloo with staggered block seams, a blue arch and a dark tunnel", "materials": ["White paper", "Black marker", "Aqua, blue and navy markers"], "materialNote": "Use a broad aqua tip for the roof and a fine blue tip for the narrow arch.", "tipLabel": "Marker tip", "steps": [{"name": "Round the roof", "text": "Draw a long level line. From one end, go straight up a little, then swing over the middle and back down to the other end.", "tip": "Make the dome a little taller than half its width."}, {"name": "Nest two arches", "text": "Stand an upside-down U on the middle of the base. Wrap a second, larger U around it, ending on the same line.", "tip": "Keep the gap even as you go around the top."}, {"name": "Stagger the joints", "text": "Draw a line across the dome just above the arches. Add a lower line on each side that stops at the doorway. Divide each side of each row with one short upright stroke.", "tip": "Shift the bottom joints toward the outside so they miss the ones above."}, {"name": "Cool the ice", "text": "Fill the roof and blocks with aqua. Use bright blue between the arches and navy inside. Slip a flat blue oval beneath the base.", "tip": "Save the darkest marker for the tunnel so the entrance looks deep.", "image": true}]},
    {"slug": "cartoon-ravioli", "day": "195", "date": "Monday, December 7", "isoDate": "2026-12-07", "subject": "a smiling ravioli", "headlineSubject": "a ravioli", "shortSubject": "a ravioli", "seoTitlePhrase": "a Smiling Ravioli", "lessonTitle": "Let’s draw a ravioli", "description": "Learn how to draw a smiling ravioli in four steps. Draw a ruffled pasta edge with a row of little waves.", "intro": "Draw a ruffled pasta edge with a row of little waves. A round pocket in the middle gives your ravioli a place to smile.", "time": 10, "difficulty": "Easy", "accent": "#db4356", "finished": "cartoon-ravioli-finished-v1.jpg", "finishedAlt": "Yellow ravioli with a scalloped edge, a round smiling center, pink cheeks and an orange lower edge", "materials": ["Smooth paper", "Black marker", "Yellow, orange and pink markers"], "materialNote": "Let the black lines dry before you bring yellow up to the edges.", "tipLabel": "Marker tip", "steps": [{"name": "Crimp the edges", "text": "Draw five connected humps across the top. Turn the last one around the corner and continue down, across and back up to close a square.", "tip": "Rotate your paper at each corner to keep the same rhythm."}, {"name": "Make room for filling", "text": "Draw a circle inside the square. Leave a narrow strip of pasta between the circle and the dips in the outline.", "tip": "Check the gap at the top, bottom and both sides before closing the circle."}, {"name": "Give it a grin", "text": "Place two black dots level with each other near the middle of the circle. Add a short U just below them.", "tip": "Make the smile about half the distance between the eyes."}, {"name": "Toast the bottom edge", "text": "Color the pasta yellow. Trace an orange band inside the bottom waves, then add a pink oval below each eye and slightly to the outside.", "tip": "Use the broad side of the marker for the yellow and the tip for each scallop.", "image": true}]},
  {"slug": "cartoon-folding-paper-fan", "day": "180", "date": "Sunday, November 22", "isoDate": "2026-11-22", "subject": "a folding paper fan", "headlineSubject": "a folding paper fan", "shortSubject": "a paper fan", "seoTitlePhrase": "a Folding Paper Fan", "lessonTitle": "Let’s draw a folding paper fan", "description": "Learn how to draw a folding paper fan with radiating ribs, scalloped trim and bright marker color.", "intro": "Shape one bold fan, divide it into sections, add scalloped trim and a flutter, then color the established wedges with textured markers.", "time": 15, "difficulty": "Easy", "accent": "#eb7969", "finished": "cartoon-folding-paper-fan-finished-v1.jpg", "finishedAlt": "Handmade marker drawing of a folding paper fan with black pivot and handle, three inner ribs, scalloped trim, two dots, two motion ticks and coral yellow teal fill", "materials": ["Drawing paper", "Black felt-tip marker", "Coral, yellow and teal markers"], "materialNote": "Ink the stable outer fan and ribs first; let black outlines dry before filling the wedges with visible marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Shape the fan", "text": "Draw a broad curved fan leaf with two sides meeting a round pivot and a short handle below.", "tip": "Set the pivot below the leaf so the handle has room."}, {"name": "Divide the leaf", "text": "From the pivot, draw three straight inner ribs to the curved upper rim.", "tip": "Space three inner ribs around the center one."}, {"name": "Add the trim", "text": "Draw a scalloped decorative arc just inside the existing upper rim.", "tip": "Keep the outer rim untouched."}, {"name": "Place two dots", "text": "Add one small black dot in each lower outside wedge.", "tip": "Keep both dots inside the lower wedges."}, {"name": "Show a flutter", "text": "Draw two short motion ticks outside the fan’s upper-left edge.", "tip": "Leave a paper gap beside the ticks."}, {"name": "Color the fan", "text": "Fill the existing fan sections with alternating coral, yellow and teal marker strokes, preserving the black ribs, dots and motion ticks.", "tip": "Let marker texture show; preserve the black lines.", "image": true}]},
  {"slug": "cartoon-domino-tile-with-pips", "day": "179", "date": "Saturday, November 21", "isoDate": "2026-11-21", "subject": "a cartoon domino tile", "headlineSubject": "a domino tile", "shortSubject": "a domino", "seoTitlePhrase": "a Cartoon Domino Tile", "lessonTitle": "Let’s draw a domino tile", "description": "Learn how to draw a colorful two-and-four domino tile with six black pips, thick felt-tip outlines and textured marker fill.", "intro": "Tilt one rounded tile, divide it into two halves, place two pips above four, then add motion ticks and color. This fast marker lesson practices repeated dots and a clean split shape.", "time": 15, "difficulty": "Easy", "accent": "#27bbb2", "finished": "cartoon-domino-tile-with-pips-finished-v1.jpg", "finishedAlt": "Handmade teal and coral domino tile with two black pips on top, four below, a bold black divider and two motion ticks", "materials": ["Drawing paper", "Black felt-tip marker", "Teal marker", "Coral marker"], "materialNote": "Ink the tile and six pips first; let them dry before filling each half with visible marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Tile Outline", "text": "Draw a tall rounded rectangle tipped slightly to the right, with a single black marker contour.", "tip": "Keep the rounded tile on one gentle tilt."}, {"name": "Center Divider", "text": "Draw one short horizontal divider across the middle of the established tile.", "tip": "Place the divider halfway down the tilted tile."}, {"name": "Two Upper Pips", "text": "Add two bold round pips on a diagonal inside the upper half.", "tip": "Count exactly two pips above the divider."}, {"name": "Four Lower Pips", "text": "Add four round pips in the lower half, one near each corner.", "tip": "Count exactly four pips below the divider."}, {"name": "Two Motion Ticks", "text": "Draw two short curved motion ticks outside the upper-left tile edge, leaving a white gap.", "tip": "Leave a sliver of paper between the ticks and tile."}, {"name": "Color the domino", "text": "Fill the top half with teal marker and the lower half coral, preserving two upper and four lower black pips and the two motion ticks.", "tip": "Keep the six pips black and let the marker streaks show.", "image": true}]},
  {"slug": "cartoon-caterpillar-on-leaf", "day": "178", "date": "Friday, November 20", "isoDate": "2026-11-20", "subject": "a cartoon caterpillar on a leaf", "headlineSubject": "a caterpillar on a leaf", "shortSubject": "a caterpillar", "seoTitlePhrase": "a Cartoon Caterpillar on a Leaf", "lessonTitle": "Let’s draw a caterpillar", "description": "Learn how to draw a cheerful six-segment caterpillar on a pointed green leaf with bold felt-tip outlines and bright marker color.", "intro": "Start with a smiling head, connect six round body segments, then add legs and a leaf before coloring. This quick marker lesson practices repeated shapes and clean attachments.", "time": 20, "difficulty": "Easy", "accent": "#e66b55", "finished": "cartoon-caterpillar-on-leaf-finished-v1.jpg", "finishedAlt": "Handmade coral and yellow felt-tip caterpillar with round head, two antennae, six body segments and six legs above a bright green pointed leaf", "materials": ["Drawing paper", "Black felt-tip marker", "Coral, yellow and green markers"], "materialNote": "Draw the complete black contours first. Let the ink dry, then color with short visible marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Head And Antennae", "text": "Draw one round head at left and attach two short curved antennae at its top.", "tip": "Leave room to the right for six body circles."}, {"name": "Three Front Body Segments", "text": "From the head edge, attach three round body segments in a rising curve to the right.", "tip": "Touch each circle to its neighbor without changing the head."}, {"name": "Three Rear Body Segments", "text": "Continue the same curve with three more round segments, each touching its neighbor.", "tip": "Count six body circles beyond the head."}, {"name": "Face And Six Feet", "text": "Place two eyes and a smile inside the head, then add six tiny feet beneath the body.", "tip": "Put one short leg beneath each body circle."}, {"name": "Leaf And Center Vein", "text": "Draw a broad pointed leaf under the feet, with one center vein and two side veins.", "tip": "Keep the leaf wide enough beneath all six legs."}, {"name": "Color the caterpillar", "text": "Color the established body segments alternating coral and yellow, the head coral, and the leaf bright green.", "tip": "Let paper texture show through the marker fills.", "image": true}]},
  {"slug": "cartoon-parachute-with-striped-canopy", "day": "177", "date": "Tuesday, November 17", "isoDate": "2026-11-17", "subject": "a cartoon parachute", "headlineSubject": "a parachute", "shortSubject": "a parachute", "seoTitlePhrase": "a Cartoon Parachute", "lessonTitle": "Let’s draw a parachute", "description": "Learn how to draw a cartoon parachute with a striped canopy, four cords, a hanging basket and bright marker color.", "intro": "Build a broad parachute canopy, divide its four stripes, then connect the cords and basket before adding cheerful marker color.", "time": 20, "difficulty": "Easy", "accent": "#ef7565", "finished": "cartoon-parachute-with-striped-canopy-finished-v1.jpg", "finishedAlt": "Handmade marker doodle of a four-color parachute with a scalloped canopy, four black cords, small brown basket and two motion dashes", "materials": ["Drawing paper", "Black felt-tip marker", "Coral, yellow, teal, blue and brown markers"], "materialNote": "Outline the full parachute before filling established shapes with visible marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Draw the canopy", "text": "Draw one wide dome with a three-scallop lower edge.", "tip": "Keep the dome wide enough for four color sectors."}, {"name": "Divide the stripes", "text": "From the canopy apex, draw three curved division lines down to the scallops, making four color sectors.", "tip": "Aim all three seams at the same top point."}, {"name": "Drop the cords", "text": "From the four lower canopy points, pull four cords toward a single point centered above the future basket.", "tip": "Count four separate cords before drawing the basket."}, {"name": "Hang the basket", "text": "Draw a small rectangular basket directly under the cord junction, then add two horizontal weave bars.", "tip": "Keep the basket small so the canopy remains the focus."}, {"name": "Suggest a float", "text": "Place two short motion dashes beside the canopy without moving any other part.", "tip": "Place both dashes outside the canopy."}, {"name": "Color the canopy", "text": "Color the established canopy stripes coral, yellow, teal and blue; add brown to the basket without changing outlines.", "tip": "Let paper flecks show through the marker fills.", "image": true}]},
  {"slug": "cartoon-party-hat-with-pom-pom", "day": "176", "date": "Monday, November 16", "isoDate": "2026-11-16", "subject": "a cartoon party hat", "headlineSubject": "a party hat", "shortSubject": "a party hat", "seoTitlePhrase": "a Cartoon Party Hat", "lessonTitle": "Let’s draw a party hat", "description": "Learn how to draw a cartoon party hat with a fluffy pom-pom, three confetti dots, curved brim and elastic cord in bright marker.", "intro": "Shape one playful hat cone, attach the pom-pom, then place three large confetti dots before adding streaky marker color. This easy lesson practices clean repeated marks.", "time": 20, "difficulty": "Easy", "accent": "#ed7568", "finished": "cartoon-party-hat-with-pom-pom-finished-v1.jpg", "finishedAlt": "Handmade felt-tip marker drawing of a coral party hat with orange pom-pom, teal curved brim, three yellow circles and black elastic loop", "materials": ["Drawing paper", "Black felt-tip marker", "Coral, teal, orange and yellow markers"], "materialNote": "Outline the full hat in black before filling the established shapes with streaky marker strokes.", "tipLabel": "Marker tip", "steps": [{"name": "Shape the hat cone", "text": "Draw two slightly bowed sides meeting at a top point; join their lower ends with a shallow curved brim.", "tip": "Ghost both slopes in the air first, then make each in one confident stroke."}, {"name": "Attach the pom-pom", "text": "At the top point, add one small scalloped pom-pom, joined directly to the cone.", "tip": "Let the pom-pom overlap only the top point."}, {"name": "Wrap the brim band", "text": "Echo the bottom curve with one line above it, making a narrow band across the cone.", "tip": "Follow the lower brim curve rather than drawing a straight band."}, {"name": "Place three dots", "text": "Place three small open circles across the cone face, spaced apart from the band.", "tip": "Count one upper dot and two lower dots."}, {"name": "Loop the elastic", "text": "From the left and right brim ends, draw one loose U-shaped elastic loop below the hat.", "tip": "Join the cord to both brim ends, leaving air below the hat."}, {"name": "Color the party hat", "text": "Fill the established cone coral, the band teal, three circles yellow and pom-pom orange; strengthen outlines without adding shapes.", "tip": "Leave tiny paper flecks in each fill for felt-tip texture.", "image": true}]},
  {"slug":"cartoon-bubble-wand-with-bubbles","day":"175","date":"Sunday, November 15","isoDate":"2026-11-15","subject":"a cartoon bubble wand with bubbles","headlineSubject":"a bubble wand","shortSubject":"a bubble wand","seoTitlePhrase":"a Bubble Wand with Bubbles","lessonTitle":"Let's draw a bubble wand","description":"Learn how to draw a cartoon bubble wand with a tilted oval ring, long handle, three floating bubbles, shines and streaky marker color.","intro":"Draw the tilted ring and handle, float three bubbles above it, then add shines and bright marker arcs. This easy 20-minute doodle practices bold felt-tip outlines and countable circles.","time":20,"difficulty":"Easy","accent":"#e95c9e","finished":"cartoon-bubble-wand-with-bubbles-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker doodle of a tilted bubble wand with magenta handle and exactly three separate cyan, yellow and pink striped bubbles with white shines","materials":["Drawing paper","Black felt-tip marker","Cyan marker","Yellow marker","Pink marker"],"materialNote":"Draw outlines in black first. Use light, streaky cyan, yellow and pink strokes inside the bubbles, leaving white shines.","tipLabel":"Marker tip","steps":[{"name":"Draw the wand ring","text":"Draw a tilted double-outline oval ring, then extend a short neck from its lower right edge.","tip":"Leave the ring center white."},{"name":"Attach the handle","text":"From the short neck, pull two parallel lines down-right and close their ends with a rounded cap.","tip":"Keep the handle narrow and on one diagonal."},{"name":"Float a big bubble","text":"Draw a large nearly round bubble just above and left of the wand ring, leaving a clear gap.","tip":"Leave air between the first bubble and ring."},{"name":"Add two little bubbles","text":"Add exactly two smaller round bubbles above the ring at different heights, keeping them separate from the large bubble.","tip":"Count three bubbles before drawing shines."},{"name":"Mark the shines","text":"Place one short curved shine inside each bubble near its upper-left edge.","tip":"Curve the shines along the bubble rims."},{"name":"Color the bubbles","text":"Thicken the keeper outlines, fill the handle magenta, and add light cyan, yellow and pink marker arcs inside the established three bubbles, leaving each shine pale.","tip":"Let the marker streaks show; leave the shine shapes white.","image":true}]},
  {"slug":"cartoon-mitten-with-cuff","day":"173","date":"Friday, November 13","isoDate":"2026-11-13","subject":"a cartoon mitten with a cuff","headlineSubject":"a mitten","shortSubject":"a cartoon mitten","seoTitlePhrase":"a Cartoon Mitten with a Cuff","lessonTitle":"Let's draw a cartoon mitten","description":"Learn how to draw a cartoon mitten with a rounded palm, attached thumb, striped cuff, three stitches and red marker color.","intro":"Build one rounded palm, attach a thumb through a reserved gap, then add a cuff, simple divider and three stitches. This 15-minute felt-tip lesson practices connected curves and bright textured fill.","time":15,"difficulty":"Easy","accent":"#db5550","finished":"cartoon-mitten-with-cuff-finished-v1.jpg","finishedAlt":"Handmade red marker cartoon mitten with left thumb, black rounded outline, three palm stitches, and two teal cuff bands","materials":["Drawing paper","Black felt-tip marker","Red marker","Teal marker"],"materialNote":"Draw the black outlines first and let them dry. Fill the palm and cuff with short visible marker strokes.","tipLabel":"Marker tip","steps":[{"name":"Shape the palm","text":"Draw the rounded fingertip arch and right palm edge; stop the short left edge at the future thumb join, leaving the wrist open.","tip":"Leave the left side and wrist open for attachments."},{"name":"Attach the thumb","text":"From the open left endpoint, loop the thumb outward and back down toward the wrist, leaving both wrist ends open.","tip":"Follow the open endpoint instead of crossing the palm edge."},{"name":"Add the cuff","text":"Across the open wrist, add a wide rectangular cuff joined to both lower palm ends.","tip":"Connect the cuff to both wrist ends."},{"name":"Stripe the cuff","text":"Draw one horizontal line through the cuff, making two parallel cuff bands.","tip":"One divider gives the cuff two bands."},{"name":"Mark three stitches","text":"Place exactly three short dash stitches in a shallow curve across the palm.","tip":"Count exactly three stitches."},{"name":"Color the mitten","text":"Fill the established palm red and both cuff bands teal with textured marker strokes; keep the three stitches visible.","tip":"Let white paper grain show through the marker strokes.","image":true}]},
  {"slug":"cartoon-juice-box-with-bendy-straw","day":"172","date":"Thursday, November 12","isoDate":"2026-11-12","subject":"a juice box with a bendy straw","headlineSubject":"a juice box","shortSubject":"a juice box","seoTitlePhrase":"a Juice Box with a Bendy Straw","lessonTitle":"Let's draw a juice box","description":"Learn how to draw a juice box with a folded top, bendy straw, orange-slice mark, and bright marker fills.","intro":"Build a little carton with a folded top, attach a striped bendy straw, then center a six-wedge orange slice on the front. This 15-minute marker lesson practices simple box perspective, bold outlines, and clean color placement.","time":15,"difficulty":"Easy","accent":"#ef7f36","finished":"cartoon-juice-box-with-bendy-straw-finished-v1.jpg","finishedAlt":"Handmade marker drawing of a small orange juice box with low folded roof, teal right side, coral bendy striped straw, yellow six-wedge orange slice and green leaf on the front","materials":["Drawing paper","Black felt-tip marker","Orange, yellow, teal, coral and green markers"],"materialNote":"Outline the entire carton and fruit with black felt-tip first. Fill the established regions with short marker strokes so the paper grain remains visible.","tipLabel":"Marker tip","steps":[{"name":"Shape the carton front","text":"Draw a tall rounded carton front, then lift its top corners into a low trapezoid roof with a short flat crest.","tip":"Keep the front broad enough for the fruit mark."},{"name":"Give it a side","text":"From the upper-right and lower-right corners, draw short diagonals and join them with a vertical side edge.","tip":"Make the side face narrower than the front."},{"name":"Mark the top folds","text":"On the roof, draw a short slanted seam near the left corner and one small oval straw port near the center.","tip":"Leave room above the port for the straw."},{"name":"Bend the straw","text":"From the oval port, draw one thick straw upward, bend it right, and finish its short open tip. Add short stripe marks along the bend and a short right roof seam.","tip":"Keep the straw tip short and open."},{"name":"Mark the fruit","text":"On the carton front, draw one orange-slice circle with six radial wedge lines from its center; attach one small pointed leaf above its right rim.","tip":"Count six wedges before coloring."},{"name":"Color the carton","text":"Fill the front and top warm orange, the side panel teal, the straw coral, and the six-wedge slice yellow. Color the leaf green while keeping every black contour visible.","tip":"Let faint paper flecks show through the marker.","image":true}]},
  {"slug":"cartoon-chili-pepper-with-heat-lines","day":"170","date":"Tuesday, November 10","isoDate":"2026-11-10","subject":"a cartoon chili pepper with heat lines","headlineSubject":"a cartoon chili pepper","shortSubject":"a chili pepper","seoTitlePhrase":"a Cartoon Chili Pepper with Heat Lines","lessonTitle":"Let's draw a cartoon chili pepper","description":"Learn how to draw a cartoon chili pepper with a curved body, lobed cap, three heat lines and bold red marker color.","intro":"Curve one pepper body toward a pointed tip, attach its cap and stem, then give it a long ridge and three comic heat waves. This 15-minute marker drawing practices a confident organic contour and streaky color.","time":15,"difficulty":"Easy","accent":"#df5448","finished":"cartoon-chili-pepper-with-heat-lines-finished-v1.jpg","finishedAlt":"Handmade black felt-tip and streaky red marker drawing of one curved chili pepper with a green three-lobed cap, curved stem, inner ridge, two black shine marks and three heat waves to the right","materials":["White drawing paper","Black felt-tip marker","Red and green markers"],"materialNote":"Draw the complete pepper, cap, ridge, shine marks and three heat waves in black first. Let the ink dry before adding red and green marker so the black marks remain visible.","tipLabel":"Marker tip","steps":[{"name":"Shape the curved pepper","text":"With black felt tip, draw one long tapering chili body that curves down to the left. Leave a narrow gap at the thick upper end for the cap.","tip":"Leave the top gap for the cap."},{"name":"Attach the cap and stem","text":"Close the upper gap with a small three-lobed cap, then grow one short curved stem from its center.","tip":"Connect the stem to the cap, not the body side."},{"name":"Draw the inner ridge","text":"Inside the right side of the pepper, draw one slender curved ridge that follows the outer bend without touching the tip.","tip":"Keep the ridge separate from the tip."},{"name":"Add three heat waves","text":"To the right of the pepper, draw three separate short wavy heat lines from top to bottom. Leave white space between them and the pepper.","tip":"Count three separate heat waves."},{"name":"Leave two shine marks","text":"Inside the pepper body, draw one short curved shine mark above the middle and another below it. Keep both separate from the inner ridge.","tip":"Keep both shine curves inside the body."},{"name":"Color the hot pepper","text":"Let the ink dry. Fill the existing pepper body vivid red and its cap and stem grassy green with broad streaky marker strokes. Keep both black shine curves and the three heat waves visible.","tip":"Color around the black marks rather than covering them.","image":true}]},
  {"slug":"comic-megaphone-with-sound-bursts","day":"169","date":"Monday, November 9","isoDate":"2026-11-09","subject":"a comic megaphone with sound bursts","headlineSubject":"a comic megaphone","shortSubject":"a comic megaphone","seoTitlePhrase":"a Comic Megaphone with Sound Bursts","lessonTitle":"Let's draw a comic megaphone","description":"Learn how to draw a comic megaphone with a flared cone, oval mouth, connected grip, three sound rays and streaky orange marker color.","intro":"Point one bold megaphone to the right, attach its grip, then send out three separate comic sound rays. This 15-minute marker drawing practices connected outlines, intentional open space, and confident color fills; change the colors to make your own announcement.","time":15,"difficulty":"Intermediate","accent":"#ed7438","finished":"comic-megaphone-with-sound-bursts-finished-v1.jpg","finishedAlt":"Handmade black felt-tip doodle of a right-facing orange comic megaphone with a yellow curved band, dark oval mouth, teal grip, small trigger, exactly three coral sound rays and two lower motion dashes","materials":["Drawing paper","Black felt-tip marker","Orange, yellow, teal and coral markers"],"materialNote":"Ink the cone, open mouth, cap, handle, trigger, three rays, band and two dashes first. Let the black dry, then pull streaky color lengthwise along the cone and darken the mouth interior.","tipLabel":"Marker tip","steps":[{"name":"Aim the cone","text":"Start with a short vertical back edge on the left. Pull two black marker lines outward toward the right, one up and one down, stopping before they meet so the front stays open.","tip":"Ghost each long sloping stroke in the air twice, then pull it confidently from back to front."},{"name":"Open the speaker mouth","text":"Join the wide right ends with one tall oval mouth outline. At the narrow left, add one rounded cap attached to the short back edge.","tip":"Rotate the paper to draw the tall oval smoothly; keep the opening white for now."},{"name":"Attach the grip","text":"From the cone’s lower left half, drop a short handle, turn across its base, and return to the body. Put one small trigger tick just ahead of the grip.","tip":"Trace the handle connection with your finger to check that neither side floats."},{"name":"Send out the sound","text":"Outside the open mouth, draw three separate tapered strokes: one up-right, one straight right, and one down-right. Leave white gaps between them.","tip":"Count the three rays before you ink; their open spacing makes them readable at thumbnail size."},{"name":"Band the cone","text":"Curve one broad stripe across the cone body, following its taper. Add two short motion dashes below the handle without crossing the grip.","tip":"Leave a little white paper between the band edges so its yellow fill stays bright."},{"name":"Fill the comic colors","text":"Fill the existing cone warm orange, the center band yellow, the grip teal and the three sound rays coral. Darken the hollow mouth interior black and let marker streaks follow the cone length.","tip":"Let black outlines dry first; pull orange strokes from the narrow back toward the wide mouth so the texture follows the form.","image":true}]},
  {"slug":"cartoon-traffic-light-with-three-signals","day":"168","date":"Sunday, November 8","isoDate":"2026-11-08","subject":"a cartoon traffic light with three signals","headlineSubject":"a cartoon traffic light","shortSubject":"a traffic light","seoTitlePhrase":"a Cartoon Traffic Light with Three Signals","lessonTitle":"Let's draw a cartoon traffic light","description":"Learn how to draw a cartoon traffic light with three stacked signals, curved visors, a simple stand and bold textured marker color.","intro":"Outline a tall signal box, stack three circles and give each one a short visor. Add a simple stand before filling red, amber and green. This 15-minute marker doodle practices repeated shapes and clean color placement.","time":15,"difficulty":"Easy","accent":"#e5a83c","finished":"cartoon-traffic-light-with-three-signals-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of a tall cartoon traffic light with three stacked red, amber and green circles, three curved visors, charcoal housing, teal pole, two lower screw dots and three ground strokes","materials":["White drawing paper","Black felt-tip marker","Red, amber, green, charcoal and teal markers"],"materialNote":"Ink the housing, three lights, three visors, pole, base, screws and ground first. Let the black dry before filling each established shape with broad visible marker strokes.","tipLabel":"Marker tip","steps":[{"name":"Outline the signal box","text":"With a black felt tip, draw one tall rounded rectangle with softly uneven corners. Leave the inside open for three stacked lights.","tip":"Leave enough vertical room for three circles."},{"name":"Stack three lights","text":"Inside the housing, draw three separate circles from top to bottom. Keep them similar in size and evenly spaced, with the lowest circle clear of the bottom edge.","tip":"Count three separate circles before drawing any visors."},{"name":"Cap each lamp","text":"Above each circle, add one short curved visor that follows the circle edge. Count exactly three visors, one per lamp.","tip":"Make each visor shallow so the light remains open."},{"name":"Stand it upright","text":"From the center of the housing bottom, draw a short narrow pole. Attach a small flat base at the pole’s lower end.","tip":"Center the pole under the signal box."},{"name":"Dot the box and ground","text":"Put one tiny screw dot at each lower corner of the housing, then draw three separate short ground strokes beneath the base.","tip":"Keep the screw dots tiny and count three separate ground strokes."},{"name":"Fill the signals","text":"Let the black outline dry. Fill the top circle red, middle amber and bottom green with streaky marker strokes, leaving tiny white paper glints. Shade the existing box charcoal and the pole deep teal.","tip":"Leave paper-white streaks in the marker fills.","image":true}]},
  {"slug":"cartoon-snow-globe-with-tiny-pine","day":"165","date":"Thursday, November 5","isoDate":"2026-11-05","subject":"a snow globe with a tiny pine","headlineSubject":"a snow globe","shortSubject":"a snow globe","seoTitlePhrase":"a Snow Globe with a Tiny Pine","lessonTitle":"Let's draw a snow globe","description":"Learn how to draw a snow globe with a tiny pine, three snowflakes, a striped pedestal and bright textured marker fills.","intro":"Build a round glass globe and simple pedestal, then place one little pine and three flakes inside. This 15-minute marker lesson practices nested shapes and bold color while keeping the snow white.","time":15,"difficulty":"Easy","accent":"#47b9b6","finished":"cartoon-snow-globe-with-tiny-pine-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of a round snow globe with one deep teal three-tier pine, three black asterisk snowflakes, white snow bank, coral striped pedestal and three short ground strokes","materials":["White drawing paper","Black felt-tip marker","Deep teal, coral and pale aqua markers"],"materialNote":"Ink the globe, pedestal, pine, snow bank, three flakes, stripe and ground first. Let the ink dry, then fill the existing shapes with broad marker strokes that leave visible paper grain.","tipLabel":"Marker tip","steps":[{"name":"Outline the glass globe","text":"With black felt tip, draw one broad near-round curve from the lower-left glass corner up and around to the lower-right corner. Join the two ends with a short straight bottom edge.","tip":"Keep the round top generous enough to hold one small tree and three flakes."},{"name":"Set the pedestal","text":"From the two ends of the globe's flat bottom, angle outward and down, then join the corners with a wider flat base. Keep the round glass outline in place.","tip":"Let the pedestal spread a little wider than the globe bottom so it looks stable."},{"name":"Plant a tiny pine","text":"Inside the globe, stack three pointed branch tiers from a small top point to a wider lower tier. Bring a short trunk down toward the glass bottom without touching the pedestal.","tip":"Leave open air around all three branch tiers so the tree reads at thumbnail size."},{"name":"Float the snow","text":"Curve one shallow snow bank behind the pine trunk. Around the upper branches, place exactly three small asterisk snowflakes, separated so each reads clearly.","tip":"Place one flake above the tree and one on each side; keep the bank behind the trunk."},{"name":"Stripe the base","text":"Run one thin horizontal stripe inside the pedestal, parallel to its bottom edge. Place three short separated ground strokes just under the base.","tip":"The single stripe and three ground strokes are enough detail before color."},{"name":"Color the winter globe","text":"Fill the existing pine deep teal, the established pedestal coral, and a pale aqua wash behind the tree. Leave the snow bank white and keep all three black snowflakes clear; reinforce only the existing contours and three ground strokes.","tip":"Pull marker strokes with the tree branches and leave small paper streaks in the aqua and coral.","image":true}]},
  {"slug":"cartoon-pencil-sharpener-with-curled-shaving","day":"164","date":"Wednesday, November 4","isoDate":"2026-11-04","subject":"a cartoon pencil sharpener with a curled shaving","headlineSubject":"a pencil sharpener","shortSubject":"a pencil sharpener","seoTitlePhrase":"a Pencil Sharpener with a Curled Shaving","lessonTitle":"Let's draw a pencil sharpener","description":"Learn how to draw a bright pencil sharpener with a slanted blade, one screw, a single curling shaving and streaky marker color.","intro":"Draw a compact sharpener and its curling wood shaving with bold felt-tip lines. This 15-minute lesson practices inset shapes, a single sweeping ribbon curve, and marker strokes that follow the form.","time":15,"difficulty":"Easy","accent":"#e9574f","finished":"cartoon-pencil-sharpener-with-curled-shaving-finished-v1.jpg","finishedAlt":"Handmade marker drawing of a bright red wedge-shaped pencil sharpener with a gray slanted blade plate, yellow slotted screw, dark oval pencil opening, one tan curled shaving, two black hatches and three broken ground-shadow strokes","materials":["White drawing paper","Black felt-tip marker","Red, cool gray, pale yellow, and tan markers"],"materialNote":"Outline the shell, blade, screw, opening, curl and hatches in black. Let the outlines dry, then use red, gray, yellow and tan markers with visible paper streaks.","tipLabel":"Marker tip","steps":[{"name":"Outline the sharpener","text":"With a black felt tip, draw the left rounded end, let the top rise slightly toward the right, and close a broad wedge-shaped front face with a flatter base. Leave clear paper above the left corner for the shaving.","tip":"Ghost the long top slope twice in the air, then pull it in one confident stroke."},{"name":"Inset the blade","text":"Inside the broad front face, pull two short parallel slanted lines and join their ends into a narrow blade plate. Keep a strip of shell visible all around it.","tip":"Keep a strip of red shell between the blade plate and outer edge."},{"name":"Set screw and opening","text":"Place one small round screw inside the blade plate. At the right end of the shell, draw one dark oval pencil opening without crossing the established outer contour.","tip":"Let the screw sit within the plate while the black opening stays at the right end."},{"name":"Curl one shaving","text":"From the open left upper edge, sweep a broad ribbon upward and left into one loose curl; return a second line beside it to show its width. Keep this single shaving away from the screw and pencil opening.","tip":"Rotate the page to make the curl in two flowing strokes, keeping one shaving only."},{"name":"Mark the body and ground","text":"Draw two short hatches near the lower front edge, then set three separated ground strokes just beneath the base. Let the black marker dry before filling the shell.","tip":"Count two short face hatches and three broken ground strokes."},{"name":"Color the sharpener and curl","text":"Fill the established shell bright red, the blade plate cool gray, the screw pale yellow, and the single shaving warm tan. Pull marker strokes along the shaving curve, leave a few paper streaks, and reinforce only the existing black edges and shadow.","tip":"Pull the tan marker along the curl so its streaks follow the shaving, then leave the black opening unfilled.","image":true}]},
  {"slug":"cartoon-milk-carton-with-striped-straw","day":"163","date":"Tuesday, November 3","isoDate":"2026-11-03","subject":"a cartoon milk carton with a striped straw","headlineSubject":"a milk carton","shortSubject":"a cartoon milk carton","seoTitlePhrase":"a Cartoon Milk Carton with a Striped Straw","lessonTitle":"Let's draw a milk carton","description":"Learn how to draw a cartoon milk carton with a bent striped straw, a winking face, four tooth sections, two cow patches and bright marker color.","intro":"Build one simple carton front, leave a gap in its pitched roof for the straw, then give it a cheeky wink and two cow patches. This 18-minute marker lesson practices clean overlaps and bright streaky fills.","time":18,"difficulty":"Easy","accent":"#65c9c5","finished":"cartoon-milk-carton-with-striped-straw-finished-v1.jpg","finishedAlt":"Handmade black felt-tip cartoon milk carton with pale aqua front, coral pitched roof, bent yellow striped straw, large left eye, right wink, four white teeth, two deep navy cow patches and broken ground shadow","materials":["Drawing paper","Black felt-tip marker","Pale aqua, coral, yellow and deep navy markers"],"materialNote":"Ink the carton, reserved roof gap, striped straw, winking face, four tooth sections, two patches and shadow first. Let the black dry before filling the existing shapes with visible marker strokes.","tipLabel":"Marker tip","steps":[{"name":"Draw the carton body","text":"With black felt tip, draw a tall upright rectangle near the center. Make its side lines slightly handmade and close both the top and base; the roof will sit above this front panel.","tip":"Keep the front broad enough for the face and two lower patches."},{"name":"Fold the gable top","text":"From the left top corner, slope up to a short flat ridge. Descend toward the right top corner but leave a small break on the upper-right slope for the straw; continue the same slope after the break. Keep the body’s top edge visible below the roof.","tip":"Leave a visible gap in the right roof slope; the straw fills it in the next step."},{"name":"Bend the straw","text":"Join two parallel straw edges to the reserved break in the upper-right roof slope. Raise them, bend both toward the right, and close the tip. Divide the bent tube with short diagonal stripe marks; keep all earlier roof segments.","tip":"Touch both straw edges to the reserved roof gap without drawing over earlier lines."},{"name":"Give the carton a cheeky face","text":"On the upper front panel, draw one open oval eye on the left and one thick curved wink on the right. Below them, draw a tilted open grin and divide its white interior into four tooth sections with three short black bars.","tip":"Count four white tooth sections between three dark separators."},{"name":"Add patches and a shadow","text":"In the lower half of the front panel, draw two separate uneven cow patches without touching the grin. Sketch one short broken ground shadow just under the base.","tip":"Place one larger left patch and one smaller right patch before adding the broken shadow."},{"name":"Color the cheeky carton","text":"After the black outlines dry, fill the established front panel with streaky pale aqua, the roof with coral and the bent straw yellow. Fill both cow patches deep navy; keep the oval eye and four tooth sections white and preserve the wink and ground shadow.","tip":"Pull broad marker strokes inside each established area and keep the eye and four teeth white.","image":true}]},
  {"slug":"cartoon-tambourine-with-three-jingles","day":"162","date":"Monday, November 2","isoDate":"2026-11-02","subject":"a cartoon tambourine with three jingles","headlineSubject":"a tambourine","shortSubject":"a tambourine","seoTitlePhrase":"a Cartoon Tambourine","lessonTitle":"Let's draw a tambourine","description":"Learn how to draw a cartoon tambourine with a wide frame, three metal jingles, two shake arcs and bright textured marker color.","intro":"Build the outer ring and drumhead first, then place exactly three jingles around the frame. This 20-minute marker lesson practices nested shapes and an easy sense of sound and motion.","time":20,"difficulty":"Easy","accent":"#ec7667","finished":"cartoon-tambourine-with-three-jingles-finished-v1.jpg","finishedAlt":"Handmade black felt-tip cartoon tambourine with a coral frame, pale yellow drumhead, three teal jingle slots with black inner curves, three head hatches and two right-side motion arcs","materials":["Drawing paper","Black felt-tip marker","Coral, pale yellow and teal markers"],"materialNote":"Ink the two rings, three slots, three inner curves, two motion arcs and three head hatches first. Let the black ink dry, then use broad marker strokes that leave visible paper grain.","tipLabel":"Marker tip","steps":[{"name":"Draw the tambourine frame","text":"In black felt tip, draw one broad round outline at the page center, keeping the ring a little handmade rather than compass-perfect.","tip":"Turn your paper as you work to make the big loop in one confident pass."},{"name":"Open the drumhead","text":"Draw a smaller circle inside the first, leaving a wide band all around for the metal jingles.","tip":"Keep the frame wide enough to fit a small slot at the bottom."},{"name":"Place three jingle slots","text":"Draw three small rounded slots in the frame band: one upper left, one upper right, and one at the bottom center. Keep all three separate from the inner circle.","tip":"Count the three openings before adding any metal curves."},{"name":"Mark the three jingles","text":"Inside each of the three slots, draw one small dark curved metal mark. Count three jingle centers before moving on.","tip":"Follow each slot’s long direction so the metal mark sits inside its outline."},{"name":"Show the shake and head","text":"Outside the right edge, add two short separate shake arcs. On the upper-left drumhead, draw three small diagonal hatches without crossing the inner rim.","tip":"Leave white paper between the shake arcs and the frame."},{"name":"Color the tambourine","text":"Fill the frame band with coral marker, the drumhead with pale yellow, and the three existing jingle slots with teal. Keep their dark centers, two shake arcs, and three head hatches crisp under the color.","tip":"Move the marker across each area in broad strokes and leave a little paper grain visible.","image":true}]},
  {"slug":"cartoon-cupcake-with-cherry","day":"161","date":"Sunday, November 1","isoDate":"2026-11-01","subject":"a cartoon cupcake with a cherry","headlineSubject":"a cartoon cupcake","shortSubject":"a cupcake with a cherry","seoTitlePhrase":"a Cartoon Cupcake with a Cherry","lessonTitle":"Let's draw a cartoon cupcake","description":"Learn how to draw a cartoon cupcake with scalloped frosting, a cherry, four wrapper pleats, five sprinkles and streaky marker color.","intro":"Start with the wrapper and frosting as two connected shapes, leaving a small opening for the cherry. Add the pleats and sprinkles, then color the established forms. This 15-minute marker lesson practices clean overlaps and bright felt-tip texture.","time":15,"difficulty":"Easy","accent":"#e94f8f","finished":"cartoon-cupcake-with-cherry-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one cupcake with raspberry pink scalloped frosting, a red cherry and bent stem, a teal wrapper with four black pleats, five black sprinkles and three broken ground marks","materials":["White drawing paper","Black felt-tip marker","Raspberry pink, bright red, and teal markers"],"materialNote":"Let the black outlines dry before filling the frosting pink, cherry red, and wrapper teal. Leave small white streaks of paper in each marker fill.","tipLabel":"Marker tip","steps":[{"name":"Shape the wrapper and frosting","text":"Draw a low tapered wrapper with a shallow curved rim. From both rim ends, curl uneven frosting scallops upward, stopping short of the top center to leave a round gap for the cherry.","tip":"Leave a round opening between the two frosting sides for the cherry."},{"name":"Top it with a cherry","text":"Fill the reserved top-center gap with a round cherry, joining its lower sides to the two frosting curves. Add one short bent stem above it; keep every earlier line.","tip":"Let the cherry bridge the open frosting gap without drawing through it."},{"name":"Fold the wrapper","text":"Inside the wrapper, pull four short pleat lines from the curved rim toward the flat bottom. Space them unevenly and keep them inside the outline.","tip":"Count four separate pleats across the wrapper."},{"name":"Sprinkle and ground","text":"Scatter five short separate sprinkle strokes over the frosting, avoiding the cherry. Beneath the wrapper, draw a short broken ground shadow.","tip":"Count five sprinkles before drawing the three ground marks."},{"name":"Color the cupcake","text":"Fill the established frosting with streaky raspberry pink, the cherry red, and the wrapper teal. Keep five black sprinkles and four black pleats visible inside the color.","tip":"Color inside the contours with broad strokes that leave a little white paper.","image":true}]},
  {"slug":"cartoon-skull-with-chipped-tooth","day":"160","date":"Saturday, October 31","isoDate":"2026-10-31","subject":"a cartoon skull with a chipped tooth","headlineSubject":"a cartoon skull","shortSubject":"a cartoon skull","seoTitlePhrase":"a Cartoon Skull with a Chipped Tooth","lessonTitle":"Let's draw a cartoon skull","description":"Learn how to draw a cartoon skull with asymmetric eye hollows, four front teeth, a chipped-tooth mark, temple crack and streaky ivory marker fill.","intro":"Start with a simple dome and attached jaw, then give the skull a crooked look with one round eye hollow and one slanted hollow. Four teeth, a tiny chip mark, and loose marker color make this 18-minute Halloween doodle easy to personalize.","time":18,"difficulty":"Intermediate","accent":"#a986d1","finished":"cartoon-skull-with-chipped-tooth-finished-v1.jpg","finishedAlt":"Handmade black felt-tip cartoon skull with one round and one slanted black eye hollow, black triangular nose, four front teeth with an internal chip mark on the rightmost tooth, a bent left temple crack, three hatches on each cheek, and streaky ivory and teal marker color","materials":["Drawing paper","Black felt-tip marker","Warm ivory and teal markers"],"materialNote":"Use black felt tip for the silhouette, sockets, nose and tooth separators. Let it dry before sweeping warm ivory over the bone area; add small teal accents beside the cheek hatches.","tipLabel":"Marker tip","steps":[{"name":"Dome the cranium","text":"Start at the lower left and sweep a broad, slightly uneven arc over the top to the lower right; leave both lower ends open for cheeks.","tip":"Ghost the dome in the air before pulling the broad marker arc."},{"name":"Connect cheeks and jaw","text":"Turn each open end inward into a rounded cheek, then pull both sides down to a short broad jaw and join the bottom edge.","tip":"The jaw closes at this step and stays fixed while you add internal details."},{"name":"Set the crooked expression","text":"Draw one generous oval eye hollow at left, a smaller slanted hollow at right, and a tiny inverted triangle nose between them.","tip":"Make the right hollow smaller and slanted for a crooked expression."},{"name":"Shape four teeth and the chip","text":"Inside the already closed jaw, divide the front row into four teeth with three short vertical separations. Put one little diagonal chip mark inside the upper corner of the rightmost tooth; leave the outer jaw line intact.","tip":"Count four teeth, then make the little diagonal chip mark inside the rightmost one."},{"name":"Crack the temple","text":"Draw one short bent crack from the upper left temple inward. Under each eye hollow, make three short diagonal cheek hatches, keeping the tooth chip clear.","tip":"Count three short hatches on each cheek; change their angle if you want your own expression."},{"name":"Color the cheeky skull","text":"Let the black marker dry, then pull warm ivory strokes across the established skull shape. Keep both eye hollows and the nose black; touch teal around the three hatch strokes on each cheek, and leave the four teeth mostly pale. Add no new contour.","tip":"Pull the ivory strokes in one direction and leave dry-paper gaps for a handmade marker texture.","image":true}]},
  {"slug":"cartoon-tombstone-with-ivy","day":"159","date":"Friday, October 30","isoDate":"2026-10-30","subject":"a tombstone with ivy","headlineSubject":"a tombstone","shortSubject":"a tombstone","seoTitlePhrase":"a Tombstone with Ivy","lessonTitle":"Let's draw a tombstone","description":"Learn how to draw a cartoon tombstone with an arched stone, three ivy leaves, a cracked crown and streaky marker color.","intro":"Arch one stone over a chunky base, curl a vine beside it, and add three leaves and two grass tufts before marker color. This 20-minute Halloween doodle practices attached shapes and expressive felt-tip texture.","time":20,"difficulty":"Easy","accent":"#9b80ba","finished":"cartoon-tombstone-with-ivy-finished-v1.jpg","finishedAlt":"Handmade marker drawing of a purple arched tombstone on a dark plinth with an upper-right crack, curling green ivy with three pointed leaves and two grass tufts","materials":["Drawing paper","Black felt-tip marker","Lavender and violet markers","Green marker"],"materialNote":"Outline the arch and base with black felt tip. Use a green marker for the vine and its three leaves, then streak lavender and violet across the stone and plinth.","tipLabel":"Marker tip","steps":[{"name":"Arch the stone","text":"Start at the lower left, rise into a broad arch, curve over the crown and descend to the lower right; leave the two lower ends open for the base.","tip":"Keep the arch slightly uneven and its lower ends open for the plinth."},{"name":"Set the base","text":"Draw a low rectangular base directly under the stone, letting it extend a little beyond each side. Add a narrow return edge on the right.","tip":"Let the plinth extend beyond both stone sides and give it a visible right end."},{"name":"Crack and curl","text":"Zigzag a short crack from the upper right crown inward. Curl one green vine up along the left edge, keeping it outside the stone face.","tip":"Keep the crack short and the green vine outside the stone face."},{"name":"Grow three leaves","text":"Add exactly three pointed green leaves along the existing vine, alternating their directions and keeping the stone face clear.","tip":"Count three leaves and alternate their tips along the same curling stem."},{"name":"Ground the stone","text":"Put one small grass tuft to the left of the plinth and one to its right, keeping the base outline clear.","tip":"One tuft on each side is enough; keep the stone face empty."},{"name":"Fill the spooky colors","text":"Fill the stone with streaky lavender marker and the plinth with deeper violet; keep the existing green ivy and grass visible, with a paper highlight open.","tip":"Leave a few paper streaks open so the marker still feels handmade.","image":true}]},
  {"slug":"cartoon-black-cat-with-arched-back","day":"158","date":"Thursday, October 29","isoDate":"2026-10-29","subject":"a black cat with an arched back","headlineSubject":"a black cat","shortSubject":"a black cat","seoTitlePhrase":"a Black Cat with an Arched Back","lessonTitle":"Let's draw a black cat","description":"Learn how to draw a cartoon black cat with an arched back, curled tail, four paws, amber eyes, toothy grin and thick marker fill.","intro":"Arch one playful cat body, attach a small head and four grounded paws, then curl the tail and give the face a toothy grin. Black felt-tip texture and amber eyes finish this lively 20-minute drawing.","time":20,"difficulty":"Easy","accent":"#f3a633","finished":"cartoon-black-cat-with-arched-back-finished-v1.jpg","finishedAlt":"Handmade black felt-tip marker drawing of a right-facing cartoon black cat with a high arched back, upright curled tail, four rounded paws, two amber slanted eyes, a two-tooth grin and three whiskers on each cheek","materials":["Drawing paper","Black felt-tip marker","Amber marker"],"materialNote":"Use the black marker for the arched contours, ears, four legs, tail, face and uneven body fill. Add amber to the two eyes while leaving the grin and left whiskers as paper highlights.","tipLabel":"Marker tip","steps":[{"name":"Arch the back","text":"Start near the left rump, sweep a high arch toward the right shoulder, and add a shallow belly curve below it. Leave the ends open for the head, legs and tail.","tip":"Keep the belly curve shallower than the back arch so the pose reads clearly."},{"name":"Attach the head","text":"At the right shoulder, round a small cheek and muzzle facing right. Raise two pointed ears from the head top and join the neck to the existing back.","tip":"Leave the left rump open for a tail and the lower edge open for four legs."},{"name":"Set down four paws","text":"Drop two short front legs under the head and two back legs under the rump; end each with a rounded paw and keep all four on one ground level.","tip":"Count two rear paws and two front paws before moving on."},{"name":"Curl the tail","text":"From the left rump, lift a thick tail upward and curve its tip left; return the inner edge to the same rump attachment without crossing the back.","tip":"Keep the tail tip inside the page and clear of the cat ears."},{"name":"Give the cat a grin","text":"Place two slanted almond eyes, a tiny triangle nose and a broad grin with two small teeth. Flick three whiskers from each cheek without moving the head.","tip":"Use slanted eyes and a toothy grin, not dot eyes and a U-smile."},{"name":"Fill the cat with marker","text":"Fill the established cat silhouette with uneven black marker strokes, leave slim paper highlights on the back and tail, and tint the existing eyes amber. Keep the grin and whiskers clear.","tip":"Let marker streaks show, and preserve both sets of whiskers as light or dark contrast.","image":true}]},
  {"slug":"cartoon-yo-yo-with-looping-string","day":"157","date":"Wednesday, October 28","isoDate":"2026-10-28","subject":"a cartoon yo-yo with a looping string","headlineSubject":"a cartoon yo-yo","shortSubject":"a cartoon yo-yo with a looping string","seoTitlePhrase":"a Cartoon Yo-Yo with a Looping String","lessonTitle":"Let's draw a yo-yo","description":"Learn how to draw a colorful cartoon yo-yo with a looping string, four curved color sectors, motion strokes and thick felt-tip outlines.","intro":"Draw one spinning wheel, give it a center hub and looping string, then add two motion strokes and four broad color sectors. This 15-minute marker lesson practices a bold circle, connected details, and streaky bright fills.","time":15,"difficulty":"Easy","accent":"#16aeba","finished":"cartoon-yo-yo-with-looping-string-finished-v1.jpg","finishedAlt":"Handmade felt-tip cartoon yo-yo with four alternating coral and teal sectors, yellow center hub, navy side rim, one upper-left string loop, two left motion strokes, one four-point sparkle and broken ground shadow","materials":["Drawing paper","Black felt-tip marker","Coral, teal, yellow and navy markers"],"materialNote":"Draw all contours and marks in black felt tip first; let them dry before filling the four sectors with coral and teal and the hub and rim with yellow and navy.","tipLabel":"Marker tip","steps":[{"name":"Draw the yo-yo face","text":"With a black felt-tip marker, draw one bold round yo-yo face tilted slightly right, leaving open paper above it for the string.","tip":"Draw the face large enough to hold four colored sectors later."},{"name":"Give the wheel depth","text":"Echo a narrow side rim along the lower-right edge of the circle, then place one small round hub at its center.","tip":"Keep the center hub circular and the right rim narrow."},{"name":"Loop the string","text":"From the top of the yo-yo, pull one thin string upward and curl it into one large open loop to the upper left.","tip":"Start the string at twelve o’clock so its single upper-left loop stays attached."},{"name":"Show the spin","text":"Outside the disc, draw exactly two short curved motion marks on the left and one small four-point sparkle high to the right.","tip":"Count two left motion strokes and one separate sparkle."},{"name":"Add bands and ground","text":"Inside the disc, draw four curved divider arcs from the outer edge to the central hub, making four sectors. Below the yo-yo, put one broken shadow.","tip":"Count four arcs meeting the hub and four broad sectors before adding color."},{"name":"Fill the spinning yo-yo","text":"Let the black ink dry. Fill the established disc bands coral and teal, the hub yellow, and the rim deep navy. Leave small paper streaks in the marker fill.","tip":"Color one sector at a time and leave visible paper streaks in each marker fill.","image":true}]},
  {"slug":"cartoon-potion-bottle-with-cork","day":"156","date":"Tuesday, October 27","isoDate":"2026-10-27","subject":"a cartoon potion bottle with a cork","headlineSubject":"a potion bottle","shortSubject":"a potion bottle","seoTitlePhrase":"a Cartoon Potion Bottle with a Cork","lessonTitle":"Let's draw a potion bottle","description":"Learn how to draw a cartoon potion bottle with a cork, wavy liquid, three bubbles, shiny glass, and bright felt-tip marker color.","intro":"Outline a rounded flask and its little foot, set a wavy liquid level, add the cork, then stagger three bubbles before coloring. This 15-minute marker lesson practices bold curves, uneven detail spacing, and open-paper highlights.","time":15,"difficulty":"Easy","accent":"#43b7c2","finished":"cartoon-potion-bottle-with-cork-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one rounded corked potion flask with a short foot, teal liquid, three asymmetrically staggered white bubbles, two oval glass shines and one diagonal shine, orange cork, lavender upper glass and three ground marks","materials":["Drawing paper","Black felt-tip marker","Teal, orange, and pale lavender markers"],"materialNote":"Draw the flask, liquid, cork, bubbles and shines in black felt tip first. Let it dry, then fill the established shapes with teal, orange and pale lavender while leaving the bubble centers white.","tipLabel":"Marker tip","steps":[{"name":"Outline the little flask","text":"With black felt tip, draw one rounded flask with broad shoulders and a flat lower edge. Add a short raised foot beneath it, then pull two narrow neck sides up and close their top with an oval mouth.","tip":"Keep the neck narrow and leave the bottle middle empty for a clear liquid line."},{"name":"Set the liquid level","text":"Inside the flask, draw one wavy liquid surface across its lower middle from the left inner wall to the right inner wall; keep the body and neck unchanged.","tip":"Let the surface wave gently; keep the two ends touching the inner wall."},{"name":"Cork the neck","text":"At the oval mouth, draw a short tapered cork that touches both neck sides and rises above the rim. Put two tiny grain marks on its face.","tip":"Sit the cork inside the existing rim so it feels attached rather than floating."},{"name":"Add bubbles and shine","text":"Below the liquid line, stagger exactly three bubbles: one small near the upper-left, one medium at center-right, and one small near the lower-left. Add two oval shines and one diagonal stroke above the wave, then three short ground marks below the foot.","tip":"Place all three bubbles at different heights, then count three shines above the wave."},{"name":"Fill the magic colors","text":"Let the black outline dry. Fill the liquid vivid teal, shade the existing cork warm orange and add pale lavender marker inside the flask above the wave; preserve the three staggered white bubbles and all three upper shine marks.","tip":"Pull teal strokes in one direction and let the paper grain show through.","image":true}]},
  {"slug":"cartoon-pineapple-with-sunglasses","day":"155","date":"Monday, October 26","isoDate":"2026-10-26","subject":"a cartoon pineapple with sunglasses","headlineSubject":"a pineapple","shortSubject":"a pineapple","seoTitlePhrase":"a Cartoon Pineapple with Sunglasses","lessonTitle":"Let's draw a pineapple","description":"Learn how to draw a cartoon pineapple with five crown leaves, bold sunglasses, a cheeky smirk, and bright streaky marker color.","intro":"Start with one bold fruit shape, attach five pointed crown leaves, then give it dark sunglasses and a sideways grin. Two tiny rind marks and bright felt-tip fills finish this playful 15-minute doodle.","time":15,"difficulty":"Easy","accent":"#e6a831","finished":"cartoon-pineapple-with-sunglasses-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker cartoon pineapple with five pointed green crown leaves, yellow body, two connected dark teal sunglasses lenses, a crooked smirk, two V-shaped rind marks, three ground strokes and visible marker streaks","materials":["White drawing paper","Black felt-tip marker","Golden-yellow, bright-green, and dark teal-blue markers"],"materialNote":"Outline the body, crown, face and rind marks with black felt tip. Let the ink dry, then add one broad color pass so small white paper streaks remain visible.","tipLabel":"Marker tip","steps":[{"name":"Shape the pineapple","text":"Draw one upright rounded pineapple body, wider in its lower half, and flatten its base slightly. Close a narrow oval rim across its top where the crown will attach.","tip":"The narrow top rim gives all five future crown leaves a firm place to start."},{"name":"Grow five crown leaves","text":"Behind the oval top rim, grow five connected pointed leaves; make the middle leaf tallest and fan two shorter leaves to either side. Keep their bases touching the rim.","tip":"Count five tips: one tall middle leaf and two on each side."},{"name":"Put on the sunglasses","text":"High on the body, draw two broad rounded sunglasses lenses joined by a short bridge. Beneath them, add one off-center crooked smirk instead of dot eyes.","tip":"Keep the face playful with a slanted smirk rather than adding dot eyes beneath the shades."},{"name":"Mark the rind and ground","text":"Put one small V-shaped rind mark on each lower side of the body, clear of the smile. Add a few broken shadow strokes below the flat base.","tip":"Place one V on each side, then count three separated ground strokes."},{"name":"Fill the tropical colors","text":"Fill the established fruit golden yellow, its five crown leaves bright green, and the sunglass lenses dark teal-blue. Keep the crooked smirk, two V-shaped rind marks and three ground strokes visible through the marker color.","tip":"Color around the black outlines and preserve a few pale streaks in the yellow fill.","image":true}]},
  {"slug":"cartoon-mailbox-with-raised-flag","day":"154","date":"Sunday, October 25","isoDate":"2026-10-25","subject":"a cartoon mailbox","headlineSubject":"a cartoon mailbox","shortSubject":"a mailbox","seoTitlePhrase":"a Cartoon Mailbox with a Raised Flag","lessonTitle":"Let's draw a cartoon mailbox","description":"Learn how to draw a cartoon mailbox with an arched door, raised flag, envelope emblem, short post, and bright streaky marker color.","intro":"Build a clear side-view mailbox, set it on one post, then raise the signal flag and mark a little envelope on its side. Bold felt-tip edges and bright color make this a playful 15-minute lesson in connected shapes.","time":15,"difficulty":"Easy","accent":"#2678c9","finished":"cartoon-mailbox-with-raised-flag-finished-v1.jpg","finishedAlt":"Handmade black felt-tip and streaky cobalt-blue marker drawing of one right-facing cartoon mailbox on a short gray post, with narrow front door and round pull, raised coral-red signal flag, golden envelope emblem, and broken ground shadow","materials":["White drawing paper","Black felt-tip marker","Cobalt-blue, coral-red, golden-yellow, and warm-gray markers"],"materialNote":"Ink the body, door, post, flag, envelope and ground first. Let black outlines dry, then use broad marker strokes inside the fixed shapes so paper streaks remain visible.","tipLabel":"Marker tip","steps":[{"name":"Draw the mailbox and door","text":"Draw one long arched mailbox body facing right. Close its narrow front with a curved door face and put one round pull near the door edge.","tip":"Keep the box broad enough for an envelope emblem; make the door a narrow attached front face."},{"name":"Set it on a post","text":"From beneath the body center, drop two straight post sides and close them with a short flat base.","tip":"Place the post under the body center so the mailbox balances."},{"name":"Raise the signal flag","text":"Attach a short bent flag stem to a circular hinge on the upper-left side of the box, then cap it with one narrow rectangle pointing up.","tip":"The hinge circle touches the left side; the bent stem rises from it rather than floating above the roof."},{"name":"Mark the mail and ground","text":"On the broad side, draw one rectangular envelope emblem with a V-shaped flap. Put short broken ground marks under the post.","tip":"Make the envelope large enough to read at thumbnail size and keep the shadow broken."},{"name":"Color the mailbox","text":"Fill the mailbox and door cobalt blue, the raised flag coral red, the envelope emblem yellow, and the post warm gray. Keep the black outlines and broken shadow clear; leave a few paper streaks in the marker fills.","tip":"Pull blue strokes along the mailbox length and leave tiny white paper streaks.","image":true}]},
  {"slug":"cartoon-watering-can","day":"153","date":"Saturday, October 24","isoDate":"2026-10-24","subject":"a watering can","headlineSubject":"a watering can","shortSubject":"a watering can","seoTitlePhrase":"a Cartoon Watering Can","lessonTitle":"Let's draw a watering can","description":"Learn how to draw a cartoon watering can with a tilted sprinkler rose, loop handle, two water drops, leaf mark, and streaky teal marker fill.","intro":"Build one cheerful watering can from a low rounded body, then attach a left-leaning spout and a right loop handle. Two falling drops and a simple leaf mark give the 20-minute marker drawing a garden feel while you practice leaving attachment gaps.","time":20,"difficulty":"Intermediate","accent":"#20a7a5","finished":"cartoon-watering-can-finished-v1.jpg","finishedAlt":"Handmade black felt-tip and teal marker drawing of a squat watering can with a left-leaning spout, yellow oval sprinkler rose with six holes, right loop handle, two bright-blue water drops, one green leaf mark, streaky fills, and broken ground shadow","materials":["Drawing paper","Black felt-tip marker","Teal, mustard-yellow, bright-blue, and green markers"],"materialNote":"Use the black felt tip to establish the body, spout, handle, two drops and leaf before coloring. Let it dry, then fill from the edges inward with broad marker strokes so a little white paper texture stays visible.","tipLabel":"Marker tip","steps":[{"name":"Shape the little can","text":"Draw a low rounded can body and a narrow oval top opening. Leave short breaks at the upper left and right sides where the spout and handle will join.","tip":"Ghost the top oval twice before inking; the two side breaks keep later attachments from covering a line you already drew."},{"name":"Aim the watering spout","text":"From the left opening, pull two tapered lines up and left. Join them to a tilted oval sprinkler rose and dot its small holes inside the oval.","tip":"Make the rose wider than the spout tip so it reads as a watering head even at card size."},{"name":"Loop the carrying handle","text":"From the right upper break, curve out and down, then return to the lower right body. Add a parallel inner curve to make one thick open loop.","tip":"Rotate the page for the handle arc so both edges stay smooth without mechanical symmetry."},{"name":"Drop two splashes","text":"Under the rose head, draw exactly two separate water teardrops angled down and left. Leave paper around each so they do not touch the spout or can.","tip":"Vary their heights slightly, but keep the two drops large enough to color cleanly."},{"name":"Mark the can and ground","text":"Inside the body, draw one simple leaf and a short center vein. Put a few broken shadow strokes under the can without crossing either water drop.","tip":"Keep the leaf away from the rim and base, then use short horizontal shadow marks to anchor the can."},{"name":"Fill the garden colors","text":"Once the black marker dries, fill the can, spout and handle teal, the rose mustard yellow, both drops bright blue, and the leaf green. Leave narrow white streaks in the marker fills.","tip":"Pull the teal strokes across the rounded body and work from each outline inward. Try a different garden palette next time while keeping the same shapes.","image":true}]},
  {"slug":"cartoon-wrapped-candy","day":"152","date":"Friday, October 23","isoDate":"2026-10-23","subject":"a wrapped candy","headlineSubject":"a wrapped candy","shortSubject":"a wrapped candy","seoTitlePhrase":"a Wrapped Candy","lessonTitle":"Let's draw a wrapped candy","description":"Learn how to draw a wrapped candy with two crinkled twist ends, five diagonal color bands, a winking face, and bright felt-tip marker texture.","intro":"Start with one tilted candy center, attach the crinkled wrapper ends one at a time, then add five slanted color bands and a winking grin. This easy 15-minute marker lesson practices attached shapes, fold strokes, and lively color without losing the handmade line.","time":15,"difficulty":"Easy","accent":"#e86b62","finished":"cartoon-wrapped-candy-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one diagonal wrapped candy character with a coral left twist, teal right twist, five coral and yellow center bands, one curved wink, one open oval eye, a broad open grin, thick imperfect black outlines, and visible marker grain","materials":["Drawing paper","Black felt-tip marker","Coral, golden-yellow, and teal markers"],"materialNote":"Use black felt tip for the center, two wrapper fans, folds, five band boundaries and winking face. Let the outline dry, then fill each established region with slightly uneven coral, golden-yellow and teal strokes.","tipLabel":"Marker tip","steps":[{"name":"Draw the candy center","text":"Draw a wide rounded candy center on a slight upward tilt. Close each short end with a narrow curved seam so the wrapper twists have clear attachment edges.","tip":"Keep the center broad enough for a face and five color bands."},{"name":"Twist the left wrapper","text":"Pinch the left end into a narrow neck, then spread its outer edge into a broad uneven fan. Pull short fold strokes from the neck into that fan, stopping before its edge.","tip":"The fold strokes stay inside the left fan."},{"name":"Twist the right wrapper","text":"Repeat the pinch at the right end and open a second uneven fan. Add short fold strokes from its neck, keeping both candy ends and the left wrapper in place.","tip":"Attach the right fan at the original end seam."},{"name":"Stripe the candy and give it a wink","text":"Divide the candy center into five diagonal bands, with narrower bands at the ends. In the open spaces draw one curved wink, one open oval eye, and a broad open grin.","tip":"Place the wink and open eye between the bands so both stay visible."},{"name":"Fill the sweet color","text":"Fill the left wrapper coral and the right wrapper teal. Color the five center bands coral, yellow, coral, yellow, coral from left to right, and darken the same face and fold lines with black felt tip while leaving small paper highlights inside existing areas.","tip":"Follow each band with directional marker strokes and leave some paper grain.","image":true}]},
  {"slug":"cartoon-witch-broom","day":"151","date":"Thursday, October 22","isoDate":"2026-10-22","subject":"a witch's broom","headlineSubject":"a witch's broom","shortSubject":"a witch's broom","seoTitlePhrase":"a Witch's Broom","lessonTitle":"Let's draw a witch's broom","description":"Learn how to draw a witch's broom with a long wooden handle, scalloped straw fan, wrapped collar, ribbon bow, and bold marker color.","intro":"Start with one open-ended diagonal handle, attach the straw fan, then wrap the collar and tie a small bow. Textured golden and purple marker fill finishes this easy 20-minute cartoon drawing.","time":20,"difficulty":"Easy","accent":"#a870c3","finished":"cartoon-witch-broom-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of a witch's broom angled from lower left to upper right, with a brown handle, round knob, golden scalloped straw fan with three division lines, two violet collar bands, and a plum two-loop bow with one short notched tail","materials":["White drawing paper","Black felt-tip marker","Warm brown, ochre yellow, violet, and plum markers"],"materialNote":"Outline the open-ended shaft first in black felt tip. Let it dry before filling the attached straw fan and bow with streaky marker color.","tipLabel":"Marker tip","steps":[{"name":"Draw the long handle and round knob","text":"Draw two parallel diagonal handle lines from lower left to upper right, with a small round knob at the upper tip. Leave the lower-left ends OPEN for the straw fan to attach; do not cap or connect them.","tip":"Keep the lower two ends unconnected so the straw can attach without erasing ink."},{"name":"Draw the wide bristle fan","text":"At the lower-left handle end, open a broad straw fan with two angled sides and a scalloped lower edge.","tip":"Aim both fan sides toward the open handle ends and let the bottom edge wobble like loose straw."},{"name":"Draw the wrapped collar","text":"Wrap two curved bands around the join where the handle enters the straw fan.","tip":"Lay the bands across the joint; they hide the short shaft ends on purpose."},{"name":"Draw the straw divisions","text":"Inside the established fan, pull three loose straw division lines from the collar toward three existing scallop points.","tip":"Count three interior straw lines, leaving four broad sections of open paper."},{"name":"Draw the ribbon bow","text":"At the upper edge of the collar, tie a small two-loop bow with one short notched tail, keeping the handle clear.","tip":"Draw both bow loops before adding the single hanging notched tail."},{"name":"Color the broom","text":"Fill the established handle warm brown, the straw fan ochre, the collar violet, and the bow plum. Keep the black contours and a few paper gaps visible.","tip":"Color around both bow loops so neither one disappears under the collar fill.","image":true}]},
  {"slug":"cartoon-squirrel-holding-an-acorn","day":"150","date":"Wednesday, October 21","isoDate":"2026-10-21","subject":"a cartoon squirrel holding an acorn","headlineSubject":"a cartoon squirrel","shortSubject":"a squirrel","seoTitlePhrase":"a Cartoon Squirrel Holding an Acorn","lessonTitle":"Let's draw a cartoon squirrel holding an acorn","description":"Learn how to draw a cheerful squirrel holding one acorn with a curled tail, two ears, two paws, two feet, bold outlines, and textured marker color.","intro":"Build a round-headed squirrel with one curled tail, then tuck an acorn between its two paws. A simple face, two feet, and streaky autumn marker color make this a friendly 20-minute doodle.","time":20,"difficulty":"Easy","accent":"#d8783b","finished":"cartoon-squirrel-holding-an-acorn-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one orange cartoon squirrel with two pointed ears, a large rust curled tail, two eyes and a smile, two paws holding one brown-capped acorn, two feet, and visible marker streaks","materials":["White drawing paper","Black felt-tip marker","Warm orange, rust, tan, dark brown, and pale cream markers"],"materialNote":"Use a black felt tip for the joined head and body, two ears, curled tail, paws, single acorn, face, inner tail curve and two feet. Let it dry before adding streaky orange, rust, tan and cream marker color.","tipLabel":"Marker tip","steps":[{"name":"Join head and body","text":"With a black felt tip, draw a round head near the page center and run its lower edge into a short pear-shaped body. Leave room on the left for a large tail and a gap at the chest for one acorn.","tip":"Keep the round head above the small body and leave the left side open for the tail."},{"name":"Curl the tail","text":"From the left hip, sweep a broad tail up beside the head and curl its tip inward without touching the face. Attach one small pointed ear to each top side of the head.","tip":"Check that both ears attach to the fixed head and the tail meets the left hip."},{"name":"Hold one acorn","text":"In the reserved chest gap, draw one upright acorn with a pointed bottom and rounded cap. Bring one small paw from each shoulder to the nut's sides so both paws visibly hold it.","tip":"Count one acorn and two paws; the cap should sit directly beneath the chin."},{"name":"Give it a curious face","text":"Set two small eyes across the face. Below them, dot a tiny nose and curve a short smile toward the right cheek, keeping the ears and acorn clear.","tip":"Keep the two eyes separated so the tiny nose and short smile fit below them."},{"name":"Settle the squirrel","text":"Follow the inside of the tail with one broad curved mark, stopping before its curled tip. Under the body, attach two short rounded feet, one on each side of the acorn's point.","tip":"Follow the tail curl with the inner mark and count two feet at the base."},{"name":"Color the squirrel","text":"Fill the fixed body and head warm orange, the same curled tail rust, the acorn tan with a dark brown cap, and the belly pale cream. Leave tiny paper streaks, retrace the established edges, and link the existing nose and smile with one tiny mark.","tip":"Pull color in short strokes so the drawing paper still shows through the fills.","image":true}]},
  {"slug":"waving-cartoon-ghost","day":"149","date":"Tuesday, October 20","isoDate":"2026-10-20","subject":"a waving cartoon ghost","headlineSubject":"a waving<br>cartoon ghost","shortSubject":"a waving ghost","seoTitlePhrase":"a Waving Cartoon Ghost","lessonTitle":"Let's draw a waving cartoon ghost","description":"Learn how to draw a waving cartoon ghost with rounded arms, a three-scallop hem, one winking eye, one right-looking eye, an oval mouth, and streaky teal marker color.","intro":"Build this friendly floating ghost from a head arch, two unequal arms, and three broad hem scallops. Its wink, side glance, surprised mouth, and streaky teal marker fill make a fast Halloween-friendly doodle.","time":15,"difficulty":"Easy","accent":"#5baeb5","finished":"waving-cartoon-ghost-finished-v1.jpg","finishedAlt":"Handmade black felt-tip and streaky teal marker doodle of one waving cartoon ghost with a raised left arm, shorter right arm, three rounded hem scallops, left winking eye, larger right-looking eye, and small surprised oval mouth","materials":["White drawing paper","Black felt-tip marker","Pale teal marker"],"materialNote":"Draw the arch, two arms, three-scallop hem, and unlike eyes with black felt tip. Let the ink dry, then sweep pale teal marker inside the established silhouette while leaving thin white paper streaks.","tipLabel":"Marker tip","steps":[{"name":"Start the ghost arch","text":"With black felt tip, sweep a round arch over the head and bring both sides partway down. Pause at the shoulders and leave the bottom open for the waving arms and floating hem.","tip":"Leave the shoulder gaps open so both arms attach cleanly without tracing over a dark line."},{"name":"Attach the waving arms","text":"From the left shoulder gap, curve a rounded arm upward and return to the body. On the right, attach one short outward arm, keeping the head arch fixed.","tip":"Let the left arm rise above the right; those unequal heights create the wave."},{"name":"Float the three-part hem","text":"From the left lower side, sweep three broad rounded scallops across to the right lower side. Count three humps and leave the ghost hovering above blank paper.","tip":"Make each scallop broad enough to count at thumbnail size."},{"name":"Give the ghost a surprised wink","text":"Place a curved closed eye on the left and a larger open eye with a rightward pupil on the right. Below their gap, draw a small upright oval mouth.","tip":"The curved wink and large side-looking eye give this face a different expression from a standard two-dot smile."},{"name":"Color the floating ghost","text":"Stroke pale teal marker inside the ghost's fixed outline, leaving strips of white paper for glow. Keep the wink, rightward pupil, oval mouth, both arms, and three hem scallops clear; thicken only existing black edges.","tip":"Short overlapping strokes leave real felt-tip texture and keep the face crisp.","image":true}]},
  {"slug":"cartoon-haunted-house","day":"148","date":"Monday, October 19","isoDate":"2026-10-19","subject":"a cartoon haunted house","headlineSubject":"a cartoon<br>haunted house","shortSubject":"a haunted house","seoTitlePhrase":"a Cartoon Haunted House","lessonTitle":"Let's draw a cartoon haunted house","description":"Learn how to draw a cartoon haunted house with crooked walls, a steep roof, chimney, two glowing windows, arched door, roof marks, cracks, and textured marker color.","intro":"Start with two crooked walls, attach a steep roof and chimney, then place two crossbar windows above an arched door. Small cracks and streaky violet and teal marker color bring this playful house to life in about 20 minutes.","time":20,"difficulty":"Intermediate","accent":"#7c4dac","finished":"cartoon-haunted-house-finished-v1.jpg","finishedAlt":"Handmade black felt-tip marker drawing of a crooked cartoon haunted house with a steep teal roof, one leaning chimney, violet walls, exactly two yellow crossbar windows, a coral arched door with one knob, three roof shingle strokes, two wall cracks, and a broken dark ground shadow","materials":["White drawing paper","Black felt-tip marker","Violet, deep teal, coral, and yellow markers"],"materialNote":"Use black felt tip for the architecture, two crossbar windows, three roof marks, two cracks, and shadow. Let the ink dry before filling the existing wall, roof, door, and windows with streaky color.","tipLabel":"Marker tip","steps":[{"name":"Shape the crooked walls","text":"With black felt tip, draw two tall, slightly leaning wall lines and join their bottoms with one flat base. Leave their top ends open so the roof can attach there next.","tip":"Ghost the two tall routes in the air before using the marker; their small bends make the house feel crooked."},{"name":"Raise the roof and chimney","text":"From the two upper wall corners, sweep up to a steep off-center roof peak and back down, leaving an eave on each side. Tuck one short leaning chimney behind the right roof slope.","tip":"Turn the paper as you pull each roof slope so the eaves meet the fixed wall tops cleanly."},{"name":"Place windows and door","text":"Place one square window high on each wall side and cross each with one vertical and one horizontal bar. Below their gap, draw a tall arched door that meets the base.","tip":"Compare the empty gap between windows before drawing the centered arched door."},{"name":"Give the roof its quirks","text":"Dot one small knob on the door's right side. Across the roof, place exactly three short broken shingle strokes, leaving the chimney and both windows clear.","tip":"Keep exactly three roof strokes, spaced apart rather than making a dense pattern."},{"name":"Crack and ground the walls","text":"Place one short crooked crack beside the door's lower left and another beside the right window. Under the existing base, drag a broken oval shadow with the side of the black marker.","tip":"Let the two cracks stay separate from the door and window edges; break the shadow instead of filling a solid oval."},{"name":"Light the spooky house","text":"Fill the existing walls violet, roof and chimney deep teal, door coral, and all four panes in each of the two windows warm yellow. Let each felt-tip area dry before retracing its established black edge; leave little white paper streaks.","tip":"Pull each color from the black edge inward, leaving a few thin paper gaps for felt-tip texture.","image":true}]},
  {"slug":"cartoon-bat-in-flight","day":"147","date":"Sunday, October 18","isoDate":"2026-10-18","subject":"a cartoon bat in flight","headlineSubject":"a cartoon bat","shortSubject":"a flying bat","seoTitlePhrase":"a Cartoon Bat in Flight","lessonTitle":"Let's draw a cartoon bat","description":"Learn how to draw a flying cartoon bat with two pointed ears, broad three-scallop wings, a wide eye, cheeky wink, two fangs, and textured marker color.","intro":"Begin with a round head and two ears, attach a small body and feet, then spread each three-scallop wing. A wide eye, wink, two tiny fangs, and streaky marker color make this a playful 20-minute drawing.","time":20,"difficulty":"Easy","accent":"#7850a8","finished":"cartoon-bat-in-flight-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one flying cartoon bat with a violet round head and body, two coral-centered pointed ears, two indigo wings with three scallops each, two tiny feet, one wide left eye, right wink, curved grin with two white fangs, and visible marker streaks","materials":["White drawing paper","Black felt-tip marker","Violet, indigo, and coral markers"],"materialNote":"Outline the head, ears, body, feet, wings, face and two short wing ribs with black felt tip. Let the ink dry, then add violet, indigo and coral in short passes that leave white paper streaks.","tipLabel":"Marker tip","steps":[{"name":"Draw the head and ears","text":"Draw a broad circle above page center. Attach one pointed ear at each upper side, leaving the lower sides of the head clear for wings.","tip":"Keep the head high enough for the little body; leave wide blank space on both sides for the wings."},{"name":"Hang the small body","text":"From the bottom of the head, taper a short body downward. At its base, attach two tiny claw feet that point outward, one to each side.","tip":"Let the body narrow toward two feet and keep the head empty until the face step."},{"name":"Spread the left wing","text":"From the left shoulder, sweep a long upper edge outward to a high wing tip. Curve the lower edge back in exactly three shallow scallops, meeting the same shoulder without covering the head.","tip":"Count three clear dips along the left lower edge before meeting the shoulder."},{"name":"Spread the right wing","text":"Repeat the wide upper sweep from the right shoulder to a right wing tip. Bring the lower edge home in three shallow scallops, keeping the head and left wing fixed.","tip":"Match the left wing span, and count three right-side dips without moving the central bat."},{"name":"Give the bat a cheeky face","text":"Set one wide oval eye on the left of the face and a short angled wink on the right. Curve a grin beneath them with two tiny fangs, then pull one short rib line inside each wing toward its tip.","tip":"Give the left eye room for a pupil and keep the wink angled; place exactly two little fangs under the grin."},{"name":"Color the flying bat","text":"Fill the existing head and body deep violet, both wings indigo, and the ear centers coral. Keep the wide eye and two tiny fangs white; thicken only the same black outlines and rib lines.","tip":"Let the black ink dry first, then use short overlapping marker passes so paper streaks remain visible.","image":true}]},
  {"slug":"cartoon-pinwheel","day":"146","date":"Saturday, October 17","isoDate":"2026-10-17","subject":"a cartoon pinwheel","headlineSubject":"a pinwheel","shortSubject":"a pinwheel","seoTitlePhrase":"a Cartoon Pinwheel","lessonTitle":"Let's draw a pinwheel","description":"Learn how to draw a colorful four-blade pinwheel with a round hub, narrow stick, center fastener, motion marks, bold felt-tip outlines, and textured marker fills.","intro":"Turn one small hub into a four-blade pinwheel, then attach its straight stick and show the spin with two pairs of curved marks. Bright marker fills make this easy 15-minute drawing lively while leaving the paper grain visible.","time":15,"difficulty":"Easy","accent":"#ed6b5c","finished":"cartoon-pinwheel-finished-v1.jpg","finishedAlt":"Handmade marker drawing of one four-blade pinwheel with coral upper-left, yellow upper-right, teal lower-right, and violet lower-left paper blades, a round hub with black fastener, a blue vertical stick, four curved motion ticks, thick black outlines, and streaky marker fill","materials":["Drawing paper","Thick black felt-tip marker","Coral, yellow, teal, violet, and blue markers"],"materialNote":"Outline the hub and four blades with black felt tip, then let the ink dry. Fill each blade with strokes sweeping from the hub toward its tip, leaving small white paper streaks.","tipLabel":"Marker tip","steps":[{"name":"Start the hub and first blade","text":"Draw a small circle above page center. From its upper-left edge, sweep out one wide rounded triangular blade, then curve its lower edge back to the same hub.","tip":"Keep the circle small and the first blade broad; the other three will meet the same fixed hub."},{"name":"Turn the next two blades","text":"From the same hub, draw one curved triangular blade toward upper right and another toward lower right. Keep their outer tips separated and their inner ends tucked beneath the hub.","tip":"Leave a clear gap between the two new outer tips so the three blades stay countable."},{"name":"Close the wheel and stick","text":"Fill the open lower-left quadrant with the fourth curved blade. From behind the hub, draw two close vertical lines down for the stick, stopping its top where the blades cover it.","tip":"Count four blades before adding the stick; hide the stick top behind the hub instead of drawing through it."},{"name":"Set the fastener and spin","text":"Place one small dark fastener in the hub circle. Add two short curved ticks outside the upper-left blade and two outside the lower-right blade, keeping all four clear of the paper.","tip":"Keep the two pairs outside the blade edges so they suggest motion without looking like extra blades."},{"name":"Color the spinning paper","text":"Color the four outlined blades coral, yellow, teal, and violet, one color per blade. Fill the stick blue, reinforce the same black contours, and leave small paper streaks for handmade marker texture.","tip":"Use one color per blade and stop short of a perfectly solid fill; the paper streaks give the marker drawing its energy.","image":true}]},
  {"slug":"cartoon-bicycle-bell","day":"145","date":"Friday, October 16","isoDate":"2026-10-16","subject":"a bicycle bell","headlineSubject":"a bicycle bell","shortSubject":"a bicycle bell","seoTitlePhrase":"a Bicycle Bell","lessonTitle":"Let's draw a bicycle bell","description":"Learn how to draw a bicycle bell with a rounded dome, small top button, mounting clamp, thumb lever, two ringing marks, and bright marker color.","intro":"Build a bold bell dome, then add the button and handlebar clamp before attaching the thumb lever. Two sound marks and textured coral, teal, and yellow marker color finish this playful 15-minute drawing.","time":15,"difficulty":"Easy","accent":"#e6635b","finished":"cartoon-bicycle-bell-finished-v1.jpg","finishedAlt":"Handmade marker drawing of a coral bicycle bell with teal base band and U-shaped clamp, yellow top button and left thumb lever, right clamp screw, a white shine stroke on the dome, and two black ringing marks above-left","materials":["Drawing paper","Black felt-tip marker","Coral-red, teal, and golden-yellow markers"],"materialNote":"Ink the dome, band, button, clamp, screw, lever and two ringing marks with black felt tip. Let the outline dry before adding textured coral, teal, and yellow fill.","tipLabel":"Marker tip","steps":[{"name":"Shape the bell","text":"Draw a squat rounded dome with a flat lower edge, then add a narrow band directly beneath it. Keep the left and right ends aligned.","tip":"Make the dome roughly twice as wide as it is tall; keep the band narrow."},{"name":"Fit the cap and shine","text":"Place a small round button on top center of the dome. Draw one short curved shine stroke inside the upper-left dome, well away from the outer outline.","tip":"Leave the upper-left shine stroke open so a white paper glint survives the color fill."},{"name":"Mount the clamp","text":"Under the right half of the band, draw a U-shaped handlebar clamp with a small screw circle on its outer side. Leave the left band edge free for the lever.","tip":"Keep the U under the band and its screw on the right, clear of the dome."},{"name":"Add the lever and ring","text":"From the left band edge, draw a short bent thumb lever pointing up-left. Put two short curved sound ticks outside the dome at upper left.","tip":"Connect the lever at the left band edge, and count only two ringing ticks."},{"name":"Color the bicycle bell","text":"Fill the existing dome coral, the narrow band and clamp teal, and the top button and lever yellow. Keep the sound ticks black and leave small paper highlights inside the dome.","tip":"Let the black outline dry, then fill with short marker passes that leave some paper texture visible.","image":true}]},
  {"slug":"cartoon-firefly-in-a-jar","day":"144","date":"Thursday, October 15","isoDate":"2026-10-15","subject":"a firefly in a jar","headlineSubject":"a firefly in a jar","shortSubject":"a firefly","seoTitlePhrase":"a Firefly in a Jar","lessonTitle":"Let's draw a firefly in a jar","description":"Learn how to draw a cheerful firefly in a jar with bold marker outlines, two veined wings, a glowing tapered tail, screw lid, glass highlights, and bright color.","intro":"Draw one clear jar, then build a floating firefly from a tiny head, dark thorax, long glowing tail, and two veined wings. Four glow dashes and bright marker color make the light readable without complicating this 20-minute doodle.","time":20,"difficulty":"Easy","accent":"#e5a044","finished":"cartoon-firefly-in-a-jar-finished-v1.jpg","finishedAlt":"Handmade marker doodle of a smiling teal-headed firefly with two pale-blue veined wings and a glowing yellow-orange tapered tail inside a clear jar with a coral screw rim, four orange glow dashes, gray side accents and pale blue glass gleams","materials":["White drawing paper","Black felt-tip marker","Gray marker","Yellow, orange, coral, teal, and pale-blue markers"],"materialNote":"Use black felt-tip for the jar and firefly contours. Let the ink dry, then use pale color on the wings and glass and build the tail glow with yellow and orange marker strokes.","tipLabel":"Marker tip","steps":[{"name":"Shape the glass jar","text":"Draw a wide oval mouth and one plain narrow rim band. Drop two jar sides from its shoulders, round the lower corners, and join them with a flat bottom. Place two short gray shine strokes inside each side.","tip":"Keep the rim wider than the jar body center, and leave enough white paper inside for the bug."},{"name":"Mark rim and base","text":"Draw short vertical rib marks across the existing rim band. Echo the flat bottom with one shallow inner curve just above it, keeping the jar and four side accents in place.","tip":"Space the lid ticks loosely; the inner base curve sits above the outer bottom."},{"name":"Place the firefly","text":"Place a small blank round head near the jar upper middle. Attach a short gray thorax beneath it, then a long unstriped abdomen tapering to a point; leave the head empty for the next step.","tip":"Keep the head blank now so its expression appears at the same time as its wings."},{"name":"Give it wings and a face","text":"From each thorax shoulder, curve an oval wing outward and add light gray vein strokes inside each. Attach two antennae to the head, then draw a left dot eye, right wink, and small smile.","tip":"Root both wings at the gray thorax and aim their long tips toward the jar sides."},{"name":"Show the tail glow","text":"Place two short yellow glow dashes on each side of the tail tip and tint the established tip pale yellow. Beside the existing gray jar accents, add one pale blue gleam on each side.","tip":"Count two dashes on each side of the tail; keep the yellow mostly inside the existing contour."},{"name":"Color the glowing firefly","text":"Fill the established rim coral, head teal, wings pale blue, and tapered abdomen yellow to orange toward its tip. Deepen the same four glow dashes to orange; keep the jar mostly white and the four gray accents and two pale blue gleams visible.","tip":"Use visible marker strokes in the tail instead of a perfectly smooth digital gradient.","image":true}]},
  {"slug":"rainbow-spiral-lollipop-with-bow","day":"143","date":"Wednesday, October 14","isoDate":"2026-10-14","subject":"a rainbow spiral lollipop","headlineSubject":"a spiral lollipop","shortSubject":"a spiral lollipop","seoTitlePhrase":"a Rainbow Spiral Lollipop with a Bow","lessonTitle":"Let's draw a spiral lollipop","description":"Learn how to draw a spiral lollipop with one round candy, continuous swirl, two-loop bow, straight stick, sparkles, and bright marker color.","intro":"Start with a big round candy and wind one clean spiral inside it. Tie a two-loop bow beneath the candy, pull the stick behind its knot, then add two sparkles and streaky rainbow marker color in this playful 20-minute lesson.","time":20,"difficulty":"Easy","accent":"#e86aa4","finished":"rainbow-spiral-lollipop-with-bow-finished-v1.jpg","finishedAlt":"Handmade marker drawing of one round rainbow spiral lollipop with thick uneven black outlines, pink yellow teal and orange candy color, one purple bow with two loops and two pointed tails, one gray rounded stick, two yellow four-point sparkles, and three broken shadow strokes","materials":["Drawing paper","Thick black felt-tip marker","Pink, yellow, teal, orange, purple, and gray markers"],"materialNote":"Draw the candy, swirl, bow, stick, and sparkles in black felt tip. Let the ink dry, then fill the established areas with short marker strokes that leave a little paper grain visible.","tipLabel":"Marker tip","steps":[{"name":"Draw the round candy","text":"Near the top half of the page, draw one generous hand-drawn circle. Leave open paper below it for the bow and stick.","tip":"Keep the circle comfortably high so the bow and stick have room below."},{"name":"Wind the swirl","text":"Start a loose black spiral near the candy center and wind it outward toward the rim. Stop before crossing the outer circle.","tip":"Turn the page as you pull the spiral in one relaxed motion; stop at the rim."},{"name":"Tie the bow","text":"Directly under the candy, draw a small oval knot, a rounded loop to each side, and one short pointed ribbon tail beneath each loop. Keep all four parts attached to the knot.","tip":"Count two loops and two pointed tails, all touching the same oval knot."},{"name":"Pull the stick","text":"From below the bow knot, draw two straight parallel stick edges down and round their lower tip. Stop the top edges behind the bow so no line crosses either loop.","tip":"Begin beneath the knot and stop both stick sides at the same rounded end."},{"name":"Add two sparkles","text":"Outside the round candy, draw one small four-point sparkle on the left and one on the right. Place three short broken shadow strokes just below the stick tip.","tip":"Keep both sparkles outside the candy and three shadow marks below the stick."},{"name":"Color the candy and bow","text":"Let the black outlines dry. Fill the existing spiral spaces with bright pink, yellow, teal and orange marker, color the bow purple, the stick warm gray and both sparkles yellow. Keep the same swirl and bow contours visible.","tip":"Work around the black swirl line and let small white paper streaks show.","image":true}]},
  {"slug":"striped-witch-hat","day":"142","date":"Tuesday, October 13","isoDate":"2026-10-13","subject":"a striped witch hat","headlineSubject":"a striped witch hat","shortSubject":"a striped witch hat","seoTitlePhrase":"a Striped Witch Hat","lessonTitle":"Let's draw a striped witch hat","description":"Learn how to draw a striped witch hat with a swooping brim, bent crown, orange buckled band, two purple crown stripes, and bold marker color.","intro":"Sweep a broad brim and leave a gap for a tall bent crown, then reserve the hatband center for a square buckle. Two curved stripes, two small stars, and streaky purple, teal, orange, and yellow marker color make this a playful 20-minute lesson in clean overlaps.","time":20,"difficulty":"Intermediate","accent":"#7c4fc8","finished":"striped-witch-hat-finished-v1.jpg","finishedAlt":"Handmade felt-tip drawing of one bent witch hat with a wide teal swooping brim, three alternating dark-purple and lilac crown bands separated by two curved black stripe lines, an orange hatband with one centered yellow square buckle, exactly two yellow four-point stars outside the brim, thick imperfect black outlines and visible marker streaks","materials":["Drawing paper","Thick black felt-tip marker","Purple, lilac, teal, orange, and yellow markers"],"materialNote":"Use the black felt tip for the brim, crown, reserved band segments, buckle, stripe boundaries, and stars. Let ink dry before filling the established regions with short directional strokes.","tipLabel":"Marker tip","steps":[{"name":"Sweep the brim","text":"Ghost a wide oval sweep, then pull the front brim curve from the lifted left tip to the right edge. Leave a broad opening in its upper middle for the crown base.","tip":"Ghost the brim twice in the air, then leave the crown-width gap open between its two upper ends."},{"name":"Bend the tall crown","text":"From the inner brim, draw two sides rising into a tall crown; curl the narrow tip left. Stop both sides at the brim opening without drawing through the brim.","tip":"Draw the left crown edge up to its curl and return down the right edge; keep the brim clear."},{"name":"Wrap the hatband","text":"Draw one short upper and lower band curve from each crown side toward the center. Stop both pairs before the middle so a square buckle can occupy the clean gap.","tip":"Reserve a buckle-width blank space in the middle of both band boundaries."},{"name":"Set the buckle","text":"Center a chunky square buckle on the band, leaving a narrow gap inside its frame. Add one short tongue pointing toward the buckle center.","tip":"Center the square over the empty gap, then keep the tongue inside its frame."},{"name":"Stripe and sparkle","text":"Draw two shallow curved stripe boundaries across the crown and one four-point star outside each brim tip. Let the ink dry, then fill only the existing band orange.","tip":"Let the black outlines dry before orange fill; count two stripes and two stars."},{"name":"Color the witch hat","text":"Fill the established crown bands alternating purple and lilac, following their curves with marker strokes. Color the brim teal, the same buckle and two stars yellow, and leave paper streaks for texture.","tip":"Pull color strokes along each curved band and leave narrow white paper streaks; try other two-color stripe combinations if you like.","image":true}]},
  {"slug":"comic-lightning-cloud","day":"141","date":"Monday, October 12","isoDate":"2026-10-12","subject":"a comic lightning cloud","headlineSubject":"a lightning cloud","shortSubject":"a comic lightning cloud","seoTitlePhrase":"a Comic Lightning Cloud","lessonTitle":"Let's draw a lightning cloud","description":"Learn how to draw a comic lightning cloud with a bold zigzag bolt, two raindrops, simple accent dashes, and bright textured marker color.","intro":"Start with one puffy inked cloud, grow a sharp lightning bolt from its reserved center gap, then balance two raindrops and a few comic accents. This 15-minute marker lesson practices open gaps, bold zigzags, and color that keeps the paper texture visible.","time":15,"difficulty":"Easy","accent":"#5957c8","finished":"comic-lightning-cloud-finished-v1.jpg","finishedAlt":"Handmade felt-tip drawing of a blue-violet puffy cloud with a thick black outline, one central yellow zigzag lightning bolt, one teal raindrop on each side, one small black curl inside the cloud, two magenta accent dashes by the bolt tip, and streaky marker texture","materials":["Drawing paper","Thick black felt-tip marker","Blue-violet, yellow, teal, and magenta markers"],"materialNote":"Use the thick felt tip for the cloud, bolt, drops, curl, and dashes. Let the black ink dry, then fill with one confident marker pass so small white paper streaks remain visible.","tipLabel":"Marker tip","steps":[{"name":"Shape the storm cloud","text":"Draw one broad puffy cloud with three top humps and a scalloped base. Leave a short gap at the bottom center for the lightning bolt.","tip":"Keep the two open ends near the base about one marker width apart."},{"name":"Start the lightning zigzag","text":"From the reserved center gap, draw two thick angular strokes down and right, leaving the lower end open for the next pointed turn.","tip":"Stop the two lower ends open so the final point has room to turn."},{"name":"Point the bolt downward","text":"From the open lower end, turn left in a sharp zigzag and pull a long pointed tip down. Return the second edge upward to close the bold bolt.","tip":"Make the lower tip long enough to read at thumbnail size; keep the two edges apart."},{"name":"Hang two raindrops","text":"Draw one separate chunky raindrop below the cloud on the left and one on the right. Keep both clear of the centered lightning bolt.","tip":"Balance the two drops at the same height and leave a clear gap around the bolt."},{"name":"Add a curl and sparks","text":"Draw one short curved cloud curl inside the left lobe. Place exactly two short comic dashes outside the bolt tip without touching the raindrops.","tip":"Keep the curl inside the cloud and the two dashes separate from the tip."},{"name":"Color the storm burst","text":"Fill the established cloud with blue-violet marker, the closed bolt with yellow, and both raindrops with teal. Add magenta to the two dashes and keep the cloud curl visible; do not move or add contours.","tip":"Pull marker strokes in one direction and leave a few tiny white streaks as paper highlights.","image":true}]},
  {"slug":"cartoon-cassette-tape","day":"140","date":"Sunday, October 11","isoDate":"2026-10-11","subject":"a cartoon cassette tape","headlineSubject":"a cassette tape","shortSubject":"a cartoon cassette tape","seoTitlePhrase":"a Cassette Tape","lessonTitle":"Let's draw a cassette tape","description":"Learn how to draw a cassette tape with a rounded shell, two reels, tape window, blank label, lower access panel, four screws, and bright marker color.","intro":"Start with one wide cassette shell, then space two reels inside a clear window. Add a blank label, lower access panel, and four corner screws before laying coral, teal, and yellow marker over the finished contours. This 20-minute doodle practices symmetry, nested shapes, and even marker fills.","time":20,"difficulty":"Easy","accent":"#eb655e","finished":"cartoon-cassette-tape-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one horizontal coral cassette tape with a yellow blank top label, teal central window, two white reels with dark blue hubs joined by a brown tape strip, a teal lower access panel with two dark holes, four white corner screws and a flat navy shadow","materials":["Drawing paper","Black felt-tip marker","Coral, teal, golden-yellow, warm-brown, and deep-navy markers"],"materialNote":"Ink the shell, window, two reels, hubs, label, access panel, two holes, four screws, and shadow with black felt tip. Let the lines dry before filling coral, teal, yellow, brown, and navy in uneven short strokes.","tipLabel":"Marker tip","steps":[{"name":"Outline the cassette","text":"Draw one wide rounded rectangle, keeping the top and bottom almost parallel and leaving a broad empty center.","tip":"Ghost the long top and bottom edges before inking and keep both short side corners equally rounded."},{"name":"Set the window and reels","text":"Inside the shell, draw one long rounded window. Place two equal reel circles, one on each side of its center, with matching margins.","tip":"Compare the open gaps at both ends of the window so the two reel circles feel balanced."},{"name":"Connect the tape","text":"Put one smaller hub circle inside each reel and draw one narrow tape line across the center of the window between them.","tip":"Touch the marker lightly around both tiny hubs, then run the brown strip only between the reels."},{"name":"Add the label and holes","text":"Draw one blank label panel above the window. Along the lower shell edge, outline one shallow trapezoid access panel and place exactly two dark circular holes inside it.","tip":"Keep the top label blank and count exactly two holes inside the shallow lower panel."},{"name":"Finish the hardware","text":"Add one tiny screw circle near each of the four shell corners, then a short flat oval shadow below the cassette.","tip":"Keep all four screw circles inside the shell corners and leave a clear paper gap above the shadow."},{"name":"Color the cassette","text":"Fill the existing shell coral and teal, the blank label golden yellow, and the tape path warm brown. Deepen the black outlines and navy shadow without adding new hardware or marks.","tip":"Let the black felt tip dry before filling broad regions with short uneven marker strokes.","image":true}]},
  {"slug":"cartoon-giraffe-portrait","day":"139","date":"Sunday, October 4","isoDate":"2026-10-04","subject":"a cartoon giraffe","headlineSubject":"a giraffe","shortSubject":"a cartoon giraffe portrait","seoTitlePhrase":"a Giraffe","lessonTitle":"Let's draw a giraffe","description":"Learn how to draw a cartoon giraffe with two ears, two ossicones, a sleepy side glance, four neck spots, a short mane, and bright marker color.","intro":"Build the long head-and-neck silhouette in one marker pass, attach ears and ossicones, then give this giraffe a sideways look and crooked two-tooth grin. Four spaced neck patches and a short mane make the portrait recognizable before golden marker color. This easy 20-minute doodle practices connected contours, repeated spots and directional fills.","time":20,"difficulty":"Easy","accent":"#e2aa2e","finished":"cartoon-giraffe-portrait-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker portrait of a left-facing golden-yellow giraffe with two coral inner ears, two round-tipped ossicones, one half-lidded eye looking sideways right, two black nostrils, a crooked two-tooth grin, four warm-brown neck patches, three small cheek freckles, and a short brown triangular mane with visible marker streaks","materials":["Drawing paper","Black felt-tip marker","Golden-yellow, warm-brown and coral-pink markers"],"materialNote":"Draw every contour with black felt tip and let it dry. Use short directional golden marker strokes inside the neck, brown inside the four spots and mane, and coral inside the ears; keep the two teeth white.","tipLabel":"Marker tip","steps":[{"name":"Shape the head and neck","text":"With a black felt tip, draw a long upright neck that widens into a rounded head. Push one blunt muzzle to the left and join it under the chin; leave four small open gaps at the top for two ears and two ossicones.","tip":"Pull the two neck edges in one relaxed pass. Count four tiny breaks across the top before lifting the marker."},{"name":"Attach ears and ossicones","text":"At the four top gaps, attach two leaf-shaped ears angled outward and two short stalks tipped with round ossicones between them. Keep the muzzle and neck in place.","tip":"Join each ear and stalk to an open top endpoint; count two ears and two round-ended stalks."},{"name":"Give it a side glance","text":"Inside the same head, draw one large round eye with a heavy half-closed upper lid and pupil looking sideways right. Add two solid black nostrils on the muzzle and an open crooked grin showing two square teeth.","tip":"Set the eye first, then keep the two nostril dots separate from the toothy smile."},{"name":"Place the neck spots","text":"Draw exactly four irregular dark-edged spots down the long neck, stepping them from the jaw to the shoulder and leaving clear gaps between them.","tip":"Count four separate patches from top to bottom; leave yellow space between every outline."},{"name":"Add mane and cheek marks","text":"Along the back of the neck, add a short row of little triangular mane tufts. Put three cheek freckles below the eye; keep both black nostril dots unchanged.","tip":"Keep the freckles small and well clear of the upper patch; let the mane lean out from the back edge."},{"name":"Color the giraffe","text":"Fill the existing head and neck golden yellow, the four spots and mane warm brown, and the inner ears soft pink. Keep the same black outlines, two nostril dots, teeth and freckles.","tip":"Pull color strokes along the long neck and stop before they cover the small cheek freckles.","image":true}]},
  {"slug":"cartoon-squeezed-paint-tube","day":"138","date":"Saturday, October 3","isoDate":"2026-10-03","subject":"a squeezed paint tube","headlineSubject":"a paint tube","shortSubject":"a squeezed paint tube","seoTitlePhrase":"a Paint Tube","lessonTitle":"Let's draw a paint tube","description":"Learn how to draw a squeezed paint tube with a folded crimp, ribbed cap, central drop label, thick felt-tip outlines, and bright marker color.","intro":"Draw a squeezed tube from its folded tail to a small ribbed cap, then place a single paint-drop label on the front. Ground the cap with a broken shadow and finish with bright, streaky marker fills. This easy 15-minute lesson practices a long tilted silhouette and clear attached parts.","time":15,"difficulty":"Easy","accent":"#e75245","finished":"cartoon-squeezed-paint-tube-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one diagonally squeezed coral paint tube with a folded upper crimp, attached violet cap with three black ribs, a yellow front label holding one turquoise paint drop, two white shine streaks, one tiny shine spot, and a broken black shadow","materials":["Drawing paper","Black felt-tip marker","Coral-red, warm-yellow, turquoise, and violet markers"],"materialNote":"Ink the complete tube, crimp, three-rib cap, label, single drop, and shadow first. Let the black marker dry, then fill coral, yellow, turquoise, and violet with visible strokes while keeping small shines white.","tipLabel":"Marker tip","steps":[{"name":"Draw the complete tube silhouette","text":"With black felt tip, draw one long tapered squeezed tube diagonally from upper left to lower right. Close its broad end with a folded crimp; at the narrow lower-right tip, attach a small squared cap with exactly three short ribs.","tip":"Set the cap on the same diagonal as the tube. Count three ribs before drawing anything inside the blank body."},{"name":"Place the paint label","text":"Inside the broad middle of the fixed tube, draw one rounded rectangular label following its tilt. Center one teardrop emblem inside, keeping a paper gap between the label and the tube edge.","tip":"Keep one clear paper gap between label and tube edge, and make the drop large enough to read at thumbnail size."},{"name":"Ground the paint tube","text":"Below the lower-right cap, place one short broken black shadow. Keep the crimp, three cap ribs, label, and drop fixed; leave the red body blank until the color step.","tip":"Keep the shadow short and directly under the cap. It should support the tube without becoming a dark puddle."},{"name":"Fill the marker colors","text":"Fill the established tube coral red, the label warm yellow, the single drop turquoise, and the cap deep violet. Leave two narrow shine streaks and one tiny shine spot as open paper on the tube, show directional marker strokes, and preserve the existing shadow and black contours.","tip":"Pull red strokes along the tube length and keep some paper grain. Count one drop, three cap ribs, two longer white streaks, and one tiny shine spot.","image":true}]},
  {"slug":"surprised-cartoon-pumpkin","day":"137","date":"Thursday, October 1","isoDate":"2026-10-01","subject":"a surprised cartoon pumpkin","headlineSubject":"a surprised pumpkin","shortSubject":"a surprised pumpkin","seoTitlePhrase":"a Surprised Pumpkin","lessonTitle":"Let's draw a surprised pumpkin","description":"Learn how to draw a surprised cartoon pumpkin with a squat lobed outline, curved ribs, wide eyes, round mouth, curling vine, and bright marker color.","intro":"Start with a broad pumpkin silhouette and leave a small gap for the stem. Add three curved form lines, a surprised face, one curling vine and leaf, then color the established shapes with orange and green marker. This quick lesson practices bold readable outlines and preserving small paper highlights.","time":15,"difficulty":"Easy","accent":"#ef7b27","finished":"surprised-cartoon-pumpkin-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one squat orange pumpkin with a thick green stem, three black form ribs, two tall eyes with dark pupils and white dots, one open round surprised mouth, one curling green vine and pointed leaf to the upper left, two white outer-lobe shine streaks, and a broken black oval shadow","materials":["Drawing paper","Black felt-tip marker","Orange and green markers"],"materialNote":"Draw the complete pumpkin, face, vine, leaf, and shadow with black felt tip. Let the outline dry before layering orange and green marker strokes; reserve the tiny pupil and mouth shines and two outer-lobe paper streaks.","tipLabel":"Marker tip","steps":[{"name":"Draw the pumpkin body","text":"With a black felt-tip marker, start at the top left of a small stem gap. Curve around a wide squat pumpkin in five gentle lobes, then return to the other side of that top gap; keep the middle open for the face.","tip":"Keep the pumpkin wider than it is tall. Leave a clean top gap so the stem can join two visible contour ends in Step 2."},{"name":"Set the stem and ribs","text":"Fit a short thick stem into the top gap. From its base, draw one curved rib toward each lower side and one short center rib that stops above the empty face area.","tip":"The center rib stops early to protect the face area. Let both side ribs bend with the round form rather than drawing straight stripes."},{"name":"Make the surprised face","text":"Place one tall rounded eye on each side of the short center rib, leaving them the same height. Ink one pupil inside each eye, reserving a small white dot. Below them, draw and fill one round surprised mouth with a small paper shine, clear of the side ribs.","tip":"Put the pupils slightly inward for a lively expression. Leave one tiny white paper dot in each pupil and the mouth before filling."},{"name":"Curl the vine and ground it","text":"From the stem's left side, sweep one vine outward and curl its tip. Attach one small pointed leaf along that vine, then draw a short broken oval shadow beneath the already finished pumpkin outline.","tip":"Start the vine at the stem, then make one loose curl. Its single leaf should attach to the vine rather than float beside it."},{"name":"Color the pumpkin","text":"Let the ink dry, then fill the existing pumpkin lobes with streaky orange marker and the stem, vine, and leaf with green. Keep both dark pupils, the dark mouth, their small white shines, and two paper streaks on the outer lobes clear; add no new outlines.","tip":"Overlap orange strokes lightly so the paper texture remains visible. The two white outer-lobe streaks are reserved paper, not added paint.","image":true}]},
  {"slug":"cartoon-spinning-top","day":"136","date":"Tuesday, September 29","isoDate":"2026-09-29","subject":"a spinning top","headlineSubject":"a spinning top","shortSubject":"a colorful cartoon spinning top","seoTitlePhrase":"a Spinning Top","lessonTitle":"Let's draw a spinning top","description":"Learn how to draw a colorful spinning top with a tilted rim, pointed body, round knob, three triangle marks, motion arcs, and textured marker color.","intro":"Start with the top’s broad rim and pointed body, then stack a small knob and curved pattern bands along the same centerline. Three bold triangles and paired motion marks make the toy read as spinning. This 20-minute marker lesson practices curved stripes on a rounded form and leaving a clean shine gap. Change the color order to make it your own.","time":20,"difficulty":"Easy","accent":"#ee775f","finished":"cartoon-spinning-top-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one colorful spinning top with an elliptical coral top, yellow round knob, yellow shaft with dark teal sides, teal body bands, three navy downward triangles with yellow gaps, one white oval shine on the upper-right band, two motion curves on each side, a broken oval shadow, uneven black ink edges, and visible marker streaks","materials":["Drawing paper","Black felt-tip marker","Coral, teal, navy, yellow, and gray markers"],"materialNote":"Draw the full outline and pattern with black felt tip, letting the ink dry before coloring. Use short overlapping coral, teal, navy, and yellow strokes so the paper texture stays visible; keep the shine oval uncolored.","tipLabel":"Marker tip","steps":[{"name":"Shape the spinning body","text":"Draw one wide, slightly tilted oval across the upper body. From its left and right ends, curve both sides inward to meet at a short point below the center.","tip":"Ghost the tilted oval once before inking; the point should sit below its center."},{"name":"Cap the center shaft","text":"Attach a narrow upright shaft to the oval center and cap it with one small round knob. Keep the knob directly above the pointed tip.","tip":"Compare knob and tip on the same vertical line so the toy can balance."},{"name":"Wrap two curved bands","text":"Follow the body curve to draw one band just below the rim and a second band above the point. Let both bands bend with the tilted oval.","tip":"Bend both stripes with the oval instead of drawing straight rules across the curved body."},{"name":"Mark the patterned middle","text":"Between the two curved bands, draw exactly three downward triangles and fill them dark. Leave the paper gaps between them, then outline one oval shine reserve at the upper-right edge of the top band.","tip":"Count three navy triangles and keep their yellow gaps open; stop the shine oval inside the upper band."},{"name":"Show the spin","text":"Outside each side of the top, sweep one long and one short open motion curve. Place one broken oval shadow beneath the tip, keeping a white gap between tip and shadow.","tip":"Sweep each motion line with one relaxed wrist movement and leave the shadow detached from the tip."},{"name":"Color the spinning top","text":"Fill the established top coral, the upper and lower body teal, the three dark triangles navy, and the gaps between them golden yellow. Color the round knob yellow and the shaft yellow with dark teal sides; leave the outlined band shine white and preserve both pairs of motion curves and the broken shadow.","tip":"Color from the outer edges inward and stop before the streaks flatten into a digital-looking fill.","image":true}]},
  {"slug":"cartoon-robot-vacuum-with-dust-swirl","day":"135","date":"Monday, September 28","isoDate":"2026-09-28","subject":"a robot vacuum","headlineSubject":"a robot vacuum","shortSubject":"a cartoon robot vacuum","seoTitlePhrase":"a Robot Vacuum","lessonTitle":"Let's draw a robot vacuum","description":"Learn how to draw a cartoon robot vacuum with a low oval shell, front bumper, top sensor, two wheels, a teal dust curl, and textured marker color.","intro":"Shape a low oval robot vacuum, add its raised sensor and tucked wheels, then sweep a small dust curl past the front bumper. This 20-minute marker lesson practices a confident ellipse, clean overlaps, and color strokes that follow the rounded shell. Try a different shell color once the form reads clearly.","time":20,"difficulty":"Intermediate","accent":"#e45d58","finished":"cartoon-robot-vacuum-with-dust-swirl-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one coral-red robot vacuum in three-quarter view with a dark blue front bumper, one gold top sensor, one small power button, two tucked wheel tabs, two white shell highlights, one teal dust curl, two black dust marks, a broken gray shadow, thick imperfect black outlines, and visible marker streaks","materials":["Drawing paper","Black felt-tip marker","Coral-red, deep-blue, golden-yellow, teal, and pale-gray markers"],"materialNote":"Use black felt tip for the housing, bumper, two controls, two wheels, two dust marks, and two shine boundaries. Keep two highlight shapes unfilled, let the outline dry, then pull coral and blue marker strokes around the established curves.","tipLabel":"Marker tip","steps":[{"name":"Shape the vacuum","text":"Draw one wide shallow oval for the vacuum body, then attach a curved bumper band along its front-right lower edge. Keep the band inside the body width.","tip":"Ghost the long oval twice before touching the felt tip down, then leave the right side broad enough for the bumper."},{"name":"Place the controls","text":"Set a small round sensor slightly behind the front edge of the housing and a smaller power button to its left. Leave clear space between them.","tip":"Keep the sensor separate from the outer shell edge so it reads as a raised disc."},{"name":"Set the wheels","text":"Tuck one short wheel tab under the left lower edge and one under the right lower edge. Keep both mostly hidden beneath the housing.","tip":"Check that both tabs peek below the body without turning into large exposed wheels."},{"name":"Curl the dust trail","text":"Starting just right of the bumper, sweep a loose open teal curl outward, leaving its center white. Place exactly two black dust marks in the gap: one paired blot and one single dot.","tip":"Keep the curl open and count the paired blot as one mark plus one separate dot, not a trail of random specks."},{"name":"Reserve shine and shadow","text":"Mark two short shine gaps on the upper shell. Below the two wheel tabs, lay one broken shadow that stays narrower than the body.","tip":"Draw the shine boundaries inside the shell and leave them white; keep the shadow lighter than the wheels."},{"name":"Color the cleaning run","text":"Fill the existing housing coral, bumper deep navy, sensor and power button golden yellow, dust curl teal, and shadow pale gray. Reinforce only established black contours and preserve the two shine gaps.","tip":"Fill from the outer edge inward so the marker streaks follow the oval. Stop before the red becomes a smooth digital block.","image":true}]},
  {"slug":"cartoon-rubber-duck","day":"134","date":"Sunday, September 27","isoDate":"2026-09-27","subject":"a rubber duck","headlineSubject":"a rubber duck","shortSubject":"a cartoon rubber duck","seoTitlePhrase":"a Rubber Duck","lessonTitle":"Let's draw a rubber duck","description":"Learn how to draw a cheerful rubber duck with a round head, two-lobed beak, plump body, upturned tail, wing, two water ripples, and bright marker color.","intro":"Start with one broad head arc, attach a small eye and beak, then sweep the body back to an upturned tail. A simple wing and two teal water marks make the duck read at thumbnail size. This easy 15-minute marker lesson practices connected curves, clean attachments, and visible felt-tip texture.","time":15,"difficulty":"Easy","accent":"#ecae28","finished":"cartoon-rubber-duck-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one right-facing sunny-yellow rubber duck with a round head, one black oval eye, one orange two-lobed beak, one plump body, one small raised tail, one broad wing with one short inner feather stroke, two separate teal water ripples below, thick imperfect black outlines, and visible marker streaks","materials":["Drawing paper","Black felt-tip marker","Sunny-yellow, orange, and teal markers"],"materialNote":"Use black felt tip for the head, beak, eye, body, tail, and wing. Draw two teal ripples beneath the finished silhouette, let outlines dry, and fill yellow and orange in visible loose strokes while preserving small paper gaps.","tipLabel":"Marker tip","steps":[{"name":"Round the duck head","text":"Draw a generous rounded head high on the right, leaving both lower ends open: the left end will meet the back and the right end will meet the chest.","tip":"Keep the head a little larger than the later wing and leave enough room on the right for the beak."},{"name":"Set beak and eye","text":"Attach a short two-lobed beak to the head’s right edge and place one small oval eye above and just behind it.","tip":"Let the two beak lobes share the same head edge; one eye keeps the expression simple."},{"name":"Sweep the body and tail","text":"From the head’s open lower-left edge, sweep a broad back curve toward an upturned tail point at left; return along a low belly curve to the head base.","tip":"Pull the back and belly in relaxed arcs, keeping the tail point small and the chest round."},{"name":"Float the wing","text":"Inside the body, draw one broad rounded wing that curves back toward the tail, then add one short curved feather stroke inside its rear half.","tip":"Leave clear yellow space between the wing outline and body edge so the two shapes read separately."},{"name":"Set the bath ripples","text":"Below the duck, make one short broken teal-marker ripple on the left and a longer broken teal-marker ripple on the right, leaving open water between them.","tip":"Use two loose teal strokes rather than a closed pool shape; the duck should still look like the main subject."},{"name":"Color the duck","text":"Fill the existing head, body, tail, and wing warm yellow with visible marker streaks; color the beak orange and preserve both teal ripples and small paper highlights.","tip":"Move the yellow marker with the round head and broad body; leave dry-paper streaks so the fill feels hand-drawn.","image":true}]},
  {"slug":"cartoon-sushi-roll","day":"133","date":"Saturday, September 26","isoDate":"2026-09-26","subject":"a sushi roll","headlineSubject":"a sushi roll","shortSubject":"a cartoon sushi roll","lessonTitle":"Let's draw a sushi roll","description":"Learn how to draw a sushi roll with a bold seaweed wrap, round rice ring, three colorful fillings, three rice marks, and textured marker color.","intro":"Build one front-view sushi roll from two nested circles, then tuck salmon, cucumber, and carrot into the open middle. Three small rice marks, a white seaweed glint, and bright marker fill make the food read at a glance. This 20-minute lesson practices even rings, clear filling shapes, and controlled felt-tip color.","time":20,"difficulty":"Easy","accent":"#f07d5d","finished":"cartoon-sushi-roll-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one face-free front-view cartoon sushi roll with a thick deep-navy seaweed ring, pale cream rice, one coral salmon block with two pale streaks, one green cucumber wedge with light seed marks, one orange carrot triangle, exactly three black rice-grain marks at left, top, and right, one white glint on the lower-right wrap, visible marker texture, and one short broken black ground shadow","materials":["Drawing paper","Black felt-tip marker","Coral, green, orange, deep-navy, and pale-cream markers","White gel pen"],"materialNote":"Use black felt tip for the nested circles, three filling outlines, rice marks, and short shadow. Let it dry, then use coral, green, orange, navy, and pale cream in visible strokes; finish with one small white gel-pen glint on the wrap.","tipLabel":"Marker tip","steps":[{"name":"Circle the seaweed wrap","text":"With a black felt tip, make one generous circle that is slightly uneven like a hand-rolled sushi piece. Leave the center open for the rice and filling.","tip":"Turn the paper as you draw; a slightly uneven circle feels hand rolled, but keep the opening generous."},{"name":"Mark the rice ring","text":"Follow the outer circle with a second smaller curve, leaving a fairly even dark seaweed band. Keep a broad white rice ring inside that band and an open center for the filling.","tip":"Keep the inner curve round and centered so the seaweed wrap reads as one even dark band."},{"name":"Place three fillings","text":"Inside the open middle, draw a rounded salmon block on the left. Tuck a curved cucumber wedge against its right edge and a small carrot triangle directly beneath the two, leaving white rice around all three.","tip":"Let the three fillings touch in the middle but keep a cushion of white rice around them."},{"name":"Add three rice marks","text":"Put one short rice-grain dash in the left rice band, one near the top, and one on the right. Keep them off the fillings and out of the dark seaweed wrap.","tip":"Three marks are enough to explain the rice without making the little roll look speckled."},{"name":"Add the glint and shadow","text":"Add one short curved white gel-pen glint on the lower-right seaweed band. Place a small broken black marker shadow under the roll, centered beneath the outer circle, without moving the rice or fillings.","tip":"Wait for the black wrap to dry before adding the white glint; keep the shadow short and broken."},{"name":"Color the sushi roll","text":"Fill the outer seaweed band deep navy-black, the salmon coral with two pale streaks, the cucumber green with a few light seed marks, and the carrot orange. Leave the rice ring mostly white with light cream marker dashes, and preserve the three black grain marks, white nori glint, and broken shadow.","tip":"Fill with strokes that follow each shape; leave open paper showing through the salmon and cucumber.","image":true}]},
  {"slug":"cartoon-seahorse-with-curled-tail","day":"132","date":"Friday, September 25","isoDate":"2026-09-25","subject":"a cartoon seahorse","headlineSubject":"a cartoon seahorse","shortSubject":"a seahorse with a curled tail","seoTitlePhrase":"a Cartoon Seahorse","lessonTitle":"Let's draw a cartoon seahorse","description":"Learn how to draw a cartoon seahorse with a spiral tail, scalloped dorsal fin, three crest bumps, banded belly, three bubbles, bold felt-tip outlines, and bright marker fills.","intro":"Draw one cheerful left-facing seahorse from its tube snout and curved body, then curl the tail and attach the fins. Add the big eye, three head bumps, banded belly, and three bubbles before filling the established shapes with streaky coral, yellow, teal, and blue marker. This 20-minute lesson practices connected curves and clean foreground overlap.","time":20,"difficulty":"Easy-medium","accent":"#f47953","finished":"cartoon-seahorse-with-curled-tail-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one left-facing coral-orange cartoon seahorse with a thick inward-spiral tail, one teal scalloped dorsal fin, one teal fan-shaped pectoral fin, three rounded head crest bumps, one large eye, four pale-yellow belly bands divided by three black curves, two black cheek spots, exactly three blue bubbles beside the snout, thick imperfect black contours and visible white-paper marker streaks","materials":["Drawing paper","Black felt-tip marker","Coral-orange, pale-yellow, teal, and light-blue markers"],"materialNote":"Use the black felt tip for the connected seahorse silhouette, tail, fins, eye, crest, belly boundary and dividers, cheek spots, and three bubbles. Let the ink dry before filling each established region with directional marker strokes and leaving small white-paper gaps.","tipLabel":"Marker tip","steps":[{"name":"Draw the head and body","text":"Start with a short tube snout pointing left, curve up over the forehead and back of the head, then sweep down through a rounded torso. Return along the belly, leaving its lower end open for the curled tail.","tip":"Make the tube snout short enough that the rounded head remains the main shape. Stop both lower body ends at the same height."},{"name":"Curl the tail","text":"From the open lower body, draw a broad tail that curls once inward to a rounded tip. Attach one scalloped fin to the upper back and give it three short ribs, keeping the torso edge clear.","tip":"Let the tail turn once and leave its inner spiral open. Keep the dorsal fin behind the back line so it reads as attached."},{"name":"Give it a face and crest","text":"Place one round eye above the snout with a small dark pupil. Build exactly three short crest bumps along the crown, rooted in the head rather than floating above it.","tip":"Count exactly three crest bumps. Put the eye above the snout and leave one tiny unfilled glint in the pupil."},{"name":"Band the belly","text":"From below the jaw, curve an inner belly boundary toward the tail base. Cross it with three short curved dividers to make four broad bands. Attach one small fan-shaped pectoral fin behind the neck.","tip":"The inner belly line needs to stay inside the body. Space the three dividers so the four color bands remain broad enough for a marker tip."},{"name":"Add bubbles and cheek spots","text":"Draw exactly three simple bubbles rising beside the snout, then place two small spots on the cheek. Reinforce the existing outer contour with a black felt tip, keeping the inside bands lighter.","tip":"Keep all three bubbles clear of the snout. Two cheek spots are enough; extra spots would crowd the large eye."},{"name":"Color the seahorse","text":"Fill the established body coral orange, the belly bands pale yellow, the dorsal and pectoral fins teal, and the three bubbles light blue. Leave a little white paper in each region and strengthen only the existing black edges.","tip":"Color from each outline inward with slightly uneven strokes. Count three head bumps, three bubbles, and four yellow belly bands before stopping.","image":true}]},
  {"slug":"cartoon-garden-gloves-with-leaf","day":"131","date":"Sunday, September 20","isoDate":"2026-09-20","subject":"garden gloves","headlineSubject":"garden gloves","shortSubject":"cartoon garden gloves with a leaf","seoTitlePhrase":"Garden Gloves","lessonTitle":"Let's draw garden gloves","description":"Learn how to draw cartoon garden gloves with crossed cuffs, palm panels, visible stitches, one leaf, thick outlines, and bright marker color.","intro":"Cross one coral garden glove in front of a teal partner, add simple cuff and palm reinforcement, then set one bright leaf beside the pair. This easy 20-minute marker lesson practices repeated hand shapes, clear foreground overlap, countable stitch marks, open-paper highlights, and saturated felt-tip fills with visible handmade streaks.","time":20,"difficulty":"Easy","accent":"#12aeb4","finished":"cartoon-garden-gloves-with-leaf-finished-v1.jpg","finishedAlt":"Handmade face-free felt-tip marker drawing of exactly two crossed garden gloves with one coral foreground glove leaning left, one teal rear glove leaning right, four rounded fingers and one thumb on each glove, one curved palm reinforcement panel per glove, two golden-yellow cuff bands, exactly three black stitch dashes on the foreground cuff and two visible dashes on the partly covered rear cuff, exactly two open-paper curved highlights, one separate bright-green pointed leaf with a dark branching vein pattern, thick imperfect black outlines, visible marker streaks, and one broken deep-navy ground shadow","materials":["Drawing paper","Black felt-tip marker","Coral, teal, golden-yellow, bright-green, and deep-navy markers"],"materialNote":"Use black felt tip for both glove silhouettes, two cuff bands, two palm panels, five visible stitches, leaf, highlights, and shadow. Let the outlines dry, then fill coral, teal, yellow, green, and navy in one directional pass while leaving both paper highlights open.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the foreground glove","text":"Start at the open cuff edge, sweep around one thumb, then build four rounded finger bumps from shortest to tallest before returning to the cuff. Keep the palm broad and tilt the glove slightly left.","tip":"Pull each finger as one relaxed arch. Count four finger bumps plus one thumb before closing the cuff."},
    {"name":"Cross the rear glove behind","text":"Begin the rear cuff to the right, curve around its thumb and four rounded fingers, and stop every hidden line at the foreground glove. Let the two cuffs cross without drawing through the front palm.","tip":"Trace the rear outline until it reaches the front glove, lift the marker, then resume only where the edge becomes visible again."},
    {"name":"Band the cuffs and palms","text":"Close each cuff with one broad band, then curve one simple reinforcement panel across each palm. Keep both panel seams inside the glove outlines and stop the rear panel where the foreground glove covers it.","tip":"Echo each palm curve rather than drawing two flat patches. The foreground cuff should still cover the rear cuff at the crossing."},
    {"name":"Place the leaf and stitches","text":"Draw one pointed leaf beside the crossed cuffs with one short stem and a simple branching vein pattern. Add exactly three short stitch dashes inside the foreground cuff and two visible dashes inside the partly covered rear cuff.","tip":"Count three front stitches and two rear stitches. Keep the separate leaf close enough to join the composition without touching the gloves."},
    {"name":"Set the bright marker color","text":"Reserve one curved paper highlight inside each glove, then add one low broken shadow under the cuffs and leaf. Fill the foreground glove coral, the rear glove teal, both cuff bands golden yellow, and the leaf green with visible marker streaks.","tip":"Pull marker strokes from cuff toward fingertips, color around both white highlights, and leave a few dry-paper streaks in every broad fill."},
    {"name":"Reinforce the ready-to-work finish","text":"Reinforce the existing glove outlines, two palm panels, two cuff bands, five visible stitch dashes, leaf veins, and broken shadow. Even the coral, teal, yellow, and green fills while preserving both paper highlights and adding no new shapes.","tip":"Count two gloves, two palm panels, two cuffs, five visible stitches, two highlights, and one leaf, then stop before repeated passes flatten the marker texture.","image":true}
  ]},
  {"slug":"cartoon-pirate-spyglass","day":"130","date":"Saturday, September 19","isoDate":"2026-09-19","subject":"a pirate spyglass","headlineSubject":"a pirate spyglass","shortSubject":"a cartoon pirate spyglass","seoTitlePhrase":"a Pirate Spyglass","lessonTitle":"Let's draw a pirate spyglass","description":"Learn how to draw a cartoon pirate spyglass with a tapered barrel, two telescoping tubes, lens shine, wrist loop, thick outlines, and bright marker color.","intro":"Build one face-free pirate spyglass from a long tapered barrel, then attach its wide lens, two telescoping rear tubes, and rounded eyepiece before adding simple collars, grip stripes, a wrist loop, shine, and a broken shadow. This easy 20-minute marker lesson practices drawing aligned cylinders, repeating diagonal details, clean attachments, and bright felt-tip fills with visible handmade streaks.","time":20,"difficulty":"Easy","accent":"#f2aa22","finished":"cartoon-pirate-spyglass-finished-v1.jpg","finishedAlt":"Handmade face-free felt-tip marker drawing of one pirate spyglass tilted from lower right toward upper left with one coral tapered main barrel, exactly three black diagonal grip stripes, one wide golden-yellow front lens ring, one deep-aqua lens with one large open-paper crescent reflection, exactly two teal telescoping rear tubes, exactly two golden-yellow joint collars, one rounded teal eyepiece, one deep-navy wrist cord attached with one knot and forming one open loop, exactly three golden-yellow four-point sparkle bursts, exactly two open-paper hardware highlights, thick imperfect black outlines, visible marker streaks, and one broken deep-navy shadow made from three loose patches","materials":["Drawing paper","Black felt-tip marker","Coral, teal, deep-aqua, golden-yellow, and deep-navy markers"],"materialNote":"Use black felt tip for the barrel, lens ring, two rear tubes, eyepiece, two collars, three grip stripes, cord, knot, loop, lens crescent, two highlight reserves, three sparkles, and shadow. Let outlines dry, then pull marker strokes along the diagonal form while preserving the open-paper shine.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the spyglass barrel","text":"Pull two long slightly bowed lines from a wide opening at the upper left toward a narrower opening at the lower right, then join each opening with a shallow oval curve.","tip":"Ghost both long edges before touching down. Keep the end curves in the same angle family so the barrel reads as one tapered cylinder."},
    {"name":"Extend the lens and tubes","text":"Echo the wide front oval to make one thick lens ring. From the narrow rear opening, attach exactly two shorter narrowing tubes in the same diagonal, then cap them with one small rounded eyepiece.","tip":"Work from wide to narrow and trace each attachment with your finger. Count two rear tube sections before closing the eyepiece."},
    {"name":"Collar and wrap the grip","text":"Curve exactly two narrow collars across the barrel and tube joints behind the front lens ring. On the main barrel, place exactly three short diagonal stripes with open paper between them.","tip":"Rotate the page so each collar follows its nearby oval end. Count two collars and three grip stripes before darkening the marks."},
    {"name":"Tie on the wrist loop and shine","text":"From the eyepiece base, pull one cord into a single open loop and close it with one small knot. Fill the lens deep aqua around one white crescent, reserve exactly two narrow hardware highlights, and place exactly three small golden four-point sparkles around the lens.","tip":"Draw the loop in one relaxed pass and close it at the same knot. Color around the crescent and two highlight gaps instead of trying to add white after the marker dries."},
    {"name":"Ground the spyglass","text":"Sweep one broad deep-navy shadow beneath the spyglass as three loose marker patches. Leave paper gaps between the patches and keep the wrist loop, aqua lens, white crescent, two highlights, and three golden sparkles unchanged.","tip":"Pull the three shadow patches in the spyglass direction. Keep their edges broken and stop well before the wrist loop."},
    {"name":"Color the lookout finish","text":"Fill the main barrel coral, both rear tubes teal, and the front lens ring plus two joint collars golden yellow. Deepen the established navy cord and shadow, leave the aqua lens, white crescent, two hardware highlights, and three golden sparkles unchanged, and add no new shapes.","tip":"Fill from each black edge inward so the marker streaks follow the long tube direction. Count three grip stripes, two collars, two tubes, two highlights, and three sparkles, then stop while the paper texture still shows.","image":true}
  ]},
  {"slug":"cartoon-laundry-basket-with-striped-socks","day":"129","date":"Friday, September 18","isoDate":"2026-09-18","subject":"a laundry basket","headlineSubject":"a laundry basket","shortSubject":"a cartoon laundry basket with striped socks","seoTitlePhrase":"a Laundry Basket","lessonTitle":"Let's draw a laundry basket","description":"Learn how to draw a cartoon laundry basket with two handles, woven bands, two striped socks, a folded towel, thick outlines, and bright marker color.","intro":"Build one cheerful laundry basket from a wide oval opening and rounded body, then add two handles and a simple woven rhythm before draping two striped socks and one folded towel over the rim. This easy 20-minute marker lesson practices repeated spacing, clear foreground overlaps, exact pattern counts, and saturated felt-tip color with visible handmade streaks.","time":20,"difficulty":"Easy","accent":"#16aeb4","finished":"cartoon-laundry-basket-with-striped-socks-finished-v1.jpg","finishedAlt":"Handmade face-free felt-tip marker drawing of one front-facing teal laundry basket with exactly two oval side handles, three broad horizontal weave rows, four aligned vertical divider routes, one coral sock and one golden-yellow sock draped over the rear rim with exactly three deep-navy curved stripes each, one violet folded towel between them with one dark stitched edge, exactly two open-paper highlights on the lower basket front, thick imperfect black outlines, visible marker streaks, and one broken deep-navy ground shadow","materials":["Drawing paper","Black felt-tip marker","Teal, coral, golden-yellow, violet, and deep-navy markers"],"materialNote":"Use black felt tip for the basket, two handles, weave, two socks, towel, six stripes, stitch marks, two highlight reserves, and shadow. Let the outline dry, then pull bright marker strokes through only the established regions while preserving both white highlights.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the laundry basket","text":"Draw one wide shallow oval for the opening, then drop two gently sloping sides and join them with one rounded lower edge to make the basket body.","tip":"Ghost the oval twice before touching down. Keep the lower edge a little flatter than the opening so the basket feels planted."},
    {"name":"Build the woven basket","text":"Attach exactly two oval handles at the left and right rim, then cross the basket front with exactly three broad horizontal bands and four short vertical dividers.","tip":"Place the two long horizontal separators first, then align four divider routes through the three rows. Count both handles before moving on."},
    {"name":"Drape the clean laundry","text":"Drape exactly two separate socks over the rear rim and tuck one folded towel between them, stopping every hidden rim line at the laundry edges.","tip":"Draw the foreground socks and towel over the rim, then restart visible rim segments in the gaps. Keep both side handles clear."},
    {"name":"Stripe the socks","text":"Wrap exactly three curved stripes around each sock, then add one short stitched edge across the established folded towel without changing any overlap.","tip":"Curve every stripe with its sock and keep the gaps even. Count three on the left and three on the right before darkening the towel stitches."},
    {"name":"Reserve shine and shadow","text":"Reserve exactly two small open-paper highlights on the basket front and place one broken deep-navy shadow beneath the lower edge, keeping both handles, both socks, and all six stripes clear.","tip":"Place one highlight low on each side of the basket for an easy final count. Leave three paper breaks through the navy ground shadow."},
    {"name":"Color the laundry-day finish","text":"Fill the established basket teal, one sock coral, the other golden yellow, the towel violet, and the same stripe bands and shadow deep navy. Leave both highlights open and add no new shapes.","tip":"Pull teal strokes around the basket curve and color each sock from cuff to toe. Count two handles, two socks, six stripes, one towel, and two highlights, then stop while the marker grain still shows.","image":true}
  ]},
  {"slug":"cartoon-sea-turtle-swimming","day":"128","date":"Thursday, September 17","isoDate":"2026-09-17","subject":"a sea turtle","headlineSubject":"a sea turtle","shortSubject":"a cartoon sea turtle swimming","lessonTitle":"Let\'s draw a sea turtle","description":"Learn how to draw a cartoon sea turtle with four flippers, five shell scutes, a curious side-eye expression, bubbles, water swooshes, bold outlines, and bright marker color.","intro":"Build one swimming sea turtle from a tilted shell-and-head outline, connect exactly four flippers, and divide the shell into five bold scutes before adding a curious almond eye, spotted skin, bubbles, and water motion. This easy 20-minute marker lesson practices reserved attachment gaps, countable shell structure, expressive profile details, and saturated felt-tip color with visible handmade streaks.","time":20,"difficulty":"Easy","accent":"#14aeb6","finished":"cartoon-sea-turtle-swimming-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one cheerful cartoon sea turtle swimming toward the upper right with one teal head and curved neck, one tiny open coral diamond mouth, one large almond side eye with a high pupil, one raised curved brow, one domed shell with a deep-navy rim and exactly five large scutes colored coral and golden yellow, exactly four attached teal flippers with dark seams and navy spots, one small pointed tail, exactly three aqua bubbles, exactly two aqua water swooshes, exactly two open-paper shell highlights, thick imperfect black outlines, and visible directional marker texture","materials":["Drawing paper","Black felt-tip marker","Teal, deep-navy, coral, golden-yellow, and aqua markers"],"materialNote":"Use black felt tip for the direct shell, head, mouth notch, four flippers, tail, five scutes, face, seams, spots, bubbles, and swooshes. Let the outline dry, then pull teal, navy, coral, yellow, and aqua strokes along the established forms while leaving both shell highlights open.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the shell and head","text":"Draw one broad domed oval shell tilted slightly upward, leaving exactly four short gaps around its edge for the flippers. From the front opening, connect a curved neck to one small rounded head pointing toward the upper right, notch one tiny open diamond mouth into the face edge, and close the rear with one small pointed tail.","tip":"Keep the shell wide and the head small. Count four empty attachment gaps before closing the tail so each flipper has a clear final position."},
    {"name":"Attach four flippers","text":"At the four reserved shell gaps, attach exactly four separate tapered flippers: two broad front flippers and two shorter rear flippers. Keep every attachment visibly connected and leave the small tail unchanged.","tip":"Work one gap at a time and trace each flipper back into the shell edge. The two front flippers can sweep farther than the two rear ones."},
    {"name":"Add the face and five scutes","text":"Place one large almond eye on the visible side of the head with its pupil high and forward, then add one raised curved brow. Keep the tiny diamond mouth unchanged, echo the shell with one inner rim, and draw exactly five large curved scutes that fit together without crossing it.","tip":"Use the high pupil and lifted brow for a curious look. Count five separate shell compartments before moving on."},
    {"name":"Build the turtle texture","text":"Draw one curved seam inside each of the four flippers and scatter small round spots across the head, neck, and flippers. Keep the eye, mouth, inner rim, five scutes, tail, and every attachment clear.","tip":"Curve each seam with its flipper and vary the spot sizes. Leave open paper between spots so the teal fill will still read clearly."},
    {"name":"Add bubbles and water motion","text":"Draw exactly three round bubbles above the head, exactly two curved aqua water swooshes behind the rear flippers, and reserve exactly two small open-paper highlights inside the established shell. Change no turtle contour.","tip":"Group the bubbles as three different sizes and keep the two swooshes separate. Place one highlight high on the shell and one lower for an easy final count."},
    {"name":"Color the swimming turtle","text":"Fill the established skin with bright teal, the shell rim with deep navy, the five scutes with coral and golden yellow, and the spots with navy. Deepen the existing aqua bubbles and swooshes, leave both shell highlights open, and add no new contours.","tip":"Pull marker strokes along each flipper and shell compartment. Count four flippers, five scutes, three bubbles, two swooshes, and two highlights, then stop while the texture still looks handmade.","image":true}
  ]},
  {"slug":"cartoon-hair-dryer","day":"127","date":"Wednesday, September 16","isoDate":"2026-09-16","subject":"a hair dryer","headlineSubject":"a hair dryer","shortSubject":"a cartoon hair dryer","seoTitlePhrase":"a Hair Dryer","lessonTitle":"Let's draw a hair dryer","description":"Learn how to draw a cartoon hair dryer with a tapered housing, handle, six-slot intake, controls, curling power cord, airflow, thick outlines, and bright marker color.","intro":"Build one face-free hair dryer from a long tapered housing, then attach its handle and round intake before adding six vent slots, two controls, a curling cord, and three airflow swooshes. This 20-minute easy-medium marker lesson practices connected silhouettes, repeated radial spacing, clean attachments, and bright directional fills with visible felt-tip grain.","time":20,"difficulty":"Easy-medium","accent":"#ef654f","finished":"cartoon-hair-dryer-finished-v1.jpg","finishedAlt":"Handmade face-free felt-tip marker drawing of one left-facing coral cartoon hair dryer with one long tapered housing, one teal nozzle ring, one attached teal slanted handle, one warm-yellow round rear intake containing exactly six deep-navy radial vent slots, exactly two warm-yellow handle controls, one deep-navy power cord attached at the handle base and curling once into one two-prong plug, exactly three deep-navy airflow swooshes, exactly two open-paper housing highlights, thick imperfect black outlines, visible marker streaks, and one broad broken deep-navy ground shadow","materials":["Drawing paper","Black felt-tip marker","Coral, teal, warm-yellow, and deep-navy markers"],"materialNote":"Use black felt-tip for the housing, nozzle, handle, intake, six slots, two controls, cord, plug, airflow, highlights, and shadow. Let the outline dry, then pull coral and teal strokes along the established forms while preserving the two highlight gaps.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the dryer housing","text":"Draw one long rounded housing across the upper half of the page, then taper its left end into one short open nozzle. Keep the lower middle edge clear for the handle and leave open paper at the right end for the intake.","tip":"Ghost the long upper curve twice, then pull it in one confident pass. The open lower gap and blank rear end reserve later attachments without erasing keeper lines."},
    {"name":"Attach the handle and intake","text":"Attach one slightly forward-slanting handle beneath the housing, widening it gently toward the base. Close the right end of the housing with one large round intake and keep its center blank for later vent slots.","tip":"Trace the handle into both housing attachment points before closing its base. Keep the intake circle taller than the handle is wide so the tool reads clearly at thumbnail size."},
    {"name":"Cut the vents and nozzle ring","text":"Wrap one narrow ring around the left nozzle opening. Inside the round rear intake, place exactly six short slots radiating from the center while keeping an even paper gap between neighbors.","tip":"Place top and bottom slots first, then add the four diagonals. Count six before darkening them, and rotate the page if that keeps the marks evenly aimed."},
    {"name":"Wire the controls and cord","text":"Place exactly two small controls down the handle front. From the handle base, pull one cord downward into a single loose curl and finish it with one simple two-prong plug, keeping the cord behind the dryer silhouette.","tip":"Ghost the cord curl once before touching down, then draw it as one relaxed route from handle to plug. Let the plug float beyond the curl without crossing the handle."},
    {"name":"Send out the airflow","text":"Sweep exactly three separate curved airflow lines from the nozzle toward the left. Reserve exactly two small open-paper highlights on the housing, then place one broad broken shadow beneath the dryer without touching the cord.","tip":"Pull the three airflow curves in the nozzle direction and vary their lengths slightly. Color around the two highlight shapes and leave paper gaps through the navy shadow."},
    {"name":"Blow in the marker color","text":"Fill the established housing coral, the handle and nozzle ring teal, the intake and two controls warm yellow, and the cord, plug, airflow, and broken shadow deep navy. Leave both highlights open, strengthen existing black contours, and add no new shapes.","tip":"Pull marker strokes lengthwise along the housing and down the handle. Count six vent slots, two controls, three airflow swooshes, and two highlights, then stop while the felt-tip grain still shows.","image":true}
  ]},
  {"slug":"cartoon-monkey-with-a-banana","day":"126","date":"Tuesday, September 15","isoDate":"2026-09-15","subject":"a monkey","headlineSubject":"a monkey with<br>a banana","shortSubject":"a cartoon monkey with a banana","seoTitlePhrase":"a Monkey","lessonTitle":"Let's draw a monkey","description":"Learn how to draw a cartoon monkey holding a banana with mismatched eyes, a toothy grin, gripping hands, curled tail, seated legs, bold outlines, and bright marker color.","intro":"Give one seated monkey a cheeky side-eye, a squint, and a two-tooth grin before placing its banana first and wrapping the body behind that foreground prop. This 20-minute intermediate marker lesson practices expressive face variation, foreground-first overlap, mirrored grips, and directional color while keeping the result playful and attainable.","time":20,"difficulty":"Intermediate","accent":"#ef9e2f","finished":"cartoon-monkey-with-a-banana-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one seated warm-brown cartoon monkey holding exactly one golden-yellow banana with orange lower edge, one wide eye with a sideways pupil and white highlight, one crescent squint eye, one raised eyebrow, exactly two nostrils, one off-center grin with exactly two square teeth, exactly two round ears, one three-point hair tuft with small paper gaps, exactly two peach hands, exactly two bent legs with peach feet, one peach belly patch, one long brown tail curled into one open spiral, exactly three banana peel seams, thick imperfect black outlines, visible marker streaks, and one broad broken teal ground shadow","materials":["Drawing paper","Black felt-tip marker","Warm-brown, peach, golden-yellow, orange, and teal markers"],"materialNote":"Use black felt-tip for the head, expression, banana, arms, hands, torso, tail, legs, belly patch, peel seams, and shadow edges. Let the outline dry, then pull brown, peach, yellow, orange, and teal strokes along each established form while leaving a few open-paper gaps.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the monkey face","text":"Draw one lopsided round head, then overlap its lower half with one smaller wide muzzle oval. Keep the top, both sides, and all paper below the head open for the ears, hair, body, and banana.","tip":"Pull the head in two relaxed arcs, then make the muzzle wider than it is tall. The off-center overlap leaves room for the side-eye later."},
    {"name":"Build the cheeky expression","text":"Attach exactly two round ears at slightly different heights and add one three-point tuft above the forehead. Draw one wide oval eye looking sideways, one narrow crescent eye, one raised eyebrow, two nostril dots, and one off-center open grin with exactly two square teeth.","tip":"Ink the wide eye first, aim its pupil toward the squint, then keep the grin low in the muzzle. Mismatched eyes, one brow, and two teeth prevent the default dot-eye smile."},
    {"name":"Place the banana and hands","text":"Below the muzzle, draw one upward-curving banana with a short stem at each end. Attach exactly two arms from beneath the head and close exactly two simple hands around the banana ends, stopping every arm line at the prop edge.","tip":"Ghost the banana swoop twice, then pull both long curves in confident passes. Draw the foreground fruit before the body so no keeper line needs erasing."},
    {"name":"Wrap the torso behind the snack","text":"From beneath the head, curve the torso sides down around the outside of both arms and join them with a low rear body curve behind the banana. From the lower rear body, sweep one long tail outward and curl its tip into one open spiral.","tip":"Trace the torso around the hands and banana without crossing them. Rotate the page for the tail so its single spiral stays open and easy to read."},
    {"name":"Seat the legs and add finish marks","text":"Attach exactly two bent seated legs beneath the torso with one simple foot each, letting them overlap the lower body edge. Curve one belly patch behind the banana, add exactly three short peel seams along the fruit, and fill one broad broken ground shadow beneath the feet with teal marker.","tip":"Compare the two foot shapes and keep the belly patch centered between them. Count three peel seams, then leave several paper breaks in the teal shadow."},
    {"name":"Color the banana-break finish","text":"Fill the established monkey warm brown, the muzzle, ear centers, belly patch, hands, and feet peach, and the one banana golden yellow with orange along its lower edge. Keep the same teal shadow and eye highlight, leave a few small paper gaps in the brown tuft and fur, and strengthen existing black contours without adding shapes.","tip":"Pull brown strokes with the round head and along the tail curl, then fill the banana lengthwise. Keep the two teeth, eye glint, and marker grain bright, and feel free to swap the palette on your next monkey.","image":true}
  ]},
  {"slug":"cartoon-passenger-airplane-in-flight","day":"125","date":"Monday, September 14","isoDate":"2026-09-14","subject":"an airplane","headlineSubject":"an airplane","shortSubject":"a passenger airplane","seoTitlePhrase":"an Airplane","lessonTitle":"Let's draw an airplane","description":"Learn how to draw a passenger airplane in flight with swept wings, one engine, tail surfaces, windows, clouds, bold outlines, and bright marker color.","intro":"Send one face-free passenger airplane upward across the page, beginning with a long fuselage before attaching two swept wings, one engine pod, and three tail surfaces. This 20-minute intermediate doodle practices confident long curves, clean attachment points, repeated windows, and bright directional marker fills while keeping every flight landmark easy to follow.","time":20,"difficulty":"Intermediate","accent":"#e85f4f","finished":"cartoon-passenger-airplane-in-flight-finished-v1.jpg","finishedAlt":"Handmade face-free felt-tip marker drawing of one coral passenger airplane angled upward to the right with one long rounded fuselage, one broad teal near wing, one smaller warm-yellow far wing, one coral-and-teal engine pod, one teal tail fin, exactly two warm-yellow horizontal stabilizers, one deep-navy cockpit window group, exactly four deep-navy cabin windows, one coral door with one dark dot, exactly two pale-blue clouds, exactly two deep-navy motion dashes, exactly two open-paper highlights, thick imperfect black outlines, visible marker streaks, and one broken deep-navy shadow accent","materials":["Drawing paper","Black felt-tip marker","Coral, teal, warm-yellow, pale-blue, and deep-navy markers"],"materialNote":"Use black felt-tip for the fuselage, wings, engine, tail surfaces, windows, door, clouds, motion, highlights, and shadow. Let the outline dry, then pull coral and teal strokes along the airplane, keep the yellow surfaces separate, and preserve both highlights as open paper.","tipLabel":"Marker tip","steps":[
    {"name":"Pull the rising fuselage","text":"Ghost a shallow rising route twice, then pull the upper fuselage from the narrow tail base into one rounded right-facing nose. Return along the lower edge and close the body at the tail, keeping the middle broad and the silhouette face-free.","tip":"Draw the two long edges in confident passes and let a little wobble show. The blunt nose should sit higher than the tail base."},
    {"name":"Sweep out the wings and engine","text":"From the fuselage middle, sweep one broad near wing down and left, then add one shorter far wing above the body. Hang one oval-ended engine pod beneath the near wing with a short pylon, stopping each attachment cleanly at the existing edges.","tip":"Rotate the page for the near-wing sweep, then compare the empty triangles around both wings. Keep the engine firmly under the near wing, not floating beside it."},
    {"name":"Build the tail surfaces","text":"Raise one tapered tail fin from the rear fuselage. Attach one near horizontal stabilizer sweeping down-left and one smaller far stabilizer peeking above the tail, keeping all three surfaces rooted at the same tail base.","tip":"Trace each tail surface back to its fuselage connection. One fin and two stabilizers are enough; extra fins would muddy the silhouette."},
    {"name":"Fit the cockpit windows and door","text":"Curve one dark cockpit window group around the upper nose, then place exactly four separate rounded cabin windows along the same rising line. Add one rounded rectangular door seam behind the cockpit, keeping it clear of the near wing root.","tip":"Place all four cabin windows before filling any one dark. Their rising baseline should echo the fuselage rather than forming a flat row."},
    {"name":"Add sky motion and shine","text":"Place exactly two small puffy clouds in open paper away from the plane, then draw exactly two short parallel dashes trailing behind the tail. Reserve one long fuselage highlight and one shorter near-wing highlight, add one small round dot on the established door, ring the established engine intake with teal, and place one small broken navy shadow accent beneath the airplane.","tip":"Keep the clouds clear of the wings and make the two dashes run with the flight angle. Color around both highlight shapes so they stay clean white paper."},
    {"name":"Color the high-flying finish","text":"Fill the established fuselage coral, the near wing and tail fin teal, the far wing and stabilizers warm yellow, the engine coral around its teal ring, the windows deep navy, and the two clouds pale blue. Deepen the existing navy shadow accent and two motion dashes while preserving both open-paper highlights and adding no new structure.","tip":"Pull broad strokes lengthwise with the fuselage and outward along each wing. Count four cabin windows, two clouds, two dashes, and two highlights, then stop before the marker grain disappears.","image":true}
  ]},
  {"slug":"cartoon-peanut-in-its-shell","day":"124","date":"Sunday, September 13","isoDate":"2026-09-13","subject":"a peanut","headlineSubject":"a peanut","shortSubject":"a peanut in its shell","seoTitlePhrase":"a Peanut","lessonTitle":"Let's draw a peanut","description":"Learn how to draw a peanut in its shell with two rounded lobes, a wavy seam, crossed shell grooves, three bumps, thick outlines, and warm marker color.","intro":"Turn one pinched double-lobed outline into a crunchy peanut shell with a wavy center seam, crossed groove texture, three raised bumps, and warm marker color. This easy 15-minute lesson practices confident curves, repeated marks, and visible felt-tip grain without adding a face or extra props.","time":15,"difficulty":"Easy","accent":"#e49a35","finished":"cartoon-peanut-in-its-shell-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one face-free whole peanut shell tilted diagonally with two rounded golden-tan lobes, one dark wavy center seam, two curved inner rims, crossed brown shell grooves, exactly three raised bumps, exactly two open-paper highlights, thick imperfect black outlines, visible ochre marker streaks, and one broken deep-navy shadow","materials":["Drawing paper","Black felt-tip marker","Warm-tan, ochre, brown, and deep-navy markers"],"materialNote":"Use black felt-tip for the direct shell contour, seam, inner rims, grooves, three bumps, highlights, and shadow. Let the outline dry before layering tan, ochre, brown, and navy while preserving visible marker grain.","tipLabel":"Marker tip","steps":[
    {"name":"Draw the peanut shell","text":"Draw one long peanut shell tilted from upper left to lower right. Round both lobes, pinch the middle inward on both sides, and finish each end with a soft uneven point.","tip":"Pull each outer side in one relaxed stroke. Compare the two rounded lobes across the narrow waist before closing the lower tip."},
    {"name":"Build the shell seams","text":"Pull one wavy seam through the middle from the upper tip to the lower tip. Add one shorter inner rim curve inside each lobe, following the outer shell without touching it.","tip":"Keep the center seam lively but continuous. The two inner curves should echo their nearby outer edges and leave a broad open middle."},
    {"name":"Stripe the first grooves","text":"Across both lobes, draw short diagonal grooves that lean down toward the right. Stop every groove at the outer contour, center seam, or inner rim so the shell stays clean and readable.","tip":"Space the strokes by eye and keep them short. Rotate the page if that helps every groove lean in the same direction."},
    {"name":"Cross the shell texture","text":"Add a second family of short grooves leaning the opposite way to make a loose diamond texture. Place exactly three small rounded bumps along the shell, keeping them inside the established outline.","tip":"Let the crossings stay uneven and handmade. Count three bumps from upper lobe to lower lobe before moving on."},
    {"name":"Reserve shine and shadow","text":"Reserve exactly two small highlight shapes, one on each lobe, then draw one broken shadow beneath the lower edge without touching the peanut outline.","tip":"Keep the highlights within the shell texture and leave three clear gaps in the shadow so it feels quick rather than heavy."},
    {"name":"Color the crunchy shell","text":"Fill the established shell with warm tan and ochre marker, pulling strokes along each lobe. Deepen the existing seam and grooves with brown, color the same broken shadow deep navy, preserve both paper highlights, and add no new contours.","tip":"Color around the highlights first, then layer a few ochre passes over the tan. Stop while the crossed grooves and felt-tip grain remain easy to see.","image":true}
  ]},
  {"slug":"cartoon-wind-up-mouse","day":"123","date":"Saturday, September 12","isoDate":"2026-09-12","subject":"a wind-up mouse","headlineSubject":"a wind-up mouse","shortSubject":"a cartoon wind-up mouse","seoTitlePhrase":"a Wind-Up Mouse","lessonTitle":"Let's draw a wind-up mouse","description":"Learn how to draw a wind-up mouse with a teardrop body, two toy feet, curled tail, anchored key, sleepy face, thick outlines, and bright marker color.","intro":"Turn one low teardrop into a sleepy wind-up mouse with two toy feet, one curled tail, and a big mechanical key. This playful 15-minute marker lesson practices a readable side-view silhouette, clean attachments, repeated round details, and saturated fills with visible felt-tip grain.","time":15,"difficulty":"Easy","accent":"#ef6f68","finished":"cartoon-wind-up-mouse-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one left-facing coral wind-up toy mouse with one round mustard inner ear, one sleepy crescent eye, one black triangular nose, one crooked smile, exactly three black whiskers, exactly two teal feet with two seam marks each, one black tail curled into an open loop, one attached mustard wind-up key with two oval lobes, exactly three teal body spots, exactly two open-paper highlights, thick imperfect black outlines, visible marker streaks, and one broken deep-navy shadow","materials":["Drawing paper","Black felt-tip marker","Coral, mustard, teal, and deep-navy markers"],"materialNote":"Use black felt-tip for the direct keeper contours, face, seams, spots, tail, and key. Let the outline dry before filling coral, mustard, teal, and navy, and keep both highlights as open paper.","tipLabel":"Marker tip","steps":[
    {"name":"Shape the toy mouse","text":"Draw one low teardrop body pointing left, keeping the rear broad and the snout small. Attach one round ear near the upper front and add one curved inner-ear line.","tip":"Pull the body outline in two relaxed arcs. The small snout and oversized ear make the mouse readable before any face appears."},
    {"name":"Add the feet and curled tail","text":"Attach exactly two rounded feet beneath the body and add two short seam marks inside each one. From the rear point, pull one thin tail upward and curl it into one open loop.","tip":"Plant both feet on the same baseline. Rotate the page before drawing the tail so its curl stays smooth and clear of the body."},
    {"name":"Attach the wind-up key","text":"From the upper rear body, draw one short key shaft and a small collar where it attaches. Cap the shaft with exactly two sideways oval lobes, leaving a narrow gap between the key and the curled tail.","tip":"Trace the shaft with your finger back to its body collar. That fixed connection makes the key feel built into the toy instead of floating above it."},
    {"name":"Give it a sleepy face","text":"Add one sleepy crescent eye, one dark triangular nose, and a tiny crooked smile. Pull exactly three whiskers back from the visible cheek, then place exactly three small round spots across the rear body.","tip":"Keep the eye and smile asymmetrical for a drowsy expression. Count three whiskers and three spots before reaching for color."},
    {"name":"Wind up the bright color","text":"Fill the established body coral, inner ear and key mustard, and both feet plus all three spots teal. Leave exactly two small body highlights open and add one broken deep-navy shadow beneath the feet; keep the black outline visible and add no new structural contours.","tip":"Pull coral strokes from nose to tail and work around both highlight gaps. Let neighboring colors dry before they touch so the black outline stays crisp but handmade.","image":true}
  ]},
  {"slug":"cartoon-rake-with-leaf-pile","day":"122","date":"Friday, September 11","isoDate":"2026-09-11","subject":"a rake with a leaf pile","headlineSubject":"a rake with<br>a leaf pile","shortSubject":"an autumn rake and leaves","seoTitlePhrase":"a Rake with a Leaf Pile","lessonTitle":"Let's draw a rake with a leaf pile","description":"Learn how to draw a rake with a leaf pile in five additive marker steps with five tines, five leaves, autumn color, and lively handmade texture.","intro":"Lean one simple rake into a low heap of autumn leaves. Build the connected handle and head first, count five clear tines, then layer the pile, five distinct leaves, two breeze curls, and rich marker color. This 20-minute intermediate lesson practices even spacing, clean overlap, and directional fills while keeping every landmark easy to check.","time":20,"difficulty":"Intermediate","accent":"#e56b35","finished":"cartoon-rake-with-leaf-pile-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one diagonal warm-brown rake with one charcoal head and exactly five curved tines leaning over a scalloped orange-and-yellow leaf pile, exactly five distinct coral, yellow, orange, and teal leaves, exactly two navy breeze curls, thick imperfect black outlines, visible marker streaks, and one broken navy ground shadow.","materials":["Drawing paper","Black felt-tip marker","Warm-brown, charcoal, orange, golden-yellow, coral, teal, and deep-navy markers"],"materialNote":"Use a bold black felt tip for the connected rake, five tines, pile, five leaves, curls, and shadow. Let the outlines dry, then pull each color in the direction of its form and preserve a few open-paper streaks.","tipLabel":"Marker tip","steps":[{"name":"Draw the rake handle","text":"Ghost a diagonal from upper left to lower right twice, then draw the rounded wooden handle in one confident pass. Attach one short bar across its lower-right tip so the tool already points into the future pile.","tip":"Keep the handle long and relaxed; the small head bar should cross it at nearly a right angle."},{"name":"Add five rake tines","text":"From the lower edge of the rake-head bar, pull exactly five short curved tines downward. Space their roots evenly, keep every tip visible, and compare the four narrow gaps before moving on.","tip":"Count the five curves from left to right and keep their tips on one gentle arc."},{"name":"Heap the leaf pile","text":"Begin left of the rake head and build one low scalloped mound across the bottom of the page. Route its upper edge behind the five visible tine tips, then close the pile with a shallow lower curve.","tip":"Draw the pile behind the tool so none of the five tine tips needs to be erased or hidden."},{"name":"Place five autumn leaves","text":"Add exactly five leaves: a five-point leaf at left, an oval near the upper-left edge, a three-lobed leaf below the rake head, a narrow leaf at right, and one small five-point leaf floating above the pile. Keep each silhouette separate enough to color cleanly.","tip":"Vary the leaf shapes and angles, but count all five before adding any breeze marks."},{"name":"Add breeze and shadow","text":"Curve one short breeze mark on each side of the floating leaf, then draw one broken shadow beneath the pile. Leave small paper gaps in the shadow so it feels quick and handmade.","tip":"Two curls create enough motion; keep the shadow low and broken so it does not become a second pile."},{"name":"Color the autumn cleanup","text":"Color the handle warm brown and the rake head and five tines charcoal. Fill the pile with loose orange and yellow strokes, then color the five established leaves coral, orange, yellow, and teal. Deepen the two breeze curls and existing broken shadow with navy, preserve paper streaks, and add no new outlines.","tip":"Work from the small leaves toward the broad pile and stop before repeated passes flatten the marker grain.","image":true}]},
  {"slug":"cartoon-waffle-with-syrup-and-butter","day":"121","date":"Thursday, September 10","isoDate":"2026-09-10","subject":"a waffle with syrup and butter","headlineSubject":"a waffle with<br>syrup and butter","shortSubject":"a syrup-topped waffle","seoTitlePhrase":"a Waffle with Syrup and Butter","lessonTitle":"Let's draw a waffle with syrup and butter","description":"Learn how to draw a cartoon waffle with syrup and butter in five easy marker steps with a bold grid, three drips, three crumbs, and warm color.","intro":"Turn one tilted square into a warm breakfast treat. Build the waffle edge first, pour syrup over the upper-right corner, set a butter pat on top, then add a simple grid, three crumbs, and lively marker color. This 15-minute lesson practices interrupted lines, clear overlaps, and rich handmade fills.","time":15,"difficulty":"Easy","accent":"#e06b3d","finished":"cartoon-waffle-with-syrup-and-butter-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one tilted golden waffle with an orange edge, three vertical and three horizontal grooves, an amber syrup pool with exactly three drips, one yellow butter pat, two white highlights, exactly three crumbs, and one broken navy ground shadow.","materials":["Drawing paper","Black felt-tip marker","Golden yellow, amber, bright yellow, coral-orange, and navy markers"],"materialNote":"Use a bold black felt tip for the waffle, toppings, grid, and crumbs. Let the outline dry before filling the established shapes, and leave the butter and syrup highlights as open paper.","tipLabel":"Marker tip","steps":[{"name":"Draw the waffle shape","text":"Draw one large rounded square tilted slightly clockwise. Soften each corner with a shallow notch, then follow all four sides with one parallel inset line to show the waffle's thick edge.","tip":"Pull each long side in one confident stroke, then echo the outer shape with an even inset gap."},{"name":"Pour the syrup","text":"Across the upper-right waffle surface, draw one irregular syrup pool. Pull exactly three rounded drips downward from its lower edge: a short left drip, one longer center drip, and a short right drip.","tip":"Vary the three drip lengths so the center one clearly hangs lowest."},{"name":"Set the butter and shine","text":"Inside the syrup pool, draw one small tilted rectangular pat of butter. Add one narrow highlight inside its upper edge and one curved highlight inside the pool on the right; keep both shapes enclosed and open for white paper.","tip":"Tilt the butter in the same general direction as the waffle, but let its corners stay softly rounded."},{"name":"Build the waffle grid","text":"Draw exactly three vertical grooves and three horizontal grooves across the exposed waffle. Stop each groove cleanly when it meets the syrup pool or inset edge instead of drawing through the topping.","tip":"Count three in each direction and lift the marker wherever syrup covers the route."},{"name":"Scatter crumbs and shadow","text":"Below the waffle, add exactly three small crumbs: one angular crumb at lower left, one round crumb near center, and one angular crumb at lower right. Draw one short broken ground shadow beneath them without touching the waffle edge.","tip":"Keep the crumbs different shapes and leave paper gaps between the shadow pieces."},{"name":"Color the warm waffle","text":"Fill the waffle golden yellow, deepen the inset edge and grooves with warm coral-orange, color the syrup amber, and fill the butter bright yellow. Leave both enclosed highlights white, color the three crumbs golden, and deepen the existing broken shadow with navy. Keep visible marker strokes and add no new outlines.","tip":"Follow each shape with directional strokes and stop once the warm, streaky marker texture feels even.","image":true}]},
  {"slug":"horseshoe-magnet-with-paper-clips","day":"120","date":"Wednesday, September 9","isoDate":"2026-09-09","subject":"a horseshoe magnet","headlineSubject":"a horseshoe<br>magnet","shortSubject":"a horseshoe magnet","seoTitlePhrase":"a Horseshoe Magnet","lessonTitle":"Let's draw a horseshoe magnet","description":"Learn how to draw a horseshoe magnet with two floating paper clips, comic sparks, thick felt-tip outlines and bright red-and-blue marker fills in five steps.","intro":"Turn a big U into a magnet with comic pulling power. Build two curled paper clips above the tips, reserve bright white highlights, then add two yellow sparks and streaky red-and-blue color. This 15-minute lesson practices parallel curves, open wire loops and leaving useful white space.","time":15,"difficulty":"Easy","accent":"#2469c6","finished":"horseshoe-magnet-with-paper-clips-finished-v1.jpg","finishedAlt":"Handmade felt-tip drawing of a red-and-blue horseshoe magnet with two gray metal tips, two floating curled paper clips, two yellow zigzag sparks, two white arm highlights and a thin inner U-shaped bevel line.","materials":["Drawing paper","Black felt-tip pen","Red, cobalt blue, yellow and gray markers"],"materialNote":"Use a bold felt-tip pen for the U and a finer point for the clip returns and inset line. Leave the two highlight shapes as white paper; overlapping marker strokes give the color its handmade texture.","tipLabel":"Marker tip","steps":[{"name":"Draw the horseshoe band","text":"Draw a wide U with two upright sides and a rounded bottom. Turn across each flat top end and follow a smaller U inside, making one thick horseshoe-shaped band. Keep the opening wide enough for two floating paper clips.","tip":"Keep the band wide enough for color; compare the spaces inside and outside the U."},{"name":"Add the seams and clips","text":"Draw a horizontal seam across each arm below its flat end and a short vertical seam across the bottom center of the U. Above each tip, draw a narrow loop that curls back inside itself to form a paper clip. Tilt the left clip right and the right clip left, keeping a clear paper gap above each tip.","tip":"A paper clip is a long looping stroke with a smaller return inside. Leave the return open."},{"name":"Reserve the highlights","text":"Inside each arm, draw a narrow rounded highlight shape below the tip seam. Add a thin U-shaped inset line along the inner curve of the magnet, stopping both ends below the tip seams so the metal caps remain clear.","tip":"Keep the inset line and highlights apart so each has a clear job when you add color."},{"name":"Add two magnetic sparks","text":"In the open space between the clips, draw two small closed zigzag spark shapes, one above the left tip and one above the right. Keep both sparks separate from the clip wires and leave the center opening airy.","tip":"Two small sparks are enough. Their empty surroundings help the pulling motion read clearly."},{"name":"Fill the magnet with color","text":"Fill the left half red and the right half cobalt blue, meeting at the bottom seam. Leave both enclosed highlights white. Shade the tips and clip wires lightly gray, fill the two sparks yellow, and darken the narrow inner bevel with the matching red or blue. Keep visible marker strokes inside the existing outlines.","tip":"Pull red and blue strokes around the bend. Leave both highlights untouched and keep the inner line visible.","image":true}]},
  {"slug":"cartoon-chameleon-on-a-branch","day":"119","date":"Tuesday, September 8","isoDate":"2026-09-08","subject":"a chameleon","headlineSubject":"a chameleon","shortSubject":"a chameleon on a branch","lessonTitle":"Let's draw a chameleon","description":"Learn how to draw a chameleon on a branch in six marker steps with a curled tail, two gripping feet, a watchful eye and three bright body stripes.","intro":"Start with an arched back and a pointed head, then curl a long tail and connect two feet around a branch. This intermediate marker lesson practices smooth spirals, planned overlaps and three curved stripes. Lime and turquoise give this curious chameleon a bright personality, or you can invent your own color combination.","time":25,"difficulty":"Intermediate","accent":"#00a9a6","finished":"cartoon-chameleon-on-a-branch-finished-v2.jpg","finishedAlt":"Handmade marker drawing of a right-facing lime-green chameleon with three turquoise tapered body stripes, one large yellow eye looking right, a curved smile, a spiral tail, two bent legs gripping a brown branch and one teal leaf with a black center vein.","materials":["Drawing paper","Black felt-tip marker","Lime-green, turquoise, yellow and brown markers"],"materialNote":"Use the black felt tip for connected keeper contours. Leave the underside open until the legs arrive, and let the ink dry before applying the bright color.","tipLabel":"Marker tip","steps":[{"name":"Draw the back and head","text":"Draw a broad arched back slightly above the middle of the page, curving its left end down just a little. Attach a rounded triangular head at the right end with its nose pointing right. Leave the whole underside of the body open; keep the curved seam at the back of the head.","tip":"The open underside is deliberate. The belly and two legs will be drawn together later, so there is no line to erase."},{"name":"Curl the long tail","text":"From the left side of the back, pull one broad tail downward and curl it inward like a loose spiral. Return beside the first curve to make the tail thick at its base and narrow at its tip. Let the inner tail edge meet the short left body curve, leaving the underside open.","tip":"Ghost the spiral twice before drawing. Leave open paper between turns so the tail stays readable."},{"name":"Grip a branch with two legs","text":"Connect the open underside with a short rear belly curve, a bent rear leg, a middle belly curve, and a bent front leg that meets the head. End each leg in a rounded grasping foot with one short toe crease. Draw a thick horizontal branch behind the feet, stopping its upper edge at each grip, and finish its right end with one pointed leaf and a center vein.","tip":"Draw feet before branch so no line crosses them. This side view shows only two near-side legs; the far pair stays hidden behind the body."},{"name":"Give the face a watchful look","text":"Inside the head, draw one large circular turret eye with a small dark pupil aimed right. Add a long curved smile below the eye, following the lower edge of the head.","tip":"Keep the pupil off center toward the nose. One oversized eye and a long smile give this side-view character its expression."},{"name":"Curve three stripes across the body","text":"Draw three separate curved stripe shapes inside the body. Start each at the upper back edge, curve down to a tapered point above the belly, and return to the back. Keep the rear stripe, middle stripe and front stripe separate.","tip":"Stop each stripe above the nearest leg attachment. Keep the head, tail and legs unstriped so the pattern stays readable."},{"name":"Color the curious chameleon","text":"Fill the body, head, tail and two legs with lime-green marker. Color the three body stripes turquoise, the eye yellow with its dark pupil, and the branch warm brown. Fill the leaf teal. Keep the same outlines and let the marker strokes show.","tip":"Work from each outline inward and let wet areas dry before touching them again. Try your own two-color body pattern while keeping the three established stripes.","image":true}]},
  {"slug":"cartoon-hard-hat","day":"118","date":"Monday, September 7","isoDate":"2026-09-07","subject":"a hard hat","headlineSubject":"a hard hat","shortSubject":"a hard hat","lessonTitle":"Let's draw a hard hat","description":"Learn how to draw a hard hat in five easy marker steps with a broad brim, rounded dome, reinforcing rib, three vents and bright yellow-orange color.","intro":"Build a bright construction hard hat from one broad brim and a rounded arch. This quick marker lesson practices connected curves, even spacing and a clean white highlight. Yellow and orange make it pop, or you can choose the colors for your own imaginary crew.","time":15,"difficulty":"Easy","accent":"#f5a623","finished":"cartoon-hard-hat-finished-v1.jpg","finishedAlt":"Handmade marker drawing of a golden-yellow construction hard hat with an orange center rib and broad orange brim, three navy ventilation slots, one curved white highlight, a thin lower rim and three broken navy shadow strokes.","materials":["Drawing paper","Black felt-tip marker","Yellow, orange and navy markers"],"materialNote":"Use a black felt tip for connected keeper outlines. Let the outline dry before coloring, and keep the long highlight white.","tipLabel":"Marker tip","steps":[{"name":"Draw the broad brim","text":"Below the middle of the page, draw a wide flattened oval with a slightly straighter back edge and a gently bowed front edge. This closed brim is wider than the dome you will add next.","tip":"Rotate the paper as you pull the long front curve. Leave enough space above the brim for a dome about twice as tall as the brim."},{"name":"Raise the helmet dome","text":"Starting a little inside the left end of the brim, draw one tall rounded arch up and over to a point a little inside the right end. Both ends meet the back edge of the brim. Keep the brim line visible as the join beneath the dome.","tip":"Ghost the arch before touching down. The dome is narrower than the brim, so a short brim end remains visible on each side."},{"name":"Add the raised center rib","text":"Inside the dome, draw two narrow curves from near the crown down to the brim, slightly right of center. Join their upper ends with one short curve below the dome outline. Both lower ends touch the brim to make one raised reinforcing rib.","tip":"The rib is an attached shape inside the dome. Keep a slim white gap between its rounded top and the outside helmet edge."},{"name":"Draw vents shine and the lower rim","text":"On the left half of the dome, draw and darken exactly three short rounded horizontal vent slots in a row near the brim. Add one long curved highlight shape above them. Draw a second bowed line inside the front brim to show its thickness, then add a broken oval shadow in three dark strokes beneath the hat.","tip":"Count three vents before filling them. Space them evenly, then leave the long highlight shape empty."},{"name":"Color the bright hard hat","text":"Fill the dome golden yellow, the center rib orange, and the brim a deeper orange. Keep the three vents and ground shadow dark navy, and leave the long highlight white. Pull the marker strokes around the dome curve and let a little paper texture show through.","tip":"Follow the dome with curved strokes and the brim with sideways strokes. Stop before repeated passes flatten the marker texture.","image":true}]},
  {"slug":"cartoon-pet-rock-with-mohawk","day":"117","date":"Sunday, September 6","isoDate":"2026-09-06","subject":"a pet rock","headlineSubject":"a pet rock<br>with a mohawk","shortSubject":"a punky pet rock","lessonTitle":"Let's draw a pet rock","description":"Learn how to draw a pet rock with a five-spike mohawk, mismatched eyes, a four-tooth grin, bold marker outlines, and bright handmade color.","intro":"Start with one lopsided rock, attach a five-spike mohawk, and build a playful face with mismatched eyes and a four-tooth grin. This easy 15-minute marker lesson finishes with cracks, speckles, highlights, and bright color that keeps its felt-tip texture.","time":15,"difficulty":"Easy","accent":"#16aeb3","finished":"cartoon-pet-rock-with-mohawk-finished-v1.jpg","finishedAlt":"Handmade felt-tip marker drawing of one turquoise cartoon pet rock with exactly five magenta mohawk spikes, one large round left eye, one right winking eye, one raised eyebrow, one rounded triangular nose, one wide grin with exactly four white teeth, one coral tongue, two coral cheek dashes, exactly three lower cracks, exactly three black speckles, exactly two white highlight shapes, thick imperfect black outlines, visible marker texture, and one broken deep-navy ground shadow.","materials":["Drawing paper","Black felt-tip marker","Turquoise, magenta, coral, and navy markers"],"materialNote":"Build the pet rock directly with confident black outlines. Let the ink dry before adding color, and leave the eye and rock highlights as open paper.","tipLabel":"Marker tip","steps":[{"name":"Draw the pet rock shape","text":"Draw one broad lopsided rock with a rounded top, uneven sides, and a short flat edge along the bottom. Leave the upper-left edge open just enough for the mohawk base.","tip":"Keep the opening small and high. The five spikes will close it in the next step."},{"name":"Spike up the mohawk","text":"Join the open upper-left edge with one short curved hairline, then grow exactly five connected triangular spikes upward from that base. Make the middle spike tallest.","tip":"Count all five spikes before moving on. Vary their heights while keeping every base connected to the rock."},{"name":"Make the eyes mismatch","text":"Draw one large round eye on the left with a dark pupil and tiny white highlight. On the right, add one thick bent winking eye. Put one high crooked eyebrow above the round eye and a small rounded triangular nose below them.","tip":"Keep the round eye open and the wink compact. Their mismatch gives the face its attitude."},{"name":"Open a toothy grin","text":"Draw one wide tilted open grin below the nose. Hang exactly four square teeth from its upper edge, add one curved tongue in the lower-right corner, and place one short cheek dash outside each mouth corner.","tip":"Count four teeth and two cheek dashes. Leave the tongue as one clear shape inside the dark mouth."},{"name":"Add cracks shine and ground","text":"Add exactly three short angular cracks near the lower edge and exactly three uneven speckles across the open rock surface. Reserve two small white highlight shapes along the upper-right edge, then draw one broken oval shadow underneath.","tip":"Keep the three speckles separate from the two cheek dashes. Leave both highlight shapes empty when you color."},{"name":"Color the punky pet rock","text":"Fill the established rock with turquoise marker, the five-spike mohawk with magenta, the tongue and cheek dashes with coral, and the shadow with navy. Keep the four teeth, eye highlight, and two rock highlights white, and let overlapping marker strokes show.","tip":"Color only the shapes already drawn. Recount five spikes, four teeth, three cracks, three speckles, and two highlights before you stop.","image":true}]},
  {"slug":"cartoon-capybara-holding-an-orange","day":"116","date":"Saturday, September 5","isoDate":"2026-09-05","subject":"a capybara","headlineSubject":"a capybara","shortSubject":"a cartoon capybara","lessonTitle":"Let's draw a capybara","description":"Learn how to draw a capybara holding an orange in six clear steps: a simple head, seated body, expressive face, paws, details, and marker color.","intro":"Start with a long rounded head, then add the body, face, and two paws holding an orange. Each of these six steps adds something you can see and copy. Finish with warm brown, bright orange, and teal marker strokes.","time":20,"difficulty":"Easy","accent":"#f58220","finished":"cartoon-capybara-holding-an-orange-finished-v2.jpg","finishedAlt":"Handmade marker drawing of a seated brown capybara with two small ears, a wide left eye, half-lidded right eye, raised brow, oval nose, curved smile, three cheek dots, two paws holding one orange, two oval feet, one teal leaf, four fruit dimples, and white highlights on its body and fruit.","materials":["Drawing paper","Black felt-tip marker","Brown, orange, teal, and coral markers"],"materialNote":"Begin with simple dark outlines and leave the planned gaps for the arms and fruit stem. Let the outlines dry before adding color. Keep the two highlight ovals white.","tipLabel":"Marker tip","steps":[{"name":"Draw the head and ears","text":"Near the top of your page, draw a long rounded head with a blunt left end. Add two small ear bumps along the upper-right edge. Leave the lower-right side open for the body.","tip":"Make the head wider than it is tall. The empty space underneath is where the body will go."},{"name":"Add the back and feet","text":"Continue the right edge of the head down into a large curved back. Draw two flat oval feet near the bottom and join them with a short belly curve. Leave the front of the body open for the arms.","tip":"Place the feet about one head-height below the chin. The back curve meets the right foot."},{"name":"Give it a sideways grin","text":"Draw an oval nose near the left end of the muzzle and a short line below it. Add one wide oval eye, one half-closed eye, a small brow over each, and three cheek dots. Extend the lower head line upward into a smile.","tip":"Keep the wide eye on the left and the sleepy eye on the right. These features stay in place for the rest of the drawing."},{"name":"Draw the paws and orange","text":"In the open front of the body, draw two short bent arms ending in rounded paws. Add the small finger curves. Draw a large round orange between the paws, stopping its edge behind each paw and leaving a small gap at the top for its stem. Connect the left paw down toward the left foot.","tip":"Draw the paws first so the orange fits behind them. Keep the fruit above the belly curve and between the feet."},{"name":"Add the leaf and small details","text":"Put a short stem in the gap at the top of the orange, then attach one pointed leaf with a center vein and short side veins. Add four small dimples to the fruit, two toe marks on each foot, and one oval highlight on both the fruit and body.","tip":"Leave the two highlight ovals empty when you color. Arrange the four fruit dimples in two rows."},{"name":"Color your capybara","text":"Fill the body warm brown, the fruit orange, and the leaf teal. Color the nose and pupils dark, and add coral inside the ears and on the cheek. Leave the eye whites and both highlight ovals uncolored. Follow the curved shapes with short marker strokes.","tip":"Let the outlines dry first. Use one coloring pass over the shapes you have already drawn.","image":true}]},
  {slug:"cartoon-hourglass-with-flowing-sand",day:"115",date:"Friday, September 4",isoDate:"2026-09-04",subject:"an hourglass",headlineSubject:"an hourglass",shortSubject:"a cartoon hourglass",lessonTitle:"Let's draw an hourglass",description:"Learn how to draw an hourglass with two caps, two frame pillars, flowing sand, glass highlights, thick marker outlines, and bright handmade color.",intro:"Start with one center axis and open frame guides, then build exactly two matched caps, two side pillars, and one pinched glass vessel before drawing the sand in motion. This easy 20-minute marker lesson practices bilateral symmetry, attached supports, transparent forms, and bold color that keeps its felt-tip grain.",time:20,difficulty:"Easy-medium",accent:"#12a6a6",finished:"cartoon-hourglass-with-flowing-sand-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one face-free upright cartoon hourglass with exactly two rounded teal caps, exactly two attached coral side pillars, one pale-aqua pinched glass vessel, one curved upper golden-yellow sand bed, one centered falling sand stream, one rounded lower sand pile, exactly two open-paper glass highlights, exactly three yellow four-point sparkles, exactly four deep-navy cap notches, thick imperfect black outlines, visible directional marker texture, and one broken deep-navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Teal, coral, golden-yellow, pale-aqua, and deep-navy markers"],materialNote:"Use pale pencil for the center axis, two open cap guides, glass route, two pillar anchors, three sand placements, and shadow. Let the black felt tip dry before mapping every color with directional strokes and leaving the two glass highlights open.",tipLabel:"Marker tip",steps:[
    {name:"Map the timer",text:"Use pale pencil to place one upright center axis, two open wide cap guides, one open pinched-waist glass route, exactly two pillar ticks, three sand placements, and one broken shadow route.",tip:"Keep both cap guides open and light. Match their widths on the same axis, then place the upper bed, falling stream, and lower pile along the centerline."},
    {name:"Shape both caps",text:"Wrap the two wide guides into equal rounded top and bottom caps centered on the same axis while preserving every glass, pillar, sand, and shadow placement.",tip:"Compare the left and right ends before closing each cap. Keep both widths equal and the top and bottom edges parallel."},
    {name:"Connect glass and pillars",text:"Shape one pinched two-chamber glass vessel and wrap exactly two outer side pillars between their reserved cap anchors.",tip:"Bring both glass sides to one narrow centered waist. Attach each pillar firmly to the same cap ends instead of letting it float beside the frame."},
    {name:"Draw the flowing sand",text:"Turn the three placements into one curved upper sand bed, one narrow centered falling stream, and one rounded lower sand pile inside the glass.",tip:"Keep the stream thin at the waist and aim it at the peak of the lower pile. Leave open glass around all three sand forms."},
    {name:"Add shine sparkle and frame detail",text:"Reserve exactly two open-paper glass highlights, add exactly three four-point sparkles around the frame, place exactly four small cap notches, and clarify the broken shadow.",tip:"Place one highlight in each chamber, two notches on each cap, and keep the three sparkles outside the frame so every count stays readable."},
    {name:"Ink and map the colors",text:"Ink only established contours and map teal, coral, golden yellow, pale aqua, and deep navy into every planned region.",tip:"Ink the narrow waist and pillar attachments first. Pull longer strokes across the caps, work around both highlights, and preserve all three sparkles."},
    {name:"Pull the marker texture",text:"Clarify only the established marker streaks, glass depth, sand texture, cap edges, pillar accents, highlights, notches, sparkles, and shadow.",tip:"Use the darkest accents where the pillars meet the caps. Keep the glass pale and the sand grain visible without crowding the flowing stream."},
    {name:"Finish the cartoon hourglass",text:"Complete only the established marker fills and selectively strengthen the same caps, glass, two pillars, three sand forms, two highlights, three sparkles, four notches, and shadow.",tip:"Count two caps, two pillars, three sand forms, two highlights, three sparkles, and four notches, then stop before the handmade fills become flat and digital.",image:true}
  ]},
  {slug:"cartoon-walkie-talkie",day:"114",date:"Thursday, September 3",isoDate:"2026-09-03",subject:"a walkie-talkie",headlineSubject:"a walkie-talkie",shortSubject:"a cartoon walkie-talkie",lessonTitle:"Let's draw a walkie-talkie",description:"Learn how to draw a walkie-talkie with an antenna, two knobs, a blank screen, five speaker slots, signal arcs, thick marker outlines, and bright handmade color.",intro:"Start with a sparse upright device map, then connect the case before attaching one antenna, exactly two top knobs, and one side button. Add a blank screen, exactly five speaker slots, and two radio-wave arcs before the marker passes. This easy 20-minute lesson practices anchored hardware, tidy repeated spacing, and bold color that keeps its felt-tip grain.",time:20,difficulty:"Easy",accent:"#159d9c",finished:"cartoon-walkie-talkie-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one face-free upright teal cartoon walkie-talkie leaning slightly right with one top-left antenna, exactly two coral top knobs, one attached coral push-to-talk button on the upper-left side, one blank pale-aqua rounded screen with a dark bezel, exactly five horizontal deep-navy speaker slots, exactly two yellow radio-wave arcs above the antenna, exactly two open-paper case highlights, exactly four lower grip ribs arranged two per side, thick imperfect black outlines, visible directional marker texture, and one broken deep-navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Teal, coral, yellow, pale-aqua, and deep-navy markers"],materialNote:"Use pale pencil for the open case envelope, center axis, antenna route, two knob ticks, side-button tick, screen corner marks, five speaker placements, and shadow. Let the black felt tip dry before mapping every color with directional strokes and leaving the two case highlights open.",tipLabel:"Marker tip",steps:[
    {name:"Map the radio controls",text:"Use pale pencil to place one open upright case envelope, one center axis, one antenna route, two top-knob ticks, one side-button tick, four screen corner marks, exactly five speaker placements, and one broken shadow route.",tip:"Keep the first frame sparse enough to copy in under two minutes. Leave the case, antenna, controls, and screen open instead of tracing finished contours."},
    {name:"Connect the radio case",text:"Wrap the envelope into one rounded upright case with a slightly narrower top and gently tapered lower body, preserving every hardware, screen, speaker, and shadow placement mark.",tip:"Keep the slight right lean and lift the pencil around the top and side attachment ticks. Those gaps let the hardware connect without erasing a keeper line."},
    {name:"Add the antenna and controls",text:"Wrap one antenna at the top-left, exactly two round top knobs, and one rectangular push-to-talk button at the upper-left side.",tip:"Seat every part directly on its reserved case anchor. Count both knobs and check that the side button touches the body instead of floating."},
    {name:"Build the screen and speaker",text:"Turn the four corner marks into one blank rounded screen and bezel, then turn the five placements into exactly five horizontal speaker slots.",tip:"Leave the screen completely blank. Space the five slots as one centered stack and recount them before adding decorative details."},
    {name:"Add signal shine and grip",text:"Draw exactly two radio-wave arcs outside the antenna, reserve exactly two open-paper case highlights, add exactly four lower grip ribs arranged two per side, and clarify the broken shadow.",tip:"Keep both signal arcs clear of the antenna tip. Pair the lower ribs on opposite sides so the case still reads as one simple shape."},
    {name:"Ink and map the radio colors",text:"Ink only established contours and map teal, coral, yellow, pale aqua, and deep navy into every planned region.",tip:"Ink the five speaker slots and small controls first, then pull longer strokes down the case. Leave visible streaks and work around both highlights."},
    {name:"Pull the marker texture",text:"Clarify only the established marker streaks, bezel and hardware depth, highlight edges, four grip ribs, five speaker slots, and broken shadow.",tip:"Use the darkest accents where the knobs, antenna, and side button meet the case. Keep the blank screen lighter and smooth enough to contrast with the textured body."},
    {name:"Finish the cartoon walkie-talkie",text:"Complete only the established marker fills and selectively strengthen the same case, antenna, controls, blank screen, five slots, two signal arcs, two highlights, four grip ribs, and shadow.",tip:"Count one device, one antenna, two knobs, one side button, five slots, two signal arcs, and four grip ribs, then stop before the handmade fills become flat and digital.",image:true}
  ]},
  {slug:"cartoon-fortune-cookie-with-slip",day:"113",date:"Wednesday, September 2",isoDate:"2026-09-02",subject:"a fortune cookie",headlineSubject:"a fortune cookie",shortSubject:"a fortune cookie",lessonTitle:"Let's draw a fortune cookie",description:"Learn how to draw a fortune cookie with a folded shell, blank fortune slip, three sparkles, thick marker outlines, and bright handmade color.",intro:"Start with one wide oval and a centered fold axis, then pinch the cookie into two rounded wings before tucking in one blank fortune slip and adding exactly three sparkles. This easy 15-minute marker lesson practices folded curves, a clean paper overlap, and bright color that keeps the grain of the felt tip.",time:15,difficulty:"Easy",accent:"#ef9d1d",finished:"cartoon-fortune-cookie-with-slip-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one face-free golden-yellow fortune cookie with two rounded folded wings, one centered pinched valley, one coral curved inner rim, exactly two short fold seams, one blank cream paper slip tucked into the right opening, exactly three yellow four-point sparkles, exactly two open-paper cookie highlights, exactly five tiny golden crumb marks, thick imperfect black outlines, visible directional marker texture, and one broken deep-navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Golden-yellow, coral, bright-yellow, cream, and deep-navy markers"],materialNote:"Use pale pencil for the wide oval, fold axis, two corner ticks, open slip route, three sparkle centers, and broken shadow. Let the black felt tip dry before filling the established gold, coral, yellow, cream, and navy regions with directional strokes.",tipLabel:"Marker tip",steps:[
    {name:"Map the fold and slip",text:"Use pale pencil to place one wide oval, one center fold axis, two side-corner ticks, one open paper-slip route, three sparkle centers, and one broken shadow route.",tip:"Keep this first frame under two minutes. The slip is only an open route and the sparkles are only placement dots, not finished shapes."},
    {name:"Connect the cookie shell",text:"Wrap the oval and corner ticks into two rounded cookie wings with one centered pinched valley, then add two pale curved fold routes.",tip:"Compare the two wing tips across the center axis before darkening anything. Preserve the open slip route and stop both fold routes at the valley."},
    {name:"Build the folded opening",text:"Add one curved central opening, one parallel inner rim, and exactly two short fold seams while keeping the reserved slip route open.",tip:"Pull the inner rim beside the earlier fold routes rather than over them. Stop the right rim at the slip route so the paper can tuck into blank space."},
    {name:"Add the blank slip and sparkles",text:"Wrap the route into one blank rectangular fortune slip tucked into the right opening, then turn the three centers into exactly three four-point sparkles.",tip:"Keep both slip edges touching the opening and leave the paper completely blank. Count three sparkles before you move to the small details."},
    {name:"Reserve shine crumbs and shadow",text:"Add exactly two open-paper highlights on the cookie, exactly five tiny crumb marks near the lower tips, and the established broken shadow beneath both wings.",tip:"Place two crumbs on the left and three on the right. Keep the highlights inside the cookie and leave the center gap of the shadow open."},
    {name:"Ink and map the lucky colors",text:"Ink only established contours and map golden yellow, coral, bright yellow, cream, and deep navy into every planned region without smoothing the paper grain.",tip:"Ink the slip attachment and small sparkles first, then rotate the page for the broad cookie curves. Leave visible gaps between marker strokes."},
    {name:"Pull the marker texture",text:"Clarify only the established directional marker streaks, fold-depth accents, highlight edges, five crumbs, and broken shadow.",tip:"Follow each wing curve with the marker and keep the slip blank. Darken the fold valley more than the outer highlights so the shell reads as pinched."},
    {name:"Finish the lucky cookie",text:"Complete only the established marker fills and selectively strengthen the same shell, fold, blank slip, three sparkles, two highlights, five crumbs, texture, and shadow.",tip:"Count one cookie, one blank slip, three sparkles, two highlights, and five crumbs, then stop before the felt-tip texture turns into a flat digital-looking fill.",image:true}
  ]},
  {slug:"cheerful-cartoon-octopus",day:"112",date:"Tuesday, September 1",isoDate:"2026-09-01",subject:"an octopus",headlineSubject:"an octopus",shortSubject:"a cartoon octopus",lessonTitle:"Let's draw an octopus",description:"Learn how to draw an octopus with a rounded head, eight clearly countable arms, a cheerful face, simple suckers, thick marker outlines, and bright handmade color.",intro:"Start with one round mantle guide and eight fixed arm routes, then wrap every route into a separate tapering arm before adding the cheerful face, sucker pairs, bubbles, and spots. This easy 20-minute marker lesson practices radial spacing, countable cartoon anatomy, and bold color that still keeps the grain of the felt tip.",time:20,difficulty:"Easy",accent:"#ef5b62",finished:"cheerful-cartoon-octopus-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one cheerful face-forward coral cartoon octopus with one rounded mantle, exactly eight clearly separated tapering arms with eight visible tips, two oval eyes, one curved smile, exactly two white sucker circles on each arm, exactly three aqua bubbles, exactly six yellow mantle spots, two open-paper head highlights, two pink cheek marks, purple underside accents, thick imperfect black outlines, visible directional marker texture, and one broken navy shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Coral, purple, aqua, yellow, pink, and navy markers"],materialNote:"Use pale pencil for the mantle circle, face axis, eight separate arm routes, face ticks, bubbles, and shadow. Let the black felt-tip dry before filling the established coral, purple, aqua, yellow, pink, and navy regions with directional strokes.",tipLabel:"Marker tip",steps:[
    {name:"Map the head and eight arms",text:"Use pale pencil to place one round mantle guide, one face axis, exactly eight distinct arm routes, two eye ticks, one mouth tick, three bubble circles, and one broken shadow route.",tip:"Count the arm routes from left to right and make every endpoint visible. Fix the two front routes around the shadow now so the dark shape will stay behind them."},
    {name:"Shape the open mantle",text:"Shape the rounded mantle top and sides, but stop both side contours at the arm-base anchors so the lower edge stays open around all eight pale routes.",tip:"Pull the upper mantle in two relaxed arcs, then lift the pencil at each arm-base anchor. Do not draw a wavy bottom line; the eight arm contours will close that silhouette in the next step."},
    {name:"Wrap all eight arms",text:"Wrap every fixed route with one thick tapering arm, keeping exactly eight separate visible tips in the same left-to-right order.",tip:"Work around the fan one route at a time and count again at the end. Make each arm broad near the body and narrow at its tip without crossing its neighbor."},
    {name:"Add the face suckers and bubbles",text:"Add two oval eyes, one cheerful smile, exactly two visible sucker circles on each of the eight arms, and exactly three bubbles at upper right.",tip:"Place the two suckers near each arm tip so the count stays readable. Check sixteen suckers as eight clear pairs rather than counting the whole page at once."},
    {name:"Reserve spots shine and shadow",text:"Add exactly six mantle spots, two open-paper head highlights, two cheek marks, and the established broken shadow behind the front arms.",tip:"Keep the six spots above the eyes and leave both highlight shapes unfilled. Stop every navy shadow stroke at the front-arm edges."},
    {name:"Ink and map the ocean colors",text:"Ink only established contours and map coral, purple, aqua, yellow, pink, and navy strokes in every planned region.",tip:"Ink the small suckers and face first, then rotate the page for the eight long arm curves. Leave visible fill gaps for the finishing pass."},
    {name:"Pull the marker texture",text:"Clarify the established directional marker streaks, sucker rings, cheek accents, highlights, and shadow without adding any form.",tip:"Pull strokes from the mantle center down each arm. Use a second light pass only where the coral needs depth, and keep the paper grain visible."},
    {name:"Finish the cheerful octopus",text:"Complete only the established marker fills, strengthen selected keeper contours, and clarify the same arms, face, suckers, bubbles, spots, highlights, texture, and shadow.",tip:"Count eight arms, sixteen suckers, three bubbles, six spots, two eyes, and two highlights, then stop. Seaweed, fish, shells, and lettering would make a different lesson.",image:true}
  ]},
  {slug:"colorful-flip-flops",day:"111",date:"Monday, August 31",isoDate:"2026-08-31",subject:"a pair of colorful flip-flops",headlineSubject:"a pair of colorful<br>flip-flops",shortSubject:"colorful flip-flops",lessonTitle:"Let's draw a pair of colorful flip-flops",description:"Learn how to draw colorful flip-flops with two overlapping soles, anchored Y straps, six curved bands, thick marker outlines, and bright handmade color.",intro:"Map two crossing sandal axes, then shape the rounded soles and anchor one Y strap to each toe post before curving three bright bands across each footbed. This easy 20-minute marker lesson practices paired angles, fixed strap attachments, clean overlap, and bold summer color that still shows the grain of the felt tip.",time:20,difficulty:"Easy",accent:"#e85b51",finished:"colorful-flip-flops-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of exactly two face-free overlapping flip-flops on warm paper: one rear-left teal sandal tilted upward and one front-right coral sandal tilted downward, each with one golden-yellow Y-shaped strap containing exactly three fixed branches, exactly three pale-aqua curved sole bands, exactly two open-paper strap highlights, small black outer-edge tread notches, thick imperfect black outlines, visible directional marker streaks, and one broken deep-navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Coral, teal, golden-yellow, pale-aqua, and deep-navy markers"],materialNote:"Use pale pencil for the two sole axes, separated toe and heel arcs, strap routes, band placements, and shadow. Let the black felt-tip dry before filling the established coral, teal, yellow, aqua, and navy regions with directional strokes.",tipLabel:"Marker tip",steps:[
    {name:"Map the two sandals",text:"Use pale pencil to place two long axes, separated toe and heel arcs, side-width ticks, two toe-post dots, six open strap routes, six band placements, and one broken shadow route.",tip:"Keep the soles open and sparse. Fix the overlap now: the front-right sandal should cover only a small lower-right piece of the rear-left sandal."},
    {name:"Shape both soles",text:"Connect one rear-left sole and one front-right sole with rounded toes, narrow waists, heels, and the same small overlap.",tip:"Ghost each long edge before touching down. Stop the rear sole cleanly at the foreground sandal instead of drawing a line through the overlap."},
    {name:"Attach the Y straps",text:"Wrap the routes with one Y-shaped strap on each sandal, keeping all six branches attached to their original toe posts and sole edges.",tip:"Draw the center branch from the toe post first, then split to the two side attachments. Trace each route with a finger and make sure no branch floats."},
    {name:"Curve six sole bands",text:"Add exactly three curved bands across each sole and one simple edge seam around each sandal, stopping every band at a strap.",tip:"Let each band bow across the width of its own sole. Count three on teal and three on coral before moving on."},
    {name:"Reserve shine tread and shadow",text:"Add exactly two strap-highlight reserves per sandal, small outer-edge tread notches, and the established broken ground shadow.",tip:"Keep all four highlights narrow and inside the yellow strap footprints. Break the tread rhythm around the overlap so the foreground sole stays clear."},
    {name:"Ink and map the beach colors",text:"Ink only established contours and map coral, teal, golden yellow, pale aqua, and deep navy in every planned region.",tip:"Ink the toe posts and strap branches first, then rotate the page for the long sole curves. Pull color strokes along each sandal and leave small fill gaps for the final pass."},
    {name:"Pull the marker texture",text:"Clarify the established directional marker streaks, strap overlaps, tread notches, highlights, and shadow without adding any form.",tip:"Use a second light pass only where the fill needs depth. Keep the visible streaks running with each sole instead of scrubbing them flat."},
    {name:"Finish the boardwalk pair",text:"Complete only the established marker fills, strengthen selected keeper contours, and clarify the same bands, straps, highlights, tread, texture, and shadow.",tip:"Count two sandals, six strap branches, six sole bands, and four highlights, then stop. Feet, flowers, sand, and beach props would make a different lesson.",image:true}
  ]},
  {slug:"cartoon-hermit-crab-with-spiral-shell",day:"110",date:"Sunday, August 30",isoDate:"2026-08-30",subject:"a cartoon hermit crab with a spiral shell",headlineSubject:"a cartoon hermit crab<br>with a spiral shell",shortSubject:"a cartoon hermit crab",lessonTitle:"Let's draw a cartoon hermit crab with a spiral shell",description:"Learn how to draw a cartoon hermit crab with a spiral shell, two claws, four walking legs, an expressive face, thick marker outlines, and bright tide-pool color.",intro:"Start with one tilted shell oval, a compact body, and open routes for the eyes, claws, and four legs. Then connect the silhouette, build the appendages, and add the spiral shell and asymmetrical face before mapping every bold marker color. This 25-minute challenge lesson practices crowded attachment points, layered overlaps, and bright handmade fills without losing a clear cartoon silhouette.",time:25,difficulty:"Challenge",accent:"#00a9a2",finished:"cartoon-hermit-crab-with-spiral-shell-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one right-facing coral-orange cartoon hermit crab with exactly two eye stalks, one wide eye, one half-lidded eye, one large raised claw, one smaller forward claw, exactly four walking legs, one teal shell with a yellow spiral and exactly three raspberry bands, two pale-aqua shell highlights, a crooked one-tooth grin, exactly three warm sand marks, thick imperfect black outlines, visible marker texture, and one broken navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Coral-orange, teal, yellow, raspberry, pale-aqua, warm-sand, and navy markers"],materialNote:"Keep the first shell, body, eye, claw, leg, and shadow routes pale. Let the black outlines dry before filling the established regions with directional marker strokes, and preserve the two shell highlights as open paper.",tipLabel:"Marker tip",steps:[
    {name:"Map the shell and routes",text:"Use pale pencil to place one tilted shell oval and center point, one small right-facing body oval, two eye-stalk routes, two claw routes, exactly four leg attachment ticks, and one broken shadow route.",tip:"Keep this first frame loose and under two minutes. Check that every route starts from the body area it will eventually attach to."},
    {name:"Connect shell and body",text:"Connect the large tilted shell and compact right-facing body over their established guides, keeping the shell opening behind the body.",tip:"Pull the shell in two broad arcs and stop its lower-right edge where the body overlaps it. Do not close the claws, legs, or eyes yet."},
    {name:"Shape both claws",text:"Wrap the two established routes with one large raised front claw and one smaller forward claw while preserving both attachment points on the front body.",tip:"Make the upper claw noticeably larger so the pose feels lively. Keep both pincers open enough to read at thumbnail size."},
    {name:"Add stalks and four legs",text:"Turn the two upper routes into exactly two blank eye stalks and the four lower ticks into exactly four bent walking legs.",tip:"Count the four legs before moving on. Leave both eyes blank so the expression arrives in the next step."},
    {name:"Spiral the shell and face",text:"Add one broad shell spiral, exactly three curved shell bands, one wide eye, one half-lidded eye, offset pupils, one raised brow, one crooked one-tooth grin, and two cheek hatches.",tip:"Let the spiral widen as it travels outward. The uneven eyes and off-center grin create the crab's attitude, so avoid making the face symmetrical."},
    {name:"Place beachy details",text:"Add two claw creases, reserve two shell highlights, place exactly three short sand marks, and shape one broken ground shadow beneath the established crab.",tip:"Keep the highlights inside the shell and the three sand marks outside the body. These small accents should support the silhouette rather than crowd it."},
    {name:"Ink and map the tide-pool colors",text:"Ink every established contour and visibly map coral orange, teal, yellow, raspberry, pale aqua, warm sand, and navy marker strokes in every planned region.",tip:"Work from the small face and leg shapes toward the broad shell. Pull strokes along each form and leave a few fill gaps for the finishing pass."},
    {name:"Finish the shell-side swagger",text:"Complete only the established marker fills, strengthen selected keeper contours, and clarify the same highlights, sand marks, face, and broken shadow.",tip:"Count two eye stalks, two claws, four walking legs, three shell bands, two highlights, and three sand marks before stopping. Do not add seaweed or extra beach props the earlier frames did not build.",image:true}
  ]},
  {slug:"cartoon-hand-mirror-with-sparkles",day:"109",date:"Saturday, August 29",isoDate:"2026-08-29",subject:"a cartoon hand mirror with sparkles",headlineSubject:"a cartoon hand mirror<br>with sparkles",shortSubject:"a cartoon hand mirror",lessonTitle:"Let's draw a cartoon hand mirror with sparkles",description:"Learn how to draw a cartoon hand mirror with an oval frame, rounded handle, three sparkles, two glass highlights, thick marker outlines, and bright color.",intro:"Begin with two nested ovals and a single handle route, then build the frame before attaching the handle and inner glass. Add the grip, exactly three sparkles, and two shine reserves before you ink and map every color. This easy 15-minute marker lesson practices centered nested shapes, clean attachment points, and bright fills that keep their handmade streaks.",time:15,difficulty:"Easy",accent:"#7240aa",finished:"cartoon-hand-mirror-with-sparkles-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one face-free upright cartoon hand mirror with one thick purple oval frame, one rounded purple handle attached at the bottom, one pink inset grip, one pale aqua glass oval, exactly three yellow sparkles outside the upper-right frame, exactly two open-paper glass highlights, thick imperfect black outlines, visible marker streaks, and one short broken navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Purple, pink, pale-aqua, yellow, and navy markers"],materialNote:"Use pale pencil for the two oval guides, center axis, short handle route, sparkle ticks, and shadow route. Let the black outline dry before mapping every color, then complete the fills with directional strokes that preserve visible marker texture.",tipLabel:"Marker tip",steps:[
    {name:"Map the mirror guides",text:"Use pale pencil to place two nested ovals, one vertical center axis, one short downward handle route, exactly three upper-right sparkle ticks, and one short shadow route.",tip:"Keep the handle as one centerline only. Compare the empty ring between the ovals before you darken either curve."},
    {name:"Draw the oval frame",text:"Connect only the thick oval frame over the two established guides while keeping the handle route and sparkle ticks visible.",tip:"Rotate the page and pull each oval in two relaxed arcs. Keep the frame width even enough to read, but not mechanically perfect."},
    {name:"Attach handle and glass",text:"Wrap the lower route with one rounded handle and clarify the inner glass oval inside the established frame.",tip:"Center the handle on the vertical axis and tuck its top behind the frame. Check both attachment corners before closing the bottom curve."},
    {name:"Add grip sparkles and shines",text:"Add one inset grip outline, turn the three ticks into exactly three sparkles, and reserve exactly two open-paper shine marks inside the glass.",tip:"Vary the three sparkle sizes while keeping all of them outside the glass. Leave the two highlight shapes unfilled from this stage onward."},
    {name:"Ink and map the colors",text:"Ink the established contours and map purple, pink, pale aqua, yellow, and navy marker strokes in every planned region.",tip:"Ink the small sparkles and grip first, then rotate the page for the long ovals. Leave a few visible fill gaps for the final pass."},
    {name:"Finish the sparkling mirror",text:"Complete only the established marker fills, strengthen selected keeper contours, and clarify the same grip, three sparkles, two highlights, and short shadow.",tip:"Count one handle, one grip, three sparkles, and two highlights before stopping. Do not add a reflected face or cosmetics the earlier steps did not build.",image:true}
  ]},
  {slug:"cartoon-hamburger-with-steam",day:"108",date:"Thursday, August 27",isoDate:"2026-08-27",subject:"a cartoon hamburger with steam",headlineSubject:"a cartoon hamburger<br>with steam",shortSubject:"a cartoon hamburger",lessonTitle:"Let's draw a cartoon hamburger with steam",description:"Learn how to draw a cartoon hamburger with steam using bold marker layers, six sesame seeds, and handmade color.",intro:"Build a simple bun-and-filling scaffold, then layer the burger before adding sesame seeds, steam, and bold marker color. This 20-minute lesson practices keeping stacked cartoon shapes centered and clear.",time:20,difficulty:"Intermediate",accent:"#d7772b",finished:"cartoon-hamburger-with-steam-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one face-free cartoon hamburger with tan buns, one brown patty, one yellow cheese slice, one green lettuce strip, one red tomato accent, six sesame seeds, two steam curls, thick imperfect black outlines, visible marker streaks, and a small ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Tan, brown, yellow, green, and red markers"],materialNote:"Draw light guides first, then let the black outline dry before filling established areas with directional marker strokes.",tipLabel:"Marker tip",steps:[{name:"Stack the simple guides",text:"Place a dome arc, two bun guides, a patty oval, and two tiny steam ticks.",tip:"Keep the first frame loose and under two minutes."},{name:"Round out the buns",text:"Connect the top and lower bun contours over the guides.",tip:"Ghost each long curve before committing."},{name:"Layer the fillings",text:"Add one patty, one draped cheese slice, one wavy lettuce strip, and a narrow tomato accent.",tip:"Keep each layer centered in the same stack."},{name:"Sprinkle seeds and steam",text:"Add exactly six sesame seeds and turn the two ticks into two steam curls.",tip:"Count both groups before you move on."},{name:"Ink and map every flavor",text:"Ink established contours and map tan, brown, yellow, green, and red in every planned region.",tip:"Pull strokes with each form instead of scrubbing the fill."},{name:"Serve the marker burger",text:"Complete only established fills, strengthen selected contours, and add the small existing highlight and shadow accents.",tip:"Stop after checking six seeds and two steam curls.",image:true}]},
  {slug:"cartoon-school-backpack-with-apple-keychain",day:"107",date:"Wednesday, August 26",isoDate:"2026-08-26",subject:"a cartoon school backpack with an apple keychain",headlineSubject:"a school backpack<br>with apple keychain",shortSubject:"a school backpack",lessonTitle:"Let's draw a cartoon school backpack with an apple keychain",description:"Learn how to draw a cartoon school backpack with two straps, a front zipper pocket, an apple keychain, thick marker outlines, and bright color.",intro:"Start with one connected rounded backpack guide, a centerline, a pocket box, two shoulder ticks, and a zipper anchor. Then connect the bag, add its straps and flap, and turn that zipper anchor into the apple keychain before you ink and map every color. This easy 20-minute doodle is a cheerful back-to-school exercise in clean nested shapes, simple symmetry, and marker fills with visible handmade texture.",time:20,difficulty:"Easy",accent:"#f16f66",finished:"cartoon-school-backpack-with-apple-keychain-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one front-facing coral cartoon school backpack with exactly two curved coral shoulder straps, one yellow rounded top flap, one teal rounded front zipper pocket, one small red apple keychain attached to the pocket zipper pull with exactly one green leaf, two open-paper highlights, thick imperfect black outlines, visible marker fill texture, and one broken navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Coral, yellow, teal, red, green, and navy markers"],materialNote:"Use pale pencil to place one connected rounded backpack guide, a centerline, a pocket box, two shoulder ticks, and a zipper anchor beside the pocket. Add black marker only after each contour is established, then pull directional color strokes around the two open-paper highlights.",tipLabel:"Marker tip",steps:[
    {name:"Draw one connected bag guide",text:"Use pale pencil to draw one connected tall rounded-rectangle backpack guide with a centerline, a lower pocket box, exactly two short outer shoulder ticks, and one zipper anchor on the right edge of the pocket box.",tip:"Keep this first frame under two minutes. The rounded guide must be one unbroken shape; the two ticks only locate future shoulder straps, and the zipper anchor reserves the apple's final attachment point."},
    {name:"Connect the backpack body",text:"Trace the upright rounded bag body and short top handle over the same connected guide while leaving the two shoulder ticks and the pocket box visible.",tip:"Pull each side of the bag in one long relaxed curve. Do not move the pocket box or zipper anchor: they already fix the keychain's eventual location."},
    {name:"Add the outer straps and flap",text:"Draw exactly two curved shoulder straps outside the bag from the two upper ticks to the lower outer sides, then add one rounded top flap above the body.",tip:"Keep the straps the same width as they curve down both sides. The flap faces down over the body; it is not a second rim around the bag."},
    {name:"Draw the pocket and attached apple",text:"Turn the lower box into one rounded front pocket, add its zipper seam and short pull, then draw one small apple with exactly one leaf hanging from that pull beside the lower-right bag edge.",tip:"The apple starts at the zipper pull, so keep its loop touching the pull and its body close to the bag. Leave both highlight shapes as plain paper from the start."},
    {name:"Ink and map every color",text:"Ink only the established contours, then place visible coral, yellow, teal, red, green, and navy marker strokes in every planned color region without completing the fills.",tip:"Ink the zipper pull and apple first, then rotate the page for long bag curves. Use directional strokes and leave small unfilled gaps for the final pass."},
    {name:"Finish the school-ready bag",text:"Complete only the established marker fills, selectively strengthen existing black contours, and add small highlight and shadow accents.",tip:"Preserve the two paper highlights and count two straps, one pocket, one apple, and one leaf before stopping. Do not add books, pencils, a face, or lettering that the earlier steps did not build.",image:true}
  ]},
  {slug:"cartoon-rocket-planter-with-sprout",day:"106",date:"Wednesday, August 19",isoDate:"2026-08-19",subject:"a cartoon rocket planter with a sprout",headlineSubject:"a rocket planter<br>with a sprout",shortSubject:"a rocket planter",lessonTitle:"Let's draw a cartoon rocket planter with a sprout",description:"Learn how to draw a cartoon rocket planter with three fins, one round window, a two-leaf sprout, thick marker outlines, and bright color.",intro:"Begin with one simple body ellipse, a centerline, and a few placement ticks. Then connect the planter shell, add three fins, and build the window and sprout before you ink and map every color. This playful 20-minute doodle turns a familiar rocket silhouette into a practical lesson in moving from sparse construction to bold marker finish.",time:20,difficulty:"Easy",accent:"#e84842",finished:"cartoon-rocket-planter-with-sprout-finished-v2.jpg",finishedAlt:"Handmade felt-tip marker drawing of one upright red cartoon rocket planter with one open top rim, exactly three yellow lower fins, one centered teal round window, one green curved stem with exactly two leaves, two white shine marks, thick imperfect black outlines, visible marker fill texture, and one broken navy ground shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Red, yellow, teal, green, and navy markers"],materialNote:"Use pale pencil for one body ellipse, centerline, top-rim axis, window center cross, three fin attachment ticks, and a sprout gesture. Keep later contours absent until their assigned steps, then let the black marker dry before completing the established color regions.",tipLabel:"Marker tip",steps:[
    {name:"Map the rocket with simple guides",text:"Use pale pencil to place one tall body ellipse, one vertical centerline, one short top-rim axis, a small window-center cross, exactly three fin attachment ticks, and one sprout gesture with two leaf-tip ticks.",tip:"Keep this under two minutes. Do not draw closed fins, a window circle, leaf outlines, highlights, or a shadow yet."},
    {name:"Connect the planter shell",text:"Connect only the rounded rocket body, curved nose, and open top rim over the pale construction while leaving fins, window, and leaves absent.",tip:"Pull each body side in one relaxed curve. Keep the three fin ticks, window cross, and sprout gesture visible for the next stages."},
    {name:"Build three rounded fins",text:"Add exactly three rounded fin contours at the established attachment ticks while keeping the window cross and sprout gesture open.",tip:"Compare the empty spaces beside the body so the two side fins balance. Keep the center fin aligned with the body axis."},
    {name:"Add the window and sprout",text:"Draw one round window with an inner ring, one curved stem with exactly two leaves, two open highlight reserves, and one short broken shadow route.",tip:"Ghost the window circle before drawing it. Point the two leaves in different directions and keep the stem emerging from inside the rim."},
    {name:"Ink and map every color",text:"Ink only the established contours, then place visible red, yellow, teal, green, and navy marker strokes in every major color region without completing the fills.",tip:"Ink the small shapes first, rotate the page for the long shell curves, and leave enough unfilled paper for the final pass."},
    {name:"Finish the launch garden",text:"Complete only the established marker fills, selectively strengthen existing black contours, and add small highlight and shadow accents.",tip:"Use directional strokes and preserve the two paper highlights. Count three fins, one window, one stem, and two leaves before stopping.",image:true}
  ]},
  {slug:"cartoon-penguin-with-scarf",day:"102",date:"Saturday, August 15",isoDate:"2026-08-15",subject:"a cartoon penguin with a scarf",headlineSubject:"a cartoon penguin<br>with a scarf",shortSubject:"a cartoon penguin",lessonTitle:"Let's draw a cartoon penguin with a scarf",description:"Learn how to draw a cartoon penguin with a scarf using simple body ovals, two flippers, a small beak, thick marker outlines, and bright color.",intro:"Build one upright penguin from two simple ovals, then add its belly, scarf route, two flippers, little beak, and face before you fill the established shapes with lively marker color. This easy 20-minute doodle teaches a reliable way to keep a symmetrical character warm, readable, and full of handmade personality.",time:20,difficulty:"Easy",accent:"#d94b43",finished:"cartoon-penguin-with-scarf-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one upright black and white cartoon penguin with exactly two side flippers, one small orange beak, exactly two oval eyes, exactly two peach cheek marks, one red scarf with a short hanging tail and exactly three pale stripe bands, thick imperfect black outlines, visible marker fill texture, and one broken pale-blue oval shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Red, orange, pale-blue, peach, and white markers"],materialNote:"Use pale pencil to map the two body ovals, belly, one beak point, two flipper routes, scarf band and tail, then leave the three scarf stripes and broken shadow open. Let the black marker dry before filling only the established shapes with directional strokes.",tipLabel:"Marker tip",steps:[
    {name:"Map the chilly pose",text:"Use pale pencil to place one tall body oval, one smaller head oval, a centerline, belly oval, beak point, exactly two flipper routes, the scarf footprint, and a broken shadow reserve.",tip:"Keep this first frame loose. Compare both halves across the centerline before you commit to the outer contour."},
    {name:"Shape the penguin",text:"Connect the guides into one upright penguin silhouette and one inner belly, then draw the unfilled scarf band and its short hanging tail.",tip:"Pull each side of the body in a single long curve. Let the scarf cross the planned neck route instead of trying to erase a finished belly line later."},
    {name:"Add wings and beak",text:"Draw exactly two side flippers and one small beak on their established routes.",tip:"Aim each flipper down and slightly outward like a relaxed comma. Keep the beak centered on the axis and smaller than either eye will be."},
    {name:"Color the scarf",text:"Fill the established scarf red, leaving exactly three pale stripe bands across its hanging tail.",tip:"Use short strokes that follow the tail direction. Stop at the outline instead of tracing back and forth until the paper gets muddy."},
    {name:"Ink the cozy character",text:"Add exactly two oval eyes and two tiny cheek marks, then trace the established contours with thick imperfect black marker and fill the body, beak, and broken shadow.",tip:"Set the two eyes at the same height by checking the head curve above them. The little open white belly gives the dark outline room to breathe."},
    {name:"Make the penguin pop",text:"Even only the established marker fills, clarify any open-paper shine gaps, and strengthen the contours already shown.",tip:"Count two eyes, two flippers, one beak, and three scarf stripes before you stop. Avoid adding a hat or background scene that the earlier steps did not build.",image:true}
  ]},
  {slug:"cartoon-wizard-hat-with-stars",day:"101",date:"Friday, August 14",isoDate:"2026-08-14",subject:"a cartoon wizard hat with stars",headlineSubject:"a cartoon wizard hat<br>with stars",shortSubject:"a wizard hat",lessonTitle:"Let's draw a cartoon wizard hat with stars",description:"Learn how to draw a cartoon wizard hat with a floppy cone, crescent buckle, three stars, thick marker outlines, and bright color.",intro:"Start with one wide brim and a bent cone gesture, then build the orange band, crescent buckle, and exactly three stars before the heavy black-marker and color passes. This easy 15-minute doodle is a friendly way to practice long confident curves, clean layered details, open-paper shines, and saturated marker fills that still feel handmade.",time:15,difficulty:"Easy",accent:"#673a9e",finished:"cartoon-wizard-hat-with-stars-finished-v1.jpg",finishedAlt:"Handmade felt-tip marker drawing of one face-free purple cartoon wizard hat with one wide oval brim, one tall cone bent right, one orange band, one yellow crescent-moon buckle, exactly three yellow five-point stars, exactly two teal open-paper shine marks, thick imperfect black outlines, visible purple and orange marker streaks, and one flat broken deep-navy shadow",materials:["Pencil","Drawing paper","Black felt-tip marker","Purple, orange, yellow, teal, and deep-navy markers"],materialNote:"Use pale pencil to map the brim, tall centerline, bent cone route, complete band and buckle footprints, three star centers, two shine gaps, and a flat shadow. Let the black outline dry before filling the established areas with directional marker strokes and leaving the shine marks open.",tipLabel:"Marker tip",steps:[
    {name:"Map the brim and bend",text:"Use pale pencil for one wide brim ellipse, one tall centerline, one bent cone gesture, the full band and crescent-buckle footprint, exactly three star centers, two shine reserves, and a flat broken shadow footprint.",tip:"Ghost the cone sweep twice before drawing. This first frame should look like construction, not a pale finished hat."},
    {name:"Shape the floppy hat",text:"Connect the brim and cone guides into one tall wizard-hat silhouette with a tip that bends right, while keeping the band, buckle, star, shine, and shadow reserves open.",tip:"Use the centerline to keep the cone leaning without becoming lopsided. Pull each brim edge in one steady ellipse rather than tracing it repeatedly."},
    {name:"Add the magic band",text:"Draw one band across the lower cone and one crescent-moon buckle on the established footprint.",tip:"Keep both band edges parallel as they cross the curve. Leave the buckle open inside for now so its yellow fill stays clean later."},
    {name:"Place the three stars",text:"Turn the three centers into exactly three five-point stars, then add the two shine gaps and a few short cone-fold lines.",tip:"Draw each star as a tiny zigzag around its center dot, not as a circle with points. Keep the three stars separated and do not add a fourth sparkle."},
    {name:"Ink the spellbound shapes",text:"Trace only the established hat, band, buckle, three stars, shine marks, fold lines, and flat broken shadow with thick, slightly wobbly black felt-tip.",tip:"Ink the buckle and stars first, then rotate the page for the long cone curves. Make the outer hat silhouette heavier than the small fold lines."},
    {name:"Make the magic pop",text:"Fill the established hat purple, band orange, buckle and three stars yellow, shine marks teal, and shadow deep navy; clarify only the same black contours and paper gaps.",tip:"Pull marker strokes along the cone and brim curves, not straight across them. Count one hat, one band, one buckle, three stars, two shines, and one shadow before stopping. Try a different color spell in your version if you like, but keep the bold handmade grain.",image:true}
  ]},
  {
    slug: "cartoon-paintbrush-with-rainbow-paint",
    day: "100",
    date: "Thursday, August 13",
    isoDate: "2026-08-13",
    subject: "a cartoon paintbrush with rainbow paint",
    headlineSubject: "a cartoon paintbrush<br>with rainbow paint",
    shortSubject: "a rainbow paintbrush",
    lessonTitle: "Let's draw a cartoon paintbrush with rainbow paint",
    description: "Learn how to draw a cartoon paintbrush with rainbow paint using a tilted handle, wide bristles, three parallel paint bands, bold outlines, and bright marker color.",
    intro: "Angle one face-free paintbrush across the page, build its rounded handle, metal ferrule, and wide bristles, then sweep exactly three parallel paint bands out of the tip before the black-marker and color passes. This easy 20-minute doodle gives you a practical exercise in a clean diagonal composition, parallel curves, visible marker texture, and paint that looks like it is moving without needing a complicated scene.",
    time: 20,
    difficulty: "Easy",
    accent: "#f15b5d",
    finished: "cartoon-paintbrush-with-rainbow-paint-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one face-free paintbrush angled from lower left to upper right with a coral rounded handle, blue-gray ferrule, warm-yellow bristles, exactly three parallel paint bands curling from the bristle edge in coral, yellow, and teal, two open-paper handle highlights, simple ferrule and bristle marks, thick imperfect black outlines, visible marker streaks, and one short flat navy shadow.",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Coral, warm-yellow, teal, blue-gray, and navy markers"],
    materialNote: "Start with a pale handle capsule, ferrule box, bristle trapezoid, paint route, two highlight gaps, and a flat shadow footprint. Let your black outline dry before pulling marker strokes along the handle, bristles, and three paint bands, leaving the two highlights as open paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the brush tilt", text: "Use pale pencil for one rounded handle capsule, one ferrule box, one wide bristle trapezoid, a single curling paint route, two tiny highlight ovals, and one short flat shadow footprint.", tip: "Ghost the lower-left to upper-right axis twice before drawing. This first frame should read as construction, not a pale finished brush." },
      { name: "Wrap the brush", text: "Connect the handle, ferrule, and bristle guides into one loose angled paintbrush silhouette while keeping the paint as one guide route.", tip: "Keep the handle wider at its rounded end and let the ferrule edges stay parallel. Stop the bristle edge where the paint route begins so the next step joins cleanly." },
      { name: "Sweep three paint bands", text: "Turn the guide into exactly three parallel uncolored paint bands that curl from the bristle edge and end in three rounded tips.", tip: "Draw the outer curve first, echo it twice inside, and check that the gaps remain even around the bend. Do not add stray drips or a fourth band." },
      { name: "Add the working details", text: "Add the ferrule seam, four small rivet dots, and long bristle-direction strokes without changing the brush or three paint bands.", tip: "Keep the bristle strokes long and in the same direction. Four small dots are enough to suggest the ferrule hardware without competing with the paint." },
      { name: "Reserve the highlights and shadow", text: "Add the two open-paper handle highlights and the short flat ground shadow while preserving every established brush, hardware, bristle, and paint-band line.", tip: "Leave both highlight shapes uncolored from the beginning, and keep the shadow beneath the handle instead of wrapping around it like a border." },
      { name: "Ink the established lines", text: "Trace only the established brush, three paint bands, highlights, texture marks, and shadow with thick, slightly wobbly black felt-tip.", tip: "Ink the small ferrule marks and paint tips first, then rotate the page for the long handle and paint curves. Keep the outside silhouette heaviest." },
      { name: "Pull in rainbow color", text: "Fill the handle coral, ferrule blue-gray, bristles warm yellow, and the three established paint bands coral, yellow, and teal; fill the existing shadow navy.", tip: "Pull strokes along each long form and keep both handle highlights open. Let neighboring colors dry before they touch so the black outline stays crisp." },
      { name: "Finish the rainbow brush", text: "Strengthen only established black contours and marker fills, clarify the same two paper highlights, and deepen the existing flat navy shadow.", tip: "Count one brush, one handle, one ferrule, one bristle tip, three paint bands, two highlights, and one shadow before stopping. Try another three-color palette later, but keep the curves parallel and the marker texture visible.", image: true }
    ]
  },
  {
    slug: "cartoon-axolotl-swimming",
    day: "099",
    date: "Wednesday, August 12",
    isoDate: "2026-08-12",
    subject: "a cartoon axolotl swimming",
    headlineSubject: "a cartoon axolotl<br>swimming",
    shortSubject: "a swimming axolotl",
    lessonTitle: "Let's draw a cartoon axolotl swimming",
    description: "Learn how to draw a cartoon axolotl swimming with four small limbs, three feathery gills, a surprised one-eye expression, bubbles, bold outlines, and bright marker color.",
    intro: "Sweep one cartoon axolotl through the page on a broad head-body-tail curve, fit four small swimming limbs and three feathery gills around that silhouette, then give it one oversized upward-looking eye and a tiny diamond mouth before the black-marker and color passes. The Intermediate 20-minute doodle turns a trending animal subject into a useful exercise in flowing contours, countable anatomy, expression variation, intentional paper highlights, and directional marker fill.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#ee6f7c",
    finished: "cartoon-axolotl-swimming-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one right-facing coral-pink cartoon axolotl swimming in side view with one broad rounded head, one tapered body, one broad upward-curling tail fin, exactly four small limbs, exactly three raspberry leaf-tipped external gill stalks, one oversized round eye with a deep-navy pupil looking upward, one tiny open deep-navy diamond mouth, exactly three short cheek hatches, exactly two deep-navy dorsal spots, exactly three teal bubbles, two open-paper oval highlights on the tail, thick imperfect black outlines, visible marker streaks, and one short broken teal water-shadow swoosh",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Coral-pink, raspberry, deep-navy, and teal markers"],
    materialNote: "Build the drawing in separate pencil passes: begin with a head ellipse, body bean, and tail gesture; connect those masses; add the four limb and three gill envelopes; then place the face and secondary accents. Let the thick black outline dry before pulling coral strokes along the body and tail, keeping the raspberry, navy, teal, and paper-white areas inside their established boundaries.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the swimming curve", text: "Use pale pencil for one head ellipse, one long body bean, a sweeping C-shaped tail gesture, and a centerline. Add only tiny attachment ticks for the future limbs and gills; leave the face and all accents for later.", tip: "Ghost the head-to-tail sweep twice before touching down, then compare the open paper above and below the three primitive masses. This frame should still look like raw construction, not a faint finished axolotl." },
      { name: "Wrap the head body and tail", text: "Connect the head ellipse, body bean, and tail gesture into one loose right-facing silhouette with a rounded head, tapered body, and broad curling tail fin. Keep the pale masses visible underneath and leave limbs and gills as simple route lines.", tip: "Pull the belly and back as two relaxed curves, then rotate the page for the broad tail fin. Stop the body contour at the small attachment ticks so the next shapes can join without erasing keeper lines." },
      { name: "Fit the legs and gill fan", text: "Add rough envelopes for exactly four small swimming limbs and exactly three external gill stalks. Use simple mitten and leaf masses for now; toe splits, feathery edges, and the face still come later.", tip: "Place the two smaller far limbs first and let them tuck behind the body, then add the two near limbs on top. Fan three plain gill leaves from the back of the head at clearly different angles." },
      { name: "Give the axolotl a surprised face", text: "Add one oversized round eye with its pupil high and looking upward, one tiny open diamond mouth, exactly three short cheek hatches, and the tail-fin seam. Split the four mitten ends into toes and feather the same three gill edges.", tip: "Place the pupil high in the eye before darkening it, then keep the diamond mouth small and off-center. Refine the appendages you already built without changing their count, position, or overall mass." },
      { name: "Add the spots bubbles and highlights", text: "Add exactly two dorsal spots, exactly three separate bubbles, two open-paper oval highlights, and the reserved broken water-shadow swoosh while preserving the anatomy and expression.", tip: "Space the two spots along the body curve and stack the three bubbles with uneven gaps. Keep both tail highlights open and break the shadow into short pieces so none of these accents becomes a border around the character." },
      { name: "Ink the underwater contours", text: "Trace only the established axolotl, four limbs, three gills, expression, two spots, three bubbles, two highlights, tail seam, and shadow with thick, slightly wobbly black felt-tip.", tip: "Ink the small gill leaves, fingers, face, and bubbles first, let them dry, then rotate the page for the long body and tail curves. Give the outside silhouette the heaviest line and keep the cheek hatches and tail seam lighter." },
      { name: "Fill the lagoon color", text: "Fill the established body coral pink, all three gill stalks raspberry, eye mouth and two spots deep navy, and three bubbles plus broken shadow teal while preserving both paper highlights and visible felt-tip streaks.", tip: "Pull coral strokes along the body and around the tail curl instead of straight across them. Let the raspberry and navy details dry before coloring beside them, and work around both paper highlights rather than adding white later." },
      { name: "Send the axolotl swimming", text: "Strengthen selected established black contours, even the same limited marker fills, clarify both paper highlights, and deepen only the existing broken water-shadow swoosh.", tip: "Count four limbs, three gills, one eye, one diamond mouth, three cheek hatches, two spots, three bubbles, and two highlights before stopping. Change the colors or eye direction in your own version if you like, but keep the swimming curve and handmade marker grain.", image: true }
    ]
  },
  {
    slug: "garden-hose-with-spray-nozzle",
    day: "098",
    date: "Tuesday, August 11",
    isoDate: "2026-08-11",
    subject: "a garden hose with a spray nozzle",
    headlineSubject: "a garden hose<br>with a spray nozzle",
    shortSubject: "a garden hose",
    lessonTitle: "Let's draw a garden hose with a spray nozzle",
    description: "Learn how to draw a garden hose with a spray nozzle using one coiled overlap, a pistol-grip handle, three water jets, bold outlines, and limited marker color.",
    intro: "Loop one face-free garden hose across the page, connect it to an angled pistol-grip nozzle, and reserve the collar, trigger, water marks, highlights, and flat ground shadow before the heavy black-marker pass. The Intermediate 20-minute doodle turns a familiar garden tool into a useful exercise in tube thickness, over-under overlap, confident curves, drying order, and directional marker fill.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#237451",
    finished: "garden-hose-with-spray-nozzle-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one thick forest-green garden hose forming one loose lower-left loop with a single over-under crossing, connected to one burnt-orange pistol-grip spray nozzle angled toward the upper right with one open-paper barrel collar, one cream trigger, one cream connector, exactly three black handle grip ribs, exactly three curved muted-blue water jets, exactly two detached blue drops, one open-paper highlight on the hose and one on the handle, thick imperfect black outlines, visible marker streaks, and one short flat irregular deep-navy ground-shadow patch",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Forest-green, burnt-orange, cream, muted-blue, and deep-navy markers"],
    materialNote: "Use pale pencil to place the one-loop hose route, its single crossing, the full nozzle, collar, trigger, connector, three grip ribs, three water jets, two drops, two highlight gaps, and short flat ground-shadow patch before inking. Let the black outline dry, then pull green strokes along the hose curve and keep the orange, cream, blue, and navy fills inside their established boundaries.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the coil and spray angle", text: "Use pale pencil to place one loose hose loop and its single crossing, the angled nozzle envelope, collar, trigger and connector footprints, exactly three spray routes, two drop centers, two highlight gaps, and a short flat irregular ground-shadow footprint.", tip: "Ghost the full hose loop twice before touching down, then draw its centerline in one relaxed pass. Reserve the crossing and connector now so later contours can stop cleanly instead of becoming keeper lines you must erase." },
      { name: "Wrap the hose and nozzle", text: "Build one thick loose hose loop and one connected pistol-grip nozzle silhouette with a barrel, handle, and open collar while preserving every pale hardware, spray, highlight, and shadow reserve.", tip: "Keep the hose width consistent by checking the empty strip between its two edges as you curve. Rotate the page for the loop, then use the nozzle axis to keep the barrel and handle at a clear working angle." },
      { name: "Fit the nozzle and water marks", text: "Add one collar, one trigger, one connector, exactly three grip ribs, three curved spray jets, two detached drops, two open-paper highlights, and the short flat irregular ground-shadow patch.", tip: "Wrap all three grip ribs around the same handle taper and leave open paper between them. Pull the three water jets from the collar in separate confident arcs, then place both drops beyond the spray without turning them into extra jets." },
      { name: "Ink the working contours", text: "Trace only the established hose, nozzle, collar, trigger, connector, three ribs, three jets, two drops, and highlights with thick, slightly imperfect black felt-tip, then fill the established flat shadow patch black.", tip: "Ink the small hardware and drops first, let them dry, then rotate the page for the long hose loop. Give the outside hose and nozzle silhouette more weight than the inner ribs and water marks so the tool stays readable at card size." },
      { name: "Pull in the garden color", text: "Fill the hose forest green, nozzle burnt orange, collar and hardware cream, three water jets and two drops muted blue, and flat ground shadow deep navy while preserving both open-paper highlights and visible marker streaks.", tip: "Pull the green strokes around the hose instead of across its width, and fill the orange handle from edge to center. Let each small cream or blue area dry before coloring beside it, then leave the two highlight gaps untouched." },
      { name: "Turn up the garden spray", text: "Strengthen selected established black contours, even the same limited marker fills, clarify both paper highlights, and deepen only the existing flat ground shadow.", tip: "Count one hose loop, one crossing, one nozzle, three grip ribs, three water jets, two drops, two highlights, and one flat shadow before stopping. Change the hose and nozzle colors in your own version if you like, but keep the overlap and marker grain handmade.", image: true }
    ]
  },
  {
    slug: "heart-with-a-bandage",
    day: "097",
    date: "Monday, August 10",
    isoDate: "2026-08-10",
    subject: "a heart with a bandage",
    headlineSubject: "a heart<br>with a bandage",
    shortSubject: "a bandaged heart",
    lessonTitle: "Let's draw a heart with a bandage",
    description: "Learn how to draw a heart with a bandage using a plump tilted silhouette, a clean diagonal overlap, four ventilation dots, bold outlines, and bright marker fills.",
    intro: "Tilt one plump face-free heart, reserve a diagonal bandage across its middle, and keep the two highlights, two sparkles, and broken shadow visible before the black-marker and color passes. The easy 15-minute doodle turns a friendly symbol into a useful lesson in smooth curves, overlap planning, drying order, and directional fill strokes.",
    time: 15,
    difficulty: "Easy",
    accent: "#d61f69",
    finished: "heart-with-a-bandage-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one plump raspberry-and-coral heart tilted slightly clockwise with one teal adhesive bandage crossing diagonally from lower left to upper right, one warm-yellow center pad, two rounded adhesive ends with exactly four open-paper ventilation dots total, two open-paper oval heart highlights, exactly two small warm-yellow sparkle accents, thick imperfect black outlines, visible marker streaks, a few pale construction traces, and one broken deep-navy shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Raspberry, coral, teal, warm-yellow, and deep-navy markers"],
    materialNote: "Use pale pencil to place the heart, diagonal bandage, center pad, four ventilation dots, two highlight gaps, two sparkles, and broken shadow before inking. Let the black outline dry, then pull raspberry and coral marker around the bandage, fill the teal ends and yellow pad separately, and keep every dot and highlight as open paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the heart and bandage", text: "Use pale pencil to place the slightly tilted heart envelope and center axis, the complete diagonal bandage footprint, one center-pad box, two heart-highlight reserves, two sparkle centers, and one broken shadow footprint.", tip: "Ghost both heart lobes before touching down, then lay a straight diagonal axis across the center. Reserve the entire bandage now so later heart lines and color can stop around it instead of becoming marks you must erase." },
      { name: "Shape the plump heart", text: "Wrap the pale guide with one loose face-free heart contour while preserving the empty diagonal bandage, highlight, sparkle, and shadow reserves.", tip: "Rotate the page to pull each lobe in one confident arc, and let one lobe sit slightly higher than the other. Keep the point soft rather than pinched, then compare the open paper on both sides of the bandage route." },
      { name: "Build the bandage overlap", text: "Add one diagonal bandage with a central pad, two rounded ends, exactly four ventilation dots total, two open-paper heart highlights, exactly two sparkle accents, and the broken shadow contour.", tip: "Draw the two long bandage edges parallel first, then cap both ends with half circles. Count two ventilation dots on each end, and stop the heart's interior marks at the bandage boundary so the overlap stays physically clean." },
      { name: "Ink the caring contours", text: "Trace only the established heart, bandage, center pad, four dots, two highlights, two sparkles, and broken shadow with thick, slightly wobbly black felt-tip.", tip: "Ink the small dots and pad first, let them dry, then rotate the page for the long heart and bandage curves. Give the outside silhouettes more weight than the dot and highlight rings so the doodle remains readable at thumbnail size." },
      { name: "Fill the hopeful color", text: "Fill the established heart with raspberry and coral, both bandage ends with teal, the center pad with warm yellow, and the broken shadow with deep navy while preserving both open-paper highlights and visible marker streaks.", tip: "Pull marker strokes with each form: around the heart lobes, along the bandage, and across the center pad. Let neighboring colors dry before they touch, and color around every dot and highlight instead of painting over the reserved paper." },
      { name: "Patch up the finish", text: "Strengthen selected established black contours, even the same marker fills, clarify the two paper highlights and two sparkles, and deepen only the existing broken shadow.", tip: "Count one heart, one bandage, one center pad, four ventilation dots, two highlights, two sparkles, and one shadow before stopping. Try different care-and-repair colors in your own version, but keep the clean diagonal overlap and handmade marker grain.", image: true }
    ]
  },
  {
    slug: "open-book-with-ribbon-bookmark",
    day: "096",
    date: "Sunday, August 9",
    isoDate: "2026-08-09",
    subject: "an open book with a ribbon bookmark",
    headlineSubject: "an open book<br>with a ribbon bookmark",
    shortSubject: "an open book",
    lessonTitle: "Let's draw an open book with a ribbon bookmark",
    description: "Learn how to draw an open book with a ribbon bookmark using two page blocks, a center gutter, curled corners, stacked page edges, bold outlines, and bright marker fills.",
    intro: "Open one face-free book into two broad page shapes, tuck a ribbon through the center gutter, and keep the page faces free of writing while you build the lower edges, curls, shadow, black outlines, and bright marker color. The easy 15-minute doodle turns a familiar book into a useful exercise in mirrored curves, overlap planning, drying order, and directional fill strokes.",
    time: 15,
    difficulty: "Easy",
    accent: "#d61f69",
    finished: "open-book-with-ribbon-bookmark-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one open book in a shallow three-quarter view with exactly two blank page blocks, one black V-shaped center gutter, one coral ribbon bookmark hanging from the gutter, one small curled outer corner on each page, exactly three stacked warm-yellow lower page-edge bands per side, raspberry marker fill across the left page and cover plane, teal marker fill across the right page and cover plane, small open-paper cover-edge highlights, thick imperfect black outlines, visible marker streaks, restrained edge hatching, and one broken deep-navy shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Raspberry, teal, warm-yellow, coral, and deep-navy markers"],
    materialNote: "Use pale pencil to place the complete spread, gutter, lower page blocks, cover edge, bookmark route, two curls, six lower bands, highlight gaps, and shadow first. Color the small coral ribbon and yellow bands lightly, let them dry, trace the established black keeper lines, then pull the broad raspberry and teal page fills with the page curves while keeping the blank surfaces free of text-like marks.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the hinge gesture", text: "Use only a few very pale pencil strokes to place one center hinge, the shallow spread angle, two page-span arcs, and four outer corner points without closing the book or adding thickness, ribbon, curls, bands, highlights, shadow, ink, or color.", tip: "Ghost the full spread before touching down, then mark the hinge and outer corners first. Stop while the drawing still looks like a loose gesture; the purpose is to control width and tilt, not to preview the finished book." },
      { name: "Shape the two page faces", text: "Turn the sparse gesture into exactly two loose blank page-face silhouettes meeting at one V-shaped center gutter, with no lower thickness, cover, ribbon, curls, bands, highlights, shadow, ink, or color yet.", tip: "Rotate the page to pull each long outer edge in one relaxed stroke. Use the gutter as the hinge and compare the two page widths, but leave the entire area below the page faces open for the next construction job." },
      { name: "Build the layered book", text: "Add the lower page-block thickness, one visible cover edge, one ribbon footprint from the gutter, two outer corner-curl silhouettes, exactly three lower-band routes per side, small cover-highlight gaps, and one broken shadow footprint in pale pencil.", tip: "Echo the lower page curves to create thickness, then count three band routes on each side. Stop the gutter, cover, and band lines at the ribbon footprint and curl silhouettes so every later overlap is already physically resolved." },
      { name: "Ink the book and ribbon", text: "Trace the established page, gutter, thickness, cover, ribbon, curl, band, highlight, and shadow boundaries with thick, slightly wobbly black felt-tip, then fill only the single ribbon coral without changing the book geometry.", tip: "Ink the small ribbon and curls first, then rotate the page for the long structural edges. Keep the gutter and cover lines broken where the ribbon overlaps them, and let the coral dry before the next color stage." },
      { name: "Band the lower page edges", text: "Darken exactly three stacked lower page-edge bands per side, fill those bands warm yellow, preserve the small cover-edge highlight gaps, and add one broken deep-navy shadow while leaving both broad page faces unmarked.", tip: "Pull each yellow stroke along the page curve and count three bands on both sides before moving on. Keep the shadow outside the book and ribbon silhouettes, and leave broken paper gaps so it does not become a smooth digital oval." },
      { name: "Hatch the cover edges", text: "Add short handmade hatching only along the established outer cover edges and deepen the same broken navy shadow while preserving every inked boundary, yellow band, coral ribbon, curl, and highlight gap.", tip: "Let the yellow and navy marker dry before adding short hatching that follows the cover thickness. Keep the heaviest accents at the outside corners and under the book instead of retracing every line from the prior step." },
      { name: "Fill the bright page color", text: "Fill the established left blank page face and cover plane raspberry and the right blank page face and cover plane teal while preserving the yellow bands, coral ribbon, navy shadow, highlight gaps, and visible marker grain.", tip: "Pull broad marker strokes from the gutter toward each outer edge so the streaks follow the pages. Work one side at a time, let the first color dry, and stop short of the black outlines to avoid muddy bleed." },
      { name: "Turn the page on the finish", text: "Strengthen selected established black edges, even the same marker fills, clarify the cover-edge highlight gaps, and deepen only the existing hatching and broken shadow.", tip: "Count two page blocks, one gutter, one ribbon, two curls, three yellow bands per side, and one shadow before stopping. Change the page palette in your own version if you like, but keep the overlap order, blank surfaces, and handmade marker grain.", image: true }
    ]
  },
  {
    slug: "pickleball-paddle-and-ball-in-motion",
    day: "095",
    date: "Saturday, August 8",
    isoDate: "2026-08-08",
    subject: "a pickleball paddle and ball in motion",
    headlineSubject: "a pickleball paddle<br>and ball in motion",
    shortSubject: "a pickleball paddle",
    lessonTitle: "Let's draw a pickleball paddle and ball in motion",
    description: "Learn how to draw a pickleball paddle and ball in motion with a wrapped grip, three color blocks, seven visible ball holes, swing arcs, speed dashes, thick outlines, and bright marker fills.",
    intro: "Tilt one face-free pickleball paddle into a quick swing, float one perforated ball just beyond its face, and place the rim, grip, color blocks, holes, highlights, and motion marks before the heavy marker pass. Raspberry, teal, mustard, coral, and deep navy give the 20-minute sports doodle plenty of court energy while visible felt-tip streaks keep it handmade and attainable.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#d61f69",
    finished: "pickleball-paddle-and-ball-in-motion-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one diagonal pickleball paddle with one thick oval face divided into raspberry, teal, and mustard color blocks by exactly two diagonal routes, one doubled black rim, one short neck, one coral handle with exactly three curved grip bands and a small end cap, one mustard pickleball at upper right with exactly seven visible open holes, two black paddle-swing arcs, exactly three black ball-speed dashes, two open-paper oval highlights on the paddle face, thick imperfect black outlines, visible marker streaks, and one broken deep-navy shadow beneath the handle",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Raspberry, teal, mustard, coral, and deep-navy markers"],
    materialNote: "Use pencil to place the complete paddle, doubled rim, neck, handle, three grip bands, blank ball, two face routes, seven hole positions, two swing arcs, three speed dashes, two highlights, and shadow before inking. Let the black felt-tip dry before filling the raspberry, teal, mustard, coral, and navy areas, and keep the holes and highlights as open paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the quick volley", text: "Use pale construction to place the diagonal paddle face, doubled-rim guide, neck, tapered handle, blank ball circle, exactly three grip-band routes, exactly two face-color routes, two swing arcs, three speed dashes, two paddle-face highlights, and one broken shadow footprint.", tip: "Ghost the paddle oval and its long center axis before touching down, then compare the handle length with the face. Keep the ball blank for now, and reserve the motion marks and highlights so no later line has to cut through the paddle or ball." },
      { name: "Wrap the paddle silhouette", text: "Add a loose contour for one thick oval paddle, one short neck, one tapered handle, and one separate blank ball while preserving every grip, pattern, motion, highlight, and shadow route.", tip: "Rotate the page and pull each long paddle edge in one relaxed pass. Keep the neck centered on the oval and match the paper gap around the ball so the action angle does not drift." },
      { name: "Fit the rim and grip", text: "Clarify the doubled paddle rim, neck attachment, small handle end cap, exactly three curved grip bands, and the ball contour without adding holes, black ink, or color.", tip: "Echo the outer oval with a narrow inner rim instead of redrawing a separate shape. Wrap all three grip bands around the same handle taper and stop each band cleanly at the handle edges." },
      { name: "Divide the face and ball", text: "Add exactly two diagonal routes across the paddle face and exactly seven unfilled round holes inside the established ball while keeping the silhouette and grip unchanged.", tip: "Pull both diagonal routes parallel enough to create one broad center block, then place the ball's center hole first and space six around it. Count all seven before darkening any circle." },
      { name: "Kick up the volley motion", text: "Add two curved paddle-swing arcs, exactly three short ball-speed dashes, two open-paper oval highlights on the paddle face, and the established broken shadow.", tip: "Ghost the two long arcs beside the paddle before drawing them and keep all three short dashes beside the ball. Leave open paper between every motion mark and the subject silhouettes so the action remains crisp." },
      { name: "Ink the court-ready lines", text: "Trace only the established paddle, rim, neck, three grip bands, two face routes, ball, seven holes, motion marks, highlights, and shadow with thick, slightly wobbly black felt-tip, then add restrained grip and rim hatching.", tip: "Ink the seven small holes and grip bands first, let them dry, then rotate the page for the large oval. Give the outside silhouette the heaviest line and keep the inner rim and hatching lighter." },
      { name: "Fill the bright court color", text: "Fill the three paddle blocks raspberry, teal, and mustard, the grip coral, the ball mustard around all seven holes, and the broken shadow deep navy while preserving both paper highlights and visible marker streaks.", tip: "Pull the paddle strokes along each diagonal block and the grip strokes around the handle. Let neighboring fills dry before they touch, and color around every hole and highlight instead of painting over the reserved paper." },
      { name: "Snap the pickleball finish", text: "Thicken selected established black edges, even the same marker fills, clarify both paddle highlights, and deepen only the existing grip hatching and broken shadow.", tip: "Count one paddle, one ball, three grip bands, two face routes, seven holes, two swing arcs, three speed dashes, two highlights, and one shadow before stopping. Change the paddle palette if you like, but keep the face-free action and handmade marker grain.", image: true }
    ]
  },
  {
    slug: "raccoon-peeking-from-trash-can",
    day: "094",
    date: "Friday, August 7",
    isoDate: "2026-08-07",
    subject: "a raccoon peeking from a trash can",
    headlineSubject: "a raccoon<br>peeking from a trash can",
    shortSubject: "a peeking raccoon",
    lessonTitle: "Let's draw a raccoon peeking from a trash can",
    description: "Learn how to draw a mischievous raccoon peeking from a ribbed trash can with two paws, an asymmetric side-eye, a ringed tail, bold outlines, and retro marker color.",
    intro: "Build one mischievous raccoon around a big peeking head, two gripping paws, and a striped tail, then fit those shapes into an open ribbed trash can before the heavy marker pass. The asymmetric side-eye, teal metal, charcoal markings, and visible felt-tip grain make this 20-minute challenge playful without turning it into glossy character art.",
    time: 20,
    difficulty: "Challenge",
    accent: "#138f8c",
    finished: "raccoon-peeking-from-trash-can-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one mischievous cool-gray raccoon peeking from one open teal trash can with exactly two coral-lined ears, two asymmetric charcoal mask patches, one half-lidded eye and one wide eye glancing toward the right side of the page, one raised brow, one dark nose, one crooked grin with one small tooth, exactly two gray paws gripping the front rim, one curled gray tail with exactly three charcoal bands, exactly two can handles, exactly four long can ribs, one tall open-paper highlight, two mustard accent blocks, one diamond-shaped dent, thick imperfect black outlines, visible marker streaks, and one broken deep-navy shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Cool-gray, charcoal, teal, coral, mustard, and deep-navy markers"],
    materialNote: "Use pencil to place the complete can, raccoon head, two ears, two paws, tail, face, two handles, four ribs, three tail bands, highlight, accent blocks, dent, and shadow first. Let the black felt-tip dry before filling the gray, charcoal, teal, coral, mustard, and navy areas.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the midnight visitor", text: "Use pale construction to place one tapered can, its oval rim, the raccoon head, two ears, two paw ovals, one curled tail route, face axes, two handles, four rib routes, one diamond dent, two accent blocks, one tall highlight, and a broken shadow footprint.", tip: "Ghost the can rim and head circle before touching down, then compare their widths. Reserve the head, both paws, and full tail route now so the rim and ribs can stop around them instead of becoming lines you must erase later." },
      { name: "Wrap the peeking silhouette", text: "Add a loose contour for the open trash can, raccoon head, exactly two ears, exactly two paws gripping the rim, and one thick curled tail while preserving every face, hardware, rib, accent, highlight, and shadow route.", tip: "Pull the cheek tufts outward in a few broad points rather than tiny fur zigzags. Keep the back rim hidden behind the head, stop the front rim at both paws, and let the tail cross only the lower-right can area you reserved." },
      { name: "Fit the paws tail and can", text: "Clarify the doubled rim, bottom band, exactly two handles, exactly four long ribs, rounded muzzle, both gripping paws, and the thick tail on the reserved construction.", tip: "Draw the paws before the front rim so their fingers sit on top, then rotate the page for the four long ribs. Stop every rib at the rim, paws, tail, or bottom band instead of drawing through an overlap." },
      { name: "Place the mask and tail bands", text: "Add two asymmetric mask patches, two empty eye openings, one raised-brow route, the dark nose, a crooked grin with one small tooth, cheek-tuft guides, and exactly three unfilled tail-band guides.", tip: "Keep the two eye openings visibly different: one flatter and one rounder. Space the three tail bands around the curve, and trace the crooked grin in one relaxed pass so the expression feels sly rather than symmetrical." },
      { name: "Aim the side-eye and can details", text: "Add both pupils glancing toward the page's right, keep one eye half-lidded and the other wider, clarify the raised brow and cheek tufts, then place one diamond dent, two accent blocks, one tall highlight, and the broken shadow.", tip: "Place both pupils before darkening either one and compare their direction across the nose. Keep the tall highlight open, the two accent blocks separate, and the shadow outside the can and tail silhouettes." },
      { name: "Ink the sneaky keeper drawing", text: "Trace only the established raccoon, can, expression, three tail bands, four ribs, dent, accents, highlight, and shadow with thick, slightly wobbly black felt-tip, then add restrained fur and metal hatching.", tip: "Ink the pupils, mask edges, fingers, and tail bands first, let them dry, then rotate the page for the long can contour and ribs. Use the heaviest line on the outside silhouette and lighter hatching inside." },
      { name: "Fill the alley-night color", text: "Fill the established fur cool gray, masks and three tail bands charcoal, can teal, ear interiors coral, two accent blocks mustard, and shadow deep navy while preserving the tall paper highlight and visible marker streaks.", tip: "Pull teal strokes vertically with the can ribs and gray strokes outward through the cheek fur. Let adjacent fills dry before they touch, and work around the eye whites, tooth, and can highlight instead of covering them." },
      { name: "Lock in the midnight mischief", text: "Thicken selected established black edges, even the same marker fills, deepen the existing fur hatching and shadow, sharpen the tall highlight, and remove only pale guides that distract.", tip: "Count two ears, two eyes, two paws, one tooth, three tail bands, two handles, four ribs, two accent blocks, one dent, and one shadow before stopping. Change the can color or expression in your own version, but keep the overlap order and handmade grain.", image: true }
    ]
  },
  {
    slug: "root-beer-float-with-straw",
    day: "093",
    date: "Thursday, August 6",
    isoDate: "2026-08-06",
    subject: "a root beer float with a striped straw",
    headlineSubject: "a root beer float<br>with a striped straw",
    shortSubject: "a root beer float",
    lessonTitle: "Let's draw a root beer float with a striped straw",
    description: "Learn how to draw a root beer float with a handled glass mug, one vanilla scoop, foamy cap, striped straw, three bubbles, glass highlights, thick felt-tip outlines, and retro marker color.",
    intro: "Build one face-free root beer float around a chunky glass mug, reserve one large vanilla scoop and foamy cap above the drink, then fit the striped straw, bubbles, glass highlights, and shadow before the heavy marker pass. Earthy brown, cream, aqua, and red turn the 20-minute drawing into a cheerful soda-fountain doodle without polishing away the felt-tip grain.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#8a4a25",
    finished: "root-beer-float-with-straw-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one root beer float in a three-quarter handled glass mug with one dark root-beer fill, exactly one large vanilla scoop, one irregular foamy cap, exactly one diagonal striped muted-aqua-and-red straw, exactly three small bubbles inside the drink, exactly two open-paper glass highlights, one clear side handle, a heavy glass base, thick imperfect black outlines, visible marker streaks, and one broken cool-gray ground shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Root-beer brown, cream, muted-aqua, red, and cool-gray markers"],
    materialNote: "Use pencil to place the complete mug, handle, drink line, scoop, foam, straw, three bubbles, two highlights, and shadow first. Let the black outline dry before filling the brown, cream, aqua, red, and gray marker areas, and keep the glass highlights as open paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the float in the mug", text: "Use pale construction to place one thick glass mug, its side handle, root-beer level, one large scoop circle, irregular foam cap, one diagonal straw route, exactly three bubbles, two glass highlights, and one broken shadow footprint.", tip: "Ghost the mug envelope and scoop before touching down, then compare their widths. Reserve the scoop and handle now so the drink, foam, and far mug wall stop cleanly instead of becoming lines you must erase later." },
      { name: "Shape the frosty mug", text: "Wrap the guides with one sturdy three-quarter mug, thick inner rim, tapered sides, heavy base, one clear handle, and the root-beer plane while preserving every scoop, foam, straw, bubble, highlight, and shadow route.", tip: "Draw the near mug wall first, then use its slope to aim the far wall. Keep the inner and outer handle curves parallel, and trace the root-beer level with your finger so it stops around the reserved scoop and glass edges." },
      { name: "Float the scoop and fizz", text: "Clarify exactly one large vanilla scoop, one irregular foam cap, one striped straw, exactly three bubbles inside the drink, two open-paper glass highlights, and the established broken shadow.", tip: "Vary the foam lobes around the scoop instead of making a perfect cloud. Keep all three bubbles inside the dark drink, and let the straw disappear only behind the scoop edge you reserved in the first panel." },
      { name: "Ink the soda-fountain lines", text: "Trace only the established mug, handle, drink, scoop, foam, straw, three bubbles, two highlights, and shadow with thick, slightly wobbly black felt-tip, then add sparse foam and glass hatching.", tip: "Ink the bubbles and straw stripes first, let them dry, then rotate the page for the large mug curves. Give the outside silhouette the heaviest line and keep the glass and foam hatching lighter." },
      { name: "Pour in the retro color", text: "Fill the established drink root-beer brown, scoop and foam cream, straw muted aqua and red, and glass edges plus shadow cool gray while preserving visible marker streaks and both paper highlights.", tip: "Pull the brown strokes vertically through the mug and work around every bubble and highlight. Let adjoining fills dry before they touch, and use one extra cream pass only where the scoop turns away from the light." },
      { name: "Frost the float finish", text: "Thicken selected established black edges, even the existing fills, deepen the same foam hatching and shadow, sharpen both highlight gaps, and remove only pale guides that distract.", tip: "Count one mug, one handle, one scoop, one foam cap, one straw, three bubbles, two highlights, and one shadow before stopping. Change the soda-fountain colors if you like, but keep the same overlaps and handmade marker grain.", image: true }
    ]
  },
  {
    slug: "retro-perfume-bottle-with-atomizer",
    day: "001",
    date: "Wednesday, May 6",
    isoDate: "2026-05-06",
    subject: "a retro perfume bottle with an atomizer",
    headlineSubject: "a retro perfume bottle<br>with an atomizer",
    shortSubject: "a perfume bottle with an atomizer",
    lessonTitle: "Let's draw a retro perfume bottle with an atomizer",
    description: "Learn how to draw a retro perfume bottle with a faceted glass body, blank oval label, stepped stopper, curved atomizer hose, ribbed squeeze bulb, thick felt-tip outlines, and saturated marker color.",
    intro: "Build one face-free perfume atomizer around a squat faceted bottle, reserve its blank oval label, and connect one curved hose to a ribbed squeeze bulb before the heavy marker pass. This honest archive lesson is a newly made 25-minute study in glass facets, hardware overlap, and saturated felt-tip texture—not a claim about earlier visitors, comments, activity, or popularity.",
    time: 25,
    difficulty: "Intermediate",
    accent: "#e83a6f",
    finished: "retro-perfume-bottle-with-atomizer-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one retro perfume atomizer in a three-quarter view with one squat raspberry faceted bottle, one blank teal oval label, one short neck, one mustard stepped stopper, exactly one curved deep-navy hose, exactly one ribbed mustard squeeze bulb, one broad white bottle highlight, small paper-white glints, thick imperfect black outlines, visible marker streaks, and one broken deep-navy ground shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Raspberry, teal, mustard, and deep-navy markers"],
    materialNote: "Use pencil to place the complete bottle, blank label, neck, stopper, hose, bulb, facets, highlights, and shadow first. Let the black outline dry before filling the raspberry, teal, mustard, and navy marker areas, and keep the white reflection gaps as open paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the atomizer", text: "Use pale construction to place one squat faceted bottle, the blank oval label, short neck, stepped stopper, complete C-curved hose, ribbed squeeze bulb, bottle highlights, facet routes, and broken shadow footprint.", tip: "Ghost the bottle envelope and bulb before touching down, then compare their heights. Reserve the label and hose path now so the facet lines stop around the oval and the hose can begin behind the stopper instead of crossing the bottle later." },
      { name: "Shape the perfume bottle", text: "Wrap the guides with one broad glass silhouette, its shoulder and side facets, one blank oval label, one short neck, and one stepped stopper while preserving every hose, bulb, highlight, and shadow route.", tip: "Pull the outer glass edges as slightly uneven straight segments and keep the bottle base broad enough to feel stable. Leave the label completely blank and trace the neck into the shoulder with your finger before darkening either overlap." },
      { name: "Connect the squeeze bulb", text: "Clarify exactly one curved hose, one ribbed squeeze bulb, the established facet breaks, the open-paper reflection shapes, and the broken shadow on their reserved routes.", tip: "Keep both sides of the hose parallel through the bend, then taper the small connector into the bulb. Space the bulb ribs around its rounded form, and stop the shadow at both silhouettes so it never becomes a line through the object." },
      { name: "Ink the vintage contours", text: "Trace only the established bottle, blank label, stopper, hose, bulb, facets, reflections, and shadow with thick, slightly wobbly black felt-tip.", tip: "Ink the small stopper and bulb ribs first, let them dry, then rotate the page for the bottle and hose. Give the outside silhouette the heaviest line and keep the facets lighter so the glass remains readable." },
      { name: "Add the retro marker palette", text: "Fill the established bottle raspberry, blank label teal, stopper and bulb mustard, and hose plus broken shadow deep navy while preserving visible marker streaks and the open-paper highlights.", tip: "Pull raspberry strokes along each glass facet and mustard strokes around the bulb ribs. Let neighboring areas dry before they touch, and leave the white reflection shapes open instead of polishing the marker grain flat." },
      { name: "Polish the atomizer", text: "Thicken selected established black edges, even the existing fills, sharpen the same reflection gaps, deepen the established shadow, and erase only pale guides that distract.", tip: "Count one bottle, one blank label, one stopper, one hose, one squeeze bulb, and one shadow before stopping. Change the perfume colors if you like, but keep the face-free hardware, overlap order, and handmade marker texture clear.", image: true }
    ]
  },
  {
    slug: "cartoon-oyster-with-pearl",
    day: "092",
    date: "Wednesday, August 5",
    isoDate: "2026-08-05",
    subject: "an oyster with a pearl",
    headlineSubject: "an oyster<br>with a pearl",
    shortSubject: "an oyster with a pearl",
    lessonTitle: "Let's draw an oyster with a pearl",
    description: "Learn how to draw an open oyster with two hinged shell halves, one large pearl, a scalloped inner lip, broad radiating ribs, thick felt-tip outlines, visible marker grain, and a bright tide-pool palette.",
    intro: "Open one face-free oyster around a raised fan shell and cupped lower half, reserve one large pearl in the center, and build the hinge, scalloped lip, and radiating ribs before the heavy marker pass. Seafoam, coral, navy, and soft gray turn the 20-minute drawing into a bold tide-pool study without adding a sticker border or glossy finish.",
    time: 20,
    difficulty: "Challenge",
    accent: "#159d91",
    finished: "cartoon-oyster-with-pearl-finished-v1.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one open oyster in a three-quarter view with exactly two hinged shell halves, one raised seafoam fan shell, one cupped seafoam lower shell, one dark navy hinge, exactly one large pearl-gray pearl seated in the center, one coral scalloped inner lip, one muted-gray lower shell bed, broad radiating ribs, one thin white crescent highlight on the pearl, one thin white highlight along the upper rim, thick imperfect black outlines, visible marker streaks, and one broken deep-navy ground shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Seafoam, coral, deep-navy, and gray markers"],
    materialNote: "Use pencil to place both shell halves, the hinge, pearl, inner lip, rib routes, two narrow highlights, and shadow first. Let the black outline dry before filling the seafoam, coral, navy, and gray marker areas, and keep the highlight gaps as open paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the open shell", text: "Use pale construction to place exactly two hinged shell envelopes, the small hinge, one large pearl circle, the scalloped inner lip, broad rib routes, one narrow pearl highlight, one narrow upper-rim highlight, and one broken shadow footprint.", tip: "Ghost the raised fan and lower cup before touching down, then compare their widths around the hinge. Reserve the pearl circle now so every lower-shell rib and lip line stops around it instead of becoming a keeper line you must erase later." },
      { name: "Shape the hinged shell", text: "Wrap the guides with one raised upper shell, one cupped lower shell, one hinge, and one scalloped inner lip while preserving the pearl, rib, narrow-highlight, and shadow routes.", tip: "Rotate the page for the broad scalloped edges and let the lower half flatten slightly in perspective. Keep the upper shell attached at the dark hinge, and compare the open wedge behind the pearl so the oyster does not look pasted together." },
      { name: "Seat the pearl and ribs", text: "Clarify exactly one round pearl, the broad radiating rib rhythm on both shell halves, one narrow pearl highlight, one narrow upper-rim highlight, and the established broken shadow.", tip: "Draw a few main rib directions first, then fill the larger gaps with shorter lines. Stop every lower rib at the reserved pearl circle, and keep both highlights slender so they read as shine rather than a pair of eyes." },
      { name: "Ink the tidal contours", text: "Trace only the established shell halves, hinge, lip, pearl, ribs, highlights, and shadow with thick, slightly wobbly black felt-tip, then add sparse short hatching along the existing ribs.", tip: "Ink the hinge and pearl first, let them dry, then rotate the page for the large shell curves. Give the outside silhouette the heaviest line and keep the interior ribs lighter so the open shell retains depth." },
      { name: "Fill the tide-pool palette", text: "Fill the established shell seafoam, inner lip coral, hinge and shadow deep navy, and the pearl plus lower shell bed softly gray while preserving visible marker streaks and both narrow paper highlights.", tip: "Pull the seafoam strokes outward along the ribs and the coral strokes around the scalloped lip. Let each area dry before filling beside it, and use one extra gray pass only along the pearl's lower edge so it stays round." },
      { name: "Polish the hidden pearl", text: "Thicken selected established black edges, even the existing fills, deepen the rib hatching and shadow, sharpen the same two narrow highlights, and erase only pale guides that distract.", tip: "Count two shell halves, one hinge, one pearl, one lip, and one shadow before stopping. Change the tide-pool colors if you like, but keep the same face-free opening, centered pearl, and handmade marker grain.", image: true }
    ]
  },
  {
    slug: "cartoon-saxophone-with-music-notes",
    day: "002",
    date: "Thursday, May 7",
    isoDate: "2026-05-07",
    subject: "a cartoon saxophone with music notes",
    headlineSubject: "a cartoon saxophone<br>with music notes",
    shortSubject: "a cartoon saxophone",
    lessonTitle: "Let's draw a cartoon saxophone with music notes",
    description: "Learn how to draw a cartoon saxophone with a flared bell, curved brass body, dark mouthpiece, seven colored key pads, three key rods, two music notes, two sound arcs, bold outlines, and textured marker color.",
    intro: "Swing one face-free cartoon saxophone around a broad bell and rising J-curve, then place seven colored key pads, three rod routes, two music notes, and two sound arcs before adding warm brass marker. This honest archive lesson is a newly made 25-minute study in curved instrument shapes, hardware rhythm, and bold felt-tip overlap—not a claim about earlier visitors, comments, activity, or popularity.",
    time: 25,
    difficulty: "Challenge",
    accent: "#d59616",
    finished: "cartoon-saxophone-with-music-notes-finished-v2.jpg",
    finishedAlt: "Handmade face-free felt-tip marker drawing of one warm mustard-and-ochre cartoon saxophone with one broad flared bell, one curved body and bent neck, one deep-navy mouthpiece, exactly seven round key pads alternating teal and coral, three long key rods, one small strap loop, exactly two coral music notes, exactly two coral sound arcs, three white paper highlights, thick imperfect black outlines, visible marker grain, and one broken deep-navy shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Mustard, ochre, deep-navy, teal, and coral markers"],
    materialNote: "Keep the first five stages light in pencil: raw guides, rough silhouette, refined structure, seven pad circles, then the hardware and sound marks. Ink the complete keeper drawing only after every element is placed; let the black line dry before adding marker fills.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Gesture the bell and J curve", text: "Begin with only pale construction: tilt one large ellipse for the bell, sweep a long J-shaped centerline through the body, add a few tube-width cross guides, raise the neck axis, and cap it with a small mouthpiece wedge.", tip: "This stage should still look like a diagram, not a saxophone. Ghost the J curve before touching down, keep the bell ellipse wider than the neck, and leave out every key, note, reflection, shadow, and decorative mark." },
      { name: "Wrap the rough saxophone silhouette", text: "Draw a loose outer contour around the guides to form the flared bell, rounded lower bow, rising body tube, bent neck, and tapered mouthpiece while leaving the blue construction visible.", tip: "Work from the bell down through the bow and back up the neck. Keep the tube thickness fairly even, and use the cross guides to stop the two sides from pinching together." },
      { name: "Refine the bell and neck structure", text: "Clarify the bell with a doubled rim, define the lower bow seam, add two narrow neck collars, sharpen the mouthpiece planes, and sketch one pale curved guide for the later key rhythm.", tip: "Treat the bell rim as two nested ellipses and make the collar bands follow the neck's bend. Do not add key circles yet—the curved guide is enough to reserve their path." },
      { name: "Place seven key pads", text: "Space exactly seven unfilled circles along the curved key guide, stepping them from the upper tube toward the lower bow, then add the small strap loop on the outside edge.", tip: "Place the top and bottom pads first, divide the gap with five more, and count all seven before moving on. Keep every circle open so color remains a later, clearly visible step." },
      { name: "Connect the keys and sound marks", text: "Join the pads with three long rod routes, short connector arms, and small caps. Add exactly two music notes, two sound arcs, three open-paper highlight shapes, and a light broken shadow beneath the saxophone.", tip: "Stop every connector at a pad or body edge instead of drawing through it. Keep the notes separate above the bell and let the shadow follow the instrument's footprint without becoming a solid block." },
      { name: "Ink the complete keeper drawing", text: "Trace the established silhouette, seven pads, rods, loop, notes, arcs, highlights, and shadow with thick imperfect black felt-tip, then add restrained hatching inside the bell and hardware.", tip: "Ink small pads and connector arms first, then rotate the page for the long outside contour. Use the heaviest line on the silhouette and lighter hatching inside so the hardware stays readable." },
      { name: "Fill the brass and bright accents", text: "Fill the saxophone with mustard and ochre, alternate teal and coral across all seven pads, color the two notes and arcs coral, and add deep navy to the mouthpiece and broken shadow while preserving the three highlights.", tip: "Let the black outline dry, then follow the tube's curve with visible marker strokes. Work around every pad and white highlight instead of painting through them, and resist over-layering the handmade grain." },
      { name: "Tune the final marker rhythm", text: "Thicken selected established black edges, even the existing fills, deepen the existing bell hatching and broken shadow, clarify the same three highlights, and erase only pale guides that distract.", tip: "Count seven key pads, three rod routes, two notes, and two sound arcs before stopping. The final pass should polish what is already present—it should not add new hardware, decoration, or color areas.", image: true }
    ]
  },
  {
    slug: "hot-air-balloon-with-clouds",
    day: "091",
    date: "Tuesday, August 4",
    isoDate: "2026-08-04",
    subject: "a hot-air balloon",
    headlineSubject: "a hot-air<br>balloon",
    shortSubject: "a hot-air balloon",
    lessonTitle: "Let's draw a hot-air balloon",
    description: "Learn how to draw a hot-air balloon with a scalloped envelope, five bright marker bands, two suspension ropes, two burners, a woven basket, three clouds, and bold handmade outlines.",
    intro: "Build one face-free hot-air balloon around a broad scalloped envelope, divide it into five colorful bands, and connect the neck, burner frame, and basket before the heavy black-marker pass. Three loose cloud wisps and visible fill streaks keep the 20-minute doodle playful without turning it into polished travel art.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#168d93",
    finished: "hot-air-balloon-with-clouds-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one face-free hot-air balloon with one scalloped envelope divided by exactly four curved seams into five broad raspberry, mustard, teal, cobalt, and raspberry bands, one narrow neck, exactly two suspension ropes, exactly two small mustard burner shapes, one rectangular warm-brown woven basket, two open white paper highlight gaps, exactly three pale-cobalt cloud wisps, thick imperfect black outlines, and visible marker streaks",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Raspberry, mustard, teal, cobalt, pale-blue, and warm-brown markers"],
    materialNote: "Use pencil to place the complete envelope, four seams, neck, both ropes, both burners, basket, highlights, and three clouds first. Let the black outline dry before filling the saturated balloon bands and basket.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the balloon flight", text: "Use pale construction to place the broad envelope, exactly four curved seam routes, narrow neck, two suspension ropes, two burners, rectangular basket, two highlight gaps, and exactly three cloud wisps.", tip: "Ghost the outside curve twice before touching down, then compare the five band widths around the center line. Reserve the highlight gaps and basket-rim overlap now so later seams and ropes stop cleanly." },
      { name: "Shape the envelope and basket", text: "Wrap the guides with one gently scalloped balloon envelope, narrow neck, and rectangular basket while preserving every seam, rope, burner, highlight, and cloud route.", tip: "Rotate the page for each long envelope side and keep the center band widest. Check the negative space between neck and basket so the burner frame stays tall enough to read." },
      { name: "Connect the flight details", text: "Clarify exactly four panel seams, two suspension ropes, two burner shapes, two open-paper highlights, and three separate cloud wisps on their reserved routes.", tip: "Pull each seam from crown to neck in one confident pass and stop it at the highlight gaps. Keep the clouds uneven and loose, but make sure none touches or crosses the balloon silhouette." },
      { name: "Ink the floating silhouette", text: "Trace only the established envelope, seams, neck, ropes, burners, basket, highlights, and clouds with thick imperfect black felt-tip, then add short cross-hatching inside the basket.", tip: "Ink the small burner and basket details first, let them dry, then rotate the page for the long outside contour. Give the envelope the heaviest line and keep the cloud outlines a little lighter." },
      { name: "Fill the sky-bright palette", text: "Fill the five established balloon bands raspberry, mustard, teal, cobalt, and raspberry; color the basket warm brown, burners mustard, and three clouds pale blue while preserving both white highlights.", tip: "Fill from each black edge toward the center so the marker streaks follow the balloon's vertical lift. Let one area dry before coloring beside it, and leave the visible grain instead of flattening it with too many passes." },
      { name: "Lift the final marker lines", text: "Thicken selected established black edges, even the existing marker fills, sharpen both highlight gaps, deepen the basket hatching, and erase only pale guides that distract.", tip: "Count five color bands, two ropes, two burners, one basket, two highlights, and three clouds before stopping. Change the palette if you like, but keep the face-free flight structure and broad handmade bands clear.", image: true }
    ]
  },
  {
    slug: "cartoon-boxing-glove",
    day: "003",
    date: "Friday, May 8",
    isoDate: "2026-05-08",
    subject: "a cartoon boxing glove",
    headlineSubject: "a cartoon<br>boxing glove",
    shortSubject: "a cartoon boxing glove",
    lessonTitle: "Let's draw a cartoon boxing glove",
    description: "Learn how to draw a cartoon boxing glove with a rounded knuckle mass, curled thumb, wide cuff, blank patch, curved seam, three knuckle creases, three motion dashes, thick felt-tip outlines, and punchy marker color.",
    intro: "Aim one puffy boxing glove toward the upper right, shape its curled thumb and wide cuff, then add a curved palm seam, three creases, and three motion dashes before the bold marker pass. This honest archive lesson is a newly made 20-minute study in cartoon silhouette, overlap, and energetic line weight—not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Easy-medium",
    accent: "#df382a",
    finished: "cartoon-boxing-glove-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one face-free tomato-red cartoon boxing glove punching toward the upper right with one large rounded knuckle mass, one curled burgundy thumb, exactly three short black knuckle creases, one curved palm seam, one narrow wrist, one wide red cuff, one blank mustard cuff patch, exactly three short mustard motion dashes, white paper highlights, and one broken deep-navy cast shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Tomato-red, burgundy, mustard, and deep-navy markers"],
    materialNote: "Use pencil to place the complete glove, thumb, wrist, cuff, blank patch, seam, three creases, three motion dashes, and shadow first. Let the black outline dry before filling the red, burgundy, mustard, and navy marker areas.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the punch angle", text: "Use pale construction to place the tilted knuckle mass, curled thumb, narrow wrist, wide cuff, blank patch, curved palm seam, three knuckle creases, exactly three motion dashes, and broken shadow.", tip: "Ghost the big mitten-like envelope before touching down, then reserve the thumb and cuff overlaps. The palm seam should stop at the thumb, the wrist edges should stop at the cuff, and all three dashes should stay outside the glove." },
      { name: "Shape the glove silhouette", text: "Wrap the guides with one puffy boxing-glove contour, curled thumb, narrow wrist, and wide cuff while preserving the patch, seam, crease, motion, and shadow routes.", tip: "Pull the outer knuckle curve in one relaxed pass and keep a small pinch where the thumb joins the palm. Check the open space around the cuff so the diagonal angle stays lively rather than upright." },
      { name: "Add seams and motion", text: "Clarify the curved palm seam, exactly three short knuckle creases, one blank cuff patch, and exactly three short motion dashes without changing the glove silhouette.", tip: "Curve the palm seam around the thumb base and vary the three crease lengths. Keep the motion dashes parallel enough to suggest one direction but uneven enough to feel hand drawn." },
      { name: "Ink the impact contour", text: "Trace only the established glove, thumb, cuff, blank patch, seam, three creases, three motion dashes, and broken shadow with thick handmade black felt-tip.", tip: "Ink the inner thumb and seam first, let them dry, then pull the heavy outer contour. Use slightly lighter pressure on the creases and dashes so the glove silhouette remains dominant at thumbnail size." },
      { name: "Fill the boxing red", text: "Add tomato red to the glove, burgundy to the thumb underside and seam areas, mustard to the blank cuff patch and three motion dashes, and deep navy to the broken shadow.", tip: "Fill inward from the black edges and follow the rounded knuckle form with visible marker strokes. Leave broad white paper highlights on the upper glove and a smaller highlight on the thumb instead of polishing the fill flat." },
      { name: "Tighten the knockout finish", text: "Thicken selected established black edges, even the existing marker fills, deepen the broken shadow, clarify paper highlights, and erase only pale guides that distract.", tip: "Count one glove, one thumb, three knuckle creases, one blank cuff patch, and three motion dashes before stopping. Change the glove color if you like, but keep the face-free silhouette and clean overlap order.", image: true }
    ]
  },
  {
    slug: "retro-handheld-game-console",
    day: "090",
    date: "Monday, August 3",
    isoDate: "2026-08-03",
    subject: "a retro handheld game console",
    headlineSubject: "a retro handheld<br>game console",
    shortSubject: "a handheld game console",
    lessonTitle: "Let's draw a retro handheld game console",
    description: "Learn how to draw a retro handheld game console with a chunky three-quarter shell, blank inset screen, D-pad, two action buttons, two menu buttons, four speaker slots, power light, bold outlines, and bright marker color.",
    intro: "Tilt a chunky handheld console into a gentle three-quarter view, inset a blank screen, and balance one D-pad against two round action buttons before adding the tiny menu controls, speaker slots, and power light. Cobalt blue, raspberry, mustard, and deep teal turn the 20-minute construction exercise into a lively face-free marker doodle.",
    time: 20,
    difficulty: "Challenge",
    accent: "#2e61c7",
    finished: "retro-handheld-game-console-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one face-free cobalt-blue retro handheld game console in a chunky three-quarter view with one blank deep-teal inset screen, two diagonal screen highlights, one mustard D-pad, exactly two raspberry action buttons, exactly two small menu buttons, exactly four black speaker slots, one small power light, warm-gray side planes, thick black outlines, white paper highlights, and one broken deep-teal cast shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Cobalt-blue, raspberry, mustard, deep-teal, and warm-gray markers"],
    materialNote: "Use pencil to place the complete shell, blank screen, D-pad, both action buttons, both menu buttons, four speaker slots, power light, and shadow. Let the black felt-tip dry before filling the cobalt, raspberry, mustard, teal, and warm-gray marker areas.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the console perspective", text: "Draw one pale tilted center axis and a loose rounded front-face envelope, then place the blank-screen footprint, right-side thickness offset, D-pad center, exactly two action-button centers, two menu-button centers, a four-slot speaker baseline, one power-light center, and the broken shadow footprint. Keep this map sparse.", tip: "Ghost the console's long diagonals before touching down, then compare the empty margins around the screen. Use tiny centers and ticks for the hardware so this frame plans the layout without prematurely drawing the finished controls." },
      { name: "Build the shell and screen", text: "Wrap the map with the complete rounded three-quarter shell, visible right-side thickness plane, and raised blank-screen bezel. Keep the D-pad, buttons, speaker, power light, highlights, and shadow as pale placement marks for now.", tip: "Pull each long shell edge from the shoulder and rotate the page for the rounded corners. Keep opposite screen edges in the same perspective family, then trace the outer shell and bezel with your finger before adding any hardware." },
      { name: "Install the controls and hardware", text: "Complete one D-pad, exactly two round action buttons, two small horizontal menu buttons, four short speaker slots, one power light, two diagonal blank-screen highlights, and the broken shadow outline in refined pencil.", tip: "Build the D-pad from two crossing rounded bars and compare the action-button gaps. Count two menu buttons and four parallel speaker slots, then confirm every shape is present before reaching for the black marker." },
      { name: "Ink the hardware rhythm", text: "Trace only the established shell, bezel, controls, speaker slots, power light, screen highlights, and broken shadow with thick handmade black felt-tip.", tip: "Ink the small controls before the long outside contour and let each area dry before rotating the page. Give the shell the heaviest line, the screen bezel medium weight, and the tiny controls a lighter touch." },
      { name: "Fill the retro palette", text: "Add cobalt blue to the shell, raspberry to both action buttons, mustard to the D-pad, deep teal to the blank screen and shadow, and warm gray to the side planes while preserving paper highlights.", tip: "Pull blue strokes along each shell plane and fill inward from the outlines to limit bleeding. Keep the two screen highlights uncolored and let a little marker grain show instead of polishing every area flat." },
      { name: "Power up the final lines", text: "Thicken selected established edges, even the existing marker fills, deepen the broken shadow, clarify the screen highlights, and erase only pale guides that distract.", tip: "Count one D-pad, two action buttons, two menu buttons, four speaker slots, and one power light before stopping. Change the palette if you like, but keep the face-free hardware arrangement and blank screen easy to read.", image: true }
    ]
  },
  {
    slug: "high-top-sneaker-with-loose-laces",
    day: "004",
    date: "Saturday, May 9",
    isoDate: "2026-05-09",
    subject: "a high-top sneaker with loose laces",
    headlineSubject: "a high-top sneaker<br>with loose laces",
    shortSubject: "a high-top sneaker",
    lessonTitle: "Let's draw a high-top sneaker with loose laces",
    description: "Learn how to draw a high-top sneaker with a three-quarter canvas shape, rounded toe cap, thick sole, six visible eyelets, crisscross laces, two loose ends, seams, tread notches, and bold marker color.",
    intro: "Lean one high-top sneaker into a three-quarter side view, reserve the tongue and lace footprint, and thread six visible eyelets before tracing the canvas, rubber sole, and two loose ends in black felt-tip. This honest archive lesson is a newly made study in lace overlap, shoe construction, and directional marker texture—not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#376348",
    finished: "high-top-sneaker-with-loose-laces-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one face-free forest-green high-top canvas sneaker in a three-quarter side view with one tall ankle collar, one rust-orange lining, one green tongue, exactly six visible metal eyelets, one cream crisscross lace path, exactly two loose lace ends above a cream rubber toe cap, one curved side seam, one heel seam, one cream sole with one black stripe and exactly four tread notches, white paper highlights, and one broken navy marker shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Forest-green, cream, rust-orange, and muted-navy markers"],
    materialNote: "Use pencil for the complete sneaker, tongue, six eyelets, lace path, two ends, seams, sole stripe, four tread notches, and shadow. Let the black outline dry before filling the forest-green canvas and lighter rubber areas.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the high-top angle", text: "Use pale construction to place the sole baseline, foot box, high ankle envelope, tongue footprint, rounded toe-cap curve, six visible eyelet positions, crisscross lace route, two loose-end routes, seams, stripe, four tread notches, and broken shadow.", tip: "Ghost the sole angle first, then compare the open paper above the toe with the space behind the ankle. Reserve the tongue and lace footprint now so you never finish canvas seams underneath the crossing laces." },
      { name: "Shape the canvas and sole", text: "Wrap the guides with one rounded toe cap, thick sole, heel, high ankle collar, and tongue while keeping the eyelet, lace, seam, stripe, tread, and shadow routes pale and visible.", tip: "Pull the sole edges in long relaxed passes and let the ankle lean slightly forward. Check the negative space between tongue and collar so the opening reads as depth instead of a flat line." },
      { name: "Thread the loose laces", text: "Add exactly six visible eyelets, one crisscross lace path, exactly two loose ends, the curved side and heel seams, one sole stripe, and exactly four tread notches in light line.", tip: "Work from the top eyelet downward and alternate the crossing direction at each gap. Trace each lace from eyelet to eyelet with your finger before drawing so the two loose ends emerge from the route instead of appearing from nowhere." },
      { name: "Ink the shoe rhythm", text: "Trace only the established shoe, sole, tongue, six eyelets, crisscross laces, two ends, seams, stripe, tread notches, and broken shadow with thick handmade black felt-tip.", tip: "Ink the laces first where they sit on top, let them dry, then draw the tongue and canvas edges around them. Use heavier weight on the outside shoe contour and lighter pressure on stitching and sole details." },
      { name: "Fill the canvas color", text: "Add forest green to the canvas, cream to the toe cap, sole, and laces, rust orange to the lining, and muted navy to the shadow with visible directional marker strokes.", tip: "Pull green strokes along the ankle and toward the toe so the streaks describe the shoe form. Leave narrow paper gaps beside the black edges, and let the green dry before a second pass near seams." },
      { name: "Lace up the final lines", text: "Thicken selected established edges, even the existing marker fills, deepen the broken shadow, clarify paper highlights, and erase only the pale guides that distract.", tip: "Count six visible eyelets, two loose lace ends, one sole stripe, and four tread notches, then follow the entire lace path without a jump. Change the canvas color or lace looseness if you like while keeping the overlap order clear.", image: true }
    ]
  },
  {
    slug: "cartoon-submarine-with-bubbles",
    day: "089",
    date: "Sunday, August 2",
    isoDate: "2026-08-02",
    subject: "a cartoon submarine with bubbles",
    headlineSubject: "a cartoon submarine<br>with bubbles",
    shortSubject: "a cartoon submarine",
    lessonTitle: "Let's draw a cartoon submarine with bubbles",
    description: "Learn how to draw a cartoon submarine with a capsule hull, bent periscope, three portholes, six rivets, two tail fins, three-blade propeller, three bubbles, thick felt-tip outlines, and vintage marine marker color.",
    intro: "Tilt one rounded submarine gently upward, build its fins and propeller around a capsule hull, and place three portholes, six rivets, and three bubbles before the bold marker pass. Mustard, deep navy, rust orange, and seafoam make the 20-minute doodle lively without relying on a face or a candy-bright default palette.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#d19b28",
    finished: "cartoon-submarine-with-bubbles-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one face-free mustard cartoon submarine in a slightly upward side view with one rounded capsule hull, small tower, bent mustard-and-navy periscope, exactly three navy portholes, exactly six navy rivets, exactly two rust-orange tail fins, one navy three-blade propeller, one rust-orange lower side fin, exactly three seafoam bubbles, white paper highlight gaps, and one broken seafoam water shadow",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Mustard, deep-navy, rust-orange, and seafoam markers"],
    materialNote: "Use pencil to place the full submarine and every count first. Ink only established shapes, then let the black outline dry before adding the limited mustard, navy, rust, and seafoam marker fills.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the dive gesture", text: "Draw one pale tilted centerline, wrap it with a loose capsule guide, then mark the small tower box, tail and fin axes, propeller hub, three porthole centers, three bubble centers, and broken shadow footprint. Keep this frame sparse—do not finish the submarine contour yet.", tip: "Ghost the capsule twice before touching down. Space the three window dots along the upper half, and keep the fin and propeller axes outside the hull guide so the attachments have room to grow." },
      { name: "Build the submarine body", text: "Use the map to draw the rounded hull, small tower, bent periscope, tapered tail housing, exactly two tail fins, one lower side fin, the hub plus three light propeller-blade gestures, and three light bubble circles. Leave the window, rivet, seam, and shadow details pale.", tip: "Draw the hull before the fins so each attachment tucks behind it. Rotate the page for the long curves, then trace the tower into the bent periscope with your finger to confirm one continuous route." },
      { name: "Install windows and hardware", text: "Complete exactly three porthole rings, one hull seam, exactly six rivets, the three propeller blades, the three existing bubble guides, and the broken shadow outline in refined pencil. Every shape that the next step inks should now be visible.", tip: "Compare the three porthole gaps rather than chasing perfect circles. Count six rivets from tail to nose, then check three blades, three bubbles, two tail fins, and one lower fin before reaching for the marker." },
      { name: "Ink the dive lines", text: "Trace only the established hull, tower, periscope, fins, propeller, windows, seam, rivets, and bubbles with thick handmade black felt-tip, then reinforce the reserved broken water shadow.", tip: "Let the marker follow each long contour in one direction and pause at overlaps. Give the outer hull slightly more weight than the seam and rivets so the silhouette stays readable at thumbnail size." },
      { name: "Fill the vintage marine color", text: "Add mustard to the hull, deep navy to the windows and accents, rust orange to the fins, and seafoam to the bubbles and shadow, leaving intentional paper highlights.", tip: "Fill from each edge inward so the marker streaks follow the hull length and fin direction. Let the navy portholes dry before a second pass so their highlights stay crisp instead of bleeding shut." },
      { name: "Seal the submarine finish", text: "Thicken selected established black edges, even the existing marker areas, deepen the broken shadow, clarify highlight gaps, and erase only the pale guides that distract.", tip: "Count three portholes, six rivets, three bubbles, two tail fins, three propeller blades, and one lower fin. Try different ocean colors if you like, but keep the mechanical counts and overlaps easy to follow.", image: true }
    ]
  },
  {
    slug: "paint-roller-with-paint-swash",
    day: "005",
    date: "Sunday, May 10",
    isoDate: "2026-05-10",
    subject: "a paint roller with a paint swash",
    headlineSubject: "a paint roller<br>with a paint swash",
    shortSubject: "a paint roller",
    lessonTitle: "Let's draw a paint roller with a paint swash",
    description: "Learn how to draw a paint roller with a cylindrical cover, bent metal frame, tapered grip, broad paint swash, two drips, two droplets, bold outlines, and bright marker color.",
    intro: "Angle one paint roller across a broad swash, build its cover, bent frame, and tapered grip as a single connected tool, then lock two drips and two loose droplets into the paint shape before adding bold marker color. This honest archive lesson is a newly made exercise in cylinders, hardware overlaps, and wet-paint edges, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Easy",
    accent: "#f17722",
    finished: "paint-roller-with-paint-swash-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one paint roller angled from an upper-left tangerine cylindrical cover to a lower-right deep-navy tapered grip, with one bent cool-gray metal frame, one broad tangerine paint swash behind the roller, exactly two rounded lower-edge drips, exactly two detached orange droplets, one grip hole, one rectangular and one curved warm-paper highlight on the roller cover, thick imperfect black outlines, visible dry-marker streaks, and one shallow broken warm-gray oval shadow beneath the grip",
    materials: ["Pencil and eraser", "Drawing paper", "Black felt-tip marker", "Tangerine, deep-navy, cool-gray, and warm-gray markers"],
    materialNote: "Use pencil for the roller axis, cylindrical cover, bent frame, tapered grip, swash edge, two drips, two droplets, two cover highlights, grip hole, and broken shadow. Add black, tangerine, deep navy, cool gray, and warm gray only after every shape and count is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Angle the roller guides", text: "Place a pale diagonal roller axis with two cylinder ends, a bent-frame route, and a tapered grip footprint, then reserve the broad swash, exactly two drips, two detached droplets, two cover highlights, grip hole, and shallow shadow.", tip: "Ghost the cylinder axis first and keep both end curves wrapped around it. Mark the paint edge and all four falling-paint shapes while the lines are light so the roller remains the focal point." },
      { name: "Build the roller silhouette", text: "Wrap the guides with one rounded roller cover, one bent metal frame with a clear axle overlap, one small ferrule, and one tapered grip with a hanging hole.", tip: "Draw the far end curve before the long cover edges, then stop the metal frame cleanly at the axle and ferrule. That broken overlap keeps the parts connected without looking transparent." },
      { name: "Shape the paint swash", text: "Clarify one broad paint swash behind the roller, exactly two rounded lower-edge drips, two detached droplets, one rectangular and one curved cover highlight, and one broken oval shadow.", tip: "Vary the swash edge with broad bumps instead of tiny fur-like wiggles. Count two attached drips and two detached drops before reaching for black marker." },
      { name: "Ink the roller and paint", text: "Thicken every established roller, frame, grip, swash, drip, droplet, highlight, and shadow boundary with imperfect black felt-tip lines.", tip: "Pull the cylinder edges and frame segments toward yourself, rotating the page at each bend. Leave both cover highlights open and let the wet-looking paint edge wobble more than the hard tool edges." },
      { name: "Roll on the color", text: "Fill the established roller cover, swash, two drips, and two droplets tangerine, the grip deep navy, the frame cool gray, and the shadow warm gray while preserving both paper highlights and visible marker streaks.", tip: "Use long horizontal strokes across the roller cover and swash, then let the tangerine dry before strengthening the black outline. Turn the page for the narrow gray frame so its fill stays inside the bends." },
      { name: "Finish the fresh coat", text: "Strengthen selected keeper outlines and clarify the established tangerine paint, roller hardware, navy grip, two drips, two droplets, two paper highlights, and broken shadow without adding another object or paint mark.", tip: "Count one roller, one swash, two attached drips, two detached drops, and two cover highlights, then stop while the marker grain shows. A hand, wall, paint can, face, logo, border, or extra tool would make a different lesson.", image: true }
    ]
  },
  {
    slug: "leafy-vine-flourish",
    day: "088",
    date: "Saturday, August 1",
    isoDate: "2026-08-01",
    subject: "a leafy vine flourish",
    headlineSubject: "a leafy vine<br>flourish",
    shortSubject: "a leafy vine flourish",
    lessonTitle: "Let's draw a leafy vine flourish",
    description: "Learn how to draw a leafy vine flourish with one sweeping S curve, eight alternating leaves, two curling tendrils, three berry accents, bold felt-tip outlines, and bright marker color.",
    intro: "Sweep one diagonal S curve across the page, alternate eight pointed leaves along its stem, then use two tendrils and three berry accents to turn the branch into a lively decorative flourish. The useful challenge is keeping the botanical rhythm clear while the thick black outlines, limited marker palette, and open paper gaps stay loose and handmade.",
    time: 15,
    difficulty: "Easy",
    accent: "#23836d",
    finished: "leafy-vine-flourish-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one diagonal S-curved leafy vine flourish with exactly eight alternating pointed leaves in deep jade and chartreuse, exactly two black curling tendrils, exactly three raspberry berry accents with white highlights, simple black leaf veins, two clusters of violet stem-shadow hatch marks, thick imperfect black felt-tip outlines, visible marker streaks, and open warm-paper gaps",
    materials: ["Pencil and eraser", "Drawing paper", "Black felt-tip marker", "Deep-jade, chartreuse, raspberry, and violet markers"],
    materialNote: "Use pencil to place the sweeping vine, eight leaf footprints, two tendrils, three berries, veins, and two small hatch clusters before the black marker pass. Add the limited jade, chartreuse, raspberry, and violet palette only after every shape and count is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Sweep the vine path", text: "Draw one pale diagonal S curve with a parallel stem-width guide, then reserve exactly eight alternating leaf footprints, two tendril routes, and three berry positions.", tip: "Ghost the whole S curve twice before touching down. Space the eight leaves in a loose zigzag and mark all three berry circles now so the flourish stays balanced instead of becoming crowded at one end." },
      { name: "Shape eight leaves", text: "Connect the guides into one tapered double-line vine and wrap all eight footprints with varied pointed leaf silhouettes.", tip: "Turn the page so each leaf curve pulls toward you, making one side fuller than the other. Count four leaves on each side of the stem before moving on." },
      { name: "Curl tendrils and veins", text: "Add exactly two curling tendrils, three round berries, a midrib with a few side veins inside each leaf, and two small clusters of three violet stem-shadow hatch marks.", tip: "Let both curls end with open breathing room and angle the veins toward each leaf tip. Keep the violet hatch groups short so they read as rhythm accents rather than a third branch." },
      { name: "Ink the botanical rhythm", text: "Thicken every established stem, leaf, tendril, berry, vein, and overlap with imperfect black felt-tip lines while preserving narrow paper highlights.", tip: "Pull the long stem edges in separate passes and vary pressure around the leaf tips. Let one side dry before rotating the page so the black edges stay crisp without becoming mechanically uniform." },
      { name: "Color the curling vine", text: "Fill the established leaves in alternating deep jade and chartreuse, the three berries raspberry, and both hatch clusters violet while leaving visible marker streaks and small paper highlights.", tip: "Color each leaf from stem to tip and keep its assigned green through the finish. Work around the berry highlights instead of trying to add white over wet raspberry marker." },
      { name: "Let the vine unfurl", text: "Strengthen selected keeper outlines and clarify the established eight leaf fills, two tendrils, three berries, veins, violet hatches, and open-paper highlights without adding another botanical form.", tip: "Count eight leaves, two curls, three berries, and two hatch clusters, then stop while the paper and marker grain still show. A flower, wreath, face, border, or lettering would turn this focused flourish into a different lesson.", image: true }
    ]
  },
  {
    slug: "retro-lava-lamp",
    day: "006",
    date: "Monday, May 11",
    isoDate: "2026-05-11",
    subject: "a retro lava lamp",
    headlineSubject: "a retro<br>lava lamp",
    shortSubject: "a retro lava lamp",
    lessonTitle: "Let's draw a retro lava lamp",
    description: "Learn how to draw a retro lava lamp with a flared base, curved glass chamber, four large wax blobs, two small bubbles, bold felt-tip outlines, paper highlights, and saturated marker color.",
    intro: "Stack a flared base, curved glass chamber, and tapered cap around one center axis, then float four large wax shapes and two small bubbles inside before adding bold marker color. This honest archive lesson is a newly made exercise in silhouette, spacing, and organic shapes, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#4c4ca6",
    finished: "retro-lava-lamp-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one upright retro lava lamp with a deep-indigo tapered cap and flared base, one pale-aqua curved glass chamber, exactly four large coral-orange wax blobs, exactly two small magenta wax bubbles, one long white glass highlight, two short white metal highlights, three short base seam accents, thick imperfect black outlines, visible marker streaks, and one shallow warm-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black felt-tip marker", "Indigo, coral-orange, pale-aqua, magenta, and warm-gray markers"],
    materialNote: "Use pencil for the lamp axis, base, chamber, cap, four large wax routes, two small bubbles, three highlight gaps, seams, and shadow. Add black, indigo, coral orange, pale aqua, magenta, and warm gray only after every shape and count is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Stack the lamp shapes", text: "Draw a pale center axis, flared base trapezoid, curved glass chamber, and tapered cap, then place the exact four large wax footprints and two small bubble positions you will keep through the finish, plus one long glass highlight, two short metal highlights, and one shallow shadow.", tip: "Ghost the chamber sides from the cap to the base before touching down. Mark all six wax positions lightly and leave a clear paper channel around every shape." },
      { name: "Shape the retro silhouette", text: "Wrap the guides with the complete flared base, curved glass chamber, tapered cap, and the top and bottom glass rims while keeping all four wax footprints and both bubble guides visible.", tip: "Rotate the page for the long chamber curves and compare both sides against the center axis. Keep the base wider than the cap and do not erase or redraw the lava layout." },
      { name: "Float the lava shapes", text: "Darken and refine the four established wax footprints and two bubble guides inside the chamber while preserving the long glass highlight and two short metal highlights.", tip: "Turn the pale guides into confident kidney, peanut, and rounded contours without moving them. Count four large forms and two small circles before reaching for black marker." },
      { name: "Ink the lamp and lava", text: "Thicken every established outside edge, rim, wax shape, highlight boundary, and shadow edge, then add three short seam accents to the base with imperfect black felt-tip lines.", tip: "Pull the marker toward yourself along each long curve and let the line weight vary slightly. Pause at every rim so the metal and glass boundaries stay crisp instead of becoming one heavy band." },
      { name: "Pour in the retro color", text: "Fill the established cap and base indigo, four large wax blobs coral orange, two small bubbles magenta, glass pale aqua, and shadow warm gray while preserving the three white highlight gaps.", tip: "Color around the wax instead of across it, following the chamber curve with visible strokes. Let the pale aqua dry before reinforcing the black blob edges so the colors do not muddy." },
      { name: "Glow up the lava lamp", text: "Strengthen selected keeper outlines and clarify the established lamp, four large blobs, two bubbles, rims, three seam accents, marker fills, paper highlights, and shallow shadow.", tip: "Count four large wax blobs, two small bubbles, and three highlight gaps, then stop. A face, logo, cord, switch, table scene, sticker edge, or badge frame would turn this focused lamp study into a different lesson.", image: true }
    ]
  },
  {
    slug: "folded-banner-ribbon",
    day: "087",
    date: "Friday, July 31",
    isoDate: "2026-07-31",
    subject: "a folded banner ribbon",
    headlineSubject: "a folded<br>banner ribbon",
    shortSubject: "a folded banner ribbon",
    lessonTitle: "Let's draw a folded banner ribbon",
    description: "Learn how to draw a folded banner ribbon using a curved front panel, folded-back returns, fishtail ends, overlap seams, bold felt-tip outlines, marker highlights, and saturated color.",
    intro: "Build one blank banner from a curved center panel, two folded returns, and two notched tails, then make the overlaps readable before adding bold outlines and separate marker colors. The trick is treating every fold as a clear front-or-back plane, so the finished ribbon feels dimensional without needing lettering, a face, or vector-perfect symmetry.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#df3c88",
    finished: "folded-banner-ribbon-finished-v1.jpg",
    finishedAlt: "Handmade felt-tip marker drawing of one centered blank folded banner ribbon with one curved raspberry front panel, two teal folded-back returns, two golden-yellow notched fishtail ends, four visible overlap seams, two long white highlight gaps, two small white corner glints, purple fold shadows, thick imperfect black outlines, visible marker streaks, and one shallow broken warm-gray ground shadow",
    materials: ["Black felt-tip marker", "Drawing paper", "Pencil and eraser", "Raspberry, teal, golden-yellow, purple, and warm-gray markers"],
    materialNote: "Use pencil for the fold map, black felt tip for every established edge and seam, then separate the front panel, returns, tails, fold shadows, and ground shadow with the listed marker colors. Keep the center blank and preserve the white highlight shapes.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the ribbon folds", text: "Draw a pale centerline and long curved front-panel box, then map two fold-return routes, two fishtail notch guides, and one shallow broken shadow footprint.", tip: "Ghost the top and bottom curves twice before drawing them. Compare the empty wedges between each return and tail so the two sides feel balanced without forcing ruler-perfect symmetry." },
      { name: "Shape the banner silhouette", text: "Wrap the guides with one complete blank front panel, two folded-back return sections, and two notched fishtail ends.", tip: "Rotate the page for the long curves and pull each in one confident pass. Stop every tail line at the front panel instead of drawing finished detail underneath a section that will cover it." },
      { name: "Lock the overlaps", text: "Add four visible overlap seams, the inner fold edges, two long open highlight gaps, two small corner glints, and three short shadow-hatch groups to the established ribbon.", tip: "At each side, trace the line that passes in front and leave a small paper gap before the return line. If you can cover the lower fold with a finger and still understand the front panel, the overlap is working." },
      { name: "Ink the folded edges", text: "Thicken every established outside edge, seam, tail notch, and fold boundary with imperfect black felt-tip lines while preserving the blank center and all four white highlight shapes.", tip: "Let the inked side rest for a moment before rotating the page. Pull the marker toward yourself along each curve and vary pressure slightly so the outline feels lively rather than mechanically uniform." },
      { name: "Color each ribbon plane", text: "Fill the established front panel raspberry, returns teal, tails golden yellow, fold shadows purple, and shallow ground shadow warm gray with directional marker strokes.", tip: "Work from each outside edge toward the center and keep the strokes following the ribbon curve. Leave the two long highlights and two corner glints as clean paper instead of trying to paint white over wet color." },
      { name: "Crisp up the banner", text: "Reinforce selected keeper outlines, even the established marker fills, clarify the overlap seams and white highlights, and add only tiny dry-marker texture inside existing shapes.", tip: "Count one front panel, two returns, two tails, and four readable seams, then stop while the marker grain shows. Add your own lettering only after you can draw the blank fold structure cleanly; the ribbon itself is the lesson here.", image: true }
    ]
  },
  {
    slug: "cartoon-birthday-cake-slice",
    day: "007",
    date: "Tuesday, May 12",
    isoDate: "2026-05-12",
    subject: "a birthday cake slice",
    headlineSubject: "a birthday<br>cake slice",
    shortSubject: "a birthday cake slice",
    lessonTitle: "Let's draw a birthday cake slice",
    description: "Learn how to draw a birthday cake slice with a three-quarter wedge, three sponge layers, two filling bands, top frosting and one drip, a striped candle and flame, six sprinkles, thick black outlines, and bright marker color.",
    intro: "Build one cheerful cake slice from a simple three-quarter wedge, stack three sponge layers and two mint filling bands, then place the candle and all six sprinkles before the marker color arrives. This honest archive lesson is a newly made exercise in planes, layers, and countable decoration—not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Easy",
    accent: "#b3368d",
    finished: "cartoon-birthday-cake-slice-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one three-quarter birthday cake slice with a pointed rear tip, broad front face, visible side plane, exactly three soft-lavender sponge layers, exactly two mint-green filling bands, one raspberry-purple top frosting layer with exactly one front drip, one upright cream candle with exactly two tangerine diagonal bands, one golden-yellow flame, exactly six short colorful sprinkle marks, two vertical side paper highlights, one top frosting paper highlight, thick imperfect black outlines, visible marker streaks, and one shallow warm-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the cake planes, three sponge layers, two filling bands, frosting and drip, candle, flame, six sprinkles, three highlight areas, and shadow. Add black, raspberry purple, soft lavender, mint green, tangerine, cream, golden yellow, and warm gray only after every shape and count is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the cake wedge", text: "Draw a pale triangular top plane with broad front and side faces, then divide three layer zones and reserve the frosting edge, candle and flame, exactly six sprinkle positions, two side highlights, and one shallow shadow.", tip: "Ghost the two long top edges before touching down, then compare the front and side planes as empty shapes. Reserve the candle footprint now so you do not finish frosting or sprinkles only to cover them later." },
      { name: "Shape the cake slice", text: "Wrap the guides with the complete triangular top, broad front face, visible side plane, and stable bottom edge while preserving every layer and decoration reserve.", tip: "Pull the two receding edges toward the same imagined point and keep the front edge gently curved. That small perspective check makes the slice feel solid before any frosting appears." },
      { name: "Stack the cake layers", text: "Divide the established slice into exactly three sponge layers and two filling bands, then add the top frosting edge and exactly one soft drip down the front.", tip: "Follow the bottom edge when drawing each layer line so the stack stays in perspective. Count three lavender zones and two narrow filling gaps before moving to the candle." },
      { name: "Light the birthday details", text: "Add one upright candle with two planned color bands, one flame, exactly six short sprinkles outside the candle footprint, two side highlight reserves, and one shallow shadow.", tip: "Place the six sprinkles as uneven dashes that follow the top plane, leaving open paper around the candle. Keep the flame centered over the wick so the candle does not look bent." },
      { name: "Ink the party colors", text: "Thicken every established contour and fill the frosting raspberry purple, three sponge layers soft lavender, two fillings mint, two candle bands tangerine, the remaining candle cream, the flame golden yellow, and the shadow warm gray while preserving both side highlights and one top frosting highlight.", tip: "Pull marker strokes along each cake plane and across each filling band, then let them dry before reinforcing the black edges. Visible streaks are part of the doodle; muddying the mint bands into the lavender is not." },
      { name: "Finish the birthday slice", text: "Strengthen the keeper outlines and clarify the established cake planes, three layers, two filling bands, frosting and drip, candle and flame, six sprinkles, three highlights, limited fills, and shallow shadow.", tip: "Count three sponge layers, two fillings, one drip, one candle, and six sprinkles, then stop. A face, whole cake, plate, gift, confetti, sticker edge, or badge frame would turn this focused slice into a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-soda-can-with-fizz",
    day: "086",
    date: "Thursday, July 30",
    isoDate: "2026-07-30",
    subject: "a soda can with fizz",
    headlineSubject: "a soda can<br>with fizz",
    shortSubject: "a soda can with fizz",
    lessonTitle: "Let's draw a fizzy soda can",
    description: "Learn how to draw a soda can with fizz using a three-quarter cylinder, pull tab, opening, two blank label bands, five bubbles, three motion ticks, paper highlights, thick black outlines, and bright marker color.",
    intro: "Turn one tall cylinder into a fizzy retro soda can, building the top ellipse, pull tab, two sweeping label bands, and all five bubbles before the bright marker fills arrive. The useful challenge is keeping curved bands wrapped around the can while the open tab, bubble arc, and dry-marker texture make a face-free object feel lively.",
    time: 15,
    difficulty: "Easy",
    accent: "#d84e36",
    finished: "cartoon-soda-can-with-fizz-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one upright three-quarter soda can with a slightly tapered coral-red body, cool-gray top and bottom rims, one pull tab, one black can opening, one center rivet, two blank sweeping diagonal label bands in deep teal and pale butter, exactly five golden-yellow fizz bubbles rising in one curved arc, exactly three short black motion ticks, exactly two vertical warm-paper highlight gaps, thick imperfect black outlines, visible marker streaks, and one shallow warm-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the can cylinder, top ellipse, bottom curve, tab, opening, two blank label bands, five bubbles, three motion ticks, two highlights, and shadow. Add black, coral red, deep teal, pale butter, cool gray, golden yellow, and warm gray only after every shape and count is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the fizzy can", text: "Draw a pale center axis, top ellipse, slightly tapered body sides, and bottom curve, then reserve the pull tab, two diagonal label bands, a curved route for exactly five bubbles, and one shallow shadow.", tip: "Ghost the top ellipse from your shoulder, then compare the two side angles against the center axis. Mark all five bubble positions while the lines are light so the arc has room above the tab." },
      { name: "Shape the can silhouette", text: "Wrap the guides with the complete can body, top rim, short neck transition, and curved lower edge while keeping the tab, band, and bubble reserves visible.", tip: "Rotate the page for the top rim and pull both body sides in relaxed strokes. Keep the lower curve parallel to the top ellipse so the can feels cylindrical instead of flat." },
      { name: "Build the tab and label waves", text: "Add one pull tab, one can opening, one center rivet, and exactly two blank diagonal label bands around the established can.", tip: "Let each band edge rise gently as it crosses the body, like a ribbon around a cylinder. Leave the bands completely text-free so their curve, not a logo, carries the design." },
      { name: "Pop five fizz bubbles", text: "Add exactly five unequal bubbles along the reserved arc, exactly three short motion ticks beside the rim, two vertical paper-highlight gaps on the can, and one shallow shadow.", tip: "Start with the largest bubble near the top of the arc, then step down through smaller circles toward the opening. Count five bubbles and three ticks before reaching for black marker." },
      { name: "Ink the soda-shop colors", text: "Thicken every established contour and fill the body coral red, the two bands deep teal and pale butter, the top and bottom cool gray, the five bubbles golden yellow, and the shadow warm gray while preserving marker streaks and both highlight gaps.", tip: "Color each long band with strokes that follow its curve, then let the fill dry before reinforcing the black edges. Uneven marker grain is welcome; crossing outside the established band shape is not." },
      { name: "Make the fizz pop", text: "Strengthen the keeper outlines and clarify the established can, rim, tab, opening, two blank bands, five bubbles, three motion ticks, two highlights, limited fills, and shallow shadow.", tip: "Count two bands, five bubbles, three ticks, and two highlight gaps, then stop. A brand name, face, straw, cup, extra can, sticker edge, or badge frame would turn this focused fizzy-can study into a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-chicken",
    day: "085",
    date: "Wednesday, July 29",
    isoDate: "2026-07-29",
    subject: "a chicken",
    headlineSubject: "a chicken",
    shortSubject: "a chicken",
    lessonTitle: "Let's draw a cartoon chicken",
    description: "Learn how to draw a chicken with a round head, plump pear-shaped body, two wings, three tail feathers, two three-toed feet, a bright-eyed open-beak expression, thick black outlines, and cheerful marker color.",
    intro: "Turn one round head and plump pear shape into a charming little chicken, placing both wings, three tail feathers, two feet, and the curious open-beak face before the marker color arrives. The forgiving curves and few countable details keep this an easy drawing while the upward glance, raised brows, and cheek marks give it more personality than a default smiley face.",
    time: 15,
    difficulty: "Easy",
    accent: "#d89a21",
    finished: "cartoon-chicken-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of one upright three-quarter cartoon chicken with a creamy round head and plump pear-shaped body, two golden-yellow wings, exactly three pale tail feathers, two orange legs with exactly three toes per foot, one coral-red three-bump comb, two coral wattles, two wide almond-shaped eyes looking slightly upward, two raised brows, one tiny open orange beak, two short cheek marks, small feather tufts, thick imperfect black outlines, visible marker streaks, warm-paper highlights, and one shallow warm-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the head, body, wings, three tail feathers, two legs, both three-toed feet, comb, wattles, face, feather marks, and shadow. Add black, cream, golden yellow, coral red, orange, and warm gray only after the complete chicken is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the chicken shapes", text: "Draw a light round head over a plump pear-shaped body, then reserve two wings, exactly three tail feathers, two leg axes with three-toe foot routes, the comb, beak, face axes, and one shallow shadow.", tip: "Ghost the body curve twice before touching down, then compare the open spaces beside both wings. Count three tail routes and three toe routes per foot while the lines are still easy to move." },
      { name: "Shape the plump silhouette", text: "Wrap the guides with the round head, pear body, two small wings, exactly three tail feathers, two legs, three toes per foot, one three-bump comb, and two small wattles.", tip: "Rotate the page for the long belly curve and let the wings stay slightly uneven. Trace from each leg into all three toes so none appears detached or disappears later." },
      { name: "Give the chicken a sunny peep", text: "Add two wide almond-shaped eyes looking slightly upward, two raised brows, one tiny open two-part beak, and two short cheek marks inside the established head.", tip: "Place the pupils high and a little to one side, then float the brows above them. The upward glance, open beak, and cheeks create charm without falling back on dot eyes and a U-smile." },
      { name: "Tuck in the feather details", text: "Add curved feather marks inside the larger near wing, small edge tufts on the far wing, three small breast tufts, tail notches, and one shallow oval shadow beneath the feet.", tip: "Use two or three relaxed curves rather than filling every wing with feathers. Keep more blank paper than texture so the chicken remains easy and readable at card size." },
      { name: "Add the sunny marker color", text: "Thicken every established contour and fill the body cream, wings golden yellow, comb and wattles coral red, beak and feet orange, and shadow warm gray while leaving visible paper streaks.", tip: "Pull the marker strokes with the round body and each wing. Let the warm colors dry before reinforcing their black edges so the expression stays crisp instead of muddy." },
      { name: "Let the little chicken chirp", text: "Strengthen the keeper outlines and clarify the established two wings, three tail feathers, two three-toed feet, comb, wattles, bright-eyed open-beak face, feather marks, limited fills, paper highlights, and shadow.", tip: "Count two wings, three tail feathers, two legs, and three toes per foot, then stop. You can change the colors or gaze, but an egg, nest, barn, extra chicken, sticker edge, or badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-gumball-machine",
    day: "008",
    date: "Wednesday, May 13",
    isoDate: "2026-05-13",
    subject: "a gumball machine",
    headlineSubject: "a gumball<br>machine",
    shortSubject: "a gumball machine",
    lessonTitle: "Let's draw a cartoon gumball machine",
    description: "Learn how to draw a gumball machine with a round glass globe, exactly ten gumballs, a domed cap, broad cabinet, coin slot, three-lobed handle, dispenser chute, thick black outlines, and bright marker color.",
    intro: "Stack a big round globe over a broad candy-shop cabinet, then fit exactly ten gumballs and the simple controls inside those first shapes before reaching for color. This honest archive lesson is a newly made shape-stacking and repeated-circle exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#d5423f",
    finished: "cartoon-gumball-machine-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one front-facing cartoon gumball machine with a round glass globe, exactly ten large gumballs arranged in three rows, a cherry-red domed cap and broad cabinet, one narrow coin slot, one gray three-lobed turn handle, one dark dispenser chute, two small screws, two short feet, thick imperfect black outlines, aqua, yellow, coral, and purple marker fills, curved glass highlights, visible marker streaks, and one shallow warm-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the globe, cap, neck, cabinet, ten gumballs, coin slot, handle, chute, screws, feet, highlights, and shadow. Add black, cherry red, aqua, yellow, coral, purple, charcoal, and warm gray only after the whole machine is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Stack the machine guides", text: "Draw a light round globe over a broad cabinet box, then reserve the domed cap, neck ring, front controls, dispenser chute, two feet, and one shallow shadow footprint.", tip: "Ghost the globe twice before touching down and use a center line to stack the cap, handle, chute, and cabinet. Keep the cabinet a little wider at the bottom so the machine feels sturdy." },
      { name: "Build the candy-shop silhouette", text: "Wrap the guides with the round globe and thick rim, domed cap, neck ring, broad cabinet base, two short feet, and the reserved front control and chute panels.", tip: "Rotate the page for the globe curve and pull the two cabinet sides in relaxed passes. Compare the feet against the center line so the machine does not lean." },
      { name: "Load the globe and controls", text: "Add exactly ten large gumball circles in three rows inside the globe, then draw one narrow coin slot, one three-lobed turn handle, and one dark dispenser-chute opening.", tip: "Count three circles in the top row, four in the middle, and three on the bottom. Let neighboring circles touch without overlapping so all ten remain easy to count." },
      { name: "Add glass and cabinet details", text: "Add two curved glass highlight strokes, simple cabinet edge seams, two small screw dots, one chute lip, and one shallow warm-gray oval shadow.", tip: "Place the highlights along the globe curve and keep the two screws level with each other. These small marks should clarify the machine, not decorate every empty space." },
      { name: "Fill the candy-shop color", text: "Thicken every established contour and fill the cap and cabinet cherry red, the ten gumballs aqua, yellow, coral, and purple, the hardware charcoal, and the shadow warm gray while preserving paper highlights.", tip: "Color one gumball at a time and recount after every row. Leave a few dry-marker streaks in the red cabinet so the finish still feels handmade." },
      { name: "Polish the gumball machine", text: "Strengthen the keeper outlines and clarify the established globe, ten gumballs, cap, neck, cabinet, coin slot, handle, chute, screws, feet, limited fills, paper highlights, and shallow shadow.", tip: "Count ten gumballs, two screws, and two feet, then stop. A face, price label, candy spill, sticker edge, or badge frame would turn this clean machine study into a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-bumblebee",
    day: "084",
    date: "Tuesday, July 28",
    isoDate: "2026-07-28",
    subject: "a bee",
    headlineSubject: "a bee",
    shortSubject: "a bee",
    lessonTitle: "Let's draw a cartoon bumblebee",
    description: "Learn how to draw a bee with a fuzzy upright body, two antennae, two wings, six visible limbs, a waving foreleg, an asymmetric wink, two broad stripes, thick black outlines, and limited marker color.",
    intro: "Turn one round head and fuzzy oval body into a waving cartoon bumblebee, keeping three visible limbs on each side before the face, stripes, and marker color arrive. The upright greeting pose makes this a different drawing problem from the recent top-down ladybug, while the uneven wink and off-center mouth give the bee its own personality.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#d89a21",
    finished: "cartoon-bumblebee-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of one front-facing upright cartoon bumblebee with a golden-yellow fuzzy head and abdomen, two black antennae, two pale-aqua wings with simple veins, exactly six charcoal limbs with the upper viewer-left foreleg raised in a wave, one wide sideways-looking oval eye, one curved wink, one lifted brow, one off-center open mouth with a muted-coral tongue, exactly two broad charcoal abdomen bands, thick imperfect black outlines, warm-paper highlight streaks, and one shallow warm-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the center axis, head, fuzzy body, two wings, two antennae, and all six limb routes. Add black, golden yellow, pale aqua, muted coral, and warm gray only after the complete pose, face, two bands, veins, and shadow are established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the bumblebee guides", text: "Draw one light upright center axis, place a round head over a broad abdomen oval, then add two wing envelopes, two antenna routes, and exactly six limb axes with three attachments on each side and the upper viewer-left foreleg raised.", tip: "Count the three limb joints on one side, then mirror their heights loosely on the other side. Keep every route visible instead of hiding a middle limb behind a wing." },
      { name: "Shape the fuzzy silhouette", text: "Wrap the guides with the round head, scalloped fuzzy body, two antennae, two small wings, and exactly six bent limbs while preserving the same front-facing hover.", tip: "Rotate the page for the body curves and let the fuzz break the outline at irregular intervals. Trace from each shoulder or hip to its hand or foot so all six limbs stay attached." },
      { name: "Give the bee a cheeky hello", text: "Add one wide oval eye looking toward the raised foreleg, one curved wink, one lifted brow, and one small off-center open mouth with a tongue inside the established head.", tip: "Place the open eye first, then make the wink sit a little higher. That asymmetry creates the expression without falling back on two dot eyes and a centered U-smile." },
      { name: "Band the belly and wings", text: "Draw exactly two broad curved bands around the existing abdomen, add two simple vein branches inside each wing, place a few short fuzzy-edge marks, and add one shallow oval shadow below.", tip: "Curve both bands with the body instead of drawing straight bars. Leave generous yellow spaces between them, then count two bands and six limbs before reaching for color." },
      { name: "Ink the honey-gold color", text: "Thicken every established contour and fill the body golden yellow, both bands and all six limbs charcoal, the wings pale aqua, the tongue muted coral, and the shadow warm gray while leaving visible paper streaks.", tip: "Pull yellow strokes with the body curve and aqua strokes toward each wing tip. Let the fills dry before reinforcing the nearby black edges so they stay lively instead of muddy." },
      { name: "Let the bumblebee buzz", text: "Strengthen the keeper outlines and clarify the established two antennae, two wings, six limbs, waving foreleg, asymmetric face, two abdomen bands, veins, limited fills, paper highlights, and shadow.", tip: "Count two antennae, two wings, six limbs, and two dark bands, then stop. You can change the colors or expression, but adding a flower, honey pot, flight arc, sticker edge, or badge frame would crowd this simple greeting pose.", image: true }
    ]
  },
  {
    slug: "cartoon-traffic-cone",
    day: "009",
    date: "Thursday, May 14",
    isoDate: "2026-05-14",
    subject: "a traffic cone",
    headlineSubject: "a traffic cone",
    shortSubject: "a traffic cone",
    lessonTitle: "Let's draw a traffic cone",
    description: "Learn how to draw a traffic cone with a tilted taper, oval top opening, three-quarter rubber base, one reflective band, three scuff clusters, two pebbles, thick black outlines, and limited safety-orange marker color.",
    intro: "Build one sturdy traffic cone around a slight lean, then wrap a broad reflective band around the taper before adding road wear, the rubber base, and safety-orange marker. This honest archive lesson is a fresh perspective-and-surface exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 15,
    difficulty: "Easy",
    accent: "#c95524",
    finished: "cartoon-traffic-cone-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one slightly right-leaning three-quarter traffic cone with a burnt safety-orange tapered body, one small dark oval top opening, one broad warm-cream reflective band, one lower curved taper guide, exactly three black scuff clusters, one narrow vertical paper highlight, one broad charcoal rubber base with a visible top plane and front thickness, exactly two warm-gray road pebbles, thick imperfect black outlines, visible dry-marker texture, and one broken muted-navy offset shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the leaning axis, taper, top opening, base perspective, reflective band, pebble positions, and shadow. Add black, burnt orange, cream, charcoal, warm gray, and muted navy only after every contour and surface mark is established.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Tilt the cone guides", text: "Draw one pale leaning center axis, wrap it with a tapered cone envelope, then place the wide three-quarter base footprint, top opening, one broad band reserve between two curved guides, two pebble positions, and one offset shadow footprint.", tip: "Ghost the taper edges and base front before touching down. Compare the two empty wedges beside the cone so the slight lean feels intentional rather than accidentally crooked." },
      { name: "Build the safety silhouette", text: "Wrap the guides with one tapered cone, a small oval top opening, one broad rubber base, the visible base top plane, and its front thickness while preserving the original lean.", tip: "Rotate the page for each long taper edge and pull it in one confident pass. Stop the cone body cleanly where it meets the base instead of drawing hidden orange detail underneath." },
      { name: "Wrap the reflective band", text: "Clarify one broad curved reflective band around the established taper, keep one lower taper guide, and add one inset edge across the existing rubber base.", tip: "Curve the band boundaries with the cone instead of drawing two flat bars. Keep the cream area wider at the near edge so it follows the three-quarter view." },
      { name: "Scuff the road-ready details", text: "Add exactly three short irregular scuff clusters to the cone, two pebble marks beside the base, one narrow paper highlight gap, and one broken offset shadow around the established silhouette.", tip: "Vary the three scuff clusters and leave more clean paper than wear. Place the two pebbles at different sizes so they support the perspective without turning into scenery." },
      { name: "Ink the safety orange", text: "Thicken every established contour and fill the cone burnt orange, the broad band cream, the base charcoal, the shadow muted navy, and the two pebbles warm gray while preserving marker streaks and the paper highlight.", tip: "Pull orange strokes from the top opening toward the base so they follow the taper. Let the cream and orange dry before reinforcing their shared black edge." },
      { name: "Set the cone firmly down", text: "Strengthen the keeper outlines and clarify the established top opening, taper, reflective band, lower guide, three scuff clusters, two pebbles, rubber base, limited fills, paper highlight, and offset shadow.", tip: "Count one band, three scuff clusters, and two pebbles, then stop. A face, words, worker, car, extra cone, sticker edge, or badge frame would turn this clean safety-object study into a different lesson.", image: true }
    ]
  },
  {
    slug: "comic-ocean-wave",
    day: "083",
    date: "Monday, July 27",
    isoDate: "2026-07-27",
    subject: "a comic ocean wave",
    headlineSubject: "a comic<br>ocean wave",
    shortSubject: "a comic ocean wave",
    lessonTitle: "Let's draw a comic ocean wave",
    description: "Learn how to draw a comic ocean wave using a spiral curl guide, one bold crest silhouette, exactly three inner flow bands, chunky foam scallops, three spray droplets, thick black felt-tip outlines, navy and sea-green marker fills, and warm paper highlights.",
    intro: "Build one curling wave around a clear spiral axis, keep three long flow bands attached to that first silhouette, then break the crest and base into chunky foam before adding a limited ocean palette. The useful challenge is making a large fluid shape feel forceful and readable while the visible marker streaks keep the finish attainable by hand.",
    time: 20,
    difficulty: "Challenge",
    accent: "#2f7773",
    finished: "comic-ocean-wave-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one large comic ocean wave curling leftward from a low right base with one pointed crest, exactly three long inner flow bands, chunky cream foam scallops along the crest and base, exactly three separate sea-green spray droplets, thick imperfect black felt-tip outlines, deep-navy and muted sea-green marker fills, visible directional streaks, and small warm-paper highlight gaps; no face, text, scenery, sticker outline, or badge frame",
    materials: ["Pencil or pale blue marker", "Drawing paper", "Black felt-tip marker", "Deep-navy and muted sea-green markers"],
    materialNote: "Use pencil or a pale blue marker to map the curl, wave body, three bands, foam, and three droplets before the black marker pass. Let the outline dry, then pull navy and sea-green strokes along the curl while leaving the paper clean inside the foam.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the curl", text: "Place one pale backwards C shape as the spiral curl guide, a low wedge base, a small foam footprint, and exactly three reserved spray-droplet positions in one fixed square crop.", tip: "Ghost the spiral twice before touching down, then check that the base feels wide enough to support the tall crest. Mark all three droplet positions now so the splash cannot drift later." },
      { name: "Shape the wave", text: "Connect the guides into one broad wave body with a pointed crest curling left and a low base stretching right, while preserving the small foam footprint.", tip: "Rotate the page for the long outer curve and pull it in one confident pass. Keep the open spiral large enough that it will still read after the outline becomes thick." },
      { name: "Pull three flow bands", text: "Add exactly three curved tapering flow bands inside the established wave, all following the same spiral toward the crest.", tip: "Start each band near the curl and let it widen toward the base. Compare the paper gaps between bands so none collapses into a thin accidental stripe." },
      { name: "Break up the foam", text: "Build chunky foam scallops along the existing crest and base, then turn the three reserved spray marks into exactly three separate droplets.", tip: "Vary the scallop sizes instead of stamping identical bumps. Count three droplets before moving on and keep clear paper around each one." },
      { name: "Ink and color the surge", text: "Thicken every established contour with imperfect black felt-tip, then fill the existing wave with deep navy and muted sea green while preserving cream foam and paper gaps.", tip: "Pull marker strokes along each curve and let one band dry before coloring the next. The visible streaks help show the motion, so do not scrub them into a seamless digital-looking fill." },
      { name: "Finish the comic wave", text: "Strengthen the established outlines and clarify the three flow bands, foam scallops, three droplets, limited ocean fills, and intentional dry-marker highlights.", tip: "Count three bands and three droplets, then stop while the marker texture still shows. A face, sun, boat, surfboard, extra splash, sticker edge, or badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-jack-in-the-box",
    day: "010",
    date: "Friday, May 15",
    isoDate: "2026-05-15",
    subject: "a cartoon jack-in-the-box",
    headlineSubject: "a cartoon<br>jack-in-the-box",
    shortSubject: "a jack-in-the-box",
    lessonTitle: "Let's draw a cartoon jack-in-the-box",
    description: "Learn how to draw a cartoon jack-in-the-box using a three-quarter toy box, open lid, zigzag spring, two-point cap, asymmetric wink-and-eye expression, two-tooth grin, side crank, motion arcs, thick black outlines, and soft-retro marker color.",
    intro: "Build one toy box in a simple three-quarter view, reserve the spring-loaded character before closing any overlaps, then give the face a crooked wink-and-grin expression before adding the crank and color. This honest archive lesson is a newly made perspective, overlap, and expression exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 25,
    difficulty: "Intermediate",
    accent: "#d75f55",
    finished: "cartoon-jack-in-the-box-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of one cartoon jack-in-the-box with a three-quarter toy box, open coral lid, centered cream zigzag spring, round cream face, broad three-lobed ruff, floppy two-point dusty-cobalt and soft-coral cap, one crescent wink, one wide oval eye looking sideways, one raised brow, one off-center black grin with exactly two square cream teeth, one side crank with coral handle, exactly two curved motion arcs, two diagonal front-panel divisions, dusty-cobalt, soft-coral, and pale-butter fills, thick imperfect black outlines, visible marker streaks, and warm-paper gaps; no text, confetti, sticker outline, or badge frame",
    materials: ["Pencil or pale blue marker", "Drawing paper", "Black felt-tip marker", "Dusty-cobalt, soft-coral, and pale-butter markers"],
    materialNote: "Use pencil or a pale blue marker to reserve the box, lid, spring, character, crank, face, panel divisions, and motion arcs before inking. Let the black contours dry, then fill broad established shapes with the limited soft-retro palette and leave small paper gaps.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the box and surprise", text: "Place one pale three-quarter cube, an open lid flap, a centered spring axis, and reserved footprints for the round head, ruff, two-point cap, and side crank.", tip: "Ghost the box edges before touching down and keep the two visible side planes different widths. Reserve the spring and head on one center line so the surprise does not lean away from the box." },
      { name: "Pop up the character", text: "Wrap the guides with the complete box and lid, one zigzag spring, one round head, one broad three-lobed ruff, and one floppy two-point cap.", tip: "Stop the hidden spring cleanly behind the ruff and inside the box opening. Keep both cap points uneven so the silhouette feels playful instead of mirrored." },
      { name: "Aim the crooked grin", text: "Add one crescent wink, one wide oval eye looking sideways, one raised brow over that eye, and one off-center open grin with exactly two square teeth.", tip: "Draw the wide eye first and push its pupil to one side, then tilt the grin toward the wink. The mismatched eyes, raised brow, and shifted mouth create the expression without default dot eyes or a U-smile." },
      { name: "Add the crank and motion", text: "Add one side crank with a round handle, two broad diagonal division lines on the box front, and exactly two short curved motion arcs beside the lid.", tip: "Turn the page for the two long diagonal lines and keep them parallel enough to form one broad band. Count two motion arcs and leave open paper around the crank handle." },
      { name: "Ink the soft-retro colors", text: "Thicken every established contour, then fill the cap and box with dusty cobalt, soft coral, and pale butter while keeping the face, ruff, spring, teeth, and highlights cream.", tip: "Pull marker strokes along each box plane and cap point, letting one color dry before its neighbor. Leave visible streaks and a few warm-paper gaps instead of polishing the fills smooth." },
      { name: "Finish the springy surprise", text: "Strengthen the established outlines and clarify the box, lid, spring, ruff, two-point cap, asymmetric face, two teeth, crank, panel divisions, two motion arcs, and soft-retro fills.", tip: "Count one wink, one wide eye, one raised brow, two teeth, one crank, and two motion arcs, then stop. Confetti, stars, text, an extra prop, a sticker edge, or a badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cheetah-print-pattern",
    day: "082",
    date: "Sunday, July 26",
    isoDate: "2026-07-26",
    subject: "a cartoon cheetah cub",
    headlineSubject: "a cartoon<br>cheetah cub",
    shortSubject: "a cartoon cheetah cub",
    lessonTitle: "Let's draw a cartoon cheetah cub",
    description: "Learn how to draw a cartoon cheetah cub peeking over a ledge using head-and-paw construction, an asymmetric side-eye, one raised brow, two facial tear stripes, solid cheetah spots, thick black felt-tip outlines, and golden-ochre marker color.",
    intro: "Turn a few light guides into one character-rich drawing: stage a cheeky cheetah cub behind a ledge, build the head and two paws around the construction, aim an asymmetric side-eye, then add the tear stripes and solid spots that distinguish cheetah markings from leopard rosettes. The ledge teaches clean overlap, while the expression and markings make every later step feel earned.",
    time: 25,
    difficulty: "Challenge",
    accent: "#d99a2b",
    finished: "cheetah-print-pattern-finished-v2.jpg",
    finishedAlt: "Handmade marker drawing of one cheeky near-front cartoon cheetah cub peeking over a muted deep-green ledge with exactly two rounded forepaws, three black toe lines on each cream paw tip, a golden-ochre head and visible neck, two uneven rounded ears with dusty-coral interiors, one wide almond eye and one narrower half-lidded eye glancing sideways, one raised brow, one compact black nose, a divided cream muzzle, one crooked smirk with one small triangular canine, exactly two black facial tear stripes, irregular solid black spots across the head, ears, neck, and paws, thick imperfect black outlines, visible marker strokes, and warm-paper highlight gaps; no full body, tail, rosette, scenery, text, sticker edge, or badge frame",
    materials: ["Pencil or pale-blue marker", "Drawing paper", "Black felt-tip marker", "Golden-ochre, dusty-coral, and deep-green markers"],
    materialNote: "Use pencil or pale blue to reserve the head, ears, muzzle, ledge, two paws, face, and every marking before the black pass. Let the black tear stripes and solid spots dry, then pull the limited marker colors through the established fur and ledge while leaving the cream muzzle and paw tips mostly as paper.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Stage the cub's peek", text: "Draw one pale tilted head oval with a face axis, two ear axes, and a broad muzzle footprint, then place one horizontal ledge with front-plane depth and reserve exactly two paw centers on its top edge.", tip: "Ghost the head oval twice before touching down, then compare the two paper gaps beside it. Keep the ledge top line pale and stop it where each paw will overlap so you never have to erase a finished edge." },
      { name: "Build the head and paws", text: "Wrap the guides with a rounded head and cheek block, two uneven rounded-triangle ears, one broad muzzle oval, a short visible neck, and two mitten-like forepaws draped over the ledge.", tip: "Make one ear tilt a little farther outward and compare the paw widths as a pair. Leave the torso below the ledge undrawn; the overlap is clearer when you only build forms that survive in the finish." },
      { name: "Connect the cub silhouette", text: "Connect one loose outer contour around the head, cheeks, ears, short neck, and two paws, then clarify the ledge top and front planes without drawing through the paws.", tip: "Rotate the page as you pull each cheek curve, using a slightly broken felt-tip-like rhythm instead of one perfect digital arc. Check that the ledge line disappears behind both paws before adding the face." },
      { name: "Place the feline features", text: "Add two inner ears, one wide almond eye opening, one narrower half-lidded eye opening, the divided muzzle, compact nose, small off-center mouth opening, and one small triangular canine. Leave both eye openings blank for now.", tip: "Use the face axis to keep the nose centered while letting the eye shapes disagree. Do not add irises or pupils yet—the next step sets their direction once, without redrawing them." },
      { name: "Aim the cheeky side-eye", text: "Add both pupils toward the right side of the page, raise one curved brow, shape the crooked smirk, add exactly three short toe marks to each paw, and place two small solid-spot anchors on the visible neck.", tip: "Push both pupils toward the page's right edge before darkening them, then lift only one brow. Count three toe marks on the left paw, three on the right, and two neck anchors before moving to the full marking map." },
      { name: "Map the cheetah markings", text: "Add exactly two facial tear stripes from the inner eye corners toward the muzzle, then expand the two neck anchors into an asymmetric layout of irregular closed solid spots across the forehead, cheeks, outer ears, neck, and paws.", tip: "Draw each spot as one closed wobbling shape with no ring or open center. Leave larger quiet gaps around the eyes and muzzle, then confirm that both tear stripes reach the muzzle without crossing the cream shapes." },
      { name: "Ink and color the cub", text: "Thicken every established contour, fill the two tear stripes and all existing spots black, then add golden ochre to the fur, dusty coral to the inner ears, and muted deep green to the ledge while keeping the muzzle and paw tips cream.", tip: "Let the black marker dry before adding color. Pull ochre strokes with the fur direction and green strokes across the ledge plane, leaving small warm-paper gaps so the finish stays handmade instead of glossy." },
      { name: "Sharpen the spotted mischief", text: "Strengthen the established silhouette, asymmetric expression, two tear stripes, solid spots, six toe marks, limited marker fills, paper highlights, and small existing dry-marker shadows.", tip: "Count two paws, six toe marks, two tear stripes, and one canine, then stop while the marker grain still shows. You can change the cub's colors or spot rhythm in your own version without adding rosettes, a full body, scenery, or a decorative frame.", image: true }
    ]
  },
  {
    slug: "cartoon-padlock-and-key",
    day: "011",
    date: "Saturday, May 16",
    isoDate: "2026-05-16",
    subject: "a padlock and key",
    headlineSubject: "a padlock<br>and key",
    shortSubject: "a padlock and key",
    lessonTitle: "Let's draw a padlock and key",
    description: "Learn how to draw a padlock and key using a rounded three-quarter body, arched shackle, diagonal key overlap, keyhole, screws, joint collars, comic glints, thick black outlines, limited teal, mustard, and brick-red marker fills, and a charcoal shadow.",
    intro: "Build one chunky face-free padlock and reserve the diagonal key footprint before adding any hardware, then keep the keyhole, screws, shackle joints, glints, and limited marker color attached to those first shapes. This honest archive lesson is a newly made lock-and-key study, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#2f7773",
    finished: "cartoon-padlock-and-key-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of one face-free chunky three-quarter padlock with a deep-teal rounded body, narrow brick-red side plane, thick mustard arched shackle with two joint collars, one centered black keyhole, exactly two visible mustard corner screws, one separate mustard key crossing diagonally in front with a round bow, teal center hole, straight shaft and two-step teeth, two paired-ray comic glint groups, thick imperfect black outlines, visible marker streaks, paper highlight gaps, and one broken charcoal oval shadow; no face, text, sticker outline, or badge frame",
    materials: ["Pencil", "Drawing paper", "Black felt-tip marker", "Deep-teal, mustard, brick-red, and charcoal markers"],
    materialNote: "Use pencil to reserve the key overlap and map every piece of hardware before the black marker pass. Let the outline dry, then fill only the established shapes with the limited teal, mustard, brick-red, and charcoal palette.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the lock and key", text: "Draw a pale rounded three-quarter lock body and thick arched shackle route, then reserve one diagonal key footprint across the lower body and add a shallow shadow guide.", tip: "Ghost the shackle arch twice, then pull its outer and inner curves with the page turned. Keep the key footprint blank so you do not ink body detail that the key will permanently cover." },
      { name: "Shape the secure silhouette", text: "Wrap the guides with the rounded body, narrow side plane, inner and outer shackle edges, and one separate key with a round bow, center hole, shaft, and simple two-step teeth.", tip: "Compare the empty space inside the shackle with the key bow hole; both should read clearly at a glance. Break the hidden lower-body contour behind the key instead of drawing through it." },
      { name: "Add the lock hardware", text: "Draw one centered keyhole, exactly two visible corner screws, one side band, and two shackle joint collars on the established lock.", tip: "Place the keyhole on the front plane, not the page center, then rotate the page for the screw slots. Two clear screws are enough to sell the chunky hardware." },
      { name: "Set the comic glints and shadow", text: "Add exactly two paired-ray angular glint groups around the lock and one broken oval shadow beneath the existing padlock and key, then clarify the key overlap.", tip: "Aim the glint rays away from the lock and keep their two groups asymmetrical. Draw the shadow around the key contact points rather than coloring one perfect digital oval." },
      { name: "Ink and color the hardware", text: "Thicken every established contour and fill the lock body deep teal, shackle and key mustard, side band brick red, and shadow charcoal while leaving visible paper streaks.", tip: "Let the black outline dry, then pull marker strokes with each form. Work the teal body in broad vertical passes and turn the page for the curved shackle and key bow." },
      { name: "Click the finish into place", text: "Strengthen the established outlines, lock-and-key overlap, keyhole, two screws, side band, shackle joints, two paired-ray glint groups, limited marker fills, paper highlights, and oval shadow.", tip: "Count one lock, one key, two screws, and two glint groups, then stop while the marker texture still shows. Your palette and key teeth can change, but a face, logo, or extra key would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-ladybug-in-flight",
    day: "081",
    date: "Saturday, July 25",
    isoDate: "2026-07-25",
    subject: "a cartoon ladybug in flight",
    headlineSubject: "a cartoon ladybug<br>in flight",
    shortSubject: "a flying ladybug",
    lessonTitle: "Let's draw a cartoon ladybug in flight",
    description: "Learn how to draw a cartoon ladybug in flight with two spread wing cases, two pale flight wings, six bent legs, two antennae, seven spots, wing veins, takeoff arcs, thick black outlines, and natural marker color.",
    intro: "Aim one face-free ladybug along a diagonal body axis, spread the hard wing cases over two pale flight wings, then count the legs and spots before adding bold marker color and takeoff motion. The useful challenge is keeping the overlapping wing shapes readable while the insect still feels light enough to fly.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#b9432d",
    finished: "cartoon-ladybug-in-flight-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one ladybug flying diagonally toward the upper left with a black head and thorax, two spread brick-red wing cases carrying exactly seven black spots, two pale cream flight wings with simple black veins, exactly six bent black legs, two curved antennae, two mustard takeoff arcs, one broken warm-gray oval shadow, thick imperfect black outlines, visible marker streaks, and paper highlight gaps",
    materials: ["Pencil and eraser", "Drawing paper", "Black and natural colored markers"],
    materialNote: "Use pencil for the diagonal body, two wing cases, two flight wings, six legs, two antennae, seven spots, takeoff arcs, and shadow, then outline with black marker and fill with brick red, cream, mustard, and warm gray.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Aim the takeoff guides", text: "Place one light diagonal body axis, build the head, thorax, and abdomen, then reserve two spread wing cases, two flight wings, six leg axes, and two antenna routes.", tip: "Ghost the full body axis first and keep both wing-case envelopes related to it. Count the six leg routes before drawing over the construction." },
      { name: "Shape the flying ladybug", text: "Wrap the guides with the face-free head and thorax, two spread wing cases, two pale flight wings, exactly six bent legs, and two curved antennae.", tip: "Stop hidden flight-wing edges cleanly beneath the red cases. Compare the paper openings around the four wings so the overlaps stay easy to read." },
      { name: "Dot the wing cases", text: "Add exactly seven uneven spots across the two established wing cases and a few simple vein lines inside the two existing flight wings.", tip: "Place four spots on the left case and three on the right, varying their sizes slightly. Keep every spot away from the exposed red abdomen between the cases." },
      { name: "Add the takeoff motion", text: "Draw exactly two curved mustard action arcs behind the ladybug and one shallow broken warm-gray oval shadow beneath the flying silhouette.", tip: "Aim both arcs along the same takeoff direction and keep them clear of the legs. The separated shadow should make the insect feel airborne." },
      { name: "Ink and color the ladybug", text: "Thicken every established contour, fill both wing cases brick red, the head and seven spots black, both flight wings cream, the action arcs mustard, and the shadow warm gray.", tip: "Pull the red marker strokes along each wing-case curve and leave small paper gaps. Let the color dry before reinforcing the black outline and spots." },
      { name: "Lift off with the final lines", text: "Strengthen the keeper outlines and clarify the established wing overlaps, seven spots, flight-wing veins, natural marker fills, paper highlights, two arcs, and shadow.", tip: "Count two wing cases, two flight wings, six legs, two antennae, and seven spots, then stop. A face, flower, scenery, sticker edge, or badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-toaster-popping-toast",
    day: "012",
    date: "Sunday, May 17",
    isoDate: "2026-05-17",
    subject: "a toaster popping toast",
    headlineSubject: "a toaster<br>popping toast",
    shortSubject: "a popping toaster",
    lessonTitle: "Let's draw a toaster popping toast",
    description: "Learn how to draw a retro toaster popping toast with a rounded three-quarter body, two toast slices, a top slot, side lever, browning dial, cancel button, popping rays, thick black outlines, and warm marker color.",
    intro: "Build one rounded toaster in a simple three-quarter view, reserve two toast slices before closing the top slot, then add the controls, popping motion, and warm marker fills. This honest archive lesson is a newly made perspective-and-overlap exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#c79028",
    finished: "cartoon-toaster-popping-toast-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one rounded retro toaster in three-quarter view with a muted mustard housing, exactly two toast-brown slices popping from one black top slot, three visible charcoal feet, one side lever with a paprika-red handle, one round charcoal browning dial, one small rectangular cancel button, exactly three black popping rays, thick imperfect black outlines, visible marker streaks and paper highlights, and one broken charcoal oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and earthy colored markers"],
    materialNote: "Use pencil for the toaster box, top slot, two toast slices, three visible feet, lever, dial, button, popping rays, and shadow, then outline with black marker and fill with muted mustard, toast brown, paprika red, and charcoal.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the toaster and toast", text: "Place one light rounded toaster box in three-quarter view, add the top-plane and slot axes, then reserve exactly two toast footprints, the lever, two controls, three visible feet, and a shallow shadow.", tip: "Ghost the top plane before touching down and keep both toast footprints clear of slot detail. Compare the visible front and side widths so the box does not flatten." },
      { name: "Shape the breakfast silhouette", text: "Wrap the guides with the rounded toaster housing, one top slot, exactly two popping toast slices, and three visible small feet.", tip: "Stop the hidden slot edges cleanly at both toast slices. Round the box corners by pulling through them instead of joining four stiff straight lines." },
      { name: "Add the toaster controls", text: "Draw one side lever, one round browning dial, one small rectangular cancel button, the top-slot lip, and simple housing seams.", tip: "Stack the lever, dial, and button with uneven spacing so they feel designed rather than stamped. Keep every control inside the visible side plane." },
      { name: "Toast the bread and show the pop", text: "Add darker crusts and a few crumb marks to both slices, exactly three short popping rays above them, and one broken oval shadow below.", tip: "Let each crust follow its slice edge and vary the tiny crumb marks. Aim the three rays outward without touching the toast." },
      { name: "Ink the warm breakfast colors", text: "Thicken every established contour, fill the toaster muted mustard, both slices toast brown, the lever handle paprika, the controls charcoal, and the shadow warm gray.", tip: "Pull mustard strokes across the toaster planes and leave small paper gaps. Let the fills dry before strengthening the black slot and hardware edges." },
      { name: "Pop the final lines into focus", text: "Strengthen the keeper outlines and clarify the established toast overlaps, slot lip, lever, two controls, crusts, crumb marks, three rays, warm marker fills, highlights, and shadow.", tip: "Count two toast slices, three visible feet, one dial, one button, and three rays, then stop. A face, plate, butter, extra food, sticker edge, or badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-dragon-head",
    day: "080",
    date: "Friday, July 24",
    isoDate: "2026-07-24",
    subject: "a cartoon dragon head",
    headlineSubject: "a cartoon<br>dragon head",
    shortSubject: "a dragon head",
    lessonTitle: "Let's draw a cartoon dragon head",
    description: "Learn how to draw a cartoon dragon head in side profile with two swept horns, a narrow eye and heavy brow, a flared nostril, an open three-fang grin, one pointed ear, three cheek spikes, four neck plates, thick black outlines, and earthy marker color.",
    intro: "Build one bold dragon around a head oval, muzzle wedge, neck sweep, and two horn axes, then aim a sly side-eye before adding spikes, plates, and earthy marker fills. The useful challenge is keeping the long muzzle and horn angles related while the one-eyed profile stays expressive instead of slipping into a default cute face.",
    time: 20,
    difficulty: "Challenge",
    accent: "#b85538",
    finished: "cartoon-dragon-head-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of one right-facing cartoon dragon head with terracotta skin, exactly two swept warm-cream horns with black segment lines, one pointed ear with moss-green inner shape, exactly one narrow almond eye and forward pupil beneath one heavy slanted brow, one flared nostril, an asymmetrical open black grin with exactly three cream fangs, exactly three cheek spikes, exactly four moss-green neck plates, thick imperfect black outlines, visible marker streaks, and warm paper gaps",
    materials: ["Pencil and eraser", "Drawing paper", "Black and earthy colored markers"],
    materialNote: "Use pencil for the head, muzzle, jaw, neck, two horns, expression, ear, three spikes, four plates, and mouth, then outline with black marker and fill the established shapes with terracotta, moss green, and warm cream.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the dragon profile", text: "Place one pale head oval, a long right-facing muzzle wedge, a curved neck sweep, an eye line, and exactly two swept-back horn axes.", tip: "Ghost the muzzle edge and neck curve before touching down. Compare the open wedge between the horn axes and keep both horn-base footprints free of skull detail that would later be covered." },
      { name: "Build the horned silhouette", text: "Wrap the guides with the outer head, muzzle, open lower jaw, curved neck, and exactly two complete horn contours in the same profile.", tip: "Rotate the page for the long jaw edge and pull it in one confident pass. Stop hidden skull lines at the horn bases instead of drawing through them." },
      { name: "Aim the sly dragon expression", text: "Add one narrow almond eye and forward pupil under a heavy slanted brow, one flared nostril, and an asymmetrical open side grin with exactly three fangs.", tip: "Tilt the brow against the eye rather than mirroring it, then leave uneven mouth corners. That combination of eye, brow, nostril, and three-fang grin creates a sly expression without dot eyes or a U-smile." },
      { name: "Add spikes and neck armor", text: "Add one pointed ear behind the jaw hinge, exactly three cheek spikes, exactly four broad neck plates, and one simple tongue-free inner-mouth shape.", tip: "Mark all three spike tips and four plate breaks lightly before inking. Compare their negative spaces so the repeating shapes feel lively rather than mechanically even." },
      { name: "Ink the earthy dragon colors", text: "Thicken every established keeper line, fill the skin terracotta, the four plates and inner ear moss green, both horns and all three fangs warm cream, and the eye and mouth black.", tip: "Pull terracotta strokes along the muzzle and neck curves, then let them dry before reinforcing black edges. Leave small paper gaps in the fills instead of adding glossy white highlights later." },
      { name: "Wake up the dragon finish", text: "Strengthen the keeper outlines and clarify the established two horns, sly eye and brow, nostril, three-fang grin, ear, three cheek spikes, four neck plates, earthy fills, and marker streaks.", tip: "Count two horns, three fangs, three cheek spikes, and four plates, then stop. You can change the earthy colors or spike sizes in your own version, but wings, flames, a full body, a sticker edge, or a badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "cartoon-pretzel",
    day: "013",
    date: "Monday, May 18",
    isoDate: "2026-05-18",
    subject: "a soft pretzel",
    headlineSubject: "a soft pretzel",
    shortSubject: "a soft pretzel",
    lessonTitle: "Let's draw a soft pretzel",
    description: "Learn how to draw a soft pretzel with one continuous dough rope, two upper openings, one lower opening, a clear over-under crossing, two bake creases, eight coarse salt grains, a shallow shadow, thick black outlines, and natural marker color.",
    intro: "Map one classic pretzel from a broad belly curve, two loop guides, and a single center crossing, then turn that route into a thick continuous dough rope before adding salt and toasted color. This honest archive lesson is a newly made overlap exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 15,
    difficulty: "Easy",
    accent: "#a96025",
    finished: "cartoon-pretzel-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one classic soft pretzel centered front-on with one continuous toasted-caramel dough rope, exactly two upper openings and one lower opening, a clear central over-under crossing, two tapered arms, exactly two dark-umber bake creases on the lower belly, exactly eight irregular warm-cream salt grains, thick imperfect black outlines, visible natural-brown marker streaks and paper gaps, and one small broken black-gray oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and natural-brown colored markers"],
    materialNote: "Use pencil for the belly curve, two loops, central crossing, continuous dough rope, three openings, bake creases, eight salt grains, and shadow, then outline with black marker and fill with toasted caramel, dark umber, and warm cream.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Map the belly and two loops", text: "Place one pale broad belly curve, exactly two upper loop ovals, and one central crossing map for the continuous pretzel path.", tip: "Ghost both loop ovals before touching down and compare the two heart-shaped gaps above the crossing. Keep the center pale so the over-under order can still be adjusted." },
      { name: "Wrap one thick dough rope", text: "Build one continuous rounded dough band around the guides, preserving exactly two upper openings and one lower opening.", tip: "Keep the rope thickness close to the width of your fingertip throughout. Squint and compare all three openings instead of tracing the outer edge alone." },
      { name: "Set the over-under knot", text: "Clarify the central over-under line breaks, taper the two upper arms where they land on the belly, and add exactly two shallow bake creases to the lower arc.", tip: "Choose the arm that passes on top, darken only its visible edges, and stop the hidden arm cleanly underneath. Two crisp line breaks explain the knot better than extra contour lines." },
      { name: "Scatter salt and ground the shape", text: "Add exactly eight irregular salt shapes across the established dough and one small broken oval shadow beneath the pretzel.", tip: "Place the first four salt grains far apart, then use the remaining four to balance empty areas. Vary their angles and sizes so they feel sprinkled rather than stamped." },
      { name: "Ink the toasted pretzel colors", text: "Thicken all established keeper lines, fill the dough toasted caramel, add dark-umber baked edges and overlap accents, color all eight salt grains warm cream, and fill the shadow black-gray.", tip: "Pull marker strokes around the loop direction instead of straight across the dough. Leave a few paper gaps in the brown fill and let it dry before reinforcing the black edge." },
      { name: "Toast the bold finish", text: "Strengthen the keeper outlines and clarify the established continuous rope, three openings, knot breaks, two bake creases, eight salt grains, natural marker fills, paper gaps, and shadow.", tip: "Count two upper openings, one lower opening, two creases, and eight salt grains, then stop. You can vary the salt placement or brown tones, but a face, plate, mustard, dipping sauce, sticker edge, or badge frame would make a different lesson.", image: true }
    ]
  },
  {
    slug: "badminton-shuttlecock-in-motion",
    day: "079",
    date: "Thursday, July 23",
    isoDate: "2026-07-23",
    subject: "a badminton shuttlecock in motion",
    headlineSubject: "a badminton shuttlecock<br>in motion",
    shortSubject: "a badminton shuttlecock",
    lessonTitle: "Let's draw a badminton shuttlecock in motion",
    description: "Learn how to draw a badminton shuttlecock in motion with a rounded cork, flared skirt, six broad feathers, root spokes, a binding band, notched tips, speed arcs, thick black outlines, and bright marker color.",
    intro: "Aim one cork-and-center-line construction through a flared skirt, divide that skirt into six bold feathers, then add the binding, motion, shadow, and bright marker fills. The useful skill is comparing the six wedge-shaped negative spaces so a repeated fan stays lively without drifting out of rhythm.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#18aaa9",
    finished: "badminton-shuttlecock-in-motion-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one badminton shuttlecock flying diagonally from lower left to upper right with a coral rounded cork, exactly six broad cyan feather vanes, six black feather-root spokes, one curved yellow binding band, six notched feather tips, exactly two black speed arcs, white marker-highlight gaps, thick imperfect black outlines, and a small oval black shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the cork, center axis, flared skirt, six-feather division, binding, motion, and shadow placement, then outline with black marker and fill the established shapes with coral, cyan, and yellow.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Aim the cork and center line", text: "Draw one light diagonal center axis from lower left to upper right, then place a rounded cork cap at its lower end.", tip: "Ghost the flight line twice before touching down and let it pass through the cork's center. Keep both marks pale so the later silhouette can replace them cleanly." },
      { name: "Open the feather skirt", text: "Add one flared conical skirt around the center axis and connect its narrow end cleanly to the established cork cap.", tip: "Rotate the page for the two long skirt edges and pull each in one confident pass. Compare the open wedge on both sides of the center line before closing the rim." },
      { name: "Divide six feather vanes", text: "Split the established skirt into exactly six broad feather vanes with six related center shafts and small notches at the outer tips.", tip: "Mark all six tip positions along the rim before drawing inward. Count the six wedges, then compare their widths instead of trying to make them mechanically identical." },
      { name: "Bind the feathers and show flight", text: "Ink the existing silhouette, add one curved binding band and six short root spokes above the cork, then draw exactly two speed arcs and one small oval shadow.", tip: "Turn the page so the binding curve can be pulled in one relaxed stroke. Reserve the band area before darkening the spokes, and keep both speed arcs parallel to the flight path." },
      { name: "Ink and fill the flight colors", text: "Thicken every established contour, fill the cork coral, fill all six feathers cyan with visible streaks and white paper gaps, and color the binding band yellow.", tip: "Pull each cyan stroke from the binding toward its feather tip so the fill follows the fan. Let the color dry before reinforcing the black feather edges." },
      { name: "Snap the shuttlecock into focus", text: "Strengthen the keeper outlines and clarify the established cork, six feathers, six root spokes, yellow band, two speed arcs, marker fills, highlights, and shadow.", tip: "Count six feathers, six root spokes, and two speed arcs, then stop. A face, racket, hand, net, player, lettering, sticker edge, or badge frame would crowd the clean flying silhouette.", image: true }
    ]
  },
  {
    slug: "cartoon-harmonica",
    day: "014",
    date: "Tuesday, May 19",
    isoDate: "2026-05-19",
    subject: "a harmonica",
    headlineSubject: "a harmonica",
    shortSubject: "a harmonica",
    lessonTitle: "Let's draw a harmonica",
    description: "Learn how to draw a harmonica with a rounded three-quarter body, layered cover plates, two end caps, eight mouth holes, two screws, two cover seams, three sound arcs, thick black outlines, and bright marker color.",
    intro: "Build one low rounded box, layer the cover plates and end caps, divide the near edge into eight mouth holes, then add the hardware, sound, shadow, and bright marker fills. This honest archive lesson is a fresh repetition-and-perspective exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#e63272",
    finished: "cartoon-harmonica-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one harmonica in low three-quarter view with a raspberry rounded top cover, cyan mouth band, exactly eight dark cool-gray rectangular mouth holes, two bright-yellow end caps, two round gray screws, two black cover seams, exactly three curved black sound arcs, white highlight gaps, thick imperfect black outlines, and a wide violet oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the long body, cover plates, end caps, eight-hole rhythm, screws, seams, sound arcs, and shadow, then outline with black marker and fill the established shapes with raspberry, cyan, yellow, cool gray, and violet.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Block the low music box", text: "Draw one light center axis and wrap it with a long low rounded box in a gentle three-quarter view, reserving a compact footprint at each end.", tip: "Ghost both long edges before touching down and compare the narrow band of paper between them. Keep both end areas pale so the caps can cover those corners without burying finished detail." },
      { name: "Layer the covers and end caps", text: "Add the rounded top cover, the lower mouth band, and exactly two compact end caps around the established body.", tip: "Rotate the page for each long cover edge and pull it in one confident pass. Check that both caps meet the body rather than floating beyond it." },
      { name: "Divide eight mouth holes", text: "Place exactly eight rectangular openings in one even row along the near edge between the two established end caps.", tip: "Mark the first and eighth holes, divide the remaining distance by eye, and keep the small cyan spaces between holes wider than the black outline." },
      { name: "Add hardware and a bright note", text: "Ink the existing silhouette, add exactly two round screws and two short top-cover seams, then draw exactly three sound arcs and one shallow oval shadow.", tip: "Keep the two screws near opposite ends and pull the three sound arcs as a related family. Leave a slim highlight path on the cover before the marker fills arrive." },
      { name: "Ink and color the harmonica", text: "Thicken every established contour and fill the top raspberry, mouth band cyan, both end caps yellow, all eight holes and both screws cool gray, and the shadow violet.", tip: "Pull marker strokes along the instrument's length so the streaks reinforce the perspective. Let each bright color dry before strengthening the neighboring black edge." },
      { name: "Play up the bold finish", text: "Strengthen the keeper outlines and clarify the established cover plates, two caps, eight holes, two screws, two seams, three sound arcs, marker fills, highlights, and shadow.", tip: "Count eight mouth holes, two screws, two seams, and three sound arcs, then stop. A face, lettering, musical-note symbol, hand, microphone, sticker edge, or badge frame would crowd the clean instrument shape.", image: true }
    ]
  },
  {
    slug: "comic-ray-gun",
    day: "078",
    date: "Wednesday, July 22",
    isoDate: "2026-07-22",
    subject: "a comic ray gun",
    headlineSubject: "a comic ray gun",
    shortSubject: "a comic ray gun",
    lessonTitle: "Let's draw a comic ray gun",
    description: "Learn how to draw a retro comic ray gun with a chunky rounded body, long barrel, flared muzzle, angled grip, trigger guard, control knobs, coils, action rays, sparks, thick black outlines, and bright marker color.",
    intro: "Aim one barrel axis through a chunky body, build a clearly fictional space-age silhouette around it, then add the controls, coils, energy marks, and bright marker fills. The useful skill is keeping several ellipses on one shared barrel axis so the muzzle looks lively without drifting out of alignment.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#18aaa9",
    finished: "comic-ray-gun-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one clearly fictional retro comic ray gun angled from lower left to upper right with a cyan rounded body, yellow barrel, raspberry flared muzzle and grip, gray rear cap, trigger guard and curved trigger, two yellow control knobs, three body seams, two barrel coils, two yellow action rays, three yellow sparks, white highlight gaps, thick imperfect black outlines, and violet ground shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the barrel axis, rounded body, muzzle ellipses, grip, trigger guard, and control placement, then outline with black marker and fill the established shapes with cyan, raspberry, yellow, cool gray, and violet.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the ray-gun guides", text: "Draw one light diagonal barrel axis, place the rounded body block and flared-muzzle ellipses on it, then add the grip wedge, trigger-guard reserve, rear cap, and two knob footprints.", tip: "Ghost the full barrel axis before touching down and keep every muzzle ellipse centered on it. Reserve the trigger and knob spaces so you do not ink body seams that those parts will cover." },
      { name: "Shape the space-age prop", text: "Wrap the guides with the long barrel, flared muzzle, rounded body, angled grip, trigger guard, and rear cap while preserving the same diagonal pose.", tip: "Rotate the page for the barrel edges and pull them in confident passes. Compare the open trigger-guard space with the grip width so the lower half stays readable." },
      { name: "Build the comic hardware", text: "Add the curved trigger, exactly two control knobs, three body seams, exactly two barrel coils, and double muzzle rings inside the completed silhouette.", tip: "Repeat the two coils as related loops around the shared barrel axis, then count the two knobs before moving on. Let the hardware stay a little uneven so it feels drawn by hand." },
      { name: "Add the comic energy", text: "Draw exactly two tapered action rays from the muzzle, exactly three small sparks, narrow white highlight gaps, and one violet ground-shadow shape around the established prop.", tip: "Vary the three spark sizes and aim the two rays along the same outward burst. Leave the highlights as clean paper gaps now instead of trying to paint white over wet marker later." },
      { name: "Ink and color the ray gun", text: "Thicken every established contour and fill the body cyan, the barrel and accents yellow, the muzzle and grip raspberry, the hardware cool gray, and the shadow violet.", tip: "Pull marker strokes along the barrel and around the body curve so the streaks reinforce the form. Let each color area dry before strengthening the nearby black edges." },
      { name: "Charge the comic finish", text: "Strengthen the keeper outlines and clarify the established trigger, two knobs, three seams, two coils, two rays, three sparks, marker fills, highlights, and shadow.", tip: "Count two knobs, two coils, two action rays, and three sparks, then stop. A face, hand, target, sound-effect word, extra prop, sticker edge, or badge frame would crowd the clean retro silhouette.", image: true }
    ]
  },
  {
    slug: "cartoon-fire-hydrant",
    day: "015",
    date: "Wednesday, May 20",
    isoDate: "2026-05-20",
    subject: "a fire hydrant",
    headlineSubject: "a fire hydrant",
    shortSubject: "a fire hydrant",
    lessonTitle: "Let's draw a fire hydrant",
    description: "Learn how to draw a fire hydrant with a domed cap, cylindrical body, two ringed side nozzles, wide base flange, four visible bolts, three water drops, thick black outlines, and bright felt-tip marker color.",
    intro: "Stack a domed cap, sturdy cylinder, and wide base on one center axis, then build the paired nozzles and bolt rhythm before adding bright marker color. This honest archive lesson is a fresh shape-and-hardware exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#ef3d32",
    finished: "cartoon-fire-hydrant-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one front-facing fire hydrant with a fire-engine-red domed cap and cylindrical body, yellow neck band and wide base flange, two cool-gray ringed side nozzles, central body seam, exactly four visible gray base bolts, exactly three turquoise water drops, thick imperfect black outlines, white highlight gaps, and a violet ground shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the center axis, cap, body, nozzle, flange, bolt, drop, and shadow construction, then outline with black marker and fill only the established shapes with red, yellow, turquoise, cool gray, and violet.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Stack the hydrant guides", text: "Draw one light center axis, stack a domed-cap ellipse over a cylindrical body and wide base flange, then reserve two side-nozzle footprints, exactly four bolt positions, a three-drop zone, and one shadow shape.", tip: "Ghost the top and base ellipses before touching down. Compare the paper on both sides of the body and keep the nozzle, bolt, drop, and shadow reserves pale." },
      { name: "Shape the sturdy hydrant", text: "Wrap the guides with the domed top, cylindrical body, two side nozzles, neck band, and wide base flange while preserving the same front view.", tip: "Turn the page for the long body edges and pull them in confident passes. Keep the cap and base ellipses related so the hydrant feels planted instead of top-heavy." },
      { name: "Build the caps and bolts", text: "Add the top-cap seam, two ringed nozzle caps, central body seam, and exactly four visible bolts along the established base flange.", tip: "Repeat the nozzle rings as related shapes without forcing perfect symmetry. Count four base bolts before darkening their hexagonal edges." },
      { name: "Add the water accents", text: "Draw exactly three small water drops beside one nozzle, preserve narrow white highlight gaps, and fill the planned violet ground-shadow shape beneath the established hydrant.", tip: "Vary the three drops slightly but keep them clear of the nozzle edge. Leave the highlight gaps as clean paper now instead of trying to paint white over marker later." },
      { name: "Ink and color the hydrant", text: "Thicken every established contour and fill the body red, cap band and base yellow, water drops turquoise, hardware cool gray, and shadow violet.", tip: "Pull red strokes vertically down the body and curve them around the dome. Let the bright areas dry before reinforcing the nearby black seams and rings." },
      { name: "Turn up the hydrant finish", text: "Strengthen the keeper outlines and clarify the established silhouette, cap seams, two nozzles, four bolts, three drops, marker fills, highlight gaps, and shadow.", tip: "Count two nozzles, four visible bolts, and three water drops, then stop. A face, hose, dog, street, lettering, second hydrant, sticker edge, or badge frame would crowd the sturdy single-subject design.", image: true }
    ]
  },
  {
    slug: "cartoon-scissors",
    day: "077",
    date: "Tuesday, July 21",
    isoDate: "2026-07-21",
    subject: "a pair of scissors",
    headlineSubject: "a pair of<br>scissors",
    shortSubject: "scissors",
    lessonTitle: "Let's draw a pair of scissors",
    description: "Learn how to draw cartoon scissors with two open blades, rounded handle loops, a pivot screw, grip bands, blade bevels, snip sparks, motion marks, thick black outlines, and bright felt-tip marker color.",
    intro: "Cross two blade guides through one sturdy pivot, wrap them with big handle loops, then add the bevels, grip bands, comic snip marks, and bright marker color. The useful skill is checking the two negative spaces inside the handles so the tool stays balanced even at a lively diagonal.",
    time: 15,
    difficulty: "Easy",
    accent: "#e62f73",
    finished: "cartoon-scissors-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one open pair of diagonal scissors with two cool-gray blades, two raspberry rounded handle loops, two turquoise grip bands, one circular gray pivot screw, four yellow snip sparks, two black motion marks, narrow white blade highlights, thick imperfect black outlines, and violet ground shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the pivot, blade axes, and handle-loop construction, then outline with black marker and fill the established shapes with raspberry, turquoise, cool gray, yellow, and violet.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the scissors guides", text: "Draw one light circular pivot, cross two blade axes through it, then place two rounded handle-loop footprints at the lower-left end.", tip: "Ghost the two blade paths before touching down and compare the open wedge between them. Keep the pivot centered where all four long axes meet." },
      { name: "Shape the open scissors", text: "Wrap the guides with two long blades, two rounded handle loops, and one central pivot hub while preserving the same diagonal angle.", tip: "Rotate the page for each blade edge and pull it in one confident stroke. Compare the paper spaces inside the two handle loops before closing their contours." },
      { name: "Build the loops and blades", text: "Add both inner handle openings, two blade-center bevels, the round pivot screw, and two grip bands inside the completed silhouette.", tip: "Keep each inner opening related to its outer loop instead of forcing a perfect oval. Stop the bevel lines at the pivot so the layered metal reads clearly." },
      { name: "Add the snipping action", text: "Draw exactly four small snip sparks near the blade tips, two short motion marks beside the handle, narrow blade-highlight gaps, and one shallow ground-shadow shape.", tip: "Vary the four spark angles but keep them clear of the blade edges. Leave the highlights as planned paper gaps now so you do not need to paint white over wet marker later." },
      { name: "Ink and color the scissors", text: "Thicken every established contour, fill both handles raspberry, the grip bands turquoise, the blades and pivot cool gray, the four sparks yellow, and the shadow violet.", tip: "Pull the gray strokes along each blade and leave the highlight gaps untouched. Let the color dry before reinforcing the black pivot and inner handle edges." },
      { name: "Sharpen the comic finish", text: "Strengthen the keeper outlines and clarify the established blades, handle loops, bevels, pivot, grip bands, four sparks, two motion marks, marker fills, highlights, and shadow.", tip: "Count two blades, two loops, four sparks, and two motion marks, then stop. Eyes, a smile, hands, paper, lettering, another tool, a sticker edge, or a badge frame would crowd the clear snipping pose.", image: true }
    ]
  },
  {
    slug: "cartoon-camping-tent",
    day: "016",
    date: "Thursday, May 21",
    isoDate: "2026-05-21",
    subject: "a camping tent",
    headlineSubject: "a camping tent",
    shortSubject: "a camping tent",
    lessonTitle: "Let's draw a camping tent",
    description: "Learn how to draw a cartoon camping tent with an A-frame front, sloping roof, open doorway, rolled flap edges, roof seam, zipper, guy lines, stakes, grass tufts, thick black outlines, and bright marker color.",
    intro: "Pitch one triangle against a sloping side plane, reserve the open doorway, then stake the finished shape down with bold marker color and a few simple ground accents. This honest archive lesson is a fresh form-and-overlap exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#e63272",
    finished: "cartoon-camping-tent-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of a three-quarter A-frame camping tent with raspberry roof and side wall, bright-yellow front panel, dark-violet open doorway, two turquoise rolled flap edges with white highlights and ties, black roof seam and zipper, exactly two guy lines, two outer stakes, one front-corner base peg, three green grass tufts, thick imperfect black outlines, and pale-lavender ground shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the triangle, roof plane, doorway reserve, and guy-line construction, then outline with black marker and fill the established shapes with raspberry, yellow, turquoise, dark violet, green, and lavender.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Pitch the tent guides", text: "Draw a light front triangle, pull a center ridge into the visible side plane, add the ground line, reserve a large triangular doorway, and mark two outer guy-line stake positions.", tip: "Ghost the ridge before touching down and compare the doorway triangle with the paper around it. Keep that entrance footprint blank so you do not finish front-panel lines that the opening will cover." },
      { name: "Shape the A-frame tent", text: "Wrap the guides with the triangular front, sloping roof, visible side wall, lower hem, and rear corner while preserving the same three-quarter view.", tip: "Rotate the page for the long roof edges and pull each in one confident stroke. Check the empty side-plane shape so the rear corner does not drift too wide." },
      { name: "Open the tent doorway", text: "Add the dark open doorway inside the reserved area, draw two rolled flap edges with small ties, then place the roof-panel seam and front zipper line.", tip: "Draw the doorway first and break hidden front-panel lines cleanly at its edges. Keep both rolled flaps slightly different so the opening feels handmade instead of mirrored." },
      { name: "Stake down the campsite", text: "Connect exactly two guy lines to two outer stakes, add one front-corner base peg, exactly three green grass tufts, and one pale-lavender ground shadow.", tip: "Aim each guy line directly from a tent corner to its stake and keep the front base peg separate. Pull the grass strokes upward in short clusters, then stop at three." },
      { name: "Ink and color the tent", text: "Thicken every established contour, fill the roof and side wall raspberry, the front panel yellow, the flap edges and lower hem turquoise, and the doorway dark violet while preserving narrow paper highlights.", tip: "Pull the raspberry strokes down the roof slope and leave the highlight strip untouched. Let the bright panels dry before reinforcing the black ridge, zipper, and hem." },
      { name: "Brighten the campsite finish", text: "Strengthen the keeper outlines and clarify the established tent silhouette, doorway, flap edges, roof seam, zipper, two guy lines, three stakes, three grass tufts, marker fills, highlights, and shadow.", tip: "Count two guy lines, three stakes, and three grass tufts, then stop. A face, camper, animal, fire, tree, mountain, moon, lettering, extra gear, sticker edge, or badge frame would crowd the clear tent form.", image: true }
    ]
  },
  {
    slug: "cartoon-chess-knight",
    day: "076",
    date: "Monday, July 20",
    isoDate: "2026-07-20",
    subject: "a chess knight",
    headlineSubject: "a chess knight",
    shortSubject: "a chess knight",
    lessonTitle: "Let's draw a chess knight",
    description: "Learn how to draw a cartoon chess knight with a blocky horse-head profile, arched neck, wide pedestal, carved mane blocks, base bands, spark accents, thick black outlines, and bright felt-tip marker color.",
    intro: "Start with one horse-head curve above a stacked pedestal, turn it into the unmistakable knight silhouette, then carve in the mane rhythm and add bright tournament-day marker color. The useful skill is comparing the negative space beneath the muzzle with the outside neck curve so the profile stays bold and balanced.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#18aaa9",
    finished: "cartoon-chess-knight-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of a left-facing chess knight with turquoise horse-head silhouette, pointed ear, blocky muzzle, arched neck, three raspberry mane blocks with hatch marks, raspberry and yellow pedestal bands, two yellow spark accents, thick imperfect black outlines, white highlight gaps, and violet oval shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the head, neck, and pedestal construction, then outline with black marker and fill the established piece with turquoise, raspberry, yellow, and violet.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the knight guides", text: "Draw a light horse-head arc, add a blocky muzzle wedge and sweeping neck, then stack two centered pedestal guides below it.", tip: "Ghost the head-to-neck sweep twice before touching down. Compare the empty hook beneath the muzzle with the outer neck curve so the profile does not feel cramped." },
      { name: "Shape the chess-piece silhouette", text: "Wrap the guides with one pointed ear, blocky muzzle, arched neck, and wide pedestal to make a clear left-facing knight.", tip: "Rotate the page for the long back curve and pull it in one confident stroke. Keep the head and base on the same center axis so the piece feels planted." },
      { name: "Carve the knight details", text: "Add the mane notch and three chunky mane blocks, then place the abstract brow cut, nostril groove, inner neck contour, and two base bands.", tip: "Break the outer line cleanly around each mane block instead of drawing through it. Keep the brow and nostril as simple carved notches—no eyeball or smiling face is needed." },
      { name: "Add mane rhythm and sparks", text: "Draw short hatch marks across the three mane blocks, add exactly two small spark accents, and place one shallow oval shadow beneath the base.", tip: "Aim the hatch marks with each mane block rather than making a flat row. You can vary their spacing while keeping both sparks clear of the knight outline." },
      { name: "Ink and color the knight", text: "Thicken every established contour, fill the body turquoise, the mane and upper band raspberry, the lower pedestal yellow, the sparks yellow, and the shadow violet.", tip: "Pull the turquoise strokes down the neck curve and leave narrow paper gaps as shine. Let each bright area dry before reinforcing its black edge so the colors stay clean." },
      { name: "Make the knight game-ready", text: "Strengthen the keeper outlines and clarify the established silhouette, carved details, mane blocks, hatch marks, base bands, two sparks, marker fills, highlights, and shadow.", tip: "Count three mane blocks and two sparks, then stop. A board, second piece, crown, lettering, character face, sticker edge, or badge frame would crowd the strong single-piece silhouette.", image: true }
    ]
  },
  {
    slug: "cartoon-jellyfish",
    day: "017",
    date: "Friday, May 22",
    isoDate: "2026-05-22",
    subject: "a jellyfish",
    headlineSubject: "a colorful<br>jellyfish",
    shortSubject: "a jellyfish",
    lessonTitle: "Let's draw a colorful jellyfish",
    description: "Learn how to draw a cartoon jellyfish with a rounded bell, five scallops, five closed ribbon tentacles, a wavy inner band, three spots, two bubbles, thick black outlines, and bright felt-tip marker color.",
    intro: "Float a simple dome above five planned tentacle paths, turn every path into a closed ribbon shape, then add the bell pattern, bubbles, highlights, and bright marker color. This honest archive lesson is a fresh shape-and-rhythm exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 15,
    difficulty: "Easy",
    accent: "#dd2d75",
    finished: "cartoon-jellyfish-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of a colorful jellyfish with raspberry rounded bell, turquoise wavy lower band, five scallops, exactly five closed ribbon tentacles colored violet-yellow-violet-yellow-violet, three turquoise oval spots, two pale-blue bubbles, curved white highlight gaps, and thick imperfect black outlines",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the bell, five scallops, five ribbon-tentacle paths, spots, and bubbles, then outline with black marker and fill the established shapes with raspberry, turquoise, violet, yellow, and pale blue.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Float the jellyfish guides", text: "Draw a light rounded bell and center axis, place a five-scallop skirt guide, then sweep exactly five tentacle paths and reserve two bubble positions.", tip: "Ghost all five tentacle paths before touching down and vary their curves without letting them cross. Mark the rounded tips early so every ribbon has a clear destination." },
      { name: "Shape the floating silhouette", text: "Wrap the bell guide with five lower scallops, then turn every center path into one wide closed tentacle ribbon with two edges and a rounded tip.", tip: "Work one tentacle at a time from scallop to tip, then return along the second edge. Count five closed ribbons before moving on; an open centerline will be hard to color cleanly later." },
      { name: "Build the bell pattern", text: "Preserve all five tentacles, add the wavy inner bell band, draw exactly three oval spots, and break hidden lines cleanly at each scallop overlap.", tip: "Follow the bell curve with the inner band instead of making a flat stripe. Keep the three spots uneven in size so the pattern feels playful without becoming a face." },
      { name: "Add bubbles and highlights", text: "Clarify the two bubble rims with small highlight dots, then add curved paper-white highlight gaps across the established bell and tentacles.", tip: "Place each highlight inside an existing colored shape and curve it with that form. You can vary the highlight lengths while keeping the jellyfish face-free and easy to read." },
      { name: "Ink and color the jellyfish", text: "Thicken every established contour, fill the upper bell raspberry, the lower band and three spots turquoise, the tentacles violet-yellow-violet-yellow-violet, and the two bubbles pale blue.", tip: "Pull marker strokes down each tentacle all the way to its rounded tip. Let neighboring colors dry before reinforcing the black gaps so the five ribbons remain separate." },
      { name: "Let the jellyfish glow", text: "Strengthen the keeper outlines and clarify the established bell, five scallops, five closed tentacles, inner band, spots, two bubbles, marker fills, highlights, and overlaps.", tip: "Count five closed tentacles, three spots, and two bubbles, then stop. Eyes, a smile, fish, coral, seaweed, ocean scenery, sticker edges, or a badge frame are not needed.", image: true }
    ]
  },
  {
    slug: "cartoon-ice-cream-truck",
    day: "075",
    date: "Sunday, July 19",
    isoDate: "2026-07-19",
    subject: "an ice-cream truck",
    headlineSubject: "an ice-cream<br>truck",
    shortSubject: "an ice-cream truck",
    lessonTitle: "Let's draw an ice-cream truck",
    description: "Learn how to draw a cartoon ice-cream truck with a boxy body, sloped cab, two wheels, open serving window, striped awning, shelf, cone symbol, motion marks, thick black outlines, and bright marker color.",
    intro: "Start with a friendly box-on-wheels silhouette, reserve the big serving window, then add the awning, shelf, no-text cone symbol, motion marks, and summery marker color. The truck is useful practice for keeping two wheels aligned while fitting smaller features onto one clear side plane.",
    time: 20,
    difficulty: "Challenge",
    accent: "#20a9a6",
    finished: "cartoon-ice-cream-truck-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of a turquoise cartoon ice-cream truck with exactly two black wheels, pale-blue cab windows, one yellow headlight, large open serving window, raspberry-and-yellow striped awning, yellow shelf, small pink-and-orange cone symbol, bright body stripes, two motion marks, thick imperfect black outlines, and road shadow",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the truck, two wheels, cab, and serving-window construction, then outline with black marker and fill the established shapes with turquoise, raspberry, yellow, orange, pink, pale blue, gray, and black.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Park the truck guides", text: "Draw a light cargo-body box, add a sloped cab wedge, exactly two wheel circles, a large blank serving-window reserve, and one shallow ground axis.", tip: "Ghost the ground axis first and place both wheel centers on it. Compare the two paper gaps above the wheels before drawing the body so the truck does not sag." },
      { name: "Shape the rolling silhouette", text: "Wrap the guides with the cab, cargo body, wheel arches, exactly two tires, and simple front and rear bumpers.", tip: "Rotate the page for the long roof and lower edge, then pull each in one confident stroke. Keep the big serving-window area empty rather than detailing siding that will be covered." },
      { name: "Open the serving side", text: "Add the windshield, side cab window, one headlight, large serving window, striped awning, and serving shelf inside the reserved areas.", tip: "Draw the window opening before the awning, then let the awning overlap its top edge. Break hidden body lines cleanly instead of drawing them through the open space." },
      { name: "Add the playful truck details", text: "Draw one small no-text cone symbol, the door seam and handle, two hubcaps, a few body stripes, two short motion marks, and one road shadow.", tip: "Keep the cone symbol simple and compare the two hubcap circles before darkening them. You can change the stripe rhythm later without changing the truck structure." },
      { name: "Ink and color the ice-cream truck", text: "Trace every established contour with thick black marker, then fill the body turquoise, awning and stripes raspberry and yellow, cone symbol pink and orange, windows pale blue, and tires dark.", tip: "Let the pale-blue windows dry before reinforcing their black frames. Pull the turquoise strokes along the side panel and leave narrow paper gaps as intentional shine." },
      { name: "Serve up the final truck", text: "Strengthen the keeper outlines and clarify the established windows, awning, shelf, wheels, cone symbol, stripes, motion marks, marker fills, highlights, and road shadow.", tip: "Count exactly two visible wheels and check that the serving window stays open, then stop. Faces, prices, menus, logos, people, a street scene, or a border would only clutter the truck.", image: true }
    ]
  },
  {
    slug: "angel-halo-with-wings",
    day: "018",
    date: "Saturday, May 23",
    isoDate: "2026-05-23",
    subject: "an angel halo with wings",
    headlineSubject: "an angel halo<br>with wings",
    shortSubject: "a halo with wings",
    lessonTitle: "Let's draw an angel halo with wings",
    description: "Learn how to draw an angel halo with wings using a tilted oval ring, two balanced wing shapes, three feather layers per wing, sparkle bursts, motion marks, thick black outlines, and bright marker fills.",
    intro: "Float one tilted halo above a matched pair of small wings, then split each wing into broad feather layers before adding sparkle, motion, and marker color. This honest archive lesson is a fresh symbol-drawing exercise, not a claim about earlier visitors, comments, activity, or popularity.",
    time: 15,
    difficulty: "Easy",
    accent: "#f4b51f",
    finished: "angel-halo-with-wings-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of one golden-yellow tilted angel halo above two pale-blue and lavender wings with three broad feather layers each, exactly three raspberry sparkle bursts, short black lift marks, a lavender floating shadow, white highlight gaps, and thick imperfect black outlines",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the halo ellipses and wing envelopes, then outline with black marker and fill the established halo, wings, sparkles, and shadow with golden yellow, pale blue, lavender, and raspberry.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Float the halo guides", text: "Draw a light tilted outer ellipse with a matching inner ellipse, then place two outward-sweeping wing axes and simple wing envelopes below it.", tip: "Ghost both halo ellipses before touching down and keep the inner opening evenly nested. Mark the two wing tips before drawing their curves so the spacing feels balanced." },
      { name: "Shape the halo and wings", text: "Wrap the guides with one thick halo ring and two rounded wing silhouettes, keeping the center gap open.", tip: "Rotate the page for the halo curves and draw each in one relaxed pass. Let the wings feel related without forcing them into mechanical mirror images." },
      { name: "Layer the wing feathers", text: "Divide each established wing into exactly three broad feather layers and clarify the inner halo opening.", tip: "Place the feather tips first, then connect them back toward each wing base. Break hidden lines where one feather layer overlaps the next instead of drawing through it." },
      { name: "Add the floating sparkle", text: "Add exactly three small sparkle bursts, a few short lift marks, and one shallow floating shadow around the halo and wings.", tip: "Keep the sparkles separated from the main contours and aim the motion marks outward. You can vary their angles while keeping the count and open composition clear." },
      { name: "Ink and color the angel symbol", text: "Thicken every established contour with black marker, fill the halo golden yellow, shade the wings pale blue and lavender, add raspberry sparkles, and tint the floating shadow.", tip: "Pull the wing color from base toward feather tip and leave a few narrow paper highlights. Let each fill dry before touching its black edge again." },
      { name: "Make the halo glow", text: "Strengthen the keeper outlines and clarify the established halo, feather layers, sparkles, lift marks, marker fills, highlights, and floating shadow.", tip: "Count one halo, two wings, three feather layers per wing, and three sparkles, then stop. A head, face, figure, words, enclosing outline, sticker edge, or badge frame is not needed.", image: true }
    ]
  },
  {
    slug: "cartoon-cowboy-hat",
    day: "074",
    date: "Saturday, July 18",
    isoDate: "2026-07-18",
    subject: "a cowboy hat",
    headlineSubject: "a cowboy hat",
    shortSubject: "a cowboy hat",
    lessonTitle: "Let's draw a cowboy hat",
    description: "Learn how to draw a cowboy hat with a tilted wide brim, curled sides, tapered crown, center dent, side pinches, visible underside, simple hatband and buckle, thick black marker outlines, and bright handmade color.",
    intro: "Begin with one sweeping brim and a tall crown envelope, then pinch the familiar western shape before wrapping on the band and marker color. The three-quarter tilt makes this useful practice for overlaps: the near brim crosses the crown base, but every visible edge still has a clear job.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#e79a22",
    finished: "cartoon-cowboy-hat-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of a face-free cowboy hat with a wide curled golden-orange brim, tall dented crown, raspberry underside, teal hatband, square yellow buckle, short stitch marks, and thick imperfect black outlines",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil for the brim and crown construction, then outline with black marker and fill the established hat with golden orange, raspberry, teal, and yellow.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Sweep the hat gesture", text: "Draw a light tilted brim sweep, add a centered crown axis, and place a tall tapered crown envelope above it.", tip: "Ghost the brim curve twice before touching down. Keep both curled ends related to that one sweep so the hat feels tipped, not twisted." },
      { name: "Shape the western silhouette", text: "Wrap one readable contour around the guides to form the wide front brim, two upturned sides, and tapered crown.", tip: "Rotate the page for each long brim edge and pull the line in one confident pass. A little unevenness helps the marker finish feel handmade." },
      { name: "Pinch the crown and brim", text: "Add the center crown dent, two side pinches, the front brim overlap, and the visible underside edge.", tip: "Compare the two empty spaces beside the center dent rather than forcing symmetry. Break the crown-base line wherever the near brim clearly crosses it." },
      { name: "Wrap the hatband", text: "Draw a simple band around the established crown base, then add one square buckle and a few short stitch accents.", tip: "Follow the crown's curve instead of drawing a flat horizontal strip. You can change the buckle shape or stitch rhythm while keeping the band easy to read." },
      { name: "Ink and color the hat", text: "Thicken every established contour with black marker, then fill the crown and upper brim golden orange, the underside raspberry, the band teal, and the buckle yellow.", tip: "Let each area dry before touching the black edge again. Pull the fill strokes along the brim and leave a few narrow paper gaps as intentional highlights." },
      { name: "Tip the hat to the finish", text: "Strengthen the keeper outlines and clarify the established dents, brim overlap, band, buckle, stitch marks, marker fills, and highlight gaps.", tip: "Check that the band still wraps behind the buckle and the raspberry underside stays inside its existing edge. Stop before adding a face, head, boots, rope, text, or border.", image: true }
    ]
  },
  {
    slug: "bowling-ball-and-pins",
    day: "019",
    date: "Sunday, May 24",
    isoDate: "2026-05-24",
    subject: "a bowling ball and pins",
    headlineSubject: "a bowling ball<br>and pins",
    shortSubject: "a bowling ball and pins",
    lessonTitle: "Let's draw a bowling ball and pins",
    description: "Learn how to draw a bowling ball and three pins with a clear triangular cluster, three finger holes, paired neck bands, motion arcs, a compact impact burst, thick black marker outlines, and bright handmade color.",
    intro: "Place one ball beside a clearly countable three-pin cluster, then add the holes, bands, motion, burst, and bold marker color without changing the equipment count. This honest archive lesson is a fresh comic-action exercise, not a claim about earlier visitors, scores, comments, activity, or popularity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#7041a8",
    finished: "bowling-ball-and-pins-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of one purple bowling ball with three cyan finger holes beside exactly three white bowling pins with paired raspberry neck bands, two black motion arcs, a compact yellow impact burst behind the pin cluster, a shallow black baseline, and cyan lane accents",
    materials: ["Pencil and eraser", "Drawing paper", "Black and colored markers"],
    materialNote: "Use pencil to place the ball and exactly three pins, then outline with black marker and fill the established ball, holes, pin bands, impact burst, and lane accents with purple, cyan, raspberry, and yellow.",
    tipLabel: "Marker tip",
    steps: [
      { name: "Set the strike path", text: "Draw one light ball circle at the left and place exactly three pin axes and simple envelopes in a triangular cluster at the right.", tip: "Count all three pin heads and bases before moving on. Leave a small paper gap beside the ball so none of the pin silhouettes disappears behind it." },
      { name: "Shape the ball and pins", text: "Wrap the guides with one round ball silhouette and exactly three complete bowling-pin silhouettes, keeping the front pin centered between the rear pair.", tip: "Draw the outside edges of the rear pins first, then fit the front pin between them. Comparing the two negative spaces helps the cluster stay readable." },
      { name: "Add holes and pin bands", text: "Add exactly three angled finger holes to the ball, paired neck bands to each pin, and short separation lines where the pins overlap.", tip: "Turn the three holes as a group so they suggest one rolling orientation. On the pins, follow each neck curve instead of drawing the bands as flat horizontal bars." },
      { name: "Show the strike motion", text: "Add two curved motion arcs behind the ball, one compact impact burst behind the pins, and one shallow lane baseline.", tip: "Ghost both motion arcs before drawing them, then keep the burst behind the pin edges. The burst can change size or rhythm without becoming a frame around the subject." },
      { name: "Ink and color the strike", text: "Thicken the established contours with black marker, fill the ball purple, holes cyan, all three pin bands raspberry, and the impact burst yellow, then add small cyan lane accents.", tip: "Fill the purple ball with strokes that follow its round edge and let each area dry before reinforcing black lines. Leave the pin bodies mostly paper-white for contrast." },
      { name: "Roll in the final strike", text: "Strengthen the keeper outlines and clarify the established ball, three pins, holes, bands, motion arcs, impact burst, baseline, marker fills, and highlight gaps.", tip: "Count one ball, three holes, and exactly three pins, then stop. A face, score, logo, crowd, shoe, sticker border, or badge frame would only muddy the action.", image: true }
    ]
  },
  {
    slug: "cartoon-thumbs-up-hand",
    day: "073",
    date: "Friday, July 17",
    isoDate: "2026-07-17",
    subject: "a cartoon thumbs-up hand",
    headlineSubject: "a cartoon<br>thumbs-up hand",
    shortSubject: "a thumbs-up hand",
    lessonTitle: "Let's draw a cartoon thumbs-up hand",
    description: "Learn how to draw a cartoon thumbs-up hand with one raised thumb, four folded fingers, clear overlap lines, a simple cuff, comic emphasis rays, thick black outlines, and bright marker fills.",
    intro: "For World Emoji Day, build one clear thumbs-up gesture from a palm block and folded-finger mass, then separate the fingers before adding the cuff, comic rays, and bright marker color. The anatomy makes this a useful challenge, but the chunky shapes keep it playful and forgiving.",
    time: 20,
    difficulty: "Challenge",
    accent: "#f4b51f",
    finished: "cartoon-thumbs-up-hand-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of an upright golden-yellow cartoon thumbs-up hand with exactly four folded fingers, one raised thumb, orange shadow accents, a teal cuff, three teal comic rays, and thick black outlines",
    materials: ["Drawing paper", "Black marker", "Golden-yellow, orange, and teal markers"],
    materialNote: "Use black for the confident contours and finger divisions, golden yellow for the hand, orange for restrained lower-edge accents, and teal for the cuff and three established rays.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Block the hand gesture", text: "Draw a light wrist rectangle and rounded palm, then place one tall thumb axis and four stacked rounded guides inside a compact folded-finger envelope.", tip: "Ghost the thumb direction first and keep the four finger guides close to the palm. Treat their shared outside edge as one simple mass before you worry about dark separations." },
      { name: "Shape the thumbs-up silhouette", text: "Wrap one chunky contour around the wrist, palm, raised thumb, thumb web, and the visible outside edges of all four folded fingers.", tip: "Draw the thumb side in one confident pass, then rotate the page for the finger side. Keep the palm detail blank where the folded fingers sit in front." },
      { name: "Separate the fingers", text: "Clarify the four light finger divisions, then add one simple thumbnail, two knuckle folds, and one curved palm crease inside the established hand.", tip: "Count the finger shapes from top to bottom before darkening anything. Compare the narrow gaps between them so no extra digit sneaks into the gesture." },
      { name: "Add cuff and emphasis", text: "Wrap a simple cuff around the established wrist and place exactly three short comic rays beside the raised thumb.", tip: "Let the cuff echo the wrist angle, then aim the three rays outward like a small burst. You can change the cuff color later without changing the hand structure." },
      { name: "Ink and color the gesture", text: "Trace the established hand, finger, cuff, and ray shapes in thick black marker, then fill the hand golden yellow, add orange lower-edge accents, and color the cuff and rays teal.", tip: "Let the fills dry before reinforcing nearby black lines. Pull the yellow strokes along each finger so the visible marker texture follows the form." },
      { name: "Give the gesture a boost", text: "Strengthen the existing outlines, finger divisions, crease marks, golden-yellow and orange fills, teal cuff, and three comic rays.", tip: "Count one thumb and four folded fingers, then stop. The clear gesture already says plenty without a face, words, border, or extra prop.", image: true }
    ]
  },
  {
    slug: "comic-tornado-swirl",
    day: "020",
    date: "Monday, May 25",
    isoDate: "2026-05-25",
    subject: "a comic tornado swirl",
    headlineSubject: "a comic<br>tornado swirl",
    shortSubject: "a tornado swirl",
    lessonTitle: "Let's draw a comic tornado swirl",
    description: "Learn how to draw a comic tornado swirl with a tapered funnel, four wrapped wind bands, clear front-and-back overlaps, two dust puffs, six debris strokes, thick black outlines, and saturated marker fills.",
    intro: "Start with one tapered spiral, wrap four chunky wind bands around it, then kick up the dust and debris before adding thick outlines and saturated color. This honest archive lesson is a fresh weather-effect prompt, not a claim about earlier attention, comments, or popularity.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#7437c9",
    finished: "comic-tornado-swirl-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of a tapered comic tornado with three purple wind bands and one cyan wind band, two tan dust puffs, six flying debris strokes, thick black outlines, and white gaps between the bands",
    materials: ["Drawing paper", "Black marker", "Purple, cyan, and tan markers"],
    materialNote: "Use black for the confident funnel, band, dust, and debris contours; color the bands purple, cyan, purple, and purple from top to bottom, then add tan to the two established dust puffs.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Spin the funnel guide", text: "Draw one light tapered corkscrew gesture that opens wide at the top and narrows into a small oval ground footprint.", tip: "Ghost the whole spiral before touching down. Let each turn shrink gradually so the funnel feels continuous instead of stacked from separate rings." },
      { name: "Shape the tornado cone", text: "Wrap two energetic outer curves around the guide to build a wide curled top, narrow base, and grounded tip.", tip: "Draw each side from top to bottom in one relaxed pass. Compare the white space on both sides of the spiral so the cone stays balanced but still handmade." },
      { name: "Wrap the wind bands", text: "Add four curved wind bands across the existing cone, breaking the rear lines wherever the front arcs overlap.", tip: "Place the band crossings before darkening their edges. Clean line breaks make the bands turn around the funnel without drawing hidden sections underneath them." },
      { name: "Kick up dust and debris", text: "Add two rounded dust puffs around the established base and six short debris strokes beside the existing bands.", tip: "Keep the dust low and aim the six little debris marks along the tornado's spin. Count them once before moving on so the final frames stay consistent." },
      { name: "Ink and color the spin", text: "Thicken the established funnel, bands, dust, and debris, then fill the bands purple, cyan, purple, and purple from top to bottom and the dust puffs tan.", tip: "Leave white gaps between the colored bands and pull your marker strokes around the funnel. The visible streaks should reinforce the circular motion." },
      { name: "Whirl the finish", text: "Strengthen the existing outlines, overlap breaks, marker fills, dust edges, and six debris strokes.", tip: "Check for four wrapped bands, two dust puffs, and six debris marks, then stop. A face, words, landscape, border, or extra weather symbol would only compete with the motion.", image: true }
    ]
  },
  {
    slug: "cartoon-rattlesnake",
    day: "072",
    date: "Thursday, July 16",
    isoDate: "2026-07-16",
    subject: "a cartoon rattlesnake",
    headlineSubject: "a cartoon<br>rattlesnake",
    shortSubject: "a rattlesnake",
    lessonTitle: "Let's draw a cartoon rattlesnake",
    description: "Learn how to draw a cartoon rattlesnake with two overlapping coils, a raised S-curved neck, four rattle segments, mismatched alert eyes, slit pupils, a forked tongue, bold patterns, and bright marker fills.",
    intro: "Start with two grounded coils and one rising S-curve, then build the rattle, alert expression, belly bands, and back diamonds before adding bright marker color. The overlap order makes this a useful challenge: you have to decide which body section sits in front and leave the hidden parts alone.",
    time: 20,
    difficulty: "Challenge",
    accent: "#f28c28",
    finished: "cartoon-rattlesnake-finished-v1.jpg",
    finishedAlt: "Handmade marker drawing of a coiled orange cartoon rattlesnake with a raised S-curved neck, four yellow rattle segments, teal diamond markings, pale yellow belly bands, one wide eye, one squinting eye, slit pupils, inward brows, a forked tongue, and thick black outlines",
    materials: ["Drawing paper", "Black marker", "Orange, yellow, teal, and brown markers"],
    materialNote: "Use black for the confident outlines, orange for the body, yellow for the belly and rattle, teal for the established diamonds, and brown for the slit pupils and tongue.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Map the coils and rise", text: "Draw two light overlapping coil ellipses, then lift one tall S-curve from their center into a simple head-wedge guide.", tip: "Ghost the S-curve twice before touching down. Keep the two coil ellipses broad and low so the raised neck has room to feel tall." },
      { name: "Build the snake silhouette", text: "Wrap a thick neck around the S-curve, shape the broad rounded head, trace only the visible coil sections, and set a short tail at the back.", tip: "Choose the front coil once and break the lines behind it. Do not finish body sections that the front loop permanently hides." },
      { name: "Stack the rattle", text: "Attach four rounded rattle segments to the established tail and clarify the same front-over-back coil breaks.", tip: "Draw the largest rattle segment nearest the tail and taper the stack toward the tip. Compare each open gap before darkening the outlines." },
      { name: "Aim the alert expression", text: "Add one wide oval eye, one narrow squint, inward brows, slit pupils, and a forked tongue with no smile, then place belly bands and large diamonds on the existing body.", tip: "Set the unequal eye shapes first, then aim both slit pupils forward. The mismatched eyes, angled brows, and tongue carry the attitude without a familiar U-smile." },
      { name: "Ink and color the coils", text: "Trace the established contours in thick black marker, then fill the body orange, belly and rattle yellow, diamonds teal, and eye accents brown.", tip: "Let each color dry before reinforcing a nearby black edge. Pull marker strokes along the coils so the visible streaks turn with the body." },
      { name: "Rattle the finish", text: "Strengthen the existing outlines, coil overlaps, expression, rattle segments, patterns, and orange, yellow, teal, and brown fills.", tip: "Check that the forked tongue stays open, the front coil reads first, and exactly four rattle segments remain visible. Stop before adding sand, rocks, cactus, words, or a border.", image: true }
    ]
  },
  {
    slug: "cartoon-yo-yo-in-motion",
    day: "021",
    date: "Tuesday, May 26",
    isoDate: "2026-05-26",
    subject: "a cartoon yo-yo in motion",
    headlineSubject: "a cartoon yo-yo<br>in motion",
    shortSubject: "a yo-yo in motion",
    lessonTitle: "Let's draw a cartoon yo-yo in motion",
    description: "Learn how to draw a cartoon yo-yo in motion with two offset discs, a center groove and axle, one looping string, a finger loop, inset rings, three motion arcs, thick black outlines, and bright marker fills.",
    intro: "Build the chunky two-disc toy first, then connect one continuous looping string before you add the rim panels, motion arcs, and bright color. This honest archive lesson is a fresh toy-drawing prompt, not a claim about past attention, comments, or popularity.",
    time: 15,
    difficulty: "Easy",
    accent: "#ef3f8f",
    finished: "cartoon-yo-yo-in-motion-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker drawing of a three-quarter cartoon yo-yo with two offset discs, a narrow center groove and axle, one black looping string with an open finger loop, three curved motion arcs, alternating magenta and cyan rim panels, a yellow center ring, and thick outlines",
    materials: ["Drawing paper", "Black marker", "Magenta, cyan, and yellow markers"],
    materialNote: "Use black for the toy, string, and motion contours, magenta and cyan for the alternating rim panels, and yellow for the established center ring.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Block the yo-yo discs", text: "Draw two light offset round disc guides at a slight three-quarter angle and mark one small centered axle gap between them.", tip: "Ghost both round shapes before touching down. Compare the overlap between the discs rather than trying to make either circle mechanically perfect." },
      { name: "Shape the toy", text: "Build the rounded two-disc silhouette and clear center groove around the guides, keeping the small axle visible.", tip: "Pull each outer arc in one relaxed pass, then rotate the page for the second disc. Keep the center groove narrow enough to read as a gap, not a third disc." },
      { name: "Loop the string", text: "Run one continuous cord from the established axle into a loose upward S-curve and finish it with a small open finger loop.", tip: "Ghost the full string path before drawing it. Follow the cord from the axle to the loop with your eye once to catch accidental breaks or tangles." },
      { name: "Add rings and motion", text: "Place inset rings and chunky alternating panels around the existing rims, then add exactly three curved motion arcs beside the lower swing path.", tip: "Space the rim panels by comparing their negative spaces. Let all three motion arcs echo the same curve so they point in one clear direction." },
      { name: "Ink and color the spin", text: "Trace the established toy, string, rings, panels, and motion arcs in thick black, then fill the rim panels magenta and cyan and the center ring yellow.", tip: "Let the colors dry before reinforcing nearby black edges. Pull the marker around each rim so the visible streaks follow the toy's round form." },
      { name: "Wind up the finish", text: "Strengthen the existing outlines, string curves, inset rings, three motion arcs, and magenta, cyan, and yellow fills.", tip: "Check that the string still connects cleanly to the axle and the drawing remains face-free. Stop before adding a hand, words, a second toy, or a border.", image: true }
    ]
  },
  {
    slug: "cartoon-cow-face",
    day: "071",
    date: "Wednesday, July 15",
    isoDate: "2026-07-15",
    subject: "a cartoon cow face",
    headlineSubject: "a cartoon<br>cow face",
    shortSubject: "a cow face",
    lessonTitle: "Let's draw a cartoon cow face",
    description: "Learn how to draw a cartoon cow face with wide ears, short horns, a big pink muzzle, half-lidded side-looking eyes, one raised brow, a crooked one-tooth grin, irregular black patches, thick outlines, and bright marker fills.",
    intro: "Start with one broad head guide, then add the ears, horns, and muzzle before aiming the eyes sideways and pulling a crooked grin. This cheeky expression is a good reminder that changing eye direction, eyebrow height, and mouth shape can give a simple cartoon a whole personality.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#f04f93",
    finished: "cartoon-cow-face-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a front-facing cartoon cow face with half-lidded teal eyes looking sideways, one raised brow, a crooked one-tooth grin, pink muzzle and ears, golden horns, black patches, and thick outlines",
    materials: ["Drawing paper", "Black marker", "Pink, golden-yellow, and teal markers"],
    materialNote: "Use black for the confident contours and patches, pink for the muzzle and ear interiors, golden yellow for the horns, and teal for the side-looking irises.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Block the cow head", text: "Draw a light broad head that narrows slightly toward the bottom, then place a vertical center guide.", tip: "Ghost both side curves before touching down. Compare the empty space on either side of the center guide instead of trying to make the outline mechanically perfect." },
      { name: "Add ears, horns, and muzzle", text: "Attach two wide ears and two short horns near the top, then place one large oval muzzle across the lower half of the established head.", tip: "Mark the ear tips and horn tips first. Those four landmarks help the face feel balanced while still leaving room for a little handmade asymmetry." },
      { name: "Aim the cheeky expression", text: "Add half-lidded almond eyes looking to one side, lift one eyebrow, place two nostrils, and curve a crooked open grin around one square tooth.", tip: "Draw the eyelids before the irises so both pupils can point the same way. Let the raised brow and off-center tooth exaggerate the sideways attitude." },
      { name: "Place tuft and patches", text: "Add a small forehead tuft and several irregular cow patches around the existing face.", tip: "Keep every patch a different shape and leave breathing room around the eyes and grin. You can move the spots around on your own cow without changing the lesson structure." },
      { name: "Ink and color the cow", text: "Trace the established face with thick black marker, fill the patches black, muzzle and ears pink, horns golden yellow, and irises teal.", tip: "Let each fill dry before reinforcing a nearby black edge. Pull the pink strokes across the muzzle in the same direction so the visible marker texture feels intentional." },
      { name: "Milk the expression", text: "Strengthen the existing outlines, sharpen the sideways eyes and raised brow, and tidy the established black, pink, golden-yellow, and teal fills.", tip: "Stop before adding a bell, body, barn, border, or words. The half-lidded side-eye, raised brow, and one-tooth grin already make this cow unmistakably yours.", image: true }
    ]
  },
  {
    slug: "cartoon-claw-hammer",
    day: "022",
    date: "Wednesday, May 27",
    isoDate: "2026-05-27",
    subject: "a cartoon claw hammer",
    headlineSubject: "a cartoon<br>claw hammer",
    shortSubject: "a claw hammer",
    lessonTitle: "Let's draw a cartoon claw hammer",
    description: "Learn how to draw a cartoon claw hammer with a diagonal handle, chunky striking face, curved split claw, wrapped grip bands, small comic impact marks, thick black outlines, and bright cyan, orange, magenta, and yellow marker fills.",
    intro: "Set one strong diagonal, then build the hammer head and handle before cutting in the claw, wrapping the grip, and pulling bright marker color. This honest archive lesson is a fresh tool-drawing prompt, not a claim about past attention or activity.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#20b9db",
    finished: "cartoon-claw-hammer-finished-v1.jpg",
    finishedAlt: "Handmade face-free marker doodle of a diagonal cartoon claw hammer with a cyan head, curved split claw, orange handle, magenta wrapped grip, yellow impact marks, and thick black outlines",
    materials: ["Drawing paper", "Black marker", "Cyan, orange, magenta, and yellow markers"],
    materialNote: "Use black for the confident contours, cyan for the metal head, orange for the handle, magenta for the wrapped grip, and yellow for the small impact marks.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Set the hammer angle", text: "Draw a light diagonal axis for the handle and place a simple block guide across its upper end for the head.", tip: "Ghost the long diagonal twice before touching down. One clear direction gives the whole hammer more energy than a nearly vertical handle." },
      { name: "Build head and handle", text: "Shape the striking face, neck, chunky head, and long handle around the established guide, leaving the back of the head blunt for now.", tip: "Draw the handle as two long parallel edges, then compare the gap between them from top to bottom. A slight taper is fine, but avoid pinching the middle." },
      { name: "Cut in the claw", text: "Extend the back of the existing head into a curved two-prong claw with one clear center notch.", tip: "Pull the outer claw curve first, then echo it inside and open the notch at the tip. The empty notch shape is what makes the tool read as a claw hammer." },
      { name: "Wrap the grip", text: "Add several grip bands near the handle base and three small comic impact marks beside the striking face.", tip: "Rotate the page so the grip bands cross the handle cleanly. Keep the impact marks small and point them away from the hammer face like a tiny burst." },
      { name: "Ink and color the hammer", text: "Trace the established hammer in black, then fill the head cyan, handle orange, grip magenta, and impact marks yellow.", tip: "Fill the long handle from edge to edge in parallel strokes. Let a little marker streak texture show instead of layering until the orange looks digitally flat." },
      { name: "Nail the finish", text: "Strengthen the existing contours, clarify the claw notch and grip bands, and tidy the cyan, orange, magenta, and yellow fills.", tip: "Stop before adding a nail, board, hand, face, words, or border. The claw, striking face, wrapped grip, and impact marks already make the tool pop.", image: true }
    ]
  },
  {
    slug: "cartoon-rocket-ship",
    day: "070",
    date: "Tuesday, July 14",
    isoDate: "2026-07-14",
    subject: "a cartoon rocket ship",
    headlineSubject: "a cartoon<br>rocket ship",
    shortSubject: "a rocket ship",
    lessonTitle: "Let's draw a cartoon rocket ship",
    description: "Learn how to draw a cartoon rocket ship with a tall rounded body, pointed nose cone, matching side fins, round porthole, lower band, layered flame, tiny stars, thick black outlines, red and cyan marker fills, and yellow-purple flame color.",
    intro: "Start with one tall body guide, then layer in the nose, fins, window, and flame before you pull the bright marker color. A rocket is a great place to practice drawing a long smooth curve in one pass instead of correcting it with lots of tiny strokes.",
    time: 15,
    difficulty: "Easy",
    accent: "#e53a32",
    finished: "cartoon-rocket-ship-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a face-free upright cartoon rocket ship with a red body, cyan fins and porthole, yellow and purple layered flame, tiny star marks, and thick black outlines",
    materials: ["Drawing paper", "Black marker", "Red, cyan, yellow, and purple markers", "Optional white gel pen"],
    materialNote: "Use black for the confident outline, red and cyan for the rocket, yellow and purple for the flame, and a white gel pen only for the small existing highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Set the flight guide", text: "Draw a light tall rounded body guide with a vertical center axis.", tip: "Ghost the two long side curves first, then pull each one from top to bottom in a single relaxed pass. Matching the empty space on both sides of the axis keeps the body steady." },
      { name: "Shape nose and fins", text: "Add a pointed nose cone at the top and two matching triangular fins at the lower sides of the established body.", tip: "Place both fin tips lightly before connecting them. Comparing their height is faster than trying to copy one fin stroke-for-stroke." },
      { name: "Drop in the window", text: "Draw a round porthole near the upper body and a simple band around the lower body.", tip: "Mark the porthole center before looping the circle. Rotating the paper can make a confident circle much easier than scratching around it." },
      { name: "Launch the flame", text: "Attach a layered flame below the existing body and add two small star marks beside the rocket.", tip: "Build the flame as nested points that all start at the same base. Keep the stars small so they support the rocket instead of taking over." },
      { name: "Fill the rocket color", text: "Trace the established rocket, window, fins, flame, and stars in black, then fill the body red, the fins and window cyan, and the flame yellow with a purple center.", tip: "Fill from each black edge inward and let the marker strokes follow the long body. The slight streak texture is part of the handmade look." },
      { name: "Give the rocket lift", text: "Strengthen the existing black contours, tidy the red, cyan, yellow, and purple fills, and add tiny white highlights to the already colored rocket parts.", tip: "Stop before adding another rocket, a planet, words, or a face. The pointed nose, porthole, fins, and flame already make the subject read instantly.", image: true }
    ]
  },
  {
    slug: "cartoon-roller-skate",
    day: "023",
    date: "Thursday, May 28",
    isoDate: "2026-05-28",
    subject: "a cartoon roller skate",
    headlineSubject: "a cartoon<br>roller skate",
    shortSubject: "a roller skate",
    lessonTitle: "Let's draw a cartoon roller skate",
    description: "Learn how to draw a cartoon roller skate with a chunky high-top boot, separate sole, four quad wheels, simple trucks, eyelets, crisscross laces, thick black outlines, pink and teal marker fills, yellow and purple wheels, and a small ground shadow.",
    intro: "Build one side-view boot first, then set it on a sole and wheels before threading in the laces and bright marker color. This honest archive lesson is a fresh practice prompt, not a claim about past attention or activity.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#f04499",
    finished: "cartoon-roller-skate-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a face-free side-view pink cartoon roller skate with teal sole, four yellow and purple quad wheels, crisscross laces, a purple ground shadow, and thick black outlines",
    materials: ["Drawing paper", "Black marker", "Pink, teal, yellow, and purple markers", "Optional white gel pen"],
    materialNote: "Use black for the outline, pink for the boot, teal for the sole, yellow and purple for the wheels, and a white gel pen only for small existing highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Block the boot", text: "Draw a light side-view boot guide with a long toe pointing right and a raised ankle at the back.", tip: "Ghost the long top curve twice before touching the marker down. A single confident sweep will look better than trying to sand the curve smooth with little marks." },
      { name: "Build the high-top", text: "Add the chunky ankle-high boot and a separate sole, then pull a faint short ground line beneath the established shape.", tip: "Keep the sole flatter than the boot. Comparing the slim gap between those two edges is an easy way to keep the skate from looking squashed." },
      { name: "Roll in the wheels", text: "Attach four small wheels on simple trucks under the established sole.", tip: "Lightly mark all four wheel centers before drawing the circles. Even spacing matters more than making every wheel exactly the same size." },
      { name: "Lace the boot", text: "Add a short row of eyelets and crisscross laces along the existing front opening.", tip: "Draw the eyelets first, then connect every other one with relaxed diagonal crossings. Let the laces overlap a little instead of turning them into a rigid ladder." },
      { name: "Color the skate", text: "Trace the established skate in black, then fill the boot pink, sole teal, wheels yellow and purple, and the existing ground line purple.", tip: "Fill the boot with long strokes that follow its curve. Leaving a little marker streak texture makes the color feel lively and handmade." },
      { name: "Make it roll", text: "Strengthen the existing black contours and laces, tidy the pink, teal, yellow, and purple fills, and add tiny white highlights to the already colored boot and wheels.", tip: "Stop before adding a face, a border, or more skates. The high-top, four wheels, and laces already make this one unmistakable.", image: true }
    ]
  },
  {
    slug: "cartoon-boombox",
    day: "069",
    date: "Monday, July 13",
    isoDate: "2026-07-13",
    subject: "a cartoon boombox",
    headlineSubject: "a cartoon<br>boombox",
    shortSubject: "a boombox",
    lessonTitle: "Let's draw a cartoon boombox",
    description: "Learn how to draw a cartoon boombox with a squat rounded radio body, arch handle, matching speaker circles, cassette window, simple controls, short antenna, thick black outlines, magenta marker panels, cyan accents, and a blue ground shadow.",
    intro: "Build the radio body first, then arch the handle and place the matching speakers, cassette window, and controls before you pull the magenta and cyan marker color. The little wobble in a confident marker line is part of the charm.",
    time: 20,
    difficulty: "Intermediate",
    accent: "#d9278c",
    finished: "cartoon-boombox-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a face-free magenta cartoon boombox with a thick top handle, two cyan speakers, cassette window, round controls, short antenna, and blue ground shadow",
    materials: ["Drawing paper", "Black marker", "Magenta, cyan, and blue markers", "Optional white gel pen"],
    materialNote: "Use black for the confident outline, magenta for the radio body, cyan for the speakers and controls, blue for the small ground shadow, and a gel pen only for tiny highlights.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Block the radio body", text: "Use a light construction pass to draw one squat rounded rectangle with a broad front panel.", tip: "Ghost the long top and bottom edges before touching the marker down. Keeping those two edges parallel matters more than making either one perfectly straight." },
      { name: "Arch the handle", text: "Attach a thick upside-down U handle directly to the established top edge.", tip: "Draw the outside curve first, then echo it inside with a little breathing room. Compare the two handle ends so they land at the same height." },
      { name: "Set the speakers", text: "Add two matching large speaker circles inside the existing front panel, leaving an open center strip between them.", tip: "Lightly mark each circle's center before pulling the loops. Checking the empty center strip is a faster way to keep the pair balanced." },
      { name: "Add the controls", text: "Draw the small cassette window and a row of four round controls in the established open center area.", tip: "Keep every control simple and chunky. Rotate the paper for any circle that feels awkward rather than scratching at it with lots of tiny marks." },
      { name: "Ink and fill the beat", text: "Add a short antenna and a small ground shadow, then trace the existing radio shapes in black and fill the body magenta, the speakers and controls cyan, and the shadow blue.", tip: "Fill from each outline inward with strokes that follow the radio's broad direction. Let a little marker texture show instead of trying to make a flat digital block." },
      { name: "Make the boombox boom", text: "Strengthen the existing black contours, tidy the magenta, cyan, and blue fills, and add tiny white highlights inside the already drawn speakers and controls.", tip: "Stop before adding words, music notes, a logo, or a face. The handle, speaker pair, and cassette window already make the radio read instantly.", image: true }
    ]
  },
  {
    slug: "cartoon-superhero-mask",
    day: "024",
    date: "Friday, May 29",
    isoDate: "2026-05-29",
    subject: "a cartoon superhero mask",
    headlineSubject: "a cartoon<br>superhero mask",
    shortSubject: "a superhero mask",
    lessonTitle: "Let's draw a cartoon superhero mask",
    description: "Learn how to draw a cartoon superhero mask with symmetry guides, a swept brow silhouette, matching almond eye openings, pointed corners, a center nose dip, ribbon tails, bold black outlines, purple marker fill, cyan accents, and small white highlights.",
    intro: "Start with a light center line and eye axis, then sweep the mask around those guides before adding the openings, ribbon tails, and comic marker color. This honest archive lesson is a fresh drawing prompt, not a claim about earlier attention or activity.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#7242b9",
    finished: "cartoon-superhero-mask-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a face-free purple cartoon superhero mask with a swept brow, almond eye openings, black outlines, cyan eye rims and ribbon tails, and small white highlights",
    materials: ["Drawing paper", "Black marker", "Purple and cyan markers", "Optional white gel pen"],
    materialNote: "Use black for the confident outline, purple for the mask, cyan for the eye rims and ribbon tails, and a white gel pen only for the small finishing highlights.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Set the mask guides", text: "Draw a light horizontal eye axis, a vertical center line, and shallow upper and lower guide arcs.", tip: "Ghost the arcs before committing, then compare the empty space on both sides of the center line. Balanced negative space matters more than perfect measurement." },
      { name: "Sweep the mask shape", text: "Use the guides to draw the full outer mask silhouette with a swept brow, pointed corners, rounded lower edges, and a small center nose dip.", tip: "Pull each long brow curve in one relaxed stroke. Rotate the paper if your wrist starts making the curve scratchy." },
      { name: "Open the eye shapes", text: "Add two matching almond-shaped eye openings along the established eye axis.", tip: "Draw one opening lightly, then compare its height and distance from the center line before echoing it on the other side." },
      { name: "Tie on the ribbon tails", text: "Attach short ribbon tails to both outer corners and add two small crease marks above the existing eye openings.", tip: "Keep the ribbon tails short and angular so they support the mask silhouette instead of competing with it." },
      { name: "Ink the secret colors", text: "Trace the established mask, openings, ribbons, and creases in black, then fill the mask purple and the eye rims and ribbon tails cyan.", tip: "Let each marker area dry before a second pass. Fill from the black edge inward and leave a little streak texture so the color stays handmade." },
      { name: "Power up the mask", text: "Erase the remaining light guides, strengthen the existing black contours, tidy the purple and cyan fills, and add tiny white highlights to the already colored areas.", tip: "Stop before adding eyes, a face, a logo, or a border. The swept brow, eye openings, and tied ribbon tails already carry the superhero character.", image: true }
    ]
  },
  {
    slug: "comic-sun-with-sunglasses",
    day: "025",
    date: "Saturday, May 30",
    isoDate: "2026-05-30",
    subject: "a comic sun with sunglasses",
    headlineSubject: "a comic sun<br>with sunglasses",
    shortSubject: "a comic sun",
    lessonTitle: "Let's draw a comic sun with sunglasses",
    description: "Learn how to draw a comic sun with sunglasses using a big round sun, alternating rays, oversized black shades, a tiny relaxed smile, yellow marker fill, orange ray accents, small white lens highlights, and a teal ground shadow.",
    intro: "Start with one large sun circle, then radiate the rays and drop oversized shades across it before filling the yellow and orange marker color. This honest archive lesson is a fresh summer prompt, not a claim about earlier attention or activity.",
    time: 15,
    difficulty: "Easy",
    accent: "#f6c817",
    finished: "comic-sun-with-sunglasses-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a round yellow comic sun with alternating orange rays, oversized black sunglasses with white highlights, a small curved smile, and teal ground shadow",
    materials: ["Drawing paper", "Black and colored markers", "Optional white gel pen"],
    materialNote: "Use black for the outline and sunglasses, yellow for the sun, orange for alternating rays, teal for the shadow, and the gel pen only for the small lens highlights.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Draw the sun circle", text: "Use a light construction pass to draw one large centered sun circle.", tip: "Ghost the circle several times before committing. Let it stay a touch handmade instead of chasing a perfectly mechanical loop." },
      { name: "Radiate the rays", text: "Add an even ring of alternating straight and triangular rays around the established circle, giving the triangular rays orange marker accents.", tip: "Work around the circle in opposite pairs. That quick habit keeps the rays feeling balanced without measuring every gap." },
      { name: "Drop in the shades", text: "Draw and black-fill two oversized sunglasses lenses, their bridge, and short arms across the existing sun circle.", tip: "Pull each lens outline in one confident pass, then fill inward. The glasses should hide the eyes completely so the simple mouth can carry the expression." },
      { name: "Add the small smile", text: "Place one short relaxed curved smile below the established sunglasses.", tip: "Keep the mouth small and low. Leaving lots of open yellow space stops the face from becoming crowded." },
      { name: "Fill the summer color", text: "Fill the existing sun circle yellow and add a small teal shadow under it.", tip: "Follow the curve of the sun with your marker strokes and let a little texture show. Smooth-but-not-perfect fill feels more alive than a solid digital block." },
      { name: "Let the sun shine", text: "Reinforce the existing outlines, tidy the yellow, orange, teal, and black fills, and add tiny white highlights to the already drawn sunglasses.", tip: "Stop before adding clouds, words, or a border. The ray pattern, shades, and small smile already make a clear comic character.", image: true }
    ]
  },
  {
    slug: "cartoon-treasure-chest",
    day: "068",
    date: "Sunday, July 12",
    isoDate: "2026-07-12",
    subject: "a cartoon treasure chest",
    headlineSubject: "a cartoon<br>treasure chest",
    shortSubject: "a treasure chest",
    lessonTitle: "Let's draw a cartoon treasure chest",
    description: "Learn how to draw a cartoon treasure chest with a chunky box base, domed lid, front plank bands, central lock plate, small hinges, squat feet, loose coins, thick black outlines, orange marker wood, gold hardware, and a blue shadow.",
    intro: "Build one low chest box first, then round its lid and layer in the wood bands, lock, feet, and coins before pulling the bright marker color. Keep the outline a little wobbly if it wants to be—the solid shapes do the work.",
    time: 20,
    difficulty: "Easy-medium",
    accent: "#ef741c",
    finished: "cartoon-treasure-chest-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a face-free orange cartoon treasure chest with a domed lid, black outlines, gold lock and hinges, squat feet, loose coins, and a teal-blue ground shadow",
    materials: ["Drawing paper", "Black and colored markers"],
    materialNote: "Use black for the outline, orange for the wood, golden yellow for the hardware and coins, and teal-blue for the small ground shadow.",
    tipLabel: "Doodle tip",
    steps: [
      { name: "Block the chest base", text: "Use a light construction pass to draw one low rectangular chest box with a wider front plane.", tip: "Ghost the two long front edges before touching the marker down. Let both edges lean in the same direction so the chest does not twist." },
      { name: "Round the lid", text: "Add a domed lid directly on top of the established box, keeping the curved end aligned with the right side plane.", tip: "Pull the dome in one smooth arc after a rehearsal stroke. A slightly uneven arc feels hand-drawn, but it should still land on both lid edges." },
      { name: "Divide the wood", text: "Draw three loose front plank bands and a narrow lower rim across the existing chest base.", tip: "Leave the bands a little imperfect and roughly parallel. The gaps between them matter more than perfectly ruler-straight lines." },
      { name: "Set the hardware", text: "Add a central lock plate and two small hinges right on the lid seam you already drew.", tip: "Keep the lock chunky and simple. One clear keyhole reads better than tiny mechanical marks." },
      { name: "Add feet and color base", text: "Draw two squat feet and a few coin circles beside the existing base, then fill the established chest orange, the hardware and coins gold, and the ground shadow teal-blue.", tip: "Fill from each black edge inward and let the marker streaks follow the chest planes. Directional streaks make the big orange surfaces feel lively." },
      { name: "Make the chest gleam", text: "Reinforce the existing black outlines, tidy the orange, gold, and blue fills, and add tiny highlights to the already drawn lock and coins.", tip: "Stop before adding a face, a pirate, words, or a border. The domed lid, lock, and scattered coins already give the chest plenty of comic energy.", image: true }
    ]
  },
  {
    slug: "cartoon-surfboard",
    day: "067",
    date: "Saturday, July 11",
    isoDate: "2026-07-11",
    subject: "a cartoon surfboard",
    headlineSubject: "a cartoon<br>surfboard",
    shortSubject: "a surfboard",
    lessonTitle: "Let's draw a cartoon surfboard",
    description: "Learn how to draw a cartoon surfboard with a long pointed board shape, bottom fin, curved center stripe, curled leash, thick black outline, small wave marks, cyan marker fill, coral stripe, and blue accents.",
    intro: "Start with one long board silhouette, then ride a curved stripe down its center before adding the leash, waves, and bright marker color. Keep the lines a little wobbly if they want to be—this is a drawing you can make your own.",
    time: 15,
    difficulty: "Easy",
    accent: "#13aeb7",
    finished: "cartoon-surfboard-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a tall cyan cartoon surfboard with a coral center stripe, black outline, small fin, curled leash, and blue wave marks",
    materials: ["Black marker", "Cyan, coral, and blue markers", "Drawing paper"],
    steps: [
      { name: "Stretch the board shape", text: "Use a light construction pass to draw one tall pointed-nose board and a small triangular fin at its tail.", tip: "Ghost the long outer curve twice before touching the marker down. Pull the stroke toward your wrist so the board stays smooth instead of scratchy." },
      { name: "Sweep in the stripe", text: "Add one wide curved center stripe inside the established board shape.", tip: "Keep the stripe's edges roughly parallel to the board edges. Compare the two skinny side spaces instead of measuring every curve." },
      { name: "Hook the leash and ink", text: "Add a short curled leash at the tail, then trace the existing board, fin, and stripe with a confident black outline.", tip: "Rotate the paper for the long curve and pull it in one steady pass. A slightly imperfect marker edge feels more alive than many tiny corrections." },
      { name: "Tuck in small waves", text: "Draw three simple blue wave curves under the already inked surfboard.", tip: "Leave a little air between each wave hump. That negative space keeps the water marks readable at a small size." },
      { name: "Pull the bright marker color", text: "Fill the existing board cyan, the center stripe coral, and the wave curves blue, following the board's length with your marker strokes.", tip: "Work from each outline inward and let the marker streaks show. That direction makes the board feel long and hand-drawn." },
      { name: "Ride the color finish", text: "Reinforce the existing black edge, leash, fin, stripe, wave marks, and cyan, coral, and blue fills.", tip: "Stop before adding a face or a whole beach scene. The board, leash, and wave marks already have plenty of comic energy.", image: true }
    ]
  },
  {
    slug: "cartoon-popcorn-bucket",
    day: "026",
    date: "Sunday, May 31",
    isoDate: "2026-05-31",
    subject: "a cartoon popcorn bucket",
    headlineSubject: "a cartoon<br>popcorn bucket",
    shortSubject: "a popcorn bucket",
    lessonTitle: "Let's draw a cartoon popcorn bucket",
    description: "Learn how to draw a cartoon popcorn bucket with a tapered bucket, curved rim, rounded popcorn cloud, kernel lobes, thick black outline, vertical stripe bands, red marker stripes, yellow popcorn, and orange kernel accents.",
    intro: "Start with a simple tapered bucket, then pile the popcorn over its rim before you ink the stripes and pull in the movie-night colors. This honest archive lesson is a fresh drawing prompt, not a pretend popularity story.",
    time: 15,
    difficulty: "Easy",
    accent: "#df3936",
    finished: "cartoon-popcorn-bucket-finished-v1.jpg",
    finishedAlt: "Handmade marker doodle of a striped cartoon popcorn bucket with thick black outline, red stripes, yellow popcorn, orange kernel accents, and no face",
    materials: ["Black marker", "Red, yellow, and orange markers", "Drawing paper"],
    steps: [
      { name: "Block the bucket", text: "Draw a light tapered bucket shape, then curve a shallow rim across its top.", tip: "Ghost both side edges before committing. Let them lean inward by the same amount so the bucket does not accidentally become a flowerpot." },
      { name: "Pile up the popcorn", text: "Build a rounded popcorn cloud above the established rim with a row of varied bumpy curves.", tip: "Vary the bumps a little instead of repeating perfect half-circles. Uneven lobes make the popcorn feel softer and more hand-drawn." },
      { name: "Divide the kernel lobes", text: "Add a few small inner curves inside the existing popcorn cloud to suggest separate kernels.", tip: "Leave generous open spaces between the inner curves. A handful of marks reads better than outlining every single kernel." },
      { name: "Ink the stripes", text: "Trace the established bucket and popcorn with thick black marker, then draw three vertical stripe bands down the existing bucket body.", tip: "Turn the page if needed and pull each stripe in one confident stroke. Keeping the stripe edges loose but parallel gives the bucket its comic rhythm." },
      { name: "Fill the movie-night colors", text: "Fill the existing stripe bands red, the popcorn yellow, and add tiny orange accents inside the established kernel lobes.", tip: "Fill from the outline inward and let the marker streaks follow the bucket's height. Dry each area before a second pass so the paper stays clean." },
      { name: "Make the popcorn pop", text: "Tidy the existing outlines, stripe edges, kernel lobes, and the red, yellow, and orange marker fills.", tip: "Stop before adding a face, a soda, or tickets. The oversized popcorn cloud and bold stripes already make the doodle feel playful.", image: true }
    ]
  },
  {
    slug: "soccer-whistle",
    day: "065",
    date: "Thursday, July 9",
    isoDate: "2026-07-09",
    subject: "a soccer whistle",
    headlineSubject: "a soccer<br>whistle",
    shortSubject: "a soccer whistle",
    lessonTitle: "Let's draw a soccer whistle",
    description: "Learn how to draw a soccer whistle with a rounded body, short mouthpiece, pea window, rear ring loop, comic sound marks, yellow marker fill, orange accents, and thick black outlines.",
    intro: "Build the whistle body first, then attach the mouthpiece, window, loop, and sound marks before adding bright marker color. Keep this version face-free; the energy comes from the chunky shape, sound marks, and bold fill.",
    time: 15,
    difficulty: "Easy",
    accent: "#f3c21e",
    finished: "soccer-whistle-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a face-free soccer whistle with rounded yellow body, short orange mouthpiece, pea window, rear ring loop, comic sound marks, thick black outlines, and blue shadow",
    materials: ["Drawing paper", "Black and colored markers", "Optional white gel pen"],
    materialNote: "Use black for the outlines, yellow for the whistle body, orange for the mouthpiece and accents, blue or gray for the shadow, and the gel pen only for tiny highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the whistle body",
        text: "Draw a rounded whistle body tilted slightly upward.",
        tip: "Think of the body as a soft capsule, not a perfect oval. A little handmade wobble keeps it lively."
      },
      {
        name: "Add the mouthpiece",
        text: "Attach a short rectangular mouthpiece to one side of the body.",
        tip: "Line up the mouthpiece with the body angle. That shared tilt makes the whistle feel like one object."
      },
      {
        name: "Cut the pea window",
        text: "Add the small rounded pea window and inside edge on the whistle body.",
        tip: "Keep the window simple and dark. One clear shape reads better than tiny mechanical detail."
      },
      {
        name: "Loop and sound marks",
        text: "Add a rear ring loop, then place a few short comic sound marks near the mouthpiece.",
        tip: "Use short marks without letters. They add energy without turning the drawing into a sign."
      },
      {
        name: "Fill the whistle color",
        text: "Fill the body yellow, add orange accents, and place a small blue or gray shadow under the whistle.",
        tip: "Pull the marker strokes along the rounded body. Directional streaks help the color feel like a curved surface."
      },
      {
        name: "Make the whistle sharp",
        text: "Thicken the black outlines, even the existing marker fills, clarify the window, loop, sound marks, accents, and same shadow.",
        tip: "Stop before adding a face, scoreboard, words, or a border. The body, mouthpiece, loop, and sound marks carry the doodle.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-french-fries",
    day: "066",
    date: "Friday, July 10",
    isoDate: "2026-07-10",
    subject: "cartoon french fries",
    headlineSubject: "cartoon<br>french<br>fries",
    shortSubject: "french fries",
    lessonTitle: "Let's draw cartoon french fries",
    description: "Learn how to draw cartoon french fries with a trapezoid carton, top rim, side panels, fold seams, individual fries, fry tips, small salt marks, red marker fill, yellow marker fill, highlight gaps, thick black outlines, and a soft shadow.",
    intro: "Build the carton first, stack the fries inside it, then add the fold lines, salt marks, and bright marker fills. This stays face-free, so the fun comes from the chunky shape, color, and confident outline.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f5c21b",
    finished: "cartoon-french-fries-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of face-free cartoon french fries in a red trapezoid carton with top rim, side panels, fold seams, yellow fries, fry tips, salt marks, highlight gaps, thick black outlines, and soft gray shadow",
    materials: ["Drawing paper", "Black and colored markers", "Optional white gel pen"],
    materialNote: "Use black for the outlines, red for the carton, yellow for the fries, gray for the shadow, and the gel pen only if you want to sharpen the small highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the carton and fries",
        text: "Draw a light trapezoid carton guide, then add several vertical fry guides rising from the top.",
        tip: "Fan the fry guides slightly instead of making them parallel. That little spread makes the carton feel full."
      },
      {
        name: "Draw the fry silhouettes",
        text: "Turn the guides into a clear carton and separate rectangular fries with rounded ends.",
        tip: "Vary the fry heights by a small amount. Too-even fries can look like a fence instead of food."
      },
      {
        name: "Fold the carton",
        text: "Add the top rim, side panels, and simple fold seams on the carton.",
        tip: "Keep the rim following the same curve across the front. A steady rim makes the carton look dimensional."
      },
      {
        name: "Thicken the marker lines",
        text: "Thicken the existing black outlines, clarify the fry tips, and add a few small salt marks on the fries.",
        tip: "Let the marker sit a second before adding tiny salt marks. Dry lines stay crisp instead of feathering."
      },
      {
        name: "Fill the marker color",
        text: "Fill the carton red, fill the fries yellow, leave small highlight gaps, and place a soft gray shadow underneath.",
        tip: "Pull the yellow strokes along each fry. Directional marker streaks help the fries feel tall and chunky."
      },
      {
        name: "Crisp up the fries",
        text: "Thicken the black outlines and deepen the existing red carton, yellow fries, salt marks, highlight gaps, folds, and shadow.",
        tip: "Stop before adding a face, words, or a border. The carton shape, fry stack, and marker color already do the work.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-pencil-shavings",
    day: "027",
    date: "Monday, June 1",
    isoDate: "2026-06-01",
    subject: "a cartoon pencil with shavings",
    headlineSubject: "a cartoon pencil<br>with shavings",
    shortSubject: "a pencil with shavings",
    lessonTitle: "Let's draw a cartoon pencil with shavings",
    description: "Learn how to draw a cartoon pencil with curled shavings using a diagonal pencil body, pointed wood cone, pink eraser, ferrule bands, graphite point, shaving curls, side stripe, wood grain, yellow marker fill, tan shavings, silver ferrule, thick black outlines, and a soft shadow.",
    intro: "Start with one diagonal pencil and a loose shaving curl, then build the point, eraser, ferrule, grain, and marker fills. This backfilled archive lesson stays honest and practical: it is a small marker drawing exercise, not a pretend launch moment.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f4c21f",
    finished: "cartoon-pencil-shavings-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a face-free cartoon pencil with yellow body, pointed wooden cone, black graphite point, pink eraser, silver ferrule bands, curled tan pencil shavings, side stripe, wood grain, thick black outlines, highlight gaps, and soft gray shadow",
    materials: ["Drawing paper", "Black and colored markers", "Optional white gel pen"],
    materialNote: "Use black for the outlines, yellow for the pencil body, pink for the eraser, tan for the wood and shavings, silver or gray for the ferrule, and the gel pen only for small highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Set the pencil angle",
        text: "Draw a light diagonal pencil guide, then sketch loose curled shaving guides beside the point.",
        tip: "Ghost the long pencil angle before drawing. A confident diagonal makes the whole doodle feel cleaner."
      },
      {
        name: "Shape the pencil",
        text: "Build the chunky pencil body, pointed wood cone, eraser end, and curled shaving silhouettes.",
        tip: "Keep the shaving curls broad and simple. Big loops read better than tiny scraps."
      },
      {
        name: "Add point and ferrule",
        text: "Add the ferrule bands, dark graphite point, and inner curl lines inside the shavings.",
        tip: "Curve the ferrule bands around the pencil. Slight arcs make the eraser end feel round."
      },
      {
        name: "Ink the pencil details",
        text: "Add the side stripe, wood grain, eraser edge, and thicker black marker outline.",
        tip: "Pull the grain lines from the point outward. Directional strokes keep the wooden cone readable."
      },
      {
        name: "Fill the pencil color",
        text: "Fill the pencil yellow, eraser pink, shavings tan, ferrule gray, and add a soft shadow under the shapes.",
        tip: "Leave one narrow highlight gap along the pencil body before the marker gets too wet. Reserved paper shines cleaner than added white."
      },
      {
        name: "Sharpen the marker finish",
        text: "Thicken the black outlines and deepen the existing pencil, eraser, ferrule, point, shavings, grain, color, highlights, and shadow.",
        tip: "Stop before adding a face, words, or desk scene. The point, eraser, and curled shavings already make the pencil specific.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-toothbrush",
    day: "029",
    date: "Wednesday, June 3",
    isoDate: "2026-06-03",
    subject: "a cartoon toothbrush",
    headlineSubject: "a cartoon<br>toothbrush",
    shortSubject: "a toothbrush",
    lessonTitle: "Let's draw a cartoon toothbrush",
    description: "Learn how to draw a cartoon toothbrush with a long rounded handle, small brush head, curved neck, grouped bristles, grip bumps, rinse droplets, aqua and coral marker fills, and bold black outlines.",
    intro: "Build the toothbrush as a simple diagonal handle and head, then stack the bristles before adding bright marker fills. Keep this version face-free and playful through shape, color, and thick outline instead.",
    time: 15,
    difficulty: "Easy",
    accent: "#25bfc5",
    finished: "cartoon-toothbrush-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a diagonal cartoon toothbrush with aqua handle, coral grip bumps and bristles, rinse droplets, thick black outlines, visible marker texture, and small gray shadow",
    materials: ["Drawing paper", "Black and colored markers", "Optional white gel pen"],
    materialNote: "Use black for the outline, aqua for the handle and head, coral for the grip and bristles, and the gel pen only if you want tiny highlight gaps on the droplets.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the handle and head",
        text: "Draw a long rounded diagonal handle, then add a small rounded brush head at the top end.",
        tip: "Ghost the long handle curve before using marker. A confident diagonal makes the whole doodle feel cleaner."
      },
      {
        name: "Bend the neck",
        text: "Connect the handle to the head with a slight neck curve, keeping the same diagonal angle.",
        tip: "Rotate the page so the neck curve pulls toward your hand. Smooth marker curves are easier when your wrist is not cramped."
      },
      {
        name: "Stack the bristles",
        text: "Add grouped rounded bristle blocks on top of the brush head.",
        tip: "Keep the bristles chunky instead of drawing many tiny hairs. Big groups read better at card size."
      },
      {
        name: "Add grip and droplets",
        text: "Place a row of rounded grip bumps along the handle, then add a few rinse droplets near the bristles.",
        tip: "Compare the gaps between the grip bumps. Even spacing keeps the handle playful without turning messy."
      },
      {
        name: "Color the toothbrush",
        text: "Fill the handle and head with aqua, color the grip bumps and bristles coral, and add a small gray shadow.",
        tip: "Pull marker strokes along the handle length. Directional streaks make the plastic form feel rounded."
      },
      {
        name: "Finish the toothbrush",
        text: "Thicken the black outlines, even the existing marker fills, clarify the bristles, droplets, grip bumps, and same shadow.",
        tip: "Stop before adding a face, toothpaste tube, or border. The bright handle, bristles, and droplets already carry the idea.",
        image: true
      }
    ]
  },
  {
    slug: "magic-wand-sparkle",
    day: "030",
    date: "Thursday, June 4",
    isoDate: "2026-06-04",
    subject: "a magic wand sparkle",
    headlineSubject: "a magic wand<br>sparkle",
    shortSubject: "a magic wand",
    lessonTitle: "Let's draw a magic wand sparkle",
    description: "Learn how to draw a magic wand sparkle with a diagonal wand, star tip, ribbon band, four-point sparkles, yellow marker fill, pink band, purple shadow, and bold black outlines.",
    intro: "Angle the wand first, attach the star, wrap the band, pop in the sparkles, then finish with bright marker color. Try different sparkle sizes later; keep the star tip and wand angle clear first.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f2c21b",
    finished: "magic-wand-sparkle-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a diagonal magic wand with yellow star tip, pink ribbon band, four small sparkle bursts, thick black outlines, visible marker texture, and purple shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outlines, yellow for the star and sparkles, pink for the band, purple for the shadow, and the gel pen only for tiny shine gaps if you want them.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Angle the wand",
        text: "Draw a slim diagonal wand stick with rounded ends.",
        tip: "Make the handle long and simple. The star needs room to sit clearly at the top."
      },
      {
        name: "Add the star",
        text: "Attach a chunky five-point star to the top of the wand.",
        tip: "Let the bottom point overlap the handle slightly. That overlap makes the parts feel connected."
      },
      {
        name: "Wrap the band",
        text: "Add a small ribbon band near the star while keeping the wand angle the same.",
        tip: "Curve the band around the wand instead of drawing a flat rectangle."
      },
      {
        name: "Pop the sparkles",
        text: "Place a few four-point sparkle bursts around the star tip.",
        tip: "Use different sparkle sizes, but keep them away from the star points so the silhouette stays clean."
      },
      {
        name: "Color the magic",
        text: "Fill the star and sparkles yellow, color the band pink, and add a small purple shadow under the wand.",
        tip: "Let marker streaks show inside the star. That texture keeps it handmade."
      },
      {
        name: "Brighten the wand",
        text: "Thicken the black outlines, even the existing marker fills, clarify the sparkle bursts and band, and reinforce the same shadow.",
        tip: "Stop before adding words, faces, moons, or a border. The star, wand, sparkles, and color are enough.",
        image: true
      }
    ]
  },
  {
    slug: "bowl-of-macaroni",
    day: "063",
    date: "Tuesday, July 7",
    isoDate: "2026-07-07",
    subject: "a bowl of macaroni",
    headlineSubject: "a bowl<br>of macaroni",
    shortSubject: "a bowl of macaroni",
    lessonTitle: "Let's draw a bowl of macaroni",
    description: "Learn how to draw a bowl of macaroni with a rounded bowl, wide rim, noodle mound, C-shaped elbow pieces, teal bowl stripe, cheesy yellow-orange marker fill, sauce accents, and bold black outlines.",
    intro: "Build the bowl first, pile in the noodles, turn the mound into elbow shapes, then add the stripe and warm marker color. Try different bowl colors later; keep the rim and macaroni pieces easy to read.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f2a51f",
    finished: "bowl-of-macaroni-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a bowl of macaroni with C-shaped yellow-orange elbow noodles, thick black outlines, teal stripe on the bowl, orange sauce accents, and purple marker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for outlines, yellow and orange for the macaroni, teal or another bright color for the bowl stripe, purple or gray for the shadow, and the gel pen only for small shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the bowl",
        text: "Draw a wide oval rim, then curve the sides down into a rounded bowl with a small base.",
        tip: "Make the rim wider than the base. That gives the macaroni room to pile up."
      },
      {
        name: "Pile in the noodles",
        text: "Add a loose mound of noodles inside the rim, letting the pile rise above the back edge.",
        tip: "Think of this as one big bumpy shape first. The individual elbows come next."
      },
      {
        name: "Shape elbow pieces",
        text: "Break the mound into C-shaped elbow macaroni pieces with bold curved lines.",
        tip: "Vary the noodle sizes a little. Repeated identical C shapes can look like a pattern instead of food."
      },
      {
        name: "Stripe the bowl",
        text: "Add a bright stripe across the bowl front, then place a small marker shadow underneath.",
        tip: "Curve the stripe with the bowl. A flat stripe can make the bowl look like a rectangle."
      },
      {
        name: "Color the macaroni",
        text: "Fill the elbow pieces with yellow-orange marker and add a few darker sauce accents on the same noodles.",
        tip: "Leave tiny white gaps where the marker skips. Those gaps make the noodles feel glossy without extra detail."
      },
      {
        name: "Make the macaroni pop",
        text: "Thicken the black outlines, even the marker fills, clarify the noodle edges and bowl stripe, and reinforce the existing sauce shadows.",
        tip: "Stop before adding a face, spoon, words, or a border. The bowl, noodles, stripe, and color carry the doodle.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-alarm-clock",
    day: "064",
    date: "Wednesday, July 8",
    isoDate: "2026-07-08",
    subject: "a cartoon alarm clock",
    headlineSubject: "a cartoon<br>alarm clock",
    shortSubject: "an alarm clock",
    lessonTitle: "Let's draw a cartoon alarm clock",
    description: "Learn how to draw a cartoon alarm clock with a round clock body, twin bells, handle, feet, clock hands, chunky tick marks, blue marker fill, yellow bells, and bold black outlines.",
    intro: "Start with the big circle, stack on the bells, add feet and a handle, then place the hands before filling the bright marker colors. Change the colors later if you want; keep the clock face, bells, and hands readable first.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#1e95da",
    finished: "cartoon-alarm-clock-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a cartoon alarm clock with round blue body, yellow twin bells, curved handle, small feet, red-orange hands, chunky black tick marks, thick outlines, and purple shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outlines and tick marks, blue for the clock body, yellow for the bells, red or orange for the hands, purple for the shadow, and the gel pen only for tiny highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the clock circle",
        text: "Draw a large round clock body, then add a smaller inner circle for the face.",
        tip: "Ghost the circle twice before using marker. It can be handmade, but the ring should feel intentional."
      },
      {
        name: "Add the bells",
        text: "Place two rounded alarm bells on top of the clock body.",
        tip: "Leave a little gap between each bell and the face ring so the top does not turn into one heavy blob."
      },
      {
        name: "Set feet and handle",
        text: "Add two small feet below the body and a curved handle connecting the bells.",
        tip: "Pull the handle curve in one confident stroke. Rotating the page can make that arc smoother."
      },
      {
        name: "Place hands and ticks",
        text: "Draw two clock hands from the center, then add chunky tick marks around the face.",
        tip: "Skip numbers for this version. A few bold ticks stay clearer than tiny lettering."
      },
      {
        name: "Fill the bright parts",
        text: "Fill the body blue, the bells yellow, the hands red-orange, and add a small purple shadow under the feet.",
        tip: "Pull the blue marker strokes around the circle. Directional strokes make the ring feel round."
      },
      {
        name: "Wake up the clock",
        text: "Thicken the black outlines, even the marker fills, clarify the bells, hands, ticks, handle, feet, and same shadow.",
        tip: "Stop before adding a face, words, or a border. The bells, hands, color, and chunky outline give it enough energy.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-stapler",
    day: "028",
    date: "Tuesday, June 2",
    isoDate: "2026-06-02",
    subject: "a cartoon stapler",
    headlineSubject: "a cartoon<br>stapler",
    shortSubject: "a cartoon stapler",
    lessonTitle: "Let's draw a cartoon stapler",
    description: "Learn how to draw a cartoon stapler from a loose construction sketch, then refine its rounded top shell, flat base, front end, rear hinge, staple slot, tiny feet, teal and coral marker fills, purple shadow, and thick black outlines.",
    intro: "Start with a deliberately loose full-size guide, then trace that same shape into a chunky stapler. Add the hinge, slot, and tiny feet before coloring around them, so every feature survives to the finish. This backfilled archive lesson stays honest: it is a useful drawing page, not a claim about old activity.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#15aeb2",
    finished: "cartoon-stapler-finished-v1.jpg",
    finishedAlt: "Bold marker drawing of a face-free cartoon stapler with teal rounded top shell, coral base and front nose, rear hinge, staple slot, tiny feet, thick black outlines, and purple shadow",
    materials: ["Drawing paper", "Pale blue-gray marker or pencil", "Black and colored markers"],
    materialNote: "Use a pale blue-gray tool for the loose guide, black for the keeper outlines and slot, teal for the top shell and hinge, coral for the base, and purple for the shadow.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Sketch a loose full-size guide",
        text: "With a pale tool, loosely sketch the long rounded top shell and flat base at the final angle. Add a light centerline and front/rear position marks, then leave every guide line visible.",
        tip: "Let this first pass be doubled and rough on purpose. You are mapping the whole stapler, not committing to a new outline yet."
      },
      {
        name: "Trace the same guide",
        text: "Trace the same top shell and base with a thin black contour, keeping the pale guide visible underneath. Leave a clean gap between the shell and base.",
        tip: "Follow the light marks instead of inventing a second shape. The exposed guide makes it obvious that the rough sketch is doing its job."
      },
      {
        name: "Define the front and hinge",
        text: "Refine the squared left front end, clean the top-shell contour, and place a round hinge cap at the right rear.",
        tip: "Keep the hinge chunky and simple. Tiny hardware disappears fast in a marker drawing."
      },
      {
        name: "Place the slot and feet",
        text: "Add one short dark staple slot near the left front of the upper base, then add two tiny feet underneath. Keep the slot in place for every remaining step.",
        tip: "Draw the slot as one confident rounded rectangle. Leave it unfilled later so it stays readable against the coral base."
      },
      {
        name: "Color around the slot",
        text: "Fill the top shell and hinge teal, the base coral, and add a small purple shadow underneath. Color around the dark slot without covering it.",
        tip: "Pull marker strokes along the stapler body. Stop at the slot's outline, then let the fill dry before reinforcing that tiny dark shape."
      },
      {
        name: "Lock in the stapler",
        text: "Thicken the existing black outlines, even the existing marker fills, and reinforce the same front end, hinge, staple slot, feet, and purple shadow.",
        tip: "Do not redraw or move the slot at this stage. The chunky top, base, hinge, slot, feet, and bright color already carry the drawing.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-magnifying-glass-doodle",
    day: "031",
    date: "Friday, June 5",
    isoDate: "2026-06-05",
    subject: "a cartoon magnifying glass",
    headlineSubject: "a cartoon<br>magnifying glass",
    shortSubject: "a magnifying glass",
    lessonTitle: "Let's draw a cartoon magnifying glass",
    description: "Learn how to draw a cartoon magnifying glass with a round lens, short handle, thick rim, shine streaks, search spark marks, blue marker glass, yellow handle, and bold black outlines.",
    intro: "Build the lens and handle first, then thicken the rim, add shine, spark the search marks, and finish with bright marker fills. Try different handle colors later; keep the circle and rim clear first.",
    time: 15,
    difficulty: "Easy",
    accent: "#20a7d8",
    finished: "cartoon-magnifying-glass-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a cartoon magnifying glass with round blue lens, thick black rim, short yellow handle, curved white shine streaks, small search spark marks, gray shadow, and visible marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the rim and outline, pale blue for the lens, yellow or orange for the handle, gray for the shadow, and the gel pen only for shine streaks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block lens and handle",
        text: "Draw a large round lens, then attach a short diagonal handle to one side.",
        tip: "Make the lens much bigger than the handle. That size difference makes it read quickly."
      },
      {
        name: "Thicken the rim",
        text: "Add a bold ring around the lens and round off the handle end.",
        tip: "Keep the rim even enough to see the glass, but do not worry about a perfect circle."
      },
      {
        name: "Add glass shine",
        text: "Place a few curved shine streaks inside the lens, following the round glass shape.",
        tip: "Put the shine inside the lens you already drew. It should not create a new lens outline."
      },
      {
        name: "Spark the search",
        text: "Add tiny search spark marks near the lens, then start making the keeper outlines bolder.",
        tip: "Use just a few spark marks. Too many will pull attention away from the magnifying glass."
      },
      {
        name: "Color the glass",
        text: "Fill the lens pale blue, color the handle yellow, and add a small gray ground shadow.",
        tip: "Let some marker streaks show in the blue. That keeps the glass playful instead of glossy."
      },
      {
        name: "Polish the magnifier",
        text: "Thicken the black outlines, even the marker fills, clarify the shine streaks and spark marks, and strengthen the same shadow.",
        tip: "Stop before adding words, faces, or a border. The lens, handle, shine, and color do enough.",
        image: true
      }
    ]
  },
  {
    slug: "fried-chicken-drumstick-doodle",
    day: "062",
    date: "Monday, July 6",
    isoDate: "2026-07-06",
    subject: "a fried chicken drumstick",
    headlineSubject: "a fried chicken<br>drumstick",
    shortSubject: "a fried chicken drumstick",
    lessonTitle: "Let's draw a fried chicken drumstick",
    description: "Learn how to draw a fried chicken drumstick with a light drumstick guide, short bone handle, bumpy coating, crumb dots, crackle marks, simple paper wrapper, golden marker fill, and thick black outlines.",
    intro: "Start with a light drumstick guide, then replace the smooth edge with a crunchy bumpy outline, add crumbs, set it on a simple paper wrapper, and fill it with warm marker color. Change the crunch marks later, but keep the bone and coating clear.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#e49a28",
    finished: "fried-chicken-drumstick-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a fried chicken drumstick with golden-orange crunchy coating, crumb dots, crackle marks, pale bone handle, thick black outlines, white highlight gaps, and gray paper wrapper",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline and crumb marks, golden orange for the crust, pale cream for the bone, gray for the paper wrapper, and the gel pen only for small highlight gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the drumstick",
        text: "Sketch a light teardrop guide for the chicken shape, then attach a short bone handle at the narrow end.",
        tip: "Treat the first curve as a size guide, not the final crust edge. The bumpy coating comes next."
      },
      {
        name: "Bump the crispy edge",
        text: "Replace the smooth guide with an uneven bumpy coating, then round off the bone end.",
        tip: "Let the bumps vary in size. Perfect scallops can make the crust look like a decorative cloud."
      },
      {
        name: "Sprinkle the crust",
        text: "Add crumb dots, short crackle dashes, and small texture marks across the existing crust.",
        tip: "Cluster a few marks and leave open spaces. Too many specks can muddy the marker fill."
      },
      {
        name: "Set bone and wrapper",
        text: "Add the small bone-end detail, then slide a simple paper wrapper shape behind the drumstick.",
        tip: "Keep the wrapper light and flat. It should support the chicken without stealing attention."
      },
      {
        name: "Color the crispy coat",
        text: "Color the crust golden orange, fill the bone pale cream, and leave a few small highlight gaps.",
        tip: "Let the marker strokes show through the color. The streaks make the fried coating feel handmade."
      },
      {
        name: "Crunch up the finish",
        text: "Thicken the bumpy black outline, even the existing marker fills, clarify the crumb marks, and strengthen the same wrapper shadows.",
        tip: "Stop before adding a plate, sauce cup, face, or border. The crust, bone, crumbs, and color are enough.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-pool-float-doodle",
    day: "032",
    date: "Saturday, June 6",
    isoDate: "2026-06-06",
    subject: "a cartoon pool float doodle",
    headlineSubject: "a cartoon<br>pool float doodle",
    shortSubject: "a cartoon pool float doodle",
    lessonTitle: "Let's doodle a cartoon pool float",
    description: "Learn how to draw a cartoon pool float doodle with a tilted inflatable ring, inner hole, soft thickness, curved stripe panels, water ripples, shine gaps, bright marker fills, and thick black outlines.",
    intro: "Build the float from two tilted ellipses, inflate the edge, then wrap stripes around the ring before adding water and marker color. You can swap the colors later; keep the hole and outer ring lined up first.",
    time: 15,
    difficulty: "Challenge",
    accent: "#16aeb7",
    finished: "cartoon-pool-float-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a tilted inflatable pool float with aqua, coral, and yellow stripe panels, inner hole, thick black outlines, white shine gaps, blue water ripples, and visible marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, aqua, coral, and yellow for the float panels, blue for water ripples, and the gel pen only for shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the float ring",
        text: "Draw a large tilted ellipse for the outside of the float, then add a smaller matching ellipse for the hole.",
        tip: "Match the tilt of both ellipses. The float looks inflated only if the hole follows the outer ring."
      },
      {
        name: "Inflate the edge",
        text: "Add a soft lower edge around the ring so the float feels thick and puffy.",
        tip: "Think of the float as a rounded tube, not a flat donut. The lower edge gives it volume."
      },
      {
        name: "Wrap the stripes",
        text: "Divide the ring into curved stripe panels that follow the float's round surface.",
        tip: "Curve each stripe across the tube. Straight cuts can make the float look like a flat target."
      },
      {
        name: "Add ripples and shine",
        text: "Draw blue water ripples around the float and through the hole, then leave a few shine gaps on the tube.",
        tip: "Place the shine gaps on the existing panels. They should not create new stripe shapes."
      },
      {
        name: "Fill the pool colors",
        text: "Fill the stripe panels with aqua, coral, and yellow marker, then color the water ripples blue.",
        tip: "Let marker streaks show. They help the inflated ring feel handmade and sunny."
      },
      {
        name: "Make the float bob",
        text: "Thicken the black outlines, even the marker fills, sharpen the shine gaps, and clarify the same water ripples.",
        tip: "Stop before adding faces, words, or beach props. The ring, stripes, shine, and water are enough.",
        image: true
      }
    ]
  },
  {
    slug: "graham-cracker-smore-doodle",
    day: "061",
    date: "Sunday, July 5",
    isoDate: "2026-07-05",
    updated: "2026-07-06",
    subject: "a graham cracker s'more doodle",
    headlineSubject: "a graham cracker<br>s'more doodle",
    shortSubject: "a graham cracker s'more doodle",
    lessonTitle: "Let's doodle a graham cracker s'more",
    description: "Learn how to draw a graham cracker s'more doodle with stacked crackers, puffy marshmallow, visible chocolate slab, cracker holes, melty edges, bold black outlines, marker fills, and shine gaps.",
    intro: "Build the s'more as a stack first, place the chocolate before the marshmallow, then add cracker dots, melty edges, and warm marker color. Keep the layers clear, then change the cracker tilt or marshmallow squish when you make another one.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#c98232",
    finished: "graham-cracker-smore-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a graham cracker s'more with tan top and bottom crackers, puffy white marshmallow, dark chocolate layer, cracker holes, center break line, thick black outlines, shine gaps, and small gray shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline and cracker dots, tan for the crackers, dark brown for chocolate, pale gray or cream for marshmallow shadows, and the gel pen only for small shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the cracker stack",
        text: "Draw the top and bottom graham crackers as two slightly tilted squares with a little space between them.",
        tip: "Keep the corners simple and chunky. A square stack reads faster than a perfectly measured box."
      },
      {
        name: "Lay in chocolate",
        text: "Draw the chocolate slab on top of the bottom cracker, keeping it visible along the front and side.",
        tip: "Add chocolate before the marshmallow. That way nothing has to be erased or squeezed in later."
      },
      {
        name: "Add the marshmallow",
        text: "Draw the puffy marshmallow above and partly in front of the chocolate, leaving the chocolate layer visible below it.",
        tip: "Let the marshmallow bulge over the chocolate in spots, but do not cover the whole slab."
      },
      {
        name: "Dot the cracker",
        text: "Add graham cracker holes and a center break line on the top cracker, then begin thickening the black outlines.",
        tip: "Use a few bigger dots instead of lots of tiny specks. They will stay readable after marker fill."
      },
      {
        name: "Melt and color",
        text: "Add melty marshmallow edges, fill the crackers tan, color the chocolate dark brown, add pale marshmallow shadows, and leave shine gaps.",
        tip: "Let the marker strokes show. Slight streaks make the s'more feel hand-doodled."
      },
      {
        name: "Toast the s'more finish",
        text: "Thicken the existing black outlines, even the marker fills, clarify the cracker holes and melty edges, and strengthen the small gray shadow.",
        tip: "Stop before adding a campfire, plate, face, or border. The cracker, marshmallow, and chocolate layers are enough.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-cactus-sticker",
    day: "033",
    date: "Sunday, June 7",
    isoDate: "2026-06-07",
    subject: "a cartoon cactus sticker",
    headlineSubject: "a cartoon<br>cactus sticker",
    shortSubject: "a cactus sticker",
    lessonTitle: "Let's doodle a cartoon cactus sticker",
    description: "Learn how to draw a cartoon cactus sticker with a squat flower pot, tall rounded cactus stem, side arms, spine dashes, top flower, bright marker fills, shine gaps, and a gray sticker shadow.",
    intro: "Start with the pot, grow the cactus upward, then add arms, spines, a tiny flower, and bold marker color. This version stays face-free, but you can change the flower color or pot stripe once the cactus shape is clear.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#75b83c",
    finished: "cartoon-cactus-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a potted cactus sticker with terracotta flower pot, green rounded cactus stem and arms, black spine dashes, pink flower, white shine gaps, thick black outline, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline and spines, green for the cactus, terracotta orange for the pot, pink for the flower, gray for the shadow, and the gel pen only for shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the pot",
        text: "Draw a squat flower pot with a thick rim, tapered sides, and a simple base line.",
        tip: "Keep the pot wide enough to hold the cactus. A tiny pot makes the sticker feel top-heavy."
      },
      {
        name: "Grow the main stem",
        text: "Add a tall rounded cactus stem rising from behind the pot rim.",
        tip: "Round the top generously. The soft shape keeps the cactus friendly without needing a face."
      },
      {
        name: "Add cactus arms",
        text: "Draw two rounded side arms attached to the main stem, keeping them a little uneven.",
        tip: "Mismatched arm heights look more handmade. Just keep both arms clearly attached to the stem."
      },
      {
        name: "Dot spines and flower",
        text: "Add short black spine dashes on the cactus, then place a small flower at the top.",
        tip: "Use fewer, bigger spine marks. Tiny spikes can vanish once the green marker goes in."
      },
      {
        name: "Fill the desert colors",
        text: "Fill the cactus green, the pot terracotta, the flower pink, then leave shine gaps and add a gray sticker shadow.",
        tip: "Color inside the shapes you already built. Visible marker streaks make the cactus feel hand-doodled."
      },
      {
        name: "Pop the cactus sticker",
        text: "Reinforce the existing black outlines, deepen the marker fills, sharpen the shine gaps, and strengthen the sticker shadow.",
        tip: "Stop before adding sunglasses, eyes, or a desert scene. The pot, arms, flower, and spines are enough.",
        image: true
      }
    ]
  },
  {
    slug: "beach-bucket-doodle",
    day: "034",
    date: "Monday, June 8",
    isoDate: "2026-06-08",
    subject: "a beach bucket doodle",
    headlineSubject: "a beach<br>bucket doodle",
    shortSubject: "a beach bucket",
    lessonTitle: "Let's doodle a beach bucket",
    description: "Learn how to draw a beach bucket doodle with a tilted bucket body, thick rim, arched handle, small shovel, stripe, sand dots, bright marker fills, shine gaps, and a gray sticker shadow.",
    intro: "Build the bucket as a tilted cup, swing the handle over it, then tuck a little shovel beside it before adding beachy marker color. Change the bucket colors if you want; keep the rim, handle, and shovel readable.",
    time: 15,
    difficulty: "Easy",
    accent: "#16aeb7",
    finished: "beach-bucket-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a turquoise beach bucket with orange handle and stripe, yellow shovel, sand dots, white shine gaps, marker texture, thick black outline, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, turquoise for the bucket, orange for the handle and stripe, yellow for the shovel, gray for the shadow, and the gel pen only for small shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the bucket",
        text: "Draw a tilted bucket body with a wide top ellipse, tapered sides, and a curved lower edge.",
        tip: "Set the tilt early. A slight lean makes the bucket feel playful instead of like a plain flowerpot."
      },
      {
        name: "Add rim and base",
        text: "Wrap a thick rounded rim around the opening and clean up the bucket base.",
        tip: "Let the rim follow the same ellipse as the opening. Matching curves make the bucket feel round."
      },
      {
        name: "Swing the handle",
        text: "Draw a tall arched handle over the bucket and add small side attachment circles.",
        tip: "The handle should attach near the rim on both sides. Keep it open enough that it does not crowd the bucket."
      },
      {
        name: "Tuck in beach details",
        text: "Add a small shovel leaning beside the bucket, a simple stripe around the middle, sand dots, and thick black outlines.",
        tip: "Keep the shovel smaller than the bucket. It should support the doodle, not become the main object."
      },
      {
        name: "Fill the beach colors",
        text: "Fill the bucket turquoise, the handle and stripe orange, the shovel yellow, then leave shine gaps and add a gray sand shadow.",
        tip: "Marker streaks are fine. Color inside the shapes you already built so the doodle stays crisp."
      },
      {
        name: "Pop the beach bucket",
        text: "Reinforce the existing black outlines, deepen the marker fills, sharpen the shine gaps, and strengthen the sand shadow.",
        tip: "Stop before adding waves or lettering. The bucket, handle, shovel, and sand dots already tell the beach story.",
        image: true
      }
    ]
  },
  {
    slug: "parade-drum-doodle",
    day: "035",
    date: "Tuesday, June 9",
    isoDate: "2026-06-09",
    subject: "a parade drum doodle",
    headlineSubject: "a parade<br>drum doodle",
    shortSubject: "a parade drum",
    lessonTitle: "Let's doodle a parade drum",
    description: "Learn how to draw a parade drum doodle with a round drum shell, top and bottom rims, side lugs, crossed drumsticks, center star, bold marker fills, shine gaps, and a sticker shadow.",
    intro: "Start with a simple drum cylinder, stack on the rims and lugs, then cross the sticks and drop a star on the front before coloring it like a parade badge. Keep the shapes big and graphic so the marker finish stays readable.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#e2a322",
    finished: "parade-drum-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a blue parade drum with gold rims and star, red side straps, crossed tan drumsticks, white shine gaps, thick black outline, marker texture, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, blue for the shell, gold or yellow for the rims and star, red for the straps, tan for the sticks, gray for the shadow, and the gel pen only for shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the drum body",
        text: "Draw a short drum cylinder with a broad top ellipse, straight side edges, and a curved lower edge.",
        tip: "Keep the drum squat and wide. A tall tube will not feel as much like a marching drum."
      },
      {
        name: "Band the rims",
        text: "Add thick top and bottom rim bands that follow the curve of the drum body.",
        tip: "Curve the bands with the ellipse. Straight bands flatten the drum."
      },
      {
        name: "Mark straps and lugs",
        text: "Place round lugs around the rims and connect them with simple vertical straps.",
        tip: "Use fewer, bigger lugs. Tiny dots disappear once the marker color goes in."
      },
      {
        name: "Cross the sticks",
        text: "Add two rounded drumsticks crossing over the top rim, then draw a big star badge on the front.",
        tip: "Let the sticks sit above the top ellipse. That overlap makes them feel like real objects on the drum."
      },
      {
        name: "Fill the parade colors",
        text: "Fill the shell blue, the rims and star gold, the straps red, the sticks tan, then leave shine gaps and add a sticker shadow.",
        tip: "Color in broad strokes. The doodle should look bold from across the room."
      },
      {
        name: "Make the drum march",
        text: "Reinforce the existing black outlines, deepen the marker colors, sharpen the highlights, and darken the sticker shadow.",
        tip: "Stop before adding words, flags, or extra confetti. The star, sticks, and bright rims already carry the parade energy.",
        image: true
      }
    ]
  },
  {
    slug: "comic-firecracker-doodle",
    day: "059",
    date: "Friday, July 3",
    isoDate: "2026-07-03",
    subject: "a comic firecracker doodle",
    headlineSubject: "a comic<br>firecracker doodle",
    shortSubject: "a firecracker doodle",
    lessonTitle: "Let's doodle a comic firecracker",
    description: "Learn how to draw a comic firecracker doodle with a tilted cylinder body, wrapper bands, curved fuse, spark bursts, thick black outline, red and yellow marker fills, shine gaps, and a gray sticker shadow.",
    intro: "Build the firecracker as one tilted cylinder, bend the fuse, pop in a few sparks, then add loud marker color. Keep it text-free so the simple shape and fuse do the work.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#e34132",
    finished: "comic-firecracker-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a tilted red firecracker with yellow bands, curved fuse, star sparks, white shine gaps, thick black outline, marker texture, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, red for the body, yellow for the bands and sparks, gray for the shadow, and the gel pen only for small shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Tilt the firecracker",
        text: "Draw a short diagonal cylinder with rounded end caps, leaving room above one end for the fuse.",
        tip: "Set the angle first. A diagonal firecracker feels more comic and less like a plain tube."
      },
      {
        name: "Wrap the bands",
        text: "Add a cap and two wrapper bands around the cylinder, curving the lines with the body.",
        tip: "Do not add words or tiny labels. Big simple bands are easier to color and read."
      },
      {
        name: "Bend the fuse",
        text: "Draw a curved fuse from the top end, then thicken the main outside line with black marker.",
        tip: "Let the fuse bend like a candy cane. The curve makes the spark area clear."
      },
      {
        name: "Pop the sparks",
        text: "Add a few star bursts and dot sparks near the fuse tip, keeping them close to the curve.",
        tip: "Use two or three bursts, not a full fireworks show. The firecracker should stay the main shape."
      },
      {
        name: "Fill the fuse colors",
        text: "Fill the body red, color the bands and sparks yellow, leave white shine gaps, and add a gray sticker shadow.",
        tip: "Color with visible marker strokes. A little streakiness makes the doodle feel handmade."
      },
      {
        name: "Crackle the final doodle",
        text: "Reinforce the existing outlines, deepen the marker fills, sharpen the highlights, and darken the shadow already on the page.",
        tip: "Stop before adding extra rockets or text. This last pass should make the same firecracker louder.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-barbecue-grill-doodle",
    day: "060",
    date: "Saturday, July 4",
    isoDate: "2026-07-04",
    subject: "a cartoon barbecue grill doodle",
    headlineSubject: "a cartoon barbecue<br>grill doodle",
    shortSubject: "a grill doodle",
    lessonTitle: "Let's doodle a cartoon barbecue grill",
    description: "Learn how to draw a cartoon barbecue grill doodle with an open kettle bowl, thick rim, side handles, short legs, wheels, grate, flames, smoke curls, red marker fill, shine gaps, and a sticker shadow.",
    intro: "Build the grill as an open bowl, stand it on short legs, then add the rim, grate, little flames, smoke, and bright marker color. Keep it text-free and face-free so the simple barbecue shape does the work.",
    time: 15,
    difficulty: "Challenge",
    accent: "#e33f32",
    finished: "cartoon-barbecue-grill-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of an open red kettle barbecue grill with thick rim, side handles, short legs, two wheels, black grate, orange flames, gray smoke curls, white shine gaps, thick black outline, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, rim, grate, legs, and wheels; red for the grill bowl; orange for the flames; gray for smoke and shadow; and the gel pen only for shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the grill bowl",
        text: "Draw a wide open bowl with an oval top opening and a rounded lower curve.",
        tip: "Keep the top opening clear. This is an open grill, so do not add a lid behind the fire."
      },
      {
        name: "Set legs and wheels",
        text: "Add short angled legs under the bowl, a small crossbar, and two little wheels on one side.",
        tip: "Make the wheels bigger than tiny dots. Bold wheel shapes hold up better after marker color."
      },
      {
        name: "Add rim and handles",
        text: "Thicken the top rim around the open bowl, then add small side handles attached to the left and right edges.",
        tip: "Keep the handles on the bowl sides. The whole top should stay open for the grate and flames."
      },
      {
        name: "Add grate and smoke",
        text: "Draw a simple grate across the open top, place small flame shapes above it, and curl a few smoke lines to the side.",
        tip: "Let the flames sit on the grate, not in front of a lid. Two or three smoke curves are enough."
      },
      {
        name: "Fill the grill colors",
        text: "Fill the bowl red, the legs and grate charcoal, the flames orange, the smoke gray, then leave shine gaps and add a sticker shadow.",
        tip: "Color in broad marker strokes. The streaks make the grill feel handmade instead of printed."
      },
      {
        name: "Make the grill sizzle",
        text: "Reinforce the existing black outlines, deepen the marker fills, sharpen the shine gaps, and strengthen the smoke, flames, and shadow already on the page.",
        tip: "Stop before adding a lid, burgers, words, or a full backyard. The open bowl, grate, flames, and smoke tell the barbecue story.",
        image: true
      }
    ]
  },
  {
    slug: "beach-umbrella-badge",
    day: "036",
    date: "Wednesday, June 10",
    isoDate: "2026-06-10",
    subject: "a beach umbrella badge",
    headlineSubject: "a beach<br>umbrella badge",
    shortSubject: "a beach umbrella",
    lessonTitle: "Let's doodle a beach umbrella badge",
    description: "Learn how to draw a beach umbrella badge with a rounded canopy, scalloped edge, center pole, top knob, curved panel seams, thick black outline, bright marker fills, shine gaps, and a gray sticker shadow.",
    intro: "Start with one big canopy arc, scallop the bottom, then add the pole, panel seams, and sunny marker fills. Change the panel colors if you want; keep the seams clear before coloring.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#12aeb1",
    finished: "beach-umbrella-badge-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a beach umbrella badge with scalloped canopy, curved panel seams, turquoise coral and yellow fills, white shine gaps, center pole, thick black outline, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, turquoise, coral, and yellow for the panels, brown for the pole, gray for the shadow, and the gel pen only for shine gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Arc the canopy",
        text: "Draw a broad half-circle canopy guide, tilting it slightly so it feels like a sticker badge.",
        tip: "Make the arc wide and simple. The umbrella needs room for colored panels later."
      },
      {
        name: "Scallop the edge",
        text: "Add soft scallops along the lower edge, then begin tracing the outside with a thick black line.",
        tip: "Keep the scallops rounded. Sharp points can make the umbrella look like a crown."
      },
      {
        name: "Drop the pole",
        text: "Add a small top knob and a simple pole dropping from the middle of the canopy.",
        tip: "Place the pole under the knob. That alignment keeps the umbrella balanced."
      },
      {
        name: "Divide the panels",
        text: "Draw curved panel seams from the top knob down to the scalloped edge.",
        tip: "Curve the seams instead of drawing straight spokes. The canopy will feel rounder."
      },
      {
        name: "Fill the beach colors",
        text: "Fill alternating panels with bright marker colors, leave white shine gaps, color the pole, and add a gray sticker shadow.",
        tip: "Pick any cheerful panel order, but color inside the seams you already drew."
      },
      {
        name: "Snap the umbrella badge into place",
        text: "Reinforce the existing outlines, deepen the marker fills, sharpen the shine gaps, and darken the shadow already on the page.",
        tip: "Stop before adding sand, waves, or faces. The canopy shape is strong enough on its own.",
        image: true
      }
    ]
  },
  {
    slug: "red-white-blue-popsicle-badge",
    day: "037",
    date: "Thursday, June 11",
    isoDate: "2026-06-11",
    subject: "a red white and blue popsicle badge",
    headlineSubject: "a red white and blue<br>popsicle badge",
    shortSubject: "a popsicle badge",
    lessonTitle: "Let's doodle a red white and blue popsicle badge",
    description: "Learn how to draw a red white and blue popsicle badge with a rounded body, wooden stick, thick black outline, horizontal bands, wavy melt edge, shine marks, marker texture, and sticker shadow.",
    intro: "Block in the popsicle first, then add the stick, band lines, wavy melt edge, and bold marker color. Keep the middle band open as white paper so the red and blue sections stay bright.",
    time: 15,
    difficulty: "Easy",
    accent: "#df3f34",
    finished: "red-white-blue-popsicle-badge-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a red white and blue popsicle badge with thick black outline, wooden stick, shine marks, wavy blue melt edge, marker streaks, and gray sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, red and blue for the popsicle bands, tan for the stick, gray for the shadow, and the gel pen only for tiny shine marks if you do not leave white gaps.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the popsicle",
        text: "Draw a tall rounded popsicle body with a soft top and a flatter bottom edge.",
        tip: "Make the body wide enough for color bands. Rounded corners are what make it feel sticker-like."
      },
      {
        name: "Add stick and outline",
        text: "Place a small centered stick under the body, then trace the outside with a thicker black marker line.",
        tip: "Keep the stick tucked into the middle. A centered stick makes the badge feel balanced."
      },
      {
        name: "Split the bands",
        text: "Draw horizontal bands across the popsicle so the top can be red, the middle can stay white, and the bottom can turn blue.",
        tip: "Let the band lines curve slightly with the rounded body instead of making them ruler-straight."
      },
      {
        name: "Wave the melt edge",
        text: "Add a small wavy melt edge along the lower color area and clean up the band shapes.",
        tip: "A few soft waves are enough. Do not redraw the whole popsicle at this stage."
      },
      {
        name: "Fill with marker",
        text: "Fill the top band red and the lower section blue, leave the middle band white, add shine gaps, marker streaks, and a little sticker shadow.",
        tip: "Let some marker texture show. It keeps the badge handmade instead of flat."
      },
      {
        name: "Freeze the badge finish",
        text: "Reinforce the existing outline, smooth the marker fills, sharpen the shine marks, and deepen the shadow already on the page.",
        tip: "Stop before adding stars, faces, or extra props. The simple bands and wavy edge are enough.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-paint-splat-doodle",
    day: "038",
    date: "Friday, June 12",
    isoDate: "2026-06-12",
    subject: "a cartoon paint splat doodle",
    headlineSubject: "a cartoon paint<br>splat doodle",
    shortSubject: "a paint splat doodle",
    lessonTitle: "Let's doodle a cartoon paint splat",
    description: "Learn how to draw a cartoon paint splat doodle with a central blob, uneven splat arms, small droplets, thick black outline, bright marker fill, highlights, and a sticker shadow.",
    intro: "Start with one soft blob, pull out uneven arms, then add droplets, thick marker outline, bright fill, and shine gaps. Your splat can wobble differently as long as the droplets stay clear.",
    time: 15,
    difficulty: "Easy",
    accent: "#198bd8",
    finished: "cartoon-paint-splat-doodle-finished-v1.jpg",
    finishedAlt: "Bold blue marker doodle of a cartoon paint splat with uneven arms, small droplets, thick black outline, white highlight gaps, marker streaks, and a soft sticker shadow",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, one bright marker for the fill, gray or purple for the shadow, and the gel pen only for highlight gaps if needed.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Start with a blob",
        text: "Draw a soft rounded blob in the middle of the page as the anchor for the splat.",
        tip: "This first shape does not need to be perfect. It just gives the splat a center."
      },
      {
        name: "Pull out splat arms",
        text: "Add uneven arms around the blob, mixing rounded bumps with a few longer stretched shapes.",
        tip: "Rotate the page if it helps. The arms should feel random but still connect smoothly."
      },
      {
        name: "Drop little dots",
        text: "Place a few small paint droplets around the main splat, leaving space between them and the center.",
        tip: "Use different droplet sizes so the splash feels lively instead of patterned."
      },
      {
        name: "Ink the splat edge",
        text: "Trace the splat and droplets with a thick black marker line, following only the shapes you already drew.",
        tip: "Do not invent new arms while inking. The marker should make the existing splash bolder."
      },
      {
        name: "Fill the color splash",
        text: "Fill the splat and droplets with bright marker color, leave small shine gaps, show marker streaks, and add a soft sticker shadow.",
        tip: "Color in the same direction across the big splat so the streaks feel intentional."
      },
      {
        name: "Make the splat pop",
        text: "Reinforce the existing outline, clean the marker fill, sharpen the highlights, and deepen the shadow already on the page.",
        tip: "The finish should still look like the same splash from step five, just louder and cleaner.",
        image: true
      }
    ]
  },
  {
    slug: "sunscreen-bottle-sticker",
    day: "058",
    date: "Thursday, July 2",
    isoDate: "2026-07-02",
    subject: "a sunscreen bottle sticker",
    headlineSubject: "a sunscreen<br>bottle sticker",
    shortSubject: "a sunscreen bottle",
    lessonTitle: "Let's doodle a sunscreen bottle sticker",
    description: "Learn how to draw a sunscreen bottle sticker with a rounded bottle body, flip cap, blank label panel, wink expression, sun badge, thick black outline, yellow marker fill, blue accents, white highlights, and gray sticker shadow.",
    intro: "Build a rounded bottle first, add the cap and blank label, then give it a wink, a sun badge, and bright marker color. Keep the label text-free so the face and shape stay playful.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f7c933",
    finished: "sunscreen-bottle-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a yellow sunscreen bottle sticker with blue cap, blank label panel, wink expression, cheek dots, small sun badge, white highlights, gray shadow, and thick black outline",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, yellow for the bottle, blue for the cap and label edge, gray for the sticker shadow, and the gel pen only for small shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Shape the bottle",
        text: "Draw a squat rounded bottle body with a slight sticker tilt and room for a face and label.",
        tip: "Round the bottom corners more than the top corners. That gives the bottle a soft cartoon shape."
      },
      {
        name: "Add cap and label",
        text: "Add a flip cap on top and a blank rounded label panel across the front.",
        tip: "Keep the label empty. A simple sun symbol later will read cleaner than tiny words."
      },
      {
        name: "Give it a wink",
        text: "Draw one open eye, one wink eye, raised brows, cheek dots, and a sideways grin above the label.",
        tip: "This expression should feel different from a basic smiley face. Push the wink and cheek dots."
      },
      {
        name: "Ink the sun badge",
        text: "Add a small sun badge on the label, then trace the bottle, cap, label, and face with thick black marker.",
        tip: "Ink only the shapes you already placed. The outline should make the sticker bolder, not redesign it."
      },
      {
        name: "Fill the sunny colors",
        text: "Fill the bottle yellow, add blue to the cap and label edge, leave white shine gaps, and add a gray sticker shadow.",
        tip: "Let marker strokes show. A little streakiness keeps the bottle handmade."
      },
      {
        name: "Seal the sunny sticker",
        text: "Reinforce the existing outlines, deepen the marker fills, and sharpen the highlights and shadow already on the page.",
        tip: "Stop before adding text or extra beach props. The wink, sun badge, and bright fill do the work.",
        image: true
      }
    ]
  },
  {
    slug: "bubble-letter-wow-doodle",
    day: "039",
    date: "Saturday, June 13",
    isoDate: "2026-06-13",
    subject: "a bubble-letter WOW doodle",
    headlineSubject: "a bubble-letter<br>WOW doodle",
    shortSubject: "a WOW doodle",
    lessonTitle: "Let's doodle a bubble-letter WOW",
    description: "Learn how to draw a bubble-letter WOW doodle with light letter guides, rounded bubble outlines, thick black marker, comic burst marks, pink and orange fill, white shine gaps, and a purple drop shadow.",
    intro: "Start with loose letter guides, puff them into bubble letters, then add comic bursts, loud marker color, shine gaps, and a drop shadow. Keep the letters chunky and readable before you decorate.",
    time: 15,
    difficulty: "Challenge",
    accent: "#f04f9a",
    finished: "bubble-letter-wow-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of the word WOW in pink and orange bubble letters with thick black outline, white shine gaps, purple drop shadow, comic burst marks, and visible marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline and burst marks, pink and orange for the letters, purple for the drop shadow, and the gel pen only for shine gaps if you do not leave them white.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Sketch the WOW",
        text: "Write a light W O W guide across one baseline, leaving extra space around every letter.",
        tip: "The guide can be loose. You are drawing a scaffold for bubble letters, not final handwriting."
      },
      {
        name: "Bubble the letters",
        text: "Wrap rounded outlines around each letter and keep the center of the O open.",
        tip: "Make the W corners soft and puffy. Sharp zigzags will make the word feel less bubbly."
      },
      {
        name: "Ink the word",
        text: "Trace the bubble letters with a thick black marker, following the rounded outlines already on the page.",
        tip: "Pause around the O center so the hole stays clear after the outline gets thicker."
      },
      {
        name: "Pop the burst marks",
        text: "Add small comic burst marks around the word without touching the letter shapes.",
        tip: "Keep the bursts outside the word. They should make the WOW louder, not harder to read."
      },
      {
        name: "Fill the loud color",
        text: "Fill the W letters pink and the O orange, leave white shine gaps, and add a purple drop shadow behind the word.",
        tip: "Color inside the black outline first, then add the shadow so it tucks behind the letters."
      },
      {
        name: "Make the WOW shout",
        text: "Reinforce the existing outline and burst marks, deepen the marker fills, and clean up the shine gaps and drop shadow.",
        tip: "Do not add more words. One bold WOW with a few burst marks is easier to read.",
        image: true
      }
    ]
  },
  {
    slug: "whoopee-cushion-sticker",
    day: "057",
    date: "Wednesday, July 1",
    isoDate: "2026-07-01",
    subject: "a whoopee cushion sticker",
    headlineSubject: "a whoopee<br>cushion sticker",
    shortSubject: "a whoopee cushion",
    lessonTitle: "Let's doodle a whoopee cushion sticker",
    description: "Learn how to draw a whoopee cushion sticker with a squashed cushion body, side nozzle, multiple puff clouds, tongue-out goofy face, thick black outline, red marker fill, and white highlights.",
    intro: "Build one squashed cushion from the outside shape first, point the nozzle, add puff clouds and a tongue-out face, then finish it with bold red marker. Keep the joke visual and text-free so the shape does the work.",
    time: 15,
    difficulty: "Challenge",
    accent: "#e63832",
    finished: "whoopee-cushion-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a red whoopee cushion sticker with side nozzle, multiple pink puff clouds, tongue-out goofy face, pink sticker shadow, thick black outline, white highlights, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, red for the cushion, gray for the shadow, and the gel pen only for small shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Squash the cushion",
        text: "Draw a rounded flattened cushion body and a small nozzle guide on one side, keeping any inside guide lines pale enough to ignore later.",
        tip: "If you are drawing straight in marker, skip the inside guide marks and draw only the outside cushion shape."
      },
      {
        name: "Bump the soft edge",
        text: "Make the cushion edge a little lumpy and pinch the side nozzle into a short open tube.",
        tip: "Keep the bumps gentle. The cushion should look soft, not spiky."
      },
      {
        name: "Ink the prank shape",
        text: "Trace the cushion body and nozzle with a thick black marker outline, following the shapes already on the page.",
        tip: "Ink the existing shapes only. The outline should make the cushion bolder, not change its pose."
      },
      {
        name: "Add face and puffs",
        text: "Draw two wide eyes, a big open smile, a tongue, wrinkle folds, and two small puff clouds coming from the nozzle.",
        tip: "Keep the puff clouds separate from the face. The cushion should read as one clear shape with the joke happening off to the side."
      },
      {
        name: "Fill the cushion red",
        text: "Color the cushion and nozzle red, color the tongue and puff clouds pink, deepen the mouth, and leave a few highlight gaps.",
        tip: "Use short marker strokes that follow the cushion curve so the fill keeps a handmade texture."
      },
      {
        name: "Land the prank finish",
        text: "Retrace the existing outlines, deepen the red fill, and sharpen the tongue, puff clouds, folds, shadow, and highlights already on the page.",
        tip: "Stop before adding extra symbols. The cushion, face, tongue, and puff clouds are enough for the joke.",
        image: true
      }
    ]
  },
  {
    slug: "retro-arcade-joystick-sticker",
    day: "040",
    date: "Sunday, June 14",
    isoDate: "2026-06-14",
    subject: "a retro arcade joystick sticker",
    headlineSubject: "a retro arcade<br>joystick sticker",
    shortSubject: "a retro arcade joystick",
    lessonTitle: "Let's doodle a retro arcade joystick sticker",
    description: "Learn how to draw a retro arcade joystick sticker with a rounded base, joystick stem, red ball top, yellow buttons, cute face, star accent, thick black outline, teal marker fill, and gray shadow.",
    intro: "Build the controller base first, add the stick and buttons, then turn it into a bright arcade sticker with a tiny face, star, and marker color. Change the button colors if you want your own cabinet vibe.",
    time: 15,
    difficulty: "Challenge",
    accent: "#0f9fa4",
    finished: "retro-arcade-joystick-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a retro arcade joystick sticker with teal rounded base, red ball top, yellow buttons, cute face, star accent, thick black outline, gray shadow, white highlights, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, teal for the base, red for the joystick ball, yellow for the buttons, gray for the shadow, and the gel pen only for small shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Set the arcade base",
        text: "Draw a rounded rectangle base, then place a short joystick stem near one side.",
        tip: "Tilt the base just a little. That makes the sticker feel more playful than a flat diagram."
      },
      {
        name: "Add ball and buttons",
        text: "Add a round ball on top of the stem, then draw two button circles on the open side of the base.",
        tip: "Leave space between the buttons. Clear gaps make the controller readable after the thick outline goes on."
      },
      {
        name: "Ink the controls",
        text: "Trace the base, joystick, ball, and buttons with a thick black marker outline.",
        tip: "Follow the shapes you already placed. This pass should make the controller bolder, not rearrange it."
      },
      {
        name: "Give it a face",
        text: "Add two little eyes, a small smile, and one star accent on the base.",
        tip: "Keep the face low on the base so it does not compete with the joystick ball."
      },
      {
        name: "Fill the arcade colors",
        text: "Fill the base teal, the joystick ball red, and the buttons yellow, then add a gray sticker shadow and small highlight gaps.",
        tip: "Marker streaks are fine here. They make the controller feel hand-doodled instead of printed."
      },
      {
        name: "Power up the sticker",
        text: "Retrace the existing outlines, deepen the marker fills, and sharpen the face, star, shadow, and highlights already on the page.",
        tip: "Do not add a screen or logo at the end. The base, stick, buttons, and face are enough to sell the arcade idea.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-asteroid-doodle",
    day: "056",
    date: "Tuesday, June 30",
    isoDate: "2026-06-30",
    subject: "a cartoon asteroid doodle",
    headlineSubject: "a cartoon<br>asteroid<br>doodle",
    shortSubject: "an asteroid doodle",
    lessonTitle: "Let's doodle a cartoon asteroid",
    description: "Learn how to draw a cartoon asteroid doodle with a lumpy rock body, flame trail, crater spots, cute face, star puffs, thick black outline, and bright marker fills.",
    intro: "Build one lumpy space rock, trail it with comic flames, then add craters, a happy face, and bold marker color. The exact face, crater count, and flame shape are yours to play with.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f28b24",
    finished: "cartoon-asteroid-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a smiling cartoon asteroid with gray-brown cratered rock, orange and yellow flame trail, small star puffs, thick black outline, white highlights, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, gray-brown for the rock, yellow and orange for the flame, and the gel pen only for small shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Aim the asteroid",
        text: "Draw a tilted oval or bean shape for the asteroid body, then sketch simple flame guide lines behind it.",
        tip: "Set the angle first. A diagonal pose makes the asteroid feel like it is streaking across the page."
      },
      {
        name: "Bump out the rock",
        text: "Turn the oval into a lumpy rock body and wrap a rough flame trail around the guide lines.",
        tip: "Make the bumps uneven. A perfect potato shape will feel less like a space rock."
      },
      {
        name: "Ink the flight path",
        text: "Trace the asteroid and flame trail with a thick black outline, keeping the same diagonal shape.",
        tip: "Use one confident edge around the outside, then leave the inner flame lines a little lighter."
      },
      {
        name: "Add craters and a face",
        text: "Draw three crater spots, two eyes, a smiling mouth, and a few small star puffs around the asteroid.",
        tip: "Place the face on the front half of the rock so the flame still reads as the tail. Try a grin, wink, or surprised mouth if you want a different personality."
      },
      {
        name: "Fill the space colors",
        text: "Fill the rock gray-brown, color the flame yellow and orange, and leave small white gaps for shine.",
        tip: "Follow each shape with your marker strokes. Visible streaks make the doodle feel handmade."
      },
      {
        name: "Launch the final glow",
        text: "Retrace the existing outlines, deepen the rock and flame colors, and sharpen the highlights on the craters, eyes, and flame shapes you already drew.",
        tip: "Do not add extra planets or trails at the end. This last pass should make the asteroid brighter, not busier.",
        image: true
      }
    ]
  },
  {
    slug: "comic-chat-bubble-doodle",
    day: "041",
    date: "Monday, June 15",
    isoDate: "2026-06-15",
    subject: "a comic chat bubble doodle",
    headlineSubject: "a comic chat<br>bubble doodle",
    shortSubject: "a chat bubble doodle",
    lessonTitle: "Let's doodle a comic chat bubble",
    description: "Learn how to draw a comic chat bubble doodle with a rounded bubble, tail, notification heart, cute face, drop shadow, thick black outline, and teal marker fill.",
    intro: "Turn one rounded speech bubble into a bright marker sticker with a friendly face, tiny badge, chunky outline, and comic-style shadow. Use the heart idea, or swap in a star, dot, or lightning mark.",
    time: 15,
    difficulty: "Easy",
    accent: "#12aeb1",
    finished: "comic-chat-bubble-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a teal comic chat bubble with tail, cute face, heart notification badge, gray shadow, white highlights, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use teal for the bubble, pink for the heart, gray for the shadow, and the gel pen only for tiny shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Round the bubble",
        text: "Draw a wide rounded chat bubble with a little tail, then place a small circle badge on the upper corner.",
        tip: "Keep the corners soft and roomy. The doodle needs space for a face and color."
      },
      {
        name: "Ink the bubble edge",
        text: "Trace the bubble, tail, and badge with a thick black marker outline.",
        tip: "Turn the paper as you draw the corners. A confident outline is the main personality of this doodle."
      },
      {
        name: "Add face and heart",
        text: "Add two simple eyes, a small smile, and a heart inside the badge circle.",
        tip: "Leave a little breathing room around the face so the bubble still feels like one clean shape."
      },
      {
        name: "Drop in the shadow",
        text: "Add a gray offset shadow behind the lower and right edges of the bubble.",
        tip: "Keep the shadow tucked close to the outline. A small shadow reads more like a sticker."
      },
      {
        name: "Fill the message colors",
        text: "Fill the bubble with teal marker, color the heart pink, and add tiny white shine marks on the bubble and badge.",
        tip: "Color in short strokes that follow the bubble shape. Visible marker streaks keep it handmade."
      },
      {
        name: "Send the final pop",
        text: "Retrace the existing outline, smooth the teal and pink fills, and sharpen the face, heart, shadow, and shine marks already on the page.",
        tip: "Do not add extra icons at the end. If you want a different badge symbol, choose it earlier and then make that version bolder here.",
        image: true
      }
    ]
  },
  {
    slug: "smiling-envelope-sticker",
    day: "042",
    date: "Tuesday, June 16",
    isoDate: "2026-06-16",
    subject: "a smiling envelope sticker",
    headlineSubject: "a smiling<br>envelope<br>sticker",
    shortSubject: "an envelope sticker",
    lessonTitle: "Let's doodle a smiling envelope sticker",
    description: "Learn how to draw a smiling envelope sticker with rounded corners, folded flap lines, cute face, heart stamp, gray shadow, thick black outline, and yellow marker fill.",
    intro: "Start with one rounded rectangle, fold it into an envelope, then add a friendly face, stamp, sticker shadow, and warm marker color. The stamp and expression can change to fit your doodle.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f3b63c",
    finished: "smiling-envelope-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a smiling yellow envelope sticker with folded flap lines, heart stamp, cute face, gray shadow, white highlights, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use yellow for the envelope, coral or red for the heart stamp, gray for the shadow, and the gel pen only for small shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the envelope",
        text: "Draw a wide rounded rectangle for the envelope sticker body.",
        tip: "Round the corners more than a real envelope. Sticker shapes look friendlier when the edges are soft."
      },
      {
        name: "Fold the flap",
        text: "Add the diagonal flap lines, bring them to a soft point near the middle, and thicken the outer edge with black marker.",
        tip: "Let the flap point sit a little below center so the face has room under it."
      },
      {
        name: "Add face and stamp",
        text: "Draw two simple eyes, a small smile, and a tiny coral heart stamp in the upper corner.",
        tip: "Keep the stamp small. It should be a cute accent, not a second main subject."
      },
      {
        name: "Set the sticker shadow",
        text: "Add a gray offset shadow behind the lower and right edges of the envelope.",
        tip: "Follow the same rounded rectangle shape so the shadow feels attached to the sticker."
      },
      {
        name: "Fill the happy mail",
        text: "Fill the envelope with warm yellow marker and add small white shine marks on the existing envelope and stamp shapes.",
        tip: "Color around the eyes and smile carefully so the expression stays crisp."
      },
      {
        name: "Seal the sticker finish",
        text: "Retrace the existing outline, even the marker fill, and clarify the face, flap, heart stamp, shadow, and shine marks already in place.",
        tip: "Skip extra letters or postage marks. A simple face plus one small stamp shape is enough, whether yours is a heart, star, dot, or tiny flower.",
        image: true
      }
    ]
  },
  {
    slug: "comic-camera-flash-doodle",
    day: "055",
    date: "Monday, June 29",
    isoDate: "2026-06-29",
    subject: "a comic camera flash doodle",
    headlineSubject: "a comic camera<br>flash doodle",
    shortSubject: "a camera flash doodle",
    lessonTitle: "Let's doodle a camera flash",
    description: "Learn how to draw a comic camera flash doodle with a rounded camera body, big lens, starburst flash, cute face, strap, thick black outline, and bright marker fills.",
    intro: "Turn a simple camera shape into a cheerful marker doodle with one big lens, a pop of flash, and bold color that fits Camera Day.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#12aeb1",
    finished: "comic-camera-flash-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a cute teal comic camera with large lens, yellow flash burst, pink strap, face, buttons, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use black for the outline, teal and pink for the camera body and strap, yellow for the flash, and the gel pen only for tiny shine marks.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the camera body",
        text: "Draw a wide rounded rectangle for the camera, then add a small bump along the top edge.",
        tip: "Round the corners more than a real camera. A soft body shape makes the doodle friendlier."
      },
      {
        name: "Pop in the lens",
        text: "Place a big circle in the middle of the body, then add a smaller circle inside it for the lens ring.",
        tip: "Keep the lens large. It is the anchor that makes the camera read quickly."
      },
      {
        name: "Spark the flash",
        text: "Add a starburst flash shape from the upper corner, letting it overlap the camera body a little.",
        tip: "Use uneven points on the flash. A hand-drawn burst feels livelier than a perfect star."
      },
      {
        name: "Add face and buttons",
        text: "Draw two small eyes, a tiny smile, a shutter button, and a few simple top controls.",
        tip: "Leave clear space around the lens so the face does not crowd the main camera shape."
      },
      {
        name: "Fill the snapshot colors",
        text: "Add the side strap, then fill the body teal, the flash yellow, the strap pink, and the lens gray and black.",
        tip: "Color with short strokes that follow each shape. Visible marker texture helps the doodle feel handmade."
      },
      {
        name: "Snap the final shine",
        text: "Retrace the existing edges, deepen the marker fills, and add tiny highlights to the lens and flash shapes you already drew.",
        tip: "Do not add extra camera parts at the end. This pass should make the snapshot brighter, not busier.",
        image: true
      }
    ]
  },
  {
    slug: "cassette-tape-sticker",
    day: "054",
    date: "Sunday, June 28",
    isoDate: "2026-06-28",
    subject: "a cassette tape sticker doodle",
    headlineSubject: "a cassette<br>tape sticker",
    shortSubject: "a cassette tape sticker",
    lessonTitle: "Let's doodle a cassette tape sticker",
    description: "Learn how to draw a cassette tape sticker doodle with a rounded body, blank label window, tape reels, bottom stripe, screw dots, thick black outline, and bright marker fills.",
    intro: "Turn one rounded rectangle into a retro marker sticker with blank label space, two tape reels, and a chunky black outline.",
    time: 15,
    difficulty: "Challenge",
    accent: "#12aeb1",
    finished: "cassette-tape-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a retro cassette tape sticker with teal body, blank label window, tape reels, red bottom stripe, screw dots, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black marker", "Teal, pink, yellow, red, and gray markers", "White gel pen"],
    materialNote: "Keep the cassette label blank; the shape should read without tiny words.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Round the cassette body",
        text: "Draw a wide rounded rectangle for the cassette sticker body.",
        tip: "Soften the corners before you ink them. Rounded corners make the cassette feel sticker-like."
      },
      {
        name: "Frame the label window",
        text: "Add a blank rounded label window near the top of the cassette body.",
        tip: "Skip lettering. A clean blank label keeps the doodle readable at small size."
      },
      {
        name: "Place the tape reels",
        text: "Draw two even circles below the label, then connect the middle with simple tape-window shapes.",
        tip: "Keep the reels level with each other. The cassette looks tidier when the circles share one centerline."
      },
      {
        name: "Add stripe and screws",
        text: "Add the bottom stripe, tiny screw dots in the corners, and a few small cassette details.",
        tip: "Use dots and short dashes only. This is a doodle, not a real cassette diagram."
      },
      {
        name: "Fill the retro color",
        text: "Thicken the black outline, fill the body teal, color the bottom stripe red, and add yellow, pink, and gray accents.",
        tip: "Let marker streaks show inside the big teal body. They make the sticker feel hand colored."
      },
      {
        name: "Tune up the sticker",
        text: "Retrace the existing cassette, reel, window, and stripe edges, then deepen the marker fills and add tiny highlights only to shapes you already drew.",
        tip: "Do not add words at the end. The blank label is part of the simple retro look.",
        image: true
      }
    ]
  },
  {
    slug: "skateboard-sticker-doodle",
    day: "053",
    date: "Saturday, June 27",
    isoDate: "2026-06-27",
    subject: "a skateboard sticker doodle",
    headlineSubject: "skateboard<br>sticker",
    shortSubject: "a skateboard sticker",
    lessonTitle: "Let's doodle a skateboard sticker",
    description: "Learn how to draw a skateboard sticker doodle with a rounded deck, trucks, wheels, cute face, star sticker, diagonal stripes, thick black outline, and bright marker fills.",
    intro: "Turn one rounded deck into a cheerful sticker-style skateboard with bold marker edges, simple wheels, and a tiny face.",
    time: 15,
    difficulty: "Challenge",
    accent: "#16aeb2",
    finished: "skateboard-sticker-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a cute teal skateboard sticker with wheels, trucks, face, yellow star, red stripes, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black marker", "Teal, yellow, red, and gray markers", "White gel pen"],
    materialNote: "Use scrap paper underneath; the teal fill looks best when a little marker streaking stays visible.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the deck",
        text: "Draw a long rounded skateboard deck at a slight angle, like a stretched capsule.",
        tip: "Round both ends generously. That soft sticker shape is easier to outline with marker."
      },
      {
        name: "Add trucks and wheels",
        text: "Place one truck bar near each end, then add two small wheels on each bar.",
        tip: "Keep the wheels simple circles or short cylinders. They only need to read clearly at small size."
      },
      {
        name: "Give it a face",
        text: "Add two oval eyes and a small curved smile in the open middle of the deck.",
        tip: "Center the face between the trucks so it does not fight with the wheels."
      },
      {
        name: "Place the stickers",
        text: "Draw one star near the top and two diagonal stripe bands across the lower half of the deck.",
        tip: "Let the stripes follow the deck angle. Parallel bands feel cleaner than random slashes."
      },
      {
        name: "Fill the marker color",
        text: "Thicken the black outline, fill the deck teal, color the star yellow, the stripes red, and the wheels and trucks gray.",
        tip: "Color around the face slowly so the expression stays crisp."
      },
      {
        name: "Add sticker shine",
        text: "Trace the deck and wheel edges one last time, even out the teal, red, yellow, and gray fills, and add tiny highlights only to shapes you already drew.",
        tip: "Keep the shine small. A few crisp marks make the skateboard feel like a sticker without adding new decorations.",
        image: true
      }
    ]
  },
  {
    slug: "cartoon-coconut-drink",
    day: "052",
    date: "Friday, June 26",
    isoDate: "2026-06-26",
    subject: "a cartoon coconut drink doodle",
    headlineSubject: "a cartoon<br>coconut<br>drink",
    shortSubject: "a cartoon coconut drink",
    lessonTitle: "Let's doodle a coconut drink",
    description: "Learn how to draw a cartoon coconut drink doodle with a round coconut body, top opening, cute face, bendy straw, tiny umbrella, thick black outline, and bright marker fills.",
    intro: "Turn a round coconut into a cheerful tropical marker doodle with one face, one straw, and a small umbrella that stays easy to build.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#1aa6aa",
    finished: "cartoon-coconut-drink-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a cartoon coconut drink with brown coconut body, smiling face, striped teal straw, tiny colorful umbrella, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black marker", "Brown, teal, pink, yellow, and green markers"],
    materialNote: "Use scrap paper underneath; the brown fill looks best when a little marker streaking stays visible.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Start the coconut",
        text: "Draw a big round coconut body with a slightly flattened base so it can sit firmly on the page.",
        tip: "Keep the shape simple. The face, straw, and umbrella will bring the personality later."
      },
      {
        name: "Cut the top opening",
        text: "Add a wide oval near the top and thicken its lower edge to make the dark drink rim.",
        tip: "Place the oval inside the coconut, not on the outside edge. That keeps the top from looking like a hat."
      },
      {
        name: "Add the face",
        text: "Draw two simple eyes and a small curved smile on the front of the coconut.",
        tip: "Leave room above the face for the straw. A low face makes the coconut look rounder."
      },
      {
        name: "Add straw and umbrella",
        text: "Draw a striped bendy straw leaning out of the top opening, then tuck a tiny triangle umbrella behind it.",
        tip: "Let the umbrella overlap the rim a little. That overlap makes the drink pieces feel connected."
      },
      {
        name: "Fill the marker color",
        text: "Fill the coconut brown, color the straw stripes teal, and add bright pink, yellow, and green sections to the umbrella.",
        tip: "Color around the face slowly. Clean white eye highlights make the marker doodle feel crisp."
      },
      {
        name: "Brighten the vacation colors",
        text: "Retrace the coconut rim, straw, umbrella, and face, then deepen the brown and bright marker fills only inside the shapes you already drew.",
        tip: "Stop before adding extra fruit or beach props. The tiny umbrella already gives the drink its tropical personality.",
        image: true
      }
    ]
  },
  {
    slug: "smiling-pizza-slice-doodle",
    day: "051",
    date: "Thursday, June 25",
    isoDate: "2026-06-25",
    subject: "a smiling pizza slice doodle",
    headlineSubject: "a smiling<br>pizza slice",
    shortSubject: "a smiling pizza slice",
    lessonTitle: "Let's doodle a pizza slice",
    description: "Learn how to draw a smiling pizza slice doodle with a bold black marker outline, puffy crust, cute face, pepperoni circles, cheese stretch, and bright marker fills.",
    intro: "Turn one simple triangle into a cheerful marker doodle with thick outlines, saturated color, and a face that stays easy to draw. Toppings are a chance to make the slice your own.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f6b72f",
    finished: "smiling-pizza-slice-doodle-finished-v2.jpg",
    finishedAlt: "Bold marker doodle of a smiling pizza slice with yellow cheese, orange crust, red pepperoni, thick black outline, and a small cheese stretch",
    materials: ["Drawing paper", "Black marker", "Yellow, orange, and red markers"],
    materialNote: "Use scrap paper underneath; the yellow fill looks better when you let marker streaks show.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Start the slice shape",
        text: "Draw a wide triangle that points down. Round the lower point slightly so the slice feels soft instead of sharp.",
        tip: "Make the top edge wider than you think. The crust needs room to sit on it."
      },
      {
        name: "Round the crust and drip",
        text: "Add a puffy band across the top of the triangle, then sketch one small cheese stretch hanging from the lower edge.",
        tip: "Put the drip in before the marker outline. Later steps should only strengthen shapes you already planned."
      },
      {
        name: "Thicken the outline",
        text: "Trace the triangle sides, lower point, cheese stretch, and crust with a bold black marker line.",
        tip: "Move slowly around the crust bumps and drip. The handmade wobble is good, but every dark line should follow an existing contour."
      },
      {
        name: "Add the face and toppings",
        text: "Draw two simple eyes, a small smile, and a few round pepperoni circles around the face.",
        tip: "Leave breathing room around the eyes. If a pepperoni touches the face, the expression gets harder to read."
      },
      {
        name: "Fill the marker color",
        text: "Fill the cheese and cheese stretch yellow, color the crust orange-brown, and fill the pepperoni red.",
        tip: "Color with short strokes in one direction. The streaks make the doodle feel marker-made."
      },
      {
        name: "Crisp the slice edges",
        text: "Retrace the crust, drip, face, and pepperoni edges, then deepen the yellow, orange, and red marker fills you already placed.",
        tip: "Skip brand-new toppings in the final pass. Choose your pepperoni, mushroom, or veggie shapes earlier, then use this step to make that recipe warmer and cleaner.",
        image: true
      }
    ]
  },
  {
    slug: "hot-rod-marker-flames",
    day: "050",
    date: "Wednesday, June 24",
    isoDate: "2026-06-24",
    subject: "hot rod marker flames",
    headlineSubject: "hot rod<br>marker flames",
    shortSubject: "hot rod marker flames",
    lessonTitle: "Let's doodle flames",
    description: "Learn how to draw hot rod-style marker flames with bold black outlines, orange fill, yellow inner flames, red edge accents, and handmade marker texture.",
    intro: "Try a bolder doodlea.day mode: black felt-tip outlines, bright marker fill, and a simple flame shape that feels more comic panel than pencil sketch.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f05a28",
    finished: "hot-rod-marker-flames-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of hot rod-style flames with black outline, orange fill, yellow inner flames, and red edge accents",
    materials: ["Drawing paper", "Black marker", "Orange and yellow markers", "Optional red marker"],
    materialNote: "Use scrap paper underneath; marker can bleed through.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Sweep the flame paths",
        text: "Draw a low curved baseline, then pull three tall swooping paths upward like stretched S-curves.",
        tip: "Let the middle path be tallest. The side paths can lean outward to make the shape feel fast."
      },
      {
        name: "Connect the outside shape",
        text: "Use the guide paths to make one connected flame outline with pointed tips and rounded dips between them.",
        tip: "Keep the valleys round. Sharp valleys make the flames look thorny instead of hot rod-style."
      },
      {
        name: "Thicken the outline",
        text: "Trace the outside shape with a bold black marker, pressing slowly around the curves and points.",
        tip: "A slightly uneven marker edge is fine. Aim for energy, not perfect symmetry."
      },
      {
        name: "Add inner flames",
        text: "Draw two smaller flame tongues inside the big shape, letting them rise from the baseline and curve with the outer flames.",
        tip: "Leave enough orange space around the inner flames so the yellow fill will stand out."
      },
      {
        name: "Fill with marker color",
        text: "Fill the outer flame with orange, color the inner shapes yellow, and add a few red accents along the outside edges.",
        tip: "Color in short strokes and let a few streaks show. Marker texture makes the doodle feel handmade."
      },
      {
        name: "Turn up the heat",
        text: "Retrace the flame tips and valleys, deepen the orange and yellow fills, and sharpen the red accents you already placed.",
        tip: "No new flame tongues here. The heat comes from stronger edges and hotter color, not more shapes.",
        image: true
      }
    ]
  },
  {
    slug: "firework-burst-doodle",
    day: "049",
    date: "Tuesday, June 23",
    isoDate: "2026-06-23",
    subject: "a firework burst doodle",
    headlineSubject: "a firework<br>burst",
    shortSubject: "a firework burst",
    lessonTitle: "Let's doodle a firework burst",
    description: "Learn how to draw a firework burst doodle with a bright center, bold black burst shapes, red and blue marker fills, small sparks, and comic-style energy.",
    intro: "Build a patriotic firework from one center dot and repeated burst shapes, then make it pop with thick outlines and bright marker color.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#d94234",
    finished: "firework-burst-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a red and blue firework burst with thick black outlines, yellow center, and small colorful sparks",
    materials: ["Drawing paper", "Black marker", "Red, blue, and yellow markers", "White gel pen"],
    materialNote: "Use scrap paper underneath; the repeated burst shapes are easier if you rotate the page.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the burst guides",
        text: "Draw a small center circle, then place light spoke guides around it like a simple starburst.",
        tip: "Leave gaps between the spokes. Those gaps will keep the colored bursts from touching each other."
      },
      {
        name: "Shape the star tips",
        text: "Turn each guide into a long rounded diamond or kite shape, alternating tall and short bursts.",
        tip: "Vary the lengths a little. A perfect clock shape can look stiff."
      },
      {
        name: "Thicken the burst outline",
        text: "Trace the center circle and every burst shape with a confident black marker line.",
        tip: "Slow down at the points. Rounded tips are friendlier and easier to color than sharp spikes."
      },
      {
        name: "Add little sparks",
        text: "Scatter small dots and short dash marks around the outside of the burst.",
        tip: "Keep the sparks away from the main shapes so the firework still has a clean silhouette."
      },
      {
        name: "Fill the firework color",
        text: "Color the center yellow, then alternate red and blue marker fill through the burst shapes and tiny sparks.",
        tip: "Let marker streaks show inside each burst. The texture makes the doodle feel handmade."
      },
      {
        name: "Make the burst sparkle",
        text: "Strengthen the burst outlines, brighten the red, blue, and yellow fills, and add small white highlight marks inside the existing shapes.",
        tip: "Do not add new burst arms at the end. This pass should only make the shapes you already drew brighter.",
        image: true
      }
    ]
  },
  {
    slug: "trophy-cup-sticker",
    day: "048",
    date: "Monday, June 22",
    isoDate: "2026-06-22",
    subject: "a trophy cup sticker",
    headlineSubject: "a trophy cup",
    shortSubject: "a trophy cup",
    lessonTitle: "Let's doodle a trophy cup",
    description: "Learn how to draw a trophy cup sticker with a rounded cup, side handles, thick black outline, gold marker fill, orange shadow, shine marks, and small confetti dots.",
    intro: "Use one big cup shape and two loop handles to make a celebratory marker doodle that feels like a sticker.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#f2b12d",
    finished: "trophy-cup-sticker-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a gold trophy cup sticker with black outline, orange shadow, shine marks, and confetti dots",
    materials: ["Drawing paper", "Black marker", "Yellow and orange markers"],
    materialNote: "Use a broad yellow marker for the cup and a narrower black marker for tightening the outline.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Block the trophy",
        text: "Draw a wide oval rim, curve the cup sides inward, then add a short stem and rectangular base underneath.",
        tip: "Keep the cup wider than the base. That top-heavy shape is what reads as a trophy."
      },
      {
        name: "Add the handles",
        text: "Draw one loop handle on each side, attaching them near the rim and the lower cup.",
        tip: "Make the handles almost mirror each other, but do not worry about perfect symmetry."
      },
      {
        name: "Thicken the trophy outline",
        text: "Trace the rim, cup, handles, stem, and base with a bold black marker line.",
        tip: "Use the thick outline to simplify any wobbly construction lines."
      },
      {
        name: "Add shine and confetti",
        text: "Draw one white shine shape on the cup and scatter a few small confetti dots around the trophy.",
        tip: "Keep the shine on one side so the cup still feels rounded."
      },
      {
        name: "Fill the gold marker",
        text: "Color the trophy yellow, then add orange marker along one side and across the base for shadow.",
        tip: "Leave a few marker streaks and the shine shape uncolored. That keeps the cup bright."
      },
      {
        name: "Polish the trophy shine",
        text: "Tighten the cup, handle, and base outlines, deepen the gold and orange marker fills, and keep the shine shape clean.",
        tip: "Leave the confetti count alone. The trophy should feel polished, not crowded.",
        image: true
      }
    ]
  },
  {
    slug: "goofy-monster-face",
    day: "045",
    date: "Friday, June 19",
    isoDate: "2026-06-19",
    subject: "a goofy monster face",
    headlineSubject: "a goofy<br>monster face",
    shortSubject: "a goofy monster face",
    lessonTitle: "Let's doodle a goofy monster face",
    description: "Learn how to draw a goofy monster face with a round head, little horns, uneven eyes, toothy grin, cheek spots, thick black outline, and bright marker fills.",
    intro: "Start with one friendly blob shape, then add horns, mismatched eyes, and a big toothy grin before the marker color goes in. Monster faces are especially good for playful detours.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#76c943",
    finished: "goofy-monster-face-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a goofy green monster face with purple horns, uneven eyes, toothy grin, yellow cheek spots, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black marker", "Green, purple, yellow, and gray markers", "White gel pen"],
    materialNote: "Use scrap paper underneath; bright green marker often needs a second light pass.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Start the head",
        text: "Draw a round blobby head shape with a slightly flat bottom so the monster feels friendly.",
        tip: "Keep the outline simple. The expression will make it goofy."
      },
      {
        name: "Add the horns",
        text: "Place two small rounded horns on top of the head and add a couple of curved bands inside them.",
        tip: "Make the horns short and chunky. Long sharp horns will make the face feel scarier."
      },
      {
        name: "Make the eyes uneven",
        text: "Draw one large eye and one smaller eye, then fill the pupils with black marker.",
        tip: "The uneven sizes are the joke. Do not try to make them perfectly symmetrical."
      },
      {
        name: "Draw the toothy grin",
        text: "Add a wide curved mouth and break the smile into a few simple square teeth.",
        tip: "Leave white paper inside the teeth. Clean tooth shapes help the grin read fast."
      },
      {
        name: "Add spots and color",
        text: "Add round cheek spots, thicken the black outline, fill the head green, color the horns purple, and make the spots yellow.",
        tip: "Color in one direction where you can. Visible marker streaks are part of the Doodlea look."
      },
      {
        name: "Wake up the expression",
        text: "Thicken the head, horn, eye, and grin lines, deepen the green and purple fills, and add tiny highlights to the eyes and teeth.",
        tip: "Do not add a body or background in the final pass. Change the horns, teeth, or colors if you like, but keep the finish focused on the face.",
        image: true
      }
    ]
  },
  {
    slug: "rainbow-lightning-bolt-badge",
    day: "043",
    date: "Wednesday, June 17",
    isoDate: "2026-06-17",
    subject: "a rainbow lightning bolt badge",
    headlineSubject: "a rainbow lightning<br>bolt badge",
    shortSubject: "a lightning bolt badge",
    lessonTitle: "Let's doodle a lightning bolt badge",
    description: "Learn how to draw a rainbow lightning bolt badge with a rounded sticker shape, central bolt, rainbow bands, accent dots, thick black outline, and bright marker fills.",
    intro: "Build a bold badge from one rounded square, then add a lightning bolt and rainbow bands for a fast marker doodle with sticker energy.",
    time: 15,
    difficulty: "Easy",
    accent: "#f6b72f",
    finished: "rainbow-lightning-bolt-badge-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a rounded blue badge with a yellow lightning bolt, red orange and green rainbow bands, accent dots, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black and colored markers", "White gel pen"],
    materialNote: "Use blue for the badge, yellow for the bolt, warm and green marker bands for the rainbow, and the gel pen only for the final tiny highlights.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the badge shape",
        text: "Draw a rounded square badge, like a soft sticker tile.",
        tip: "Round every corner before you darken the outline. A badge should feel sturdy but not stiff."
      },
      {
        name: "Zap in the bolt",
        text: "Add one angular lightning bolt down the middle of the badge.",
        tip: "Make the bolt wide enough to color later. Tiny bolt points disappear once marker outlines get thick."
      },
      {
        name: "Color the rainbow",
        text: "Curve three rainbow bands behind the bolt, then fill them red, orange, and green.",
        tip: "Let the bands tuck behind the bolt. That overlap keeps the badge from looking flat."
      },
      {
        name: "Dot the badge",
        text: "Add small accent dots in the open corners around the bolt and rainbow.",
        tip: "Keep the dots away from the bolt edges so the main shape stays bold."
      },
      {
        name: "Fill the badge color",
        text: "Fill the bolt yellow, the badge field blue, and the dots with small bright marker colors.",
        tip: "Color around the rainbow edges slowly. Clean color boundaries make the sticker shape pop."
      },
      {
        name: "Charge up the badge",
        text: "Retrace the existing outlines, deepen the blue, yellow, and rainbow fills, and add tiny highlights only to shapes you already drew.",
        tip: "Keep the finish punchy but simple. Extra symbols would fight the bolt and rainbow.",
        image: true
      }
    ]
  },
  {
    slug: "smiling-cloud-doodle",
    day: "044",
    date: "Thursday, June 18",
    isoDate: "2026-06-18",
    subject: "a smiling cloud doodle",
    headlineSubject: "a smiling<br>cloud",
    shortSubject: "a smiling cloud",
    lessonTitle: "Let's doodle a smiling cloud",
    description: "Learn how to draw a smiling cloud doodle with puffy bumps, a cute face, cheek circles, three raindrops, a tiny sun peek, thick black outline, and bright marker fills.",
    intro: "Mix rainy and sunny shapes in one cheerful marker doodle, using a puffy cloud as the anchor for every detail.",
    time: 15,
    difficulty: "Easy",
    accent: "#31a6df",
    finished: "smiling-cloud-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a smiling blue cloud with pink cheeks, three blue raindrops, a tiny yellow sun peeking out, thick black outline, and marker texture",
    materials: ["Drawing paper", "Black marker", "Blue, yellow, pink, and darker-blue markers", "White gel pen"],
    materialNote: "Use scrap paper underneath; the blue fill can stay a little streaky and handmade.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Draw the cloud bumps",
        text: "Draw a puffy cloud outline with a row of rounded bumps and a flatter bottom edge.",
        tip: "Vary the bump sizes a little. The cloud looks friendlier when it is not perfectly symmetrical."
      },
      {
        name: "Add the smile",
        text: "Place two simple eyes, a curved smile, and two tiny cheek circles on the cloud front.",
        tip: "Keep the face low enough that the top bumps still read as the main cloud shape."
      },
      {
        name: "Hang the raindrops",
        text: "Add three rounded raindrops under the cloud, spacing them evenly across the bottom.",
        tip: "Make the middle drop a touch lower to keep the row from feeling stiff."
      },
      {
        name: "Peek in the sun",
        text: "Tuck a tiny half sun behind the upper-right cloud edge and add a few short rays.",
        tip: "Hide part of the sun behind the cloud. That overlap makes the two weather shapes belong together."
      },
      {
        name: "Fill the weather colors",
        text: "Thicken the black outline, fill the cloud blue, the sun yellow, the cheeks pink, and the drops a darker blue.",
        tip: "Color around the eyes and smile slowly so the expression stays crisp."
      },
      {
        name: "Freshen the forecast",
        text: "Retrace the existing cloud, face, drops, and sun, deepen the marker fills, and add tiny highlights only to shapes you already drew.",
        tip: "Stop before adding extra lightning or stars. The three drops and little sun already carry the idea.",
        image: true
      }
    ]
  },
  {
    slug: "watermelon-wedge-doodle",
    day: "046",
    date: "Saturday, June 20",
    isoDate: "2026-06-20",
    subject: "a watermelon wedge doodle",
    headlineSubject: "a watermelon<br>wedge",
    shortSubject: "a watermelon wedge",
    lessonTitle: "Let's doodle a watermelon wedge",
    description: "Learn how to draw a watermelon wedge doodle with a wide triangle slice, curved rind bands, tiny smiling face, black seed drops, thick black outline, and red-green marker fills.",
    intro: "Use one triangle and one curved rind to make a bright summer marker doodle with a tiny face and bold seed shapes.",
    time: 15,
    difficulty: "Easy",
    accent: "#ef3f3c",
    finished: "watermelon-wedge-doodle-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a smiling watermelon wedge with red fruit, green rind bands, black seed drops, thick black outline, and visible marker texture",
    materials: ["Drawing paper", "Black marker", "Red, light green, and dark green markers"],
    materialNote: "Use scrap paper underneath; broad red marker fill can bleed through thin paper.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Start the wedge",
        text: "Draw a wide triangle with a curved bottom edge, like a big slice sitting upright.",
        tip: "Make the bottom curve gentle. A too-flat edge will look like a road sign instead of fruit."
      },
      {
        name: "Add the rind",
        text: "Draw two curved bands along the bottom edge to separate the fruit, light rind, and dark outer rind.",
        tip: "Echo the same curve three times. Matching bands make the wedge feel solid."
      },
      {
        name: "Draw the face",
        text: "Add two dot eyes and a small curved smile in the red fruit area.",
        tip: "Keep the face below the middle so there is still room for seeds above it."
      },
      {
        name: "Place the seeds",
        text: "Scatter small teardrop seed shapes around the face, with a few high and a few low.",
        tip: "Leave gaps between seeds. Crowding them together can hide the smile."
      },
      {
        name: "Fill the marker color",
        text: "Fill the fruit red, color the upper rind light green, and fill the outer rind dark green.",
        tip: "Use long strokes that follow the triangle. Visible marker texture is part of the charm."
      },
      {
        name: "Give it sticker edges",
        text: "Thicken the wedge outline, seeds, face, and rind bands, then smooth the red and green fills without adding new seeds or props.",
        tip: "Let the final outline be thick and confident. That is what makes the slice read as a sticker-like doodle.",
        image: true
      }
    ]
  },
  {
    slug: "silly-robot-head",
    day: "047",
    date: "Sunday, June 21",
    isoDate: "2026-06-21",
    subject: "a silly robot head",
    headlineSubject: "a silly<br>robot head",
    shortSubject: "a silly robot head",
    lessonTitle: "Let's doodle a robot head",
    description: "Learn how to draw a silly robot head with a rounded blue face, spring antenna, side bolts, mismatched eyes, toothy grin, bottom button panel, and bold marker color.",
    intro: "Build a goofy robot from one rounded rectangle, then add mismatched eyes, a big grin, an antenna, and saturated marker color.",
    time: 15,
    difficulty: "Intermediate",
    accent: "#1697c8",
    finished: "silly-robot-head-finished-v1.jpg",
    finishedAlt: "Bold marker doodle of a silly blue robot head with mismatched eyes, toothy grin, spring antenna, yellow side bolts, and red buttons",
    materials: ["Drawing paper", "Black marker", "Blue, yellow, and red markers", "White gel pen"],
    materialNote: "Use scrap paper underneath; the blue fill looks best when marker streaks stay visible.",
    tipLabel: "Doodle tip",
    steps: [
      {
        name: "Start the head shape",
        text: "Draw a wide rounded rectangle for the robot head, then add a light center guide down the middle.",
        tip: "Round the corners generously. A boxy shape with soft corners feels friendlier than a perfect square."
      },
      {
        name: "Add antenna and bolts",
        text: "Place a zigzag spring antenna on top with a circle at the end, then add short bolt shapes on both sides.",
        tip: "Keep the side bolts level with each other. That little alignment makes the silly face easier to read."
      },
      {
        name: "Build the robot face",
        text: "Draw one big round eye, one square eye, small pupils, and a wide curved smile with simple tooth divisions.",
        tip: "Let the eyes mismatch on purpose. The contrast is what gives this robot its personality."
      },
      {
        name: "Add the button panel",
        text: "Attach a small rectangle under the head, then draw three round buttons across it.",
        tip: "Keep the panel narrower than the head so it reads like a small control strip, not a second face."
      },
      {
        name: "Fill the robot color",
        text: "Fill the head and panel blue, color the antenna and side bolts yellow, and make the three buttons red.",
        tip: "Color around the eyes and teeth carefully. Leaving those areas white keeps the expression crisp."
      },
      {
        name: "Bolt down the finish",
        text: "Retrace the head, antenna, bolts, grin, and button panel, deepen the marker fills, and add small white highlights to the head and antenna ball.",
        tip: "Do not add new parts at the end. The final pass should make the robot bolder, not busier.",
        image: true
      }
    ]
  }
];

const archiveLessons = [...lessons]
  .sort((first, second) => new Date(second.isoDate) - new Date(first.isoDate));
const latestLesson = archiveLessons[0];

const relatedCards = (currentSlug) => lessons
  .filter(({ slug }) => slug !== currentSlug)
  .slice(0, 3)
  .map((lesson) => `
    <a class="sketch-card" href="${lesson.slug}.html">
      <div class="card-art"><img src="../assets/${webpName(lesson.finished)}" alt="${lesson.finishedAlt}" width="1254" height="1254" loading="lazy"></div>
      <p>${lesson.time} min · ${lesson.difficulty}</p>
      <h3>How to draw ${lesson.shortSubject}</h3>
    </a>`)
  .join("");

// Previous/next daily-lesson links (by publish date) for crawl depth and
// session length. archiveLessons is newest-first, so index-1 is the newer
// lesson and index+1 is the older one.
const lessonPagination = (lesson) => {
  const index = archiveLessons.findIndex(({ slug }) => slug === lesson.slug);
  if (index === -1) return "";
  const newer = index > 0 ? archiveLessons[index - 1] : null;
  const older = index < archiveLessons.length - 1 ? archiveLessons[index + 1] : null;
  if (!newer && !older) return "";
  const link = (item, rel, label) => (item
    ? `<a class="pagination-link pagination-${rel}" rel="${rel}" href="${item.slug}.html">
          <span class="pagination-label">${label}</span>
          <span class="pagination-title">${rel === "prev" ? '<span aria-hidden="true">&larr;</span> ' : ""}How to draw ${escapeHtml(item.shortSubject)}${rel === "next" ? ' <span aria-hidden="true">&rarr;</span>' : ""}</span>
        </a>`
    : '<span class="pagination-link pagination-empty" aria-hidden="true"></span>');
  return `
    <nav class="lesson-pagination" aria-label="Nearby daily doodles">
        ${link(older, "prev", "Previous doodle")}
        ${link(newer, "next", "Next doodle")}
    </nav>`;
};

const materialIcon = (material) => {
  const normalized = material.toLowerCase();
  if (normalized.includes("gel pen")) return "gel-pen-icon";
  if (normalized.includes("paper")) return "paper-icon";
  if (normalized.includes("colored") || normalized.includes("markers")) return "markers-icon";
  if (normalized.includes("black marker")) return "marker-icon";
  if (normalized.includes("marker")) return "markers-icon";
  return "marker-icon";
};
const materialDetail = (material) => {
  const normalized = material.toLowerCase();
  if (normalized.includes("paper")) return "Smooth paper helps marker lines";
  if (normalized.includes("black and colored")) return "Outlines plus bright fills";
  if (normalized.includes("black marker")) return "Bold outlines and small details";
  if (normalized.includes("gel pen")) return "Tiny shine marks when needed";
  if (normalized.includes("red marker")) return "For hot edge accents";
  if (normalized.includes("marker")) return "Use the listed fill colors";
  return "Whatever you already have";
};
const titleCase = (value) => value.replace(/\b\w/g, (character) => character.toUpperCase()).replace(/\'S\b/g, "\'s");
const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");
const headlineLines = (value, slug) => {
  const manualLines = String(value)
    .split(/<br\s*\/?>/i)
    .map((line) => line.trim())
    .filter(Boolean);

  if (!manualLines.length) {
    throw new Error(`${slug}: headlineSubject cannot be empty.`);
  }

  const strandedLine = manualLines.find((line) =>
    line.length === 1 || /^(?:a|an|the)$/i.test(line));
  if (strandedLine) {
    throw new Error(`${slug}: headlineSubject strands "${strandedLine}" on its own line; keep articles with their noun phrase.`);
  }

  const compactLength = manualLines.join(" ").replace(/\s+/g, "").length;
  return compactLength <= 12 ? [manualLines.join(" ")] : manualLines;
};
const headlineHtml = (value, slug) => headlineLines(value, slug)
  .map((line, lineIndex, lines) => {
    const words = line.trim().split(/\s+/).filter(Boolean);
    const letterCount = words.join("").length;
    const sizeClass = letterCount >= 14 ? " headline-line-compact" : letterCount >= 11 ? " headline-line-tight" : "";
    const wordHtml = words
      .map((word, wordIndex) => {
        const isUnderlineWord = lineIndex === lines.length - 1 && wordIndex === words.length - 1;
        return `<span class="headline-word${isUnderlineWord ? " headline-underline" : ""}">${escapeHtml(word)}</span>`;
      })
      .join(" ");
    return `<span class="headline-line${sizeClass}">${wordHtml}</span>`;
  })
  .join(" ");
const escapeXml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");
const lessonUrl = (lesson) => `${siteUrl}/tutorials/${lesson.slug}.html`;
const lessonImageUrl = (lesson) => `${siteUrl}/assets/${lesson.finished}`;
// Pages serve WebP derivatives (built by scripts/build-image-derivatives.py);
// the JPGs stay in assets/ as the reviewed masters and feed og/RSS/social cards.
const webpName = (file) => file.replace(/\.jpe?g$/i, ".webp");
// 1200x630 landscape Open Graph card, built by scripts/make-social-cards.py.
const socialCardUrl = (lesson) => `${siteUrl}/assets/social/${lesson.slug}-og.jpg`;
// Raster step frames follow the step's 1-based position in lesson.steps.
const stepImageUrls = (lesson) => lesson.steps
  .map((step, index) => (step.svg || step.image
    ? null
    : `${siteUrl}/assets/${lesson.slug}-step-${index + 1}.webp`))
  .filter(Boolean);
const rssPubDate = (isoDate) => new Date(`${isoDate}T12:00:00-07:00`).toUTCString();

const orgNode = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/assets/site-icon.png`
};
const siteNode = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: `${siteUrl}/`,
  description: "Daily marker doodle lessons that build drawing confidence through small, playful art practice.",
  publisher: { "@id": `${siteUrl}/#organization` }
};

const page = (lesson) => {
  const titleSubject = titleCase(lesson.shortSubject.replace(/^a /, ""));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      orgNode,
      siteNode,
      {
        "@type": "HowTo",
        "@id": `${lessonUrl(lesson)}#howto`,
        name: `How to Draw ${titleSubject}`,
        description: lesson.description,
        image: [`${siteUrl}/assets/${lesson.finished}`, socialCardUrl(lesson)],
        datePublished: lesson.isoDate,
        dateModified: lesson.updated || lesson.isoDate,
        author: { "@id": `${siteUrl}/#organization` },
        publisher: { "@id": `${siteUrl}/#organization` },
        totalTime: `PT${lesson.time}M`,
        supply: lesson.materials.map((name) => ({ "@type": "HowToSupply", name })),
        step: lesson.steps.map(({ name, text }) => ({ "@type": "HowToStep", name, text }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Doodle library", item: `${siteUrl}/library.html` },
          { "@type": "ListItem", position: 3, name: `How to draw ${lesson.subject}`, item: lessonUrl(lesson) }
        ]
      }
    ]
  };

  const steps = lesson.steps.map((step, index) => `
          <li class="step-card${step.image ? " final-step" : ""}">
            <button class="step-check" type="button" aria-label="Mark step ${index + 1} complete"><span></span></button>
            <div class="step-number">${String(index + 1).padStart(2, "0")}</div>
            <div class="step-art${step.image ? " finished-mini" : ""}">
              ${step.image
                ? `<img src="../assets/${webpName(lesson.finished)}" alt="${lesson.finishedAlt}" width="1254" height="1254" loading="lazy">`
                : `<img src="../assets/${lesson.slug}-step-${index + 1}.webp" alt="${step.name} stage for how to draw ${lesson.shortSubject}" width="627" height="627" loading="lazy">`}
            </div>
            <div class="step-copy">
              <h3>${step.name}</h3>
              <p>${step.text}</p>
              <p class="artist-tip"><strong>${lesson.tipLabel ?? "Doodle tip"}:</strong> ${step.tip}</p>
            </div>
          </li>`).join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>How to Draw ${titleSubject} Step by Step | ${siteName}</title>
  <meta name="description" content="${lesson.description}">
  <link rel="canonical" href="${lessonUrl(lesson)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="How to Draw ${titleSubject}, Step by Step">
  <meta property="og:description" content="${lesson.description}">
  <meta property="og:url" content="${lessonUrl(lesson)}">
  <meta property="og:image" content="${socialCardUrl(lesson)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${lesson.finishedAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="${lesson.accent}">
${iconLinks}
  <link rel="alternate" type="application/rss+xml" title="${siteName} daily doodle feed" href="${siteUrl}/feed.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="image" href="../assets/${webpName(lesson.finished)}" fetchpriority="high">
  <link href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css?v=${styleVersion}">
  <script type="application/ld+json">${JSON.stringify(schema, null, 2)}</script>
${plausibleTag}
</head>
<body class="archive-tutorial doodle-site" style="--lesson-accent: ${lesson.accent}">
  <a class="skip-link" href="#lesson">Skip to the doodle</a>
  <header class="site-header">
    <div class="brand">
      <img class="brand-mark" src="../assets/logo-marker-raster-v2.png" alt="" width="72" height="72">
      <a class="brand-wordmark" href="../" aria-label="${siteName} home"><span class="brand-name">${brandWordmark}</span></a>
    </div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Open menu</span></button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      <a href="../">Today's doodle</a>
      <a href="../library.html">Doodle library</a>
      <a href="../about.html">About</a>
      <a href="https://sketcha.day/">sketcha.day</a>
      <a class="nav-button" href="#lesson">Start doodling</a>
    </nav>
  </header>
  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="doodle doodle-star" aria-hidden="true">✦</div>
      <div class="hero-copy">
        <p class="eyebrow">${lesson.date}</p>
        <h1 id="hero-title" aria-label="How to draw ${lesson.subject}"><span class="headline-lead">How to draw...</span> <em aria-hidden="true">${headlineHtml(lesson.headlineSubject ?? lesson.subject, lesson.slug)}</em></h1>
        <p class="hero-intro">${lesson.intro}</p>
        <div class="hero-meta" aria-label="Lesson details"><span><strong>${lesson.time}</strong> min</span><span><strong>${lesson.difficulty}</strong></span></div>
        <a class="nav-button hero-button" href="#lesson">Start doodling <svg viewBox="0 0 30 15" aria-hidden="true"><path d="M1 7.5h26M20 1l7 6.5-7 6.5"/></svg></a>
      </div>
      <figure class="hero-art">
        <div class="tape tape-top" aria-hidden="true"></div>
        <img src="../assets/${webpName(lesson.finished)}" alt="${lesson.finishedAlt}" width="1254" height="1254" fetchpriority="high">
        <figcaption>Finished doodle <span>About ${lesson.time} minutes</span></figcaption>
      </figure>
    </section>
    <article class="lesson" id="lesson">
      <header class="section-heading">
        <p class="kicker">Felt-tip marker mode</p>
        <h2>${lesson.lessonTitle}</h2>
        <p>Treat this as one playful practice round: sketch the idea loosely, simplify the shapes, then commit with confident marker outlines and bright fills.</p>
      </header>
      <div class="lesson-layout">
        <aside class="materials paper-panel" aria-labelledby="materials-title">
          <div class="pushpin" aria-hidden="true"></div>
          <p class="hand-note">Grab your stuff</p>
          <h3 id="materials-title">Materials</h3>
          <ul>${lesson.materials.map((material) => `<li><span class="material-icon ${materialIcon(material)}" aria-hidden="true"></span><div><strong>${material}</strong><small>${materialDetail(material)}</small></div></li>`).join("")}</ul>
          <p class="materials-note">${lesson.materialNote}</p>
        </aside>
        <ol class="steps">${steps}
        </ol>
      </div>
    </article>${lessonPagination(lesson)}
    <section class="library related-library" id="related" aria-labelledby="related-title">
      <header class="section-heading library-heading"><div><p class="kicker">Another page of practice</p><h2 id="related-title">More daily doodles</h2></div><a href="../library.html">Browse the full library <span aria-hidden="true">→</span></a></header>
      <div class="library-grid">${relatedCards(lesson.slug)}
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="footer-bar">
      <div class="footer-identity">
        <a class="brand footer-brand" href="../"><span class="brand-name">${brandWordmark}</span></a>
        <p class="footer-tagline">Bold marker practice, one daily doodle at a time.</p>
      </div>
      <nav aria-label="Footer navigation"><a href="../">Today</a><a href="../library.html">Library</a><a href="../about.html">About</a><a href="https://sketcha.day/">sketcha.day</a><a href="mailto:hello@doodlea.day">Say hello</a></nav>
    </div>
    <small class="footer-copyright">© 2026 ${siteName}</small>
  </footer>
  <script src="../script.js"></script>
</body>
</html>`;
};

const aboutPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      orgNode,
      siteNode,
      {
        "@type": "AboutPage",
        "@id": `${siteUrl}/about.html#aboutpage`,
        name: `About ${siteName}`,
        description: "Learn how doodlea.day turns quick marker prompts into playful practice for bolder lines, clearer cartoon shapes, and brighter ideas.",
        url: `${siteUrl}/about.html`,
        image: `${siteUrl}/assets/doodlea-family-doodle-v1.webp`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        publisher: { "@id": `${siteUrl}/#organization` }
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/about.html#robby`,
        name: "Robby McCullough",
        description: "A lifelong doodler, designer, and web builder who creates marker-friendly prompts for playful cartoon drawing practice."
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/about.html#tracie`,
        name: "Tracie",
        description: "A mom and early childhood educator whose perspective helps keep the doodles welcoming, clear, and easy to jump into."
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about.html` }
        ]
      }
    ]
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About ${siteName} | Daily Marker Doodle Practice</title>
  <meta name="description" content="Meet the family behind doodlea.day and learn why the site focuses on quick marker prompts, cartoon shapes, bold outlines, and daily doodle practice.">
  <link rel="canonical" href="${siteUrl}/about.html">
  <meta property="og:type" content="website">
  <meta property="og:title" content="About ${siteName}">
  <meta property="og:description" content="A family-made marker playground for building drawing confidence through bright, repeatable doodle practice.">
  <meta property="og:url" content="${siteUrl}/about.html">
  <meta property="og:image" content="${siteUrl}/assets/doodlea-family-doodle-v1.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#f05a28">
${iconLinks}
  <link rel="alternate" type="application/rss+xml" title="${siteName} daily doodle feed" href="${siteUrl}/feed.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css?v=${styleVersion}">
  <script type="application/ld+json">${JSON.stringify(schema, null, 2)}</script>
${plausibleTag}
</head>
<body class="about-page doodle-site">
  <a class="skip-link" href="#about-main">Skip to about ${siteName}</a>
  <header class="site-header">
    <div class="brand">
      <img class="brand-mark" src="assets/logo-marker-raster-v2.png" alt="" width="72" height="72">
      <a class="brand-wordmark" href="/" aria-label="${siteName} home"><span class="brand-name">${brandWordmark}</span></a>
    </div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Open menu</span></button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      <a href="/">Today's doodle</a>
      <a href="library.html">Doodle library</a>
      <a href="about.html" aria-current="page">About</a>
      <a href="https://sketcha.day/">sketcha.day</a>
      <a class="nav-button" href="/#lesson">Start doodling</a>
    </nav>
  </header>
  <main id="about-main" class="about-page-main">
    <section class="about-page-hero" aria-labelledby="about-title">
      <figure class="about-portrait">
        <img src="assets/doodlea-family-doodle-v1.webp" alt="Marker doodle portrait of Robby, Tracie, and their baby in a home kitchen" width="1024" height="1536">
      </figure>
      <div class="about-story">
        <p class="kicker">A small marker playground</p>
        <h1 id="about-title">Daily doodles for bolder marks and brighter ideas.</h1>
        <p>doodlea.day is made by Robby McCullough, a lifelong doodler, designer, and web guy. This site started as an experiment after he used an AI-generated drawing tutorial of a cowboy hat to make his partner, Tracie, a homemade birthday card.</p>
        <p>This site is for marker doodles that turn simple shapes into characters, stickers, badges, bursts, and comic little details. Our sister site sketcha.day is for more detailed and pencil-forward drawing practice.</p>
        <p>Robby brings doodle habit, design instincts, and web craft to the lessons. Tracie, a mom and early childhood educator, helps keep the tone welcoming and the steps easy to jump into for kids, parents, teachers, and grown-ups who want a playful creative break.</p>
        <p>We hope taking a little break each day to create artwork brings your family as much joy as it's brought ours. See you tomorrow!</p>
      </div>
    </section>
    <section class="about-credentials" aria-labelledby="about-credentials-title">
      <h2 id="about-credentials-title">Why these doodles are built this way</h2>
      <div class="about-credential-grid">
        <article><strong>Marker-first energy</strong><span>Each doodle favors confident outlines, simple silhouettes, and color choices that read fast.</span></article>
        <article><strong>Built for quick scanning</strong><span>The lessons are made to be easy to follow on a regular webpage without needing a video, app, or long setup.</span></article>
        <article><strong>Friendly creative breaks</strong><span>Tracie's background helps us value simple starts, playful pacing, and encouragement over perfect results.</span></article>
        <article><strong>Reusable doodle language</strong><span>Every prompt adds a small cartoon trick: a face, burst, badge edge, color pop, shadow, or shine mark.</span></article>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="footer-bar">
      <div class="footer-identity">
        <a class="brand footer-brand" href="/"><span class="brand-name">${brandWordmark}</span></a>
        <p class="footer-tagline">Bold marker practice, one daily doodle at a time.</p>
      </div>
      <nav aria-label="Footer navigation"><a href="/">Today</a><a href="library.html">Library</a><a href="about.html" aria-current="page">About</a><a href="https://sketcha.day/">sketcha.day</a><a href="mailto:hello@doodlea.day">Say hello</a></nav>
    </div>
    <small class="footer-copyright">© 2026 ${siteName}</small>
  </footer>
  <script src="script.js"></script>
</body>
</html>`;
};

const homePage = (lesson) => {
  const homeOnlySections = `
    <section class="newsletter" id="newsletter" aria-labelledby="newsletter-title">
      <div class="newsletter-pencil" aria-hidden="true"></div>
      <p class="hand-note">A tiny creative nudge</p>
      <h2 id="newsletter-title">A fresh doodle in your inbox.</h2>
      <p>Coming soon: one prompt, one marker-friendly tutorial, and a cheerful reason to doodle again tomorrow. Want it first? <a href="mailto:hello@doodlea.day?subject=doodlea.day%20daily%20email%20interest">Email us to say you're interested</a>.</p>
      <form class="signup-form">
        <label class="sr-only" for="email">Email address</label>
        <input id="email" name="email" type="email" autocomplete="email" placeholder="Newsletter coming soon" disabled>
        <button type="submit" disabled>Coming soon</button>
      </form>
      <small>The daily email list is not open yet. A quick note helps us decide when to build it.</small>
      <p class="form-message" role="status" aria-live="polite"></p>
    </section>
`;

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [orgNode, siteNode]
  };

  let html = page(lesson)
    .replace('<body class="archive-tutorial doodle-site"', '<body class="home-page archive-tutorial doodle-site"')
    .replaceAll(`href="../styles.css?v=${styleVersion}"`, `href="styles.css?v=${styleVersion}"`)
    .replaceAll('src="../script.js"', 'src="script.js"')
    .replaceAll("../assets/", "assets/")
    .replaceAll("../library.html", "library.html")
    .replaceAll("../about.html", "about.html")
    .replaceAll('href="../"', 'href="/"')
    .replaceAll("Skip to the doodle", "Skip to today's doodle")
    .replaceAll("Felt-tip marker mode", "Marker ready?")
    .replace("  </main>", `${homeOnlySections}  </main>`);

  for (const item of archiveLessons) {
    if (item.slug) {
      html = html.replaceAll(`href="${item.slug}.html"`, `href="tutorials/${item.slug}.html"`);
    }
  }

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(homeSchema, null, 2)}</script>`
  );

  return html;
};

const archiveCard = (lesson, index) => {
  const cardColors = ["card-orange", "card-yellow", "card-red", "card-blue"];
  return `
        <a class="sketch-card ${cardColors[index % cardColors.length]}" href="tutorials/${lesson.slug}.html">
          <div class="card-art">
            <img src="assets/${webpName(lesson.finished)}" alt="${lesson.finishedAlt}" width="1254" height="1254" loading="${index === 0 ? "eager" : "lazy"}">
          </div>
          <p><time datetime="${lesson.isoDate}">${lesson.date.replace(/^[^,]+, /, "")}</time> · ${lesson.time} min · ${lesson.difficulty}</p>
          <h2>How to draw ${lesson.subject}</h2>
          <span class="card-link">Open tutorial <span aria-hidden="true">→</span></span>
        </a>`;
};

const archivePage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      orgNode,
      siteNode,
      {
        "@type": "ItemList",
        name: `${siteName} Doodle Tutorial Library`,
        numberOfItems: archiveLessons.length,
        itemListElement: archiveLessons.map((lesson, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `How to draw ${lesson.subject}`,
          url: lessonUrl(lesson)
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Doodle library", item: `${siteUrl}/library.html` }
        ]
      }
    ]
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Doodle Tutorial Library | Marker-Based Step-by-Step Doodles | ${siteName}</title>
  <meta name="description" content="Browse every doodlea.day tutorial. Find daily marker doodle lessons that help you practice shape, line weight, expression, color, and cartoon drawing.">
  <link rel="canonical" href="${siteUrl}/library.html">
  <meta property="og:type" content="website">
  <meta property="og:title" content="The ${siteName} Doodle Tutorial Library">
  <meta property="og:description" content="A growing library of daily marker doodle lessons for building drawing confidence one bold mark at a time.">
  <meta property="og:url" content="${siteUrl}/library.html">
  <meta property="og:image" content="${lessonImageUrl(latestLesson)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#f05a28">
${iconLinks}
  <link rel="alternate" type="application/rss+xml" title="${siteName} daily doodle feed" href="${siteUrl}/feed.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css?v=${styleVersion}">
  <script type="application/ld+json">${JSON.stringify(schema, null, 2)}</script>
${plausibleTag}
</head>
<body class="library-page doodle-site">
  <a class="skip-link" href="#tutorial-library">Skip to the doodle library</a>
  <header class="site-header">
    <div class="brand">
      <img class="brand-mark" src="assets/logo-marker-raster-v2.png" alt="" width="72" height="72">
      <a class="brand-wordmark" href="/" aria-label="${siteName} home"><span class="brand-name">${brandWordmark}</span></a>
    </div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Open menu</span></button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      <a href="/">Today's doodle</a>
      <a href="library.html" aria-current="page">Doodle library</a>
      <a href="about.html">About</a>
      <a href="https://sketcha.day/">sketcha.day</a>
      <a class="nav-button" href="/#lesson">Start doodling</a>
    </nav>
  </header>
  <main>
    <section class="archive-hero" aria-labelledby="archive-title">
      <div class="archive-intro">
        <p class="eyebrow"><span>${archiveLessons.length} step-by-step lesson${archiveLessons.length === 1 ? "" : "s"}</span> New marker doodles added daily</p>
        <h1 id="archive-title">Doodle tutorial library</h1>
        <p>Browse easy step-by-step doodle tutorials for quick marker practice. Each doodlea.day lesson breaks cartoon objects, comic marks, expressive faces, and playful drawing ideas into approachable frames for simple shapes, bold outlines, bright color, and a finished doodle.</p>
      </div>
    </section>
    <section class="library archive-library" id="tutorial-library" aria-labelledby="tutorial-library-title">
      <header class="section-heading library-heading">
        <div>
          <p class="kicker">All tutorials</p>
          <h2 id="tutorial-library-title">Step-by-step doodle lessons</h2>
        </div>
      </header>
      <div class="library-grid archive-grid">
        ${archiveLessons.map(archiveCard).join("")}
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="footer-bar">
      <div class="footer-identity">
        <a class="brand footer-brand" href="/"><span class="brand-name">${brandWordmark}</span></a>
        <p class="footer-tagline">Bold marker practice, one daily doodle at a time.</p>
      </div>
      <nav aria-label="Footer navigation"><a href="/">Today</a><a href="library.html" aria-current="page">Library</a><a href="about.html">About</a><a href="https://sketcha.day/">sketcha.day</a><a href="mailto:hello@doodlea.day">Say hello</a></nav>
    </div>
    <small class="footer-copyright">© 2026 ${siteName}</small>
  </footer>
  <script src="script.js"></script>
</body>
</html>`;
};

const feed = () => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${siteName} Daily Doodles</title>
    <link>${siteUrl}/</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Daily marker doodle lessons that build drawing confidence through small, playful art practice.</description>
    <language>en-us</language>
    <lastBuildDate>${rssPubDate(latestLesson.isoDate)}</lastBuildDate>
${archiveLessons.map((lesson) => `    <item>
      <title>${escapeXml(`How to draw ${lesson.subject}`)}</title>
      <link>${lessonUrl(lesson)}</link>
      <guid isPermaLink="true">${lessonUrl(lesson)}</guid>
      <pubDate>${rssPubDate(lesson.isoDate)}</pubDate>
      <description>${escapeXml(lesson.description)}</description>
      <media:content url="${lessonImageUrl(lesson)}" medium="image" />
    </item>`).join("\n")}
  </channel>
</rss>
`;

const sitemapUrls = [
  { loc: `${siteUrl}/`, lastmod: latestLesson.isoDate, changefreq: "daily", priority: "1.0" },
  { loc: `${siteUrl}/about.html`, lastmod: latestLesson.isoDate, changefreq: "monthly", priority: "0.7" },
  { loc: `${siteUrl}/library.html`, lastmod: latestLesson.isoDate, changefreq: "daily", priority: "0.8" },
  ...archiveLessons.map((lesson) => ({
    loc: lessonUrl(lesson),
    lastmod: lesson.updated || lesson.isoDate,
    changefreq: "monthly",
    priority: "0.7",
    // Image-sitemap entries for Google Images: the finished art plus each
    // raster step frame, exactly as served on the page.
    images: [`${siteUrl}/assets/${webpName(lesson.finished)}`, ...stepImageUrls(lesson)]
  }))
];

const sitemapImages = (images = []) => images
  .map((image) => `    <image:image>
      <image:loc>${escapeXml(image)}</image:loc>
    </image:image>`)
  .join("\n");

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapUrls.map((url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>${url.images?.length ? `\n${sitemapImages(url.images)}` : ""}
  </url>`).join("\n")}
</urlset>
`;

const robots = () => `User-agent: *
Allow: /
Disallow: /drafts/

Sitemap: ${siteUrl}/sitemap.xml
`;

await mkdir(new URL("../tutorials/", import.meta.url), { recursive: true });
for (const lesson of lessons) {
  await writeFile(new URL(`../tutorials/${lesson.slug}.html`, import.meta.url), page(lesson));
}
await writeFile(new URL("../index.html", import.meta.url), homePage(latestLesson));
await writeFile(new URL("../about.html", import.meta.url), aboutPage());
await writeFile(new URL("../library.html", import.meta.url), archivePage());
await writeFile(new URL("../feed.xml", import.meta.url), feed());
await writeFile(new URL("../sitemap.xml", import.meta.url), sitemap());
await writeFile(new URL("../robots.txt", import.meta.url), robots());

console.log(`Built ${lessons.length} doodle tutorial page, the homepage, the tutorial library, feed.xml, sitemap.xml, and robots.txt.`);
