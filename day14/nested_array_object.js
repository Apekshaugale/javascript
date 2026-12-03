// Task 1. Employee Management System

// let employees = [
//     {
//         id: 101,
//         name: "Amit",
//         department: "IT",
//         salary: 35000,
//         skills: ["Python", "SQL", "JavaScript"],
//         address: {
//             city: "Pune",
//             state: "Maharashtra"
//         }
//     },
//     {
//         id: 102,
//         name: "Priya",
//         department: "HR",
//         salary: 40000,
//         skills: ["Communication", "Excel", "Recruitment"],
//         address: {
//             city: "Mumbai",
//             state: "Maharashtra"
//         }
//     },
//     {
//         id: 103,
//         name: "Rahul",
//         department: "Developer",
//         salary: 45000,
//         skills: ["Java", "HTML", "CSS"],
//         address: {
//             city: "Nashik",
//             state: "Maharashtra"
//         }
//     }
// ];

// // What to do:
// // 1. Extract the first employee's name, salary, and department using destructuring.
// let [firste,seconde,thirde]=employees
// let {name,salary,department,...res}=firste
// console.log(name,salary,department)

// // 2. Extract the first two skills of the first employee.
// let [a,b,c]=firste.skills
// console.log(a);
// console.log(b);

// // 3. Extract the city and state using nested object destructuring.
// console.log(firste.address);
// console.log(firste.address.city);
// console.log(firste.address.state);

// console.log(seconde.address);
// console.log(seconde.address.city);
// console.log(seconde.address.state);

// // 4. Create a deep copy of the employees array.
// let copiedEmployees = structuredClone(employees);

// // 5. Change the first employee's salary to 50000 in the copied array.
// copiedEmployees[0].salary = 50000;


// // 6. Add "React" to the first employee's skills in the copied array.
// copiedEmployees[0].skills.push("React");
// // 7. Change the second employee's city to "Pune".
// copiedEmployees[1].address.city = "Pune";

// // 8. Print the original array and copied array.
// console.log( JSON.stringify(employees, null, 2));
// console.log( JSON.stringify(copiedEmployees, null, 2));


// Task 2. E-commerce Product Management
let products = [
    {
        productId: 1,
        productName: "Laptop",
        price: 50000,
        details: {
            brand: "Dell",
            color: "Black",
            specifications: {
                ram: "16GB",
                storage: "512GB SSD"
            }
        },
        reviews: [
            { user: "Amit", rating: 5 },
            { user: "Priya", rating: 4 }
        ]
    },
    {
        productId: 2,
        productName: "Mobile",
        price: 20000,
        details: {
            brand: "Samsung",
            color: "Blue",
            specifications: {
                ram: "8GB",
                storage: "128GB"
            }
        },
        reviews: [
            { user: "Rahul", rating: 4 },
            { user: "Sneha", rating: 5 }
        ]
    }
];

// Extract the first product's name and price.

let  [a,b,c,d]=products
console.log(a.productName,a.price);

// Extract the brand and color using nested destructuring.
console.log(a.details.brand);
console.log(a.details.color);

// Extract RAM and storage.
console.log(a.details.specifications.ram);
console.log(a.details.specifications.storage);

// Extract the first reviewer's name and rating.

// let {review,...res}=a
// console.log(review);
console.log(a.reviews);
let [e,f]=a.reviews
console.log(e.user);
console.log(e.rating);

// Create a shallow copy of the products array.



// Change the first product's price in the shallow copy to 45000.



// Observe whether the original product's price changes.



// Create a deep copy using structuredClone().
let copiedproducts = structuredClone(products);
console.log(copiedproducts);

// Change the first reviewer's rating in the deep copy to 3.
console.log(copiedproducts.reviews);



// Print the original, shallow copy, and deep copy.