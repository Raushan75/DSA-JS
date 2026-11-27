console.log(Math.abs(-95));
console.log(Math.ceil(10.5));
console.log(Math.floor(10.9));
console.log(Math.round(13.5));
console.log(Math.trunc(1038.9));
console.log(Math.pow(10, 4));
console.log(Math.max(19, 45, 23, 56));
console.log(Math.random());

// calculate the compound interest
// let prompt= require('prompt-sync')();

// let p= prompt("Enter the principle of ");
// let r = prompt("enter the rate of interest");
// let t = prompt("Enter the time");

// console.log((p*Math.pow(1+(r/100),t) - p).toFixed(2));

// Generate the 4 digit otp

console.log(Math.trunc(Math.random() * 9000 + 1000));

// swap the number without using 3rd variable

function swapNumber(a, b) {
  return ([a, b] = [b, a]);
}
const result = swapNumber(5, 10);
console.log(result);
module.exports = { swapNumber };

// calculate the area of triangle using hero's formula

function calculateAreaOfTriangle(a, b, c) {
  const s = (a + b + c) / 2;
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c)).toFixed(2);
  return area;
}
const results = calculateAreaOfTriangle(3, 4, 5);
console.log(results);
module.exports = { calculateAreaOfTriangle };

// calculate the circumference and area of circle

function calculateCircleProperties(r) {
  const circumference = (2 * Math.PI * r).toFixed(2);
  const areaCircle = (Math.PI * Math.pow(r, 2)).toFixed(2);
  return [circumference, areaCircle];
}
const res = calculateCircleProperties(5.2);
console.log(res);

module.exports = { calculateCircleProperties };
