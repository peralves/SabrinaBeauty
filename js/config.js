/* =========================================================
   CONFIGURATION DU SALON
   Tout ce qui est susceptible de changer se modifie ICI,
   puis on enregistre et on recharge la page.
   ========================================================= */
window.SALON = {

  /* ---- NOM DU SALON -------------------------------------
     "script" = la partie en écriture manuscrite
     "capitales" = la partie en majuscules (peut rester vide "")
     Exemples :
       { script: "Sabrina",   capitales: "Beauty" }
       { script: "Belle en Soi", capitales: "Esthétique" }
       { script: "L'Atelier", capitales: "Féminin" }
       { script: "Éclat",     capitales: "de Beauté" }            */
  nom: { script: "Sabrina", capitales: "Beauty" },

  slogan: "Le soin devient un rituel",

  /* ---- ÉTAT ---------------------------------------------
     Texte affiché en haut de page. Mettre "" une fois ouvert. */
  annonce: "Ouverture prochaine",

  /* ---- CONTACT ------------------------------------------
     Laisser "" tant que l'information n'est pas connue :
     le site affiche alors « Bientôt communiqué ».             */
  contact: {
    telephone: "",        // ex. "06 12 34 56 78"
    whatsapp: "",         // format international sans + : "33612345678"
    email: "",            // ex. "bonjour@monsalon.fr"
    instagram: "",        // ex. "monsalon" (sans @)
    adresse: "",          // ex. "12 rue des Fleurs"
    ville: "",            // ex. "75000 Paris"
  },

  horaires: [
    // [ jour, horaires ]  — à remplir, ex. ["Mardi – Vendredi", "9h30 – 19h"]
  ],

  /* ---- PRESTATIONS --------------------------------------
     ⚠ Tarifs et durées INDICATIFS, à remplacer par les vrais.
     Mettre tarifsProvisoires à false une fois validés.        */
  tarifsProvisoires: true,

  prestations: [
    {
      id: "ongles",
      titre: "Ongles",
      texte: "Des mains soignées, une couleur qui tient, une forme qui vous ressemble.",
      soins: [
        { nom: "Manucure rituelle", detail: "Limage, cuticules, modelage des mains", duree: 45, prix: 28 },
        { nom: "Vernis semi-permanent", detail: "Mains, préparation comprise", duree: 45, prix: 35 },
        { nom: "Pose complète gel", detail: "Extensions et couleur au choix", duree: 105, prix: 60 },
        { nom: "Remplissage gel", detail: "Entretien toutes les trois semaines", duree: 75, prix: 45 },
        { nom: "Beauté des pieds", detail: "Soin complet et semi-permanent", duree: 60, prix: 48 },
      ],
    },
    {
      id: "regard",
      titre: "Regard",
      texte: "Cils et sourcils dessinés avec mesure, pour un regard ouvert et naturel.",
      soins: [
        { nom: "Rehaussement de cils", detail: "Courbure et teinture", duree: 60, prix: 55 },
        { nom: "Extensions cil à cil", detail: "Effet naturel, pose complète", duree: 120, prix: 75 },
        { nom: "Volume russe", detail: "Densité et légèreté, pose complète", duree: 150, prix: 95 },
        { nom: "Brow lift", detail: "Discipline, teinture et épilation", duree: 45, prix: 45 },
        { nom: "Restructuration sourcils", detail: "Épilation et dessin de la ligne", duree: 20, prix: 15 },
      ],
    },
    {
      id: "epilations",
      titre: "Épilations",
      texte: "Une cire douce, des gestes précis, une peau nette et apaisée.",
      soins: [
        { nom: "Lèvre ou menton", detail: "", duree: 10, prix: 9 },
        { nom: "Aisselles", detail: "", duree: 15, prix: 13 },
        { nom: "Maillot classique", detail: "", duree: 20, prix: 16 },
        { nom: "Maillot intégral", detail: "", duree: 30, prix: 29 },
        { nom: "Demi-jambes", detail: "", duree: 25, prix: 19 },
        { nom: "Jambes entières", detail: "", duree: 40, prix: 29 },
      ],
    },
  ],

  /* ---- INFORMATIONS LÉGALES -----------------------------
     Reprises dans les pages mentions légales, confidentialité
     et conditions générales. Tant qu'un champ vaut "",
     la page affiche « à compléter » en surbrillance.          */
  legal: {
    exploitant: "",        // EI : "Prénom Nom, entrepreneur individuel (EI)" ; société : raison sociale
    formeCapital: "",      // société seulement : "SASU au capital de 1 000 €" ; EI : "Entreprise individuelle"
    adresseSiege: "",      // adresse de domiciliation ou siège
    email: "",             // obligatoire
    telephone: "",         // obligatoire
    immatriculation: "",   // ex. "SIREN 000 000 000 — RNE, RCS de Paris"
    tva: "",               // numéro, ou "TVA non applicable, art. 293 B du CGI"
    directeur: "",         // directeur ou directrice de la publication
    hebergeurNom: "",
    hebergeurAdresse: "",
    hebergeurTelephone: "",
    mediateurNom: "",      // médiateur de la consommation (adhésion obligatoire)
    mediateurAdresse: "",
    mediateurSite: "",
    paiements: "",         // ex. "espèces, carte bancaire"
  },
};
