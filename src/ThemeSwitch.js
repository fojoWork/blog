const select = document.getElementById("theme");
const storageKey = "selectedTheme";
const backgrounds = document.querySelectorAll(".background");
const headers = document.querySelectorAll(".header");

function applyTheme(theme) {
  let color = "#708090";
  let textColor = "";
  document.body.style.backgroundColor = "";
  document.body.style.color = "";

  switch (theme) {
    case "salmon":
      color = "#FFC0C0";
      document.body.style.backgroundColor = "white";
      document.body.style.color = "#111";
      break;
    case "yellow":
      color = "yellow";
      textColor = "#111";
      break;
    case "eyerape":
      color = "white";
      textColor = "#111";
      document.body.style.backgroundColor = "white";
      document.body.style.color = "#111";
      break;
    case "normal":
    default:
      color = "#708090";
      break;
  }

  const isLightBg = theme === "eyerape" || theme === "salmon";
  document.body.classList.toggle("light-bg", isLightBg);

  backgrounds.forEach((el) => {
    el.style.backgroundColor = color;
    el.style.color = textColor;
  });

  headers.forEach((el) => {
    el.style.color = isLightBg ? "#111" : "#FFFFFF";
  });
}

const saved = localStorage.getItem(storageKey);
if (saved !== null) {
  select.value = saved;
}

applyTheme(select.value);

select.addEventListener("change", () => {
  localStorage.setItem(storageKey, select.value);
  applyTheme(select.value);
});

