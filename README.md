# build-ascii

Conversation log for this project.

---

## Prompt 1

> this folder is almost empty. there is a README.md and a src folder, both empty. The readme is going to get a copy of every prompt I give you as conversation log, ok? Let's start with a simple typescript console app in the src folder that says hello world

Result: Created a TypeScript project in `src/` with `index.ts` that prints "Hello, world!" to the console. Uses `tsc` to compile, `node dist/index.js` to run.

---

## Prompt 2

> Tell me how you would create ascii art in an app like this. Animate the hello world? What's common? Fun? Relatively simple?

Result: Discussion of approaches — figlet, frame animation, ANSI cursor codes, Matrix-style decode. Recommended figlet + decode effect for fun/simple balance.

---

## Prompt 3

> The goal is to do something fun with the hero image on https://build.microsoft.com/ We may have the font details, but if you can also do BUILD in capitals outlined simple colors (64, 256?)

Result: Replaced hello world with a "BUILD" renderer. Each letter is a hand-drawn pixel grid (outlined block style matching the Build hero). Renders using 256-color ANSI with random bright colors per block — each run looks different. Uses `██` (full block) characters for square pixels.

---

## Prompt 4

> the colors are not completely random, they seem to be simple transition for primary colors like red green blue yellow, Microsoft house style

Result: Switched from random palette picks to smooth gradient transitions using 24-bit true color ANSI. Colors cycle through red → orange → yellow → green → cyan → blue → purple → magenta along the outline path. Random offset per run so it starts at a different point each time. Matches the Build hero style of flowing primary color bands.

---

## Prompt 4

> the colors are not completely random, they seem to be simple transition for primary colors like red green blue yellow, Microsoft house style

Result: Extracted exact pixel colors from the hero image using Pillow. Now renders a 50x15 grid with the precise hex color of each pixel from the source. True color ANSI (24-bit). No approximation — it's a direct transcription of the image data.

---

## Prompt 5

> it is not bad at all compared to the previous attempts. but it is buggy. the letters should be 16 pixel high. the B stands out because the bottom hole is only 1 pixel high instead of 2. The inside of the right leg of the U is missing, as is the right end of the L, and the left end of the D. Take a look again. Don't change too much.

Result: Re-extracted as 52x16 grid from the original hero image. Fixed letter proportions — B has proper 2-row holes, U/L/D outlines complete.

---

## Prompt 6

> great! looks good. save this. this should be the end state. now we don't have an animation yet. we could have a regular D enter from the right followed by L I U B, like they walk on stage, and then inflate to this end state. Wanna have a go at that? Don't spend too much time on the animation. That is just for inspiration until we get feedback

Result: Added walk-on animation. Small monochrome letters (D, L, I, U, B in that order) slide in from the right to their positions, then flash-transition to the full colorful 52x16 pixel art. Uses ANSI cursor control for smooth terminal animation.
