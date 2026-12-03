// Category Filter Buttons (All / WhatsApp / TikTok)
const filterButtons = document.querySelectorAll(".filter-btn");
const sections = document.querySelectorAll("[data-category]");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selected = btn.getAttribute("data-filter");
    sections.forEach((sec) => {
      if (selected === "all" || sec.getAttribute("data-category") === selected) {
        sec.style.display = "block";
      } else {
        sec.style.display = "none";
      }
    });
  });
});

// Send Promotion Listing Request to WhatsApp (+256765038013) — Under 16 Not Allowed
const promoForm = document.getElementById("promoForm");
const formStatus = document.getElementById("formStatus");

promoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const groupName = document.getElementById("groupName").value;
  const age = Number(document.getElementById("age").value);
  const platform = document.getElementById("platform").value;
  const inviteLink = document.getElementById("inviteLink").value;
  const description = document.getElementById("description").value;

  if (age < 16) {
    formStatus.style.color = "#f87171";
    formStatus.textContent = "Sorry, if you are under 16 years old you are NOT allowed.";
    return;
  }

  const adminNumber = "256765038013";
  const message = `Hello Ramzak the Great Somalian (Hamza 🤫🤫),%0A*New Group / TikTok Promotion Request (Age: ${age})*%0AName: ${groupName}%0APlatform: ${platform}%0ALink: ${inviteLink}%0ADescription: ${description}`;

  formStatus.style.color = "#25d366";
  formStatus.textContent = "Opening WhatsApp to send your promotion listing...";
  window.open(`https://wa.me/${adminNumber}?text=${message}`, "_blank");
});