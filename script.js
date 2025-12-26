const colorBox = document.getElementById("color-box");
const button = document.getElementById("change-color-btn");

const colors = [
    "red",
    "blue", "lighblue", "gold", "navy","green", "yellow", "orange", "purple", "pink", "black", "gray","brown"
];

function getRandomColor() {
  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
}

button.addEventListener("click", function () {
  colorBox.style.backgroundColor = getRandomColor();
});