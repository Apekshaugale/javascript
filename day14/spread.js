// Part 1: Rest Operator (...) — 6 Tasks
// Remember: Rest collects multiple values into a single array or object.
// Task 1. Collect Remaining Array Elements
// - Array: [10, 20, 30, 40, 50]
// - What to do:
//   1. Extract the first two elements.
//   2. Collect the remaining elements using rest.
//   3. Print all three variables.
// - Expected output:
// 10
// 20
// // [30, 40, 50]
// let arr=[10, 20, 30, 40, 50]
// let [a,b,...res]=arr
// console.log(a);
// console.log(b);
// console.log(res);



// Task 2. Rest Parameters in a Function
// - What to do:
//   1. Create a function named calculateSum().
//   2. Accept any number of arguments using rest parameters.
//   3. Calculate their sum.
//   4. Return the result.
// - Expected output:
// calculateSum(10, 20, 30); // 60
// calculateSum(5, 10, 15, 20); // 50
function calculateSum(...numbers) {
  return numbers.reduce((total, current) => total + current, 0);
}

// Testing the function
console.log(calculateSum(10, 20, 30));      // 60
console.log(calculateSum(5, 10, 15, 20));   // 50

// Task 3. Find Maximum Number
// - What to do:
//   1. Create a function named findMax().
//   2. Accept multiple numbers using rest parameters.
//   3. Find and return the largest number.
// - Expected output:
// findMax(10, 50, 20, 80, 30); // 80
// let findMAx=(...res)=>{
//     return res.reduce((acc,num)=> {
//         if  (acc>num){
//             return acc;
//         }
//         return num;
//     })
// };
// console.log(findMAx(10, 50, 20, 80, 30));


// Task 4. Collect Remaining Object Properties
// - Object:

// - What to do:
//   1. Extract name and age.
//   2. Collect all remaining properties using rest.
//   3. Print the extracted values and remaining object.
// - Expected output:
// Amit
// 22
// {city: "Pune", course: "JavaScript", marks: 85}
// let student = {
//     name: "Amit",
//     age: 22,
//     city: "Pune",
//     course: "JavaScript",
//     marks: 85
// };
// console.log(student.name);
// console.log(student.age);
// let {name,age,...res} = student
// console.log(res);


// Task 5. Function with First Argument and Rest
// - What to do:
//   1. Create a function named displayDetails().
//   2. Accept the first argument as a name.
//   3. Collect all remaining arguments using rest.
//   4. Print the name and remaining details.
// - Expected output:
// displayDetails("Rahul", 22, "Pune", "Python");

// Rahul
// [22, "Pune", "Python"]


// Task 6. Separate Even and Remaining Numbers
// - Array: [2, 4, 6, 8, 10, 12]
// - What to do:
//   1. Extract the first three elements.
//   2. Collect the remaining elements using rest.
//   3. Print both arrays.
// let arr=[2, 4, 6, 8, 10, 12]
// let [a,b,c,...res]=arr
// console.log(a,b,c);
// console.log(res);


// Part 2: Spread Operator (...) — 6 Tasks
// Remember: Spread expands elements of an array or properties of an object.
// Task 7. Copy an Array
// - Array: [10, 20, 30, 40]
// - What to do:
//   1. Create a new array using spread.
//   2. Print both arrays.
//   3. Add 50 to the new array.
//   4. Print both arrays again.
// - Expected output:
// [10, 20, 30, 40]
// // [10, 20, 30, 40, 50]
// let arr=[10, 20, 30, 40]
// newarr=[...arr]
// console.log(newarr1);



// Task 8. Merge Two Arrays
// - Arrays:
// let a = [10, 20, 30];
// let b = [40, 50, 60];


// - What to do:
//   1. Merge both arrays using spread.
//   2. Print the new array.
// - Expected output:
// [10, 20, 30, 40, 50, 60]


// Task 9. Add Elements Between Arrays
// - Arrays:
// let a = [10, 20];
// let b = [40, 50];


// - What to do:
//   1. Create a new array.
//   2. Insert 30 between both arrays.
//   3. Use spread.
// - Expected output:
// [10, 20, 30, 40, 50]


// Task 10. Find Maximum Using Spread
// - Array: [10, 50, 30, 90, 20]
// - What to do:
//   1. Use Math.max().
//   2. Pass array elements using spread.
//   3. Print the maximum number.
// - Expected output:
// 90


// Task 11. Merge Two Objects
// - Objects:
// let student = {
//     name: "Priya",
//     age: 21
// };

// let course = {
//     subject: "JavaScript",
//     duration: "3 months"
// };


// - What to do:
//   1. Merge both objects using spread.
//   2. Print the new object.
// - Expected output:
// {
//     name: "Priya",
//     age: 21,
//     subject: "JavaScript",
//     duration: "3 months"
// }


// Task 12. Update Object Properties
// - Object:
// let product = {
//     name: "Laptop",
//     price: 50000,
//     brand: "Dell"
// };


// - What to do:
//   1. Create a new object using spread.
//   2. Change the price to 45000.
//   3. Add a new property color: "Black".
//   4. Keep the original object unchanged.
// - Expected output:
// {
//     name: "Laptop",
//     price: 45000,
//     brand: "Dell",
//     color: "Black"
// }



// Part 3: Destructuring — 6 Tasks
// Task 13. Array Destructuring with Rest
// - Array: [100, 200, 300, 400, 500, 600]
// - What to do:
//   1. Extract the first element.
//   2. Skip the second element.
//   3. Extract the third element.
//   4. Collect the remaining elements using rest.
// - Expected output:
// 100
// 300
// [400, 500, 600]


// Task 14. Object Destructuring with Renaming
// - Object:
// let employee = {
//     empName: "Amit",
//     salary: 40000,
//     department: "IT"
// };


// - What to do:
// 1. Extract empName into a variable named name.
// 2. Extract salary into a variable named empSalary.
// 3. Print both variables.
// Task 15. Destructuring with Default Values
// - Object:
// let user = {
//     name: "Rahul",
//     age: 23
// };


// - What to do:
//   1. Extract name, age, and city.
//   2. Give city a default value of "Pune".
//   3. Print all three variables.
// - Expected output:
// Rahul
// 23
// Pune


// Task 16. Nested Object Destructuring
// - Object:
// let student = {
//     name: "Sneha",
//     address: {
//         city: "Mumbai",
//         state: "Maharashtra"
//     }
// };


// - What to do:
// 1. Extract the student's name.
// 2. Extract the city and state from the nested object.
// 3. Print all values.
// Task 17. Destructuring Function Return
// - What to do:
//   1. Create a function named getEmployee().
//   2. Return an object containing name, age, and salary.
//   3. Call the function.
//   4. Extract the properties using object destructuring.
// - Expected output:
// Apeksha
// 22
// 35000


// Task 18. Combine Destructuring and Rest
// - Object:
// let laptop = {
//     name: "Laptop",
//     price: 50000,
//     brand: "Dell",
//     ram: "16GB",
//     color: "Black",
//     processor: "i5"
// };


// - What to do:
// 1. Extract name and price.
// 2. Collect all remaining properties using rest.
// 3. Print all variables.

// Part 4: JSON and JSON.stringify() — 6 Tasks
// Remember:
// - JSON stands for JavaScript Object Notation.
// - JSON.stringify() converts a JavaScript value into a JSON-formatted string.
// - JSON.parse() converts a valid JSON string into a JavaScript value.
// Task 19. Convert Object into JSON String
// - Object:
// let student = {
//     name: "Amit",
//     age: 22,
//     city: "Pune"
// };


// - What to do:
//   1. Convert the object into a JSON string using JSON.stringify().
//   2. Print the result.
//   3. Check its data type using typeof.
// - Expected output:
// {"name":"Amit","age":22,"city":"Pune"}
// string


// Task 20. Convert JSON String into Object
// - JSON string:
// let data = '{"name":"Priya","age":21,"course":"Python"}';


// - What to do:
//   1. Convert the string into a JavaScript object using JSON.parse().
//   2. Print the object.
//   3. Print the student's name.
//   4. Check its data type.
// - Expected output:
// { name: "Priya", age: 21, course: "Python" }
// Priya
// object


// Task 21. Stringify an Array
// - Array:
// let fruits = ["Apple", "Mango", "Banana"];


// - What to do:
// 1. Convert the array into a JSON string.
// 2. Print the result.
// 3. Check its data type.
// Task 22. Stringify with Formatting
// - Object:
// let employee = {
//     name: "Rahul",
//     salary: 40000,
//     department: "IT"
// };


// - What to do:
// 1. Use JSON.stringify().
// 2. Use the third argument to format the output with 4 spaces.
// 3. Print the formatted JSON string.
// Task 23. Convert Object to JSON and Back
// - Object:
// let product = {
//     name: "Mobile",
//     price: 15000,
//     brand: "Samsung"
// };


// - What to do:
// 1. Convert the object into a JSON string.
// 2. Convert that JSON string back into an object.
// 3. Print the new object's name and price.
// Task 24. JSON with Nested Objects
// - Object:
// let user = {
//     name: "Amit",
//     address: {
//         city: "Pune",
//         state: "Maharashtra"
//     },
//     skills: ["Python", "SQL", "JavaScript"]
// };


// - What to do:
// 1. Convert the complete object into a JSON string.
// 2. Convert it back into an object.
// 3. Print the city.
// 4. Print the second skill.

// Part 5: Shallow Copy — 5 Tasks
// Remember: A shallow copy creates a new outer object or array, but nested objects and arrays are still shared.
// Task 25. Shallow Copy Using Spread
// - Original array:
// let arr1 = [10, 20, 30, 40];


// - What to do:
//   1. Create a shallow copy using spread.
//   2. Add 50 to the copied array.
//   3. Print both arrays.
// - Expected output:
// [10, 20, 30, 40]
// [10, 20, 30, 40, 50]


// Task 26. Shallow Copy Using Object.assign()
// - Object:
// let student1 = {
//     name: "Amit",
//     age: 22
// };


// - What to do:
// 1. Create a new object using Object.assign().
// 2. Change the copied object's name to "Rahul".
// 3. Print both objects.
// 4. Check whether the original object changes.
// Task 27. Understand Nested Object Shallow Copy
// - Object:
// let employee1 = {
//     name: "Priya",
//     address: {
//         city: "Pune",
//         state: "Maharashtra"
//     }
// };


// - What to do:
// 1. Create a shallow copy using spread.
// 2. Change the copied object's name to "Sneha".
// 3. Change the copied object's city to "Mumbai".
// 4. Print both objects.
// 5. Observe which changes affect the original object.
// Task 28. Shallow Copy of Nested Array
// - Array:
// let arr1 = [10, 20, [30, 40, 50]];


// - What to do:
// 1. Create a shallow copy using spread.
// 2. Change the first element of the copied array to 100.
// 3. Change the first element of the nested array to 300.
// 4. Print both arrays.
// 5. Observe the difference.
// Task 29. Compare Original and Copied Objects
// - Object:
// let user1 = {
//     name: "Amit",
//     marks: [80, 90, 85]
// };


// - What to do:
// 1. Create a shallow copy.
// 2. Change the copied object's name.
// 3. Add a mark to the copied object's marks array.
// 4. Print both objects.
// 5. Explain why the marks array changes in both objects.

// Part 6: Deep Copy — 5 Tasks
// Remember: A deep copy creates a separate copy of nested objects and arrays too.
// Task 30. Deep Copy Using JSON Methods
// - Object:
// let student1 = {
//     name: "Amit",
//     age: 22,
//     address: {
//         city: "Pune"
//     }
// };


// - What to do:
// 1. Create a deep copy using JSON.parse() and JSON.stringify().
// 2. Change the copied object's name.
// 3. Change the copied object's city.
// 4. Print both objects.
// 5. Check whether the original object changes.
// Task 31. Deep Copy of Nested Array
// - Array:
// let arr1 = [10, 20, [30, 40, [50, 60]]];


// - What to do:
// 1. Create a deep copy using JSON methods.
// 2. Change 10 to 100.
// 3. Change 30 to 300.
// 4. Change 50 to 500.
// 5. Print both arrays.
// Task 32. Deep Copy Using structuredClone()
// - Object:
// let employee = {
//     name: "Rahul",
//     skills: ["Python", "SQL"],
//     address: {
//         city: "Pune"
//     }
// };


// - What to do:
// 1. Create a deep copy using structuredClone().
// 2. Add "JavaScript" to the copied skills array.
// 3. Change the copied city to "Mumbai".
// 4. Print both objects.
// 5. Check whether the original object changes.
// Task 33. Compare Shallow Copy and Deep Copy
// - Object:
// let product = {
//     name: "Laptop",
//     details: {
//         price: 50000,
//         specifications: {
//             ram: "16GB"
//         }
//     }
// };


// - What to do:
// 1. Create a shallow copy.
// 2. Create a deep copy using structuredClone().
// 3. Change the RAM in the shallow copy.
// 4. Change the price in the deep copy.
// 5. Print all three objects.
// 6. Identify which changes affect the original.
// Task 34. Deep Copy with Multiple Nested Properties
// - Object:
// let company = {
//     name: "ABC Technologies",
//     employees: [
//         {
//             name: "Amit",
//             skills: ["Python", "SQL"]
//         },
//         {
//             name: "Priya",
//             skills: ["Java", "HTML"]
//         }
//     ]
// };


// - What to do:
// 1. Create a deep copy.
// 2. Change the first employee's name.
// 3. Add a new skill to the second employee.
// 4. Print both objects.
// 5. Check whether the original object changes.

// Part 7: Mixed Advanced Practice — 6 Tasks
// Task 35. Merge and Destructure Arrays
// - Arrays:
// let a = [10, 20, 30];
// let b = [40, 50, 60];


// - What to do:
//   1. Merge both arrays using spread.
//   2. Extract the first two elements using destructuring.
//   3. Collect the remaining elements using rest.
// - Expected output:
// 10
// 20
// [30, 40, 50, 60]


// Task 36. Function with Rest and Spread
// - What to do:
//   1. Create a function named calculateTotal().
//   2. Accept multiple numbers using rest.
//   3. Calculate their sum.
//   4. Create an array containing [10, 20, 30, 40].
//   5. Pass the array elements to the function using spread.
// - Expected output:
// 100


// Task 37. Update Nested Object Using Spread
// - Object:
// let student = {
//     name: "Amit",
//     address: {
//         city: "Pune",
//         state: "Maharashtra"
//     }
// };


// - What to do:
// 1. Create a new object using spread.
// 2. Update the city to "Mumbai".
// 3. Keep the original object unchanged.
// 4. Do not directly modify the original nested address object.
// 5. Print both objects.


// Task 38. Destructure JSON Data
// - JSON string:
// let data = '{"name":"Sneha","age":22,"skills":["Python","SQL","HTML"]}';


// - What to do:
// 1. Convert the JSON string into an object.
// 2. Extract name and age.
// 3. Extract the first two skills using array destructuring.
// 4. Print all extracted values.

// Task 39. Copy, Update, and Convert
// - Object:
// let user = {
//     name: "Rahul",
//     age: 23,
//     address: {
//         city: "Pune"
//     }
// };


// - What to do:
// 1. Create a deep copy.
// 2. Update the copied user's age to 24.
// 3. Update the copied city to "Mumbai".
// 4. Convert the copied object into a JSON string.
// 5. Print the original object and JSON string.

// Task 40. Mini Project — Student Management
// - Create an array of student objects:
// let students = [
//     {
//         name: "Amit",
//         age: 21,
//         marks: [80, 85, 90]
//     },
//     {
//         name: "Priya",
//         age: 22,
//         marks: [90, 95, 88]
//     },
//     {
//         name: "Rahul",
//         age: 20,
//         marks: [70, 75, 80]
//     }
// ];

// console.log(b);
// console.log(c);

// // - What to do:
// // 1. Extract the first student's name and age using destructuring.
// let [a,b,c]=students
// console.log(a);
// console.log(a.name);
// console.log(a.marks);
console.table(students);

// // 2. Extract the first two marks using destructuring.
// let [e,f,g]=a.marks
// console.log(e,f);
// 3. Create a shallow copy of the students array.

// 4. Create a deep copy of the students array.
// 5. Update the first student's marks in the deep copy.
// 6. Convert the deep-copied array into a JSON string.
// 7. Print the original array, deep copy, and JSON string.