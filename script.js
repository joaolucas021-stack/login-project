const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");
const toggleTheme = document.getElementById("themeToggle");

// mostrar senha
togglePassword.addEventListener("click", () => {
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
});

// carregar tema salvo
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  toggleTheme.textContent = "☀️";
}

// alternar tema
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleTheme.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    toggleTheme.textContent = "🌙";
  }
});