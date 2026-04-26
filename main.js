const elOverlay = document.querySelector(".overlay");
const elOpenBtn = document.querySelector(".menu-icon");
const elMenuText = document.querySelector(".menu-text");
const elCloseBtn = document.querySelector(".close-icon");

elOpenBtn.addEventListener("click", function () {
  elOverlay.classList.toggle("show");
  if (elOverlay.classList.contains("show")) {
    elOverlay.style.display = "flex";
  } else {
    elOverlay.style.display = "none";
  }
});

elMenuText.addEventListener("click", function () {
  elOverlay.classList.toggle("show");
  if (elOverlay.classList.contains("show")) {
    elOverlay.style.display = "flex";
  } else {
    elOverlay.style.display = "none";
  }
});

elCloseBtn.addEventListener("click", function () {
  elOverlay.classList.remove("show");
  elOverlay.style.display = "none";
});
