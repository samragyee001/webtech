function validateLoginForm(){
    let username= document.getElementById("username").value.trim();
    let password= document.getElementById("password").value.trim();
    let isError = false;
    let rem = document.getElementById("remember_me");

    if(username == ""){
        isError = true;
    }
    if(username.length<6){
       document.getElementById("username_error").innerText="username must be at least 6 character long";
       return false;
    }

    if(password == ""){
        isError = true;
    }
    if (isError){
        document.getElementById("username_error").innerText="this field is required";
        document.getElementById("password_error").innerText="this field is required";
        return false;
    }
    if(!rem.checked == true){
        alert("check the box");
        return false;
    }
    return true;
    
}

function clearErrorMsg(field){
    if(field == "username"){
        document.getElementById("username_error").innerText="";
    }
    if(field == "password"){
        document.getElementById("password_error").innerText="";
    }

}
