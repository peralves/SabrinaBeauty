(function () {
  "use strict";
  const S = window.SALON;
  const $ = (sel) => document.querySelector(sel);
  const nomComplet = [S.nom.script, S.nom.capitales].filter(Boolean).join(" ");
  const A_VENIR = "Bientôt communiqué";

  function el(tag, attrs, ...enfants) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    n.append(...enfants);
    return n;
  }

  /* ---- Nom, slogan, titre ---- */
  document.querySelectorAll("[data-nom]").forEach((n) => (n.textContent = S.nom[n.dataset.nom] || ""));
  document.querySelectorAll("[data-texte]").forEach((n) => {
    n.textContent = S[n.dataset.texte] || "";
    n.hidden = !n.textContent;
  });
  document.title = nomComplet + " — Ongles, regard, épilations";
  $("#annee").textContent = new Date().getFullYear();

  /* Favicon : reprend l'initiale du nom configuré */
  const icone = $('link[rel="icon"]');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#fff4e6"/><rect x="2" y="2" width="60" height="60" rx="12" fill="none" stroke="#9a5f43" stroke-width="4"/><text x="32" y="47" text-anchor="middle" font-family="Georgia, serif" font-size="46" font-weight="bold" fill="#6b3522">${nomComplet.charAt(0).toUpperCase()}</text></svg>`;
  icone.href = "data:image/svg+xml," + encodeURIComponent(svg);

  /* ---- Carte des soins ---- */
  const choisis = new Map(); // clé -> soin
  const duree = (m) => (m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : ""));
  const onglets = $(".onglets");
  const panneaux = $("#panneaux");

  S.prestations.forEach((cat, i) => {
    const onglet = el("button", { type: "button", role: "tab", id: "t-" + cat.id, "aria-controls": "p-" + cat.id }, cat.titre);
    onglets.append(onglet);

    const liste = el("ul", { class: "soins" });
    cat.soins.forEach((soin, j) => {
      const cle = cat.id + "-" + j;
      const bouton = el("button", { type: "button", class: "ajouter", "data-cle": cle, "aria-pressed": "false" }, el("span", {}, "Ajouter"), el("span", { class: "sr" }, " " + soin.nom));
      bouton.addEventListener("click", () => basculer(cle, soin));
      liste.append(
        el("li", {},
          el("div", { class: "soin-nom" }, el("h3", {}, soin.nom), el("p", {}, [soin.detail, duree(soin.duree)].filter(Boolean).join(" · "))),
          el("span", { class: "prix" }, soin.prix + " €"),
          bouton)
      );
    });
    panneaux.append(el("div", { role: "tabpanel", id: "p-" + cat.id, "aria-labelledby": "t-" + cat.id, class: "panneau" }, el("p", { class: "intro" }, cat.texte), liste));

    onglet.addEventListener("click", () => activer(i));
    onglet.addEventListener("keydown", (e) => {
      const total = S.prestations.length;
      const n = { ArrowRight: (i + 1) % total, ArrowLeft: (i - 1 + total) % total, Home: 0, End: total - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      activer(n);
      onglets.children[n].focus();
    });
  });

  function activer(index) {
    [...onglets.children].forEach((o, i) => {
      o.setAttribute("aria-selected", i === index);
      o.tabIndex = i === index ? 0 : -1;
      panneaux.children[i].hidden = i !== index;
    });
  }
  activer(0);
  $("#note-tarifs").hidden = !S.tarifsProvisoires;

  /* ---- Sélection ---- */
  function basculer(cle, soin) {
    choisis.has(cle) ? choisis.delete(cle) : choisis.set(cle, soin);
    rafraichir();
  }

  function rafraichir() {
    document.querySelectorAll(".ajouter").forEach((b) => {
      const on = choisis.has(b.dataset.cle);
      b.setAttribute("aria-pressed", on);
      b.firstChild.textContent = on ? "Ajouté" : "Ajouter";
    });
    const liste = $("#selection-liste");
    liste.replaceChildren(
      ...[...choisis].map(([cle, s]) => {
        const retirer = el("button", { type: "button", "aria-label": "Retirer " + s.nom }, "×");
        retirer.addEventListener("click", () => basculer(cle, s));
        return el("li", {}, el("span", {}, s.nom), el("span", {}, s.prix + " €"), retirer);
      })
    );
    const total = [...choisis.values()];
    $("#selection-vide").hidden = total.length > 0;
    $("#selection-total").hidden = total.length === 0;
    $("#total-duree").textContent = duree(total.reduce((a, s) => a + s.duree, 0));
    $("#total-prix").textContent = total.reduce((a, s) => a + s.prix, 0) + " €";
    $("#compteur").textContent = total.length;
    $("#compteur").hidden = total.length === 0;
    $("#compteur-texte").textContent = total.length ? " soins sélectionnés" : "";
  }

  /* ---- Demande de rendez-vous (WhatsApp, sinon e-mail) ---- */
  const champDate = $('input[name="jour"]');
  champDate.min = new Date().toLocaleDateString("sv-SE");

  $("#formulaire").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const jour = f.get("jour") ? new Date(f.get("jour") + "T12:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "à convenir";
    const texte = [
      "Bonjour, je souhaite prendre rendez-vous chez " + nomComplet + ".",
      "Prénom : " + f.get("prenom"),
      "Téléphone : " + f.get("telephone"),
      "Jour : " + jour + " (" + f.get("moment").toLowerCase() + ")",
      choisis.size ? "Soins : " + [...choisis.values()].map((s) => s.nom).join(", ") : "",
      f.get("message") ? "Message : " + f.get("message") : "",
    ].filter(Boolean).join("\n");

    const c = S.contact;
    const retour = $("#retour");
    if (c.whatsapp) {
      window.open("https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(texte), "_blank", "noopener");
      retour.textContent = "WhatsApp s’ouvre avec votre message : il reste à l’envoyer.";
    } else if (c.email) {
      location.href = "mailto:" + c.email + "?subject=" + encodeURIComponent("Demande de rendez-vous") + "&body=" + encodeURIComponent(texte);
      retour.textContent = "Votre messagerie s’ouvre avec la demande : il reste à l’envoyer.";
    } else {
      retour.textContent = "La réservation en ligne ouvrira bientôt : votre demande n’a pas été envoyée.";
    }
  });

  /* ---- Informations pratiques ---- */
  const c = S.contact;
  const lignes = (cible, elements) => {
    const n = $(cible);
    if (!elements.length) return (n.textContent = A_VENIR);
    n.replaceChildren(...elements.flatMap((x, i) => (i ? [el("br"), x] : [x])));
  };
  lignes("#info-adresse", [c.adresse, c.ville].filter(Boolean));
  lignes("#info-horaires", S.horaires.map(([j, h]) => j + " : " + h));
  lignes("#info-contact", [
    c.telephone && el("a", { href: "tel:" + c.telephone.replace(/\s/g, "") }, c.telephone),
    c.email && el("a", { href: "mailto:" + c.email }, c.email),
    c.instagram && el("a", { href: "https://instagram.com/" + c.instagram, target: "_blank", rel: "noopener" }, "@" + c.instagram),
  ].filter(Boolean));

  /* ---- Lumières au défilement (effets dans css/lumiere.css) ---- */
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-lumiere");
    const guetteur = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("allume");
        guetteur.unobserve(e.target);
      });
    }, { threshold: 0.25 });
    document.querySelectorAll(".tete, .niches li, .soins, .selection, .infos").forEach((n) => guetteur.observe(n));
  }

  /* ---- Données structurées pour les moteurs de recherche ---- */
  const fiche = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: nomComplet,
    description: "Institut de beauté : ongles, regard et épilations.",
    telephone: c.telephone || undefined,
    email: c.email || undefined,
    address: c.adresse && c.ville
      ? { "@type": "PostalAddress", streetAddress: c.adresse, postalCode: c.ville.split(" ")[0], addressLocality: c.ville.split(" ").slice(1).join(" "), addressCountry: "FR" }
      : undefined,
    sameAs: c.instagram ? ["https://instagram.com/" + c.instagram] : undefined,
  };
  document.head.append(el("script", { type: "application/ld+json" }, JSON.stringify(fiche)));

  /* ---- L'œil qui s'ouvre au survol de la cabine regard ---- */
  const oeil = $(".oeil");
  if (oeil) {
    const niche = oeil.closest("li");
    const trait = (classe) => oeil.querySelector("." + classe);
    const melange = (a, b, o) => a + (b - a) * o;

    // Œil gauche : coin interne en bas à gauche, coin externe relevé à droite
    // Cils : [position sur la paupière, x fermé, y fermé, x ouvert, y ouvert]
    const cils = [
      [0.3, -7, 9, -6, -9], [0.43, -4, 11, -2, -13], [0.54, -1, 13, 3, -16], [0.64, 3, 13, 8, -17],
      [0.73, 6, 13, 12, -16], [0.82, 9, 11, 15, -14], [0.9, 11, 8, 16, -10],
    ];

    // o = 0 : fermé, o = 1 : ouvert
    function dessiner(o) {
      const h1 = [36, melange(76, 43, o)], h2 = [melange(72, 70, o), melange(80, 34, o)]; // paupière haute
      const b1 = [melange(36, 40, o), melange(76, 74, o)], b2 = [melange(72, 76, o), melange(80, 72, o)]; // paupière basse
      const haut = `M20 62C${h1} ${h2} 98 54`;
      trait("haut").setAttribute("d", haut);
      trait("bas").setAttribute("d", `M20 62C${b1} ${b2} 98 54`);
      trait("contour").setAttribute("d", `${haut}C${b2} ${b1} 20 62Z`);
      trait("virgule").setAttribute("d", `M98 54q7 ${melange(0, -2, o)} 12 ${melange(-4, -9, o)}`);
      const point = (t, i) => (1 - t) ** 3 * [20, 62][i] + 3 * t * (1 - t) ** 2 * h1[i] + 3 * t * t * (1 - t) * h2[i] + t ** 3 * [98, 54][i];
      trait("cils").setAttribute("d", cils.map(([t, fx, fy, ox, oy]) => {
        const x = melange(fx, ox, o), y = melange(fy, oy, o);
        return `M${point(t, 0)} ${point(t, 1)}q${x * 0.15} ${y * 0.8} ${x} ${y}`;
      }).join(""));
      trait("sourcil").setAttribute("transform", `translate(0 ${-13 * o})`);
    }
    dessiner(0);
    const sansMouvement = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Un cycle : s'ouvre, reste ouvert, se referme, puis se repose
    const etapes = [[0, 0], [150, 0], [700, 1], [2300, 1], [2750, 0], [3800, 0]];
    let image = 0;
    let ouverture = 0;
    const animer = (depart) => (maintenant) => {
      const t = (maintenant - depart) % etapes[etapes.length - 1][0];
      const k = etapes.findIndex(([fin]) => fin > t);
      const [t0, v0] = etapes[k - 1];
      const [t1, v1] = etapes[k];
      const p = (t - t0) / (t1 - t0);
      ouverture = v0 + (v1 - v0) * p * p * (3 - 2 * p);
      dessiner(ouverture);
      image = requestAnimationFrame(animer(depart));
    };
    niche.addEventListener("mouseenter", () => {
      if (sansMouvement) return;
      cancelAnimationFrame(image);
      image = requestAnimationFrame((debut) => animer(debut)(debut));
    });
    niche.addEventListener("mouseleave", () => {
      cancelAnimationFrame(image);
      const de = ouverture;
      const fermer = (debut) => (maintenant) => {
        const p = Math.min(1, (maintenant - debut) / 250);
        ouverture = de * (1 - p);
        dessiner(ouverture);
        if (p < 1) image = requestAnimationFrame(fermer(debut));
      };
      image = requestAnimationFrame((debut) => fermer(debut)(debut));
    });
  }
})();
