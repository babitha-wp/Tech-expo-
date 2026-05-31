function showMessage(){
    document.getElementById("msg").innerHTML =
    "🎉 Registration Successful!";
}
function openForm() {
  document.getElementById("registerForm").style.display = "block";
}

function closeForm() {
  document.getElementById("registerForm").style.display = "none";
}
function submitForm() {
    alert("Registration Successful!");
    document.getElementById("registerForm").style.display = "none";

}
const text = "Welcome to Technical Expo 2026";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

typeWriter();