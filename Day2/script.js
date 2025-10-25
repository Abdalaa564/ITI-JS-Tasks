
// var a = [[1, 2, 1, 24], [8, 11, 9, 4], [7, 0, 7, 27], [7, 4, 28, 14], [3, 10, 26, 7]];

// for (var i = 0; i < a.length; i++) {
//     console.log("row " + i);

//     for (var j = 0; j < a[i].length; j++) {
//         console.log( a[i][j]);
//     }
// }
// console.log("+++++++++++++++++++++")

// var arrayWithDuplicate = ["Apple", "banana", "apple", 2,4,2,8,4,8,7,3,6];
//     var a = arrayWithDuplicate.map(x => typeof x === 'string' ? x.toLowerCase() : x);
//     var result = Array.from(new Set(a));
// console.log(result);

// console.log("+++++++++++++++++++++")

// // var arr = [1,2,3,4,5,6,7,8,9,10,11]
// // for(i in arr){
// //     console.log(i)
// // }

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// console.log("+++++++++++++++++++++")

// let baseNumber = 2;
// let exponent = 3;
// let t = 1;

// for(var i = 1; i <= exponent; i++){
//     t *= baseNumber;
// }
//     console.log(t);
// console.log("+++++++++++++++++++++")
//     //factorial n! = n × (n - 1) × (n - 2) × ... × 1

// function factorial(n){
// let result =1

//     for(let i = 1; i <= n; i++){
//         result *= i;
//     }
//     return result;
// }

// console.log(factorial(4));
// console.log(factorial(5));
// console.log(factorial(7));
// console.log("+++++++++++++++++++++")


// // alert("Welcome to my first site");
// console.log("+++++++++++++++++++++")


// function exchangeEgyPound(n){
//     const exchange = 30.93;
//     let d = n/exchange;
//     return d.toFixed(1);
// }

// console.log(exchangeEgyPound(2000));  //64.7
// console.log(exchangeEgyPound(340));  //11
// console.log("+++++++++++++++++++++")

// function printNumbers(){
//     for(let i = 1; i< 20; i++) {
//         if (i % 2 === 0) {
//             console.log(i);
//             console.log("I'm even");
//         }
//     }

// }

console.log("+++++++++++++++++++++")

let name = window.prompt("Enter Your name:");
let birthYear = prompt("Enter your birth year:");
let mobile = prompt("Enter your mobile number:");
let color = prompt("Choose a color (red, green, or blue):");

let isNameValid = Number(name);
let isMobileValid = Number(mobile) && mobile.length === 11;

birthYear = Number(birthYear);
let isBirthYearValid = birthYear > 1900;
let c = color.toLowerCase();
let isColorValid = c === "red" || c === "green" || c === "blue";


let age = new Date().getFullYear() - birthYear;

let o = document.querySelector(".output");

if (isNameValid && isMobileValid && isBirthYearValid && isColorValid) {
    o.style.color = color
    o.innerHTML = `Welcome ${name}<br>Your age is ${age} years old.<br>Mobile: ${mobile}`;

//     // }
// console.log("+++++++++++++++++++++")
//     function equalFunc(x, y, z){
//         if(x === y && y === z){
//             return 3;
//         }else if (x === y || x === z || y === z){
//             return 2;
//         }else {
//         return 0;
//         }
//     }
// console.log(equalFunc(3, 4, 3));
// console.log(equalFunc(1, 1, 1));
// console.log(equalFunc(3, 4, 1));

// console.log("+++++++++++++++++++++")

// let input = prompt("Enter a number:");

// let number = Number(input);
// let sum = 0;

// if (number === 0|| sum > 50) {
//     alert("You cancelled or entered nothing. Exiting...");
// }

// alert("Total sum" + sum);

// console.log("+++++++++++++++++++++")

// // let nam = prompt("Enter your name");

// for (let i = 1; i<= 6; i++) {
//     const q = document.createElement(`h${i}`);
//     q.textContent = `hi ${nam}`;
//     document.body.appendChild(q);
// }
