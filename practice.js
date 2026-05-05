// ===============================
// 1. sumArray
// ===============================
// Accepts an array of integers
// Uses a local variable to store the sum
// Uses a loop OR reduce()
// Returns the total sum
// Handles empty array by returning 0

function sumArray(numbers) {
    let total = 0; // local variable (function scope)

    // Loop version (clearer for scope practice)
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}



// ===============================
// 2. variableScopeTest
// ===============================
// Defines a variable inside the function using let/const
// Logs the variable inside AND outside the function
// Includes comments explaining the behavior

function variableScopeTest() {
    let insideVar = "I exist ONLY inside the function";

    console.log("Inside function:", insideVar);
}

// Calling the function
variableScopeTest();

// Trying to log the variable outside the function
// console.log(insideVar); 
//    This will cause an ERROR because insideVar is NOT in global scope.
//    Variables declared with let/const inside a function are LOCAL
//    and cannot be accessed outside the function.



// ===============================
// 3. outerFunction + innerFunction
// ===============================
// outerFunction declares a local variable
// innerFunction accesses that variable
// outerFunction calls innerFunction

function outerFunction() {
    let outerMessage = "Hello from OUTER scope";

    function innerFunction() {
        console.log("Inner function accessing:", outerMessage);
    }

    innerFunction(); // call nested function
}



// ===============================
// 4. demonstrateGlobalVsLocal
// ===============================
// Declares a global variable
// Declares a local variable with the SAME NAME inside the function
// Logs both to show the difference

let value = "GLOBAL value"; // global variable

function demonstrateGlobalVsLocal() {
    let value = "LOCAL value"; // local variable with same name
    console.log("Inside function (local):", value);
}

console.log("Outside function (global):", value);
demonstrateGlobalVsLocal();



// ===============================
// 5. TESTING sumArray with 4 integers
// ===============================

let testNumbers = [5, 10, 15, 20];

let sumResult = sumArray(testNumbers);
console.log("Sum of array:", sumResult); // should be 50

// Test empty array
console.log("Empty array test:", sumArray([])); // should be 0



// ===============================
// 6. Call the other functions
// ===============================

variableScopeTest();
outerFunction();
demonstrateGlobalVsLocal();


//Inside function: I exist ONLY inside the function
//Outside function (global): GLOBAL value
//Inside function (local): LOCAL value
//Sum of array: 50
//Empty array test: 0
//Inside function: I exist ONLY inside the function
//Inner function accessing: Hello from OUTER scope
//Inside function (local): LOCAL value
