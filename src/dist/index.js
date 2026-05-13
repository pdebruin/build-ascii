"use strict";
// BUILD - Colorful outlined block letters inspired by build.microsoft.com hero image
// Each letter is defined as a pixel grid. 1 = colored block, 0 = black/empty.
// Uses 256-color ANSI with gradient color transitions along the outline path.
Object.defineProperty(exports, "__esModule", { value: true });
// Gradient stops: smooth cycling through Microsoft primary colors
// Red → Orange → Yellow → Green → Cyan → Blue → Purple → Magenta → back
const GRADIENT = [
    [220, 40, 40], // red
    [230, 70, 20], // red-orange
    [240, 130, 20], // orange
    [245, 180, 10], // yellow-orange
    [240, 220, 20], // yellow
    [180, 220, 20], // yellow-green
    [80, 200, 30], // green
    [30, 200, 80], // green-cyan
    [20, 200, 180], // cyan
    [30, 150, 230], // light blue
    [40, 80, 220], // blue
    [60, 40, 180], // blue-purple
    [130, 30, 170], // purple
    [190, 30, 130], // magenta
    [220, 30, 70], // magenta-red
];
function lerpColor(a, b, t) {
    return [
        Math.round(a[0] + (b[0] - a[0]) * t),
        Math.round(a[1] + (b[1] - a[1]) * t),
        Math.round(a[2] + (b[2] - a[2]) * t),
    ];
}
function gradientAt(position) {
    // position is 0..1, maps to a point on the gradient cycle
    const scaled = position * GRADIENT.length;
    const idx = Math.floor(scaled) % GRADIENT.length;
    const next = (idx + 1) % GRADIENT.length;
    const t = scaled - Math.floor(scaled);
    const [r, g, b] = lerpColor(GRADIENT[idx], GRADIENT[next], t);
    return `\x1b[38;2;${r};${g};${b}m`;
}
// Letter definitions - each is a 2D grid (1 = outline pixel, 0 = empty)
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
const GAP = 2;
const RESET = "\x1b[0m";
const BLOCK = "\u2588\u2588";
// Count total outline pixels to map gradient evenly
function countPixels() {
    let count = 0;
    for (const letter of LETTERS) {
        for (const row of letter) {
            for (const cell of row) {
                if (cell === 1)
                    count++;
            }
        }
    }
    return count;
}
function render() {
    const height = LETTERS[0].length;
    const totalPixels = countPixels();
    const lines = [];
    // Random offset so each run starts at a different point in the gradient
    const offset = Math.random();
    let pixelIndex = 0;
    for (let row = 0; row < height; row++) {
        let line = "";
        for (let li = 0; li < LETTERS.length; li++) {
            const letter = LETTERS[li];
            const rowData = letter[row];
            for (let col = 0; col < rowData.length; col++) {
                if (rowData[col] === 1) {
                    const pos = (pixelIndex / totalPixels + offset) % 1;
                    line += gradientAt(pos) + BLOCK + RESET;
                    pixelIndex++;
                }
                else {
                    line += "  ";
                }
            }
            if (li < LETTERS.length - 1) {
                line += " ".repeat(GAP * 2);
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