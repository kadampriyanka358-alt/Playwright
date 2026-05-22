// For Loop :
let i = 5;
let b ;
for(i=1; i<=5; i++) {
    console.log(i);
    if (i === 3) {
        break;
    }
}

console.log("*********************");

//While Loop : 
// syntax: 
// initialization - let j=1
// while (condition) {
//     // code to be executed
// }

// Print numbers from 10 to 1 using while loop
let j = 10;
while (j >= 1) {
    console.log(j);
    j--;
}

console.log("*********************");

// Do while loop :
// syntax: 
// initialization - let k=1
// do {
//     // code to be executed
// } while (condition);

let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 5);