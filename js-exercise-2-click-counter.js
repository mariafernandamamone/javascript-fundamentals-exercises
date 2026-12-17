const clickCount = document.getElementById("clickCount");
const countBtn = document.getElementById("countBtn");

let clicks = 0;

countBtn.addEventListener("click", () => {
  clicks++;
  clickCount.textContent = `Clicks: ${clicks}`;
});
