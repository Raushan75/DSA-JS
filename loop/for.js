let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter the number"));
// for (let i = 1; i <= n; i++) {
//     console.log("hello world");
// }

// for (let i = 1; i <= n; i++) {
//     console.log(i);
// }
// Reverse counting from n to 1
// for (let i = n; i >= 1; i--) {
//     console.log(i);
// }

// print table of n
// for (let i = 1 ; i <= 10; i++) {
//     console.log(n + "*" + i + " = " + (n * i));
// }

//  sum up to n terms
// let sum = 0;
// for (let i = 1; i <= n; i++) {
//     sum += i;
// }
// console.log("sum = " + sum);
// factorial of n

// let factorial = 1;
// for (let i = 1; i <= n; i++) {
//     factorial *= i;
// }
// console.log("factorial = " + factorial);

// let a = Number(prompt("Enter the first number"));
// let b = Number(prompt("Enter the second number"));
// let evenSum = 0;
// let oddSum = 0;
// if (a > b) {
//   let temp = a;
//   a = b;
//   b = temp;
// }
// for (let i = a; i <= b; i++) {
//   if (i % 2 === 0) {
//     evenSum += i;
//   } else {
//     oddSum += i;
//   }
// }
// console.log("Sum of even numbers = " + evenSum);
// console.log("Sum of odd numbers = " + oddSum);

// print all factors of n
// let n = Number(prompt("Enter the number"));
// for (let i = 1; i <= n; i++) {
//     if (n % i === 0) {
//         process.stdout.write(i + " ");
//     }
// }
// function printNumbers(n) {
//   //Write your code here
//   for (let i = n; i >= 1; i--) {
//     process.stdout.write(i + " ");
//   }
// }
// const result = printNumbers(5);
// module.exports = { printNumbers };
// natural numbers 1 to n
// function naturalNumbers(n) {
//   for (i = 1; i<=n; i++) {
//     process.stdout.write(i + " ");
//   }
// }
// naturalNumbers(15);
// module.exports = naturalNumbers;

//  sum of n terms
let sum = 0;
function sumUpToN(n) {
  sum = 0; // Reset sum before each call
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
const result = sumUpToN(5);
console.log("Sum of first 5 natural numbers: " + result);
module.exports = { sumUpToN };

function factorial(n) {
  let factorial = 1;
  for (let i = 1; i <= n; i++) {
    factorial *= i;
  }
  return factorial;
}

module.exports = { factorial };

// check prime number
function isPrime(n) {
  // Write your logic here
  if (n <= 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return "Prime";
}
const primeResult = isPrime(7);
console.log("Is 7 prime? " + primeResult);

module.exports = { isPrime };

// power of a number
function calculatePower(a, b) {
  let result = 1;
  for (let i = 1; i <= b; i++) {
    result *= a;
  }
  return result;
}
const powerResult = calculatePower(2, 3);
console.log("2 raised to the power of 3 is: " + powerResult);

module.exports = { calculatePower };

// check the number is strong number or not
function isStrongNumber(n) {
  let sum =0;
  let temp = n;
 while (temp > 0) {
    let factorial = 1;
    let digit = temp % 10;
    for (let j = 1; j <= digit; j++) {
      factorial *= j;
    }
    sum += factorial;
    temp = Math.floor(temp / 10);
  }
return sum === n ? "Yes" : "No";
}
const strongResult = isStrongNumber(144);
console.log("Is 144 a strong number? " + strongResult);
module.exports = { isStrongNumber };    