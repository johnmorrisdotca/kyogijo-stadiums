// The build writes side-words.js: only the words these pages' header, footer and credits say, not the whole of words.js.
import { mountPageChoices } from "./choice-buttons.js";
import { WORDS } from "./side-words.js";

const root = document.documentElement;
const $ = (id) => document.getElementById(id);

function choose(id, value) {
  const field = $(id);
  if (field === null || field.value === value) return;
  field.value = value;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
}

const language = familyLanguage({ id: "kyogijo-stadiums", words: WORDS, onChange: (lang) => choose("language", lang) });
choose("language", language.lang);

const themeSwitch = () => {
  const theme = root.getAttribute("data-theme");
  choose("theme", theme === "light" || theme === "dark" ? theme : "auto");
};
new MutationObserver(themeSwitch).observe(root, { attributeFilter: ["data-theme"] });
const params = new URLSearchParams(location.search);
let kept = null;
try {
  kept = localStorage.getItem("johnmorrisdotca.theme");
} catch {
  // Without storage, the device's theme is followed.
}
const first = params.get("theme") ?? kept;
if (first === "light" || first === "dark") choose("theme", first);
mountPageChoices(language, $("theme")?.value ?? root.dataset.theme ?? "auto", (value) => {
  document.querySelector("kazoku-theme-switch").value = value;
  choose("theme", value);
});

// The page's way back (its own link, hidden) carries the choices home, so the header's Home link does too.
const back = $("back");
const pageHeader = document.querySelector("kazoku-page-header");
if (back !== null && pageHeader !== null) {
  const follow = () => pageHeader.setAttribute("home", back.getAttribute("href"));
  new MutationObserver(follow).observe(back, { attributeFilter: ["href"] });
  follow();
}
root.removeAttribute("data-first");
