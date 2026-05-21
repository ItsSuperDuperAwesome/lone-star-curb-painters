const callBtn = document.getElementById("callBtn");
const textBtn = document.getElementById("textBtn");
const quoteForm = document.getElementById("quoteForm");

callBtn.href = `tel:${SITE_CONFIG.phoneNumber}`;
textBtn.href = `sms:${SITE_CONFIG.phoneNumber}`;

quoteForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(quoteForm);

  const name = formData.get("name");
  const phone = formData.get("phone");
  const address = formData.get("address");
  const message = formData.get("message");

  const textMessage = `Quote request from ${name}%0APhone: ${phone}%0AAddress: ${address}%0AMessage: ${message}`;

  window.location.href = `sms:${SITE_CONFIG.phoneNumber}?body=${textMessage}`;
});