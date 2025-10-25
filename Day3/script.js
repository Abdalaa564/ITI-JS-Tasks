    // const textbox = document.getElementById("Input");
    // const Startclock = document.getElementById("Start");
    // const Stopclock = document.getElementById("Stop");
    // const clockDiv = document.getElementById("clock");




// textbox.addEventListener("keydown", myFunction);
// function myFunction(event) {
//     alert ("key pressed " + event.key);
// }

// textbox.addEventListener("mouseup", myFunction); //click
// function myFunction(event) {
//     const abd = {
//         0: "Left",
//         1: "Middle",
//         2: "Right" 
//     };
//     alert ("The " + abd[event.button]+" mouse button");
// }

// console.log("++++++++++++++++++++++++++++++++");

// // let Startnow;

// Startclock.addEventListener("click", function () {
//     // alert ("Clock Started " + new Date().toLocaleTimeString() ); //.getFullYear()
//     Startnow = setInterval(function() {
//         clockDiv.textContent = new Date().toLocaleTimeString();

//     }, 1000);
// });

// Stopclock.addEventListener("click", function () {
//     clearInterval(Startnow);
//     alert("Clock stopped");
// });
// console.log("++++++++++++++++++++++++++++++++");

// const imageclick = document.querySelectorAll('.click');
//     let count = 0;

// imageclick.forEach(function(imges) {
//     imges.addEventListener('click', function() {
//         count++;
//         alert("Your score is: " + count);
//     });
// });

// console.log("++++++++++++++++++++++++++++++++");

//     const a = Object.fromEntries(new URLSearchParams(window.location.search));
//     let firstName = a.firstName;
//     let lastName = a.lastName;

//     document.getElementById('welcome').textContent = "Welcome " + firstName + " " + lastName;

// console.log("++++++++++++++++++++++++++++++++");


// function loadedWin(){
//     as = window.open("", "_blank", "height=200, width=200");

//     window.setTimeout(function(){
//         as.document.write("<p>lorem fdgdfhgdhgdhgdsf</p>")
//     },
//     3000);
// }
// Stopclock.addEventListener("click", function () {
//     clearInterval(Startnow);
//     alert("Clock stopped");
// });
// console.log("++++++++++++++++++++++++++++++++");


    // setInterval(function() {
    //     window.scrollBy(0, 7);
    // }, 500);

console.log("++++++++++++++++++++++++++++++++");
    
    const name = document.getElementById("fname");
    // let isNameValid = isNaN(name);
    name.addEventListener("keydown", function(event) {
        const number = event.key;

        if (number >= 0 && number <= 9) {
            // alert("asdasfdsadfsad")
        event.preventDefault(); 
        }

    });

    // function ma (){
    //     return {id: 5};
    // }