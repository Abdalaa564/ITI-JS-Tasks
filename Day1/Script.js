// 'use strict'
// var y;
// console.log(y);


console.log(y); // y is not defined        ReferenceError

console.log("+++++++++++++++++++++");

var x=10;
var y = 20;
console.log(y-x*2);
console.log("+++++++++++++++++++++");

var y;
console.log(typeof y);
console.log("+++++++++++++++++++++");

var x ="1";
var y = 2;
console.log(x+y);  //concatenation   = "12"
console.log("+++++++++++++++++++++");

var x = 1;
var y = true;
console.log(x+y);
console.log("+++++++++++++++++++++");

var x = 12;
var y = "6";
console.log(x/y);
console.log("+++++++++++++++++++++");

console.log(15 + 3 + "number");
console.log("number" + 15 + 3);
console.log("+++++++++++++++++++++");

var x = false;
var y = !!x;    // Boolean    !x = true       !!x = false
console.log(y);   
console.log("+++++++++++++++++++++");

var x = false;
console.log(typeof x ==0)  // boolean == 0 ~~~ false       boolean != 0
console.log("+++++++++++++++++++++");

var arr = [1,2,3,4,5,6,7,8,9]
for(let i = 0; i< arr.length; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

console.log("+++++++++++++++++++++");

window.alert("Welcome to my site")
var a = window.prompt("Enter Your name:")
document.write("Welcome " + a + "!<br>");
