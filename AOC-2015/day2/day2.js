const fs = require("node:fs");
try {
  const data = fs.readFileSync("input.txt", "utf8").trim();
  const dataSplit = data.split("\n");
  let total = 0;
  for (const array of dataSplit) {
    const [l, w, h] = array.split("x").map(Number);
    const side1 = l * w;
    const side2 = w * h;
    const side3 = h * l;
    const surfaceArea = 2 * side1 + 2 * side2 + 2 * side3;
    const slack = Math.min(side1, side2, side3);
    total += surfaceArea + slack;
  }
  console.log(total);
} catch (err) {
  console.error("Error reading file:", err);
}
