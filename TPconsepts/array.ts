//Array - 
//Array is a data structure that can hold multiple values of the same type.
// It is a collection of elements that are stored in contiguous memory locations. 
// Each element in the array is identified by its index, which starts from 0. 
// Arrays can be of fixed size or dynamic size. 
// In TypeScript, we can define an array using the following syntax:    
// let arrayName: dataType[] = [element1, element2, ...];
// We can also define an array using the Array constructor:
// let arrayName: Array<dataType> = new Array(element1, element2, ...);     
let arr: number[] = [1, 2, "java", undefined, 25.2];

console.log(arr);

// Array methods -
// push() - It is used to add an element at the end of the array.
let array1: number[] = [1, 2, 3, 4, 5];
array1.push(6);
console.log(array1);
console.log("*****************************************");

// pop() - It is used to remove the last element from the array. 
arr.pop();
console.log(arr);     
console.log("*****************************************");

// shift() - It is used to remove the first element from the array.
arr.shift();
console.log(arr);   
console.log("*****************************************");

// unshift() - It is used to add an element at the beginning of the array.
arr.unshift(0);
console.log(arr);   
console.log("*****************************************");

// indexOf() - It is used to find the index of the first occurrence of an element in the array. 
let index = arr.indexOf(2);
console.log(index); 

// length - It is used to find the number of elements in the array.

let array2: number[] = [1, 2, 3, 4, 5];
console.log(array2.length);

console.log("*****************************************");

//splice() - It is used to add or remove elements from the array.
// syntax - array.splice(startIndex, deleteCount, item1, item2, ...);
let array5: number[] = [1, 2, 3, 4, 5];
array5.splice(2, 0, 6); 

// slice() - It is used to create a new array by extracting a portion of the original array.
// syntax - array.slice(startIndex, endIndex);
let array6: number[] = [1, 2, 3, 4, 5];
let newArray = array6.slice(1, 4);
console.log(newArray);

// Indexodf() - It is used to find the index of the first occurrence of an element in the array.
let array7: number[] = [1, 2, 3, 4, 5];
let index1 = array7.indexOf(3);
console.log(index1);

//lastIndexOf() - It is used to find the index of the last occurrence of an element in the array.
let array8: number[] = [1, 2, 3, 4, 5, 3];
let index2 = array8.lastIndexOf(3);
console.log(index2);    


// 1. Traditional for loop - It is used to iterate over the elements of the array using a counter variable.
let array3: number[] = [1, 2, 3, 4, 5];
for (let i = 0; i < array3.length; i++) {
    console.log(array3[i]);
}

console.log("*****************************************");

// 2. for...of loop - It is used to iterate over the elements of the array without using a counter variable.
let array4: number[] = [1, 2, 3, 4, 5];
for (let element of array4) {
    console.log(element);
}   