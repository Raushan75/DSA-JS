let prompt = require("prompt-sync")();

let age = Number(prompt("Enter the age"))

if(age>=18){
    console.log("valid voter");
}else{
    console.log("invalid voter");
}

let mark =Number(prompt("Enter the marks"));

if(mark >= 90 && mark<=95){
    console.log("excellent");
}else if(mark >= 80 && mark<=90){
    console.log("very good");

}else{
    console.log("Bad performance")
}

let a = Number(prompt("Enter the number"));

 if(a %2 == 0){
    console.log("it is even number");
 }else{
    console.log("odd number")
 }

// let year =Number(prompt("Enter the year"));
// if(year % 4 == 0 && year % 100 !==0){
//     console.log("leap year");
// }else if(year % 400 ==0) {
//     console.log("leap year")
// }else{
//     console.log(" not leap year")
// }

let Amount = Number(prompt("Enter amount"))

let payAmount =0;

if (Amount >= 0 && Amount <= 5000) {
  payAmount = Amount;
} else if (Amount >= 5000 && Amount <= 7000) {
  payAmount = Amount - (5 * Amount) / 100;
} else if (Amount >= 7000 && Amount <= 9000) {
  payAmount = Amount - (10 * Amount) / 100;
} else{
  payAmount = Amount - (20 * Amount) / 100;
}
console.log("pay Amount" + payAmount);

let unit = Number(prompt("enter the unit"));
let amount = 0;

if (unit >= 0 && unit <= 100) {
  console.log(100 * 4.2);
} else if (unit > 100 && unit <= 200) {
  console.log((100 * 4.2) + (unit - 100) * 6);
} else if (unit > 200 && unit <= 400) {
  console.log((100 * 4.2) + (100 * 6) + (unit - 200) * 8);
} else {
  console.log((100 * 4.2) + (100 * 6) + ( 200 * 8) + (unit - 400) * 13);
}

if (unit > 400) {
  amount = amount + (unit - 400) * 13; 
  unit = 400;
}
if (unit > 200 && unit <= 400) {
  amount = amount + (unit - 200) * 8; 
  unit = 200;
}
if (unit > 100 && unit <= 200) {
  amount = amount + (unit - 100) * 6; 
  unit = 100;
}
if (unit > 0 && unit <= 100) {
  amount = amount + unit * 4.2; 
}
console.log("bill amount" + amount)


let month = Number(prompt("enter a month"));
let year = Number(prompt("enter a year"));

if(month == 2 ){
    if((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)){
        days = 29;
    }else days = 28;
}else if(month == 1 || month == 3 || month == 5 || month == 8 || month == 10 || month == 12) days = 31
else days= 30

console.log(days)