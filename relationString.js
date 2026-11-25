// string + string = string (concatenation)
// string + int = string (concatenation)
// int + int = int
let s1 = "hello";
let s2 = "world";

console.log(typeof(s1 + s2))

let a =2;
console.log(typeof(s1 + a));

let b =5 ;
console.log(typeof(a+b));
console.log("the sum of" +a + "and" + b+ "is" + (a + b));