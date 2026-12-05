const strengthBars = document.querySelectorAll(".strength-meter span");
const strengthText = document.querySelector(".strength-text");
const createPassword = document.getElementById("createPassword");

const container = document.querySelector(".container"),
  pwShowHide = document.querySelectorAll(".showHidePw"),
  pwFields = document.querySelectorAll(".password"),
  signUp = document.querySelectorAll(".signup-link"),
login = document.querySelectorAll(".login-link");
const email = document.getElementById("signupEmail");
const phone = document.getElementById("phone");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("termCon");
const signupForm = document.getElementById("signupForm");
const successMessage = document.getElementById("successMessage");


const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const confirmError = document.getElementById("confirmError");
const termsError = document.getElementById("termsError");

const forms = document.querySelector(".forms");

  

// Show and hide password
pwShowHide.forEach((eyeIcon) => {
  eyeIcon.addEventListener("click", () => {
    pwFields.forEach((pwField) => {
      if (pwField.type === "password") {
        pwField.type = "text";

        pwShowHide.forEach((icon) => {
          icon.classList.replace("uil-eye-slash", "uil-eye");
        });
      } else {
        pwField.type = "password";

        pwShowHide.forEach((icon) => {
          icon.classList.replace("uil-eye", "uil-eye-slash");
        });
      }
    });
  });
});

// Open signup form
signUp.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    container.classList.add("active");
  });
});



// Open login form
login.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    container.classList.remove("active");
  });
});

// Password strength meter
function myPassword() {
    var pass = document.getElementById("createPassword").value;

    var regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,}$/;

    var message;
    var color;
    var strength;

    if (pass.length === 0) {
        message = "Password strength";
        color = "#ccc";
        strength = 0;
    }
    else if (regex.test(pass)) {
        message = "Strong Password";
        color = "green";
        strength = 3;
    }
    else if (pass.length >= 8) {
        message = "Medium Password";
        color = "orange";
        strength = 2;
    }
    else {
        message = "Weak Password";
        color = "red";
        strength = 1;
    }

    strengthText.textContent = message;
    strengthText.style.color = color;

    for (var i = 0; i < strengthBars.length; i++) {
        if (i < strength) {
            strengthBars[i].style.backgroundColor = color;
        }
        else {
            strengthBars[i].style.backgroundColor = "#ccc";
        }
    }
}


email.addEventListener("input", function () {
    if (email.validity.valid) {
        emailError.textContent = "";
    } else {
        emailError.textContent = "Please enter a valid email";
    }
});

phone.addEventListener("input", function () {
    if (phone.validity.valid) {
        phoneError.textContent = "";
    } else {
        phoneError.textContent = "Enter a valid 10-digit phone number";  
    }
});

confirmPassword.addEventListener("input", function () {
    if (createPassword.value === confirmPassword.value) {
        confirmError.textContent = "";
    } else {
        confirmError.textContent = "Passwords do not match";
    }
});

terms.addEventListener("change", function () {
    if (terms.checked) {
        termsError.textContent = "";
    } else {
        termsError.textContent = "Please accept terms and conditions";
    }
});

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    successMessage.textContent = "Signup Successful!";
});




function adjustHeight() {
    const activeForm = container.classList.contains("active")
        ? document.querySelector(".form.signup")
        : document.querySelector(".form.login");

    forms.style.height = activeForm.offsetHeight + "px";
}

signUp.forEach(link => {
    link.addEventListener("click", adjustHeight);
});

login.forEach(link => {
    link.addEventListener("click", adjustHeight);
});

const observer = new ResizeObserver(adjustHeight);

document.querySelectorAll(".form").forEach(form => {
    observer.observe(form);
});

window.addEventListener("resize", adjustHeight);
window.addEventListener("load", adjustHeight);

adjustHeight();
