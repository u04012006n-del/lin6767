function showMessage() {
  alert("GOOD BOY🐶!!!\nJust click OK or Close my nigg@!🖕🏻");
  alert("Who's A GOOD BOY!🫦\nYes You Are🫵🏻!!!\nLast one just click it man!")
}

function openPopup() {
  const popup = document.getElementById("videoPopup");
  const video = document.getElementById("myVideo");

  popup.style.display = "flex";
  video.play();
}

function closePopup() {
  const popup = document.getElementById("videoPopup");
  const video = document.getElementById("myVideo");

  popup.style.display = "none";
  video.pause();
  video.currentTime = 0;
}


/* Click outside video close */
document.getElementById("videoPopup").addEventListener("click", function(e) {
  if (e.target === this) {
    closePopup();
  }
});
