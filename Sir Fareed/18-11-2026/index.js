// if
// var amount = prompt("enter your amount");
// var discountLimit = 10000;
// var discountPercentage = 0.2;

// if (amount >= discountLimit) {
//   var discountAmount = amount * discountPercentage;
//   var finalPrice = amount - discountAmount;
//   alert("after discount amount is " + finalPrice);
// }
// else {
//   alert("your total amount is " + amount);
// }

// OR  ||
// AND &&

// var result = 12 == 1 || 0 == 1 || 1 == 1;
// console.log(result);
// false false true = true

// var result = 12 == 12 && 1 == 1 && 1 == 1;
// console.log(result);
//  true true true = true
//  false true true = false

// if ((12 == 12 && 2 == 1) || "ali" == "ali") {
//   console.log("if is working");
// } else {
//   console.log("else is working");
// }

// var item = prompt(
//   "what you want to eat \n 1. biryani \n 2. burger \n 3. pizza",
// );

// if (item == "biryani") {
//   console.log(item + " la aao");
// } else if (item == "burger") {
//   console.log(item + " la aao");
// } else if (item == "pizza") {
//   console.log(item + " la aao");
// } else {
//   console.log("jo he voh la aa");
// }

// if (item == "biryani" || item == "burger" || item == "pizza") {
//   console.log(item + " la aao");
// } else {
//   console.log("jo he voh la aa");
// }

var obtainedMarks = prompt("enter you obtain marks");
var totalMarks = 800;
var percentage = (obtainedMarks / totalMarks) * 100;
console.log(percentage);
// 83.75

if (obtainedMarks >= totalMarks) {
  console.log("enter a vaild marks");
} else if (percentage >= 80) {
  console.log("your grade is A+");
} else if (percentage >= 70) {
  console.log("your grade is A");
} else if (percentage >= 60) {
  console.log("your grade is B");
} else if (percentage >= 50) {
  console.log("your grade is C");
} else if (percentage <= 40) {
  console.log("your grade is F");
}

var num = 1;
var num2 = 2;
var operator = prompt(
  "please define what you wanted to do \n 1. add (+) \n 2. sub (-) \n 3. mul (x) \n 4. div (/)",
);
