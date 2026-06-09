const themeStyle = document.querySelector("#theme-style");
const darkmodeToggle = document.querySelector("#darkmode-toggle");

if (localStorage.getItem("theme") === "dark") {
  themeStyle.href = "css/dark.css";
  darkmodeToggle.checked = true;
} else {
  themeStyle.href = "css/light.css";
  darkmodeToggle.checked = false;
}

darkmodeToggle.addEventListener("change", function () {
  if (darkmodeToggle.checked) {
    themeStyle.href = "css/dark.css";
    localStorage.setItem("theme", "dark");
  } else {
    themeStyle.href = "css/light.css";
    localStorage.setItem("theme", "light");
  }
});
