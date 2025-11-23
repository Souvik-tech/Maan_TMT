// Select all cards
const cards = document.querySelectorAll(".cardKn");
// Select all popups
const popups = document.querySelectorAll(".popup");
// Select all close buttons
const closes = document.querySelectorAll(".close");

// Show popup when card clicked
cards.forEach(card => {
  card.addEventListener("click", () => {
    const popupId = card.getAttribute("data-popup");
    document.getElementById(popupId).style.display = "flex";
  });
});

// Close popup on clicking X
closes.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".popup").style.display = "none";
  });
});

// Close popup when clicking outside content
popups.forEach(popup => {
  popup.addEventListener("click", e => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
});
