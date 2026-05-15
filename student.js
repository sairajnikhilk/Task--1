// script.js

const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();
// inputs
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    //error
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");
    let courseError = document.getElementById("courseError");
    let passwordError = document.getElementById("passwordError");
    let confirmError = document.getElementById("confirmError");

    let successMessage =
    document.getElementById("successMessage");

    // Clear old errors
    nameError.innerText = "";
    emailError.innerText = "";
    phoneError.innerText = "";
    courseError.innerText = "";
    passwordError.innerText = "";
    confirmError.innerText = "";
    successMessage.innerText = "";

    let valid = true;

    // Empty Validation
    if(fullname === ""){
        nameError.innerText = "Full name is required";
        valid = false;
    }

    // Email Validation
    let emailPattern =
    /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(email === ""){
        emailError.innerText = "Email is required";
        valid = false;
    }
    else if(!email.match(emailPattern)){
        emailError.innerText = "Invalid email format";
        valid = false;
    }

    // Phone Validation
    let phonePattern = /^[0-9]{10}$/;

    if(phone === ""){
        phoneError.innerText = "Phone number required";
        valid = false;
    }
    else if(!phone.match(phonePattern)){
        phoneError.innerText =
        "Enter valid 10-digit number";
        valid = false;
    }

    // Course Validation
    if(course === ""){
        courseError.innerText = "Select a course";
        valid = false;
    }

    // Password Validation
    if(password.length < 6){
        passwordError.innerText =
        "Password must be at least 6 characters";
        valid = false;
    }

    // Confirm Password
    if(password !== confirmPassword){
        confirmError.innerText =
        "Passwords do not match";
        valid = false;
    }

    // Success
    if(valid){

        successMessage.innerText =
        "Registration Successful!";

        // Store Multiple Users
        let students =
        JSON.parse(localStorage.getItem("students")) || [];

        let studentData = {
            fullname,
            email,
            phone,
            course
        };

        students.push(studentData);

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        form.reset();
    }

});

// Show / Hide Password
function togglePassword(id, element){

    let input = document.getElementById(id);

    if(input.type === "password"){

        input.type = "text";

        element.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';
    }
    else{

        input.type = "password";

        element.innerHTML =
        '<i class="fa-solid fa-eye"></i>';
    }
}

// Dark / Light Theme Toggle
const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", ()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';
    }
    else{
        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

});