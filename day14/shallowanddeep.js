//!shallow copy
// let copy=DeviceMotionEvent;

// !deep copy (using two ways)
// 1.let copy=JSON.parse(JSON.stringify(movie))
// 2.let copy=structuredClone(movie)

// let movie={
//     name:"Ramayana",
//     director:"Nitesh Tiwari",language:{
//         lang1:"Hindi",lang2:"ENglish"
//     }
// }


// ceiland floor

//!otp generate
// let genotp=(no)=>{if (no>=1000){
//     return no
// }
// else{
//     genotp(no)
// }}
// let otp=genotp(Math.ceil(Math.random()*10000))
// console.log(otp);



// Date()

let obj = new Date()
console.log(obj.getTime());//unix Time format 1sec = 1000milisec
console.log(obj.getMinutes());
console.log(obj.getHours());
console.log(obj.getSeconds());
console.log(obj.getMilliseconds());
console.log(obj.getDate());
console.log(obj.getDay());// index wise sunday=0 , saturday=6
console.log(obj.getMonth());// index wise jan=0,dec=11
console.log(obj.getFullYear());





//switch case day 
let day = prompt("Enter day :");

switch (day) {
    case "0":
        console.log("Sunday");
        break;
    case "1":
        console.log("Monday");
        break;
    case "2":
        console.log("Tuesday");
        break;
    case "3":
        console.log("Wednesday");
        break;
    case "4":
        console.log("Thursday");
        break;
    case "5":
        console.log("Friday");
        break;
    case "6":
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day! Please enter a number between 0 and 6.");
}






// switch case month
let month = prompt("Enter Month :");

switch (month) {
    case "0":
        console.log("Jan");
        break;
    case "1":
        console.log("Feb");
        break;
    case "2":
        console.log("Mar");
        break;
    case "3":
        console.log("April");
        break;
    case "4":
        console.log("May");
        break;
    case "5":
        console.log("June");
        break;
    case "6":
        console.log("July");
        break;
    case "7":
        console.log("Aug");
        break;
    case "8":
        console.log("Sep");
        break;
    case "9":
        console.log("Oct");
        break;
    case "10":
        console.log("Nov");
        break;
    case "11":
        console.log("Dec");
        break;
    
       
   
    default:
        console.log("Invalid Month! Please enter a number between 0 and 11.");
}

