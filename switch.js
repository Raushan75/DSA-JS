let prompt = require("prompt-sync")();

// let n = Number(prompt("Enter the number"));
// switch (day) {
//   case 1: {
//     console.log("Monday");
//     break;
//   }
//   case 2: {
//     console.log("Tuesday");
//     break;
//   }
//   case 3: {
//     console.log("Wednesday");
//     break;
//   }
//   case 4: {
//     console.log("Thursday");
//   }
//   default:{
//     console.log("not day")
//   }
// }

// switch (n) {
//   case 1:
//   case 3: {
//     console.log("Hello world");
//     break;
//   }
//   case 2: {
//     console.log("Tuesday");
//     break;
//   }
//   case 4: {
//     console.log("Thursday");
//   }
//   default: {
//     console.log("not day");
//   }
// }

// let s = prompt("Enter the string");

// let consonent = 0;
// vowel = 0;

// for (let i = 0; i < s.length; i++) {
//   let ch = s.charAt(i);
//   switch (ch) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":vowel++;
//     break;
//     default: consonent++;
//   }
// }
// console.log("consonent" + consonent);
// console.log("vowel" + vowel)

console.log("Enter 1 for area of rectangle");
console.log("Enter 2 for area of sqaure");
console.log("Enter 3 for area of triangle");

let n = Number(prompt("Enter your choice: "));;

switch (n) {
  case 1: {
    let len = Number(prompt("Enter the length"));
    let br = Number(prompt("Enter the breath"));
    console.log(len * br);
    break;
  }
  case 2: {
    let side = Number(prompt("Enter the side"));
    console.log(side * side);
    break;
  }
  case 3: {
    let height = Number(prompt("Enter the length"));
    let base = Number(prompt("Enter the length"));
    console.log((height * base)/2);
    break;
  }
  default: {
    console.log("invalid number")
  }
}