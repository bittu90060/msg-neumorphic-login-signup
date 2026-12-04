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
createPassword.addEventListener("input", function () {
  const password = createPassword.value;

  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  let strength = 0;
  let color = "#ccc";
  let message = "Password strength";

  if (password.length === 0) {
    strength = 0;
  } else if (password.length < 8) {
    strength = 1;
    color = "#ef4444";
    message = "Password strength: Weak";
  } else if (
    password.length >= 12 &&
    hasUpper &&
    hasLower &&
    hasNumber &&
    hasSpecial
  ) {
    strength = 3;
    color = "#22c55e";
    message = "Password strength: Strong";
  } else {
    strength = 2;
    color = "#f59e0b";
    message = "Password strength: Medium";
  }

  strengthBars.forEach((bar, index) => {
    bar.style.backgroundColor =
      index < strength ? color : "#ccc";
  });

  strengthText.textContent = message;
  strengthText.style.color = color;
});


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

