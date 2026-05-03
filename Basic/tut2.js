// Tutorial 2: Difference between var, let and const:
// var: It can re declare multiple time, so due to this it arrises the problem that it doesn't give any error.
var name = "Ankesh";
var name = "Agrawal";
console.log(name)
// it is functioned scoped.
var name = "Ankesh"
{
    var name = "Agrawal";
    console.log(name)
}
 console.log(name);
 
//let: It can be re assign multiple time, but not can be re declare.
let name = "Ankesh";
//let name = "Agrawal"; ---> It will throw the error.
name = "Agrawal"
// It is block scoped.

//const: we can not change the value of it once it assigned.
const  number = 1234;
//number = 4322; ----> It will throw the error.
// const is also block scoped.
