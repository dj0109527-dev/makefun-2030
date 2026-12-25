const { writeFileSync } = require("node:fs");
const { join } = require("node:path");

const prediction = "By 2030, your fridge will order your groceries, your shoes will report your steps to your insurance, and your grandma will still beat the family AI at mahjong.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

writeFileSync(join(outputDir, "entry.txt"), prediction, "utf8");
