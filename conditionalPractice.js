// function findGreatest(a, b) {
//   if (a > b) {
//     return a;
//   } else {
//     return b;
//   }
// }
// const res = findGreatest(4, 5);
// console.log(res);
// module.exports = { findGreatest };

// function checkEvenOrOdd(num) {
//   // Write your logic here
//   if (num % 2 == 0) {
//     return "even";
//   } else {
//     return "odd";
//   }
// }
// const res1 = checkEvenOrOdd(4);
// console.log(res1);
// module.exports = { checkEvenOrOdd };

// function checkVoterEligibility(name, age) {
//   // Write your logic here
//   if (age >= 18) {
//     return `${name} is a valid voter`;
//   } else {
//     return `${name} is not a valid voter`;
//   }
// }
// const res2=checkVoterEligibility("Ram",20)
// console.log(res2)
// module.exports = { checkVoterEligibility };

// function isLeapYear(year) {
//   // Write your logic here
//   if (year % 4 == 0 && year % 100 != 0) {
//     return "Leap Year";
//   } else if (year % 400 == 0) {
//     return "Leap year";
//   } else {
//     return "Not a Leap year";
//   }
// }
// const res3 = isLeapYear(1400);
// console.log(res3);

// module.exports = { isLeapYear };

function calculateFinalAmount(amount) {
  // Write your logic here
  if (amount >= 0 && amount <= 5000) {
    return amount;
  } else if (amount >= 5001 && amount <= 7000) {
    return amount - (5 * amount) / 100;
  } else if (amount >= 7001 && amount <= 9000) {
    return amount - (10 * amount) / 100;
  } else {
    return amount - (20 * amount) / 100;
  }
}

const res4 = calculateFinalAmount(8000);
console.log(res4);

module.exports = { calculateFinalAmount };

function calculateElectricityBill(unit) {
  // Write your logic here
  let amount = 0;
  if (unit > 400) {
    amount += (unit - 400) * 13;
    unit = 400;
  }
  if (unit > 200 && unit <= 400) {
     amount += (unit - 200) * 8;
    unit = 200;
  }
  if (unit > 100 && unit <= 200) {
    amount += (unit - 100) * 6;
    unit = 100;
  }
  if (unit > 0 && unit <= 100) {
     amount += unit * 4.2;
  }
  return amount
}
const res5 = calculateElectricityBill(700);

console.log(res5)
module.exports = { calculateElectricityBill };