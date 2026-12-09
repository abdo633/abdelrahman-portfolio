// Change your name here if you want. It updates everywhere on the page.
const NAME = "Abdelrahman Alsaeed";
document.querySelectorAll(".name").forEach(el => el.textContent = NAME);
document.title = NAME + " | PHP & Laravel Developer";
document.getElementById("year").textContent = new Date().getFullYear();

// Dark / light mode. The first visit uses the phone or computer setting,
// after that the button choice is saved.
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});
