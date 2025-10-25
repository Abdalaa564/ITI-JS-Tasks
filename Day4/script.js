// const button = document.getElementById('dateAndTime');

// document.getElementById("dateAndTime").onload = function() {myFunction()};

// window.onload = function () { // myFunction
//     setInterval(function() {
//         button.textContent = new Date().toLocaleString();
//     }, 1000);
// }


// console.log("++++++++++++++++++++++++++++++++");


// function EvenNumberAsStrings(e) {
//     let regular = /^[0-9]*[13579]$/;
//     return regular.test(e);
// }


// console.log(EvenNumberAsStrings("1"));
// console.log(EvenNumberAsStrings("2"));
// console.log(EvenNumberAsStrings("3"));
// console.log(EvenNumberAsStrings("4"));
// console.log(EvenNumberAsStrings("5"));
// console.log(EvenNumberAsStrings("6"));
// console.log(EvenNumberAsStrings("77"));
// console.log(EvenNumberAsStrings("88"));

console.log("++++++++++++++++++++++++++++++++");
    // const img = document.getElementById("as");

    // let arr = ["Posters/1.jpg","Posters/2.jpg","Posters/3.jpg","Posters/4.jpg","Posters/5.jpg","Posters/6.jpg"]
    // // img.src = "Posters/1.jpg"
    // let arrIndex = 0;

    // Startnow = setInterval(function() {
    //     next()

    // }, 1000);



// function previou(){
//     arrIndex--;
//     if (arrIndex >= arr.length) {
//         arrIndex = 0;
//     }
//     img.src = arr[arrIndex];
// }

// function next(){
//     arrIndex++;
//     if (arrIndex >= arr.length) {
//         arrIndex = 0;
//     }
//     img.src = arr[arrIndex];
// }

// function start(min,max){
//     return Math.floor(Math.random() * (max - min + 1)) + min}
//     img.src = arr[previou(0 , arr.length-1)]

// function stop(){
//     clearInterval(Startnow);
// }


console.log("++++++++++++++++++++++++++++++++");
let arr1 = "";

function calc(n) {
    arr1 += n;
    document.getElementById("display").value = arr1;
}
function eq() {
    try {
            document.getElementById("display").value = eval(arr1);
            arr1 = "";
    } catch (e) {
            document.getElementById("display").value = "Error";
            arr1 = "";
    }
}

    function clear() {
        arr1 = "";
        document.getElementById("display").value = "";
    }
// function s(x,y) {
//     return x + y;
// }
// function sq(x,y) {
//     try {
//             document.getElementById("display").value = eval(arr1);
//             arr1 = "";
//     } catch (e) {
//             document.getElementById("display").value = "Error";
//             arr1 = "";
//     }
//     }
// function sa(x,y) {
//     return x * y;
// }
// function sz(x,y) {
//     return x / y;
// }

// function sum(x,y){
//     var result = 0;
//     for (let i = 0; i < arguments.length; i++){
//         result += arguments[i]; 
//     } return result;}




    // function person(_id , _name) {
    //     this.ID = _id;
    //     this.Name = _name;
    //     this.Print = function () { return this.ID + " : " + this.Name; }
    // }
    // var ali = new person();

