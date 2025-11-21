function validateForm() {
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const gender = document.getElementById("gender").value.trim();
  const error = document.getElementById("error");

  if (!name || !email || !password || !gender) {
    error.textContent = "Please fill all fields!";
    return false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.textContent = "Invalid email format!";
    return false;
  }

  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters!";
    return false;
  }

  error.textContent = "";
  return true;
}
