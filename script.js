function go(step) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("s" + step).classList.add("active");

  document.querySelectorAll(".dot").forEach((d, i) => {
    d.classList.toggle("active", i === step - 1);
  });

  if (step === 3) {
  const name = document.getElementById("nameInput").value.trim();

  document.getElementById("wishText").innerHTML =
    `✨ Happy New Year <span class="highlight">${name}</span>! 
     May this year bring success, peace & happiness 🎆`;
}

}

function share() {
  const text = document.getElementById("wishText").innerText;
  const url = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: "Happy New Year 🎉",
      text: text,
      url: url
    });
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`);
  }
}
function validateName() {
  const name = document.getElementById("nameInput").value.trim();
  const error = document.getElementById("errorMsg");
  const btn = document.getElementById("nextBtn");

  // Regex: only letters & spaces
  const namePattern = /^[A-Za-z ]+$/;

  if (name.length === 0) {
    error.innerText = "Name is required ✨";
    btn.disabled = true;
  } 
  else if (name.length < 3) {
    error.innerText = "Name must be at least 3 characters";
    btn.disabled = true;
  } 
  else if (!namePattern.test(name)) {
    error.innerText = "Only letters are allowed";
    btn.disabled = true;
  } 
  else {
    error.innerText = "";
    btn.disabled = false;
  }
}
