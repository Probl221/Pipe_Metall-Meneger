const btn = document.getElementById("contactBtn");
const contacts = document.getElementById("contacts");

btn.addEventListener("click", () => {
  contacts.scrollIntoView({
    behavior: "smooth"
  });
});
