// There are two type of memory in javascript.
// 1. Stack Memory: Stack memory is static memory. We can't chnage the value once it assigned. Primitive data types is store in the stack memory.
// 2. Heap Memory: Heap memory is dynamic memory. We chnage the value at runtime. Reference data type is store in the heap memory.

// Stack memory Example:
let a = 10;
let b = a;
b = 20;
console.log(a);
console.log(b);

// Heap menory examople:
let person1 = {
    name: "Mohit",
    age: 22
}
let person2 = person1;
person2.name = "Rohit";
console.log(person1.name)
console.log(person2.name)