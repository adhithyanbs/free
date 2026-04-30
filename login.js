function login() {
  const id = document.getElementById("idInput").value;
  const password = document.getElementById("passwordInput").value;

  if (!id || !password) {
    document.getElementById("msg").innerText = "Enter details!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  users.push({ id, password });

  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("msg").innerText = "Submitted!";
}

function togglePassword() {
  const input = document.getElementById("passwordInput");
  const eye = document.querySelector(".eye");

  if (input.type === "password") {
    input.type = "text";
    eye.textContent = "🙈";
  } else {
    input.type = "password";
    eye.textContent = "👁️";
  }
}