document.getElementById("loginBtn").addEventListener("click", function() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (email === "" || password === "") {
    message.style.color = "red";
    message.textContent = "Please fill all fields";
  } else {
    message.style.color = "green";
    message.textContent = "Login successful (demo)";
  }
});
