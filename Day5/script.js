
const fname = document.getElementById("fname");
const password = document.getElementById("pass");
const login = document.getElementById("login");
const user = localStorage.getItem("fname");
const pass = localStorage.getItem("pass");
const rememberMe = document.getElementById("rememberMe");

    
console.log("+++++++++++++++++++++++")

function saveData() {
    if (rememberMe.checked) {
        document.cookie = "username=" + fname.value;
        document.cookie = "password=" + pass.value;
    } else {
        document.cookie = "username=;";
        document.cookie = "password=;";
    }
}

window.onload = function () {
    const cookies = document.cookie.split("; ");
    let user = "", password = "";
    for (let i = 0; i < cookies.length; i++) {
        const [key, value] = cookies[i].split("=");
        if (key === "username") user = value;
        if (key === "password") password = value;
    }

    if (user && password) {
        fname.value = user;
        pass.value = password;
        rememberMe.checked = true;
        document.getElementById("demo").textContent = "Welcome " + user;
    }
};

// function saveData() {
//     console.log(rememberMe.checked);
//     if (rememberMe.checked){
//         const myObj = {username: fname.value, password: password.value}
//         const myJSON = JSONs.stringify(myObj);
//         localStorage.setItem("testJSON", myJSON);
//     }else {
//         localStorage.removeItem("testJSON");
//     }

// }

// window.onload = function () {
//     let text = localStorage.getItem("testJSON");
//     console.log(text);
//     if(text != null){
//     let obj = JSON.parse(text);
//         // console.log(obj);

//         fname.value = obj.username;
//         password.value = obj.password;
//     document.getElementById("demo").textContent = `Welcome ${obj.username}`;
//     }

// }

console.log("+++++++++++++++++++++++")
// import students from 'a.json' assert { type: 'json' };


// students.forEach(s => {
//     console.log(`${s.name}:${s.Age}:${s.IsLeader}:${s.name}: ${s.Skills.join(", ")}`);
// });

fetch('./a.json')
    .then(function(e){return e.json()} )
    .then(function (students) {
        var demo1 = document.getElementById('demo1');

        students.forEach(function(s){
        console.log(`${s.name}:${s.Age}:${s.IsLeader}:${s.Skills.join(', ')}`)

        
    }
    );
    })
    .catch(function(error) {
    console.error('JSON:', error);
    });

console.log("+++++++++++++++++++++++")

// fetch(`https://reqres.in/api/users/${id}`)

function getUserById() {
const id = document.getElementById("userIdInput").value;
        if (!id) {
            alert("Please enter a user ID");
            return;
        }

fetch(`https://reqres.in/api/users`,{headers:{"x-api-key": "reqres-free-v1"}})
    .then(function(res){return res.json()})
    .then(function(data) {
        const users = data.data;
        console.log(users)
        let oneUser = null;
        for (let i = 0; i < users.length; i++){
                if (users[i].id == id) {
                    oneUser = users[i];
                    break;
                }
            }
            if(oneUser){
            document.getElementById("userInfo").innerHTML = `
                <p>Name: ${oneUser.id} ${oneUser.first_name} ${oneUser.last_name}</p>
                <img src="${oneUser.avatar}" alt="Avatar" />
            `;
        } else {
            document.getElementById("userInfo").innerHTML = `<p>User not found.</p>`;
        }
    })
    .catch(err => console.error("Error:", err));
}