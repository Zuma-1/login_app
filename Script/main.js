var signUpBtn = document.querySelector("#signUp");
var addUserBtn = document.querySelector(".addUser");
var logInBtn = document.querySelector(".logInBtn");
var emailInput = document.querySelector("#floatingInput");
var passwordInput = document.querySelector("#floatingPassword");
var nameInput = document.querySelector("#floatingTextarea");
var showName = document.querySelector(".inputDiv");


var loggedin = document.querySelector(".loggedin");
var usersList;
if (localStorage.getItem("users")) {
    usersList = JSON.parse(localStorage.getItem("users"));
}
else {
    usersList = []
}

signUpBtn.addEventListener("click", function () {
    logInBtn.classList.add("d-none");
    addUserBtn.classList.remove("d-none");
    showName.classList.remove("d-none");
});

addUserBtn.addEventListener("click", function () {
    if (
        emailInput.value !== "" &&
        passwordInput.value !== "" &&
        nameInput.value !== ""
    ) {
        var user = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            password: passwordInput.value.trim(),
        };

        usersList.push(user);
        localStorage.setItem("users", JSON.stringify(usersList)); // Save to localStorage

        // UI Reset
        logInBtn.classList.remove("d-none");
        addUserBtn.classList.add("d-none");
        showName.classList.add("d-none");

        // Optional: Clear inputs
        nameInput.value = "";
        emailInput.value = "";
        passwordInput.value = "";
    } else {
        alert("Please fill in all fields.");
    }
});


logInBtn.addEventListener("click", function () {
    var Mail = emailInput.value.trim();
    var Pass = passwordInput.value.trim();
    var Name;
    for (var i = 0; i < usersList.length; i++) {
        if (Mail === usersList[i].email && Pass === usersList[i].password) {
            Name = usersList[i].name;
            
            localStorage.setItem("loggedInUser", Name); 
            window.location.href = "../pages/home.html"; 
            return;
        }
    }
    alert("Incorrect email or password.");
});