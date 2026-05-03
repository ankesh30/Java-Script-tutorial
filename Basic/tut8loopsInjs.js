// Loops in javaScript:
// There are total 5 types of loops in js:
//1. for loop
//2. for in loop
//3. for of loop
//4.while loop
//5.do-while loop

//1. for loop
// let a=5;
// for(let i=0; i<a; i++){
//     console.log("Hello Ankesh "+i)
//}

//2.for-in loop: It uses in the object data type;
// let person = {fname:"Ankesh", lname:"Agrawal", age:22};
// for(let key in person){
//     console.log(key + ":" + person[key])
// }

//3.for-of loop:It uses with the array and the string
// let fruits = ["Apple", "Banana", "Cherry"]
// for(let fruit of fruits){
//     console.log(fruit);
// }

// 4.while loop: 
// When we don't know the certian limit, and we have to 
// run the loop till the specific condition is valid, then we use 
// the while loop.

// let x = 0;
// while(x<5){
//     console.log(x)
//     x++;
// }

// do-while loops:
// When we need to run the loop atleat one time even the condition 
// doesn't meet  then we use do while loop.

let i = 0;
do{
    console.log(i);
    i++;
}while(i<5)

//Real -life example of do-while loop

let passward = "";
let correctPassword = "admin"
do{
    passward = prompt("Enter Your password:")
}while(passward!==correctPassword)
    console.log("Access Granted")
