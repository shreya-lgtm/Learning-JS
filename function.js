//Function:Do some specific task
/**
 * function function_name(<optional parameter>){
 * //code
 * }
 */

function greeting() {
  console.log("Hello");
}
greeting();

function greeting(name) {
  console.log("Hello" + name);
}
greeting("Ram");

function sum(num1, num2) {
  console.log(num1 + num2);
}
sum(20, 30);

function square(a = 0) {
  console.log(a ** 2);
}
square(4);
square(3600456);
square();

//square the number and add some number
function squares(a = 0) {
  const result = a * a;
  return result;
}
const squareNumber = squares(177);
console.log(squareNumber);

sum(squareNumber, 143);
