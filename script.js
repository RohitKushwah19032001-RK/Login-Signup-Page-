

function signUp(event) {
    event.preventDefault();
    const User = document.getElementById("signupUser").value;
    const Pass = document.getElementById("signupPass").value;
    
    if(User === "" ||  Pass === ""){
        alert("Required information not filled")
    }
    else {
        localStorage.setItem(User,Pass);
    alert("SignUp Successful");
    window.location.href = "login.html";
    }
}

    function login() {

    const User = document.getElementById("loginUser").value;
    const Pass = document.getElementById("loginPass").value;
    const storePass = localStorage.getItem(User);
    if(Pass === storePass){
        alert("Login Successfull!");
    }
    else if(User === "" || Pass === ""){
        alert("Required information not filled")
        
    }
    else{
        alert("Invalid Credentials");
    }
    }


