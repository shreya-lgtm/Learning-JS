//Loop 
//loop:reoeating over and over,doing same thing
/*1.for
#syntax:
for(start point;condition; increment/decrement){
code}
2.while
3.do while 
4.for of*/

/*  
*Array Method
1.forEach
2.map
3.filter
4.find
5.sort
6.reduce
7.some
8.every
9.includes
*/

// 1. Get the cube of 1 to 10 using for and while loop
// For loop
for(let x=1; x<=10 ; x++){
    console.log(x*x*x);
}
// While_loop
let x = 1;
while(x<=10){
    console.log(x*x*x);
    x++;
}
// 2.Create a list of 10 items with random numbers and read them.
const number = [2,25,300,9,6,40,20,25,13,7];
for(let x=0; x<number.length ; x++){
    console.log(number[x]);
}
//3.From this above list, read the square of those numbers
 
for(let x=0; x<number.length ; x++){
    console.log(number[x]*number[x]);
}

//do while loop
let j=10
do{
    console.log(j*j)
    j++
}while(j<=9)

const users = ["sita","Bracelet","Rohan","Shreya"];
for(let x=0; x<users.length; x++){
    console.log(users[x])
}

//for of loop
for(const user of users){
    console.log(user);
}



