"use strict";
// BUILD - Pixel-accurate recreation of the build.microsoft.com hero image
// Colors extracted directly from the source image, 52x16 grid.
Object.defineProperty(exports, "__esModule", { value: true });
const GRID = [
    ["#2E98C6", "#2E98C6", "#2E98C6", "#2F8AC6", "#307AC7", "#2F66C6", "#4C5299", "#8E407B", "#C42664", null, null, null, "#2E98C6", "#2E98C6", "#2E98C6", "#2E98C6", null, null, null, "#EB2612", "#EB2612", "#EB2612", null, null, "#F0B528", "#F0B528", "#F0B528", null, null, "#2E98C6", "#2E98C6", "#2E98C6", null, null, null, null, null, null, null, null, "#EB2612", "#EB2612", "#EB2612", "#E36806", "#F2A401", "#F2BA00", "#B1B629", "#9EB527", "#9EB527", "#6EB72D", null, null],
    ["#2E98C6", null, null, null, null, null, null, null, "#CF254A", "#EB2612", null, null, "#F0B528", null, null, "#F0B528", null, null, null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, null, null, null, null, null, null, "#F0B528", null, null, null, null, null, null, null, "#EB2514", "#7AB72C", null, null],
    ["#EB2612", null, null, null, null, null, null, null, null, "#EB2612", null, null, "#F0B528", null, null, "#F0B528", null, null, null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, null, null, null, null, null, null, "#F0B528", null, null, null, null, null, null, null, null, null, "#6EB72D", null],
    ["#EC3A14", null, null, "#6EB72D", "#EB2612", "#EB2612", "#EB2612", "#EB2612", null, null, "#6AB53A", null, "#F0B528", null, null, "#F0B528", null, null, null, "#9EB527", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#6EB72D", null, null, null, null, null, null, null, "#F0B528", null, null, "#6EB72D", "#6EB72D", "#6EB72D", "#7EB72D", "#90B62C", null, null, null, "#6EB72D"],
    ["#ED581B", null, null, "#5CAF55", null, null, null, "#E9B92C", null, null, "#70B62D", null, "#F0B528", null, null, "#EB2611", null, null, null, "#B1B629", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#67B341", null, null, null, null, null, null, null, "#F0B528", null, null, "#D1244A", null, null, null, "#F0B528", "#EB2612", null, null, "#2E98C6"],
    ["#EF761F", null, null, "#64B445", null, null, null, "#E9B92C", null, null, "#70B62D", null, "#DEB528", null, null, "#EB2611", null, null, null, "#F2BA00", null, null, "#609FB0", null, "#9EB527", null, null, "#609FB0", null, "#66B43D", null, null, "#5FAF54", null, null, null, null, null, null, null, "#F1A624", null, null, "#8E407D", null, null, null, null, "#F0B528", null, null, "#2E98C6"],
    ["#F09323", null, null, "#9EB527", "#F0B528", "#F0B528", "#F0B528", null, null, null, "#70B62D", null, "#C7B527", null, null, "#EB2611", null, null, null, "#F2A401", null, null, "#78A46C", null, "#9EB527", null, null, "#78A46C", null, "#5FB050", null, null, "#55AB67", null, null, null, null, null, null, null, "#F09524", null, null, "#4C5299", null, null, null, null, "#F0B528", null, null, "#2E98C6"],
    ["#F1B129", null, null, null, null, null, null, null, null, "#70B62D", null, null, "#B1B629", null, null, "#EB2611", null, null, null, "#E36806", null, null, "#9EB527", null, "#B1B629", null, null, "#9EB527", null, "#57AC64", null, null, "#4EA77B", null, null, null, null, null, null, null, "#F07F21", null, null, "#2F66C6", null, null, null, null, "#DEB528", null, null, "#609FB0"],
    ["#F0B528", null, null, null, null, null, null, null, null, "#70B62D", null, null, "#9EB527", null, null, "#EB2611", null, null, null, "#D63304", null, null, "#B1B629", null, "#F2BA00", null, null, "#B1B629", null, "#4FA978", null, null, "#46A28F", null, null, null, null, null, null, null, "#EF6F1D", null, null, "#307AC7", null, null, null, null, "#C7B527", null, null, "#78A46C"],
    ["#F0B528", null, null, "#6EB72D", "#EB2612", "#EB2612", "#EB2612", "#EB2612", null, null, "#70B62D", null, "#78A46C", null, null, "#EB2611", null, null, null, "#CA1200", null, null, "#C7B527", null, "#F2A401", null, null, "#C7B527", null, "#46A38D", null, null, "#3F9EA3", null, null, null, null, null, null, null, "#ED5C1B", null, null, "#2E98C6", null, null, null, null, "#9EB527", null, null, "#9EB527"],
    ["#F0B528", null, null, "#30BBC7", null, null, null, "#E9B92C", null, null, "#70B62D", null, "#609FB0", null, null, "#ED3518", null, null, "#F0B528", "#CA1200", null, null, "#DEB528", null, "#E36806", null, null, "#DEB528", null, "#41A0A0", null, null, "#2E98C6", null, null, null, null, null, null, null, "#EE4918", null, null, "#2E98C6", null, null, null, null, "#78A46C", null, null, "#B1B629"],
    ["#F0B528", null, null, "#2FAAC7", null, null, null, "#E9B92C", null, null, "#6EB631", null, "#2E98C6", null, null, "#EB2611", null, null, "#F0B528", "#CA1200", null, null, "#F0B528", null, "#D63304", null, null, "#F0B528", null, "#379CB3", null, null, "#2E98C6", null, null, null, null, null, null, null, "#EB3915", null, null, "#2E98C6", null, null, null, "#F0B528", "#6EB72D", null, null, "#C7B527"],
    ["#F0B528", null, null, "#2E98C6", "#EF952B", "#EEA42B", "#EFB52C", "#D43911", null, null, "#5FB050", null, "#EB2612", null, null, "#7DA62B", "#F0B528", "#F0B528", "#E92612", null, null, "#F0B528", "#F0B528", null, "#CA1200", null, null, "#F0B528", null, "#2E98C6", null, null, "#6EB72D", "#6EB72D", "#6EB72D", "#5FB050", "#52A970", "#D1244A", "#D0247E", null, "#EB2612", null, null, "#90B62C", "#F0B528", "#F0B528", "#F0B528", "#EB2612", null, null, null, "#DEB528"],
    ["#F0B528", null, null, null, "#D23518", "#D1352D", "#EA2715", null, null, null, "#52A970", null, "#EB2612", null, null, null, "#EB2612", "#EB2612", null, null, null, "#F0B528", "#F0B528", null, "#CA1200", null, null, "#F0B528", null, "#EB2612", null, null, null, null, null, null, null, null, "#2E98C6", null, "#2E98C6", null, null, null, "#EB3915", "#EB2612", "#EB2612", null, null, null, "#F0B528", null],
    ["#F0B528", null, null, null, null, null, null, null, "#6EB72F", "#F0B528", null, null, null, "#3F9EA3", null, null, null, null, null, null, null, "#F0B528", null, null, "#CA1200", null, null, "#F0B528", null, "#EB2612", null, null, null, null, null, null, null, null, "#2E98C6", null, "#2E98C6", null, null, null, null, null, null, null, null, "#F0B52A", "#F0B528", null],
    ["#F1A927", "#EB2612", "#D1244A", "#C42664", "#8E407D", "#4C5299", "#2F66C6", "#307AC7", "#2E98C6", null, null, null, null, null, "#F2BA00", "#F1A400", "#E36806", "#D63304", "#CA1200", "#CA1200", "#2E98C6", null, null, null, "#CA1200", "#CA1200", "#307AC7", "#2E98C6", null, "#F09524", "#F07F21", "#EF6F1D", "#ED5C1B", "#EE4918", "#EB3915", "#EB2612", "#EB2612", "#EB2612", null, null, "#EB2612", "#D1244A", "#C42664", "#8E407D", "#4C5299", "#2F66C6", "#307AC7", "#2E98C6", "#2E98C6", "#F0B528", null, null],
];
function hexToAnsi(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `\x1b[38;2;${r};${g};${b}m`;
}
const RESET = "\x1b[0m";
const BLOCK = "\u2588\u2588";
const COLS = GRID[0].length;
const ROWS = GRID.length;
// Small plain letters for the walk-on phase
const SMALL_LETTERS = {
    B: ["███ ", "█  █", "███ ", "█  █", "███ "],
    U: ["█  █", "█  █", "█  █", "█  █", " ██ "],
    I: ["████", " ██ ", " ██ ", " ██ ", "████"],
    L: ["█   ", "█   ", "█   ", "█   ", "████"],
    D: ["███ ", "█  █", "█  █", "█  █", "███ "],
};
const SMALL_HEIGHT = 5;
const LETTER_ORDER = ["B", "U", "I", "L", "D"];
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
function hideCursor() { process.stdout.write("\x1b[?25l"); }
function showCursor() { process.stdout.write("\x1b[?25h"); }
function clearScreen() { process.stdout.write("\x1b[2J\x1b[H"); }
function moveTo(row, col) {
    process.stdout.write(`\x1b[${row + 1};${col + 1}H`);
}
// Render small letters at given positions (col offsets)
function renderSmallLetters(positions, color) {
    const vertOffset = Math.floor((ROWS - SMALL_HEIGHT) / 2); // center vertically
    for (const { letter, col } of positions) {
        const glyph = SMALL_LETTERS[letter];
        for (let r = 0; r < glyph.length; r++) {
            moveTo(vertOffset + r, col * 2);
            let line = "";
            for (const ch of glyph[r]) {
                if (ch === "\u2588" || ch === "█") {
                    line += color + BLOCK + RESET;
                }
                else {
                    line += "  ";
                }
            }
            process.stdout.write(line);
        }
    }
}
// Render the final full grid
function renderFinalGrid() {
    for (let r = 0; r < ROWS; r++) {
        moveTo(r, 0);
        let line = "";
        for (const cell of GRID[r]) {
            if (cell) {
                line += hexToAnsi(cell) + BLOCK + RESET;
            }
            else {
                line += "  ";
            }
        }
        process.stdout.write(line);
    }
}
async function animate() {
    hideCursor();
    clearScreen();
    const spacing = 6; // cols between small letters
    const finalPositions = LETTER_ORDER.map((_, i) => i * spacing + 2);
    // Phase 1: Letters walk in from the right, D first then L I U B
    const walkOrder = ["D", "L", "I", "U", "B"];
    const entered = [];
    const entryColor = "\x1b[38;2;46;152;198m"; // Build blue
    const stageWidth = COLS;
    for (let li = 0; li < walkOrder.length; li++) {
        const letter = walkOrder[li];
        // Target position: place them left-to-right as B U I L D once all arrive
        const targetCol = finalPositions[LETTER_ORDER.indexOf(letter)];
        // Slide in from right
        for (let col = stageWidth; col >= targetCol; col--) {
            clearScreen();
            renderSmallLetters(entered, entryColor);
            renderSmallLetters([{ letter, col }], entryColor);
            await sleep(30);
        }
        entered.push({ letter, col: targetCol });
        await sleep(100);
    }
    await sleep(400);
    // Phase 2: Inflate to full grid
    // Quick flash transition
    for (let flash = 0; flash < 3; flash++) {
        clearScreen();
        await sleep(60);
        renderSmallLetters(entered, entryColor);
        await sleep(60);
    }
    clearScreen();
    renderFinalGrid();
    moveTo(ROWS + 1, 0);
    showCursor();
    process.stdout.write("\n");
}
animate().catch(() => { showCursor(); });
//# sourceMappingURL=index.js.map