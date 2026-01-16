const sumbit_btn = document.getElementById("submit");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    const password_inp = document.getElementById("password");
    if (password_inp.type === "password"){
        password_inp.type = "text";
    }
    else {
        password_inp.type = "password";
    }
})

sumbit_btn.addEventListener("click", () => {
    console.log("login");

    const username = document.getElementById("username").value;
    console.log(username);

    const password = document.getElementById("password").value;
    console.log(username);

    if (username == "ahmad2017" && password == "intergrity"){
        window.location.href = "home.html";
    }
    else {
        alert("Login Gagal");
        window.location.href = "login.html";
    }
})
