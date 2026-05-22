// operators - operator is a symbol to perform varios operations on operands
// 1. Arithmatic operators - Used to perform arithmatic operations.
// 2. comparison operators -Used to compare two variables and returns a boolean results.
// 3. Logical operators -
// 4. Assignment operators - Used to assign values to variables
// 5. Ternary operators-

// 1. Arithmatic operators 
      let num4 =10
      let num5 =3 
//     i. Addition (+)
          console.log(num4 + num5);
          
//     ii. Subtraction(-)
         console.log(num4 - num5);

//     iii. Multiplication(*)
        console.log(num4 * num5);

//      iv. Division (/)
        console.log(num4 / num5);

//       V. Modulus(%)
        console.log(num4 % num5);

//      vi. Exponential (**)
        console.log(num4 ** num5);

//      vii. Increment(++) - Increase the value of a vriable by 1
           let num6 = 10
//      Pre-increment - First the value of variable will increment and then action will perform.
           console.log(++num6);

//      Post-Increment - Fist action will perform and then the value of variable will be incremented.
           let num7 = 5
        console.log(num7++);
        console.log(num7);

//      viii. Decrement(--)
//      Pre-decrement - First the value of variable will decrease and then action will perform.

        console.log(--num6);
//      Post-decrement - Fist action will perform and then the value of variable will be decremented.
        console.log(num7--);
        console.log(num7);
       
// 2. comparison operators -Used to compare two variables and returns a boolean results.
    
let num10 =10
let num11="10"

//  i. Equal to (==) - compare the value of two operands and returns true if they are equal or returns false.
console.log(num10 == num11);

//  ii. not Equal to(!=)
console.log(num10 != num11);

//  iii. strict equal to(===)
console.log(num10 === num11);

//  iv. not strict equal to(!==)
console.log(num10 !== num11);

//  v. Greater than (>)
console.log(num10 > num11);

//  vi. Less than(<)
console.log(num10 < num11);

//  vii. Greater than or equal to(>=)
console.log(num10 >= num11);

//  viii. Less than or equal to(<=)
console.log(num10 <= num11);

 console.log("*********************");
 
// 3. Logical Operators
// i. AND (&&) - Returns true if both operands are same else returns false.  Logical AND (Condition1 && condition2)
//  True && True = True
//  True && False = False
//  False && True = False
//  False && False = False

console.log((10>5) && (12>6));
console.log((10>5) && (12<6));
console.log((10<5) && (12>6));
console.log((10<5) && (12<6));

 console.log("*********************");
 
// ii. OR (||) - Returns true if one of the operands is same else returns false. 

//  True || True = True
//  True || False = True
//  False || True = True
//  False || False = False
console.log((10>5) || (12>6));
console.log((10>5) || (12<6));
console.log((10<5) || (12>6));
console.log((10<5) || (12<6));

console.log("*********************");
// iii. NOT (!) - Reverse the value from true to false or false to true.

console.log(!(10>5)) // !true =False
console.log(!(10<5)) // !False =true
 
// 4. Assignment operators - Used to assign values to variables
let num2 = 10;

// 5. Ternary operators- Used to write if-else consice statements.
