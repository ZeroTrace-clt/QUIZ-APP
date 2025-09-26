const loginUsername = document.getElementById("login-username");
const loginPassword = document.getElementById("login-password");
const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {
  const storedUser = JSON.parse(localStorage.getItem(loginUsername.value));

  if (storedUser && storedUser.password === loginPassword.value) {
    
    localStorage.setItem("currentUser", loginUsername.value);
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials!");
  }
});
