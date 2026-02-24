const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const suggestions = document.getElementById("suggestions");
const bruteForce = document.getElementById("brute-force");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", function(){
    passwordInput.type = this.checked ? "text" : "password";
});

passwordInput.addEventListener("input", function() {
    let password = passwordInput.value;
    let score = 0;
    suggestions.innerHTML = "";

    if(password.length >= 12) score += 25;
    else addSuggestion("Use at least 12 characters");

    if(/[A-Z]/.test(password)) score += 15;
    else addSuggestion("Add uppercase letters");

    if(/[a-z]/.test(password)) score += 15;
    else addSuggestion("Add lowercase letters");

    if(/[0-9]/.test(password)) score += 15;
    else addSuggestion("Add numbers");

    if(/[!@#$%^&*]/.test(password)) score += 20;
    else addSuggestion("Add special characters");

    updateStrength(score);
    calculateBruteForce(password);
});

function addSuggestion(text){
    let li = document.createElement("li");
    li.textContent = text;
    suggestions.appendChild(li);
}

function updateStrength(score){
    strengthBar.style.width = score + "%";

    if(score < 40){
        strengthBar.style.background = "red";
        strengthText.textContent = "Weak Password";
    }
    else if(score < 75){
        strengthBar.style.background = "orange";
        strengthText.textContent = "Medium Password";
    }
    else{
        strengthBar.style.background = "lime";
        strengthText.textContent = "Strong Password";
    }
}

function calculateBruteForce(password){
    if(password.length === 0){
        bruteForce.textContent = "";
        return;
    }

    let possibilities = Math.pow(94, password.length);
    let seconds = possibilities / 1e9; // 1 billion guesses/sec

    bruteForce.textContent = 
        "Estimated brute-force time: " + formatTime(seconds);
}

function formatTime(seconds){

    if(seconds < 60) return seconds.toFixed(2) + " seconds";

    let minutes = seconds / 60;
    if(minutes < 60) return minutes.toFixed(2) + " minutes";

    let hours = minutes / 60;
    if(hours < 24) return hours.toFixed(2) + " hours";

    let days = hours / 24;
    if(days < 30) return days.toFixed(2) + " days";

    let months = days / 30;
    if(months < 12) return months.toFixed(2) + " months";

    let years = months / 12;
    return years.toFixed(2) + " years";
}