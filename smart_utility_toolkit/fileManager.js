const fs = require("fs");

console.log("Creating File");
fs.writeFileSync("./test.txt", "Hello Node.js", "utf-8");
console.log("File Created");

console.log("Reading File");
const data = fs.readFileSync("./test.txt", "utf-8");
console.log(data);

console.log("Updating File");
fs.appendFileSync("./test.txt", "\nLearning FS Module", "utf-8");
console.log("File Updated");

console.log("Reading Updated File...");
const updatedData = fs.readFileSync("./test.txt", "utf-8");
console.log(updatedData);

console.log("Deleting File...");
fs.unlinkSync("./test.txt");
console.log("File Deleted");