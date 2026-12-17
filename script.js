const openBtn = document.getElementById("openBtn");
const firstScreen = document.getElementById("firstScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const readBtn = document.getElementById("readBtn");
const birthdayMessage = document.getElementById("birthdayMessage");

openBtn.addEventListener("click", () => {
    firstScreen.style.display = "none";
    envelopeScreen.style.display = "block";
});

envelope.addEventListener("click", () => {
    envelope.classList.add("open");
});

readBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    birthdayMessage.style.display = "block";
});