const toggle = document.getElementById("languageToggle");
let language = "en";

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-en][data-ml]").forEach((element) => {
    element.innerHTML = element.dataset[next];
  });
  document.querySelectorAll("[data-en-placeholder][data-ml-placeholder]").forEach((element) => {
    element.placeholder = element.dataset[next === "en" ? "enPlaceholder" : "mlPlaceholder"];
  });
  toggle.textContent = next === "en" ? "മലയാളം" : "English";
}

toggle.addEventListener("click", () => setLanguage(language === "en" ? "ml" : "en"));

const form = document.getElementById("bookingForm");
const toast = document.getElementById("toast");
let toastTimer;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const pickup = document.getElementById("pickup").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const passengers = document.getElementById("passengers").value;
  const when = document.getElementById("when").value;

  if (!pickup || !destination) return;
  const message = language === "en"
    ? `Demo request created: ${pickup} → ${destination} · ${passengers} passenger(s). This frontend does not contact real drivers.`
    : `ഡെമോ അഭ്യർത്ഥന: ${pickup} → ${destination} · ${passengers} യാത്രക്കാർ. ഈ വെബ്സൈറ്റ് യഥാർത്ഥ ഡ്രൈവർമാരെ ബന്ധപ്പെടുന്നില്ല.`;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 5000);
});

document.querySelectorAll('a[href="#book"]').forEach((link) => {
  link.addEventListener("click", () => document.getElementById("pickup").focus());
});
