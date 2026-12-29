/** Keep one button pressed. Setting the choice from the page is silent. */
export function mountChoice(host, value, onChange) {
  const buttons = [...host.querySelectorAll("button[data-value]")];
  function select(next) {
    host.value = next;
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.value === next));
  }
  select(value);
  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.dataset.value === host.value) return;
      select(button.dataset.value);
      onChange(host.value);
    });
  }
  return select;
}

export function choiceButton(value, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.value = value;
  button.textContent = label;
  return button;
}

/** The picker writes the address before the page handles the language change. */
export function mountPageChoices(language, theme, onTheme) {
  const group = (id) => document.querySelector(`.page-choices [data-testid="${id}"]`);
  const setLanguage = mountChoice(group("language"), language.lang, (lang) => {
    document.querySelector("kazoku-language-picker").value = lang;
  });
  const setTheme = mountChoice(group("theme"), theme, onTheme);
  document.addEventListener("kazoku-languagechange", () => setLanguage(language.lang));
  document.addEventListener("kazoku-themechange", () => setTheme(document.documentElement.dataset.theme ?? "auto"));
}

/** Filter the current buttons, including new league names after a change of sport or language. */
export function searchChoices(input, host) {
  function filter() {
    const query = input.value.trim().toLowerCase();
    for (const button of host.children) button.hidden = !button.textContent.toLowerCase().includes(query);
  }
  input.addEventListener("input", filter);
  return filter;
}
