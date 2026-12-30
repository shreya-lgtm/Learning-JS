//conditional
/* 1.if-else statement
#syntax:
if(condition){
code
}
else{
    }

    2.switch statement
    #
    3.Ternary Operator
*/

//If-else statement
const marks =50;
if(marks>=40){
    console.log("You are pass");
}
else{
    console.log("You are fail,try again");
}

//if-else ladder
const gpa = 3.6;
if(gpa >= 3){
    console.log("A");
}
else if(gpa < 3 && gpa >= 2){
    console.log("B")
}
else if(gpa < 2 && gpa <=1 ){
    console.log("C")
}
else{
    console.log("You are fail")
}

//nested if-else statement

if (marks>=40){
    console.log("You are pass")

    if(marks>=80){
        console.log("Distinction")
    }
    else if(marks <80 && marks >=60){
        console.log("first Division")
    }
    else{
        console.log("Second Devision")
    }
}else{
    console.log("fail")
}

//switch

const gender ="F";

switch (gender){
    case "M":
        console.log("male")
        break;
    
    case "F":
        console.log('Female')
        break;

    default:
        console.log("third gender")
        break;
}

//Tenary operator

marks>=40? console.log("you are pass"): console.log("you are fail");
