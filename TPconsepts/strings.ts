
//9. startsWith - checks if a string starts with a specified substring and returns a boolean value.
const str1: string = "Hello, World!";
console.log(str1.startsWith("Hello"));   // Output: true

//10. endsWith - checks if a string ends with a specified substring and returns a boolean value.
console.log(str1.endsWith("World!"));    // Output: true        

//11. toUpperCase - converts a string to uppercase letters.
console.log(str1.toUpperCase());         // Output: "HELLO, WORLD!"    

//12. toLowerCase - converts a string to lowercase letters.
console.log(str1.toLowerCase());         // Output: "hello, world!"

//13. trim - removes whitespace from both ends of a string.
const str2: string = "   Hello, World!   ";
console.log(str2.trim());                // Output: "Hello, World!"    

//14. trimStart - removes whitespace from the beginning of a string.
console.log(str2.trimStart().length);           // Output: "Hello, World!   "  

//15. trimEnd - removes whitespace from the end of a string.
console.log(str2.trimEnd().length);             // Output: "   Hello, World!"

// 16. split(separator) - splits a string into an array of substrings based on a specified separator.
const str3: string = "Hello, World!";
const arr: string[] = str3.split(", ");
console.log(arr);                       // Output: ["Hello", "World!"]          

