let password = document.querySelector("#password");
let generateBtn = document.querySelector("#generateBtn");
let deleteBtn = document.querySelector("#deleteBtn");
let copyBtn = document.querySelector("#copyBtn");

let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"

generateBtn.addEventListener("click", ()=>{
    let length = 10;
    let newPass = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        let randomChar = characters[randomIndex];
        
        newPass += randomChar;
    }

    password.value = newPass;
});

deleteBtn.addEventListener("click", ()=>{
    password.value = "";
});

copyBtn.addEventListener("click", ()=>{
    if (password.value !== "") {

        navigator.clipboard.writeText(password.value);
        copyBtn.innerText = "Copied ✅";

        setTimeout(()=>{
            copyBtn.innerText = "Copy";
        }, 2000)  ;

    } else {

        alert("Generate the password first!");
    }
    
});