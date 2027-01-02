const deliveryCharge = require("./delivery");
const actual = deliveryCharge("Karachi");
if (actual !== 250) {
  console.log("FAIL: Karachi should be 250, got " + actual);
  process.exit(1);
}
console.log("PASS: Karachi is charged 250");
