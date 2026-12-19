document.addEventListener("DOMContentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");
  const colorCode = document.getElementById("color-code");

  function getRandomColor() {
    const digits = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += digits[Math.floor(Math.random() * digits.length)];
    }
    return color;
  }

  changeColorBtn.addEventListener("click", function () {
    let color = getRandomColor();
    // Ensure a different displayed color on each click.
    while (color === colorCode.textContent) {
      color = getRandomColor();
    }
    colorBox.style.backgroundColor = color;
    colorCode.textContent = color;
  });
});
