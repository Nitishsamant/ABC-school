function scrollToForm() {
  document.getElementById("admission").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("admissionForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("msg").innerText =
    "✅ Form Submitted Successfully! We will contact you soon.";
});