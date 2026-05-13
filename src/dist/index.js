"use strict";
// BUILD - Pixel-accurate recreation of the build.microsoft.com hero image
// Colors extracted directly from the source image, 50x15 grid.
Object.defineProperty(exports, "__esModule", { value: true });
const GRID = [
    ["#2E98C6", "#2E98C6", "#2E98C6", "#2F8AC6", "#307AC7", "#2F66C6", "#4C5299", "#8E407D", "#C42664", null, null, null, "#2E98C6", "#2E98C6", "#2E98C6", "#2E98C6", null, null, null, "#EB2612", "#EB2612", null, null, "#F0B528", "#F0B528", "#F0B528", null, null, "#2E98C6", "#2E98C6", "#2E98C6", null, null, null, null, null, null, null, null, "#EB2612", "#EB2612", "#E36806", "#F2A401", "#F2BA00", "#B1B629", "#9EB527", "#9EB527", "#6EB72D", null, null],
    ["#2E98C6", null, null, null, null, null, null, null, "#D1244A", "#EB2612", null, null, "#F0B528", null, null, "#F0B528", null, null, null, null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, null, null, null, null, null, null, null, null, null, null, null, null, null, "#EB2514", "#7AB72C", null, null],
    ["#EB2612", null, null, null, null, null, null, null, null, "#EB2612", null, null, "#F0B528", null, null, "#F0B528", null, null, null, null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "#6EB72D", null],
    ["#EC3A14", null, null, "#6EB72D", "#EB2612", "#EB2612", "#EB2612", "#EB2612", null, null, "#6AB53A", null, "#F0B528", null, null, "#F0B528", null, null, null, null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#6EB72D", null, null, null, null, null, null, null, null, null, "#73B43A", "#6EB72D", "#6EB72D", "#7EB72D", "#90B62C", null, null, null, "#6EB72D"],
    ["#ED581B", null, null, "#5CAF55", null, null, null, "#F0B528", null, null, "#70B62D", null, "#F0B528", null, null, "#EB2612", null, null, null, null, null, "#2E98C6", null, "#6EB72D", null, null, "#2E98C6", null, "#6EB72D", null, null, "#67B341", null, null, null, null, null, null, null, null, null, "#C52C4D", null, null, null, "#F0B528", "#EB2612", null, null, "#2E98C6"],
    ["#EF761F", null, null, "#64B445", null, null, null, "#F0B528", null, null, "#70B62D", null, "#DEB528", null, null, "#EB2612", null, null, null, null, null, "#609FB0", null, "#9DB725", null, null, "#609FB0", null, "#66B43D", null, null, "#5FAF54", null, null, null, null, null, null, null, null, null, "#89447A", null, null, null, null, "#F0B528", null, null, "#2E98C6"],
    ["#F09323", null, null, "#9EB527", "#F0B528", "#F0B528", "#F0B528", null, null, null, "#70B62D", null, "#C7B527", null, null, "#EB2612", null, null, null, null, null, "#78A46C", null, "#9DB725", null, null, "#78A46C", null, "#5FB050", null, null, "#55AB67", null, null, null, null, null, null, null, null, null, "#4E5493", null, null, null, null, "#F0B528", null, null, "#2E98C6"],
    ["#F1B129", null, null, null, null, null, null, null, null, "#70B62D", null, null, "#B1B629", null, null, "#EB2612", null, null, null, null, null, "#9EB527", null, "#AFB629", null, null, "#9EB527", null, "#57AC64", null, null, "#4EA77B", null, null, null, null, null, null, null, null, null, "#3567BC", null, null, null, null, "#DEB528", null, null, "#609FB0"],
    ["#F0B528", null, null, null, null, null, null, null, null, "#70B62D", null, null, "#9EB527", null, null, "#EB2612", null, null, null, null, null, "#B1B629", null, "#F2BA00", null, null, "#B1B629", null, "#4FA978", null, null, "#46A28F", null, null, null, null, null, null, null, null, null, "#387BBF", null, null, null, null, "#C7B527", null, null, "#78A46C"],
    ["#F0B528", null, null, "#6EB72E", "#EB2612", "#EB2612", "#EB2612", "#EB2612", null, null, "#70B62D", null, "#79A36C", null, null, "#EC2414", null, null, null, null, null, "#C7B527", null, "#F2A401", null, null, "#C7B527", null, "#429C92", null, null, "#3F9FA2", null, null, null, null, null, null, null, null, null, "#3A97C1", null, null, null, null, "#9CB329", null, null, "#9DB528"],
    ["#F0B528", null, null, "#2FB6C6", null, null, null, "#F0B528", null, null, "#70B62D", null, "#509EB9", null, null, "#ED3518", null, null, "#FCB737", null, null, "#E0B426", null, "#EA690F", null, null, "#E7B629", null, "#389BB4", null, null, "#2E98C6", null, null, null, null, null, null, null, null, null, "#3A97C1", null, null, null, "#DBB33B", "#71AF3D", null, null, "#BEB42A"],
    ["#F0B528", null, null, "#2E98C6", "#EF9629", "#EEA42B", "#EFB52C", "#DB3817", null, null, "#5FB04F", null, "#EB2612", null, null, "#7FA52B", "#EEB526", "#F0B528", "#E21D10", null, "#F0BC2C", "#EFB428", null, "#C91202", null, null, "#F0B528", null, "#2E98C6", null, null, "#6DB72F", "#6EB72D", "#6EB72D", "#5FB050", "#52A970", "#CF224F", null, null, null, null, "#94B63B", "#F2B425", "#F0B526", "#F0B526", "#EB2412", null, null, null, "#DDB427"],
    ["#F0B528", null, null, null, "#D23518", "#D1352D", "#EA2715", null, null, null, "#52A970", null, "#EB2612", null, null, null, "#EB2612", "#EB2612", null, null, "#F0B528", "#F0B528", null, "#CA1200", null, null, "#F0B528", null, "#EB2612", null, null, null, null, null, null, null, null, null, null, null, null, null, "#ED3714", "#EB2612", "#EB2612", null, null, null, "#F0B528", null],
    ["#F0B528", null, null, null, null, null, null, null, "#6EB72D", "#F0B528", null, null, null, "#3F9EA3", null, null, null, null, null, null, "#F0B528", null, null, "#CA1200", null, null, "#F0B528", null, "#EB2612", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "#F0B52A", "#F0B528", null],
    ["#F1A927", "#EB2612", "#D1244A", "#C42664", "#8E407D", "#3661BB", "#2E78C6", "#2E98C6", "#2E98C6", null, null, null, null, null, "#F2BA00", "#F2A401", "#E36806", "#D63304", "#CA1200", null, null, null, null, "#CA1200", "#CA1200", "#307AC7", "#2E98C6", null, "#F09524", "#F07F21", "#EF6F1D", "#ED5C1B", "#EE4918", "#EB3915", "#EB2612", "#EB2612", "#EF2615", null, null, "#D22448", "#C42664", "#8E407D", "#4C5299", "#2F66C6", "#307AC7", "#2E98C6", "#2E98C6", "#F0B528", null, null],
];
function hexToAnsi(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `\x1b[38;2;${r};${g};${b}m`;
}
const RESET = "\x1b[0m";
const BLOCK = "\u2588\u2588";
function render() {
    const lines = [];
    for (const row of GRID) {
        let line = "";
        for (const cell of row) {
            if (cell) {
                line += hexToAnsi(cell) + BLOCK + RESET;
            }
            else {
                line += "  ";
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