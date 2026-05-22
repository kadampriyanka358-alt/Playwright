// functions - It is a set of functions that are used to perform specific tasks. 
// Functions are reusable blocks of code that can be called multiple times with different arguments.

/* Function declaration
function greet(name: string): void {
    console.log(`Hello, ${name}!`);
}
*/
// 1.non-parameterized function and non-returning function
function greet(): void { 
     console.log("Hello, World!");
 }

 // 2. non-parameterized function and returning function
function getGreeting(): string {
    return "Hello, World!";
}   
let result1 = getGreeting();
console.log(result1);

// 3. parameterized function and non-returning function
function add(a: number, b: number): void {
    console.log(`The sum of ${a} and ${b} is ${a + b}`);
}       

add(5, 10);

// 4. parameterized function and returning function
function multiply(a: number, b: number): number {
    return a * b;
}
let result2 = multiply(5, 10);
console.log(result2);

// Anonymous function is a function that does not have a name. It is often used as an argument to another function or as a value assigned to a variable.
// Function expression - A function expression is a function that is assigned to a variable. It can be named or unnamed. 
// Call back function - A callback function is a function 
// that is passed as an argument to another function and is executed after the parent function has completed its execution.

// Duplication - If we want to greet multiple people,
//  we would have to write the same code multiple times, which is not efficient.
// Maintanance - If we want to change the greeting message, we would have to change it in multiple places, which is not efficient.
// Reusability - Functions allow us to reuse code, which makes our code more efficient and easier to maintain.
// 

//Named function -  function declaration - If you want to create a function that can be called by its name, you can use a named function.

// syntax - function functionName(parameters: dataType): returnType {
//     // code to be executed
       //return
// }
//Unnamed function - function expression - If you want to create a function that can be assigned to a variable, you can use an unnamed function.
//Arrow function - If you want to create a function that is more concise and has a shorter syntax, you can use an arrow function.
// Construction function - If you want to create a function that can be used as a constructor to create objects, you can use a construction function.

// 