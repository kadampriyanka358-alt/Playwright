
//Conditional statements 
// 1. if statement

/* 
    if (condtion)
{
     block of code executes if condition is true
    }
*/

let age1:number =30;

if(age1 >25)
{
    console.log("Age is greater then 25");
    
}
// 2. if else statement - This will handle positive and negative statements
/* syntax:
if (condtion)
{
     block of code executes if condition is true
    } else
         {
        block of code executes if condition is false
        }
*/
let status1= "Passed";

if (status1== "failed")
{
    console.log("Test is failed");
} else{
    console.log("Test is passed");
    
}

// 3. if else if statement
// 2. if else statement - This will handle positive and negative statements
/* syntax:
if (condtion)
{
     block of code executes if condition is true
    } else
         {
        block of code executes if condition is false
        }

    if(condition)
*/
 let browser ="Edge";

 if(browser == "chrome") {
    console.log("Launch chrome browser");
 }
    else if(browser == "Firefox"){
    console.log("Launch Firefox browser");
 }  
    else if(browser== "Safari"){
        console.log("Launch Safari browser");
    }
    else {console.log("Provide correct browser name");
    }

// 4. Switch statement
// 5. Ternary conditions