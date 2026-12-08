/* =====================================================================
   CONFIGURATION FACILE À MODIFIER
   ===================================================================== */
const CONFIG = {
  prenoms: "Prénom 1 & Prénom 2",
  initiales: "P1 & P2",
  hashtag: "#MariageP1P2",
  dateTexte: "Lundi 15 Février 2027",
  dateISO: "2027-02-15T14:00:00",
  dateLimiteReponse: "Merci de confirmer votre présence avant le 25 Janvier 2027.",
  phraseAccueil:
    "Avec toute notre affection, nous vous invitons à célébrer notre union et à écrire ce nouveau chapitre à nos côtés.",
  contactEmail: "privacy@cotation.net",
  adminPageUrl: "./admin-scan.html",

  lieu: {
    nom: "Salle Jardin d'Éden",
    adresse: "Avenue du Lac, Quartier Golf, Lubumbashi",
    ville: "Lubumbashi"
  },

  histoire: [
    {
      etape: "Notre rencontre",
      date: "Automne 2021",
      texte: "Un regard partagé, une discussion qui s'étire sans voir l'heure passer, et le sentiment que quelque chose d'essentiel commençait."
    },
    {
      etape: "Premier rendez-vous",
      date: "Hiver 2022",
      texte: "Un café simple et chaleureux où les rires ont pris toute la place et où nos envies communes sont devenues évidentes."
    },
    {
      etape: "La demande en mariage",
      date: "Printemps 2026",
      texte: "Entourés de douceur et de promesses d'avenir, nous avons dit oui à une vie construite ensemble."
    }
  ],

  photos: {
    hero: "./photos/hero.jpg",
    galerie: [
      "./photos/galerie-1.jpg",
      "./photos/galerie-2.jpg",
      "./photos/galerie-3.jpg",
      "./photos/galerie-4.jpg"
    ],
    // Placez votre modèle d'invitation exporté en JPG/PNG dans ./photos/invitation-template.jpg
    templateInvitation: "./photos/invitation-template.jpg"
  },

  programme: [
    { heure: "13h30", titre: "Accueil des invités", detail: "Installation et mot de bienvenue à l'entrée." },
    { heure: "14h30", titre: "Cérémonie", detail: "Échange des vœux et célébration de notre union." },
    { heure: "16h00", titre: "Photos", detail: "Séance photo avec les familles, témoins et proches." },
    { heure: "17h30", titre: "Repas", detail: "Dîner festif et attribution des tables." },
    { heure: "20h00", titre: "Remerciements", detail: "Discours, ouverture du bal et douce soirée ensemble." }
  ],

  tenue: {
    description: "Tenue chic et élégante conseillée. Nous vous invitons à harmoniser votre tenue autour de nos teintes :",
    couleurs: [
      { nom: "Crème", hex: "#FAF5EE" },
      { nom: "Terracotta", hex: "#B55D3D" },
      { nom: "Brun profond", hex: "#2E1F17" }
    ]
  },

  firebaseConfig: null
};

/* =====================================================================
   INITIALISATION DES TEXTES & SECTIONS
   ===================================================================== */
document.title = `Invitation — ${CONFIG.prenoms}`;
document.getElementById("wax-seal").textContent = CONFIG.initiales;
document.getElementById("env-couple").textContent = CONFIG.prenoms;
document.getElementById("env-date").textContent = CONFIG.dateTexte;

document.getElementById("hero-date-lieu").textContent = `${CONFIG.dateTexte} • ${CONFIG.lieu.ville}`;
document.getElementById("hero-names").textContent = CONFIG.prenoms;
document.getElementById("hero-welcome").textContent = CONFIG.phraseAccueil;

const heroBg = document.getElementById("hero-bg");
heroBg.style.backgroundImage = `url('${CONFIG.photos.hero}'), linear-gradient(135deg, #3B261B, #6E3B28)`;

document.getElementById("timeline-items").innerHTML = CONFIG.histoire
  .map(
    (item) => `
      <article class="timeline-item reveal-block">
        <span class="timeline-date">${escapeHtml(item.date)}</span>
        <h3>${escapeHtml(item.etape)}</h3>
        <p style="margin: 0; color: var(--brun-doux);">${escapeHtml(item.texte)}</p>
      </article>
    `
  )
  .join("");

document.getElementById("gallery-grid").innerHTML = CONFIG.photos.galerie
  .map(
    (src, idx) => `
      <div class="gallery-card reveal-block">
        <img
          src="${escapeAttr(src)}"
          alt="Photo souvenir ${idx + 1} de ${escapeAttr(CONFIG.prenoms)}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(145deg, #E6D4BE, #C78A6E)';"
        />
      </div>
    `
  )
  .join("");

document.getElementById("program-list").innerHTML = CONFIG.programme
  .map(
    (p) => `
      <div class="program-row reveal-block">
        <div class="program-time">${escapeHtml(p.heure)}</div>
        <div>
          <h3 class="program-title">${escapeHtml(p.titre)}</h3>
          <p style="margin: 0; font-size: 0.92rem; color: var(--brun-doux);">${escapeHtml(p.detail)}</p>
        </div>
      </div>
    `
  )
  .join("");

document.getElementById("venue-name").textContent = CONFIG.lieu.nom;
document.getElementById("venue-address").textContent = `${CONFIG.lieu.adresse} — ${CONFIG.lieu.ville}`;
const encodedQuery = encodeURIComponent(`${CONFIG.lieu.nom}, ${CONFIG.lieu.adresse}`);
document.getElementById("venue-map").src = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
document.getElementById("venue-directions").href = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

document.getElementById("dresscode-text").textContent = CONFIG.tenue.description;
document.getElementById("dresscode-swatches").innerHTML = CONFIG.tenue.couleurs
  .map(
    (c) => `
      <div class="swatch-item">
        <span class="swatch-dot" style="background:${escapeAttr(c.hex)}"></span>
        <span>${escapeHtml(c.nom)}</span>
      </div>
    `
  )
  .join("");

document.getElementById("rsvp-deadline").textContent = CONFIG.dateLimiteReponse;
document.getElementById("footer-initials").textContent = CONFIG.initiales;
document.getElementById("footer-hashtag").textContent = CONFIG.hashtag;

/* =====================================================================
   ACCÈS CACHÉ ADMIN (5 tapotements rapides < 3s ou Ctrl+Shift+A)
   ===================================================================== */
let secretClicks = [];
function registerSecretTap() {
  const now = Date.now();
  secretClicks = secretClicks.filter((t) => now - t < 3000);
  secretClicks.push(now);
  if (secretClicks.length >= 5) {
    secretClicks = [];
    window.location.href = CONFIG.adminPageUrl;
  }
}

document.getElementById("footer-initials").addEventListener("click", registerSecretTap);
document.getElementById("footer-hashtag").addEventListener("click", registerSecretTap);

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    window.location.href = CONFIG.adminPageUrl;
  }
});

/* =====================================================================
   CGU & POLITIQUE DE CONFIDENTIALITÉ
   ===================================================================== */
const CGU_HTML = `
  <p><strong>Article 1 — Objet du Service :</strong> Cette plateforme fournit aux invités un espace de confirmation de présence et de génération d'invitation électronique personnalisée avec QR Code, et aux organisateurs un outil de gestion des tables et de contrôle d'accès à l'accueil.</p>
  <p><strong>Article 2 — Responsabilité de l'Utilisateur :</strong> Chaque invité veille à l'exactitude de sa civilité et de son nom lors de la génération de son pass. Les organisateurs restent responsables de la confidentialité de leurs identifiants/codes d'accès et de l'attribution des places.</p>
  <p><strong>Article 3 — Propriété Intellectuelle :</strong> Les visuels d'invitation, codes sources, textes et architectures appartiennent à leurs auteurs/éditeurs respectifs ; les photographies personnelles et informations d'événement restent la propriété des organisateurs.</p>
`;

const PRIVACY_HTML = `
  <p><strong>1. Collecte Minimale :</strong> Seules les informations nécessaires à l'organisation et au placement à table sont recueillies : civilité (Monsieur, Madame, Couple), nom complet, identifiant d'invitation unique, table attribuée et statut de validation à l'entrée.</p>
  <p><strong>2. Stockage Local &amp; Cloud Sécurisé :</strong> Les données peuvent être conservées localement sur l'appareil (mode hors ligne / secours) et synchronisées via une connexion chiffrée (HTTPS) vers Firebase / Google Cloud Platform lorsque configuré.</p>
  <p><strong>3. Engagement Zéro Revente :</strong> Aucune donnée nominative ou d'invitation n'est vendue, louée, cédée à des tiers ni exploitée à des fins publicitaires ou de profilage commercial.</p>
  <p><strong>4. Droits &amp; Contact :</strong> Les organisateurs peuvent exporter ou supprimer les enregistrements depuis l'espace d'administration. Pour toute question relative aux données : <strong>${escapeHtml(CONFIG.contactEmail)}</strong>.</p>
`;

const legalModal = document.getElementById("legal-modal");
const legalTitle = document.getElementById("legal-modal-title");
const legalBody = document.getElementById("legal-modal-body");

document.getElementById("open-cgu-btn").addEventListener("click", () => {
  legalTitle.textContent = "Conditions Générales d'Utilisation (CGU)";
  legalBody.innerHTML = CGU_HTML;
  legalModal.classList.add("open");
});

document.getElementById("open-privacy-btn").addEventListener("click", () => {
  legalTitle.textContent = "Politique de Confidentialité & Protection des Données";
  legalBody.innerHTML = PRIVACY_HTML;
  legalModal.classList.add("open");
});

document.getElementById("close-legal-btn").addEventListener("click", () => {
  legalModal.classList.remove("open");
});

legalModal.addEventListener("click", (e) => {
  if (e.target === legalModal) legalModal.classList.remove("open");
});

/* =====================================================================
   OUVERTURE DE L'ENVELOPPE & COMPTE À REBOURS
   ===================================================================== */
document.getElementById("open-invitation-btn").addEventListener("click", () => {
  const env = document.getElementById("envelope");
  const overlay = document.getElementById("envelope-overlay");
  const mainSite = document.getElementById("main-site");

  env.classList.add("open");
  setTimeout(() => {
    overlay.classList.add("fade-out");
    mainSite.classList.add("visible");
  }, 950);
});

const targetDate = new Date(CONFIG.dateISO).getTime();
function updateCountdown() {
  const diff = Math.max(0, targetDate - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* =====================================================================
   ANIMATIONS AU DÉFILEMENT
   ===================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".reveal-words").forEach((el) => {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words
    .map((w, i) => `<span class="word" style="transition-delay:${i * 70}ms">${escapeHtml(w)}</span>`)
    .join("");
});

if (prefersReducedMotion) {
  document.querySelectorAll(".reveal-block, .reveal-words").forEach((el) => el.classList.add("in-view"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal-block, .reveal-words").forEach((el) => observer.observe(el));

  window.addEventListener(
    "scroll",
    () => {
      const timeline = document.getElementById("timeline");
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const passed = Math.min(Math.max(window.innerHeight * 0.65 - rect.top, 0), rect.height);
        const pct = rect.height > 0 ? (passed / rect.height) * 100 : 0;
        document.getElementById("timeline-progress").style.setProperty("--progress", `${pct}%`);
      }

      document.querySelectorAll(".gallery-card img").forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        const centerOffset = (r.top + r.height / 2 - window.innerHeight / 2) * -0.06;
        img.style.setProperty("--parallax", `${centerOffset.toFixed(1)}px`);
      });
    },
    { passive: true }
  );
}

/* =====================================================================
   PERSISTANCE & GÉNÉRATION PDF + QR CODE
   ===================================================================== */
let db = null;
if (CONFIG.firebaseConfig) {
  firebase.initializeApp(CONFIG.firebaseConfig);
  db = firebase.firestore();
}

const LOCAL_GUESTS_KEY = "wedding_invites_fallback_v1";

async function saveGuestRecord(guest) {
  if (db) {
    await db.collection("invites").doc(guest.id).set(guest);
  } else {
    const list = JSON.parse(localStorage.getItem(LOCAL_GUESTS_KEY) || "[]");
    list.unshift(guest);
    localStorage.setItem(LOCAL_GUESTS_KEY, JSON.stringify(list));
  }
}

function generateGuestId() {
  return `INV-${Math.floor(1000 + Math.random() * 9000)}`;
}

let lastGeneratedGuest = null;

document.getElementById("rsvp-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const civilite = document.getElementById("rsvp-civilite").value;
  const nom = document.getElementById("rsvp-nom").value.trim();
  if (!nom) return;

  const places = civilite === "Couple" ? 2 : 1;
  const guest = {
    id: generateGuestId(),
    civilite,
    nom,
    places,
    tableId: null,
    statutPresence: "confirme",
    dejaScanne: false,
    heureScan: null,
    creeLe: new Date().toISOString()
  };

  await saveGuestRecord(guest);
  lastGeneratedGuest = guest;

  document.getElementById("pass-result").classList.add("show");
  document.getElementById("pass-summary").textContent = `${guest.civilite} ${guest.nom} — Code : ${guest.id}`;

  const qrContainer = document.getElementById("pass-qr");
  qrContainer.innerHTML = "";
  new QRCode(qrContainer, { text: guest.id, width: 140, height: 140 });

  await generateInvitationPDF(guest);
});

document.getElementById("redownload-pdf-btn").addEventListener("click", async () => {
  if (lastGeneratedGuest) await generateInvitationPDF(lastGeneratedGuest);
});

async function generateInvitationPDF(guest) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a5" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const templateImg = await loadImageSafe(CONFIG.photos.templateInvitation);

  if (templateImg) {
    doc.addImage(templateImg, "JPEG", 0, 0, pageW, pageH);
  } else {
    // Mise en page de secours fidèle à la structure de invitation1.pdf
    doc.setFillColor(250, 245, 238);
    doc.rect(0, 0, pageW, pageH, "F");
    doc.setDrawColor(181, 93, 61);
    doc.setLineWidth(0.6);
    doc.rect(8, 8, pageW - 16, pageH - 16);

    doc.setFont("times", "italic");
    doc.setFontSize(22);
    doc.setTextColor(46, 31, 23);
    doc.text(CONFIG.prenoms, pageW / 2, 42, { align: "center" });

    doc.setFont("times", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(99, 75, 62);
    doc.text("WE INVITE YOU TO CELEBRATE OUR WEDDING", pageW / 2, pageH * 0.56, { align: "center" });
    doc.text(CONFIG.dateTexte.toUpperCase(), pageW / 2, pageH * 0.65, { align: "center" });
    doc.text(CONFIG.lieu.nom.toUpperCase(), pageW / 2, pageH * 0.72, { align: "center" });
    doc.text(CONFIG.lieu.adresse.toUpperCase(), pageW / 2, pageH * 0.76, { align: "center" });
    doc.text("TOGETHER WITH THEIR FAMILIES", pageW / 2, pageH * 0.82, { align: "center" });
    doc.text("RECEPTION TO FOLLOW", pageW / 2, pageH * 0.86, { align: "center" });
  }

  // Insertion de la civilité + nom complet de l'invité
  const guestLabel = `${guest.civilite} ${guest.nom}`;
  doc.setFont("times", "bold");
  doc.setFontSize(13.5);
  doc.setTextColor(46, 31, 23);
  doc.text(guestLabel, pageW / 2, pageH * 0.495, { align: "center" });

  // Insertion du QR Code dans la zone SCAN ME en bas à droite
  const qrCanvas = document.querySelector("#pass-qr canvas");
  if (qrCanvas) {
    const qrDataUrl = qrCanvas.toDataURL("image/png");
    const qrSize = 26;
    const qrX = pageW - qrSize - 16;
    const qrY = pageH - qrSize - 24;
    doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(99, 75, 62);
    doc.text(guest.id, qrX + qrSize / 2, qrY + qrSize + 3.5, { align: "center" });
  }

  const safeFileName = `Invitation-${guest.nom.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.pdf`;
  doc.save(safeFileName);
}

function loadImageSafe(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}
