document.addEventListener("DOMContentLoaded", () => {
  const chest = document.getElementById("chest");
  const treasureText = document.getElementById("treasure-text");

  chest.addEventListener("click", () => {
    chest.src = "images/chest_open.png";
    treasureText.classList.remove("hidden");
  });
});
