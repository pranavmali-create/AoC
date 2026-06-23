import { readFile } from "node:fs/promises";

let santaCurrentFloor = 0;
let position = 0;
let input;

try {
  input = await readFile("./input.txt", "utf-8");
  // console.log(input);
} catch (error) {
  console.error(`Error reading from the file: `, error);
}

for (const char of input) {
  // console.log(char);
  if (char == `(`) {
    santaCurrentFloor += 1;
  } else if (char == `)`) {
    santaCurrentFloor -= 1;
  }

  position++;
  if (santaCurrentFloor === -1) {
    console.log(position);
  }
}
