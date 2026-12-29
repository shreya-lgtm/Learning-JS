// print in console
console.log("Hrllo world");
console.error("Error from app");
console.warn("Something is deprecated");
console.info("some info");

// variable: memory ,hold some value in programming| const,let,var
// syntax: let/const/var/ <variableName> = <value>

const name =  "ram"; //string, We cannot reassign
console.log(name);

let age = 20; // can be used for replacement or reassign
console.log(age);
//never use var
var address = "Dharan";
console.log(address);

// Data Types
// 1. string:"Ram","Dhanusha"
// 2.Number: 203,3.456,-234
// 3.BigInt: large number(15-16 digit billion trilion)
// 4.Boolean: true or false
// 5.null: nullable value
// 6.undefined : no value set
// 7.Object: {key:value}
// Array/list {12,13,245,"asdf"}

const studentName = "Shreya Kushwaha";//string
const rollNumber = 40;// number
const securityNumber = "6536278296637";//bigInt
const isPass = true; //boolean
const gpa = 3.95;//number
const spouse = null;//null
let test;//undefined

console.log(studentName)
console.log(rollNumber)
console.log(securityNumber)
console.log(isPass)
console.log(gpa)
console.log(spouse)
console.log(test)
//Object
const profile ={
    phone: 9819809660,
    gender:"Female",
    isAdult:true,
    section:null,
    address:{
        country:"Nepal",
        district:"Dhanusha",
        Village:"Chitrapur",
    },

};
console.log(profile)
console.log(profile.gender)
console.log(profile.address.district)

// Array/list, array position(index) starts from 0
const list = ["Shreya","Anuja","Hema","Ashma",7,8,17,40,
    null,true,{role:"Student"},[7,8,17,40],
];
console.log(list);
console.log(list[3])
console.log(list[10])
console.log(list[10].role)
console.log(list[11][2])