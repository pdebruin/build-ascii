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
