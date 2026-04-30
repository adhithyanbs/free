// 🔐 Admin password
const ADMIN_PASSWORD = "dee4";

// protect dashboard
let pass = prompt("Enter Admin Password:");
if (pass !== ADMIN_PASSWORD) {
  alert("Access Denied");
  window.location.href = "login.html";
}

// load users
function loadUsers() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let table = document.getElementById("tableBody");

  if (users.length === 0) {
    table.innerHTML = "<tr><td colspan='4'>No Data</td></tr>";
    return;
  }

  table.innerHTML = "";

  users.forEach((user, index) => {
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${user.id}</td>
        <td>${user.password}</td>
        <td>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// delete user
function deleteUser(index) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  loadUsers();
}

// clear all
function clearAll() {
  if (confirm("Delete all data?")) {
    localStorage.removeItem("users");
    loadUsers();
  }
}

window.onload = loadUsers;