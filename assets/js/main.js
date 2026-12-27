// Add your public contact details here; buttons appear on every page.
const EMAIL = "";   // e.g. "name@domain.com"
const FIVERR = "";  // your full Fiverr profile link

const links = document.querySelector("#contact-links");
[[FIVERR, "Message me on Fiverr", FIVERR], [EMAIL, "Email me", "mailto:" + EMAIL]].forEach(([value, label, href]) => {
  if (!value) return;
  const a = Object.assign(document.createElement("a"), { className: "button gold", textContent: label, href });
  links.prepend(a);
  document.querySelector("#contact-note").textContent = "Tell me what you want to build.";
});
const menu = document.querySelector(".menu"), nav = document.querySelector(".nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });
document.querySelector("#year").textContent = new Date().getFullYear();
if (!links.children.length) links.innerHTML = '<a class="button" href="https://github.com/Deeprows" target="_blank" rel="noopener">See my GitHub</a>';

// Paste your profile links between the quotes.
const FACEBOOK = "";
const LINKEDIN = "";
if (FACEBOOK) document.querySelectorAll(".social .fb").forEach(a => a.href = FACEBOOK);
if (LINKEDIN) document.querySelectorAll(".social .in").forEach(a => a.href = LINKEDIN);
