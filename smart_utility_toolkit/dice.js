const crypto = require("crypto");

const roll = crypto.randomInt(1, 7);
console.log("Dice Rolled:", roll);

console.log("Simulating 5 Dice Rolls:");
for (let i = 1; i <= 5; i++) {
  console.log("Roll", i, ":", crypto.randomInt(1, 7));
}