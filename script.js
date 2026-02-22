const select = document.getElementById("brainrotSelect");
const resultSpan = document.getElementById("result");

// remplir le menu déroulant avec la base de données
for (const name in brainrots) {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = `${name} (${brainrots[name].rarity})`;
  select.appendChild(option);
}

function calculer() {
  const selectedBrainrot = select.value;
  let total = brainrots[selectedBrainrot].base;

  const checkboxes = document.querySelectorAll(".mutations input");

  checkboxes.forEach(box => {
    if (box.checked) {
      total *= Number(box.value);
    }
  });

  resultSpan.textContent = total.toFixed(2);
}
