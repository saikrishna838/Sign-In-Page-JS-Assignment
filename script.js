let inputElement = document.getElementById("inputElement");
let passwordElement = document.getElementById("passwordElement");
let signInBtn = document.getElementById("signInBtn");
let messageText = document.getElementById("messageText");



function signIn() {
    let username = inputElement.value;
    let password = passwordElement.value;
    
    if (username === "") {
        messageText.textContent = "Please Enter Username";
    }else if (password === ""){
        messageText.textContent = "Please Enter Password";
    }else  {
        messageText.textContent = "Welcome";
    }
}