const WHATSAPP = "919370159765";   // shop number, country code first
const SERVICES = [
  ["Haircut", "Scissor and clipper cuts with a clean edge."],
  ["Beard trim and styling", "Shaped, lined up and tidied."],
  ["Clean shave", "A proper razor shave."],
  ["Head massage", "A relaxing oil massage."],
  ["Hair colour", "Colour and touch-ups."],
  ["Facial and clean-up", "Skin care for men."],
  ["Kids' haircut", "Gentle cuts for young customers."]
];

const list = document.getElementById("serviceList");
if (list) SERVICES.forEach(([n, d]) => list.insertAdjacentHTML("beforeend", `<li><strong>${n}</strong><span>${d}</span></li>`));
const select = document.getElementById("item");
if (select) SERVICES.forEach(([n]) => select.add(new Option(n)));

const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));

const form = document.getElementById("enquiry");
if (form) {
  const date = document.getElementById("date"), note = document.getElementById("formNote");
  date.min = new Date().toISOString().slice(0, 10);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form), name = d.get("name").trim(), phone = d.get("phone").replace(/\D/g, "").slice(-10);
    if (!name || !/^[6-9]\d{9}$/.test(phone) || !d.get("date") || !d.get("time")) {
      note.textContent = "Please add your name, a valid 10-digit mobile number, a date and a time.";
      return;
    }
    note.textContent = "Opening WhatsApp. The shop will confirm your slot.";
    const when = new Date(`${d.get("date")}T${d.get("time")}`).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    const text = `Hello Capital Saloon, I'd like to book: ${d.get("item")} on ${when}. Name: ${name}, mobile: ${phone}. ${d.get("msg").trim()}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}
document.getElementById("year").textContent = new Date().getFullYear();
