const words = {
  en: { label: "Sky", off: "Sky off", clear: "Clear", clouds: "Clouds", overcast: "Overcast" },
  ja: { label: "空", off: "空：なし", clear: "快晴", clouds: "雲あり", overcast: "曇り" },
};

export const SKIES = ["off", "clear", "clouds", "overcast"];

export function skySettings(sky) {
  return sky === "off" ? { sky: undefined, skyFolder: undefined } : { sky, skyFolder: "./skies" };
}

export function skyControl() {
  const label = document.createElement("label");
  label.id = "sky-row";
  label.hidden = true;
  label.className = "rv-quiet";
  const select = document.createElement("select");
  select.id = "sky";
  select.dataset.testid = "sky";
  for (const choice of SKIES) select.add(new Option("", choice));
  label.append(document.createElement("span"), select);
  return label;
}

export function skyWords(language) {
  const text = words[language] ?? words.en;
  document.querySelector("#sky-row span").textContent = text.label;
  for (const option of document.getElementById("sky").options) option.textContent = text[option.value];
}
