"use strict";
// BUILD - Colorful outlined block letters inspired by build.microsoft.com hero image
// Each letter is defined as a pixel grid. 1 = colored block, 0 = black/empty.
// Uses 256-color ANSI for broad terminal compatibility.
Object.defineProperty(exports, "__esModule", { value: true });
// Bright color palette (256-color indices) matching the Build brand vibrancy
const PALETTE = [
    196, 202, 208, 214, 220, 226, // reds, oranges, yellows
    190, 154, 118, 82, 46, 47, // yellow-greens, greens
    48, 49, 50, 51, 45, 39, // cyans, blues
    33, 27, 21, 57, 93, 129, // blues, purples
    165, 201, 200, 199, 198, 197, // magentas, pinks
    160, 124, 34, 40, 41, 42, // deeper reds, greens
    43, 44, 38, 32, 26, 20, // teals, deep blues
];
// Letter definitions - each is a 2D grid
// B: 8 wide, 11 tall
const B = [
    [1, 1, 1, 1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 0],
];
// U: 8 wide, 11 tall
const U = [
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 0, 0, 0, 0, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 0],
];
// I: 4 wide, 11 tall
const I = [
    [1, 1, 1, 1],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [1, 1, 1, 1],
];
// L: 8 wide, 11 tall
const L = [
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1],
];
// D: 8 wide, 11 tall
const D = [
    [1, 1, 1, 1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 0],
];
const LETTERS = [B, U, I, L, D];
const GAP = 2; // columns between letters
function randomColor() {
    const idx = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    return `\x1b[38;5;${idx}m`;
}
const RESET = "\x1b[0m";
const BLOCK = "\u2588\u2588"; // two full-block chars for square-ish pixels
function render() {
    const height = LETTERS[0].length;
    const lines = [];
    for (let row = 0; row < height; row++) {
        let line = "";
        for (let li = 0; li < LETTERS.length; li++) {
            const letter = LETTERS[li];
            const rowData = letter[row];
            for (let col = 0; col < rowData.length; col++) {
                if (rowData[col] === 1) {
                    line += randomColor() + BLOCK + RESET;
                }
                else {
                    line += "  "; // two spaces for empty
                }
            }
            if (li < LETTERS.length - 1) {
                line += " ".repeat(GAP * 2); // gap between letters
            }
        }
        lines.push(line);
    }
    return lines.join("\n");
}
console.log("");
console.log(render());
console.log("");
//# sourceMappingURL=index.js.map