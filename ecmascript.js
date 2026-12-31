//EcmaScript
/**
 * destructing array/object
 * template literals
 * spread/rest operator
 * arrow function
 * array function
 * string methods
 * object methods
 */
const name = "shreya"
const address="Kathmandu"
console.log("Hello I am "+ name +" and I am from" + address)
//template litrals
console.log(`Hello I am ${name} and I am from ${address}`);

const user = {
    name:"Shreya Kushwaha",
    age: 22,
    address: "Kathmandu",
};
const Profile = {
    email:"shreyakushwaha.shk@gmail.com",
    phn:9819809660,
}

// spread operator
const userDetails ={...user,...Profile};
console.log(userDetails);

const list1 =[2,4,6,8,10];
const list2 =[12,14,16,18,20];
const mulOfTwo=[...list1, ...list2];
console.log(mulOfTwo);

// destructing object
