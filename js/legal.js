(function () {
  "use strict";
  const S = window.SALON;
  document.querySelectorAll("[data-nom]").forEach((n) => (n.textContent = S.nom[n.dataset.nom] || ""));
  document.querySelectorAll("[data-legal]").forEach((n) => {
    const valeur = S.legal[n.dataset.legal];
    if (!valeur) return;
    n.textContent = valeur;
    n.classList.remove("champ");
  });
  document.title = document.querySelector("h1").textContent + " — " + [S.nom.script, S.nom.capitales].filter(Boolean).join(" ");
})();
